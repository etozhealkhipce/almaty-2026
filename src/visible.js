// What of the city can be seen from where the eye stands. No three: the worker cuts the parts of a tile into cells and lists the houses that can hide
// something, the page asks which cells to draw; node can run all of it.
//
// The houses are kept as a horizon, not as a depth picture. For every direction round the eye and every distance: how steeply must one look up to see over
// the houses that stand nearer than that? What lies lower is behind them, whatever way the camera is turned, so a fast turn cannot make anything appear late.
// The ground needs no box of its own: a look below the foot of a house ends in the ground in front of it.
// Everything is on the safe side: a direction counts as closed only where a house fills it from edge to edge, walls count from their lowest top corner, and what
// is not known (houses of landmarks, passages, bridges, trees, tiles on their way) hides nothing.
export const CELL=64,NC=8,TILE=CELL*NC;
/** cells one after the other so that neighbours in the plan are mostly neighbours in the buffer: long runs, few draws */
const ORDER=new Uint8Array(NC*NC);for(let j=0;j<NC;j++)for(let i=0;i<NC;i++){let k=0;for(let b=0;b<3;b++)k|=(i>>b&1)<<2*b|(j>>b&1)<<2*b+1;ORDER[j*NC+i]=k}
const lim=v=>v<0?0:v>=NC?NC-1:v|0;export const cellAt=(x,z)=>ORDER[lim(z/CELL)*NC+lim(x/CELL)];
/** walls of houses.js in the order of their cells: both jobs of a tile must come to the same one, because the doors arrive later */
export const wallsByCell=F=>{const B=Array.from({length:NC*NC},()=>[]);for(const f of F)B[cellAt((f.p[0]+f.p[6])/2,(f.p[2]+f.p[8])/2)].push(f);return B.flat()};
/** sorts the quads or triangles of a packed part (houses.js, ground.js) by cells and adds p.cells: 8 numbers a cell, first index, how many, box in the coordinates of the tile */
export function cells(p){const P=p.a.pos,small=P instanceof Int16Array,st=small?4:3,k=small?(p.R||1)/32767:1,c=p.c||[0,0,0],I=p.index,v=p.quads!==undefined?4:3,n=v===4?p.quads:p.count/3,w=v===4?6:3,key=new Uint8Array(n),cnt=new Uint32Array(NC*NC+1),at=I?(u,e)=>I[u*3+e]*st:(u,e)=>(u*v+e)*st;
 let sorted=true;for(let u=0;u<n;u++){let x,z;if(v===4){const a=at(u,0),b=at(u,2);x=(P[a]+P[b])/2;z=(P[a+2]+P[b+2])/2}else{const a=at(u,0),b=at(u,1),d=at(u,2);x=(P[a]+P[b]+P[d])/3;z=(P[a+2]+P[b+2]+P[d+2])/3}const q=key[u]=cellAt(x*k+c[0],z*k+c[2]);cnt[q+1]++;if(u&&q<key[u-1])sorted=false}
 for(let i=0;i<NC*NC;i++)cnt[i+1]+=cnt[i];
 if(!sorted){const to=cnt.slice(),dst=new Uint32Array(n);for(let u=0;u<n;u++)dst[u]=to[key[u]]++;
  if(I){const o=new I.constructor(I.length);for(let u=0;u<n;u++)for(let e=0;e<3;e++)o[dst[u]*3+e]=I[u*3+e];p.index=o}
  else for(const a in p.a){const A=p.a[a],s=A.length/p.verts*v,o=new A.constructor(A.length);for(let u=0;u<n;u++){const f=u*s,t=dst[u]*s;for(let e=0;e<s;e++)o[t+e]=A[f+e]}p.a[a]=o}}
 const Q=p.a.pos,J=p.index,out=[];for(let q=0;q<NC*NC;q++){const a=cnt[q],b=cnt[q+1];if(a===b)continue;let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;for(let e=a*v;e<b*v;e++){const o=(J?J[e]:e)*st,x=Q[o],y=Q[o+1],z=Q[o+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
  out.push(a*w,(b-a)*w,x0*k+c[0]-.02,y0*k+c[1]-.02,z0*k+c[2]-.02,x1*k+c[0]+.02,y1*k+c[1]+.02,z1*k+c[2]+.02)}
 p.cells=new Float32Array(out);return p}
/** houses as closed blocks: count of corners, height of the wall's top at its lowest corner, corners x,z … (positive area) One flat array, coordinates of the tile. planes = the floors (slopes.js) */
export function blocks(bs,planes){const o=[];for(const b of bs){if(b.gone||b.m||b.h<2.4||b.a<18||b.P.length<6)continue;const e=planes[b.ix];let top=1e9;for(let i=0;i<b.P.length;i+=2)top=Math.min(top,e.a+e.gx*b.P[i]+e.gz*b.P[i+1]);if(!Number.isFinite(top))continue;o.push(b.P.length/2,top+b.h);for(const v of b.P)o.push(v)}return new Float32Array(o)}

const BINS=1024,Q=BINS/4,R0=6,STEP=1.22,RINGS=28,RAD=new Float32Array(RINGS).map((_,i)=>R0*STEP**i),LOW=-1e9;
/** the last ring that ends before d (-1: nothing is so near), by whole metres. who asks rounds down, a wall rounds up: both on the safe side */
const RING=new Int8Array(2048);for(let d=0,r=-1;d<2048;d++){while(r+1<RINGS&&RAD[r+1]<=d)r++;RING[d]=r}
/** the ray between two bins */
const DX=new Float64Array(BINS),DZ=new Float64Array(BINS);for(let i=0;i<BINS;i++){const q=i/Q|0,f=i/Q-q,v=[[f,1-f],[1-f,-f],[-f,f-1],[f-1,f]][q];DX[i]=v[0];DZ[i]=v[1]}
export function createHorizon({reach=450}={}){
  const H=new Float32Array(RINGS*BINS),far=new Float32Array(BINS),
   up=new Float32Array(BINS),upT=new Float32Array(BINS),upD=new Float32Array(BINS),dn=new Float32Array(BINS),dnT=new Float32Array(BINS),dnD=new Float32Array(BINS),sets=new Map(),one=new Float64Array(6),X8=new Float64Array(8),E=new Float64Array([1e9,0,0,0]);Object.defineProperties(E,{x:{get:()=>E[0],set:v=>{E[0]=v},enumerable:true},y:{get:()=>E[1],set:v=>{E[1]=v},enumerable:true},z:{get:()=>E[2],set:v=>{E[2]=v},enumerable:true},near:{get:()=>E[3],set:v=>{E[3]=v},enumerable:true}});let ver=0,ms=0,used=0,dirty=true,slack=0,U=new Float64Array(256);
  function house(A,o,n){const ex=X8[0],ez=X8[1],h=X8[3],D0=X8[4],x0=A[o]-ex,z0=A[o+1]-ez;let a=x0>=0?z0>=0?(x0+z0>0?x0/(x0+z0)*Q:0):Q-z0/(x0-z0)*Q:z0<0?2*Q+x0/(x0+z0)*Q:3*Q+z0/(z0-x0)*Q,lo=a,hi=a,last=a;if(U.length<n+1)U=new Float64Array((n+1)*2);U[0]=a;
  // unrolled round the eye: a house takes one closed interval of directions
  for(let i=1;i<=n;i++){const k=(i===n?0:i)*2+o,x=A[k]-ex,z=A[k+1]-ez,b=x>=0?z>=0?(x+z>0?x/(x+z)*Q:0):Q-z/(x-z)*Q:z<0?2*Q+x/(x+z)*Q:3*Q+z/(z-x)*Q;let d=b-last;if(d>BINS/2)d-=BINS;else if(d<-BINS/2)d+=BINS;a+=d;last=b;U[i]=a;if(a<lo)lo=a;if(a>hi)hi=a}
  if(hi-lo<.02||hi-lo>BINS*.6)return;const b0=Math.floor(lo),b1=Math.floor(hi);for(let b=b0;b<=b1;b++)far[b&BINS-1]=0;
  for(let i=0;i<n;i++){const u=U[i],w=U[i+1];if(u>=w)continue;/* a wall that looks away: whoever comes to it has come through a front one before */
   const k=(i+1===n?0:i+1)*2+o,ax=A[o+i*2]-ex,az=A[o+i*2+1]-ez,bx=A[k]-ex,bz=A[k+1]-ez,da=Math.sqrt(ax*ax+az*az),db=Math.sqrt(bx*bx+bz*bz),q0=Math.floor(u),q1=Math.floor(w),top=da>db?da:db;if(q0===q1){const b=q0&BINS-1;if(top>far[b])far[b]=top;continue}
   // where the rays between the bins meet the wall
   const vz=bz-az,vx=bx-ax,c=ax*bz-az*bx;let p=da;for(let q=q0;q<=q1;q++){let d;if(q===q1)d=db;else{const g=q+1&BINS-1,gx=DX[g],gz=DZ[g],D=gx*vz-gz*vx;d=D!==0?Math.abs(c/D)*Math.sqrt(gx*gx+gz*gz):top;if(!(d<top))d=top}const b=q&BINS-1,e=d>p?d:p;if(e>far[b])far[b]=e;p=d}}
  // over a bin the farthest of the front walls in it counts
  for(let q=b0;q<=b1;q++){const b=q&BINS-1;if(!far[b])continue;const d=far[b]+.05,t=h>0?h/d:h/D0,s=lo-q,e=hi-q;if(s<=0&&e>=1){const di=d+1,r=RING[di<2047?di|0:2047]+1;if(r<RINGS&&H[r*BINS+b]<t)H[r*BINS+b]=t;continue}
   if(s<=0){if(dn[b]<e-1e-4||dn[b]<e+1e-4&&t>dnT[b]){dn[b]=e;dnT[b]=t;dnD[b]=d}}else if(e>=1&&(up[b]>s+1e-4||up[b]>s-1e-4&&t>upT[b])){up[b]=s;upT[b]=t;upD[b]=d}}}
 /** distance of the outline, 0 inside */
 function gap(A,o,n){const ex=X8[0],ez=X8[1];let m=1e18,inside=false;for(let i=0,j=n-1;i<n;j=i++){const ax=A[o+j*2]-ex,az=A[o+j*2+1]-ez,bx=A[o+i*2]-ex,bz=A[o+i*2+1]-ez,dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,-(ax*dx+az*dz)/l)):0,q=(ax+dx*t)**2+(az+dz*t)**2;if(q<m)m=q;if((az>0)!==(bz>0)&&0<dx*-az/dz+ax)inside=!inside}X8[2]=inside?0:Math.sqrt(m)}
  const visit=s=>{const A=s[0],I=s[1],ex=E[0]-s[2],ez=E[2]-s[3],dx=Math.max(s[4]-ex,0,ex-s[5]),dz=Math.max(s[6]-ez,0,ez-s[7]);if(dx*dx+dz*dz>reach*reach)return;X8[0]=ex;X8[1]=ez;
   for(let k=0;k<I.length;k+=5){const x=I[k+1]-ex,z=I[k+2]-ez,r=I[k+3],l=x*x+z*z,w=reach+r;if(l>w*w)continue;const o=I[k],n=A[o];let d=Math.sqrt(l)-r;
    if(d<slack+4){gap(A,o+2,n);d=X8[2];if(d<slack)continue}used++;X8[3]=A[o+1]-E[1];X8[4]=d;house(A,o+2,n)}};
  function build(){const t0=performance.now();H.fill(LOW);up.fill(2);dn.fill(-1);used=0;slack=E[3]*1.8+.7;
   sets.forEach(visit);
  for(let b=0;b<BINS;b++)if(up[b]<=dn[b]+.004){const d=Math.max(upD[b],dnD[b]),t=Math.min(upT[b],dnT[b]),di=d+1,r=RING[di<2047?di|0:2047]+1;if(r<RINGS&&H[r*BINS+b]<t)H[r*BINS+b]=t}
  for(let o=BINS;o<RINGS*BINS;o++){const v=H[o-BINS];if(v>H[o])H[o]=v}
  ver++;dirty=false;ms+=(performance.now()-t0-ms)*.1}
  const api={sets,get ver(){return ver},get ms(){return ms},get houses(){return used},eye:E,
  /** A = blocks() of a tile that starts at X,Z */
  add(key,A,X,Z){const I=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let o=0;o<A.length;o+=2+A[o]*2){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=o+2;i<o+2+A[o]*2;i+=2){a=Math.min(a,A[i]);b=Math.max(b,A[i]);c=Math.min(c,A[i+1]);d=Math.max(d,A[i+1])}I.push(o,(a+b)/2,(c+d)/2,Math.hypot(b-a,d-c)/2,0);x0=Math.min(x0,a);x1=Math.max(x1,b);z0=Math.min(z0,c);z1=Math.max(z1,d)}const entry=[A,Float64Array.from(I),X,Z,x0,x1,z0,z1],old=sets.get(key);if(old){old[0]=A;old[1]=entry[1];old[2]=X;old[3]=Z;old[4]=x0;old[5]=x1;old[6]=z0;old[7]=z1;old.A=A;old.I=entry[1];old.X=X;old.Z=Z;old.x0=x0;old.x1=x1;old.z0=z0;old.z1=z1}else{entry.A=A;entry.I=entry[1];entry.X=X;entry.Z=Z;entry.x0=x0;entry.x1=x1;entry.z0=z0;entry.z1=z1;sets.set(key,entry)}dirty=true},
  remove(key){if(!sets.delete(key))return;dirty=true},
  /** the eye is here now; near = near plane of the lens */
   look(x,y,z,near=.1){if(dirty||Math.abs(x-E[0])+Math.abs(y-E[1])+Math.abs(z-E[2])>1e-4||near>E[3]+.01||near<E[3]-.5){E[0]=x;E[1]=y;E[2]=z;E[3]=near;build()}},
  /** true: nothing of the box can be seen */
  hidden(x0,y0,z0,x1,y1,z1){one[0]=x0;one[1]=y0;one[2]=z0;one[3]=x1;one[4]=y1;one[5]=z1;return api.box(one,0)},
  /** the same for the six numbers of B from k on: numbers handed over one by one would each be an object on the heap, thousands a frame */
   box(B,k){const x0=B[k],z0=B[k+2],x1=B[k+3],y1=B[k+4],z1=B[k+5],ax=x0-E[0],bx=x1-E[0],az=z0-E[2],bz=z1-E[2],nx=ax>0?ax:bx<0?bx:0,nz=az>0?az:bz<0?bz:0,d2=nx*nx+nz*nz;if(d2<R0*R0)return false;const d=Math.sqrt(d2),o=RING[d<2047?d|0:2047]*BINS;if(o<0)return false;const h=y1-E[1],mx=-ax>bx?-ax:bx,mz=-az>bz?-az:bz,t=h>0?h/d:h/Math.sqrt(mx*mx+mz*mz),
    t00=ax>=0?az>=0?(ax+az>0?(ax/(ax+az)*Q)|0:0):(Q-az/(ax-az)*Q)|0:az<0?((2*Q+ax/(ax+az)*Q)|0):((3*Q+az/(az-ax)*Q)|0),
    t10=bx>=0?az>=0?(bx+az>0?(bx/(bx+az)*Q)|0:0):(Q-az/(bx-az)*Q)|0:az<0?((2*Q+bx/(bx+az)*Q)|0):((3*Q+az/(az-bx)*Q)|0),
    t01=ax>=0?bz>=0?(ax+bz>0?(ax/(ax+bz)*Q)|0:0):(Q-bz/(ax-bz)*Q)|0:bz<0?((2*Q+ax/(ax+bz)*Q)|0):((3*Q+bz/(bz-ax)*Q)|0),
    t11=bx>=0?bz>=0?(bx+bz>0?(bx/(bx+bz)*Q)|0:0):(Q-bz/(bx-bz)*Q)|0:bz<0?((2*Q+bx/(bx+bz)*Q)|0):((3*Q+bz/(bz-bx)*Q)|0);
    // from the one to the other of the two corners that stand out to the sides
    let a,b;if(nx>0){if(nz>0){a=t01;b=t10}else if(nz<0){a=t11;b=t00}else{a=t01;b=t00}}
    else if(nx<0){if(nz>0){a=t00;b=t11}else if(nz<0){a=t10;b=t01}else{a=t10;b=t11}}
    else if(nz>0){a=t00;b=t10}else{a=t11;b=t01}
    const aa=a|0;let n=(b|0)-aa;if(n<0)n+=BINS;for(let i=0;i<=n;i++)if(H[o+(aa+i&BINS-1)]<t)return false;return true},
  /** the same for something that stands at x,z: half its width, its top */
  behind(x,z,w,top){one[0]=x-w;one[1]=0;one[2]=z-w;one[3]=x+w;one[4]=top;one[5]=z+w;return api.box(one,0)},H,RAD,BINS};return api}

