// 'Велосипед и форма': a narrow panel, beside it he himself on the bicycle in the street where he stopped (the camera of src/garage/choice.js). Drag, wheel or arrow keys turn and come nearer.
import {h,btn,icon} from './dom.js';
import {t} from '../i18n.js';
import {BIKES,PAINTS,KITS,HELMETS} from '../garage/catalog.js';
/** fills the section; gives back what has to be done when it is left */
export function buildGarage(root,ctx,go){
 const G=ctx.garage,eye=G.eye;root.textContent='';const panel=h('div','gpanel',root),head=h('header','',panel),back=btn('x',head,'',()=>go('menu'));icon('back',back);back.setAttribute('aria-label',t('Назад в меню'));h('h2','',head,t('Велосипед и форма'));
 const body=h('div','gbody',panel),stage=h('div','stage',root);stage.tabIndex=0;stage.setAttribute('role','img');stage.setAttribute('aria-label',t('Вид на велосипед. Стрелки поворачивают, плюс и минус приближают'));
 const paints=[];const row=(label,list,get,pick)=>{const f=h('div','set',body);f.setAttribute('role','group');f.setAttribute('aria-label',t(label));h('span','lab',f,t(label));const s=h('div','seg pick',f),bs=Object.entries(list).map(([k,v])=>[k,btn('',s,t(v.name),()=>pick(k))]);paints.push(()=>{for(const[k,b]of bs){const on=k===get();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})};
 const colours=(label,list,get,pick)=>{const f=h('div','set',body);f.setAttribute('role','group');f.setAttribute('aria-label',t(label));const l=h('span','lab',f,t(label)),name=h('output','',l),s=h('div','dots',f);let had=null,bs=[];paints.push(()=>{const L=list();f.hidden=!L;if(!L)return;if(had!==L){had=L;s.textContent='';bs=L.map((c,i)=>{const[a,b,d]=Array.isArray(c.c)?c.c:[c.a,c.b,c.c],k=btn('dot',s,'',()=>pick(i));k.style.background=`linear-gradient(115deg,${a||'#24262a'} 0 46%,${d} 46% 57%,${b||'#24262a'} 57%)`;k.setAttribute('aria-label',t(c.name));k.title=t(c.name);return k})}bs.forEach((b,i)=>{const on=i===get();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});name.textContent=t(L[get()].name)})};
 row('Велосипед',BIKES,()=>G.look.bike,v=>pick({bike:v}));colours('Цвет рамы',()=>PAINTS[G.look.bike],()=>G.look.paint,v=>pick({paint:v}));
 row('Форма',KITS,()=>G.look.kit,v=>pick({kit:v}));colours('Цвет формы',()=>KITS[G.look.kit].colours,()=>G.look.colour,v=>pick({colour:v}));row('Шлем',HELMETS,()=>G.look.helmet,v=>pick({helmet:v}));
 const foot=h('div','acts',panel);btn('main',foot,t('Ехать дальше'),()=>go(''));const state=h('p','gstate',panel);state.setAttribute('role','status');
 const paint=()=>{for(const f of paints)f();const b=G.busy;state.textContent=b?t('Загрузка')+'…':t('Потяни мышью, чтобы повернуть, колесо приближает');panel.classList.toggle('wait',b)};
 function pick(c){const p=G.pick(c);paint();p.then(paint,paint)}const off=ctx.bus.on('garage',paint);
 let drag=null;stage.onpointerdown=e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId)};stage.onpointermove=e=>{if(!drag)return;G.turn(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY};stage.onpointerup=stage.onpointercancel=()=>{drag=null};
 stage.onwheel=e=>{e.preventDefault();G.zoom(Math.exp(Math.max(-240,Math.min(240,e.deltaY))*.0016))};
 stage.onkeydown=e=>{const k={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,18],ArrowDown:[0,-18]}[e.code];if(k)G.turn(...k);else if(e.key==='+'||e.key==='=')G.zoom(.85);else if(e.key==='-')G.zoom(1.18);else return;e.preventDefault()};
 const size=()=>{eye.side=panel.offsetWidth/innerWidth};size();addEventListener('resize',size);eye.on=true;eye.yaw=.95;eye.pitch=.1;eye.dist=eye.want=3.6;paint();back.focus({preventScroll:true});
 return()=>{eye.on=false;removeEventListener('resize',size);if(typeof off==='function')off();root.textContent=''}}
