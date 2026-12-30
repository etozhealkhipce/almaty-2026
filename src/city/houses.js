// Houses of a tile, made by src/buildings.js itself (worker only): small batches of neighbours, every house on its own tilted plane.
import './nodoc.js';// the shop signs are painted on the page, here only their places matter
import {pip,stamp} from '../../tools/solids.mjs';import {createBuildings} from '../buildings.js';import {series,bays} from './series.js';import {bit,BIT} from '../bits.js';import {tapGeo,owner,Soup,Buf,QS,TS,boxAt} from './soup.js';import {TILE,N,RES} from './sim.js';import {plinths,sills,balconies} from './walls.js';import {floorPlane,porch} from './slopes.js';
tapGeo();
import {raise,crown} from './tall.js';
const KMAP=['plain','retail','tower','flat','office','office','plain','plain','office','office'];
const CONC=[.42,.41,.385],WHITE=[.72,.71,.67],STEEL=[.2,.21,.21];
class Batch extends Array{static get [Symbol.species](){return Array}forEach(f){for(let i=0;i<this.own;i++){owner.i=this[i].ix;f(this[i],i)}owner.i=-1}}
const pairs=b=>{if(b.Q)return b.Q;b.Q=[];for(let i=0;i<b.P.length;i+=2)b.Q.push([b.P[i],b.P[i+1]]);return b.Q};
const area=P=>{let a=0;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)a+=P[j]*P[i+1]-P[i]*P[j+1];return a/2};
const seg2=(x,z,P)=>{let b=1e9;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const dx=P[i]-P[j],dz=P[i+1]-P[j+1],t=Math.max(0,Math.min(1,((x-P[j])*dx+(z-P[j+1])*dz)/(dx*dx+dz*dz||1))),q=(x-P[j]-dx*t)**2+(z-P[j+1]-dz*t)**2;if(q<b)b=q}return b};
/** every house its series; parts and sections that touch are one building: the small ones take the looks of the largest */
function dress(bs,X,Z){const own=bs.map((_,i)=>i),f=i=>{while(own[i]!==i)i=own[i]=own[own[i]];return i},at=new Map();
 bs.forEach((b,i)=>{b.sr=b.look?{k:b.look.k,wall:b.look.wall,roof:b.look.roof||null,sd:b.look.sd,known:true}:series(b,b.cx+X,b.cz+Z,Math.hypot(b.x1-b.x0,b.z1-b.z0));if(b.look||b.gar||b.kind===5||b.gone)return;for(let k=0;k<b.P.length;k+=2){const x=Math.round(b.P[k]),z=Math.round(b.P[k+1]);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const j=at.get((x+u)*65536+z+v);if(j!==undefined&&j!==i&&f(i)!==f(j)){const o=bs[j];if((o.h-b.h)**2<4||Math.min(o.a,b.a)<.4*Math.max(o.a,b.a))own[f(i)]=f(j)}}at.set(x*65536+z,i)}});
 const top=new Map();bs.forEach((b,i)=>{const r=f(i),o=top.get(r);if(!o||b.a>o.a)top.set(r,b)});bs.forEach((b,i)=>{const o=top.get(f(i));if(o!==b&&b.st===o.st&&o.sr.k!==4&&(o.k==='flat'||o.k==='tower')===(b.k==='flat'||b.k==='tower')&&(o.lv>2)===(b.lv>2))b.sr=o.sr});return f}
/** the houses of a tile as the builder wants them, each with its series (b.sr) */
export function houseList(T,tab,X,Z){
 const H=T.houses,bs=H.map((h,ix)=>{const P=h.rings[0].slice();let hs=h.rings.slice(1);const A=area(P);if(A<0){const q=[];for(let i=P.length-2;i>=0;i-=2)q.push(P[i],P[i+1]);P.splice(0,P.length,...q)}
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<P.length;i+=2){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i]);z0=Math.min(z0,P[i+1]);z1=Math.max(z1,P[i+1])}
  const gar=h.kind===6||h.kind===7&&h.h<=6;return{ix,gone:!!h.gone,P,H:hs,h:Math.max(2.2,h.h),m:h.flags&1?h.min:0,lv:Math.max(1,h.lv),c:tab.wall[h.wall]||'#d9c9a5',r:tab.roof[h.roofc]||'#77756f',s:['flat','hipped','gabled','dome','pyramid'][h.roof]||'flat',k:KMAP[h.kind]||'office',a:Math.abs(A),id:ix,st:h.flags&8?'g':h.flags&4?'h':undefined,x0,x1,z0,z1,cx:(x0+x1)/2,cz:(z0+z1)/2,kind:h.kind,part:!!(h.flags&2),gar:gar&&!h.look,look:h.look,doors:null}});
 for(const d of T.doors)if(bs[d.house]&&!bs[d.house].m)(bs[d.house].doors??=[]).push([d.x,d.z]);
 for(const b of bs)if(b.gar&&b.h>6)b.h=6;const one=dress(bs,X,Z);
 return{H,bs,one}}
