// Motion matching for the man on foot, and the glue between any two motions.
// No drawing, no three.js; runs in node. No allocations after build().
//
// The game moves him (foot.js), the captured takes follow: ten times a second the frame is looked for whose near future (where he will be and
// face in 1/3, 2/3 and 1 s), feet and hips fit best what he is asked to do now, and the playback goes on from there. The jump between two
// takes is never cross-faded: what is left of the old pose and of its speed dies away on top of the new one (inertialisation).
// The method is the one of S. Clavet (GDC 2016) and D. Holden (theorangeduck.com, github.com/orangeduck/Motion-Matching, MIT, see THIRD_PARTY.md);
// written anew in JS for our own pose numbers and data.
import { CLIPS } from './clips.js';

const NF = 27, AHEAD = [10, 20, 30], TAIL = 8, SMALL = 16;           // features; frames ahead; last frames of a take nobody enters; box size
const WEIGHT = { pos: 1.15, dir: 1.35, foot: .75, footV: 1, hipV: 1.1 };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
/** how eagerly he takes on another speed or heading, 1/s: walking, running, coming to a stand from either, turning; spin = the most he turns, rad/s */
export const PACE = { walk: 7, run: 3.9, stop: 7.5, halt: 4.6, face: 9, spin: 4.7 };
const ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
/**
 * One law for the way he goes, used by the game (foot.js) and by the promise the takes are chosen by (hero.js), so that both agree.
 * s = {vx, vz, ax, az: speed and its change; a, w: heading and turning speed; k: how he stops this time; face: a heading that is asked for, or null; aim: the one he is turning to, or null}.
 * Speed and heading are critically damped springs: a start begins with the weight, not with a jerk, and nothing overshoots. Whoever has to turn far first turns on the spot.
 */
export function pace(s, wx, wz, h) {
  const v = Math.hypot(s.vx, s.vz); let sp = Math.hypot(wx, wz), y = sp < .05 ? s.k || (v > 2.4 ? PACE.halt : PACE.stop) : PACE.walk + (PACE.run - PACE.walk) * ss(1.7, 4, Math.max(sp, v));
  if (s.face != null) s.aim = s.face;
  else if (sp > .05) { const f = .6 + .8 * Math.max(0, 1 - v / 3), tx = s.vx * ss(.5, 2.5, v) + wx * f, tz = s.vz * ss(.5, 2.5, v) + wz * f; if (tx * tx + tz * tz > .01) s.aim = Math.atan2(-tx, -tz); }
  else if (v > 1) s.aim = null;                                      // let go at speed: he stops the way he is facing; let go on the spot: he ends the turn
  if (sp > .05 && s.face == null) { const d = Math.abs(wrap(Math.atan2(-wx, -wz) - s.a)), lo = .7 + .8 * ss(1, 3, v), g = 1 - .9 * ss(lo, lo + 1.2, d); wx *= g; wz *= g; }
  let e = Math.exp(-y * h), x = s.vx - wx, j = s.ax + x * y; s.vx = wx + e * (x + j * h); s.ax = e * (s.ax - j * y * h);
  x = s.vz - wz; j = s.az + x * y; s.vz = wz + e * (x + j * h); s.az = e * (s.az - j * y * h);
  y = PACE.face; e = Math.exp(-y * h); const d = s.aim == null ? 0 : wrap(s.a - s.aim); j = s.w + d * y; const to = e * (d + j * h), most = PACE.spin * h; s.a += clamp(to - d, -most, most); s.w = clamp(e * (s.w - j * y * h), -PACE.spin, PACE.spin);
  if (sp < .05 && v < .02 && Math.hypot(s.vx, s.vz) < .02 && Math.hypot(s.ax, s.az) < .2) s.vx = s.vz = s.ax = s.az = 0;
}

