import earcut from 'earcut';import {TILE} from '../sim.js';import {redrawTile} from './redraw.js';
// Corrections of the ground of the map: `nudge`, `asphalt`, `wide`, `lawn`, `inlay` (README.md here). Shared by the picture (apply.js) and by the ground under the wheels (src/jolt/layers-worker.js), so that nobody rides over a kerb that is not drawn.
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
// Free path ends on zebras: x, z, original strip height (guard against a rebake), hg.y at the joint.
// Both the mesh and the wheel pack add 2 cm of surfacing above the strip.
const landings=[
 [-13481.2,6190.2,14.15,14.106],[-10315.55,1323.1,-37.6,-37.65],[-6964,6197.05,135.8,135.778],
 [4655.4,-9863.1,-130.2,-130.242],[4651.75,-9871.3,-130.25,-130.292],
 [4676.25,-9793.1,-129.65,-129.704]
];
// The approach of a footbridge had lifted the street it crosses by 70 cm, with parapets over the lanes. The street stays a hand above the ground here
// and the climb begins beyond the paved landing. Knots: x, z, height of the map (guard against a rebake), new height.
const approach={X:-7680,Z:-512,knots:[
 [-7563.8,-485.5,-50.1,-50.18],[-7569.85,-486.25,-50,-50.22],[-7575.1,-488.5,-50.15,-50.27],[-7578.35,-492.2,-50.1,-50.27],[-7580.8,-496.6,-49.95,-50.25],[-7583.25,-501,-49.75,-50.3],[-7586.55,-506.9,-50.15,-50.365],[-7586.75,-499.4,-50.1,-50.315],
 [-7575.8,-504.5,-48.75,-50.29],[-7573.45,-501.25,-48.2,-49.77],[-7569.15,-501.45,-47.7,-48.88],[-7563.35,-504.05,-47.2,-47.84],[-7557.55,-506.7,-46.3,-46.81],[-7551.7,-509.3,-45.45,-45.8],
 [-7567.75,-497.85,-48.05,-48.4],[-7572.85,-507.2,-49.3,-50.29],[-7569.85,-509.95,-49.75,-50.10],[-7578.9,-510.4,-49.65,-50.08]],
 fork:[-7575.8,-504.5],
 // Where the climbs meet or bend sharply: x, z and the slope of the one plane that all their decks lie in there, metres up per metre of x and of z.
 // It follows the centre lines: the arms keep their gradients and lean sideways into each other.
 planes:[[-7575.8,-504.5,0,0],[-7573.45,-501.25,.2136,.103],[-7569.15,-501.45,.2036,.0539],[-7567.75,-497.85,.1399,.0787]],
 node:[-7583.25,-501],foot:[-7580.45,-502.3],edge:[-7578.25,-503.3,-50.29]};
