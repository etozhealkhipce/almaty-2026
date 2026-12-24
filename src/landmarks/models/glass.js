// Towers of mirror glass along Al-Farabi: built from the parts of the map (foot, height, kind of roof). Walls that stand against a higher part are left out.
import {mat,ring,grow,circle} from '../kit.js';import {GL,DARKF,CONC,vents} from '../parts.js';import {NURLY} from './nurly-data.js';
const{hypot,round,max,min,abs,ceil}=Math;
const inside=(x,z,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
/** curtain wall between two heights. st: {g: colours of panes, frame, bay, floor, base: height of a stone ground floor} */
export function curtain(K,a,b,y0,y1,st){const l=hypot(a[0]-b[0],a[1]-b[1]);if(l<.05||y1-y0<.2)return;K.on(a,b,0,()=>{const R=K.R,G=st.g,n=max(1,round(l/(st.bay*2))),w=l/n,f=st.floor;
  if(!K.q){const m=max(1,round((y1-y0)/14));for(let j=0;j<m;j++){const p=y0+(y1-y0)*j/m,q=y0+(y1-y0)*(j+1)/m;K.quad(G[j%G.length],[0,p,0],[l,p,0],[l,q,0],[0,q,0])}return}
  for(let j=ceil((y0-1e-3)/f)-1;j*f<y1;j++){const p=max(y0,j*f),q=min(y1,(j+1)*f);if(q-p<.05)continue;for(let k=0;k<n;k++){K.seed=(R()*255)|0;K.quad(G[(R()*G.length)|0],[k*w,p,0],[k*w+w,p,0],[k*w+w,q,0],[k*w,q,0])}if(p>y0)K.box(st.frame,0,p-.05,0,l,p+.05,.05,'kblr');if(p+f/2<q)K.box(st.frame,0,p+f*.5-.025,0,l,p+f*.5+.025,.035,'kblr')}
  for(let k=0;k<=n*2;k++){const x=k*w/2;K.box(st.frame,max(0,x-.035),y0,0,min(l,x+.035),y1,.06,'kbt')}})}
/** parts: [height, foot, roof, [x,z,…]] → walls, roofs */
export function glassParts(K,parts,st){const Q=parts.map(p=>{const P=[];for(let i=0;i<p[3].length;i+=2)P.push([p[3][i],p[3][i+1]]);return{h:p[0],y:p[1],r:p[2],P:ring(P)}});
 for(const o of Q){const P=o.P,n=P.length,gab=o.r===1&&n<=6,H=o.r===3?o.h-15:o.h-(gab?2.6:o.r===2?2.4:0);
  // the two ends of the ridge: across the short side for the arms of the high towers, along the long one for the low rows
  let g=null;if(gab){const L=P.map((p,i)=>{const q=P[(i+1)%n];return[hypot(q[0]-p[0],q[1]-p[1]),i]}).sort((a,b)=>b[0]-a[0]);const A=P[L[0][1]],B=P[(L[0][1]+1)%n],d=[(B[0]-A[0])/L[0][0],(B[1]-A[1])/L[0][0]],tall=o.h>=80,dir=tall?[-d[1],d[0]]:d,c=P.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]);g={dir,c,at:p=>{const t=(p[0]-c[0])*-dir[1]+(p[1]-c[1])*dir[0];return t}};g.w=max(...P.map(p=>abs(g.at(p))))}
  const top=p=>g?H+5.2*(1-abs(g.at(p))/g.w):H;
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1]),m=[(a[0]+b[0])/2+(b[1]-a[1])/l*.7,(a[1]+b[1])/2-(b[0]-a[0])/l*.7];let y0=o.y||-4;for(const q of Q)if(q!==o&&q.y<=y0+.5&&inside(m[0],m[1],q.P))y0=max(y0,q.h-3);if(y0>=H-.3)y0=H-.3;
   const base=st.base&&y0<st.base?st.base:0;if(base){K.wall(st.stone,a,b,y0,base,l>5?K.bays(.6,l-.6,4.6,()=>({y:-y0+.4,w:3.6,h:base-1.5,d:.3,st:{m:DARKF,g:GL,cols:3,rows:[.7]}})):[]);y0=base}
   curtain(K,a,b,y0,H,st);
   if(st.bays&&o.r===2&&l>13&&y0<H*.5)K.on(a,b,0,()=>{// a gable in the middle of the wide walls, a bay with a sharp edge under its point
    const u=l*.2,v=l*.8,m=l/2,t=H+5.6;K.poly3(st.g[1],[[u,H,.08],[v,H,.08],[m,t,.08]]);K.poly3(st.roof,[[u,H,.08],[m,t,.08],[m,t,-9]]);K.poly3(st.roof,[[m,t,.08],[v,H,.08],[m,t,-9]]);if(K.q){K.bar(st.edge,[u,H,.1],[m,t,.1],.16,4);K.bar(st.edge,[m,t,.1],[v,H,.1],.16,4);K.box(st.frame,m-.05,H,.08,m+.05,t-.2,.14,'kb')}
    const h=H-4.5,w=2.7,d=2.5;K.poly3(st.roof,[[m-w,h,0],[m,h,d],[m,h+4.2,0]]);K.poly3(st.roof,[[m,h,d],[m+w,h,0],[m,h+4.2,0]]);curtain(K,[m,d],[m-w,0],y0,h,st);curtain(K,[m+w,0],[m,d],y0,h,st)});
   if(g){// the gable over this wall: from both corners up to where the ridge crosses it
    const ta=g.at(a),tb=g.at(b);const pts=[[a[0],H,a[1]],[b[0],H,b[1]]].reverse();const ya=top(a),yb=top(b);if(ta*tb<0){const t=ta/(ta-tb),c=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];K.poly3(st.g[0],[pts[0],pts[1],[a[0],ya,a[1]],[c[0],H+5.2,c[1]],[b[0],yb,b[1]]]);if(K.q){K.bar(st.edge,[a[0],ya,a[1]],[c[0],H+5.25,c[1]],.16,4);K.bar(st.edge,[c[0],H+5.25,c[1]],[b[0],yb,b[1]],.16,4)}}else{if(ya>H+.05||yb>H+.05)K.poly3(st.g[0],[pts[0],pts[1],[a[0],ya,a[1]],[b[0],yb,b[1]]]);if(K.q)K.bar(st.edge,[a[0],ya,a[1]],[b[0],yb,b[1]],.14,4)}}}
  if(g){// two slopes: the ring cut by the ridge
   for(const s of[-1,1]){const V=[];for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],ta=g.at(a)*s,tb=g.at(b)*s;if(ta>=0)V.push([a[0],top(a),a[1]]);if(ta*tb<0){const t=ta/(ta-tb);V.push([a[0]+(b[0]-a[0])*t,H+5.2,a[1]+(b[1]-a[1])*t])}}if(V.length>2)K.poly3(st.roof,V.reverse())}}
  else if(o.r===3){const c=P.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]),r=n>7?11.2:hypot(P[0][0]-c[0],P[0][1]-c[1]),B=circle(c[0],c[1],r,8,Math.PI/8),t=H+21.5;K.prism(st.dark,ring(B),H-1,H+1.6,{top:null});for(let i=0;i<8;i++){const a=B[i],b=B[(i+1)%8];K.poly3(st.spire,[[b[0],H+1.6,b[1]],[a[0],H+1.6,a[1]],[c[0],t,c[1]]]);if(K.q){K.bar(st.edge,[a[0],H+1.6,a[1]],[c[0],t,c[1]],.12,4);for(let k=1;k<9;k++){const u=k/9,p=[a[0]+(c[0]-a[0])*u,H+1.6+(t-H-1.6)*u,a[1]+(c[1]-a[1])*u],q=[b[0]+(c[0]-b[0])*u,p[1],b[1]+(c[1]-b[1])*u];K.bar(st.frame,p,q,.05,4)}}}K.flat(st.flat,P,H);K.bar(st.edge,[c[0],t-.3,c[1]],[c[0],t+3.4,c[1]],.07,5)}
  else if(o.r===2){const I=grow(P,-4.2);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=I[(i+1)%n],d=I[i];K.poly3(st.roof,[[b[0],H,b[1]],[a[0],H,a[1]],[d[0],H+3.4,d[1]],[c[0],H+3.4,c[1]]]);if(K.q)K.bar(st.edge,[a[0],H+.05,a[1]],[d[0],H+3.45,d[1]],.1,4)}K.flat(st.flat,I,H+3.4);K.sweep(st.edge,P,[[0,H-.15],[.12,H-.1],[.12,H+.1],[-.1,H+.15]]);if(K.q)vents(K,I[0][0],I[0][1],I[n>>1][0],I[n>>1][1],H+3.4,3)}
  else{K.flat(st.flat,P,H-.6);K.sweep(st.edge,P,[[0,H-.1],[.1,H],[.1,H+.12],[-.35,H+.14],[-.35,H-.6]])}}}
