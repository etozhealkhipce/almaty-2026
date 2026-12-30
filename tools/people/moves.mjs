// Makes the recorded motion of the rider on foot, public/anim/body.bin, and src/body-moves.js (how a start, a stop or a turn carries him).
//  npm i --no-save sharp
//  node tools/people/moves.mjs <folder with glb/male-adult-06.glb and fbx/m_*.fbx> <folder with Male1_bvh, Male2_bvh, UAL2.glb>      sources and licences: public/anim/LICENSES.md
// The rider's body is a man of the Rocketbox set, bent by bend.mjs on to the bones of src/hero.js. The same table turns every recorded bone of that set into the turn of his bone, so nothing is
// solved anew or guessed from points: spine, shoulders, forearms, feet and toes do what the actor did. The few takes on the floor come from other actors and are carried over from bone to bone.
// body.bin: u32 length of the JSON, JSON {bones, clips: [{name, n, fps, loop, v …}]}, int16: per frame hips x, y, z (/8000 m) and per bone the turn against its parent x, y, z, w (/32767), last the feet on the ground (1 left, 2 right);
// behind all frames the hands: every fourth frame of a clip (and its last) 30 joints (left, right: thumb, index, middle, ring, little, three each), the turn against the parent x, y, z, w >= 0
import fs from 'node:fs'; import { readAvatar, THREE } from './glb.mjs'; import { bend, RIG } from './bend.mjs'; import { open } from './fbx.mjs'; import { openBVH } from './bvh.mjs'; import { openUAL } from './ual.mjs';
const { B, BONES, THIGH, SHIN, HIP, ANKLE } = RIG, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), [, , RB, REST, only] = process.argv, UPV = V(0, 1, 0), yawQ = a => Q().setFromAxisAngle(UPV, a);
export const NAMES = ['hips', 'spine', 'mid', 'chest', 'neck', 'head', ...['L', 'R'].flatMap(s => ['clav', 'arm', 'fore', 'hand', 'thigh', 'shin', 'foot', 'toe'].map(n => n + s))];
const UP = { hips: null, spine: 'hips', mid: 'spine', chest: 'mid', neck: 'chest', head: 'neck' }; for (const s of 'LR') Object.assign(UP, { ['clav' + s]: 'chest', ['arm' + s]: 'clav' + s, ['fore' + s]: 'arm' + s, ['hand' + s]: 'fore' + s, ['thigh' + s]: 'hips', ['shin' + s]: 'thigh' + s, ['foot' + s]: 'shin' + s, ['toe' + s]: 'foot' + s });
const at0 = n => BONES[B[n]].pos, wide = v => +v.toFixed(3), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/* ---------- three sources, one answer: rec.at(t) → {w: turn of each of our bones against its rest, p: the pelvis, toe, foot: places}, already in our size, facing -z ---------- */
const avatar = await readAvatar(`${RB}/glb/male-adult-06.glb`, { pictures: false }), { target } = bend(avatar), rest = {};
const OF = { hips: 'Pelvis', spine: 'Spine', mid: 'Spine1', chest: 'Spine2', neck: 'Neck', head: 'Head' }; for (const s of 'LR') Object.assign(OF, { ['clav' + s]: s + ' Clavicle', ['arm' + s]: s + ' UpperArm', ['fore' + s]: s + ' Forearm', ['hand' + s]: s + ' Hand', ['thigh' + s]: s + ' Thigh', ['shin' + s]: s + ' Calf', ['foot' + s]: s + ' Foot', ['toe' + s]: s + ' Toe0' });
avatar.bones.forEach((b, i) => { const p = V(), q = Q(); avatar.world[i].decompose(p, q, V()); rest[b] = { p: p.applyQuaternion(new THREE.Quaternion(0, 1, 0, 0)), q: q.premultiply(new THREE.Quaternion(0, 1, 0, 0)) }; });
const legK = (THIGH + SHIN) / (rest['L Thigh'].p.distanceTo(rest['L Calf'].p) + rest['L Calf'].p.distanceTo(rest['L Foot'].p));
const FING = ['L', 'R'].flatMap(s => ['thumb', 'index', 'rest', 'ring', 'pink'].flatMap((f, i) => [1, 2, 3].map(k => ({ n: f + k + s, of: `${s} Finger${i}${k > 1 ? k - 1 : ''}`, up: k > 1 ? null : 'hand' + s })))), FM = FING.map(f => rest[f.of].q.clone().invert().multiply(target(f.of).q.clone().invert()));
const fingersOf = (a, w) => { let last = null; return FING.map((f, i) => { const q = a.q(f.of).multiply(FM[i]), l = (f.up ? w[f.up] : last).clone().invert().multiply(q); last = q; return l; }); };
function rocketbox(name) {
  const c = open(`${RB}/fbx/${name}.fbx`), R = {}, M = {}; for (const n of NAMES) { R[n] = rest[OF[n]].q.clone().invert(); M[n] = target(n.startsWith('toe') ? OF['foot' + n.at(-1)] : OF[n]).q.clone().invert(); }
  const pel = rest.Pelvis.p;
  return { dur: c.dur, at(t) { const a = c.at(t), w = {}; for (const n of NAMES) w[n] = a.q(OF[n]).multiply(R[n]).multiply(M[n]); const P = (b, r) => { const v = a.p(b); return V(v.x * legK, (v.y - r.p.y) * legK, v.z * legK); }, h = P('Pelvis', rest.Pelvis); h.y += at0('hips').y;
    const o = { w, p: h, foot: [], toe: [], fin: fingersOf(a, w) }; for (const s of ['L', 'R']) { o.foot.push(P(s + ' Foot', rest[s + ' Foot'])); o.toe.push(P(s + ' Toe0', rest[s + ' Toe0'])); } return o; } };
}
/** another actor: his bones against how he stands (st), laid on our rest pose; arms from the direction in which they hang there */
function other(src, map, st, dur, place, legs) {
  const yaw = g => { const r = g(map.thighR).p.sub(g(map.thighL).p); return Math.atan2(-r.z, r.x); }, y0 = yaw(st), un = yawQ(-y0), R = {}, A = {}, low = Math.min(st(map.footL).p.y, st(map.footR).p.y);
  for (const n of NAMES) { R[n] = un.clone().multiply(st(map[n]).q).invert(); A[n] = Q(); }
  for (const s of 'LR') { const d = (a, b) => st(map[b + s]).p.sub(st(map[a + s]).p).normalize().applyQuaternion(un), mine = at0('hand' + s).clone().sub(at0('arm' + s)).normalize(); A['arm' + s].setFromUnitVectors(mine, d('arm', 'fore')); A['fore' + s].setFromUnitVectors(mine, d('fore', 'hand')); A['hand' + s].copy(A['fore' + s]); }
  const k = (THIGH + SHIN) / legs, h0 = st(map.hips).p;
  return { dur, at(t) { const g = place(t), w = {}; for (const n of NAMES) w[n] = g(map[n]).q.multiply(R[n]).multiply(A[n]); const P = (b, y) => { const v = g(b).p; return V(v.x * k, (v.y - y) * k, v.z * k); }; const h = P(map.hips, h0.y); h.y += at0('hips').y;
    return { w, p: h, foot: ['L', 'R'].map(s => P(map['foot' + s], low)), toe: ['L', 'R'].map(s => P(map['toe' + s], st(map['toe' + s]).p.y)) }; } };
}
const ACCAD = { hips: 'Hips', spine: 'ToSpine', mid: 'Spine', chest: 'Spine1', neck: 'Neck', head: 'Head' }, UAL = { hips: 'pelvis', spine: 'spine_01', mid: 'spine_02', chest: 'spine_03', neck: 'neck_01', head: 'Head' };
for (const [s, l, u] of [['L', 'Left', 'l'], ['R', 'Right', 'r']]) { Object.assign(ACCAD, { ['clav' + s]: l + 'Shoulder', ['arm' + s]: l + 'Arm', ['fore' + s]: l + 'ForeArm', ['hand' + s]: l + 'Hand', ['thigh' + s]: l + 'UpLeg', ['shin' + s]: l + 'Leg', ['foot' + s]: l + 'Foot', ['toe' + s]: l + 'ToeBase' });
  Object.assign(UAL, { ['clav' + s]: 'clavicle_' + u, ['arm' + s]: 'upperarm_' + u, ['fore' + s]: 'lowerarm_' + u, ['hand' + s]: 'hand_' + u, ['thigh' + s]: 'thigh_' + u, ['shin' + s]: 'calf_' + u, ['foot' + s]: 'foot_' + u, ['toe' + s]: 'ball_' + u }); }
