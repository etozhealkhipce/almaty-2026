// Zone aksai: Tole bi between Saina and Bauyrzhan Momyshuly, part 1 of 2, 398 m, both sides, with the long bridge.
// Outlines, addresses, crossings and the viaduct: OpenStreetMap (December 2026). Looks from street photographs that were only looked at:
// KartaView drives 6142089 of 22 September 2022 (bridge deck, both sides), 7764345 of 16 September 2023 (north frontage road),
// 5948889 and 5961177 of 21 August 2022 (Saina crossing), 7187977 of 1 May 2023 (until the junction).
// Written by a = metres west along the street from (-9263, 1951) and b = metres north of its axis: at(a, b).
// On no picture: the deep yards behind the first row, the east and west ends of the bridge walls, the rear of the shop row.
import {C, r2} from './republic-parts.js';
import {five, nine, door, bin, board, walls} from './street-kit.js';

const L0 = Math.hypot(379, 120), U = [-379 / L0, 120 / L0], N = [-U[1], U[0]], A = [-9263, 1951];
export const at = (a, b) => r2([A[0] + U[0] * a + N[0] * b, A[1] + U[1] * a + N[1] * b]);
const strip = (a0, a1, b0, b1) => [at(a0, b0), at(a1, b0), at(a1, b1), at(a0, b1)];
const flat = P => P.flat();
const WEST = Math.atan2(U[0], -U[1]) * 180 / Math.PI;
const raw = o => ({kind: 3, k: 2, sd: .5, shape: 0, roof: '#77756f', ...o, ...(typeof o.plinth === 'string' ? {plinth: C(o.plinth)} : {})});

// ---------------------------------------------------------------- houses
const lowShop = o => raw({lv: 1, kind: 1, k: 8, sd: .4, h: 4.2, shape: 1, roof: '#77756f', ...o});
const panel = (lv, h, wall, sd, o) => nine({lv, h, wall, sd, shape: 0, plinth: '#7d7669', ...o});
export const houses = [
 // north, from the east: the panel towers of Aksai-1 behind the frontage road
 [...at(100, 63), panel(13, 42, '#cdc2a8', .44)],
 [...at(86, 88), panel(13, 42, '#bdaf97', .69)],
 [...at(120, 80), panel(13, 42, '#c8bca3', .31)],
 [...at(92, 124), panel(9, 29.4, '#c1b9a7', .58)],
 // 5: the long slab at the middle of the north side, glazed loggias, no shops
 [...at(200, 74), panel(9, 29.4, '#c9c4b4', .33, {plinth: '#7b766c'})],
 // 6: paler, with narrow dark strips
 [...at(266, 66), panel(9, 29.4, '#cfcdc1', .47, {plinth: '#807a6f'})],
 // 7: the big stepped block at the west end, weathered grey and brown
 [...at(335, 100), panel(9, 29.4, '#c2beb0', .52, {plinth: '#7e786c'})],
 // 15Б: three storeys of offices behind the row of shops, beige ribbed plaster
 [...at(381, 79), raw({lv: 3, kind: 4, k: 7, sd: .4, h: 10.5, wall: '#c9b99d', plinth: '#7e715f', shape: 0, roof: '#6e6d68'})],
 // south, from the east: three twelve-storey panel towers in the trees, then the five-storey row
 [...at(96, -53), panel(12, 38.4, '#c6b8a0', .56, {plinth: '#7d7565'})],
 [...at(117, -72), panel(12, 38.4, '#bdaf9a', .38, {plinth: '#786f61'})],
 [...at(80, -78), panel(12, 38.4, '#c9bca4', .67, {plinth: '#7f7768'})],
 [...at(173, -55), five('panel', {wall: '#d6c8a7', sd: .82, h: 16.9, shape: 0, plinth: '#897b68'})],
 [...at(170, -45), lowShop({wall: '#d9ccb4', roof: '#6e7375'})],
 [...at(212, -50), five('panel', {wall: '#cfc2a4', sd: .71, h: 16.9, shape: 0, plinth: '#887b69'})],
 [...at(274, -52), five('panel', {wall: '#d7bb90', sd: .63, h: 16.9, shape: 0, plinth: '#8a7c66'})],
 [...at(330, -53), five('panel', {wall: '#cbbd9e', sd: .86, h: 16.9, shape: 0, plinth: '#877a68'})],
 [...at(314, -52), {...five('panel', {wall: '#cbbd9e', sd: .86, h: 16.9, shape: 0, plinth: '#877a68'}), pass: true}],
 [...at(328, -43), lowShop({wall: '#dac89d', roof: '#8c4c3b', sd: .35})],
 [...at(310, -43), lowShop({wall: '#dac89d', roof: '#8c4c3b', sd: .45})],
 [...at(345, -31), lowShop({wall: '#d9cba7', roof: '#7c7e7d', sd: .3})],
 [...at(357, -48), raw({lv: 1, kind: 5, k: 8, sd: .4, h: 4.2, wall: '#bb8866', shape: 1, roof: '#8c4e3d'})],
 // 8А: the low shopping house with the orange ribbed front and the fast-food corner
 [...at(395, -50), raw({lv: 2, kind: 1, k: 12, sd: .35, h: 9.2, wall: '#d48632', plinth: '#57493d', shape: 0, roof: '#6f6d67', shops: 0})],
 [...at(396, -85), panel(9, 29.4, '#c8bea8', .5)],
 [...at(145, -62), raw({lv: 1, kind: 5, k: 8, sd: .45, h: 4.2, wall: '#cfcbc0', shape: 2, roof: '#7a4038'})]
];

