// ?bench: the game rides one and the same way by itself and shows what a frame costs. ?bench=low, ?bench=auto, ?bench=high choose the picture setting.
// Loaded only with that address. Nothing is sent anywhere and nothing is saved: the result is a table with a copy button, the same numbers are in __g.bench.result.
// Judge by the milliseconds of work (processor, graphics card), not by the time between two pictures: a browser never draws more often than the screen refreshes.
import './bench.css';
import {t,lang,LANGS} from './i18n.js';
import {h,btn} from './ui/dom.js';
import {copy} from './bench-text.js';

/** points of the way x,z …; hour and weather of the place. Found with atlas.route() and kept, so that everybody rides the same */
export const LEGS=[
 {id:'cathedral',name:'Собор',hour:15,sky:'clear',way:[-100,.5,-90.9,-.6,-83.8,1.8,-80,3.1,-63,-2.6,-52.8,-5.9,-42.5,-9,-29.4,-19.6]},
 {id:'avenue',name:'Проспект',hour:15,sky:'clear',way:[-1511.5,1917.5,-1431.7,1909.7,-1389.5,1905.5]},
 {id:'yard',name:'Двор',hour:15,sky:'clear',way:[-1479.6,896.9,-1459.3,894.6,-1458,906,-1359.5,895.1]},
 {id:'park',name:'Парк',hour:15,sky:'clear',way:[77.5,-62.7,123,-67.5,145.6,-69.9,190.4,-74.6]},
 {id:'crossroads',name:'Перекрёсток',hour:15,sky:'clear',way:[-1300,1897.4,-1262.5,1894.1,-1242.9,1892.3,-1203,1888.4]},
 {id:'sunset',name:'Закат',hour:19.3,sky:'clear',way:[-4839.7,3285.3,-4858.9,3302.2,-4931,3366.2,-4959.5,3390.5]},
 {id:'night',name:'Дождь ночью',hour:22.5,sky:'rain',way:[-1009.5,470.2,-967.6,466,-946,465.2,-927,462.8,-887.4,458.7]}];
const SETTLE=3,SECONDS=10,PACE=7,GFX=[['low','Быстрее'],['auto','Сама'],['high','Красивее']],GOAL=10;
const heading=(w,i=0)=>Math.atan2(-(w[i+2]-w[i]),-(w[i+3]-w[i+1])),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const START={x:LEGS[0].way[0],z:LEGS[0].way[1],a:heading(LEGS[0].way)};

// ---- numbers
const mean=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
/** the value that 1 frame of 100 is worse than */
const worst=a=>a.length?a.slice().sort((p,q)=>p-q)[Math.ceil(a.length*.99)-1]:null;
const median=a=>a.slice().sort((p,q)=>p-q)[a.length>>1];
/** pictures that came at least one refresh late */
export const jerks=a=>{if(!a.length)return 0;const m=median(a);return a.filter(v=>v>22&&v>m*1.6).length};
/** refreshes a second from the times between two calls of the browser: the quick ones count, the slow ones waited for the game */
export const hertz=a=>{if(a.length<30)return null;const s=a.slice().sort((p,q)=>p-q),v=1000/s[Math.floor(s.length*.1)];return[50,60,75,90,100,120,144,165,180,200,240,280,300,360,500].find(k=>Math.abs(k-v)<k*.035)??Math.round(v)};
const fresh=()=>({frame:[],cpu:[],gpu:[],game:[],city:[],draw:[],calls:[],tris:[],programs:0,saves:0,by:null});
export function sum(d){return{frame:mean(d.frame),frame1:worst(d.frame),cpu:mean(d.cpu),cpu1:worst(d.cpu),gpu:mean(d.gpu),gpu1:worst(d.gpu),jerks:jerks(d.frame),calls:mean(d.calls),tris:mean(d.tris),game:mean(d.game),city:mean(d.city),draw:mean(d.draw),frames:d.frame.length,programs:d.programs,saves:d.saves,by:d.by}}
const together=L=>{const o=fresh();for(const d of L)for(const k in o)if(Array.isArray(o[k]))o[k]=o[k].concat(d[k]);else if(typeof o[k]==='number')o[k]+=d[k];const s=sum(o);s.jerks=L.reduce((n,d)=>n+jerks(d.frame),0);return s};

