// Every sound of the game, computed sample by sample: no files, and the same code runs in node for measuring.
// Each entry of SOUNDS is [kind, peak, render(sr)]; kind 'loop' buffers are seamless, 'inst' are the notes of the radio.
const TAU=Math.PI*2;
let seed=1;const rnd=()=>{seed=(seed*48271)%2147483647;return seed/1073741823.5-1},uni=()=>rnd()*.5+.5;
const buf=(sr,d)=>new Float32Array(Math.round(sr*d));
// RBJ biquad over a whole array; f may be a function of time
function filt(a,sr,type,f,q=.7){const o=new Float32Array(a.length);let x1=0,x2=0,y1=0,y2=0,b0,b1,b2,a1,a2;const set=fr=>{const w=TAU*Math.min(fr,sr*.45)/sr,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al;if(type==='lp'){b0=(1-c)/2;b1=1-c;b2=b0}else if(type==='hp'){b0=(1+c)/2;b1=-(1+c);b2=b0}else{b0=al;b1=0;b2=-al}b0/=a0;b1/=a0;b2/=a0;a1=-2*c/a0;a2=(1-al)/a0},fn=typeof f==='function';if(!fn)set(f);
 for(let i=0;i<a.length;i++){if(fn&&!(i&31))set(f(i/sr));const x=a[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]=y}return o}
const noise=(sr,d)=>{const a=buf(sr,d);for(let i=0;i<a.length;i++)a[i]=rnd();return a};
const map=(a,sr,f)=>{for(let i=0;i<a.length;i++)a[i]*=f(i/sr,i);return a};
const add=(dst,src,at=0,g=1,sr=0)=>{const o=Math.round(at*(sr||1));for(let i=0;i<src.length;i++){const j=o+i;if(j>=0&&j<dst.length)dst[j]+=src[i]*g}return dst};
const addWrap=(dst,src,o,g)=>{const n=dst.length;for(let i=0;i<src.length;i++)dst[((o+i)%n+n)%n]+=src[i]*g};
const tone=(sr,d,f,env,shape)=>{const a=buf(sr,d),fn=typeof f==='function';let p=0;for(let i=0;i<a.length;i++){const t=i/sr;p+=(fn?f(t):f)/sr;const x=p%1;a[i]=(shape==='saw'?2*x-1:shape==='sq'?(x<.5?1:-1):Math.sin(TAU*x))*(env?env(t):1)}return a};
const dec=(k,att=.002)=>t=>Math.min(1,t/att)*Math.exp(-t*k);
const trap=(d,att=.01,rel=.04)=>t=>Math.max(0,Math.min(1,t/att,(d-t)/rel));
// struck metal or glass: a few inharmonic decaying partials
const ring=(sr,d,list)=>{const a=buf(sr,d);for(const[f,g,k]of list)add(a,tone(sr,d,f,dec(k)),0,g);return a};
// make a filtered-noise loop seamless: cross-fade the tail into the head
function seamless(a,sr,x=.08){const n=Math.round(sr*x),o=a.slice(0,a.length-n);for(let i=0;i<n;i++){const k=i/n;o[i]=a[i]*Math.sqrt(k)+a[a.length-n+i]*Math.sqrt(1-k)}return o}
// ---- formant voice: a glottal saw through three resonators
const VOW={a:[750,1200,2500],e:[500,1850,2550],o:[480,900,2450],u:[340,700,2300]};
function voice(sr,d,f0,v1,v2,breath=.12){const src=tone(sr,d,t=>f0(t/d)*(1+.02*rnd()),null,'saw');for(let i=0;i<src.length;i++)src[i]+=rnd()*breath;const A=VOW[v1],B=VOW[v2||v1],o=buf(sr,d),G=[1,.6,.25],Q=[7,9,11];
 for(let k=0;k<3;k++)add(o,filt(src,sr,'bp',t=>A[k]+(B[k]-A[k])*t/d,Q[k]),0,G[k]);return map(o,sr,trap(d,.02,d*.45))}
// ---- loops
const motor=(sr,base,parts,grit,rattle)=>{const d=2,a=buf(sr,d+.08);let p=0;for(let i=0;i<a.length;i++){const t=i/sr;p+=base*(1+.004*Math.sin(TAU*3*t))/sr;let v=0;for(const[h,g]of parts)v+=g*Math.sin(TAU*p*h);a[i]=v*(1+rattle*Math.sin(TAU*p*.5))}
 add(a,filt(noise(sr,d+.08),sr,'bp',base*9,1.5),0,grit);return seamless(a,sr)};
