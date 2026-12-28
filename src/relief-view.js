// The near ground with its relief (relief.js): one mesh of 8 x 8 m pieces round the eye, a grid of 25 cm with tufts and clods, instead of the flat sheet that lies there. The sheet stays
// where it was: a small map of cells (tCut) tells its material what to leave out, and only where a neighbour on every side is drawn here too, so no gap can open.
// Farther than FADE the relief has sunk into the level of the sheet, there a piece comes or goes unseen. One draw (the pieces in the picture in one multi-draw), no shadow pass.
import * as THREE from 'three'; import { BLOCK, M, FADE, createRelief } from './relief.js';
const GROUND = 60, GRASS = 26, NEAR = FADE[1] + 3, TUFT = 13, CUT = 384;                 // pieces with and without grass that have room; how far they reach; cells of the map (96 m)
const wrap = (v, n) => ((v % n) + n) % n;
/** uniforms for the material of the flat sheet */
export const cutting = { tCut: { value: null }, uEye: { value: new THREE.Vector3(1e6, 0, 1e6) } };
/** what the flat sheet leaves out */
export const CUTOUT = `if(max(abs(vG.x-uEye.x),abs(vG.y-uEye.z))<${(CUT / 8 - 3).toFixed(1)}&&texelFetch(tCut,ivec2(mod(floor(vG*4.),${CUT}.)),0).r>.5)discard;`;
/** src: a ground material of city/view.js (onTile) → the same with the relief in the vertex shader */
export function reliefMaterial(src) {
  const m = src.clone(), old = src.onBeforeCompile; m.side = THREE.DoubleSide; m.customProgramCacheKey = () => 'relief-soft'; m.onBeforeCompile = (s, r) => { old.call(src, s, r); s.uniforms.uEye = cutting.uEye;
    const f = FADE.map(v => v.toFixed(1)).join();
    s.vertexShader = 'attribute vec3 aRise;attribute vec4 aMark;uniform vec3 uEye;varying vec4 vMark;varying vec2 vRise;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `float rk=1.-smoothstep(${f},distance(position.xz+modelMatrix[3].xz,uEye.xz));vec3 objectNormal=normalize(vec3(normal.x-aRise.y*rk*normal.y,normal.y,normal.z-aRise.z*rk*normal.y));vMark=aMark;vRise=vec2(rk,aRise.x);`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=aRise.x*rk;');
    s.fragmentShader = 'varying vec4 vMark;varying vec2 vRise;\n' + s.fragmentShader.replace(CUTOUT, '')
      // what is bare here lies lower, so it is not up to the noise of the picture alone
      .replace('float th=fbm(vG*.13)*.85+', 'float th=mix(fbm(vG*.13)*.85,.30+.62*vMark.x,vRise.x)+')
      // blades: dark at the root, light at the tip, straw or still green; hollows see less of the sky
      .replace('/*BLADES*/', 'if(vMark.y>.004)diffuseColor.rgb=mix(vec3(.27,.225,.125),vec3(.125,.15,.058),vMark.z)*(.42+.85*vMark.y);diffuseColor.rgb*=1.+vRise.x*clamp(vRise.y*2.6,-.3,.14);')
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
  return m;
}
/** relief: createRelief(q); hg: heights; material: reliefMaterial(…) */
export function createReliefView({ relief, q, hg, material, group }) {
  const V = GROUND * relief.bare + GRASS * relief.corners, I = GROUND * relief.bareIndices + GRASS * relief.indices, g = new THREE.BufferGeometry(), at = {};
  const put = (n, k, a, s, norm = false) => { at[k] = new THREE.BufferAttribute(a, s, norm).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, at[k]); };
  put('position', 'pos', new Float32Array(V * 3), 3); put('normal', 'nor', new Int8Array(V * 4), 4, true); put('aRise', 'rise', new Float32Array(V * 3), 3); put('aMark', 'mark', new Uint8Array(V * 4), 4, true); put('aS', 'mix', new Uint8Array(V * 4), 4, true); g.setIndex(at.idx = new THREE.BufferAttribute(new Uint32Array(I), 1).setUsage(THREE.DynamicDrawUsage)); g.setDrawRange(0, 0); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const m = new THREE.Mesh(g, material); m.name = 'relief'; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; group.add(m);
  // rooms: [first corner, first index]; the big ones have space for grass
  const free = [[], []]; for (let k = GROUND - 1; k >= 0; k--) free[0].push([k * relief.bare, k * relief.bareIndices, 0]); for (let k = GRASS - 1; k >= 0; k--) free[1].push([GROUND * relief.bare + k * relief.corners, GROUND * relief.bareIndices + k * relief.indices, 1]);
  const cut = new THREE.DataTexture(new Uint8Array(CUT * CUT), CUT, CUT, THREE.RedFormat); cut.minFilter = cut.magFilter = THREE.NearestFilter; cut.generateMipmaps = false; cut.unpackAlignment = 1; cut.needsUpdate = true; cutting.tCut.value = cut;
  const have = new Map(), O = { x: 0, z: 0, set: false }, box = new THREE.Box3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), S = { n: 0, s: new Int32Array(GROUND + GRASS), b: new Int32Array(GROUND + GRASS), c: new Int32Array(GROUND + GRASS) }, stat = { blocks: 0, tris: 0, ms: 0, worst: 0 }; let md;
  const tileAt = (i, j) => q.get(i * BLOCK + 4, j * BLOCK + 4); // a piece lives as long as the data of its tile
  const hole = (b, on) => { const D = cut.image.data; for (let v = 0; v < M; v++) { const o = wrap(b.j * M + v, CUT) * CUT; for (let u = 0; u < M; u++) D[o + wrap(b.i * M + u, CUT)] = on && b.cut[v * M + u] ? 255 : 0; } cut.needsUpdate = true; };
  function drop(k) { const b = have.get(k); have.delete(k); if (b.room) { free[b.room[2]].push(b.room); hole(b, false); } }
  function make(i, j, k, grass) { const L = free[grass ? 1 : 0]; if (!L.length) return false; const B = relief.block(i, j, hg, O.x, O.z, grass); if (!B) { have.set(k, { i, j, t: tileAt(i, j), room: null, grass: true }); return true; } const room = L.pop(), [v0, i0] = room;
    for (const [n, s] of [['pos', 3], ['nor', 4], ['rise', 3], ['mark', 4], ['mix', 4]]) { at[n].array.set(B[n].subarray(0, B.n * s), v0 * s); at[n].addUpdateRange(v0 * s, B.n * s); at[n].needsUpdate = true; } const A = at.idx.array; for (let e = 0; e < B.all; e++) A[i0 + e] = B.idx[e] + v0; at.idx.addUpdateRange(i0, B.all); at.idx.needsUpdate = true;
    let lo = 1e9, hi = -1e9; for (let e = 1; e < relief.bare * 3; e += 3) { lo = Math.min(lo, B.pos[e]); hi = Math.max(hi, B.pos[e]); } const b = { i, j, t: tileAt(i, j), room, grass, cut: B.cut, ground: B.ground, all: B.all, box: new THREE.Box3(new THREE.Vector3(i * BLOCK, lo - .2, j * BLOCK), new THREE.Vector3((i + 1) * BLOCK, hi + .3, (j + 1) * BLOCK)) }; have.set(k, b); hole(b, true); return true; }
  m.onBeforeRender = r => { md ??= r.getContext().getExtension('WEBGL_multi_draw'); };
  m.onAfterRender = r => { if (S.n < 2) return; const gl = r.getContext(); if (md) md.multiDrawElementsWEBGL(gl.TRIANGLES, S.c, 1, gl.UNSIGNED_INT, S.b, 1, S.n - 1); else for (let k = 1; k < S.n; k++) gl.drawElements(gl.TRIANGLES, S.c[k], gl.UNSIGNED_INT, S.b[k]); let t = 0; for (let k = 1; k < S.n; k++) t += S.c[k]; r.info.update(t, gl.TRIANGLES, 1); };
  return { mesh: m, stat, have,
    /** once a frame. ms: how long new pieces may take */
    update(cam, ms = 1.1, all = false) { const t0 = performance.now(), e = cutting.uEye.value.setFromMatrixPosition(cam.matrixWorld);
      if (!O.set || Math.hypot(e.x - O.x, e.z - O.z) > 900) { for (const k of [...have.keys()]) drop(k); O.set = true; O.x = Math.round(e.x / 512) * 512; O.z = Math.round(e.z / 512) * 512; m.matrix.makeTranslation(O.x, 0, O.z); m.matrixWorldNeedsUpdate = true; }
      const far = (i, j) => Math.hypot(Math.max(i * BLOCK - e.x, 0, e.x - (i + 1) * BLOCK), Math.max(j * BLOCK - e.z, 0, e.z - (j + 1) * BLOCK));
      for (const [k, b] of have) { const d = far(b.i, b.j); if (d > NEAR + 4 || b.room && b.grass && d > TUFT + 5 || b.t !== tileAt(b.i, b.j)) drop(k); }
      const want = []; for (let j = Math.floor((e.z - NEAR) / BLOCK); j <= (e.z + NEAR) / BLOCK; j++) for (let i = Math.floor((e.x - NEAR) / BLOCK); i <= (e.x + NEAR) / BLOCK; i++) { const d = far(i, j); if (d > NEAR) continue; const k = i * 65536 + j, b = have.get(k), grass = d < TUFT; if (b && (b.grass || !grass)) continue; want.push([d, i, j, k, grass, !!b]); } want.sort((a, b) => a[0] - b[0]);
      for (const [, i, j, k, grass, old] of want) { if (old) drop(k); make(i, j, k, grass); if (!all && performance.now() - t0 > ms) break; }
      fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); S.n = 0; let tris = 0; for (const b of have.values()) if (b.room && fr.intersectsBox(b.box)) { const c = b.grass && far(b.i, b.j) < TUFT + 2 ? b.all : b.ground; S.s[S.n] = b.room[1]; S.b[S.n] = b.room[1] * 4; S.c[S.n++] = c; tris += c / 3; }
      m.visible = S.n > 0; g.setDrawRange(S.s[0], S.n ? S.c[0] : 0); stat.blocks = have.size; stat.tris = tris; const t = performance.now() - t0; stat.ms += (t - stat.ms) * .05; stat.worst = Math.max(stat.worst * .995, t); } };
}
export { createRelief };
