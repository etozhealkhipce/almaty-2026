// A thrown body for Rapier: fourteen solids that turn exactly as fourteen bones of the rider (src/hero.js, BONES), so that what the engine does is put on him without solving anything:
// no limb can stretch, twist about itself or bend the wrong way in the picture. Its joints have the limits of a man, told in the bone's own frame (X = bending, Y = about the bone, Z = sideways),
// its muscles pull towards what src/brace.js wants: poses of recorded falls, the hands to where the ground comes; strong in flight, weaker with every blow, gone when he lies.
import { createBrace, limbQuat, fold } from './brace.js';
const V = (x = 0, y = 0, z = 0) => ({ x, y, z }), I = () => ({ x: 0, y: 0, z: 0, w: 1 }), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), C30 = Math.cos(Math.PI / 12), S30 = Math.sin(Math.PI / 12);
export const qmul = (a, b, o = I()) => { const x = a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, y = a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x, z = a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w, w = a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z; o.x = x; o.y = y; o.z = z; o.w = w; return o; };
export const conj = (q, o = I()) => { o.x = -q.x; o.y = -q.y; o.z = -q.z; o.w = q.w; return o; };
export const rot = (q, v, o = V()) => { const tx = 2 * (q.y * v.z - q.z * v.y), ty = 2 * (q.z * v.x - q.x * v.z), tz = 2 * (q.x * v.y - q.y * v.x), x = v.x + q.w * tx + q.y * tz - q.z * ty, y = v.y + q.w * ty + q.z * tx - q.x * tz, z = v.z + q.w * tz + q.x * ty - q.y * tx; o.x = x; o.y = y; o.z = z; return o; };
const slerp = (a, b, t, o) => { const s = a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w < 0 ? -1 : 1; o.x = a.x + (b.x * s - a.x) * t; o.y = a.y + (b.y * s - a.y) * t; o.z = a.z + (b.z * s - a.z) * t; o.w = a.w + (b.w * s - a.w) * t; const l = Math.hypot(o.x, o.y, o.z, o.w) || 1; o.x /= l; o.y /= l; o.z /= l; o.w /= l; return o; };
/** where the bones begin when he stands straight: the numbers of BONES in hero.js */
export const REST = { hips: [0, .96, .005], spine: [0, 1.05, .012], mid: [0, 1.17, .014], chest: [0, 1.30, .012], neck: [0, 1.47, .016], head: [0, 1.553, .006] };
for (const [n, s] of [['L', -1], ['R', 1]]) Object.assign(REST, { ['arm' + n]: [s * .185, 1.425, .012], ['fore' + n]: [s * .33, 1.17385, .012], ['hand' + n]: [s * .461, .94696, .012], ['thigh' + n]: [s * .092, .95, .005], ['shin' + n]: [s * .104, .518, 0], ['foot' + n]: [s * .112, .09, .012], ['toe' + n]: [s * .112, .017, -.126] });
/** solid → [the bone it turns with, the solid it hangs on, place of the joint, mass, centre of mass, shapes: [from, to, radius] or [centre, radius], strongest pull of the muscle N·m] */
const at = n => V(...REST[n]), P3 = (x, y, z) => V(x, y, z);
export const PARTS = { hips: { bone: 'hips', m: 12, c: P3(0, .945, .012), s: [[P3(-.075, .935, .012), P3(.075, .935, .012), .114]] }, belly: { bone: 'mid', on: 'hips', j: P3(0, 1.055, .012), m: 11, c: P3(0, 1.15, .008), s: [[P3(-.045, 1.14, .008), P3(.045, 1.14, .008), .118]], pull: 230 },
  chest: { bone: 'chest', on: 'belly', j: P3(0, 1.25, .012), m: 17, c: P3(0, 1.36, .008), s: [[P3(-.085, 1.36, .008), P3(.085, 1.36, .008), .12]], pull: 230 }, head: { bone: 'head', on: 'chest', j: P3(0, 1.48, .016), m: 5.4, c: P3(0, 1.65, .004), s: [[P3(0, 1.675, .012), .13], [P3(0, 1.60, -.02), .075]], pull: 55 } };