function regrade(T,X,Z){const A=approach;if(X!==A.X||Z!==A.Z)return;
 const is=(P,k,p)=>Math.abs(P[k]+X-p[0])<.02&&Math.abs(P[k+1]+Z-p[1])<.02,ends=(s,p)=>is(s.P,0,p)?1:is(s.P,s.P.length-3,p)?-1:0,L=T.strips.map(s=>({...s,P:Array.from(s.P)})),hits=A.knots.map(()=>0);
 for(const {P} of L)for(let k=0;k<P.length;k+=3)A.knots.forEach((n,i)=>{if(is(P,k,n)&&Math.abs(P[k+2]-n[2])<.02){P[k+2]=n[3];hits[i]++}});
 const road=L.filter(s=>s.cls<6&&ends(s,A.node)),walk=L.filter(s=>s.cls===7&&ends(s,A.node)),climb=L.find(s=>s.cls===7&&ends(s,A.foot)&&!ends(s,A.node));
 if(hits.includes(0)||road.length!==2||walk.length!==2||!climb)return;
 // the street itself is the crossing: no footway over it, no stones in the way of the walk
 T.strips=L.filter(s=>!(walk.includes(s)&&ends(s,A.foot)));
 for(const s of walk)if(ends(s,A.node)===1)s.P.splice(0,3);else s.P.length-=3;
 {const k=ends(climb,A.foot)===1?0:climb.P.length-3;climb.P[k]=A.edge[0]-X;climb.P[k+1]=A.edge[1]-Z;climb.P[k+2]=A.edge[2]}
 // The three level arms share the pavement. Split the long arm before it starts rising.
 for(const s of T.strips){const dir=ends(s,A.fork);if(!dir||s.cls!==7||s.kind!==0)continue;
  const P=s.P,k=dir===1?0:P.length-3,b=k+3*dir,long=is(P,b,[-7578.9,-510.4]);
  if(!long&&Math.abs(P[k+2]-P[b+2])>=.05)continue;
  if(long){
   P.splice(Math.max(k,b),0,(P[k]+P[b])/2,(P[k+1]+P[b+1])/2,-50.32);
   if(s.T){s.T=Array.from(s.T);s.T.splice(Math.max(k,b)/3,0,0)}
  }
  s.landing=dir===1?0:P.length/3-2;
 }
 for(const s of T.strips)if(s.cls>6&&s.kind===0&&s.landing===undefined)meet(s,X,Z,A.planes);
 for(const s of road){const P=s.P,n=P.length,first=ends(s,A.node)===1,a=first?0:n-3,b=first?3:n-6,l=Math.hypot(P[b]-P[a],P[b+1]-P[a+1]),m=[0,1,2].map(i=>P[a+i]+(P[b+i]-P[a+i])*2/l),q=P.slice(a,a+3);
  T.strips.push({...s,open:true,T:[0,0],off:first?s.off:s.off+s.P.reduce((d,v,k)=>k%3||!k?d:d+Math.hypot(v-P[k-3],P[k+1]-P[k-2]),0)-2,P:first?[...q,...m]:[...m,...q]});
  if(first)s.off+=2;for(let i=0;i<3;i++)P[a+i]=m[i]}}
/** the decks of raised walks share a plane for REACH metres round their node, then the lean fades out by the next knot; short pieces, so that the drawn triangles stay close to the floor of query.js */
const REACH=1.5;
function meet(s,X,Z,planes){const P=s.P,n=P.length/3,on=i=>planes.find(p=>Math.hypot(P[i*3]+X-p[0],P[i*3+1]+Z-p[1])<.02),out=[],lean=[];let hit=false;
 for(let i=0;i+1<n;i++){const a=P.slice(i*3,i*3+3),b=P.slice(i*3+3,i*3+6),L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,o=lean.length,p=on(i),q=on(i+1),K=[];hit||=!!(p||q);
  const knot=(d,g,y,at)=>K.push([d,y+(g?(g[2]*u+g[3]*v)*(d-at):0),g?g[3]*u-g[2]*v:0,g]);
  knot(0,p,a[2],0);if(p)knot(REACH,p,a[2],0);if(q)knot(L-REACH,q,b[2],L);knot(L,q,b[2],L);
  for(let k=0;k+1<K.length;k++){const[d,y,c,g]=K[k],[e,z,f,h]=K[k+1],m=c===f||g&&g===h?1:Math.ceil((e-d)/.8);for(let j=0;j<m;j++){const w=j/m,r=d+(e-d)*w;out.push(a[0]+u*r,a[1]+v*r,y+(z-y)*w);lean.push(c+(f-c)*w)}}
  // in a bend the drawn edge is mitred: its lean is that of the plane across the mean direction
  if(p&&i){const m=[a[0]-P[i*3-3],a[1]-P[i*3-2]],l=Math.hypot(...m),x=u+m[0]/l,z=v+m[1]/l;lean[o]=(p[3]*x-p[2]*z)/Math.hypot(x,z)}
  if(i+2===n){out.push(...b);lean.push(K.at(-1)[2])}}
 if(hit){s.P=out;s.T=lean}}
