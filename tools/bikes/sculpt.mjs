// Tools to sculpt hard things offline (bicycles, helmets, shoes): smooth unions of blades, balls and boxes are turned into a surface, thinned with their true normals
// and packed into one small file of the parts that move on their own. Runs in node, three.js only for its shapes.
//   const f = blend(.012, blade([...]), ball(...));  const g = surface(f, lo, hi, .002, 9000);  const p = new Part(); p.add(g, MAT.frame); save('x.bin', {frame: p}, {info})
// File: u32 length of the JSON, JSON {parts: {name: [first index, count]}, n, vb, ib, ix, info}, vertices (meshopt, 16 bytes: position /18000 int16 x3, material uint8, bone uint8, normal int8 x3, 0, uv int16 x2), index list
import fs from 'node:fs'; import * as THREE from 'three'; import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; export { THREE };
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

/* ---------- distance fields: {f(x, y, z), m: middle, R: radius of a ball round it} ---------- */
const bounded = (f, m, R) => ({ f, m, R });
/** a blade: a tube of changing section along a curve. rows: {p: [x, y, z], w: half width, f: half depth to the front, b: to the back, t: half width of the tail, up: direction of the front (default: across the curve in the plane of the bicycle)} */
export function blade(rows, { n = 26, closed = false } = {}) {
  const V = a => new THREE.Vector3(...a), curve = new THREE.CatmullRomCurve3(rows.map(r => V(r.p)), closed, 'centripetal'), S = [], k = rows.length - 1, X = new THREE.Vector3(1, 0, 0);
  for (let i = 0; i <= n; i++) {
    const u = i / n * k, a = Math.min(k - 1, Math.floor(u)), t = u - a, q = curve.getPoint(u / k), T = curve.getTangent(u / k), A = rows[a], B = rows[a + 1], mix = (key, d) => { const g = r => r[key] ?? d(r), s = t * t * (3 - 2 * t); return lerp(g(A), g(B), s); };
    let C; if (A.up) C = V(A.up).lerp(V(B.up || A.up), t); else C = new THREE.Vector3().crossVectors(T, X); C.addScaledVector(T, -C.dot(T)).normalize(); const W = new THREE.Vector3().crossVectors(C, T);
    const w = mix('w', () => .01); S.push([q.x, q.y, q.z, T.x, T.y, T.z, C.x, C.y, C.z, W.x, W.y, W.z, w, mix('f', r => r.w), mix('b', r => r.w), mix('t', r => r.w)]);
  }
  const m = [0, 1, 2].map(c => S.reduce((a, s) => a + s[c], 0) / S.length); let R = 0; for (const s of S) R = Math.max(R, Math.hypot(s[0] - m[0], s[1] - m[1], s[2] - m[2]) + Math.max(s[12], s[13], s[14])); const o = new Float64Array(16);
  return bounded((x, y, z) => {
    let best = 1e9, bi = 0, bt = 0; for (let i = 0; i < n; i++) { const a = S[i], b = S[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1), d = (x - a[0] - dx * t) ** 2 + (y - a[1] - dy * t) ** 2 + (z - a[2] - dz * t) ** 2; if (d < best) { best = d; bi = i; bt = t; } }
    const a = S[bi], b = S[bi + 1]; for (let k = 0; k < 16; k++) o[k] = a[k] + (b[k] - a[k]) * bt; const px = x - o[0], py = y - o[1], pz = z - o[2], along = px * o[3] + py * o[4] + pz * o[5], v = px * o[6] + py * o[7] + pz * o[8], u = Math.abs(px * o[9] + py * o[10] + pz * o[11]);
    // the section: the hull of a round nose and a narrower tail
    const w = o[12], tl = Math.min(o[15], w), y1 = o[13] - w, y2 = -(o[14] - tl), h = y1 - y2; let d; if (h <= 1e-5) d = Math.hypot(u, v) - w; else { const q = (w - tl) / h, B = Math.sqrt(Math.max(0, 1 - q * q)), Y = y1 - v, s = Y * B - u * q; d = s < 0 ? Math.hypot(u, Y) - w : s > B * h ? Math.hypot(u, Y - h) - tl : u * B + Y * q - w; /* straight sides between the two circles */ }
    const over = (bi === 0 && bt === 0) || (bi === n - 1 && bt === 1) ? Math.abs(along) : 0; return over > 1e-6 ? (d > 0 ? Math.hypot(d, over) : Math.max(d, over)) : d;
  }, m, R);
}
export const ball = (c, r) => { const [a, b, d] = Array.isArray(r) ? r : [r, r, r]; return bounded((x, y, z) => { const X = x - c[0], Y = y - c[1], Z = z - c[2], k = Math.hypot(X / a, Y / b, Z / d); return k < 1e-6 ? -Math.min(a, b, d) : k * (k - 1) / Math.hypot(X / (a * a), Y / (b * b), Z / (d * d)); }, c, Math.max(a, b, d)); };
/** box with round edges; turn: [rx, ry, rz] */
export function box(c, h, r = .003, turn = [0, 0, 0]) { const q = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...turn))).transpose().elements; return bounded((x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const X = Math.abs(q[0] * x + q[3] * y + q[6] * z) - h[0] + r, Y = Math.abs(q[1] * x + q[4] * y + q[7] * z) - h[1] + r, Z = Math.abs(q[2] * x + q[5] * y + q[8] * z) - h[2] + r; return Math.hypot(Math.max(X, 0), Math.max(Y, 0), Math.max(Z, 0)) + Math.min(0, Math.max(X, Y, Z)) - r; }, c, Math.hypot(...h)); }
/** cylinder between two points */
export function drum(a, b, r, e = .002) { const d = [0, 1, 2].map(i => b[i] - a[i]), L = Math.hypot(...d), n = d.map(v => v / L); return bounded((x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = x * n[0] + y * n[1] + z * n[2], q = Math.sqrt(Math.max(0, x * x + y * y + z * z - t * t)) - r + e, k = Math.abs(t - L / 2) - L / 2 + e; return Math.hypot(Math.max(q, 0), Math.max(k, 0)) + Math.min(0, Math.max(q, k)) - e; }, a.map((v, i) => (v + b[i]) / 2), Math.hypot(L / 2, r)); }
export const field = (f, m = [0, 0, 0], R = 9) => bounded(f, m, R);
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
/** smooth union; far parts are skipped */
export function blend(k, ...l) { l = l.flat(); const m = [0, 1, 2].map(c => l.reduce((a, p) => a + p.m[c], 0) / l.length), R = Math.max(...l.map(p => Math.hypot(p.m[0] - m[0], p.m[1] - m[1], p.m[2] - m[2]) + p.R)); return bounded((x, y, z) => { let d = 1; for (const p of l) { const far = Math.hypot(x - p.m[0], y - p.m[1], z - p.m[2]) - p.R; if (far > d + k) continue; d = smin(d, far > .06 ? far : p.f(x, y, z), k); } return d; }, m, R); }
/** the first without the others, the edge rounded by k */
export const carve = (a, k, ...l) => bounded((x, y, z) => { let d = a.f(x, y, z); for (const p of l.flat()) { if (Math.hypot(x - p.m[0], y - p.m[1], z - p.m[2]) - p.R > .02 - d && d > -.02) continue; d = -smin(-d, p.f(x, y, z), k); } return d; }, a.m, a.R);
export const common = (a, b, k = .002) => bounded((x, y, z) => -smin(-a.f(x, y, z), -b.f(x, y, z), k), a.m, a.R);
/** both sides alike: told for the right one */
export const twin = p => bounded((x, y, z) => p.f(Math.abs(x), y, z), [0, p.m[1], p.m[2]], p.R + Math.abs(p.m[0]));

