// Helmets and shoes for the kits, sculpted on the standing figure of src/hero.js and hung on his bones: node tools/bikes/gear.mjs → public/bikes/helmet-road.bin, shoes-road.bin   (our own shapes, no maker's design)
import fs from 'node:fs'; import { MAT, TAU, Part, rod, tube, turned, surface, blade, ball, box, drum, blend, carve, twin, both, mirror, field } from './parts.mjs'; import { THREE, common, lerp, clamp, ss, save, made } from './sculpt.mjs'; import { RIG } from '../people/bend.mjs';
const { B } = RIG, OUT = new URL('../../public/bikes/', import.meta.url).pathname, HD = .012, HEAD = B.head; fs.mkdirSync(OUT, { recursive: true });
const say = (n, r) => console.log(n, r.tris, 'triangles', r.kb.toFixed(0), 'KB');

/* ---------- glasses and straps, for every helmet ---------- */
function glasses(p, { tall = .025, lens = MAT.lens } = {}) {
  const N = 26, M = 6, pos = [], ix = [], at = (a, v, grow = 0) => { const h = tall - .010 * (a / 1.24) ** 2 - (v < 0 ? .0145 * Math.exp(-((a / .15) ** 2)) : 0), r = 1 - .035 * v * v; return [Math.sin(a) * (.0905 * r + grow), 1.6655 - HD + v * h * .92, -.004 - Math.cos(a) * (.1035 * r + grow) - .015 * Math.cos(a)]; };
  for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) pos.push(...at(lerp(-1.24, 1.24, i / N), j / M * 2 - 1)); for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const nr = pos.map((v, i) => (i % 3 === 1 ? (v - 1.66) * 3 : i % 3 === 0 ? v / .0905 : (v + .004) / .1185)), g = made(pos, ix, nr); p.add(g, lens, HEAD); const back = made(pos, ix, nr.map(v => -v)); p.add(back, MAT.dark, HEAD);
  p.add(tube(Array.from({ length: 15 }, (_, i) => at(lerp(-1.24, 1.24, i / 14), .97, .0006)), .0026, 34, 6), MAT.accent, HEAD); p.add(tube(Array.from({ length: 17 }, (_, i) => at(lerp(-1.2, 1.2, i / 16), -.98, .0002)), .0013, 40, 4), MAT.plastic, HEAD);
  for (const s of [-1, 1]) p.add(tube([at(s * 1.24, .55), [s * .0885, 1.669 - HD, -.012], [s * .0865, 1.664 - HD, .022], [s * .084, 1.652 - HD, .045]], .0027, 12, 6), MAT.accent, HEAD);
}
function straps(p, low = .012) { for (const s of [-1, 1]) for (const z of [-.050, .062]) p.add(tube([[s * .094, 1.705 - HD, z], [s * .0895, 1.660 - HD, z * .5 - .002], [s * .0815, 1.606 - HD, -.010]], .0026, 9, 5), MAT.strap, HEAD); p.add(tube([[-.0815, 1.606 - HD, -.010], [-.078, 1.590 - HD, -.018], [-.048, 1.5575 - HD, -.054], [0, 1.5455 - HD, -.068], [.048, 1.5575 - HD, -.054], [.078, 1.590 - HD, -.018], [.0815, 1.606 - HD, -.010]], .0030, 26, 5), MAT.strap, HEAD); for (const s of [-1, 1]) p.add(surface(box([s * .0818, 1.603 - HD, -.010], [.0026, .0075, .0062], .002), .0012, 90), MAT.plastic, HEAD); p.add(surface(box([.050, 1.5595 - HD, -.052], [.0050, .0105, .0045], .002, [0, .6, -.7]), .0014, 90), MAT.plastic, HEAD); void low; }

/* ---------- road: light, many vents ---------- */
function helmetRoad() {
  const p = new Part(), y0 = 1.692 - HD, C = [0, y0, .012], R = [.1085, .1185, .1425], outer = d => blend(.03, ball(C, R.map(v => v - d)), ball([0, y0 + .010, .058], [.096 - d, .098 - d, .122 - d])), low = z => y0 + lerp(.022, -.004, ss(-.14, .02, z)) - .030 * ss(.04, .17, z), rim = (d = 0) => field((x, y, z) => (low(z) + d + .010 * bell2(x) - y) * .96, C, .3);
  function bell2(x) { return -.6 * Math.min(1, Math.abs(x) / .11) ** 3; }
  const on = (x0, f, k = 1) => { const q = Math.sqrt(1 - (x0 / R[0]) ** 2); return [x0 * k, C[1] + (R[1] + .002) * q * Math.sin(f / 57.3), C[2] - (R[2] + .002) * q * Math.cos(f / 57.3)]; }, slot = (x0, a, b, w = .0075) => { const rows = []; for (let i = 0; i <= 5; i++) { const f = lerp(a, b, i / 5), P = on(x0, f), n = [P[0] - 0, (P[1] - C[1]) * 1.1, P[2] - C[2]], k = Math.sin(Math.PI * (.12 + .76 * i / 5)) ** .7; rows.push({ p: P, w: w * k, f: .034, b: .034, t: w * k, up: n }); } return blade(rows, { n: 14 }); };
  const cuts = [slot(0, 24, 62, .0085), slot(0, 74, 112), slot(0, 124, 150)]; for (const s of [-1, 1]) cuts.push(slot(s * .0305, 19, 66, .0088), slot(s * .0305, 78, 118), slot(s * .031, 128, 152), slot(s * .0605, 17, 58, .0090), slot(s * .0605, 72, 118, .0080), slot(s * .0850, 26, 92, .0062));
  const inner = ball([0, y0 - .002, .012], [.0985, .1055, .1310]), shell = carve(common(common(outer(0), field((x, y, z) => -outer45.f(x, y, z), C, .3), .001), rim(0), .002), .003, ...cuts); 
  p.add(surface(shell, .0021, 7600, { lo: [-.125, y0 - .045, -.150], hi: [.125, y0 + .13, .20], weight: .9 }), MAT.shell, HEAD);
  p.add(surface(carve(common(outer(.0040), rim(.0035), .003), .004, inner, ...cuts), .0025, 4200, { lo: [-.125, y0 - .045, -.150], hi: [.125, y0 + .13, .20], weight: .6 }), MAT.foam, HEAD);
  // the cradle at the back of the head with its wheel
  p.add(tube([[-.090, y0 - .020, .04], [-.074, y0 - .045, .088], [0, y0 - .052, .118], [.074, y0 - .045, .088], [.090, y0 - .020, .04]], .0034, 26, 6), MAT.plastic, HEAD); p.add(rod([0, y0 - .052, .114], [0, y0 - .053, .127], .0135, .0125, 18), MAT.accent, HEAD);
  glasses(p); straps(p); return p;
}
const y1 = 1.692 - HD, outer45 = blend(.03, ball([0, y1, .012], [.1085, .1185, .1425].map(v => v - .0045)), ball([0, y1 + .010, .058], [.0915, .0935, .1175]));