// Two streets (10.5 m and 7.5 m) run into one at the footbridge approach. The map drew its asphalt round the wide one and left
// pavement under its eastern half, so a kerb ran over the carriageway. The wide street is asphalt over its whole width here and
// the kerbs that now lie between two pieces of asphalt are gone. Centre line in city metres; the first points of it lie on asphalt already.
const joinRoad={w:10.5,tiles:[[-7680,-512]],node:[-7583.25,-501],
 P:[[-7578.35,-492.2],[-7580.8,-496.6],[-7583.25,-501],[-7586.55,-506.9],[-7589.35,-512],[-7590.8,-514.6],[-7592.3,-517.2]]};
function merge(T,X,Z){const J=joinRoad;
 // guard against a rebake: a street of this width must still run through the points
 const here=(s,q)=>{for(let k=0;k<s.P.length;k+=3)if(Math.abs(s.P[k]+X-q[0])<.5&&Math.abs(s.P[k+1]+Z-q[1])<.5)return true;return false};
 if(!J.tiles.some(t=>t[0]===X&&t[1]===Z)||!T.strips.some(s=>s.cls<6&&s.w===J.w&&J.P.slice(2,5).some(q=>here(s,q))))return;
 const ring=outline(J.P,J.w/2);
 inlay(T,X,Z,[[1,ring]]);joined(T,around([ring],X,Z))}
/** the squares a metre round the rings, in the metres of the tile */
const around=(R,X,Z)=>R.map(r=>{const x=r.map(p=>p[0]-X),z=r.map(p=>p[1]-Z);return[Math.min(...x)-1,Math.max(...x)+1,Math.min(...z)-1,Math.max(...z)+1]});
/** the edges of the asphalt round the rings get a point wherever another piece of asphalt begins or ends along them: a kerb goes or stays for a whole edge, and a ring may begin in the middle of a long one */
function split(T,B){const K=new Set(),I=new Set(),C=new Map(),cell=v=>Math.max(0,Math.min(31,v>>4));let k=0,m=0;
 // the points of the asphalt near a ring, by squares of 16 m
 for(const l of T.surfaces)if(l.code===1)for(const p of l.polys)for(const r of p)for(let i=0;i<r.length;i+=2){const x=r[i],z=r[i+1];if(!B.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]))continue;const q=cell(x)*32+cell(z);(C.get(q)||C.set(q,[]).get(q)).push(x,z)}
 const cuts=(ax,az,bx,bz)=>{const ex=bx-ax,ez=bz-az,l=Math.hypot(ex,ez),S=[0],x0=Math.min(ax,bx),x1=Math.max(ax,bx),z0=Math.min(az,bz),z1=Math.max(az,bz);if(l<.1||!B.some(b=>x1>b[0]&&x0<b[1]&&z1>b[2]&&z0<b[3]))return S;
  for(let i=cell(x0-.01);i<=cell(x1+.01);i++)for(let j=cell(z0-.01);j<=cell(z1+.01);j++){const V=C.get(i*32+j);if(V)for(let v=0;v<V.length;v+=2){const x=V[v]-ax,z=V[v+1]-az,u=(x*ex+z*ez)/l;if(u>.03&&u<l-.03&&Math.abs(x*ez-z*ex)<.004*l)S.push(u/l)}}
  return S.sort((u,v)=>u-v).filter((t,i,L)=>!i||(t-L[i-1])*l>.03)};
 T.surfaces=T.surfaces.map(l=>l.code!==1?l:{...l,polys:l.polys.map(p=>keep(p,p.map(r=>{const o=[];for(let i=0,n=r.length;i<n;i+=2,k++){const ax=r[i],az=r[i+1],bx=r[(i+2)%n],bz=r[(i+3)%n],no=T.noKerb.has(k),both=T.inner?.has(k);for(const t of cuts(ax,az,bx,bz)){o.push(ax+(bx-ax)*t,az+(bz-az)*t);if(no)K.add(m);if(both)I.add(m);m++}}return o})))});T.noKerb=K;T.inner=I}
