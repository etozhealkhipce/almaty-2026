/* createAudio(ctx) -> {start(), update(dt), play(id,{gain,rate,x,z,delay,ref}), setVolume(0..1), pause(bool), ready, ac, master}
 * Everything is synthesised (src/ui/synth.js), no files. Ride, city and voices share a master volume and limiter. */
import {SOUNDS,render} from './ui/synth.js';
import {bikeOf} from './bikes.js';
import {birdLevel,cricketLevel} from './dusk.js';
import {spinAt,cadence} from './gait.js';
const SR=32000,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const MIX={ride:.36,city:.8,voice:.28},MAX=12,LOOPS=9;
const groupOf=n=>/^(crowd|grunt|breath|spent|rested)/.test(n)?'voice':/^(engine|city|birds|crickets|carhorn|truck|glass|bin|bark)/.test(n)?'city':'ride';
export function createAudio(ctx){
 const names=Object.keys(SOUNDS);
 const data={},loops={},buffers={};let ac=null,master=null,G=null,started=false,vol=.8,paused=false,left=names.length;
 // the sounds are computed in a worker while the world loads; without one, a piece at a time between the frames
 const got=(n,a)=>{if(!data[n]){data[n]=a;left--}};
 const slow_=()=>{const q=names.filter(n=>!data[n]),bake=()=>{const n=q.shift();if(!n)return;if(!data[n])got(n,render(n,SR));setTimeout(bake,12)};setTimeout(bake,200)};
 if(typeof Worker==='function'){try{const w=new Worker(new URL('./ui/synth-worker.js',import.meta.url),{type:'module'});w.onmessage=e=>{if(e.data.a)got(e.data.n,e.data.a);else console.error('audio',e.data.n,e.data.error);if(e.data.n===names.at(-1))w.terminate()};w.onerror=()=>{w.terminate();slow_()};w.postMessage({names,sr:SR})}catch{slow_()}}else slow_();
 const buffer=n=>{let b=buffers[n];if(b)return b;const d=data[n];if(!d||!ac)return null;b=ac.createBuffer(1,d.length,SR);b.copyToChannel(d,0);return buffers[n]=b};
 // Count delayed shots and fading loops until onended, not just audible gains.
 const live=new Set(),last={},requests={},wanted=[];let looping=0,warp=1;
 function chain(n,loop){const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();s.buffer=buffer(n);s.loop=loop;s.connect(g).connect(p).connect(G[groupOf(n)]);
  const v={s,g,p,base:1,gv:0,pv:0};live.add(v);if(loop)looping++;
  s.onended=()=>{live.delete(v);if(loop)looping--;p.disconnect()};return v}
 // Keep the strongest beds, favouring the bike and already playing loops. Reserve room for impacts.
 function set(key,g,rate=1,pan=0,n=key){if(g<.005||!data[n])return;
  const q=requests[key]??={key,n},group=groupOf(n);q.g=g;q.rate=rate;q.pan=pan;
  q.rank=g*MIX[group]*SOUNDS[n][1]*(loops[key]?1.18:1)*(group==='ride'?2:1);wanted.push(q)}
 function flush(){const t=ac.currentTime;wanted.sort((a,b)=>b.rank-a.rank);if(wanted.length>LOOPS)wanted.length=LOOPS;
  for(const key in loops)if(!wanted.includes(requests[key])){const v=loops[key];delete loops[key];v.g.gain.setTargetAtTime(0,t,.009);v.s.stop(t+.055)}
  for(const {key,n,g,rate,pan} of wanted){let v=loops[key];
   if(!v){if(looping>=LOOPS||live.size>=MAX)continue;v=loops[key]=chain(n,true);v.g.gain.value=0;v.s.playbackRate.value=(v.base=rate)*warp;v.p.pan.value=v.pv=pan;v.s.start(t,Math.random()*v.s.buffer.duration)}
   if(Math.abs(v.gv-g)>.002)v.g.gain.setTargetAtTime(v.gv=g,t,.04);
   if(Math.abs(v.base-rate)>.004)v.s.playbackRate.setTargetAtTime((v.base=rate)*warp,t,.05);
   if(Math.abs(v.pv-pan)>.03)v.p.pan.setTargetAtTime(v.pv=pan,t,.08)}
  wanted.length=0}
 // where a source in the world is, as heard: distance gain and left-right
 const ear={g:1,pan:0,d:0};const hear=(x,z,ref=7)=>{const p=ctx.player||{x:0,z:0,a:0},dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),yaw=ctx.cam?.matrixWorld?.elements;let rx=1,rz=0;if(yaw){rx=yaw[0];rz=yaw[2]}ear.d=d;ear.g=1/(1+(d/ref)**1.6);ear.pan=clamp((dx*rx+dz*rz)/(d+2),-1,1)*.8;return ear};
 // slow motion of a big crash (player.timeScale) drags the pitch of everything down with it
 const pitch=()=>{const t=ctx.player?.timeScale??1;return t<.999?.4+.6*clamp(t):1};
 function bend(){const w=pitch();if(Math.abs(w-warp)<.02&&!(w===1&&warp!==1))return;warp=w;for(const v of live)v.s.playbackRate.setTargetAtTime(v.base*w,ac.currentTime,.08)}
 function play(n,o={}){if(!ac||ac.state!=='running'||paused||!data[n]||live.size>=MAX)return;
  const t=ac.currentTime,key=o.key||n;if(t-(last[key]??-Infinity)<(o.gap??.05))return;
  let g=clamp(o.gain??1),pan=0;if(o.x!==undefined&&o.z!==undefined){const e=hear(o.x,o.z,o.ref||9);g*=e.g;pan=e.pan}if(g<.01)return;
  // Even a full-strength transient peaks below a nearby idling car; distance still attenuates it.
  const v=chain(n,false);last[key]=t;v.g.gain.value=g*Math.min(1,.08/(MIX[groupOf(n)]*SOUNDS[n][1]));v.p.pan.value=pan;v.base=o.rate??1;v.s.playbackRate.value=v.base*pitch();v.s.start(t+(o.delay||0))}
 // groups -> sum -> master volume -> limiter
 function graph(c){const m=c.createGain(),lim=c.createDynamicsCompressor(),out=c.createGain(),sum=c.createGain(),g={};lim.threshold.value=-10;lim.knee.value=4;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.18;out.gain.value=.76;sum.gain.value=1.7;for(const k in MIX){g[k]=c.createGain();g[k].gain.value=MIX[k];g[k].connect(sum)}
  sum.connect(m).connect(lim).connect(out).connect(c.destination);return{m,g}}
 const volume=()=>{if(master)master.gain.setTargetAtTime(paused?0:vol*vol,ac.currentTime,.025)};
 function start(){if(started){if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume();return}try{ac=new AudioContext({latencyHint:'interactive'})}catch{return}started=true;const q=graph(ac);master=q.m;G=q.g;master.gain.value=paused?0:vol*vol;
  for(let i=0;i<3;i++)carV.push({key:'car'+i,c:null,d:0,sl:0})}// the nearest cars
 const carV=[],near=[null,null,null],nd=[0,0,0];
 const hidden=()=>{if(!ac)return;if(document.hidden||!document.hasFocus())ac.suspend();else ac.resume()};
 if(typeof addEventListener==='function'){addEventListener('blur',()=>ac&&ac.suspend());addEventListener('focus',hidden);document.addEventListener('visibilitychange',hidden);
  // browsers only let sound out after a gesture
  for(const e of['pointerdown','keydown'])addEventListener(e,()=>{if(document.body.classList.contains('go'))start()},true)}
 // ---- events
 const B=ctx.bus,on=(n,f)=>B&&B.on(n,f),at=(e,o={})=>{if(e&&e.x!==undefined&&e.x!==null){o.x=e.x;o.z=e.z}return o},R=(a,b)=>a+Math.random()*(b-a);
 let grindT=0,grindV=0,dogsT=0,nextBreath=0,exhale=false;
 // A pair of breaths, then a long quiet interval even on a sustained sprint.
 on('rider:breath',e=>{const p=ctx.player,k=clamp(e.level??p.tired??0);
  if(!ac||ac.currentTime<nextBreath||k<.18||p.mode!=='ride'||p.air>0||p.v<.5||!p.throttle)return;
  if(!(p.watts>bikeOf(p.kind).power.ride*1.1))return;
  if(ac.currentTime-(last.breathing??-Infinity)>4)exhale=false;
  play(exhale?'breathOut':'breathIn',{key:'breathing',gain:R(.64,.83)*(.35+.65*k),rate:R(.89,1.12)});
  nextBreath=ac.currentTime+(exhale?R(6,9):1.65);exhale=!exhale});
 on('rider:spent',()=>{if(!ac)return;const dt=ac.currentTime-(last.breathing??-Infinity);
  play('spent',{gain:.74,rate:R(.93,1.06),delay:Math.max(0,.48-dt),gap:4});nextBreath=ac.currentTime+6});
 on('rider:rested',()=>play('rested',{gain:.48,rate:R(.92,1.06),gap:4}));
 on('drive:warn',e=>play('warn',at(e,{gain:.64,rate:R(.94,1.12),gap:.55})));
 on('drive:saved',e=>play('saved',at(e,{gain:.65,rate:R(.87,1.05),gap:.32})));
 on('drive:rub',e=>play('rub',at(e,{gain:clamp((e.speed||2)/9,.28,.8),rate:R(.84,1.1),gap:.24})));
 on('drive:rail',e=>play('rail',at(e,{gain:e.caught?.84:.55,rate:e.caught?.78:R(.96,1.12),gap:.11})));
 on('thrown',e=>play('thrown',at(e,{gain:.72,rate:R(.86,1.09),gap:.6})));
 on('up',e=>play('up',at(e,{gain:e.quick?.32:.56,rate:R(.88,1.07)})));
 on('horn',()=>play('bell',{rate:R(.98,1.03)}));
 // Share the grunt clock: a collision already voices the flinch.
 const people=ctx.tr?.people?.sim;
 if(people)people.onFlinch=p=>play('grunt',at(p,{gain:.45,rate:R(1.2,1.55),ref:4,gap:4}));
 on('hitPerson',e=>{play('thud',at(e));play('grunt',at(e,{rate:R(.8,1.3),delay:.08,gap:.3}))});
 on('hitCar',e=>{const c=e.car||{};if(e.mirror)play('glass',{x:c.x,z:c.z,gain:clamp(e.speed/12,.15,.65)});play('carhorn2',{x:c.x,z:c.z,delay:.3,ref:14})});
 on('hitProp',e=>{const t=String(e.type);play(/bin|urn/i.test(t)?'bin':/mirror|glass/i.test(t)?'glass':'thud',at(e,{gain:clamp((e.speed||3)/6,.35,1)}))});
 on('crash',e=>play(e.speed>8?'crash':'thud',{gain:clamp(e.speed/12,.12,.8)}));
 on('drive:hop',e=>play('hop',at(e,{gain:.52,rate:R(.92,1.08)})));on('drive:vault',()=>play('hop',{rate:.8,gain:.45}));
 on('drive:land',e=>{const p=ctx.player,s=surface(p),force=clamp((e.speed??2)/5),flight=clamp((e.air||0)/.85);
  if(p.mode==='foot'){play(s==='grass'?'stepgrass':s==='gravel'?'stepgravel':'step',{key:'feet',gap:.16,rate:.82,gain:.8});return}
  play(s==='grass'?'landSoft':'land',at(e,{gain:.22+.55*force+.17*flight,rate:R(1.05,1.18)-.19*force-.12*flight,gap:.12}))});
 on('drive:scrape',e=>{if(e.what==='wall'||e.what==='memorial'){grindT=.12;grindV=clamp(e.speed/12)}});
 on('drive:thud',e=>play('body',at(e,{gain:clamp((e.speed||3)/8,.3,1)})));on('drive:kerb',e=>play('thud',at(e,{gain:clamp((e.speed||2)/12,.1,.6),rate:1.7})));
 on('nearMiss',e=>{if(e.car&&Math.random()<.35)play('carhorn',{x:e.car.x,z:e.car.z,ref:14,rate:R(.9,1.1)})});
 on('street:honk',e=>play(Math.random()<.35?'carhorn2':'carhorn',at(e,{ref:16,rate:R(.8,1.2),gain:.7,gap:.18})));
 on('mount',()=>play('tick',{gain:2}));on('dismount',()=>play('tick',{gain:2,rate:.7}));on('audio:play',e=>play(e.id,at(e,{gain:e.gain??1,rate:e.rate??1})));
 // ---- every frame: only numbers go to the nodes, about 30 times a second
 let acc=0,walk=0,foot=0,fall=0,slow=1,park=0,bl=0,cl=0,crowd=0;
 function steps(p,v,dt){
  if(p.mode!=='foot'||v<.3||p.air>0||p.vault>0){walk=fall=0;return}
  // main.js copies the animation's time to next foot contact. Use cadence if clips aren't ready.
  const next=p.footfall,contact=fall>0&&(next===0||next>fall+.05);fall=next;
  walk+=dt*2*cadence(v);
  if(!contact&&walk<1)return;
  walk=0;const s=surface(p);foot^=1;
  play(s==='grass'?'stepgrass':s==='gravel'?'stepgravel':foot?'step':'step2',{key:'feet',gap:.16,gain:clamp(.24+v*.12),rate:R(.91,1.08)})}
 const inPark=()=>{const W=ctx.W,p=ctx.player;return W?.park&&W.pip&&p?(W.pip([p.x,p.z],PK||(PK=pairs(W.park)))?1:0):0};let PK=null;const pairs=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
 function update(dt){if(!ac||ac.state!=='running'||paused||!dt)return;const p=ctx.player;if(!p)return;bend();
  const v=Math.abs(p.v||0),riding=(p.mode||'ride')==='ride';
  steps(p,v,dt);
  acc+=dt;if(acc<.033)return;const h=acc;acc=0;
  const s=surface(p),run=riding?clamp(v/1.5):0,sp=clamp(v/18),ground=p.air>0?0:1;
  const tyre=bikeOf(p.kind).tyre,wheel=v/(2*Math.PI*(tyre.R+tyre.k));
  const level=s==='paving'?.30:s==='gravel'?.34:s==='grass'?.27:.24;
  set(s,run*ground*level*(.35+.65*sp),s==='paving'?clamp(v/7,.32,2.4):.64+.81*sp);
  // The rear brake can lock the wheel without much deceleration. Use the filtered noise of rubber sliding.
  const skid=run&&ground&&p.skid>=.5&&!(p.stoppie>.02)&&v>1.5?clamp(p.skid):0;
  set('skid',s==='grass'?0:skid*clamp((v-1.5)/6)*.32,.62+sp*.16);
  set('pads',run*ground*clamp(p.brake||0)*(.18-.12*skid),.72+.57*sp);
  set('wind',run*clamp((v-3)/16)*.28,.75+clamp(v/26)*.9);
  if(run&&p.v>0&&!skid){
   if(p.kind==='tt')set('disc',.21*clamp((v-2)/11),.68+.08*wheel);
   if(p.throttle&&Math.abs(p.lean||0)<.42){
    // Two power strokes per turn, with the same gearing and fatigue as the pedals.
    const load=clamp((p.watts||0)/700),stroke=.8-.2*Math.cos(2*(p.crank||0));
    set('chain',run*ground*Math.sqrt(load)*stroke*.33,spinAt(v,p.grade)*(1-.24*(p.tired||0)))
   }else set(p.kind==='tt'?'ttHub':p.kind==='road'?'roadHub':'freewheel',run*(.12+.09*sp),wheel/4)
  }
  grindT-=h;set('grind',grindT>0?grindV*.16:0,.7+grindV*.2);
  // other people's engines: the three nearest moving cars
  const cars=ctx.tr?.sim?.cars;nd[0]=nd[1]=nd[2]=2500;near[0]=near[1]=near[2]=null;
  if(cars)for(const c of cars){if(c.live===false||!c.fade)continue;const dx=c.x-p.x,dz=c.z-p.z,d=dx*dx+dz*dz;for(let i=0;i<3;i++)if(d<nd[i]){for(let j=2;j>i;j--){nd[j]=nd[j-1];near[j]=near[j-1]}nd[i]=d;near[i]=c;break}}
  for(let i=0;i<3;i++){const c=near[i],o=carV[i];if(!c){o.c=null;continue}const e=hear(c.x,c.z,8),vr=o.c===c?(o.d-e.d)/h:0;o.sl+=(clamp(vr,-25,25)-o.sl)*.3;o.c=c;o.d=e.d;set(o.key,c.fade*e.g*(.31+clamp(c.v/12)*.19),clamp((.75+c.v*.07)*(343/(343-o.sl*2.5)),.5,2.2),e.pan,'engine')}
  // a dog in a far yard in the evening
  if(!paused&&(dogsT-=h)<=0){dogsT=R(12,40);const e=ctx.weather?.state?.hour??12;if(e>19||e<7)play(Math.random()<.5?'bark':'bark2',{x:p.x+R(-60,60),z:p.z+R(-60,60),ref:12,gain:.45,rate:R(.8,1.1)})}
  slow+=h;if(slow>.6){slow=0;park=inPark();let k=0;const L=ctx.tr?.people?.list;if(L)for(const q of L)if(q.live!==false&&(q.x-p.x)**2+(q.z-p.z)**2<400)k++;crowd=clamp((k-3)/14)}
  ctx.weather?.sound(weatherLevel,play,paused);set('city',park?.1:.18);{const w=ctx.weather?.state,h=w?.hour??12,k=Math.min(1,dt*.5);bl+=(birdLevel(h,w?.rain,w?.wet,park)-bl)*k;cl+=(cricketLevel(h,w?.rain,w?.wet,park)-cl)*k;set('birds',bl);set('crickets',cl)}set('crowd',crowd*.44);flush()}
 const weatherLevel=(n,g,r)=>set(n,g*.28,r);
 // The driving raster folds unpaved roads into asphalt. Read the original tile code at the rear tyre.
 function surface(p){const c=ctx.city?.code?.(p.x,p.z)??ctx.at?.(p.x,p.z),s=p.surface;
  if(c===6||c===7||c===12||s==='gravel'||s==='dirt')return'gravel';
  if(s==='leaves'||s==='ditch')return'grass';
  if(c!==undefined&&c!==9)return c===1?'asphalt':c===2||c===8?'paving':'grass';
  return s==='grass'?'grass':s==='paving'||p.onPavement?'paving':'asphalt'}
 return{start,update,play,loops,data,get ac(){return ac},get master(){return master},get ready(){return left<=0},
  setVolume(v){vol=clamp(v);volume()},
  pause(v){paused=!!v;volume();if(paused&&ac){flush();acc=0}}}}
