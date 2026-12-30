/* The weather and the hour: state, forecast, numbers for the other modules, sounds. No three, no page: runs in node and in the synth worker.
 * The picture is weather-fx.js, the light is light.js.
 *
 * createWeather(ctx, {seed, hour}) -> {
 *   update(dt)            once a step, after game.update (it reads ctx.game.state.clock and .day)
 *   state                 {kind, prev, rain, wet, snow, fog, wind, cloud, temp, hour} + smog, dust, heat (shimmer over the road), storm, pool, ditch, night, power, flash
 *                         all 0..1 except temp (degrees), hour (0..24), date (0 = 16 August, 1 = 20 September; state.date of the game if it is a number, else from the day) and the two names
 *   set(kind, seconds, {snap, hold}) force a kind for that long (default: until the day changes); set(null) lets it go; snap: at once, no transition; hold: stays when the day changes
 *   forecast(n)           [{hour, kind, name, temp}] the next n changes of the plan
 *   grip(surface)         multiplier of the grip: 'road' | 'paving' | 'grass' | 'ditch' | 'leaves'
 *   visibility            metres
 *   mods                  numbers for the others, see MODS below
 *   sound(set, play, paused)  called by audio.js thirty times a second }
 * Bus: weather{kind,prev,name} when it turns · weather:flash{x,z,d} · weather:thunder{x,z,d,gain} d/343 s later */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
/** the day of the pavements: [hour, share of the passers-by], smooth like the day of the streets in traffic.js */
const PEOPLE=[[0,.25],[4,.08],[8,.5],[12,1],[19,1],[22,.6],[24,.25]];
export function peopleHour(h){h=(h%24+24)%24;let i=1;while(PEOPLE[i][0]<h)i++;const a=PEOPLE[i-1],b=PEOPLE[i],t=(h-a[0])/(b[0]-a[0]),k=t*t*(3-2*t);return a[1]+(b[1]-a[1])*k}
/** share of the passers-by at hour h in rain 0…1: in heavy rain about half stay at home */
export const peopleShare=(h,rain=0)=>Math.max(.04,peopleHour(h)*(1-.5*clamp(rain)));
/** the hour of the late-afternoon look the game was painted for */
export const ANCHOR=15.93;
// what every kind drives towards. dt = degrees on top of the season
export const KINDS={
 clear:{name:'Ясно',rain:0,snowfall:0,fog:0,smog:0,storm:0,wind:.15,cloud:.05,ice:0,dt:0},
 cloudy:{name:'Облачно',rain:0,snowfall:0,fog:0,smog:.05,storm:0,wind:.3,cloud:.75,ice:0,dt:-3},
 drizzle:{name:'Морось',rain:.3,snowfall:0,fog:.1,smog:0,storm:0,wind:.25,cloud:.88,ice:0,dt:-5},
 rain:{name:'Дождь',rain:.72,snowfall:0,fog:.12,smog:0,storm:0,wind:.45,cloud:.96,ice:0,dt:-7},
 heavy:{name:'Тяжёлые тучи',rain:0,snowfall:0,fog:.03,smog:0,storm:0,wind:.22,cloud:.86,gap:1,ice:0,dt:-3}/* dark clouds with a clear strip under them: at sunset the sun shines in from the side */,
 gloom:{name:'Тучи и туман',rain:0,snowfall:0,fog:.48,smog:0,storm:0,wind:.1,cloud:.93,gap:.5,ice:0,dt:-4}/* the ride begins with it: a low dark ceiling, and the streets pale after three or four blocks */,
 after:{name:'После дождя',rain:0,snowfall:0,fog:.05,smog:0,storm:0,wind:.12,cloud:.72,gap:.85,ice:0,dt:-5}/* the shower has gone, everything is still wet */,
 thunderstorm:{name:'Гроза',rain:1,snowfall:0,fog:.15,smog:0,storm:1,wind:.95,cloud:1,ice:0,dt:-7},
 dust:{name:'Пыльный ветер',rain:0,snowfall:0,fog:0,smog:.1,dust:1,storm:0,wind:1,cloud:.4,ice:0,dt:-1},
 fog:{name:'Туман',rain:0,snowfall:0,fog:1,smog:0,storm:0,wind:.04,cloud:.7,ice:0,dt:-3},
 smog:{name:'Дымка',rain:0,snowfall:0,fog:0,smog:1,storm:0,wind:.03,cloud:.35,ice:0,dt:-1},
 snow:{name:'Снег',rain:0,snowfall:.85,fog:.12,smog:0,storm:0,wind:.35,cloud:.95,ice:.1,dt:-4,max:0},
 ice:{name:'Гололёд',rain:0,snowfall:0,fog:.05,smog:.15,storm:0,wind:.12,cloud:.5,ice:1,dt:-6,max:-1}};
