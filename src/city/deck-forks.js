// Where raised ways meet, the edge of one runs across the deck of another. There it has no parapet and is no wall.
// One answer for the picture (ground.js), the wheels (jolt/layers.js) and the collisions (query.js). No three, runs in node.
const NEAR = .35;                                                     // metres of height: more than that is another floor, query.js stops him there too

/** the two edges of a strip, mitred as they are drawn: [left (b > 0), right], points [x, y, z] */
export function rims(s, up = 0) {
  const P = s.P, n = P.length / 3, h = s.w / 2, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, l = Math.hypot(P[b] - P[a], P[b + 1] - P[a + 1]) || 1;
    const ux = (P[b] - P[a]) / l, uz = (P[b + 1] - P[a + 1]) / l, x = P[i * 3], z = P[i * 3 + 1], y = P[i * 3 + 2] + up, q = (s.T?.[i] || 0) * h;
    A.push([x - uz * h, y + q, z + ux * h]); B.push([x + uz * h, y - q, z - ux * h]);
  }
  return [A, B];
}

/** the part of p→q (fractions) that lies on the segment f at nearly its height, or null */
function overlap(p, q, f) {
  const along = r => (r[0] - f.ax) * f.ux + (r[2] - f.az) * f.uz, across = r => (r[2] - f.az) * f.ux - (r[0] - f.ax) * f.uz;
  const a = along(p), b = across(p), da = along(q) - a, db = across(q) - b, slope = (f.by - f.ay) / f.L, tilt = (f.ta + f.tb) / 2;
  const e = p[1] - f.ay - a * slope - b * tilt, de = q[1] - p[1] - da * slope - db * tilt;
  let lo = 0, hi = 1;
  const cut = (v, dv, from, to) => {                                  // keep from <= v + dv t <= to
    if (Math.abs(dv) < 1e-9) { if (v < from || v > to) hi = -1; return; }
    const t = (from - v) / dv, u = (to - v) / dv;
    lo = Math.max(lo, Math.min(t, u)); hi = Math.min(hi, Math.max(t, u));
  };
  cut(a, da, 0, f.L); cut(b, db, -f.h, f.h); cut(e, de, -NEAR, NEAR);
  if (hi <= lo) return null;
  // two ways in one line only touch: their edges stay
  const m = b + db * (lo + hi) / 2;
  return Math.abs(m) < f.h - .02 ? [lo, hi] : null;
}

/** segments of the strips by cells of 16 m. e.free = [left, right]: open parts of the edges as fractions [[from, to], …], or null */
export function deckCells(strips) {
  const F = new Map(), all = [];
  strips.forEach((s, n) => {
    const P = s.P;
    for (let k = 0; k + 5 < P.length; k += 3) {
      const ax = P[k], az = P[k + 1], bx = P[k + 3], bz = P[k + 4], L = Math.hypot(bx - ax, bz - az); if (L < .01) continue;
      // ta, tb: cross slope, metres up per metre to the left of the way
      const e = { ax, az, ay: P[k + 2], by: P[k + 5], ta: s.T?.[k / 3] || 0, tb: s.T?.[k / 3 + 1] || 0, ux: (bx - ax) / L, uz: (bz - az) / L, L, h: s.w / 2, kind: s.kind, n, k: k / 3, free: null }, m = e.h + 1;
      all.push(e);
      for (let a = Math.floor((Math.min(ax, bx) - m) / 16); a <= (Math.max(ax, bx) + m) / 16; a++) for (let b = Math.floor((Math.min(az, bz) - m) / 16); b <= (Math.max(az, bz) + m) / 16; b++) {
        const c = a * 4096 + b, l = F.get(c); l ? l.push(e) : F.set(c, [e]);
      }
    }
  });
  const R = strips.map(s => s.kind < 2 && !s.open ? rims(s) : null);
  for (const e of all) {
    if (!R[e.n]) continue;
    // Flush pedestrian landing: both edges meet paving, not just the other strips.
    if (strips[e.n].landing === e.k) { e.free = [[[0, 1]], [[0, 1]]]; continue; }
    const near = new Set(), m = e.h;
    for (let a = Math.floor((Math.min(e.ax, e.ax + e.ux * e.L) - m) / 16); a <= (Math.max(e.ax, e.ax + e.ux * e.L) + m) / 16; a++) for (let b = Math.floor((Math.min(e.az, e.az + e.uz * e.L) - m) / 16); b <= (Math.max(e.az, e.az + e.uz * e.L) + m) / 16; b++)
      for (const f of F.get(a * 4096 + b) || []) if (f.n !== e.n && f.kind < 2) near.add(f);
    if (!near.size) continue;
    const free = R[e.n].map(r => {
      const p = r[e.k], q = r[e.k + 1], L = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1, out = [];
      for (const [a, b] of [...near].map(f => {
        const gap = overlap(p, q, f);
        // Leave the full 30 cm end cap and a little steering clearance off the paving.
        if (!gap || strips[f.n].landing !== f.k) return gap;
        return [Math.max(0, gap[0] - .4 / L), Math.min(1, gap[1] + .4 / L)];
      }).filter(Boolean).sort((a, b) => a[0] - b[0])) {
        const o = out.at(-1); if (o && (a - o[1]) * L < .3) o[1] = Math.max(o[1], b); else out.push([a, b]);
      }
      for (const o of out) { if (o[0] * L < .05) o[0] = 0; if ((1 - o[1]) * L < .05) o[1] = 1; }
      return out.filter(o => (o[1] - o[0]) * L > .03);
    });
    if (free[0].length || free[1].length) e.free = free;
  }
  return F;
}

/** [strip][segment] → free, for those who walk through the strips */
export function deckForks(strips) {
  const G = strips.map(() => []);
  for (const l of deckCells(strips).values()) for (const e of l) if (e.free) G[e.n][e.k] = e.free;
  return G;
}

/** an edge as spans [from, to, open] */
export function spans(free) {
  if (!free?.length) return [[0, 1, false]];
  const out = []; let t = 0;
  for (const [a, b] of free) { if (a > t) out.push([t, a, false]); out.push([a, b, true]); t = b; }
  if (t < 1) out.push([t, 1, false]);
  return out;
}

/** is the edge of segment e open at a metres along it, on the side of b */
export function freeAt(e, a, b) {
  if (!e.free) return false;
  const t = Math.max(0, Math.min(1, a / e.L)), m = .05 / e.L;           // the drawn edge is mitred, this one is square: a hand of play
  for (const o of e.free[b > 0 ? 0 : 1]) if (t >= o[0] - m && t <= o[1] + m) return true;
  return false;
}
