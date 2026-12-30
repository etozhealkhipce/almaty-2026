// The lawns of the old centre for relief.js: there are no tiles, the ground is the mesh of world.json on a sheared plane. Edges come from that mesh, trunks from the list of trees, and
// what stands there (benches, lamps, posts, walls) from solids.js, when it is ready. The square of the cathedral brings its own ground: there only the grass is ours. It asks
// W.square.h(x, z)     height over the terrain, NaN outside of the square
// W.square.kerbs      lines of its kerbs, the side of the paving as in W.roadEdge; W.square.up(x, z): how much higher than kerbs of a road they lie
// W.square.lawn(x, z)  metres to the kerb of the lawn, below 0 where no grass grows (optional; without it the raster decides)
import { nearCuts, lowered } from './city/crossings.js';
import { Edges, packEdges } from './kerb.js'; import { centreSeams } from './edges-centre.js';
import { FAR } from './relief.js';
const B = 4, key = (x, z) => Math.floor(x / B) * 8192 + Math.floor(z / B);
/** W: world.json as it is drawn; at(x, z): raster of the centre */
export function createCentre(W, at) {
  const { v, i } = W.grass, n = i.length, bins = new Map(), T = new Map();
  // the same edge twice lies inside the lawn: a chain of edges for every corner
  const head = new Int32Array(v.length / 2).fill(-1), next = new Int32Array(n), twin = new Uint8Array(n); for (let k = 0; k < n; k++) { const t = k - k % 3, p = i[k], q = i[t + (k + 1) % 3], a = p < q ? p : q, b = p < q ? q : p; let e = head[a]; for (; e >= 0; e = next[e]) { const u = e - e % 3, r = i[e], w = i[u + (e + 1) % 3]; if ((r < w ? w : r) === b) { twin[e] = twin[k] = 1; break; } } next[k] = head[a]; head[a] = k; }
  const put = (m, x0, z0, x1, z1, o) => { for (let a = Math.floor(Math.min(x0, x1) / B); a <= Math.floor(Math.max(x0, x1) / B); a++) for (let b = Math.floor(Math.min(z0, z1) / B); b <= Math.floor(Math.max(z0, z1) / B); b++) { const q = a * 8192 + b; let l = m.get(q); l || m.set(q, l = []); l.push(o); } };
  for (let k = 0; k < n; k++) { if (twin[k]) continue; const c = k, t = c - c % 3, p = i[c], q = i[t + (c + 1) % 3], r = i[t + (c + 2) % 3], ax = v[p * 2], az = v[p * 2 + 1], dx = v[q * 2] - ax, dz = v[q * 2 + 1] - az, L = Math.hypot(dx, dz); if (L < .01) continue;
    let nx = -dz / L, nz = dx / L; if ((v[r * 2] - ax) * nx + (v[r * 2 + 1] - az) * nz < 0) { nx = -nx; nz = -nz; } // into the lawn
    const mx = ax + dx / 2, mz = az + dz / 2; if (at(mx - nx * .4, mz - nz * .4) === 0 && at(ax + dx * .2 - nx * .4, az + dz * .2 - nz * .4) === 0 && at(ax + dx * .8 - nx * .4, az + dz * .8 - nz * .4) === 0) continue; // a seam between two pieces of the same lawn
    put(bins, Math.min(ax, ax + dx) - FAR, Math.min(az, az + dz) - FAR, Math.max(ax, ax + dx) + FAR, Math.max(az, az + dz) + FAR, [ax, az, dx, dz, L * L, nx, nz]); }
  for (const t of W.trees) if (t[3] !== 4) { const r = t[3] === 1 ? .1 + t[2] * .012 : .06 + t[2] * .024; put(T, t[0] - 2, t[1] - 2, t[0] + 2, t[1] + 2, [t[0], t[1], r]); }
  const [gx, gz] = W.slope, own = W.square?.h, LEVEL = .215; let still = null, info = null;
  /** distance to the edge of the lawn, below 0 outside of it */
  function edge(x, z) { const c = at(x, z); let d = c === 0 ? FAR : -FAR, best = FAR, side = 0; const l = bins.get(key(x, z)); if (l) for (let i = 0; i < l.length; i++) { const s = l[i], px = x - s[0], pz = z - s[1]; let t = (px * s[2] + pz * s[3]) / s[4]; t = t < 0 ? 0 : t > 1 ? 1 : t; const u = px - s[2] * t, w = pz - s[3] * t, q = Math.sqrt(u * u + w * w), p = px * s[5] + pz * s[6]; if (q < best - 1e-4 || q < best + 1e-4 && Math.abs(p) > Math.abs(side)) { best = Math.min(best, q); side = p; } }
    if (best < FAR) d = side >= 0 ? best : -best; if (d <= 0) return d; if (c === 4) return -.1; if (c !== 0 && d > .4) return -.1; // a wall; something else that the mesh does not know
    for (let r = 1; r < 3; r++) for (let k = 0; k < 4; k++) { const e = r * .4, s = at(x + (k === 0 ? e : k === 1 ? -e : 0), z + (k === 2 ? e : k === 3 ? -e : 0)); if (s === 4) return Math.min(d, e - .35); }
    if (still && d > .1) for (let k = 0; k < 9; k++) { const e = k === 0 ? 0 : k < 5 ? .35 : .7, a = k * 1.5708 + (k > 4 ? .785 : 0), h = still(x + Math.cos(a) * e, z + Math.sin(a) * e); if (h && info.what !== 'tree') { d = Math.min(d, k === 0 ? .1 : e); break; } } // it stands on level ground
    return d; }
  // kerbs and lips of ditches as ground.js draws them, worn by the kind of street beside them (wider than 11 m .3, small .65, none 1)
  const seam = centreSeams(W, at), rings = [[W.roadEdge, 0], [W.arykEdge, 1], [W.square?.kerbs, 0], [seam.kerb, 4]]; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const [L] of rings) for (const r of L || []) for (let k = 0; k < r.length; k += 2) { x0 = Math.min(x0, r[k]); x1 = Math.max(x1, r[k]); z0 = Math.min(z0, r[k + 1]); z1 = Math.max(z1, r[k + 1]); } x0 = Math.floor(x0 / 8) * 8; z0 = Math.floor(z0 / 8) * 8;
  const K = new Edges(), wide = new Map(); for (const [L, kind] of rings) for (const r of L || []) for (let k = 0; k + 3 < r.length; k += 2) K.add(r[k] - x0, r[k + 1] - z0, r[k + 2] - x0, r[k + 3] - z0, kind, kind === 1);
  for (const s of W.streets || []) { const w = s.w > 11 ? .3 : .65, h = s.w / 2 + 5; for (let k = 0; k + 3 < s.P.length; k += 2) { const dx = s.P[k + 2] - s.P[k], dz = s.P[k + 3] - s.P[k + 1], n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 6)); for (let t = 0; t <= n; t++) { const x = s.P[k] + dx * t / n, z = s.P[k + 1] + dz * t / n; for (let a = Math.floor((x - h) / 8); a <= (x + h) / 8; a++) for (let b = Math.floor((z - h) / 8); b <= (z + h) / 8; b++) { const q = a * 8192 + b; if (!(wide.get(q) <= w)) wide.set(q, w); } } } }
  const wear = (x, z) => wide.get(Math.floor((x + x0) / 8) * 8192 + Math.floor((z + z0) / 8)) ?? 1, kerb = packEdges(K, x0, z0, x1 - x0 + 1, z1 - z0 + 1, wear), E = new Edges(); for (const [a, b, c, d, f, flip] of seam.soil) E.add(a - x0, b - z0, c - x0, d - z0, f, flip); const soil = packEdges(E, x0, z0, x1 - x0 + 1, z1 - z0 + 1, wear);
  kerb.cuts = W.cuts; kerb.absolute = true;
  return {
    kerb, soil, hg: { y: (x, z) => gx * x + gz * z, slope: (x, z, o) => { o[0] = gx; o[1] = gz; return o; } }, piece() {},
    /** solids.js, as soon as it is there */ things(s) { still = s.still; info = s.info; },
    look(x, z, o, shape, R) {
      if (own) { const h = own(x, z); if (h === h) { const l = W.square.lawn ? W.square.lawn(x, z) : at(x, z) === 0 ? 1 : -1; o[0] = h - .13; o[1] = 0; o[2] = l; o[3] = 1; return o; } }
      if (lowered(nearCuts(W.cuts,x,z),x,z,.15)<.15) { o[2] = -1; return o; }
      const e = o[2] = edge(x, z); if (e < .05) return o; R.reset(); const l = T.get(key(x, z)); if (l) for (let k = 0; k < l.length; k++) R.collar(x - l[k][0], z - l[k][1], l[k][2], Math.round(l[k][0] * 7) & 1023);
      return shape(x, z, o, e, 0, .8); } };
}
