// The rider: a skeleton of 36 bones, poses written as numbers and solved with IK, so hands really hold the bars. His body is a ready-made one
// (hero-body.js, baked on to these bones by tools/people/hero.mjs); when its files do not come, the old one is sculpted here instead
// (signed distance fields, surfaced, folded and weighted), so that there is always a rider.
import * as THREE from 'three'; import {castAs} from './depth.js';
import { MeshoptSimplifier } from 'meshoptimizer';
import { leg as gaitLeg, cadence, strideAt, ankleAt } from './gait.js';
import { CLIPS, loadClips, sample } from './clips.js';
import { createMotion, createInertia, pace } from './motion.js';
import { fetchBody, bodyWithin } from './hero-body.js';
import { FIT, fitOf } from './fit.js';
import { BODY, loadBody, createBody } from './body.js';
import { gait } from './stride.js';
import { PARTS, fit as jointed } from './doll.js';
import { lit } from './garage/lamp.js';
await MeshoptSimplifier.ready;

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sat = v => clamp(v, 0, 1), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { v = sat((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const h = (a, b, c) => hash(i + a, j + b, k + c);
  return lerp(lerp(lerp(h(0, 0, 0), h(1, 0, 0), u), lerp(h(0, 1, 0), h(1, 1, 0), u), v), lerp(lerp(h(0, 0, 1), h(1, 0, 1), u), lerp(h(0, 1, 1), h(1, 1, 1), u), v), w) * 2 - 1;
}
const col = h => new THREE.Color(h);

/* ================= skeleton ================= */
// bind pose: standing, facing -z, arms held 30 degrees out; his right is +x
const AD = .5, AY = -Math.sqrt(1 - AD * AD);                     // bind direction of the arms
const HD = .012;                                                     // the head is sculpted HD higher and then set down: a shorter neck
const PCY = 1.175, PCZ = .247, PSX = .415, PSY = .43, PSZ = .255;
const SHX = .185, SH = s => V(s * SHX, 1.425, .012), UA = .29, FA = .262;
const EL = s => SH(s).add(V(s * AD, AY, 0).multiplyScalar(UA)), WR = s => EL(s).add(V(s * AD, AY, 0).multiplyScalar(FA));
const HIP = .95, THIGH = .432, SHIN = .43, ANKLE = .09;
const HANDF = s => V(s * AD, AY, 0), HANDP = s => V(s * AY, -AD, 0); // fingers, palm (faces the body)
const HANDW = s => HANDF(s).cross(HANDP(s)).multiplyScalar(s);        // towards the thumb (-z for both)
const handPt = (s, u, v, w) => WR(s).addScaledVector(HANDF(s), u).addScaledVector(HANDP(s), v).addScaledVector(HANDW(s), w);

const BONES = [], B = {};
const bone = (name, parent, pos) => { B[name] = BONES.length; BONES.push({ name, parent, pos }); };
bone('root', null, V()); bone('hips', 'root', V(0, HIP + .01, .005)); bone('spine', 'hips', V(0, 1.05, .012)); bone('mid', 'spine', V(0, 1.17, .014)); bone('chest', 'mid', V(0, 1.30, .012));
bone('pack', 'chest', V(0, 1.40, .125)); bone('neck', 'chest', V(0, 1.47, .016)); bone('head', 'neck', V(0, 1.565 - HD, .006)); bone('jaw', 'head', V(0, 1.622 - HD, -.004)); bone('lids', 'head', V(0, 1.662 - HD, -.068));
for (const [n, s] of [['L', -1], ['R', 1]]) {
  bone('clav' + n, 'chest', V(s * .035, 1.415, .005)); bone('arm' + n, 'clav' + n, SH(s)); bone('fore' + n, 'arm' + n, EL(s)); bone('hand' + n, 'fore' + n, WR(s));
  bone('thumb1' + n, 'hand' + n, handPt(s, .028, .006, .026)); bone('thumb2' + n, 'thumb1' + n, handPt(s, .062, .016, .047));
  bone('index1' + n, 'hand' + n, handPt(s, .09, 0, .024)); bone('index2' + n, 'index1' + n, handPt(s, .128, 0, .025));
  bone('rest1' + n, 'hand' + n, handPt(s, .09, 0, -.012)); bone('rest2' + n, 'rest1' + n, handPt(s, .128, 0, -.014));
  bone('thigh' + n, 'hips', V(s * .092, HIP, .005)); bone('shin' + n, 'thigh' + n, V(s * .104, HIP - THIGH, 0)); bone('foot' + n, 'shin' + n, V(s * .112, ANKLE, .012));
}
for (const [n, s] of [['L', -1], ['R', 1]]) bone('toe' + n, 'foot' + n, V(s * .112, .017, -.126));
/** the fingers of a hand, each of three joints as they are recorded; 'rest' is the middle one: the grip on the bars tells thumb, index and rest, and the ring and little finger follow it */
export const FINGERS = ['thumb', 'index', 'rest', 'ring', 'pink'];
for (const [n, s] of [['L', -1], ['R', 1]]) { bone('tw' + n, 'fore' + n, EL(s)); /* the forearm turns with the palm, all of it at the wrist and nothing at the elbow */ bone('thumb3' + n, 'thumb2' + n, handPt(s, .084, .02, .056)); bone('index3' + n, 'index2' + n, handPt(s, .151, 0, .0265)); bone('rest3' + n, 'rest2' + n, handPt(s, .156, 0, .0038));
  bone('ring1' + n, 'hand' + n, handPt(s, .09, 0, -.0165)); bone('ring2' + n, 'ring1' + n, handPt(s, .127, 0, -.0173)); bone('ring3' + n, 'ring2' + n, handPt(s, .153, 0, -.0178)); bone('pink1' + n, 'hand' + n, handPt(s, .09, 0, -.0345)); bone('pink2' + n, 'pink1' + n, handPt(s, .12, 0, -.0362)); bone('pink3' + n, 'pink2' + n, handPt(s, .138, 0, -.0373)); }
// all of these last, so that what was weighted to the 36 before stays right: a cycling shoe does not bend

/* ================= signed distance sculpting ================= */
// cone: a round segment from a (radius ra) to b (radius rb); ell: ellipsoid. k: blend radius; sub: carve; bone: which bone owns it
const cone = (a, b, ra, rb, o = {}) => ({ a, b, ra, rb, k: .02, ...o });
const ell = (c, r, o = {}) => ({ c, r, k: .02, ...o });
function primD(p, x, y, z) {
  if (p.c) {
    const dx = x - p.c[0], dy = y - p.c[1], dz = z - p.c[2], r = p.r, k0 = Math.hypot(dx / r[0], dy / r[1], dz / r[2]);
    if (k0 < 1e-6) return -Math.min(r[0], r[1], r[2]);
    return k0 * (k0 - 1) / Math.hypot(dx / (r[0] * r[0]), dy / (r[1] * r[1]), dz / (r[2] * r[2]));
  }
  const a = p.a, b = p.b, bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = sat((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (p.ra + (p.rb - p.ra) * t);
}
function fieldOf(prims) {
  for (const p of prims) { // a bounding ball lets the far primitives be skipped
    if (p.c) { p.m = p.c; p.R = Math.max(...p.r); } else { p.m = [0, 1, 2].map(i => (p.a[i] + p.b[i]) / 2); p.R = Math.hypot(...[0, 1, 2].map(i => p.b[i] - p.a[i])) / 2 + Math.max(p.ra, p.rb); }
  }
  return (x, y, z) => {
    let d = 1;
    for (let i = 0; i < prims.length; i++) {
      const p = prims[i], k = p.k, m = p.m, reach = p.R + (p.sub ? k - d : d + k);
      if (reach < 0 || (x - m[0]) ** 2 + (y - m[1]) ** 2 + (z - m[2]) ** 2 > reach * reach * 1.3) continue;
      let e = primD(p, x, y, z);
      if (p.sub) { e = -e; const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.max(d, e) + h * h * k * .25; }
      else { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; }
    }
    return d;
  };
}
function* surfaceNet(f, lo, hi, h) {   // a generator like sculpt: the async build pauses at its yields
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const val = new Float32Array(nx * ny * nz), N = 6, R = h * N * .9 * 1.6;
  for (let bz = 0; bz < nz; bz += N) for (let by = 0; by < ny; by += N) for (let bx = 0; bx < nx; bx += N) {
    const mid = f(lo[0] + (bx + N / 2) * h, lo[1] + (by + N / 2) * h, lo[2] + (bz + N / 2) * h), skip = Math.abs(mid) > R;
    for (let k = bz; k < Math.min(bz + N, nz); k++) for (let j = by; j < Math.min(by + N, ny); j++) for (let i = bx; i < Math.min(bx + N, nx); i++)
      val[(k * ny + j) * nx + i] = skip ? mid : f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
    if (by + N >= ny) yield;
  }
  const cell = new Int32Array(nx * ny * nz).fill(-1), pos = [], c = new Float32Array(8);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let neg = 0; for (let q = 0; q < 8; q++) { c[q] = val[((k + (q >> 2 & 1)) * ny + j + (q >> 1 & 1)) * nx + i + (q & 1)]; if (c[q] < 0) neg++; }
    if (!neg || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) { if ((c[a] < 0) === (c[b] < 0)) continue; const t = c[a] / (c[a] - c[b]); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2 & 1) + ((b >> 2 & 1) - (a >> 2 & 1)) * t; n++; }
    cell[(k * ny + j) * nx + i] = pos.length / 3; pos.push(lo[0] + (i + sx / n) * h, lo[1] + (j + sy / n) * h, lo[2] + (k + sz / n) * h);
  }
  const idx = [], at = (i, j, k) => cell[(k * ny + j) * nx + i];
  const quad = (a, b, c2, d, flip) => { if (a < 0 || b < 0 || c2 < 0 || d < 0) return; if (flip) idx.push(a, c2, b, a, d, c2); else idx.push(a, b, c2, a, c2, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = val[(k * ny + j) * nx + i] < 0;
    if (v !== (val[(k * ny + j) * nx + i + 1] < 0)) quad(at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k), !v);
    if (v !== (val[(k * ny + j + 1) * nx + i] < 0)) quad(at(i - 1, j, k - 1), at(i - 1, j, k), at(i, j, k), at(i, j, k - 1), !v);
    if (v !== (val[((k + 1) * ny + j) * nx + i] < 0)) quad(at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k), !v);
  }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
}

/* ================= the one mesh ================= */
const OUT = { p: [], n: [], c: [], k: [], uv: [], si: [], sw: [], i: [] };
/** appends a BufferGeometry; skin(x,y,z) → bone index or [[bone,weight]…]; paint(x,y,z,n) → THREE.Color */
function push(g, { color, kind = 6, skin, paint, uv = false }) {
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, o = OUT.p.length / 3, one = color && col(color);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i); OUT.p.push(x, y, z); OUT.n.push(n.getX(i), n.getY(i), n.getZ(i));
    const c = paint ? paint(x, y, z, n.getX(i), n.getY(i), n.getZ(i), i) : one; OUT.c.push(c.r, c.g, c.b); OUT.k.push(kind);
    if (uv) OUT.uv.push(g.attributes.uv.getX(i), g.attributes.uv.getY(i)); else OUT.uv.push(0, 0);
    let w = typeof skin === 'function' ? skin(x, y, z, i) : skin; if (typeof w === 'number') w = [[w, 1]];
    let t = 0; for (let q = 0; q < 4 && q < w.length; q++) t += w[q][1];
    for (let q = 0; q < 4; q++) { OUT.si.push(w[q] ? w[q][0] : 0); OUT.sw.push(w[q] ? w[q][1] / t : 0); }
  }
  if (g.index) for (let i = 0; i < g.index.count; i++) OUT.i.push(o + g.index.getX(i)); else for (let i = 0; i < p.count; i++) OUT.i.push(o + i);
}
/** weights from the sculpting primitives: the nearer a part, the stronger its bone, soft across `soft` metres */
function weigher(prims, soft) {
  const own = prims.filter(p => p.bone !== undefined && !p.sub), acc = new Map();
  return (x, y, z) => {
    let min = 9; const d = own.map(p => { const e = primD(p, x, y, z); if (e < min) min = e; return e; });
    acc.clear();
    for (let i = 0; i < own.length; i++) { const w = 1 - (d[i] - min) / (own[i].soft ?? soft); if (w > 0) { const b = own[i].bone; acc.set(b, Math.max(acc.get(b) || 0, w * w)); } }
    return [...acc].sort((a, b) => b[1] - a[1]).slice(0, 4);
  };
}
/** sculpt: field → dense surface → folds → simplified to `tris` → painted and weighted */
function* sculpt({ prims, lo, hi, h, tris, disp, kind, paint, skin, soft = .05, post }) {
  const f = fieldOf(prims), net = yield* surfaceNet(f, lo, hi, h), P = net.pos, e = h * .5;
  const grad = (x, y, z, o) => o.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize();
  const n = V();
  for (let i = 0; i < P.length; i += 3) {
    let x = P[i], y = P[i + 1], z = P[i + 2]; grad(x, y, z, n); const d = f(x, y, z); x -= n.x * d; y -= n.y * d; z -= n.z * d;
    const s = disp ? disp(x, y, z, n) : 0; P[i] = x + n.x * s; P[i + 1] = y + n.y * s; P[i + 2] = z + n.z * s;
    if (i % 3000 === 0) yield;
  }
  const [ix] = MeshoptSimplifier.simplify(net.idx, P, 3, Math.min(net.idx.length, tris * 3), .02);
  const map = new Int32Array(P.length / 3).fill(-1), pos = [], out = [];
  for (const q of ix) { if (map[q] < 0) { map[q] = pos.length / 3; pos.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); } out.push(map[q]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(out); g.computeVertexNormals();
  if (post) post(g);
  yield;
  // crevices darken: how much of the air just above the skin is taken by the body itself
  const tmp = new THREE.Color();
  push(g, {
    kind, skin: skin || weigher(prims, soft),
    paint: (x, y, z, a, b, c) => { const open = sat(f(x + a * .025, y + b * .025, z + c * .025) / .022); return tmp.copy(paint(x, y, z, a, b, c)).multiplyScalar(.55 + .45 * Math.max(open, .15)); },
  });
  return f;
}

/* ================= body ================= */
const SKIN = col('#b98d72'), JACKET = col('#2b7470'), JACKET2 = col('#1d504f'), PANTS = col('#1c1d22'), HAIR = col('#3a281b'), CAP = col('#7c2620'), SHOE = col('#6f6e69'), SOLE = col('#b3ad9c'), PACK = col('#43208a'), LIME = col('#c6f23a');
const arr = v => [v.x, v.y, v.z];
let torsoF, pantsF;                                              // the jacket's field: straps and wire are laid on it

function* jacket() {
  const P = [
    ell([0, 1.325, .006], [.172, .165, .116], { k: .06, bone: B.chest }),
    ell([0, 1.18, .006], [.148, .13, .106], { k: .06, bone: B.mid }),
    ell([0, 1.075, .007], [.15, .10, .11], { k: .055, bone: B.spine }),
    cone([0, 1.04, .008], [0, 1.0, .008], .124, .124, { k: .04, bone: B.hips }),
    cone([-.12, 1.42, .012], [.12, 1.42, .012], .068, .068, { k: .06, bone: B.chest }),
    ell([0, 1.56, .014], [.057, .1, .06], { sub: true, k: .012 }),
    ell([0, .905, 0], [.6, .098, .6], { sub: true, k: .004 }),             // cut flat: the elastic hem is its own band
  ];
  for (const s of [-1, 1]) {
    const n = s < 0 ? 'L' : 'R', sh = SH(s), el = EL(s), wr = WR(s), d = V(s * AD, AY, 0);
    P.push(cone([s * .085, 1.45, .014], arr(sh.clone().addScaledVector(d, .03)), .056, .068, { k: .05, bone: B['clav' + n], soft: .07 }),
      cone(arr(sh.clone().addScaledVector(d, .03)), arr(el), .064, .061, { k: .03, bone: B['arm' + n] }),
      cone(arr(el), arr(wr.clone().addScaledVector(d, -.055)), .061, .048, { k: .025, bone: B['fore' + n] }),
      cone(arr(wr.clone().addScaledVector(d, -.052)), arr(wr.clone().addScaledVector(d, -.008)), .032, .03, { k: .008, bone: B['fore' + n] }));
  }
  const S = V(), seam = { v: 0 };
  // quilting channels: across the trunk by height, along the arms by the distance down the sleeve
  const quilt = (x, y, z) => {
    const s = x < 0 ? -1 : 1; S.set(x - s * SHX, y - 1.425, z - .012);
    const along = S.x * s * AD + S.y * AY, off = Math.sqrt(Math.max(0, S.lengthSq() - along * along)), arm = along > .03 && off < .085 && Math.abs(x) > .17 + Math.max(0, 1.3 - y) * .05;
    if (arm) return along > UA + FA - .06 ? [-1, along] : [Math.abs(Math.sin((along + .012) / .088 * Math.PI)), along, true];
    if (y < 1.022) return [-2, 0];
    if (y > 1.462) return [-3, 0];                                                  // collar
    return [Math.abs(Math.sin((y - 1.012 + .006 * Math.sin(x * 19)) / .083 * Math.PI)), 0, false];
  };
  const disp = (x, y, z) => {
    const [q, along, arm] = quilt(x, y, z);
    if (q === -1) return .0012 * Math.sin(Math.atan2(z - .012, y) * 260);          // ribbed cuff
    if (q === -2) return .001 * Math.sin(x * 420) - .004;                           // waistband
    if (q === -3) return 0;
    let d = (arm ? .0095 : .0115) * (Math.pow(q, .42) - .68);
    d += (arm ? .0016 : .0032) * noise(x * 15, y * 24, z * 15) + .001 * noise(x * 40, y * 55, z * 40);
    if (arm) { // bunched folds inside the elbow and at the armpit
      const w = Math.exp(-(((along - UA) / .075) ** 2)) + .6 * Math.exp(-(((along - .06) / .05) ** 2)) + .7 * Math.exp(-(((along - UA - FA + .09) / .04) ** 2));
      d += .0032 * w * Math.sin(along * 190 + 5 * noise(x * 20, y * 20, z * 20) + z * 40);
    } else d += .006 * Math.exp(-(((y - 1.085) / .06) ** 2)) * Math.sin(y * 150 + 6 * noise(x * 11, y * 9, z * 11));
    seam.v = q;
    return d;
  };
  const tmp = new THREE.Color();
  const paint = (x, y, z) => {
    const [q] = quilt(x, y, z);
    tmp.copy(q === -1 || q === -2 || q === -3 ? JACKET2 : JACKET);
    if (y > 1.355 && q >= 0) tmp.lerp(JACKET2, ss(1.355, 1.362, y));                // darker yoke
    if (q >= 0) tmp.multiplyScalar(.72 + .28 * ss(0, .45, q));
    return tmp.multiplyScalar(1 + .1 * noise(x * 9, y * 9, z * 9));
  };
  torsoF = yield* sculpt({ prims: P, lo: [-.56, .93, -.19], hi: [.56, 1.55, .2], h: .0072, tris: 15500, disp, kind: 1, paint, soft: .055 });
}

function* trousers() {
  const P = [
    ell([0, .955, .012], [.142, .095, .11], { k: .04, bone: B.hips }),
    ell([0, .995, .008], [.12, .055, .092], { k: .03, bone: B.hips }),
  ];
  for (const s of [-1, 1]) {
    const n = s < 0 ? 'L' : 'R';
    P.push(ell([s * .072, .925, .032], [.072, .085, .083], { k: .03, bone: B['thigh' + n], soft: .08 }),
      cone([s * .09, .93, .008], [s * .104, .525, -.004], .086, .061, { k: .02, bone: B['thigh' + n] }),
      cone([s * .104, .525, -.002], [s * .111, .17, .012], .063, .05, { k: .02, bone: B['shin' + n] }),
      cone([s * .111, .175, .012], [s * .112, .1, .012], .048, .044, { k: .015, bone: B['shin' + n] }));
  }
  const disp = (x, y, z) => {
    let d = .0035 * noise(x * 22, y * 18, z * 22) + .0015 * noise(x * 60, y * 50, z * 60);
    const wob = 5 * noise(x * 14, y * 11, z * 14), ax = Math.abs(x);
    d += .0065 * Math.exp(-(((y - .885) / .055) ** 2)) * Math.sin((y + ax * .8) * 170 + wob) * (z < .02 ? 1 : .45);   // crotch
    d += .0065 * Math.exp(-(((y - .505) / .06) ** 2)) * Math.sin(y * 185 + wob + x * 30) * (z > 0 ? 1 : .5);          // knee
    d += .008 * Math.exp(-(((y - .185) / .06) ** 2)) * Math.sin(y * 205 + wob * .8);                                   // bunched over the shoe
    if (y < .128) d = .001 * Math.sin(Math.atan2(z - .012, ax - .112) * 40) - .002;                                     // cuff
    return d;
  };
  const tmp = new THREE.Color();
  pantsF = yield* sculpt({ prims: P, lo: [-.2, .075, -.14], hi: [.2, 1.07, .17], h: .0075, tris: 9500, disp, kind: 2, soft: .045,
    paint: (x, y, z) => tmp.copy(PANTS).multiplyScalar(1 + .18 * noise(x * 25, y * 12, z * 25) + (y < .128 ? -.3 : 0)) });
}

/** a band swept round the body: ring(a) → [cx,cz,rx,rz,dy] for the angle a (0 at the front), profile = [out, y] across it */
function band(a0, a1, n, ring, profile, o) {
  const pos = [], idx = [], m = profile.length;
  for (let i = 0; i <= n; i++) {
    const a = lerp(a0, a1, i / n), [cx, cz, rx, rz, dy] = ring(a);
    for (const [out, y] of profile) { const q = typeof y === 'function' ? y(a) : y; pos.push(cx + Math.sin(a) * (rx + out), q + dy, cz - Math.cos(a) * (rz + out)); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const p = i * m + j, q = p + m; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); push(g, o);
}
function hemAndCollar() {
  const tmp = new THREE.Color();
  // the waist: just outside whichever of jacket and trousers reaches further
  const reach = a => { for (let r = .24; r > .03; r -= .002) { const x = Math.sin(a) * r, z = .008 - Math.cos(a) * r; if (torsoF(x, 1.022, z) < 0 || pantsF(x, 1.0, z) < 0) return r; } return .1; };
  const R = Array.from({ length: 96 }, (_, i) => reach(i / 96 * Math.PI * 2)), at = a => { const u = ((a / (Math.PI * 2) * 96) % 96 + 96) % 96, i = u | 0; return lerp(R[i], R[(i + 1) % 96], u - i); };
  band(0, Math.PI * 2, 120, a => { const r = at(a); return [0, .008, r, r, 0]; },
    [[-.012, 1.028], [-.001, 1.03], [.0045, 1.022], [.0055, 1.0], [.004, .982], [-.001, .976], [-.014, .978]],
    { kind: 1.25, skin: (x, y) => [[B.spine, .5], [B.hips, .5]], paint: (x, y, z) => tmp.copy(JACKET2).multiplyScalar(.85 + .18 * Math.sign(Math.sin(Math.atan2(x, -z) * 110))) });
  // the collar stands round the neck, lower in front and parted at the zip
  const top = a => lerp(1.508, 1.538, (1 - Math.cos(a)) / 2), ring = () => [0, .012, .0665, .064, 0];
  band(0, Math.PI * 2, 80, ring,
    [[.018, 1.45], [.011, 1.474], [.009, a => top(a) - .012], [.0085, a => top(a) - .002], [.004, a => top(a) + .002], [-.001, a => top(a) - .001], [-.003, a => top(a) - .014], [-.004, 1.462]],
    { kind: 1.25, skin: (x, y) => { const k = .4 * ss(1.46, 1.52, y); return [[B.chest, 1 - k], [B.neck, k]]; }, paint: (x, y, z) => tmp.copy(JACKET).multiplyScalar(Math.hypot(x / .07, (z - .012) / .068) < .99 ? .45 : y > 1.497 ? 1.12 : .86) });
}

function* shoes() {
  for (const s of [-1, 1]) {
    const n = s < 0 ? 'L' : 'R', x = s * .112, b = B['foot' + n];
    const P = [
      cone([x, .028, .055], [x, .026, -.03], .046, .047, { k: .02, bone: b }), cone([x, .026, -.03], [x + s * .006, .024, -.145], .048, .038, { k: .02, bone: b }),
      ell([x, .066, .02], [.047, .052, .066], { k: .03, bone: b }), ell([x, .052, -.075], [.043, .034, .075], { k: .03, bone: b }),
      ell([x, .098, .016], [.05, .028, .056], { k: .014, bone: b }),
      ell([x, -.05, -.04], [.2, .0505, .3], { sub: true, k: .004 }),
      ell([x, .14, .014], [.033, .04, .036], { sub: true, k: .01 }),
    ];
    const tmp = new THREE.Color();
    yield* sculpt({ prims: P, lo: [x - .07, -.008, -.21], hi: [x + .07, .14, .12], h: .0042, tris: 2600, kind: 3, skin: b,
      disp: (px, py, pz) => (py < .032 ? .0022 + .0012 * Math.sin(pz * 300) * (py < .008 ? 1 : 0) : .0012 * noise(px * 90, py * 90, pz * 90)),
      paint: (px, py, pz) => {
        if (py < .033) tmp.copy(SOLE).multiplyScalar(py < .009 ? .35 : .85 + .2 * noise(px * 60, py * 60, pz * 60));
        else if (pz < -.135 || pz > .055) tmp.copy(SHOE).multiplyScalar(.55);
        else if (Math.abs(py - .056 - .2 * (pz + .03) ** 2 - .014 * Math.sin((pz + .06) * 30)) < .006 && Math.abs(px - x) > .03) tmp.copy(LIME).multiplyScalar(.5);
        else tmp.copy(SHOE);
        return tmp.multiplyScalar(1 - .35 * sat(noise(px * 25, py * 25, pz * 25) * 1.5));
      } });
    for (let i = 0; i < 4; i++) {
      const z = -.022 - i * .019, y = .104 - i * .0085;
      push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x - .022, y - .012, z), V(x, y + .003, z - .004), V(x + .022, y - .012, z - .001)]), 8, .0028, 5), { color: '#d8d4c8', kind: 2, skin: b });
    }
  }
}

function* hands() {
  for (const s of [-1, 1]) {
    const n = s < 0 ? 'L' : 'R', pt = (u, v, w) => arr(handPt(s, u, v, w)), bn = k => B[k + n];
    const g = .0016;                                                   // the glove adds a little thickness
    const P = [
      cone(pt(-.03, 0, 0), pt(.02, 0, 0), .027, .026, { k: .012, bone: bn('hand'), soft: .012 }),
      cone(pt(.015, 0, .016), pt(.085, 0, .026), .019 + g, .013 + g, { k: .018, bone: bn('hand'), soft: .012 }),
      cone(pt(.015, 0, .000), pt(.09, -.001, .004), .019 + g, .0135 + g, { k: .018, bone: bn('hand'), soft: .012 }),
      cone(pt(.015, 0, -.016), pt(.085, 0, -.022), .019 + g, .0128 + g, { k: .018, bone: bn('hand'), soft: .012 }),
      cone(pt(.022, .006, .018), pt(.062, .016, .047), .021, .0135 + g, { k: .016, bone: bn('thumb1'), soft: .01 }),
      cone(pt(.062, .016, .047), pt(.093, .022, .06), .0122, .0095, { k: .006, bone: bn('thumb2'), soft: .01 }),
    ];
    for (const [w, len, f, r] of [[.0245, .072, 'index', .0103], [.0035, .08, 'rest', .0106], [-.0165, .074, 'rest', .0101], [-.0345, .058, 'rest', .0089]]) {
      const w2 = w * 1.08, mid = .09 + len * .52, end = .09 + len;
      P.push(cone(pt(.082, 0, w), pt(mid, 0, w2), r + g, r * .97, { k: .004, bone: bn(f + '1'), soft: .009 }), cone(pt(mid, 0, w2), pt(end - r * .7, 0, w2), r * .95, r * .8, { k: .003, bone: bn(f + '2'), soft: .009 }));
    }
    const c = handPt(s, .075, 0, .008), tmp = new THREE.Color(), F = HANDF(s), W = WR(s);
    yield* sculpt({ prims: P, lo: [c.x - .12, c.y - .13, c.z - .1], hi: [c.x + .12, c.y + .13, c.z + .1], h: .0031, tris: 2900, kind: 10,
      paint: (x, y, z) => { const u = (x - W.x) * F.x + (y - W.y) * F.y; return tmp.copy(SKIN).multiplyScalar((u > .15 ? .93 : 1) + .08 * noise(x * 150, y * 150, z * 150)); } });
    // glove cuff strap
    const strap = new THREE.TorusGeometry(.0285, .0045, 6, 20); strap.scale(1, 1, 2);
    strap.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), HANDF(s))); const at = handPt(s, -.004, 0, 0); strap.translate(at.x, at.y, at.z);
    push(strap, { color: '#232325', kind: 2, skin: B['hand' + n] });
  }
}

