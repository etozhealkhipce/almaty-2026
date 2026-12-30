// How high the ground of the square lies over the terrain, at every point: lawns with bumps, hollows and worn corners, sunk paving, loose slabs.
// One function for the picture (ground.js, build.js) and for the wheels and the rider on foot (src/jolt/layers.js). No three, no random numbers: the same everywhere, always.
import { LAWNS, PAVERS, TERRACE, COVERS, WORN, SUNK, LOOSE, TREES, BOX, toUV, inside, inArea } from './plan.js';
import { CHURCH } from './church.js'; import { lump, ss } from '../relief.js';
const { floor, min, max, hypot, exp, cos } = Math;
/** paving, kerb over the paving, soil over the paving behind a kerb, width of a kerb stone */
export const PAVE = .14, KERB = .11, SOIL = .075, STONE = .17;
export const hash = (a, b, k = 0) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const smooth = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** value noise, -1…1 */
export const noise = (x, z, k) => { const i = floor(x), j = floor(z); let a = x - i, b = z - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return ((hash(i, j, k) * (1 - a) + hash(i + 1, j, k) * a) * (1 - b) + (hash(i, j + 1, k) * (1 - a) + hash(i + 1, j + 1, k) * a) * b) * 2 - 1; };
const box = P => { const b = [1e9, 1e9, -1e9, -1e9]; for (const [x, z] of P) { b[0] = min(b[0], x); b[1] = min(b[1], z); b[2] = max(b[2], x); b[3] = max(b[3], z); } return b; };
const has = (b, x, z) => x >= b[0] && z >= b[1] && x <= b[2] && z <= b[3];
/** distance to the outline, and which edge it is */
export const edge = (P, x, z) => { let d = 1e9, e = 0, t = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ax = P[j][0], az = P[j][1], dx = P[i][0] - ax, dz = P[i][1] - az, u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), q = hypot(x - ax - dx * u, z - az - dz * u); if (q < d) { d = q; e = j; t = u; } } return { d, e, t }; };
/** only the distance, without an object: the ground is asked thousands of times a frame */
export const away = (P, x, z) => { let d = 1e18; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[j], b = P[i], ax = a[0], az = a[1], dx = b[0] - ax, dz = b[1] - az, u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), ex = x - ax - dx * u, ez = z - az - dz * u, q = ex * ex + ez * ez; if (q < d) d = q; } return Math.sqrt(d); };
const L = LAWNS.map((l, i) => ({ ...l, i, b: box(l.P) })), TB = box(TERRACE.P), CB = box(CHURCH);
export const lawnAt = (x, z) => { for (const l of L) if (has(l.b, x, z) && inside(x, z, l.P)) return l; return null; };
/** a slab of the terrace: its lift and its lean */
export const slab = (i, j) => { const h = hash(i, j, 11); return { gone: h > .985, y: (h - .5) * .012 + (hash(i, j, 12) > .94 ? .016 : 0) - (hash(i, j, 13) > .92 ? .02 : 0), a: (hash(i, j, 14) - .5) * .05, b: (hash(i, j, 15) - .5) * .05 }; };
/** the squares of loose pavers: six by twelve pavers on the grid of the mesh (LAY). gone(r, c): that one is missing; r counts to the south, c to the east */
export const LAY = 1.2, DROP = .042, loose = new Map(LOOSE.map(([x, z, n]) => { const [u, v] = toUV(x, z), i = floor(u / LAY), j = floor(v / LAY), r0 = 3 + floor(hash(i, j, 61) * 6), c0 = 2 + floor(hash(i, j, 62) * 2), off = new Set(); for (let k = 0; k < n; k++) off.add((r0 + (k >> 1)) * 8 + c0 + (k & 1)); return [i * 4096 + j, { i, j, off }]; }));
/** row and paver at (u, v): every second row is shifted by half a paver */
const pit = (u, v) => { const i = floor(u / LAY), j = floor(v / LAY), o = loose.get(i * 4096 + j); if (!o || !o.off.size) return false; const r = floor((v - j * LAY) / .1), s = shift(j, r); return o.off.has(r * 8 + floor((u - i * LAY) / .2 + s)); };
export const shift = (j, r) => .5 * (((-(j * 12 + r) - 1) % 2 + 2) % 2);
/** share of the relief: none at the border of the box, where the plain ground of the park begins */
export const fade = (x, z) => { const [u, v] = toUV(x, z); return smooth(0, 3.5, min(u - BOX[0], BOX[2] - u, v - BOX[1], BOX[3] - v)); };

/** The west steps of the church stand level on ground that rises 30 cm along them. So the paving in front lies lower: its top at -0.02 in the north and 0.05 in the south (heights of the model, not over the terrain),
 *  a metre and a half deep, and comes back to its old height within four metres. 0 or less, metres. FOOT = front edge of the lowest step, from src/cathedral.js */
const FOOT = [-39.46, .47, -38.63, 9.99], SLOPE = [0.003574845145407524, 0.03175190167763893], FL = hypot(FOOT[2] - FOOT[0], FOOT[3] - FOOT[1]), FU = [(FOOT[2] - FOOT[0]) / FL, (FOOT[3] - FOOT[1]) / FL];
export function sink(x, z) { if (x < -47 || x > -30 || z < -6 || z > 17) return 0; const a = (x - FOOT[0]) * FU[0] + (z - FOOT[1]) * FU[1], o = (z - FOOT[1]) * FU[0] - (x - FOOT[0]) * FU[1] /* metres to the west of the edge */, d = hypot(max(0, -a, a - FL), max(0, o - 1.5, -2.2 - o)); if (d >= 4) return 0; return min(0, -.02 + .07 * max(0, min(1, a / FL)) - SLOPE[0] * x - SLOPE[1] * z - PAVE) * (1 - smooth(0, 4, d)); }

