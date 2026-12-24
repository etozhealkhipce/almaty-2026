// From a car definition (kinds.mjs) to finished triangles: body with everything cut into it, cabin, mirrors, wheels. Node only.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Mesh, body, surface, half, sdPoly, path, table, clamp, lerp, sstep, thin } from './shape.mjs';

/** label → part of the picture, colour, flag. Flags (vertex attribute aW.x, see src/cars.js): -1 driver, -2 tail and brake light, -3 glossy lens, -4 dull cabin,
 *  -5 headlight, -6 mirror, -7 bright metal, -8 daytime light, -9 indicator, -10 grille of thin slats, -11 plastic, -12 black gloss; 0 = plain trim */
export const LABELS = {
  paint: ['paint', '#ffffff', 0], glass: ['glass', '#ffffff', 0], dark: ['glass', '#5a5a5a', 0],
  pillar: ['detail', '#0b0c0e', -12], rubber: ['detail', '#0f0f10', -11], seam: ['detail', '#08090a', -4], gap: ['detail', '#050505', -4],
  clad: ['detail', '#1b1c1e', -11], clad2: ['detail', '#26282a', -11], under: ['detail', '#0b0b0c', -4], well: ['detail', '#070708', -4],
  chrome: ['detail', '#c9cdd1', -7], satin: ['detail', '#8f9498', -7], steel: ['detail', '#6d7175', -7], silver: ['detail', '#a9adb1', -7],
  grille: ['detail', '#131416', -10], mesh: ['detail', '#0c0d0e', -10], blk: ['detail', '#0a0b0c', -12],
  lamp: ['detail', '#4a5157', -3], lampd: ['detail', '#15181b', -3], beam: ['detail', '#eef3f6', -5], drl: ['detail', '#f4f8ff', -8], fog: ['detail', '#c8ced2', -3],
  tail: ['detail', '#98090f', -2], taild: ['detail', '#4d0609', -3], amber: ['detail', '#c0651a', -9], rev: ['detail', '#c9ced0', -3], refl: ['detail', '#7a0f10', -3], tailoff: ['detail', '#7a0a0f', -3],
  liner: ['detail', '#2b2a29', -4], linerl: ['detail', '#77736b', -4], floor: ['detail', '#131314', -4], seat: ['detail', '#2a2a2b', -4], seat2: ['detail', '#5b4a3a', -4], trim: ['detail', '#1c1d1f', -4], busseat: ['detail', '#27507a', -4], rail: ['detail', '#d0a21c', -4],
  skin: ['detail', '#8a5a41', -1], cloth: ['detail', '#27303d', -1], hair: ['detail', '#120e0c', -1],
  tyre: ['wheel', '#121213', 0], tread: ['wheel', '#0d0d0e', 0], rim: ['wheel', '#a7abb0', 1], rimd: ['wheel', '#2a2c2f', 1], rimk: ['wheel', '#121315', 1], disc: ['wheel', '#4a4c4f', 0], hole: ['wheel', '#070707', 0], cap: ['wheel', '#7d8186', 1],
  mirror: ['detail', '#1a1b1d', -6], mirrorp: ['paintm', '#ffffff', -6], glassm: ['detail', '#9fb0bb', -6],
  box: ['detail', '#d9dbda', 0], white: ['detail', '#e4e6e6', 0], blue: ['detail', '#1f4f9a', 0], yellow: ['detail', '#d9a70f', 0], green: ['detail', '#2f8f3c', 0], orange: ['detail', '#b9541a', -9], led: ['led', '#ffffff', 0], plate: ['plate', '#ffffff', 0] };

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const boxg = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
export const soft = (w, h, d, x, y, z, rx = 0, r0 = .5, n = 4) => { const g = new THREE.BoxGeometry(w, h, d, n, n, Math.max(2, n >> 1)), p = g.attributes.position, r = Math.min(w, h, d) * r0; for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)], b = [w / 2 - r, h / 2 - r, d / 2 - r], k = q.map((v, j) => clamp(v, -b[j], b[j])), e = q.map((v, j) => v - k[j]), l = Math.hypot(...e) || 1; p.setXYZ(i, k[0] + e[0] / l * r, k[1] + e[1] / l * r, k[2] + e[2] / l * r); } g.computeVertexNormals(); return g.rotateX(rx).translate(x, y, z); };
export const rod = (a, b, r, seg = 6) => { const A = V(...a), d = V(...b).sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); return g.translate(...A.addScaledVector(d, .5).toArray()); };
export const lathe = (p, n) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), n);

