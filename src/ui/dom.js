// Small DOM helpers and number formats shared by the interface. The icons are in icons.js.
import {lang,say3} from '../i18n.js';
import {ICON} from './icons.js';export {ICON};
export const h=(tag,cls,parent,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e};
/** A button that gives the focus back after a mouse click, so that Space stays the hop. */
export const btn=(cls,parent,text,fn)=>{const b=h('button',cls,parent,text);b.type='button';b.addEventListener('click',e=>{if(e.detail)b.blur();fn&&fn(e)});return b};
// write to the DOM only when the value changed
export const txt=(e,v)=>{if(e._t!==v)e.textContent=e._t=v};
export const show=(e,v)=>{if(e._h!==!v){e._h=!v;e.hidden=!v}};
export const cls=(e,n,v)=>{const c=e._k||(e._k={});if(c[n]!==!!v){c[n]=!!v;e.classList.toggle(n,!!v)}};
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
/** 3.4 in his language */
export const dec=v=>lang()==='en'?v.toFixed(1):v.toFixed(1).replace('.',',');
export const dist=m=>m>=950?dec(m/1000)+say3(' км',' км',' km'):Math.round(m/5)*5+say3(' м',' м',' m');
export const clock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(Math.floor(m)%60).padStart(2,'0');
export const icon=(n,parent,cls='ic')=>{const e=h('i',cls,parent);e.innerHTML=ICON(n);return e};