/** trees: [x, z, height, kind], they stand on shoulders of soil. Returns h(x, z), NaN outside the box */
export function createRelief(trees = TREES) {
  const C = 4, near = new Map(), key = (i, j) => i * 4096 + j, put = (x, z, r, o) => { for (let i = floor((x - r) / C); i <= floor((x + r) / C); i++) for (let j = floor((z - r) / C); j <= floor((z + r) / C); j++) { const k = key(i, j); near.has(k) || near.set(k, []); near.get(k).push(o); } };
  for (const t of trees) if (t[3] !== 4 && inArea(t[0], t[1])) { const r = t[2] > 11 ? 1.5 : 1.1; put(t[0], t[1], r, { t: 0, x: t[0], z: t[1], r, y: t[3] === 0 && t[2] > 12 ? .13 : .08, a: hash(t[0] * 10, t[1] * 10, 5) * 6 }); }
  for (const w of WORN) put(w[0], w[1], w[2], { t: 1, x: w[0], z: w[1], r: w[2], y: -w[3] });
  for (const w of SUNK) put(w[0], w[1], w[2], { t: 2, x: w[0], z: w[1], r: w[2], y: -w[3] });
  for (const w of COVERS) put(w[0], w[1], w[2] + .5, { t: 3, x: w[0], z: w[1], r: w[2], y: -w[3] });
  const at = (x, z) => near.get(key(floor(x / C), floor(z / C)));
  /** soil of a lawn over the terrain, d = distance to its kerb */
  function soil(l, x, z, d) {
    const g = l.wood ? 1.25 : 1; const deep = ss(.4, 2.4, d); let y = PAVE + SOIL + .03 * deep + g * deep * (.17 * (lump(x / 1.9 + 17, z / 1.9) - .5) + .05 * (lump(x / 4.7, z / 4.7) - .5)) + g * ss(0, .6, d) * (.12 * (lump(x / 4.7, z / 4.7) - .5) + .13 * (lump(x / 1.63 + 91, z / 1.63) - .5) + .05 * (lump(x / .61, z / .61 + 37) - .5)); /* the lumps of src/relief.js, so that the lawns of the city and of the square are of one kind */
    // little pits where a bush was or a dog has dug; the earth thrown out lies beside them
    const i = floor(x / 2.6), j = floor(z / 2.6), h = hash(i, j, 23); if (h > .72) { const px = (i + .3 + .4 * hash(i, j, 24)) * 2.6, pz = (j + .3 + .4 * hash(i, j, 25)) * 2.6, q = hypot(x - px, z - pz), r = .45 + .35 * hash(i, j, 26); y += -.075 * exp(-q * q / (r * r * .5)) + .022 * exp(-((q - r * 1.25) ** 2) / .03); }
    // at the kerb the turf has grown up to a lip, half a metre further in it lies lower
    if (!l.wood || d < 2) y += .022 * exp(-((d - .3) ** 2) / .02) - .024 * exp(-((d - .85) ** 2) / .12);
    for (const o of at(x, z) || []) { if (o.t === 2) continue; const q = hypot(x - o.x, z - o.z); if (o.t === 3) { y += (PAVE + SOIL + o.y - y) * (1 - smooth(o.r + .1, o.r + .5, q)); continue; } if (q > o.r) continue; if (o.t) y += o.y * (1 - smooth(0, o.r, q)); else { const an = Math.atan2(z - o.z, x - o.x); y += o.y * (1 - smooth(.2, o.r * (.72 + .28 * cos(an * 5 + o.a)), q)); } }
    return max(PAVE - .03, min(y, PAVE + KERB - .045 + .22 * max(0, d - STONE))); /* never over the stones of the kerb */
  }
  function paving(x, z) {
    let y = PAVE + .013 * noise(x / 2.7, z / 2.7, 31) + .006 * noise(x / 1.3, z / 1.3, 32);
    for (const o of at(x, z) || []) { if (o.t < 2) continue; const q = hypot(x - o.x, z - o.z); if (q < o.r) y += o.t === 3 ? o.y : o.y * (1 - smooth(o.r * .25, o.r, q)); }
    if (has(TB, x, z) && inside(x, z, TERRACE.P)) { const [u, v] = toUV(x, z), i = floor(u / TERRACE.size), j = floor(v / TERRACE.size), s = slab(i, j); return PAVE + (s.gone ? -.05 : s.y + s.a * (u - (i + .5) * TERRACE.size) + s.b * (v - (j + .5) * TERRACE.size)); }
    { const [u, v] = toUV(x, z); if (pit(u, v)) y -= DROP; }
    return y;
  }
  /** what a foot or a wheel meets at (x, z) */
  function h(x, z) {
    if (!inArea(x, z)) return NaN; if (has(CB, x, z) && inside(x, z, CHURCH)) return PAVE + sink(x, z);
    const l = lawnAt(x, z), f = fade(x, z); let y;
    if (!l) y = paving(x, z); else { const e = edge(l.P, x, z); y = e.d < STONE ? PAVE + KERB /* single stones that have sunk: kerbLift of src/city/index.js */ : soil(l, x, z, e.d); }
    return PAVE + (y - PAVE) * f + sink(x, z);
  }
  return { h, soil: (l, x, z) => PAVE + (soil(l, x, z, edge(l.P, x, z).d) - PAVE) * fade(x, z) + sink(x, z), paving: (x, z) => PAVE + (paving(x, z) - PAVE) * fade(x, z) + sink(x, z) };
}
export const kindAt = (x, z) => { if (inside(x, z, TERRACE.P)) return 'terrace'; for (const p of PAVERS) if (inside(x, z, p.P)) return p.red ? 'red' : 'pavers'; return 'asphalt'; };
