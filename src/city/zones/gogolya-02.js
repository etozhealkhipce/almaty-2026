// Zone centre, Gogol street, segment 2 of 18: Kunaev street to Nazarbayev avenue (both sides, 285 m). The whole segment lies in the hand-made centre: the looks, glass fronts and traffic light of the Tolebaev crossing are put on world.json by centreFix; nothing is baked.
// Outlines, addresses, storeys, paths, shops, stops, crossings: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 4926377 of 28 March 2022 (west side, on the whole piece), 6211849 of 12 October 2022 and 6543113 of 9 January 2023 (eastward along it), 6052457 of 6 September 2022 (Kunaev corner), 6542985 of 9 January 2023 (Nazarbayev corner), and Esri World Imagery for roofs and yards.
// Named houses from the open map and public pages: 75/2, 75/1 and their wings at Kunaev and Nazarbayev are long nine-storey panel slabs of one residential group with shops along the ground floor (Gogol 75, Kunaev 51, Nazarbayev 76); Gogol 42 at Kunaev is a five-storey salmon plaster block of 1950s with eight entrances and shops on the ground floor; Gogol 50 / Nazarbayev 80 is a five-storey cream block of the 1990s with glazed loggias and a flat roof; Tolebaev 53 lies behind it.
// Not seen on any picture: yard sides of all houses, roofs behind the parapets, the inside of the two courtyard passages, the low one-storey annex at the Kunaev corner; they keep plain looks. Trolley wires and the temporary 2022 hoardings with brands are not repeated.
import {C} from './republic-parts.js';
import {centreWall, centreKit, wallText} from './street-kit.js';
const X0 = -296, Z0 = -161, L0 = Math.hypot(284, 25), U = [-284 / L0, 25 / L0], N = [-U[1], U[0]], r2 = v => Math.round(v * 100) / 100;
/** a = metres west along the chord from Kunaev (0) to Nazarbayev (285); c = metres north of it (north footway c about +11, south walk c about −9) */
export const at = (a, c) => [r2(X0 + a * U[0] + c * N[0]), r2(Z0 + a * U[1] + c * N[1])];
const h1 = (i, k) => { const v = Math.sin((i + 1) * 12.9898 + k * 78.233 + 3.1) * 43758.5453; return v - Math.floor(v); };

// ---------------------------------------------------------------- houses
const SH = ['flat', 'hipped', 'gabled', 'dome', 'pyramid'];
const looks = new Map([
  // Gogol 75/2 and its wing at Kunaev 51: nine-storey panel slab, grey-beige panels, flat grey roof, glazed loggias, shops below
  [82808, {kind: 3, lv: 9, h: 29.45, k: 2, sd: .42, wall: '#cbc5b4', roof: '#848480', shape: 0, balconies: true}],
  [64476, {kind: 3, lv: 9, h: 29.45, k: 2, sd: .45, wall: '#cbc5b4', roof: '#848480', shape: 0, balconies: true}],
  // Gogol 75/1 and its wing at Nazarbayev 76: the same series one shade apart
  [82322, {kind: 3, lv: 9, h: 29.45, k: 2, sd: .50, wall: '#c7c1b0', roof: '#848480', shape: 0, balconies: true}],
  [82321, {kind: 3, lv: 9, h: 29.45, k: 2, sd: .57, wall: '#ccc6b5', roof: '#82827e', shape: 0, balconies: true}],
  // lift and stair bulkheads on their roofs (min height 27 m on the map)
  [64477, {kind: 4, lv: 1, h: 32, k: 4, sd: .40, wall: '#b6b3aa', roof: '#7d7c78', shape: 0, balconies: false}],
  [64478, {kind: 4, lv: 1, h: 32, k: 4, sd: .44, wall: '#b6b3aa', roof: '#7d7c78', shape: 0, balconies: false}],
  // Gogol 42 / Kunaev 73: five storeys of salmon plaster, white frames, cornice, flat dark roof, no open balconies, shops in the ground floor
  [33638, {kind: 3, lv: 5, h: 16.85, k: 1, sd: .38, wall: '#dca594', roof: '#7b7a76', shape: 0, balconies: false}],
  // Gogol 50 / Nazarbayev 80: five storeys of pale cream plaster, flat grey roof, stacks of glazed loggias
  [68026, {kind: 3, lv: 5, h: 16.85, k: 0, sd: .44, wall: '#d7d0ba', roof: '#787772', shape: 0, balconies: true}],
  // Tolebaev 53 behind it: cream, hipped grey roof
  [73685, {kind: 3, lv: 5, h: 16.85, k: 0, sd: .52, wall: '#ddd6bc', roof: '#8a8884', shape: 1, balconies: false}],
  // Nazarbayev 80, the wing down Nazarbayev avenue
  [73688, {kind: 3, lv: 5, h: 16.85, k: 0, sd: .60, wall: '#d9d2bc', roof: '#7b7a76', shape: 0, balconies: true}],
  // low one-storey annex at the Kunaev corner, hidden behind 75/2
  [41612, {kind: 1, lv: 1, h: 4.25, k: 4, sd: .40, wall: '#cec5ae', roof: '#8b8a86', shape: 1, balconies: false}]
]);
/** a point in every house above (for the data format of the zone) */
export const houses = [
  [...at(75, 23), looks.get(82808)], [...at(200, 23), looks.get(82322)], [...at(250, 50), looks.get(82321)],
  [...at(31, 55), looks.get(64476)], [...at(92, 26), looks.get(64477)], [...at(189, 26), looks.get(64478)],
  [...at(70, -35), looks.get(33638)], [...at(210, -34), looks.get(68026)], [...at(166, -50), looks.get(73685)],
  [...at(260, -80), looks.get(73688)], [...at(21, 28), looks.get(41612)]
];

