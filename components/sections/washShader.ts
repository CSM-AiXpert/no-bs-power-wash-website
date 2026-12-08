/*
  WebGL2 shader for the home page wash (components/sections/WashReveal.tsx).

  Everything here is a pure function of the scroll-driven wand travel uT plus
  a clock for the moving water, so scrolling back up un-washes the wall
  exactly.

  Coordinates
  - s    screen uv, y down
  - buv  uv of the BEFORE photo (2000x1125), y down
  - P    BEFORE photo pixels / 1125 (isotropic, y down)
  - J    screen in stage heights (x * aspect, y down), for the jet

  The AFTER photo was taken from a different stance. The siding is a plane,
  so a homography uH (solved with SIFT + RANSAC on the wall) maps it onto
  the BEFORE photo exactly; only the siding is washed, so nothing off that
  plane (trees, yard) ever crosses the seam.

  The siding courses converge on a vanishing point VP (fitted to 51 detected
  course lines, median error 0.12 deg). Rows of the wash are lines through
  VP, so each pass follows the laps in perspective like a real wand.
*/

export const WASH_VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

export const WASH_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;

uniform sampler2D uBefore;
uniform sampler2D uAfter;
uniform mat3 uH;        // BEFORE px -> AFTER px
uniform vec4 uCover;    // buv = (s - xy) / zw
uniform float uZoom;
uniform float uAspect;
uniform float uT;       // wand travel 0..1
uniform float uN;       // passes
uniform float uSpray;   // jet strength 0..1
uniform float uDry;     // 0..1, the finished wall dries off
uniform float uTime;
uniform vec2 uNoz;      // impact point, P space
uniform float uR;       // impact radius, P units
uniform vec2 uNozS;     // impact point, J space
uniform vec2 uTip;      // nozzle tip (off frame), J space
uniform vec4 uRange;    // path x from/to (P), visible photo y from/to

const vec2 IMG = vec2(2000.0, 1125.0);
const vec2 VP = vec2(1.968889, 0.4);
// siding extent: corner trim to porch frame, top course to bottom course
const vec4 WALL = vec4(0.128889, 1.235556, -0.41, 0.375);

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
             mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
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

