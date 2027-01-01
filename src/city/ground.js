// Ground of a tile (worker): the baked polygons cut along the triangles of the height grid, kerbs, ditches, lane marks, bridges, fences.
import {seams,turned} from './seams.js';import {Edges,BAR,SHRINK,GARDEN} from '../kerb.js';import earcut from 'earcut';import {TILE} from './sim.js';import {Buf,Soup,boxAt} from './soup.js';import {klass,sphere} from './houses.js';import {inQuarter,cycleAt} from './zones/index.js';
import {beside,facets,under,heightOn,lid,tactile,pavedOn,lowered,zebraCut} from './crossings.js';
import {apron,drawJoins,joinAt,joinHeight} from './deck-joins.js';
import {deckForks,spans} from './deck-forks.js';
// Split only where the zebra profile changes, keeping long uncut spans intact.
function profile(C,ax,az,bx,bz,emit,cut=zebraCut){
 const L=beside(C,ax,az,bx,bz);
 if(!L?.some(q=>q.zebra))return emit(0,1,0,0);
 const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)*4)),at=i=>cut(C,ax+(bx-ax)*i/n,az+(bz-az)*i/n,i/n);
 let start=0,a=at(0),b=a;
 for(let i=1;i<=n;i++){
  const c=at(i);
  if(i>1&&Math.abs((b-a)/(i-1-start)-(c-b))>1e-5){emit(start/n,(i-1)/n,a,b);start=i-1;a=b}
  b=c;
 }
 emit(start/n,1,a,b);
}
const Q=32;// cell of the height grid
/** cuts a convex polygon [x,z,…] at the line n·p=c, the part with n·p<=c goes to A, the rest to B */
function cut(P,nx,nz,c,A,B){A.length=B.length=0;const n=P.length;let ax=P[n-2],az=P[n-1],da=ax*nx+az*nz-c;for(let i=0;i<n;i+=2){const bx=P[i],bz=P[i+1],db=bx*nx+bz*nz-c;
  if(da<-1e-9&&db>1e-9||da>1e-9&&db<-1e-9){const t=da/(da-db),x=ax+(bx-ax)*t,z=az+(bz-az)*t;A.push(x,z);B.push(x,z)}if(db<=1e-9)A.push(bx,bz);if(db>=-1e-9)B.push(bx,bz);ax=bx;az=bz;da=db}}
/** f(convex piece) for every triangle of the height grid that the convex polygon P touches */
export function pieces(P,f){let x0=1e9,x1=-1e9;for(let i=0;i<P.length;i+=2){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i])}let R=P;const D=[],E=[];
 for(let i=Math.floor(x0/Q+1e-6);R.length>4;i++){let a=R;if((i+1)*Q<x1-1e-6){const A=[],B=[];cut(R,1,0,(i+1)*Q,A,B);a=A;R=B}else R=[];
  let z0=1e9,z1=-1e9;for(let k=1;k<a.length;k+=2){z0=Math.min(z0,a[k]);z1=Math.max(z1,a[k])}let r=a;
  for(let j=Math.floor(z0/Q+1e-6);r.length>4;j++){let b=r;if((j+1)*Q<z1-1e-6){const A=[],B=[];cut(r,0,1,(j+1)*Q,A,B);b=A;r=B}else r=[];
   cut(b,1,-1,(i-j)*Q,D,E);if(D.length>4)f(D);if(E.length>4)f(E)}}}
/** splits a segment where it crosses the lines of the grid: list of t in 0…1 */
export function splits(ax,az,bx,bz){const T=[0,1];for(const[a,b]of[[ax,bx],[az,bz],[ax-az,bx-bz]]){const lo=Math.min(a,b),hi=Math.max(a,b);for(let k=Math.floor(lo/Q)+1;k*Q<hi;k++){const t=(k*Q-a)/(b-a);if(t>1e-5&&t<1-1e-5)T.push(t)}}return T.length>2?T.sort((p,q)=>p-q):T}
export class Sheet{constructor(extra=0,uv=0){this.u=uv?new Buf(Float32Array,4096):null;this.p=new Buf(Float32Array,6144);this.n=new Buf(Int8Array,8192);this.i=new Buf(Uint32Array,9216);this.x=extra?new Buf(Uint8Array,8192):null}
 vert(x,y,z,nx,ny,nz,c,t){const v=this.p.n/3;let o=this.p.need(3);const p=this.p.a;p[o]=x;p[o+1]=y;p[o+2]=z;this.p.n+=3;o=this.n.need(4);const n=this.n.a;n[o]=nx*127;n[o+1]=ny*127;n[o+2]=nz*127;this.n.n+=4;if(this.x){o=this.x.need(4);const q=this.x.a;q[o]=c[0];q[o+1]=c[1];q[o+2]=c[2];q[o+3]=c[3];this.x.n+=4}if(this.u){o=this.u.need(2);this.u.a[o]=t[0];this.u.a[o+1]=t[1];this.u.n+=2}return v}
 /** three or four corners that look to n, wound the right way whatever the order; C and U: colour and uv of every corner */
 face(P,n,C,U){const[a,b,c]=P,u=[0,1,2].map(i=>b[i]-a[i]),w=[0,1,2].map(i=>c[i]-a[i]),g=(u[1]*w[2]-u[2]*w[1])*n[0]+(u[2]*w[0]-u[0]*w[2])*n[1]+(u[0]*w[1]-u[1]*w[0])*n[2],v=P.map((q,i)=>this.vert(q[0],q[1],q[2],n[0],n[1],n[2],C?.[i],U?.[i]));for(let i=1;i+1<v.length;i++)g<0?this.tri(v[0],v[i+1],v[i]):this.tri(v[0],v[i],v[i+1])}
 tri(a,b,c){const o=this.i.need(3),i=this.i.a;i[o]=a;i[o+1]=b;i[o+2]=c;this.i.n+=3}
 pack(kind){const n=this.p.n/3;if(!this.i.n)return null;const V=klass(n),I=klass(this.i.n),pos=new Float32Array(V*3),nor=new Int8Array(V*4),index=n<65536?new Uint16Array(I):new Uint32Array(I);pos.set(this.p.out);nor.set(this.n.out);index.set(this.i.out);const a={pos,nor};if(this.x){a.mix=new Uint8Array(V*4);a.mix.set(this.x.out)}if(this.u){a.uv=new Float32Array(V*2);a.uv.set(this.u.out)}
  return{kind,count:this.i.n,verts:V,index,sphere:sphere(pos,n),a}}}
