// How the people close by move: recorded motion on 28 bones, blended, turned to where he looks, his soles held to the ground. Pure maths, no three: runs in node too.
//  const clips = readClips(buffer);  const w = createWalker(clips);  w.pose(p, look, dt, t, out, at)
// p = somebody of the simulation in people.js (x, z, a, ph, S, vs, tn, hl, style, chat …), look = his entry of crowd-cast.js.
// out gets 28 x 8 numbers from `at` on: a turn (quaternion) and a shift for every bone, to be put on the mesh as it stands at rest. Model space: x right, y up, -z ahead.
// A start, a stop or a turn on the spot (p.mv, src/people-steps.js) is shown at the very moment of the recording the simulation has reached. Whatever recording follows on another, the difference dies away like a spring (part, fade).
// The soles: a foot that carries weight is nailed to its place in the world, the leg is bent to reach it. The step length is that of the simulation, so there is little to correct.
export const NB = 28;
const B = {}; ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LClavicle', 'LUpperArm', 'LForearm', 'LHand', 'LFinger0', 'LFinger2', 'LFinger21', 'LThigh', 'LCalf', 'LFoot', 'LToe0', 'RClavicle', 'RUpperArm', 'RForearm', 'RHand', 'RFinger0', 'RFinger2', 'RFinger21', 'RThigh', 'RCalf', 'RFoot', 'RToe0'].forEach((n, i) => B[n] = i);
const STEP = .34, LEG = [[B.LThigh, B.LCalf, B.LFoot, B.LToe0], [B.RThigh, B.RCalf, B.RFoot, B.RToe0]], ARM = [B.RClavicle, B.RUpperArm, B.RForearm, B.RHand, B.RFinger0, B.RFinger2, B.RFinger21];
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (x, a, b) => x < a ? a : x > b ? b : x;

export function readClips(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), data = new Int16Array(buf, 4 + n), W = 3 + NB * 4, by = {}; let at = 0;
  for (const c of head.clips) { by[c.name] = { ...c, at, dur: c.fps ? c.n / c.fps : 0 }; at += c.n * W; }
  const sex = {};
  for (const s of ['f', 'm']) { const P = new Float64Array(NB * 3), Q = new Float64Array(NB * 4), O = new Float64Array(NB * 3), v = [0, 0, 0]; head.rest[s].forEach((r, i) => { P.set(r.slice(0, 3), i * 3); Q.set(r.slice(3), i * 4); });
    for (let i = 1; i < NB; i++) { const u = head.up[i]; for (let c = 0; c < 3; c++) v[c] = P[i * 3 + c] - P[u * 3 + c]; turn(O, i * 3, -Q[u * 4], -Q[u * 4 + 1], -Q[u * 4 + 2], Q[u * 4 + 3], v[0], v[1], v[2]); }
    sex[s] = { P, Q, O, thigh: Math.hypot(O[B.LCalf * 3], O[B.LCalf * 3 + 1], O[B.LCalf * 3 + 2]), shin: Math.hypot(O[B.LFoot * 3], O[B.LFoot * 3 + 1], O[B.LFoot * 3 + 2]), upper: Math.hypot(O[B.RForearm * 3], O[B.RForearm * 3 + 1], O[B.RForearm * 3 + 2]), fore: Math.hypot(O[B.RHand * 3], O[B.RHand * 3 + 1], O[B.RHand * 3 + 2]) }; }
  return { by, data, up: head.up, sex, W };
}
/** out[o…] = v turned by the quaternion */
function turn(out, o, x, y, z, w, vx, vy, vz) { const tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx); out[o] = vx + w * tx + y * tz - z * ty; out[o + 1] = vy + w * ty + z * tx - x * tz; out[o + 2] = vz + w * tz + x * ty - y * tx; }
function mul(out, o, ax, ay, az, aw, bx, by, bz, bw) { out[o] = aw * bx + ax * bw + ay * bz - az * by; out[o + 1] = aw * by - ax * bz + ay * bw + az * bx; out[o + 2] = aw * bz + ax * by - ay * bx + az * bw; out[o + 3] = aw * bw - ax * bx - ay * by - az * bz; }
/** the same with numbers that lie in arrays: a from i on times b from j on, mulBack with b turned round. Handed over one by one each number would be an object on the heap */
function mulAt(out, o, a, i, b, j) { const ax = a[i], ay = a[i + 1], az = a[i + 2], aw = a[i + 3], bx = b[j], by = b[j + 1], bz = b[j + 2], bw = b[j + 3]; out[o] = aw * bx + ax * bw + ay * bz - az * by; out[o + 1] = aw * by - ax * bz + ay * bw + az * bx; out[o + 2] = aw * bz + ax * by - ay * bx + az * bw; out[o + 3] = aw * bw - ax * bx - ay * by - az * bz; }
function mulBack(out, o, a, i, b, j) { const ax = a[i], ay = a[i + 1], az = a[i + 2], aw = a[i + 3], bx = -b[j], by = -b[j + 1], bz = -b[j + 2], bw = b[j + 3]; out[o] = aw * bx + ax * bw + ay * bz - az * by; out[o + 1] = aw * by - ax * bz + ay * bw + az * bx; out[o + 2] = aw * bz + ax * by - ay * bx + az * bw; out[o + 3] = aw * bw - ax * bx - ay * by - az * bz; }
function turnAt(out, o, q, i, v, j) { const x = q[i], y = q[i + 1], z = q[i + 2], w = q[i + 3], vx = v[j], vy = v[j + 1], vz = v[j + 2], tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx); out[o] = vx + w * tx + y * tz - z * ty; out[o + 1] = vy + w * ty + z * tx - x * tz; out[o + 2] = vz + w * tz + x * ty - y * tx; }