/** o: {ctx, r = the renderer, busy() = a jump to another place is on its way, census(), pause(on)} */
export function createBench(o){
 const{ctx,r}=o,{app,player,input,q,city}=ctx,gl=r.getContext(),X=gl.getExtension('EXT_disjoint_timer_query_webgl2'),want=q.get('bench');
 app.state.flow=false;app.state.set.drive='real';if(GFX.some(g=>g[0]===want))app.state.set.gfx=want;
 let leg=-1,state='next',time=0,data=[],D=null,at=0,slow=0,tail=0,c0=0,c1=0,c2=0,hidden=false,shown=0,shape=0;const beats=[],open=[];
 const root=h('div','bench',document.body),pill=h('p','bench-now',root);
 const label=()=>{pill.textContent=state==='done'?'':`${t('Замер скорости')} · ${Math.min(leg+1,LEGS.length)}/${LEGS.length} · ${t(LEGS[clamp(leg,0,LEGS.length-1)].name)}`};
 // he only looks on: the keys do nothing, Esc opens the menu and the measuring waits
 addEventListener('keydown',e=>{if(state==='done'||e.code!=='Escape')e.stopImmediatePropagation()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hidden=true});

 // ---- the rider: looks a second ahead along the way
 const W=()=>LEGS[leg].way;
 /** where he is on the way: sets `at`, returns the point s metres further on and how far beside the way he is */
 const P={x:0,z:0,off:0,end:false};
 function ahead(s){const w=W();let bd=1e9,bi=at,bu=0;for(let i=at;i<Math.min(w.length-3,at+4);i+=2){const dx=w[i+2]-w[i],dz=w[i+3]-w[i+1],u=clamp(((player.x-w[i])*dx+(player.z-w[i+1])*dz)/(dx*dx+dz*dz),0,1),d=Math.hypot(w[i]+dx*u-player.x,w[i+1]+dz*u-player.z);if(d<bd-.01){bd=d;bi=i;bu=u}}
  at=bi;P.off=bd;let i=bi,l=Math.hypot(w[i+2]-w[i],w[i+3]-w[i+1]),d=bu*l+s;while(d>l&&i+5<w.length){d-=l;i+=2;l=Math.hypot(w[i+2]-w[i],w[i+3]-w[i+1])}P.end=d>=l;const u=Math.min(1,d/l);P.x=w[i]+(w[i+2]-w[i])*u;P.z=w[i+1]+(w[i+3]-w[i+1])*u;P.i=i;return P}
 const put=(x,z,a)=>{player.place(x,z,a);player.v=PACE*.85;slow=0};
 /** after controls(): his hands instead of the keyboard */
 function ride(dt){input.throttle=input.brake=input.steer=0;input.boost=input.run=input.space=input.wheelie=input.hop=input.skip=false;if(state!=='ride'){input.brake=1;return}
  time+=dt;const p=player,g=ahead(p.base==='ride'?Math.max(3,p.v*.95):6);
  // thrown by a car, stuck behind somebody: back on the way a little further on
  slow=p.v<.8?slow+dt:0;if(p.base!=='ride'||g.off>6||slow>1.2){D.saves++;const n=ahead(6);put(n.x,n.z,heading(W(),n.i));return}
  const d=Math.max(1,Math.hypot(g.x-p.x,g.z-p.z)),e=wrap(Math.atan2(-(g.x-p.x),-(g.z-p.z))-p.a);
  input.steer=clamp(p.v<2?e*1.6:Math.atan(p.v*p.v*2*Math.sin(e)/d/9.81)/Math.min(.66,Math.atan(p.v*p.v/1.7/9.81)),-1,1);input.throttle=p.v<PACE?1:0;input.brake=p.v>PACE+1?.5:0}

 // ---- one place after the other
 function go(){const l=LEGS[leg],w=l.way;at=0;time=0;hidden=false;app.state.clock=l.hour*60;app.state.sky=l.sky;app.sky();ctx.weather.set(l.sky,Infinity,{snap:true,hold:true});ctx.bus.emit('game:place',{x:w[0],z:w[1],a:heading(w)});state='settle';label()}
 function turn(real){
  if(state==='next'){leg++;D=null;if(leg<LEGS.length)go();else{state='drain';tail=0}}
  else if(state==='settle'){if(o.busy())return;time+=real/1000;/* the streets round him have come, or it takes too long */if(time>SETTLE&&(!city.stat.queue||time>12)){const w=W();put(w[0],w[1],heading(w));time=0;D=data[leg]=fresh();D.programs=-(r.info.programs?.length||0);state='ride'}}
  else if(state==='ride'){if(hidden){D=null;go();return}/* he looked at another tab: once more */if(time>=SECONDS||P.end){D.programs+=r.info.programs?.length||0;D.by=o.census();state='next'}}
  else if(state==='drain'&&(!open.length||++tail>90)){state='done';o.pause(true);show()}}
 function poll(){while(open.length){const e=open[0];if(!gl.getQueryParameter(e.q,gl.QUERY_RESULT_AVAILABLE))return;const bad=gl.getParameter(X.GPU_DISJOINT_EXT);if(bad){for(const z of open.splice(0))gl.deleteQuery(z.q);return}e.D.gpu.push(gl.getQueryParameter(e.q,gl.QUERY_RESULT)/1e6);gl.deleteQuery(e.q);open.shift()}}

 // ---- the table
 const res=()=>{const c=r.domElement;return{width:c.width,height:c.height,ratio:+r.getPixelRatio().toFixed(2)}};
 const card=()=>{const e=gl.getExtension('WEBGL_debug_renderer_info');return e?String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)):''};
 function show(){root.replaceChildren();root.classList.add('open');const legs=data.map((d,i)=>({id:LEGS[i].id,...sum(d)})),all=together(data);
  const R=api.result={gfx:app.state.set.gfx,screen:hertz(beats),...res(),card:card(),timer:!!X,all,legs};console.info('bench',JSON.stringify(R));
  const box=h('section','bench-box',root),top=h('header','',box);h('h2','',top,t('Замер скорости'));
  const L=h('div','seg',top);for(const[k,n]of LANGS){const b=btn(lang()===k?'on':'',L,n,()=>window.setLang(k));b.lang=k;b.setAttribute('aria-pressed',lang()===k)}
  const T=copy(R),work=all.cpu+(all.gpu||0);h('p','bench-sum',box,T.verdict).classList.toggle('bad',work>GOAL||all.gpu===null);
  const wrap_=h('div','bench-tab',box),tb=h('table','',wrap_),hd=h('tr','',h('thead','',tb)),bd=h('tbody','',tb);for(const c of T.head)h('th','',hd,c).scope='col';
  T.rows.forEach((row,i)=>{const e=h('tr',i===T.rows.length-1?'all':'',bd),s=i<legs.length?legs[i]:all;row.forEach((v,k)=>{const c=h(k?'td':'th','',e,v);if(!k)c.scope='row';if(k===3&&s.cpu>GOAL||k===5&&s.gpu>GOAL||k===7&&s.jerks)c.className='bad'})});
  for(const s of T.notes)h('p','bench-note',box,s);
  const a=h('div','bench-acts',box),done=btn('main',a,t('Скопировать'),async()=>{let ok=true;try{await navigator.clipboard.writeText(T.text)}catch{const f=h('textarea','',box);f.value=T.text;f.select();ok=document.execCommand('copy');f.remove()}done.textContent=t(ok?'Скопировано':'Не получилось скопировать')});
  btn('',a,t('Играть'),()=>{const u=new URL(location.href);u.searchParams.delete('bench');location.href=u.href});
  h('span','',a,t('Ещё раз, графика')+':');const s=h('div','seg',a);for(const[k,n]of GFX)btn(k===R.gfx?'on':'',s,t(n),()=>{const u=new URL(location.href);u.searchParams.set('bench',k);location.href=u.href});
  done.focus()}
 addEventListener('lang',()=>state==='done'?show():label());

 const api={result:null,/** the way itself, for the checks */get leg(){return leg},get state(){return state},ride,
  /** every call of the browser, also those the game lets pass */beat(ms){if(D&&!document.hidden&&ms<200)beats.push(ms)},
  /** marks inside frame(): the beginning, before the city, before the picture */begin(){c0=performance.now()},city(){c1=performance.now()},
  /** the picture itself, timed */
  draw(real,paint){c2=performance.now();const on=state==='ride'&&!ctx.ui.paused&&D&&shape>2;shape=state==='ride'&&!ctx.ui.paused?shape+1:0;
   let qy=null;if(on&&X&&open.length<40){qy=gl.createQuery();gl.beginQuery(X.TIME_ELAPSED_EXT,qy)}
   try{paint()}finally{if(qy){gl.endQuery(X.TIME_ELAPSED_EXT);open.push({q:qy,D})}}
   const e=performance.now();if(on){D.frame.push(real);D.cpu.push(e-c0);D.game.push(c1-c0);D.city.push(c2-c1);D.draw.push(e-c2);D.calls.push(r.info.render.calls);D.tris.push(r.info.render.triangles)}
   if(X)poll();if(!ctx.ui.paused)turn(real)}};
 return api}