// what the soft ground is made of: colour (linear, 0…255) and how much of it covers the grass
const SOFT={0:[0,0,0,0],10:[118,100,60,150],11:[70,58,24,110],12:[120,108,88,235],6:[118,98,72,255],7:[96,92,88,255],8:[92,58,40,255]};
const area=r=>{let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[j]*r[i+1]-r[i]*r[j+1];return a/2};
const CONC=[.42,.41,.385];
/** ras: raster of the tile, needed for the banks of unpaved ways (the simple picture from afar goes without) */
export function buildGround(T,hg,X,Z,ras=null){
 const lane=T.plots?.lane;// lanes of the private sector: no lane marks, no kerb, the asphalt just ends in the earth
 const y=(x,z)=>hg.y(x+X,z+Z),road=new Sheet(),pave=new Sheet(),soft=new Sheet(1),aryk=new Sheet(),water=new Sheet(),conc=new Sheet(),paint=new Sheet(),sl=[0,0];
 const face=(S,P,h,c,scale=1)=>{let f=-1,l=-1;for(let k=0;k<P.length;k+=2){const x=P[k],z=P[k+1];hg.slope(x+X,z+Z,sl);const a=sl[0]+h[0],b=sl[1]+h[1],m=scale/Math.hypot(a,1,b),q=S.vert(x,y(x,z)+heightOn(h,x,z),z,-a*m,m,-b*m,c);if(f<0)f=q;else{if(l>=0)S.tri(f,l,q);l=q}}};
 const flat=(S,rings,dy,c)=>{const v=[],h=[],base=[0,0,dy];rings.forEach((r,i)=>{if(i)h.push(v.length/2);for(const q of r)v.push(q)});const t=earcut(v,h);
  for(let i=0;i<t.length;i+=3){const a=t[i]*2,b=t[i+1]*2,d=t[i+2]*2,s=(v[b]-v[a])*(v[d+1]-v[a+1])-(v[d]-v[a])*(v[b+1]-v[a+1]);if(Math.abs(s)<1e-4)continue;
   pieces(s>0?[v[a],v[a+1],v[d],v[d+1],v[b],v[b+1]]:[v[a],v[a+1],v[b],v[b+1],v[d],v[d+1]],P=>{
    const L=T.cuts&&(dy>.02||S===aryk)&&under(T.cuts,P);
    if(!L||S===aryk)face(S,P,base,c);
    if(L){if(S===aryk){for(const q of L){const r=lid(q,P);if(r)facets(L,r,.148,(p,h)=>face(conc,p,h))}}
     else facets(L,P,dy,(p,h)=>face(S,p,h,c))}
   })}};
 for(const l of T.surfaces)for(const p of l.polys){const k=l.code;if(k===1)flat(road,p,0);else if(k===2)flat(pave,p,p.thin?.134:.13/* thin: over a slit of lawn, slits.js; level with the lawn, its material is pulled forward: from a centimetre up the sky shone through the seam */);else if(k===3)flat(aryk,p,-.42);else if(k===5)flat(water,p,-.75);else if(SOFT[k])flat(soft,p,k===6?.02:.13,p.tint||SOFT[k])}
 // Two lawns of the map meet in an edge that each of them divides in its own way: now and then a pixel falls between them and shows the sky. A strip lies under such a seam, six millimetres
 // lower and forty centimetres to each side, only where grass lies on both sides, so it looks out nowhere
 if(ras){const G2=(x,z)=>{if(x<0||z<0||x>=TILE||z>=TILE)return false;const c=ras[(z*2|0)*TILE*2+(x*2|0)];return c===0||c>9};
  for(const l of T.surfaces)if(l.code!==6&&SOFT[l.code])for(const p of l.polys)for(const r of p)for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,ax=r[i],az=r[i+1],dx=r[j]-ax,dz=r[j+1]-az,L=Math.hypot(dx,dz);if(L<1)continue;const nx=-dz/L,nz=dx/L;let a=-1;const n=Math.ceil(L/2),put=b=>{const t0=a/n,t1=b/n,P=[[ax+dx*t0-nx*.4,az+dz*t0-nz*.4],[ax+dx*t1-nx*.4,az+dz*t1-nz*.4],[ax+dx*t1+nx*.4,az+dz*t1+nz*.4],[ax+dx*t0+nx*.4,az+dz*t0+nz*.4]];if(P.every(q=>q[0]>=0&&q[1]>=0&&q[0]<=TILE&&q[1]<=TILE))flat(soft,[P.flat()],.124,p.tint||SOFT[l.code])};
   for(let k=0;k<=n;k++){let ok=k<n;for(const u of[k,k+.5,k+1]){if(!ok)break;const x=ax+dx*Math.min(1,u/n),z=az+dz*Math.min(1,u/n);for(const s of[-.9,-.45,.45,.9])if(!G2(x+nx*s,z+nz*s)){ok=false;break}}if(ok){if(a<0)a=k}else if(a>=0){put(k);a=-1}}}}
 // ---- slabs over the ditches and the platforms of the bus stops (paths.js)
 for(const c of T.foot?.covers||[]){const r=c.ring;
  if(c.from!==undefined&&T.cuts&&under(T.cuts,r)){flat(road,[r],c.y);continue}
  if(c.from!==undefined){/* asphalt thrown against the kerb: c.y at the kerb, c.from at the road */const P=[0,1,2,3].map(k=>[r[k*2],y(r[k*2],r[k*2+1])+(k<2?c.y:c.from+.004),r[k*2+1]]),l=Math.hypot(c.hi-c.lo,c.y),n=[-c.uz*c.y/l,(c.hi-c.lo)/l,c.ux*c.y/l],V=(S,q,m)=>S.vert(q[0],q[1],q[2],...m),a=P.map(q=>V(road,q,n));road.tri(a[0],a[2],a[1]);road.tri(a[0],a[3],a[2]);
   for(const[u,v,g]of[[0,3,-1],[1,2,1]]){const m=[c.ux*g,0,c.uz*g],b=[P[u][0],P[u][1]-c.y,P[u][2]],s=[P[u],b,P[v]].map(q=>V(road,q,m));g>0?road.tri(s[0],s[2],s[1]):road.tri(s[0],s[1],s[2])}continue}
  if(c.grate)continue;
  flat(c.pad?pave:conc,[r],c.y);
  const cuts=under(T.cuts,r),k=c.pad?0:-.02;
  for(let i=0;i<8;i+=2){const edge=[r[i],r[i+1],r[(i+2)%8],r[(i+3)%8]];
   const wall=([ax,az,bx,bz],h)=>{const l=Math.hypot(bx-ax,bz-az)||1,h0=y(ax,az),h1=y(bx,bz),p=[[ax,h0+k,az],[bx,h1+k,bz],[bx,h1+heightOn(h,bx,bz),bz],[ax,h0+heightOn(h,ax,az),az]].map(q=>conc.vert(q[0],q[1],q[2],(bz-az)/l,0,-(bx-ax)/l,0));conc.tri(p[0],p[2],p[1]);conc.tri(p[0],p[3],p[2])};
   if(cuts)facets(cuts,edge,c.y,wall);else wall(edge,[0,0,c.y]);
  }}
 // ---- potholes: a patch of rubble whose normals lean like the sides of a bowl, crumbs of it round the edge
 for(const[x,z,ra,rb,an,dp]of T.foot?.holes||[]){const c=Math.cos(an),s=Math.sin(an),n=20,sd=Math.round((x+z)*10),rag=Array.from({length:n},(_,i)=>.86+.2*Math.sin(i/n*12.566+sd)+.34*(hash(i,sd)-.5)),ring=(k,m,up,lean,col)=>Array.from({length:n},(_,i)=>{const t=i/n*6.2832,j=k<2?rag[i]:rag[i]*.5+.42,a=Math.cos(t)*ra*m*j,b=Math.sin(t)*rb*m*j,px=x+a*c-b*s,pz=z+a*s+b*c,l=Math.hypot(a,b)||1,nx=-(a*c-b*s)/l*lean,nz=-(a*s+b*c)/l*lean,q=1/Math.hypot(nx,1,nz),g=.8+.4*hash(i,sd+k+7);return soft.vert(px,y(px,pz)+up,pz,nx*q,q,nz*q,[col[0]*g|0,col[1]*g|0,col[2]*g|0,255])}),
   A=ring(0,1.1,.008,0,[23,21,19]),B=ring(1,1,.01,.5,[7,6,5]),C=ring(2,.8,.011,.25+dp*2,[13,11,9]),D=ring(3,.45,.012,.08,[27,23,18]),m=soft.vert(x,y(x,z)+.012,z,0,1,0,[24,20,16,255]);
  for(let i=0;i<n;i++){const h=hash(i,sd+91);if(h>.55)continue;/* slabs of the top layer, broken off and lifted at the rim */const t=(i+.5)/n*6.2832,w=.09+.16*h,q=[[-w,1.02],[w*.7,1.0],[w,1.02+.22*hash(i,sd+3)],[-w*.6,1.05+.3*hash(i,sd+5)]].map(([d,k],e)=>{const a=Math.cos(t+d)*ra*rag[i]*k,b=Math.sin(t+d)*rb*rag[i]*k,px=x+a*c-b*s,pz=z+a*s+b*c;return[px,y(px,pz)+(e<2?.012+.03*hash(i,sd+11):.006),pz]}),N=[-Math.cos(t+an)*.22,.97,-Math.sin(t+an)*.22],V=q.map(p=>soft.vert(p[0],p[1],p[2],...N,[24,23,22,255]));soft.tri(V[0],V[1],V[2]);soft.tri(V[0],V[2],V[3]);soft.tri(V[0],V[2],V[1]);soft.tri(V[0],V[3],V[2])}
  for(let i=0;i<n;i++){const j=(i+1)%n;for(const[U,V]of[[A,B],[B,C],[C,D]]){soft.tri(U[i],V[i],U[j]);soft.tri(U[j],V[i],V[j])}soft.tri(D[i],m,D[j])}}
 // ---- kerbs and lips: a wall that faces (nx,nz) and a flat top behind it
 const quad=(S,a,b,c,d,n)=>{const p=[a,b,c,d].map(q=>S.vert(q[0],q[1],q[2],n[0],n[1],n[2],[0,0,0,0]));S.tri(p[0],p[1],p[2]);S.tri(p[0],p[2],p[3])};
 const edges=new Edges(),lip=(ax,az,bx,bz,y0,y1,w,flip,kind=-1)=>{const L=Math.hypot(bx-ax,bz-az);if(L<.02)return;const q=kind<0?1:BAR;if(kind>=0)edges.add(ax,az,bx,bz,kind,flip);let nx=-(bz-az)/L,nz=(bx-ax)/L;if(flip){nx=-nx;nz=-nz}const T=splits(ax,az,bx,bz);
  // Spend vertices on ramps instead of nearly straight runs of the distant bar.
  // Bound the deviation at every grid break; the close stones and collision chain stay intact.
  if(kind>=0&&T.length>2){
   const H=T.map(t=>y(ax+(bx-ax)*t,az+(bz-az)*t));let m=1;
   for(let i=0;i<T.length-1;){let j=i+1;
    outer:while(j+1<T.length){const slope=(H[j+1]-H[i])/(T[j+1]-T[i]);
     for(let k=i+1;k<=j;k++)if(Math.abs(H[k]-H[i]-slope*(T[k]-T[i]))>.0025)break outer;
     j++}
    T[m++]=T[j];i=j}
   T.length=m;
  }
  for(let i=0;i+1<T.length;i++){const x0=ax+(bx-ax)*T[i],z0=az+(bz-az)*T[i],x1=ax+(bx-ax)*T[i+1],z1=az+(bz-az)*T[i+1],h0=y(x0,z0),h1=y(x1,z1),ox=-nx*w,oz=-nz*w;
   const L=kind>=0&&Tcuts&&beside(Tcuts,x0,z0,x1,z1);
   if(L){facets(L,[x0,z0,x1,z1],y1,([a,b,c,d],h)=>{
     const p=[a,y(a,b)+y0,b],r=[c,y(c,d)+y0,d],u=[c,y(c,d)+heightOn(h,c,d),d],v=[a,y(a,b)+heightOn(h,a,b),b];
     if(flip)quad(conc,r,p,v,u,[nx*q,0,nz*q]);else quad(conc,p,r,u,v,[nx*q,0,nz*q]);
    });
    const cap=flip?[x1,z1,x0,z0,x0+ox,z0+oz,x1+ox,z1+oz]:[x0,z0,x1,z1,x1+ox,z1+oz,x0+ox,z0+oz];
    facets(L,cap,y1,(p,h)=>face(conc,p,h,null,q));continue}
   const A=[x0,h0+y0,z0],B=[x1,h1+y0,z1],C=[x1,h1+y1,z1],D=[x0,h0+y1,z0],c=[x1+ox,h1+y1,z1+oz],d=[x0+ox,h0+y1,z0+oz];
   if(flip){quad(conc,B,A,D,C,[nx*q,0,nz*q]);quad(conc,C,D,d,c,[0,q,0])}else{quad(conc,A,B,C,D,[nx*q,0,nz*q]);quad(conc,D,C,c,d,[0,q,0])}}};
 const Tcuts=edges.cuts=T.cuts;
 // unpaved ways lie a hand lower than the grass: a little bank of earth closes the step, or one looks under the lawn
 const HIGH=c=>c===0||c===2||c===7||c===8||c>9,bank=(ax,az,bx,bz,flip)=>{const L=Math.hypot(bx-ax,bz-az);if(L<.05)return;let nx=-(bz-az)/L,nz=(bx-ax)/L;if(flip){nx=-nx;nz=-nz}const high=t=>{const x=ax+(bx-ax)*t-nx*.45,z=az+(bz-az)*t-nz*.45;return x>=0&&z>=0&&x<TILE&&z<TILE&&HIGH(ras[(z*2|0)*TILE*2+(x*2|0)])},/* in steps of a metre and a half where the lawn is broken by a drive: no bank across its mouth */T=splits(ax,az,bx,bz).flatMap((t,i,S)=>{const d=S[i+1]-t,n=Math.ceil(d*L/1.5);if(!(n>1))return[t];const q=Array.from({length:n},(_,k)=>high(t+d*(k+.5)/n));return q.some(v=>v!==q[0])?q.map((_,k)=>t+d*k/n):[t]}),c=SOFT[6];for(let i=0;i+1<T.length;i++){const x0=ax+(bx-ax)*T[i],z0=az+(bz-az)*T[i],x1=ax+(bx-ax)*T[i+1],z1=az+(bz-az)*T[i+1];
   let up=false;for(const t of[.2,.5,.8]){const x=x0+(x1-x0)*t-nx*.45,z=z0+(z1-z0)*t-nz*.45;if(x>=0&&z>=0&&x<TILE&&z<TILE&&HIGH(ras[(z*2|0)*TILE*2+(x*2|0)]))up=true}if(!up)continue;
   const h0=y(x0,z0),h1=y(x1,z1),n=[nx*.5,.86,nz*.5],q=[[x0+nx*.1,h0,z0+nz*.1],[x1+nx*.1,h1,z1+nz*.1],[x1,h1+.143,z1],[x0,h0+.143,z0]].map(p=>soft.vert(p[0],p[1],p[2],n[0],n[1],n[2],c));if(flip){soft.tri(q[1],q[0],q[3]);soft.tri(q[1],q[3],q[2])}else{soft.tri(q[0],q[1],q[2]);soft.tri(q[0],q[2],q[3])}}};
 /** does a pavement lie behind this edge of the asphalt */
 const paved=(x,z,ax,az,bx,bz,flip)=>{const L=Math.hypot(bx-ax,bz-az)||1;let nx=(bz-az)/L,nz=-(bx-ax)/L;if(flip){nx=-nx;nz=-nz}for(const d of[.5,1]){const i=(x+nx*d)*2|0,j=(z+nz*d)*2|0;if(i>=0&&j>=0&&i<TILE*2&&j<TILE*2){const c=ras[j*TILE*2+i];if(c===2||c===3)return true}}return false};
 const onEdge=(a,b)=>a<=.011&&b<=.011||a>=TILE-.011&&b>=TILE-.011;let k=0;
 // a zone cuts water and ditches into triangles: where two pieces of one layer touch there is no wall
 const boxOf=new Map(),holds=(p,x,z)=>{let v=boxOf.get(p);if(!v){v=[1e9,-1e9,1e9,-1e9];const f=p[0];for(let i=0;i<f.length;i+=2){v[0]=Math.min(v[0],f[i]);v[1]=Math.max(v[1],f[i]);v[2]=Math.min(v[2],f[i+1]);v[3]=Math.max(v[3],f[i+1])}boxOf.set(p,v)}if(x<v[0]||x>v[1]||z<v[2]||z>v[3])return false;let c=false;for(const r of p)for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
 const within=(l,p,ax,az,bx,bz,flip)=>{const L=Math.hypot(bx-ax,bz-az)||1,g=(flip?-1:1)*.03/L,ox=(bz-az)*g,oz=-(bx-ax)*g;return[.12,.5,.88].every(t=>{const x=ax+(bx-ax)*t+ox,z=az+(bz-az)*t+oz;return l.polys.some(o=>o!==p&&holds(o,x,z))})};
 for(const l of T.surfaces)for(const p of l.polys)p.forEach((r,ri)=>{const n=r.length,ccw=area(r)>0,inner=ri>0;// the surface lies on the side (-dz,dx) of an outer ring with positive area
   for(let i=0;i<n;i+=2){const e=l.code===1?k++:0,j=(i+2)%n,ax=r[i],az=r[i+1],bx=r[j],bz=r[j+1];if(l.code!==1&&l.code!==3&&l.code!==5&&!(l.code===6&&ras))continue;if(onEdge(ax,bx)||onEdge(az,bz))continue;const flip=ccw===inner;if(l.code===6){bank(ax,az,bx,bz,flip);continue}if(l.code!==1&&within(l,p,ax,az,bx,bz,flip))continue;
    if(l.code===1){if(!T.noKerb.has(e)){const mx=(ax+bx)/2,mz=(az+bz)/2;if(lane&&ras&&lane[Math.min(TILE-1,mz|0)*TILE+Math.min(TILE-1,mx|0)]&&!paved(mx,mz,ax,az,bx,bz,flip)){bank(ax,az,bx,bz,flip);continue}lip(ax,az,bx,bz,0,.165,.17,flip,0)}}else if(l.code===3)lip(ax,az,bx,bz,-.42,.17,.13,flip,1);else lip(ax,az,bx,bz,-1.1,.2,.35,flip)}});
 if(ras){seams(T,ras,X,Z,(ax,az,bx,bz,flip,kind)=>kind<0?lip(ax,az,bx,bz,0,.135,.12,flip):lip(ax,az,bx,bz,GARDEN.foot,GARDEN.top,GARDEN.w,flip,kind));for(const r of T.pits)flat(soft,[r],.142,[84,70,50,255]);/* where lawn, paving, sheets and gravel meet: src/edges.js */turned(T,pave)}
 // ---- lane marks, as tools/build-world.mjs lays them for the centre
 // paint in a cutting lies on its road; over the covered part only what runs along it
 const dips=(T.strips||[]).filter(s=>s.open),yr=(x,z,ux,uz)=>{for(const s of dips){const P=s.P,h=s.w/2;for(let i=0;i+5<P.length;i+=3){const dx=P[i+3]-P[i],dz=P[i+4]-P[i+1],L=Math.hypot(dx,dz)||1,a=((x-P[i])*dx+(z-P[i+1])*dz)/L,b=((z-P[i+1])*dx-(x-P[i])*dz)/L;if(a<-.05||a>L+.05||Math.abs(b)>h||s.kind===3&&Math.abs(ux*dx+uz*dz)/L<.8)continue;const w=a/L,k=i/3;return P[i+2]+(P[i+5]-P[i+2])*w+b*(s.T[k]+(s.T[k+1]-s.T[k])*w)+.02}}return y(x,z)};
 /* yel: 1 the yellow of the crossings, -1 the green of the cycle lanes, told to the material by a leaning normal */const mark=(x,z,ux,uz,l,w,yel=0,up=0)=>{const a=ux*l/2,b=uz*l/2,c=-uz*w/2,d=ux*w/2,q=[[x-a+c,z-b+d],[x-a-c,z-b-d],[x+a-c,z+b-d],[x+a+c,z+b+d]].map(p=>paint.vert(p[0],(dips.length?yr(p[0],p[1],ux,uz):y(p[0],p[1]))+.012+up,p[1],yel*.6,yel?.8:1,0));paint.tri(q[0],q[2],q[1]);paint.tri(q[0],q[3],q[2])};
 /* dark on the asphalt: a patch or a seam of tar (kind 2), the track of wheels, darkest along its middle (kind 3); v 0…1 how dark */const dark=(x,z,ux,uz,l,w,soft,v)=>{const p=(a,b,s)=>{const i=x+ux*a-uz*b,j=z+uz*a+ux*b;return paint.vert(i,(dips.length?yr(i,j,ux,uz):y(i,j))+.012,j,-1,0,s)},row=b=>[p(-l/2,b*w/2,b&&soft?0:v),p(l/2,b*w/2,b&&soft?0:v)],R=soft?[row(-1),row(0),row(1)]:[row(-1),row(1)];for(let i=0;i+1<R.length;i++){paint.tri(R[i][0],R[i+1][1],R[i][1]);paint.tri(R[i][0],R[i+1][0],R[i+1][1])}};
 // A repair is one continuous surface: share the jagged rim between the infill and the tar, fade its outer lip into the road.
 const repair=(x,z,ux,uz,l,w,kind,v=.4)=>{
  const point=(a,b,s)=>{const i=x+ux*a-uz*b,j=z+uz*a+ux*b;return paint.vert(i,(dips.length?yr(i,j,ux,uz):y(i,j))+.012,j,-1,0,s)},mid=point(0,0,v*.76),rim=[];
  for(const g of[-1,1])for(const side of[0,1]){
   const n=Math.max(2,Math.ceil((side?w:l)/1.6));
   for(let k=0;k<n;k++){
    const t=1-2*k/n,d=.06*Math.sin(x*7+z+rim.length*13.7),a=g*(side?-1:t),b=g*(side?t:1);
    rim.push([[-.09,v*.76],[0,.69],[.085,0]].map(([r,s])=>point(a*(l/2+d+r),b*(w/2+d+r),s)));
   }
  }
  rim.forEach((p,i)=>{const q=rim[(i+1)%rim.length];paint.tri(mid,q[0],p[0]);for(let k=0;k<2;k++){paint.tri(p[k],q[k],q[k+1]);paint.tri(p[k],q[k+1],p[k+1])}});
 };
 for(const m of T.marks||[])m[6]===4?repair(...m):m[6]>1?dark(...m.slice(0,6),m[6]===3,m[7]??.5):mark(...m);// painted by a zone
 const nearJ=(x,z,m)=>{for(const j of T.junctions)if((j[0]-x)**2+(j[1]-z)**2<(j[2]+m)**2)return true;return false};
 // the streets in the areas of the zones as they are painted in Almaty: a bus lane behind a solid line, short dashes along the parked cars, a double line in the middle
 const street=(s,lanes,one,cx,cz,ux,uz,run,skip)=>{const at=(o,l=1.02,w=.13)=>mark(cx-uz*o,cz+ux*o,ux,uz,l,w),e=s.w/lanes;if(s.cls===4){if(s.w>7.2&&run%9<3)at(0);return}
  for(let l=1;l<lanes;l++){if(l===skip)continue;const o=(l-lanes/2)*e;if(one&&l===lanes-1&&lanes>2&&s.cls===2){at(o,1.02,.16);if(!s.solid&&run%64>=24&&run%3<1)at(o-.42,1.02,.3)}
   else if(!one&&(lanes%2?l===(lanes+1>>1):l*2===lanes)){at(o-.14);at(o+.14)}else if(!one&&(l===1||l===lanes-1)&&lanes>4){if(run%2<1)at(o,.6,.14)}else if(run%12<4)at(o)}
  if(one&&s.cls<4&&skip!==1)at(-s.w/2+.42);if(!one&&lanes===4&&run%2<1)for(const g of[-1,1])if(skip!==(g>0?3:1))at(g*(s.w/2-2.2),.6,.12)};
 const on=(l,x,z)=>{const P=l.P;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((x-P[i])*dx+(z-P[i+1])*dz)/(dx*dx+dz*dz||1)));if((x-P[i]-dx*t)**2+(z-P[i+1]-dz*t)**2<(l.w/2+.3)**2)return true}return false};
 for(const s of T.lines){if(s.own/* its zone paints it */||s.cls>4||s.flags&(4|64)||s.w<6)continue;const P=s.P,lanes=Math.max(1,s.lanes||Math.round(s.w/3.35)),one=s.flags&1,/* a slip road paints nothing where it still lies on the asphalt of the wider street it leaves or joins */wide=s.flags&2&&lanes>1?T.lines.filter(w=>w!==s&&w.cls<5&&!(w.flags&2)&&w.w>s.w):null;let run=Math.round(s.off);
  for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],L=Math.hypot(P[i+2]-ax,P[i+3]-az);if(L<.1)continue;const ux=(P[i+2]-ax)/L,uz=(P[i+3]-az)/L,cy=T.cycle?cycleAt(ax+ux*L/2+X,az+uz*L/2+Z,ux,uz):0,skip=cy>0?lanes-1:cy<0?1:0;for(let d=0;d+.9<L;d+=1){run++;const cx=ax+ux*(d+.5),cz=az+uz*(d+.5);if(wide&&wide.some(w=>on(w,cx,cz)))continue;if(nearJ(cx,cz,4)||lane&&s.cls===4&&lane[(cz|0)*TILE+(cx|0)])continue;
    if(T.quarter&&inQuarter(cx+X,cz+Z,60)){street(s,lanes,one,cx,cz,ux,uz,run,skip);continue}
    for(let l=1;l<lanes;l++){if(l===skip)continue;const o=(l-lanes/2)*s.w/lanes,mid=!one&&Math.abs(o)<.1;if((!mid||lanes===2)&&run%6>2)continue;for(const g of mid&&lanes>2?[-.14,.14]:[0])mark(cx-uz*(o+g),cz+ux*(o+g),ux,uz,1.02,.13)}}}}
 for(const m of T.cycle?.marks||[])mark(...m);/* cycle.js */
 // stop lines and arrows before a crossing with lights
 const arrow=(x,z,ux,uz,turn)=>{mark(x,z,ux,uz,3,.16);const tip=(x,z,ux,uz,l,w)=>{const v=[[x+ux*l,z+uz*l],[x-uz*w,z+ux*w],[x+uz*w,z-ux*w]].map(p=>paint.vert(p[0],y(p[0],p[1])+.012,p[1],0,1,0));paint.tri(v[0],v[2],v[1])};tip(x+ux*1.5,z+uz*1.5,ux,uz,1.3,.38);if(turn){const nx=-uz*turn,nz=ux*turn;mark(x+nx*.45,z+nz*.45,nx,nz,.9,.16);tip(x+nx*.9,z+nz*.9,nx,nz,.8,.34)}};
 const stops=(x,z,ux,uz,wd)=>{let j=null,b=34;for(const q of T.junctions)if(q[3]){const d=Math.hypot(q[0]-x,q[1]-z);if(d<b){b=d;j=q}}if(!j)return;let s=null,bd=6;for(const l of T.lines)if(l.cls<4)for(let i=0;i+3<l.P.length;i+=2){const dx=l.P[i+2]-l.P[i],dz=l.P[i+3]-l.P[i+1],L=Math.hypot(dx,dz);if(L<1||Math.abs((dx*ux+dz*uz)/L)<.9)continue;const t=Math.max(0,Math.min(1,((x-l.P[i])*dx+(z-l.P[i+1])*dz)/L/L)),d=Math.hypot(x-l.P[i]-dx*t,z-l.P[i+1]-dz*t);if(d<bd){bd=d;s={l,ux:dx/L,uz:dz/L}}}if(!s)return;
  const g=Math.sign((j[0]-x)*ux+(j[1]-z)*uz)||1,hx=ux*g,hz=uz*g,one=s.l.flags&1;if(one&&s.ux*hx+s.uz*hz<0)return;const cy=T.cycle?cycleAt(x+X,z+Z,hx,hz):0,by=cy>0||one&&cy<0?1:0,n=Math.max(1,Math.round(s.l.lanes/(one?1:2))-by),W=(one?s.l.w:s.l.w/2)*n/(n+by),o0=one?s.l.w/2-(cy>0?s.l.w-W:0)-W:0;mark(x-hx*3.5-hz*(o0+W/2),z-hz*3.5+hx*(o0+W/2),-hz,hx,W-.5,.38);
  for(const d of[11,27])for(let k=0;k<n;k++){const o=o0+W*(k+.5)/n;arrow(x-hx*(3.5+d)-hz*o,z-hz*(3.5+d)+hx*o,hx,hz,k===n-1?1:k===0&&n>2?-1:0)}};
 if(T.joins)drawJoins(T.crossings,y,(a,b,c,d)=>quad(road,a,b,c,d,[0,1,0]));
 for(const[x,z,a,wd]of T.zebras){const ux=Math.cos(a),uz=Math.sin(a),rows=T.joins&&joinAt(x+X,z+Z);let k=0;for(let o=-wd/2+.5;o<wd/2-.2;o+=1){
  if(!rows){mark(x-uz*o,z+ux*o,ux,uz,4,.5,k++%2);continue}
  const at=(s,t)=>{const a=x+ux*s-uz*t,b=z+uz*s+ux*t;return[a,y(a,b)+joinHeight(rows,s,t)+.012,b]},n=k++%2?[.6,.8,0]:[0,1,0];
  for(let s=-2;s<2;s+=2)quad(paint,at(s,o-.25),at(s,o+.25),at(s+2,o+.25),at(s+2,o-.25),n);
 }/* white and yellow by turns */if(T.quarter&&inQuarter(x+X,z+Z))stops(x,z,ux,uz,wd)}
 tactile(T.crossings,(R,u,v)=>{const L=under(T.cuts,R),p=[];for(let i=0;i<R.length;i+=2){const x=R[i],z=R[i+1];p.push(paint.vert(x,y(x,z)+lowered(L,x,z,.148)+.004,z,1,u,v));if(i>=4)paint.tri(p[0],p[i/2-1],p[i/2])}},pavedOn(ras,T.turf));
 // ---- streets off the ground
 const beam=new Soup();
 const overRoad=(x,z)=>{for(const l of T.lines){if(l.cls>6)continue;const P=l.P;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((x-P[i])*dx+(z-P[i+1])*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(x-P[i]-dx*t,z-P[i+1]-dz*t)<l.w/2+1)return true}}return false};
 const forks=deckForks(T.strips||[]);
 for(const[si,s]of(T.strips||[]).entries()){const P=s.P,n=P.length/3,h=s.w/2,A=[],B=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1);let ux=P[b*3]-P[a*3],uz=P[b*3+1]-P[a*3+1];const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;const x=P[i*3],z=P[i*3+1],yy=P[i*3+2]+.02,q=(s.T?.[i]||0)*h;A.push([x-uz*h,yy+q,z+ux*h]);B.push([x+uz*h,yy-q,z-ux*h])}
  for(let i=0;i+1<n;i++){const a=A[i],b=A[i+1],c=B[i+1],d=B[i],L=Math.hypot(b[0]-a[0],b[2]-a[2]);if(L<.02)continue;quad(road,a,b,c,d,[0,1,0]);if(s.open)continue;/* the zone draws its walls */const tx=(b[0]-a[0])/L,tz=(b[2]-a[2])/L;
   for(const[p,q,g]of[[a,b,1],[d,c,-1]]){const nx=-tz*g,nz=tx*g,parts=spans(forks[si][i]?.[g>0?0:1]);for(const[t0,t1,open]of parts)for(let k=0,m=Math.max(1,Math.ceil(L*(t1-t0)/4));k<m;k++){const[u,v]=[0,1].map(e=>{const t=t0+(t1-t0)*(k+e)/m;return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]}),gu=y(u[0]+nx*.2,u[2]+nz*.2),gv=y(v[0]+nx*.2,v[2]+nz*.2);
     const low=s.kind<2&&u[1]-gu<.25&&v[1]-gv<.25;
     const draw=(u,v,gu,gv,cu,cv)=>{
     // a wall o metres outside the edge, seen from outside or from the road; `side` keeps the winding right on both edges
     // Narrow the cap all the way to the road edge, keeping the retaining face underneath.
     const wu=join?.3*(1-cu):.3,wv=join?.3*(1-cv):.3;
     const wall=(o,y0u,y0v,y1u,y1v,out)=>{const U=[u[0]+nx*(o?wu:0),0,u[2]+nz*(o?wu:0)],V=[v[0]+nx*(o?wv:0),0,v[2]+nz*(o?wv:0)],e=out?1:-1,N=[nx*e,0,nz*e],a0=[U[0],y0u,U[2]],b0=[V[0],y0v,V[2]],b1=[V[0],y1v,V[2]],a1=[U[0],y1u,U[2]];g*e>0?quad(conc,a0,b0,b1,a1,N):quad(conc,b0,a0,a1,b1,N)};
     const top=(yu,yv,ou=yu,ov=yv)=>{const e=[[u[0],yu,u[2]],[v[0],yv,v[2]],[v[0]+nx*wv,ov,v[2]+nz*wv],[u[0]+nx*wu,ou,u[2]+nz*wu]];g>0?quad(conc,e[3],e[2],e[1],e[0],[0,1,0]):quad(conc,...e,[0,1,0])};
     // The mouth of a fork: only the fill under the road edge, the other deck goes on here.
     if(open){wall(0,s.kind===1?u[1]-1.1:Math.min(gu-.4,u[1]-.1),s.kind===1?v[1]-1.1:Math.min(gv-.4,v[1]-.1),u[1],v[1],true);return}
     // The cut end of a parapet, seen along the way (e: 1 its far end, -1 its near end).
     const end=(p,w,h,e)=>{
      const o=[p[0]+nx*w,0,p[2]+nz*w],[a,b]=g*e>0?[o,p]:[p,o],y0=p[1]-.1;
      quad(conc,[a[0],y0,a[2]],[b[0],y0,b[2]],[b[0],h,b[2]],[a[0],h,a[2]],[tx*e,0,tz*e]);
     };
     if(s.kind>=2){const tu=s.kind===3?u[1]+5:Math.max(u[1],gu+.9),tv=s.kind===3?v[1]+5:Math.max(v[1],gv+.9);wall(0,u[1]-.1,v[1]-.1,tu,tv,false);if(s.kind===2){wall(.3,Math.min(gu,tu)-.3,Math.min(gv,tv)-.3,tu,tv,true);top(tu,tv)}}
     else if(join&&cu===1&&cv===1){
      // Retain the fill directly under the road edge, without a concrete lip across the opening.
      wall(0,Math.min(gu-.4,u[1]-.1),Math.min(gv-.4,v[1]-.1),u[1],v[1],true);
     }else{const ph=low?.17:s.rail??.85/* a zone draws railings on a low kerb */,hu=u[1]+ph*(1-cu),hv=v[1]+ph*(1-cv),ou=join?hu:hu+(gu+.02-u[1])*cu,ov=join?hv:hv+(gv+.02-v[1])*cv;
      if(cu<1||cv<1)wall(0,u[1],v[1],hu,hv,false);
      wall(.3,s.kind===1?u[1]-1.1:Math.min(gu-.4,u[1]-.1),s.kind===1?v[1]-1.1:Math.min(gv-.4,v[1]-.1),ou,ov,true);top(hu,hv,ou,ov);
      if(u===first&&k===0&&(t0>0||s.landing===i-1))end(u,wu,hu,-1);
      if(v===last&&k===m-1&&(t1<1||s.landing===i+1))end(v,wv,hv,1)}};
     const first=u,last=v;
     const join=!low&&s.kind===0&&T.joins&&beside(T.cuts,u[0],u[2],v[0],v[2])?.some(q=>q.join);
     // Only open a high parapet where the apron reaches the embankment.
     const cut=join?(C,x,z,t)=>{
      const h=apron(C,x,z),d=(u[1]-gu)*(1-t)+(v[1]-gv)*t;
      return Math.max(0,Math.min(1,h*10,1+8*(h-d+.22)));
     }:zebraCut;
     if(open||!join&&(!low||u[1]-gu<-.25||v[1]-gv<-.25))draw(u,v,gu,gv,0,0);
     else profile(T.cuts,u[0],u[2],v[0],v[2],(a,b,cu,cv)=>{
      const at=t=>t===0?u:t===1?v:u.map((x,i)=>x+(v[i]-x)*t);
      draw(at(a),at(b),gu+(gv-gu)*a,gu+(gv-gu)*b,cu,cv);
     },cut);}}
   if(s.kind===1||s.kind===3){const o=s.kind===3?5:-1.1;quad(conc,[d[0],d[1]+o,d[2]],[c[0],c[1]+o,c[2]],[b[0],b[1]+o,b[2]],[a[0],a[1]+o,a[2]],[0,-1,0])}
   if(s.kind===1)for(let t=12;t<L-6;t+=24){const x=P[i*3]+tx*t,z=P[i*3+1]+tz*t,f=t/L,yt=P[i*3+2]*(1-f)+P[i*3+5]*f-1.1,g=y(x,z);if(yt-g<2.4||overRoad(x,z))continue;for(const o of h>6?[-h*.55,h*.55]:[0])boxAt(beam,x-tz*o,(yt+g)/2,z+tx*o,tx,tz,1.2,yt-g+.6,1.2,CONC)}}}
 return{sheets:[road.pack('road'),pave.pack('pave'),soft.pack('soft'),aryk.pack('aryk'),water.pack('water'),conc.pack('conc'),paint.pack('paint')].filter(Boolean),beam,edges}}
