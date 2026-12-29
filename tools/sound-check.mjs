// node tools/sound-check.mjs — measure the same mono buffers the worker sends to Web Audio.
import {SOUNDS,render} from '../src/ui/synth.js';

const sr=32000,db=x=>(20*Math.log10(x)).toFixed(1),errors=[];
// Adjacent samples of a seamless noise loop need not be equal. Compare the wrap
// step and both changes of slope to their neighbourhood (20 ms on each side).
function seam(a){
 const n=a.length,w=Math.min(n>>1,Math.round(sr*.02)),d=i=>a[(n+i)%n]-a[(n+i-1)%n];
 let first=0,second=0;
 for(let i=1;i<w;i++)for(const j of [i,-i-1]){first+=d(j)**2;second+=(d(j+1)-d(j))**2}
 const scale=x=>Math.max(.0001,Math.sqrt(x/(2*w-2)));
 return Math.max(Math.abs(d(0))/scale(first),Math.abs(d(0)-d(-1))/scale(second),Math.abs(d(1)-d(0))/scale(second))
}
console.log('sound            type   seconds    peak  RMS dBFS  seam (σ)');
for(const [name,[kind]] of Object.entries(SOUNDS)){
 const a=render(name,sr);let peak=0,sum=0;
 for(const x of a){peak=Math.max(peak,Math.abs(x));sum+=x*x}
 const rms=Math.sqrt(sum/a.length),wrap=kind==='loop'?seam(a):null;
 console.log(name.padEnd(16),kind,(a.length/sr).toFixed(3).padStart(8),peak.toFixed(4).padStart(8),db(rms).padStart(8),wrap===null?'':wrap.toFixed(2).padStart(8));
 if(!Number.isFinite(rms)||!a.length||!rms)errors.push(name+': non-finite, empty or silent');
 if(peak>=1)errors.push(name+': clipping');
 if(wrap!==null&&!(wrap<5))errors.push(name+': discontinuity at loop boundary');
}
if(errors.length)throw Error(errors.join('\n'));
console.log(`${Object.keys(SOUNDS).length} sounds at ${sr} Hz: OK`);

// Exercise the real mixer decisions without a browser. This clock counts nodes,
// including delayed starts and fade-outs; it does not emulate Web Audio DSP.
import assert from 'node:assert/strict';
import {createAudio} from '../src/audio.js';
import {createBus} from '../src/bus.js';
const active=new Set(),started=[];let max=0;
const param=()=>({value:1,setTargetAtTime(v){assert.ok(Number.isFinite(v));this.value=v}});
const node=()=>({connect(to){this.to=to;return to},disconnect(){}});
globalThis.AudioContext=class {
 state='running';currentTime=0;destination=node();
 createGain(){return {...node(),gain:param()}}
 createStereoPanner(){return {...node(),pan:param()}}
 createDynamicsCompressor(){return {...node(),threshold:{},knee:{},ratio:{},attack:{},release:{}}}
 createBuffer(ch,length,hz){return {duration:length/hz,copyToChannel(a){this.samples=a}}}
 createBufferSource(){return {...node(),playbackRate:param(),stop(t){this.end=t},start(t){
  this.end=this.loop?Infinity:t+this.buffer.duration/this.playbackRate.value;
  active.add(this);started.push(this);max=Math.max(max,active.size);
 }}}
};
const bus=createBus(),p={x:0,z:0,v:11,mode:'ride',kind:'tt',surface:'paving',brake:.6};
const cars=[2,4,6].map(x=>({x,z:0,v:8,fade:1})),ctx={player:p,bus,tr:{sim:{cars}}};
const audio=createAudio(ctx);audio.setVolume(.5);audio.start();
for(let i=0;i<200&&!audio.ready;i++)await new Promise(resolve=>setTimeout(resolve,25));
assert.ok(audio.ready);assert.equal(audio.master.gain.value,.25);
function advance(dt=.04){const t=audio.ac.currentTime+=dt;
 for(const v of active)if(v.end<=t){active.delete(v);v.onended()}
 audio.update(dt)}
advance();
for(let i=0;i<30;i++)audio.play('bell',{gap:0,delay:.1});
assert.equal(max,12);audio.pause(true);assert.equal(audio.master.gain.value,0);
advance(3);assert.equal(active.size,0);audio.setVolume(1);assert.equal(audio.master.gain.value,0);
audio.pause(false);assert.equal(audio.master.gain.value,1);
for(let i=0;i<60;i++){
 p.surface=i%2?'road':'paving';advance();bus.emit('drive:thud',{speed:7});bus.emit('horn');
}
assert.equal(max,12);console.log(`Mixer: peak ${max} sources, volume and pause OK`);