const find = (d, f) => d + '/' + fs.readdirSync(d, { recursive: true }).find(x => x.endsWith(f)), len = (g, m) => g(m.thighL).p.distanceTo(g(m.shinL).p) + g(m.shinL).p.distanceTo(g(m.footL).p);
function accad(who, take) { const d = `${REST}/${who}_bvh`, s = openBVH(find(d, `${who}_A1_Stand.bvh`)), a = s.at(20), st = b => ({ p: a.p(b), q: a.q(b) }), c = openBVH(find(d, `${who}_${take}.bvh`));
  return other(null, ACCAD, st, c.dur, t => { const f = clamp(t / c.dt, 0, c.n - 1), i = Math.floor(f), u = f - i, a = c.at(i), b = c.at(i + 1); return n => ({ p: a.p(n).lerp(b.p(n), u), q: a.q(n).slerp(b.q(n), u) }); }, len(st, ACCAD)); }
const ual = {}; function quaternius(file, take) { const u = ual[file] ??= openUAL(`${REST}/${file}.glb`), st = u.pose('Idle_Loop' in u.anims ? 'Idle_Loop' : 'A_TPose', 0), a = u.anims[take]; return other(null, UAL, u.stand(), a.dur, t => u.pose(take, t), len(u.stand(), UAL)); }
export const source = s => { const [k, a, b] = s.split(':'); return k === 'rb' ? rocketbox(a) : k === 'accad' ? accad(a, b) : quaternius(a, b); };

