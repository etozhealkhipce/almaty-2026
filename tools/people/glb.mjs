// Reads one avatar of the set (GLB with meshopt and WebP): bones, vertices in metres, triangles by material, pictures as RGBA.
import fs from 'node:fs'; import { MeshoptDecoder } from 'meshoptimizer'; import * as THREE from 'three';
let sharp; try { sharp = (await import('sharp')).default; } catch { console.error('sharp is missing: npm i --no-save sharp'); process.exit(1); }
await MeshoptDecoder.ready;
const TYPE = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
export const short = n => n.replace(/^Bip01[ _]?/, '') || 'Root';
export async function readAvatar(path, { pictures = true } = {}) {
  const b = fs.readFileSync(path), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n), views = [];
  const view = i => views[i] ??= (() => { const v = j.bufferViews[i], x = v.extensions?.EXT_meshopt_compression; if (!x) return { d: bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), s: v.byteStride };
    const d = new Uint8Array(x.count * x.byteStride); MeshoptDecoder.decodeGltfBuffer(d, x.count, x.byteStride, bin.subarray(x.byteOffset || 0, (x.byteOffset || 0) + x.byteLength), x.mode, x.filter); return { d, s: x.byteStride }; })();
  const acc = i => { const a = j.accessors[i], w = N[a.type], T = TYPE[a.componentType], { d, s } = view(a.bufferView), st = s || w * T.BYTES_PER_ELEMENT, o = new Float32Array(a.count * w), dv = new DataView(d.buffer, d.byteOffset, d.byteLength), z = T.BYTES_PER_ELEMENT, max = { 1: T === Int8Array ? 127 : 255, 2: T === Int16Array ? 32767 : 65535 }[z];
    const get = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType];
    for (let k = 0; k < a.count; k++) for (let c = 0; c < w; c++) { let v = dv[get]((a.byteOffset || 0) + k * st + c * z, true); if (a.normalized) v = Math.max(-1, v / max); o[k * w + c] = v; } return o; };
  const skin = j.skins[0], parent = {}; j.nodes.forEach((d, i) => (d.children || []).forEach(c => parent[c] = i));
  const bones = skin.joints.map(i => short(j.nodes[i].name)), ibm = acc(skin.inverseBindMatrices), up = skin.joints.map(i => skin.joints.indexOf(parent[i])), local = skin.joints.map(i => ({ p: j.nodes[i].translation || [0, 0, 0], q: j.nodes[i].rotation || [0, 0, 0, 1], s: j.nodes[i].scale || [1, 1, 1] }));
  // the mesh is quantized: the inverse bind matrices carry the scale back to metres
  const bind = skin.joints.map((_, k) => new THREE.Matrix4().fromArray(ibm, k * 16)), M = []; const above = parent[skin.joints[up.indexOf(-1)]], R0 = j.nodes[above], root = new THREE.Matrix4(); if (R0) root.compose(new THREE.Vector3(...(R0.translation || [0, 0, 0])), new THREE.Quaternion(...(R0.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(R0.scale || [1, 1, 1]))); const world = i => M[i] ??= (() => { const l = new THREE.Matrix4().compose(new THREE.Vector3(...local[i].p), new THREE.Quaternion(...local[i].q), new THREE.Vector3(...local[i].s)); return (up[i] < 0 ? root : world(up[i])).clone().multiply(l); })();
  const skinM = skin.joints.map((_, k) => world(k).clone().multiply(bind[k])), prims = [], v = new THREE.Vector3(), t = new THREE.Vector3(), nm = new THREE.Vector3();
  for (const p of j.meshes[0].primitives) { const A = p.attributes, P = acc(A.POSITION), No = acc(A.NORMAL), U = acc(A.TEXCOORD_0), J = acc(A.JOINTS_0), W = acc(A.WEIGHTS_0), I = Uint32Array.from(acc(p.indices)), c = P.length / 3, pos = new Float32Array(c * 3), nor = new Float32Array(c * 3);
    const m = j.materials[p.material], tr = m.pbrMetallicRoughness.baseColorTexture?.extensions?.KHR_texture_transform; if (tr) { const o = tr.offset || [0, 0], s = tr.scale || [1, 1]; for (let k = 0; k < c; k++) { U[k * 2] = U[k * 2] * s[0] + o[0]; U[k * 2 + 1] = U[k * 2 + 1] * s[1] + o[1]; } }
    for (let k = 0; k < c; k++) { let sum = 0; for (let q = 0; q < 4; q++) sum += W[k * 4 + q]; const op = [0, 0, 0], on = [0, 0, 0];
      for (let q = 0; q < 4; q++) { const w = W[k * 4 + q] /= sum; if (!w) continue; const B = skinM[J[k * 4 + q]]; t.fromArray(P, k * 3).applyMatrix4(B); nm.fromArray(No, k * 3).transformDirection(B); op[0] += w * t.x; op[1] += w * t.y; op[2] += w * t.z; on[0] += w * nm.x; on[1] += w * nm.y; on[2] += w * nm.z; }
      pos.set(op, k * 3); v.set(...on).normalize(); nor.set([v.x, v.y, v.z], k * 3); }
    prims.push({ kind: m.name.split('_').pop(), pos, nor, uv: U, joint: J, weight: W, index: I, tex: m.pbrMetallicRoughness.baseColorTexture?.index, ntex: m.normalTexture?.index, cut: m.alphaMode === 'MASK' }); }
  const pic = async i => { if (i === undefined) return null; const x = j.textures[i], im = j.images[x.extensions?.EXT_texture_webp?.source ?? x.source], { d } = view(im.bufferView); const { data, info } = await sharp(Buffer.from(d)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { w: info.width, h: info.height, d: data }; };
  if (pictures) for (const p of prims) { p.map = await pic(p.tex); p.bump = await pic(p.ntex); }
  return { bones, up, local, root, world: skin.joints.map((_, k) => world(k)), prims };
}
export { sharp, THREE };
