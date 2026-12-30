// The people close by: ready-made figures (Microsoft Rocketbox, MIT, see public/people/LICENSES.md) moved by recordings. Drawn in packs: one call for each figure and level of detail.
// The bones of everybody in sight lie in one small texture, written each frame by src/crowd-pose.js; the mesh is bent in the vertex shader. people.js decides who is drawn here and who as the plain figure.
// Nothing is fetched before start(): the plain figures of figure.js stand in until a file is there.
import { castClose } from './depth.js'; import * as THREE from 'three'; import { print } from './print.js'; import { MeshoptDecoder } from 'meshoptimizer';
import { small, fit, turn } from './small.js'; import { CAST } from './crowd-cast.js'; import { NB, readClips, createWalker } from './crowd-pose.js';
export const NAMES = Object.keys(CAST), SEATS = 56;
/** how many of those who come may be in a suit at all; with the share of the figure about one man in twenty-five */
const SUITED = .2;
/** up to where each level of detail goes, metres (for the usual lens) */
const STEPS = [8.5, 19];
const C = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// what cloth is dyed: [colour, how much]; the first one is the cloth of the figure itself
const own = [0, 0, 0, 0], dye = (h, k = .92) => [...C(h), k];
const MEN = [own, own, dye('#cfccc4'), dye('#2c3d5c'), dye('#55603f'), dye('#8b9299'), dye('#8fb0cf'), dye('#6b2a2c'), dye('#26282c'), dye('#b9a27c'), dye('#3f7069')], WOMEN = [own, own, dye('#d3cfc6'), dye('#c96f5e'), dye('#84a596'), dye('#c99a3c'), dye('#93a9cf'), dye('#9a84a6'), dye('#2d3040'), dye('#b7455a'), dye('#cdb89a')],
  COATS = [own, own, dye('#2a3550'), dye('#4d5548'), dye('#6d6048'), dye('#33373c'), dye('#5c3338'), dye('#8a8d90')], LOW = [own, own, dye('#34496b'), dye('#5c7591'), dye('#24262b'), dye('#8f8062'), dye('#4b4a45')], SUITS = [own, dye('#23262e'), dye('#3b3c40'), dye('#4a443c'), dye('#5b6470')];
export const LOOKS = NAMES.map(n => { const k = CAST[n], tops = k.suit ? SUITS : k.warm === 2 ? COATS : k.sex === 'f' ? WOMEN : MEN; return { ...k, name: n, tops, lows: k.suit ? null : LOW, flat: { top: C(k.top), low: C(k.low), skin: C(k.skin), hair: C(k.old && k.sex === 'm' ? '#5d4a3c' : k.hair) } }; });

const BEND = `
uniform highp sampler2D tB;attribute vec4 aJ,aW;attribute vec4 aI,aT,aU;
vec3 rq(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void bend(inout vec3 p,inout vec3 n){vec3 a=vec3(0.),b=vec3(0.);int r=int(aI.x+.5);p/=16000.;
 for(int i=0;i<4;i++){float w=aW[i];if(w<=0.)continue;int k=int(mod(aJ[i]+.5,64.))*2;vec4 q=texelFetch(tB,ivec2(k,r),0);a+=w*(rq(q,p)+texelFetch(tB,ivec2(k+1,r),0).xyz);b+=w*rq(q,n);}
 if(aJ.x>63.5&&aI.z<.5)a=vec3(0.);p=a;n=normalize(b);}`;
const GONE = `if(vI.y<.99){vec2 g=mod(floor(gl_FragCoord.xy),4.);if(fract(dot(g,vec2(.4375,.1875))+.03)>=vI.y)discard;}`;