// ---------------------------------------------------------------- fences and gates, into the soups of the houses (owner -1 = world heights)
const SHEET=[[.17,.055,.04],[.08,.17,.11],[.12,.13,.14],[.28,.2,.12],[.1,.14,.22],[.33,.3,.24]],MESH=[.06,.09,.075],WALL=[[.42,.4,.36],[.45,.36,.27],[.36,.35,.33]];
/** Where the cabinet of a lift gate stands: 1 at the end the map gives, -1 at the other one, 0 nowhere. Streets are often wider here than the map had them, and a gate at the mouth of a yard then stood in a lane; a closed one always stays, it is solid */
export function gateSide(T,g){if(!g.open)return 1;const ux=Math.cos(g.a)*g.w/2,uz=Math.sin(g.a)*g.w/2,lane=(x,z)=>{for(const l of T.lines){if(l.cls>4)continue;const P=l.P;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((x-P[i])*dx+(z-P[i+1])*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(x-P[i]-dx*t,z-P[i+1]-dz*t)<l.w/2+.4)return true}}return false};
 if(lane(g.x,g.z))return 0;return lane(g.x-ux,g.z-uz)?lane(g.x+ux,g.z+uz)?0:-1:1}
export function buildFences(T,hg,X,Z,trim,met,roof){const y=(x,z)=>hg.y(x+X,z+Z)+.13,bars=new Soup();
 // a slab between two points that follows the ground: front, back, top
 const slab=(S,ax,az,bx,bz,y0,y1,w,c,da=0,db=0)=>{const L=Math.hypot(bx-ax,bz-az);if(L<.05)return;const ex=-(bz-az)/L,ez=(bx-ax)/L,nx=ex*w/2,nz=ez*w/2,ha=y(ax,az)-da,hb=y(bx,bz)-db,U=[0,0,L,0,L,y1-y0,0,y1-y0];
  S.quad([ax+nx,ha+y0,az+nz],[bx+nx,hb+y0,bz+nz],[bx+nx,hb+y1,bz+nz],[ax+nx,ha+y1,az+nz],[ex,0,ez],U,c);S.quad([bx-nx,hb+y0,bz-nz],[ax-nx,ha+y0,az-nz],[ax-nx,ha+y1,az-nz],[bx-nx,hb+y1,bz-nz],[-ex,0,-ez],U,c);S.quad([ax+nx,ha+y1,az+nz],[bx+nx,hb+y1,bz+nz],[bx-nx,hb+y1,bz-nz],[ax-nx,ha+y1,az-nz],[0,1,0],U,c)};
 const post=(x,z,h,w,c,tx=1,tz=0,S=met)=>boxAt(S,x,y(x,z)+h/2-.05,z,tx,tz,w,h+.1,w,c);
 for(const f of T.fences){if(f.kind>4)continue;/* plots-draw.js */const P=f.P,h=f.h||1.7,seed=Math.abs(P[0]*7.3+P[1]*3.1+X+Z*3)|0,c=f.kind===4?SHEET[seed%6]:f.kind===1?WALL[seed%3]:MESH;
  for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],bx=P[i+2],bz=P[i+3],L=Math.hypot(bx-ax,bz-az);if(L<.15)continue;const ux=(bx-ax)/L,uz=(bz-az)/L,m=Math.max(1,Math.ceil(L/16));
   for(let k=0;k<m;k++){const a=[ax+(bx-ax)*k/m,az+(bz-az)*k/m],b=[ax+(bx-ax)*(k+1)/m,az+(bz-az)*(k+1)/m];
    if(f.kind===4)slab(roof,...a,...b,-.1,h,.04,c);else if(f.kind===1){slab(trim,...a,...b,-.3,h,.2,c);slab(trim,...a,...b,h,h+.08-SHRINK,.3,[.4,.39,.37]);{const l=L/m,ya=y(...a),yb=y(...b);(trim.steps??=[]).push((a[0]+b[0])/2,(a[1]+b[1])/2,ux,uz,-uz,ux,l/2,.15,(ya+yb)/2+h+.08-SHRINK,(yb-ya)/l,0,.08-SHRINK,1,.6,.39,0)}}else if(f.kind===2)slab(trim,...a,...b,0,h,.7,[.045,.075,.02]);
    else if(f.kind===3)slab(met,...a,...b,.45,.75,.06,[.5,.5,.5]);
    else{slab(met,...a,...b,.33,.38,.04,c);slab(met,...a,...b,h-.22,h-.17,.04,c);const Y0=y(...a),Y1=y(...b),l=L/m;bars.quad([a[0],Y0+.3,a[1]],[b[0],Y1+.3,b[1]],[b[0],Y1+h-.08,b[1]],[a[0],Y0+h-.08,a[1]],[-uz,0,ux],[0,0,l,0,l,1,0,1],c)}}
   if(f.kind===0||f.kind===3||f.kind===4&&L>1){const q=Math.max(1,Math.round(L/(f.kind===3?4:2.5)));for(let k=0;k<=q;k++)post(ax+(bx-ax)*k/q,az+(bz-az)*k/q,f.kind===3?.75:h+(f.kind===4?.04:-.05),f.kind===4?.09:.07,f.kind===4?[.1,.1,.1]:c,ux,uz)}}}
 for(const g of T.gates){const ux=Math.cos(g.a),uz=Math.sin(g.a),w=g.w,seed=Math.abs(g.x*5.1+g.z*2.7)|0,c=SHEET[seed%6],Y=y(g.x,g.z);
  // a lift gate: a yellow cabinet, and beside it the arm in one straight piece, white and red by turns, with its counterweight behind the hinge; raised it stands almost upright
  if(g.kind===1){const side=gateSide(T,g);if(!side)continue;const px=g.x-ux*side*w/2,pz=g.z-uz*side*w/2,up=g.open?1.4:0,C=Math.cos(up),S=Math.sin(up),y0=y(px,pz)+.93,vx=ux*side,vz=uz*side,ox=-vz*.19,oz=vx*.19;
   post(px,pz,1.02,.3,[.7,.45,.08],ux,uz);boxAt(met,px,y0+.07,pz,ux,uz,.34,.05,.34,[.09,.09,.09]);
   const beam=(a,b,h,d,c,ends)=>{const q=(l,v,o)=>[px+ox+vx*(l*C-v*S)-vz*o,y0+l*S+v*C,pz+oz+vz*(l*C-v*S)+vx*o],U=[0,0,b-a,0,b-a,h*2,0,h*2];
    met.quad(q(a,-h,d),q(b,-h,d),q(b,h,d),q(a,h,d),[-vz,0,vx],U,c);met.quad(q(b,-h,-d),q(a,-h,-d),q(a,h,-d),q(b,h,-d),[vz,0,-vx],U,c);
    met.quad(q(a,h,d),q(b,h,d),q(b,h,-d),q(a,h,-d),[-vx*S,C,-vz*S],U,c);met.quad(q(a,-h,-d),q(b,-h,-d),q(b,-h,d),q(a,-h,d),[vx*S,-C,vz*S],U,c);
    if(ends){met.quad(q(b,-h,d),q(b,-h,-d),q(b,h,-d),q(b,h,d),[vx*C,S,vz*C],U,c);met.quad(q(a,-h,-d),q(a,-h,d),q(a,h,d),q(a,h,-d),[-vx*C,-S,-vz*C],U,c)}};
   const n=Math.max(4,Math.round(w/.6));beam(-.42,.02,.08,.045,[.09,.09,.09],true);for(let i=0;i<n;i++)beam(.02+(w-.02)*i/n,.02+(w-.02)*(i+1)/n,.045,.025,i%2?[.5,.03,.02]:[.7,.68,.64],i===n-1);continue}
  if(g.kind===2){const n=Math.max(2,Math.round(w/1.4));for(let i=0;i<=n;i++)post(g.x+ux*(i/n-.5)*w,g.z+uz*(i/n-.5)*w,.75,.12,[.5,.4,.08],ux,uz);continue}
  const h=g.kind===3?1.9:2;for(const s of[-1,1])post(g.x+ux*w/2*s,g.z+uz*w/2*s,h+.15,.14,[.12,.12,.12],ux,uz);
  const leaf=(x,z,dx,dz,l)=>slab(roof,x,z,x+dx*l,z+dz*l,.08,h,.05,c);
  if(!g.open)leaf(g.x-ux*w/2,g.z-uz*w/2,ux,uz,w);else if(g.kind===3)leaf(g.x-ux*w/2,g.z-uz*w/2,-uz,ux,w);else{leaf(g.x-ux*w/2,g.z-uz*w/2,-uz*.96-ux*.28,ux*.96-uz*.28,w/2);leaf(g.x+ux*w/2,g.z+uz*w/2,-uz*.96+ux*.28,ux*.96+uz*.28,w/2)}}
 // railways: two rails; cable cars and metro lines are left out
 for(const r of T.rails||[])if(r.kind<2)for(let i=0;i+3<r.P.length;i+=2){const ax=r.P[i],az=r.P[i+1],bx=r.P[i+2],bz=r.P[i+3],L=Math.hypot(bx-ax,bz-az);if(L<.1)continue;const ox=-(bz-az)/L*.76,oz=(bx-ax)/L*.76,m=Math.ceil(L/16);for(const s of[-1,1])for(let k=0;k<m;k++){
   const x=ax+(bx-ax)*k/m+ox*s,z=az+(bz-az)*k/m+oz*s,dx=(bx-ax)/m,dz=(bz-az)/m;
   profile(T.cuts,x,z,x+dx,z+dz,(a,b,ca,cb)=>slab(met,x+dx*a,z+dz*a,x+dx*b,z+dz*b,0,.12,.07,[.24,.2,.17],.23*ca,.23*cb));
  }}
 return bars}
