// Things of the square that no free model matches, after photographs of 2019-2024 (docs/SQUARE.md): the lamps with three lanterns, masts, notice stands, the two booths, benches of planks, the church shop.
// No lettering anywhere. K.at() puts a thing on its foot; y is up, x along the front.
import earcut from 'earcut'; import { mat, ring, grow } from '../landmarks/kit.js'; import { SHOP, LAWNS, PAVERS, TREES } from './plan.js'; import { CHURCH } from './church.js'; import { hash } from './relief.js';
const { cos, sin, PI, max, min, round, hypot } = Math;
const BLACK = mat('metal', '#26282b', 'solid', .32), WORN = mat('metal', '#6b6a68', 'solid', .2), RUST = mat('rust', '#6b4632'), PANE = mat('plaster', '#f3ead6', 'lamp'), GREY = mat('metal', '#9a9d9f', 'solid', .3), WHITE = mat('metal', '#d6d8d8', 'solid', .3), FOOT = mat('concrete', '#97938b'), BOARD = mat('plaster', '#cfd3d2'), HOOD = mat('metal', '#c9ccca', 'solid', .15), POST = mat('metal', '#3d5f4c', 'solid', .2), WOOD = mat('wood', '#9a7450'), WOOD2 = mat('wood', '#84603f'), BEIGE = mat('wood', '#c5a988'), GREEN = mat('corrugated', '#2f7565'), RIDGE = mat('metal', '#2a6a5b', 'solid', .2), YEL = mat('plaster', '#d9b465'), CREAM = mat('plaster', '#e4ddcb'), PLINTH = mat('plaster', '#8c4a3a'), BARE = mat('concrete', '#8f857a'), BRICK = mat('brick', '#9a5a44'), GLASS = mat('plaster', '#26302f', 'glass'), DOOR = mat('wood', '#5d3f2c'), PIPE = mat('metal', '#b9bcb8', 'solid', .3), UNIT = mat('metal', '#d9d8d2');
// the sheets pinned to the notice stands: paper, aged edges, ink, a small map of the park. All flat pieces of the solid material, so they stay in the stand's own draw call and do not shine at night
const SHEET = mat('plaster', '#efe6cf', 'solid', 0, 2), SHEET2 = mat('plaster', '#e8dfc8', 'solid', 0, 2), SHEET3 = mat('plaster', '#dde2d6', 'solid', 0, 2), EDGE = mat('plaster', '#c8b07c', 'solid', 0, 2), EDGE2 = mat('plaster', '#dbc99e', 'solid', 0, 2), INK = mat('plaster', '#383c3d', 'solid', 0, 2), INK2 = mat('plaster', '#666b6b', 'solid', 0, 2), HEAD = mat('plaster', '#2e4854', 'solid', 0, 2), ACC = mat('plaster', '#9b5b4c', 'solid', 0, 2), ACCG = mat('plaster', '#5c7a62', 'solid', 0, 2), MAPG = mat('plaster', '#a9c093', 'solid', 0, 2), MAPG2 = mat('plaster', '#8ea87c', 'solid', 0, 2), MAPT = mat('plaster', '#6f8a60', 'solid', 0, 2), MAPP = mat('plaster', '#d9c8a2', 'solid', 0, 2), MAPR = mat('plaster', '#c9b095', 'solid', 0, 2), MAPBG = mat('plaster', '#f4eedb', 'solid', 0, 2), CHM = mat('plaster', '#bb8a5c', 'solid', 0, 2), CHE = mat('plaster', '#7c5a35', 'solid', 0, 2), SKY = mat('plaster', '#d3e0dc', 'solid', 0, 2), PIN = mat('metal', '#535754', 'solid', .25), PIN2 = mat('metal', '#9aa09b', 'solid', .25);

