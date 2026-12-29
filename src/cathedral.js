// Вознесенский собор (А. П. Зенков, 1907). Positions from OSM parts 1456470529..545, proportions from photos.
// This is the model for afar and for a start without its files; close by stands the one measured on photographs (cathedral-near.js), `warp` brings the heights of this one to its.
// Local frame: x along the nave (west is -x), z south, y up, origin = centre of the main dome.
import * as THREE from 'three';
import { NOISE } from './util.js';
import { createNear } from './cathedral-near.js';

const PAL = { yellow:'#efc062', cream:'#f3d58c', white:'#f2f0e8', shade:'#c9ccce', green:'#2f8a6e', lime:'#4f9f57', red:'#b8262b', blue:'#1d76b6', plinth:'#74201f', stone:'#9a9892', dark:'#23201d', iron:'#1c1d1f', door:'#20302e', cedar:'#e9e6dc' };
const C = {}; for (const k in PAL) { const c = new THREE.Color(PAL[k]); C[k] = [c.r, c.g, c.b]; }
const { PI, sin, cos, hypot } = Math;

class Bucket { constructor() { this.p = []; this.n = []; this.c = []; this.u = []; } }
let B, M, stack; // buckets, current matrix
const V = () => new THREE.Vector3();
const _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _f = V(), _n = V();
const push = m => { stack.push(M.clone()); M.multiply(m); };
const pop = () => { M = stack.pop(); };
const at = (x, y, z, ry, fn) => { push(new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z)); fn(); pop(); };

function tri(b, p, q, r, col, uv, ns) {
  _a.set(...p).applyMatrix4(M); _b.set(...q).applyMatrix4(M); _c.set(...r).applyMatrix4(M);
  _n.crossVectors(_e.subVectors(_b, _a), _f.subVectors(_c, _a)); if (_n.lengthSq() < 1e-12) return; _n.normalize();
  const pts = [_a, _b, _c];
  for (let i = 0; i < 3; i++) {
    b.p.push(pts[i].x, pts[i].y, pts[i].z);
    if (ns) { _d.set(...ns[i]).transformDirection(M); b.n.push(_d.x, _d.y, _d.z); } else b.n.push(_n.x, _n.y, _n.z);
    if (col) b.c.push(...col); if (uv) b.u.push(...uv[i]);
  }
}
const quad = (b, p, q, r, s, col, uv, ns) => {
  tri(b, p, q, r, col, uv && [uv[0], uv[1], uv[2]], ns && [ns[0], ns[1], ns[2]]);
  tri(b, p, r, s, col, uv && [uv[0], uv[2], uv[3]], ns && [ns[0], ns[2], ns[3]]);
};
// box by centre-x, base-y, back-z
function box(w, h, d, x, y, z, col, b = B.paint) {
  const a = x - w / 2, c = x + w / 2, e = y, f = y + h, g = z, k = z + d;
  quad(b, [a, e, k], [c, e, k], [c, f, k], [a, f, k], col); quad(b, [c, e, g], [a, e, g], [a, f, g], [c, f, g], col);
  quad(b, [c, e, k], [c, e, g], [c, f, g], [c, f, k], col); quad(b, [a, e, g], [a, e, k], [a, f, k], [a, f, g], col);
  quad(b, [a, f, k], [c, f, k], [c, f, g], [a, f, g], col); quad(b, [a, e, g], [c, e, g], [c, e, k], [a, e, k], col);
}
function bar(p, q, t, d, z, col, b = B.paint) { // thin bar in the wall plane
  const dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy), nx = -dy / l * t / 2, ny = dx / l * t / 2;
  const P = [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]];
  quad(b, ...P.map(v => [v[0], v[1], z + d]), col);
  for (const i of [0, 2]) { const u = P[i], v = P[i + 1]; quad(b, [u[0], u[1], z], [v[0], v[1], z], [v[0], v[1], z + d], [u[0], u[1], z + d], col); }
}
// ---- plan polygons (x,z), wound so that the outward normal of edge (dx,dz) is (-dz,dx) reversed as needed
const rect = (x0, x1, z0, z1) => [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]; // starts along the south side, going east
const ngon = (r, n = 8) => Array.from({ length: n }, (_, i) => { const a = PI / 2 + PI / n - i * 2 * PI / n; return [r * cos(a), r * sin(a)]; });
function offset(poly, d) {
  const n = poly.length;
  return poly.map((p, i) => {
    const a = poly[(i + n - 1) % n], c = poly[(i + 1) % n];
    const e1 = [p[0] - a[0], p[1] - a[1]], e2 = [c[0] - p[0], c[1] - p[1]], l1 = hypot(...e1), l2 = hypot(...e2);
    const n1 = [-e1[1] / l1, e1[0] / l1], n2 = [-e2[1] / l2, e2[0] / l2], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
}
function loft(p0, y0, p1, y1, col, b = B.paint) {
  for (let i = 0, n = p0.length; i < n; i++) { const j = (i + 1) % n; quad(b, [p0[i][0], y0, p0[i][1]], [p0[j][0], y0, p0[j][1]], [p1[j][0], y1, p1[j][1]], [p1[i][0], y1, p1[i][1]], col); }
}
function cap(p, y, col, up = true) { for (let i = 1; i < p.length - 1; i++) { const q = [p[0], p[i], p[i + 1]].map(v => [v[0], y, v[1]]); up ? tri(B.paint, q[0], q[1], q[2], col) : tri(B.paint, q[0], q[2], q[1], col); } }
function band(poly, y0, y1, o, col, topCol = col) {
  const q = offset(poly, o); loft(q, y0, q, y1, col); loft(q, y1, poly, y1 + .001, topCol); loft(poly, y0, q, y0 + .001, col);
}
const edges = (poly, fn) => poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], dx = q[0] - p[0], dz = q[1] - p[1], l = hypot(dx, dz); at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(-dz, dx), () => fn(l, i)); });
function cornice(poly, y, s = 1, roof = 'green') { // y = underside; returns the top
  band(poly, y, y + .16 * s, .08 * s, C.white);
  band(poly, y + .16 * s, y + .4 * s, .1 * s, C.shade);
  edges(poly, l => { const n = Math.max(2, Math.round(l / (.36 * s))); for (let i = 0; i < n; i++) box(.19 * s, .2 * s, .15 * s, -l / 2 + (i + .5) * l / n, y + .18 * s, .09 * s, C.white); });
  band(poly, y + .4 * s, y + .5 * s, .27 * s, C.red);
  band(poly, y + .5 * s, y + .55 * s, .3 * s, C.blue);
  band(poly, y + .55 * s, y + .78 * s, .46 * s, C.white);
  band(poly, y + .78 * s, y + .85 * s, .54 * s, C[roof]);
  return y + .85 * s;
}
// ---- ribbons along a path in the wall plane: outward = left of travel when going left→right over the top
function pathOff(pts, d) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)];
    const f = (u, v) => { const x = v[0] - u[0], y = v[1] - u[1], l = hypot(x, y) || 1; return [-y / l, x / l]; };
    const n1 = i ? f(a, p) : f(p, c), n2 = i < pts.length - 1 ? f(p, c) : f(a, p), k = d / Math.max(.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
}
function ribbon(pts, t0, t1, z0, z1, col, topCol = col) {
  const a = pathOff(pts, t0), b = pathOff(pts, t1);
  for (let i = 0; i < pts.length - 1; i++) {
    const p = a[i], q = a[i + 1], r = b[i + 1], s = b[i];
    quad(B.paint, [...p, z1], [...q, z1], [...r, z1], [...s, z1], col);
    quad(B.paint, [...s, z1], [...r, z1], [...r, z0], [...s, z0], topCol);
    quad(B.paint, [...p, z0], [...q, z0], [...q, z1], [...p, z1], col);
  }
  for (const [p, s, f] of [[a[0], b[0], 1], [a.at(-1), b.at(-1), 0]]) f ? quad(B.paint, [...p, z0], [...p, z1], [...s, z1], [...s, z0], col) : quad(B.paint, [...p, z1], [...p, z0], [...s, z0], [...s, z1], col);
}
function raking(pts, z, s = 1, deep = .3) { // cornice that follows a gable or an arch
  ribbon(pts, 0, .16 * s, z - deep, z + .08 * s, C.white);
  ribbon(pts, .16 * s, .4 * s, z - deep, z + .1 * s, C.shade);
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy), n = Math.max(1, Math.round(l / (.36 * s)));
    for (let k = 0; k < n; k++) { const t = (k + .5) / n; push(new THREE.Matrix4().makeRotationZ(Math.atan2(dy, dx)).setPosition(p[0] + dx * t, p[1] + dy * t, 0)); box(Math.min(.19 * s, l / n * .55), .2 * s, .15 * s, 0, .18 * s, z + .09 * s, C.white); pop(); }
  }
  ribbon(pts, .4 * s, .5 * s, z - deep, z + .27 * s, C.red);
  ribbon(pts, .5 * s, .55 * s, z - deep, z + .3 * s, C.blue);
  ribbon(pts, .55 * s, .78 * s, z - deep, z + .46 * s, C.white);
  ribbon(pts, .78 * s, .86 * s, z - deep, z + .54 * s, C.green);
}
function face(pts, z, col) { const s = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(...p)), []); for (const f of s) { const q = f.map(i => pts[i]); const ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]); if (ar < 0) q.reverse(); tri(B.paint, ...q.map(p => [...p, z]), col); } }
const arc = (r, n = 16, a0 = PI, a1 = 0, cx = 0, cy = 0, ky = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * cos(a), cy + r * sin(a) * ky]; });
function roofFrom(pts, z, back, t, col = C.green) { const p = pathOff(pts, t); for (let i = 0; i < p.length - 1; i++) quad(B.paint, [...p[i], z], [...p[i + 1], z], [...p[i + 1], z - back], [...p[i], z - back], col); }

