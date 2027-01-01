// Zone centre, Gogol street, segment 1 of 18: Dostyk avenue to Kunaev street (both sides, 417 m). All of it lies in the hand-made centre: the looks and the park fence are put on world.json by centreFix; nothing is baked.
// Outlines, addresses, storeys, paths, stops and crossings: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 6543113 of 9 January 2023 and 6211849 of 12 October 2022 (both eastward along the whole piece), Esri World Imagery for roofs and yards.
// Named houses from the open map and the city's pages: 47 and 49 flats, 51 the former women's school rebuilt for fast food, 53 the city polyclinic No. 1 (three storeys, hipped grey roof, ochre plaster, fence round the yard), 73 hotel Otrar (five storeys of Mangystau shell stone, 1981, flat roof, long slab behind its low front wings, round two-storey restaurant wing behind). The four small circles and two long low blocks in the hotel's front yard are its gates in the map: kept low and plain.
// Not seen on any picture: the backs and yards of 47, 49, the puppet theatre behind the polyclinic, the service houses behind the hotel (kept in the map's plain looks); the length of the fence is continuous as far as the frames show, its gaps at Pushkin are the gate of src/square/gate-plan.js.
import {centreWall, centreKit} from './street-kit.js';
const X0 = 119, Z0 = -199, L0 = Math.hypot(415, 38), U = [-415 / L0, 38 / L0], N = [-U[1], U[0]], r2 = v => Math.round(v * 100) / 100;
/** a = metres west along the chord from Dostyk (0) to Kunaev (417); c = metres north of it (the park lies at c about -13) */
export const at = (a, c) => [r2(X0 + a * U[0] + c * N[0]), r2(Z0 + a * U[1] + c * N[1])];
const ac = (x, z) => { const dx = x - X0, dz = z - Z0; return [dx * U[0] + dz * U[1], dx * N[0] + dz * N[1]]; };
const poly = P => P.map(p => at(...p)).flat();

