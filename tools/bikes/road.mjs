// The road bicycle: an aero frame of our own drawing on the numbers of the class (stack 548, reach 387, head 73.25, seat 73.5, stays 408, drop 70, wheelbase 986, trail 55 mm).
// Space of the game: the origin under the rear axle on the road, forward = −z, his right = +x.
import { MAT, R, TAU, Part, rod, tube, slab, turned, plate, surface, blade, ball, box, drum, blend, carve, twin, both, mirror, field, tyreAndRim, spokes, hub, rotor, cassette, chain, cranks, pedal, saddle, bottle, caliper, mech } from './parts.mjs';
import { lerp, THREE } from './sculpt.mjs';
export const GEO = { R, wb: .986, bb: [.268, -.402], rake: 16.75 * Math.PI / 180, offset: .045, crank: .17 };
const [by, bz] = GEO.bb, ca = Math.cos(GEO.rake), sa = Math.sin(GEO.rake), AX = [R, -GEO.wb], A0 = [AX[0] - GEO.offset * sa, AX[1] + GEO.offset * ca], S = t => [A0[0] + ca * t, A0[1] + sa * t]; // a point of the steering axis
const head = (t, x = 0) => [x, ...S(t)], st = t => [0, by + Math.sin(73.5 / 57.29578) * t, bz + Math.cos(73.5 / 57.29578) * t];                              // the seat tube, t from the bottom bracket
export const SPEC = { R, wb: GEO.wb, rake: GEO.rake, pivot: head(.40), seat: [0, .902, -.195], bb: [0, by, bz], crank: .17, peg: [.122, by, bz], bar: [.856, -.965, .2026], standAt: [-.075, R, 0], lean: .07, sus: { f: [.0015, .0025], r: [.0015, .0025] },
  // the second place for his hands, at speed: the drops
  low: [.774, -.957, .2138] };

// what his right hand meets: tape, hood and lever (also for tools/bikes/grip.mjs)
const path = [[.168, .8455, -.8845], [.187, .845, -.8915], [.200, .8435, -.909], [.2045, .841, -.935], [.2052, .833, -.963], [.2062, .814, -.9835], [.2080, .787, -.987], [.2105, .759, -.973], [.2130, .738, -.944], [.2150, .7275, -.908], [.2165, .7245, -.872]];
const hood = blend(.010, blade([{ p: [.2045, .8475, -.918], w: .0152, f: .0165, b: .0132 }, { p: [.2042, .8545, -.948], w: .0158, f: .0200, b: .0150, t: .0145 }, { p: [.2036, .8610, -.982], w: .0158, f: .0200, b: .0165, t: .0145 }, { p: [.2030, .8735, -1.006], w: .0148, f: .0190, b: .0170, t: .0135 }, { p: [.2025, .8960, -1.0165], w: .0112, f: .0125, b: .0135, t: .0100 }], { n: 22 }), box([.2038, .846, -.999], [.0125, .0125, .0125], .006));
const lever = blend(.004, blade([{ p: [.2040, .8480, -1.0125], w: .0045, f: .0112, b: .0112, up: [1, 0, 0] }, { p: [.2055, .8180, -1.0290], w: .0032, f: .0098, b: .0092, up: [1, 0, 0] }, { p: [.2080, .7800, -1.0270], w: .0029, f: .0092, b: .0082, up: [1, 0, 0] }, { p: [.2115, .7480, -1.0090], w: .0029, f: .0088, b: .0072, up: [1, 0, 0] }, { p: [.2145, .7330, -.9960], w: .0030, f: .0075, b: .0060, up: [1, 0, 0] }], { n: 18 }), box([.204, .846, -1.0085], [.0098, .0085, .0060], .003));
/** where to begin the search of grip.mjs; near: which of the shapes a finger has to touch (0 thumb … see FINGERS of hand.mjs: 0 index, 1 middle, 2 ring, 3 little, 4 thumb) */
export const GRIPS = {
  hoods: { fore: [.02, -.55, -.83], near: { 0: 1, 1: 1, 4: 0, palm: 0 }, start: [-.10, -.65, .85, .206, .858, -.978, .5, .45, .8], wrist: .35, web: [.2005, .884, -.990], keep: [[0, -.35, .15], [1, -.85, -.45], [2, .5, 1.15]], prox: .05, palm: [1.6, 1.2, .2, 1.2, .8, .2] },
  drops: { holds: 'hoods', fore: [.05, -.62, -.78], near: { 0: 2, 1: 2, 2: 2, 3: 2, 4: 2, palm: 2 }, start: [0, -.55, 1.25, .2115, .752, -.955, .6, .85, .9], wrist: .4, keep: [[0, -.2, .25], [1, -.9, -.3], [2, .9, 1.6]] },
};
export const HOLDS = { hoods: [hood, lever, blade(path.map(p => ({ p, w: .0149 })), { n: 40 })] };

