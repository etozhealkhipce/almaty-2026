import earcut from 'earcut';import {TILE} from '../sim.js';
// Corrections of the ground of the map: `nudge`, `asphalt`, `lawn`, `inlay` (README.md here). Shared by the picture (apply.js) and by the ground under the wheels (src/jolt/layers-worker.js), so that nobody rides over a kerb that is not drawn.
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
/** D: the data of the zones that reach into the tile with the corner X,Z. All rings and points in city metres */
export function level(T,X,Z,D){const all=k=>D.flatMap(d=>d[k]||[]),N=all('nudge').filter(n=>n[0]>X-9&&n[1]>Z-9&&n[0]<X+521&&n[1]<Z+521);
 if(N.length)T.surfaces=T.surfaces.map(l=>({...l,polys:l.polys.map(p=>p.map(r=>{let o=r;for(let i=0;i<r.length;i+=2)for(const[x,z,dx,dz,d]of N)if(Math.hypot(r[i]+X-x,r[i+1]+Z-z)<d){if(o===r)o=Array.from(r);o[i]+=dx;o[i+1]+=dz;break}return o}))}));
 turn(T,X,Z,all('lawn'),0);turn(T,X,Z,all('asphalt'),1);inlay(T,X,Z,all('inlay'))}
/** a ring cut to the square of the tile (Sutherland and Hodgman) */
export function clip(P){for(const[k,v,s]of[[0,0,1],[0,TILE,-1],[1,0,1],[1,TILE,-1]]){const o=[],d=p=>(p[k]-v)*s;P.forEach((b,i)=>{const a=P.at(i-1),p=d(a),q=d(b);if(p*q<0){const t=p/(p-q);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}if(q>=0)o.push(b)});P=o;if(!P.length)break}return P}
/** convex pieces of the convex polygon P outside of the triangle t; null when they do not touch */
function outside(P,t){const o=[];let R=P;for(let i=0;i<3;i++){const[ax,az]=t[i],[bx,bz]=t[(i+1)%3],d=p=>(bx-ax)*(p[1]-az)-(bz-az)*(p[0]-ax),A=[],B=[];R.forEach((q,k)=>{const p=R.at(k-1),u=d(p),v=d(q);if(u>1e-7&&v<-1e-7||u<-1e-7&&v>1e-7){const w=u/(u-v),m=[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w];A.push(m);B.push(m)}if(v>=-1e-7)A.push(q);if(v<=1e-7)B.push(q)});if(big(B))o.push(B);if(!big(A))return null;R=A}return o}
const big=P=>{let a=0;for(let i=1;i+1<P.length;i++)a+=(P[i][0]-P[0][0])*(P[i+1][1]-P[0][1])-(P[i+1][0]-P[0][0])*(P[i][1]-P[0][1]);return Math.abs(a)>1e-4};
const tris=p=>{const v=[],h=[];p.forEach((r,i)=>{if(i)h.push(v.length/2);for(const q of r)v.push(q)});const t=earcut(v,h),o=[];for(let i=0;i<t.length;i+=3){const q=[t[i],t[i+1],t[i+2]].map(k=>[v[k*2],v[k*2+1]]);if(!big(q))continue;if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0)q.reverse();o.push(q)}return o};
/** new beds, ponds and tracks in the paving: [code, ring]. Paving and lawns of the map are cut away under the ring, so nothing lies on anything; code null leaves an open pit. Roads, ditches and water stay */
function inlay(T,X,Z,L){const add=new Map();for(const[code,ring]of L){const r=clip(ring.map(p=>[p[0]-X,p[1]-Z]));if(r.length<3||!big(r)&&r.length<4)continue;const x0=Math.min(...r.map(p=>p[0])),x1=Math.max(...r.map(p=>p[0])),z0=Math.min(...r.map(p=>p[1])),z1=Math.max(...r.map(p=>p[1])),B=tris([r.flat()]);
  T.surfaces=T.surfaces.map(l=>l.code===1||l.code===3||l.code===5?l:{...l,polys:l.polys.flatMap(p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<p[0].length;i+=2){a=Math.min(a,p[0][i]);b=Math.max(b,p[0][i]);c=Math.min(c,p[0][i+1]);d=Math.max(d,p[0][i+1])}if(a>=x1||b<=x0||c>=z1||d<=z0)return[p];
   let hit=false;const out=[];for(const t of tris(p)){let F=[t];for(const q of B)F=F.flatMap(f=>{const o=outside(f,q);if(!o)return[f];hit=true;return o});out.push(...F)}return hit?out.map(f=>[f.flat()]):[p]})});
  if(code!==null)add.set(code,[...(add.get(code)||[]),[r.flat()]])}
 if(add.size)T.surfaces=[...T.surfaces,...[...add].map(([code,polys])=>({code,polys}))]}
/** every piece of the tile that is no road and lies wholly inside one of the rings gets the code: 1 road, level with the rest and without a kerb round it, 0 lawn */
function turn(T,X,Z,rings,code){
 if(!rings.length)return;const inn=(x,z)=>rings.some(r=>pip(x+X,z+Z,r)),got=[],S=T.surfaces.map(l=>l.code===1||l.code===code?l:{...l,polys:l.polys.filter(([r])=>{for(let i=0;i<r.length;i+=2)if(!inn(r[i],r[i+1]))return true;got.push([r]);return false})});
 if(!got.length)return;T.surfaces=[...S,{code,polys:got}];if(code!==1)return;
 // the edges of the asphalt are numbered through all its polygons, as src/city/ground.js counts them
 const K=new Set(T.noKerb);let k=0;for(const l of S)if(l.code===1)for(const p of l.polys)for(const r of p)for(let i=0,n=r.length;i<n;i+=2,k++)if(inn((r[i]+r[(i+2)%n])/2,(r[i+1]+r[(i+3)%n])/2))K.add(k);for(const[r]of got)for(let i=0;i<r.length;i+=2)K.add(k++);T.noKerb=K}
