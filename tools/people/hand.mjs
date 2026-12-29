// A hand for the cycling kits, sculpted (tools/bikes/sculpt.mjs) flat in the rest pose of src/hero.js, with or without a short-fingered glove, and hung on his seven bones of a hand.
// Index and middle finger hang on the same bones (index1, index2): two fingers at the brake lever, ring and little finger round the grip.
//   const h = hand({ glove: true });  h.side(s) → { X, N, S, I } on the standing figure;  h.uv(k) and h.paint(u, v, w) for kit.mjs
// Local: u along the fingers from the wrist, v out of the palm, w towards the thumb, metres.
import { THREE, blade, ball, blend, field, surface, clamp, lerp, ss } from '../bikes/sculpt.mjs'; import { RIG } from './bend.mjs';
const { B, HAND } = RIG, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), at = (w, v, u) => [w, v, u];
/** joints of the fingers [w, v, u, radius]: knuckle, middle joint, last joint, tip; glove: how far it goes, from the knuckle, m */
export const FINGERS = [
  { bone: 'index', j: [[.0245, .0005, .088, .0100], [.0272, -.0015, .1285, .0090], [.0284, .0010, .1520, .0081], [.0288, .0060, .1690, .0068]], hem: .029 },
  { bone: 'index', j: [[.0036, 0, .091, .0103], [.0042, -.0020, .1320, .0093], [.0044, .0010, .1590, .0084], [.0045, .0065, .1775, .0070]], hem: .030 },
  { bone: 'rest', j: [[-.0168, .0005, .088, .0098], [-.0184, -.0015, .1285, .0087], [-.0192, .0012, .1540, .0079], [-.0196, .0065, .1715, .0066]], hem: .028 },
  { bone: 'rest', j: [[-.0350, .0025, .080, .0086], [-.0385, .0010, .1160, .0076], [-.0402, .0035, .1350, .0070], [-.0408, .0080, .1500, .0059]], hem: .024 },
  { bone: 'thumb', j: [[.0250, .0080, .022, .0145], [.0455, .0155, .0600, .0112], [.0570, .0200, .0850, .0104], [.0655, .0245, .1060, .0080]], hem: .058 },
];
const line = (F, w, v, u) => { let best = 1e9, along = 0, sum = 0; for (let i = 0; i < 3; i++) { const a = F.j[i], b = F.j[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d); let t = ((w - a[0]) * d[0] + (v - a[1]) * d[1] + (u - a[2]) * d[2]) / (L * L); t = clamp(t, i ? 0 : -1, i === 2 ? 1.5 : 1); const D = Math.hypot(w - a[0] - d[0] * t, v - a[1] - d[1] * t, u - a[2] - d[2] * t) - lerp(a[3], b[3], clamp(t, 0, 1)); if (D < best) { best = D; along = sum + t * L; } sum += L; } return [best, along]; };
/** the finger a point belongs to: [number, distance along it from its knuckle]; number −1: palm */
export function of(w, v, u) { let k = -1, d = .0045, l = 0; FINGERS.forEach((F, i) => { const [D, a] = line(F, w, v, u); if (D < d && a > (i === 4 ? .012 : -.004)) { d = D; k = i; l = a; } }); return [k, l]; }
/** how much of the glove is on a place: signed metres to its edge, + covered */
export const covered = (w, v, u) => { const [k, l] = of(w, v, u); return k < 0 ? .02 : FINGERS[k].hem - l; };