// ---------------------------------------------------------------- ground
export const inlay = [
 // walks from the shop doors to the footway of the south side
 [2, strip(156.9, 158.3, -41.5, -34.4)],
 [2, strip(175.2, 176.8, -41.5, -34.4)],
 [2, strip(199.2, 200.8, -44.7, -34.4)],
 [2, strip(210.2, 211.8, -44.7, -34.4)],
 [2, strip(249.2, 250.8, -46.3, -34.4)],
 [2, strip(294.2, 295.8, -46.3, -34.4)],
 [2, strip(329.6, 331.4, -42.8, -34.4)],
 // pavement before the shops of 8А
 [2, strip(369.2, 398, -36.3, -30.8)],
 // short walks to the row of shops on the north side
 [2, strip(374.2, 375.8, 51.3, 54.0)],
 [2, strip(384.2, 385.8, 51.3, 54.0)],
 [2, strip(392.2, 393.8, 51.3, 54.0)]
];

// ---------------------------------------------------------------- what stands on it
export const fronts = [
 door(at(176, -41.0), 0),
 door(at(200, -44.0), 1), /* Mouse cafe in 11 */
 door(at(211, -44.0), 16), /* post office in 11 */
 door(at(250, -45.7), 0),
 door(at(295, -45.7), 5),
 door(at(330.5, -41.0), 5), /* CenterCredit in the annex of 9A */
 door(at(382, -35.9), 3), /* fast food in 8A */
 door(at(397, -35.9), 28),
 door(at(375, 53.4), 8),
 door(at(385, 53.4), 28),
 door(at(393, 53.4), 3)
];

export const build = [
 // the one-storey row of shops before 15Б: dark maroon fascia, shallow roof
 {ring: flat(strip(366, 397, 54.0, 61.3)), kind: 1, lv: 1, h: 4.2, k: 8, sd: .4, wall: '#70463a', shape: 0, roof: '#5a4c44', plinth: C('#4e3f37'), shops: 0, one: 'tole-bi-28 shops'}
];

export const fences = [
 // the tall galvanised fence between the north frontage road and the under-bridge yard, along the curve of the road
 {kind: 0, h: 2.15, P: [at(36, 46.6), at(42, 42.1), at(49, 36.8), at(59, 31.4), at(72, 28.0), at(90, 26.7), at(106, 26.5), at(160, 26.1)]},
 // the wire fence of the yard round 7 and 15Б, open where the shops stand
 {kind: 0, h: 1.8, P: [at(331.4, 58.2), at(332.5, 53.6), at(366, 53.6)]},
 {kind: 0, h: 1.8, P: [at(397, 53.5), at(414.4, 53.3)]}
];

export const clear = [
 // remove the map fence across the shop front, put back its two ends above
 flat([at(331.7, 52.8), at(333.3, 52.8), at(333.3, 54.4), at(331.7, 54.4)])
];

