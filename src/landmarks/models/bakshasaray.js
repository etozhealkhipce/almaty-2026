// Bakshasaray, the palace for receptions behind the garden of Atakent: a tall front block with a glazed bow, a long hall behind it, a terrace on a ground floor of brown granite, two stairs.
// Plan: OpenStreetMap (way 208913543 and its parts). Heights and the bow: worked out by fitting a camera to two photographs, give or take .3 m for the front and .5 m for the hall; the 12 m of the map are too low, its shadow is as long as that of the arches.
// Looked at, not copied: Wikimedia Commons "Bakhchisaray palace at Atakent exhibition complex - panoramio" (the front) and "Atakent area" (the hall and the dome from the south-west); a satellite picture for the roofs, the terrace and the paving.
// Not found: any picture of the east side from the ground and of the stairs in the west close by. The hall in the east repeats the west with pilasters, the stairs in the west are a guess after the satellite.
// Frame: u (x) to the east along the front, v (z) to the south, turned by TURN. Height 0 = .14 over the ground in front of the door.
import {mat,ring,grow,rect} from '../kit.js';import {beam,drape,kerb,LED,ASPH} from './yard.js';import {word} from './facade.js';
import {BK,TURN,T,E0,E1,H0,H1,FRONT,HALL,LOW,DECK,LAND,UP,DOWN,FORE,DOOR,LAWNS} from './bakshasaray-data.js';
const{PI,cos,sin,hypot,max,min,round,floor}=Math;
const ST=mat('travertine','#ddd2b8'),ST1=mat('travertine','#d6cbb0','solid',0,1,1),ST2=mat('travertine','#c6baa0'),CUT=mat('travertine','#cbbfa4','solid',0,1,4),GR=mat('granite','#5a4238','solid',.55),GR2=mat('granite','#6b5146','solid',.4),FLOOR=mat('paving','#94614f'),SLAB=mat('granite','#8c7d70','solid',.25),
 BLUE=mat('plaster','#2f6cb0','glass',.7),PANE=mat('plaster','#2b5c96','glass',.5),DARK=mat('plaster','#1d2529','glass',.35),PALE=mat('plaster','#a9c0bb','glass',.35),FRAME=mat('metal','#3a4a5e','solid',.4),BRASS=mat('metal','#a98a4e','bronze',.6),GOLD=mat('metal','#d9a93a','bronze',.95),BLACK=mat('metal','#1d1d20','solid',.4),WHITE=mat('metal','#e3e5e4','solid',.3),
 FELT=mat('bitumen','#66686a'),SHEET=mat('metal','#9fb0bb','solid',.35),DOME=mat('metal','#2467c4','solid',.45),PAVE=mat('paving','#8d8880'),RUG=mat('plaster','#6d1f26'),LETTER=mat('plaster','#e6ecfa','lamp'),HEDGE=mat('plaster','#47612f','leaf');
const PED=1.15;
/** a round body that looks out of a wall: profile [[r, how far out],…], in the frame of the wall */
const boss=(K,m,x,y,z,p,n=12)=>K.at(x,y,z,0,()=>K.rot('x',PI/2,()=>K.lathe(m,0,0,p,n)));
/** column of the front: pedestal, fluted shaft, plain rings for a capital */
function col(K,u,v,r,y0,y1){if(!K.q){K.cb(ST,u,y0,v,r*2.1,y1-y0,r*2.1);return}K.cb(ST,u,y0,v,r*2.75,PED-.16,r*2.75);K.cb(ST,u,y0+PED-.16,v,r*3.05,.16,r*3.05,'');K.column(ST,u,y0+PED,v,r,y1-y0-PED,{cap:'plain',flutes:20,taper:.88,n:18});
 const R=r*.88,b=y1;K.lathe(ST,u,v,[[R,b-1.02],[R*1.12,b-.97],[R*1.12,b-.88],[R*1.01,b-.82],[R*1.01,b-.5],[R*1.14,b-.44],[R*1.14,b-.36],[R*1.32,b-.16],[R*1.36,b-.1],[R*1.36,b]],18,{sm:true})}
