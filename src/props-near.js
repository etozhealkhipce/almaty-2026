// Bins, containers, benches, the feet of street lamps, gratings and the litter beside them as they look from one metre: public/props/near.bin and two pictures, made by tools/props/close.
// Fetched when the first of them is less than LOAD metres away, drawn up to NEAR: one BatchedMesh, one draw. The shadow stays with the plain shape of props.js, which is then left out of the picture itself.
// Eight materials in a texture array at one millimetre a pixel; what age does to them (chips that begin at edges, rust, runs, dust, faded paint) is worked out in the shader from the place of the thing.
import * as THREE from 'three'; import { MeshoptDecoder } from 'meshoptimizer'; import { print } from './print.js'; import { PAINT, pal } from './props-paint.js';
export const NEAR = 13, FINE = 5, LOAD = 34; const CAP = 800;
export const near = { on: false, mesh: null, kinds: {}, want, put, rest, n: 0, tris: 0 };
let asked = false; const pause = () => new Promise(f => setTimeout(f, 0));
/** seen = [renderer, scene, camera] or null, top = where the mesh goes */
function want(seen, top) { if (asked) return; asked = true; go(seen, top).catch(e => console.warn('street furniture stays plain near by:', e?.message || e)); }
async function go(seen, top) {
  const r = await fetch(print('./props/near.bin')); if (!r.ok) throw new Error('near.bin ' + r.status); const P = await readNear(await r.arrayBuffer()), [c, d] = await Promise.all(P.pictures.map((p, i) => layers('./props/' + p)));
  build(P, c, d); await pause(); if (seen) try { const [g, s, cam] = seen; g.initTexture(c); await pause(); g.initTexture(d); await pause(); await Promise.race([g.compileAsync(near.mesh, cam, s), new Promise(f => setTimeout(f, 6000))]); } catch (e) { console.warn('props-near', e?.message); }
  top.add(near.mesh); near.on = true; }

/** eight squares, one below the other → layers of an array, a square a frame */
async function layers(url) { const b = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), N = b.width, n = b.height / N | 0, a = new Uint8Array(N * N * 4 * n), v = document.createElement('canvas'); v.width = v.height = N; const g = v.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < n; i++) { g.drawImage(b, 0, -i * N); a.set(g.getImageData(0, 0, N, N).data, i * N * N * 4); await pause(); } b.close?.();
  const t = new THREE.DataArrayTexture(a, N, N, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t; }

/** → {pictures, kinds: [{name, tilt, variants, parts: [[{n, pos, nor, uv, a, index} x 2]]}]} */
export async function readNear(buf) { await MeshoptDecoder.ready; let b = new Uint8Array(buf); if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if (String.fromCharCode(...b.subarray(0, 4)) !== 'NEA1') throw new Error('near.bin'); const n = new DataView(b.buffer).getUint32(4, true), h = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), at = 8 + n; let k = 0;
  for (const L of [...h.kinds.flatMap(K => K.parts), ...h.shared || []]) for (let q = 0; q < 2; q++) { const p = L[q]; if (!p) continue; if (++k % 12 === 0) await pause(); const v = new Uint8Array(p.n * 20), d = new DataView(v.buffer), pos = new Float32Array(p.n * 3), nor = new Int8Array(p.n * 4), uv = new Float32Array(p.n * 2), a = new Uint8Array(p.n * 4); MeshoptDecoder.decodeVertexBuffer(v, p.n, 20, b.subarray(at + p.V[0], at + p.V[0] + p.V[1]));
    for (let i = 0, o = 0; i < p.n; i++, o += 20) { for (let j = 0; j < 3; j++) { pos[i * 3 + j] = d.getInt16(o + j * 2, true) / h.scale; nor[i * 4 + j] = d.getInt8(o + 8 + j); } uv[i * 2] = d.getInt16(o + 12, true) / h.metres; uv[i * 2 + 1] = d.getInt16(o + 14, true) / h.metres; a[i * 4] = v[o + 7]; a[i * 4 + 1] = v[o + 6]; a[i * 4 + 2] = v[o + 16]; a[i * 4 + 3] = v[o + 11]; }
    const x = new Uint32Array(p.I[0]); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(x.buffer), p.I[0], 4, b.subarray(at + p.I[1], at + p.I[1] + p.I[2])); L[q] = { n: p.n, pos, nor, uv, a, index: Uint16Array.from(x) }; }
  return h; }
