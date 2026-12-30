// The streets round the park, the side of the park: where things lie. Game metres, no three.
// Axes, footways, car parks and crossings: OpenStreetMap. Order and widths of the strips, fence, signs, cycle lane: pictures from the road (KartaView, September and October 2022)
// and from above (Commons, 5 March 2023, CC BY-SA 4.0). That picture is 4 m off at Kazybek bi and 7 m at Kunaev, so from it only distances across a street are taken, never places. docs/SQUARE.md
const { hypot, max } = Math;
/** Kazybek bi, west to east: a point of the axis and the metres from there to the middle of the footway of the map */
const K = [[-239.29, 213.64, 14.52], [-226.08, 212.39, 14.06], [-212.87, 211.13, 13.61], [-199.66, 209.88, 13.15], [-186.44, 208.62, 12.7], [-173.23, 207.37, 12.24], [-160.02, 206.11, 11.79], [-146.81, 204.86, 11.33], [-133.6, 203.6, 10.88], [-121.5, 202.5, 10.51], [-108.26, 201.25, 10.65], [-95.02, 200, 11.37], [-81.78, 198.75, 12.09], [-68.54, 197.5, 12.8], [-55.3, 196.25, 13.52], [-42.06, 195, 14.24], [-28.82, 193.75, 14.96], [-15.58, 192.5, 15.67], [-2.34, 191.25, 16.39], [10.9, 190, 17.11], [24.27, 188.73, 16.76], [37.64, 187.46, 16.41], [51.01, 186.19, 16.26], [64.38, 184.92, 16.19], [77.75, 183.65, 16.13], [91.12, 182.38, 16.07], [104.49, 181.11, 16], [117.86, 179.84, 15.94], [144.6, 177.3, 15.6], [155.1, 176.3, 15.37], [171.2, 174.8, 14.77], [183.77, 173.61, 14.68], [196.33, 172.42, 14.59], [208.9, 171.23, 14.5], [221.47, 170.04, 14.41], [234.03, 168.86, 14.32], [246.6, 167.67, 14.23], [259.17, 166.48, 14.14], [271.73, 165.29, 14.05]];
/** here the ground is paved from the kerb to the park: crossings, and the forecourt opposite Dostyk (x from, to) */
const OPEN = [[-139, -127], [5.5, 13], [128, 180]], HALF = 2.3;
/** metres from the axis to just behind the edge of the kerb of the map, which is not quite straight: nothing soft may lie in front of the stones */
const EDGE = [[-300, 6.66], [-135, 6.66], [-55, 6.72], [0, 6.74], [140, 6.725], [170, 6.745], [300, 6.755]], kazKerb = x => { let i = 0; while (i < EDGE.length - 2 && x > EDGE[i + 1][0]) i++; const [a, b] = [EDGE[i], EDGE[i + 1]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]) + .02; };
/** a station anywhere between two others */
const station = x => { for (let i = 0; i + 1 < K.length; i++) if (x >= K[i][0] && x <= K[i + 1][0]) { const t = (x - K[i][0]) / (K[i + 1][0] - K[i][0]); return K[i].map((v, k) => v + (K[i + 1][k] - v) * t); } return x < K[0][0] ? K[0] : K.at(-1); };
/** a point d metres from the axis towards the park */
export const kaz = (x, d) => { const s = station(x), a = station(s[0] - 6), b = station(s[0] + 6), l = hypot(b[0] - a[0], b[1] - a[1]); return [s[0] + (b[1] - a[1]) / l * d, s[1] - (b[0] - a[0]) / l * d]; };
export const kazFoot = x => { const f = station(x)[2]; return [max(f - HALF, 9.4), f + HALF]; };
const kunX = z => -261.2 + .0916 * (z - 215.8);
/** Kunaev is straight: z along it, d metres from the axis towards the park */
export const kun = (z, d) => [kunX(z) + .9958 * d, z - .0912 * d];
/** metres from the axis to the kerb of the map, which runs a little askew */
export const kunKerb = z => { const T = [[-140, 6.96], [-70, 7.14], [40, 7.84], [190, 6.83]], i = z < -70 ? 0 : z < 40 ? 1 : 2, [a, b] = [T[i], T[i + 1]]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); };
export const KUN = { z0: -136, z1: 184, foot: [10.5, 14], fence: 14.35, station: [20.5, 35] };

