// The player: the vehicle, tricks, being thrown off, getting back on, walking (foot.js). No rendering, runs in node (tools/test-drive.mjs).
// x,z = rear wheel contact while riding, the feet on foot. a = heading, forward = (-sin a, -cos a), positive = left.
// steer, lean, yaw rate, lateral speed: positive = left. y = height of the floor under him (kerbs, ramps), air = height above that floor.
//
// How the bicycle moves on the ground is told by src/bike.js: power against air, rolling and slope, a lean reached through the bars, two tyres with a friction circle and their loads. The numbers
// of each kind are in src/bikes.js. This file asks it what comes next, and does the rest: hops and flights, kerbs, collisions, falling, getting on and off, walking.
// With setRig(rig, lay) the wheels stand on springs of Jolt (src/jolt/rig.js) on the drawn ground: kerbs, bumps, landings, pitch. Without it (the engine is still loading) simple springs do.
// me.pose is the frame as it has to be drawn, see seatPose. ?drive=arcade: the riding before this one, src/drive-arcade.js.
//
// step(dt, inp): throttle, brake 0..1, steer -1..1 (left +), boost (out of the saddle, as long as his strength lasts), space held (tap = hop, hold = the back brake locks the wheel), wheelie held,
// skip / hop: one-frame presses, hand: handbrake directly; on foot mx, mz, run, hop.
import {LEN,HW} from './traffic.js';import {createFoot} from './foot.js';import {PACE} from './motion.js';import {turnCranks} from './gait.js';import {createBike} from './bike.js';import {PUSH,FINISH,REACH,LEFT,SWING,landIn,plan,whirl,balance,poise,swing} from './tricks.js';import {createGameBike,OFF} from './bike-game.js';import {playOf,tricksOf,BIKES,GROUND,G,CURB,bikeOf} from './bikes.js';import {seedPose} from './ragdoll.js';import {rotate} from './physics.js';import {level} from './solids.js';import {createWheels,WHEEL} from './jolt/wheels.js';
export {G};export const SPEC=BIKES;
const GETUP=2.5;// seconds of getting up when nobody tells (rise.go)
const TAP=.15;// a shorter press of Space is a hop, a longer one the handbrake
const TIP=9;// how hard the ground pulls a bicycle over that nobody holds
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},ease=(k,h)=>1-Math.exp(-k*h),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),TAU=Math.PI*2;

/** hit(x,z) → false | true | normal, info.what/obj/top say what it was (solids.js); at(x,z) → surface code; leaves(x,z) → wet leaves lie here.
 *  rails(x,z) → heading of a tram rail lying there, or null: narrow wheels fall into the groove when they cross it at a flat angle.
 *  weather(surface) → what rain or ice leaves of the grip, 0..1.
 *  gy(x,z) → height of the terrain (slope is the old plane); ramps: solids.ramps.
 *  people() → live sim objects {x,z,a,v,live,fade}; cars() → [moving, parked] with {x,z,ux,uz,ty,v,live}; bins: [[x,z,ry]]. */
