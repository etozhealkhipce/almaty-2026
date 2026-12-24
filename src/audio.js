/* createAudio(ctx) -> {start(), update(dt), play(id,{gain,rate,x,z,delay,ref}), setVolume(0..1), pause(bool), ready, ac, master}
 * Everything is synthesised (src/ui/synth.js), no files. Two groups: ride (the bicycle, falls), city (people, cars, weather); one limiter behind them. */
import {SOUNDS,render} from './ui/synth.js';
const SR=32000,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const CITY=/^(engine|city|birds|crowd|carhorn|glass|bin|grunt|bark)/,groupOf=n=>CITY.test(n)?'city':'ride';
export function createAudio(ctx){
 const data={},loops={},buffers={};let ac=null,master=null,G=null,started=false,vol=.8,paused=false,mix={ride:.9,city:.8},left=Object.keys(SOUNDS).length;
 // the sounds are computed in a worker while the world loads; without one, a piece at a time between the frames
 const got=(n,a)=>{if(!data[n]){data[n]=a;left--}if(ac&&SOUNDS[n][0]==='loop')startLoop(n)};
 const names=Object.keys(SOUNDS).sort((a,b)=>(SOUNDS[a][0]==='inst')-(SOUNDS[b][0]==='inst'));
 const slow_=()=>{const q=names.filter(n=>!data[n]),bake=()=>{const n=q.shift();if(!n)return;if(!data[n])got(n,render(n,SR));setTimeout(bake,12)};setTimeout(bake,200)};
 if(typeof Worker==='function'){try{const w=new Worker(new URL('./ui/synth-worker.js',import.meta.url),{type:'module'});w.onmessage=e=>{if(e.data.a)got(e.data.n,e.data.a);else console.error('audio',e.data.n,e.data.error);if(e.data.n===names.at(-1))w.terminate()};w.onerror=()=>{w.terminate();slow_()};w.postMessage({names,sr:SR})}catch{slow_()}}else slow_();
 const buffer=n=>{let b=buffers[n];if(b)return b;const d=data[n];if(!d||!ac)return null;b=ac.createBuffer(1,d.length,SR);b.copyToChannel(d,0);return buffers[n]=b};
 function chain(n,loop){const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();s.buffer=buffer(n);s.loop=loop;s.connect(g).connect(p).connect(G[groupOf(n)]);return{s,g,p}}
 function startLoop(n,key=n){if(loops[key]||!ac||!data[n])return loops[key];const v=chain(n,true);v.g.gain.value=0;v.s.start(0,Math.random()*v.s.buffer.duration);v.gv=0;v.rv=1;v.pv=0;return loops[key]=v}
 const set=(key,g,rate=1,pan=0)=>{const v=loops[key];if(!v)return;const t=ac.currentTime;if(Math.abs(v.gv-g)>.004||(g===0&&v.gv!==0))v.g.gain.setTargetAtTime(v.gv=g,t,.06);if(!v.gv)return;if(Math.abs(v.rv-rate)>.004)v.s.playbackRate.setTargetAtTime((v.rv=rate)*warp,t,.06);if(Math.abs(v.pv-pan)>.03)v.p.pan.setTargetAtTime(v.pv=pan,t,.08)};
 // where a source in the world is, as heard: distance gain and left-right
 const ear={g:1,pan:0,d:0};const hear=(x,z,ref=7)=>{const p=ctx.player||{x:0,z:0,a:0},dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),yaw=ctx.cam?.matrixWorld?.elements;let rx=1,rz=0;if(yaw){rx=yaw[0];rz=yaw[2]}ear.d=d;ear.g=1/(1+(d/ref)**1.6);ear.pan=clamp((dx*rx+dz*rz)/(d+2),-1,1)*.8;return ear};
 let shots=0,warp=1;const last={},live=new Set();
 // slow motion of a big crash (player.timeScale) drags the pitch of everything down with it
 const pitch=()=>{const t=ctx.player?.timeScale??1;return t<.999?.4+.6*clamp(t):1};
 function bend(){const w=pitch();if(Math.abs(w-warp)<.02&&!(w===1&&warp!==1))return;warp=w;const t=ac.currentTime;for(const v of live)if(!v.fixed)v.s.playbackRate.setTargetAtTime(v.base*w,t,.08);for(const k in loops){const v=loops[k];v.s.playbackRate.setTargetAtTime(v.rv*w,t,.08)}}
 function play(n,o={}){if(!ac||ac.state!=='running'||!data[n]||shots>22)return;warp=pitch();const t=ac.currentTime,key=o.key||n;if(t-(last[key]??-1)<(o.gap??.05))return;last[key]=t;let g=o.gain??1,pan=0;if(o.x!==undefined&&o.z!==undefined){const e=hear(o.x,o.z,o.ref||9);g*=e.g;pan=e.pan;if(g<.01)return}
  const v=chain(n,false);v.g.gain.value=g;v.p.pan.value=pan;v.base=o.rate??1;v.fixed=n==='slowin';v.s.playbackRate.value=v.base*(v.fixed?1:warp);shots++;live.add(v);v.s.onended=()=>{shots--;live.delete(v);v.p.disconnect()};v.s.start(t+(o.delay||0))}
 // groups -> sum -> master volume -> limiter
 function graph(c){const m=c.createGain(),lim=c.createDynamicsCompressor(),out=c.createGain(),sum=c.createGain(),g={};lim.threshold.value=-10;lim.knee.value=4;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.18;out.gain.value=.76;sum.gain.value=1.7;for(const k of['ride','city']){g[k]=c.createGain();g[k].connect(sum)}
  sum.connect(m).connect(lim).connect(out).connect(c.destination);return{m,g}}
 const level=()=>{if(!G)return;const t=ac.currentTime;for(const k of['ride','city'])G[k].gain.setTargetAtTime((mix[k]??.8)**2*1.25,t,.05)};
 function start(){if(started){if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume();return}try{ac=new AudioContext({latencyHint:'interactive'})}catch{return}started=true;const q=graph(ac);master=q.m;G=q.g;master.gain.value=vol*vol;level();for(const n in data)if(SOUNDS[n][0]==='loop')startLoop(n);
  for(let i=0;i<3;i++)carV.push({key:'car'+i,c:null,d:0,sl:0})}// the nearest cars
 const carV=[],near=[null,null,null],nd=[0,0,0];
 const hidden=()=>{if(!ac)return;if(document.hidden||!document.hasFocus())ac.suspend();else ac.resume()};
 if(typeof addEventListener==='function'){addEventListener('blur',()=>ac&&ac.suspend());addEventListener('focus',hidden);document.addEventListener('visibilitychange',hidden);
  // browsers only let sound out after a gesture
  for(const e of['pointerdown','keydown'])addEventListener(e,()=>{if(document.body.classList.contains('go'))start()},true)}
 // ---- events
 const B=ctx.bus,on=(n,f)=>B&&B.on(n,f),at=(e,o={})=>{if(e&&e.x!==undefined&&e.x!==null){o.x=e.x;o.z=e.z}return o},R=(a,b)=>a+Math.random()*(b-a);
 let grindT=0,grindV=0,dogsT=0;
 on('horn',()=>play('bell',{rate:R(.98,1.03)}));
 on('hitPerson',e=>{play('thud',at(e));play('grunt',at(e,{rate:R(.8,1.3),delay:.08}))});
 on('hitCar',e=>{const c=e.car||{};play(e.mirror?'glass':'crash',{x:c.x,z:c.z,gain:e.mirror?1:clamp((e.speed||3)/9,.25,1)});play('carhorn2',{x:c.x,z:c.z,delay:.3,ref:14})});
 on('hitProp',e=>{const t=String(e.type);play(/bin|urn/i.test(t)?'bin':/mirror|glass/i.test(t)?'glass':'thud',at(e,{gain:clamp((e.speed||3)/6,.35,1)}))});
 on('crash',e=>play('crash',{gain:clamp((e.speed||4)/9,.3,.8)}));
 on('drive:hop',e=>play('hop',at(e,{gain:.7,rate:R(.92,1.08)})));on('drive:vault',()=>{play('hop',{rate:.8});play('step',{delay:.35})});
 on('drive:land',e=>play('land',at(e,{gain:clamp((e.speed||2)/6,.2,1),rate:R(.9,1.1)-clamp((e.air||0)/6,0,.25)})));
 on('drive:scrape',e=>{grindT=.16;grindV=clamp((e.speed||3)/12,.2,1)});
 on('drive:thud',e=>play('body',at(e,{gain:clamp((e.speed||3)/8,.3,1)})));on('drive:kerb',e=>play('thud',at(e,{gain:clamp((e.speed||2)/12,.1,.6),rate:1.7})));
 on('nearMiss',e=>{if(e.car&&Math.random()<.35)play('carhorn',{x:e.car.x,z:e.car.z,ref:14,rate:R(.9,1.1)})});
 on('street:honk',e=>play(Math.random()<.35?'carhorn2':'carhorn',at(e,{ref:16,rate:R(.8,1.2),gain:.7,gap:.18})));
 on('mount',()=>play('tick',{gain:2}));on('dismount',()=>play('tick',{gain:2,rate:.7}));on('audio:play',e=>play(e.id,at(e,{gain:e.gain??1,rate:e.rate??1})));
 // ---- every frame: only numbers go to the nodes, about 30 times a second
 let acc=0,pv=0,load=0,walk=0,foot=0,slow=1,park=0,crowd=0;
 const inPark=()=>{const W=ctx.W,p=ctx.player;return W?.park&&W.pip&&p?(W.pip([p.x,p.z],PK||(PK=pairs(W.park)))?1:0):0};let PK=null;const pairs=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
 function update(dt){if(!ac||ac.state!=='running'||!dt)return;const p=ctx.player;if(!p)return;bend();
  const v=Math.abs(p.v||0),riding=(p.mode||'ride')==='ride';
  if(p.mode==='foot'&&v>.3){walk+=v*dt;if(walk>.78){walk=0;const s=surface(p);play(s==='grass'?'stepgrass':(foot^=1)?'step':'step2',{gain:clamp(.35+v/5),rate:R(.92,1.08)})}}
  acc+=dt;if(acc<.033)return;const h=acc;acc=0;const a=(v-pv)/h;pv=v;load+=(clamp(a/2.2)-load)*.35;
  const s=surface(p),run=riding&&!paused?clamp(v/1.5):0,sp=clamp(v/18),air=p.air>.05?0:1,drift=clamp(p.drift||0);
  set('asphalt',s==='asphalt'?run*air*(.07+sp*.55):0,.6+sp*.9);set('paving',s==='paving'?run*air*(.14+sp*.6):0,clamp(v/3.6,.25,2.6));set('grass',s==='grass'?run*air*(.1+sp*.6):0,.6+sp*.6);
  set('wind',(riding||p.mode==='ragdoll')&&!paused?clamp((v-3)/16)*(.5+.3*(1-air)):0,.75+clamp(v/26)*.9);set('freewheel',run&&!p.throttle&&v>1.5?.2:0,clamp(v/5,.35,2.4));
  const br=typeof p.brake==='number'?p.brake:p.brake?1:0;set('skid',riding&&br>.5&&v>4.5&&a<-3?clamp((v-4)/8)*.4:0,.9+sp*.25);
  // rubber only screams on something hard
  const hard=s==='grass'?.12:1;set('squeal',riding&&!paused&&air&&drift>.08&&v>3?drift*hard*clamp((v-2)/9)*.5:0,.82+sp*.35+drift*.1);
  grindT-=h;set('grind',grindT>0&&!paused?grindV*.5:0,.8+grindV*.4);
  // other people's engines: the three nearest moving cars
  const cars=ctx.tr?.sim?.cars;nd[0]=nd[1]=nd[2]=2500;near[0]=near[1]=near[2]=null;
  if(cars)for(const c of cars){if(c.live===false||!c.fade)continue;const dx=c.x-p.x,dz=c.z-p.z,d=dx*dx+dz*dz;for(let i=0;i<3;i++)if(d<nd[i]){for(let j=2;j>i;j--){nd[j]=nd[j-1];near[j]=near[j-1]}nd[i]=d;near[i]=c;break}}
  for(let i=0;i<3;i++){const c=near[i],o=carV[i];if(!o)continue;if(!loops[o.key]&&data.engine)startLoop('engine',o.key);if(!c){set(o.key,0);o.c=null;continue}const e=hear(c.x,c.z,8),vr=o.c===c?(o.d-e.d)/h:0;o.sl+=(clamp(vr,-25,25)-o.sl)*.3;o.c=c;o.d=e.d;set(o.key,e.g*(.16+Math.min(c.v,12)*.022),clamp((.75+c.v*.07)*(343/(343-o.sl*2.5)),.5,2.2),e.pan)}
  // a dog in a far yard in the evening
  if(!paused&&(dogsT-=h)<=0){dogsT=R(12,40);const e=ctx.weather?.state?.hour??12;if(e>19||e<7)play(Math.random()<.5?'bark':'bark2',{x:p.x+R(-60,60),z:p.z+R(-60,60),ref:12,gain:.45,rate:R(.8,1.1)})}
  slow+=h;if(slow>.6){slow=0;park=inPark();let k=0;const L=ctx.tr?.people?.list;if(L)for(const q of L)if(q.live!==false&&(q.x-p.x)**2+(q.z-p.z)**2<400)k++;crowd=clamp((k-3)/14)}
  ctx.weather?.sound(set,play,paused);set('city',paused?0:park?.25:.42);set('birds',paused?0:park?.4:.12);set('crowd',paused?0:crowd*.3)}
 const surface=p=>{const s=p.surface;if(typeof s==='string')return/grass|газ|ground|dirt|ditch|leaves|field|wood|soil/i.test(s)?'grass':/pav|side|tile|плит|walk/i.test(s)?'paving':'asphalt';if(p.onPavement)return'paving';const c=ctx.at?ctx.at(p.x,p.z):2;return c===0||c===6||c>9?'grass':c===2?'paving':'asphalt'};// raster: 0 grass, 1 road, 2 pavement, 6 unpaved, 10.. field, wood, rock
 return{start,update,play,loops,data,get ac(){return ac},get master(){return master},get ready(){return left<=0},
  setVolume(v){vol=clamp(v);if(master)master.gain.setTargetAtTime(vol*vol,ac.currentTime,.05)},
  pause(v){paused=!!v;if(!ac)return;for(const k in loops)set(k,0);acc=0}}}
