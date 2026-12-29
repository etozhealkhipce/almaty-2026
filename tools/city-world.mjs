// The whole city as the game has it, in node: centre + tiles + solids + street source + atlas, without a picture. For the tests.
//   const C = await loadCityWorld(); await C.go(x,z); C.follow(x,z)     tiles round a point; follow() is for a ride, call it now and then
//   C.ctx has W, at, gy, still, hit, city, solids, source, atlas as main.js makes them
import fs from 'node:fs';import zlib from 'node:zlib';import {gunzip,decodeHeight,decodeTile} from './city/decode.mjs';
import {createHeights} from '../src/city/height.js';import {createQuery} from '../src/city/query.js';import {raster,solidsOf,TILE} from '../src/city/sim.js';import {treesOf} from '../src/city/treelist.js';import {cropCentre} from '../src/city/centre.js';import {squareRaster} from '../src/square/ground.js';import {createAtlas,loadAtlas} from '../src/city/atlas.js';import {createCitySource} from '../src/city/street.js';import {joinSolids} from '../src/city/join.js';import {createStuff} from '../src/city/stuff.js';import {applySites} from '../src/landmarks/sites.js';import YARDS from '../src/city/yards.json' with {type:'json'};
import {createSolids,openFences,placeProps} from '../src/solids.js';
const P=f=>new URL('../public/'+f,import.meta.url),bin=n=>gunzip(fs.readFileSync(P('city/'+n)));
export async function loadCityWorld({start=null,moving=[],keep=60,reach=[360,540]}={}){
 const W0=JSON.parse(fs.readFileSync(P('world.json'))),sf=zlib.gunzipSync(fs.readFileSync(P('surface.bin'))),K=W0.rast,at0=(x,z)=>{const i=Math.floor((x-K.x)/K.R),j=Math.floor((z-K.z)/K.R);return i<0||j<0||i>=K.w||j>=K.h?9:sf[j*K.w+i]};
 W0.fences=openFences(W0,at0);const index=JSON.parse(fs.readFileSync(P('city/index.json'))),g=decodeHeight(await bin('height.bin')),hg=createHeights({W:g.W,H:g.H,x0:g.x0,z0:g.z0,cell:g.cell,h:g.h}),W=cropCentre(W0,index.centre),raster_=squareRaster(W.rast,sf),q=createQuery({hg,index,centre:{rect:index.centre,at:at0}});
 const have=new Set(index.tiles.map(t=>t[0]+'_'+t[1])),cache=new Map(),EMPTY={surfaces:[],lines:[],strips:[],houses:[],foreign:[],fences:[],gates:[],trees:[],lamps:[],zebras:[],junctions:[],stops:[]};
 async function sim(i,j){const k=i+'_'+j;let s=cache.get(k);if(s){cache.delete(k);cache.set(k,s);return s}const T=have.has(k)?applySites(decodeTile(await bin(`t/${k}.bin`)),i,j):{...EMPTY,surfaces:[{code:10,polys:[[[0,0,512,0,512,512,0,512]]]}]},o=solidsOf(T);
  s={raster:raster(T),D:o.D,cells:o.cells,I:o.I,ns:o.n,lines:T.lines,strips:T.strips,zebras:T.zebras,junctions:T.junctions,stops:T.stops,gates:T.gates,lamps:T.lamps,ntree:T.trees.length,trees:treesOf(T,hg,i*TILE,j*TILE)};cache.set(k,s);if(cache.size>keep)cache.delete(cache.keys().next().value);return s}
 let on=[],ver=0;const dist=(i,j,x,z)=>Math.hypot(Math.max(i*TILE-x,0,x-(i+1)*TILE),Math.max(j*TILE-z,0,z-(j+1)*TILE)),onsim=new Set();
 const city={q,index,hg,base:'./city/',data:{index,hg,streets:JSON.parse(fs.readFileSync(P('city/streets.json')))},still:q.still,at:q.old,gy:q.gy,slope:q.slope,hold:q.hold,onsim,loaded:()=>on,version:()=>ver,near:(x,z,r)=>on.filter(t=>dist(t.i,t.j,x,z)<r),fetchSim(i,j,done){sim(i,j).then(done)}};
 async function follow(x,z){let ch=false;for(const t of on)if(dist(t.i,t.j,x,z)>reach[1]){q.remove(t.i,t.j);on=on.filter(o=>o!==t);ch=true;for(const f of onsim)f(t,true)}
  for(let j=Math.floor((z-reach[0])/TILE);j<=(z+reach[0])/TILE;j++)for(let i=Math.floor((x-reach[0])/TILE);i<=(x+reach[0])/TILE;i++){const t=q.tile(i,j);if(t&&!t.ghost||dist(i,j,x,z)>reach[0]||i*TILE<q.bounds.x0||j*TILE<q.bounds.z0||(i+1)*TILE>q.bounds.x1||(j+1)*TILE>q.bounds.z1)continue;const s=q.add(i,j,await sim(i,j));on=[...on,s];ch=true;for(const f of onsim)f(s)}if(ch)ver++}
 Object.assign(city,await loadAtlas('',bin));
 const solids=createSolids(W,at0,{parked:[],moving,props:placeProps(W,at0),softBins:true});
 const source=createCitySource({city,W,start,yard:YARDS}),join=joinSolids({solids,q,source});W.gy=q.gy;
 const atlas=createAtlas({city,still:join.still,solids:join}),stuff=createStuff({city,solids:join,W});
 const go=async(x,z)=>{q.focus.y=null;await follow(x,z);source.update(x,z)};if(start)await go(start.x,start.z);
 return{W,W0,at0,city,q,hg,solids:join,source,atlas,stuff,go,follow,ctx:{W,at:q.old,gy:q.gy,still:join.still,hit:join.hit,city,atlas,solids:join}}}
