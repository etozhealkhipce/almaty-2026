// Patterns for Kit.relief: functions of metres → 0…1
const{sin,cos,abs,min,max,floor,hypot}=Math,fr=v=>v-floor(v),ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},hash=n=>fr(sin(n*127.1)*43758.5453);
/** a crowd of figures, riders among them: rounded bodies, heads, arms; h = height of the band */
export const figures=(h,seed=1)=>(u,v)=>{const step=h*.42;let r=0;for(let k=floor(u/step)-1;k<=floor(u/step)+1;k++){const a=hash(k+seed*17),b=hash(k*3.1+seed),x=(k+.5+(a-.5)*.5)*step,rider=b>.68,t=h*(rider?.92:.66+.22*a),f=(cx,cy,rx,ry)=>{const d=hypot((u-cx)/rx,(v-cy)/ry);return d<1?Math.sqrt(1-d*d):0};
 if(rider){r=max(r,f(x,h*.42,h*.36,h*.15),f(x+h*.3,h*.62,h*.1,h*.16),f(x-h*.2,h*.18,h*.05,h*.2),f(x+h*.18,h*.18,h*.05,h*.2),f(x,h*.68,h*.1,h*.2),f(x,h*.9,h*.06,h*.07))}
 else r=max(r,f(x,t*.45,h*.11,t*.46),f(x,t*.92,h*.06,h*.075),f(x+(a-.5)*h*.3,t*.66,h*.13,h*.05))}return r};
/** scrolls of horns in a row, w = width of one motif */
export const horns=(h,w)=>(u,v)=>{const x=abs(fr(u/w)-.5)*w,y=v/h*w*.9,a=hypot(x-w*.24,y-w*.52),t=Math.atan2(y-w*.52,x-w*.24),s=fr(a/(w*.115)-t/6.2832);return max(a<w*.23?ss(.5,.3,abs(s-.5))*ss(0,.12,abs(s-.5)+.02):0,x<w*.045?1:0,abs(v)<.05*h||v>.95*h?1:0,abs(y-w*.2)<w*.04&&x<w*.4?1:0)};
/** net of diamonds with flowers */
export const lattice=(w)=>(u,v)=>{const a=abs(fr((u+v)/w)-.5),b=abs(fr((u-v)/w)-.5),d=min(.5-a,.5-b),c=hypot(fr((u+v)/w)-.5,fr((u-v)/w)-.5);return max(ss(.1,.05,d),ss(.2,.14,c)*(.6+.4*cos(6*Math.atan2(a,b))))};
/** meander */
export const meander=(h)=>(u,v)=>{const x=fr(u/(h*1.2))*6,y=v/h*5,i=floor(x),j=floor(y);return j===0||j===4||[0,1,0,1,1,0][i]&&(j===1||j===3)&&i!==4||i===1||i===3&&j>1?1:0};