/** black cast iron, 4.3 m, three lanterns side by side on scrolled arms; a = the way the arms look */
export function lantern(K, p, a, seed) { K.at(...p, -a, () => K.rot('z', (hash(seed, 1, 1) - .5) * .02, () => { const r = K.lathe.bind(K);
  K.box(FOOT, -.24, -.08, -.24, .24, .03, .24, 'b'); r(BLACK, 0, 0, [[.17, .03], [.17, .1], [.13, .14], [.125, .5], [.15, .54], [.15, .6], [.1, .68], [.075, .8], [.09, .86], [.055, .94], [.052, 2.3], [.075, 2.35], [.045, 2.45], [.04, 3.45], [.07, 3.5], [.03, 3.56]], 7);
  // where hands, dogs and salt have been: bare spots and rust at the foot
  for (let i = 0; i < 7; i++) { const t = hash(seed, i, 2) * 6.28, y = i < 4 ? .16 + .3 * hash(seed, i, 3) : 1 + 1.1 * hash(seed, i, 3), R = i < 4 ? .129 : .058, w = i < 4 ? .22 : .3, h = .03 + .06 * hash(seed, i, 4), m = i < 4 ? RUST : WORN, P = (s, v) => [cos(t + s) * R, y + v, sin(t + s) * R]; K.quad(m, P(w, 0), P(-w * .7, .01), P(-w, h), P(w * .6, h * 1.2)); }
  const lamp = (x, z, y) => { K.bar(BLACK, [x, 3.58, z], [x, y, z], .025, 4); const S = (R, h, t) => [x + cos(t) * R, y + h, z + sin(t) * R]; for (let i = 0; i < 6; i++) { const t = i * PI / 3, u = t + PI / 3, q = (m, A, B, C, D) => K.quad(m, S(A[0], A[1], u), S(A[0], A[1], t), S(B[0], B[1], t), S(B[0], B[1], u)); q(BLACK, [.05, 0], [.1, .05]); q(PANE, [.1, .05], [.165, .4]); q(BLACK, [.185, .39], [.05, .55]); K.bar(BLACK, S(.103, .05, t), S(.17, .41, t), .009, 3); } K.bar(BLACK, [x, y + .53, z], [x, y + .68, z], .03, 4, .004); };
  // the pictures from above show the three heads in a row across the arm, a metre from the post
  for (const s of [-1, 0, 1]) { const x = .62, z = s * .62, P = t => [x * t, 3.3 + .32 * sin(t * PI * .5) - .22 * sin(t * PI), z * t]; for (let i = 0; i < 3; i++) K.bar(BLACK, P(i / 3), P((i + 1) / 3), .021, 4); for (let i = 0; i < 4; i++) { const c = i, d = i + 1, Q = t => [x * .55 + cos(t) * .1 * (1 - t * .11), 3.33 + sin(t) * .1 * (1 - t * .11), z * .55]; K.bar(BLACK, Q(c), Q(d), .01, 3); } lamp(x, z, s ? 3.68 : 3.86); } })); }