/** balusters between posts with a ball on top along [u,y,v] points, level or on a stair. cut: ends without a post */
function rails(K,P,{gap=3.5,skip0=false,skip1=false}={}){for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],l=hypot(b[0]-a[0],b[2]-a[2]);if(l<.05)continue;const at=t=>a.map((v,j)=>v+(b[j]-v)*t),k=max(1,round(l/gap)),up=(p,h)=>[p[0],p[1]+h,p[2]];beam(K,ST,up(a,.08),up(b,.08),.3,.16);beam(K,ST,up(a,1),up(b,1),.36,.16);if(K.q){/* seen from below */const ex=(b[2]-a[2])/l*.18,ez=-(b[0]-a[0])/l*.18,f=(p,s)=>[p[0]+ex*s,p[1]+.92,p[2]+ez*s];K.quad(ST,f(a,-1),f(a,1),f(b,1),f(b,-1))}
  for(let j=0;j<=k;j++){if(j===0&&(i||skip0)||j===k&&i===P.length-2&&skip1)continue;const p=at(j/k);K.cb(ST,p[0],p[1],p[2],.44,1.2,.44);K.cb(ST2,p[0],p[1]+1.2,p[2],.56,.1,.56,'');K.ball(ST,p[0],p[1]+1.46,p[2],.17,10)}
  if(K.q)for(let j=0;j<k;j++){const n=max(1,round((l/k-.5)/.31));for(let q=0;q<n;q++){const p=at((j+(.25+(l/k-.5)*(q+.5)/n)/(l/k))/k),y=p[1];K.lathe(ST,p[0],p[2],[[.05,y+.16],[.1,y+.36],[.045,y+.68],[.07,y+.92]],6,{sm:true})}}}}
/** a flight that goes down along +z from its upper edge x 0…w; closed sides down to y1 */
function flight(K,u,y,v,ry,w,n,h,d,deep=.6){K.at(u,y,v,ry,()=>{const L=(n-1)*d,D=-(n-1)*h,B=-n*h-deep;if(K.q)for(let i=0;i<n;i++){K.quad(GR2,[0,-h*(i+1),d*i],[w,-h*(i+1),d*i],[w,-h*i,d*i],[0,-h*i,d*i]);if(i<n-1)K.quad(SLAB,[0,-h*(i+1),d*(i+1)],[w,-h*(i+1),d*(i+1)],[w,-h*(i+1),d*i],[0,-h*(i+1),d*i])}else K.quad(SLAB,[0,-n*h,L],[w,-n*h,L],[w,0,0],[0,0,0]);
 K.poly3(GR,[[w,B,L],[w,B,0],[w,0,0],[w,D,L]]);K.poly3(GR,[[0,B,0],[0,B,L],[0,D,L],[0,0,0]])})}
/** entablature round a ring: smooth soffit, a carved band, frieze, blocks, a heavy cornice. y0…y1; deep = how far the soffit goes in */
function crown(K,P,y0,y1,deep){const h=y1-y0,k=h/3.3,y=t=>y0+t*k,o=.63*Math.sqrt(k);if(!K.q){K.sweep(ST,P,[[-deep,y0],[0,y0],[0,y(2.3)],[o,y(2.8)],[o,y1],[-.4,y1]]);return}
 K.sweep(ST,P,[[-deep,y0],[0,y0],[0,y(.1)],[.05,y(.13)]]);K.sweep(CUT,P,[[.05,y(.13)],[.05,y(.42)]]);K.sweep(ST,P,[[.05,y(.42)],[.09,y(.45)],[.09,y(.52)],[0,y(.56)]]);K.sweep(ST1,P,[[0,y(.56)],[0,y(1.85)]]);
 K.sweep(ST,P,[[0,y(1.85)],[.07,y(1.89)],[.07,y(2.3)],[o*.45,y(2.36)],[o*.5,y(2.5)],[o*.8,y(2.62)],[o*.84,y(2.92)],[o,y(3.08)],[o,y(3.24)],[o*.9,y1],[-.45,y1]]);for(let i=0;i<P.length;i++)K.dentils(ST2,P[(i)],P[(i+1)%P.length],y(1.96),{w:.17,h:.3*k,d:.15,gap:.36,z:.07})}
