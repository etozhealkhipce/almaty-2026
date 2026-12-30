// Where two surfaces of the ground meet. ONE table of rules for the tiles, the old centre, the zones and the square; docs/EDGES.md says what each edge looks like in the city.
// No three; runs in the worker, in the page and in node.
//   ruleOf(a, b)                    a: what is laid (class), b: surface code beside it → {stone, soil} or null: no edge of its own
//   runs(...)                       walks along an edge and gives the stretches that have one rule, by the raster on its far side
//   soilIn(D, u, v, y, ox, oz)      page: soil, dust, crumbs and blades of one cell of 8 m, for the one mesh near the eye (edges-view.js)
//   topAt(K, V, x, z)               metres over the level lawn: garden kerb and the soil behind it, 0 elsewhere. Picture, wheels and feet have it from here
// The stones themselves are those of kerb.js (kind 4 of its edges); from afar an edge is a bar, two quads a stretch.
import { KCELL, GARDEN, stone, garden, idOf } from './kerb.js';
const { floor, max, min, round, sqrt } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hash = (a, b, k) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

// ---------------------------------------------------------------- the rules
const GREEN = { 0: 1, 10: 1, 11: 1 }, LOOSE = { 6: 1, 7: 1, 12: 1 };
export const green = c => GREEN[c] === 1;
/** kinds of soil along a line, numbers of ROWS: BED behind a garden kerb, KERB behind the stone of a road, LIP behind that of a ditch, CRUMB the broken edge of yard asphalt, SOFT two kinds of soil, FOOT at a slab or the strip along a wall, BANK down to a road without a kerb, LOW earth over the end of its asphalt */
export const BED = 1, KERB = 2, LIP = 3, CRUMB = 4, SOFT = 5, FOOT = 6, BANK = 7, LOW = 8;
const G = { stone: 4, soil: BED };
/** laid surface → what lies beside it → its edge. `green` lawn, wood, steppe · `loose` gravel, scree, ballast, dirt road · 8 playground */
export const RULES = {
  paving:  { green: G, loose: G, 8: G, 4: G, 1: { stone: -1 } },            // pavement, path, square, paved yard: a garden kerb; 4: the last hand of lawn before a wall
  play:    { green: G },                            // playground: the same kerb
  sheet:   { green: { soil: CRUMB } },              // asphalt of a yard: crumbled away
  slab:    { green: { soil: FOOT } },               // concrete walk, slab over a ditch, platform of a stop, strip along a wall
  loose:   { green: { soil: SOFT } },               // gravel, scree, ballast: no line at all
  dirt:    { green: { soil: BANK }, 12: { soil: BANK }, 7: { soil: BANK }, 8: { soil: BANK } },            // dirt road, a hand lower than the grass
  open:    { green: { soil: BANK }, loose: { soil: BANK }, 6: { soil: LOW }, 2: { stone: -1 }, 8: { stone: -1 } }, // asphalt without a kerb; to paving a stone flush with it
  kerb:    { green: { soil: KERB } },               // behind the stones of a road
  lip:     { green: { soil: LIP } } };              // behind the stones of a ditch
// Resolve surface groups once, not at every half-metre sample along each edge.
const byCode = Object.fromEntries(Object.entries(RULES).map(([name, r]) => [name, Array.from({ length: 13 }, (_, b) => r[b] || (GREEN[b] ? r.green : LOOSE[b] ? r.loose : null) || null)]));
export const ruleOf = (a, b) => byCode[a]?.[b] ?? null;

/** walks from A to B in steps of half a metre; f(x, z) → rule of the place or null. put(ax, az, bx, bz, rule) for every stretch with one rule. A single step that says nothing (null, `soft`) between two that do is a corner of the raster and is filled */
export function runs(ax, az, bx, bz, f, put) {
  const dx = bx - ax, dz = bz - az, L = sqrt(dx * dx + dz * dz); if (L < .04) return; const n = max(1, round(L * 2)); let from = 0, was = f(ax + dx * .5 / n, az + dz * .5 / n); if (n === 1) { if (was) put(ax, az, bx, bz, was); return; }
  const at = i => f(ax + dx * (i + .5) / n, az + dz * (i + .5) / n); let next = at(1); if (!was) was = next;
  for (let i = 1; i <= n; i++) { let now = i < n ? next : null; if (i < n) { next = i + 1 < n ? at(i + 1) : null; if (!now && was && (i + 1 === n || next === was)) now = was; if (now === was) continue; }
    if (was) put(from ? ax + dx * from / n : ax, from ? az + dz * from / n : az, i < n ? ax + dx * i / n : bx, i < n ? az + dz * i / n : bz, was); from = i; was = now; }
}

