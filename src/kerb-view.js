// The stones of kerbs, ditches, steps and wall caps near the eye (kerb.js): one mesh, one draw. Cells of 8 m are made one after the other, kept, and put together when one comes or goes.
// The bars that are drawn from afar leave room only as far as every cell round the eye is really there (kerbing.uKerb), and beyond KFADE the stones lie exactly on the bars.
import * as THREE from 'three'; import { KCELL, KNEAR, KFADE, OFF, kerbing, stonesIn } from './kerb.js';
const NORMALS = THREE.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale*mix(1.,.10,step(.02,vT.w));'); // steps are cast in smooth boards
const MEAN = [.482, .482, .482];                                                       // the picture Concrete034 on the whole, linear
/** conc: the material of the bars */
export function kerbMaterial(conc) {
  const m = new THREE.MeshStandardMaterial({ map: conc.map, normalMap: conc.normalMap, color: conc.color, roughness: conc.roughness, side: THREE.DoubleSide, flatShading: true }); m.normalScale.copy(conc.normalScale); m.customProgramCacheKey = () => 'kerb-stones';
  m.onBeforeCompile = s => { s.uniforms.uKerb = kerbing.uKerb;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aOff,aTint;uniform vec3 uKerb;varying vec4 vT;varying float vK;').replace('#include <begin_vertex>', `vec3 transformed=position;vK=1.-smoothstep(${KFADE.map(v => v.toFixed(1)).join()},distance(position.xz+modelMatrix[3].xz,uKerb.xy));transformed+=aOff.xyz*${OFF}*vK;vT=aTint;`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', NORMALS);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vT;varying float vK;').replace('#include <color_fragment>', `#include <color_fragment>
 {vec3 q=diffuseColor.rgb;/* steps are of the paler concrete of the houses, the picture gives them only its grain */q=mix(q,vec3(1.024,1.,.94)*vT.w*mix(vec3(1.),q/(diffuse*vec3(${MEAN.join()})),.16*vK),step(.02,vT.w));
 q*=mix(1.,vT.x*1.594,vK);/* a gap of a centimetre lies in its own shade, no shadow map sees that */float j=smoothstep(.04,.38,vT.y)*vK;diffuseColor.rgb=mix(q,mix(vec3(.066,.055,.038),vec3(.042,.05,.018),vT.z/max(vT.y,.01)),j*.92);}`); };
  return m; }
/** fieldAt(x, z) → what packEdges() made for that place, or null; hg: heights of the terrain; centreHg: those of the old centre */
/** the stones, or whatever else is made cell by cell: src/edges-view.js draws the soil beside them the same way */
const STONES = { name: 'kerbs', make: stonesIn, size: { pos: 3, off: 4, uv: 2, tint: 4 }, names: { pos: 'position', off: 'aOff', uv: 'uv', tint: 'aTint' }, type: { pos: Float32Array, off: Int8Array, uv: Float32Array, tint: Uint8Array }, U: kerbing.uKerb, near: KNEAR };
export function createKerbView({ fieldAt, yAt, material, group, what = STONES }) {
  const g = new THREE.BufferGeometry(), A = {}, { size: SZ, names: NAME, type: C, near: NEAR } = what, END = NEAR - 1; let room = 0, roomI = 0;
  const grow = (n, i) => { if (n > room) { room = Math.ceil(n * 1.4 / 4096) * 4096; for (const k in SZ) g.setAttribute(NAME[k], A[k] = new THREE.BufferAttribute(new C[k](room * SZ[k]), SZ[k], C[k].BYTES_PER_ELEMENT === 1).setUsage(THREE.DynamicDrawUsage)); } if (i > roomI) { roomI = Math.ceil(i * 1.4 / 8192) * 8192; g.setIndex(A.idx = new THREE.BufferAttribute(new Uint32Array(roomI), 1).setUsage(THREE.DynamicDrawUsage)); } };
  grow(4096, 8192); g.setDrawRange(0, 0); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const m = new THREE.Mesh(g, material); m.name = what.name; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.visible = false; group.add(m);
  const have = new Map(), O = { x: 0, z: 0, set: false }, last = { x: 1e9, z: 1e9, i: 1e9, j: 1e9 }, eye = new THREE.Vector3(), stat = { cells: 0, tris: 0, ms: 0 }; let dirty = false, full = false, ver = -1;
  return { mesh: m, stat, have,
    /** once a frame; version: changes when tiles come or go; ms: how long new cells may take */
    update(cam, version, ms = .5, all = false) { const t0 = performance.now(), e = eye.setFromMatrixPosition(cam.matrixWorld), U = what.U.value; all ||= Math.hypot(e.x - last.x, e.z - last.z) > 12; last.x = e.x; last.z = e.z; U.x = e.x; U.y = e.z;
      if (!O.set || Math.hypot(e.x - O.x, e.z - O.z) > 900) { have.clear(); dirty = true; full = false; O.set = true; O.x = Math.round(e.x / 512) * 512; O.z = Math.round(e.z / 512) * 512; m.matrix.makeTranslation(O.x, 0, O.z); m.matrixWorldNeedsUpdate = true; }
      const far = (i, j) => Math.hypot(Math.max(i * KCELL - e.x, 0, e.x - (i + 1) * KCELL), Math.max(j * KCELL - e.z, 0, e.z - (j + 1) * KCELL)), ci = Math.floor(e.x / 2), cj = Math.floor(e.z / 2);
      // nothing to look for while he stays on the same two metres and everything is there
      if (!full || ver !== version || ci !== last.i || cj !== last.j) { last.i = ci; last.j = cj; ver = version; const at = (i, j) => fieldAt(i * KCELL + 4, j * KCELL + 4), want = [];
        for (const [k, b] of have) if (far(b.i, b.j) > NEAR + 5 || b.f !== at(b.i, b.j)) { have.delete(k); if (b.B) dirty = true; }
        for (let j = Math.floor((e.z - NEAR - 2) / KCELL); j <= (e.z + NEAR + 2) / KCELL; j++) for (let i = Math.floor((e.x - NEAR - 2) / KCELL); i <= (e.x + NEAR + 2) / KCELL; i++) { const d = far(i, j); if (d < NEAR + 2 && !have.has(i * 65536 + j)) want.push([d, i, j]); } want.sort((a, b) => a[0] - b[0]); let r = END, k = 0;
        for (; k < want.length; k++) { const [, i, j] = want[k], f = at(i, j), B = f ? what.make(f, i, j, yAt(i * KCELL + 4, j * KCELL + 4), O.x, O.z) : null; have.set(i * 65536 + j, { i, j, f, B }); if (B) dirty = true; if (!all && performance.now() - t0 > ms) { k++; break; } }
        full = k >= want.length; if (!full) r = Math.min(r, want[k][0] - .3); U.z = Math.max(0, r); }
      else U.z = END;
      if (dirty) { dirty = false; let n = 0, c = 0; for (const { B } of have.values()) if (B) { n += B.n; c += B.idx.length; } grow(n, c); n = c = 0; const I = A.idx.array; for (const { B } of have.values()) if (B) { for (const k in SZ) A[k].array.set(B[k], n * SZ[k]); for (let q = 0; q < B.idx.length; q++) I[c + q] = B.idx[q] + n; n += B.n; c += B.idx.length; } for (const k in SZ) { A[k].clearUpdateRanges(); A[k].addUpdateRange(0, n * SZ[k]); A[k].needsUpdate = true; } A.idx.clearUpdateRanges(); A.idx.addUpdateRange(0, c); A.idx.needsUpdate = true; g.setDrawRange(0, c); m.visible = c > 0; stat.tris = c / 3; }
      stat.cells = have.size; stat.ms += (performance.now() - t0 - stat.ms) * .05; } };
}
