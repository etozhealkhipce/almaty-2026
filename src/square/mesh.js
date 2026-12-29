// Cuts a ring into the cells of a grid that lies along the church and gives every corner its height, so that a lawn has bumps and paving has hollows. No three.
import earcut from 'earcut';
import { toUV, toXZ } from './plan.js';
/** ring [[x, z], …], cell size, h(x, z) → {v: [x, z, …], y: […], uv: [u, v, …] in the frame of the church, i: […]} ; skip(x, z) leaves out whole cells that nobody sees */
export function cells(P, step, h, { skip = null, box = null } = {}) {
  const Q = P.map(p => toUV(...p)), v = [], y = [], uv = [], ix = [], ids = new Map();
  const id = (a, b) => { const k = (Math.round(a * 500) + 1048576) * 2097152 + Math.round(b * 500) + 1048576; let n = ids.get(k); if (n === undefined) { ids.set(k, n = y.length); const [x, z] = toXZ(a, b); v.push(x, z); uv.push(a, b); y.push(h(x, z)); } return n; };
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [a, b] of Q) { u0 = Math.min(u0, a); u1 = Math.max(u1, a); v0 = Math.min(v0, b); v1 = Math.max(v1, b); } if (box) { u0 = Math.max(u0, box[0]); v0 = Math.max(v0, box[1]); u1 = Math.min(u1, box[2]); v1 = Math.min(v1, box[3]); }
  const into = (a, b) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) if ((Q[i][1] > b) !== (Q[j][1] > b) && a < (Q[j][0] - Q[i][0]) * (b - Q[i][1]) / (Q[j][1] - Q[i][1]) + Q[i][0]) c = !c; return c; };
  const cut = (R, k, w, s) => { const o = []; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const p = R[j], q = R[i], a = (p[k] - w) * s, b = (q[k] - w) * s; if (a >= 0 !== b >= 0) { const t = a / (a - b); o.push(k ? [p[0] + (q[0] - p[0]) * t, w] : [w, p[1] + (q[1] - p[1]) * t]); } if (b >= 0) o.push(q); } return o; };
  const tri = (a, b, c) => { const s = (v[2 * b] - v[2 * a]) * (v[2 * c + 1] - v[2 * a + 1]) - (v[2 * c] - v[2 * a]) * (v[2 * b + 1] - v[2 * a + 1]); if (Math.abs(s) < 1e-5) return; s > 0 ? ix.push(a, c, b) : ix.push(a, b, c); };
  const lim = (k, lo, hi) => Math.max(lo, Math.min(hi, k * step));
  for (let j = Math.floor(v0 / step); j * step < v1; j++) {
    // the ring cut down to this row first, then to each cell
    const b0 = lim(j, v0, v1), b1 = lim(j + 1, v0, v1); if (b1 - b0 < 1e-4) continue; const row = cut(cut(Q, 1, b0, 1), 1, b1, -1); if (row.length < 3) continue;
    for (let i = Math.floor(u0 / step); i * step < u1; i++) {
      const a0 = lim(i, u0, u1), a1 = lim(i + 1, u0, u1); if (a1 - a0 < 1e-4) continue; if (skip && skip(...toXZ((a0 + a1) / 2, (b0 + b1) / 2))) continue;
      let cross = false; for (let e = 0, f = Q.length - 1; e < Q.length && !cross; f = e++) { let t0 = 0, t1 = 1; const d = [Q[e][0] - Q[f][0], Q[e][1] - Q[f][1]]; for (const [k, lo, hi] of [[0, a0, a1], [1, b0, b1]]) { if (Math.abs(d[k]) < 1e-9) { if (Q[f][k] <= lo || Q[f][k] >= hi) t0 = 2; continue; } const p = (lo - Q[f][k]) / d[k], q = (hi - Q[f][k]) / d[k]; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); } cross = t0 < t1; }
      if (!cross) { if (!into((a0 + a1) / 2, (b0 + b1) / 2)) continue; const A = id(a0, b0), B = id(a1, b0), C = id(a1, b1), D = id(a0, b1); if (i + j & 1) { tri(A, B, C); tri(A, C, D); } else { tri(A, B, D); tri(B, C, D); } continue; }
      const R = cut(cut(row, 0, a0, 1), 0, a1, -1); if (R.length < 3) continue; const t = earcut(R.flat()), n = R.map(p => id(...p)); for (let k = 0; k < t.length; k += 3) tri(n[t[k]], n[t[k + 1]], n[t[k + 2]]);
    } }
  return { v, y, uv, i: ix };
}
/** normals of such a mesh; slope = the lie of the land under it */
export function normals(m, slope = [0, 0]) { const n = new Float32Array(m.y.length * 3); for (let k = 0; k < m.i.length; k += 3) { const [a, b, c] = [m.i[k], m.i[k + 1], m.i[k + 2]], X = j => m.v[2 * j], Z = j => m.v[2 * j + 1], Y = j => m.y[j] + slope[0] * X(j) + slope[1] * Z(j), ux = X(b) - X(a), uy = Y(b) - Y(a), uz = Z(b) - Z(a), wx = X(c) - X(a), wy = Y(c) - Y(a), wz = Z(c) - Z(a), q = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx]; for (const j of [a, b, c]) for (let e = 0; e < 3; e++) n[j * 3 + e] += q[e]; }
  for (let j = 0; j < n.length; j += 3) { const l = Math.hypot(n[j], n[j + 1], n[j + 2]) || 1; for (let e = 0; e < 3; e++) n[j + e] /= l; if (n[j + 1] < 0) for (let e = 0; e < 3; e++) n[j + e] *= -1; } return n; }