const EYE = s => V(s * .0315, 1.662, -.0685), mouthY = x => 1.5955 + .0007 * (x / .024) ** 2 + .0038 * Math.max(0, x / .024) ** 3;
// (heights here are before the head is set down by HD)
function* head() {
  const hb = B.head, P = [
    ell([0, 1.678, .012], [.0755, .09, .092], { k: .02 }),
    ell([0, 1.638, -.02], [.063, .078, .066], { k: .028 }),
    ell([0, 1.603, -.04], [.049, .04, .044], { k: .022 }),
    // the jaw: a clear line from the angle under the ear to a square chin
    cone([-.0575, 1.616, .002], [-.025, 1.5775, -.063], .021, .019, { k: .018 }), cone([.0575, 1.616, .002], [.025, 1.5775, -.063], .021, .019, { k: .018 }),
    ell([-.013, 1.576, -.07], [.021, .019, .019], { k: .014 }), ell([.013, 1.576, -.07], [.021, .019, .019], { k: .014 }),
    ell([0, 1.612, -.035], [.058, .04, .045], { k: .024 }),
    ell([-.043, 1.666, -.052], [.022, .024, .022], { k: .02 }), ell([.043, 1.666, -.052], [.022, .024, .022], { k: .02 }),
    // cheekbones, and only a hint of a hollow under them
    ell([-.04, 1.64, -.057], [.022, .016, .018], { k: .026 }), ell([.04, 1.64, -.057], [.022, .016, .018], { k: .026 }),
    // brow ridge
    cone([-.05, 1.679, -.068], [-.013, 1.6775, -.0845], .0085, .0112, { k: .014 }), cone([.05, 1.681, -.068], [.013, 1.6775, -.0845], .0085, .0112, { k: .014 }),
    // sockets: wide and shallow, then room for the ball; the lids cover the rim
    ell([-.0315, 1.661, -.091], [.0195, .0125, .016], { sub: true, k: .013 }), ell([.0315, 1.661, -.091], [.0195, .0125, .016], { sub: true, k: .013 }),
    ell([-.0315, 1.662, -.0715], [.0162, .0122, .016], { sub: true, k: .005 }), ell([.0315, 1.662, -.0715], [.0162, .0122, .016], { sub: true, k: .005 }),
    // nose: bridge, a slight bump, tip and wings
    cone([0, 1.67, -.082], [0, 1.649, -.0925], .0062, .0062, { k: .012 }), cone([0, 1.649, -.0925], [0, 1.628, -.103], .0062, .0082, { k: .008 }),
    ell([0, 1.6255, -.103], [.0098, .0088, .0092], { k: .006 }),
    ell([-.0108, 1.621, -.093], [.0074, .0064, .0082], { k: .006 }), ell([.0108, 1.621, -.093], [.0074, .0064, .0082], { k: .006 }),
    ell([-.0062, 1.6153, -.1005], [.0036, .0032, .005], { sub: true, k: .0025 }), ell([.0062, 1.6153, -.1005], [.0036, .0032, .005], { sub: true, k: .0025 }),
    // muzzle, lips, the line between them and the dimples at its ends
    ell([0, 1.601, -.07], [.028, .022, .022], { k: .02 }),
    cone([-.019, 1.5978, -.087], [0, 1.6012, -.0935], .0026, .0046, { k: .007 }), cone([0, 1.6012, -.0935], [.019, 1.599, -.087], .0046, .0026, { k: .007 }),
    cone([-.013, 1.5897, -.0885], [.013, 1.5902, -.0885], .0054, .0054, { k: .007 }),
    cone([-.023, mouthY(-.023), -.0915], [0, mouthY(0) - .0003, -.099], .0015, .0021, { sub: true, k: .0026 }), cone([0, mouthY(0) - .0003, -.099], [.025, mouthY(.025), -.0915], .0021, .0015, { sub: true, k: .0026 }),
    ell([-.0262, mouthY(-.0262), -.089], [.0028, .0028, .0036], { sub: true, k: .004 }), ell([.0262, mouthY(.0262), -.089], [.0028, .0028, .0036], { sub: true, k: .004 }),
    cone([0, 1.617, -.1], [0, 1.604, -.097], .002, .002, { sub: true, k: .005 }),
    ell([0, 1.5835, -.092], [.012, .004, .006], { sub: true, k: .006 }),
    // neck, in the same surface so that there is no seam; the muscles run from behind the ears to the breastbone
    cone([0, 1.60, .016], [0, 1.47, .014], .0525, .058, { k: .016 }),
    cone([-.05, 1.615, .016], [-.012, 1.497, -.038], .0125, .0095, { k: .013 }), cone([.05, 1.615, .016], [.012, 1.497, -.038], .0125, .0095, { k: .013 }),
    ell([0, 1.537, -.0405], [.0085, .0125, .0095], { k: .009 }),
  ];
  const jawW = (x, y, z) => ss(.0035, -.0045, y - mouthY(x) + Math.max(0, Math.abs(x) - .017) * .4) * ss(.015, -.02, z) * ss(1.552, 1.568, y);
  const tmp = new THREE.Color();
  const f = yield* sculpt({
    prims: P, lo: [-.095, 1.47, -.125], hi: [.095, 1.78, .115], h: .0027, tris: 18500, kind: 0,
    disp: (x, y, z) => .0001 * noise(x * 260, y * 260, z * 260),
    skin: (x, y, z) => {
      const j = sat(jawW(x, y, z)), n = ss(1.585, 1.545, y) * ss(-.066, -.038, z), c = .6 * ss(1.52, 1.485, y);
      return [[hb, Math.max(0, 1 - j - n)], [B.jaw, j], [B.neck, n * (1 - c)], [B.chest, n * c]];
    },
    paint: () => tmp.copy(SKIN),
  });

  for (const s of [-1, 1]) {
    const e = EYE(s), R = .0132;
    // eyeball; iris and glint are painted by the shader
    const eye = new THREE.SphereGeometry(R, 24, 18); eye.translate(e.x, e.y, e.z); push(eye, { color: '#b4a69c', kind: 5, skin: hb });
    // the skin round the eye: from the almond opening, over the ball, out onto the face
    const NA = 44, T = [0, .001, .1, .14, .22, .3, .4, .47, .56, .68, .82, 1], pos = [], idx = [], nrm = [], info = [];
    const n = V(), q = V(), o = V();
    const face = (x, y) => { let z = -.135; while (z < -.04 && f(x, y, z) > 0) z += .0006; return z; };
    for (let i = 0; i <= NA; i++) {
      const th = i / NA * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th), up = sn > 0;
      const az = .95 * c, el = (up ? .33 : .255) * Math.sign(sn) * Math.abs(sn) ** .85 - .015 + c * s * .065;
      const ox = e.x + c * .0232, oy = e.y + sn * (up ? .0182 : .0152) + c * s * .0012; o.set(ox, oy, face(ox, oy) - .00025);
      n.set(f(o.x + .001, o.y, o.z) - f(o.x - .001, o.y, o.z), f(o.x, o.y + .001, o.z) - f(o.x, o.y - .001, o.z), f(o.x, o.y, o.z + .001) - f(o.x, o.y, o.z - .001)).normalize();
      for (let j = 0; j < T.length; j++) {
        const t = T[j], a = j === 0 ? az : az * (1 + t * .55), l = j === 0 ? el : el + (up ? 1 : -1) * t * (.55 * Math.abs(sn) + .08);
        const crease = up ? -.0011 * Math.exp(-(((t - .4) / .07) ** 2)) * sn : 0, rad = j === 0 ? R + .0001 : R + .0013 + crease + .0004 * Math.exp(-t * 9);
        q.set(e.x + Math.sin(a) * Math.cos(l) * rad, e.y + Math.sin(l) * rad, e.z - Math.cos(a) * Math.cos(l) * rad);
        const k = ss(.3, 1, t); q.lerp(o, k); pos.push(q.x, q.y, q.z);
        // normals: of the lid over the ball at the edge, of the face at the rim, so the join cannot be seen
        const sp = V(q.x - e.x, q.y - e.y, q.z - e.z).normalize().multiplyScalar(.6); sp.z -= .5; sp.lerp(n, ss(.15, .85, t)).normalize(); nrm.push(sp.x, sp.y, sp.z);
        info.push([j, up, sn, t]);
      }
    }
    const m = T.length;
    for (let i = 0; i < NA; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); geo.setIndex(idx);
    push(geo, {
      kind: 0,
      skin: (x, y, z, i) => { const [, up, sn, t] = info[i], w = up ? (1 - ss(.1, .75, t)) * ss(0, .5, sn) : 0; return [[B.lids, w], [hb, 1 - w]]; },
      paint: (x, y, z, a, b, c, i) => {
        const [j, up, sn, t] = info[i];
        if (j === 0) return up ? tmp.set('#140b07') : tmp.set('#8d5149');
        if (j <= 2) return up ? tmp.set('#180c07') : tmp.copy(SKIN).multiplyScalar(j === 1 ? .62 : .84);
        return tmp.copy(SKIN).multiplyScalar(up ? 1 - .38 * Math.exp(-(((t - .42) / .07) ** 2)) * sn : 1 - .09 * Math.exp(-(((t - .45) / .1) ** 2)));
      },
    });
    // ear: rolled rim, bowl and lobe
    const ear = [], ex = s * .0745;
    const rim = new THREE.CatmullRomCurve3([[0, -.004, -.014], [.003, .018, -.014], [.007, .029, .0], [.008, .022, .013], [.007, .004, .016], [.005, -.014, .009], [.002, -.027, -.002], [0, -.022, -.01]].map(([a, b, c]) => V(ex + s * a, 1.648 + b, .012 + c)));
    ear.push(new THREE.TubeGeometry(rim, 32, .0044, 8));
    const bowl = new THREE.SphereGeometry(1, 16, 12); bowl.scale(.0045, .026, .0155); bowl.translate(ex + s * .0005, 1.649, .012); ear.push(bowl);
    const lobe = new THREE.SphereGeometry(1, 10, 8); lobe.scale(.0045, .009, .008); lobe.translate(ex + s * .001, 1.623, .006); ear.push(lobe);
    const tragus = new THREE.SphereGeometry(1, 8, 6); tragus.scale(.005, .007, .004); tragus.translate(ex + s * .003, 1.645, -.002); ear.push(tragus);
    for (const g2 of ear) push(g2, { kind: 0, skin: hb, paint: (x, y, z) => tmp.copy(SKIN).multiplyScalar(1 - .35 * sat(1 - Math.hypot(y - 1.648, z - .012) / .013)) });
  }
}

/* ---------- hair and cap ---------- */
const CAPC = V(0, 1.683, .011), CAPR = [.0815, .0945, .0995];
const capBase = a => lerp(1.713, 1.668, (1 - Math.cos(a)) / 2);          // a = 0 at the forehead: the cap is worn backwards
function* hairAndCap() {
  const tmp = new THREE.Color(), hb = B.head;
  const P = [ell([0, 1.679, .012], [.0793, .093, .096], {}),
    ell([0, 1.645, -.072], [.078, .078, .062], { sub: true, k: .008 }),        // the face
    cone([-.09, 1.575, -.01], [.09, 1.575, -.01], .058, .058, { sub: true, k: .01 }),
    ell([0, 1.74, .011], [.1, .045, .12], { sub: true, k: .006 }),
    ell([-.078, 1.646, .012], [.017, .03, .022], { sub: true, k: .004 }), ell([.078, 1.646, .012], [.017, .03, .022], { sub: true, k: .004 })];
  yield* sculpt({ prims: P, lo: [-.095, 1.59, -.1], hi: [.095, 1.74, .12], h: .0045, tris: 2600, kind: 4, skin: hb,
    disp: (x, y, z) => .0016 * noise(x * 160, y * 70, z * 160),
    paint: (x, y, z) => tmp.copy(HAIR).lerp(SKIN, .45 * ss(1.655, 1.625, y)) });           // faded sides
  // locks: thin tapered ribbons, a tuft out of the strap hole and the ends under the cap
  const lock = (from, mid, to, w) => {
    const c = new THREE.QuadraticBezierCurve3(from, mid, to), p = [], idx = [], n = 7, t = V(), side = V(), pt = V();
    for (let i = 0; i <= n; i++) { const u = i / n; c.getPoint(u, pt); c.getTangent(u, t); side.crossVectors(t, V(pt.x, pt.y - 1.66, pt.z - .012).normalize()).normalize().multiplyScalar(w * (1 - u * .92)); p.push(pt.x - side.x, pt.y - side.y, pt.z - side.z, pt.x + side.x, pt.y + side.y, pt.z + side.z); }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3, a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx);
    const nr = p.slice(); for (let i = 0; i < nr.length; i += 3) { const v = V(nr[i], nr[i + 1] - 1.66, nr[i + 2] - .012).normalize(); nr[i] = v.x; nr[i + 1] = v.y; nr[i + 2] = v.z; }
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3));
    const k = .75 + .7 * hash(to.x * 99, to.y * 99, w * 999);
    push(g, { kind: 4, skin: hb, paint: () => tmp.copy(HAIR).multiplyScalar(k) });
  };
  yield* sculpt({ prims: [ell([.002, 1.719, -.072], [.031, .012, .014], { k: .01 }), ell([.022, 1.712, -.084], [.022, .008, .012], { k: .01 }), cone([-.022, 1.727, -.064], [.022, 1.725, -.072], .006, .007, { k: .01 })],
    lo: [-.04, 1.695, -.105], hi: [.05, 1.74, -.05], h: .0025, tris: 500, kind: 4, skin: hb, disp: (x, y, z) => .0009 * noise(x * 380 - z * 130, y * 90, z * 60), paint: (x, y, z) => tmp.copy(HAIR).multiplyScalar(1 + .35 * sat(noise(x * 260, y * 60, z * 60))) });
  for (let i = 0; i < 42; i++) {                        // the fringe: locks lying one way, out of the strap hole and down to his left
    const u = i / 41 * 2 - 1 + (hash(i, 1, 2) - .5) * .08, v = hash(i, 3, 4), r = hash(i, 5, 6);
    const from = V(u * .027 - .004, 1.723 + v * .008, -.062 - v * .008), to = V(u * .033 + .017 + r * .006, 1.703 + v * .012 + Math.abs(u) * .006, -.092 - v * .007 + Math.abs(u) * .016);
    lock(from, V(from.x + .007, from.y + .006 + r * .012, from.z - .025), to, .0013 + r * .0014);
  }
  for (let i = 0; i < 150; i++) {                       // ends around the sides and nape
    const a = .9 + hash(i, 7, 8) * (Math.PI * 2 - 1.8), r = hash(i, 9, 1), y = capBase(a) - .002;
    if (Math.abs(Math.abs(Math.sin(a)) - 1) < .12) continue;          // not through the ears
    const px = Math.sin(a) * .0775, pz = .012 - Math.cos(a) * .0935, len = .012 + .024 * r;
    lock(V(px, y, pz), V(px * 1.07, y - len * .4, .012 + (pz - .012) * 1.07), V(px * 1.03 + (r - .5) * .016, y - len, .012 + (pz - .012) * 1.04), .002);
  }
  // cap dome: six panels, seams pressed in; an arch cut at the forehead for the strap
  const NA = 72, NE = 22, p = [], idx = [], seam = [];
  for (let j = 0; j <= NE; j++) for (let i = 0; i <= NA; i++) {
    const a = i / NA * Math.PI * 2, f = a > Math.PI ? a - Math.PI * 2 : a, y0 = capBase(a) + (Math.abs(f) < .48 ? .022 * Math.cos(f / .48 * Math.PI / 2) ** .7 : 0);
    const e0 = Math.asin(clamp((y0 - CAPC.y) / CAPR[1], -.9, .9)), e = lerp(e0, Math.PI / 2, j / NE);
    const sm = Math.exp(-(((((a / (Math.PI / 3) + .5) % 1) - .5) / .035) ** 2)), k = 1 - .016 * sm + .012 * noise(Math.sin(a) * 9, j * .5, Math.cos(a) * 9);
    p.push(Math.sin(a) * Math.cos(e) * CAPR[0] * k, CAPC.y + Math.sin(e) * CAPR[1] * k, CAPC.z - Math.cos(a) * Math.cos(e) * CAPR[2] * k); seam.push(sm);
  }
  for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
  push(g, { kind: 11, skin: hb, paint: (x, y, z, a, b, c, i) => tmp.copy(CAP).multiplyScalar((1 - .35 * seam[i]) * (y < CAPC.y - .002 ? .75 : 1) * (1 + .12 * noise(x * 60, y * 60, z * 60))) });
  const tube = (pts, r, seg, color, kind = 11, rs = 6) => push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rs), { color, kind, skin: hb });
  const rimPt = (a, out = 1, lift = 0) => V(Math.sin(a) * CAPR[0] * .998 * out, capBase(a) + lift, CAPC.z - Math.cos(a) * CAPR[2] * .985 * out);
  tube(Array.from({ length: 41 }, (_, i) => rimPt(.52 + i / 40 * (Math.PI * 2 - 1.04))), .0032, 80, '#5d1a16');
  tube([rimPt(-.52, 1.005, .001), rimPt(0, 1.015, .001), rimPt(.52, 1.005, .001)], .0028, 12, '#17171a', 11, 5);        // snap strap
  const button = new THREE.SphereGeometry(.0085, 12, 8); button.scale(1, .55, 1); button.translate(0, CAPC.y + CAPR[1], CAPC.z); push(button, { color: '#5d1a16', kind: 11, skin: hb });
  // the brim, at the back
  const brim = new THREE.BoxGeometry(1, 1, 1, 24, 1, 10), bp = brim.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const u = bp.getX(i) * 2, t = bp.getZ(i) + .5, th = bp.getY(i) * .007;
    const a = Math.PI - u * .72, len = .066 * Math.cos(u * 1.15) ** .5 * t;
    const x = Math.sin(a) * CAPR[0] * .97, z = CAPC.z - Math.cos(a) * CAPR[2] * .97;
    bp.setXYZ(i, x * (1 + .08 * t), capBase(a) - .004 - .02 * t * t - .016 * u * u * t + th, z + len);
  }
  brim.computeVertexNormals(); push(brim, { kind: 11, skin: hb, paint: (x, y, z) => tmp.copy(CAP).multiplyScalar(y < 1.652 ? .7 : .95) });
}

/* ---------- hood ---------- */
function* hood() {
  const P = [
    ell([0, 1.487, .118], [.138, .07, .072], { k: .03 }), ell([0, 1.45, .156], [.11, .07, .048], { k: .035 }),
    cone([-.095, 1.49, .05], [0, 1.482, .125], .025, .04, { k: .03 }), cone([.095, 1.49, .05], [0, 1.482, .125], .025, .04, { k: .03 }),
    cone([-.09, 1.482, .044], [-.062, 1.455, -.052], .02, .012, { k: .02 }), cone([.09, 1.482, .044], [.062, 1.455, -.052], .02, .012, { k: .02 }),
    ell([0, 1.563, .08], [.075, .052, .046], { sub: true, k: .025 }), ell([0, 1.565, .008], [.064, .11, .066], { sub: true, k: .014 }),
  ];
  const tmp = new THREE.Color();
  yield* sculpt({ prims: P, lo: [-.18, 1.34, -.09], hi: [.18, 1.58, .23], h: .0065, tris: 3000, kind: 1.25, skin: (x, y) => [[B.chest, 1 - .3 * ss(1.44, 1.51, y)], [B.neck, .3 * ss(1.44, 1.51, y)]],
    disp: (x, y, z) => .006 * Math.sin(y * 110 + x * x * 900 + 3 * noise(x * 20, y * 20, z * 20)) * ss(1.5, 1.44, y) + .004 * noise(x * 30, y * 30, z * 30),
    paint: (x, y, z) => tmp.copy(JACKET).multiplyScalar(z < .085 && y > 1.45 && Math.abs(x) < .08 ? .45 : 1) });
}


/* ================= canvases ================= */
function canvas(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function brandAtlas() { return canvas(8, 8, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8); }); }
/** tiling detail: red = cloth weave and grain, green = creases */
function detailMap() {
  const t = canvas(256, 256, (g, w) => {
    const im = g.createImageData(w, w), D = im.data;
    const per = (x, y, f) => { const i = Math.floor(x * f), j = Math.floor(y * f), u = x * f - i, v = y * f - j, h = (a, b) => hash((i + a) % f, (j + b) % f, f); return lerp(lerp(h(0, 0), h(1, 0), u * u * (3 - 2 * u)), lerp(h(0, 1), h(1, 1), u * u * (3 - 2 * u)), v * v * (3 - 2 * v)); };
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / w, o = (y * w + x) * 4;
      const weave = .5 + .28 * Math.sin((x + 2 * per(u, v, 16)) * Math.PI / 2) * Math.sin((y + 2 * per(v, u, 16)) * Math.PI / 2) + .22 * (hash(x, y, 9) - .5);
      const ridge = f => 1 - Math.abs(per(u + .06 * per(u, v, 5), v + .06 * per(v, u, 5), f) * 2 - 1);
      const crease = .65 * ridge(7) ** 3 + .35 * ridge(17) ** 3;
      D[o] = weave * 255; D[o + 1] = crease * 255; D[o + 2] = per(u, v, 32) * 255; D[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  }, false);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/* ================= material ================= */
// uFace: x mouth open, y smile (-1…1); uBrow: x left brow, y right brow, z frown
const HEADSHADE = `
uniform vec4 uFace; uniform vec4 uBrow; uniform float uFem;
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(o) fract(sin(dot(i+o,vec3(127.1,311.7,74.7)))*43758.5453)
 return mix(mix(mix(H(vec3(0,0,0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1,1,1)),f.x),f.y),f.z);}
float band(float d,float w){float a=fwidth(d)*.8+1e-5;return 1.-smoothstep(w-a,w+a,d);}
float blob(vec2 d,vec2 s){d/=s;return exp(-dot(d,d));}
void face(inout vec3 c,vec3 p,inout float rough){
 float fine=1.-clamp(length(fwidth(p))*800.-.3,0.,1.);
 // mottling: blotches, freckled grain, pores
 float m1=nz(p*90.),m2=nz(p*260.),m3=nz(p*1500.);
 c*=vec3(1.)+vec3(.07,-.015,-.03)*(m1-.5)*2.;
 c*=.93+.14*m2; c*=1.-.16*fine*smoothstep(.68,.95,m3);
 float x=p.x,ax=abs(x);
 c=mix(c,c*vec3(1.09,.87,.84),smoothstep(.066,.077,ax)*step(1.6,p.y));

 float hl=length((p-vec3(0.,1.645,-.072))/vec3(.078,.078,.062));
 float strand=nz(vec3(p.x*1900.,p.y*330.,p.z*1900.));
 float back=1.-smoothstep(-.014,.0,p.z);
 float hairy=smoothstep(.9,1.04,hl+.035*(strand-.5))*smoothstep(1.632,1.668,p.y)*smoothstep(.038,.056,ax+max(0.,p.y-1.715));
 // the sideburn in front of the ear
 hairy=max(hairy,smoothstep(.06,.066,ax)*smoothstep(1.632,1.66,p.y)*smoothstep(-.038,-.022,p.z))*back*(1.-step(.074,ax));
 c=mix(c,vec3(.03,.016,.009)*(.75+.6*strand),hairy*(.72+.25*strand));
 if(p.y<1.53||p.z>.05)return;
 float front=smoothstep(-.02,-.05,p.z);
 c=mix(c,c*vec3(1.05,.92,.9),front*blob(vec2(ax-.043,p.y-1.63),vec2(.02,.017)));
 c=mix(c,c*vec3(1.08,.87,.85),front*blob(vec2(x,p.y-1.623),vec2(.015,.011)));
 c=mix(c,c*vec3(1.04,1.,.93),front*blob(vec2(x,p.y-1.70),vec2(.04,.016)));
 c=mix(c,c*vec3(.86,.82,.86),front*blob(vec2(ax-.03,p.y-1.6465),vec2(.014,.005)));
 // the fold from the nose to the corner of the mouth, deeper with the smile on that side
 float fold=abs(ax-(.0145+.6*(1.617-p.y)));
 c*=1.-(.14+.1*max(0.,uFace.y)*step(0.,x))*front*band(fold,.0016)*smoothstep(1.586,1.6,p.y)*(1.-smoothstep(1.612,1.622,p.y));
 // stubble: single hairs, not squares
 float jawm=smoothstep(1.632,1.603,p.y+.3*max(0.,ax-.025))*smoothstep(.02,-.03,p.z)*smoothstep(1.528,1.566,p.y);
 float tash=exp(-pow((p.y-1.6085)/.0055,2.))*(1.-smoothstep(.018,.029,ax))*front;
 float amt=clamp(jawm*.42+tash*.5+blob(vec2(x,p.y-1.5785),vec2(.015,.009))*.25*front,0.,1.)*(1.-uFem);
 float hair=smoothstep(.6,.86,nz(p*2300.))*smoothstep(.25,.7,nz(p*900.+7.));
 c=mix(c,c*vec3(.62,.64,.68),amt*.55);
 c=mix(c,vec3(.04,.028,.022),amt*mix(.16,hair*1.5,fine));
 // lips: the corners follow the smile, one side more than the other
 float k=clamp(ax/.024,0.,1.2), lift=uFace.y*(x>0.?.0042:.0012)*k*k*k;
 float my=1.5955+.0007*k*k+(x>0.?.0038*k*k*k:0.)+lift;
 float up=my+.0072*(1.-pow(ax/.0255,2.))-.0016*exp(-pow(x/.004,2.)),lo=my-.0096*(1.-pow(ax/.0245,2.));
 float open=uFace.x*(1.-pow(min(1.,ax/.022),2.));
 float lips=step(ax,.025)*smoothstep(lo-.001,lo+.001,p.y)*(1.-smoothstep(up-.0008,up+.0008,p.y))*step(p.z,-.076);
 c=mix(c,mix(vec3(.33,.105,.09),vec3(.42,.075,.085),uFem)*(.85+.3*nz(p*700.))*(1.-.12*band(abs(fract(x*560.)-.5),.1)*fine),lips*.85); rough=mix(rough,.3,lips);
 float gap=band(abs(p.y-my),.00085+.0028*open)*(1.-smoothstep(.0235,.0278,ax))*step(p.z,-.074);
 c=mix(c,vec3(.04,.01,.008),gap);
 c=mix(c,vec3(.56,.5,.4),gap*smoothstep(.2,.45,open)*step(my+.001+.0007*open,p.y)*step(ax,.014)*(1.-.5*band(abs(fract(p.x*130.+.5)-.5),.06)));
 c*=1.-.35*front*blob(vec2(ax-.0262,p.y-my),vec2(.0026,.0022));
 // brows: each rides on its own; frown pulls the inner ends down (negative lifts them, sorry)
 float inner=1.-smoothstep(.01,.038,ax);
 float by=1.6788+.004*sin(clamp((ax-.009)/.048,0.,1.)*2.5)+(x>0.?uBrow.y:uBrow.x)*smoothstep(.006,.04,ax+.012)-uBrow.z*inner;
 // a brow is hairs, not a patch: soft ragged edges, strands that lean outwards, thinning towards the tail
by+=.0012*uFem;float bw=mix(.0042,.0028,uFem)*(1.-.6*smoothstep(.02,.056,ax)), bd=abs(p.y-by+(nz(p*900.)-.5)*.0022)/bw;
float brow=(1.-smoothstep(.35,1.25,bd))*smoothstep(.006,.018,ax)*(1.-smoothstep(.044,.062,ax))*front;
float bstr=smoothstep(.34,.72,nz(vec3((ax*.75-(p.y-by)*.66)*520.,(ax*.66+(p.y-by)*.75)*2600.,p.z*500.)));
brow*=.28+.72*bstr;
if(x>.043&&x<.0452)brow*=.45;
c*=1.-.14*(1.-smoothstep(.8,2.2,bd))*smoothstep(.006,.018,ax)*(1.-smoothstep(.05,.064,ax))*front;
c=mix(c,vec3(.055,.032,.018)*min(vec3(1.6),uHair),brow*.86);
 c*=1.-.72*blob(vec2(ax-.0064,p.y-1.6152),vec2(.0034,.0025))*front;
 c*=1.-.5*band(length(p-vec3(-.035,1.614,-.079)),.0015);
}
float eyeball(inout vec3 c,vec3 p,inout float rough){
 vec3 q=normalize(p-vec3(sign(p.x)*.0315,1.662,-.0685));
 vec2 d=q.xy-vec2(-sign(p.x)*.02,-.015);float r=q.z<0.?length(d):2.;
 c=mix(c,vec3(.58,.27,.24),smoothstep(.5,.95,abs(q.x))*.6);
 if(r<.41){vec3 iris=mix(vec3(.2,.1,.038),vec3(.045,.022,.01),smoothstep(.25,.41,r));iris*=.75+.5*nz(vec3(atan(d.y,d.x)*14.,r*20.,0.));c=mix(vec3(.004),iris,smoothstep(.14,.19,r));}
 c*=1.-.45*smoothstep(.1,.42,q.y);
 rough=.05;
 return q.z<0.?band(length(d-vec2(.13,.13)),.055)*.75+band(length(d-vec2(-.15,-.12)),.028)*.25:0.;
}`;
// recolouring for the outfits: the default paint is divided out, its shade stays
const lumOf = c => (.3 * c.r + .6 * c.g + .1 * c.b).toFixed(5);
const DRESS = `
uniform vec4 uFit; uniform vec3 uCol[5];
float lum(vec3 c){return dot(c,vec3(.3,.6,.1));}
// 0 trunk, 1 sleeve; y = metres down the sleeve
vec2 sleeve(vec3 p){vec3 S=vec3(abs(p.x)-${SHX},p.y-1.425,p.z-.012);float a=S.x*${AD}+S.y*(${AY.toFixed(5)});float off=length(S-a*vec3(${AD},${AY.toFixed(5)},0.));return vec2(a>.03&&off<.095&&abs(p.x)>.17+max(0.,1.3-p.y)*.05?1.:0.,a);}
void dressJacket(inout vec3 c,vec3 p,vec3 n,bool loose){
 int id=int(uFit.x+.5); if(id==0)return;
 vec2 sl=sleeve(p); bool arm=sl.x>.5&&!loose, cuff=arm&&sl.y>.492, second=loose?p.y<1.04:(cuff||(!arm&&p.y<1.022)||p.y>1.358);
 float sh=min(1.5,lum(c)/(second?${lumOf(JACKET2)}:${lumOf(JACKET)})); vec3 b=second?uCol[1]:uCol[0]; float front=step(p.z,-.03), ax=abs(p.x);
 if(id==1){ if(!arm&&!loose)b=mix(b,uCol[1],band(abs(p.y-1.12),.012)); }
 else if(id==2){ float w=smoothstep(.0,.004,p.y-1.27-.018*sin(p.x*60.))*(arm?0.:1.); b=mix(b,uCol[1],loose?0.:w); }
 else if(id==3){ if(loose&&p.y>1.04)return; b=uCol[0]*(.8+.4*nz(p*19.)); if(!arm)b=mix(b,uCol[1],band(ax,.02)*front); if(cuff)b=uCol[1]; sh=mix(sh,1.,.25); }
 else if(id==4){ float outer=smoothstep(.35,.6,dot(n,normalize(vec3(sign(p.x)*.866,.5,0.)))); if(arm)b=mix(uCol[0],uCol[1],band(abs(abs(p.z-.012)-.013),.0055)*outer); else if(!loose)b=mix(uCol[0],uCol[1],band(abs(p.y-1.352),.006)+band(abs(p.y-1.334),.006)); else b=uCol[0]; if(cuff)b=uCol[1]; }
 else if(id==5){ b=uCol[0]; float v=(p.y-1.12)*.34; if(cuff&&sl.y>.52)b=vec3(.75); if(loose&&p.y>1.04)b=vec3(.72);
  if(!arm&&!loose&&front>.5){ if(p.y>1.12&&ax<v){ b=vec3(.74); sh=mix(sh,1.,.5); if(ax<.012+.022*smoothstep(1.4,1.16,p.y))b=uCol[1]; } else if(p.y>1.12&&ax<v+.034)b=uCol[0]*.45; if(p.y<=1.12)b*=1.-.7*band(ax,.0016); if(length(vec2(p.x-.012,p.y-1.085))<.007)b=vec3(.02); if(p.x<-.075&&p.x>-.12&&abs(p.y-1.31-.12*abs(fract(p.x*60.)-.5))<.008)b=vec3(.8); } }
 else if(id==6){ if(arm&&sl.y>.2+.02*sin(p.z*150.)+.012*sin(p.x*310.))return; if(loose&&p.y>1.04)return; b=uCol[0]; sh=1.; if(!arm&&abs(p.y-1.115-.01*p.x)<.02)b=vec3(.35,.36,.37); }
 c=b*sh; }
void dressPants(inout vec3 c,vec3 p){ if(uFit.x>3.5&&uFit.x<5.5&&p.y>.125)c=uCol[2]*min(1.6,lum(c)/${lumOf(PANTS)}); }
void dressPack(inout vec3 c){ if(uFit.x<.5||uFit.x>2.5)return; c=c.g>c.b*1.5?uCol[4]*lum(c)/${lumOf(LIME)}:uCol[3]*min(1.5,lum(c)/${lumOf(PACK)}); }
`;
function makeMaterial(uDecal, uDetail, uFace, uBrow, uFit, uCol, uFem, uHair) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0 }); m.userData.detail = uDetail;
  m.onBeforeCompile = sh => {
    sh.uniforms.uFace = uFace; sh.uniforms.uBrow = uBrow; sh.uniforms.uDecal = uDecal; sh.uniforms.uFit = uFit; sh.uniforms.uFem = uFem; sh.uniforms.uHair = uHair; sh.uniforms.uCol = uCol; sh.uniforms.uDetail = { value: uDetail };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec4 uFit; uniform float uFem; attribute vec3 aFem; attribute vec3 aFlat; attribute vec3 aFlatN; attribute float aKind; attribute vec2 aUv; flat varying float vKind; varying vec3 vBind; varying vec3 vBindN; varying vec2 vDUv;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nbool onIt=fract(aKind)>.1, cloth=aKind>.5&&aKind<1.5; vec3 outN=normal; if(cloth&&uFit.y>.5&&dot(aFlatN,aFlatN)>.5)outN=objectNormal=aFlatN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nif(cloth&&uFit.y>.5)transformed+=aFlat; if(cloth)transformed+=outN*uFit.z; else if(onIt)transformed+=normalize(vec3(position.x*.6,max(0.,position.y-1.36)*1.2,position.z-.012))*uFit.z*1.15*smoothstep(1.57,1.47,position.y); if(uFit.w>.5&&aKind>10.5&&aKind<11.5)transformed=vec3(0.,1.62,0.);\nvKind=aKind; vBind=position-aFem*uFem; vBindN=normal; vDUv=aUv;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
#define HD ${HD}
uniform sampler2D uDecal,uDetail; uniform vec3 uHair; flat varying float vKind; varying vec3 vBind; varying vec3 vBindN; varying vec2 vDUv;
${HEADSHADE}
${DRESS}
vec3 tri(vec3 p,vec3 w,float s){return texture2D(uDetail,p.zy*s).rgb*w.x+texture2D(uDetail,p.xz*s).rgb*w.y+texture2D(uDetail,p.xy*s).rgb*w.z;}
float surfH; float surfR; float surfM; vec3 surfE;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ int K=int(vKind+.5); vec3 p=vBind; vec3 w=pow(abs(normalize(vBindN)),vec3(4.)); w/=dot(w,vec3(1.));
 vec3 c=diffuseColor.rgb; surfH=0.; surfR=.8; surfM=0.; surfE=vec3(0.);
 float grime=nz(p*31.)*.6+nz(p*97.)*.4;
 if(K==0){ vec3 h=p+vec3(0.,HD,0.); surfR=.6+.16*nz(p*260.); face(c,h,surfR); float pore=nz(p*1500.); surfH=(tri(p,w,14.).b-.5)*.00012+pore*.00005*(1.-clamp(length(fwidth(p))*900.-.3,0.,1.));
   // light under the skin: warm, strongest where it is thin and where the surface turns from the eye
   float thin=max(smoothstep(.066,.078,abs(p.x)),exp(-pow(length(h-vec3(0.,1.622,-.104))/.018,2.)));
   surfE=c*vec3(.06,.03,.022)*(1.+1.3*thin+.8*(1.-abs(normalize(vNormal).z))); }
 else if(K==1){ int fit=int(uFit.x+.5); bool loose=fract(vKind)>.1; dressJacket(c,p,normalize(vBindN),loose);
   vec3 d=tri(p,w,7.),f=tri(p,w,31.); surfH=d.g*.0009+f.r*.00014; surfR=.54+.2*d.r; c*=.93+.14*d.g;
   float zip=(fit==3||fit==5||fit==6?0.:1.)*step(p.z,-.04)*step(1.01,p.y)*step(p.y,1.49);
   c=mix(c,vec3(.012),band(abs(p.x),.0075)*zip); c=mix(c,vec3(.3),band(abs(p.x),.0028)*step(.45,fract(p.y*240.))*zip);
   float pk=abs(abs(p.x)-.098-(1.17-p.y)*.35); c=mix(c,vec3(.01),band(pk,.004)*step(float(fit),4.5)*step(1.04,p.y)*step(p.y,1.16)*step(p.z,-.04));
   vec2 bd=vec2(p.x+.092,p.y-1.335); if(fit<3&&p.z<-.06&&abs(bd.x)<.026&&abs(bd.y)<.018){c=vec3(.56,.63,.66)*.25; if(abs(bd.y)<.009)c=vec3(.55,.8,.04)*step(.35,nz(p*260.));}
   c=mix(c,c*vec3(.7,.62,.5),smoothstep(.55,.8,nz(p*13.))*smoothstep(1.25,1.02,p.y)*(fit==5?.15:.7));
   if(fit==3){ surfR=.95; surfH+=.0008*nz(p*420.); } else if(fit==5){ surfR=.82; surfH=f.r*.0003+d.g*.0006; } else if(fit==4){ surfR=.42; }
   else if(fit==6&&!loose){ vec2 sl=sleeve(p); if(!(sl.x>.5&&sl.y>.2+.02*sin(p.z*150.)+.012*sin(p.x*310.))){ surfR=.2; surfH=tri(p,w,3.4).g*.006+tri(p,w,9.).g*.0005; } } }
 else if(K==2){ if(fract(vKind)<.1)dressPants(c,p); vec3 d=tri(p,w,9.),f=tri(p,w,26.); surfH=d.g*.0014+f.r*.0004; surfR=.9; c*=.85+.3*f.r;
   float side=smoothstep(.82,.9,vBindN.x*sign(p.x))*step(p.y,.99)*step(.13,p.y)*(uFit.x>4.5&&uFit.x<5.5?0.:uFit.x>3.5&&uFit.x<4.5?1.5:1.);
   c=mix(c,vec3(.5,.53,.5),band(abs(p.z-.004-.016),.0055)*side); c=mix(c,vec3(.5,.53,.5),band(abs(p.z-.004+.004),.0055)*side);
   c=mix(c,vec3(.19,.14,.09),smoothstep(.5,.75,grime)*smoothstep(.42,.1,p.y)*.6); }
 else if(K==3){ if(uFit.x>4.5&&uFit.x<5.5)c=c*.12+.004; surfR=uFit.x>4.5&&uFit.x<5.5?.22:.68; surfH=tri(p,w,22.).b*.0006; c=mix(c,vec3(.17,.13,.09),smoothstep(.45,.75,grime)*.55); }
 else if(K==4){ c*=uHair; float lng=uFem*step(p.y,1.66); float st=mix(nz(vec3(p.x*1500.,p.y*190.,p.z*1500.)),nz(vec3(p.x*620.+p.y*30.,p.y*14.,p.z*620.))*.7+nz(vec3(p.x*1700.,p.y*24.,p.z*1700.))*.3,lng); c*=.6+.8*st; surfH=st*mix(.0004,.0007,lng); surfR=mix(.9,.52,lng); }
 else if(K==5){ float glint=eyeball(c,p+vec3(0.,HD,0.),surfR); surfE=c*.09+vec3(glint); }
 else if(K==7){ surfR=.28; surfM=.55; c*=.85+.3*step(.5,fract(p.x*210.+p.y*210.)); surfE=c*.05; }
 else if(K==8){ dressPack(c); vec3 d=tri(p,w,4.5),f=tri(p,w,19.); surfH=d.g*.0022+f.r*.00045; surfR=.6+.25*f.r; c*=.88+.26*f.r;
   c=mix(c,vec3(.14,.11,.08),smoothstep(.52,.78,grime)*smoothstep(1.2,.99,p.y)*.65); }
 else if(K==9){ vec4 t=texture2D(uDecal,vDUv); if(t.a<.5)discard; c=t.rgb*(.86+.2*tri(p,w,19.).r); surfR=.55; surfH=tri(p,w,4.5).g*.0022; c=mix(c,vec3(.14,.11,.08),smoothstep(.6,.85,grime)*.3); }
 else if(K==10){ float side=sign(p.x); float u=(p.x-side*.454)*side*.5+(p.y-.947)*-.866;
   float edge=.112+.004*sin(p.z*600.);
   if(u<edge){ c=vec3(.0075,.0075,.0085)*(.8+1.2*tri(p,w,30.).r); if(abs(u-edge+.005)<.0022)c*=3.; surfR=.75; surfH=tri(p,w,24.).r*.0005+.001; }
   else { surfR=.55; c=mix(c,c*vec3(1.12,.86,.82),.4*smoothstep(.14,.17,u)); surfH=nz(p*700.)*.00015+.0006*band(abs(u-.128),.001); surfE=c*vec3(.1,.035,.02); } }
 else if(K==11){ surfH=tri(p,w,34.).r*.0004; surfR=.86; }
 else if(K==12){ float a=nz(vec3(p.x*420.,p.y*260.,p.z*420.)),b=nz(p*95.); c*=.5+.55*a+.35*b; surfH=a*.0011+b*.0022; surfR=1.; surfE=c*.06; }
 else if(K==13){ vec3 d=tri(p,w,3.4); surfR=.2; surfH=d.g*.006+tri(p,w,9.).g*.0005; }
 else if(K==14){ vec3 d=tri(p,w,7.),f=tri(p,w,31.); c*=.86+.2*d.r+.1*nz(p*19.); surfH=d.g*.0011+f.r*.0003; surfR=.93; }
 else if(K==15){ surfR=.2+.35*smoothstep(.55,.8,grime); c=mix(c,c*.55,smoothstep(.62,.7,nz(p*vec3(60.,220.,60.)))*.35); }
 else if(K==16){ surfR=.08; surfM=.3; }
 else if(K==17){ surfR=.3; surfM=.25; c=mix(c,vec3(.025),smoothstep(.72,.76,nz(p*38.))); }
 else if(K==18){ surfR=.06; float t=smoothstep(1.638-HD,1.684-HD,p.y), f=pow(1.-abs(normalize(vNormal).z),3.); c=mix(vec3(.075,.045,.022),vec3(.012,.014,.017),t); diffuseColor.a=min(.92,mix(.44,.72,t)+.45*f); } // glasses: darker above, brown below, more mirror where one looks along them
 else { surfR=.45; }
 diffuseColor.rgb=c; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=surfR;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=surfM;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 sp=-vViewPosition, sx=dFdx(sp), sy=dFdy(sp), r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1)*faceDirection;
 vec3 gr=sign(det)*(dFdx(surfH)*r1+dFdy(surfH)*r2); normal=normalize(abs(det)*normal-gr); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=surfE;'); lit(sh);
  };
  return m;
}