export function createMotion(F, SIZE) {
  let N = 0, X = null, lo = null, hi = null, mean = null, scale = null, ok = null, end = null, start = null, base = null, vel = null, speed = null, foot = null;
  let mMap = null, mSign = null, W = 0, R0 = 0;                       // mirrored columns; frame width; first root column
  const q = new Float32Array(NF);
  const me = { ready: false, frame: 0, mir: 0, t: 0, since: 9, jumped: false, contacts: 3, rate: 1, stride: 1, cost: 0, searches: 0, last: 0 };

  /** the features of all frames, once, when the clips are there (about 30 ms) */
  function build() {
    const { data, by, k, width, rootK, fields } = CLIPS; W = width; R0 = width - 4;
    const takes = CLIPS.list.filter(c => c.set === 'move'); if (!takes.length) return false;
    N = takes.reduce((a, c) => a + c.n, 0);
    const T = 2 * N; X = new Float32Array(T * NF); ok = new Uint8Array(T); end = new Int32Array(N); start = new Int32Array(N); base = new Int32Array(N); speed = new Float32Array(N); foot = new Uint8Array(N);
    // where each number comes from in a mirrored pose
    const col = {}; let c0 = 0; for (const [n, w] of fields) { col[n] = c0; c0 += w; }
    mMap = new Int16Array(R0); mSign = new Float32Array(R0);
    for (const [n, w] of fields) for (let i = 0; i < w; i++) {
      const s = n.at(-1), body = n === 'hips' || n === 'hipsR' || n === 'spine' || n === 'head', other = body ? n : n.slice(0, -1) + (s === 'L' ? 'R' : 'L');
      mMap[col[n] + i] = col[other] + i;
      mSign[col[n] + i] = n === 'hips' ? (i ? 1 : -1) : body ? (i ? -1 : 1) : n.startsWith('curl') ? 1 : n.startsWith('footR') && w === 2 ? (i ? -1 : 1) : (i ? 1 : -1);
    }
    let g = 0; const P = [0, 0, 0], fut = new Float32Array(12), cl = col.footL, cr = col.footR, ch = col.hips;
    for (const c of takes) {
      const at = i => c.at + clamp(i, 0, c.n - 1) * W, val = (i, o) => data[at(i) + o] * k, root = (i, o) => data[at(i) + R0 + o] * rootK;
      // the steady speed at both ends goes on beyond them
      for (let i = 0; i < c.n; i++, g++) {
        base[g] = c.at + i * W; start[g] = g - i; end[g] = g - i + c.n - 1; foot[g] = data[at(i) + R0 + 3];
        speed[g] = Math.hypot(root(i, 0), root(i, 1));
        // the way ahead, in the space of this frame
        let x = 0, z = 0, a = 0, m = 0;
        for (let j = 1; j <= AHEAD[2]; j++) {
          const vx = root(i + j, 0), vz = root(i + j, 1), cs = Math.cos(a), sn = Math.sin(a);
          x += (vx * cs + vz * sn) / 30; z += (-vx * sn + vz * cs) / 30; if (i + j < c.n) a += root(i + j, 2) / 30;
          if (j === AHEAD[m]) { fut[m * 2] = x; fut[m * 2 + 1] = z; fut[6 + m * 2] = -Math.sin(a); fut[7 + m * 2] = -Math.cos(a); m++; }
        }
        for (let mir = 0; mir < 2; mir++) {
          const o = (g + mir * N) * NF, s = mir ? -1 : 1, A = mir ? cr : cl, Bf = mir ? cl : cr;
          for (let j = 0; j < 12; j++) X[o + j] = fut[j] * (j % 2 ? 1 : s);
          for (let j = 0; j < 3; j++) {
            const e = j ? 1 : s, i0 = Math.max(0, i - 1), i1 = Math.min(c.n - 1, i + 1), d = 30 / Math.max(1, i1 - i0);
            X[o + 12 + j] = val(i, A + j) * e; X[o + 15 + j] = val(i, Bf + j) * e;
            const rv = j === 1 ? 0 : root(i, j ? 1 : 0);
            X[o + 18 + j] = ((val(i1, A + j) - val(i0, A + j)) * d + rv) * e; X[o + 21 + j] = ((val(i1, Bf + j) - val(i0, Bf + j)) * d + rv) * e;
            X[o + 24 + j] = ((val(i1, ch + j) - val(i0, ch + j)) * d + rv) * e;
          }
          ok[g + mir * N] = i < c.n - TAIL ? 1 : 0;
        }
      }
    }
    // each group of numbers gets one common scale
    mean = new Float32Array(NF); scale = new Float32Array(NF);
    for (const [a, b, w] of [[0, 6, WEIGHT.pos], [6, 12, WEIGHT.dir], [12, 15, WEIGHT.foot], [15, 18, WEIGHT.foot], [18, 21, WEIGHT.footV], [21, 24, WEIGHT.footV], [24, 27, WEIGHT.hipV]]) {
      let dev = 0;
      for (let j = a; j < b; j++) { let m = 0, v = 0; for (let i = 0; i < T; i++) m += X[i * NF + j]; m /= T; for (let i = 0; i < T; i++) v += (X[i * NF + j] - m) ** 2; mean[j] = m; dev += Math.sqrt(v / T); }
      for (let j = a; j < b; j++) scale[j] = w / (dev / (b - a) || 1);
    }
    for (let i = 0; i < T; i++) for (let j = 0; j < NF; j++) X[i * NF + j] = (X[i * NF + j] - mean[j]) * scale[j];
    const M = Math.ceil(T / SMALL); lo = new Float32Array(M * NF).fill(1e9); hi = new Float32Array(M * NF).fill(-1e9);
    for (let i = 0; i < T; i++) for (let j = 0; j < NF; j++) { const b = (i / SMALL | 0) * NF + j, v = X[i * NF + j]; if (v < lo[b]) lo[b] = v; if (v > hi[b]) hi[b] = v; }
    me.t = me.frame = N - 420; me.mir = 0; me.ready = true; me.size = N; return true;
  }
  const costOf = i => { let s = 0; const o = i * NF; for (let j = 0; j < NF; j++) { const d = q[j] - X[o + j]; s += d * d; } return s; };
  /** best frame for q; `from` = the cost to beat */
  function search(best, bestCost, here) {
    const T = 2 * N, M = Math.ceil(T / SMALL);
    for (let b = 0; b < M; b++) {
      let s = 0; const o = b * NF;
      for (let j = 0; j < NF && s < bestCost; j++) { const v = q[j], d = v < lo[o + j] ? lo[o + j] - v : v > hi[o + j] ? v - hi[o + j] : 0; s += d * d; }
      if (s >= bestCost) continue;
      for (let i = b * SMALL, e = Math.min(T, i + SMALL); i < e; i++) {
        if (!ok[i] || (i >= here - 6 && i <= here + 6)) continue;
        let c = 0; const p = i * NF; for (let j = 0; j < NF && c < bestCost; j++) { const d = q[j] - X[p + j]; c += d * d; }
        if (c < bestCost) { bestCost = c; best = i; }
      }
    }
    me.cost = bestCost; return best;
  }
  /**
   * One frame of him on foot. want: where he will be, in his own space (x right, z back), filled by the caller:
   * fut = 3 × [x, z], dir = 3 × [x, z]; v = his real speed now, urgent = the wish has just changed. Writes the pose into p.
   */
  function step(dt, want, v, urgent, p) {
    me.jumped = false; me.since += dt;
    const i0 = me.t | 0, atEnd = i0 >= end[me.frame] - 1;
    if (urgent && me.since > .03 || me.since > .16 || atEnd) {
      me.since = 0; const cur = Math.min(end[me.frame], Math.max(start[me.frame], Math.round(me.t))) + me.mir * N, o = cur * NF;
      // a man who is faster than anybody in the takes is asked for as fast as they go: the rest is stride and pace
      // and a brisk walk is a walk, not the crouch between walking and running
      const far = Math.hypot(want.fut[4], want.fut[5]), top = want.walk ? 1.65 : 5.1, cut = far > top ? top / far : 1;
      for (let j = 0; j < 6; j++) { q[j] = (want.fut[j] * cut - mean[j]) * scale[j]; q[6 + j] = (want.dir[j] - mean[6 + j]) * scale[6 + j]; }
      for (let j = 12; j < NF; j++) q[j] = X[o + j];
      const stay = atEnd ? 1e9 : costOf(cur) * .92 - .02, best = search(-1, stay, cur); me.searches++;
      if (best >= 0) { me.frame = best % N; me.mir = best >= N ? 1 : 0; me.t = me.frame; me.jumped = true; me.last = best; }
    }
    // the pace: part of the difference in speed goes into time, the rest into the length of the step
    const a = Math.min(end[me.frame], me.t | 0), va = speed[a];
    const r = va > .45 && v > .3 ? v / va : 1, rate = clamp(Math.pow(r, .6), .78, 1.3), str = clamp(r / rate, .55, 1.35), e = 1 - Math.exp(-9 * dt);
    me.rate += (rate - me.rate) * e; me.stride += (str - me.stride) * e;
    me.t = Math.min(end[me.frame], me.t + dt * 30 * me.rate);
    read(p); return me;
  }
  /** the pose at me.t */
  function read(p) {
    const { data, k, map } = CLIPS, e = end[me.frame], i = Math.min(e, me.t | 0), u = me.t - i, a = base[i], b = base[Math.min(e, i + 1)];
    if (me.mir) for (let j = 0; j < R0; j++) { const o = mMap[j]; p[map[j]] = (data[a + o] + (data[b + o] - data[a + o]) * u) * k * mSign[j]; }
    else for (let j = 0; j < R0; j++) p[map[j]] = (data[a + j] + (data[b + j] - data[a + j]) * u) * k;
    const c = foot[u < .5 ? i : Math.min(e, i + 1)]; me.contacts = me.mir ? (c >> 1) | ((c & 1) << 1) : c;
    // longer or shorter steps, along the way the take goes
    const s = me.stride - 1, x = data[a + R0] * CLIPS.rootK * (me.mir ? -1 : 1), z = data[a + R0 + 1] * CLIPS.rootK, l = Math.hypot(x, z);
    if (l > .3 && Math.abs(s) > .01) for (const o of [F.footL, F.footR]) { const d = ((p[o] - p[F.hips]) * x + (p[o + 2] - p[F.hips + 2]) * z) / l * s; p[o] += d * x / l; p[o + 2] += d * z / l; }
  }
  /** seconds until a foot that is in the air comes down, 0 when both are on the ground */
  function landing() {
    const e = end[me.frame], i = Math.min(e, me.t | 0), c = foot[i]; if (c === 3) return 0;
    for (let j = i + 1; j <= e; j++) if (foot[j] & ~c & 3) return (j - me.t) / 30 / me.rate; return .2;
  }
  /** what was played last and how fast it went over the ground */
  const info = () => ({ take: CLIPS.list.find(c => c.set === 'move' && base[me.frame] >= c.at && base[me.frame] < c.at + c.n * W)?.name, frame: me.frame - start[me.frame], mir: me.mir, rate: +me.rate.toFixed(2), stride: +me.stride.toFixed(2), cost: +me.cost.toFixed(2), speed: +speed[Math.min(end[me.frame], me.t | 0)].toFixed(2) });
  return Object.assign(me, { build, step, info, landing });
}

