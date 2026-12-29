// How the rider on foot carries his body. A start, a stop or a turn on the spot runs along a recording (src/body-moves.js, made by tools/people/moves.mjs): the recording says how far and how far
// round he is at every moment, src/body.js shows the same moment of it. Between them he walks or runs by pace() of motion.js on an even cycle. So feet and way fit without corrections.
// No three, no map; runs in node. s = the state of foot.js: {vx, vz, ax, az, a, w …} and what this file adds: {mv: the recording that runs, or null, ph: 0…1 of the walking cycle, go: he walks, id: counts the changes}
import { MOVES } from './body-moves.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), FPS = 30;
export const LOOPS = ['walk0', 'walk1', 'walk2', 'run0', 'run1', 'run2'].map(n => ({ n, ...MOVES[n] }));
/** the two neighbouring cycles for a speed and the share of the faster one, into o = {i, u, T: seconds of a cycle, k: length of the steps against the recording} */
export function gait(v, o) {
  const L = LOOPS; let i = 0; while (i < L.length - 2 && v > L[i + 1].v) i++; const u = clamp((v - L[i].v) / (L[i + 1].v - L[i].v), 0, 1), q = L[i].v * (1 - u) + L[i + 1].v * u, r = v / q;
  o.i = i; o.u = u; const rate = r < 1 ? Math.sqrt(Math.max(r, .16)) : Math.min(1.15, r); o.T = (L[i].T * (1 - u) + L[i + 1].T * u) / rate; o.k = r / rate; return o;
}
const at = (a, f) => { const i = Math.min(a.length - 2, Math.max(0, f | 0)), u = f - i; return a[i] + (a[i + 1] - a[i]) * u; }, G = { i: 0, u: 0, T: 1, k: 1 };
const begin = (s, n, f, rate, m, turn = 0) => { const c = MOVES[n], Y = c.y.at(-1); s.mv = { n, c, f, rate, m, to: s.a + turn, s: Y ? turn / (Y * m) : 1, ex: 0, ez: 0 }; s.id++; s.go = false; };
/** a start: turned by d first. The shorter recording of each turn serves both sides, seen in a mirror */
function start(s, d, run) {
  const q = Math.abs(d), v0x = s.vx, v0z = s.vz;
  if (q < .5) begin(s, run ? 'runStart' : 'start', run ? 2 : 3, run ? 1.15 : 1.3, d < 0 ? -1 : 1, 0); else { const [n, own, rate, f] = q < 1.45 ? ['L60', 1, 1.55, 3] : q < 2.5 ? ['R120', -1, 1.25, 3] : ['L180', 1, 1.6, 4]; begin(s, n, f, run ? rate * 1.15 : rate, Math.sign(d) * own, d); }
  s.mv.ex = v0x; s.mv.ez = v0z;
}
/** a stop out of a walk or a run: the recording is entered where the legs are now. The nearer to its end that is, the sooner he stands; a leg may hurry a little for that */
function stop(s, v) {
  const n = v > 2.5 ? 'runStop' : 'stop', c = MOVES[n], F = c.f.at(-1), most = c.f.length >> 1; let best = 1e9, bi = 0, bm = 1;
  for (const m of [1, -1]) for (let i = 0; i < most; i++) { const e = Math.abs(wrap((c.ph[i] - s.ph + (m < 0 ? .5 : 0)) * 6.2832)) / 6.2832, rest = F - c.f[i], cost = e * e * 60 + rest * .55; if (cost < best) { best = cost; bi = i; bm = m; } }
  const own = (c.f[Math.min(bi + 2, c.f.length - 1)] - c.f[Math.max(0, bi - 1)]) * 10, a = s.a; begin(s, n, bi, clamp(v / Math.max(.4, own), 1, 1.35), bm, 0); s.mv.to = a; s.mv.ex = s.vx; s.mv.ez = s.vz;
}
/** one step of time h towards the wish (wx, wz), the speeds of pace() go into s before this. auto: he is led somewhere and has to arrive there exactly. Returns true when the recording has moved him: then s.vx, s.vz, s.a are set */
export function carry(s, wx, wz, h, auto) {
  s.id ??= 0; s.ph ??= 0; const sp = Math.hypot(wx, wz), v = Math.hypot(s.vx, s.vz), run = sp > 2.6, d = sp > .05 ? wrap(Math.atan2(-wx, -wz) - s.a) : 0;
  if (!s.mv) {
    if (s.face == null && sp > .3) { if (v < .35 && !(auto && Math.abs(d) < .5)) start(s, d, run); else if (!auto && v < 2.4 && Math.abs(d) > 2.45) start(s, d, run); }
    else if (!auto && sp < .05 && s.go && v > .5 && v < 3.7) stop(s, v);
  }
  if (!s.mv) { s.go = v > .12 || sp > .05; if (v > .05) { gait(v, G); s.ph = (s.ph + h / G.T) % 1; } return false; }
  const m = s.mv, c = m.c, n = c.f.length - 1, begins = c.out !== undefined, u = m.f / n;
  // he changes his mind: lets go in the first steps, goes on in the last ones, or wants to go another way
  if (begins && sp < .05) { if (v < .5) { s.mv = null; s.go = false; s.id++; return false; } if (u > .45) { s.ph = (c.ph[m.f | 0] + (m.m < 0 ? .5 : 0)) % 1; s.mv = null; s.go = true; if (auto) return false; stop(s, v); return carry(s, wx, wz, h, auto); } }
  if (!begins && sp > .3) { s.mv = null; if (v > .45 && Math.abs(d) < 2.3) { s.ph = (c.ph[m.f | 0] + (m.m < 0 ? .5 : 0)) % 1; s.go = true; s.id++; return false; } start(s, d, run); return carry(s, wx, wz, h, auto); }
  if (begins && sp > .05) { const e = wrap(Math.atan2(-wx, -wz) - m.to), t = clamp(e, -4.5 * h, 4.5 * h); m.to += t; s.a += t; }
  // a start hurries at first and comes out at the speed he wants; what a recording was braking or gaining is not handed on
  if (begins && u > .3 && sp > .05) { const i = clamp(m.f | 0, 1, n - 1), own = Math.hypot(c.f[i + 1] - c.f[i - 1], c.s[i + 1] - c.s[i - 1]) * 15; if (own > .35) m.rate += (clamp(sp / own, .8, run ? 1.9 : 1.6) - m.rate) * (1 - Math.exp(-9 * h)); }
  const f0 = m.f, f1 = m.f = Math.min(n, m.f + h * FPS * m.rate), a0 = s.a, dy = (at(c.y, f1) - at(c.y, f0)) * m.m * m.s, df = at(c.f, f1) - at(c.f, f0), ds = (at(c.s, f1) - at(c.s, f0)) * m.m; s.a += dy; s.w = dy / h;
  const b = a0 + dy / 2, sn = Math.sin(b), cs = Math.cos(b), g = Math.max(.05, (f1 - f0) / (h * FPS * m.rate)) * h, /* the last step is a short one */ x = (-sn * df + cs * ds) / g, z = (-cs * df - sn * ds) / g, e = Math.exp(-h / .1), px = s.vx, pz = s.vz;
  if (!m.set) { m.ex -= x; m.ez -= z; m.set = true; } m.ex *= e; m.ez *= e; s.vx = x + m.ex; s.vz = z + m.ez; const k = 1 - Math.exp(-14 * h); s.ax += ((s.vx - px) / h - s.ax) * k; s.az += ((s.vz - pz) / h - s.az) * k;
  if (begins && (f1 >= n || u > .72 && (run || Math.abs(m.to - s.a) < .1))) { s.ph = (c.ph[Math.min(n, Math.round(f1))] + (m.m < 0 ? .5 : 0)) % 1; s.mv = null; s.go = true; s.id++; s.aim = m.to; s.ax = s.az = 0; }
  else if (!begins && f1 >= n) { s.mv = null; s.go = false; s.vx = s.vz = s.ax = s.az = s.w = 0; s.aim = null; s.id++; }
  return true;
}