// ---- faceted bodies of revolution: smooth along the profile, flat across a facet. profile [[r,y],...] bottom to top
function revolve(prof, n, b, col, rot = 0, tile) {
  const k = cos(PI / n); let v = tile ? tile.v : 0; const vs = [v];
  for (let i = 1; i < prof.length; i++) vs.push(v += hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]) / (tile ? tile.h : 1));
  const nr = prof.map((p, i) => { const a = prof[Math.max(0, i - 1)], c = prof[Math.min(prof.length - 1, i + 1)], x = c[1] - a[1], y = a[0] - c[0], l = hypot(x, y) || 1; return [x / l, y / l]; });
  for (let s = 0; s < n; s++) {
    const m = rot + s * 2 * PI / n, a0 = m + PI / n, a1 = m - PI / n; // facet centre m: x=cos, z=sin, seen left→right from outside
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], nn = j => [cos(m) * nr[j][0], nr[j][1], sin(m) * nr[j][0]];
      const w0 = tile ? r0 * sin(PI / n) / tile.w : 0, w1 = tile ? r1 * sin(PI / n) / tile.w : 0;
      quad(b, [r0 * cos(a0), y0, r0 * sin(a0)], [r0 * cos(a1), y0, r0 * sin(a1)], [r1 * cos(a1), y1, r1 * sin(a1)], [r1 * cos(a0), y1, r1 * sin(a0)], col,
        tile && [[-w0, vs[i]], [w0, vs[i]], [w1, vs[i + 1]], [-w1, vs[i + 1]]], [nn(i), nn(i), nn(i + 1), nn(i + 1)]);
    }
  }
  return k;
}
function ribs(prof, n, t, col, b, rot = 0, lift = .06) { // raised ribs on the facet edges
  for (let s = 0; s < n; s++) at(0, 0, 0, -(rot + PI / n + s * 2 * PI / n) + PI / 2, () => {
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], w = t / 2, q = lift;
      quad(b, [-w, y0, r0 + q], [w, y0, r0 + q], [w, y1, r1 + q], [-w, y1, r1 + q], col);
      quad(b, [w, y0, r0 + q], [w, y0, r0 - .15], [w, y1, r1 - .15], [w, y1, r1 + q], col);
      quad(b, [-w, y0, r0 - .15], [-w, y0, r0 + q], [-w, y1, r1 + q], [-w, y1, r1 - .15], col);
    }
  });
}
// ---- ornaments
const SLOT = { fan: [0, 0], bell: [1, 0], portal: [0, 1], med: [1, 1] };
function halfDisc(r, z, slot, ky = 1) { // atlas cell: disc centre at bottom middle, radius = half the cell width
  const [cx, cy] = SLOT[slot], p = arc(r, 20), uv = q => [(cx + .5 + q[0] / r * .49) / 2, (1 - cy) / 2 + .002 + q[1] / r * .245];
  for (let i = 0; i < 20; i++) tri(B.atlas, [0, 0, z], [p[i + 1][0], p[i + 1][1] * ky, z], [p[i][0], p[i][1] * ky, z], null, [uv([0, 0]), uv(p[i + 1]), uv(p[i])]);
}
function kokoshnik(r, back, slot, lean = 0) {
  if (lean) push(new THREE.Matrix4().makeRotationX(-lean));
  const p = arc(1, 20), k = q => p.map(v => [v[0] * q, v[1] * q]);
  ribbon(k(r * .9), 0, r * .1, -.05, .34, C.white);
  ribbon(k(r * .78), 0, r * .12, -.05, .2, C.cream);
  halfDisc(r * .79, .1, slot);
  const o = k(r * 1.015); for (let i = 0; i < 20; i++) quad(B.paint, [...o[i], .3], [...o[i + 1], .3], [...o[i + 1], -back], [...o[i], -back], C.lime);
  if (lean) pop();
}
function lattice(w, h, x, y, z, nx, ny, diag = true) {
  const t = .045, d = .05;
  quad(B.glass, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);
  for (let i = 1; i < nx; i++) box(t, h, d, x - w / 2 + w * i / nx, y, z, C.white);
  for (let i = 1; i < ny; i++) box(w, t, d, x, y + h * i / ny, z, C.white);
  if (diag) { // small diamonds on the central crossings, as in the real sashes
    const a = w / nx * .5; for (let j = 1; j < ny; j += 2) { const cy = y + h * j / ny; for (const [p, q] of [[[-a, 0], [0, a]], [[0, a], [a, 0]], [[a, 0], [0, -a]], [[0, -a], [-a, 0]]]) bar([x + p[0], cy + p[1]], [x + q[0], cy + q[1]], t, d, z, C.white); }
  }
}
function windowAt(x, y, w, h, { dbl = false, top = 'flat', ears = true } = {}) {
  const f = .2, z = .03;
  if (dbl) { const s = (w - .28) / 2; lattice(s, h, x - w / 2 + s / 2, y, z, 2, 4); lattice(s, h, x + w / 2 - s / 2, y, z, 2, 4); box(.28, h, .16, x, y, 0, C.white); }
  else lattice(w, h, x, y, z, 3, 5);
  for (const s of [-1, 1]) { box(f, h, .18, x + s * (w + f) / 2, y, 0, C.white); if (ears) { box(.16, h * .92, .1, x + s * (w / 2 + f + .1), y, 0, C.white); box(.22, .16, .2, x + s * (w / 2 + f + .08), y + h * .8, 0, C.cream); } }
  const W = w + 2 * f + .34;
  box(W, .12, .26, x, y - .12, 0, C.white); box(W - .3, .32, .1, x, y - .46, 0, C.white); box(W - .7, .16, .14, x, y - .38, 0, C.cream);
  box(W, .3, .2, x, y + h, 0, C.white); box(W + .24, .1, .34, x, y + h + .3, 0, C.white);
  const n = Math.round(W / .2); for (let i = 0; i < n; i++) box(.09, .1, .1, x - W / 2 + (i + .5) * W / n, y + h + .19, .18, C.shade);
  if (top === 'gable') { const g = W * .26, p = [[x - W / 2 - .1, y + h + .42], [x - W * .22, y + h + .5], [x, y + h + .42 + g], [x + W * .22, y + h + .5], [x + W / 2 + .1, y + h + .42]]; face([...p].reverse(), .12, C.white); ribbon(p, 0, .12, 0, .32, C.white); }
}
function pilaster(x, y0, y1, w = .95, d = .28) {
  box(w, y1 - y0, d, x, y0, 0, C.white); box(w + .2, .5, d + .1, x, y0, 0, C.white); box(w + .2, .14, d + .12, x, y1 - .75, 0, C.white); box(w + .16, .3, d + .1, x, y1 - .32, 0, C.white);
  box(w * .5, .28, .04, x, y1 - .57, d, C.yellow);
  const a = y0 + .75, b = y1 - 1; if (b - a > 1) { box(w * .62, b - a, .03, x, a, d, C.shade); box(w * .5, b - a - .12, .04, x, a + .06, d, C.white); }
}
function panel(x, y, w, h, z = 0) { for (const s of [-1, 1]) { box(.07, h, .05, x + s * w / 2, y, z, C.white); box(w + .07, .07, .05, x, s < 0 ? y : y + h, z, C.white); } }
function crest(l, y, h = .8, col = C.white, b = B.paint) { // openwork cresting along local x
  const n = Math.max(1, Math.round(l / (h * 1.05))), s = l / n; box(l, .05, .05, 0, y, 0, col, b); box(l, .05, .05, 0, y + h * .8, 0, col, b);
  for (let i = 0; i < n; i++) { const x = -l / 2 + s * i, a = y + .03, t = y + h * .8; bar([x, a], [x + s, t], .045, .04, 0, col, b); bar([x, t], [x + s, a], .045, .04, 0, col, b); bar([x + s / 2 - .16, t], [x + s / 2, y + h * 1.12], .05, .04, 0, col, b); bar([x + s / 2, y + h * 1.12], [x + s / 2 + .16, t], .05, .04, 0, col, b); box(.05, h, .05, x, y, 0, col, b); }
}
function crestRing(poly, y, h, skip) { edges(poly, (l, i) => { if (!skip || !skip.includes(i)) push(new THREE.Matrix4()), crest(l, y, h), pop(); }); }
function balustrade(l, y, h) { box(l, .1, .16, 0, y + h - .1, -.08, C.white); box(l, .1, .16, 0, y, -.08, C.white); const n = Math.round(l / .26); for (let i = 0; i < n; i++) box(.11, h, .1, -l / 2 + (i + .5) * l / n, y, -.05, C.white); }
function cross(y, h, ry = PI / 2, ropeR = 0, ropeY = 0, col = undefined) { // ornate cross; arms run north-south so it reads from the west
  at(0, y, 0, ry, () => {
    const g = B.gold, t = .07 + h * .012, w = h * .5, cy = h * .68;
    box(t, h, t, 0, 0, -t / 2, col, g); box(w, t, t, 0, cy, -t / 2, col, g); box(w * .5, t * .8, t, 0, h * .88, -t / 2, col, g); bar([-w * .28, h * .43], [w * .28, h * .35], t * .8, t, -t / 2, col, g); bar([w * .28, h * .35], [-w * .28, h * .43], t * .8, .001, -t / 2, col, g);
    const q = w * .3; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { bar(sx * sy > 0 ? [0, cy + sy * q] : [sx * q, cy], sx * sy > 0 ? [sx * q, cy] : [0, cy + sy * q], t * .55, t * .7, -t / 3, col, g); const e = w * .5; bar(sx * sy > 0 ? [0, cy + sy * e] : [sx * e, cy], sx * sy > 0 ? [sx * e, cy] : [0, cy + sy * e], t * .45, t * .6, -t / 3, col, g); push(new THREE.Matrix4().makeRotationZ(PI / 4).setPosition(sx * e / 2, cy + sy * e / 2, 0)); box(t * 1.5, t * 1.5, t, 0, -t * .75, -t / 2, col, g); pop(); }
    for (const [x, yy] of [[-w / 2, cy], [w / 2, cy], [0, h]]) { push(new THREE.Matrix4().makeRotationZ(PI / 4).setPosition(x, yy + t / 2, 0)); box(t * 2.4, t * 2.4, t * 1.2, 0, -t * 1.2, -t * .6, col, g); pop(); }
    if (ropeR) for (const s of [-1, 1]) for (const dz of [-1, 1]) { // stay chains
      const p = new THREE.Vector3(s * w / 2, cy, 0), q2 = new THREE.Vector3(s * ropeR * .72, ropeY - y, dz * ropeR * .72), e = .016;
      quad(g, [p.x - e, p.y, p.z], [q2.x - e, q2.y, q2.z], [q2.x + e, q2.y, q2.z], [p.x + e, p.y, p.z], col); quad(g, [p.x + e, p.y, p.z], [q2.x + e, q2.y, q2.z], [q2.x - e, q2.y, q2.z], [p.x - e, p.y, p.z], col);
    }
  });
}
function onion(r, y, h, n = 8, rot = PI / 2) { // y = base, h = height up to the ball
  const P = [[.62, 0], [.8, .06], [.95, .15], [1, .25], [.97, .35], [.86, .46], [.66, .57], [.44, .67], [.28, .76], [.18, .86], [.12, .97]].map(p => [p[0] * r, y + p[1] * h]);
  revolve(P, n, B.gold, null, rot); ribs(P, n, .05 + r * .02, null, B.gold, rot, .02);
  revolve(arc(r * .2, 8, -PI / 2, PI / 2, 0, y + h * 1.02).map(p => [Math.max(.001, p[0]), p[1]]), 12, B.gold, null);
}
function neck(r, y0, y1, n = 8) { // red and white lantern under a cupola
  const h = y1 - y0, p = ngon(r / cos(PI / n) * 1, n);
  band(offset(p, r * .25), y0, y0 + h * .1, .06, C.red); band(offset(p, r * .12), y0 + h * .1, y0 + h * .18, .04, C.white);
  loft(p, y0, p, y1, C.red); edges(p, l => { box(l * .56, h * .42, .04, 0, y0 + h * .28, 0, C.white); box(l * .3, h * .28, .05, 0, y0 + h * .35, .01, C.red); });
  band(p, y1 - h * .24, y1 - h * .16, r * .12, C.white); band(p, y1 - h * .16, y1 - h * .05, r * .22, C.red); band(p, y1 - h * .05, y1, r * .32, C.white); cap(offset(p, r * .3), y1, C.white);
}
function domeProfile(r0, r1, y0, y1, k = .92) { const n = 12, out = []; for (let i = 0; i <= n; i++) { const a = i / n * PI / 2 * k, s = sin(PI / 2 * k), c = cos(PI / 2 * k); out.push([r1 + (r0 - r1) * (cos(a) - c) / (1 - c), y0 + (y1 - y0) * sin(a) / s]); } return out; }
const lift8 = 1 / cos(PI / 8);

