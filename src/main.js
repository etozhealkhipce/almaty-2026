import * as THREE from 'three';import {loadSky} from './sky.js';import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';import {Grade} from './grade.js';import {createContact} from './contact.js';
import {createLight,sunShadow,keepStill,setNearShadows,wx,look as air,setLook} from './light.js';import {createGround} from './ground.js';import {createBuildings} from './buildings.js';import {createMountains,readMountains} from './mountains.js';import {createTraffic,createFences,createMemorial,createPigeons,instanced} from './life.js';import {createCathedral} from './cathedral.js';import { createSolids, openFences, placeProps, level } from './solids.js';import {createQuality} from './quality.js';import {small,shrink,loosen,lighter,begin,thin,upload} from './small.js';import {startLevel,machine} from './level.js';import {createCensus,createStopwatch,table} from './census.js';import {createProps} from './vehicles.js';import {readCars} from './cars.js';
import {createFilm} from './film.js';import {createGarage} from './garage/choice.js';import {settle,pruneSettled} from './still.js';import {createLeaves} from './drive.js';import {rotate,JOINTS} from './physics-shared.js';import {startRiding} from './jolt/index.js';import {squareRaster} from './square/ground.js';import {cathedralRaster} from './cathedral-solid.js';import {dentTick} from './car-damage.js';import {createFx} from './fx.js';import {createWeather} from './weather.js';import {lampsIn} from './landmarks/sites.js';import {createWeatherFx} from './weather-fx.js';import {createCamera} from './camera.js';import {t as tr_} from './i18n.js';import {createBus} from './bus.js';import {createApp} from './app.js';import {createUI} from './ui/index.js';import {print} from './print.js';import {ask} from './ask.js';import {shadowRider,shadowBike} from './rider-lod.js';
import {loadCity,createCity,cropCentre,cropHouses,mergeBlocks,seat} from './city/index.js';import {loadAtlas,createAtlas} from './city/atlas.js';import {createCitySource} from './city/street.js';import {createCityLights} from './city/citylights.js';import {joinSolids} from './city/join.js';import {createStuff} from './city/stuff.js';import YARDS from './city/yards.json' with {type:'json'};
const $=i=>document.getElementById(i),q=new URLSearchParams(location.search);
// ---- loading: real shares of the work, and a pause for the page to paint between the heavy steps
let said=[0];addEventListener('lang',()=>load(...said));
const load=(p,t)=>{const b=$('lb'),l=$('lt');if(b)b.style.transform=`scaleX(${p})`;if(l&&!boot.broken)l.textContent=t?tr_(t):tr_('Загрузка')+` ${Math.round(p*100)}%`;said=[p,t];dispatchEvent(new CustomEvent('load:progress',{detail:p}))},tick=async p=>{load(p);await new Promise(f=>{requestAnimationFrame(()=>setTimeout(f));setTimeout(f,60)})};
// a start that broke: mostly the site was updated in between and a file of the old build is gone. What is done then, and the watch over a start that stands still: index.html
const fail=()=>boot.fail();addEventListener('unhandledrejection',fail);addEventListener('error',fail);addEventListener('city:gone',fail);load(.02);
// modules of the other owners: a broken one is left out and reported, the rest of the game goes on
const part_=(p,name)=>p.catch(e=>{console.error('module',name,e);return null});
const modules=Promise.all([import('./hero.js'),import('./rides.js')]),audio_=part_(import('./audio.js'),'audio');
// ?lite: tests on a machine without a GPU: a tenth of the trees, no shadows, no post, a tiny picture
const BENCH=q.has('bench')?await import('./bench.js'):null;let bench=null;// ?bench: he rides a fixed way by himself and shows the milliseconds
const TOUCH=document.documentElement.classList.contains('is-phone');// fingers instead of keys and mouse (src/ui/touch.js)
const STEP=TOUCH||q.get('gfx')==='phone'?lighter(q):0;// 1, 2 = the system closed the page during the last start: lighter still (src/small.js)
const lite=q.has('lite'),PR=lite&&!q.has('post')?.5:1.25,r=new THREE.WebGLRenderer({antialias:TOUCH&&!STEP/* it draws straight to the canvas, and the leaves need the samples; else the composer has its own */,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio,PR));r.setSize(innerWidth,innerHeight);r.shadowMap.enabled=!lite||q.has('shadow');r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1;/* only for ?lite, else src/grade.js */r.domElement.id='gl';r.domElement.style.background='#000';/* leaves with soft edges leave holes in the alpha of the picture: the grey of the page shone through every crown */document.body.prepend(r.domElement);
// phone, low, auto or high (src/level.js). SMALL: a phone, for it a part of the game is never loaded
const LEVEL=startLevel({q,phone:TOUCH,saved:(()=>{try{return JSON.parse(localStorage.getItem('almaty2026')||'null')?.set}catch{return null}})(),machine:()=>machine(r.getContext())}),SMALL=LEVEL.gfx==='phone',LOW=LEVEL.gfx==='low';if(SMALL){r.shadowMap.enabled=false;shrink(STEP);r.capabilities.maxTextureSize=Math.min(r.capabilities.maxTextureSize,small.most)/* three makes bigger pictures smaller by itself */}else if(LOW)loosen();const alive=SMALL&&TOUCH?begin(STEP):()=>{};
const physics_=SMALL?null:import('./physics.js');// 4.7 MB: asked for at once, used when the world stands
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.08,70000);scene.add(cam);
const pip=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const SZ={world:3.2e6,mount:2.15e5,surf:3.1e5,sky:8.4e4,cars:7.8e5,'height.bin':1.3e6,'far.bin':1.74e5,'graph.bin':1.7e6,'overview.bin':2.5e5},got={};const part=(k,n,all)=>{if(all)SZ[k]=Math.max(all,n);got[k]=Math.max(got[k]||0,n)/* asked for again: the bar waits */;let a=0,b=0;for(const q in SZ){a+=Math.min(got[q]||0,SZ[q]);b+=SZ[q]}load(.03+.42*a/b)};
const get=(u,k)=>ask(print(u),{on:(n,all)=>part(k,n,all)});
const files=[()=>get('./world.json','world').then(b=>b.text()).then(JSON.parse),()=>get('./mountains.bin','mount').then(b=>b.arrayBuffer()).then(readMountains),()=>get('./surface.bin','surf').then(b=>b.arrayBuffer()),()=>loadSky('./tex/',u=>get(u,'sky')),()=>loadCity('./city/',{file:get}),()=>loadAtlas('./city/',{file:get}),()=>get('./cars/cars.bin','cars').then(readCars)],inTurn=async L=>{const o=[];for(const f of L)o.push(await f());return o};
const [W0,mt,sf,hdr,data,nav,cars]=await(SMALL?inTurn(files)/* one unpacked file at a time */:Promise.all(files.map(f=>f())));
let sfb=new Uint8Array(sf);if(sfb[0]===31&&sfb[1]===139)sfb=new Uint8Array(await new Response(new Blob([sf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
// the hand-made centre keeps its own raster (at0) and its sheared plane; everything else is the streamed city
W0.pip=pip;const [sx,sz]=W0.slope,at0=(x,z)=>{const K=W0.rast,i=Math.floor((x-K.x)/K.R),j=Math.floor((z-K.z)/K.R);return i<0||j<0||i>=K.w||j>=K.h?9:sfb[j*K.w+i]};
W0.at=at0;W0.fences=openFences(W0,at0);const W=cropCentre(W0,data.index.centre);cathedralRaster(W.rast,sfb);squareRaster(W.rast,sfb);await tick(.46);const sun=createLight(scene,hdr,W,q);
const world=new THREE.Group();world.matrixAutoUpdate=false;world.matrix.set(1,0,0,0, sx,1,sz,0, 0,0,1,0, 0,0,0,1);world.matrixWorldNeedsUpdate=true;scene.add(world);
const M=createMountains(W,mt,sun);scene.add(M);
await tick(.5);const ground=createGround(W,SMALL?1200:undefined);await tick(.55);const houses=createBuildings(W);await tick(.6);cropHouses(houses,W,data.index.centre);mergeBlocks(houses);mergeBlocks(ground);const fences=createFences(W);world.add(ground,houses,fences);await tick(.64);
const mem=createMemorial(W);world.add(mem.group);const cath=createCathedral();world.add(cath);await tick(.66);
const P=createProps(),city=await createCity({renderer:r,cull:q.get('cull')!=='0',W,centreAt:at0,ground,houses,mountains:M,props:P,data,level:LEVEL.gfx,...(SMALL&&{workers:1,reach:small.reach})});for(const o of[world,M])thin(o);scene.add(city.group);Object.assign(city,nav);const cityLights=createCityLights({roads:nav.roads,names:data.streets,boxes:data.far,y:data.hg.y});scene.add(cityLights.points);await tick(.7);
// the known places of the town: own models instead of baked houses (src/landmarks), built in a worker when he comes near
let land=null;const landReady=part_(import('./landmarks/index.js'),'landmarks').then(m=>{if(!m)return;land=m.createLandmarks({gy:city.gy,renderer:r,scene,cam,level:SMALL?.4:lite||LOW?.6:1});settle(land.group);land.group.userData.still=true;scene.add(land.group);city.landmarks=land;const tv=M.children.find(o=>o.geometry?.type==='LatheGeometry');if(tv)tv.visible=false;/* the real one is a landmark */});
// what moves stands in `flat`, a group without a matrix, and gets the height of its own place; the fixed things of the centre stay in the sheared `world`
const flat=new THREE.Group();scene.add(flat);const at=city.at,gy=city.gy;W.gy=gy;W.bumps=city.bumps;W.seat=(a,o)=>seat(city.q,a,1,o);
// where he begins: the address line, the saved place, or a new street of the city
const atlas=createAtlas({city,still:(x,z)=>still(x,z)}),DEF={x:-100,z:.5,a:-Math.PI/2};
const from=(()=>{if(BENCH)return BENCH.START;if(q.has('x'))return{x:+q.get('x'),z:+q.get('z'),a:-(+q.get('h')||0)*Math.PI/180};if(q.has('shot'))return DEF;try{const a=JSON.parse(localStorage.getItem('almaty2026')||'null')?.at;if(a&&Number.isFinite(a.x+a.z))return a}catch{}return DEF})();
let was=[-1,0];await city.ready(from.x,from.z,{r:260,onprogress:(k,at)=>{load(.7+.08*k);if(k!==was[0])was=[k,performance.now()];else if(performance.now()-was[1]>12e3){const l=$('lt');if(l&&!boot.broken)l.textContent+=` · ${at}`}/* stuck: say where, a picture of the screen then tells the reason */}});await Promise.race([landReady.then(()=>land?.ready(from.x,from.z)),new Promise(f=>setTimeout(f,6000))]);city.q.focus.y=from.y??null;
const source=createCitySource({city,W,start:from,yard:YARDS});source.update(from.x,from.z);await tick(.79);
const lods=[],put=(p,l,o)=>{if(!l.length)return null;const i=instanced(p,l,W.slope,o);lods.push(i);world.add(i.group);return i};put(P.lamp,W.lamps);
const spots=placeProps(W,at0);put(P.bench,spots.bench,{far:120});const binLod=put(P.bin,spots.bin,{far:90});put(P.trafficLight,spots.light);
if(W.overheadEW?.length)put(P.trafficLight.overhead(),W.overheadEW,{near:240,far:240,radius:7});
const tr=createTraffic(W,cars,(x,z)=>at(x,z)!==1,at,{source,...(SMALL?{count:small.cars,people:small.people,detail:null}:LOW&&{count:40,people:56})});flat.add(tr.group);thin(tr.fleet.group);const pg=createPigeons(-52,2,SMALL?24:undefined);world.add(pg.group);
// wet leaves: slippery, so they have to be seen
const leaves=createLeaves(W,at0);{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let s=11;const R=()=>(s=s*16807%2147483647)/2147483647,COL=['#b8862b','#9c5a1e','#c9a23c','#7d4a1c','#a8761f','#6f5a22'];
 for(let i=0;i<260;i++){const a=R()*6.283,d=Math.sqrt(R())*112,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,l=7+R()*9;g.save();g.translate(x,y);g.rotate(R()*6.283);g.fillStyle=COL[R()*COL.length|0];g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-l*.75,l,0);g.quadraticCurveTo(0,l*.75,-l,0);g.fill();g.restore()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,alphaTest:.45,roughness:.3,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),leaves.list.length),o=new THREE.Object3D();
 leaves.list.forEach((p,i)=>{o.position.set(p[0],(at0(p[0],p[1])===1?.006:.146),p[1]);o.rotation.y=p[3];o.scale.setScalar(p[2]);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.receiveShadow=true;m.computeBoundingSphere();m.frustumCulled=false;world.add(m);leaves.mesh=m}
await tick(.82);
// ---- post: colour + depth AO in one pass, then bloom and output
// Low keeps colour grading without allocating multisampled HDR colour and depth buffers.
const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:LOW||lite&&!q.has('post')?0:4});rt.depthTexture=new THREE.DepthTexture(4,4,THREE.FloatType);
const comp=new EffectComposer(r,rt),scenePass=new RenderPass(scene,cam);comp.addPass(scenePass);const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.045,.4,2.2);comp.addPass(bloom);bloom.enabled=!lite||q.has('post');const grade=new Grade(cam,bloom);comp.addPass(grade);
const size=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);comp.setPixelRatio(r.getPixelRatio());comp.setSize(innerWidth,innerHeight)};addEventListener('resize',size);size();