// ---------------------------------------------------------------- the picture of the ground from afar: one colour per metre
const FAR={0:[.155,.146,.075],1:[.172,.165,.148],2:[.235,.225,.205],3:[.09,.08,.06],4:[.16,.15,.13],5:[.07,.1,.11],6:[.2,.165,.12],7:[.17,.165,.155],8:[.18,.12,.085],9:[.155,.146,.075],10:[.205,.18,.105],11:[.09,.085,.03],12:[.24,.215,.175]};
const sr=v=>Math.round(255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)),hash=(x,z)=>{let h=Math.imul(x,374761393)+Math.imul(z,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export const vnoise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let f=x-i,g=z-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return(hash(i,j)*(1-f)+hash(i+1,j)*f)*(1-g)+(hash(i,j+1)*(1-f)+hash(i+1,j+1)*f)*g};
const LUT=new Uint8Array(4096);for(let i=0;i<4096;i++)LUT[i]=sr(i/4095);
export function farPicture(a,n,X,Z,trees){const o=new Uint8Array(n*n*4),s=TILE/n,sh=new Uint8Array(n*n);for(const t of trees){const r=t[3]?1.6:t[2]*.2+1;for(let j=Math.floor((t[1]-r)/s);j<=(t[1]+r)/s;j++)for(let i=Math.floor((t[0]-r)/s);i<=(t[0]+r)/s;i++)if(i>=0&&j>=0&&i<n&&j<n)sh[j*n+i]=1}
 const c=(n>>3)+1,g=new Float32Array(c*c);for(let j=0;j<c;j++)for(let i=0;i<c;i++)g[j*c+i]=vnoise((X+i*8*s)*.045,(Z+j*8*s)*.045);
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k++){const f=(i&7)/8,q=(j&7)/8,b=(j>>3)*c+(i>>3),N=(g[b]*(1-f)+g[b+1]*f)*(1-q)+(g[b+c]*(1-f)+g[b+c+1]*f)*q,C=FAR[a[k]]||FAR[0],soft=a[k]===0||a[k]>9,m=(soft?.62+.76*N:.85+.3*N)*(sh[k]?.68:1)*(.93+.14*hash(k,X));
  for(let e=0;e<3;e++)o[k*4+e]=LUT[Math.min(4095,C[e]*m*(sh[k]&&!e?1.12:1)*4095|0)];o[k*4+3]=255}return o}