const roll=(sr,f,q,am)=>{const a=filt(filt(noise(sr,2.1),sr,'bp',f,q),sr,'lp',f*2.4);if(am)map(a,sr,am);return seamless(a,sr,.1)};
const ticks=(sr,d,n,f,k,jit=0)=>{const a=buf(sr,d),c=filt(map(noise(sr,.03),sr,dec(k,.0003)),sr,'bp',f,2.5);for(let i=0;i<n;i++)addWrap(a,c,Math.round((i+uni()*jit)*a.length/n),.7+.3*uni());return a};
// Short, dry bursts. Filter before enveloping so the tails die at the edge.
const dust=(sr,d,f,q,k)=>map(filt(noise(sr,d),sr,'bp',f,q),sr,dec(k,.0006));
function paving(sr){
 // The joints reach the two tyres a wheelbase apart. Only the rough ones shake the chain.
 const a=map(roll(sr,850,.55),sr,()=>.23),h=tone(sr,.05,160,dec(95));
 for(let i=0;i<22;i++){
  const at=(i+.3+.16*rnd())*a.length/22,g=.3+.65*uni(),c=dust(sr,.05,440+uni()*250,1.3,100);
  for(const [offset,w] of [[0,g],[.14,g*.68]]){const j=Math.round(at+sr*offset);addWrap(a,c,j,w);addWrap(a,h,j,w*.27)}
  if(g>.66)for(let k=0;k<3;k++)addWrap(a,dust(sr,.025,2100+1600*uni(),3,210),Math.round(at+sr*(.01+.013*k+.004*rnd())),g*.42)
 }return a}
function gravel(sr){
 const a=map(roll(sr,490,.72),sr,()=>.56);
 for(let i=0;i<285;i++)addWrap(a,dust(sr,.03,800+3600*uni(),1+uni()*2,155+120*uni()),Math.floor(uni()*a.length),.13+.8*uni()**3);
 return a}
// Four wheel turns per second at rate 1. The pawls differ in pitch as well as tooth count.
const hub=(sr,teeth,f)=>add(ticks(sr,1,4*teeth,f,520,.025),ticks(sr,1,4*teeth,f*.53,320,.04),0,.45);
function chain(sr){
 const a=ticks(sr,2,96,1750,280,.13);add(a,ticks(sr,2,96,3100,380,.1),0,.33);
 return add(a,roll(sr,1050,1.6),0,.11)}
function disc(sr){
 // Broad shell resonances, not an engine note.
 const a=add(roll(sr,128,6),roll(sr,236,4),0,.42);
 return map(a,sr,t=>.84+.16*Math.cos(TAU*4*t))}
const pads=sr=>map(add(roll(sr,1250,.8),roll(sr,2650,6),0,.32),sr,t=>.88+.12*Math.sin(TAU*4*t));
function city(sr){const d=6,a=filt(filt(noise(sr,d+.3),sr,'lp',420),sr,'lp',700);map(a,sr,t=>.8+.2*Math.sin(TAU*t/3));add(a,filt(noise(sr,d+.3),sr,'bp',1100,.4),0,.06);const o=seamless(a,sr,.3);
 for(let i=0;i<3;i++){const f=300+uni()*140,h=map(add(tone(sr,.35,f,null,'saw'),tone(sr,.35,f*1.26,null,'saw')),sr,trap(.35,.03,.12));addWrap(o,filt(h,sr,'lp',900),Math.round(uni()*o.length),.012)}return o}