/** new asphalt lies in the rings (B: the squares round them): the kerbs that are now between two pieces of asphalt go. Only edges inside a ring can have changed */
function joined(T,B){
 const road=T.surfaces.filter(l=>l.code===1).flatMap(l=>l.polys),P=road.map(p=>{const f=p[0],b=[1e9,-1e9,1e9,-1e9];for(let i=0;i<f.length;i+=2){b[0]=Math.min(b[0],f[i]);b[1]=Math.max(b[1],f[i]);b[2]=Math.min(b[2],f[i+1]);b[3]=Math.max(b[3],f[i+1])}return[b,null,p]}),on=(u,v)=>P.some(q=>{const b=q[0];return u>=b[0]&&u<=b[1]&&v>=b[2]&&v<=b[3]&&(q[1]??=q[2].map(pairs)).reduce((s,f)=>s!==pip(u,v,f),false)}),K=new Set(T.noKerb),inner=T.inner=new Set(T.inner);let k=0;/* inner: both sides are asphalt, seams.js lays no stone there */
 for(const p of road)for(const r of p)for(let i=0,n=r.length;i<n;i+=2,k++){
  const ax=r[i],az=r[i+1],bx=r[(i+2)%n],bz=r[(i+3)%n],l=Math.hypot(bx-ax,bz-az)||1,ox=-(bz-az)/l*.12,oz=(bx-ax)/l*.12,u=(ax+bx)/2,v=(az+bz)/2;
  if(!B.some(b=>u>=b[0]&&v>=b[2]&&u<=b[1]&&v<=b[3]))continue;
  // the border of the tile is no edge: the asphalt goes on in the next one
  if(on(u+ox,v+oz)&&on(u-ox,v-oz)||[ax+bx,az+bz].some(q=>q<.02||q>TILE*2-.02)){K.add(k);inner.add(k)}}
 T.noKerb=K}
/** D: the data of the zones that reach into the tile with the corner X,Z. All rings and points in city metres */
export function level(T,X,Z,D){if(T.strips?.length)for(const d of D)d.ways?.(T,X,Z);for(const d of D)for(const[a,b,c,e,own]of d.noPaint||[])T.lines=T.lines.map(l=>{const n=l.P.length,x=(l.P[0]+l.P[n-2])/2+X,z=(l.P[1]+l.P[n-1])/2+Z;return l.cls<4&&x>a&&x<c&&z>b&&z<e?own?{...l,own}:{...l,cls:4,w:Math.min(l.w,7.2)}:l});redrawTile(T,X,Z);const all=k=>D.flatMap(d=>d[k]||[]),N=all('nudge').filter(n=>n[0]>X-9&&n[1]>Z-9&&n[0]<X+521&&n[1]<Z+521);
 if(T.strips?.length) for(const [x,z,y,ground] of landings){
  const a=x-X,b=z-Z;if(a<0||a>TILE||b<0||b>TILE)continue;
  for(const {kind,cls,P} of T.strips)if(kind===0&&cls===7)for(const k of [0,P.length-3]){
   if(Math.abs(P[k]-a)<.01&&Math.abs(P[k+1]-b)<.01&&Math.abs(P[k+2]-y)<.01)P[k+2]=ground-.02;
  }
 }
 if(T.strips?.length){regrade(T,X,Z);merge(T,X,Z)}
 if(N.length)T.surfaces=T.surfaces.map(l=>({...l,polys:l.polys.map(p=>p.map(r=>{let o=r;for(let i=0;i<r.length;i+=2)for(const[x,z,dx,dz,d]of N)if(Math.hypot(r[i]+X-x,r[i+1]+Z-z)<d){if(o===r)o=Array.from(r);o[i]+=dx;o[i+1]+=dz;break}return o}))}));
 turn(T,X,Z,all('lawn'),0);turn(T,X,Z,all('asphalt'),1);const W=all('wide').filter(r=>clip(r.map(p=>[p[0]-X,p[1]-Z])).length>2);if(W.length){inlay(T,X,Z,W.map(r=>[1,r,null,true]));const B=around(W,X,Z);split(T,B);joined(T,B)}pave(T,X,Z,all('pave'));inlay(T,X,Z,all('inlay'));for(const c of all('cuts'))cutting(T,X,Z,c)}