/** density picture for the near ground, 1 px a metre: R fallen leaves, G bare soil, B 255 = raised (not a road), A 255 less how trodden it is. On asphalt G = what kind of street and the oil in the middle of its lanes (yard 0, small street 20 to 70, avenue 100 to 255), A = 255 less the dust at the kerb */
export function density(T,a,n){const o=new Uint8Array(n*n*4),s=TILE/n,w=Math.round(Math.sqrt(a.length)),k=w/n,R=new Float32Array(n*n).fill(18),G=new Float32Array(n*n);
 for(const t of T.trees){const r=(t[3]===0?t[2]*.5:t[2]*.24)/s,cx=(t[0]+.8)/s,cz=(t[1]-.6)/s,V=[[92,120],[70,110],[16,150],[8,170]][t[3]]||[92,120];const i0=Math.max(0,Math.floor(cx-r)),i1=Math.min(n-1,cx+r),j1=Math.min(n-1,cz+r),r2=r*r*1.0001;for(let j=Math.max(0,Math.floor(cz-r));j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=i+.5-cx,dz=j+.5-cz,dd=dx*dx+dz*dz;if(dd>r2)continue;const d=Math.sqrt(dd)/r;if(d<1){const p=d<.45?0:(d-.45)/.55;R[j*n+i]+=V[0]*(d<.45?1-.4*d/.45:.6*(1-p));G[j*n+i]+=V[1]*(d<.45?1-.75*d/.45:.25*(1-p))}}}
 const S=T.plots?.soil;if(S&&n===TILE)for(let q=0;q<S.length;q++)if(S[q]){G[q]=Math.max(G[q],S[q]);R[q]*=.5}
 const oil=n===TILE?lanes(T,n,(i,j)=>a[j*k*w+i*k]===1):null;
 /* the ground of a cell with two cells of margin that repeat the edge, so that the neighbours need no test */const m=n+4,C=new Uint8Array(m*m);for(let j=-2;j<n+2;j++){const q=(j<0?0:j>=n?n-1:j)*k*w,o=(j+2)*m+2;for(let i=0;i<n;i++)C[o+i]=a[q+i*k];C[o-1]=C[o-2]=C[o];C[o+n]=C[o+n+1]=C[o+n-1]}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i,g=(j+2)*m+i+2,c=C[g],rd=c===1;let r=R[q];let e=0;if(rd){r*=.235;if(C[g+1]!==1)e+=22;if(C[g-1]!==1)e+=22;if(C[g+m]!==1)e+=22;if(C[g-m]!==1)e+=22;if(C[g+2]!==1)e+=9;if(C[g-2]!==1)e+=9;if(C[g+2*m]!==1)e+=9;if(C[g-2*m]!==1)e+=9;r+=Math.min(46,e)}o[q*4]=Math.min(255,r);o[q*4+1]=rd?(oil?oil[q]:0):Math.min(255,G[q]);o[q*4+2]=rd||c===3||c===5?0:255;o[q*4+3]=255-(rd?Math.min(110,e*2):n===TILE&&T.foot?.wear?T.foot.wear[q]:0)}return o}