// ---------------------------------------------------------------- soil and grass near the eye
// Rows across the line: [metres from the line into the green side, height over the level lawn, how much of the ground it covers (over .5: closed), tone: 0 dark soil … 1 pale dust, 2 crumbs of asphalt]
const lawn = b => [[b - .015, .028, 1.55, 0], [b + .07, .024, 1.35, .15], [b + .19, .012, .84, .35], [b + .40, .003, .1, .5]];
const ROWS = { [BED]: [[-.11, .003, .05, 1], [-.035, .005, .72, .9], [.002, .009, 1.2, .5], ...lawn(GARDEN.w)], [KERB]: lawn(.17), [LIP]: lawn(.13),
  [CRUMB]: [[-.30, .031, .0, 1], [-.10, .033, .64, 1.15], [.004, .031, 1.3, 1.4], [.05, .013, 1.4, 1.3], [.20, .012, .95, .7], [.46, .003, .05, .5]],
  [SOFT]: [[-.42, .003, .0, 1], [-.18, .009, .78, .9], [0, .011, 1.35, .8], [.18, .010, .8, .7], [.42, .003, .0, .5]],
  [LOW]: [[-.55, -.127, .0, 1], [-.2, -.120, .8, .9], [0, -.108, 1.3, .9], [.2, -.100, .8, .8], [.5, -.108, .0, .8]],
  [FOOT]: [[.003, .015, 1.5, 0], [.08, .016, 1.25, .2], [.21, .009, .8, .4], [.42, .003, .05, .5]],
  [BANK]: [[-.60, -.105, .05, 1], [-.20, -.098, .9, .9], [-.10, -.075, 1.4, .7], [-.01, .016, 1.4, .4], [.16, .012, .9, .5], [.42, .003, .05, .5]] };
/** tufts to a metre, and where they have their foot: [how many, from, to] metres from the line */
const BLADES = { [BED]: [9, .10, .26], [KERB]: [8, .19, .36], [LIP]: [8, .15, .32], [CRUMB]: [6, .02, .30], [SOFT]: [3, -.14, .3], [FOOT]: [8, .03, .22], [BANK]: [5, .02, .3], [LOW]: [0, 0, 0] };
const STEP = .55;
/** V: packEdges() of the lines of soil. kind of a line: bits 2… of its last number, bit 1: the green side is the other one */
export const soilKind = f => f >> 2, soilBits = k => k * 4;
/** the corner of a line where two pieces meet: unit vector to the green side and how much longer it is there */
const bend = (E, k, first, end, o) => { const a = k * 8, sg = E[a + 7] & 2 ? 1 : -1; let ex = E[a + 2] - E[a], ez = E[a + 3] - E[a + 1], L = sqrt(ex * ex + ez * ez) || 1; ex /= L; ez /= L; let nx = -ez * sg, nz = ex * sg; o[2] = 1; const p = end ? a + 8 : a - 8;
  if (p >= first * 8 && p < E.length && E[p + 6] === first && E[p + 7] === E[a + 7]) { let gx = E[p + 2] - E[p], gz = E[p + 3] - E[p + 1]; const l = sqrt(gx * gx + gz * gz) || 1, mx = nx - gz / l * sg, mz = nz + gx / l * sg, r = sqrt(mx * mx + mz * mz); if (r > .5) { o[2] = min(1.6, 2 / r); nx = mx / r; nz = mz / r; } } o[0] = nx; o[1] = nz; return o; };

