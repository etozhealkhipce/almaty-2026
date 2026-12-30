// The rider on foot as people were recorded: public/anim/body.bin (tools/people/moves.mjs) holds the turn of every bone against its parent, the same turns the actor made, so spine, shoulders, hands,
// feet and toes come from the recording and nothing is solved anew. On top: the soles stand on their place in the world and on the real ground (slopes, kerbs, steps), a lean into bends, a look round.
// Which recording runs, and where in it he is, is told by src/stride.js through state.pace. Any change of recording dies away like a spring (part, fade), it is never cross-faded.
// Plain numbers, no allocations after createBody(). Space: that of the group, x right, y up, -z ahead; every bone is at rest without a turn.
import { print } from './print.js'; import { gait, LOOPS } from './stride.js';
export const BODY = { ready: false, by: { __proto__: null }, names: [], W: 0, data: null };
let asked = null;
export const loadBody = (url = './anim/body.bin') => asked ??= (async () => { try {
  const r = await fetch(print(url)); if (!r.ok) throw new Error(url + ' ' + r.status); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let at = 0; BODY.W = 4 + h.bones.length * 4;
  for (const c of h.clips) { BODY.by[c.name] = { ...c, at }; at += c.n * BODY.W; } BODY.data = new Int16Array(b, 4 + n); BODY.hands = at; if (BODY.data.length < at + 120) throw new Error(url + ' is cut short'); BODY.names = h.bones; BODY.ready = true;
} catch (e) { console.warn('body', e.message); } })();                                 // the older motion stays in use

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export function mul(o, i, ax, ay, az, aw, bx, by, bz, bw) { o[i] = aw * bx + ax * bw + ay * bz - az * by; o[i + 1] = aw * by - ax * bz + ay * bw + az * bx; o[i + 2] = aw * bz + ax * by - ay * bx + az * bw; o[i + 3] = aw * bw - ax * bx - ay * by - az * bz; }
export function turn(o, i, x, y, z, w, vx, vy, vz) { const tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx); o[i] = vx + w * tx + y * tz - z * ty; o[i + 1] = vy + w * ty + z * tx - x * tz; o[i + 2] = vz + w * tz + x * ty - y * tx; }

