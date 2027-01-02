/* createUI(ctx) -> {update(dt), blocking, paused}. The round map, speed and street, the big map with the jumps, the menu. Nothing else lies on the picture.
 * Bus in: app:seen, app:note. Bus out: ui:settings{gfx} or {film}. */
import './ui.css';
import {h,btn,txt,show,cls,clamp,dist,dec,clock,icon,ICON} from './dom.js';
import {createMap} from './map.js';
import {GROUPS,PLACES,nameOf,noteOf} from '../places-list.js';
import {t,say3,lang,LANGS,streetName} from '../i18n.js';
import {SKIES} from '../app.js';
import {CREDITS} from '../credits.js';
import {buildGarage} from './garage.js';
import {createTouch} from './touch.js';
/** the key, a press or a hold, what it does (a condition stands before the colon) */
const KEYS=[['W A S D','держать','ехать и рулить'],['Shift + W','держать','ехать стоя, быстрее'],['Пробел','нажать','прыгнуть'],['Пробел','держать','тормозить'],['Q + W','держать','вилли: крутить педали на заднем колесе'],['Q','держать','мэнуал: катиться на заднем колесе'],['Q + Пробел','нажать','баннихоп: прыжок выше, на ходу'],['A / D','держать','вместе с прыжком: разворот на 180°'],['A / D','держать','с баннихопом из поворота: на 360°'],['A / D','нажать','если катишься задом: развернуться'],['M','нажать','открыть карту, перенестись'],['F','нажать','слезть с велосипеда или сесть'],['R','нажать','упал или застрял: снова на велосипед'],['C','нажать','камера дальше или ближе'],['H','нажать','звонок'],['G','держать','смотреть назад'],['Esc','нажать','пауза и меню']];
/** what the picture is filmed with (grade.js, film) */
const FILMS=[['','Без фильтра'],['phone','Камера телефона']];
const GFX=[['low','Быстрее'],['auto','Сама'],['high','Красивее']];
const PHONE=document.documentElement.classList.contains('is-phone');// fingers: no keys to explain, and one picture that a phone can carry
/** the language changes: the whole interface is built again, the menu stays open */
export function createUI(ctx){const map=createMap(ctx);let ui=make(ctx,map);const {bus}=ctx,touch=PHONE?createTouch(ctx):null;
 bus.on('app:note',e=>ui.say(t(e.text)));bus.on('toast',e=>ui.say(t(e.text)));bus.on('app:seen',e=>ui.say(nameOf(e.place),noteOf(e.place)));bus.on('key',e=>ui.key(e));let back=0;bus.on('drive:fakie',()=>{if(!PHONE&&back++<3)ui.say(t('Катишься задом. A или D: развернуться'))});
 addEventListener('lang',()=>{const o=ui.shown;ui.close();ui.root.remove();ui=make(ctx,map);if(o)ui.open(o)});
 return{update:dt=>{ui.update(dt);touch?.show(!ui.shown)},get covers(){return ui.shown==='map'},open:v=>ui.open(v),get blocking(){return !!ui.shown},get paused(){return !!ui.shown}}}