/** a ring cut to the square of the tile (Sutherland and Hodgman) */
export function clip(P){for(const[k,v,s]of[[0,0,1],[0,TILE,-1],[1,0,1],[1,TILE,-1]]){const o=[],d=p=>(p[k]-v)*s;P.forEach((b,i)=>{const a=P.at(i-1),p=d(a),q=d(b);if(p*q<0){const t=p/(p-q);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}if(q>=0)o.push(b)});P=o;if(!P.length)break}return P}
/** convex pieces of the convex polygon P outside of the triangle t; null when they do not touch */
function outside(P,t){const o=[];let R=P;for(let i=0;i<3;i++){const[ax,az]=t[i],[bx,bz]=t[(i+1)%3],d=p=>(bx-ax)*(p[1]-az)-(bz-az)*(p[0]-ax),A=[],B=[];R.forEach((q,k)=>{const p=R.at(k-1),u=d(p),v=d(q);if(u>1e-7&&v<-1e-7||u<-1e-7&&v>1e-7){const w=u/(u-v),m=[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w];A.push(m);B.push(m)}if(v>=-1e-7)A.push(q);if(v<=1e-7)B.push(q)});if(big(B))o.push(B);if(!big(A))return null;R=A}return o}
const big=P=>{let a=0;for(let i=1;i+1<P.length;i++)a+=(P[i][0]-P[0][0])*(P[i+1][1]-P[0][1])-(P[i+1][0]-P[0][0])*(P[i][1]-P[0][1]);return Math.abs(a)>1e-4};
const tris=p=>{const v=[],h=[];p.forEach((r,i)=>{if(i)h.push(v.length/2);for(const q of r)v.push(q)});const t=earcut(v,h),o=[];for(let i=0;i<t.length;i+=3){const q=[t[i],t[i+1],t[i+2]].map(k=>[v[k*2],v[k*2+1]]);if(!big(q))continue;if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0)q.reverse();o.push(q)}return o};
const keep=(p,q)=>{if(p.tint)q.tint=p.tint;if(p.thin)q.thin=true;return q},pairs=f=>{const o=[];for(let i=0;i<f.length;i+=2)o.push([f[i],f[i+1]]);return o},area=r=>{let a=0;r.forEach((q,i)=>{const p=r.at(i-1);a+=p[0]*q[1]-q[0]*p[1]});return a},area2=f=>{let a=0;for(let i=0,j=f.length-2;i<f.length;j=i,i+=2)a+=f[j]*f[i+1]-f[i]*f[j+1];return a};
/** the ring lies wholly in the polygon and touches none of its edges: then it becomes a plain hole, and the paving stays in one piece */
function within(r,p){if(!p.reduce((c,f)=>c!==pip(r[0][0],r[0][1],pairs(f)),false))return false;const x0=Math.min(...r.map(q=>q[0])),x1=Math.max(...r.map(q=>q[0])),z0=Math.min(...r.map(q=>q[1])),z1=Math.max(...r.map(q=>q[1])),s=(a,b,c,d,e,f)=>(c-a)*(f-b)-(d-b)*(e-a);
 for(const f of p)for(let i=0,j=f.length-2;i<f.length;j=i,i+=2){const ax=f[j],az=f[j+1],bx=f[i],bz=f[i+1];if(Math.max(ax,bx)<x0||Math.min(ax,bx)>x1||Math.max(az,bz)<z0||Math.min(az,bz)>z1)continue;if(ax>=x0&&ax<=x1&&az>=z0&&az<=z1&&pip(ax,az,r))return false;
  for(let k=0;k<r.length;k++){const[cx,cz]=r.at(k-1),[dx,dz]=r[k];if(s(ax,az,bx,bz,cx,cz)*s(ax,az,bx,bz,dx,dz)<=1e-9&&s(cx,cz,dx,dz,ax,az)*s(cx,cz,dx,dz,bx,bz)<=1e-9)return false}}return true}
