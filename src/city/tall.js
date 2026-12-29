// Tall new houses that nobody has described (src/city/series.js, `tall`): what stands on their roofs, and the mark for the facade shader. Worker and node only, no three.
// The machine floor is made of facade quads and one roof quad, so it is there in the middle distance too and costs no draw call; the horizon has a box for it (far.js).
// The mark is a fraction of the number of storeys (aK.y): storeys + variant / 8. Everything that counts storeys rounds it away, only the block of style 11 in src/facade.js reads it.
import {pip} from '../../tools/solids.mjs';import {tall,MACHINE} from './series.js';import {owner} from './soup.js';
const pairs=P=>{const o=[];for(let i=0;i<P.length;i+=2)o.push([P[i],P[i+1]]);return o};
/** the smallest rectangle round an outline: middle, long axis, half length, half width */
const frame=P=>{let m=null;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue;const u=[(b[0]-a[0])/l,(b[1]-a[1])/l];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){const x=p[0]*u[0]+p[1]*u[1],y=p[1]*u[0]-p[0]*u[1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const A=(x1-x0)*(y1-y0);if(m&&A>=m.A)continue;const x=(x0+x1)/2,y=(y0+y1)/2,w=x1-x0>=y1-y0;m={A,c:[x*u[0]-y*u[1],x*u[1]+y*u[0]],u:w?u:[-u[1],u[0]],l:Math.max(x1-x0,y1-y0)/2,w:Math.min(x1-x0,y1-y0)/2}}return m};
/** a place for the machine floor, 1.3 m and more from every edge; null when the outline is too narrow or the map has something on this roof already */
function machine(b,bs){const P=pairs(b.P),H=b.H.map(pairs),f=frame(P);if(!f)return null;const[k,g,h]=MACHINE[b.tall%4],on=bs.filter(o=>o!==b&&!o.gone&&o.x1>b.x0&&o.x0<b.x1&&o.z1>b.z0&&o.z0<b.z1&&(o.h>b.h+.05||o.h>b.h-.05&&o.ix<b.ix)).map(o=>[o,pairs(o.P)]);
 if(on.some(([o])=>(o.m||o.part)&&pip([o.cx,o.cz],P)))return null;
 const v=[-f.u[1],f.u[0]],at=(c,x,y)=>[c[0]+f.u[0]*x+v[0]*y,c[1]+f.u[1]*x+v[1]*y];let sx=0,sz=0;for(const p of P){sx+=p[0]/P.length;sz+=p[1]/P.length}
 for(const s of[1,.75,.55])for(const c of[f.c,[sx,sz],at(f.c,f.l*.4,0),at(f.c,-f.l*.4,0),at(f.c,0,f.w*.4),at(f.c,0,-f.w*.4)]){const l=Math.max(1.6,Math.min(14,f.l*k*s)),w=Math.max(1.6,Math.min(8,f.w*g*s));let ok=true;
  for(let i=0;i<16&&ok;i++){const e=i>>2,q=(i&3)/4*2-1,p=at(c,(e===0?q:e===1?1:e===2?-q:-1)*(l+1.3),(e===0?-1:e===1?q:e===2?1:-q)*(w+1.3));ok=pip(p,P)&&!H.some(h=>pip(p,h))&&!on.some(([,o])=>pip(p,o))}if(ok)return{c,u:f.u,l,w,h}}return null}
/** before the houses are built: which are tall ones, and their machine floors. src/buildings.js leaves out the small huts of a roof that has one and draws the cornice deeper */
export function raise(bs){for(const b of bs){b.tall=b.gone?0:tall(b);b.mf=b.tall&&b.s==='flat'?machine(b,bs):null}}
/** after it: F = walls, roof = Soup. Both jobs of a tile come to the same list, so the entrances find their walls */
export function crown(F,roof,bs){const one=new Map();for(const f of F){const b=bs[f.h];if(!b?.tall)continue;if(!one.has(b))one.set(b,f);if(f.K[0]===11)f.K[1]+=Math.sign(f.K[1])*b.tall/8}
 for(const[b,f]of one){const m=b.mf;if(!m)continue;const{c,u,l,w,h}=m,v=[-u[1],u[0]],y=b.h,z=y+h,at=(i,j)=>[c[0]+u[0]*l*i+v[0]*w*j,c[1]+u[1]*l*i+v[1]*w*j],col=[...f.c].map(q=>q*.85);
  for(const[N,A,Z,L]of[[u,at(1,1),at(1,-1),w*2],[u.map(q=>-q),at(-1,-1),at(-1,1),w*2],[v,at(-1,1),at(1,1),l*2],[v.map(q=>-q),at(1,-1),at(-1,-1),l*2]])F.push({h:b.ix,p:[A[0],y,A[1],Z[0],y,Z[1],Z[0],z,Z[1],A[0],z,A[1]],n:[N[0],0,N[1]],c:col,/* counted from 2 m up: no plinth and no dust of the yard on a roof */F:[0,2,L,h+2,L,2,L,h+2,L,h+2,L,h+2,0,h+2,L,h+2],K:[4,-1,f.K[2],h],D:[-9,-9,-9,-9]});
  const q=(i,j)=>{const p=at(i,j);return[p[0],z,p[1]]};owner.i=b.ix;roof.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),[0,1,0],null,[.17,.165,.155]);owner.i=-1}}