/** arched windows in a wall: grid, fan, disc on the crossbar, frame with a keystone, a band at the spring of the arches. X = middles along the wall */
function windows(K,A,B,y0,y1,X,{w,y,spring,m=ST1,d=.38}){const h=spring+w/2-y,O=X.map(x=>({x:x-w/2,y:y-y0,w,h,arch:true,st:{g:PANE,m:FRAME,cols:3,rows:8,fan:7,fw:.09,mw:.05}}));K.wall(m,A,B,y0,y1,O,{d,mr:ST});if(!K.q)return;
 K.on(A,B,y0,l=>{const t=.34,s=spring-y0;for(const o of O){K.trim(ST,o,t,.1,{sill:true,key:true});boss(K,ST,o.x+w/2,s,-d+.06,[[.4,0],[.4,.1],[.3,.12],[.27,.08],[.12,.08],[.08,.15],[0,.16]],16)}
  const S=[0,...O.flatMap(o=>[o.x-t,o.x+w+t]),l];for(let i=0;i<S.length;i+=2)if(S[i+1]-S[i]>.1){K.box(ST,S[i],s-.06,0,S[i+1],s+.2,.09,'klr');K.box(ST2,S[i],s+.2,0,S[i+1],s+.3,.15,'klr')}
  for(const o of O)for(const x of[o.x-t-.02,o.x+w+t-.18])K.box(ST,x,.05,0,x+.2,s-.06,.06,'kb')})}
/** one bay of the bow: blue panes in brass bars on a flat arc between two columns; door = a pair of golden doors in its middle */
function glazing(K,A,B,y0,y1,{n=6,rows=6,bulge=.36,door=false}){const l=hypot(B[0]-A[0],B[1]-A[1]),o=[(B[1]-A[1])/l,-(B[0]-A[0])/l],P=[];if(!K.q)n=2;for(let i=0;i<=n;i++){const t=i/n,s=4*t*(1-t)*bulge;P.push([A[0]+(B[0]-A[0])*t+o[0]*s,A[1]+(B[1]-A[1])*t+o[1]*s])}
 for(let i=0;i<n;i++)K.on(P[i],P[i+1],y0,w=>{const H=(y1-y0)/rows;if(!K.q){K.quad(BLUE,[0,0,0],[w,0,0],[w,y1-y0,0],[0,y1-y0,0]);return}for(let j=0;j<rows;j++){K.seed=floor(K.R()*255);K.quad(BLUE,[0,H*j,0],[w,H*j,0],[w,H*(j+1),0],[0,H*(j+1),0],[[0,0],[w,0],[w,H],[0,H]]);K.seed=0;K.box(BRASS,0,H*j-.03,0,w,H*j+.03,.06,'klr')}K.box(BRASS,-.035,0,0,.035,y1-y0,.08,'ktb');
  if(door&&(i===n/2-1||i===n/2)){K.box(GOLD,0,0,.02,.12,2.35,.12,'kb');K.box(GOLD,w-.12,0,.02,w,2.35,.12,'kb');K.box(GOLD,0,2.25,.02,w,2.4,.12,'k');K.box(GOLD,.12,0,.02,w-.12,.3,.1,'kb');K.box(BRASS,i===n/2?w-.24:.18,1,.12,i===n/2?w-.18:.24,1.5,.17,'k')}})}
