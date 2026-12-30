// What the simulation needs of one tile: the surface raster and the things one can run into. No three: worker, page and node.
import {TILE} from '../../tools/city/decode.mjs';import {feet,FEET} from './furniture.js';
export {TILE};
export const RES=.5,N=TILE/RES,CELL=4,NC=TILE/CELL;
export const KINDS=['tree','lamp','fence','post','stop','place','bin','bench','rail','gate'];
const K=Object.fromEntries(KINDS.map((k,i)=>[k,i]));
/** even-odd fill of rings ([x0,z0,x1,z1,…], not closed) into a square raster of n x n cells of size s */
export function fill(a,n,s,rings,val,only=-1){let lo=1e9,hi=-1e9,ne=0;for(const r of rings){ne+=r.length/2;for(let i=1;i<r.length;i+=2){if(r[i]<lo)lo=r[i];if(r[i]>hi)hi=r[i]}}
 const j0=Math.max(0,Math.ceil(lo/s-.5)),j1=Math.min(n-1,Math.floor(hi/s-.5));if(j1<j0)return;
 // edges by the row they start in: big areas have thousands of points
 const rows=j1-j0+1,head=new Int32Array(rows).fill(-1),next=new Int32Array(ne),X=new Float64Array(ne),D=new Float64Array(ne),E=new Int32Array(ne);let e=0;
 for(const r of rings){const m=r.length;for(let i=0,p=m-2;i<m;p=i,i+=2){let x0=r[p],z0=r[p+1],x1=r[i],z1=r[i+1];if(z0===z1)continue;if(z0>z1){let t=x0;x0=x1;x1=t;t=z0;z0=z1;z1=t}
  let a0=Math.ceil(z0/s-.5),a1=Math.ceil(z1/s-.5)-1;if(a1<j0||a0>j1)continue;if(a0<j0)a0=j0;if(a1>j1)a1=j1;if(a1<a0)continue;const d=(x1-x0)/(z1-z0);X[e]=x0+((a0+.5)*s-z0)*d;D[e]=d*s;E[e]=a1;next[e]=head[a0-j0];head[a0-j0]=e++}}
 const act=[],xs=[];for(let j=j0;j<=j1;j++){for(let q=head[j-j0];q>=0;q=next[q])act.push(q);xs.length=0;let w=0;for(let q=0;q<act.length;q++){const k=act[q];if(E[k]<j)continue;const x=X[k];let p=w-1;for(;p>=0&&xs[p]>x;p--){xs[p+1]=xs[p];act[p+1]=act[p]}xs[p+1]=x;act[p+1]=k;w++;X[k]=x+D[k]}act.length=w;
  
  const o=j*n;for(let k=0;k+1<xs.length;k+=2){let i0=Math.ceil(xs[k]/s-.5),i1=Math.ceil(xs[k+1]/s-.5);if(i0<0)i0=0;if(i1>n)i1=n;if(only<0){if(i1>i0)a.fill(val,o+i0,o+i1)}else for(let i=i0;i<i1;i++)if(a[o+i]===only)a[o+i]=val}}}
/** a stroke along a polyline */
export function stroke(a,n,s,P,w,val,step=2,only=-1){for(let i=0;i+step+1<P.length;i+=step){const ax=P[i],az=P[i+1],bx=P[i+step],bz=P[i+step+1],L=Math.hypot(bx-ax,bz-az);if(L<1e-3)continue;const ox=-(bz-az)/L*w/2,oz=(bx-ax)/L*w/2;fill(a,n,s,[[ax+ox,az+oz,bx+ox,bz+oz,bx-ox,bz-oz,ax-ox,az-oz]],val,only)}}
/** surface raster of a tile (codes of FORMAT.md) */
export function raster(T,n=N){const s=TILE/n,a=new Uint8Array(n*n);const late=[];for(const l of T.surfaces)for(const p of l.polys)if(p.thin)late.push(p);else fill(a,n,s,p,l.code);for(const p of late)for(const c of[0,8,10,11,12])fill(a,n,s,p,2,c);/* slits.js: over the lawn, whatever the order of the layers */for(const o of T.over||[])fill(a,n,s,[o.ring],o.code);/* the yards of landmarks */
 for(const q of T.strips||[])if(q.kind===2&&!q.open/* its zone gives the pit itself */)stroke(a,n,s,q.P,q.w+.8,9,3);
 for(const h of T.houses)if(!h.gone&&!((h.flags&1)&&h.min>2.5))fill(a,n,s,h.rings,4);for(const p of T.foreign||[])fill(a,n,s,p,4);return a}
