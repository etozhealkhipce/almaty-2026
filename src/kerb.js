// Kerb stones, lips of ditches, steps and caps of walls as single worn stones. ONE function for everybody, no three; runs in the worker, in the page and in node.
//   stone(id, i, wear)                   what has become of the i-th stone of a kerb: lift, lean, shift, chips. Two stones side by side never have the same damage
//   kerbStones({...}, quad)              a whole run of them as quads for whoever builds his own mesh (the square of the cathedral)
//   packEdges(list, …)                   worker: edges of a tile sorted into cells of 8 m          stonesIn(data, …)   page: the near stones of one cell
//   liftAt(data, x, z)                   how much lower than drawn from afar the stone under a wheel lies, only when it is more than a centimetre, never higher: no kerb stops who passed before
// From afar a kerb is a bar (city/ground.js, ground.js). Near the eye kerb-view.js draws the stones instead: every corner has its place on the bar and an offset that grows as one comes near.
// The body is closed by construction: a joint is a section that lies deeper, not a hole.
import {nearCuts,lowered} from './city/crossings.js';
/** the concrete stone round a lawn (src/edges.js): how wide, its top and the foot of its front over the terrain, how far one may stand up */
export const GARDEN = { w: .08, top: .165, foot: .10, cap: .025 };
export const KCELL = 8, KNEAR = 20, KEND = 19, KFADE = [11, 18.5], OFF = .064;              // cell of the grid; how far cells are made; where the bar begins; where the stones grow; metres of a full offset
/** shared with the materials of the bars: x, z of the eye and how far the stones are really there. Bars tell themselves by a normal of length .8 */
export const kerbing = { uKerb: { value: { x: 0, y: 0, z: 0 } } }, BAR = .8;
const KERB_VERT = ['varying float vBar;varying vec2 vBarW;', 'vBar=step(length(normal),.9);vBarW=(modelMatrix*vec4(position,1.)).xz;'], KERB_FRAG = ['varying float vBar;varying vec2 vBarW;uniform vec3 uKerb;', 'if(vBar>.5&&distance(vBarW,uKerb.xy)<uKerb.z)discard;'];
/** a material of the bars leaves out what the stones draw */
export const barMaterial = s => { s.uniforms.uKerb = kerbing.uKerb; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + KERB_VERT[0]).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + KERB_VERT[1]); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + KERB_FRAG[0]).replace('#include <map_fragment>', KERB_FRAG[1] + '\n#include <map_fragment>'); };
const { floor, max, min, round, sqrt, exp } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hash = (a, b, k) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** wear 0 … 1: a renewed avenue has .3, a small street .65, an old yard 1. T: [place along the stone 0…1, how far the upper edge is broken down, how far in, joint] */
export function stone(id, i, wear) {
  const r = k => hash(id, i, k), w = clamp(wear, 0, 1), sunk = r(2) < .15 * w, g = .008 + .016 * r(9) * w, d0 = .007 + .007 * w * r(10), n0 = .010 + .010 * w;
  const lift = sunk ? -.012 - .010 * r(3) : (r(3) - .5) * .016 * w, lean = (r(4) - .5) * .018 * w, far = r(5) < .16 * w ? (r(5) * 97 % 1 < .5 ? -1 : 1) * (.014 + .016 * r(6)) : (r(6) - .5) * .016 * w, turn = (r(7) - .5) * .020 * w;
  const T = [[g, d0, n0, 0]], hit = r(8) < .08 + .42 * w, k = floor(r(11) * 3), b = .019 + .012 * r(12), e = .034 + .044 * r(13), l = .10 + .20 * r(14), m = .3 + .4 * r(15);
  // even and odd stones break in different ways
  if (hit) { if (i & 1) { if (k === 0) T.push([1 - g - l, d0, n0, 0], [1 - g - l * .4, b * .6, e * .8, 0], [1 - g, b, e, 0]); else if (k === 1) T.push([m - .16, d0, n0, 0], [m - .12, b * .7, e * .6, 0], [m - .07, d0, n0, 0], [m + .13, d0, n0, 0], [m + .18, b * .8, e * .5, 0], [m + .22, d0, n0, 0]); else T.push([m - .012, d0, n0, 0], [m, .022, .024, .6], [m + .012, d0 + .003, n0, 0]); }
    else { if (k === 0) { T[0] = [g, b, e, 0]; T.push([g + l * .55, b * .7, e * .7, 0], [g + l, d0, n0, 0]); } else if (k === 1) T.push([m - l, d0, n0, 0], [m - l * .5, b * .8, e, 0], [m + l * .3, b, e * .7, 0], [m + l, d0, n0, 0]); else { T[0] = [g, b * .7, e * .6, 0]; T.push([g + .06, d0, n0, 0], [.93 - g, d0, n0, 0]); } } }
  if (T.at(-1)[0] < .97 - g) T.push([1 - g, hit && !(i & 1) && k === 2 ? b * .8 : d0, hit && !(i & 1) && k === 2 ? e * .8 : n0, 0]);
  return { lift, lean, o0: far - turn, o1: far + turn, T, tone: .88 + .22 * r(16) - (r(17) < .08 ? .1 : 0), green: r(18) < .35 * w ? 1 : 0, g };
}
const JOINT = [0, .027, .024, 1];
/** the five corners of a section: [in, up] on the bar and what is moved there; W: width of the stone, y1: its top; low: nothing may lie deeper, the lawn behind is a sheet */
function section(S, t, drop, inset, joint, W, y1, y0, o, cap = .010) {
  const out = S ? min(-.005, S.o0 + (S.o1 - S.o0) * t - .012) : 0, li = S ? S.lift : 0, le = S ? S.lean : 0, lowF = .139 - y1, lowT = .143 - y1; o.length = 0;
  o.push(0, y0, out, 0, 0, y1, out + (joint ? .02 * joint : 0), min(cap - .002, max(lowF, li + le - drop)), 0, y1, max(-.03, out) + inset, min(cap, max(lowT, li + le - .001 - (joint ? .02 * joint : 0))), W, y1, out, min(cap, max(lowT, li - le - (joint ? .02 * joint : 0))), W, y1 - .07, out, 0); return o; }

