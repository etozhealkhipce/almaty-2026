// Reads public/props/props.bin (written by tools/props/add.mjs). No three: page, node and tools.
import { MeshoptDecoder } from 'meshoptimizer';
/** → {picture, kinds: [{name, lo, hi, tint, solid, glass}]}; solid = {n, pos Float32 x 3 (metres), nor Int8 x 4 (the fourth: roughness, 0 = it glows at night), code Uint8 = colour of a thing made by hand (props-paint.js: then uv = shade, roughness), uv Uint16 x 2, lods: [Uint32Array x 3]} */
export async function readProps(buf) {
  await MeshoptDecoder.ready; let b = new Uint8Array(buf); if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if (String.fromCharCode(...b.subarray(0, 4)) !== 'PRP1') throw new Error('props.bin'); const n = new DataView(b.buffer).getUint32(4, true), h = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), at = 8 + n;
  const part = p => { if (!p) return null; const v = new Uint8Array(p.n * 16), d = new DataView(v.buffer), pos = new Float32Array(p.n * 3), nor = new Int8Array(p.n * 4), uv = new Uint16Array(p.n * 2); MeshoptDecoder.decodeVertexBuffer(v, p.n, 16, b.subarray(at + p.V[0], at + p.V[0] + p.V[1]));
    for (let i = 0; i < p.n; i++) { const o = i * 16; for (let k = 0; k < 3; k++) { pos[i * 3 + k] = d.getInt16(o + k * 2, true) / h.scale; nor[i * 4 + k] = d.getInt8(o + 8 + k); } nor[i * 4 + 3] = d.getUint8(o + 6) >> 1; uv[i * 2] = d.getUint16(o + 12, true); uv[i * 2 + 1] = d.getUint16(o + 14, true); }
    return { n: p.n, pos, nor, uv, own: !!p.code, code: p.code && Uint8Array.from({ length: p.n }, (_, i) => v[i * 16 + 7]), lods: p.I.map(([c, o, l]) => { const x = new Uint32Array(c); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(x.buffer), c, 4, b.subarray(at + o, at + o + l)); return x; }) }; };
  return { picture: h.picture, colours: h.colours, kinds: h.kinds.map(k => ({ ...k, solid: part(k.solid), glass: part(k.glass) })) }; }
