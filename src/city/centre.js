import { centreCuts } from './centre-cuts.js';
import { centreFix as toleBi01 } from './zones/tole-bi-01.js';
import { centreFix as toleBi02 } from './zones/tole-bi-02.js';
import { centreFix as toleBi03 } from './zones/tole-bi-03.js';
import { centreFix as toleBi43 } from './zones/tole-bi-43.js';
import { centreFix as toleBi44 } from './zones/tole-bi-44.js';
import { centreFix as toleBi45 } from './zones/tole-bi-45.js';
import { centreFix as kazybek01 } from './zones/kazybek-bi-01.js';
import { centreFix as kazybek02 } from './zones/kazybek-bi-02.js';
import { centreFix as kazybek03 } from './zones/kazybek-bi-03.js';
import { centreFix as kazybek15 } from './zones/kazybek-bi-15.js';
import { centreFix as kazybek16 } from './zones/kazybek-bi-16.js';
import { centreFix as kazybek17 } from './zones/kazybek-bi-17.js';
import { centreFix as gogolya01 } from './zones/gogolya-01.js';
import { centreFix as gogolya02 } from './zones/gogolya-02.js';
// The hand-made centre as one more piece of the city: cut to the rectangle that the tiles leave free.
import {centreSites} from '../landmarks/sites.js';import {squareGround} from '../square/ground.js';
import {BufferGeometry,BufferAttribute,Mesh,Sphere,Vector3} from 'three';
const inR=(R,x,z,m=0)=>x>=R.x0-m&&x<=R.x1+m&&z>=R.z0-m&&z<=R.z1+m;
/** triangles {v:[x,z,…],i:[…]} cut at the rectangle */
export function cropMesh(m,R){const v=[],ix=[],map=new Map(),S=[[1,0,R.x1],[-1,0,-R.x0],[0,1,R.z1],[0,-1,-R.z0]],vert=k=>{let n=map.get(k);if(n===undefined){map.set(k,n=v.length/2);v.push(m.v[2*k],m.v[2*k+1])}return n};
 for(let t=0;t<m.i.length;t+=3){const T=[m.i[t],m.i[t+1],m.i[t+2]],q=T.map(k=>[m.v[2*k],m.v[2*k+1]]);if(q.every(p=>inR(R,p[0],p[1]))){ix.push(...T.map(vert));continue}
  let P=q;for(const[a,b,c]of S){const o=[];for(let i=0,j=P.length-1;i<P.length;j=i++){const p=P[j],r=P[i],dp=p[0]*a+p[1]*b-c,dr=r[0]*a+r[1]*b-c;if(dp<0&&dr>0||dp>0&&dr<0){const u=dp/(dp-dr);o.push([p[0]+(r[0]-p[0])*u,p[1]+(r[1]-p[1])*u])}if(dr<=0)o.push(r)}P=o;if(P.length<3)break}
  if(P.length<3)continue;const o=v.length/2;for(const p of P)v.push(p[0],p[1]);for(let i=1;i+1<P.length;i++)ix.push(o,o+i,o+i+1)}return{v,i:ix}}
/** open polylines [x,z,…] cut at the rectangle */
export function cropLines(L,R){const out=[];for(const P of L){let q=[];for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],dx=P[i+2]-ax,dz=P[i+3]-az;let a=0,b=1;for(const[p,d,lo,hi]of[[ax,dx,R.x0,R.x1],[az,dz,R.z0,R.z1]]){if(Math.abs(d)<1e-9){if(p<lo||p>hi)a=2;continue}let u=(lo-p)/d,w=(hi-p)/d;if(u>w){const t=u;u=w;w=t}a=Math.max(a,u);b=Math.min(b,w)}
   if(a>=b){if(q.length>2)out.push(q);q=[];continue}if(a>0||!q.length){if(q.length>2)out.push(q);q=[ax+dx*a,az+dz*a]}q.push(ax+dx*b,az+dz*b);if(b<1){out.push(q);q=[]}}if(q.length>2)out.push(q)}return out}