/* ================= the other body ================= */
// Aruzhan and Zhanna: the same mesh and skeleton, every point moved by femWarp; paint keeps asking the old place (aFem is taken off again in the shader)
const KEYS = (k, y) => { if (y <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (y <= k[i][0]) return lerp(k[i - 1][1], k[i][1], ss(k[i - 1][0], k[i][0], y)); return k[k.length - 1][1]; };
const FSX = [[.84, 1.0], [.95, 1.09], [1.02, .97], [1.10, .81], [1.19, .84], [1.31, .9], [1.42, .9], [1.48, .88]], FSZ = [[.84, 1.0], [.95, 1.05], [1.03, .95], [1.11, .84], [1.2, .88], [1.33, .93], [1.48, .88]], FLEG = [[.14, 1], [.2, .9], [.36, .93], [.5, .86], [.7, .93], [.88, 1.02]];
const bell = (v, c, w) => Math.exp(-(((v - c) / w) ** 2));
/** where a point of the bind pose goes; k = kind of the surface */
function femWarp(x, y, z, k, o) {
  const K = Math.round(k), ax = Math.abs(x), s = x < 0 ? -1 : 1; let X = x, Y = y, Z = z;
  if (K === 8 || K === 9 || K === 10 || K === 3) return o.set(x, y, z);                        // the box, the gloves, the shoes
  const headish = K === 0 || K === 4 || K === 5 || K === 11 || K >= 14 || y > 1.57;
  if (y < 1.5 && !(K === 0) && !(K === 4)) {
    const arm = ss(.15, .2, ax) * ss(.99, 1.06, y + (ax - .15) * .6), t = 1 - arm;
    if (arm > 0) { // thinner sleeves, narrower shoulders
      const a = (ax - SHX) * AD + (y - 1.425) * AY, w = arm * .2 * ss(.54, .47, a), cx = s * (SHX + a * AD), cy = 1.425 + a * AY;
      X -= (x - cx) * w; Y -= (y - cy) * w; Z -= (z - .012) * w;
      const top = arm * .5 * ss(.1, -.03, a); X -= s * .024 * top; Y -= .008 * top;
    }
    if (y > .84) {
      X += x * (KEYS(FSX, y) - 1) * t; Z += (z - .008) * (KEYS(FSZ, y) - 1) * t * ss(.17, .1, z);
      Z -= .034 * bell(ax, .066, .05) * bell(y, 1.295, .058) * ss(-.02, -.085, z) * t;
      Z += .02 * bell(ax, .066, .06) * bell(y, .925, .07) * ss(.01, .07, z) * t;
    }
    if (y < .93) {
      const q = ss(.93, .84, y), m = KEYS(FLEG, y) - 1, cx = s * lerp(.112, .092, sat((y - .1) / .8));
      X += (x - cx) * m * q; Z += (z - .006) * m * q;
    }
  }
  if (headish) {
    const H = y + HD;
    if (K === 0) {
      const n = ss(1.45, 1.49, y) * ss(1.565, 1.54, y) * ss(-.066, -.045, z); X -= x * .15 * n; Z -= (z - .014) * .15 * n;                  // the neck
      const f = ss(.03, -.02, z), jaw = ss(1.65, 1.585, H) * ss(1.545, 1.565, H) * f; X -= x * .13 * jaw;                                      // a narrower jaw
      const chin = ss(1.594, 1.572, H) * ss(-.03, -.055, z); Y += .0055 * chin; Z += .003 * chin;
      if (ax < .024 && z < -.086 && H > 1.608 && H < 1.664) { const w = ss(1.664, 1.645, H) * ss(1.608, 1.616, H); Z += (-.086 - z) * .3 * w; X -= x * .24 * w * ss(-.088, -.096, z); Y += .0012 * w * ss(-.09, -.1, z); }
      Z += .0035 * bell(H, 1.679, .008) * ss(.06, .04, ax) * ss(-.06, -.075, z);                                                               // no brow ridge
      Z -= .0024 * bell(H, 1.5965, .0075) * ss(.024, .008, ax) * ss(-.075, -.088, z);                                                          // fuller lips
    }
    if (K === 0 || K === 5) { const e = Math.hypot(ax - .0315, H - 1.662, z + .0685), w = .13 * ss(.034, .017, e) * ss(-.045, -.06, z); X += s * (ax - .0315) * w; Y += (H - 1.662) * w; }  // bigger eyes
  }
  return o.set(X, Y, Z);
}
/** both sets of points of a geometry, made once; body(geo, true) puts the woman's on */
function body(geo, fem) {
  const u = geo.userData; if (!u.pos) { u.pos = geo.attributes.position; u.nor = geo.attributes.normal; }
  if (fem && !u.femPos) {
    const P = u.pos.array, N = u.nor.array, K = geo.attributes.aKind.array, n = u.pos.count, A = new Float32Array(n * 3), M = new Float32Array(n * 3), D = new Float32Array(n * 3), a = V(), b = V(), c = V(), d = V(), e = .002;
    for (let i = 0; i < n; i++) {
      const j = i * 3, x = P[j], y = P[j + 1], z = P[j + 2], k = K[i]; femWarp(x, y, z, k, a); A[j] = a.x; A[j + 1] = a.y; A[j + 2] = a.z; D[j] = a.x - x; D[j + 1] = a.y - y; D[j + 2] = a.z - z;
      if (Math.abs(D[j]) + Math.abs(D[j + 1]) + Math.abs(D[j + 2]) < 1e-6) { M[j] = N[j]; M[j + 1] = N[j + 1]; M[j + 2] = N[j + 2]; continue; }
      // the normal goes with the inverse transpose of the bend: cross products of the moved axes
      femWarp(x + e, y, z, k, b).sub(a); femWarp(x, y + e, z, k, c).sub(a); femWarp(x, y, z + e, k, d).sub(a);
      const nx = N[j], ny = N[j + 1], nz = N[j + 2], q = V().crossVectors(c, d).multiplyScalar(nx).addScaledVector(V().crossVectors(d, b), ny).addScaledVector(V().crossVectors(b, c), nz).normalize(); M[j] = q.x; M[j + 1] = q.y; M[j + 2] = q.z;
    }
    u.femPos = new THREE.BufferAttribute(A, 3); u.femNor = new THREE.BufferAttribute(M, 3); geo.setAttribute('aFem', new THREE.BufferAttribute(D, 3));
  }
  geo.setAttribute('position', fem ? u.femPos : u.pos); geo.setAttribute('normal', fem ? u.femNor : u.nor);
}
/** long hair out of the cap or the helmet: behind the ears, over the hood and down in front of the shoulders (heights as in the finished head) */
function* hairLong() {
  const tmp = new THREE.Color(), P = [ell([0, 1.62, .036], [.085, .078, .073], { k: .02 }), cone([0, 1.595, .072], [0, 1.515, .092], .05, .046, { k: .03 }),
    ell([0, 1.62, -.066], [.07, .1, .072], { sub: true, k: .012 }), ell([0, 1.75, .01], [.12, .085, .13], { sub: true, k: .006 })];
  for (const s of [-1, 1]) P.push(cone([s * .073, 1.645, -.008], [s * .079, 1.55, -.012], .016, .023, { k: .03 }), cone([s * .07, 1.64, .02], [s * .08, 1.53, .02], .02, .03, { k: .03 }), cone([s * .079, 1.55, -.012], [s * .078, 1.465, -.066], .023, .025, { k: .03 }), cone([s * .092, 1.47, -.055], [s * .087, 1.38, -.122], .019, .017, { k: .03 }), cone([s * .078, 1.465, -.066], [s * .066, 1.36, -.128], .025, .019, { k: .03 }), cone([s * .087, 1.38, -.122], [s * .078, 1.29, -.148], .017, .005, { k: .02 }), cone([s * .066, 1.36, -.128], [s * .06, 1.27, -.152], .019, .005, { k: .02 }));
  yield* sculpt({ prims: P, lo: [-.14, 1.24, -.185], hi: [.14, 1.72, .16], h: .0042, tris: 9000, kind: 4,
    disp: (x, y, z) => .002 * noise(x * 120 + y * 6, y * 4, z * 120) + .0008 * noise(x * 330, y * 5, z * 330),
    skin: (x, y) => { const h = ss(1.47, 1.575, y); return [[B.head, h], [B.chest, 1 - h]]; },
    paint: (x, y, z) => tmp.copy(HAIR).multiplyScalar(.8 + .55 * sat(.5 + noise(x * 230, y * 10, z * 230))) });
}

/* ================= outfits ================= */
/** hero.set({outfit, helmet}); names are for the shop and the player */
export const OUTFITS = [
  { id: 'default', name: 'Куртка', fit: 0 },
  { id: 'jersey', name: 'Кофта', fit: 4, flat: 1, puff: .003, col: ['#c8553d', '#f2ede1', '#2a3138'] },
];
export const HELMETS = [{ id: 'cap', name: 'Кепка' }, { id: 'bike', name: 'Велошлем', make: helmetBike }];
/** what the parts push goes into a geometry of its own (same attributes, same material, same skeleton) */
function collect(fn) {
  for (const k in OUT) OUT[k].length = 0;
  const it = fn(); if (it) while (!it.next().done); const g = toGeometry(); for (const k in OUT) OUT[k].length = 0; return g;
}
function toGeometry() {
  const g = new THREE.BufferGeometry(), at = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
  at('position', OUT.p, 3); at('normal', OUT.n, 3); at('color', OUT.c, 3); at('aKind', OUT.k, 1); at('aUv', OUT.uv, 2); at('skinWeight', OUT.sw, 4);
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(OUT.si, 4)); g.setIndex(OUT.i); return g;
}
/** the jacket without its quilting: where each point lies on the smooth body, once, on the first outfit that needs it */
function flatten(geo, [v0, v1, i0, i1]) {
  if (geo.attributes.aFlat) return;
  const n = geo.attributes.position.count, P = (geo.userData.pos || geo.attributes.position).array, d = new Float32Array(n * 3), dn = new Float32Array((geo.userData.nor || geo.attributes.normal).array), q = V(), m = v1 - v0, pos = new Float32Array(m * 3);
  for (let i = v0; i < v1; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; q.set(x, y, z); let nr;
    for (let k = 0; k < 2; k++) { nr = _x; const e = .004, f = torsoF, f0 = f(q.x, q.y, q.z); nr.set(f(q.x + e, q.y, q.z) - f0, f(q.x, q.y + e, q.z) - f0, f(q.x, q.y, q.z + e) - f0).normalize(); q.addScaledVector(nr, -f0); }
    const s = x < 0 ? -1 : 1, al = (Math.abs(x) - SHX) * AD + (y - 1.425) * AY, arm = al > .05 && Math.abs(x) > .17 + Math.max(0, 1.3 - y) * .05;
    let w = .0024 * noise(x * 11, y * 13, z * 11) + .001 * noise(x * 34, y * 40, z * 34);
    if (arm) w += .0036 * Math.exp(-(((al - UA) / .07) ** 2)) * Math.sin(al * 170 + 4 * noise(x * 18, y * 18, z * 18)); else w += .003 * Math.exp(-(((y - 1.09) / .06) ** 2)) * Math.sin(y * 120 + s * x * 60 + 4 * noise(x * 9, y * 9, z * 9));
    q.addScaledVector(nr, w); d[i * 3] = q.x - x; d[i * 3 + 1] = q.y - y; d[i * 3 + 2] = q.z - z; pos[(i - v0) * 3] = q.x; pos[(i - v0) * 3 + 1] = q.y; pos[(i - v0) * 3 + 2] = q.z;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(Array.from(geo.index.array.subarray(i0, i1), i => i - v0)); g.computeVertexNormals(); dn.set(g.attributes.normal.array, v0 * 3);
  geo.setAttribute('aFlat', new THREE.BufferAttribute(d, 3)); geo.setAttribute('aFlatN', new THREE.BufferAttribute(dn, 3));
}
/** a coat below the waist: open in front, follows the thighs; edge(a) → extra length at the hem; tip: a fur roll along the hem */
/** the strip of the atlas laid on the jacket: from → to along the text, width across */
/** a shell round the skull (bind heights before HD): low(a) → its lower edge, a = 0 at the forehead */
function shell(R, C, low, paint, kind = 15, squash = null) {
  const NA = 56, NE = 16, p = [], idx = [], v = V();
  for (let j = 0; j <= NE; j++) for (let i = 0; i <= NA; i++) {
    const a = i / NA * Math.PI * 2, f = a > Math.PI ? a - Math.PI * 2 : a, e0 = Math.asin(clamp((low(f) - C[1]) / R[1], -.95, .95)), e = lerp(e0, Math.PI / 2, j / NE);
    v.set(C[0] + Math.sin(a) * Math.cos(e) * R[0], C[1] + Math.sin(e) * R[1] - HD, C[2] - Math.cos(a) * Math.cos(e) * R[2]); if (squash) squash(v, a, e); p.push(v.x, v.y, v.z);
  }
  for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); push(g, { kind, skin: B.head, paint });
  const inner = g.clone().scale(.985, 1, .985); inner.index.array.reverse(); const n = inner.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] *= -1; push(inner, { kind: 6, skin: B.head, color: '#17171a' });
  const rim = []; for (let i = 0; i < NA; i++) rim.push(V(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])); push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, true), 110, .0055, 6, true), { kind: 6, skin: B.head, color: '#17171a' });
}
function chinStrap(x, y, z, color = '#1a1a1c') { push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-x, y - HD, z), V(-.074, 1.60 - HD, -.012), V(-.04, 1.558 - HD, -.052), V(0, 1.548 - HD, -.062), V(.04, 1.558 - HD, -.052), V(.074, 1.60 - HD, -.012), V(x, y - HD, z)]), 40, .0048, 5), { kind: 2, skin: B.head, color }); }
let LENS = [1, 0, 1, 0];                                           // glasses on the ready-made head: how much wider, further ahead, how tall; the last: how much bigger the helmet
function helmetBike() {
  const tmp = new THREE.Color();
  shell([.1 + .004 * LENS[3], .098 + .013 * LENS[3], .134 + .004 * LENS[3]], [0, 1.695, .02 - .002 * LENS[3]], a => 1.71 - .018 * Math.abs(Math.sin(a)) - .012 * ss(2, 3.1, Math.abs(a)), (x, y, z) => {
    const lane = Math.abs(((x / .038 + 10.5) % 1) - .5), hole = lane < .24 && y > 1.71 - HD && Math.abs(z - .015) < .088 && Math.sin(z * 62 + Math.round(x / .038) * 1.4) > -.35; return tmp.set(hole ? '#0c0c0e' : Math.abs(x) < .058 ? '#23272b' : '#f0ece2');
  });
  for (const s of [-1, 1]) for (const z of [-.055, .06]) push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s * .09, 1.70 - HD, z), V(s * .084, 1.65 - HD, z * .45), V(s * .076, 1.602 - HD, -.01)]), 12, .003, 4), { kind: 2, skin: B.head, color: '#1a1a1c' });
  chinStrap(.076, 1.605, -.01);
  // sports glasses: two curved lenses one looks through (kind 18, drawn last of this mesh), a thin frame round each, a bridge over the nose, temples that go behind the ears
  const X = .0835 * LENS[0], on = (a, y, o = 0) => { const r = 1 - 32 * y * y; return V(Math.sin(a) * (X * r + o), 1.665 - HD + y, -.004 - Math.cos(a) * (.1035 * r - LENS[1] + o)); }, tube = (pts, r, color, closed = false, n = 24) => push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), n, r, 6, closed), { kind: 6, skin: B.head, color });
  const A0 = .13, A1 = 1.1, top = u => .0165 - .004 * u * u - .003 * (1 - u) ** 6, low = u => -.0245 * Math.sin(Math.PI * (.2 + .7 * u)) ** .7 + .009 * (1 - u) ** 5 + .006 * u ** 4, DARK = '#1b1e21', lenses = [];
  for (const s of [-1, 1]) {
    const N = 16, M = 6, p = [], nr = [], ix = [], at = (u, v) => on(s * lerp(A0, A1, u), lerp(low(u), top(u), v)), edge = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { const q = at(i / N, j / M); p.push(q.x, q.y, q.z); q.set(q.x / X, (q.y - 1.665 + HD) * 6, (q.z + .004) / .11).normalize(); nr.push(q.x, q.y, q.z); }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; if (s > 0) ix.push(a, a + 1, b, a + 1, b + 1, b); else ix.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setIndex(ix); lenses.push(g);
    for (let i = 0; i <= 10; i++) edge.push(at(i / 10, 1)); for (let i = 10; i >= 0; i--) edge.push(at(i / 10, 0)); tube(edge, .0013, DARK, true, 64);
    const hinge = at(1, .82); tube([hinge, V(s * X * .985, hinge.y + .001, -.03), V(s * X * .985, hinge.y - .001, -.004), V(s * X * .975, hinge.y - .009, .022), V(s * X * .95, hinge.y - .026, .034)], .0021, DARK, false, 18); tube([V(s * X * .99, hinge.y + .001, -.034), V(s * X * .992, hinge.y, -.008)], .0026, '#c8553d', false, 4);
    tube([at(.02, .3), at(0, .12).add(V(-s * .002, -.003, .007))], .002, DARK, false, 4);
  }
  tube([on(-A0, .0115), on(0, .0145, .001), on(A0, .0115)], .0019, DARK, false, 10); for (const g of lenses) push(g, { kind: 18, skin: B.head, color: '#1d1a17' });
}

/* ================= poses ================= */
// a pose is one flat array: blending two poses is blending numbers, and IK is solved after the blend
const F = {}; let SIZE = 0; const field = (n, l) => { F[n] = SIZE; SIZE += l; };
field('root', 3); field('rootQ', 4); field('hips', 3); field('hipsR', 3); field('spine', 3); field('head', 3); field('jaw', 1); field('blink', 1); field('shrug', 2); field('brow', 2); field('frown', 1); field('smile', 1);
for (const s of ['L', 'R']) { field('hand' + s, 3); field('handF' + s, 3); field('handP' + s, 3); field('elbow' + s, 3); field('curl' + s, 3); }
for (const s of ['L', 'R']) { field('foot' + s, 3); field('footR' + s, 2); field('knee' + s, 3); }
const set = (p, n, a, b, c, d) => { const o = F[n]; p[o] = a; if (b === undefined) return; p[o + 1] = b; if (c === undefined) return; p[o + 2] = c; if (d !== undefined) p[o + 3] = d; };
const get = (p, n, v) => v.set(p[F[n]], p[F[n] + 1], p[F[n] + 2]);
const mix = (a, b, t) => { // a → towards b
  if (a[F.rootQ] * b[F.rootQ] + a[F.rootQ + 1] * b[F.rootQ + 1] + a[F.rootQ + 2] * b[F.rootQ + 2] + a[F.rootQ + 3] * b[F.rootQ + 3] < 0) for (let i = 0; i < 4; i++) a[F.rootQ + i] *= -1;
  for (let i = 0; i < SIZE; i++) a[i] += (b[i] - a[i]) * t; return a;
};