// ================= the game =================
const [mHero,mRides]=await modules,mAudio=await Promise.race([audio_,new Promise(f=>setTimeout(f,1e4))]);// everything else is there: ten seconds more, then without sound
const {createPlayer,SPEC}=await import('./drive.js');
const bus=createBus(),hand=createSolids(W,at0,{parked:[],moving:tr.moving,props:placeProps(W,at0),softBins:true}),solids=joinSolids({solids:hand,q:city.q,source});city.relief.centre?.things(hand);/* what stands on a lawn stands level */
function still(x,z){return solids.still(x,z)}const hit=solids.hit;
// slippery leaves of the tiles; the leaves are drawn with a second mesh of the same picture
const stuff=createStuff({city,solids,hand:leaves,W});{const m=new THREE.InstancedMesh(leaves.mesh.geometry,leaves.mesh.material,500);m.count=0;m.receiveShadow=true;m.frustumCulled=false;m.name='leaf patches';flat.add(m);leaves.far=m}
let stuffV=-1,lfx=1e9,lfz=0;const lfm=new THREE.Object3D();function litter(x,z){stuff.update(x,z);if(stuff.ver===stuffV&&Math.hypot(x-lfx,z-lfz)<30)return;stuffV=stuff.ver;lfx=x;lfz=z;const L=stuff.patches(x,z),m=leaves.far;
 for(let i=0;i<L.length;i++){const p=L[i];lfm.position.set(p[0],p[4]===1?.006:.146,p[1]);lfm.rotation.y=p[3];lfm.scale.setScalar(p[2]);lfm.updateMatrix();W.seat(lfm.matrix.elements,0);m.setMatrixAt(i,lfm.matrix)}m.count=L.length;m.instanceMatrix.needsUpdate=true}