/** a run of stones along A → B with `into` = unit vector to the lawn. quad(a, b, c, d) gets corners [x, height over the terrain, z] in order; wound so that they look out if A → B has the lawn on its right (turn: the other way) */
export function kerbStones({ A, B, into, id = 0, wear = .65, top = .165, foot = 0, width = .17, turn = false }, quad) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = max(1, round(L)), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, o = []; let last = null;
  const put = (s, S, t, d, e, j) => { section(S, t, d, e, j, width, .165, 0, o); const P = []; for (let k = 0; k < 20; k += 4) { const w = o[k] + o[k + 2], y = k === 0 ? foot : top - .165 + o[k + 1] + o[k + 3]; P.push([A[0] + ux * s + into[0] * w, y, A[1] + uz * s + into[1] * w]); } if (last) for (let k = 0; k < 4; k++) { const q = [last[k], P[k], P[k + 1], last[k + 1]]; quad(...(turn ? [q[1], q[0], q[3], q[2]] : q)); } last = P; };
  for (let i = 0; i < n; i++) { const S = stone(id, i, wear); put(L * i / n, null, 0, JOINT[1], JOINT[2], 1); for (const [t, d, e, j] of S.T) put(L * (i + t) / n, S, t, d, e, j); } put(L, null, 0, JOINT[1], JOINT[2], 1); }

// ---------------------------------------------------------------- edges of a tile
/** collects edges in the order in which they are drawn and joins them to chains. kind 0 kerb, 1 lip of a ditch, 4 garden kerb */
export class Edges { constructor() { this.a = []; this.first = 0; this.s = 0; this.steps = []; }
  add(ax, az, bx, bz, kind, flip) { const a = this.a, n = a.length, f = kind + (flip ? 2 : 0), L = Math.hypot(bx - ax, bz - az); if (L < .02) return; if (!n || a[n - 6] !== ax || a[n - 5] !== az || a[n - 1] !== f) { this.close(); this.first = n / 8; } a.push(ax, az, bx, bz, this.s, 0, this.first, f); this.s += L; }
  close() { const a = this.a; for (let k = this.first * 8; k < a.length; k += 8) a[k + 5] = this.s; this.first = a.length / 8; this.s = 0; } }
