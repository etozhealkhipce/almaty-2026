// Seifullina, segment 9 of 17: Timiryazeva street to Al-Farabi avenue, part 2 of 2.
// The piece runs from (-1164, 3250) to (-1017, 3620) in metres (x east, z south), both sides, first row of houses.
// OSM outlines and aerials; photographs: sheet-1.jpg, sheet-2.jpg, sheet-3.jpg, above.jpg.
// What no photograph shows gets a plain modest look and a comment that says so.
import {modern,five,nine,stalin,streetLamp,bench,bin,fence,door} from './street-kit.js';
import {r2} from './republic-parts.js';

const x0 = -1164, z0 = 3250, x1 = -1017, z1 = 3620;
const dx = x1 - x0, dz = z1 - z0;
const L = Math.hypot(dx, dz);
const ux = dx / L, uz = dz / L;
const vx = -uz, vz = ux;
const at = (a, b) => r2([x0 + a * ux + b * vx, z0 + a * uz + b * vz]);
const box = (a, c, b, d) => [at(a, b), at(c, b), at(c, d), at(a, d)];

export const houses=[
  // Nurly Tau and modern complex high-rise towers (glass-and-steel facade, multi-storey)
  [-1173.7, 3287.5, modern({lv:22, wall:'#d0d4dc', plinth:'#70747c', shops:1})],
  [-1122.3, 3292.3, modern({lv:22, wall:'#c8ccd4', plinth:'#686c74', shops:1})],
  [-1104.5, 3320.3, modern({lv:20, wall:'#d4d8dc', plinth:'#74787c', shops:1})],
  // Commercial frontage / retail frontage (2 storeys)
  [-1121.7, 3374.6, {lv:2, kind:1, k:4, sd:.5, wall:'#c5bfae', h:7.5, shape:0, shops:1}],
  // Multi-storey residential apartment blocks (concrete panels, balconies)
  [-1136.0, 3410.0, five('panel', {lv:14, wall:'#c8c4b8', plinth:'#848076', sd:.4, shops:0, balconies:true})],
  [-1137.8, 3420.0, five('panel', {lv:16, wall:'#d0ccc0', plinth:'#8a8478', sd:.5, shops:0, balconies:true})],
];

export const clear=[
  box(0, L, -25, 25),
];

const lampAngle = Math.atan2(ux, -vx);
export const lamps=[
  ...[40, 80, 120, 160, 200, 240, 280, 320, 360].map(a => streetLamp(at(a, -12), lampAngle + Math.PI)),
  ...[60, 100, 140, 180, 220, 260, 300, 340, 380].filter(a => a !== 340).map(a => streetLamp(at(a, 12), lampAngle)),
];

export const trees=[
  ...[20, 50, 80, 110, 140, 170, 200, 230, 260, 290, 320, 350, 380].filter(a => ![110, 260].includes(a)).map(a => [...at(a, -16), 4.5, 'elm']),
  ...[35, 65, 95, 125, 155, 185, 215, 245, 275, 305, 335, 365].filter(a => ![275, 335].includes(a)).map(a => [...at(a, 16), 4.2, 'elm']),
];

export const fences=[
  fence([at(40, 12), at(360, 12)], 4, 1.8),
  fence([at(40, -12), at(360, -12)], 3, 2.5),
];

export const inlay=[
  [2, box(20, L - 20, -14, 14)],
];

export const things=[
  bench(at(100, 14), 90, 'bench_cast'),
  bench(at(250, 14), 90, 'bench_cast'),
  bin(at(102, 14), 0, 'bin'),
  bin(at(252, 14), 0, 'bin'),
];
