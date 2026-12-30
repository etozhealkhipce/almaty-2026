// A crossing in its own frame: s along the kerb, t across the road. Local to a tile (world coordinates in the centre).
// The same planes cut the meshes and limit the height in layers.js. No geometry or height tables in the bake.
const cell = (i, j) => i * 4096 + j, bin = x => Math.floor(x / 16);
export const nearCuts = (C, x, z) => C?.get(cell(bin(x), bin(z)));
export function beside(C, x, z, a, b) {
  if (!C) return;
  const i = bin(Math.min(x, a)), j = bin(Math.min(z, b)), m = bin(Math.max(x, a)), n = bin(Math.max(z, b));
  if (i === m && j === n) return C.get(cell(i, j));
  let out;
  for (let u = i; u <= m; u++) for (let v = j; v <= n; v++) {
    const l = C.get(cell(u, v)); if (l) for (const q of l) { out ??= []; if (!out.includes(q)) out.push(q); }
  }
  return out;
}
export function crossing(C, x, z, u, v, w, r, main, zebra) {
  const h = w / 2, l = h + (zebra ? 7 : 3), d = r + 1.6, a = Math.abs(u) * d + Math.abs(v) * l, b = Math.abs(v) * d + Math.abs(u) * l;
  const q = { x, z, u, v, h, r, l, main, zebra, lo: -h, hi: h, left: false, right: false };
  for (let i = bin(x - a); i <= bin(x + a); i++) for (let j = bin(z - b); j <= bin(z + b); j++) {
    const k = cell(i, j); let list = C.get(k); if (!list) C.set(k, list = []); list.push(q);
  }
  return q;
}
/** the pieces of kerb at a big crossing, for its strips; beside it and not in it, because the crossings of a tile go to the page */
export const kerbs = new WeakMap();
// Clip a kerb to the width of the markings. An angled junction may have a corner, or a gap at the centre line.
export function meet(C, x, z, a, b) {
  const list = beside(C, x, z, a, b); if (!list) return;
  for (const q of list) {
    const { u, v, r, h } = q, s = (x - q.x) * u + (z - q.z) * v, ds = (a - x) * u + (b - z) * v;
    if (Math.min(s, s + ds) > r + .5 || Math.max(s, s + ds) < -r - .5) continue;
    const t = (z - q.z) * u - (x - q.x) * v, dt = (b - z) * u - (a - x) * v;
    if (q.zebra && (q.main || q.guest) && Math.max(t, t + dt) > -h - 3.6 && Math.min(t, t + dt) < h + 3.6) { let e = kerbs.get(q); if (!e) kerbs.set(q, e = []); e.push([x, z, a, b]); }
    if (Math.min(s, s + ds) > r || Math.max(s, s + ds) < -r) continue;
    const p = ds ? (-r - s) / ds : 0, m = ds ? (r - s) / ds : 1;
    const A = t + dt * Math.max(0, Math.min(p, m)), B = t + dt * Math.min(1, Math.max(p, m));
    if (Math.max(A, B) < -h - 2.6 || Math.min(A, B) > h + 2.6) continue;
    const low = Math.max(-h - 2.6, Math.min(A, B)), high = Math.min(h + 2.6, Math.max(A, B));
    if (low < 0) { q.left = true; q.lo = Math.min(q.lo, low); }
    if (high > 0) { q.right = true; q.hi = Math.max(q.hi, high); }
  }
}
export const point = (q, s, t) => [q.x + q.u * s - q.v * t, q.z + q.v * s + q.u * t];
export const rectangle = (q, r, a, b) => [...point(q, -r, a), ...point(q, -r, b), ...point(q, r, b), ...point(q, r, a)];
export function neighbours(add, data, X, Z) {
  if (data) for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 2] * Math.PI / 512;
    add(data[i] * .05 - X, data[i + 1] * .05 - Z, Math.cos(a), Math.sin(a), data[i + 3] / 10, 0, true);
  }
}
// A tile knows the kerbs only up to its border. Across it both sides take the same ends from the table, or the paving breaks in a step there.
export const endKey = (q, X, Z) => Math.round((q.x + X) * 20) + '_' + Math.round((q.z + Z) * 20);
export function settle(Q, ends, X, Z) {
  for (const q of Q) {
    const e = ends[endKey(q, X, Z)]; if (!e) continue;
    q.lo = e[0] / 100; q.hi = e[1] / 100; if (e.length > 2) q.strips = [e[2], e[3]].map(s => s && s.map(v => v / 100));
  }
}
// A flat toe, a 1.2 m climb to the pavement and two wings. A second, shallower limit brings the lips of a ditch flush with its lid.
const plane = (q, a, b, d) => [a, b, d - q.x * a - q.z * b];
const box = (q, r, lo, hi, y, a, b) => [plane(q, q.u * a, q.v * a, y - a * r), plane(q, -q.u * a, -q.v * a, y - a * r), plane(q, -q.v * b, q.u * b, y - b * hi), plane(q, q.v * b, -q.u * b, y + b * lo), [0, 0, y]];
export function finish(Q) {
  for (const q of Q) {
    q.planes = [box(q, q.r, q.lo - 1, q.hi + 1, .02, .145, .11 / 1.2)];
    if (q.zebra) q.planes.push(box(q, q.r, -q.l, q.l, .148, .1, .1));
  }
}
export const heightOn = (p, x, z) => p[0] * x + p[1] * z + p[2];
export function under(C, R) {
  if (!C) return;
  let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  for (let k = 0; k < R.length; k += 2) { a = Math.min(a, R[k]); b = Math.min(b, R[k + 1]); c = Math.max(c, R[k]); d = Math.max(d, R[k + 1]); }
  return beside(C, a, b, c, d);
}
export function lowered(L, x, z, y) {
  if (!L) return y;
  for (const q of L) for (const P of q.planes) {
    if (y <= P[4][2]) continue;
    let h = P[4][2]; for (let i = 0; i < 4 && h < y; i++) h = Math.max(h, heightOn(P[i], x, z));
    y = Math.min(y, h);
  }
  return y;
}
// Recess rails and low bridge kerbs only at marked crossings. Fade back over a metre
// beyond the wings; yard drives and the long ditch covers are not level crossings.
export function zebraCut(C, x, z) {
  const L = nearCuts(C, x, z); let cut = 0;
  if (L) for (const q of L) if (q.zebra) {
    const a = x - q.x, b = z - q.z, s = Math.abs(a * q.u + b * q.v), t = b * q.u - a * q.v;
    cut = Math.max(cut, Math.min(1, q.r + 1 - s, t - q.lo + 2.6, q.hi + 2.6 - t));
  }
  return cut;
}
export function crossingHeight(C, x, z, y) {
  const L = nearCuts(C, x, z); if (!L || y === 0 || y > .191) return y;
  if (y < -.4 && y > -.45) for (const q of L) {
    const a = x - q.x, b = z - q.z;
    if (q.zebra && Math.abs(a * q.u + b * q.v) <= q.r && Math.abs(b * q.u - a * q.v) <= q.l) y = .148;
  }
  return lowered(L, x, z, y);
}
// ---- tactile strips: one straight strip across the way of the walker, behind the kerb of every big crossing.
// A strip is [s0, t0, s1, t1], the ends of its middle line in the frame of the crossing.
const HALF = .2, GAP = .17 + .2 + .02, REACH = 1.94; // half its width; stone, clear paving and a little spare from the road edge; half the length of the stripes
const away = (E, x, z) => {
  let b = 1e9;
  for (const [ax, az, dx, dz, l] of E) { const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l)); b = Math.min(b, (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2); }
  return Math.sqrt(b);
};
/** the strip on side g (-1, 1), or null. Along the kerb where that is straight, shorter where it bends away. paved(x, z): may a slab lie here */
export function strip(q, g, paved) {
  const E = [], K = [], n = 20, at = i => REACH * (2 * i / n - 1);
  for (const [x, z, a, b] of kerbs.get(q) || []) {
    const s = (x - q.x) * q.u + (z - q.z) * q.v, t = g * ((z - q.z) * q.u - (x - q.x) * q.v), c = (a - q.x) * q.u + (b - q.z) * q.v, d = g * ((b - q.z) * q.u - (a - q.x) * q.v);
    if (Math.max(t, d) > 0) E.push([s, t, c - s, d - t, (c - s) ** 2 + (d - t) ** 2 || 1]);
  }
  for (let i = 0; i <= n; i++) {
    let k = -1e9; const s = at(i);
    for (const [a, b, c, d] of E) { const f = (s - a) / c; if (f >= 0 && f <= 1) k = Math.max(k, b + d * f); }
    K.push(k);
  }
  const slopes = [0], fit = (i, m) => {
    let w = 0, S = 0, T = 0, U = 0, V = 0;
    for (; i <= m; i++) if (K[i] > 0) { const s = at(i); w++; S += s; T += K[i]; U += s * s; V += s * K[i]; }
    const D = w * U - S * S; if (w > 3 && D > 1e-6) slopes.push(Math.max(-.36, Math.min(.36, (w * V - S * T) / D)));
  };
  fit(0, n); fit(0, n >> 1); fit(n >> 1, n);
  let best = null, score = -1e9;
  for (const m of slopes) {
    const r = Math.sqrt(1 + m * m), lie = (i, c, e) => [at(i) - m / r * e, m * at(i) + c + e / r];
    let low = 1e9; for (let i = 0; i <= n; i++) if (K[i] > 0) low = Math.min(low, K[i] - m * at(i));
    if (low > 1e8) continue;
    const start = low + (GAP + HALF) * r;
    for (let c = start; c < start + 1.6; c += .08) {
      let from = -1, a = 0, b = -1;
      for (let i = 0; i <= n + 1; i++) {
        let ok = i <= n && K[i] > 0;
        for (const e of [-HALF, 0, HALF]) if (ok) {
          const [s, t] = lie(i, c, e), [x, z] = point(q, s, g * t);
          ok = t > K[i] && (!e || away(E, s, t) >= GAP - .01) && paved(x, z, g);
        }
        if (ok) { if (from < 0) from = i; } else { if (from >= 0 && i - 1 - from > b - a) { a = from; b = i - 1; } from = -1; }
      }
      const l = b > a ? (at(b) - at(a)) * r : 0, v = l - .8 * (c - start) - Math.abs(m);
      if (l >= 1 && v > score) { score = v; best = [at(a), g * (m * at(a) + c), at(b), g * (m * at(b) + c)]; }
      if (b - a === n) break;
    }
  }
  return best;
}
/** paved(x, z) by the raster of a tile, cells of half a metre. turf: its cells of lawn, keep a hand off them; the cells at the kerb belong to the road by half, ask a little further back there */
export const pavedOn = (a, turf) => (x, z) => {
  if (!a) return true;
  const cell = (x, z) => x < 0 || z < 0 || x >= 512 || z >= 512 ? -1 : (z * 2 | 0) * 1024 + (x * 2 | 0), code = (x, z) => { const k = cell(x, z); return k < 0 ? 2 : a[k]; }, c = code(x, z);
  if (turf?.size) for (const u of [-.2, .2]) if (turf.has(cell(x + u, z - .2)) || turf.has(cell(x + u, z + .2))) return false;
  return c === 2 || c === 1 && (code(x + .5, z) === 2 || code(x - .5, z) === 2 || code(x, z + .5) === 2 || code(x, z - .5) === 2);
};
/** half of a convex outline: where p . n <= c */
function half(P, nx, nz, c) {
  const o = [], n = P.length;
  for (let i = 0; i < n; i += 2) {
    const x = P[i], z = P[i + 1], a = P[(i + 2) % n], b = P[(i + 3) % n], f = x * nx + z * nz - c, h = a * nx + b * nz - c;
    if (f <= 1e-9) o.push(x, z);
    if (f < -1e-9 && h > 1e-9 || f > 1e-9 && h < -1e-9) { const t = f / (f - h); o.push(x + (a - x) * t, z + (b - z) * t); }
  }
  return o;
}
function overlap(P, Q) {
  for (const [A, B] of [[P, Q], [Q, P]]) for (let i = 0; i < A.length; i += 2) {
    const j = (i + 2) % A.length, nx = A[j + 1] - A[i + 1], nz = A[i] - A[j]; let a = -1e9, b = 1e9, c = -1e9, d = 1e9;
    for (let k = 0; k < A.length; k += 2) { const v = A[k] * nx + A[k + 1] * nz; a = Math.max(a, v); b = Math.min(b, v); }
    for (let k = 0; k < B.length; k += 2) { const v = B[k] * nx + B[k + 1] * nz; c = Math.max(c, v); d = Math.min(d, v); }
    if (Math.min(a, c) - Math.max(b, d) < 1e-3 * Math.hypot(nx, nz)) return false;
  }
  return true;
}
/** emit(outline, ux, uz) for every strip, u along it. Two strips of one corner meet in a mitre, what lies beyond it is cut off */
export function tactile(Q, emit, paved = () => true) {
  const L = [];
  for (const q of Q || []) if (q.main && !q.guest) for (const g of [-1, 1]) {
    const S = q.strips ? q.strips[g < 0 ? 0 : 1] : (g < 0 ? q.left : q.right) && strip(q, g, paved); if (!S) continue;
    const [ax, az] = point(q, S[0], S[1]), [bx, bz] = point(q, S[2], S[3]), l = Math.hypot(bx - ax, bz - az), u = (bx - ax) / l, v = (bz - az) / l, c = -v * HALF, d = u * HALF;
    L.push({ x: (ax + bx) / 2, z: (az + bz) / 2, u, v, l, P: [ax - c, az - d, ax + c, az + d, bx + c, bz + d, bx - c, bz - d] });
  }
  for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) {
    const A = L[i], B = L[j]; if (!A.P || !B.P || Math.hypot(A.x - B.x, A.z - B.z) > 5 || !overlap(A.P, B.P)) continue;
    const s = A.u * B.v - A.v * B.u;
    if (Math.abs(s) < .3) { (A.l < B.l ? A : B).P = null; continue; } // side by side: one is enough
    const dx = B.x - A.x, dz = B.z - A.z, e = (dx * B.v - dz * B.u) / s, x = A.x + A.u * e, z = A.z + A.v * e; // where the middle lines cross
    const a = e > 0 ? -1 : 1, b = (x - B.x) * B.u + (z - B.z) * B.v > 0 ? -1 : 1, nx = A.u * a - B.u * b, nz = A.v * a - B.v * b, c = x * nx + z * nz;
    A.P = half(A.P, -nx, -nz, -c); B.P = half(B.P, nx, nz, c);
  }
  for (const { P, u, v } of L) if (P && P.length > 5) emit(P, u, v);
}
// Convex polygon, or an open segment for the front of a stone. Keep where plane p is lower than plane b.
function split(R, p, b, out) {
  const n = R.length, line = n === 4, a = p[0] - b[0], c = p[1] - b[1], d = p[2] - b[2];
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i += 2) { const g = a * R[i] + c * R[i + 1] + d; lo = Math.min(lo, g); hi = Math.max(hi, g); }
  if (hi <= 1e-8) return R;
  if (lo >= -1e-8) return null;
  let x = R[n - 2], z = R[n - 1], f = a * x + c * z + d, A = [], B = [];
  for (let i = 0; i < n; i += 2) {
    const u = R[i], v = R[i + 1], g = a * u + c * v + d;
    if ((!line || i) && (g > 1e-8 && f < -1e-8 || g < -1e-8 && f > 1e-8)) {
      const t = f / (f - g), X = x + t * (u - x), Z = z + t * (v - z); A.push(X, Z); B.push(X, Z);
    }
    if (g <= 1e-8) A.push(u, v); if (g >= -1e-8) B.push(u, v);
    x = u; z = v; f = g;
  }
  const m = line ? 4 : 6;
  if (out && B.length >= m) out.push(B);
  return A.length >= m ? A : null;
}
const zero = [0, 0, 0];
export function lid(q, R) {
  if (!q.zebra) return null;
  const P = q.planes[1]; for (let i = 0; i < 4 && R; i++) R = split(R, P[i], P[4]);
  return R;
}
// Subtract each convex cut from the current face. Only the part actually lowered needs its four hip lines.
export function facets(L, R, y, emit) {
  function next(R, h, k) {
    for (; k < 2 * L.length; k++) {
      const P = L[k >> 1].planes[k & 1]; if (!P || !h[0] && !h[1] && h[2] <= P[4][2]) continue;
      let A = R; const out = [];
      for (let i = 0; i < 5 && A; i++) A = split(A, P[i], h, out);
      if (!A) continue;
      for (const B of out) next(B, h, k + 1);
      for (const p of P) {
        let B = A; for (const b of P) if (b !== p && B) B = split(B, b, p);
        if (B) next(B, p, k + 1);
      }
      return;
    }
    emit(R, h);
  }
  next(R, y ? [0, 0, y] : zero, 0);
}
