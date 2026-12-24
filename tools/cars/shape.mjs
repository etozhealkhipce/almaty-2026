// A small modeller for car bodies, used by tools/cars/bake.mjs. Runs in node, nothing of it is shipped.
// The body is an implicit solid made of a side silhouette, a plan and a cross-section, all of them smoothed curves; it is meshed finely,
// then windows, lamps, seams and grilles are CUT into the mesh along exact outlines, and at the end it is simplified.
// Coordinates: x to the right of the car, y up, s = metres behind the front bumper (z = s - L/2, the car looks along -z). Half a car (x >= 0) is made.
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

/** polyline [[a,b,sigma?]…] → dense points, every corner softened by a gaussian of its own width (metres along the line) */
export function path(P, { closed = false, step = .006, sig = .03 } = {}) {
  const Q = [], S = [], n = P.length, m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(l / step)); for (let j = 0; j < k; j++) { const t = j / k; Q.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); S.push(lerp(a[2] ?? sig, b[2] ?? sig, t)); } }
  if (!closed) { Q.push(P[n - 1].slice(0, 2)); S.push(P[n - 1][2] ?? sig); }
  const N = Q.length, at = i => { if (closed) return Q[((i % N) + N) % N]; if (i < 0) { const q = Q[Math.min(N - 1, -i)]; return [2 * Q[0][0] - q[0], 2 * Q[0][1] - q[1]]; } if (i >= N) { const q = Q[Math.max(0, 2 * N - 2 - i)], e = Q[N - 1]; return [2 * e[0] - q[0], 2 * e[1] - q[1]]; } return Q[i]; };
  return Q.map((q, i) => { const s = S[i] / step; if (s < .5) return q; const r = Math.ceil(s * 2.6); let x = 0, y = 0, w = 0; for (let j = -r; j <= r; j++) { const g = Math.exp(-j * j / (2 * s * s)), p = at(i + j); x += p[0] * g; y += p[1] * g; w += g; } return [x / w, y / w]; });
}
/** the same outline with fewer points: straight pieces need only their ends */
export function thin(P, e = 2e-4) { const n = P.length; if (n < 9) return P; const O = [P[0]]; let a = 0; for (let i = 2; i <= n; i++) { const p = P[a], q = P[i % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-9; let bad = i - a > 60; for (let k = a + 1; k < i && !bad; k++) if (Math.abs((P[k][0] - p[0]) * (q[1] - p[1]) - (P[k][1] - p[1]) * (q[0] - p[0])) / l > e) bad = true; if (bad) { O.push(P[i - 1]); a = i - 1; } } return O; }
/** a function of one variable through nodes [x, value, sigma?] */
export function table(P, sig = .05, N = 1400) {
  if (typeof P === 'number') return () => P; if (P.length === 1) return () => P[0][1];
  const x0 = P[0][0], x1 = P[P.length - 1][0], h = (x1 - x0) / (N - 1), V = new Float64Array(N), S = new Float64Array(N); let k = 0;
  for (let i = 0; i < N; i++) { const x = x0 + i * h; while (k < P.length - 2 && x > P[k + 1][0]) k++; const a = P[k], b = P[k + 1], t = clamp((x - a[0]) / (b[0] - a[0]), 0, 1); V[i] = lerp(a[1], b[1], t); S[i] = lerp(a[2] ?? sig, b[2] ?? sig, t); }
  const O = V.map((v, i) => { const s = S[i] / h; if (s < .5) return v; const r = Math.ceil(s * 2.6); let a = 0, w = 0; for (let j = -r; j <= r; j++) { const g = Math.exp(-j * j / (2 * s * s)), q = i + j; a += g * (q < 0 ? 2 * V[0] - V[Math.min(N - 1, -q)] : q >= N ? 2 * V[N - 1] - V[Math.max(0, 2 * N - 2 - q)] : V[q]); w += g; } return a / w; });
  return x => { const u = clamp((x - x0) / h, 0, N - 1.001), i = u | 0; return O[i] + (O[i + 1] - O[i]) * (u - i); };
}
/** exact signed distance to a polygon, negative inside */
export function sdPoly(P, x, y) {
  // far outside of its box the exact distance does not matter
  let B = P.box; if (!B) { B = P.box = [1e9, 1e9, -1e9, -1e9]; for (const p of P) { B[0] = Math.min(B[0], p[0]); B[1] = Math.min(B[1], p[1]); B[2] = Math.max(B[2], p[0]); B[3] = Math.max(B[3], p[1]); } } const m = Math.max(B[0] - x, x - B[2], B[1] - y, y - B[3]); if (m > .09 && !P.exact) return m;
  let d = 1e9, c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j], ex = b[0] - a[0], ey = b[1] - a[1], wx = x - a[0], wy = y - a[1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-12), 0, 1), dx = wx - ex * t, dy = wy - ey * t, q = dx * dx + dy * dy; if (q < d) d = q; if ((a[1] > y) !== (b[1] > y) && x < ex * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }
  return c ? -Math.sqrt(d) : Math.sqrt(d);
}
/** distance field of a closed curve on a grid, read with a bicubic */
export function field(C, h = .01, m = .35) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of C) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } x0 -= m; y0 -= m; x1 += m; y1 += m;
  const nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, V = new Float32Array(nx * ny), D = C.filter((_, i) => i % 2 === 0); D.exact = true;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[j * nx + i] = sdPoly(D, x0 + i * h, y0 + j * h);
  const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  return (x, y) => { const u = clamp((x - x0) / h, 1, nx - 3), v = clamp((y - y0) / h, 1, ny - 3), i = u | 0, j = v | 0, fx = u - i, fy = v - j, r = k => { const o = (j + k) * nx + i; return cr(V[o - 1], V[o], V[o + 1], V[o + 2], fx); }; return cr(r(-1), r(0), r(1), r(2), fy); };
}
export const smax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * .25; };

