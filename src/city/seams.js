// The edges of a tile (worker): finds where paving, yard sheets, slabs, gravel, kerbs and ditches meet the green ground and says what stands there, by the table of src/edges.js.
//   seams(T, a, X, Z, bar)   a: raster of the tile. bar(…) draws the bar from afar and notes the garden kerb for the near stones (lip() of ground.js). Leaves T.soil: the lines for the soil near the eye
//   walls(T, a, L, X, Z)     L: the concrete strips along the houses, as slopes.js lays them
//   turned(T, sheet)         the paving of a street runs with the street: its direction goes into every triangle of the sheet
import { Edges } from '../kerb.js'; import { ruleOf, runs, soilBits, green, BED } from '../edges.js'; import { Buf } from './soup.js'; import { N, TILE } from './sim.js';
const OFF = .4, area = r => { let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1]; return a; };
const rim = (a, b) => a <= .011 && b <= .011 || a >= TILE - .011 && b >= TILE - .011;
/** a crossing keeps its lowered kerb and its paving to itself */
import { nearCuts, lowered } from './crossings.js';

export function seams(T, a, X, Z, bar) {
  T.flush = []; // stones level with the asphalt: drawn, but no kerb to bump into; tools/city/edges.mjs reads them
  const S = T.soil = new Edges(), code = (x, z) => x < 0 || z < 0 || x >= TILE || z >= TILE ? -1 : a[(z * 2 | 0) * N + (x * 2 | 0)];
  const clear = (x, z) => !T.cuts || lowered(nearCuts(T.cuts, x, z), x, z, .165) >= .165;
  // road edges by 4 m cell: the paving of a zone may end inside the asphalt, far from them
  let roads; const roadEdge = (x, z) => {
    if (!roads) { roads = new Map(); for (const l of T.surfaces) if (l.code === 1) for (const p of l.polys) for (const r of p) for (let i = 0, n = r.length; i < n; i += 2) { const ax = r[i], az = r[i + 1], bx = r[(i + 2) % n], bz = r[(i + 3) % n]; for (let v = (Math.min(az, bz) - .7) >> 2; v <= (Math.max(az, bz) + .7) >> 2; v++) for (let u = (Math.min(ax, bx) - .7) >> 2; u <= (Math.max(ax, bx) + .7) >> 2; u++) { const k = v * 4096 + u; if (!roads.has(k)) roads.set(k, []); roads.get(k).push(ax, az, bx - ax, bz - az); } } }
    const s = roads.get((z >> 2) * 4096 + (x >> 2)); if (s) for (let i = 0; i < s.length; i += 4) { const dx = x - s[i], dz = z - s[i + 1], ex = s[i + 2], ez = s[i + 3], t = Math.max(0, Math.min(1, (dx * ex + dz * ez) / (ex * ex + ez * ez || 1))); if ((dx - ex * t) ** 2 + (dz - ez * t) ** 2 < .36) return true; }
    return false;
  };
  /** one edge of a surface of class `cls`; flip: the surface lies on the right of A → B instead of the left; back: how far behind the line the green ground begins */
  const along = (cls, ax, az, bx, bz, flip, back = 0) => { const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz); if (L < .04 || rim(ax, bx) || rim(az, bz)) return; const g = (flip ? -1 : 1) * (OFF + back) / L, ox = dz * g, oz = -dx * g, ix = -ox, iz = -oz;
    runs(ax, az, bx, bz, (x, z) => { let b = code(x + ox, z + oz); if (b < 0) return null; let r = ruleOf(cls, b); if (r && b === 1 && roadEdge(x, z)) r = null; /* paving laid over asphalt: a flush stone, unless a road edge (its own kerb or open line) runs here */ if (!r && !back) { b = code(x + ox / 2, z + oz / 2); /* a wedge of lawn narrower than the step */ if (green(b) || b === 8) r = ruleOf(cls, b); } if (b === 4 && r && wall(x, z) < .1) return null; return r && clear(x, z) && (back || code(x + ix / 3, z + iz / 3) !== 4) ? r : null; }, (x0, z0, x1, z1, r) => { if (r.stone) bar(x0, z0, x1, z1, flip, r.stone); if (r.stone < 0) T.flush.push(x0, z0, x1, z1); if (r.soil) S.add(x0, z0, x1, z1, soilBits(r.soil), flip); }); };
  // Only paving against buildings needs the wall test. Index their sides once, including the 10 cm margin across cell boundaries.
  let sides;
  const wall = (x, z) => {
    if (!sides) {
      sides = new Map();
      for (const h of T.houses) if (!h.gone) for (const r of h.rings) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
        const ax = r[j], az = r[j + 1], bx = r[i], bz = r[i + 1];
        for (let v = (Math.min(az, bz) - .1) >> 4; v <= (Math.max(az, bz) + .1) >> 4; v++) for (let u = (Math.min(ax, bx) - .1) >> 4; u <= (Math.max(ax, bx) + .1) >> 4; u++) {
          const k = v * 4096 + u; if (!sides.has(k)) sides.set(k, []); sides.get(k).push(ax, az, bx - ax, bz - az);
        }
      }
    }
    const s = sides.get((z >> 4) * 4096 + (x >> 4)); let b = .25;
    if (s) for (let i = 0; i < s.length; i += 4) {
      const dx = x - s[i], dz = z - s[i + 1], ex = s[i + 2], ez = s[i + 3], t = Math.max(0, Math.min(1, (dx * ex + dz * ez) / (ex * ex + ez * ez || 1)));
      b = Math.min(b, (dx - ex * t) ** 2 + (dz - ez * t) ** 2);
    }
    return Math.sqrt(b);
  };
  const ring = (cls, r, inner, back, skip) => { const n = r.length, flip = (area(r) > 0) === inner; for (let i = 0; i < n; i += 2) { const c = skip ? skip((r[i] + r[(i + 2) % n]) / 2, (r[i + 1] + r[(i + 3) % n]) / 2) : cls; if (c) along(c, r[i], r[i + 1], r[(i + 2) % n], r[(i + 3) % n], flip, c === 'open' ? 0 : back); } };
  // the asphalt between private houses just ends in the earth, as ground.js draws it
  const lane = T.plots?.lane; let e = 0; for (const l of T.surfaces) { const k = l.code, cls = k === 2 ? 'paving' : k === 8 ? 'play' : k === 7 || k === 12 ? 'loose' : k === 6 ? 'dirt' : k === 1 ? 'kerb' : k === 3 ? 'lip' : null; if (!cls) continue; const back = k === 1 ? .17 : k === 3 ? .13 : 0;
    for (const p of l.polys) p.forEach((r, i) => ring(cls, r, i > 0, back, k === 1 ? (x, z) => T.inner?.has(e) ? (e++, null) : T.noKerb.has(e++) || lane && lane[Math.min(TILE - 1, z | 0) * TILE + Math.min(TILE - 1, x | 0)] ? 'open' : 'kerb' : null)); }
  // a tree in the paving stands in a pit of earth with a kerb round it
  const sheets = (T.foot?.covers || []).filter(c => !c.grate); T.pits = []; let turn = null; for (const t of T.trees) { if (t[3] === 4 || code(t[0], t[1]) !== 2 || sheets.some(c => Math.hypot(c.x - t[0], c.z - t[1]) < c.r + Math.max(Math.abs(c.lo), Math.abs(c.hi)) + 1)) continue; turn ??= courses(T); const h = turn[Math.min(M - 1, t[1] / Q | 0) * M + Math.min(M - 1, t[0] / Q | 0)], u = Math.cos(h), v = Math.sin(h), at = (p, q) => [t[0] + u * p - v * q, t[1] + v * p + u * q]; let l = 0; for (const s of [.75, .55]) if ([[1.4, 1.4], [-1.4, 1.4], [-1.4, -1.4], [1.4, -1.4], [1.4, 0], [-1.4, 0], [0, 1.4], [0, -1.4]].every(([p, q]) => code(...at(p * s, q * s)) === 2) && clear(...at(0, 0))) { l = s; break; } if (!l) continue;
    const r = [at(-l, -l), at(l, -l), at(l, l), at(-l, l)]; T.pits.push(r.flat()); for (let k = 0; k < 4; k++) { const p = r[k], q = r[(k + 1) % 4]; bar(...p, ...q, true, 4); S.add(...p, ...q, soilBits(BED), true); } }
  for (const c of sheets) if (!c.ramp && (c.from === undefined || c.court)) ring(c.from !== undefined ? 'sheet' : c.pad && c.court ? 'paving' : 'slab', c.ring, false, 0, null);
  return S; }

