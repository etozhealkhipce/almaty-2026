// The cars of the traffic as pictures: ready-made models with a free licence (public/cars/LICENSES.md), made ready by tools/cars (docs/CARS.md), drawn in five
// calls whatever stands in the street (THREE.BatchedMesh): paint, glass, trim with lamps and wheels, plates and boards, the shade under the car.
//  cars.bin = middle and far level of every kind, loaded at the start; near.bin = the full level, fetched when the game already runs (until then the middle one stands in)
//  loadCars(buffer) → {kinds, looks: which kinds belong to which `ty` of the traffic, materials …}      createFleet(cars, n, …) → the instances (life.js)
// Per car, in one float texture (aX in the shaders): x wheel angle + 8 x steering, y fade + 2 x damage slot, z plate + 128 brake + 256 driven + 512 x (pitch, roll),
//  w livery (0 none, 1 taxi, 2 police, 3 city bus, 4 trolleybus) + 8 left turn light + 16 x dirt (0..15) + 256 right turn light; both = hazard lights
// Per vertex aW: x > 0 = part of a wheel whose centre is (y,z) = aW (y + 10 = the rim); x < 0 = what it is, see tools/cars/labels.json,
//  then y > 0 = a lamp that serves as turn light as well, from |x| = y outwards (turnLamps).
import * as THREE from 'three'; import { castAs, castPart } from './depth.js'; import { MeshoptDecoder } from 'meshoptimizer'; import { print } from './print.js'; import { small, thin } from './small.js';
await MeshoptDecoder.ready;
/** kinds of each ty with their share of the traffic; moving = only among driven cars */
export const LOOKS = [
  [['sedan', 62], ['tucson', 14], ['duster', 7], ['prius', 12], ['tesla', 5]],
  [['tucson', 36], ['santafe', 20], ['duster', 14], ['patrol', 16], ['q7', 14]],
  [['vaz', 58], ['duster', 24], ['micra', 18]],
  [['rosa', 1]],
  [['gazelle', 57], ['ducato', 22], ['sprinter', 21]],
  [['bus', 1]] ];
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; };
export const BOARDS = ['37  Көк базар — Парк', '92  Саяхат — Орбита', '121  Барахолка — Центр', '12  Т  Вокзал — Атакент'];
/** 128 number plates of the 2012 pattern (white, flag and KZ on the left, region on the right; the numbers are invented) and the lit boards of the buses */
function plates() {
  const A = 'ABCDEKMOPTXYZ', q = i => Math.abs(Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1;
  return canvasTex(2048, 1152, c => { for (let i = 0; i < 128; i++) { const x = i % 8 * 256, y = 128 + (15 - Math.floor(i / 8)) * 64, L = k => A[Math.floor(q(i * 9 + k) * A.length)];
      c.save(); c.translate(x, y); c.scale(.5, 64 / 110); c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 512, 110); c.strokeStyle = '#111'; c.lineWidth = 6; c.strokeRect(5, 5, 502, 100);
      c.fillStyle = '#17a3b8'; c.fillRect(20, 20, 50, 32); c.fillStyle = '#f5cf3a'; c.beginPath(); c.arc(45, 35, 9, 0, 7); c.fill();
      c.fillStyle = '#111'; c.textAlign = 'center'; c.font = 'bold 30px Arial'; c.fillText('KZ', 45, 88); c.font = 'bold 82px "Arial Narrow",Arial'; c.fillText(String(100 + Math.floor(q(i * 9) * 899)) + ' ' + L(1) + L(2) + L(3), 235, 85, 300); c.fillRect(400, 8, 5, 94); c.font = 'bold 72px "Arial Narrow",Arial'; c.fillText(q(i * 9 + 5) < .8 ? '02' : ['05', '01', '19'][i % 3], 455, 82); c.restore(); }
    BOARDS.forEach((t, i) => { const x = i % 2 * 1024, y = (i >> 1) * 64; c.fillStyle = '#050505'; c.fillRect(x, y, 1024, 64); c.fillStyle = '#ffa531'; c.font = 'bold 52px Arial'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText(t, x + 512, y + 35, 1000); c.fillStyle = '#050505'; for (let k = 0; k < 1024; k += 4) c.fillRect(x + k, y, 1, 64); for (let k = 0; k < 64; k += 4) c.fillRect(x, y + k, 1024, 1); }); });
}