// ---- the ground: convex pieces {k: soft | pave | ditch | road, P}
const strip = (p, a, b, k) => ({ k, P: [p(a[0], a[1]), p(b[0], b[1]), p(b[0], b[2]), p(a[0], a[2])] });
export const PIECES = [], DITCHES = [];
{ const X = [...new Set([...K.map(s => s[0]), ...OPEN.flat()])].sort((a, b) => a - b); let run = null; const end = () => { if (run) DITCHES.push(run); run = null; };
  for (let i = 0; i + 1 < X.length; i++) { const [a, b] = [X[i], X[i + 1]], m = (a + b) / 2, [a0, a1] = kazFoot(a), [b0, b1] = kazFoot(b), open = OPEN.some(o => m > o[0] && m < o[1]);
    if (open) { end(); PIECES.push(strip(kaz, [a, kazKerb(a), a1], [b, kazKerb(b), b1], 'pave')); continue; }
    PIECES.push(strip(kaz, [a, a0, a1], [b, b0, b1], 'pave')); if (Math.min(a0, b0) < 10.4) { end(); PIECES.push(strip(kaz, [a, kazKerb(a), a0], [b, kazKerb(b), b0], 'soft')); continue; }
    PIECES.push(strip(kaz, [a, kazKerb(a), a0 - .8], [b, kazKerb(b), b0 - .8], 'soft'), strip(kaz, [a, a0 - .8, a0 - .35], [b, b0 - .8, b0 - .35], 'ditch'), strip(kaz, [a, a0 - .35, a0], [b, b0 - .35, b0], 'soft'));
    run ||= { up: [kaz(a, a0 - .8)], low: [kaz(a, a0 - .35)] }; run.up.push(kaz(b, b0 - .8)); run.low.push(kaz(b, b0 - .35)); } end(); }
{ const [s0, s1] = KUN.station, [f0, f1] = KUN.foot; PIECES.push(strip(kun, [KUN.z0, f0, f1], [KUN.z1, f0, f1], 'pave')); PIECES.push(strip(kun, [s0, 8, f0], [s1, 8, f0], 'pave')); for (const [a, b] of [[-130, -70], [-70, s0], [47, 181]]) PIECES.push(strip(kun, [a, kunKerb(a) + .02, f0], [b, kunKerb(b) + .02, f0], 'soft')); }
/** trees by the kerb of Kunaev where the map has none: that they stand there every 6 to 9 m is seen from the road, the single place is not */
export const NEW_TREES = [-126, -117.5, -108, -99.5, -91, -81.5, 107, 115.5, 123, 132, 140.5, 149, 157, 166, 174.5].map((z, i) => [...kun(z, 9.2 + .35 * Math.sin(i * 7.3)), 13.5 + 3.2 * Math.sin(i * 4.1), 0]);
/** two car parks of the map on Zenkov street: the asphalt goes on without a kerb. edge = the new kerb, asphalt on its left hand looking along it from above */
export const YARDS = [
  { P: [[250.3, -191.1], [258.8, -84.2], [267.6, -84.6], [260.8, -163.9], [260.2, -171.1], [258.4, -191.6]], edge: [267.2, -84.582, 258.8, -84.2, 250.3, -191.1, 258, -191.575] },
  { P: [[287.1, 85.2], [292.2, 84.7], [297.5, 151.8], [291.9, 152.2]], edge: [287.35, 85.175, 292.2, 84.7, 297.5, 151.8, 292.15, 152.182] },
  // Gogol street at the gate: the kerb lies 3 m nearer to the forecourt than the map draws it
  { P: [[-34, -181.7], [-34, -181], [-29, -177.8], [-3.4, -180], [0, -180.2], [3, -184.6], [3, -185.4]], edge: [3, -184.6, 0, -180.2, -3.4, -180, -29, -177.8, -34, -181] },
]; for (const y of YARDS) PIECES.push({ k: 'road', P: y.P });
/** crossings: those of the gate moved to where the picture shows them, one over the mouth of Zenkov street. x, z, along the road, length */
export const ZEBRA = [{ at: [-31.4, -188.3], to: [-27.2, -186.8, .9956, -.0937, 17.2] }, { at: [-4.3, -190.9], to: [-2.2, -189, .9956, -.0937, 17.6] }, { to: [260, -194.4, .083, .9965, 4.6] }];

