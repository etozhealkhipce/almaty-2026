// Two pavements of the map that miss each other by a hand or two leave a slit of lawn between them: grass, soil and loose garden kerbs in the middle of the walk.
//   mend(T)   closes slits narrower than SLIT with paving, before anything reads T.surfaces: picture, raster, kerbs and wheels get the same ground
// Edges facing each other are compared in pairs, exactly, through a grid of 8 m. A road, a ditch or water in between stays open.
import { TILE } from './sim.js';
export const SLIT = .8;
const G = 64, C = TILE / G, HAIR = .003, SHUT = { 1: 1, 3: 1, 5: 1 };
const cell = v => Math.max(0, Math.min(G - 1, Math.floor(v / C)));

export function mend(T) {
  const E = []; // ax, az, ux, uz (along), nx, nz (away from the surface), length, 1: road, ditch, water
  for (const l of T.surfaces) if (l.code === 2 || SHUT[l.code]) for (const p of l.polys) p.forEach((r, k) => {
    let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1];
    const s = a > 0 === k > 0 ? -1 : 1;
    for (let i = 0, n = r.length; i < n; i += 2) {
      const dx = r[(i + 2) % n] - r[i], dz = r[(i + 3) % n] - r[i + 1], L = Math.sqrt(dx * dx + dz * dz);
      if (L > .05) E.push(r[i], r[i + 1], dx / L, dz / L, dz / L * s, -dx / L * s, L, l.code === 2 ? 0 : 1);
    }
  });
  const n = E.length / 8, box = new Uint8Array(n * 4), at = new Int32Array(G * G + 1);
  for (let k = 0; k < n; k++) {
    const o = k * 8, x = E[o], z = E[o + 1], a = x + E[o + 2] * E[o + 6], b = z + E[o + 3] * E[o + 6];
    box[k * 4] = cell(Math.min(x, a) - SLIT); box[k * 4 + 1] = cell(Math.max(x, a) + SLIT); box[k * 4 + 2] = cell(Math.min(z, b) - SLIT); box[k * 4 + 3] = cell(Math.max(z, b) + SLIT);
    for (let v = box[k * 4 + 2]; v <= box[k * 4 + 3]; v++) for (let u = box[k * 4]; u <= box[k * 4 + 1]; u++) at[v * G + u + 1]++;
  }
  for (let q = 0; q < G * G; q++) at[q + 1] += at[q];
  const fill = at.slice(), I = new Int32Array(at[G * G]);
  for (let k = 0; k < n; k++) for (let v = box[k * 4 + 2]; v <= box[k * 4 + 3]; v++) for (let u = box[k * 4]; u <= box[k * 4 + 1]; u++) I[fill[v * G + u]++] = k;
  /** does a road or a ditch run between the walks at (x, z), h metres wide along (nx, nz)? */
  const shut = (x, z, nx, nz, h) => {
    const q = cell(z) * G + cell(x);
    for (let e = at[q]; e < at[q + 1]; e++) {
      const o = I[e] * 8; if (!E[o + 7]) continue;
      const d = nx * E[o + 4] + nz * E[o + 5]; if (Math.abs(d) < .3) continue;
      const t = ((E[o] - x) * E[o + 4] + (E[o + 1] - z) * E[o + 5]) / d; if (t < -.03 || t > h + .03) continue;
      const s = (x + nx * t - E[o]) * E[o + 2] + (z + nz * t - E[o + 1]) * E[o + 3]; if (s > -.03 && s < E[o + 6] + .03) return true;
    }
    return false;
  };
  const seen = new Int32Array(n).fill(-1), polys = [];
  for (let k = 0; k < n; k++) {
    const o = k * 8; if (E[o + 7]) continue;
    const ax = E[o], az = E[o + 1], ux = E[o + 2], uz = E[o + 3], nx = E[o + 4], nz = E[o + 5], L = E[o + 6];
    for (let v = box[k * 4 + 2]; v <= box[k * 4 + 3]; v++) for (let u = box[k * 4]; u <= box[k * 4 + 1]; u++) for (let e = at[v * G + u]; e < at[v * G + u + 1]; e++) {
      const j = I[e]; if (j <= k || seen[j] === k) continue; seen[j] = k;
      const p = j * 8; if (E[p + 7] || nx * E[p + 4] + nz * E[p + 5] > -.9) continue;
      // the other edge in the frame of this one: s along it, h across the slit
      const cx = E[p] - ax, cz = E[p + 1] - az, ds = E[p + 2] * ux + E[p + 3] * uz, dh = E[p + 2] * nx + E[p + 3] * nz, s0 = cx * ux + cz * uz, h0 = cx * nx + cz * nz, m = dh / ds, s1 = s0 + ds * E[p + 6];
      let lo = Math.max(0, Math.min(s0, s1)), hi = Math.min(L, Math.max(s0, s1));
      if (Math.abs(m) > 1e-6) { const a = s0 - h0 / m, b = s0 + (SLIT - h0) / m; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b)); } else if (h0 < 0 || h0 > SLIT) continue;
      if (hi - lo < .05) continue;
      const A = h0 + (lo - s0) * m, B = h0 + (hi - s0) * m; if (Math.max(A, B) < HAIR) continue;
      // look along the whole length, every 40 cm: only the stretches where nothing (road, ditch, water) crosses the slit are closed
      const hAt = s => h0 + (s - s0) * m, steps = Math.max(1, Math.ceil((hi - lo) / .4));
      const P = (s, h) => [ax + ux * s + nx * h, az + uz * s + nz * h];
      for (let i = 0, from = -1; i <= steps; i++) {
        const s = lo + (hi - lo) * (i + .5) / steps, open = i < steps && !shut(ax + ux * s, az + uz * s, nx, nz, hAt(s));
        if (open && from < 0) from = i;
        if (!open && from >= 0) {
          const s0b = lo + (hi - lo) * from / steps, s1b = lo + (hi - lo) * i / steps; from = -1;
          // a centimetre under both walks, so that no seam is left
          const piece = [[...P(s0b, -.01), ...P(s1b, -.01), ...P(s1b, hAt(s1b) + .01), ...P(s0b, hAt(s0b) + .01)]]; piece.thin = true; polys.push(piece); // the lawn stays under it: ground.js lays it 4 mm higher
        }
      }
    }
  }
  if (polys.length) T.surfaces = [...T.surfaces, { code: 2, polys }];
  return polys.length;
}
