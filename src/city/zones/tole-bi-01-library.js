// Tole Bi 27, the children's library: what stands out of its walls. The windows themselves are drawn by the facade shader (style 1, seeds .96 to .99, see src/facade.js).
// Looks: a photograph of 2008 on Wikimedia Commons (the gable to the street), the picture of the entrance on the site of the city libraries (2023), KartaView drives of 2022 and 2023.
// deco 'gable' = the two-storey block with its gable to the street, 'wing' = the single-storey wing up to Dostyk. Called from src/buildings.js.
const PALE = [.6, .575, .51], OLD = [.5, .475, .415], GRANITE = [.029, .024, .023], WOOD = [.1, .062, .042], IRON = [.09, .055, .055], FRAME = [.7, .69, .66];
const PAIR = .6, HALF = .42; // half the distance of the two windows of a pair, half the width of one: the same numbers as in the shader
const at = (e, x, y, z) => [e.A[0] + e.t[0] * x + e.N[0] * z, y, e.A[1] + e.t[1] * x + e.N[1] * z];
const dir = (e, a, y, n) => { const l = Math.hypot(a, y, n) || 1; return [(e.t[0] * a + e.N[0] * n) / l, y / l, (e.t[1] * a + e.N[1] * n) / l]; };
const face = (G, e, a, b, c, d, n, col) => G.quad(at(e, ...a), at(e, ...b), at(e, ...c), at(e, ...d), dir(e, ...n), [0, 0, 1, 0, 1, 1, 0, 1], col);

/** the streets' side of the block: door in the middle bay, no windows to the side where the wing leans on it */
export function plan(b, E) {
  if (b.deco !== 'gable') return;
  for (const e of E) { e.gable = Math.abs(e.N[1]) > .7; e.front = e.N[1] > .7; if (e.front) e.door.push(e.n >> 1); if (e.N[0] > .7) e.blind = true; }
}

/** a round moulding over a window: front and outer side */
function hood(G, e, x, y, r, w, d, col, n = 8) {
  const p = (k, q, z) => { const a = Math.PI * k / n; return [x + Math.cos(a) * q, y + Math.sin(a) * q, z]; };
  for (let k = 0; k < n; k++) {
    const a = Math.PI * (k + .5) / n, R = r + w;
    face(G, e, p(k, r, d), p(k, R, d), p(k + 1, R, d), p(k + 1, r, d), [0, 0, 1], col);
    face(G, e, p(k, R, d), p(k, R, 0), p(k + 1, R, 0), p(k + 1, R, d), [Math.cos(a), Math.sin(a), 0], col);
    face(G, e, p(k, r, 0), p(k, r, d), p(k + 1, r, d), p(k + 1, r, 0), [-Math.cos(a), -Math.sin(a), 0], col);
  }
}

/** a moulding that climbs from (x0, y0) to (x1, y1), its upper edge on that line: front, underside, ends */
function rake(G, e, x0, y0, x1, y1, h, z0, z1, col) {
  const l = Math.hypot(x1 - x0, y1 - y0), s = x1 > x0 ? 1 : -1, a = (y1 - y0) / l * s, c = (x1 - x0) / l * s;
  const q = s > 0 ? [[x0, y0], [x1, y1]] : [[x1, y1], [x0, y0]], [L, R] = q;
  face(G, e, [L[0], L[1] - h, z1], [R[0], R[1] - h, z1], [R[0], R[1], z1], [L[0], L[1], z1], [0, 0, 1], col);
  face(G, e, [L[0], L[1] - h, z0], [R[0], R[1] - h, z0], [R[0], R[1] - h, z1], [L[0], L[1] - h, z1], [a, -c, 0], col);
  face(G, e, [L[0], L[1] - h, z0], [L[0], L[1] - h, z1], [L[0], L[1], z1], [L[0], L[1], z0], [-1, 0, 0], col);
  face(G, e, [R[0], R[1] - h, z1], [R[0], R[1] - h, z0], [R[0], R[1], z0], [R[0], R[1], z1], [1, 0, 0], col);
}

