// Light shadow stand-ins for the rider and his bicycle. The originals keep the picture and stop throwing shadows; instead one
// simplified skinned copy of the rider and one simplified rigid copy of the machine stand on layer 1 (shadows only), a few
// thousand triangles and two calls per cascade instead of about a hundred thousand and ten. Spokes, chain, teeth and cables
// inside the outline never reach the shadow map; the near shadow keeps the silhouette.
import * as THREE from 'three';
import { castAs } from './depth.js';
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;

const cache = new WeakMap();
const shared = new THREE.MeshBasicMaterial();     // never drawn in the picture: only satisfies the shadow pass; depth material comes from castAs

/** drops islands of triangles whose whole surface is smaller than minArea (spokes, teeth, chain links, bolts) */
function dropSmall(ix, pos, minArea) {
  const n = pos.length / 3, par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = i;
  const find = a => { let r = a; while (par[r] !== r) r = par[r]; while (par[a] !== r) { const p = par[a]; par[a] = r; a = p; } return r; };
  const m = ix.length / 3;
  for (let i = 0; i < m; i++) {
    const a = find(ix[i * 3]), b = find(ix[i * 3 + 1]), c = find(ix[i * 3 + 2]);
    if (b !== a) par[b] = a; if (c !== a) par[find(c)] = a;
  }
  const area = new Float32Array(n);
  for (let i = 0; i < m; i++) {
    const a = ix[i * 3], b = ix[i * 3 + 1], c = ix[i * 3 + 2];
    const ax = pos[b * 3] - pos[a * 3], ay = pos[b * 3 + 1] - pos[a * 3 + 1], az = pos[b * 3 + 2] - pos[a * 3 + 2];
    const bx = pos[c * 3] - pos[a * 3], by = pos[c * 3 + 1] - pos[a * 3 + 1], bz = pos[c * 3 + 2] - pos[a * 3 + 2];
    area[find(a)] += .5 * Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx);
  }
  const out = [];
  for (let i = 0; i < m; i++) { const r = find(ix[i * 3]); if (area[r] >= minArea) out.push(ix[i * 3], ix[i * 3 + 1], ix[i * 3 + 2]); }
  return Uint32Array.from(out);
}

/** simplified copy of a source geometry: positions (and skin weights when asked) with their triangles, cached per source */
function light(g, ratio, err, skin, minArea = 0, minTris = 24) {
  const hit = cache.get(g);
  if (hit && hit.ratio === ratio && hit.err === err && hit.skin === skin && hit.minArea === minArea && hit.minTris === minTris) return hit;
  const P = g.attributes.position, n = P.count;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = P.getX(i); pos[i * 3 + 1] = P.getY(i); pos[i * 3 + 2] = P.getZ(i); }
  const I = g.index;
  let ix = new Uint32Array(I ? I.count : n);
  if (I) for (let i = 0; i < I.count; i++) ix[i] = I.getX(i); else for (let i = 0; i < n; i++) ix[i] = i;
  if (minArea > 0 && ix.length >= 3) ix = dropSmall(ix, pos, minArea);
  let out = ix;
  if (n > 32 && ix.length >= 96) {
    try {
      let target = Math.floor(ix.length * ratio / 3) * 3;
      if (target < minTris * 3) target = minTris * 3;
      if (target > ix.length) target = ix.length;
      const [o] = MeshoptSimplifier.simplify(ix, pos, 3, target, err, ['Prune']);
      if (o && o.length >= 24) out = o;
    } catch (_) { /* keep the full shape rather than none */ }
  }
  const SI = skin ? g.attributes.skinIndex : null, SW = skin ? g.attributes.skinWeight : null;
  if (skin && (!SI || !SW)) skin = false;
  const map = new Int32Array(n).fill(-1), vp = [], vs = [], vw = [], idx = new Uint32Array(out.length);
  let vc = 0;
  for (let i = 0; i < out.length; i++) {
    const q = out[i]; let r = map[q];
    if (r < 0) {
      r = map[q] = vc++;
      vp.push(pos[q * 3], pos[q * 3 + 1], pos[q * 3 + 2]);
      if (skin) { vs.push(SI.getX(q), SI.getY(q), SI.getZ(q), SI.getW(q)); vw.push(SW.getX(q), SW.getY(q), SW.getZ(q), SW.getW(q)); }
    }
    idx[i] = r;
  }
  const e = { ratio, err, skin, minArea, minTris, pos: new Float32Array(vp), idx, si: skin ? new Uint16Array(vs) : null, sw: skin ? new Float32Array(vw) : null, tris: idx.length / 3 };
  cache.set(g, e); return e;
}

const RIDER_RATIO = .025, RIDER_ERR = .02, RIDER_MIN = 260;        // the outline of a man: about 2 000 triangles from body, helmet and shoes
const BIKE_RATIO = .06, BIKE_ERR = .04, BIKE_ISLAND = .008, BIKE_MIN = 32;   // the outline of a machine: about 1 600 triangles; islands under 80 cm² drop out

/** the action camera leaves parts of him out of the picture (film.js), his shadow keeps them */
const whole = o => o.geometry.userData.full || o.geometry;