/** one cell: pos, nor (Int8), aV (Uint8): how much it covers (of 2), tone (of 2), 0 ground … 1 tip of a blade, its colour · idx. y(x, z): terrain; blades only where `grass` */
export function soilIn(D, u, v, y, ox, oz) {
  const i0 = floor((u * KCELL - D.X) / KCELL), j0 = floor((v * KCELL - D.Z) / KCELL); if (i0 < 0 || j0 < 0 || i0 >= D.nx || j0 >= D.nz) return null; const q = j0 * D.nx + i0; if (D.c[q] === D.c[q + 1]) return null;
  const { E, X, Z } = D, pos = [], nor = [], tint = [], idx = [], x0 = u * KCELL - X, z0 = v * KCELL - Z, A = [0, 0, 1], B = [0, 0, 1], mx = x0 + X + 4, mz = z0 + Z + 4, sx = (y(mx + 2, mz) - y(mx - 2, mz)) / 4, sz = (y(mx, mz + 2) - y(mx, mz - 2)) / 4; let n = 0;
  const put = (x, h, z, nx, ny, nz, a, b, c, d) => { pos.push(x + X - ox, h, z + Z - oz); nor.push(nx * 127, ny * 127, nz * 127, 0); tint.push(clamp(a * 127, 0, 255), clamp(b * 127, 0, 255), c * 255, d * 255); return n++; };
  for (let e = D.c[q]; e < D.c[q + 1]; e++) { const k = D.I[e], a = k * 8, ax = E[a], az = E[a + 1], dx = E[a + 2] - ax, dz = E[a + 3] - az, L = sqrt(dx * dx + dz * dz), f = E[a + 7], kind = f >> 2, R = ROWS[kind], first = E[a + 6]; if (!R || L < .03) continue;
    const m = max(1, round(L / STEP)), W = D.W[k] / 255, ends = [first === k, E[a + 14] !== first || a + 8 >= E.length]; bend(E, k, first, false, A); bend(E, k, first, true, B);
    for (let i = 0; i < m; i++) { const t = (i + .5) / m, cx = ax + dx * t, cz = az + dz * t; if (cx < x0 || cz < z0 || cx >= x0 + KCELL || cz >= z0 + KCELL) continue; const o = n, r = R.length;
      for (let g = 0; g < 2; g++) { const s = (i + g) / m, px = ax + dx * s, pz = az + dz * s, tip = s === 0 && ends[0] || s === 1 && ends[1]; let nx = A[0] + (B[0] - A[0]) * s, nz = A[1] + (B[1] - A[1]) * s, w = s === 0 ? A[2] : s === 1 ? B[2] : 1; if (s > 0 && s < 1) { nx = -dz / L * (f & 2 ? 1 : -1); nz = dx / L * (f & 2 ? 1 : -1); }
        const hx = round((px + X) * 20), hz = round((pz + Z) * 20);
        for (let c = 0; c < r; c++) { const [d, h, cov, tone] = R[c], out = c === 0 || c === r - 1, j = (hash(hx, hz, 20 + c) - .5) * (out ? .22 : .05) * (cov < 1 ? 1 : .2), D_ = (d + j) * w, x = px + nx * D_, z = pz + nz * D_, p = R[max(0, c - 1)], l = R[min(r - 1, c + 1)], sl = clamp((l[1] - p[1]) / max(.05, l[0] - p[0]), -.6, .6), vx = -sx - nx * sl, vz = -sz - nz * sl, vl = 1 / sqrt(vx * vx + 1 + vz * vz);
          put(x, y(x + X, z + Z) + .13 + h, z, vx * vl, vl, vz * vl, (cov + (out ? 0 : (hash(hx, hz, 40 + c) - .5) * .3) + (W - .6) * .25 * (cov < 1.2 ? 1 : 0)) * (tip && cov < 1.3 ? .5 : 1), tone, 0, 0); } }
      // which way round: seen from above
      const [P0, P1, P2] = [o, o + r, o + 1].map(q => q * 3), up = (pos[P1 + 2] - pos[P0 + 2]) * (pos[P2] - pos[P0]) - (pos[P1] - pos[P0]) * (pos[P2 + 2] - pos[P0 + 2]) > 0;
      for (let c = 0; c + 1 < r; c++) { if (c === 2 && kind === BED) continue; /* there is the stone */ const p = o + c, s = p + r; if (up) idx.push(p, s, p + 1, p + 1, s, s + 1); else idx.push(p, p + 1, s, p + 1, s + 1, s); } }
    // ---- grass that no mower reaches: its foot stands in the soil, it leans out over the stone
    const T = BLADES[kind], nx = -dz / L * (f & 2 ? 1 : -1), nz = dx / L * (f & 2 ? 1 : -1), N = floor(L * T[0] + hash(round(ax * 20), round(az * 20), 5));
    for (let i = 0; i < N; i++) { const wx = round((ax + X) * 20) * 31 + i, wz = round((az + Z) * 20), s = (i + hash(wx, wz, 1)) / N, bx = ax + dx * s, bz = az + dz * s; if (bx < x0 || bz < z0 || bx >= x0 + KCELL || bz >= z0 + KCELL) continue;
      // in patches: thick here, bare soil there
      const px = (bx + X) * .8, pz = (bz + Z) * .8, clump = .5 * hash(floor(px), floor(pz), 9) + .5 * hash(floor(px * 2.3), floor(pz * 2.3), 10), h1 = hash(wx, wz, 2); if (h1 > .25 + 1.1 * clump) continue; const d = T[1] + (T[2] - T[1]) * hash(wx, wz, 3), wild = hash(wx, wz, 4), H = (.05 + .07 * wild + .10 * clump * h1) * (kind === SOFT ? .7 : 1), b = 3 + floor(hash(wx, wz, 6) * 3), tone = hash(wx, wz, 7);
      for (let g = 0; g < b; g++) { const r = c => hash(wx + g * 977, wz, 11 + c), fx = bx + nx * d + (r(0) - .5) * .05, fz = bz + nz * d + (r(1) - .5) * .05, y0 = y(fx + X, fz + Z) + .13 + .004, h = H * (.6 + .7 * r(2)), over = kind === SOFT ? r(3) - .5 : .25 + .75 * r(3), an = r(4) * 6.283, lx = (-nx * over + Math.cos(an) * .45) * h, lz = (-nz * over + Math.sin(an) * .45) * h, w = .0022 + h * .018, l = sqrt(lx * lx + lz * lz) || 1, qx = -lz / l * w, qz = lx / l * w, o = n;
        put(fx - qx, y0, fz - qz, 0, 1, 0, 2, 0, 0, .1 + .9 * tone); put(fx + qx, y0, fz + qz, 0, 1, 0, 2, 0, 0, .1 + .9 * tone); put(fx + lx * .42 - qx * .8, y0 + h * .68, fz + lz * .42 - qz * .8, 0, 1, 0, 2, 0, .6, .1 + .9 * tone); put(fx + lx * .42 + qx * .8, y0 + h * .68, fz + lz * .42 + qz * .8, 0, 1, 0, 2, 0, .6, .1 + .9 * tone); put(fx + lx * 1.15, y0 + h * (.95 - .35 * over * r(5)), fz + lz * 1.15, 0, 1, 0, 2, 0, 1, .1 + .9 * tone);
        idx.push(o, o + 1, o + 3, o, o + 3, o + 2, o + 2, o + 3, o + 4); } } }
  return n ? { n, pos: new Float32Array(pos), nor: new Int8Array(nor), tint: new Uint8Array(tint), idx: new Uint32Array(idx) } : null; }

