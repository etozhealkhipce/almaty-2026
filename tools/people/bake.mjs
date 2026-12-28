// Makes public/people from the Microsoft Rocketbox avatars and recordings (MIT, see public/people/LICENSES.md).
//  npm i --no-save sharp
//  node tools/people/bake.mjs <folder with glb/*.glb and fbx/*.fbx> [names, clips]      NOPIC=1 leaves the pictures as they are
//  glb: huggingface.co/datasets/codepawl/rocketbox-avatars-glb, objects/<name>/<name>.glb · fbx: github.com/microsoft/Microsoft-Rocketbox, Assets/Animations
// <name>.bin: u32 length of the JSON, JSON, vertices (meshopt), three index lists · <name>.avif colour (alpha = hair) · <name>-n.avif: normal x, y and what may be dyed (0 nothing, 128 below, 255 above)
import fs from 'node:fs'; import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import { readAvatar, sharp, THREE } from './glb.mjs'; import { open } from './fbx.mjs'; import { UP, BONES, HALF, CAST, GAITS, STANDS, keeper, bindOf } from './rig.mjs';
await MeshoptSimplifier.ready; await MeshoptEncoder.ready; MeshoptSimplifier.useExperimentalFeatures = true;
const DIR = process.argv[2], only = process.argv[3]?.split(','), OUT = new URL('../../public/people/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const V = (...a) => new THREE.Vector3(...a), AW = 1536, AH = 1024, PLACE = { body: [0, 0, 1024, 1024], head: [1024, 0, 512, 512], opacity: [1024, 512, 512, 512] };
const file = (head, parts) => { const h = Buffer.from(JSON.stringify(head)), pad = Buffer.alloc((4 - (h.length + 4) % 4) % 4, 32), l = Buffer.alloc(4); l.writeUInt32LE(h.length + pad.length); return Buffer.concat([l, h, pad, ...parts.map(p => Buffer.from(p.buffer, p.byteOffset, p.byteLength))]); };
const lin = v => (v / 255) ** 2.2, srgb = v => Math.round(255 * Math.min(1, v) ** (1 / 2.2)), hex = c => '#' + c.map(v => srgb(v).toString(16).padStart(2, '0')).join('');
const median = a => { a.sort((x, y) => x - y); return a[a.length >> 1] || 0; };
/** what of the body picture may be dyed: 0 nothing, 1 below, 2 above, by the bone under it and by its colour */
function dyeMap(p, bones, up, { bare, tunic, sewn }, n = 512) {
  const m = p.map, k = m.w / n, at = (x, y) => { const o = ((y * k | 0) * m.w + (x * k | 0)) * 4; return [lin(m.d[o]), lin(m.d[o + 1]), lin(m.d[o + 2])]; }, zone = new Uint8Array(n * n), Z = { hand: 1, foot: 2, arm: 3, chest: 4, legs: 5, waist: 6 };
  const zoneOf = b => /Hand|Finger/.test(b) ? 1 : /Foot|Toe/.test(b) ? 2 : /Arm|arm/.test(b) ? 3 : /Thigh|Calf/.test(b) ? 5 : b === 'Pelvis' || b === 'Spine' ? 6 : 4;
  // sewn: a shirt and trousers of like colour are told apart by the pieces the picture was cut into
  const root = Int32Array.from({ length: p.pos.length / 3 }, (_, i) => i), top_ = i => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; }, vote = {}, piece = new Int32Array(n * n).fill(-1); if (sewn) for (let t = 0; t < p.index.length; t += 3) { const a = top_(p.index[t]); root[top_(p.index[t + 1])] = a; root[top_(p.index[t + 2])] = a; }
  for (let t = 0; t < p.index.length; t += 3) { const w = {}; const q = [0, 1, 2].map(c => p.index[t + c]); for (const v of q) for (let i = 0; i < 4; i++) { const z = zoneOf(keeper(bones[p.joint[v * 4 + i]], up)); w[z] = (w[z] || 0) + p.weight[v * 4 + i]; } const z = +Object.entries(w).sort((a, b) => b[1] - a[1])[0][0]; const pc = top_(q[0]); if (z > 2) (vote[pc] ??= [0, 0])[z === 5 ? 0 : 1] += z === 6 ? 0 : 1;
    const [a, b, c] = q.map(v => [p.uv[v * 2] * n, p.uv[v * 2 + 1] * n]), ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (!ar) continue;
    for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]) - 1)); y <= Math.min(n - 1, Math.max(a[1], b[1], c[1]) + 1); y++) for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]) - 1)); x <= Math.min(n - 1, Math.max(a[0], b[0], c[0]) + 1); x++) { const u = ((x + .5 - a[0]) * (c[1] - a[1]) - (y + .5 - a[1]) * (c[0] - a[0])) / ar, v = ((b[0] - a[0]) * (y + .5 - a[1]) - (b[1] - a[1]) * (x + .5 - a[0])) / ar; if (u > -.02 && v > -.02 && u + v < 1.02) { zone[y * n + x] = z; piece[y * n + x] = pc; } } }
  const pick = f => { const r = [[], [], []]; for (let i = 0; i < n * n; i += 3) if (f(zone[i])) at(i % n, i / n | 0).forEach((v, c) => r[c].push(v)); return r.map(median); };
  const skin = pick(z => z === 1), lum = c => .3 * c[0] + .6 * c[1] + .1 * c[2], ch = c => { const l = c[0] + c[1] + c[2] + .01; return [c[0] / l, c[1] / l, c[2] / l]; }, near = (a, b) => { const x = ch(a), y = ch(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
  const isSkin = c => near(c, skin) < .085 && lum(c) > lum(skin) * .28 && lum(c) < lum(skin) * 2.2, naked = z => bare.includes('arms') && z === 3 || bare.includes('legs') && z === 5 || bare.includes('chest') && (z === 4 || z === 3);
  const cloth = f => { const r = [[], [], []]; for (let i = 0; i < n * n; i += 2) if (f(zone[i])) { const c = at(i % n, i / n | 0); if (!(naked(zone[i]) && isSkin(c))) c.forEach((v, q) => r[q].push(v)); } return r.map(median); };
  const top = cloth(z => z === 4), low = cloth(z => z === 5), far = (a, b) => Math.hypot(...[0, 1, 2].map(i => Math.sqrt(a[i]) - Math.sqrt(b[i]))); let out = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) { const z = zone[i]; if (z < 3) continue; const c = at(i % n, i / n | 0); if (naked(z) && isSkin(c)) continue; const v = sewn && z > 3 && vote[piece[i]]; out[i] = v && v[0] !== v[1] ? v[0] > v[1] ? 1 : 2 : z === 5 && !tunic ? 1 : z > 4 ? far(c, low) < far(c, top) ? 1 : 2 : 2; }
  for (let r = 0; r < 2; r++) { const o = out.slice(); for (let y = 2; y < n - 2; y++) for (let x = 2; x < n - 2; x++) { const i = y * n + x; if (!zone[i]) continue; const c = [0, 0, 0]; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const q = i + a * n + b; if (zone[q]) c[out[q]]++; } o[i] = c.indexOf(Math.max(...c)); } out = o; }
  return { n, out, skin, top, low };
}
/** cloth under other cloth round the hips (trousers under a jacket) comes through when the leg swings: triangles that stay covered, with 5 cm to spare towards the hem, go */
function hidden(P, N, tris) {
  const at = v => V(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]), T = []; for (let t = 0; t < tris.length; t += 3) { const [a, b, c] = [0, 1, 2].map(k => at(tris[t + k])); if (Math.max(a.y, b.y, c.y) > .6 && Math.min(a.y, b.y, c.y) < 1.25) T.push([a, b, c, b.clone().sub(a).cross(c.clone().sub(a)).normalize(), t]); }
  const ray = new THREE.Ray(), h = V(), memo = new Map(), under = (o, n, own) => { ray.origin.copy(o).addScaledVector(n, .0015); ray.direction.copy(n); for (const [a, b, c, m, t] of T) { if (Math.abs(a.x - o.x) > .2 || Math.abs(a.y - o.y) > .2 || m.dot(n) < .3 || own.has(t)) continue; if (ray.intersectTriangle(a, b, c, false, h) && h.distanceTo(o) < .05) return true; } return false; };
  const of = new Map(); for (let t = 0; t < tris.length; t++) { const v = tris[t]; if (!of.has(v)) of.set(v, new Set()); of.get(v).add(t - t % 3); }
  const lost = v => { if (memo.has(v)) return memo.get(v); const o = at(v); let r = false; if (o.y > .68 && o.y < 1.12) { const n = V(N[v * 3], 0, N[v * 3 + 2]); if (n.length() > .4) { n.normalize(); r = under(o, n, of.get(v)) && under(o.clone().add(V(0, -.05, 0)), n, of.get(v)); } } memo.set(v, r); return r; };
  const out = []; for (let t = 0; t < tris.length; t += 3) if (!(lost(tris[t]) && lost(tris[t + 1]) && lost(tris[t + 2]))) out.push(tris[t], tris[t + 1], tris[t + 2]); return out;
}
const looks = {};
for (const [name, C] of Object.entries(CAST)) {
  if (only && !only.includes(name)) continue; const a = await readAvatar(`${DIR}/glb/${C.of}.glb`), up = n => a.bones[a.up[a.bones.indexOf(n)]], bind = bindOf(a);
  // pictures
  const layers = [], nl = [], dye = dyeMap(a.prims.find(p => p.kind === 'body'), a.bones, up, C), col = Buffer.alloc(AW * AH * 4), nor = Buffer.alloc(AW * AH / 4 * 3, 128);
  const put = async (p, bump) => { const [x, y, w, h] = PLACE[p.kind].map(v => bump ? v / 2 : v), m = bump ? p.bump : p.map; if (!m) return; let d = Buffer.from(m.d);
    if (p.cut && !bump) { // the colour of the strands runs on under what is cut away
      const s = await sharp(d, { raw: { width: m.w, height: m.h, channels: 4 } }).resize(w, h, { fit: 'fill' }).raw().toBuffer(); let sum = [0, 0, 0, 0]; for (let i = 0; i < w * h; i++) if (s[i * 4 + 3] > 100) { for (let c = 0; c < 3; c++) sum[c] += s[i * 4 + c]; sum[3]++; }
      const mean = sum.slice(0, 3).map(v => v / (sum[3] || 1)); let q = s; for (let i = 0; i < w * h; i++) { const al = Math.min(1, q[i * 4 + 3] / 110); for (let c = 0; c < 3; c++) q[i * 4 + c] = q[i * 4 + c] * al + mean[c] * (1 - al); }
      for (let j = 0; j < h; j++) q.copy(col, ((y + j) * AW + x) * 4, j * w * 4, (j + 1) * w * 4); return; }
    const s = await sharp(d, { raw: { width: m.w, height: m.h, channels: 4 } }).removeAlpha().resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 3; if (!bump) { const t = ((y + j) * AW + x + i) * 4; col[t] = s[o]; col[t + 1] = s[o + 1]; col[t + 2] = s[o + 2]; col[t + 3] = 255; }
      else { const t = ((y + j) * AW / 2 + x + i) * 3; nor[t] = s[o]; nor[t + 1] = s[o + 1]; } } };
  for (const p of a.prims) { await put(p, false); await put(p, true); }
  for (let y = 0; y < AH / 2; y++) for (let x = 0; x < AW / 2; x++) nor[(y * AW / 2 + x) * 3 + 2] = x < 512 ? [0, 128, 255][dye.out[y * dye.n + x]] : 0;
  for (let y = 1016; y < 1024; y++) for (let x = 1528; x < 1536; x++) col.set([14, 15, 17, 255], (y * AW + x) * 4); // the phone
  if (!process.env.NOPIC) await sharp(col, { raw: { width: AW, height: AH, channels: 4 } }).avif({ quality: 56, effort: 6, chromaSubsampling: '4:2:0' }).toFile(OUT + name + '.avif');
  if (!process.env.NOPIC) await sharp(nor, { raw: { width: AW / 2, height: AH / 2, channels: 3 } }).avif({ quality: 54, effort: 6, chromaSubsampling: '4:4:4' }).toFile(OUT + name + '-n.avif');
  // one mesh of all parts, the bones that are left, four per vertex
  const P = [], N = [], U = [], J = [], W = [], idx = [], parts = [];
  for (const p of a.prims) { const o = P.length / 3, [px, py, pw, ph] = PLACE[p.kind], c = p.pos.length / 3; for (let i = 0; i < c; i++) { P.push(-p.pos[i * 3], p.pos[i * 3 + 1], -p.pos[i * 3 + 2]); N.push(-p.nor[i * 3], p.nor[i * 3 + 1], -p.nor[i * 3 + 2]); U.push((px + Math.min(1, Math.max(0, p.uv[i * 2])) * pw) / AW, (py + Math.min(1, Math.max(0, p.uv[i * 2 + 1])) * ph) / AH);
      const w = {}; for (let q = 0; q < 4; q++) if (p.weight[i * 4 + q]) { const b = BONES.indexOf(keeper(a.bones[p.joint[i * 4 + q]], up)); w[b] = (w[b] || 0) + p.weight[i * 4 + q]; } const s = Object.entries(w).sort((x, y) => y[1] - x[1]).slice(0, 4), sum = s.reduce((x, y) => x + y[1], 0); let left = 255; for (let q = 0; q < 4; q++) { const v = s[q] ? Math.min(left, q === s.length - 1 ? left : Math.round(s[q][1] / sum * 255)) : 0; left -= v; J.push(s[q] ? +s[q][0] : 0); W.push(v); } }
    parts.push({ kind: p.kind, i: Array.from(p.index, v => v + o) }); }
  { const b = parts.find(p => p.kind === 'body'), n = b.i.length; b.i = hidden(P, N, b.i); console.log(name, 'covered triangles left out', (n - b.i.length) / 3); }
  const pos = Float32Array.from(P), att = new Float32Array(N.length / 3 * 5); for (let i = 0; i < N.length / 3; i++) att.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U[i * 2] * 2, U[i * 2 + 1] * 2], i * 5);
  const total = parts.reduce((s, p) => s + p.i.length / 3, 0), SHARE = { body: [2700, 850, 270], head: [1500, 420, 110], opacity: [760, 230, 90] };
  const lods = [0, 1, 2].map(l => parts.flatMap(p => { const t = SHARE[p.kind][l] * 3; if (p.i.length <= t) return p.i; const [r] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(p.i), pos, 3, att, 5, [.35, .35, .35, .6, .6].map(v => v / (l + 1)), null, t, 1, p.kind === 'opacity' || l === 2 ? ['Permissive'] : []); return Array.from(r); }));
  // the phone lies in the right hand and is drawn only when it is wanted
  const hand = bind['R Hand'], n0 = P.length / 3, up3 = V(.42, 0, .9).normalize(), side = V(.9, 0, -.42).normalize(), out = V(0, 1, 0), mid = V(.088, .03, .004), hb = BONES.indexOf('R Hand'), box = [];
  for (const [A, B, D, s] of [[up3, side, out, 1], [up3, side, out, -1], [side, out, up3, 1], [side, out, up3, -1], [out, up3, side, 1], [out, up3, side, -1]]) { const S = v => v === up3 ? .073 : v === side ? .036 : .0045, o = P.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const v = mid.clone().addScaledVector(A, x * S(A)).addScaledVector(B, y * S(B)).addScaledVector(D, s * S(D)).applyQuaternion(hand.q).add(hand.p), m = D.clone().multiplyScalar(s).applyQuaternion(hand.q); P.push(v.x, v.y, v.z); N.push(m.x, m.y, m.z); U.push(1532 / AW, 1020 / AH); J.push(hb, 0, 0, 0); W.push(255, 0, 0, 0); } box.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  lods[0].push(...box); lods[1].push(...box);
  // only the vertices in use, in the order of use, coarse levels first
  const map = new Map(), order = [2, 1, 0], ix = []; for (const l of order) { const opt = Uint32Array.from(lods[l]); ix[l] = Array.from(opt, v => { if (!map.has(v)) map.set(v, map.size); return map.get(v); }); }
  const cnt = map.size, vb = new ArrayBuffer(cnt * 24), dv = new DataView(vb); let top = 0;
  for (const [v, i] of map) { const o = i * 24, I = [0, 1, 2].map(c => Math.round(P[v * 3 + c] * 16000)); I.forEach((q, c) => dv.setInt16(o + c * 2, q, true)); dv.setInt16(o + 6, v >= n0 ? 1 : 0, true); for (let c = 0; c < 3; c++) dv.setInt8(o + 8 + c, Math.round(N[v * 3 + c] * 127)); dv.setUint16(o + 12, Math.round(U[v * 2] * 65535), true); dv.setUint16(o + 14, Math.round(U[v * 2 + 1] * 65535), true); for (let c = 0; c < 4; c++) { dv.setUint8(o + 16 + c, J[v * 4 + c]); dv.setUint8(o + 20 + c, W[v * 4 + c]); } if (v < n0) top = Math.max(top, P[v * 3 + 1]); }
  const enc = MeshoptEncoder.encodeVertexBuffer(new Uint8Array(vb), cnt, 24), ie = ix.map(l => MeshoptEncoder.encodeIndexBuffer(new Uint8Array(Uint32Array.from(l).buffer), l.length, 4));
  const pad = b => { const r = new Uint8Array(Math.ceil(b.length / 4) * 4); r.set(b); return r; };
  fs.writeFileSync(OUT + name + '.bin', file({ n: cnt, vb: enc.length, ib: ie.map(b => b.length), ix: ix.map(l => l.length) }, [pad(enc), ...ie.map(pad)]));
  const lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], hp = a.prims.find(p => p.kind === 'head').map, hs = [[], [], []]; for (let y = 0; y < hp.h * .1; y += 8) for (let x = hp.w * .35 | 0; x < hp.w * .65; x += 8) for (let c = 0; c < 3; c++) hs[c].push(lin(hp.d[(y * hp.w + x) * 4 + c]));
  looks[name] = { sex: C.sex, share: C.share, warm: C.warm, h: +top.toFixed(3), top: hex(dye.top), low: hex(dye.low), skin: hex(dye.skin), hair: hex(hs.map(median)), ...(C.skirt && { skirt: 1 }), ...(C.shorts && { shorts: 1 }), ...(C.old && { old: 1 }), ...(C.suit && { suit: 1 }), style: C.hair, bare: C.bare, l: [+lum(dye.top).toFixed(3), +lum(dye.low).toFixed(3)] };
  console.log(name, C.of, 'tris', total, '→', ix.map(l => l.length / 3).join(' / '), 'vertices', cnt, 'KB', ['.bin', '.avif', '-n.avif'].map(e => (fs.statSync(OUT + name + e).size / 1024).toFixed(0)).join(' + '), JSON.stringify(looks[name])); }
