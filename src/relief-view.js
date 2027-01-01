// The near ground with its relief (relief.js): one mesh of 8 x 8 m pieces round the eye on a grid of 25 cm instead of the flat sheet that lies there. The sheet stays
// where it was: a small map of cells (tCut) tells its material what to leave out: only cells whose eight neighbours are drawn here too, by this piece or by the one next to it that is
// really there. So the sheet always reaches a cell under the relief and no gap can open; when a piece comes or goes, the borders of those round it are reckoned again.
// Farther than FADE the relief has sunk into the level of the sheet, there a piece comes or goes unseen. One draw (the pieces in the picture in one multi-draw), no shadow pass.
// On it stands grass, a second draw: tufts that the graphics card sets by itself in front of the eye, by a small map of height, edge and bare earth (tField).
import * as THREE from 'three'; import { TNOISE, GROUND_NOISE, GROUND_DEN } from './ground.js'; import { cutting, CUTOUT, CUT, FIELD } from './relief-cut.js'; import { BLOCK, M, FADE, createRelief } from './relief.js';
const ROOMS = 64, NEAR = FADE[1] + 3;                                                  // pieces that have room; how far they reach
const PATCH = [10, 21], TUFTS = [6300, 4200], BLADES = 5;                              // the grass: sides of the two squares in front of the eye, tufts in each, blades of a tuft
const AHEAD = PATCH[1] / 2 - 1.6;                                                      // metres from the eye to the middle of the big square, and of tField
const wrap = (v, n) => ((v % n) + n) % n;
const DEN = { t: { value: null }, b: { value: null }, city: null };                     // dirt and wear: the centre has a picture of its own
const ONESIDE = THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0');
/** in the vertex shader of the near ground: how deep a corner lies in the shadow of the bumps towards the sun (six steps over 2.2 m, by the map of the grass, so only where that map is) */
const SHADE = `{vec2 p=position.xz+modelMatrix[3].xz,sd=uWx[9].xz;float sl=length(sd),tn=uWx[9].y/max(sl,.05);if(tn>.02&&tn<.6&&max(abs(p.x-uEye.x-uAhead.x*${AHEAD.toFixed(1)}),abs(p.y-uEye.z-uAhead.y*${AHEAD.toFixed(1)}))<11.){sd/=sl;float m=0.;for(int i=1;i<7;i++){float d=.13*float(i)+.04*float(i*i);ivec2 c=ivec2(mod(floor((p+sd*d)*4.+.5),${FIELD}.));m=max(m,texelFetch(tField,c,0).w-aRise.x-d*tn);}vRise.z=smoothstep(.0,.035,m)*vRise.x*smoothstep(.6,.35,tn);}}`;
/** src: a ground material of city/view.js (onTile) → the same with the relief in the vertex shader */
export function reliefMaterial(src) {
  const m = src.clone(), old = src.onBeforeCompile; m.side = THREE.DoubleSide; m.normalScale.set(.42, .42); /* the blades are real here, their picture under a low sun was only noise */ m.customProgramCacheKey = () => 'relief-soft'; m.onBeforeCompile = (s, r) => { old.call(src, s, r); Object.assign(s.uniforms, cutting); DEN.city ??= { t: s.uniforms.tDen, b: s.uniforms.uDen }; DEN.t.value ??= DEN.city.t.value; DEN.b.value ??= DEN.city.b.value; /* it may be drawn before the first update() */ s.uniforms.tDen = DEN.t; s.uniforms.uDen = DEN.b;
    s.vertexShader = 'attribute vec3 aRise;attribute vec4 aMark;uniform vec3 uEye;uniform vec2 uAhead;uniform highp sampler2D tField;varying vec3 vMark;varying vec3 vRise;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `float rk=1.-smoothstep(${FADE.map(v => v.toFixed(1)).join()},distance(position.xz+modelMatrix[3].xz,uEye.xz));vec3 objectNormal=normalize(vec3(normal.x-2.2*aRise.y*rk*normal.y,normal.y,normal.z-2.2*aRise.z*rk*normal.y));vMark=aMark.xyz;vRise=vec3(rk*aMark.y,aRise.x,0.);${SHADE}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=aRise.x*rk;');
    s.fragmentShader = 'varying vec3 vMark;varying vec3 vRise;\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps).replace(CUTOUT, '').replace('uniform vec3 uEye;', '')
      // what is bare here lies lower, so it is not up to the noise of the picture alone
      .replace('float th=fbm(vG*.13)*.85+', 'float ba=smoothstep(.28,.72,vMark.x+.9*(fbm(vG*1.1+20.)-.5)+.42*(vn(vG*4.3)-.5)+.24*(vn(vG*12.)-.5));/* the turf ends in tongues and islands */float th=mix(fbm(vG*.13)*.85,.30+.62*ba,vRise.x)+')
      // hollows see less of the sky and keep the water: darker and greener; humps are dry
      .replace('/*LOW*/', '{float ow=max(d,smoothstep(.3,.5,wr)),h=vRise.x*clamp(vRise.y*11.,-1.,1.)*(1.-.8*ow);diffuseColor.rgb*=mix(vec3(1.),h<0.?vec3(.60,.72,.60):vec3(1.20,1.12,1.),abs(h))*(1.-.6*vRise.z*(1.-.5*ow));'
        // round trunks it is dark and loose, elsewhere hard, dusty and full of small stones, most of them where the turf begins
        + 'diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.70,.67),vRise.x*vMark.z*d);float ps=max(length(dFdx(vG)),length(dFdy(vG))),nb=vRise.x*d*(1.-smoothstep(.008,.03,ps));if(nb>.02){vec2 sg=vG*24.,si=floor(sg);float sh=h21(mod(si,289.)+3.);vec2 so2=sg-si-.5-(vec2(fract(sh*37.),fract(sh*91.))-.5)*.5;float st=step(.90-.12*ba*(1.-ba)*4.,sh)*(1.-smoothstep(.16,.30,length(so2*vec2(1.,1.+.8*fract(sh*13.)))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.7+.7*fract(sh*53.)),st*nb*(1.-.7*vMark.z));}}')
      .replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale*mix(1.905,1.,vRise.x);').replace('#include <normal_fragment_begin>', ONESIDE); };
  return m;
}
/** grass: every tuft has its place in a square that repeats; the one copy in front of the eye is drawn. How high, how thick and which colour it is, the place in the world decides */
function grass() {
  const n = TUFTS[0] + TUFTS[1], g = new THREE.InstancedBufferGeometry(), P = new Float32Array(BLADES * 9), a = new Float32Array(n * 4); let sd = 7; const R = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let b = 0; b < BLADES; b++) for (let c = 0; c < 3; c++) P.set([b, c === 2 ? 0 : c * 2 - 1, c === 2 ? 1 : 0], b * 9 + c * 3); for (let k = 0; k < n * 4; k++) a[k] = R();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aT', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const m = new THREE.MeshStandardMaterial({ roughness: .95, side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'relief-grass'; m.onBeforeCompile = s => { Object.assign(s.uniforms, cutting, { tNo: GROUND_NOISE });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aT;uniform highp sampler2D tField;uniform vec3 uEye;uniform vec2 uAhead;varying vec4 vB;
