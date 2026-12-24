// Faces of new residential towers, put together from columns: piers, glass strips, windows with depth, baskets for air conditioners, belts, frames.
// A face is a list of columns from left to right as somebody sees them from outside; the widths are shared out over the real length of the wall.
import {mat} from '../kit.js';import {letters} from '../parts.js';import GLY from '../glyphs.js';
const{max,min,round,floor,abs}=Math;
export const FR=mat('metal','#25292d','solid',.35),FRL=mat('metal','#3b4147','solid',.3),SPAN=mat('panel','#33383e','glass',.3),SHOP=mat('brick','#26313a','glass',.3),LAMP=mat('plaster','#fff1d2','lamp'),STEEL=mat('metal','#aeb4b8','solid',.7);
export const len=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1]);
/** a strip of glass over several floors: at every floor a dark band, a low pane, the high panes with a sash that opens. x,w in the frame of a wall, z = plane of the glass */
export function strip(K,x,w,y0,h,n,z,{g=null,band=.42,low=.62,m=FR,rail=false,bow=0,cols=null,shade=null}={}){const c=cols||max(1,round(w/.95));if(!K.q){for(let i=0;i<n;i++){K.quad(m,[x,y0+i*h,z],[x+w,y0+i*h,z],[x+w,y0+i*h+band,z],[x,y0+i*h+band,z]);K.seed=floor(K.R()*255);K.quad(g||pane(K),[x,y0+i*h+band,z],[x+w,y0+i*h+band,z],[x+w,y0+i*h+h,z],[x,y0+i*h+h,z],[[0,0],[w,0],[w,h-band],[0,h-band]]);K.seed=0}return}
 // bow: the middle stands out by so many metres, in as many flat parts as there are panes
 const Z=t=>z+bow*(1-(2*t-1)**2),P=i=>[x+w*i/c,bow?Z(i/c):z];for(let i=0;i<n;i++){const y=y0+i*h,op=floor(K.R()*c),tn=floor(K.R()*8);let s0=0,s1=0;for(let k=0;k<c;k++){const[a,za]=P(k),[b,zb]=P(k+1),T=shade?shade(i):0,sl=!bow&&shade&&k===0?.4:0,sr=!bow&&shade&&k===c-1?.4:0,q=(M,u,v,o=0)=>{const t=v>y+h-.1?T:0,f=v>y+h-.1?0:T*.2;K.stain(M,[[a,u,za+o],[b,u,zb+o],[b,v,zb+o],[a,v,za+o]],[max(sl,f),max(sr,f),max(sr,t),max(sl,t)],null,[[a-x,u-y],[b-x,u-y],[b-x,v-y],[a-x,v-y]])};
   K.seed=7;q(SPAN,y,y+band,.02);for(const[u,v]of[[y+band,y+band+low],[y+band+low,y+h]]){/* one room behind every two panes */if(u<y+band+.01&&k%2===0)s0=floor(K.R()*255);K.seed=s0;q(g||pane(K,1,tn),u,v)}K.seed=0;void s1;/* radiators or a low rail behind the lower pane */if(rail)for(let r=0;r<4;r++){const u=a+(b-a)*(r+.5)/4,v=za+(zb-za)*(r+.5)/4;K.box(RAD,u-.03,y+band+.08,v+.004,u+.03,y+band+low-.12,v+.012,'kblrt')}
   for(const u of[y+band,y+band+low,y+h-.03])bow?K.bar(m,[a,u,za+.03],[b,u,zb+.03],.034,4):K.box(m,a,u-.03,za,b,u+.03,zb+.055,'klr');if(k===op){for(const u of[y+band+low+.07,y+h-.1])bow?K.bar(m,[a+.04,u,za+.05],[b-.04,u,zb+.05],.034,4):K.box(m,a+.04,u-.03,za+.02,b-.04,u+.03,zb+.08,'klr');for(const[u,v]of[[a+.07,za],[b-.07,zb]])K.box(m,u-.034,y+band+low+.05,v+.01,u+.034,y+h-.08,v+.08,'kb');K.box(STEEL,b-.09,y+band+low+.55,zb+.08,b-.06,y+band+low+.72,zb+.11,'')}}}
 for(let k=0;k<=c;k++){const[a,za]=P(k);K.box(m,a-.035,y0,za-.02,a+.035,y0+n*h,za+.075,'kb')}}
/** panes of flats: the tint, and with the gloss how much of the sky they give back (material.js); every pane is another one */
export const SILL=mat('metal','#c9c8c3','solid',.3);
const PANE=['plaster','worn'].map(y=>[['#4a525b',.8],['#565f68',.95],['#3e464e',.6],['#474c51',.42],['#687076',1],['#373c42',.3],['#575d63',.7],['#777a7a',.36]].map(([c,g])=>mat(y,c,'glass',g*.85)));
export const pane=(K,t=0,o=null)=>o!==null&&K.R()<.72?PANE[t][o]:PANE[t][floor(K.R()*8)];
const RAD=mat('plaster','#e3e3df');
/** an outside unit behind a box of slats (or a plate with a pattern) */
export function basket(K,x,y,w,h,z,d,m,{style='slats'}={}){if(!K.q){K.box(m,x,y,z,x+w,y+h,z+d,'k');return}if(style==='slats'){K.box(m,x,y,z,x+w,y+.05,z+d,'k');K.box(m,x,y+h-.05,z,x+w,y+h,z+d,'k');for(const u of[x,x+w-.04])K.box(m,u,y,z,u+.04,y+h,z+d,'ktb');K.box(DARK,x+.05,y+.05,z,x+w-.05,y+h-.05,z+d*.7,'ktb');const n=max(3,round(h/.12));for(let i=1;i<n;i++)K.box(m,x,y+h*i/n-.02,z+d-.05,x+w,y+h*i/n+.02,z+d,'k')}
 else K.box({...m,s:4},x,y,z,x+w,y+h,z+d,'k')}
