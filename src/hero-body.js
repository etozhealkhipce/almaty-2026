// The rider's ready-made body (Microsoft Rocketbox, MIT, see public/people/LICENSES.md), baked on to the bones of hero.js by tools/people/hero.mjs.
// Gives {geo, map, bump}, or null when a file is missing, broken or too late: then hero.js sculpts the old body itself.
import { lit } from './garage/lamp.js'; import * as THREE from 'three'; import { print } from './print.js'; import { fit } from './small.js'; import { MeshoptDecoder } from 'meshoptimizer';
async function read(base, bones, name = 'hero') {
  const file = async f => { const r = await fetch(print(base + f)); if (!r.ok) throw new Error(f + ' ' + r.status); return r; };
  const picture = async (f, srgb) => { const t = new THREE.Texture(await fit(await createImageBitmap(await (await file(f)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const [buf, map, bump] = await Promise.all([file(name + '.bin').then(r => r.arrayBuffer()), picture(name + '.avif', true), picture(name + '-n.avif', false), MeshoptDecoder.ready]);
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); if (h.bones !== bones) throw new Error(name + '.bin was made for other bones');
  const v = new Uint8Array(h.n * 24), raw = new Uint8Array(h.ix * 4), at = 4 + n; MeshoptDecoder.decodeVertexBuffer(v, h.n, 24, new Uint8Array(buf, at, h.vb)); MeshoptDecoder.decodeIndexBuffer(raw, h.ix, 4, new Uint8Array(buf, at + Math.ceil(h.vb / 4) * 4, h.ib));
  const d = new DataView(v.buffer), P = new Float32Array(h.n * 3), N = new Float32Array(h.n * 3), U = new Float32Array(h.n * 2), J = new Uint16Array(h.n * 4), W = new Float32Array(h.n * 4);
  for (let i = 0; i < h.n; i++) { const o = i * 24; for (let c = 0; c < 3; c++) { P[i * 3 + c] = d.getInt16(o + c * 2, true) / 16000; N[i * 3 + c] = d.getInt8(o + 8 + c) / 127; } for (let c = 0; c < 2; c++) U[i * 2 + c] = d.getUint16(o + 12 + c * 2, true) / 65535; for (let c = 0; c < 4; c++) { J[i * 4 + c] = d.getUint8(o + 16 + c); W[i * 4 + c] = d.getUint8(o + 20 + c) / 255; } }
  const geo = new THREE.BufferGeometry(); for (const [name, a, s] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['skinIndex', J, 4], ['skinWeight', W, 4]]) geo.setAttribute(name, new THREE.BufferAttribute(a, s)); geo.setIndex(new THREE.BufferAttribute(Uint16Array.from(new Uint32Array(raw.buffer)), 1));
  return { geo, map, bump, picture };
}
let asked = null;
/** starts the download once; the answer never throws */
export const fetchBody = (bones, base = './people/') => asked ??= read(base, bones).catch(e => { console.warn('hero body', e.message); return null; });
/** the same, but not later than ms from now */
export const bodyWithin = (bones, ms) => Promise.race([fetchBody(bones), new Promise(f => setTimeout(f, ms, null))]);
const kits = new Map();
/** a cycling kit (tools/people/kit.mjs): the whole dressed man, only fetched when it is chosen. {geo, material, dye([a, b, c])}: three colours, there at once. A failed load may be tried again */
export function fetchKit(name, bones, base = './people/') {
  if (!kits.has(name)) { const p = read(base, bones, name).then(async k => { const mask = await k.picture(name + '-m.avif', false), ink = [0, 1, 2].map(() => new THREE.Color('#888')), material = new THREE.MeshStandardMaterial({ map: k.map, normalMap: k.bump, roughness: .72 });
    material.userData.extra = [mask]; material.customProgramCacheKey = () => 'kit'; material.onBeforeCompile = s => { s.uniforms.uMask = { value: mask }; s.uniforms.uInk = { value: ink }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=position;');
      // dyed cloth: the picture holds its light and shade. Close by one sees the knit
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uMask; uniform vec3 uInk[3]; varying vec3 vRest; float cloth;').replace('#include <map_fragment>', `#include <map_fragment>
{ vec3 m=smoothstep(.18,.55,texture2D(uMask,vMapUv).rgb); float k=max(m.r,max(m.g,m.b)); vec3 dye=(uInk[0]*m.r+uInk[1]*m.g+uInk[2]*m.b)/max(.001,m.r+m.g+m.b); float sh=min(1.15,diffuseColor.g/.72); vec3 t=diffuseColor.rgb;
 float dark=1.-smoothstep(.05,.09,max(t.r,max(t.g,t.b))); cloth=max(k,dark); vec3 q=vRest*vec3(1150.,900.,1150.); float f=(1.-clamp(length(fwidth(q))*.55-.25,0.,1.))*cloth; float knit=sin(q.x+q.z)*sin(q.y);
 diffuseColor.rgb=mix(t,dye*sh,k)*(1.+.10*f*knit); }`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.62,.56,cloth);'); lit(s); };
    return { geo: k.geo, material, dye(c) { c.forEach((h, i) => ink[i].set(h)); } }; }); p.catch(() => kits.delete(name)); kits.set(name, p); } return kits.get(name); }