// ---------------------------------------------------------------- grip: what is left of it at full strength of each condition
export const GRIP={
 //        wet  snow  ice
 road:   [.76, .62, .48],
 paving: [.70, .60, .46],
 grass:  [.74, .74, .80],
 ditch:  [.80, .80, .70],
 leaves: [.82, .85, .80]};// leaves are slippery already (drive.js), the rain only makes them worse
// ---------------------------------------------------------------- the plan: a chain of kinds, the same for the same seed and day
/** Day 1 is 16 August, day 36 is 20 September; later days stay in September. Snow and ice are switched off: never planned, never forecast, set() refuses them */
export const WINTER=false,DAYS=36;
const COLD={snow:1,ice:1},SEASON=[// till day · how often
 {to:16,w:{clear:4.2,cloudy:2.2,dust:1.2,drizzle:.8,rain:1,thunderstorm:1.1,smog:1.5}},
 {to:DAYS,w:{clear:2.7,cloudy:3,dust:.9,drizzle:1.8,rain:2.2,thunderstorm:1.1,smog:1.6}}];
// what can follow what: rain comes out of clouds, a storm sometimes out of a dust wind, haze needs still air. Fog is not in the chain: it lies in the early morning only
const SHOWER={drizzle:1,rain:1,thunderstorm:1};
const NEXT={clear:['clear','cloudy','cloudy','smog','dust'],cloudy:['clear','drizzle','rain','thunderstorm','cloudy'],dust:['thunderstorm','cloudy','clear'],drizzle:['rain','cloudy','drizzle'],rain:['drizzle','cloudy','thunderstorm','rain'],
 thunderstorm:['rain','drizzle','cloudy'],smog:['smog','cloudy','clear']};
/** the date as one number: 0 = 16 August, 1 = 20 September */
export const dateOf=day=>(dayOf(day)-1)/(DAYS-1);
const dayOf=day=>Math.min(DAYS,Math.max(1,day|0));
export const season=day=>SEASON[dayOf(day)>SEASON[0].to?1:0];
/** degrees: 34 in the afternoon of the first day, 14 before sunrise on the last */
export const tempAt=(h,day=1)=>{const k=(dayOf(day)-1)/(DAYS-1),hi=34-8*k,lo=21-7*k;return hi-(hi-lo)*(1-Math.cos((h-15.5)/24*2*Math.PI))/2};
const hash=(a,b,c)=>{let h=Math.imul(a|0,73856093)^Math.imul(b|0,19349663)^Math.imul(c|0,83492791);h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^h>>>16)>>>0)/4294967296};
/** [{from, kind}] from = minutes since midnight, a shift is 12:00 … 24:00 */
export function plan(seed,day){
 // the first day shows the town as it was painted, and then what the sky can do
 if(day<=1)return[{from:0,kind:'clear'},{from:970,kind:'cloudy'},{from:1015,kind:'rain'},{from:1100,kind:'thunderstorm'},{from:1165,kind:'drizzle'},{from:1220,kind:'after'},{from:1280,kind:'clear'}];
 const S=season(day),out=[],start=Object.keys(S.w).filter(k=>k!=='thunderstorm'&&k!=='rain');let t=0,prev=null;
 if(hash(seed,day,901)<.2+.25*(dayOf(day)/DAYS)){out.push({from:0,kind:'cloudy'},{from:270+hash(seed,day,902)*60,kind:'fog'});t=480+hash(seed,day,903)*70}
 for(let i=0;t<1440;i++){const L=prev?NEXT[prev]:start;let all=0;for(const k of L)all+=S.w[k];let r=hash(seed,day,i*2)*all,kind=L[0];for(const k of L){kind=k;if((r-=S.w[k])<=0)break}
  if(kind!==prev)out.push({from:Math.round(t),kind});prev=kind;const d=hash(seed,day,i*2+1);t+=t<690?690-t+d*110:kind==='thunderstorm'?60+d*50:kind==='dust'?50+d*50:95+d*130}
 // a shower leaves a wet town behind it: up to an hour of what comes next belongs to that
 for(let i=out.length-1;i>0;i--)if(SHOWER[out[i-1].kind]&&!SHOWER[out[i].kind]){const a=out[i].from,b=out[i+1]?.from??1440,L=40+Math.round(hash(seed,day,700+i)*25);if(b-a>L+30)out.splice(i,1,{from:a,kind:'after'},{from:a+L,kind:out[i].kind});else out[i]={from:a,kind:'after'}}
 return out}
