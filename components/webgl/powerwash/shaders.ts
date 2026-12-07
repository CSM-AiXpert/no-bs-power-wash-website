/**
 * GLSL for the PowerWash background.
 *
 * The simulation is a standard stable-fluids solver (advection, vorticity
 * confinement, pressure projection) on half-float textures. On top of it:
 *  - an inject pass that drives fan-shaped pressure jets into the field
 *  - a surface pass that records where fast water has "cleaned" the slab
 *  - a display pass that renders the water as a glossy, refracting liquid
 *    over a procedural concrete slab.
 */

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 o;
`;

export const VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/** Copy with a per-channel scale (pressure decay, resize resampling). */
export const COPY = `${HEAD}
uniform sampler2D uSrc;
uniform vec4 uScale;
void main() { o = texture(uSrc, vUv) * uScale; }`;

export const CURL = `${HEAD}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  o = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`;

export const VORTICITY = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uCurlStrength;
uniform float uDt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= uCurlStrength * C;
  force.y *= -1.0;
  vec2 vel = texture(uVelocity, vUv).xy + force * uDt;
  o = vec4(clamp(vel, -2000.0, 2000.0), 0.0, 1.0);
}`;

export const DIVERGENCE = `${HEAD}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`;

export const PRESSURE = `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float div = texture(uDivergence, vUv).x;
  o = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`;

export const GRADIENT = `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 vel = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  o = vec4(vel, 0.0, 1.0);
}`;

/**
 * Semi-Lagrangian advection. uShift slides the whole field with page scroll
 * so the water and slab sit at a parallax depth under the content.
 * Anything advected in from outside the viewport is empty (open boundary).
 */
export const ADVECT = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uSrc;
uniform vec2 uSimTexel;
uniform float uDt;
uniform vec4 uDissipation;
uniform vec2 uShift;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uSimTexel - uShift;
  vec2 inb = step(vec2(0.0), coord) * step(coord, vec2(1.0));
  vec4 v = texture(uSrc, coord) * (inb.x * inb.y);
  o = v / (1.0 + uDissipation * uDt);
}`;

/**
 * Pressure jets. Each segment is a fan: narrow at the nozzle (a), wide at
 * the impact line (b). Mode 0 steers velocity toward the jet velocity;
 * mode 1 lays down water (r) and foam (g), foam weighted toward impact.
 */
export const INJECT = `${HEAD}
uniform sampler2D uSrc;
uniform float uAspect;
uniform int uCount;
uniform int uMode;
uniform float uRate;
uniform vec4 uA[4];
uniform vec4 uP[4];
uniform vec4 uV[4];
void main() {
  vec4 base = texture(uSrc, vUv);
  vec2 p = vec2(vUv.x * uAspect, vUv.y);
  for (int i = 0; i < 4; i++) {
    if (i >= uCount) break;
    vec2 a = uA[i].xy;
    vec2 ab = uA[i].zw - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    float d = length(p - (a + ab * t));
    float r = mix(uP[i].x, uP[i].y, t);
    float w = exp(-(d * d) / (r * r)) * uP[i].z;
    if (uMode == 0) {
      float k = clamp(w * uRate * (1.0 - 0.5 * t), 0.0, 1.0);
      base.xy = mix(base.xy, uV[i].xy, k);
    } else {
      base.r = max(base.r, uV[i].x * w);
      base.g = max(base.g, uV[i].y * w * smoothstep(0.2, 1.0, t));
    }
  }
  o = base;
}`;

/**
 * Slab state. r = how clean the concrete is (fast water scours it, grime
 * creeps back slowly). g = wetness (fresh water wets it, it dries off).
 */
export const SURFACE = `${HEAD}
uniform sampler2D uSrc;
uniform sampler2D uVelocity;
uniform sampler2D uDye;
uniform float uDt;
uniform vec2 uShift;
uniform float uSpeedRef;
void main() {
  vec2 coord = vUv - uShift;
  vec2 inb = step(vec2(0.0), coord) * step(coord, vec2(1.0));
  vec2 s = texture(uSrc, coord).xy * (inb.x * inb.y);
  float speed = length(texture(uVelocity, vUv).xy) / uSpeedRef;
  float water = texture(uDye, vUv).r;
  float blast = smoothstep(0.3, 0.85, speed) * smoothstep(0.1, 0.55, water);
  s.x += (1.0 - s.x) * blast * 3.2 * uDt;
  s.x *= 1.0 - 0.022 * uDt;
  s.y = max(s.y * (1.0 - 0.5 * uDt), smoothstep(0.04, 0.4, water));
  o = vec4(s, 0.0, 1.0);
}`;

export const DISPLAY = `${HEAD}
uniform sampler2D uDye;
uniform sampler2D uVelocity;
uniform sampler2D uSurface;
uniform vec2 uDyeTexel;
uniform vec2 uSimTexel;
uniform float uAspect;
uniform float uTime;
uniform float uScroll;
uniform vec3 uLight;
uniform vec3 uWater;
uniform vec3 uRim;
uniform vec3 uAbsorb;
uniform vec2 uPool;
uniform float uExposure;
uniform vec4 uJetA[2];
uniform vec4 uJetP[2];

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p + vec2(3.1, 1.7);
    a *= 0.5;
  }
  return v;
}

