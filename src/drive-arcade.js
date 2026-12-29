// ?drive=arcade: the riding before src/bike.js, with held slides, tricks and pushes. Kept only to compare; nothing new goes in here.
// The player: the vehicle, tricks, being thrown off, getting back on, walking (foot.js). No rendering, runs in node (tools/test-drive.mjs).
// x,z = rear wheel contact while riding, the feet on foot. a = heading, forward = (-sin a, -cos a), positive = left.
// steer, lean, yaw rate, lateral speed: positive = left. y = height of the floor under him (kerbs, ramps), air = height above that floor.
//
// The ride is this model and not a rigid body: a two-wheeler in a rigid-body engine needs an invisible balance controller that fights
// every contact. It is an arcade model on purpose. Along the ground he has a speed S, a direction of travel and
// a nose; the angle between the two is the slip. With grip the direction of travel runs after the nose; on the handbrake the bars choose
// the slip and the slip bends the path, so a slide can be held for as long as he likes. Upwards he is a ball: he follows the ground while
// it pushes, and flies when it falls away faster than he would. Rapier takes over when control is lost.
//
// with setRig(rig, lay) the wheels on the ground are a motorcycle of Jolt with an arcade layer (src/jolt/rig.js): weight, tyres, lean, slides.
// This file still says how hard it pulls, brakes and slides (SPEC, tune()), and does everything else: flying, collisions, tricks, falling.
// Without a rig (?drive=old, or the engine did not load) the old model below rides on. me.pose is the frame as it has to be drawn, see seatPose.
//
// step(dt, inp): throttle, brake 0..1, steer -1..1 (left +), boost (out of the saddle), space held (tap = hop, hold = handbrake), wheelie held,
// skip / hop: one-frame presses, hand: handbrake directly; on foot mx, mz, run, hop.
import {LEN,HW} from './traffic.js';import {createFoot} from './foot.js';import {PACE} from './motion.js';import {turnCranks} from './gait.js';import {seedPose} from './ragdoll.js';import {rotate} from './physics.js';import {level} from './solids.js';import {createWheels,WHEEL} from './jolt/wheels.js';
export const G=9.81,TUNE={boost:1.3};
/** Downhill he is let off the leash: pull = share of gravity (1 = real, this is an arcade), per = m/s of extra top speed per unit of grade, max = the most of it,
 *  up / bleed = how fast the extra comes and goes, m/s per second. 5% of slope: +16 km/h, 10%: +32, from 14%: +45. */
export const HILL={pull:1.8,per:90,max:12.5,up:9,bleed:1.6};
/** wb: wheelbase; vmax m/s; acc, brake m/s² as in the shop (punch, below, is what the arcade makes of them); lat: side grip m/s² at full lock;
 *  yaw: how fast the nose answers, 1/s; slide: [how sharply a slide bends, how much speed it costs m/s²]; hop: take-off speed standing and flat out, m/s;
 *  lift: how readily the front wheel comes up; crash: speed straight into a wall (m/s) that throws the rider */
export const SPEC={
 // a city bicycle with 28 inch wheels: 30 km/h on the flat, about 45 when he stands on the pedals
 bike:{wb:1.08,vmax:30/3.6,acc:3.6,punch:1.5,brake:7,grip:1.05,lat:11,yaw:10,slide:[1.1,1.1],hop:[2.6,3.3],lift:.5,crash:8.5}};
// by surface: side grip, rolling drag m/s², share of the top speed
const SURF={road:[1,.14,1],paving:[.95,.16,1],grass:[.8,.6,.88],ditch:[.72,1,.7],leaves:[.36,.16,1]};
const GETUP=2.5;// seconds, the length of the hero's clip
const TAP=.15;// a shorter press of Space is a hop, a longer one the handbrake
const UP=G,DOWN=G*1.18;// he comes down a little faster than he went up: weight
// suspension: stiffness (rad/s) and damping of each wheel. Small wheels are sharp, fat tyres float
const SPRING={bike:[18,.5]};
// kg, for the bike that lies in the road; TIP: how hard the ground pulls it over
const MASS={bike:14},TIP={};
// how rough the ground is (metres of bumps), by surface
const ROUGH={road:.0015,paving:.004,grass:.016,ditch:.022,leaves:.002};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=(k,h)=>1-Math.exp(-k*h),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),TAU=Math.PI*2;

/** Numbers for one vehicle from game.tune(). Anything missing or odd falls back to SPEC. vmax in m/s (above 40 it is taken for km/h). */
export function tuning(kind,t){
 const s=SPEC[kind]||SPEC.bike,num=(v,d,lo,hi)=>Number.isFinite(v)&&v>0?clamp(v,lo,hi):d;
 let vmax=Number.isFinite(t?.vmax)&&t.vmax>0?(t.vmax>40?t.vmax/3.6:t.vmax):s.vmax;
 if(typeof t?.limiter==='number'&&t.limiter>3)vmax=Math.min(vmax,t.limiter>22?t.limiter/3.6:t.limiter);// a boolean limiter is already part of vmax
 const acc=num(t?.acc,s.acc,.8,13),brake=num(t?.brake,s.brake,2,14),grip=num(t?.grip,1,.4,1.8);
 const b=t?.boost,boost=b===false||b===0?1:Number.isFinite(b)&&b>=1?Math.min(b,1.6):1.18;
 return{vmax:Math.max(2,vmax),acc,brake,grip,boost,air:num(t?.air,1,.4,2.5)}}

/** hit(x,z) → false | true | normal, info.what/obj/top say what it was (solids.js); at(x,z) → surface code; leaves(x,z) → wet leaves lie here.
 *  rails(x,z) → heading of a tram rail lying there, or null: narrow wheels fall into the groove when they cross it at a flat angle.
 *  weather(surface) → what rain or ice leaves of the grip, 0..1.
 *  gy(x,z) → height of the terrain (slope is the old plane); ramps: solids.ramps.
 *  people() → live sim objects {x,z,a,v,live,fade}; cars() → [moving, parked] with {x,z,ux,uz,ty,v,live}; bins: [[x,z,ry]]. */
