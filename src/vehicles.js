import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'; import { wants, sleeve } from './props.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sstep = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- common helpers ---------- */
function paintGeo(g, color) {           // flat vertex colour, keeps position/normal/color only
  g = g.index ? g : mergeVertices(g);
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', g.attributes.position); o.setAttribute('normal', g.attributes.normal);
  o.setAttribute('color', new THREE.BufferAttribute(a, 3)); o.setIndex(g.index);
  return o;
}
const strip = g => { for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g; };
function mirrorX(g) {
  const m = g.clone(), p = m.attributes.position, n = m.attributes.normal, ix = m.index.array;
  for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); if (n) n.setX(i, -n.getX(i)); }
  for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  return m;
}
const both = g => mergeGeometries([g, mirrorX(g)]);
function between(a, b, r1, r2 = r1, seg = 14, caps = false) {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r1, d.length(), seg, 1, !caps);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()));
  return g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());
}
const tube = (pts, r, seg = 40, rs = 10, closed = false) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), seg, r, rs, closed);
const lathe = (pts, seg = 24) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
const at = (g, x, y, z) => g.translate(x, y, z);
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- surface nets over an SDF ---------- */
function surfaceNets(f, min, max, h) {
  const nx = Math.ceil((max.x - min.x) / h) + 1, ny = Math.ceil((max.y - min.y) / h) + 1, nz = Math.ceil((max.z - min.z) / h) + 1;
  const val = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[id(i, j, k)] = f(min.x + i * h, min.y + j * h, min.z + k * h);
  const vid = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  const E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = []; let s = 0;
    for (let q = 0; q < 8; q++) { const v = val[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; c.push(v); if (v < 0) s++; }
    if (!s || s === 8) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) {
      const t = c[a] / (c[a] - c[b]);
      x += (a & 1) + t * ((b & 1) - (a & 1)); y += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); n++;
    }
    vid[id(i, j, k)] = P.length / 3; P.push(min.x + (i + x / n) * h, min.y + (j + y / n) * h, min.z + (k + z / n) * h);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = val[id(i, j, k)] < 0;
    if (v !== val[id(i + 1, j, k)] < 0) quad(vid[id(i, j - 1, k - 1)], vid[id(i, j, k - 1)], vid[id(i, j, k)], vid[id(i, j - 1, k)], !v);
    if (v !== val[id(i, j + 1, k)] < 0) quad(vid[id(i - 1, j, k - 1)], vid[id(i - 1, j, k)], vid[id(i, j, k)], vid[id(i, j, k - 1)], !v);
    if (v !== val[id(i, j, k + 1)] < 0) quad(vid[id(i - 1, j - 1, k)], vid[id(i, j - 1, k)], vid[id(i, j, k)], vid[id(i - 1, j, k)], !v);
  }
  const g = new THREE.BufferGeometry(), N = new Float32Array(P.length), e = h * .6;
  for (let i = 0; i < P.length; i += 3) {
    const [x, y, z] = [P[i], P[i + 1], P[i + 2]];
    const n = V(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize();
    n.toArray(N, i);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I);
  return g;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function cone(px, py, pz, s) {        // capsule with two radii: s=[ax,ay,az,ra,bx,by,bz,rb]
  const dx = s[4] - s[0], dy = s[5] - s[1], dz = s[6] - s[2], qx = px - s[0], qy = py - s[1], qz = pz - s[2];
  const t = clamp((qx * dx + qy * dy + qz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
  return Math.hypot(qx - dx * t, qy - dy * t, qz - dz * t) - (s[3] + (s[7] - s[3]) * t);
}

/* Right hand. Local frame: grip axis = x, y up, z back towards the rider. Index finger rests on the brake lever. */
function handGeometry() {
  const wrist = [.004, .012, .105];
  const F = [
    { x: -.032, m: [.034, -.012], p: [.020, -.054], d: [.004, -.079], t: [-.012, -.090], r: .0100 },
    { x: -.0105, m: [.037, -.014], p: [.009, -.047], d: [-.025, -.037], t: [-.034, -.012], r: .0104 },
    { x: .0108, m: [.035, -.012], p: [.007, -.045], d: [-.026, -.035], t: [-.034, -.010], r: .0100 },
    { x: .0310, m: [.030, -.007], p: [.004, -.038], d: [-.024, -.029], t: [-.031, -.008], r: .0088 } ];
  const palm = [], fing = [];
  for (const f of F) {
    palm.push([wrist[0] + f.x * .62, wrist[1], wrist[2], .017, f.x, f.m[0] - .005, f.m[1] + .008, .0135]);
    fing.push([[f.x, f.m[0], f.m[1], f.r * 1.12, f.x * 1.03, f.p[0], f.p[1], f.r], [f.x * 1.03, f.p[0], f.p[1], f.r, f.x * 1.03, f.d[0], f.d[1], f.r * .93], [f.x * 1.03, f.d[0], f.d[1], f.r * .93, f.x, f.t[0], f.t[1], f.r * .85]]);
  }
  palm.push([-.02, .004, .075, .018, -.030, .010, .030, .016]);
  const thumb = [[-.022, .004, .070, .0165, -.046, .004, .036, .0135], [-.046, .004, .036, .0128, -.055, -.012, .006, .0112], [-.055, -.012, .006, .0112, -.047, -.030, -.014, .0098]];
  const sdf = (x, y, z) => {
    let p = 1e3; for (const s of palm) p = smin(p, cone(x, y, z, s), .016);
    let d = p;
    let fs = 1e3;
    for (const f of fing) { let q = 1e3; for (const s of f) q = smin(q, cone(x, y, z, s), .005); fs = smin(fs, q, .0022); }
    d = smin(d, fs, .009);
    let t = 1e3; for (const s of thumb) t = smin(t, cone(x, y, z, s), .007);
    d = smin(d, t, .010);
    d += .00045 * Math.sin(z * 520 + x * 90) * sstep(.045, .085, z);   // folds at the wrist
    return Math.max(d, z - .118);
  };
  const g = surfaceNets(sdf, V(-.080, -.052, -.108), V(.056, .062, .124), .0029);
  const P = g.attributes.position, N = g.attributes.normal, C = new Float32Array(P.count * 3), U = new Float32Array(P.count * 2);
  const base = new THREE.Color('#33363a'), pad = new THREE.Color('#8a5a35'), seam = new THREE.Color('#17181a'), skin = new THREE.Color(), red = new THREE.Color('#b0644c'), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), ny = N.getY(i);
    // fingerless cycling glove: knit back, leather palm, bare fingers
    const cut = .004 * Math.cos(x * 300), finger = Math.max(1 - sstep(-.0245 + cut * .3, -.0232 + cut * .3, z), (1 - sstep(-.0035, -.002, y)) * (1 - sstep(.020, .0215, z))), bare = finger;
    c.copy(base).lerp(pad, 1 - sstep(-.30, -.12, ny));
    const line = Math.min(Math.abs(z + .0205), Math.abs(z - .040) + (Math.abs(x) > .03 ? 1 : 0));
    if (y > 0) c.lerp(seam, (1 - sstep(.0010, .0026, line)) * .85);
    if (bare > 0) { skin.set('#b5805f').lerp(red, .55 * Math.exp(-(((z + .046) / .010) ** 2)) * sstep(.1, .6, ny)); c.lerp(skin, bare); }
    let groove = 1e3; for (const gx of [-.0213, 0, .0209]) groove = Math.min(groove, Math.abs(x - gx));
    if (z < -.012) c.multiplyScalar(lerp(.5, 1, sstep(.0004, .0042, groove)));
    if (z > .098) c.copy(seam);
    c.toArray(C, i * 3); const uk = bare > .5 ? 0 : 26; U[i * 2] = x * uk; U[i * 2 + 1] = (z - y) * uk;
  }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  return g;
}
const fold = p => 1 - 2 * Math.pow(Math.abs(Math.sin(p / 2)), .7);
function sleeveGeometry(len = .46) {   // along +z from the cuff at z=0
  const seg = 48, rows = 120, P = [], U = [], I = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
    const t = j / rows, a = i / seg * Math.PI * 2, z = t * len;
    let r = lerp(.0395, .058, sstep(0, .9, t));
    if (z < .034) r = .0365 + .0022 * sstep(0, .006, z) + .0007 * Math.cos(a * 34);     // ribbed cuff
    else {
      const k = sstep(.034, .055, z); r = lerp(.0375, r + .005, k);
      r += k * (.0021 * fold(z * 150 + 2.6 * Math.sin(a + .6) + .9 * Math.sin(a * 2 + z * 9)) * lerp(1, .45, t) + .0016 * fold(z * 83 - 3.1 * Math.cos(a + 1.1) + 1.2 * Math.sin(a * 3)) + .0009 * Math.sin(a * 2 + z * 30));
    }
    P.push(Math.cos(a) * r, Math.sin(a) * r * .94, z); U.push(i / seg * 9, z * 26);
    if (j < rows && i < seg) { const q = j * (seg + 1) + i; I.push(q, q + 1, q + seg + 2, q, q + seg + 2, q + seg + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const n = g.attributes.normal; for (let j = 0; j <= rows; j++) { const a = j * (seg + 1), b = a + seg, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  return g;
}

export function createBike() {
  seed = 7;
  const group = new THREE.Group(); group.name = 'bike';
  const weave = canvasTex(128, 128, (c, w) => { for (let y = 0; y < w; y += 4) for (let x = 0; x < w; x += 4) { const v = ((x + y) / 4 & 1 ? 150 : 95) + rnd() * 40; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x, y, 4, 4); } }, false);
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  const M = {
    chrome: new THREE.MeshStandardMaterial({ color: '#d4d6d8', metalness: 1, roughness: .2 }),
    alloy: new THREE.MeshStandardMaterial({ color: '#9b9da0', metalness: 1, roughness: .42 }),
    frame: new THREE.MeshPhysicalMaterial({ color: '#0d4a45', metalness: .25, roughness: .4, clearcoat: 1, clearcoatRoughness: .12 }),
    black: new THREE.MeshStandardMaterial({ color: '#17181a', roughness: .62 }),
    rubber: new THREE.MeshStandardMaterial({ color: '#1d1c1b', roughness: .88 }),
    leather: new THREE.MeshStandardMaterial({ color: '#38200f', roughness: .62 }),
    glove: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, bumpMap: weave, bumpScale: .5 }),
    sleeve: new THREE.MeshStandardMaterial({ color: '#2f3b4c', roughness: .92, bumpMap: weave, bumpScale: .6 }),
  };
  const add = (parent, mat, geos) => { const m = new THREE.Mesh(mergeGeometries(geos.map(g => strip(g.index ? g : mergeVertices(g)))), M[mat]); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  /* Steering pivot: at the stem, axis leans like a head tube. Everything below is in pivot space with y along the axis. */
  const STEM = V(0, -.455, -.74), HUB = V(0, -1.240, -1.70), tilt = .52;
  const axis = new THREE.Group(); axis.position.copy(STEM); axis.rotation.x = tilt; group.add(axis);
  const steerG = new THREE.Group(); axis.add(steerG);
  const inner = new THREE.Group(); inner.rotation.x = -tilt; steerG.add(inner);
  steerG.position.copy(V(0, 0, .058).applyAxisAngle(V(1, 0, 0), -tilt)); inner.position.copy(steerG.position).negate();    // turn about the steerer tube, not the bar clamp
     // back to upright axes, origin at the stem
  const rel = v => v.clone().sub(STEM);

  /* bar */
  const barR = .0125, side = s => [V(.032 * s, .034, 0), V(.10 * s, .042, -.010), V(.165 * s, .066, -.012), V(.225 * s, .074, .012), V(.29 * s, .072, .038), V(.415 * s, .066, .088)];
  const barPts = [...side(-1).reverse(), V(0, .034, 0), ...side(1)];
  add(inner, 'chrome', [tube(barPts, barR, 120, 16), at(new THREE.CylinderGeometry(.0165, .0165, .062, 20).rotateZ(Math.PI / 2), 0, .034, 0)]);

  /* stem, headset, head tube, fork */
  const hub = rel(HUB), up = V(0, Math.cos(tilt), Math.sin(tilt)), dn = up.clone().negate();
  const along = d => dn.clone().multiplyScalar(d);
  add(inner, 'alloy', [
    between(V(0, .033, .004), V(0, .004, .056), .019, .0205, 20),
    lathe([[.0001, .020], [.022, .022], [.0262, .017], [.0262, -.05], [.0255, -.055], [.024, -.075], [.0205, -.08]], 28).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), up)).translate(0, 0, .058),
    at(new THREE.CylinderGeometry(.0045, .0045, .05, 10).rotateX(1.2), .012, .046, .016), at(new THREE.CylinderGeometry(.0045, .0045, .05, 10).rotateX(1.2), -.012, .046, .016),
  ]);
  const off = V(0, 0, .058), crown = hub.clone().add(V(0, .385, .17));
  const headTube = new THREE.Group(); axis.add(headTube); const htInner = new THREE.Group(); htInner.rotation.x = -tilt; headTube.add(htInner);
  add(htInner, 'frame', [between(along(.085).add(off), along(.27).add(off), .0255, .0255, 24, true),
    between(along(.12).add(off), V(0, -.33, .78), .019, .019, 20), between(along(.24).add(off), V(0, -.88, .60), .023, .023, 20)]);
  add(htInner, 'chrome', [between(along(.079).add(off), along(.088).add(off), .0275, .0275, 24, true), between(along(.268).add(off), along(.278).add(off), .0275, .0275, 24, true)]);
  const blade = s => tube([crown.clone().add(V(.012 * s, 0, 0)), crown.clone().add(V(.046 * s, -.012, 0)), crown.clone().add(V(.054 * s, -.08, -.03)), V(.054 * s, hub.y + .14, hub.z + .10), V(.052 * s, hub.y, hub.z)], .0125, 40, 12);
  add(inner, 'frame', [between(along(.276).add(off), crown, .021, .021, 20), blade(1), blade(-1)]);

  /* wheel (spins about x) */
  const wheel = new THREE.Group(); wheel.position.copy(hub); inner.add(wheel);
  const R = .36, tyreR = .024;
  const rot = (g) => g.rotateY(Math.PI / 2);
  add(wheel, 'rubber', [rot(new THREE.TorusGeometry(R - tyreR, tyreR, 14, 96)), (() => {
    const kn = []; for (let i = 0; i < 88; i++) { const a = i / 88 * Math.PI * 2; for (const s of i & 1 ? [-1, 1] : [0]) kn.push(box(.008, .0035, .015).translate(s * .011, R + (s ? -.0025 : .0005), 0).rotateX(a)); } return mergeGeometries(kn); })()]);
  add(wheel, 'alloy', [lathe([[R - .040, -.011], [R - .029, -.0125], [R - .031, 0], [R - .029, .0125], [R - .040, .011], [R - .043, 0], [R - .040, -.011]], 72).rotateZ(Math.PI / 2),
    lathe([[.008, -.05], [.009, -.034], [.026, -.033], [.026, -.029], [.013, -.026], [.013, .026], [.026, .029], [.026, .033], [.009, .034], [.008, .05]], 20).rotateZ(Math.PI / 2)]);
  const sp = []; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, s = i & 1 ? 1 : -1, b = a + (i & 2 ? 1 : -1) * 1.15; sp.push(between(V(s * .031, Math.cos(b) * .024, Math.sin(b) * .024), V(0, Math.cos(a) * (R - .041), Math.sin(a) * (R - .041)), .0011, .0011, 5)); }
  sp.push(between(V(.004, 0, 0).add(V(0, R - .04, 0)), V(.004, R - .085, 0), .0028, .0028, 8, true));
  add(wheel, 'chrome', sp);
  /* short mudguard: keeps the turning tyre visible in front */
  { const g = new THREE.CylinderGeometry(R + .014, R + .014, .066, 48, 6, true, 0, 1.75); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 - .055 * Math.pow(Math.abs(y) / .033, 2.5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    g.rotateZ(Math.PI / 2); g.computeVertexNormals();
    // centre the arc behind the crown
    g.computeBoundingBox(); const m = new THREE.Mesh(g, M.frame.clone()); m.material.side = THREE.DoubleSide; m.position.copy(hub); m.rotation.x = MUDGUARD_ROT; m.castShadow = m.receiveShadow = true; inner.add(m); }

  /* grips, clamps, levers, hands */
  const gripA = V(.292, .0718, .0388), gripB = V(.415, .066, .088), gdir = gripB.clone().sub(gripA).normalize();
  const gq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(gdir, V(0, 1, 0).addScaledVector(gdir, -gdir.y).normalize(), V().crossVectors(gdir, V(0, 1, 0)).normalize()));
  const place = (g, p) => g.applyQuaternion(gq).translate(p.x, p.y, p.z);
  const handPos = gripA.clone().addScaledVector(gdir, .064);
  const gripG = place(lathe([[.0126, -.066], [.0185, -.066], [.019, -.062], ...Array.from({ length: 23 }, (_, i) => [.0166 + (i & 1 ? .0007 : 0), -.058 + i * .0053]), [.0185, .062], [.018, .070], [.0001, .072]], 22).rotateZ(-Math.PI / 2), handPos);
  add(inner, 'leather', [both(strip(mergeVertices(gripG)))]);

  const lv = [], perch = [];
  const loc = (x, y, z) => V(x, y, z).applyQuaternion(gq).add(handPos);
  const leverCurve = new THREE.CatmullRomCurve3([loc(-.092, -.002, -.030), loc(-.075, -.004, -.055), loc(-.045, -.006, -.076), loc(.0, -.010, -.080), loc(.045, -.013, -.074), loc(.062, -.014, -.068)]);
  const lg = new THREE.TubeGeometry(leverCurve, 40, .0052, 10); lv.push(lg, at(new THREE.SphereGeometry(.0075, 14, 10), ...leverCurve.getPoint(1).toArray()));
  perch.push(place(new THREE.CylinderGeometry(.0185, .0185, .018, 20).rotateZ(Math.PI / 2), loc(-.092, 0, 0)), between(loc(-.092, 0, -.010), loc(-.092, -.002, -.036), .0105, .0085, 14, true), between(loc(-.100, 0, -.028), loc(-.126, .003, -.032), .0062, .005, 12, true));
  add(inner, 'chrome', lv.map(g => both(strip(g.index ? g : mergeVertices(g)))));
  add(inner, 'black', perch.map(g => both(strip(g.index ? g : mergeVertices(g)))));

  const hands = [], hg = handGeometry(), sg = sleeveGeometry();
  const wristLocal = V(.004, .014, .098);
  for (const s of [1, -1]) {
    const geo = hg.clone().applyQuaternion(gq).translate(handPos.x, handPos.y, handPos.z);
    const m = new THREE.Mesh(s > 0 ? geo : mirrorX(geo), M.glove); m.castShadow = m.receiveShadow = true; inner.add(m);
    const sl = new THREE.Mesh(sg, M.sleeve); sl.castShadow = sl.receiveShadow = true; group.add(sl);
    const w = wristLocal.clone().applyQuaternion(gq).add(handPos); w.x *= s;
    hands.push({ sl, w, elbow: V(.37 * s, -.56, -.13) });
  }

  /* bell on the left, twist ring on the right, lamp in the middle, cables */
  const bellP = V(-.150, .062, -.012);
  add(inner, 'chrome', [at(lathe([[.0275, 0], [.0285, .002], [.0275, .008], [.0235, .017], [.015, .0235], [.005, .0262], [.0001, .0264]], 32), bellP.x, bellP.y + .021, bellP.z + .004), at(new THREE.SphereGeometry(.0042, 12, 8), bellP.x, bellP.y + .0485, bellP.z + .004)]);
  add(inner, 'black', [at(new THREE.CylinderGeometry(.021, .018, .010, 20), bellP.x, bellP.y + .016, bellP.z + .004), at(new THREE.CylinderGeometry(.0165, .0165, .016, 18).rotateZ(Math.PI / 2 + .32), bellP.x, bellP.y, bellP.z),
    tube([bellP.clone().add(V(.012, .014, .016)), bellP.clone().add(V(.030, .016, .028)), bellP.clone().add(V(.040, .018, .024))], .0032, 10, 8)]);
  const cab = (s, end) => { const a = loc(-.126, .003, -.032); a.x *= s; const b = a.clone().add(V(-.045 * s, .008, -.012)); return tube([a, b, V(.060 * s, .052, -.105), V(.026 * s, -.03, -.085), end], .0026, 48, 8); };
  add(inner, 'black', [cab(1, along(.30).add(V(.02, 0, .02))), cab(-1, V(-.03, -.22, .11))]);

  let spin = 0, st = 0, t = 0; const p = V(), q = new THREE.Quaternion(), d = V();
  group.userData = { eyeHeight: 1.6, wheelRadius: R, recommendedPitch: -.16 };
  function update(dt, { speed = 0, steer = 0, lean = 0 } = {}) {
    dt = Math.min(dt, .1); t += dt; spin -= speed * dt / R; wheel.rotation.x = spin;
    st += (clamp(steer, -.6, .6) - st) * (1 - Math.exp(-dt * 45)); steerG.rotation.y = st;
    const v = Math.min(Math.abs(speed) / 7, 1);
    group.position.y = v * (.0011 * Math.sin(t * 31) + .0008 * Math.sin(t * 47.3)); group.rotation.z = lean + v * .0012 * Math.sin(t * 23);
    group.updateWorldMatrix(true, true);
    const inv = group.matrixWorld.clone().invert();
    for (const h of hands) { p.copy(h.w).applyMatrix4(inner.matrixWorld).applyMatrix4(inv); h.sl.position.copy(p); d.copy(h.elbow).sub(p).normalize(); q.setFromUnitVectors(V(0, 0, 1), d); h.sl.quaternion.copy(q); }
  }
  update(0, {});
  return { group, update };
}
const MUDGUARD_ROT = .30;