// ---------------------------------------------------------------- glass fronts of the north row
const WALL = C('#b9b4a4'), FRAME = C('#d2d0c8'), FRAME2 = C('#b9b8b1'), PLINTH = C('#5d5b56'), INK = C('#efe9d9');
const SIGN = [C('#2c2d31'), C('#382541'), C('#223a33'), C('#472722'), C('#23374a'), C('#493b29')];
const POSTER = [C('#2f6f86'), C('#b3472f'), C('#c9a23a'), C('#3c7a54'), C('#ddd2bb')];
/** shop fronts along a north wall: dark plinth, glass units with pale frames, dark fascia with plain words; stock shopfronts stay in front */
function retail(kit, W, u0, u1, {stock = [], texts = [], seed = 0}) {
  const {S} = kit, len = u1 - u0; if (!W || len < 2) return;
  const mid = (u0 + u1) / 2;
  W.B(S.trim, mid, .20, .06, len, .40, .12, PLINTH);
  W.B(S.trim, mid, 3.44, .07, len, .64, .14, C('#292a2d'));
  W.B(S.trim, mid, 3.82, .05, len, .14, .10, C('#98958b'));
  let u = u0, i = 0;
  while (u < u1 - 1) {
    let w = 5.4 + 3.1 * h1(i, seed);
    if (u + w > u1 - 4.2) w = u1 - u;
    const a = u, b = u + w, m = (a + b) / 2, q = h1(i + 20, seed), gw = w - .64;
    W.B(S.trim, a + .14, 1.72, .065, .28, 2.5, .11, WALL);
    W.B(S.gl, m, 1.72, .04, gw, 2.28, .02, [.085 + .04 * q, .10 + .04 * q, .12 + .045 * q]);
    W.B(S.met, m, 2.88, .09, gw + .1, .09, .09, FRAME);
    W.B(S.met, m, .585, .09, gw + .1, .11, .11, FRAME2);
    const n = Math.max(2, Math.round(gw / 1.55));
    for (let k = 0; k <= n; k++) W.B(S.met, a + .32 + k * (gw / n), 1.72, .095, .075, 2.32, .08, FRAME);
    if (q > .45) W.B(S.met, m, 2.34, .095, gw, .06, .06, FRAME2);
    if (h1(i + 7, seed) > .46) {
      const pc = POSTER[Math.floor(h1(i + 11, seed) * POSTER.length)], pw = Math.min(1.25, gw * .32), px = m + (h1(i + 13, seed) - .5) * (gw - pw - 1);
      W.B(S.trim, px, 1.42, .075, pw, 1.30, .03, pc.map(v => v * .9));
      W.B(S.trim, px, 1.96, .086, pw * .66, .30, .02, pc.map(v => v * 1.12));
    }
    if (!stock.some(s => Math.abs(s - m) < 3.4)) {
      W.B(S.trim, m, 3.44, .14, w - .5, .50, .08, SIGN[Math.floor(h1(i + 31, seed) * SIGN.length)]);
      const tx = texts[(i + seed) % texts.length];
      if (tx) wallText(kit, W, tx, m, 3.44, .36, INK, {offset: .19, w: .21});
    }
    u = b; i++;
  }
  W.B(S.trim, u1 - .12, 1.72, .065, .24, 2.5, .11, WALL);
}

/** the glass fronts and shop fascia of 75/2 and 75/1, words without trade marks */
export function draw(kit) {
  const tb = ['КОФЕЙНЯ', 'ОДЕЖДА', 'АПТЕКА', 'КНИГИ', 'ЦВЕТЫ', 'ПРОДУКТЫ', 'САЛОН', 'БАНК', 'ОПТИКА', 'ПЕКАРНЯ', 'ДҮКЕН'];
  const W2 = centreWall(kit, at(129.8, 16.95), at(25.0, 17.1));
  if (W2) {
    retail(kit, W2, 0, 32.3, {stock: [13.8, 29.8], texts: tb, seed: 3});
    retail(kit, W2, 42.2, W2.L, {stock: [44.8, 66.8], texts: tb, seed: 7});
  }
  const W1 = centreWall(kit, at(257.0, 17.0), at(152.2, 17.2));
  if (W1) {
    retail(kit, W1, 0, 62.6, {stock: [6, 25], texts: tb, seed: 11});
    retail(kit, W1, 72.5, W1.L, {stock: [75, 102], texts: tb, seed: 15});
  }
}

// ---------------------------------------------------------------- world fixes
/** the signalled pedestrian crossing across Gogol at Tolebaev street: the map has the crossing but no signal node */
const CROSS = [-448.39, -148.58];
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
  const sig = W.signals || [];
  const signals = sig.some(p => Math.hypot(p[0] - CROSS[0], p[1] - CROSS[1]) < 2) ? sig : [...sig, CROSS];
  return {...W, buildings: B, signals, extra: [...(W.extra || []), chunk => draw(centreKit(chunk, 0, -150, () => true))]};
}