/** the strip along the walls lies .8 m wide on the ground (feet() of slopes.js) */
export function walls(T, a, L) { const S = T.soil; for (const [A, t, n, l] of L) { const x = A[0] + n[0] * .8, z = A[1] + n[1] * .8, x1 = x + t[0] * l, z1 = z + t[1] * l, flip = t[1] * n[0] - t[0] * n[1] < 0;
  runs(x, z, x1, z1, (u, v) => { const p = u + n[0] * OFF, q = v + n[1] * OFF; return p < 0 || q < 0 || p >= TILE || q >= TILE ? null : ruleOf('slab', a[(q * 2 | 0) * N + (p * 2 | 0)]); }, (p, q, u, v, r) => S.add(p, q, u, v, soilBits(r.soil), flip)); } return S; }

// ---------------------------------------------------------------- which way the pavers run
const Q = 32, M = TILE / Q, TURN = 65535 / Math.PI;
/** the direction of the longest edges of the paving in every square of 32 m, one for the whole tile where they differ by less than three degrees; 0 … pi */
export function courses(T) {
  const C = new Float64Array(M * M * 2), all = [0, 0], H = new Float64Array(M * M * 2);
  for (const l of T.surfaces) if (l.code === 2) for (const p of l.polys) for (const r of p) for (let i = 0, n = r.length; i < n; i += 2) { const ax = r[i], az = r[i + 1], dx = r[(i + 2) % n] - ax, dz = r[(i + 3) % n] - az, L2 = dx * dx + dz * dz; if (L2 < 1) continue; const L = Math.sqrt(L2), c = dx / L, s = dz / L, c2 = c * c - s * s, s2 = 2 * c * s, w = L * L / (L + 4), c4 = (c2 * c2 - s2 * s2) * w, s4 = 2 * c2 * s2 * w, m = Math.max(1, Math.ceil(L / 16)); all[0] += c4; all[1] += s4;
    for (let k = 0; k < m; k++) { const x = ax + dx * (k + .5) / m, z = az + dz * (k + .5) / m, o = (Math.max(0, Math.min(M - 1, z / Q | 0)) * M + Math.max(0, Math.min(M - 1, x / Q | 0))) * 2; C[o] += c4 / m; C[o + 1] += s4 / m; H[o] += c2 * w / m; H[o + 1] += s2 * w / m; } }
  const o = new Float64Array(M * M), a0 = Math.round(Math.atan2(all[1], all[0]) / 4 / .00436) * .00436, near = (a, b) => { const d = Math.abs(a - b) % (Math.PI / 2); return Math.min(d, Math.PI / 2 - d); };
  for (let k = 0; k < M * M; k++) { let c = C[k * 2], s = C[k * 2 + 1], h = H[k * 2], g = H[k * 2 + 1]; let a = a0; if (c * c + s * s > 9) { const b = Math.atan2(s, c) / 4; if (near(a0, b) > .05) a = Math.round(b / .00436) * .00436; } // the quarter turn nearest to what most of the edges here say
    if (Math.cos(2 * a) * h + Math.sin(2 * a) * g < 0) a += Math.PI / 2; o[k] = (a % Math.PI + Math.PI) % Math.PI; }
  return o; }
