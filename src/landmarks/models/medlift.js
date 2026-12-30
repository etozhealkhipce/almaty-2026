// The lower station of the cable car in the gorge: a stone podium at the bend of the road, the mint green tower that leans out, the oval canopy on slanting columns.
// Outlines © OpenStreetMap contributors, ODbL; shapes and colours after photographs of 2018 and 2019. On the panel of the tower: ridges instead of advertising.
import {mat,ring,grow} from '../kit.js';import {word,pane} from './facade.js';import {juniper,bench,urn} from './yard.js';import {hood,gates,hut,ridges,SILV,STL,DRK,CONC,PAVE} from './lift.js';import {ROPES} from '../ropes.js';import {PODIUM,MO as O} from './medlift-data.js';
const{PI,atan2,hypot,cos,sin,max}=Math;
const MINT=mat('plaster','#8fcaa9'),STN=mat('stone','#cbbd9f'),FRM=mat('plaster','#e6e8e6'),ORG=mat('wood','#a86f38'),RF=mat('corrugated','#6d4033'),GRN=mat('plaster','#4d8a35','leaf'),LET=mat('plaster','#f2efe4'),BLU=mat('plaster','#2456a4'),SKYG=mat('plaster','#7fa6bd','glass',.4);
const w=(K,c=2)=>({m:FRM,g:pane(K),cols:c,fw:.08}),dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
export function medlift(K){const R=ROPES.find(r=>r.id==='medeu'),e=R.ends[0],P=R.P[0],n=R.P[1],Y=K.gnd(e[0]-O[0],e[1]-O[1])+.14+e[2]-4.7,ry=atan2(P[0]-n[0],P[1]-n[1]);
 // ---- podium: rough pale stone, two rows of windows, a railing
 const Q=ring(PODIUM);for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],l=dist(a,b);K.wall(STN,a,b,Y-12,Y,l>9?K.bays(1.5,l-1.5,5,()=>[1.7,5.4].map(v=>({y:12-v-2.1,w:1.9,h:1.9,d:.3,st:w(K)}))):[]);K.on(a,b,Y-.05,()=>K.box(CONC,-.1,0,-.35,l+.1,.22,.12,'b'))}K.flat(PAVE,Q,Y);K.railing(STL,[...grow(Q,-.25),grow(Q,-.25)[0]],Y+.15,{h:1,gap:.5});
 K.at(P[0]-O[0],Y,P[1]-O[1],ry,()=>{hood(K,{r:4.7,z0:-14,z1:6,W:8.8,H:3.6,gap:R.gap});gates(K,10,4);
  // ---- the tower, x = away from the ropes, front (towards the line) leans out and is the highest
  K.at(5.6,0,-19.5,0,()=>{const W=11.6,L=29,h0=16.5,h1=8.6,o=1.8,A=[0,0,0],B=[W,0,0],C=[W,0,L],D=[0,0,L],a=[0,h0,-o],b=[W,h0,-o],c=[W,h1,L],d=[0,h1,L];K.quad(MINT,B,A,a,b);K.quad(MINT,A,D,d,a);K.quad(MINT,C,B,b,c);K.quad(MINT,D,C,c,d);K.quad(mat('metal','#7f8c86'),d,c,b,a);
   K.at(W/2,0,0,PI,()=>K.rot('x',Math.atan(o/h0),()=>{K.box(FRM,-3.7,4.2,.02,3.7,14.6,.12,'k');ridges(K,-3.5,4.4,3.5,14.4,.13,2);word(K,LET,'2260',0,12.2,1.3,{z:.2,d:.03,align:.5})}));
   for(const s of[0,1])K.at(s?W:0,0,0,s?PI/2:-PI/2,()=>{for(let f=0;f<4;f++)for(let i=0;i<5;i++){const u=[2.2,7,10.2,13.4,18.5][i],v=1.6+f*3.3,x=s?-u:u;if(v+1.7>h0-(h0-h1)*(u+2)/L)continue;K.sash(x-(i?1.3:.5),v,i?2.6:1,1.35,-.05,w(K,i?3:1))}});
   K.bar(STL,[2,h0,-1],[2,h0+3,-1],.06,6);
   // the slanting glass on the far side
   K.quad(SKYG,[W+6,0,20],[W+6,0,5],[W,9.5,5],[W,9,20]);K.poly3(SKYG,[[W+6,0,5],[W,0,5],[W,9.5,5]]);K.poly3(SKYG,[[W,0,20],[W+6,0,20],[W,9,20]]);for(let i=0;i<=6;i++)K.bar(FRM,[W+6.05,0,5+i*2.5],[W+.05,9.5-i*.083,5+i*2.5],.06,4);for(let i=1;i<5;i++)K.bar(FRM,[W+6.05-i*1.2,i*1.9,5],[W+6.05-i*1.2,i*1.87,20],.05,4)});
  // ---- the oval canopy over the place where people get in
  const cx=-3,cz=14,rx=17,rz=12.5,h=8.4,N=K.q?40:16,E=(k,i)=>{const t=i*2*PI/N;return[cx+cos(t)*rx*k,cz+sin(t)*rz*k]},EL=k=>Array.from({length:N},(_,i)=>E(k,i));K.sweep(SILV,ring(EL(1)),[[-1.6,h-.1],[0,h+.35],[0,h+.75],[-.6,h+1]]);K.flat(mat('metal','#c3c8c8','solid',.3),EL(.965),h+1);K.flat(mat('plaster','#d9dcda'),EL(.9),h-.1,{up:false});
  for(const t of[.35,1.25,2.2,3.5,4.4,5.4]){const p=[cx+cos(t)*rx*.72,cz+sin(t)*rz*.72],q=t<PI?1:1;for(const s of[-.09,.09]){const g=[cx+cos(t+s)*rx*.93*q,cz+sin(t+s)*rz*.93];K.bar(SILV,[p[0],0,p[1]],[g[0],h+.2,g[1]],.28,8)}}
  hut(K,-9,9,.4,3.2,2.4)});
 // ---- on the terrace: ticket offices in a row of small timber gables, the house with the wavy green roof
 const T=(x,z,a,f)=>K.at(x,Y,z,a,f);T(9,-30,.52,()=>{});
 T(17,-4,-.45,()=>{for(let i=0;i<3;i++)K.at(i*4.6-4.6,0,0,0,()=>{K.box(ORG,-2.1,0,-2,2.1,2.8,1.4,'b');K.sash(-1.6,1,3.2,1.3,-1.45,w(K,3));K.poly3(ORG,[[-2.1,2.8,1.4],[2.1,2.8,1.4],[0,4.2,1.4]]);K.at(0,0,0,PI/2,()=>K.hip(RF,-2.4,-2.1,2,2.1,2.8,1.4,{e:.55,gable:true,mg:ORG}));for(const u of[-2,2])K.bar(ORG,[u,0,2.7],[u,2.8,2.7],.08,4)});K.box(BLU,-6.6,2.55,1.5,6.6,3.15,1.65,'');word(K,LET,'КАССА  ·  КАНАТНАЯ ДОРОГА',0,2.68,.36,{z:1.66,d:.02,align:.5})});
 T(-1,-33,.5,()=>{const W=4.4;K.box(ORG,-W,0,-3.6,W,5.6,3.6,'b');for(const s of[0,PI])K.at(0,0,0,s,()=>{for(const u of[-3,-.6,1.8])K.sash(u,3,1.1,1.9,-3.65,{m:DRK,g:pane(K),cols:1,fw:.08});K.sash(-1,.05,2,2.2,-3.65,{m:DRK,g:pane(K),cols:2,fw:.08})});const V=[];for(let i=0;i<20;i++){const t=i*2*PI/20,k=1+.13*sin(t*3+.6);V.push([cos(t)*6.1*k,sin(t)*5*k])}K.prism(GRN,ring(V),5.6,6.3)});
 for(const[x,z]of[[20,8],[22,3],[-6,-44],[-14,-40]])K.at(0,Y-K.gnd(x,z)-.1,0,0,()=>{juniper(K,x,z,1.9,.4)});
 // ---- the stairs down to the car park, cheeks of the same stone
 const S=[[25.2,2],[31,-13.5]];{const[A,B]=S,h=.16,d=.34,dx=A[0]-B[0],dz=A[1]-B[1],l=hypot(dx,dz),tx=dx/l,tz=dz/l,g=(u,z)=>K.gnd(B[0]+tx*u-tz*z,B[1]+tz*u+tx*z)-Y;
let n=16;for(let k=0;k<3;k++)n=max(8,Math.min(40,Math.round(-g(l/2,n*d)/h)));
K.steps(CONC,B,A,Y,n,h,d,{cheek:0});
/* cheeks: sloped top along the flight, the foot follows the lawn under it */
K.on(B,A,Y,()=>{const c=.5,t=z=>.12-h*z/d,N=n*2;for(const[x0,sg]of[[-c,1],[l,1]]){const x1=x0+c,Z=j=>j*n*d/N,bt=j=>Math.min(g(x0,Z(j)),g(x1,Z(j)),t(Z(j))-.3)-.35;for(let j=0;j<N;j++){const z0=Z(j),z1=Z(j+1),b0=bt(j),b1=bt(j+1);
K.quad(STN,[x0,t(z0),z0],[x0,t(z1),z1],[x1,t(z1),z1],[x1,t(z0),z0]);
for(const[x,o]of[[x0,-1],[x1,1]]){const P=[[x,b0,z0],[x,t(z0),z0],[x,t(z1),z1],[x,b1,z1]];K.quad(STN,...(o>0?P:P.reverse()))}}
const zn=n*d,bn=bt(N);K.quad(STN,[x0,bn,zn],[x1,bn,zn],[x1,t(zn),zn],[x0,t(zn),zn]);K.quad(STN,[x1,bt(0),0],[x0,bt(0),0],[x0,t(0),0],[x1,t(0),0])}})}
 for(const[x,z]of[[10,30],[26,22],[-20,30],[-44,14]]){const y=K.gnd(x,z);K.lathe(FRM,x,z,[[.09,y],[.06,y+5]],8);K.ball(mat('plaster','#f4efe2','lamp'),x,y+5.2,z,.28,10)}void bench;void urn;void max}
/** upper ends of the lifts on the mountain: only the hood and its platform */
export const lifttop=(id,o={})=>K=>{const R=ROPES.find(r=>r.id===id),n=R.P.length,P=R.P[n-1],q=R.P[n-2],e=R.ends[1],ry=atan2(P[0]-q[0],P[1]-q[1]);K.at(0,K.gnd(0,0)+.14,0,ry,()=>{K.box(CONC,-5,-7,-9,5,.02,11,'b');hood(K,{r:e[2],gap:R.gap,low:true,z0:-8,z1:7,W:8,H:2.6,...o});hut(K,-6.5,0,PI/2)})};
