// Third-person spring camera, over the right shoulder. C: distance, V: first person, B: action camera (on the chest; C puts it on the helmet), G or the right mouse button: look behind (back = true), frame(a,b,seconds): a two-shot for a dialogue.
// The camera object must be a direct child of the scene: position and rotation are written in world space.
const DIST=[2.7,3.5,5.2],HIGH=[.12,.22,.55],SHOULDER=[.34,.38,.3];
// where to look for room when something is right behind him: straight, then to the sides
const DODGE=[0,.55,-.55,1.1,-1.1,1.7,-1.7,2.4,-2.4];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=(k,h)=>1-Math.exp(-k*h),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/** a spring without overshoot: s = [place, speed] goes to `to`, about 2/w seconds behind whatever moves evenly. It starts and stops softly, plain easing starts with a jerk */
const glide=(s,to,w,dt)=>{const x=s[0]-to,j=s[1]+x*w,e=Math.exp(-w*dt);s[0]=to+e*(x+j*dt);s[1]=e*(s[1]-j*w*dt);return s[0]};
/** in the saddle, 1/s: how quickly it turns after him, follows his height, falls back when he pulls away, opens the picture with the speed */
const RIDE={turn:11,high:12,pull:3.4,fov:2.6,gaze:6,slope:2.6,home:2.6};
/** the widest picture, degrees. The shadows are laid out for it once (light.js), so opening the picture with the speed never moves them. Above KNEE it opens ever more slowly */
export const WIDEST=76;const KNEE=70,open=f=>f<KNEE?f:KNEE+(WIDEST-KNEE)*(1-Math.exp((KNEE-f)/(WIDEST-KNEE)));
/** the action camera: degrees from top to bottom before lens.js bends the picture, and where it is fixed. On the chest the place is counted from his hands on the bars [metres back, up, radians down],
 *  so that bars and hands stand in the lower third in every posture, and film.js takes his trunk out of the way; on the helmet [ahead, up, down] from the head */
const ACTION=96,CHEST=[.42,.35,.21],HELMET=[.2,.1,.2];
// Probe parallel paths for the lens, not the whole boom: a passing post must never shorten it.
// Heights include the visible backs of benches and the tops of gates, not just wheel collision.
const EDGE={lamp:7,post:4,fence:2.3,gate:2.5,bench:1.1};
function lensPath(itemsIn,view,gy){
 const nearby=[],sx=[0,0],sz=[0,0],lift=[0,0];let lastX=null,lastZ=0;
 function reset(){lastX=null;sx[0]=sx[1]=sz[0]=sz[1]=lift[0]=lift[1]=0}
 function move(pos,rx,rz,dt){
  const {x,y,z}=pos,dx=x-lastX,dz=z-lastZ,len=Math.hypot(dx,dz);
  // Use the uncorrected lens velocity so orbiting works too, without feeding the spring back into itself.
  const lead=lastX===null||len>1||dt<=0?0:Math.min(3,len*.26/dt),steps=Math.ceil(lead/.22);
  const vx=steps?dx/len*lead/steps:0,vz=steps?dz/len*lead/steps:0;lastX=x;lastZ=z;
  nearby.length=0;itemsIn(x-6+Math.min(0,vx*steps),z-6+Math.min(0,vz*steps),x+6+Math.max(0,vx*steps),z+6+Math.max(0,vz*steps),nearby);
  const h=y-gy(x,z);let n=0;
  for(const o of nearby)if(EDGE[o.k]+.18>h)nearby[n++]=o;
  // Minimum rise needed if a broad barrier spans this entire route.
  function clearance(ox,oz){let up=0;
   for(let j=0;j<n;j++){const o=nearby[j];
    for(let i=0;i<=steps;i++){
     const a=x+ox+i*vx-o.x,b=z+oz+i*vz-o.z;
     if(o.r?a*a+b*b<(o.r+.32)**2:Math.abs(a*o.ux+b*o.uz)<o.hl+.32&&Math.abs(b*o.ux-a*o.uz)<o.hw+.32){up=o.k==='lamp'||o.k==='post'?Infinity:Math.max(up,EDGE[o.k]+.28-h);break}}}
   return up}
  let up=clearance(0,0),ox=0,oz=0;
  if(up){let cost=Infinity;
   // During a mouse orbit the lens itself travels sideways. Pass a pole on the outside of the arc.
   if(up===Infinity&&lead>.3&&Math.abs(dx*rx+dz*rz)>.65*len){const sign=dx*rx+dz*rz>0?-1:1;rx=-dz/len*sign;rz=dx/len*sign}
   for(const s of [-.35,.35,-.7,.7,-1.05,1.05,-1.4,1.4]){
    const a=s*rx,b=s*rz,c=Math.abs(s)+Math.hypot(a-sx[0],b-sz[0])*.65;
    if(c>=cost||clearance(a,b)||view(x+a,z+b))continue;
    cost=c;ox=a;oz=b;up=0}}
  const w=ox||oz?21:8,a=glide(sx,ox,w,dt),b=glide(sz,oz,w,dt);
  if((Math.abs(a)+Math.abs(b)>.001)&&!view(x+a,z+b)){pos.x+=a;pos.z+=b}
  pos.y+=glide(lift,up===Infinity?0:up,up?21:8,dt)}
 return{reset,move}}
