// The ground as it is DRAWN: road 0, kerb stone .165, paving .14, lawn .13, bottom of a ditch -.42 …, in metres over the terrain. No three, runs in node.
// The raster behind at(x,z) has cells of half a metre, and next to a kerb it gives the wrong side at every sixth spot: a wheel that goes by it stands 14 cm
// in the kerb or over the road. So the wheels ask the very triangles that src/ground.js (centre) and src/city/ground.js (tiles) draw.
//   const layers = createLayers({W, at, q, load})      load(i, j) → Promise of packed layers of a tile (worker in the page, files in node)
//   layers.centre = packCentre(W)                      the hand-made centre; a second of work, so the page has it done by the worker
//   layers.focus(x, z)                                 now and then: fetches the tiles around, forgets the far ones
//   layers.lay(x, z)                                   height over the terrain
import { level } from '../solids.js';
import { apron } from '../city/deck-joins.js';
import { deckForks, freeAt, spans } from '../city/deck-forks.js';
import { crossingHeight, zebraCut } from '../city/crossings.js';
const C = 4;                                                          // cell of the index, metres
/** what src/city/ground.js lays over the terrain, by surface code */
export const OVER = { 0: .13, 1: 0, 2: .14, 3: -.42, 5: -.75, 6: .02, 7: .13, 8: .13, 10: .13, 11: .13, 12: .13 };
const STRIP = .02;                                                    // a bridge deck lies this much over its own height

/** triangles [ax,az,bx,bz,cx,cz] with a height each, sorted into cells of a rectangle that begins at x0, z0 */
export class Pack {
  constructor() { this.t = []; this.y = []; }
  tri(ax, az, bx, bz, cx, cz, y) { if (Math.abs((bx - ax) * (cz - az) - (cx - ax) * (bz - az)) < 1e-5) return; this.t.push(ax, az, bx, bz, cx, cz); this.y.push(y); }
  /** the stone along an edge: w wide, on the side (dz, -dx) of it, or on the other one */
  lip(ax, az, bx, bz, y, w, flip) { const L = Math.hypot(bx - ax, bz - az); if (L < .01) return; const s = (flip ? -w : w) / L, ox = (bz - az) * s, oz = -(bx - ax) * s; this.tri(ax, az, bx, bz, bx + ox, bz + oz, y); this.tri(ax, az, bx + ox, bz + oz, ax + ox, az + oz, y); }
  done(x0, z0, w, h) {
    const t = new Float32Array(this.t), y = new Float32Array(this.y), n = y.length, W = Math.ceil(w / C), H = Math.ceil(h / C), cnt = new Uint32Array(W * H + 1), each = f => {
      for (let k = 0; k < n; k++) { const o = k * 6, ax = t[o] - x0, az = t[o + 1] - z0, bx = t[o + 2] - x0, bz = t[o + 3] - z0, cx = t[o + 4] - x0, cz = t[o + 5] - z0, sg = (bx - ax) * (cz - az) - (cx - ax) * (bz - az) > 0 ? 1 : -1, m = .01;
        const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) - m) / C)), i1 = Math.min(W - 1, Math.floor((Math.max(ax, bx, cx) + m) / C)), j0 = Math.max(0, Math.floor((Math.min(az, bz, cz) - m) / C)), j1 = Math.min(H - 1, Math.floor((Math.max(az, bz, cz) + m) / C));
        if (i0 === i1 || j0 === j1) { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * W + i, k); continue; }
        // all four corners of a cell beyond one side: the long thin ones cross many cells they never touch
        const beyond = (px, pz, qx, qz, i, j) => { const nx = (pz - qz) * sg, nz = (qx - px) * sg; return ((nx > 0 ? (i + 1) * C : i * C) - px) * nx + ((nz > 0 ? (j + 1) * C : j * C) - pz) * nz < -m * (Math.abs(nx) + Math.abs(nz)); };
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (!beyond(ax, az, bx, bz, i, j) && !beyond(bx, bz, cx, cz, i, j) && !beyond(cx, cz, ax, az, i, j)) f(j * W + i, k); } };
    each(c => { cnt[c + 1]++; }); for (let i = 0; i < W * H; i++) cnt[i + 1] += cnt[i]; const at = cnt.slice(), idx = new Uint32Array(cnt[W * H]); each((c, k) => { idx[at[c]++] = k; });
    return { x0, z0, W, H, t, y, cells: cnt, idx };
  }
}
/** the highest layer at (x, z) of a pack, or NaN. x, z in the coordinates of the pack */
export function look(p, x, z) {
  const i = Math.floor((x - p.x0) / C), j = Math.floor((z - p.z0) / C); if (i < 0 || j < 0 || i >= p.W || j >= p.H) return NaN;
  const t = p.t, c = j * p.W + i, E = 2e-3; let best = NaN;
  for (let k = p.cells[c], e = p.cells[c + 1]; k < e; k++) {
    const n = p.idx[k], y = p.y[n]; if (y <= best) continue; const o = n * 6, ax = t[o] - x, az = t[o + 1] - z, bx = t[o + 2] - x, bz = t[o + 3] - z, cx = t[o + 4] - x, cz = t[o + 5] - z;
    const a = ax * bz - bx * az, b = bx * cz - cx * bz, d = cx * az - ax * cz;   // twice the areas seen from the point: one sign when it lies inside
    if (a >= -E && b >= -E && d >= -E || a <= E && b <= E && d <= E) best = y;
  }
  return best;
}