const DARK=mat('metal','#17191b');
/** one window in the frame of a wall: hole with depth is drawn by K.wall; this is the sash alone with a sill */
export const win=(K,m=FR)=>({m,g:pane(K),cols:2,fw:.065,fd:.06});
/** lettering of a shop on a panel */
export function sign(K,s,x,y,h,{bg='#20262b',fg='#f4f0e4',lit=true,pad=.35,z=0,w=null,align=0}={}){const n=wide(s)*h,W=w||n+pad*2,x0=x-W*align,m=mat('metal',bg,'solid',.3);K.box(m,x0,y,z,x0+W,y+h*1.7,z+.14,'k');if(K.q)for(const[a,b,c,d]of[[x0,y,x0+W,y+.03],[x0,y+h*1.7-.03,x0+W,y+h*1.7]])K.box(STEEL,a,b,z+.14,c,d,z+.155,'k');word(K,mat('plaster',fg,lit?'lamp':'solid'),s,x0+(W-n)/2,y+h*.36,h,{z:z+.14,d:.05});return W}
/** shade under a ledge at height y, h deep; in an inner corner at x, w wide (negative: to the left) */
export function under(K,m,x,w,y,h,s=.6,z=.006){if(K.q&&w>.02)K.stain(m,[[x,y-h,z],[x+w,y-h,z],[x+w,y-h*.4,z],[x,y-h*.4,z]],[0,0,0,0],[0,0,s*.45,s*.45]),K.stain(m,[[x,y-h*.4,z],[x+w,y-h*.4,z],[x+w,y,z],[x,y,z]],[0,0,0,0],[s*.45,s*.45,s,s])}
export function corner(K,m,x,w,y0,y1,s=.5,z=.004){if(!K.q||Math.abs(w)<.1)return;const a=min(x,x+w),b=max(x,x+w),l=w>0?s:0,r=w>0?0:s;K.stain(m,[[a,y0,z],[b,y0,z],[b,y1,z],[a,y1,z]],[0,0,0,0],[l,r,r,l])}
export const wide=s=>[...s].reduce((a,c)=>a+(GLY.g[c]||[.6])[0],0);
/** a word in real letters; far away only a bar */
export function word(K,m,s,x,y,h,{z=0,d=.05,align=0,far=false}={}){if(!K.q&&!far)return letters(K,m,s,x,y,h,{align,z,d});K.glyphs=GLY;K.text(m,s,x,y,h,{z,d,align})}
/** traces of rain: two streaks from the ends of a sill or a box, l long */
export function drip(K,m,x,y,w,l,z=.011,d=.8,{s=0,hs=.4}={}){if(!K.q)return;/* the shade under the thing itself, with the streaks in the same surface */if(s&&l>hs){const t=1-hs/l,q=(P,D,S)=>K.stain(m,P,D,S),a=d*(.45+.55*K.R()),b=d*(.45+.55*K.R()),u=w*(.12+.16*K.R()),X=[[x-.07,x+u,1,.25,a],[x+w-u,x+w+.07,.25,1,b]];for(const[p,r,e,f,g]of X){q([[p,y-hs,z],[r,y-hs,z],[r,y,z],[p,y,z]],[e*g*t,f*g*t,f*g,e*g],[0,0,s,s]);q([[p,y-l,z],[r,y-l,z],[r,y-hs,z],[p,y-hs,z]],[0,0,f*g*t,e*g*t])}q([[x+u,y-hs,z],[x+w-u,y-hs,z],[x+w-u,y,z],[x+u,y,z]],[a*.25*t,b*.25*t,b*.25,a*.25],[0,0,s,s]);return}const c=x+w/2,a=d*(.45+.55*K.R()),b=d*(.45+.55*K.R()),u=w*(.12+.16*K.R());K.stain(m,[[x-.07,y-l,z],[x+u,y-l*.8,z],[x+u,y,z],[x-.07,y,z]],[0,0,.25*a,a]);K.stain(m,[[x+w-u,y-l*.8,z],[x+w+.07,y-l,z],[x+w+.07,y,z],[x+w-u,y,z]],[0,0,b,.25*b]);void c}
/** a warm patch of light on the ground (or a wall) at night: the same material as below it, a fan of n triangles */
export function glow(K,m,x,z,r,{a0=0,a1=Math.PI*2,k=1,up=.21,n=14}={}){if(!K.q)return;const M={...m,s:3},y=(a,b)=>K.gnd(a,b)+up;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,P=(t,q)=>[x+Math.cos(t)*q,0,z+Math.sin(t)*q].map((v,j,A)=>j===1?y(A[0],A[2]):v);for(const[p,q,u,v]of[[0,.45,1,.62],[.45,1,.62,0]])if(p)K.stain(M,[P(b,r*p),P(b,r*q),P(a,r*q),P(a,r*p)],[k*u,k*v,k*v,k*u]);else K.stain(M,[P(a,0),P(b,r*q),P(a,r*q)],[k*u,k*v,k*v])}}
void min;void abs;