/** view(x,z): something tall stands there, canopy(x,y,z): leaves y metres above the ground (solids.js), cars(x,z): a driving car is there, gy: ground height of the sheared world */
export function createCamera({cam,view,itemsIn,cars=()=>false,canopy=()=>false,gy,player,bus,bone=null}){
 const path=itemsIn&&lensPath(itemsIn,view,gy);
 let yaw=player.a,orbit=0,pitch=0,idle=9,level=1,fp=false,dist=DIST[1],fov=60,T=0,shot=null,blend=0,kick=0,y=null,dodge=0,side=0,wantD=0,think=0,near=cam.near,hidden=0,shoulder=0,roll=0,lever=.45,ahead=1,pull=0,vWas=0,fast=0,fly=0,slipW=.6,free_=1,lurch=0,glance=0,auto=0,seated=1,tall=null,was=null,ox=0,oz=0,ovx=0,ovz=0,rx0=0,rz0=0,yawV=0;const hs=[0,0],fs=[60,0],ps=[0,0],gs=[0,0]/* gaze into the bend, + left */,ss=[0,0]/* slope of the way, + up */,os=[0,0],ts=[0,0]/* the way home after the mouse */;
 const pos={x:0,y:0,z:0},look={x:0,y:0,z:0};
 let reverseT=0,reverseOrbit=false;
 const tune={back:CHEST[0],up:CHEST[1],down:CHEST[2],fov:ACTION,late:13,roll:.93,sway:.6,shake:1,pedal:1,knock:.5};
 let act=0/* 1 chest, 2 helmet */,wasY=null,wasV=0;const as=[0,0],ap=[0,0],ar=[0,0],aj=[0,0],at={x:0,y:0,z:0},a2={x:0,y:0,z:0},bar=[0,0,0],bob=[0,0,0];let barOn=false;
 /** the lens hangs on a man who works: it comes late into bends, rocks with his legs, trembles on rough ground, a kerb is a knock */
 function action(dt,ya,sp,rag){
  const p=player,ride=p.base==='ride',onChest=act===1&&ride&&!api.back,A=tune,b=bone(onChest?'chest':'head',at);if(!b||rag){barOn=false;return false}
  const M=b.m,turn_=onChest?clamp(orbit,-.9,.9):orbit+(api.back?Math.PI:0),body=ride?p.a-(p.slip||0)*.6:yaw,go=ride?clamp(sp/5,0,1):clamp(sp/3,0,1)*.6,r=Math.min(1,p.rough||0);
  as[0]=body-wrap(body-as[0]);glide(as,body,ride?A.late:40,dt);as[0]=wrap(as[0]);
  glide(ap,ride?clamp(Math.asin(clamp(b.fy,-1,1)),-.9,1.1):0,11,dt);glide(ar,ride?clamp(b.roll,-.9,.9)*(onChest?tune.roll:.4):0,onChest?14:8,dt);
  const a=ride?as[0]+turn_:ya,hx=-Math.sin(a),hz=-Math.cos(a);
  if(onChest){
   const l=bone('handL',a2),lx=l.sx,ly=l.up,lz=l.ah,q=bone('handR',a2),hands=[(lx+q.sx)/2,Math.max(ly,q.up),Math.max(lz,q.ah)],own=[at.sx,at.up,at.ah];
   // the bars change slowly (another bicycle, another grip), his trunk quickly: of that a part comes through
   for(let i=0;i<3;i++){if(!barOn){bar[i]=hands[i];bob[i]=own[i]}bar[i]+=(hands[i]-bar[i])*ease(1.2,dt);bob[i]+=(own[i]-bob[i])*ease(1.6,dt)}barOn=true;
   const part=i=>clamp((own[i]-bob[i])*A.sway,-.035,.035),s=part(0),u=bar[1]+A.up+part(1),h=bar[2]-A.back+part(2);
   pos.x=M[12]+M[0]*s+M[4]*u-M[8]*h;pos.y=M[13]+M[1]*s+M[5]*u-M[9]*h;pos.z=M[14]+M[2]*s+M[6]*u-M[10]*h}
  else{barOn=false;pos.x=b.x+hx*HELMET[0];pos.z=b.z+hz*HELMET[0];pos.y=b.y+HELMET[1]}
  // what the wheels meet: the change of his speed up and down gives the lens a push, which swings out in a quarter of a second
  if(dt>0){const v=wasY===null||Math.abs(pos.y-wasY)>.6?0:(pos.y-wasY)/dt,k=clamp(v-wasV,-1.2,1.2);wasV=v;wasY=pos.y;aj[1]+=k*A.knock;const n=Math.ceil(dt*120),h=dt/n;for(let i=0;i<n;i++){aj[1]+=(-420*aj[0]-15*aj[1])*h;aj[0]+=aj[1]*h}aj[0]=clamp(aj[0],-.09,.09)}
  const w=go*(.0022+.009*r)*A.shake,slow=go*.011*A.shake+.0025,push=ride?clamp(p.throttle||0,0,1):0,leg=push*.022*A.pedal,cr=p.crank||0;
  const t=pitch+(onChest?A.down:HELMET[2])-ap[0]+aj[0]+w*(Math.sin(T*61)+.7*Math.sin(T*97+1))+slow*(Math.sin(T*5.3)+.6*Math.sin(T*11.9+2)+.35*Math.sin(T*23.1))+leg*.5*Math.cos(cr*2);
  const c=Math.cos(t),s=a+w*.7*Math.sin(T*53+2)+slow*(Math.sin(T*4.1+1)+.5*Math.sin(T*9.7))+leg*.6*Math.sin(cr);look.x=pos.x-Math.sin(s)*c*5;look.z=pos.z-Math.cos(s)*c*5;look.y=pos.y-Math.sin(t)*5;
  if(view(pos.x,pos.z)){pos.x-=hx*.25;pos.z-=hz*.25}
  ar[2]=ar[0]*Math.cos(turn_)+leg*1.3*Math.sin(cr)+slow*Math.sin(T*3.7+.5)+w*.8*Math.sin(T*71+4);return true}
 function releaseReverse(){reverseT=0;if(reverseOrbit){orbit=os[1]=0;reverseOrbit=false}}
 /** how far back along yaw a the camera can go before a wall. A trunk or a post is thin: it only counts when thinToo is set,
  *  otherwise every tree he rides past would throw the camera forward */
 function room(tx,tz,a,max,thinToo,wide=true){
  const fx=-Math.sin(a),fz=-Math.cos(a),sx=-fz*.34,sz=fx*.34;
  const shut=d=>{const x=tx-fx*d,z=tz-fz*d;return view(x,z)||wide&&d>.6&&(view(x+sx,z+sz)||view(x-sx,z-sz))};
  for(let d=.3;d<=max+.3;d+=.18)if(shut(d)){
   if(!thinToo){let e=d+.18;while(e<d+1.3&&shut(e))e+=.18;if(e<d+1.3){d=e;continue}}
   let lo=Math.max(.12,d-.18),hi=d;for(let k=0;k<5;k++){const m=(lo+hi)/2;if(shut(m))hi=m;else lo=m}// to the centimetre: no steps as he rolls along a wall
   return Math.max(.25,lo-.3)}
  return max}
 const api={/** true while he looks behind himself */back:false,get yaw(){return yaw+(player.base==='foot'?0:orbit)},get fp(){return fp},/** the action camera is on him: 0 no, 1 chest, 2 helmet */get act(){return act},/** the numbers of the action camera, to try others in the console */tune,/** how much grade.js bends the picture, 0 … 1 */lens:0,get level(){return level},
  /** mouse or finger movement in pixels */
  look(dx,dy){reverseOrbit=false;reverseT=0;if(player.base==='foot')yaw-=dx*.0032;else orbit=wrap(orbit-dx*.0032);pitch=clamp(pitch+dy*.0026,-.45,1.05);idle=0},
  /** the action camera on or off */action(){act=act?0:1;fp=!!act;orbit=0;pitch=0;wasY=null;as[0]=player.a;as[1]=ap[1]=ar[1]=aj[0]=aj[1]=0;if(!act){fs[0]=60;fs[1]=0}bus?.emit('toast',{text:act?'Экшн-камера на груди. C: на шлем, B: выключить':'Обычная камера'})},
  cycle(){if(act){act=3-act;orbit=0;wasY=null}else if(fp){fp=false}else level=(level+1)%DIST.length},
  first(){if(act){act=0;fs[0]=60;fs[1]=0}else fp=!fp;orbit=0},
  /** a, b: {x,z} of the two talking. No arguments: back to the normal camera. */
  frame(a,b,seconds=3){if(!a||!b){if(shot)shot.t=0;return}
   const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;let dx=b.x-a.x,dz=b.z-a.z;const l=Math.hypot(dx,dz);if(l<.1){dx=1;dz=0}else{dx/=l;dz/=l}
   const d=clamp(l*1.05+1.5,2.2,7);let best=null,bs=-1;
   for(const s of[1,-1]){const nx=-dz*s,nz=dx*s;let free=0;while(free<d&&!view(mx+nx*(free+.25),mz+nz*(free+.25)))free+=.25;const score=Math.min(free,d)+(((pos.x-mx)*nx+(pos.z-mz)*nz)>0?.3:0);if(score>bs){bs=score;best={x:mx+nx*Math.max(.7,Math.min(free,d)),z:mz+nz*Math.max(.7,Math.min(free,d))}}}
   shot={t:seconds,x:best.x,z:best.z,mx,mz}},
  shake(k){kick=Math.min(1,kick+k)},
  /** a short glance to the side something is coming at: 1 right, -1 left */
  nudge(s){lurch=s},
  reset(){releaseReverse();wasY=null;as[0]=player.a;as[1]=0;path?.reset();yaw=player.a;orbit=0;pitch=0;y=null;shot=null;blend=0;free_=1;dodge=wantD=side=hidden=roll=pull=fast=fly=0;vWas=player.v;was=tall=null;seated=1;ox=oz=ovx=ovz=auto=yawV=0;ps[0]=ps[1]=fs[1]=hs[1]=gs[0]=gs[1]=ss[0]=ss[1]=os[1]=ts[1]=0},
  update(dt){
   seated=player.base==='foot'?0:player.base==='ride'?Math.min(1,seated+dt*(.3+seated*2.2)):1;// on the way into the saddle it turns behind him slowly
   T+=dt;idle+=dt;const p=player,base=p.base,sp=base==='ragdoll'?0:Math.abs(p.v),folder=base==='ride',rag=base==='ragdoll';
   if(!folder||fp||api.back||shot)releaseReverse();
   if(base==='ride'){
    // S rolls along the negative bike axis. A fakie already follows its velocity through slip below.
    reverseT=p.v<-.6&&!fp&&!api.back&&!shot&&!p.air&&!p.fakie&&!p.spun?reverseT+dt:0;
    const home=idle>1.3&&sp>.6,backing=home&&reverseT>.18;
    if(backing)reverseOrbit=true;
    if(home||reverseOrbit){
     // Stay on the nearer shoulder after a mouse pan. Finish coming home even if he stops.
     os[0]=orbit;orbit=glide(os,backing?(orbit<-.08?-1.65:1.65):0,reverseOrbit?5:RIDE.home,dt);
     if(reverseOrbit&&!backing&&Math.abs(orbit)+Math.abs(os[1])<.001)releaseReverse()}
    else os[1]=0;
    if(home){ts[0]=pitch;pitch=glide(ts,0,RIDE.home,dt)}else ts[1]=0;
    // follows the way he goes with a little delay: in a slide the machine turns across the picture, in the air it whirls in front of a quiet camera
    slipW+=((p.air>0?1:.62)-slipW)*ease(8,dt);const d=wrap(p.a-p.slip*Math.max(slipW,p.fakie||p.spun?1:0)-yaw);/* a turn in the air or rolling backwards: it keeps looking where he is going */const w=RIDE.turn*(Math.abs(d)>2.2?1.4:p.air>.3?.6:1)*(.25+.75*seated),j=yawV-d*w,e=Math.exp(-w*dt);yaw=wrap(yaw+d+e*(j*dt-d));yawV=e*(yawV-j*w*dt)}
   else{yawV=0;if(orbit){yaw=wrap(yaw+orbit);orbit=0}
    const d=wrap(p.a-yaw);auto+=((base==='foot'&&idle>2.2&&sp>1&&Math.abs(d)<2.4?1:0)-auto)*ease(1.6,dt);if(base==='foot'&&auto>.01&&idle>.3)yaw=wrap(yaw+d*auto*ease(1.1,dt))}
   // a crash is watched from low down and a little from the side
   side+=((rag&&idle>1?(p.rag.severity>1?.75:.4):0)-side)*ease(rag?2.5:3,dt);
   const ya=yaw+orbit+side+(api.back&&!rag?Math.PI:0);
   // how fast it feels, 0..1; how long he has been flying; how hard he is pulling away (the camera falls back a little, slowly)
   fast+=((base==='ride'?1-Math.exp(-(folder?sp*1.25:sp)/15):0)-fast)*ease(3,dt);fly+=((base==='ride'?clamp(p.airT*1.6-.35,0,1):0)-fly)*ease(4,dt);
   if(dt>0){const acc=clamp((p.v-vWas)/dt,-8,10);vWas=p.v;pull=glide(ps,base==='ride'?acc*(acc>0?.055:.03):0,RIDE.pull,dt)}
   lever+=((base==='ride'?.45:0)-lever)*ease(6,dt);let tx=p.x-Math.sin(p.a)*lever,tz=p.z-Math.cos(p.a)*lever;
   // on foot it comes after him a little late and comes to rest a little late; when he gets on or off, the place it looks at glides over instead of jumping. In the saddle it keeps up with him
   if(was!==null&&Math.hypot(tx-rx0,tz-rz0)<4&&!fp){const hold=was!==base||base==='foot'?1:rag?0:1-lever/.45;ox-=(tx-rx0)*hold;oz-=(tz-rz0)*hold}else ox=oz=ovx=ovz=0;was=base;rx0=tx;rz0=tz;
   if(ox||oz){const y=base==='foot'?11:6.5,e=Math.exp(-y*dt),jx=ovx+ox*y,jz=ovz+oz*y;ox=e*(ox+jx*dt);oz=e*(oz+jz*dt);ovx=e*(ovx-jx*y*dt);ovz=e*(ovz-jz*y*dt);for(let k=0;k<3&&view(tx+ox,tz+oz);k++){ox*=.5;oz*=.5}tx+=ox;tz+=oz}
   const lift=base==='ride'?1.3+p.air*(1-.12*fly):rag?.45+p.rag.y*.75:1.45+p.air*.6;
   const flat=base==='ride'?1.3:1.45;tall=tall===null||rag?flat:tall+(flat-tall)*ease(7,dt);const gyt=gy(tx,tz)+p.y+lift+(rag?0:tall-flat);if(y===null||Math.abs(gyt-y)>4){y=hs[0]=gyt;hs[1]=0}else if(base==='ride')y=glide(hs,gyt,RIDE.high,dt);else{y+=(gyt-y)*ease(rag?14:8,dt);hs[0]=y;hs[1]=0}
   // the small bike feels fast long before it is: its speed counts for more (fast, above)
   const slow=p.timeScale<.9,wantFov=open(58+21*fast+(base==='ride'?fly*4+(p.hill||0)*.55*fast/* down a hill the world opens up */:0))-(slow?7:0);
   // it looks into the bend: at once with the key, before the bicycle has leaned over, then as far as the bend is tight (the yaw above always comes a little late). And along the slope: from 3 m behind him to 9 m ahead, so that it knows of the hill before the wheels do
   {const on=base==='ride'&&!p.fakie&&!p.spun,v=Math.max(4,sp),go=clamp(sp/5,0,1),air=p.air>.3?.3:1;glide(gs,on?clamp((p.wish||0)*.19+9.81*Math.tan(clamp(p.bank||0,-.9,.9))/v*.38,-.5,.5)*go*air:0,RIDE.gaze,dt);
    const sx=-Math.sin(p.a),sz=-Math.cos(p.a);glide(ss,base==='ride'&&!(p.air>.3)?clamp((gy(p.x+sx*9,p.z+sz*9)-gy(p.x-sx*3,p.z-sz*3))/12,-.2,.2)*go:rag||base==='foot'?0:ss[0],RIDE.slope,dt)}fov=glide(fs,wantFov,slow?6:RIDE.fov,dt);
   const ph=rag?clamp(pitch+.1,-.1,1):clamp(pitch+.12+level*.025-.045*fast-.05*fly,-.3,1.25);
   // On steep descents the boom trails over higher ground. Lift above the parapets
   // to show the turn at the foot of the ramp, using the already smoothed grade.
   const ramp=ss[0]<-.05?Math.min((-ss[0]-.05)*6.5,.75)*Math.max(0,Math.cos(ya-yaw)):0;
   const max=(rag?3.4:DIST[level]+fast*.9+fly*1.5+pull)*Math.cos(ph),rise=Math.tan(ph),high=HIGH[level]-.16*fast+ss[0]*1.3+ramp;
   // ---- where is there room? a wall right behind sends the camera round to his side
   if(!fp&&(think-=dt)<=0){think=.08;const need=Math.min(2.1,max*.8);let best=-1,bd=0;
    for(let i=0;i<DODGE.length&&best<need;i++){const f=room(tx,tz,ya+DODGE[i],max,hidden>.6)+(Math.abs(DODGE[i]-wantD)<.01?.3:0);if(f>best){best=f;bd=DODGE[i]}}
    wantD=bd}
   dodge+=(wantD-dodge)*ease(Math.abs(wantD)>Math.abs(dodge)?7:2.2,dt);
   const a=ya+dodge,fx=-Math.sin(a),fz=-Math.cos(a),rx=-fz,rz=fx;
   const live=act&&!shot&&bone?action(dt,ya,sp,rag):false;api.lens=live?1:0;if(live)fov=fs[0]=tune.fov;else if(act&&fov>WIDEST)fov=fs[0]=WIDEST;
   if(live);else if(fp&&!rag){
    const hx=-Math.sin(ya),hz=-Math.cos(ya);pos.x=tx+hx*.12;pos.z=tz+hz*.12;pos.y=gy(pos.x,pos.z)+p.y+p.air+(base==='ride'?1.52:1.66);
    const t=pitch+.06;look.x=pos.x+hx*Math.cos(t)*5;look.z=pos.z+hz*Math.cos(t)*5;look.y=pos.y-Math.sin(t)*5;
    if(view(pos.x,pos.z)){pos.x-=hx*.35;pos.z-=hz*.35}}
   else{
    // a wall counts at once; a trunk only when it has been in the way for a while and he is slow, then the camera glides past it
    const wall=room(tx,tz,a,max),all=room(tx,tz,a,max,true);hidden=all<wall-.05&&sp<2?Math.min(1,hidden+dt):Math.max(0,hidden-dt*2);
    const free=hidden>.6?all:wall;dist+=(free-dist)*ease(free<dist?9:2.2,dt);const d=Math.min(dist,room(tx,tz,a,Math.max(max,dist),false,false)+.15);// the corner of a house beside the line of sight is approached gently, only a wall right behind stops the lens dead
    // over the right shoulder, unless that would put the lens into a wall
    let want=rag?0:SHOULDER[level]*Math.min(1,d/2);if(want&&room(tx+rx*(want+.2),tz+rz*(want+.2),a,d)<d-.35)want=0;shoulder+=(want-shoulder)*ease(4,dt);const sh=shoulder;
    pos.x=tx-fx*d+rx*sh;pos.z=tz-fz*d+rz*sh;pos.y=y+rise*d+high*Math.min(1,d/2);
    // room() lets a thin thing pass, and the corner of a car is thin; a car also drives up to the lens by itself. So the place itself is asked: near a driving car the lens goes in towards him in time, and it is never inside of anything
    {const vx=pos.x-tx,vz=pos.z-tz,l=Math.hypot(vx,vz)||1,ux=vx/l,uz=vz/l,shut=(k,m)=>{const x=tx+vx*k,z=tz+vz*k;return m?cars(x+ux*m,z+uz*m)||cars(x-uz*m,z+ux*m)||cars(x+uz*m,z-ux*m)||cars(x,z):view(x,z)},find=(k,m)=>{while(k>.12&&shut(k,m))k-=.15/l;return Math.max(.12,k)};
     const soft=find(1,.6);free_+=(soft-free_)*ease(soft<free_?10:2.2,dt);if(free_>.999)free_=1;free_=find(free_,0);if(free_<1){pos.x=tx+vx*free_;pos.z=tz+vz*free_;pos.y=y+rise*d*free_+high*Math.min(1,d*free_/2)}}
    // squeezed against a wall or a rail end the lens would sit inside the rider: past 1.3 m it climbs above him instead and looks down over his head
    {const q=1-Math.min(1,Math.hypot(pos.x-tx,pos.z-tz)/1.3);if(q>0)pos.y+=q*q*1.25}
    ahead+=((rag?0:Math.min(1.5,d*.45))-ahead)*ease(8,dt);look.x=tx+fx*ahead+rx*sh*.8;look.z=tz+fz*ahead+rz*sh*.8;look.y=y+(rag?0:.04)}
   if(fp||shot)path?.reset();else path?.move(pos,rx,rz,dt);
   pos.y=Math.max(pos.y,gy(pos.x,pos.z)+(rag?.55:.45));
   // the gaze turns the picture, never the place of the lens: it cannot push it into a wall. Looking aside or behind it fades
   if(!live){const c=Math.max(0,Math.cos(orbit+(api.back?Math.PI:0))),g=gs[0]*c*c,t=Math.atan(ss[0])*1.4*Math.cos(orbit+(api.back?Math.PI:0));
    if(g||t){const dx=look.x-pos.x,dz=look.z-pos.z,l=Math.hypot(dx,dz)||1e-6,e=clamp(Math.atan2(look.y-pos.y,l)+t,-1.4,1.4),C=Math.cos(g),S=Math.sin(g);look.x=pos.x+dx*C+dz*S;look.z=pos.z+dz*C-dx*S;look.y=pos.y+Math.tan(e)*l}}
   if(shot){shot.t-=dt;blend+=((shot.t>0?1:0)-blend)*ease(5,dt);
    if(shot.t<=0&&blend<.02){shot=null;blend=0}
    else{const k=blend*blend*(3-2*blend);pos.x+=(shot.x-pos.x)*k;pos.z+=(shot.z-pos.z)*k;pos.y+=(gy(shot.x,shot.z)+1.75-pos.y)*k;look.x+=(shot.mx-look.x)*k;look.z+=(shot.mz-look.z)*k;look.y+=(gy(shot.mx,shot.mz)+1.2-look.y)*k}}
   // leaves between the lens and him are sliced away: the near plane moves up to just behind him
   const gx=pos.x,gz=pos.z,dx=tx-gx,dz=tz-gz,D=Math.hypot(dx,dz),hc=pos.y-gy(gx,gz),ht=y-gy(tx,tz);let cut=false;
   if(!shot&&!fp)for(let k=0;k<.75&&!cut;k+=.09)cut=canopy(gx+dx*k,hc+(ht-hc)*k,gz+dz*k);
   let nr=cut?clamp(Math.hypot(D,hc-ht)-.8,.08,4):.08;
   // but never into the ground: on a slope the lower corners of the picture reach it first, and one would see the sky through the lawn
   if(nr>.08){let fx=look.x-pos.x,fy=look.y-pos.y,fz=look.z-pos.z;const l=Math.hypot(fx,fy,fz)||1,h=Math.hypot(fx,fz)||1e-6;fx/=l;fy/=l;fz/=l;const rx=-fz*l/h,rz=fx*l/h,t=Math.tan(fov*Math.PI/360)*1.06,w=t*cam.aspect,ux=-fx*fy*l/h,uy=h/l,uz=-fz*fy*l/h;
    const clear=n=>{for(const s of[-1,-.5,0,.5,1]){const x=pos.x+n*(fx-ux*t+rx*w*s),z=pos.z+n*(fz-uz*t+rz*w*s);if(pos.y+n*(fy-uy*t)<gy(x,z)+.2)return false}return true};while(nr>.08&&!clear(nr))nr=Math.max(.08,nr*.8)}
   near=nr>near?near+(nr-near)*ease(14,dt):nr;
   cam.position.set(pos.x,pos.y,pos.z);cam.up.set(0,1,0);cam.lookAt(look.x,look.y,look.z);
   kick=Math.max(0,kick-2*dt);const tr=Math.max(0,Math.max(p.trauma,kick)-.35),s=tr*tr*.035;// only a real crash is felt, brushing past people is not
   if(s){cam.rotateX(s*Math.sin(T*23));cam.rotateY(s*Math.sin(T*19+2))}
   if(live)roll=ar[2];else roll+=((base==='ride'&&!shot?(p.bank??p.lean)/* not the rocking of the bicycle under him, not the shaking bars */*(fp?.35:.06):0)-roll)*ease(5,dt);cam.rotateZ(roll);
   lurch*=Math.exp(-3.2*dt);glance+=(lurch-glance)*ease(16,dt);if(Math.abs(glance)>.01){cam.rotateY(-glance*.09);cam.rotateZ(-glance*.05)}
   if(Math.abs(cam.fov-fov)>.003||Math.abs(cam.near-near)>.02){cam.fov=fov;cam.near=near;cam.updateProjectionMatrix()}}};
 bus?.on('crash',e=>api.shake(Math.min(.6,(e.speed||0)*.07)));
 return api}
