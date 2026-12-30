// Everything the bicycle cannot ride through, without rendering, so tools/test-ride.mjs can check it in node.
import {LEN,HW} from './traffic.js';import {GATES} from './gates.js';
const paved=s=>s===1||s===2;
/** how high the standing things are: whoever flies higher passes over */
export const TOP={fence:1.1,bench:.55,memorial:.6,post:3,lamp:6,tree:5,stop:2.5,place:2.6,bin:.9,gate:1.1,rail:.15};
/** height of the floor by surface code: road 0, ditch 5 cm, everything else a kerb higher */
export const level=s=>s===1?0:s===3?.05:.14;
/** how high a car is at the point (x,z): bonnet and boot, cabin, a bus all over; .14 more in a yard, where it stands on the grass */
export const carTop=(c,x,z)=>c.kind&&c.ty<3?c.kind.topY(-((x-c.x)*c.ux+(z-c.z)*c.uz))+(c.y||0):c.ty===3||c.ty===5?3:c.ty>2?2.4:(Math.abs((x-c.x)*c.ux+(z-c.z)*c.uz)<(LEN[c.ty]||4.4)*.27?1.46:.96)+(c.y||0);
/** Benches, bins and corner signal posts: [x,z,ry]. One place for the picture and for the collisions. */
export function placeProps(W,at,extra=[]){
 const bench=[],bin=[],light=[];
 W.lamps.forEach((l,i)=>{if(l[3])return;const f=l[2],x=l[0]+Math.cos(f)*2.2,z=l[1]-Math.sin(f)*2.2;if(at(x,z)===0)(i%5===4?bin:bench).push([x,z,f])});
 if(W.square){bench.push(...W.square.benches);bin.push(...W.square.bins)}/* where they really stand: src/square/plan.js */
 for(const p of W.signals)for(let k=0;k<4;k++){const a=-.088+k*Math.PI/2+Math.PI/4;for(let d=5;d<22;d+=.7){const x=p[0]+Math.cos(a)*d,z=p[1]+Math.sin(a)*d,s=at(x,z);if(s!==1&&s!==4){if(!light.some(o=>Math.hypot(o[0]-x,o[1]-z)<6))light.push([x,z,-.088+k*Math.PI/2]);break}}}
 // the same rule as in life.js for junctions that the map has no lights for
 const post=[];for(const p of extra)for(let k=0;k<4;k++){const a=-.088+k*Math.PI/2+Math.PI/4;for(let d=5;d<22;d+=.7){const x=p[0]+Math.cos(a)*d,z=p[1]+Math.sin(a)*d,s=at(x,z);if(s!==1&&s!==4){post.push([x,z]);break}}}
 return{bench,bin,light,post}}
/** Cuts the fences where a path or a drive crosses them, plus the hand-checked GATES. Fences are drawn from the result, so what looks open is open. */
export function openFences(W,at,gates=GATES){
 const out=[],D=.25;
 for(const f of W.fences){const P=[];// samples along the whole polyline
  for(let i=0;i+3<f.length;i+=2){const ax=f[i],az=f[i+1],dx=f[i+2]-ax,dz=f[i+3]-az,L=Math.hypot(dx,dz);if(L<.05)continue;const n=Math.max(1,Math.round(L/D)),ux=dx/L,uz=dz/L;
   for(let k=0;k<=n;k++){if(k===0&&P.length)continue;const x=ax+dx*k/n,z=az+dz*k/n;P.push({x,z,v:k===0||k===n,o:[-.9,0,.9].every(q=>paved(at(x-uz*q,z+ux*q)))})}}
  const N=P.length;if(N<2)continue;const cut=new Uint8Array(N);
  for(let i=0;i<N;i++)if(P[i].o){let j=i;while(j+1<N&&P[j+1].o)j++;const len=(j-i+1)*D;if(len>=1&&len<=16){const w=Math.max(1,Math.ceil((2.6-len)/2/D));for(let k=Math.max(0,i-w);k<=Math.min(N-1,j+w);k++)cut[k]=1}i=j}
  for(const g of gates)for(let i=0;i<N;i++)if(Math.hypot(P[i].x-g[0],P[i].z-g[1])<1.5)cut[i]=1;
  let q=[];const flush=()=>{if(q.length>1){const o=[];q.forEach((p,k)=>{if(k===0||k===q.length-1||p.v)o.push(p.x,p.z)});out.push(o)}q=[]};for(let i=0;i<N;i++)cut[i]?flush():q.push(P[i]);flush()}
 return out}
