// Ready-made street furniture: benches, bins, containers, shelters, park lamps, playgrounds, cabinets. Made by tools/props, authors in public/props/LICENSES.md.
// Nothing of it is needed at the start: the things built in code (vehicles.js, yards.js) stand there first, and stay if the files do not come. When the models are in, a Lod (lod.js)
// that has a `kind` stops drawing its own meshes and hands its places over: all kinds and levels of detail together are one BatchedMesh, the panes of the shelters and kiosks a second one.
import * as THREE from 'three'; import { print } from './print.js'; import { readProps } from './props-read.js';
const KIND = new WeakMap();
/** marks the parts of a thing built in code: which models take its place */
export const wants = (parts, kind) => { KIND.set(parts[0].geometry, kind); return parts; };
export const kindOf = parts => parts.kind || KIND.get(parts[0]?.geometry) || '';
const hash = (a, b, k) => { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
/** the same bench all along an alley, another one in the next park */
const CHOICE = { bench: [70, ['bench_iron', 'bench_cast', 'bench_iron']], bin: [70, ['bin_stone', 'bin']], stop: [420, ['stop', 'stop', 'stop_blue']], lamp: [1e6, ['lamp']], things: [1e6, []] };
// metres: from here the middle level, from here the far one, from here nothing
const FAR = { bench: [15, 38, 130], bin: [13, 32, 100], stop: [24, 60, 260], lamp: [18, 45, 230], things: [16, 42, 150] }, CAP = 1400;
export const models = { on: false, ver: 0, load, draw, mesh: null };
let asked = false, seen = null, solid = null, glass = null, ids = null;

function load(lod) { if (!lod.hook) { lod.hook = true; for (const s of lod.sets) for (const m of s.ms) m.onBeforeRender = (r, sc, c) => { seen = [r, sc, c]; }; }
  if (asked || typeof document === 'undefined' || !document.body?.classList?.contains('ready')) return; asked = true;
  go(lod).catch(e => console.warn('street furniture stays as built in code:', e?.message || e)); }
async function go(lod) {
  const r = await fetch(print('./props/props.bin')); if (!r.ok) throw new Error('props.bin ' + r.status); const P = await readProps(await r.arrayBuffer()), map = await new THREE.TextureLoader().loadAsync('./props/' + P.picture);
  map.colorSpace = THREE.SRGBColorSpace; map.flipY = false; map.anisotropy = 8; map.needsUpdate = true; build(P, map);
  // the shaders are made beside the game, not in the frame that first needs them
  if (seen) try { const [r, s, c] = seen; r.initTexture(map); await Promise.race([Promise.all([r.compileAsync(solid, c, s), r.compileAsync(glass, c, s)]), new Promise(f => setTimeout(f, 6000))]); } catch (e) { console.warn('props', e?.message); }
  let top = lod.group; while (top.parent) top = top.parent; top.add(solid, glass); models.on = true; models.ver++; }

/** one buffer for every kind and level; exported for the checks in node */
export function build(P, map = null) {
  const geo = (p, l, tint) => { const re = new Map(), ix = p.lods[l], I = new Uint16Array(ix.length); ix.forEach((v, i) => { let k = re.get(v); if (k === undefined) re.set(v, k = re.size); I[i] = k; });
    const n = re.size, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), uv = new Uint16Array(n * 2), a = new Float32Array(n * (tint ? 4 : 1)); for (const [v, k] of re) { pos.set(p.pos.subarray(v * 3, v * 3 + 3), k * 3); nor.set(p.nor.subarray(v * 4, v * 4 + 3), k * 4); uv.set(p.uv.subarray(v * 2, v * 2 + 2), k * 2); if (tint) a.set([...tint[0], tint[1]], k * 4); else a[k] = p.nor[v * 4 + 3] / 127; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true)); g.setAttribute('aM', new THREE.BufferAttribute(a, tint ? 4 : 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const make = (part, mat) => { const G = P.kinds.map(k => k[part] && [0, 1, 2].map(l => geo(k[part], l, part === 'glass' && k.tint))), all = G.filter(Boolean).flat(), m = new THREE.BatchedMesh(CAP, all.reduce((s, g) => s + g.attributes.position.count, 0), all.reduce((s, g) => s + g.index.count, 0), mat);
    m.perObjectFrustumCulled = m.sortObjects = m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = 'props'; const id = G.map(L => L && L.map(g => m.addGeometry(g))); all.forEach(g => g.dispose()); m.userData = { slots: 0, free: [] }; return [m, id]; };
  const [s, si] = make('solid', paint(map)), [g, gi] = make('glass', pane(map)); solid = s; glass = g; solid.castShadow = solid.receiveShadow = glass.receiveShadow = true; glass.renderOrder = 2; models.mesh = [solid, glass];
  ids = Object.fromEntries(P.kinds.map((k, i) => [k.name, { s: si[i], g: gi[i], r: Math.hypot(...k.hi.map((v, q) => Math.max(v, -k.lo[q]))), h: k.hi[1] }])); return ids; }

/** the common picture; dust and splashes at the foot, bleached and stained a little differently at every place, so that a row does not look cast from one mould */
function paint(map) { const m = new THREE.MeshStandardMaterial({ map, roughness: .8, metalness: 0 });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aM;varying float vM;varying vec3 vOb,vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;vOb=position;vAt=batchingMatrix[3].xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vM;varying vec3 vOb,vAt;float pH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float pN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pH(i),pH(i+vec2(1,0)),f.x),mix(pH(i+vec2(0,1)),pH(i+vec2(1,1)),f.x),f.y);}')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat pD=0.;{float a=pH(floor(vAt.xz*2.)+.5),n=.6*pN(vec2(vOb.x+vOb.z,vOb.y)*5.+a*40.)+.4*pN(vec2(vOb.x-vOb.z,vOb.y)*17.);float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l),.22*a)*(.84+.24*fract(a*7.3))*(.86+.28*n);pD=clamp(smoothstep(.45,0.,vOb.y)*(.25+.75*n),0.,1.)*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.195,.145),pD);}')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(vM,.3,1.),.95,pD);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vM<.05)totalEmissiveRadiance+=vec3(1.,.761,.418)*.25;'); };
  m.customProgramCacheKey = () => 'props-1'; return m; }