/** a mesh that can be cut: P positions, N normals, T triangles, G their labels */
export class Mesh {
  constructor() { this.P = []; this.N = []; this.T = []; this.G = []; }
  v(x, y, z, nx, ny, nz) { this.P.push(x, y, z); this.N.push(nx, ny, nz); return this.P.length / 3 - 1; }
  tri(a, b, c, g) { if (a === b || b === c || a === c) return; this.T.push(a, b, c); this.G.push(g); }
  /** split the triangles along fn = level. fn(x,y,z,nx,ny,nz) returns NaN where it does not apply */
  cut(fn, level = 0) {
    const { P, N } = this, n = P.length / 3, D = new Float64Array(n); for (let i = 0; i < n; i++) { const o = i * 3; let d = fn(P[o], P[o + 1], P[o + 2], N[o], N[o + 1], N[o + 2]) - level; if (Math.abs(d) < 2e-4) d = 0; D[i] = d; }
    const E = new Map(), T = [], G = [], mid = (a, b) => { const da = D[a], db = D[b]; if (!(da * db < 0)) return -1; const k = a < b ? a * 67108864 + b : b * 67108864 + a; let m = E.get(k); if (m === undefined) { const t = da / (da - db), q = i => lerp(P[a * 3 + i], P[b * 3 + i], t), r = i => lerp(N[a * 3 + i], N[b * 3 + i], t), nx = r(0), ny = r(1), nz = r(2), l = Math.hypot(nx, ny, nz) || 1; m = this.v(q(0), q(1), q(2), nx / l, ny / l, nz / l); E.set(k, m); } return m; };
    for (let t = 0; t < this.G.length; t++) { const V = [this.T[t * 3], this.T[t * 3 + 1], this.T[t * 3 + 2]], g = this.G[t], M = [mid(V[0], V[1]), mid(V[1], V[2]), mid(V[2], V[0])], c = M.filter(m => m >= 0).length;
      const put = (a, b, c) => { T.push(a, b, c); G.push(g); };
      if (!c) put(...V); else if (c === 1) { const i = M.findIndex(m => m >= 0); put(V[i], M[i], V[(i + 2) % 3]); put(M[i], V[(i + 1) % 3], V[(i + 2) % 3]); }
      else { const i = M.findIndex(m => m < 0), a = V[i], b = V[(i + 1) % 3], d = V[(i + 2) % 3], e = M[(i + 1) % 3], f = M[(i + 2) % 3]; put(d, f, e); put(a, b, e); put(a, e, f); } }
    this.T = T; this.G = G; return this;
  }
  /** halve the edges longer than e near fn = 0, so that thin and pointed outlines come out clean; the simplifier takes the surplus away again */
  refine(fn, e = .008, band = .014) { for (let pass = 0; pass < 3; pass++) { const { P, N } = this, n = P.length / 3, D = new Float64Array(n), R = new Uint8Array(n); for (let i = 0; i < n; i++) { const o = i * 3, d = Math.abs(fn(P[o], P[o + 1], P[o + 2], N[o], N[o + 1], N[o + 2])); R[i] = d < band * (2 - pass * .5) ? 1 : 0; }
      const E = new Map(), T = [], G = [], mid = (a, b) => { if (!(R[a] || R[b])) return -1; const A = a * 3, B = b * 3, l = Math.hypot(P[A] - P[B], P[A + 1] - P[B + 1], P[A + 2] - P[B + 2]); if (l < e * 1.4) return -1; const k = a < b ? a * 67108864 + b : b * 67108864 + a; let m = E.get(k); if (m === undefined) { const nx = N[A] + N[B], ny = N[A + 1] + N[B + 1], nz = N[A + 2] + N[B + 2], q = Math.hypot(nx, ny, nz) || 1; m = this.v((P[A] + P[B]) / 2, (P[A + 1] + P[B + 1]) / 2, (P[A + 2] + P[B + 2]) / 2, nx / q, ny / q, nz / q); E.set(k, m); } return m; };
      for (let t = 0; t < this.G.length; t++) { const a = this.T[t * 3], b = this.T[t * 3 + 1], c = this.T[t * 3 + 2], g = this.G[t], x = mid(a, b), y = mid(b, c), z = mid(c, a), put = (...q) => { for (let i = 0; i < q.length; i += 3) { T.push(q[i], q[i + 1], q[i + 2]); G.push(g); } }, k = (x >= 0) + (y >= 0) + (z >= 0);
        if (!k) put(a, b, c); else if (k === 3) put(a, x, z, x, b, y, z, y, c, x, y, z); else if (k === 1) { if (x >= 0) put(a, x, c, x, b, c); else if (y >= 0) put(a, b, y, a, y, c); else put(a, b, z, z, b, c); } else if (x < 0) put(a, b, y, a, y, z, z, y, c); else if (y < 0) put(a, x, z, x, b, c, x, c, z); else put(a, x, c, x, b, y, x, y, c); }
      if (!E.size) break; this.T = T; this.G = G; } return this; }
  /** fn at the middle of triangle t */
  mid(t, fn) { const { P, N, T } = this, a = T[t * 3] * 3, b = T[t * 3 + 1] * 3, c = T[t * 3 + 2] * 3, q = (A, i) => (A[a + i] + A[b + i] + A[c + i]) / 3; return fn(q(P, 0), q(P, 1), q(P, 2), q(N, 0), q(N, 1), q(N, 2)); }
  /** the area lo < fn < hi gets a label; push > 0 sinks it below the surface, with walls. on = labels it may replace (array) or null */
  region(fn, label, { on = ['paint'], lo = -Infinity, hi = 0, push = 0, wall = null, dir = null, drop = false, fine = .008 } = {}) {
    const cuts = fn.parts || [fn]; if (fine) for (const f of cuts) this.refine(f, fine);
    if (isFinite(lo) && isFinite(hi) && (lo < 0 && hi > 0)) this.cut(fn, 0); if (isFinite(hi)) for (const f of cuts) this.cut(f, hi); if (isFinite(lo)) this.cut(fn, lo);
    const sel = new Uint8Array(this.G.length); let any = 0; for (let t = 0; t < sel.length; t++) { if (on && !on.includes(this.G[t])) continue; const d = this.mid(t, fn); if (d < hi && d > lo) { sel[t] = 1; any++; } }
    if (!any) return this; if (push || drop) { const { P, N, T } = this, near = new Map(), edges = new Map();
      for (let t = 0; t < sel.length; t++) for (let k = 0; k < 3; k++) { const a = T[t * 3 + k], b = T[t * 3 + (k + 1) % 3]; if (!sel[t]) edges.set(a * 67108864 + b, 1); }
      const W = [], moved = i => { let m = near.get(i); if (m === undefined) { const o = i * 3, d = dir || [-N[o], -N[o + 1], -N[o + 2]]; m = this.v(P[o] + d[0] * push, P[o + 1] + d[1] * push, P[o + 2] + d[2] * push, N[o], N[o + 1], N[o + 2]); if (Math.abs(P[o]) < 1e-6) P[m * 3] = 0; near.set(i, m); } return m; };
      for (let t = 0; t < sel.length; t++) if (sel[t]) for (let k = 0; k < 3; k++) { const a = T[t * 3 + k], b = T[t * 3 + (k + 1) % 3]; if (edges.has(b * 67108864 + a)) W.push([a, b]); }
      for (let t = 0; t < sel.length; t++) if (sel[t]) for (let k = 0; k < 3; k++) T[t * 3 + k] = moved(T[t * 3 + k]);
      if (wall) { const C = new Map(), dup = (i, n) => { const k = i, c = C.get(k); if (c) { for (let q = 0; q < 3; q++) N[c * 3 + q] += n[q]; return c; } const o = i * 3, v = this.v(P[o], P[o + 1], P[o + 2], ...n); C.set(k, v); return v; };
        for (const [a, b] of W) { const c = near.get(a), d = near.get(b), A = a * 3, B = b * 3, e = [P[B] - P[A], P[B + 1] - P[A + 1], P[B + 2] - P[A + 2]], f = [P[c * 3] - P[A], P[c * 3 + 1] - P[A + 1], P[c * 3 + 2] - P[A + 2]]; let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => -v / l).map(v => -v);
          const p = dup(a, n), q = dup(b, n), r = dup(d, n), s = dup(c, n); this.tri(p, q, r, wall); this.tri(p, r, s, wall); }
        for (const v of C.values()) { const o = v * 3, l = Math.hypot(N[o], N[o + 1], N[o + 2]) || 1; N[o] /= l; N[o + 1] /= l; N[o + 2] /= l; } } }
    if (drop) { const T = [], G = []; for (let t = 0; t < this.G.length; t++) if (!sel[t]) { T.push(this.T[t * 3], this.T[t * 3 + 1], this.T[t * 3 + 2]); G.push(this.G[t]); } this.T = T; this.G = G; }
    else for (let t = 0; t < sel.length; t++) if (sel[t]) this.G[t] = label;
    return this;
  }
  /** a line of half width w along fn = 0 */
  seam(fn, w = .0032, label = 'seam', on = ['paint', 'pillar', 'clad']) { return this.region(fn, label, { on, lo: -w, hi: w }); }
  /** copy of the triangles with one of the labels, moved inwards and turned round: what is seen from inside */
  liner(labels, depth, label, keep = () => true) { const n = this.G.length, M = new Map(), g = i => { let m = M.get(i); if (m === undefined) { const o = i * 3, { P, N } = this; m = this.v(P[o] < 1e-6 ? 0 : P[o] - N[o] * depth, P[o + 1] - N[o + 1] * depth, P[o + 2] - N[o + 2] * depth, -N[o], -N[o + 1], -N[o + 2]); M.set(i, m); } return m; };
    for (let t = 0; t < n; t++) { if (!labels.includes(this.G[t]) || !this.mid(t, keep)) continue; const [a, b, c] = [this.T[t * 3], this.T[t * 3 + 1], this.T[t * 3 + 2]]; this.tri(g(a), g(c), g(b), label); } return this; }
  /** a three.js geometry with a label. mat: applied before */
  add(g, label) { const p = g.attributes.position, n = g.attributes.normal, o = this.P.length / 3, ix = g.index ? g.index.array : Array.from({ length: p.count }, (_, i) => i); for (let i = 0; i < p.count; i++) this.v(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); for (let i = 0; i < ix.length; i += 3) this.tri(o + ix[i], o + ix[i + 1], o + ix[i + 2], label); return this; }
}