/* ---------- field → surface ---------- */
export function surface(F, h, tris, { pad = .006, lo, hi, err = .02, weight = .6 } = {}) {
  const f = F.f; if (!lo) { lo = F.m.map(v => v - F.R - pad); hi = F.m.map(v => v + F.R + pad); }
  const N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = N, val = new Float32Array(nx * ny * nz).fill(1), B = 6, reach = h * B * .9 * 1.35;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) { const mid = f(lo[0] + (i + B / 2) * h, lo[1] + (j + B / 2) * h, lo[2] + (k + B / 2) * h), skip = Math.abs(mid) > reach; for (let c = k; c < Math.min(k + B, nz); c++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++) val[(c * ny + b) * nx + a] = skip ? mid : f(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h); }
  const cell = new Map(), pos = [], c = new Float32Array(8), E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], id = (i, j, k) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let neg = 0; for (let q = 0; q < 8; q++) { c[q] = val[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2 & 1))]; if (c[q] < 0) neg++; } if (!neg || neg === 8) continue;
    let x = 0, y = 0, z = 0, n = 0; for (const [a, b] of E) { if ((c[a] < 0) === (c[b] < 0)) continue; const t = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2 & 1) + ((b >> 2 & 1) - (a >> 2 & 1)) * t; n++; } cell.set(id(i, j, k), pos.length / 3); pos.push(lo[0] + (i + x / n) * h, lo[1] + (j + y / n) * h, lo[2] + (k + z / n) * h); }
  const ix = [], at = (i, j, k) => cell.get(id(i, j, k)), quad = (a, b, d, e, flip) => { if (a === undefined || b === undefined || d === undefined || e === undefined) return; if (flip) ix.push(a, d, b, a, e, d); else ix.push(a, b, d, a, d, e); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = val[id(i, j, k)] < 0; if (v !== (val[id(i + 1, j, k)] < 0)) quad(at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k), !v); if (v !== (val[id(i, j + 1, k)] < 0)) quad(at(i - 1, j, k - 1), at(i - 1, j, k), at(i, j, k), at(i, j, k - 1), !v); if (v !== (val[id(i, j, k + 1)] < 0)) quad(at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k), !v); }
  const n = pos.length / 3, P = new Float32Array(pos), G = new Float32Array(n * 3), e = h * .35, grad = (x, y, z) => { const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
  for (let i = 0; i < n; i++) { let [x, y, z] = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]; for (let q = 0; q < 2; q++) { const g = grad(x, y, z), d = clamp(f(x, y, z), -h, h); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; } P.set([x, y, z], i * 3); G.set(grad(x, y, z), i * 3); }
  const [I, er] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(ix), P, 3, G, 3, [weight, weight, weight], null, Math.min(ix.length, tris * 3), err, []);
  const map = new Map(), op = [], on = [], out = []; for (const q of I) { let m = map.get(q); if (m === undefined) { map.set(q, m = map.size); op.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); on.push(G[q * 3], G[q * 3 + 1], G[q * 3 + 2]); } out.push(m); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(op, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(on, 3)); g.setIndex(out); g.userData = { from: ix.length / 3, er }; return g;
}