/** 0 by day, 1 when the lamps are the only light; sunset 18:50 on the first day, 17:50 on the last */
export const nightAt=(h,day=1)=>{const s=sunAt(h,day);return ss(5,-7,s.el)};
const RAD=Math.PI/180,LAT=43.26*RAD,DEC=13.8,sunOut={el:0,az:0};
/** degrees above the horizon and azimuth (0 north, 90 east). The heights are those of Almaty (UTC+5); the azimuth is turned so that ANCHOR on day 1 gives exactly the painted sun, 31° at 238°. Writes into one object */
export function sunAt(hour,day=1,out=sunOut){
 const dec=(DEC-12.8*(dayOf(day)-1)/(DAYS-1))*RAD,H=(hour-NOON)*15*RAD,sl=Math.sin(LAT),cl=Math.cos(LAT),sd=Math.sin(dec),cd=Math.cos(dec);
 out.el=Math.asin(clamp(sl*sd+cl*cd*Math.cos(H),-1,1))/RAD;out.az=180+TURN+Math.atan2(Math.sin(H)*cd,Math.cos(H)*sl*cd-sd*cl)/RAD;return out}
const D0=DEC*RAD,H0=Math.acos((Math.sin(31*RAD)-Math.sin(LAT)*Math.sin(D0))/(Math.cos(LAT)*Math.cos(D0))),NOON=ANCHOR-H0/RAD/15,TURN=58-Math.atan2(Math.sin(H0)*Math.cos(D0),Math.cos(H0)*Math.sin(LAT)*Math.cos(D0)-Math.sin(D0)*Math.cos(LAT))/RAD;

