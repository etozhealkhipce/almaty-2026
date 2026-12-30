// The private sector: the map has the houses and the lanes, but hardly one fence. Every house gets its plot here: a fence of its own along the lane, gates, fences to the neighbours,
// a gas pipe, poles with wires, bare earth along the lane. Pure numbers, no three: the same plan in `detail` (picture and solids) and in `sim` (the far end of a route).
//   plan(T,X,Z,a)   T decoded tile, a = its raster of 0.5 m; adds solids to T.fences (kind 5…) and T.posts and returns what draw.js needs
// The rule above all: a door that could be reached by bike before can be reached after. It is checked for every door with the steps of the route search (atlas.js); a fence in the way goes.
import {RES,N,TILE,CELL,NC,stroke,fill} from './sim.js';import {hash} from './series.js';import {SITES} from '../landmarks/sites.js';import {count} from './bays.js';
/** looks of a fence, numbers of the shader in src/bits.js */
export const LOOK={sheet:0,brick:1,wood:2,panel:3,slate:4,gate:5,bars:6};
const area=r=>{let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[j]*r[i+1]-r[i]*r[j+1];return Math.abs(a/2)};
const PAINT={sheet:[[.17,.045,.035],[.06,.15,.09],[.05,.09,.2],[.22,.15,.08],[.3,.3,.29],[.36,.33,.25],[.11,.12,.13],[.25,.27,.28]],brick:[[.33,.12,.07],[.4,.19,.1],[.5,.39,.22],[.36,.14,.08]],wood:[[.09,.2,.13],[.24,.16,.09],[.1,.19,.27],[.3,.27,.22]],panel:[[.42,.4,.36],[.5,.47,.4],[.38,.42,.42],[.5,.42,.3]],slate:[[.33,.33,.32],[.29,.3,.29]],gate:[[.06,.15,.1],[.17,.05,.035],[.05,.1,.2],[.09,.095,.1],[.27,.28,.29],[.2,.12,.07]]};
/** a street line that knows its length: at(s, o) = point o metres to the right of it */
function track(P){const S=[0],n=P.length/2;for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(P[2*i]-P[2*i-2],P[2*i+1]-P[2*i-1]));
 const dir=i=>{const l=S[i+1]-S[i]||1;return[(P[2*i+2]-P[2*i])/l,(P[2*i+3]-P[2*i+1])/l]};
 return{S,L:S[n-1],at(s,o){let i=0;while(i<n-2&&S[i+1]<s)i++;let[ux,uz]=dir(i);const x=P[2*i]+ux*(s-S[i]),z=P[2*i+1]+uz*(s-S[i]);let k=1;for(const[j,e]of[[i-1,S[i]],[i+1,S[i+1]]])if(j>=0&&j<n-1&&Math.abs(s-e)<.02){const[vx,vz]=dir(j),mx=ux+vx,mz=uz+vz,l=Math.hypot(mx,mz);if(l>1){k=Math.min(1.5,2/l);ux=mx/l;uz=mz/l}break}return[x-uz*o*k,z+ux*o*k,ux,uz]},
  /** nearest point: [s, offset to the right, distance] */
  near(x,z){let b=[0,0,1e9];for(let i=0;i<n-1;i++){const l=S[i+1]-S[i];if(l<.01)continue;const[ux,uz]=dir(i),dx=x-P[2*i],dz=z-P[2*i+1],t=Math.max(0,Math.min(l,dx*ux+dz*uz)),d=Math.hypot(dx-ux*t,dz-uz*t);if(d<b[2])b=[S[i]+t,(dz*ux-dx*uz<0?-1:1)*d,d]}return b}}}