const BP = BONES.map(b => b.pos), OFF = BONES.map((b, i) => b.parent ? b.pos.clone().sub(BP[B[b.parent]]) : b.pos.clone());
const WQ = BONES.map(() => new THREE.Quaternion()), WP = BONES.map(() => V());
const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _x = V(), _y = V(), _z = V(), _a = V(), _b = V(), _c = V(), _d = V(), _pole = V();
function basisQ(y, pole, out) { _y.copy(y).normalize(); _z.copy(pole).addScaledVector(_y, -pole.dot(_y)); if (_z.lengthSq() < 1e-8) _z.set(0, 0, 1).addScaledVector(_y, -_y.z); _z.normalize(); _x.crossVectors(_y, _z); return out.setFromRotationMatrix(_m.makeBasis(_x, _y, _z)); }
const euler = (pitch, yaw, roll, out) => out.setFromEuler(_e.set(-pitch, yaw, roll, 'YXZ'));
const child = (i, parent) => WP[i].copy(OFF[i]).applyQuaternion(WQ[parent]).add(WP[parent]);
/** trunk, neck, head and shoulders */
function trunk(p) {
  get(p, 'hips', WP[B.hips]); euler(p[F.hipsR], p[F.hipsR + 1], p[F.hipsR + 2], WQ[B.hips]);
  let par = B.hips;
  for (const i of [B.spine, B.mid, B.chest]) { child(i, par); WQ[i].copy(WQ[par]).multiply(euler(p[F.spine] / 3, p[F.spine + 1] / 3, p[F.spine + 2] / 3, _q)); par = i; }
  child(B.neck, B.chest); WQ[B.neck].copy(WQ[B.chest]).multiply(euler(p[F.head] * .4, p[F.head + 1] * .45, p[F.head + 2] * .4, _q));
  child(B.head, B.neck); WQ[B.head].copy(WQ[B.neck]).multiply(euler(p[F.head] * .6, p[F.head + 1] * .55, p[F.head + 2] * .6, _q));
  for (const [n, s, k] of [['L', -1, 0], ['R', 1, 1]]) { const c = B['clav' + n]; child(c, B.chest); WQ[c].copy(WQ[B.chest]).multiply(_q.setFromEuler(_e.set(0, 0, s * p[F.shrug + k]))); child(B['arm' + n], c); }
}
const ARM_MIN = .148;                                                  // hand to shoulder with the elbow folded 150°
const GRIP = [.074, .03, .0];                                          // where a held thing sits in the hand: along fingers, off the palm, towards the thumb
/** two-bone IK: from WP[root] to target; returns the middle joint in _a */
function ik(rootP, target, la, lb, pole, min = Math.abs(la - lb) + .02) {
  _d.copy(target).sub(rootP); let d = _d.length(); _d.normalize(); d = clamp(d, min, (la + lb) * .9995);
  const ca = clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1);
  _pole.copy(pole).addScaledVector(_d, -pole.dot(_d)).normalize();
  _a.copy(rootP).addScaledVector(_d, la * ca).addScaledVector(_pole, la * Math.sqrt(1 - ca * ca));
  target.copy(rootP).addScaledVector(_d, d);
  return _a;
}
const restArm = [-1, 1].map(s => { const q = basisQ(HANDF(s), V(0, 0, 1), new THREE.Quaternion()); return q.invert(); });
const restHand = [-1, 1].map(s => basisQ(HANDF(s), HANDP(s), new THREE.Quaternion()).invert());
// the bones of a leg are not quite plumb at rest: each turn starts from its own direction, or the foot lands 3 cm beside its place
const [restThigh, restShin] = ['shin', 'foot'].map(b => ['L', 'R'].map(n => basisQ(OFF[B[b + n]], V(0, 0, -1), new THREE.Quaternion()).invert()));
const hQ = new THREE.Quaternion(), tg = V(), elb = V(), pole = V(), hf = V(), hp = V();
const foreAxis = [-1, 1].map(s => HANDF(s).normalize()), curlAxis = [-1, 1].map(s => HANDF(s).cross(HANDP(s)).normalize());        // turning about it moves the fingers towards the palm
const thumbAxis = [-1, 1].map(s => handPt(s, .093, .022, .06).sub(handPt(s, .022, .006, .018)).normalize().cross(HANDP(s).multiplyScalar(.6).addScaledVector(HANDW(s), -.8)).normalize());
/** turn of the upper arm about itself that this elbow needs, degrees, + outwards (same zero as bends()) */
const eInv = new THREE.Quaternion(), eQ = new THREE.Quaternion(), eUp = V(), eFore = V(), eD = V(), eN = V(), eY = V(), eAxis = V(), eTry = V();
function elbowTurn(sh, el, wr, s) {
  eInv.copy(WQ[B.chest]).invert(); eUp.copy(el).sub(sh).normalize().applyQuaternion(eInv); eFore.copy(wr).sub(el).normalize().applyQuaternion(eInv);
  if (eUp.dot(eFore) > .98) return 5;                              // straight: nothing to say
  eQ.setFromUnitVectors(eD.set(s * .7071, 0, -.7071), eUp); eN.set(-s * .7071, 0, -.7071).applyQuaternion(eQ); eY.set(0, 1, 0).applyQuaternion(eQ);
  eFore.addScaledVector(eUp, -eFore.dot(eUp)).normalize();
  return Math.atan2(eFore.dot(eY), eFore.dot(eN)) * 57.2958;
}
/** beyond the shoulder's range the elbow swings round the line shoulder → hand until it is inside; elb and _pole are updated */
function elbowLimit(sh, wr, s) {
  for (let it = 0; it < 3; it++) {
    const t = elbowTurn(sh, elb, wr, s), d = ((t - 5 + 540) % 360) - 180, over = d - clamp(d, -97, 100);
    if (Math.abs(over) < .5) return;
    eAxis.copy(wr).sub(sh).normalize();
    let best = 1e9;
    for (const sign of [1, -1]) {
      eTry.copy(elb).sub(sh).applyAxisAngle(eAxis, sign * over * .01745).add(sh);
      const t2 = elbowTurn(sh, eTry, wr, s), d2 = ((t2 - 5 + 540) % 360) - 180, o2 = Math.abs(d2 - clamp(d2, -97, 100));
      if (o2 < best) { best = o2; _d.copy(eTry); }
    }
    elb.copy(_d); _pole.copy(elb).sub(sh); _pole.addScaledVector(eAxis, -_pole.dot(eAxis)).normalize();
  }
}
function arm(p, n, s, k) {
  const up = B['arm' + n], fo = B['fore' + n], ha = B['hand' + n], sh = WP[up];
  get(p, 'handF' + n, hf).normalize(); get(p, 'handP' + n, hp);
  basisQ(hf, hp, hQ).multiply(restHand[k]);
  // the pose gives where the held thing is; the wrist is behind it
  const P0 = HANDP(s), F0 = HANDF(s);
  _c.copy(F0).multiplyScalar(GRIP[0]).addScaledVector(P0, GRIP[1]).applyQuaternion(hQ);
  get(p, 'hand' + n, tg).sub(_c);
  get(p, 'elbow' + n, pole).applyQuaternion(WQ[B.chest]);
  elb.copy(ik(sh, tg, UA, FA, pole, ARM_MIN));
  elbowLimit(sh, tg, s);
  _b.copy(elb).sub(sh).normalize(); basisQ(_b, _pole, WQ[up]).multiply(restArm[k]); WP[fo].copy(elb);
  _b.copy(tg).sub(elb).normalize(); basisQ(_b, _pole, WQ[fo]).multiply(restArm[k]);
  // the forearm turns half the way with the palm
  _c.copy(P0).applyQuaternion(WQ[fo]); _c.addScaledVector(_b, -_c.dot(_b)).normalize(); hp.copy(P0).applyQuaternion(hQ); hp.addScaledVector(_b, -hp.dot(_b)).normalize();
  if (hp.lengthSq() > .1) { const a = Math.atan2(_d.crossVectors(_c, hp).dot(_b), _c.dot(hp)); WQ[fo].premultiply(_q.setFromAxisAngle(_b, a * .55)); }
  WP[ha].copy(tg); WQ[ha].copy(hQ); fingers(p, n, k);
}
function fingers(p, n, k) {
  const ha = B['hand' + n], curl = F['curl' + n]; hQ.copy(WQ[ha]);
  for (const [f, j] of [['thumb', 0], ['index', 1], ['rest', 2]]) {
    const b1 = B[f + '1' + n], b2 = B[f + '2' + n], a = p[curl + j]; child(b1, ha);
    const ax = j === 0 ? thumbAxis[k] : curlAxis[k];
    WQ[b1].copy(hQ).multiply(_q.setFromAxisAngle(ax, a * (j === 0 ? .7 : 1.25))); child(b2, b1); WQ[b2].copy(WQ[b1]).multiply(_q.setFromAxisAngle(ax, a * (j === 0 ? .9 : 1.45)));
    const b3 = B[f + '3' + n]; child(b3, b2); WQ[b3].copy(WQ[b2]);
  }
  for (const f of ['ring', 'pink']) for (const [i, up] of [[1, ha], [2, B[f + '1' + n]], [3, B[f + '2' + n]]]) { const b = B[f + i + n]; child(b, up); WQ[b].copy(WQ[B['rest' + i + n]]); }
  forearm(n, k);
}
/** the skin of the forearm goes round with the hand: turn of the hand about the forearm, out of its whole turn */
function forearm(n, k) { const fo = B['fore' + n], tw = B['tw' + n], ax = foreAxis[k]; _q.copy(WQ[fo]).invert().multiply(WQ[B['hand' + n]]); let a = 2 * Math.atan2(_q.x * ax.x + _q.y * ax.y + _q.z * ax.z, _q.w); a = Math.atan2(Math.sin(a), Math.cos(a)); WP[tw].copy(WP[fo]); WQ[tw].copy(WQ[fo]).multiply(_q.setFromAxisAngle(ax, clamp(a, -2.2, 2.2) * .92)); }
function legIK(p, n, s) {
  const th = B['thigh' + n], sn = B['shin' + n], ft = B['foot' + n]; child(th, B.hips);
  get(p, 'foot' + n, tg); get(p, 'knee' + n, pole);
  // a leg that goes straight does it softly: the last two centimetres take twice the way, or the knee snaps
  _d.copy(tg).sub(WP[th]); const d0 = _d.length(), far = THIGH + SHIN, soft = far - .017; if (d0 > soft) tg.copy(WP[th]).addScaledVector(_d, (soft + .017 * (1 - Math.exp((soft - d0) / .017))) / d0);
  elb.copy(ik(WP[th], tg, THIGH, SHIN, pole));
  _b.copy(elb).sub(WP[th]).normalize(); basisQ(_b, _pole, WQ[th]).multiply(restThigh[s < 0 ? 0 : 1]); WP[sn].copy(elb);
  _b.copy(tg).sub(elb).normalize(); basisQ(_b, _pole, WQ[sn]).multiply(restShin[s < 0 ? 0 : 1]);
  WP[ft].copy(tg); euler(-p[F['footR' + n]], p[F['footR' + n] + 1], 0, WQ[ft]);   // footR: pitch (+ toes up), yaw
}
function solve(p, bones) {
  trunk(p);
  arm(p, 'L', -1, 0); arm(p, 'R', 1, 1); legIK(p, 'L', -1); legIK(p, 'R', 1);
  WQ[B.jaw].copy(WQ[B.head]).multiply(_q.setFromAxisAngle(_c.set(1, 0, 0), -p[F.jaw]));
  WQ[B.lids].copy(WQ[B.head]).multiply(_q.setFromAxisAngle(_c.set(1, 0, 0), -p[F.blink] * .5));
  // the box hangs on its straps: when he bends, its bottom stays on his back
  packOn(p); for (const n of ['L', 'R']) WQ[B['toe' + n]].copy(WQ[B['foot' + n]]);
  for (let i = 1; i < BONES.length; i++) bones[i].quaternion.copy(_q.copy(WQ[B[BONES[i].parent]]).invert().multiply(WQ[i]));
  WQ[0].identity(); bones[B.hips].quaternion.copy(WQ[B.hips]); get(p, 'hips', bones[B.hips].position);
  get(p, 'root', bones[0].position); bones[0].quaternion.set(p[F.rootQ], p[F.rootQ + 1], p[F.rootQ + 2], p[F.rootQ + 3]).normalize();
}

// the box hangs on its straps: when he bends, its bottom stays on his back
function packOn(p) { child(B.pack, B.chest); WQ[B.pack].copy(WQ[B.chest]).multiply(_q.setFromAxisAngle(_c.set(1, 0, 0), clamp(p[F.spine] * .62, 0, .4))); }
/** how far the lowest corner of the box is under the floor; WP and WQ of chest and pack are set */
const packCorners = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) packCorners.push(V(x * PSX / 2 * .9, PCY + y * PSY / 2 * .94, PCZ + z * PSZ / 2 * .96));
function packDepth(floorAt) {
  let d = 0;
  for (const c of packCorners) { _d.copy(c).sub(BP[B.pack]).applyQuaternion(WQ[B.pack]).add(WP[B.pack]); d = Math.max(d, floorAt(_d) - _d.y); }
  return d;
}

/* ---------- base poses ---------- */
/** standing straight; everything else starts from it */
function neutral(p) {
  p.fill(0); p[F.rootQ + 3] = 1;
  set(p, 'hips', 0, HIP + .004, .005); set(p, 'spine', .02, 0, 0);
  set(p, 'brow', -.0004, .0036); set(p, 'smile', .6);      // his resting face: a smirk and one brow up
  for (const [n, s] of [['L', -1], ['R', 1]]) {
    set(p, 'hand' + n, s * .25, .80, .0); set(p, 'handF' + n, s * .08, -1, -.12); set(p, 'handP' + n, -s, 0, .15); set(p, 'elbow' + n, s * .45, -.1, 1); set(p, 'curl' + n, .2, .28, .34);
    set(p, 'foot' + n, s * .125, ANKLE, .012); set(p, 'footR' + n, 0, -s * .13); set(p, 'knee' + n, s * .12, 0, -1);
  }
  return p;
}
/** a pitched shoe turns about the ankle: the ankle goes up so that neither toe (long) nor heel dips under the floor */
function onFloor(p) {
  for (const n of ['L', 'R']) { const a = p[F['footR' + n]], y = ANKLE + (a < 0 ? Math.sin(Math.min(1.2, -a)) * .15 : Math.sin(Math.min(1.2, a)) * .062); if (p[F['foot' + n] + 1] < y) p[F['foot' + n] + 1] = y; }
}
const wave = (t, f, ph = 0) => Math.sin(t * f * 6.283 + ph);
function idle(p, t) {
  neutral(p);
  const sway = wave(t, .09) * .6 + wave(t, .037, 1) * .4, br = wave(t, .28);
  set(p, 'hips', sway * .032, HIP - .002 - Math.abs(sway) * .006 + br * .001, .005);
  set(p, 'hipsR', 0, sway * .05, sway * .045); set(p, 'spine', .025 + br * .008, -sway * .04, -sway * .065);
  p[F.shrug] = p[F.shrug + 1] = br * .012;
  set(p, 'head', .02 + wave(t, .11, 2) * .04, wave(t, .057) * .28 * ss(.3, .9, Math.abs(wave(t, .031))), sway * .03);
  for (const [n, s] of [['L', -1], ['R', 1]]) { p[F['hand' + n]] += sway * .02 + s * br * .003; p[F['hand' + n] + 2] += wave(t, .09, s) * .012; }
  const r = sat(sway * 1.5); p[F.footR + 2] -= r * .02; p[F.kneeR] += r * .1; p[F.footLy] += 0;
}
function walk(p, phase, v) {
  neutral(p);
  const S = strideAt(v), amp = sat(v / 1.6);
  for (const [n, s, off] of [['L', -1, 0], ['R', 1, .5]]) {
    const q = gaitLeg(phase + off, S), sh = q.hip - q.knee;
    const fwd = THIGH * Math.sin(q.hip) + SHIN * Math.sin(sh), down = THIGH * Math.cos(q.hip) + SHIN * Math.cos(sh);
    set(p, 'foot' + n, s * .098, HIP + q.pelvis - down, .006 - fwd); set(p, 'footR' + n, q.foot, -s * .08);
    const a = -Math.cos((phase + off) * 6.283) * .42 * amp;          // the arm goes against its own leg
    set(p, 'hand' + n, s * .258, .815 + Math.abs(a) * .07 + q.pelvis, -Math.sin(a) * .42 + .0);
    set(p, 'handF' + n, s * .08, -Math.cos(a * 1.4), -Math.sin(a * 1.4) - .12); set(p, 'elbow' + n, s * .5, 0, 1);
  }
  const bob = gaitLeg(phase, S).pelvis, c = Math.cos(phase * 6.283);
  set(p, 'hips', -.018 * Math.sin(phase * 6.283) , HIP + bob + .002, .008);
  set(p, 'hipsR', .02, -c * .08 * amp, .035 * Math.sin(phase * 6.283)); set(p, 'spine', .06, c * .16 * amp, -.035 * Math.sin(phase * 6.283)); set(p, 'head', -.03, -c * .07 * amp, 0);
}
function run(p, phase, v) {
  neutral(p);
  const k = sat((v - 2) / 3);
  for (const [n, s, off] of [['L', -1, 0], ['R', 1, .5]]) {
    const f = (phase + off) % 1, a = f * 6.283;
    const hip = .22 + lerp(.5, .72, k) * Math.cos(a), knee = .32 + (f > .34 ? lerp(1.35, 1.9, k) * Math.sin(Math.PI * sat((f - .34) / .66)) ** 1.3 : .25 * Math.sin(Math.PI * f / .34));
    const fwd = THIGH * Math.sin(hip) + SHIN * Math.sin(hip - knee), down = THIGH * Math.cos(hip) + SHIN * Math.cos(hip - knee);
    const bob = .06 * Math.abs(Math.sin(phase * 6.283)) - .09;
    set(p, 'foot' + n, s * .085, Math.max(ANKLE, HIP + bob - down), .05 - fwd); set(p, 'footR' + n, hip * .4 - knee * .45 + .1, -s * .05);
    const sw = -Math.cos(a);                                          // arm against its leg
    set(p, 'hand' + n, s * .2, 1.11 + .12 * sw, -.13 - .2 * sw); set(p, 'handF' + n, -s * .15, .25 + .55 * sw, -1); set(p, 'handP' + n, -s, .2, 0); set(p, 'elbow' + n, s * .55, -.25, 1); set(p, 'curl' + n, .6, .8, .85);
  }
  set(p, 'hips', 0, HIP + .06 * Math.abs(Math.sin(phase * 6.283)) - .09, -.02); set(p, 'hipsR', .1, -Math.cos(phase * 6.283) * .14, 0); set(p, 'spine', .26, Math.cos(phase * 6.283) * .28, 0); set(p, 'head', -.24, -Math.cos(phase * 6.283) * .12, 0);
}
/** lying, sitting up, crouching: the fall and the way back */
function lying(p, t) {
  neutral(p);
  set(p, 'hips', 0, .24, .33); set(p, 'hipsR', -1.05, .06, .07); set(p, 'spine', -.12, -.05, .08); set(p, 'head', .5, .5 + wave(t, .3) * .08, .12); set(p, 'jaw', .06); set(p, 'blink', .55); set(p, 'brow', .002, .002); set(p, 'frown', -.0035); set(p, 'smile', -1);
  set(p, 'handL', -.56, .07, .42); set(p, 'handFL', -1, -.1, -.1); set(p, 'handPL', 0, 1, 0); set(p, 'elbowL', -.3, -1, .3);
  set(p, 'handR', .47, .08, .78); set(p, 'handFR', .7, -.1, .7); set(p, 'handPR', 0, -1, 0); set(p, 'elbowR', 1, -.2, .7);
  set(p, 'footL', -.2, .1, -.42); set(p, 'footRL', .25, .4); set(p, 'kneeL', -.2, 1, -.2);
  set(p, 'footR', .24, .09, -.18); set(p, 'footRR', .1, -.5); set(p, 'kneeR', .5, 1, -.3);
  set(p, 'curlL', .2, .3, .4); set(p, 'curlR', .2, .2, .3);
}
function sitting(p) {
  neutral(p);
  set(p, 'hips', 0, .175, .24); set(p, 'hipsR', -.12, 0, .05); set(p, 'spine', .22, 0, 0); set(p, 'head', .22, -.2, .05);
  set(p, 'handL', -.34, .05, .5); set(p, 'handFL', -.3, -.2, 1); set(p, 'handPL', 0, -1, 0); set(p, 'elbowL', -.6, .1, 1);
  set(p, 'handR', .14, 1.0, .08); set(p, 'handFR', -.7, .5, .2); set(p, 'handPR', 0, -.2, 1); set(p, 'elbowR', 1, -.5, .2);   // rubbing the back of the neck
  set(p, 'footL', -.19, .09, -.38); set(p, 'footRL', .1, .2); set(p, 'kneeL', -.4, 1, -.1); set(p, 'footR', .2, .09, -.26); set(p, 'footRR', 0, -.2); set(p, 'kneeR', .5, 1, -.1);
}
function crouch(p) {
  neutral(p);
  set(p, 'hips', 0, .50, .11); set(p, 'hipsR', .32, 0, 0); set(p, 'spine', .5, -.1, 0); set(p, 'head', -.42, .1, 0);
  set(p, 'footL', -.13, .09, -.16); set(p, 'footR', .15, .12, .24); set(p, 'footRR', -.6, -.15);
  set(p, 'handL', -.19, .58, -.3); set(p, 'handFL', 0, -.5, -1); set(p, 'handPL', 0, -1, .5);
  set(p, 'handR', .31, .09, -.12); set(p, 'handFR', 0, -.3, -1); set(p, 'handPR', 0, -1, .2); set(p, 'elbowR', 1, 0, .3);
}

/** face down, head towards -z: flat, then pushing himself up on his hands */
function prone(p, push) {
  neutral(p);
  set(p, 'hips', 0, lerp(.17, .36, push), -.33 + .06 * push); set(p, 'hipsR', lerp(1.52, 1.22, push), 0, .05 * (1 - push)); set(p, 'spine', lerp(0, -.14, push), 0, 0);
  set(p, 'head', lerp(-.35, -.75, push), lerp(.6, .05, push), .1 * (1 - push)); set(p, 'jaw', .05); set(p, 'blink', .5 * (1 - push)); set(p, 'brow', .001, .001); set(p, 'frown', .003); set(p, 'smile', -1);
  for (const [n, s] of [['L', -1], ['R', 1]]) {
    set(p, 'hand' + n, s * lerp(.36, .25, push), .055, lerp(-.92, -.8, push)); set(p, 'handF' + n, -s * .15, 0, -1); set(p, 'handP' + n, 0, -1, 0); set(p, 'elbow' + n, s, -.6, .6); set(p, 'curl' + n, .1, .1, .15);
    set(p, 'foot' + n, s * .16, .2, .5); set(p, 'footR' + n, -1.2, -s * .1); set(p, 'knee' + n, s * .1, -1, -.15);
  }
}

