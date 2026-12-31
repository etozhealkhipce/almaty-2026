// The whole city, streamed in tiles round the player.
//   const data = await loadCity('./city/');                     index, heights, the horizon (about a second)
//   W = cropCentre(W, data.index.centre);                       before the centre is built
//   const city = await createCity({renderer, W, centreAt, ground, houses, mountains, props, data});
//   scene.add(city.group); await city.ready(x, z);              tiles round the start
//   every frame: city.update(cam, player, dt)
import {HAND} from './view.js';
import {createKerbView,kerbMaterial} from '../kerb-view.js';import {liftAt} from '../kerb.js';import {topAt} from '../edges.js';import {SOIL,soilMaterial} from '../edges-view.js';import {V} from './bake.js';import {print} from '../print.js';import {models} from '../props.js';import FEET from '../props-feet.json' with {type:'json'};import ROCKS from '../plants-feet.json' with {type:'json'};import './precision.js';import * as THREE from 'three';import {gunzip,decodeHeight,decodeFar} from '../../tools/city/decode.mjs';import {createHeights,planeGrid,seat} from './height.js';import {createView} from './view.js';import {createCityTrees} from './trees.js';import {createFar} from './far.js';import {createQuery} from './query.js';import {treesOf} from './treelist.js';import {synthIndex} from './synth.js';import {TILE} from './sim.js';import {Lod} from '../lod.js';import {createRelief,createReliefView} from '../relief-view.js';import {createCentre} from '../relief-centre.js';import {small} from '../small.js';
export {cropCentre,cropHouses,mergeBlocks} from './centre.js';export {seat} from './height.js';export {TILE};import {centreBlocks} from './centre.js';
/** how far each kind of work reaches from the player, metres to the nearest edge of a tile: [load, drop] */
export const REACH={detail:[360,540],base:[1250,1560]};
const get=async(u,o)=>{const r=await fetch(u+V,o);if(!r.ok)throw new Error(u+' '+r.status);return r};
/** file(url, name) → Promise of a Blob: so the page counts what has come */
export async function loadCity(base='./city/',{synth=false,onprogress=()=>{},file=null}={}){
 if(synth){const index=synthIndex(12);return{base,index,synth:true,hg:createHeights(planeGrid([.0036,.032])),far:[],streets:['']}}
 const bin=async n=>{const b=await gunzip(await(await(file?file(base+n+V,n):get(base+n))).arrayBuffer());onprogress(n);return b};
 const[index,h,f,streets]=await Promise.all([get(base+'index.json').then(r=>r.json()),bin('height.bin'),bin('far.bin'),get(base+'streets.json').then(r=>r.json())]);if(index.version!==1)console.warn('city data version',index.version);
 const g=decodeHeight(h);return{base,index,hg:createHeights({W:g.W,H:g.H,x0:g.x0,z0:g.z0,cell:g.cell,h:g.h}),far:decodeFar(f),streets}}