/** the outline of a street: P = [[x,z,…],…], h = half its width */
export const outline=(P,h)=>{const L=[],M=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*h,z=(b[0]-a[0])/l*h;L.push([p[0]+x,p[1]+z]);M.push([p[0]-x,p[1]-z])});return[...L,...M.reverse()]};
/** a street that dips under another one (`cuts`, README.md): the ground is taken away over it, strips of the kinds 2 and 3 (src/city/FORMAT.md) lie in it, so wheels, walkers, traffic and the picture know it already.
 *  The bridge and the ramps the map has instead (`drop`) become plain ground: asphalt, or paving under a footway */
function cutting(T,X,Z,c){const x=c.P.map(p=>p[0]),z=c.P.map(p=>p[1]);if(Math.max(...x)+c.w<X||Math.min(...x)-c.w>X+TILE||Math.max(...z)+c.w<Z||Math.min(...z)-c.w>Z+TILE)return;
 const foot=outline(c.P,c.w/2),B=tris([foot.map(p=>[p[0]-X,p[1]-Z]).flat()]),box=q=>{let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const[u,v]of q){a=Math.min(a,u);b=Math.max(b,u);d=Math.min(d,v);e=Math.max(e,v)}return[a,b,d,e]},F=box(B.flat()),far=(q,m)=>q[0]>=m[1]||q[1]<=m[0]||q[2]>=m[3]||q[3]<=m[2];
 // what the edges of the asphalt had before: a kerb or none
 const had=new Map();{let k=0;for(const l of T.surfaces)if(l.code===1)for(const p of l.polys)had.set(p,p.map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(!T.noKerb.has(k++));return o}))}
 const fresh=new Set();T.surfaces=T.surfaces.map(l=>({...l,polys:l.polys.flatMap(p=>{if(far(box(pairs(p[0])),F))return[p];let hit=false;const out=[];for(const t of tris(p)){if(far(box(t),F)){out.push(t);continue}let G=[t];for(const q of B)G=G.flatMap(g=>{const o=outside(g,q);if(!o)return[g];hit=true;return o});out.push(...G)}return hit?out.map(g=>{const n=keep(p,[g.flat()]);if(l.code===1)fresh.add(n);return n}):[p]})}));
 const gone=T.strips.filter(s=>c.drop.includes(s.edge)),of=s=>{const P=[];for(let i=0;i<s.P.length;i+=3)P.push([s.P[i]+X,s.P[i+1]+Z]);/* a little longer at both ends: where the way bends no wedge stays open */const go=(a,b)=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;a[0]+=(a[0]-b[0])/l*.8;a[1]+=(a[1]-b[1])/l*.8};go(P[0],P[1]);go(P.at(-1),P.at(-2));return outline(P,s.w/2)};
 // the map leads its ditches on under the ramps: there they are covered now
 for(const s of gone){const R=tris([of(s).map(p=>[p[0]-X,p[1]-Z]).flat()]),m=box(R.flat());T.surfaces=T.surfaces.map(l=>l.code!==3?l:{...l,polys:l.polys.flatMap(p=>{if(far(box(pairs(p[0])),m))return[p];let hit=false;const out=[];for(const t of tris(p)){let G=[t];for(const q of R)G=G.flatMap(g=>{const o=outside(g,q);if(!o)return[g];hit=true;return o});out.push(...G)}return hit?out.map(g=>[g.flat()]):[p]})})}
 T.strips=T.strips.filter(s=>!gone.includes(s));inlay(T,X,Z,[[2,c.deck],...gone.filter(s=>s.cls<6).map(s=>[1,of(s)]),...gone.filter(s=>s.cls>5).map(s=>[2,of(s)])]);
 // what stood beside or under the ramps does not stand on the asphalt now
 {const L=gone.filter(s=>s.cls<6).map(of),free=t=>!L.some(r=>pip(t[0]+X,t[1]+Z,r));if(T.trees)T.trees=T.trees.filter(free);if(T.lamps)T.lamps=T.lamps.filter(free)}
 // kerbs: none between two pieces of asphalt and none along the cutting
 const road=T.surfaces.filter(l=>l.code===1).flatMap(l=>l.polys),bb=road.map(p=>box(pairs(p[0])));for(const p of road)if(!had.has(p))fresh.add(p);
 const on=(u,v,L)=>road.some((p,i)=>(!L||fresh.has(p))&&u>=bb[i][0]&&u<=bb[i][1]&&v>=bb[i][2]&&v<=bb[i][3]&&p.reduce((s,f)=>s!==pip(u,v,pairs(f)),false)),pit=(u,v)=>pip(u+X,v+Z,foot);
 const K=new Set();let k=0;for(const p of road)p.forEach((r,ri)=>{const n=r.length,old=had.get(p);for(let i=0;i<n;i+=2,k++){if(old&&!old[ri][i/2]){K.add(k);continue}const ax=r[i],az=r[i+1],bx=r[(i+2)%n],bz=r[(i+3)%n],l=Math.hypot(bx-ax,bz-az)||1,ox=-(bz-az)/l*.12,oz=(bx-ax)/l*.12;let open=false;
   for(const t of[.1,.3,.5,.7,.9]){const u=ax+(bx-ax)*t,v=az+(bz-az)*t;if(old?on(u+ox,v+oz,1)||on(u-ox,v-oz,1):on(u+ox,v+oz)&&on(u-ox,v-oz)||pit(u+ox,v+oz)||pit(u-ox,v-oz))open=true}if(open)K.add(k)}});T.noKerb=K;T.inner=null;
 // nobody rides or walks over the edge from above: the raster has nothing there (9)
 T.over=[...(T.over||[]),...c.pits.map(r=>({code:9,ring:r.flatMap(p=>[p[0]-X,p[1]-Z])}))];
 const[i,j]=c.over,lay=(a,b,kind)=>({kind,cls:2,flags:33,w:c.w,lanes:6,street:c.street||0,edge:-1,off:0,open:true,P:c.P.slice(a,b+1).flatMap(p=>[p[0]-X,p[1]-Z,p[2]]),T:c.P.slice(a,b+1).map(p=>p[3]||0)});T.strips.push(lay(0,i,2),lay(i,j,3),lay(j,c.P.length-1,2))}