/** T decoded tile, tab = index.json tables; raster a (detail only) gets the porches stamped in */
export function buildHouses(T,tab,hg,X,Z,a=null){
 const{H,bs,one}=houseList(T,tab,X,Z);raise(bs);
 // ---- floors: what touches and looks alike is one building and has one floor, unless the ground falls too much under it; parts stand on the floor of the house they belong to
 const inn=new Map();for(const l of[T.doors,T.fronts])for(const d of l){let q=inn.get(d.house);q||inn.set(d.house,q=[]);q.push([d.x+Math.cos(d.a)*1.2,d.z+Math.sin(d.a)*1.2])}
 const planes=new Array(bs.length),sets=new Map(),fall=l=>{let lo=1e9,hi=-1e9;for(const b of l)for(let i=0;i<b.P.length;i+=2){const v=hg.y(b.P[i]+X,b.P[i+1]+Z);lo=Math.min(lo,v);hi=Math.max(hi,v)}return hi-lo},set=l=>{const e=floorPlane(l.map(b=>b.P),l.flatMap(b=>inn.get(b.ix)||[]),hg,X,Z);for(const b of l)planes[b.ix]={...e}};
 /* the volumes of one described house (`one` in zones/README.md) share a floor on any slope */bs.forEach((b,i)=>{const r=b.look?.one||one(i);let l=sets.get(r);l||sets.set(r,l=[]);l.push(b)});for(const l of sets.values())if(l.length<2||l[0].look?.one||fall(l)<2)set(l);else for(const b of l)set([b]);
 for(const b of bs)if(b.part||b.m){let o=null;for(const c of bs)if(c!==b&&!c.part&&!c.m&&!c.gone&&b.cx>c.x0&&b.cx<c.x1&&b.cz>c.z0&&b.cz<c.z1&&(!o||c.a>o.a)&&pip([b.cx,b.cz],pairs(c)))o=c;if(o)planes[b.ix]={...planes[o.ix]}}
 bs.forEach(b=>{b.e=planes[b.ix]});const cells=new Map();{// quarter the tile until a batch has at most 70 houses
  const cut=(l,x,z,s)=>{if(!l.length)return;if(l.length<=70||s<40){cells.set(x+','+z+','+s,l);return}s/=2;const q=[[],[],[],[]];for(const b of l)q[(b.cx>=x+s?1:0)+(b.cz>=z+s?2:0)].push(b);q.forEach((m,i)=>cut(m,x+(i&1)*s,z+(i>>1)*s,s))};cut(bs.filter(b=>!b.gone),0,0,TILE)}
 const at=a?(x,z)=>{const i=x/RES|0,j=z/RES|0;return x<0||z<0||i>=N||j>=N?0:a[j*N+i]}:null;
 const aprons=[],shops=new Map();if(a)for(const f of T.fronts){let l=shops.get(f.house);l||shops.set(f.house,l=[]);l.push([f.x,f.z,Math.cos(f.a),Math.sin(f.a),tab.shops[f.kind]||'_']);if(f.deco||f.out)l.at(-1).deco=true}
 const F=[],roof=new Soup(),trim=new Soup(),met=new Soup(),gl=new Soup(),sign=new Soup(),frame=new Soup(),pane=new Soup(),bits=new Soup(),walls=new Map(),feet=[],/* the ground seen from the floor of a house */ground=(h,x,z)=>{const e=planes[h];return hg.y(x+X,z+Z)-e.a-e.gx*x-e.gz*z};
 const ek=(x,z,u,v)=>Math.fround(x)+','+Math.fround(z)+','+Math.fround(u)+','+Math.fround(v);
 for(const own of cells.values()){const L=new Batch();const W0=Math.min(...own.map(b=>b.x0))-6,W1=Math.max(...own.map(b=>b.x1))+6,V0=Math.min(...own.map(b=>b.z0))-6,V1=Math.max(...own.map(b=>b.z1))+6;for(const b of own)L.push(b);L.own=own.length;for(const b of bs)if(!b.gone&&b.x1>W0&&b.x0<W1&&b.z1>V0&&b.z0<V1&&!own.includes(b))L.push(b);
  const sh=[];own.forEach((b,i)=>{for(const s of shops.get(b.ix)||[]){const q=[...s,i];q.deco=s.deco;sh.push(q)}});
  // porches stand where the baked doors are (below), so the generator's own guesses are turned down
  const ask=new Proxy({},{get:(o,k)=>/^d\d+,\d+,\d+$/.test(k)?0:o[k],set:(o,k,v)=>{o[k]=v;return true}});
  for(const s of sh)if(s.deco)ask['s'+s[0]+','+s[1]]=1.2;
  const G=createBuildings({feet,aprons,buildings:L,shops:sh,streets:[],pip,at,ask,bounds:null});
  G.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,mt=m.material;
   if(g.isBufferGeometry){const q=g.attributes,p=q.position.array,n=p.length/12;for(const b of own){for(const r of[b.P,...b.H])for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length;walls.set(ek(r[i],r[i+1],r[j],r[j+1]),b.ix);walls.set(ek(r[j],r[j+1],r[i],r[i+1]),b.ix)}}
    for(let i=0;i<n;i++){const o=i*12,h=walls.get(ek(p[o],p[o+2],p[o+3],p[o+5]));F.push({h:h??own[0].ix,p:p.subarray(o,o+12),n:q.normal.array.subarray(i*12,i*12+3),c:q.color.array.subarray(i*12,i*12+3),F:q.aF.array.subarray(i*16,i*16+16),K:q.aK.array.subarray(i*16,i*16+4),D:Array.from(q.aD.array.subarray(i*16,i*16+4))})}
    walls.clear();return}
   const s=g.soup;if(!s)return;const R=mt.roughness,ck=mt.customProgramCacheKey?.(),to=ck==='roof2'?roof:ck==='bits'?bits:mt.map?(R>.3?sign:pane):R===.9?trim:R===.5?met:R===.6?frame:gl;
   for(const[k,S]of[['q',QS],['t',TS]]){const f=s[k],b=to[k],o=b.need(f.n);b.a.set(f.out,o);b.n+=f.n;for(let i=o+S-1;i<b.n;i+=S)if(b.a[i]<0){// shop fronts are drawn after the houses: nearest wall
     let x=0,z=0;const c=k==='q'?4:3;for(let v=0;v<c;v++){x+=b.a[i-S+1+v*3]/c;z+=b.a[i-S+3+v*3]/c}let bd=1e9,bi=own[0].ix;for(const h of own){if(x<h.x0-3||x>h.x1+3||z<h.z0-3||z>h.z1+3)continue;const d=seg2(x,z,h.P);if(d<bd){bd=d;bi=h.ix}}b.a[i]=bi}}})}
 crown(F,roof,bs);
 // ---- entrances from the data
 if(a){const byH=new Map();for(const f of F){let l=byH.get(f.h);l||byH.set(f.h,l=[]);l.push(f)}
  for(const d of T.doors){const b=bs[d.house];if(!b||b.m)continue;let be=null,bd=1.5;for(const f of byH.get(d.house)||[]){const ax=f.p[0],az=f.p[2],dx=f.p[3]-ax,dz=f.p[5]-az,L=Math.hypot(dx,dz);if(L<1.6)continue;const x=((d.x-ax)*dx+(d.z-az)*dz)/L,q=Math.abs((d.x-ax)*dz-(d.z-az)*dx)/L+Math.max(0,-x,x-L);if(q<bd){bd=q;be={f,x,L,ax,az,tx:dx/L,tz:dz/L}}}if(!be)continue;
   const{f,L}=be,[n,bw]=bays(f.K[0]+.5|0,L);let q=Math.max(0,Math.min(n-1,Math.floor((be.x-.45)/bw)));const x=.45+(q+.5)*bw;if((f.had??=new Set()).has(q)||f.had.size>3)continue;f.had.add(q);if(!f.D.includes(q)){const fr=f.D.indexOf(-9);if(fr<0)continue;f.D[fr]=q}
   const nx=f.n[0],nz=f.n[2],B=(S,o,y,z,w,h,dp,c)=>boxAt(S,be.ax+be.tx*(x+o)+nx*z,y,be.az+be.tz*(x+o)+nz*z,be.tx,be.tz,w,h,dp,c,y>1.6),W={A:[be.ax,be.az],t:[be.tx,be.tz],N:[nx,nz]},tr=[...f.c].map(v=>Math.min(.74,v*1.18+.06)),r=(d.house*37%97)/97;owner.i=d.house;const down=(w,dp,top,small)=>porch({trim,met},planes[d.house],hg,X,Z,a,[be.ax+be.tx*x,be.az+be.tz*x],[be.tx,be.tz],[nx,nz],w,dp,top,small);
   if(b.kind===2||b.kind===3){B(trim,0,1.45,.07,2,2.6,.14,tr.map(v=>v*.8));bit(bits,W,x,.18,1.16,2.12,.06,[[.12,.075,.05],[.09,.11,.13],[.16,.05,.04],[.08,.13,.1]][r*4|0],BIT.door,r*7%1,0,.12);if(r>.35&&x>2.4)bit(bits,W,x-1.75,1.15,.9,.75,.05,[.2,.27,.24],BIT.board,r,0,.02);B(trim,0,2.86,.78,2.7,.15,1.5,CONC);B(trim,0,.07,.85,2.3,.17,1.7,CONC);down(2.3,1.7,.155);for(const g of[-1,1])B(met,g*1.22,1.42,1.42,.06,2.75,.06,STEEL);B(met,.82,1.7,.16,.22,.3,.05,[.35,.36,.36]);
    if(x+3.7<L&&r<.6){const bc=[[.3,.17,.08],[.09,.2,.13],[.12,.18,.27]][r*19%3|0];const gy=ground(d.house,be.ax+be.tx*(x+2.4)+nx*.55,be.az+be.tz*(x+2.4)+nz*.55);B(trim,2.7,gy+.47,.55,1.6,.06,.42,bc);B(trim,2.7,gy+.82,.33,1.6,.26,.05,bc);for(const g of[-1,1])B(trim,2.7+g*.62,gy+.24,.55,.09,.42,.4,CONC);B(met,1.6,gy+.42,.5,.34,.58,.34,[.2,.23,.22])}}
   else if(b.kind===5||b.lv<=1&&b.a<260){const c=[[.12,.075,.045],[.16,.1,.05],[.1,.14,.12],[.2,.19,.17]][r*4|0];B(trim,0,.09,.55,1.6,.18,1.1,CONC);down(1.6,1.1,.18,true);{const e=be,P=(i,y)=>[e.ax+e.tx*(x+i)+nx*.045,y,e.az+e.tz*(x+i)+nz*.045];trim.quad(P(-.66,.18),P(.66,.18),P(.66,2.46),P(-.66,2.46),[nx,0,nz],null,WHITE)}bit(bits,W,x,.18,1.04,2.12,.055,c,BIT.door,r*7%1,0,.03);B(roof,0,2.62,.5,1.8,.05,1.1,[.17,.1,.08])}
   else if(b.kind===6||b.kind===7&&b.h<=6){bit(bits,W,x,.05,Math.min(3,L-.6),2.4,.08,[[.12,.19,.15],[.17,.17,.18],[.2,.1,.07]][r*3|0],BIT.garage,r)}
   else{if(!down(2.3,1.6,.42))for(let i=0;i<3;i++)B(trim,0,.07+i*.13,.75-i*.17,2.3,.18,1.5-i*.34,CONC);B(trim,0,1.7,.06,1.7,2.55,.12,tr);{/* two leaves of glass: the material draws the white frame at 0, 1 and 2 of uv, a box with uv in metres came out white */const e=be,P=(i,y)=>[e.ax+e.tx*(x+i)+nx*.145,y,e.az+e.tz*(x+i)+nz*.145];gl.quad(P(-.625,.5),P(.625,.5),P(.625,2.7),P(-.625,2.7),[nx,0,nz],[0,0,2,0,2,1,0,1],[.07,.075,.08])}B(trim,0,3.06,.6,2.2,.12,1.2,CONC)}owner.i=-1}}
 // the landing before a shop door lies at the height of the floor: where the ground is lower it gets a body and steps like every porch
  if(a)for(const[p,q,r]of aprons){const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,w=Math.hypot(q[0]-p[0],q[1]-p[1]),d=Math.hypot(r[0]-q[0],r[1]-q[1]);let bd=1e9,h=-1;for(const b of bs){if(b.gone||x<b.x0-3||x>b.x1+3||z<b.z0-3||z>b.z1+3)continue;const v=seg2(x,z,b.P);if(v<bd){bd=v;h=b.ix}}if(h<0)continue;owner.i=h;
   porch({trim,met},planes[h],hg,X,Z,a,[x,z],[(q[0]-p[0])/w,(q[1]-p[1])/w],[(r[0]-q[0])/d,(r[1]-q[1])/d],w,d,.155,false,{door:(u,v)=>T.doors.some(o=>Math.hypot(o.x-u,o.z-v)<1.3),out:T.fronts.some(o=>o.out&&Math.hypot(o.x-x,o.z-z)<2.6)});owner.i=-1}
 plinths(F,bs,T.doors,T.fronts);if(a){sills(trim.late=new Soup(),owner,F,bs,T.fronts,at);balconies(bits,owner,at)}
 return{feet,F,roof,trim,met,gl,sign,frame,pane,bits,planes,bs}}
