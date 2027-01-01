// Clipped hedges, flower beds and boulders out of ready-made models. Made by tools/props/plants.mjs, authors in public/props/LICENSES-plants.md. Fetched when the game runs, never before.
//  hedges    fences of kind 2: leaves round the box that city/ground.js draws, which stays as the dark inside, as the shadow and as all there is from 95 m on
//  beds      flower beds of OpenStreetMap (in plants.bin), a metre at a time, only on lawn and earth
//  boulders  the things named stone… of city/furniture.js; solid there already
// All three are one BatchedMesh: one draw, and one more for the shadow of the boulders. If the files do not come, the plain boxes stay. Bushes are trees of kind 4: src/trees.js.
import * as THREE from 'three'; import { print } from './print.js'; import { readPlants } from './plants-read.js'; import { sunShadow } from './light.js'; import { seat } from './city/height.js'; import FEET from './plants-feet.json' with { type: 'json' }; import { thin } from './small.js';
const CAP = 1900, STONES = 260/* the first places are the boulders': the shadow pass draws these and stops */, SOFT = new Set([0, 10, 11]), REACH = 230;
const hash = (a, b, k) => { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(k, 974634777); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

const geometry = (l, bands, scale = 1) => { const g = new THREE.BufferGeometry(), f = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(a, s)); f('position', scale === 1 ? l.pos : l.pos.map(v => v * scale), 3); f('normal', l.nor, 3); f('uv', l.uv, 2); f('aLeaf', l.leaf, 3); if (bands) { const b = new Float32Array(l.n * 4); for (let i = 0; i < l.n; i++) b.set(bands, i * 4); f('aBand', b, 4); const s = new Float32Array(l.n * 2); for (let i = 0; i < l.n; i++) { s[i * 2] = l.stone[i]; s[i * 2 + 1] = l.bloom[i]; } f('aStone', s, 2); } g.setIndex(new THREE.BufferAttribute(l.index, 1)); return g; };

/** flower beds as squares of about a metre: [{x, z, a, l, w, kind}], the same for everybody */
export function squares(beds) { const out = []; beds.forEach(P => { const n = P.length / 2; let A = 0, best = null; for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += P[i * 2] * P[j * 2 + 1] - P[j * 2] * P[i * 2 + 1]; }
  // the frame with the smallest box round the bed
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, l = Math.hypot(P[j * 2] - P[i * 2], P[j * 2 + 1] - P[i * 2 + 1]); if (l < .5) continue; const c = (P[j * 2] - P[i * 2]) / l, s = (P[j * 2 + 1] - P[i * 2 + 1]) / l, B = [1e9, -1e9, 1e9, -1e9]; for (let k = 0; k < n; k++) { const u = P[k * 2] * c + P[k * 2 + 1] * s, v = P[k * 2 + 1] * c - P[k * 2] * s; B[0] = Math.min(B[0], u); B[1] = Math.max(B[1], u); B[2] = Math.min(B[2], v); B[3] = Math.max(B[3], v); } const q = (B[1] - B[0]) * (B[3] - B[2]); if (!best || q < best.q) best = { q, c, s, B }; }
  if (!best || Math.abs(A) / 2 > 900/* a park is no flower bed */) return; const { c, s, B } = best, nu = Math.max(1, Math.round((B[1] - B[0]) / 1.05)), nv = Math.max(1, Math.round((B[3] - B[2]) / 1.05)), l = (B[1] - B[0]) / nu, w = (B[3] - B[2]) / nv, pick = hash(Math.round(P[0]), Math.round(P[1]), 81), main = pick < .55 ? 'petunia' : 'marigold';
  const inside = (x, z) => { let k = false; for (let i = 0, j = n - 1; i < n; j = i++) if ((P[i * 2 + 1] > z) !== (P[j * 2 + 1] > z) && x < (P[j * 2] - P[i * 2]) * (z - P[i * 2 + 1]) / (P[j * 2 + 1] - P[i * 2 + 1]) + P[i * 2]) k = !k; return k; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u = B[0] + (i + .5) * l, v = B[2] + (j + .5) * w, x = u * c - v * s, z = u * s + v * c; if (!inside(x, z)) continue; const rim = nu > 3 && nv > 3 && (!i || !j || i === nu - 1 || j === nv - 1); out.push({ x, z, a: Math.atan2(s, c), l, w, kind: rim && pick * 7 % 1 < .5 ? 'dusty' : main }); } }); return out; }