/** tall twin lamps on the median of the bridge, every 32 m */
export const median = Array.from({length: 11}, (_, k) => {
 const p = at(52 + k * 32, 10);
 return {x0: p[0] - 3, x1: p[0] + 3, a: Math.atan2(-N[1], -N[0]), at: [p]};
});

const TREES = [
 // north: mature elms and oaks in the strip before the frontage road and in the yards behind the footway
 [32, 45.8, 8.2, 'elm'], [39, 60.5, 12.5, 'street'], [47, 44.2, 10, 'elm'], [55, 58.8, 7.8, 'birch'],
 [63, 46.0, 13.4, 'street'], [71, 62.3, 9.6, 'elm'], [79, 44.4, 14.2, 'oak'], [87, 59.2, 8.8, 'birch'],
 [95, 45.5, 11.6, 'elm'], [103, 46.8, 9.2, 'street'], [111, 44.8, 12.8, 'elm'], [119, 45.2, 7.6, 'birch'],
 [127, 46.5, 10.4, 'street'], [132, 45.8, 13.8, 'elm'], [144, 55.6, 9.4, 'elm'], [152, 44.6, 12.2, 'oak'],
 [160, 56.4, 8.6, 'birch'], [168, 45.0, 13.6, 'elm'], [176, 59.8, 9.2, 'street'], [192, 55.2, 7.4, 'birch'],
 [200, 46.3, 12.6, 'oak'], [208, 60.2, 9.8, 'elm'], [216, 44.8, 14.4, 'street'], [233, 44.4, 10.8, 'elm'],
 [241, 45.6, 13.2, 'street'], [249, 46.4, 7.8, 'birch'], [257, 44.5, 11.6, 'elm'], [265, 46.0, 9.2, 'oak'],
 [273, 45.2, 14.8, 'street'], [281, 45.8, 8.4, 'birch'], [289, 44.6, 12.2, 'elm'], [297, 46.3, 10.2, 'street'],
 [310, 55.2, 11.5, 'elm'], [318, 45.0, 13.8, 'oak'], [322, 56.4, 8.8, 'birch'], [340, 44.4, 10.4, 'street'],
 [348, 58.2, 12.8, 'elm'], [356, 45.0, 9.4, 'birch'], [364, 57.2, 13.6, 'elm'], [372, 44.6, 8.8, 'street'],
 [380, 44.2, 11.2, 'oak'], [388, 44.8, 9.6, 'birch'], [396, 46.0, 12.4, 'elm'],
 // south: gaps of the roadside belt
 [60, -40, 13, 'elm'], [138, -42, 11.5, 'elm'], [163, -38, 9.2, 'street'],
 [176, -38.2, 12.8, 'elm'], [188, -42, 8.6, 'birch'], [202, -39, 10.8, 'oak'], [215, -38, 13.5, 'street'],
 [228, -40, 9.4, 'elm'], [246, -40, 12.2, 'elm'], [260, -41, 8.2, 'birch'], [276, -40, 11.6, 'oak'],
 [292, -40, 9.8, 'street'], [306, -42, 13.2, 'elm'], [328, -38.5, 8.8, 'birch']
].map(([a, b, h, k]) => [...at(a, b), h, k]);
export const trees = TREES;

export const boards = [board(at(361, 43.6), WEST, 1, 1)];

export const things = [
 bin(at(168, -34.0), WEST),
 bin(at(216, -34.0), WEST),
 bin(at(300, -34.0), WEST),
 bin(at(388, 47.2), WEST)
];

const car = (a, b, g = 1) => [...at(a, b), ...(g > 0 ? U : [-U[0], -U[1]])];
export const cars = [
 car(188, 40.3), car(256, 40.2), car(318, 40.2), car(360, 40.0),
 car(205, -10.3), car(262, -10.0)
];