/** outline tools for a car: all return functions for Mesh.cut / region / seam */
export function tools(K, B) {
  const L = K.L, hw = (K.bw ?? K.W) / 2, r_ = (P, r) => { if (!r) return P; return thin(path(P, { closed: true, step: .006, sig: r * .55 })); };
  const T = {
    /** outline in the side view (s,y) */
    side: (P, r = .02, nx = .22) => { P = r_(P, r); return (x, y, z, a) => a < nx || x < .25 ? NaN : sdPoly(P, z + L / 2, y); },
    /** outline in the front view (x,y), symmetric about the middle; [s0,s1] = where it is on the car */
    front: (P, r = .02, s0 = 0, s1 = 2, nz = .1) => { P = r_(P, r); return (x, y, z, a, b, c) => c > -nz || z + L / 2 < s0 || z + L / 2 > s1 ? NaN : sdPoly(P, x, y); },
    rear: (P, r = .02, s0 = L - 1.6, s1 = L + 1, nz = .1) => { P = r_(P, r); return (x, y, z, a, b, c) => c < nz || z + L / 2 < s0 || z + L / 2 > s1 ? NaN : sdPoly(P, x, y); },
    /** round the front corner: u = x + s, so a point of the side at s is hw + s and a point of the front at x is x + bow there */
    nose: (P, r = .012, smax_ = 1.1) => { P = r_(P, r); return (x, y, z, a, b, c) => { const s = z + L / 2; return s > smax_ || (c > .25) || b > .93 ? NaN : sdPoly(P, x + s, y); }; },
    stern: (P, r = .012, smax_ = 1.0) => { P = r_(P, r); return (x, y, z, a, b, c) => { const s = L / 2 - z; return s > smax_ || (c < -.25) || b > .97 ? NaN : sdPoly(P, x + s, y); }; },
    /** from above (x,s) */
    top: (P, r = .02, ny = .3) => { P = r_(P, r); return (x, y, z, a, b) => b < ny ? NaN : sdPoly(P, x, z + L / 2); },
    F: x => x + B.bF(.62) * (Math.min(1, x / hw)) ** (K.pF ?? 3), R: x => x + B.bR(.8) * (Math.min(1, x / hw)) ** (K.pR ?? 3), S: s => hw + s, Q: d => hw + d,
    grow: (f, d) => (...a) => f(...a) - d, and: (...F) => { const h = (...a) => { let m = -1e9; for (const f of F) { const v = f(...a); if (v !== v) return NaN; if (v > m) m = v; } return m; }; h.parts = F.flatMap(f => f.parts || [f]); return h; }, or: (f, g) => (...a) => { const p = f(...a), q = g(...a); return p !== p ? q : q !== q ? p : Math.min(p, q); }, not: f => (...a) => -f(...a) };
  return T;
}

