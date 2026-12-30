// Ready-made street furniture: benches, bins, containers, shelters, park lamps, playgrounds, cabinets. Made by tools/props, authors in public/props/LICENSES.md.
// Nothing of it is needed at the start: the things built in code (vehicles.js, yards.js) stand there first, and stay if the files do not come. When the models are in, a Lod (lod.js)
// that has a `kind` stops drawing its own meshes and hands its places over: all kinds and levels of detail together are one BatchedMesh, the panes of the shelters and kiosks a second one.
import * as THREE from 'three'; import { castAs, castPart } from './depth.js'; import { print } from './print.js'; import { readProps } from './props-read.js'; import { uNear, PAINT, pal, setColours } from './props-paint.js'; import { pieces, ROW } from './city/bays.js'; import { near, NEAR, FINE, LOAD } from './props-near.js';
const KIND = new WeakMap(), SLEEVE = new WeakMap();
/** marks the parts of a thing built in code: which models take its place */
export const wants = (parts, kind) => { KIND.set(parts[0].geometry, kind); return parts; };
/** …and the parts that keep their own look and only get something round them near by */
export const sleeve = (parts, name) => { SLEEVE.set(parts[0].geometry, name); return parts; };
export const sleeveOf = parts => SLEEVE.get(parts[0]?.geometry) || '';
export const kindOf = parts => parts.kind || KIND.get(parts[0]?.geometry) || '';
const hash = (a, b, k) => { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** the same bench all along an alley, another one in the next park */
const CHOICE = { bench: [70, ['bench_iron', 'bench_cast', 'bench_iron']], bin: [70, ['bin_stone', 'bin']], stop: [420, ['stop', 'stop', 'stop_blue']], lamp: [1e6, ['lamp']], things: [1e6, []] };
/** what the tiles call a bin, a bench or a container is drawn as one of these, made by hand (tools/props/close): mostly the same along a street, now and then another one between them */
const LOOKS = { bin: ['bin_cage', 'bin_cage', 'bin_lid'], bin_stone: ['bin_round', 'bin_cage', 'bin_round'], bench: ['bench_tube'], bench_cast: ['bench_tube'], container: ['tank'], container_dark: ['tank'] };
// metres: from here the middle level, from here the far one, from here nothing
const FAR = { bench: [15, 38, 130], bin: [13, 32, 100], stop: [24, 60, 260], lamp: [18, 45, 230], things: [12, 30, 130] }, CAP = 1400;
/** at(x, z): code of the ground, bump(x, z): metres of the lawn over its level; set by src/city/index.js */
export const models = { on: false, ver: 0, load, draw, over, spots, fences, frame, contact, mesh: null, at: null, bump: null };
let asked = false, seen = null, solid = null, glass = null, ids = null;

function load(lod) { if (!lod.hook) { lod.hook = true; for (const s of lod.sets) for (const m of s.ms) m.onBeforeRender = (r, sc, c) => { seen = [r, sc, c]; }; }
  if (asked || typeof document === 'undefined' || !document.body?.classList?.contains('ready')) return; asked = true;
  go(lod).catch(e => console.warn('street furniture stays as built in code:', e?.message || e)); }
async function go(lod) {
  const r = await fetch(print('./props/props.bin')); if (!r.ok) throw new Error('props.bin ' + r.status); const P = await readProps(await r.arrayBuffer()), map = await new THREE.TextureLoader().loadAsync('./props/' + P.picture);
  setColours(P.colours); map.colorSpace = THREE.SRGBColorSpace; map.flipY = false; map.anisotropy = 8; map.needsUpdate = true; build(P, map);
  // the shaders are made beside the game, not in the frame that first needs them
  if (seen) try { const [r, s, c] = seen; r.initTexture(map); await s.userData.warmModels(c, solid, glass); } catch (e) { console.warn('props', e?.message); }
  let top = lod.group; while (top.parent) top = top.parent; solid.userData.still = glass.userData.still = true; top.add(solid, glass); models.on = true; models.ver++; }

/** one buffer for every kind and level; exported for the checks in node */
export function build(P, map = null) {
  const geo = (p, l, tint) => { const re = new Map(), ix = p.lods[l], I = new Uint16Array(ix.length); ix.forEach((v, i) => { let k = re.get(v); if (k === undefined) re.set(v, k = re.size); I[i] = k; });
    const n = re.size, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), uv = new Uint16Array(n * 2), a = new Float32Array(n * (tint ? 4 : 1)); const own = p.own; for (const [v, k] of re) { pos.set(p.pos.subarray(v * 3, v * 3 + 3), k * 3); nor.set(p.nor.subarray(v * 4, v * 4 + 3), k * 4); uv.set(p.uv.subarray(v * 2, v * 2 + 2), k * 2); if (tint) a.set([...tint[0], tint[1]], k * 4); else a[k] = own ? 2 + p.code[v] : p.nor[v * 4 + 3] / 127; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true)); g.setAttribute('aM', new THREE.BufferAttribute(a, tint ? 4 : 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const make = (part, mat) => { const G = P.kinds.map(k => k[part] && [0, 1, 2].map(l => geo(k[part], l, part === 'glass' && k.tint))), all = G.filter(Boolean).flat(), m = new THREE.BatchedMesh(CAP, all.reduce((s, g) => s + g.attributes.position.count, 0), all.reduce((s, g) => s + g.index.count, 0), mat);
    m.perObjectFrustumCulled = m.sortObjects = m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = 'props'; const id = G.map(L => L && L.map(g => m.addGeometry(g))); all.forEach(g => g.dispose()); m.userData = { slots: 0, free: [] }; return [m, id]; };
  const [s, si] = make('solid', paint(map)), [g, gi] = make('glass', pane(map)); solid = s; glass = g; castPart(castAs(solid)).castShadow = solid.receiveShadow = glass.receiveShadow = true; glass.renderOrder = 2; models.mesh = [solid, glass];
  ids = Object.fromEntries(P.kinds.map((k, i) => [k.name, { s: si[i], g: gi[i], r: Math.hypot(...k.hi.map((v, q) => Math.max(v, -k.lo[q]))), h: k.hi[1], hx: (k.hi[0] - k.lo[0]) / 2 - .06, hz: (k.hi[2] - k.lo[2]) / 2 - .06, tilt: k.tilt || 0, looks: k.looks, dark: k.name.startsWith('tank') ? .62 : k.name.startsWith('bin_') || /^x_[pcts]/.test(k.name) ? .5 : 0 }])); return ids; }

/** the common picture; dust and splashes at the foot, bleached and stained a little differently at every place, so that a row does not look cast from one mould */
function paint(map) { const m = new THREE.MeshStandardMaterial({ map, roughness: .8, metalness: 0 });
  m.onBeforeCompile = s => { s.uniforms.uPal = pal; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aM;varying float vM;varying vec2 vS;varying vec3 vOb;flat varying vec3 vAt;')
      /* a thing whose near shape is drawn by props-near.js is a little lower here and throws only its shadow */.replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;vS=uv;vOb=position;vAt=batchingMatrix[3].xyz;if(batchingMatrix[1][1]<.985)transformed=vec3(0.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vM;varying vec2 vS;varying vec3 vOb;flat varying vec3 vAt;' + PAINT)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat pD=0.;{float a=pH(floor(vAt.xz*2.+.002)+.5);if(vM>1.5)diffuseColor.rgb=pCol(vM-2.,a,vAt.xz)*(.3+.7*vS.x);diffuseColor.rgb=pAge(diffuseColor.rgb,a,vOb,pD);}')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vM>1.5?vS.y:clamp(vM,.3,1.),.95,pD);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vM<.05)totalEmissiveRadiance+=vec3(1.,.761,.418)*.25;'); };
  m.customProgramCacheKey = () => 'props-3'; return m; }
function pane(map) { const m = new THREE.MeshStandardMaterial({ map, roughness: .1, metalness: 0, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aM;varying vec4 vM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vM;').replace('#include <color_fragment>', 'diffuseColor=vec4(mix(diffuseColor.rgb,vM.rgb,.6),vM.a);'); };
  m.customProgramCacheKey = () => 'props-pane-1'; return m; }

const M = new THREE.Matrix4(), R = new THREE.Matrix4(), S = new THREE.Matrix4(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sp = new THREE.Sphere(), cp = new THREE.Vector3(), I4 = new THREE.Matrix4(), shades = []; let nsh = 0;
/** the places of one Lod for this picture. V = horizon of the houses */
function draw(lod, cam, V) {
  const k = lod.kind, [cell, names] = CHOICE[k], [d1, d2, d3] = FAR[k], own = lod.own ??= { s: [], g: [] }, W = lod.group.matrixWorld, flat = W.equals(I4); cam.getWorldPosition(cp); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let ns = 0, ng = 0;
  for (let i = 0; i < lod.n; i++) { const o = i * 16, x = lod.m[o + 12], z = lod.m[o + 14], dx = x - cp.x, dz = z - cp.z, d = Math.sqrt(dx * dx + dz * dz); if (d > d3) continue; const h = hash(Math.round(x * 4), Math.round(z * 4), 9); let name = lod.k?.[i] || names[names.length > 1 ? hash(Math.floor(x / cell), Math.floor(z / cell), 5) * names.length | 0 : 0]; const own_ = name && name[0] === 'x' && name[1] === '_'/* what lies in the corners: src/city/corners.js says which variant */; if (own_ && d > 75) continue; const L = own_ ? [name] : LOOKS[name], role = name; if (L) name = L[(h < .16 ? h * 6.2 : hash(Math.floor(x / 70), Math.floor(z / 70), 6)) * L.length | 0]; let K = ids[name], v = 0; if (!K) continue; if (K.looks) { v = own_ && lod.v[i] >= 0 ? lod.v[i] : h * 733 % 1 * K.looks.length | 0; K = ids[K.looks[v]]; }
    M.fromArray(lod.m, o); if (lod.o.seat) lod.o.seat(M.elements, 0); else if (!flat) M.premultiply(W); if (d > 28) { sp.center.set(M.elements[12], M.elements[13] + K.h / 2, M.elements[14]); sp.radius = K.r + 1; if (!fr.intersectsSphere(sp) || V && V.behind(x, z, K.r * 2, sp.center.y + K.h / 2 + .3)) continue; }
    let l = d < d1 ? 0 : d < d2 ? 1 : 2;
    if (L) { const N = near.kinds[name], t = K.tilt; if (t) M.multiply(R.makeRotationX((h - .5) * 2 * t)).multiply(R.makeRotationZ((h * 57 % 1 - .5) * 2 * t)); if (k !== 'bench' && !own_) M.multiply(R.makeRotationY((h * 31 % 1 - .5) * .16)); if (d < LOAD) want(lod); if (d < 30) shade(M, K, d);
      if (role !== 'bench' && role !== 'bench_cast' && !own_) ns = beside(role, x, z, h, d, own, ns);
      if (near.on && N && d < NEAR) { if (d < 3 || inside(K)) near.put(name, v, d < FINE ? 0 : 1, M); M.multiply(S.makeScale(1, .975, 1)); l = 1; } }
    if (K.s) put(solid, own.s, ns++, K.s[l]); if (K.g) put(glass, own.g, ng++, K.g[l]); }
  rest(solid, own.s, ns); rest(glass, own.g, ng); }
const inside = K => { sp.center.set(M.elements[12], M.elements[13] + K.h / 2, M.elements[14]); sp.radius = Math.max(K.r, K.h) + .4; return fr.intersectsSphere(sp); };
const want = lod => { if (near.on) return; let top = lod.group; while (top.parent) top = top.parent; near.want(seen, top); };
/** what people leave beside a bin: sacks by the containers, seen as far as these; paper, bottles, leaves and cigarette ends only near by. On pavement and lawn, never on a road, in a ditch or under a wall */
const near_n = { pile: 4, litter: 7 }, around = new Map(), level = c => c === 2 ? .14 : c === 1 || c === 3 || c === 4 || c === 5 || c === 7 || c === 9 ? -1 : .13, B = new THREE.Matrix4();
function beside(role, x, z, h, d, own, ns) { if (!models.at || d > FAR.things[2]) return ns; const key = Math.round(x * 10) * 2097152 + Math.round(z * 10); let L = around.get(key); if (!L) { if (around.size > 900) around.clear(); around.set(key, L = []); const tank = role[0] === 'c', c0 = level(models.at(x, z)), e = M.elements, n = tank ? 3 : 1 + (h * 911 % 1 * 3 | 0);
    const lay = (name, u, w, a, r) => { const X = e[12] + e[0] * u + e[8] * w, Z = e[14] + e[2] * u + e[10] * w, c = models.at(X, Z), y = level(c); if (y < 0) return; for (let i = 0; i < 6; i++) if (models.at(X + Math.cos(i * 1.047) * r, Z + Math.sin(i * 1.047) * r) !== c) return; L.push({ name, u, w, a, y: y - Math.max(0, c0) + .002 + (c === 2 ? 0 : models.bump?.(X, Z) || 0), v: h * (97 + L.length * 131) % 1 * near_n[name] | 0 }); };
    if (tank) { if (h * 77 % 1 < .5) lay('pile', (h * 53 % 1 - .5) * .7, -.86, h * 19 % 1 * 6.283, .42); } for (let i = 0; i < n; i++) { const a = h * 6.283 * (3 + i * 5), q = tank ? [(h * (13 + i * 7) % 1 - .5) * 1.3, -.72 - .35 * (h * (5 + i * 3) % 1)] : [Math.cos(a) * (.40 + .16 * i), Math.sin(a) * (.38 + .16 * i)]; lay('litter', q[0], q[1], a * 3, .3); } }
  const near_ = near.on && d < NEAR; for (const p of L) { const pile = p.name === 'pile'; if (!pile && !near_) continue; B.copy(M).multiply(R.makeRotationY(p.a).setPosition(p.u, p.y, p.w)); if (!pile) { const k = Math.min(1, (NEAR - d) / 2.5); if (k < 1) B.multiply(S.makeScale(k, k, k)); }
    const N = near.kinds[p.name]; if (near_ && N) { near.put(p.name, p.v, d < FINE ? 0 : 1, B); if (pile) B.multiply(S.makeScale(1, .975, 1)); } if (pile && ids.pile) put(solid, own.s, ns++, ids[ids.pile.looks[p.v]].s[d < 13 ? 0 : d < 32 ? 1 : 2], B); } return ns; }
/** the foot of a street lamp round the plain pole that a Lod draws */
function over(lod, cam) { const W = lod.group.matrixWorld, flat = W.equals(I4); cam.getWorldPosition(cp); let ready = false; for (let i = 0; i < lod.n; i++) { const o = i * 16, x = lod.m[o + 12], z = lod.m[o + 14], dx = x - cp.x, dz = z - cp.z, d2 = dx * dx + dz * dz; if (d2 > LOAD * LOAD) continue; if (!near.on) { if (!lod.hook) { lod.hook = true; for (const s of lod.sets) for (const m of s.ms) m.onBeforeRender = (r, sc, c) => { seen = [r, sc, c]; }; } if (typeof document !== 'undefined' && document.body?.classList?.contains('ready') && seen) want(lod); return; } if (d2 > NEAR * NEAR) continue;
    if (!ready) { ready = true; fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); } M.fromArray(lod.m, o); if (lod.o.seat) lod.o.seat(M.elements, 0); else if (!flat) M.premultiply(W); if (d2 > 9 && !inside(POLE)) continue; const h = hash(Math.round(x * 4), Math.round(z * 4), 9), N = near.kinds.foot; if (N) near.put('foot', h * N.v.length | 0, d2 < FINE * FINE ? 0 : 1, M); } }
const POLE = { h: 3, r: .3 };
/** things that a tile draws itself in a plain way: [{name, v, m: Matrix4}], e.g. the gratings */
let list = [], stains = [], fresh = true; const hung = []; function spots(L, S = []) { list = L; stains = S; }
function extra(cam) { let ns = 0; cam.getWorldPosition(cp); if (models.on) yards(cam); uNear.value = near.on && near.kinds.f_sheet ? NEAR - .3 : 0; if (list.length && models.on) { if (!near.on && seen && solid.parent) for (const p of list) if (Math.abs(p.m.elements[12] - cp.x) < LOAD && Math.abs(p.m.elements[14] - cp.z) < LOAD) { near.want(seen, solid.parent); break; } fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const p of list) { const e = p.m.elements, dx = e[12] - cp.x, dz = e[14] - cp.z, d2 = dx * dx + dz * dz; if (d2 > 3000 || d2 > NEAR * NEAR && !ids[p.name]) continue; M.copy(p.m); if (d2 > 9 && !inside(p.name === 'grate' ? FLAT : HUNG)) continue; if (d2 > NEAR * NEAR || !near.on) { const K = ids[p.name]; if (K?.looks) put(solid, hung, ns++, ids[K.looks[p.v]].s[d2 < 784 ? 1 : 2]); continue; }
    if (p.small) { if (p.y === undefined) p.y = models.at?.(e[12], e[14]) === 0 ? models.bump?.(e[12], e[14]) || 0 : 0; M.elements[13] += p.y; const k = Math.min(1, (NEAR - Math.sqrt(d2)) / 2.5); if (k < 1) M.multiply(S.makeScale(k, k, k)); } near.put(p.name, p.v, d2 < FINE * FINE ? 0 : 1, M); } } if (solid) rest(solid, hung, ns); }
/** fences, gates and garden doors of the private houses (src/city/bays.js), in cells of 16 m; the pieces of a length are worked out when he comes near it first */
let plots = []; const C16 = 16; function fences(T) { plots = T; }
function yards(cam) { let ready = false; for (const t of plots) { const x = cp.x - t.X, z = cp.z - t.Z; if (x < -LOAD || z < -LOAD || x > 512 + LOAD || z > 512 + LOAD) continue; const R = t.rows, o = t.own; if (!o.cells) { const G = o.cells = new Map(); for (let k = 0; k < R.length; k += ROW) { const g = ((R[k + 1] + R[k + 3]) / 2 / C16 | 0) * 64 + ((R[k] + R[k + 2]) / 2 / C16 | 0), l = G.get(g); l ? l.push(k) : G.set(g, [k]); } o.p = new Map(); }
  const i0 = Math.floor(x / C16), j0 = Math.floor(z / C16); for (let j = j0 - 2; j < j0 + 3; j++) for (let i = i0 - 2; i < i0 + 3; i++) { if (i < 0 || j < 0) continue; const l = o.cells.get(j * 64 + i); if (!l) continue; if (!near.on) { if (seen && solid.parent) near.want(seen, solid.parent); return; }
    for (const k of l) { let P = o.p.get(k); if (!P) o.p.set(k, P = pieces(R, k, t.X, t.Z)); for (const p of P) { const dx = p.m[12] - cp.x, dz = p.m[14] - cp.z, d2 = dx * dx + dz * dz; if (d2 > NEAR * NEAR) continue; M.fromArray(p.m); if (d2 > 9) { if (!ready) { ready = true; fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); } if (!inside(BAYS)) continue; } if (p.small) { const s = Math.min(1, (NEAR - Math.sqrt(d2)) / 2.5); if (p.y === undefined) p.y = models.at?.(p.m[12], p.m[14]) === 0 ? models.bump?.(p.m[12], p.m[14]) || 0 : 0; M.elements[13] += p.y; M.multiply(S.makeScale(s, s, s)); near.put(p.name, p.v, d2 < FINE * FINE ? 0 : 1, M); } else near.put(p.name, p.v, d2 < FINE * FINE ? 0 : 1, M, p.c); } } } } }
const BAYS = { h: 2.4, r: 1.9 }, HUNG = { h: 2.6, r: 1.6 }, FLAT = { h: .2, r: 2.4 };
/** once a frame, after every Lod */
function frame(cam) { extra(cam); near.rest(); nsh = fresh ? 0 : nsh; fresh = true; }
/** the dark patch under a thing (src/contact.js draws it) */
function shade(m, K, d) { if (fresh) { nsh = 0; fresh = false; } const e = m.elements, q = shades[nsh++] ??= [0, 0, 0, 0, 0, 0, 0], l = Math.hypot(e[0], e[2]) || 1; q[0] = e[12]; q[1] = e[14]; q[2] = e[0] / l; q[3] = e[2] / l; q[4] = K.hx; q[5] = K.hz; q[6] = K.dark * Math.min(1, (30 - d) / 8); }
function contact(put) { for (let i = 0; i < nsh; i++) { const q = shades[i]; if (q[6] > 0) put(...q); } for (const s of stains) { const d = Math.max(Math.abs(s[0] - cp.x), Math.abs(s[1] - cp.z)); if (d < 26) put(s[0], s[1], s[2], s[3], s[4], s[5], s[6] * Math.min(1, (26 - d) / 6)); } }
function put(b, own, n, geometry, m = M) { const u = b.userData; let s = own[n]; if (s === undefined) { if (u.free.length) s = u.free.pop(); else if (u.slots < CAP) { s = b.addInstance(geometry); u.slots++; } else return; own[n] = s; b.setVisibleAt(s, true); } else if (!b.getVisibleAt(s)) b.setVisibleAt(s, true); if (b.getGeometryIdAt(s) !== geometry) b.setGeometryIdAt(s, geometry); b.setMatrixAt(s, m); }
function rest(b, own, n) { while (own.length > n) { const s = own.pop(); b.setVisibleAt(s, false); b.userData.free.push(s); } b.visible = b.userData.slots > b.userData.free.length; }