const area = r => { let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1]; return a / 2; };
/** a decoded tile (tools/city/decode.mjs) as src/city/ground.js draws it; earcut is handed in so that the page need not carry it */
export function packTile(T, earcut, size = 512) {
  const P = new Pack(), edge = (a, b) => a <= .011 && b <= .011 || a >= size - .011 && b >= size - .011; let k = 0;
  for (const l of T.surfaces) { const y = OVER[l.code]; if (y === undefined) continue; for (const p of l.polys) {
    const v = [], h = []; p.forEach((r, i) => { if (i) h.push(v.length / 2); for (const q of r) v.push(q); }); const t = earcut(v, h); for (let i = 0; i < t.length; i += 3) P.tri(v[t[i] * 2], v[t[i] * 2 + 1], v[t[i + 1] * 2], v[t[i + 1] * 2 + 1], v[t[i + 2] * 2], v[t[i + 2] * 2 + 1], y);
    // kerb stones and the lips of the ditches, on the far side of the edge
    p.forEach((r, ri) => { const n = r.length, flip = (area(r) > 0) === ri > 0; for (let i = 0; i < n; i += 2) { const e = l.code === 1 ? k++ : 0, j = (i + 2) % n; if (l.code !== 1 && l.code !== 3 && l.code !== 5 || edge(r[i], r[j]) || edge(r[i + 1], r[j + 1]) || l.code === 1 && T.noKerb.has(e)) continue; P.lip(r[i], r[i + 1], r[j], r[j + 1], l.code === 1 ? .165 : l.code === 3 ? .17 : .2, l.code === 1 ? .17 : l.code === 3 ? .13 : .35, flip); } });
  } }
  for (const r of T.rails || []) if (r.kind < 2) for (let i = 0; i + 3 < r.P.length; i += 2) { const ax = r.P[i], az = r.P[i + 1], bx = r.P[i + 2], bz = r.P[i + 3], L = Math.hypot(bx - ax, bz - az); if (L < .1) continue; const nx = -(bz - az) / L, nz = (bx - ax) / L; for (const s of [-.795, .725]) P.lip(ax + nx * s, az + nz * s, bx + nx * s, bz + nz * s, .25, .07, true); }
  const D = P.done(0, 0, size, size); D.deck = packDecks(T, size); return D;
}
/** the decks of a tile, as drawn: mitred quads between the edges of the street, heights in the world; `stone`: the strip of 30 cm along the edge */
function packDecks(T, size) {
  if (!T.strips?.length) return null; const P = new Pack(), v = [], stone = [];
  const tri = (a, b, c, s) => { const n = P.y.length; P.tri(a[0], a[2], b[0], b[2], c[0], c[2], n); if (P.y.length > n) { v.push(a[1], b[1], c[1]); stone.push(s); } }, quad = (a, b, c, d, s) => { tri(a, b, c, s); tri(a, c, d, s * 2); };
  const forks = deckForks(T.strips), on = (u, w, t) => t === 0 ? u : t === 1 ? w : u.map((c, i) => c + (w[i] - c) * t);
  for (const [si, s] of T.strips.entries()) {
    const p = s.P, n = p.length / 3, h = s.w / 2, A = [], B = [];
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); let ux = p[b * 3] - p[a * 3], uz = p[b * 3 + 1] - p[a * 3 + 1]; const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l; const x = p[i * 3], z = p[i * 3 + 1], y = p[i * 3 + 2] + STRIP, q = (s.T?.[i] || 0) * h; A.push([x - uz * h, y + q, z + ux * h]); B.push([x + uz * h, y - q, z - ux * h]); }
    for (let i = 0; i + 1 < n; i++) { const a = A[i], b = A[i + 1], c = B[i + 1], d = B[i], L = Math.hypot(b[0] - a[0], b[2] - a[2]); if (L < .02) continue; quad(a, b, c, d, 0); if (s.kind > 1 || s.open) continue; const tx = (b[0] - a[0]) / L, tz = (b[2] - a[2]) / L; 
      for (const [p, r, g, side] of [[a, b, .3, 0], [d, c, -.3, 1]]) for (const [t0, t1, open] of spans(forks[si][i]?.[side])) if (!open) { const u = on(p, r, t0), w = on(p, r, t1); quad(u, w, [w[0] - tz * g, w[1], w[2] + tx * g], [u[0] - tz * g, u[1], u[2] + tx * g], 1); } }
    // a strip that ends at the border of the tile goes on a little under its neighbour: a bend right at the border leaves a wedge open at the edge of the road, where a wheel falls through
    if (s.kind < 2 && n > 1) {
      const border = (a, b) => a[0] < .02 || a[0] > size - .02 || a[2] < .02 || a[2] > size - .02, ext = 2.5;
      const tip = (a, b) => { const dx = a[0] - b[0], dz = a[2] - b[2], l = Math.hypot(dx, dz) || 1; return [a[0] + dx / l * ext, a[1], a[2] + dz / l * ext]; };
      if (border(A[0], B[0])) { const a = A[0], b = B[0], ea = tip(a, A[1]), eb = tip(b, B[1]); quad(ea, a, b, eb, 0); }
      if (border(A.at(-1), B.at(-1))) { const a = A.at(-1), b = B.at(-1), ea = tip(a, A.at(-2)), eb = tip(b, B.at(-2)); quad(a, ea, eb, b, 0); }
    }
  }
  return { ...P.done(0, 0, size, size), v: new Float32Array(v), stone: new Uint8Array(stone) };
}
// At a zebra the inner edge meets the deck, the outer edge meets the street.
function stoneTop(h, g, cuts, x, z, across) {
  const cut = h - g < -.25 ? 0 : zebraCut(cuts, x, z);
  return h + .17 * (1 - cut) + (g + STRIP - h) * cut * Math.max(0, Math.min(1, across));
}
/** the highest deck at (x, z) that is not over ref; g: the terrain there. A stone is 17 cm high along low decks and a wall along the others (src/city/ground.js) */
function lookDeck(d, x, z, ref, g, cuts) {
  const i = Math.floor(x / C), j = Math.floor(z / C); if (i < 0 || j < 0 || i >= d.W || j >= d.H) return NaN; const c = j * d.W + i, t = d.t; let best = NaN;
  for (let k = d.cells[c], e = d.cells[c + 1]; k < e; k++) {
    const n = d.idx[k], o = n * 6, ax = t[o] - x, az = t[o + 1] - z, bx = t[o + 2] - x, bz = t[o + 3] - z, cx = t[o + 4] - x, cz = t[o + 5] - z, u = bx * cz - cx * bz, w = cx * az - ax * cz, q = ax * bz - bx * az, s = u + w + q, E = -2e-3 / Math.abs(s);
    if (u / s < E || w / s < E || q / s < E) continue; let h = (u * d.v[n * 3] + w * d.v[n * 3 + 1] + q * d.v[n * 3 + 2]) / s;
    if (d.stone[n]) {
      if (h - g >= .25) continue;
      // Outer vertices: C in ABC, both C and D in ACD.
      h = stoneTop(h, g, cuts, x, z, (d.stone[n] === 1 ? q : w + q) / s);
    }
    if (h <= ref && !(h <= best)) best = h;
  }
  return best;
}
/** the hand-made centre: W.road, W.pave, W.grass, W.aryk and the two kinds of edges, as src/ground.js draws them */
export function packCentre(W) {
  const P = new Pack(); for (const [m, y] of [[W.road, 0], [W.pave, .14], [W.grass, .13], [W.aryk, -.42]]) if (m) for (let i = 0; i < m.i.length; i += 3) { const a = m.i[i] * 2, b = m.i[i + 1] * 2, c = m.i[i + 2] * 2; P.tri(m.v[a], m.v[a + 1], m.v[b], m.v[b + 1], m.v[c], m.v[c + 1], y); }
  for (const [L, y, w] of [[W.roadEdge, .165, .17], [W.arykEdge, .17, -.13]]) for (const r of L || []) for (let i = 0; i + 3 < r.length; i += 2) P.lip(r[i], r[i + 1], r[i + 2], r[i + 3], y, w, false);
  const B = W.centre || W.bounds; return P.done(B.x0 - 1, B.z0 - 1, B.x1 - B.x0 + 2, B.z1 - B.z0 + 2);
}