/** f(x,y,z) < 0 inside → Mesh of its surface, vertices on the surface, normals from the gradient. Sparse: far blocks are skipped */
export function surface(f, min, max, h, label = 'paint') {
  const n = [0, 1, 2].map(i => Math.ceil((max[i] - min[i]) / h) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), B = 5, id = (i, j, k) => i + nx * (j + ny * k);
  for (let c = 0; c < nz; c += B) for (let b = 0; b < ny; b += B) for (let a = 0; a < nx; a += B) { const m = f(min[0] + (a + B / 2) * h, min[1] + (b + B / 2) * h, min[2] + (c + B / 2) * h), far = Math.abs(m) > B * h * 1.35;
    for (let k = c; k < Math.min(nz, c + B); k++) for (let j = b; j < Math.min(ny, b + B); j++) for (let i = a; i < Math.min(nx, a + B); i++) V[id(i, j, k)] = far ? m : f(min[0] + i * h, min[1] + j * h, min[2] + k * h); }
  const vid = new Int32Array(nx * ny * nz).fill(-1), M = new Mesh(), E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], c = new Float64Array(8), e = .004;
  const grad = (x, y, z) => { const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (2 * e)]; };
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let s = 0; for (let q = 0; q < 8; q++) { c[q] = V[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) s++; } if (!s || s === 8) continue; let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) { const t = c[a] / (c[a] - c[b]); x += (a & 1) + t * ((b & 1) - (a & 1)); y += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); m++; }
    let p = [min[0] + (i + x / m) * h, min[1] + (j + y / m) * h, min[2] + (k + z / m) * h], g; for (let q = 0; q < 2; q++) { g = grad(...p); const d = clamp(f(...p) / Math.max(.4, g[3]), -h, h); p = p.map((v, a) => v - g[a] * d); } g = grad(...p); vid[id(i, j, k)] = M.v(...p, g[0], g[1], g[2]); }
  const quad = (a, b, d, g, flip) => { if (a < 0 || b < 0 || d < 0 || g < 0) return; if (flip) { M.tri(a, d, b, label); M.tri(a, g, d, label); } else { M.tri(a, b, d, label); M.tri(a, d, g, label); } };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = V[id(i, j, k)] < 0;
    if (v !== V[id(i + 1, j, k)] < 0) quad(vid[id(i, j - 1, k - 1)], vid[id(i, j, k - 1)], vid[id(i, j, k)], vid[id(i, j - 1, k)], !v);
    if (v !== V[id(i, j + 1, k)] < 0) quad(vid[id(i - 1, j, k - 1)], vid[id(i - 1, j, k)], vid[id(i, j, k)], vid[id(i, j, k - 1)], !v);
    if (v !== V[id(i, j, k + 1)] < 0) quad(vid[id(i - 1, j - 1, k)], vid[id(i, j - 1, k)], vid[id(i, j, k)], vid[id(i - 1, j, k)], !v); }
  return M;
}
/** cut off everything left of x = 0; what lies on the plane gets a normal without x */
export function half(M) { M.cut(x => x, 0); const T = [], G = []; for (let t = 0; t < M.G.length; t++) if (M.mid(t, x => x) > 0) { T.push(...M.T.slice(t * 3, t * 3 + 3)); G.push(M.G[t]); } M.T = T; M.G = G; for (let i = 0; i < M.P.length; i += 3) if (Math.abs(M.P[i]) < 3e-4) { M.P[i] = 0; const l = Math.hypot(M.N[i + 1], M.N[i + 2]) || 1; M.N[i] = 0; M.N[i + 1] /= l; M.N[i + 2] /= l; } return M; }

