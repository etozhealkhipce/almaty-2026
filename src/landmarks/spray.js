// The transparent material of falling water: the jets of the landmarks' fountains and, since the ponds of Republic Square, the thin arcs that a zone draws (S.spray in draw(kit)).
// uv.x = -1…1 across the jet, uv.y = 0…1 along it: it widens, tears and fades towards the end. One clock for both, set by src/landmarks/index.js.
import * as THREE from 'three';import {NOISE} from '../util.js';
export const uT={value:0};
export function sprayMaterial(city=false){const spray=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true/* flat */,roughness:1});spray.customProgramCacheKey=()=>city?'city-spray':'landmark-spray';
 spray.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\n${city?'':'attribute vec2 aUv;'}varying vec2 lU;varying vec3 lW;`).replace('#include <project_vertex>',`#include <project_vertex>\nlU=${city?'uv':'aUv'};lW=(modelMatrix*vec4(transformed,1.)).xyz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT;varying vec2 lU;varying vec3 lW;'+NOISE).replace('#include <map_fragment>',`{float y=lU.y,x=abs(lU.x),w=.1+.75*pow(y,1.6);float core=smoothstep(w,w*.2,x);float n=vn(vec2(lW.x*6.+lW.z*6.,lW.y*3.-uT*9.))*.6+vn(vec2(lW.x*15.+lW.z*13.,lW.y*7.-uT*16.))*.5;float fall=smoothstep(.95,.3,x)*smoothstep(0.,.25,y)*.35*vn(vec2((lW.x+lW.z)*4.,lW.y*1.5+uT*7.));
 float a=(core*smoothstep(.25,.75,n+.25*(1.-y))+fall*smoothstep(.4,.8,n))*smoothstep(1.,.82,y);diffuseColor=vec4(vec3(.86,.9,.93),a*.75);}`).replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+normal*.3);')};
 return spray}