// ---------------------------------------------------------------- the bridge
// The bed of the old tram between the two halves goes on here where tole-bi-27.js ends it (a = 302) and comes down with the ramps to the ground at a = 420, before the end of the next block: in the photographs the descent is over well before a = 444.
// Every knot has the heights of both decks: the bed leans across from one to the other, 6 cm under their asphalt, and its edges lie hidden under theirs.
const RAW_NY = [[0, -14.86], [333.5, -13.4], [340.4, -13.45], [347.4, -13.55], [354.3, -13.8], [361.2, -14.1], [368.1, -14.5], [375.1, -14.95], [382, -15.4], [388.9, -15.9], [395.9, -16.4], [403, -16.85], [410, -17.35], [417, -17.75], [424, -18.1], [430, -18.45], [437, -18.65], [444, -18.75]];
const RAW_SY = [[0, -14.53], [333.5, -13.05], [339.9, -13.05], [346.3, -13.15], [352.8, -13.35], [359.2, -13.65], [365.7, -13.95], [372.3, -14.35], [379, -14.8], [385.7, -15.25], [392.4, -15.7], [399, -16.2], [406, -16.65], [412, -17.05], [419, -17.45], [426, -17.8], [432, -18.05], [439, -18.2], [445, -18.3]];
const mix = (K, a) => {
 let i = 0;
 while (i + 2 < K.length && K[i + 1][0] < a) i++;
 const p = K[i], q = K[i + 1], t = Math.max(0, Math.min(1, (a - p[0]) / (q[0] - p[0])));
 return p[1] + (q[1] - p[1]) * t;
};
/** the same descent squeezed between a = 333.5 and a = 420: its top is where it was, its foot is nearer the bridge */
const RAMP0 = 333.5, RAMP_OLD = 444, RAMP_END = 420, warp = a => a <= RAMP0 ? a : Math.min(RAMP_OLD, RAMP0 + (a - RAMP0) * (RAMP_OLD - RAMP0) / (RAMP_END - RAMP0));
const NY = RAW_NY.map(([a]) => [a, mix(RAW_NY, warp(a))]), SY = RAW_SY.map(([a]) => [a, mix(RAW_SY, warp(a))]);
/** inner edges of the asphalt, north and south */
const NB = [[333.6, 13.12], [342, 13.43], [360, 14.14], [380, 14.87], [399, 15.57], [419, 16.3], [444.5, 17.24]];
const SB = [[302, 5.42], [335, 5.35], [342, 6.02], [360, 5.81], [380, 5.44], [399, 5.09], [419, 4.67], [444.5, 4.19]];
const BED = [[301, 333.5, 1], [333.5, 354.3, 0], [354.3, 375.1, 0], [375.1, 395.9, 0], [395.9, 419, 0], [419, RAMP_END, 0]].map(([a0, a1, kind]) => {
 const K = [...new Set([a0, a1, ...a0 < 302 ? [308, 320] : [], ...[...NY, ...SY].map(p => p[0]).filter(a => a > a0 + .5 && a < a1 - .5)])].sort((p, q) => p - q);
 const north = a => kind ? 13.98 : mix(NB, Math.max(a, 333.6)); // the northern half widens at once at 333.5
 return {kind, w: r2([Math.max(...K.map(a => north(a) - mix(SB, a))) + .7])[0], K: K.map(a => {
  const n = north(a), s = mix(SB, a), y = (mix(NY, a) + mix(SY, a)) / 2;
  return a < 302 ? [...at(a, 9.7), y, 0] : [...at(a, (n + s) / 2), y - .06, (mix(NY, a) - mix(SY, a)) / (n - s)];
 })};
});
/** called by level.js for every tile with raised streets */
export function ways(T, X, Z) {
 if (!T.strips?.length) return;
 // The northern half crosses the border of two tiles at a = 385.7 aslant: each piece goes on under the other, or its lanes miss a wedge there.
 const more = K => K.flatMap(a => { const p = at(a, mix(NB, a) + 5.25); return [p[0] - X, p[1] - Z, mix(RAW_NY, a)]; });
 const drop = (a, b) => {
  if (b < -36 || b > 36 || a < RAMP0 || a > RAMP_OLD) return 0;
  return ((mix(NY, a) + mix(SY, a)) - (mix(RAW_NY, a) + mix(RAW_SY, a))) / 2;
 };
 T.strips = T.strips.map(s => {
  if (s.edge !== 71031) return s;
  const P = Array.from(s.P), far = k => (P[k] + X - A[0]) * U[0] + (P[k + 1] + Z - A[1]) * U[1], a0 = far(0), a1 = far(P.length - 3);
  if (Math.abs(a0 - 385.7) < 1.5) return {...s, off: s.off - (a0 - 368.1), P: [...more([368.1, 375.1, 382]), ...P]};
  if (Math.abs(a1 - 385.7) < 1.5) return {...s, P: [...P, ...more([388.9, 395.9])]};
  return s;
 });
 // the map baked the old, longer descent: bring the ways of the ramp to the new profile; the two walks that leave it for the ground at a ≈ 397 follow it only at the top
 T.strips = T.strips.map(s => {
  let changed = false; const P = Array.from(s.P), taper = s.edge === 71241 || s.edge === 71242;
  for (let k = 0; k < P.length; k += 3) {
   const qx = P[k] + X - A[0], qz = P[k + 1] + Z - A[1], a = qx * U[0] + qz * U[1], b = qx * N[0] + qz * N[1];
   let d = drop(a, b); if (d && taper) d *= Math.max(0, 1 - (a - 364) / 34);
   if (d) { P[k + 2] += d; changed = true; }
  }
  return changed ? {...s, P} : s;
 });
 // The halves belong to the tile of their own middle line, 10 m aside of the bed. Both tiles get the bed with this margin: without it a half keeps its parapet.
 const near = p => p[0] > X - 12 && p[0] < X + 524 && p[1] > Z - 12 && p[1] < Z + 524;
 for (const {kind, w, K} of BED) {
  const run = K.filter((p, i) => near(p) || K[i - 1] && near(K[i - 1]) || K[i + 1] && near(K[i + 1]));
  if (run.length > 1) T.strips.push({kind, cls: 11, flags: 68, w, lanes: 1, street: 0, edge: -1, off: 0, rail: 0, P: run.flatMap(e => [e[0] - X, e[1] - Z, e[2]]), T: run.map(e => e[3])});
 }
}

