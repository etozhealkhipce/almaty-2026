// Traffic simulation only: no rendering, runs in node for tests.
// Cars live in a ring round the player (RING in street/source.js) and take their roads from a source, so the map may be streamed.
//
// A car c, for everybody else: {live, id (new number every time the slot gets a new car), ty 0..5 (LEN, HW in street/source.js), x,z, ux,uz (forward), v (m/s along ux,uz),
//  vx,vz (true velocity, m/s, sideways motion included), tp (driver: calm, late, taxi, show, learner), brake, hold, haz (hazard lights),
//  sig (turn signal: -1 left, 1 right, 0 off), sigT (seconds since it was switched on)}.
// The object itself is a stable reference as long as c.live stays true and c.id does not change.
// c.ctl: somebody else drives it; it still counts as an obstacle. sim.rejoin(c) gives it back to the traffic.
import {rng} from './util.js';
import {createWorldSource,RING,LEN,HW,BUS} from './street/source.js';
export {LEN,HW,BUS};
/** the signal comes on this many metres (from the nose) before a corner */
export const SIGNAL=28;
export const PHASE=36,GO=14; // the lights: east-west 0-14 s, north-south 18-32 s, all red in between
const CIRC=[[-1.42,0,1.42],[-1.42,0,1.42],[-1.15,0,1.15],[-2.75,-.92,.92,2.75],[-2.1,-.7,.7,2.1],[-4.75,-2.4,0,2.4,4.75]],RAD=[.96,.99,.92,1.27,1.08,1.3],AXLE=[1.42,1.4,1.25,2.12,1.75,2.76],TYRE=[.36,.37,.325,.448,.36,.512];
/** v: speed, acc: how he pulls away, k: how close he follows, gap: metres left when standing, pat: seconds before he honks,
 *  lane: how readily he changes lanes, rt: reaction at green, amber: seconds of red he still takes, turn: likes corners */
export const TEMPER={
 calm:{v:1,acc:2.2,k:.8,gap:1.3,pat:9,lane:.35,rt:.7,amber:0,turn:.16},
 late:{v:1.25,acc:3.1,k:1.05,gap:1,pat:1.6,lane:1,rt:.1,amber:1.6,turn:.16},
 taxi:{v:1.08,acc:2.7,k:.95,gap:1.1,pat:3.5,lane:.7,rt:.35,amber:.8,turn:.3},
 show:{v:1.42,acc:4.2,k:1.1,gap:1,pat:2.6,lane:1,rt:.05,amber:1.2,turn:.22},
 learner:{v:.6,acc:1.2,k:.6,gap:2.4,pat:60,lane:0,rt:2.2,amber:0,turn:.12}};
/** the day of the streets: [hour, share of the cars, rush]. rush 0 … 1: they keep to the big streets and crawl */
const DAY=[[0,.2,0],[4,.12,0],[6,.35,0],[7,.75,.3],[8,1.3,1],[9,1.3,1],[10,.9,.2],[12,.85,0],[16,.9,.2],[17,1.3,1],[19,1.3,1],[20.5,.85,0],[22,.5,0],[23,.25,0],[24,.2,0]];
export function dayOf(h){h=(h%24+24)%24;let i=1;while(DAY[i][0]<h)i++;const a=DAY[i-1],b=DAY[i],t=(h-a[0])/(b[0]-a[0]),k=t*t*(3-2*t);return{share:a[1]+(b[1]-a[1])*k,rush:a[2]+(b[2]-a[2])*k}}
const ME={me:true,v:0,on:false,x:0,z:0,fx:0,fz:-1};// the rider in the list of obstacles

