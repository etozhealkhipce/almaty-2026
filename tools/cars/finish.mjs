// Labelled triangles of the modeller → what is shipped: three levels of detail in one list of vertices. Changing this file does not cost a new modelling run (bake.mjs keeps the raw triangles).
import { MeshoptSimplifier } from 'meshoptimizer'; import { LABELS } from './kit.mjs';
await MeshoptSimplifier.ready; const names = Object.keys(LABELS), id = n => { const i = names.indexOf(n); if (i < 0) throw new Error('label ' + n); return i; };
/** the modeller's meshes as plain arrays: P, N per corner list, T, G = label numbers */
export const raw = Ms => Ms.map(M => ({ P: Float32Array.from(M.P), N: Float32Array.from(M.N), T: Uint32Array.from(M.T), G: Uint8Array.from(M.G, id) }));
const IN = ['liner', 'linerl', 'floor', 'seat', 'seat2', 'busseat', 'rail', 'trim', 'skin', 'cloth', 'hair'];
/** what the simpler levels leave out (null) or take together: the borders between labels cost triangles */
const MID = { seam: 'paint', rubber: 'pillar', gap: 'mesh', clad2: 'clad', refl: 'taild', rail: 'trim' };
const FAR = { ...MID, rubber: 'blk', pillar: 'blk', glass: 'blk', dark: 'blk', mesh: 'clad', gap: 'clad', grille: 'clad', well: 'under', satin: 'chrome', silver: 'chrome', steel: 'chrome', lampd: 'lamp', fog: 'lamp', rev: 'lamp', amber: 'lamp', taild: 'tail', refl: 'tail', orange: 'tail', glassm: 'mirror', ...Object.fromEntries(IN.map(n => [n, null])) };
export const MAPS = { MID, FAR };
/** Ms from raw(). tris: triangles wanted, err: metres allowed; lods: [{tris, err, map}] made from the full triangles with their own vertices */
export function finish(Ms, { tris, err = .0016, lods = [] }) {
  const P2 = [], N2 = [], G2 = [], I2 = []; let count = 0;
  const level = ({ tris, err, map, w = .012 }, first) => { const to = names.map(n => map && n in map ? map[n] === null ? -1 : id(map[n]) : id(n)), key = new Map(), P = [], N = [], G = [], I = [];
    for (const M of Ms) for (let t = 0; t < M.G.length; t++) { const g = to[M.G[t]]; if (g < 0) continue; const q = [0, 0, 0]; for (let k = 0; k < 3; k++) { const o = M.T[t * 3 + k] * 3, a = M.P[o], b = M.P[o + 1], c = M.P[o + 2], x = M.N[o], y = M.N[o + 1], z = M.N[o + 2], f = first ? 24 : 1.5, h = `${Math.round(a * 5e3)},${Math.round(b * 5e3)},${Math.round(c * 5e3)}|${g}|${Math.round(x * f)},${Math.round(y * f)},${Math.round(z * f)}`; let v = key.get(h); if (v === undefined) { v = P.length / 3; key.set(h, v); P.push(a, b, c); N.push(x, y, z); G.push(g); } q[k] = v; } if (q[0] !== q[1] && q[1] !== q[2] && q[0] !== q[2]) I.push(q[0], q[1], q[2]); }
    if (!I.length) { I2.push([]); return 0; }
    const p = new Float32Array(P), n = G.length, A = new Float32Array(n * 4), sc = MeshoptSimplifier.getScale(p, 3); for (let i = 0; i < n; i++) A.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], G[i] / 8], i * 4);
    // where two labels meet the border has to stay a border (flag 2 = protect), everything else may be drawn together
    let lock = null; if (!first) { const at = new Map(); lock = new Uint8Array(n); const pos = i => `${Math.round(P[i * 3] * 5e3)},${Math.round(P[i * 3 + 1] * 5e3)},${Math.round(P[i * 3 + 2] * 5e3)}`; for (let i = 0; i < n; i++) { const k = pos(i), g = at.get(k); at.set(k, g === undefined ? G[i] : g === G[i] ? g : -1); } for (let i = 0; i < n; i++) if (at.get(pos(i)) === -1) lock[i] = 2; }
    const src = new Uint32Array(I), ix = MeshoptSimplifier.simplifyWithAttributes(src, p, 3, A, 4, [w, w, w, first ? .05 : 0], lock, Math.min(src.length, Math.max(3, tris * 3)), err / sc, first ? [] : ['Permissive', 'Prune'])[0];
    const used = new Map(), out = []; for (const i of ix) { let v = used.get(i); if (v === undefined) { v = count++; used.set(i, v); P2.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); N2.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); G2.push(G[i]); } out.push(v); } I2.push(out); return I.length / 3; };
  const n = level({ tris, err }, true); for (const l of lods) level({ w: .003, ...l }, false);
  return { P: P2, N: N2, G: G2, I: I2, raw: n };
}