/* ---------- a pose: hips and the turns against the parent. FK of our bones, to set the hips so that the soles are where the actor's are ---------- */
const OFF = Object.fromEntries(NAMES.map(n => [n, UP[n] ? at0(n).clone().sub(at0(UP[n])) : at0(n).clone()]));
export function fk(h, w) { const P = { hips: h.clone() }; for (const n of NAMES) if (UP[n]) P[n] = OFF[n].clone().applyQuaternion(w[UP[n]]).add(P[UP[n]]); return P; }
const locals = w => NAMES.map(n => UP[n] ? w[UP[n]].clone().invert().multiply(w[n]) : w[n].clone());
/** root: {x, z, a} the place and heading the pose is told from */
function told(r, root) { const un = yawQ(-root.a), w = {}; for (const n of NAMES) w[n] = un.clone().multiply(r.w[n]); const go = v => V(v.x - root.x, v.y, v.z - root.z).applyQuaternion(un); return { w, h: go(r.p), foot: r.foot.map(go), toe: r.toe.map(go), fin: r.fin }; }
/** the hips at the height at which the lower foot is as high as the actor's */
function level(p) { const P = fk(p.h, p.w), d = ['L', 'R'].map((s, i) => { const a = p.foot[i].y + at0('foot' + s).y - P['foot' + s].y, b = p.toe[i].y + at0('toe' + s).y - P['toe' + s].y; return [Math.min(p.foot[i].y, p.toe[i].y + .02), (a + b) / 2]; }), k = clamp(.5 + (d[1][0] - d[0][0]) / .08, 0, 1); return d[0][1] * k + d[1][1] * (1 - k); }
const gauss = (a, s, end = 'hold') => { const r = Math.ceil(3 * s), n = a.length, get = i => i < 0 ? end === 'loop' ? a[(i + n) % n] : end === 'go' || end === 'in' ? 2 * a[0] - a[Math.min(n - 1, -i)] : a[0] : i >= n ? end === 'loop' ? a[i % n] : end === 'go' || end === 'out' ? 2 * a[n - 1] - a[Math.max(0, 2 * n - 2 - i)] : a[n - 1] : a[i]; return a.map((_, i) => { let v = 0, w = 0; for (let j = -r; j <= r; j++) { const g = Math.exp(-j * j / 2 / s / s); v += g * get(i + j); w += g; } return v / w; }); };

