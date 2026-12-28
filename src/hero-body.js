// The rider's ready-made body (Microsoft Rocketbox, MIT, see public/people/LICENSES.md), baked on to the bones of hero.js by tools/people/hero.mjs.
// Gives {geo, map, bump}, or null when a file is missing, broken or too late: then hero.js sculpts the old body itself.
import * as THREE from 'three'; import { print } from './print.js'; import { MeshoptDecoder } from 'meshoptimizer';
async function read(base, bones) {
  const file = async f => { const r = await fetch(print(base + f)); if (!r.ok) throw new Error(f + ' ' + r.status); return r; };
  const picture = async (f, srgb) => { const t = new THREE.Texture(await createImageBitmap(await (await file(f)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const [buf, map, bump] = await Promise.all([file('hero.bin').then(r => r.arrayBuffer()), picture('hero.avif', true), picture('hero-n.avif', false), MeshoptDecoder.ready]);
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); if (h.bones !== bones) throw new Error('hero.bin was made for other bones');
  const v = new Uint8Array(h.n * 24), raw = new Uint8Array(h.ix * 4), at = 4 + n; MeshoptDecoder.decodeVertexBuffer(v, h.n, 24, new Uint8Array(buf, at, h.vb)); MeshoptDecoder.decodeIndexBuffer(raw, h.ix, 4, new Uint8Array(buf, at + Math.ceil(h.vb / 4) * 4, h.ib));
  const d = new DataView(v.buffer), P = new Float32Array(h.n * 3), N = new Float32Array(h.n * 3), U = new Float32Array(h.n * 2), J = new Uint16Array(h.n * 4), W = new Float32Array(h.n * 4);
  for (let i = 0; i < h.n; i++) { const o = i * 24; for (let c = 0; c < 3; c++) { P[i * 3 + c] = d.getInt16(o + c * 2, true) / 16000; N[i * 3 + c] = d.getInt8(o + 8 + c) / 127; } for (let c = 0; c < 2; c++) U[i * 2 + c] = d.getUint16(o + 12 + c * 2, true) / 65535; for (let c = 0; c < 4; c++) { J[i * 4 + c] = d.getUint8(o + 16 + c); W[i * 4 + c] = d.getUint8(o + 20 + c) / 255; } }
  const geo = new THREE.BufferGeometry(); for (const [name, a, s] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['skinIndex', J, 4], ['skinWeight', W, 4]]) geo.setAttribute(name, new THREE.BufferAttribute(a, s)); geo.setIndex(new THREE.BufferAttribute(Uint16Array.from(new Uint32Array(raw.buffer)), 1));
  return { geo, map, bump };
}
let asked = null;
/** starts the download once; the answer never throws */
export const fetchBody = (bones, base = './people/') => asked ??= read(base, bones).catch(e => { console.warn('hero body', e.message); return null; });
/** the same, but not later than ms from now */
export const bodyWithin = (bones, ms) => Promise.race([fetchBody(bones), new Promise(f => setTimeout(f, ms, null))]);
