// Republic Square: the Independence monument (1996) with its figures and relief wall, the two residential towers behind it, the white business arcades, the city hall.
import {mat,rect,grow,circle,ring} from '../kit.js';import {figures,horns,meander} from '../pattern.js';import {sculpt,man,seated,horse,move} from '../sculpt.js';import {GL,PVC,DARKF,CONC,loggia,pick,mast,tub,thuja,flatRoof,vents} from '../parts.js';
import {word} from './facade.js';
const{PI,cos,sin,hypot,round,max,abs}=Math,A5=.096;
const GRAN=mat('granite','#877a70','solid',.35),GRAN2=mat('granite','#72675e','solid',.45),STEP=mat('granite','#a0958b'),BR=mat('metal','#5c544a','bronze',.35),SLAB=mat('granite','#6a6f70'),SLAB2=mat('granite','#7b7f7e'),ROCK=mat('granite','#8b6248');
export function monument(K){K.at(0,0,0,A5,()=>{const g0=-.14;
 // ---- two round terraces of four steps, a low cone under the stele
 const C=(r,n=72)=>circle(0,0,r,n);K.flat(mat('paving','#a9a097'),C(20.6),.62);K.stairs(STEP,C(20.6),.62,4,.155,.42);K.flat(mat('paving','#a0968d'),C(11.2),1.24);K.stairs(STEP,C(11.2),1.24,4,.155,.42);
 K.lathe(GRAN2,0,0,[[4.6,1.2],[4.5,1.45],[2.1,1.95]],48);
 // ---- the stele: a base of 2.5 m, the shaft with carved panels, notches and shields on top
 const y=1.9,side=(f)=>{for(let i=0;i<4;i++)K.at(0,0,0,i*PI/2,()=>f(i))};
 K.frustum(GRAN2,0,y,0,2.75,.5,2.65);K.frustum(GRAN,0,y+.5,0,2.5,5.2,2.42);K.frustum(GRAN,0,y+5.7,0,2.42,.55,1.86,2.42,1.86,false);K.frustum(GRAN,0,y+6.25,0,1.86,12.4,1.78);
 side(()=>{K.at(0,0,1.225,0,()=>K.relief(GRAN2,-.75,y+1.3,1.5,3.6,.0,.06,horns(1.2,1.5),.06));K.at(0,0,.915,0,()=>{K.relief(GRAN2,-.55,y+7.4,1.1,4.4,.0,.05,horns(1.1,1.1),.06);K.relief(GRAN2,-.55,y+12.4,1.1,4.4,.0,.05,meander(.55),.06)});for(const s of[-1,1])for(const h of[7,12])K.ball(GRAN2,s*.86,y+h,.86,.17,8,2)});
 K.cb(GRAN2,0,y+18.6,0,2,.22,2,'');K.frustum(GRAN,0,y+18.82,0,1.8,1.9,1.8);side(()=>K.at(0,y+19.75,.9,0,()=>{K.rot('x',PI/2,()=>K.lathe(GRAN2,0,0,[[.78,0],[.78,.07],[.66,.09],[0,.09]],24));for(let i=0;i<12;i++){const a=i*PI/6;K.bar(GRAN,[cos(a)*.12,sin(a)*.12,.1],[cos(a+.5)*.66,sin(a+.5)*.66,.1],.03,4)}}));
 K.cb(GRAN2,0,y+20.72,0,1.95,.24,1.95,'');K.frustum(GRAN,0,y+20.96,0,1.85,.75,1.85);K.frustum(GRAN,0,y+21.7,0,1.85,.55,1.45);K.frustum(GRAN,0,y+22.25,0,1.5,.95,1.62);side(()=>{K.box(GRAN2,-.45,y+21.75,.7,.45,y+23,.98,'');K.box(GRAN2,-.55,y+22.95,.6,.55,y+23.2,.92,'')});
 // ---- the Golden Warrior on a winged leopard
 K.at(0,y+23.2,0,PI/2,()=>K.scale(1.2,1.2,1.2,()=>{const S=[['c',0,.62,-.75,0,.66,.7,.24,.27,.1],['c',0,.7,.75,0,.95,1.15,.2,.16,.1],['e',0,1.02,1.32,.17,.17,.22,.05],['c',0,.98,1.45,0,.95,1.56,.09,.08,.04],['c',0,.66,-.85,0,.95,-1.25,.07,.05,.05],['c',0,.95,-1.25,0,1.15,-1.1,.05,.04,.03]];for(const s of[-1,1])S.push(['c',s*.14,.55,.7,s*.17,.42,1.35,.13,.08,.06],['c',s*.17,.42,1.35,s*.17,.5,1.7,.08,.09,.04],['c',s*.15,.55,-.75,s*.18,.3,-1.3,.17,.09,.06],['c',s*.18,.3,-1.3,s*.18,.12,-1.55,.08,.09,.04],['c',s*.2,.8,.55,s*.42,1.25,.0,.1,.06,.05],['c',s*.42,1.25,0,s*.5,1.42,-.75,.09,.02,.05],['c',s*.36,1.08,.1,s*.44,1.2,-.6,.09,.02,.05]);
  S.push(['c',0,.05,0,0,.5,0,.3,.22,.1]);const W=move(man(2.35,{robe:false,armL:[[-.36,1.3,.08],[-.55,1.28,.34]],armR:[[.33,1.28,-.1],[.3,1.12,.18]]}),0,.85,0);W.push(['c',0,.85+2.25,0,0,.85+2.95,-.03,.13,.02,.05]);S.push(...W);sculpt(K,BR,S,.075);K.tube(BR,[[-1.5,2.42,.55],[-1.05,2.62,.5],[-.72,2.52,.45],[-.4,2.56,.45],[-.05,2.4,.42],[.35,2.5,.3]],.035,5)}));
 // ---- figures on pedestals: the sage, the mother, two riders
 const ped=(x,z,h=1.5,w=1.35)=>{const b=K.gnd(x,z)+.12;K.lathe(GRAN,x,z,[[w*1.25,b-.4],[w*1.25,b+.16],[w*1.1,b+.28]],24);K.flat(GRAN,circle(x,z,w*1.1,24),b+.28);K.at(x,b+.28,z,PI/8,()=>K.lathe(GRAN,0,0,[[w*.95,0],[w*.88,.12],[w*.88,h-.28],[w*.98,h-.16],[w*.98,h],[0,h]],8));return b+.28+h};
 const T=.62-.12;const top=(x,z,h,w)=>{const o=K.gnd;K.gnd=()=>T;const y=ped(x,z,h,w);K.gnd=o;return y};
 for(const[x,z,ry,f]of[[-12.3,1.5,-.15,man(3.3,{hat:'fur',beard:true,armL:[[-.27,1.15,.05],[-.16,1.0,.28]],armR:[[.27,1.15,.05],[.2,1.0,.28]]})],[12.3,1.5,.15,man(3.3,{hat:'round',robe:false,armL:[[-.28,1.15,0],[-.3,.85,.08]],armR:[[.27,1.12,.05],[.18,.95,.25]]})]]){const y=top(x,z,1.3,1.15);K.at(x,y,z,ry,()=>sculpt(K,BR,f,.07))}
 for(const[x,z,ry,f]of[[-8.4,-9.5,-.1,seated(3.1,.5,{hat:'fur'})],[8.4,-9.5,.1,seated(3.1,.5,{veil:true,child:true})]]){const y=top(x,z,1.7,1.05);K.at(x,y,z-.3,ry,()=>{sculpt(K,BR,f,.07);K.cb(BR,0,0,-.05,.95,.75,.8)})}
 for(const s of[-1,1]){const x=s*27,z=7,y=ped(x,z,1.35,1.75);K.at(x,y,z,s*-.35,()=>{K.cb(BR,0,0,-.05,.8,.06,2);const H=horse(1.75,{step:s>0?.6:0});sculpt(K,BR,H,.07);const m=(a,b,p,q)=>['c',...a,...b,p,q,.06],B=[m([0,1.72,-.1],[0,2.12,.0],.17,.18),m([-.18,2.2,0],[.18,2.2,0],.08,.08),m([0,2.2,0],[0,2.4,.03],.06,.055),['e',0,2.5,.06,.11,.14,.13,.02]];for(const g of[-1,1])B.push(m([g*.12,1.7,-.05],[g*.36,1.45,.32],.12,.085),m([g*.36,1.45,.32],[g*.36,1.02,.18],.08,.05),m([g*.36,1,.18],[g*.37,.96,.34],.05,.04),m([g*.2,2.18,0],[g*.3,1.92,.12],.07,.05),m([g*.3,1.92,.12],[g*.08,1.86,.42],.05,.04));sculpt(K,BR,B,.06)})}
 // ---- the wall of ten bronze reliefs between granite posts
 for(const s of[-1,1]){const R0=21.6,a0=-PI/2+s*.36,da=s*.196,P=i=>{const a=a0+da*i;return[cos(a)*R0,sin(a)*R0]};for(let i=0;i<=5;i++){const p=P(i),y=K.gnd(...p)+.1,a=a0+da*i;K.at(p[0],y,p[1],-(a+PI/2),()=>{K.cb(GRAN2,0,-.4,0,.95,.75,.75);K.box(GRAN,-.36,.3,-.27,.36,2.75,.27,'b');for(const z of[.27,-.27])for(let k=0;k<8;k++){const u=PI*k/8,v=PI*(k+1)/8,q=[[0,2.75,z],[cos(u)*.36,2.75+sin(u)*.36,z],[cos(v)*.36,2.75+sin(v)*.36,z]];K.poly3(GRAN,z>0?q:q.reverse());if(z>0)K.quad(GRAN,[cos(u)*.36,2.75+sin(u)*.36,.27],[cos(u)*.36,2.75+sin(u)*.36,-.27],[cos(v)*.36,2.75+sin(v)*.36,-.27],[cos(v)*.36,2.75+sin(v)*.36,.27])}K.relief(GRAN2,-.26,1.1,.52,1.5,.27,.03,horns(.75,.52),.05)})}
  for(let i=0;i<5;i++){const[a,b]=s>0?[P(i),P(i+1)]:[P(i+1),P(i)],y=(K.gnd(...a)+K.gnd(...b))/2+.1;for(const[p,q]of[[a,b],[b,a]])K.on(p,q,y,l=>{K.box(GRAN2,.3,-.4,-.3,l-.3,.35,.3,'b');K.box(GRAN2,.3,.35,-.22,l-.3,.52,.22,'b');K.relief(BR,.36,.62,l-.72,2.05,.0,.17,(u,v)=>{const w=l-.72,arch=1.72+.25*Math.exp(-(((u-w/2)/(w*.32))**4));if(v>arch)return -1;const e=Math.min(u,w-u,v,arch-v);if(e<.09)return .75;const f=figures(1.55,i*3+s*5+9)(u+i*7.3,v-.12);return f>.02?f:(sin(u*9+i)*sin(v*8+u*3)>.55?-1:.12)},.072)})}}
 // ---- flags, tubs, lamps
 for(const s of[-1,1])for(let i=0;i<4;i++){const x=s*(25+i*2.6),z=-9-i*3.2;K.flag(x,K.gnd(x,z),z,9.5,i%2?'#1aa6c4':'#e8c33a',{a:.5})}
 for(const a of[.35,.95,PI-.35,PI-.95])tub(K,cos(a)*15.6,.62,sin(a)*15.6);
 for(const[x,z]of[[-29.5,.5],[29.5,.5],[-31,-14],[31,-14]]){const y=K.gnd(x,z)+.1,m=DARKF;K.lathe(GRAN2,x,z,[[.55,y-.3],[.55,y+.25],[.35,y+.35]],10);K.bar(m,[x,y,z],[x,y+5.2,z],.07,8);K.bar(m,[x-.8,y+4.7,z],[x+.8,y+4.7,z],.03,5);K.horn(m,x,y+4.15,.8,.5,z,.02);for(const t of[-.8,.8]){K.lathe(m,x+t,z,[[.05,y+4.75],[.26,y+5.05]],10);K.cb(mat('plaster','#f1ede0','lamp'),x+t,y+5.03,z,.36,.03,.36)}K.ball(mat('plaster','#f1ede0','lamp'),x,y+5.4,z,.2,10)}
 // ---- the two big basins north of it
 for(const P of[[[-73.5,-27.4],[-9.9,-27.1],[-9.8,-77.2],[-20.3,-77.2]],[[75.4,-26.2],[21.8,-76.6],[12,-76.6],[11.8,-26.5]]]){const s=P[0][0]<0?-1:1,cut=(Q,z,k)=>{/* the part of a ring on one side of a line */const o=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],u=(a[1]-z)*k,v=(b[1]-z)*k;if(u>=0)o.push(a);if(u*v<0){const t=u/(u-v);o.push([a[0]+(b[0]-a[0])*t,z])}}return o};
  // as repaired in 2025 and 2026: a long pool on the level of the square, ten cups with a wall of jets, terraces of grey slabs, two lower pools behind walls of brown stone
  const X=Q=>[Math.min(...Q.map(p=>p[0])),Math.max(...Q.map(p=>p[0]))],piece=(a,b)=>cut(cut(P,a,-1),b,1),yT=K.gnd(s*40,-27)+.05,yL=K.gnd(s*14,-72)+.05,yM=yL+.45;
  for(const[a,b,y,m]of[[-26.5,-43,yT,SLAB],[-55,-64.5,yM,ROCK],[-66,-77.1,yL,ROCK]])K.basin(m,ring(piece(a,b)),y,{h:.42,w:.45,water:.26,deep:2.6});
  for(let k=0;k<4;k++){const Q=piece(-43-k*3,-46-k*3);K.prism(k%2?SLAB2:SLAB,ring(Q),yL-1.5,yT+.3-(yT-yM-.1)*(k+1)/4.4)}K.prism(ROCK,ring(piece(-64.5,-66)),yL-1.5,yM+.2);
  for(let k=0;k<10;k++){const x=s*(17.9+k*2.95),y=yT+.1;K.basin(GRAN2,ring([[x-1.35,-42.4],[x+1.35,-42.4],[x+1.35,-37],[x,-35.4],[x-1.35,-37]]),y,{h:.75,w:.22,water:.62,deep:.6});K.jet(x,y+.6,-39.6,5.2+1.4*sin(k*1.7),.75)}
  for(let k=0;k<6;k++){const x=s*(20+k*4.6),z=k%2?-49.6:-46.6;K.at(x,yT-.35-(k%2?.45:0),z,PI/4,()=>K.cb(GRAN2,0,-.6,0,1.7,1,1.7));K.jet(x,yT+.1-(k%2?.45:0),z,2.6,.25)}
  for(const[a,b]of[[-55,-64.5],[-66,-77]]){const[x0,x1]=X(piece(a,b));for(let x=x0+3;x<x1-2;x+=8.5)K.jet(x,(a>-60?yM:yL)+.26,(a+b)/2,2.2,.3)}void s}
 void g0})}

