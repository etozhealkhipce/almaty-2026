// Where the wheels stand. A wheel is a circle: its axle is as high as the highest point of the ground pushes it, a hand before the kerb stone already.
// Everything about sinking and hanging wheels is decided here, for the physics (support) and for the picture (pose). No three, runs in node.
import { BIKES } from '../bikes.js';
/** R: radius of the drawn tyre; k: its tread stands out by this much (up: with the tyres of the shop); t: half its width: src/bikes.js */
export const WHEEL = Object.fromEntries(Object.entries(BIKES).map(([k, b]) => [k, b.tyre]));
const U = [-.96, -.8, -.6, -.4, -.2, 0, .2, .4, .6, .8, .96], ROOT = U.map(u => Math.sqrt(1 - u * u)), clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** lay(x,z): what lies on the terrain (src/jolt/layers.js), gy(x,z): the terrain, ramp(x,z): height of a kicker's deck there or 0 */
export function createWheels({ lay, gy, ramp = () => 0 }) {
  const top = (x, z) => lay(x, z) + ramp(x, z);
  /** height of the axle of a wheel of radius R that stands at (x, z) and rolls along (fx, fz); half: half the width of the tyre; lean: a leaning wheel lies over the kerb beside it with its flank */
  function axle(x, z, fx, fz, R, half, lean = 0) {
    const g0 = gy(x, z), t0 = top(x, z); let best = -1e9;
    // true heights, seen from the ground under the hub: terrain, decks, layers and kickers in one. What is half a metre over him is a wall and the business of drive.js
    const T = (a, b) => { const d = gy(a, b) - g0; return d > .45 ? t0 : d + top(a, b); };
    for (let l = -1; l < 2; l++) {
      const ox = -fz * half * l, oz = fx * half * l; let ph = 0;
      for (let i = 0; i < 11; i++) {
        const u = U[i], t = u * R, h = T(x + ox + fx * t, z + oz + fz * t), y = h + ROOT[i] * R; if (y > best) best = y;
        if (i && (h - ph > .02 || ph - h > .02)) {                                             // an edge between two looks: found to the millimetre, or the wheel would climb it in steps
          let a = U[i - 1], b = u; const hi = Math.max(h, ph), up = h > ph; for (let k = 0; k < 6; k++) { const m = (a + b) / 2, q = T(x + ox + fx * m * R, z + oz + fz * m * R); if ((hi - q < Math.abs(h - ph) / 2) === up) b = m; else a = m; }
          const e = up ? b : a, w = hi + Math.sqrt(Math.max(0, 1 - e * e)) * R; if (w > best) best = w;
        }
        ph = h;
      }
    }
    if (lean > .12 || lean < -.12) {
      const s = lean > 0 ? -1 : 1, tn = Math.tan(Math.min(1.2, Math.abs(lean))), D = Math.min(.35, .2 * tn);
      for (let i = 0; i < 11; i += 2) {
        const t = U[i] * R, X = x + fx * t, Z = z + fz * t, px = -fz * s, pz = fx * s; let h0 = T(X + px * half, Z + pz * half), d0 = 0;
        for (let j = 1; j < 5; j++) {                                                          // kerb stones are a hand wide: no wider steps than that
          const d = D * j / 4, h = T(X + px * (half + d), Z + pz * (half + d));
          if (h - h0 > .02) { let a = d0, b = d; for (let k = 0; k < 5; k++) { const m = (a + b) / 2; if (T(X + px * (half + m), Z + pz * (half + m)) - h0 > .02) b = m; else a = m; } const y = Math.max(h, T(X + px * (half + b + .01), Z + pz * (half + b + .01))) - Math.max(b / tn, (1 - ROOT[i]) * R) + R; if (y > best) best = y; }
          h0 = h; d0 = d;
        }
      }
    }
    return g0 + best;
  }
  /** what the engine gets to stand on: E = the true height of the axle, y = the same with a short run-up before a step up, n = the slope. v: speed along (fx, fz), its sign says where he goes */
  function support(o, x, z, fx, fz, R, half, v) {
    const E = o.E = axle(x, z, fx, fz, R, half), g = gy(x, z), l0 = lay(x, z), s = v < -.05 ? -1 : 1, L = clamp(Math.abs(v) * .045, .1, .8); let P = E;
    for (let j = 1; j < 5; j++) { const t = L * j / 4 + R * .5, d = lay(x + fx * s * t, z + fz * s * t) - l0; if (d > .02) { const y = g + l0 + d * (1.05 - .25 * j) + R; if (y > P) P = y; } }
    o.y = P; o.ramp = Math.max(ramp(x, z), ramp(x - fx * R, z - fz * R), ramp(x + fx * R, z + fz * R)); o.kerb = o.ramp < .02 && (P - g - l0 - R > .015 || E - g - l0 - R > .05);
    // the slope of terrain and ramp; over an edge the side he comes from counts
    const T = (a, b) => gy(a, b) + ramp(a, b), T0 = g + ramp(x, z), a = (T(x + fx * .25, z + fz * .25) - T0) / .25, b = (T0 - T(x - fx * .25, z - fz * .25)) / .25, F = Math.abs(a - b) > .5 ? (Math.abs(a) < Math.abs(b) ? a : b) : (a + b) / 2;
    const c = (gy(x - fz * .3, z + fx * .3) - g) / .3, d = (g - gy(x + fz * .3, z - fx * .3)) / .3, S = Math.abs(c) < Math.abs(d) ? c : d;       // to the right of him
    o.F = clamp(F, -1, 1); const Q = clamp(S, -.6, .6), nx = -(o.F * fx - Q * fz), nz = -(o.F * fz + Q * fx), m = 1 / Math.hypot(nx, 1, nz); o.nx = nx * m; o.ny = m; o.nz = nz * m; return o;
  }
  /** The frame as it has to be drawn, so that both tyres touch the drawn ground. o ← {x, y, z, pitch}: origin (between the rear tyre and the road) and pitch for a group turned YXZ.
   *  ax: [rear, front] heights at which the engine has the axles (null: they stand); wheelie, stoppie: he stands on one wheel, turned by so much */
  function pose(o, kind, tyres, wb, x, z, a, lean, ax = null, wheelie = 0, stoppie = 0) {
    const W = WHEEL[kind] || WHEEL.bike, k = tyres ? W.up : W.k, R = W.R + k, fx = -Math.sin(a), fz = -Math.cos(a), cl = Math.cos(lean), low = (R - W.t - k) * (1 - Math.abs(cl)), half = W.t * .95;
    // two centimetres of that are swallowed: in steady riding both tyres stick to the ground
    const r = axle(x, z, fx, fz, R, half, lean) - low, r1 = ax ? Math.max(r, ax[0] - low + R - W.R - W.k - .02) : r; let th = ax ? Math.asin(clamp((ax[1] - ax[0]) / wb, -.95, .95)) : o.pitch || 0, c = Math.cos(th), f = 0; if (!(c > .5)) c = 1;
    for (let i = 0; i < (ax ? 1 : 2); i++) { f = axle(x + fx * wb * c, z + fz * wb * c, fx, fz, R, half, lean) - low; if (ax) f = Math.max(f, ax[1] - low + R - W.R - W.k - .02); th = Math.asin(clamp((f - r1) / wb, -.95, .95)); c = Math.cos(th); }
    let ry = r1, back = 0, t = th; if (stoppie > 0) { t = th - stoppie; ry = f - wb * Math.sin(t); back = wb * (c - Math.cos(t)); } else if (wheelie > 0) t = th + wheelie;
    o.ground = th; o.pitch = t; o.y = ry - W.R * Math.cos(t) * cl; const s = back + W.R * Math.sin(t) * cl; o.x = x + fx * s; o.z = z + fz * s; return o;
  }
  /** metres by which a frame drawn at o (turned a, lean, o.pitch) has a tyre in the ground, 0 when none */
  function depth(o, kind, tyres, wb, a, lean) {
    const W = WHEEL[kind] || WHEEL.bike, k = tyres ? W.up : W.k, R = W.R + k, fx = -Math.sin(a), fz = -Math.cos(a), cl = Math.cos(lean), low = (R - W.t - k) * (1 - Math.abs(cl)), s = Math.sin(o.pitch), c = Math.cos(o.pitch), y = o.y + W.R * c * cl, x = o.x - fx * W.R * s * cl, z = o.z - fz * W.R * s * cl;
    return Math.max(0, axle(x, z, fx, fz, R, W.t * .95, lean) - low - y, axle(x + fx * wb * c, z + fz * wb * c, fx, fz, R, W.t * .95, lean) - low - y - wb * s);
  }
  return { axle, support, pose, depth, top };
}