for (const n of ['L', 'R']) { const x = n === 'L' ? -1 : 1, lerp = (a, b, t) => V(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t), a = at('arm' + n), e = at('fore' + n), h = at('hand' + n), t = at('thigh' + n), k = at('shin' + n), f = at('foot' + n);
  Object.assign(PARTS, { ['arm' + n]: { bone: 'arm' + n, on: 'chest', j: a, m: 2.1, c: lerp(a, e, .46), s: [[lerp(a, e, .12), lerp(a, e, .95), .047]], pull: 85, arm: x }, ['fore' + n]: { bone: 'fore' + n, on: 'arm' + n, j: e, m: 1.7, c: lerp(e, h, .6), s: [[lerp(e, h, .1), lerp(e, h, 1.5), .038]], pull: 60, arm: x },
    ['thigh' + n]: { bone: 'thigh' + n, on: 'hips', j: t, m: 9.6, c: lerp(t, k, .43), s: [[lerp(t, k, .16), lerp(t, k, .93), .072]], pull: 210 }, ['shin' + n]: { bone: 'shin' + n, on: 'thigh' + n, j: k, m: 3.6, c: lerp(k, f, .42), s: [[lerp(k, f, .06), lerp(k, f, .94), .052]], pull: 150 },
    ['foot' + n]: { bone: 'foot' + n, on: 'shin' + n, j: f, m: 1.2, c: P3(x * .112, .05, -.05), s: [[P3(x * .112, .044, .045), P3(x * .112, .036, -.155), .036]], pull: 45 } }); }
export const NAMES = Object.keys(PARTS);
/* limits, rad: about X (bending; + = the far end goes forward), about the bone, sideways (+ = to his left); hinges: about X only. A joint is told from the middle of its range, there the engine is exact */
const wide = (x, y, z) => ({ x, y, z }), LIMIT = { belly: wide([-.75, .4], [-.3, .3], [-.35, .35]), chest: wide([-.6, .35], [-.45, .45], [-.32, .32]), head: wide([-.85, .75], [-1.1, 1.1], [-.6, .6]), armL: wide([-.9, 2.6], [-1.1, 1.1], [-1.5, .7]), armR: wide([-.9, 2.6], [-1.1, 1.1], [-.7, 1.5]), thighL: wide([-.45, 1.95], [-.55, .55], [-.75, .4]), thighR: wide([-.45, 1.95], [-.55, .55], [-.4, .75]) };
const HINGE = { fore: [.03, 2.45], shin: [-2.4, -.03], foot: [-.75, .4] };
const IDLE_ = { x: 0, y: 0, z: 0, w: 1 }, HIPS_ = { x: Math.sin(.3), y: 0, z: 0, w: Math.cos(.3) }, KNEES_ = { x: -Math.sin(.55), y: 0, z: 0, w: Math.cos(.55) };
const TILT = { '-1': { x: 0, y: 0, z: -S30, w: C30 }, 1: { x: 0, y: 0, z: S30, w: C30 } };       // the arms hang 30° out at rest: their own frame
const TRUNK = 1024, ARML = 2048, ARMR = 4096, LEGL = 8192, LEGR = 16384;                      // collision groups inside one body: arms against trunk and legs, leg against leg
const kindOf = n => (/L$/.test(n) ? (/arm|fore/.test(n) ? ARML : LEGL) : /R$/.test(n) ? (/arm|fore/.test(n) ? ARMR : LEGR) : TRUNK), meets = n => (n.startsWith('fore') ? TRUNK | (kindOf(n) === ARML ? ARMR : ARML) | LEGL | LEGR : n.startsWith('arm') ? 0 : kindOf(n) === LEGL ? LEGR | ARML | ARMR : kindOf(n) === LEGR ? LEGL | ARML | ARMR : ARML | ARMR);

/** a recorded pose for these joints: an elbow or a knee only bends, so what is left of its turn (which way it bends) is given to the upper arm or the thigh, and the foot is told from the new shin */
export function fit(pose) {
  const o = { ...pose }, a = I(), b = I(); for (const s of ['L', 'R']) for (const [u, l, sign] of [['arm' + s, 'fore' + s, 1], ['thigh' + s, 'shin' + s, -1]]) {
    if (!pose[u] || !pose[l]) continue; const A = PARTS[l].arm ? TILT[PARTS[l].arm] : I(), q = qmul(qmul(conj(A, a), pose[l], b), A, I()), w = q.w < 0 ? -sign : sign, x = q.x * w, z = q.z * w, bend = 2 * Math.asin(Math.min(1, Math.hypot(q.x, q.z))), k = clamp((bend - .12) / .3, 0, 1), phi = clamp(Math.atan2(-z, x), -1.6, 1.6) * k;
    const Y = { x: 0, y: Math.sin(phi / 2), z: 0, w: Math.cos(phi / 2) }, X = { x: sign * Math.sin(bend / 2), y: 0, z: 0, w: Math.cos(bend / 2) }; o[u] = qmul(pose[u], qmul(qmul(A, Y), conj(A, a), I()), I()); o[l] = qmul(qmul(A, X), conj(A, a), I()); if (sign < 0 && pose['foot' + s]) o['foot' + s] = qmul(conj(Y), pose['foot' + s], I());
  } return o; }