const logged=new Set(),safe=(n,f)=>{try{return f()}catch(e){if(!logged.has(n)){logged.add(n);console.error('module',n,e)}return null}};
const lists=[tr.moving,tr.parked];
// one physics world for everybody (src/physics.js): crashes, things that fly, cars and the bike as things that push. A phone goes without: he falls by the recorded movement and is back in the saddle
await tick(.825);const physics=SMALL?null:await(await physics_).createPhysics({W,at,gy,solids,parked:tr.parked,relief:city.bumps,rub:(x,z)=>{const s=at(x,z),n=s===1?'road':s===2?'paving':s===3?'ditch':'grass';return(n==='grass'?1.4:n==='ditch'?1.6:1)*(ctx.weather?.grip?.(n)??1)}});
// the joints of the rider as drawn, in the flat world: where a thrown body starts from
let joints_=null;const flat_=Object.fromEntries(JOINTS.map(n=>[n,[0,0,0]]));
function riderPose(){const h=ctx.hero;if(!h?.joints)return null;joints_=h.joints(joints_||undefined);for(const n of JOINTS){const v=joints_[n],o=flat_[n];if(!v)return null;o[0]=v.x;o[1]=v.y-gy(v.x,v.z);o[2]=v.z}flat_.bones=h.turns?.(flat_.bones);return flat_}
const player=createPlayer({at,hit,info:solids.info,gy,ramps:solids.ramps,bounds:city.q.bounds,hold:city.hold,weather:s=>ctx.weather?.grip?.(s),bus,people:()=>tr.people.list,cars:()=>lists,bins:spots.bin,leaves:stuff.on,physics,pose:riderPose,rise:{gather:(d,free,first)=>ctx.hero?.gather?.(d,free,first)??false,go:d=>ctx.hero?.rise?.(d)},relief:city.bumps});if(TOUCH)player.quick=true;// after a fall he is in the saddle again by himself: there is no F and no R
const riding_=SMALL?{ready:false,update(){}}:startRiding({player,W,city});// the engine under the wheels, src/jolt: comes behind the start screen
/** where a bone of his is, for the action camera: {x,y,z; sx,up,ah the same from the foot of the frame, metres to the right, up, ahead; fy how steeply the frame climbs; roll + to the left; m its matrix} */
const boneAt=(n,o)=>{const h=ctx.hero,b=h?.bones?.find(b=>b.name===n);if(!b)return null;b.updateWorldMatrix(true,false);const e=b.matrixWorld.elements,g=h.group.matrixWorld.elements,x=(o.x=e[12])-g[12],y=(o.y=e[13])-g[13],z=(o.z=e[14])-g[14];o.sx=x*g[0]+y*g[1]+z*g[2];o.up=x*g[4]+y*g[5]+z*g[6];o.ah=-(x*g[8]+y*g[9]+z*g[10]);o.fy=-g[9];o.roll=Math.asin(Math.max(-1,Math.min(1,g[1])));o.m=g;return o};
const film=createFilm({player,cam,clock:()=>ctx.app.state.clock});
const camera=createCamera({cam,view:solids.view,itemsIn:solids.itemsIn,cars:solids.cars,canopy:solids.canopy,gy,player,bus,bone:boneAt});
/** W A S D or the arrows, Shift = out of the saddle, Space: a tap = hop, held = back brake, Q held = on the back wheel, F = on and off, C = camera, V = first person, B = action camera,
 *  H or the left mouse button = bell, G or the right one = look behind, M = map, Esc = menu. input.press('KeyF') / input.release(code) act as a key. */
const keys={},input={keys,hop:false,space:false,wheelie:false,skip:false,throttle:0,brake:0,steer:0,boost:false,run:false,mx:0,mz:0,/* the fingers: x right, y forward, -1 … 1, hop = steps that Space is still held */pad:{x:0,y:0,hop:0},
 press:code=>press(code,true),release:code=>press(code,false),look:(dx,dy)=>camera.look(dx,dy)};
const ctx={THREE,W,at,gy,hit,still,scene,world:flat,centre:world,city,atlas,source,startAt:q.has('shot')?null:from,cam,keys,q,bus,tr,player,physics,solids,hero:null,app:null,ui:null,audio:null,T:0,input,camera};
physics?.focus(from.x,from.z);
const app=ctx.app=createApp(ctx);Object.assign(app.state.set,LEVEL);bench=BENCH?.createBench({ctx,r,busy:()=>moving_>0,census:()=>census(),pause:v=>{G_.pause=v}});
ctx.weather=createWeather(ctx,{hour:q.has('hour')?+q.get('hour'):null});if(tr.people)tr.people.weather=ctx.weather.state;if(q.has('weather'))ctx.weather.set(q.get('weather'),Infinity,{snap:true,hold:true});
player.place(from.x,from.z,from.a);camera.reset();
// ---- the bike and the rider on the screen
const rig=new THREE.Group(),man=new THREE.Group();rig.rotation.order='YXZ';man.rotation.order='YXZ';scene.add(rig,man);
// what stands still throws its far shadow out of a store (light.js)
for(const o of[world,M,city.group])o.userData.still=true;if(q.get('still')!=='0'&&!SMALL)keepStill(scene,r,{of:[rig,man],up:()=>player.y},[pg.group]);
const emptyGroup=()=>new THREE.Group();
await tick(.83);// the bar is painted before the second and a half that the hero takes
ctx.hero=await hrm()||{group:emptyGroup(),update(){},play(){},stop(){},hand:()=>new THREE.Vector3()};
async function hrm(){try{return mHero&&await mHero.createHeroAsync()}catch(e){console.error('module hero',e);return null}}
let model=null,kindShown='',upShown='',upRef=null;
const stable=new Map();// bicycles that were built once stay
function setModel(kind,up,pack=null){if(kind===kindShown&&up===upRef)return;upRef=up;const key=JSON.stringify(up||{});if(kind===kindShown&&key===upShown)return;
 if(model&&kind===kindShown){upShown=key;safe('rides.set',()=>model.set(up||{}));return}
 if(model)rig.remove(model.group);kindShown=kind;upShown=key;model=stable.get(kind);if(model)safe('rides.set',()=>model.set(up||{}));else{model=mRides&&safe('rides',()=>mRides.createRideModel(kind,up||{},pack));if(model)stable.set(kind,model)}model??={group:emptyGroup(),grips:{},set(){},update(){}};
 if(model.group)shadowBike(model.group);rig.add(model.group);player.setKind(kind,up)}