/** six planes (24 numbers, inside is positive) and the box of B from k on: 0 it is outside, 1 cut, 2 inside. m = metres of slack */
const side=(F,n,m,B,k)=>{const x0=B[k],y0=B[k+1],z0=B[k+2],x1=B[k+3],y1=B[k+4],z1=B[k+5];let r=2;for(let i=0;i<n;i+=4){const a=F[i],b=F[i+1],c=F[i+2],w=F[i+3]+m;if((a>0?a*x1:a*x0)+(b>0?b*y1:b*y0)+(c>0?c*z1:c*z0)+w<0)return 0;if((a>0?a*x0:a*x1)+(b>0?b*y0:b*y1)+(c>0?c*z0:c*z1)+w<0)r=1}return r};
const GAP=3000;// corners of triangles
/** Draws of each mesh only the cells that are needed: one list for the picture, one for each cascade of the shadow. A mesh stays one draw: the first run of
 *  neighbouring cells goes the usual way through three, the others follow in one multi-draw while everything is still bound.
 *  A mesh with nothing to show is moved to layer 1, which only the shadow camera looks at. */
export function createCuller({gl,info,horizon}){const all=new Map(),md=gl.getExtension('WEBGL_multi_draw'),V=new Float64Array(24),stat={cells:0,drawn:0,behind:0,ms:0};let on=true,ver=-1,eyeKey='';
 const list=n=>({n:0,s:new Int32Array(n),b:new Int32Array(n),c:new Int32Array(n)});
 const rest=(o,R)=>{if(R.n<2)return;const k=R.n-1;let sum=0;if(o.type){if(md)md.multiDrawElementsWEBGL(gl.TRIANGLES,R.c,1,o.type,R.b,1,k);else for(let i=1;i<=k;i++)gl.drawElements(gl.TRIANGLES,R.c[i],o.type,R.b[i])}else if(md)md.multiDrawArraysWEBGL(gl.TRIANGLES,R.s,1,R.c,1,k);else for(let i=1;i<=k;i++)gl.drawArrays(gl.TRIANGLES,R.s[i],R.c[i]);for(let i=1;i<=k;i++)sum+=R.c[i];info.update(sum,gl.TRIANGLES,1)};
 const push=(o,R,a,c)=>{const k=R.n;if(k&&R.s[k-1]+R.c[k-1]===a){R.c[k-1]+=c;return}R.s[k]=a;R.b[k]=a*o.bytes;R.c[k]=c;R.n++},whole=(o,R)=>{R.n=1;R.s[0]=R.b[0]=0;R.c[0]=o.full},
  /* a second draw costs more than a few hundred triangles that nobody sees: with small gaps between the first and the last cell all goes in one */
  close=R=>{if(R.n<2)return;const e=R.n-1,a=R.s[0],w=R.s[e]+R.c[e]-a;let sum=0;for(let i=0;i<=e;i++)sum+=R.c[i];if(w-sum<=GAP){R.n=1;R.c[0]=w}};
 const begin=(o,R)=>o.m.geometry.setDrawRange(R.s[0],R.n?R.c[0]:0);
 return{stat,horizon,get on(){return on},set on(v){on=v;ver=-1;eyeKey=''},
  /** C = cells(), X,Z = where the tile starts, yOf = lift of the ground under a box (the sheared centre) */
  add(m,C,X=0,Z=0){const g=m.geometry,n=C.length/8,B=new Float64Array(n*6),box=new Float64Array([1e9,1e9,1e9,-1e9,-1e9,-1e9]),a=new Int32Array(n*2);for(let i=0;i<n;i++){const o=i*8;a[i*2]=C[o];a[i*2+1]=C[o+1];for(let k=0;k<6;k++){const v=C[o+2+k]+(k%3===0?X:k%3===2?Z:0);B[i*6+k]=v;box[k]=k<3?Math.min(box[k],v):Math.max(box[k],v)}}
   const I=g.index,o={m,n,a,B,box,full:g.drawRange.count===Infinity?(I||g.attributes.position).count:g.drawRange.count,cast:m.castShadow,bytes:I?I.array.BYTES_PER_ELEMENT:1,type:I?I.array.BYTES_PER_ELEMENT===4?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT:0,main:list(n),sh:m.userData.casts!==false?[list(n),list(n)]:null,seen:new Uint8Array(n),at:-1,all:false,cur:null};whole(o,o.main);
   m.onBeforeRender=()=>{begin(o,o.main)};m.onAfterRender=()=>{rest(o,o.main)};if(o.sh){for(const R of o.sh)whole(o,R);m.onBeforeShadow=()=>{begin(o,o.cur||o.main)};m.onAfterShadow=()=>{if(o.cur)rest(o,o.cur)}}all.set(m,o);return o},
  remove(m){if(!all.delete(m))return;m.onBeforeRender=m.onAfterRender=m.onBeforeShadow=m.onAfterShadow=()=>{};m.layers.set(0)},
  cast(m,v){m.castShadow=v;const o=all.get(m);if(o)o.cast=v},
  /** once a picture: F = planes of the view. The horizon has looked already */
  update(F){const t0=performance.now();stat.cells=stat.drawn=stat.behind=0;V.set(F);
   for(const o of all.values()){const m=o.m;if(!m.visible)continue;const R=o.main;if(!on){whole(o,R);m.layers.set(0);continue}
    const b=o.box,w=side(V,24,0,b,0);R.n=0;if(w){/* most of the tiles are behind the first rows as a whole */if(o.at!==horizon.ver)o.all=horizon.box(b,0);if(o.all){o.at=horizon.ver;o.seen.fill(2);stat.behind+=o.n;m.layers.set(1);continue}if(o.at!==horizon.ver){o.at=horizon.ver;o.seen.fill(0)}const{B,a,seen}=o;
     for(let i=0,k=0;i<o.n;i++,k+=6){stat.cells++;if(w===1&&!side(V,24,0,B,k))continue;if(!seen[i])seen[i]=horizon.box(B,k)?2:1;if(seen[i]===2){stat.behind++;continue}stat.drawn++;push(o,R,a[i*2],a[i*2+1])}}
    close(R);m.layers.set(R.n?0:1)}
   stat.ms+=(performance.now()-t0-stat.ms)*.05},
  /** before a cascade is drawn: C = planes of its camera, S = planes behind which no shadow can come into the picture (reach()), n of them */
  cascade(i,C,S,n,slack){for(const o of all.values()){const m=o.m;if(!o.sh){continue}if(!m.visible||!o.cast){m.castShadow=false;continue}const R=o.cur=o.sh[i];if(!on){whole(o,R);m.castShadow=true;continue}R.n=0;const b=o.box,p=side(C,24,.5,b,0),q=p&&side(S,n,slack,b,0);
    if(q){const{B,a}=o;for(let e=0,k=0;e<o.n;e++,k+=6)if((p===2||side(C,24,.5,B,k))&&(q===2||side(S,n,slack,B,k)))push(o,R,a[e*2],a[e*2+1]);close(R)}m.castShadow=R.n>0}}}}
/** the planes that a shadow cannot cross on its way (it goes along lx,ly,lz without end), out of F, and the two ends n0, n1 of a cascade in metres from the eye along fx,fy,fz. Returns how many numbers of `out` count */
export function reach(F,out,eye,fx,fy,fz,n0,n1,lx,ly,lz){let n=0;const put=(a,b,c,d)=>{if(a*lx+b*ly+c*lz<=0){out[n++]=a;out[n++]=b;out[n++]=c;out[n++]=d}},e=fx*eye.x+fy*eye.y+fz*eye.z;for(let i=0;i<16;i+=4)put(F[i],F[i+1],F[i+2],F[i+3]);put(fx,fy,fz,-e-n0);put(-fx,-fy,-fz,e+n1);return n}