/** world.json without what lies outside the rectangle. Houses stay in the list (their numbers are keys elsewhere), see cropHouses */
export function cropCentre(W,R){// the ground reaches a hand's breadth under the tiles: two edges cut separately leave a hairline of sky between them
 const known=new Set(W.shops);W=kazybek16(kazybek15(kazybek03(kazybek02(kazybek01(toleBi45(toleBi44(toleBi43(toleBi03(toleBi02(toleBi01(W)))))))))));
 W=gogolya02(gogolya01(kazybek17(W)));
 // the ground before a shop door was measured when the world was built; a door that a zone adds was not there yet, and without an answer it is left out (src/buildings.js)
 W.ask={...W.ask};for(const s of W.shops)if(!known.has(s))W.ask['s'+s[0]+','+s[1]]??=1.6;
 const S={x0:R.x0-.12,x1:R.x1+.12,z0:R.z0-.12,z1:R.z1+.12},pt=l=>(l||[]).filter(p=>inR(R,p[0],p[1])),marks=[];for(let i=0;i<W.marks.length;i+=4)if(inR(R,W.marks[i],W.marks[i+1]))marks.push(W.marks[i],W.marks[i+1],W.marks[i+2],W.marks[i+3]);
 return centreCuts(squareGround(centreSites({...W,centre:R,road:cropMesh(W.road,S),pave:cropMesh(W.pave,S),grass:cropMesh(W.grass,S),aryk:cropMesh(W.aryk,S),roadEdge:cropLines(W.roadEdge,R),arykEdge:cropLines(W.arykEdge,R),marks,zebra:pt(W.zebra),trees:pt(W.trees),shrubs:pt(W.shrubs),lamps:pt(W.lamps),signals:pt(W.signals),busStops:pt(W.busStops),shops:pt(W.shops),inter:pt(W.inter),fences:cropLines(W.fences,R),outRoads:[]},R)))}
/** takes the houses whose middle lies outside out of the meshes of createBuildings */
export function cropHouses(group,W,R){const n=cutHouses(group,W,R);dropHouses(group,W.drops||[]);return n}
/** triangles that stand on the ground of a landmark (rings) go, whatever house, sign or pipe they belong to */
function dropHouses(group,rings){const out=[];for(const r of rings){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of r){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1])}const inside=(x,z)=>{if(x<a||x>b||z<c||z>d)return false;let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k};
 group.traverse(m=>{if(!m.isMesh||!m.geometry.index)return;const g=m.geometry,p=g.attributes.position.array,ix=g.index.array;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox;if(B.max.x<a||B.min.x>b||B.max.z<c||B.min.z>d)return;const q=[];for(let i=0;i<ix.length;i+=3){const u=ix[i]*3,v=ix[i+1]*3,w=ix[i+2]*3;if(!inside((p[u]+p[v]+p[w])/3,(p[u+2]+p[v+2]+p[w+2])/3))q.push(ix[i],ix[i+1],ix[i+2])}if(q.length===ix.length)return;if(q.length)g.setIndex(q);else out.push(m)})}
 for(const m of out)m.parent?.remove(m)}
function cutHouses(group,W,R){const keep=[],lose=[];for(const b of W.buildings){const n=b.P.length/2;let x=0,z=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<b.P.length;i+=2){const p=b.P[i],q=b.P[i+1];x+=p/n;z+=q/n;x0=Math.min(x0,p);x1=Math.max(x1,p);z0=Math.min(z0,q);z1=Math.max(z1,q)}const o={P:b.P,x0,x1,z0,z1};(inR(R,x,z)?keep:lose).push(o)}
 const D=(o,x,z)=>{if(x<o.x0-4||x>o.x1+4||z<o.z0-4||z>o.z1+4)return 1e9;const P=o.P;let c=false,b=1e9;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){if((P[i+1]>z)!==(P[j+1]>z)&&x<(P[j]-P[i])*(z-P[i+1])/(P[j+1]-P[i+1])+P[i])c=!c;const dx=P[i]-P[j],dz=P[i+1]-P[j+1],t=Math.max(0,Math.min(1,((x-P[j])*dx+(z-P[j+1])*dz)/(dx*dx+dz*dz||1)));b=Math.min(b,Math.hypot(x-P[j]-dx*t,z-P[j+1]-dz*t))}return c?-b:b};
 let gone=0;const out=[];group.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,p=g.attributes.position.array,ix=g.index.array,q=[];g.computeBoundingBox();const B=g.boundingBox;if(B.min.x>R.x0+60&&B.max.x<R.x1-60&&B.min.z>R.z0+60&&B.max.z<R.z1-60)return;
  // quads come as six indices in a row, roofs as three: decide by the triangle, neighbours in the list mostly share the house
  let last=null,lk=true;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;let k=lk;if(x>R.x0+60&&x<R.x1-60&&z>R.z0+60&&z<R.z1-60)k=true;else if(!last||D(last,x,z)>-.5){let bd=1e9;for(const o of keep){const d=D(o,x,z);if(d<bd){bd=d;last=o;k=true}}for(const o of lose){const d=D(o,x,z);if(d<bd){bd=d;last=o;k=false}}if(bd>1e8)k=inR(R,x,z);lk=k}if(k)q.push(ix[i],ix[i+1],ix[i+2]);else gone++}
  if(q.length===ix.length)return;if(!q.length){out.push(m);return}g.setIndex(q);
  // only the used corners count for the culling sphere
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const v of q)for(let j=0;j<3;j++){const w=p[v*3+j];if(w<lo[j])lo[j]=w;if(w>hi[j])hi[j]=w}g.computeBoundingSphere();g.boundingSphere.center.set((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2);g.boundingSphere.radius=Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2});
 for(const m of out)m.parent.remove(m);return gone}