export function createPlayer({at,hit,info={},slope=[0,0],gy=null,ramps=null,bounds=null,bus,tune=()=>TUNE,people=()=>[],cars=()=>[],bins=[],leaves=()=>false,rails=null,hold=null,weather=()=>1,rnd=Math.random,physics=null,pose=null,rise=null,relief=()=>0/* bumps of the lawns, src/relief.js */}){
 const emit=(n,p)=>bus?.emit(n,p),land=gy||((x,z)=>slope[0]*x+slope[1]*z),rampH=ramps?ramps.h:()=>0,tread=(x,z)=>{const s=level(at(x,z));return s>.1?s+relief(x,z):s},ground=(x,z)=>tread(x,z)+rampH(x,z);
 let kerb=tread,rig=null,wheels=null,rode=false,drop=0,cold=true,wallT=0;const sup=[{},{}],ask={acc:0,steer:0,hand:false,mu:1,lat:10,wmax:1,lift:1.5,side:0,bend:.7},from={a:0,v:0,vl:0,lean:0,yr:0};
 const locks=new Set();let base='ride',T=0,mounting=0,stuck=0,overlapT=0,back=0,crashCool=0,edgeT=-9,scrapeT=0,grace=0;
 // what the vertical model remembers: height and speed upwards in the real (sloping) world, the floor of the last step under each wheel; f, r: springs
 let alt=0,kR=0,rR=0,kF=0,rF=0,yr=0,pr=0;const sus={f:0,r:0,vf:0,vr:0};
 const cranks={a:0,w:0,still:true};let rockK=0;
 let spaceT=0,hopT=0,turbo=0,wheelUp=0,slowAir=-9,spaceOld=false,spaceSlow=false;
 /** the slide: slip b, side s, seconds, metres, sharpest angle. fly: the jump. climb: the thing he is bouncing up onto */
 const slide={on:false,b:0,s:1,t:0,d:0,max:0,spin:false},fly={t:0,x:0,z:0,y:0,top:0,over:0,what:'',b:0,b0:0,p0:0},climb={t:0,obj:null,what:''},stunt={wheel:0,stop:0,x:0,z:0};
 const cool=new Map(),passed=new WeakMap();
 /** points: the thrown body for hero.ragdoll (world, sheared); flat: the same in the flat world */
 const rag={x:0,z:0,y:0,heading:0,up:0,severity:0,speed:0,n:0,t:0,riding:false,points:null,flat:null,doll:null,at:null,T:GETUP};let doll=null,lie=0,bikeBody=null,bikeT=0;let slowT=0,slowK=.3,hopQ=false;
 /** c, quat: centre and turn of the physics body while the bike lies where it was thrown, else null */
 const bike={x:0,z:0,a:0,y:0,lean:0,down:false,c:null,quat:null};
 const me={x:0,z:0,y:0,a:0,v:0,vl:0,lean:0,leanV:0,steer:0,kind:'bike',upgrades:{},bike,air:0,vy:0,surface:'road',onPavement:false,wheelie:0,brake:0,throttle:0,boost:false,skid:0,
  grade:0,hill:0,tilt:0,dive:0,diveV:0,stoppie:0,hopPitch:0,bump:0,trauma:0,wobble:0,crank:0,edge:0,rag,
  /** what the keys ask of the bars, -1 … 1 · the part of lean that is the bicycle rocking under a standing rider · bumps of the road, m · 1: a step of the ground is about to come under the wheel ·
   *  seconds of quiet riding or waiting · a moving car or a walker is close */wish:0,rock:0,rough:0,ahead:0,calm:0,near:false,
  /** the whole pitch of the machine as drawn, nose up + */pitch:0,drift:0,slip:0,airT:0,combo:{score:0,mult:1,t:0,list:[]},
  /** 0..1: in the wake of a car */draft:0,/** seconds left of the push after a clean slide, or landing */turbo:0,/** 1 → 0 while he springs back onto the bike after a fall */rise:0,
  /** the trick going on now: {type,dur,score}, type '' when none */live:{type:'',dur:0,score:0},vault:0,/** false: after a fall he gets up on foot, as when somebody shoves him while walking */quick:false,
  /** below 1 for a moment after a wipe-out or high in a big jump: main.js slows the whole world by it */
  get timeScale(){return slowT<=0?1:slowT>.12?slowK:1-(1-slowK)*slowT/.12},
  get mode(){return base==='ragdoll'?'ragdoll':locks.size?'busy':base},get base(){return base},get mounting(){return mounting>0}};
 const spec=()=>SPEC[me.kind]||SPEC.bike;

 // ---------- tricks ----------
 function endCombo(lost){const c=me.combo;if(c.list.length)emit('combo:end',{score:Math.round(c.score),mult:c.mult,total:lost?0:Math.round(c.score*c.mult),list:c.list,lost});c.score=0;c.mult=1;c.t=0;c.list=[]}
 function trick(type,score,dur,more){score=Math.round(score);if(score<5||locks.size)return;const c=me.combo;c.score+=score;if(c.list.length<60)c.list.push(type);c.mult=Math.min(10,1+(c.list.length-1)*.5);c.t=4;
  emit('trick',{type,score,dur:+dur.toFixed(2),x:me.x,z:me.z,...more})}
 const live=(type,dur,score)=>{me.live.type=type;me.live.dur=dur;me.live.score=Math.round(score)};

 // ---------- solids ----------
 let WB=1.05,lift=0;
 // outline of the vehicle from the rear contact point: [along, left]
 const outline=()=>[[WB+.3,0],[WB+.12,.16],[WB+.12,-.16],[WB-.08,.33],[WB-.08,-.33],[WB*.55,.24],[WB*.55,-.24],[.1,.2],[.1,-.2],[-.24,0],[0,0]];
 let PTS=outline();
 const at_={x:0,z:0,what:'',obj:null,n:null,top:99};
 /** he is higher than most of the thing: it is a floor for him, not a wall */
 const above=top=>lift>top-.32;
 function overlap(x,z,a){const s=Math.sin(a),c=Math.cos(a);for(const p of PTS){const px=x-s*p[0]-c*p[1],pz=z-c*p[0]+s*p[1];
   // the high end of a ramp, or its side, is a wall; its foot is not
   if(ramps){const y=ramps.h(px,pz);if(y>.3&&y>lift+Math.max(0,p[0])*.55+.26){at_.x=px;at_.z=pz;at_.n=ramps.wall(px,pz);at_.what='ramp';at_.obj=null;at_.top=y;return at_}}
   const r=hit(px,pz);if(r){const top=info.top??99;if(lift>.3&&above(top))continue;if(climb.t>0&&info.what===climb.what&&(info.obj||null)===climb.obj)continue;at_.x=px;at_.z=pz;at_.n=r;at_.what=info.what;at_.obj=info.obj;at_.top=top;return at_}}return null}
 function normalAt(px,pz,r){if(Array.isArray(r))return r;let nx=0,nz=0;for(let i=0;i<16;i++){const t=i*Math.PI/8,c=Math.cos(t),s=Math.sin(t);for(const d of[.3,.7])if(hit(px+c*d,pz+s*d)){nx-=c;nz-=s}}const l=Math.hypot(nx,nz);return l<.3?null:[nx/l,nz/l]}
 /** nearest free pose around (x,z): for spawning and as the last resort against being stuck */
 function freePose(x,z,a){const was=lift;lift=0;const p=freePose_(x,z,a);lift=was;return p}
 function freePose_(x,z,a){if(!overlap(x,z,a))return{x,z,a};for(let r=.25;r<14;r+=.25){const n=Math.max(8,Math.round(r*8));for(let i=0;i<n;i++){const t=i/n*Math.PI*2,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;for(const d of[0,Math.PI/2,-Math.PI/2,Math.PI])if(!overlap(px,pz,a+d))return{x:px,z:pz,a:a+d}}}return{x,z,a}}
 const foot=createFoot({hit,info});
 /** the way to the bicycle after F, null when he is not going there; leaving: he brakes to get off */
 let walkTo=null,leaving=false,leaveT=0;
 /** beside the bicycle, where he stands to get on and off: s = 1 on its left, -1 on its right */
 const beside=(s,u=.2,l=.42)=>{const c=Math.cos(bike.a),n=Math.sin(bike.a);return{x:bike.x-n*u-c*l*s,z:bike.z-c*u+n*l*s,s}};
 /** one step of the way there: what foot.js is asked for, or null when he has arrived and got on */
 function approach(h){const w=walkTo,q=w.way[0]||w,dx=q.x-me.x,dz=q.z-me.z,d=Math.hypot(dx,dz)||1e-6,last=!w.way.length;w.t+=h;if(d<w.best-.08){w.best=d;w.still=0}else if(d>.2)w.still+=h;
  if(!last&&d<.3){w.way.shift();w.best=9}
  if(last&&d<.09&&me.v<.32&&Math.abs(wrap(me.a-bike.a))<.16||w.t>4.5||w.still>.7){walkTo=null;sit(d<.6?w.s:0);return null}
  // what is left of the way when he lets go now is 2v/k (pace, motion.js): he does not walk past it and come back
  const s=foot.state,k=last?1:0,rx=dx-k*(s.vx*2/PACE.walk+s.ax/PACE.walk**2),rz=dz-k*(s.vz*2/PACE.walk+s.az/PACE.walk**2),r=Math.hypot(rx,rz)||1e-6,m=last?Math.min(1,r*3):1;return{mx:rx/r*m,mz:rz/r*m,brisk:1+.3*clamp(d-.8,0,1),face:last&&d<.8?bike.a:null}}
 /** wheels on the floor where he is now */
 function settle(){kR=kerb(me.x,me.z);rR=rampH(me.x,me.z);const fx=me.x-Math.sin(me.a)*WB,fz=me.z-Math.cos(me.a)*WB;kF=kerb(fx,fz);rF=rampH(fx,fz);me.y=kR+rR;alt=land(me.x,me.z)+me.y;me.air=me.airT=0;me.vy=0;sus.f=sus.r=sus.vf=sus.vr=0;lift=me.y}
 /** everything that belongs to motion back to rest */
 function calm(){me.v=me.vl=0;me.steer=me.lean=me.leanV=0;me.wheelie=me.stoppie=me.hopPitch=me.pitch=me.dive=me.diveV=me.tilt=0;me.wobble=me.bump=me.skid=me.drift=me.slip=0;me.brake=me.throttle=me.turbo=me.draft=0;me.wish=me.rock=me.rough=me.ahead=me.calm=rockK=0;cranks.w=0;
  leaving=false;walkTo=null;me.boost=false;yr=pr=turbo=spaceT=hopT=wheelUp=0;high=false;slide.on=false;climb.t=0;stunt.wheel=stunt.stop=0;live('',0,0)}

 /** sure: this one throws him, so it is told even right after a bump */
 function crash(speed,what,obj,sure){
  if(crashCool>0&&!sure)return;crashCool=.45;
  emit('crash',{speed,x:me.x,z:me.z,what});me.trauma=Math.min(1,me.trauma+.2+speed*.06);
  if(what==='car'&&obj)emit('hitCar',{car:obj,speed,mirror:false});
  else if(what&&what!=='wall'&&what!=='memorial')emit('hitProp',{type:what,x:at_.x,z:at_.z,speed})}
 // ---------- thrown ----------
 physics?.onHit(e=>{const bikeHit=e.body===bikeBody&&bikeBody;if(e.body!==doll&&!bikeHit||e.impulse<(bikeHit?70:45))return;const v=Math.min(9,e.impulse/(bikeHit?20:30));
  if(!bikeHit)me.trauma=Math.min(1,me.trauma+Math.min(.45,v*.05));emit('drive:thud',{x:e.x,z:e.z,speed:v})});
 const up_={x:0,y:0,z:0},fw_={x:0,y:0,z:0},rt_={x:0,y:0,z:0};
 function dropBike(){bikeBody?.remove();bikeBody=null;bike.c=bike.quat=null}
 /** the bike becomes a body of its own with the speed it had */
 function launchBike(vx,vz){
  if(!physics)return;dropBike();const wb=spec().wb,fx=-Math.sin(me.a),fz=-Math.cos(me.a),x=me.x+fx*wb/2,z=me.z+fz*wb/2;
  const side=me.lean>0||(me.lean===0&&rnd()<.5)?1:-1,h=me.a/2,l=me.lean/2,c=Math.cos(h),s=Math.sin(h),cl=Math.cos(l),sl=Math.sin(l),sp=Math.hypot(vx,vz);
  // yaw, then the lean about its own length; the roll speed tips it to the side it was leaning to
  bikeBody=physics.prop({shape:'bike',wb,mass:MASS[me.kind]||22,x,y:ground(x,z)+me.air+.52,z,quat:{x:s*sl,y:s*cl,z:c*sl,w:c*cl},vel:[vx,Math.min(2,sp*.12),vz],
   spin:[fx*side*-2.6+(rnd()-.5)*sp*.15,(rnd()-.5)*Math.min(7,sp*.9),fz*side*-2.6+(rnd()-.5)*sp*.15],friction:.55,bounce:.2,keep:true,ghost:true});
  bikeT=0;bike.side=side;bike.c=bikeBody.pos;bike.quat=bikeBody.quat;bike.down=true}
 /** the joints of the rider as he is drawn now, if that can be trusted */
 function posed(){const j=pose?.();if(!j?.pelvis||!j.head)return null;const p=j.pelvis;return Math.hypot(p[0]-me.x,p[2]-me.z)<2&&j.head[1]>p[1]-.2?j:null}
 /** severity 1: a spill, 2: a full wipe-out */
 function throwRider(vx,vz,up,severity=1){
  if(base==='ragdoll'){doll?.push(vx*16,up*12,vz*16);rag.up=0;return}
  const sp=Math.hypot(vx,vz),riding=base==='ride',dx=sp>.1?vx/sp:-Math.sin(me.a),dz=sp>.1?vz/sp:-Math.cos(me.a);
  endCombo(true);
  const joints=physics&&(posed()||seedPose(me.x,ground(me.x,me.z)+me.air,me.z,me.a,riding));
  if(riding){const fx=-Math.sin(me.a),fz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a);
   launchBike((fx*me.v+lx*me.vl)*.55,(fz*me.v+lz*me.vl)*.55);bike.down=true}
  // over the bars: a turn head first, the way he was going
  const k=riding?Math.min(4.9,1+sp*.36):Math.min(3,sp*.3);
  if(physics){doll?.remove();doll=physics.ragdoll('hero',joints,[vx,up,vz],{spin:[dz*k,(rnd()-.5)*3,-dx*k],ghost:.4})}
  Object.assign(rag,{up:0,severity,speed:sp,n:rag.n+1,t:0,points:doll?.world||null,flat:doll?.points||null,doll,at:null,x:me.x,z:me.z,y:0,heading:me.a});lie=gatherT=0;
  base='ragdoll';calm();me.air=me.airT=0;me.vy=0;me.vault=0;mounting=0;me.rise=0;rag.riding=riding&&me.quick&&!locks.size;
  if(severity>1){slowT=.42;slowK=.3}if(doll)track();
  me.trauma=1;emit('thrown',{x:me.x,z:me.z,speed:sp,severity})}
 me.knock=(dx=0,dz=1,power=4)=>{const l=Math.hypot(dx,dz)||1,p=clamp(power<=1.5?power*5:power,1.5,14),fx=-Math.sin(me.a),fz=-Math.cos(me.a),run=base==='ride'?me.v*.6:0;
  const vx=dx/l*p*.8+fx*run,vz=dz/l*p*.8+fz*run;throwRider(vx,vz,1.6+p*.18,Math.hypot(vx,vz)>7?2:1)};
 /** where the body is: the middle of the hips */
 function track(){const q=doll.points;rag.x=(q.hipL[0]+q.hipR[0])/2;rag.z=(q.hipL[2]+q.hipR[2])/2;rag.y=Math.max(0,q.pelvis[1]-ground(rag.x,rag.z)-.14);me.x=rag.x;me.z=rag.z;me.air=rag.y}
 let skipT=0,gatherT=0;
 /** heading with the most room ahead, the old one if it will do */
 function wayOut(x,z,a){let best=a,bs=-1;for(const d of[0,.5,-.5,1,-1,1.57,-1.57,2.2,-2.2,3.14]){const s=Math.sin(a+d),c=Math.cos(a+d);let r=.6;while(r<9&&!hit(x-s*r,z-c*r))r+=.4;const k=Math.min(r,6)-Math.abs(d)*.8;if(k>bs){bs=k;best=a+d}}return best}
 /** back in the saddle where he came to rest: the bike springs up under him (main.js draws the swing while me.rise goes 1 → 0) */
 function remount(){
  const x=rag.x,z=rag.z;doll?.remove();doll=null;rag.points=rag.flat=rag.doll=null;emit('up',{x,z,quick:true});if(base!=='ragdoll')return;
  const p=freePose(x,z,wayOut(x,z,me.a));me.rise=1;dropBike();base='ride';calm();me.x=p.x;me.z=p.z;me.a=p.a;settle();cold=true;mounting=.12;grace=1.6;spaceOld=true;stuck=overlapT=back=0;Object.assign(bike,{x:p.x,z:p.z,a:p.a,y:me.y,lean:0,down:false});emit('mount',{x:p.x,z:p.z,quick:true})}
 function ragStep(h){
  if(rag.up>0){rag.up-=h;if(rag.at?.to){const u=Math.min(1,Math.max(0,(1-rag.up/rag.T-.2)/.6)),k=u*u*(3-2*u);rag.at.x=rag.at.from.x+(rag.at.to.x-rag.at.from.x)*k;rag.at.z=rag.at.from.z+(rag.at.to.z-rag.at.from.z)*k}if(skipT>0&&rag.up<rag.T-.7)rag.up=0;if(rag.up<=0){base='foot';me.a=rag.heading;me.v=0;
     let x=rag.at?rag.at.x:rag.x-Math.sin(rag.heading)*.33,z=rag.at?rag.at.z:rag.z-Math.cos(rag.heading)*.33;if(!foot.free(x,z)){x=rag.x;z=rag.z;if(!foot.free(x,z)){const n=foot.nearest(x,z);x=n.x;z=n.z}}
     me.x=x;me.z=z;me.air=0;me.y=ground(x,z);emit('up',{x,z})}return}
  rag.t+=h;
  if(doll){track();lie=doll.asleep?lie+h:0}
  // off the bike: a second and a half of flying and rolling, then he is back on it. A fresh press of W, Space or F shortens that
  if(rag.riding&&locks.size)rag.riding=false;// somebody wants a word with him: that is done standing
  if(rag.riding){if(skipT>0&&rag.t>.45||rag.t>(rag.severity>1?1.55:1.3)&&(!doll||doll.speed<3||rag.t>2.1))remount();return}
  if(skipT>0&&rag.t>.6)lie=9;
  // a wipe-out leaves him lying a little longer; with no body (the canned fall) he just lies there a moment
  if(doll?lie>(rag.severity>1?.6:.1)||rag.t>(rag.severity>1?3:2.3)&&doll.speed<1.2||rag.t>4:rag.t>1.2){
   // first he gathers himself where he lies: hands under the shoulders, or knees up. The get-up starts from that
   if(doll&&rise&&skipT<=0){const far=rise.gather(doll,foot.free,!gatherT);if(far!==false){gatherT+=h;if(gatherT<.3||far>.25&&gatherT<.9)return}}gatherT=0;const at=doll&&rise?.go(doll);
   if(doll){const q=doll.points,dx=rag.x-q.head[0],dz=rag.z-q.head[2];rag.heading=at?at.a:Math.hypot(dx,dz)>.1?Math.atan2(-dx,-dz):me.a;doll.remove();doll=rag.doll=null}
   if(at&&!foot.free(at.x,at.z)){at.from={x:at.x,z:at.z};at.to=foot.nearest(at.x,at.z)}/* no room to stand there: he works his way to where there is */rag.at=at||null;rag.T=at?at.T:GETUP;rag.up=rag.T;me.air=0;emit('drive:getup',{x:rag.x,z:rag.z})}}

 /** the riderless bike is a physics body: read where it is */
 function bikeStep(h){
  if(!bikeBody){if(!bike.down)bike.lean*=Math.exp(-9*h);return}if(bikeBody.dead){bikeBody=null;bike.c=bike.quat=null;return}
  const q=bikeBody.quat,c=bikeBody.pos,wb=spec().wb;bikeT+=h;
  rotate(q,0,0,-1,fw_);rotate(q,0,1,0,up_);rotate(q,1,0,0,rt_);
  if(Math.hypot(fw_.x,fw_.z)>.35)bike.a=Math.atan2(-fw_.x,-fw_.z);
  bike.x=c.x+Math.sin(bike.a)*wb/2;bike.z=c.z+Math.cos(bike.a)*wb/2;bike.y=ground(bike.x,bike.z);bike.lean=Math.atan2(rt_.y,up_.y);
  // nobody is holding it: it cannot stay on its wheels
  if(Math.abs(rt_.y)<.75&&bikeT>.35){const s=(rt_.y>.02?1:rt_.y<-.02?-1:bike.side)*h*(TIP[me.kind]||9);bikeBody.body.applyTorqueImpulse({x:-fw_.x*s,y:0,z:-fw_.z*s},true)}}

 // ---------- riding ----------
 function ride(h,inp){
  const locked=locks.size>0||mounting>0,tn=tuning(me.kind,tune()),sp0=spec();WB=sp0.wb;
  let thr=locked?0:clamp(inp.throttle||0,0,1),brk=locked?1:clamp(inp.brake||0,0,1),str=locked?0:clamp(inp.steer||0,-1,1);
  if(mounting>0&&!locks.size)brk=0;if(locked&&Math.abs(me.v)<.3)brk=0;
  if(leaving){if(locks.size)leaving=false;else if(me.air<=0&&Math.hypot(me.v,me.vl)<.2&&(leaveT+=h)>.24/* the foot is on the ground */){alight();return}else{thr=0;brk=me.v>.12?1:0;str*=.5}}
  // ---- Space: a tap hops, holding it is the handbrake; in the air it is for whirling
  // (a press that began before he was in the saddle does not count)
  if(!inp.space)spaceOld=false;const space=!!inp.space&&!spaceOld;
  if(space&&!locked){if(!spaceT)spaceSlow=Math.hypot(me.v,me.vl)<1;spaceT+=h}else{if(spaceT>0&&(spaceT<=TAP||spaceSlow&&me.v<2.5)&&!locked)hopQ=true;spaceT=0}
  if(hopQ)hopT=.14;hopQ=false;if(hopT>0)hopT-=h;
  let hand=!locked&&(!!inp.hand||spaceT>TAP);const lean_=!locked&&!!inp.wheelie;
  // ---- out of the saddle
  me.boost=!!inp.boost&&!locked&&brk<.5&&tn.boost>1.01;if(me.boost)thr=1;
  if(turbo>0)turbo-=h;me.turbo=Math.max(0,turbo);if(grace>0)grace-=h;if(climb.t>0)climb.t-=h;
  if(locked)str=0;
  // a wobble shakes the bars; it dies away by itself
  me.wobble=me.wobble<.02?0:me.wobble*Math.exp(-3*h);
  // small wheels under a tall man: flat out the bars begin to shiver by themselves
  if(sp0.nerve&&!me.air)me.wobble=Math.max(me.wobble,sp0.nerve*clamp((Math.abs(me.v)/sp0.vmax-.84)*.9,0,.2));
  if(me.wobble&&!locked)str=clamp(str+me.wobble*(rig?.12:.3)*Math.sin(T*13),-1,1);
  const fx=-Math.sin(me.a),fz=-Math.cos(me.a),mx=me.x+fx*WB*.5,mz=me.z+fz*WB*.5,code=at(mx,mz);
  let surf=code===1?'road':code===2?'paving':code===3?'ditch':'grass';if((code===1||code===2)&&leaves(mx,mz))surf='leaves';
  me.surface=surf;me.onPavement=code===2;
  const[mu0,roll,vf]=SURF[surf],wet=+weather(surf),mu=mu0*(wet>=0&&wet<=1?Math.max(.15,wet):1),air=me.air>0;
  me.grade=gy?clamp((gy(me.x+fx,me.z+fz)-gy(me.x-fx*.4,me.z-fz*.4))/1.4,-.9,.9)/* the look ahead may reach over the edge of a bridge */:fx*slope[0]+fz*slope[1];
  const vmax=tn.vmax*vf*(1+(me.boost?(tn.boost-1)*1.7:0)+(turbo>0?.18:0)+me.draft*.1)*clamp(1-me.grade*2.2,.6,1)+me.hill;
  if(!air){const w=clamp(-me.grade*HILL.per,0,HILL.max)*vf;me.hill+=clamp(w-me.hill,-HILL.bleed*h,HILL.up*h)}
  const fall=me.grade<0?HILL.pull*(brk>0?.5:1):.4;// how much of the slope he feels: down a lot, up as before
  const v0=me.v,a0=me.a,lat=sp0.lat*Math.sqrt(tn.grip)*mu;let om=0;lift=me.y+me.air;
  const rolled=rode;rode=false;if(!rolled&&rig)rig.on=false;
  {
   const S0=Math.hypot(me.v,me.vl);let S=S0,a=0;
   const push=sp0.punch*tn.acc*thr;
   // ---- along
   if(!air&&!slide.on){
    if(thr>0){if(S<vmax){const r=S/vmax;a=push*(me.boost?1.5:1)*(1-r*r*r)*(surf==='leaves'?.7:1)+.04+(turbo>0?4:0)}else a=-.3-(S-vmax)*.4}
    if(brk>0){if(S>.12&&me.v>0){a=Math.min(a,0)-tn.brake*1.3*brk*(.35+.65*mu)*(me.stoppie>.2?.8:1);back=0}else if(!locked&&!thr)back+=h}else back=0;
    if(hand&&me.v>0)a=Math.min(a,0)-5*mu;
    a-=(roll+.004*S*S)*(thr>0&&S<vmax?.25:1);
   }
   if(me.v<-.01&&!slide.on&&!air){// ---- rolling backwards: by foot, or bounced off something
    if(thr>0)me.v+=(6+push)*h;else if(back>.2||brk>0&&!locked)me.v+=clamp(-1.4*brk-me.v,-4*h,4*h);else me.v=Math.min(0,me.v+6*h);
    if(thr>0&&me.v>0)me.v=Math.min(me.v,.1);
    yr=me.v*Math.tan(str*.6)/WB;me.a+=yr*h;me.vl*=Math.exp(-12*h);om=yr}
   else if(back>.2&&!locked&&!thr&&!air){me.v=Math.max(-1.4*brk,me.v-4*h);me.vl=0;yr=0}
   else if(rig&&!air&&!(slide.on&&slide.spin)&&!(hand&&brk>.5&&!thr&&Math.abs(str)>.5&&S>2.2)){om=onRig(h,S,a,hand,str,thr,brk,lat,mu,sp0,tn,vmax,push,fall)}
   else{
    // ---- forwards: speed S, direction of travel th, slip b
    let b=slide.on?slide.b:S>.2?-Math.atan2(me.vl,me.v):0,th=me.a-b;
    if(!air&&S>.05){a-=me.grade*G*fall;if(!thr&&me.hill>0&&S>vmax)a-=(S-vmax)*.4}
    if(!air&&hand&&!slide.on&&S>3.4&&Math.abs(str)>.2){slide.on=true;slide.s=Math.sign(str);slide.b=b;slide.t=slide.d=slide.max=0;slide.spin=false;yr=slide.s*2}
    if(slide.on&&!air){// ---- the slide
     const s=slide.s,into=str*s;let tgt=s*clamp(.5+.42*into,.06,.95);
     // handbrake, brake and full lock without power: he turns right round
     if(brk>.5&&!thr&&into>.5)slide.spin=true;if(slide.spin){tgt=s*3.05;if(thr||into<0)slide.spin=false}
     const d=tgt-b,kb=ease(slide.spin?4:5.2,h);b+=clamp(d*kb,-(slide.spin?6:4.4)*h,(slide.spin?6:4.4)*h);
     const sb=Math.sin(b),bend=lat*sp0.slide[0]*clamp(sb/.75,-1.15,1.15)/Math.max(S,2.4);
     om=slide.spin?bend*.4:clamp(bend,-3.4,3.4);th+=om*h;
     const cap=vmax*.74,r=Math.min(1,S/cap);a=(brk>.5?-7:0)+(thr?push*.6*(1-r*r)*(me.boost?1.4:1)+(me.boost?1.2:0):-2.6)-(.25+sp0.slide[1]*1.5*sb*sb)*(.5+.5*mu)-me.grade*G*fall*.75;
     if(S>vmax)a-=(S-vmax)*.5;
     S=Math.max(0,S+a*h);slide.b=b;slide.t+=h;slide.d+=S*h;slide.max=Math.max(slide.max,Math.min(3.1,Math.abs(b)));yr=om;
     // from one side to the other without letting go: the same slide goes on
     if(Math.abs(b)<.14&&into<-.5&&hand)slide.s=-s;
     live('drift',slide.t,slideScore());
     if(!hand||S<2.2)endSlide(S,b)}
    else{// ---- grip, or flight
     let bn=wrap(b);
     if(air){// in the air: a little aim; with Space he whirls, the way of flight stays
      const whirl=spaceT>TAP&&Math.abs(str)>.2;let w=str*1.25;if(whirl)w=str*7.6;else if(Math.abs(bn)>.05)w+=clamp(-bn*5,-7,7);
      yr+=(w-yr)*ease(whirl?7:9,h);const aim=whirl?0:str*.9;om=aim;fly.b+=(yr-aim)*h;me.a+=yr*h;th+=aim*h}
     else{
      S=Math.max(0,S+a*h);if(!thr&&S<.15)S=0;
      const free=S*Math.tan(.62)/WB,wmax=Math.min(2.7,free,sp0.lat*Math.sqrt(tn.grip)*(.55+.45*mu)*(brk>.5?1.15:1)/Math.max(S,1));
      let w=str*wmax*(1-.45*Math.min(1,me.wheelie/.5));
      if(Math.abs(bn)>1.6)w=-Math.sign(bn)*9;// came down facing the wrong way: the nose swings round to where he is going
      else if(Math.abs(bn)>.2)w-=(bn-Math.sign(bn)*.2)*2.2;// and out of a slide it comes back by itself
      yr+=(w-yr)*ease(sp0.yaw,h);const dy=yr*h;me.a+=dy;bn=wrap(me.a-th);
      const lim=lat*1.5/Math.max(S,2);om=Math.abs(bn)>1.6?0:clamp(bn*ease(16,h)/h,-lim,lim);th+=om*h}}
    if(slide.on)me.a=th+slide.b;b=me.a-th;me.v=S*Math.cos(b);me.vl=-S*Math.sin(b);me.slip=S>1?wrap(b):0}}
  const v=Math.abs(me.v),S=Math.hypot(me.v,me.vl);
  me.drift=slide.on?clamp(Math.abs(slide.b)/.55,0,1):Math.max(0,me.drift-4*h);me.brake=brk>0&&me.v>.1?brk:hand&&S>1?1:0;me.throttle=thr;
  me.skid=air?0:clamp(slide.on?.35+Math.abs(me.slip):(Math.abs(me.slip)-.13)*1.6*Math.min(1,S/4)+(hand&&S>1?.6:0)+(brk>.8&&v>4?.25:0),0,1);
  // ---- end of the map
  if(bounds)edge(h,thr);
  // a tile of the city that is not loaded yet: he slows down in front of it and never gets in (hold: 0…1 of the way he looks ahead)
  if(hold&&S>1){const s=Math.sin(me.a),c=Math.cos(me.a),k=hold(me.x,me.z,-s*me.v-c*me.vl,-c*me.v+s*me.vl);if(k<1){const c=k*(S*1.6+8)/1.6;if(S>c){const q=c/S;me.v*=q;me.vl*=q}}}
  // ---- move: in pieces no longer than a hand, so that nothing is thin enough to be jumped over
  const px=me.x,pz=me.z,n=Math.max(1,Math.ceil(S*h/.13));
  for(let i=0;i<n&&base==='ride';i++){const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a);move(h/n,nfx*me.v+lx*me.vl,nfz*me.v+lz*me.vl,i?me.a:a0)}
  if(base!=='ride')return;
  const moved=Math.hypot(me.x-px,me.z-pz)*Math.sign(me.v||0);me.crank=turnCranks(cranks,moved/h,h,thr>0&&!slide.on,me.grade,me.lean-me.rock);// gait.js: gears, level pedals when he coasts, the inner one up in a bend
  // out of the saddle the bicycle goes away from the foot that pushes. Only the picture: the engine knows nothing of it
  rockK+=((thr&&v>1&&!air&&!cranks.still?(me.boost||me.grade>.055?.05:.01):0)-rockK)*ease(4,h);me.rock=-rockK*Math.sin(me.crank);me.wish=str;me.rough=air?0:ROUGH[surf]*Math.min(1,v/5);
  // how long nothing has asked for his hands or eyes: riding straight or standing, no brake, no car or walker close by
  me.calm=str||brk||hand||air||locked||me.boost||me.wobble||me.near||leaving||thr&&v<.5||Math.abs(me.lean)>.12||me.grade>.04?0:me.calm+h;
  stuck=thr>.4&&!locked&&!air&&Math.abs(moved)<.3*h?stuck+h:0;
  if(stuck>.4){// walk the front wheel round; if even that fails, step the whole bike out
   const dirs=str?[Math.sign(str),-Math.sign(str)]:[1,-1];let done=false;for(const d of dirs){const na=me.a+d*2.4*h,m=WB*.5,cx=me.x-Math.sin(me.a)*m,cz=me.z-Math.cos(me.a)*m,x=cx+Math.sin(na)*m,z=cz+Math.cos(na)*m;if(!overlap(x,z,na)){me.x=x;me.z=z;me.a=na;done=true;break}if(!overlap(me.x,me.z,na)){me.a=na;done=true;break}}
   if(!done||stuck>2.2){const p=freePose(me.x+Math.sin(me.a)*.7,me.z+Math.cos(me.a)*.7,me.a+dirs[0]*.6);me.x=p.x;me.z=p.z;me.a=p.a;me.v=me.vl=0;stuck=0}}
  if(!vertical(h,inp,S,str,sp0,tn))return;
  picture(h,(me.v-v0)/h,S,om,str,thr,brk,lean_,locked,sp0,tn,surf)}
 // ---- wheels on the ground, with the rig
 function onRig(h,S,a,hand,str,thr,brk,lat,mu,sp0,tn,vmax,push,fall){
  const W=WHEEL[me.kind],R=W.R+W.k,half=W.t*.95,fx=-Math.sin(me.a),fz=-Math.cos(me.a),r=sup[0],f=sup[1];
  wheels.support(r,me.x,me.z,fx,fz,R,half,me.v);const w1=WB*(rig.on?Math.cos(rig.pitch):1);wheels.support(f,me.x+fx*w1,me.z+fz*w1,fx,fz,R,half,me.v);
  // a wheel that is up feels no kerb
  if(me.wheelie>.15){f.y=f.E=r.y+r.F*WB;f.kerb=false;f.F=r.F}else if(r.ramp>.05&&r.y+r.F*WB-f.y>.03){f.y=r.y+r.F*WB;f.F=r.F;f.kerb=false}/* over the lip of a kicker the nose does not drop before the back wheel is there */else if(me.stoppie>.15){r.y=r.E=f.y-f.F*WB;r.kerb=false;r.F=f.F}
  if(rig.owner!==me||rig.kindName!==me.kind){rig.owner=me;rig.kind(me.kind,WB);cold=true;rig.on=false}// one engine may serve several riders (tests)
  if(cold){cold=false;rig.calm()}if(!rig.on){from.a=me.a;from.v=me.v;from.vl=me.vl;from.lean=me.lean;from.yr=yr;rig.start(from,sup,drop);drop=0}rode=true;
  if(S>.05){a-=me.grade*G*fall;if(!thr&&me.hill>0&&S>vmax)a-=(S-vmax)*.4}
  if(hand&&!slide.on&&S>3.4&&Math.abs(str)>.2){slide.on=true;slide.s=Math.sign(str);slide.b=me.slip;slide.t=slide.d=slide.max=0;slide.spin=false}
  if(slide.on){const s=slide.s,sb=Math.sin(slide.b),cap=vmax*.8,q=Math.min(1,S/cap);if(Math.abs(slide.b)<.14&&str*s<-.5&&hand)slide.s=-s;
   a=(brk>.5?-7:0)+(thr?push*.6*(1-q*q)*(me.boost?1.4:1)+(me.boost?1.2:0):-2.6)-(.25+sp0.slide[1]*1.5*sb*sb)*(.5+.5*mu)-me.grade*G*fall*.75;if(S>vmax)a-=(S-vmax)*.5}
  if(S<.12&&!thr){me.v=me.vl=0;yr=0;rig.on=rode=false;return 0}
  ask.acc=Math.max(a,-S/h);ask.hand=slide.on;ask.side=slide.on?slide.s:0;ask.steer=str;ask.mu=clamp(mu,.2,1.1);ask.lat=lat;ask.lift=1.5*(.6+.4*sp0.lift);ask.bend=sp0.slide[0]*.62;
  ask.wmax=Math.min(2.7,S*Math.tan(.62)/WB,sp0.lat*Math.sqrt(tn.grip)*(.55+.45*mu)*(brk>.5?1.15:1)/Math.max(S,1))*(1-.45*Math.min(1,me.wheelie/.5));
  ask.yr=yr;ask.wall=wallT>0;wallT-=h;rig.step(h,me,sup,ask);if(!rig.on){me.v=S;me.vl=0;return 0}yr=rig.yr;if(!hand&&!thr&&Math.hypot(me.v,me.vl)<.15)me.v=me.vl=0;
  // in a slide the tyres say where he goes, and SPEC what it costs him; kerbs and kickers cost what picture() takes
  if(slide.on||r.kerb||f.kerb||r.ramp||f.ramp){const s=Math.hypot(me.v,me.vl),k=s>1?clamp((S+a*h)/s,.97,1.06):1;me.v*=k;me.vl*=k}
  const S1=Math.hypot(me.v,me.vl);me.slip=S1>1?wrap(-Math.atan2(me.vl,me.v)):0;
  if(slide.on){slide.b=me.slip;slide.t+=h;slide.d+=S1*h;slide.max=Math.max(slide.max,Math.min(3.1,Math.abs(me.slip)));live('drift',slide.t,slideScore());if(!hand||S1<2.2)endSlide(S1,me.slip)}
  return yr}
 const slideScore=()=>slide.d*2.2*(.5+slide.max);
 function endSlide(S,b){slide.on=false;const t=slide.t,turns=Math.abs(b)>2.3;live('',0,0);
  if(turns){trick('spin',90,t,{ground:true});me.vl=0;return}
  if(t<.45)return;trick('drift',slideScore(),t,{dist:+slide.d.toFixed(1)});
  if(t>.7&&S>2.2)turbo=Math.max(turbo,Math.min(1.5,.45+t*.3))}

 // the last metres before the end of the map: brakes, and turns round if he insists
 function edge(h,thr){const m=60,q=[[me.x-bounds.x0-m,1,0],[bounds.x1-m-me.x,-1,0],[me.z-bounds.z0-m,0,1],[bounds.z1-m-me.z,0,-1]];let e=q[0];for(const k of q)if(k[0]<e[0])e=k;
  const out=Math.sin(me.a)*e[1]+Math.cos(me.a)*e[2],zone=Math.max(26,me.v*1.7);me.edge=e[0]<22&&out>-.2?1:0;
  if(me.edge&&T-edgeT>6){edgeT=T;emit('toast',{text:'Дальше карты пока нет',kind:'info'})}
  if(e[0]<zone&&out>-.3){const cap=3+5*clamp(e[0]/26,0,4);if(me.v>cap)me.v=Math.max(cap,me.v-15*h)}
  if(e[0]<5&&out>(me.v<.6?-.97:-.85)&&thr>0){const dir=(Math.cos(me.a)*e[1]-Math.sin(me.a)*e[2])>0?-1:1;me.a+=dir*1.7*h*Math.min(1,.3+Math.abs(me.v)/3)}
  me.x=clamp(me.x,bounds.x0+40,bounds.x1-40);me.z=clamp(me.z,bounds.z0+40,bounds.z1-40)}

 // ---------- up and down ----------
 /** the highest thing under him that he may come down on: a car, a fence */
 const under_={top:0,what:'',obj:null};
 function under(){under_.top=0;const fx=-Math.sin(me.a),fz=-Math.cos(me.a);for(const u of[0,WB*.5,WB])if(hit(me.x+fx*u,me.z+fz*u)){const t=info.top??99;if(t<90&&lift>t-.4&&t>under_.top){under_.top=t;under_.what=info.what;under_.obj=info.obj}}return under_}
 function takeOff(){me.air=.001;fly.t=0;fly.x=me.x;fly.z=me.z;fly.y=alt;fly.top=alt;fly.over=0;fly.what='';fly.b=0;fly.hop=false;
  if(rode){me.hopPitch=Math.asin(clamp((rig.axle[1]-rig.axle[0])/WB,-.95,.95))+me.wheelie-me.stoppie;me.stoppie=0}else me.hopPitch+=Math.atan(me.grade)+Math.atan(me.tilt)+me.wheelie;fly.p0=me.hopPitch;pr=0;high=false;me.wheelie=0;/* on the back wheel over a kerb: the wheelie goes on if he comes down that way, see touch */me.tilt=0;fly.b0=me.slip;
  if(slide.on)endSlide(Math.hypot(me.v,me.vl),slide.b);
  // up there for more than a second: time holds its breath at the top
  fly.slow=me.vy/UP>.62&&T-slowAir>5}
 function vertical(h,inp,S,str,sp0,tn){
  const g0=land(me.x,me.z),k1=kerb(me.x,me.z),r1=rampH(me.x,me.z),G1=g0+k1+r1,dk=k1-kR,dr=r1-rR,edge_=Math.abs(dr)>.07+S*h*.7;
  let step=(Math.abs(dk)>.04?dk:0)+(edge_?dr:0);kR=k1;rR=r1;if(rode&&me.air<=0)me.vy=clamp(rig.vy,-9,7.9);
  if(me.air<=0){
   if(hopT>0&&!locks.size&&mounting<=0){hopT=0;const k=clamp(S/sp0.vmax,0,1.25);me.vy=Math.max(0,me.vy)+(sp0.hop[0]+(sp0.hop[1]-sp0.hop[0])*k)*Math.sqrt(tn.air);alt=Math.max(alt,G1)+.002;emit('drive:hop',{x:me.x,z:me.z,speed:S});takeOff();fly.hop=true;me.vy-=UP*h*.5}
   else if(rode){// the springs of the rig carry him; off the ground with both wheels he flies
    if(rig.contacts===0&&rig.gap[0]>.03&&rig.gap[1]>.02){alt=Math.max(G1,sup[0].y-WHEEL[me.kind].R-WHEEL[me.kind].k+rig.gap[0]);takeOff()}else alt=G1}
   else if(step>0){// up a kerb: at speed it throws him into the air a little and he loses next to nothing
    alt=G1;sus.r-=step;if(S>4.5){me.vy=Math.max(0,me.vy)+Math.min(1.9,S*.13)*(.6+.4*sp0.lift);takeOff()}}
   else if(step<0){if(S>2){me.vy=Math.max(0,me.vy)+Math.min(.9,S*.05);alt=G1-step;takeOff()}else{alt=G1;sus.r-=step;me.vy=0}}
   else{const vs=(G1-alt)/h,free=alt+me.vy*h-.5*UP*h*h;
    if(G1>=free-1e-5){alt=G1;me.vy=clamp(vs,-9,7.4)}else{alt=free;me.vy-=UP*h;if(alt-G1>.035)takeOff()}}}
  else{
   me.vy-=(me.vy>0?UP:DOWN)*h;alt+=me.vy*h;fly.t+=h;me.airT=fly.t;fly.top=Math.max(fly.top,alt);
   if(fly.slow&&me.vy<1.6){fly.slow=false;slowAir=T;slowT=.3;slowK=.42}
   // in the air he finds the wheels by himself; with the back wheel held he keeps the nose up and comes down on it. No somersaults on a city bicycle.
   // The catch (nearest wheels-down attitude, never unwinding a whole turn) follows pelican-bike-ride, MIT, see THIRD_PARTY.md
   const level_=clamp(Math.atan2(me.vy-me.grade*me.v,Math.max(S,3))*.55,-.45,.5),d=wrap((inp.wheelie&&stunt.wheel&&!locks.size?clamp(fly.p0,.3,.6):level_)-me.hopPitch);pr+=(clamp(d*10,-8,8)-pr)*ease(15,h);
   me.hopPitch+=pr*h;
   const u=under(),floor=G1;
   if(u.top){fly.over=Math.max(fly.over,u.top);fly.what=u.what;if(alt-g0<u.top-.1&&me.vy<0){// off the roof, off the bonnet, off a fence
     const down=-me.vy;alt=g0+u.top-.1;me.vy=u.what==='car'?Math.max(3.1,down*.5):Math.max(1.8,down*.3);me.bump=1;me.trauma=Math.min(1,me.trauma+.25+down*.03);me.diveV-=.8;
     if(u.what==='car'){crash(Math.max(2.6,down),'car',u.obj);emit('drive:bounce',{x:me.x,z:me.z,speed:down,car:u.obj})}else emit('drive:scrape',{x:me.x,z:me.z,speed:S,what:u.what})}}
   if(alt<=floor&&me.air>0){alt=floor;if(!touch(S,-(me.vy-me.grade*me.v),inp))return false}}
  me.air=me.air>0?Math.max(.0005,alt-G1):0;me.floor_=k1+r1;return true}
 /** the wheels meet the ground. false: he did not stay on */
 function touch(S,hard,inp){
  const t=fly.t,turn=me.hopPitch-fly.p0,up=rR>0?(rampH(me.x-Math.sin(me.a)*.3,me.z-Math.cos(me.a)*.3)-rR)/.3:0,slope_=me.grade+(up>0?up:0),err=wrap(me.hopPitch-Math.atan(slope_)),b=wrap(me.slip),dist=Math.hypot(me.x-fly.x,me.z-fly.z),high=fly.top-land(me.x,me.z)-kR-rR;me.air=0;me.airT=0;me.vy=0;hard=Math.max(0,hard);drop=Math.min(hard,9);
  const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a),wx=nfx*me.v+lx*me.vl,wz=nfz*me.v+lz*me.vl;
  // on his head, or across his own way at speed
  if(!locks.size&&(Math.abs(err)>1.2&&t>.4||Math.abs(Math.cos(b))<.32&&S>10||hard>14)){emit('drive:land',{x:me.x,z:me.z,speed:hard,air:t,dist});crash(Math.max(hard,S*.5),'land',null,true);throwRider(wx*.9,wz*.9,1.4+hard*.12,S>9||hard>7?2:1);return false}
  if(inp.wheelie&&err>.12)me.wheelie=Math.min(err,.85),me.hopPitch=0,wheelUp=0;else{me.hopPitch=err;if(stunt.wheel)endWheelie()}
  if(Math.abs(err)>.65){me.v*=.85;me.wobble=Math.max(me.wobble,.6)}
  me.bump=Math.max(me.bump,Math.min(1,hard/5));me.trauma=Math.min(1,me.trauma+Math.max(0,hard-2)*.075);sus.vf-=hard*.36;sus.vr-=hard*.42;me.diveV-=hard*.09;
  emit('drive:land',{x:me.x,z:me.z,speed:hard,air:t,dist});
  if(t>.5){const flips=Math.floor((Math.abs(turn)+1)/TAU),turns=Math.floor((Math.abs(fly.b)+.9)/TAU);
   if(flips)trick('spin',260*flips,t,{flips,back:turn>0});if(turns)trick('spin',160*turns,t,{turns});
   if(fly.over>.8&&dist>2)trick('gap',90+dist*8,t,{over:fly.what,dist:+dist.toFixed(1)});else if(dist>14&&!fly.hop)trick('gap',dist*8,t,{dist:+dist.toFixed(1)});
   if(!fly.hop||high>1.7||fly.over>.8)trick('air',70*t*t+Math.max(0,high)*25,t,{height:+high.toFixed(2),dist:+dist.toFixed(1)});
   if(Math.abs(err)<.3&&Math.abs(b)<.4&&t>.7)turbo=Math.max(turbo,.6)}
  live('',0,0);return true}

 // ---------- wheels, lean, wheelie: what is seen ----------
 let high=false,onRail=0;
 function endWheelie(){if(stunt.wheel>.5)trick('wheelie',stunt.wheel*42,stunt.wheel,{dist:+Math.hypot(me.x-stunt.x,me.z-stunt.z).toFixed(1)});stunt.wheel=0;live('',0,0)}
 function endStoppie(){if(stunt.stop>.35)trick('stoppie',stunt.stop*110,stunt.stop);stunt.stop=0;live('',0,0)}
 function picture(h,acc_,S,om,str,thr,brk,lean_,locked,sp0,tn,surf){
  const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),air=me.air>0,v=Math.abs(me.v);
  // the bars as drawn: into the turn with grip, against it in a slide
  const hunt=air||slide.on?0:.075*clamp((v-.25)/.5,0,1)*clamp(1-v/2.8,0,1)*(1-.7*Math.abs(str))*(.6*Math.sin(T*2.9)+.4*Math.sin(T*4.7+1));
  const bar=hunt+(slide.on?-slide.b*.75:v<.5?str*.45:Math.atan(yr*WB/Math.max(S,1.2))*1.1+str*.07);me.steer+=(clamp(bar,-.6,.6)-me.steer)*ease(slide.on?9:14,h);
  const L=clamp(Math.atan(S*om/G)*.95+(slide.on?slide.s*.1:0),-.95,.95)+me.wobble*.16*Math.sin(T*11+1)+(thr&&v>1?(me.boost||me.grade>.055?-.045:.012)*Math.sin(me.crank):0)/* out of the saddle the bike goes away from the foot that pushes */+(!thr&&v>.2&&v<1.6?.035*Math.sin(T*5.5)*(1.6-v):0)+(!thr&&!air&&v<.3?.07*(1-v/.3):0)/* he stands on his left foot and lets it lean there */,wl=13;
  if(rode){const k=me.wobble*.16*Math.sin(T*11+1);me.lean=clamp(rig.lean+k+me.rock,-1.1,1.1);me.leanV=rig.leanV}
  else{me.leanV+=(wl*wl*(L-me.lean)-1.75*wl*me.leanV)*h;me.lean+=me.leanV*h}
  const acc=clamp(acc_,-12,11),D=acc*(acc>0?.009:.008),wd=13;me.diveV+=(wd*wd*(D-me.dive)-1.1*wd*me.diveV)*h;me.dive+=me.diveV*h;
  // ---- the back wheel up: a little under any hard braking, a real stoppie with Ctrl held, on the nose until he is slow
  const nose=!air&&!locked&&brk>.5&&lean_&&me.v>(stunt.stop?1.4:4.5);
  const st=nose?Math.min(.95,.62+stunt.stop*.2):!air&&brk>.5&&acc<-4.2&&me.v>2.5?Math.min(.11,(-acc-4.2)*.035):0;me.stoppie+=(st-me.stoppie)*ease(nose?6:st?7:9,h);
  if(nose){stunt.stop+=h;live('stoppie',stunt.stop,stunt.stop*110)}else if(stunt.stop)endStoppie();
  // ---- the front wheel up: held, it rises to the balance point and creeps on over it; let go and it sinks. Tapping keeps it there.
  // A bicycle has no strength for more than a couple of seconds; the others go over backwards when he is greedy
  if(!air){const up=lean_&&!nose&&brk<.5&&S>1.5&&!slide.on&&!locked,weak=me.kind==='bike',w=me.wheelie;let rate;
   if(up)rate=weak?clamp((.62+.03*Math.sin(T*2.1)-w)*6,-1.5,2.6):Math.max(.045+.6*(w-.7)*sp0.lift,Math.min(3.4*sp0.lift*(thr?1:.75),(.8-w)*8));else rate=brk>.3?-3.2:-(.4+1.7*Math.max(0,.82-w));
   if(!up&&w<=0)wheelUp=0;else wheelUp+=(rate-wheelUp)*ease(rate<wheelUp&&up?12:9,h);
   me.wheelie=Math.max(0,w+wheelUp*h);
   // under power the light front comes up a hand by itself
   const self=!locked&&thr&&me.kind!=='bike'&&S>.3&&S<spec().vmax*(me.boost?.6:.3)&&!slide.on?(me.boost?.3:.14)*sp0.lift:0;if(self&&!up&&me.wheelie<self)me.wheelie+=(self-me.wheelie)*ease(7,h),wheelUp=0;
   if(me.wheelie>.3&&(up||stunt.wheel)){if(!stunt.wheel){stunt.x=me.x;stunt.z=me.z}stunt.wheel+=h;live('wheelie',stunt.wheel,stunt.wheel*42)}
   else if(stunt.wheel&&me.wheelie<.2)endWheelie();
   if(me.wheelie>.25)high=true;else if(high&&me.wheelie<.05){high=false;me.bump=Math.max(me.bump,.5);me.diveV-=.5;me.wheelie=0;emit('drive:land',{x:me.x,z:me.z,speed:1.5})}
   if(me.wheelie>1.28&&!weak){stunt.wheel=0;crash(3,'loop',null,true);throwRider(nfx*me.v*.8,nfz*me.v*.8,2.4,1);return}}
  // ---- each wheel on its own spring over kerbs and bumps
  const fx=me.x+nfx*WB,fz=me.z+nfz*WB,kf=kerb(fx,fz),rf=rampH(fx,fz),df=kf-kF,drf=rf-rF,cut=Math.abs(drf)>.07+S*h*.7,step=(Math.abs(df)>.04?df:0)+(cut?drf:0);kF=kf;rF=rf;
  if(!air){sus.f-=step;
   if(Math.abs(step)>.06&&v>1.2&&me.wheelie<.2){const up=step>0;me.v*=up?.985:1;me.bump=Math.max(me.bump,Math.min(.8,v/16));sus.vf+=up?Math.min(1.4,v*.12):0;emit('drive:kerb',{x:me.x,z:me.z,speed:v,up});
    if(up&&sp0.kerb&&!locks.size){const k=sp0.kerb*clamp((v-2)/8,0,1),shaken=me.wobble>.35||v>sp0.trip*1.12;me.v*=1-.3*k;me.wobble=Math.max(me.wobble,.3+.6*k);me.trauma=Math.min(1,me.trauma+.3*k);if(shaken&&v>sp0.trip&&grace<=0)return trip(v,'kerb')}}
   // tram rails: across them is only a bump, along them the narrow wheel is caught
   const r=rails&&v>2?rails(fx,fz):null;if(!Number.isFinite(r))onRail=0;else if(!onRail&&me.wheelie<.2){onRail=1;const s=Math.sin(me.a-r),flat=Math.abs(s)<.42;emit('drive:rail',{x:fx,z:fz,speed:v,caught:!!(flat&&sp0.kerb)});sus.f+=.012;me.bump=Math.max(me.bump,Math.min(.5,v/24));
    if(sp0.kerb&&!locks.size){me.wobble=Math.max(me.wobble,flat?1:.45);if(flat){me.a-=Math.atan(s/Math.max(.2,Math.abs(Math.cos(me.a-r))))*Math.sign(Math.cos(me.a-r))*.6;me.v*=.85;if(v>sp0.trip*.8&&grace<=0)return trip(v,'rail')}}}}
  else{sus.f*=Math.exp(-9*h);sus.r*=Math.exp(-9*h);sus.vf=sus.vr=0}
  const[k,z]=SPRING[me.kind]||SPRING.bike,rough=air?0:ROUGH[surf]*Math.min(1,v/5);
  // the ground itself is not smooth: the same bumps at the same spot, met as fast as he rides over them
  const gF=rough*bumps(fx,fz),gR=rough*bumps(me.x,me.z);
  if(!air){if(sus.f>.1)sus.vf-=G*1.4*h;else sus.vf+=(k*k*(gF-sus.f)-2*z*k*sus.vf)*h;sus.f+=sus.vf*h;sus.vr+=(k*k*(gR-sus.r)-2*z*k*sus.vr)*h;sus.r+=sus.vr*h;
   // the travel runs out: the rim takes it
   if(sus.f<-.09){sus.f=-.09;sus.vf=Math.max(0,sus.vf)}if(sus.r<-.09){sus.r=-.09;sus.vr=Math.max(0,sus.vr)}
   me.tilt=rig?0:clamp((kf+rf+sus.f-me.floor_-sus.r)/WB,-.9,.9);me.hopPitch*=Math.exp(-11*h);if(Math.abs(me.hopPitch)<1e-4)me.hopPitch=0}
  me.y=me.floor_+(rig?0:sus.r);
  me.pitch=(air?0:Math.atan(me.grade)+Math.atan(me.tilt))+me.hopPitch+me.wheelie+me.dive*.6-me.stoppie}
 const bumps=(x,z)=>Math.sin(x*7.1+z*3.3)*Math.sin(z*6.7-x*2.9);

 /** the front wheel stops, he does not */
 function trip(v,what){const x=-Math.sin(me.a),z=-Math.cos(me.a);stunt.wheel=0;crash(v,what,null,true);throwRider(x*v*.75,z*v*.75,2.3,1)}

 // ---------- running into things ----------
 function move(h,wx,wz,oa){
  const nx=me.x+wx*h,nz=me.z+wz*h,c=overlap(nx,nz,me.a);
  if(!c){me.x=nx;me.z=nz;overlapT=0;return}
  const what=c.what,obj=c.obj,px=c.x,pz=c.z,sp=Math.hypot(wx,wz),n=normalAt(px,pz,c.n)||(sp>.05?[-wx/sp,-wz/sp]:[Math.sin(me.a),Math.cos(me.a)]);
  const car=what==='car'?obj:null,cv=car?car.v||0:0,cx=car?car.ux*cv:0,cz=car?car.uz*cv:0;
  const impact=-((wx-cx)*n[0]+(wz-cz)*n[1]);
  if(overlap(me.x,me.z,oa)){// something moved into us, or a turn in place: ease out, never forbid a move that helps
   overlapT+=h;me.a=oa;const pushed=Math.max(0,cx*n[0]+cz*n[1]);
   if(car&&pushed>5&&impact>5.2&&grace<=0){crash(impact,what,obj,true);me.knock(car.ux+n[0],car.uz+n[1],Math.min(12,impact));return}
   const k=2.4+pushed,x=me.x+n[0]*k*h,z=me.z+n[1]*k*h;const o=overlap(x,z,me.a);me.x=x;me.z=z;if(o&&overlapT>.35){const p=freePose(me.x,me.z,me.a);me.x=p.x;me.z=p.z;me.a=p.a;overlapT=0}
   if(impact>1&&pushed)me.wobble=Math.max(me.wobble,.5);me.v*=Math.exp(-3*h);me.vl*=Math.exp(-6*h);return}
  overlapT=0;wallT=.25;if(slide.on)endSlide(0,slide.b);
  const fx=-Math.sin(me.a),fz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a),rel=Math.hypot(wx-cx,wz-cz);
  // with the front wheel up, or already in the air, he goes up the bonnet, the bench or the fence instead of into it
  if(c.top<1.3&&climb.t<=0&&impact>1.2&&sp>3.5&&(me.wheelie>.32||me.air>.22)){
   climb.t=.3;climb.what=what;climb.obj=obj||null;if(me.air<=0)takeOff();me.vy=Math.max(me.vy,Math.sqrt(2*G*Math.max(.35,c.top+.25-lift)));me.v*=.9;me.bump=1;me.trauma=Math.min(1,me.trauma+.3);crash(Math.max(2.6,impact*.5),what,obj);return}
  // a glancing hit has to be far harder to throw him: along a wall he only scrapes.
  const deep=impact/(rel+.01),round=what==='tree'||what==='lamp'||what==='post',lim=spec().crash*(deep<(round?.82:.62)?1.55:1);
  if(impact>lim&&grace<=0){crash(impact,what,obj,true);
   // over the bars; over the bonnet, if it is a car: he keeps the speed he had, the bike stops
   const big=impact>lim*1.28,over=car&&car.ty<3;me.v=impact*.18*-Math.sign(me.v||1);me.vl=0;
   return throwRider(wx*(over?.82:.8)+n[0]*impact*.1,wz*(over?.82:.8)+n[1]*impact*.1,(over?3.4:2)+Math.min(2.4,impact*.17),big?2:1)}
  if(impact>1.9){crash(impact,what,obj);me.bump=Math.max(me.bump,Math.min(1,impact/7));me.diveV-=Math.min(1,impact*.13);me.leanV+=(rnd()-.5)*impact*.35;me.wobble=Math.max(me.wobble,clamp(impact/lim*.9,0,1))}
  // bounce off along the normal, keep what runs along the wall
  const vn=(wx-cx)*n[0]+(wz-cz)*n[1],e=impact>1.9?1.22:1.02;let ox=wx,oz=wz;if(vn<0){ox-=e*vn*n[0];oz-=e*vn*n[1]}const fr=Math.exp(-(.15+1.4*Math.max(0,impact)/(sp+1))*h);ox*=fr;oz*=fr;
  // most of a glancing blow comes back as speed along the wall: he does not lose his way for touching something
  {const t=Math.hypot(ox,oz);if(t>1&&deep<.8){const keep=sp+(t-sp)*(.35+.5*deep);if(keep>t){ox*=keep/t;oz*=keep/t}}}
  me.v=ox*fx+oz*fz;me.vl=ox*lx+oz*lz;yr*=.6;
  // the front wheel is deflected along the wall
  const tl=Math.hypot(ox,oz);let turn=0;if(tl>(rode?.08:.4)&&(rode||Math.abs(me.v)>.3)){const d=rode&&me.v>-.3?1:Math.sign(me.v),/* the tyres of the rig let no nose slide along by itself: the wall turns it */want=Math.atan2(-ox*d,-oz*d);turn=clamp(wrap(want-me.a),-6*h,6*h)}
  // scraping along it: keep sliding, the noise and the sparks say what it costs
  if(tl>2&&tl>impact*1.6){scrapeT-=h;if(scrapeT<=0){scrapeT=.18;me.bump=Math.max(me.bump,.3);me.trauma=Math.min(1,me.trauma+.04);emit('drive:scrape',{x:px,z:pz,speed:tl,what,car})}}
  for(const[ta,k,off]of[[turn,1,.006],[0,1,.006],[turn,1,.02],[0,1,.02],[turn,0,.006],[0,0,.006]]){const x=me.x+n[0]*off+ox*h*k,z=me.z+n[1]*off+oz*h*k;if(!overlap(x,z,me.a+ta)){me.x=x;me.z=z;me.a+=ta;return}}
  me.a=oa;me.v*=.6;me.vl=0}

 // ---------- soft things: people, bins, mirrors, near misses ----------
 const cooled=(k,s)=>{const t=cool.get(k);if(t!==undefined&&T-t<s)return false;cool.set(k,T);return true};
 const binDown=new Map();
 function soft(){
  const riding=base==='ride',onFoot=base==='foot';if(!riding&&!onFoot){return}
  const fx=-Math.sin(me.a),fz=-Math.cos(me.a),len=riding?WB+.3:0,back_=riding?-.2:0,sp=riding?Math.hypot(me.v,me.vl):me.v,dir=me.v<0?-1:1;
  if(cool.size>400)for(const[k,t]of cool)if(T-t>5)cool.delete(k);
  me.near=false;for(const p of people()){
   if(!p.live||p.down||p.ko||p.fade<.3)continue;const dx=p.x-me.x,dz=p.z-me.z;if(dx>4||dx<-4||dz>4||dz<-4){passed.delete(p);continue}me.near=true;
   if(lift>1.5)continue;const s=dx*fx+dz*fz,t=clamp(s,back_,len),ex=dx-fx*t,ez=dz-fz*t,d=Math.hypot(ex,ez),R=riding?.46:.5;
   if(d<R){
    if(riding&&sp>1.2){if(cooled(p,3)){emit('hitPerson',{p,speed:sp,x:p.x,z:p.z});me.wobble=Math.max(me.wobble,clamp(sp/14,.2,.8));me.trauma=Math.min(1,me.trauma+.15+sp*.03);me.bump=Math.max(me.bump,Math.min(1,sp/8));me.leanV+=(rnd()-.5)*sp*.3;
       // a body in the way costs speed; only flat out may it take him off the bike
       const off=sp>15&&grace<=0&&rnd()<.3;me.v*=sp>6?.8:.6;if(off){passed.delete(p);return throwRider(fx*sp*.7,fz*sp*.7,2.8,1)}}}
    else if(onFoot&&sp>3.4){if(cooled(p,3)){emit('hitPerson',{p,speed:sp,x:p.x,z:p.z});me.v*=.5;me.trauma=Math.min(1,me.trauma+.2)}}
    else{// standing against each other: he gives way, never into a wall
     const k=d>.02?(R-d)/d:0,x=me.x-ex*k,z=me.z-ez*k;if(k&&(onFoot?foot.free(x,z):!overlap(x,z,me.a))){me.x=x;me.z=z}if(riding)me.v*=.9}
    passed.delete(p);continue}
   if(riding&&sp>3.5){const lat=Math.abs(dx*fz-dz*fx),al=(s-len*.5)*dir,was=passed.get(p);if(was>0&&al<=0&&lat<1.15&&cooled(p,4)){emit('nearMiss',{p,d:lat});if(sp>5)trick('nearmiss',10+sp*2,0)}passed.set(p,al)}}
  for(let i=0;lift<.95&&i<bins.length;i++){const b=bins[i];let down=binDown.get(i);
   if(down!==undefined){if(T-down>60&&Math.hypot(b[0]-me.x,b[1]-me.z)>45){binDown.delete(i);emit('drive:binBack',{i})}continue}
   const dx=b[0]-me.x,dz=b[1]-me.z;if(dx>3||dx<-3||dz>3||dz<-3)continue;const s=dx*fx+dz*fz,t=clamp(s,back_,len),d=Math.hypot(dx-fx*t,dz-fz*t);
   if(d<(riding?.5:.55)){if(sp>.6){binDown.set(i,T);emit('hitProp',{type:'bin',x:b[0],z:b[1],speed:sp,i});if(riding){me.v*=.95;me.leanV+=(rnd()-.5)*sp*.2}me.trauma=Math.min(1,me.trauma+.08+sp*.02)}
     else{const k=d>.02?(.55-d)/d:0,x=me.x-(dx-fx*t)*k,z=me.z-(dz-fz*t)*k;if(onFoot&&foot.free(x,z)){me.x=x;me.z=z}}}}
  me.draft=Math.max(0,me.draft-1.6*.0167);if(!riding)return;
  const lists=cars();
  for(const list of lists)for(const c of list){
   if(c.live===false)continue;const rx=c.x-me.x,rz=c.z-me.z;if(rx>15||rx<-15||rz>15||rz<-15)continue;if(c.lv!=null&&gy&&Math.abs(c.lv-gy(me.x,me.z))>2.5)continue;/* on another level */if((c.v||0)>.5)me.near=true;
   // in the wake of a car: air to breathe and a tow
   if((c.v||0)>4&&me.v>5){const al=rx*c.ux+rz*c.uz,lt=Math.abs(-rx*c.uz+rz*c.ux);if(al>LEN[c.ty]/2+WB&&al<14&&lt<1.5&&fx*c.ux+fz*c.uz>.9){me.draft=Math.min(1,me.draft+.05)}}
   if(rx>9||rx<-9||rz>9||rz<-9||lift>1.25)continue;
   const hl=LEN[c.ty]/2,hw=HW[c.ty],rel=Math.hypot(fx*me.v-c.ux*(c.v||0),fz*me.v-c.uz*(c.v||0));
   if(rel>2){const ma=c.ty>2?hl-.3:hl*.36;// where the mirrors stick out
    for(const side of[1,-1]){const px=me.x+fx*(WB-.08)-Math.cos(me.a)*.33*side,pz=me.z+fz*(WB-.08)+Math.sin(me.a)*.33*side,ax=px-c.x,az=pz-c.z,al=ax*c.ux+az*c.uz,lat=ax*-c.uz+az*c.ux;
     if(Math.abs(al-ma)<.4&&Math.abs(lat)<hw+.24&&Math.abs(lat)>hw-.05){const bit=lat>0?1:2;if(!((c.broken||0)&bit)){c.broken=(c.broken||0)|bit;emit('hitCar',{car:c,speed:rel,mirror:true,x:px,z:pz,side:bit});me.trauma=Math.min(1,me.trauma+.2);me.leanV-=side*.4;me.v*=.97}}}}
   if(rel>4.5){const mx=me.x+fx*WB*.5-c.x,mz=me.z+fz*WB*.5-c.z,al=mx*c.ux+mz*c.uz,lat=Math.abs(mx*-c.uz+mz*c.ux),gap=Math.hypot(Math.max(0,Math.abs(al)-hl),Math.max(0,lat-hw));
    if(gap>.1&&gap<1&&(c.v||0)>2&&cooled(c,3)){emit('nearMiss',{car:c,d:gap});trick('nearmiss',30+rel*4,0)}}}}

 // ---------- public ----------
 me.setKind=(kind,upgrades)=>{if(!SPEC[kind])return;me.kind=kind;me.upgrades=upgrades||{};WB=SPEC[kind].wb;PTS=outline();if(rig){rig.kind(kind,WB);rode=false}if(base==='ride'&&overlap(me.x,me.z,me.a)){const p=freePose(me.x,me.z,me.a);me.x=p.x;me.z=p.z;me.a=p.a}};
 me.place=(x,z,a=me.a)=>{doll?.remove();doll=null;dropBike();calm();endCombo(false);slowT=0;WB=spec().wb;PTS=outline();const p=freePose(x,z,a);base='ride';me.x=p.x;me.z=p.z;me.a=p.a;settle();stuck=overlapT=back=mounting=0;rode=rel.set=false;cold=true;rag.up=0;me.rise=me.vault=0;grace=0;crashCool=0;Object.assign(bike,{x:p.x,z:p.z,a:p.a,y:me.y,lean:0,down:false})};
 me.lock=(r='x')=>{locks.add(r)};me.unlock=r=>{r===undefined?locks.clear():locks.delete(r)};
 me.canMount=()=>{if(base!=='foot'||locks.size)return false;const m=WB*.5,x=bike.x-Math.sin(bike.a)*m,z=bike.z-Math.cos(bike.a)*m;const d=Math.hypot(me.x-x,me.z-z);if(d<3)return true;
  if(d>26||!bike.down)return false;for(let k=.6;k<d-.6;k+=.25)if(hit(me.x+(x-me.x)*k/d,me.z+(z-me.z)*k/d))return true;return false}; // thrown over a fence: the bike behind it stays within reach
 /** F on foot: he walks to the nearer side of the bicycle and gets on; F once more on the way there: he thinks better of it. A bicycle that lies there, or stands where he cannot get beside it, is under him at once */
 /** R: on the bicycle again at the place where he is, lying, walking or stuck; false while somebody holds him */
 me.reset=()=>{if(locks.size)return false;const x=me.x,z=me.z,fell=base==='ragdoll',near=Math.hypot(bike.x-x,bike.z-z)<6;doll?.remove();doll=null;rag.points=rag.flat=rag.doll=null;rag.up=rag.t=0;rag.riding=false;if(fell)emit('up',{x,z,quick:true});
  me.place(x,z,base==='ride'?me.a:wayOut(x,z,me.a));me.rise=near&&fell?1:0;grace=1.6;spaceOld=true;emit('mount',{x:me.x,z:me.z,quick:true});return true};
 me.mount=()=>{if(walkTo){walkTo=null;return false}if(!me.canMount())return false;
  if(!bike.down){const near=(me.x-bike.x)*-Math.cos(bike.a)+(me.z-bike.z)*Math.sin(bike.a)>=0?1:-1;
   for(const s of[near,-near]){const b=beside(s);if(!foot.free(b.x,b.z))continue;
    const u=(me.x-bike.x)*-Math.sin(bike.a)+(me.z-bike.z)*-Math.cos(bike.a),l=Math.abs((me.x-bike.x)*-Math.cos(bike.a)+(me.z-bike.z)*Math.sin(bike.a)),way=[];
    if(s!==near)way.push(beside(near,-.65,.45),beside(s,-.65,.45));else if(l<.4&&u>WB+.1)way.push(beside(s,WB+.3,.62));else if(l<.3&&u<-.2)way.push(beside(s,-.45,.5));
    walkTo={x:b.x,z:b.z,s,way,t:0,still:0,best:9};return true}}
  return sit(0)};
 /** side: 1 he gets on from the left, -1 from the right, 0 he was not beside it */
 function sit(side){const p=freePose(bike.x,bike.z,bike.a);dropBike();base='ride';calm();me.vault=0;me.x=p.x;me.z=p.z;me.a=p.a;settle();cold=true;mounting=side?1.12:.5;spaceOld=true;Object.assign(bike,{x:p.x,z:p.z,a:p.a,lean:0,down:false});emit('mount',{x:me.x,z:me.z,side});return true}
 /** F in the saddle: he brakes first if he has to, and gets off when he stands */
 me.dismount=()=>{if(base!=='ride'||locks.size||mounting>0||leaving||Math.hypot(me.v,me.vl)>4||me.air>0)return false;if(Math.hypot(me.v,me.vl)<.2)alight();else{leaving=true;leaveT=0}return true};
 function alight(){
  endCombo(false);dropBike();Object.assign(bike,{x:me.x,z:me.z,a:me.a,y:me.y,lean:me.lean,down:false});
  const m=WB*.5;let spot=null,side=0;for(const s of[1,-1]){const b=beside(s);if(foot.free(b.x,b.z)){spot=b;side=s;break}}
  if(!spot)for(const[u,l]of[[m,.75],[m,-.75],[-.7,0],[m,1.2],[m,-1.2],[WB+.9,0]]){const b=beside(1,u,l);if(foot.free(b.x,b.z)){spot=b;break}}
  spot??=foot.nearest(me.x,me.z);base='foot';me.air=0;me.x=spot.x;me.z=spot.z;calm();me.y=ground(me.x,me.z);mounting=side?.95:.45;emit('dismount',{x:me.x,z:me.z,side})}

 // ---------- the frame as it is drawn (with the rig): both tyres on the drawn ground ----------
 /** me.pose = {x,y,z,pitch} in the world, for a group turned YXZ by pitch, me.a, me.lean. Its origin lies between the rear tyre and the road */
 const P={x:0,y:0,z:0,pitch:0,ground:0},soft_={x:0,y:0,z:0},rel={x:0,y:0,z:0,air:false,set:false};
 function seatPose(dt){
  const air=me.air>0,W=WHEEL[me.kind],tyres=!!me.upgrades.tyres,wh=me.wheelie+(air?0:Math.max(0,me.hopPitch)),st=me.stoppie+(air?0:Math.max(0,-me.hopPitch)),fx=-Math.sin(me.a),fz=-Math.cos(me.a),y0=land(me.x,me.z)+kerb(me.x,me.z)+rampH(me.x,me.z),b0=!air&&rode?Math.max(y0,rig.axle[0]-W.R-W.k):y0+me.air;
  if(air){const s=Math.sin(me.hopPitch),c=Math.cos(me.hopPitch),f=WB/2*(1-c)+.75*s;P.x=me.x+fx*f;P.z=me.z+fz*f;P.y=y0+me.air+.75*(1-c)-WB/2*s;P.pitch=me.hopPitch}
  else{P.pitch=P.ground;wheels.pose(P,me.kind,tyres,WB,me.x,me.z,me.a,me.lean,rode?rig.axle:null,wh,st)}
  // from the ground into the air and back the frame does not jump
  if(rel.set&&rel.air!==air){soft_.x=rel.x-(P.x-me.x);soft_.y=rel.y-(P.y-b0);soft_.z=rel.z-(P.z-me.z);if(Math.hypot(soft_.x,soft_.y,soft_.z)>.9)soft_.x=soft_.y=soft_.z=0}
  const k=Math.exp(-26*dt);soft_.x*=k;soft_.y*=k;soft_.z*=k;P.x+=soft_.x;P.y+=soft_.y;P.z+=soft_.z;
  if(air||soft_.x*soft_.x+soft_.y*soft_.y+soft_.z*soft_.z>1e-5)P.y+=wheels.depth(P,me.kind,tyres,WB,me.a,me.lean);
  rel.x=P.x-me.x;rel.y=P.y-b0;rel.z=P.z-me.z;rel.air=air;rel.set=true;me.pitch=P.pitch}
 me.pose=null;
 function foresee(){me.ahead=0;if(me.air>0||me.v<2.5)return;const fx=-Math.sin(me.a),fz=-Math.cos(me.a),far=me.v*.34;let y=kerb(me.x+fx*(WB+.1),me.z+fz*(WB+.1));for(let i=1;i<5;i++){const d=WB+.1+far*i/4,q=kerb(me.x+fx*d,me.z+fz*d);if(Math.abs(q-y)>.05){me.ahead=1;return}y=q}}
 /** the same for a bike that stands somewhere: b {x,z,a} */
 const Q={x:0,y:0,z:0,pitch:0,ground:0};me.poseOf=b=>rig?wheels.pose(Q,me.kind,!!me.upgrades.tyres,WB,b.x,b.z,b.a,0):null;
 /** rig: src/jolt/rig.js, lay(x,z): what is drawn there over the terrain (src/jolt/layers.js); null: back to the old model */
 me.setRig=(r,lay=null)=>{rig=r;rode=false;kerb=r&&lay?lay:tread;wheels=r?createWheels({lay:kerb,gy:land,ramp:rampH}):null;r?.kind(me.kind,WB);if(r)r.on=false;me.pose=r?P:null;rel.set=false;if(base==='ride')settle();if(r)seatPose(0)};
 Object.defineProperty(me,'rig',{get:()=>rig});

 const none={},leap={t:0,T:0,x0:0,z0:0,x1:0,z1:0,h:0,v:0};let spaceWas=false;
 me.step=(dt,inp=none)=>{
  if(!(dt>0))return me;hopQ=!!inp.hop;if(base!=='foot')leap.T=0;if(inp.skip)skipT=.12;const n=Math.max(1,Math.ceil(dt*120-1e-6)),h=dt/n;
  for(let i=0;i<n;i++){T+=h;crashCool-=h;if(slowT>0)slowT-=h;if(mounting>0)mounting-=h;if(skipT>0)skipT-=h;if(me.rise>0)me.rise=Math.max(0,me.rise-h/.42);
   // the chain of tricks waits four seconds for the next one; while something is going on the clock stands still
   if(me.combo.t>0&&!(slide.on||stunt.wheel||stunt.stop||me.air>0)){me.combo.t-=h;if(me.combo.t<=0)endCombo(false)}
   if(base==='ride'){ride(h,inp);if(base==='ride'){bike.x=me.x;bike.z=me.z;bike.a=me.a;bike.y=me.y;bike.lean=me.lean}}
   else{bikeStep(h);if(base==='ragdoll')ragStep(h);else if(leap.T){// over a fence, one hand on it
     leap.t+=h;leap.T0=leap.T;const k=Math.min(1,leap.t/leap.T);me.vault=k;me.x=leap.x0+(leap.x1-leap.x0)*k;me.z=leap.z0+(leap.z1-leap.z0)*k;me.y+=(ground(me.x,me.z)-me.y)*ease(14,h);me.air=Math.sin(Math.PI*Math.min(1,k*1.04))*leap.h;hopQ=false;
     if(k>=1){leap.T=0;me.vault=0;me.air=0;foot.carry(me,(leap.x1-leap.x0)/leap.T0,(leap.z1-leap.z0)/leap.T0);emit('drive:land',{x:me.x,z:me.z,speed:2})}}
   else{if(walkTo&&locks.size)walkTo=null;const auto=walkTo&&approach(h);if(base!=='foot')continue;const free=!locks.size&&mounting<=0&&!auto;foot.step(me,h,auto||(free?inp:none));me.y+=(ground(me.x,me.z)-me.y)*ease(14,h);
     if(inp.space&&!spaceWas)hopQ=true;
     if(free&&me.air<=0&&(hopQ||inp.run&&(inp.mx||inp.mz))){const l=foot.over(me,inp,hopQ?1.1:.55);if(l){Object.assign(leap,l,{x0:me.x,z0:me.z,t:0});me.v=leap.v;hopQ=false;emit('drive:vault',{x:me.x,z:me.z,what:l.what})}}
     if(hopQ&&me.air<=0&&free){me.vy=3.3;me.air=.001}hopQ=false;
     if(me.air>0&&!leap.T){me.vy-=G*h;me.air=Math.max(0,me.air+me.vy*h)}me.surface=at(me.x,me.z)===1?'road':at(me.x,me.z)===2?'paving':'grass';me.onPavement=me.surface==='paving'}}
   spaceWas=!!inp.space;me.bump*=Math.exp(-6*h);me.trauma=Math.max(0,me.trauma-1.6*h);
   if(i===n-1||i%2===1){lift=me.y+me.air;soft()}}
  if(base==='ride')foresee();if(rig){if(base==='ride')seatPose(dt);else rel.set=false}
  return me};
 me.overlap=overlap;me.freeFoot=foot.free;
 return me}