const clips = [], data = [], hands = [], moves = {}, put = v => data.push(clamp(Math.round(v), -32767, 32767));
function write(head, poses, bits) { let last = null; const at = hands.length / 120, pick = poses.filter((_, i) => i % 4 === 0 || !head.loop && i === poses.length - 1); clips.push({ ...head, n: poses.length, hand: at });
  for (const p of pick) { const P = p.fin ? null : fk(p.h, p.w), l = p.fin || FING.map((f, i) => Q().slerp(STANDS.pose.fin[i], ease((P['hand' + (i < 15 ? 'L' : 'R')].y - .1) / .2))); /* another actor's hands were not recorded: open on the ground, loose above it */ for (const q of l) { const s = q.w < 0 ? -32767 : 32767; hands.push(q.x * s, q.y * s, q.z * s, q.w * s); } }
  poses.forEach((p, i) => { put(p.h.x * 8000); put(p.h.y * 8000); put(p.h.z * 8000); const l = locals(p.w); l.forEach((q, j) => { if (last ? last[j].dot(q) < 0 : q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); put(q.x * 32767); put(q.y * 32767); put(q.z * 32767); put(q.w * 32767); }); last = l; put(bits[i]); }); }
/** which feet stand: their ball hardly moves over the ground */
const standing = (c, t, most = .4) => { const e = .02, a = c.at(Math.max(0, t - e)), x = a.toe.map(v => v.clone()), b = c.at(Math.min(c.dur, t + e)), dt = Math.min(c.dur, t + e) - Math.max(0, t - e); let m = 0; for (const i of [0, 1]) if (Math.hypot(x[i].x - b.toe[i].x, x[i].z - b.toe[i].z) / dt < most && b.toe[i].y < .05) m |= 1 << i; return m; };