const L=audio.loops,settle=()=>{for(let i=0;i<5;i++)advance()};
p.surface='paving';advance(3);settle();assert.ok(L.ttHub&&L.disc&&L.pads&&L.paving&&L.car0,Object.keys(L).join(', '));
const rate=L.ttHub.s.playbackRate.value;p.v/=2;settle();assert.equal(L.ttHub.s.playbackRate.value,rate/2);
p.brake=0;p.kind='road';settle();assert.ok(L.roadHub&&!L.ttHub&&!L.disc&&!L.pads);
p.kind='bike';settle();assert.ok(L.freewheel&&!L.roadHub);
p.throttle=1;p.watts=150;settle();assert.ok(L.chain&&!L.freewheel);
const light=L.chain.gv;p.watts=650;settle();assert.ok(L.chain.gv>light);
for(const [code,name] of [[0,'grass'],[1,'asphalt'],[2,'paving'],[6,'gravel']]){
 ctx.city={code:()=>code};settle();assert.ok(L[name],name);
}
p.air=.3;settle();assert.ok(!L.gravel&&!L.chain);
p.air=0;p.mode='foot';p.v=1.5;p.footfall=.03;advance();p.footfall=0;advance();
const played=name=>started.some(s=>s.buffer.samples===audio.data[name]);
assert.ok(played('stepgravel'));console.log('Tyres, hubs, disc, chain load, pads and foot contact: OK');

// Compare pre-master levels after both gain stages to a car idling two metres away.
function level(source){
 const g=source.to.gain.value*source.to.to.to.gain.value,a=source.buffer.samples;
 let sum=0,peak=0;for(const x of a){sum+=x*x;peak=Math.max(peak,Math.abs(x))}
 return {rms:g*Math.sqrt(sum/a.length),peak:g*peak}}
Object.assign(p,{mode:'ride',v:9,watts:240,throttle:1});cars[0].v=0;settle();
const traffic=level(L.car0.s);
let loudest=0;
function quieter(s,name){const l=level(s);
 assert.ok(l.peak<traffic.peak&&l.rms<traffic.rms&&l.rms>0,name);loudest=Math.max(loudest,l.rms)}
function expect(event,name,opts={}){
 const n=started.length;bus.emit(event,{x:0,z:0,speed:6,...opts});
 assert.equal(started.length,n+(name?1:0),event);
 if(name){const s=started.at(-1);assert.ok(s.buffer.samples===audio.data[name],name);quieter(s,name)}}
expect('rider:breath',null,{level:.9});p.boost=true;p.watts=700;
expect('rider:breath',null,{level:.1});expect('rider:breath','breathIn',{level:.9});
advance(1.25);expect('rider:breath',null,{level:.9});advance(1.25);expect('rider:breath','breathOut',{level:.9});
advance(3);expect('rider:breath',null,{level:.9}); // quiet even while still sprinting
p.throttle=0;p.boost=false;advance(10);expect('rider:breath',null,{level:1});
p.throttle=1;p.boost=true;p.watts=240;expect('rider:breath',null,{level:1});
p.boost=false;p.watts=700;p.throttle=0;
assert.ok([...active].every(s=>s.loop));
for(const [event,name] of Object.entries({'rider:spent':'spent','rider:rested':'rested','drive:warn':'warn','drive:saved':'saved','drive:rub':'rub','drive:rail':'rail','drive:hop':'hop','drive:land':'land','drive:thud':'body',thrown:'thrown',up:'up',mount:'tick'})){
 advance(2);expect(event,name);if(event==='drive:rub')expect(event,null)
}
ctx.city.code=()=>0;advance(2);expect('drive:land','landSoft');
for(const kind of ['bike','road','tt'])for(const code of [1,2,6,0])for(const throttle of [0,1]){
 Object.assign(p,{kind,throttle,v:21,brake:throttle?0:1,crank:Math.PI/2});ctx.city.code=()=>code;settle();
 for(const [name,v] of Object.entries(L))if(!name.startsWith('car'))quieter(v.s,name)
}
assert.equal(max,12);console.log(`Events and ride levels: OK; loudest tested non-car source ${db(loudest)} vs traffic ${db(traffic.rms)} dBFS RMS`);
