// What a tile has to know for the relief of its lawns (src/relief.js): how far every half metre is from the next edge or thing, where the ground is trodden down, how thick the trunks are.
import { fill, N, RES, TILE } from './sim.js'; import { inQuarter } from './zones/index.js'; import { FAR, UNIT, KD, SOFT, clamp, ss, lump } from '../relief.js';
// loops of their own, so that the compiler makes something of them
const C1 = Math.round(RES * KD), C2 = Math.round(RES * KD * Math.SQRT2);
/** the reach is two cells, so every cell looks round once: straight neighbours at one and two cells, the diagonal ones; runs of open lawn are stepped over eight at a time */
function edges(e) {
  const W = new Uint32Array(e.buffer), z = N >> 2; for (let j = 2; j < N - 2; j++) { const r = j * N; for (let i = 0; i < N; i += 4) { const w = r + i >> 2; if (W[w] === 0) continue; // no lawn in these four
    // nothing but open lawn round these four: nothing to do
    if ((W[w] & W[w - z] & W[w + z] & W[w - 2 * z] & W[w + 2 * z] & W[w - 1] & W[w + 1]) >>> 0 === 0xffffffff) continue;
    for (let o = r + i; o < r + i + 4; o++) { let v = e[o]; if (v <= C1) continue; if (!e[o - 1] || !e[o + 1] || !e[o - N] || !e[o + N]) v = C1; else if (v > C2 && (!e[o - N - 1] || !e[o - N + 1] || !e[o + N - 1] || !e[o + N + 1])) v = C2; else if (v > 2 * C1 && (!e[o - 2] || !e[o + 2] || !e[o - 2 * N] || !e[o + 2 * N])) v = 2 * C1; F2[o - r] = v; } 
    for (let o = r + i; o < r + i + 4; o++) if (F2[o - r]) { OUT[o] = F2[o - r]; F2[o - r] = 0; } } }
}
const F2 = new Uint8Array(N);
let E = null, OUT = null;
function grow(a, d) { const e = E ??= new Uint8Array(N * N); for (let o = 0; o < N * N; o++) e[o] = SOFT[a[o]] === 1 ? d[o] : 0; for (let k = 0; k < N; k++) { const q = (N - 1) * N + k; e[k] = Math.min(e[k], d[k]); e[q] = Math.min(e[q], d[q]); } OUT = d; edges(e); }
function tread(a, h, wear) {
  const PLAY = -.055 / UNIT | 0, w4 = wear && !(wear.byteOffset & 3) ? new Uint32Array(wear.buffer, wear.byteOffset, wear.length >> 2) : null; for (let o = 0; o < N * N; o++) if (a[o] === 12) h[o] = PLAY; if (!wear) return;
  for (let q = 0; q < TILE - 1; q++) for (let p = 0; p < TILE - 1; p++) { const k = q * TILE + p; if (w4 && !(p & 3) && p < TILE - 4 && !w4[k >> 2] && !w4[k + TILE >> 2] && !wear[k + 4] && !wear[k + 4 + TILE]) { p += 3; continue; } const A = wear[k], D = wear[k + 1], E = wear[k + TILE], F = wear[k + TILE + 1]; if (A + D + E + F < 9) continue; // the four half-metre cells between four corners of the picture of wear
    for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) { const f = .25 + u * .5, g = .25 + v * .5, o = (q * 2 + 1 + v) * N + p * 2 + 1 + u, w = (A * (1 - f) + D * f) * (1 - g) + (E * (1 - f) + F * f) * g; if (w > 8 && SOFT[a[o]] === 1) h[o] = Math.min(h[o], -.075 * ss(20, 200, w) / UNIT); } }
}
/** S = solidsOf(T); soups = what is drawn of quads (city/soup.js, 27 floats each), planes = floors of the houses, sheets = triangles that a zone lays over the ground */
export function bakeRelief(T, a, S, soups, sheets, planes, hg, X, Z) {
  const d = new Uint8Array(N * N).fill(255), h = new Int8Array(N * N), B = FAR;
  const soft = (x, z) => x >= 0 && z >= 0 && x < TILE && z < TILE && SOFT[a[(z * 2 | 0) * N + (x * 2 | 0)]] === 1, near = new Float64Array(256); for (let k = 0; k < 256; k++) near[k] = k === 255 ? B * B : (k / KD) ** 2;
  // distance to a segment, for the cells within reach of it
  const seg = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 3)); for (let k = 0; k < n; k++) { const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, dx = (bx - ax) / n, dz = (bz - az) / n, l = dx * dx + dz * dz || 1, il = 1 / l, sl = .6 / Math.sqrt(l), nx = -dz * sl, nz = dx * sl;
    if (!(soft(x0 + nx, z0 + nz) || soft(x0 - nx, z0 - nz) || soft(x0 + dx / 2 + nx, z0 + dz / 2 + nz) || soft(x0 + dx / 2 - nx, z0 + dz / 2 - nz) || soft(x0 + dx + nx, z0 + dz + nz) || soft(x0 + dx - nx, z0 + dz - nz))) continue; // no lawn on either side
    const i0 = Math.max(0, Math.ceil((Math.min(x0, x0 + dx) - B) / RES - .5)), i1 = Math.min(N - 1, Math.floor((Math.max(x0, x0 + dx) + B) / RES - .5)), j0 = Math.max(0, Math.ceil((Math.min(z0, z0 + dz) - B) / RES - .5)), j1 = Math.min(N - 1, Math.floor((Math.max(z0, z0 + dz) + B) / RES - .5));
    for (let j = j0; j <= j1; j++) for (let i = i0, o = j * N + i0; i <= i1; i++, o++) { const px = (i + .5) * RES - x0, pz = (j + .5) * RES - z0, w = (px * dx + pz * dz) * il, t = w < 0 ? 0 : w > 1 ? 1 : w, u = px - dx * t, v = pz - dz * t, q = u * u + v * v; if (q < near[d[o]]) d[o] = Math.sqrt(q) * KD | 0; } } };
  const ring = r => { for (let i = 0, p = r.length - 2; i < r.length; p = i, i += 2) seg(r[p], r[p + 1], r[i], r[i + 1]); };
  /** a box or a disc that wants level ground: nothing within .2 m of it */
  const level = (x, z, ux, uz, hl, hw, r) => { const e = r || Math.abs(ux) * hl + Math.abs(uz) * hw, f = r || Math.abs(uz) * hl + Math.abs(ux) * hw, m = B + .2; for (let j = Math.max(0, Math.ceil((z - f - m) / RES - .5)); j <= Math.min(N - 1, (z + f + m) / RES - .5); j++) for (let i = Math.max(0, Math.ceil((x - e - m) / RES - .5)); i <= Math.min(N - 1, (x + e + m) / RES - .5); i++) {
    const dx = (i + .5) * RES - x, dz = (j + .5) * RES - z, q = r ? Math.hypot(dx, dz) - r : Math.hypot(Math.max(0, Math.abs(dx * ux + dz * uz) - hl), Math.max(0, Math.abs(dz * ux - dx * uz) - hw)), w = Math.max(0, q - .2) * KD | 0, o = j * N + i; if (w < d[o]) d[o] = w; } };
  for (const l of T.surfaces) if (!SOFT[l.code]) for (const p of l.polys) for (const r of p) ring(r);
  for (const H of T.houses) if (!H.gone) for (const r of H.rings) ring(r); for (const p of T.foreign || []) for (const r of p) ring(r);
  for (const o of T.over || []) ring(o.ring); for (const c of T.foot?.covers || []) ring(c.ring);
  for (let k = 0; k < S.n; k++) { const o = k * 8, D = S.D; if (D[o + 7] !== 0 && soft(D[o], D[o + 1])) level(D[o], D[o + 1], D[o + 2], D[o + 3], D[o + 4], D[o + 5], D[o + 6]); }
  // sheets, steps and pads that lie on the lawn, whoever has drawn them
  for (const s of soups) if (s) { const A = s.q.a; for (let o = 0; o < s.q.n; o += 27) { if (A[o + 13] < .9) continue; const x = (A[o] + A[o + 6]) / 2, z = (A[o + 2] + A[o + 8]) / 2; if (!soft(x, z)) continue; const w = A[o + 26], e = w >= 0 && w < T.houses.length ? planes[w] : null; const y = (A[o + 1] + A[o + 7]) / 2 + (e ? e.a + e.gx * x + e.gz * z : 0) - hg.y(x + X, z + Z); if (y < .05 || y > .6) continue;
    const ux = A[o + 3] - A[o], uz = A[o + 5] - A[o + 2], L = Math.hypot(ux, uz), W = Math.hypot(A[o + 9] - A[o], A[o + 11] - A[o + 2]); if (L > .05 && W > .05) level(x, z, ux / L, uz / L, L / 2, W / 2, 0); } }
  for (const s of sheets) if (s) { const P = s.p.a, I = s.i.a, Q = s.n.a; for (let k = 0; k < s.i.n; k += 3) { const u = I[k], v = I[k + 1], w = I[k + 2]; if (Q[u * 4 + 1] > 110) fill(d, N, RES, [[P[u * 3], P[u * 3 + 2], P[v * 3], P[v * 3 + 2], P[w * 3], P[w * 3 + 2]]], 0); } }
  // whatever else is no lawn in the raster (porches stamped into it): as far as its nearest cell
  grow(a, d);
  // where people walk and children play the ground lies lower than the turf
  tread(a, h, T.foot?.wear);
  // round trunks: how thick each is, by its height; how lively the ground is, every 8 m: the streets renewed lately are kept, old yards are not
  const tr = new Float32Array(T.trees.length); T.trees.forEach((t, i) => { tr[i] = t[3] === 4 ? 0 : t[3] === 1 ? .1 + t[2] * .012 : .06 + t[2] * .024; });
  const amp = new Uint8Array(65 * 65); for (let j = 0; j < 65; j++) for (let i = 0; i < 65; i++) { const x = X + i * 8, z = Z + j * 8; amp[j * 65 + i] = 255 * clamp((.55 + .6 * lump(x / 90, z / 90)) * (T.quarter && inQuarter(x, z) ? .6 : 1), 0, 1); }
  return { d, h, tr, amp };
}