/** new beds, ponds and tracks in the paving: [code, ring, colour of soft ground?, over ditches and water too?]. Paving, lawns and earlier rings are cut away under the ring, roads, ditches and water cut the ring itself, so nothing lies on anything; code null leaves an open pit. whole: this code is not cut either, it cuts the ring */
export function inlay(T,X,Z,L,whole=null){if(!L.length)return;const memo=new Map(),cutup=p=>{let t=memo.get(p);if(!t)memo.set(p,t=tris(p));return t},box=new Map(),bounds=p=>{let v=box.get(p);if(!v){v=[1e9,-1e9,1e9,-1e9];const f=p[0];for(let i=0;i<f.length;i+=2){v[0]=Math.min(v[0],f[i]);v[1]=Math.max(v[1],f[i]);v[2]=Math.min(v[2],f[i+1]);v[3]=Math.max(v[3],f[i+1])}box.set(p,v)}return v};
 for(const[code,ring,tint,over]of L){const r=clip(ring.map(p=>[p[0]-X,p[1]-Z]));if(r.length<3||!big(r)&&r.length<4)continue;const x0=Math.min(...r.map(p=>p[0])),x1=Math.max(...r.map(p=>p[0])),z0=Math.min(...r.map(p=>p[1])),z1=Math.max(...r.map(p=>p[1])),B=tris([r.flat()]);
  const far=p=>{const[a,b,c,d]=bounds(p);return a>=x1||b<=x0||c>=z1||d<=z0},off=t=>Math.min(t[0][0],t[1][0],t[2][0])>=x1||Math.max(t[0][0],t[1][0],t[2][0])<=x0||Math.min(t[0][1],t[1][1],t[2][1])>=z1||Math.max(t[0][1],t[1][1],t[2][1])<=z0,stay=l=>l.code===1||!over&&(l.code===3||l.code===5)||l.code===whole;
  T.surfaces=T.surfaces.map(l=>stay(l)?l:{...l,polys:l.polys.flatMap(p=>{if(far(p))return[p];if(within(r,p))return[keep(p,[...p,area(r)*area2(p[0])>0?r.slice().reverse().flat():r.flat()])];
   let hit=false;const out=[];for(const t of cutup(p)){if(off(t)){out.push(t);continue}let F=[t];for(const q of B)F=F.flatMap(f=>{const o=outside(f,q);if(!o)return[f];hit=true;return o});out.push(...F)}return hit?out.map(f=>keep(p,[f.flat()])):[p]})});
  if(code===null)continue;let own=B,cut=false;for(const l of T.surfaces)if(stay(l))for(const p of l.polys)if(!far(p))for(const t of cutup(p))if(!off(t))own=own.flatMap(f=>{const o=outside(f,t);if(!o)return[f];cut=true;return o});
  const N=cut?own.map(f=>[f.flat()]):[[r.flat()]];if(tint)for(const p of N)p.tint=tint;T.surfaces.push({code,polys:N})}
 // one layer for each kind of ground, as in the map
 const M=new Map();for(const l of T.surfaces)M.has(l.code)?M.get(l.code).polys.push(...l.polys):M.set(l.code,{...l,polys:l.polys.slice()});T.surfaces=[...M.values()]}
