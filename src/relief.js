// The small relief of the ground: bumps and hollows of the lawns, trodden dips, soil round old trunks, the lip along a kerb. ONE height function for everybody:
// the picture near the eye (relief-view.js), the wheels (jolt/layers.js), feet and falling bodies. No three, runs in the worker, in the page and in node.
//   worker:  bakeRelief() of city/relief-bake.js               what a tile has to know: how far it is to the next edge, dips, how strong
//   page:    const R = createRelief(q)                        q = src/city/query.js; the tiles carry what was baked as `relief`
//            R.at(x, z)         metres over the level lawn (0 where there is none): add it to whatever stands or rolls there
//            R.look(x, z, out)  the same with more: out = [height, bare earth 0…1, distance to the edge of the lawn]
//            R.block(i, j, hg)  the arrays of one 8 x 8 m piece of the near ground
// Everything flat stays flat: towards kerbs, paths, ditches, walls, doors, benches, posts and whatever a zone lays on the lawn the relief runs out to nothing, so a thing of
// tile data needs no change, and what stands on the lawn stands on level ground.
import { N, RES, TILE } from './city/sim.js';
export const FAR = 1.1, BLOCK = 8, STEP = .25, M = BLOCK / STEP, FADE = [15, 22];   // reach of the distances; side of a piece; its grid; metres from the eye where the relief sinks back into the flat sheet
export const UNIT = .0015, KD = 255 / FAR, SOFT = new Uint8Array(16); for (const c of [0, 10, 11, 12]) SOFT[c] = 1;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const hash = (x, z) => { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** value noise, 0…1, one lump a unit; never repeats */
export const lump = (x, z) => { const i = Math.floor(x), j = Math.floor(z); let f = x - i, g = z - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (hash(i, j) * (1 - f) + hash(i + 1, j) * f) * (1 - g) + (hash(i, j + 1) * (1 - f) + hash(i + 1, j + 1) * f) * g; };

// ---------------------------------------------------------------- the height function
export function createRelief(q) {
  const out = [0, 0, 0]; let sx = 0;
  /** distance to the edge of the lawn, below 0 outside: exact along straight edges, because the cells know their side */
  const edge = (t, R, x, z) => { const u = clamp(x / RES - .5, 0, N - 1.001), v = clamp(z / RES - .5, 0, N - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, o = j * N + i, a = t.raster, d = R.d, s = k => SOFT[a[k]] ? d[k] : -d[k]; sx = o; return ((s(o) * (1 - f) + s(o + 1) * f) * (1 - g) + (s(o + N) * (1 - f) + s(o + N + 1) * f) * g) / KD; };
  /** out: height over the level lawn, how bare, distance to the edge */
  function look(x, z, o = out) {
    o[0] = o[1] = 0; o[2] = -1; if (q.inCentre(x, z)) return o; const t = q.get(x, z), R = t && t.relief; if (!R) return o; const a = x - t.X, b = z - t.Z, e = o[2] = edge(t, R, a, b); if (e < .05) return o;
    const u = clamp(a / RES - .5, 0, N - 1.001), v = clamp(b / RES - .5, 0, N - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i, H = R.h, dip = ((H[k] * (1 - f) + H[k + 1] * f) * (1 - g) + (H[k + N] * (1 - f) + H[k + N + 1] * f) * g) * UNIT;
    const p = a / 8, r = b / 8, pi = Math.min(63, p | 0), ri = Math.min(63, r | 0), pf = p - pi, rf = r - ri, m = ri * 65 + pi, A = R.amp, amp = ((A[m] * (1 - pf) + A[m + 1] * pf) * (1 - rf) + (A[m + 65] * (1 - pf) + A[m + 66] * pf) * rf) / 255;
    const n1 = lump(x / 4.7, z / 4.7), n2 = lump(x / 1.63 + 91, z / 1.63), n3 = lump(x / .61, z / .61 + 37), worn = -dip / .075;
    // soil: a mound with roots like spokes in it, outside of it the hollow that the watering has left
    let soil = 0, up = 0; const D = t.D, c0 = Math.max(0, (a - 2) / 4 | 0), c1 = Math.min(127, (a + 2) / 4 | 0), d0 = Math.max(0, (b - 2) / 4 | 0), d1 = Math.min(127, (b + 2) / 4 | 0);
    for (let cj = d0; cj <= d1; cj++) for (let ci = c0; ci <= c1; ci++) { const c = cj * 128 + ci; for (let y = t.cells[c]; y < t.cells[c + 1]; y++) { const w = t.I[y]; if (w >= t.ntree || !R.tr[w]) continue; const dx = a - D[w * 8], dz = b - D[w * 8 + 1], l = Math.hypot(dx, dz), T = R.tr[w], far = T * 2.4 + .7; if (l > far + .6) continue;
      const an = Math.atan2(dz, dx), sp = .5 + .5 * Math.sin(an * 5 + w * 1.7 + 1.3 * Math.sin(an * 2 + w)), y0 = (.05 + T * .2) * (1 - ss(T * .8, far, l)) * (.55 + .6 * sp) - .035 * ss(far - .5, far, l) * (1 - ss(far, far + .6, l)); if (Math.abs(y0) > Math.abs(up)) up = y0; soil = Math.max(soil, 1 - ss(far * .55, far + .3, l)); } }
    const bare = o[1] = ss(.56, .70, .52 * lump(x / 6.3 + 7, z / 6.3) + .26 * lump(x / 1.31, z / 1.31 + 3) + .16 * n3 + .5 * worn + .42 * soil);
    const s = ss(.28, .95, e), lip = .032 * Math.exp(-(((e - .62) / .26) ** 2)) * n2 * 1.6;
    o[0] = clamp(s * (dip + up + amp * (.12 * (n1 - .5) * (1 - .5 * worn) + .075 * (n2 - .5) * (1 - .6 * worn) + .042 * (n3 - .5)) - .03 * bare * (1 - soil) + lip), -.16, .2); return o; }
  const at = (x, z) => look(x, z)[0];

  // -------------------------------------------------------------- one piece of the near ground
  const W = M + 3, E = new Float32Array(W * W), F = new Float32Array(W * W), G = new Float32Array(W * W), S = [0, 0];
  const COL = { 10: [118, 100, 60, 150], 11: [70, 58, 24, 110], 12: [120, 108, 88, 235] };
  const TUFTS = 9, BLADES = 5, MAX = TUFTS * BLOCK * BLOCK;
  /** i, j: the piece begins at i*8, j*8 metres. ox, oz: where the coordinates of the mesh begin. grass: with tufts and clods. null: no lawn there.
   *  pos: x, height of the terrain with the level lawn, z · nor (Int8) of the terrain · rise: relief and its two slopes · mark (Uint8): bare, how high in a blade, hue, – · mix: as the soft sheet · ground, all: how many corners of triangles; cut: cells where the flat sheet has to go */
  function block(i, j, hg, ox = 0, oz = 0, grass = true) {
    const x0 = i * BLOCK, z0 = j * BLOCK, t = q.get(x0 + 4, z0 + 4); if (!t || !t.relief || q.inCentre(x0 + 4, z0 + 4)) return null; const ax = x0 - t.X, az = z0 - t.Z, a = t.raster; let any = false;
    for (let v = 0; v < 16 && !any; v++) for (let u = 0; u < 16; u++) if (SOFT[a[(az * 2 + v) * N + ax * 2 + u]]) { any = true; break; } if (!any) return null;
    for (let v = 0, k = 0; v < W; v++) for (let u = 0; u < W; u++, k++) { look(x0 + (u - 1) * STEP, z0 + (v - 1) * STEP); E[k] = out[0]; F[k] = out[1]; G[k] = out[2]; }
    const ok = new Uint8Array((M + 2) ** 2); let cells = 0; for (let v = 0; v < M + 2; v++) for (let u = 0; u < M + 2; u++) { const k = v * W + u; if (Math.min(G[k], G[k + 1], G[k + W], G[k + W + 1]) > .05) { ok[v * (M + 2) + u] = 1; if (u && v && u <= M && v <= M) cells++; } } if (!cells) return null;
    const n0 = (M + 1) ** 2, most = grass ? MAX * BLADES * 3 : 0, V = n0 + most, pos = new Float32Array(V * 3), nor = new Int8Array(V * 4), rise = new Float32Array(V * 3), mark = new Uint8Array(V * 4), mix = new Uint8Array(V * 4), idx = new Uint32Array(M * M * 6 + most), cut = new Uint8Array(M * M); let n = 0, c = 0;
    const code = (x, z) => a[clamp((z - t.Z) * 2 | 0, 0, N - 1) * N + clamp((x - t.X) * 2 | 0, 0, N - 1)];
    const vert = (x, z, y, gx, gz, m0, m1, m2, col, lx = 0, lz = 0) => { hg.slope(x, z, S); const sa = S[0] - lx, sb = S[1] - lz, m = 127 / Math.hypot(sa, 1, sb), o = n * 3, w = n * 4; pos[o] = x - ox; pos[o + 1] = hg.y(x, z) + .13; pos[o + 2] = z - oz; nor[w] = -sa * m; nor[w + 1] = m; nor[w + 2] = -sb * m; rise[o] = y; rise[o + 1] = gx; rise[o + 2] = gz; mark[w] = m0 * 255; mark[w + 1] = m1 * 255; mark[w + 2] = m2 * 255; if (col) mix.set(col, w); return n++; };
    for (let v = 0; v <= M; v++) for (let u = 0; u <= M; u++) { const k = (v + 1) * W + u + 1, x = x0 + u * STEP, z = z0 + v * STEP; vert(x, z, E[k], (E[k + 1] - E[k - 1]) / (2 * STEP), (E[k + W] - E[k - W]) / (2 * STEP), F[k], 0, 0, COL[code(x, z)]); }
    // the shorter diagonal of the bent quad: ridges stay ridges
    for (let v = 0; v < M; v++) for (let u = 0; u < M; u++) { const w = (v + 1) * (M + 2) + u + 1; if (!ok[w]) continue; const p = v * (M + 1) + u, k = (v + 1) * W + u + 1, r = p + M + 1; if (Math.abs(E[k] - E[k + W + 1]) <= Math.abs(E[k + 1] - E[k + W])) idx.set([p, r, r + 1, p, r + 1, p + 1], c); else idx.set([p, r, p + 1, p + 1, r, r + 1], c); c += 6;
      if (ok[w - 1] && ok[w + 1] && ok[w - M - 2] && ok[w + M + 2] && ok[w - M - 3] && ok[w - M - 1] && ok[w + M + 1] && ok[w + M + 3]) cut[v * M + u] = 1; }
    const ground = c;
    if (grass) for (let k = 0; k < MAX; k++) {
      const r = m => hash(i * 7919 + k * 31 + m * 131, j * 6271 + k * 17 + m * 57), x = x0 + r(1) * BLOCK, z = z0 + r(2) * BLOCK, u = clamp(Math.round((x - x0) / STEP) + 1, 1, W - 2), v = clamp(Math.round((z - z0) / STEP) + 1, 1, W - 2), b = F[v * W + u], e = G[v * W + u], cd = code(x, z); if (e < .06 || !SOFT[cd] || cd === 12) continue;
      const clump = lump(x / 2.3 + 5, z / 2.3), wild = lump(x / 11 + 3, z / 11), hue = clamp(.15 + 1.1 * lump(x / 7 + 1, z / 7) - .4 * r(3), 0, 1), y = look(x, z, [0, 0, 0])[0];
      if (b > .55) { if (r(4) > .3) continue; const s = .012 + .03 * r(5) * r(6), an = r(7) * 6.28, P = [0, 1, 2].map(m => [x + Math.cos(an + m * 2.1) * s, z + Math.sin(an + m * 2.1) * s]), top = [x + s * .3, z - s * .2]; for (let m = 0; m < 3; m++) { const A = P[m], C = P[(m + 1) % 3], lx = (A[0] + C[0]) / 2 - x, lz = (A[1] + C[1]) / 2 - z, L = Math.hypot(lx, lz) || 1; idx[c++] = vert(...C, y - .004, 0, 0, 1, 0, 0, COL[cd], lx / L, lz / L); idx[c++] = vert(...A, y - .004, 0, 0, 1, 0, 0, COL[cd], lx / L, lz / L); idx[c++] = vert(...top, y + s * 1.1, 0, 0, 1, 0, 0, COL[cd], lx / L * .5, lz / L * .5); } continue; } // a clod of earth
      // a tuft: blades that lean apart, taller in clumps and along the edges where no mower comes
      const edgy = 1 - ss(.1, .4, e), hi = (.03 + .055 * clump * clump + .07 * ss(.62, .9, clump) * wild + .035 * edgy) * (.6 + .8 * r(4)) * (1 - .7 * b); if (r(9) > .45 + .5 * clump + .5 * edgy - b * .6) continue; const an0 = r(5) * 6.28, wind = .25 + .5 * r(6);
      for (let m = 0; m < BLADES; m++) { const an = an0 + m * 2.4, c0 = Math.cos(an), s0 = Math.sin(an), l = hi * (.7 + .6 * r(20 + m)), out_ = l * (.35 + .55 * r(30 + m)), wd = .0035 + .004 * r(40 + m) + hi * .012, bx = x + c0 * .016, bz = z + s0 * .016, tx = bx + c0 * out_ + .4 * wind * l * .5, tz = bz + s0 * out_, lx = c0 * .5, lz = s0 * .5; idx[c++] = vert(bx - s0 * wd, bz + c0 * wd, y - .006, 0, 0, b, .02, hue, COL[cd], lx, lz); idx[c++] = vert(bx + s0 * wd, bz - c0 * wd, y - .006, 0, 0, b, .02, hue, COL[cd], lx, lz); idx[c++] = vert(tx, tz, y + l, 0, 0, b, 1, hue, COL[cd], lx, lz); } }
    return { i, j, n, ground, all: c, pos, nor, rise, mark, mix, idx, cut };
  }
  return { at, look, block, corners: (M + 1) ** 2 + MAX * BLADES * 3, bare: (M + 1) ** 2, indices: M * M * 6 + MAX * BLADES * 3, bareIndices: M * M * 6 };
}