// ---------------------------------------------------------------- the picture
const WALL = {mall: [...at(395, -50), ...at(375.35, -36.45), ...at(427.0, -36.4)]};
export function draw(kit) {
 const {S, X, Z, here, y, box, hash} = kit;
 // ---- the north face of the bridge and its ramp: red-brown stone, from the old fence westwards
 const bEdge = a => a <= 333.5 ? 18.5 + 3.75 : mix([[333.5, 18.4], [385.5, 20.3], [398, 20.83]], a) + 5.25;
 for (let a = 160; a < 398; a += 2) {
  const am = a + 1, bm = bEdge(am) + .18, m = at(am, bm);
  if (!here(m[0], m[1])) continue;
  const p = at(a, bEdge(a) + .18), p2 = at(a + 2, bEdge(a + 2) + .18);
  const x0 = (p[0] + p2[0]) / 2, z0 = (p[1] + p2[1]) / 2, l = Math.hypot(p2[0] - p[0], p2[1] - p[1]);
  const tx = (p2[0] - p[0]) / l, tz = (p2[1] - p[1]) / l;
  const top = mix(NY, am) + .02, bot = y(x0, z0) - .3;
  const tone = .86 + .22 * hash(Math.floor(a / 6), 7, 31);
  box(S.trim, x0 - X, (top + bot) / 2, z0 - Z, tx, tz, l + .015, top - bot, .42, C('#8e4b39').map(v => v * tone), true);
  // darker foot course and narrow pale cap under the parapet
  box(S.trim, x0 - X, bot + .45, z0 - Z, tx, tz, l + .02, .9, .46, C('#753c30').map(v => v * tone), false);
  box(S.trim, x0 - X, top - .06, z0 - Z, tx, tz, l + .02, .13, .5, C('#b9a68f').map(v => v * tone), false);
 }
 const {wall} = walls(kit, WALL), W = wall('mall');
 if (W) {
  for (let u = .7; u < W.L - .4; u += 1.12) {
   const t = .88 + .2 * hash(u, 5, 17);
   W.B(S.trim, u, 6.8, .11, .18, 3.6, .16, C('#e2a04a').map(v => v * t));
  }
  W.B(S.trim, W.L / 2, 8.78, .12, W.L + .1, .38, .36, C('#b7ad9a'));
  W.B(S.trim, W.L / 2, 8.48, .14, W.L + .06, .16, .28, C('#7a6a58'));
 }
}
