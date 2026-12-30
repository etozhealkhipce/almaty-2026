// What the ride remembers: the hour, the weather he has chosen, where he stands, which places he has seen, the way to a point on the map.
//   const app=createApp(ctx)   state {clock (minutes), flow, sky, day, seen[], km, set{gfx,guess,volume}}, update(dt), go(place), jump(x,z), way(to|null), route {pts,dist,turn}, save()
//   route.turn: the next turn of the way or null {side:'left'|'right'|'around', dist, x,z: 15 m past it, bx,bz: 15 m before it}
// Bus out: game:place {x,z,a} (main.js moves him there) · app:seen {place} · app:note {text}
import {PLACES,landing} from './places-list.js';import {turnsOf} from './turns.js';
const KEY='almaty2026',SPEED=.6;// minutes of the day in a second
export const SKIES=[['clear','Ясно'],['cloudy','Облачно'],['rain','Дождь'],['after','После дождя'],['heavy','Тяжёлые тучи'],['fog','Туман'],['gloom','Тучи и туман'],['auto','Меняется сама']];
export function createApp(ctx){
 let old={};try{old=JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch{}
 const num=(v,d)=>Number.isFinite(v)?v:d;
 const state={clock:num(old.clock,9*60+30),flow:old.flow!==false,sky:old.skyV===2&&SKIES.some(s=>s[0]===old.sky)?old.sky:'gloom',day:14,seen:Array.isArray(old.seen)?old.seen.filter(i=>PLACES.some(p=>p.id===i)):[],km:num(old.km,0),set:{gfx:'auto',volume:.7,...old.set},wx:{seed:2026}};
 delete state.set.drive;// a choice that older saves still have
 const route={pts:[],dist:0,to:null,turn:null};let turns=[],job=null,look=0,saveT=0,seeT=0,lx=null,lz=null,skyOn='';
 const P=()=>ctx.player,emit=(n,p)=>ctx.bus.emit(n,p);
 function save(){const p=P();if(!p||ctx.q?.has('bench')||!document.body.classList.contains('ready'))return;const b=p.base==='foot'&&p.bike&&Math.hypot(p.bike.x-p.x,p.bike.z-p.z)<300?p.bike:p,r=v=>Math.round(v*10)/10;
  try{localStorage.setItem(KEY,JSON.stringify({at:{x:r(b.x),z:r(b.z),a:Math.round((b.a||0)*100)/100},clock:Math.round(state.clock),flow:state.flow,sky:state.sky,skyV:2/* older saves hold the old first weather, chosen or not */,seen:state.seen,km:Math.round(state.km*100)/100,set:state.set}))}catch{}}
 function sky(k){if(k!==undefined)state.sky=k;if(!ctx.weather||skyOn===state.sky)return;const first=!skyOn;skyOn=state.sky;ctx.weather.set(state.sky==='auto'?null:state.sky,Infinity,{hold:true,snap:first})}
 const place=to=>{way(null);lx=null;emit('game:place',to);saveT=2};
 const go=f=>place(landing(f,ctx.atlas));
 /** any point of the map: to the nearest street */
 function jump(x,z){const c=ctx.atlas.curb(x,z,900);if(!c){emit('app:note',{text:'Рядом с этой точкой нет дороги'});return false}place(c);return true}
 function way(to){if(job){ctx.atlas.cancel(job);job=null}route.pts=[];route.dist=0;route.turn=null;turns=[];route.to=null;if(!to)return;route.to=to;ask()}
 function ask(){const p=P(),t=route.to,c=t.tried?ctx.atlas.curb(t.x,t.z,600):null;if(job)ctx.atlas.cancel(job);if(t.tried&&!c){emit('app:note',{text:'Туда нет дороги'});way(null);return}job=ctx.atlas.route(p.x,p.z,c?c.x:t.x,c?c.z:t.z)}
 function along(){const p=P(),a=route.pts;let bd=1e9,bi=0,bt=0;for(let i=0;i+3<a.length;i+=2){const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((p.x-a[i])*dx+(p.z-a[i+1])*dz)/l)),d=Math.hypot(p.x-a[i]-dx*t,p.z-a[i+1]-dz*t);if(d<bd){bd=d;bi=i;bt=t}}
  let r=0;if(a.length>3){r=Math.hypot(a[bi+2]-a[bi],a[bi+3]-a[bi+1])*(1-bt);for(let i=bi+2;i+3<a.length;i+=2)r+=Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1])}route.dist=r;
  let s=Math.hypot(a[bi+2]-a[bi],a[bi+3]-a[bi+1])*bt||0;for(let i=0;i<bi;i+=2)s+=Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1]);const n=turns.find(q=>q.s>s)||null;if(n)n.dist=n.s-s;route.turn=n;return bd}
 function update(dt){
  sky();if(state.flow)state.clock=(state.clock+dt*SPEED)%1440;const p=P();
  // a jump over the map is no riding
  if(lx!==null){const d=Math.hypot(p.x-lx,p.z-lz);if(d<30&&p.base==='ride')state.km+=d/1000}lx=p.x;lz=p.z;
  if((seeT-=dt)<=0){seeT=.7;for(const f of PLACES)if(!state.seen.includes(f.id)&&(Math.hypot(p.x-f.look[0],p.z-f.look[1])<90||Math.hypot(p.x-f.at[0],p.z-f.at[1])<60&&Math.hypot(f.at[0]-f.look[0],f.at[1]-f.look[1])<250)){state.seen.push(f.id);emit('app:seen',{place:f});saveT=0;break}}
  if(job?.done){const j=job;job=null;if(j.ok){route.pts=j.pts;turns=turnsOf(j.pts);along()}else if(route.to&&j.why==='target'&&!route.to.tried){route.to.tried=true;ask()}else{emit('app:note',{text:j.why==='start'?'Выезжай на улицу, отсюда маршрут не строится':'Туда нет дороги'});way(null)}}
  if(route.pts.length&&(look-=dt)<=0){look=.4;const off=along();if(route.dist<22){emit('app:note',{text:'Приехали'});way(null)}else if(off>30&&!job)ask()}
  ctx.atlas.work(2500);
  if((saveT-=dt)<=0){saveT=6;save()}}
 return{state,route,update,go,jump,way,sky,save,PLACES}}
