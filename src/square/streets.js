// Puts the streets round the park into the data of the hand-made centre: the ground is cut out along the park and laid anew from streets-plan.js, with kerb and ditch lines.
// Picture, wheels, grass and walkers all read these meshes and lines, so nobody needs a second truth. No three.
import { NEW_TREES, behindFence, clearOfFence, PIECES, DITCHES, YARDS, ZEBRA, STREET_POSTS, STREET_WALLS, kun, kaz } from './streets-plan.js';
const { min, max, hypot, floor } = Math, EPS = 1e-6;
const area = P => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
/** half planes of a convex ring, positive inside */
const planes = P => { const f = area(P) > 0 ? 1 : -1; return P.map((a, i) => { const b = P[(i + 1) % P.length], x = -(b[1] - a[1]) * f, z = (b[0] - a[0]) * f, l = hypot(x, z) || 1; return [x / l, z / l, -(x * a[0] + z * a[1]) / l]; }); };
const side = (s, p) => s[0] * p[0] + s[1] * p[1] + s[2], box = P => P.reduce((o, p) => [min(o[0], p[0]), min(o[1], p[1]), max(o[2], p[0]), max(o[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
const SHAPES = PIECES.map(p => ({ ...p, S: planes(p.P), b: box(p.P) })), PLAN = SHAPES, PATHS = [], hit = (s, x, z) => x >= s.b[0] && x <= s.b[2] && z >= s.b[1] && z <= s.b[3] && s.S.every(q => side(q, [x, z]) > -EPS);
/** what the plan lays at a point: the last piece wins */
export function pieceAt(x, z) { for (let i = SHAPES.length - 1; i >= 0; i--) if (hit(SHAPES[i], x, z)) return SHAPES[i].k; return null; }
const part = (P, s, g) => { const o = []; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = side(s, P[j]) * g, b = side(s, P[i]) * g; if (a > 0 && b < 0 || a < 0 && b > 0) { const t = a / (a - b); o.push([P[j][0] + (P[i][0] - P[j][0]) * t, P[j][1] + (P[i][1] - P[j][1]) * t]); } if (b >= 0) o.push(P[i]); } return o; };
/** a flat polygon without the shapes: convex pieces */
const minus = (P, L) => { let R = [P]; for (const s of L) { const N = []; for (let q of R) { if (s.S.some(e => q.every(p => side(e, p) <= EPS))) { N.push(q); continue; } for (const e of s.S) { const o = part(q, e, -1); if (o.length > 2 && Math.abs(area(o)) > 1e-5) N.push(o); q = part(q, e, 1); if (q.length < 3) break; } } R = N; } return R; };
/** triangles {v, i} without the shapes, plus the polygons `more` */
function redo(m, more, SHAPES = PLAN) {
  const v = Array.from(m.v), ix = [], map = new Map(), vert = p => { const k = (Math.round(p[0] * 1e3) + 1048576) * 2097152 + Math.round(p[1] * 1e3) + 1048576; let n = map.get(k); if (n === undefined) { map.set(k, n = v.length / 2); v.push(p[0], p[1]); } return n; };
  const put = P => { const q = P.map(vert); for (let i = 1; i + 1 < q.length; i++) { const [a, b, c] = [q[0], q[i], q[i + 1]]; if (a === b || b === c || a === c) continue; const s = (v[2 * b] - v[2 * a]) * (v[2 * c + 1] - v[2 * a + 1]) - (v[2 * c] - v[2 * a]) * (v[2 * b + 1] - v[2 * a + 1]); if (Math.abs(s) < 1e-6) continue; s > 0 ? ix.push(a, c, b) : ix.push(a, b, c); } };
  for (let t = 0; t < m.i.length; t += 3) { const T = [m.i[t], m.i[t + 1], m.i[t + 2]], P = T.map(k => [m.v[2 * k], m.v[2 * k + 1]]), b = box(P), L = SHAPES.filter(s => !(b[0] > s.b[2] || b[2] < s.b[0] || b[1] > s.b[3] || b[3] < s.b[1])); if (!L.length || L.every(s => s.S.some(e => P.every(p => side(e, p) <= EPS)))) ix.push(...T); else for (const q of minus(P, L)) put(q); }
  for (const P of more) put(P); return { v, i: ix };
}
/** lines [x, z, …] without what runs through the shapes */
function lines(L, S) {
  const out = []; for (const r of L) { let q = []; const end = () => { if (q.length > 2) out.push(q); q = []; }; let touched = false;
    for (let i = 0; i + 3 < r.length; i += 2) { const A = [r[i], r[i + 1]], B = [r[i + 2], r[i + 3]]; let free = [[0, 1]]; for (const s of S) { if (max(A[0], B[0]) < s.b[0] || min(A[0], B[0]) > s.b[2] || max(A[1], B[1]) < s.b[1] || min(A[1], B[1]) > s.b[3]) continue; let a = 0, b = 1; for (const e of s.S) { const p = side(e, A) + .12, w = side(e, B) + .12; if (p < 0 && w < 0) { a = 2; break; } if (p < 0) a = max(a, p / (p - w)); else if (w < 0) b = min(b, p / (p - w)); } if (a < b) { touched = true; free = free.flatMap(([c, d]) => b <= c || a >= d ? [[c, d]] : [[c, a], [b, d]].filter(f => f[1] - f[0] > 1e-4)); } }
      const at = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; let to = 0; for (const [c, d] of free) { if (c > to + 1e-6 || !q.length) { end(); q.push(...at(c)); } q.push(...at(d)); to = d; } if (to < 1 - 1e-6) end(); }
    if (!touched) out.push(r); else end(); } return out;
}
/** Pave across the ditch up to the kerb, leaving a through walk behind the shelter. */
export function stopPad(W, oldX, x, z, front, back) {
  const b = W.busStops.find(p => p[0] === oldX); if (!b) return W;
  const [, , dx, dz] = b, l = Math.hypot(dx, dz), u = dx / l, v = dz / l;
  const p = (a, d) => [x + a * u - d * v, z + a * v + d * u];
  const P = [p(-3.2, -front), p(3.2, -front), p(3.2, back), p(-3.2, back)];
  return { ...laySquare(W, [{ k: 'pave', P }]), busStops: W.busStops.map(q => q === b ? [x, z, dx, dz, 'stop'] : q) };
}

/** paving of a convex ring where lawn was */
export function layPath(W, P) { const s = { k: 'pave', P, S: planes(P), b: box(P) }; if (!PATHS.some(q => q.b.join() === s.b.join())) PATHS.push(s); return { ...W, grass: redo(W.grass, [], [s]), pave: redo(W.pave, [P], [s]) }; }
/** a square of a zone laid over asphalt, lawn and ditches of the map: list = [{k: 'pave' | 'soft' | 'road', P: convex ring}], the later piece wins, `open: true` = wheels may go where the map had a house; kerbs = new kerb lines [x, z, …] where asphalt ends at it, the road on their right hand seen from above with north up */
export function laySquare(W, list, kerbs = []) {
  const S = list.map((p, i) => ({ ...p, i, S: planes(p.P), b: box(p.P) })), L = k => S.filter(p => p.k === k).flatMap(p => minus(p.P, S.slice(p.i + 1)));
  for (const s of S) if (!PATHS.some(q => q.k === s.k && q.b.join() === s.b.join())) PATHS.push(s);
  return { ...W, road: redo(W.road, L('road'), S), pave: redo(W.pave, L('pave'), S), grass: redo(W.grass, L('soft'), S), aryk: redo(W.aryk, [], S), roadEdge: lines(W.roadEdge, S).concat(kerbs), arykEdge: lines(W.arykEdge, S) };
}
export function streetGround(W) {
  if (!W.road?.i || !W.aryk?.i) return W; const L = k => PIECES.map((p, i) => ({ ...p, i })).filter(p => p.k === k).flatMap(p => minus(p.P, SHAPES.slice(p.i + 1))), low = SHAPES.filter(s => s.k !== 'ditch');
  // a kerb of the map goes where asphalt goes on behind it; the kerbs along the park stay. Ditches go everywhere the plan lays something else
  const roadEdge = lines(W.roadEdge, SHAPES.filter(s => s.k === 'road')).concat(YARDS.map(y => y.edge)), arykEdge = lines(W.arykEdge, low).concat(DITCHES.map(d => [...d.low, ...[...d.up].reverse(), d.low[0]].flat()));
  const kept = p => { const k = pieceAt(p[0], p[1]); return !k || k === 'soft'; }, moved = L => L.flatMap(t => { if (kept(t)) return [t]; const p = pieceAt(t[0], t[1]) === 'pave' && behindFence(t[0], t[1]); return p && kept(p) ? [[...p, ...t.slice(2)]] : []; }), bare = p => { const k = pieceAt(p[0], p[1]); return !k; };
  const zebra = W.zebra.map(z => { const n = ZEBRA.find(e => e.at && hypot(e.at[0] - z[0], e.at[1] - z[1]) < 4); return n ? n.to : z; }).concat(ZEBRA.filter(e => !e.at).map(e => e.to));
  return { ...W, road: redo(W.road, L('road')), pave: redo(W.pave, L('pave')), grass: redo(W.grass, L('soft')), aryk: redo(W.aryk, L('ditch')), roadEdge, arykEdge, zebra, trees: moved(W.trees).map(t => { const p = clearOfFence(t[0], t[1]); return p ? [...p, ...t.slice(2)] : t; }).concat(NEW_TREES), shrubs: (W.shrubs || []).filter(bare), lamps: moved(W.lamps), walls: (W.walls || []).concat(STREET_WALLS), streetPosts: STREET_POSTS.concat(W.streetPosts || []) };
}
/** the raster behind at(x, z): 0 soft, 1 road, 2 paved, 3 ditch */
export function streetRaster(K, a) {
  const C = { soft: 0, road: 1, pave: 2, ditch: 3 }; for (const s of SHAPES.concat(PATHS)) for (let j = max(0, floor((s.b[1] - K.z) / K.R)); j <= min(K.h - 1, (s.b[3] - K.z) / K.R); j++) for (let i = max(0, floor((s.b[0] - K.x) / K.R)); i <= min(K.w - 1, (s.b[2] - K.x) / K.R); i++) if ((a[j * K.w + i] !== 4 || s.open) && hit(s, K.x + (i + .5) * K.R, K.z + (j + .5) * K.R)) a[j * K.w + i] = C[s.k]; return a;
}
export { kun, kaz };