export function createWeather(ctx={},{seed,hour=null}={}){
 const bus=ctx.bus,emit=(n,p)=>bus?.emit(n,p),G=()=>ctx.app?.state;
 const s={kind:'clear',prev:'clear',rain:0,wet:0,snow:0,fog:0,wind:.15,cloud:.05,gap:0,temp:33,hour:ANCHOR,smog:0,dust:0,heat:0,storm:0,snowfall:0,ice:0,pool:0,ditch:0,night:0,power:1,flash:0,day:1,date:0};
 /** MODS, all 1 (or 0) in fair weather. carSpeed, density: traffic · run: pace of people without an umbrella · umbrella: share of people under one */
 const mods={carSpeed:1,density:1,run:1,umbrella:0};
 let sd=seed,list=null,listSeed=null,listDay=0,force=null,vis=20000,strikeT=6,started=false,q=0;const roar=[];
 const rnd=()=>{q=(q+1)|0;return hash(sd|0,s.day*977+q,71)};// the flashes repeat too
 const seedOf=()=>{if(sd!==undefined)return sd;const g=G();if(!g)return sd=1;g.wx??={seed:1+Math.floor(Math.random()*1e6)};return sd=g.wx.seed};
 const todays=()=>{const k=seedOf();if(k!==listSeed||s.day!==listDay){listSeed=k;listDay=s.day;list=plan(k,s.day)}return list};
 const planned=m=>{const L=todays();let k=L[0].kind;for(let i=0;i<L.length;i++)if(L[i].from<=m)k=L[i].kind;return k};
 const warm=(kind,h)=>{const K=KINDS[kind],t=Math.max(14,tempAt(h,s.day)+K.dt);return K.max!==undefined?Math.min(K.max,t):t};
 function turn(kind){if(kind===s.kind)return;s.prev=s.kind;s.kind=kind;emit('weather',{kind,prev:s.prev,name:KINDS[kind].name})}
 function set(kind,seconds=Infinity,{snap=false,...o}={}){
  if(kind===null||kind===undefined){force=null;return true}if(!KINDS[kind]||COLD[kind]&&!WINTER)return false;
  force={kind,t:seconds,day:s.day,...o};turn(kind);if(snap)settle();return true}
 /** everything where it would be after an hour of this */
 function settle(){const K=KINDS[s.kind];for(const k of FAST)s[k]=k==='wind'?force?.wind??K.wind:K[k]||0;s.temp=force?.temp??warm(s.kind,s.hour);s.wet=wetGoal();s.pool=poolGoal();s.snow=s.snowfall>0?.85:s.kind==='ice'?.18:0;s.ditch=force?.ditch??(s.rain>.6?s.rain*.8:s.kind==='after'?.45:0);s.power=power;numbers()}
 const FAST=['rain','snowfall','fog','smog','dust','storm','wind','cloud','ice','gap'],RATE={gap:22,rain:14,snowfall:16,fog:26,smog:34,dust:9,storm:10,wind:12,cloud:18,ice:30};const power=1;
 const wetGoal=()=>clamp(Math.max(s.rain*2.2,s.kind==='after'?.82:0,s.fog*.35,s.snow>.05&&s.temp>.5?.8:0,s.snowfall*.35));
 const poolGoal=()=>clamp(Math.max(s.rain*1.15,s.kind==='after'?.6:0));
 function lightning(dt){
  if(s.flash>0)s.flash=Math.max(0,s.flash-dt*3.2);
  if(s.storm>.5&&(strikeT-=dt)<=0){strikeT=5+rnd()*15;const p=ctx.player,a=rnd()*6.283,d=250+rnd()*rnd()*3200;s.flash=1-d/6000;const e={x:(p?.x||0)+Math.cos(a)*d,z:(p?.z||0)+Math.sin(a)*d,d,gain:clamp(1.15-d/3600,.2,1)};roar.push({t:d/343,e});emit('weather:flash',e)}
  for(let i=roar.length-1;i>=0;i--)if((roar[i].t-=dt)<=0){const e=roar[i].e;roar.splice(i,1);thunder.push(e);emit('weather:thunder',e)}}
 const thunder=[];
 function numbers(){
  const r=s.rain,w=Math.max(s.snow,s.snowfall*.7),i=s.ice,f=clamp(s.fog+s.smog*.5);
  mods.carSpeed=1-Math.min(.45,.2*Math.max(r,s.wet*.5)+.28*w+.3*i+.3*f+.15*s.dust);mods.density=1+.3*Math.max(r,w);mods.run=1+.6*ss(.2,.7,r);mods.umbrella=.45*ss(.12,.35,r);
  // north and low lies the haze, up the slope it thins out
  s.heat=ss(27,34,s.temp)*(1-s.wet)*(1-s.cloud)*(1-s.night);const y=ctx.gy&&ctx.player?ctx.gy(ctx.player.x,ctx.player.z):0,low=clamp(1-y/220,.35,1.35);s.haze=s.smog*low;
  const k=.0007-.00028*s.night+.0115*s.fog*s.fog+.0060*s.haze+.0042*s.dust+.0014*r+.0016*s.storm*r+.0042*s.snowfall*(.5+.5*s.wind);vis=Math.min(20000,1.73/k);
  // traffic and people read these; both default to 1
  const sim=ctx.tr?.sim;if(sim){sim.wx=mods.carSpeed;sim.wxDensity=mods.density;sim.hour=s.hour}const L=ctx.tr?.people?.list;if(L)L.wx=mods.run;
  const ps=ctx.tr?.people?.sim;if(ps)ps.share=peopleShare(s.hour,r)}
 function update(dt){
  if(!(dt>0))return;const g=G(),m=hour!==null?hour*60:g&&g.clock!==undefined?g.clock:s.hour*60+dt*.8;const day=g?.today||g?.day||s.day;if(day!==s.day){s.day=day;if(started&&force&&!force.hold&&force.t===Infinity)force=null}
  s.hour=(m/60)%24;s.night=nightAt(s.hour,s.day);
  if(force&&(force.t-=dt)<=0)force=null;const kind=force?.kind||planned(m%1440);
  turn(kind);
  s.date=typeof g?.date==='number'?g.date:dateOf(s.day);if(!started){started=true;settle()}
  const K=KINDS[kind];for(let i=0;i<FAST.length;i++){const k=FAST[i],to=k==='wind'?force?.wind??K.wind:K[k]||0;s[k]+=(to-s[k])*(1-Math.exp(-dt*2.3/RATE[k]));if(Math.abs(to-s[k])<.002)s[k]=to}
  s.temp+=((force?.temp??warm(kind,s.hour))-s.temp)*(1-Math.exp(-dt/22));s.power+=(power-s.power)*(1-Math.exp(-dt*4));
  // the ground remembers: wet in twenty seconds, dry in two or three minutes, puddles last longer, the ditches run after the rain has gone
  const wg=wetGoal();s.wet=wg>s.wet?Math.min(wg,s.wet+dt*(.02+.07*s.rain)):Math.max(wg,s.wet-dt*(.0045+.004*s.wind+.004*(1-s.cloud)));
  const pg=poolGoal();s.pool=pg>s.pool?Math.min(pg,s.pool+dt*(.008+.016*s.rain)):Math.max(pg,s.pool-dt*.0035);
  const dg=force?.ditch??(s.rain>.5?s.rain:0);s.ditch=dg>s.ditch?Math.min(dg,s.ditch+dt*.014):Math.max(0,s.ditch-dt*.0028);
  s.snow=clamp(s.snow+dt*(s.snowfall>.05&&s.temp<1?.013*s.snowfall:s.temp>.5?-.004*(1+s.temp*.3)-.02*s.rain:0));if(kind==='ice'&&s.snow<.18)s.snow=Math.min(.18,s.snow+dt*.01);
  lightning(dt);numbers()}
 const forecast=(n=4)=>{const m=s.hour*60,L=todays(),o=force?[{hour:s.hour,kind:force.kind}]:[];for(const e of L)if(e.from>m)o.push({hour:e.from/60,kind:e.kind});return o.slice(0,n).map(e=>({hour:Math.round(e.hour*100)/100,kind:e.kind,name:KINDS[e.kind].name,temp:Math.round(warm(e.kind,e.hour))}))};
 const grip=(surface='road')=>{const g=GRIP[surface]||GRIP.road;return(1-(1-g[0])*s.wet*(1-.6*s.snow))*(1-(1-g[1])*s.snow)*(1-(1-g[2])*s.ice)};
 /** loops and the thunder for audio.js: set(name, gain, rate), play(name, {x,z,gain,rate,ref}) */
 const sound=(set,play,paused=false)=>{const on=paused?0:1,v=Math.abs(ctx.player?.v||0),r=s.rain;
  set('city_rain',on*Math.sqrt(r)*.62,.92+r*.12);set('city_hood',on*r*(.3+Math.min(.3,v*.02)),.9+Math.min(.35,v*.018));set('city_gale',on*clamp(s.wind*1.2-.42)*.7,.85+s.wind*.25);set('city_ditch',on*s.ditch*.22,1);set('city_hiss',on*s.wet*(1-s.snow)*Math.min(1,v/11)*.42,.75+Math.min(.6,v*.03));
  while(thunder.length){const e=thunder.shift();if(!paused)play(e.d<900?'city_thunder':'city_rumble',{gain:e.gain,rate:.85+.3*rnd()})}};
 const api={state:s,mods,update,set,forecast,grip,sound,settle,get visibility(){return vis},get forced(){return!!force},plan:()=>todays()};
 numbers();return api}

