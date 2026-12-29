// The picture of the plywood kickers (their places and shape: solids.js, createRamps / placeRamps). One draw call.
import * as THREE from 'three';import {castAs} from './depth.js';import {deck} from './solids.js';
function paint(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=9;const R=()=>(s=s*16807%2147483647)/2147483647;
 g.fillStyle='#a98455';g.fillRect(0,0,512,512);
 // left half: the deck, boards across the way, worn in the middle; the lip in red and white
 for(let i=0;i<9;i++){const y=i*57;g.fillStyle=['#b08c5c','#a37c4c','#b89668','#9a7748'][i%4];g.fillRect(0,y,256,55);g.fillStyle='#0004';g.fillRect(0,y+55,256,2);g.fillStyle='#2b2118';for(const x of[10,120,240])g.fillRect(x,y+8,3,3)}
 for(let i=0;i<900;i++){g.fillStyle=R()<.5?'#6d4f2c26':'#e8cf9f22';g.fillRect(R()*256,R()*512,20+R()*60,1)}
 g.fillStyle='#2a262244';for(let i=0;i<14;i++){const x=70+R()*110;g.fillRect(x,R()*300,3+R()*4,120+R()*200)}
 for(let i=0;i<9;i++){g.fillStyle=i%2?'#c9c3b4':'#b32a1c';g.beginPath();g.moveTo(i*32-16,0);g.lineTo(i*32+16,0);g.lineTo(i*32,34);g.lineTo(i*32-32,34);g.fill()}
 g.fillStyle='#ded7c4';g.font='900 46px sans-serif';g.textAlign='center';g.save();g.translate(128,250);g.fillText('ЛЕТИ',0,0);g.font='700 22px sans-serif';g.fillText('на свой страх',0,28);g.restore();
 // right half: the sides, darker sheets with a stamp
 g.fillStyle='#8d6b42';g.fillRect(256,0,256,512);for(let i=0;i<500;i++){g.fillStyle=R()<.5?'#5a40222a':'#cfae7a1e';g.fillRect(256+R()*256,R()*512,30,1)}
 g.fillStyle='#4b3520';for(const x of[262,380,500])g.fillRect(x,0,7,512);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
/** a ramp 1 x 1 x 1: foot at the origin, jump towards -z */
function shape(){const P=[],U=[],I=[],n=8,H=u=>deck({h:1,len:1},u),v=(x,y,z,a,b)=>{P.push(x,y,z);U.push(a,b);return P.length/3-1},quad=(a,b,c,d)=>I.push(a,b,c,a,c,d);
 for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,y0=H(u0)+.01,y1=H(u1)+.01;
  quad(v(-.5,y0,-u0,0,u0),v(.5,y0,-u0,.5,u0),v(.5,y1,-u1,.5,u1),v(-.5,y1,-u1,0,u1));
  quad(v(.5,-.1,-u0,.5+u0*.5,0),v(.5,-.1,-u1,.5+u1*.5,0),v(.5,y1,-u1,.5+u1*.5,y1*.6),v(.5,y0,-u0,.5+u0*.5,y0*.6));
  quad(v(-.5,-.1,-u1,.5+u1*.5,0),v(-.5,-.1,-u0,.5+u0*.5,0),v(-.5,y0,-u0,.5+u0*.5,y0*.6),v(-.5,y1,-u1,.5+u1*.5,y1*.6))}
 quad(v(.5,-.1,-1,.5,0),v(-.5,-.1,-1,1,0),v(-.5,1.01,-1,1,.7),v(.5,1.01,-1,.5,.7));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
/** list of ramps, level(x,z) → floor they stand on; the group goes into the sheared world. set(list) after a change */
export function createRampModel(list,floor,max=128,seat=null){
 const m=new THREE.InstancedMesh(shape(),new THREE.MeshStandardMaterial({map:paint(),roughness:.86}),max),o=new THREE.Object3D();castAs(m).castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='ramps';
 const set=l=>{m.count=Math.min(max,l.length);for(let i=0;i<m.count;i++){const r=l[i];o.position.set(r.x,floor(r.x,r.z),r.z);o.rotation.y=r.a;o.scale.set(r.w,r.h,r.len);o.updateMatrix();seat?.(o.matrix.elements,0);m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true};
 set(list);return{mesh:m,set}}