/* ---------- plain shapes ---------- */
const V3 = a => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
export function rod(a, b, r, r2 = r, seg = 10, caps = true) { const A = V3(a), B = V3(b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2, r, d.length(), seg, 1, !caps); return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize())).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); }
export const tube = (pts, r, seg = 24, rs = 8, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V3), closed, 'centripetal'), seg, r, rs, closed);
export const slab = (w, h, d, at = [0, 0, 0], turn = [0, 0, 0]) => new THREE.BoxGeometry(w, h, d).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn))).translate(...at);
/** profile [[radius, x], …] turned about the axis x; a crease wherever a point is told twice */
export function turned(rows, seg = 24, from = 0, to = Math.PI * 2) { const pos = [], uv = [], ix = [], nr = [], m = rows.length, N = rows.map((r, j) => { const same = q => rows[q] && Math.hypot(rows[q][0] - r[0], rows[q][1] - r[1]) < 1e-9; let a = j - 1, b = j + 1; if (same(a)) a = j; if (same(b)) b = j; const p = rows[Math.max(0, a)], q = rows[Math.min(m - 1, b)], dr = q[0] - p[0], dx = q[1] - p[1], l = Math.hypot(dr, dx) || 1; return [-dr / l, dx / l]; });
  let L = 0; const len = rows.map((r, j) => (j ? L += Math.hypot(r[0] - rows[j - 1][0], r[1] - rows[j - 1][1]) : 0)); for (let i = 0; i <= seg; i++) { const a = lerp(from, to, i / seg), c = Math.cos(a), s = Math.sin(a); rows.forEach((r, j) => { pos.push(r[1], c * r[0], s * r[0]); nr.push(N[j][0], c * N[j][1], s * N[j][1]); uv.push(i / seg, L ? len[j] / L : 0); }); }
  for (let i = 0; i < seg; i++) for (let j = 0; j < m - 1; j++) { if (len[j + 1] - len[j] < 1e-9) continue; const a = i * m + j, b = a + m; if (rows[j][0] > 1e-6) ix.push(a, a + 1, b); if (rows[j + 1][0] > 1e-6) ix.push(a + 1, b + 1, b); } return made(pos, ix, nr, uv); }