/* ================= street props ================= */
export function createProps() {
  const iron = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .48, metalness: .35 });
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 });
  const globe = new THREE.MeshStandardMaterial({ color: '#f6f1e4', emissive: '#ffe2ad', emissiveIntensity: .25, roughness: .3 });
  const K = '#15181a', M = a => mergeGeometries(a), c = (g, col = K) => paintGeo(g, col);
  /* lamp: 3.7 m, three globes on scrolled arms */
  const L = [c(lathe([[.0001, 0], [.20, 0], [.20, .07], [.165, .10], [.15, .32], [.165, .35], [.13, .40], [.085, .48], [.072, .62], [.085, .66], [.066, .70], [.050, 1.6], [.062, 1.63], [.062, 1.68], [.047, 1.72], [.038, 2.85], [.062, 2.89], [.062, 2.95], [.04, 3.0], [.032, 3.28], [.07, 3.34], [.075, 3.37], [.0001, 3.37]], 20))];
  for (let i = 0; i < 8; i++) L.push(c(box(.012, .8, .012, .062, 1.12, 0).rotateY(i * Math.PI / 4)));
  const gl = [], ball = (x, y) => { L.push(c(lathe([[.0001, 0], [.035, 0], [.085, .05], [.09, .065], [.0001, .065]], 16).translate(x, y, 0)), c(lathe([[.075, .0], [.05, .03], [.02, .045], [.012, .10], [.0001, .115]], 12).translate(x, y + .32, 0))); gl.push(new THREE.SphereGeometry(.158, 22, 16).translate(x, y + .19, 0)); };
  ball(0, 3.36);
  for (const s of [1, -1]) { L.push(c(tube([V(.03 * s, 2.74, 0), V(.18 * s, 2.66, 0), V(.36 * s, 2.72, 0), V(.45 * s, 2.86, 0), V(.45 * s, 2.99, 0)], .018, 28, 8)), c(tube([V(.04 * s, 2.92, 0), V(.16 * s, 2.93, 0), V(.25 * s, 2.86, 0), V(.23 * s, 2.77, 0), V(.17 * s, 2.79, 0), V(.18 * s, 2.84, 0)], .010, 28, 6))); ball(.45 * s, 2.98); }
  const lamp = [{ geometry: M(L), material: iron }, { geometry: M(gl.map(strip)), material: globe }];
  /* bench 1.8 m, faces -z */
  const B = [], I = [];
  for (let i = 0; i < 5; i++) { const g = box(1.8, .032, .072, 0, .455 - (i === 4 ? .012 : 0) + (i - 2) ** 2 * .002, -.17 + i * .086); B.push(c(g, ['#8a5a33', '#7e5230', '#8f6038'][i % 3])); }
  for (let i = 0; i < 4; i++) B.push(c(box(1.8, .072, .028).rotateX(.22).translate(0, .57 + i * .092, .235 + i * .021), ['#85572f', '#8f6038', '#7b4f2d'][i % 3]));
  for (const x of [-.74, .74]) I.push(c(tube([V(x, 0, -.20), V(x, .12, -.17), V(x, .30, -.21), V(x, .425, -.19)], .02, 14, 8)), c(tube([V(x, 0, .27), V(x, .15, .20), V(x, .40, .21), V(x, .65, .27), V(x, .90, .33)], .02, 20, 8)), c(box(.035, .03, .42, x, .425, .005)), c(tube([V(x, .62, .255), V(x, .665, .10), V(x, .66, -.12), V(x, .60, -.19), V(x, .44, -.17)], .016, 20, 8)), c(box(.06, .02, .08, x, .01, -.20)), c(box(.06, .02, .08, x, .01, .27)));
  const bench = [{ geometry: M(B), material: matte }, { geometry: M(I), material: iron }];
  /* bin */
  const N = [c(lathe([[.0001, .10], [.17, .10], [.20, .72], [.185, .72], [.16, .14]], 24), '#23322c'), c(lathe([[.206, .70], [.214, .715], [.206, .735], [.19, .735]], 24)), c(new THREE.CylinderGeometry(.13, .17, .10, 18).translate(0, .05, 0))];
  for (let i = 0; i < 18; i++) N.push(c(box(.012, .56, .026).rotateZ(-.048).translate(.192, .42, 0).rotateY(i / 18 * Math.PI * 2), '#2d4038'));
  const bin = [{ geometry: M(N), material: iron }];
  /* traffic light: faces +z (drivers heading -z) */
  const T = [c(lathe([[.0001, 0], [.14, 0], [.14, .03], [.075, .06], [.065, .9], [.055, .95], [.05, 3.5], [.0001, 3.52]], 16), '#8b9093')], lens = (x, y, z, col, on, r = .098) => { const g = new THREE.SphereGeometry(r, 16, 6, 0, Math.PI * 2, 0, 1).scale(1, .35, 1).rotateX(Math.PI / 2).translate(x, y, z - .02); const q = c(g, col), u = new Float32Array(q.attributes.position.count * 2).fill(on); q.setAttribute('uv', new THREE.BufferAttribute(u, 2)); lit.push(q); }, lit = [];
  // one moulded box per lamp with a lid at the front and a ribbed, rounded back; a white-edged board behind the car lamps
  const shell = (w, h, d, r, y, z, col) => { const q = new THREE.Shape(), a = w / 2, b = h / 2; q.moveTo(-a + r, -b); q.lineTo(a - r, -b); q.quadraticCurveTo(a, -b, a, -b + r); q.lineTo(a, b - r); q.quadraticCurveTo(a, b, a - r, b); q.lineTo(-a + r, b); q.quadraticCurveTo(-a, b, -a, b - r); q.lineTo(-a, -b + r); q.quadraticCurveTo(-a, -b, -a + r, -b);
    T.push(c(new THREE.ExtrudeGeometry(q, { depth: d, bevelEnabled: true, bevelSize: .012, bevelThickness: .02, bevelSegments: 2, curveSegments: 3 }).translate(0, y, z), col)); };
  const head = (y, n, w, cols, on, r, board) => { const s0 = w * .98, h = n * s0; if (board) { shell(w + .20, h + .18, .006, .05, y, .165, '#e9ebea'); shell(w + .15, h + .13, .012, .04, y, .163, '#17191b'); shell(w + .15, h + .13, .004, .04, y, .160, '#5a6165'); }
    for (const e of [.34, -.34]) T.push(c(box(.06, .045, .12, 0, y + h * e, .05), '#6a7073'), c(new THREE.CylinderGeometry(.068, .068, .05, 14).translate(0, y + h * e, 0), '#6a7073'));
    cols.forEach((col, i) => { const yy = y + h / 2 - s0 / 2 - i * s0; shell(w - .03, s0 - .035, .15, .03, yy, .085, '#3b4144'); for (const e of [-.3, 0, .3]) T.push(c(box(w * .55, .012, .012, 0, yy + e * s0, .064), '#4b5255')); T.push(c(box(.018, .05, .05, w / 2 - .005, yy + s0 * .25, .20), '#6a7073'), c(box(.018, .05, .05, w / 2 - .005, yy - s0 * .25, .20), '#6a7073'));
      shell(w - .025, s0 - .03, .012, .03, yy, .245, '#121416'); lens(0, yy, .285, col, on + i, r); const v = new THREE.CylinderGeometry(r * 1.1, r * 1.1, .15, 18, 1, true, -Math.PI * .5, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI).translate(0, yy, .34); T.push(c(v, '#0d0e0f'), c((() => { const q = v.clone(); const a = q.index.array; for (let k = 0; k < a.length; k += 3) [a[k], a[k + 1]] = [a[k + 1], a[k]]; q.attributes.normal.array.forEach((n0, k, A) => A[k] = -n0); return q; })(), '#0d0e0f')); }); T.push(c(tube([V(.03, y - h / 2 + .03, .09), V(.05, y - h / 2 - .06, .06), V(.03, y - h / 2 - .12, .045)], .010, 10, 5), '#101112')); };
  head(2.98, 3, .345, ['#ff1408', '#ffa010', '#18f08a'], 0, .135, true); head(1.98, 2, .27, ['#ff1408', '#18f08a'], 3, .102, false);
  // two copies of the lens material: one for the heads of north-south traffic, one for east-west
  const lens2 = () => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3 }), on = { value: new Float32Array(5) }; m.userData.on = on;
    m.onBeforeCompile = s => { s.uniforms.uOn = on; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uOn[5];varying float vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn=uOn[int(uv.x+.5)];');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOn;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(.10,.6,vOn);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*vColor.rgb*2.7*vOn;'); };
    m.customProgramCacheKey = () => 'signal-lens'; return m; };
  const trafficLight = [{ geometry: M(T), material: matte }, { geometry: M(lit), material: lens2(), shadow: false }]; trafficLight.signal = [trafficLight, [trafficLight[0], { ...trafficLight[1], material: lens2() }]];
  // Small discs on overhead frames share the phase of the kerb signals, ew as in `signal`; y = the red one, step to the next, r, z = how far before the middle.
  trafficLight.overhead = (ew = 1, y = 6.87, step = .34, r = .135, z = .16) => [{ geometry: M(['#ff1408', '#ffa010', '#18f08a'].map((col, i) => {
    const g = c(new THREE.CircleGeometry(r, 10).translate(0, y - i * step, z), col);
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2).fill(i), 2));
    return g;
  })), material: trafficLight.signal[ew][1].material, shadow: false }];
  /* street light for the carriageway: 9 m tapered pole, curved arm towards +x, flat LED head */
  const st = [c(lathe([[.0001, 0], [.17, 0], [.17, .04], [.105, .06], [.104, .9], [.085, .95], [.06, 7.6], [.0001, 7.6]], 14), '#777d80'), c(tube([V(0, 7.5, 0), V(.03, 8.3, 0), V(.35, 8.85, 0), V(1.0, 9.1, 0), V(1.75, 9.18, 0)], .042, 22, 8), '#777d80'), c(box(.09, .30, .012, 0, .57, -.099), '#6a7073'), c(box(.72, .07, .27, 2.0, 9.2, 0), '#5b6164'), c(box(.34, .05, .2, 1.83, 9.25, 0), '#4b5053')];
  lamp.tall = [{ geometry: M(st), material: iron }, { geometry: strip(box(.56, .012, .2, 2.04, 9.158, 0)), material: globe, shadow: false }];
  /* bus stop 3.6 x 1.5, opens to -z */
  const S = [], G = [];
  for (const x of [-1.75, 1.75]) S.push(c(box(.07, 2.4, .07, x, 1.2, .62), '#33383b'), c(box(.07, 2.4, .07, x, 1.2, -.45), '#33383b'), c(box(.05, .05, 1.1, x, .25, .08), '#33383b'));
  S.push(c(box(.05, 2.4, .05, 0, 1.2, .62), '#33383b'), c(box(3.5, .05, .05, 0, .25, .62), '#33383b'), c(box(3.8, .09, 1.65, 0, 2.45, .02), '#3b4144'), c(box(3.8, .16, .03, 0, 2.43, -.81), '#0f6d78'), c(box(3.74, .02, 1.58, 0, 2.395, .02), '#d5d7d6'));
  for (let i = 0; i < 4; i++) S.push(c(box(2.3, .03, .085, -.35, .46, .28 + i * .095), '#8a5a33')); for (const x of [-1.3, .6]) S.push(c(box(.05, .45, .3, x, .225, .42), '#33383b'));
  G.push(box(1.66, 1.95, .012, -.87, 1.3, .62), box(1.66, 1.95, .012, .87, 1.3, .62), box(.012, 1.95, .98, -1.75, 1.3, .085));
  const sign = canvasTex(1024, 128, (x, w, h) => { x.fillStyle = '#0f6d78'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = 'bold 66px Arial'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText('Аялдама · Остановка', w / 2, 68); });
  const poster = canvasTex(512, 900, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f0a94a'); g.addColorStop(.55, '#d9653b'); g.addColorStop(1, '#5b2b3b'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#f7efe2'; x.beginPath(); x.moveTo(0, 620); for (const [a, b] of [[90, 480], [150, 540], [260, 400], [350, 520], [420, 460], [512, 590]]) x.lineTo(a, b); x.lineTo(512, 900); x.lineTo(0, 900); x.fill(); x.fillStyle = '#23363f'; x.textAlign = 'center'; x.font = 'bold 78px Arial'; x.fillText('Күзгі', w / 2, 720); x.fillText('Алматы', w / 2, 810); });
  const busStop = [{ geometry: M(S), material: matte }, { geometry: M(G), material: new THREE.MeshStandardMaterial({ color: '#9fb6ba', transparent: true, opacity: .22, roughness: .05, depthWrite: false }) },
    { geometry: new THREE.PlaneGeometry(1.5, .15).rotateY(Math.PI).translate(0, 2.43, -.828), material: new THREE.MeshStandardMaterial({ map: sign, roughness: .5 }) },
    { geometry: M([new THREE.PlaneGeometry(1.0, 1.8).rotateY(-Math.PI / 2).translate(1.70, 1.25, .085), new THREE.PlaneGeometry(1.0, 1.8).rotateY(Math.PI / 2).translate(1.80, 1.25, .085)]), material: new THREE.MeshStandardMaterial({ map: poster, roughness: .4 }) }];
  // ready-made models (props.js) take the places of these when they have come; `thing` is the plain stand-in of all that was never built in code
  const thing = [{ geometry: paintGeo(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), '#5d6660'), material: matte }]; wants(lamp, 'lamp'); sleeve(lamp.tall, 'foot'); wants(bench, 'bench'); wants(bin, 'bin'); wants(busStop, 'stop'); wants(thing, 'things');
  return { lamp, bench, bin, trafficLight, busStop, thing };
}
