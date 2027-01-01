// The material of houses built from a baked kit (now: Nomad 2, src/landmarks/models/nomad2.js). Five sheets baked from high-poly parts in Blender lie in two texture
// arrays (colour with the shade of its own hollows; normal and roughness), a low picture over every house has the occlusion, the dirt and the tone of each bay.
// Light, haze, rain and night come from the same MeshStandardMaterial as everything else (src/light.js). Loaded when somebody comes near; if a file is missing,
// `state` becomes -1 and the landmarks build the house out of code as before.
import * as THREE from 'three';import {print} from '../print.js';import {small,once} from '../small.js';
const N=5;
async function pixels(url,w,h,tw=w,th=h,frame){const r=await fetch(print(url));if(!r.ok)throw new Error(url+' '+r.status);const im=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});try{if(im.width!==w||im.height!==h)throw new Error(url+' is '+im.width+'x'+im.height);const S=frame?Math.max(1,1048576/(tw*4)|0):Math.min(1024,tw),out=new Uint8Array(tw*th*4),cv=new OffscreenCanvas(tw,Math.min(th,S)),g=cv.getContext('2d',{willReadFrequently:true});for(let y=0;y<th;y+=S){const n=Math.min(S,th-y);if(frame)await frame();g.drawImage(im,0,y*h/th,w,n*h/th,0,0,tw,n);out.set(g.getImageData(0,0,tw,n).data,y*tw*4);if(!frame)await new Promise(f=>setTimeout(f))}return out}finally{im.close()}}
export function createBaked(base='./models/nomad2/'){
 // Keep the sampler objects stable so the material can compile before the pixels arrive.
 const S=small.baked||(!small.sheet?1024:small.sheet*2),H=S*2,colour=new THREE.DataArrayTexture(null,S,S,N),normal=new THREE.DataArrayTexture(null,S,S,N),house=new THREE.DataTexture(null,H,H);
 const api={state:small.on?-1:0/* a phone keeps the simple houses: these pictures take 130 MB */,mat:material(colour,normal,house),load,mesh};
 const tune=(t,srgb)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=8;t.generateMipmaps=true;if(srgb)t.colorSpace=THREE.SRGBColorSpace};
 tune(colour,true);tune(normal);tune(house);
 async function load(frame){if(api.state)return;api.state=1;try{
  const sheets=[[colour,'sheets-c.avif',1024,1024*N],[normal,'sheets-n.avif',1024,1024*N],[house,'house.avif',2048,2048]],read=async([t,name,w,h])=>{const{width,height,depth=1}=t.image;t.image.data=await pixels(base+name,w,h,width,height*depth,frame);if(!frame)t.needsUpdate=true};
  if(frame){for(const sheet of sheets)await read(sheet)}else{for(const t of [colour,normal,house])once(t);await Promise.all(sheets.map(read))}api.state=2;return [colour,normal,house];
 }catch(e){console.warn('baked houses: the simple model stays,',e.message);api.state=-1}}
 function mesh(p){const g=new THREE.BufferGeometry(),A=(n,a,k,f)=>g.setAttribute(n,new THREE.BufferAttribute(a,k,f));A('position',p.pos,3);A('normal',p.nor,4,true);A('aUv',p.uv,2);A('aL',p.ax,4);A('aT',p.tint,4,true);A('aH',p.hm,2,true);g.setIndex(new THREE.BufferAttribute(p.index,1));const s=p.sphere;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(s[0],s[1],s[2]),s[3]);return new THREE.Mesh(g,api.mat)}
 return api}
function material(c,n,h){const m=new THREE.MeshStandardMaterial({roughness:.85});m.customProgramCacheKey=()=>'baked1';
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{bC:{value:c},bN:{value:n},bH:{value:h}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aUv,aH;attribute vec4 aL,aT;varying vec2 bU,bM;varying vec3 bT;flat varying vec2 bL;').replace('#include <project_vertex>','#include <project_vertex>\nbU=aUv;bM=aH;bT=aT.rgb*(255./128.);bL=aL.xy;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray bC,bN;uniform sampler2D bH;varying vec2 bU,bM;varying vec3 bT;flat varying vec2 bL;float bAO=1.,bR=.85;vec3 bNm=vec3(0.,0.,1.);')
  .replace('#include <color_fragment>',`{float l=floor(bL.x+.5);vec3 u=vec3(bU,l),q=texture(bC,u).rgb*bT,n=texture(bN,u).rgb;
 /* the plain stucco, larger and turned, takes the repetition out of long walls (the other sheets have joints that would show twice) */if(l<2.5){vec3 w=vec3(.21,.72,.07);q*=mix(1.,dot(texture(bC,vec3(bU.yx*.23+.37,0.)).rgb,w)/max(.01,dot(textureLod(bC,vec3(.5,.5,0.),12.).rgb,w)),l<.5?.8:1.6);}
 if(bL.y>1.){vec3 h=texture(bH,bM).rgb;bAO=h.r;q*=(.88+.24*h.b)*mix(vec3(.97,.99,1.03),vec3(1.03,1.,.96),h.b);q=mix(q,q*vec3(.42,.385,.34),h.g*.9);n.b=mix(n.b,.95,h.g*.6);}else bAO=.88;
 q*=mix(1.,bAO,.4);bNm=vec3(n.rg*2.-1.,1.);bR=clamp(n.b,.08,1.);diffuseColor.rgb=q;}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=bR;')
  .replace('#include <normal_fragment_maps>','{vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);bool f=abs(N.y)>.72;vec3 t=f?vec3(1.,0.,0.):normalize(vec3(N.z,0.,-N.x)),b=f?vec3(0.,0.,-1.):cross(N,t);normal=normalize((viewMatrix*vec4(normalize(t*bNm.x+b*bNm.y+N*bNm.z),0.)).xyz);}')
  .replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=bAO;reflectedLight.indirectSpecular*=bAO;')};return m}