/** exported for the checks in node */
export function build(P, c = null, d = null) { const all = [...P.kinds.flatMap(K => K.parts), ...P.shared || []].flat().filter(Boolean), m = new THREE.BatchedMesh(CAP, all.reduce((s, p) => s + p.n, 0), all.reduce((s, p) => s + p.index.length, 0), matter(c, d)); m.perObjectFrustumCulled = m.sortObjects = m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = 'props-near'; m.receiveShadow = true; m.castShadow = false; m.visible = false; m.userData = { own: [] };
  const add = p => { if (!p) return -1; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(p.nor, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(p.uv, 2)); g.setAttribute('aM', new THREE.BufferAttribute(p.a, 4)); g.setIndex(new THREE.BufferAttribute(p.index, 1)); return m.addGeometry(g); };
  /* pieces that stand several times in one thing, a crate, a tyre: one geometry, placed */const sh = (P.shared || []).map(L => ({ g: L.map(add), t: L.map(p => p.index.length / 3) })), mat = m => new THREE.Matrix4().set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1);
  for (const K of P.kinds) { const r = K.variants.map(l => l.filter(Array.isArray).map(([i, m]) => [sh[i], mat(m)])); K.variants = K.variants.map(l => l.filter(i => !Array.isArray(i))); const ids = K.parts.map(L => L.map(add)), t = K.parts.map(L => L.map(p => p ? p.index.length / 3 : 0)); near.kinds[K.name] = { tilt: K.tilt, r, v: K.variants.map(l => [0, 1].map(q => l.map(i => ids[i][q]).filter(i => i >= 0))), t: K.variants.map((l, v) => [0, 1].map(q => l.reduce((s, i) => s + t[i][q], r[v].reduce((s, [p]) => s + p.t[q], 0)))) }; }
  near.mesh = m; return m; }
const PM = new THREE.Matrix4();
/** one thing of this picture: which, its variant, 0 fine or 1 plain, where */
function put(name, v, q, M) { const K = near.kinds[name], m = near.mesh, own = m.userData.own; if (!K) return; const set = (g, M) => { let s = own[near.n]; if (s === undefined) { if (own.length >= CAP) return; s = own[near.n] = m.addInstance(g); } else { if (!m.getVisibleAt(s)) m.setVisibleAt(s, true); if (m.getGeometryIdAt(s) !== g) m.setGeometryIdAt(s, g); } m.setMatrixAt(s, M); near.n++; }; for (const g of K.v[v][q]) set(g, M); for (const [p, L] of K.r[v]) set(p.g[q], PM.multiplyMatrices(M, L)); near.tris += K.t[v][q]; }
/** after the last thing: what is left over from the picture before goes */
function rest() { if (!near.mesh) return; const own = near.mesh.userData.own, k = near.n; for (let i = k; i < own.length; i++) if (near.mesh.getVisibleAt(own[i])) near.mesh.setVisibleAt(own[i], false); near.mesh.visible = near.on && k > 0; near.shown = near.tris; near.n = 0; near.tris = 0; }

/* vAt is flat: interpolated, a place on the grid of half a metre fell on either side of it from pixel to pixel, and the paint became a weave of two colours */
function matter(c, d) { const m = new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0 }), U = { uNc: { value: c }, uNd: { value: d }, uPal: pal };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aM;varying vec2 vU;varying vec3 vOb;flat varying vec3 vAt;varying vec2 vE;flat varying vec2 vC;')
      /* a bar of a grating is one metre long: its ends go out to the length that the matrix asks for, nothing is stretched */
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=uv;vC=aM.xy;vE=aM.zw/255.;vAt=batchingMatrix[3].xyz;if(aM.y>39.5&&aM.y<43.5){float l=length(batchingMatrix[2].xyz);if(abs(position.z)>.2)transformed.z=(position.z+sign(position.z)*(l-1.)*.5)/l;vU.y*=l;}vOb=transformed;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform highp sampler2DArray uNc,uNd;varying vec2 vU;varying vec3 vOb;flat varying vec3 vAt;varying vec2 vE;flat varying vec2 vC;vec3 nS=vec3(0.);float nR=.8,nK=0.;\n' + PAINT + SLOPE)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{' + WEAR + '}').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=nR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=nK;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=pTilt(-vViewPosition,normal,vU,nS);'); };
  m.customProgramCacheKey = () => 'props-near-2'; return m; }