// ================= residential towers of 14 storeys: blank concrete shafts, bands of white loggias, a billboard on the roof
const WHITE=mat('panel','#cfccc4'),SHAFT=mat('concrete','#b7b2a8'),PANEL=mat('panel','#d9d7d1'),GREY=mat('panel','#a9a69e');
function tower(K,P0,faces){const P=ring(P0),FL=14,h0=4.4,fh=2.86,y1=h0+FL*fh,top=y1+1.5,R=K.R;K.prism(mat('granite','#6f6b66'),grow(P,.12),-4,.7);
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hypot(b[0]-a[0],b[1]-a[1]),f=l<3?['s']:faces(i,l);
  // ground floor: shops with wide glass
  K.wall(GREY,a,b,0,h0,l>4?K.bays(.4,l-.4,3.6,()=>({y:.6,w:2.7,h:2.7,d:.35,st:{m:DARKF,g:GL,cols:3,rows:[.8]}})):[]);K.on(a,b,h0,()=>K.box(CONC,0,-.35,0,l,0,.45,'k'));
  const w=f.map(c=>c==='s'?1:c==='S'?2.1:c==='w'?1.35:1.9),sum=w.reduce((p,c)=>p+c,0);let x=0;K.on(a,b,h0,()=>{f.forEach((c,k)=>{const u=x,v=x+=l*w[k]/sum;
    if(c==='s'||c==='S'){const o=c==='S'?.35:.0;K.box(SHAFT,u,0,-.3,v,top-h0,o,'b');if(c==='S'&&K.q)for(let j=1;j<FL;j++)K.box(mat('concrete','#98948b'),u,j*fh-.03,o-.01,v,j*fh+.01,o+.004,'kblr');return}
    if(c==='w'){for(let j=0;j<FL;j++){const yy=j*fh,W=v-u-.5;K.quad(PANEL,[u,yy,0],[v,yy,0],[v,yy+.85,0],[u,yy+.85,0]);K.quad(PANEL,[u,yy+2.4,0],[v,yy+2.4,0],[v,yy+fh,0],[u,yy+fh,0]);for(const[p,q]of[[u,u+.25],[v-.25,v]])K.quad(PANEL,[p,yy+.85,0],[q,yy+.85,0],[q,yy+2.4,0],[p,yy+2.4,0]);K.sash(u+.25,yy+.85,W,1.55,.16,{m:R()<.6?PVC:mat('wood','#7b6048'),g:GL,cols:W>1.6?3:2,rows:[],fw:.07});if(K.q){K.quad(PANEL,[u+.25,yy+.85,0],[v-.25,yy+.85,0],[v-.25,yy+.85,-.16],[u+.25,yy+.85,-.16]);K.quad(PANEL,[u+.25,yy+2.4,-.16],[v-.25,yy+2.4,-.16],[v-.25,yy+2.4,0],[u+.25,yy+2.4,0]);K.box(CONC,u,yy-.02,0,v,yy+.02,.02,'k')}if(R()<.3)K.cond(u+.2,yy+.15,0)}K.quad(PANEL,[u,FL*fh,0],[v,FL*fh,0],[v,top-h0,0],[u,top-h0,0]);return}
    for(let j=0;j<FL;j++)loggia(K,u+.06,j*fh+.12,v-u-.12,fh-.12,{d:1.25,o:.42,wall:PANEL,par:WHITE,ph:1.12,glazed:pick(R)});for(let j=0;j<=FL;j++)K.box(CONC,u,j*fh-.02,-1.2,v,j*fh+.12,.42,K.q?'k':'klr');K.quad(PANEL,[u,FL*fh+.1,.2],[v,FL*fh+.1,.2],[v,top-h0,.2],[u,top-h0,.2]);for(const e of[u,v])K.box(WHITE,e-.06,0,-1.2,e+.06,FL*fh+.1,.36,'kb')})})}
 flatRoof(K,P,top-.6,{h:.6});
 // the frame of the billboard: an octagon of steel
 const c=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]),y=top-.6,S=mat('metal','#5d5f61');K.cb(GREY,c[0],y,c[1],8,2.6,6);const O=(r,q)=>circle(c[0],c[1],r,8,PI/8).map(p=>[c[0]+(p[0]-c[0])*1.35,c[1]+(p[1]-c[1])*q]),B=O(8.4,1);for(const p of O(5,1)){K.bar(S,[p[0],y,p[1]],[p[0],y+4.5,p[1]],.09,5)}if(K.q)B.forEach((p,i)=>{const q=B[(i+1)%8],r=O(5,1)[i];K.bar(S,[p[0],y+4.4,p[1]],[r[0],y+.6,r[1]],.06,5);K.bar(S,[r[0],y+2.4,r[1]],[p[0],y+4.4,p[1]],.06,5);K.bar(S,[p[0],y+4.3,p[1]],[q[0],y+4.3,q[1]],.08,5)});
 // the boards are gone since 2026, the bare ring of steel is left
 B.forEach((p,i)=>{const q=B[(i+1)%8];for(const h of[6.1,7.9,9.6])K.bar(S,[p[0],y+h,p[1]],[q[0],y+h,q[1]],.09,5);for(let k=0;k<4;k++){const u=k/4,x=p[0]+(q[0]-p[0])*u,z=p[1]+(q[1]-p[1])*u;K.bar(S,[x,y+4.3,z],[x,y+9.6,z],k?.05:.1,5)}K.bar(S,[p[0],y+9.6,p[1]],[c[0],y+7,c[1]],.05,4)});K.bar(S,[c[0]+3,y+9,c[1]],[c[0]+3,y+15,c[1]],.05,5)}
