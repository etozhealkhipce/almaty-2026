// Questions to the loaded tiles: what is under a wheel, what is in the way, which floor. No three, runs in node.
import {TILE,RES,N,CELL,NC,KINDS} from './sim.js';
import {apron} from './deck-joins.js';
import {deckCells,freeAt} from './deck-forks.js';
const TREEK=0,FENCE=KINDS.indexOf('fence'),STOP=KINDS.indexOf('stop'),PLACE=KINDS.indexOf('place');
/** hg heights, index = index.json, centre: {rect, at(x,z)} the raster of the hand-made part (optional) */
export function createQuery({hg,index,centre=null}){
 let i0=1e9,i1=-1e9,j0=1e9,j1=-1e9;for(const[i,j]of index.tiles){i0=Math.min(i0,i);i1=Math.max(i1,i);j0=Math.min(j0,j);j1=Math.max(j1,j)}const w=i1-i0+1,h=j1-j0+1,S=new Array(w*h).fill(null),B={x0:i0*TILE,x1:(i1+1)*TILE,z0:j0*TILE,z1:(j1+1)*TILE},C=centre?.rect||null,inC=(x,z)=>C!==null&&x>=C.x0&&x<=C.x1&&z>=C.z0&&z<=C.z1;
 let count=0;const info={what:'',obj:null,floor:0},focus={y:null};
 const get=(x,z)=>{const i=Math.floor(x/TILE)-i0,j=Math.floor(z/TILE)-j0;return i<0||j<0||i>=w||j>=h?null:S[j*w+i]};
 const tile=(i,j)=>{i-=i0;j-=j0;return i<0||j<0||i>=w||j>=h?null:S[j*w+i]};
 function add(i,j,sim){const o={...sim,i,j,X:i*TILE,Z:j*TILE,floors:null};if(sim.strips.length){// segments of streets off the ground, by 16 m cells
   o.floors=deckCells(sim.strips)}
  if(!S[(j-j0)*w+i-i0])count++;S[(j-j0)*w+i-i0]=o;return o}
 const addGhost=(i,j,sim)=>{if(tile(i,j))return;add(i,j,sim).ghost=true;ghosts.push([i,j]);if(ghosts.length>8){const[a,b]=ghosts.shift();if(tile(a,b)?.ghost)remove(a,b)}},ghosts=[];
 const remove=(i,j)=>{const k=(j-j0)*w+i-i0;if(S[k]){S[k]=null;count--}};
 // ---- floors: the ground, or a bridge, a ramp, a cutting. best = segment under (x,z) whose height is nearest to y
 // (a cutting has no ground and an embankment is solid: there the ground is no choice, or he would never get up a ramp)
 let best=null,bestY=0,bestLat=0;
 function floor(x,z,y,t=get(x,z)){best=null;const g=hg.y(x,z);bestY=g;if(!t||!t.floors||inC(x,z))return g;const lx=x-t.X,lz=z-t.Z,l=t.floors.get(Math.floor(lx/16)*4096+Math.floor(lz/16));if(!l)return g;const ref=y??g;let hole=false,bd=Math.abs(g-ref);
  for(const e of l){const dx=lx-e.ax,dz=lz-e.az,a=dx*e.ux+dz*e.uz,b=dz*e.ux-dx*e.uz;if(a<-.05||a>e.L+.05||b<-e.h||b>e.h)continue;const w=Math.max(0,Math.min(1,a/e.L)),yy=e.ay+(e.by-e.ay)*w+b*(e.ta+(e.tb-e.ta)*w),d=Math.abs(yy-ref);if((e.kind===2||e.kind===0)&&!hole){hole=true;if(!best)bd=1e9}if(d<bd||best&&d<=bd&&Math.abs(b)<Math.abs(bestLat)){bd=d;best=e;bestY=yy;bestLat=b}}return bestY}
 /** the floor for something that points along (fx,fz), a car: where streets lie over each other it is the one that runs its way, not the one nearest to the player. s takes the slope of a street off the ground. null: ask gy */
 function way(x,z,fx,fz,s){const t=get(x,z);if(!t||!t.floors||inC(x,z))return null;const lx=x-t.X,lz=z-t.Z,l=t.floors.get(Math.floor(lx/16)*4096+Math.floor(lz/16));if(!l)return null;let two=false,b0=null,m=.8,y0=0,any=null,y1=0;
  for(const e of l){const dx=lx-e.ax,dz=lz-e.az,a=dx*e.ux+dz*e.uz,b=dz*e.ux-dx*e.uz;if(a<-.05||a>e.L+.05||b<-e.h||b>e.h)continue;if(e.kind===1||e.kind===3)two=true;const w=Math.max(0,Math.min(1,a/e.L)),c=e.ta+(e.tb-e.ta)*w,y=e.ay+(e.by-e.ay)*w+b*c,q=Math.abs(e.ux*fx+e.uz*fz);any=e;if(q>m){m=q;b0=e;y0=y;s[2]=c}}
  if(!any)return null;if(!b0){if(!two)return null;s[0]=s[1]=NaN;return hg.y(x,z)}const g=(b0.by-b0.ay)/b0.L,c=s[2];s[0]=b0.ux*g-b0.uz*c;s[1]=b0.uz*g+b0.ux*c;return y0}
 /** height of the floor nearest to y (default: the player's own height, see focus) */
 const gy=(x,z,y)=>{const t=get(x,z);if(t===null)return hg.y(x,z);if(t.floors!==null)return floor(x,z,y??focus.y,t);return t.slabs?landing(t,x,z):hg.y(x,z)};
 /** for passers-by: over a covered street they are on the ground, also while he rides under them */
 gy.walk=(x,z)=>{const t=get(x,z);if(t&&t.floors&&!inC(x,z)){const lx=x-t.X,lz=z-t.Z;for(const e of t.floors.get(Math.floor(lx/16)*4096+Math.floor(lz/16))||[]){if(e.kind!==3)continue;const dx=lx-e.ax,dz=lz-e.az,a=dx*e.ux+dz*e.uz;if(a>=0&&a<=e.L&&Math.abs(dz*e.ux-dx*e.uz)<=e.h)return hg.y(x,z)}}return gy(x,z)};
 /** landings and steps laid by a zone (`slabs`): they lift the ground, so that wheels, walkers and he on foot all stand on them */
 function landing(t,x,z){let y=hg.y(x,z);const{box:B,L}=t.slabs,a=x-t.X,b=z-t.Z;if(a<B[0]||b<B[1]||a>B[2]||b>B[3])return y;for(const s of L){const dx=a-s[0],dz=b-s[1],u=dx*s[2]+dz*s[3];if(u>s[4]||u<-s[4])continue;const v=dz*s[2]-dx*s[3];if(v<s[5]||v>=s[6])continue;const h=s[7]+(s[8]-s[7])*(v-s[5])/(s[6]-s[5]);if(h>y)y=h}return y}
 const cell=(t,x,z)=>t.raster[((z-t.Z)/RES|0)*N+((x-t.X)/RES|0)];
 /** surface code: 0…12 as in FORMAT.md, 9 outside the city. or a tile that is still on its way: ask ready() */
 const at=(x,z)=>{if(inC(x,z))return centre.at(x,z);const t=get(x,z);if(t===null)return 9;if(t.floors!==null){floor(x,z,focus.y,t);if(best)return 1}return cell(t,x,z)};
 // for modules that know the old codes only: 0 soft, 1 road, 2 pavement, 3 ditch, 4 wall, 9 outside
 const OLD=[0,1,2,3,4,3,1,0,2,9,0,0,0],old=(x,z)=>OLD[at(x,z)];
 const out=(x,z)=>x<B.x0||z<B.z0||x>=B.x1||z>=B.z1;
 const wall=(x,z,m)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const s=at(x+i*m,z+j*m);if(s===4||s===9&&(get(x+i*m,z+j*m)!==null||out(x+i*m,z+j*m)))return'wall';if(s===5)return'water'}return''};
 const HIT=[0,0],CARS=[];
 /** also the things of the neighbours that stick over the border: their edge cells know them */
 function thing(t,x,z,tall){const k=thing1(t,x,z,tall);if(k)return k;const lx=x-t.X,lz=z-t.Z,a=lx<2?-1:lx>TILE-2?1:0,b=lz<2?-1:lz>TILE-2?1:0;if(a===0&&b===0)return 0;for(let m=0;m<3;m++){if(m===0?a===0:m===1?b===0:a===0||b===0)continue;const n=tile(t.i+(m===1?0:a),t.j+(m===0?0:b));if(n){const r=thing1(n,x,z,tall);if(r)return r}}return 0}
 const lim=v=>v<0?0:v>=NC?NC-1:v|0;
 function thing1(t,x,z,tall){const lx=x-t.X,lz=z-t.Z,c=lim(lz/CELL)*NC+lim(lx/CELL),D=t.D;for(let k=t.cells[c],e=t.cells[c+1];k<e;k++){const o=t.I[k]*8,kind=D[o+7];if(tall&&kind!==TREEK&&kind!==STOP&&kind!==PLACE)continue;const dx=lx-D[o],dz=lz-D[o+1],r=D[o+6];
   if(r>0){const d=dx*dx+dz*dz;if(d<r*r){const l=Math.sqrt(d);if(l>1e-3){HIT[0]=dx/l;HIT[1]=dz/l}else{HIT[0]=1;HIT[1]=0}return kind+1}continue}
   const ux=D[o+2],uz=D[o+3],a=dx*ux+dz*uz,b=dz*ux-dx*uz,hl=D[o+4],hw=D[o+5];if(a<=-hl||a>=hl||b<=-hw||b>=hw)continue;if(hl-Math.abs(a)<hw-Math.abs(b)){const s=a<0?-1:1;HIT[0]=ux*s;HIT[1]=uz*s}else{const s=b<0?-1:1;HIT[0]=-uz*s;HIT[1]=ux*s}return kind+1}return 0}
 /** he is at the edge of the deck `best`: that edge, or the one of another deck here that still has its parapet; null in the mouth of a fork */
 let sideB=0;
 function parapet(t,lx,lz){
  sideB=bestLat;if(!freeAt(best,(lx-best.ax)*best.ux+(lz-best.az)*best.uz,bestLat))return best;
  for(const e of t.floors.get(Math.floor(lx/16)*4096+Math.floor(lz/16))){
   if(e===best||e.kind>1)continue;
   const dx=lx-e.ax,dz=lz-e.az,a=dx*e.ux+dz*e.uz,b=dz*e.ux-dx*e.uz;
   if(a<0||a>e.L||Math.abs(b)>e.h||Math.abs(b)<=e.h-.35||freeAt(e,a,b))continue;
   const w=a/e.L,y=e.ay+(e.by-e.ay)*w+b*(e.ta+(e.tb-e.ta)*w);
   if(Math.abs(y-bestY)<.35){sideB=b;return e}}
  return null}
 /** false, true (a wall of the raster) or the outward normal [nx,nz] (copy it if you keep it); info.what says what it was */
 function still(x,z){const t=get(x,z);if(inC(x,z))return false;if(t===null){if(x<B.x0||z<B.z0||x>=B.x1||z>=B.z1){info.what='wall';info.obj=null;return true}return false}
  if(t.floors!==null){floor(x,z,focus.y,t);if(best){let e=best,b=bestLat;if(Math.abs(b)>e.h-.35&&(e.kind>=2||Math.abs(bestY-hg.y(x,z))>.35)&&!(t.joins&&e.kind===0&&apron(t.cuts,x-t.X,z-t.Z)>Math.abs(bestY-hg.y(x,z))-.2)&&(e=parapet(t,x-t.X,z-t.Z))){b=sideB;const s=b<0?1:-1;HIT[0]=-e.uz*s;HIT[1]=e.ux*s;info.what='fence';info.obj=null;return[HIT[0],HIT[1]]}return false}
   // on the ground: the flank of an embankment, the low end of a bridge
   const lx=x-t.X,lz=z-t.Z,l=t.floors.get(Math.floor(lx/16)*4096+Math.floor(lz/16));if(l)for(const e of l){const dx=lx-e.ax,dz=lz-e.az,a=dx*e.ux+dz*e.uz,b=dz*e.ux-dx*e.uz;if(a<0||a>e.L||Math.abs(b)>e.h+.45||Math.abs(b)>e.h&&freeAt(e,a,b))continue;const up=e.ay+(e.by-e.ay)*a/e.L-hg.y(x,z);if(e.kind===0&&up>.35&&!(t.joins&&apron(t.cuts,lx,lz)>up-.2)||e.kind===1&&up>.35&&up<3.2){const s=b<0?-1:1;info.what='wall';info.obj=null;return[-e.uz*s,e.ux*s]}}}
  const k=thing(t,x,z,false);if(k){info.what=KINDS[k-1];info.obj=null;return[HIT[0],HIT[1]]}const m=wall(x,z,.28);if(m){info.what=m;info.obj=null;return true}return false}
 /** does something tall and thick stand here (for the camera) */
 const view=(x,z)=>{if(inC(x,z))return false;const t=get(x,z);return t!==null&&(thing(t,x,z,true)>0||wall(x,z,.3)==='wall')};
 // crowns for the camera, y above the ground; trees are the first things of a tile and `trees` (jobs.treesOf) has their sizes
 const CR=[(y,h)=>y>h*.36&&y<h?h*.34:0,(y,h)=>y>h*.08&&y<h?h*.11:0,(y,h)=>y>h*.4&&y<h?h*.17:0,(y,h)=>y>h*.02&&y<h?(3.5*Math.pow(1-y/h,.78)+.35)*h/17:0,/* a bush of a landmark */(y,h)=>y<h?h*.4:0];
 const canopy=(x,y,z)=>{const t=get(x,z);if(!t||!t.trees||inC(x,z))return false;const ci=(x-t.X)/CELL|0,cj=(z-t.Z)/CELL|0;for(let j=Math.max(0,cj-2);j<=Math.min(NC-1,cj+2);j++)for(let i=Math.max(0,ci-2);i<=Math.min(NC-1,ci+2);i++){const c=j*NC+i;for(let k=t.cells[c];k<t.cells[c+1];k++){const q=t.I[k];if(q>=t.ntree)continue;const o=q*10,r=CR[t.trees[o+4]|0](y,t.trees[o+3]);if(r){const dx=x-t.X-t.trees[o],dz=z-t.Z-t.trees[o+2];if(dx*dx+dz*dz<r*r)return true}}}return false};
 /** the things of solids.js with their middle in the box: {x,z,r|ux,uz,hl,hw,k}, for the physics engine */
 function solidsIn(x0,z0,x1,z1,out=[]){for(let tj=Math.floor(z0/TILE);tj<=Math.floor(z1/TILE);tj++)for(let ti=Math.floor(x0/TILE);ti<=Math.floor(x1/TILE);ti++){const t=tile(ti,tj);if(!t)continue;const D=t.D,a0=Math.max(0,Math.floor((x0-t.X)/CELL)),a1=Math.min(NC-1,Math.floor((x1-t.X)/CELL)),b0=Math.max(0,Math.floor((z0-t.Z)/CELL)),b1=Math.min(NC-1,Math.floor((z1-t.Z)/CELL));
   for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const c=b*NC+a;for(let k=t.cells[c];k<t.cells[c+1];k++){const o=t.I[k]*8,x=D[o]+t.X,z=D[o+1]+t.Z;if(x<x0||x>=x1||z<z0||z>=z1||Math.floor(D[o]/CELL)!==a||Math.floor(D[o+1]/CELL)!==b)continue;const k2=KINDS[D[o+7]];out.push(D[o+6]>0?{x,z,r:D[o+6],k:k2}:{x,z,ux:D[o+2],uz:D[o+3],hl:D[o+4],hw:D[o+5],k:k2})}}}return out}
 const ready=(x,z)=>inC(x,z)||(get(x,z)!==null&&!get(x,z).ghost)||x<B.x0||z<B.z0||x>=B.x1||z>=B.z1;
 /** how fast he may go, 0…1: slows him down in front of a tile that is not there yet, stops him at its edge */
 function hold(x,z,vx,vz){const v=Math.hypot(vx,vz);if(v<.1)return ready(x,z)?1:0;for(let t=0;t<=1;t+=.125){const d=t*(v*1.6+8);if(!ready(x+vx/v*d,z+vz/v*d))return Math.max(0,(d-2)/(v*1.6+8))}return 1}
 return{at,old,gy,way,floor:(x,z,y)=>{const v=floor(x,z,y);return{y:v,strip:best}},still,view,canopy,solidsIn,ready,hold,info,focus,add,addGhost,code:at,remove,get,tile,bounds:B,inCentre:inC,get count(){return count},slope:hg.slope}}