float vOf(vec2 P) { return (P.y - VP.y) / (VP.x - P.x); }
float vTopAt(float x) { return max(WALL.z, (uRange.z - VP.y) / (VP.x - x)); }
float vBotAt(float x) { return min(WALL.w, (uRange.w - VP.y) / (VP.x - x)); }
/* path parameter (0..1) at which the wand crosses x on pass r */
float sAt(float r, float x) {
  float u = clamp((x - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0);
  float d = mod(r, 2.0) < 0.5 ? u : 1.0 - u;
  return (r + d) / uN;
}

/* the jet: x core, y mist, z splash at the wall, w droplets */
vec4 jet(vec2 J) {
  vec2 ab = uNozS - uTip;
  float L = max(length(ab), 1e-4);
  vec2 d = ab / L;
  vec2 n = vec2(-d.y, d.x);
  vec2 rel = J - uTip;
  float t = dot(rel, d) / L;
  // a real stream sags a little under gravity on its way to the wall
  float x = dot(rel, n) - 0.05 * L * t * (1.0 - t) * n.y;
  vec2 q = J - uNozS;
  float rho = length(q);
  if (abs(x) > 0.1 && rho > 0.18) return vec4(0.0);

  float inside = smoothstep(-0.02, 0.06, t) * (1.0 - smoothstep(0.985, 1.03, t));
  float w = mix(0.0018, 0.0105, t);
  float s1 = vnoise(vec2(t * L * 40.0 - uTime * 34.0, x / w * 1.2));
  float s2 = vnoise(vec2(t * L * 110.0 - uTime * 58.0, x / w * 2.4 + 5.0));
  float core = exp(-(x * x) / (w * w)) * inside * (0.35 + 0.9 * s1 * s2) * mix(1.0, 0.6, t);
  float wm = mix(0.005, 0.042, t * t);
  float mist = exp(-(x * x) / (wm * wm)) * inside * smoothstep(0.15, 1.0, t)
             * (0.15 + 0.85 * fbm(vec2(t * L * 12.0 - uTime * 8.0, x * 55.0)));
  // droplets shed off the stream as it nears the wall
  vec2 dq = vec2(t * L * 120.0 - uTime * 90.0, x * 160.0);
  float shed = step(0.94, hash12(floor(dq))) * smoothstep(0.45, 0.1, length(fract(dq) - 0.5))
             * exp(-(x * x) / (wm * wm * 1.6)) * smoothstep(0.55, 0.95, t) * inside;

  // impact: a mist cloud and a rebound fan thrown off the siding
  // (cloudy, not radial: spokes read as a firework, not water)
  float th = atan(q.y, q.x);
  vec2 qs = q * vec2(0.8, 1.15) + vec2(0.0, 0.012);   // spreads along the laps, sags a touch
  float rs = length(qs);
  float fan = fbm(q * 34.0 + vec2(uTime * 1.6, -uTime * 3.2)) * exp(-rs / 0.028);
  float ball = exp(-(rs * rs) / (0.075 * 0.075)) * (0.15 + 0.85 * fbm(q * 22.0 + uTime * vec2(1.1, -2.4)));
  vec2 pc = vec2(th * 9.0, rho * 60.0 - uTime * 16.0);
  vec2 fc = fract(pc) - 0.5;
  float drop = step(0.93, hash12(floor(pc))) * smoothstep(0.3, 0.05, length(fc * vec2(1.0, 0.8)))
             * exp(-rho / 0.06) * step(0.016, rho);
  return vec4(core, mist, fan * 0.35 + ball * 0.5, drop * 0.6 + shed);
}

void main() {
  vec2 s = vec2(vUv.x, 1.0 - vUv.y);
  vec2 sz = 0.5 + (s - 0.5) / uZoom;
  vec2 buv = (sz - uCover.xy) / uCover.zw;
  vec2 P = vec2(buv.x * IMG.x / IMG.y, buv.y);

  vec3 before = texture(uBefore, buv).rgb;
  vec3 hp = uH * vec3(buv * IMG, 1.0);
  vec3 after = texture(uAfter, hp.xy / hp.z / IMG).rgb;

  /* the siding, in perspective */
  float v = vOf(P);
  float wall = smoothstep(WALL.x, WALL.x + 0.004, P.x) * (1.0 - smoothstep(WALL.y - 0.004, WALL.y, P.x))
             * smoothstep(WALL.z, WALL.z + 0.004, v) * (1.0 - smoothstep(WALL.w - 0.004, WALL.w, v));

  /* which pass covers this pixel; edges wander like a hand-held wand */
  float vT = vTopAt(P.x);
  float vB = vBotAt(P.x);
  float tr = (v - vT) / max(vB - vT, 1e-3);
  float nb = fbm(P * vec2(6.0, 20.0)) - 0.5;
  float rf = (tr + nb * 0.32 / uN) * uN;
  float r = clamp(floor(rf), 0.0, uN - 1.0);
  float fr = rf - r;
  float ne = fbm(P * vec2(16.0, 8.0) + 4.0) - 0.5;
  float age = uT - sAt(r, P.x) + ne * 0.012;
  float c = smoothstep(-0.008, 0.012, age);
  // how long ago this pixel was washed, whichever pass reached it
  float wAge = max(age, 0.0);
  if (r > 0.0) {
    float ageUp = uT - sAt(r - 1.0, P.x);
    float spill = 1.0 - smoothstep(0.0, 0.2 + 0.3 * (ne + 0.5), fr);
    float cu = smoothstep(0.0, 0.03, ageUp) * spill;
    if (cu > c) wAge = max(ageUp, 0.0);
    c = max(c, cu);
  }
  float dn = length((P - uNoz) * vec2(0.75, 1.0)) / max(uR, 1e-4);
  float disc = (1.0 - smoothstep(0.45, 1.0, dn + ne * 0.5)) * step(0.02, uSpray);
  c = max(c, disc);

  /* grime lifts in grains and splotches as the wash reaches it, never a
     crossfade between the two photos */
  float grain = clamp(vnoise(P * 420.0) * 0.4 + vnoise(P * 130.0 + 9.0) * 0.3 + fbm(P * 24.0) * 0.45 - 0.05, 0.06, 0.94);
  float clean = smoothstep(grain - 0.07, grain + 0.07, c) * wall;
  float front = clamp(c * 2.5, 0.0, 1.0) * (1.0 - clean) * wall;

  /* below the washed rows: rinse water wetting the wall, with darker lanes */
  float f = uT * uN;
  float rc = min(floor(f), uN - 1.0);
  float uc = sAt(rc, P.x) * uN - rc;
  float m = rc + step(uc, f - rc);
  float since = uT - sAt(m - 1.0, P.x);
  float below = rf - m;
  float has = step(0.5, m) * step(0.0, below);
  float laneA = vnoise(vec2(P.x * 150.0, P.y * 3.0));
  float laneB = vnoise(vec2(P.x * 47.0, 1.7));
  float lane = smoothstep(0.55, 0.85, laneA * 0.7 + laneB * 0.45);
  float lenR = min(2.2, since * uN * 2.6) * (0.5 + 0.8 * laneB);
  float run = has * (1.0 - smoothstep(lenR * 0.4, lenR, below));
  float sheetBelow = has * exp(-below * 2.4) * smoothstep(0.0, 0.03, since);
  float runoff = (lane * run * 0.6 + sheetBelow * 0.4) * wall * (1.0 - clean) * (1.0 - uDry);

  vec3 col = mix(before, after, clean);

  /* the wash front: dirty water darkening the grime it is lifting */
  col *= 1.0 - 0.14 * front;

  /* fresh-washed siding is wet: darker, richer, with water sheeting over
     the bright faces of the laps */
  float wet = clean * exp(-wAge * uN * 1.0) * (1.0 - uDry);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, mix(vec3(lum), col, 1.25) * 0.86, wet);
  float lumA = dot(after, vec3(0.299, 0.587, 0.114));
  float flow = vnoise(vec2(P.x * 60.0, P.y * 14.0 - uTime * 1.6)) * 0.55
             + vnoise(vec2(P.x * 170.0, P.y * 30.0 - uTime * 2.6)) * 0.45;
  col += vec3(0.95, 0.97, 1.0) * smoothstep(0.6, 0.92, lumA) * smoothstep(0.5, 0.85, flow) * wet * 0.32;

  col *= 1.0 - 0.1 * runoff;
  col += vec3(0.9, 0.94, 0.97) * pow(vnoise(vec2(P.x * 150.0, P.y * 8.0 - uTime * 2.5)), 8.0) * lane * run * wall * (1.0 - clean) * 0.25;

  /* suds: only on the newest strip and right around the impact */
  float suds = smoothstep(0.58, 0.8, vnoise(P * 700.0 + vec2(0.0, -uTime * 0.3))) * 0.6
             + smoothstep(0.52, 0.86, fbm(P * 55.0 + vec2(0.0, -uTime * 0.15))) * 0.5;
  float near = 1.0 - smoothstep(0.25, 1.05, dn);
  float foam = clamp((clean * exp(-wAge * uN * 9.0) * 0.6 + near * 0.4 * uSpray) * suds, 0.0, 1.0) * wall;
  col = mix(col, vec3(0.96, 0.98, 1.0), foam * 0.55);

  /* the jet: a faint shadow sleeve for contrast, then the water as light */
  vec2 J = vec2(s.x * uAspect, s.y);
  vec4 j = jet(J) * uSpray;
  col *= 1.0 - 0.14 * clamp(j.y * 1.4 + j.x * 0.5, 0.0, 1.0);
  col += vec3(0.88, 0.94, 1.0) * (j.x * 0.85 + j.y * 0.24 + j.z * 0.45 + j.w * 0.9);
  col = min(col, vec3(1.0));

  /* soft frame falloff so the glass panels sit on a calmer edge */
  vec2 vq = (s - 0.5) * vec2(uAspect, 1.0);
  col *= mix(0.74, 1.0, smoothstep(1.15, 0.35, length(vq)));
  o = vec4(col, 1.0);
}`;
