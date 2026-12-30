// Puts the square of plan.js into the data of the hand-made centre (src/city/centre.js), before anything is built from them: lawns with relief instead of the flat ones of the map,
// trees, bushes and things to run into at their measured places, the raster behind at(x, z). The paving itself is drawn by build.js when somebody comes near; until then, or if its
// file does not come, the plain paving of the map lies there, five centimetres lower.
import { streetGround, streetRaster } from './streets.js';
import { AREA, BOX, LAWNS, TREES, BUSHES, BEDS, LAMPS, POLES, EYES, BENCHES, PLANKS, BINS, HEDGES, FLOWERS, STANDS, BOOTHS, SHOP, WORN, inArea, inside } from './plan.js';
import { CHURCH } from './church.js'; import { FORE, POSTS, WALLS } from './gate-plan.js'; import { createRelief, lawnAt, away, edge, hash, fade, sink, PAVE, KERB, STONE } from './relief.js'; import { cells, normals } from './mesh.js';
export { AREA };
const { hypot, floor, max, min } = Math;
/** hedges and flower beds in the form of a tile of src/plants.js: leaves round the dark boxes of build.js. y(x, z): height of the soil in the world */
const green = (h, W) => { const cut = H => { const [ht, w, ...P] = H, o = [ht + .02]; for (let i = 0; i + 3 < P.length; i += 2) { const n = max(1, Math.round(hypot(P[i + 2] - P[i], P[i + 3] - P[i + 1]) / 1.2)); for (let k = 0; k < n; k++) o.push(P[i] + (P[i + 2] - P[i]) * k / n, P[i + 1] + (P[i + 3] - P[i + 1]) * k / n); } o.push(P.at(-2), P.at(-1)); o.w = w + .1; return o; };
  return { k: 'square', X: 0, Z: 0, mid: [0, 0], y: (x, z) => W.slope[0] * x + W.slope[1] * z + h(x, z) - .05, sim: { hedges: HEDGES.map(cut), beds: FLOWERS } }; };