/* ---------- walking and running: one cycle, 32 frames, phase 0 = the left foot comes down, 1/2 the right one ---------- */
const LOOPS = [['walk0', 'm_walk_slow_02'], ['walk1', 'm_walk_neutral'], ['walk2', 'm_walk_fast_02'], ['run0', 'm_run_slow_01'], ['run1', 'm_run_neutral'], ['run2', 'm_run_fast_01']], N = 32, cycle = [];
for (const [name, file] of LOOPS) {
  const c = source('rb:' + file), D = c.dur, a = c.at(0).p.z, go = a - c.at(D - 1e-4).p.z, K = 240, on = [[], []];
  const wrap = t => { const n = Math.floor(t / D), r = c.at(t - n * D), z = -go * n; for (const v of [r.p, ...r.foot, ...r.toe]) v.z += z; return r; }, slow = name[0] === 'r' ? 1.4 : .5;
  for (let i = 0; i < K; i++) { const t = D + D * i / K, e = .012, x = wrap(t - e).toe.map(v => v.clone()), y = wrap(t + e).toe; for (const f of [0, 1]) on[f].push(Math.hypot(x[f].x - y[f].x, x[f].z - y[f].z) / (2 * e) < slow && y[f].y < .06 ? 1 : 0); }
  const st = on.map(v => { for (let i = 0; i < K; i++) { let g = 0; while (g < 20 && !v[(i + g) % K]) g++; if (g && g < 20 && v[(i + K - 1) % K]) for (let q = 0; q < g; q++) v[(i + q) % K] = 1; } let best = [0, 0]; for (let i = 0; i < K; i++) if (v[i] && !v[(i + K - 1) % K]) { let n = 0; while (n < K && v[(i + n) % K]) n++; if (n > best[1]) best = [i, n]; } return best.map(q => q / K); });
  const l0 = st[0][0], r0 = ((st[1][0] - l0) % 1 + 1) % 1, warp = ph => (l0 + (ph < .5 ? ph / .5 * r0 : r0 + (ph - .5) / .5 * (1 - r0))) * D, un = x => { x = ((x % 1) + 1) % 1; return x < r0 ? x / r0 * .5 : .5 + (x - r0) / (1 - r0) * .5; }, off = [un(st[0][0] + st[0][1] - l0), un(st[1][0] + st[1][1] - l0)];
  const poses = [], x0 = gauss(Array.from({ length: K }, (_, i) => wrap(D + D * i / K).p.x), 40, 'loop').reduce((p, q) => p + q, 0) / K; let zm = 0; for (let i = 0; i < N; i++) { const t = warp(i / N) + D; zm += (wrap(t).p.z + go * t / D) / N; }
  for (let i = 0; i < N; i++) { const t = warp(i / N) + D; poses.push(told(wrap(t), { x: x0, z: zm - go * t / D, a: 0 })); }
  const y = gauss(poses.map(level), 1, 'loop'); poses.forEach((p, i) => { p.h.y += y[i]; }); const bits = poses.map((_, i) => { const f = i / N; return (f < off[0] ? 1 : 0) | ((f - .5 + 1) % 1 < (off[1] - .5 + 1) % 1 ? 2 : 0); });
  write({ name, fps: 0, loop: 1, v: wide(go / D), T: wide(D), off: off.map(wide) }, poses, bits); moves[name] = { v: wide(go / D), T: wide(D) }; cycle.push([name, poses]); console.log(name, file, (go / D).toFixed(2) + ' m/s', D.toFixed(2) + ' s', 'feet up at', off.map(v => v.toFixed(2)).join(' '), 'hips', Math.min(...poses.map(p => p.h.y)).toFixed(3), Math.max(...poses.map(p => p.h.y)).toFixed(3), 'lift', Math.max(...y.map(Math.abs)).toFixed(3));
}
/** the phase of a cycle a pose is nearest to: the legs decide */
const LEGS = ['thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR', 'armL', 'armR'], phase = (p, name) => { const a = cycle.find(c => c[0] === name)[1]; let best = [0, 1e9]; a.forEach((c, i) => { let e = 0; for (const n of LEGS) e += (n[0] === 'a' ? .25 : 1) * p.w[n].angleTo(c.w[n]) ** 2; if (e < best[1]) best = [i / N, e]; }); return [best[0], Math.sqrt(best[1])]; };