/** the sides of a square where the pavers beyond run another way, and every border of the tile: 1 west, 2 east, 4 north, 8 south. There the shader lays two straight courses along the line */
const turns = (A, i, j) => { const a = A[j * M + i], other = (u, v) => { if (u < 0 || v < 0 || u >= M || v >= M) return true; const d = Math.abs(A[v * M + u] - a) % Math.PI; return Math.min(d, Math.PI - d) > .004; }; return (other(i - 1, j) ? 1 : 0) + (other(i + 1, j) ? 2 : 0) + (other(i, j - 1) ? 4 : 0) + (other(i, j + 1) ? 8 : 0); };
/** every triangle of the sheet gets the direction of its square: two bytes, 180 degrees, and a byte of sides */
export function turned(T, S) { if (!S.i.n) return S; const A = courses(T), n = S.p.n / 3, B = S.x = new Buf(Uint8Array, 8192), P = S.p.a, I = S.i.a; B.need(n * 4); B.n = n * 4; const o = B.a;
  for (let k = 0; k < S.i.n; k += 3) { const a = I[k], b = I[k + 1], c = I[k + 2], x = (P[a * 3] + P[b * 3] + P[c * 3]) / 3, z = (P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]) / 3, i = Math.max(0, Math.min(M - 1, x / Q | 0)), j = Math.max(0, Math.min(M - 1, z / Q | 0)), t = Math.round(A[j * M + i] * TURN), s = turns(A, i, j); for (const v of [a, b, c]) { o[v * 4] = t >> 8; o[v * 4 + 1] = t & 255; o[v * 4 + 2] = s; o[v * 4 + 3] = 255; } }
  return S; }