/** the kerbs as lines, in pieces of at most two metres, the paving on the side that src/ground.js expects. None where a lawn meets the church, another lawn or the border of the box */
function kerbLines() { const out = []; for (const l of LAWNS) { let P = l.P; if (P.reduce((s, p, i) => { const n = P[(i + 1) % P.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) > 0) P = [...P].reverse(); let run = null; const end = () => { if (run?.length > 2) out.push(run); run = null; };
  for (let e = 0; e < P.length; e++) { const A = P[e], B = P[(e + 1) % P.length], L = hypot(B[0] - A[0], B[1] - A[1]); if (L < .02) continue; const n = max(1, Math.ceil(L / 2)), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L; for (let i = 0; i < n; i++) { const t = L * (i + .5) / n, x = A[0] + ux * t, z = A[1] + uz * t, ok = inArea(x, z, .6) && !inside(x - uz * .3, z + ux * .3, CHURCH) && !lawnAt(x - uz * .25, z + ux * .25); if (!ok) { end(); continue; } run ||= [A[0] + ux * L * i / n, A[1] + uz * L * i / n]; run.push(A[0] + ux * L * (i + 1) / n, A[1] + uz * L * (i + 1) / n); } } end(); } return out; }
/** metres to the kerb of the lawn, below 0where no grass grows: paving, beds, trodden corners, the foot of a trunk. src/relief-centre.js sets the blades by it */
const lawnOf = trees => { const bins = new Map(), key = (i, j) => i * 4096 + j, put = (x, z, r, o) => { for (let i = floor((x - r) / 4); i <= floor((x + r) / 4); i++) for (let j = floor((z - r) / 4); j <= floor((z + r) / 4); j++) { const k = key(i, j); bins.has(k) || bins.set(k, []); bins.get(k).push(o); } };
  for (const w of WORN) put(w[0], w[1], w[2], [w[0], w[1], w[2] * .62]); for (const t of trees) if (inArea(t[0], t[1])) put(t[0], t[1], 1, [t[0], t[1], .2 + t[2] * .02]);
  const P = [...BEDS.map(b => b.P), ...FLOWERS.map(b => [0, 2, 4, 6].map(k => [b[k], b[k + 1]]))].map(p => [min(...p.map(q => q[0])), min(...p.map(q => q[1])), max(...p.map(q => q[0])), max(...p.map(q => q[1])), p]);
  return (x, z) => { const l = inArea(x, z, .5) && lawnAt(x, z); if (!l) return -1; const d = edge(l.P, x, z).d - STONE; if (d < .03 || inside(x, z, CHURCH)) return -.1; for (const b of P) if (x > b[0] && z > b[1] && x < b[2] && z < b[3] && inside(x, z, b[4])) return -.1; let e = min(d, 1.1); for (const o of bins.get(key(floor(x / 4), floor(z / 4))) || []) e = min(e, hypot(o[0] - x, o[1] - z) - o[2]); return e; }; };
/** triangles {v, i} without what lies in the box; a mesh that has heights keeps them */
function without(m, y0) {
  const v = [], y = [], ix = [], map = new Map(), n = AREA.length, S = AREA.map((a, k) => { const b = AREA[(k + 1) % n]; return [-(b[1] - a[1]), b[0] - a[0], -(b[1] - a[1]) * -a[0] + (b[0] - a[0]) * -a[1]]; }), side = (s, p) => s[0] * p[0] + s[1] * p[1] + s[2];
  const flip = side(S[0], [2.6, 1.6]) < 0 ? -1 : 1; for (const s of S) for (let k = 0; k < 3; k++) s[k] *= flip;
  const vert = p => { const k = (Math.round(p[0] * 1e3) + 1048576) * 2097152 + Math.round(p[1] * 1e3) + 1048576; let q = map.get(k); if (q === undefined) { map.set(k, q = y.length); v.push(p[0], p[1]); y.push(y0); } return q; }, part = (P, s, g) => { const o = []; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = side(s, P[j]) * g, b = side(s, P[i]) * g; if (a > 0 && b < 0 || a < 0 && b > 0) { const t = a / (a - b); o.push([P[j][0] + (P[i][0] - P[j][0]) * t, P[j][1] + (P[i][1] - P[j][1]) * t]); } if (b >= 0) o.push(P[i]); } return o; };
  const put = P => { if (P.length < 3) return; const q = P.map(vert); for (let i = 1; i + 1 < q.length; i++) if (q[0] !== q[i] && q[i] !== q[i + 1] && q[0] !== q[i + 1]) ix.push(q[0], q[i], q[i + 1]); };
  // most triangles lie far from the box: they keep their corners as they are
  const b = AREA.reduce((o, p) => [min(o[0], p[0]), min(o[1], p[1]), max(o[2], p[0]), max(o[3], p[1])], [1e9, 1e9, -1e9, -1e9]), same = new Int32Array(m.v.length / 2).fill(-1), keep = k => { if (same[k] < 0) { same[k] = y.length; v.push(m.v[2 * k], m.v[2 * k + 1]); y.push(y0); } return same[k]; };
  for (let t = 0; t < m.i.length; t += 3) { const i0 = m.i[t], i1 = m.i[t + 1], i2 = m.i[t + 2], X0 = m.v[2 * i0], X1 = m.v[2 * i1], X2 = m.v[2 * i2], Z0 = m.v[2 * i0 + 1], Z1 = m.v[2 * i1 + 1], Z2 = m.v[2 * i2 + 1]; if (max(X0, X1, X2) < b[0] || min(X0, X1, X2) > b[2] || max(Z0, Z1, Z2) < b[1] || min(Z0, Z1, Z2) > b[3]) { ix.push(keep(i0), keep(i1), keep(i2)); continue; } let P = [m.i[t], m.i[t + 1], m.i[t + 2]].map(k => [m.v[2 * k], m.v[2 * k + 1]]); if (S.some(s => P.every(p => side(s, p) <= 0))) { put(P); continue; } for (const s of S) { put(part(P, s, -1)); P = part(P, s, 1); if (P.length < 3) break; } }
  return { v, y, i: ix };
}
const add = (m, g) => { const o = m.y.length; for (const k of g.v) m.v.push(k); for (const k of g.y) m.y.push(k); for (const k of g.i) m.i.push(k + o); };
/** the bushes of the beds and the single ones: [x, z, height, tone, blossoms] */
export function bushes() { const out = BUSHES.map(b => [...b, 0]); BEDS.forEach((b, n) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of b.P) { x0 = min(x0, x); x1 = max(x1, x); z0 = min(z0, z); z1 = max(z1, z); }
  for (let i = 0, x = x0; x < x1; i++, x += b.step[0]) for (let j = 0, z = z0; z < z1; j++, z += b.step[1]) { const q = hash(i, j, 40 + n), p = x + (q - .5) * .3 + (j & 1) * b.step[0] * .5, r = z + (hash(i, j, 60 + n) - .5) * .3; if (q < .05/* one is missing here and there */ || !inside(p, r, b.P)) continue; out.push([+p.toFixed(2), +r.toFixed(2), +(b.h * (.8 + .4 * hash(i, j, 80 + n))).toFixed(2), b.blue ? 1 : 0, b.roses || 0]); } }); return out; }