const g=c=>mat('plaster',c,'glass');
const NS={g:[g('#7097b3'),g('#7097b3'),g('#83a7bd'),g('#5f87a4'),g('#9db6c4'),g('#7799ae')],frame:mat('metal','#4d6170','solid',.5),edge:mat('metal','#b9c3c8','solid',.4),roof:mat('metal','#5d7183','solid',.35),spire:mat('metal','#5b6b77','solid',.45),dark:mat('metal','#3d4a55'),flat:mat('bitumen','#8b8f90'),stone:mat('granite','#8a6f66','solid',.3),bay:1.55,floor:3.4,base:7,bays:true};
const part=(x0,z0,x1,z1)=>NURLY.filter(p=>{let x=0,z=0;for(let i=0;i<p[3].length;i+=2){x+=p[3][i];z+=p[3][i+1]}x/=p[3].length/2;z/=p[3].length/2;return x>=x0&&x<x1&&z>=z0&&z<z1});
/** four stars of towers; the origin of all of them is the middle of the quarter (-583, 3136) */
const star=(ox,oz,...b)=>K=>K.at(-ox,0,-oz,0,()=>glassParts(K,part(...b),NS));
export const nurlySW=star(-60,85,-200,-30,0,200),nurlySE=star(65,75,0,-30,200,200),nurlyNE=star(55,-82,0,-140,200,-30),nurlyNW=star(-70,-115,-200,-260,0,-30);