/** everything between ankle and handlebar height over the ground becomes solid in the raster; houses = so many of the planes belong to houses, the rest to things that already stand on the lawn */
export function stampSoups(list,a,planes,houses,hg,X,Z){const out=[];for(const S of list){const A=S.q.a;for(let o=0;o<S.q.n;o+=QS){const w=A[o+26],e=w<houses?planes[w]:null;let y0=1e9,y1=-1e9;for(let k=0;k<12;k+=3){let y=A[o+k+1];if(e){const x=A[o+k],z=A[o+k+2];y+=e.a+e.gx*x+e.gz*z-hg.y(x+X,z+Z)}if(y<y0)y0=y;if(y>y1)y1=y}if(y1<=.19||y0>=2)continue;out.push([[A[o],A[o+2]],[A[o+3],A[o+5]],[A[o+6],A[o+8]],[A[o+9],A[o+11]]])}}
 stamp(out,{R:RES,w:N,h:N,a,x:0,z:0});/* sills: drawn, but nothing to run into */for(const S of list)if(S.late){const q=S.late.q,o=S.q.need(q.n);S.q.a.set(q.out,o);S.q.n+=q.n;S.late=null}return out.length}

// ---------------------------------------------------------------- packing: arrays padded to size classes so that the page can reuse GPU buffers
export const klass=n=>{let c=256;while(c<n)c=c*2<n||c*1.5<n?c*2:c*1.5;return c};
const nb=v=>Math.max(-127,Math.min(127,Math.round(v*127))),cb=v=>Math.max(0,Math.min(255,Math.round(v*255)));
export function sphere(p,n,st=3,k=1,c=[0,0,0]){let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let i=0;i<n;i++)for(let j=0;j<3;j++){const v=p[i*st+j];if(v<a[j])a[j]=v;if(v>b[j])b[j]=v}return n?[...a.map((v,j)=>(v+b[j])/2*k+c[j]),Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/2*k+.1]:[0,0,0,0]}
export function packFacade(F,planes){const n=F.length,V=klass(n*4),pos=new Float32Array(V*3),nor=new Int8Array(V*4),col=new Uint8Array(V*4),aF=new Float32Array(V*4),aK=new Float32Array(V*4),aD=new Int8Array(V*4);
 F.forEach((f,i)=>{const e=planes[f.h],base=f.F[1]===0&&Math.min(f.p[1],f.p[7])<.01;for(let k=0;k<4;k++){const v=i*4+k,x=f.p[k*3],z=f.p[k*3+2];let y=f.p[k*3+1],u=f.F[k*4],w=f.F[k*4+1];if(base&&w<.01){y-=e.drop;w-=e.drop}pos[v*3]=x;pos[v*3+1]=y+e.a+e.gx*x+e.gz*z;pos[v*3+2]=z;for(let j=0;j<3;j++){nor[v*4+j]=nb(f.n[j]);col[v*4+j]=cb(f.c[j])}aF[v*4]=u;aF[v*4+1]=w;aF[v*4+2]=f.F[k*4+2];aF[v*4+3]=f.F[k*4+3];for(let j=0;j<4;j++){aK[v*4+j]=j===2?Math.round(f.K[2]*1024)/1024:f.K[j];aD[v*4+j]=Math.max(-9,Math.min(127,f.D[j]))}}});
 return{kind:'facade',quads:n,verts:V,sphere:sphere(pos,n*4),a:{pos,nor,col,aF,aK,aD}}}