/* Crickets: four voices, each a burst of 3-4 short 4.3-4.9 kHz ticks, bursts per loop are whole numbers so the 6 s seam is silent-safe */
function crickets(sr){const D=6,a=buf(sr,D);[[17,4350],[19,4600],[22,4850],[25,4480]].forEach(([n,f],v)=>{const per=D/n,ph=uni()*per,k=3+(v&1),g=.5+.2*uni();for(let i=0;i<n;i++)for(let j=0;j<k;j++){const o=ph+i*per+j*.021;addWrap(a,tone(sr,.011,t=>f*(1-.03*t*60),t=>Math.sin(Math.PI*t/.011)**2),Math.round(o*sr),g*(1-.12*j))}});return a}
function birds(sr){const a=buf(sr,8);for(let i=0;i<22;i++){const f=2600+uni()*2600,n=1+(uni()*4|0),g=.25+.75*uni(),s=uni()*8,sw=uni()<.5?1:-1;for(let k=0;k<n;k++)addWrap(a,tone(sr,.07,t=>f*(1+sw*(t*5-.15))+180*Math.sin(TAU*38*t),trap(.07,.012,.03)),Math.round((s+k*.11)*sr),g)}return a}
function crowd(sr){const a=buf(sr,5),V='aeou';for(let i=0;i<70;i++){const f=95+uni()*130,d=.1+uni()*.22,v=voice(sr,d,p=>f*(1+.18*Math.sin(p*3+i)),V[uni()*4|0],V[uni()*4|0],.3);addWrap(a,v,Math.round(uni()*a.length),.3+.7*uni())}// Warm up the filter on the previous lap: a voice can straddle the join.
 const pad=Math.round(.01*sr),b=new Float32Array(pad+a.length);b.set(a.subarray(-pad));b.set(a,pad);return filt(b,sr,'lp',1800).slice(pad)}
// ---- one-shots
const bellHit=sr=>ring(sr,1.1,[[2350,.5,5],[3710,.3,7],[5900,.14,11],[1190,.1,9]]);
const bell=sr=>{const a=buf(sr,1.3),h=bellHit(sr);add(a,h,0,1,sr);add(a,h,.16,.9,sr);return a};
const honk=(sr,d,fs,lp)=>{const a=buf(sr,d);for(const f of fs)add(a,tone(sr,d,t=>f*(1-.012*Math.exp(-t*30)),null,'saw'),0,1/fs.length);return map(filt(a,sr,'lp',lp),sr,trap(d,.012,.06))};
const truck=sr=>{const d=1.2,a=honk(sr,d,[138,139.4,174,175.5,207],2200);for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*2.6);add(a,map(filt(noise(sr,d),sr,'bp',520,1),sr,trap(d,.02,.2)),0,.25);return a};
const glass=sr=>{const a=buf(sr,.9);add(a,filt(map(noise(sr,.12),sr,dec(35)),sr,'hp',2500),0,1);for(let i=0;i<34;i++){const t=(uni()**2)*.55;add(a,tone(sr,.12,2200+uni()*6500,dec(35+uni()*60)),t,.32*(1-t),sr)}return a};
const crash=sr=>{const a=buf(sr,1.4);add(a,tone(sr,.3,t=>40+90*Math.exp(-t*20),dec(12)),0,1.2);add(a,filt(map(noise(sr,.5),sr,dec(11)),sr,'lp',2600),0,.9);
 add(a,ring(sr,1,[[211,.3,7],[387,.25,6],[733,.18,8],[1291,.12,10],[2113,.08,12]]),.03,1,sr);for(let i=0;i<9;i++){const t=.1+uni()*.8;add(a,ring(sr,.18,[[500+uni()*2400,.25,30],[900+uni()*3000,.12,45]]),t,1-t*.7,sr);add(a,filt(map(noise(sr,.05),sr,dec(80)),sr,'bp',1500+uni()*2000,2),t,.6,sr)}return a};