// ---- kickers: home-made plywood ramps. One list for the picture (ramps.js), the ride (drive.js) and the bodies (physics.js)
/** height of a ramp's deck u metres from its foot: flat at the foot, 1.25 times the average slope at the lip */
export const deck=(r,u)=>r.h*Math.pow(Math.max(0,Math.min(1,u/r.len)),1.25);
/** Ramps on a grid. h(x,z) → height of the deck there or 0; wall(x,z) → outward normal of its nearest side or back, for whoever hits it. add([{x,z,a,len,w,h}]):
 *  x,z = middle of the foot, a = heading of the jump. A city in tiles may add its own and take them away again with remove(list). */
export function createRamps(){
 const C=8,grid=new Map(),list=[],key=(x,z)=>Math.floor(x/C)*8192+Math.floor(z/C);
 const cells=(r,f)=>{const s=new Set();for(let u=0;u<=r.len;u+=r.len/3)for(const v of[-r.w/2,0,r.w/2])s.add(key(r.x+r.fx*u+r.fz*v,r.z+r.fz*u-r.fx*v));for(const k of s)f(k)};
 const add=l=>{for(const r of l){r.fx=-Math.sin(r.a);r.fz=-Math.cos(r.a);list.push(r);cells(r,k=>{let a=grid.get(k);a||grid.set(k,a=[]);a.push(r)})}};
 const remove=l=>{for(const r of l){const i=list.indexOf(r);if(i<0)continue;list.splice(i,1);cells(r,k=>{const a=grid.get(k),j=a?a.indexOf(r):-1;if(j>=0)a.splice(j,1)})}};
 const at=(x,z)=>{const a=grid.get(key(x,z));if(a)for(let i=0;i<a.length;i++){const r=a[i],dx=x-r.x,dz=z-r.z,u=dx*r.fx+dz*r.fz,v=dx*r.fz-dz*r.fx;if(u>0&&u<r.len&&Math.abs(v)<r.w/2)return r}return null};
 return{list,add,remove,at,
  h(x,z){const r=at(x,z);return r?deck(r,(x-r.x)*r.fx+(z-r.z)*r.fz):0},
  wall(x,z){const r=at(x,z);if(!r)return[0,1];const dx=x-r.x,dz=z-r.z,u=dx*r.fx+dz*r.fz,v=dx*r.fz-dz*r.fx,b=r.len-u,s=r.w/2-Math.abs(v);if(b<s)return[r.fx,r.fz];const k=v<0?-1:1;return[r.fz*k,-r.fx*k]}}}
/** Where ramps stand: a clear run-up of 20 m that is mostly paved, a clear flight and landing, never on a street and not near the memorial. */
export function placeRamps(W,at,still,{max=46,seed=77,tries=24000}={}){
 let s=seed;const R=()=>(s=s*16807%2147483647)/2147483647,B=W.bounds,out=[];
 const far=(p,x,z,d)=>!p||Math.hypot((p[0]??p.x)-x,(p[1]??p.z)-z)>d;
 const segs=[];for(const t of W.streets||[])for(let i=2;i<t.P.length;i+=2)segs.push([t.P[i-2],t.P[i-1],t.P[i],t.P[i+1],t.w/2+1.5]);
 const street=(x,z)=>{for(const q of segs){const dx=q[2]-q[0],dz=q[3]-q[1],l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/l));if(Math.hypot(x-q[0]-dx*t,z-q[1]-dz*t)<q[4])return true}return false};
 for(let n=0;n<tries&&out.length<max;n++){const x=B.x0+70+R()*(B.x1-B.x0-140),z=B.z0+70+R()*(B.z1-B.z0-140),c=at(x,z);if(c!==1&&c!==2&&c!==0)continue;
  const a0=R()*6.283;let best=null;
  for(let k=0;k<12&&!best;k++){const a=a0+k*Math.PI/6,fx=-Math.sin(a),fz=-Math.cos(a);let ok=true,pave=0,m=0;
   for(let u=-20;u<27&&ok;u+=.8)for(const v of[-1.5,-.5,.5,1.5]){const px=x+fx*u+fz*v,pz=z+fz*u-fx*v,q=at(px,pz);if(q>2||still(px,pz)){ok=false;break}if(u<0){m++;if(q)pave++}}
   if(ok&&pave>m*.6)best={a,fx,fz}}
  if(!best||!far(W.flame,x,z,90)||!far(W.glory,x,z,90)||Math.hypot(x,z)<75||out.some(o=>Math.hypot(o.x-x,o.z-z)<62))continue;
  if(street(x,z)||street(x+best.fx*3,z+best.fz*3))continue;
  const big=R()<.45;out.push({x,z,a:best.a,len:big?3.8:2.7,w:big?2.4:2,h:big?1.25:.8})}
 return out}