/**
 * bones: {name: {x, y, z, w}} how the bones of PARTS are turned, world; hips: {x, y, z}; vel, spin: {x, y, z}; poses: {name: {solid: turn against the solid it hangs on}} from recorded falls, or null
 * slot: its bit, mask: what it meets. → {list: solids, joints, brace(h, points, ground) …}
 */
export function buildDoll({ R, world, bones, hips, vel, spin, bit, mask, poses, record, limp }) {
  const list = [], by = {}, joints = [], W = {}, X = {}, off = n => { const p = PARTS[n], a = p.on ? p.j : at('hips'); return V(p.c.x - a.x, p.c.y - a.y, p.c.z - a.z); };
  for (const n of NAMES) W[n] = { ...(bones[PARTS[n].bone] || I()) };
  // from the hips outwards, joint on joint: whatever the picture was, the body begins whole
  X.hips = V(hips.x, hips.y, hips.z); { const o = rot(W.hips, off('hips')); X.hips = V(hips.x + o.x, hips.y + o.y, hips.z + o.z); }
  for (const n of NAMES) { const p = PARTS[n]; if (!p.on) continue; const u = PARTS[p.on], a = rot(W[p.on], V(p.j.x - u.c.x, p.j.y - u.c.y, p.j.z - u.c.z)), b = rot(W[n], off(n)), c = X[p.on]; X[n] = V(c.x + a.x + b.x, c.y + a.y + b.y, c.z + a.z + b.z); }
  const place = dy => { for (const n of NAMES) X[n].y += dy; };
  const spawn = () => { for (const n of NAMES) {
    const p = PARTS[n], r = V(X[n].x - X.hips.x, X[n].y - X.hips.y, X[n].z - X.hips.z), s0 = p.s[0], long = s0.length === 3 ? Math.hypot(s0[1].x - s0[0].x, s0[1].y - s0[0].y, s0[1].z - s0[0].z) + 1.2 * s0[2] : 2 * s0[1], rad = s0.at(-1), side = p.m * (long * long / 12 + rad * rad / 4), own = Math.max(p.m * rad * rad / 2, side * .3);  // a thin limb would spin about itself: some more inertia there
    const body = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(X[n].x, X[n].y, X[n].z).setRotation(W[n]).setLinvel(vel.x + spin.y * r.z - spin.z * r.y, vel.y + spin.z * r.x - spin.x * r.z, vel.z + spin.x * r.y - spin.y * r.x).setAngvel(spin).setLinearDamping(.02).setAngularDamping(.6).setCcdEnabled(true).setAdditionalSolverIterations(14).setCanSleep(true)
      .setAdditionalMassProperties(p.m, V(), !p.on || p.on === 'hips' && n === 'belly' || n === 'chest' ? V(Math.max(side, own), Math.max(own, side * .8), Math.max(side, own)) : n.startsWith('foot') ? V(side, side, Math.max(own, side * .6)) : V(side, own, side), p.arm ? TILT[p.arm] : I()));
    let col = null; for (const s of p.s) { let d; if (s.length === 2) d = R.ColliderDesc.ball(s[1]).setTranslation(s[0].x - p.c.x, s[0].y - p.c.y, s[0].z - p.c.z); else { const [a, b, q] = s, L = V(b.x - a.x, b.y - a.y, b.z - a.z), l = Math.hypot(L.x, L.y, L.z), w = 1 + L.y / l, k = 1 / Math.hypot(L.z / l, L.x / l, w || 1e-6); d = R.ColliderDesc.capsule(Math.max(.005, l / 2), q).setTranslation((a.x + b.x) / 2 - p.c.x, (a.y + b.y) / 2 - p.c.y, (a.z + b.z) / 2 - p.c.z).setRotation(w < 1e-5 ? { x: 1, y: 0, z: 0, w: 0 } : { x: L.z / l * k, y: 0, z: -L.x / l * k, w: w * k }); }
      const c = world.createCollider(d.setDensity(0).setCollisionGroups(((bit | kindOf(n)) << 16 | mask & ~0x7c00 | meets(n)) >>> 0).setFriction(n.startsWith('foot') ? .8 : n === 'head' ? .45 : .62).setRestitution(.02).setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(700), body); col ??= c; list.cols.push(c); }
    const q = record(body, col, rad); q.name = n; q.half = long / 2; by[n] = q; list.push(q); } };
  list.cols = [];
  const AX = [R.JointAxis.AngX, R.JointAxis.AngY, R.JointAxis.AngZ];
  const link = () => { for (const n of NAMES) { const p = PARTS[n]; if (!p.on) continue; const u = PARTS[p.on], a = V(p.j.x - u.c.x, p.j.y - u.c.y, p.j.z - u.c.z), b = V(p.j.x - p.c.x, p.j.y - p.c.y, p.j.z - p.c.z), A = p.arm ? TILT[p.arm] : I(), h = HINGE[n.slice(0, -1)], lim = LIMIT[n] || wide(h, [0, 0], [0, 0]);
    // the middle of the range; frames: joint on the upper solid = A · middle, on the lower one = A
    const mid = [lim.x, lim.y, lim.z].map(l => (l[0] + l[1]) / 2), c = mid.map(v => Math.cos(v / 2)), s = mid.map(v => Math.sin(v / 2)), ref = qmul({ x: 0, y: 0, z: s[2], w: c[2] }, { x: s[0], y: 0, z: 0, w: c[0] }), j = world.createImpulseJoint(h ? R.JointData.revolute(a, b, V(1, 0, 0)) : R.JointData.spherical(a, b), by[p.on].body, by[n].body, true); j.setContactsEnabled(false);
    j.setLocalFrame1(a, qmul(A, ref)); j.setLocalFrame2(b, A); const rs = j.rawSet, J = { n, j, hinge: !!h, lim: [lim.x, lim.y, lim.z].map((l, i) => [l[0] - mid[i], l[1] - mid[i]]), un: conj(qmul(A, ref)), A, on: p.on, pull: p.pull };
    for (let i = 0; i < (h ? 1 : 3); i++) { rs.jointSetLimits(j.handle, AX[i], J.lim[i][0], J.lim[i][1]); rs.jointConfigureMotorModel(j.handle, AX[i], R.MotorModel.AccelerationBased); rs.jointSetMotorMaxForce(j.handle, AX[i], p.pull); rs.jointConfigureMotorVelocity(j.handle, AX[i], 0, 3); }
    joints.push(J); by['j:' + n] = J; } };

  /* ---------- the muscles ---------- */
  const t1 = I(), t2 = I(), t3 = I(), now = {}; for (const n of NAMES) now[n] = I();                // where each joint is being pulled to: turn against the solid it hangs on
  /** joint J pulls towards the turn q as an engine of frequency w (1/s) and strength k 0…1; a little damping always stays */
  function drive(J, q, k, w) { qmul(J.un, q, t1); qmul(t1, J.A, t1); const rs = J.j.rawSet, s = t1.w < 0 ? -2 : 2, stiff = w * w * k, damp = .7 + 1.9 * w * Math.sqrt(k) * clamp(.25 + k * 3, 0, 1); for (let i = 0; i < (J.hinge ? 1 : 3); i++) { const a = s * Math.asin(clamp(i === 0 ? t1.x : i === 1 ? t1.y : t1.z, -1, 1)); rs.jointConfigureMotorPosition(J.j.handle, AX[i], clamp(a, J.lim[i][0], J.lim[i][1]), stiff, damp); } }
  const brain = limp ? null : createBrace(), E = [0, 0, 0, 1], own = { __proto__: null };
  const toQ = (a, o = t2) => { o.x = a[0]; o.y = a[1]; o.z = a[2]; o.w = a[3]; return o; }, turned = (x, y, z, o) => { const l = 1 / Math.hypot(1, x / 2, y / 2, z / 2); o.x = x / 2 * l; o.y = y / 2 * l; o.z = z / 2 * l; o.w = l; return o; };
  /** what the joint n should be: from a recorded pose when there is one, else from the directions of brace.js */
  function aim(T, n, hands) {
    const p = poses && T.pose && poses[T.pose], arm = /^(arm|fore)/.test(n); if (p && !(arm && hands)) return p[n];
    const s = n.at(-1), x = s === 'L' ? -1 : 1; switch (n.replace(/[LR]$/, '')) { case 'belly': return turned(-T.bend * .55, T.twist * .5, T.tilt * .5, t2); case 'chest': return turned(-T.bend * .45, T.twist * .5, T.tilt * .5, t2); case 'head': return turned(-T.nod, T.look, 0, t2);
      case 'arm': return qmul(toQ(limbQuat(T['u' + s], T['f' + s], 1, E)), conj(TILT[x], t3), t2); case 'fore': { const a = clamp(fold(T['u' + s], T['f' + s]), .1, 2.3) / 2; t3.x = Math.sin(a); t3.y = t3.z = 0; t3.w = Math.cos(a); return qmul(qmul(TILT[x], t3, t2), conj(TILT[x], t1), t2); }
      case 'thigh': return toQ(limbQuat(T['t' + s], T['s' + s], -1, E)); case 'shin': { const a = -clamp(fold(T['t' + s], T['s' + s]), .05, 2.3) / 2; t2.x = Math.sin(a); t2.y = t2.z = 0; t2.w = Math.cos(a); return t2; } default: return turned(-.35, 0, 0, t2); } }
  const doll = { list, by, joints, brain, X, W, place, build() { spawn(); link(); },
    /** goal: {solid: turn} he brings himself into before he gets up, or null; hurt 0…1: how little strength the blows have left him */
    goal: null, goalT: 0, far: 0, hurt: 0,
    /** how far he is from that pose, rad, the mean of the big joints */
    miss() { let m = 0, n = 0; for (const J of joints) { if (!doll.goal?.[J.n] || /^(foot|head)/.test(J.n)) continue; qmul(conj(by[J.on].quat, t1), by[J.n].quat, t2); const g = doll.goal[J.n]; m += 2 * Math.acos(Math.min(1, Math.abs(t2.x * g.x + t2.y * g.y + t2.z * g.z + t2.w * g.w))); n++; } return n ? m / n : 0; },
    think(points, ground, h) {
      if (doll.goal) { doll.goalT += h; const k = clamp(doll.goalT * 4, .15, 1); const over = clamp((doll.far - .35) / .5, 0, 1); /* while he rolls over the legs stay drawn up, they stretch out when he is round */ for (const J of joints) { let g = doll.goal[J.n] || now[J.n]; if (over > 0) { if (/^thigh/.test(J.n)) g = slerp(g, HIPS_, over, t3); else if (/^shin/.test(J.n)) g = slerp(g, KNEES_, over, t3); } slerp(now[J.n], g, 1 - Math.exp(-12 * h), now[J.n]); drive(J, now[J.n], k, J.hinge ? 20 : 17); } return 'gather'; }
      if (!brain) return 'limp'; const T = brain.step(points, ground, h); doll.high = false;
      if (T.what === 'rest') { // his strength is gone: arms and legs sink by their own weight. Only a leg that stands up, folded or on its foot, has to be helped over: it is drawn straight, softly
        const folded = s => { const a = by['thigh' + s].quat, b = by['shin' + s].quat; return 2 * Math.acos(Math.min(1, Math.abs(a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w))); }, up = n => points[n][1] - ground(points[n][0], points[n][2]); for (const J of joints) { const n = J.n, s = n.at(-1), leg = /^(thigh|shin)/.test(n), stands = leg && (up('foot' + s) > .19 || up('knee' + s) > .24 || folded(s) > 1.25), arm = /^(arm|fore)/.test(n); if (stands || arm && up('hand' + s) > .2) doll.high = true;
          if (stands) { slerp(now[n], IDLE_, 1 - Math.exp(-9 * h), now[n]); drive(J, now[n], J.hinge ? .3 : .09, J.hinge ? 20 : 18); } else if (leg || arm) { qmul(conj(by[J.on].quat, t1), by[n].quat, now[n]); drive(J, now[n], .0004, 18); } else { slerp(now[n], aim(T, n, false), 1 - Math.exp(-3 * h), now[n]); drive(J, now[n], .02, 18); } } return T.what; }
      const k = 1 - .8 * doll.hurt, hands = T.what === 'reach' || T.what === 'back' && T.low || !poses; doll.hurt = Math.max(0, doll.hurt - h * .5);
      for (const J of joints) { const n = J.n, g = /^(arm|fore)/.test(n) ? T['arm' + n.at(-1)] : /^(thigh|shin|foot)/.test(n) ? T.leg : T.trunk; slerp(now[n], aim(T, n, hands), 1 - Math.exp(-(T.what === 'rest' ? 3 : 13) * h), now[n]); drive(J, now[n], T.what === 'slide' && /^shin/.test(n) ? .3 : Math.max(.004, g * k), J.hinge ? 20 : 18); } return T.what; } };
  for (const n of NAMES) if (PARTS[n].on) qmul(conj(W[PARTS[n].on], t1), W[n], now[n]);
  return doll;
}
export { slerp };