export function made(pos, ix, nr = null, uv = null) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (nr) g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); else g.computeVertexNormals(); return g; }
/** a flat plate in the plane of the wheels: outline and holes as [y, z], thickness 2t round x, with its rim; bevel makes the edge catch light */
export function plate(outline, holes, x, t, open = false) { const sh = new THREE.Shape(outline.map(p => new THREE.Vector2(p[0], p[1]))); for (const h of holes) sh.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))); const g = new THREE.ExtrudeGeometry(sh, { depth: 2 * t, bevelEnabled: false, curveSegments: 1 }), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const [a, b, c] = [p.getX(i), p.getY(i), p.getZ(i)], [d, e, f] = [n.getX(i), n.getY(i), n.getZ(i)]; p.setXYZ(i, x - t + c, a, b); n.setXYZ(i, f, d, e); } g.deleteAttribute('uv'); return weld(g, open && x - t + 1e-6); }
/** below: triangles that lie at x < below altogether are left out (a face nobody sees) */
function weld(g, below = false) { const p = g.attributes.position, n = g.attributes.normal, map = new Map(), pos = [], nr = [], ix = [], c = g.index ? g.index.count : p.count; for (let i = 0; i < c; i++) { if (below !== false && i % 3 === 0) { const w = [0, 1, 2].map(j => p.getX(g.index ? g.index.getX(i + j) : i + j)); if (Math.max(...w) < below) { i += 2; continue; } } const q = g.index ? g.index.getX(i) : i, k = [p.getX(q), p.getY(q), p.getZ(q), n.getX(q), n.getY(q), n.getZ(q)].map(v => Math.round(v * 2e4)).join(); let m = map.get(k); if (m === undefined) { map.set(k, m = map.size); pos.push(p.getX(q), p.getY(q), p.getZ(q)); nr.push(n.getX(q), n.getY(q), n.getZ(q)); } ix.push(m); } return made(pos, ix, nr); }
export const mirror = g => { const c = g.clone(), p = c.attributes.position, n = c.attributes.normal; for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); } const x = c.index.array; for (let i = 0; i < x.length; i += 3) { const t = x[i + 1]; x[i + 1] = x[i + 2]; x[i + 2] = t; } return c; };
export const both = g => [g, mirror(g)];