setModel('bike',{});ctx.hero.set?.({outfit:'jersey',helmet:'bike'});shadowRider(ctx.hero.group);man.add(ctx.hero.group);
// he goes on where he stopped; a new game begins on a random street
// a jump into a part of the city that is not loaded: dark for a moment, the game stands still until the ground is there
let moving_=0;const there=to=>{city.q.focus.y=to.y??null;source.update(to.x,to.z);physics?.focus(to.x,to.z);player.place(to.x,to.z,to.a);camera.reset();grade.fresh=true};
const putAt=async to=>{if(!to)return;const n=++moving_;if([[0,0],[90,0],[-90,0],[0,90],[0,-90]].every(([a,b])=>city.q.ready(to.x+a,to.z+b))){there(to);moving_=0;return}
 const c=r.domElement;c.style.transition='opacity .18s';c.style.opacity=0;there(to);/* at once, so that a save in this second has the new place; again when the ground is there */try{await city.ready(to.x,to.z,{r:260});if(n===moving_)there(to)}finally{if(n===moving_){moving_=0;c.style.opacity=''}}};bus.on('game:place',putAt);
addEventListener('pagehide',()=>{if(on)safe('save',()=>app.save())});
// Background models need the same output colour space as the city pass.
// Warm the buffer Low actually renders into, rather than allocating the unused second one.
const postTarget=()=>LOW?comp.readBuffer:comp.renderTarget1;
const sceneTarget=()=>SMALL||lite&&!q.has('post')?null:postTarget();
scene.userData.warmModels=(camera,...meshes)=>{
 const old=r.getRenderTarget();
 try{
  r.setRenderTarget(sceneTarget());
  const n0=r.info.programs?.length||0,jobs=meshes.map(m=>r.compileAsync(m,camera,scene));
  // Program count before and after: new programs added by background models (console only).
  return Promise.race([Promise.all(jobs),new Promise(f=>setTimeout(f,6000))]).then(()=>console.info('[programs] background models: '+n0+' -> '+(r.info.programs?.length||0)));
 }finally{r.setRenderTarget(old)} // Restore before waiting, as in warmScene.
};
cath.userData.near?.prepare(r,(mesh,shadow)=>{
 const old=r.getRenderTarget(),fog=scene.fog;
 try{r.setRenderTarget(shadow?postTarget():sceneTarget());if(shadow)scene.fog=null;return r.compileAsync(mesh,cam,scene)}
 finally{scene.fog=fog;r.setRenderTarget(old)}
});
// which bicycle, which kit: src/garage. A saved choice comes in behind the start screen
ctx.garage=createGarage({ctx,r,scene,cam,target:sceneTarget,use:(k,u,p)=>{player.upgrades=u;setModel(k,u,p);show(0)},bones:36,view:(x,z)=>solids.view(x,z),solid:(x,z)=>!!solids.hit(x,z)});
ctx.ui=createUI(ctx);
ctx.audio=(mAudio&&safe('audio',()=>mAudio.createAudio(ctx)))||{start(){},update(){}};
if(physics)physics.poses=safe('hero.fallPoses',()=>ctx.hero.fallPoses?.())||null;
const hero=ctx.hero,anim=(n,o)=>safe('hero.play',()=>hero.play(n,o));
let told=false;bus.on('thrown',()=>{safe('hero.stop',()=>hero.stop());anim('fall');if(!told&&!TOUCH){told=true;bus.emit('toast',{text:'R: сразу на велосипед, F: дойти до него'})}});bus.on('drive:getup',()=>anim('getup'));// a blow he takes in the saddle: the trunk goes on the way he was riding, a mirror turns the shoulder it catches
bus.on('hitCar',e=>{const p=player;if(p.base!=='ride'||!hero.impulse)return;const c=e.car,rx=Math.cos(p.a),rz=-Math.sin(p.a),side=c?Math.sign((c.x-p.x)*rx+(c.z-p.z)*rz)||1:0,k=Math.min(1.3,(e.speed||0)/9);safe('hero.impulse',()=>e.mirror?hero.impulse(Math.sin(p.a)-rx*side*.5,Math.cos(p.a)-rz*side*.5,.35+k*.5,side):hero.impulse(-Math.sin(p.a),-Math.cos(p.a),.3+k*.7))});bus.on('up',()=>safe('hero.stop',()=>hero.stop('fall')));
// after a fall the bike springs up under him: the picture swings over from where it lay
const riseP=new THREE.Vector3(),riseQ=new THREE.Quaternion();
bus.on('mount',e=>{if(e.quick){riseP.copy(rig.position);riseQ.copy(rig.quaternion)}else anim('mount',e)});bus.on('drive:pickup',()=>{riseP.copy(rig.position);riseQ.copy(rig.quaternion)});bus.on('drive:vault',()=>anim('vault'));
bus.on('dismount',e=>anim('dismount',e));
// the people hear the bell, and start when he touches them or shaves past
bus.on('horn',()=>{tr.people?.sim.ring();tr.sim?.heed(player.x,player.z,-Math.sin(player.a),-Math.cos(player.a))});bus.on('hitPerson',e=>tr.people?.sim.startle(e.p,1));bus.on('nearMiss',e=>{if(e.p&&e.d<.8)tr.people?.sim.startle(e.p,.6)});
const gone=new THREE.Matrix4().makeTranslation(0,-1e4,0),mm=new THREE.Matrix4();
bus.on('hitProp',e=>{if(e.type==='bin'&&binLod&&e.i!==undefined)binLod.set(e.i,gone)});
bus.on('drive:binBack',e=>{const b=spots.bin[e.i];if(b&&binLod)binLod.set(e.i,mm.makeRotationY(b[2]||0).setPosition(b[0],.13,b[1]))});

// ---- input
let on=false;
function press(code,down){
 if(!!keys[code]===down)return;keys[code]=down?1:0;bus.emit('key',{code,down});
 if(!down||!on||ctx.ui.blocking||ctx.ui.paused)return;
 if(code==='KeyR'){if(player.reset())safe('hero.stop',()=>hero.stop());return}
 if(player.mode==='ragdoll'){if(code==='KeyW'||code==='ArrowUp'||code==='Space'||code==='KeyF')input.skip=true;return}
 if(code==='KeyF'){if(player.base==='ride')player.dismount();else player.mount()}
 else if(code==='KeyC')camera.cycle();else if(code==='KeyV')camera.first();else if(code==='KeyB'&&!SMALL)camera.action();
 else if(player.mode!=='busy'){
  if(code==='KeyH'){bus.emit('horn',{x:player.x,z:player.z});anim('horn');}}}
const OWN=/^(Arrow|Space|Tab|Key[WASDFCVHGMQ]|Shift)/;
// with Ctrl held the browser wants W, S and D for itself. S and D can be taken from it, Ctrl+W cannot: it asks before it closes the tab
addEventListener('beforeunload',e=>{if(on&&(keys.ControlLeft||keys.ControlRight))e.preventDefault()});
addEventListener('keydown',e=>{if(e.metaKey||e.altKey||e.ctrlKey&&(!on||ctx.ui.blocking||ctx.ui.paused||!OWN.test(e.code)))return;if(on&&OWN.test(e.code))e.preventDefault();if(!e.repeat)press(e.code,true)});
addEventListener('keyup',e=>press(e.code,false));
const calm=()=>{for(const k in keys)if(keys[k])press(k,false);drag=null;behind=false};addEventListener('blur',calm);document.addEventListener('visibilitychange',calm);
// mouse: pointer lock after a click, dragging where the lock is not available
let drag=null,ownUnlock=false,behind=false,lockAt=-1e9;const canvas=r.domElement,locked=()=>document.pointerLockElement===canvas;
// the mouse turns the camera without a button: it is captured at the start and again by the first key or click after a menu
const pointing=()=>ctx.ui.blocking||ctx.ui.paused||!!bench;
const wantLock=()=>{const n=performance.now();if(TOUCH||!on||locked()||q.has('nolock')||pointing()||n-lockAt<300)return;lockAt=n;try{canvas.requestPointerLock()?.catch?.(()=>{})}catch{}};
for(const n of['keydown','click'])addEventListener(n,()=>setTimeout(wantLock,30));
canvas.addEventListener('contextmenu',e=>e.preventDefault());
// the right button looks behind while it is held; with the pointer captured the left one is the horn
canvas.addEventListener('pointerdown',e=>{if(!on)return;if(e.button===2){behind=true;return}if(locked()){if(e.button===0){press('KeyH',true);press('KeyH',false)}return}drag={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,at:performance.now()};try{canvas.setPointerCapture(e.pointerId)}catch{}
 if(!TOUCH&&!pointing()&&!q.has('nolock'))try{canvas.requestPointerLock()?.catch?.(()=>{})}catch{}});