/** the solid of a body from its curves, see tools/cars/kinds.mjs for the fields */
export function body(K) {
  const hw = (K.bw ?? K.W) / 2, L = K.L, S = field(path(K.prof, { closed: true, sig: K.sig ?? .04 })), belt = table(K.belt), sec = table(K.sec, .05), plan = table(K.plan ?? [[0, 0], [L, 0]], .12), gp = table(K.gplan ?? [[0, 0], [L, 0]], .2), bF = table(K.bowF, .05), bR = table(K.bowR, .05), k = table(K.k ?? [[.2, .05], [.7, .07], [1, .08], [1.4, .1]], .05), m = K.mid ?? L * .5, pF = K.pF ?? 3, pR = K.pR ?? 3, bm = belt(m), up = K.H - bm, crown = K.crown ?? .04;
  const width = (s, y) => { const b = belt(s), t = y < b ? (y - K.sill) / (b - K.sill) : 1 + (y - b) / up; let w = hw - plan(s) - sec(clamp(t, -.2, 2.2)) - (t > 1 ? gp(s) * (t - 1) : 0); for (const a of K.wb) { const r = Math.hypot(s - a, y - K.R) - K.Ra; if (r > -.05 && r < .35 && y < b) w += (K.flare ?? .012) * Math.exp(-((r / (K.flareW ?? .05)) ** 2)); } return K.wide ? w + K.wide(s, y, t) : w; };
  const f = (x, y, z) => { const s = z + L / 2, ax = Math.abs(x), w = width(s, y), q = Math.min(1.12, ax / Math.max(.3, w)); let u = s; if (s < m) u -= bF(y) * q ** pF * sstep(m, m * .55, s); else u += bR(y) * q ** pR * sstep(m, m + (L - m) * .45, s);
    const c = y + crown * q * q * sstep(.5, .85, y); let d = smax(S(u, c), (ax - w) * (y > belt(s) ? .93 : 1), k(y)); return K.mod ? K.mod(d, ax, y, s) : d; };
  return { f, width, belt, bF, bR };
}