/** ground(x,z): the bare terrain, without decks (hg.y of the city) */
export function createLayers({ W = null, at = () => 1, q = null, load = null, centre = null, ground = null, relief = null, kerb = null, own = null } = {}) {
  const tiles = new Map(), S = 512; let last = null, lk = NaN;
  // slabs over ditches and potholes of a tile by cells of 4 m, in their old order: a street has a hundred of each, a wheel meets one or two. Built when somebody first asks there
  const small = new WeakMap(), NONE = [], place = (M, x, z, r, o) => { for (let i = Math.floor((x - r) / C); i <= Math.floor((x + r) / C); i++) for (let j = Math.floor((z - r) / C); j <= Math.floor((z + r) / C); j++) { const k = i * 4096 + j, l = M.get(k); l ? l.push(o) : M.set(k, [o]); } };
  let st = null, si = null, sk = NaN, sc = NONE, sh = NONE;
  /** sc, sh: the slabs and the holes that may lie at (a, b) of tile t */
  function near(t, a, b) {
    if (t !== st) { st = t; sk = NaN; si = small.get(t); if (!si || si.a !== t.covers || si.b !== t.holes) { si = { a: t.covers, b: t.holes, c: new Map(), h: new Map() }; for (const c of t.covers || []) place(si.c, c.x, c.z, Math.hypot(c.r, Math.max(Math.abs(c.lo), Math.abs(c.hi))) + .01, c); for (const h of t.holes || []) place(si.h, h[0], h[1], h[2] + .01, h); small.set(t, si); } }
    const k = Math.floor(a / C) * 4096 + Math.floor(b / C); if (k !== sk) { sk = k; sc = si.c.get(k) || NONE; sh = si.h.get(k) || NONE; }
  }
  const get = (x, z) => { const i = Math.floor(x / S), j = Math.floor(z / S), k = i * 4096 + j; if (k !== lk) { lk = k; last = tiles.get(k) || null; } return last; };
  /** m metres over the terrain. A tile that is not here yet: the raster, as before */
  function lay(x, z) {
    if (q && !q.inCentre(x, z)) {
      const p = get(x, z)?.p; let y = p ? look(p, x - Math.floor(x / S) * S, z - Math.floor(z / S) * S) : NaN; const hole = y !== y; if (hole) y = level(at(x, z)); const t = q.get(x, z); if (relief && y > .1 && y < .15) y += relief(x, z); /* the bumps of the lawns, src/relief.js; 0 on all that is no lawn */ if (kerb && y > .16 && y < .175) y += kerb(x, z); /* a sunken kerb stone, src/kerb.js */
      if (y === .25 && t?.cuts) y -= .23 * zebraCut(t.cuts, x - t.X, z - t.Z); // rail head
      if (t && (t.covers || t.holes)) near(t, x - t.X, z - t.Z); else sc = sh = NONE;
      for (const c of sc) { if (c.y <= y) continue; const dx = x - t.X - c.x, dz = z - t.Z - c.z, u = dx * c.ux + dz * c.uz, v = dz * c.ux - dx * c.uz; if (u < c.r && u > -c.r && v > c.lo && v < c.hi) y = c.from === undefined ? c.y : Math.max(y, c.y + (c.from - c.y) * (v - c.lo) / (c.hi - c.lo)); } /* slabs over the ditches */
      if (y === 0) for (const h of sh) { const dx = x - t.X - h[0], dz = z - t.Z - h[1]; if (dx * dx + dz * dz > h[2] * h[2]) continue; const c = Math.cos(h[4]), s = Math.sin(h[4]), a = (dx * c + dz * s) / h[2], b = (dz * c - dx * s) / h[3], r = a * a + b * b; if (r < 1) y = -h[5] * Math.sqrt(1 - r); } /* potholes */
      if (t?.cuts) y = crossingHeight(t.cuts, x - t.X, z - t.Z, y);
      const join = t?.joins ? apron(t.cuts, x - t.X, z - t.Z) : 0;
      if (join) y = Math.max(y, join);
      return t?.floors ? deck(t, x, z, y, hole, p, join) : y;
    }
    const h = own ? own(x, z) : NaN, y = centre ? look(centre, x, z) : NaN;
    const top = h === h ? kerb ? h + kerb(x, z) : h : y !== y ? level(at(x, z)) : relief && y > .1 && y < .15 ? y + relief(x, z) : kerb && y > .16 && y < .175 ? y + kerb(x, z) : y;
    return crossingHeight(W?.cuts, x, z, top);
  }
  /** streets off the ground: where two decks or a deck and a kerb lie over each other, the highest one counts that he can stand on; low decks have a stone of 17 cm along the edge */
  function deck(t, x, z, y, hole, p, join) {
    const l = t.floors.get(Math.floor((x - t.X) / 16) * 4096 + Math.floor((z - t.Z) / 16)), g = ground ? ground(x, z) : q.floor(x, z, -1e6).y; if (!l) return y; const base = q.gy(x, z), ref = Math.max(base, q.focus.y ?? base) + .38; /* query.js makes a wall of what is higher than .35 */ let best = base === g || !hole && g + y <= ref + .17 ? g + y : -1e9; /* the ground is drawn under every deck, and here and there through it */
    if (p) { if (p.deck) { const h = lookDeck(p.deck, x - t.X, z - t.Z, ref, g, t.cuts); if (h > best) best = h; } }
    else for (const e of l) { const dx = x - t.X - e.ax, dz = z - t.Z - e.az, a = dx * e.ux + dz * e.uz, side = dz * e.ux - dx * e.uz, b = Math.abs(side); if (a < -.05 || a > e.L + .05 || b > e.h + .3) continue; const yy = e.ay + (e.by - e.ay) * Math.max(0, Math.min(1, a / e.L)); let h = yy + STRIP; if (b > e.h) { if (e.kind > 1 || yy - g > .25 || freeAt(e, a, side)) continue; h = stoneTop(h, g, t.cuts, x - t.X, z - t.Z, (b - e.h) / .3); } if (h <= ref && h > best) best = h; }
    if (join) best = Math.max(best, g + join);
    return best < -1e8 ? STRIP : best - base;
  }
  function focus(x, z, r = 170) {
    if (!q || !load) return null; const wait = [];
    for (let i = Math.floor((x - r) / S); i <= Math.floor((x + r) / S); i++) for (let j = Math.floor((z - r) / S); j <= Math.floor((z + r) / S); j++) {
      const k = i * 4096 + j, o = tiles.get(k); if (o) { if (o.job) wait.push(o.job); continue; }
      const n = { i, j, p: null, job: null, again: 0 }; tiles.set(k, n); lk = NaN; n.job = load(i, j).then(p => { n.p = p; }, () => { if (tiles.get(k) === n) setTimeout(() => tiles.delete(k), 4000); }).finally(() => { n.job = null; lk = NaN; }); wait.push(n.job);
    }
    if (tiles.size > 9) for (const [k, o] of tiles) if (Math.hypot((o.i + .5) * S - x, (o.j + .5) * S - z) > 1100) { tiles.delete(k); lk = NaN; }
    return wait.length ? Promise.all(wait) : null;
  }
  return { lay, focus, tiles, get centre() { return centre; }, set centre(p) { centre = p; }, exact: (x, z) => q && !q.inCentre(x, z) ? !!get(x, z)?.p : !!centre };
}