if (Object.keys(looks).length) { const f = new URL('../../src/crowd-cast.js', import.meta.url).pathname, old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').match(/CAST = (\{[\s\S]*\});/)[1]) : {}, all = {}; for (const n of Object.keys(CAST)) all[n] = looks[n] || old[n]; fs.writeFileSync(f, '// Made by tools/people/bake.mjs: the people of public/people with their colours, for the figure drawn far away and for the dyes.\n// h height in metres, warm 0 summer clothes, 1 any weather, 2 only when it is cool, l how bright the cloth above and below is\nexport const CAST = ' + JSON.stringify(all, null, 1).replace(/\n  +/g, ' ').replace(/\n \}/g, ' }') + ';\n'); }

/* ---------- the recordings ---------- */
if (!only || only.includes('clips')) {
  const clips = [], data = [], rest = {}; const put = v => data.push(Math.max(-32767, Math.min(32767, Math.round(v))));
  for (const s of ['f', 'm']) { const a = await readAvatar(`${DIR}/glb/${Object.values(CAST).find(c => c.sex === s).of}.glb`, { pictures: false }), b = bindOf(a); rest[s] = BONES.map(n => [...b[n].p.toArray(), ...b[n].q.toArray()].map(v => +v.toFixed(5))); }
  const local = f => { const q = {}, l = []; for (const n of BONES) q[n] = f.q(n); for (const n of BONES) l.push(UP[n] ? q[UP[n]].clone().invert().multiply(q[n]) : q[n].clone()); return l; };
  const frame = (p, qs, last) => { put(p.x * 16000); put(p.y * 16000); put(p.z * 16000); qs.forEach((q, i) => { if (last && last[i].dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w); put(q.x * 32767); put(q.y * 32767); put(q.z * 32767); put(q.w * 32767); }); return qs; };
  for (const s of ['f', 'm']) {
    GAITS[s].forEach((set, si) => set.forEach((f, k) => { const c = open(`${DIR}/fbx/${f}.fbx`), D = c.dur, go = -(c.at(D).p('Pelvis').z - c.at(0).p('Pelvis').z), N = 240, st = {};
      const at = t => { const n = Math.floor(t / D), r = c.at(t - n * D), z = -go * n; return { q: r.q, p: b => { const v = r.p(b); v.z += z; return v; } }; };
      for (const l of ['L', 'R']) { const v = [], e = .017; for (let i = 0; i < N; i++) { const t = D * i / N, a = at(t - e + D).p(l + ' Toe0'), b = at(t + e + D).p(l + ' Toe0'); v.push(Math.hypot(a.x - b.x, a.z - b.z) / (2 * e) < .5 ? 1 : 0); }
        for (let i = 0; i < N; i++) { let g = 0; while (g < 24 && !v[(i + g) % N]) g++; if (g && g < 24 && v[(i + N - 1) % N]) for (let q = 0; q < g; q++) v[(i + q) % N] = 1; } let best = [0, 0]; for (let i = 0; i < N; i++) if (v[i] && !v[(i + N - 1) % N]) { let n = 0; while (v[(i + n) % N] && n < N) n++; if (n > best[1]) best = [i, n]; } st[l] = best.map(q => q / N); }
      // phase 0 = the left heel comes down, a little before the sole is flat; the right one at one half
      const l0 = st.L[0] - .06, r0 = ((st.R[0] - .06 - l0) % 1 + 1) % 1, warp = ph => (l0 + (ph < .5 ? ph / .5 * r0 : r0 + (ph - .5) / .5 * (1 - r0))) * D, un = x => { x = ((x % 1) + 1) % 1; return x < r0 ? x / r0 * .5 : .5 + (x - r0) / (1 - r0) * .5; };
      const n = 32, off = [un(st.L[0] + st.L[1] - l0), un(st.R[0] + st.R[1] - l0)], z0 = at(warp(0) + D).p('Pelvis').z; let last = null; const zs = []; for (let i = 0; i < n; i++) zs.push(at(warp(i / n) + D).p('Pelvis').z - z0 + go * i / n); const zm = zs.reduce((a, b) => a + b, 0) / n;
      for (let i = 0; i < n; i++) { const r = at(warp(i / n) + D), p = r.p('Pelvis'); p.z = zs[i] - zm; last = frame(p, local(r), last); }
      clips.push({ name: s + ':' + (si === 2 ? 'run' : 'walk' + si + k), n, stride: +go.toFixed(3), v: +(go / D).toFixed(2), on: [.06, .56], off: off.map(x => +x.toFixed(3)) }); console.log(f, clips.at(-1)); }));
    for (const [f, t0, t1, name] of STANDS[s]) { const c = open(`${DIR}/fbx/${f}.fbx`), whole = t0 === 0, dur = Math.min(c.dur, t1) - t0, fps = 12, n = Math.round(dur * fps), mix = whole ? 0 : 10, bits = []; let last = null;
      for (let i = 0; i < n; i++) { let r = c.at(t0 + i / fps), p = r.p('Pelvis'), q = local(r); const u = i - (n - mix); if (u > 0) { r = c.at(Math.max(0, t0 - (n - i) / fps)); const k = u / mix, s = k * k * (3 - 2 * k), q2 = local(r); p.lerp(r.p('Pelvis'), s); q = q.map((a, j) => a.slerp(q2[j], s)); } last = frame(p, q, last);
        let b = 0; for (const [k, l] of ['L', 'R'].entries()) { const x = c.at(Math.max(0, t0 + i / fps - .08)).p(l + ' Toe0'), y = c.at(t0 + i / fps + .08).p(l + ' Toe0'); if (x.distanceTo(y) / .16 < .12) b |= 1 << k; } bits.push(b); }
      clips.push({ name: s + ':' + name, n, fps, foot: bits.join('') }); console.log(f, name, n, 'frames', (dur).toFixed(1) + 's', 'feet up', bits.filter(b => b < 3).length); } }
  const raw = Int16Array.from(data); fs.writeFileSync(OUT + 'clips.bin', file({ bones: BONES, up: BONES.map(n => BONES.indexOf(UP[n])), rest, clips }, [raw])); console.log('clips.bin', (fs.statSync(OUT + 'clips.bin').size / 1024).toFixed(0), 'KB', clips.length, 'clips'); }