/** wheel, axis x, outer face at +x, centre at 0. st: {n spokes, w0 width at the hub, w1 at the rim, split, twist, dark (two-tone), dish, kind 'spoke'|'steel'|'cover'|'aero'|'bus'} */
export function wheel(R, w, st) {
  const r = R * (st.r ?? .665), M = new Mesh(), h = w / 2, tyre = [[r - .004, -h * .7], [r + .006, -h * .92], [r + .03, -h], [R - .035, -h * .985], [R - .012, -h * .86], [R, -h * .6], [R, h * .6], [R - .012, h * .86], [R - .035, h * .985], [r + .03, h], [r + .006, h * .92], [r - .004, h * .7]];
  M.add(lathe(tyre, 30).rotateZ(-Math.PI / 2), 'tyre');
  // the face of the rim as a dish, then holes are cut between the spokes
  const face = table(st.face ?? [[0, .72], [.18, .76], [.3, .66], [.8, .78], [.93, .9], [1, .93]], .05), N = 84, rs = [0, .08, .16, .24, .32, .42, .52, .62, .72, .82, .9, .95, 1], X = q => h * face(q) - (st.dish ?? 0) * Math.sin(Math.min(1, q / .9) * Math.PI) * h, id = [];
  for (const q of rs) { const row = []; for (let i = 0; i < N; i++) { if (!q && i) { row.push(row[0]); continue; } const a = i / N * Math.PI * 2, e = .02, sl = (X(Math.min(1, q + e)) - X(Math.max(0, q - e))) / ((Math.min(1, q + e) - Math.max(0, q - e)) * r), l = Math.hypot(1, sl); row.push(M.v(X(q), Math.cos(a) * q * r, Math.sin(a) * q * r, 1 / l, -sl / l * Math.cos(a), -sl / l * Math.sin(a))); } id.push(row); }
  for (let j = 0; j + 1 < rs.length; j++) for (let i = 0; i < N; i++) { const k = (i + 1) % N, a = id[j][i], b = id[j + 1][i], c = id[j + 1][k], d = id[j][k]; M.tri(a, b, c, 'rim'); if (j) M.tri(a, c, d, 'rim'); }
  const pol = fn => (x, y, z, nx) => nx < .2 || x < 0 ? NaN : fn(Math.hypot(y, z) / r, Math.atan2(z, y)), n = st.n ?? 5, sec = Math.PI * 2 / n, wrap = a => { a = ((a % sec) + sec) % sec; return Math.min(a, sec - a); }, on = ['rim', 'rimd', 'rimk'];
  if (st.kind === 'steel') { M.region(pol(q => q - .97), 'rimd', { on }); M.region(pol((q, a) => { const d = wrap(a) * q * r; return Math.hypot(d, (q - .74) * r) - .022; }), 'hole', { on, push: .02, wall: 'rimd' }); }
  else if (st.kind === 'cover') { M.region(pol((q, a) => Math.max(Math.max(.42 - q, q - .88) * r, wrap(a + (q - .6) * (st.twist ?? 0)) * q * r - (st.w0 ?? .012))), 'rimk', { on, push: .012, wall: 'rimk' }); }
  else if (st.kind === 'aero') { M.region(pol((q, a) => Math.max(Math.max(.34 - q, q - .9) * r, wrap(a + (q - .6) * (st.twist ?? .5)) * q * r - lerp(.006, .03, q))), 'rimk', { on, push: .02, wall: 'rimk' }); }
  else if (st.kind === 'bus') { M.region(pol(q => q - .52), 'cap', { on }); M.region(pol((q, a) => Math.hypot(wrap(a) * q * r, (q - .76) * r) - .03), 'hole', { on, push: .03, wall: 'rimd' }); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; M.add(new THREE.CylinderGeometry(.014, .014, .03, 6).rotateZ(-Math.PI / 2).translate(X(.6) + .012, Math.cos(a) * r * .6, Math.sin(a) * r * .6), 'rimd'); } }
  else { const w0 = st.w0 ?? .05, w1 = st.w1 ?? .035, sp = st.split ?? 0, tw = st.twist ?? 0;
    const gap = (q, a) => { const b = wrap(a + tw * q), d = b * q * r, half_ = lerp(w0, w1, clamp((q - .2) / .75, 0, 1)) / 2; let e = d - half_; if (sp) { const off = sp * clamp((q - .22) / .7, 0, 1) * r * .5; e = Math.abs(d - off) - half_ * .8; } return Math.max(-e, Math.max(.23 - q, q - .925) * r); };
    if (st.dark) M.region(pol((q, a) => gap(q, a) - .009), 'rimk', { on });
    M.region(pol(gap), 'hole', { on, push: .045, wall: st.dark ? 'rimk' : 'rimd' });
    M.region((x, y, z, nx) => { const q = Math.hypot(y, z) / r; return nx < .2 ? NaN : Math.max(.3 - q, q - .74) * r; }, 'disc', { on: ['hole'] }); }
  if (st.kind !== 'cover' && st.kind !== 'bus') M.region(pol(q => (q - .15) * r), st.capl ?? 'cap', { on });
  // back of the rim
  M.add(new THREE.CircleGeometry(r, 20).rotateY(-Math.PI / 2).translate(-h * .6, 0, 0), 'hole');
  return M;
}

/** a person at the wheel: chest, head, hair, arms towards the wheel */
export function driver(M, x, z, y0, k = .95) { const put = (g, l) => M.add(g.scale(k, k, k).translate(x, y0 * (1 - k), z), l);
  put(lathe([[.0001, y0 - .1], [.17, y0 - .08], [.195, y0 + .06], [.2, y0 + .16], [.165, y0 + .24], [.07, y0 + .285], [.052, y0 + .33], [.0001, y0 + .33]], 14).scale(1, 1, .62), 'cloth'); put(new THREE.SphereGeometry(.098, 12, 10).scale(.82, 1.14, 1).translate(0, y0 + .42, -.02), 'skin'); put(new THREE.SphereGeometry(.104, 12, 8, 0, Math.PI * 2, 0, 1.7).scale(.86, 1.1, 1).rotateX(.35).translate(0, y0 + .435, 0), 'hair');
  for (const s of [-1, 1]) { put(rod([.18 * s, y0 + .17, .0], [.2 * s, y0 - .06, -.2], .045), 'cloth'); put(rod([.2 * s, y0 - .06, -.2], [.12 * s, y0 + .02, -.42], .035), 'cloth'); put(new THREE.SphereGeometry(.04, 6, 5).translate(.12 * s, y0 + .03, -.44), 'skin'); } }