/** hit(x,z): false, or true for a wall of the raster, or the outward normal [nx,nz] of the thing that was hit.
 *  After a positive answer, info.what says what it was ('wall','tree','lamp','bench','post','stop','fence','memorial','car') and info.obj is the car.
 *  info.top is the height of that thing in metres: whoever flies higher passes over it (a wall has 99).
 *  softBins: bins are not solid (they fly off when hit, see createPlayer). view(x,z): only what is tall and thick enough to hide the camera. */
export function createSolids(W,at,{parked=[],moving=[],props,fences=W.fences,softBins=false}={}){
 const info={what:'',obj:null,top:99},ramps=createRamps(),EDGE_K={lamp:1,post:1,fence:1,gate:1,bench:1},TALL={tree:1,car:1,memorial:1,stop:1,place:1};
 const C=4,grid=new Map(),items=[],key=(i,j)=>i*8192+j,put=(o,r)=>{items.push(o);for(let i=Math.floor((o.x-r)/C);i<=Math.floor((o.x+r)/C);i++)for(let j=Math.floor((o.z-r)/C);j<=Math.floor((o.z+r)/C);j++){const k=key(i,j);let a=grid.get(k);a||grid.set(k,a=[]);a.push(o)}};
 // crowns for the camera: how wide the leaves are at height y above the ground
 const crowns=new Map(),CR=[(y,h)=>y>h*.22&&y<h?h*.34:0,(y,h)=>y>h*.08&&y<h?h*.11:0,(y,h)=>y>h*.4&&y<h?h*.17:0,(y,h)=>y>h*.02&&y<h?(3.5*Math.pow(1-y/h,.78)+.35)*h/17:0];
 for(const t of W.trees){if(!(t[2]>0))continue;const R=Math.min(7,t[2]*.36)+.5;for(let i=Math.floor((t[0]-R)/C);i<=Math.floor((t[0]+R)/C);i++)for(let j=Math.floor((t[1]-R)/C);j<=Math.floor((t[1]+R)/C);j++){const k=key(i,j);let a=crowns.get(k);a||crowns.set(k,a=[]);a.push(t)}}
 const canopy=(x,y,z)=>{const a=crowns.get(key(Math.floor(x/C),Math.floor(z/C)));if(a)for(const t of a){const r=CR[t[3]|0](y,t[2]);if(r){const dx=x-t[0],dz=z-t[1];if(dx*dx+dz*dz<r*r)return true}}return false};
 const circle=(x,z,r,k)=>put({x,z,r,k},r),box=(x,z,ry,hl,hw,k,obj)=>put({x,z,ux:Math.cos(ry),uz:-Math.sin(ry),hl,hw,k,obj},Math.hypot(hl,hw));
 for(const t of W.trees)circle(t[0],t[1],.48,'tree');for(const l of W.lamps)circle(l[0],l[1],.26,'lamp');for(const p of W.posts||[])circle(p[0],p[1],p[2],'lamp');
 for(const c of parked)put({x:c.x,z:c.z,ux:c.ux,uz:c.uz,hl:LEN[c.ty]/2+.06,hw:HW[c.ty]+.06,k:'car',obj:c},LEN[c.ty]/2+1);
 for(const b of W.busStops||[]){const ry=Math.atan2(-b[3],b[2]);box(b[0],b[1],ry,1.95,.85,'stop')}
 if(props){for(const b of props.bench)box(b[0],b[1],b[2],.98,.42,'bench');if(!softBins)for(const b of props.bin)circle(b[0],b[1],.27,'bin');for(const l of[...props.light,...props.post])circle(l[0],l[1],.2,'post')}
 if(W.flame)box(W.flame[0],W.flame[1],0,6.55,6.55,'memorial');
 if(W.glory){const g=W.glory;box((g[0]+g[4])/2,(g[1]+g[5])/2,.11,3.4,10.3,'memorial')}
 for(const b of W.walls||[])box(b.x,b.z,b.ry,b.hl,b.hw,'memorial');
 for(const f of fences)for(let i=0;i+3<f.length;i+=2){const dx=f[i+2]-f[i],dz=f[i+3]-f[i+1],L=Math.hypot(dx,dz);if(L<.05)continue;// long runs go in as pieces so that a cell does not collect far segments
  const n=Math.ceil(L/6);for(let k=0;k<n;k++){const m=(k+.5)/n;put({x:f[i]+dx*m,z:f[i+1]+dz*m,ux:dx/L,uz:dz/L,hl:L/n/2+.05,hw:.1,k:'fence'},L/n/2+.1)}}
 const inBox=(o,x,z,hl,hw)=>{const dx=x-o.x,dz=z-o.z,a=dx*o.ux+dz*o.uz,b=dz*o.ux-dx*o.uz;if(Math.abs(a)>=hl||Math.abs(b)>=hw)return false;if(hl-Math.abs(a)<hw-Math.abs(b)){const s=a<0?-1:1;return[o.ux*s,o.uz*s]}const s=b<0?-1:1;return[-o.uz*s,o.ux*s]};
 const found=(k,obj=null,o=null,x=0,z=0)=>{info.what=k;info.obj=obj;info.top=k==='car'?carTop(obj||o,x,z):TOP[k]??99};
 // wall decor stands out of the footprint, hence the margin
 const wall=(x,z,m)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const s=at(x+i*m,z+j*m);if(s===4||s===9)return true}return false};
 const still=(x,z)=>{const a=grid.get(key(Math.floor(x/C),Math.floor(z/C)));if(a)for(const o of a){if(o.r){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d<o.r){found(o.k,null,o,x,z);return d>1e-3?[dx/d,dz/d]:[1,0]}}else{const h=inBox(o,x,z,o.hl,o.hw);if(h){found(o.k,o.obj,o,x,z);return h}}}
  if(wall(x,z,.28)){found('wall');return true}return false};
 const cars=(x,z)=>{for(const c of moving)if(c.live!==false&&Math.abs(c.x-x)<7&&Math.abs(c.z-z)<7){if(c.lv!=null&&W.gy&&Math.abs(c.lv-W.gy(x,z))>2.5)continue;/* on the bridge over him, or under it */const h=inBox(c,x,z,LEN[c.ty]/2+.06,HW[c.ty]+.06);if(h){found('car',c,c,x,z);return h}}return false};
 const view=(x,z)=>{const a=grid.get(key(Math.floor(x/C),Math.floor(z/C)));if(a)for(const o of a)if(TALL[o.k]){if(o.r){if(Math.hypot(x-o.x,z-o.z)<o.r)return true}else if(inBox(o,x,z,o.hl,o.hw))return true}return wall(x,z,.3)||!!cars(x,z)};
 // boxes that appear later (kiosks, the workshop: src/places.js), [{x,z,ry,hl,hw}]
 const add=list=>{for(const b of list)box(b.x,b.z,b.ry||0,b.hl,b.hw,'place')};
 /** Items whose cells touch the box, each once, pushed onto out: the chase camera steers round street furniture with it. */
 const itemsIn=(x0,z0,x1,z1,out)=>{const n=out.length;for(let i=Math.floor(x0/C);i<=Math.floor(x1/C);i++)for(let j=Math.floor(z0/C);j<=Math.floor(z1/C);j++){const a=grid.get(key(i,j));if(a)for(const o of a)if(EDGE_K[o.k]&&!out.includes(o,n))out.push(o)}};
 return{hit:(x,z)=>still(x,z)||cars(x,z),still,cars,view,canopy,itemsIn,info,add,items,ramps}}
/** Soft end of the map: distance to the line where the rider turns round, and the direction back. */
export const createEdge=(B,m=60)=>(x,z)=>{const q=[[x-B.x0-m,1,0],[B.x1-m-x,-1,0],[z-B.z0-m,0,1],[B.z1-m-z,0,-1]];let b=q[0];for(const e of q)if(e[0]<b[0])b=e;return{d:b[0],nx:b[1],nz:b[2]}};