// ---------------------------------------------------------------- what a wheel or a foot meets
/** K, V: packEdges() of the stones and of the soil of one field; x, z in its coordinates. 0 … .06 m over the level lawn */
export function topAt(K, V, x, z) {
  const i = floor(x / KCELL), j = floor(z / KCELL); if (i < 0 || j < 0 || i >= K.nx || j >= K.nz) return 0; const q = j * K.nx + i; let best = 0;
  for (let e = K.c[q], E = K.E; e < K.c[q + 1]; e++) { const k = K.I[e], a = k * 8; if (!(E[a + 7] & 4)) continue; const dx = E[a + 2] - E[a], dz = E[a + 3] - E[a + 1], px = x - E[a], pz = z - E[a + 1], L2 = dx * dx + dz * dz, s = px * dx + pz * dz; if (s < 0 || s > L2) continue; const L = sqrt(L2), w = (pz * dx - px * dz) / L * (E[a + 7] & 2 ? 1 : -1); if (w < -.002 || w > GARDEN.w + .002) continue;
    const N = max(1, round(E[a + 5])), id = idOf(K, E[a + 6]), S = garden(stone(id, min(N - 1, floor((E[a + 4] + s / L) / E[a + 5] * N)), K.W[k] / 255), id); return GARDEN.top - .13 + clamp(S.lift, .143 - GARDEN.top, GARDEN.cap); }
  if (V) for (let e = V.c[q], E = V.E; e < V.c[q + 1]; e++) { const a = V.I[e] * 8, f = E[a + 7], kind = f >> 2; if (kind > LIP && kind !== FOOT) continue; const b = kind === BED ? GARDEN.w : kind === KERB ? .17 : kind === LIP ? .13 : 0, dx = E[a + 2] - E[a], dz = E[a + 3] - E[a + 1], px = x - E[a], pz = z - E[a + 1], L2 = dx * dx + dz * dz, s = px * dx + pz * dz; if (s < 0 || s > L2) continue; const w = (pz * dx - px * dz) / sqrt(L2) * (f & 2 ? 1 : -1) - b; if (w < 0 || w > .3) continue;
    const h = (w < .07 ? .026 : w < .19 ? .024 - .012 * (w - .07) / .12 : .012 * (.3 - w) / .11) * (kind === FOOT ? .6 : 1); if (h > best) best = h; }
  return best; }
