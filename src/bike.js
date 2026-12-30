// How a bicycle rides: power against air, rolling and slope; two tyres with a friction circle each and the load that is on them; a lean that is reached through the bars.
// Pure numbers, no three, no engine. src/drive.js asks it at every step on the ground and hands the result to the wheels and springs of src/jolt/rig.js.
//
// Along (as in the book of D. G. Wilson, "Bicycling Science", ch. 4-6):  m' dv/dt = P·eff/v − ½ρ·CdA·v² − Crr·N − m·g·sin(slope) − brakes
// Across, the bicycle as a pendulum on a line (Timoshenko & Young 1948; Meijaard et al. 2007 have the whole of it):  H·φ'' = g·sin φ − cos φ·(v²κ + b·v·κ')
//   φ lean, κ = 1/radius of the path of the rear wheel = tan(bars)/wheelbase, b = weight ahead of the rear contact. To lean to the left the road has to push the wheels to the right first: turned round for κ',
//   this equation IS the countersteer. For the game g is ACROSS here and b is shortened by REACH. The rider chooses φ'' (a calm critically damped way to the lean he wants), makes a part of it with his hips and shoulders (BODY), the bars follow from the rest, and the tyres say how much there is.
// Loads: rear = m·g·cos(slope)·c/wb − F·h/wb, F = what the road pushes back with. Below zero the rear wheel leaves the ground.
import { G, RHO } from './bikes.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, ease = (k, h) => 1 - Math.exp(-k * h), D = Math.PI / 180;
// FOR THE GAME, across only (along everything is as real as before): a true bicycle needs .7 s to come round, because it first has to steer the wrong way. Here he throws it over with his body,
// so the way follows the lean, and the lean follows the key: 90 % of a bend in about .4 s. What stays is the weight: it is still the lean that turns him, and it takes its time.
/** the tightest path he rides at walking pace, m; how fast the wish of a key grows, 1/s; the lean at which he is lost, rad */
export const TIGHT = 1.7, WISH = 17.5, FALL = 1.02;
/** the widening of the tightest bend with speed begins at NEAR, m: radius = NEAR + v² / (ACROSS · tan(K.lean)); how much a given lean turns him, m/s² (9.81 = real: here a bend needs a little less lean) */
export const NEAR = .7, ACROSS = 11.3;
/** how much of a change of lean he makes with hips and shoulders instead of the bars; how near to the edge of the grip he leans of his own will; a key that is only tapped asks for less than its share: 0 = in proportion */
export const BODY = .95, EDGE = .92, SOFT = .4;
/** the hardest he throws himself over, rad/s²; how fast the bars may change the bend, 1/m per second */
export const MOST = 21, BARS = 6;
/** how the lean comes to rest: 1 = creeps up to it, less = arrives sooner; how much of the time that the front wheel needs to bring the back one round is left, 1 = real */
export const CALM = .75, REACH = .5;
/** on a slippery road or with the brakes on, the back wheel creeps out by so much as he comes near to the edge, rad: seen and heard before anything is lost
 *  HOLDS: so long after he has laid himself into a bend he can still take it back when far too much is asked of the tyres, s; LOST: the share of that help which is gone later (a wheel kept locked in a full bend: he falls); SHOW: the turn of the bars the wrong way that is only seen, rad */
export const CREEP = .1, HOLDS = .3, LOST = .86, SHOW = .055;

/** power that a steady speed takes, W at the pedals */
export const powerAt = (K, v, grade = 0, crr = 0, low = 1) => { const c = 1 / Math.hypot(1, grade), N = (K.m + K.rider) * G; return v * (.5 * RHO * (K.cda[0] + (K.cda[1] - K.cda[0]) * low * ss(5, 9, v)) * v * v + (K.crr + crr) * N * c + N * grade * c) / K.eff; };

/** the most he leans at v² with so much grip, m/s² to the side */
const most_ = (K, V2, grip) => Math.atan(Math.min(EDGE * grip, V2 / Math.max(TIGHT, NEAR + V2 / (ACROSS * Math.tan(K.lean * D)))) / ACROSS);
/** for whoever steers by himself (src/bench.js, tools/people): the key, -1 … 1, that brings a bend of the curvature k = 1/m at v m/s */
export const steerFor = (K, v, k, mu = 1) => { const V2 = Math.max(.3, v * v), y = Math.min(1, Math.atan(V2 * Math.abs(k) / ACROSS) / most_(K, V2, K.mu * K.side * G * mu)), a = 1 - SOFT; return Math.sign(k) * (Math.sqrt(a * a + 4 * SOFT * y) - a) / (2 * SOFT); };

