// The town at night from afar: one draw call of points of a steady size on the screen. Lamps stand along the main streets of overview.bin, a scatter of windows on the tall houses of far.bin.
// Nothing here lights anything. Near him the real lamps (weather-fx.js) take over; by day and in a power cut nothing is drawn.
import * as THREE from 'three';import {AIR_GLSL,wx} from '../light.js';
/** most points, distance between two lamps of a street, cells in which only one street may set lamps (two carriageways are one row of lights) */
export const MAX=20000,STEP=35,CELL=26;const REACH=15500;const WIDE=[18,15.5,12,9.5],POWER=[.7,.72,.72,.42],AVENUE=/^проспект|Аль-Фараби/;// the long avenues burn stronger: by them one finds his way from above
const h2=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)};
/** roads: [{cls,street,P}] of decodeOverview, names: streets.json, boxes: decodeFar, y(x,z): height → {pos:Float32Array xyz, look:Uint8Array [strength, whiteness, 0 lamp | 255 window, share of the near fade], n, lamps} */
export function plan(roads,names,boxes,y,max=MAX){
 const pos=new Float32Array(max*3),look=new Uint8Array(max*4),taken=new Map();let n=0;const put=(x,h,z,s,w,k)=>{const i=n++;pos[i*3]=x;pos[i*3+1]=y(x,z)+h;pos[i*3+2]=z;look[i*4]=s*255;look[i*4+1]=w*255;look[i*4+2]=k};
 const windows=Math.round(max*.2),free=(x,z,id)=>{const i=Math.floor(x/CELL),j=Math.floor(z/CELL);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const o=taken.get((i+a)*65536+j+b);if(o&&o.some(q=>q[2]!==id&&Math.hypot(q[0]-x,q[1]-z)<CELL))return false}return[i*65536+j]};
 // the main streets first, then the smaller ones nearest to the middle of the town, as many as there is room for; far out every second lamp is enough
 const order=roads.filter(r=>r.cls<4).map(r=>{const d=Math.hypot(r.P[0],r.P[1]);return{r,d,k:r.cls<3?d:1e6+d}}).filter(o=>o.d<REACH).sort((a,b)=>a.k-b.k);
 for(const{r,d}of order){const P=r.P,side=WIDE[r.cls]/2+1,power=r.cls<3&&AVENUE.test(names[r.street]||'')?1:POWER[r.cls],white=r.cls===0?.55:h2(r.street,7)<.3?.45:.08,step=STEP*(d<7000?1:2);let off=step*h2(P[0],P[1]),s=1;
  for(let i=2;i<P.length;i+=2){const dx=P[i]-P[i-2],dz=P[i+1]-P[i-1],L=Math.hypot(dx,dz);if(!L)continue;for(;off<L;off+=step){const x=P[i-2]+dx*off/L,z=P[i-1]+dz*off/L,c=free(x,z,r);if(!c)continue;if(n>=max-windows)break;const l=taken.get(c[0]);l?l.push([x,z,r]):taken.set(c[0],[[x,z,r]]);s=-s;put(x-dz/L*side*s,9.2,z+dx/L*side*s,power*(.86+.14*h2(x,z)),white,0)}off-=L}}
 const lamps=n,tall=boxes.filter(b=>b[5]>=12),share=Math.min(1,(max-n)/Math.max(1,tall.length));
 for(const b of tall){if(n>=max)break;const a=h2(b[0],b[1]);if(a>share)continue;const q=h2(b[1],b[0]),f=q*Math.PI*2;/* on the wall, not in the house */put(b[0]+Math.cos(f)*(b[2]+2),3+(b[5]-4)*h2(b[0]+3,b[1]),b[1]+Math.sin(f)*(b[2]+2),.3+.4*q,h2(b[0],b[1]+5)<.35?.8:.15,255)}
 return{pos,look,n,lamps}}
export function createCityLights({roads,names,boxes,y}){
 const{pos,look,n,lamps}=plan(roads,names,boxes,y),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aL',new THREE.BufferAttribute(look,4,true));g.setDrawRange(0,n);
 const uS={value:1},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:true,uniforms:{uWx:{value:wx},uS,fogColor:{value:new THREE.Color()},fogDensity:{value:0}},
  vertexShader:`uniform vec4 uWx[14];uniform float uS,fogDensity;attribute vec4 aL;varying vec3 vC;\n${AIR_GLSL}
 void main(){vec3 v=position-cameraPosition;float d=length(v),win=step(.5,aL.z);
 float k=uWx[1].y*.476*mix(smoothstep(240.,400.,d),smoothstep(1500.,3600.,d),win)*(1.-airK(fogDensity,v));/* the far houses near by show their own windows */
 // steady on the screen: never smaller than three pixels with soft edges, so a point that moves by less than a pixel does not flicker. Farther ones get weaker instead of smaller
 gl_PointSize=uS*mix(5.2,3.,smoothstep(300.,3000.,d));k*=aL.x*(.09+.91*exp(-d*.00036))*smoothstep(17000.,9000.,d);
 vC=mix(vec3(1.,.50,.16),vec3(1.,.80,.55),aL.y)*k*1.5;
 // the depth buffer knows only tens of metres out there, and the far plain is a coarse net: the point is tested nearer to the eye
 vec4 p=projectionMatrix*viewMatrix*vec4(position,1.),q=projectionMatrix*viewMatrix*vec4(position-v*min(.5,(8./d+.03+.07*smoothstep(2600.,5000.,d))),1.);p.z=q.z/q.w*p.w;gl_Position=k>.004?p:vec4(2.,2.,2.,1.);}`,
  fragmentShader:`varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(1.-smoothstep(.25,1.,r)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});
 const o=new THREE.Points(g,m);o.name='city-lights';o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=9;o.visible=false;
 const S=new THREE.Vector2();o.onBeforeRender=r=>{const t=r.getRenderTarget();uS.value=Math.max(1,(t?t.height:r.getDrawingBufferSize(S).y)/900)};
 return{points:o,n,lamps,/** once a picture: burns with the street lamps */update(){o.visible=wx[5]>.02}}}
