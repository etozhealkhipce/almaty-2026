// Reads public/props/plants.bin (written by tools/props/plants.mjs). No three: page, node and tools.
import { MeshoptDecoder } from 'meshoptimizer';
/** → {picture, beds: [[x, z, …]], kinds: [{name, lo, hi, bands, lods: [{n, pos Float32 x 3, nor Float32 x 3, uv Float32 x 2, leaf Float32 x 3 (shade, number of the card, flutter), stone Float32, bloom Float32 (petals keep their colour), index Uint16}]}]} */
export async function readPlants(buf) {
  await MeshoptDecoder.ready; let b = new Uint8Array(buf); if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if (String.fromCharCode(...b.subarray(0, 4)) !== 'PLT1') throw new Error('plants.bin'); const n = new DataView(b.buffer, b.byteOffset).getUint32(4, true), h = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), at = 8 + n;
  const lod = p => { const v = new Uint8Array(p.n * 20), d = new DataView(v.buffer), o = { n: p.n, pos: new Float32Array(p.n * 3), nor: new Float32Array(p.n * 3), uv: new Float32Array(p.n * 2), leaf: new Float32Array(p.n * 3), stone: new Float32Array(p.n), bloom: new Float32Array(p.n) }, x = new Uint32Array(p.c); MeshoptDecoder.decodeVertexBuffer(v, p.n, 20, b.subarray(at + p.V[0], at + p.V[0] + p.V[1])); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(x.buffer), p.c, 4, b.subarray(at + p.I[0], at + p.I[0] + p.I[1]));
    for (let i = 0; i < p.n; i++) { const q = i * 20; for (let k = 0; k < 3; k++) { o.pos[i * 3 + k] = d.getInt16(q + k * 2, true) / h.scale; o.nor[i * 3 + k] = d.getInt8(q + 8 + k) / 127; } o.leaf.set([v[q + 6] / 255, v[q + 7] / 255, v[q + 11] / 255], i * 3); o.uv[i * 2] = d.getUint16(q + 12, true) / 65535; o.uv[i * 2 + 1] = d.getUint16(q + 14, true) / 65535; o.stone[i] = v[q + 16] / 255; o.bloom[i] = v[q + 17] / 255; }
    o.index = Uint16Array.from(x); return o; };
  return { ...h, kinds: h.kinds.map(k => ({ ...k, lods: k.lods.map(lod) })) }; }