function drum({ x, z, f, y0, yWin, yCor, kr, dTop, dr, nTop, on, oh, top, big }) { // f = half flat-to-flat
  at(x, 0, z, 0, () => {
    const p = ngon(f * lift8), s = big ? 1 : .72;
    loft(p, y0, p, yCor, C.yellow);
    band(p, y0, yWin - .75, .22, C.yellow); band(p, yWin - .75, yWin - .55, .34, C.white); band(p, yWin - .55, yWin - .48, .3, C.green);
    band(p, yWin - (big ? 1.5 : 1.75), yWin - (big ? 1.38 : 1.62), .3, C.white);
    edges(p, l => {
      const wh = yCor - yWin - (big ? 1.5 : 1.15);
      big ? windowAt(0, yWin, 2.3, wh, { dbl: true, top: 'gable' }) : windowAt(0, yWin, 1.15, wh, { top: 'gable', ears: false });
      const pw = big ? .5 : .3; for (const sd of [-1, 1]) { const xx = sd * (l / 2 - pw / 2 - .02); box(pw, yCor - yWin + .5, .16, xx, yWin - .48, 0, C.white); if (big) { box(pw * .8, yCor - yWin + .5, .16, xx - sd * .75, yWin - .48, 0, C.white); box(pw * .4, yCor - yWin - 1.2, .04, xx, yWin + .1, .16, C.yellow); } }
    });
    const yc = cornice(p, yCor, s, 'lime'); cap(offset(p, .1), yc, C.lime);
    const dp = domeProfile(f * lift8 * .97, dr, yc - .1, dTop);
    revolve(dp, 8, B.tile, null, PI / 2, big ? { w: 1.25, h: 1.5, v: 8 } : { w: .92, h: 1.05, v: 0 });
    ribs(dp, 8, big ? .26 : .16, C.dark.map((c, i) => [.2, .15, .07][i]), B.paint, PI / 2, .05);
    edges(p, () => push(new THREE.Matrix4().makeTranslation(0, yc - .02, .1)) || (kokoshnik(kr, big ? 2.2 : 1.2, 'fan'), pop()));
    // lantern, cupola, cross
    const nr = dr * (big ? .62 : .72);
    if (big) { const g = ngon(dr * lift8 * 1.02), yb = dTop + .55; band(ngon(dr * lift8 * .95), dTop - .15, dTop + .2, .12, C.blue); band(ngon(dr * lift8 * .95), dTop + .2, yb, .28, C.red); cap(offset(g, .2), yb, C.white); edges(offset(g, .12), l => { crest(l, yb, .85, null, B.gold); }); neck(nr, yb, nTop, 8); }
    else neck(nr, dTop - .25, nTop, 8);
    onion(on, nTop - .02, oh); cross(nTop + oh * 1.0, top - nTop - oh, PI / 2, on, nTop + oh * .25);
  });
}
const storey = (poly, y0, y1, plinth = true) => {
  loft(poly, 0, poly, y1, C.yellow);
  if (plinth) { band(poly, 0, .8, .22, C.plinth); band(poly, .8, 1.02, .3, C.white); band(poly, 1.02, 1.25, .16, C.white); band(poly, 1.25, 1.31, .2, C.green); }
};
const Y1 = 5.75, Y2 = 12.75; // undersides of the two main cornices
const KEEL = (w, h) => { const p = [[-1, 0], [-.6, .34], [-.52, .5], [-.4, .7], [-.24, .85], [-.1, .93], [0, 1]]; return [...p, ...p.slice(0, -1).reverse().map(q => [-q[0], q[1]])].map(q => [q[0] * w, q[1] * h]); };

