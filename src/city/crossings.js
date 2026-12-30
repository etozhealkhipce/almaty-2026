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
// Clip a kerb to the width of the markings. An angled junction may have a corner, or a gap at the centre line.
export function meet(C, x, z, a, b) {
  const list = beside(C, x, z, a, b); if (!list) return;
  for (const q of list) {
    const { u, v, r, h } = q, s = (x - q.x) * u + (z - q.z) * v, ds = (a - x) * u + (b - z) * v;
    if (Math.min(s, s + ds) > r || Math.max(s, s + ds) < -r) continue;
    const t = (z - q.z) * u - (x - q.x) * v, dt = (b - z) * u - (a - x) * v;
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
    add(data[i] * .05 - X, data[i + 1] * .05 - Z, Math.cos(a), Math.sin(a), data[i + 3] / 10);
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
// Panels carry the same yellow paint as the stripes. A separate normal component selects the stud pattern.
export function tactile(Q, emit) {
  for (const q of Q || []) if (q.main) for (const t of [q.left && q.lo, q.right && q.hi]) if (t) {
    const mid = t + .54 * Math.sign(t), R = rectangle(q, 1.94, mid - .2, mid + .2);
    emit(R, q);
  }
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