/* ---------- starts, stops and turns: the way of the body (turn, ahead, aside) is taken out and goes to src/body-moves.js ---------- */
const MOVES = [['start', 'm_walk_start', 0, 's', 'walk1'], ['stop', 'm_walk_stop', 0, 'walk1', 's'], ['runStart', 'm_run_start', 0, 's', 'run1'], ['runStop', 'm_run_stop', 0, 'run1', 's'], ...[60, 120, 180].flatMap(a => [['L' + a, 'm_turn_left_' + a + '_to_walk', a, 's', 'walk1'], ['R' + a, 'm_turn_right_' + a + '_to_walk', -a, 's', 'walk1']]), ...[90, 180].flatMap(a => [['spotL' + a, 'm_turn_left_' + a, a, 's', 's'], ['spotR' + a, 'm_turn_right_' + a, -a, 's', 's']])];
const hipYaw = r => { const x = V(1, 0, 0).applyQuaternion(r.w.hips), y = V(1, 0, 0).applyQuaternion(r.w.chest); return Math.atan2(-(x.z + y.z), x.x + y.x); };
for (const [name, file, deg, from, to] of MOVES) {
  const c = source('rb:' + file), n = Math.round(c.dur * 30) + 1, T = c.dur, t = i => T * i / (n - 1), R = Array.from({ length: n }, (_, i) => c.at(t(i))), end = (from === 's' ? 0 : 1) + (to === 's' ? 0 : 2), way = ['hold', 'in', 'out', 'go'][end]; let was = null;
  let a = R.map(r => { let y = hipYaw(r); if (was !== null) y = was + Math.atan2(Math.sin(y - was), Math.cos(y - was)); return was = y; }); const Y = deg * Math.PI / 180;
  if (deg) { const g = Math.sign(deg), e = a[n - 1] - Y; let u = a.map((v, i) => clamp(g * (v - a[0] * (1 - i / (n - 1)) - e * ease((i / (n - 1) - .5) / .5)), 0, Math.abs(Y))), up = u.slice(), dn = u.slice(); for (let i = 1; i < n; i++) up[i] = Math.max(up[i - 1], up[i]); for (let i = n - 2; i >= 0; i--) dn[i] = Math.min(dn[i + 1], dn[i]); u = gauss(up.map((v, i) => (v + dn[i]) / 2), 2); const p = u[0], q = u[n - 1]; a = u.map(v => g * (v - p) / (q - p) * Math.abs(Y)); } else a = a.map(() => 0);
  const off0 = from === 's' ? [0, 0] : [0, 0], X = gauss(R.map(r => r.p.x), 2.5, way), Z = gauss(R.map(r => r.p.z), 2.5, way), f = [0], s = [0]; for (let i = 1; i < n; i++) { const b = (a[i] + a[i - 1]) / 2, dx = X[i] - X[i - 1], dz = Z[i] - Z[i - 1]; s.push(s[i - 1] + dx * Math.cos(b) - dz * Math.sin(b)); f.push(f[i - 1] - dx * Math.sin(b) - dz * Math.cos(b)); }
  const poses = R.map((r, i) => told(r, { x: X[i], z: Z[i], a: a[i] })), y = gauss(poses.map(level), 1.2); poses.forEach((p, i) => { p.h.y += y[i]; }); const bits = R.map((_, i) => standing(c, t(i), name.startsWith('run') ? .9 : .35)), m = { T: wide(T), y: a.map(wide), f: f.map(wide), s: s.map(wide) };
  if (to !== 's') { const [p, e] = phase(poses[n - 1], to); m.out = wide(p); m.miss = wide(e); } if (end) m.ph = poses.map(p => wide(phase(p, from !== 's' ? from : to)[0]));
  write({ name, fps: 30, T: wide(T) }, poses, bits); moves[name] = m; console.log(name, T.toFixed(2) + ' s', 'ahead', f[n - 1].toFixed(2), 'aside', s[n - 1].toFixed(2), 'end speed', ((f[n - 1] - f[n - 4]) * 10).toFixed(2), m.out !== undefined ? 'out ' + m.out + ' miss ' + m.miss : '', bits.join(''));
}

/* ---------- waiting: every one begins and ends in the same stance ---------- */
const STANDS = [['idle', 'rb:m_idle_neutral_01', 0, 99], ['look', 'rb:m_idle_look_around_01', 0, 99], ['shift', 'rb:m_gestic_listen_relaxed_01', 3.5, 15.5], ['look2', 'rb:m_idle_look_around_02', 0, 99]];
for (const [name, from, t0, t1] of STANDS) {
  const c = source(from), fps = 15, T = Math.min(c.dur, t1) - t0, n = Math.round(T * fps) + 1, m = Math.round(fps * .6), R = Array.from({ length: n }, (_, i) => c.at(t0 + T * i / (n - 1))), x = R.reduce((a, r) => a + r.p.x / n, 0), z = R.reduce((a, r) => a + r.p.z / n, 0), poses = R.map(r => told(r, { x, z, a: 0 })), ys = gauss(poses.map(level), 2); poses.forEach((p, i) => { p.h.y += ys[i]; });
  for (let i = 0; i < m; i++) { const k = ease((i + 1) / m), p = poses[n - m + i], q = poses[0]; p.h.lerp(q.h, k); for (const b of NAMES) p.w[b].slerp(q.w[b], k); p.fin.forEach((f, j) => f.slerp(q.fin[j], k)); }
  write({ name, fps, T: wide(T) }, poses, R.map(() => 3)); if (name === 'idle') STANDS.pose = poses[0]; console.log(name, T.toFixed(1) + ' s');
}

