// The other riding, a choice in the pause menu ('Езда': 'Аркадная', also ?drive=game); the default is the real one, src/bike.js. The same man, lean, wheels and body as there, but the numbers and the helps are for fun: he is very strong, does not tire,
// goes where one points at once, and grip does not run out by steering. No held drift, no combos, no turbo. The numbers of each kind are PLAY in src/bikes.js.
// The state has the fields of createBike(), so src/drive.js, src/jolt/rig.js, src/hero.js and src/camera.js need not know which one it is.
import { G } from './bikes.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, ease = (k, h) => 1 - Math.exp(-k * h), D = Math.PI / 180;
/** SLIDE: Space held in a bend: how fast the nose comes round, rad/s, for how long at most, s, how far at most, rad; how fast he goes the new way then, 1/s; what it costs, m/s² */
export const SLIDE = { spin: 3.9, time: .5, most: 1.2, catch: 7.5, cost: 4.5 };
/** share of the speed that a surface leaves him; how much of the brakes and of the tightest bend a slippery road takes at a grip of 0 */
export const OFF = { road: 1, paving: 1, leaves: .97, grass: .88, ditch: .85 }, SLIP = { stop: .7, wide: .5 };
/** the tightest path at v m/s, m */
export const radius = (P, v, mu = 1) => (P.turn[0] * (1 - .42 * (1 - ss(.5, 3.2, v))) + P.turn[1] * v * v) * (1 + SLIP.wide * (1 - Math.min(1, mu)));

export function createGameBike() {
  const s = { S: 0, b: 0, lean: 0, leanV: 0, kap: 0, wish: 0, wishV: 0, P: 0, brk: 0, back: 0, lift: 0, liftV: 0, low: 0, res: 1, snap: 1, acc: 0, yr: 0, slew: 0, use: 0, warn: 0, load: [.5, .5], locked: 0, hit: 0, bars: 0, fell: '', slide: 0, t: 0, turned: 0, dir: 0, spent: 0 };
  s.reset = () => { const r = s.res; for (const k in s) if (typeof s[k] === 'number') s[k] = 0; s.res = r; s.snap = 1; s.fell = ''; };
  /** as in src/bike.js; K.play = the row of PLAY, c.off = share of the speed on this ground */
  s.step = (h, K, c) => {
    const P = K.play, v = s.S, sn = c.grade / Math.hypot(1, c.grade), mu = Math.min(1, c.mu), w = c.steer ? P.quick : P.release;
    // ---- the key as a wish that is there at once and never overshoots
    s.wishV += (w * w * (c.steer - s.wish) - 2 * w * s.wishV) * h; s.wish = clamp(s.wish + s.wishV * h, -1, 1);
    s.brk += (c.brk - s.brk) * ease(c.brk > s.brk ? 26 : 18, h); s.back += (c.brk - s.back) * ease(8, h); s.low += (ss(5, 11, v) - s.low) * ease(1.6, h);
    // ---- along: pull towards the speed of W or of Shift; without it, or faster than that, he rolls
    const n = c.sprint ? 1 : 0, V = P.speed[n] / 3.6 * (c.off ?? 1) / (1 + P.climb[n] * Math.max(0, c.grade)), roll = P.roll[0] + P.roll[1] * v * v;
    let a = c.thr && v < V ? P.pull[n] * c.thr * (1 - (v / V) ** 2) + Math.max(0, -G * sn) : v > .02 || Math.abs(G * sn) > 1.2 ? -roll - G * sn : 0;
    if (s.brk > .01) a -= s.brk * P.stop * (1 - SLIP.stop * (1 - mu)) * (.45 + .55 * ss(0, 1.6, v));
    // ---- Space held in a bend: the back wheel comes round, then he goes where the nose points. It ends by itself and needs a new press
    if (!c.skid) s.spent = 0; else if (!s.slide && !s.spent && v > 2.5 && Math.abs(c.steer) > .2) { s.slide = s.spent = 1; s.t = s.turned = 0; s.dir = Math.sign(c.steer); }
    const b0 = s.b; if (s.slide) { s.t += h; const spin = s.dir * SLIDE.spin * ss(0, .07, s.t); s.turned += SLIDE.spin * h; a -= SLIDE.cost * (.6 + Math.abs(Math.sin(s.b))); s.yr += (s.b * 2.6 - s.yr) * ease(20, h); s.b += (spin - s.yr) * h; if (!c.skid || s.turned > SLIDE.most || s.t > SLIDE.time || v < 1.2) s.slide = 0; }
    // ---- across: he goes the way the wish says; what is left of a slide or of a landing turns into his way
    else { const k = 1 - Math.exp(-SLIDE.catch * h), left = s.b * k; s.b -= left; s.yr = s.wish * v / radius(P, v, mu) + left / h; }
    s.slew = (s.b - b0) / h; s.locked = s.slide;
    s.acc += (a - s.acc) * ease(s.brk > .1 || s.slide ? 30 : 13, h); if (v + s.acc * h < 0 || v < .06 && !c.thr && a <= 0) s.acc = -v / h; s.S = v + s.acc * h;
    // ---- the lean that belongs to it, a little less than physics asks: it follows the wish, so it is as soft as that. The bars first go a touch the other way, only to look at
    const to = clamp(Math.atan(s.wish * v * v / radius(P, v, mu) / G) * .84 + (s.slide ? s.dir * .3 : 0) + clamp(s.b * .35, -.3, .3), -P.lean * D, P.lean * D), l0 = s.lean; s.lean += (to - s.lean) * ease(34, h); s.leanV = (s.lean - l0) / h;
    s.kap = s.wish / radius(P, v, mu); s.bars = clamp(Math.atan(s.kap * K.wb), -.72, .72) - s.b * .7 - clamp(s.wishV / P.quick, -1, 1) * .07 * ss(3, 7, v);
    s.lift += ((c.front ? .42 : 0) - s.lift) * ease(c.front ? 7 : 10, h);
    // ---- only to be seen and heard: how hard he works. He never runs out of it
    s.P = c.thr ? 260 + 420 * n : 0; s.hit = c.thr ? 420 * ss(1, 3.4, s.acc) : 0; s.res = clamp(s.res + (n && c.thr ? -h / 28 : h / 12), .37, 1); s.snap = 1; s.load[1] = clamp(.5 - s.acc * .06, .1, .95); s.load[0] = 1 - s.load[1];
    return s;
  };
  return s;
}