const tw=(l)=>l>24?['s','b','b','w','b','b','w','b','b','s']:l>16?['b','b','S']:l>11?['b','S','b']:l>7?['b','w']:['w'];
export const towerW=K=>K.at(0,0,0,A5,()=>K.at(47,0,115,0,()=>tower(K,[[-68.8,-100.2],[-66.3,-100.1],[-66.1,-116.9],[-58.2,-116.7],[-58.2,-121],[-54.2,-125.2],[-50.2,-129.3],[-46.3,-132.8],[-25,-131.6],[-25.5,-117.9],[-46.9,-97.7],[-66.4,-97.7]],(i,l)=>tw(l))));
export const towerE=K=>K.at(0,0,0,A5,()=>K.at(-47,0,115,0,()=>tower(K,[[47.8,-97.8],[26.5,-113.8],[26.4,-130.9],[48.7,-131],[52.5,-129],[56.8,-125.1],[60.9,-121.3],[60.9,-114.7],[62.5,-111.1],[68,-111],[67.7,-97.6]],(i,l)=>tw(l))));

// ================= the white arcades: four storeys of narrow fins, a heavy cornice with a row of blocks, a patterned screen on the corner
const AW=mat('travertine','#e3e1da'),TEAL=mat('plaster','#3f8f8b','glass');
function arcade(K,P0,front){const P=ring(P0),h0=4.6,fh=3.65,FL=3,y1=h0+FL*fh,top=y1+2.6,stw={m:DARKF,g:GL,cols:1,rows:[.35],fw:.05,fd:.08};K.prism(mat('granite','#77736d'),grow(P,.1),-5,.5);
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)continue;const sh=front(a,b)&&l>6;
  if(!sh){const o=l>5?K.bays(.4,l-.4,3.4,()=>[1,2,3].map(j=>({y:h0-3.6+j*fh-1.6+.6,w:1.7,h:2,st:{m:PVC,g:GL,cols:2}}))):[];K.wall(AW,a,b,0,top,o);continue}
  // recessed ground floor of glass behind square columns
  K.on(a,b,0,()=>{const n=round(l/4.8);K.quad(GL,[0,.4,-2.6],[l,.4,-2.6],[l,h0,-2.6],[0,h0,-2.6]);if(K.q)for(let k=0;k<=l/1.6;k++)K.box(DARKF,k*1.6-.04,.4,-2.6,k*1.6+.04,h0,-2.5,'kbt');K.quad(mat('paving','#8c8880'),[0,.42,0],[l,.42,0],[l,.42,-2.6],[0,.42,-2.6]);K.quad(AW,[0,h0,-2.6],[l,h0,-2.6],[l,h0,0],[0,h0,0]);for(let k=0;k<=n;k++)K.cb(AW,Math.min(l-.3,Math.max(.3,l*k/n)),0,-.35,.6,h0,.6);
   const nb=max(1,round(l/1.75)),bw=l/nb;for(let k=0;k<nb;k++){const x=k*bw+.29,w=bw-.58;for(let j=0;j<FL;j++){const y=h0+.55+j*fh;K.sash(x,y+1.05,w,fh-1.05,.35,stw);K.quad(j===2?TEAL:GL,[x,y,-.35],[x+w,y,-.35],[x+w,y+1.05,-.35],[x,y+1.05,-.35])}}
   for(let k=0;k<=nb;k++)K.box(AW,max(0,k*bw-.29),h0+.1,-.4,Math.min(l,k*bw+.29),y1+.4,.42,'kb');K.box(AW,0,h0-.1,-.4,l,h0+.55,.3,'k');
   K.box(AW,0,y1+.35,-.4,l,y1+1.5,.5,'k');K.box(AW,0,y1+1.5,-.4,l,top,.8,'k');if(K.q)for(let k=0;k<nb*2;k++)K.box(DARKF,(k+.25)*bw/2,y1+1.12,.5,(k+.7)*bw/2,y1+1.34,.53,'k');for(let k=0;k<nb;k++)K.box(AW,(k+.3)*bw,y1+.95,.5,(k+.7)*bw,y1+1.5,.74,'kt')})}
 flatRoof(K,P,top-.4,{h:.4})}