/** seats, dashboard, wheel. c: {front: z of the front seat backs, rear: z of the bench, floor, belt, top, w, colour} */
export function cabin(H, F, c) {
  const { front: zf, rear: zb, floor: y0, top, w } = c, sx = w * .205, seat = c.seat ?? 'seat', hb = Math.min(.62, top - .2 - (y0 + .3)), yc = y0 + .3;
  H.add(boxg(w / 2 - .06, .02, c.len, (w / 2 - .06) / 2, y0, c.mid), 'floor');
  for (const z of zb === null ? [zf] : [zf]) { H.add(soft(.48, .16, .5, sx, yc - .06, z - .22, .05), seat); H.add(soft(.48, hb, .14, sx, yc + hb / 2, z + .06, -.24), seat); H.add(soft(.26, .16, .09, sx, yc + hb + .07, z + .17, -.12), seat); }
  if (zb !== null) { H.add(soft(w * .37, .16, .5, w * .18, yc - .04, zb - .22, .05), seat); H.add(soft(w * .37, hb - .04, .14, w * .18, yc + hb / 2 - .02, zb + .08, -.3), seat); H.add(soft(.22, .12, .08, sx, yc + hb + .02, zb + .2, -.1), seat); H.add(boxg(w * .34, .02, .4, w * .17, yc + hb - .10, zb + (c.shelf ?? .36)), 'trim'); }
  H.add(soft(w * .43, .2, .42, w * .2, c.dash - .07, c.dashz + .16, .12, .4), 'trim'); H.add(soft(.13, .1, .7, .0, yc + .02, zf - .4), 'trim');
  F.add(new THREE.TorusGeometry(.18, .015, 6, 20).rotateX(-.42).translate(-sx, c.dash - .0, zf - .50), 'trim'); F.add(soft(.12, .08, .04, -sx, c.dash - .01, zf - .49, -.42), 'trim'); F.add(soft(.26, .15, .02, 0, c.dash + .05, c.dashz + .32, -.2), 'blk'); F.add(soft(.2, .055, .025, 0, top - .075, c.mirz + .05), 'trim');
  driver(F, -sx, zf - .06, yc + .2, c.k ?? .98); }

/** outside mirror: housing in body colour over a black foot */
export function mirror(H, K) { const m = K.mirror, x = m.x ?? (K.bw ?? K.W) / 2 + .085, g = new THREE.SphereGeometry(1, 14, 10), p = g.attributes.position; const [w, h, d] = m.size ?? [.108, .072, .075]; for (let i = 0; i < p.count; i++) { const e = (v, k) => Math.sign(v) * Math.abs(v) ** k; p.setXYZ(i, e(p.getX(i), .6) * w, e(p.getY(i), .62) * h, p.getZ(i) > 0 ? e(p.getZ(i), .5) * d * .45 : p.getZ(i) * d * 1.15); } g.computeVertexNormals(); const z = m.s - K.L / 2; g.rotateY(-.12).translate(x, m.y, z);
  const t = m.dark ? 'mirror' : 'mirrorp', M = new Mesh(); M.add(g, t); if (!m.dark) M.region((X, Y) => Y - (m.y - h * .45), 'mirror', { on: [t] }); H.P.length; const o = H.P.length / 3; for (let i = 0; i < M.P.length; i += 3) H.v(M.P[i], M.P[i + 1], M.P[i + 2], M.N[i], M.N[i + 1], M.N[i + 2]); for (let i = 0; i < M.G.length; i++) H.tri(o + M.T[i * 3], o + M.T[i * 3 + 1], o + M.T[i * 3 + 2], M.G[i]);
  H.add(soft(.13, .035, .06, x - .1, m.y - h * .8, z - .005), 'mirror'); H.add(new THREE.PlaneGeometry(w * 1.6, h * 1.45).rotateY(-.12).translate(x, m.y, z + d * .455), 'glassm'); }