/** the height of drawn triangles at a point, so that the wheels feel exactly what is seen: bins of a metre */
function drawn() {
  const bins = new Map(), T = [], key = (i, j) => i * 4096 + j;
  return { add(g) { for (let k = 0; k < g.i.length; k += 3) { const p = [0, 1, 2].map(e => { const n = g.i[k + e]; return [g.v[2 * n], g.v[2 * n + 1], g.y[n]]; }), [a, b, c] = p, d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(d) < 1e-7) continue; const n = T.push([(b[1] - c[1]) / d, (c[0] - b[0]) / d, (c[1] - a[1]) / d, (a[0] - c[0]) / d, c[0], c[1], a[2] - c[2], b[2] - c[2], c[2]]) - 1; for (let i = floor(min(a[0], b[0], c[0])); i <= max(a[0], b[0], c[0]); i++) for (let j = floor(min(a[1], b[1], c[1])); j <= max(a[1], b[1], c[1]); j++) { const q = key(i, j); bins.has(q) || bins.set(q, []); bins.get(q).push(n); } } },
    at(x, z) { for (const n of bins.get(key(floor(x), floor(z))) || []) { const t = T[n], X = x - t[4], Z = z - t[5], a = t[0] * X + t[1] * Z, b = t[2] * X + t[3] * Z; if (a > -1e-4 && b > -1e-4 && a + b < 1.0001) return t[8] + a * t[6] + b * t[7]; } return NaN; } };
}
/** lines and discs that stop a wheel: walls for solids.js {x, z, ry, hl, hw}, posts [x, z, r] */
function solid() {
  const walls = [], posts = [...LAMPS.map(l => [l[0], l[1], .2]), ...POLES.map(l => [l[0], l[1], .16]), ...EYES.map(l => [l[0], l[1], .16])];
  for (const [x, z, a, w] of PLANKS) walls.push({ x, z, ry: a, hl: w / 2, hw: .28 }); for (const [x, z, a, w] of STANDS) walls.push({ x, z, ry: -a, hl: w / 2, hw: .2 }); for (const [x, z, a, w, d] of BOOTHS) walls.push({ x, z, ry: a, hl: w / 2, hw: d / 2 });
  return { walls: walls.concat(WALLS), posts: posts.concat(POSTS) };
}
export function squareGround(W) {
  if (W.square) return W; W = streetGround(W);
  const t0 = W.trees.filter(t => { if (!inArea(t[0], t[1])) return !inside(t[0], t[1], FORE) && !POSTS.some(p => hypot(p[0] - t[0], p[1] - t[1]) < 1) && !WALLS.some(w => hypot(w.x - t[0], w.z - t[1]) < 3.4 || w.hl > 5 && w.hl < 6 && hypot(w.x - t[0], w.z - t[1]) < 7); const l = lawnAt(t[0], t[1]); return l?.wood && edge(l.P, t[0], t[1]).d > .9 && !TREES.some(q => hypot(q[0] - t[0], q[1] - t[1]) < 2.4); }), trees = t0.concat(TREES), R = createRelief(trees), { walls, posts } = solid();
  const pave = without(W.pave, .13), grass = without(W.grass, .13);
  add(pave, cells(AREA, 12, (x, z) => hypot(x + 39, z - 5) < 24 ? -.24 : .09)); /* under everything: never above the hollow before the west steps */
  const seen = drawn(), h = (x, z) => { const l = lawnAt(x, z); if (l && inArea(x, z) && !inside(x, z, CHURCH) && away(l.P, x, z) >= STONE) { const y = seen.at(x, z); if (y === y) return y; } return R.h(x, z); };
  for (const l of LAWNS) { const g = cells(l.P, l.fine ? .55 : 1.6, (x, z) => R.soil(l, x, z), { box: BOX }); add(grass, g); seen.add(g); }
  const out = { ...W, square: { ...R, h, lawn: lawnOf(trees), kerbs: kerbLines(), up: (x, z) => KERB * fade(x, z) + PAVE - .165 + sink(x, z), green: green(h, W), benches: BENCHES, bins: BINS.map(b => [b[0], b[1], hash(b[0] * 9, b[1] * 9, 7) * 6.28]) }, pave, grass: { ...grass, n: normals(grass) }, aryk: W.aryk, trees, shrubs: (W.shrubs || []).filter(b => !inArea(b[0], b[1]) || lawnAt(b[0], b[1])?.wood).concat(bushes().map(b => b.slice(0, 4))), lamps: W.lamps.filter(l => !inside(l[0], l[1], FORE) && !inArea(l[0], l[1]) || lawnAt(l[0], l[1])?.wood && !POLES.some(p => hypot(p[0] - l[0], p[1] - l[1]) < 12)), walls: (W.walls || []).concat(walls), posts: posts.concat(W.streetPosts || []),
  };
  return out;
}
/** the raster behind at(x, z): 0 soft, 2 paved, 4 a wall. Walls of the map stay */
export function squareRaster(K, a) {
  for (let j = floor((-181 - K.z) / K.R); j < (-161 - K.z) / K.R; j++) for (let i = floor((-26 - K.x) / K.R); i < (1 - K.x) / K.R; i++) if (a[j * K.w + i] !== 4 && inside(K.x + (i + .5) * K.R, K.z + (j + .5) * K.R, FORE)) a[j * K.w + i] = 2;
  for (let j = 0; j < K.h; j++) { const z = K.z + (j + .5) * K.R; if (z < AREA.reduce((m, p) => min(m, p[1]), 1e9) || z > AREA.reduce((m, p) => max(m, p[1]), -1e9)) continue; for (let i = floor((-100 - K.x) / K.R); i < (100 - K.x) / K.R; i++) { const x = K.x + (i + .5) * K.R; if (!inArea(x, z)) continue; const k = j * K.w + i; if (a[k] === 4) continue; a[k] = inside(x, z, SHOP.P) ? 4 : lawnAt(x, z) && !inside(x, z, CHURCH) ? 0 : 2; } }
  return streetRaster(K, a);
}