const bin=sr=>{const a=buf(sr,1.1);for(const[t,g]of[[0,1],[.17,.6],[.3,.4],[.38,.25],[.55,.18]]){add(a,ring(sr,.45,[[128,.7,11],[203,.55,13],[344,.4,15],[590,.25,18],[1020,.12,25]]),t,g,sr);add(a,filt(map(noise(sr,.08),sr,dec(55)),sr,'bp',900,1),t,g*.8,sr)}return a};
const thud=sr=>add(tone(sr,.25,t=>55+70*Math.exp(-t*35),dec(18)),filt(map(noise(sr,.25),sr,dec(28)),sr,'lp',900),0,.9);
const box=sr=>add(thud(sr),filt(map(noise(sr,.25),sr,dec(20)),sr,'bp',1400,.8),0,.5);
const step=(sr,f)=>add(add(buf(sr,.12),filt(map(noise(sr,.09),sr,dec(65,.004)),sr,'bp',f,.9)),tone(sr,.07,95,dec(55)),0,.35);
const tick=sr=>tone(sr,.05,1500,dec(90));
const skid=sr=>{const a=add(filt(noise(sr,1.1),sr,'bp',2100,9),filt(noise(sr,1.1),sr,'bp',760,3),0,.35);map(a,sr,t=>1+.3*Math.sin(TAU*31*t));return seamless(a,sr,.1)};
// the bike leaving the ground and coming back, a body on the asphalt
const hop=sr=>{const a=buf(sr,.3);add(a,tone(sr,.16,t=>130+520*t,dec(20)),0,.8);add(a,map(filt(noise(sr,.26),sr,'bp',t=>600+4200*t,1.5),sr,trap(.26,.08,.14)),0,.7);add(a,ring(sr,.12,[[930,.3,40],[1570,.2,55]]),0,.6,sr);return a};
const land=sr=>{const a=buf(sr,.55);add(a,thud(sr),0,1);add(a,thud(sr),.07,.6,sr);for(let i=0;i<7;i++)add(a,filt(map(noise(sr,.025),sr,dec(160)),sr,'bp',2400+uni()*1800,3),.03+i*.028*(1+uni()*.3),.8*(1-i/9),sr);add(a,ring(sr,.25,[[610,.25,22],[1240,.18,30]]),.02,1,sr);return a};
const body=sr=>{const a=buf(sr,.6);for(const[t,g]of[[0,1],[.13,.55]]){add(a,tone(sr,.2,x=>48+60*Math.exp(-x*30),dec(19)),t,g,sr);add(a,filt(map(noise(sr,.16),sr,dec(28,.004)),sr,'lp',700),t,g*.9,sr)}return a};

// Unvoiced air through the mouth: the resonances brighten on the intake,
// then drift down as the lips close. No oscillator or continuous breathing loop.
function puff(sr,d,f,inward=false){
 const a=noise(sr,d),b=filt(a,sr,'bp',t=>f*(inward?.78+.42*t/d:1.16-.46*t/d),2.1);
 add(b,filt(a,sr,'bp',f*2.35,2.7),0,inward?.39:.18);
 return map(b,sr,t=>Math.sin(Math.PI*(t/d)**(inward?1.45:.66))**1.6*(.91+.09*Math.sin(47*t)))}
function spent(sr){const a=buf(sr,.64);add(a,puff(sr,.19,1080,true),0,.68);return add(a,puff(sr,.41,600),.22,1,sr)}
const rub=sr=>{const env=trap(.23,.015,.11);return map(filt(noise(sr,.23),sr,'bp',t=>570+160*Math.sin(71*t)+2200*t,1.3),sr,t=>env(t)*(.76+.18*Math.sin(t*129)+.06*Math.sin(t*283)))};
const saved=sr=>add(add(dust(sr,.17,315,1.4,28),dust(sr,.08,660,2,57),.048,.55,sr),dust(sr,.03,2300,3,155),.08,.32,sr);
const rail=sr=>add(ring(sr,.24,[[360,.25,28],[1060,.18,25],[2480,.08,45]]),dust(sr,.045,820,1.3,95));
const cloth=(sr,d,f)=>map(filt(noise(sr,d),sr,'bp',t=>f*(1+.4*Math.sin(6*t/d)),.9),sr,trap(d,.035,d*.62));
// ---- the body, the enduro, tricks, jingles
const grind=sr=>{// a pedal along the kerb: a bright ringing noise that stutters
 const a=noise(sr,1.1),b=add(add(filt(a,sr,'bp',3100,5),filt(a,sr,'bp',4700,8),0,.7),filt(a,sr,'bp',1240,4),0,.6);let g=1;map(b,sr,(t,i)=>{if(!(i%(sr/140|0)))g=.45+.55*uni();return g});return seamless(b,sr,.1)};