/** one shadow-only skinned copy of all the rider's clothes and body; follows his bones exactly */
export function shadowRider(group) {
  if (!group?.isObject3D || group.userData.shadowRider) return;
  group.userData.shadowRider = true;
  let proxy = null, key = '';
  const active = () => {
    const list = [];
    group.traverse(o => {
      if (o.isSkinnedMesh && !o.userData.shadowProxy && o.visible && o.geometry?.attributes?.position) list.push(o);
    });
    return list;
  };
  const keyOf = () => active().map(o => whole(o).uuid).join('|');
  function build() {
    const list = active(), parts = [];
    let vc = 0, ic = 0;
    group.traverse(o => { if (o.isSkinnedMesh && !o.userData.shadowProxy) o.castShadow = false; });
    for (const o of list) {
      const s = light(whole(o), RIDER_RATIO, RIDER_ERR, true, 0, RIDER_MIN);
      if (!s.idx.length || !s.si) continue;
      parts.push(s); vc += s.pos.length / 3; ic += s.idx.length;
    }
    if (!parts.length) return;
    const pos = new Float32Array(vc * 3), si = new Uint16Array(vc * 4), sw = new Float32Array(vc * 4), idx = vc > 65535 ? new Uint32Array(ic) : new Uint16Array(ic);
    let p0 = 0, i0 = 0;
    for (const s of parts) {
      const nv = s.pos.length / 3;
      pos.set(s.pos, p0 * 3); si.set(s.si, p0 * 4); sw.set(s.sw, p0 * 4);
      for (let i = 0; i < s.idx.length; i++) idx[i0 + i] = s.idx[i] + p0;
      p0 += nv; i0 += s.idx.length;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    const main = list.find(o => o.name === 'hero') || list[0], skel = main.skeleton, bm = main.bindMatrix;
    if (!proxy) {
      proxy = new THREE.SkinnedMesh(geo, shared);
      proxy.name = 'hero-shadow'; proxy.userData.shadowProxy = true;
      proxy.layers.set(1); proxy.castShadow = true; proxy.receiveShadow = false; proxy.frustumCulled = false;
      castAs(proxy); proxy.onBeforeShadow = () => { const k = keyOf(); if (k !== key) { key = k; build(); } };
      group.add(proxy); proxy.updateMatrixWorld(true); proxy.bind(skel, bm);
    } else {
      proxy.geometry.dispose(); proxy.geometry = geo;
      if (proxy.skeleton !== skel) proxy.bind(skel, bm);
    }
  }
  key = keyOf(); build();
}

/** one shadow-only rigid copy of all parts of a bicycle; every part keeps its own place and turn each picture */
export function shadowBike(group) {
  if (!group?.isObject3D || group.userData.shadowBike) return;
  group.userData.shadowBike = true;
  let proxy = null, parts = [], key = null;
  const inv = new THREE.Matrix4(), mm = new THREE.Matrix4();
  const active = () => {
    const list = [];
    group.traverse(o => {
      if (!o.isMesh || o.isSkinnedMesh || o.userData.shadowProxy || !o.visible || !o.geometry) return;
      const P = o.geometry.attributes.position, I = o.geometry.index;
      if (!P || !P.count || !I || !I.count) return;
      for (let p = o; p && p !== group; p = p.parent) if (!p.visible) return;
      list.push(o);
    });
    return list;
  };
  const keyOf = () => active().map(o => o.uuid + ':' + o.geometry.uuid).join('|');
  function update() {
    if (!proxy || !parts.length) return;
    inv.copy(group.matrixWorld).invert();
    const pos = proxy.geometry.attributes.position.array;
    for (const p of parts) {
      mm.multiplyMatrices(inv, p.mesh.matrixWorld);
      const e = mm.elements, b = p.base, n = p.n;
      let o = p.v0 * 3;
      for (let i = 0; i < n; i++) {
        const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2];
        pos[o++] = e[0] * x + e[4] * y + e[8] * z + e[12];
        pos[o++] = e[1] * x + e[5] * y + e[9] * z + e[13];
        pos[o++] = e[2] * x + e[6] * y + e[10] * z + e[14];
      }
    }
    proxy.geometry.attributes.position.needsUpdate = true;
  }
  function build() {
    parts = [];
    let vc = 0, ic = 0;
    group.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !o.userData.shadowProxy) o.castShadow = false; });
    for (const o of active()) {
      const s = light(o.geometry, BIKE_RATIO, BIKE_ERR, false, BIKE_ISLAND, BIKE_MIN);
      if (!s.idx.length) continue;
      parts.push({ mesh: o, base: s.pos, v0: vc, n: s.pos.length / 3, idx: s.idx });
      vc += s.pos.length / 3; ic += s.idx.length;
    }
    if (!parts.length) return;
    const pos = new Float32Array(vc * 3), idx = vc > 65535 ? new Uint32Array(ic) : new Uint16Array(ic);
    let i0 = 0;
    for (const p of parts) { for (let i = 0; i < p.idx.length; i++) idx[i0 + i] = p.idx[i] + p.v0; i0 += p.idx.length; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    if (!proxy) {
      proxy = new THREE.Mesh(geo, shared);
      proxy.name = 'ride-shadow'; proxy.userData.shadowProxy = true;
      proxy.layers.set(1); proxy.castShadow = true; proxy.receiveShadow = false; proxy.frustumCulled = false;
      castAs(proxy); proxy.onBeforeShadow = () => { const k = keyOf(); if (k !== key) { key = k; build(); } else update(); };
      group.add(proxy);
    } else { proxy.geometry.dispose(); proxy.geometry = geo; }
    update();
  }
  key = keyOf(); build();
}