/** plain steel pole of the park lighting, nine metres, one flat head */
export function pole(K, p, a) { K.at(...p, -a, () => { K.lathe(GREY, 0, 0, [[.17, 0], [.17, .025], [.095, .03], [.09, 1.2], [.05, 8.7]], 8); K.box(BLACK, -.045, .55, .082, .045, .95, .092, 'k'); K.bar(GREY, [0, 8.6, 0], [1.1, 8.95, 0], .03, 6); K.box(BLACK, 1, 8.9, -.13, 1.6, 8.98, .13, ''); K.quad(PANE, [1.05, 8.895, -.1], [1.55, 8.895, -.1], [1.55, 8.895, .1], [1.05, 8.895, .1]); for (let i = 0; i < 4; i++) K.cb(GREY, i & 1 ? .12 : -.12, .02, i & 2 ? .12 : -.12, .03, .04, .03); }); }
/** white mast with a long arm and two cameras, a cabinet on the post */
export function eye(K, p, h, arm, a) { K.at(...p, -a, () => { K.lathe(WHITE, 0, 0, [[.15, 0], [.15, .02], [.075, .03], [.07, h]], 8); K.bar(WHITE, [0, h - .1, 0], [arm, h - .05, 0], .035, 6); K.box(WHITE, -.3, h * .52, -.2, .06, h * .52 + .55, .2, ''); for (const x of [arm * .72, arm]) { K.box(WHITE, x - .16, h - .28, -.05, x + .16, h - .16, .05, ''); K.box(GLASS, x + .16, h - .26, -.035, x + .165, h - .18, .035, 'lkbtf'); K.bar(WHITE, [x, h - .16, 0], [x, h - .06, 0], .015, 4); } }); }
const rngOf = seed => { let s = (seed * 1664525 + 1013904223) >>> 0; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; };
function clipRect(P, x0, z0, x1, z1) {
  const cut = (Q, inside, at) => { const R = []; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const a = Q[j], b = Q[i], ia = inside(a), ib = inside(b); if (ib) { if (!ia) R.push(at(a, b)); R.push(b); } else if (ia) R.push(at(a, b)); } return R; };
  const ix = v => (a, b) => [v, a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0])], iz = v => (a, b) => [a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]), v];
  let Q = P; for (const [inside, at] of [[p => p[0] >= x0, ix(x0)], [p => p[0] <= x1, ix(x1)], [p => p[1] >= z0, iz(z0)], [p => p[1] <= z1, iz(z1)]]) { Q = cut(Q, inside, at); if (!Q.length) break; } return Q;
}
function fill2(K, m, S, z, P) { if (P.length < 3) return; const f = []; for (const p of P) { const q = S(p[0], p[1]); f.push(q[0], q[1]); } const idx = earcut(f); for (let i = 0; i < idx.length; i += 3) { const a = idx[i], b = idx[i + 1], c = idx[i + 2], ax = f[a * 2], ay = f[a * 2 + 1], bx = f[b * 2], by = f[b * 2 + 1], cx = f[c * 2], cy = f[c * 2 + 1], j = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax) < 0 ? [b, a, c] : [a, b, c]; K.poly3(m, [[f[j[0] * 2], f[j[0] * 2 + 1], z], [f[j[1] * 2], f[j[1] * 2 + 1], z], [f[j[2] * 2], f[j[2] * 2 + 1], z]]); } }
const rect2 = (K, m, S, z, x0, y0, x1, y1) => { const a = S(x0, y0), b = S(x1, y0), c = S(x1, y1), d = S(x0, y1); K.quad(m, [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z]); };
function ageEdges(K, S, z, w, h, R) {
  const t = .010 + .010 * R(), b = .012 + .012 * R(), l = .010 + .012 * R(), r = .010 + .012 * R();
  rect2(K, EDGE, S, z, -w / 2, h / 2 - t, w / 2, h / 2); rect2(K, EDGE, S, z, -w / 2, -h / 2, w / 2, -h / 2 + b); rect2(K, EDGE, S, z, -w / 2, -h / 2, -w / 2 + l, h / 2); rect2(K, EDGE, S, z, w / 2 - r, -h / 2, w / 2, h / 2);
  if (R() < .8) rect2(K, EDGE2, S, z, -w / 2 + l, h / 2 - t - .007 - .007 * R(), w / 2 - r, h / 2 - t);
  if (R() < .8) rect2(K, EDGE2, S, z, -w / 2 + l, -h / 2 + b, -w / 2 + l + .006 + .006 * R(), h / 2 - t);
  if (R() < .7) rect2(K, EDGE2, S, z, w / 2 - r - .006 - .006 * R(), -h / 2 + b, w / 2 - r, h / 2 - t);
}
function pins(K, S, z, w, h) {
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const px = sx * (w / 2 - .019), py = sy * (h / 2 - .019); rect2(K, PIN, S, z, px - .011, py - .011, px + .011, py + .011); rect2(K, PIN2, S, z + .0005, px - .005, py - .005, px + .005, py + .005); }
}
function rowBars(K, m, S, z, x0, x1, y, h, R) {
  const W = x1 - x0; if (W < .03) return; let x = x0;
  while (x < x1 - .022) { let w = W * (.12 + .34 * R()); if (w < .02) w = .02; if (x + w > x1) w = x1 - x; rect2(K, m, S, z, x, y, x + w, y + h); x += w + .011 + .017 * R(); if (R() < .18) x += .012; }
}
function drawMap(K, S, z, w, h, R) {
  rect2(K, SHEET, S, z, -w / 2, -h / 2, w / 2, h / 2); ageEdges(K, S, z + .0004, w, h, R); pins(K, S, z + .0030, w, h);
  const zt = z + .0010, mx0 = -w / 2 + .04, mx1 = w / 2 - .04, my0 = -h / 2 + .085, my1 = h / 2 - .105;
  rowBars(K, HEAD, S, zt, -w / 2 + .045, w / 2 - .045, h / 2 - .072, .026, R); rect2(K, INK2, S, zt + .0003, -w / 2 + .045, h / 2 - .089, w / 2 - .045, h / 2 - .085);
  rect2(K, MAPBG, S, zt, mx0, my0, mx1, my1);
  const W0 = -56, W1 = 58, Z0 = -50, Z1 = 66, k = min((mx1 - mx0 - .006) / (W1 - W0), (my1 - my0 - .006) / (Z1 - Z0)), ox = (mx0 + mx1) / 2, oy = (my0 + my1) / 2;
  const M = (x, zz) => [ox + (x - (W0 + W1) / 2) * k, oy - (zz - (Z0 + Z1) / 2) * k], mapped = p => { const q = clipRect(p, W0, Z0, W1, Z1); return q.length ? q.map(e => M(e[0], e[1])) : null; };
  for (const p of PAVERS) { const q = mapped(p.P); if (q) fill2(K, p.red ? MAPR : MAPP, S, zt + .0004, q); }
  for (const l of LAWNS) { const q = mapped(l.P); if (q) fill2(K, l.wood ? MAPG2 : MAPG, S, zt + .0008, q); }
  for (const [tx, tz] of TREES) { if (tx <= W0 + 2 || tx >= W1 - 2 || tz <= Z0 + 2 || tz >= Z1 - 2) continue; const [px, py] = M(tx, tz); if (px < mx0 + .01 || px > mx1 - .01 || py < my0 + .01 || py > my1 - .01) continue; rect2(K, MAPT, S, zt + .0012, px - .0065, py - .0065, px + .0065, py + .0065); }
  const cq = mapped(CHURCH);
  if (cq) { let cx = 0, cy = 0; for (const p of cq) { cx += p[0]; cy += p[1]; } cx /= cq.length; cy /= cq.length; fill2(K, CHE, S, zt + .0017, cq.map(p => [cx + (p[0] - cx) * 1.16, cy + (p[1] - cy) * 1.16])); fill2(K, CHM, S, zt + .0020, cq); rect2(K, CHE, S, zt + .0022, cx - .005, cy - .005, cx + .005, cy + .005); }
  for (const [a, b, c, d] of [[mx0, my0, mx1, my0 + .0022], [mx0, my1 - .0022, mx1, my1], [mx0, my0, mx0 + .0022, my1], [mx1 - .0022, my0, mx1, my1]]) rect2(K, INK2, S, zt + .0024, a, b, c, d);
  const ly = -h / 2 + .040, zh = zt + .0015; let lx = -w / 2 + .045;
  for (const m of [MAPG, MAPP, CHM]) { rect2(K, m, S, zh, lx, ly, lx + .018, ly + .018); rect2(K, INK2, S, zh + .0003, lx - .0015, ly - .0015, lx + .0195, ly); rect2(K, INK2, S, zh + .0003, lx, ly + .018, lx + .0195, ly + .0195); rowBars(K, INK2, S, zh, lx + .024, lx + .070, ly + .004, .008, R); lx += .080; }
  const sbx = mx1 - .09, sby = ly + .004; rect2(K, INK2, S, zh, sbx, sby, sbx + .072, sby + .0035); for (const t of [0, .036, .072]) rect2(K, INK2, S, zh, sbx + t - .0025, sby - .006, sbx + t + .0025, sby + .010);
}
function drawPoster(K, S, z, w, h, type, R) {
  rect2(K, [SHEET, SHEET2, SHEET3][type % 3], S, z, -w / 2, -h / 2, w / 2, h / 2); ageEdges(K, S, z + .0004, w, h, R); pins(K, S, z + .0028, w, h);
  const x0 = -w / 2 + .040, x1 = w / 2 - .040, W = x1 - x0, zt = z + .0010;
  if (type === 0) {
    const c = [HEAD, ACC, ACCG][Math.floor(R() * 3)], yb = h / 2 - .115;
    rect2(K, c, S, zt, x0, yb, x1, h / 2 - .035);
    const tw = W * (.34 + .24 * R()); rect2(K, SHEET, S, zt + .0004, x0 + .026, yb + .048, x0 + .026 + tw, yb + .080);
    if (R() < .8) { const t2 = W * (.14 + .20 * R()); rect2(K, SHEET, S, zt + .0004, min(x1 - .02, x0 + .026 + tw + .018), yb + .058, min(x1 - .022, x0 + .044 + tw + t2), yb + .072); }
    rect2(K, INK, S, zt + .0003, x0, yb - .012, x1, yb - .005);
    let y = yb - .052; const n = 5 + Math.floor(R() * 4);
    for (let i = 0; i < n; i++) { const xe = x1 - (R() < .25 ? W * (.15 + .25 * R()) : 0); rowBars(K, i === 0 ? INK : INK2, S, zt, x0, xe, y, .012, R); y -= .034; if (y < -h / 2 + .10) break; }
    if (y > -h / 2 + .11) { rect2(K, EDGE2, S, zt, x0, -h / 2 + .050, x1, -h / 2 + .074); rowBars(K, INK2, S, zt + .0004, x0 + .012, x1 - .012, -h / 2 + .058, .008, R); }
  } else if (type === 1) {
    const yt = h / 2 - .045;
    rowBars(K, HEAD, S, zt, x0, x1, yt - .030, .024, R); rect2(K, ACC, S, zt + .0004, x0, yt - .044, x0 + W * (.18 + .20 * R()), yt - .038);
    const ih = h * .36, iy1 = yt - .060, iy0 = iy1 - ih;
    rect2(K, INK, S, zt, x0 - .005, iy0 - .005, x1 + .005, iy1 + .005); rect2(K, SKY, S, zt + .0004, x0, iy0, x1, iy1);
    const gh = ih * .34; rect2(K, MAPG, S, zt + .0007, x0, iy0, x1, iy0 + gh);
    const cx = (x0 + x1) / 2, bw = W * .13, bh = ih * .34;
    rect2(K, CHM, S, zt + .001, cx - bw, iy0 + gh - .004, cx + bw, iy0 + gh + bh); rect2(K, CHE, S, zt + .0012, cx - bw * .55, iy0 + gh + bh, cx + bw * .55, iy0 + gh + bh * .28 + bh);
    let y = iy0 - .032; const n = 4 + Math.floor(R() * 2);
    for (let i = 0; i < n; i++) { const xe = x1 - (R() < .3 ? W * (.15 + .25 * R()) : 0); rowBars(K, INK2, S, zt, x0, xe, y, .011, R); y -= .031; if (y < -h / 2 + .05) break; }
  } else {
    rowBars(K, ACC, S, zt, x0, x1, h / 2 - .052, .026, R); rect2(K, INK, S, zt + .0003, x0, h / 2 - .066, x1, h / 2 - .061);
    let y = h / 2 - .095; const n = 7 + Math.floor(R() * 3);
    for (let i = 0; i < n; i++) {
      if (i % 3 === 1) { rect2(K, ACCG, S, zt, x0, y, x0 + .011, y + .011); rowBars(K, INK2, S, zt, x0 + .020, x1 - (R() < .3 ? W * .2 * R() : 0), y, .011, R); }
      else rowBars(K, INK2, S, zt, x0 + (i % 3 === 2 ? .020 : 0), x1 - (R() < .2 ? W * .12 * R() : 0), y, .011, R);
      y -= .033; if (y < -h / 2 + .125) break;
    }
    const sw = min(.09, h * .15), sy = -h / 2 + .045, sx = x1 - sw;
    rect2(K, ACC, S, zt, sx, sy, sx + sw, sy + sw); rect2(K, SHEET2, S, zt + .0004, sx + .008, sy + .008, sx + sw - .008, sy + sw - .008); rect2(K, ACC, S, zt + .0007, sx + .018, sy + sw * .40, sx + sw - .018, sy + sw * .62);
    if (y > -h / 2 + .11) { rowBars(K, INK2, S, zt, x0, x1 - sw - .022, -h / 2 + .050, .009, R); rowBars(K, INK2, S, zt, x0, x1 - sw - .055, -h / 2 + .070, .009, R); }
  }
}
function noticePapers(K, w, idx, side) {
  const n = max(2, round(w / .75)), A = w * .42, pw = 2 * A / n, seed = idx * 131 + side * 47 + 13;
  const R = rngOf(seed), mapAt = Math.floor(R() * n), types = [0, 1, 2].map(t => (t + idx + (side < 0 ? 1 : 0)) % 3);
  let pi = 0;
  for (let p = 0; p < n; p++) {
    const cx = -A + pw * (p + .5), iw = pw - .048, cy = 1.385 + (R() - .5) * .018, a = (R() - .5) * .018, c = cos(a), s = sin(a), S = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
    if (p === mapAt) { const ww = min(iw * .96, .56), hh = min(.90 * .94, ww * 1.5); drawMap(K, S, .0575, ww, hh, R); }
    else { const t = types[pi++ % 3], ww = iw * .86, hh = min(.88, ww * [1.34, 1.16, 1.44][t]); drawPoster(K, S, .0575 + pi * .00003, ww, hh, t, R); }
  }
}
/** notice stand: two posts, a board under glass with a park map and posters, a rounded hood */
export function stand(K, p, a, w, idx = 0) { K.at(...p, -a, () => { for (const s of [-1, 1]) { K.box(POST, s * w * .46 - .035, -.1, -.035, s * w * .46 + .035, 2.05, .035, 'b'); K.cb(FOOT, s * w * .46, -.06, 0, .3, .09, .3); } for (const s of [1, -1]) K.at(0, 0, 0, s < 0 ? PI : 0, () => { K.box(POST, -w * .46, .82, .02, w * .46, 1.95, .05, 'k'); K.quad(BOARD, [-w * .42, .9, .055], [w * .42, .9, .055], [w * .42, 1.87, .055], [-w * .42, 1.87, .055]); const n = max(2, round(w / .75)); for (let i = 1; i < n; i++) K.box(POST, -w * .42 + w * .84 * i / n - .012, .9, .055, -w * .42 + w * .84 * i / n + .012, 1.87, .062, 'k'); noticePapers(K, w, idx, s); });
  const N = 6, P = (i, x, o = 0) => { const t = PI * i / N; return [x, 2 + o + sin(t) * .2, cos(t) * .42]; }; for (let i = 0; i < N; i++) { K.quad(HOOD, P(i, -w / 2), P(i, w / 2), P(i + 1, w / 2), P(i + 1, -w / 2)); K.quad(HOOD, P(i + 1, -w / 2, -.015), P(i + 1, w / 2, -.015), P(i, w / 2, -.015), P(i, -w / 2, -.015)); } K.poly3(HOOD, Array.from({ length: N + 1 }, (_, i) => P(i, w / 2))); K.poly3(HOOD, Array.from({ length: N + 1 }, (_, i) => P(N - i, -w / 2))); }); }