export function hand({ glove = true, tris = 2700 } = {}) {
  const meta = (a, b, r0, r1) => blade([{ p: at(...a), w: r0 }, { p: at(...b), w: r1 }], { n: 6 });
  const palm = blend(.014, ball(at(0, .0005, -.010), [.0275, .0190, .036]), ball(at(.001, .002, .018), [.031, .0170, .030]), meta([.014, .001, .020], [.0245, 0, .086], .0135, .0108), meta([.003, 0, .020], [.0036, -.0008, .089], .0135, .0110), meta([-.009, .001, .020], [-.0168, 0, .086], .0132, .0105), meta([-.020, .003, .020], [-.0345, .002, .078], .0120, .0092),
    ball(at(-.0245, .0085, .030), [.0135, .0110, .034]), meta([.016, .009, .018], [.041, .0145, .052], .0155, .0125), ball(at(.030, .006, .060), [.0100, .0060, .020]));
  const knuckles = FINGERS.slice(0, 4).map(F => ball(at(F.j[0][0], -.0050, F.j[0][2] - .001), [.0080, .0062, .0090]));
  const fingers = FINGERS.map(F => blend(.004, blade(F.j.map(([w, v, u, r], i) => ({ p: at(w, v, u), w: r * (i === 1 || i === 2 ? 1 : .97), f: r * .95, b: r * .95, up: [0, -1, 0] })), { n: 18 }), ball(at(...[0, 1, 2].map(i => F.j[3][i])), F.j[3][3] * 1.02), ball(at(F.j[1][0], F.j[1][1], F.j[1][2]), F.j[1][3] * 1.05)));
  const back = blend(.010, palm, ...knuckles), smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
  const skin = (w, v, u) => { const p = back.f(w, v, u); let d = p; for (let i = 0; i < 5; i++) { const g = fingers[i], far = Math.hypot(w - g.m[0], v - g.m[1], u - g.m[2]) - g.R; if (far > .012) continue; d = Math.min(d, smin(p, g.f(w, v, u), i === 4 ? .012 : .008)); } return d; };
  const F = field((w, v, u) => { const s = skin(w, v, u); if (!glove || s > .008) return s; const c = covered(w, v, u), thick = .0011 + .0011 * ss(.0052, .0030, c), g = Math.max(s - thick, -c * .9, 0 - (u + .034)), cuff = Math.max(Math.abs(u + .022) - .0115, 0); return Math.min(s, g - .0010 * (1 - ss(0, .003, cuff))); }, [0, 0, .06], .15);
  const g = surface(F, .0015, tris, { lo: [-.066, -.034, -.046], hi: [.084, .045, .192], weight: .8, err: .01 }), p = g.attributes.position, nr = g.attributes.normal, ix = g.index.array;
  // two charts: the back of the hand and its palm
  const P = [], N = [], C = [], I = [], key = new Map(); for (let t = 0; t < ix.length; t += 3) { const m = (nr.getY(ix[t]) + nr.getY(ix[t + 1]) + nr.getY(ix[t + 2])) / 3 > .05 ? 1 : 0; for (let k = 0; k < 3; k++) { const i = ix[t + k], q = i * 2 + m; if (!key.has(q)) { key.set(q, P.length); P.push([p.getX(i), p.getY(i), p.getZ(i)]); N.push([nr.getX(i), nr.getY(i), nr.getZ(i)]); C.push(m); } I.push(key.get(q)); } }
  const weights = (n, w, v, u) => { const [k, l] = of(w, v, u), o = {}, add = (b, x) => { if (x > .002) o[B[b + n]] = (o[B[b + n]] || 0) + x; }, f = ss(.006, -.030, u); if (k < 0) { // the palm: near a knuckle it follows a little
      let near = null, d = .02; FINGERS.forEach((G, i) => { if (i === 4) return; const q = Math.hypot(w - G.j[0][0], u - G.j[0][2]); if (q < d) { d = q; near = G; } }); const x = near ? .5 * ss(.02, .002, d) * ss(near.j[0][2] - .014, near.j[0][2] + .010, u) : 0, th = ss(.016, .036, w) * ss(.004, .030, u) * ss(.075, .050, u) * .75; if (near) add(near.bone + '1', x); add('thumb1', th * (1 - x)); add('hand', (1 - x) * (1 - th) * (1 - f)); add('fore', (1 - x) * (1 - th) * f); return o; }
    const G = FINGERS[k], j0 = 0, j1 = Math.hypot(...[0, 1, 2].map(i => G.j[1][i] - G.j[0][i])); if (G.bone === 'thumb') { const a = ss(j1 - .009, j1 + .008, l), b = ss(-.002, .026, l); add('thumb2', a); add('thumb1', (1 - a) * b); add('hand', (1 - a) * (1 - b)); return o; } const a = ss(j1 - .008, j1 + .008, l), b = ss(j0 - .009, j0 + .010, l); add(G.bone + '2', a); add(G.bone + '1', (1 - a) * b); add('hand', (1 - a) * (1 - b)); return o; };
  return { P, C, I, tris: I.length / 3,
    side(s) { const n = s < 0 ? 'L' : 'R', a = [HAND.W(s), HAND.P(s), HAND.F(s)].map(v => v.clone().normalize()), idx = I.slice(); const e = (i, L) => V().addScaledVector(a[0], L[i][0]).addScaledVector(a[1], L[i][1]).addScaledVector(a[2], L[i][2]); const X = P.map(q => HAND.at(s, q[2], q[1], q[0])), NN = N.map((_, i) => e(i, N).normalize()); const x = V().copy(X[idx[1]]).sub(X[idx[0]]).cross(V().copy(X[idx[2]]).sub(X[idx[0]])); if (x.dot(NN[idx[0]]) < 0) for (let t = 0; t < idx.length; t += 3) [idx[t + 1], idx[t + 2]] = [idx[t + 2], idx[t + 1]]; return { X, N: NN, S: P.map(q => weights(n, ...q)), I: idx }; } };
}
/** the chart in pixels: 512 wide, two of them 326 high one over the other */
export const CHART = { w: 512, h: 652, uv: (q, c) => [(q[2] + .046) / .236 * 508 + 2, (q[0] + .062) / .146 * 318 + 4 + c * 326] };
const bell = (v, c, w) => Math.exp(-(((v - c) / w) ** 2));
/** colour of a place: { glove } or { skin }; m: palm side, tone: linear colour of his skin */
export function look(w, v, u, m, tone, glove) {
  const [k, l] = of(w, v, u), G = FINGERS[k], c = covered(w, v, u);
  if (glove && c > 0) { const hem = c < .0052 && k >= 0, edge = bell(c, .0056, .0006) * (k >= 0 ? 1 : 0), cuff = u < -.010, pad = m && !cuff && !hem && k !== 4, knit = Math.sin(w * 2600) * Math.sin(u * 2600), web = m ? 0 : bell(Math.abs(w - .012 + .1 * (u - .03)), .013, .0007) * ss(.004, .012, u) * ss(.084, .076, u), tab = !m && cuff && Math.abs(w) < .014 ? 1 : 0;
    const pads = pad ? Math.max(ss(.0125, .0105, Math.hypot((w + .022) * .9, (u - .038) * .42)), ss(.0085, .0065, Math.abs(u - .076) * 1.1 + .0 * w) * ss(.038, .034, Math.abs(w + .004))) : 0;
    const s = (hem ? .85 : 1) * (1 - .45 * edge) * (1 - .45 * web) * (1 - .4 * bell(u, -.0100, .0007)) * (tab ? 1 - .5 * bell(Math.abs(w), .0135, .0006) : 1), b = pad ? .036 : tab ? .034 : hem ? .028 : .0165; return { rgb: [b * s, b * 1.02 * s, b * 1.12 * s], h: .00010 * knit * (pad ? .4 : 1) + .0010 * pads + (tab ? .0006 : 0) - .0004 * web - .0004 * edge }; }
  let s = 1 + .035 * Math.sin(w * 900 + 3 * Math.sin(u * 300)) * Math.sin(u * 700), red = 0, h = 0, nail = 0; if (k >= 0) { const J = G.j, a = Math.hypot(...[0, 1, 2].map(i => J[1][i] - J[0][i])), b = a + Math.hypot(...[0, 1, 2].map(i => J[2][i] - J[1][i])), t = b + Math.hypot(...[0, 1, 2].map(i => J[3][i] - J[2][i])), side = k === 4 ? (w - lerp(J[2][0], J[3][0], clamp((l - b) / (t - b), 0, 1.3))) * .9 : w - J[3][0]; for (const q of [a, b]) { red += .5 * bell(l, q, .006); for (const o of m ? [-.0010, .0011] : [-.0028, 0, .0026]) { s -= (m ? .20 : .10) * bell(l, q + o, .0005); h -= .00022 * bell(l, q + o, .0006); } } red += .5 * ss(b, t, l);
    if (!m) { const r = J[3][3] * .78, x = side / r, y = (l - (b + .0075)) / ((t + J[3][3] * .72) - (b + .0075)); const inside = Math.abs(x) < 1 && y > 0 && y < 1 ? Math.min(1 - Math.abs(x), y * 1.6, (1 - y) * 3) : -1; nail = ss(0, .10, inside + .02); if (inside > -.5) h += .0004 * nail; s *= 1 - .22 * (inside > -.02 ? bell(inside, 0, .05) : 0); } } else if (m) { s -= .12 * bell(u - .35 * w, .066, .0007) + .10 * bell(u + .25 * w, .050, .0007); }
  const q = [tone[0] * s * (1 + .10 * red), tone[1] * s * (1 - .10 * red), tone[2] * s * (1 - .08 * red)]; return { rgb: q.map((x, i) => lerp(x, tone[i] * [1.12, 1.15, 1.18][i], nail)), h };
}