/** the whole car: {half, full, wheels, lods …} */
export function build(K, h = K.h ?? +(process.env.H || .017)) {
  const L = K.L, hw = (K.bw ?? K.W) / 2, B = body(K), T = tools(K, B), Z = s => s - L / 2; let ymin = 9, ymax = 0; for (const p of K.prof) { ymin = Math.min(ymin, p[1]); ymax = Math.max(ymax, p[1]); }
  /* rays on to the bare body: where a plate, a handle or a badge sits */ const ray = (o, d, n) => { let t = 0; for (let i = 0; i < 400; i++) { const v = B.f(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t); if (v < 5e-4) return t; t += Math.min(.03, v * .7); } return t; };
  B.side = (s, y) => 1.4 - ray([1.4, y, s - L / 2], [-1, 0, 0]); B.front = (x, y) => -L / 2 - .1 + ray([x, y, -L / 2 - .1], [0, 0, 1]); B.rear = (x, y) => L / 2 + .1 - ray([x, y, L / 2 + .1], [0, 0, -1]); B.top = (x, s) => ymax + .1 - ray([x, ymax + .1, s - L / 2], [0, -1, 0]);
  K.at = B.side; K.plate = (K.plates ?? []).map(([fr, y, out = .012, w = .26, h = .056]) => { const g = fr ? B.front : B.rear, a = g(0, y - h), b = g(0, y + h), z = fr ? Math.min(a, b, g(.24, y)) - out : Math.max(a, b, g(.24, y)) + out; return [fr ? 1 : 0, y, +z.toFixed(4), +clamp(Math.atan2(b - a, 2 * h), -.35, .35).toFixed(3), w, h]; });
  if (K.lampAt) K.lampAt[2] = +(B.front(K.lampAt[0], K.lampAt[1]) - .02).toFixed(3); if (K.tailAt) K.tailAt[2] = +(B.rear(K.tailAt[0], K.tailAt[1]) + .02).toFixed(3);
  K.lid = +B.top(0, L - .22).toFixed(3);
  const M = half(surface(B.f, [-2.5 * h, ymin - .06, -L / 2 - .06], [hw + .09, ymax + .06, L / 2 + .06], h)), H = new Mesh(), F = new Mesh();
  // wheel arches: cut out, with a lip; behind them a dark well
  for (const a of K.wb) { const f = (x, y, z) => { const r = Math.hypot(z + L / 2 - a, y - K.R - (K.archY ?? 0)); return Math.max(r - K.Ra, hw - (K.deep ?? .34) - x); }; M.region(f, 'gap', { on: null, push: .02, dir: [-1, 0, 0], wall: K.lip ?? 'paint', drop: true });
    // seen from outside: the inside of a drum, open at the bottom, and its back wall
    const q = K.Ra + .03, cy = K.R + (K.archY ?? 0), a0 = Math.asin(clamp((K.sill + .01 - cy) / q, -1, .5)), n = 22, x1 = hw - .03, x0 = hw - (K.deep ?? .34) + .005, o = H.P.length / 3; for (let i = 0; i <= n; i++) { const t = lerp(a0, Math.PI - a0, i / n), c = Math.cos(t), e = Math.sin(t); H.v(x1, cy + e * q, Z(a) + c * q, 0, -e, -c); H.v(x0, cy + e * q, Z(a) + c * q, 0, -e, -c); H.v(x0, cy + e * q, Z(a) + c * q, 1, 0, 0); if (i) { const k = o + i * 3; H.tri(k - 3, k - 2, k, 'well'); H.tri(k, k - 2, k + 1, 'well'); H.tri(o + 2, k + 2, k - 1, 'well'); } } }
  M.region((x, y, z, a, b) => (b > -.6 ? NaN : y - K.sill - .06), 'under', { on: ['paint'] });
  K.cut(M, T, B, K, { H, F, Z });
  const cb = K.cabin; if (cb) { const y0 = cb.floor; M.liner(cb.from ?? ['paint', 'pillar', 'seam', 'rubber', 'chrome', 'clad', 'satin'], .045, cb.liner ?? 'liner', (x, y, z) => y > (cb.low ?? y0 + .12) && z + L / 2 > cb.s0 && z + L / 2 < cb.s1); if (!cb.own) cabin(H, F, cb); }
  if (K.mirror) mirror(H, K); if (K.extra) K.extra(H, F, { Z, B, T, hw, boxg, soft, rod, lathe });
  return { K, M, H, F, B };
}