export function createPlayer({at,hit,info={},slope=[0,0],gy=null,ramps=null,bounds=null,bus,/** 'real': src/bike.js, 'game': src/bike-game.js; setDrive changes it while he rides */drive='real',people=()=>[],cars=()=>[],bins=[],leaves=()=>false,rails=null,hold=null,weather=()=>1,rnd=Math.random,physics=null,pose=null,/** {gather(body, free, first), go(body) → {x, z, a, T}}: how he gets up, src/hero.js */rise=null,relief=()=>0/* bumps of the lawns, src/relief.js */}){
 const emit=(n,p)=>bus?.emit(n,p),land=gy||((x,z)=>slope[0]*x+slope[1]*z),rampH=ramps?ramps.h:()=>0,tread=(x,z)=>{const s=level(at(x,z));return s>.1?s+relief(x,z):s},ground=(x,z)=>tread(x,z)+rampH(x,z);
 const models={real:createBike(),game:createGameBike()};let game=drive==='game',bk=models[game?'game':'real'];
 let kerb=tread,rig=null,wheels=null,rode=false,drop=0,cold=true,wallT=0;const sup=[{},{}],ask={acc:0,lift:.6},from={a:0,v:0,vl:0,lean:0,yr:0},want_={thr:0,sprint:false,brk:0,steer:0,skid:false,front:false,mu:1,crr:0,grade:0,wheels:3,pedal:true,off:1};
 const locks=new Set();let base='ride',T=0,mounting=0,stuck=0,overlapT=0,back=0,crashCool=0,edgeT=-9,scrapeT=0,grace=0;
 // what the vertical model remembers: height and speed upwards in the real (sloping) world, the floor of the last step under each wheel; f, r: springs
 let alt=0,kR=0,rR=0,kF=0,rF=0,yr=0,pr=0;const sus={f:0,r:0,vf:0,vr:0};
 const cranks={a:0,w:0,still:true};let rockK=0;
 /** a mistake at a kerb: seconds left to save himself, the gas was held then, which way is away from it. rub: the kerb pushes him along, seconds, which way */
 const upset={t:0,sev:0,ok:0,gas:false,away:0,v:0,what:''},rub={t:0,away:0};let breathT=0,spent=false;
 let charge=0,skidT=false,spaceT=0,hopT=0,spaceOld=false,spaceSlow=false;
 /** the jump */
 const fly={t:0,x:0,z:0,top:0,what:'',p0:0,hop:false};
 /** tricks (src/tricks.js). wind: he gathers himself on the ground, front wheel up, shoulders round; spin: what he has taken into the air of it; back_wards: he rolls backwards (fakie), turn: he swings round to the front again.
  *  strT: how long A or D has been held; jump: he leaves the ground in this step with these numbers */
 let wind=null,spin=null,fakie=null,jump=null,strT=0,strS=0,spaceQ=false,frontV=0,pull_=false,freeShift=false,softT=0,gasQ=false;const tuck_={y:0,most:0};
 const cool=new Map(),passed=new WeakMap();
 /** points: the thrown body for hero.ragdoll (world, sheared); flat: the same in the flat world */
 const rag={x:0,z:0,y:0,heading:0,up:0,severity:0,speed:0,n:0,t:0,riding:false,points:null,flat:null,/** the body itself, for hero.js; at: where he will stand once he is up, T: how long that takes */doll:null,at:null,T:GETUP};let doll=null,lie=0,bikeBody=null,bikeT=0;let slowT=0,slowK=.3,hopQ=false;
 /** c, quat: centre and turn of the physics body while the bike lies where it was thrown, else null */
 const bike={x:0,z:0,a:0,y:0,lean:0,down:false,c:null,quat:null};
 const me={x:0,z:0,y:0,a:0,v:0,vl:0,lean:0,leanV:0,steer:0,kind:'bike',upgrades:{},bike,air:0,vy:0,surface:'road',onPavement:false,wheelie:0,brake:0,throttle:0,boost:false,skid:0,
  grade:0,hill:0,tilt:0,dive:0,diveV:0,stoppie:0,hopPitch:0,bump:0,trauma:0,wobble:0,/** the lean that carries him round a bend, without rocking and shaking */bank:0,crank:0,edge:0,rag,
  /** what the keys ask of the bars, -1 … 1 · the part of lean that is the bicycle rocking under a standing rider · bumps of the road, m · 1: a step of the ground is about to come under the wheel ·
   *  seconds of quiet riding or waiting · a moving car or a walker is close */wish:0,rock:0,rough:0,ahead:0,calm:0,near:false,
  /** the whole pitch of the machine as drawn, nose up + */pitch:0,drift:0,slip:0,airT:0,
  /** 1: he is about to fall and can still save it (let go of the gas, brake or steer away) · 0..1 how spent he is · his breath, rad, 0 = breathing in */upset:0,tired:0,breath:0,/** 0..1: the push off the mark · he gathers for a hop */surge:0,crouch:0,/** 0..1: how near the tyres are to letting go, over the edge at 1 · what is left of his strength for a sprint · watts he puts in now · metres per second that a hill has given him */warn:0,reserve:1,watts:0,hill:0,/** 1 → 0 while he springs back onto the bike after a fall */rise:0,
  /** what his body does in a trick (src/hero.js): stand: out of the saddle · pull: arms long, hips behind · tuck: metres the bicycle is drawn up to him · scoop: toes down, the back wheel comes up · twist: shoulders ahead of the turn, + left · look: head, + left · soft: knees and elbows take the landing · dab: a foot goes down to save it */
  trick:{stand:0,pull:0,tuck:0,scoop:0,twist:0,look:0,soft:0,dab:0,/** the legs push him up and forward to the bars · rolling backwards he looks back over his shoulder */rise:0,over:0},
  vault:0,/** false: after a fall he gets up on foot, R (reset) puts him back on the bicycle. true: he is in the saddle again by himself */quick:false,
  /** below 1 for a moment after a wipe-out: main.js slows the whole world by it */
  get timeScale(){return slowT<=0?1:slowT>.12?slowK:1-(1-slowK)*slowT/.12},
  get mode(){return base==='ragdoll'?'ragdoll':locks.size?'busy':base},get base(){return base},/** which riding: 'real' or 'game' */get drive(){return game?'game':'real'},get mounting(){return mounting>0},/** he rolls backwards */get fakie(){return !!fakie},/** degrees he has turned in the air */get spun(){return spin?spin.phi*spin.dir:0}};
 const spec=()=>(game?playOf:bikeOf)(me.kind);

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
   const r=hit(px,pz);if(r){const top=info.top??99;if(lift>.3&&above(top))continue;at_.x=px;at_.z=pz;at_.n=r;at_.what=info.what;at_.obj=info.obj;at_.top=top;return at_}}return null}
 function normalAt(px,pz,r){if(Array.isArray(r))return r;let nx=0,nz=0;for(let i=0;i<16;i++){const t=i*Math.PI/8,c=Math.cos(t),s=Math.sin(t);for(const d of[.3,.7])if(hit(px+c*d,pz+s*d)){nx-=c;nz-=s}}const l=Math.hypot(nx,nz);return l<.3?null:[nx/l,nz/l]}
 /** nearest free pose around (x,z): for spawning and as the last resort against being stuck */
 function freePose(x,z,a){const was=lift;lift=0;const p=freePose_(x,z,a);lift=was;return p}
 function freePose_(x,z,a){if(!overlap(x,z,a))return{x,z,a};for(let r=.25;r<14;r+=.25){const n=Math.max(8,Math.round(r*8));for(let i=0;i<n;i++){const t=i/n*Math.PI*2,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;for(const d of[0,Math.PI/2,-Math.PI/2,Math.PI])if(!overlap(px,pz,a+d))return{x:px,z:pz,a:a+d}}}return{x,z,a}}
 const foot=createFoot({hit,info});
 /** the way to the bicycle after F, null when he is not going there; leaving: he brakes to get off */
 let walkTo=null,leaving=false,leaveT=0;
 /** he picks it up. LIFT: seconds to bend down and to raise it; then he stands beside it and gets on; TOP: how far the bars and the saddle lie from the wheels' line, m; ROOM: how far from them he stands */
 const LIFT=[.6,1.05],TOP=1,ROOM=.36;let lift_=null;
 /** where he stands while the frame leans so far to side s, and how far he is turned to it */
 const byTop=(s,lean)=>beside(s,.2+.3*Math.min(1,Math.abs(lean)),.42+Math.max(0,Math.sin(Math.min(1.57,Math.abs(lean)))*TOP+ROOM-.42));
 function raise(h){const l=lift_,[a,b]=LIFT;l.t+=h;const u=clamp((l.t-a)/b,0,1),r=u*u*(3-2*u);bike.lean=l.lean*(1-r)+.05*l.s*r;l.k=ss(0,a,l.t)*(1-ss(.1,.8,u));l.hold=ss(.6*a,a,l.t);l.set=Math.min(1,l.t/.3);
  // he is already on the way to where it will be a third of a second later
  const v=clamp((l.t+.38-a)/b,0,1),p=byTop(l.s,l.lean*(1-v*v*(3-2*v))),dx=p.x-me.x,dz=p.z-me.z,d=Math.hypot(dx,dz)||1e-6,m=Math.min(1,d*3);
  if(u>=1&&(d<.12&&me.v<.45&&Math.abs(wrap(me.a-bike.a))<.2||l.t>a+b+1.3)){const s=l.s;lift_=bike.lift=null;bike.down=false;sit(d<.6?s:0);return none}
  return{mx:v>0&&d>.03?dx/d*m:0,mz:v>0&&d>.03?dz/d*m:0,brisk:1.05,face:bike.a-l.s*1.15*(1-ss(.35,.9,u))}}
 /** beside the bicycle, where he stands to get on and off: s = 1 on its left, -1 on its right */
 const beside=(s,u=.2,l=.42)=>{const c=Math.cos(bike.a),n=Math.sin(bike.a);return{x:bike.x-n*u-c*l*s,z:bike.z-c*u+n*l*s,s}};
 /** one step of the way there: what foot.js is asked for, or null when he has arrived and got on */
 function approach(h){const w=walkTo,q=w.way[0]||w,dx=q.x-me.x,dz=q.z-me.z,d=Math.hypot(dx,dz)||1e-6,last=!w.way.length;w.t+=h;const turn=w.down?bike.a-w.s*1.15:bike.a;if(d<w.best-.08){w.best=d;w.still=0}else if(d>.2)w.still+=h;
  if(!last&&d<.3){w.way.shift();w.best=9}
  if(last&&d<.09&&me.v<.32&&Math.abs(wrap(me.a-turn))<.16||w.t>4.5+w.far/1.4||w.still>.7){walkTo=null;
   if(w.down&&d<.6){dropBike();bike.lean=w.lean;bike.lift=lift_={t:0,k:0,hold:0,set:0,s:w.s,lean:w.lean};emit('drive:pickup',{x:bike.x,z:bike.z,side:w.s});return none}sit(d<.6&&!w.down?w.s:0);return null}
  // what is left of the way when he lets go now is 2v/k (pace, motion.js): he does not walk past it and come back
  const s=foot.state,k=last?1:0,rx=dx-k*(s.vx*2/PACE.walk+s.ax/PACE.walk**2),rz=dz-k*(s.vz*2/PACE.walk+s.az/PACE.walk**2),r=Math.hypot(rx,rz)||1e-6,m=last?Math.min(1,r*3):1;return{mx:rx/r*m,mz:rz/r*m,brisk:1+.3*clamp(d-.8,0,1),face:last&&d<.8?turn:null}}
 /** wheels on the floor where he is now */
 function settle(){kR=kerb(me.x,me.z);rR=rampH(me.x,me.z);const fx=me.x-Math.sin(me.a)*WB,fz=me.z-Math.cos(me.a)*WB;kF=kerb(fx,fz);rF=rampH(fx,fz);me.y=kR+rR;alt=land(me.x,me.z)+me.y;me.air=me.airT=0;me.vy=0;sus.f=sus.r=sus.vf=sus.vr=0;lift=me.y}
 /** everything that belongs to motion back to rest */
 function calm(){me.v=me.vl=0;me.steer=me.lean=me.leanV=me.bank=0;me.wheelie=me.stoppie=me.hopPitch=me.pitch=me.dive=me.diveV=me.tilt=0;me.wobble=me.bump=me.skid=me.drift=me.slip=0;me.brake=me.throttle=me.warn=me.watts=me.hill=me.upset=me.surge=me.crouch=0;charge=0;skidT=false;upset.t=rub.t=0;seen.on=false;bk.reset();me.wish=me.rock=me.rough=me.ahead=me.calm=rockK=0;cranks.w=0;
  leaving=false;walkTo=null;if(lift_){bike.lean=lift_.lean;lift_=bike.lift=null}/* let go of: it lies there again */me.boost=false;yr=pr=spaceT=hopT=frontV=0;high=false;wind=spin=fakie=jump=null;spaceQ=false;tuck_.y=softT=0;for(const k in me.trick)me.trick[k]=0}

 /** sure: this one throws him, so it is told even right after a bump */
 function crash(speed,what,obj,sure,deep=1){
  if(crashCool>0&&!sure)return;crashCool=.45;
  emit('crash',{speed,x:me.x,z:me.z,what,obj:obj||null,deep/* 1 = head on, 0 = along it */});me.trauma=Math.min(1,me.trauma+.2+speed*.06);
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
  bikeBody=physics.prop({shape:'bike',wb,mass:spec().m,x,y:ground(x,z)+me.air+.52,z,quat:{x:s*sl,y:s*cl,z:c*sl,w:c*cl},vel:[vx,Math.min(2,sp*.12),vz],
   spin:[fx*side*-2.6+(rnd()-.5)*sp*.15,(rnd()-.5)*Math.min(7,sp*.9),fz*side*-2.6+(rnd()-.5)*sp*.15],friction:.55,bounce:.2,keep:true,ghost:true});
  bikeT=0;bike.side=side;bike.c=bikeBody.pos;bike.quat=bikeBody.quat;bike.down=true}
 /** the joints of the rider as he is drawn now, if that can be trusted */
 function posed(){const j=pose?.();if(!j?.pelvis||!j.head)return null;const p=j.pelvis;return Math.hypot(p[0]-me.x,p[2]-me.z)<2&&j.head[1]>p[1]-.2?j:null}
 /** severity 1: a spill, 2: a full wipe-out */
 function throwRider(vx,vz,up,severity=1){
  if(base==='ragdoll'){doll?.push(vx*16,up*12,vz*16);rag.up=0;return}
  const sp=Math.hypot(vx,vz),riding=base==='ride',dx=sp>.1?vx/sp:-Math.sin(me.a),dz=sp>.1?vz/sp:-Math.cos(me.a);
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
  if(doll?lie>(rag.severity>1?.6:.1)||rag.t>(rag.severity>1?3:2.3)&&doll.speed<1.2||rag.t>4&&doll.speed<2.5||rag.t>8:rag.t>1.2){
   // first he gathers himself where he lies, rolling over when he lies on his side: into the first moment of the recording he gets up by (rise: src/hero.js)
   if(doll&&rise&&skipT<=0){const far=rise.gather(doll,foot.free,!gatherT);if(far!==false){gatherT+=h;if(gatherT<.3||far>.25&&gatherT<.9)return}}gatherT=0;const at=doll&&rise?.go(doll);
   if(doll){const q=doll.points,dx=rag.x-q.head[0],dz=rag.z-q.head[2];rag.heading=at?at.a:Math.hypot(dx,dz)>.1?Math.atan2(-dx,-dz):me.a;doll.remove();doll=rag.doll=null}
   if(at&&!foot.free(at.x,at.z)){at.from={x:at.x,z:at.z};at.to=foot.nearest(at.x,at.z)}/* no room to stand there: he works his way to where there is */rag.at=at||null;rag.T=at?at.T:GETUP;   rag.up=rag.T;me.air=0;emit('drive:getup',{x:rag.x,z:rag.z})}}

 /** the riderless bike is a physics body: read where it is */
 function bikeStep(h){
  if(!bikeBody){if(!bike.down)bike.lean*=Math.exp(-9*h);return}if(bikeBody.dead){bikeBody=null;bike.c=bike.quat=null;return}
  const q=bikeBody.quat,c=bikeBody.pos,wb=spec().wb;bikeT+=h;
  rotate(q,0,0,-1,fw_);rotate(q,0,1,0,up_);rotate(q,1,0,0,rt_);
  if(Math.hypot(fw_.x,fw_.z)>.35)bike.a=Math.atan2(-fw_.x,-fw_.z);
  bike.x=c.x+Math.sin(bike.a)*wb/2;bike.z=c.z+Math.cos(bike.a)*wb/2;bike.y=ground(bike.x,bike.z);bike.lean=Math.atan2(rt_.y,up_.y);
  // nobody is holding it: it cannot stay on its wheels
  if(Math.abs(rt_.y)<.75&&bikeT>.35){const s=(rt_.y>.02?1:rt_.y<-.02?-1:bike.side)*h*TIP;bikeBody.body.applyTorqueImpulse({x:-fw_.x*s,y:0,z:-fw_.z*s},true)}}

 // the front wheel up (Q), m/s and m/s²: the pace W keeps there (11 km/h), what balancing costs, and the speed (25 km/h) over which it is only shown for SHOW_Q seconds
 const PACE_Q=3,DRAG_Q=.28,FAST_Q=6.95,SHOW_Q=.7;let turnQ=false,tooFast=0;
 // ---------- riding ----------
 function ride(h,inp){
  const locked=locks.size>0||mounting>0,K=spec();WB=K.wb;
  let thr=locked?0:clamp(inp.throttle||0,0,1),brk=locked?1:clamp(inp.brake||0,0,1),str=locked?0:clamp(inp.steer||0,-1,1);
  if(mounting>0&&!locks.size)brk=0;if(locked&&Math.abs(me.v)<.3)brk=0;
  if(leaving){if(locks.size)leaving=false;else if(me.air<=0&&Math.hypot(me.v,me.vl)<.2&&(leaveT+=h)>.24/* the foot is on the ground */){alight();return}else{thr=0;brk=me.v>.12?1:0;str*=.5}}
  gasQ=thr>0;
  // ---- Space: a tap hops, holding it is the back brake, the wheel locks
  // (a press that began before he was in the saddle does not count)
  if(!inp.space)spaceOld=false;
  {const s=Math.abs(str)>.4?Math.sign(str):0;strT=s&&s===strS?strT+h:0;strS=s}
  // Q and Space: a bunny hop. It begins with the press, and that press is no brake
  if(inp.space&&!spaceOld&&!spaceQ&&!spaceT&&inp.wheelie&&!locked&&!me.air&&!wind&&!fakie&&Math.hypot(me.v,me.vl)>1.5){gather('bunny');spaceOld=true}
  const space=!!inp.space&&!spaceOld;
  if(game){// a tap hops, a long press gathers and hops higher when he lets go; held in a bend the back wheel comes round
   if(space&&!locked){spaceT+=h;if(spaceT>TAP&&Math.abs(str)>.2&&me.v>2.5&&!me.air)skidT=true}else{if(spaceT>0&&!locked&&!skidT){hopQ=true;charge=ss(TAP,.5,spaceT)}spaceT=0;skidT=false}me.crouch=skidT||!spaceT?0:.3+.7*ss(0,.25,spaceT)}
  else if(space&&!locked){if(!spaceT)spaceSlow=Math.hypot(me.v,me.vl)<1;spaceT+=h;me.crouch=spaceT<TAP||spaceSlow||fakie?.4+.6*ss(0,.15,spaceT):Math.max(0,me.crouch-6*h)}else{me.crouch=0;if(spaceT>0&&(spaceT<=TAP||spaceSlow&&me.v<2.5||fakie)&&!locked)hopQ=true;spaceT=0}
  if(hopQ)hopT=.14;hopQ=false;if(hopT>0){hopT-=h;if(!me.air&&!wind&&!locked&&!fakie?.turn){hopT=0;gather('hop')}}
  const hand=!locked&&!fakie&&(!!inp.hand||(game?skidT:spaceT>TAP)),lean_=!locked&&!fakie&&!!inp.wheelie;
  me.boost=!!inp.boost&&!locked&&brk<.5&&!hand;if(me.boost)thr=1;if(grace>0)grace-=h;
  if(me.wheelie<.12)freeShift=false;else if(!inp.boost)freeShift=true;pull_=!!inp.boost&&freeShift;// Shift on the back wheel: too much, it goes over
  // ---- on the back wheel he balances. Q with W = wheelie: W only keeps a slow pace with a few light turns, faster than that he rolls and loses speed; Q without W = manual: level cranks, the speed falls slowly. Over FAST_Q the front wheel comes up only for a moment
  const back_=me.wheelie>.12&&me.air<=0;if(back_){me.boost=false;const v=Math.hypot(me.v,me.vl);if(v<PACE_Q-.35)turnQ=true;else if(v>PACE_Q+.15||!thr)turnQ=false;thr=thr&&turnQ?.35:0;if(v>PACE_Q){const k=1-DRAG_Q*h/v;me.v*=k;me.vl*=k}}else turnQ=false;
  if(!lean_)tooFast=0;else if(back_&&Math.hypot(me.v,me.vl)>FAST_Q)tooFast+=h;else if(!back_&&Math.hypot(me.v,me.vl)<FAST_Q*.9)tooFast=0;
  // ---- he has met a kerb wrong and is about to fall: letting go of the gas, the brake or the bars away from it save him
  if(upset.t>0){upset.t-=h;me.wobble=Math.max(me.wobble,.7);if(!thr&&(upset.gas||upset.sev<1.35)||brk>.3||hand||upset.away&&str*upset.away>.3)upset.ok+=h;if(Math.hypot(me.v,me.vl)<SLOW)upset.ok=1;/* too slow by now to be thrown */
   if(locks.size)upset.t=0;else if(upset.ok>HOLD_ON){upset.t=0;me.v*=.88;me.vl*=.88;me.wobble=.5;emit('drive:saved',{x:me.x,z:me.z,speed:me.v,what:upset.what})}
   else if(upset.t<=0){trip(Math.max(3,me.v),upset.what);return}}
  lookOut(h,K,{str,thr,brk,hand});me.upset=upset.t>0||seen.on?1:Math.max(0,me.upset-4*h);if(seen.on)me.wobble=Math.max(me.wobble,.3);if(rub.t>0){rub.t-=h;if(str*rub.away<0)str=0}
  // a wobble (he has hit something) shakes the bars; it dies away by itself
  me.wobble=me.wobble<.02?0:me.wobble*Math.exp(-3*h);
  const fx=-Math.sin(me.a),fz=-Math.cos(me.a),mx=me.x+fx*WB*.5,mz=me.z+fz*WB*.5,code=at(mx,mz);
  let surf=code===1?'road':code===2?'paving':code===3?'ditch':'grass';if((code===1||code===2)&&leaves(mx,mz))surf='leaves';
  me.surface=surf;me.onPavement=code===2;
  const[mu0,crr,rough]=GROUND[surf],wet=+weather(surf),mu=mu0*(wet>=0&&wet<=1?Math.max(.12,wet):1),air=me.air>0;
  me.grade=gy?clamp((gy(me.x+fx,me.z+fz)-gy(me.x-fx*.4,me.z-fz*.4))/1.4,-.9,.9)/* the look ahead may reach over the edge of a bridge */:fx*slope[0]+fz*slope[1];
  const a0=me.a;let acc=0;lift=me.y+me.air;const rolled=rode;rode=false;if(!rolled&&rig)rig.on=false;
  if(brk>0&&me.v<=.12&&!locked&&!thr)back+=h;else back=0;
  if(fakie&&!air){acc=0;rollBack(h,str,brk);if(base!=='ride')return;if(rig&&bk.S)onRig(h,0)}
  else if(me.v<-.01&&!air){// ---- rolling backwards: by foot, or bounced off something
   if(thr>0)me.v+=6*h;else if(back>.2||brk>0&&!locked)me.v+=clamp(-1.4*brk-me.v,-4*h,4*h);else me.v=Math.min(0,me.v+6*h);
   if(thr>0&&me.v>0)me.v=Math.min(me.v,.1);yr=me.v*Math.tan(str*.6)/WB;me.a+=yr*h;me.vl*=Math.exp(-12*h);bk.reset()}
  else if(back>.2&&!air){me.v=Math.max(-1.4*brk,me.v-4*h);me.vl=0;yr=0;bk.reset()}
  else if(air&&spin){// ---- a turn in the air: the spin he took along stays, he is quick when small and slow when stretched
   const S=Math.hypot(me.v,me.vl),b=S>.2?-Math.atan2(me.vl,me.v):0,th=me.a-b;if(spin.far&&!spin.open&&str*spin.dir<=0&&spin.phi+spin.L/tricksOf(me.kind,game).I[0]/1.2*landIn(me.air,tuck_.y,tuck_.most,me.vy)<Math.PI+.45){spin.open=true;spin.goal=Math.PI}/* he has thought better of it, while there is still time: else he turns on, that is safer */
   yr=spin.dir*whirl(spin,h,tricksOf(me.kind,game),landIn(me.air,tuck_.y,tuck_.most,me.vy));me.a+=yr*h;const n=wrap(me.a-th);me.v=S*Math.cos(n);me.vl=-S*Math.sin(n);me.slip=S>1?n:0;
   bk.lean+=(spin.dir*.14-bk.lean)*ease(6,h);bk.S=S;bk.b=n;bk.kap=bk.leanV=bk.wish=bk.wishV=bk.lift=bk.liftV=0}
  else if(air){// ---- in the air nothing holds him: the way of flight stays, he can only turn the bicycle a little under him
   const S=Math.hypot(me.v,me.vl),b=S>.2?-Math.atan2(me.vl,me.v):0,th=me.a-b,b_=Math.abs(b)>Math.PI/2?wrap(b-Math.PI):b;yr+=((game?str*2.4-clamp(b_*(str?1.5:4),-2,2):str*.5-clamp(b_*5,-3,3))-yr)*ease(game?12:7,h);me.a+=yr*h;const n=wrap(me.a-th-(game?str*.8*h:0));me.v=S*Math.cos(n);me.vl=-S*Math.sin(n);me.slip=S>1?n:0;
   if(game){bk.lean+=(str*.3-bk.lean)*ease(5,h);bk.wish+=(str*.6-bk.wish)*ease(8,h)}bk.S=S;bk.b=n;bk.kap*=Math.exp(-6*h);bk.leanV=0;if(!game){bk.lean*=Math.exp(-2.2*h);bk.wish+=(0-bk.wish)*ease(4,h)}bk.wishV=0;bk.lift=bk.liftV=0}
  else{// ---- on the wheels: what others did to his speed (walls, kerbs, people) counts, the rest is bike.js
   let S=Math.hypot(me.v,me.vl);bk.S=S;bk.b=S>.2?wrap(-Math.atan2(me.vl,me.v)):0;const th=me.a-bk.b,c=want_;
   c.thr=thr;c.sprint=me.boost;c.brk=brk;c.steer=str;c.skid=hand;c.front=lean_&&brk>.5&&S>2;c.mu=mu;c.crr=crr*K.bump**.5;c.grade=me.grade;c.wheels=rolled?rig.contacts||0:3;c.pedal=!(Math.abs(bk.lean)>.42&&S>2);c.off=OFF[surf];
   if(Math.abs(bk.b)>1.2&&!game){bk.b*=Math.exp(-7*h);bk.S*=Math.exp(-2*h)}// came down facing the wrong way
   bk.step(h,K,c);S=bk.S;acc=bk.acc;if(S<.12&&!thr&&Math.abs(me.grade)<.02){S=bk.S=0}
   const way=th+bk.yr*h;if(wind){const b=(wind.b??bk.b)+gathering(h,str,S,mu,bk.yr)*h;if(wind)wind.b=b;else if(jump)jump.b=b;if(S<.25){me.a+=wind?wind.b:jump?jump.b:0;if(wind)wind.b=0;bk.b=0}else if(wind?.dir||jump?.spin)bk.b=wind?wind.b:jump.b}me.a=S<.25&&(wind||jump)?me.a:way+bk.b;me.v=S*Math.cos(bk.b);me.vl=-S*Math.sin(bk.b);me.slip=S>1?bk.b:0;yr=bk.yr+(bk.slew||0);
   if(bk.fell&&grace<=0&&!locks.size){const over=bk.fell==='bars';crash(S,over?'bars':'slip',null,true);const x=-Math.sin(way),z=-Math.cos(way);throwRider(x*S*.85,z*S*.85,over?2.2:.5,S>9?2:1);return}
   if(rig)onRig(h,acc)}
  const v=Math.abs(me.v),S=Math.hypot(me.v,me.vl);
  me.watts=air?0:bk.P;me.reserve=bk.res;me.surge=air?0:ss(120,380,bk.hit);breathe(h);me.warn=air?0:bk.warn;me.hill=me.grade<-.01?Math.max(0,S-9):0;
  me.drift=0;me.brake=brk>0&&me.v>.1?brk:hand&&S>1?1:0;me.throttle=thr;
  me.skid=air?0:clamp((hand&&S>.8&&(!game||bk.slide)?.5:0)+Math.abs(me.slip)*.8*Math.min(1,S/4)+me.warn*.4,0,1);
  // ---- end of the map
  if(bounds)edge(h,thr);
  // a tile of the city that is not loaded yet: he slows down in front of it and never gets in (hold: 0…1 of the way he looks ahead)
  if(hold&&S>1){const s=Math.sin(me.a),c=Math.cos(me.a),k=hold(me.x,me.z,-s*me.v-c*me.vl,-c*me.v+s*me.vl);if(k<1){const c=k*(S*1.6+8)/1.6;if(S>c){const q=c/S;me.v*=q;me.vl*=q}}}
  // ---- move: in pieces no longer than a hand, so that nothing is thin enough to be jumped over
  const px=me.x,pz=me.z,n=Math.max(1,Math.ceil(S*h/.13));
  for(let i=0;i<n&&base==='ride';i++){const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a);move(h/n,nfx*me.v+lx*me.vl,nfz*me.v+lz*me.vl,i?me.a:a0)}
  if(base!=='ride')return;
  const moved=Math.hypot(me.x-px,me.z-pz)*Math.sign(me.v||0);cranks.back=!!fakie;me.crank=turnCranks(cranks,moved/h,h,thr>0&&!hand&&!air&&!wind,me.grade,bk.lean,1-.24*me.tired);// gait.js: gears, level pedals when he coasts, the inner one up in a bend
  // out of the saddle the bicycle goes away from the foot that pushes. Only the picture
  rockK+=((thr&&v>1&&!air&&!cranks.still?(me.boost||me.grade>.055?.05:.01):0)-rockK)*ease(4,h);me.rock=-rockK*Math.sin(me.crank);me.wish=str;me.rough=air?0:rough*K.bump*Math.min(1,v/5);
  // how long nothing has asked for his hands or eyes: riding straight or standing, no brake, no car or walker close by
  me.calm=str||brk||hand||air||wind||fakie||me.wheelie||locked||me.boost||me.wobble||me.near||edgy(h)||leaving||thr&&v<.5||Math.abs(me.lean)>.12||me.grade>.04?0:me.calm+h;
  stuck=thr>.4&&!locked&&!air&&Math.abs(moved)<.3*h?stuck+h:0;
  if(stuck>(game?.22:.4)){// walk the front wheel round; if even that fails, step the whole bike out
   const dirs=str?[Math.sign(str),-Math.sign(str)]:[1,-1];let done=false;for(const d of dirs){const na=me.a+d*2.4*h,m=WB*.5,cx=me.x-Math.sin(me.a)*m,cz=me.z-Math.cos(me.a)*m,x=cx+Math.sin(na)*m,z=cz+Math.cos(na)*m;if(!overlap(x,z,na)){me.x=x;me.z=z;me.a=na;done=true;break}if(!overlap(me.x,me.z,na)){me.a=na;done=true;break}}
   if(!done||stuck>2.2){const p=freePose(me.x+Math.sin(me.a)*.7,me.z+Math.cos(me.a)*.7,me.a+dirs[0]*.6);me.x=p.x;me.z=p.z;me.a=p.a;me.v=me.vl=0;stuck=0}}
  if(!vertical(h,inp,S))return;
  picture(h,acc,S,str,brk,lean_,locked,K,rough)}
 // ---------- wheels on the ground, with the rig: springs, pitch, kerbs. Where he goes and how he leans is known already
 function onRig(h,acc){
  const W=WHEEL[me.kind]||WHEEL.bike,R=W.R+W.k,half=W.t*.95,fx=-Math.sin(me.a),fz=-Math.cos(me.a),r=sup[0],f=sup[1];
  wheels.support(r,me.x,me.z,fx,fz,R,half,me.v);const w1=WB*(rig.on?Math.cos(rig.pitch):1);wheels.support(f,me.x+fx*w1,me.z+fz*w1,fx,fz,R,half,me.v);
  // a wheel that is up feels no kerb
  if(me.wheelie>.15){f.y=f.E=r.y+r.F*WB;f.kerb=false;f.F=r.F}else if(r.ramp>.05&&r.y+r.F*WB-f.y>.03){f.y=r.y+r.F*WB;f.F=r.F;f.kerb=false}/* over the lip of a kicker the nose does not drop before the back wheel is there */else if(me.stoppie>.15){r.y=r.E=f.y-f.F*WB;r.kerb=false;r.F=f.F}
  if(rig.owner!==me||rig.kindName!==me.kind){rig.owner=me;rig.kind(me.kind,WB);cold=true;rig.on=false}// one engine may serve several riders (tests)
  if(cold){cold=false;rig.calm()}if(!rig.on){from.a=me.a;from.v=me.v;from.vl=me.vl;from.lean=bk.lean;from.yr=yr;rig.start(from,sup,drop);drop=0}rode=true;
  if(Math.hypot(me.v,me.vl)<.12&&!me.throttle&&me.v>=0&&bk.S===0){me.v=me.vl=0;yr=0;rig.on=rode=false;return}
  ask.acc=acc;ask.yr=yr;ask.lean=bk.lean;ask.leanV=bk.leanV;ask.glue=game;ask.climb=Math.max(0,me.v*(sup[0].F+sup[1].F)/2);wallT-=h;rig.step(h,me,sup,ask)}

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
 // ---------- tricks: what comes before the air, and rolling backwards ----------
 /** FRESH: A or D pressed not longer ago than this belongs to the hop; held longer he is simply riding round a bend. CARVE: held at least so long and with Q he wants the whole turn, s */
 const FRESH=.45,CARVE=.28;
 function gather(kind){const S=Math.hypot(me.v,me.vl);wind={kind,t:0,p:0,T:kind==='bunny'?PUSH[2]:S<.6?.3:PUSH[0],dir:0,far:false,plan:null,w:0,phi:0,still:S<.6}}
 /** a step of gathering; returns how much faster than his bend the bicycle turns under him, rad/s */
 function gathering(h,str,S,mu,yaw){
  const w=wind,Q=tricksOf(me.kind,game),K=spec(),bunny=w.kind==='bunny';w.t+=h;if(locks.size){wind=null;return 0}
  if(!w.dir&&!w.no&&strS&&(bunny||strT<FRESH||w.still)&&w.p<w.T*.5){w.dir=strS;w.far=bunny&&strT>CARVE&&S>2.5;if(!bunny&&!w.still)w.T=PUSH[1]}
  else if(w.dir&&strS!==w.dir){w.dir=0;w.plan=null;w.w=0}// let go of before he is off the ground: nothing has happened
  if(bunny&&!w.up&&!(w.up=me.wheelie>Q.high*.82||w.t>.42))return 0;
  w.p+=h;const P=K.play,most=Q.tuck[bunny?1:0],hop=P?P.hop[0]+(P.hop[1]-P.hop[0])*charge:K.hop,up=bunny?Q.up:P?Math.sqrt(Math.max(1,hop*hop-2*G*most)):hop;
  if(w.dir&&!w.plan){w.plan=plan(K,Q,{push:w.T-w.p+h,up,tuck:most,yr:yaw*w.dir,mu,far:w.far});w.y0=Math.max(0,yaw*w.dir);if(!w.plan.goal){w.dir=0;w.no=true}/* no room for it: a plain hop */}
  let extra=0;if(w.dir){const k=Math.min(1,w.p/w.T);w.w=w.y0+(w.plan.L/Q.I[0]-w.y0)*k;extra=w.dir*w.w-yaw;w.phi+=Math.max(0,extra*w.dir)*h}
  if(w.p>=w.T-1e-6){jump={kind:w.kind,up,tuck:most,spin:w.dir?{L:Math.min(w.plan.most,Math.max(w.plan.L*.85,(w.plan.goal-FINISH*.5-w.phi)/w.plan.T*w.plan.mid)),I:Q.I[0],phi:w.phi,goal:w.plan.goal,dir:w.dir,far:w.plan.goal>4,open:false}:null};charge=0;wind=null}
  return extra}
 /** backwards: nobody pushes, the pedals go round backwards with the wheel. A or D: he throws the front round on the back tyre and rides on forwards. S: brakes. Space: a hop, with A or D a half turn out of it */
 function rollBack(h,str,brk){
  const f=fakie,S0=Math.hypot(me.v,me.vl),b=S0>.05?-Math.atan2(me.vl,me.v):Math.PI,th=me.a-b;f.t+=h;let S=S0;
  if(!strS)f.key=true;else if(f.key)f.side=strS;// the key that turned him here has to be let go of first
  if(f.turn){const u=f.turn;u.t+=h;const[phi,k]=swing(u.t/SWING);me.a=u.a0+u.dir*phi;S=u.S*k;yr=0;bk.lean+=(u.dir*.2*Math.sin(Math.PI*Math.min(1,u.t/SWING))-bk.lean)*ease(12,h);
   const n=wrap(me.a-u.th+f.err*(1-Math.min(1,u.t/SWING)));me.v=S*Math.cos(n);me.vl=-S*Math.sin(n);me.slip=n;if(u.t>=SWING){fakie=null;me.slip=0;me.v=S;me.vl=0;bk.reset();bk.S=S;emit('drive:trick',{what:'half turn',ok:true,x:me.x,z:me.z})}return}
  S=Math.max(0,S+(G*Math.sin(Math.atan(me.grade))-.14-.012*S*S-(S>4.5?1.3:0)-brk*3.6)*h);f.err*=Math.exp(-8*h);let w=0;
  if(wind){w=gathering(h,str,S,1,0);f.err+=w*h}else if(f.key&&strT>.07&&f.t>.12&&S>.7&&!spaceT){f.turn={t:0,dir:strS,a0:0,th:0,S};f.turn.a0=me.a;f.turn.th=me.a+strS*Math.PI}
  me.a+=wrap(th+Math.PI+f.err-me.a);me.v=S*Math.cos(Math.PI+f.err);me.vl=-S*Math.sin(Math.PI+f.err);me.slip=wrap(Math.PI+f.err);yr=w;bk.lean+=(0-bk.lean)*ease(8,h);bk.leanV=0;bk.S=S;
  {const y0=kerb(me.x,me.z),y1=kerb(me.x+Math.sin(me.a)*S*h*1.5,me.z+Math.cos(me.a)*S*h*1.5);if(y1-y0>REAL&&S>2.2&&!game){me.v=-S;return trip(S,'kerb')}}
  if(S<.12){fakie=null;wind=null;me.v=me.vl=me.slip=0;bk.reset()}}
 /** what the body shows of all that */
 function body(h,air,lean_,str){
  const t=me.trick,go=(k,to,up,down=up)=>{t[k]+=(to-t[k])*ease(to>t[k]?up:down,h)},bunny=wind?.kind==='bunny',d=spin?spin.dir:wind?.dir||0,left=spin?Math.max(0,spin.goal-spin.phi):0;
  go('stand',wind||air&&fly.hop||t.soft>.15||me.wheelie>.1&&!gasQ||fakie?1:0,14,4);if(wind)me.crouch=wind.p>0?Math.max(0,1-wind.p/wind.T):bunny?ss(0,.12,wind.t)*(1-.5*ss(.12,.4,wind.t)):1;else if(air)me.crouch=0;
  go('pull',bunny?wind.p>0?.15:1:me.wheelie>.12&&!gasQ?1:air&&fly.kind==='bunny'&&fly.hop?ss(.05,.45,me.hopPitch):0,16,9);go('tuck',air?tuck_.y:0,13,15);{const to=wind&&wind.p>0?1:air&&fly.hop&&fly.t<.05?1:0;t.rise=clamp(to,t.rise-5.5*h,t.rise+8*h)}
  go('scoop',air&&fly.hop?(fly.left>REACH?1:.25)*(fly.kind==='bunny'?1:.55):bunny&&wind.p>0?.7:0,16,9);
  // the shoulders coil against the turn, then go first and the hips follow; before the ground he has caught up with himself. The eyes are where he will come down
  go('twist',d*(wind?(wind.p>0?.8:bunny?-.35:-.2):Math.min(.8,left/1.4)),wind&&!wind.p?9:17,8);go('look',d?d*(wind?.8:Math.min(1,left/.7)):fakie?(fakie.turn?fakie.turn.dir:fakie.side??=(me.slip>0?1:-1))*.9:0,15,7);
  go('over',fakie&&!fakie.turn?1:0,8,9);go('soft',softT,24,9);softT=softT<.03?0:softT*Math.exp(-7*h);t.dab=Math.max(0,t.dab-h*1.6)}
 function takeOff(){me.air=.001;fly.t=0;fly.x=me.x;fly.z=me.z;fly.top=alt;fly.what='';fly.hop=false;fly.w0=0;tuck_.y=tuck_.most=0;
  if(rode){me.hopPitch=Math.asin(clamp((rig.axle[1]-rig.axle[0])/WB,-.95,.95))+me.wheelie-me.stoppie;me.stoppie=0}else me.hopPitch+=Math.atan(me.grade)+Math.atan(me.tilt)+me.wheelie;fly.p0=me.hopPitch;pr=0;high=false;me.wheelie=0;/* on the back wheel over a kerb: the wheelie goes on if he comes down that way, see touch */me.tilt=0}
 function vertical(h,inp,S){
  const g0=land(me.x,me.z),k1=kerb(me.x,me.z),r1=rampH(me.x,me.z),G1=g0+k1+r1,dk=k1-kR,dr=r1-rR,edge_=Math.abs(dr)>.07+S*h*.7;
  let step=(Math.abs(dk)>.04?dk:0)+(edge_?dr:0);kR=k1;rR=r1;if(rode&&me.air<=0)me.vy=clamp(rig.vy,-9,7.9);
  if(me.air<=0){
   if(jump){const j=jump;jump=fakie=null;me.vy=Math.max(0,me.vy)+j.up;alt=Math.max(alt,G1)+.002;emit('drive:hop',{x:me.x,z:me.z,speed:S,what:j.kind});const w=me.wheelie;takeOff();pr=j.kind==='bunny'?Math.max(0,frontV)*.5:0;fly.hop=true;fly.kind=j.kind;me.vy-=G*h*.5;spin=j.spin;
    // the front wheel is up: the middle of the bicycle is already that much nearer to him
    tuck_.most=j.tuck;const s=Math.sin(w),c=Math.cos(w),R=WHEEL[me.kind].R;tuck_.y=j.kind==='bunny'?Math.max(0,WB/2*s-(.75-R)*(1-c)):0;alt+=tuck_.y;rel.y-=tuck_.y;
    // on the ground it turned about the back tyre, in the air about its middle: what lies between them goes away as it comes level
    fly.w0=j.kind==='bunny'?w:0;fly.off=j.kind==='bunny'?WB/2*(1-c)+(.75-R)*s:0}
   else if(rode){// the springs of the rig carry him; off the ground with both wheels he flies
    if(rig.contacts===0&&rig.gap[0]>.03&&rig.gap[1]>.02){alt=Math.max(G1,sup[0].y-WHEEL[me.kind].R-WHEEL[me.kind].k+rig.gap[0]);takeOff()}else alt=G1}
   else if(step>0){// up a kerb: at speed it throws him into the air a little and he loses next to nothing
    alt=G1;sus.r-=step;if(S>4.5){me.vy=Math.max(0,me.vy)+Math.min(1.5,S*.1);takeOff()}}
   else if(step<0){if(S>2){me.vy=Math.max(0,me.vy)+Math.min(.9,S*.05);alt=G1-step;takeOff()}else{alt=G1;sus.r-=step;me.vy=0}}
   else{const vs=(G1-alt)/h,free=alt+me.vy*h-.5*G*h*h;
    if(G1>=free-1e-5){alt=G1;me.vy=clamp(vs,-9,7.4)}else{alt=free;me.vy-=G*h;if(alt-G1>.035)takeOff()}}}
  else{
   {const T_=landIn(Math.max(0,alt-G1),tuck_.y,tuck_.most,me.vy),to=tuck_.most*(T_<REACH?LEFT:1),was=tuck_.y;tuck_.y+=(to-was)*ease(to>was?10:12,h);alt+=tuck_.y-was;fly.left=T_}
   me.vy-=G*h;alt+=me.vy*h;fly.t+=h;me.airT=fly.t;fly.top=Math.max(fly.top,alt);
   // in the air he finds the wheels by himself; with the back wheel held he keeps the nose up and comes down on it. No somersaults on a city bicycle.
   // The catch (nearest wheels-down attitude, never unwinding a whole turn) follows pelican-bike-ride, MIT, see THIRD_PARTY.md
   const level_=clamp(Math.atan2(me.vy-me.grade*me.v,Math.max(S,3))*.55,-.45,.5),d=wrap((inp.wheelie&&(fly.kind==='bunny'&&fly.hop?fly.left<.2&&!spin:high)&&!locks.size?clamp(fly.p0,.3,.6):spin||fly.hop?Math.atan(me.grade)+(spin?0:clamp(level_,-.05,fly.kind==='bunny'?.3:.07))/* a plain hop: both wheels level */+(game&&inp.brake?.6*ss(G1+.08,G1+.35,alt):0):level_+(game&&inp.brake?.6*ss(G1+.08,G1+.35,alt):0)/* S in the air: the nose up */)-me.hopPitch);{const b=fly.hop&&fly.kind==='bunny';/* the hands push the bars away and down, the feet draw the back up: not in a flash */pr+=(b?clamp(d*8,-4.6,4.6)-pr:clamp(d*10,-8,8)-pr)*ease(b?11:15,h)}
   me.hopPitch+=pr*h;
   const u=under(),floor=G1;
   if(u.top){fly.what=u.what;if(alt-g0<u.top-.1&&me.vy<0){// off the roof, off the bonnet, off a fence
     const down=-me.vy;alt=g0+u.top-.1;me.vy=u.what==='car'?Math.max(3.1,down*.5):Math.max(1.8,down*.3);me.bump=1;me.trauma=Math.min(1,me.trauma+.25+down*.03);me.diveV-=.8;
     if(u.what==='car'){crash(Math.max(2.6,down),'car',u.obj);emit('drive:bounce',{x:me.x,z:me.z,speed:down,car:u.obj})}else emit('drive:scrape',{x:me.x,z:me.z,speed:S,what:u.what})}}
   if(alt<=floor&&me.air>0){alt=floor;if(!touch(S,-(me.vy-(game?clamp(me.grade,-.3,.3):me.grade)*me.v),inp))return false}}
  me.air=me.air>0?Math.max(.0005,alt-G1):0;me.floor_=k1+r1;return true}
 /** the wheels meet the ground. false: he did not stay on */
 function touch(S,hard,inp){
  const t=fly.t,up=rR>0?(rampH(me.x-Math.sin(me.a)*.3,me.z-Math.cos(me.a)*.3)-rR)/.3:0,slope_=me.grade+(up>0?up:0),err=wrap(me.hopPitch-Math.atan(slope_)),b=wrap(me.slip),dist=Math.hypot(me.x-fly.x,me.z-fly.z);me.air=0;me.airT=0;me.vy=0;hard=Math.max(0,hard);drop=Math.min(hard,game?4.5:9);
  const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a),wx=nfx*me.v+lx*me.vl,wz=nfz*me.v+lz*me.vl;
  // on his head, across his own way, or from more than two metres
  // how far he is from straight, forwards or backwards. Slowly it matters less
  const lim=tricksOf(me.kind,game).land,rev=Math.abs(b)>Math.PI/2,off=rev?Math.PI-Math.abs(b):Math.abs(b),slow_=1+1.2*clamp((4-S)/3,0,1),bad=S>1&&(spin||!game)&&off>lim[1]*slow_/57.3,near_=S>1&&off>lim[0]*slow_/57.3,sp=spin;
  if(sp)emit('drive:trick',{what:sp.goal>4?'360':'180',turned:sp.phi*57.3,off:off*57.3,ok:!bad,dabbed:near_,height:fly.top-alt,dist,air:t,x:me.x,z:me.z});else if(fly.hop)emit('drive:trick',{what:fly.kind,ok:true,height:fly.top-alt,dist,air:t,x:me.x,z:me.z});spin=null;tuck_.y=0;
  if(!locks.size&&(bad||(game?hard>spec().play.land:Math.abs(err)>1.2&&t>.4||hard>6.6))){emit('drive:land',{x:me.x,z:me.z,speed:hard,air:t,dist});crash(Math.max(hard,S*.5),'land',null,true);throwRider(wx*.9,wz*.9,1.4+hard*.12,S>9||hard>7?2:1);return false}
  softT=Math.max(softT,Math.min(1.25,.35+hard/3.6));
  if(near_){me.wobble=Math.max(me.wobble,.75);me.v*=.75;me.vl*=.75;me.trick.dab=1}
  if(rev&&S>.8){fakie={t:0,err:wrap(b-Math.PI),key:false,turn:null};emit('drive:fakie',{x:me.x,z:me.z,speed:S})}
  if(inp.wheelie&&err>.12&&!rev)me.wheelie=Math.min(err,.6),me.hopPitch=0,frontV=0;else me.hopPitch=err;
  if(Math.abs(err)>.65&&!game){me.v*=.85;me.wobble=Math.max(me.wobble,.6)}
  me.bump=Math.max(me.bump,Math.min(1,hard/5));me.trauma=Math.min(1,me.trauma+Math.max(0,hard-2)*.075);sus.vf-=hard*.36;sus.vr-=hard*.42;me.diveV-=hard*.09;
  emit('drive:land',{x:me.x,z:me.z,speed:hard,air:t,dist});
  return true}

 /** a kerb or a step close before him or beside him: his hands stay where they are. Looked for seven times a second */
 let edgyT=0,edgy_=false;function edgy(h){if((edgyT-=h)>0)return edgy_;edgyT=.14;edgy_=false;const v=Math.abs(me.v);if(v<.3)return false;const fx=-Math.sin(me.a),fz=-Math.cos(me.a);
  for(const o of[0,.45,-.45]){let y=null;for(let i=0;i<(o?3:6);i++){const d=o?WB*.5+i*(1+v*.35):i*(v*1.5+2)/5,q=kerb(me.x+fx*d-fz*o,me.z+fz*d+fx*o);if(y===null&&o)y=kerb(me.x+fx*d,me.z+fz*d);if(y!==null&&Math.abs(q-y)>.05)return edgy_=true;y=o?y:q}}return false}

 // ---------- his breath: there is no gauge, he shows what is left ----------
 function breathe(h){const to=1-ss(.06,.5,bk.res);me.tired+=(to-me.tired)*ease(to>me.tired?1.2:.35,h);// it takes him longer to recover than to tire
  breathT+=h*TAU*(.27+.55*me.tired);if(breathT>=TAU){breathT-=TAU;if(me.tired>.15)emit('rider:breath',{level:me.tired,x:me.x,z:me.z})}me.breath=breathT;
  if(!spent&&bk.res<.08){spent=true;emit('rider:spent',{x:me.x,z:me.z})}else if(spent&&bk.res>.6){spent=false;emit('rider:rested',{x:me.x,z:me.z})}}

 // ---------- kerbs ----------
 // tuned for the player: SAVE: seconds between the warning and the fall (real: about a third; a hand on a keyboard needs a quarter of a second to answer), HOLD_ON: how long he has to do the right thing,
 // SHALLOW: from this angle off square the kerb pushes him along instead of letting him up, rad; WET: how much sooner on a wet road (18 km/h instead of 22 at a grip of .76)
 // SLOW: below that speed, m/s, nothing at a kerb throws him any more
 // The HEIGHT of an edge decides: up to FLUSH m he rides over it at any angle (pavers, gratings, dropped kerbs), up to REAL m it shakes him and at a shallow angle pushes him along, only a higher one can throw him
 const SAVE=.7,HOLD_ON=.05,SHALLOW=1,WET=.75,FLUSH=.03,REAL=.07,SLOW=4;
 /** the edge itself between two places of the front wheel: the greatest change of height within 3 cm of way, with its sign. A slope that he has run up in one step is none */
 function edgeOf(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.min(40,Math.ceil(L/.03)+1);if(L>1.2)return 0;let y=kerb(x0,z0),run=0,best=0;for(let i=1;i<=n;i++){const q=kerb(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n),d=q-y;y=q;run=d*run>0&&Math.abs(d)>.006?run+d:d;if(Math.abs(run)>Math.abs(best))best=run}return best}
 const warn=(v,what,away,gas,height,sev)=>{if(upset.t>0||grace>0||locks.size)return;let left=SAVE;
  if(seen.on){seen.on=false;if(seen.ok>HOLD_ON){me.v*=.88;me.vl*=.88;me.wobble=Math.max(me.wobble,.5);me.bump=1;emit('drive:saved',{x:me.x,z:me.z,speed:me.v,what});return}/* he was ready for it */left=Math.max(BRACED,SAVE-seen.t)}
  Object.assign(upset,{t:left,ok:0,sev,gas,away,v,what});me.bump=1;me.trauma=Math.min(1,me.trauma+.3);if(left>SAVE*.6)emit('drive:warn',{x:me.x,z:me.z,speed:v,what,time:left,height})};
 /** AHEAD: so long before the wheel meets it he sees that it will throw him, s (.7 is asked for, the rest is for looking only 15 times a second and for a speed that still grows). BRACED: a warned man falls this long after the blow */
 const AHEAD=.88,BRACED=.12,seen={t:0,ok:0,on:false,away:0,gas:false,sev:0,twice:0};let lookT=0;
 /** more than 1: that edge throws him. H: its height, s: off square, rad */
 const risk=(H,s,v,wet,K)=>H<=REAL?0:s+(1-wet)*.35>SHALLOW&&v>2.6?v/K.rub*H/CURB/(1-(1-wet)*WET):v*Math.min(1.7,H/CURB)*K.bump**.5/K.kerb*(1+.3*ss(.4,1,s));
 /** looks along the way he is taking, bend and all */
 function lookOut(h,K,inp){
  if(seen.on){seen.t+=h;const away=seen.away&&inp.str*seen.away>.3;if(!inp.thr&&(seen.gas||seen.sev<1.35)||inp.brk>.3||inp.hand||away||wind||me.air)seen.ok+=h;if(seen.t>1.7)seen.on=false}
  if((lookT-=h)>0)return;lookT=1/15;const v=me.v;if(game||me.air>0||v<SLOW||grace>0||locks.size||upset.t>0||me.wheelie>.2){seen.twice=0;return}
  const step=.12,n=Math.min(130,Math.ceil(v*AHEAD/step)),grow=1+Math.max(0,bk.acc)*AHEAD*.5/v;let a=me.a,x=me.x-Math.sin(a)*WB,z=me.z-Math.cos(a)*WB,y=kerb(x,z);
  for(let i=0;i<n*grow;i++){a+=bk.kap*step;const fx=-Math.sin(a),fz=-Math.cos(a),x1=x+fx*step,z1=z+fz*step,q=kerb(x1,z1);
   if(q-y>REAL*.8){const H=edgeOf(x-fx*.1,z-fz*.1,x1+fx*.1,z1+fz*.1),s=H>0?slant(x1,z1,fx,fz,H):0,wet=clamp(+weather(me.surface)||1,.4,1),r=risk(H,Math.abs(s),v*grow,wet,K);
    if(r>1){if(++seen.twice>1&&!seen.on){Object.assign(seen,{on:true,t:0,ok:0,sev:r,gas:me.throttle>0,away:Math.abs(s)>.35?Math.sign(s):0});me.trauma=Math.min(1,me.trauma+.12);emit('drive:warn',{x:me.x,z:me.z,speed:v,what:'kerb',time:(i+1)*step/v,height:H,ahead:true})}return}}
   x=x1;z=z1;y=q}
  seen.twice=0;if(seen.on&&seen.t>.25){seen.on=false;/* out of the way */}}
 /** how far from square he meets the edge under the front wheel, -1.5 … 1.5 rad, + = it lies on his right: the edge is looked for on both sides of him */
 function slant(x,z,fx,fz,dh){const y0=kerb(x-fx*.5,z-fz*.5),find=o=>{const a=x-fz*o,b=z+fx*o;for(let d=-.5;d<=.75;d+=.05)if(Math.abs(kerb(a+fx*d,b+fz*d)-y0)>Math.abs(dh)*.55)return d;return 1.2};
  const l=find(-.22),r=find(.22);return Math.atan2(l-r,.44)}
 /** the front wheel meets a step of dh m. Straight and not too fast he only lifts the bars and feels it; too fast he may fall; along the kerb the wheel cannot climb and it pushes him along, too fast he may fall there too */
 function step_(dh,v,fx,fz,x,z,K){
  const up=dh>0,H=Math.abs(dh),hs=Math.min(1.7,H/CURB),wet=clamp(+weather(me.surface)||1,.4,1);
  if(game){// over it, at any angle: a bump and a little speed
   const q=Math.min(1,H/CURB),k=1-(up?.035:.01)*q;me.v*=k;me.vl*=k;me.bump=Math.max(me.bump,(up?.55:.4)*q*Math.min(1,.4+v/12));if(H>FLUSH)emit('drive:kerb',{x:me.x,z:me.z,speed:v,up,height:dh,angle:0});return true}
  if(H<=FLUSH){me.bump=Math.max(me.bump,H*3*Math.min(1,v/6));return true}
  const q=up?slant(x,z,fx,fz,dh):0,s=Math.abs(q);emit('drive:kerb',{x:me.x,z:me.z,speed:v,up,height:dh,angle:s});
  if(!up){me.bump=Math.max(me.bump,Math.min(.6,v/18)*hs);sus.vf+=0;return true}
  const d=v*hs*K.bump**.5/K.kerb*(1+.3*ss(.4,1,s)),gas=me.throttle>0;
  if(s+(1-wet)*.35>SHALLOW&&v>2.6){// along the kerb: his way turns with it, the bicycle comes round under him in a fifth of a second (bike.js takes the angle back)
   const away=Math.sign(q)||1,turn=Math.PI/2-s+.06,k=ss(FLUSH,REAL,H),S=Math.hypot(me.v,me.vl)*Math.cos(turn)*(1-.07*k),b=-away*turn,f=v/K.rub*H/CURB/(1-(1-wet)*WET);me.v=S*Math.cos(b);me.vl=-S*Math.sin(b);
   const w=me.a+away*Math.PI/2;me.x-=Math.sin(w)*.04;me.z-=Math.cos(w)*.04;kF-=dh;sus.f+=Math.abs(dh)>.04?dh:0;bk.kap*=.2;bk.lean*=.4;bk.leanV=away*.5;rub.t=.35;rub.away=away;
   me.bump=Math.max(me.bump,.2+.3*k);me.wobble=Math.max(me.wobble,.12+(.13+.3*Math.min(1,f))*k);emit('drive:rub',{x:me.x,z:me.z,speed:v});if(f>1&&H>REAL)warn(v,'kerb',away,gas,H,f);return true}
  // what it costs: the height he has to win, and a knock that grows with the speed
  const S=Math.hypot(me.v,me.vl),k=S>.5?Math.sqrt(Math.max(.15,1-2*G*Math.abs(dh)*.75/(S*S)))*(1-.09*Math.min(1.4,d)):1;me.v*=k;me.vl*=k;
  me.bump=Math.max(me.bump,Math.min(1,.12+d*.6));sus.vf+=Math.min(1.4,v*.12);if(d>.6){me.wobble=Math.max(me.wobble,Math.min(.9,(d-.5)*.9));me.trauma=Math.min(1,me.trauma+.25*d)}
  if(d>1&&H>REAL)warn(v,'kerb',0,gas,H,d);return true}

 // ---------- what is seen, and the front wheel ----------
 let high=false,onRail=0,fx0=0,fz0=0;// where the front wheel was a step ago
 function picture(h,acc,S,str,brk,lean_,locked,K,rough){
  const nfx=-Math.sin(me.a),nfz=-Math.cos(me.a),air=me.air>0,v=Math.abs(me.v);
  // the bars as drawn: what the wheels do, small corrections at walking pace, and when he stands what the key asks
  const hunt=air?0:.05*Math.min(1,me.wheelie*3)*(.6*Math.sin(T*2.3)+.4*Math.sin(T*3.9+1))+.075*(.06/K.trail)**.5*clamp((v-.25)/.5,0,1)*clamp(1-v/2.8,0,1)*(1-.7*Math.abs(str))*(.6*Math.sin(T*2.9)+.4*Math.sin(T*4.7+1)),shake=(me.wobble*.12+me.warn*.035)*Math.sin(T*13),bar=hunt+shake+(air?0:fakie?(fakie.turn?-fakie.turn.dir*.45*Math.sin(Math.PI*Math.min(1,fakie.turn.t/SWING)):.05*Math.sin(T*3.3)):v<.5?str*.45:bk.bars);
  me.steer+=(clamp(bar,-.75,.75)-me.steer)*ease(22,h);
  const L=bk.lean+me.rock+me.wobble*.16*Math.sin(T*11+1)+(!me.throttle&&!air&&v<.3?.07*(1-v/.3):0)/* he stands on his left foot and lets it lean there */;me.leanV=bk.leanV;me.bank=bk.lean;me.lean+=(clamp(L,-1.1,1.1)-me.lean)*ease(v<.5?9:60,h);
  const D=clamp(acc,-9,6)*.007,wd=13;me.diveV+=(wd*wd*(D-me.dive)-1.5*wd*me.diveV)*h;me.dive+=me.diveV*h;me.stoppie=air?0:bk.lift;
  body(h,air,lean_,str);
  // ---- the front wheel up: Q held, he pulls it up and keeps it there for as long as his arms can
  if(!air){const up=lean_&&tooFast<SHOW_Q&&brk<.5&&S>1.5&&!locked&&(game||bk.res>.02),w=me.wheelie,Q=tricksOf(me.kind,game),bunny=wind?.kind==='bunny',over=poise(K);if(up&&!game)bk.res=Math.max(0,bk.res-.12*h);
   if(bunny||up||w>0){[me.wheelie,frontV]=balance(w,frontV,h,K,Q,{to:bunny?Q.high:up?over+.025*Math.sin(T*2.1):null,grade:bunny?0:me.grade,kick:bunny,pedal:pull_&&up&&!bunny&&!game?.8:0,brake:bunny?0:Math.max(brk>.3?1:0,w>over+.14&&!(pull_&&!game)?.35:0)});
    // too far: a little he saves with the brake and a foot, beyond that he goes off over the back
    if(!bunny&&me.wheelie>over+.13){me.wobble=Math.max(me.wobble,.35);if(me.wheelie>.98&&!locks.size){emit('drive:trick',{what:'wheelie',ok:false,x:me.x,z:me.z});me.trick.dab=1;if(!game&&grace<=0){crash(v,'loop',null,true);throwRider(nfx*v*.45,nfz*v*.45,.7,1);return}me.wheelie=.98;frontV=-2.5}}}
   else frontV=0;
   if(me.wheelie>.25)high=true;else if(high&&me.wheelie<.05){high=false;me.bump=Math.max(me.bump,.5);me.diveV-=.5;me.wheelie=0;emit('drive:land',{x:me.x,z:me.z,speed:1.5})}}
  // ---- the front wheel over kerbs, and each wheel on its own spring
  const fx=me.x+nfx*WB,fz=me.z+nfz*WB,kf=kerb(fx,fz),rf=rampH(fx,fz),df=kf-kF,drf=rf-rF,cut=Math.abs(drf)>.07+S*h*.7,lip=Math.abs(df)>.012&&!air?edgeOf(fx0,fz0,fx,fz):0,step=(Math.abs(df)>.04&&Math.abs(lip)>FLUSH?lip:0)+(cut?drf:0);kF=kf;rF=rf;fx0=fx;fz0=fz;
  if(!air){sus.f-=step;
   if(v>1.2&&me.wheelie<.2&&!fakie){const e=cut?step:lip;if(Math.abs(e)>.012&&!step_(e,v,nfx,nfz,fx,fz,K))return}
   // tram rails: across them is only a bump, along them a narrow wheel is caught
   const r=rails&&v>2?rails(fx,fz):null;if(!Number.isFinite(r))onRail=0;else if(!onRail&&me.wheelie<.2){onRail=1;const s=Math.sin(me.a-r),flat=Math.abs(s)<.42,thin=K.tyre.t<.0165;emit('drive:rail',{x:fx,z:fz,speed:v,caught:flat&&thin});sus.f+=.012;me.bump=Math.max(me.bump,Math.min(.5,v/24));
    if(flat&&!game&&!locks.size){me.wobble=Math.max(me.wobble,thin?1:.4);if(thin&&v>4.5&&grace<=0)return trip(v,'rail')}}}
  else{sus.f*=Math.exp(-9*h);sus.r*=Math.exp(-9*h);sus.vf=sus.vr=0}
  // the ground itself is not smooth: the same bumps at the same spot, met as fast as he rides over them
  const k=18,z=.5,q=air?0:rough*Math.min(1,v/5),gF=q*bumps(fx,fz),gR=q*bumps(me.x,me.z);
  if(!air){if(sus.f>.1)sus.vf-=G*1.4*h;else sus.vf+=(k*k*(gF-sus.f)-2*z*k*sus.vf)*h;sus.f+=sus.vf*h;sus.vr+=(k*k*(gR-sus.r)-2*z*k*sus.vr)*h;sus.r+=sus.vr*h;
   // the travel runs out: the rim takes it
   if(sus.f<-.09){sus.f=-.09;sus.vf=Math.max(0,sus.vf)}if(sus.r<-.09){sus.r=-.09;sus.vr=Math.max(0,sus.vr)}
   me.tilt=rig?0:clamp((kf+rf+sus.f-me.floor_-sus.r)/WB,-.9,.9);me.hopPitch*=Math.exp(-11*h);if(Math.abs(me.hopPitch)<1e-4)me.hopPitch=0}
  me.y=me.floor_+(rig?0:sus.r);
  me.pitch=(air?0:Math.atan(me.grade)+Math.atan(me.tilt))+me.hopPitch+me.wheelie+me.dive*.6-me.stoppie}
 const bumps=(x,z)=>Math.sin(x*7.1+z*3.3)*Math.sin(z*6.7-x*2.9);

 /** the front wheel stops, he does not */
 function trip(v,what){const x=-Math.sin(me.a),z=-Math.cos(me.a);crash(v,what,null,true);throwRider(x*v*.75,z*v*.75,2.3,1)}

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
  overlapT=0;wallT=.25;
  const fx=-Math.sin(me.a),fz=-Math.cos(me.a),lx=-Math.cos(me.a),lz=Math.sin(me.a),rel=Math.hypot(wx-cx,wz-cz);
  // a glancing hit has to be far harder to throw him: along a wall he only scrapes.
  const deep=impact/(rel+.01),round=what==='tree'||what==='lamp'||what==='post',struck=car&&cx*n[0]+cz*n[1]>4&&impact>5,lim=game?struck?5:deep>.8?spec().play.crash:1e9:spec().crash*(deep<(round?.82:.62)?1.55:1);
  if(impact>lim&&grace<=0){crash(impact,what,obj,true,deep);
   // over the bars; over the bonnet, if it is a car: he keeps the speed he had, the bike stops
   const big=impact>lim*1.28,over=car&&car.ty<3;me.v=impact*.18*-Math.sign(me.v||1);me.vl=0;
   return throwRider(wx*(over?.82:.8)+n[0]*impact*.1,wz*(over?.82:.8)+n[1]*impact*.1,(over?3.4:2)+Math.min(2.4,impact*.17),big?2:1)}
  if(impact>1.9){crash(impact,what,obj,false,deep);me.bump=Math.max(me.bump,Math.min(1,impact/7));me.diveV-=Math.min(1,impact*.13);bk.leanV+=(rnd()-.5)*impact*.12;me.wobble=Math.max(me.wobble,game?Math.min(.3,impact*.04):clamp(impact/lim*.9,0,1))}
  // bounce off along the normal, keep what runs along the wall
  const vn=(wx-cx)*n[0]+(wz-cz)*n[1],e=impact>1.9?game?1.08:1.22:1.02;let ox=wx,oz=wz;if(vn<0){ox-=e*vn*n[0];oz-=e*vn*n[1]}
  if(game&&round&&deep>.7){const s=Math.sign(bk.wish||fx*n[1]-fz*n[0])||1,k=Math.min(sp*.45,3);ox+=n[1]*s*k;oz-=n[0]*s*k}/* a trunk, a post: he slips round it */const fr=Math.exp(-(.15+1.4*Math.max(0,impact)/(sp+1))*h);ox*=fr;oz*=fr;
  // most of a glancing blow comes back as speed along the wall: he does not lose his way for touching something
  {const t=Math.hypot(ox,oz);if(t>1&&(deep<.8||game)){const keep=sp+(t-sp)*(.35+.5*deep);if(keep>t){ox*=keep/t;oz*=keep/t}}}
  me.v=ox*fx+oz*fz;me.vl=ox*lx+oz*lz;yr*=.6;bk.kap*=.5;bk.lean*=.8;bk.leanV*=.5;
  // the front wheel is deflected along the wall
  const tl=Math.hypot(ox,oz);let turn=0;if(tl>(rode?.08:.4)&&(rode||Math.abs(me.v)>.3)){const d=rode&&me.v>-.3?1:Math.sign(me.v),/* the tyres of the rig let no nose slide along by itself: the wall turns it */want=Math.atan2(-ox*d,-oz*d);turn=clamp(wrap(want-me.a),-(game?11:6)*h,(game?11:6)*h)}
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
    if(riding&&sp>1.2){if(cooled(p,3)){emit('hitPerson',{p,speed:sp,x:p.x,z:p.z});me.wobble=Math.max(me.wobble,clamp(sp/14,.2,.8));me.trauma=Math.min(1,me.trauma+.15+sp*.03);me.bump=Math.max(me.bump,Math.min(1,sp/8));bk.leanV+=(rnd()-.5)*sp*.1;
       // a body in the way costs speed; only flat out may it take him off the bike
       const off=!game&&sp>15&&grace<=0&&rnd()<.3;me.v*=game?.88:sp>6?.8:.6;if(off){passed.delete(p);return throwRider(fx*sp*.7,fz*sp*.7,2.8,1)}}}
    else if(onFoot&&sp>3.4){if(cooled(p,3)){emit('hitPerson',{p,speed:sp,x:p.x,z:p.z});me.v*=.5;me.trauma=Math.min(1,me.trauma+.2)}}
    else{// standing against each other: he gives way, never into a wall
     const k=d>.02?(R-d)/d:0,x=me.x-ex*k,z=me.z-ez*k;if(k&&(onFoot?foot.free(x,z):!overlap(x,z,me.a))){me.x=x;me.z=z}if(riding)me.v*=.9}
    passed.delete(p);continue}
   if(riding&&sp>3.5){const lat=Math.abs(dx*fz-dz*fx),al=(s-len*.5)*dir,was=passed.get(p);if(was>0&&al<=0&&lat<1.15&&cooled(p,4)){emit('nearMiss',{p,d:lat})}passed.set(p,al)}}
  for(let i=0;lift<.95&&i<bins.length;i++){const b=bins[i];let down=binDown.get(i);
   if(down!==undefined){if(T-down>60&&Math.hypot(b[0]-me.x,b[1]-me.z)>45){binDown.delete(i);emit('drive:binBack',{i})}continue}
   const dx=b[0]-me.x,dz=b[1]-me.z;if(dx>3||dx<-3||dz>3||dz<-3)continue;const s=dx*fx+dz*fz,t=clamp(s,back_,len),d=Math.hypot(dx-fx*t,dz-fz*t);
   if(d<(riding?.5:.55)){if(sp>.6){binDown.set(i,T);emit('hitProp',{type:'bin',x:b[0],z:b[1],speed:sp,i});if(riding){me.v*=.95;bk.leanV+=(rnd()-.5)*sp*.08}me.trauma=Math.min(1,me.trauma+.08+sp*.02)}
     else{const k=d>.02?(.55-d)/d:0,x=me.x-(dx-fx*t)*k,z=me.z-(dz-fz*t)*k;if(onFoot&&foot.free(x,z)){me.x=x;me.z=z}}}}
  if(!riding)return;
  const lists=cars();
  for(const list of lists)for(const c of list){
   if(c.live===false)continue;const rx=c.x-me.x,rz=c.z-me.z;if(rx>15||rx<-15||rz>15||rz<-15)continue;if(c.lv!=null&&gy&&Math.abs(c.lv-gy(me.x,me.z))>2.5)continue;/* on another level */if((c.v||0)>.5)me.near=true;
   if(rx>9||rx<-9||rz>9||rz<-9||lift>1.25)continue;
   const hl=LEN[c.ty]/2,hw=HW[c.ty],rel=Math.hypot(fx*me.v-c.ux*(c.v||0),fz*me.v-c.uz*(c.v||0));
   if(rel>2){const ma=c.ty>2?hl-.3:hl*.36;// where the mirrors stick out
    for(const side of[1,-1]){const px=me.x+fx*(WB-.08)-Math.cos(me.a)*.33*side,pz=me.z+fz*(WB-.08)+Math.sin(me.a)*.33*side,ax=px-c.x,az=pz-c.z,al=ax*c.ux+az*c.uz,lat=ax*-c.uz+az*c.ux;
     if(Math.abs(al-ma)<.4&&Math.abs(lat)<hw+.24&&Math.abs(lat)>hw-.05){const bit=lat>0?1:2;if(!((c.broken||0)&bit)){c.broken=(c.broken||0)|bit;emit('hitCar',{car:c,speed:rel,mirror:true,x:px,z:pz,side:bit});me.trauma=Math.min(1,me.trauma+.2);bk.leanV-=side*.4;me.v*=.97}}}}
   if(rel>4.5){const mx=me.x+fx*WB*.5-c.x,mz=me.z+fz*WB*.5-c.z,al=mx*c.ux+mz*c.uz,lat=Math.abs(mx*-c.uz+mz*c.ux),gap=Math.hypot(Math.max(0,Math.abs(al)-hl),Math.max(0,lat-hw));
    if(gap>.1&&gap<1&&(c.v||0)>2&&cooled(c,3)){emit('nearMiss',{car:c,d:gap})}}}}

 // ---------- public ----------
 /** 'real' or 'game', at once, also in the middle of a ride: speed, lean, bars and strength go over */
 me.setDrive=d=>{if(!models[d]||(d==='game')===game)return;const old=bk;game=d==='game';bk=models[d];bk.reset();for(const k of['S','b','lean','leanV','kap','wish','low','brk','res','yr'])bk[k]=old[k];upset.t=rub.t=0;me.upset=me.warn=me.crouch=charge=spaceT=0;skidT=false;spaceOld=true};
 me.setKind=(kind,upgrades)=>{if(!SPEC[kind])return;me.kind=kind;me.upgrades=upgrades||{};WB=SPEC[kind].wb;PTS=outline();if(rig){rig.kind(kind,WB);rode=false}if(base==='ride'&&overlap(me.x,me.z,me.a)){const p=freePose(me.x,me.z,me.a);me.x=p.x;me.z=p.z;me.a=p.a}};
 me.place=(x,z,a=me.a)=>{doll?.remove();doll=null;dropBike();calm();bk.res=1;slowT=0;WB=spec().wb;PTS=outline();const p=freePose(x,z,a);base='ride';me.x=p.x;me.z=p.z;me.a=p.a;settle();stuck=overlapT=back=mounting=0;rode=rel.set=false;cold=true;rag.up=0;me.rise=me.vault=0;grace=0;crashCool=0;Object.assign(bike,{x:p.x,z:p.z,a:p.a,y:me.y,lean:0,down:false})};
 me.lock=(r='x')=>{locks.add(r)};me.unlock=r=>{r===undefined?locks.clear():locks.delete(r)};
 me.canMount=()=>{if(base!=='foot'||locks.size)return false;const m=WB*.5,x=bike.x-Math.sin(bike.a)*m,z=bike.z-Math.cos(bike.a)*m;const d=Math.hypot(me.x-x,me.z-z);if(d<(bike.down?4.5:3))return true;
  if(d>26||!bike.down)return false;for(let k=.6;k<d-.6;k+=.25)if(hit(me.x+(x-me.x)*k/d,me.z+(z-me.z)*k/d))return true;return false}; // thrown over a fence: the bike behind it stays within reach
 /** F on foot: he walks to the nearer side of the bicycle and gets on; F once more on the way there: he thinks better of it. A bicycle that lies there he picks up first; only one that he cannot get beside is under him at once */
 /** R: on the bicycle again at the place where he is, lying, walking or stuck; false while somebody holds him */
 me.reset=()=>{if(locks.size)return false;const x=me.x,z=me.z,fell=base==='ragdoll',near=Math.hypot(bike.x-x,bike.z-z)<6,res=bk.res;doll?.remove();doll=null;rag.points=rag.flat=rag.doll=null;rag.up=rag.t=0;rag.riding=false;if(fell)emit('up',{x,z,quick:true});
  // everything of bike.js begins anew: speed, lean, bars, a warning at a kerb; the punch off the mark is there again, but his strength is only what was left
  me.place(x,z,base==='ride'?me.a:wayOut(x,z,me.a));bk.res=res;bk.snap=1;me.rise=near&&fell?1:0;grace=1.6;spaceOld=true;emit('mount',{x:me.x,z:me.z,quick:true});return true};
 me.mount=()=>{if(lift_)return true;if(walkTo){walkTo=null;return false}if(!me.canMount())return false;
  if(bike.down&&Math.hypot(me.x-bike.x,me.z-bike.z)<6&&(!bikeBody||Math.hypot(bikeBody.vel?.x||0,bikeBody.vel?.y||0,bikeBody.vel?.z||0)<.6)){const lean=clamp(wrap(bike.lean),-1.5,1.5);if(Math.abs(lean)>.5){const s=Math.sign(lean),p=byTop(s,lean),m=beside(s);
   if(foot.free(p.x,p.z)&&foot.free(m.x,m.z)){// from the other side he goes round behind it
    const way=[],l=((me.x-bike.x)*-Math.cos(bike.a)+(me.z-bike.z)*Math.sin(bike.a))*s;if(l<TOP){const u=(me.x-bike.x)*-Math.sin(bike.a)+(me.z-bike.z)*-Math.cos(bike.a),e=u>WB*.5?WB+.75:-.75;if(l<0&&u<WB+.5&&u>-.5)way.push(beside(s,e,-.2));if(l<TOP*.8)way.push(beside(s,e,TOP+.35))}
    walkTo={x:p.x,z:p.z,s,lean,down:true,far:Math.hypot(p.x-me.x,p.z-me.z)+way.length*1.5,way,t:0,still:0,best:9};return true}}}
  if(!bike.down){const near=(me.x-bike.x)*-Math.cos(bike.a)+(me.z-bike.z)*Math.sin(bike.a)>=0?1:-1;
   for(const s of[near,-near]){const b=beside(s);if(!foot.free(b.x,b.z))continue;
    const u=(me.x-bike.x)*-Math.sin(bike.a)+(me.z-bike.z)*-Math.cos(bike.a),l=Math.abs((me.x-bike.x)*-Math.cos(bike.a)+(me.z-bike.z)*Math.sin(bike.a)),way=[];
    if(s!==near)way.push(beside(near,-.65,.45),beside(s,-.65,.45));else if(l<.4&&u>WB+.1)way.push(beside(s,WB+.3,.62));else if(l<.3&&u<-.2)way.push(beside(s,-.45,.5));
    walkTo={x:b.x,z:b.z,s,way,far:0,t:0,still:0,best:9};return true}}
  return sit(0)};
 /** side: 1 he gets on from the left, -1 from the right, 0 he was not beside it */
 function sit(side){const p=freePose(bike.x,bike.z,bike.a);dropBike();base='ride';calm();me.vault=0;me.x=p.x;me.z=p.z;me.a=p.a;settle();cold=true;mounting=side?1.12:.5;spaceOld=true;Object.assign(bike,{x:p.x,z:p.z,a:p.a,lean:0,down:false});emit('mount',{x:me.x,z:me.z,side});return true}
 /** F in the saddle: he brakes first if he has to, and gets off when he stands */
 me.dismount=()=>{if(base!=='ride'||locks.size||mounting>0||leaving||Math.hypot(me.v,me.vl)>4||me.air>0)return false;if(Math.hypot(me.v,me.vl)<.2)alight();else{leaving=true;leaveT=0}return true};
 function alight(){
  dropBike();Object.assign(bike,{x:me.x,z:me.z,a:me.a,y:me.y,lean:me.lean,down:false});
  const m=WB*.5;let spot=null,side=0;for(const s of[1,-1]){const b=beside(s);if(foot.free(b.x,b.z)){spot=b;side=s;break}}
  if(!spot)for(const[u,l]of[[m,.75],[m,-.75],[-.7,0],[m,1.2],[m,-1.2],[WB+.9,0]]){const b=beside(1,u,l);if(foot.free(b.x,b.z)){spot=b;break}}
  spot??=foot.nearest(me.x,me.z);base='foot';me.air=0;me.x=spot.x;me.z=spot.z;calm();me.y=ground(me.x,me.z);mounting=side?.95:.45;emit('dismount',{x:me.x,z:me.z,side})}

 // ---------- the frame as it is drawn (with the rig): both tyres on the drawn ground ----------
 /** me.pose = {x,y,z,pitch} in the world, for a group turned YXZ by pitch, me.a, me.lean. Its origin lies between the rear tyre and the road */
 const P={x:0,y:0,z:0,pitch:0,ground:0},soft_={x:0,y:0,z:0},rel={x:0,y:0,z:0,air:false,set:false};
 function seatPose(dt){
  const air=me.air>0,W=WHEEL[me.kind],tyres=!!me.upgrades.tyres,wh=me.wheelie+(air?0:Math.max(0,me.hopPitch)),st=me.stoppie+(air?0:Math.max(0,-me.hopPitch)),fx=-Math.sin(me.a),fz=-Math.cos(me.a),y0=land(me.x,me.z)+kerb(me.x,me.z)+rampH(me.x,me.z),b0=!air&&rode?Math.max(y0,rig.axle[0]-W.R-W.k):y0+me.air;
  if(air){const s=Math.sin(me.hopPitch),c=Math.cos(me.hopPitch),f=WB/2*(1-c)+.75*s-(fly.hop&&fly.w0?fly.off*clamp(me.hopPitch/fly.w0,0,1.2):0);P.x=me.x+fx*f;P.z=me.z+fz*f;P.y=y0+me.air+.75*(1-c)-WB/2*s;P.pitch=me.hopPitch}
  else{P.pitch=P.ground;wheels.pose(P,me.kind,tyres,WB,me.x,me.z,me.a,me.lean,rode?rig.axle:null,wh,st)}
  // from the ground into the air and back the frame does not jump
  if(rel.set&&rel.air!==air){soft_.x=rel.x-(P.x-me.x);soft_.y=rel.y-(P.y-b0);soft_.z=rel.z-(P.z-me.z);if(Math.hypot(soft_.x,soft_.y,soft_.z)>.9)soft_.x=soft_.y=soft_.z=0}
  const k=Math.exp(-26*dt);soft_.x*=k;soft_.y*=k;soft_.z*=k;P.x+=soft_.x;P.y+=soft_.y;P.z+=soft_.z;
  if(air||soft_.x*soft_.x+soft_.y*soft_.y+soft_.z*soft_.z>1e-5)P.y+=wheels.depth(P,me.kind,tyres,WB,me.a,me.lean);
  rel.x=P.x-me.x;rel.y=P.y-b0;rel.z=P.z-me.z;rel.air=air;rel.set=true;me.pitch=P.pitch}
 me.pose=null;
 function foresee(){me.ahead=0;if(me.air>0||me.v<2.5)return;const fx=-Math.sin(me.a),fz=-Math.cos(me.a),far=me.v*.34;let y=kerb(me.x+fx*(WB+.1),me.z+fz*(WB+.1));for(let i=1;i<5;i++){const d=WB+.1+far*i/4,q=kerb(me.x+fx*d,me.z+fz*d);if(Math.abs(q-y)>.05){me.ahead=1;return}y=q}}
 /** the same for a bike that stands somewhere: b {x,z,a} */
 const Q={x:0,y:0,z:0,pitch:0,ground:0};me.poseOf=b=>rig?wheels.pose(Q,me.kind,!!me.upgrades.tyres,WB,b.x,b.z,b.a,b.lift?b.lean:0):null;
 /** rig: src/jolt/rig.js, lay(x,z): what is drawn there over the terrain (src/jolt/layers.js); null: back to the old model */
 me.setRig=(r,lay=null)=>{rig=r;rode=false;kerb=r&&lay?lay:tread;wheels=r?createWheels({lay:kerb,gy:land,ramp:rampH}):null;r?.kind(me.kind,WB);if(r)r.on=false;me.pose=r?P:null;rel.set=false;if(base==='ride')settle();if(r)seatPose(0)};
 Object.defineProperty(me,'rig',{get:()=>rig});

 const none={},leap={t:0,T:0,x0:0,z0:0,x1:0,z1:0,h:0,v:0};let spaceWas=false;
 me.step=(dt,inp=none)=>{
  if(!(dt>0))return me;hopQ=!!inp.hop;if(base!=='foot')leap.T=0;if(inp.skip)skipT=.12;const n=Math.max(1,Math.ceil(dt*120-1e-6)),h=dt/n;
  for(let i=0;i<n;i++){T+=h;crashCool-=h;if(slowT>0)slowT-=h;if(mounting>0)mounting-=h;if(skipT>0)skipT-=h;if(me.rise>0)me.rise=Math.max(0,me.rise-h/.42);
   if(base==='ride'){ride(h,inp);if(base==='ride'){bike.x=me.x;bike.z=me.z;bike.a=me.a;bike.y=me.y;bike.lean=me.lean}}
   else{bikeStep(h);if(base==='ragdoll')ragStep(h);else if(leap.T){// over a fence, one hand on it
     leap.t+=h;leap.T0=leap.T;const k=Math.min(1,leap.t/leap.T);me.vault=k;me.x=leap.x0+(leap.x1-leap.x0)*k;me.z=leap.z0+(leap.z1-leap.z0)*k;me.y+=(ground(me.x,me.z)-me.y)*ease(14,h);me.air=Math.sin(Math.PI*Math.min(1,k*1.04))*leap.h;hopQ=false;
     if(k>=1){leap.T=0;me.vault=0;me.air=0;foot.carry(me,(leap.x1-leap.x0)/leap.T0,(leap.z1-leap.z0)/leap.T0);emit('drive:land',{x:me.x,z:me.z,speed:2})}}
   else{if(walkTo&&locks.size)walkTo=null;const auto=lift_?raise(h):walkTo&&approach(h);if(base!=='foot')continue;const free=!locks.size&&mounting<=0&&!auto;foot.step(me,h,auto||(free?inp:none));me.y+=(ground(me.x,me.z)-me.y)*ease(14,h);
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