export function plan(T,X,Z,a){
 const out={fences:[],pipes:[],poles:[],wires:[],soil:null,keep:null,lanes:[],n:0,cut:0},H=[];
 T.houses.forEach((h,i)=>{if(h.kind!==5||h.gone)return;const r=h.rings[0],A=area(r);let x=0,z=0;for(let k=0;k<r.length;k+=2){x+=r[k]*2/r.length;z+=r[k+1]*2/r.length}H.push({i,r,A,x,z,r0:hash(x+X,z+Z,21),r1:hash(x+X,z+Z,22),r2:hash(x+X,z+Z,23),doors:[],best:null})});
 if(H.length<4)return out;const byI=new Map(H.map(h=>[h.i,h]));for(const d of T.doors)byI.get(d.house)?.doors.push(d);
 // ---- where no fence may stand: near every way, stop, lamp, shop
 const M=new Uint8Array(N*N),disc=(x,z,r,v=1)=>{for(let j=Math.max(0,Math.ceil((z-r)/RES-.5));j<=Math.min(N-1,(z+r)/RES-.5);j++)for(let i=Math.max(0,Math.ceil((x-r)/RES-.5));i<=Math.min(N-1,(x+r)/RES-.5);i++)if((i*RES+.25-x)**2+(j*RES+.25-z)**2<=r*r)M[j*N+i]=v};
 for(const l of T.lines)if(!(l.flags&16)){stroke(M,N,RES,l.P,l.w+(l.cls<5?1.8:1.5),1);for(let i=0;i<l.P.length;i+=2)disc(l.P[i],l.P[i+1],l.w/2+(l.cls<5?.9:.75))}
 for(const s of T.strips||[])stroke(M,N,RES,s.P,s.w+4,1,3);for(const s of T.stops||[])disc(s[0],s[1],3.4);for(const l of T.lamps)disc(l[0],l[1],.6);for(const s of T.zebras||[])disc(s[0],s[1],s[3]/2+4);
 for(const f of T.fronts)for(const d of[1,3.5])disc(f.x+Math.cos(f.a)*d,f.z+Math.sin(f.a)*d,3.4);for(const d of T.doors)disc(d.x+Math.cos(d.a)*1.1,d.z+Math.sin(d.a)*1.1,1.25);
 for(const s of SITES)if(s.x+s.r>X&&s.x-s.r<X+TILE&&s.z+s.r>Z&&s.z-s.r<Z+TILE)disc(s.x-X,s.z-Z,s.r);
 const code=(x,z)=>x<0||z<0||x>=TILE||z>=TILE?9:a[(z/RES|0)*N+(x/RES|0)],soft=c=>c===0||c===10||c===11||c===12,free=(x,z)=>x>.7&&z>.7&&x<TILE-.7&&z<TILE-.7&&soft(code(x,z))&&!M[(z/RES|0)*N+(x/RES|0)];
 // ---- which houses stand along which lane
 const lanes=T.lines.filter(l=>(l.cls>1&&l.cls<6||l.cls===11)&&!(l.flags&(8|16))&&l.w>=2.5).map(l=>{const t=track(l.P);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<l.P.length;i+=2){x0=Math.min(x0,l.P[i]);x1=Math.max(x1,l.P[i]);z0=Math.min(z0,l.P[i+1]);z1=Math.max(z1,l.P[i+1])}return{l,t,x0:x0-26,x1:x1+26,z0:z0-26,z1:z1+26,side:[[],[]]}}).filter(q=>q.t.L>9);
 for(const h of H)for(const q of lanes){if(h.x<q.x0||h.x>q.x1||h.z<q.z0||h.z>q.z1)continue;let s0=1e9,s1=-1e9,d=1e9,g=0,m=0;for(let k=0;k<h.r.length;k+=2){const[s,o,e]=q.t.near(h.r[k],h.r[k+1]);s0=Math.min(s0,s);s1=Math.max(s1,s);if(e<d){d=e;g=o<0?0:1}m+=e}if(d>19||s1-s0<2)continue;const e={h,s0,s1,d,q,g};q.side[g].push(e);if(!h.best||d-q.l.w/2<h.best.d-h.best.q.l.w/2-.5)h.best=e}
 const F=[],add=(x0,z0,x1,z1,h,look,col,seed,own)=>{const f={kind:5,h,P:[x0,z0,x1,z1],look,col,seed,own};F.push(f);return f};
 const taken=new Uint8Array(N*N),mark=(f,v=1)=>{const[x0,z0,x1,z1]=f.P,L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.3);for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n;if(x>=0&&z>=0&&x<TILE&&z<TILE)taken[(z/RES|0)*N+(x/RES|0)]=v}};
 for(const q of lanes)for(let g=0;g<2;g++){const L=q.side[g].sort((a,b)=>a.s0+a.s1-b.s0-b.s1),sg=g?1:-1,t=q.t,w2=q.l.w/2;
  // a house behind another one has no front here
  const V=L.filter(e=>!L.some(o=>o!==e&&o.d<e.d-3&&Math.min(o.s1,e.s1)-Math.max(o.s0,e.s0)>.55*(e.s1-e.s0)));if(!V.length)continue;
  const sr=hash(q.l.P[0]+X,q.l.P[1]+Z,30+g),verge=w2+(q.l.cls<4?2.2:1.45)+sr*.8;let lit=0;
  // the fence line keeps behind pavements and ditches
  const edge=s=>{let far=0;for(let o=w2;o<w2+7;o+=.5){const p=t.at(s,o*sg),c=code(p[0],p[1]);if(c===1||c===2||c===3||c===6)far=o+.5;else if(c===4||c===9)break}return far};
  V.forEach((e,k)=>{const h=e.h,p=V[k-1],n=V[k+1],mid=(a,b)=>(a.s1+b.s0)/2;let u0=p&&e.s0-p.s1<26?Math.max(mid(p,e),p.s0+1):e.s0-4-h.r1*6,u1=n&&n.s0-e.s1<26?Math.min(mid(e,n),n.s1-1):e.s1+4+h.r2*6;u0=Math.max(.3,u0);u1=Math.min(t.L-.3,u1);if(u1-u0<4)return;
   const E=[];for(let s=u0+.5;s<u1;s+=1.5)E.push(edge(s));E.sort((a,b)=>a-b);let o=Math.max(verge,(E[E.length*.7|0]||0)+.45);if(e.d<o+1)o=Math.max(w2+.95,Math.min(o,e.d+.35));
   // each owner builds his own: what he builds goes with the size and the colour of the house
   const rich=h.A>150?.25:0,r=h.r0,look=r<.5-rich*.6?LOOK.sheet:r<.66+rich?LOOK.brick:r<.78+rich*.6?LOOK.panel:r<.92?LOOK.wood:LOOK.slate,name=['sheet','brick','wood','panel','slate'][look],C=PAINT[name],col=C[h.r1*C.length|0],ht=look===LOOK.wood?1.55+h.r2*.3:look===LOOK.slate?1.7:1.85+h.r2*.55;
   // ---- free stretches of the front, half a metre at a time
   const ok=[];for(let s=u0;s<=u1+.01;s+=.25){const c=t.at(s,o*sg);ok.push(free(c[0],c[1])&&!taken[(c[1]/RES|0)*N+(c[0]/RES|0)])}
   const main=h.best===e,G=main?3.3+(h.r2>.6?.4:0):0,run=(i,n)=>{for(let k=i;k<i+n;k++)if(!ok[k])return false;return true};let gate=-1;
   if(main){const gn=Math.ceil(G/.25)+2;let ds=null,bv=1e9;for(const d of h.doors){const v=t.near(d.x,d.z);ds=v[0];if(d.addr>=0)break}ds??=(e.s0+e.s1)/2;for(let i=0;i+gn<ok.length;i++){if(!run(i,gn))continue;const s=u0+(i+gn/2)*.25;let deep=0;for(let d=1;d<5;d+=1){const c=t.at(s,(o+d)*sg);if(code(c[0],c[1])!==4)deep++}const v=Math.abs(s-ds)*(.4+h.r1)+(4-deep)*5;if(v<bv){bv=v;gate=i+1}}}
   const gA=gate<0?-1:u0+gate*.25,gB=gA+G,own=h.i;
   const piece=(s0,s1)=>{// follow the bends of the lane
    const B=[s0,...t.S.filter(s=>s>s0+.6&&s<s1-.6),s1];for(let i=0;i+1<B.length;i++){const m=Math.max(1,Math.ceil((B[i+1]-B[i])/14));for(let j=0;j<m;j++){const p=t.at(B[i]+(B[i+1]-B[i])*j/m,o*sg),q=t.at(B[i]+(B[i+1]-B[i])*(j+1)/m,o*sg);if(Math.hypot(q[0]-p[0],q[1]-p[1])>.4)sg<0?add(p[0],p[1],q[0],q[1],ht,look,col,h.r0*7%1,own):add(q[0],q[1],p[0],p[1],ht,look,col,h.r0*7%1,own)}}};/* the good side looks at the lane */
   let from=-1;const flush=i=>{if(from<0)return;const s0=u0+from*.25,s1=u0+(i-1)*.25;from=-1;if(s1-s0<1.6)return;if(gate>=0&&gA>=s0-.01&&gB<=s1+.01){piece(s0,gA);/* a garden door beside the gate, where the lane does not bend */const dw=1.05,has=hash(h.x+X,h.z+Z,24)<.55&&s1-gB>dw+1.7&&!t.S.some(s=>s>gB-.1&&s<gB+dw+.1);if(has){const A=t.at(gB,o*sg),B=t.at(gB+dw,o*sg),d=add(...(sg<0?[A[0],A[1],B[0],B[1]]:[B[0],B[1],A[0],A[1]]),Math.max(1.9,ht),LOOK.gate,PAINT.gate[h.r2*13%1*PAINT.gate.length|0],h.r1*5%1,own);d.door=true}piece(has?gB+dw:gB,s1)}else piece(s0,s1)};for(let i=0;i<=ok.length;i++){if(i<ok.length&&ok[i]){if(from<0)from=i}else flush(i)}
   if(gate>=0){const A=t.at(gA,o*sg),B=t.at(gB,o*sg),gc=PAINT.gate[h.r2*13%1*PAINT.gate.length|0],hg=Math.max(1.9,ht);h.gate={A,B,h:hg,col:gc,own,seed:h.r1*5%1,brick:look===LOOK.brick||look===LOOK.panel,n:[-A[3]*sg,A[2]*sg],open:false,leaf:[]};h.gate.leaf.push(add(...(sg<0?[A[0],A[1],B[0],B[1]]:[B[0],B[1],A[0],A[1]]),hg,LOOK.gate,gc,h.gate.seed,own))}
   // ---- to the neighbour: from the front line inwards, as far as the ground is free
   for(const[s,seed]of[[u0,0],[u1,1]]){if(seed===0&&p&&Math.abs(mid(p,e)-u0)<.01)continue;const c=t.at(s,o*sg),nx=-c[3]*sg,nz=c[2]*sg,D=9+h.r1*13;let d0=-1,d=0;const nl=h.r2<.45?LOOK.sheet:h.r2<.65?LOOK.slate:h.r2<.85?LOOK.wood:LOOK.bars,nc=nl===LOOK.bars?[.1,.12,.11]:PAINT[['sheet','brick','wood','panel','slate'][nl]][h.r0*3.7%1*4*.49|0];
    for(;d<=D;d+=.25){const x=c[0]+nx*d,z=c[1]+nz*d,fr=free(x,z)&&(d<.6||!taken[(z/RES|0)*N+(x/RES|0)]);if(fr&&d0<0)d0=d;if(!fr&&d0>=0){if(d-d0>1.2)break;d0=-1}if(!fr&&d>4&&d0<0)break}
    d=Math.min(d,D);if(d0>=0&&d-d0>1.2)add(c[0]+nx*d0,c[1]+nz*d0,c[0]+nx*(d-.25),c[1]+nz*(d-.25),nl===LOOK.bars?1.4:1.6+h.r0*.3,nl,nc,h.r1,own)}
   for(const f of F)if(!f.m&&f.own===own){mark(f);f.m=1}lit++});
  if(lit){q.used=true;q.sg=q.sg||0;(q.o??=[])[g]=verge;out.lanes.push(q)}}
 // ---------------------------------------------------------------- can every door still be reached? The grid of atlas.js: 1 m cells, a bike fits when five points are free
 const cells=new Map(),key=(i,j)=>j*NC+i,put=f=>{const[x0,z0,x1,z1]=f.P,L=Math.hypot(x1-x0,z1-z0)||1;f.ux=(x1-x0)/L;f.uz=(z1-z0)/L;f.L=L;const r=.5;for(let j=Math.max(0,(Math.min(z0,z1)-r)/CELL|0);j<=Math.min(NC-1,(Math.max(z0,z1)+r)/CELL|0);j++)for(let i=Math.max(0,(Math.min(x0,x1)-r)/CELL|0);i<=Math.min(NC-1,(Math.max(x0,x1)+r)/CELL|0);i++){let l=cells.get(key(i,j));l||cells.set(key(i,j),l=[]);l.push(f)}};
 F.forEach(put);const old=[];for(const f of T.fences)for(let i=0;i+3<f.P.length;i+=2){const o={P:f.P.slice(i,i+4),old:1};put(o);old.push(o)}for(const g of T.gates)if(!g.open){const c=Math.cos(g.a)*g.w/2,s=Math.sin(g.a)*g.w/2;put({P:[g.x-c,g.z-s,g.x+c,g.z+s],old:1})}
 const nearT=[];for(const t of T.trees)for(let j=Math.floor(t[1]-.9);j<=t[1]+.9;j++)for(let i=Math.floor(t[0]-.9);i<=t[0]+.9;i++)if(i>=0&&j>=0){const r=nearT[j]??=[];(r[i]??=[]).push(t)}
 // one look instead of the five of the route search, a little stricter: no wall in the 1.3 m round the point, nothing thin nearer than half a metre
 let withNew=true;const thing=(x,z,r)=>{const ci=x/CELL|0,cj=z/CELL|0,l=cells.get(key(ci,cj));
  if(l)for(let k=0;k<l.length;k++){const f=l[k];if(f.dead||!withNew&&!f.old)continue;const dx=x-f.P[0],dz=z-f.P[1],u=dx*f.ux+dz*f.uz;if(u>-r&&u<f.L+r&&Math.abs(dz*f.ux-dx*f.uz)<r)return true}
  const q=nearT[z|0]&&nearT[z|0][x|0];if(q)for(const t of q)if((t[0]-x)**2+(t[1]-z)**2<(r+.36)**2)return true;return false};
 const wall=c=>c===4||c===5,fits=(x,z)=>{const i0=Math.floor((x-.64)*2),j0=Math.floor((z-.64)*2),i1=Math.floor((x+.64)*2),j1=Math.floor((z+.64)*2);if(i0<0||j0<0||i1>=N||j1>=N)return true;for(let j=j0;j<=j1;j++)for(let i=i0+(j===j0||j===j1),e=i1-(j===j0||j===j1);i<=e;i++)if(wall(a[j*N+i]))return false;return!thing(x,z,.48)},still=(x,z)=>wall(code(x,z))||thing(x,z,.14);
 const goal=new Uint8Array(TILE*TILE);for(const l of T.lines)if(l.edge>=0&&l.cls<12)stroke(goal,TILE,1,l.P,2.5,1);
 let memo=new Int8Array(TILE*TILE).fill(-1),good=new Uint8Array(TILE*TILE);const was=[memo.slice(),good.slice()];const fr=c=>{let v=memo[c];if(v<0)memo[c]=v=fits(c%TILE+.5,(c/TILE|0)+.5)?1:0;return v},prev=new Int32Array(TILE*TILE),seen=new Uint32Array(TILE*TILE);let run=0;
 const DX=[1,0,-1,0,1,-1,-1,1],DZ=[0,1,0,-1,1,1,-1,-1];
 /** the way from a door to the street as a list of cells, null when there is none, [] when it leaves the tile */
 function way(d,cap=2600){run++;const Q=[],sees=(u,v)=>{const L=Math.hypot(u-d.x,v-d.z);for(let q=1;q<L;q+=.4)if(still(u+(d.x-u)*q/L,v+(d.z-v)*q/L)&&q<L-1.1)return false;return true},ci=Math.floor(d.x),cj=Math.floor(d.z);
  for(let r=0;r<=4&&!Q.length;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const x=ci+i,z=cj+j;if(x<0||z<0||x>=TILE||z>=TILE)return[];const c=z*TILE+x;if(fr(c)&&sees(x+.5,z+.5)){Q.push(c);seen[c]=run;prev[c]=-1}}
  for(let q=0;q<Q.length&&q<cap;q++){const c=Q[q],x=c%TILE,z=c/TILE|0;if(goal[c]||good[c]||x<1||z<1||x>TILE-2||z>TILE-2){const P=[];for(let k=c;k>=0;k=prev[k])P.push(k);return P}
   for(let k=0;k<8;k++){const u=x+DX[k],v=z+DZ[k],m=v*TILE+u;if(u<0||v<0||u>=TILE||v>=TILE||seen[m]===run||!fr(m)||k>3&&(!fr(z*TILE+u)||!fr(v*TILE+x))||!fits(x+.5+DX[k]*.5,z+.5+DZ[k]*.5))continue;seen[m]=run;prev[m]=c;Q.push(m)}}return null}
 const stale=f=>{const[x0,z0,x1,z1]=f.P;for(let j=Math.max(0,Math.min(z0,z1)-2|0);j<=Math.min(TILE-1,Math.max(z0,z1)+2);j++)for(let i=Math.max(0,Math.min(x0,x1)-2|0);i<=Math.min(TILE-1,Math.max(x0,x1)+2);i++)memo[j*TILE+i]=-1},drop=f=>{if(f.dead)return;f.dead=1;stale(f);out.cut++},
 open=g=>{// one leaf stands open: 2 m to ride through, the leaf swings into the yard
  if(g.open)return;g.open=true;const f=g.leaf[0],[x0,z0,x1,z1]=f.P,L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,k=Math.min(L-1.2,2.05),fl=g.seed<.5;f.dead=1;stale(f);const A=fl?[x0,z0]:[x1,z1],s=fl?1:-1,c=[A[0]+ux*s*k,A[1]+uz*s*k],B=fl?[x1,z1]:[x0,z0];g.hole=[A,c];
  const a=add(...(fl?[c[0],c[1],B[0],B[1]]:[B[0],B[1],c[0],c[1]]),g.h,LOOK.gate,g.col,g.seed,g.own),i=k*.94,n=g.n;a.hinge1=fl;put(a);g.leaf=[a];if(free(A[0]+n[0]*i,A[1]+n[1]*i)&&free(A[0]+n[0]*i*.5,A[1]+n[1]*i*.5)){const b=add(A[0]+n[0]*.15,A[1]+n[1]*.15,A[0]+n[0]*i,A[1]+n[1]*i,g.h,LOOK.gate,g.col,g.seed,g.own);put(b);g.leaf.push(b)}},
 keep=new Uint8Array(TILE*TILE),walked=P=>{for(const c of P){good[c]=1;const x=c%TILE,z=c/TILE|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(x+i>=0&&z+j>=0&&x+i<TILE&&z+j<TILE)keep[(z+j)*TILE+x+i]=1}};
 const near=(f,d,r)=>{const[x0,z0,x1,z1]=f.P,L=f.L||1,t=Math.max(0,Math.min(L,(d.x-x0)*f.ux+(d.z-z0)*f.uz));return Math.hypot(d.x-x0-f.ux*t,d.z-z0-f.uz*t)<r};
 const nearF=(x,z)=>{for(let i=-5;i<6;i++)for(let j=-5;j<6;j++)if(cells.has(key((x/CELL|0)+i,(z/CELL|0)+j)))return true;return false};
 const D=[...T.doors.map(d=>({...d,ok:d.addr>=0})),...T.fronts.map(f=>({...f,ok:f.front>=0}))].filter(d=>d.ok&&d.x>=0&&d.z>=0&&d.x<TILE&&d.z<TILE&&nearF(d.x,d.z));
 for(const d of D){let P=way(d);if(P){walked(P);continue}const h=byI.get(d.house);
  if(h?.gate&&!h.gate.open){open(h.gate);P=way(d);if(P){walked(P);continue}}
  withNew=false;const m=memo,g=good;[memo,good]=was;const had=way(d);if(had)for(const c of had)good[c]=1;memo=m;good=g;withNew=true;if(!had)continue;// it was shut before, too
  // the gates of the neighbours, his own fences, then everything on the old way
  for(const f of F)if(!f.dead&&f.own===d.house&&(f.look!==LOOK.gate||f.door)&&near(f,d,30))drop(f);P=way(d);for(let r=8;!P&&r<60;r+=8){for(const f of F)if(!f.dead&&near(f,d,r))drop(f);P=way(d)}if(P)walked(P)}
 // some gates stand open anyway: that is where somebody is at home
 for(const h of H)if(h.gate&&!h.gate.open&&h.r1*17%1<.16)open(h.gate);
 // Turn slightly open leaves once, for both the bike and the two levels of drawing.
 const emit=f=>{out.fences.push(f);T.fences.push(f)};
 const ajar=(f,at1,a)=>{const[x,z,u,v]=f.P,dx=u-x,dz=v-z,c=Math.cos(a),s=Math.sin(a)*(at1?-1:1),du=dx*c+dz*s,dv=dz*c-dx*s;
  return {...f,P:at1?[u-du,v-dv,u,v]:[x,z,x+du,z+dv]}};
 for(const f of F)if(!f.dead){
  if(f.look!==LOOK.gate){emit(f);continue}
  const[x,z,u,v]=f.P,r=hash(x+X,z+Z,44);
  if(f.door){emit(r<.14?ajar(f,true,.16+r*2.4):f);continue}
  if(r>=.1||count(LOOK.gate,Math.hypot(u-x,v-z))===1){emit(f);continue}
  const mx=(x+u)/2,mz=(z+v)/2,a={...f,P:[x,z,mx,mz]},b={...f,P:[mx,mz,u,v],hinge1:true},angle=.10+r*2;
  emit(r<.05?ajar(a,false,angle):a);emit(r<.05?b:ajar(b,true,angle))}
 out.gates=H.filter(h=>h.gate&&h.gate.leaf.some(f=>!f.dead)).map(h=>h.gate);out.n=H.length;out.keep=keep;
 // ---------------------------------------------------------------- the yellow gas pipe on one side of the lane, poles with wires on the other
 const post=(x,z,r)=>{(T.posts??=[]).push({x,z,r,k:'post'})},clear=(x,z,r=0)=>{const c=code(x,z);return soft(c)&&x>1&&z>1&&x<TILE-1&&z<TILE-1&&!keep[(z|0)*TILE+(x|0)]&&!(r&&[[r,0],[-r,0],[0,r],[0,-r]].some(v=>!soft(code(x+v[0],z+v[1]))))};
 const done=new Set();for(const q of out.lanes){if(done.has(q))continue;done.add(q);const{t,l}=q,r=hash(l.P[0]+X,l.P[1]+Z,33),w2=l.w/2;if(l.cls<4||t.L<30)continue;const g=q.o[0]===undefined?1:q.o[1]===undefined?0:r<.5?0:1,sg=g?1:-1;
  if(l.cls===4&&r*7%1<.8){const o=w2+.75,P=[];let up=null;for(let s=3;s<t.L-3;s+=2){const c=t.at(s,o*sg);if(!clear(c[0],c[1])||taken[(c[1]/RES|0)*N+(c[0]/RES|0)]){if(up&&s-up>9){if(P.length>1)out.pipes.push({P:P.splice(0)});P.length=0;up=null}continue}if(up===null||s-up>=7){P.push([c[0],c[1]]);up=s;post(c[0],c[1],.1)}}if(P.length>1)out.pipes.push({P});
   // over the lane, high enough for a lorry
   for(let s=22+r*30;s<t.L-14;s+=70+r*60){for(let k=0;k<8;k++){const A=t.at(s+k,-o),B=t.at(s+k,o);if(!clear(A[0],A[1])||!clear(B[0],B[1]))continue;post(A[0],A[1],.12);post(B[0],B[1],.12);out.pipes.push({over:true,P:[[A[0],A[1]],[B[0],B[1]]]});break}}}
  if(l.cls===4){const o=w2+.6,P=[];const end=()=>{if(P.length>1)out.wires.push(P.slice());P.length=0};for(let s=5+r*9;s<t.L-2;s+=29){let hit=null;for(let k=0;k<9&&!hit;k++){const c=t.at(Math.min(t.L-1,s+k),-o*sg);if(clear(c[0],c[1])&&!T.lamps.some(m=>(m[0]-c[0])**2+(m[1]-c[1])**2<2)&&!T.trees.some(m=>(m[0]-c[0])**2+(m[1]-c[1])**2<1.4))hit=c}if(!hit){end();continue}P.push([hit[0],hit[1]]);out.poles.push([hit[0],hit[1],hit[2],hit[3]]);post(hit[0],hit[1],.16)}end()}}
 // a wire to every house from the nearest pole
 out.drops=[];for(const h of H){let b=null,bd=24;for(const p of out.poles){let hx=0,hz=0,e=1e9;for(let k=0;k<h.r.length;k+=2){const d=Math.hypot(h.r[k]-p[0],h.r[k+1]-p[1]);if(d<e){e=d;hx=h.r[k];hz=h.r[k+1]}}if(e<bd){bd=e;b=[p[0],p[1],hx,hz,h.i]}}if(b)out.drops.push(b)}
 // ---------------------------------------------------------------- bare earth: the verge between asphalt and fences, the way from the gate to the door
 const S=out.soil=new Uint8Array(TILE*TILE),lane=new Uint8Array(TILE*TILE);for(const q of done){const l=q.l;if(l.cls<4)continue;stroke(S,TILE,1,l.P,2*Math.max(q.o[0]||0,q.o[1]||0),210);stroke(lane,TILE,1,l.P,l.w+3.2,1)}for(let c=0;c<S.length;c++)if(keep[c])S[c]=Math.max(S[c],170);out.lane=lane;
 return out}