// ---- the iron fence of the park: runs of [x, z] with gaps where a path of the map goes through
const cut = (a, b, gaps, w0) => { const o = []; let s = a; for (const g of [...gaps].sort((p, q) => p - q)) { const w = g === 124.8 ? 4 : w0/* that path runs in at a slant */; if (g - w > s) o.push([s, g - w]); s = g + w; } if (b > s) o.push([s, b]); return o; };
const line = (p, a, b, d) => { const n = max(1, Math.round((b - a) / 13)); return Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return p(t, typeof d === 'function' ? d(t) : d); }); };
export const FENCES = [...[[-239, -139], [-127, -73]/* no fence before the banquet hall */, [13, 128], [180, 271]].flatMap(([a, b]) => cut(a, b, [-116.3, 42.8, 124.8].filter(g => g > a && g < b), 2).map(r => ({ s: 'kaz', L: line(kaz, ...r, x => kazFoot(x)[1] + .3) }))), ...cut(KUN.z0, KUN.z1, [15.9, 32], 2.3).map(r => ({ s: 'kun', L: line(kun, ...r, KUN.fence) }))];
/** signs [x, z, turn, kind], kind 0 crossing (blue, a white triangle), 1 parking (a blue plate over a small white one). No lettering */
export const SIGNS = [[...kaz(-127.5, 7.75), 1.48, 0], [...kun(46, 8.2), .09, 0], [...kaz(126.5, 7.9), 1.48, 1]];
/** planters of light stone on the forecourt opposite Dostyk */
export const TUBS = [...[134, 137, 140].map(x => [...kaz(x, 17.6), .09]), ...[167, 170.3, 173.6, 177].map(x => [...kaz(x, 16.6), .09])];
/** the bicycle station: ten stands in a row, a blue pillar, three short posts */
export const BIKES = Array.from({ length: 10 }, (_, i) => kun(22.6 + i * .95, 9.2)), PILLAR = kun(21.3, 9.4), STUBS = [32.7, 33.7, 34.6].map(z => kun(z, 8.35));
/** gratings in the gutter */
export const GRATES = [kaz(-106, 6.75)];
const pole = (p, r) => [p[0], p[1], r];
export const STREET_POSTS = [...SIGNS.map(p => pole(p, .06)), pole(PILLAR, .2), ...STUBS.map(p => pole(p, .08))];
const wall = (A, B, hw) => ({ x: (A[0] + B[0]) / 2, z: (A[1] + B[1]) / 2, ry: -Math.atan2(B[1] - A[1], B[0] - A[0]), hl: hypot(B[0] - A[0], B[1] - A[1]) / 2, hw });
/** a tree that would stand in the fence stands half a metre behind it */
export function clearOfFence(x, z) { for (const f of FENCES) for (let i = 0; i + 1 < f.L.length; i++) { const [A, B] = [f.L[i], f.L[i + 1]], l = hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / l, uz = (B[1] - A[1]) / l, t = (x - A[0]) * ux + (z - A[1]) * uz, d = (x - A[0]) * uz - (z - A[1]) * ux; if (t < -.3 || t > l + .3 || Math.abs(d) > .6) continue; const s = f.s === 'kaz' ? 1 : -1; return [x + uz * (s * .75 - d), z - ux * (s * .75 - d)]; } return null; }
/** trees and lanterns of the map that would stand on the pavement stand behind the fence, as on the pictures; null = there is no room */
export function behindFence(x, z) { if (x < -240 && z > KUN.z0 && z < KUN.z1 - 8) return z > KUN.station[0] - 2 && z < KUN.station[1] + 1 ? null : kun(z, KUN.fence + 1.2); const u = 2 * x - kaz(x, 14)[0]; return OPEN.some(o => u > o[0] - 1 && u < o[1] + 1) ? null : kaz(u, kazFoot(u)[1] + 1.3); }
/** the signal posts at Dostyk are painted yellow (the posts themselves: src/solids.js) */
export const YELLOW = [[147.51, 169.93], [161.46, 168.7], [148.74, 183.88], [162.69, 182.65]];
export const STREET_WALLS = [...FENCES.flatMap(f => f.L.slice(1).map((p, i) => wall(f.L[i], p, .06))), ...TUBS.map(([x, z, a]) => ({ x, z, ry: a, hl: .55, hw: .55 })), wall(BIKES[0], BIKES.at(-1), .85)];
/** marks on the road: runs [from, to] of short dashes beside the parked cars on Kazybek bi, and the lines of the cycle lane on Kunaev (metres inside the kerb) */
export const DASHES = [[-238, -141], [-125, -4]], LANE = [.35, 1.3, 1.65];