/* Broom-finished concrete slab with control joints, grime and mildew. */
vec3 slab(vec2 w, float clean, float wet, out float grain) {
  float g1 = vnoise(w * vec2(190.0, 320.0));
  float g2 = vnoise(w * 64.0 + 11.0);
  grain = g1 * 0.5 + g2 * 0.5;
  float blot = fbm(w * 2.2);
  float grime = smoothstep(0.36, 0.8, fbm(w * 1.25 + vec2(5.2, 1.3)));

  mat2 rot = mat2(0.990, 0.140, -0.140, 0.990);
  vec2 q = rot * w * 1.08;
  vec2 gq = abs(fract(q) - 0.5);
  float e = 0.5 - max(gq.x, gq.y);
  float aa = fwidth(q.y) * 1.2;
  float joint = 1.0 - smoothstep(aa * 0.4, aa * 1.6, e);
  float jointLip = (1.0 - smoothstep(aa * 1.6, aa * 3.2, e)) - joint;

  vec3 dirty = vec3(0.0105, 0.0121, 0.0138) * (0.55 + 0.9 * grain) * (0.7 + 0.6 * blot);
  dirty = mix(dirty, vec3(0.0052, 0.0066, 0.0057), grime * 0.8);
  vec3 cleanC = vec3(0.034, 0.038, 0.044) * (0.74 + 0.52 * grain) * (0.86 + 0.28 * blot);
  float c = smoothstep(0.2, 0.8, clean + (grain - 0.5) * 0.5 + (blot - 0.5) * 0.25);
  vec3 col = mix(dirty, cleanC, c);
  col *= 1.0 - 0.6 * joint;
  col += vec3(0.005, 0.006, 0.007) * jointLip * (0.3 + c);
  col *= mix(1.0, 0.6, wet);
  return col;
}

/*
 * The jet itself: a fan of high-pressure spray from the nozzle (A.xy) to
 * the impact line (A.zw). Returns (streaks, core, droplets).
 */
vec3 spray(vec2 p, vec4 A, vec4 Pm, float seed) {
  vec2 a = A.xy;
  vec2 ab = A.zw - a;
  float len = max(length(ab), 1e-4);
  vec2 dir = ab / len;
  vec2 rel = p - a;
  float along = dot(rel, dir);
  float t = along / len;
  float across = dot(rel, vec2(-dir.y, dir.x));
  float r = mix(Pm.x, Pm.y * 1.35, clamp(t, 0.0, 1.0));
  float x = across / r;
  float span = smoothstep(-0.02, 0.08, t) * (1.0 - smoothstep(0.72, 1.08, t)) * Pm.z;
  float m = exp(-x * x) * span;
  float s1 = vnoise(vec2(along * 9.0 - uTime * 26.0, x * 3.5 + seed));
  float s2 = vnoise(vec2(along * 23.0 - uTime * 41.0, x * 7.0 + seed + 5.0));
  float streak = smoothstep(0.38, 1.0, s1 * 0.6 + s2 * 0.55) * m;
  float core = exp(-x * x * 16.0) * span * (1.0 - 0.6 * clamp(t, 0.0, 1.0));
  /* droplets: short motion-blurred streaks flying down the jet */
  vec2 dq = vec2(along * 150.0 - uTime * 95.0, x * 9.0);
  vec2 df = fract(dq) - 0.5;
  float dc = hash12(floor(dq) + seed);
  float shape = smoothstep(0.5, 0.12, length(df * vec2(1.0, 2.4)));
  float drops = step(0.972, dc) * shape * m * smoothstep(0.15, 0.6, t);
  return vec3(streak, core, drops);
}