/** hedge line [height, x, z, x, z, …] in city metres → matrices of the pieces, exactly on the box of city/ground.js */
export function hedgeRow(f, X, Z, hy, put) { const h = f[0], n = (f.length - 1) / 2, P = i => [f[1 + i * 2], f[2 + i * 2]]; let ux0 = 0, uz0 = 0; const end = (x, z, y, ux, uz, s) => put('hedge_end', [ux * s, 0, uz * s, 0, 0, h, 0, 0, -uz * s, 0, ux * s, 0, x + X, y, z + Z, 1]); let open = null;
  for (let i = 0; i + 1 < n; i++) { const [ax, az] = P(i), [bx, bz] = P(i + 1), L = Math.hypot(bx - ax, bz - az); if (L < .15) continue; const ux = (bx - ax) / L, uz = (bz - az) / L, m = Math.max(1, Math.ceil(L / 16));
    if (!open || ux * ux0 + uz * uz0 < .94) { if (open) end(...open, ux0, uz0, 1); end(ax, az, hy(ax + X, az + Z), ux, uz, -1); }
    for (let k = 0; k < m; k++) { const x0 = ax + (bx - ax) * k / m, z0 = az + (bz - az) * k / m, x1 = ax + (bx - ax) * (k + 1) / m, z1 = az + (bz - az) * (k + 1) / m, y0 = hy(x0 + X, z0 + Z), y1 = hy(x1 + X, z1 + Z), l = L / m, q = Math.max(1, Math.round(l / 1.2)), s = l / q / 1.2, up = (y1 - y0) / l;
      for (let e = 0; e < q; e++) { const t = (e + .5) / q; put('hedge', [ux * s, up * s, uz * s, 0, 0, h, 0, 0, -uz, 0, ux, 0, x0 + (x1 - x0) * t + X, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + Z, 1]); } }
    ux0 = ux; uz0 = uz; open = [bx, bz, hy(bx + X, bz + Z)]; }
  if (open) end(...open, ux0, uz0, 1); }