/** pairs of arched windows with their mouldings and jambs; yb = sill, h = height of the window */
function pairs(B, T, e, yb, h, skip) {
  const s = yb + h - HALF;
  for (let i = 0; i < e.n; i++) {
    if (skip(i)) continue; const x = .45 + (i + .5) * e.bw;
    for (const g of [-1, 1]) { hood(T, e, x + g * PAIR, s, HALF + .02, .13, .09, PALE); B(T, e, x + g * (PAIR + HALF + .085), (yb + s) / 2, .045, .13, s - yb, .09, PALE); }
    B(T, e, x, (yb + s) / 2, .05, 2 * (PAIR - HALF) - .04, s - yb, .1, PALE); B(T, e, x, yb - .09, .09, 2 * (PAIR + HALF) + .5, .13, .18, OLD);
  }
}

// Recessed mortar is the backing itself. Cut the last course to the stair slope.
function stone(T, e, a, b, z, left, right = left) {
  const n = Math.ceil((b - a) / .95), w = (b - a) / n;
  const cap = x => left + (right - left) * (x - a) / (b - a);
  for (let i = 0; i < n; i++) {
    const x = a + i * w + .009, u = x + w - .018;
    for (let j = 0; j < 4; j++) {
      const y = j ? .15 + (j - 1) * .5 : 0, h = j ? y + .485 : .14;
      if (Math.max(cap(x), cap(u)) <= y) break;
      const tone = (j ? 1.55 : .8) + ((7 * i + j * 3) % 5) * .12;
      const cut = left === right ? x : a + (y - left) * (b - a) / (right - left);
      const l = cap(x) < y ? cut : x, r = cap(u) < y ? cut : u;
      face(T, e, [l, y, z], [r, y, z], [r, Math.min(h, cap(r)), z], [l, Math.min(h, cap(l)), z], [0, 0, 1], GRANITE.map(v => v * tone));
    }
  }
}

function wing(b, { E, T, Mt, roof, rc, B }) {
  const y1 = b.h, fh = b.h - b.m - 1, yb = .7 + 1.95;
  for (const e of E) {
    if (e.shut || e.L < 1.8) continue;
    pairs(B, T, e, yb, Math.min(2.7, fh - 2.3), () => e.blind);
    // the dark foot of the wall and pilasters between every second pair
    B(T, e, e.L / 2, .5, .05, e.L + .1, 1, .1, GRANITE); B(T, e, e.L / 2, 1.04, .08, e.L + .16, .1, .16, OLD);
    if (e.N[1] > .9) stone(T, e, 0, e.L, .111, .99);
    const xs = [.27, e.L - .27]; for (let i = 2; i < e.n - 1; i += 2) xs.push(.45 + i * e.bw);
    for (const x of xs) { B(T, e, x, (1.09 + y1 - .4) / 2, .08, .44, y1 - 1.49, .16, PALE); B(T, e, x, y1 - .55, .12, .58, .16, .24, PALE); B(T, e, x, 1.2, .11, .56, .22, .22, OLD); }
  }
  const f = E.filter(e => e.N[1] > .9).sort((a, c) => c.L - a.L)[0]; if (!f) return;
  // the attic over the middle of the front: a shield with a round head and shoulders, a leaf of iron on its edge
  const x = f.L / 2, y = y1 + .05, D = [[-2.1, 0], [2.1, 0], [2.1, .9], [1.75, 1.05], [1.3, 1.25]], n = 8; for (let k = 0; k <= n; k++) { const a = Math.PI * k / n; D.push([Math.cos(a) * 1.15, 1.5 + Math.sin(a) * 1.05]); } D.push([-1.3, 1.25], [-1.75, 1.05], [-2.1, .9]);
  for (let k = 0; k < D.length; k++) for (const [z, m] of [[.34, 1], [-.1, -1]]) { const u = D[k], v = D[(k + 1) % D.length], q = m > 0 ? [[0, .6], u, v] : [[0, .6], v, u]; face(T, f, ...[...q, q[2]].map(p => [x + p[0], y + p[1], z]), [0, 0, m], PALE); }
  for (let k = 1; k < D.length; k++) { const p = D[k], q = D[(k + 1) % D.length], a = q[1] - p[1], c = -(q[0] - p[0]); if (k === D.length - 1) continue; face(T, f, [x + p[0], y + p[1], .4], [x + p[0], y + p[1], -.12], [x + q[0], y + q[1], -.12], [x + q[0], y + q[1], .4], [a, c, 0], rc); }
  hood(T, f, x, y + 1.35, .5, .14, .41, OLD, 10); B(T, f, x, y + 1.3, .37, 1.28, .12, .1, OLD); B(T, f, x, y + .12, .38, 4.4, .22, .16, OLD);
}