/** the houses of the centre as blocks that hide what is behind them (src/visible.js): only those that stand well inside and are not replaced by a landmark */
export function centreBlocks(W,R,slope){const o=[],D=W.drops||[],pip=(x,z,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k};
 for(const b of W.buildings){if(b.m||b.h<2.4)continue;let P=b.P,A=0,x=0,z=0,ok=true,top=1e9;const n=P.length/2;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){A+=P[j]*P[i+1]-P[i]*P[j+1];x+=P[i]/n;z+=P[i+1]/n;top=Math.min(top,slope[0]*P[i]+slope[1]*P[i+1]);if(!inR(R,P[i],P[i+1],-3)||D.some(r=>pip(P[i],P[i+1],r)))ok=false}
  if(!ok||Math.abs(A)<36||D.some(r=>pip(x,z,r)||r.some(q=>{let k=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)if((P[i+1]>q[1])!==(P[j+1]>q[1])&&q[0]<(P[j]-P[i])*(q[1]-P[i+1])/(P[j+1]-P[i+1])+P[i])k=!k;return k})))continue;if(A<0){const q=[];for(let i=P.length-2;i>=0;i-=2)q.push(P[i],P[i+1]);P=q}o.push(n,top+b.h,...P)}return new Float32Array(o)}

/** The centre comes as some 350 small meshes. Put together by material in blocks of `size` metres they cost a fifth of the draw calls.
 *  Every mesh goes into the block of its middle; the originals are taken out and freed. Returns [before, after] */
export function mergeBlocks(group,size=440){group.updateMatrixWorld(true);const B=new Map(),inv=group.matrixWorld.clone().invert();let before=0;const v=new Vector3();
 group.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.geometry.isInstancedBufferGeometry||Array.isArray(m.material)||!m.geometry.index)return;const g=m.geometry;for(const a of Object.values(g.attributes))if(a.isInterleavedBufferAttribute)return;before++;if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere.center,at=Object.keys(g.attributes).sort().map(k=>k+g.attributes[k].itemSize+g.attributes[k].array.constructor.name+g.attributes[k].normalized).join();
  const k=[Math.floor(c.x/size),Math.floor(c.z/size),m.material.uuid,m.castShadow,m.receiveShadow,m.renderOrder,at].join('|');let l=B.get(k);l||B.set(k,l=[]);l.push(m)});
 for(const l of B.values()){if(l.length<2)continue;const f=l[0],G=new BufferGeometry();let V=0,I=0;for(const m of l){V+=m.geometry.attributes.position.count;I+=m.geometry.index.count}
  for(const k in f.geometry.attributes){const a=f.geometry.attributes[k],A=new a.array.constructor(V*a.itemSize);let o=0;for(const m of l){const s=m.geometry.attributes[k];A.set(s.array.subarray(0,s.count*s.itemSize),o);o+=s.count*s.itemSize}G.setAttribute(k,new BufferAttribute(A,a.itemSize,a.normalized))}
  const X=V>65535?new Uint32Array(I):new Uint16Array(I);let o=0,w=0;for(const m of l){const x=m.geometry.index.array,n=m.geometry.index.count;for(let i=0;i<n;i++)X[w++]=x[i]+o;o+=m.geometry.attributes.position.count}G.setIndex(new BufferAttribute(X,1));
  // a child with its own matrix is baked in
  let q=0;const p=G.attributes.position;for(const m of l){const n=m.geometry.attributes.position.count,M=m.matrixWorld.clone().premultiply(inv),e=M.elements;if(Math.abs(e[0]-1)+Math.abs(e[5]-1)+Math.abs(e[10]-1)+Math.abs(e[12])+Math.abs(e[13])+Math.abs(e[14])>1e-6)for(let i=0;i<n;i++){v.fromBufferAttribute(p,q+i).applyMatrix4(M);p.setXYZ(q+i,v.x,v.y,v.z)}q+=n}
  const sp=l.map(m=>m.geometry.boundingSphere),c=sp.reduce((a,b)=>a.add(b.center),new Vector3()).divideScalar(l.length);G.boundingSphere=new Sphere(c,Math.max(...sp.map(b=>b.center.distanceTo(c)+b.radius)));
  const O=new Mesh(G,f.material);O.name=f.name;O.castShadow=f.castShadow;O.receiveShadow=f.receiveShadow;O.renderOrder=f.renderOrder;O.customDepthMaterial=f.customDepthMaterial;O.frustumCulled=f.frustumCulled;for(const m of l){m.parent.remove(m);m.geometry.dispose()}group.add(O)}
 let after=0;group.traverse(m=>{if(m.isMesh)after++});return[before,after]}