/* ---------- collecting and packing ---------- */
export class Part {
  constructor() { this.p = []; this.n = []; this.m = []; this.b = []; this.uv = []; this.i = []; }
  /** uv in −8 … 8; mat: a number or (x, y, z) → number is not allowed inside a triangle: give parts of another material as shapes of their own */
  add(g, mat, bone = 0, uv = null) { if (Array.isArray(g)) { for (const q of g) this.add(q, mat, bone, uv); return this; } if (!g.attributes.normal) g.computeVertexNormals(); const was = this.i.length, o = this.p.length / 3, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = [p.getX(i), p.getY(i), p.getZ(i)]; this.p.push(...a); this.n.push(n.getX(i), n.getY(i), n.getZ(i)); this.m.push(mat); this.b.push(bone); this.uv.push(...(uv ? uv(...a, u ? u.getX(i) : 0, u ? u.getY(i) : 0) : u ? [u.getX(i), u.getY(i)] : [0, 0])); } const c = g.index ? g.index.count : p.count, at = i => (g.index ? g.index.getX(i) : i), P = this.p, N = this.n;
    for (let i = 0; i < c; i += 3) { const [a, b, d] = [at(i) + o, at(i + 1) + o, at(i + 2) + o], [A, B, D] = [a * 3, b * 3, d * 3], ux = P[B] - P[A], uy = P[B + 1] - P[A + 1], uz = P[B + 2] - P[A + 2], vx = P[D] - P[A], vy = P[D + 1] - P[A + 1], vz = P[D + 2] - P[A + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; if (x * x + y * y + z * z < 1e-18) continue; // the outside is where the normals look
      const s = x * (N[A] + N[B] + N[D]) + y * (N[A + 1] + N[B + 1] + N[D + 1]) + z * (N[A + 2] + N[B + 2] + N[D + 2]); if (s >= 0) this.i.push(a, b, d); else this.i.push(a, d, b); } this.by ??= {}; this.by[mat] = (this.by[mat] || 0) + (this.i.length - was) / 3; return this; }
  get tris() { return this.i.length / 3; }
}
export function save(file, parts, info = {}) {
  const vtx = [], ix = [], P = {}, map = new Map(), buf = new ArrayBuffer(16), d = new DataView(buf), u8 = new Uint8Array(buf);
  for (const [name, p] of Object.entries(parts)) { const from = ix.length; for (const i of p.i) { for (let c = 0; c < 3; c++) { d.setInt16(c * 2, clamp(Math.round(p.p[i * 3 + c] * 18000), -32768, 32767), true); d.setInt8(8 + c, Math.round(clamp(p.n[i * 3 + c], -1, 1) * 127)); } d.setUint8(6, p.m[i]); d.setUint8(7, p.b[i]); d.setInt8(11, 0); for (let c = 0; c < 2; c++) d.setInt16(12 + c * 2, clamp(Math.round(p.uv[i * 2 + c] * 4000), -32768, 32767), true); const k = u8.join(); let m = map.get(name + k); if (m === undefined) { map.set(name + k, m = vtx.length); vtx.push(u8.slice()); } ix.push(m); } P[name] = [from, ix.length - from]; }
  const [re, n] = [new Uint32Array(vtx.length).fill(0xffffffff), vtx.length]; let next = 0; const out = Uint32Array.from(ix, i => (re[i] === 0xffffffff ? re[i] = next++ : re[i])), vb = new Uint8Array(n * 16); vtx.forEach((v, i) => vb.set(v, re[i] * 16));
  const ev = MeshoptEncoder.encodeVertexBuffer(vb, n, 16), ei = MeshoptEncoder.encodeIndexBuffer(new Uint8Array(out.buffer), out.length, 4), pad = b => { const r = new Uint8Array(Math.ceil(b.length / 4) * 4); r.set(b); return r; }, h = Buffer.from(JSON.stringify({ parts: P, n, vb: ev.length, ib: ei.length, ix: out.length, info })), hp = Buffer.alloc((4 - (h.length + 4) % 4) % 4, 32), l = Buffer.alloc(4); l.writeUInt32LE(h.length + hp.length);
  fs.writeFileSync(file, Buffer.concat([l, h, hp, pad(ev), pad(ei)])); return { tris: out.length / 3, verts: n, kb: fs.statSync(file).size / 1024, parts: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, v[1] / 3])) };
}