const SLOPE = `vec3 pTilt(vec3 p,vec3 n,vec2 uv,vec3 s){vec3 a=dFdx(p),b=dFdy(p);vec2 c=dFdx(uv),d=dFdy(uv);vec3 e=cross(b,n),f=cross(n,a),T=e*c.x+f*d.x,B=e*c.y+f*d.y;float k=max(dot(T,T),dot(B,B));k=k>0.?inversesqrt(k):0.;
/* the lip of a chip: the slope of a height in metres, from the pixel beside */float g=dot(a,f);vec3 l=(e*dFdx(s.z)+f*dFdy(s.z))*(abs(g)>1e-12?1./g:0.);l*=min(1.,.6/(length(l)+1e-4));return normalize(n+(T*s.x+B*s.y)*k-l);}
vec3 pL(vec3 c){return pow(c,vec3(2.2));}
`;
// m: 0 painted sheet, 1 rust, 2 concrete, 3 wood, 4 bare steel, 5 film, 6 soil, 7 paper, 8 plastic, 9 rubber, 10 glass. old: 0 new … 1 old. vE.x shade, vE.y edge
const WEAR = `float m=floor(vC.x+.5),a=pH(floor(vAt.xz*2.+.002)+.5),old=fract(a*5.7),L=m<8.?m:m>8.5&&m<9.5?2.:m>10.5&&m<11.5?7.:0.;vec2 sh=vec2(fract(a*7.3),fract(a*3.1)),q=vU*2.+sh;
if(vC.y<3.5)old*=.4;/* the slotted bins are only a year old */vec3 base=pCol(vC.y,a,vAt.xz),c=texture(uNc,vec3(q,L)).rgb,d=texture(uNd,vec3(q,L)).rgb,w=texture(uNc,vec3(vU*.93+sh.yx,0.)).rgb;float w2=texture(uNc,vec3(vU*4.1+sh,0.)).r;vec2 n=d.xy*2.-1.;float fin=1.-smoothstep(.005,.016,length(fwidth(vU))),/* chips go out before they are smaller than a pixel */e=smoothstep(.0,1.,vE.y),foot=smoothstep(.3,0.,vOb.y),h=0.;vec3 col=base;nR=d.z;
if(m<.5||m>3.5&&m<4.5){vec3 ru=pL(texture(uNc,vec3(q*1.7,1.)).rgb),rd=texture(uNd,vec3(q*1.7,1.)).rgb;bool bare=m>1.;
 if(bare){vec3 z=pL(c);col=mix(vec3(dot(z,vec3(.3,.59,.11))),z,.3)*base*2.7;nK=.35;}else{col=mix(col,vec3(dot(col,vec3(.3,.59,.11)))*1.12+.02,.35*old);col*=.93+.14*w.b;/* marks of the brush, a few millimetres wide and a hand long, and dust on what lies flat */float bk=1.-smoothstep(.0012,.0035,length(fwidth(vU))),br=pN(vec2(vU.x*260.+3.*pN(vU*9.),vU.y*7.+a*50.))-.5;col*=1.+.11*br*bk;n+=vec2(br*.10*bk,0.);nR+=.10*br*bk;float ly=smoothstep(.6,.95,(vec4(vNormal,0.)*viewMatrix).y)*(.30+.45*w.b);col=mix(col,vec3(.25,.225,.185),ly*.55);nR=mix(nR,.92,ly);col=mix(col,col*1.5+.035,.3*w.g*w.g);}
 /* chips begin at the edges and at the foot, on old things in the middle too; rust stands in them and runs out below */
 float v=.62*w.r+.38*w2+e*(.09+.22*old)+foot*.08-mix(1.02,.82,old),aa=fwidth(v)+.004,ch=smoothstep(-aa,aa,v)*fin,rim=smoothstep(-.10,0.,v)*(1.-ch)*fin,run=smoothstep(.62,.97,w.b)*(.25+.75*old),drip=smoothstep(.80,.98,texture(uNc,vec3((vU+vec2(0.,.045))*.93+sh.yx,0.)).r)*smoothstep(.35,.75,w.b)*old;
 /* new chips show the primer, old ones are dark in the middle and bright at the rim */ru*=mix(1.35,.42,smoothstep(.0,.13,v))*(.6+.8*w2);vec3 un=bare?ru*1.1:mix(vec3(.21,.205,.195),ru,smoothstep(-.02,.05,v+.10*old-.02));col=mix(col,ru*1.5+.01,min(.75,rim*.5+run*.22+drip*.42)*(.35+.65*old));col=mix(col,un,ch);n=mix(n*.8,(rd.xy*2.-1.)*1.2,ch);nR=mix(nR+.18*run,.88,max(ch,rim*.5));nK*=1.-ch;if(!bare)h=-.0005*ch;}
else if(m<1.5)col=pL(c);
else if(m<2.5){col=pL(c)*base*2.6;col=mix(col,vec3(.15,.13,.105),.55*smoothstep(.35,.95,.6*w.b+.4*w.r));float dk=texture(uNc,vec3(vU*.7+sh,0.)).b;col*=.78+.4*dk;col=mix(col,col*1.25+.02,e*.5);n*=1.1;h=.0011*(w2-.5)*(1.-.3*e);}
else if(m<3.5){/* painted or varnished boards: worn to the grey wood where people sit and at the ends */float g=c.r*c.r*1.9,v=.55*w.r+.25*w2+.5*e*(.35+.65*old)+.12*(1.-g)-mix(1.06,.80,old),aa=fwidth(v)+.01,ch=smoothstep(-aa,aa,v)*(.3+.7*fin);vec3 wo=mix(vec3(.30,.215,.14),vec3(.27,.255,.23),old)*(.45+1.*g);col*=.72+.5*g;col=mix(col,wo,ch);n*=mix(.8,1.5,ch);nR=mix(.52+.2*old,.86,ch);h=-.0004*ch;}
else if(m<5.5){n*=.9;nR=d.z+.04;col=base*(.9+.5*c.r);}
else if(m<6.5){col=pL(c)*(.55+1.1*base);if(vOb.y<.012&&w2+.6*w.r>1.05)discard;}
else if(m<7.5){float b0=max(max(base.r,base.g),base.b);col=base*(.62+.75*c.r)*(.86+.22*w.b);n*=.7;nR=.88;/* the torn edge of what is left of a notice */if(vE.y>.01&&vE.y+(w2-.5)*.9+(w.r-.5)*.7>.86)discard;}
else if(m<8.5){col=base*(.9+.2*w.b);col=mix(col,vec3(.30,.27,.22),.18*w.r);n*=.35;nR=.42+.2*w.r;}
else if(m<9.5){n*=.5;nR=.93;col=mix(base,vec3(.16,.15,.13),.45*w.r);}
else if(m<10.5){col=base*.55;nR=.09;n=vec2(0.);}
else if(m<11.5){/* upholstery and ticking: threads, worn pale at the edges, stains of rain */vec2 t=vU/.0032;float k=1.-smoothstep(.25,.7,length(fwidth(t))),th=.5+.25*(sin(t.x*6.283)+sin(t.y*6.283));col=base*(.80+.24*c.r)*mix(1.,.72+.5*th,k);col=mix(col,vec3(dot(col,vec3(.33)))*1.35+.02,.28*w.g+.12*e);float sp=smoothstep(.42,.72,texture(uNc,vec3(vU*.55+sh,0.)).b);col=mix(col,col*vec3(.58,.50,.40),sp*.75);n=n*.8+vec2(cos(t.x*6.283),cos(t.y*6.283))*.22*k;nR=.96;}
else{/* weeds at the end of summer: green, some already straw */float g=pH(floor(vAt.xz*7.)+floor(vU.yx*3.)),dry=smoothstep(.35,.95,a*.6+g*.5);col=mix(vec3(.075,.115,.028),vec3(.24,.19,.085),dry)*(.7+.6*g);n=vec2(0.);nR=.8;}
float dust=0.;col=pAge(col,a,vOb,dust);/* dirt keeps to the corners */col=mix(col,vec3(.115,.10,.08),.45*(1.-smoothstep(.15,.6,vE.x))*(m>4.5&&m<5.5?.2:1.));col*=.3+.7*vE.x;
diffuseColor.rgb=col;nR=clamp(mix(nR,.95,dust),.06,1.);nS=vec3(n*(1.-.6*dust),h);`;