/** the gilded curl on the glass in the middle, one long stroke with a leaf at the bend. Points read off the photograph */
function curl(K,v){const Q=[[.95,8.05],[1.22,7.95],[1.45,7.5],[1.3,6.9],[.95,6.55],[.35,6.36],[-.3,6.7],[-.78,7.5],[-1.12,8.6],[-1.32,9.8],[-1.38,10.8],[-1.24,11.8],[-.8,12.5],[-.25,12.95],[.08,13.4],[.02,13.85],[-.3,14],[-.68,13.75],[-.72,13.4],[-.52,13.25]],P=[];
 for(let i=0;i+1<Q.length;i++){const a=Q[max(0,i-1)],b=Q[i],c=Q[i+1],d=Q[min(Q.length-1,i+2)],n=K.q?4:1;for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);P.push([f(0),f(1)])}}P.push(Q[Q.length-1]);
 const n=P.length;for(let i=0;i+1<n;i++){const r=t=>.055+.085*sin(PI*min(1,max(0,t)))**.7,p=q=>[q[0],q[1],v];K.bar(BLACK,[...p(P[i]).slice(0,2),v+.1],[...p(P[i+1]).slice(0,2),v+.1],r(i/n)*1.45,6,r((i+1)/n)*1.45);K.bar(GOLD,p(P[i]),p(P[i+1]),r(i/n),7,r((i+1)/n))}if(!K.q)return;
 K.ball(GOLD,.95,8.02,v,.16,8);for(const L of[[[-.62,12.55],[-.1,12.95],[.45,13.05],[1.2,12.95],[.8,12.7],[1.25,12.2],[.55,12.25],[.6,11.85],[-.1,12.2]],[[-.3,13.95],[-.15,14.3],[-.5,14.2],[-.95,14.25],[-.8,13.95]]]){const F=L.map(p=>[p[0],p[1],v+.02]);const c=[L.reduce((s,p)=>s+p[0],0)/L.length,L.reduce((s,p)=>s+p[1],0)/L.length,v-.04];for(let i=0;i<F.length;i++){const a=F[i],b=F[(i+1)%F.length];K.poly3(WHITE,[c,a,b]);K.poly3(WHITE,[c,b,a]);K.bar(GOLD,a,b,.05,5)}}}

