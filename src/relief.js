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
/** centre: createCentre() of relief-centre.js, the old centre has no tiles */
export function createRelief(q, centre = null) {
  const out = [0, 0, 0, 0, 0]; let sx = 0;
  /** distance to the edge of the lawn, below 0 outside: exact along straight edges, because the cells know their side */
  const edge = (t, R, x, z) => { const u = clamp(x / RES - .5, 0, N - 1.001), v = clamp(z / RES - .5, 0, N - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, o = j * N + i, a = t.raster, d = R.d, s = k => SOFT[a[k]] ? d[k] : -d[k]; sx = o; return ((s(o) * (1 - f) + s(o + 1) * f) * (1 - g) + (s(o + N) * (1 - f) + s(o + N + 1) * f) * g) / KD; };
  /** out: height over the level lawn, how bare, distance to the edge */
  function look(x, z, o = out) {
    o[0] = o[1] = 0; o[2] = -1; o[3] = o[4] = 0; if (q.inCentre(x, z)) return centre ? centre.look(x, z, o, shape, trunks) : o; const t = q.get(x, z), R = t && t.relief; if (!R) return o; const a = x - t.X, b = z - t.Z, e = o[2] = edge(t, R, a, b); if (e < .05) return o;
    const u = clamp(a / RES - .5, 0, N - 1.001), v = clamp(b / RES - .5, 0, N - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i, H = R.h, dip = ((H[k] * (1 - f) + H[k + 1] * f) * (1 - g) + (H[k + N] * (1 - f) + H[k + N + 1] * f) * g) * UNIT;
    const p = a / 8, r = b / 8, pi = Math.min(63, p | 0), ri = Math.min(63, r | 0), pf = p - pi, rf = r - ri, m = ri * 65 + pi, A = R.amp, amp = ((A[m] * (1 - pf) + A[m + 1] * pf) * (1 - rf) + (A[m + 65] * (1 - pf) + A[m + 66] * pf) * rf) / 255;
    // soil: a mound with roots like spokes in it, outside of it the hollow that the watering has left
    soil = up = 0; const D = t.D, c0 = Math.max(0, (a - 2) / 4 | 0), c1 = Math.min(127, (a + 2) / 4 | 0), d0 = Math.max(0, (b - 2) / 4 | 0), d1 = Math.min(127, (b + 2) / 4 | 0);
    for (let cj = d0; cj <= d1; cj++) for (let ci = c0; ci <= c1; ci++) { const c = cj * 128 + ci; for (let y = t.cells[c]; y < t.cells[c + 1]; y++) { const w = t.I[y]; if (w >= t.ntree || !R.tr[w]) continue; collar(a - D[w * 8], b - D[w * 8 + 1], R.tr[w], R.keys ? R.keys[w] : w); } }
    const kp = R.kept; return shape(x, z, o, e, dip, amp, kp ? ((kp[m] * (1 - pf) + kp[m + 1] * pf) * (1 - rf) + (kp[m + 65] * (1 - pf) + kp[m + 66] * pf) * rf) / 255 : 0); }
  let soil = 0, up = 0; const trunks = { reset: () => { soil = up = 0; }, collar: (dx, dz, T, w) => collar(dx, dz, T, w) };
  /** one trunk, dx, dz from it, T thick: a mound with roots like spokes in it, outside of it the hollow that the watering has left */
  const collar = (dx, dz, T, w) => { const l = Math.sqrt(dx * dx + dz * dz), far = T * 2.8 + .45; if (l > far + .6) return;
      const an = Math.atan2(dz, dx), sp = .5 + .5 * Math.sin(an * 5 + w * 1.7 + 1.3 * Math.sin(an * 2 + w)), y0 = Math.min(.17, .02 + T * .5) * (1 - ss(T * .7, far, l)) * (.45 + .75 * sp) - .045 * ss(far - .5, far, l) * (1 - ss(far, far + .6, l)); if (Math.abs(y0) > Math.abs(up)) up = y0; soil = Math.max(soil, 1 - ss(far * .55, far + .3, l)); };
  /** the height out of all that is known of a place: e distance to the edge, dip trodden down, amp how lively, kept 1 in the yard of a new house (13 floors and more): a third of the wear; the trunks have been put in by collar() before */
  function shape(x, z, o, e, dip, amp, kept = 0) { const n1 = lump(x / 4.7, z / 4.7), n2 = lump(x / 1.63 + 91, z / 1.63), n3 = lump(x / .61, z / .61 + 37), worn = -dip / .075 * (1 - .67 * kept), wx = x + 3.2 * (n2 - .5) + 1.1 * (n3 - .5), wz = z + 3.2 * (lump(x / 1.9, z / 1.9 + 53) - .5); dip *= 1 - .67 * kept; amp *= 1 - .3 * kept;
    const bare = o[1] = ss(.56, .76, .52 * lump(wx / 6.3 + 7, wz / 6.3) + .26 * lump(x / 1.31, z / 1.31 + 3) + .16 * n3 + .5 * worn + .42 * soil * (1 - .4 * kept) - .12 * kept); o[4] = soil;
    const s = ss(.28, .95, e), lip = .032 * Math.exp(-(((e - .62) / .26) ** 2)) * n2 * 1.6;
    o[0] = clamp(s * (dip + up + amp * (.23 * (n1 - .5) * (1 - .5 * worn) + .18 * (n2 - .5) * (1 - .6 * worn) + .05 * (n3 - .5)) - .035 * bare * (1 - soil) + lip), -.13, .2); return o; }

  const at = (x, z) => { const o = look(x, z); return o[3] ? 0 : o[0]; };

  // -------------------------------------------------------------- one piece of the near ground
  const W = M + 3, E = new Float32Array(W * W), F = new Float32Array(W * W), G = new Float32Array(W * W), Q = new Uint8Array(W * W), K = new Float32Array(W * W), S = [0, 0];
  /** which ground a corner belongs to: asked up to a third of a metre aside, so that two of them never meet in a line */
  const stray = (x, z, k) => (lump(x / .9 + k, z / .9 - k) - .5) * 1.3;
  const COL = { 10: [118, 100, 60, 150], 11: [70, 58, 24, 110], 12: [120, 108, 88, 235] };
  /** i, j: the piece begins at i*8, j*8 metres. ox, oz: where the coordinates of the mesh begin. null: no lawn there.
   *  pos: x, height of the terrain with the level lawn, z · nor (Int8) of the terrain · rise: relief and its two slopes · mark (Uint8): bare, 0 at the edge of the lawn … 1, soil round a trunk · mix: as the soft sheet · all: how many indices; drawn: cells that have ground here; cut: those
   *  where the flat sheet can go, if the pieces next to this one are drawn too · field: for every corner height with relief, distance to the edge, bare, relief: the blades of the grass are set by it */
  function block(i, j, hg, ox = 0, oz = 0) {
    const x0 = i * BLOCK, z0 = j * BLOCK, C = centre && q.inCentre(x0 + 4, z0 + 4), t = q.get(x0 + 4, z0 + 4); if (!C && (!t || !t.relief || q.inCentre(x0 + 4, z0 + 4))) return null; if (C) { hg = centre.hg; centre.piece(x0, z0); } const ax = C ? 0 : x0 - t.X, az = C ? 0 : z0 - t.Z, a = C ? null : t.raster; let any = !!C, own = false;
    for (let v = 0; v < 16 && !any; v++) for (let u = 0; u < 16; u++) if (SOFT[a[(az * 2 + v) * N + ax * 2 + u]]) { any = true; break; } if (!any) return null;
    for (let v = 0, k = 0; v < W; v++) for (let u = 0; u < W; u++, k++) { look(x0 + (u - 1) * STEP, z0 + (v - 1) * STEP); E[k] = out[0]; F[k] = out[1]; G[k] = out[2]; Q[k] = out[3]; K[k] = out[4]; if (out[3] && out[2] > .05) own = true; }
    const ok = new Uint8Array((M + 2) ** 2); let cells = 0; for (let v = 0; v < M + 2; v++) for (let u = 0; u < M + 2; u++) { const k = v * W + u; if (Math.min(G[k], G[k + 1], G[k + W], G[k + W + 1]) > .05 && !(Q[k] | Q[k + 1] | Q[k + W] | Q[k + W + 1])) { ok[v * (M + 2) + u] = 1; if (u && v && u <= M && v <= M) cells++; } } if (!cells && !own) return null;
    const V = (M + 1) ** 2, field = new Float32Array(M * M * 4), pos = new Float32Array(V * 3), nor = new Int8Array(V * 4), rise = new Float32Array(V * 3), mark = new Uint8Array(V * 4), mix = new Uint8Array(V * 4), idx = new Uint32Array(M * M * 6), cut = new Uint8Array(M * M), drawn = new Uint8Array(M * M); let n = 0, c = 0;
    const code = (x, z) => C ? 0 : a[clamp((z - t.Z) * 2 | 0, 0, N - 1) * N + clamp((x - t.X) * 2 | 0, 0, N - 1)];
    const vert = (x, z, y, gx, gz, m0, m1, m2, col) => { hg.slope(x, z, S); const sa = S[0], sb = S[1], m = 127 / Math.hypot(sa, 1, sb), o = n * 3, w = n * 4; pos[o] = x - ox; pos[o + 1] = hg.y(x, z) + .13; pos[o + 2] = z - oz; nor[w] = -sa * m; nor[w + 1] = m; nor[w + 2] = -sb * m; rise[o] = y; rise[o + 1] = gx; rise[o + 2] = gz; mark[w] = m0 * 255; mark[w + 1] = m1 * 255; mark[w + 2] = m2 * 255; if (col) mix.set(col, w); return n++; };
    for (let v = 0; v <= M; v++) for (let u = 0; u <= M; u++) { const k = (v + 1) * W + u + 1, x = x0 + u * STEP, z = z0 + v * STEP; vert(x, z, E[k], (E[k + 1] - E[k - 1]) / (2 * STEP), (E[k + W] - E[k - W]) / (2 * STEP), F[k], ss(.08, .7, G[k]), K[k], COL[code(x + stray(x, z, 3), z + stray(x, z, 71))]); if (u < M && v < M) { const o = (v * M + u) * 4; field[o] = pos[n * 3 - 2] + E[k]; field[o + 1] = code(x, z) === 12 ? -1 : G[k]; field[o + 2] = F[k]; field[o + 3] = Q[k] ? E[k] - .085 : E[k]; /* the lawns of the square lie a hand higher */ } }
    // the shorter diagonal of the bent quad: ridges stay ridges
    for (let v = 0; v < M; v++) for (let u = 0; u < M; u++) { const w = (v + 1) * (M + 2) + u + 1; if (!ok[w]) continue; drawn[v * M + u] = 1; const p = v * (M + 1) + u, k = (v + 1) * W + u + 1, r = p + M + 1; if (Math.abs(E[k] - E[k + W + 1]) <= Math.abs(E[k + 1] - E[k + W])) idx.set([p, r, r + 1, p, r + 1, p + 1], c); else idx.set([p, r, p + 1, p + 1, r, r + 1], c); c += 6;
      if (ok[w - 1] && ok[w + 1] && ok[w - M - 2] && ok[w + M + 2] && ok[w - M - 3] && ok[w - M - 1] && ok[w + M + 1] && ok[w + M + 3]) cut[v * M + u] = 1; }
    return { i, j, n, all: c, pos, nor, rise, mark, mix, idx, cut, drawn, field };
  }
  return { at, look, block, centre, corners: (M + 1) ** 2, indices: M * M * 6 };
}