const bark=(sr,f,n)=>{const a=buf(sr,.3*n+.1);for(let i=0;i<n;i++){const s=tone(sr,.17,t=>f*(1+.5*Math.sin(Math.PI*t/.17))*(1+.06*rnd()),null,'saw');for(let j=0;j<s.length;j++)s[j]+=rnd()*.5;const o=filt(s,sr,'bp',f*2.6,1.8);add(o,filt(s,sr,'bp',f*5,3),0,.5);add(a,map(o,sr,trap(.17,.012,.09)),i*.3*(1+.1*uni()),1-.15*i,sr)}return a};
// ---- instruments of the radio: recorded at the pitch in radio.js
// ---- jingles, written with the same instruments
import {WEATHER_SOUNDS} from '../weather.js';
export const SOUNDS={
 ...WEATHER_SOUNDS,
 breathIn:['shot',.17,sr=>puff(sr,.32,1010,true)],breathOut:['shot',.18,sr=>puff(sr,.41,710)],
 spent:['shot',.22,spent],rested:['shot',.15,sr=>puff(sr,.56,525)],
 warn:['shot',.20,sr=>puff(sr,.16,1380,true)],saved:['shot',.28,saved],rub:['shot',.25,rub],rail:['shot',.35,rail],
 thrown:['shot',.27,sr=>add(cloth(sr,.24,1000),dust(sr,.08,370,1.4,65),.03,.82,sr)],
 up:['shot',.24,sr=>add(cloth(sr,.34,650),step(sr,540),.18,.72,sr)],
 hop:['shot',.45,hop],land:['shot',.75,land],landSoft:['shot',.46,sr=>add(filt(land(sr),sr,'lp',390),cloth(sr,.2,900),0,.62)],body:['shot',.85,body],
 grind:['loop',.6,grind],
 asphalt:['loop',.6,sr=>roll(sr,570,.55,t=>.88+.08*Math.sin(13*t)+.04*Math.sin(46*t))],
 paving:['loop',.7,paving],gravel:['loop',.65,gravel],
 grass:['loop',.6,sr=>add(roll(sr,360,.7),roll(sr,2100,1.1,t=>.55+.24*Math.sin(23*t)+.17*Math.sin(55*t)),0,.46)],
 wind:['loop',.6,sr=>seamless(map(filt(noise(sr,4.3),sr,'bp',t=>330+90*Math.sin(TAU*t/2),.6),sr,t=>.75+.25*Math.sin(TAU*t*.75)),sr,.3)],
 freewheel:['loop',.6,sr=>hub(sr,18,2400)],roadHub:['loop',.6,sr=>hub(sr,30,3400)],ttHub:['loop',.6,sr=>hub(sr,36,1950)],
 disc:['loop',.6,disc],chain:['loop',.6,chain],pads:['loop',.6,pads],
 skid:['loop',.6,skid],
 engine:['loop',.5,sr=>motor(sr,52,[[1,.9],[2,.8],[3,.5],[4,.35],[6,.2],[8,.12]],.6,.35)],
 city:['loop',.45,city],birds:['loop',.4,birds],crickets:['loop',.4,crickets],crowd:['loop',.5,crowd],
 bell:['shot',.6,bell],truck:['shot',.95,truck],
 carhorn:['shot',.7,sr=>honk(sr,.45,[398,502],3000)],carhorn2:['shot',.7,sr=>{const a=buf(sr,.8),h=honk(sr,.2,[350,440],2600);add(a,h,0,1,sr);add(a,honk(sr,.45,[350,440],2600),.28,1,sr);return a}],
 crash:['shot',.95,crash],bin:['shot',.85,bin],glass:['shot',.7,glass],thud:['shot',.8,thud],box:['shot',.75,box],
 step:['shot',.35,sr=>step(sr,700)],step2:['shot',.35,sr=>step(sr,950)],stepgrass:['shot',.3,sr=>step(sr,2600)],
 stepgravel:['shot',.34,sr=>{const a=step(sr,540);for(let i=0;i<12;i++)add(a,dust(sr,.03,1100+uni()*2500,2,170),uni()*.08,.42,sr);return a}],
 tick:['shot',.18,tick],
 bark:['shot',.7,sr=>bark(sr,310,2)],bark2:['shot',.75,sr=>bark(sr,190,3)],
 grunt:['shot',.55,sr=>voice(sr,.22,p=>150-60*p,'o','u',.35)],
};
export function render(name,sr){const[,peak,f]=SOUNDS[name];seed=7+[...name].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,0)%100000;const a=f(sr);let m=0,dc=0;for(const v of a)dc+=v;dc/=a.length;for(let i=0;i<a.length;i++){a[i]-=dc;m=Math.max(m,Math.abs(a[i]))}const k=peak/(m||1);for(let i=0;i<a.length;i++)a[i]*=k;return a}
