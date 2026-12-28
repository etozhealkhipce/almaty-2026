// Makes the rider's ready-made body, public/people/hero.*, from two Microsoft Rocketbox avatars (MIT, see public/people/LICENSES.md): the clothes and hands of one, the head of the other.
//  npm i --no-save sharp
//  node tools/people/hero.mjs <folder with glb/*.glb>        NOPIC=1 leaves the pictures as they are
// The mesh is bent offline into the rest pose of the skeleton of src/hero.js, joint on joint, so every pose, the captured motion, the ragdoll and the grip on the bars work as before.
// hero.bin: u32 length of the JSON, JSON, vertices (meshopt, 24 bytes: position /16000 int16 x4, normal int8 x4, uv uint16 x2, bones uint8 x4, weights uint8 x4), index list · hero.avif colour · hero-n.avif normals
import fs from 'node:fs'; import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'; import { readAvatar, sharp, THREE } from './glb.mjs';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const P_ = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : P_, set: () => true, apply: () => P_ }); globalThis.document ??= { createElement: () => P_, createElementNS: () => P_ };
const { RIG } = await import('../../src/hero.js'), { B, BONES, HAND } = RIG;
const DIR = process.argv[2], OUT = new URL('../../public/people/', import.meta.url).pathname, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), HALF = new THREE.Quaternion(0, 1, 0, 0);
const body = await readAvatar(`${DIR}/glb/male-adult-06.glb`), other = await readAvatar(`${DIR}/glb/sports-male-04.glb`);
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
  const k1 = src(n + ' Finger1'), k2 = src(n + ' Finger2'), k4 = src(n + ' Finger4'), across = k1.clone().sub(k4), palm = V().crossVectors(k2.clone().sub(wr), across).multiplyScalar(s); // along x thumbwards
  const F = HAND.F(s), P = HAND.P(s); lay(n + ' Hand', 'hand' + n, wr, k2, dst('hand' + n), at(.09, 0, .004), palm, P);
  const finger = (i, to, a, b, c, w, tip) => { const N = n + ' Finger' + i, p0 = src(N), p1 = src(N + '1'), p2 = src(N + '2'), side = V().crossVectors(p1.clone().sub(p0), across).multiplyScalar(s); const q0 = at(.09, 0, w), q1 = at(b, 0, w * 1.05), q2 = at(c, 0, w * 1.08), q3 = at(tip, 0, w * 1.08);
    lay(N, to + '1' + n, p0, p1, q0, q1, side, P); lay(N + '1', to + '2' + n, p1, p2, q1, q2, V().crossVectors(p2.clone().sub(p1), across).multiplyScalar(s), P); MAP[N + '2'] = null; const d = p2.clone().sub(p1); lay(N + '2', to + '2' + n, p2, p2.clone().add(d), q2, q3, V().crossVectors(d, across).multiplyScalar(s), P, 1, 1); };
  finger(1, 'index', 0, .128, .151, .0245, .17); finger(2, 'rest', 0, .129, .156, .0035, .176); finger(3, 'rest', 0, .127, .153, -.0165, .172); finger(4, 'rest', 0, .12, .138, -.0345, .152);
  const t0 = src(n + ' Finger0'), t1 = src(n + ' Finger01'), t2 = src(n + ' Finger02'), w = HAND.W(s); lay(n + ' Finger0', 'thumb1' + n, t0, t1, at(.028, .006, .026), at(.062, .016, .047), palm, P);
  lay(n + ' Finger01', 'thumb2' + n, t1, t2, at(.062, .016, .047), at(.084, .02, .056), palm, P); { const d = t2.clone().sub(t1); lay(n + ' Finger02', 'thumb2' + n, t2, t2.clone().add(d), at(.084, .02, .056), at(.1, .024, .062), palm, P, 1, 1); }
  // the legs: the set has its hip joint 4 cm lower than a body bends
  const hip = src(n + ' Thigh').setY(+(process.env.HIPY || .925)), kn = src(n + ' Calf'), an = src(n + ' Foot'), toe = src(n + ' Toe0'); lay(n + ' Thigh', 'thigh' + n, hip, kn, dst('thigh' + n), dst('shin' + n), f, f); lay(n + ' Calf', 'shin' + n, kn, an, dst('shin' + n), dst('foot' + n), f, f);
  { const flat = V(toe.x - an.x, 0, toe.z - an.z), a = dst('foot' + n); lay(n + ' Foot', 'foot' + n, an, an.clone().add(V(0, -an.y, 0)), a, a.clone().setY(.015), flat, f); /* the poses count the sole 7.5 cm under the ankle */ MAP[n + ' Toe0'] = MAP[n + ' Foot']; }
}
MAP.MJaw = { ...MAP.Head, to: B.jaw };
const target = n => { while (!MAP[n]) n = /Lip$|MouthBottom|Tongue|Caninus$/.test(n) && /Bottom|Tongue/.test(n) ? 'MJaw' : body.bones[body.up[body.bones.indexOf(n)]]; return MAP[n]; };

