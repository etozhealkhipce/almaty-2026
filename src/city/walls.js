// What stands out of an ordinary wall near the ground, as real geometry: plinths and the sills of the lowest windows. Worker and node only, no three.
// Plinths are quads of the facade sheet: the same shader paints them, no draw call more, and both jobs of a tile (jobs.js) come to the same list because only the
// data of the tile decide. Sills go into the trim after the solids are stamped (stampSoups): nothing here can catch a wheel or stand in a door.
import {bays,hash} from './series.js';
/** keys added to the style of a wall (aK.x): 1024 = this quad is a plinth, 2048 = the plinth of this wall lies back, the shader draws its shadow */
export const PROUD=1024,BACK=2048;
const HP=.62,OUT=.06,SHARE=[.45,.7,.25,0,0,0,0,0,.6,0,.5];// by style; private houses have none: there are thousands of them in the far tiles, which show the same sheet
/** a house whose looks come from the rules, not from a zone (the same test as `rule` in facade.js) */
const ruled=sd=>Math.abs((((sd*100+.5)%1)+1)%1-.5)>.06;
const wall=f=>{const ax=f.p[0],az=f.p[2],L=Math.hypot(f.p[3]-ax,f.p[5]-az);return{ax,az,L,tx:(f.p[3]-ax)/L,tz:(f.p[5]-az)/L,nx:f.n[0],nz:f.n[2]}};
/** along the wall: places of the points D [x,z] that lie on it */
const along=(w,D,off)=>{const o=[];for(const[x,z]of D){const u=(x-w.ax)*w.tx+(z-w.az)*w.tz,d=Math.abs((x-w.ax)*w.nx+(z-w.az)*w.nz);if(d<off&&u>-.8&&u<w.L+.8)o.push(u)}return o};
/** F = walls of buildHouses, gets the plinths added; doors, fronts = of the tile */
export function plinths(F,bs,doors,fronts){const at=(L)=>{const m=new Map();for(const d of L){let l=m.get(d.house);l||m.set(d.house,l=[]);l.push([d.x,d.z])}return m},D=at(doors),S=at(fronts),n=F.length;
 for(let i=0;i<n;i++){const f=F[i],b=bs[f.h],k=f.K[0]%32;if(!b||b.gar||b.m||f.F[1]!==0||Math.min(f.p[1],f.p[7])>.01||f.F[3]<2.4||!ruled(f.K[2])||!SHARE[k])continue;
  const w=wall(f);if(w.L<2)continue;if(hash(b.cx,b.cz,31)>=SHARE[k]){f.K=[f.K[0]+BACK,f.K[1],f.K[2],f.K[3]];continue}
  if(w.L<7||b.a<260)continue;
  // free pieces between the doors (as wide as the widest frame) and the shop windows
  const[,bw]=bays(k,w.L),cut=[];for(const u of along(w,D.get(f.h)||[],1.5)){const q=Math.max(0,Math.floor((u-.45)/bw)),x=.45+(q+.5)*bw;cut.push([Math.min(u,x)-.85,Math.max(u,x)+.85])}
  for(const u of along(w,S.get(f.h)||[],3))cut.push([u-bw-3.2,u+bw+3.2]);cut.sort((a,c)=>a[0]-c[0]);
  let a=-OUT;const run=[];for(const[c,d]of cut){if(c-a>.5)run.push([a,c]);a=Math.max(a,d)}if(w.L+OUT-a>.5)run.push([a,w.L+OUT]);
  const P=(u,y,o)=>[w.ax+w.tx*u+w.nx*o,y,w.az+w.tz*u+w.nz*o],K=[f.K[0]+PROUD,f.K[1],f.K[2],f.K[3]],put=(p,u,N)=>F.push({h:f.h,p:p.flat(),n:N,c:[...f.c],F:u.flatMap(([x,y])=>[x,y,f.F[2],f.F[3]]),K,D:[...f.D]}),up=[w.nx*.5,.866,w.nz*.5];
  for(const[c,d]of run){put([P(c,0,OUT),P(d,0,OUT),P(d,HP,OUT),P(c,HP,OUT)],[[c,0],[d,0],[d,HP],[c,HP]],[w.nx,0,w.nz]);put([P(c,HP,OUT),P(d,HP,OUT),P(d,HP+.015,0),P(c,HP+.015,0)],[[c,HP-.05],[d,HP-.05],[d,HP],[c,HP]],up);
   // the end at a door
   for(const[u,g]of[[c,-1],[d,1]])if(u>.1&&u<w.L-.1)put(g<0?[P(u,0,0),P(u,0,OUT),P(u,HP,OUT),P(u,HP,0)]:[P(u,0,OUT),P(u,0,0),P(u,HP,0),P(u,HP,OUT)],[[u,0],[u+OUT,0],[u+OUT,HP],[u,HP]],[w.tx*g,0,w.tz*g])}}
 return F}
/** the same width and height of a window as in facade.js: [width, height of the sill over the floor] for the styles that have a plain sill */
const pane=(k,i,sd)=>{const alt=(i+Math.floor(sd*7))%3;return k===0?[alt<.5?1.95:1.35,.85]:k===1?[1.3,.62]:k===2?[alt<1.5?1.9:1.3,.85]:k===8?[1.35,.85]:k===10?[alt<1.5?2.05:1.45,.85]:k===13?[1.2,.62]:null};
/** sills of the ground floor on walls that look at a pavement: code(x,z) = raster of the tile, S = Soup */
export function sills(S,own,F,bs,fronts,code){const at=new Map();for(const d of fronts){let l=at.get(d.house);l||at.set(d.house,l=[]);l.push([d.x,d.z])}let n=0;
 for(const f of F){const b=bs[f.h],k=f.K[0]%32;if(!b||f.K[0]>=PROUD&&f.K[0]<BACK||b.gar||b.m||f.K[1]<=0||f.F[1]!==0||!pane(k,0,0)||k!==f.K[0]%BACK)continue;const w=wall(f);if(w.L<4)continue;
  let near=false;for(const q of[.15,.4,.6,.85])for(const o of[2,4,6,9]){if(!near)near=code(w.ax+w.tx*w.L*q+w.nx*o,w.az+w.tz*w.L*q+w.nz*o)===2}if(!near)continue;
  const[m,bw]=bays(k,w.L),sd=Math.round(f.K[2]*1024)/1024,shop=along(w,at.get(f.h)||[],3),c=k===13||k===8?[.6,.59,.55]:[...f.c].map(v=>Math.min(.7,v*1.1+.07));own.i=f.h;
  for(let i=0;i<m;i++){if(f.D.includes(i))continue;const x=.45+(i+.5)*bw;if(shop.some(u=>Math.abs(u-x)<bw+3))continue;const[ww,s]=pane(k,i,sd),h=Math.min(ww,bw-.3)/2+.09,y=.7+s,P=(u,v,o)=>[w.ax+w.tx*u+w.nx*o,v,w.az+w.tz*u+w.nz*o];
   S.quad(P(x-h,y-.075,.075),P(x+h,y-.075,.075),P(x+h,y-.02,.075),P(x-h,y-.02,.075),[w.nx,0,w.nz],null,c);S.quad(P(x-h,y-.02,.075),P(x+h,y-.02,.075),P(x+h,y,0),P(x-h,y,0),[w.nx*.26,.966,w.nz*.26],null,c);n++}}
 own.i=-1;return n}