const grid = (n, box, nx, nz) => { const c = new Uint32Array(nx * nz + 1), each = f => { for (let k = 0; k < n; k++) { const [x0, z0, x1, z1] = box(k); for (let j = max(0, floor(z0 / KCELL)); j <= min(nz - 1, floor(z1 / KCELL)); j++) for (let i = max(0, floor(x0 / KCELL)); i <= min(nx - 1, floor(x1 / KCELL)); i++) f(j * nx + i, k); } }; each(q => c[q + 1]++); for (let q = 0; q < nx * nz; q++) c[q + 1] += c[q]; const I = new Uint32Array(c[nx * nz]), at = c.slice(); each((q, k) => { I[at[q]++] = k; }); return [c, I]; };
/** list: Edges; X, Z: corner of the field in the world; w, h: its size; wearOf(x, z, nx, nz, kind): 0 … 1 */
export function packEdges(list, X, Z, w, h, wearOf) {
  list.close(); const E = new Float32Array(list.a), n = E.length / 8, S = new Float32Array(list.steps), m = S.length / 16, W = new Uint8Array(n), nx = Math.ceil(w / KCELL), nz = Math.ceil(h / KCELL), b = [0, 0, 0, 0];
  for (let k = 0; k < n; k++) { const o = k * 8, dx = E[o + 2] - E[o], dz = E[o + 3] - E[o + 1], L = sqrt(dx * dx + dz * dz) || 1, g = E[o + 7] & 2 ? -1 : 1; W[k] = 255 * wearOf(E[o] + dx / 2, E[o + 1] + dz / 2, -dz / L * g, dx / L * g, E[o + 7] & 1); }
  const [c, I] = grid(n, k => { const o = k * 8; b[0] = min(E[o], E[o + 2]) - .2; b[1] = min(E[o + 1], E[o + 3]) - .2; b[2] = max(E[o], E[o + 2]) + .2; b[3] = max(E[o + 1], E[o + 3]) + .2; return b; }, nx, nz), [sc, sI] = grid(m, k => { const o = k * 16; b[0] = b[2] = S[o]; b[1] = b[3] = S[o + 1]; return b; }, nx, nz);
  return { E, W, c, I, S, sc, sI, nx, nz, X, Z, cuts: list.cuts }; }
export const idOf = (D, first) => { const o = first * 8; return round((D.E[o] + D.X) * 20) * 7919 + round((D.E[o + 1] + D.Z) * 20) * 104729 | 0; };

/** a garden kerb has no foundation: every row lies at a height of its own, single stones have gone down or stand out */
export const garden = (S, id) => { S.lift = clamp(S.lift * 1.7 + (hash(id, 7, 3) - .45) * .026, -.026, GARDEN.cap); return S; };
/** the stones of one cell of 8 m; u, v: its number in the world (x / 8). y(x, z): terrain; ox, oz: where the coordinates of the mesh begin. null: nothing there
 *  pos: place on the bar · off (Int8): offset in OFF metres · uv · tint (Uint8): tone, sand, green, brightness of a step or cap, 0 for a kerb · idx */
