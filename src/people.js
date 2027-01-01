import { castClose } from './depth.js'; import * as THREE from 'three';import {rng} from './util.js';import {createWorldSource,RING,HW,LEN,BUS} from './street/source.js';import {figure,J,KNEE,ANKLE,ELBOW} from './figure.js';import {LEG,TOE,TABLE,MAXS,table,strideAt,footprint} from './gait.js';import {createCrowd,cast,twin,LOOKS} from './crowd.js';import {wrap,start,halt,togo,face,carry,walk} from './people-steps.js';
/* ---------- simulation (no rendering, also runs in node) ---------- */
export function createPeopleSim(W,at,traffic,{count=96,extra=0,solids=[],seed=5}={}){
 const R=rng(seed),src=traffic?.source||createWorldSource(W,at);
 // the walking grid is a window of the source (see PAVEMENT WINDOW in street/source.js); everything below is remade when it hands over another one
 let win=null,x0=0,z0=0,w=0,h=0,N=0,cost,open,yard,zeb,zs,comp,sizes,job=null;const marks=[];
 const X=c=>x0+c%w+.5,Z=c=>z0+Math.floor(c/w)+.5,cell=(x,z)=>{const i=Math.floor(x-x0),j=Math.floor(z-z0);return i<0||j<0||i>=w||j>=h?-1:j*w+i};
 function use(q){const o=win&&{x0,w,z0};win=q;({x0,z0,w,h,cost,open,yard,zeb}=q);zs=q.zebras;N=w*h;for(const f of marks)f(api());
  // walkable areas big enough to matter
  job=null;if(q.comp){comp=q.comp;sizes=q.sizes}/* the city labels them on the way */else{if(!comp||comp.length!==N)comp=new Int32Array(N);else comp.fill(0);sizes=[0];const S=[];let id=0;for(let c=0;c<N;c++)if(cost[c]&&!comp[c]){id++;let n=0;S.push(c);comp[c]=id;while(S.length){const q=S.pop();n++;for(const d of[1,-1,w,-w]){const e=q+d;if(e>=0&&e<N&&cost[e]&&!comp[e]){comp[e]=id;S.push(e)}}}sizes[id]=n}}
  // everybody keeps his way: the cells are renumbered, a way that leaves the window is thought up again
  if(o)for(const p of list){p.st=0;if(!p.P)continue;for(let i=0;i<p.P.length;i++){const c=p.P[i],e=cell(o.x0+c%o.w+.5,o.z0+Math.floor(c/o.w)+.5);if(e<0||!cost[e]){p.P.length=i;p.plan=0;break}p.P[i]=e}if(p.k>p.P.length)p.k=p.P.length}
  if(sim)Object.assign(sim,{cost,yard,open,win})}
 const api=()=>({cost,open,cell,X,Z,w,h,N});
 const home=src.start||{x:-45,z:10},list=[];let sim=null;use(src.pavement(home.x,home.z));
 const good=c=>c>=0&&(cost[c]===1||(cost[c]===4&&yard[c]))&&sizes[comp[c]]>400;
 const DX=[1,-1,0,0,1,1,-1,-1],DZ=[0,0,1,-1,1,-1,1,-1];
 /* THE WAY SEARCH (A* over the grid). One finder answers at once, the other digs a few hundred cells a frame for whoever has time (see job), so a long way does not cost one long frame */
 const finder=()=>{let G=new Float32Array(0),stamp,from,st=0,a=-1,b=-1,n=0;let HK=new Float64Array(4096),HC=new Int32Array(4096),hn=0;
 const push=(k,c)=>{if(hn===HK.length){const nk=new Float64Array(hn*2),nc=new Int32Array(hn*2);nk.set(HK);nc.set(HC);HK=nk;HC=nc}let i=hn++;while(i){const p=(i-1)>>1;if(HK[p]<=k)break;HK[i]=HK[p];HC[i]=HC[p];i=p}HK[i]=k;HC[i]=c};
 const pop=()=>{const t=HC[0],k=HK[--hn],c=HC[hn];if(hn){let i=0;for(;;){let q=2*i+1;if(q>=hn)break;if(q+1<hn&&HK[q+1]<HK[q])q++;if(HK[q]>=k)break;HK[i]=HK[q];HC[i]=HC[q];i=q}HK[i]=k;HC[i]=c}return t};
 return{/** false = there is no way at all */begin(a_,b_){a=a_;b=b_;if(a<0||b<0||comp[a]!==comp[b])return false;if(G.length!==N){G=new Float32Array(N);stamp=new Int32Array(N);from=new Int32Array(N);st=0}st++;hn=0;push(0,a);G[a]=0;stamp[a]=st;from[a]=-1;n=0;return true},
 /** the cells of the way; null = none within lim cells; undefined = not yet, `most` cells were opened */run(lim,most=lim){const bx=b%w,bz=b/w|0;let m=0;
  while(hn&&n<lim){if(m++>=most)return undefined;n++;const c=pop();if(c===b){const P=[];for(let q=b;q>=0;q=from[q])P.push(q);return P.reverse()}const cx=c%w,cz=c/w|0;for(let k=0;k<8;k++){const x=cx+DX[k],z=cz+DZ[k];if(x<0||z<0||x>=w||z>=h)continue;const e=z*w+x;if(!cost[e]||(k>3&&(!cost[cz*w+x]||!cost[z*w+cx])))continue;const g=G[c]+cost[e]*(k>3?1.414:1);if(stamp[e]===st&&G[e]<=g)continue;stamp[e]=st;G[e]=g;from[e]=c;push(g+Math.hypot(x-bx,z-bz)*1.02,e)}}return null}}};
 const quick=finder(),dug=finder(),path=(a,b,lim=14000)=>quick.begin(a,b)?quick.run(lim):null;
 /** the one search that is spread over frames: {lim, end(way or null)}; 700 cells a frame, the longest takes a third of a second */
 const later=(a,b,lim,end)=>{if(a>=0&&b>=0&&dug.begin(a,b))job={lim,end};else end(null)},dig=()=>{const q=dug.run(job.lim,700);if(q===undefined)return;const e=job.end;job=null;e(q)};
 const clear=(a,b)=>{const ax=X(a),az=Z(a),bx=X(b),bz=Z(b),L=Math.hypot(bx-ax,bz-az);for(let d=0;d<=L;d+=.4){const c=cell(ax+(bx-ax)*d/L,az+(bz-az)*d/L);if(c<0||!cost[c]||cost[c]!==cost[a])return false}return true};
 const pull=P=>{const o=[P[0]];let i=0;while(i<P.length-1){let j=Math.min(P.length-1,i+22);while(j>i+1&&!clear(P[i],P[j]))j--;o.push(P[j]);i=j}return o};
 // everything a passer-by may have, from the start: the engine is quicker with people of one shape
 // every field a person ever gets, also those that the drawing adds (undefined = not yet): with thirteen different sets of fields each number read from a person was a new object on the heap
 const BLANK=()=>({ext:false,cart:false,hx:undefined,hz:undefined,sk:0,cad:1,arm:0,post:0,cold:0,tall:0,bw:1,who_:-1,lx:1e6,lz:1e6,lid:-1,la:NaN,fo:null,lk:null,wid:undefined,nk:undefined,cool:undefined,look_:undefined,dyeT:undefined,dyeL:undefined,top:undefined,bot:undefined,hr:undefined,sex:undefined,aged:false,sp0:undefined,ht:0,vr:0,coat:0,wear:0,gy:.14,cr:null,P:[],k:0,off:0,mv:null,mn:0,w:0,vs:0,S:0,cd:0,hl:0,hw:0,see:0,tt:-9,td:0,tw:0,tk:9,ex:0,ez:0,ds:0,st:0,hold:0,wait:0,plan:0,then:0,long:0,tries:0,back:0,lets:false,shut:false,chat:false,tn:0,sway:0,style:0,pal:null,alert:0,hear:0,jolt:0,ask:false,fk:0,stun:0,fl:0,fv:0,fh:0,fd:0,bus:0,bsx:0,bsz:0,bsu:0,bsv:0,bx:0,bz:0,bt:0,bk:0,bd:0});const LX=new Float64Array(count+extra),LZ=new Float64Array(count+extra),LP=[];/* those who are there now */let ln=0;
 let uid=0,ready=false,cap=count;/* how many walk at this hour */for(let i=0;i<count;i++)list.push({i,id:0,live:false,x:1e6,z:1e6,a:0,v:0,ph:R(),sp:1.12+R()*.42,fade:0,road:false,idle:0,mate:null,side:R()<.5?-1:1,look:0,...BLANK()});
 for(let i=0;i<Math.floor(count*.28);i+=2){list[i+1].mate=list[i];list[i+1].sp=list[i].sp}
 // extra slots: they belong to whoever fills them; p.act on an ordinary passer-by hands him over too
 for(let i=count;i<count+extra;i++)list.push({i,id:0,live:false,x:1e6,z:1e6,a:0,v:0,ph:R(),sp:1.2,fade:0,road:false,idle:0,mate:null,side:R()<.5?-1:1,look:0,...BLANK(),ext:true});
 // manner of walking, from its own dice so the rest of the city stays as it was: who strolls, who hurries, who is old
 {const Q=rng(seed+3);for(let i=0;i<count;i++){const p=list[i];if(p.mate){p.mate.pal=p;p.sp=p.mate.sp;continue}if(i<Math.floor(count*.28)){p.sp=.88+Q()*.32;continue}const q=Q();
   // some old people pull a shopping trolley behind them, some others too (drawn by street/render.js)
   p.cart=q>=.13&&q<.25&&i%3>0||q>.9?1:0;
   if(q<.13){p.style=1;p.sp=.85+Q()*.22}else if(q<.25){p.style=2;p.sp=.68+Q()*.2}else if(q<.39){p.style=3;p.sp=1.6+Q()*.32}else if(q<.6)p.sp=.86+Q()*.2;else p.sp=1.18+Q()*.42}}
 // a number of his own, 0…1, for small habits
 const own=(p,k)=>{const v=Math.sin(p.i*12.99+k*78.2)*43758.5;return v-Math.floor(v)};
 // Prefer the Arbat paving and the Green Bazaar frontage over side streets, and sidewalks over yard drives.
 // Bias both ends of a walk, not the pool size: no extra path searches or people popping out at a boundary.
 const busy=(x,z,pad)=>x>-1022-pad&&x<-614+pad&&Math.abs(z+320.9+.1024*(x+1013.6))<21+pad||x>65-pad&&x<226+pad&&Math.abs(z+427+.1*(x-146))<24+pad;
 const prefer=(c,near)=>near&&busy(X(c),Z(c),0)||(!yard[c]&&!near)||R()<(yard[c]?.12:.22);
 const goal=(c,x,z,on)=>{const near=busy(x,z,100);let fallback=-1;for(let k=0;k<25;k++){const a=on===undefined?R()*6.283:on+(R()-.5)*2.6,r=35+R()*85,e=cell(x+Math.cos(a)*r,z+Math.sin(a)*r);if(good(e)&&comp[e]===comp[c]){if(prefer(e,near))return e;fallback=e}}return fallback};
 // after stepping aside on to the grass the way starts at the nearest path
 const snap=c=>{if(c<0||cost[c])return c;for(let r=1;r<5;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const e=c+b*w+a;if(e>=0&&e<N&&cost[e])return e}return -1};
 const route=(p,lim)=>{const c=snap(cell(p.x,p.z));if(c<0||!cost[c])return false;const g=goal(c,p.x,p.z);if(g<0)return false;return took(p,path(c,g,lim))};
 const took=(p,q)=>{if(!q||q.length<8)return false;p.P=pull(q);p.k=1;p.off=(R()-.35)*.45;return true};
 /** he stood and wants to go on: his way is looked for piece by piece while he still stands */
 const leave=(p,df)=>{const id=p.id,c=snap(cell(p.x,p.z)),g=c<0||!cost[c]?-1:goal(c,p.x,p.z);later(c,g,14000,q=>{if(!p.live||p.id!==id||p.act||!(p.idle>0))return;if(took(p,q))p.idle=0;else stay(p,df)})};
 const stay=(p,df)=>{if(df<45)p.idle=2;else{p.live=false;p.x=p.z=1e6}};
 /** the way goes on from its end, without turning back there */
 const onward=(p,lim)=>{const n=p.P.length,c=p.P[n-1],b=p.P[n-2],ux=X(c)-X(b),uz=Z(c)-Z(b),g=goal(c,X(c),Z(c),Math.atan2(uz,ux));if(g<0)return false;return joined(p,path(c,g,lim))};
 const joined=(p,q)=>{if(!q||q.length<8)return false;const n=p.P.length,c=p.P[n-1],b=p.P[n-2],ux=X(c)-X(b),uz=Z(c)-Z(b),s=pull(q),vx=X(s[1])-X(c),vz=Z(s[1])-Z(c);if(vx*ux+vz*uz<-.25*Math.hypot(vx,vz)*Math.hypot(ux,uz))return false;p.P.splice(0,p.k-1);p.k=1;for(let i=1;i<s.length;i++)p.P.push(s[i]);return true};
 /** the same piece by piece, while he walks his last metres */
 const further=p=>{const id=p.id,P=p.P,n=P.length,c=P[n-1],b=P[n-2],g=goal(c,X(c),Z(c),Math.atan2(Z(c)-Z(b),X(c)-X(b)));later(c,g,6000,q=>{if(!p.live||p.id!==id||p.act||p.P!==P||P.length!==n||P[p.k]===undefined||p.plan)return;if(joined(p,q))p.tries=0;else if(++p.tries>2){p.tries=0;p.plan=1;p.long=0}})};
 /** his way is lost while he walks: a new one, straight on from where he is */
 const ahead=(p,lim)=>{const c=snap(cell(p.x,p.z)),b=cell(p.x+Math.sin(p.a)*2,p.z+Math.cos(p.a)*2);if(c<0||b<0||c===b||!cost[c])return false;p.P=[b,c];p.k=1;p.plan=0;if(onward(p,lim))return true;p.P=[];p.k=0;return false};
 const inCar=(x,z)=>{if(traffic)for(const c of traffic.cars){if(!c.live)continue;const dx=x-c.x,dz=z-c.z;if(Math.abs(dx)<7&&Math.abs(dz)<7&&Math.abs(dx*c.ux+dz*c.uz)<(c.ty===5?6.3:c.ty===3?4.3:c.ty>3?3.35:2.65)&&Math.abs(dx*c.uz-dz*c.ux)<(c.ty===3||c.ty===5?1.6:1.25))return true}return false};
 const free=(x,z)=>{const c=cell(x,z);return c>=0&&(cost[c]||open[c])};
 /** how many seconds ahead he begins to make way: he sees it come, has his back to it, or has heard the bell (p.alert) */
const early=(p,fx,fz)=>p.alert>0?3:Math.sin(p.a)*fx+Math.cos(p.a)*fz>-.2?2.2:1.8;
const clearOf=(p,fx,fz,s)=>free(p.x-fz*s*.4,p.z+fx*s*.4)&&free(p.x-fz*s*.8,p.z+fx*s*.8)&&free(p.x-fz*s*1.2,p.z+fx*s*1.2);
/** velocity [vx,vz] of a person who has to leave the way of the bicycle, or null. The bicycle covers 0.15 m behind to 1.35 m ahead of me. */
 /** the bicycle is a quiet e-bike coming from behind: nobody hears it (only when the street module reacts to the hit that follows) */
const unheard=(p,mv,fx,fz,d)=>sim.late&&mv>3.5&&!(p.alert>0)&&-Math.sin(p.a)*fx-Math.cos(p.a)*fz>.25&&d>0;
/** he crosses and is over well before it comes: he walks on */
const crossesFirst=(p,fx,fz,lat,room,al,mv)=>{
  if(p.ds||!(p.v>.5))return false;
  const lv=(Math.sin(p.a)*fz-Math.cos(p.a)*fx)*p.v;
  return lat*lv<0&&Math.abs(lv)>.4&&(Math.abs(lat)+room)/Math.abs(lv)<al/mv-.25;
};
/** which side he steps to (p.ds): the side he is on, the other if that one is shut, and back if the bicycle turned */
const pickSide=(p,fx,fz,lat)=>{
  if(!p.ds){
    p.ds=Math.abs(lat)>.15?Math.sign(lat):p.side;
    const ok=s=>clearOf(p,fx,fz,s);
    if(!ok(p.ds)&&ok(-p.ds)&&Math.abs(lat)<.7)p.ds=-p.ds;
  }else if(lat*p.ds<-.25&&clearOf(p,fx,fz,-p.ds))p.ds=-p.ds;/* the bicycle has turned to his other side */
};
const avoid=(p,me)=>{
  const dx=p.x-me.x,dz=p.z-me.z;
  if(Math.abs(dx)>30||Math.abs(dz)>30)return null;
  const d=me.v<-.1?-1:1,fx=-Math.sin(me.a||0),fz=-Math.cos(me.a||0);
  // al = metres until the wheel, lat = metres to the side of its line
  const al=(dx*fx+dz*fz)*d-(d>0?1.3:.1),q0=Math.max(0,Math.min(al,Math.abs(me.v||0)*1.5));
  const lat=-dx*fz+dz*fx+(d>0&&me.v>2?.5*bend*q0*q0/me.v:0);/* in a bend its way is a bend too */
  const rung=p.alert>0,room=rung?1.3:1.05;/* the bell asks for more room, and for room at all when he stands behind somebody */
  const mv=Math.max(Math.abs(me.v||0),rung&&al<7?1.6:0);
  if(unheard(p,mv,fx,fz,d))return null;
  if(mv<.4||al<-1.7||al>2.5+mv*early(p,fx,fz)||Math.abs(lat)>room){
    if(Math.abs(lat)>room+.25||al<-2||mv<.2)p.ds=0;
    return null;
  }
  if(crossesFirst(p,fx,fz,lat,room,al,mv))return null;
  pickSide(p,fx,fz,lat);
  const need=room-lat*p.ds;
  if(need<=0)return null;
  const t=Math.max(.2,al/Math.max(mv,.5)-.25),v=Math.max(t>1.2?.45:.7,Math.min(Math.abs(me.v||0)<1.6?.8:2.7,need/t));
  return[-fz*p.ds*v,fx*p.ds*v];
};
 /* ---------- bus stops: people wait, get on and step out of a bus that stands ---------- */
 const busHash=(x,z)=>{const v=Math.sin(x*12.9898+z*78.233)*43758.5453;return v-Math.floor(v)},keyOf=(x,z)=>Math.round(x*16)+'_'+Math.round(z*16),stopKey=s=>keyOf(s[0],s[1]);
 const sh0=()=>Math.max(0,Math.min(1,sim.share??1)),stopNeed=s=>Math.round((2+Math.floor(busHash(s[0],s[1])*4))*(0.18+0.82*sh0()));
 // local frame of a stop: k along the bus direction, d to its right (the pavement side)
 const stopSpot=(s,d,k)=>[s[0]-s[3]*d+s[2]*k,s[1]+s[2]*d+s[3]*k];
 const SPOTS=[[2.0,-2.4],[2.3,-1.0],[2.1,.5],[2.4,2.1],[3.0,-1.7],[3.1,.1],[3.2,1.7],[1.6,-3.5],[1.6,3.5],[2.6,-3.3],[2.6,3.3],[3.5,-2.8],[3.6,2.7],[4.0,.1]];
 const waiterBorn=(p,s,x,z)=>{p.hx=p.hz=undefined;p.live=true;p.id=++uid;p.tt=-9;p.v=p.vs=0;p.S=0;p.ph=R();p.fade=0;p.road=false;p.idle=0;p.mv=null;p.plan=p.then=p.wait=p.hold=p.st=p.w=p.ds=p.ex=p.ez=p.back=p.hear=p.stun=p.fl=p.fv=p.fh=p.alert=0;p.jolt=0;p.see=0;p.look=0;p.P=[];p.k=0;p.long=0;p.tries=0;p.bus=1;p.bsx=s[0];p.bsz=s[1];p.bsu=s[2];p.bsv=s[3];p.bx=x;p.bz=z;p.x=x;p.z=z;p.bt=0;p.bk=0;p.bd=0;p.a=Math.atan2(-s[3],s[2])};
 const cool=new Map(),visits=new Map();
 const spawnWaiter=(p,f,min,max)=>{
  const stops=src.busStops||[];if(!stops.length)return false;
  const n=Math.max(6,count*sh0()),capW=Math.max(3,Math.round(n*.2));
  const cnt=new Map();let nw=0;
  for(const q of list)if(q.live&&q.bus&&q.bus<4){nw++;if(q.bus<3){const k=keyOf(q.bsx,q.bsz);cnt.set(k,(cnt.get(k)||0)+1)}}
  if(nw>=capW)return false;
  let best=null,bd=1e9;
  for(const s of stops){const d=Math.hypot(s[0]-f.x,s[1]-f.z);if(d>max||d>=bd)continue;const need=stopNeed(s);if(need<=0)continue;const k=stopKey(s);if((cool.get(k)||0)>sim.t||(cnt.get(k)||0)>=need)continue;bd=d;best=s}
  if(!best)return false;// Step through all waiting positions, not just two opposite ones in a batch of arrivals.
  const s=best,st=(p.i*5+((sim.t*3)|0))%SPOTS.length;
  for(let j=0;j<SPOTS.length;j++){const o=SPOTS[(st+j)%SPOTS.length],[x,z]=stopSpot(s,o[0],o[1]);const c=cell(x,z);if(c<0||cost[c]!==1)continue;
   let ok=true;for(const q of list)if(q.live&&q.bus&&(q.x-x)**2+(q.z-z)**2<1.3**2){ok=false;break}
   if(!ok)continue;waiterBorn(p,s,x,z);return true}
  return false;
 };
 const openMove=(p,dx,dz)=>{const ok=(x,z)=>{const a=at(x,z);return free(x,z)||(a>=0&&a<=3)};if(ok(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz;return 1}const w=Math.abs(dx)>Math.abs(dz);if(w&&ok(p.x+dx,p.z)){p.x+=dx;return 2}if(ok(p.x,p.z+dz)){p.z+=dz;return 3}if(!w&&ok(p.x+dx,p.z)){p.x+=dx;return 2}return 0};
 const localOf=(p)=>{const dx=p.x-p.bsx,dz=p.z-p.bsz;return[dx*p.bsu+dz*p.bsv,-dx*p.bsv+dz*p.bsu]};
 const worldOf=(p,k,d)=>{const rx=-p.bsv,rz=p.bsu;return[p.bsx+p.bsu*k+rx*d,p.bsz+p.bsv*k+rz*d]};
 /** does the straight way cross the shelter (box round the kerb point at the stop) */
 const hitsShelter=(k0,d0,k1,d1)=>{
  let t0=0,t1=1;const K=2.25,D=1.0;
  const ax=(p0,dp,lo,hi)=>{if(Math.abs(dp)<1e-9)return p0>=lo&&p0<=hi;let a=(lo-p0)/dp,b=(hi-p0)/dp;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b;return t0<=t1};
  return ax(k0,k1-k0,-K,K)&&ax(d0,d1-d0,-D,D);
 };
 const startExit=(p,v)=>{const c=v.c,d=v.door,o=(v.outN||0)*.42;v.outN=(v.outN||0)+1;
  p.hx=p.hz=undefined;p.live=true;p.id=++uid;p.tt=-9;p.v=p.vs=0;p.S=0;p.ph=R();p.fade=0;p.road=false;p.idle=0;p.mv=null;
  p.plan=p.then=p.wait=p.hold=p.st=p.w=p.ds=p.ex=p.ez=p.back=p.hear=p.stun=p.fl=p.fv=p.fh=p.alert=0;p.jolt=0;p.see=0;p.look=0;p.P=[];p.k=0;p.long=0;p.tries=0;
  p.bus=5;p.bsx=0;p.bsz=0;p.bsu=0;p.bsv=0;p.bx=0;p.bz=0;p.bt=0;p.bk=0;p.bd=0;
  p.x=d.x-c.ux*o;p.z=d.z-c.uz*o;p.a=d.a;
 };
 const tryExit=v=>{if(!(v.need>0))return false;const lim=Math.max(6,count*sh0());
  let far_=null;
  for(const p of list){
   const one=!p.mate&&!(p.i+1<count&&list[p.i+1].mate===p);
   if(p.i>=lim)continue;
   if(!p.live){if(p.ext||!one)continue;startExit(p,v);v.need--;return true}
   if(one&&!p.ext&&!p.bus&&!far_&&Math.hypot(p.x-at_.x,p.z-at_.z)>90)far_=p;
  }
  if(far_){startExit(far_,v);v.need--;return true}
  return false;
 };
 /** waiting, walking to the doors, fading at the doors, stepping out: true = handled this frame */
 const busStep=(p,me,dt,dg,far)=>{
  const st=p.bus;
  if(st===4){if(p.mv)carry(p,dt,openMove);p.look*=1-Math.min(1,dt*3);p.fade-=dt*2;if(p.fade<=0){p.fade=0;p.live=false;p.x=p.z=1e6;p.bus=0;p.mv=null;p.P=[];}return true}
  if(st===5){p.look*=1-Math.min(1,dt*3);p.fade=Math.min(1,p.fade+dt*2);if(p.fade>=1){p.fade=1;p.bus=6;p.v=0;p.idle=0;p.P=[];p.k=0;p.bt=0}return true}
  if(st===6){
   p.bt+=dt;if(p.mv){carry(p,dt,openMove);return true}
   const c=cell(p.x,p.z);
   if(c>=0&&cost[c]===1){p.bus=0;p.v=0;p.idle=0;p.P=[];p.k=0;route(p);return true}
   if(p.bt>5){const c1=snap(cell(p.x,p.z));if(c1>=0&&cost[c1]===1){p.x=X(c1);p.z=Z(c1)}p.bus=0;p.v=0;p.idle=0;p.P=[];p.k=0;route(p);return true}
   if(p.v<.12)start(p,p.a,1.1);else walk(p,p.a,1.15,dt,openMove);
   return true;
  }
  if(p.mv){if(st===2){p.bt+=dt;if(p.bt>8){p.bus=1;p.v=0;p.mv=null;p.plan=0;return true}}carry(p,dt,openMove);return true}
  if(st===1){
   const sx=p.bx-p.x,sz=p.bz-p.z,sd=Math.hypot(sx,sz);
   if(!dg&&sd>.25){const dir=Math.atan2(-sx,-sz),want=Math.min(1.6,.4+sd*.8);if(p.v<.12)start(p,dir,Math.max(.35,want));else walk(p,dir,want,dt,openMove);p.look*=1-Math.min(1,dt*3);return true}
   if(p.v>.02){walk(p,p.a,0,dt,openMove);return true}
   p.v=0;
   if(!dg){const a0=Math.atan2(-p.bsv,p.bsu),aApp=Math.atan2(p.bsu,p.bsv);
    if(p.alert>0&&p.see>0&&!far){const to=Math.atan2(p.x-me.x,p.z-me.z);if(Math.abs(wrap(to-p.a))>1.35)face(p,to,dt);else face(p,a0,dt)}else face(p,a0+.1*Math.sin(sim.t*.13+p.i*2.3),dt);
    const lb=Math.max(0,Math.sin(sim.t*.16+p.i*1.9)),lookBus=lb*lb*lb;
    p.look=Math.max(-.95,Math.min(.95,wrap(aApp-p.a)))*lookBus+.15*Math.sin(sim.t*.31+p.i*4.1)*(1-lookBus)}
   return true;
  }
  if(st===2){
   p.bt+=dt;if(p.bt>8){p.bus=1;p.v=0;p.mv=null;p.plan=0;return true}
   const [ck,cd]=localOf(p),e1=2.9,e2=-2.9,endK=Math.abs(ck-e1)+Math.abs(e1-p.bk)<=Math.abs(ck-e2)+Math.abs(e2-p.bk)?e1:e2;
   if(!p.plan)p.plan=cd>1.05?1:cd>p.bd+.55?2:3;
   let tk=p.bk,td=p.bd;
   if(p.plan===1){tk=endK;td=2.1;if(Math.abs(ck-endK)<.5)p.plan=2}
   else if(p.plan===2){tk=endK;td=p.bd-.35;if(cd<p.bd+.55)p.plan=3}
   const w=worldOf(p,tk,td),dx=w[0]-p.x,dz=w[1]-p.z,d=Math.hypot(dx,dz);
   if(p.plan===3&&d<1.0){halt(p,.22,true);p.bus=4;p.bt=0;return true}
   const dir=Math.atan2(-dx,-dz);
   if(p.plan===3){const want=Math.min(2.25,.35+d*1.1);if(p.v<.12)start(p,dir,Math.max(.8,want));else walk(p,dir,want,dt,openMove)}
   else{if(p.v<.12)start(p,dir,2);else walk(p,dir,2.25,dt,openMove)}
   return true;
  }
  return true;
 };
 /* tick = frames; sight = beyond it (metres from the bicycle) a passer-by thinks in turns; slow = the street is full, so ways are looked for piece by piece */let tick=0,sight=0,slow=false,at_=home;
 let budget=0,beat=0,most=0;/* 0 = the small map: as many tries as it takes */const spawn=(p,f,min,max)=>{if(spawnWaiter(p,f,min,max))return true;const near=busy(f.x,f.z,max);let ways=0,skips=0;for(let k=0;k<(most?30:12)&&(!most||ways<most);k++){const a=R()*6.283,r=min+R()*(max-min),x=f.x+Math.cos(a)*r,z=f.z+Math.sin(a)*r,c=cell(x,z);if(!good(c))continue;
  // At startup spread the extra foot traffic down the street, away from the expensive close-up ring.
  if(skips<4&&(!prefer(c,near)||r<40&&busy(f.x,f.z,20)&&R()<.45)){skips++;continue}
  if(slow){later(c,goal(c,X(c),Z(c)),6000,q=>{if(p.live||p.act||Math.hypot(X(c)-at_.x,Z(c)-at_.z)<min*.9)return;p.x=X(c);p.z=Z(c);if(took(p,q))born(p);else p.x=p.z=1e6});return false}
  p.x=X(c);p.z=Z(c);ways++;if(!route(p,most?6000:undefined))continue;born(p);return true}return false};
 const born=p=>{p.hx=p.hz=undefined;p.live=true;p.id=++uid;p.tt=-9;p.v=p.vs=p.sp;p.S=strideAt(p.sp);p.fade=0;p.road=false;p.idle=0;p.mv=null;p.plan=p.then=p.wait=p.hold=p.st=p.w=p.ds=p.ex=p.ez=p.back=p.hear=p.stun=p.fl=p.fv=p.fh=p.alert=0;p.bus=0;p.bt=0;const e=p.P[1];p.a=Math.atan2(-(X(e)-p.x),-(Z(e)-p.z))};
 /** one step over the ground: on what can be walked on, along the edge if the straight way is shut; from the grass over grass too. shut = not on to a crossing */
 const can=(x,z,here,shut)=>{const c=cell(x,z);return c>=0&&(cost[c]||open[c]&&here>=0&&!cost[here])&&!(shut&&zeb[c])};
 const mover=shut=>(p,dx,dz)=>{const here=cell(p.x,p.z),s=shut&&!(here>=0&&zeb[here]);if(can(p.x+dx,p.z+dz,here,s)){p.x+=dx;p.z+=dz;return 1}const w=Math.abs(dx)>Math.abs(dz);if(w&&can(p.x+dx,p.z,here,s)){p.x+=dx;return 2}if(can(p.x,p.z+dz,here,s)){p.z+=dz;return 3}if(!w&&can(p.x+dx,p.z,here,s)){p.x+=dx;return 2}return 0},move=mover(false),kerb=mover(true);
 /** out of the way of the bicycle: a pace to the side beside whatever he does, picked up and lost like a pace. Grass is allowed, walls and cars are not. 0 = no need, 1 = he goes on with his way meanwhile, 2 = he gives it up for the moment */
 const dodge=(p,me,dt)=>{const av=me&&avoid(p,me);let ex=p.ex||0,ez=p.ez||0;if(!av&&!ex&&!ez)return 0;const tx=av?av[0]:0,tz=av?av[1]:0,q=Math.hypot(tx,tz),A=(q>1.7?14:q>1?7:2.8)*dt,dx=tx-ex,dz=tz-ez,l=Math.hypot(dx,dz),k=l>A?A/l:1;ex+=dx*k;ez+=dz*k;if(!av&&ex*ex+ez*ez<4e-4)ex=ez=0;p.ex=ex;p.ez=ez;
  const go=(x,z)=>free(x,z)&&!(inCar(x,z)&&!inCar(p.x,p.z))&&(p.x=x,p.z=z,true),x=ex*dt,z=ez*dt;go(p.x+x,p.z+z)||go(p.x+x,p.z)||go(p.x,p.z+z);if(!av)return 0;if(q>1.1){p.mv=null;const d=wrap(Math.atan2(-tx,-tz)-p.a);p.w=(p.w||0)+(Math.max(-3,Math.min(3,d*4))-(p.w||0))*(1-Math.exp(-dt*10));p.a+=p.w*dt}
  if(q<=1.1&&-Math.sin(p.a)*tx-Math.cos(p.a)*tz>-.94*q)return 1;
 // he gives his way up: the speed he has runs out within a pace, he does not stop dead
 if(!p.mv&&p.v>0){p.v=Math.max(0,p.v-6*dt);go(p.x-Math.sin(p.a)*p.v*dt,p.z-Math.cos(p.a)*p.v*dt)}return 2};
/** beside the way of a bicycle that is still to come he walks along it, he does not turn back into it */
const keep=(p,me,dir)=>{const mv=Math.abs(me.v||0);if(mv<1.2)return dir;const s=me.v<0?-1:1,fx=-Math.sin(me.a||0)*s,fz=-Math.cos(me.a||0)*s,dx=p.x-me.x,dz=p.z-me.z,al=dx*fx+dz*fz,lat=-dx*fz+dz*fx;if(al<-1||al>3.5+mv*early(p,fx,fz)||Math.abs(lat)>1.9)return dir;const n=-Math.sin(dir),o=-Math.cos(dir),along=n*fx+o*fz;if((-n*fz+o*fx)*Math.sign(lat)>=0||Math.abs(along)<.35)return dir;const k=Math.sign(along);return Math.atan2(-fx*k,-fz*k)};
 /** something is heard or seen after `wait` seconds: he looks there, k > 0 = he starts at it as well (0…1) */
const stir=(p,wait,k,ask)=>{if(p.hear>0){p.jolt=Math.max(p.jolt,k);p.ask=p.ask||ask;return}p.hear=wait;p.jolt=k;p.ask=ask};
/** the bell: everybody near looks round, those before the wheel make way early, who did not know of him and is close starts a little */
/** one person hears the bell: nobody behind or far to the side of the wheel does; a close one before the wheel who did not know of him starts a little */
const hearBell=(p,me)=>{
  const dx=p.x-me.x,dz=p.z-me.z,d=Math.hypot(dx,dz);
  if(d>24)return;
  const al=-dx*Math.sin(me.a)-dz*Math.cos(me.a),lat=Math.abs(dx*Math.cos(me.a)-dz*Math.sin(me.a));
  if(al<-3||d>9&&lat>al*.6+1)return;
  const start=d<5&&al>0&&!(p.see>0)?.55:0,before=al>-.5&&lat<2.5;
  stir(p,.16+.3*own(p,7)+d*.004,start,before);
};
/** the bell: everybody near looks round, those before the wheel make way early, who did not know of him and is close starts a little */
const ring=()=>{
  const me=rider;
  if(!me)return;
  for(const p of list){
    if(!p.live||p.ext||p.act||p.down)continue;
    hearBell(p,me);
  }
};
/** the tyre screams or he brakes hard: k = how far it carries. Only somebody right before the wheel starts at it, the others look */
const fright=(me,loud)=>{for(const p of list){if(!p.live||p.ext||p.act||p.down)continue;const dx=p.x-me.x,dz=p.z-me.z,d=Math.hypot(dx,dz);if(d>(loud?16:7))continue;const al=-dx*Math.sin(me.a)-dz*Math.cos(me.a),lat=Math.abs(dx*Math.cos(me.a)-dz*Math.sin(me.a)),k=al>-.5&&lat<2.2&&d<(loud?7:5)?1-d*.09:loud&&d<3.5?.5:0;if(k||loud)stir(p,.1+.16*own(p,8),k,false)}};
/** the senses of one person, every frame: what was heard arrives; a start comes up fast like a spring and goes slowly */
/** what was heard arrives after its delay: he looks there, the bell makes him alert, a hard start flinches and stuns him */
const hearArrives=(p,me)=>{
  p.hear=0;
  p.see=Math.max(p.see||0,1.3+own(p,6));
  if(p.ask){p.alert=3.2;p.ask=false}
  if(p.jolt>0&&!(p.fl>.1)){
    p.fh=.22+.2*p.jolt;
    p.fk=p.jolt;
    p.fd=wrap(Math.atan2(p.x-me.x,p.z-me.z)-p.a);
    p.see=2+1.5*own(p,6);
    if(p.jolt>.5)p.stun=.7+.9*own(p,9);
    sim.onFlinch?.(p);
  }
  p.jolt=0;
};
/** the start (fl) is a spring: it comes up fast while fh runs, and goes down slowly */
const flinchSpring=(p,dt)=>{
  if(!(p.fh>0||p.fl>.002||p.fv>.002)){p.fl=p.fv=0;return}
  const h=Math.min(dt,.05),up=p.fh>0,w=up?13:4.5;
  p.fh-=dt;
  p.fv+=((up?p.fk:0)-p.fl)*w*w*h;
  p.fv/=1+2*w*h;
  p.fl=Math.max(0,p.fl+p.fv*h);
};
/** the senses of one person, every frame */
const feel=(p,me,dt)=>{
  if(p.hear>0&&(p.hear-=dt)<=0)hearArrives(p,me);
  if(p.stun>0)p.stun-=dt;
  flinchSpring(p,dt);
};
let rider=null,pace=0,shy_=0,bend=0,head=0;/* the bicycle, its speed a moment ago, seconds until the next fright, how fast it turns, where it headed */
/** he walks across the line of the bicycle and would meet it: he lets it pass */
 const yields=(p,me,a)=>{const mv=Math.abs(me.v||0);if(mv<1.2)return false;const s=me.v<0?-1:1,fx=-Math.sin(me.a||0)*s,fz=-Math.cos(me.a||0)*s,dx=p.x-me.x,dz=p.z-me.z,al=dx*fx+dz*fz,lat=-dx*fz+dz*fx;if(al<-.3||al>mv*2.6+2||Math.abs(lat)>4.5)return false;const px=-Math.sin(a),pz=-Math.cos(a),over=(-px*fz+pz*fx)*-Math.sign(lat);/* how squarely he comes towards the line */if(over<.45||Math.abs(lat)<1.1)return false;const t=(Math.abs(lat)-.9)/Math.max(.5,p.sp*over),far=(Math.abs(lat)+1)/Math.max(.5,p.sp*over),m=al/mv;return m>t-.7&&m<far+(p.v<.12?1.4:.5)/* setting off takes him a second */};
 /** is there ground for the next steps in this direction */
 const way=(p,a)=>{const n=-Math.sin(a),o=-Math.cos(a);for(let l=.4;l<1;l+=.4){const c=cell(p.x+n*l,p.z+o*l);if(c<0||!cost[c])return false}return true};
 /** an edge close by on one side: how far he bends away from it */
 const shy=(p,a)=>{const f=q=>{const c=cell(p.x-Math.sin(a+q)*.5,p.z-Math.cos(a+q)*.5);return c<0||!cost[c]},l=f(.75),r=f(-.75);return l===r?0:l?-.4:.4};
 /** may he step on to this crossing now */
 const mayCross=(p,zn)=>{const z=zs[zn-1],need=(z.w+2)/p.sp;if(z.lit){const T=traffic.phase(),end=z.ew?36:18+0;if(!(z.ew?(T>=18&&T+need<end):T+need<18))return false}
  // If a queue blocks the zebra, wait before the ramp instead of walking up to a stopped car.
  if(traffic)for(const c of traffic.cars){if(!c.live)continue;const dx=z.x-c.x,dz=z.z-c.z,a=dx*c.ux+dz*c.uz;
   if(c.v<1.2){if(Math.abs(a)<(c.ty===5?8:4.7)&&Math.abs(dx*c.uz-dz*c.ux)<z.w/2+1)return false;continue}
   if(a>-3&&a<10+c.v*3.2&&Math.abs(dx*c.uz-dz*c.ux)<z.w/2+1)return false}return true};
 /** he has come to stand after a stop */
 const stood=p=>{if(p.then){p.then=0;p.plan=0;p.P=[];p.k=0;p.idle=p.long?(p.pal?14:8)+R()*20:1.2+R()*2.5}};
 /** he looks about while he stands: the head is held on one thing, then moves to another */
 const about=p=>p.look=Math.round(Math.sin(sim.t*.37+p.i*3)*1.3+Math.sin(sim.t*.91+p.i)*.4)*.42;
 const road=p=>{const c=cell(p.x,p.z);p.road=c>=0&&zeb[c]>0},lost=p=>{p.st=0;p.P=[];p.k=0;p.plan=p.then=0};
 /** people within r metres of (x,z), for the bicycle: [{x,z,ux,uz,v,r}] = position, unit direction of facing, speed m/s, body radius.
  *  Cheap (about 100 distance checks). Pass your own array as `out` to avoid garbage; it is emptied first.
  *  People leave the way of the bicycle by themselves (see avoid), so a hit happens only when they have nowhere to go. */
 const near=(x,z,r,out=[])=>{out.length=0;for(const p of list)if(p.live&&p.fade>.3){const dx=p.x-x,dz=p.z-z;if(dx*dx+dz*dz<r*r)out.push({x:p.x,z:p.z,ux:-Math.sin(p.a),uz:-Math.cos(p.a),v:p.v,r:.27})}return out};
 // Each of these does one person. They are functions of their own, not the bodies of loops in update(): one long function falls back to slow code again and again,
 // and there every number in between is an object on the heap
 const PASS=new Float64Array(2);/* what others() has found: how far to turn aside, how fast he may go */
 function others(p,n,o_,want,dt4){let turn=0;p.cd=(p.cd||0)*(1-dt4);
   for(let j=0;j<ln;j++){const dx=LX[j]-p.x;if(dx>4||dx<-4)continue;const dz=LZ[j]-p.z;if(dz>4||dz<-4)continue;const o=LP[j];if(o===p)continue;if(o.i<p.i&&o.v>.5){const f=o.ph-p.ph;if(Math.abs(f-Math.round(f))<.12)p.cd=Math.min(.07,p.cd+dt4*.12)}if(o.mate===p||p.mate===o)continue;
    const d=Math.sqrt(dx*dx+dz*dz),lx=dx*o_-dz*n,lf=-dx*n-dz*o_,rx=-Math.sin(o.a)*o.v+n*p.v,rz=-Math.cos(o.a)*o.v+o_*p.v,t=-(dx*rx+dz*rz)/(rx*rx+rz*rz+1e-4);if(lf<-.3)continue;if(d<.95)turn+=(lx>0?-1:1)*(.95-d)*1.3;if(t>0&&t<3){const mx=dx+rx*t,mz=dz+rz*t,m=Math.sqrt(mx*mx+mz*mz),lm=mx*o_-mz*n;if(m<.8)turn+=(lm>.08?-1:1)*(1-m/.8)*(1-t/3.3)*.9}if(lf>0&&lf<1.4&&Math.abs(lx)<.42)want=Math.min(want,Math.max(.3,o.v*Math.max(0,Math.cos(o.a-p.a))))}
  PASS[0]=turn;PASS[1]=want}
 function person(p,dt,me,far,f){if(p.alert>0)p.alert-=dt;if(p.ext||p.act){p.mv=null;return}if(p.mate)return;if(!p.live){if(budget>0&&!(slow&&job)&&p.i<cap){budget--;spawn(p,f,sim.started?RING.man[0]:8,sim.started?RING.man[1]:120)}return}
   const df=Math.hypot(p.x-f.x,p.z-f.z);if(df>RING.man[2]){p.fade-=dt;if(p.fade<=0){p.live=false;p.x=p.z=1e6;p.bus=0}return}if(!(p.bus===4||p.bus===5))p.fade=Math.min(1,p.fade+dt*1.2);
   const dg=far?0:dodge(p,me,dt);if(dg){if(p.idle<=0&&p.P[p.k]!==undefined)p.back=1;if(dg===2){p.lets=0;if(!p.mv){road(p);return}}}
   if(p.bus&&busStep(p,me,dt,dg,far))return;
   /* TURNS. Far from the bicycle he decides where to put his next steps in every fourth frame, each in his own (p.i); in between he walks on
      towards what he has decided, so place, turn and step still move every frame. Whoever is near, has heard the bell or makes way thinks in every frame */
   const calm=df>sight&&!dg&&!p.ds&&!(p.alert>0||p.hear>0||p.stun>0);
   if(p.mv){carry(p,dt,p.shut?kerb:move);road(p);if(p.st>2)lost(p);if(!p.mv)stood(p);p.chat=false;return}
   if(p.back&&!dg){p.back=0;if(!cost[cell(p.x,p.z)]){const c=snap(cell(p.x,p.z));if(c>=0){p.P.splice(p.k,0,c);p.P[p.k-1]=c}}}
   if(p.idle>0){p.idle-=dt;if(p.v>0)walk(p,p.a,0,dt,move);about(p);const m=p.pal;p.chat=false;if(p.see>0&&!far&&!m&&p.alert>0&&!dg){const to=Math.atan2(p.x-me.x,p.z-me.z);if(Math.abs(wrap(to-p.a))>1.35)face(p,to,dt)}
    if(m&&m.live&&!m.act&&p.v<.2){const to=Math.atan2(p.x-m.x,p.z-m.z),d=wrap(to-p.a);face(p,to,dt);if(!p.mv&&(m.vs||0)<.3&&Math.abs(d)<1.2&&Math.hypot(m.x-p.x,m.z-p.z)<1.7){p.chat=true;p.look=Math.max(-.5,Math.min(.5,d*.6))}}
    if(p.idle<=0){if(slow||p.i>=cap){p.idle=.01;if(!job)leave(p,df)}else if(!route(p))stay(p,df)}return}p.look*=1-Math.min(1,dt*3);p.chat=false;
   if(p.P[p.k]===undefined){if(p.v>.15){if(budget>0&&(budget--,R()<.7)&&ahead(p,most?6000:undefined))return;p.then=1;p.long=R()<.6;halt(p,.3,true)}else if(budget>0){p.v=0;budget--;if(R()<.3)p.idle=6+R()*14;else if(slow)p.idle=.01;else if(!route(p))p.idle=3}return}
   let q,e,qx,qz,ex,ez,sl,ux,uz,al;for(;;){q=p.P[p.k-1];e=p.P[p.k];qx=X(q);qz=Z(q);ex=X(e);ez=Z(e);sl=Math.hypot(ex-qx,ez-qz)||1;ux=(ex-qx)/sl;uz=(ez-qz)/sl;al=(p.x-qx)*ux+(p.z-qz)*uz;if(al>sl-.45&&p.P[p.k+1]!==undefined){p.k++;continue}break}
   const last=p.P[p.k+1]===undefined,rem=sl-al;if(last&&rem<.3)p.k++;
   // before he is at the end he knows where it goes on, or that he will stand there
   if(last&&rem<7&&!p.plan&&budget>0&&!(slow&&rem>2&&job)){budget--;if(p.i>=cap){p.plan=1;p.long=0}else if(R()<.4){p.plan=1;p.long=1}else if(slow&&rem>2)further(p);else if(!onward(p,most?6000:undefined)&&(p.tries=(p.tries||0)+1)>2){p.tries=0;p.plan=1;p.long=0}else if(p.P[p.k+1]!==undefined)p.tries=0}
   const since=sim.t-p.tt;let dir,want,kerbAt;
   if(calm&&(tick+p.i&3)&&since<.1){dir=p.td;want=p.tw;kerbAt=p.shut?Math.max(.4,p.tk-p.v*since):9;p.lets=false;road(p)}else{const dt4=calm?Math.max(dt,Math.min(since,.1)):dt;p.tt=sim.t;
   let g=al+1.6,tx,tz;const n1=p.P[p.k+1];if(g>sl&&n1!==undefined){const l=Math.hypot(X(n1)-ex,Z(n1)-ez)||1,o=Math.min(g-sl,l,1.3);tx=ex+(X(n1)-ex)/l*o;tz=ez+(Z(n1)-ez)/l*o;p.look=Math.max(-.6,Math.min(.6,wrap(Math.atan2(ex-X(n1),ez-Z(n1))-p.a)))*.8}else{g=Math.min(sl,g);tx=qx+ux*g;tz=qz+uz*g}
   dir=Math.atan2(p.x-tx+uz*p.off,p.z-tz-ux*p.off);want=p.sp*(1+.06*Math.sin(sim.t*.13+p.i*1.9));const n=Math.sin(p.a),o_=Math.cos(p.a);if(Math.sin(sim.t*.21+p.i*1.7)>.94)p.look+=dt4*2*(own(p,1)<.5?-1:1);
   // the others: he sees early whom he would meet and goes past on the side that is nearer, else on the right; behind somebody slow he slows down. Nobody keeps step with a neighbour
   others(p,n,o_,want,dt4);const turn=PASS[0];want=PASS[1];
   if(dg)dir=keep(p,me,p.a);else{if(!far)dir=keep(p,me,dir);const d1=dir-Math.max(-.85,Math.min(.85,turn));if(way(p,d1))dir=d1;else if(!way(p,dir)){/* close to an edge: back to the line of his way */const g1=Math.min(sl,al+.7);dir=Math.atan2(p.x-qx-ux*g1,p.z-qz-uz*g1)}dir+=shy(p,dir)}
   // before a crossing he waits for the lights and the cars
   const here=cell(p.x,p.z);p.road=here>=0&&zeb[here]>0;kerbAt=9;if(!p.road)for(let d=1.1;d<3.3;d+=.7){const c=cell(p.x+ux*d,p.z+uz*d);if(c>=0&&zeb[c]){if(!mayCross(p,zeb[c]))kerbAt=d;break}}p.shut=kerbAt<9;
   if(list.wx>1.02&&(p.id??p.i??0)*37%100>=45)want*=list.wx;if(p.road){want*=1.15;if(inCar(p.x-n*.75,p.z-o_*.75)&&!inCar(p.x,p.z))want=0}
   p.lets=!far&&!p.road&&yields(p,me,p.v<.12?dir:p.a);if(p.lets||p.stun>0&&!p.road)want=0;p.td=dir;p.tw=want;p.tk=kerbAt}
   if(p.v<.12){// he stands, with a way before him
    if(p.shut||want===0){p.v=0;p.wait=1;if(p.shut&&!p.lets)about(p);else p.look=0;return}if(p.wait){p.wait=0;p.hold=.15+.6*own(p,2)}if(p.hold>0){p.hold-=dt;return}start(p,dir,Math.max(.6,want));return}
   if(p.shut&&halt(p,kerbAt-.45,kerbAt<1.3)||last&&p.plan&&!dg&&halt(p,rem-.1)&&(p.then=1)||Math.abs(wrap(dir-p.a))>2.1&&p.v>.4&&halt(p,.3,true))return;
   if(!walk(p,dir,want,dt,p.shut||want===0?kerb:move,.9,want===0?2.6:1.7)){const c=cell(p.x,p.z);p.x+=(X(c)-p.x)*dt*2;p.z+=(Z(c)-p.z)*dt*2;p.st=(p.st||0)+dt;if(p.st>2)lost(p)}else p.st=0}
 function second(p,dt,me,far){const m=p.mate;if(m.act&&p.live){p.mv=null;face(p,Math.atan2(p.x-m.x,p.z-m.z),dt);if(p.mv)carry(p,dt,move);p.v*=Math.exp(-dt*5);return}if(!m.live){p.live=false;p.x=p.z=1e6;return}const rx=Math.cos(m.a)*.7*p.side,rz=-Math.sin(m.a)*.7*p.side;let tx=m.x+rx,tz=m.z+rz,c=cell(tx,tz);if(c<0||!cost[c]){tx=m.x+Math.sin(m.a)*.85;tz=m.z+Math.cos(m.a)*.85}
   if(!p.live||p.id!==m.id){p.live=true;p.id=m.id;c=cell(tx,tz);p.x=c>=0&&cost[c]?tx:m.x;p.z=c>=0&&cost[c]?tz:m.z;p.a=m.a;p.v=p.vs=m.v;p.S=m.S;p.mv=null;p.hold=p.ds=p.ex=p.ez=p.st=p.hear=p.stun=p.fl=p.fv=p.fh=p.alert=0}p.fade=m.fade;
   const dg=far?0:dodge(p,me,dt);if(dg===2&&!p.mv){road(p);return}if(p.mv){carry(p,dt,m.shut?kerb:move);road(p);p.chat=false;return}
   p.chat=m.chat;const ex=tx-p.x,ez=tz-p.z,d=Math.hypot(ex,ez),al=-ex*Math.sin(p.a)-ez*Math.cos(p.a),goes=m.mv?m.mv.c.out!==undefined:m.v>.35;p.look=goes?p.side*.45*Math.max(0,Math.sin(sim.t*.35+p.i)):0;
   if(p.v<.12){p.v=0;const late=d>.75&&!m.mv&&!m.chat;if(goes||late){p.hold=(p.hold>0?p.hold:.12+.3*own(p,3))-dt;if(p.hold<=0){p.hold=0;start(p,late?Math.atan2(-ex,-ez):m.mv?m.mv.to:m.a,goes?m.sp:.7)}}else{p.hold=0;const near=Math.hypot(p.x-m.x,p.z-m.z)<1.7&&m.idle>0;face(p,near?Math.atan2(p.x-m.x,p.z-m.z):m.a+p.side*.5,dt);if(!m.chat)about(p)}road(p);return}
   if(!goes){const ds=al+togo(m);if(!halt(p,Math.max(.15,ds)))walk(p,ds>.6?Math.atan2(-ex,-ez):p.a,Math.max(.4,Math.min(p.v,ds*1.2)),dt,m.shut?kerb:move)}
   else{const o=(m.cd||0)>0?0:p.ph-m.ph;p.cd=Math.abs(o-Math.round(o))<.12?.05:(p.cd||0)*(1-dt);const w=Math.max(0,Math.min(2.3,m.v+Math.max(-.6,Math.min(.8,(-ex*Math.sin(m.a)-ez*Math.cos(m.a))*.8)))),nx=p.x-Math.sin(p.a)*.5,nz=p.z-Math.cos(p.a)*.5,cn=cell(nx,nz);let dir=dg?p.a:Math.atan2(-(ex-Math.sin(m.a)*2.2),-(ez-Math.cos(m.a)*2.2));if(!far)dir=keep(p,me,dir);if(!dg&&!way(p,dir))dir=Math.atan2(p.x-m.x-Math.sin(m.a)*.6,p.z-m.z-Math.cos(m.a)*.6);if(!dg)dir+=shy(p,dir);walk(p,dir,cn>=0&&zeb[cn]&&inCar(nx,nz)&&!inCar(p.x,p.z)?0:w,dt,move,1.3,2.2)}road(p)}
 function gaze(p,dt,me,far){if(!p.live)return;let look=p.look;if(p.down){p.hl=0;return}if(!far)feel(p,me,dt);if(!far){const dx=p.x-me.x,dz=p.z-me.z,d=Math.hypot(dx,dz);if(d<24){const fx=-Math.sin(me.a||0),fz=-Math.cos(me.a||0),t=Math.max(-.1,Math.min(1.3,dx*fx+dz*fz)),ex=dx-fx*t,ez=dz-fz*t,e=Math.hypot(ex,ez);
    if(e<.62&&!sim.late||e<.4&&Math.abs(me.v||0)<3.5){const q=Math.min(.62-e,4.5*dt),k=e>.02?1/e:0,nx=k?ex*k:-fz*p.side,nz=k?ez*k:fx*p.side;if(free(p.x+nx*q,p.z+nz*q)){p.x+=nx*q;p.z+=nz*q}}
    // he hears or sees him come: a look a few seconds before he is there, held until he has passed; the quiet ones only when it is close
    const s=me.v<-.1?-1:1,mv=Math.abs(me.v||0),tt=(dx*fx+dz*fz)*s/Math.max(mv,.6),lat=Math.abs(dz*fx-dx*fz);if(p.ds||p.lets||d<3||mv>.6&&tt>-.35&&tt<2.3+1.4*own(p,4)&&lat<(own(p,5)<.25?2:4.5))p.see=.5+.5*own(p,6);
    if(p.see>0){let a=wrap(Math.atan2(dx,dz)-p.a);if(Math.abs(a)>2.5&&Math.abs(p.hl||0)>.15&&a*p.hl<0)a=-a;/* right behind him: over the shoulder he has begun with */if(Math.abs(a)<2.4||d<9||p.alert>0)look=Math.max(-1.15,Math.min(1.15,a))}}else if(!(d<30))p.see=0}p.see=(p.see||0)-dt;
   p.hw=(p.hw||0)+((look-(p.hl||0))*42-13*(p.hw||0))*Math.min(dt,.05);p.hl=(p.hl||0)+p.hw*Math.min(dt,.05)}
 function tread(p,dt){const h=p.ht||1,dx=p.x-p.lx,dz=p.z-p.lz;let d=p.lid===p.id?-dx*Math.sin(p.a)-dz*Math.cos(p.a):0;if(Math.abs(d)>.3)d=0;p.lx=p.x;p.lz=p.z;p.lid=p.id;if(!p.live||!(dt>0))return;
   p.vs=(p.vs||0)+(d/dt-(p.vs||0))*(1-Math.exp(-dt*6));const want=Math.min(MAXS,strideAt(Math.max(0,p.vs)/h)*(p.cad||1)*(1+(p.cd||0))*(p.style===2?.86:1));if(!p.mv)p.S=(p.S||0)+(want-(p.S||0))*(1-Math.exp(-dt*(want<p.S?2.6:5)));
   // when stopping, the feet still finish the step and come together
   let S=Math.max(.12,p.S);let r=d/(S*h);if(p.S>.1)r=Math.max(r,dt*.75);
   // turning on the spot is done with small steps, not by swivelling on both soles
   const tn=p.la!==p.la/* NaN: not known yet */?0:Math.abs(Math.atan2(Math.sin(p.a-p.la),Math.cos(p.a-p.la)))/dt;p.la=p.a;p.tn=(p.tn||0)+(Math.min(tn,6)-(p.tn||0))*(1-Math.exp(-dt*9));
   if(!p.mv&&p.tn>.45&&p.vs<.35&&!(p.pose&&p.pose[3]>.3)){p.S=Math.max(p.S,.2);S=Math.max(S,p.S);r=Math.max(r,dt*(.5+p.tn*.45))}if(!p.mv)p.ph=(p.ph+Math.max(0,Math.min(r,dt*1.7)))%1;
   // foot lock: the print of a standing foot stays in the world while the body turns, sidesteps or stops
   const fx=-Math.sin(p.a),fz=-Math.cos(p.a),fo=p.fo??=[0,0,0,0],lk=p.lk??=[null,null];for(let k=0;k<2;k++){const q=(p.ph+k*.5)%1,al=footprint(q,p.S)*h,s=(k?1:-1)*LEG.hx*h,wx=p.x+fx*al-fz*s,wz=p.z+fz*al+fx*s;let L=lk[k];if(L&&L.id!==p.id){L=lk[k]=null;fo[k*2]=fo[k*2+1]=0}
    if(q<LEG.off){L??=lk[k]={id:p.id,x:wx+(fx*fo[k*2]-fz*fo[k*2+1])*h,z:wz+(fz*fo[k*2]+fx*fo[k*2+1])*h};let ox=(L.x-wx)/h,oz=(L.z-wz)/h;const m=Math.hypot(ox,oz);if(m>.24){ox*=.24/m;oz*=.24/m;L.x=wx+ox*h;L.z=wz+oz*h}fo[k*2]=ox*fx+oz*fz;fo[k*2+1]=-ox*fz+oz*fx}
    else{lk[k]=null;const e=Math.exp(-dt*11);fo[k*2]*=e;fo[k*2+1]*=e}}
   // weight goes from one leg to the other every few seconds while standing
   const w=Math.sin(sim.t*.23+p.i*2.4)+.4*Math.sin(sim.t*.51+p.i);p.sway=(p.sway||0)+((w>0?1:-1)*Math.min(1,.55+Math.abs(w)*.4)-(p.sway||0))*(1-Math.exp(-dt*1.6))}
 sim={ring,startle:(p,k=1)=>stir(p,.06,k,false),list,cost,cell,near,yard,open,win,free,route,snap,path,pull,X,Z,inCar,count,late:false,source:src,
  /** f({cost,open,cell,X,Z,w,h}) closes cells  now and in every window to come */
  mark(f){marks.push(f);f(api())},update(dt,me){const far=!me||Math.abs(me.x)>9e4&&Math.abs(me.z)>9e4,f=far?home:me;at_=f;rider=far?null:me;if(!far){const v=Math.abs(me.v||0),loud=me.skid>=.5&&v>2.5;shy_-=dt;if(shy_<=0&&(loud||pace-v>1&&pace>3)){shy_=2.5;fright(me,loud)}pace+=(v-pace)*(1-Math.exp(-dt*5));if(dt>0)bend+=(Math.max(-1.2,Math.min(1.2,wrap((me.a||0)-head)/dt))-bend)*(1-Math.exp(-dt*6));head=me.a||0}else pace=bend=0;most=!win.comp?0:!far&&Math.abs(me.v||0)>9?1:3;budget=most===1?++beat%2:2;/* on a fast ride the whole crowd is renewed every few seconds: one way in every second frame is enough */tick++;sight=Math.max(48,far?0:Math.abs(me.v||0)*2.6+6);const q0=src.pavement(f.x,f.z);if(q0!==win)use(q0);
  cap=Math.max(6,count*(sim.share??1));
  // the first crowd, once the hour has said how many walk
  if(!ready){ready=true;for(const p of list)if(!p.mate&&!p.ext&&p.i<cap)spawn(p,home,8,110)}
  ln=0;for(let i=0;i<list.length;i++){const p=list[i];if(!p.live)continue;LX[ln]=p.x;LZ[ln]=p.z;LP[ln++]=p}
  slow=most>0&&sim.started&&ln>count*(sim.share??1)*.8;if(job)dig();
  // ---------- a bus that stands at a stop: some get off, some of those waiting walk to its doors ----------
  if(visits.size)for(const [k,v] of visits)if(!v.c.live||!(v.c.dw>0))visits.delete(k);
  if(cool.size&&tick%180===0)for(const [k,t] of cool)if(t<=sim.t)cool.delete(k);
  const stopsArr=src.busStops||[];
  if(stopsArr.length&&traffic)for(const c of traffic.cars||[]){
   if(!c.live||!BUS[c.ty]||!(c.dw>0)||far||Math.abs(c.x-at_.x)>170||Math.abs(c.z-at_.z)>170)continue;
   let best=null,bd=7;
   for(const s of stopsArr){if(c.ux*s[2]+c.uz*s[3]<.7)continue;const dx=c.x-s[0],dz=c.z-s[1],d=Math.hypot(dx,dz);if(d<bd){bd=d;best=s}}
   if(!best)continue;
   let v=visits.get(c.id);
   if(!v){
    const rx=-c.uz,rz=c.ux,f=LEN[c.ty]/2-1.35,r=HW[c.ty]+.12,vx=c.x+c.ux*f+rx*r,vz=c.z+c.uz*f+rz*r;
    const dk=(vx-best[0])*best[2]+(vz-best[1])*best[3],dl=-(vx-best[0])*best[3]+(vz-best[1])*best[2];
    v={c,s:best,door:{x:vx,z:vz,a:Math.atan2(-rx,-rz)},need:1+((busHash(c.id*1.37,best[0])*2)|0),outN:0};
    visits.set(c.id,v);cool.set(stopKey(best),sim.t+12);
    const cand=[];
    for(const p of list){
     if(!p.live||p.bus!==1||Math.abs(p.bsx-best[0])>.5||Math.abs(p.bsz-best[1])>.5)continue;
     const [pk,pd]=localOf(p),e1=2.9,e2=-2.9,endK=Math.abs(pk-e1)+Math.abs(e1-dk)<=Math.abs(pk-e2)+Math.abs(e2-dk)?e1:e2;
     const est=hitsShelter(pk,pd,dk,dl)?Math.abs(pk-endK)+Math.abs(pd-dl)+Math.abs(endK-dk)+.6:Math.hypot(pk-dk,pd-dl);
     if(est<12.8)cand.push([est,p]);
    }
    cand.sort((a,b)=>a[0]-b[0]);
    const nb=cand.length?Math.min(cand.length,1+((busHash(best[0],c.id)*2)|0)):0;
    for(let i=0;i<nb;i++){const p=cand[i][1];p.bus=2;p.bk=dk;p.bd=dl;p.bt=0;p.plan=0;p.mv=null;p.P=[];p.k=0;p.v=0;p.S=0;p.w=0;p.ex=p.ez=0;p.ds=0;p.idle=0}
   }
   if(v.need>0)tryExit(v);
  }
  for(let i=0;i<list.length;i++)person(list[i],dt,me,far,f);
  // ---- the second of a pair keeps beside the first: sets off a moment after him, stops with him, turns to him when they talk
  for(let i=0;i<list.length;i++){const p=list[i];if(p.mate&&!p.act)second(p,dt,me,far)}
  // last resort: nobody stands inside the bicycle; and people look at a rider who comes close
  for(let i=0;i<list.length;i++)gaze(list[i],dt,me,far);
  // steps follow the ground really covered: phase = distance / stride, so a standing foot does not slide
  for(let i=0;i<list.length;i++)tread(list[i],dt);
  sim.t+=dt;if(sim.t>4)sim.started=true},t:0,started:false};
 return sim}
/* ---------- rendering ---------- */
const HEAD=`attribute vec2 aB;attribute vec4 aI,aV,aF;attribute vec3 aTop,aBot;attribute vec4 aHair;varying vec3 vCol,vHr;varying float vFade,vKind,vMood;varying float vPart;varying vec3 vP;varying vec3 vSk;varying float vWear;uniform sampler2D tG,tP;
#define TAU 6.2831853
// st = manner: 1 phone in hand, 2 old, 3 in a hurry, 4 bag in the right hand, 5 standing and talking
uniform float uT;
// what he wears (aHair.w, from 65536 on; 0 = a jacket): sleeves 0 long 1 short 2 none, + 4 * legs 0 long 1 shorts 2 bare, + 16 * pattern
float wear(){return floor(aHair.w/65536.);}
/** the figure at rest; bare arms and legs are drawn thinner than the cloth they are cut from */
vec3 rest(){vec3 p=position;float w=wear();if(w>.5&&aB.x>.5&&aB.x<8.5){float s=mod(w,4.),l=mod(floor(w/4.),4.);if(aB.y<.5)p-=normal*.0105*(1.-smoothstep(1.195,1.215,p.y-(s>1.5?9.:s>.5?0.:-9.)));else if(aB.y<1.5)p-=normal*.0125*(1.-smoothstep(.535,.56,p.y-(l>1.5?9.:l>.5?0.:-9.)));}return p;}
// aF = offset of the planted feet (left forward, right; right forward, right)
// aI = phase (0..1, left heel strike), stride, fade, head turn; aV = skin, arm swing, weight shift when standing, posture
vec4 leg(float f,float S){return textureLod(tG,vec2(f+${.5/TABLE.w},(clamp(S/${TABLE.s},0.,1.)*${TABLE.h-1}.+.5)/${TABLE.h}.),0.);}
// turn about the x axis: positive swings a hanging limb forward (-z) and lifts the toes
vec3 fw(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
vec3 rz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}
void walk(inout vec3 p,inout vec3 n){float b=aB.x,f=aI.x,S=aI.y,k=clamp(S/1.3,0.,1.),still=1.-smoothstep(.12,.5,S),y0=p.y,yw=.085*k*cos(TAU*f);
 bool low=b>.5&&b<4.5;float s=b<.5||b>8.5?(p.x<0.?-1.:1.):(b<2.5||(b>4.5&&b<6.5))?-1.:1.;
 int st=int(mod(floor(aHair.w/8192.),8.));float seed=aI.x*6.2832+aV.x*17.;
 // relaxed leg while standing: the knee gives way on the side without weight
 float relL=still*max(0.,aV.z),relR=still*max(0.,-aV.z);vec4 l=leg(f,S)+vec4(.36,.44,-.05,0.)*relL,r=leg(f+.5,S)+vec4(.36,.44,-.05,0.)*relR;float pel=l.w-.004*still;
 if(low){vec4 q=s<0.?l:r;float x=${J.hx}*s,rel=s<0.?relL:relR;p.x-=x;
  // toes stay on the ground while the heel rises
  if(p.y<.1&&p.z<-${LEG.ball}){float t=clamp(-q.z,0.,${TOE.toFixed(4)})*(1.-smoothstep(.61,.72,fract(f+(s<0.?0.:.5))));vec3 o=vec3(0.,.012,-${LEG.ball});p=o+fw(p-o,t);n=fw(n,t);}
  float wf=1.-smoothstep(${ANKLE[0]},${ANKLE[1]},y0),wk=1.-smoothstep(${KNEE[0]},${KNEE[1]},y0),a=(q.z-q.x+q.y)*wf;vec3 A=vec3(0.,${LEG.ankle},0.),K=vec3(0.,${LEG.knee},0.),H=vec3(0.,${LEG.hip},0.);
  float to=-s*(.07+.09*still)*wf;p=ry(p,to);n=ry(n,to);p=A+fw(p-A,a);n=fw(n,a);p=K+fw(p-K,-q.y*wk);n=fw(n,-q.y*wk);p=H+fw(p-H,q.x);n=fw(n,q.x);
  p.x+=x+s*.05*still*clamp((${J.hip}-y0)/.85,0.,1.)-s*.018*k*clamp((${J.hip}-y0)/.85,0.,1.);p.z-=${LEG.hx}*sin(s<0.?yw:-yw);
  vec2 fo=(s<0.?aF.xy:aF.zw)*clamp((${J.hip}-y0)/.85,0.,1.);p.x+=fo.y;p.z-=fo.x;}
 else if(b>4.5&&b<8.5){float c=cos(TAU*f)*(s<0.?-1.:1.),a=.03*still+k*(aV.y*.42*c-.1),e=.14+k*(.22+.2*c),tw=0.,out1=0.;
  if(st==1&&s>0.){a=.3+.03*c*k;e=1.55;tw=.45;}else if(st==2){a*=.45;e+=.12;}else if(st==3){a*=1.35;e+=.45*k;}else if(st==4&&s>0.){a*=.2;e*=.5;out1=.09;}
  else if(st==5){// talking with the hands, one at a time, then listening
   float m=smoothstep(.1,.65,sin(uT*.83+seed+(s<0.?0.:2.6)))*still;a+=m*(.32+.1*sin(uT*3.1+seed));e+=m*(1.25+.28*sin(uT*5.3+seed+s));tw=m*.25;out1=m*.12*(1.+sin(uT*2.2+seed));}
  {e*=1.-smoothstep(${ELBOW[0]},${ELBOW[1]},y0);vec3 E=vec3(${J.sx+.024}*s,${J.el},0.);p=E+fw(p-E,e);n=fw(n,e);}vec3 o=vec3(${J.sx}*s,${J.sh},0.);p=o+ry(p-o,tw*s);n=ry(n,tw*s);p=o+fw(p-o,a);n=fw(n,a);p=o+rz(p-o,out1*s);n=rz(n,out1*s);}
 else if(b>8.5){float nd=st==1?-.36:st==2?.1:st==5?.07*sin(uT*2.9+seed)*still:0.;vec3 N=vec3(0.,${J.neck},0.);p=N+fw(p-N,nd);n=fw(n,nd);p=ry(p,aI.w);n=ry(n,aI.w);}
 else if(p.y<${J.hip}){// skirts of the coat: the front follows the leading thigh, the back the trailing one
  float t=${J.hip}-p.y,q=.5+.5*smoothstep(0.,.1,abs(p.x)),c=p.x<0.?mix(r.x,l.x,q):mix(l.x,r.x,q);p.z-=t*tan(p.z<0.?max(c,-.04):min(c,.04));}
 if(!low){// pelvis and shoulders turn against each other, the head looks ahead
  float tw=b>8.5?0.:mix(-yw,yw*.95,b>.5?1.:smoothstep(.95,1.38,y0));p=ry(p,tw);n=ry(n,tw);
  float ln=-(.02+.035*k+.05*aV.w+(st==2?.17:st==3?.075*k:0.))*(b>8.5?1.:smoothstep(.9,1.3,y0));vec3 o=vec3(0.,${J.hip},0.);p=o+fw(p-o,ln);n=fw(n,ln);}
 // weight over the standing leg; the feet stay where they are
 p.x+=(-.016*k*cos(TAU*(f-.31))+.05*still*aV.z)*clamp(y0/${J.hip},0.,1.);p.y+=pel;}`;
const BODY=`
void body(inout vec3 p,inout vec3 n){walk(p,n);int k=int(mod(aHair.w,256.))-1;if(k<0)return;vec4 r=texelFetch(tP,ivec2(0,k),0);vec3 q=rest(),m=normal;posed(q,m,r,texelFetch(tP,ivec2(1,k),0),texelFetch(tP,ivec2(2,k),0),texelFetch(tP,ivec2(3,k),0),texelFetch(tP,ivec2(4,k),0),texelFetch(tP,ivec2(5,k),0));p=mix(p,q,r.w);n=normalize(mix(n,m,r.w));}`;
const POSE=`
// a pose from src/street/poses.js: six texels per person, angles in radians (positive swings forward)
void posed(inout vec3 p,inout vec3 n,vec4 r,vec4 g,vec4 al,vec4 ar,vec4 h,vec4 tw){
 float b=aB.x,y0=p.y,s=b<.5||b>8.5?(p.x<0.?-1.:1.):(b<2.5||(b>4.5&&b<6.5))?-1.:1.;vec3 H=vec3(0.,${J.hip},0.);
 bool low=b>.5&&b<4.5;
 if(low){float hp=s<0.?g.x:g.z,kn=s<0.?g.y:g.w,sp=s<0.?h.x:h.y,wf=1.-smoothstep(${ANKLE[0]},${ANKLE[1]},y0),wk=1.-smoothstep(${KNEE[0]},${KNEE[1]},y0);
  vec3 A=vec3(0.,${LEG.ankle},0.),K=vec3(0.,${LEG.knee},0.),o=vec3(${J.hx}*s,${J.hip},0.);
  float a=clamp(kn-hp,-.6,.6)*wf;p=A+fw(p-A,a);n=fw(n,a);p=K+fw(p-K,-kn*wk);n=fw(n,-kn*wk);p=H+fw(p-H,hp);n=fw(n,hp);p=o+rz(p-o,sp*s);n=rz(n,sp*s);}
 else{
  if(b>4.5&&b<8.5){vec4 q=s<0.?al:ar;float e=q.z*(1.-smoothstep(${ELBOW[0]},${ELBOW[1]},y0));vec3 E=vec3(${J.sx+.024}*s,${J.el},0.),o=vec3(${J.sx}*s,${J.sh},0.);p=E+fw(p-E,e);n=fw(n,e);float t=(s<0.?tw.x:tw.y)*s;p=o+ry(p-o,t);n=ry(n,t);p=o+fw(p-o,q.x);n=fw(n,q.x);p=o+rz(p-o,q.y*s);n=rz(n,q.y*s);}
  else if(b>8.5){vec3 o=vec3(0.,${J.neck},0.);p=o+fw(p-o,-ar.w);n=fw(n,-ar.w);p=ry(p,h.w);n=ry(n,h.w);}
  if(b<.5&&y0<${J.hip}){float t=${J.hip}-y0,q=.5+.5*smoothstep(0.,.1,abs(p.x)),c=p.x<0.?mix(g.z,g.x,q):mix(g.x,g.z,q),m=smoothstep(.45,1.05,c);
    // a little swing shears the hem; a raised thigh takes the cloth with it, the back hugging the underside
    vec3 sh=p;sh.z-=t*tan(clamp(p.z<0.?max(c,-.04):min(c,.04),-1.,1.));vec3 o=p;float far=smoothstep(.06,.3,t),mid=exp(-pow(p.x/.05,2.));o.x*=1.-m*(.05+.07*far);if(o.z>0.)o.z*=1.-.5*m;else o.z=o.z*(1.-.14*m)+m*far*.035*mid;
    // the cloth rounds over the hips instead of folding at a line, and dips between the thighs
    float a=min(c,2.1)*smoothstep(-.025,.16,t);o=H+fw(o-H,a);p=mix(sh,o,m);n=normalize(mix(n,fw(n,a),m));}
  else{float u=b>.5?1.:smoothstep(.93,1.2,y0),ln=-al.w*u,tw=h.z*u;p=ry(p,tw);n=ry(n,tw);p=H+fw(p-H,ln);n=fw(n,ln);}}
 p=H+rz(fw(p-H,r.x),r.y);n=rz(fw(n,r.x),r.y);p.y+=r.z;}
`;
export const SLOTS=140;let gaitTex,poseData,poseTex;const poses=()=>{if(!poseTex){poseData=new Float32Array(SLOTS*24);poseTex=new THREE.DataTexture(poseData,6,SLOTS,THREE.RGBAFormat,THREE.FloatType);poseTex.needsUpdate=true}return poseTex};
const gait=()=>{if(!gaitTex){gaitTex=new THREE.DataTexture(Uint16Array.from(table(),THREE.DataUtils.toHalfFloat),TABLE.w,TABLE.h,THREE.RGBAFormat,THREE.HalfFloatType);gaitTex.wrapS=THREE.RepeatWrapping;gaitTex.magFilter=gaitTex.minFilter=THREE.LinearFilter;gaitTex.needsUpdate=true}return gaitTex};
// height of seams, folds and strands in metres, turned into a normal; gone where a pixel is wider than the detail
const RELIEF=`{float px=fwidth(vP.y),fade=1.-smoothstep(.004,.011,px);if(fade>0.){float h=0.,z0=vP.z>5.?vP.z-10.:vP.z;
 if(gPt<1.5){// cloth: wrinkles across the joints, weave, side seams, shoulder seam, cuffs and hem
  float j=exp(-pow((vP.y-1.13)/.09,2.))+exp(-pow((vP.y-.5)/.09,2.))+exp(-pow((vP.y-1.)/.1,2.))+.35;
  h=.011*j*(nn(vec2(vP.x*13.+z0*9.,vP.y*46.+vP.x*11.))-.5)+.005*(nn(vec2((vP.x+z0)*31.,vP.y*19.))-.5)+.0005*(nn(vec2((vP.x-z0)*420.,vP.y*420.))-.5)*(1.-smoothstep(.0012,.003,px));
  h-=.0016*(1.-smoothstep(.0015,.0045,abs(z0-.008)));h-=.0018*(1.-smoothstep(.002,.006,abs(vP.y-1.405+abs(vP.x)*.12)));
  h+=.0016*((1.-smoothstep(.012,.016,abs(vP.y-.892)))+(1.-smoothstep(.012,.016,abs(vP.y-.845))))*step(vPart,.5)*step(vWear,.5);}
 else if(vPart>4.5&&vPart<5.5){// packs and bags: stitched panels and a zip
  h=.003*(nn(vec2(vP.x*40.,vP.y*40.))-.5)-.004*(1.-smoothstep(.003,.007,abs(vP.y-1.27+vP.x*vP.x*3.)))-.003*(1.-smoothstep(.003,.006,abs(abs(vP.x)-.09)));}
 else if(vPart>2.5&&vPart<3.5){float a=atan(vP.x,z0);h=.0035*(nn(vec2(a*34.+vP.y*14.,vP.y*13.))-.5)+.0018*(nn(vec2(a*95.+vP.y*30.,vP.y*40.))-.5);}
 h*=fade;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float d=dot(sx,r1);normal=normalize(abs(d)*normal-sign(d)*(dFdx(h)*r1+dFdy(h)*r2));}}`;
const clock={value:0};
function patch(m,shadow){m.onBeforeCompile=s=>{s.uniforms.uT=clock;s.uniforms.tG={value:gait()};s.uniforms.tP={value:poses()};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HEAD+POSE+BODY);
  if(shadow)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=rest();{vec3 nn=vec3(0.,1.,0.);body(transformed,nn);}');
  else{s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 wp0=rest();vec3 objectNormal=normal;body(wp0,objectNormal);`).replace('#include <begin_vertex>',`vec3 transformed=wp0;vFade=aI.z;vPart=aB.y;vKind=mod(floor(aHair.w/256.),4.);vMood=mod(floor(aHair.w/1024.),8.);vP=vec3(position.xy,position.z+(aB.x>.5?10.:0.));{float q=aB.y;vec3 sk=mix(vec3(.64,.41,.30),vec3(.40,.225,.145),aV.x);vHr=aHair.xyz;vSk=sk;vWear=wear();vCol=q<.5?aTop:q<1.5?aBot:q<2.5?sk:q<3.5?aHair.xyz:q<4.5?mix(vec3(.028,.024,.022),vec3(.55),step(vWear>.5?.38:.72,fract(aV.x*7.3))):q<5.5?mix(mix(aTop.bgr*.55+.015,vec3(.05,.045,.05),step(.5,fract(aV.x*3.1))),vec3(.58,.56,.5),step(.5,vWear)*step(.74,fract(aV.x*5.3))):q<6.5?vec3(.012):mix(vec3(.022,.018,.016),vec3(.11,.05,.025),step(.6,fract(aV.x*5.7)));}`).replace('#include <project_vertex>',`#include <project_vertex>
   if(aB.x>.5&&aB.x<3.5&&abs(aB.x-2.)>.5){// the thigh lies under the jacket: up to 7 cm further from the eye
    vec4 q=projectionMatrix*vec4(mvPosition.xy,mvPosition.z-.07*smoothstep(.5,.72,position.y),1.);gl_Position.z=q.z/q.w*gl_Position.w;}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vCol,vP,vHr;varying float vFade,vPart,vKind,vMood,vWear;varying vec3 vSk;float gPt;float ln(float d,float w,float p){return 1.-smoothstep(w-p*.5,w+p,d);}float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}').replace('#include <color_fragment>',`if(vFade<.99){vec2 g=mod(floor(gl_FragCoord.xy),4.);float h=fract(dot(g,vec2(.4375,.1875))+.03);if(vFade<0.?h<-vFade:h>=vFade)discard;}{vec3 k=vCol;float px=fwidth(vP.y)+.001;gPt=vPart;
    if(vWear>.5&&vPart<1.5){// summer: where the cloth ends there is skin; stripes, checks, a print, buttons
     float w=floor(vWear+.5),sl=mod(w,4.),lg=mod(floor(w/4.),4.),st=floor(w/16.),limb=step(5.,vP.z),z0=vP.z-10.*limb,ax=abs(vP.x),fr=step(z0,0.)*(1.-limb),hem=vPart<.5?(limb>.5?(sl>1.5?9.:sl>.5?1.205:0.):0.):(lg>1.5?9.:lg>.5?.548:0.);bool sk=vP.y<hem;
     if(vPart<.5&&limb<.5&&st>4.5&&st<7.5)sk=vP.y>(z0<0.?1.365:1.42)+ax*ax*(z0<0.?7.:3.)&&ax<.115;
     if(vPart<.5&&limb<.5&&(st>2.5&&st<4.5)&&fr>.5)sk=ax<(vP.y-1.41)*.55;
     if(sk){k=vSk;gPt=2.1;k*=1.-.25*(1.-smoothstep(0.,.02,hem-vP.y));}
     else{
      if(vPart<.5){vec3 li=mix(vec3(.72,.7,.66),k*.35,step(.3,dot(k,vec3(.3,.6,.1))));
       if(st>.5&&st<1.5)k=mix(k,li,smoothstep(.45-px*12.,.45+px*12.,abs(fract(vP.y/.052)-.5)*2.)*(1.-smoothstep(.01,.03,px)));
       if(st>1.5&&st<2.5){vec2 g=vec2(vP.x,vP.y-1.235);float d=length(g*vec2(1.,1.25)),b=step(d,.062)*step(.35,nn(g*70.+vSk.x*40.));k=mix(k,li,fr*b);}
       if(st>3.5&&st<4.5){vec2 g=abs(fract(vec2(atan(vP.x,-z0)*(limb>.5?.07:.16),vP.y)/.062)-.5)*2.;float f=1.-smoothstep(.008,.022,px);k=mix(k,li,.5*f*(step(.62,g.x)*.7+step(.62,g.y)*.7));}
       if(st>2.5&&st<4.5&&fr>.5){k*=1.-.35*(1.-smoothstep(.0025,.0025+px,abs(ax-.016)))*step(vP.y,1.42);k=mix(k,vec3(.6),step(ax,.006)*step(abs(fract((vP.y-.03)/.088)-.5),.06)*step(px,.006)*.8);}
       if(st>4.5&&st<5.5){vec2 g=vec2(atan(vP.x,-z0)*(limb>.5?.06:.17),vP.y)*24.;vec2 i=floor(g),f=fract(g)-.5;float a=hh(i);f+=vec2(a-.5,hh(i+7.)-.5)*.5;float d=length(f);k=mix(k,mix(vec3(.75,.72,.66),mix(vec3(.6,.1,.09),vec3(.7,.42,.05),step(.5,a)),step(.35,fract(a*7.))),step(d,.2+.12*a)*step(.3,a)*(1.-smoothstep(.006,.016,px)));}
       if(st>5.5&&limb<.5)k*=1.-.45*(1.-smoothstep(.012,.012+px,abs(vP.y-1.045)));}
      k*=1.-.3*(1.-smoothstep(.004,.004+px,abs(vP.y-hem-.016)))*step(.1,hem)*step(hem,8.);}}
    if(vPart<1.5&&gPt<1.5){// cloth: soft creases, zip, hems, pockets
    k*=.8+.4*nn(vec2(vP.x*14.+vP.y*5.,vP.y*17.));if(vWear<.5&&vPart<.5&&vP.z<5.){float fr=step(vP.z,0.),zx=abs(vP.x);k*=1.-.5*fr*(1.-smoothstep(.004,.004+px,zx))*step(vP.y,1.43);k*=1.-.4*(1.-smoothstep(.003,.003+px,abs(vP.y-1.456)));float pk=(1.-smoothstep(.003,.003+px,abs(vP.y-1.02+(zx-.1)*.9)))*step(.07,zx)*step(zx,.13)*fr;k*=1.-.45*pk;}
    if(vPart<.5&&vP.z>5.)k*=1.-.4*(1.-smoothstep(.003,.003+px,abs(vP.y-.905)));k*=mix(vWear>.5?.5:.12,1.,smoothstep(.02,.3,abs(dot(normalize(vNormal),normalize(vViewPosition)))));}
    else if(gPt>1.5&&vPart<1.5)k*=mix(.3,1.,smoothstep(.02,.35,abs(dot(normalize(vNormal),normalize(vViewPosition)))));
    else if(vPart<2.5&&vP.y>1.47){// face: eyes, brows, lips, stubble; the shape is in the mesh
     float ax=abs(vP.x),fem=step(2.1,vPart),fr=1.-smoothstep(-.062,-.045,vP.z-10.),ang=mod(floor(vMood+.5),2.),mo=floor((vMood+.5)/2.);vec2 e=vec2(ax-.0305,vP.y-1.6085);float w=.0145,hh2=.0062*(1.-.32*ang)*max(0.,1.-e.x*e.x/(w*w));
     k*=1.-.34*fr*exp(-dot(e/vec2(.022,.014),e/vec2(.022,.014)));
     // the lie of the face, painted so that it reads in flat light: nose sides and underside, lid fold, folds by the mouth, chin and jaw
     {float nz=smoothstep(1.562,1.572,vP.y)*(1.-smoothstep(1.598,1.616,vP.y));k*=1.-.26*fr*nz*exp(-pow((ax-.0125)/.0042,2.));k*=1.+.09*fr*nz*exp(-pow(ax/.0045,2.));
      k*=1.-.38*fr*exp(-pow((vP.y-1.5585)/.0032,2.))*(1.-smoothstep(.008,.016,ax));k*=1.-.22*fr*exp(-pow((vP.y-1.5255)/.0042,2.))*(1.-smoothstep(.01,.02,ax));
      k*=1.-.3*fr*ln(abs(e.y-.0112+e.x*e.x*22.),.0011,px)*(1.-smoothstep(.012,.017,abs(e.x)));
      float ny=clamp((1.566-vP.y)/.032,0.,1.);k*=1.-(.13+.14*ang)*fr*ln(abs(ax-mix(.0145,.0285,ny)),.0014,px)*step(1.532,vP.y)*step(vP.y,1.567);
      k*=1.-.3*(1.-smoothstep(1.488,1.512,vP.y))*smoothstep(1.47,1.48,vP.y);
      // the angry one: flushed, a crease between the brows
      k=mix(k,k*vec3(1.08,.86,.83),ang*fr*.6);k*=1.-.27*ang*fr*ln(abs(ax-.0062),.0012,px)*step(1.621,vP.y)*step(vP.y,1.644);}
     k=mix(k,k*vec3(1.1,.84,.78),fr*.5*exp(-pow(length(vec2(ax-.046,vP.y-1.577))/.018,2.)));
     float eye=fr*(1.-smoothstep(hh2-px*.4,hh2+px*.6,abs(e.y)))*step(abs(e.x),w);vec3 ey=mix(vec3(.50,.47,.44),vec3(.035,.018,.01),ln(length(e-vec2(0.,.0006)),.0056,px));ey=mix(ey,vec3(.004),ln(length(e),.0024,px));k=mix(k,ey,eye);
     float lid=fr*step(abs(e.x),w+.002)*ln(abs(e.y-hh2-.0006),.0011+.0008*fem,px);k=mix(k,vec3(.02,.013,.01),lid*.85);
     float br=1.627-.012*pow(max(0.,(ax-.03)/.03),2.)-ang*(.0075*(1.-smoothstep(.01,.04,ax))-.002);k=mix(k,vHr*.8+.004,fr*.8*ln(abs(vP.y-br),mix(.0036,.0024,fem)*(1.+.3*ang)*(1.-.5*smoothstep(.03,.05,ax)),px)*smoothstep(.010,.016,ax)*(1.-smoothstep(.046,.052,ax)));
     float lx=1.-pow(ax/.0235,2.),lp=fr*step(0.,lx)*(1.-smoothstep(.0068,.0068+px,abs(vP.y-1.5385)/max(.05,sqrt(max(lx,0.)))));k=mix(k,k*mix(vec3(.84,.60,.56),vec3(.86,.36,.36),fem),lp);k*=1.-.6*fr*step(0.,lx)*ln(abs(vP.y-1.5387),.0009,px);
     if(mo>.5){// talking: the mouth opens, upper teeth show when it is wide
      float ox=1.-pow(ax/.0185,2.),oh=.0028*mo*sqrt(max(ox,0.)),dy=vP.y-(1.5385-.0014*mo);float op=fr*step(0.,ox)*(1.-smoothstep(oh-px*.5,oh+px*.5,abs(dy)));
      k=mix(k,mix(vec3(.035,.006,.006),vec3(.42,.38,.33),step(1.5,mo)*smoothstep(oh*.35,oh*.55,dy)),op);}
     
     k*=1.-.55*fr*ln(length(vec2(ax-.0065,(vP.y-1.5665)*1.3)),.0032,px);
     k=mix(k,k*vec3(.72,.74,.78),(1.-fem)*.55*(1.-smoothstep(1.545,1.565,vP.y))*smoothstep(1.47,1.49,vP.y)*(1.-smoothstep(-.03,.0,vP.z-10.)));}
    else if(vPart>2.5&&vPart<3.5){// strands
     float a=atan(vP.x,vP.z-10.);k*=.55+.75*nn(vec2(a*26.+vP.y*9.,vP.y*16.))*(.7+.6*nn(vec2(a*70.,vP.y*30.)));}
    if(vKind>.5){if(vPart>4.5&&vPart<5.5)k=vec3(.012,.018,.045);if(vPart<.5&&vP.z<5.&&(abs(vP.y-1.245)<.022||abs(vP.y-1.04)<.016))k=vKind>1.5?vec3(.55,.55,.5):vec3(.42,.62,.03);}diffuseColor.rgb=k;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gPt>1.5&&gPt<2.5?.55:(vPart>3.5&&vPart<4.5)||vPart>6.5?.6:vPart>2.5&&vPart<3.5?.86:.95;').replace('#include <normal_fragment_maps>',RELIEF)}};m.customProgramCacheKey=()=>'ped2'+!!shadow;return m}
/** share of the crowd in jackets, 0…1. s = state of the weather, y = metres over the centre */
export const chill=(s,y=0)=>{const q=(a,b,v)=>Math.max(0,Math.min(1,(v-a)/(b-a)));return Math.max(q(450,1100,y),s?Math.max(.62*(s.night||0),.8*q(.05,.5,s.rain||0),q(17,9,s.temp??25),.35*(s.fog||0)):0)};
export function createPeople(W,at,traffic,o={}){const sim=createPeopleSim(W,at,traffic,{extra:72,...o}),G=new THREE.Group(),R=rng(17),slope=W.slope,gy=W.gy?.walk||W.gy||null,crowd=createCrowd(G);
 // Far away and until the files are there: four plain builds, each in a jacket and in summer clothes. Who he is (crowd.js: figure, sex, colours) is settled when he comes, so both pictures of him match.
 const V=[{hair:'short'},{hair:'long',fem:1},{hair:'bun',fem:1},{hair:'bun',fem:1}],SUM=[{summer:1},{summer:1},{summer:1},{summer:1,skirt:1}];
 const build=k=>k.sex==='m'?0:k.skirt?3:k.style==='long'?1:2,coat=k=>k.warm===2||!!k.suit;
 /** sleeves + 4 legs + 16 pattern, see wear() in the shader */
 const wearOf=k=>k.bare.includes('chest')?(k.name==='asel'||k.name==='olga'?1:2):k.bare.includes('arms')?1+(k.shorts?4:0)+(k.shorts?16:0):k.skirt?8:48;
 const mat=patch(new THREE.MeshStandardMaterial({roughness:.9}),false),dep=patch(new THREE.MeshDepthMaterial(),true);const n=sim.list.length,note=(r,sc,cam)=>crowd.note(r,sc,cam);
 const sets=[0,1].flatMap(w=>V.flatMap((v,k)=>[0,1].map(l=>{const g=figure({...v,...(w?SUM[k]:{}),q:l?7:14,wide:v.fem?.92:1}),A=(nm,s)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*s),s);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(nm,a);return a},m=new THREE.InstancedMesh(g,mat,n);m.customDepthMaterial=dep;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.onBeforeRender=note;if(!l)castClose(m,20);G.add(m);return{k,l,m,I:A('aI',4),T:A('aTop',3),B:A('aBot',3),H:A('aHair',4),S:A('aV',4),F:A('aF',4),n:0}})));
 const dress=p=>{p.sk=R()*.6;p.cad=.95+R()*.1;p.arm=.65+R()*.6;p.post=R()*R();p.cold=.04+R()*.92;p.tall=(R()-.5)*.13;p.bw=.95+R()*.1;p.who_=-1};sim.list.forEach(dress);
 /** somebody new, or it has become cold since he was last seen: figure, height, colours */
 const settle=(p,cool)=>{p.who_=p.id;p.cool=cool;const k=cast(p,cool,sim.list,R);p.sex=k.sex;/* old people take their time, and whoever goes with them */{const m=p.mate||p;p.aged=!!k.old;m.sp0??=m.sp;m.sp=m.aged||m.pal?.aged?Math.min(m.sp0,.7+.22*(m.sk||0)/.6):m.sp0}p.ht=(k.sex==='m'?1.01:.945)+p.tall;p.vr=build(k);p.coat=coat(k);p.wear=p.coat?0:wearOf(k)};let wx=null,rode=0,told=0,beat=0;
 const M=new THREE.Matrix4(),fr=new THREE.Frustum(),pm=new THREE.Matrix4(),sp=new THREE.Sphere(new THREE.Vector3(),1.4),cp=new THREE.Vector3(),grip=[.17,0,.2],ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 return{group:G,sim,list:sim.list,near:sim.near,crowd,dress,set weather(s){wx=s},
  // the figures are fetched once he rides, not before
  update:(dt,me)=>{sim.update(dt,me);if(rode<1.5&&Math.abs(me.x)<9e4&&(rode+=dt)>=1.5)crowd.start()},
  cull(cam){beat++;poses();clock.value=sim.t%3600;cam.getWorldPosition(cp);fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const s of sets)s.n=0;let slot=0;const dt=Math.max(0,sim.t-told),lens=Math.tan((cam.fov||58)*Math.PI/360)/.5543,brolly=wx?.45*ss(.12,.35,wx.rain||0):0;told=sim.t;crowd.begin(sim.t);
   for(const p of sim.list){if(!p.live||p.fade<=0)continue;const dx=p.x-cp.x,dz=p.z-cp.z,d=Math.sqrt(dx*dx+dz*dz);if(d>200)continue;let gr=0;if(gy){if(p.gh===undefined||Math.abs(p.x-p.hx)>2||Math.abs(p.z-p.hz)>2||(((p.i??0)+beat)%6===0)){p.hx=p.x;p.hz=p.z;p.gh=gy(p.x,p.z)}gr=p.gh}/* he changes where nobody sees it */if(p.id!==p.wid){p.wid=p.id;p.nk=undefined;const c=chill(wx,gy?gr:0)>p.cold;if(p.id!==p.who_||c!==p.cool||d>14&&(p.i+beat)%8===0/* out of the picture this comes by every frame */&&twin(p,sim.list,16))settle(p,c)}else if(d>75&&(p.i+beat)%30===0&&twin(p,sim.list,16))settle(p,p.cool);if(d>14){sp.center.set(p.x,1+(gy?gr:slope[0]*p.x+slope[1]*p.z),p.z);if(!fr.intersectsSphere(sp)){p.wid=-1;continue}}
    const y=p.gy=(p.gy??.14)+((at(p.x,p.z)===1?0:.14)-(p.gy??.14))*.2,Y=(gy?y+gr:y)+(W.bumps&&d<60?W.bumps(p.x,p.z):0);
    // close by he is a real figure; between 36 and 42 m one picture dissolves into the other, dot for dot
    const plain=p.ext||p.act||p.kind||p.down||p.pose&&p.pose[3]>.002||!crowd.has(p.look_),want=plain?0:1-ss(36,42,d*lens);p.nk=p.nk===undefined?want:p.nk+Math.max(-dt*2.5,Math.min(dt*2.5,want-p.nk));let nk=p.nk;
    if(nk>.01){let g=null;if((p.id??p.i)*37%100/100<brolly){grip[1]=1.86-.66*Math.cos(tilt(p));g=grip}if(!crowd.put(p,Math.min(nk,p.fade),p.x,Y,p.z,d*lens,g,gy))nk=0}else nk=0;if(nk>.99)continue;
    const s=sets[(p.coat?0:8)+p.vr*2+(d<19?0:1)],i=s.n++;M.makeRotationY(p.a);const e=M.elements,bw=p.ht*(p.bw||1);for(let k=0;k<11;k++)e[k]*=k<3?bw:p.ht;M.setPosition(p.x,Y,p.z);s.m.setMatrixAt(i,M);s.I.setXYZW(i,p.ph,p.S||0,nk>0?-nk:p.fade,p.hl||0);s.T.setXYZ(i,p.top[0],p.top[1],p.top[2]);s.B.setXYZ(i,p.bot[0],p.bot[1],p.bot[2]);let ps=0;if(p.pose&&p.pose[3]>.002&&slot<SLOTS){if(!poseData)poses();poseData.set(p.pose,slot*24);ps=++slot}s.H.setXYZW(i,p.hr[0],p.hr[1],p.hr[2],ps+(p.kind||0)*256+((p.angry?1:0)+2*(p.mouth|0))*1024+(p.ext||p.act?0:p.chat?5:p.style||0)*8192+p.wear*65536);{const f=p.fo;if(f)s.F.setXYZW(i,f[0],f[1],f[2],f[3]);else s.F.setXYZW(i,0,0,0,0)}s.S.setXYZW(i,p.sk,p.arm,p.sway||0,p.post)}
   crowd.end();if(slot)poses().needsUpdate=true;
   // Each build reserves the whole pool, but only its packed prefix is drawn.
   for(const s of sets){s.m.count=s.n;s.m.visible=s.n>0;if(s.n)for(const a of[s.m.instanceMatrix,s.I,s.T,s.B,s.H,s.S,s.F]){a.clearUpdateRanges();a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}}}}
/** how far an umbrella is tipped into the rain; weather-fx.js draws it round the same handle */
export const tilt=p=>.06+Math.min(.12,(p.v||0)*.05);