export async function createCity({renderer,cull=true,W=null,centreAt=null,ground,houses,mountains=null,props=null,data,workers=2,budget=1.5,reach=REACH,level='auto'}){
 const{index,hg}=data,C=index.centre||W&&W.centre||null,q=createQuery({hg,index,centre:C&&centreAt?{rect:C,at:centreAt}:null});
 const phone=level==='phone',hand=phone?[220,280]:HAND/* where the simple crowns take over from the trees */,view=createView({renderer,ground,houses,centre:C,hand}),group=view.group,trees=await createCityTrees({renderer,level,hand});view.cull.on=cull;group.add(trees.group);
 const far=createFar({boxes:data.far,hg,mountains,wall:index.wall,centre:C});group.add(far.group);
 if(W){const T={trees:[...W.trees.map(t=>[t[0],t[1],t[2],t[3],t[4],t[5]]),...trees.shrubs.map(s=>[s.x,s.z,s.h,4,s.tone])]};trees.add(trees.prepare(treesOf(T,hg,0,0),0,0))}
 const none={update(){},have:new Map(),stat:{}},old=!phone&&W&&C&&centreAt?createCentre(W,centreAt):null,/* a phone has level lawns and plain kerbs: 40 MB */relief=phone?{at:()=>0,centre:null}:createRelief(q,old),near=phone?none:createReliefView({relief,q,hg,material:view.M.relief,group,grassy:!phone}),fieldAt=(x,z)=>q.inCentre(x,z)?old&&old.kerb:q.get(x,z)?.kerb||null,kerbs=phone?none:createKerbView({fieldAt,yAt:(x,z)=>q.inCentre(x,z)&&old?W.square?(x,z)=>{const h=W.square.h(x,z);return old.hg.y(x,z)+(h===h?W.square.up(x,z):0)}/* only its own stones: those of the streets had sunk with them */:old.hg.y:hg.y,material:kerbMaterial(view.H.conc),group}),soil=phone?none:createKerbView({fieldAt:(x,z)=>q.inCentre(x,z)?old&&old.soil:q.get(x,z)?.soil||null,yAt:(x,z)=>q.inCentre(x,z)&&old?old.hg.y:hg.y,material:soilMaterial(),group,what:SOIL}),/* garden kerbs and the soil behind them: src/edges.js */edge=(x,z)=>{const f=fieldAt(x,z);return f?topAt(f,q.inCentre(x,z)?old.soil:q.get(x,z).soil,x-f.X,z-f.Z):0},rise=(x,z)=>{const e=edge(x,z);return e>0?Math.max(e,relief.at(x,z)):relief.at(x,z)};// bumps of the lawns: src/relief.js
 // ---------------------------------------------------------------- workers
 const{base,synth}=data,init={base:new URL(base,typeof document!=='undefined'?document.baseURI:'http://x/').href,index:{tiles:index.tiles,wall:index.wall,roof:index.roof,shops:index.shops,centre:C,synth},synth,keep:small.on?4:40,grid:{W:hg.W,H:hg.H,x0:hg.x0,z0:hg.z0,cell:hg.cell,h:hg.h},places:synth||typeof document==='undefined'?'':new URL(print('./props/places.bin'),document.baseURI).href},wait=new Map();let seq=0;
 // A thread that breaks or says nothing for 30 seconds is started anew with the tiles it owed. In vain twice: its file is gone (the site was updated meanwhile), 'city:gone' tells the page, which opens anew.
 const taken=(o,m)=>{o.last=performance.now();if(m.at){o.at=m.at;return}const j=wait.get(m.id);if(!j)return;wait.delete(m.id);o.busy--;if(m.err){o.at=m.err.slice(0,90);console.error('city tile',m.err)}stat.worker[j.job]=(stat.worker[j.job]||0)*.8+(m.ms||0)*.2;j.done(m.r||null)};
 const hire=o=>{const w=o.w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});o.last=performance.now();const mine=f=>e=>{if(o.w===w)f(e)};w.onmessage=mine(e=>e.data.dead?giveUp(o,e.data.dead):taken(o,e.data));w.onerror=mine(e=>giveUp(o,e.message||'error'));o.post({init})};
 const giveUp=(o,why)=>{console.warn('city worker given up:',why);o.at=why;o.w.terminate();if(++o.tries>2){o.w=null;dispatchEvent(new CustomEvent('city:gone',{detail:why}));return}
  hire(o);if(models.on)o.post({models:true});for(const[id,j]of wait)if(j.o===o)o.post({id,job:j.job,i:j.i,j:j.j})};
 const crew=Array.from({length:workers},()=>{const o={w:null,busy:0,at:'start',last:0,tries:0,post:m=>o.w?.postMessage(m)};hire(o);return o});
 const alive=()=>{const t=performance.now();for(const o of crew)if(o.w&&o.busy&&t-o.last>30000)giveUp(o,'silent at '+o.at)};
 const ask=(job,i,j,done)=>{const c=crew.reduce((a,b)=>b.busy<a.busy?b:a);if(!c.busy)c.last=performance.now();c.busy++;const id=++seq;wait.set(id,{job,done,o:c,i,j});c.post({id,job,i,j})};
 // ---------------------------------------------------------------- tiles
 const have=new Set(index.tiles.map(t=>t[0]+'_'+t[1])),tiles=new Map(),stat={worker:{},ms:0,worst:0,steps:0,meshes:0,late:0,queue:0},steps=[];
 const inB=(i,j)=>i*TILE>=hg.x0&&j*TILE>=hg.z0&&(i+1)*TILE<=hg.x0+(hg.W-1)*hg.cell&&(j+1)*TILE<=hg.z0+(hg.H-1)*hg.cell;
 const dist=(i,j,x,z)=>Math.hypot(Math.max(i*TILE-x,0,x-(i+1)*TILE),Math.max(j*TILE-z,0,z-(j+1)*TILE));
 const tile=(i,j)=>{const k=i+'_'+j;let t=tiles.get(k);if(!t)tiles.set(k,t={k,i,j,X:i*TILE,Z:j*TILE,base:0,detail:0,B:null,D:null});return t};// base, detail: 0 none, 1 asked for, 2 being put up, 3 there
 const step=(t,what,f)=>steps.push({t,what,f,v:t[what+'V']});
 /** the network failed: again in half a second, a second, two … at most every 20 */
 const miss=t=>{t.fail=(t.fail||0)+1;t.again=performance.now()+Math.min(20000,250*2**t.fail)};
 function putBase(t,r){t.base=2;const v=t.baseV=(t.baseV||0)+1,B=t.B={parts:[],far:null,crowns:null,trees:r?.trees||new Float32Array(0)};if(!r){t.base=0;miss(t);return}
  step(t,'base',()=>{B.far=view.far(t.X,t.Z,hg,r);B.far.visible=false});for(const p of r.parts)step(t,'base',()=>{const m=view.mesh(p,t.X,t.Z);m.visible=false;B.parts.push(m)});step(t,'base',()=>{B.crowns=view.crowns(r,t.X,t.Z);if(B.crowns)B.crowns.visible=false});
  step(t,'base',()=>{t.base=3;for(const m of B.parts)m.visible=true;decks(t);view.horizon.add(t.k,r.blocks,t.X,t.Z);if(B.crowns)B.crowns.visible=true;B.far.visible=t.detail!==3;far.tile(t.i,t.j,true);if(t.sim)t.sim.trees=B.trees;if(t.D?.doors){doors(t)}if(dist(t.i,t.j,me.x,me.z)<hand[1]+80)wood(t)})}
 // the detail draws the same decks with openings at the zebras: the plain ones from afar would close them again
 const decks=t=>{for(const m of t.B?.parts||[])if(m.name.endsWith('Far'))m.visible=t.detail!==3};
 const doors=t=>{const f=t.B?.parts.find(m=>m.name==='facade');if(f&&t.D?.doors){view.setDoors(f,t.D.doors);t.D.doors=null}},wood=t=>{if(!t.wood&&t.B?.trees.length){t.wood=trees.prepare(t.B.trees,t.X,t.Z);trees.add(t.wood)}};
 function putDetail(t,r){if(!r){t.detail=0;miss(t);return}t.fail=0;t.detail=2;t.detailV=(t.detailV||0)+1;const D=t.D={parts:[],doors:r.doors};t.sim=q.add(t.i,t.j,{...r.sim,relief:phone?null:r.relief,kerb:phone?null:r.kerb,soil:phone?null:r.soil,glow:r.glow});if(t.B)t.sim.trees=t.B.trees;furniture=true;simV++;for(const f of onsim)f(t);
  for(const p of r.parts)step(t,'detail',()=>{const m=view.mesh(p,t.X,t.Z);m.visible=false;m.userData.old=!!p.old;D.parts.push(m)});step(t,'detail',()=>view.setDensity(t.i,t.j,r.den));if(t.base===3)step(t,'detail',()=>doors(t));
  step(t,'detail',()=>{t.detail=3;for(const m of D.parts)m.visible=!(m.userData.old&&models.on);if(t.B?.far)t.B.far.visible=false;if(t.base===3){decks(t);doors(t)}})}
 function dropDetail(t){t.detailV=(t.detailV||0)+1;for(const m of t.D?.parts||[])view.drop(m);t.D=null;t.detail=0;q.remove(t.i,t.j);t.sim=null;furniture=true;simV++;if(t.B?.far&&t.base===3){t.B.far.visible=true;decks(t)}for(const f of onsim)f(t,true)}
 function dropBase(t){if(t.detail>1)dropDetail(t);t.baseV=(t.baseV||0)+1;if(t.wood){trees.remove(t.wood);t.wood=null}if(t.B){view.horizon.remove(t.k);for(const m of t.B.parts)view.drop(m);if(t.B.crowns)view.dropCrowns(t.B.crowns);if(t.B.far)view.dropFar(t.B.far)}t.B=null;t.base=0;far.tile(t.i,t.j,false)}
 const onsim=new Set();let furniture=true,simV=0;
 // ---------------------------------------------------------------- what to load next: nearest first, ahead of him before behind him
 const me={x:0,z:0,vx:0,vz:0,seen:false};let scan=0;
 function plan(){const v=Math.hypot(me.vx,me.vz),lead=Math.min(6,v?6:0),px=me.x+me.vx*lead,pz=me.z+me.vz*lead,want=[];const r=reach.base[0],i0=Math.floor((Math.min(me.x,px)-r)/TILE),i1=Math.floor((Math.max(me.x,px)+r)/TILE),j0=Math.floor((Math.min(me.z,pz)-r)/TILE),j1=Math.floor((Math.max(me.z,pz)+r)/TILE);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(!inB(i,j))continue;const d=Math.min(dist(i,j,me.x,me.z),dist(i,j,px,pz)+1);if(d>r)continue;const t=tile(i,j);if(t.fail&&performance.now()<t.again)continue;
   // metres in front count less than metres behind
   const ex=t.X+TILE/2-me.x,ez=t.Z+TILE/2-me.z,l=Math.hypot(ex,ez)||1,face=v>2?(ex*me.vx+ez*me.vz)/l/v:(ex*me.fx+ez*me.fz)/l||0,score=d*(1.25-.35*face);
   if(d<reach.detail[0]&&!t.detail)want.push([score-(d<60?1e4:0),'detail',t]);if(!t.base)want.push([score+(d<reach.detail[0]?-40:120),'base',t])}
  want.sort((a,b)=>a[0]-b[0]);stat.queue=want.length;for(const[,job,t]of want){const c=crew.reduce((n,w)=>n+w.busy,0);if(c>=workers*2||steps.length>90)break;t[job]=1;ask(job,t.i,t.j,r=>{if(!tiles.has(t.k)){return}job==='base'?putBase(t,r):putDetail(t,r)})}
  for(const t of tiles.values()){const d=Math.min(dist(t.i,t.j,me.x,me.z),dist(t.i,t.j,px,pz));if(t.detail===3&&d>reach.detail[1])dropDetail(t);
   // Pictures use base data, not street detail. Queue preparation under the same frame budget.
   if(t.base===3&&t.B.trees.length&&!t.wood&&!t.planting&&d<hand[1]+80){t.planting=true;step(t,'base',()=>{t.planting=false;wood(t)})}
   if(t.wood&&d>hand[1]+180){trees.remove(t.wood);t.wood=null}
   if(d>reach.base[1]&&t.base!==1&&t.detail!==1){if(t.base||t.detail)dropBase(t);tiles.delete(t.k)}}}
 function run(ms,all=false){const t0=performance.now();let n=0;while(steps.length&&(all||performance.now()-t0<ms)){const s=steps.shift();if(s.t[s.what+'V']!==s.v||!tiles.has(s.t.k))continue;s.f();n++}stat.steps=n;return performance.now()-t0}
 // bushes, hedges, flower beds and boulders out of models: only once the game runs (src/plants.js)
 let plants=null;const SQ=W?.square,planted=SQ?{get:k=>k==='square'?SQ.green:tiles.get(k),*values(){yield*tiles.values();yield SQ.green}}:tiles/* the hedges of the square are no tile: src/square/ground.js */;const plant=cam=>{if(small.on){plants={update(){}};return}/* a phone keeps plain hedges and no flower beds */if(typeof document==='undefined'||!document.body?.classList?.contains('ready'))return;plants={update(){}};let scene=group;while(scene.parent)scene=scene.parent;import('../plants.js').then(m=>m.createPlants({renderer,scene,cam,group,trees,q,hg})).then(p=>{plants=p;rocks.group.visible=false},e=>console.warn('plants stay as built in code:',e?.message||e))};
 // the boulders are solid from the start, so until their models are in (or if they never come) plain grey ones lie there
 const rocks=new Lod([{geometry:new THREE.DodecahedronGeometry(1).translate(0,.35,0),material:new THREE.MeshStandardMaterial({color:'#77736b',roughness:1,flatShading:true})}],300,{near:40,far:150,radius:2});rocks.n=0;group.add(rocks.group);
 const BOX=/^(cont|cab|rack|seesaw|carousel|arch|x_(pallets|crates|sofa|bricks|cellar|tyres))/;let dressed=false;
 // ---------------------------------------------------------------- lamps, traffic lights and shelters: a fixed number of instances, handed to the loaded tiles
 const F=[{l:rocks,cap:300,list:t=>(t.things||[]).filter(o=>o[3].startsWith('stone'))}];if(props){const mk=(parts,n,o,list)=>{const l=new Lod(parts,n,{slope:[0,0],...o});l.n=0;group.add(l.group);F.push({l,cap:n,list})};
  mk(props.lamp.tall||props.lamp,1600,{near:45,far:420,ratio:.4,radius:8},t=>t.lamps.filter(p=>p[3]).map(p=>[p[0],p[1],-p[2]/* the angle points to the road (FORMAT.md), z to the south */]));mk([...props.lamp],900,{near:22,far:230,ratio:.12,radius:3},t=>t.lamps.filter(p=>!p[3]).map(p=>[p[0],p[1],-p[2]]));
  mk(props.bench,900,{near:16,far:130,ratio:.2,radius:2},t=>(t.things||[]).filter(o=>o[3].startsWith('bench')));mk(props.bin,600,{near:14,far:100,ratio:.2,radius:1},t=>(t.things||[]).filter(o=>o[3].startsWith('bin')));mk(props.thing,1600,{near:40,far:150,radius:3},t=>(t.things||[]).filter(o=>!/^(b|stone)/.test(o[3])));F.at(-1).list.box=true;/* until the models are in: a plain box of the right size */
  mk(props.busStop,120,{near:22,far:260,ratio:.12,radius:3},t=>t.stops.map(p=>[p[0],p[1],-p[2]]));
  for(const k of[0,1])mk(props.trafficLight.signal?.[k]||props.trafficLight,260,{near:40,far:300,ratio:.3,radius:3},t=>posts(t).filter(p=>(Math.abs(Math.sin(p[2]))>.7)===(k===1)))}
 /** posts of the traffic lights of a tile, tile coordinates: at the four corners, turned to the streets that meet there */
 function posts(t){if(t.posts)return t.posts;const out=[];for(const j of t.junctions){if(!j[3])continue;let a=0,bd=1e9;for(const l of t.lines){if(l.cls>4)continue;const P=l.P;for(let i=0;i+3<P.length;i+=2){const d=Math.min(Math.hypot(P[i]-j[0],P[i+1]-j[1]),Math.hypot(P[i+2]-j[0],P[i+3]-j[1]))+l.cls;if(d<bd&&Math.hypot(P[i+2]-P[i],P[i+3]-P[i+1])>3){bd=d;a=Math.atan2(P[i+3]-P[i+1],P[i+2]-P[i])}}}
   for(let k=0;k<4;k++){const b=a+k*Math.PI/2+Math.PI/4;for(let d=5;d<26;d+=.7){const x=j[0]+Math.cos(b)*d,z=j[1]+Math.sin(b)*d;if(x<0||z<0||x>=TILE||z>=TILE)break;const s=q.at(x+t.X,z+t.Z);if(s!==1&&s!==4&&s!==3){if(!out.some(o=>Math.hypot(o[0]-x,o[1]-z)<6))out.push([x,z,-a+k*Math.PI/2]);break}}}}return t.posts=out}
 const M=new THREE.Matrix4();function furnish(){furniture=false;const near=[...tiles.values()].filter(t=>t.sim).sort((a,b)=>dist(a.i,a.j,me.x,me.z)-dist(b.i,b.j,me.x,me.z));for(const f of F){let n=0;for(const t of near)for(const p of f.list(t.sim)){if(n>=f.cap)break;M.makeRotationY(p[2]).setPosition(p[0]+t.X,.13+(f.l.kind&&p[5]||0),p[1]+t.Z);seat(hg,M.elements);if(f.l===rocks){const{b:[[,,w,d]],h}=ROCKS.kinds[p[3]];M.scale(new THREE.Vector3(w*1.1,h/1.35,d*1.1))}if(f.l.kind){(f.l.k??=[])[n]=p[3]||null;(f.l.v??=[])[n]=p[4]??-1}if(f.list.box&&p[3]){const F=FEET[p[3]],b=BOX.test(p[3])?F.b[0]:null;(f.l.size??=new Float32Array(f.cap*3)).set(b?[b[2]*2,F.h,b[3]*2]:[0,0,0],n*3)}f.l.set(n++,M)}f.l.n=n}
 // the gratings over the ditches are bars in the mesh of the tile; near by finer ones go over them (src/props-near.js), 1.5, 1.8 or 2.4 m wide
 const L=[];for(const t of near)for(const c of t.sim.covers||[])if(c.grate){const m=(c.lo+c.hi)/2,m4=new THREE.Matrix4().makeRotationY(Math.atan2(-c.uz,c.ux)).setPosition(c.x-c.uz*m+t.X,c.y,c.z+c.ux*m+t.Z);seat(hg,m4.elements);const e=m4.elements,l=c.hi-c.lo;for(let k=8;k<11;k++)e[k]*=l;L.push({name:'grate',v:c.r<.83?0:c.r<1.05?1:2,m:m4})}
 for(const t of near){const o=t.sim;/* once a tile: there may be hundreds */o.hung??=(o.corners||[]).map(c=>{const m=new THREE.Matrix4().makeRotationY(c[2]).setPosition(c[0]+t.X,c[5],c[1]+t.Z);seat(hg,m.elements);return{name:c[3],v:c[4],m,small:c[3]==='x_odds'||c[3]==='x_weeds'}});for(const q of o.hung)L.push(q)}
 models.fences(near.filter(t=>t.sim.yard).map(t=>({X:t.X,Z:t.Z,rows:t.sim.yard,own:t.sim.yardOwn??={}})));
 models.spots(L,near.flatMap(t=>(t.sim.stains||[]).map(s=>[s[0]+t.X,s[1]+t.Z,...s.slice(2)])))}
 // ---------------------------------------------------------------- frame
 const eye=new THREE.Vector3(),dir=new THREE.Vector3(),detailParts=[];ground.traverse(o=>{if(o.isMesh&&(o.material===view.H.conc||o.material===view.H.aryk||o.material===view.H.paint)){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();detailParts.push(o)}});houses.traverse(o=>{if(o.isMesh&&(o.material===view.M.trim||o.material===view.M.met||o.material===view.M.glass||o.material===view.M.bits)){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();detailParts.push(o)}});
 if(W&&C){for(const g of[ground,houses]){const L=[];g.traverse(o=>{if(o.isMesh)L.push(o)});for(const o of L)view.split(o,index.slope[0],index.slope[1])}view.horizon.add('centre',centreBlocks(W,C,index.slope),0,0)}
 const api={group,view,trees,far,q,hg,index,data,base,tiles,stat,C,W,
  /** metres of the lawn at x,z over (or under) its level: add it to what stands or rolls there. 0 on everything else */
  bumps:W?.square?(x,z)=>{const h=q.inCentre(x,z)?W.square.h(x,z):NaN;return h===h?h-.14:rise(x,z)}/* the square of the cathedral: src/square/relief.js */:rise,relief,near_:near,kerbs,soil,/** metres that a sunken kerb stone at x,z lies lower than its row, 0 or less (src/kerb.js) */kerbLift:(x,z)=>{const f=fieldAt(x,z);return f?liftAt(f,x-f.X,z-f.Z):0},
  contact:put=>{plants?.contact?.(put);models.contact(put)},at:q.old,code:q.at,gy:q.gy,slope:q.slope,still:q.still,seeView:q.view,canopy:q.canopy,solidsIn:q.solidsIn,hold:q.hold,info:q.info,onsim,
  /** one tile's simulation data only (a far end of a route); done(sim or null) */
  fetchSim:(i,j,done)=>ask('sim',i,j,done),posts,loaded:()=>[...tiles.values()].filter(t=>t.sim).map(t=>t.sim),version:()=>simV,near(x,z,r){const o=[];for(const t of tiles.values())if(t.sim&&dist(t.i,t.j,x,z)<r)o.push(t.sim);return o},
  /** p {x,z,y,vx,vz}: the player; y = the height he is at (for bridges) */
  update(cam,p,dt,ms=budget,all_=false){const t0=performance.now();me.x=p.x;me.z=p.z;me.vx=p.vx||0;me.vz=p.vz||0;q.focus.y=p.y??null;cam.getWorldDirection(dir);me.fx=dir.x;me.fz=dir.z;eye.setFromMatrixPosition(cam.matrixWorld);
   if(!me.seen||++scan%6===0){me.seen=true;plan()}run(ms);if(furniture&&scan%5===0)furnish();if(models.on&&!dressed){dressed=true;for(const c of crew)c.post({models:true});for(const t of tiles.values())if(t.detail===3)for(const m of t.D.parts)if(m.userData.old)m.visible=false}const left=ms-(performance.now()-t0);if(left>.2)far.update(eye.x,eye.z,left);
   near.update(cam,1.1,all_);kerbs.update(cam,simV,.5,all_);soil.update(cam,simV,.5,all_);view.look(cam);view.update(cam,hg,C?q.inCentre(eye.x,eye.z):false);const V=view.cull.on?view.horizon:null;trees.update(cam,p.t||0,V);if(plants)plants.update(planted,cam,V);else plant(cam);for(const f of F)if(f.l.n&&f.l.group.visible)f.l.update(cam,V);models.frame(cam);view.solid(api.landmarks?.group,V);
   if(scan%10===0){alive();for(const o of detailParts){const s=o.geometry.boundingSphere;o.visible=Math.hypot(s.center.x-eye.x,s.center.z-eye.z)-s.radius<REACH.detail[1]}
    for(const t of tiles.values()){const d=dist(t.i,t.j,eye.x,eye.z),c=d<230;if(t.shade!==c&&t.B){t.shade=c;for(const m of t.B.parts)view.cull.cast(m,c)}const k=t.B?.crowns;if(k)k.userData.hi=d<650}}
   const t=performance.now()-t0;stat.ms+=(t-stat.ms)*.05;stat.worst=Math.max(stat.worst*.995,t);if(!q.ready(p.x,p.z))stat.late++},
  /** everything round a point, waiting for it: at the start and after a jump. radius of the full detail; onprogress 0…1 */
  async ready(x,z,{r=200,all=false,onprogress=()=>{}}={}){r=Math.min(r,reach.detail[0]);me.x=x;me.z=z;me.vx=me.vz=0;me.fx??=0;me.fz??=-1;me.seen=true;const need=()=>{let n=0,k=0;for(const t of tiles.values()){const d=dist(t.i,t.j,x,z);if(t.fail>3||!inB(t.i,t.j))continue;if(d<(all?reach.detail[0]:r)){n+=2;k+=(t.detail===3)+(t.base===3)}else if(all&&d<reach.base[0]){n++;k+=t.base===3}}return n?k/n:0};
   for(;;){alive();plan();run(0,true);const k=need();onprogress(k,crew.map(o=>o.tries+' '+o.at).join(' / '));if(k>=1&&!steps.length)break;await new Promise(f=>setTimeout(f,15))}furnish();far.update(x,z,0,true)},
  dispose(){for(const c of crew)c.w?.terminate()},
  /** lamps of the traffic lights: T = clock of the traffic, go lengths as in life.js */
  signals(T,GO=14){if(!props?.trafficLight.signal)return;for(const k of[0,1]){const on=props.trafficLight.signal[k][1].material.userData.on;if(!on)continue;const ew=k===1,p=T%36,t=ew?p:(p+18)%36,g=t<GO,am=t>=GO&&t<GO+2.4,ra=t>=34.4,m=t<GO-3||t<GO&&T*2%1<.5;on.value.set([!g&&!am?1:0,am||ra?1:0,g?1:0,t<GO?0:1,m?1:0])}}};
 models.at=q.at;models.bump=(x,z)=>api.bumps(x,z);return api}