/* ---------- the picture: 2048 x 1536, the body large, the head beside it ---------- */
const AW = 2048, AH = 1536, PLACE = { body: [0, 0, 1536, 1536], head: [1536, 0, 512, 512] }, prims = [body.prims.find(p => p.kind === 'body'), other.prims.find(p => p.kind === 'head')];
const X = [], N = [], U = [], J = [], W = [], I = [], P0 = [], v = V(), t = V(), nn = V(), q = V();
for (const p of prims) { const A = p.kind === 'body' ? body : other, o = X.length / 3, [px, py, pw, ph] = PLACE[p.kind], c = p.pos.length / 3;
  for (let i = 0; i < c; i++) { v.set(-p.pos[i * 3], p.pos[i * 3 + 1], -p.pos[i * 3 + 2]); nn.set(-p.nor[i * 3], p.nor[i * 3 + 1], -p.nor[i * 3 + 2]); P0.push(v.x, v.y, v.z); const x = V(), m = V(), w = {};
    for (let k = 0; k < 4; k++) { const g = p.weight[i * 4 + k]; if (!g) continue; const M = target(A.bones[p.joint[i * 4 + k]]); x.addScaledVector(t.copy(v).applyMatrix4(M.m), g); m.addScaledVector(q.copy(nn).applyQuaternion(M.q), g); w[M.to] = (w[M.to] || 0) + g; }
    m.normalize(); X.push(x.x, Math.max(0, x.y), x.z); N.push(m.x, m.y, m.z); U.push((px + Math.min(1, Math.max(0, p.uv[i * 2])) * pw) / AW, (py + Math.min(1, Math.max(0, p.uv[i * 2 + 1])) * ph) / AH);
    const s = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = s.reduce((a, b) => a + b[1], 0); let left = 255; for (let k = 0; k < 4; k++) { const g = s[k] ? k === s.length - 1 ? left : Math.min(left, Math.round(s[k][1] / sum * 255)) : 0; left -= g; J.push(s[k] ? +s[k][0] : 0); W.push(g); } }
  for (const i of p.index) I.push(i + o); p.from = o; }

