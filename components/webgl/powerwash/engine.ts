import * as S from "./shaders";

/**
 * PowerWash engine: raw WebGL2, no library.
 * A stable-fluids solver drives pressure jets across a procedural concrete
 * slab; the display pass renders the water as glossy, refracting liquid.
 */

export type Variant = "tide" | "undertow";
export type Tier = "high" | "low";

export interface PointerInput {
  x: number;
  y: number;
  px: number;
  py: number;
}

export interface PowerWashEngine {
  /** Resolves true once every program is compiled and linked. */
  ready: Promise<boolean>;
  resize(cssWidth: number, cssHeight: number): void;
  setVariant(variant: Variant): void;
  step(dt: number, shiftY: number, pointer: PointerInput | null): void;
  render(scroll: number): void;
  destroy(): void;
}

type Vec3 = [number, number, number];

interface Palette {
  light: Vec3;
  water: Vec3;
  rim: Vec3;
  absorb: Vec3;
  pool: [number, number];
  curl: number;
  exposure: number;
}

const PALETTES: Record<Variant, Palette> = {
  // Electric-blue work light over blue-white water.
  tide: {
    light: [0.18, 0.62, 1.0],
    water: [0.1, 0.46, 1.0],
    rim: [0.28, 0.7, 1.0],
    absorb: [2.4, 0.95, 0.45],
    pool: [0.76, 0.66],
    curl: 18,
    exposure: 1.4,
  },
  // Signal-red work light. The water body stays near-neutral (wet concrete
  // just darkens); the red lives in what the light does: glints, caustics,
  // the rim and the glow of the spray. A red water body read as blood.
  undertow: {
    light: [1.0, 0.09, 0.055],
    water: [0.7, 0.05, 0.035],
    rim: [1.0, 0.2, 0.15],
    absorb: [1.15, 1.2, 1.3],
    pool: [0.76, 0.66],
    curl: 18,
    exposure: 1.4,
  },
};

const TIERS: Record<Tier, { sim: number; dye: number; iterations: number }> = {
  high: { sim: 128, dye: 560, iterations: 20 },
  low: { sim: 96, dye: 360, iterations: 12 },
};

const VEL_DISSIPATION = 0.22;
const DYE_DISSIPATION: [number, number, number, number] = [1.5, 2.4, 0, 0];
const PRESSURE_DECAY = 0.8;
/** Jet speed in screen heights per second. */
const JET_SPEED = 1.5;
const MAX_SEGMENTS = 4;

