// What a tile has to know for the relief of its lawns (src/relief.js): how far every half metre is from the next edge or thing, where the ground is trodden down, how thick the trunks are.
import { fill, N, RES, TILE } from './sim.js'; import { inQuarter } from './zones/index.js'; import { FAR, UNIT, KD, SOFT, clamp, ss, lump } from '../relief.js';
// loops of their own, so that the compiler makes something of them
const C1 = Math.round(RES * KD), C2 = Math.round(RES * KD * Math.SQRT2);
/** distance to one piece of an edge, in every row only for the cells within reach of its line */
function strip(d, near, x0, z0, dx, dz, il, len) {
  const B = REACH, xa = dx < 0 ? x0 + dx : x0, xb = dx < 0 ? x0 : x0 + dx, za = dz < 0 ? z0 + dz : z0, zb = dz < 0 ? z0 : z0 + dz, i0 = Math.max(0, Math.ceil((xa - B) / RES - .5)), i1 = Math.min(N - 1, Math.floor((xb + B) / RES - .5)), j0 = Math.max(0, Math.ceil((za - B) / RES - .5)), j1 = Math.min(N - 1, Math.floor((zb + B) / RES - .5)), slant = Math.abs(dz) > .05 * len, m = dx / dz, half = B * len / Math.abs(dz);
  for (let j = j0; j <= j1; j++) { const pz = (j + .5) * RES - z0; let a = i0, b = i1; if (slant) { const c = x0 + m * pz, u = Math.ceil((c - half) / RES - .5), v = Math.floor((c + half) / RES - .5); if (u > a) a = u; if (v < b) b = v; }
    for (let i = a, o = j * N + a; i <= b; i++, o++) { const px = (i + .5) * RES - x0; let t = (px * dx + pz * dz) * il; t = t < 0 ? 0 : t > 1 ? 1 : t; const u = px - dx * t, v = pz - dz * t, q = u * u + v * v; if (q < near[d[o]]) d[o] = Math.sqrt(q) * KD | 0; } }
}
const REACH = .97; // farther from an edge the relief has its full height
let E = null;
/** whatever else is no lawn in the raster: the cells beside it are half a metre from it, the next ones a metre. Only where four cells in a row are not of one kind is there anything to do */
function grow(a, d, h) {
  const e = E ??= new Uint8Array(N * N), W = new Uint32Array(e.buffer), z = N >> 2; const PLAY = -.055 / UNIT | 0; for (let o = 0; o < N * N; o++) { const c = a[o]; e[o] = SOFT[c]; if (c === 12) h[o] = PLAY; }
  const put = (o, v) => { if (o >= 0 && o < N * N && e[o] && d[o] > v) d[o] = v; };
  for (let w = z; w < N * z; w++) { const c = W[w], u = W[w - z], l = W[w - 1], q = W[w - z - 1]; if (c === u && c === l && c === q && (c === 0 || c === 0x01010101)) continue;
    for (let o = w * 4; o < w * 4 + 4; o++) { const m = e[o]; if (m !== e[o - 1]) { if (m) { put(o, C1); put(o + 1, 2 * C1); } else { put(o - 1, C1); put(o - 2, 2 * C1); } } if (m !== e[o - N]) { if (m) { put(o, C1); put(o + N, 2 * C1); } else { put(o - N, C1); put(o - 2 * N, 2 * C1); } }
      if (m !== e[o - N - 1]) put(m ? o : o - N - 1, C2); if (e[o - 1] !== e[o - N]) put(e[o - 1] ? o - 1 : o - N, C2); } }
}
function tread(a, h, wear) {
  const w4 = wear && !(wear.byteOffset & 3) ? new Uint32Array(wear.buffer, wear.byteOffset, wear.length >> 2) : null; if (!wear) return;
  for (let q = 0; q < TILE - 1; q++) for (let p = 0; p < TILE - 1; p++) { const k = q * TILE + p; if (w4 && !(p & 3) && p < TILE - 4 && !w4[k >> 2] && !w4[k + TILE >> 2] && !wear[k + 4] && !wear[k + 4 + TILE]) { p += 3; continue; } const A = wear[k], D = wear[k + 1], E = wear[k + TILE], F = wear[k + TILE + 1]; if (A + D + E + F < 9) continue; // the four half-metre cells between four corners of the picture of wear
    for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) { const f = .25 + u * .5, g = .25 + v * .5, o = (q * 2 + 1 + v) * N + p * 2 + 1 + u, w = (A * (1 - f) + D * f) * (1 - g) + (E * (1 - f) + F * f) * g; if (w > 8 && SOFT[a[o]] === 1) h[o] = Math.min(h[o], -.075 * ss(20, 200, w) / UNIT); } }
}
/** S = solidsOf(T); soups = what is drawn of quads (city/soup.js, 27 floats each), planes = floors of the houses, sheets = triangles that a zone lays over the ground */
export function bakeRelief(T, a, S, soups, sheets, planes, hg, X, Z) {
  const d = new Uint8Array(N * N).fill(255), h = new Int8Array(N * N), B = FAR;
  const soft = (x, z) => x >= 0 && z >= 0 && x < TILE && z < TILE && SOFT[a[(z * 2 | 0) * N + (x * 2 | 0)]] === 1, near = new Float64Array(256); for (let k = 0; k < 256; k++) near[k] = k === 255 ? REACH * REACH : (k / KD) ** 2;
  // distance to a segment, for the cells within reach of it
  const seg = (ax, az, bx, bz) => { const ex = bx - ax, ez = bz - az, L = Math.sqrt(ex * ex + ez * ez), n = Math.max(1, Math.ceil(L / 4)), dx = ex / n, dz = ez / n, l = dx * dx + dz * dz || 1, il = 1 / l, len = Math.sqrt(l), nx = -dz * .6 / len, nz = dx * .6 / len;
    let was = soft(ax + nx, az + nz) || soft(ax - nx, az - nz); // is there lawn on either side, at the ends and in the middle of every piece
    for (let k = 0; k < n; k++) { const x0 = ax + dx * k, z0 = az + dz * k, x1 = x0 + dx, z1 = z0 + dz, mx = x0 + dx / 2, mz = z0 + dz / 2, now = soft(x1 + nx, z1 + nz) || soft(x1 - nx, z1 - nz), any = was || now || soft(mx + nx, mz + nz) || soft(mx - nx, mz - nz); was = now; if (any) strip(d, near, x0, z0, dx, dz, il, len); } };
  const ring = r => { const n = r.length; let x = r[n - 2], z = r[n - 1]; for (let i = 0; i < n; i += 2) { const u = r[i], v = r[i + 1]; seg(x, z, u, v); x = u; z = v; } };
  /** a box or a disc that wants level ground: nothing within .2 m of it */
  const level = (x, z, ux, uz, hl, hw, r) => { const far2 = (r + .2 + REACH) ** 2, e = r || Math.abs(ux) * hl + Math.abs(uz) * hw, f = r || Math.abs(uz) * hl + Math.abs(ux) * hw, m = REACH + .2; for (let j = Math.max(0, Math.ceil((z - f - m) / RES - .5)); j <= Math.min(N - 1, (z + f + m) / RES - .5); j++) for (let i = Math.max(0, Math.ceil((x - e - m) / RES - .5)); i <= Math.min(N - 1, (x + e + m) / RES - .5); i++) {
    const dx = (i + .5) * RES - x, dz = (j + .5) * RES - z; let a1 = 0, b1 = 0; if (!r) { a1 = Math.abs(dx * ux + dz * uz) - hl; b1 = Math.abs(dz * ux - dx * uz) - hw; if (a1 < 0) a1 = 0; if (b1 < 0) b1 = 0; } const l2 = r ? dx * dx + dz * dz : a1 * a1 + b1 * b1, o = j * N + i; if (l2 >= far2) continue; const q = (Math.sqrt(l2) - r - .2) * KD, w = q > 0 ? q | 0 : 0; if (w < d[o]) d[o] = w; } };
  for (const l of T.surfaces) if (!SOFT[l.code]) for (const p of l.polys) for (const r of p) ring(r);
  for (const H of T.houses) if (!H.gone) for (const r of H.rings) ring(r); for (const p of T.foreign || []) for (const r of p) ring(r);
  for (const o of T.over || []) ring(o.ring); for (const c of T.foot?.covers || []) ring(c.ring);
  for (let k = 0; k < S.n; k++) { const o = k * 8, D = S.D; if (D[o + 7] !== 0 && soft(D[o], D[o + 1])) level(D[o], D[o + 1], D[o + 2], D[o + 3], D[o + 4], D[o + 5], D[o + 6]); }
  // sheets, steps and pads that lie on the lawn, whoever has drawn them
  for (const s of soups) if (s) { const A = s.q.a; for (let o = 0; o < s.q.n; o += 27) { if (A[o + 13] < .9) continue; const x = (A[o] + A[o + 6]) / 2, z = (A[o + 2] + A[o + 8]) / 2; if (!soft(x, z)) continue; const w = A[o + 26], e = w >= 0 && w < T.houses.length ? planes[w] : null; const y = (A[o + 1] + A[o + 7]) / 2 + (e ? e.a + e.gx * x + e.gz * z : 0) - hg.y(x + X, z + Z); if (y < .05 || y > .6) continue;
    const ux = A[o + 3] - A[o], uz = A[o + 5] - A[o + 2], L = Math.hypot(ux, uz), W = Math.hypot(A[o + 9] - A[o], A[o + 11] - A[o + 2]); if (L > .05 && W > .05) level(x, z, ux / L, uz / L, L / 2, W / 2, 0); } }
  for (const s of sheets) if (s) { const P = s.p.a, I = s.i.a, Q = s.n.a; for (let k = 0; k < s.i.n; k += 3) { const u = I[k], v = I[k + 1], w = I[k + 2]; if (Q[u * 4 + 1] > 110) fill(d, N, RES, [[P[u * 3], P[u * 3 + 2], P[v * 3], P[v * 3 + 2], P[w * 3], P[w * 3 + 2]]], 0); } }
  // whatever else is no lawn in the raster (porches stamped into it): as far as its nearest cell
  grow(a, d, h);
  // where people walk and children play the ground lies lower than the turf
  tread(a, h, T.foot?.wear);
  // round trunks: how thick each is, by its height; how lively the ground is, every 8 m: the streets renewed lately are kept, old yards are not
  const tr = new Float32Array(T.trees.length); T.trees.forEach((t, i) => { tr[i] = t[3] === 4 ? 0 : t[3] === 1 ? .1 + t[2] * .012 : .06 + t[2] * .024; });
  const amp = new Uint8Array(65 * 65); for (let j = 0; j < 65; j++) for (let i = 0; i < 65; i++) { const x = X + i * 8, z = Z + j * 8; amp[j * 65 + i] = 255 * clamp((.55 + .6 * lump(x / 90, z / 90)) * (T.quarter && inQuarter(x, z) ? .6 : 1), 0, 1); }
  // the closed yards of the new houses are looked after
  let kept = null; for (const H of T.houses) if (!H.gone && H.lv > 12 && H.rings[0]) { kept ??= new Uint8Array(65 * 65); const r = H.rings[0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < r.length; k += 2) { x0 = Math.min(x0, r[k]); x1 = Math.max(x1, r[k]); z0 = Math.min(z0, r[k + 1]); z1 = Math.max(z1, r[k + 1]); }
    for (let j = Math.max(0, (z0 - 50) / 8 | 0); j <= Math.min(64, (z1 + 50) / 8); j++) for (let i = Math.max(0, (x0 - 50) / 8 | 0); i <= Math.min(64, (x1 + 50) / 8); i++) { const dx = Math.max(x0 - i * 8, 0, i * 8 - x1), dz = Math.max(z0 - j * 8, 0, j * 8 - z1), v = 255 * (1 - ss(32, 48, Math.sqrt(dx * dx + dz * dz))), o = j * 65 + i; if (v > kept[o]) kept[o] = v; } }
  return { d, h, tr, amp, kept, keys: T.treeKeys };
}