export function build() {
  const frame = new Part(), steer = new Part(), wr = new Part(), wf = new Part(), crank = new Part(), ped = new Part(), stand = new Part();
  /* ---------- frame ---------- */
  const X = .0745, seatTop = .528, cluster = st(seatTop);
  const tubes = [
    blade([{ p: head(.392), w: .0235, f: .032, b: .046, t: .013 }, { p: head(.45), w: .0215, f: .028, b: .036, t: .013 }, { p: head(.512), w: .0235, f: .0275, b: .032, t: .014 }], { n: 14 }),
    blade([{ p: [0, by + .012, bz - .008], w: .0275, f: .031, b: .031, t: .0245 }, { p: [0, .42, -.533], w: .0255, f: .032, b: .030, t: .0215 }, { p: [0, .60, -.689], w: .0235, f: .033, b: .031, t: .0165 }, { p: [0, .715, -.795], w: .0215, f: .034, b: .036, t: .0135 }], { n: 26 }),
    blade([{ p: [0, cluster[1] - .012, cluster[2] + .004], w: .0135, f: .016, b: .016 }, { p: [0, .776, -.40], w: .0165, f: .0165, b: .0175 }, { p: [0, .787, -.62], w: .0205, f: .0185, b: .0185 }, { p: [0, .787, -.782], w: .0215, f: .024, b: .021 }], { n: 22 }),
    blade([{ p: st(.0), w: .0255, f: .028, b: .024, t: .022 }, { p: st(.13), w: .0165, f: .030, b: .0225, t: .0135 }, { p: st(.30), w: .0125, f: .0275, b: .0245, t: .0085 }, { p: st(.42), w: .0125, f: .0265, b: .0265, t: .0085 }, { p: st(seatTop + .012), w: .0128, f: .0245, b: .0235, t: .0085 }], { n: 26 }),
    twin(blade([{ p: [X, R + .004, -.004], w: .0065, f: .0105, b: .0105 }, { p: [.0675, .420, -.083], w: .0058, f: .0095, b: .0085, t: .0045 }, { p: [.038, .560, -.212], w: .0060, f: .0125, b: .0105, t: .0045 }, { p: [.0215, .612, -.266], w: .0068, f: .0155, b: .0125, t: .005 }, { p: [.006, .634, -.292], w: .0068, f: .0155, b: .0125 }], { n: 26 })),
    twin(blade([{ p: [X, R - .003, -.006], w: .0070, f: .0125, b: .0125 }, { p: [.0690, .322, -.105], w: .0072, f: .0125, b: .0125 }, { p: [.043, .296, -.245], w: .0085, f: .0145, b: .0145 }, { p: [.0315, .279, -.345], w: .0105, f: .0185, b: .0185 }, { p: [.028, by, bz], w: .0125, f: .022, b: .022 }], { n: 26 })),
    drum([-.0425, by, bz], [.0425, by, bz], .0265, .004)];
  const shell = carve(blend(.020, ...tubes, twin(blend(.004, drum([X - .006, R, 0], [X + .0062, R, 0], .0135, .003)))), .003,
    drum([-.0675, R, 0], [.0675, R, 0], .06, .002),                                                       // room for hub, rotor and cogs between the stays
    field((x, y, z) => Math.max(Math.hypot(y - R, z) - R - .0085, Math.abs(x) - .0185), [0, R, 0], .36),        // and for the tyre
    drum([-.05, by, bz], [.05, by, bz], .0195, .001), field((x, y, z) => { const t = (y - A0[0]) * ca + (z - A0[1]) * sa, v = (z - A0[1]) * ca - (y - A0[0]) * sa; return Math.max(t - .3935, .3 - t, v - .0475, -v - .08); /* the line between fork and frame */ }, [0, .67, -.84], .12));
  frame.add(surface(shell, .0021, 5850, { lo: [-.09, .225, -.90], hi: [.09, .845, .03], err: .01, weight: 1 }), MAT.frame);
  // the post grows out of the frame under a collar
  const post = st(.627), top = SPEC.seat[1], rail = top - .0475; frame.add(surface(blade([{ p: st(seatTop - .012), w: .0112, f: .0225, b: .0215, t: .0075 }, { p: st(.565), w: .0112, f: .0225, b: .0215, t: .0075 }, { p: [0, rail - .012, post[2] + .002], w: .0118, f: .021, b: .020, t: .0085 }], { n: 10 }), .0016, 260), MAT.carbon);
  frame.add(surface(blade([{ p: st(seatTop + .004), w: .0142, f: .0262, b: .0252, t: .0100 }, { p: st(seatTop + .015), w: .0136, f: .0256, b: .0246, t: .0095 }], { n: 4 }), .0014, 220), MAT.black);
  const zc = post[2] + .002; frame.add(surface(blend(.004, box([0, rail - .0085, zc], [.028, .006, .0155], .004), box([0, rail + .0065, zc], [.0275, .0042, .0135], .003)), .0014, 300), MAT.black); frame.add(rod([-.033, rail, zc], [.033, rail, zc], .0032, .0032, 10), MAT.silver);
  saddle(frame, [top, -.212]);
  /* ---------- what is bolted to it ---------- */
  caliper(frame, [-.056, .3815, -.055], -.5); for (const s of [-1, 1]) frame.add(rod([s * (X + .005), R, 0], [s * (X + .0075), R, 0], .0085, .0078, 18), MAT.black);
  const U = [.2675, .011], L = [.2135, -.014], cog = .038, ring = .0452; mech(frame, [.311, .013], U, L, cog); frame.add(surface(blade([{ p: [X, R - .006, .003], w: .0042, f: .009, b: .009, up: [0, 0, -1] }, { p: [X - .006, .312, .012], w: .0042, f: .0085, b: .0085, up: [0, 0, -1] }], { n: 4 }), .0014, 200), MAT.black);
  const gear = (t, u = 1) => .0127 / 2 / Math.sin(Math.PI / t) * u; chain(frame, [{ c: [by, bz], r: gear(52), s: 1 }, { c: [R, 0], r: gear(17), s: 1 }, { c: U, r: gear(12), s: -1 }, { c: L, r: gear(12), s: 1 }], z => lerp(ring, cog, Math.min(1, Math.max(0, (z - bz) / -bz * 1.15 - .1))));
  { const arc = (r0, r1, a0, a1) => { const o = []; for (let i = 0; i <= 10; i++) { const a = lerp(a0, a1, i / 10); o.push([by + Math.cos(a) * r1, bz + Math.sin(a) * r1]); } for (let i = 10; i >= 0; i--) { const a = lerp(a0, a1, i / 10); o.push([by + Math.cos(a) * r0, bz + Math.sin(a) * r0]); } return o; }; frame.add(plate(arc(.1015, .1235, -.02, .52), [], ring + .0068, .0008), MAT.black); frame.add(plate(arc(.094, .1225, -.02, .5), [], ring - .0135, .0008), MAT.black); frame.add(surface(blend(.004, box([.030, .392, -.385], [.012, .011, .0125], .004), box([.040, .3915, -.383], [.0125, .003, .010], .002), box([.0245, .378, -.376], [.0075, .022, .009], .003)), .0014, 240), MAT.black); }
  const c1 = [0, by + .749 * .165 + .663 * .0735, bz - .663 * .165 + .749 * .0735], c2 = [0, st(.235)[1] + .284 * .0705, st(.235)[2] - .9588 * .0705]; bottle(frame, c1, [0, .749, -.663], [0, -.663, -.749]); bottle(frame, c2, [0, .9588, .284], [0, -.284, .9588]);
  { const p = st(.60), t = [-.285, 0, 0], q = [0, p[1] - .002, p[2] + .0268]; frame.add(surface(box(q, [.0098, .027, .0068], .005, t), .0013, 180), MAT.plastic); const g = surface(box([0, 0, .0052], [.0074, .0225, .0035], .0032), .0013, 130); g.rotateX(t[0]).translate(...q); frame.add(g, MAT.red); }
  /* ---------- what steers ---------- */
  const fx = .0555, leg = blade([{ p: [.010, ...S(.374)], w: .0165, f: .030, b: .034, t: .011 }, { p: [.0305, ...S(.342)], w: .0110, f: .0285, b: .0305, t: .0058 }, { p: [.0415, ...S(.23)], w: .0076, f: .0235, b: .0255, t: .0042 }, { p: [.0505, .428, -.922], w: .0068, f: .0185, b: .0195, t: .0040 }, { p: [fx, R + .002, AX[1] + .002], w: .0070, f: .0130, b: .0130, t: .0055 }], { n: 30 });
  steer.add(surface(carve(blend(.016, twin(leg), blade([{ p: head(.355), w: .0215, f: .031, b: .040, t: .012 }, { p: head(.392), w: .0235, f: .032, b: .046, t: .013 }], { n: 6 }), twin(drum([fx - .0062, R, AX[1]], [fx + .0062, R, AX[1]], .0138, .003))), .003, field((x, y, z) => Math.max(Math.hypot(y - R, z - AX[1]) - R - .0065, Math.abs(x) - .0185), [0, R, AX[1]], .36), drum([-.0495, R, AX[1]], [.0495, R, AX[1]], .045, .002),
    field((x, y, z) => .3915 - ((y - A0[0]) * ca + (z - A0[1]) * sa), [0, .69, -.83], .2)), .0019, 2600, { lo: [-.072, .31, -1.01], hi: [.072, .73, -.78], err: .01, weight: 1 }), MAT.frame);
  caliper(steer, [-.0385, .394, -.9285], 1.2); steer.add(rod([fx + .005, R, AX[1]], [fx + .0075, R, AX[1]], .0085, .0078, 18), MAT.black); steer.add(rod([-fx - .0075, R, AX[1]], [-fx - .005, R, AX[1]], .0078, .0085, 18), MAT.black);
  // spacer, stem and wing in one piece, then round where hands and tape go
  const bar = [.846, -.881]; steer.add(surface(blade([{ p: head(.5145), w: .0228, f: .027, b: .0315, t: .0137 }, { p: head(.5245), w: .0222, f: .0265, b: .030, t: .0135 }], { n: 3 }), .0015, 240), MAT.black);
  steer.add(surface(blend(.016, blade([{ p: head(.5265), w: .0215, f: .026, b: .028, t: .0135 }, { p: head(.548), w: .0195, f: .024, b: .021, t: .013 }], { n: 4 }), blade([{ p: [0, .8405, -.788], w: .0185, f: .0195, b: .0145 }, { p: [0, .845, -.838], w: .0165, f: .0185, b: .0135, t: .015 }, { p: [0, bar[0], bar[1] + .004], w: .0185, f: .0185, b: .012, t: .0165 }], { n: 10 }),
    twin(blade([{ p: [0, ...bar], w: .0112, f: .021, b: .021, t: .0065, up: [0, 0, -1] }, { p: [.085, bar[0] + .0005, bar[1] + .001], w: .0082, f: .0205, b: .0225, t: .0042, up: [0, 0, -1] }, { p: [.150, bar[0], bar[1] - .002], w: .0105, f: .0165, b: .017, t: .0080, up: [0, 0, -1] }, { p: [.186, bar[0] - .001, bar[1] - .010], w: .0118, f: .0122, b: .0122, up: [0, 0, -1] }], { n: 20 }))), .0019, 1700, { lo: [-.20, .80, -.915], hi: [.20, .875, -.745], err: .01, weight: 1 }), MAT.carbon);
  { const g = tube(path, .0149, 38, 10); steer.add(both(g), MAT.tape, 0, (x, y, z, u, v) => [u * 7, v]); const e = path.at(-1), f = path.at(-2), n = [0, 1, 2].map(i => e[i] - f[i]), l = Math.hypot(...n); steer.add(both(rod(e, e.map((v, i) => v + n[i] / l * .006), .0152, .0128, 16)), MAT.accent); steer.add(both(rod([.1665, .8458, -.8842], [.1705, .8455, -.8850], .0153, .0153, 14)), MAT.accent); }
  steer.add(both(surface(hood, .0017, 760, { weight: 1 })), MAT.hood); steer.add(both(surface(lever, .0014, 320)), MAT.carbon);
  steer.add(both(surface(blend(.002, box([.2175, .8130, -1.0125], [.0022, .0155, .0070], .002, [.25, 0, .1]), box([.2170, .7880, -1.0110], [.0022, .0105, .0072], .002, [.05, 0, .1])), .0012, 120)), MAT.matte);
  // the small screen in front of the stem and a lamp under it
  { const t = [.20, 0, 0], q = [0, .8675, -.944], g = surface(box([0, 0, 0], [.0245, .0068, .0400], .005), .0016, 180), sc = slab(.041, .0006, .056, [0, .0067, -.006]); for (const w of [g, sc]) w.rotateX(t[0]).translate(...q); steer.add(g, MAT.plastic); steer.add(sc, MAT.screen, 0, (x, y, z) => [x / .041 + .5, (z + .978) / .056]); steer.add(surface(blade([{ p: [.0, .8545, -.888], w: .0055, f: .0085, b: .0055, up: [0, 1, 0] }, { p: [.0, .8545, -.918], w: .0045, f: .0045, b: .0045, up: [0, 1, 0] }, { p: [0, .8575, -.944], w: .0045, f: .0125, b: .0045, up: [0, 1, 0] }], { n: 8 }), .0014, 130), MAT.black);
    steer.add(rod([0, .8375, -.912], [0, .8360, -.958], .0125, .0135, 18), MAT.black); steer.add(turned([[.0125, .046], [.0113, .0475], [.0085, .0495], [0, .0505]], 18).rotateY(Math.PI / 2).translate(0, .8362, -.9110), MAT.lamp); steer.add(rod([0, .8375, -.930], [0, .853, -.931], .0045, .0045, 8), MAT.black); }
  /* ---------- wheels ---------- */
  for (const [w, back] of [[wr, 1], [wf, 0]]) { const { r, q } = tyreAndRim(w); spokes(w, back ? 24 : 20, q, back ? .0165 : .028); hub(w, back ? .068 : .049, back ? .0165 : .028, back); rotor(w, back ? -.056 : -.0385, back ? .07 : .08); w.add(rod([0, q + .002, 0], [0, q - .016, 0], .0031, .0029, 8), MAT.black); w.add(rod([0, q - .016, 0], [0, q - .021, 0], .0022, .0018, 6), MAT.silver); void r; } cassette(wr, .061);
  cranks(crank); pedal(ped);
  // a slim stick under the axle holds it up when he has got off
  stand.add(rod([-.079, R, .0], [-.215, .015, .035], .0062, .0048, 12), MAT.carbon); stand.add(rod([-.0785, R, 0], [-.088, R, 0], .011, .011, 14), MAT.black); stand.add(rod([-.2125, .021, .0345], [-.2175, .0095, .0355], .0085, .0095, 12), MAT.hood);
  return { frame, steer, wr, wf, crank, pedal: ped, stand };
}