vec4 fieldAt(vec2 p){p*=4.;vec2 f=fract(p);ivec2 i=ivec2(mod(floor(p),${FIELD}.)),j=(i+1)&${FIELD - 1};return mix(mix(texelFetch(tField,i,0),texelFetch(tField,ivec2(j.x,i.y),0),f.x),mix(texelFetch(tField,ivec2(i.x,j.y),0),texelFetch(tField,j,0),f.x),f.y);}
${TNOISE}`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      .replace('#include <begin_vertex>', `bool wide=gl_InstanceID>=${TUFTS[0]};float T=wide?${PATCH[1]}.:${PATCH[0]}.;vec2 mid=uEye.xz+uAhead*(T*.5-1.6),q=mod(aT.xy*T-mid,T)-T*.5,w=q+mid;vec4 F=fieldAt(w);vec3 transformed=vec3(w.x,-1e4,w.y);vB=vec4(0.);
 float dc=distance(w,uEye.xz),edge=max(abs(q.x),abs(q.y));
 // it runs out over a third of its square; the thin wide blades of the big square carry on where the dense small one ends
 float k=smoothstep(T*.5,T*.5-(wide?6.:3.),edge)*(wide?smoothstep(3.5,8.,dc):1.);
 if(k>0.&&F.y>.2&&F.x>-9e3){/* the stone, the soil behind it and the grass in it belong to src/edges.js */float h0=h21(floor(aT.zw*911.)+3.),h1=fract(h0*57.),clump=vn(w/1.9+5.),wild=vn(w/13.+3.),edgy=1.-smoothstep(.2,.55,F.y);
  float rim=smoothstep(.12,.35,F.z)*(1.-smoothstep(.5,.8,F.z));
  // thick in clumps and at the edges where no mower comes, thin where people walk
  float on=step(aT.z,(.78+.5*smoothstep(.35,.7,clump)+.4*edgy)*(1.-.93*smoothstep(.45,.9,F.z))*(.35+.65*k)+.5*rim*k);
  float hi=(.055+.05*aT.w+.13*smoothstep(.42,.8,clump)*(.3+wild)+.10*edgy*(.25+.9*h1)+.05*rim*h1)*(.7+.6*h0)*(.45+.55*k)*on*(wide?1.15:1.);
  float an=h1*6.283+position.x*2.4,bl=fract(aT.w*31.+position.x*.37),l=hi*(.65+.6*bl),c=cos(an),s=sin(an),wd=(.005+hi*.026)*(1.-position.z)*(wide?2.2:1.);
  vec2 lean=vec2(c,s)*l*(.25+.75*fract(bl*7.))+vec2(.35,.1)*l*(.2+.5*vn(w*.4));
  transformed=vec3(w.x+c*.02,F.x-F.w*smoothstep(${FADE.map(v => v.toFixed(1)).join()},dc)-.008,w.y+s*.02)+vec3(-s*wd*position.y,0.,c*wd*position.y)+vec3(lean.x,l,lean.y)*position.z;
  // straw among the green; against the sun it shines through
  vec3 gr=dryLawn(mix(vec3(.13,.15,.05),vec3(.20,.19,.085),h1),w);gr=mix(gr,vec3(.36,.29,.15),(.25+.5*clump)*step(.55,fract(h1*13.+bl)));gr=mix(gr,mix(vec3(.25,.26,.11),vec3(.42,.36,.21),smoothstep(.1,.7,F.z)),.42);/* no darker than the ground they stand on */
  gr*=mix(vec3(1.),F.w<0.?vec3(.66,.80,.64):vec3(1.14,1.08,1.),min(1.,abs(F.w)*11.));
  float th=max(0.,dot(normalize(w-uEye.xz+1e-4),uWx[9].xz)/max(.35,length(uWx[9].xz)))*smoothstep(1.02,.6,uWx[9].y);
  vB=vec4(gr*mix(.78,1.45+.9*th*th*step(.02,uWx[9].y),position.z*clamp(l/.08,.6,1.)),1.);}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vB;').replace('#include <map_fragment>', 'diffuseColor.rgb=max(vB.rgb,vec3(0.));/* at the rim of a blade the colour is reckoned on past the tip, below nothing */').replace('#include <normal_fragment_begin>', ONESIDE).replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.3;material.specularColorBlended*=.3;material.specularF90=.1;'); };
  const o = new THREE.Mesh(g, m); o.name = 'grass'; o.frustumCulled = false; o.receiveShadow = true; o.matrixAutoUpdate = false; return o;
}
/** relief: createRelief(q); hg: heights; material: reliefMaterial(…) */
export function createReliefView({ relief, q, hg, material, group, rooms = ROOMS, grassy = true }) {
  const V = rooms * relief.corners, I = rooms * relief.indices, g = new THREE.BufferGeometry(), at = {};
  const put = (n, k, a, s, norm = false) => { at[k] = new THREE.BufferAttribute(a, s, norm).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, at[k]); };
  put('position', 'pos', new Float32Array(V * 3), 3); put('normal', 'nor', new Int8Array(V * 4), 4, true); put('aRise', 'rise', new Float32Array(V * 3), 3); put('aMark', 'mark', new Uint8Array(V * 4), 4, true); put('aS', 'mix', new Uint8Array(V * 4), 4, true); g.setIndex(at.idx = new THREE.BufferAttribute(new Uint32Array(I), 1).setUsage(THREE.DynamicDrawUsage)); g.setDrawRange(0, 0); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const m = new THREE.Mesh(g, material); m.name = 'relief'; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; const blades = grassy ? grass() : null; group.add(m); if (blades) group.add(blades);
  const free = []; for (let k = rooms - 1; k >= 0; k--) free.push([k * relief.corners, k * relief.indices]); // rooms: [first corner, first index]
  const map = (n, a, f, t) => { const x = new THREE.DataTexture(a, n, n, f, t); x.minFilter = x.magFilter = THREE.NearestFilter; x.generateMipmaps = false; x.unpackAlignment = 1; x.needsUpdate = true; return x; };
  const cut = cutting.tCut.value = map(CUT, new Uint8Array(CUT * CUT), THREE.RedFormat, THREE.UnsignedByteType), field = cutting.tField.value = map(FIELD, new Float32Array(FIELD * FIELD * 4).fill(-1), THREE.RGBAFormat, THREE.FloatType), SIDE = FIELD / M, owner = new Array(SIDE * SIDE).fill(null);
  const eye = new THREE.Vector3(), have = new Map(), O = { x: 0, z: 0, set: false }, last = { x: 1e9, z: 1e9, i: 1e9, j: 1e9, u: 1e9, v: 1e9 }, fr = new THREE.Frustum(), pm = new THREE.Matrix4(), S = { n: 0, s: new Int32Array(rooms), b: new Int32Array(rooms), c: new Int32Array(rooms) }, stat = { blocks: 0, tris: 0, ms: 0, worst: 0 }; let md;
  const tileAt = (i, j) => q.inCentre(i * BLOCK + 4, j * BLOCK + 4) ? relief.centre : q.get(i * BLOCK + 4, j * BLOCK + 4); // a piece lives as long as the data of its tile
  const stale = new Map(), round = b => { for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const k = (b.i + x) * 65536 + b.j + y, own = !x && !y; if (own || !stale.has(k)) stale.set(k, own); } }; // number of a piece → is all of it new, or only its rim to be reckoned again
  /** is there ground of a piece in the cell u, v of piece b; u and v may lie one cell outside of it */
  const ground = (b, u, v) => { const x = u < 0 ? -1 : u < M ? 0 : 1, y = v < 0 ? -1 : v < M ? 0 : 1, n = x || y ? have.get((b.i + x) * 65536 + b.j + y) : b; return !!n && !!n.room && n.drawn[(v - y * M) * M + u - x * M] === 1; };
  const whole = (b, u, v) => { for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if (!ground(b, u + x, v + y)) return false; return true; };
  const hole = (b, on, all = true) => { const D = cut.image.data, x = wrap(b.i * M, CUT), z = wrap(b.j * M, CUT); /* CUT is a multiple of M: a piece never lies across the border of the map */ for (let v = 0; v < M; v++) { const o = (z + v) * CUT + x, step = all || v === 0 || v === M - 1 ? 1 : M - 1; for (let u = 0; u < M; u += step) D[o + u] = on && b.cut[v * M + u] && (u > 0 && v > 0 && u < M - 1 && v < M - 1 || whole(b, u, v)) ? 255 : 0; } cut.needsUpdate = true; };
  /** the map for the grass is a ring of 4 x 4 pieces: each place belongs to the piece nearest to the eye */
  const sow = (i, j, b) => { const o = wrap(j, SIDE) * SIDE + wrap(i, SIDE); if (owner[o] === b) return; owner[o] = b; const D = field.image.data; for (let v = 0; v < M; v++) { const p = ((wrap(j, SIDE) * M + v) * FIELD + wrap(i, SIDE) * M) * 4; if (b?.field) D.set(b.field.subarray(v * M * 4, (v + 1) * M * 4), p); else D.fill(-1, p, p + M * 4); } field.needsUpdate = true; };
  let look = true, sown = false; // is a piece still missing; is the map of the grass up to date
  function drop(k) { sown = false; const b = have.get(k); have.delete(k); if (b.room) { free.push(b.room); hole(b, false); round(b); } }
  function make(i, j, k) { if (!free.length) return; const B = relief.block(i, j, hg, O.x, O.z); if (!B || !B.all) { have.set(k, { i, j, t: tileAt(i, j), room: null, field: B?.field, box: B?.field ? new THREE.Box3() : null }); return; } const room = free.pop(), [v0, i0] = room;
    for (const [n, s] of [['pos', 3], ['nor', 4], ['rise', 3], ['mark', 4], ['mix', 4]]) { at[n].array.set(B[n], v0 * s); at[n].addUpdateRange(v0 * s, B.n * s); at[n].needsUpdate = true; } const A = at.idx.array; for (let e = 0; e < B.all; e++) A[i0 + e] = B.idx[e] + v0; at.idx.addUpdateRange(i0, B.all); at.idx.needsUpdate = true;
    let lo = 1e9, hi = -1e9; for (let e = 1; e < B.n * 3; e += 3) { lo = Math.min(lo, B.pos[e]); hi = Math.max(hi, B.pos[e]); } const b = { i, j, t: tileAt(i, j), room, cut: B.cut, drawn: B.drawn, field: B.field, all: B.all, box: new THREE.Box3(new THREE.Vector3(i * BLOCK, lo - .2, j * BLOCK), new THREE.Vector3((i + 1) * BLOCK, hi + .3, (j + 1) * BLOCK)) }; have.set(k, b); round(b); }
  let gx = 1e9, gz = 1e9, g8 = 0, g10 = 0, gf = 0, dEx = 0, dEz = 0, dLook = false, fEx = 0, fEz = 0, fTris = 0, fClose = false;
  const far = (i, j, x, z) => { const dx = i * BLOCK > x ? i * BLOCK - x : x > (i + 1) * BLOCK ? x - (i + 1) * BLOCK : 0, dz = j * BLOCK > z ? j * BLOCK - z : z > (j + 1) * BLOCK ? z - (j + 1) * BLOCK : 0; return Math.sqrt(dx * dx + dz * dz); };
  const eachDrop = (b, k) => { if (far(b.i, b.j, dEx, dEz) > NEAR + 4 || b.t !== tileAt(b.i, b.j)) { drop(k); dLook = true; } };
  const eachStale = (own, k) => { const b = have.get(k); if (b && b.room) hole(b, true, own); };
  const eachShow = b => { if (!b.field) return; if (!fClose && far(b.i, b.j, fEx, fEz) < PATCH[1]) fClose = true; if (b.room && fr.intersectsBox(b.box)) { S.s[S.n] = b.room[1]; S.b[S.n] = b.room[1] * 4; S.c[S.n++] = b.all; fTris += b.all / 3; } };
  m.onBeforeRender = r => { md ??= r.getContext().getExtension('WEBGL_multi_draw'); };
  m.onAfterRender = r => { if (S.n < 2) return; const gl = r.getContext(); if (md) md.multiDrawElementsWEBGL(gl.TRIANGLES, S.c, 1, gl.UNSIGNED_INT, S.b, 1, S.n - 1); else for (let k = 1; k < S.n; k++) gl.drawElements(gl.TRIANGLES, S.c[k], gl.UNSIGNED_INT, S.b[k]); let t = 0; for (let k = 1; k < S.n; k++) t += S.c[k]; r.info.update(t, gl.TRIANGLES, 1); };
  return { mesh: m, grass: blades, stat, have,
    /** setting 'low': only the dense small square of grass */ set few(v) { if (blades) blades.geometry.instanceCount = v ? TUFTS[0] : TUFTS[0] + TUFTS[1]; },
    /** once a frame. ms: how long new pieces may take */
    update(cam, ms = 1.1, all = false) { const t0 = performance.now(), e = eye.setFromMatrixPosition(cam.matrixWorld), E = cam.matrixWorld.elements, jx = e.x - last.x, jz = e.z - last.z; all ||= jx * jx + jz * jz > 144; last.x = e.x; last.z = e.z;
      const ue = cutting.uEye.value; ue.x = e.x; ue.y = e.y; ue.z = e.z; if (DEN.city) { const c = q.inCentre(e.x, e.z) && GROUND_DEN.tex; DEN.t.value = c ? GROUND_DEN.tex : DEN.city.t.value; DEN.b.value = c ? GROUND_DEN.box : DEN.city.b.value; } // a jump: all of it at once
      { const l = Math.sqrt(E[8] * E[8] + E[10] * E[10]) || 1, k = Math.min(1, l * 2), ua = cutting.uAhead.value; ua.x = -E[8] / l * k; ua.y = -E[10] / l * k; }
      let force = false; const ox = e.x - O.x, oz = e.z - O.z;
      if (!O.set || ox * ox + oz * oz > 810000) { have.forEach((b, k) => drop(k)); O.set = true; O.x = Math.round(e.x / 512) * 512; O.z = Math.round(e.z / 512) * 512; m.matrix.makeTranslation(O.x, 0, O.z); m.matrixWorldNeedsUpdate = true; force = true; }
      // pieces change at the outer edge, where the relief has already sunk into the sheet: every third frame, or after a metre or a turn
      const qx = e.x - gx, qz = e.z - gz, tick = gf++ % 3 === 0;
      if (!force && !all && !tick && qx * qx + qz * qz < 1.44 && Math.abs(E[8] - g8) + Math.abs(E[10] - g10) < .025) { const t = performance.now() - t0; stat.ms += (t - stat.ms) * .05; return; }
      gx = e.x; gz = e.z; g8 = E[8]; g10 = E[10];
      dEx = e.x; dEz = e.z; dLook = false; have.forEach(eachDrop); if (dLook) look = true;
      const mi = Math.floor(e.x), mj = Math.floor(e.z); if (look || mi !== last.i || mj !== last.j) { last.i = mi; last.j = mj; look = false;
      const want = []; for (let j = Math.floor((e.z - NEAR) / BLOCK); j <= (e.z + NEAR) / BLOCK; j++) for (let i = Math.floor((e.x - NEAR) / BLOCK); i <= (e.x + NEAR) / BLOCK; i++) { const d = far(i, j, e.x, e.z), k = i * 65536 + j; if (d <= NEAR && !have.has(k)) want.push([d, i, j, k]); } want.sort((a, b) => a[0] - b[0]);
      for (let w = 0; w < want.length; w++) { const [, i, j, k] = want[w]; make(i, j, k); sown = false; if (!all && performance.now() - t0 > ms) break; } for (let w = 0; w < want.length; w++) if (!have.has(want[w][3])) { look = true; break; } }
      const moved = stale.size > 0; if (moved) { stale.forEach(eachStale); stale.clear(); }
      { const x = Math.round((e.x + cutting.uAhead.value.x * AHEAD) / BLOCK) - SIDE / 2, z = Math.round((e.z + cutting.uAhead.value.y * AHEAD) / BLOCK) - SIDE / 2; if (!sown || moved || x !== last.u || z !== last.v) { sown = true; last.u = x; last.v = z; for (let j = z; j < z + SIDE; j++) for (let i = x; i < x + SIDE; i++) sow(i, j, have.get(i * 65536 + j) || null); } }
      fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); S.n = 0; fEx = e.x; fEz = e.z; fTris = 0; fClose = false; have.forEach(eachShow);
      const tris = fTris; m.visible = S.n > 0; if (blades) blades.visible = fClose; g.setDrawRange(S.s[0], S.n ? S.c[0] : 0); stat.blocks = have.size; stat.tris = tris; const t = performance.now() - t0; stat.ms += (t - stat.ms) * .05; stat.worst = Math.max(stat.worst * .995, t); } };
}
export { createRelief };