export function createCrowd(group, base = './people/') {
  const bones = new Float32Array(SEATS * NB * 8), tex = new THREE.DataTexture(bones, NB * 2, SEATS, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true;
  const G = new THREE.Group(), models = LOOKS.map(() => null); group.add(G); let walker = null, begun = false, seat = 0, time = 0, last = 0, proved = false, dead = false, gl = null, target = null;
  const pause = ms => new Promise(f => setTimeout(f, ms));
  const shader = (m, k, shadow) => { m.onBeforeCompile = s => { s.uniforms.tB = { value: tex }; s.uniforms.uL = { value: new THREE.Vector2(Math.max(.02, k.l[0]), Math.max(.02, k.l[1])) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + BEND);
      if (shadow) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position,n0=vec3(0.,1.,0.);bend(transformed,n0);');
      else { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec4 vI,vT,vU;').replace('#include <beginnormal_vertex>', 'vec3 p0=position,objectNormal=normal;bend(p0,objectNormal);vI=aI;vT=aT;vU=aU;').replace('#include <begin_vertex>', 'vec3 transformed=p0;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vI,vT,vU;uniform vec2 uL;float gDye;vec3 dyed(vec3 c,vec4 d,float l,float m){float k=dot(c,vec3(.2126,.7152,.0722))/l;return mix(c,d.rgb*min(k,2.4),m*d.a*(1.-smoothstep(2.6,4.5,k)));}')
          .replace('#include <map_fragment>', `${GONE}
#include <map_fragment>
{float m=texture2D(normalMap,vNormalMapUv).z,a=smoothstep(.7,.82,m),b=1.-smoothstep(.1,.2,abs(m-.5));gDye=max(a,b);vec3 c=diffuseColor.rgb;c=dyed(c,vT,uL.x,a);c=dyed(c,vU,uL.y,b);if(gDye<.5)c*=vI.w;diffuseColor.rgb=c;}`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.6,.88,gDye);')
          .replace('#include <normal_fragment_maps>', '{vec2 h=texture2D(normalMap,vNormalMapUv).xy*2.-1.;h*=normalScale;normal=normalize(tbn*vec3(h,sqrt(max(.05,1.-dot(h,h)))));}'); } }; m.customProgramCacheKey = () => 'crowd' + !!shadow; return m; };
  async function picture(url, srgb) { const r = await fetch(print(url)); if (!r.ok) throw new Error(url + ' ' + r.status); const t = new THREE.Texture(await turn(async () => fit(await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })))); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }
  async function load(i) {
    const k = LOOKS[i], [buf, map, bump] = await Promise.all([fetch(print(base + k.name + '.bin')).then(r => { if (!r.ok) throw new Error(k.name + ' ' + r.status); return r.arrayBuffer(); }), picture(base + k.name + '.avif', true), picture(base + k.name + '-n.avif', false)]);
    const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), v = new Uint8Array(h.n * 24); let at = 4 + n; const take = l => { const r = new Uint8Array(buf, at, l); at += Math.ceil(l / 4) * 4; return r; };
    MeshoptDecoder.decodeVertexBuffer(v, h.n, 24, take(h.vb)); const s16 = new Int16Array(v.buffer), s8 = new Int8Array(v.buffer), u16 = new Uint16Array(v.buffer), P = new Int16Array(h.n * 4), N = new Int8Array(h.n * 4), U = new Uint16Array(h.n * 2), J = new Uint8Array(h.n * 4), W = new Uint8Array(h.n * 4);
    for (let q = 0; q < h.n; q++) { const o = q * 24; for (let c = 0; c < 4; c++) { P[q * 4 + c] = c < 3 ? s16[o / 2 + c] : 1; N[q * 4 + c] = c < 3 ? s8[o + 8 + c] : 0; J[q * 4 + c] = v[o + 16 + c]; W[q * 4 + c] = v[o + 20 + c]; } if (s16[o / 2 + 3]) J[q * 4] += 64; U[q * 2] = u16[o / 2 + 6]; U[q * 2 + 1] = u16[o / 2 + 7]; }
    const A = { position: new THREE.BufferAttribute(P, 4), normal: new THREE.BufferAttribute(N, 4, true), uv: new THREE.BufferAttribute(U, 2, true), aJ: new THREE.BufferAttribute(J, 4), aW: new THREE.BufferAttribute(W, 4, true) };
    const mat = shader(new THREE.MeshStandardMaterial({ map, normalMap: bump, side: THREE.DoubleSide, alphaTest: .5 }), k, false), dep = shader(new THREE.MeshDepthMaterial({ map, alphaTest: .5, side: THREE.DoubleSide }), k, true); mat.normalScale.set(1, 1);
    const lods = h.ib.map((l, q) => { const raw = new Uint8Array(h.ix[q] * 4); MeshoptDecoder.decodeIndexBuffer(raw, h.ix[q], 4, take(l)); const g = new THREE.BufferGeometry(); for (const a in A) g.setAttribute(a, A[a]); g.setIndex(new THREE.BufferAttribute(Uint16Array.from(new Uint32Array(raw.buffer)), 1));
      const I = nm => { const a = new THREE.InstancedBufferAttribute(new Float32Array(SEATS * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(nm, a); return a; }, m = new THREE.InstancedMesh(g, mat, SEATS); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.customDepthMaterial = dep; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.visible = false; m.name = 'crowd ' + k.name + ' ' + q; if (q < 2) castClose(m, STEPS[q] + 1); return { m, I: I('aI'), T: I('aT'), U: I('aU'), n: 0 }; });
    return { lods };
  }
  /** makes the shaders before the first figure is shown, without a halt in the picture. False: this machine cannot draw them */
  async function prove(m) {
    for (let k = 0; !gl && k < 600; k++) await pause(100); if (!gl) return false; const { r, scene, cam } = gl, l = m.lods[2].m, tmp = new THREE.Group(), shade = new THREE.InstancedMesh(l.geometry, l.customDepthMaterial, 1), old = r.getRenderTarget(); tmp.add(new THREE.InstancedMesh(l.geometry, l.material, 1), shade);
    let done; try { r.setRenderTarget(target); done = r.compileAsync(tmp, cam, scene); } finally { r.setRenderTarget(old); } await Promise.race([done, pause(15000)]);
    const x = r.getContext(), mine = r.info.programs.filter(p => String(p.cacheKey).includes('crowd')); return mine.length > 0 && mine.every(p => x.getProgramParameter(p.program, x.LINK_STATUS));
  }
  /** the files come one after the other, the most frequent people first. Whatever fails, the plain figures stay */
  async function start() {
    if (begun || small.on && !small.figures) return; begun = true;
    try { await MeshoptDecoder.ready; const r = await fetch(print(base + 'clips.bin')); if (!r.ok) throw new Error('clips ' + r.status); walker = createWalker(readClips(await r.arrayBuffer())); } catch (e) { console.warn('people', e.message); return; }
    for (const i of LOOKS.map((_, i) => i).sort((a, b) => (LOOKS[a].warm === 2) - (LOOKS[b].warm === 2) || LOOKS[b].share - LOOKS[a].share).slice(0, small.on ? small.figures : 99)) {
      let m; try { m = await load(i); } catch (e) { console.warn('people', e.message); continue; }
      if (!proved) { try { proved = await prove(m); } catch (e) { console.warn('people', e.message); } if (!proved) { console.warn('people: the plain figures stay'); return; } }
      for (const l of m.lods) G.add(l.m); models[i] = m; await pause(60); }
  }
  const M = new THREE.Matrix4();
  function seat_(p, near, x, y, z, d, grip, gy) {
      const i = p.look_, m = models[i]; if (!m || seat >= SEATS) return false; const k = LOOKS[i], c = walker.pose(p, k, last, time, bones, seat * NB * 8, grip, d < 24 ? gy : null), l = m.lods[d < STEPS[0] ? 0 : d < STEPS[1] ? 1 : 2], n = l.n++, s = k.scale;
      M.makeRotationY(p.a); const e = M.elements; for (let q = 0; q < 11; q++) e[q] *= s; M.setPosition(x, y, z); l.m.setMatrixAt(n, M); l.I.setXYZW(n, seat++, near, c.phone, .93 + (p.sk || 0) * .12); l.T.setXYZW(n, ...p.dyeT); l.U.setXYZW(n, ...p.dyeL); return true; }
  return {
    group: G, start, has: i => !dead && !!walker && !!models[i], get ready() { return models.filter(Boolean).length; }, get walker() { return walker; },
    /** remembers with what the picture is drawn, so that the shaders can be made beforehand */
    note(r, scene, cam) { gl = { r, scene, cam }; target = r.getRenderTarget(); },
    begin(t) { last = Math.max(0, Math.min(.1, t - time)); time = t; seat = 0; for (const m of models) if (m) for (const l of m.lods) l.n = 0; },
    /** draws p; near = 0 … 1 how much of him is there, y = the ground under him, d = metres to the lens. False: no seat left */
    put(p, near, x, y, z, d, grip, gy) { if (dead) return false; try { return seat_(p, near, x, y, z, d, grip, gy); } catch (e) { dead = true; for (const m of models) if (m) for (const l of m.lods) l.n = 0; console.warn('people', e.message); return false; } },
    end() { if (seat) tex.needsUpdate = true; for (const m of models) if (m) for (const l of m.lods) { l.m.count = l.n; l.m.visible = l.n > 0; if (l.n) { l.m.instanceMatrix.needsUpdate = l.I.needsUpdate = l.T.needsUpdate = l.U.needsUpdate = true; } } } };
}
/** how close two people come within the next 20 s if both go on as they do */
const meet = (p, q) => { const x = q.x - p.x, z = q.z - p.z, u = -Math.sin(q.a) * q.sp + Math.sin(p.a) * p.sp, v = -Math.cos(q.a) * q.sp + Math.cos(p.a) * p.sp, t = clamp(-(x * u + z * v) / (u * u + v * v + 1e-6), 0, 20); return Math.hypot(x + u * t, z + v * t); };
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
/** somebody with the same figure within r metres of p */
export const twin = (p, list, r) => { for (let i = 0; i < list.length; i++) { const q = list[i]; if (q !== p && q.live && q.look_ === p.look_ && Math.abs(q.x - p.x) < r && Math.hypot(q.x - p.x, q.z - p.z) < r) return true; } return false; };
const CNT = new Float32Array(LOOKS.length), SAME = [], DIST = [], NONE = [0, 0, 0];
/** picks a figure and its colours for somebody who has just come: by share, nobody close to him looks the same. rnd = dice, list = everybody */
export function cast(p, cool, list, rnd) {
  let best = -1, top = -1e9, m = 0; const cnt = CNT.fill(0), suit = rnd() < SUITED, old = p.style === 2 && rnd() < .8;
  for (const q of list) { if (q === p || !q.live || q.look_ === undefined) continue; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d > 90) continue; cnt[q.look_] += d < 16 ? 50 : 1.2 / (1 + d / 20) + (d < 60 && meet(p, q) < 10 ? 4 : 0); SAME[m] = q; DIST[m++] = d; }
  // the dice of Gumbel: without neighbours everybody comes exactly as often as his share says
  for (let i = 0; i < LOOKS.length; i++) { const k = LOOKS[i]; if ((cool ? k.warm === 0 : k.warm === 2) || k.suit && !suit || old && !k.old || p.style === 3 && k.old) continue; const s = Math.log(k.share) - Math.log(-Math.log(Math.max(1e-9, rnd()))) - cnt[i]; if (s > top) { top = s; best = i; } }
  const k = LOOKS[best]; let T = k.tops[0], bad = 1e9; for (let t = 0; t < 5; t++) { const c = k.tops[rnd() * k.tops.length | 0]; let b = 0; for (let i = 0; i < m; i++) { const q = SAME[i], d = DIST[i], f = q.top || NONE, g = c[3] ? c : k.flat.top; b += Math.max(0, .25 - Math.abs(f[0] - g[0]) - Math.abs(f[1] - g[1]) - Math.abs(f[2] - g[2])) * (q.look_ === best ? 6 : 1) / (1 + d / 10); } if (b < bad) { bad = b; T = c; } if (!b) break; }
  p.look_ = best; p.dyeT = T; p.dyeL = k.suit ? T : k.lows[rnd() * k.lows.length | 0]; p.top = T[3] ? T.slice(0, 3) : k.flat.top; p.bot = p.dyeL[3] ? p.dyeL.slice(0, 3) : k.flat.low; p.hr = k.flat.hair; return k;
}