export function createWalker(clips) {
  const { by, data, up, sex, W } = clips, L = new Float64Array(NB * 4), P0 = new Float64Array(3), P = new Float64Array(NB * 3), Q = new Float64Array(NB * 4), T = new Float64Array(4), D = new Float64Array(4), V = new Float64Array(3), A = new Float64Array(3), K = new Float64Array(3), mask = new Float64Array(NB);
  /** adds the frame at place f (fractions of a frame, wrapped) of a clip with weight w; only = one weight per bone instead */
  function add(c, f, w, only) {
    f = (f % c.n + c.n) % c.n; const i = f | 0, u = f - i, a = c.at + i * W, b = c.at + (i + 1) % c.n * W;
    if (!only) for (let k = 0; k < 3; k++) P0[k] += (data[a + k] * (1 - u) + data[b + k] * u) / 16000 * w;
    for (let j = 0, q = 0; j < NB; j++, q += 4) { let m = w; if (only) { m = only[j]; if (!m) continue; }
      const p = a + 3 + q, r = b + 3 + q, s = (data[p] * data[r] + data[p + 1] * data[r + 1] + data[p + 2] * data[r + 2] + data[p + 3] * data[r + 3] < 0 ? -u : u) / 32767, t = (1 - u) / 32767;
      let x = data[p] * t + data[r] * s, y = data[p + 1] * t + data[r + 1] * s, z = data[p + 2] * t + data[r + 2] * s, v = data[p + 3] * t + data[r + 3] * s;
      if (only) { L[q] *= 1 - m; L[q + 1] *= 1 - m; L[q + 2] *= 1 - m; L[q + 3] *= 1 - m; }
      if (L[q] * x + L[q + 1] * y + L[q + 2] * z + L[q + 3] * v < 0) m = -m; L[q] += x * m; L[q + 1] += y * m; L[q + 2] += z * m; L[q + 3] += v * m; }
  }
  const norm = () => { for (let q = 0; q < NB * 4; q += 4) { const l = 1 / Math.sqrt(L[q] * L[q] + L[q + 1] * L[q + 1] + L[q + 2] * L[q + 2] + L[q + 3] * L[q + 3]); L[q] *= l; L[q + 1] *= l; L[q + 2] *= l; L[q + 3] *= l; } };
  const chain = (S, i) => { const u = up[i], q = i * 4, r = u * 4, p = i * 3; mulAt(Q, q, Q, r, L, q); turnAt(P, p, Q, r, S.O, p); P[p] += P[u * 3]; P[p + 1] += P[u * 3 + 1]; P[p + 2] += P[u * 3 + 2]; };
  /** a turn about a world axis put before the world turn of a bone */
  const pre = (i, x, y, z, w) => { const q = i * 4; mul(Q, q, x, y, z, w, Q[q], Q[q + 1], Q[q + 2], Q[q + 3]); };
  const about = (i, x, z, a) => { const s = Math.sin(a / 2); pre(i, x * s, 0, z * s, Math.cos(a / 2)); };
  /** one bone of somebody who starts: k = how much, (x, z) = away from what frightened him, free = is the right hand empty */
  function flinch(i, k, x, z, free) {
    if (i === B.Spine1 || i === B.Spine2) about(i, z, -x, .1 * k); else if (i === B.Neck) about(i, 1, 0, -.1 * k);
    else if (i === B.LClavicle) about(i, 0, 1, -.13 * k); else if (i === B.RClavicle) about(i, 0, 1, .13 * k);
    else if (i === B.LUpperArm) about(i, 1, 0, .16 * k); else if (i === B.RUpperArm) about(i, 1, 0, .1 * k * free);
    else if (i === B.LForearm) { about(i, 1, 0, 1.6 * k); const y = -.3 * k; pre(i, 0, Math.sin(y), 0, Math.cos(y)); } else if (i === B.RForearm) { about(i, 1, 0, 1.75 * k * free); const y = .24 * k * free; pre(i, 0, Math.sin(y), 0, Math.cos(y)); }
  }
  /** the shortest turn that brings direction a to b, into D */
  const arc = (ax, ay, az, bx, by_, bz) => { const la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by_ * by_ + bz * bz), w = la * lb + ax * bx + ay * by_ + az * bz, x = ay * bz - az * by_, y = az * bx - ax * bz, z = ax * by_ - ay * bx, l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); D[0] = x * l; D[1] = y * l; D[2] = z * l; D[3] = w * l; };
  /** the recorded walks are brisk; somebody who strolls keeps his arms by his sides. i = upper arm or forearm, k = how much, side = -1 left, 1 right, sw = swing added, in radians */
  function ease(S, i, k, side, sw) {
    const q = i * 4, e = (i + 1) * 3; turnAt(V, 0, Q, q, S.O, e);
    if (i === B.LUpperArm || i === B.RUpperArm) { const l = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2]), x = V[0] * side / l - .09; if (x > 0) { arc(V[0], V[1], V[2], V[0] - side * x * l * .6 * k, V[1], V[2]); mulAt(Q, i * 4, D, 0, Q, i * 4); } if (sw) about(i, 1, 0, sw); }
    else { const u = (i - 1) * 3, m = .3 * k, a = m / S.upper, b = (1 - m) / S.fore; arc(V[0], V[1], V[2], V[0] * b + (P[i * 3] - P[u]) * a, V[1] * b + (P[i * 3 + 1] - P[u + 1]) * a, V[2] * b + (P[i * 3 + 2] - P[u + 2]) * a); mulAt(Q, i * 4, D, 0, Q, i * 4); }
  }
  /** how far a bone is tipped forward against the body at rest (heel up, toes down), in radians, never less than 0 */
  const tip = (S, i) => { const q = i * 4; mulBack(T, 0, Q, q, S.Q, q); return Math.max(0, -2 * Math.atan2(T[3] < 0 ? -T[0] : T[0], Math.abs(T[3]))); };
  /** a lower heel behind him: the foot tips less about the ball and is carried nearer the ground, so the shin is not thrown back. Into calmed: up, along and the turn left for the toes, for each foot.
   *  While it still pushes off, the heel rises as recorded: a flat foot would pull the hips down */
  function soften(S, ph, much, offL, offR) { calmed.fill(0); if (much < .001) return;
    for (let f = 0; f < 2; f++) { const off = f ? offR : offL, q = (ph + f * .5) % 1; if (q <= off - .07) continue; const k = much * ss(off - .07, off + .08, q) * (1 - ss(.8, 1, q)), o = f * 3, fo = LEG[f][2], to = LEG[f][3];
      const a = tip(S, fo) * k, y = P[to * 3 + 1] - P[fo * 3 + 1], z = P[to * 3 + 2] - P[fo * 3 + 2], co = Math.cos(a), si = Math.sin(a); calmed[o] = y - (y * co - z * si) - Math.max(0, P[to * 3 + 1] - S.P[to * 3 + 1]) * k * .8; calmed[o + 1] = z - (y * si + z * co); calmed[o + 2] = tip(S, to) * k - a; if (a) about(fo, 1, 0, a); }
  }
  /** two bones i, j and the end e: the end goes to (x,y,z), the joint stays on its side; (hx,hy,hz) = where the joint points when the limb is straight */
  function reach(i, j, e, l1, l2, x, y, z, hx, hy, hz) {
    const a = i * 3, b = j * 3, c = e * 3; let dx = x - P[a], dy = y - P[a + 1], dz = z - P[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz); const m = Math.min(d, (l1 + l2) * .9995); dx /= d; dy /= d; dz /= d; d = m;
    let kx = P[b] - P[a], ky = P[b + 1] - P[a + 1], kz = P[b + 2] - P[a + 2]; const ox = P[c] - P[a], oy = P[c + 1] - P[a + 1], oz = P[c + 2] - P[a + 2], ol = Math.sqrt(ox * ox + oy * oy + oz * oz), s = (kx * ox + ky * oy + kz * oz) / ol / ol;
    // the side of the joint, kept from the recording, with a little of the fixed one so that a straight limb does not flip
    let px = kx - ox * s + hx * .02, py = ky - oy * s + hy * .02, pz = kz - oz * s + hz * .02; const t = px * dx + py * dy + pz * dz; px -= t * dx; py -= t * dy; pz -= t * dz; const pl = Math.sqrt(px * px + py * py + pz * pz) || 1;
    const al = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - al * al)) / pl; K[0] = P[a] + dx * al + px * h; K[1] = P[a + 1] + dy * al + py * h; K[2] = P[a + 2] + dz * al + pz * h;
    arc(kx, ky, kz, K[0] - P[a], K[1] - P[a + 1], K[2] - P[a + 2]); mulAt(Q, i * 4, D, 0, Q, i * 4);
    const ex = P[a] + dx * d, ey = P[a + 1] + dy * d, ez = P[a + 2] + dz * d; arc(P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2], ex - K[0], ey - K[1], ez - K[2]); mulAt(Q, j * 4, D, 0, Q, j * 4);
    P[b] = K[0]; P[b + 1] = K[1]; P[b + 2] = K[2]; P[c] = ex; P[c + 1] = ey; P[c + 2] = ez;
  }
  /** what he does when he stands: the name of the recording. Alone he changes between standing still, moving his weight and looking round, each to its end; all of them begin and end in the same stance */
  const deed = (p, c, k, s, t, fresh) => { if (p.chat) return ((t / 7 + (p.id ?? 0) * .37 | 0) + (p.mate ? 1 : 0)) % 2 ? 'talk' : 'listen'; if (p.style === 1) return (p.id ?? 0) % 3 ? 'text' : 'call'; const alone = c.now === 'idle' || c.now === 'shift' || c.now === 'look' || c.now === 'look2'; if (alone && !fresh && c.t < by[s + ':' + c.now].dur) return c.now;
    if (alone) c.t = 0; const x = Math.sin((p.i || 0) * 91.7 + ++c.k * 37.3) * 9999, r = x - Math.floor(x); return c.now === 'idle' || fresh && r < .5 ? r < .62 ? 'shift' : r < .8 ? 'look' : 'look2' : r < .6 ? 'idle' : c.now === 'shift' ? 'look2' : 'shift'; };
  const gaits = {}; for (const s of ['f', 'm']) gaits[s] = [0, 1].map(k => [0, 1, 2].map(i => by[s + ':walk' + k + i]).concat(by[s + ':run']));
  const calmed = new Float64Array(6), legs = new Float64Array(8), P1 = new Float64Array(3), L1 = new Float64Array(NB * 4), M = NB * 4;
  /** the difference between what was shown and what the new recording shows, with the speed at which it changes, is kept and dies away like a spring: a change has no beginning that could be seen.
   *  c.lp, c.lq = shown one and two frames ago (turns, then the pelvis); L1, P1 = the new recording one frame ago; L, P0 = now */
  function part(c, dt, half) { const o = c.off, v = c.vel, h = Math.max(dt, 1 / 120); for (let j = 0, q = 0, r = 0; j < NB; j++, q += 4, r += 3) { rel(D, c.lp, q, L1, q); const x = D[0], y = D[1], z = D[2]; rel(D, c.lp, q, c.lq, q); const a = D[0], b = D[1], e = D[2]; rel(D, L, q, L1, q); o[r] = x; o[r + 1] = y; o[r + 2] = z; v[r] = clamp((a - D[0]) / h, -4, 4); v[r + 1] = clamp((b - D[1]) / h, -4, 4); v[r + 2] = clamp((e - D[2]) / h, -4, 4); }
    for (let k = 0; k < 3; k++) { o[NB * 3 + k] = c.lp[M + k] - P1[k]; v[NB * 3 + k] = clamp((c.lp[M + k] - c.lq[M + k] - P0[k] + P1[k]) / h, -1, 1); } c.half = half; c.ot = half * 7; }
  /** half the turn from b to a, as x, y, z over w */
  const rel = (out, a, i, b, j) => { mulBack(out, 0, a, i, b, j); const w = Math.abs(out[3]) < .05 ? 20 : 1 / out[3]; out[0] *= w; out[1] *= w; out[2] *= w; };
  function fade(c, dt) { const y = 1.386 / c.half, e = Math.exp(-y * dt), o = c.off, v = c.vel, n = NB * 3 + 3; for (let i = 0; i < n; i++) { const j = v[i] + o[i] * y; o[i] = e * (o[i] + j * dt); v[i] = e * (v[i] - j * y * dt); }
    for (let j = 0, q = 0, r = 0; j < NB; j++, q += 4, r += 3) { const x = o[r], z = o[r + 1], u = o[r + 2], w = 1 / Math.sqrt(1 + x * x + z * z + u * u); mul(L, q, x * w, z * w, u * w, w, L[q], L[q + 1], L[q + 2], L[q + 3]); } for (let k = 0; k < 3; k++) P0[k] += o[NB * 3 + k]; c.ot -= dt; }
  function write(S, out, at) {
    for (let i = 0; i < NB; i++) { const q = i * 4, b = i * 3, o = at + i * 8; mulBack(T, 0, Q, q, S.Q, q); turnAt(V, 0, T, 0, S.P, b); out[o] = T[0]; out[o + 1] = T[1]; out[o + 2] = T[2]; out[o + 3] = T[3]; out[o + 4] = P[b] - V[0]; out[o + 5] = P[b + 1] - V[1]; out[o + 6] = P[b + 2] - V[2]; out[o + 7] = 0; }
  }
  /** grip = [right, up, ahead] in metres from his feet when he holds something up; gy(x,z) = height of the ground, or null */
  function pose(p, k, dt, t, out, at, grip = null, gy = null) {
    const s = k.sex, S = sex[s], h = p.ht || 1, scale = k.scale = 1.74 * h / k.h, c = p.cr && p.cr.id === p.id && p.cr.s === s ? p.cr : p.cr = { id: p.id, s, t: p.i * 3.7 % 11, k: p.i || 0, now: null, stood: false, src: null, mn: p.mn, o: [0, 0, 0, 0], L: [0, 0, 0, 0], y: [0, 0], oy: [0, 0], on: [0, 0], ref: [0, 0], go: [0, 0], phone: 0, lp: new Float64Array(M + 3), lq: new Float64Array(M + 3), off: new Float64Array(NB * 3 + 3), vel: new Float64Array(NB * 3 + 3), half: .1, ot: 0, seen: t, sl: 0, air: [0, 0], from: [0, 0, 0, 0], fy: [0, 0], long: [STEP, STEP], ph: p.ph, x: p.x, z: p.z, a: p.a, vx: 0, vz: 0, bank: 0, go_: -1, calm: 0 };
    if (Math.abs(t - c.seen) > .25) { /* nobody has looked at him for a while: what was shown then no longer counts */ c.src = null; c.ot = c.sl = 0; c.on[0] = c.on[1] = 0; c.o.fill(0); c.oy[0] = c.oy[1] = c.go[0] = c.go[1] = 0; c.a = p.a; } c.seen = t;
    // ---- a start, a stop or a turn on the spot: the recording at the moment the simulation has reached; else the walk and the stand, mixed by the length of the step
    const mv = p.mv && by[s + ':' + p.mv.n] ? p.mv : null, rc = mv ? by[s + ':' + mv.n] : null, sp = Math.max(0, p.vs || 0) / scale, step = p.S || 0, w = mv ? 0 : ss(.2, .55, step), set = p.style === 2 || p.style === 3 || (p.id ?? 0) % 5 < 2 ? 1 : 0; let stride = 1.4, offL = .62, offR = .12, was = null;
    if (!mv) { c.t += dt * (.88 + .03 * ((p.i || 0) % 9)); if (w < .999) { const n = deed(p, c, k, s, t, !c.stood); if (n !== c.now) { was = c.now; c.now = n; c.t = 0; } c.stood = true; } else c.stood = false; } else c.stood = false;
    const [G0, G1, G2, R] = gaits[s][set];
    /** the recordings `back` seconds ago into L and P0 */
    const show = back => { L.fill(0); P0.fill(0); if (mv) { add(rc, clamp((mv.u - back / mv.T) * (rc.n - 1), 0, rc.n - 1.001), 1); norm(); return; }
      if (w > .001) { let a = 0, b = 0, d = 0; if (sp < G1.v) { b = clamp((sp - G0.v) / (G1.v - G0.v), 0, 1); a = 1 - b; } else { d = clamp((sp - G1.v) / (G2.v - G1.v), 0, 1); b = 1 - d; } const run = ss(2, 2.5, sp), q = 1 - run, f = (back ? c.ph : p.ph) * 32;
        if (a) add(G0, f, a * q * w); if (b) add(G1, f, b * q * w); if (d) add(G2, f, d * q * w); if (run) add(R, f, run * w); const mix = n => (G0[n] * a + G1[n] * b + G2[n] * d) * q + R[n] * run; stride = mix('stride'); offL = (G0.off[0] * a + G1.off[0] * b + G2.off[0] * d) * q + R.off[0] * run; const r1 = x => x > .5 ? x - 1 : x; offR = (r1(G0.off[1]) * a + r1(G1.off[1]) * b + r1(G2.off[1]) * d) * q + r1(R.off[1]) * run; }
      if (w < .999) { const N = by[s + ':' + c.now]; add(N, (c.t - back) * N.fps, 1 - w); } norm(); };
    const src = mv ? p.mn : -1, news = c.src !== null && (src !== c.src || was && w < .8);
    if (news) { show(dt); L1.set(L); P1.set(P0); } show(0); if (news) part(c, dt, src === c.src ? .2 : mv ? .1 : .12); if (c.ot > 0) fade(c, dt); if (c.src === null) c.lp.set(L), c.lp.set(P0, M); c.src = src; { const o = c.lq; c.lq = c.lp; c.lp = o; o.set(L); o.set(P0, M); }
    // ---- a phone or an umbrella in the right hand while the legs walk on
    const holds = grip ? 1 : (p.style === 1 && !p.chat) ? 1 : 0; c.hold = (c.hold ?? holds) + (holds - (c.hold ?? holds)) * (1 - Math.exp(-dt * 6)); c.phone = !grip && holds && c.hold > .6 ? 1 : 0;
    if (c.hold > .01) { const n = by[s + ':' + (grip || (p.id ?? 0) % 3 ? 'text' : 'call')], m = c.hold; mask.fill(0); for (const b of ARM) mask[b] = m; if (!grip) { mask[B.Neck] = m * .8; mask[B.Head] = m * .8; } add(n, (grip ? 2 : c.t) * n.fps, 0, mask); norm(); }
    // ---- bones in place
    Q[0] = L[0]; Q[1] = L[1]; Q[2] = L[2]; Q[3] = L[3]; P[0] = P0[0]; P[1] = P0[1]; P[2] = P0[2];
    // a stroll: go_ = how much he walks (0 stands, runs), calm = how slowly. Both glide, so nothing jumps where one recording follows on another
    { const g = ss(.2, .55, step) * (1 - ss(1.9, 2.3, sp)), q = 1 - ss(.9, 1.7, sp), e = c.go_ < 0 ? 1 : 1 - Math.exp(-dt * 5); if (c.go_ < 0) c.go_ = g; c.go_ += (g - c.go_) * e; c.calm += (q - c.calm) * e; } const go = c.go_, calm = c.calm, arms = go * (.5 + .5 * calm) * (1 - (p.fl || 0)), beat = Math.cos(p.ph * 2 * Math.PI) * .09 * go * calm;
    // his weight goes over the foot that stands (the left one about phase .31); standing he moves it slowly from one leg to the other. The soles stay where they are
    const sway = -Math.cos((p.ph - .31) * 2 * Math.PI) * go * (.012 + .01 * calm) + Math.sin(t * .55 + (p.i || 0) * 2.4) * Math.sin(t * .21 + (p.i || 0)) * .018 * (1 - go); P[0] += sway;
    // he leans into a bend
    c.bank += (clamp((p.vs || 0) * (mv ? 0 : p.w || 0) * .055, -.08, .08) - c.bank) * (1 - Math.exp(-dt * 5)); const bank = c.bank; if (Math.abs(bank) > .002) { pre(0, 0, 0, Math.sin(bank / 2), Math.cos(bank / 2)); P[0] -= bank * P[1] * .8; }
    // a start at a bell or a tyre (p.fl 0…1): the trunk goes away from it, the shoulders come up, the hands come before the chest; a hand that holds something stays
    const fl = p.fl || 0, awX = fl ? Math.sin(p.fd) : 0, awZ = fl ? Math.cos(p.fd) : 0;
    for (let i = 1; i < NB; i++) { chain(S, i);
      if (go > .01) { if (i === B.LUpperArm || i === B.LForearm) ease(S, i, arms, -1, -beat); else if ((i === B.RUpperArm || i === B.RForearm) && c.hold < .99) ease(S, i, arms * (1 - c.hold), 1, beat * (1 - c.hold)); }
      if (fl) flinch(i, fl, awX, awZ, 1 - c.hold);
      if (i === B.Spine1) pre(i, 0, 0, Math.sin(sway * .6), Math.cos(sway * .6)); // the head stays nearer the middle than the hips
      if (i === B.Spine1 || i === B.Spine2) { const l = -(.5 * (k.old ? .13 : 0) + .02 * (p.post || 0)); pre(i, Math.sin(l / 2), 0, 0, Math.cos(l / 2)); if (p.hl) { const y = p.hl * .09; pre(i, 0, Math.sin(y / 2), 0, Math.cos(y / 2)); } } // bent with age
      else if (i === B.Neck || i === B.Head) { const y = (p.hl || 0) * (i === B.Neck ? .34 : .46), e = k.old ? .05 : 0; pre(i, 0, Math.sin(y / 2), 0, Math.cos(y / 2)); if (e) pre(i, Math.sin(e / 2), 0, 0, Math.cos(e / 2)); } }
    soften(S, p.ph, go * (.34 + .16 * calm), offL, offR + .5);
    // ---- the soles. Where the recording has them, with the length of his own step
    // how fast he really moves over the ground, for the small steps of somebody who moves without walking
    if (dt > 0) { const e = 1 - Math.exp(-dt * 10), dx = p.x - c.x, dz = p.z - c.z; if (Math.abs(dx) + Math.abs(dz) < .3) { c.vx += (dx / dt - c.vx) * e; c.vz += (dz / dt - c.vz) * e; } c.x = p.x; c.z = p.z; } const vel = Math.sqrt(c.vx * c.vx + c.vz * c.vz), bits = mv ? +rc.foot[Math.min(rc.n - 1, Math.round(mv.u * (rc.n - 1)))] : 0, da = wrap(p.a - c.a); c.a = p.a; c.ph = p.ph;
    const long = mv ? 1 + (mv.k - 1) * (mv.c.out !== undefined ? ss(0, 1, mv.u) : mv.c.in !== undefined ? 1 - ss(.1, .8, mv.u) : 0) : w > .02 ? clamp(step * h / scale / (stride * w), .1, 1.5) : 1, ca = Math.cos(p.a), sa = Math.sin(p.a), y0 = gy ? gy(p.x, p.z) : 0; let drop = 0;
    { const s1 = mv ? long : 1 + (long - 1) * w; c.sl = c.sl && dt > 0 ? c.sl + (s1 - c.sl) * (1 - Math.exp(-dt * 10)) : s1; }
    for (let f = 0; f < 2; f++) { const leg = LEG[f], th = leg[0], fo = leg[2], to = leg[3], q = (p.ph + f * .5) % 1, off = f ? offR + .5 : offL, still = !mv && w < .15, plant = mv ? !!(bits & 1 << f) : c.go[f] <= 0 && (still || q < off), ref = q < .07 && !still && !mv ? 1 : 2, sl = c.sl; if (mv) { c.go[f] = 0; if (c.on[f] && mv.c.y[14]) c.y[f] += da / mv.s; /* the sole turns as it does in the recording */ }
      let ax = P[fo * 3] - sway, ay = P[fo * 3 + 1] + calmed[f * 3], az = P[fo * 3 + 2] * sl; const sh = az - P[fo * 3 + 2], rx = ref === 1 ? ax : P[to * 3] - sway, rz = ref === 1 ? az : P[to * 3 + 2] + sh; az += calmed[f * 3 + 1];
      const wx = p.x + (rx * ca + rz * sa) * scale, wz = p.z + (-rx * sa + rz * ca) * scale, i = f * 2, far = Math.abs(wx - c.L[i]) + Math.abs(wz - c.L[i + 1]) > 1.2;
      if (plant && c.on[f] && !far) { if (c.ref[f] !== ref) { c.L[i] = wx + c.o[i]; c.L[i + 1] = wz + c.o[i + 1]; c.ref[f] = ref; }
        let ox = c.L[i] - wx, oz = c.L[i + 1] - wz; const m = Math.sqrt(ox * ox + oz * oz), max = .32; if (m > max) { ox *= max / m; oz *= max / m; c.L[i] = wx + ox; c.L[i + 1] = wz + oz; } c.o[i] = ox; c.o[i + 1] = oz;
        let o = wrap(c.y[f] - p.a); if (Math.abs(o) > .7) { o = Math.sign(o) * .7; c.y[f] = p.a + o; } c.oy[f] = o; }
      else { if (far && plant) c.o[i] = c.o[i + 1] = c.oy[f] = 0; if (!c.on[f]) c.air[f] += dt; else if (!plant) c.air[f] = 0; const e = Math.exp(-dt * Math.min(14, c.air[f] * 90)); if (!plant) { const a = still ? Math.min(.3, .2 / Math.max(vel, .01)) : 0, g = (1 - f) * 2, vr = c.vx * ca - c.vz * sa, lr = vr * a, or = c.o[g] * ca - c.o[g + 1] * sa - vr * Math.max(0, c.go[f]), cr = (still ? f ? Math.max(lr, or - .09) : Math.min(lr, or + .09) : lr) - lr /* the feet do not cross */, lx = c.vx * a + cr * ca, lz = c.vz * a - cr * sa, ly = still ? clamp((p.w || 0) * .16, -.3, .3) : 0; /* he sets it down ahead of where he goes */ if (c.go[f] > 0) { const q = ss(0, .92, 1 - c.go[f] / c.long[f]); c.o[i] = c.from[i] + (lx - c.from[i]) * q; c.o[i + 1] = c.from[i + 1] + (lz - c.from[i + 1]) * q; c.oy[f] = c.fy[f] + (ly - c.fy[f]) * q; } else { c.o[i] = lx + (c.o[i] - lx) * e; c.o[i + 1] = lz + (c.o[i + 1] - lz) * e; c.oy[f] = ly + (c.oy[f] - ly) * e; } } c.on[f] = plant ? 1 : 0; c.ref[f] = ref; c.L[i] = wx + c.o[i]; c.L[i + 1] = wz + c.o[i + 1]; c.y[f] = p.a + c.oy[f]; }
      // back to his own space: the sole turns about the point it stands on
      const o = c.oy[f], co = Math.cos(o), si = Math.sin(o), dx = (c.o[i] * ca - c.o[i + 1] * sa) / scale, dz = (c.o[i] * sa + c.o[i + 1] * ca) / scale, bx = ax - rx, bz = az - rz; ax = rx + dx + bx * co + bz * si; az = rz + dz - bx * si + bz * co;
      // standing, but the ground has moved on under him or he has turned: one small step sets the foot right, one foot after the other
      if (c.go[f] > 0) { c.go[f] -= dt; const q = Math.sin(Math.PI * clamp(c.go[f] / c.long[f], 0, 1)); ay += .06 * q * q; } else if (!mv && c.go[1 - f] <= 0 && c.on[f]) { const oo = c.o[i] * c.o[i] + c.o[i + 1] * c.o[i + 1], back = vel > .12 ? -(c.o[i] * c.vx + c.o[i + 1] * c.vz) / vel : 0, turn = c.oy[f] * Math.sign(p.w || 0); if (still ? vel > .12 ? back > .06 || oo > .06 : oo > .0081 || (Math.abs(p.w || 0) > .2 ? -turn > .2 || Math.abs(c.oy[f]) > .5 : Math.abs(c.oy[f]) > .42) : oo > .09 || Math.abs(c.oy[f]) > .68) { c.go[f] = c.long[f] = vel > .45 ? .27 : STEP; c.from[i] = c.o[i]; c.from[i + 1] = c.o[i + 1]; c.fy[f] = c.oy[f]; } }
      if (gy) ay += clamp(gy(wx + c.o[i], wz + c.o[i + 1]) - y0, -.16, .16) / scale;
      legs[f * 4] = ax; legs[f * 4 + 1] = ay; legs[f * 4 + 2] = az; legs[f * 4 + 3] = o;
      const hd = Math.sqrt((ax - P[th * 3]) ** 2 + (az - P[th * 3 + 2]) ** 2), len = (S.thigh + S.shin) * .9985; drop = Math.max(drop, P[th * 3 + 1] - ay - Math.sqrt(Math.max(.01, len * len - hd * hd))); }
    drop = Math.min(drop, .16); if (drop > 0) for (let i = 1; i < NB * 3; i += 3) P[i] -= drop;
    for (let f = 0; f < 2; f++) { const leg = LEG[f], th = leg[0], ca_ = leg[1], fo = leg[2], to = leg[3], o = legs[f * 4 + 3], q = fo * 4; reach(th, ca_, fo, S.thigh, S.shin, legs[f * 4], legs[f * 4 + 1], legs[f * 4 + 2], -Math.sin(o * .5), 0, -Math.cos(o * .5)); if (o) pre(fo, 0, Math.sin(o / 2), 0, Math.cos(o / 2)); chain(S, to); if (calmed[f * 3 + 2]) about(to, Math.cos(o), -Math.sin(o), calmed[f * 3 + 2]); }
    // ---- the hand goes to the handle
    if (grip && c.hold > .5) { reach(B.RUpperArm, B.RForearm, B.RHand, S.upper, S.fore, grip[0] / scale, grip[1] / scale - .03, -grip[2] / scale + .07, .5, -.8, .3); for (const i of [B.RFinger0, B.RFinger2, B.RFinger21]) chain(S, i); }
    // ---- as changes of the mesh at rest
    write(S, out, at);
    return c;
  }
  return { pose, P, B };
}