function pane(map) { const m = new THREE.MeshStandardMaterial({ map, roughness: .1, metalness: 0, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aM;varying vec4 vM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vM;').replace('#include <color_fragment>', 'diffuseColor=vec4(mix(diffuseColor.rgb,vM.rgb,.6),vM.a);'); };
  m.customProgramCacheKey = () => 'props-pane-1'; return m; }

const M = new THREE.Matrix4(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sp = new THREE.Sphere(), cp = new THREE.Vector3(), I4 = new THREE.Matrix4();
/** the places of one Lod for this picture. V = horizon of the houses */
function draw(lod, cam, V) {
  const k = lod.kind, [cell, names] = CHOICE[k], [d1, d2, d3] = FAR[k], own = lod.own ??= { s: [], g: [] }, W = lod.group.matrixWorld, flat = W.equals(I4); cam.getWorldPosition(cp); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let ns = 0, ng = 0;
  for (let i = 0; i < lod.n; i++) { const o = i * 16, x = lod.m[o + 12], z = lod.m[o + 14], d = Math.hypot(x - cp.x, z - cp.z); if (d > d3) continue; const name = lod.k?.[i] || names[names.length > 1 ? hash(Math.floor(x / cell), Math.floor(z / cell), 5) * names.length | 0 : 0], K = ids[name]; if (!K) continue;
    M.fromArray(lod.m, o); if (lod.o.seat) lod.o.seat(M.elements, 0); else if (!flat) M.premultiply(W); if (d > 28) { sp.center.set(M.elements[12], M.elements[13] + K.h / 2, M.elements[14]); sp.radius = K.r + 1; if (!fr.intersectsSphere(sp) || V && V.behind(x, z, K.r * 2, sp.center.y + K.h / 2 + .3)) continue; }
    const l = d < d1 ? 0 : d < d2 ? 1 : 2; if (K.s) put(solid, own.s, ns++, K.s[l]); if (K.g) put(glass, own.g, ng++, K.g[l]); }
  rest(solid, own.s, ns); rest(glass, own.g, ng); }
function put(b, own, n, geometry) { const u = b.userData; let s = own[n]; if (s === undefined) { if (u.free.length) s = u.free.pop(); else if (u.slots < CAP) { s = b.addInstance(geometry); u.slots++; } else return; own[n] = s; b.setVisibleAt(s, true); } else if (!b.getVisibleAt(s)) b.setVisibleAt(s, true); if (b.getGeometryIdAt(s) !== geometry) b.setGeometryIdAt(s, geometry); b.setMatrixAt(s, M); }
function rest(b, own, n) { while (own.length > n) { const s = own.pop(); b.setVisibleAt(s, false); b.userData.free.push(s); } b.visible = b.userData.slots > b.userData.free.length; }
