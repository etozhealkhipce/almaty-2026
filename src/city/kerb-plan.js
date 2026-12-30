// Part of paths.js. T.lines has real pedestrian ways as well as yard drives, both clipped at the tile boundary.
import seams, { ends, drives as over } from './kerb-seams.js';
import { joinAt } from './deck-joins.js';
import { crossing, neighbours, settle, finish, meet, nearCuts, lowered, rectangle } from './crossings.js';
import { N, RES, fill } from './sim.js';

// A service drive interrupts a mapped walk. Do not treat every end of every car park as a crossing.
function drives(lines, add) {
  const walks = [];
  for (const { cls, P, w } of lines) if (cls >= 6 && cls <= 8) for (let k = 0; k + 3 < P.length; k += 2) {
    const x = P[k], z = P[k + 1], a = P[k + 2], b = P[k + 3];
    walks.push({ x, z, dx: a - x, dz: b - z, w, x0: Math.min(x, a), x1: Math.max(x, a), z0: Math.min(z, b), z1: Math.max(z, b) });
  }
  if (!walks.length) return;
  for (const { cls, P, w, flags } of lines) if (cls === 5 && !(flags & 4)) for (let i = 0; i + 3 < P.length; i += 2) {
    const x = P[i], z = P[i + 1], a = P[i + 2], b = P[i + 3], dx = a - x, dz = b - z;
    for (const p of walks) {
      if (p.x0 > Math.max(x, a) || p.x1 < Math.min(x, a) || p.z0 > Math.max(z, b) || p.z1 < Math.min(z, b)) continue;
      const s = dx * p.dz - dz * p.dx, u = p.x - x, v = p.z - z, t = (u * p.dz - v * p.dx) / s, h = (u * dz - v * dx) / s;
      if (!s || t < -1e-5 || t > 1.00001 || h < -1e-5 || h > 1.00001) continue;
      const l = Math.hypot(dx, dz), sin = Math.abs(s) / l / Math.hypot(p.dx, p.dz);
      if (sin > .65) add(x + dx * t, z + dz * t, dx / l, dz / l, w, Math.min(3, (p.w + w * Math.sqrt(1 - sin * sin)) / (2 * sin)));
    }
  }
}
export function kerbPlan(T, X, Z) {
  if (T.cuts !== undefined) return;
  const C = new Map(), Q = T.crossings = [];
  const add = (x, z, u, v, w, r = 0, guest = false) => {
    if (r && nearCuts(C, x, z)?.some(q => (x - q.x) ** 2 + (z - q.z) ** 2 < 1)) return;
    const main = !r && T.lines.some(l => l.cls <= 2 && l.w === w && l.P.some((a, i, P) => {
      if (i % 2 || i + 3 >= P.length) return false;
      const dx = P[i + 2] - a, dz = P[i + 3] - P[i + 1], t = Math.max(0, Math.min(1, ((x - a) * dx + (z - P[i + 1]) * dz) / (dx * dx + dz * dz)));
      return Math.abs(dx * u + dz * v) > .9 * Math.hypot(dx, dz) && Math.hypot(x - a - t * dx, z - P[i + 1] - t * dz) < 1;
    }));
    const q = crossing(C, x, z, u, v, w, r || 2.08, main, !r); q.guest = guest; Q.push(q); // a guest is drawn by the tile it belongs to
  };
  for (const [x, z, a, w] of T.zebras) add(x, z, Math.cos(a), Math.sin(a), w);
  neighbours(add, seams[X / 512 * 256 + Z / 512], X, Z);
  for (const q of Q) {
    const rows = joinAt(q.x + X, q.z + Z);
    if (rows) { q.join = rows; T.joins = true; }
  }
  drives(T.lines, add);
  const far = over[X / 512 * 256 + Z / 512] || []; // those of the tiles beside this one that reach over the border
  for (let i = 0; i < far.length; i += 5) add(far[i] * .05 - X, far[i + 1] * .05 - Z, Math.cos(far[i + 2] * Math.PI / 512), Math.sin(far[i + 2] * Math.PI / 512), far[i + 3] / 10, far[i + 4] / 100, true);
  for (const c of T.court?.covers || []) if (c.ramp) add(c.x, c.z, c.ux, c.uz, .25, c.r);
  T.cuts = Q.length ? C : null; if (!Q.length) return;
  let e = 0;
  for (const l of T.surfaces) if (l.code === 1) for (const p of l.polys) for (const r of p) for (let i = 0; i < r.length; i += 2, e++) {
    if (!T.noKerb.has(e)) meet(C, r[i], r[i + 1], r[(i + 2) % r.length], r[(i + 3) % r.length]);
  }
  settle(Q, ends, X, Z); finish(Q);
  const free = ([x, z]) => lowered(nearCuts(C, x, z), x, z, .14) >= .14;
  // Relief uses the original ordinal as the seed of the roots of a tree.
  const keys = [];
  T.trees = T.trees.filter((p, i) => { if (!free(p)) return false; keys.push(i); return true; });
  if (keys.at(-1) >= keys.length) T.treeKeys = new Uint32Array(keys);
  T.lamps = T.lamps.filter(free);
}
export function paveCuts(T, a) {
  // The lowered pavement takes its height over lawn too, but the lawn is still drawn there: the tactile strips keep off it.
  const turf = T.turf = new Set();
  for (const q of T.crossings) if (q.main && !q.guest) {
    const l = Math.max(q.r + 1, q.hi + 2.4, 2.4 - q.lo) + 3, m = v => Math.max(0, Math.min(N, Math.round(v / RES)));
    for (let j = m(q.z - l); j < m(q.z + l); j++) for (let i = m(q.x - l); i < m(q.x + l); i++) { const c = a[j * N + i]; if (c === 0 || c > 9) turf.add(j * N + i); }
  }
  for (const q of T.crossings) {
    if (q.zebra) fill(a, N, RES, [rectangle(q, q.r, -q.l, q.l)], 2, 3);
    const p = [rectangle(q, q.r + 1, q.lo - 2.4, q.hi + 2.4)];
    for (const c of [0, 10, 11, 12]) fill(a, N, RES, p, 2, c);
  }
}