/** the band over the cornice since 2023: blue with a pale ornament at the corners, along the square words of Abai in blue on white */
const BAND=mat('plaster','#1f8fa8'),ORN=mat('plaster','#cfe3e6');
function band(K,a,b,y,h,t=''){K.on(a,b,y,l=>{K.box(AW,0,0,-.5,l,h,0,'b');for(const[u,v]of t?[[0,9],[l-9,l]]:[[0,l]]){K.quad(BAND,[u,.1,.03],[v,.1,.03],[v,h-.1,.03],[u,h-.1,.03]);if(K.q)for(let x=u+.9;x<v-.8;x+=1.5)for(const g of[-1,1])K.poly3(ORN,[[x-.55,h/2,.05],[x,h/2+g*.75,.05],[x,h/2+g*.42,.05]].slice(0,3).sort((p,q)=>g*(p[0]-q[0]))),K.poly3(ORN,[[x+.55,h/2,.05],[x,h/2+g*.42,.05],[x,h/2+g*.75,.05]].sort((p,q)=>g*(p[0]-q[0])))}if(t)word(K,BAND,t,l/2,h*.24,1.55,{z:.03,d:.04,align:.5})})}
export const arcE=K=>K.at(0,0,0,A5,()=>{const s=(x,z)=>[x-145,z+55];arcade(K,[[242.7,-45.5],[242.7,-47.5],[252.5,-47.1],[252,-26.4],[109.8,-27.6],[109.1,-23.9],[102.8,-23.9],[47.6,-79.8],[47.8,-97.7],[67.7,-97.6],[117.2,-46.9],[143,-46.6],[143.7,-74.9],[180.6,-74.4],[180.6,-46.2]].map(p=>s(...p)),(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1];return Math.abs(dx)>30&&dz*dx>-1&&dx<0||hypot(dx,dz)>60&&dx<0});band(K,s(102.8,-23.9),s(76,-51),18.3,3);band(K,s(252,-26.4),s(109.8,-27.6),18.3,3,'СЧАСТЬЕ ТВОЕ - ЭТО ЛИШЬ НЕРАЗЛУЧНЫЕ РАЗУМ И ТРУД  АБАЙ')});
export const arcW=K=>K.at(0,0,0,A5,()=>{const s=(x,z)=>[x+145,z+55];arcade(K,[[-108.1,-28.4],[-97.7,-28.2],[-46.6,-79.4],[-46.9,-97.7],[-66.4,-97.7],[-70.4,-101.7],[-87.6,-78.5],[-117.6,-46.3],[-215,-46.9],[-214.6,-82.6],[-235.5,-82.9],[-235.8,-48.7],[-242.7,-48.8],[-243.4,-27.8],[-109.6,-26.7]].map(p=>s(...p)),(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1];return hypot(dx,dz)>60&&dx<0});band(K,s(-72,-54),s(-97.7,-28.2),18.3,3);band(K,s(-109.6,-26.7),s(-243.4,-27.8),18.3,3,'ӨЗІҢЕ СЕН ӨЗІҢДІ АЛЫП ШЫҒАР ЕҢБЕГІҢ МЕН АҚЫЛЫҢ ЕКІ ЖАҚТАП  АБАЙ')});

