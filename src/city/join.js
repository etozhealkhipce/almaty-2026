// The hand-made centre and the streamed tiles as ONE place, with the interface of createSolids (src/solids.js). No three, runs in node.
//   solids  createSolids(W1, at0, {parked: [], moving, …})   the centre: its walls, trees, fences, the ramps and the moving cars
//   q       city.q (query.js)                                 the tiles
//   source  createCitySource()                                the parked cars, they move from place to place
// Things that come and go with the tiles (stalls, benches): add([{x,z,ry,hl,hw,k}]) and remove(the same objects).
import {TOP,carTop} from '../solids.js';import {LEN,HW} from '../traffic.js';
export function joinSolids({solids,q,source}){
 const info={what:'',obj:null,top:99},own=[],set=(w,o,t)=>{info.what=w;info.obj=o;info.top=t},TALL={place:1};
 const inOwn=(x,z,tall)=>{for(let i=0;i<own.length;i++){const o=own[i],dx=x-o.x,dz=z-o.z;if(dx>o.R||dx<-o.R||dz>o.R||dz<-o.R||tall&&!TALL[o.k])continue;const a=dx*o.ux+dz*o.uz,b=dz*o.ux-dx*o.uz;if(Math.abs(a)>=o.hl||Math.abs(b)>=o.hw)continue;
   if(tall)return true;set(o.k,null,TOP[o.k]??2);if(o.hl-Math.abs(a)<o.hw-Math.abs(b)){const s=a<0?-1:1;return[o.ux*s,o.uz*s]}const s=b<0?-1:1;return[-o.uz*s,o.ux*s]}return false};
 /** what stands still: false, true (a wall) or the outward normal; info says what it was */
 const still=(x,z)=>{if(q.inCentre(x,z)){const h=solids.still(x,z);if(h){set(solids.info.what,solids.info.obj,solids.info.top);return h}}
  else{const h=q.still(x,z);if(h){const w=q.info.what;set(w==='water'?'wall':w,null,TOP[w]??99);return h}}
  const c=source.hit(x,z);if(c){const o=source.hit.obj;set('car',o,carTop(o,x,z));return c}return own.length?inOwn(x,z,false):false};
 const cars=(x,z)=>{const h=solids.cars(x,z);if(h)set(solids.info.what,solids.info.obj,solids.info.top);return h};
 const view=(x,z)=>q.inCentre(x,z)?solids.view(x,z)||!!source.hit(x,z)||inOwn(x,z,true):q.view(x,z)||!!solids.cars(x,z)||!!source.hit(x,z)||inOwn(x,z,true);
 const canopy=(x,y,z)=>q.inCentre(x,z)?solids.canopy(x,y,z):q.canopy(x,y,z);
 // ---- for the physics engine: everything with its middle in a box
 const C=8,grid=new Map();let n=-1;const index=()=>{if(solids.items.length===n)return;n=solids.items.length;grid.clear();for(const o of solids.items){const k=Math.floor(o.x/C)*65536+Math.floor(o.z/C);let l=grid.get(k);l||grid.set(k,l=[]);l.push(o)}};
 function itemsIn(x0,z0,x1,z1,out=[]){index();q.solidsIn(x0,z0,x1,z1,out);const add=o=>{if(o.x>=x0&&o.x<x1&&o.z>=z0&&o.z<z1)out.push(o)};
  for(let i=Math.floor(x0/C);i*C<x1;i++)for(let j=Math.floor(z0/C);j*C<z1;j++){const l=grid.get(i*65536+j);if(l)for(const o of l)if(q.inCentre(o.x,o.z))add(o)}
  for(const p of source.parked)if(p.x>=x0&&p.x<x1&&p.z>=z0&&p.z<z1)out.push({x:p.x,z:p.z,ux:p.ux,uz:p.uz,hl:LEN[p.ty]/2+.06,hw:HW[p.ty]+.06,k:'car',obj:p});for(const o of own)add(o);return out}
 const add=l=>{for(const b of l){const ry=b.ry||0;Object.assign(b,{ux:Math.cos(ry),uz:-Math.sin(ry),R:Math.hypot(b.hl,b.hw),k:b.k||'place'});own.push(b)}},remove=l=>{for(const b of l){const i=own.indexOf(b);if(i>=0)own.splice(i,1)}};
 return{still,cars,view,canopy,info,itemsIn,add,remove,own,hit:(x,z)=>still(x,z)||cars(x,z),ready:q.ready,ramps:solids.ramps,get items(){return solids.items}}}