function make(ctx,map){
 const {app,bus}=ctx,S=app.state,root=h('div','ui',document.body),started=()=>document.body.classList.contains('go');
 let open='',T=0,miniT=0,streetT=0,altT=0,noteT=0,seenN=-1;
 // ---------------- on the picture
 const hud=h('div','hud',root),round=btn('mini',hud,'',()=>setOpen('map'));round.setAttribute('aria-label',t('Открыть карту'));const mc=h('canvas','',round);mc.width=mc.height=360;const mg=mc.getContext('2d');
 const info=h('div','info',hud),turn=h('div','turn',info),arrow=h('i','ic',turn),turnT=h('span','',turn),spd=h('div','spd',info),sv=h('b','',spd,'0');h('span','',spd,t('км/ч'));const altL=h('div','alt',info),street=h('div','street',info),way=h('div','way',info);show(turn,false);show(way,false);show(altL,false);
 let bent='',said=null,named='';
 /** the next turn of the way: the arrow, how far, into which street. A name he is already on says nothing: the street bends or the new one has none */
 function sayTurn(n){show(turn,!!n);if(!n)return;if(bent!==n.side){bent=n.side;arrow.innerHTML=ICON(bent)}cls(turn,'near',n.dist<25);
  if(said!==n){said=n;const to=map.street(n.x,n.z);named=to&&to!==map.street(n.bx,n.bz)?', '+streetName(to):''}
  const d=dist(n.dist),to=bent==='left'?say3('налево','солға','turn left'):bent==='right'?say3('направо','оңға','turn right'):say3('разворот','кері бұрылыс','turn around');
  txt(turnT,(n.dist<10?say3(`Сейчас ${to}`,`Қазір ${to}`,`Now ${to}`):say3(`Через ${d} ${to}`,`${d}-ден кейін ${to}`,`In ${d} ${to}`))+named)}
 // ---------------- the height above the sea and the grade of the road, one quiet line under the speed
 // the relief grid counts metres over the EGM96 geoid with its zero at 804.075 m (tools/city/lib.py): that high lies the world's y 0
 const SEA=804.0751569407972;let since=-1,altS='';const ride=[];
 /** «877 м · подъём 4 %». The grade goes along the way he has ridden, the last ~12 m of it, kerbs and ramps included; before he has
  *  ridden 8 m it takes the road 6 m before and after his heading. Steeper than 2 % it says so after a second of it; on the level only the height.
  *  The second is wall time, not the sum of the steps: the page may wake the interface only now and then */
 function altLine(dt){const p=ctx.player,y=ctx.gy(p.x,p.z)+(p.base==='ragdoll'?0:p.y)+SEA,l=ride.length?ride[ride.length-1]:null,d=l?Math.hypot(p.x-l[0],p.z-l[1]):1e9;
  if(d>40)ride.length=0;/* a jump over the map: the way between does not count */
  if(!ride.length)ride.push([p.x,p.z,y,0]);else if(d>=1.2){const s=l[3]+d;ride.push([p.x,p.z,y,s]);while(ride.length>2&&ride[0][3]<s-12)ride.shift()/* keep the point ~12 m back */}
  const a=ride[0],end=ride[ride.length-1],span=end[3]+Math.hypot(p.x-end[0],p.z-end[1])-a[3];
  const grade=span>=8?(y-a[2])/span:p.base==='ragdoll'?null:(ctx.gy(p.x-Math.sin(p.a)*6,p.z-Math.cos(p.a)*6)-ctx.gy(p.x+Math.sin(p.a)*6,p.z+Math.cos(p.a)*6))/12;
  const steep=grade!==null&&Math.abs(grade)>.02,now=performance.now()/1000;
  if(steep){if(since<0)since=now}else since=-1;
  if((altT-=dt)>0)return;altT=.25;/* the text wakes at most four times a second */
  const m=Math.round(y),pc=steep&&now-since>1?Math.round(Math.abs(grade)*100):0,unit=say3('м','м','m'),
   s=pc?m+' '+unit+' · '+(grade>0?say3('подъём','көтеріліс','uphill'):say3('спуск','еңіс','downhill'))+' '+pc+' %':m+' '+unit;
  if(s!==altS){altS=s;txt(altL,s);show(altL,true)}}
 const time=h('div','time',hud),hint=h('div','hint',hud);for(const[k,w]of[['W A S D','ехать'],['Shift','быстрее'],['Пробел','прыжок'],['Q','на заднем колесе'],['M','карта'],['Esc','меню']]){const s=h('span','',hint);h('kbd','',s,t(k));s.append(' '+t(w))}
 const note=h('div','note',root);note.setAttribute('role','status');show(note,false);
 const say=(a,b='')=>{note.textContent='';h('b','',note,a);if(b)h('span','',note,b);show(note,true);noteT=b?6:3.2};
 // ---------------- the big map
 const sheet=h('section','sheet',root);sheet.setAttribute('aria-label',t('Карта'));show(sheet,false);
 const side=h('div','side',sheet),head=h('header','',side);h('h2','',head,t('Карта'));const close=btn('x',head,'',()=>setOpen(''));icon('close',close);close.setAttribute('aria-label',t('Закрыть карту'));
 const count=h('p','count',side),list=h('div','list',side),rows=new Map();
 GROUPS.forEach((g,i)=>{h('h3','',list,t(g));for(const p of PLACES)if(p.g===i){const b=btn('row',list,'',()=>choose(p,true));h('span','',b,nameOf(p));icon('check',b);rows.set(p.id,b)}});
 const field=h('div','field',sheet),big=h('canvas','',field),g=big.getContext('2d'),card=h('div','card',field),zoom=h('div','zoom',field);show(card,false);
 for(const[c,k,l]of[['+',.6,'Ближе'],['−',1.7,'Дальше']])btn('',zoom,c,()=>scale(k)).setAttribute('aria-label',t(l));const me=btn('',zoom,'',()=>{const p=ctx.player;fly(p.x,p.z,Math.min(view.span,900))});icon('pin',me);me.setAttribute('aria-label',t('Где я'));
 const view={x:0,z:0,span:1500},goal={x:0,z:0,span:1500};let pick=null,hover=null,drag=null,W=1,H=1,D=1;
 const markers=()=>PLACES.map(p=>({x:p.look[0],z:p.look[1],type:'place',text:nameOf(p),id:p.id,active:!!(pick?.id===p.id||hover===p.id)}));
 const lim=o=>{const b=map.limits();o.span=clamp(o.span,120,b.span);o.x=clamp(o.x,b.x0,b.x1);o.z=clamp(o.z,b.z0,b.z1)};
 const fly=(x,z,span=goal.span)=>{goal.x=x;goal.z=z;goal.span=span;lim(goal)};
 const world=(px,py)=>{const s=W/(view.span*2);return[(px*D-W/2)/s+view.x,(py*D-H/2)/s+view.z]};
 function scale(k,px,py){const s0=goal.span;goal.span*=k;lim(goal);if(px!==undefined){const[x,z]=world(px,py),q=goal.span/s0;goal.x=x+(goal.x-x)*q;goal.z=z+(goal.z-z)*q;lim(goal)}}
 function choose(p,move){pick=p;card.textContent='';show(card,!!p);for(const[id,b]of rows)cls(b,'on',p?.id===id);if(!p)return;
  const x=p.look?p.look[0]:p.x,z=p.look?p.look[1]:p.z,d=Math.hypot(x-ctx.player.x,z-ctx.player.z);
  h('h3','',card,p.look?nameOf(p):streetName(map.street(x,z,60))||t('Точка на карте'));h('p','',card,(p.look?noteOf(p)+' ':'')+say3(`По прямой ${dist(d)}.`,`Тіке қашықтық: ${dist(d)}.`,`${dist(d)} as the crow flies.`));
  const row=h('div','acts',card);btn('main',row,t('Перенестись'),()=>{setOpen('');p.look?app.go(p):app.jump(x,z)});btn('',row,t('Проложить маршрут'),()=>{setOpen('');app.way(p.look?{x:p.at[0],z:p.at[1]}:{x,z})});
  if(move)fly(x,z,Math.min(goal.span,1100))}
 const near=(px,py)=>{let b=null,bd=24*24;const s=W/(view.span*2)/D;for(const p of PLACES){const dx=(p.look[0]-view.x)*s+W/D/2-px,dy=(p.look[1]-view.z)*s+H/D/2-py,d=dx*dx+dy*dy;if(d<bd){bd=d;b=p}}return b};
 big.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.offsetX,y:e.offsetY,x0:e.offsetX,y0:e.offsetY,on:false};big.setPointerCapture(e.pointerId)});
 big.addEventListener('pointermove',e=>{if(!drag){hover=near(e.offsetX,e.offsetY)?.id||null;big.style.cursor=hover?'pointer':'';return}
  if(!drag.on&&Math.hypot(e.offsetX-drag.x0,e.offsetY-drag.y0)<5)return;drag.on=true;const k=view.span*2/(W/D);goal.x-=(e.offsetX-drag.x)*k;goal.z-=(e.offsetY-drag.y)*k;lim(goal);view.x=goal.x;view.z=goal.z;drag.x=e.offsetX;drag.y=e.offsetY});
 big.addEventListener('pointerup',e=>{const d=drag;drag=null;if(!d||d.on)return;const p=near(e.offsetX,e.offsetY);if(p){choose(p);return}const[x,z]=world(e.offsetX,e.offsetY);choose({x,z})});big.addEventListener('pointercancel',()=>drag=null);
 big.addEventListener('wheel',e=>{e.preventDefault();scale(Math.exp(clamp(e.deltaY,-240,240)*.0022),e.offsetX,e.offsetY)},{passive:false});
 function drawMap(dt){const w=field.clientWidth,q=field.clientHeight;D=Math.min(2,devicePixelRatio||1);const cw=Math.round(w*D),ch=Math.round(q*D);if(big.width!==cw||big.height!==ch){big.width=cw;big.height=ch}W=cw;H=ch;if(!W||!H)return;
  const k=1-Math.exp(-dt*11);for(const n of['x','z','span'])view[n]+=(goal[n]-view[n])*k;const m=markers();if(pick&&!pick.look)m.push({x:pick.x,z:pick.z,type:'flag',text:'',active:true});if(app.route.to&&!(pick&&!pick.look))m.push({x:app.route.to.x,z:app.route.to.z,type:'flag',text:'',active:true});
  map.full(g,W,H,view,ctx.player,m,app.route.pts)}
 // ---------------- the menu
 const menu=h('section','menu',root);menu.setAttribute('aria-label',t('Меню'));show(menu,false);
 // the game takes Tab, arrows and Space for itself: inside the menu they belong to its fields
 menu.onkeydown=e=>{if(e.code!=='Escape'&&e.code!=='KeyM')e.stopPropagation()};
 function seg(parent,label,items,get,set,kind='set'){const f=h('div',kind,parent);h('span','lab',f,t(label));const r=h('div','seg',f);const paint=()=>[...r.children].forEach((b,i)=>{cls(b,'on',items[i][0]===get());b.setAttribute('aria-pressed',items[i][0]===get())});for(const[k,w]of items)btn('',r,t(w),()=>{set(k);paint()});paint()}
 function list_(parent,label,items,get,set){const f=h('label','set line',parent);h('span','lab',f,t(label));const s=h('select','',f);for(const[k,w]of items)h('option','',s,t(w)).value=k;s.value=get();s.onchange=()=>set(s.value)}
 function range(parent,label,min,max,step,get,set,fmt){const f=h('label','set',parent),l=h('span','lab',f,t(label)),v=h('output','',l,fmt(get())),i=h('input','',f);i.type='range';i.min=min;i.max=max;i.step=step;i.value=get();i.oninput=()=>{set(+i.value);v.textContent=fmt(+i.value)}}
 function build(){menu.textContent='';const b=h('div','panel',menu);b.tabIndex=-1;b.focus({preventScroll:true});const a=h('div','col',b),c=h('div','col',b);h('h2','',a,t('Пауза'));
  const acts=h('div','acts big',a);btn('main',acts,t('Ехать дальше'),()=>setOpen(''));btn('',acts,t('Открыть карту'),()=>setOpen('map'));if(ctx.garage)btn('',acts,t('Велосипед и форма'),()=>setOpen('garage'));
  range(a,'Время',0,1435,5,()=>Math.round(S.clock/5)*5%1440,v=>{S.clock=v},clock);
  seg(a,'Время идёт само',[[true,'Да'],[false,'Нет']],()=>S.flow,v=>{S.flow=v},'set line');list_(a,'Погода',SKIES,()=>S.sky,v=>app.sky(v));
  seg(a,'Язык',LANGS,lang,v=>window.setLang(v));if(!PHONE)seg(a,'Графика',GFX,()=>S.set.gfx,v=>{S.set.gfx=v;S.set.guess=false;bus.emit('ui:settings',{gfx:v})});if(!PHONE)seg(a,'Фильтр',FILMS,()=>S.set.film||'',v=>{S.set.film=v;bus.emit('ui:settings',{film:v})});range(a,'Громкость',0,1,.05,()=>S.set.volume,v=>{S.set.volume=v;ctx.audio?.setVolume?.(v)},v=>Math.round(v*100)+' %');
  if(!PHONE)h('h3','',c,t('Управление'));const dl=PHONE?null:h('dl','keys',c);if(dl)for(const[k,m,w]of KEYS){h('dt','',dl,t(k));h('dd','how',dl,t(m));h('dd','',dl,t(w))}
  h('p','sum',c,say3(`Проехал ${dec(S.km)} км, нашёл мест: ${S.seen.length} из ${PLACES.length}`,`Жүрген жол: ${dec(S.km)} км, табылған орындар: ${S.seen.length}/${PLACES.length}`,`Ridden ${dec(S.km)} km, places found: ${S.seen.length} of ${PLACES.length}`));
  const d=h('details','',c);h('summary','',d,t('Авторы и источники'));const box=h('div','cred',d);h('p','',box,say3('Карта: участники OpenStreetMap (ODbL). Рельеф: Terrain Tiles. Текстуры и небо: ambientCG, Poly Haven (CC0). Шрифт Golos Text (OFL).','Карта: OpenStreetMap қатысушылары (ODbL). Рельеф: Terrain Tiles. Текстуралар мен аспан: ambientCG, Poly Haven (CC0). Golos Text қарпі (OFL).','Map: OpenStreetMap contributors (ODbL). Relief: Terrain Tiles. Textures and sky: ambientCG, Poly Haven (CC0). Typeface Golos Text (OFL).'));for(const q of CREDITS){const [what,changes]=say3([q.what,q.changes],q.kk,q.en),p=h('p','',box,`${what}: `);const l=h('a','',p,q.title);l.href=q.url;l.target='_blank';l.rel='noopener';p.append(`, ${q.by}, ${q.licence}. ${changes}`)}}
 const garage=h('section','garage',root);garage.setAttribute('aria-label',t('Велосипед и форма'));show(garage,false);let leave=null;
 function setOpen(v){if(open===v||v&&!started())return;open=v;show(sheet,v==='map');show(menu,v==='menu');show(garage,v==='garage');leave?.();leave=v==='garage'?buildGarage(garage,ctx,setOpen):null;cls(root,'busy',!!v);ctx.audio?.pause?.(!!v);if(v&&document.pointerLockElement)document.exitPointerLock();
  if(v==='map'){const p=ctx.player;pick=hover=null;choose(null);Object.assign(goal,{x:p.x,z:p.z,span:1500});lim(goal);Object.assign(view,goal);paintSeen()}else if(v==='menu')build();else app.save()}
 function paintSeen(){if(seenN===S.seen.length)return;seenN=S.seen.length;count.textContent=say3(`Нажми на место или на любую точку карты. Найдено ${seenN} из ${PLACES.length}.`,`Орынды немесе картадағы кез келген нүктені бас. Табылғаны: ${seenN}/${PLACES.length}.`,`Click a place or any point of the map. Found ${seenN} of ${PLACES.length}.`);for(const[id,b]of rows)cls(b,'seen',S.seen.includes(id))}
 const key=e=>{if(!e.down||!started())return;if(e.code==='Escape')setOpen(open==='garage'?'menu':open?'':'menu');else if(e.code==='KeyM'||e.code==='Tab'&&(!open||open==='map'))setOpen(open==='map'?'':'map')};
 let first=true;function update(dt){T+=dt;const p=ctx.player;if(!started()){map.warm(p);return}
  if(first){first=false;ctx.audio?.setVolume?.(S.set.volume);if(S.set.gfx!=='auto')bus.emit('ui:settings',{gfx:S.set.gfx});if(S.set.film)bus.emit('ui:settings',{film:S.set.film})}
  if(noteT>0&&!open&&(noteT-=dt)<=0)show(note,false);if(open==='map'){drawMap(dt);return}if(open)return;
  cls(hint,'off',S.km>.6||T>90);txt(sv,String(Math.round((p.base==='ragdoll'?0:Math.abs(p.v))*3.6)));altLine(dt);
  if((streetT-=dt)<=0){streetT=.5;txt(street,streetName(map.street(p.x,p.z)||ctx.atlas.district?.(p.x,p.z)||''));txt(time,clock(S.clock));const r=app.route;sayTurn(r.pts.length?r.turn:null);show(way,!!r.pts.length);if(r.pts.length)txt(way,t('По маршруту')+' '+dist(r.dist))}
  if((miniT-=dt)<=0){miniT=1/20;const m=PLACES.filter(q=>Math.abs(q.look[0]-p.x)<700&&Math.abs(q.look[1]-p.z)<700).map(q=>({x:q.look[0],z:q.look[1],type:'place'}));if(app.route.to)m.push({x:app.route.to.x,z:app.route.to.z,type:'flag',active:true});map.mini(mg,360,p,m,app.route.pts,150+Math.abs(p.v)*7)}}
 return{root,update,say,key,open:setOpen,close(){leave?.();leave=null},get shown(){return open}}}