canvas.addEventListener('pointermove',e=>{if(locked()){camera.look(e.movementX,e.movementY);return}if(!drag&&!pointing()){camera.look(e.movementX,e.movementY);return}/* the browser refused the capture: still no button needed */if(!drag||drag.id!==e.pointerId)return;camera.look(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY});
// no lock (?nolock, or the browser refused): a short still click is the horn too
addEventListener('pointerup',e=>{if(e.button===2)behind=false;});
const drop=e=>{if(!drag||drag.id!==e.pointerId)return;if(e.type==='pointerup'&&e.button===0&&!locked()&&q.has('nolock')&&performance.now()-drag.at<250&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6){press('KeyH',true);press('KeyH',false)}drag=null};for(const n of['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,drop);
// Esc with a locked pointer never reaches the page: pass it on, so that the pause opens
document.addEventListener('pointerlockchange',()=>{if(!locked()){if(!ownUnlock&&on&&!ctx.ui.blocking&&document.hasFocus()){press('Escape',true);press('Escape',false)}ownUnlock=false}});
function controls(){
 const free=on&&!ctx.ui.blocking,pad=input.pad,k=c=>keys[c]?1:0;
 let x=free?Math.max(-1,Math.min(1,k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft')+pad.x)):0,y=free?Math.max(-1,Math.min(1,k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown')+(player.base==='foot'?pad.y:0))):0;
 input.throttle=Math.max(0,y);input.brake=Math.max(0,-y);input.steer=-x;
 input.boost=input.run=free&&!!(keys.ShiftLeft||keys.ShiftRight);input.space=free&&!!(keys.Space||pad.hop>0&&pad.hop--);input.wheelie=free&&!!keys.KeyQ;
 input.hop&&=free;camera.back=free&&(behind||!!keys.KeyG);
 const ya=camera.yaw,fx=-Math.sin(ya),fz=-Math.cos(ya);let mx=fx*y-fz*x,mz=fz*y+fx*x;const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}input.mx=mx;input.mz=mz}

// ---- picture of the player
const heroState={mode:'ride',speed:0,steer:0,lean:0,brake:0,ride:null,
 // for the hero's poses: height and seconds in the air, upward speed, angles of the tricks, 0..1 of the slide, looking behind, 0..1 of a vault, 1 → 0 while he springs back on
 air:0,airT:0,vy:0,wheelie:0,stoppie:0,drift:0,slip:0,bump:0,back:0,vault:0,rise:0,pitch:0},rideState={speed:0,steer:0,brake:0,lights:false,crank:0};
const move_=[0,0];
function show(dt){
 setModel(player.kind,player.upgrades);// game calls player.setKind; the picture follows
 const p=player,base=p.base,riding=base==='ride',b=p.bike;
 if(riding){// on its nose it turns about the front wheel, in the air about the middle of him and the machine
   const wb=SPEC[p.kind].wb;airK+=((p.air>0?1:0)-airK)*(1-Math.exp(-(p.air>0?9:16)*dt));const s=Math.sin(p.hopPitch),c=Math.cos(p.hopPitch),f=airK*(wb/2*(1-c)+.75*s)+wb*(1-Math.cos(p.stoppie)),u=airK*(.75*(1-c)-wb/2*s)+Math.sin(p.stoppie)*wb;
   rig.position.set(p.x-Math.sin(p.a)*f,gy(p.x,p.z)+p.y+p.air+u+(p.bump>.02?Math.sin(ctx.T*46)*p.bump*.018:0),p.z-Math.cos(p.a)*f);rig.rotation.set(p.pitch,p.a,p.lean);if(p.pose)rig.position.copy(p.pose);// both tyres on the drawn ground, seatPose in drive.js
   if(p.rise>0&&riseP.distanceToSquared(rig.position)<90){const k=p.rise*p.rise*(3-2*p.rise);rig.position.lerp(riseP,k);rig.position.y+=Math.sin(Math.PI*k)*.3;rig.quaternion.slerp(riseQ,k)}
   if(hero.group.parent!==rig){rig.add(hero.group);hero.group.position.set(0,0,0);hero.group.rotation.set(0,0,0)}}
 else{if(b.c){// thrown: it lies the way the physics body lies; its origin is half a metre above the wheels' contact
    rotate(b.quat,0,-.48,SPEC[p.kind].wb/2,off_);rig.quaternion.copy(b.quat);rig.position.set(b.c.x+off_.x,b.c.y+off_.y+gy(b.c.x,b.c.z),b.c.z+off_.z)}
   else{const s=city.slope(b.x,b.z,sl_),g=-Math.sin(b.a)*s[0]-Math.cos(b.a)*s[1];rig.position.set(b.x,gy(b.x,b.z)+b.y+(Math.abs(b.lean)>.8?.08:0),b.z);rig.rotation.set(Math.atan(g),b.a,b.lean);const o=b.down&&!b.lift?null:p.poseOf?.(b);if(o){rig.position.copy(o);rig.rotation.x=o.pitch}if(b.lift&&b.lift.set<1&&riseP.distanceToSquared(rig.position)<4){const k=1-b.lift.set*b.lift.set*(3-2*b.lift.set);rig.position.lerp(riseP,k);rig.quaternion.slerp(riseQ,k)}/* from how it has come to lie */}
   if(hero.group.parent!==man){man.add(hero.group);hero.group.position.set(0,0,0);hero.group.rotation.set(0,0,0)}
   if(base==='ragdoll'){const s=p.rag;
     // flying, the bones follow the body wherever the group is; getting up, it stands where the clip expects him
     const h=s.up?s.heading:p.a,x=s.up?s.at?s.at.x:s.x-Math.sin(h)*.33:s.x,z=s.up?s.at?s.at.z:s.z-Math.cos(h)*.33:s.z;man.position.set(x,ragFloor(x,z),z);man.rotation.set(0,h,0)}
   else{man.position.set(p.x,gy(p.x,p.z)+p.y+p.air,p.z);man.rotation.set(0,p.a,0)}}
 rig.visible=true;man.visible=!riding;hero.group.visible=!(camera.fp&&!camera.act&&base!=='ragdoll');film.update(hero,camera.lens?camera.back?2:1:0,dt);
 const moving=riding?p.v:0;rideState.speed=moving;rideState.steer=p.steer;rideState.brake=p.brake;rideState.lights=!!p.upgrades.lights||ctx.weather.state.night>.4;rideState.crank=p.crank;safe('rides.update',()=>model.update(dt,rideState));
 heroState.mode=p.mode;heroState.doll=base==='ragdoll'&&!p.rag.up?p.rag.doll:null;heroState.speed=base==='ragdoll'?0:p.v;heroState.steer=p.steer;heroState.lean=p.lean-p.rock;heroState.wish=p.wish;heroState.boost=p.boost;heroState.rough=p.rough;heroState.ahead=p.ahead;heroState.calm=p.calm;heroState.surge=p.surge;heroState.tired=p.tired;heroState.breath=p.breath;heroState.upset=p.upset;heroState.crouch=p.crouch;heroState.trick=p.trick;heroState.lift=base==='foot'?p.bike.lift:null;heroState.brake=p.brake;heroState.throttle=p.throttle;heroState.ride=model;heroState.air=p.air;heroState.airT=p.airT;heroState.vy=p.vy;heroState.wheelie=p.wheelie;heroState.stoppie=p.stoppie;heroState.drift=p.drift;heroState.slip=p.slip;heroState.bump=p.bump;heroState.back=riding&&camera.back?1:0;heroState.vault=p.vault;heroState.rise=p.rise;heroState.pitch=p.pitch;heroState.ground=ragFloor;if(base==='foot'){move_[0]=p.wx||0;move_[1]=p.wz||0;heroState.move=move_}else heroState.move=null;heroState.pace=p.pace;heroState.view=camera.yaw;heroState.look=lookAt_();heroState.impact=impact(p);safe('hero.update',()=>hero.update(dt,heroState))}

const off_={x:0,y:0,z:0},sl_=[0,0];let airK=0;
const ragFloor=(x,z)=>{const l=level(at(x,z));return gy(x,z)+l+(l>.1?city.bumps(x,z):0)+solids.ramps.h(x,z)};

// ---- what he looks at: a car hooting behind
{/* the traffic's voice: one honk per 1.5 s for the whole street, nothing farther than 60 m */let last=-9,lastS=-9;const near=c=>Math.hypot(c.x-player.x,c.z-player.z)<60,now=()=>performance.now()/1e3;
 tr.sim.on.honk=(c,why)=>{const t=now();if(!c||t-last<(why==='me'?1.5:6)||!near(c))return;last=t;bus.emit('street:honk',{car:c,x:c.x,z:c.z})};
 tr.sim.on.screech=c=>{const t=now();if(!c||t-lastS<1||!near(c))return;lastS=t;bus.emit('audio:play',{id:'rub',x:c.x,z:c.z,gain:.9,rate:1.7})};
 tr.sim.on.bump=c=>{if(c&&near(c))bus.emit('audio:play',{id:'body',x:c.x,z:c.z,gain:.9,rate:.8})}}
const lookP=[0,0,0],look={o:null,h:0,rank:9,since:-9};let honker=null,honkT=-9;
bus.on('street:honk',e=>{const c=e?.car;if(!c)return;const dx=c.x-player.x,dz=c.z-player.z;if(dx*-Math.sin(player.a)+dz*-Math.cos(player.a)<-1&&dx*dx+dz*dz<324){honker=c;honkT=ctx.T}});
const near_=(o,r)=>o&&o.live!==false&&(o.x-player.x)**2+(o.z-player.z)**2<r*r;
function lookAt_(){
 if(player.base==='ragdoll'){look.o=null;return null}
 let o=null,h=1.55,rank=9;
 if(!o&&ctx.T-honkT<2.2&&near_(honker,20)){o=honker;h=1.3;rank=3}
 // a target is held for a second and a half before anything else takes its place
 const keep=look.o&&ctx.T-look.since<1.5&&near_(look.o,35);
 if(!keep&&o!==look.o){look.o=o;look.h=h;look.rank=rank;look.since=ctx.T}
 const t=look.o;if(!t)return null;lookP[0]=t.x;lookP[1]=ragFloor(t.x,t.z)+look.h;lookP[2]=t.z;return lookP}
// seconds until he meets what is straight ahead, or null (a ray from just past the front wheel)
const from_=[0,0,0],dir_=[0,0,0];
function impact(p){
 if(!physics||p.base!=='ride'||p.v<2.5)return null;const fx=-Math.sin(p.a),fz=-Math.cos(p.a),s=SPEC[p.kind].wb+.45;
 from_[0]=p.x+fx*s;from_[1]=p.y+.75;from_[2]=p.z+fz*s;dir_[0]=fx;dir_[2]=fz;
 const h=physics.ray(from_,dir_,p.v*1.2);return h&&h.kind!=='ragdoll'?h.toi/p.v:null}

// ---- what pushes the loose things: cars near him, the bike, his legs
const boxes=[[],[],[],[]],used=[0,0,0,0];let bikeK=null,legs=null;
const yq={x:0,y:0,z:0,w:1},yaw=a=>{yq.y=Math.sin(a/2);yq.w=Math.cos(a/2);return yq};
function movers(){
 if(!physics)return;const p=player;used.fill(0);
 for(const c of tr.moving){if(c.live===false||Math.abs(c.x-p.x)>30||Math.abs(c.z-p.z)>30)continue;const t=c.ty,l=boxes[t]??=[],k=used[t]=(used[t]||0)+1;
  const b=l[k-1]??=physics.kinematic({shape:'car',size:t});b.move(c.x,0,c.z,yaw(Math.atan2(-c.ux,-c.uz)))}
 for(let t=0;t<boxes.length;t++){const l=boxes[t];if(l)for(let i=used[t]||0;i<l.length;i++)l[i].move(0,-50-t*3,i*8)}
 // the bike is solid while it is ridden or parked; thrown, it is a body of its own
 bikeK??=physics.kinematic({shape:'bike'});const wb=SPEC[p.kind].wb;
 if(p.base==='ride')bikeK.move(p.x-Math.sin(p.a)*wb/2,p.y+p.air+.5,p.z-Math.cos(p.a)*wb/2,yaw(p.a));
 else if(!p.bike.c&&!p.bike.down)bikeK.move(p.bike.x-Math.sin(p.bike.a)*wb/2,p.bike.y+.5,p.bike.z-Math.cos(p.bike.a)*wb/2,yaw(p.bike.a));
 else bikeK.move(0,-60,0);
 legs??=physics.kinematic({shape:'capsule',size:[.22,1.6]});
 if(p.base==='foot')legs.move(p.x,p.y+p.air+.85,p.z);else legs.move(0,-70,0)}

// ---- the loop
let T=0,last=performance.now(),fr=0,acc=0,fps=0;
const me={x:0,z:0,a:0,v:0};// for the traffic and the people: who is in the way
function step(dt){controls();bench?.ride(dt);dt*=player.timeScale;T+=dt;ctx.T=T;
 riding_.update();if(on)player.step(dt,input);else player.step(dt,{});input.hop=input.skip=false;
 safe('app',()=>app.update(dt));safe('weather',()=>ctx.weather.update(dt));
 const ride=player.base==='ride',off=ride?1.1:0;me.x=player.x-Math.sin(player.a)*off;me.z=player.z-Math.cos(player.a)*off;me.a=player.a;me.v=player.base==='ragdoll'?0:player.v;me.skid=ride&&!player.air?player.skid||0:0;
 tr.update(dt,me);pg.update(dt,me,cam);mem.update(T);
 // the physics takes one step a frame, in the same (possibly slowed) time as everything else
 if(physics){physics.focus(player.x,player.z);safe('movers',movers);safe('physics',()=>physics.step(dt))}
 show(dt);safe('fx',()=>fx.update(dt));camera.update(dt);if(dt>0)safe('weather.fx',()=>wxFx.update(dt))}
const fx=createFx({r,scene,cam,player,bus,floor:ragFloor,spec:SPEC}),wxFx=createWeatherFx(ctx,ctx.weather,{lamps:(x0,z0,x1,z1,put)=>{for(const l of W.lamps)if(l[0]>x0&&l[0]<x1&&l[1]>z0&&l[1]<z1)put(l[0],l[1],l[2]||0,!!l[3]);
 for(const t of city.near((x0+x1)/2,(z0+z1)/2,300))for(const l of t.lamps){const x=l[0]+t.X,z=l[1]+t.Z;if(x>x0&&x<x1&&z>z0&&z<z1)put(x,z,-l[2],!!l[3])}lampsIn(x0,z0,x1,z1,put)}});ctx.weather.fx=wxFx;ctx.weather.onSeason=k=>{leaves.mesh.count=stuff.share(.06+.94*k)};
const contact=createContact(ctx,ragFloor);
const away={x:1e5,z:1e5};
// a passer-by between the lens and him would fill the screen: left out of this frame's picture only (people.js skips fade 0)
const hidden=[],kept=[];
function clearView(hide){
 if(!hide){for(let i=0;i<hidden.length;i++)hidden[i].fade=kept[i];hidden.length=kept.length=0;return}
 if(!on||camera.fp||!tr.people?.list)return;const cx=cam.position.x,cz=cam.position.z,dx=player.x-cx,dz=player.z-cz,L=Math.hypot(dx,dz);if(L<.5)return;
 for(const p of tr.people.list){if(!p.live||p.down)continue;const px=p.x-cx,pz=p.z-cz,al=(px*dx+pz*dz)/L,lat=Math.abs(px*dz-pz*dx)/L;
  if(al>-.6&&al<L-.7&&lat<.35+.25*(1-Math.max(0,al)/L)){hidden.push(p);kept.push(p.fade);p.fade=0}}}
// behind the start screen: a slow round over the place where he will begin, higher where houses stand under the way
let orbit=null;function fly(t){if(cam.near!==.08){cam.near=.08;cam.updateProjectionMatrix()}const R=74;if(!orbit||orbit.x!==player.x||orbit.z!==player.z){let n=0;for(let k=0;k<72;k++)if(at(player.x+Math.sin(k/11.46)*R,player.z+Math.cos(k/11.46)*R)===4)n++;orbit={x:player.x,z:player.z,h:n?62:31}}
 const a=t*.045+3.55,x=orbit.x+Math.sin(a)*R,z=orbit.z+Math.cos(a)*R,g=gy(orbit.x,orbit.z);cam.position.set(x,Math.max(gy(x,z),g)+orbit.h,z);cam.up.set(0,1,0);cam.lookAt(orbit.x,g+orbit.h*.4,orbit.z);if(cam.aspect>1)cam.rotateY(.42);else cam.rotateX(-.2);if(cam.fov!==68){cam.fov=68;cam.updateProjectionMatrix()}}
/** the tiles round him, the parked cars, trees and horizon, once a picture */
const at_={x:0,z:0,y:0,vx:0,vz:0,t:0};let cityMs=0;
function stream(dt){if(moving_>0)return;const p=player,t0=performance.now(),v=dt>0?1/dt:0;let vx=(p.x-at_.x)*v,vz=(p.z-at_.z)*v;if(vx*vx+vz*vz>3600)vx=vz=0;at_.vx+=(vx-at_.vx)*.2;at_.vz+=(vz-at_.vz)*.2;at_.x=p.x;at_.z=p.z;at_.t=T;at_.y=gy(p.x,p.z)+p.y;
 safe('source',()=>source.update(p.x,p.z));safe('stuff',()=>litter(p.x,p.z));safe('city',()=>{city.update(cam,at_,dt);city.signals(tr.sim.T)});if(land)safe('landmarks',()=>land.update(cam,dt));cityLights.update();cityMs+=(performance.now()-t0-cityMs)*.05}
let man_=q.has('shot');if(man_)document.body.classList.add('go');const cv=q.get('cam')?.split(',').map(Number);
let qual=createQuality({max:Math.min(devicePixelRatio,PR)}),gfx='auto';
// the menu's picture setting: low = lower ceiling, half-size shadow maps, no bloom; high = up to 1.5; all give way when frames drop.
// phone = neither shadows nor post, a small picture, and 30 pictures a second are enough
const GFX={phone:{max:.85,min:.55,shadow:2048,bloom:false,shade:0,rate:{low:26,high:32}},low:{max:.9,min:.7,shadow:1024,bloom:false,shade:0},auto:{max:PR,min:.85,shadow:2048,bloom:true,shade:12},high:{max:1.5,min:1,shadow:2048,bloom:true,shade:20}};
const setPicture=e=>{const g=GFX[e?.gfx],few=e?.gfx==='low'||e?.gfx==='phone';if(!g||e.gfx===gfx)return;gfx=e.gfx;const max=Math.min(devicePixelRatio,g.max);qual=createQuality({max,min:Math.min(g.min,max),...g.rate});r.setPixelRatio(max);bloom.enabled=g.bloom;grade.shade=g.shade;city.near_.few=few;setNearShadows(e.gfx==='low');if(land)land.level=e.gfx==='phone'?.4:few?.6:e.gfx==='high'?1.5:1;
 const s=sunShadow.s;if(s&&s.mapSize.x!==g.shadow){s.mapSize.set(g.shadow,g.shadow);s.map?.dispose();s.map=null;s.nearOnly=false}size()};
bus.on('ui:settings',setPicture);if(SMALL||LOW)setPicture(LEVEL);// 'high' of the last ride comes with the start of the ride, as every choice in the menu
setLook(q.has('look')?+q.get('look'):2);
const G_={ctx,player,bench,/** 0 … 3, which look (light.js LOOK); also ?look= */look:setLook,camera,fx,grade,riding:riding_,pause:false,solids,leaves,get fps(){return fps},step:dt=>step(dt),stream:dt=>stream(dt),draw:()=>draw(0),/** milliseconds of the graphics card with and without culling: await __g.gpu() */gpu:n=>watch.start(n),/** what cannot be seen is drawn too: cull(false), and back: cull(true). The same as ?cull=0 */cull:v=>{city.view.cull.on=v;city.trees.redo();return v},cost:0,info:deep=>deep?(o=>{console.table(table(o));return o})(census()):({calls:r.info.render.calls,tris:r.info.render.triangles,fps:+fps.toFixed(1),ratio:r.getPixelRatio(),game:+G_.cost.toFixed(2),riding:riding_.ready?'jolt':'old',city:+cityMs.toFixed(2),late:city.stat.late,queue:city.stat.queue})};
import {createPace} from './pace.js';
const furnMat=[...new Set([P.lamp,P.lamp.tall,P.bench,P.bin,P.trafficLight,P.trafficLight.signal?.[1]??[],P.busStop,P.thing].flat(2).map(p=>p?.material).filter(Boolean))];
const censusMats=new Map([['facade','facades'],['roof','roofs'],['trim','bits'],['met','bits'],['glass','bits'],['bits','bits']].map(([k,g])=>[city.view.H[k],g]));for(const m of furnMat)censusMats.set(m,'props');
const census=createCensus({r,scene,cam,shadow:()=>sunShadow.s,draw:()=>draw(0),roots:[[city.trees.group,'trees'],[fences,'fences'],[pg.group,'birds'],[tr.fleet.group,'cars'],[tr.people.group,'people'],[tr.group,'street'],[city.far.group,'far'],[M,'far'],[ground,'ground'],[cath,'landmarks'],[rig,'rider'],[man,'rider'],...(land?[[land.group,'landmarks']]:[]),[city.group,'ground']],mats:censusMats});
const watch=createStopwatch(r.getContext(),v=>G_.cull(v));
const BEAT=+q.get('beat'),pace=bench||q.has('beat')?null:createPace(r.getContext());
// the card gave the picture up (memory, or the page lay in the background for long): what is on the card is no longer in the page, so only a new start brings it back
let lost=false;r.domElement.addEventListener('webglcontextlost',()=>{lost=true;safe('save',()=>on&&app.save());const o=$('lost');if(o)o.hidden=false});
let rang=0;function frame(n){if(lost)return;requestAnimationFrame(frame);if(bench){bench.beat(n-rang);rang=n}if(pace?!pace.frame(n,n-last):n-last<BEAT)return;const real=n-last,paused=G_.pause||ctx.ui.paused||moving_>0,dt=paused?0:Math.max(0,Math.min(.05,real/1000));last=n;acc+=Math.max(0,real/1000);if(++fr%30===0){fps=30/acc;acc=0}
 if(!q.has('shot')&&!watch.busy&&!bench){const p=qual.frame(real,!document.hidden&&document.hasFocus());if(p&&p<=Math.max(devicePixelRatio,.85)){r.setPixelRatio(p);size()}}
 const t0=performance.now();bench?.begin();
 if(on||man_){if(dt)step(dt)}else{T+=dt;ctx.T=T;tr.update(dt,away);pg.update(dt,away,cam);mem.update(T);show(0);fly(T)}
 safe('ui',()=>ctx.ui.update(Math.max(0,Math.min(.05,real/1000))));safe('audio',()=>ctx.audio.update(dt));
 if((ctx.ui.blocking||ctx.ui.paused)&&locked()){ownUnlock=true;document.exitPointerLock()}
 G_.cost+=(performance.now()-t0-G_.cost)*.05;
 if(ctx.garage.eye.on||ctx.garage.lamp.value.x)safe('garage',()=>ctx.garage.camera(Math.min(.05,real/1000)));
 if(cv){cam.position.set(cv[0],cv[1]+gy(cv[0],cv[2]),cv[2]);cam.rotation.set(cv[4]*Math.PI/180,-cv[3]*Math.PI/180,0,'YXZ')}
 cam.updateMatrixWorld(true);bench?.city();stream(dt);clearView(true);safe('tr.cull',()=>tr.cull(cam));safe('contact',()=>contact.update());clearView(false);dentTick();for(const l of lods)l.update(cam);r.info.autoReset=false;r.info.reset();if(ctx.ui.covers)return;/* the map hides the city */if(bench)bench.draw(real,()=>draw(dt));else if(!pace||watch.busy)watch.run(()=>draw(dt));else{pace.draw(()=>draw(dt));pace.cost(performance.now()-t0)}}
const draw=dt=>{upload(r);wx[40]=(!lite||q.has('post'))&&grade.taps?1:0;/* wet ground gets its reflection from grade.js */for(let k=0;k<3;k++)wx[41+k]=wx[40]*air.answer[k];wx[47]=wx[40]*air.place;/* the look of the materials and the light by place; not on 'low' */if(SMALL){r.toneMappingExposure=.67*air.exposure*(1+.9*ctx.weather.state.night);r.render(scene,cam)}/* the eye of grade.js opens at night, here a fixed step does */else if(lite&&!q.has('post'))r.render(scene,cam);else{grade.lens=camera.lens;comp.render(dt)}};
/* only the rider, the bicycle, the camera and the sun get new matrices at every picture. Cars, people, birds, rain and dust move all the same: by instances, buffers and uniforms, their meshes stand at zero. A mesh that moves by its own position needs moves() of still.js */settle(scene,false);for(const o of [world,flat,M,city.group,wxFx.group,fx.group])settle(o);for(const o of [ground,houses,M])pruneSettled(o);
await tick(.84);{const c=setInterval(()=>{const P=r.info.programs||[];let n=0;for(const p of P)if(p.isReady())n++;load(.84+.06*n/(P.length||1))},120);const n0=r.info.programs?.length||0;try{if(!lite)await warmScene()}finally{clearInterval(c)}console.info('[programs] city warm-up: '+n0+' -> '+(r.info.programs?.length||0))}
function warmScene(){
 // The city (including hidden night effects) renders into a linear target, not the canvas.
 // Three selects programs synchronously; restore the target before waiting on the driver.
 const old=r.getRenderTarget(),fog=scene.fog,extra=new THREE.Group();
 // Position, normals and RGBA are part of Three's program key even for undrawn meshes.
 const sample=new THREE.PlaneGeometry();
 sample.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(16),4,true));
 if(land)extra.add(new THREE.Mesh(sample,land.M.spray),new THREE.InstancedMesh(sample,land.M.main,1));
 const shadow=cath.userData.near?.warm(extra,from,sample);
 try{
  r.setRenderTarget(sceneTarget());
  const jobs=[r.compileAsync(scene,cam),r.compileAsync(extra,cam,scene)];
  // Shadow casters share the light set but not the scene fog.
  if(shadow&&!SMALL){scene.fog=null;jobs.push(r.compileAsync(shadow,cam,scene))}
  return Promise.all(jobs);
 }finally{scene.fog=fog;r.setRenderTarget(old)}
}
// first frame in parts: otherwise shadow programs, pipelines and textures all land in one long freeze
{const parts=[];for(const c of scene.children)if(!c.isLight&&c.visible)(c===world?parts.push(...c.children.filter(o=>o.visible)):c.isMesh||c.isGroup)&&c!==world&&parts.push(c);for(const o of parts)o.visible=false;const tm=[];show(0);camera.update(1/60);cam.updateMatrixWorld(true);for(let i=0;i<parts.length;i++){const t0=performance.now();parts[i].visible=true;if(!lite&&!SMALL)comp.render(0);tm.push(Math.round(performance.now()-t0));await tick(.9+.09*(i+1)/parts.length)}if(SMALL)draw(0);window.__warm=tm}
camera.reset();last=performance.now();requestAnimationFrame(frame);await tick(1);
const start=()=>{if(on)return;on=true;setTimeout(alive,60000);camera.reset();camera.update(1/60);document.body.classList.add('go');$('go')?.blur();if(q.has('action')&&!SMALL&&!camera.act)camera.action();safe('audio',()=>ctx.audio.start())};
bus.on('ui:start',start);
safe('garage',()=>{ctx.garage.apply()});document.body.classList.add('ready');{const b=$('go');boot.done();if(b){b.disabled=false;b.addEventListener('click',start)}load(1,'Поехали')}
if(q.has('ride')||q.has('shot')||bench)start();
window.__g=G_;
import {relief as wallRelief} from './facade.js';bus.on('ui:settings',e=>{if(e?.gfx)wallRelief.value=e.gfx==='low'||e.gfx==='phone'?0:1});// 'low' and 'phone' have no relief on the walls of houses