/** tent roof over a square: eaves e out, pitch h */
const tent = (K, m, x, z, y, h) => { const c = [[-x, y, z], [x, y, z], [x, y, -z], [-x, y, -z]], t = [0, y + h, 0]; for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; K.poly3(m, [a, b, t]); K.bar(RIDGE, a, t, .025, 4); K.quad(RIDGE, [a[0], y - .1, a[2]], [b[0], y - .1, b[2]], b, a); } K.quad(BEIGE, [-x, y - .09, -z], [x, y - .09, -z], [x, y - .09, z], [-x, y - .09, z]); };
/** a booth of boards, two metres square, with a green tent roof */
export function booth(K, p, a, w, d) { K.at(...p, a, () => { const x = w / 2 - .1, z = d / 2 - .1; K.box(FOOT, -w / 2 - .25, -.1, -d / 2 - .25, w / 2 + .25, .04, d / 2 + .25, 'b'); K.box(BEIGE, -x, .04, -z, x, 2.1, z, 'bt'); for (const s of [-1, 1]) for (const t of [-1, 1]) K.box(WOOD2, s * x - .045, .04, t * z - .045, s * x + .045, 2.12, t * z + .045, 'bt'); for (let i = 1; i < 4; i++) for (const t of [-1, 1]) K.box(WOOD2, -x, .04 + i * .52, t * z - .012, x, .07 + i * .52, t * z + .012, 'lr'); K.box(DOOR, x - .01, .08, -.4, x + .03, 1.95, .4, 'lb'); K.box(GREY, x + .03, 1, .27, x + .06, 1.12, .31, 'l'); tent(K, GREEN, w / 2 + .16, d / 2 + .16, 2.2, .95); }); }
/** bench of planks on concrete feet, no back; one plank has warped, one is missing its paint */
export function plank(K, p, a, w) { K.at(...p, -a, () => { const n = max(2, round(w / 1.6) + 1); for (let i = 0; i < n; i++) K.cb(FOOT, -w / 2 + .2 + (w - .4) * i / (n - 1), -.06, 0, .14, .44, .44); for (let i = 0; i < 5; i++) { const z = -.22 + i * .11, h = hash(round(p[0] * 9) + i, round(p[2] * 9), 91), b = h > .7 ? .02 : .004, m = h > .8 ? BARE : i & 1 ? WOOD : WOOD2; K.quad(m, [-w / 2, .42, z + .1], [w / 2, .42 + b, z + .1], [w / 2, .42 + b, z], [-w / 2, .42, z]); for (const [zz, s] of [[z + .1, 1], [z, -1]]) { const A = [-w / 2, .38, zz], B = [w / 2, .38 + b, zz], C = [w / 2, .42 + b, zz], D = [-w / 2, .42, zz]; K.quad(m, ...(s > 0 ? [A, B, C, D] : [B, A, D, C])); } K.quad(m, [w / 2, .38 + b, z + .1], [w / 2, .38 + b, z], [w / 2, .42 + b, z], [w / 2, .42 + b, z + .1]); K.quad(m, [-w / 2, .38, z], [-w / 2, .38, z + .1], [-w / 2, .42, z + .1], [-w / 2, .42, z]); } }); }
/** the shop of the church: yellow walls, white window frames, a hipped roof of green tiles with a low pitch */
export function shop(K, W, q) { const P = ring(SHOP.P.map(([x, z]) => [x - K.o[0], z - K.o[1]])), c = SHOP.P.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]), y0 = W(c[0], c[1], .14)[1], h = SHOP.h, st = { m: CREAM, g: GLASS, cols: 2, rows: [.68], fw: .06 };
  for (let i = 0; i < 4; i++) { const A = P[i], B = P[(i + 1) % 4], l = hypot(A[0] - B[0], A[1] - B[1]), west = (A[0] + B[0]) / 2 + K.o[0] < -33, ops = west ? [{ x: 1.2, y: .75, w: 1.5, h: 1.75, d: .16, st }, { x: 3.6, y: .02, w: 1, h: 2.2, d: .14, st: { ...st, g: DOOR, cols: 1, rows: 1 } }, { x: l - 3.4, y: .75, w: 1.5, h: 1.75, d: .16, st }] : K.bays(.8, l - .8, 3.1, () => ({ y: .85, w: 1.3, h: 1.5, d: .16, st }));
    K.wall(YEL, A, B, y0, y0 + h, ops); if (!q) continue; K.on(A, B, y0, () => { for (const o of ops) K.trim(CREAM, o, .13, .05); K.box(CREAM, 0, h - .2, 0, l, h, .07, 'k'); for (const x of [0, l]) K.box(CREAM, x - (x ? .32 : 0), .4, 0, x + (x ? 0 : .32), h - .2, .035, 'kb');
      // damp has taken the plaster off the foot of the plinth: the coat ends in a ragged line, four centimetres deeper lie the bricks
      // it stops at the frame of a door
      const doors = ops.filter(o => o.y < .3).map(o => [o.x - .15, o.x + o.w + .15]).sort((a, b) => a[0] - b[0]), runs = []; let from = 0; for (const [a, b] of doors) { if (a > from) runs.push([from, a]); from = b; } runs.push([from, l]);
      for (const [x0, x1] of runs) { K.quad(PLINTH, [x0, .38, .05], [x1, .38, .05], [x1, .38, 0], [x0, .38, 0]); for (const [x, d] of [[x0, 0], [x1, 1]]) if (x > 0 && x < l) K.quad(PLINTH, [x, -.5, d ? .05 : 0], [x, -.5, d ? 0 : .05], [x, .38, d ? 0 : .05], [x, .38, d ? .05 : 0]);
        const E = [[x0, -.5]]; for (let x = x0 + .3 + hash(i, 1, 92); x < x1 - .9;) { const w = .5 + 1.1 * hash(Math.round(x * 9), i, 93), t = .12 + .2 * hash(Math.round(x * 9), i, 94), n = round(w / .13); if (hash(Math.round(x * 9), i, 95) < .55 && x + w < x1 - .2) { E.push([x, -.5]); for (let k = 0; k <= n; k++) { const u = k / n; E.push([x + w * u + .03 * (hash(k, round(x * 7), 96) - .5), t * Math.pow(sin(PI * (.06 + .88 * u)), .6) * (.55 + .6 * hash(k, round(x * 5), 97))]); } E.push([x + w, -.5]); } x += w + .5 + 2.2 * hash(Math.round(x * 9), i, 98); } E.push([x1, -.5]);
        for (let k = 0; k + 1 < E.length; k++) { const [a, ya] = E[k], [b, yb] = E[k + 1]; if (b - a > .001) K.quad(PLINTH, [a, ya, .05], [b, yb, .05], [b, .38, .05], [a, .38, .05]); K.quad(BARE, [a, ya, .01], [b, yb, .01], [b, yb, .05], [a, ya, .05]); if (ya > -.4 || yb > -.4) K.quad(BRICK, [a, -.5, .01], [b, -.5, .01], [b, yb, .01], [a, ya, .01]); } }
      if (i & 1) { K.box(UNIT, l * .5 + .3, 1.9, .06, l * .5 + 1.1, 2.45, .34, 'k'); K.box(GREY, l * .5 + .4, 1.85, 0, l * .5 + .44, 1.9, .32, 'k'); } K.pipe(PIPE, .12, .1, h - .1); }); }
  const E = grow(P, .55), Y = y0 + h; const m = [0, 1, 2, 3].map(i => [E[i][0], Y, E[i][1]]), mid = (a, b) => [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2], long = hypot(m[0][0] - m[1][0], m[0][2] - m[1][2]) > hypot(m[1][0] - m[2][0], m[1][2] - m[2][2]) ? 0 : 1, M = [0, 1, 2, 3].map(i => m[(i + long) % 4]), a = mid(M[1], M[2]), b = mid(M[3], M[0]), r = [a, b].map((p, i) => { const o = i ? a : b; return [p[0] + (o[0] - p[0]) * .36, Y + SHOP.roof, p[2] + (o[2] - p[2]) * .36]; });
  // walking the ring with positive area: outside is on the right, so the roof is wound the other way round
  K.quad(GREEN, M[1], M[0], r[1], r[0]); K.quad(GREEN, M[3], M[2], r[0], r[1]); K.poly3(GREEN, [M[2], M[1], r[0]]); K.poly3(GREEN, [M[0], M[3], r[1]]); for (let i = 0; i < 4; i++) { const p = M[i], n = M[(i + 1) % 4]; K.quad(RIDGE, [n[0], Y - .16, n[2]], [p[0], Y - .16, p[2]], p, n); if (q) K.bar(RIDGE, p, r[i === 1 || i === 2 ? 0 : 1], .05, 5); } if (q) K.bar(RIDGE, r[0], r[1], .05, 5); K.poly3(CREAM, [M[0], M[1], M[2], M[3]].map(p => [p[0], Y - .15, p[2]])); }