// ================= the city hall (1980): pale stone, seven rows of windows between flat pillars, blind towers at the ends
const ST=mat('travertine','#c3b498'),PI_=mat('travertine','#dcd8cc'),DW=mat('metal','#4a463f','solid',.3),PA=mat('panel','#c9c3b5');
export function akimat(K){K.at(0,0,0,A5,()=>{const H=24.6,win={m:DW,g:GL,cols:2,rows:[.3],fw:.07};
 // low steps, plinth
 K.prism(mat('granite','#8a7e74'),rect(-62,0,62,81),-6,.9);
 // the front between the towers
 const X0=-51.6,X1=51.1,base=1,fh=3.12;const seg=(a,b,n)=>{const w=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*w;for(let j=0;j<7;j++){const y=base+.35+j*fh;K.sash(x+.55,y+1.0,w-1.1,1.95,-0,win);if(K.q)K.box(PA,x+.55,y+.0,0,x+w-.55,y+1,.05,'klr')}}for(let i=0;i<=n;i++){const x=a+i*w;K.box(PI_,x-.42,base,0,x+.42,H-1.9,.85,'kb')}K.quad(PA,[a,base,.0],[b,base,.0],[b,base+.35,.0],[a,base+.35,.0]);K.quad(PA,[a,base+.35+7*fh-.17,.0],[b,base+.35+7*fh-.17,.0],[b,H-1.9,.0],[a,H-1.9,.0])};
 // the front looks north: seen from outside, left is east (+x)
 K.on([X0,2],[X1,2],0,l=>{seg(0,39.8,10);seg(l-39.8,l,10);const a=39.8,b=l-39.8,w=(b-a)/3;for(let i=0;i<3;i++)for(let j=0;j<7;j++){const x=a+i*w,y=base+.35+j*fh;if(j<1)continue;K.sash(x+.95,y+.9,w-1.9,2.1,-.35,win);K.box(PI_,x+.0,y,.3,x+.95,y+fh,.42,'kbt');K.box(PI_,x+w-.95,y,.3,x+w,y+fh,.42,'kbt');K.box(PI_,x+.95,y-.15,.3,x+w-.95,y+.9,.42,'k')}for(let i=0;i<=3;i++)K.box(PI_,a+i*w-.5,base,0,a+i*w+.5,H-1.9,1.25,'kb');
  // the entrance under a slab
  K.box(PI_,a-1,4.2,0,b+1,4.9,4.4,'k');for(const x of[a-.4,b-.6])K.box(PI_,x,0,3.4,x+1,4.2,4.2,'b');for(let i=0;i<3;i++)K.sash(a+i*w+.8,1,w-1.6,3.1,-.4,{m:DW,g:GL,cols:2,rows:[.75],door:true,fw:.1});
  // attic: a heavy band with a carved frieze, higher in the middle, a round plate where the arms hang
  K.box(ST,-.6,H-1.9,-1,l+.6,H+1.4,1.6,'k');K.relief(mat('travertine','#bfae92'),.2,H-1.3,l-.4,1.5,1.6,.12,horns(1.5,1.9),.12);K.box(ST,a-2.5,H+1.4,-1,b+2.5,H+3.2,1.9,'k');K.box(ST,a+1.4,H+3.2,-1,b-1.4,H+4.1,1.7,'k');K.at(l/2,H+.35,2,0,()=>K.rot('x',PI/2,()=>K.lathe(mat('metal','#c0a04a','bronze',.6),0,0,[[1.35,-.2],[1.35,.12],[1.1,.2],[0,.26]],28)));
  for(let i=0;i<=20;i++){if(i===10)continue;const x=i<10?39.8*i/10:l-39.8*(20-i)/10;K.box(DARKF,x-.12,H-2.6,.85,x+.12,H-2.1,1.1,'k')}});
 // the blind towers
 for(const[x0,x1]of[[-61.6,-51.6],[51.1,61.4]]){K.prism(ST,rect(x0,.2,x1,81.2),0,H+1,{top:null});K.sweep(ST,rect(x0,.2,x1,81.2),[[0,H+.2],[.25,H+.3],[.25,H+1],[-.4,H+1.05]]);if(K.q)for(const f of[0,1])K.on([x0,.2-.0],[x1,.2],0,l=>{for(let y=1.6;y<H;y+=1.56)K.box(mat('travertine','#a8987e'),0,y,-.02,l,y+.03,.006,'kblr');void f});
  // side windows
  const E=x0<0?[[x0,81.2],[x0,.2]]:[[x1,.2],[x1,81.2]];K.on(...E,0,l=>{for(let k=0;k<20;k++)for(let j=0;j<7;j++)if(k!==0&&k!==19)K.sash(2+k*3.85,2.3+j*fh,2.2,1.8,-.02,win);for(let k=1;k<20;k++)K.box(PI_,2+k*3.85-1,1,0,2+k*3.85-.6,H-1,.4,'kb')})}
 K.flat(mat('bitumen','#6b6a66'),rect(-61.6,.2,61.4,20),H-.4);K.wall(PA,[51.1,19.6],[-51.6,19.6],0,H,K.bays(.5,102,4,()=>[0,1,2,3,4,5,6].map(j=>({y:1.6+j*fh,w:2.4,h:1.8,st:{m:PVC,g:GL,cols:2}}))));
 K.prism(ST,rect(-20.1,19.6,20.6,77.5),0,16);K.prism(ST,rect(-15.3,35.7,15.6,67.4),16,21);K.prism(PA,rect(-45,70,45.4,75.8),0,15);K.flat(mat('bitumen','#6b6a66'),rect(-61.6,20,-51.6,81.2),H-.2);K.flat(mat('bitumen','#6b6a66'),rect(51.1,20,61.4,81.2),H-.2);
 K.flag(0,H+4,8,9,'#1aa6c4');
 for(let i=0;i<9;i++)for(const s of[-1,1])thuja(K,s*(12+i*5),K.gnd(s*(12+i*5),-6)+.1,-6,2.4,.7)})}