export function stonesIn(D, u, v, y, ox, oz) {
  const i0 = floor((u * KCELL - D.X) / KCELL), j0 = floor((v * KCELL - D.Z) / KCELL); if (i0 < 0 || j0 < 0 || i0 >= D.nx || j0 >= D.nz) return null; const q = j0 * D.nx + i0; if (D.c[q] === D.c[q + 1] && D.sc[q] === D.sc[q + 1]) return null;
  const { E, X, Z } = D, pos = [], off = [], uv = [], tint = [], idx = [], done = new Set(), x0 = u * KCELL - X, z0 = v * KCELL - Z, o = []; let n = 0;
  const vert = (x, h, z, dx, dy, dz, s, t, a, b, c, d) => { pos.push(x + X - ox, h, z + Z - oz); off.push(clamp(round(dx / OFF * 127), -127, 127), clamp(round(dy / OFF * 127), -127, 127), clamp(round(dz / OFF * 127), -127, 127), 0); uv.push(s, t); tint.push(clamp(a * 160, 0, 255), b * 255, c * 255, d * 255); return n++; };
  const strip = m => { for (let k = 0; k < m - 1; k++) { const a = n - 2 * m + k, b = n - m + k; idx.push(a, b, b + 1, a, b + 1, a + 1); } };
  for (let e = D.c[q]; e < D.c[q + 1]; e++) { const k0 = D.I[e], b = k0 * 8, total = E[b + 5], first = E[b + 6], fl = E[b + 7], N = max(1, round(total)), l = total / N, kind = fl & 1, G = fl & 4, W = G ? GARDEN.w : kind ? .13 : .17, y1 = G ? GARDEN.top : kind ? .17 : .165, y0 = G ? GARDEN.foot : kind ? -.42 : 0, sg = fl & 2 ? 1 : -1, L0 = Math.hypot(E[b + 2] - E[b], E[b + 3] - E[b + 1]);
    for (let i = floor(E[b + 4] / l); i <= min(N - 1, floor((E[b + 4] + L0) / l)); i++) { const key = first * 65536 + i; if (done.has(key)) continue; done.add(key);
      let k = k0; const mid = (i + .5) * l, go = s => { while (k > first && E[k * 8 + 4] > s) k--; while (k * 8 + 12 < E.length && E[k * 8 + 14] === first && E[k * 8 + 12] <= s) k++; return k; };
      go(mid); { const a = k * 8, L = Math.hypot(E[a + 2] - E[a], E[a + 3] - E[a + 1]), t = (mid - E[a + 4]) / L, x = E[a] + (E[a + 2] - E[a]) * t, z = E[a + 1] + (E[a + 3] - E[a + 1]) * t; if (x < x0 || z < z0 || x >= x0 + KCELL || z >= z0 + KCELL) continue; }
      const id = idOf(D, first), S = G ? garden(stone(id, i, D.W[k] / 255), id) : stone(id, i, D.W[k] / 255), put = (s, c, t, d, inset, j) => {
        go(s); const a = k * 8, L = Math.hypot(E[a + 2] - E[a], E[a + 3] - E[a + 1]), ex = (E[a + 2] - E[a]) / L, ez = (E[a + 3] - E[a + 1]) / L, w = clamp(s - E[a + 4], 0, L), x = E[a] + ex * w, z = E[a + 1] + ez * w, h = y(x + X, z + Z); let nx = -ez * sg, nz = ex * sg, m = 1;
        // where the edge bends both stones meet on the bisector
        if (w < .002 && k > first) { const p = a - 8, M = Math.hypot(E[p + 2] - E[p], E[p + 3] - E[p + 1]), mx = nx - (E[p + 3] - E[p + 1]) / M * sg, mz = nz + (E[p + 2] - E[p]) / M * sg, r = Math.hypot(mx, mz); if (r > .5) { m = min(1.6, 2 / r); nx = mx / r; nz = mz / r; } }
        section(c, t, d, inset, j, W, y1, y0, o, G ? GARDEN.cap : .010);
        if (D.cuts) {
          const px = D.absolute ? x + X : x, pz = D.absolute ? z + Z : z, L = nearCuts(D.cuts, px, pz);
          if (L) for (let g = 4; g < 20; g += 4) {
            const r = o[g] * m, top = lowered(L, px + nx * r, pz + nz * r, y1);
            if (top < y1) { o[g + 1] = g === 16 ? max(y0, top - .07) : top; o[g + 3] *= top / y1; }
          }
        }
        let per = 0; for (let g = 0; g < 20; g += 4) { if (g) per += Math.hypot(o[g] - o[g - 4], o[g + 1] - o[g - 3]) || .01; const wi = o[g] * m, wo = o[g + 2] * m; vert(x + nx * wi, h + o[g + 1], z + nz * wi, nx * wo, o[g + 3], nz * wo, (s % 64) * .5, per * .5, (g ? 1 : kind ? .18 : .72) * S.tone * (g > 0 && g < 12 && d > .0145 && !j ? 1.18 : 1), j, S.green * j, 0); } };
      const T = S.T, cuts = []; let c = k; while (c > first && E[c * 8 + 4] > i * l) c--; for (c++; c * 8 < E.length && E[c * 8 + 6] === first && E[c * 8 + 4] < (i + 1) * l - .002; c++) if (E[c * 8 + 4] > i * l + .002) cuts.push(E[c * 8 + 4] / l - i);
      put(i * l, null, 0, JOINT[1], JOINT[2], i ? 1 : .3); if (!i) idx.push(n - 5, n - 4, n - 3, n - 5, n - 3, n - 2, n - 5, n - 2, n - 1); let p = [0, JOINT[1], JOINT[2], 0]; const row = t => { while (cuts.length && cuts[0] < t[0]) { const f = cuts.shift(), r = (f - p[0]) / (t[0] - p[0] || 1); put((i + f) * l + 1e-4, S, f, p[1] + (t[1] - p[1]) * r, p[2] + (t[2] - p[2]) * r, 0); strip(5); } put((i + t[0]) * l, S, t[0], t[1], t[2], t[3]); strip(5); p = t; };
      for (const t of T) row(t); while (cuts.length) { const f = cuts.shift(); put((i + f) * l + 1e-4, S, f, JOINT[1], JOINT[2], 0); strip(5); } k = min(k, E.length / 8 - 1); put((i + 1) * l - 1e-4, null, 1, JOINT[1], JOINT[2], i < N - 1 ? 1 : .3); strip(5); if (i === N - 1) idx.push(n - 5, n - 3, n - 4, n - 5, n - 2, n - 3, n - 5, n - 1, n - 2); } }
  for (let e = D.sc[q]; e < D.sc[q + 1]; e++) ledge(D.S, D.sI[e] * 16);
  if (!n) return null; return { n, pos: new Float32Array(pos), off: new Int8Array(off), uv: new Float32Array(uv), tint: new Uint8Array(tint), idx: new Uint32Array(idx) };

  /** a step or the cap of a wall. The box from afar is SHRINK lower than it was built; the stone lies round it like a skin and is as high as it should be.
   *  16 numbers: x, z of the middle, unit vector along the edge, unit vector to the front, half length, half depth, height of the top, its slope along and to the front, height of the front, 0 step 1 cap, wear, brightness of the box (green, linear), – */
  function ledge(A, a) {
    const x = A[a], z = A[a + 1], ux = A[a + 2], uz = A[a + 3], fx = A[a + 4], fz = A[a + 5], hu = A[a + 6], hv = A[a + 7], top = A[a + 8], gu = A[a + 9], gv = A[a + 10], H = A[a + 11], cap = A[a + 12] === 1, wear = A[a + 13], light = A[a + 14], id = round((x + X) * 50) * 7919 + round((z + Z) * 50) * 104729 | 0, r = (i, k) => hash(id, i, k), m = cap ? 6 : 4;
    const P = (t, v, h, du, dv, dy, s, per, tone, sand) => vert(x + ux * t + fx * v, top + gu * t + gv * v + h, z + uz * t + fz * v, ux * du + fx * dv, dy, uz * du + fz * dv, s, per, tone, sand, 0, light);
    const row = (t, end, d, inset, d2, i2, j) => { const dip = cap ? 0 : (.004 + .012 * wear) * exp(-((t / min(.42, hu * .6)) ** 2)), up = SHRINK - dip - .010 * j, du = end * .012, deep = (h, n) => min(h, (up - .002) / max(.2, 1 - .012 / n)), // the box inside must not come through
       s = (t + hu) * .5, tone = 1 - .16 * (dip / .02);
      d = deep(d, inset); d2 = deep(d2, i2); P(t, hv, -H, du, .012, 0, s, 0, cap ? .86 : .78, 0); P(t, hv, 0, du, .012 - .008 * j, up - d, s, H * .5, tone * (d > .013 ? 1.2 : 1), j); P(t, hv, 0, du, .012 - inset, up, s, H * .5 + .01, tone * (d > .013 ? 1.2 : 1), j);
      if (cap) { P(t, -hv, 0, du, -.012 + i2, up, s, H * .5 + hv, 1, j); P(t, -hv, 0, du, -.012 + .008 * j, up - d2, s, H * .5 + hv + .01, 1, j); P(t, -hv, -H, du, -.012, 0, s, H + hv, .86, 0); } else P(t, -hv, 0, du, 0, up + dip * .6, s, H * .5 + hv, .80, j); };
    const L = 2 * hu, k = max(3, round(L / (cap ? .4 : .28))), slab = cap ? max(1, round(L / 1.5)) : 1; let first = true; const back = (t, end) => P(t, -hv, -H, end * .012, 0, 0, (t + hu) * .5, 0, .86, 0); if (!cap) back(-hu, -1);
    const go = (t, end, ...w) => { row(t, end, ...w); if (first) { first = false; for (let g = 1; g < m - 1; g++) idx.push(n - m, n - m + g, n - m + g + 1); if (!cap) idx.push(n - m, n - 1, n - m - 1); } else strip(m); };
    let was = -1; for (let i = 0; i <= k; i++) { const t = -hu + L * i / k, end = i === 0 ? -1 : i === k ? 1 : 0; let c = r(i, 1) < .03 + .13 * wear ? 1 + floor(r(i, 2) * 3) : 0; if (c && c === was) c = c % 3 + 1; was = c; // never the same chip twice in a row
      const d = c === 0 ? .004 : .009 + .007 * c * r(i, 3), s = c === 0 ? .006 : .012 + .010 * c * r(i, 4), h2 = r(i, 5) < .05 + .15 * wear, d2 = h2 ? .01 + .02 * r(i, 6) : .004, i2 = h2 ? .015 + .03 * r(i, 7) : .007;
      if (cap && end === 0 && i % max(2, round(k / slab)) === 0) { go(t - .012, 0, .005, .008, .005, .008, 0); go(t, 0, .02, .02, .02, .02, 1); go(t + .012, 0, .005, .008, .005, .008, 0); continue; }
      if (c && !end) { const l = min(.045, L / k * .3); go(t - l, 0, .004, .007, .004, .007, 0); go(t, 0, d, s, d2, i2, 0); go(t + l * .7, 0, .004, .007, .004, .007, 0); } else go(t, end, d, s, d2, i2, 0); }
    for (let g = 1; g < m - 1; g++) idx.push(n - m, n - m + g + 1, n - m + g); if (!cap) { back(hu, 1); idx.push(n - 1 - m, n - 1, n - 2); } }
}
export const SHRINK = .022;
/** x, z in the coordinates of the field */
export function liftAt(D, x, z) {
  const i = floor(x / KCELL), j = floor(z / KCELL); if (i < 0 || j < 0 || i >= D.nx || j >= D.nz) return 0; const q = j * D.nx + i, E = D.E;
  for (let e = D.c[q]; e < D.c[q + 1]; e++) { const k = D.I[e], a = k * 8; if (E[a + 7] & 4) continue; /* a garden kerb: topAt() of src/edges.js */ const dx = E[a + 2] - E[a], dz = E[a + 3] - E[a + 1], L = sqrt(dx * dx + dz * dz), px = x - E[a], pz = z - E[a + 1], s = (px * dx + pz * dz) / L; if (s < 0 || s > L) continue; const w = (px * -dz + pz * dx) / L * (E[a + 7] & 2 ? 1 : -1); if (w < -.002 || w > (E[a + 7] & 1 ? .132 : .172)) continue;
    const N = max(1, round(E[a + 5])), S = stone(idOf(D, E[a + 6]), min(N - 1, floor((E[a + 4] + s) / E[a + 5] * N)), D.W[k] / 255); return S.lift < -.01 ? S.lift : 0; }
  return 0; }
