// The sporting bicycles and what belongs to them come as files (public/bikes, made by tools/bikes) and only when somebody chooses them.
//   const pack = await loadBike('road') → {kind, spec, geo: {frame, steer, wr, wf, crank, pedal, stand}, make()} for createRideModel(kind, {paint}, pack) in src/rides.js
import * as THREE from 'three'; import { MeshoptDecoder } from 'meshoptimizer'; import { print } from '../print.js'; import { makeMaterial } from './material.js';
/** a file of tools/bikes/sculpt.mjs → {info, parts: {name: BufferGeometry}}; bones: told for a skin, every point hangs on one bone */
export async function read(url, bones = false) {
  const r = await fetch(print(url)); if (!r.ok) throw new Error(url + ' ' + r.status); const buf = await r.arrayBuffer(); await MeshoptDecoder.ready;
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), at = 4 + n, v = new Uint8Array(h.n * 16), raw = new Uint8Array(h.ix * 4); MeshoptDecoder.decodeVertexBuffer(v, h.n, 16, new Uint8Array(buf, at, h.vb)); MeshoptDecoder.decodeIndexBuffer(raw, h.ix, 4, new Uint8Array(buf, at + Math.ceil(h.vb / 4) * 4, h.ib));
  const d = new DataView(v.buffer), ix = new Uint32Array(raw.buffer), parts = {};
  for (const [name, [from, count]] of Object.entries(h.parts)) {
    let lo = 1e9, hi = 0; for (let i = from; i < from + count; i++) { const q = ix[i]; if (q < lo) lo = q; if (q > hi) hi = q; } const c = count ? hi - lo + 1 : 0, P = new Float32Array(c * 3), N = new Float32Array(c * 3), U = new Float32Array(c * 2), M = new Float32Array(c), J = bones && new Uint16Array(c * 4), W = bones && new Float32Array(c * 4), I = new (c > 65535 ? Uint32Array : Uint16Array)(count);
    for (let i = 0; i < c; i++) { const o = (lo + i) * 16; for (let k = 0; k < 3; k++) { P[i * 3 + k] = d.getInt16(o + k * 2, true) / 18000; N[i * 3 + k] = d.getInt8(o + 8 + k) / 127; } M[i] = v[o + 6]; if (bones) { J[i * 4] = v[o + 7]; W[i * 4] = 1; } U[i * 2] = d.getInt16(o + 12, true) / 4000; U[i * 2 + 1] = d.getInt16(o + 14, true) / 4000; }
    for (let i = 0; i < count; i++) I[i] = ix[from + i] - lo; const g = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', P, 3], ['normal', N, 3], ['aUv', U, 2], ['aMat', M, 1], ...(bones ? [['skinIndex', J, 4], ['skinWeight', W, 4]] : [])]) g.setAttribute(k, new THREE.BufferAttribute(a, s)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); parts[name] = g;
  }
  return { info: h.info, parts };
}
const had = new Map();
/** the same promise for the same kind; a failed load may be tried again */
export function loadBike(kind) { if (!had.has(kind)) { const p = read(`./bikes/${kind}.bin`).then(f => ({ kind, spec: f.info, geo: f.parts, make: () => makeMaterial(kind) })); p.catch(() => had.delete(kind)); had.set(kind, p); } return had.get(kind); }
export { makeMaterial };