interface Target {
  tex: WebGLTexture;
  fbo: WebGLFramebuffer;
  w: number;
  h: number;
}
interface Double {
  read: Target;
  write: Target;
  w: number;
  h: number;
  swap(): void;
}
interface Program {
  prog: WebGLProgram;
  u: Record<string, WebGLUniformLocation>;
}
interface Format {
  internal: number;
  format: number;
}
interface Wand {
  on: boolean;
  env: number;
  next: number;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createPowerWashEngine(
  canvas: HTMLCanvasElement,
  initial: Variant,
  tier: Tier,
): PowerWashEngine | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    depth: false,
    stencil: false,
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
    powerPreference: "low-power",
    desynchronized: true,
  });
  if (!gl) return null;
  if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) return null;

  const cfg = TIERS[tier];
  let destroyed = false;

  /* ---------- formats ---------- */
  const supports = (f: Format) => {
    const tex = gl.createTexture();
    const fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, f.internal, 4, 4, 0, f.format, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(tex);
    return ok;
  };
  const RGBA: Format = { internal: gl.RGBA16F, format: gl.RGBA };
  if (!supports(RGBA)) return null;
  const RG: Format = supports({ internal: gl.RG16F, format: gl.RG }) ? { internal: gl.RG16F, format: gl.RG } : RGBA;
  const R: Format = supports({ internal: gl.R16F, format: gl.RED }) ? { internal: gl.R16F, format: gl.RED } : RG;

  /* ---------- programs (compiled in parallel when the driver allows) ---------- */
  const vs = gl.createShader(gl.VERTEX_SHADER)!;
  gl.shaderSource(vs, S.VERT);
  gl.compileShader(vs);

  const build = (src: string): Program => {
    const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fs, src);
    gl.compileShader(fs);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    return { prog, u: {} };
  };
  const P = {
    copy: build(S.COPY),
    curl: build(S.CURL),
    vorticity: build(S.VORTICITY),
    divergence: build(S.DIVERGENCE),
    pressure: build(S.PRESSURE),
    gradient: build(S.GRADIENT),
    advect: build(S.ADVECT),
    inject: build(S.INJECT),
    surface: build(S.SURFACE),
    display: build(S.DISPLAY),
  };
  const programs = Object.values(P);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");

  const ready = new Promise<boolean>((resolve) => {
    const check = () => {
      if (destroyed || gl.isContextLost()) return resolve(false);
      if (parallel && !programs.every((p) => gl.getProgramParameter(p.prog, parallel.COMPLETION_STATUS_KHR))) {
        window.setTimeout(check, 24);
        return;
      }
      for (const p of programs) {
        if (!gl.getProgramParameter(p.prog, gl.LINK_STATUS)) {
          if (process.env.NODE_ENV !== "production") {
            console.warn("[powerwash] link failed", gl.getProgramInfoLog(p.prog));
          }
          return resolve(false);
        }
        const count = gl.getProgramParameter(p.prog, gl.ACTIVE_UNIFORMS) as number;
        for (let i = 0; i < count; i++) {
          const info = gl.getActiveUniform(p.prog, i);
          if (!info) continue;
          const name = info.name.replace(/\[0\]$/, "");
          const loc = gl.getUniformLocation(p.prog, name);
          if (loc) p.u[name] = loc;
        }
      }
      resolve(true);
    };
    check();
  });

  /* ---------- geometry: one full-screen triangle ---------- */
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  /* ---------- render targets ---------- */
  const createTarget = (w: number, h: number, f: Format): Target => {
    const tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, f.internal, w, h, 0, f.format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h };
  };
  const freeTarget = (t: Target) => {
    gl.deleteFramebuffer(t.fbo);
    gl.deleteTexture(t.tex);
  };
  const createDouble = (w: number, h: number, f: Format): Double => {
    const d: Double = {
      read: createTarget(w, h, f),
      write: createTarget(w, h, f),
      w,
      h,
      swap() {
        const t = d.read;
        d.read = d.write;
        d.write = t;
      },
    };
    return d;
  };

  const bind = (unit: number, t: Target) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    return unit;
  };
  const blit = (t: Target | null) => {
    if (t) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
      gl.viewport(0, 0, t.w, t.h);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const use = (p: Program, texelW: number, texelH: number) => {
    gl.useProgram(p.prog);
    if (p.u.uTexel) gl.uniform2f(p.u.uTexel, texelW, texelH);
    return p.u;
  };

  const resample = (old: Double, w: number, h: number, f: Format): Double => {
    const next = createDouble(w, h, f);
    const u = use(P.copy, 1 / w, 1 / h);
    gl.uniform4f(u.uScale, 1, 1, 1, 1);
    gl.uniform1i(u.uSrc, bind(0, old.read));
    blit(next.read);
    freeTarget(old.read);
    freeTarget(old.write);
    return next;
  };

  let aspect = 1;
  let simShort = cfg.sim;
  let velocity: Double | null = null;
  let dye: Double | null = null;
  let surface: Double | null = null;
  let pressure: Double | null = null;
  let divergence: Target | null = null;
  let curl: Target | null = null;

  const dims = (short: number) =>
    aspect >= 1 ? [Math.round(short * aspect), short] : [short, Math.round(short / aspect)];

  const allocate = () => {
    const [sw, sh] = dims(cfg.sim);
    const [dw, dh] = dims(cfg.dye);
    const [fw, fh] = dims(Math.round(cfg.dye * 0.5));
    simShort = Math.min(sw, sh);
    if (velocity && velocity.w === sw && velocity.h === sh && dye && dye.w === dw && dye.h === dh) return;
    velocity = velocity ? resample(velocity, sw, sh, RG) : createDouble(sw, sh, RG);
    dye = dye ? resample(dye, dw, dh, RGBA) : createDouble(dw, dh, RGBA);
    surface = surface ? resample(surface, fw, fh, RG) : createDouble(fw, fh, RG);
    if (pressure) {
      freeTarget(pressure.read);
      freeTarget(pressure.write);
    }
    if (divergence) freeTarget(divergence);
    if (curl) freeTarget(curl);
    pressure = createDouble(sw, sh, R);
    divergence = createTarget(sw, sh, R);
    curl = createTarget(sw, sh, R);
  };

  /* ---------- palette (crossfades between variants) ---------- */
  let variant: Variant = initial;
  const pal: Palette = structuredClone(PALETTES[initial]);
  const ease = (dt: number) => {
    const target = PALETTES[variant];
    const k = Math.min(1, dt * 2.2);
    for (const key of ["light", "water", "rim", "absorb"] as const) {
      for (let i = 0; i < 3; i++) pal[key][i] = lerp(pal[key][i], target[key][i], k);
    }
    pal.pool[0] = lerp(pal.pool[0], target.pool[0], k);
    pal.pool[1] = lerp(pal.pool[1], target.pool[1], k);
    pal.curl = lerp(pal.curl, target.curl, k);
    pal.exposure = lerp(pal.exposure, target.exposure, k);
  };

  /* ---------- choreography: two operators working pressure wands ---------- */
  let time = 0;
  const wands: Wand[] = [
    { on: true, env: 0, next: 4.5 },
    { on: true, env: 0, next: 2.8 },
  ];
  const segA = new Float32Array(MAX_SEGMENTS * 4);
  const segP = new Float32Array(MAX_SEGMENTS * 4);
  const segVel = new Float32Array(MAX_SEGMENTS * 4);
  const segDye = new Float32Array(MAX_SEGMENTS * 4);
  let segCount = 0;
  /** Wand jets only (no pointer), for the spray drawn in the display pass. */
  const jetA = new Float32Array(8);
  const jetP = new Float32Array(8);

  const pushSeg = (
    ax: number, ay: number, bx: number, by: number,
    r0: number, r1: number, env: number,
    vx: number, vy: number, water: number, foam: number,
  ) => {
    if (segCount >= MAX_SEGMENTS) return;
    const o = segCount * 4;
    segA.set([ax, ay, bx, by], o);
    segP.set([r0, r1, env, 0], o);
    segVel.set([vx, vy, 0, 0], o);
    segDye.set([water, foam, 0, 0], o);
    segCount++;
  };

  /** A point on a loop just outside the viewport (aspect space). */
  const perimeter = (s: number, m: number): [number, number] => {
    const w = aspect + 2 * m;
    const h = 1 + 2 * m;
    const per = 2 * (w + h);
    let d = ((s % per) + per) % per;
    if (d < w) return [-m + d, -m];
    d -= w;
    if (d < h) return [aspect + m, -m + d];
    d -= h;
    if (d < w) return [aspect + m - d, 1 + m];
    d -= w;
    return [-m, 1 + m - d];
  };

  const choreograph = (dt: number, pointer: PointerInput | null) => {
    segCount = 0;
    jetP.fill(0);
    const t = time;
    const speedTex = JET_SPEED * simShort;
    for (let i = 0; i < wands.length; i++) {
      const wd = wands[i];
      if (t >= wd.next) {
        wd.on = !wd.on;
        wd.next = t + (wd.on ? 3.2 + Math.random() * 4 : 0.5 + Math.random() * 1.1);
      }
      wd.env += ((wd.on ? 1 : 0) - wd.env) * Math.min(1, dt * 7);
      if (wd.env < 0.01) continue;

      // Both palettes share the sweeping edge jets, so a route change only
      // crossfades the colour and the jets never jump. (Undertow used to
      // orbit, which carved a ring and smeared the field.)
      const per = 2 * (aspect + 1);
      const s = i * 0.5 * per + t * 0.05 * (i === 0 ? 1 : -1);
      const [nx, ny] = perimeter(s, 0.03);
      // Aim mostly right of center: hero copy is left-aligned site-wide.
      const tx = aspect * (0.62 + 0.24 * Math.sin(t * 0.11 + i * 2.1));
      const ty = 0.5 + 0.28 * Math.sin(t * 0.083 + i * 1.3 + 1);
      const ang = Math.atan2(ty - ny, tx - nx) + 0.45 * Math.sin(t * 2.0 + i * 1.7);
      const len = 0.5 + 0.1 * Math.sin(t * 0.6 + i * 1.9);
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      pushSeg(nx, ny, nx + dx * len, ny + dy * len, 0.01, 0.045, wd.env, dx * speedTex, dy * speedTex, 0.95, 0.75);
      jetA.set([nx, ny, nx + dx * len, ny + dy * len], i * 4);
      jetP.set([0.006, 0.045, wd.env, 0], i * 4);
    }

    if (pointer) {
      const ax = pointer.px * aspect;
      const ay = pointer.py;
      const bx = pointer.x * aspect;
      const by = pointer.y;
      const dx = bx - ax;
      const dy = by - ay;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.0008) {
        const sp = Math.min(dist / Math.max(dt, 1e-3), 2.2);
        const k = sp / 2.2;
        pushSeg(ax, ay, bx, by, 0.02, 0.03, Math.min(1, sp * 0.9),
          (dx / dist) * sp * simShort * 0.8, (dy / dist) * sp * simShort * 0.8, 0.2 + 0.45 * k, 0.35 * k);
      }
    }
  };

  /* ---------- public API ---------- */
  const resize = (cssWidth: number, cssHeight: number) => {
    if (destroyed || cssWidth < 1 || cssHeight < 1) return;
    aspect = cssWidth / cssHeight;
    allocate();
  };

  const step = (dt: number, shiftY: number, pointer: PointerInput | null) => {
    if (destroyed || !velocity || !dye || !surface || !pressure || !divergence || !curl) return;
    time += dt;
    ease(dt);
    choreograph(dt, pointer);
    const stx = 1 / velocity.w;
    const sty = 1 / velocity.h;
    gl.disable(gl.BLEND);

    // jets: steer velocity, lay down water + foam
    if (segCount > 0) {
      let u = use(P.inject, stx, sty);
      gl.uniform1f(u.uAspect, aspect);
      gl.uniform1i(u.uCount, segCount);
      gl.uniform4fv(u.uA, segA);
      gl.uniform4fv(u.uP, segP);
      gl.uniform1f(u.uRate, Math.min(1, 0.9 * dt * 60));
      gl.uniform1i(u.uMode, 0);
      gl.uniform4fv(u.uV, segVel);
      gl.uniform1i(u.uSrc, bind(0, velocity.read));
      blit(velocity.write);
      velocity.swap();

      u = use(P.inject, 1 / dye.w, 1 / dye.h);
      gl.uniform1i(u.uMode, 1);
      gl.uniform4fv(u.uV, segDye);
      gl.uniform1i(u.uSrc, bind(0, dye.read));
      blit(dye.write);
      dye.swap();
    }

    let u = use(P.curl, stx, sty);
    gl.uniform1i(u.uVelocity, bind(0, velocity.read));
    blit(curl);

    u = use(P.vorticity, stx, sty);
    gl.uniform1i(u.uVelocity, bind(0, velocity.read));
    gl.uniform1i(u.uCurl, bind(1, curl));
    gl.uniform1f(u.uCurlStrength, pal.curl);
    gl.uniform1f(u.uDt, dt);
    blit(velocity.write);
    velocity.swap();

    u = use(P.divergence, stx, sty);
    gl.uniform1i(u.uVelocity, bind(0, velocity.read));
    blit(divergence);

    u = use(P.copy, stx, sty);
    gl.uniform4f(u.uScale, PRESSURE_DECAY, PRESSURE_DECAY, PRESSURE_DECAY, 1);
    gl.uniform1i(u.uSrc, bind(0, pressure.read));
    blit(pressure.write);
    pressure.swap();

    u = use(P.pressure, stx, sty);
    gl.uniform1i(u.uDivergence, bind(1, divergence));
    for (let i = 0; i < cfg.iterations; i++) {
      gl.uniform1i(u.uPressure, bind(0, pressure.read));
      blit(pressure.write);
      pressure.swap();
    }

    u = use(P.gradient, stx, sty);
    gl.uniform1i(u.uPressure, bind(0, pressure.read));
    gl.uniform1i(u.uVelocity, bind(1, velocity.read));
    blit(velocity.write);
    velocity.swap();

    u = use(P.advect, stx, sty);
    gl.uniform2f(u.uSimTexel, stx, sty);
    gl.uniform1f(u.uDt, dt);
    gl.uniform2f(u.uShift, 0, shiftY);
    gl.uniform4f(u.uDissipation, VEL_DISSIPATION, VEL_DISSIPATION, 0, 0);
    gl.uniform1i(u.uVelocity, bind(0, velocity.read));
    gl.uniform1i(u.uSrc, 0);
    blit(velocity.write);
    velocity.swap();

    u = use(P.advect, 1 / dye.w, 1 / dye.h);
    gl.uniform4f(u.uDissipation, ...DYE_DISSIPATION);
    gl.uniform1i(u.uVelocity, bind(0, velocity.read));
    gl.uniform1i(u.uSrc, bind(1, dye.read));
    blit(dye.write);
    dye.swap();

    u = use(P.surface, 1 / surface.w, 1 / surface.h);
    gl.uniform1f(u.uDt, dt);
    gl.uniform2f(u.uShift, 0, shiftY);
    gl.uniform1f(u.uSpeedRef, JET_SPEED * simShort);
    gl.uniform1i(u.uSrc, bind(0, surface.read));
    gl.uniform1i(u.uVelocity, bind(1, velocity.read));
    gl.uniform1i(u.uDye, bind(2, dye.read));
    blit(surface.write);
    surface.swap();
  };

  const render = (scroll: number) => {
    if (destroyed || !velocity || !dye || !surface) return;
    const u = use(P.display, 1 / dye.w, 1 / dye.h);
    gl.uniform2f(u.uDyeTexel, 1 / dye.w, 1 / dye.h);
    gl.uniform2f(u.uSimTexel, 1 / velocity.w, 1 / velocity.h);
    gl.uniform1f(u.uAspect, aspect);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uScroll, scroll);
    gl.uniform3fv(u.uLight, pal.light);
    gl.uniform3fv(u.uWater, pal.water);
    gl.uniform3fv(u.uRim, pal.rim);
    gl.uniform3fv(u.uAbsorb, pal.absorb);
    gl.uniform2fv(u.uPool, pal.pool);
    gl.uniform1f(u.uExposure, pal.exposure);
    gl.uniform4fv(u.uJetA, jetA);
    gl.uniform4fv(u.uJetP, jetP);
    gl.uniform1i(u.uDye, bind(0, dye.read));
    gl.uniform1i(u.uVelocity, bind(1, velocity.read));
    gl.uniform1i(u.uSurface, bind(2, surface.read));
    blit(null);
  };

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };

  return {
    ready,
    resize,
    setVariant: (v: Variant) => {
      variant = v;
    },
    step,
    render,
    destroy,
  };
}