/** what all five materials share: aX from the texture, fade, springs, wheels */
function base(m, key, shared, { parts = false, uv = false } = {}) {
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { prev?.call(m, s, r); s.uniforms.tX = shared.tX;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform highp sampler2D tX;vec4 aX;varying float vFd;varying vec3 vOb,vNo;${parts ? 'attribute vec2 aW;varying float vLm;varying vec4 vSt;varying vec3 vEy;varying float vLv;' : ''}`)
      .replace('#include <uv_vertex>', `{int q=int(getIndirectIndex(gl_DrawID));aX=texelFetch(tX,ivec2(q%64,q/64),0);}${parts ? '\nfloat wC=cos(mod(aX.x,8.)),wS=-sin(mod(aX.x,8.));' : ''}\n#include <uv_vertex>${uv ? '\nvMapUv=uv.x<1.5?(uv+vec2(mod(aX.z,8.),floor(mod(aX.z,128.)/8.)))/vec2(8.,18.):(vec2(uv.x-2.,uv.y+17.)+vec2(mod(aX.z,2.),-step(3.5,mod(aX.w,8.))*1.))/vec2(2.,18.);' : ''}`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvNo=objectNormal;' + (parts ? 'if(aW.x>0.)objectNormal.yz=vec2(objectNormal.y*wC-objectNormal.z*wS,objectNormal.y*wS+objectNormal.z*wC);' : ''))
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvFd=aX.y;vOb=position;${parts ? `if(aW.x>0.){vec2 h=vec2(mod(aW.x,10.),aW.y),q=transformed.yz-h;transformed.yz=h+vec2(q.x*wC-q.y*wS,q.x*wS+q.y*wC);}
vLm=aW.x;vLv=mod(aX.w,8.);vSt=vec4(mod(floor(aX.z/128.),2.),mod(floor(aX.z/256.),2.),mod(floor(aX.w/8.),2.)+2.*floor(aX.w/256.),mod(floor(aX.w/16.),16.)/15.);${key === 'detail' ? 'vLv=aW.x<0.?aW.y:0.;' : ''}if(aW.x<-.5&&aW.x>-1.5&&vSt.y<.5)transformed=vec3(0.,.5,0.);vEy=transpose(mat3(batchingMatrix))*(cameraPosition-(modelMatrix*batchingMatrix*vec4(position,1.)).xyz);` : ''}`)
      .replace('#include <project_vertex>', `{float kk=floor(aX.z/512.),pit=(mod(mod(kk,64.)+32.,64.)-32.)*.0025,rol=(mod(floor(kk/64.)+32.,64.)-32.)*.0025,st=(mod(floor(aX.x/8.)+60.,121.)-60.)*.01;
   ${parts ? `if(aW.x>0.){if(aW.y<0.){vec3 h=vec3(sign(transformed.x)*.78,0.,aW.y),d=transformed-h;float c=cos(st),n=sin(st);transformed=h+vec3(d.x*c+d.z*n,d.y,-d.x*n+d.z*c);}}else` : ''}
   {vec3 d=transformed;d.y-=.55;d.yz=vec2(d.y*cos(pit)-d.z*sin(pit),d.y*sin(pit)+d.z*cos(pit));d.xy=vec2(d.x*cos(rol)-d.y*sin(rol),d.x*sin(rol)+d.y*cos(rol));d.y+=.55;transformed=d;}}
   #include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vFd;varying vec3 vOb,vNo;${parts ? 'varying float vLm;varying vec4 vSt;varying vec3 vEy;varying float vLv;' : ''}`).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vFd<.99){vec2 g=mod(floor(gl_FragCoord.xy),4.);if(fract(dot(g,vec2(.4375,.1875))+.03)>=vFd)discard;}'); };
  m.customProgramCacheKey = () => 'car6-' + key; return m;
}
const NOISE = 'float cH(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float cN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cH(i),cH(i+vec2(1,0)),f.x),mix(cH(i+vec2(0,1)),cH(i+vec2(1,1)),f.x),f.y);}\n';
/** dust of the summer: most of it low on the sides and behind the wheels, a film on top */
const DIRT = 'float dn=.55*cN(vOb.zy*vec2(2.2,4.))+.45*cN(vOb.zx*9.+vOb.y*7.),dust=vSt.w*clamp((.95*smoothstep(.85,.2,vOb.y)+.16+.22*smoothstep(.6,1.,vNo.y))*(.35+1.1*dn),0.,.85);';

function materials(shared) {
  const paint = new THREE.MeshPhysicalMaterial({ color: '#d9d6d0', metalness: .32, roughness: .4, clearcoat: 1, clearcoatRoughness: .045 }), glass = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#070b0c', roughness: .04, metalness: 0, envMapIntensity: 1.25, transparent: true, opacity: .5, depthWrite: false, premultipliedAlpha: true }), detail = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .05 }), plate = new THREE.MeshStandardMaterial({ map: plates(), roughness: .5 });
  paint.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE + 'float cDust=0.;')
    // liveries: the side of the body as a drawing in metres
    .replace('#include <color_fragment>', `#include <color_fragment>
{${DIRT}float lv=vLv,sd=smoothstep(.55,.75,abs(vNo.x)),px=fwidth(vOb.y)+fwidth(vOb.z)+1e-4;
 if(lv>.5&&lv<1.5){float b=sd*step(.62,vOb.y)*step(vOb.y,.80);vec2 c=floor(vec2(vOb.z,vOb.y-.62)/.06);float k=mix(mod(c.x+c.y,2.),.5,smoothstep(.02,.09,px));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.02),vec3(.95,.62,.02),k),b*step(-1.05,vOb.z)*step(vOb.z,1.2)*step(.06,abs(abs(vOb.y-.71)-.09)+.06));}
 else if(lv>1.5&&lv<2.5){float y=vOb.y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.05,.27),sd*smoothstep(.60-px,.60+px,y)*smoothstep(.845+px,.845-px,y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.56,.02),sd*smoothstep(.565-px,.565+px,y)*smoothstep(.592+px,.592-px,y));}
 else if(lv>2.5&&lv<4.5){float w=vOb.y-(1.02+.2*sin(vOb.z*.62+.4)-.045*vOb.z),t=smoothstep(-px,px,w),u=smoothstep(-px,px,w-.13);vec3 a=lv<3.5?vec3(.055,.36,.075):vec3(.02,.16,.42),b=lv<3.5?vec3(.86,.62,.03):vec3(.75,.78,.8);diffuseColor.rgb=mix(a,mix(vec3(.93,.93,.9),b,1.-smoothstep(-px,px,vOb.y-2.52)*0.),t);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93),t*(1.-u));}
 cDust=dust;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.225,.17),dust*.62);}`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.85,cDust);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metalness*(1.-cDust);').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=1.-.85*cDust;material.clearcoatRoughness=min(1.,material.clearcoatRoughness+.35*cDust);'); };
  detail.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE + 'float cDust=0.;')
    .replace('#include <color_fragment>', `#include <color_fragment>
#define IS(a) (step(a-.5,-vLm)*step(-vLm,a+.5))
float f2=IS(2.),f3=IS(3.),cabin=IS(4.)+IS(1.),f5=IS(5.),metal=IS(7.),f8=IS(8.),f9=IS(9.),slat=IS(10.),blk=IS(12.),hub=step(.01,vLm),lamp=f2+f3+f5+f9,cell=0.,night=clamp(uWx[1].y*1.4,0.,1.),sig=step(.5,vOb.x>0.?floor(vSt.z*.5+.25):mod(floor(vSt.z+.5),2.)),turn=sig*max(f9,step(.05,vLv)*step(vLv,abs(vOb.x)));
if(lamp>.5){// the reflector lies 3 cm behind the lens
 vec3 e=normalize(vEy),q=vOb-e*.034/max(.35,abs(e.z)+abs(e.x)*.6);vec2 u=vec2(q.x+q.z*.8,q.y)/vec2(.026,.024),f=fract(u)-.5;float px=length(fwidth(u));cell=mix(.42,1.-smoothstep(.0,.55,length(f)),1.-smoothstep(.3,1.,px));diffuseColor.rgb*=mix(.45,1.45,cell);}
if(slat>.5){float u=vOb.y/.026,p=fwidth(u),k=mix(smoothstep(.12,.3,abs(fract(u)-.5)),.6,smoothstep(.35,1.1,p));diffuseColor.rgb*=mix(.35,2.1,k);}
{${DIRT}dust*=(1.-cabin)*(1.-.75*lamp)*(1.-.4*metal);if(vLm>.01)dust=vSt.w*(.25+.5*dn);cDust=dust;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.17,.13),dust*.55);diffuseColor.rgb*=mix(vec3(1.),vec3(.35,.1,.02),turn);}`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(roughness,.07,min(1.,lamp+f8+blk)),1.,cabin);roughnessFactor=mix(roughnessFactor,.2,metal);if(hub>.5)roughnessFactor=vLm>5.?.28:.8;roughnessFactor=mix(roughnessFactor,.9,cDust);')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mix(metalness,.9,metal);if(vLm>5.)metalnessFactor=.55;')
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float drv=vSt.y,k5=.35+1.3*cell;totalEmissiveRadiance+=(f2*(vSt.x*vec3(2.1,.018,.012)*k5+drv*night*vec3(.55,.006,.004)*k5+vec3(.03,.0,.0)*cell)+f5*drv*(vec3(1.,.95,.84)*(.12+3.4*night)*(.6+.6*cell))+f8*drv*vec3(.9,.95,1.)*(.55+1.5*night))*(1.-.94*turn)+turn*vec3(1.9,.4,.004)*clamp(k5,.85,1.3);`)
    .replace('#include <opaque_fragment>', 'outgoingLight *= (1.-.6*cabin)*mix(smoothstep(.0014, .0022, max(vColor.r, max(vColor.g, vColor.b))),1.,hub);\n#include <opaque_fragment>'); };
  // tinted glass: what is behind it is dimmed, the reflection is added at full strength and hides more at a flat angle. A darker pane (rear windows) has a darker vertex colour
  glass.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a=vColor.r>.9?opacity:vColor.r>.4?.14:.8;/* window, clear lens of a lamp, dark window */').replace('#include <premultiplied_alpha_fragment>', '').replace('#include <opaque_fragment>', 'diffuseColor.a=mix(diffuseColor.a,.93,pow(1.-abs(dot(normal,normalize(vViewPosition))),3.));\n#include <opaque_fragment>'); };
  plate.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vMapUv.y>16./18.)totalEmissiveRadiance+=diffuseColor.rgb*2.2;'); };
  const ao = canvasTex(128, 256, (c, w, h) => { const d = c.createImageData(w, h), ss = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.max(0, Math.abs(x / (w - 1) * 2 - 1) - .55) / .45, v = Math.max(0, Math.abs(y / (h - 1) * 2 - 1) - .78) / .22; d.data[(y * w + x) * 4 + 3] = 215 * (1 - ss(0, 1, Math.hypot(u, v))); } c.putImageData(d, 0, 0); });
  const contact = new THREE.MeshBasicMaterial({ map: ao, color: '#000', transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  base(paint, 'paint', shared, { parts: true }); base(glass, 'glass', shared); base(detail, 'detail', shared, { parts: true }); base(plate, 'plate', shared, { uv: true }); base(contact, 'contact', shared);
  return { paint, glass, detail, plate, contact };
}

/* ---------- reading the file ---------- */
const u32 = (b, o) => new DataView(b.buffer, b.byteOffset).getUint32(o, true);
function read(b, base_, p) { const V = new Uint8Array(p.n * 12); MeshoptDecoder.decodeVertexBuffer(V, p.n, 12, b.subarray(base_ + p.V[0], base_ + p.V[0] + p.V[1])); const u = new Uint16Array(V.buffer), s = new Int16Array(V.buffer), P = new Float32Array(p.n * 3), N = new Float32Array(p.n * 3), G = new Uint8Array(p.n);
  for (let i = 0; i < p.n; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = p.lo[k] + u[i * 6 + k] * p.sc; let x = s[i * 6 + 3] / 2047, y = s[i * 6 + 4] / 2047; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)]; const l = Math.hypot(x, y, z); N[i * 3] = x / l; N[i * 3 + 1] = y / l; N[i * 3 + 2] = z / l; G[i] = V[i * 12 + 10]; }
  return { P, N, G, I: p.I.map(([n, o, l]) => { const ix = new Uint32Array(n); if (n) MeshoptDecoder.decodeIndexBuffer(new Uint8Array(ix.buffer), n, 4, b.subarray(base_ + o, base_ + o + l)); return ix; }) }; }
/** collects triangles for one part of one level of detail */
class Bag { constructor() { this.p = []; this.n = []; this.c = []; this.w = []; this.i = []; }
  put(m, ix, take, { mx = false, at = null, flag } = {}) { const map = new Map(), s = mx ? -1 : 1, [ax, ay, az] = at || [0, 0, 0]; for (let t = 0; t < ix.length; t += 3) { const L = take(m.G[ix[t]]); if (!L) continue; const q = [0, 1, 2].map(k => { const i = ix[t + k]; let v = map.get(i); if (v === undefined) { v = this.p.length / 3; map.set(i, v); this.p.push((m.P[i * 3] + ax) * s, m.P[i * 3 + 1] + ay, m.P[i * 3 + 2] + az); this.n.push(m.N[i * 3] * s, m.N[i * 3 + 1], m.N[i * 3 + 2]); this.c.push(...L.c); flag ? this.w.push(...flag(L)) : this.w.push(L.f, 0); } return v; }); mx ? this.i.push(q[0], q[2], q[1]) : this.i.push(...q); } }
  geo(color, aw) { const g = new THREE.BufferGeometry(), a = (k, d, n) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(d), n)); if (!this.i.length) { this.p.push(0, 0, 0, 0, 0, 0, 0, 0, 0); this.n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); this.c.push(0, 0, 0, 0, 0, 0, 0, 0, 0); this.w.push(0, 0, 0, 0, 0, 0); this.i.push(0, 1, 2); } a('position', this.p, 3); a('normal', this.n, 3); if (color) a('color', this.c, 3); if (aw) a('aW', this.w, 2); g.setIndex(this.i); return g; } }
const plateGeo = K => { const g = new Bag().geo(), p = [], n = [], u = [], ix = [], quad = (P, N, U) => { const o = p.length / 3; for (const q of P) p.push(...q); for (let i = 0; i < 4; i++) n.push(...N); u.push(...U); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }, S = [0, 0, 1, 0, 1, 1, 0, 1];
  for (const [front, y, z, tilt = 0, w = .26, h = .056] of K.plate) { const d = h * Math.sin(tilt), c = h * Math.cos(tilt), e = front ? 1 : -1; quad([[w * e, y - c, z - d * e], [-w * e, y - c, z - d * e], [-w * e, y + c, z + d * e], [w * e, y + c, z + d * e]], [0, 0, -e], S); }
  for (const [y, z, w, h, back] of K.info?.boards || []) { const e = back ? -1 : 1; quad([[w * e, y - h, z], [-w * e, y - h, z], [-w * e, y + h, z], [w * e, y + h, z]], [0, 0, -e], [2, 0, 3, 0, 3, 1, 2, 1]); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; };

/** how high the body is over a point z of its length (bonnet, screen, roof, boot): for whoever stands on it */
const heights = (H, LB, L) => { const n = 24, h = new Float32Array(n).fill(-1); for (const i of H.I[0]) { const x = Math.abs(H.P[i * 3]), y = H.P[i * 3 + 1], p = LB[H.G[i]].part; if (x < .1 || x > .55 || p !== 'paint' && p !== 'glass') continue; const k = Math.min(n - 1, Math.max(0, Math.floor((H.P[i * 3 + 2] / L + .5) * n))); if (y > h[k]) h[k] = y; }
  for (let k = 0; k < n; k++) if (h[k] < 0) { let a = k, b = k; while (a >= 0 && h[a] < 0) a--; while (b < n && h[b] < 0) b++; h[k] = a < 0 ? h[b] : b >= n ? h[a] : h[a] + (h[b] - h[a]) * (k - a) / (b - a); }
  return z => { const t = Math.min(n - 1, Math.max(0, (z / L + .5) * n - .5)), k = Math.min(n - 2, Math.floor(t)); return h[k] + (h[k + 1] - h[k]) * (t - k); }; };
const PART = ['paint', 'glass', 'detail'];
/** 'CAR2', length of the JSON, JSON, blobs → {head, mesh: p => {P,N,G,I}} */
function open(buf) { const b = new Uint8Array(buf); if (u32(b, 0) !== 0x32524143) throw new Error('cars.bin'); const jl = u32(b, 4); return { head: JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + jl))), mesh: p => read(b, 8 + jl, p) }; }
/** which lamps blink: the amber glasses always do (label 9). Most models have none, so there the outer part of the headlight and the whole tail lamp of that side serve as turn lights: aW.y */
function turnLamps(g, K) { const p = g.attributes.position, w = g.attributes.aW, ix = g.index.array, lamp = v => { const f = Math.round(-w.getX(v)); return f === 2 || f === 3 || f === 5 || f === 8 || f === 9 ? f : 0; }, X = v => Math.abs(p.getX(v));
  const nose = v => p.getZ(v) < 1 - K.L / 2 && p.getY(v) > .55 && p.getY(v) < 1.4 && X(v) < K.W * .49, stern = v => p.getZ(v) > 0 && p.getY(v) < 1.65, area = t => { const [a, b, c] = [ix[t], ix[t + 1], ix[t + 2]], q = (i, j) => [p.getX(j) - p.getX(i), p.getY(j) - p.getY(i), p.getZ(j) - p.getZ(i)], u = q(a, b), v = q(a, c); return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; };
  // each side for itself: the two lamps of a simplified model are not the same
  const mark = (ok, share) => { let any = false; for (const side of [-1, 1]) { const on = v => p.getX(v) * side > 0 && ok(v), l = []; let s = 0; for (let t = 0; t < ix.length; t += 3) if (on(ix[t])) { const a = area(t); s += a; l.push([(X(ix[t]) + X(ix[t + 1]) + X(ix[t + 2])) / 3, a]); } if (!l.length) continue; l.sort((a, b) => b[0] - a[0]); let e = s * share, k = 0; while (k < l.length - 1 && (e -= l[k][1]) > 0) k++; const from = Math.max(.3, l[k][0] - .03); for (let v = 0; v < p.count; v++) if (on(v)) w.setY(v, from); any = true; } return any; };
  let amber = 0; for (let t = 0; t < ix.length; t += 3) if (lamp(ix[t]) === 9 && nose(ix[t])) amber += area(t);
  // a model whose headlights have no label (or lost them in the far level): what lies where the headlight is
  if (amber < .015 && !mark(v => [3, 5, 8].includes(lamp(v)) && nose(v), .75)) mark(v => w.getX(v) < 0 && nose(v) && Math.abs(X(v) - K.lamp[0]) < .2 && Math.abs(p.getY(v) - K.lamp[1]) < .26, 1);
  mark(v => lamp(v) === 2 && stern(v) && X(v) > .3, 1); }
/** one level of one kind as three geometries: body B and a wheel W set down four times */
function level(K, LB, B, W, l) { const out = {}; for (const part of PART) { const G = new Bag(), t = g => { const p = LB[g].part; return p === part || part === 'paint' && p === 'paintm' ? LB[g] : null; }; G.put(B, B.I[l], t);
    if (part === 'detail') for (const z of K.wz) for (const mx of [false, true]) G.put(W, W.I[l], g => LB[g].part === 'wheel' ? LB[g] : null, { mx, at: [K.wx, K.R, z], flag: L => [K.R + 10 * L.f, z] });
    out[part] = G.geo(part !== 'paint', part !== 'glass'); } turnLamps(out.detail, K); return out; }
/** what the full level will need in the batches: [corners, indices] */
const room = K => PART.map(p => { const c = K.near.body, w = K.near.wheel.wheel, a = (c[p] || [0, 0]).slice(); if (p === 'paint' && c.paintm) { a[0] += c.paintm[0]; a[1] += c.paintm[1]; } if (p === 'detail') { a[0] += w[0] * 2 * K.wz.length; a[1] += w[1] * 2 * K.wz.length; } return [Math.max(3, a[0]), Math.max(3, a[1])]; });
/** the geometry of cars.bin without anything drawn: {labels, kinds: [{name,L,W,H,R,lamp,tail,plate,lid,roof,topY,room,lods: [null, middle, far]}]} */
export function readKinds(buf) { const f = open(buf), col = new THREE.Color(), LB = f.head.labels.map(([part, c, fl]) => ({ part, f: fl, c: col.set(c).toArray() }));
  return { LB, kinds: f.head.kinds.map((K, index) => { const B = f.mesh(K.body), W = f.mesh(K.wheel); return { ...K, index, topY: heights(B, LB, K.L), room: room(K), lods: [null, level(K, LB, B, W, 0), level(K, LB, B, W, 1)] }; }) }; }
/** near.bin → for kind i its full level; made one at a time, because each costs some milliseconds */
export function readNear(buf, cars) { const f = open(buf); return i => { const K = cars.kinds[i], q = f.head.kinds[i]; if (q.name !== K.name) throw new Error('near.bin does not belong to cars.bin'); return level(K, cars.LB, f.mesh(q.body), f.mesh(q.wheel), 0); }; }
/** the file as an ArrayBuffer → {kinds, by name, looks, materials M, types (for car-damage.js)} */
export function loadCars(buf) {
  const { LB, kinds } = readKinds(buf); for (const K of kinds) { K.plateG = plateGeo(K); K.contactG = new THREE.PlaneGeometry(K.W * 1.32, K.L * 1.12).rotateX(-Math.PI / 2).translate(0, .012, 0); }
  const shared = { tX: { value: null } }, M = materials(shared), by = Object.fromEntries(kinds.map(k => [k.name, k])), looks = LOOKS.map(l => l.filter(([n, w]) => by[n] && w).map(([n, w]) => [by[n].index, w]));
  return { LB, kinds, by, looks, shared, M, types: [{ parts: [M.paint, M.glass, M.detail, M.plate, M.contact].map(material => ({ material })) }] };
}
const unpack = async blob => { const b = await blob.arrayBuffer(), h = new Uint8Array(b, 0, 2); return h[0] === 31 && h[1] === 139 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b; };
/** the file as it comes from the net: packed (gzip), or already unpacked by a proxy on the way */
export const readCars = async blob => loadCars(await unpack(blob));
/** a kind for a car of that ty: r 0..1 */
export const pickLook = (cars, ty, r) => { const l = cars.looks[ty]?.length ? cars.looks[ty] : cars.looks.find(q => q.length); let s = 0; for (const q of l) s += q[1]; r *= s; for (const q of l) if ((r -= q[1]) <= 0) return q[0]; return l[0][0]; };

const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sp = new THREE.Sphere(), cp = new THREE.Vector3(), M4 = new THREE.Matrix4();
/** n instances; same calls as Lod: set(i, matrix), color, extra(i,x,y,z,w), look(i, kind), update(camera) */
export function createFleet(cars, n, { mid = .22, low = .09, cut = .021, far = small.on ? 200 : 330, detail = './cars/near.bin', slope = [0, 0], seat = null, gy = null } = {}) {
  const { kinds, M, shared } = cars, G = new THREE.Group(), X = new Float32Array(64 * Math.ceil(n / 64) * 4), tex = shared.tX.value = new THREE.DataTexture(X, 64, Math.ceil(n / 64), THREE.RGBAFormat, THREE.FloatType), m = new Float32Array(n * 16), kind = new Int16Array(n), lod = new Int8Array(n).fill(-1), PARTS = ['paint', 'glass', 'detail', 'plate', 'contact'];
  const mesh = PARTS.map((p, k) => { const geos = kinds.flatMap(K => p === 'plate' ? [K.plateG] : p === 'contact' ? [K.contactG] : [K.lods[1][p], K.lods[1][p], K.lods[2][p]]),
      // the near level gets its room now and its triangles later; until then the middle one lies there
      size = geos.map((g, q) => { const a = [g.attributes.position.count, g.index.count]; if (k > 2 || q % 3 || !detail) return a; const r = kinds[q / 3].room[k]; return [Math.max(a[0], r[0]), Math.max(a[1], r[1])]; }), B = new THREE.BatchedMesh(n, size.reduce((s, a) => s + a[0], 0), size.reduce((s, a) => s + a[1], 0), M[p]); B.ids = []; geos.forEach((g, q) => B.ids.push(!detail && k < 3 && q % 3 === 1 ? B.ids[q - 1]/* no full level will come: the middle one once */ : B.addGeometry(g, ...size[q]))); for (let q = 0; q < n; q++) { B.addInstance(B.ids[0]); B.setVisibleAt(q, false); } B.perObjectFrustumCulled = false; B.sortObjects = false; B.frustumCulled = false; B.userData.later = !!detail && k < 3; castAs(B, p === 'paint').castShadow = p === 'paint' || p === 'detail'; if (B.castShadow) castPart(B, id => id - id % 3 + 2); B.receiveShadow = p !== 'contact'; B.name = 'cars ' + p; G.add(B); return B; });
  const paint = mesh[0], geoOf = (k, l, p) => mesh[p].ids[p > 2 ? k : k * 3 + l]; for (const K of kinds) K.lods = null;// the batches have their own copy
  /** the full level: fetched once the cars are drawn, one kind at a time between frames */
  let asked = false; const full = async () => { const r = await fetch(print(detail)); if (!r.ok) throw new Error(detail + ' ' + r.status); const next = readNear(await unpack(await r.blob()), cars); for (let k = 0; k < kinds.length; k++) { await new Promise(f => setTimeout(f, 30)); const g = next(k); PARTS.slice(0, 3).forEach((p, q) => mesh[q].setGeometryAt(geoOf(k, 0, q), g[p])); } for (let q = 0; q < 3; q++) { mesh[q].userData.later = false; thin(mesh[q]); } };
  let gf = 0; const gY = gy ? new Float32Array(n).fill(NaN) : null, dirty = new Uint8Array(n).fill(1);
  // how big a car looks on the screen decides the level: mid, low and cut are heights in half-screen units (1 = the whole half height)
  // a small dip of the dither fade hides the change of the model; a car that becomes too small fades out and is left out
  const baseB = new Float32Array(n).fill(1), vis = new Float32Array(n).fill(1), tgt = new Uint8Array(n).fill(1), HY = .06, FADE = .12; let lastT = performance.now();
  return { group: G, mesh, n, kind, full,
    set(i, M) { m.set(M.elements, i * 16); dirty[i] = 1; }, color(i, c) { paint.setColorAt(i, c); }, look(i, k) { if (kind[i] !== k) { kind[i] = k; lod[i] = -1; } },
    extra(i, a, b, c, d) { X[i * 4] = a; X[i * 4 + 1] = b; X[i * 4 + 2] = c; X[i * 4 + 3] = d; baseB[i] = b; },
    update(cam) { if (!asked && detail) { asked = true; full().catch(e => console.warn('cars: the near level did not load', e.message)); } cam.getWorldPosition(cp); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let any = false; gf++;
      const now = performance.now(), dt = Math.min(.05, Math.max(0, (now - lastT) / 1000)); lastT = now; const p5 = cam.projectionMatrix.elements[5];
      for (let i = 0; i < n; i++) { const o = i * 16, x = m[o + 12], z = m[o + 14], dx = x - cp.x, dz = z - cp.z, d = Math.sqrt(dx * dx + dz * dz); const was = lod[i];
        let w;
        if (d > far) w = -1;
        else { const s = d > 1e-3 ? kinds[kind[i]].H * p5 / d : 1e9;
          if (was === 0) w = s < mid * (1 - HY) ? 1 : 0;
          else if (was === 1) w = s > mid * (1 + HY) ? 0 : s < low * (1 - HY) ? 2 : 1;
          else if (was === 2) w = s > low * (1 + HY) ? 1 : s < cut * (1 - HY) ? -1 : 2;
          else w = s < cut ? -1 : s < low ? 2 : s < mid ? 1 : 0; }
        if (w >= 0 && d > 28) { let y = m[o + 13]; if (gY) { let g = gY[i]; if (g !== g || ((gf + i) & 7) === 0) g = gY[i] = gy(x, z); y += g; } else y += slope[0] * x + slope[1] * z; sp.center.set(x, y + 1.5, z); sp.radius = kinds[kind[i]].L * .6 + .5; if (!fr.intersectsSphere(sp)) w = -1; }
        if (w >= 0) {
          any = true;
          if (was >= 0 && was !== w) { // another model of the same car: dither the change over
            for (let p = 0; p < mesh.length; p++) { const B = mesh[p]; B.setGeometryIdAt(i, geoOf(kind[i], w, p)); if (p === 3) B.setVisibleAt(i, w < 2); }
            lod[i] = w; tgt[i] = 1; if (vis[i] > .35) vis[i] = .35;
          } else if (was < 0 || was !== w) {
            for (let p = 0; p < mesh.length; p++) { const B = mesh[p]; B.setGeometryIdAt(i, geoOf(kind[i], w, p)); B.setVisibleAt(i, p < 3 || w < 2 || p === 4); }
            lod[i] = w; tgt[i] = 1; if (was === -2) vis[i] = 0;
          } else tgt[i] = 1;
        } else if (was >= 0) { tgt[i] = 0; any = true; }
        else { if (was !== -2) { for (let p = 0; p < mesh.length; p++) mesh[p].setVisibleAt(i, false); lod[i] = -2; } continue; }
        if (tgt[i]) { if (vis[i] < 1) vis[i] = Math.min(1, vis[i] + dt / FADE); }
        else { vis[i] = Math.max(0, vis[i] - dt / FADE); if (vis[i] <= 0) { for (let p = 0; p < mesh.length; p++) mesh[p].setVisibleAt(i, false); lod[i] = -2; continue; } }
        const b = baseB[i], sl = Math.floor(b * .5) * 2; X[i * 4 + 1] = sl + (b - sl) * vis[i];
        if (dirty[i] || was < 0) { M4.fromArray(m, o); if (seat) { seat(M4.elements, 0); } for (let p = 0; p < mesh.length; p++) mesh[p].setMatrixAt(i, M4); dirty[i] = 0; } }
      tex.needsUpdate = true; for (let p = 0; p < mesh.length; p++) mesh[p].visible = any; } };
}