/** roofs: triangles, floats, because the shader draws its seams from the position */
export function packRoof(S,planes,kind='roof'){const nt=S.t.n/TS,nq=S.q.n/QS,n=nt*3+nq*6,V=klass(n),pos=new Float32Array(V*3),nor=new Int8Array(V*4),col=new Uint8Array(V*4);let v=0;
 const put=(A,o,no,co,e)=>{const x=A[o],z=A[o+2];pos[v*3]=x;pos[v*3+1]=A[o+1]+(e?e.a+e.gx*x+e.gz*z:0);pos[v*3+2]=z;for(let j=0;j<3;j++){nor[v*4+j]=nb(A[no+j]);col[v*4+j]=cb(A[co+j])}v++};
 let A=S.t.a;for(let i=0;i<nt;i++){const o=i*TS,e=planes[A[o+15]];for(let k=0;k<3;k++)put(A,o+k*3,o+9,o+12,e)}
 A=S.q.a;for(let i=0;i<nq;i++){const o=i*QS,e=planes[A[o+26]];for(const k of[0,1,2,0,2,3])put(A,o+k*3,o+12,o+15,e)}
 return{kind,count:n,verts:V,sphere:sphere(pos,n),a:{pos,nor,col}}}
/** small parts as quads of 16-bit positions, one block per quarter of the tile */
export function packQuads(S,planes,kind,uv=false,split=2){const out=[],A=S.q.a,n=S.q.n/QS,B=Array.from({length:split*split},()=>[]),st=TILE/split;
 for(let i=0;i<n;i++){const o=i*QS,x=(A[o]+A[o+6])/2,z=(A[o+2]+A[o+8])/2;B[Math.max(0,Math.min(split-1,z/st|0))*split+Math.max(0,Math.min(split-1,x/st|0))].push(o)}
 for(const L of B){if(!L.length)continue;const m=L.length,P=new Float32Array(m*12);let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];L.forEach((o,i)=>{const e=planes[A[o+26]];for(let k=0;k<4;k++){const x=A[o+k*3],z=A[o+k*3+2],y=A[o+k*3+1]+(e?e.a+e.gx*x+e.gz*z:0),q=i*12+k*3;P[q]=x;P[q+1]=y;P[q+2]=z;for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],P[q+j]);hi[j]=Math.max(hi[j],P[q+j])}}});
  const c=lo.map((v,j)=>(v+hi[j])/2),R=Math.max(1,...hi.map((v,j)=>(v-lo[j])/2)),V=klass(m*4),pos=new Int16Array(V*4),nor=new Int8Array(V*4),col=new Uint8Array(V*4),q=uv?new Float32Array(V*2):null;
  L.forEach((o,i)=>{for(let k=0;k<4;k++){const v=i*4+k;for(let j=0;j<3;j++){pos[v*4+j]=Math.round((P[v*3+j]-c[j])/R*32767);nor[v*4+j]=nb(A[o+12+j]);col[v*4+j]=cb(A[o+15+j])}if(uv){q[v*2]=A[o+18+k*2];q[v*2+1]=A[o+19+k*2]}}});
  out.push({kind,quads:m,verts:V,c,R,sphere:[0,0,0,Math.hypot(...hi.map((v,j)=>(v-lo[j])/2))/R],a:uv?{pos,nor,col,uv:q}:{pos,nor,col}})}return out}