/** P = readPlants(), map = its picture; exported for the checks in node */
export function build(P, map, { trees, q, hg }) {
  const kinds = Object.fromEntries(P.kinds.map(k => [k.name, k])), own = P.kinds.filter(k => k.bands), G = own.map(k => k.lods.map((l, i) => geometry(l, k.bands[i]))), all = G.flat(), mesh = new THREE.BatchedMesh(CAP, all.reduce((s, g) => s + g.attributes.position.count, 0), all.reduce((s, g) => s + g.index.count, 0), trees.leaves(map, 'shrub').batch);
  mesh.perObjectFrustumCulled = mesh.sortObjects = mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.name = 'plants'; mesh.castShadow = mesh.receiveShadow = true; mesh.renderOrder = -1; mesh.visible = false; own.forEach((k, i) => { k.ids = G[i].map(g => mesh.addGeometry(g)); k.r = Math.hypot(...k.hi.map((v, a) => Math.max(v, -k.lo[a]))); k.end = k.bands.at(-1)[3]; k.stone = k.name.startsWith('stone'); }); all.forEach(g => g.dispose());
  const free = [[], []]; for (let i = 0; i < CAP; i++) { const id = mesh.addInstance(own[0].ids[0]); mesh.setVisibleAt(id, false); free[i < STONES ? 0 : 1].push(id); } free.forEach(f => f.reverse()); let stones = 0, drawn = 0, near = 1/* how much of their distance hedges and flowers get */, short = false;
  // only the boulders throw a shadow, and only into the near cascade: hedges have the one of their box, flowers are too low
  const before = mesh.onBeforeShadow; mesh.onBeforeShadow = function (r, o, c, sc, ...a) { before.call(this, r, o, c, sc, ...a); this.userData.full = this._multiDrawCount; this._multiDrawCount = sc === sunShadow.s?._cameras[0] ? Math.min(stones, this._multiDrawCount) : 0; }; mesh.onAfterShadow = function () { this._multiDrawCount = this.userData.full; };
  const beds = new Map(); thin(mesh); for (const s of squares(P.beds)) { const k = Math.floor(s.x / 512) + '_' + Math.floor(s.z / 512); beds.has(k) || beds.set(k, []); beds.get(k).push(s); }
  const M = new THREE.Matrix4(), S = [0, 0], tiles = new Map(), hy = (x, z) => hg.y(x, z) + .13;
  const thing = (L, name, e) => { const k = kinds[name]; if (!k || !e.every(Number.isFinite)) return; const s = Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10])); L.push({ k, m: Float32Array.from(e), x: e[12], y: e[13], z: e[14], r: k.r * s, h: k.hi[1] * e[5], at: [-1, -1, -1] }); };
  /** all that stands on a tile, once its ground is known */
  function read(t) { const L = [], rocks = [], put = (n, e) => thing(L, n, e), X = t.X, Z = t.Z, sim = t.sim, up = t.y || hy/* the square of the cathedral knows its own soil: src/square/ground.js */; for (const f of sim.hedges || []) hedgeRow(f, X, Z, up, f.w ? (n, e) => { e[8] *= f.w / .86; e[10] *= f.w / .86; put(n, e); } : put);
    for (const o of sim.things || []) if (o[3].startsWith('stone') && kinds[o[3]]) { const x = o[0] + X, z = o[1] + Z; /* it leans with the slope, and a little deeper on a steep one */hg.slope(x, z, S); M.makeRotationY(o[2]).setPosition(x, .13 - Math.hypot(S[0], S[1]) * kinds[o[3]].r * .2, z); seat(hg, M.elements); put(o[3], M.elements); const B = FEET.kinds[o[3]].b[0]; rocks.push([x, z, Math.cos(o[2]), -Math.sin(o[2]), B[2], B[3]]); }
    for (const b of (sim.beds ? squares(sim.beds) : beds.get(t.k)) || []) { const c = Math.cos(b.a), s = Math.sin(b.a); let ok = true; for (const [u, v] of [[0, 0], [-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) if (!SOFT.has(q.at(b.x + u * b.l * c - v * b.w * s, b.z + u * b.l * s + v * b.w * c))) ok = false; if (!ok) continue; hg.slope(b.x, b.z, S); const turn = hash(Math.round(b.x), Math.round(b.z), 82) < .5 ? 1 : -1, l = b.l * turn, w = b.w * turn; put(b.kind, [c * l, (S[0] * c + S[1] * s) * l, s * l, 0, 0, .9 + .2 * hash(Math.round(b.x), Math.round(b.z), 83), 0, 0, -s * w, (S[1] * c - S[0] * s) * w, c * w, 0, b.x, up(b.x, b.z), b.z, 1]); }
    const B = { L, rocks, sim, x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }; for (const o of L) { B.x0 = Math.min(B.x0, o.x - o.r); B.x1 = Math.max(B.x1, o.x + o.r); B.z0 = Math.min(B.z0, o.z - o.r); B.z1 = Math.max(B.z1, o.z + o.r); } return B; }
  const hide = (o, l) => { const id = o.at[l]; if (id < 0) return; o.at[l] = -1; mesh.setVisibleAt(id, false); free[o.k.stone ? 0 : 1].push(id); if (o.k.stone) stones--; drawn--; }, clear = o => { for (let l = 0; l < 3; l++) hide(o, l); };
  const clearAll = L => { for (let i = 0; i < L.length; i++) clear(L[i]); };
  const show = (o, l) => { if (o.at[l] >= 0) return; const id = free[o.k.stone ? 0 : 1].pop(); if (id === undefined) { if (!o.k.stone) short = true; return; } o.at[l] = id; mesh.setGeometryIdAt(id, o.k.ids[l]); mesh.setMatrixAt(id, M.fromArray(o.m)); mesh.setVisibleAt(id, true); if (o.k.stone) stones++; drawn++; };
  const fr = new THREE.Frustum(), pv = new THREE.Matrix4(), sp = new THREE.Sphere(), eye = new THREE.Vector3(); let n = 0, owed = false, lx = 1e9, lz = 1e9, l8 = 0, l9 = 0, l10 = 0;
  /** town = tiles of city/index.js, V = horizon of the houses (visible.js) or null */
  function update(town, cam, V) { const E = cam.matrixWorld.elements, cx = E[12], cz = E[14]; let force = false;
    if (n++ % 15 === 0 || owed) { for (const [k, b] of tiles) if (town.get(k)?.sim !== b.sim) { clearAll(b.L); tiles.delete(k); force = true; }
      // one tile at a time, the one he is in first
      let next = null, dn = 1e9; for (const t of town.values()) if (t.sim && !tiles.has(t.k)) { const dx = (t.mid ? t.mid[0] : t.X + 256) - cx, dz = (t.mid ? t.mid[1] : t.Z + 256) - cz, d = Math.sqrt(dx * dx + dz * dz); if (d < dn) { dn = d; next = t; } } if (next) { tiles.set(next.k, read(next)); force = true; } owed = !!next && dn < 400/* what stands round him comes in the next frames, not a quarter of a second apart */; }
    // only when he has moved a metre, turned, or every sixth frame: what is near him is far beyond the reach of one frame late
    const mx = cx - lx, mz = cz - lz;
    if (!force && n % 6 !== 0 && mx * mx + mz * mz < 1 && Math.abs(E[8] - l8) + Math.abs(E[9] - l9) + Math.abs(E[10] - l10) < .025) return;
    lx = cx; lz = cz; l8 = E[8]; l9 = E[9]; l10 = E[10];
    eye.setFromMatrixPosition(cam.matrixWorld); fr.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    // a park with thousands of squares of flowers: the far ones go first, never those before the rider
    if (short) near = Math.max(.3, near * .93); else if (free[1].length > CAP * .3) near = Math.min(1, near * 1.004); short = false;
    const ex = eye.x, ez = eye.z, nearK = near;
    for (const b of tiles.values()) { const fx = b.x0 > ex ? b.x0 - ex : ex > b.x1 ? ex - b.x1 : 0, fz = b.z0 > ez ? b.z0 - ez : ez > b.z1 ? ez - b.z1 : 0, far = !b.L.length || fx * fx + fz * fz > REACH * REACH; if (far) { if (b.on) { b.on = false; clearAll(b.L); } continue; } b.on = true;
      const L = b.L;
      for (let i = 0; i < L.length; i++) { const o = L[i], ox = o.x - ex, oz = o.z - ez, d2 = ox * ox + oz * oz, lim = o.k.end * (o.k.stone ? 1 : nearK);
        if (d2 < lim * lim) { const d = Math.sqrt(d2); let ok = true; if (d > 6) { sp.center.set(o.x, o.y + o.h / 2, o.z); sp.radius = o.r + (o.k.stone ? 1.5 : .3); ok = fr.intersectsSphere(sp) && !(V && d > 12 && V.behind(o.x, o.z, o.r * 2, o.y + o.h + .3)); }
          const bands = o.k.bands; for (let l = 0; l < 3; l++) { const B = bands[l]; if (ok && d > B[0] - .5 && d < B[3] + .5) show(o, l); else hide(o, l); } }
        else for (let l = 0; l < 3; l++) hide(o, l); }
    }
    mesh.visible = drawn > 0; }
  /** the dark patch under every boulder, as under the cars (src/contact.js) */
  const contact = put => { for (const b of tiles.values()) if (b.on) for (const r of b.rocks) put(...r, .6); };
  return { mesh, update, contact, tiles, get stones() { return stones; }, get drawn() { return drawn; } }; }

/** fetches the files, makes texture and shaders beside the game, then shows it all */
export async function createPlants({ renderer, scene, cam, group, trees, q, hg }) {
  const r = await fetch(print('./props/plants.bin')); if (!r.ok) throw new Error('plants.bin ' + r.status); const P = await readPlants(await r.arrayBuffer()), b = await fetch('./props/' + P.picture); if (!b.ok) throw new Error(P.picture + ' ' + b.status);
  // straight into a bitmap: the browser must not multiply the colours with the clear parts
  const map = new THREE.Texture(await createImageBitmap(await b.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; map.needsUpdate = true; const p = build(P, map, { trees, q, hg });
  try { renderer.initTexture(map); await scene.userData.warmModels(cam, p.mesh); } catch (e) { console.warn('plants', e?.message); }
  group.add(p.mesh); return p; }