/* ---------- shoes: stiff sole, two dials, cleats ---------- */
function shoesRoad() {
  const p = new Part(), X = .112, floor = .0245, top = field((x, y, z) => { const u = (z + .02) / .1; return y - lerp(.119, .110, ss(-.2, .5, u)); }, [X, .1, 0], .2);
  const last = blend(.026, ball([X, .056, .034], [.0335, .046, .0385]), ball([X, .078, .012], [.0355, .050, .0460]), ball([X + .001, .062, -.034], [.0385, .046, .056]), ball([X + .0035, .046, -.092], [.0465, .034, .058]), ball([X - .002, .040, -.136], [.0405, .0275, .050]), ball([X - .010, .037, -.158], [.0260, .0215, .034]));
  const upper = carve(common(common(last, field((x, y, z) => floor + .004 * ss(-.11, -.19, z) + .003 * ss(-.02, .03, z) * (1 - ss(.03, .07, z)) - y, [X, 0, 0], .3), .004), top, .004), .004, ball([X, .118, .014], [.0275, .046, .0345]));
  const S = (g, m) => { p.add(g, m, B.footR, (x, y, z) => [(z + .19) * 10, y * 10]); p.add(mirror(g), m, B.footL, (x, y, z) => [(z + .19) * 10, y * 10]); };
  S(surface(upper, .0017, 3000, { lo: [X - .06, .014, -.205], hi: [X + .06, .13, .085], weight: 1 }), MAT.shoe);
  const plate_ = common(field((x, y, z) => last.f(x, Math.max(y, .034), z) - .0012, [X, .03, -.05], .2), field((x, y, z) => { const c = floor + .004 * ss(-.11, -.19, z) + .003 * ss(-.02, .03, z) * (1 - ss(.03, .07, z)); return Math.max(y - c - .0012, c - .0036 - y); }, [X, .02, -.05], .2), .0015); S(surface(plate_, .0016, 900, { lo: [X - .065, .014, -.21], hi: [X + .065, .036, .085], weight: 1 }), MAT.sole);
  S(surface(blend(.003, box([X - .002, .0185, -.108], [.0275, .0034, .0145], .003), box([X - .002, .0185, -.085], [.0215, .0034, .0150], .003), box([X - .002, .0183, -.128], [.0125, .0032, .0080], .003)), .0013, 420), MAT.accent); S(surface(box([X, .0195, .044], [.0190, .0042, .0145], .003), .0015, 160), MAT.hood);
  // tongue, wires and the two dials on the outside
  const wire = (z, y, w) => tube([[X - .031 * w, y - .020, z + .004], [X - .016 * w, y - .003, z], [X, y + .0022, z - .002], [X + .017 * w, y - .003, z - .002], [X + .033 * w, y - .021, z - .004]], .0011, 14, 4), Y = z => { let y = .14; while (y > .03 && last.f(X, y, z) > 0) y -= .0005; return y; }; for (const z of [-.036, -.050, -.064, -.078, -.092]) S(wire(z, Y(z) + .001, 1), MAT.strap);
  for (const [z, dy] of [[-.044, .017], [-.080, .014]]) { const yy = Y(z) - dy; let x = X + .06; while (x > X && last.f(x, yy, z) > 0) x -= .0005; const n = new THREE.Vector3(.78, .62, 0), a = [x - .001, yy, z], b = [x + n.x * .0085, yy + n.y * .0085, z]; S(rod(a, b, .0105, .0098, 18), MAT.plastic); S(rod(b, [b[0] + n.x * .0008, b[1] + n.y * .0008, z], .0062, .0058, 14), MAT.accent); }
  // the soft collar round the ankle
  S(tube(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * TAU; return [X + Math.sin(a) * .0300, .1055 - .0075 * Math.cos(a), .013 - Math.cos(a) * .0375]; }), .0040, 34, 7, false), MAT.dark); return p;
}
const want = process.argv.slice(2), all = { 'helmet-road': helmetRoad, 'shoes-road': shoesRoad }; for (const n in all) if (!want.length || want.includes(n)) say(n, save(OUT + n + '.bin', { all: all[n]() })); process.exit(0);