/** the kind of street plus how near the middle of a lane, by the same widths as the lane marks */
function lanes(T,n,road){const o=new Uint8Array(n*n);for(const l of T.lines){if(l.cls>4||l.w<4.5||l.flags&4)continue;const m=Math.max(1,l.cls===4?l.w>5.4?2:1:l.lanes||Math.round(l.w/3.35)),lw=l.w/m,h=l.w/2,P=l.P,lo=l.cls<3?100:20,up=l.cls<3?155:50;
  for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],L=Math.hypot(P[i+2]-ax,P[i+3]-az);if(L<.3)continue;const ux=(P[i+2]-ax)/L,uz=(P[i+3]-az)/L,z1=Math.min(n-1,Math.max(az,P[i+3])+h),x1=Math.min(n-1,Math.max(ax,P[i+2])+h);
   for(let j=Math.max(0,Math.min(az,P[i+3])-h|0);j<=z1;j++)/* only the stretch of the row that the street crosses */{let a0=Math.max(0,Math.min(ax,P[i+2])-h|0),b0=x1;if(Math.abs(uz)>.05){const c=ax+(j+.5-az)*ux/uz,g=(h+1)/Math.abs(uz);a0=Math.max(a0,c-g|0);b0=Math.min(b0,c+g)}for(let k=a0;k<=b0;k++){const dx=k+.5-ax,dz=j+.5-az,t=dx*ux+dz*uz;if(t<-.5||t>L+.5)continue;const s=dz*ux-dx*uz+h;if(s<0||s>l.w||!road(k,j))continue;const d=(s/lw-Math.floor(s/lw)-.5)*lw/.62,v=lo+up*Math.exp(-d*d);if(v>o[j*n+k])o[j*n+k]=v}}}}return o}
