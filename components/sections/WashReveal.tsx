"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import BeforeAfterSlider from "@/components/results/BeforeAfterSlider";
import { WASH_FRAG, WASH_VERT } from "@/components/sections/washShader";

/*
  The signature move: the visitor's scroll is the wand.

  A pinned scrollcraft act (data-sc-act="pin") holds a real job photo of heavy
  green algae on vinyl siding. As the reader scrolls, a soft-wash jet works
  the wall in passes that follow the siding courses, and the real "after"
  photo of the same wall comes through: suds at the front, the fresh-washed
  laps wet and sheeting, dirty runoff streaking down below the wand, then the
  wall dries clean. All of it is a pure function of scroll position, so it
  plays backward when the reader scrolls up.

  Rendering is one WebGL2 fragment pass (./washShader.ts). The after photo is
  registered onto the before photo with a homography on the wall plane, so
  windows and laps line up exactly across the wash edge.

  Reduced motion, or no WebGL2: no pin, no canvas. The same pair is shown as
  an ordinary draggable before/after (see .wash-live / .wash-still).
*/

const BEFORE = "vinyl-siding-with-heavy-green-algae-before-a-soft-wash.webp";
const AFTER = "vinyl-siding-free-of-algae-after-a-soft-wash.webp";
const IMG_W = 2000;
const IMG_H = 1125;
const IA = IMG_W / IMG_H;
// Matches the poster's object-position so the canvas fades in on the same frame.
const FOCAL = { x: 0.36, y: 0.5 };
// BEFORE px -> AFTER px on the wall plane (SIFT + RANSAC, 50 inliers).
const H = [
  [0.716075337, -0.0439054725, 172.157222],
  [-0.0328209602, 0.765741562, 161.13009],
  [-9.34393782e-5, -3.56626231e-5, 1],
];
// Siding geometry in BEFORE px / 1125 (kept in sync with washShader.ts).
const VP = { x: 2215 / IMG_H, y: 450 / IMG_H };
const WALL = { x0: 145 / IMG_H, x1: 1390 / IMG_H, vTop: -0.41, vBot: 0.375 };
const ZOOM_MAX = 1.05;
// Originals, not the image optimizer: a re-encode puts block artifacts on the
// window edges right where the wash edge crosses them.
const original = (file: string) => `/results/${file}`;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function WashReveal() {
  const actRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const act = actRef.current;
    const canvas = canvasRef.current;
    if (!act || !canvas) return;
    act.classList.remove("wash-fallback");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    if (!gl || gl.isContextLost()) {
      act.classList.add("wash-fallback");
      return;
    }

    /* ---------- program ---------- */
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, WASH_VERT);
    const fs = compile(gl.FRAGMENT_SHADER, WASH_FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, "aPos");
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("wash shader:", gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
      act.classList.add("wash-fallback");
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U: Record<string, WebGLUniformLocation | null> = {};
    for (const n of ["uBefore", "uAfter", "uH", "uCover", "uZoom", "uAspect", "uT", "uN", "uSpray", "uDry", "uTime", "uNoz", "uR", "uNozS", "uTip", "uRange"]) {
      U[n] = gl.getUniformLocation(prog, n);
    }
    // column-major
    gl.uniformMatrix3fv(U.uH, false, [H[0][0], H[1][0], H[2][0], H[0][1], H[1][1], H[2][1], H[0][2], H[1][2], H[2][2]]);
    gl.uniform1i(U.uBefore, 0);
    gl.uniform1i(U.uAfter, 1);

    const textures: WebGLTexture[] = [];
    const texture = (unit: number, img: HTMLImageElement) => {
      const t = gl.createTexture()!;
      textures.push(t);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    /* ---------- state ---------- */
    const before = new window.Image();
    const after = new window.Image();
    before.decoding = "async";
    after.decoding = "async";
    let loaded = 0;
    let started = false;
    let ready = false;

    let cw = 1;
    let ch = 1;
    let aspect = 1;
    let N = 7;
    let cover = [0, 0, 1, 1];
    let xL = 0;
    let xR = 1;
    let y0 = 0;
    let y1 = 1;

    let pSmooth = -1;
    let speedBoost = 0;
    let visible = false;
    let frame = 0;
    let lastT = 0;
    const t0 = performance.now();

    const layout = () => {
      const box = canvas.getBoundingClientRect();
      const mobile = box.width < 768;
      let dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      const budget = mobile ? 1.0e6 : 2.4e6;
      if (box.width * box.height * dpr * dpr > budget) dpr = Math.sqrt(budget / (box.width * box.height));
      cw = Math.max(1, Math.round(box.width * dpr));
      ch = Math.max(1, Math.round(box.height * dpr));
      canvas.width = cw;
      canvas.height = ch;
      gl.viewport(0, 0, cw, ch);
      aspect = box.width / Math.max(1, box.height);

      // cover the stage like the poster (object-position 36% 50%)
      const scale = Math.max(box.width / IMG_W, box.height / IMG_H);
      const fw = (IMG_W * scale) / box.width;
      const fh = (IMG_H * scale) / box.height;
      cover = [(1 - fw) * FOCAL.x, (1 - fh) * FOCAL.y, fw, fh];

      // the part of the photo that stays on screen even fully pushed in
      const lo = 0.5 - 0.5 / ZOOM_MAX;
      const hi = 0.5 + 0.5 / ZOOM_MAX;
      const vx0 = ((lo - cover[0]) / cover[2]) * IA;
      const vx1 = ((hi - cover[0]) / cover[2]) * IA;
      y0 = Math.max(0, (lo - cover[1]) / cover[3]);
      y1 = Math.min(1, (hi - cover[1]) / cover[3]);
      const pad = 0.035;
      xL = Math.max(WALL.x0, vx0) - pad;
      xR = Math.min(WALL.x1, vx1) + pad;
      N = box.height >= 700 ? 7 : 6;
    };

    const vTopAt = (x: number) => Math.max(WALL.vTop, (y0 - VP.y) / (VP.x - x));
    const vBotAt = (x: number) => Math.min(WALL.vBot, (y1 - VP.y) / (VP.x - x));
    const rowY = (t: number, x: number) => {
      const vT = vTopAt(x);
      const v = vT + t * (vBotAt(x) - vT);
      return VP.y + v * (VP.x - x);
    };
    const toScreen = (px: number, py: number, zoom: number) => {
      const sx = cover[0] + (px / IA) * cover[2];
      const sy = cover[1] + py * cover[3];
      return [(0.5 + (sx - 0.5) * zoom) * aspect, 0.5 + (sy - 0.5) * zoom];
    };

    const readProgress = () => {
      const r = act.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      return travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
    };

    const draw = (time: number) => {
      const p = pSmooth;
      const T = Math.min(1, Math.max(0, (p - 0.05) / 0.8));
      const zoom = 1 + (ZOOM_MAX - 1) * smooth(0, 1, p);

      // the wand: serpentine passes, easing down a row at each end
      const f = T * N;
      const r = Math.min(Math.floor(f), N - 1);
      const u = f - r;
      const dir = r % 2 === 0 ? u : 1 - u;
      let nx = xL + dir * (xR - xL);
      let ny = rowY((r + 0.5) / N, nx);
      if (r < N - 1) ny += (rowY((r + 1.5) / N, nx) - ny) * smooth(0.93, 1, u);
      // a hand on the wand
      nx += Math.sin(time * 6.1) * 0.0022 + Math.sin(time * 2.3) * 0.0015;
      ny += Math.sin(time * 4.7 + 1) * 0.0018;
      const rowH = ((vBotAt(nx) - vTopAt(nx)) / N) * (VP.x - nx);
      const [sx, sy] = toScreen(nx, ny, zoom);

      const on = smooth(0, 0.025, T) * (1 - smooth(0.975, 1, T));
      const spray = on * (0.6 + 0.4 * speedBoost);

      gl.uniform4f(U.uCover, cover[0], cover[1], cover[2], cover[3]);
      gl.uniform1f(U.uZoom, zoom);
      gl.uniform1f(U.uAspect, aspect);
      gl.uniform1f(U.uT, T);
      gl.uniform1f(U.uN, N);
      gl.uniform1f(U.uSpray, spray);
      gl.uniform1f(U.uDry, smooth(0.86, 0.95, p));
      gl.uniform1f(U.uTime, time);
      gl.uniform2f(U.uNoz, nx, ny);
      gl.uniform1f(U.uR, rowH * 0.62);
      gl.uniform2f(U.uNozS, sx, sy);
      gl.uniform2f(U.uTip, sx + 0.3, 1.2);
      gl.uniform4f(U.uRange, xL, xR, y0, y1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || !ready) return;
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 1 / 60;
      lastT = now;
      const p = readProgress();
      if (pSmooth < 0) pSmooth = p;
      const prev = pSmooth;
      pSmooth += (p - pSmooth) * Math.min(1, dt * 12);
      if (Math.abs(p - pSmooth) < 0.0003) pSmooth = p;
      const speed = Math.abs(pSmooth - prev) / Math.max(dt, 1e-3);
      const target = Math.min(1, speed * 8);
      speedBoost += (target - speedBoost) * Math.min(1, dt * (target > speedBoost ? 14 : 3));
      draw((now - t0) / 1000);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && visible && ready) {
        lastT = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const onLoad = () => {
      loaded += 1;
      if (loaded < 2) return;
      texture(0, before);
      texture(1, after);
      layout();
      pSmooth = readProgress();
      ready = true;
      draw((performance.now() - t0) / 1000);
      canvas.style.opacity = "1";
      start();
    };
    before.addEventListener("load", onLoad);
    after.addEventListener("load", onLoad);

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          before.src = original(BEFORE);
          after.src = original(AFTER);
        }
      },
      { rootMargin: "150% 0px" }
    );
    near.observe(act);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(act);

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!ready) return;
        layout();
        draw((performance.now() - t0) / 1000);
      }, 120);
    });
    ro.observe(canvas);

    const onLost = (e: Event) => {
      e.preventDefault();
      ready = false;
      canvas.style.opacity = "0";
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      near.disconnect();
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(resizeTimer);
      if (frame) cancelAnimationFrame(frame);
      before.removeEventListener("load", onLoad);
      after.removeEventListener("load", onLoad);
      canvas.removeEventListener("webglcontextlost", onLost);
      // Free what we made but keep the context: a canvas hands back the same
      // context on remount, and a lost one could never draw again.
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <section
      ref={actRef}
      id="wash"
      data-sc-act="pin"
      data-sc-span="3.4"
      className="wash-act relative"
      aria-labelledby="wash-title"
    >
      <div data-sc-stage="">
        <div className="wash-live absolute inset-0">
          <Image
            src={`/results/${BEFORE}`}
            alt="Vinyl siding on a Lowcountry home covered in heavy green algae before a soft wash"
            fill
            sizes="100vw"
            className="object-cover object-[36%_50%]"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500"
          />
          {/* functional scrim only where the copy sits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_12%_100%,rgba(5,7,10,0.62),rgba(5,7,10,0)_70%)] lg:bg-[radial-gradient(60%_60%_at_92%_100%,rgba(5,7,10,0.62),rgba(5,7,10,0)_70%)]"
          />
          <div className="absolute inset-x-4 bottom-[calc(46px+1.25rem)] h-0 sm:inset-x-auto sm:left-8 sm:w-[30rem] sm:bottom-[calc(46px+2.5rem)] lg:left-auto lg:right-12">
            <div
              data-sc-cue="0 0.36 0 0.3"
              className="glass-deep absolute inset-x-0 bottom-0 rounded-2xl p-6 [--g-alpha:0.64] [--g-bright:0.6] sm:p-7"
            >
              <span className="chip chip-red">A real No BS job</span>
              <h2 id="wash-title" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Heavy green algae. Keep going.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                Your scroll is the wand. Work the wall and watch what is under the growth.
              </p>
            </div>
            <div
              data-sc-cue="0.34 0.7"
              className="glass-deep absolute inset-x-0 bottom-0 rounded-2xl p-6 [--g-alpha:0.64] [--g-bright:0.6] sm:p-7"
            >
              <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Soft wash, <span className="text-signal-ink">not a blast.</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                Low pressure and the right cleaning mix kill the growth at the root, so siding comes clean without being damaged.
              </p>
            </div>
            <div
              data-sc-cue="0.68 1 0.3 0"
              className="glass-deep absolute inset-x-0 bottom-0 rounded-2xl p-6 [--g-alpha:0.64] [--g-bright:0.6] sm:p-7"
            >
              <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Same wall. <span className="text-electric">Just clean.</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                Rinsed, checked, and walked with you before we pack up.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary btn-sm">
                  Get a Free Quote
                </Link>
                <Link href="/results" className="btn-glass btn-sm">
                  More results <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="wash-still mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <span className="chip chip-red">A real No BS job</span>
          <p className="on-slab mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Heavy green algae. Same wall, <span className="text-electric">just clean.</span>
          </p>
          <p className="on-slab mt-3 max-w-2xl text-base leading-relaxed text-chrome">
            Low pressure and the right cleaning mix kill the growth at the root, so siding comes clean without being damaged. Drag the line to compare.
          </p>
          <div className="mt-8">
            <BeforeAfterSlider
              before={BEFORE}
              after={AFTER}
              beforeAlt="Vinyl siding covered in heavy green algae before a soft wash"
              afterAlt="The same vinyl siding free of algae after a soft wash"
              title="Heavy green algae on siding"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