const GAP = 2.75; // half width of the side gable, where the main cornice is interrupted
function clipGap(from, xc) { // cuts the cornice of the body out behind the side gables
  const b = B.paint, P = b.p.splice(from), N = b.n.splice(from), K = b.c.splice(from);
  for (let i = 0; i < P.length; i += 9) {
    const t = [0, 3, 6].map(j => [P[i + j], P[i + j + 1], P[i + j + 2]]), put = q => { for (let j = 1; j < q.length - 1; j++) for (const v of [q[0], q[j], q[j + 1]]) { b.p.push(...v); b.n.push(N[i], N[i + 1], N[i + 2]); b.c.push(K[i], K[i + 1], K[i + 2]); } };
    if (t.some(v => Math.abs(v[2]) < 13.9) || t[0][2] * t[1][2] < 0) { put(t); continue; }
    for (const s of [-1, 1]) { const d = v => s * (v[0] - xc) - GAP, q = []; t.forEach((v, j) => { const w = t[(j + 1) % 3], a = d(v), c = d(w); if (a >= 0) q.push(v); if (a * c < 0) { const m = a / (a - c); q.push(v.map((e, n) => e + (w[n] - e) * m)); } }); if (q.length > 2) put(q); }
  }
}
function downpipe(x, y0, y1) { box(.13, y1 - y0, .13, x, y0, .16, C.white); box(.3, .3, .26, x, y1 - .3, .1, C.white); for (let y = y0 + .5; y < y1 - .4; y += 1.6) box(.2, .06, .22, x, y, 0, C.shade); if (y0 < 1) box(.13, .13, .4, x, y0, .16, C.white); }
function railing(pts, z = 0) { // wrought iron along a polyline in the local plane
  for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.round((b[0] - a[0]) / .16)); for (const h of [.12, .78, .95]) bar([a[0], a[1] + h], [b[0], b[1] + h], h > .9 ? .07 : .035, h > .9 ? .07 : .035, z, C.iron); for (let j = 0; j <= n; j++) { const t = j / n, y = a[1] + (b[1] - a[1]) * t, e = j === 0 || j === n; box(e ? .07 : .025, e ? 1.02 : .7, e ? .07 : .025, a[0] + (b[0] - a[0]) * t, y + (e ? 0 : .12), z, C.iron); } }
}
function sideFacade() { // main body, south view: local x = -14.05..14.05, wall at z=0
  for (const s of [-1, 1]) {
    for (const x of [13.45, 6.8, 2.95]) { if (x > 9) pilaster(s * x, 1.3, Y1, 1.1); pilaster(s * x, Y1 + .95, Y2, x > 9 ? 1.1 : .8); }
    windowAt(s * 10.1, 2.2, 2.5, 2.5, { dbl: true }); windowAt(s * 10.1, 8.1, 1.35, 2.3, { top: 'gable' }); windowAt(s * 4.85, 8.1, 1.45, 2.3, { top: 'gable' });
    box(6, .16, .14, s * 10.1, 7.45, 0, C.white); box(3.1, .16, .14, s * 4.85, 7.45, 0, C.white);
    panel(s * 4.9, 11.35, 2.6, .9); panel(s * 10.1, 11.35, 4.4, .9);
  }
  windowAt(0, 8.4, 2.3, 2.7, { dbl: true, top: 'gable' });
  const k = [[-GAP - .35, 0], [-GAP + .05, 0], [-GAP + .2, .5], [-2.05, .85], [-1.1, 1.45], [0, 2.1], [1.1, 1.45], [2.05, .85], [GAP - .2, .5], [GAP - .05, 0], [GAP + .35, 0]].map(p => [p[0], p[1] + Y2]);
  face([...k.slice(1, -1)].reverse(), .02, C.yellow); raking(k, .02, 1, .5); roofFrom(k.slice(1, -1), .3, 5, .84);
  for (const s of [-1, 1]) { ribbon(arc(.36, 16, PI, -PI, s * .55, Y2 + .55), 0, .12, 0, .14, C.white); downpipe(s * 6.05, Y1 + .9, Y2 + .3); downpipe(s * 12.55, .3, Y1 + .1); downpipe(s * 12.55, Y1 + .9, Y2 + .3); }
  at(0, Y2 + 2.75, -.1, 0, () => crest(1.5, 0, .7));
  porch();
}
function porch() { // side entrance block
  const d = 2.7, w = 8.05, poly = [[-w, d], [w, d], [w, -.1], [-w, -.1]];
  storey(poly, 0, Y1); const y = cornice(poly, Y1);
  const o = offset(poly, .5); quad(B.paint, [o[0][0], y, o[0][1]], [o[1][0], y, o[1][1]], [w - 2, y + 1.75, 0], [-w + 2, y + 1.75, 0], C.green);
  for (const s of [-1, 1]) { const a = [s * o[1][0], y, o[1][1]], b = [s * o[1][0], y, 0], c = [s * (w - 2), y + 1.75, 0]; s > 0 ? tri(B.paint, a, b, c, C.green) : tri(B.paint, b, a, c, C.green); }
  at(0, 0, d, 0, () => {
    for (const s of [-1, 1]) { pilaster(s * 7.45, 1.3, Y1, 1); pilaster(s * 2.75, 1.3, Y1, .85); windowAt(s * 5.1, 2.2, 1.75, 2.5); }
    const g = [[-3.6, Y1], [-2.5, Y1], [0, Y1 + 2.05], [2.5, Y1], [3.6, Y1]];
    face([[2.5, Y1], [0, Y1 + 2.05], [-2.5, Y1]], .24, C.yellow); raking(g, .3, .95, .5); roofFrom(g, .5, 3.1, .8);
    box(.12, 1, .1, 0, Y1 + 2.75, .2, null, B.gold); box(.62, .12, .1, 0, Y1 + 3.3, .2, null, B.gold);
    doorway(1.3, 2.2, 3); // canopy
    const a = arc(2.0, 14, PI * .86, PI * .14, 0, 3.75); ribbon(a, 0, .1, 0, 1.7, C.white, C.green); ribbon(a, -.16, 0, 1.55, 1.7, C.white);
    for (const s of [-1, 1]) { bar([s * 1.75, 3.2], [s * 1.75, 4.6], .08, .08, 1.5, C.iron); bar([s * 1.75, 3.1], [s * 1.75, 4.6], .08, .08, .05, C.iron); }
    const n = 8, h = 1.3 / n; for (let i = 0; i < n; i++) { const r = 2.7 + (n - 1 - i) * .34, p = arc(r, 18, PI, 0, 0, 0).map(q => [q[0], q[1] * .92]); for (let j = 0; j < 18; j++) { const u = p[j], v = p[j + 1], y0 = i * h, y1 = y0 + h; quad(B.paint, [u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], C.stone); tri(B.paint, [0, y1, 0], [u[0], y1, u[1]], [v[0], y1, v[1]], C.stone); } }
    for (const s of [-1, 1]) { lampOnWall(s * 1.85, 3.9); at(s * 2, 0, 0, -PI / 2, () => railing([[.35, 1.3], [1.75, 1.3], [4.25, .05], [4.7, 0]], -.03)); }
  });
}
function lampOnWall(x, y) { box(.06, .06, .4, x, y, 0, C.iron); box(.26, .4, .26, x, y - .5, .27, C.iron); box(.2, .28, .27, x, y - .44, .265, C.cedar); }
function doorway(y, w, h) {
  quad(B.paint, [-w / 2, y, .05], [w / 2, y, .05], [w / 2, y + h, .05], [-w / 2, y + h, .05], C.door);
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) box(w * .34, h * .24, .04, s * w * .25, y + .2 + i * h * .31, .05, C.dark); box(.24, h + .1, .22, s * (w / 2 + .12), y, 0, C.white); }
  box(.05, h, .05, 0, y, .05, null, B.gold); box(w + .7, .4, .28, 0, y + h, 0, C.white); box(w + 1, .12, .4, 0, y + h + .4, 0, C.white);
}
function westPortal() { // local x along the front, wall at z=0; big arch, gable, stairs
  const w = 3.35, d = .9, fl = 1.3, cy = 4.15, R = 2.35;
  for (const s of [-1, 1]) { at(s * w, 0, 0, s * PI / 2, () => quad(B.paint, ...(s > 0 ? [[-d, 0, 0], [0, 0, 0], [0, 7.3, 0], [-d, 7.3, 0]] : [[0, 0, 0], [d, 0, 0], [d, 7.3, 0], [0, 7.3, 0]]), C.yellow)); }
  const g = [[-4.6, Y1 + 1.05], [-3.1, Y1 + 1.05], [0, Y1 + 3.4], [3.1, Y1 + 1.05], [4.6, Y1 + 1.05]];
  face([[-w, 0], [w, 0], [w, Y1 + 1.1], [3.1, Y1 + 1.05], [0, Y1 + 3.4], [-3.1, Y1 + 1.05], [-w, Y1 + 1.1]], d, C.yellow);
  raking(g, d, 1.05, 1.5); roofFrom(g, d + .5, 9.5, .9);
  box(.95, .9, d + .1, -4, Y1 + .15, 0, C.white); box(.95, .9, d + .1, 4, Y1 + .15, 0, C.white);
  at(0, 0, d, 0, () => {
    box(2 * w, .8, .12, 0, 0, 0, C.plinth); box(2 * w, .24, .2, 0, .8, 0, C.white);
    const arch = arc(R, 24, PI, 0, 0, cy), leg = [[-R, fl], ...arch, [R, fl]];
    ribbon(leg, 0, .55, 0, .34, C.white); ribbon(leg, .55, .68, 0, .4, C.white); ribbon(leg, .22, .3, 0, .37, C.shade);
    at(0, cy, .04, 0, () => halfDisc(R, 0, 'portal'));
    ribbon(arc(1.28, 18, PI, 0, 0, cy), 0, .16, 0, .24, C.white);
    for (const s of [-1, 1]) lattice(.62, cy - fl - .3, s * 1.85, fl, .05, 2, 5);
    for (const s of [-1, 1]) { box(.2, cy - fl, .24, s * 1.42, fl, 0, C.white); box(.16, cy - fl, .24, s * 2.27, fl, 0, C.white); }
    box(2 * R, .26, .28, 0, cy - .26, 0, C.white); lattice(2.6, .4, 0, cy - .72, .05, 9, 1, false); box(2.7, .12, .2, 0, cy - .84, 0, C.white);
    const dh = cy - .84 - fl; box(1.3, dh, .14, -.65, fl, 0, C.white); quad(B.paint, [0, fl, .04], [1.3, fl, .04], [1.3, fl + dh, .04], [0, fl + dh, .04], C.dark); // left leaf shut, right one open
    at(1.3, 0, .1, .95 + PI, () => { box(1.2, dh, .08, .6, fl, -.04, C.white); lattice(.8, dh * .42, .6, fl + dh * .5, .045, 3, 3); });
    lattice(.85, dh * .42, -.65, fl + dh * .5, .15, 3, 3); panel(-.65, fl + .2, .85, dh * .3, .14);
    ribbon([[-1.9, Y1 + 1.35], [0, Y1 + 2.65], [1.9, Y1 + 1.35]], 0, .1, 0, .07, C.white); // tympanum with an icon
    at(0, Y1 + 1.8, .06, 0, () => { ribbon(arc(.3, 16, PI, -PI), 0, .1, 0, .1, C.white); box(.4, .5, .03, 0, -.25, 0, null, B.gold); box(.24, .34, .04, 0, -.17, .01, C.dark); });
    for (const s of [-1, 1]) { lampOnWall(s * 3.05, 3.9); panel(s * 2.98, 4.8, .5, 1.3); }
    at(0, Y1 + 4.2, -.1, 0, () => cross(0, 1.5, 0));
    // stairs: a flight between cheek walls, then three wide treads
    const n = 8, r = fl / n; box(4.6, fl, 1.6, 0, 0, 0, C.stone); for (let i = 0; i < n - 3; i++) box(3.4, fl - r * (i + 1), .34, 0, 0, 1.6 + i * .34, C.stone);
    for (let i = 0; i < 3; i++) box(8 + i * .8, r * (3 - i) - .001, .42, 0, 0, 3.3 + i * .42, C.stone);
    for (const s of [-1, 1]) { box(.62, fl + .75, 3.1, s * 2.05, 0, .35, C.stone); box(.8, .12, 3.3, s * 2.05, fl + .75, .25, C.green); at(s * 3.2, 0, 3.42, 0, () => railing([[-.78, r * 3], [.78, r * 3]])); at(s * 3.98, 0, 3.42, -PI / 2, () => railing([[0, r * 3], [1.25, .02]])); }
  });
}
function belfry() {
  const h = 3.5, sq = rect(-h, h, -h, h), y0 = 13, yb = 17.4, yt = 21.3;
  loft(sq, y0, sq, yb, C.yellow); band(sq, 16.4, 16.6, .2, C.white); band(sq, yb - .25, yb, .3, C.white); band(sq, yb, yb + .06, .34, C.green); cap(sq, yb, C.stone);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) at(sx * (h - .5), 0, sz * (h - .5), 0, () => { box(1, yt - yb, 1, 0, yb, -.5, C.yellow); });
  edges(sq, () => {
    for (const s of [-1, 1]) { box(.75, yt - yb, .7, s * 1.35, yb, -.7, C.yellow); for (const [x, w] of [[1.35, .5], [3.0, .7]]) { box(w + .14, .2, .1, s * x, yt - .5, 0, C.white); box(w + .14, .35, .1, s * x, yb, 0, C.white); panel(s * x, yb + 1.45, w * .75, 1.75); panel(s * x, yb + .5, w * .75, .7); } at(s * 2.1, 0, -.25, 0, () => balustrade(.8, yb, 1.05)); }
    at(0, 0, -.25, 0, () => balustrade(1.95, yb, 1.05));
  });
  cap(sq, yt, C.dark, false); loft(sq, yt, sq, 24.4, C.yellow); band(sq, yt, yt + .3, .1, C.white);
  for (const [x, z, r] of [[0, 0, .95], [1.5, 1.2, .42], [-1.5, 1.2, .42], [1.5, -1.2, .42], [-1.5, -1.2, .42]]) at(x, 0, z, 0, () => { const b = yt - .35 - r * 1.7, P = [[1, 0], [.9, .12], [.72, .4], [.6, .9], [.5, 1.3], [.3, 1.5], [.01, 1.55]].map(p => [p[0] * r, b + p[1] * r]); revolve(P, 18, B.gold, null); box(.1, .5, .1, 0, yt - .5, -.05, C.iron); });
  const yc = cornice(sq, yt + .3, .85, 'lime');
  const row = (y, o) => edges(sq, () => { for (const x of [-2.32, 0, 2.32]) at(x, y, o, 0, () => kokoshnik(1.14, .5, 'bell')); });
  row(yc, .05); const y2 = cornice(sq, 23.6, 1, 'lime'); cap(offset(sq, .1), y2, C.lime); row(y2, -.15);
  // tiled tent
  const T0 = y2 + .02, T1 = 33.2, r2 = Math.SQRT2, tp = []; for (let i = 0; i <= 10; i++) { const t = i / 10; tp.push([r2 * (.95 + 2.2 * Math.pow(1 - t, 1.22)), T0 + (T1 - T0) * t]); }
  revolve(tp, 4, B.tile, null, PI / 2, { w: 1.02, h: 1.22, v: 8 }); ribs(tp, 4, .3, C.yellow, B.paint, PI / 2, .1);
  const inner = t => .95 + 2.2 * Math.pow(1 - (t - T0) / (T1 - T0), 1.22);
  for (let i = 0; i < 4; i++) at(0, 0, 0, i * PI / 2, () => { // lucarnes with crested tiled roofs
    const zf = 2.3, b = 27.6, e = 31, w = .82, p = 32.9; box(2.3, .22, .5, 0, b - .22, zf - .3, C.white);
    face([[-w, b], [w, b], [w, e], [0, p], [-w, e]], zf, C.cream);
    for (const s of [-1, 1]) { const zi = inner(b) - .3; s > 0 ? quad(B.paint, [w, b, zf], [w, b, .3], [w, e, .3], [w, e, zf], C.white) : quad(B.paint, [-w, b, .3], [-w, b, zf], [-w, e, zf], [-w, e, .3], C.white);
      const q = [[s * (w + .28), e - .55, zf + .2], [s * (w + .28), e - .55, .2], [0, p + .15, .2], [0, p + .15, zf + .2]], uv = [[0, 8.2], [2.1, 8.2], [2.1, 10], [0, 10]]; s > 0 ? quad(B.tile, ...q, null, uv) : quad(B.tile, q[3], q[2], q[1], q[0], null, [uv[3], uv[2], uv[1], uv[0]]);
      box(.24, e - b, .12, s * (w - .1), b, zf, C.white); box(.32, .14, .2, s * (w - .1), e - .25, zf, C.white); }
    at(0, 0, zf, 0, () => {
      lattice(.72, 1.75, 0, b + .55, .04, 3, 6); const leg = [[-.36, b + .55], ...arc(.36, 10, PI, 0, 0, b + 2.3), [.36, b + .55]]; for (let k = 0; k < 10; k++) { const a = arc(.36, 10, PI, 0, 0, b + 2.3); tri(B.glass, [0, b + 2.3, .04], [...a[k + 1], .04], [...a[k], .04]); } ribbon(leg, 0, .12, 0, .13, C.white); box(1, .12, .18, 0, b + .43, 0, C.white);
      const g = [[-w - .3, e - .6], [0, p], [w + .3, e - .6]]; ribbon(g, 0, .16, -.05, .16, C.white); ribbon(g, .16, .24, -.05, .22, C.red); ribbon(g, .24, .4, -.05, .3, C.white); ribbon(g, .4, .45, -.05, .34, C.green);
    });
    at(0, p + .3, zf + .1, 0, () => cross(0, 1.15, 0));
    at(0, 0, 1.55, PI / 2, () => crest(1.5, p + .15, .75));
  });
  // square lantern and the double cupola
  const L = rect(-.98, .98, -.98, .98), y5 = 35.4; band(L, T1 - .1, T1 + .15, .3, C.green); band(L, T1 + .15, T1 + .35, .22, C.red); loft(L, T1, L, y5, C.white);
  edges(L, () => { box(1.2, 1, .04, 0, T1 + .6, 0, C.red); box(1, .8, .05, 0, T1 + .7, .01, C.white); for (const k of [-.24, .24]) { box(.07, .8, .05, k, T1 + .7, .03, C.red); box(1, .07, .05, 0, T1 + 1.07 + k, .03, C.red); } });
  band(L, y5 - .5, y5 - .3, .12, C.white); band(L, y5 - .3, y5 - .12, .22, C.red); band(L, y5 - .12, y5 + .05, .34, C.white); cap(offset(L, .3), y5 + .05, C.white);
  onion(1.62, y5 + .03, 3.1); neck(.5, 37.9, 39.6); onion(.84, 39.58, 1.75); cross(41.3, 4.7, PI / 2, 1.5, 36.4);
}