function gable(b, { E, T, Mt, GL, F, roof, rc, col, B, sd, lv, k }) {
  const y1 = b.h, y2 = b.top, fh = (b.h - b.m - 1) / lv, f = E.find(e => e.front), g2 = E.find(e => e.gable && !e.front); if (!f) return;
  const hw = f.L / 2, s = (y2 - y1) / hw, up = .7 + fh + .9, lo = .7 + 1.5, wh = 2.5, mid = f.n >> 1;
  for (const e of E) {
    B(T, e, e.L / 2, .7, .06, e.L + .12, 1.4, .12, GRANITE); B(T, e, e.L / 2, 1.46, .1, e.L + .2, .14, .2, PALE);
    if (e.front || e.N[0] < -.7) stone(T, e, 0, e.L, .131, 1.39);
    if (!e.blind) for (let i = 0; i < e.n; i++) {
      const x = .45 + (i + .5) * e.bw, c = e.L > 20 && i === e.n >> 1; if (e.door.includes(i)) continue;
      // below: plain openings with a sill; above the round ones
      B(T, e, x, lo - .1, .1, c && e.gable ? 2.5 : 2.6, .14, .2, OLD);
      if (!(c && e.gable) && i) B(T, e, .45 + i * e.bw, up + wh - HALF, .04, Math.max(.2, e.bw - 2 * (PAIR + HALF + .15)), .12, .08, PALE);
    }
    if (!e.blind) pairs(B, T, e, up, wh, i => e.gable && i === e.n >> 1);
    if (e.gable) continue;
    // eaves of the two long sides
    B(T, e, e.L / 2, y1 - .32, .16, e.L + .1, .26, .32, PALE); B(T, e, e.L / 2, y1 - .1, .26, e.L + .1, .2, .52, PALE);
    for (const x of [.7, e.L - .7]) B(Mt, e, x, y1 / 2, .1, .1, y1 - .3, .1, [.42, .43, .42]);
  }
  for (const e of [f, g2]) {
    if (!e) continue; const m = e.L / 2, o = F.p.length / 3;
    // the wall of the gable, the same plaster as below it
    for (const [x, y] of [[0, y1], [e.L, y1], [m, y2], [m, y2]]) { F.p.push(...at(e, x, y, 0)); F.n.push(e.N[0], 0, e.N[1]); F.u.push(x, y); F.c.push(...col); F.F.push(x, y - b.m, e.L, y2 - b.m); F.K.push(k, -lv, sd, fh); F.D.push(-9, -9, -9, -9); } F.i.push(o, o + 1, o + 2);
    for (const g of [-1, 1]) {
      const x0 = m + g * (m + .5), y0 = y1 - .5 * s; rake(T, e, x0, y0 + .12, m, y2 + .12, .34, 0, .5, PALE); rake(T, e, x0, y0 - .22, m, y2 - .22, .26, 0, .3, PALE); rake(T, e, x0, y0 - .72, m, y2 - .72, .12, 0, .12, OLD);
      if (e === f) for (let q = .9; q < m - .3; q += .62) { const x = m + g * (m - q); B(T, e, x, y1 + q * s - .58, .1, .26, .2, .2, PALE); }
      B(T, e, m + g * (m - .35), y1 - .55, .2, 1.1, .3, .4, PALE);
    }
  }
  // two slopes of old iron
  const A = y1 - .55 * s + .13, e = f, depth = E.find(q => !q.gable)?.L || 22, z1 = .55, z0 = -depth - .55;
  for (const g of [-1, 1]) { const x0 = hw + g * (hw + .55), p = [at(e, x0, A, z1), at(e, hw, y2 + .13, z1), at(e, hw, y2 + .13, z0), at(e, x0, A, z0)]; roof.tri(p[0], p[1], p[2], rc); roof.tri(p[0], p[2], p[3], rc); }
  B(Mt, e, hw, y2 + .16, (z0 + z1) / 2, .3, .1, z1 - z0, IRON);
  B(T, e, hw + 2.2, y2 + .1, -7, .7, 1.8, .7, [.3, .2, .15]);
  // the big window of the middle in its raised frame, pointed at the head
  const top = up + wh + .55; for (const g of [-1, 1]) { B(T, e, hw + g * 1.5, (up + top) / 2 - .2, .05, .52, top - up + .4, .1, OLD); B(T, e, hw + g * 1.82, (up + top) / 2 - .2, .08, .13, top - up + .4, .16, PALE); rake(T, e, hw + g * 1.95, top + .12, hw, top + .72, .15, 0, .17, PALE); rake(T, e, hw + g * 1.76, top + .02, hw, top + .56, .42, 0, .1, OLD);
    for (let q = up + .1; q < top - .1; q += .46) { B(T, e, hw + g * 1.5, q, .11, .3, .1, .05, PALE); B(T, e, hw + g * 1.5, q + .22, .11, .12, .22, .05, PALE); } }
  hood(T, e, hw, up + wh - .85, .87, .12, .13, PALE, 12); B(T, e, hw, up - .1, .12, 3.9, .16, .24, PALE);
  // an open book in the gable
  const yb = y1 + (y2 - y1) * .5; for (const g of [-1, 1]) { face(T, e, ...(g < 0 ? [[hw - .62, yb + .16, .22], [hw, yb, .08], [hw, yb + .66, .08], [hw - .62, yb + .82, .22]] : [[hw, yb, .08], [hw + .62, yb + .16, .22], [hw + .62, yb + .82, .22], [hw, yb + .66, .08]]), [-g * .2, 0, 1], PALE); B(T, e, hw + g * .82, yb - .04, .05, .9, .1, .1, PALE); }
  entrance(e, hw, { T, Mt, GL, roof, rc, B });
}