/** the end of a street that is paved as a walk: paving over the asphalt, no kerb stones inside the ring */
function pave(T,X,Z,rings){for(const ring of rings){const r=clip(ring.map(p=>[p[0]-X,p[1]-Z]));if(r.length<3)continue;const K=new Set(T.noKerb);let k=0;for(const l of T.surfaces)if(l.code===1)for(const p of l.polys)for(const q of p)for(let i=0,n=q.length;i<n;i+=2,k++)if(pip((q[i]+q[(i+2)%n])/2,(q[i+1]+q[(i+3)%n])/2,r))K.add(k);T.noKerb=K;T.surfaces=[...T.surfaces,{code:2,polys:[[r.flat()]]}]}}
/** every piece of the tile that is no road and lies wholly inside one of the rings gets the code: 1 road, level with the rest and without a kerb round it, 0 lawn */
function turn(T,X,Z,rings,code){
 if(!rings.length)return;const inn=(x,z)=>rings.some(r=>pip(x+X,z+Z,r)),got=[],S=T.surfaces.map(l=>l.code===1||l.code===code?l:{...l,polys:l.polys.filter(([r])=>{for(let i=0;i<r.length;i+=2)if(!inn(r[i],r[i+1]))return true;got.push([r]);return false})});
 if(!got.length)return;T.surfaces=[...S,{code,polys:got}];if(code!==1)return;
 // the edges of the asphalt are numbered through all its polygons, as src/city/ground.js counts them
 const K=new Set(T.noKerb);let k=0;for(const l of S)if(l.code===1)for(const p of l.polys)for(const r of p)for(let i=0,n=r.length;i<n;i+=2,k++)if(inn((r[i]+r[(i+2)%n])/2,(r[i+1]+r[(i+3)%n])/2))K.add(k);for(const[r]of got)for(let i=0;i<r.length;i+=2)K.add(k++);T.noKerb=K}
