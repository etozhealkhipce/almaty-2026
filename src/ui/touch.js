/* Touch controls: gas, brake, steer (joystick), jump, menu, map. Left half: joystick writes input.steer and input.mx/mz. Right half: free look calls input.look(dx,dy). */
import {t} from '../i18n.js';

export function createTouch(ctx){
 const {input}=ctx,root=document.createElement('div');root.className='touch';
 const gas=btn('gas',t('ехать')),brake=btn('brake',t('тормоз')),jump=btn('jump',t('прыжок')),menu=btn('menu',t('меню')),map=btn('map',t('карта'));
 const steer=document.createElement('div');steer.className='tsteer';steer.setAttribute('data-touch','steer');
 const stick=document.createElement('div');stick.className='tstick';steer.appendChild(stick);
 root.append(steer,gas,brake,jump,menu,map);document.body.appendChild(root);

 const active=new Map();let stickId=null,lookId=null,sx=0,sy=0,sRadius=0;

 function btn(name,label){const b=document.createElement('button');b.className='tbtn';b.setAttribute('data-touch',name);b.textContent=label;return b}

 function updateLabels(){
  gas.textContent=t('ехать');brake.textContent=t('тормоз');jump.textContent=t('прыжок');menu.textContent=t('меню');map.textContent=t('карта');
 }

 function update(){
  const rect=steer.getBoundingClientRect();sx=rect.left+rect.width/2;sy=rect.top+rect.height/2;sRadius=Math.min(rect.width,rect.height)/2*.65;
 }
 update();addEventListener('resize',update);

 function start(e){
  e.preventDefault();e.stopPropagation();
  const el=e.currentTarget,id=e.pointerId;
  active.set(id,{el,x:e.clientX,y:e.clientY});
  try{el.setPointerCapture(id)}catch{}

  const name=el.dataset.touch;
  if(name==='gas'){input.press('KeyW');el.classList.add('on')}
  else if(name==='brake'){input.press('KeyS');el.classList.add('on')}
  else if(name==='jump'){input.hop=true;el.classList.add('on');setTimeout(()=>{input.hop=false;el.classList.remove('on')},100)}
  else if(name==='menu'){input.press('Escape');el.classList.add('on');setTimeout(()=>{input.release('Escape');el.classList.remove('on')},150)}
  else if(name==='map'){input.press('KeyM');el.classList.add('on');setTimeout(()=>{input.release('KeyM');el.classList.remove('on')},150)}
  else if(name==='steer'){stickId=id;el.classList.add('on')}
 }

 function move(e){
  const id=e.pointerId,state=active.get(id);
  if(!state)return;

  if(id===stickId){
   const dx=e.clientX-sx,dy=e.clientY-sy,d=Math.hypot(dx,dy);
   if(d<2){input.steer=0;input.mx=0;input.mz=0;stick.style.transform='translate(0,0)';return}
   const a=Math.atan2(dx,dy),r=Math.min(d,sRadius),px=Math.sin(a)*r,py=Math.cos(a)*r;
   stick.style.transform=`translate(${px}px,${py}px)`;
   const strength=Math.min(d/sRadius,1);input.steer=-Math.sin(a)*strength;input.mx=Math.sin(a)*strength;input.mz=Math.cos(a)*strength;
  }else if(id===lookId){
   const dx=e.clientX-state.x,dy=e.clientY-state.y;
   if(Math.abs(dx)>0||Math.abs(dy)>0)input.look(dx,dy);
   state.x=e.clientX;state.y=e.clientY;
  }
 }

 function end(e){
  const id=e.pointerId,state=active.get(id);
  if(!state)return;
  active.delete(id);

  const name=state.el.dataset.touch;
  if(name==='gas'){input.release('KeyW');state.el.classList.remove('on')}
  else if(name==='brake'){input.release('KeyS');state.el.classList.remove('on')}
  else if(name==='steer'&&id===stickId){stickId=null;input.steer=0;input.mx=0;input.mz=0;stick.style.transform='translate(0,0)';state.el.classList.remove('on')}
  if(id===lookId)lookId=null;
 }

 for(const el of[gas,brake,jump,menu,map,steer]){
  el.addEventListener('pointerdown',start);
 }
 root.addEventListener('pointermove',move);
 root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);

 // free right half for look
 const lookArea=document.createElement('div');lookArea.className='tlook';root.appendChild(lookArea);
 lookArea.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();lookId=e.pointerId;active.set(e.pointerId,{el:lookArea,x:e.clientX,y:e.clientY});try{lookArea.setPointerCapture(e.pointerId)}catch{}});

 return{root,update,updateLabels}}