/* ================= the hero ================= */
/** for tools/bake-clips.mjs: the pose layout and the trunk solver, so that motion capture is baked into the same numbers */
export const RIG = { F, SIZE: () => SIZE, B, WP, WQ, trunk, neutral, BONES, UA, FA, THIGH, SHIN, HIP, ANKLE, GRIP, HAND: { F: HANDF, P: HANDP, W: HANDW, at: handPt } };
export function createHero(own = null) { loadClips(F); loadBody(); const g = build(own); let s; do s = g.next(); while (!s.done); return s.value; }
/** the same hero, built one part per task so that the page can paint in between; onStep(0…1) */
export async function createHeroAsync(onStep) {
  const clips = Promise.all([loadClips(F), loadBody()]), g = build(await bodyWithin(BONES.length, 10000)); let s, t = performance.now();
  while (!(s = g.next()).done) {
    if (performance.now() - t < 30) continue;               // hand the page back about every 30 ms
    onStep?.(done / 8); await new Promise(r => setTimeout(r, 0)); t = performance.now();
  }
  await clips;
  onStep?.(1);
  return s.value;
}
if (typeof createImageBitmap === 'function') fetchBody(BONES.length);      // on its way while the rest of the game is built
let done = 0;                                                    // parts finished, for the progress callback
function* build(own) {
  for (const k in OUT) OUT[k].length = 0;
  const t0 = performance.now(); LENS = own ? [1.09, -.015, .8, 1] : [1, 0, 1, 0];
  const times = {}; let jacketAt = null;
  done = 0;
  if (!own) for (const part of [jacket, trousers, hemAndCollar, shoes, hands, head, hairAndCap, hood]) {
    const a = performance.now(), n = OUT.i.length, at = OUT.p.length;
    const steps = part(); if (steps) yield* steps;
    if (part === head || part === hairAndCap) for (let i = at + 1; i < OUT.p.length; i += 3) OUT.p[i] -= HD;
    if (part === jacket) jacketAt = [at / 3, OUT.p.length / 3, n, OUT.i.length];
    times[part.name] = [Math.round(performance.now() - a), (OUT.i.length - n) / 3];
    done++; yield;
  }
  const geo = own ? own.geo : toGeometry();
  for (const k in OUT) OUT[k].length = 0;

  const uFace = { value: new THREE.Vector4() }, uBrow = { value: new THREE.Vector4() }, uFit = { value: new THREE.Vector4(0, 0, 0, 0) }, uCol = { value: [0, 1, 2, 3, 4].map(() => new THREE.Color()) }, uDecal = { value: brandAtlas() }, uFem = { value: 0 }, uHair = { value: new THREE.Vector3(1, 1, 1) }, material = makeMaterial(uDecal, detailMap(), uFace, uBrow, uFit, uCol, uFem, uHair);
  const clear = makeMaterial(uDecal, material.userData.detail, uFace, uBrow, uFit, uCol, uFem, uHair); clear.transparent = true;   // helmet and glasses: the same paint, but the lenses let the eyes through
  const skin = own ? new THREE.MeshStandardMaterial({ map: own.map, normalMap: own.bump, roughness: .82 }) : material; if (own) { skin.onBeforeCompile = lit; skin.customProgramCacheKey = () => 'own'; }
  const mesh = new THREE.SkinnedMesh(geo, skin); castAs(mesh).castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'hero';
  const bones = BONES.map(d => { const b = new THREE.Bone(); b.name = d.name; return b; });
  BONES.forEach((d, i) => { if (d.parent) { bones[B[d.parent]].add(bones[i]); bones[i].position.copy(OFF[i]); } });
  mesh.add(bones[0]); mesh.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones));
  const group = new THREE.Group(); group.name = 'rider'; group.add(mesh);
  // clothes: colours are uniforms; a coat and a helmet are one more mesh each on the same bones, built when first worn
  const worn = {}, extra = { wear: null, hat: null, hair: null }, dress = { outfit: 'default', helmet: 'cap', body: 'm' };
  function put(slot, key, make) {
    if (!make) { if (extra[slot]) extra[slot].visible = false; return; }
    const g = worn[key] ??= collect(make); if (slot !== 'hair') body(g, dress.body === 'f'); let m = extra[slot];
    if (!m) { m = extra[slot] = new THREE.SkinnedMesh(g, slot === 'hat' ? clear : material); castAs(m).castShadow = m.receiveShadow = true; m.frustumCulled = false; m.name = 'hero-' + slot; group.add(m); m.updateMatrixWorld(true); m.bind(mesh.skeleton, mesh.bindMatrix); }
    m.geometry = g; m.visible = true;
  }
  /** set({outfit, helmet, body, hair}): ids from OUTFITS and HELMETS, body 'm' | 'f', hair = [r,g,b] on top of the dark brown; what is left out or unknown stays as it is */
  function setLook({ outfit, helmet, body: who, hair } = {}) {
    const h = HELMETS.find(x => x.id === helmet), wearHat = () => { if (h && h.id !== dress.helmet) { dress.helmet = h.id; uFit.value.w = h.make ? 1 : 0; put('hat', 'hat-' + h.id, h.make); } };
    if (own) { wearHat(); return dress; }                                  // the ready-made body has its clothes on
    if (hair) uHair.value.set(...hair);
    if (who && who !== dress.body) { dress.body = who; const f = who === 'f'; uFem.value = f ? 1 : 0; body(geo, f); for (const k of ['wear', 'hat']) if (extra[k]) body(extra[k].geometry, f); put('hair', 'hair-long', f ? hairLong : null); }
    const o = OUTFITS.find(x => x.id === outfit);
    if (o && o.id !== dress.outfit) {
      dress.outfit = o.id; if (o.flat) flatten(geo, jacketAt);
      uFit.value.set(o.fit, o.flat || 0, o.puff || 0, uFit.value.w); if (o.col) for (let i = 0; i < 5; i++) uCol.value[i].set(o.col[i] || '#000000');
      put('wear', o.id, o.wear);
    }
    wearHat(); return dress;
  }

  /** other clothes that came as files (src/garage/wardrobe.js): body {geo, material} instead of his own, hat and shoes one mesh each on the same bones; null: what he has here */
  function wear({ body: suit = null, hat = null, shoes = null } = {}) {
    stiff = !own || !!suit || !!shoes; mesh.geometry = suit ? suit.geo : geo; mesh.material = suit ? suit.material : skin; if (extra.hat) extra.hat.visible = !hat;
    for (const [slot, g] of [['lid', hat], ['shoes', shoes]]) { let m = extra[slot]; if (!g) { if (m) m.visible = false; continue; } if (!m) { m = extra[slot] = new THREE.SkinnedMesh(g.geo, g.material); castAs(m).castShadow = m.receiveShadow = true; m.frustumCulled = false; m.name = 'hero-' + slot; group.add(m); m.updateMatrixWorld(true); m.bind(mesh.skeleton, mesh.bindMatrix); } m.geometry = g.geo; m.material = g.material; m.visible = true; }
  }

  /* ---------- state ---------- */
  const cur = new Float32Array(SIZE), out = new Float32Array(SIZE), tmp = new Float32Array(SIZE), ridePose = new Float32Array(SIZE), stand = new Float32Array(SIZE);
  neutral(out); const mm = createMotion(F, SIZE), inertia = createInertia(SIZE, F.rootQ);
  let T = 0, phase = 0, base = '', clipT = 0, forced = null, stopK = 1, blinkT = 2, speedS = 0;
  const layers = [];
  const rideM = new THREE.Matrix4(), rideQ = new THREE.Quaternion(), rideP = V(), _s = V(), v0 = V(), v1 = V();
  const ONE_SHOT = { __proto__: null, mount: 1.3, dismount: 1.12, fall: 1.0, getup: 2.48, vault: .85 };
  let front = false;                       // which getup: from his face or from his back   // the drive's own timings
  const UPPER = { __proto__: null, horn: .7 };
  const ALIAS = { __proto__: null, walk: 1, run: 1, idle: 1, ride: 1 };

  /** an unknown name does nothing. Options: loop, onDone, h (vault: height of the obstacle) */
  function play(name, opts) {
    const { loop = false, onDone = null } = opts || {};
    if (name === 'getup' || name === 'getupFront' || name === 'getupBack') {
      // 'getup' looks at how he lies now: chest towards the ground means from the face
      front = name === 'getupFront' || (name === 'getup' && _d.set(0, 0, -1).applyQuaternion(WQ[B.chest]).y < -.15);
      name = 'getup';
    }
    if (ONE_SHOT[name] || ALIAS[name]) { forced = { name, loop: loop || !!ALIAS[name], onDone, dur: name === 'getup' && rising ? rising.T : ONE_SHOT[name] || 1e9, h: clamp(opts?.h ?? .9, .3, 1.4), side: opts?.side ?? 1 }; base = ''; return; }
    if (!UPPER[name]) { const c = CLIPS.by[name]; return c && !name.startsWith('mm:') ? playClip(name, c, opts || {}) : 0; }
    let l = layers.find(x => x.name === name);
    if (!l) { // one at a time
      for (const o of layers) o.out = true;
      l = { name, t: 0, w: 0 }; layers.push(l);
    }
    l.t = 0; l.out = false; l.loop = loop; l.onDone = onDone; l.dur = UPPER[name];
  }
  /** any captured clip of clips.bin as a move of the whole body: from, to = seconds of the take, rate, loop, onDone, blend = half-life of what
   *  is left of the pose before (s), upper = only above the hips, so that the legs go on walking. Returns its length in seconds, 0 for an unknown name */
  let upperClip = null;
  function playClip(name, c, { loop = false, onDone = null, from = 0, to = 1e9, rate = 1, blend = .06, upper = false }) {
    const end = Math.min(to, c.dur), f = { name, clip: true, loop, onDone, a: from, rate, half: blend, dur: loop ? 1e9 : Math.max(.05, (end - from) / rate), span: Math.max(.05, end - from), t: 0, k: 0 };
    if (upper) { upperClip?.onDone?.(); upperClip = f; } else { forced = f; base = ''; } return f.dur;
  }
  const clipAt = (f, t, p) => sample(f.name, f.a + (f.loop ? (t * f.rate) % f.span : Math.min(t * f.rate, f.span)), p);
  function stop(name) { if (upperClip && (!name || upperClip.name === name)) upperClip.out = true; if (name === 'getupFront' || name === 'getupBack') name = 'getup'; if (forced && (!name || forced.name === name)) { forced = null; base = ''; } for (const l of layers) if (!name || l.name === name) l.out = true; }

  const BALL = .125, SOLE = .075, gInv = new THREE.Matrix4();                 // the ball of the foot from the ankle: ahead, below
  const smooth = (a, b, c, d, t) => ss(a, b, t) * (1 - ss(c, d, t));
  /** how high a foot is on its way, 0 … 1 … 0: up soon, down gently, no jerk at either end */
  const hop = u => ss(0, .4, u) * (1 - ss(.42, 1, u));
  /* ---------- riding ---------- */
  const SIDES = [['L', -1, 'barL', 'pegL'], ['R', 1, 'barR', 'pegR']], wristL = V(-.014, .057, .056), wristR = V(.014, .057, .056);   // the wrist sits behind the grip
  const G = { seat: V(0, .8, 0), barL: V(-.3, 1.05, -.7), barR: V(.3, 1.05, -.7), pegL: V(-.15, .32, -.45), pegR: V(.15, .32, -.45), lowL: V(), lowR: V(), padL: V(), padR: V() }, under2 = { L: 0, R: 0 };
  function grips(ride) { const f = fitOf(ride?.kind), g_ = G; const beside = () => { SPOT[0] = -f.foot[0]; SPOT[1] = (g_.pegL.z + g_.pegR.z) / 2 + f.foot[1]; HOLD[0] = f.hold[0]; HOLD[1] = g_.seat.y + f.hold[1]; HOLD[2] = g_.seat.z + f.hold[2]; }; if (!ride?.grips) return beside(); for (const k in G) { const g = ride.grips[k]; if (g) Array.isArray(g) ? G[k].fromArray(g) : G[k].copy(g); } beside(); }
  function rideRoot(p, ride) {
    if (!ride?.group) return;
    group.updateWorldMatrix(true, false); ride.group.updateWorldMatrix(true, false);
    rideM.copy(group.matrixWorld).invert().multiply(ride.group.matrixWorld); rideM.decompose(rideP, rideQ, _s);
    set(p, 'root', rideP.x, rideP.y, rideP.z); set(p, 'rootQ', rideQ.x, rideQ.y, rideQ.z, rideQ.w);
  }
  /** off the bike he does not end where the saddle is but where the game puts him: the right foot swings straight there, the left one steps after it */
  const offD = V(), offQ = new THREE.Quaternion(), offP2 = V(), offQ2 = new THREE.Quaternion();
  function stepOff(p, u) {
    offQ.set(rideQ.x, rideQ.y, rideQ.z, rideQ.w); offD.set(-.36, 0, G.seat.z + .02).applyQuaternion(offQ).add(rideP); if (offD.lengthSq() > 4) return;
    offD.multiplyScalar(-1).applyQuaternion(offQ.invert()); const b = ss(.3, .95, u), r = ss(.22, .8, u), l = ss(.6, .97, u);
    for (const [n, k] of [['hips', b], ['footR', r], ['footL', l], ['handL', b], ['handR', b]]) { p[F[n]] += offD.x * k; p[F[n] + 2] += offD.z * k; }
    p[F.footL + 1] += .1 * Math.sin(Math.PI * l); p[F.hips + 1] -= .03 * Math.sin(Math.PI * b);
  }
  /** the pose told from the group itself instead of a turned root: what the feet, which are told that way, can go on from */
  function unroot(p) {
    const o = F.rootQ; offQ.set(p[o], p[o + 1], p[o + 2], p[o + 3]).normalize(); const yaw = 2 * Math.atan2(offQ.y, offQ.w); offQ.set(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2));
    const at = (n, move) => { offD.set(p[F[n]], p[F[n] + 1], p[F[n] + 2]).applyQuaternion(offQ); if (move) { offD.x += p[F.root]; offD.y += p[F.root + 1]; offD.z += p[F.root + 2]; } p[F[n]] = offD.x; p[F[n] + 1] = offD.y; p[F[n] + 2] = offD.z; };
    at('hips', true); for (const s of LR) { at('hand' + s, true); at('foot' + s, true); for (const k of DIRS) at(k + s, false); p[F['footR' + s] + 1] += yaw; } p[F.hipsR + 1] += yaw;
    p[F.root] = p[F.root + 1] = p[F.root + 2] = 0; p[o] = p[o + 1] = p[o + 2] = 0; p[o + 3] = 1;
  }
  const LR = ['L', 'R'], DIRS = ['handF', 'handP', 'elbow', 'knee'];
  /* What the ride is doing, smoothed. All fields of the state are optional:
     drift 0..1, slip (rad, only its sign when the bike does not lean), wheelie and stoppie (rad), airT (s in the air), bump 0..1 (rough ground;
     felt from the group's shaking when left out), back (looking back: 1 or true over the left shoulder, -1 over the right one) */
  const R = { drift: 0, side: 0, wheelie: 0, stoppie: 0, air: 0, stand: 0, tuck: 0, back: 0, rough: 0, show: 0, legs: 0, wheelT: 0,
    rear: 0, rearV: 0, rearT: 0, rearS: 1, rearO: 0, // he rolls backwards and looks where to: -1 … 1 as `back`, its speed, how long he rolls, over which shoulder, how long the other one is asked for
    climb: 0, climbT: 0, spin: 0, a: 0, push: 0, brake: 0,
    effort: 0, wish: 0, wish0: 0, trunk: 0, low: 0, ahead: 0, trip: 0, tired: 0, breath: 0, upset: 0, under: 0, ready: 0, crouch: 0 }, NOTRICK = { stand: 0, pull: 0, tuck: 0, scoop: 0, twist: 0, look: 0, soft: 0, dab: 0, rise: 0, over: 0 }; let K = NOTRICK; // K: his body in a trick, state.trick of src/drive.js                         // climb: out of the saddle uphill; a = angle of the left crank, spin its turns per second, push 0..1: he pedals; effort: how hard;
  // wish: the bend he wants (state.wish -1 … 1, what the keys say), before the bicycle leans; trunk: the same, later; low: bent down by the speed; ahead: a kerb comes; trip: metres ridden
  const toward = (n, to, rate, dt) => { R[n] += (to - R[n]) * (1 - Math.exp(-rate * dt)); };
  const num = v => (v === true ? 1 : +v || 0);
  function feel(dt, state, riding) {
    const v = Math.abs(state.speed || 0), on = riding ? 1 : 0, lean = state.lean || 0, airT = on * num(state.airT);
    const drift = on * sat(num(state.drift)), wheelie = on * Math.max(0, num(state.wheelie)), stoppie = on * Math.max(0, num(state.stoppie));
    toward('drift', drift, drift > R.drift ? 9 : 6, dt);
    if (drift > .05) { const s = Math.abs(lean) > .04 ? Math.sign(lean) : Math.sign(state.slip || -(state.steer || 0)) || 1; toward('side', s, 10, dt); }
    toward('wheelie', wheelie, 12, dt); toward('stoppie', stoppie, 12, dt); toward('air', airT > .05 ? 1 : 0, airT > .05 ? 9 : 11, dt);
    R.wheelT = wheelie > .15 ? R.wheelT + dt : 0; K = on && state.trick || NOTRICK; R.show = R.legs = 0; /* his feet stay on the pedals */
    toward('rough', on * Math.max(sat(num(state.bump)), sat(Math.abs(groupAY) / 34 - .1)), 3.2, dt);
    toward('stand', Math.max(R.air, K.stand, on * ss(.3, .7, R.rough) * ss(3, 5, v), R.stoppie > .1 ? .55 : 0) * (1 - .7 * R.drift), 9, dt);
    // the cranks tell whether he pedals: the pedals of the ride go round their middle
    const gr = state.ride?.pedals && state.ride.grips, a0 = R.a; if (gr) R.a = Math.atan2(gr.pegR[2] - gr.pegL[2], gr.pegL[1] - gr.pegR[1]);
    R.spin += ((gr && dt ? clamp(wrapA(R.a - a0) / dt / 6.2832, -3, 3) : 0) - R.spin) * (1 - Math.exp(-10 * dt)); toward('push', on * sat(R.spin * 4 - .5), 6, dt);
    // up a hill he sits first, then stands on the pedals, now and then he sits down again
    const hill = clamp((state.pitch || 0) - wheelie + stoppie, -1, 1), hard = on * (airT > .05 ? 0 : 1) * R.push > .4 && v > .7 && hill > (R.climbT > 0 ? .038 : .055); R.climbT = hard ? R.climbT + dt : 0;
    const round = R.climbT % 17, sprint = on * R.push > .4 && v > .7 && airT <= .05 && !!state.boost, punch = on * R.push > .4 && v > .7 && airT <= .05 ? num(state.surge) : 0; toward('climb', !sprint && punch > .3 ? .8 : sprint || hard && (hill > .1 ? R.climbT > .5 : round > 1.2 && round < 11) ? 1 : 0, sprint || punch > .3 ? 5 : 3.2, dt);
    toward('effort', on * R.push * clamp(.28 + .5 * ss(.6, 4, accS) + .6 * ss(.015, .08, hill) + (sprint ? .5 : 0) + .5 * punch, 0, 1), punch > .3 ? 6 : 3, dt);
    R.tired = on * num(state.tired); R.breath = num(state.breath); toward('upset', on * num(state.upset), state.upset ? 14 : 5, dt); toward('crouch', on * num(state.crouch), 16, dt);
    toward('wish0', on * clamp(state.wish ?? (state.steer || 0) * 2.4, -1, 1) * ss(.8, 3.5, v) * (1 - drift), 11, dt); toward('wish', R.wish0, 11, dt); toward('trunk', R.wish, 7, dt);
    toward('low', on * ss(3.5, 9, v), 1.5, dt); toward('ahead', on * (state.ahead ? 1 : 0), state.ahead ? 12 : 5, dt); R.trip = (R.trip + v * dt) % 1000;
    { const l = fitOf(state.ride?.kind).low, calm = l && (!l.quiet || !(num(state.brake) > .05) && Math.abs(R.wish) < .35 && Math.abs(lean) < .16); const to = on * (l && calm && v > l.from - (R.under > .5 ? 1.5 : 0) && R.climb < .3 && R.stand < .3 && airT <= .05 ? 1 : 0), step = dt * (R.brake > .05 && !to ? 2.5 : l?.rate || 2); /* an even movement, .4 s to the brakes */ R.under += clamp(to - R.under, -step, step); }
    toward('brake', on * sat(num(state.brake)), 11, dt); toward('tuck', on * (.6 * ss(11, 21, v)) * (1 - Math.max(R.stand, R.climb)) * (1 - R.drift), 5, dt);
    toward('back', state.back === undefined || state.back === null ? 0 : clamp(num(state.back), -1, 1), 7, dt);
    // backwards for longer than a bounce off a wall, and not a trick (there K tells him where to look): over the shoulder on whose side the tail goes, the left one when it goes straight
    const rolls = on && (state.speed || 0) < (R.rearT > 0 ? -.25 : -.5) && airT <= .05 && K.over < .05 && Math.abs(K.look) < .05 && Math.abs(K.twist) < .05, ask = state.wish ?? (state.steer || 0) * 2.4;
    if (rolls && !R.rearT && Math.abs(R.rear) < .1) R.rearS = ask < -.3 ? -1 : 1; R.rearO = rolls && ask * R.rearS < -.3 ? R.rearO + dt : 0; if (R.rearO > .35) { R.rearS = -R.rearS; R.rearO = 0; }
    R.rearT = rolls ? R.rearT + dt : 0; { const w = rolls ? 6.5 : 9, e = Math.exp(-w * dt), x = R.rear - (R.rearT > .15 ? R.rearS : 0), j = R.rearV + x * w; R.rear += (x + j * dt) * e - x; R.rearV = (R.rearV - j * w * dt) * e; if (!rolls && Math.abs(R.rear) + Math.abs(R.rearV) < 1e-4) R.rear = R.rearV = 0; } // starts and ends softly, the hands are led to the grips in every frame of it
  }
  const SPOT = [-.31, -.45], HOLD = [.02, .985, -.37];   // from the wheels' line, the ground and the rear contact: the ball of the foot he stands on beside the frame, and the hand on the saddle
  /* The left foot between the pedal and the ground. It comes down when he is all but standing, stays on its place in the world, pushes him off when he starts, and goes up
     to the pedal when the leg is stretched out behind him. Gives 0 … 1, how much of him stands on it */
  const dab = { sw: 0, on: false, k: 0, fix: false, x: 0, z: 0, lx: 0, lz: 0, last: -1 }, dl = V();
  function touch(p, state, busy, hipZ) {
    const v = state.speed || 0, dt = dab.last === T ? 0 : dtNow; dab.last = T; const going = (state.throttle || 0) > .05 && v > -.05;
    toward('ready', K.dab > .35 || !going && busy < .3 && v < 1.9 && v > -.1 ? 1 : 0, going ? 9 : 7, dt);
    if (R.ready > .01 && dab.k < 1) { // all but standing: the foot is off the pedal and hangs a hand over the road, where it will be needed
      const o = F.footL, r = F.footRL, k = ss(0, 1, R.ready); sole(tmp, 'L', SPOT[0] * .94, SPOT[1] - .1, -.22, .16, state.ground); for (let i = 0; i < 3; i++) p[o + i] = lerp(p[o + i], tmp[o + i] + (i === 1 ? .085 : 0), k); p[r] = lerp(p[r], tmp[r], k); p[r + 1] = lerp(p[r + 1], tmp[r + 1], k); p[o] -= .04 * Math.sin(Math.PI * k); p[F.kneeL] = lerp(p[F.kneeL], -.4, k); }
    if (busy > .3 || v < -.6) dab.on = dab.fix = false; else if (!dab.on && Math.abs(v) < .5 && !going) { dab.on = true; dab.fix = false; dab.lx = SPOT[0]; }
    if (dab.on) {
      if (!dab.fix) { dab.lx = SPOT[0]; dab.lz = SPOT[1] - clamp(v, -.6, .6) * .14; if (dab.k >= 1 && Math.abs(v) < .3) { dl.set(dab.lx, 0, dab.lz).applyMatrix4(group.matrixWorld); dab.x = dl.x; dab.z = dl.z; dab.fix = true; } }
      else {
        dl.set(dab.x, group.matrixWorld.elements[13], dab.z).applyMatrix4(gInv.copy(group.matrixWorld).invert()); dab.lx = dl.x; dab.lz = dl.z; const far = dab.lz - SPOT[1];
        if (Math.hypot(far, dab.lx - SPOT[0]) > 1) { dab.fix = false; dab.k = 1; dab.sw = 0; } else if (far > .4 || far < -.32 || going && v > 1.7) { if (going) { dab.fix = dab.on = false; dab.sw = 0; } else if (!dab.sw) dab.sw = 1e-6; /* he rolls on slowly: a step, the foot is set anew */ }
      }
    }
    if (!dab.fix || !dab.on) dab.sw = 0; let hopY = 0; if (dab.sw) { dab.sw = Math.min(1, dab.sw + dt / .36); const u = ss(0, 1, dab.sw); dab.lx = lerp(dab.lx, SPOT[0], u); dab.lz = lerp(dab.lz, SPOT[1] - clamp(v, -.6, .6) * .14, u); hopY = .07 * Math.sin(Math.PI * dab.sw); if (dab.sw >= 1) { dab.sw = 0; dab.fix = false; } }
    dab.k = clamp(dab.k + (dab.on ? dt / .26 : -dt / .34), 0, 1); const k = ss(0, 1, dab.k); if (k <= 0) return 0;
    const back = dab.lz - SPOT[1], o = F.footL, r = F.footRL; sole(tmp, 'L', dab.lx, dab.lz, -.26 - clamp(back, 0, .45) * 1.5, .18, state.ground);
    for (let i = 0; i < 3; i++) p[o + i] = lerp(p[o + i], tmp[o + i], k); p[r] = lerp(p[r], tmp[r], k); p[r + 1] = lerp(p[r + 1], tmp[r + 1], k); p[o + 1] += .06 * Math.sin(Math.PI * k) + hopY; p[o] -= .05 * Math.sin(Math.PI * k);
    return k;
  }
  /* ---------- small unhurried things ----------
     While nothing asks for his hands or eyes (state.calm, seconds; src/drive.js), now and then: a glance to the side or back, one hand off the bars, and while he waits a stretch or a hand on the thigh.
     Never the same twice in a row. The moment anything is asked of him he lets it be: SNAP is how fast the hand is back, 1/s */
  const FIRST = [5, 10], NEXT = [9, 20], SNAP = 13, SMALL = { side: 1.7, back: 1.5, hand: 3.2, stretch: 4.2, thigh: 6 }, A = { what: '', last: '', t: 0, wait: 7, s: 1, side: 0, back: 0, hand: 0, stretch: 0, thigh: 0 };
  const some = ([a, b]) => a + Math.random() * (b - a);
  function smallThings(dt, state) {
    const quiet = num(state.calm), v = Math.abs(state.speed || 0); if (quiet <= 0) { if (A.what) A.wait = some(NEXT); else A.wait = Math.max(A.wait, FIRST[0]); A.what = ''; }
    if (A.what) { A.t += dt; if (A.t > SMALL[A.what]) { A.what = ''; A.wait = some(NEXT); } }
    else if (quiet > 2 && (A.wait -= dt) <= 0) { const can = (v < .3 ? dab.k >= 1 ? ['side', 'stretch', 'thigh'] : [] : v > 3 && v < 11 ? R.under > .05 ? ['side'] : ['side', 'back', 'hand'] : []).filter(n => n !== A.last); if (can.length) { A.what = A.last = can[Math.floor(Math.random() * can.length)]; A.t = 0; A.s = Math.random() < .5 ? -1 : 1; } else A.wait = 2; }
    for (const n in SMALL) A[n] += ((A.what === n ? 1 : 0) - A[n]) * (1 - Math.exp(-(quiet <= 0 ? SNAP : n === 'side' || n === 'back' ? 5 : 3.6) * dt));
  }
  /** a hand on its way from the grip: k 0 … 1, out = how far round the outside */
  function freeHand(p, n, s, k, x, y, z, f, q, e, out) {
    if (k < .003) return; const w = ss(0, 1, k); set(tmp, 'hand' + n, x, y, z); set(tmp, 'handF' + n, ...f); set(tmp, 'handP' + n, ...q); set(tmp, 'elbow' + n, ...e); set(tmp, 'curl' + n, .3, .4, .45); mixHand(p, n, w); p[F['hand' + n]] += s * out * Math.sin(Math.PI * w);
  }
  let dtNow = 0, fit = FIT.bike;
  function ridingPose(p, state) {
    neutral(p); grips(state.ride); fit = fitOf(state.ride?.kind); if (p === cur) smallThings(dtNow, state);
    const { speed = 0, steer = 0, lean = 0 } = state, brake = R.brake, v = Math.abs(speed), step = state.ride?.deck ?? false;
    const jit = Math.min(1, v / 8), seat = G.seat, pegY = (G.pegL.y + G.pegR.y) / 2, pegZ = (G.pegL.z + G.pegR.z) / 2;
    const up = Math.max(R.stand, R.climb) * fit.stand, rear = R.rear, over_ = rear + R.back * (1 - Math.min(1, Math.abs(rear))), far_ = fit.low ? 1 - .75 * Math.min(1, Math.abs(rear)) : 1 /* long arms to the bars: a turned trunk would pull him down on them, the neck does it */, ped = state.ride?.pedals ? 1 : 0, wh = Math.max(sat(R.wheelie / .35), K.pull), st = sat(R.stoppie / .4), tuck = R.tuck, d = R.drift, sd = R.side;
    // on the saddle, or up on the pegs with the bike moving under him
    // the second place for the hands: `under` 0 … 1 on the way there, each side for itself where one arm goes after the other (low.apart)
    const low = state.ride?.grips?.lowL ? fit.low : null, pads = low && state.ride.grips.padL ? 1 : 0, gap = low?.apart || 0; under2.L = low ? ss(.04, .96 - gap, R.under) : 0; under2.R = low ? ss(.04 + gap, .96, R.under) : 0; const under = (under2.L + under2.R) / 2;
    if (under) for (const [n, , bar] of SIDES) G[bar].lerp(G['low' + n], under2[n]);
    const mix = (k, i, n) => (under ? lerp(fit[k][i], low[k][i], under2[n]) : fit[k][i]), seatOf = k => (under && low[k] !== undefined ? lerp(fit[k], low[k], under) : fit[k]);
    const long = ped ? Math.hypot(G.pegL.y - pegY, G.pegL.z - pegZ) : 0, sitY = seat.y + seatOf('over') - (own ? 0 : .024), sitZ = seat.z + seatOf('back'), upY = Math.max(sitY + .03, ped ? pegY - long + fit.rise - .1 * R.air : pegY + ANKLE + .77 - .13 * R.air), upZ = pegZ + (step ? .26 : fit.ahead) + .1 * R.air;
    let hipY = lerp(sitY, upY, up) + R.crouch * .02 * (1 - up) - R.crouch * .13 * up - (.75 * K.tuck + .13 * K.soft + .1 * K.pull) * up + .05 * st - .01 * wh + jit * .0022 * wave(T, 11.3), hipZ = lerp(sitZ, upZ, up) + .1 * wh + .15 * st + .055 * tuck + (.25 * K.pull + .35 * K.tuck + .05 * K.soft) * up;
    if (K.rise > .002) { // the push: straight up over the pedals, whatever the frame under him does, the bars come to his hips
      const tilt = clamp(state.pitch || 0, 0, 1) * .5; hipY = lerp(hipY, pegY + .9 * Math.cos(tilt), ss(0, 1, K.rise)); hipZ = lerp(hipZ, pegZ + .05 - .9 * Math.sin(tilt), ss(0, 1, K.rise));
      for (const g of [G.pegL, G.pegR]) { const dy = hipY - g.y, dz = hipZ - g.z, l = Math.hypot(dy, dz); if (l > .925) { hipY -= dy * (1 - .925 / l); hipZ -= dz * (1 - .925 / l); } } /* no leg is longer than that */ }
    set(p, 'hips', seat.x + jit * .0015 * wave(T, 7.3) - steer * .02 * sat(v / 5) + sd * d * .06, hipY, hipZ);
    // which foot pushes: 1 the right one, -1 the left one. Seated the hips stay quiet, out of the saddle the weight goes over that foot
    const foot = -Math.sin(R.a) * R.push * ped, sway = foot * up, E = R.effort, work = foot * (1 - up), twice = R.push * ped * Math.cos(2 * R.a); p[F.hips] += sway * .032 + work * (.004 + .01 * E); p[F.hips + 1] += twice * (up * .012 + (1 - up) * .003 * E);
    const pitch = seatOf('hips') + .3 * up + .12 * tuck - .1 * wh;
    set(p, 'hipsR', pitch + .5 * K.tuck, K.twist * .16 + K.look * K.over * .14 + R.trunk * .05 + over_ * .12 * far_ + rear * .1 + work * .05 * E, lean * .06 - lean * .42 * d - sway * .07 - work * (.018 + .045 * E + .03 * R.tired));
    const barY = (G.barL.y + G.barR.y) / 2, barZ = (G.barL.z + G.barR.z) / 2;
    for (const [n, s, bar] of SIDES) {
      const b = G[bar], outer = d * sat(sd * s);                          // in a slide the outer elbow goes up
      set(p, 'hand' + n, b.x + s * .05 * Math.sin(Math.PI * under2[n]), b.y + .004 + (low?.lift || 0) * Math.sin(Math.PI * under2[n]), b.z); set(p, 'handF' + n, s * mix('fingers', 0, n), mix('fingers', 1, n), mix('fingers', 2, n)); set(p, 'handP' + n, s * mix('palm', 0, n), mix('palm', 1, n), mix('palm', 2, n));
      set(p, 'elbow' + n, s * lerp(mix('elbow', 0, n), fit.tight[0], tuck), lerp(mix('elbow', 1, n), fit.tight[1], tuck) + .75 * outer + .3 * up + .25 * Math.max(R.ahead, R.crouch, K.soft) - .12 * s * foot * E, lerp(mix('elbow', 2, n), fit.tight[2], tuck)); if (fit.curl) set(p, 'curl' + n, mix('curl', 0, n), mix('curl', 1, n), mix('curl', 2, n)); else set(p, 'curl' + n, .75, .95, 1.0);
    }
    // bend just enough for the arms to reach the bars with soft elbows (straight in a wheelie, folded in a tuck)
    let lo = -.25, hi = 1.05;
    const want = (under ? lerp(fit.arm, fit.low.arm, under) : fit.arm) - .01 + .02 * wh - fit.drop * R.low - fit.tuck * tuck - .085 * R.climb * fit.stand - .03 * R.ahead;
    for (let i = 0; i < 9; i++) {
      const m = (lo + hi) / 2; p[F.spine] = m; trunk(p);
      v0.addVectors(WP[B.armL], WP[B.armR]).multiplyScalar(.5); v1.set(0, v0.y - barY, v0.z - barZ);
      const dx = Math.abs(WP[B.armR].x) - Math.abs(G.barR.x);
      let miss = Math.sqrt(v1.lengthSq() + dx * dx) - want - .06;
      if (pads && under) { v1.set(Math.abs(WP[B.armR].x) - G.padR.x, v0.y - (G.padL.y + G.padR.y) / 2, v0.z - (G.padL.z + G.padR.z) / 2); miss = lerp(miss, v1.length() - UA, under); } // the elbows lie on the pads
      if (miss > 0) lo = m; else hi = m;
    }
    const bend = Math.max(lerp(.1, -.2, Math.max(up, wh)), (lo + hi) / 2) - brake * .07 * (1 - up) + (R.low * .06 + E * .035 * (1 - up) + twice * .01 * E + R.tired * (.07 + .03 * Math.sin(R.breath)) + .12 * R.upset + .2 * R.crouch) * (1 - wh) + wh * (.035 * Math.sin(T * 2.1 + 2.6) + .016 * Math.sin(T * 3.7)); // on the back wheel the trunk goes against it, slowly
    set(p, 'spine', bend, K.twist * .45 + K.look * K.over * .5 + wh * .04 * Math.sin(T * 2.3 + .5) + .1 * R.upset * Math.sin(T * 12) + A.s * (.42 * A.back + .1 * A.side) + R.trunk * .1 + steer * .12 * (1 - sat(v / 4)) + over_ * .5 * far_ - work * .055 * E, lean * .12 - lean * .4 * d + sway * .05 + work * (.012 + .055 * E));
    p[F.shrug] += Math.max(0, -foot) * .022 * E; p[F.shrug + 1] += Math.max(0, foot) * .022 * E; { const b = R.tired * .016 * Math.sin(R.breath); p[F.shrug] += b; p[F.shrug + 1] += b; }       // the arm on the side of the foot that pushes pulls at the bars
    set(p, 'head', -(bend + pitch) * .82 + R.tired * (.1 - .05 * Math.sin(R.breath)) + R.wheelie * .7 - R.stoppie * .8 + wave(T, .13) * .02, A.s * (.85 * A.back + .8 * A.side) + K.look * (.95 + .4 * K.over) + steer * (.12 + .78 * d) + R.wish * .44 * (1 - Math.min(1, Math.abs(K.look))) + clamp(lean * .5, -.28, .28) * (1 - d) * sat(v / 3) - work * .02 * E + over_ * 1.05 + wave(T, .05) * .2 * ss(.6, .95, Math.abs(wave(T, .023))) * (1 - d), -lean * (.55 - .2 * d));
    // turned or leaning over, one arm may fall short of its grip: more bend, less twist
    for (let i = 0; i < (Math.abs(K.twist) > .05 || K.over > .05 ? 24 : 9); i++) {
      trunk(p); const a = WP[B.armL].distanceTo(v0.copy(G.barL).add(wristL)), b = WP[B.armR].distanceTo(v0.copy(G.barR).add(wristR)), over = Math.max(A.hand > .3 && A.s > 0 ? 0 : a, A.hand > .3 && A.s < 0 ? 0 : b) - .546;
      if (over <= .002) break;
      p[F.spine] += over * 1.1; p[F.head] -= over * .7; p[F.spine + 1] *= .88; p[F.spine + 2] *= .85; p[F.hipsR + 2] *= .9; if (i > 3) { p[F.hipsR + 1] *= .85; p[F.hips + 2] -= over * .3; p[F.hips + 1] -= over * .25; } p[F.hips + 2] -= over * .35;
    }
    // looking back out of a bent trunk the head would hang over with the chin up: it is held level, the eyes a little down on the road behind; neck and head share it, so it is told twice
    if (Math.abs(rear) > .002) {
      const w = Math.min(1, Math.abs(rear)), h = F.head, was = [p[h], p[h + 1], p[h + 2]]; trunk(p); _q2.copy(WQ[B.chest]).invert().multiply(euler(.14, rear * 1.75, 0, _q)); _e.setFromQuaternion(_q2, 'YXZ'); const to = [clamp(-_e.x, -.75, .75), clamp(_e.y, -1.2, 1.2), clamp(_e.z, -.65, .65)]; for (let i = 0; i < 3; i++) p[h + i] = to[i];
      for (let n = 0; n < 2; n++) { trunk(p); _q2.copy(WQ[B.chest]).invert().multiply(WQ[B.head]); _e.setFromQuaternion(_q2, 'YXZ'); p[h] += to[0] + _e.x; p[h + 1] += to[1] - _e.y; p[h + 2] += to[2] - _e.z; } for (let i = 0; i < 3; i++) p[h + i] = lerp(was[i], p[h + i], w);
    }
    if (pads && under) { trunk(p); _q2.copy(WQ[B.chest]).invert(); for (const [n, s] of SIDES) { const k = under2[n], e = F['elbow' + n]; v0.copy(G['pad' + n]).sub(WP[B['arm' + n]]).normalize().applyQuaternion(_q2); v1.set(p[e], p[e + 1], p[e + 2]).normalize().lerp(v0, k); v1.x += s * .5 * Math.sin(Math.PI * k); /* round the outside, not through the line of the arm */ p[e] = v1.x; p[e + 1] = v1.y; p[e + 2] = v1.z; } }
    for (const [n, s, , peg] of SIDES) {
      const g = G[peg];
      set(p, 'foot' + n, g.x, g.y + ANKLE - .005, g.z + .06); set(p, 'footR' + n, (step ? .12 : .02) - .12 * up, -s * .09); set(p, 'knee' + n, s * (ped ? .1 : lerp(step ? .16 : .24, .3, up) * (1 - .5 * tuck)), .35, -1);
      if (ped) { // the ball of the foot stays on the axle of the pedal, the heel goes up and down behind it
        const t = lerp(-.04, ankleAt(R.a + (s < 0 ? 0 : Math.PI)), R.push) - .1 * up * R.push - .42 * K.scoop, y = SOLE + .002; set(p, 'foot' + n, g.x, g.y + y * Math.cos(t) - .105 * Math.sin(t), g.z + .105 * Math.cos(t) + y * Math.sin(t)); set(p, 'footR' + n, t, -s * .05);
      }
      const o = F['foot' + n], c = F['footR' + n], q = F['knee' + n];
      // the inner foot out, skimming the asphalt: the ground is level, the bike is not
      const out_ = d * sat(-sd * s);
      if (out_ > .001) {
        const x = s * .47, y = clamp((ANKLE + .025 + .014 * Math.abs(wave(T, 5.1)) - x * Math.sin(lean)) / Math.cos(lean), ANKLE, pegY + .3);
        p[o] = lerp(p[o], x, out_); p[o + 1] = lerp(p[o + 1], y, out_) + .1 * Math.sin(Math.PI * out_); p[o + 2] = lerp(p[o + 2], hipZ - .43, out_); p[c] = lerp(p[c], .3, out_); p[c + 1] = lerp(p[c + 1], -s * .35, out_); p[q] = lerp(p[q], s * .55, out_);
      }
      // showing off: a leg hangs out in a long wheelie, both fly out in a long jump
      const k = Math.max(R.legs, s < 0 ? R.show : 0);
      if (k > .001) { p[o] = lerp(p[o], s * (.42 + .08 * R.legs), k); p[o + 1] += (.06 + .16 * R.legs) * k; p[o + 2] = lerp(p[o + 2], hipZ - lerp(.5, .28, R.legs), k); p[c] = lerp(p[c], .1, k); p[c + 1] = lerp(p[c + 1], -s * .7, k); p[q] = lerp(p[q], s * .8, k); }
    }
    if (R.legs > .01 || R.show > .01) { const k = Math.max(R.legs, R.show); mood(p, k, .004, .005, -.001, 1.1); p[F.jaw] += .14 * k; }
    // standing still: the left foot goes down to the asphalt; from a tall saddle, on tiptoe
    const k = touch(p, state, sat(R.air + d + wh + st + (K.stand > .3 && !K.dab ? 1 : 0)), hipZ);
    if (k > .001) {
      const tall = ss(.8, .85, seat.y); p[F.kneeL] = lerp(p[F.kneeL], -.45, k); p[F.kneeL + 1] = lerp(p[F.kneeL + 1], .2, k);
      const off = ss(.86, .91, seat.y) * k; p[F.hips] -= (.045 + .03 * tall) * k; p[F.hips + 1] -= .012 * k + .1 * off; p[F.hips + 2] -= .2 * off; p[F.hipsR + 2] += (.06 + .05 * tall) * k; p[F.spine + 2] -= (.045 + .04 * tall) * k; p[F.head + 2] += .02 * k;
      p[F.spine] = lerp(p[F.spine], fit.astride ?? .1, off); p[F.head] = lerp(p[F.head], -.12, off);          // astride the frame he stands upright
    }
    // one hand hangs beside him and is shaken loose; waiting, one lies on the thigh; both on his hips, he leans back, the chin comes up
    if (A.hand > .003) { const s = -A.s, n = s < 0 ? 'L' : 'R', loose = .014 * Math.sin(T * 19) * ss(.7, 1, A.hand) * (A.t < 1.7 ? 1 : 0); freeHand(p, n, s, A.hand, s * .3, p[F.hips + 1] - .1 + loose, p[F.hips + 2] - .06, [s * .1, -1, -.18], [-s, 0, .2], [s * .5, -.1, 1], .06); p[F.spine] -= .05 * A.hand; }
    if (A.thigh > .003) { freeHand(p, 'R', 1, A.thigh, .15, p[F.hips + 1] + .1, p[F.hips + 2] - .3, [-.1, -.45, -.9], [0, -1, -.2], [.9, .1, .5], .05); p[F.spine] -= .12 * A.thigh; p[F.head] += .08 * A.thigh; }
    if (A.stretch > .003) { const w = ss(0, 1, A.stretch); p[F.spine] = lerp(p[F.spine], -.3, w); p[F.hipsR] = lerp(p[F.hipsR], -.02, w); p[F.head] = lerp(p[F.head], -.3, w); p[F.head + 2] += .12 * w * Math.sin(A.t * 1.6); p[F.shrug] += .012 * w; p[F.shrug + 1] += .012 * w;
      for (const [n, s] of SIDES) freeHand(p, n, s, A.stretch, s * .185, p[F.hips + 1] + .1, p[F.hips + 2] + .05, [-s * .25, -.45, -.85], [-s * .85, -.45, .1], [s, -.15, .6], .08); }
  }
  /* ---------- getting on and off ----------
     Told for the left side in the space of the bicycle, seconds of the way on; the other side is its mirror image, the way off runs backwards.
     He takes the left grip and steps up to the pedals, leans over with the other hand on the saddle, brings the free leg round behind it, and only then sits down.
     Between how he stood (A) and how he sits (B) the numbers go through these places: [second, x, y, z], for a saddle .915 over the ground and .225 before the rear contact; another saddle moves them */
  const ON = 1.3, WAY = {
    hips: [.02, 1.24, [.32, -.32, .935, -.23], [.6, -.235, .985, -.27], [.84, -.09, 1.03, -.27], [1.02, -.03, 1.05, -.215]], hipsR: [.02, 1.22, [.32, .2, -.12, -.04], [.6, .52, -.34, .3], [.84, .42, -.12, .15]],
    spine: [.02, 1.22, [.32, .22, -.08, .02], [.6, .3, .22, -.02], [.84, .32, .08, 0]], head: [0, 1.22, [.28, .16, .1, 0], [.6, -.42, .14, -.12], [.88, -.42, .02, 0]],
    foot: [.3, 1.0, [.43, -.27, .27, .16], [.57, -.2, .8, .48], [.68, .06, 1.0, .47], [.82, .32, .74, .14]], knee: [.24, 1.0, [.42, .15, -.3, -1], [.6, .75, -.35, -.5], [.8, .7, .25, -.8]],
  };
  // from the right the free leg is the left one, and it comes down to the ground: longer, and he sits lower
  const WAY_R = { ...WAY, foot: [.3, 1.12, ...WAY.foot.slice(2), [.95, .35, .38, -.16]], hips: [...WAY.hips.slice(0, 4), [.84, -.05, 1.0, -.27], [1.02, .03, 1.0, -.215]] };
  const from = new Float32Array(SIZE), to_ = new Float32Array(SIZE); let onSide = 1, own_ = false;
  function through(p, n, W, t, dy = 0, dz = 0) {
    const add = [0, dy, dz], o = F[n], k = W.length - 1, at = i => (i < 2 ? W[0] : i > k ? W[1] : W[i][0]), v = (i, c) => (i < 2 ? from[o + c] : i > k ? to_[o + c] : W[i][c + 1] + add[c]); if (t <= W[0] || t >= W[1]) { for (let c = 0; c < 3; c++) p[o + c] = t <= W[0] ? from[o + c] : to_[o + c]; return; }
    let i = 1; while (i < k && t > at(i + 1)) i++; const t0 = at(i), h = at(i + 1) - t0, u = (t - t0) / h, u2 = u * u, u3 = u2 * u, sl = (j, c) => (j < 2 || j > k ? 0 : (v(j + 1, c) - v(j - 1, c)) / (at(j + 1) - at(j - 1)));
    for (let c = 0; c < 3; c++) p[o + c] = (2 * u3 - 3 * u2 + 1) * v(i, c) + (u3 - 2 * u2 + u) * h * sl(i, c) + (3 * u2 - 2 * u3) * v(i + 1, c) + (u3 - u2) * h * sl(i + 1, c);
  }
  /** the same pose seen in a mirror */
  function flip(p) {
    const swap = (n, m, w, k0, k) => { const x = F[n], y = F[m]; for (let i = 0; i < w; i++) { const s = i ? k : k0, q = p[x + i]; p[x + i] = p[y + i] * s; p[y + i] = q * s; } };
    p[F.hips] *= -1; for (const n of ['hipsR', 'spine', 'head']) { p[F[n] + 1] *= -1; p[F[n] + 2] *= -1; } for (const n of ['hand', 'handF', 'handP', 'elbow', 'foot', 'knee']) swap(n + 'L', n + 'R', 3, -1, 1); swap('curlL', 'curlR', 3, 1, 1); swap('footRL', 'footRR', 2, 1, -1); const q = p[F.shrug]; p[F.shrug] = p[F.shrug + 1]; p[F.shrug + 1] = q;
  }
  /** a pose told from one space (its root folded in), told from another: P, Q = where the first lies in the second */
  function retell(p, P, Q) {
    for (const n of ['hips', 'handL', 'handR', 'footL', 'footR']) { offD.set(p[F[n]], p[F[n] + 1], p[F[n] + 2]).applyQuaternion(Q).add(P); p[F[n]] = offD.x; p[F[n] + 1] = offD.y; p[F[n] + 2] = offD.z; }
    for (const s of LR) for (const k of DIRS) { const o = F[k + s]; if (k === 'elbow') continue; offD.set(p[o], p[o + 1], p[o + 2]).applyQuaternion(Q); p[o] = offD.x; p[o + 1] = offD.y; p[o + 2] = offD.z; }
    _e.setFromQuaternion(Q, 'YXZ'); p[F.hipsR] -= _e.x; p[F.hipsR + 1] += _e.y; p[F.hipsR + 2] += _e.z; for (const s of LR) { p[F['footR' + s]] -= _e.x; p[F['footR' + s] + 1] += _e.y; }
  }
  /** the ankle over a sole whose ball stands at x, z of the ground, told in the space of the group */
  const gq = V(); function sole(p, n, x, z, pitch, yaw, ground) {
    const b = -SOLE * Math.sin(pitch) - BALL * Math.cos(pitch); let y = SOLE * Math.cos(pitch) - BALL * Math.sin(pitch) + .004; x -= b * Math.sin(yaw); z -= b * Math.cos(yaw);
    if (ground) { gq.set(x, 0, z).applyMatrix4(group.matrixWorld); const q = ground(gq.x, gq.z); gq.y = q + y; y = gq.applyMatrix4(gInv.copy(group.matrixWorld).invert()).y; }
    set(p, 'foot' + n, x, y, z); set(p, 'footR' + n, pitch, yaw);
  }
  /** t: seconds of the way on (0 … ON). stand: how he stands beside it, told from the bicycle */
  function mounting(p, state, t, stand) {
    ridingPose(ridePose, state); to_.set(ridePose); from.set(stand); const W = onSide < 0 ? WAY_R : WAY; if (onSide < 0) { flip(to_); flip(from); }
    p.set(to_); const dy = G.seat.y - .915, dz = G.seat.z + .225; through(p, 'hips', W.hips, t, dy, dz); for (const n of ['hipsR', 'spine', 'head']) through(p, n, W[n], t); through(p, 'footR', W.foot, t, dy, dz); through(p, 'kneeR', W.knee, t);
    const sw = smooth(.36, .58, .74, .98, t); p[F.footRR] = lerp(lerp(from[F.footRR], to_[F.footRR], ss(.5, 1, t)), -.85, sw); p[F.footRR + 1] = lerp(from[F.footRR + 1], to_[F.footRR + 1], ss(.4, 1, t));
    // the near hand to its grip, the other one first to the saddle
    const k1 = ss(.02, .34, t), h1 = ss(.1, .4, t), h2 = ss(.6, .92, t);
    for (const k of ['hand', 'handF', 'handP', 'elbow', 'curl']) { const l = F[k + 'L'], r = F[k + 'R'], on_ = k === 'hand' ? HOLD : k === 'handF' ? REST.F : k === 'handP' ? REST.P : k === 'elbow' ? REST.E : REST.C; for (let i = 0; i < 3; i++) { p[l + i] = lerp(from[l + i], to_[l + i], k1); p[r + i] = lerp(lerp(from[r + i], on_[i], h1), to_[r + i], h2); } }
    p[F.handL + 1] += .07 * Math.sin(Math.PI * k1); p[F.handR + 1] += .06 * Math.sin(Math.PI * h1) + .09 * Math.sin(Math.PI * h2);
    // the foot he stands on: a step up to the bicycle, then it stays; on the other side of the machine it goes up to its pedal at the end
    const a1 = ss(.04, .3, t), a2 = ss(1.0, 1.24, t), o = F.footL, r = F.footRL, up = Math.hypot(to_[o] - SPOT[0], to_[o + 1] - ANKLE) > .1 ? .06 : 0;
    if (t > .04) { sole(tmp, 'L', SPOT[0], SPOT[1], 0, .12, onSide > 0 ? state.ground : null); for (let i = 0; i < 3; i++) p[o + i] = lerp(lerp(from[o + i], tmp[o + i], a1), to_[o + i], a2); for (let i = 0; i < 2; i++) p[r + i] = lerp(lerp(from[r + i], tmp[r + i], a1), to_[r + i], a2); p[o + 1] += .07 * hop((t - .04) / .26) * (t < .3 ? 1 : 0) + up * Math.sin(Math.PI * a2); }
    else for (let i = 0; i < 3; i++) { p[o + i] = from[o + i]; if (i < 2) p[r + i] = from[r + i]; }
    for (let i = 0; i < 3; i++) p[F.kneeL + i] = lerp(from[F.kneeL + i], to_[F.kneeL + i], ss(.1, 1.1, t));
    if (onSide < 0) flip(p);
  }
  /** state.lift of src/drive.js: k = how deep he bends, hold = his hands are on it; they go to the bars and the saddle as they are drawn. s: 1 it lay on its left side, he stands there */
  const gm = new THREE.Matrix4(); let bent = 0, held = 0;
  function lifting(p, state, dt) {
    const l = state.lift; bent += ((l ? l.k : 0) - bent) * (1 - Math.exp(-14 * dt)); held += ((l ? l.hold : 0) - held) * (1 - Math.exp(-14 * dt)); if (!l && bent < .003) return; const g = state.ride?.group; if (!g) return; const s = l?.s ?? onSide, w = held;
    p[F.hips + 1] -= .3 * bent; p[F.hips + 2] += .16 * bent; p[F.hipsR] += .45 * bent; p[F.spine] += .55 * bent; p[F.head] -= .45 * bent; for (const [n, q] of SIDES) { p[F['knee' + n]] += q * .25 * bent; }
    if (!l) return; g.updateWorldMatrix(true, false); gm.copy(group.matrixWorld).invert().multiply(g.matrixWorld); grips(state.ride);
    const put = (n, q, x, y, z) => { offD.set(x, y, z).applyMatrix4(gm); offD.y += .03; set(tmp, 'hand' + n, offD.x, offD.y, offD.z); set(tmp, 'handF' + n, -q * .15, -.55, -.8); set(tmp, 'handP' + n, 0, -.85, .3); set(tmp, 'elbow' + n, q * .8, .1, .5); set(tmp, 'curl' + n, .7, .85, .9); };
    const barY = (G.barL.y + G.barR.y) / 2, barZ = (G.barL.z + G.barR.z) / 2, near = s > 0 ? 'L' : 'R', other = s > 0 ? 'R' : 'L';
    put(near, s > 0 ? -1 : 1, -s * .05, barY, barZ); put(other, s > 0 ? 1 : -1, -s * .03, HOLD[1] - .03, HOLD[2] + .06);
    // as far down as the arms need
    for (let i = 0; i < 8; i++) { trunk(p); const d = Math.max(...SIDES.map(([n]) => WP[B['arm' + n]].distanceTo(v0.set(tmp[F['hand' + n]], tmp[F['hand' + n] + 1], tmp[F['hand' + n] + 2])))) - .6; if (d <= .002 || i > 2 + 6 * bent) break; p[F.hips + 1] -= d * .3 * w * bent; p[F.spine] += d * .5 * w; p[F.spine + 1] -= s * d * .3 * w * (1 - bent); }
    mixHand(p, 'L', w); mixHand(p, 'R', w);
  }
  const REST = { F: [-.35, -.2, -.9], P: [0, -1, .15], E: [.7, .1, .7], C: [.35, .5, .55] };
  const stood_ = new Float32Array(SIZE), fin0 = new Float32Array(SIZE), fin1 = new Float32Array(SIZE), ZERO = V(), ONE = new THREE.Quaternion();
  /** how he stands beside it when nobody saw him walk there */
  function besideIt(p) { neutral(p); for (const n of ['hips', 'footL', 'footR', 'handL', 'handR']) { p[F[n]] -= .42 * onSide; p[F[n] + 2] -= .2; } }

  /* ---------- the base on foot: motion capture, with the written poses as the fallback ---------- */
  const q2 = new Float32Array(SIZE), UPPER_FIELDS = [];
  for (const [n, l] of [['hipsR', 3], ['spine', 3], ['head', 3], ...['L', 'R'].flatMap(s => [['hand' + s, 3], ['handF' + s, 3], ['handP' + s, 3], ['elbow' + s, 3], ['curl' + s, 3]])]) for (let i = 0; i < l; i++) UPPER_FIELDS.push(F[n] + i);
  const overUpper = (p, q, k) => { for (let i = 0; i < UPPER_FIELDS.length; i++) { const o = UPPER_FIELDS[i]; p[o] += (q[o] - p[o]) * k; } };
  const IDLE_CLIPS = ['idle', 'idleArms'], idleW = [0, 0];
  let variant = 0, variantT = 7, contacts = 3, standW = 1;
  /** standing about: the legs keep the written weight shift, the body above takes one of three ways to wait */
  function standing_(p, dt) {
    idle(p, T);
    if (!CLIPS.ready) return;
    variantT -= dt; if (variantT < 0) { variant = (variant + 1 + (Math.random() < .5 ? 1 : 0)) % 3; variantT = 7 + Math.random() * 7; }
    for (let i = 0; i < 2; i++) {
      idleW[i] = clamp(idleW[i] + (variant === i + 1 ? dt : -dt) / .9, 0, 1);
      if (!idleW[i]) continue;
      neutral(q2); sample(IDLE_CLIPS[i], T, q2); overUpper(p, q2, ss(0, 1, idleW[i]));
    }
  }
  const stretch = (p, k) => { for (const o of [F.footL + 2, F.footR + 2]) p[o] = .012 + (p[o] - .012) * k; };
  /** walk and run from the clips, one shared phase, the stride fitted to the speed so that the feet keep pace with the ground */
  function moving(p, dt, speed) {
    const v = Math.max(speedS, .35), back = speed < 0 ? -1 : 1;
    if (!CLIPS.ready) {
      phase = (phase + (speedS > 2.6 ? 1.25 + .09 * speedS : cadence(Math.max(v, .5))) * dt * back + 1) % 1;
      if (speedS > 2.6) run(p, phase, speedS); else walk(p, phase, Math.max(v, .5));
      contacts = 0; return;
    }
    const w = ss(2.1, 3.3, speedS), kW = clamp(.35 + v * .52, .45, 1.3), kJ = clamp(v / 6.8, .45, .75), c0 = CLIPS.by.walk, c1 = CLIPS.by.jog;
    const cycle = lerp(c0.speed * c0.dur * kW, c1.speed * c1.dur * kJ, w);
    phase = (phase + v * dt / cycle * back + 1) % 1;
    neutral(p); const b0 = sample('walk', phase * c0.dur, p); stretch(p, kW); contacts = b0;
    if (w > 0) { neutral(q2); const b1 = sample('jog', phase * c1.dur, q2); stretch(q2, kJ); mix(p, q2, w); if (w > .5) contacts = b1; }
    const amp = ss(0, .8, speedS);
    if (amp < 1) { idle(q2, T); mix(p, q2, 1 - amp); if (amp < .3) contacts = 3; }
  }

  /* ---------- motion matching: the captured takes follow the way he goes (src/motion.js) ---------- */
  const want_ = { fut: new Float32Array(6), dir: new Float32Array(6), wx: 0, wz: 0 }, mv = { x: 0, z: 0, ax: 0, az: 0 }, soon = { vx: 0, vz: 0, ax: 0, az: 0, a: 0, w: 0, k: 0, face: null, aim: null };
  /** state.move = [x, z]: the velocity he is asked for, world, m/s; without it he goes on as he does. state.pace: how he goes about it (foot.js) */
  function locomote(p, dt, state, yaw) {
    const m = state.move, speed = state.speed || 0; let x = mv.x, z = mv.z, wx, wz;
    if (m) { wx = m[0]; wz = m[1]; } else { x = wx = -Math.sin(yaw) * speed; z = wz = -Math.cos(yaw) * speed; }
    const v = Math.hypot(x, z), changed = Math.hypot(wx - want_.wx, wz - want_.wz) > .7; if (changed) { want_.wx = wx; want_.wz = wz; }
    // the same law as in foot.js, one second ahead
    const q = state.pace, c = Math.cos(yaw), s = Math.sin(yaw), sp = Math.hypot(wx, wz), h = 1 / 15; let px = 0, pz = 0, k = 0;
    soon.vx = q ? q.vx : x; soon.vz = q ? q.vz : z; soon.ax = q ? q.ax : 0; soon.az = q ? q.az : 0; soon.a = yaw; soon.w = q ? q.w : yawRate; soon.k = q ? q.k : 0; soon.face = q ? q.face : null; soon.aim = q ? q.aim : null;
    for (let i = 1; i <= 15; i++) {
      pace(soon, wx, wz, h); px += soon.vx * h; pz += soon.vz * h;
      if (i % 5 === 0) { want_.fut[k] = px * c - pz * s; want_.fut[k + 1] = px * s + pz * c; const d = soon.a - yaw; want_.dir[k] = -Math.sin(d); want_.dir[k + 1] = -Math.cos(d); k += 2; }
    }
    want_.walk = sp < 2.5 && v < 2.6; neutral(p); mm.step(dt, want_, v, changed, p); if (mm.jumped) inertia.break_(v > 3 || sp > 3 ? .07 : .1);
    contacts = mm.contacts; restW += ((sp < .05 && v < .12 ? 1 : 0) - restW) * (1 - Math.exp(-6 * dt)); if (sp < .05 && v < .06) contacts = 3;
    // standing about: other ways to wait, over the captured one
    if (restW < .5) { variant = 0; variantT = 6; }
    variantT -= dt; if (variantT < 0) { variant = (variant + 1 + (Math.random() < .5 ? 1 : 0)) % 3; variantT = 7 + Math.random() * 7; }
    if (restW > .02) waiting(p, dt, state, yaw); else { rest.k = rest.v = rest.to = 0; rest.t = 1.5; }
    const v2 = variant === 2 ? 1 : 0; idleW[1] = clamp(idleW[1] + (v2 && restW > .5 ? dt / .9 : -dt / .5), 0, 1); if (idleW[1]) { neutral(q2); sample('idleArms', T, q2); overUpper(p, q2, ss(0, 1, idleW[1])); }
  }
  let restW = 1;
  /* He waits: the weight goes over to the other leg, the free one is set down anew, he breathes and looks about, mostly where the camera looks (state.view = its heading) */
  const rest = { k: 0, v: 0, to: 0, t: 3, n: 0, look: 0, lookTo: 0, lookT: 2, nod: 0 };
  function waiting(p, dt, state, yaw) {
    if ((rest.t -= dt) < 0) { // first he leaves the middle, then he goes from side to side
      rest.to = (rest.to > 0 || !rest.to && Math.random() < .5 ? -1 : 1) * (.6 + .4 * Math.random()); rest.t = 4.5 + 6 * Math.random();
      if (++rest.n % 2 === 0) { const f = feet[rest.to > 0 ? 0 : 1]; f.nx = (Math.random() - .5) * .07 + (rest.to > 0 ? -.02 : .02); f.nz = -.05 + Math.random() * .1; f.poke = true; f.wait = .8; } }
    rest.v += ((rest.to - rest.k) * 7 - rest.v * 5) * dt; rest.k += rest.v * dt;
    if ((rest.lookT -= dt) < 0) { rest.lookTo = Math.random() < .4 ? 0 : (Math.random() - .5) * 1.1; rest.lookT = 1.6 + 4 * Math.random(); }
    const d = state.view === undefined ? 0 : wrapA(state.view - yaw), see = Math.abs(d) < 2 ? clamp(d * .55, -.7, .7) : 0; rest.look += (clamp(see + rest.lookTo * .6, -.85, .85) - rest.look) * (1 - Math.exp(-3.4 * dt));
    const w = ss(0, 1, restW), k = rest.k * w, a = Math.abs(k), br = wave(T, .27);
    p[F.hips] += .036 * k; p[F.hips + 1] -= .009 * a; p[F.hipsR + 2] += .055 * k; p[F.hipsR + 1] += .05 * k; p[F.spine + 2] -= .075 * k; p[F.spine + 1] -= .03 * k; p[F.head + 2] += .03 * k;
    p[F.spine] += br * .009 * w; p[F.shrug] += (br * .012 + .01 * Math.max(0, k)) * w; p[F.shrug + 1] += (br * .012 + .01 * Math.max(0, -k)) * w;
    p[F.head + 1] += rest.look * .8 * w; p[F.spine + 1] += rest.look * .16 * w; p[F.head] += .03 * Math.abs(rest.look) * w;
  }

  /* ---------- the feet: planted in the world, stepping when the body turns or settles ---------- */
  const feet = [0, 1].map(() => ({ at: V(), off: V(), from: V(), yaw: 0, yawFrom: 0, lock: false, held: false, step: 1, has: false, g: 0, tilt: 0, high: .05, time: .26, up: 0, flat: 1, nx: 0, nz: 0, poke: false, wait: 0, turn: 0, yOff: 0 }));
  const fw = V(), gPos = V(), lastPos = V();
  let lastYaw = 0, lastY = 0, vyS = 0, yawRate = 0, accS = 0, prevSpeed = 0, groundDrop = 0, reachDrop = 0;
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
  /** p is in the group's space; mode 'gait' (contact bits), 'stand' (feet stay until a step is needed) or '' (leave them). What stands still is the ball
   *  of the foot: the heel comes up over it, the ankle follows */
  let spinK = 0, spinQ = 0, stood = false;
  /** a foot that stands lets itself be turned on its ball when the body has gone too far round */
  const pivot = (f, yaw, most) => { const d = wrapA(yaw - f.yaw); if (Math.abs(d) > most) f.yaw += d - Math.sign(d) * most; };
  /** he stands on both feet; and when he has come to that, a take that lifts one again does not count */
  const stands = state => { const v = Math.hypot(mv.x, mv.z), m = state.move; return stood = contacts === 3 && v < .5 && !(state.speed > .3) || stood && v < .45 && !!m && Math.hypot(m[0], m[1]) < .05; };
  function plant(p, dt, mode, state, groupYaw) {
    // turning where he stands: the feet leave the take and step round under him, the one on the inside of the turn first
    const w = state.pace ? state.pace.w : 0, spin = mode && Math.abs(w) > 1.3 && Math.hypot(mv.x, mv.z) < (spinQ > .5 ? .6 : .4) ? 1 : 0; spinQ = clamp(spinQ + (spin ? dt / .1 : -dt / .24), 0, 1); spinK = ss(0, 1, spinQ); if (spin) mode = 'stand';
    if (mode && spinK > .01) for (const [n, s] of SIDES) { const o = F['foot' + n], r = F['footR' + n]; p[o] = lerp(p[o], s * .13, spinK); p[o + 2] = lerp(p[o + 2], .012, spinK); p[o + 1] = lerp(p[o + 1], ANKLE, spinK); p[r] = lerp(p[r], 0, spinK); p[r + 1] = lerp(p[r + 1], -s * .12, spinK); }
    if (!mode) {
      groundDrop = reachDrop = 0; if (base !== 'dismount' && base !== 'getup' && base !== 'vault' || mode === 0) { for (const f of feet) f.has = false; return; }
      for (let i = 0; i < 2; i++) { // off the bike or up from the ground: what comes next goes on from where the feet really are
        const f = feet[i], o = F[i ? 'footR' : 'footL'], r = F[i ? 'footRR' : 'footRL'], yaw = groupYaw + p[r + 1], b = -SOLE * Math.sin(p[r]) - BALL * Math.cos(p[r]); fw.set(p[o], p[o + 1], p[o + 2]).applyMatrix4(group.matrixWorld);
        f.has = true; f.at.set(fw.x + b * Math.sin(yaw), 0, fw.z + b * Math.cos(yaw)); f.off.set(0, 0, 0); f.yaw = yaw; f.lock = f.held = false; f.step = 1; f.g = f.tilt = f.up = 0;
      } return;
    }
    gInv.copy(group.matrixWorld).invert();
    const gy = group.matrixWorld.elements[13], v = Math.hypot(mv.x, mv.z), hx = v > .3 ? mv.x / v : 0, hz = v > .3 ? mv.z / v : 0; let low = 0;
    for (let i = 0; i < 2; i++) {
      const f = feet[i], o = F[i ? 'footR' : 'footL'], r = F[i ? 'footRR' : 'footRL'], other = feet[1 - i], yaw = groupYaw + p[r + 1], th = p[r];
      fw.set(p[o], p[o + 1], p[o + 2]).applyMatrix4(group.matrixWorld);
      const wantY = fw.y, back = -SOLE * Math.sin(th) - BALL * Math.cos(th);     // the ball lies this far behind the ankle (minus: ahead)
      const bx = fw.x + back * Math.sin(yaw), bz = fw.z + back * Math.cos(yaw);
      if (!f.has) { f.has = true; f.at.set(bx, 0, bz); f.off.set(0, 0, 0); f.yaw = yaw; f.lock = false; f.step = 1; f.g = f.tilt = 0; f.held = false; }
      let x = bx, z = bz, lift = 0, a = yaw; f.flat += ((mode === 'stand' ? 1 : 0) - f.flat) * (1 - Math.exp(-(mode === 'stand' ? 10 : 30) * dt));
      const sink = (mode === 'stand' ? f.flat : Math.min(f.flat, contacts >> i & 1)) * (wantY - gy - SOLE * Math.cos(th) + BALL * Math.sin(th));      // standing he stands on it, whatever foot the take has in the air
      if (mode === 'stand') {
        const c = Math.cos(groupYaw), s = Math.sin(groupYaw), tx = bx + (f.nx * c + f.nz * s) * restW, tz = bz + (-f.nx * s + f.nz * c) * restW, far = Math.hypot(tx - f.at.x, tz - f.at.z); if (f.poke && (f.wait -= dt) < 0 && f.step >= 1 && other.step >= 1) { f.poke = false; if (far > .03) f.now = true; }
        const off = Math.abs(wrapA(yaw - f.yaw)), first = !spin || i === (w > 0 ? 0 : 1) || Math.abs(wrapA(groupYaw - other.yaw)) < .45;
        if (f.step >= 1 && other.step >= 1 && first && (f.now || far > .11 || off > (spin ? .3 : .45))) { f.high = f.now ? .045 : .045 + Math.min(.08, far * .3); f.time = f.now ? .46 : spin ? .23 : .32 + Math.min(.12, far * .3); f.now = false; f.step = 0; f.from.copy(f.at); f.yawFrom = f.yaw; f.turn = wrapA(yaw - f.yaw); }
        if (f.step < 1) {
          // where the body will be when the foot comes down
          f.step = Math.min(1, f.step + dt / f.time); const u = ss(.14, .9, f.step), t = f.time * (1 - f.step);
          const e = clamp(w * (t + .1) * spinK, -.9, .9), ce = Math.cos(e), se = Math.sin(e), rx = tx - gPos.x, rz = tz - gPos.z;
          f.at.set(lerp(f.from.x, gPos.x + rx * ce + rz * se + mv.x * t, u), 0, lerp(f.from.z, gPos.z - rx * se + rz * ce + mv.z * t, u)); let d = wrapA(yaw + e - f.yawFrom); d -= 6.2832 * Math.round((d - f.turn) / 6.2832); f.turn = d; f.yaw = f.yawFrom + d * u; lift = f.high * hop(f.step);
        }
        else pivot(f, yaw, .7);
        f.up *= Math.exp(-13 * dt); lift = Math.max(lift, f.up);
        x = f.at.x; z = f.at.z; a = f.yaw; f.lock = true; f.off.set(0, 0, 0); f.yOff = 0;
      } else {
        if (f.step < 1) { f.up = Math.max(f.up, f.high * hop(f.step)); f.step = 1; f.lock = false; f.held = f.up > .02; f.off.set(f.at.x - bx, 0, f.at.z - bz); f.yOff = wrapA(f.yaw - yaw); }     // he goes off in the middle of a step
        const down = (contacts >> i & 1) === 1;
        if (down && !f.lock && !f.held) { f.lock = true; f.at.set(bx + f.off.x, 0, bz + f.off.z); f.yaw = yaw; }
        else if (!down && f.lock) { f.lock = false; f.off.set(f.at.x - bx, 0, f.at.z - bz); }
        // left too far behind (a start, a hard turn): let go and catch up smoothly, no jump
        if (f.lock && Math.hypot(f.at.x - bx, f.at.z - bz) > .3 + .02 * v) { f.lock = false; f.off.set(f.at.x - bx, 0, f.at.z - bz); f.held = true; }
        const behind = f.off.x * f.off.x + f.off.z * f.off.z; if (!down || f.held && behind < .002 && f.up < .025) f.held = false;
        const over = f.lock || !(f.held || !down) ? 0 : Math.min(.09, Math.sqrt(behind) * .4); if (over > f.up) f.up += (over + .02 - f.up) * (1 - Math.exp(-30 * dt));      // it catches up through the air, not along the ground
        if (f.lock) { x = f.at.x; z = f.at.z; f.yaw += clamp(wrapA(yaw - f.yaw), -.5 * dt, .5 * dt); pivot(f, yaw, .5); a = f.yaw; f.yOff = wrapA(a - yaw); }
        f.up *= Math.exp(-13 * dt); lift = f.up;
        if (!f.lock) { f.off.multiplyScalar(Math.exp(-13 * dt)); x += f.off.x; z += f.off.z; f.at.set(x, 0, z); f.yOff *= Math.exp(-13 * dt); a = f.yaw = yaw + f.yOff; }
      }
      // the ground under the sole, when the game gives it: slopes tilt it, on the edge of a kerb it lies on the upper side, in the air it looks ahead
      let g = 0, tilt = 0;
      if (state.ground) {
        const sx = -Math.sin(a), sz = -Math.cos(a), toe = state.ground(x, z) - gy, heel = state.ground(x - sx * .19, z - sz * .19) - gy, d = toe - heel;
        g = Math.abs(d) > .07 ? Math.max(toe, heel) : toe; tilt = Math.abs(d) > .07 ? 0 : clamp(Math.atan(d / .19), -.4, .4);
        if (!f.lock && v > .5) g = Math.max(g, state.ground(x + hx * (.12 + v * .05), z + hz * (.12 + v * .05)) - gy);
        g = clamp(g, -.35, .35);
      }
      f.g += (g - f.g) * (1 - Math.exp(-(g > f.g ? 26 : 15) * dt)); f.tilt += (tilt - f.tilt) * (1 - Math.exp(-18 * dt));
      low = Math.min(low, f.g);
      const t2 = th + f.tilt * (f.lock ? 1 : .6), b2 = -SOLE * Math.sin(t2) - BALL * Math.cos(t2);
      fw.set(x - b2 * Math.sin(a), wantY - sink + lift + f.g, z - b2 * Math.cos(a)).applyMatrix4(gInv);
      p[o] = fw.x; p[o + 1] = fw.y; p[o + 2] = fw.z; p[r] = t2; p[r + 1] = wrapA(a - groupYaw);
    }
    groundDrop += (low - groundDrop) * (1 - Math.exp(-14 * dt));
    p[F.hips + 1] += groundDrop;
    // a leg must not be asked for more than its length (or the foot drags and the knee snaps straight): the hips give
    let need = 0;
    for (let i = 0; i < 2; i++) {
      const o = F[i ? 'footR' : 'footL'], r = F[i ? 'footRR' : 'footRL'], hs = i ? .092 : -.092, dx = p[o] - p[F.hips] - hs * Math.cos(p[F.hipsR + 1]), hipY = p[F.hips + 1] - .01 + hs * Math.sin(p[F.hipsR + 2]), hipZ = p[F.hips + 2] - hs * Math.sin(p[F.hipsR + 1]), R = (THIGH + SHIN) * .992; let dz = p[o + 2] - hipZ;
      // the leg behind him first comes up on its toes
      const dy = hipY - p[o + 1], over = Math.sqrt(dx * dx + dy * dy + dz * dz) - R;
      if (dz > .04 && over > 0 && v > .3) { const t = p[r], u = Math.max(-1.05, t - Math.min(.7, over / .13)), a = p[r + 1], b = SOLE * (Math.sin(u) - Math.sin(t)) + BALL * (Math.cos(u) - Math.cos(t)); if (u < t) { p[o] += b * Math.sin(a); p[o + 2] += b * Math.cos(a); p[o + 1] += SOLE * (Math.cos(u) - Math.cos(t)) - BALL * (Math.sin(u) - Math.sin(t)); p[r] = u; dz = p[o + 2] - hipZ; } }
      need = Math.max(need, (feet[i].lock ? 1 : .35) * (hipY - p[o + 1] - Math.sqrt(Math.max(.09, R * R - dx * dx - dz * dz))));
    }
    reachDrop = Math.min(.16, need > reachDrop ? lerp(reachDrop, need, 1 - Math.exp(-40 * dt)) : lerp(reachDrop, need, 1 - Math.exp(-16 * dt)));
    p[F.hips + 1] -= reachDrop;
  }

  /* ---------- the body feels the road, the speed and what is going on ---------- */
  let pushS = 0, braceS = 0, leadH = 0, leadS = 0, leanX = 0, leanZ = 0, jolt = 0, joltV = 0, lookW = 0, lookYaw = 0, lookPitch = 0, lookTarget = null, lookK = 1;
  const lookP = V(), lookAtV = V();
  /** hero.lookAt([x,y,z]|Vector3|null, weight): eyes, head and chest turn to it (also state.look) */
  function lookAt(point, weight = 1) { if (point) { lookAtV.set(point.x ?? point[0], point.y ?? point[1], point.z ?? point[2]); lookTarget = lookAtV; lookK = weight; } else lookTarget = null; }
  const hit = { on: false, x: 0, z: 0, t: 0, vx: 0, vz: 0, vt: 0, hx: 0, hz: 0 };
  /** a blow, a push, a car's mirror: (dx, dz) = the way it goes in the world, power 0…1.5; side -1 | 1: it catches the left or the right shoulder and turns him.
   *  On top of whatever he is doing, on foot and in the saddle. What floors him is player.knock() */
  function impulse(dx, dz, power = 1, side = 0) {
    const l = Math.hypot(dx, dz); if (!(l > 0) || !(power > 0)) return; const c = Math.cos(lastYaw), s = Math.sin(lastYaw), k = Math.min(1.5, power) * 6.5 / l, x = (dx * c - dz * s) * k, z = (dx * s + dz * c) * k;
    hit.on = true; hit.vx = clamp(hit.vx + x, -9, 9); hit.vz = clamp(hit.vz + z, -9, 9); hit.vt = clamp(hit.vt + side * z * .8, -7, 7);
  }
  function hitStep(dt) {
    if (!hit.on) return; const n = Math.max(1, Math.ceil(dt * 90)), h = dt / n; for (let i = 0; i < n; i++) { hit.vx += (-150 * hit.x - 11 * hit.vx) * h; hit.vz += (-150 * hit.z - 11 * hit.vz) * h; hit.vt += (-130 * hit.t - 11 * hit.vt) * h; hit.x += hit.vx * h; hit.z += hit.vz * h; hit.t += hit.vt * h; hit.hx += (hit.x - hit.hx) * (1 - Math.exp(-14 * h)); hit.hz += (hit.z - hit.hz) * (1 - Math.exp(-14 * h)); }
    if (Math.abs(hit.x) + Math.abs(hit.z) + Math.abs(hit.t) + (Math.abs(hit.vx) + Math.abs(hit.vz) + Math.abs(hit.vt)) * .1 < .002) hit.on = false;
  }
  /** the last word on the kinds with a long reach: what sways and leans him after the pose must not pull a hand off its place. The trunk gives way, the arms keep a soft elbow */
  const riding_trick = () => base === 'ride' && (Math.abs(K.twist) > .02 || K.stand > .02);
  function reachFor(p) {
    for (let i = 0; i < 8; i++) {
      trunk(p); let over = 0; for (const [n, s] of SIDES) { basisQ(get(p, 'handF' + n, hf).normalize(), get(p, 'handP' + n, hp), hQ).multiply(restHand[s < 0 ? 0 : 1]); v0.copy(HANDF(s)).multiplyScalar(GRIP[0]).addScaledVector(HANDP(s), GRIP[1]).applyQuaternion(hQ); over = Math.max(over, get(p, 'hand' + n, v1).sub(v0).distanceTo(WP[B['arm' + n]]) - .543); }
      if (over <= .001) return; p[F.spine] += over * 1.1; p[F.head] -= over * .7; p[F.hips + 2] -= over * .3;
    }
  }
  function react(p, dt, state, riding) {
    const speed = state.speed || 0;
    accS += ((riding && (K.look || num(state.airT) > .02) ? 0 /* he turns: the speed along the bicycle says nothing */ : clamp((Math.abs(speed) - prevSpeed) / Math.max(dt, 1e-3), -8, 8)) - accS) * (1 - Math.exp(-7 * dt)); prevSpeed = Math.abs(speed);
    if (riding) {
      // what the frame does under him (kerbs, bumps, landings) reaches the hips late: elbows and knees take it up
      const up = (state.ride?.deck ?? false) || R.stand > .4 || R.wheelie > .1;
      joltV += (-170 * jolt - 17 * joltV - clamp(groupAY, -40, 40) * .55) * dt; jolt = clamp(jolt + joltV * dt, -.075, .06);
      const e9 = 1 - Math.exp(-11 * dt); pushS += ((up || speed < -.05 ? 0 /* backwards there is nothing to push into */ : ss(.7, 2.4, accS) * (1 - ss(3.5, 6, Math.abs(speed)))) - pushS) * e9; braceS += (ss(1.5, 5, -accS) - braceS) * e9; const push = pushS, brace = braceS, kerb = Math.max(sat(Math.abs(jolt) * 22), R.ahead) * (up ? .4 : 1);
      // the road itself: the same small bumps at the same speed as the wheels meet them, elbows and knees take most of it
      const s = R.trip, hum = Math.min(.012, num(state.rough)) * (.6 * Math.sin(4.1 * s) + .4 * Math.sin(7.3 * s + 1)) * .5;
      p[F.hips + 1] += Math.max(up ? -1 : -.012, jolt + .1 * push + .045 * kerb) + hum; p[F.hips + 2] += -.09 * push + .07 * brace; p[F.spine] += -jolt * 1.4 + .14 * push - .12 * brace + .05 * kerb;
      p[F.head] += jolt * .8 - .08 * push + hum * .8; p[F.spine] -= hum * 1.5;
      // into a corner the rider goes first, the bike follows
      const lead = clamp((R.wish * Math.min(Math.abs(speed), 9) * .08 - (state.lean || 0)) * .6, -.2, .2) * ss(1, 3, Math.abs(speed)) * (1 - R.drift) * (1 - Math.max(R.air, sat(Math.abs(K.twist) * 3), K.over)); // not for a trick: there the arms are at their full length
      p[F.hips] -= lead * .2; p[F.hipsR + 2] += lead * .4; p[F.spine + 2] += lead * .7; p[F.head + 2] -= lead * .8;
    } else {
      jolt = joltV = 0;
      // his weight goes where he is pushed: into a start, back into a stop, into the curve. The feet stay behind, the hips and the trunk go, the head stays level
      const q = state.pace, ax = q ? q.ax : mv.ax, az = q ? q.az : mv.az, yaw = lastYaw, c = Math.cos(yaw), sn = Math.sin(yaw), side = Math.atan((ax * c - az * sn) / 9.81), fore = Math.atan(-(ax * sn + az * c) / 9.81), k = CLIPS.ready ? .42 : .6;
      leanX += (clamp(side * k, -.24, .24) - leanX) * (1 - Math.exp(-9 * dt)); leanZ += (clamp(fore * k * .6, -.16, .2) - leanZ) * (1 - Math.exp(-9 * dt));
      p[F.hips] += Math.sin(leanX) * .8; p[F.hips + 2] -= Math.sin(leanZ) * .55; p[F.hips + 1] -= (1 - Math.cos(leanX)) * .9 + Math.abs(leanZ) * .06;
      p[F.hipsR + 2] -= leanX * .9; p[F.spine + 2] += leanX * .1; p[F.head + 2] += leanX * .65; p[F.hipsR] += leanZ * .45; p[F.spine] += leanZ * .6; p[F.head] -= leanZ * .7;
      // the head turns first to where he is going, the shoulders come after it, then the hips and the feet
      const to = q && q.aim != null ? wrapA(q.aim - yaw) : yawRate * .1; leadH += (clamp(to * .8, -1.05, 1.05) - leadH) * (1 - Math.exp(-13 * dt)); leadS += (leadH - leadS) * (1 - Math.exp(-10 * dt)); p[F.spine + 1] += leadS * .24; p[F.head + 1] += leadH - leadS * .24;
    }
    // a blow that does not floor him: the trunk goes with it and springs back, the head comes after, the hips give a little
    hitStep(dt); if (hit.on) {
      const k = riding ? .7 : 1; p[F.spine + 2] -= hit.x * k; p[F.spine] -= hit.z * k; p[F.spine + 1] += hit.t * k; p[F.hips] += hit.x * .13 * k; p[F.hips + 2] += hit.z * .13 * k; p[F.hips + 1] -= .05 * Math.min(1, Math.abs(hit.x) + Math.abs(hit.z)) * k;
      p[F.head + 2] += (hit.x - hit.hx) * 1.1; p[F.head] += (hit.z - hit.hz) * 1.1; p[F.head + 1] -= hit.t * .6;
    }
    // looking at what matters
    const t = state.look ? lookP.set(state.look.x ?? state.look[0], state.look.y ?? state.look[1], state.look.z ?? state.look[2]) : lookTarget;
    lookW += ((t ? lookK : 0) - lookW) * (1 - Math.exp(-7 * dt));
    if (t) {
      lookP.copy(t).applyMatrix4(gInv.copy(group.matrixWorld).invert());
      if (riding) lookP.sub(get(p, 'root', v1));
      const yaw = Math.atan2(-lookP.x, -lookP.z), pitch = Math.atan2(1.6 - lookP.y, Math.hypot(lookP.x, lookP.z));   // + down
      let want = wrapA(yaw - p[F.hipsR + 1] - p[F.spine + 1]);
      if (Math.abs(want) > 2.4 && want * lookYaw < 0) want = -want;     // right behind: stay over the same shoulder
      lookYaw += (clamp(want, -2.1, 2.1) - lookYaw) * (1 - Math.exp(-7 * dt)); lookPitch += (pitch - lookPitch) * (1 - Math.exp(-9 * dt));
    }
    if (lookW > .01) {
      const y = lookYaw, head = clamp(y, -1.15, 1.15), rest = clamp((y - head) + head * .15, -.8, .8);
      p[F.head + 1] = lerp(p[F.head + 1], head, lookW); p[F.spine + 1] += rest * lookW; p[F.head] += clamp(lookPitch, -.5, .5) * lookW;
    }
  }
  let groupAY = 0;
  const lastM = new THREE.Matrix4(), relM = new THREE.Matrix4(), relP = V(), relQ = new THREE.Quaternion(), relS = V(), oneP = V(), oneQ = new THREE.Quaternion();
  const rebase = a => {
    oneP.set(a[F.root], a[F.root + 1], a[F.root + 2]).applyMatrix4(relM); a[F.root] = oneP.x; a[F.root + 1] = oneP.y; a[F.root + 2] = oneP.z;
    const o = F.rootQ; oneQ.set(a[o], a[o + 1], a[o + 2], a[o + 3]).normalize().premultiply(relQ); a[o] = oneQ.x; a[o + 1] = oneQ.y; a[o + 2] = oneQ.z; a[o + 3] = oneQ.w;
  };
  /** he was put into another place or on another parent (on and off the bike): what the inertia remembers stays where it was in the world */
  function carry() {
    group.updateWorldMatrix(true, false); relM.copy(group.matrixWorld).invert().multiply(lastM); relM.decompose(relP, relQ, relS);
    if (relP.lengthSq() > 9) inertia.reset(); else if (relP.lengthSq() > .02 || Math.abs(relQ.w) < .995) inertia.move(rebase);
  }
  const gVel = V();
  /** where the group is now and how it moved since the last frame */
  function track(dt) {
    group.updateWorldMatrix(true, false);
    const e = group.matrixWorld.elements, yaw = Math.atan2(e[8], e[10]);
    gPos.set(e[12], e[13], e[14]);
    if (gPos.distanceToSquared(lastPos) > 1 || dt <= 0) { for (const f of feet) f.has = false; lastPos.copy(gPos); lastYaw = yaw; lastY = gPos.y; vyS = 0; yawRate = 0; groupAY = 0; gVel.set(0, 0, 0); mv.x = mv.z = mv.ax = mv.az = 0; return yaw; }
    const vy = (gPos.y - lastY) / dt, prev = vyS; vyS += (vy - vyS) * (1 - Math.exp(-30 * dt)); groupAY = (vyS - prev) / dt;
    yawRate += (clamp(wrapA(yaw - lastYaw) / dt, -8, 8) - yawRate) * (1 - Math.exp(-9 * dt));
    gVel.copy(gPos).sub(lastPos).divideScalar(dt); { const k = 1 - Math.exp(-28 * dt), ox = mv.x, oz = mv.z, a = 1 - Math.exp(-12 * dt); mv.x += (gVel.x - mv.x) * k; mv.z += (gVel.z - mv.z) * k; mv.ax += ((mv.x - ox) / dt - mv.ax) * a; mv.az += ((mv.z - oz) / dt - mv.az) * a; } lastPos.copy(gPos); lastYaw = yaw; lastY = gPos.y;
    return yaw;
  }

  /* ---------- hand actions, laid over whatever the body does ---------- */
  const ACT = {
    horn(p, t) { const k = smooth(0, .12, .45, .65, t); p[F.curlR] += .75 * k - .2; p[F.shrug + 1] += .04 * k; p[F.head] -= .06 * k; },
  };
  /** over a fence or a bonnet: one hand on it, both legs swung past on the right. The caller moves the group (about 1.8 m in .85 s) */
  function vaulting(p, u, h) {
    neutral(p);
    const air = Math.sin(Math.PI * ss(.14, .9, u)), over = smooth(.12, .4, .6, .92, u), dipT = smooth(0, .1, .14, .26, u) + smooth(.84, .92, .95, 1.12, u);
    set(p, 'hips', .12 * over, HIP + Math.max(.12, h - .62) * air - .16 * dipT, -.06 * over); set(p, 'hipsR', .3 * over + .2 * dipT, -.25 * over, -.5 * over); set(p, 'spine', .28 * over + .18 * dipT, .2 * over, .12 * over); set(p, 'head', -.4 * over - .1 * dipT, .1 * over, .3 * over);
    const hand = smooth(0, .16, .66, .8, u), z = lerp(-.52, .42, sat((u - .12) / .58));
    tmp.set(p); set(tmp, 'handL', -.27, h + .03, z); set(tmp, 'handFL', -.3, -.12, -1); set(tmp, 'handPL', 0, -1, .1); set(tmp, 'elbowL', -.8, 0, .6); set(tmp, 'curlL', .1, .1, .15); mixHand(p, 'L', hand);
    set(tmp, 'handR', .55, 1.35 + .25 * over, -.2); set(tmp, 'handFR', .9, .3, -.3); set(tmp, 'handPR', 0, -1, 0); set(tmp, 'elbowR', .4, -.6, .6); set(tmp, 'curlR', .1, .1, .15); mixHand(p, 'R', smooth(.05, .3, .7, 1, u));
    for (const [n, s] of SIDES) {
      const lead = ss(.1 + (s < 0 ? .05 : 0), .36 + (s < 0 ? .05 : 0), u) * (1 - ss(.62 + (s < 0 ? .06 : 0), .9, u)), o = F['foot' + n], swing = lerp(.25 - .1 * s, -.18, ss(.1, .85, u));
      p[o] = lerp(p[o] + .0, .46 + .05 * s, lead); p[o + 1] = lerp(ANKLE + .04 * ss(0, .15, u) * (1 - ss(.85, .95, u)), h + .2 + .06 * s, lead); p[o + 2] = lerp(lerp(.12 * s, swing, ss(0, .3, u) * (1 - ss(.8, 1, u))), -.32 - .05 * s, lead);
      p[F['footR' + n]] = -.45 * lead; set(p, 'knee' + n, lerp(s * .12, .5, lead), .6 * lead, -1);
    }
    mood(p, over, .002, .003, .003, .9);
  }
  function mixHand(p, n, k) { for (const f of ['hand', 'handF', 'handP', 'elbow', 'curl']) { const o = F[f + n]; for (let i = 0; i < 3; i++) p[o + i] = lerp(p[o + i], tmp[o + i], k); } }
  const act = new Float32Array(SIZE);
  /** the face moves k of the way to: left brow, right brow, frown, smile */
  function mood(p, k, l, r, frown, smile) { p[F.brow] = lerp(p[F.brow], l, k); p[F.brow + 1] = lerp(p[F.brow + 1], r, k); p[F.frown] = lerp(p[F.frown], frown, k); p[F.smile] = lerp(p[F.smile], smile, k); }

  /* ---------- on foot, thrown and getting up: his bones as they were recorded (body.js), or as the engine has them (doll.js) ---------- */
  let man = null, rising = null, stiff = !own; const alone = { vx: 0, vz: 0, ax: 0, az: 0, a: 0, w: 0, aim: null, mv: null, ph: 0, go: false, id: 0 }, cg = { i: 0, u: 0, T: 1, k: 1 }, cycleAt = v => 1 / gait(v, cg).T, opts = { air: 0, stiff: false, view: undefined, look: null, hit: null }, seen_ = [0, 0, 0], soles = [[0, 0, 0], [0, 0, 0]], bq = new THREE.Quaternion(), bp = V();
  /** what no recording has: box, jaw, lids, fingers; then the turns against the parents go to the bones */
  const OWN = ['L', 'R'].map(n => FINGERS.flatMap(f => [1, 2, 3].map(i => B[f + i + n]))), open_ = [.3, .38, .45];
  /** own: his fingers as they were recorded, else as p tells them */
  function wearBones(p, own) {
    child(B.pack, B.chest); WQ[B.pack].copy(WQ[B.chest]); for (const [n, a] of [['jaw', -p[F.jaw]], ['lids', -p[F.blink] * .5]]) WQ[B[n]].copy(WQ[B.head]).multiply(_q.setFromAxisAngle(_c.set(1, 0, 0), a)); for (const [n, k] of [['L', 0], ['R', 1]]) if (own) { for (let i = 0; i < 15; i++) { const b = OWN[k][i], u = B[BONES[b].parent]; child(b, u); WQ[b].copy(WQ[u]).multiply(_q.fromArray(man.fingers, (k * 15 + i) * 4)); } forearm(n, k); } else fingers(p, n, k); WQ[0].identity();
    for (let i = 1; i < BONES.length; i++) bones[i].quaternion.copy(_q.copy(WQ[B[BONES[i].parent]]).invert().multiply(WQ[i])); bones[B.hips].quaternion.copy(WQ[B.hips]); bones[B.hips].position.copy(WP[B.hips]); bones[0].position.set(0, 0, 0); bones[0].quaternion.identity();
  }
  /** the present bones told as pose numbers: what getting on the bicycle and lifting it go on from */
  function tell(p) {
    const angles = (q, n) => { _e.setFromQuaternion(q, 'YXZ'); set(p, n, -_e.x, _e.y, _e.z); }; neutral(p); const h = WP[B.hips]; set(p, 'hips', h.x, h.y, h.z); angles(WQ[B.hips], 'hipsR'); angles(_q2.copy(WQ[B.hips]).invert().multiply(WQ[B.chest]), 'spine'); angles(_q2.copy(WQ[B.chest]).invert().multiply(WQ[B.head]), 'head'); _q2.copy(WQ[B.chest]).invert();
    for (const [n, s] of SIDES) { const ha = B['hand' + n], ft = B['foot' + n], q = WQ[ha]; hf.copy(HANDF(s)).applyQuaternion(q); hp.copy(HANDP(s)).applyQuaternion(q); const w = WP[ha]; set(p, 'hand' + n, w.x + hf.x * GRIP[0] + hp.x * GRIP[1], w.y + hf.y * GRIP[0] + hp.y * GRIP[1], w.z + hf.z * GRIP[0] + hp.z * GRIP[1]); set(p, 'handF' + n, hf.x, hf.y, hf.z); set(p, 'handP' + n, hp.x, hp.y, hp.z);
      v0.addVectors(WP[B['arm' + n]], w).multiplyScalar(-.5).add(WP[B['fore' + n]]).applyQuaternion(_q2).normalize(); set(p, 'elbow' + n, v0.x, v0.y, v0.z); set(p, 'curl' + n, .3, .38, .45);
      const a = WP[ft]; set(p, 'foot' + n, a.x, a.y, a.z); _e.setFromQuaternion(WQ[ft], 'YXZ'); set(p, 'footR' + n, _e.x, _e.y); v0.addVectors(WP[B['thigh' + n]], a).multiplyScalar(-.5).add(WP[B['shin' + n]]); v0.z -= .02; v0.normalize(); set(p, 'knee' + n, v0.x, v0.y, v0.z); }
  }
  const fromMan = () => { const { P, Q, names } = man; for (let i = 0; i < names.length; i++) { const b = B[names[i]]; WQ[b].fromArray(Q, i * 4); WP[b].fromArray(P, i * 3); } };
  /** the thrown body: every bone turned as the solid it belongs to, set together from the hips */
  function asDoll(d) {
    group.updateWorldMatrix(true, false); gInv.copy(group.matrixWorld).invert(); bq.setFromRotationMatrix(group.matrixWorld).invert(); WP[B.hips].fromArray(d.p).applyMatrix4(gInv);
    for (const n of man.names) { const i = B[n], q = d.turns[n] || d.turns.chest, u = BONES[i].parent; WQ[i].set(q.x, q.y, q.z, q.w).premultiply(bq); if (u !== 'root') child(i, B[u]); }
  }
  /** a recording on level ground laid on the slope he is on, less and less of it as he comes up */
  function along(ground) {
    const e = .4, x = gPos.x, z = gPos.z, sx = (ground(x + e, z) - ground(x - e, z)) / (2 * e), sz = (ground(x, z + e) - ground(x, z - e)) / (2 * e), k = 1 - ss(.45, .85, WP[B.hips].y); if (Math.abs(sx) + Math.abs(sz) < .004 || Math.abs(sx) + Math.abs(sz) > 1 || k <= 0) return;
    bp.set(-sx * k, 1, -sz * k).normalize(); bq.setFromRotationMatrix(group.matrixWorld).invert(); bp.applyQuaternion(bq); _q2.setFromUnitVectors(_c.set(0, 1, 0), bp); for (const n of man.names) { WQ[B[n]].premultiply(_q2); WP[B[n]].applyQuaternion(_q2); }
  }
  const LIMBS = [['thighL', 'shinL', 'footL', 'toeL'], ['thighR', 'shinR', 'footR', 'toeR'], ['armL', 'foreL', 'handL'], ['armR', 'foreR', 'handR']].map(l => l.map(n => B[n])), THICK = { shin: .055, foot: .06, toe: .03, fore: .045, hand: .035 }, lw = V(), l0 = V(), lx = V();
  /** a limb that would go under the ground while the pose is still changing is held up at its shoulder or hip */
  function above(ground, yaw, dt) {
    const near = 1 - Math.exp(-32 * dt); group.updateWorldMatrix(true, true); for (const l of LIMBS) { const held_ = l.held ??= V(); lx.set(0, 0, 0); l0.setFromMatrixPosition(bones[l[0]].matrixWorld); let most = 0;
      for (let i = 1; i < l.length; i++) { lw.setFromMatrixPosition(bones[l[i]].matrixWorld); const d = ground(lw.x, lw.z) + THICK[BONES[l[i]].name.replace(/[LR]$/, '')] - lw.y; if (d <= 0 || d > 1) continue; const r = Math.hypot(lw.x - l0.x, lw.y - l0.y, lw.z - l0.z), a0 = Math.asin(clamp((lw.y - l0.y) / r, -1, 1)), a = Math.asin(clamp((lw.y + d - l0.y) / r, -1, 1)) - a0; if (a > 0) { most = Math.max(most, a); lx.x -= (lw.z - l0.z) * a; lx.z += (lw.x - l0.x) * a; } }
      const n = lx.length(); lx.multiplyScalar(n > 1e-4 ? Math.min(most, 1.7) * Math.min(1, n / (.06 * most + 1e-6)) / n : 0); held_.lerp(lx, lx.lengthSq() > held_.lengthSq() ? Math.max(near, .55) : near); const turn = held_.length(); if (turn < .002) continue; const p = bones[l[0]]; _q.setFromAxisAngle(lx.copy(held_).divideScalar(turn), turn); _q2.setFromRotationMatrix(p.parent.matrixWorld); bq.copy(_q2).invert().multiply(_q).multiply(_q2); p.quaternion.premultiply(bq); p.updateMatrixWorld(true); }
    for (const [n, s] of SIDES) { const p = bones[B['hand' + n]]; l0.setFromMatrixPosition(p.matrixWorld); _q2.setFromRotationMatrix(p.matrixWorld); lx.copy(HANDF(s)).applyQuaternion(_q2); const y = (ground(l0.x, l0.z) + .015 - l0.y) / .17, held_ = p.userData.held ??= V(); // the fingers do not go into it, the hand bends at the wrist
      const a = clamp(Math.asin(clamp(y, -1, 1)) - Math.asin(clamp(lx.y, -1, 1)), 0, 1.5); lx.y = 0; lx.x -= Math.sin(yaw) * .35; lx.z -= Math.cos(yaw) * .35; const r = lx.length() || 1; lx.set(-lx.z / r * a, 0, lx.x / r * a); held_.lerp(lx, near); const turn = held_.length(); if (turn < .002) continue; _q.setFromAxisAngle(lx.copy(held_).divideScalar(turn), turn); _q2.setFromRotationMatrix(p.parent.matrixWorld); bq.copy(_q2).invert().multiply(_q).multiply(_q2); p.quaternion.premultiply(bq); }
  }
  /** a frame of him on foot, thrown or getting up. false: the pose numbers have to do it */
  function bodily(dt, state, yaw) {
    if (!man) { if (!BODY.ready) return false; man = createBody(n => BONES[B[n]].pos); } const d = state.doll, foot = base === 'idle' || base === 'walk' || base === 'run', up = base === 'getup' && rising; if (!d && !foot && !up) { man.forget(); return false; }
    let k = d ? 'doll' : up ? 'rise' : 'foot'; if (d) { asDoll(d); man.forget(); } else if (up) { man.play(rising.name, Math.min(clipT, rising.T) * 30, rising.m); fromMan(); if (state.ground) along(state.ground); }
    else {
      rising = null; let s = state.pace; if (!s) { s = alone; const v = Math.abs(state.speed || 0); s.vx = mv.x; s.vz = mv.z; s.ax = mv.ax; s.az = mv.az; s.a = yaw; s.w = yawRate; s.go = v > .1; if (s.go) s.ph = (s.ph + dt * cycleAt(v)) % 1; }
      hitStep(dt); const t = state.look || lookTarget; if (t) { lookP.set(t.x ?? t[0], t.y ?? t[1], t.z ?? t[2]).applyMatrix4(gInv.copy(group.matrixWorld).invert()); seen_[0] = lookP.x; seen_[1] = lookP.y; seen_[2] = -lookP.z; }
      opts.start = null; if (!man.seen && seam.has && (seam.k === 'pose' || seam.k === 'rise')) { opts.start = soles; for (const [i, s] of [[0, 'L'], [1, 'R']]) { const t = bones[B['toe' + s]].matrixWorld.elements, e = bones[B['foot' + s]].matrixWorld.elements; soles[i][0] = t[12]; soles[i][1] = t[14]; soles[i][2] = Math.atan2(e[8], e[10]); } }
      opts.air = state.air || 0; opts.stiff = stiff; opts.view = state.view; opts.look = t ? seen_ : null; opts.hit = hit; man.step(dt, s, Math.abs(state.speed || 0), gPos.x, gPos.y, gPos.z, yaw, mv, state.ground, opts); contacts = man.bits; fromMan();
    }
    tell(out); if (d) { const c = d.what === 'reach' || d.what === 'back' || d.what === 'slide' ? .12 : 1, e = 1 - Math.exp(-9 * dt); for (const [i, v] of [.3, .38, .45].entries()) { open_[i] += (v * c - open_[i]) * e; out[F.curlL + i] = out[F.curlR + i] = open_[i]; } } /* hands that go to the ground are open */ out[F.jaw] = d ? .06 : 0; blinkT -= dt; if (blinkT < -.14) blinkT = 1.8 + Math.random() * 3.5; if (blinkT < 0) out[F.blink] = Math.sin(Math.PI * -blinkT / .14); out[F.blink] = sat(out[F.blink]) + .02; if (d || up && clipT < 1.2) mood(out, 1, .001, .001, .003, -1);
    if (foot && (state.lift || bent > .003)) { lifting(out, state, dt); solve(out, bones); k = 'lift'; } else { if (!foot) bent = held = 0; wearBones(out, !d); }
    fin1.set(fin0); fin0.set(out); inertia.adopt(fin0, fin1); join(k, dt); if (up && state.ground) above(state.ground, yaw, dt); uFace.value.set(sat(out[F.jaw] * 5), clamp(out[F.smile], -1.2, 1.2), 0, 0); uBrow.value.set(out[F.brow], out[F.brow + 1], out[F.frown], 0);
    layers.length = 0; state.ride?.park?.(!d && state.mode !== 'ragdoll'); return true;
  }

  /* Whoever told the bones before (the pose numbers on the bicycle, a recording, the engine): the picture goes on from where it was with the speed it had, and what is left over dies away */
  const NBN = BONES.length, seam = { k: '', left: 0, half: .1, fresh: 0, off: new Float64Array(NBN * 3 + 3), vel: new Float64Array(NBN * 3 + 3), a: new Float64Array(NBN * 4), b: new Float64Array(NBN * 4), raw: new Float64Array(NBN * 4), ap: V(), bp: V(), rp: V(), dt: 1 / 60, has: false }, HALVES = { doll: .035, rise: .16, foot: .1, lift: .07, pose: .07 };
  const js = new Float64Array(3), rel = (A, i, B_, j) => { const x = A[i], y = A[i + 1], z = A[i + 2], w = A[i + 3], p = -B_[j], q = -B_[j + 1], r = -B_[j + 2], s = B_[j + 3], W = w * s - x * p - y * q - z * r, k = 1 / (Math.abs(W) < .08 ? (W < 0 ? -.08 : .08) : W); js[0] = (w * p + x * s + y * r - z * q) * k; js[1] = (w * q - x * r + y * s + z * p) * k; js[2] = (w * r + x * q - y * p + z * s) * k; };
  function join(k, dt) {
    const S = seam, hb = bones[B.hips], n3 = NBN * 3; if (S.k !== k || S.left > 0) { // the hips told from the group, the root folded in
      if (bones[0].position.lengthSq() || bones[0].quaternion.w < 1) { hb.position.applyQuaternion(bones[0].quaternion).add(bones[0].position); hb.quaternion.premultiply(bones[0].quaternion); bones[0].position.set(0, 0, 0); bones[0].quaternion.identity(); } }
    if (dt > 0 && S.has && S.k !== k && S.k) {
      group.updateWorldMatrix(true, false); gInv.copy(group.matrixWorld).invert(); bq.setFromRotationMatrix(gInv); // what was shown, told from where the group is now
      for (const [a, p] of [[S.a, S.ap], [S.b, S.bp]]) { const o = B.hips * 4; _q.fromArray(a, o).premultiply(bq).toArray(a, o); p.applyMatrix4(gInv); }
      if (S.ap.distanceToSquared(hb.position) < 4) { S.left = 1; S.half = HALVES[k] ?? .1; if (S.k === 'doll' && k === 'pose') S.half = .13; S.fresh = 2;
        for (let i = 1; i < NBN; i++) { const q = bones[i].quaternion.toArray(S.raw, i * 4), r = i * 3; rel(S.a, i * 4, S.raw, i * 4); S.off[r] = js[0]; S.off[r + 1] = js[1]; S.off[r + 2] = js[2]; rel(S.a, i * 4, S.b, i * 4); for (let c = 0; c < 3; c++) S.vel[r + c] = clamp(js[c] / S.dt, -6, 6); }
        for (const [c, x] of ['x', 'y', 'z'].entries()) { S.off[n3 + c] = S.ap[x] - hb.position[x]; S.vel[n3 + c] = clamp((S.ap[x] - S.bp[x]) / S.dt, -3, 3); } S.rp.copy(hb.position); } else S.left = 0;
    }
    if (S.left > 0 && dt > 0) {
      const y = 1.386 / S.half, e = Math.exp(-y * dt), first = S.fresh === 2; if (S.fresh === 1) { for (let i = 1; i < NBN; i++) { bones[i].quaternion.toArray(S.b, i * 4); rel(S.b, i * 4, S.raw, i * 4); for (let c = 0; c < 3; c++) S.vel[i * 3 + c] -= clamp(js[c] / dt, -6, 6); } for (const [c, x] of ['x', 'y', 'z'].entries()) S.vel[n3 + c] -= clamp((hb.position[x] - S.rp[x]) / dt, -3, 3); }
      if (S.fresh) S.fresh--; let big = 0; for (let i = 3; i < n3 + 3; i++) { const j = S.vel[i] + S.off[i] * y; S.off[i] = e * (S.off[i] + j * dt); S.vel[i] = e * (S.vel[i] - j * y * dt); big = Math.max(big, Math.abs(S.off[i])); } if (big < 4e-4 && !first) S.left = 0;
      for (let i = 1; i < NBN; i++) { const r = i * 3, a = S.off[r], b = S.off[r + 1], c = S.off[r + 2], l = 1 / Math.sqrt(1 + a * a + b * b + c * c); bones[i].quaternion.premultiply(_q.set(a * l, b * l, c * l, l)); } hb.position.x += S.off[n3]; hb.position.y += S.off[n3 + 1]; hb.position.z += S.off[n3 + 2];
    }
    S.k = k; if (dt <= 0) return; { const t = S.b; S.b = S.a; S.a = t; S.bp.copy(S.ap); } for (let i = 1; i < NBN; i++) bones[i].quaternion.toArray(S.a, i * 4); S.ap.copy(hb.position); _q2.copy(hb.quaternion); if (bones[0].position.lengthSq() || bones[0].quaternion.w < 1) { S.ap.applyQuaternion(bones[0].quaternion).add(bones[0].position); _q2.premultiply(bones[0].quaternion); }
    bq.setFromRotationMatrix(group.matrixWorld); _q2.premultiply(bq).toArray(S.a, B.hips * 4); S.ap.applyMatrix4(group.matrixWorld); S.dt = dt; S.has = true;
  }

  /* ---------- how he gets up: the recording that begins most like he lies ---------- */
  const RISES = ['upBelly', 'upBelly2', 'upBack'], heading = (a, b) => Math.atan2(-(a.x - b.x), -(a.z - b.z)), rise_ = { name: '', m: 1, goal: null, phi: 0, best: 0 }, iq = new THREE.Quaternion(), rollOf = q => { up.set(0, 1, 0).applyQuaternion(iq.copy(q).invert()); return Math.atan2(up.x, up.z); };
  /** the first frame of a recording into WQ and WP (they are told anew with every frame) */
  const opening = (name, m) => { man.play(name, 0, m); man.forget(); fromMan(); };
  /** d: the body of physics.js that lies there; free(x, z): can he stand there. Told again and again while he gathers himself; choose: which recording it will be */
  function gather(d, free, choose) {
    if (!man || !d.turns) return false; const T = d.turns, tq = n => _q.set(T[n].x, T[n].y, T[n].z, T[n].w);
    if (choose) { rise_.best = 1e9; for (const name of RISES) for (const m of [1, -1]) { opening(name, m); let c = 0; for (const [b, w] of [['hips', 1], ['chest', 1.4]]) { const a = up.set(0, 1, 0).applyQuaternion(iq.copy(WQ[B[b]]).invert()), e = right.set(0, 1, 0).applyQuaternion(iq.copy(tq(b)).invert()); c += w * a.angleTo(e); }
        for (const n in PARTS) { const p = PARTS[n]; if (!p.on) continue; const u = PARTS[p.on].bone; iq.copy(WQ[B[u]]).invert().multiply(WQ[B[p.bone]]); _q2.set(T[u].x, T[u].y, T[u].z, T[u].w).invert().multiply(tq(p.bone)); c += .16 * iq.angleTo(_q2); }
        const w = spot(d); if (!free(w.x, w.z)) c += 3; if (c < rise_.best) { rise_.best = c; rise_.name = name; rise_.m = m; } }
      opening(rise_.name, rise_.m); rise_.goal = {}; for (const n in PARTS) { const p = PARTS[n]; if (!p.on) continue; const g = iq.copy(WQ[B[PARTS[p.on].bone]]).invert().multiply(WQ[B[p.bone]]); rise_.goal[n] = { x: g.x, y: g.y, z: g.z, w: g.w }; } rise_.goal = jointed(rise_.goal); rise_.phi = rollOf(WQ[B.chest]); }
    const e = wrapA(rollOf(tq('chest')) - rise_.phi); d.gather(rise_.goal, Math.abs(e) < .12 ? 0 : clamp(e * 3.4, -3.6, 3.6)); return Math.max(Math.abs(e), d.doll.miss());
  }
  /** where the recording in WP has to stand so that it begins where he lies: {x, z, a} */
  function spot(d) { const n = d.points.neck, p = d.points.pelvis, a = wrapA(heading({ x: n[0], z: n[2] }, { x: p[0], z: p[2] }) - heading(WP[B.neck], WP[B.hips])), h = WP[B.hips], c = Math.cos(a), s = Math.sin(a); return { x: p[0] - h.x * c - h.z * s, z: p[2] + h.x * s - h.z * c, a }; }
  /** he gets up now → {x, z, a: where he will stand, T: seconds}; the next play('getup') shows it */
  function rise(d) { if (!man || !rise_.goal) return null; opening(rise_.name, rise_.m); const w = spot(d); rising = { name: rise_.name, m: rise_.m, T: BODY.by[rise_.name].T }; rise_.goal = null; return { ...w, T: rising.T }; }
  /** how the bones of PARTS are turned now, world space, into out */
  function turns(out_ = {}) { group.updateWorldMatrix(true, true); for (const n in PARTS) { const b = PARTS[n].bone, q = out_[b] ??= { x: 0, y: 0, z: 0, w: 1 }; _q.setFromRotationMatrix(bones[B[b]].matrixWorld); q.x = _q.x; q.y = _q.y; q.z = _q.z; q.w = _q.w; } return out_; }
  /** the recorded poses of falling men, for the muscles of doll.js: {name: {solid: turn against the one it hangs on}} */
  function fallPoses() { if (!BODY.ready) return null; man ??= createBody(n => BONES[B[n]].pos); const c = BODY.by.fall, o = {}; c.poses.forEach((name, i) => { man.play('fall', i, 1); man.forget(); fromMan(); const p = o[name] = {}; for (const n in PARTS) { const q = PARTS[n]; if (!q.on) continue; const g = iq.copy(WQ[B[PARTS[q.on].bone]]).invert().multiply(WQ[B[q.bone]]); p[n] = { x: g.x, y: g.y, z: g.z, w: g.w }; } o[name] = jointed(p); }); return o; }

  /* ---------- per frame ---------- */
  function update(dt, state = {}) {
    dt = Math.min(dt || 0, .1); T += dt; dtNow = dt;
    const { mode = 'foot', speed = 0 } = state, v = Math.abs(speed);
    speedS += clamp((v - speedS) * (1 - Math.exp(-10 * dt)), -11 * dt, 11 * dt);   // a body cannot change pace in one frame
    stopK += ((v < .55 ? 1 : 0) - stopK) * (1 - Math.exp(-(v < .55 ? 6 : 7) * dt));
    if (forced && !forced.loop && clipT >= forced.dur && forced.name === base) { const f = forced; if (f.name !== 'fall') { forced = null; base = ''; } if (!f.done) { f.done = true; f.onDone?.(); } }
    if (forced?.name === 'fall' && base === 'fall' && mode !== 'ragdoll' && clipT > forced.dur) { forced = null; base = ''; }
    let want = forced?.name || (mode === 'ride' ? 'ride' : mode === 'ragdoll' ? 'fall' : speedS > 2.6 ? 'run' : speedS > .12 ? 'walk' : 'idle');
    let broke = 0;
    if (want !== base) {
      const onFoot = n => n === 'walk' || n === 'run' || n === 'idle';
      if (want === 'idle' && !CLIPS.ready) { variant = 0; variantT = 5 + Math.random() * 5; idleW[0] = idleW[1] = 0; }
      if (base === '' && forced && forced.name === want) clipT = 0; else if (!forced) clipT = 0;
      // walking, running and standing are one continuous thing
      if (!(onFoot(base) && onFoot(want) && mm.ready)) broke = forced?.half || (want === 'fall' ? .05 : want === 'mount' || base === 'mount' || base === 'dismount' ? .07 : .1);
      base = want;
    }
    clipT += dt;
    if (broke) { carry(); if (base === 'mount' || base === 'dismount') { onSide = forced?.side < 0 ? -1 : 1; own_ = !!forced?.side; if (base === 'mount') { if (own_ && relP.lengthSq() < 2) { stood_.set(fin0); retell(stood_, relP, relQ); retell(fin1, relP, relQ); inertia.adopt(stood_, fin1); } else besideIt(stood_); } } }
    const groupYaw = track(dt); lastM.copy(group.matrixWorld);
    if (CLIPS.ready && !mm.ready) mm.build();
    feel(dt, state, base === 'ride'); if (bodily(dt, state, groupYaw)) return;
    const loco = mm.ready && (base === 'walk' || base === 'run' || base === 'idle'), clip = forced?.clip && forced.name === base ? forced : null;
    if (loco) locomote(cur, dt, state, groupYaw);
    else if (clip) { neutral(cur); contacts = clipAt(clip, clipT, cur); }
    else if (base === 'walk' || base === 'run') moving(cur, dt, speed);
    else if (base === 'ride') { ridingPose(cur, state); rideRoot(cur, state.ride); }
    else if (base === 'vault') vaulting(cur, sat(clipT / ONE_SHOT.vault), forced ? forced.h : .9);
    else if (base === 'mount' || base === 'dismount') { const u = sat(clipT / ONE_SHOT[base]); rideRoot(cur, state.ride);
      if (base === 'dismount') { if (own_) { neutral(stood_); offQ2.copy(rideQ).invert(); offP2.copy(rideP).multiplyScalar(-1).applyQuaternion(offQ2); retell(stood_, offP2, offQ2); } else besideIt(stood_); }
      mounting(cur, state, ON * (base === 'mount' ? u : 1 - u), stood_); rideRoot(cur, state.ride); if (base === 'dismount') { if (!own_) stepOff(cur, u); unroot(cur); } }
    else if (base === 'fall') {
      const u = clipT / .85; lying(cur, T);
      if (u < 1) { // thrown: arms and legs fly, then he lands on his back
        const air = Math.sin(Math.PI * sat(u)), k = ss(0, 1, u);
        neutral(tmp); mix(tmp, cur, k); cur.set(tmp);
        cur[F.hips + 1] += air * .25; cur[F.handL + 1] += air * .9; cur[F.handR + 1] += air * .8; cur[F.handL] -= air * .15; cur[F.footL + 1] += air * .55; cur[F.footR + 1] += air * .3; cur[F.jaw] += air * .2;
      }
    } else if (base === 'getup' && front) {
      // push up, get a knee under him, stand and turn round: the group faces the way his feet lay
      const t = clipT;
      if (CLIPS.by.lieUp1) { // captured: hands under the shoulders, pushes himself off, draws the feet in
        const z = -.33 * (1 - ss(.7, 1.35, t)); neutral(cur); sample('lieUp1', 2.25 + 1.95 * sat(t / 1.4), cur);
        for (const n of ['hips', 'footL', 'footR', 'handL', 'handR']) cur[F[n] + 2] += z;
        crouch(tmp); mix(cur, tmp, ss(1.35, 1.75, t));
      } else { prone(cur, 0); prone(tmp, 1); mix(cur, tmp, ss(.3, .85, t)); crouch(tmp); mix(cur, tmp, ss(.95, 1.55, t)); }
      idle(tmp, T); mix(cur, tmp, ss(1.7, 2.35, t));
      const turn = Math.PI * (1 - ss(1.2, 2.25, t));
      set(cur, 'rootQ', 0, Math.sin(turn / 2), 0, Math.cos(turn / 2));
      // the body turns above the feet: each foot keeps its place in the world until it is its turn to step
      for (const [n, a, b] of [['footL', 1.28, 1.72], ['footR', 1.74, 2.2]]) {
        const o = F[n], u = ss(a, b, t), s0 = n === 'footL' ? -1 : 1;
        const x0 = -cur[o], z0 = -cur[o + 2], x = lerp(t < a ? x0 : -s0 * .15, s0 * .125, u), z = lerp(t < a ? z0 : -.2, .012, u);
        // (x, z) is in the group; back into the turned root
        const c = Math.cos(turn), sn = Math.sin(turn), k = ss(1.0, 1.25, t);
        cur[o] = lerp(cur[o], x * c - z * sn, k); cur[o + 2] = lerp(cur[o + 2], x * sn + z * c, k);
        cur[o + 1] += .09 * Math.sin(Math.PI * u); cur[F[n === 'footL' ? 'footRL' : 'footRR'] + 1] -= turn * (1 - u) * k;
      }
    } else if (base === 'getup' && CLIPS.ready) {
      // captured: flat on his back, sits, gets his feet under him, stands
      const t = clipT, c = CLIPS.by.getupBack, shift = .13 * (1 - ss(.5, 1.6, t));
      neutral(cur); sample('getupBack', clamp((t - .15) / 2.1, 0, 1) * c.dur, cur);
      cur[F.hips + 2] += shift; cur[F.footL + 2] += shift; cur[F.footR + 2] += shift; cur[F.handL + 2] += shift; cur[F.handR + 2] += shift;
      mood(cur, 1 - ss(1.4, 2.2, t), .002, .002, -.0035, -1);
      idle(tmp, T); mix(cur, tmp, ss(1.95, 2.45, t));
    } else if (base === 'getup') {
      const t = clipT; lying(cur, T);
      sitting(tmp); mix(cur, tmp, ss(.1, .7, t));
      crouch(tmp); mix(cur, tmp, ss(1.1, 1.65, t));
      idle(tmp, T); mix(cur, tmp, ss(1.8, 2.4, t));
    } else if (base === 'idle') standing_(cur, dt);
    else idle(cur, T);
    out.set(cur);
    if (base === 'fall' || base === 'getup') { trunk(out); packOn(out); out[F.hips + 1] += Math.max(0, packDepth(() => 0)); }
    if (loco || clip || base === 'walk' || base === 'run' || base === 'vault' || (base === 'getup' && !(front && clipT < .9))) onFloor(out);
    if (own && (loco || base === 'walk' || base === 'run')) for (const [n, s] of SIDES) { // a hand that swings past the hip passes beside it
      const o = F['hand' + n], x = s * (out[o] - out[F.hips]), least = .262 * ss(1.08, .98, out[o + 1]) * ss(.26, .1, Math.abs(out[o + 2] - out[F.hips + 2])); if (x < least) out[o] += s * (least - x); }
    if (upperClip) {                                            // a captured move above the hips only, the legs go on
      const u = upperClip; u.t += dt; if (!u.loop && u.t > u.dur - .12) u.out = true; u.k = clamp(u.k + (u.out ? -dt / .16 : dt / .09), 0, 1);
      if (u.out && u.k <= 0) { upperClip = null; u.onDone?.(); } else if (base !== 'fall' && base !== 'getup') { neutral(q2); clipAt(u, u.t, q2); overUpper(out, q2, ss(0, 1, u.k)); }
    }
    if (broke) inertia.break_(broke);
    inertia.apply(out, dt);
    state.ride?.park?.(!(base === 'ride' || base === 'mount' || (base === 'dismount' && clipT < .7) || mode === 'ride' || mode === 'ragdoll'));

    // hand actions
    standW += ((base === 'idle' ? 1 : 0) - standW) * (1 - Math.exp(-7 * dt));
    const standing = standW;
    for (let i = 0; i < layers.length; i++) {
      const l = layers[i]; l.t += dt;
      const time = l.loop ? l.t % l.dur : l.t;
      if (!l.loop && l.t >= l.dur) l.out = true;
      l.w = clamp(l.w + (l.out ? -dt / .3 : dt / .3), 0, 1);
      if (l.w <= 0 && l.out) { layers.splice(i--, 1); const f = l.onDone; l.onDone = null; f?.(); continue; }
      const blocked = base === 'fall' || base === 'getup';
      if (blocked) continue;
      act.set(out); ACT[l.name](act, Math.min(time, l.dur), l, state, standing);
      const w = ss(0, 1, l.w); mix(out, act, w);
    }
    const riding = base === 'ride';
    if (riding || base === 'idle' || base === 'walk' || base === 'run') react(out, dt, state, riding);
    plant(out, dt, loco || state.air > .02 && base !== 'ride' && base !== 'mount' ? stands(state) ? 'stand' : 'gait' : base === 'walk' || base === 'run' || clip ? 'gait' : base === 'idle' ? 'stand' : '', state, groupYaw);
    if (loco || base === 'walk' || base === 'run' || base === 'idle') lifting(out, state, dt); else bent = held = 0;
    // blinking
    blinkT -= dt; if (blinkT < -.14) blinkT = 1.8 + Math.random() * 3.5;
    if (blinkT < 0) out[F.blink] = Math.max(out[F.blink], Math.sin(Math.PI * -blinkT / .14));
    out[F.blink] = sat(out[F.blink]) + .02;
    if (riding && fit.low || riding_trick()) reachFor(out);
    fin1.set(fin0); fin0.set(out); solve(out, bones); join('pose', dt);
    uFace.value.set(sat(out[F.jaw] * 5), clamp(out[F.smile], -1.2, 1.2), 0, 0); uBrow.value.set(out[F.brow], out[F.brow + 1], out[F.frown], 0);

  }
  /* ---------- joints ---------- */
  // the fixed list: world-space points, metres 
  const JOINTS = { head: 'head', neck: 'neck', pelvis: 'hips', shoulderL: 'armL', shoulderR: 'armR', elbowL: 'foreL', elbowR: 'foreR', handL: 'handL', handR: 'handR', hipL: 'thighL', hipR: 'thighR', kneeL: 'shinL', kneeR: 'shinR', footL: 'footL', footR: 'footR' };
  const up = V(), right = V();
  /** the present pose of the listed joints, world space, as Vector3s in `out` (reused when passed back) */
  function joints(out = {}) {
    group.updateWorldMatrix(true, true);
    for (const n in JOINTS) (out[n] ??= V()).setFromMatrixPosition(bones[B[JOINTS[n]]].matrixWorld);
    return out;
  }
  /** world position of the thing held in a hand */
  function hand(side = 'R', target = V()) {
    const s = side === 'L' || side === -1 || side === 'left' ? -1 : 1, b = bones[B['hand' + (s < 0 ? 'L' : 'R')]];
    b.updateWorldMatrix(true, false);
    return target.copy(handPt(s, GRIP[0], GRIP[1], 0).sub(WR(s))).applyMatrix4(b.matrixWorld);
  }
  update(0, {});
  return {
    group, update, play, stop, hand, bones, mesh, set: setLook, wear,
    get look() { return { ...dress }; },
    get base() { return base; }, /** the small thing he does just now, or '' (tests) */get small() { return A.what; }, playing: name => layers.some(l => l.name === name && !l.out) || base === name,
    stats: { tris: geo.index.count / 3, verts: geo.attributes.position.count, ms: Math.round(performance.now() - t0), times },
    joints, turns, gather, rise, fallPoses, lookAt, impulse,
    /** seconds until the foot in the air comes down: foot.js stops him over it */
    get footfall() { return mm.ready ? mm.landing() : .2; },
    get contacts() { return contacts; }, get matching() { return mm.ready ? mm.info() : null; }, feet, inertia, get drops() { return [groundDrop, reachDrop, leanZ]; },
    /** the captured clips for play(): name → {dur, hit = moment of the blow}, seconds */
    get clips() { const o = {}; for (const n in CLIPS.by) if (!n.startsWith('mm:')) o[n] = { dur: +CLIPS.by[n].dur.toFixed(2), hit: CLIPS.by[n].hit || 0 }; return o; },
    /** checks of the last solved clip pose. Knees: bend and its direction against the hips (> 0 is anatomical).
     *  Elbows: bend and the margin left in the humerus rotation that the bend needs (> 0 is anatomical). */
    bends() {
      const out = {}, mid = V(), dir = V(), f = V(), up = V(), fore = V(), q = new THREE.Quaternion(), inv = new THREE.Quaternion();
      for (const [name, a, b, c, ref, want] of [['kneeL', 'thighL', 'shinL', 'footL', 'hips', [0, 0, -1]], ['kneeR', 'thighR', 'shinR', 'footR', 'hips', [0, 0, -1]]]) {
        const A = WP[B[a]], J = WP[B[b]], C = WP[B[c]]; dir.copy(C).sub(A).normalize(); mid.copy(J).sub(A); mid.addScaledVector(dir, -mid.dot(dir));
        f.set(...want).applyQuaternion(WQ[B[ref]]);
        const down = _a.set(0, -1, 0).applyQuaternion(WQ[B[ref]]); f.applyQuaternion(_q.setFromUnitVectors(down, dir)); f.addScaledVector(dir, -f.dot(dir)).normalize();
        const bend = Math.acos(clamp(_a.copy(J).sub(A).normalize().dot(_b.copy(C).sub(J).normalize()), -1, 1));
        out[name] = [Math.round(bend * 57.3), mid.lengthSq() < 1e-6 ? 0 : +mid.normalize().dot(f).toFixed(2)];
      }
      // An elbow is a hinge: the direction the forearm folds to says how the upper arm is turned about itself, and the
      // shoulder gives about 100° inwards and 110° outwards. Zero: arm forward and out, forearm folding across the chest.
      // The reference is swung from there, so it is defined for an arm raised overhead too (only back and across is not).
      for (const [name, s] of [['elbowL', -1], ['elbowR', 1]]) {
        const n = s < 0 ? 'L' : 'R', A = WP[B['arm' + n]], J = WP[B['fore' + n]], C = WP[B['hand' + n]];
        inv.copy(WQ[B.chest]).invert(); up.copy(J).sub(A).normalize().applyQuaternion(inv); fore.copy(C).sub(J).normalize().applyQuaternion(inv);
        const bend = Math.acos(clamp(up.dot(fore), -1, 1)), d0 = V(s * .7071, 0, -.7071), n0 = V(-s * .7071, 0, -.7071), y = V(0, 1, 0);
        q.setFromUnitVectors(d0, up); n0.applyQuaternion(q); y.applyQuaternion(q);
        fore.addScaledVector(up, -fore.dot(up)).normalize();
        const turn = Math.atan2(fore.dot(y), fore.dot(n0)) * 57.3;                 // + outwards
        out[name] = [Math.round(bend * 57.3), bend < .2 ? 1 : +(Math.min(turn + 100, 110 - turn, 150 - bend * 57.3) / 100).toFixed(2), Math.round(turn)];
      }
      return out;
    },
  };
}
