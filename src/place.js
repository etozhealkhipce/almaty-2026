// How much of the sky a place sees: a map round the player for the materials (light.js, alpha of tWx), from what the game knows anyway: the outlines and heights of the
// houses (src/visible.js), the crowns of the trees, the level of the ground. No download, nothing in the worker, no texture of its own. Nothing here knows a place by name.
//   work(rows) once a frame while a map is made (weather-fx.js), row(j, out) writes one row of it · 0 no sky at all … 1 the open field. A dense crown or an arch overhead gives under .4, a yard .5 to .8
import { grown } from './city/treelist.js';
const N = 192, { min, max, floor, ceil, sqrt } = Math, R = [3, 6, 11, 20, 36], DIR = 8, C = [], S = []; for (let i = 0; i < DIR; i++) { C.push(Math.cos((i + .5) / DIR * 2 * Math.PI)); S.push(Math.sin((i + .5) / DIR * 2 * Math.PI)); }
/** crown over height and where it begins, by kind of tree (treelist.js: 0 broad, 1 poplar, 2 pine, 3 spruce, 4 bush) */
const CROWN = [.34, .11, .17, .15, 0], FOOT = [.37, .1, .4, .05, 0];
/** houses(): the sets of createHorizon · trees(): [{X, Z, a, n, step}] numbers x y z height kind · trunks(): [[x, z, height, kind]] of the old centre · size: metres of the map */
export function createPlace({ houses, tiles, centre, gy, at, size }) {
  const cell = size / N, G = new Float32Array(N * N), H = new Float32Array(N * N), T = new Float32Array(N * N), K = new Uint8Array(N * N), V = new Uint8Array(N * N)/* no house here, says the ground */, A = new Float32Array(N * N), B = new Float32Array(N * N), X = new Float64Array(64); let x0 = 0, z0 = 0, ph = 9, row = 0;
  const step = R.map(r => C.map((c, d) => [Math.round(c * r / cell), Math.round(S[d] * r / cell), r]));
  function house(P, o, n, dx, dz, top) { let lo = 1e9, hi = -1e9; for (let i = 0; i < n; i++) { const z = P[o + i * 2 + 1] + dz; lo = min(lo, z); hi = max(hi, z); }
    for (let j = max(0, ceil(lo / cell - .5)); j <= min(N - 1, floor(hi / cell - .5)); j++) { const z = (j + .5) * cell; let m = 0; for (let i = 0, k = n - 1; i < n; k = i++) { const az = P[o + k * 2 + 1] + dz, bz = P[o + i * 2 + 1] + dz; if ((az > z) !== (bz > z) && m < 64) { const ax = P[o + k * 2] + dx; X[m++] = ax + (P[o + i * 2] + dx - ax) * (z - az) / (bz - az); } } const Q = X.subarray(0, m).sort();
      for (let q = 0; q + 1 < m; q += 2) for (let i = max(0, ceil(Q[q] / cell - .5)); i <= min(N - 1, floor(Q[q + 1] / cell - .5)); i++) { const c = j * N + i; if (top > H[c]) H[c] = top; } } }
  function crown(x, z, y, h, kind) { const r = h * (CROWN[kind] ?? .3), k = r / cell; if (!(r > .8)) return; const cx = (x - x0) / cell - .5, cz = (z - z0) / cell - .5; if (cx < -k || cz < -k || cx > N + k || cz > N + k) return;
    for (let j = max(0, ceil(cz - k)); j <= min(N - 1, floor(cz + k)); j++) for (let i = max(0, ceil(cx - k)); i <= min(N - 1, floor(cx + k)); i++) { const d = ((i - cx) ** 2 + (j - cz) ** 2) / (k * k); if (d >= 1) continue; const c = j * N + i; K[c] = min(255, K[c] + 235 * (1 - d * d)); const t = y + h * (1 - .45 * d); if (t > T[c]) T[c] = t; } }
  const see = (i, j) => { const c = j * N + i, g = G[c] + .6, roof = H[c] > g + 2.2; if (roof) { let n = 0; if (V[c]) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (i + a >= 0 && j + b >= 0 && i + a < N && j + b < N && V[c + b * N + a] && H[c + b * N + a] > g + 2.2) n++; return n > 4 ? .08 : -1; } /* a house overhead and yet a way, some metres wide: an arch */
    let s = 0; for (let d = 0; d < DIR; d++) { let h = 0, t = 0; for (let r = 0; r < R.length; r++) { const q = step[r][d], a = i + q[0], b = j + q[1]; if (a < 0 || b < 0 || a >= N || b >= N) break; const k = b * N + a, w = (max(H[k], G[k]) - g) / q[2], v = K[k] > 60 ? (T[k] - g) / q[2] : 0; if (w > h) h = w; if (v > t) t = v; }
      const o = 1 / (1 + h * h); s += min(o, .55 * o + .45 / (1 + t * t)); } return s / DIR * (1 - .68 * K[c] / 255); };
  return { N, get busy() { return ph < 9; }, begin(x, z) { x0 = x; z0 = z; ph = 0; row = 0; }, map: A,
    /** true when it is done */
    work(rows) { const e = min(N, row + rows);
      if (ph === 0) { for (let j = row; j < e; j++) for (let i = 0; i < N; i++) { const x = x0 + (i + .5) * cell, z = z0 + (j + .5) * cell; G[j * N + i] = gy(x, z); V[j * N + i] = at(x, z) === 4 ? 0 : 1; } }
      else if (ph === 1) { row = N; H.fill(-1e9); T.fill(-1e9); K.fill(0); for (const s of houses()) { const dx = s.X - x0, dz = s.Z - z0; if (s.x0 + dx > size || s.x1 + dx < 0 || s.z0 + dz > size || s.z1 + dz < 0) continue; for (let o = 0; o < s.A.length; o += 2 + s.A[o] * 2) house(s.A, o + 2, s.A[o], dx, dz, s.A[o + 1]); } ph = 2; row = 0; return false; }
      else if (ph === 2) { for (const t of tiles()) { const a = t.trees; if (!a || t.X > x0 + size + 9 || t.Z > z0 + size + 9 || t.X + 521 < x0 || t.Z + 521 < z0) continue; for (let o = 0; o < a.length; o += 10) crown(a[o] + t.X, a[o + 2] + t.Z, a[o + 1], a[o + 3], a[o + 4] | 0); } for (const t of centre) if (t[2] > 0) crown(t[0], t[1], gy(t[0], t[1]), t[3] ? t[2] : grown(t[2]), t[3] | 0); ph = 3; row = 0; return false; }
      else if (ph === 3) { for (let j = row; j < e; j++) for (let i = 0; i < N; i++) A[j * N + i] = see(i, j); }
      // inside the walls: what the places in front of them see; and a little softness
      else if (ph < 6) { const [P, Q] = ph === 4 ? [A, B] : [B, A]; for (let j = row; j < e; j++) for (let i = 0; i < N; i++) { const c = j * N + i; let s = 0, n = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= N || z >= N) continue; const v = P[z * N + x]; if (v < 0) continue; const w = a || b ? .5 : 2; s += v * w; n += w; } Q[c] = n ? s / n : -1; } }
      row = e; if (e === N) { ph = ph === 5 ? 9 : ph + 1; row = 0; } return ph === 9; },
    /** row j of m cells, into every fourth byte from o on */
    row(j, m, out, o) { const v = max(0, min(N - 1.001, (j + .5) * N / m - .5)), b = v | 0, fv = v - b, p = b * N, q = p + N; for (let i = 0; i < m; i++, o += 4) { const u = max(0, min(N - 1.001, (i + .5) * N / m - .5)), a = u | 0, f = u - a, g = k => A[k] < 0 ? .3 : A[k]; out[o] = 255 * ((g(p + a) * (1 - f) + g(p + a + 1) * f) * (1 - fv) + (g(q + a) * (1 - f) + g(q + a + 1) * f) * fv); } } };
}