function textures() {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  // diamond tiles: 16 rows; 0..7 small domes (blue/green), 8..15 main dome and the tent (more red)
  const S = 160, [tc, g] = mk(S * 2, S * 16), rows = ['b', 'g', 'b', 'g', 'b', 'g', 'b', 'g', 'b', 'g', 'r', 'b', 'g', 'r', 'r', 'r'], col = { b: '#1f7fc0', g: '#2f9a86', r: '#c0282e' };
  const dia = (x, y, c, orn) => {
    g.beginPath(); g.moveTo(x, y - S / 2); g.lineTo(x + S / 2, y); g.lineTo(x, y + S / 2); g.lineTo(x - S / 2, y); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.strokeStyle = '#c9a45a'; g.stroke();
    if (orn) { g.strokeStyle = '#cfa14b'; g.lineWidth = 4; for (let a = 0; a < 4; a++) { g.beginPath(); const s = sin(a * PI / 2), k = cos(a * PI / 2); g.moveTo(x, y); g.lineTo(x + s * 30, y + k * 30); g.stroke(); g.beginPath(); g.arc(x + s * 20 + k * 9, y + k * 20 - s * 9, 7, 0, 7); g.stroke(); } }
  };
  for (let r = -1; r <= 16; r++) for (let i = -1; i <= 2; i++) { const y = S * 16 - (r + .5) * S; dia(i * S + S / 2, y, '#f1efe9', true); dia(i * S, y - S / 2, col[rows[(r + 16) % 16]], false); }
  const tile = tex(tc); tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(.5, 1 / 16);
  // atlas of half discs
  const Q = 512, [ac, a] = mk(Q * 2, Q * 2);
  const cell = (cx, cy, fn) => { a.save(); a.beginPath(); a.rect(cx * Q, cy * Q, Q, Q); a.clip(); a.translate((cx + .5) * Q, (cy + 1) * Q); fn(Q * .49); a.restore(); };
  const disc = (r, c) => { a.beginPath(); a.arc(0, 0, r, 0, 7); a.fillStyle = c; a.fill(); };
  cell(0, 0, R => { disc(R * 1.5, '#f2f0e8'); disc(R * .95, '#1d76b6'); const n = 11; for (let i = 0; i < n; i++) { const t = -PI + (i + .5) * PI / n; a.save(); a.rotate(t); a.beginPath(); a.moveTo(R * .45, -R * .05); a.lineTo(R * .76, -R * .1); a.arc(R * .76, 0, R * .1, -PI / 2, PI / 2); a.lineTo(R * .45, R * .05); a.closePath(); a.fillStyle = '#cf2f33'; a.fill(); a.lineWidth = R * .022; a.strokeStyle = '#f6efe2'; a.stroke(); a.restore(); }
    disc(R * .45, '#f2f0e8'); disc(R * .38, '#1b2025'); a.strokeStyle = '#f2f0e8'; a.lineWidth = R * .025; for (let i = 1; i < 6; i++) { const t = -PI * i / 6; a.beginPath(); a.moveTo(0, 0); a.lineTo(cos(t) * R * .38, sin(t) * R * .38); a.stroke(); } a.beginPath(); a.arc(0, 0, R * .2, 0, 7); a.stroke(); });
  cell(1, 0, R => { disc(R * 1.5, '#f0cd84'); disc(R * .98, '#eceae3'); a.fillStyle = '#a5abaf'; const n = 19; for (let i = 0; i < n; i++) { a.save(); a.rotate(-PI + (i + .5) * PI / n); a.fillRect(R * .8, -R * .035, R * .13, R * .07); a.restore(); } disc(R * .76, '#1f7cbd'); disc(R * .44, '#f2f0e8'); disc(R * .34, '#c22a2d'); });
  cell(0, 1, R => { disc(R * 1.5, '#191d21'); a.strokeStyle = '#f2f0e8'; a.lineWidth = R * .035; for (let i = 0; i <= 10; i++) { const t = -PI * i / 10; a.beginPath(); a.moveTo(cos(t) * R * .1, sin(t) * R * .1); a.lineTo(cos(t) * R * .5, sin(t) * R * .5); a.stroke(); } for (const r of [.14, .33]) { a.beginPath(); a.arc(0, 0, R * r, 0, 7); a.stroke(); }
    const n = 14; for (let i = 0; i < n; i++) { const p = -PI * i / n, q = -PI * (i + 1) / n; for (const [u, v] of [[p, q], [q, p]]) { a.beginPath(); a.moveTo(cos(u) * R * .62, sin(u) * R * .62); a.lineTo(cos(v) * R, sin(v) * R); a.stroke(); } } a.lineWidth = R * .11; for (const t of [.25, .5, .75]) { a.beginPath(); a.moveTo(cos(-PI * t) * R * .6, sin(-PI * t) * R * .6); a.lineTo(cos(-PI * t) * R, sin(-PI * t) * R); a.stroke(); } });
  return { tile, atlas: tex(ac) };
}