if (!process.env.NOPIC) {
  const col = Buffer.alloc(AW * AH * 3), nor = Buffer.alloc(AW * AH / 4 * 3, 128); for (let i = 2; i < nor.length; i += 3) nor[i] = 255;
  const lin = c => (c / 255) ** 2.2, gam = c => Math.round(255 * Math.min(1, Math.max(0, c)) ** (1 / 2.2)), hex = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, lum = (r, g, b) => .2126 * r + .7152 * g + .0722 * b, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  for (const p of prims) { const [x0, y0, w, h] = PLACE[p.kind], pic = (m, w, h) => sharp(m.d, { raw: { width: m.w, height: m.h, channels: 4 } }).removeAlpha().resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer(); const c = await pic(p.map, w, h);
    if (p.kind === 'body') { // what lies where: the shirt takes the colour of the rider's jersey, the hands get cycling gloves without fingers
      const zone = new Uint8Array(w * h), along = new Float32Array(w * h).fill(-1), HB = [0, 1].map(k => B[k ? 'handR' : 'handL']), names = BONES.map(b => b.name), near = i => { let b = 0, m = -1; for (let k = 0; k < 4; k++) if (W[i * 4 + k] > m) { m = W[i * 4 + k]; b = J[i * 4 + k]; } return names[b]; };
      for (let t = 0; t < p.index.length; t += 3) { const g = [0, 1, 2].map(k => p.index[t + k]), z = g.map(near), hand = z.filter(n => /hand|thumb|index|rest/.test(n)).length, [a, b, d] = g.map(i => [p.uv[i * 2] * w, p.uv[i * 2 + 1] * h]), ar = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]); if (!ar) continue;
        const u = g.map(i => { const s = X[i * 3] < 0 ? -1 : 1, W0 = BONES[B[s < 0 ? 'handL' : 'handR']].pos; return V(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]).sub(W0).dot(HAND.F(s)); });
        for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1], d[1])) - 1); y <= Math.min(h - 1, Math.max(a[1], b[1], d[1]) + 1); y++) for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0], d[0])) - 1); x <= Math.min(w - 1, Math.max(a[0], b[0], d[0]) + 1); x++) { const e = ((x + .5 - a[0]) * (d[1] - a[1]) - (y + .5 - a[1]) * (d[0] - a[0])) / ar, f = ((b[0] - a[0]) * (y + .5 - a[1]) - (b[1] - a[1]) * (x + .5 - a[0])) / ar; if (e < -.05 || f < -.05 || e + f > 1.05) continue; const i = y * w + x; zone[i] = hand > 1 ? 2 : 1; along[i] = u[0] + (u[1] - u[0]) * e + (u[2] - u[0]) * f + (z.some(n => /thumb/.test(n)) ? .022 : 0); } }
      const T = hex('#c8553d'), red = []; for (let i = 0; i < w * h; i += 7) { const r = lin(c[i * 3]), g = lin(c[i * 3 + 1]), b = lin(c[i * 3 + 2]); if (r > .15 && r > g * 6 && zone[i] === 1) red.push(lum(r, g, b)); } red.sort((a, b) => a - b); const mid = red[red.length >> 1];
      for (let i = 0; i < w * h; i++) { let r = lin(c[i * 3]), g = lin(c[i * 3 + 1]), b = lin(c[i * 3 + 2]); const k = zone[i] === 2 ? 0 : ss(2.6, 4.2, r / (g + .004)) * ss(.012, .03, r); if (k) { const l = lum(r, g, b) / mid; r += (T[0] * l - r) * k; g += (T[1] * l - g) * k; b += (T[2] * l - b) * k; }
        if (zone[i] === 2) { const m = ss(-.012, -.006, along[i]) * (1 - ss(.108, .111, along[i])), l = .6 + 1.6 * lum(r, g, b), edge = ss(.1, .103, along[i]); r += (.017 * l + .012 * edge - r) * m; g += (.018 * l + .012 * edge - g) * m; b += (.02 * l + .012 * edge - b) * m; }
        c[i * 3] = gam(r); c[i * 3 + 1] = gam(g); c[i * 3 + 2] = gam(b); } }
    for (let j = 0; j < h; j++) c.copy(col, ((y0 + j) * AW + x0) * 3, j * w * 3, (j + 1) * w * 3);
    const n = await pic(p.bump, w / 2, h / 2); for (let j = 0; j < h / 2; j++) for (let i = 0; i < w / 2; i++) { const o = (j * w / 2 + i) * 3, d = ((y0 / 2 + j) * AW / 2 + x0 / 2 + i) * 3, a = n[o] / 127.5 - 1, b = n[o + 1] / 127.5 - 1; nor[d] = n[o]; nor[d + 1] = n[o + 1]; nor[d + 2] = Math.round((Math.sqrt(Math.max(.05, 1 - a * a - b * b)) + 1) * 127.5); } }
  await sharp(col, { raw: { width: AW, height: AH, channels: 3 } }).avif({ quality: 54, effort: 6, chromaSubsampling: '4:2:0' }).toFile(OUT + 'hero.avif');
  await sharp(nor, { raw: { width: AW / 2, height: AH / 2, channels: 3 } }).avif({ quality: 50, effort: 6, chromaSubsampling: '4:4:4' }).toFile(OUT + 'hero-n.avif');
}
/* ---------- the file ---------- */
const map = new Map(), ix = I.map(i => { if (!map.has(i)) map.set(i, map.size); return map.get(i); }), n = map.size, vb = new ArrayBuffer(n * 24), d = new DataView(vb);
for (const [i, k] of map) { const o = k * 24; for (let c = 0; c < 3; c++) { d.setInt16(o + c * 2, Math.round(X[i * 3 + c] * 16000), true); d.setInt8(o + 8 + c, Math.round(N[i * 3 + c] * 127)); } d.setUint16(o + 12, Math.round(U[i * 2] * 65535), true); d.setUint16(o + 14, Math.round(U[i * 2 + 1] * 65535), true); for (let c = 0; c < 4; c++) { d.setUint8(o + 16 + c, J[i * 4 + c]); d.setUint8(o + 20 + c, W[i * 4 + c]); } }
const pad = b => { const r = new Uint8Array(Math.ceil(b.length / 4) * 4); r.set(b); return r; }, ev = MeshoptEncoder.encodeVertexBuffer(new Uint8Array(vb), n, 24), ei = MeshoptEncoder.encodeIndexBuffer(new Uint8Array(Uint32Array.from(ix).buffer), ix.length, 4), h = Buffer.from(JSON.stringify({ n, vb: ev.length, ib: ei.length, ix: ix.length, bones: BONES.length })), hp = Buffer.alloc((4 - (h.length + 4) % 4) % 4, 32), l = Buffer.alloc(4); l.writeUInt32LE(h.length + hp.length);
fs.writeFileSync(OUT + 'hero.bin', Buffer.concat([l, h, hp, pad(ev), pad(ei)])); console.log('triangles', ix.length / 3, 'vertices', n, 'KB', ['hero.bin', 'hero.avif', 'hero-n.avif'].map(f => (fs.statSync(OUT + f).size / 1024).toFixed(0)).join(' + ')); process.exit(0);
