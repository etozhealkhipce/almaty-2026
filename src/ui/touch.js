/* createTouch(ctx) -> {show(on)}. The controls for fingers on a phone: gas, brake, hop, a stick for the bars (on foot also for the way he walks), the menu and the map.
 * They speak through ctx.input as the keys do. A finger on the free picture turns the camera: that is the drag of main.js. */
import {t} from '../i18n.js';
import {h,clamp,cls} from './dom.js';

export function createTouch({input}){
 const pad=input.pad,root=h('div','touch',document.body),free=[],names=[],show=v=>{cls(root,'on',v);if(!v)letGo()},letGo=()=>{for(const f of free)f()};
 const button=(name,word)=>{const b=h('button','tbtn',root);b.type='button';b.dataset.touch=name;names.push(()=>{b.textContent=t(word)});return b};
 /** one finger holds it: down(e), move(e) and up() once, however the finger left (lifted, called away by the system, the menu opened over it) */
 function held(el,down,up,move){let id=null;const end=()=>{if(id===null)return;id=null;el.classList.remove('on');up()};free.push(end);
  el.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{el.setPointerCapture(id)}catch{}el.classList.add('on');down(e)});
  if(move)el.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e)});
  for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,e=>{if(e.pointerId===id)end()})}
 const key=(name,word,code)=>held(button(name,word),()=>input.press(code),()=>input.release(code));
 // the menu and the map open when the finger is lifted, or the same tap would press what appears under it
 const open=(name,word,code)=>button(name,word).addEventListener('click',()=>{input.press(code);input.release(code)});
 const steer=h('div','tsteer',root),knob=h('i','',steer);steer.dataset.touch='steer';let x0=0,y0=0,R=1;
 const lean=e=>{let x=(e.clientX-x0)/R,y=(y0-e.clientY)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}knob.style.transform=`translate(${x*R}px,${-y*R}px)`;
  // the middle tenth is still, and small movements steer finely
  const soft=v=>{const a=clamp((Math.abs(v)-.1)/.9);return Math.sign(v)*a*(.45+.55*a)};pad.x=soft(x);pad.y=soft(y)};
 held(steer,e=>{const b=steer.getBoundingClientRect();x0=b.left+b.width/2;y0=b.top+b.height/2;R=b.width*.34;lean(e)},()=>{pad.x=pad.y=0;knob.style.transform=''},lean);
 key('gas','ехать','KeyW');key('brake','тормоз','KeyS');held(button('jump','прыжок'),()=>{pad.hop=2},()=>{});open('menu','меню','Escape');open('map','карта','KeyM');
 const say=()=>{for(const f of names)f()};say();addEventListener('lang',say);addEventListener('blur',letGo);document.addEventListener('visibilitychange',letGo);root.addEventListener('contextmenu',e=>e.preventDefault());
 return{show}}