export function bakshasaray(K){drape(K,ASPH,K.w(FORE),.172,{cell:5});const[[ox,oz]]=K.w([BK]),cs=cos(TURN),sn=sin(TURN),g=(u,v)=>K.gnd(ox+u*cs+v*sn,oz-u*sn+v*cs);K.at(ox,0,oz,TURN,()=>{
 // ---- the front block. Columns stand under the edge of the entablature, the walls lie behind them
 const C=grow(FRONT,-.41),W=grow(FRONT,-.95),G=grow(FRONT,-.62),[a,b,c,d,e,f,h,i]=W,win={w:2.05,y:T+.35,spring:12.2};
 K.prism(ST1,ring([a,b,c,d,e,f,h,i]),-.6,T,{top:null});
 windows(K,a,b,T,E0,[-16.2,-10.2].map(u=>b[0]-u),win);windows(K,e,f,T,E0,[10.2,16.2].map(u=>f[0]-u),win);windows(K,i,a,T,E0,[4.4,12.1].map(v=>v-a[1]),win);windows(K,f,h,T,E0,[4.4,12.1].map(v=>h[1]-v),win);K.wall(ST1,h,i,T,E0,[]);
 for(const[p,q,o]of[[G[1],G[2],{door:true}],[G[2],G[3],{n:6}],[G[3],G[4],{door:true}]])glazing(K,p,q,T+.05,E0,o);curl(K,G[2][1]-.52);
 for(const p of C.slice(0,6))col(K,...p,.45,T,E0);for(const u of[-12.8,12.8])col(K,u,C[0][1],.45,T,E0);for(const p of[C[0],C[5]])for(const v of[8.35,15.26])col(K,p[0],v,.45,T,E0);
 crown(K,FRONT,E0,E1,1.05);K.flat(FELT,grow(FRONT,-.4),E1-.12);
 if(K.q)for(const[A,B]of[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,0]].map(q=>q.map(j=>FRONT[j])))K.on(A,B,E0+1.2,l=>{const n=max(1,round(l/3.2));for(let j=0;j<n;j++)boss(K,ST,l*(j+.5)/n,0,0,[[.36,0],[.36,.06],[.28,.07],[.25,.03],[.13,.03],[.1,.08],[0,.09]],12)});
 // warm lamps on the walls between the windows
 if(K.q)for(const[u,v,s]of[[-13.6,.95,0],[13.6,.95,0],[-7.9,.95,0],[7.9,.95,0]]){K.cb(BLACK,u,T+6.1,v-.12,.14,.34,.16,'');K.cb(LED,u,T+6.04,v-.12,.1,.06,.1,'');void s}
 // the dome
 const D=[.36,5.76],n=K.q?40:12;K.lathe(ST,...D,[[3.62,E1-.2],[3.62,E1+.12],[3.3,E1+.16],[3.3,E1+1.1],[3.5,E1+1.2],[3.5,E1+1.36],[2.95,E1+1.4]],n);const S=[];for(let k=0;k<=(K.q?12:4);k++){const t=PI/2*k/(K.q?12:4);S.push([cos(t)*2.95+1e-3,E1+1.38+sin(t)*2.3])}K.lathe(DOME,...D,S,n,{sm:true});
 if(K.q)for(let k=0;k<12;k++){const t=(k+.5)*PI/6;K.at(D[0]+cos(t)*3.29,E1+.3,D[1]+sin(t)*3.29,PI/2-t,()=>{K.box(DARK,-.28,0,-.02,.28,.62,.03,'k');for(const x of[-.34,.28])K.box(ST2,x,-.04,0,x+.06,.68,.07,'k')})}
 // ---- the hall
 const[HA,HB,HC,HE]=HALL,V=Array.from({length:11},(_,k)=>80.5-6.13*k),hw={w:1.85,y:T+.35,spring:9.9},xw=HA[0]+.95,xe=HB[0]-.45,zs=HC[1]-.45;
 K.prism(ST1,rect(xw,14,xe,zs),-.6,T,{top:null});windows(K,[xw,zs],[xw,14.6],T,H0,V.map(v=>v-14.6),hw);windows(K,[xe,14.6],[xe,zs],T,H0,V.map(v=>zs-v),hw);K.wall(ST1,[xe,zs],[xw,zs],T,H0,[]);
 for(let k=0;k<12;k++){const v=83.89-6.13*k;col(K,HA[0]+.41,k===11?16.75:v,.42,T,H0);K.box(ST,xe,T-.8,v-.45,xe+.4,H0,v+.45,'lb')}
 crown(K,[HA,HB,HC,HE],H0,H1,1.05);{const x0=HA[0]+.2,x1=HB[0]-.2,z0=14.8,z1=HC[1]-.2,m=(x0+x1)/2,y=H1-.1,t=y+1.05;K.quad(SHEET,[x0,y,z0],[x0,y,z1],[m,t,z1-3],[m,t,z0]);K.quad(SHEET,[x1,y,z1],[x1,y,z0],[m,t,z0],[m,t,z1-3]);K.poly3(SHEET,[[x0,y,z1],[x1,y,z1],[m,t,z1-3]]);if(K.q){for(let z=18;z<81;z+=3)for(const[p,q]of[[x0,m],[m,x1]])K.bar(WHITE,[p,p===m?t:y,z],[q,q===m?t:y,z],.03,3);K.box(WHITE,-6,y+.4,22,-4.6,y+1.7,23.4,'b')}}
 // blind arches between pilasters on the south wall, over the low annex
 K.on([xe,zs],[xw,zs],T,l=>{const c0=-xw+.2,X=[-9.3,-4.65,0,4.65,9.3];for(const u of[-11.65,-6.98,-2.33,2.33,6.98,11.65,13.3-.2,-12.2]){const x=u+c0;if(x<.4||x>l-.4)continue;K.box(ST,x-.42,1,0,x+.42,H0-T,.36,'kbt')}if(K.q)for(const u of X){const x=u+c0,o={x:x-1.35,y:1.5,w:2.7,h:9.9-T+1.35-1.5,arch:true};K.trim(ST,o,.34,.12,{sill:false,key:true});K.box(ST2,x-1.8,9.9-T-.1,0,x-1.35,9.9-T+.1,.17,'k');K.box(ST2,x+1.35,9.9-T-.1,0,x+1.8,9.9-T+.1,.17,'k')}});
 // ---- the low annexes: small windows and a cornice of their own; the one next to the front has a roof of glass
 for(const[x0,z0,x1,z1,y,glass]of LOW){const P=rect(x0,z0,x1,z1),E=P.map((p,k)=>[p,P[(k+1)%4]]);if(glass){for(const[A,B]of E.slice(0,3))K.wall(PALE,A,B,-.6,y,[]);K.flat(PALE,P,y);if(K.q){for(let z=z0;z<=z1;z+=1.53)K.box(WHITE,x0,y-.05,z-.04,x1+.05,y+.08,z+.04,'b');for(let x=x0;x<=x1+.1;x+=1.5)K.box(WHITE,x-.04,y-.05,z0,x+.04,y+.08,z1,'b');for(let z=z0;z<=z1;z+=1.53)K.box(WHITE,x1,-.3,z-.04,x1+.07,y,z+.04,'l')}continue}
  E.forEach(([A,B],k)=>{const l=hypot(B[0]-A[0],B[1]-A[1]),q=g((A[0]+B[0])/2,(A[1]+B[1])/2)+.14,O=k===3||l<5?[]:K.bays(.8,l-.8,3.6,()=>({y:q+1.1+.6,w:1.3,h:1.5,st:{g:DARK,m:WHITE,cols:2,rows:[.68],fw:.07}}));K.wall(ST1,A,B,-.6,y-.5,O,{d:.16});if(K.q)K.on(A,B,-.6,()=>{for(const o of O)K.trim(ST,o,.14,.05)})});K.sweep(ST,P,[[0,y-.5],[.08,y-.46],[.08,y-.3],[.3,y-.16],[.34,y],[-.3,y]]);K.flat(FELT,grow(P,-.25),y-.06);if(K.q&&x1>25)for(const[u,v]of[[17,66],[21.5,68],[18,74],[22,79]])K.cb(WHITE,u,y-.05,v,1.9,.9,1.1)}
 // ---- the terrace: a ground floor of polished granite, a moulding, balusters; the middle is open over the door
 K.flat(SLAB,ring(DECK.slice(0,14).concat([[-12,17],[-23.7,16.6]])),T);K.flat(FLOOR,ring([[-12,17],[-12,84],...DECK.slice(15).filter(p=>p[1]>16)]),T-.004);
 const N=DECK.length,edge=k=>[DECK[k],DECK[(k+1)%N]];for(let k=0;k<N;k++){if(k===1||k===6||k>=2&&k<=5||k===13)continue;const[A,B]=edge(k),l=hypot(B[0]-A[0],B[1]-A[1]);if(k===N-1){K.wall(GR,A,B,-.6,3.5,K.bays(.6,l-.6,5.9,()=>({y:1.05,w:2.5,h:2.65,arch:true,st:{g:DARK,m:ST,cols:3,rows:[.5],fan:4,fw:.12}})),{d:.3});if(K.q)K.on(A,B,-.6,()=>{for(const o of K.bays(.6,l-.6,5.9,()=>({y:1.05,w:2.5,h:2.65,arch:true})))K.trim(ST,o,.22,.07)})}else K.wall(GR,A,B,-.6,3.5,[])}
 K.cb(GR,19.68,-.6,15.1,1.5,T+.6,1.2);// a pier under the last column, the terrace ends before it
 const line=[...DECK.slice(14),DECK[0],DECK[1]],EAST=DECK.slice(7,13),mold=[[0,3.5],[.1,3.55],[.1,3.7],[.2,3.77],[.2,T],[-.3,T]];K.sweep(ST,line,mold);K.sweep(ST,EAST,mold);
 // rails: the west line has gaps where the two flights leave the half-round landing
 const y3=P=>P.map(p=>[p[0],T,p[1]]),ins=P=>{const L=P.map((p,k)=>{const q=P[max(0,k-1)],r=P[min(P.length-1,k+1)],dx=r[0]-q[0],dz=r[1]-q[1],w=hypot(dx,dz)||1;return[p[0]-dz/w*.24,p[1]+dx/w*.24]});return L};
 rails(K,y3(ins(DECK.slice(14,16))),{skip0:true});rails(K,y3(ins([DECK[15],DECK[16]])),{skip0:true});rails(K,y3(ins(DECK.slice(17,23))),{gap:4});rails(K,y3(ins([DECK[23],DECK[24]])),{skip1:true});rails(K,y3(ins([...DECK.slice(24),DECK[0]])));rails(K,y3(ins([DECK[0],DECK[1]])),{skip0:true});rails(K,y3(ins(EAST)));
 // the balcony over the door: a fascia of granite with the name on it, posts, a dark glazed entrance behind them
 const F=DECK.slice(2,7);K.sweep(GR,F,[[-.35,2.95],[0,2.95],[0,3.62],[.1,3.68],[.1,T],[-.3,T]]);K.flat(GR2,ring([...F,[5.3,-2.4],[-5.3,-2.4]]),2.95,{up:false});rails(K,y3(ins(F)),{gap:3});
 for(const u of[-4.95,-1.75,1.75,4.95])K.cb(GR,u,-.3,-6.85+(Math.abs(u)>4?.25:-.2),.46,3.3,.46);K.wall(DARK,[-5.3,-3.8],[5.3,-3.8],-.3,2.95,[]);for(const x of[-5.3,5.3])K.box(GR,x-.06,-.4,-7,x+.06,2.95,-2.4,'btk');
 if(K.q){for(let k=0;k<=8;k++)K.box(FRAME,-5.3+k*1.325-.05,-.1,-3.92,-5.3+k*1.325+.05,2.95,-3.8,'fb');K.box(FRAME,-5.3,2.2,-3.9,5.3,2.32,-3.8,'f');for(const u of[-3.4,0,3.4])K.cb(LED,u,2.91,-5.4,.5,.04,.5,'t')}
 K.on(F[1],F[3],0,l=>{word(K,LETTER,'БАҚШАСАРАЙ',l/2,3.02,.5,{z:.2,d:.08,align:.5});if(K.q)for(const s of[-1,1]){const p=[[2.45,3.1],[2.75,3.02],[2.95,3.2],[2.85,3.45],[2.65,3.42],[2.7,3.28]];for(let k=0;k+1<p.length;k++)K.bar(GOLD,[l/2+s*p[k][0],p[k][1],.24],[l/2+s*p[k+1][0],p[k+1][1],.24],.035,5)}});
 // ---- the two stairs of the front
 const hy=(T-1.352)/UP.n,L0=T-UP.n*hy;for(const s of[-1,1]){const q=(u,v)=>[-s*u,v],y=g(...q(-14.6,-13.9))+.14,n=max(6,round((L0-y)/.153)),h1=(L0-y)/n,P=ring(LAND.map(p=>q(...p)));
  s<0?flight(K,5.3,T,-4.5,PI/2,2.6,UP.n,hy,UP.d,1.7):flight(K,-5.3,T,-7.1,-PI/2,2.6,UP.n,hy,UP.d,1.7);K.prism(GR,P,-.8,L0,{top:SLAB});flight(K,s<0?15.9:-13.4,L0,-10.9,PI,2.5,n,h1,DOWN.d);
  // behind the flight a bed on the level of the landing
  const X=[q(-5.3,0)[0],q(-15.9,0)[0]].sort((A,B)=>A-B);K.box(GR,X[0],-.8,-4.5,X[1],L0-.1,-2.4,'bk');K.box(HEDGE,X[0]+.25,L0-.1,-4.3,X[1]-.25,L0+.55,-2.6,'b');
  const f1=-10.9-n*DOWN.d+.1,r=(u,yy,v)=>[-s*u,yy,v];rails(K,[r(-5.55,T,-6.95),r(-10.05,L0,-6.95),r(-13.62,L0,-10.75)],{gap:9,skip0:true});rails(K,[r(-13.62,L0,-10.95),r(-13.62,y,f1)],{gap:9,skip0:true});rails(K,[r(-15.7,L0,-4.6),r(-15.7,L0,-10.75)],{gap:3.2});rails(K,[r(-15.7,L0,-10.95),r(-15.7,y,f1)],{gap:9,skip0:true})}
 // ---- pavers in front of the door, two small lawns with a white kerb
 const lay=P=>P.map(([u,v])=>[ox+u*cs+v*sn,oz-u*sn+v*cs]);K.M_=K.M;K.M=[1,0,0,0,0,1,0,0,0,0,1,0];drape(K,PAVE,lay(DOOR),.184,{cell:5});drape(K,RUG,lay([[-1.5,-7.9],[1.5,-7.9],[1.5,-3.8],[-1.5,-3.8]]),.2,{cell:2});for(const P of LAWNS)kerb(K,lay(P),{m:WHITE,closed:true,up:.12});K.M=K.M_;
 // ---- two narrower flights along the west terrace
 for(const s of[-1,1]){const v=s<0?51:56,y=g(-20.9,v+s*4.5)+.14,n=max(4,round((T-y)/.155)),h1=(T-y)/n;s<0?flight(K,-19.8,T,v,PI,2.1,n,h1,.3):flight(K,-21.9,T,v,0,2.1,n,h1,.3);rails(K,[[-21.7,T,v+s*.05],[-21.7,y,v+s*(n*.3-.1)]],{gap:9,skip0:true})}
 })}