/** things to run into, as typed arrays with a cell index: D = 8 floats each (x,z,ux,uz,hl,hw,r,kind), r>0 a circle */
export function solidsOf(T,extra=[]){const L=[];
 const circ=(x,z,r,k)=>L.push([x,z,1,0,0,0,r,K[k]]),box=(x,z,ux,uz,hl,hw,k)=>L.push([x,z,ux,uz,hl,hw,0,K[k]]);
 for(const t of T.trees)circ(t[0],t[1],.48,'tree');for(const l of T.lamps)circ(l[0],l[1],.26,'lamp');
 for(const s of T.stops||[])box(s[0],s[1],Math.cos(s[2]),Math.sin(s[2]),1.95,.85,'stop');
 for(const f of T.fences||[]){const P=f.P,hw=f.kind===2?.35:f.kind===1?.16:.1;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],l=Math.hypot(dx,dz);if(l<.05)continue;const m=Math.ceil(l/6);for(let k=0;k<m;k++){const q=(k+.5)/m;box(P[i]+dx*q,P[i+1]+dz*q,dx/l,dz/l,l/m/2+.05,hw,'fence')}}}
 for(const g of T.gates||[])if(!g.open)box(g.x,g.z,Math.cos(g.a),Math.sin(g.a),g.w/2,.12,'gate');
 for(const p of T.posts||[])circ(p.x,p.z,p.r,p.k);/* columns and pedestals of the landmarks */
 for(const b of T.boxes||[]){const m=Math.ceil(b.hl/3);for(let k=0;k<m;k++){const q=(k+.5)/m*2-1;box(b.x+b.ux*b.hl*q,b.z+b.uz*b.hl*q,b.ux,b.uz,b.hl/m+.05,b.hw,'fence')}}
 for(const t of T.things||[]){if(t[3]==='kiosk')continue;/* a box of the zone */const F=FEET[t[3]],k=t[3].startsWith('bench')?'bench':t[3].startsWith('bin')?'bin':F.h>1.4?'post':'gate';for(const b of feet(t[0],t[1],t[2],t[3]))box(...b,k)}
 for(const e of extra)e.r?circ(e.x,e.z,e.r,e.k):box(e.x,e.z,e.ux,e.uz,e.hl,e.hw,e.k);
 return index(L)}
export function index(L){const n=L.length,D=new Float32Array(n*8),cnt=new Uint32Array(NC*NC+1),each=(o,f)=>{const r=o[6]||Math.abs(o[2])*o[4]+Math.abs(o[3])*o[5],q=o[6]||Math.abs(o[3])*o[4]+Math.abs(o[2])*o[5],i0=Math.max(0,Math.floor((o[0]-r)/CELL)),i1=Math.min(NC-1,Math.floor((o[0]+r)/CELL)),j0=Math.max(0,Math.floor((o[1]-q)/CELL)),j1=Math.min(NC-1,Math.floor((o[1]+q)/CELL));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)f(j*NC+i)};
 L.forEach((o,i)=>{D.set(o,i*8);each(o,c=>{cnt[c+1]++})});for(let i=0;i<NC*NC;i++)cnt[i+1]+=cnt[i];const at=cnt.slice(),I=new Uint16Array(cnt[NC*NC]);L.forEach((o,i)=>each(o,c=>{I[at[c]++]=i}));return{D,cells:cnt,I,n}}