void main() {
  vec2 uv = vUv;
  vec4 dC = texture(uDye, uv);
  float wL = texture(uDye, uv - vec2(uDyeTexel.x, 0.0)).r;
  float wR = texture(uDye, uv + vec2(uDyeTexel.x, 0.0)).r;
  float wB = texture(uDye, uv - vec2(0.0, uDyeTexel.y)).r;
  float wT = texture(uDye, uv + vec2(0.0, uDyeTexel.y)).r;
  float w = dC.r;
  float foam = dC.g;
  vec3 n = normalize(vec3((wL - wR) * 5.0, (wB - wT) * 5.0, 1.0));
  float lap = wL + wR + wB + wT - 4.0 * w;
  float wm = smoothstep(0.015, 0.2, w);

  /* light pool from the work light, plus ambient */
  vec2 pd = (uv - uPool) * vec2(uAspect, 1.0);
  float pool = exp(-dot(pd, pd) * 1.5);
  float amb = 0.85 + 1.0 * pool;

  /* slab seen through the water, bent by its surface */
  vec2 ruv = uv + n.xy * 0.02 * wm;
  vec4 s = texture(uSurface, ruv);
  vec2 world = vec2(ruv.x * uAspect, ruv.y - uScroll);
  float grain;
  vec3 col = slab(world, s.x, s.y, grain) * amb;
  col += uLight * 0.006 * pool;

  /* wet concrete glints and reflects the light */
  float glint = pow(vnoise(world * 340.0 + 3.7), 12.0);
  col += (uLight * 0.5 + 0.5) * glint * s.y * (0.15 + pool) * 0.25;
  col += uLight * s.y * pool * 0.010;

  /* caustics where the water surface focuses light onto the slab */
  float caustic = clamp(-lap * 9.0, 0.0, 1.0) * wm;
  col += uLight * caustic * (0.02 + 0.07 * pool);

  /* body of the water: absorbs warm light, scatters the tint */
  col *= exp(-uAbsorb * w * 1.1);
  col += uWater * (1.0 - exp(-w * 1.6)) * (0.015 + 0.06 * pool);

  /* glossy highlights: key light, rim light, fresnel */
  vec3 H1 = normalize(vec3(0.45, 0.62, 0.85) + vec3(0.0, 0.0, 1.0));
  vec3 H2 = normalize(vec3(-0.7, -0.35, 0.6) + vec3(0.0, 0.0, 1.0));
  float sp1 = pow(max(dot(n, H1), 0.0), 140.0);
  float sp2 = pow(max(dot(n, H2), 0.0), 38.0);
  float fres = pow(1.0 - n.z, 2.4);
  col += vec3(1.0) * sp1 * wm * (0.25 + 0.6 * pool);
  col += uRim * (sp2 * 0.15 + fres * 0.5) * wm;

  /* foam and spray texture that travels with the flow */
  vec2 vel = texture(uVelocity, uv).xy * uSimTexel;
  float speed = length(vel);
  vec2 fw = vec2(uv.x * uAspect, uv.y);
  vec2 vv = vec2(vel.x * uAspect, vel.y) * 0.3;
  float ph = fract(uTime * 0.7);
  float n0 = vnoise((fw - vv * ph) * 95.0);
  float n1 = vnoise((fw - vv * fract(ph + 0.5)) * 95.0 + 19.7);
  float fn = mix(n0, n1, abs(ph * 2.0 - 1.0));
  float fo = smoothstep(0.18, 0.9, foam * (0.45 + 1.05 * fn));
  vec3 foamCol = mix(vec3(0.75, 0.85, 1.0), uWater, 0.25) * (0.09 + 0.12 * pool);
  col = mix(col, foamCol, fo * 0.8);
  col += uWater * smoothstep(0.5, 1.6, speed) * fn * 0.06 * wm;

  /* mist: sparse droplets flickering in the spray */
  vec2 gc = gl_FragCoord.xy / 3.0;
  vec2 cid = floor(gc);
  vec2 jitter = vec2(hash12(cid + 1.7), hash12(cid + 9.1)) - 0.5;
  float dotm = smoothstep(0.34, 0.08, length(fract(gc) - 0.5 + jitter * 0.3));
  float cell = hash12(cid + floor(uTime * 20.0) * vec2(7.13, 3.71));
  float drop = step(0.993, cell) * dotm * smoothstep(0.2, 0.7, foam + speed * 0.2);
  col += vec3(0.85, 0.95, 1.0) * drop * 0.5;

  /* the jets: streaking spray, a hard white core, flying droplets */
  vec2 pj = vec2(uv.x * uAspect, uv.y);
  vec3 j = spray(pj, uJetA[0], uJetP[0], 3.0) + spray(pj, uJetA[1], uJetP[1], 41.0);
  vec3 sprayCol = mix(uWater, vec3(0.86, 0.94, 1.0), 0.55);
  col += sprayCol * j.x * (0.09 + 0.16 * pool);
  col += vec3(0.9, 0.96, 1.0) * j.y * 0.2;
  col += vec3(0.9, 0.97, 1.0) * min(j.z, 1.0) * 0.55;
  col += uWater * fo * 0.02;

  /* vignette, exposure tone map, sRGB, dither */
  vec2 vq = (uv - vec2(0.52, 0.5)) * vec2(uAspect, 1.0);
  col *= mix(0.68, 1.0, smoothstep(1.4, 0.25, length(vq)));
  col = 1.0 - exp(-col * uExposure);
  col = pow(col, vec3(1.0 / 2.2));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * (2.5 / 255.0);
  o = vec4(col, 1.0);
}`;