// ---------------------------------------------------------------- houses
const SH = ['flat', 'hipped', 'gabled', 'dome', 'pyramid'];
const looks = new Map([
  // Gogol 47: five-storey flat block behind the trees, pale cream plaster, low hipped grey roof
  [49328, {kind: 3, lv: 5, h: 16.85, k: 0, sd: .45, wall: '#dfd6b3', roof: '#8a8a8a', shape: 1}],
  // Gogol 49: nine-storey brick block of 1965 (I-447S-26), pale cream, flat roof (map had seven storeys)
  [49324, {kind: 3, lv: 9, h: 29.5, k: 0, sd: .35, wall: '#e5dbb8', roof: '#8a8a8a', shape: 0}],
  // low house before 49 (the map's one storey): two storeys of ochre plaster, brown-red hipped roof, white-framed windows
  [52049, {kind: 4, lv: 2, h: 8.3, k: 1, sd: .5, wall: '#d9bd8d', roof: '#7b5244', shape: 1, balconies: false}],
  // Gogol 53: city polyclinic No. 1, early 1960s: three storeys of ochre plaster, dark grey-brown hipped roof, tall white-framed windows and air conditioners
  [49326, {kind: 4, lv: 3, h: 11, k: 1, sd: .55, wall: '#e6dab3', roof: '#6b665f', shape: 1, balconies: false}],
  // Gogol 73, hotel Otrar: five storeys of pale shell stone, flat roof
  [25100, {kind: 4, lv: 5, h: 18, k: 10, sd: .55, wall: '#dcd5a7', roof: '#787878', shape: 0, balconies: false}],
  // its two low front wings, the round two-storey restaurant wing behind, the four round pavilions in the yard and the two service blocks behind
  [25101, {kind: 4, lv: 1, h: 4, k: 4, sd: .4, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25102, {kind: 4, lv: 1, h: 4, k: 4, sd: .4, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25104, {kind: 4, lv: 2, h: 7, k: 10, sd: .5, wall: '#d3caa4', roof: '#6f6d66', shape: 1, balconies: false}],
  [25105, {kind: 4, lv: 1, h: 4.4, k: 4, sd: .35, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25106, {kind: 4, lv: 1, h: 4.4, k: 4, sd: .35, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25107, {kind: 4, lv: 1, h: 4.4, k: 4, sd: .35, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25108, {kind: 4, lv: 1, h: 4.4, k: 4, sd: .35, wall: '#cfc8ab', roof: '#7c7b76', shape: 1, balconies: false}],
  [25103, {kind: 4, lv: 3, h: 10, k: 4, sd: .4, wall: '#d3ccb0', roof: '#7a7974', shape: 0, balconies: false}],
  [25109, {kind: 4, lv: 4, h: 12, k: 4, sd: .4, wall: '#d3ccb0', roof: '#7a7974', shape: 0, balconies: false}]
]);
/** a point in every house of the list above (for the data format of the zone) */
export const houses = [
  [...at(35.5, 47.9), looks.get(49328)], [...at(64.5, 47.3), looks.get(49324)], [...at(72, 29), looks.get(52049)],
  [...at(186, 35), looks.get(49326)], [...at(315, 44), looks.get(25100)], [...at(275, 32), looks.get(25102)],
  [...at(323, 32), looks.get(25101)], [...at(323, 62), looks.get(25104)], [...at(312, 81), looks.get(25103)]
];
/** the park side of the street: a low dark metal railing between the pavement and the park, gaps at the north gate of src/square/gate-plan.js */
export const fences = [
  {kind: 0, h: 1.35, P: [[16, -13.5], [50, -13.5], [80, -13.5], [82.9, -16.6]].map(p => at(...p)).flat()},
  {kind: 0, h: 1.35, P: [[146.2, -13.5], [407, -13.5]].map(p => at(...p)).flat()}
];
// Gogol 51: the map draws the whole former school as one storey. It is a five-storey yellow neoclassical corner block with white trim on Pushkin, and a long single-storey fast-food wing along the pavement with a red band. Split in two here; the low wing keeps its hipped blue-grey roof.
const LOW51 = [[103, 34.9], [97, 34.6], [97, 41.9], [116, 42.3], [116, 63], [97, 62.3], [97, 48.9], [82, 48.8], [82, 19.5], [103, 19.5]];
const TALL51 = [[102.9, 19.5], [116.2, 19.5], [118.6, 20.2], [119.6, 21.8], [120, 23.9], [120, 35], [102.9, 35]];
const inPoly = (a, c, P) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > c) !== (P[j][1] > c) && a < (P[j][0] - P[i][0]) * (c - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; };

export function centreFix(W0) {
  let W = W0;
  const B = W.buildings.slice();
  for (let i = 0; i < B.length; i++) {
    const L = looks.get(B[i].id);
    if (!L) continue;
    const b = {...B[i]};
    delete b.st;
    b.sr = {k: L.k, wall: L.wall, roof: L.roof || null, sd: L.sd, known: true};
    b.look = L;
    if (L.lv !== undefined) b.lv = L.lv;
    if (L.h !== undefined) b.h = L.h;
    if (L.wall) b.c = L.wall;
    if (L.roof) b.r = L.roof;
    if (L.shape !== undefined) b.s = SH[L.shape] || b.s;
    if (L.kind !== undefined) b.kind = L.kind;
    B[i] = b;
  }
  let shops = W.shops;
  const i51 = B.findIndex(b => b.id === 49325);
  if (i51 >= 0) {
    const old = B[i51];
    B[i51] = {...old, P: poly(LOW51), lv: 1, h: 5, c: '#e5ddb3', r: '#93aeb8', s: 'hipped',
      sr: {k: 8, sd: .34, wall: '#e5ddb3', roof: '#93aeb8', known: true},
      look: {kind: 1, lv: 1, h: 5, k: 8, sd: .34, wall: '#e5ddb3', roof: '#93aeb8', shape: 1, balconies: false, shops: 1}};
    const nb = {P: poly(TALL51), H: [], h: 17.6, m: 0, lv: 5, c: '#e8deb2', r: '#8a857c', s: 'flat', k: 'office', a: 290, id: -30701,
      sr: {k: 1, sd: .45, wall: '#e8deb2', roof: '#8a857c', known: true},
      look: {kind: 4, lv: 5, h: 17.6, k: 1, sd: .45, wall: '#e8deb2', roof: '#8a857c', shape: 0, balconies: false}};
    B.push(nb);
    const ni = B.length - 1;
    shops = W.shops.map(s => {
      if (s[5] !== i51) return s;
      const [a, c] = ac(s[0], s[1]);
      return inPoly(a, c, TALL51) ? [...s.slice(0, 5), ni] : s;
    });
  }
  return {...W, buildings: B, shops, fences: [...(W.fences || []), ...fences.map(f => f.P.flat())],
    extra: [...(W.extra || []), chunk => draw(centreKit(chunk, 0, -190, () => true))]};
}

/** the fast-food front of Gogol 51 on the pavement side: dark base, glass, white trim, red band, ochre panel on the rounded corner (no names or logos) */
export function draw(kit) {
  const {S, here} = kit;
  const p0 = at(119.8, 19.5), p1 = at(82.2, 19.5);
  if (!here((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)) return;
  const W = centreWall(kit, p0, p1); if (!W) return;
  const L = W.L, RED = [.42, .04, .028], WHITE = [.62, .61, .57], DARK = [.055, .06, .065], STONE = [.24, .235, .22], WOOD = [.36, .235, .12];
  W.B(S.trim, L / 2, .17, .16, L, .34, .32, STONE);
  W.B(S.trim, L / 2, 1.6, .1, L, 2.9, .2, DARK);
  // tall narrow windows of the low wing, and the wide shop windows near the crossing
  for (let u = 18.4; u < L - 1.2; u += 2.9) {
    W.B(S.met, u, 1.78, .19, 1.62, 2.16, .08, WHITE);
    W.B(S.gl, u, 1.78, .2, 1.34, 1.9, .06, [.045, .06, .075]);
  }
  for (let u = 3.5; u < 16.2; u += 4.2) {
    W.B(S.met, u, 1.76, .2, 3.1, 2.2, .08, [.1, .105, .11]);
    W.B(S.gl, u, 1.76, .215, 2.74, 1.86, .05, [.04, .055, .07]);
  }
  // ochre panelled corner and the red fascia with a white edge
  W.B(S.trim, 1.35, 1.95, .24, 2.7, 3.3, .48, WOOD);
  for (const g of [-.9, -.3, .3, .9]) W.B(S.trim, 1.35 + g, 1.95, .5, .05, 3.1, .04, WOOD.map(v => v * .65));
  W.B(S.trim, L / 2, 3.33, .25, L, .66, .5, RED);
  W.B(S.trim, L / 2, 3.72, .27, L, .08, .54, WHITE);
  W.B(S.trim, L / 2, 2.97, .27, L, .08, .54, WHITE);
  for (let u = 4; u < L - 1; u += 1.6) W.B(S.trim, u, 3.72, .285, .07, .09, .57, WHITE);
}