/* ---------- getting up: pieces of recordings, each laid on where the one before has ended; what is left between them dies away. The last piece is how he stands and waits ---------- */
/** [recording, from, to (seconds), speed] */
const RISE = { upBelly: [['accad:Male1:A10_LieToCrouch', 2.6, 4.45, 1.3], ['rb:m_crouch_out', 1.15, 2.75, 1.3]], upBelly2: [['accad:Male2:A10_LieToCrouch', 1.0, 3.05, 1.3], ['rb:m_crouch_out', 1.55, 2.75, 1.25]], upBack: [['ual:UAL2:LayToIdle', 0, 1.33, .72]] };
const low = p => { const P = fk(p.h, p.w), tip = s => .02 - P['toe' + s].y - V(0, 0, -.085).applyQuaternion(p.w['toe' + s]).y; return Math.max(tip('L'), tip('R'), ...[['hips', .1], ['chest', .11], ['neck', .06], ['head', .06], ...['L', 'R'].flatMap(s => [['fore' + s, .045], ['hand' + s, .035], ['shin' + s, .055], ['foot' + s, .05], ['toe' + s, .017], ['arm' + s, .05]])].map(([b, r]) => r - P[b].y)); };
const half = q => { const w = q.w < 0 ? -1 : 1; return V(q.x * w, q.y * w, q.z * w).multiplyScalar(2); }, back = v => { const x = v.clone().multiplyScalar(.5), l = x.lengthSq(); return new THREE.Quaternion(x.x, x.y, x.z, Math.sqrt(Math.max(0, 1 - l))); };
for (const name in RISE) {
  const F = []; let left = null; const FPS = 30, spring = (o, dt) => { const y = 1.386 / o.half, e = Math.exp(-y * dt); o.x.forEach((x, i) => { const v = o.v[i], j = v.clone().addScaledVector(x, y); x.addScaledVector(j, dt).multiplyScalar(e); v.addScaledVector(j, -y * dt).multiplyScalar(e); }); };
  for (const [k, [from, t0, t1, rate]] of [...RISE[name], ['stand', 0, .7, 1]].entries()) {
    const c = from === 'stand' ? { dur: 9, at: () => ({ w: Object.fromEntries(NAMES.map(n => [n, STANDS.pose.w[n].clone()])), p: STANDS.pose.h.clone() }) } : source(from), n = Math.round((t1 - t0) / rate * FPS) + 1, last = F.at(-1), first = c.at(t0); let mv = { q: Q(), x: 0, z: 0, p: V() };
    if (last) { const q = yawQ(hipYaw(last) - hipYaw(first)); mv = { q, from: first.p.clone(), to: last.h.clone() }; }
    for (let i = 0; i < n; i++) { const r = c.at(t0 + i * rate / FPS), w = {}; for (const b of NAMES) w[b] = mv.q.clone().multiply(r.w[b]); const h = r.p.clone(); if (last) { h.x -= mv.from.x; h.z -= mv.from.z; h.applyQuaternion(mv.q); h.x += mv.to.x; h.z += mv.to.z; } const p = { w, h };
      p.h.y += from === 'stand' ? 0 : low(p); const l = locals(w);
      if (last && i === 0) { const l1 = locals(last.w), l2 = locals(F.at(-2).w); left = { half: k === RISE[name].length ? .16 : .13, x: l.map((q, j) => half(l1[j].clone().multiply(q.clone().invert()))).concat(last.h.clone().sub(p.h)), v: l.map((q, j) => half(l1[j].clone().multiply(l2[j].clone().invert())).multiplyScalar(FPS * .6)).concat(last.h.clone().sub(F.at(-2).h).multiplyScalar(FPS * .6)) }; continue; }
      if (left) { spring(left, 1 / FPS); l.forEach((q, j) => q.premultiply(back(left.x[j]))); p.h.add(left.x.at(-1)); NAMES.forEach((b, j) => { w[b] = UP[b] ? w[UP[b]].clone().multiply(l[j]) : l[j]; }); }
      F.push(p); } }
  const end = F.at(-1), a = hipYaw(end) - hipYaw({ w: STANDS.pose.w }), o = STANDS.pose.h.clone().applyQuaternion(yawQ(a)), root = { x: end.h.x - o.x, z: end.h.z - o.z, a }, un = yawQ(-a), poses = F.map(p => { const w = {}; for (const b of NAMES) w[b] = un.clone().multiply(p.w[b]); return { w, h: V(p.h.x - root.x, p.h.y, p.h.z - root.z).applyQuaternion(un) }; });
  // nothing under the ground, and no floating while he lies: the lowest point tells the height, until he stands
  const y = gauss(poses.map(low), 2); poses.forEach((p, i) => { p.h.y += Math.max(y[i], 0) * (1 - ease((i - poses.length + 20) / 12)); });
  const feet = poses.map(p => { const P = fk(p.h, p.w); return [P.toeL, P.toeR]; }), bits = poses.map((_, i) => { let m = 0; const a = feet[Math.max(0, i - 1)], b = feet[Math.min(poses.length - 1, i + 1)]; for (const f of [0, 1]) if (Math.hypot(a[f].x - b[f].x, a[f].z - b[f].z) * 15 < .3 && feet[i][f].y < .06) m |= 1 << f; return m; });
  write({ name, fps: FPS, T: wide((poses.length - 1) / FPS) }, poses, bits); console.log(name, ((poses.length - 1) / FPS).toFixed(2) + ' s', 'starts at', poses[0].h.toArray().map(v => v.toFixed(2)).join(' '), 'heading', hipYaw(poses[0]).toFixed(2));
}
/* ---------- the poses a falling man goes for, one frame each ---------- */
const POSES = [['dive', 'ual:UAL1:Roll', 4 / 30], ['plank', 'accad:Male1:A8_CrouchToLie', 108 / 30], ['tuck', 'ual:UAL1:Roll', 18 / 30], ['back', 'ual:UAL2:Hit_Knockback', 6 / 30], ['supine', 'ual:UAL2:Hit_Knockback', 21 / 30], ['prone', 'accad:Male1:A8_CrouchToLie', 6.4], ['flat', 'ual:UAL1:Death01', 2.3]];
write({ name: 'fall', fps: 1, poses: POSES.map(p => p[0]) }, POSES.map(([, from, t]) => { const r = source(from).at(t); return { w: r.w, h: r.p }; }), POSES.map(() => 0));

let head = JSON.stringify({ bones: NAMES, clips }); while ((head.length + 4) % 2) head += ' '; const u = Buffer.alloc(4); u.writeUInt32LE(head.length); const out = Buffer.concat([u, Buffer.from(head), Buffer.from(Int16Array.from([...data, ...hands].map(v => Math.round(v))).buffer)]);
fs.writeFileSync(process.env.OUT || new URL('../../public/anim/body.bin', import.meta.url), out); console.log('body.bin', (out.length / 1024).toFixed(0) + ' KB', clips.length, 'clips');
if (!process.env.OUT) fs.writeFileSync(new URL('../../src/body-moves.js', import.meta.url), '// Made by tools/people/moves.mjs: how walking, a start, a stop or a turn carries the rider, from the recordings of the same name in public/anim/body.bin.\n// loops: v metres a second, T seconds of one cycle · the others at 30 frames a second: y turned (radians, left +), f metres ahead, s metres to the right; out: phase of the walk the end joins, ph: phase of the walk each frame is nearest to (0 = left foot down)\nexport const MOVES = ' + JSON.stringify(moves).replace(/"(\w+)":/g, '$1:').replace(/,(\w+):\{/g, ',\n $1:{') + ';\n');
process.exit(0);