/** rest(name) → place of a bone at rest, metres */
export function createBody(rest) {
  const names = BODY.names, NB = names.length, id = Object.fromEntries(names.map((n, i) => [n, i])), up = names.map(n => ({ hips: -1, spine: id.hips, mid: id.spine, chest: id.mid, neck: id.chest, head: id.neck })[n] ?? id[{ clav: 'chest', arm: 'clav', fore: 'arm', hand: 'fore', thigh: 'hips', shin: 'thigh', foot: 'shin', toe: 'foot' }[n.slice(0, -1)] + (/^(clav|thigh)/.test(n) ? '' : n.at(-1))]);
  const O = new Float64Array(NB * 3), swap = names.map(n => id[/[LR]$/.test(n) ? n.slice(0, -1) + (n.at(-1) === 'L' ? 'R' : 'L') : n]); names.forEach((n, i) => { const a = rest(n), b = up[i] < 0 ? { x: 0, y: 0, z: 0 } : rest(names[up[i]]); O[i * 3] = a.x - b.x; O[i * 3 + 1] = a.y - b.y; O[i * 3 + 2] = a.z - b.z; });
  const M = NB * 4, L = new Float64Array(M), H = new Float64Array(3), P = new Float64Array(NB * 3), Q = new Float64Array(M), L1 = new Float64Array(M), H1 = new Float64Array(3), D = new Float64Array(4), V = new Float64Array(3), K = new Float64Array(3), G = { i: 0, u: 0, T: 1, k: 1 }, { by, data, W } = BODY;
  const LEG = ['L', 'R'].map(s => ['thigh', 'shin', 'foot', 'toe'].map(n => id[n + s])), len = i => Math.hypot(O[i * 3], O[i * 3 + 1], O[i * 3 + 2]), THIGH = len(LEG[0][1]), SHIN = len(LEG[0][2]);
  // the walk recordings hold a calm, true swing and weight over the standing foot; at the walking pace it is read a little fuller, still by the same curves, so the body answers every step
  const SWAY = 2.2, UP = [['spine', 1.25], ['mid', 1.2], ['chest', 1.35], ['clavL', 1.6], ['clavR', 1.6], ['armL', 1.45], ['armR', 1.45], ['foreL', 1.6], ['foreR', 1.6]].map(([n, g]) => [id[n] * 4, g]);
  const gain = (k, g) => { const l = Math.sqrt(L[k] * L[k] + L[k + 1] * L[k + 1] + L[k + 2] * L[k + 2] + L[k + 3] * L[k + 3]) || 1, sg = L[k + 3] < 0 ? -1 : 1, x = L[k] * sg / l, y = L[k + 1] * sg / l, z = L[k + 2] * sg / l, a = Math.acos(clamp(L[k + 3] * sg / l, -1, 1)), s = Math.sin(a); if (s < 1e-4) return; const f = Math.sin(g * a) / s; L[k] = x * f; L[k + 1] = y * f; L[k + 2] = z * f; L[k + 3] = Math.cos(g * a); };
  const tip = rest('toeL').z - rest('footL').z - .085, sole = rest('footL').y - .012;                  // the front end of a shoe that does not bend, from the ankle
  let hot = false;
  /** adds frame f of a recording with weight w; m = -1: seen in a mirror */
  function add(c, f, w, m = 1) {
    if (hot) addHands(c, f, w, m);
    if (c.loop) f = (f % c.n + c.n) % c.n; else f = clamp(f, 0, c.n - 1); const i = f | 0, u = f - i, a = c.at + i * W, b = c.at + (c.loop ? (i + 1) % c.n : Math.min(c.n - 1, i + 1)) * W;
    H[0] += (data[a] * (1 - u) + data[b] * u) / 8000 * w * m; H[1] += (data[a + 1] * (1 - u) + data[b + 1] * u) / 8000 * w; H[2] += (data[a + 2] * (1 - u) + data[b + 2] * u) / 8000 * w;
    for (let j = 0; j < NB; j++) { const q = (m < 0 ? swap[j] : j) * 4, p = a + 3 + q, r = b + 3 + q, s = (data[p] * data[r] + data[p + 1] * data[r + 1] + data[p + 2] * data[r + 2] + data[p + 3] * data[r + 3] < 0 ? -u : u) / 32767, t = (1 - u) / 32767, k = j * 4;
      const x = data[p] * t + data[r] * s, y = (data[p + 1] * t + data[r + 1] * s) * m, z = (data[p + 2] * t + data[r + 2] * s) * m, v = data[p + 3] * t + data[r + 3] * s, g = L[k] * x + L[k + 1] * y + L[k + 2] * z + L[k + 3] * v < 0 ? -w : w; L[k] += x * g; L[k + 1] += y * g; L[k + 2] += z * g; L[k + 3] += v * g; }
    const bits = data[(u < .5 ? a : b) + W - 1]; return m < 0 ? (bits >> 1 & 1) | (bits & 1) << 1 : bits;
  }
  /* ---------- the hands: 30 joints, recorded like the rest; and because they hang loose, they lag behind the arm that swings them */
  const hq = new Float64Array(120), fingers = new Float64Array(120), LOOSE = [0, 1].map(() => ({ p: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0], w: [0, 0, 0], n: 0 }));
  function addHands(c, f, w, m) {
    if (c.loop) f = (f % c.n + c.n) % c.n; else f = clamp(f, 0, c.n - 1); const n = Math.ceil(c.n / 4), x = f / 4, i = Math.min(n - 1, x | 0), a = BODY.hands + (c.hand + i) * 120, b = BODY.hands + (c.hand + (c.loop ? (i + 1) % n : Math.min(((c.n - 1) / 4 | 0) + ((c.n - 1) % 4 ? 1 : 0), i + 1))) * 120, u = clamp(x - i, 0, 1);
    for (let j = 0; j < 30; j++) { const s = (m < 0 ? (j + 15) % 30 : j) * 4, k = j * 4, g = (1 - u) * w / 32767, h = (data[a + s] * data[b + s] + data[a + s + 1] * data[b + s + 1] + data[a + s + 2] * data[b + s + 2] + data[a + s + 3] * data[b + s + 3] < 0 ? -u : u) * w / 32767; hq[k] += data[a + s] * g + data[b + s] * h; hq[k + 1] += (data[a + s + 1] * g + data[b + s + 1] * h) * m; hq[k + 2] += (data[a + s + 2] * g + data[b + s + 2] * h) * m; hq[k + 3] += data[a + s + 3] * g + data[b + s + 3] * h; }
  }
  /** once a frame, after the arms: x, z, a = where he is. fresh: nothing was shown before */
  function dangle(dt, x, z, a, fresh) {
    const e = fresh ? 1 : 1 - Math.exp(-14 * dt), ca = Math.cos(a), sa = Math.sin(a); for (let k = 0; k < 120; k += 4) { const s = fingers[k] * hq[k] + fingers[k + 1] * hq[k + 1] + fingers[k + 2] * hq[k + 2] + fingers[k + 3] * hq[k + 3] < 0 ? -1 : 1; let l = 0; for (let i = 0; i < 4; i++) { fingers[k + i] += (hq[k + i] * s - fingers[k + i]) * e; l += fingers[k + i] ** 2; } l = 1 / Math.sqrt(l || 1); for (let i = 0; i < 4; i++) fingers[k + i] *= l; }
    for (let f = 0; f < 2; f++) { const o = LOOSE[f], h = id[f ? 'handR' : 'handL'], q = h * 4, s = f ? 1 : -1, wx = x + P[h * 3] * ca + P[h * 3 + 2] * sa, wy = P[h * 3 + 1], wz = z - P[h * 3] * sa + P[h * 3 + 2] * ca; if (fresh) o.n = 0;
      if (dt > .001) { const vx = (wx - o.p[0]) / dt, vy = (wy - o.p[1]) / dt, vz = (wz - o.p[2]) / dt, ax = o.n > 1 ? clamp((vx - o.v[0]) / dt, -40, 40) : 0, ay = o.n > 1 ? clamp((vy - o.v[1]) / dt, -40, 40) : 0, az = o.n > 1 ? clamp((vz - o.v[2]) / dt, -40, 40) : 0; o.v[0] = vx; o.v[1] = vy; o.v[2] = vz; o.p[0] = wx; o.p[1] = wy; o.p[2] = wz; if (o.n < 2) { o.n++; o.q.fill(0); o.w.fill(0); }
        turn(V, 0, Q[q], Q[q + 1], Q[q + 2], Q[q + 3], s * .5, -.866, 0); const bx = -(ax * ca - az * sa) * 7, by_ = -ay * 7, bz = -(ax * sa + az * ca) * 7, t = [V[1] * bz - V[2] * by_, V[2] * bx - V[0] * bz, V[0] * by_ - V[1] * bx], n = Math.max(1, Math.ceil(dt / .009)), d = dt / n; for (let r = 0; r < n; r++) for (let i = 0; i < 3; i++) { o.w[i] += (t[i] - 420 * o.q[i] - 19 * o.w[i]) * d; o.q[i] = clamp(o.q[i] + o.w[i] * d, -.3, .3); } }
      const [i, j, k] = o.q, l = 1 / Math.sqrt(1 + (i * i + j * j + k * k) / 4); turn(V, 0, -Q[q], -Q[q + 1], -Q[q + 2], Q[q + 3], i, j, k); const g = clamp(-V[2] * s, -.25, .25) * .55; pre(h, i / 2 * l, j / 2 * l, k / 2 * l, l);
      for (let r = f * 15 + 3; r < f * 15 + 15; r++) { const c = r * 4; mul(fingers, c, 0, 0, -s * g / 2, 1, fingers[c], fingers[c + 1], fingers[c + 2], fingers[c + 3]); } }
  }
  const norm = () => { for (let q = 0; q < M; q += 4) { const l = 1 / (Math.sqrt(L[q] * L[q] + L[q + 1] * L[q + 1] + L[q + 2] * L[q + 2] + L[q + 3] * L[q + 3]) || 1); L[q] *= l; L[q + 1] *= l; L[q + 2] *= l; L[q + 3] *= l; } };
  const chain = i => { const u = up[i], q = i * 4, p = i * 3; if (u < 0) { for (let k = 0; k < 4; k++) Q[k] = L[k]; P[0] = H[0]; P[1] = H[1]; P[2] = H[2]; return; } const r = u * 4; mul(Q, q, Q[r], Q[r + 1], Q[r + 2], Q[r + 3], L[q], L[q + 1], L[q + 2], L[q + 3]); turn(P, p, Q[r], Q[r + 1], Q[r + 2], Q[r + 3], O[p], O[p + 1], O[p + 2]); P[p] += P[u * 3]; P[p + 1] += P[u * 3 + 1]; P[p + 2] += P[u * 3 + 2]; };
  /** a small turn of a bone and all that hangs on it: x bends back (+), y turns left, z tips to the left; radians */
  const nudge = (i, x, y, z) => { const q = i * 4, a = x / 2, b = y / 2, c = z / 2, l = 1 / Math.sqrt(1 + a * a + b * b + c * c); mul(L, q, a * l, b * l, c * l, l, L[q], L[q + 1], L[q + 2], L[q + 3]); };
  /** a turn put before the turn in space of a bone */
  const pre = (i, x, y, z, w) => { const q = i * 4; mul(Q, q, x, y, z, w, Q[q], Q[q + 1], Q[q + 2], Q[q + 3]); };
  const arc = (ax, ay, az, bx, by_, bz) => { const la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by_ * by_ + bz * bz), w = la * lb + ax * bx + ay * by_ + az * bz, x = ay * bz - az * by_, y = az * bx - ax * bz, z = ax * by_ - ay * bx, l = 1 / (Math.sqrt(x * x + y * y + z * z + w * w) || 1); D[0] = x * l; D[1] = y * l; D[2] = z * l; D[3] = w * l; };
  /** thigh i, shin j: the ankle goes to (x, y, z), the knee stays on the side on which the actor had it. A leg that goes straight does it softly */
  function reach(i, j, e, x, y, z) {
    const a = i * 3, b = j * 3, c = e * 3; let dx = x - P[a], dy = y - P[a + 1], dz = z - P[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6; dx /= d; dy /= d; dz /= d; const far = THIGH + SHIN, soft = far - .012; if (d > soft) d = soft + .0115 * (1 - Math.exp((soft - d) / .0115)); d = Math.max(d, .2);
    const kx = P[b] - P[a], ky = P[b + 1] - P[a + 1], kz = P[b + 2] - P[a + 2], ox = P[c] - P[a], oy = P[c + 1] - P[a + 1], oz = P[c + 2] - P[a + 2], ol = ox * ox + oy * oy + oz * oz || 1, s = (kx * ox + ky * oy + kz * oz) / ol, r = i * 4;
    turn(V, 0, Q[r], Q[r + 1], Q[r + 2], Q[r + 3], 0, 0, -.03); let px = kx - ox * s + V[0], py = ky - oy * s + V[1], pz = kz - oz * s + V[2]; const t = px * dx + py * dy + pz * dz; px -= t * dx; py -= t * dy; pz -= t * dz; const pl = Math.sqrt(px * px + py * py + pz * pz) || 1;
    const al = (THIGH * THIGH - SHIN * SHIN + d * d) / (2 * d), h = Math.sqrt(Math.max(0, THIGH * THIGH - al * al)) / pl; K[0] = P[a] + dx * al + px * h; K[1] = P[a + 1] + dy * al + py * h; K[2] = P[a + 2] + dz * al + pz * h;
    arc(kx, ky, kz, K[0] - P[a], K[1] - P[a + 1], K[2] - P[a + 2]); pre(i, D[0], D[1], D[2], D[3]); const ex = P[a] + dx * d, ey = P[a + 1] + dy * d, ez = P[a + 2] + dz * d; arc(P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2], ex - K[0], ey - K[1], ez - K[2]); pre(j, D[0], D[1], D[2], D[3]); P[b] = K[0]; P[b + 1] = K[1]; P[b + 2] = K[2]; P[c] = ex; P[c + 1] = ey; P[c + 2] = ez;
  }

  /* ---------- a change of recording: the difference between what was shown and what the new one shows, with the speed at which it changes, dies away ---------- */
  const lp = new Float64Array(M + 3), lq = new Float64Array(M + 3), off = new Float64Array(NB * 3 + 3), vel = new Float64Array(NB * 3 + 3); let half = .1, left = 0, shown = 0;
  const rel = (a, i, b, j) => { mul(D, 0, a[i], a[i + 1], a[i + 2], a[i + 3], -b[j], -b[j + 1], -b[j + 2], b[j + 3]); const w = Math.abs(D[3]) < .05 ? 20 : 1 / D[3]; D[0] *= w; D[1] *= w; D[2] *= w; };
  /** L1, H1 = the new recording one frame ago; L, H = now */
  function part(dt, h_) { const h = Math.max(dt, 1 / 120); for (let q = 0, r = 0; q < M; q += 4, r += 3) { rel(lp, q, L1, q); const x = D[0], y = D[1], z = D[2]; rel(lp, q, lq, q); const a = D[0], b = D[1], e = D[2]; rel(L, q, L1, q); off[r] = x; off[r + 1] = y; off[r + 2] = z; vel[r] = clamp((a - D[0]) / h, -5, 5); vel[r + 1] = clamp((b - D[1]) / h, -5, 5); vel[r + 2] = clamp((e - D[2]) / h, -5, 5); }
    for (let k = 0; k < 3; k++) { off[NB * 3 + k] = lp[M + k] - H1[k]; vel[NB * 3 + k] = clamp((lp[M + k] - lq[M + k] - H[k] + H1[k]) / h, -1, 1); } half = h_; left = h_ * 8; }
  function fade(dt) { const y = 1.386 / half, e = Math.exp(-y * dt), n = NB * 3 + 3; for (let i = 0; i < n; i++) { const j = vel[i] + off[i] * y; off[i] = e * (off[i] + j * dt); vel[i] = e * (vel[i] - j * y * dt); }
    for (let q = 0, r = 0; q < M; q += 4, r += 3) { const x = off[r], z = off[r + 1], u = off[r + 2], w = 1 / Math.sqrt(1 + x * x + z * z + u * u); mul(L, q, x * w, z * w, u * w, w, L[q], L[q + 1], L[q + 2], L[q + 3]); } for (let k = 0; k < 3; k++) H[k] += off[NB * 3 + k]; left -= dt; }

  /* ---------- which recording ---------- */
  const src = { id: -1, kind: '', now: 'idle', t: 0, n: 0, last: 0 }; let bits = 3, walk = 0;
  /** what the recordings say `back` seconds ago; w: 1 = he walks, 0 = he stands */
  function show(s, v, back) {
    L.fill(0); H.fill(0); if (s.mv) { bits = add(by[s.mv.n], s.mv.f - back * 30 * s.mv.rate, 1, s.mv.m); norm(); return; }
    bits = 0; const w = walk; if (w > .001) { gait(Math.max(v, .1), G); const A = by[LOOPS[G.i].n], B = by[LOOPS[G.i + 1].n], ph = s.ph - back / G.T, q = (ph % 1 + 1) % 1, f = q * 32; if (G.u < .999) add(A, f, (1 - G.u) * w); if (G.u > .001) add(B, f, G.u * w); const o = A.off[0] * (1 - G.u) + B.off[0] * G.u, r = ((A.off[1] + .5) % 1) * (1 - G.u) + ((B.off[1] + .5) % 1) * G.u; bits = (q < o ? 1 : 0) | ((q + .5) % 1 < r ? 2 : 0);
      if (v < 2.5) { H[0] *= SWAY; for (const [k, g] of UP) gain(k, g); if (w < .999) for (let k = 0; k < M; k++) L[k] *= w; } }
    if (w < .999) { const c = by[src.now]; add(c, clamp((src.t - back) * c.fps, 0, c.n - 1), 1 - w); if (w < .5) bits = 3; } norm();
  }
  /* he waits: mostly quiet, now and then the weight goes over to the other leg or he looks round; each to its end, all begin and end in one stance */
  const wait = dt => { const c = by[src.now]; src.t += dt; if (src.t < (c.n - 1) / c.fps) return; src.t = 0; src.n++; src.now = src.now === 'idle' ? ['shift', 'look', 'shift', 'look2'][src.n + (Math.random() * 2 | 0) & 3] : 'idle'; };

  /* ---------- the soles ---------- */
  const feet = [0, 1].map(() => ({ on: false, x: 0, z: 0, yaw: 0, ox: 0, oz: 0, oy: 0, go: 0, long: .3, fx: 0, fz: 0, fy: 0, g: 0, tilt: 0, hold: 0, clear: 0, lx: 0, lz: 0 })), A = new Float64Array(8); let drop = 0, seen = false;
  const extra = { bank: 0, fore: 0, lead: 0, chest: 0, look: 0, nod: 0, gaze: 0, sway: 0, air: 0 };
  /**
   * One frame. s: state of foot.js; v: his speed; x, y, z, a: place and heading of the group; move: its real speed {x, z}; ground(x, z): height in the world or null; o: {air, stiff: shoes that do not bend, view: heading of the camera, look: [right, up, ahead] or null, hit}
   */
  function step(dt, s, v, x, y, z, a, move, ground, o) {
    const go = s.mv ? 0 : s.go ? ss(.1, .75, v) : 0; walk += clamp((s.mv ? (s.mv.c.out !== undefined ? 1 : 0) : go) - walk, -dt * 5, dt * 5); if (s.mv) walk = s.mv.c.out !== undefined ? 1 : 0;
    const kind = s.mv ? s.mv.n : 'go', was = src.now, fresh = !seen; if (s.mv || walk > .5) { if (src.now !== 'idle' || src.t) { src.now = 'idle'; src.t = 0; } } else wait(dt);
    const news = !fresh && (s.id !== src.id || kind !== src.kind); if (news) { show(s, v, dt); L1.set(L); H1.set(H); } hq.fill(0); hot = true; show(s, v, 0); hot = false; if (news) part(dt, src.kind === 'go' && s.mv && s.mv.c.out === undefined ? .13 : .1); else if (was !== src.now && src.last !== src.now && false) part(dt, .15); src.id = s.id; src.kind = kind; if (left > 0) fade(dt);
    if (fresh) { lp.set(L); lp.set(H, M); lq.set(lp); left = 0; } else { lq.set(lp); lp.set(L); lp.set(H, M); }
    // ---- what the recording cannot know: the bend he runs, the wall he looks round, somebody who calls
    const e = extra, sp = ss(.5, 1.5, v), ca = Math.cos(a), sa = Math.sin(a), side = s.ax * ca - s.az * sa, fore = -(s.ax * sa + s.az * ca), soft = (k, to, r) => { e[k] += (to - e[k]) * (1 - Math.exp(-r * dt)); };
    soft('bank', s.mv ? 0 : clamp(side / 9.81, -.42, .42) * .7, 8); soft('fore', s.mv ? 0 : clamp(fore / 9.81, -.35, .4) * .55, 9); const to = s.mv ? wrap(s.mv.to - a) : s.aim != null && (s.go || Math.abs(s.w) > .3) ? wrap(s.aim - a) : 0; soft('lead', clamp(to * .7, -.95, .95), 11); soft('chest', e.lead, 8);
    const idle = 1 - ss(.05, .4, v), cam = o.view === undefined ? 0 : wrap(o.view - a); soft('look', idle * (Math.abs(cam) < 2 ? clamp(cam * .55, -.7, .7) : 0) * (src.now === 'idle' ? 1 : .25), 2.6); let gy = 0, gp = 0; if (o.look) { gy = Math.atan2(-o.look[0], o.look[2]); gp = clamp(Math.atan2(o.look[1] - 1.6, Math.hypot(o.look[0], o.look[2])), -.5, .5); } soft('gaze', o.look ? clamp(gy, -1.7, 1.7) : 0, 6); soft('nod', o.look ? gp : 0, 6);
    if (Math.abs(e.bank) > .001) { nudge(id.hips, 0, 0, -e.bank); H[0] += Math.sin(e.bank) * H[1] * .92; H[1] -= (1 - Math.cos(e.bank)) * H[1]; nudge(id.neck, 0, 0, e.bank * .35); nudge(id.head, 0, 0, e.bank * .35); }
    if (Math.abs(e.fore) > .001) { nudge(id.hips, -e.fore * .5, 0, 0); nudge(id.mid, -e.fore * .35, 0, 0); H[2] -= Math.sin(e.fore) * .22; H[1] -= Math.abs(e.fore) * .05; nudge(id.head, e.fore * .5, 0, 0); }
    const y1 = e.lead + e.look + e.gaze; if (Math.abs(y1) > .002) { const c = e.chest * .28 + e.look * .12 + e.gaze * .3; nudge(id.mid, 0, c * .5, 0); nudge(id.chest, 0, c * .5, 0); nudge(id.neck, 0, (y1 - c) * .42, 0); nudge(id.head, 0, (y1 - c) * .5, 0); } if (Math.abs(e.nod) > .002) nudge(id.head, e.nod, 0, 0);
    const h = o.hit; if (h?.on) { for (const [b, k] of [[id.spine, .4], [id.mid, .35], [id.chest, .3]]) nudge(b, h.z * k, h.t * k, -h.x * k); nudge(id.head, (h.hz - h.z) * 1.1, -h.t * .6, (h.x - h.hx) * 1.1); H[0] += h.x * .13; H[2] += h.z * .13; }
    for (let i = 0; i < NB; i++) chain(i);

    // ---- the feet. In the recording a sole stands still while the body goes over it; here it is nailed to its place, and what is over when it leaves the ground dies away in the air
    soft('air', o.air > .02 ? 1 : 0, 14); const flying = o.air > .02, still = !s.mv && walk < .5, mx = move.x, mz = move.z, vm = Math.hypot(mx, mz), y0 = ground ? ground(x, z) : y; let need = 0;
    for (let f = 0; f < 2; f++) {
      const [th, , fo, to_] = LEG[f], k = feet[f], q = fo * 4, tx = P[to_ * 3], tz = P[to_ * 3 + 2], sl = s.mv || still ? 1 : G.k, lx = tx, lz = H[2] + (tz - H[2]) * (1 + (sl - 1) * walk), wx = x + lx * ca + lz * sa, wz = z - lx * sa + lz * ca, down = !flying && (still || (bits >> f & 1) === 1), other = feet[1 - f];
      if (fresh || Math.abs(wx - k.x) + Math.abs(wz - k.z) > 1.3) { k.on = false; k.ox = k.oz = k.oy = 0; k.go = 0; k.hold = 0; }
      if (fresh && still && o.start) { const s0 = o.start[f]; turn(V, 0, Q[q], Q[q + 1], Q[q + 2], Q[q + 3], 0, 0, -1); k.on = true; k.go = 0; k.x = s0[0]; k.z = s0[1]; k.yaw = a + wrap(s0[2] - a - Math.atan2(-V[0], -V[2])); } // his feet are where they were shown last, small steps bring them right
      if (down && k.on) { k.ox = k.x - wx; k.oz = k.z - wz; k.oy = wrap(k.yaw - a); const m = Math.hypot(k.ox, k.oz), most = still ? .5 : .24 + .02 * v; if ((s.mv || !still && v < 1.7) && k.go <= 0 && other.go <= 0 && (m > most * .8 || Math.abs(k.oy) > .6)) { k.go = k.long = .2; k.fx = k.ox; k.fz = k.oz; k.fy = k.oy; } if (m > most) { k.ox *= most / m; k.oz *= most / m; k.x = wx + k.ox; k.z = wz + k.oz; } if (Math.abs(k.oy) > .75) { k.oy = Math.sign(k.oy) * .75; k.yaw = a + k.oy; } }
      else if (down) { k.on = true; k.go = 0; k.x = wx + k.ox; k.z = wz + k.oz; k.yaw = a + k.oy; }
      else { if (k.on) { k.on = false; k.go = 0; } const d = Math.exp(-dt * 11); k.ox *= d; k.oz *= d; k.oy *= d; k.x = wx + k.ox; k.z = wz + k.oz; k.yaw = a + k.oy; }
      // a foot on its way is clear of the ground: recorded soles pass it by a finger's breadth, that looks like sliding
      { const go = fresh ? 0 : Math.hypot(k.x - k.lx, k.z - k.lz) / Math.max(dt, .004); k.lx = k.x; k.lz = k.z; k.clear += ((down || still ? 0 : ss(.25, 1, go) * Math.max(0, .07 - P[to_ * 3 + 1])) - k.clear) * (1 - Math.exp(-28 * dt)); }
      let lift = k.clear;
      if ((still || k.go > 0 && down) && !flying) { // he stands but the ground has moved on under him, or he has turned: a small step sets the foot right, one after the other
        if (k.go > 0) { k.go = Math.max(0, k.go - dt); const u = 1 - k.go / k.long, w = ss(.1, .92, u), t = k.go; k.ox = k.fx + (mx * .16 - k.fx) * w; k.oz = k.fz + (mz * .16 - k.fz) * w; k.oy = k.fy + (clamp((s.w || 0) * .14, -.3, .3) - k.fy) * w; k.x = wx + k.ox; k.z = wz + k.oz; k.yaw = a + k.oy; lift = Math.sin(Math.PI * clamp(u, 0, 1)) ** 2 * .06; }
        else if (other.go <= 0 && (Math.hypot(k.ox, k.oz) > .1 || Math.abs(k.oy) > .38) && Math.hypot(k.ox, k.oz) + Math.abs(k.oy) * .3 >= Math.hypot(other.ox, other.oz) + Math.abs(other.oy) * .3 - .02) { k.go = k.long = vm > .5 ? .24 : .32; k.fx = k.ox; k.fz = k.oz; k.fy = k.oy; }
      } else k.go = 0;
      // back into his own space; the foot turns about the ball it stands on
      const dx = k.ox * ca - k.oz * sa, dz = k.ox * sa + k.oz * ca, co = Math.cos(k.oy), si = Math.sin(k.oy), bx = P[fo * 3] - tx, bz = P[fo * 3 + 2] - tz; let ax = lx + dx + bx * co + bz * si, ay = P[fo * 3 + 1] + lift, az = lz + dz - bx * si + bz * co; if (k.oy) pre(fo, 0, Math.sin(k.oy / 2), 0, Math.cos(k.oy / 2));
      if (e.air > .01) { ay += .1 * e.air * (f ? 1 : .6); az -= .05 * e.air; }
      // the real ground: height under the ball, the slope between ball and heel; on an edge he stands on the upper side; a foot in the air looks ahead
      let g = 0, tilt = 0; if (ground && !flying) { const cx = -Math.sin(a + k.oy), cz = -Math.cos(a + k.oy), t = ground(k.x, k.z) - y, r = ground(k.x - cx * .19, k.z - cz * .19) - y, d = t - r; g = Math.abs(d) > .07 ? Math.max(t, r) : t; tilt = Math.abs(d) > .07 ? 0 : clamp(Math.atan(d / .19), -.4, .4); if (!k.on && vm > .4) g = Math.max(g, ground(k.x + mx / vm * (.1 + vm * .05), k.z + mz / vm * (.1 + vm * .05)) - y); g = clamp(g, -.36, .36); }
      k.g += (g - k.g) * (1 - Math.exp(-(g > k.g ? 26 : 16) * dt)); k.tilt += (tilt - k.tilt) * (1 - Math.exp(-18 * dt)); ay += k.g;
      if (Math.abs(k.tilt) > .002) { const w = k.on ? 1 : .6, s2 = Math.sin(k.tilt * w / 2), c2 = Math.cos(k.tilt * w / 2), rx = Math.cos(k.oy), rz = -Math.sin(k.oy); const by_ = P[fo * 3 + 1] - P[to_ * 3 + 1], bk = Math.hypot(bx, bz); ay -= Math.sin(k.tilt * w) * bk; /* the ankle goes down behind a ball that stands higher */ const lean = Math.sin(k.tilt * w) * by_; ax += -Math.sin(k.oy) * -lean; az += -Math.cos(k.oy) * -lean; pre(fo, rx * s2, 0, rz * s2, c2); }
      if (o.stiff) { turn(V, 0, Q[q], Q[q + 1], Q[q + 2], Q[q + 3], 0, -sole, tip); const under = k.g - (ay + V[1]); if (under > 0) ay += under; }
      A[f * 4] = ax; A[f * 4 + 1] = ay; A[f * 4 + 2] = az; const hd2 = (ax - P[th * 3]) ** 2 + (az - P[th * 3 + 2]) ** 2, R = (THIGH + SHIN) * .996; if (!flying) need = Math.max(need, (k.on ? 1 : .3) * (P[th * 3 + 1] - ay - Math.sqrt(Math.max(.04, R * R - hd2))));
    }
    need = Math.min(need, .3); drop += (need - drop) * (1 - Math.exp(-(need > drop ? 38 : 13) * dt)); if (fresh) drop = need; if (Math.abs(drop) > 1e-4) for (let i = 1; i < NB * 3; i += 3) P[i] -= drop;
    for (let f = 0; f < 2; f++) { const [th, sh, fo, to_] = LEG[f]; reach(th, sh, fo, A[f * 4], A[f * 4 + 1], A[f * 4 + 2]); chain(to_); }
    dangle(dt, x, z, a, fresh); seen = true; shown++;
  }
  /** a recording from its own start to its own end (getting up): f in frames, m = mirror. Nothing else has a say */
  function play(name, f, m, dt) { L.fill(0); H.fill(0); hq.fill(0); hot = true; bits = add(by[name], f, 1, m); hot = false; norm(); for (let i = 0; i < NB; i++) chain(i); fingers.set(hq); lq.set(lp); lp.set(L); lp.set(H, M); seen = false; left = 0; }
  return { step, play, /** 30 joints of the fingers against their parents */ fingers, get seen() { return seen; }, id, names, up, L, H, P, Q, feet, get bits() { return bits; }, get walk() { return walk; }, get drop() { return drop; }, now: src, /** somebody else has moved him since: what was shown no longer counts */ forget() { seen = false; }, add, norm, chain, clear() { L.fill(0); H.fill(0); } };
}