export function createBike() {
  const s = { S: 0, b: 0, lean: 0, leanV: 0, kap: 0, wish: 0, wishV: 0, P: 0, brk: 0, back: 0, lift: 0, liftV: 0, low: 0, res: 1, snap: 1, feel: 9, acc: 0, yr: 0, use: 0, useF: 0, useR: 0, warn: 0, deep: 0, load: [.5, .5], locked: 0, wag: 0, fell: '', bars: 0, hit: 0, took: 0 };
  /** at rest, or somewhere else */
  s.reset = () => { const r = s.res, q = s.snap; for (const k in s) if (typeof s[k] === 'number') s[k] = 0; s.res = r; s.snap = q; s.feel = 9; s.fell = ''; };
  /**
   * S: speed over the ground, b: slip angle (nose left of the way he goes +), changed in place. K: a row of BIKES.
   * c = {thr 0…1, sprint, brk 0…1, steer −1…1, skid: the rear wheel is held, front: only the front brake and no weight back (a trick), mu, crr: of the ground, grade, wheels: 3 = both on the ground, pedal: the cranks are free}
   * afterwards: S, b, acc (m/s², along), yr (how fast the way turns), lean, leanV, bars (rad), use (0 … 1 and over: how much of the grip), warn, lift (rear wheel up, rad), load, res, fell
   */
  s.step = (h, K, c) => {
    const m = K.m + K.rider, cs = 1 / Math.hypot(1, c.grade), sn = c.grade * cs, W = m * G * cs, mu = K.mu * c.mu, v = s.S; s.fell = '';
    // ---- what he does: legs, hands, weight
    s.wishV += (WISH * WISH * (c.steer - s.wish) - 2 * WISH * s.wishV) * h; s.wish = clamp(s.wish + s.wishV * h, -1, 1);
    s.low += (ss(5, 9, v) - s.low) * ease(1.5, h); s.brk += (c.brk - s.brk) * ease(c.brk > s.brk ? 11 : 16, h); s.back += ((c.front ? 0 : c.brk) - s.back) * ease(7, h);
    const E = K.power, full = E.reserve * 1000, left = ss(0, .12, s.res), off = 1 - ss(E.fade[0], E.fade[1], v), hit = (c.sprint ? E.kick : E.start) * off * ss(0, .2, s.snap) * (.75 + .25 * left) * (c.thr && c.pedal ? 1 : 0), P = !c.thr || !c.pedal ? 0 : c.sprint ? E.ride + (E.sprint - E.ride) * left + hit : (E.ride + hit) * c.thr;
    s.P += (P - s.P) * ease(P > s.P ? 9 : 14, h); s.hit = Math.min(hit, Math.max(0, s.P - E.ride));
    // the punch off the mark has its own small store: it comes back when he rolls, brakes or cruises, not while he fights a hill
    s.snap = clamp(s.snap - (s.hit > 1 ? s.hit : c.thr && off > 0 ? 0 : -(v < .5 && !c.thr ? 40000 : E.again + s.took)) * h / (E.snap * 1000), 0, 1);
    const over = s.P - s.hit - E.ride; s.res = clamp(s.res - (over > E.ride * .02 ? over : -E.refill * (c.thr ? 1 : 1.7)) * h / full, 0, 1);
    // ---- along
    const wb = K.wb, bx = K.com[0] - K.back[0] * s.back, by = bx * REACH, cx = wb - bx, hy = K.com[1] - K.back[1] * s.back, tip = W * cx / hy;             // the braking force that lifts the rear wheel
    let drive = Math.min(s.P * K.eff / Math.max(v, .6), K.push * (c.sprint ? 1.25 : 1));
    // he brakes as hard as road and balance allow him, less in a bend, and lets go a little when the back comes up
    const inBend = Math.sqrt(1 - (.8 * Math.min(1, Math.abs(s.wish) + .5 * Math.min(1, s.use))) ** 2), most = c.front ? mu * W : K.brake * Math.min(tip, mu * W * inBend) * (1 - clamp(s.lift * 6, 0, .7));
    let F = s.brk * most, Nr = Math.max(0, (W * cx - F * hy) / wb), Nf = W - Nr, Ff = F * Nf / W, Fr = F - Ff, side = 1;
    if (c.front) { Ff = F; Fr = 0; }
    s.locked += ((c.skid ? 1 : 0) - s.locked) * ease(18, h);
    if (s.locked > .02) { const k = .8 * mu; Nr = Math.max(0, (W * cx - Ff * hy) / (wb + k * hy * s.locked)); Nf = W - Nr; Fr = Math.max(Fr, k * Nr * s.locked); side = 1 - .78 * s.locked; drive *= 1 - s.locked; }   // a wheel that slides has little left for the side
    if (!(c.wheels & 1)) { Fr = 0; drive = 0; } if (!(c.wheels & 2)) Ff = 0;
    Ff = Math.min(Ff, mu * Nf); Fr = Math.min(Fr, mu * Nr); drive = Math.min(drive, mu * Math.max(Nr, W * .3));
    const air = .5 * RHO * (K.cda[0] + (K.cda[1] - K.cda[0]) * s.low) * v * v, roll = (K.crr + c.crr) * W;
    let a = (drive - air - m * G * sn - (v > .02 ? roll + Ff + Fr : 0)) / (m + 1.6); if (v + a * h < 0) a = -v / h; if (v < .05 && !c.thr && Math.abs(m * G * sn) < roll + F) a = -v / h;
    // the back wheel comes up when the road pushes harder than his weight holds
    const up = ((Ff + (c.front ? 0 : Fr)) * (hy + .25 * Math.sin(s.lift)) - W * (cx * Math.cos(s.lift) - hy * Math.sin(s.lift) * .9)) / (m * (hy * hy + cx * cx + .12)); if (s.lift > 0 || up > 0) { s.liftV += up * h; s.lift += s.liftV * h; if (s.lift <= 0) s.lift = s.liftV = 0; if (s.lift > 1) s.fell = 'bars'; }
    s.S = v + a * h; s.acc = a; s.took = (Ff + Fr) * v; s.load[0] = Nr / W; s.load[1] = Nf / W;
    // ---- across: what the tyres have left for the side, as an acceleration
    const sideF = Math.sqrt(Math.max(0, (mu * Nf) ** 2 - Ff * Ff)) * K.side * wb / bx, sideR = Math.sqrt(Math.max(0, (mu * Nr) ** 2 - (Fr - drive) ** 2 * (1 - s.locked))) * K.side * side * wb / cx, on = c.wheels === 3 ? 1 : c.wheels ? .55 : 0;
    const lim = Math.max(.4, Math.min(sideF, sideR) / m * on), limF = Math.max(.4, sideF / m), limR = Math.max(.4, sideR / m); s.feel += (lim - s.feel) * ease(lim < s.feel ? 7 : 4, h);     // he feels it a moment later
    const V2 = Math.max(.3, v * v), cap = most_(K, V2, s.feel), to = s.wish * (1 - SOFT * (1 - Math.abs(s.wish))) * cap, own = ss(1.5, 3.3, v), w = K.quick;
    const H = hy + .13, ask = clamp(w * w * (to - s.lean) - 2 * CALM * w * s.leanV, -MOST, MOST), sl = Math.sin(s.lean), cl = Math.cos(s.lean);
    // the bars that give him this change of lean, as far as wrists, bars and tyres go
    const need = clamp((ACROSS * sl - H * ask * (1 - BODY)) / cl, -lim, lim), vv = Math.max(v, 1), k1 = clamp((need - v * v * s.kap) / (by * vv), -BARS, BARS), aim = clamp(ACROSS * Math.tan(to) / V2, -1 / TIGHT, 1 / TIGHT);
    s.kap = clamp(s.kap + (own * k1 + (1 - own) * (aim - s.kap) * 8) * h, -Math.tan(K.bars * D) / wb, Math.tan(K.bars * D) / wb);
    const most2 = lim / V2; let got = v * v * s.kap + own * by * v * k1; s.useF = Math.abs(got) / limF; s.useR = Math.abs(got) / limR; if (Math.abs(s.kap) > most2) s.kap = Math.sign(s.kap) * Math.max(most2, Math.abs(s.kap) - 14 * h * Math.abs(s.kap)); got = clamp(got, -lim, lim);
    const use = Math.max(Math.abs(v * v * s.kap) / lim, Math.abs(ACROSS * Math.tan(s.lean)) / lim * own, Math.hypot(Ff / (mu * Nf + 1), 0) * .8, (1 - s.locked) * Fr / (mu * Nr + 1) * .8); s.use += (use - s.use) * ease(20, h); const loose = Math.max(ss(1, .8, c.mu), s.brk); s.warn = Math.max(ss(.98, 1.16, s.use), .5 * loose * ss(.84, .96, s.use)) * ss(1.5, 3, v);
    s.deep = clamp(s.deep + (Math.abs(s.lean) > .45 ? h : -3 * h), 0, 1);
    // fast: the equation above. Walking pace: he keeps himself up with bars and body, and leans as the bend wants it. When the tyres let go he does what he can with his weight
    const save = s.use > 1 ? -Math.sign(s.lean) * 1.8 * ss(1, 1.3, s.use) : 0, rest = Math.atan(v * v * s.kap / ACROSS); s.leanV += (own * ((ACROSS * sl - got * cl) / H + ask * BODY * (1 - LOST * ss(1.1, 1.5, s.use) * ss(HOLDS, HOLDS + .3, s.deep)) + save) + (1 - own) * (49 * (rest - s.lean) - 14 * s.leanV)) * h; s.leanV = clamp(s.leanV, -5, 5); s.lean += s.leanV * h;
    if (Math.abs(s.lean) > FALL) s.fell = 'slip';
    // ---- the back wheel sideways: held in a skid it wags or comes round a little, too much asked of it it slips out; it runs straight again by itself
    s.wag = s.locked > .3 ? s.wag + h : 0; const out = s.locked > .3 ? clamp(.75 * s.lean + .1 * s.wish + .12 * Math.sin(5.2 * s.wag) * Math.exp(-1.1 * s.wag), -.42, .42) * ss(1, 3.5, v) : Math.sign(s.lean) * (clamp((s.useR - 1) * .5, 0, .16) + CREEP * loose * ss(.75, 1, s.useR)) * own; const b0 = s.b; s.b += (out - s.b) * ease(s.locked > .3 ? 5 : 8, h);
    s.yr = v * s.kap; s.slew = (s.b - b0) / h; s.bars = Math.atan(s.kap * wb) - s.b * .8 - SHOW * clamp(ask / MOST, -1, 1) * ss(3, 7, v); return s;
  };
  return s;
}