export function createSim(W,at,{count=64,seed=31,yards=110,source=null}={}){
 const R=rng(seed+4),src=source||createWorldSource(W,at,{seed,yards}),parked=src.parked,cars=[],near=[],tmp=[];
 const pickType=()=>{const q=R();return q<.36?0:q<.6?1:q<.73?2:q<.9?4:q<.95?3:5};
 const pickTemper=ty=>{if(BUS[ty])return'calm';const q=R();if(ty===4)return q<.65?'calm':'late';return q<.4?'calm':q<.6?'late':q<.8?'taxi':q<.89?(ty===2?'late':'show'):'learner'};
 let uid=0,want=0,scan=0,spawnT=0,rush=0,big=0,full=false,hour=null;const centre={x:src.start?.x??-45,z:src.start?.z??10};
 const blank=(i,ty)=>({pit:0,pv:0,rol:0,rv:0,st:0,off:0,ow:0,yaw:0,push:0,want:0,ty,i,id:0,x:1e6,z:1e6,ux:1,uz:0,v:0,vx:0,vz:0,vm:10,tp:'calm',wheel:R()*6,fade:0,live:false,ctl:null,hold:false,haz:false,rush:0,yield:0,dw:0,stuck:0,wait:0,rt:0,pass:null,lead:null,gap:0,P:null,S:null,segs:null,bs:null,rl:null,rd:0,end:false,d:0,si:0,think:0,honk:0,fear:0,stall:0,tx:0,red:false,brake:false,bt:0,evade:0,turns:[],turn:0,sig:0,sigT:0,sigK:0,weave:0,skid:0,gone:false,bn:0,flee:0,broken:0,lv:null,plate:0,seen:-1,kind:undefined,look:undefined,livery:0,dirt:0,paint:undefined});

 // ---------- routes: a car's way as one polyline with 1 m steps [x,z,ux,uz,limit], lengthened as it drives ----------
 const push=(c,L,a,b)=>{const P=c.P;if(b<=a)return;c.segs.push({L,p0:P.length,k0:a,p1:P.length+b-a});
  for(const j of L.J){if(!j.lit)continue;const sd=j.d-j.half-6.2;if(sd>a&&sd<=b)c.S.push({d:P.length+sd-a,out:P.length+j.d+j.half+4-a,ew:j.ew,x:j.x,z:j.z})}
  for(let k=a;k<b;k++)P.push(L.pts[k])};
 function advance(c){const L=c.rl,d=c.rd,P=c.P;let q=null;for(const j of L.J)if(j.d-j.half-7>=d+3){q=j;break}
  // the lane ends: on into the next piece of the same street, if the source has cut it (L.next = {lane,k})
  if(!q){push(c,L,d,L.pts.length-1);if(L.next&&L.next.lane!==L){c.rl=L.next.lane;c.rd=L.next.k}else c.end=true;return}
  const dead=L.pts.length-q.d<18;let tg=null;if(dead||!BUS[c.ty]&&L.outer&&R()<TEMPER[c.tp].turn)tg=q.right||(dead?q.left:null);
  if(!tg){const e=Math.min(L.pts.length-1,Math.ceil(q.d+q.half+5));push(c,L,d,e);c.rd=e;if(e>=L.pts.length-1)c.end=true;return}
  const end=Math.max(d,Math.round(q.d-q.half-1.5));push(c,L,d,end);
  // the corner is where the two lane lines cross
  const a=L.pts[end],k=Math.min(tg.lane.pts.length-2,Math.round(tg.k+L.w/2+2.5)),b=tg.lane.pts[k],den=a[2]*b[3]-a[3]*b[2]||1,u=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/den,cx=a[0]+a[2]*u,cz=a[1]+a[3]*u;const w=a[2]*b[3]-a[3]*b[2],turn={a:P.length,b:0,s:w>0?1:-1};let px=a[0],pz=a[1],acc=0;
  for(let i=1;i<=80;i++){const t=i/80,m=1-t,x=m*m*a[0]+2*m*t*cx+t*t*b[0],z=m*m*a[1]+2*m*t*cz+t*t*b[1],s=Math.hypot(x-px,z-pz);acc+=s;if(acc>=1){acc-=1;const l=s||1;P.push([x,z,(x-px)/l,(z-pz)/l,4.6])}px=x;pz=z}
  turn.b=P.length;c.turns.push(turn);c.rl=tg.lane;c.rd=k}
 const extend=(c,need)=>{for(let n=0;n<12&&!c.end&&c.P.length-c.d<need;n++)advance(c)};
 const stops=c=>{const b=[];if(!BUS[c.ty])return b;for(const[x,z,ux,uz]of src.busStops||[]){let m=1e9,n=0;for(let i=c.d|0;i<c.P.length;i++){const p=c.P[i],d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;n=i}}if(m<4.8&&c.P[n][2]*ux+c.P[n][3]*uz>.7)b.push(n)}return b.sort((p,q)=>p-q)};
 /** a fresh route from index k of lane L, with a few metres of it behind the car */
 function onLane(c,L,k){const a=Math.max(0,k-6);c.P=[];c.S=[];c.segs=[];c.turns=[];c.si=0;c.end=false;c.rl=L;c.rd=a;c.d=k-a;extend(c,170);c.bs=stops(c);c.bn=c.P.length}
 function trim(c){const n=180;c.P.splice(0,n);c.d-=n;c.bn-=n;for(const s of c.S){s.d-=n;s.out-=n}c.S=c.S.filter(s=>s.out>0);c.si=0;for(const s of c.segs){s.p0-=n;s.p1-=n}c.segs=c.segs.filter(s=>s.p1>0);for(const t of c.turns){t.a-=n;t.b-=n}if(c.pass)c.pass.to-=n;for(let i=0;i<c.bs.length;i++)c.bs[i]-=n;}
 /** the turn signal: for the next corner from SIGNAL metres before it until the car is round, else for a shift to the side (another lane, round an obstacle, past the rider).
  *  Once on it stays for a moment, so that it blinks and does not flicker. A swerve at the last moment and a drunken line have no signal */
 function signal(c,dt){while(c.turns.length&&c.d>c.turns[0].b)c.turns.shift();const t=c.turns[0],side=c.want-c.off;let s=0;
  if(t&&t.a-c.d-LEN[c.ty]/2<SIGNAL){s=t.s;c.sigK=0}else if(!c.weave&&!(c.evade>0)&&!(c.dw>0)&&Math.abs(side)>(c.sig===Math.sign(side)?.2:.7)){s=Math.sign(side);c.sigK=1}else if(c.sigK>0){c.sigK-=dt;s=c.sig}
  c.sigT=s&&s===c.sig?c.sigT+dt:0;c.sig=s}
 const segOf=c=>{for(const s of c.segs)if(c.d>=s.p0&&c.d<s.p1)return s;return null};

 // ---------- where the car stands ----------
 const O=new Map(),used=[],ck=(i,j)=>i*8192+j;
 const put=(x,z,r,c)=>{const k=ck(Math.floor(x/12),Math.floor(z/12));let a=O.get(k);if(!a){if(O.size>4000)O.clear();O.set(k,a=[])}if(!a.length)used.push(a);a.push(x,z,r,c)};
 const A=[0,0],B_=[0,0],pt=(P,e,o)=>{const n=P.length-1;if(e<=0||e>=n){const m=e<=0?0:n,p=P[m];o[0]=p[0]+p[2]*(e-m);o[1]=p[1]+p[3]*(e-m);return}const i=e|0,f=e-i,a=P[i],b=P[i+1];o[0]=a[0]+(b[0]-a[0])*f;o[1]=a[1]+(b[1]-a[1])*f};
 function place(c){// the body follows the chord between its axles
  const h=AXLE[c.ty];pt(c.P,c.d+h,A);pt(c.P,c.d-h,B_);const l=Math.hypot(A[0]-B_[0],A[1]-B_[1])||1;c.ux=(A[0]-B_[0])/l;c.uz=(A[1]-B_[1])/l;c.x=(A[0]+B_[0])/2;c.z=(A[1]+B_[1])/2;
  // a car beside its line, and turned a little by the way it moves sideways
  if(c.off){c.x-=c.uz*c.off;c.z+=c.ux*c.off}const k=(c.ow?Math.atan2(c.ow,Math.max(c.v,3)):0)+c.yaw;if(k){const cs=Math.cos(k),sn=Math.sin(k),ux=c.ux;c.ux=ux*cs-c.uz*sn;c.uz=ux*sn+c.uz*cs}}
 /** slide the line position and the offset so that the car is where (x,z) is: only the line under it is another one */
 const settle=(c,x,z)=>{for(let n=0;n<2;n++){pt(c.P,c.d,A);const p=c.P[Math.min(c.P.length-1,Math.max(0,c.d|0))];c.d+=(x-A[0])*p[2]+(z-A[1])*p[3];if(n)c.off=-(x-A[0])*p[3]+(z-A[1])*p[2]}};
 /* body on its springs: pitch + nose up, roll + right side up, st = front wheels, + to the left */
 const spring=(c,dt,acc,w)=>{const h=Math.min(dt,.033),tp=Math.max(-.05,Math.min(.03,acc*.0042)),tr=Math.max(-.055,Math.min(.055,-c.v*w*.0075));
  c.pv+=((tp-c.pit)*95-c.pv*6.5)*h;c.pit+=c.pv*h;c.rv+=((tr-c.rol)*80-c.rv*5.5)*h;c.rol+=c.rv*h;
  const st=c.v>.6?Math.max(-.6,Math.min(.6,Math.atan(2.7*w/c.v))):c.st;c.st+=(st-c.st)*(1-Math.exp(-dt*10))};
 const rocking=new Set();
 /** something ran into the car: (dx,dz) = the way it was going, v its speed. The car rocks; one that is driven is shoved aside and brakes */
 const kick=(c,dx,dz,v)=>{const k=Math.min(1,Math.abs(v)/6)*(BUS[c.ty]?.25:c.ty===4?.6:1),side=-dx*c.uz+dz*c.ux,along=dx*c.ux+dz*c.uz;c.rv+=(side||.4)*1.1*k;c.pv-=along*.55*k;
  if(!c.P&&!c.ctl)rocking.add(c);else{c.push=Math.max(-1.6,Math.min(1.6,c.push+side*Math.min(1.5,Math.abs(v)*.16)*(BUS[c.ty]?.2:1)));if(Math.abs(v)>2)c.fear=Math.max(c.fear,1.1+Math.min(1.4,Math.abs(v)*.12))}};

 // ---------- is there room? off = metres right of the car's line ----------
 const road=(c,off,to)=>{const hw=HW[c.ty]+.1,o=off-c.off,edge=segOf(c)?.L.edge;if(off+hw>edge)return false;for(let a=2;a<=to;a+=3){const x=c.x+c.ux*a-c.uz*o,z=c.z+c.uz*a+c.ux*o;if(at(x-c.uz*hw,z+c.ux*hw)!==1||at(x+c.uz*hw,z-c.ux*hw)!==1)return false}return true};
 /** the strip at `off` is free from `back` metres behind to `fwd` ahead, counting what will have come there within t seconds */
 const strip=(c,off,back,fwd,t,skip)=>{const hw=HW[c.ty],hl=LEN[c.ty]/2;
  for(const o of cars){if(o===c||o===skip||!o.live)continue;const ex=o.x-c.x,ez=o.z-c.z;if(ex>90||ex<-90||ez>90||ez<-90)continue;const l=-ex*c.uz+ez*c.ux+c.off;if(Math.abs(l-off)>hw+HW[o.ty]+.3)continue;
   const a=ex*c.ux+ez*c.uz,r=(o.v*(o.ux*c.ux+o.uz*c.uz)-c.v)*t,ho=LEN[o.ty]/2,lo=Math.min(a,a+r)-ho-hl,hi=Math.max(a,a+r)+ho+hl;if(hi>-back&&lo<fwd)return false}
  for(const o of parked){const ex=o.x-c.x,ez=o.z-c.z;if(ex>45||ex<-45||ez>45||ez<-45)continue;const a=ex*c.ux+ez*c.uz,l=-ex*c.uz+ez*c.ux+c.off;if(a>-back-3&&a<fwd+3&&Math.abs(l-off)<hw+HW[o.ty]+.2)return false}
  if(ME.on&&skip!==ME){const ex=ME.x-c.x,ez=ME.z-c.z,a=ex*c.ux+ez*c.uz,l=-ex*c.uz+ez*c.ux+c.off;if(a>-back-hl&&a<fwd+hl&&Math.abs(l-off)<hw+.7)return false}
  return true};
 /** a metre or so to the side to get past the rider; at the last moment it is a real swerve */
 const dodge=c=>{if(!ME.on||c.v<2||c.hold||BUS[c.ty])return 0;const dx=ME.x-c.x,dz=ME.z-c.z;if(dx>24||dx<-24||dz>24||dz<-24)return 0;const al=dx*c.ux+dz*c.uz,lat=-dx*c.uz+dz*c.ux+c.off;
  if(al<2.6||al>22||Math.abs(lat)>1.75)return 0;const late=c.lead===ME&&al-LEN[c.ty]/2<c.v*c.v/14+1;if(Math.abs(lat)<.45&&!late)return 0;
  const w=Math.max(-1.4,Math.min(1,lat-(Math.sign(lat)||1)*1.95));if(!road(c,w,al+4)||!strip(c,w,4,al+8,1.2,ME))return 0;if(late)c.evade=.4;return w};

 // ---------- lanes and overtaking ----------
 function change(c,L){const s=segOf(c),k0=(s.k0+c.d-s.p0)|0;let bk=-1,bd=1e9;for(let k=Math.max(0,k0-30);k<Math.min(L.pts.length,k0+30);k++){const p=L.pts[k],d=Math.hypot(p[0]-c.x,p[1]-c.z);if(d<bd){bd=d;bk=k}}
  if(bk<8||bd>L.lw*1.7||!L.next&&L.pts.length-bk<45)return false;onLane(c,L,bk);settle(c,c.x,c.z);c.want=0;c.pass=null;return true}
 const standing=o=>o===ME?ME.v<1:o.hold||o.dw>0||o.haz||o.stall>0||o.ctl&&o.v<1;
 function think(c,tp){const o=c.lead;if(!o||c.pass||c.hold||BUS[c.ty]||c.dw>0||Math.abs(c.off-c.want)>.4)return;
  const still=standing(o),slow=o.v<c.vm*.72,g=c.gap;if(!still&&(!slow||g>22||c.red||R()>tp.lane*.5))return;if(still&&g>14)return;
  const s=segOf(c);if(!s)return;const q=c.S[c.si],toLine=q?q.d-c.d:1e9,left=s.p1-c.d;
  if(toLine>24+c.v&&left>45)for(const L of[s.L.left,s.L.right]){if(!L)continue;const off=L===s.L.left?-L.lw:L.lw;if(road(c,off,14)&&strip(c,off,7,Math.max(9,c.v*1.2),1.6)&&change(c,L))return}
  // round something that stands in the way, over the line if nobody is coming
  if(!still&&!(o===ME&&c.wait>1.2)||left<14)return;const dx=o.x-c.x,dz=o.z-c.z,al=dx*c.ux+dz*c.uz,lat=-dx*c.uz+dz*c.ux+c.off,ho=o===ME?.6:LEN[o.ty]/2,wo=o===ME?.6:HW[o.ty],end=al+ho+LEN[c.ty]/2+2;if(toLine<end+4)return;
  for(const e of[-1,1]){const w=lat+e*(wo+HW[c.ty]+.5);if(Math.abs(w)>4.2||Math.abs(w-c.off)>4.4||!road(c,w,end)||!strip(c,w,3,end+4,(end+6)/5,o))continue;c.pass={to:c.d+end,off:w};c.wait=0;return}}

 // ---------- coming and going ----------
 const crowded=(c,r)=>{for(const o of cars)if(o!==c&&o.live){
  const dx=o.x-c.x,dz=o.z-c.z;if(Math.hypot(dx,dz)<r+(BUS[o.ty]?5:0)+(BUS[c.ty]?5:0))return true;
  // The short queue spacing is for adjacent lanes. At a crossing it can put a van across another bonnet.
  if(r<5&&Math.abs(dx)<7&&Math.abs(dz)<7&&overlap(c,o,-.25))return true;
 }return false};
 const fits=(ty,L)=>!BUS[ty]||L.w>12&&L.outer&&!L.s?.park&&(L.to||!!L.next||L.pts.length>160);// the lanes of the city have no `to`
 function fresh(c,L,k,{v=7,fade=0,tp,room=14}={}){if(k<8||!L.next&&L.pts.length-k<40)return false;c.tp=tp||pickTemper(c.ty);onLane(c,L,k);
  Object.assign(c,{v,off:0,ow:0,yaw:0,push:0,want:0,pit:0,pv:0,rol:0,rv:0,st:0,pass:null,lead:null,hold:false,haz:false,rush:0,yield:0,dw:0,stuck:0,wait:0,rt:0,fear:0,stall:0,honk:0,ctl:null,evade:0,red:false,sig:0,sigT:0,sigK:0,flee:0,broken:0,weave:0,think:R(),tx:12+R()*30,fade,gone:false});
  place(c);if(crowded(c,room)||(!v&&c.ux*L.pts[k][2]+c.uz*L.pts[k][3]<.95)){c.live=false;c.x=c.z=1e6;return false}c.vm=(10.8+R()*3.8)*TEMPER[c.tp].v;c.live=true;c.id=++uid;c.vx=c.ux*v;c.vz=c.uz*v;return true}
 // places on the lanes round the player, one every 12 m: where a car may appear
 const canL=[],canK=[],JUMP=60,CLEAR=12;
 function look(f){const r=RING.car[1];src.lanes(f.x,f.z,r,near);canL.length=canK.length=0;let m=0,wide=0;for(const L of near)for(let k=8;k<L.pts.length-(L.next?8:45);k+=12){const p=L.pts[k];if(Math.abs(p[0]-f.x)<r&&Math.hypot(p[0]-f.x,p[1]-f.z)<r){m+=12;if(L.w>=10)wide++;canL.push(L);canK.push(k)}}const day=sim.hour===null?{share:1,rush:0}:dayOf(sim.hour);rush=day.rush;big=wide>canL.length*.2?rush:0;want=Math.min(count,Math.round(Math.min(count,m/30*sim.density*(sim.wxDensity||1))*day.share))}
 function spawn(c,f,lo,hi,fade,tries=6){const easy=tries;tries+=Math.round(12*rush);/* the first tries of the rush hour are choosy: big streets, close by */for(let t=0;t<tries&&canL.length;t++){const eager=t<tries-easy;const i=R()*canL.length|0,L=canL[i],k=canK[i]+(R()*8|0);if(!fits(c.ty,L)||L.w<10&&R()<(eager?.55+.35*big:.55))continue;const p=L.pts[k],dx=f.x-p[0],dz=f.z-p[1],d=Math.hypot(dx,dz);if(d<lo||d>hi||eager&&d>(lo<60?95:150)&&R()<.8)continue;
   if(lo>60&&R()<.7&&dx*p[2]+dz*p[3]<0)continue;// most of them come towards him
   if(L.J.some(j=>Math.abs(j.d-k)<j.half+14))continue;if(fresh(c,L,k,{fade,room:lo<60?14-5*rush:14}))return true}return false}
 /** rush hour: rows that already stand at the red lights round him, n cars at the most */
 function queues(n){let m=0;const L0=new Set();canL.forEach((L,i)=>{const p=L.pts[canK[i]];if(L.w>=10&&Math.hypot(p[0]-centre.x,p[1]-centre.z)<150)L0.add(L)});
  for(const L of L0)for(const j of L.J){if(!j.lit||sim.go(j.ew))continue;let k=j.d-j.half-6.7;for(let i=1+Math.round(R()*3*rush);i>0&&m<n;i--){const c=cars.find(c=>!c.live&&!BUS[c.ty]);if(!c)return m;const h=LEN[c.ty]/2,at=Math.floor(k-h),p=L.pts[at];
    if(!p||Math.hypot(p[0]-centre.x,p[1]-centre.z)<CLEAR||Math.hypot(p[0]-centre.x,p[1]-centre.z)>170||L.J.some(o=>o!==j&&Math.abs(o.d-at)<o.half+h+2)||!fresh(c,L,at,{v:0,fade:1,room:2.9}))break;m++;k=at-h-1.4-R()*1.2}}
  return m}
 /** the picture was cut: he was set down elsewhere or the clock was moved. The street is laid out anew in one go, as at the start, near him too; what already drives here stays */
 function relay(){look(centre);scan=1;let live=0;for(const c of cars){if(!c.live||!c.P||c.ctl)continue;const d=Math.hypot(c.x-centre.x,c.z-centre.z);if(d>RING.car[1]||d<CLEAR||live>=want)drop(c);else live++}
  if(rush>.3)live+=queues(want*.5-live);
  const close=big>.3?Math.round(want*.45):0;/* on a big street at rush hour put almost half of them where he can see the stream */
  for(const c of cars){if(live>=close)break;if(!c.live&&spawn(c,centre,CLEAR+(BUS[c.ty]?5:0),170,1,40))live++}
  for(const c of cars){if(live>=want)break;if(!c.live&&spawn(c,centre,CLEAR+(BUS[c.ty]?5:0),RING.car[1],1,40))live++}}
 /** a slot for somebody who needs a car here: a free one, else the farthest car, if nobody can see it go */
 const slot=(ty=-1)=>{let b=null,bd=85;for(let i=0;i<count;i++){const c=cars[i];if(ty>=0?c.ty!==ty:c.ty>2)continue;if(!c.live)return c;const d=Math.hypot(c.x-centre.x,c.z-centre.z);if(d>bd&&!c.ctl&&!c.hold){bd=d;b=c}}return b};
 const putCar=(L,k,o={})=>{const c=slot(o.ty);if(!c)return null;c.live=false;return fresh(c,L,k,{room:6.6,...o})?c:null};
 /** the lane point nearest to (x,z), or null: {L,k,d}; (ux,uz) = only lanes that go that way */
 const nearest=(x,z,r=12,ux=0,uz=0)=>{let best=null,bd=r;for(const L of src.lanes(x,z,r,tmp))for(let k=0;k<L.pts.length;k+=2){const p=L.pts[k],d=Math.hypot(p[0]-x,p[1]-z);if(d<bd&&(!ux&&!uz||p[2]*ux+p[3]*uz>.55)){bd=d;best={L,k,d}}}return best};
 /** back into the traffic from wherever somebody else drove it: true when it is on a lane again */
 const rejoin=c=>{const q=nearest(c.x,c.z,4.8,c.ux,c.uz);if(!q||q.k<8||!q.L.next&&q.L.pts.length-q.k<45)return false;onLane(c,q.L,q.k);settle(c,c.x,c.z);const p=c.P[c.d|0];
  c.yaw=Math.atan2(p[2]*c.uz-p[3]*c.ux,p[2]*c.ux+p[3]*c.uz);c.ctl=null;c.hold=false;c.want=0;c.ow=0;c.pass=null;c.stuck=0;return true};
 const drop=c=>{Object.assign(c,{live:false,x:1e6,z:1e6,vx:0,vz:0,v:0,ctl:null,hold:false,haz:false,sig:0,fade:0})};
 const none=()=>{};
 const sim={obstacles:[],spring,kick,rocking,extra:src.extra||[],lit:src.lit,cars,parked,source:src,st:src.st||[],lanes:src.all||near,T:0,density:1,/* hour of the day, from the weather; null = no time of day */hour:null,jams:[],
  /** what the street module listens to: honk(c,why 'me'|'queue'|'front'), bump(c,speed) it ran into the rider, screech(c), stall(c), halt(c) a taxi stopped where it liked */
  on:{honk:none,bump:none,screech:none,stall:none,halt:none},
  /** the rider's bell: cars going the same way up to 14 m ahead ease off for a moment (f = rider's forward) */
  heed(x,z,fx,fz){for(const c of cars){if(!c.live||c.hold||c.ctl||c.v<1.5)continue;const dx=c.x-x,dz=c.z-z,fw=dx*fx+dz*fz;if(fw<2||fw>14||Math.abs(dx*fz-dz*fx)>3.2||c.ux*fx+c.uz*fz<.6)continue;c.yield=Math.max(c.yield,1.1)}},
  putCar,slot,nearest,rejoin,drop,near,place,get want(){return want},
  phase:()=>sim.T%PHASE,go:ew=>{const p=sim.T%PHASE;return ew?p<GO:p>=18&&p<18+GO},left:ew=>{const p=sim.T%PHASE;return ew?GO-p:18+GO-p}};
 const since=ew=>{const p=sim.T%PHASE;return ew?p-GO:(p+PHASE-32)%PHASE};// seconds since that side turned red
 /** the last word: the step from (x0,z0) has brought it closer to a car it now stands in. Merging lanes and full crossings get this far */
 const touches=(c,x0,z0)=>{for(let i=0;i<cars.length;i++){const o=cars[i];if(o===c||!o.live)continue;const ex=o.x-c.x,ez=o.z-c.z;if(ex>13||ex<-13||ez>13||ez<-13)continue;if(ex*ex+ez*ez<(o.x-x0)**2+(o.z-z0)**2-1e-9&&overlap(c,o,.03)&&!(src.apart&&src.apart(o,c)))return true}return false};

 function drive(c,dt,far){
  c.lv=src.level?src.level(c):null;/* height of its street where streets lie over each other, else null */
  if(c.flee>0)c.flee-=dt;const tp=TEMPER[c.tp],half=LEN[c.ty]/2,look=Math.min(46,c.v*c.v/6.5+half+7),own=HW[c.ty]+.16;let gap=1e9,red=false,lead=null;
  if(!c.end&&c.P.length-c.d<130){extend(c,170);if(BUS[c.ty])c.bs=stops(c)}if(c.d>300)trim(c);
  // ---- what is in the way, along the line it is about to take
  const P=c.P,n=P.length-1;
  scan:for(let s=half*.6;s<look;s+=1.1){const e=c.d+s;let x,z,px,pz;if(e>=n){const p=P[n];x=p[0]+p[2]*(e-n);z=p[1]+p[3]*(e-n);px=p[2];pz=p[3]}else{const i=e|0,f=e-i,a=P[i],b=P[i+1];x=a[0]+(b[0]-a[0])*f;z=a[1]+(b[1]-a[1])*f;px=a[2];pz=a[3]}
   const m=s*.3,o=c.off+Math.max(-m,Math.min(m,c.want-c.off));if(o){x-=pz*o;z+=px*o}
   const i1=Math.floor((x+2.6)/12),j1=Math.floor((z+2.6)/12);for(let i=Math.floor((x-2.6)/12);i<=i1;i++)for(let j=Math.floor((z-2.6)/12);j<=j1;j++){const a=O.get(ck(i,j));if(a)for(let k=0;k<a.length;k+=4){if(a[k+3]===c)continue;const dx=a[k]-x,dz=a[k+1]-z,r=a[k+2]+own;if(dx*dx+dz*dz<r*r){if(src.apart&&src.apart(a[k+3],c,a[k+3]===ME))continue;// what is already behind the nose does not count
      if((a[k]-c.x)*c.ux+(a[k+1]-c.z)*c.uz<half*.3)continue;gap=s-half-.4;lead=a[k+3];break scan}}}}
  // ---- lights
  while(c.si<c.S.length&&c.S[c.si].d<c.d+half-.8)c.si++;const q=c.S[c.si];if(q&&!(c.flee>0)){const dd=q.d-c.d-half;if(dd<45){const go=sim.go(q.ew);let hold=!go||(sim.left(q.ew)<1.6&&dd>c.v*c.v/9);
    if(!go&&tp.amber&&c.v>4&&since(q.ew)<tp.amber&&dd<c.v*1.1)hold=false;
    if(c.red&&!hold&&dd<14&&c.v<.6&&!c.rt){c.rt=tp.rt*(.5+R());if(c.tp==='learner'&&R()<.4){c.stall=3.5+R()*3;sim.on.stall(c)}}
    if(!hold&&dd<8){// keep the junction clear: enter only if there is room beyond it
     const e=P[Math.min(n,Math.round(q.out+half+1))];for(const o of cars)if(o!==c&&o.live&&o.v<1.6&&Math.hypot(o.x-e[0],o.z-e[1])<half+LEN[o.ty]/2+1.2&&o.ux*e[2]+o.uz*e[3]>.3){hold=true;break}}
    if(hold&&(dd>c.v*c.v/15-.6)){if(dd<gap){gap=dd;lead=null}red=true}}}
  while(c.bs.length&&c.bs[0]<c.d-3)c.bs.shift();if(c.bs.length&&c.dw<=0){const dd=c.bs[0]-c.d;if(dd<28&&dd<gap){gap=dd+1;if(c.v<.25&&dd<1.6){c.dw=7;c.bs.shift()}}}
  c.gap=gap;c.lead=lead;c.red=red;
  // ---- how fast
  let vm=(c.rush||c.vm*(1-.22*rush))*(sim.wx||1);if(c.flee>0){vm=Math.max(vm,12);c.rt=c.dw=0}else for(const j of sim.jams)if(Math.hypot(c.x-j.x,c.z-j.z)<j.r)vm=Math.min(vm,j.v);
  let vt=Math.min(vm,Math.max(0,(gap-tp.gap)*tp.k));if(c.dw>0){c.dw-=dt;vt=0;if(c.dw<=0)c.haz=false}
  if(c.rt>0){c.rt=Math.max(0,c.rt-dt);vt=0}if(c.stall>0){c.stall-=dt;vt=0}
  // hit or frightened, he stands on the brake. The street module stops a car (hold) or makes it give way to a siren
  if(c.fear>0){c.fear-=dt;vt=0}if(c.hold)vt=0;if(c.yield>0){c.yield-=dt;vt=Math.min(vt,1.5)}
  for(let k=0;k<16;k+=2){const p=P[Math.min(n,(c.d+k)|0)];vt=Math.min(vt,Math.sqrt(p[4]*p[4]+4.4*k))}
  // a taxi stops where it likes: by the kerb, in the second row, wherever a hand went up
  if(c.tp==='taxi'&&!far&&(c.tx-=dt)<0){c.tx=1.5;const s=segOf(c);if(s&&s.L.outer&&c.v>2&&c.dw<=0&&!c.pass&&gap>20&&s.p1-c.d>30&&!(q&&q.d-c.d<34)&&Math.hypot(c.x-centre.x,c.z-centre.z)<130){c.tx=30+R()*45;c.dw=5+R()*7;c.haz=true;sim.on.halt(c)}}
  const v0=c.v,u0=c.ux,u1=c.uz,x0=c.x,z0=c.z,d0=c.d,dv=vt-c.v,hard=gap<2||c.hold||c.fear>0||lead===ME&&gap<c.v*c.v/15;
  c.v=Math.max(0,c.v+Math.max((hard?-13:-7.5)*dt,Math.min((c.flee>0?4.5:tp.acc)*dt,dv)));if(gap<.25)c.v=0;
  if(hard&&v0>7&&dv<-3){if(!c.skid){c.skid=1;sim.on.screech(c)}}else if(c.v<2)c.skid=0;
  c.bt=dv<-.35||c.v<.25?.35:Math.max(0,c.bt-dt);c.brake=c.bt>0;
  // ---- never on into the rider: it stops against him, whatever he did
  let mv=c.v*dt;if(ME.on&&Math.abs(ME.x-c.x)<9&&Math.abs(ME.z-c.z)<9&&!(src.apart&&src.apart(ME,c,true)))for(let k=-1;k<2;k+=2){const dx=ME.x+ME.fx*.6*k-c.x,dz=ME.z+ME.fz*.6*k-c.z,al=dx*c.ux+dz*c.uz,lat=Math.abs(-dx*c.uz+dz*c.ux);
   if(lat<HW[c.ty]+.32&&al>half-.5&&al-mv<half+.34&&ME.v*(ME.fx*c.ux+ME.fz*c.uz)<c.v+1/* he is not leaving it behind */){if(c.v>.8)sim.on.bump(c,c.v);mv=Math.min(mv,Math.max(0,al-half-.34));c.v=0;c.fear=Math.max(c.fear,1)}}
  c.stuck=c.v<.3&&!red&&c.dw<=0&&!c.hold?c.stuck+dt:0;c.d+=mv;c.wheel=(c.wheel+mv/TYRE[c.ty])%6.283185;
  // ---- patience
  if(c.v<1&&lead&&!red&&!c.hold&&c.dw<=0&&c.fear<=0){c.wait+=dt;if(c.wait>tp.pat&&(c.honk-=dt)<0){c.honk=1.4+R()*tp.pat*.8;sim.on.honk(c,lead===ME?'me':lead.red||lead.lead?'queue':'front')}}else if(c.v>2)c.wait=0;
  if((c.think-=dt)<0){c.think=.35+R()*.3;think(c,tp)}
  // ---- sideways
  if(c.pass&&c.d>c.pass.to)c.pass=null;if(c.evade>0)c.evade-=dt;
  const o0=c.off;c.want=c.pass?c.pass.off:far?0:dodge(c);if(c.weave&&!c.want&&road(c,Math.sin(sim.T*2)*c.weave,8))c.want=Math.sin(sim.T*2)*c.weave;if(c.dw>0&&c.haz&&!c.pass)c.want=Math.max(c.want,.35);
  signal(c,dt);const quick=c.evade>0,step=(quick?3.4:1.8)*Math.min(1,(c.v+(c.pass?.5:0))/(quick?6:4.5))*dt;c.off+=Math.max(-step,Math.min(step,c.want-c.off));
  if(c.push){c.off+=c.push*dt;c.push*=Math.exp(-dt*4);if(Math.abs(c.push)<.02)c.push=0}if(Math.abs(c.off)<1e-3&&!c.want)c.off=0;c.ow=dt>0?(c.off-o0)/dt:0;if(c.yaw){c.yaw*=Math.exp(-dt*(.4+c.v*.5));if(Math.abs(c.yaw)<.002)c.yaw=0}
  // ---- off the stage: too far away, at the end of the world, or hopelessly stuck where it hardly matters
  const dist=Math.hypot(c.x-centre.x,c.z-centre.z);c.gone=!c.hold&&(dist>RING.car[2]-(full?60*rush:0)||c.stuck>32&&dist>40||c.stuck>75);
  const m=P.length;c.fade=c.gone?c.fade-dt*.8:Math.min(1,c.fade+dt*1.1,c.end?Math.max(0,(m-6-c.d)/9):1);if(c.end&&c.d>m-6||c.gone&&c.fade<=0){drop(c);return}
  place(c);if(touches(c,x0,z0)){if(c.stuck>8&&c.stuck<32&&!lead&&dist>40)c.stuck=33;/* two that block each other for good: one of them fades out */c.d=d0;c.off=o0;c.v=c.ow=c.push=0;place(c)}if(dt>0){c.vx=(c.x-x0)/dt;c.vz=(c.z-z0)/dt;spring(c,dt,(c.v-v0)/dt,c.d>d0?-Math.atan2(u0*c.uz-u1*c.ux,u0*c.ux+u1*c.uz)/dt:0)}}

 sim.update=(dt,me,peds)=>{sim.T+=dt;for(const a of used)a.length=0;used.length=0;
  const far=!me||Math.abs(me.x)>9e4&&Math.abs(me.z)>9e4;ME.on=!far;let cut=false;if(!far){cut=Math.hypot(me.x-centre.x,me.z-centre.z)>JUMP;centre.x=ME.x=me.x;centre.z=ME.z=me.z;ME.v=Math.abs(me.v||0);ME.fx=-Math.sin(me.a||0);ME.fz=-Math.cos(me.a||0)}
  for(const c of rocking){spring(c,dt,0,0);if(Math.abs(c.rol)+Math.abs(c.pit)+Math.abs(c.rv)*.1+Math.abs(c.pv)*.1<.001){c.rol=c.pit=c.rv=c.pv=0;rocking.delete(c)}c.still=true}
  if(sim.hour!==null){if(hour===null||Math.abs((sim.hour-hour+36)%24-12)>.5)cut=true;hour=sim.hour}
  if(cut)relay();else if((scan-=dt)<0){scan=1;look(centre)}
  let live=0;for(let i=0;i<cars.length;i++){const c=cars[i];if(!c.live)continue;if(c.P&&!c.ctl)live++;const C=CIRC[c.ty];for(let k=0;k<C.length;k++)put(c.x+c.ux*C[k],c.z+c.uz*C[k],RAD[c.ty],c)}
  if(!far)for(const k of[-.6,.6])put(ME.x+ME.fx*k,ME.z+ME.fz*k,.45,ME);
  if(peds)for(let i=0;i<peds.length;i++){const p=peds[i];if(p.road&&p.live)put(p.x,p.z,.55,null)}for(const o of sim.obstacles)put(o.x,o.z,o.r,null);
  full=live>=want;if((spawnT-=dt)<0&&live<want){spawnT=.12;let i=R()*count|0;for(let k=0;k<count;k++,i=(i+1)%count)if(!cars[i].live){spawn(cars[i],centre,RING.car[0],RING.car[1],0);break}}
  for(const c of cars)if(c.live&&!c.ctl&&c.P)drive(c,dt,far)};

 for(let i=0;i<count;i++)cars.push(blank(i,pickType()));
 look(centre);for(let i=0;i<want;i++)spawn(cars[i],centre,0,RING.car[1],1,40);
 return sim}
/** half the length and width: of the model it is drawn as (c.kind, only in the browser), else of its type */
const halfL=c=>(c.kind?.L||LEN[c.ty])/2,halfW=c=>c.kind?.W/2||HW[c.ty];
/** oriented rectangles overlap? */
export function overlap(a,b,m=0){if(Math.hypot(a.x-b.x,a.z-b.z)>13)return false;const ax=[[a.ux,a.uz],[-a.uz,a.ux],[b.ux,b.uz],[-b.uz,b.ux]],ext=(c,n)=>Math.abs(c.ux*n[0]+c.uz*n[1])*(halfL(c)-m)+Math.abs(-c.uz*n[0]+c.ux*n[1])*(halfW(c)-m);return ax.every(n=>Math.abs((a.x-b.x)*n[0]+(a.z-b.z)*n[1])<ext(a,n)+ext(b,n))}