// ---------------------------------------------------------------- sounds, rendered sample by sample like the rest of src/ui/synth.js: [kind, peak, f(sample rate)]
let rs=1;const rn=()=>{rs=(rs*48271)%2147483647;return rs/1073741823.5-1},un=()=>rn()*.5+.5;
const noise=(sr,d)=>{const a=new Float32Array(Math.round(sr*d));for(let i=0;i<a.length;i++)a[i]=rn();return a};
/** one-pole low pass; f may follow the time */
const lp=(a,sr,f)=>{let y=0,k=0;for(let i=0;i<a.length;i++){if(!(i&31))k=1-Math.exp(-6.2832*(typeof f==='function'?f(i/sr):f)/sr);y+=(a[i]-y)*k;a[i]=y}return a};
const hp=(a,sr,f)=>{let y=0;const k=1-Math.exp(-6.2832*f/sr);for(let i=0;i<a.length;i++){y+=(a[i]-y)*k;a[i]-=y}return a};
const sum=(a,b,g)=>{for(let i=0;i<a.length;i++)a[i]+=(b[i]||0)*g;return a};
const loop=(a,sr,x)=>{const n=Math.round(sr*x),o=a.slice(0,a.length-n);for(let i=0;i<n;i++){const k=i/n;o[i]=a[i]*Math.sqrt(k)+a[a.length-n+i]*Math.sqrt(1-k)}return o};
/** single drops: a short tone that falls in pitch, wrapped round the end of the loop */
const drops=(a,sr,n,f0,f1,k,g)=>{for(let i=0;i<n;i++){const at=Math.floor(un()*a.length),f=f0+un()*(f1-f0),v=g*(.2+.8*un()**3),L=Math.round(sr*5/k);let p=0;for(let j=0;j<L;j++){const t=j/sr;p+=f*(1-t*k*.08)/sr;a[(at+j)%a.length]+=Math.sin(6.2832*p)*Math.exp(-t*k)*v}}return a};
const rainS=sr=>{rs=101;const a=hp(lp(noise(sr,5.4),sr,5200),sr,500);sum(a,lp(noise(sr,5.4),sr,900),.5);return drops(loop(a,sr,.4),sr,900,900,4200,220,.35)};
const hoodS=sr=>{rs=211;const a=lp(noise(sr,4.3),sr,380);for(let i=0;i<a.length;i++)a[i]*=.5;return drops(loop(a,sr,.3),sr,520,170,620,95,.8)};// on the cloth, right by the ears
const galeS=sr=>{rs=307;const d=9,a=noise(sr,d+.6),t1=t=>240+170*Math.sin(t*2.0944)+120*Math.sin(t*3.4907+1);lp(a,sr,t1);lp(a,sr,900);for(let i=0;i<a.length;i++){const t=i/sr;a[i]*=.55+.45*Math.sin(t*1.3963+.6*Math.sin(t*2.0944))}return loop(a,sr,.6)};
const ditchS=sr=>{rs=401;const a=hp(lp(noise(sr,4.3),sr,1300),sr,220);return drops(loop(a,sr,.3),sr,260,260,900,38,.55)};
const hissS=sr=>{rs=503;const a=hp(lp(noise(sr,2.3),sr,6500),sr,1500);return loop(a,sr,.2)};
/** near: a crack, then the roll; far: the roll only */
const thunderS=near=>sr=>{rs=near?601:701;const d=near?5.5:7,a=noise(sr,d),b=noise(sr,d);lp(a,sr,t=>near?90+1400*Math.exp(-t*2.6):70+120*Math.exp(-t*.8));lp(a,sr,near?1500:260);const P=[];for(let i=0;i<9;i++)P.push([un()*d*.7,.3+un()*.7,.18+un()*.5]);
 for(let i=0;i<a.length;i++){const t=i/sr;let e=near?Math.exp(-t*1.1)*1.2:.25*Math.min(1,t*2);for(const p of P)if(t>p[0])e+=p[1]*Math.min(1,(t-p[0])*18)*Math.exp(-(t-p[0])/p[2])*.8;a[i]*=e*Math.min(1,(d-t)*1.2)}
 if(near){hp(b,sr,900);for(let i=0;i<sr*.35;i++){const t=i/sr;a[i]+=b[i]*Math.exp(-t*15)*.5*(1+.8*Math.sign(Math.sin(t*330+Math.sin(t*90)*4)))}}return a};
/** names start with city_, so audio.js puts them into the group "city" */
export const WEATHER_SOUNDS={city_rain:['loop',.55,rainS],city_hood:['loop',.5,hoodS],city_gale:['loop',.6,galeS],city_ditch:['loop',.45,ditchS],city_hiss:['loop',.45,hissS],city_thunder:['shot',.95,thunderS(true)],city_rumble:['shot',.8,thunderS(false)]};