function paintMaterial() { // oil paint on boards: slight wear and dirt; standing seams on the green metal roofs
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72 }); m.customProgramCacheKey = () => 'cathedral-paint';
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 cP, cN;').replace('#include <begin_vertex>', '#include <begin_vertex>\ncP = position; cN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 cP, cN; float cR = 0.;' + NOISE).replace('#include <color_fragment>', `#include <color_fragment>
    { vec3 n = normalize(cN), k = diffuseColor.rgb; vec2 t = abs(n.y) > .995 ? vec2(1., 0.) : normalize(vec2(n.z, -n.x)); float u = dot(cP.xz, t), a = fwidth(u) + 1e-4;
      float green = step(k.r * 1.8, k.g) * step(k.b * 1.05, k.g) * step(.1, k.g), roof = green * smoothstep(.12, .2, n.y) * (1. - step(.995, n.y)), wall = 1. - smoothstep(.2, .5, abs(n.y)), yellow = wall * step(k.b * 1.9, k.r) * step(.4, k.g);
      float w = fbm(vec2(u * .55, cP.y * .4) + cP.xz * .05), st = fbm(vec2(u * 3.1, cP.y * .22));
      float sd = abs(fract(u / .62) - .5) * .62, sm = (1. - smoothstep(.022, .022 + a, sd)) * smoothstep(.5, .1, a), sh = smoothstep(.022, .1, sd);
      k *= 1. - roof * (.42 * sm + .1 * (1. - sh) * smoothstep(.3, .05, a)); k *= mix(1., .74 + .5 * w, roof); k = mix(k, k * vec3(1.35, 1.1, .95), roof * smoothstep(.55, .8, st) * .5);
      k *= mix(1., .87 + .24 * w, wall); k *= 1. - .1 * wall * smoothstep(.45, .75, st);
      float brd = abs(fract(cP.y / .21) - .5) * .21, fb = fwidth(cP.y); k *= 1. - yellow * .13 * (1. - smoothstep(.006, .006 + fb, brd)) * smoothstep(.09, .02, fb);
      float ao = max(smoothstep(4.3, 5.75, cP.y) * step(cP.y, 5.8), smoothstep(11.6, 12.75, cP.y) * step(cP.y, 12.8)); k *= 1. - .2 * ao * yellow; k *= 1. - .3 * wall * smoothstep(.9, 0., cP.y + .5 * st);
      cR = .12 * w; diffuseColor.rgb = k; }`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness + cR, 0., 1.);');
  };
  return m;
}

// heights and towers as measured (tools/models/cathedral/README.md): old → new, per tower
const TOWERS = [[0, 0, 8.2, 14, [14, 19.2, 24.3, 32, 34.1, 36.4, 39.6], [14, 17.5, 23.1, 31.1, 34.1, 37.2, 41.09], 0, 0], [-21.45, 0, 4.6, 14.5, [14.5, 17.4, 21.3, 23.6, 33.2, 35.4, 38.5, 41.3, 46], [14.5, 16.6, 20.75, 22.9, 33.39, 36.3, 39.6, 43.05, 46.57], .165, 0],
  ...[[9.3, 9.88, .06, -.55], [-9.4, 9.88, -.22, -.55], [9.3, -9.88, .06, .55], [-9.4, -9.88, -.22, .55]].map(([x, z, a, b]) => [x, z, 4.6, 14.6, [13, 17, 20.9, 26.3, 28.3, 30.5, 34.2], [13, 15.86, 18.95, 24.7, 27, 29.9, 33.37], a, b])];
function warp(p) {
  for (let i = 0; i < p.length; i += 3) for (const [x, z, r, y0, A, N, dx, dz] of TOWERS) {
    if (p[i + 1] < y0 || Math.abs(p[i] - x) > r || Math.abs(p[i + 2] - z) > r) continue;
    const y = p[i + 1]; let k = 0; while (k < A.length - 2 && y > A[k + 1]) k++; p[i + 1] = N[k] + (y - A[k]) / (A[k + 1] - A[k]) * (N[k + 1] - N[k]); p[i] += dx; p[i + 2] += dz; break;
  }
}

export function createCathedral() {
  B = { paint: new Bucket(), gold: new Bucket(), glass: new Bucket(), tile: new Bucket(), atlas: new Bucket() }; M = new THREE.Matrix4(); stack = [];
  // --- main body
  const body = rect(-14.2, 14, -14.05, 14.05); storey(body, 0, Y2); { const y = cornice(body, Y1); loft(offset(body, .5), y, body, y + .45, C.green); }
  const c0 = B.paint.p.length, yr = cornice(body, Y2); clipGap(c0, -.1); loft(offset(body, .5), yr, offset(body, -5.5), yr + 1.75, C.green); cap(offset(body, -5.5), yr + 1.75, C.green);
  at(-.1, 0, 14.05, 0, sideFacade); at(-.1, 0, -14.05, PI, sideFacade);
  edges(offset(body, .1), (l, i) => { if (i === 0 || i === 2) for (const s of [-1, 1]) at(s * 9.3, 0, 0, 0, () => crest(9.2, yr, .75)); else if (i === 1) crest(l, yr, .75); else for (const s of [-1, 1]) at(s * 11.2, 0, 0, 0, () => crest(5.4, yr, .75)); });
  at(14, 0, 0, PI / 2, () => { for (const s of [-1, 1]) { for (const x of [13.45, 7.3, 2.6]) pilaster(s * x, Y1 + 2.3, Y2, 1); windowAt(s * 10.4, 8.7, 1.4, 2, { top: 'gable' }); windowAt(s * 4.9, 8.7, 1.4, 2, { top: 'gable' }); } windowAt(0, 8.7, 2.2, 2.2, { dbl: true, top: 'gable' }); });
  at(-14.2, 0, 0, -PI / 2, () => { for (const s of [-1, 1]) { pilaster(s * 13.45, 1.3, Y1, 1.1); pilaster(s * 13.45, Y1 + .95, Y2, 1.1); windowAt(s * 10.6, 2.2, 1.9, 2.5, { dbl: true }); windowAt(s * 10.6, 8.1, 1.35, 2.3, { top: 'gable' }); } });
  // --- low east end with the apse
  for (const [x1, z] of [[16.2, 14.05], [17.95, 8.7]]) { const p = rect(13.9, x1, -z, z); storey(p, 0, Y1); const y = cornice(p, Y1, .98 + (x1 > 17 ? .02 : 0)), o = offset(p, .5); quad(B.paint, [o[1][0], y, o[1][1]], [o[2][0], y, o[2][1]], [14, y + 1.5, -z + .4], [14, y + 1.5, z - .4], C.green); tri(B.paint, [14, y, o[1][1]], [o[1][0], y, o[1][1]], [14, y + 1.5, z - .4], C.green); tri(B.paint, [o[2][0], y, o[2][1]], [14, y, o[2][1]], [14, y + 1.5, -z + .4], C.green); }
  at(17.95, 0, 0, PI / 2, () => { for (const s of [-1, 1]) { pilaster(s * 8.2, 1.3, Y1); pilaster(s * 2.9, 1.3, Y1); windowAt(s * 5.6, 2.2, 2.2, 2.5, { dbl: true }); } windowAt(0, 2.2, 2.6, 2.5, { dbl: true }); });
  at(16.2, 0, 0, PI / 2, () => { for (const s of [-1, 1]) { pilaster(s * 13.5, 1.3, Y1); windowAt(s * 11.1, 2.2, 1.9, 2.5, { dbl: true }); } });
  for (const s of [1, -1]) at(0, 0, s * 14.05, s > 0 ? 0 : PI, () => { pilaster(s * 15.86, 1.3, Y1, .62); windowAt(s * 14.86, 2.2, .72, 2.5, { ears: false }); });
  // --- nave
  const nave = rect(-29.05, -13.9, -7.7, 7.7), nr = rect(-29.05, -9, -7.7, 7.7); storey(nave, 0, Y2); { const y = cornice(nave, Y1); loft(offset(nave, .5), y, nave, y + .45, C.green); } cornice(nave, Y2);
  { const o = offset(nr, .5), rd = 2.3; quad(B.paint, [o[0][0], yr, o[0][1]], [o[1][0], yr, o[1][1]], [o[1][0], yr + rd, 0], [o[0][0], yr + rd, 0], C.green); quad(B.paint, [o[2][0], yr, o[2][1]], [o[3][0], yr, o[3][1]], [o[3][0], yr + rd, 0], [o[2][0], yr + rd, 0], C.green); }
  for (const s of [1, -1]) at(-21.6, 0, s * 7.7, s > 0 ? 0 : PI, () => { for (const x of [-6.9, 0, 6.6]) { pilaster(x, 1.3, Y1); pilaster(x, Y1 + .95, Y2); } for (const x of [-3.5, 3.4]) { windowAt(x, 2.2, 2.2, 2.5, { dbl: true }); windowAt(x, 8.1, 1.4, 2.3, { top: 'gable' }); box(5.4, .16, .14, x, 7.45, 0, C.white); panel(x, 11.35, 3.8, .9); } for (const x of [-6.1, 5.8]) { downpipe(x, .3, Y1 + .1); downpipe(x, Y1 + .9, Y2 + .3); } at(0, 0, .15, 0, () => crest(13.5, yr, .75)); });
  // --- nave west front: pediment, keel attic
  at(-29.05, 0, 0, -PI / 2, () => {
    for (const s of [-1, 1]) { for (const x of [7.1, 3.95, 3.05]) pilaster(s * x, 8, Y2, x > 7 ? 1 : .7); windowAt(s * 5.45, 8.75, 1.5, 2.1); ribbon([[s * 5.45 - .95, 11.75], [s * 5.45, 12.5], [s * 5.45 + .95, 11.75]], 0, .1, 0, .08, C.white); }
    lattice(1.1, 1.9, 0, 8.9, .04, 3, 4); for (const s of [-1, 1]) { lattice(.75, 1.9, s * 1.45, 8.9, .04, 2, 4); box(.3, 1.9, .16, s * .8, 8.9, 0, C.white); box(.2, 1.9, .16, s * 1.95, 8.9, 0, C.white); } box(4.6, .2, .3, 0, 10.8, 0, C.white); box(4.3, .14, .25, 0, 8.76, 0, C.white);
    const lp = [[-1.9, 11.15], [0, 12.05], [1.9, 11.15]]; { const q = [[-1.9, 11.05, .05], [1.9, 11.05, .05], [0, 12.05, .05]]; tri(B.glass, ...q); for (let i = -4; i <= 4; i++) bar([i * .4, 11.05], [i * .4 + .3, Math.max(11.1, 12 - Math.abs(i * .4 + .3) * .5)], .05, .05, .05, C.white); } ribbon(lp, 0, .16, 0, .2, C.white);
    const g = [[-8.1, Y2 + .85], [-3.2, Y2 + .95], [0, Y2 + 2.0], [3.2, Y2 + .95], [8.1, Y2 + .85]];
    face([[8.1, Y2 + .4], [3.2, Y2 + .95], [0, Y2 + 2], [-3.2, Y2 + .95], [-8.1, Y2 + .4]], .3, C.yellow); raking(g, .3, .9, .7);
    const k = [[-5.2, .1], [-3.1, .75], [-2.55, .95], ...arc(2.15, 14, PI * .93, PI * .56, 0, 2.05), [0, 4.55], ...arc(2.15, 14, PI * .44, PI * .07, 0, 2.05), [2.55, .95], [3.1, .75], [5.2, .1]].map(p => [p[0], p[1] + Y2 + 1.1]); at(0, 0, -.55, 0, () => {
      face([[5.2, Y2], ...[...k].reverse(), [-5.2, Y2]], .2, C.yellow); raking(k, .2, 1.05, .6); roofFrom(k, .3, 4, .9);
      ribbon(arc(.98, 26, PI, -PI, 0, Y2 + 3.2), 0, .14, .1, .34, C.white); ribbon(arc(.72, 26, PI, -PI, 0, Y2 + 3.2), 0, .07, .1, .28, C.white); at(0, Y2 + 6.5, .1, 0, () => cross(0, 2.1, 0));
    });
    for (const s of [-1, 1]) at(s * 7.3, yr - .1, -.6, 0, () => { box(.9, .8, .9, 0, 0, -.45, C.white); band(rect(-.5, .5, -.5, .5), .8, .95, .1, C.green); revolve([[.62, .95], [.3, 1.5], [.02, 2]], 4, B.paint, C.green, PI / 4); at(0, 2, 0, 0, () => cross(0, .8, 0)); });
  });
  // --- narthex
  const nx = rect(-37.1, -28.9, -7.7, 7.7); storey(nx, 0, Y1); { const y = cornice(nx, Y1), o = offset(nx, .5), T = y + 1.9; quad(B.paint, [o[3][0], y, o[3][1]], [o[0][0], y, o[0][1]], [-31, T, 5.6], [-31, T, -5.6], C.green); quad(B.paint, [-31, T, -5.6], [-31, T, 5.6], [-28.9, T, 5.6], [-28.9, T, -5.6], C.green);
    for (const s of [1, -1]) { const q = [[o[0][0], y, s * 8.2], [-28.9, y, s * 8.2], [-28.9, T, s * 5.6], [-31, T, s * 5.6]]; quad(B.paint, ...(s > 0 ? q : q.reverse()), C.green); at(-33.1, 0, s * 7.75, 0, () => crest(7.6, y, .75)); } }
  for (const s of [1, -1]) at(-33, 0, s * 7.7, s > 0 ? 0 : PI, () => { for (const x of [-3.55, 0, 3.4]) pilaster(x, 1.3, Y1, .9); for (const x of [-1.8, 1.75]) windowAt(x, 2.2, 1.5, 2.6, { ears: false }); });
  at(-37.1, 0, 0, -PI / 2, () => { for (const s of [-1, 1]) { pilaster(s * 7.15, 1.3, Y1, 1); pilaster(s * 4.0, 1.3, Y1, 1); windowAt(s * 5.6, 2.2, 1.6, 2.6, { ears: false }); } westPortal(); });
  // --- drums and the belfry
  drum({ x: 0, z: 0, f: 7.1, y0: 14, yWin: 19.2, yCor: 24.3, kr: 2.86, dTop: 32, dr: 1.75, nTop: 34.1, on: 1.42, oh: 2.2, top: 39.6, big: true });
  for (const [x, z] of [[9.3, 9.88], [-9.4, 9.88], [9.3, -9.88], [-9.4, -9.88]]) drum({ x, z, f: 3.72, y0: 13, yWin: 17.0, yCor: 20.9, kr: 1.5, dTop: 26.3, dr: .92, nTop: 28.3, on: 1.12, oh: 2.15, top: 34.2 });
  at(-21.45, 0, 0, 0, belfry);

  const { tile, atlas } = textures(), mats = {
    paint: paintMaterial(),
    gold: new THREE.MeshStandardMaterial({ color: '#efb84c', metalness: 1, roughness: .24 }),
    glass: new THREE.MeshStandardMaterial({ color: '#141a20', metalness: .1, roughness: .08, envMapIntensity: 1.2 }),
    tile: new THREE.MeshStandardMaterial({ map: tile, roughness: .38 }),
    atlas: new THREE.MeshStandardMaterial({ map: atlas, roughness: .6 }),
  };
  mats.tile.side = mats.gold.side = THREE.DoubleSide; // crosses and openwork are seen from both sides
  const group = new THREE.Group(); group.name = 'cathedral';
  for (const k in B) {
    const b = B[k], g = new THREE.BufferGeometry(); warp(b.p); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    if (b.c.length === b.p.length) g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); if (b.u.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    const m = new THREE.Mesh(g, mats[k]); m.name = 'cathedral-' + k; m.castShadow = k !== 'glass'; m.receiveShadow = true; m.userData.old = 1; group.add(m);
  }
  group.position.set(2.594, 0, 1.607); group.rotation.y = 4.976 * PI / 180;
  group.userData.triangles = Object.values(B).reduce((s, b) => s + b.p.length / 9, 0); B = null;
  // `?cathedral=old`: only this model, to compare
  if (typeof location === 'object' && new URLSearchParams(location.search).get('cathedral') === 'old') return group;
  const near = createNear(group, mats), eye = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(9), 3)), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  eye.frustumCulled = false; eye.name = 'cathedral-eye'; eye.onBeforeRender = (r, sc, cam) => { if (cam.isPerspectiveCamera) near.update(cam); }; group.add(near.group, eye); group.userData.near = near; // one empty triangle: asks at every picture which level is due
  return group;
}
