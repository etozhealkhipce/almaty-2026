// Bends a man of the Microsoft Rocketbox set (MIT, see public/people/LICENSES.md) offline into the rest pose of the skeleton of src/hero.js, joint on joint, so that every pose, the captured motion,
// the ragdoll and the grip on the bars work as before. Used by hero.mjs (his everyday clothes) and kit.mjs (cycling kit).   const { target } = bend(await readAvatar(file)); target(bone name) → {to, m, q}
import { THREE } from './glb.mjs';
const P_ = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : P_, set: () => true, apply: () => P_ }); globalThis.document ??= { createElement: () => P_, createElementNS: () => P_ };
export const { RIG } = await import('../../src/hero.js'); const { B, BONES, HAND } = RIG, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), HALF = new THREE.Quaternion(0, 1, 0, 0);
/** toes: a soft shoe, its front bends with the toes of the hero; a cycling shoe is one piece on the foot */
export function bend(body, toes = false) {
const src = n => V().setFromMatrixPosition(body.world[body.bones.indexOf(n)]).applyQuaternion(HALF), dst = n => BONES[B[n]].pos.clone();
/* ---------- where each bone of the set goes: a turn, a stretch along and across, a shift ---------- */
const MAP = {};                     // bone of the set → {to: bone of the hero, m: Matrix4, q: turn of the normals}
const stay = (n, to, shift = V(), k = V(1, 1, 1), at = V()) => { const m = new THREE.Matrix4().makeTranslation(at.x + shift.x, at.y + shift.y, at.z + shift.z).multiply(new THREE.Matrix4().makeScale(k.x, k.y, k.z)).multiply(new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z)); MAP[n] = { to: B[to], m, q: new THREE.Quaternion() }; };
/** the limb a → b is laid on c → d; pa, pd = a second direction (where the palm or the toes look) of both; fat = scale across */
const lay = (n, to, a, b, c, d, pa, pd, fat = 1, long = null) => {
  const basis = (y, z) => { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(); return new THREE.Matrix4().makeBasis(V().crossVectors(Y, Z), Y, Z); }, u = b.clone().sub(a), v = d.clone().sub(c), s = long ?? v.length() / u.length(), A = basis(u, pa), D = basis(v, pd);
  const m = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(D).multiply(new THREE.Matrix4().makeScale(fat, s, fat)).multiply(A.clone().transpose()).multiply(new THREE.Matrix4().makeTranslation(-a.x, -a.y, -a.z));
  MAP[n] = { to: B[to], m, q: new THREE.Quaternion().setFromRotationMatrix(D.clone().multiply(A.clone().transpose())) }; };
stay('Pelvis', 'hips'); stay('Spine', 'spine'); stay('Spine1', 'mid'); stay('Spine2', 'chest');
const up = dst('head').sub(src('Head')); stay('Neck', 'neck', up.clone().multiplyScalar(.6)); stay('Head', 'head', up);
for (const [n, s] of [['L', -1], ['R', 1]]) {
  const arm = src(n + ' UpperArm'), el = src(n + ' Forearm'), wr = src(n + ' Hand'), f = V(0, 0, -1), at = (u, v, w) => HAND.at(s, u, v, w);
  stay(n + ' Clavicle', 'clav' + n, dst('arm' + n).sub(arm).multiplyScalar(.55));
  lay(n + ' UpperArm', 'arm' + n, arm, el, dst('arm' + n), dst('fore' + n), f, f); lay(n + ' Forearm', 'fore' + n, el, wr, dst('fore' + n), dst('hand' + n), f, f);
  // the hand: knuckles on knuckles, the palm where the hero has his
  const k1 = src(n + ' Finger1'), k2 = src(n + ' Finger2'), k4 = src(n + ' Finger4'), across = k1.clone().sub(k4), palm = V().crossVectors(k2.clone().sub(wr), across).multiplyScalar(-s); // along x thumbwards is the back of the hand, the palm is the other side: with the wrong sign the hand is laid on turned right round, and the wrist shrinks to a point
  const F = HAND.F(s), P = HAND.P(s); lay(n + ' Hand', 'hand' + n, wr, k2, dst('hand' + n), at(.09, 0, .004), palm, P);
  const finger = (i, to, a, b, c, w, tip) => { const N = n + ' Finger' + i, p0 = src(N), p1 = src(N + '1'), p2 = src(N + '2'), side = V().crossVectors(p1.clone().sub(p0), across).multiplyScalar(-s); const q0 = at(.09, 0, w), q1 = at(b, 0, w * 1.05), q2 = at(c, 0, w * 1.08), q3 = at(tip, 0, w * 1.08);
    lay(N, to + '1' + n, p0, p1, q0, q1, side, P); lay(N + '1', to + '2' + n, p1, p2, q1, q2, V().crossVectors(p2.clone().sub(p1), across).multiplyScalar(-s), P); const d = p2.clone().sub(p1); lay(N + '2', to + '3' + n, p2, p2.clone().add(d), q2, q3, V().crossVectors(d, across).multiplyScalar(-s), P, 1, 1); };
  finger(1, 'index', 0, .128, .151, .0245, .17); finger(2, 'rest', 0, .129, .156, .0035, .176); finger(3, 'ring', 0, .127, .153, -.0165, .172); finger(4, 'pink', 0, .12, .138, -.0345, .152);
  const t0 = src(n + ' Finger0'), t1 = src(n + ' Finger01'), t2 = src(n + ' Finger02'), w = HAND.W(s); lay(n + ' Finger0', 'thumb1' + n, t0, t1, at(.028, .006, .026), at(.062, .016, .047), palm, P);
  lay(n + ' Finger01', 'thumb2' + n, t1, t2, at(.062, .016, .047), at(.084, .02, .056), palm, P); { const d = t2.clone().sub(t1); lay(n + ' Finger02', 'thumb3' + n, t2, t2.clone().add(d), at(.084, .02, .056), at(.1, .024, .062), palm, P, 1, 1); }
  // the legs: the set has its hip joint 4 cm lower than a body bends
  const hip = src(n + ' Thigh').setY(+(process.env.HIPY || .925)), kn = src(n + ' Calf'), an = src(n + ' Foot'), toe = src(n + ' Toe0'); lay(n + ' Thigh', 'thigh' + n, hip, kn, dst('thigh' + n), dst('shin' + n), f, f); lay(n + ' Calf', 'shin' + n, kn, an, dst('shin' + n), dst('foot' + n), f, f);
  { const flat = V(toe.x - an.x, 0, toe.z - an.z), a = dst('foot' + n); lay(n + ' Foot', 'foot' + n, an, an.clone().add(V(0, -an.y, 0)), a, a.clone().setY(.015), flat, f); /* the poses count the sole 7.5 cm under the ankle */ MAP[n + ' Toe0'] = toes ? { ...MAP[n + ' Foot'], to: B['toe' + n] } : MAP[n + ' Foot']; }
}
MAP.MJaw = { ...MAP.Head, to: B.jaw };
const target = n => { while (!MAP[n]) n = /Lip$|MouthBottom|Tongue|Caninus$/.test(n) && /Bottom|Tongue/.test(n) ? 'MJaw' : body.bones[body.up[body.bones.indexOf(n)]]; return MAP[n]; };
return { MAP, target, src, dst };
}