/**
 * Inertialisation: after a break in the motion the picture goes on from where it was with the speed it had, and what is left of it dies
 * away over the new motion, critically damped. break_(half) is told once, before apply() of the first new frame.
 */
export function createInertia(SIZE, Q0) {
  const off = new Float32Array(SIZE), offV = new Float32Array(SIZE), out = new Float32Array(SIZE), was = new Float32Array(SIZE), raw = new Float32Array(SIZE);
  let half = .1, on = false, fresh = 0, asked = false, has = false, lastDt = 1 / 60;
  return {
    get active() { return on; }, last: out,
    break_(h = .1) { asked = true; half = h; },
    reset() { on = asked = has = false; },
    /** what was on the screen in the last two frames, when more was laid over the motion than this one knows of */
    adopt(a, b) { out.set(a); was.set(b); has = true; },
    /** cur: the new motion, changed in place */
    apply(cur, dt) {
      if (dt <= 0) return;
      // the same turn may be written with the opposite sign
      let s = 0; for (let i = Q0; i < Q0 + 4; i++) s += cur[i] * out[i]; if (s < 0) for (let i = Q0; i < Q0 + 4; i++) cur[i] = -cur[i];
      if (asked && has) {
        asked = false; on = true; fresh = 2;
        for (let i = 0; i < SIZE; i++) { const v = clamp((out[i] - was[i]) / lastDt, -9, 9); offV[i] = v; off[i] = out[i] + v * dt - cur[i]; }
      } else if (on) {
        // one frame later the speed of the new motion is known: only the difference is left over
        if (fresh === 1) for (let i = 0; i < SIZE; i++) offV[i] -= clamp((cur[i] - raw[i]) / dt, -9, 9);
        const y = 1.386294 / half, e = Math.exp(-y * dt); let big = 0;
        for (let i = 0; i < SIZE; i++) { const x = off[i], v = offV[i], j = v + x * y; off[i] = e * (x + j * dt); offV[i] = e * (v - j * y * dt); const a = Math.abs(off[i]); if (a > big) big = a; }
        if (big < 1e-4) on = false;
      }
      asked = false; if (fresh) fresh--;
      raw.set(cur); was.set(out); if (on) for (let i = 0; i < SIZE; i++) cur[i] += off[i];
      if (!has) { was.set(cur); has = true; } out.set(cur); lastDt = dt;
    },
    /** the body has been put into another space: the memory of the last frame goes along. f(array) changes it in place */
    move(f) { if (has) { f(out); f(was); } },
  };
}
