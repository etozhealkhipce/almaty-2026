// Streets that are wider in life than on the map: `redraw` in the small file of a zone (README.md here) gives the middle lines of their carriageways anew.
// The same lines go into the graph (cars, routes) and into the tiles (lane marks, zebras, parked cars, trees and lamps by rule), so all of them agree. The asphalt itself is the field `roads` of the data file.
import {ZONES} from './index.js';import {TILE} from '../sim.js';
const NEAR=7,WAYS=ZONES.flatMap(z=>z.redraw||[]).flatMap(({w,lanes,street,L})=>L.map(P=>{const at=[0];for(let i=1;i<P.length;i++)at.push(at[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{w,lanes,street,P,at,S:at.at(-1)}}));
/** the nearest place on the line: s metres along it, d metres off, its direction there */
const spot=(W,x,z)=>{let b=null;for(let i=0;i+1<W.P.length;i++){const[ax,az]=W.P[i],l=W.at[i+1]-W.at[i],ux=(W.P[i+1][0]-ax)/l,uz=(W.P[i+1][1]-az)/l,t=Math.max(0,Math.min(l,(x-ax)*ux+(z-az)*uz)),d=Math.hypot(x-ax-ux*t,z-az-uz*t);if(!b||d<b.d)b={s:W.at[i]+t,d,ux,uz,x:ax+ux*t,z:az+uz*t}}return b};
const near=(x,z)=>WAYS.some(W=>W.P.some(p=>Math.abs(p[0]-x)<TILE&&Math.abs(p[1]-z)<TILE));
/** the new line of a one-way piece of a main street that runs along it, or null */
const wayOf=(e,X,Z)=>{const P=e.P;if(e.cls>3||(e.flags&3)!==1)return null;const ax=P[0]+X,az=P[1]+Z,bx=P.at(-2)+X,bz=P.at(-1)+Z,l=Math.hypot(bx-ax,bz-az)||1;let o=null;for(const W of WAYS){const m=spot(W,(ax+bx)/2,(az+bz)/2);if(m.s>.5&&m.s<W.S-.5&&m.d<(o?o.d:NEAR)&&(m.ux*(bx-ax)+m.uz*(bz-az))/l>.95)o={W,d:m.d}}return o&&o.W};
const cut=(W,s0,s1)=>{const o=[],put=s=>{let i=0;while(i+2<W.P.length&&W.at[i+1]<s)i++;const t=(s-W.at[i])/(W.at[i+1]-W.at[i]);o.push(W.P[i][0]+(W.P[i+1][0]-W.P[i][0])*t,W.P[i][1]+(W.P[i+1][1]-W.P[i][1])*t)};put(s0);W.P.forEach((p,i)=>{if(W.at[i]>s0+.05&&W.at[i]<s1-.05)o.push(p[0],p[1])});put(s1);return o};
/** G: {nodes, edges} as decoded. Streets that meet a moved one follow its new nodes */
export function redrawGraph(G){if(!WAYS.length)return G;const moved=new Map();for(const e of G.edges){if(e.cls>3||(e.flags&3)!==1||!near(e.P[0],e.P[1]))continue;const W=wayOf(e,0,0);if(!W)continue;const a=spot(W,e.P[0],e.P[1]),b=spot(W,e.P.at(-2),e.P.at(-1));if(b.s-a.s<.5)continue;e.P=cut(W,a.s,b.s);e.w=W.w;e.lanes=W.lanes;e.wide=true;moved.set(e.a,[a.x,a.z]);moved.set(e.b,[b.x,b.z])}
 if(moved.size){for(const[n,p]of moved){G.nodes[n*2]=p[0];G.nodes[n*2+1]=p[1]}for(const e of G.edges){const a=moved.get(e.a),b=moved.get(e.b);if(!a&&!b)continue;e.P=Array.from(e.P);if(a)[e.P[0],e.P[1]]=a;if(b)[e.P[e.P.length-2],e.P[e.P.length-1]]=b}}return G}
/** the lines and zebras of a tile with the corner X,Z */
export function redrawTile(T,X,Z){if(!T.lines||!near(X+TILE/2,Z+TILE/2))return;const old=T.lines.length;T.lines=T.lines.filter(l=>!wayOf(l,X,Z));let any=T.lines.length<old;
 for(const W of WAYS){let run=null,s0=0;const end=()=>{if(run&&run.length>3){T.lines.push({cls:2,flags:33,w:W.w,lanes:W.lanes,street:W.street||0,edge:-1,solid:true,off:s0,P:run});any=true}run=null};
  for(let i=0;i+1<W.P.length;i++){const a=[W.P[i][0]-X,W.P[i][1]-Z],b=[W.P[i+1][0]-X,W.P[i+1][1]-Z],dx=b[0]-a[0],dz=b[1]-a[1];let t0=0,t1=1;for(const[p,q]of[[-dx,a[0]],[dx,TILE-a[0]],[-dz,a[1]],[dz,TILE-a[1]]]){if(p===0){if(q<0)t1=-1}else if(p<0)t0=Math.max(t0,q/p);else t1=Math.min(t1,q/p)}
   if(t1-t0<1e-6){end();continue}if(t0>0)end();if(!run){run=[a[0]+dx*t0,a[1]+dz*t0];s0=W.at[i]+(W.at[i+1]-W.at[i])*t0}run.push(a[0]+dx*t1,a[1]+dz*t1);if(t1<1)end()}end()}
 if(any)T.zebras=T.zebras.map(z=>{let o=null;for(const W of WAYS){const m=spot(W,z[0]+X,z[1]+Z);if(m.d<(o?o.d:NEAR)&&m.s>.5&&m.s<W.S-.5&&Math.abs(m.ux*Math.cos(z[2])+m.uz*Math.sin(z[2]))>.95)o={...m,w:W.w}}return o?[o.x-X,o.z-Z,z[2],o.w,...z.slice(4)]:z})}