/** Patches of wet leaves under trees, on asphalt and paving: [x,z,r]. The same list makes the picture and the slippery spots. */
export function createLeaves(W,at){
 const list=[],grid=new Map(),C=4;
 for(let i=0;i<W.trees.length&&list.length<420;i++){const t=W.trees[i],h=Math.sin(i*127.1)*43758.5453,f=h-Math.floor(h);if(f>.34)continue;
  for(let k=0;k<8;k++){const a=k*Math.PI/4+f*19,d=1.6+f*3,x=t[0]+Math.cos(a)*d,z=t[1]+Math.sin(a)*d,s=at(x,z);if(s!==1&&s!==2)continue;const r=.9+f*2.4;if(at(x+r*.6,z)!==s||at(x-r*.6,z)!==s)continue;list.push([x,z,r,f*40]);break}}
 list.sort((a,b)=>a[3]-b[3]);// smallest first: summer keeps only the head of the list (share)
 for(const p of list)for(let i=Math.floor((p[0]-p[2])/C);i<=Math.floor((p[0]+p[2])/C);i++)for(let j=Math.floor((p[1]-p[2])/C);j<=Math.floor((p[1]+p[2])/C);j++){const k=i*4096+j;let a=grid.get(k);a||grid.set(k,a=[]);a.push(p)}
 let max=1e9;return{list,
  /** 0..1: how many of the patches lie there now; returns their number */
  share(k){const n=Math.round(list.length*Math.min(1,Math.max(0,k)));max=n<list.length?(list[n]?.[3]??0):1e9;return n},
  on(x,z){const a=grid.get(Math.floor(x/C)*4096+Math.floor(z/C));if(a)for(const p of a){if(p[3]>=max)continue;const dx=x-p[0],dz=z-p[1],r=p[2]*.8;if(dx*dx+dz*dz<r*r)return true}return false}}}