/** landing at the door with a flight of steps on either side, a parapet with panels, a gabled canopy on two posts */
export const STEPS = { w: 2.7, d: 2.3, run: 3, top: 1.62, n: 9 };
function entrance(e, m, { T, Mt, GL, roof, rc, B }) {
  const { w, d, run, top, n } = STEPS, r = top / n;
  B(T, e, m, top / 2, d / 2, 2 * w, top, d, GRANITE); B(T, e, m, top - .03, d / 2 - .02, 2 * w - .1, .1, d - .1, [.36, .345, .32]);
  for (const g of [-1, 1]) {
    for (let k = 1; k < n; k++) B(T, e, m + g * (w + (k - .5) * run / (n - 1)), (top - k * r) / 2, d / 2, run / (n - 1), top - k * r, d - .3, k & 1 ? [.34, .33, .305] : [.37, .355, .33]);
    // the sloping parapet: granite below, the white rail with its panels above
    const a = g < 0 ? [m - w - run, .18, m - w, top] : [m + w, top, m + w + run, .18], z = d;
    const strip = (lo, hi, z, col) => face(T, e, [a[0], Math.max(0, a[1] + lo), z], [a[2], Math.max(0, a[3] + lo), z], [a[2], a[3] + hi, z], [a[0], a[1] + hi, z], [0, 0, 1], col), back = (lo, hi, z, col) => face(T, e, [a[2], a[3] + lo, z], [a[0], a[1] + lo, z], [a[0], a[1] + hi, z], [a[2], a[3] + hi, z], [0, 0, -1], col);
    if (g < 0) stone(T, e, m - w, m + w, d + .012, top);
    stone(T, e, a[0], a[2], z - .008, a[1] + .05, a[3] + .05);
    strip(-2, .1, z - .02, GRANITE); strip(.05, .95, z, OLD); back(-.2, .95, z - .2, OLD);
    face(T, e, [a[0], a[1] + .95, z + .05], [a[2], a[3] + .95, z + .05], [a[2], a[3] + .95, z - .25], [a[0], a[1] + .95, z - .25], [0, 1, 0], PALE); strip(.83, .95, z + .05, PALE);
    for (let q = .18; q < 1; q += .31) { const x = a[0] + (a[2] - a[0]) * q, y = a[1] + (a[3] - a[1]) * q; const u = .24, v = (a[3] - a[1]) / (a[2] - a[0]) * u; face(T, e, [x - u, y + .27 - v, z + .015], [x + u, y + .27 + v, z + .015], [x + u, y + .69 + v, z + .015], [x - u, y + .69 - v, z + .015], [0, 0, 1], PALE); }
    for (const [x, y] of [[m + g * w, top], [m + g * (w + run), .16]]) { B(T, e, x, y / 2 + .56, z - .1, .42, y + 1.12, .42, OLD); B(T, e, x, y + 1.15, z - .1, .52, .1, .52, PALE); }
    B(Mt, e, m + g * (w - .12), (top + 5.05) / 2 + .5, z - .1, .09, 5.05 - top - 1, .09, FRAME);
  }
  B(T, e, m, top + .45, d - .1, 2 * w - .4, .9, .16, OLD); B(T, e, m, top + .95, d - .1, 2 * w - .4, .1, .28, PALE); for (let q = -2; q < 3; q++) B(T, e, m + q * .98, top + .46, d - .01, .5, .44, .05, PALE);
  // door: two leaves of dark wood in a light frame
  B(T, e, m, top + 1.2, .05, 2.05, 2.4, .1, FRAME); for (const g of [-1, 1]) { B(T, e, m + g * .43, top + 1.08, .1, .82, 2.12, .06, WOOD); for (const y of [.55, 1.55]) B(T, e, m + g * .43, top + y, .14, .52, .72, .03, [.135, .085, .058]); B(Mt, e, m + g * .1, top + 1.05, .17, .04, .34, .05, [.45, .42, .35]); }
  // canopy: planks in the gable, dark iron on top
  const y = 5.05, h = 1.15, W = w + .55, D = d + .35; B(T, e, m, y + .04, D / 2, 2 * W - .3, .1, D, [.15, .108, .08]);
  face(T, e, [m - W + .15, y + .06, D], [m + W - .15, y + .06, D], [m, y + h - .05, D], [m, y + h - .05, D], [0, 0, 1], [.16, .118, .09]);
  for (let q = 0; q < 5; q++) { const v = .16 + q * .17, u = (W - .15) * (1 - v / h) * 2 - .1; if (u > .2) B(T, e, m, y + v, D + .01, u, .018, .02, [.09, .066, .05]); }
  for (const g of [-1, 1]) { const p = [at(e, m + g * (W + .1), y, D + .12), at(e, m, y + h, D + .12), at(e, m, y + h, 0), at(e, m + g * (W + .1), y, 0)]; roof.tri(p[0], p[1], p[2], rc); roof.tri(p[0], p[2], p[3], rc); rake(T, e, m + g * (W + .1), y + .02, m, y + h + .02, .14, D, D + .13, IRON); }
}

export const trim = (b, o) => (b.deco === 'gable' ? gable : wing)(b, o);
