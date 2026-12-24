// Elif Garden: five towers of twelve storeys on low shop floors at the corner of Satpaev and Rozybakiev streets, with the yard between them.
// Outlines: © OpenStreetMap contributors, ODbL; the rhythm of the faces, colours, frames, roofs and the yard after photographs.
import {mat,ring,rnd} from '../kit.js';import {DARKF,CONC,vents} from '../parts.js';import {strip,basket,win,len,word,wide,drip,glow,under,FR,SHOP,LAMP,STEEL,SILL} from './facade.js';import * as Y from './yard.js';import {EG,RY,T,S,AREA,LAMPS} from './elif-data.js';
const{PI,cos,sin,max,min,round,floor,abs}=Math;
const WHITE=mat('plaster','#cbd4da','solid',.25,1,6),BRONZE=mat('metal','#51473f','solid',.3),ANTH=mat('metal','#2c3136','solid',.3),GRAN=mat('granite','#2b2c2f','solid',.6,1,1),CAP=mat('metal','#d8dddf','solid',.3),PODG=['#20252a','#262b30','#1b2024'].map((c,i)=>mat('brick',c,'glass',.3-.06*i)),SIGN=['#eceae4','#c4342c','#2f8f52'].map((c,i)=>mat('plaster',c,i?'screen':'lamp')),ROOF=mat('bitumen','#4c4d50'),SLAT=mat('metal','#363c42','solid',.3),MARB=mat('marble','#d2cec6','screen',.5),OAK=mat('wood','#8a6442','screen'),WARM=mat('plaster','#e8c893','lamp');
const HB=6.6,HL=5.62,Y0=7.25,H=3.15,N=11,TOP=Y0+H*N;
// columns: P white pier, C white corner pier with the tall bronze frame, W window over a basket, G glass, S dark slit of the stairs. Numbers = metres before they are fitted.
// belts = storeys over which a white ledge runs; frames: [first column, last column, first storey, last storey, sides that are drawn]
const FACE={A:{c:'P1.2 W2.4 P1.3 G3.6 P1.7 G2.4 P1.7 W2.2 G2.8 W1.5 C4.6',belts:[4,7],frames:[[1,1,9,9,'lrtb'],[1,1,2,2,'lrtb'],[10,10,2,8,'ltb']]},
 B:{c:'C3.8 W1.7 G2.8 P1 W2 P.5 W2 P.5 W2 P1.1 G2.5 W1.8 P1.6',belts:[4,5],frames:[[0,0,2,8,'rtb'],[12,12,8,8,'tb'],[12,12,1,1,'tb']]},
 D:{c:'P1.3 G2.2 P2.2 W2.3 P.4 W2.3 P.4 W2.3 G3.4 P3.6',belts:[2,9],frames:[[1,1,3,8,'lrtb'],[3,7,9,9,'lrtb'],[3,7,1,1,'lrtb']]},
 Y:{c:'P1.4 G2.8 P1.2 W2 P.6 W2 P1.4 S1.7 P1.4 W2 P.6 W2 P1.2 G2.8 P1.4 W1.8 P1',belts:[4,7],frames:[[3,5,5,5,'lrtb'],[9,11,9,9,'lrtb'],[15,16,3,6,'ltb']]}};
const cols=f=>{const m=f.endsWith('-'),q=FACE[f[0]],c=q.c.split(' ').map(s=>[s[0],+s.slice(1)]),n=c.length-1;return m?{c:c.reverse(),belts:q.belts,frames:q.frames.map(([a,b,d,e,s])=>[n-b,n-a,d,e,s.replace(/[lr]/g,k=>k==='l'?'r':'l')])}:{...q,c}};
const side=(A,B)=>{const nx=B[1]-A[1],nz=A[0]-B[0];return abs(nx)>abs(nz)?nx>0?'E':'W':nz>0?'S':'N'};
function face(K,l,f){const q=cols(f),sum=q.c.reduce((a,c)=>a+c[1],0),k=l/sum,X=[0];for(const c of q.c)X.push(X.at(-1)+c[1]*k);/* what stands out over the glass of column i at the top of storey j */const sh=i=>j=>j===N-1?.8:q.belts.includes(j+1)?.6:q.frames.some(([a,b,,e,s])=>i>=a&&i<=b&&e===j&&s.includes('t'))?.7:0;
 q.c.forEach(([t,w0],i)=>{const x=X[i],w=w0*k,e=x+w;
  if(t==='P'||t==='C')K.at(0,0,t==='C'?.42:0,0,()=>{K.box(WHITE,x,Y0,-.9,e,TOP,0,'k');under(K,WHITE,x,w,TOP,t==='C'?.8:1.5,.75);if(t==='P')for(const b of q.belts)under(K,WHITE,x,w,Y0+b*H-.16,.55,.5)});
  else if(t==='G')strip(K,x,w,Y0,H,N,-.3,{band:.45,low:.66,shade:sh(i)});
  else if(t==='S')strip(K,x,w,Y0,H,N,-.42,{band:.3,low:1.3,g:SHOP,shade:sh(i)});
  else{K.quad(ANTH,[x,Y0,-.45],[e,Y0,-.45],[e,TOP,-.45],[x,TOP,-.45]);const g=min(.14,w*.06);for(let j=0;j<N;j++){const y=Y0+j*H;K.at(0,0,-.44,0,()=>K.sash(x+g,y+1,w-g*2,1.8,0,{...win(K),sh:max(.6,sh(i)(j))}));if(K.q){K.box(ANTH,x,y+.9,-.44,e,y+.98,-.2,'k');K.box(ANTH,x,y+2.86,-.44,e,y+3,-.3,'k')}if(K.q)K.box(SILL,x+g*.5,y+.86,-.44,x+w-g*.5,y+.9,.13,'k');basket(K,x+g*.6,y+.18,w-g*1.2,.62,-.44,.55,SLAT)}}});
 for(const b of q.belts){K.box(WHITE,-.05,Y0+b*H-.16,-.3,l+.05,Y0+b*H+.2,.16,'k');q.c.forEach(([t],i)=>{if(t==='P')drip(K,WHITE,X[i]+.1,Y0+b*H-.16,X[i+1]-X[i]-.2,2.2,.011,.55,{s:.5,hs:.4})})}K.box(WHITE,0,Y0,-.3,l,Y0+.28,.08,'k');
 for(const[a,b,d,e,s]of q.frames){const x0=X[a]-(s.includes('l')?.2:0),x1=X[b+1]+(s.includes('r')?.2:0),y0=Y0+d*H-.1,y1=Y0+(e+1)*H+.1,z=.3+(q.c[a][0]==='C'||q.c[b][0]==='C'?.42:0),u=.42;if(s.includes('t'))K.box(BRONZE,x0,y1-u,-.1,x1,y1,z,'k');if(s.includes('b'))K.box(BRONZE,x0,y0,-.1,x1,y0+u,z,'k');if(s.includes('l'))K.box(BRONZE,x0,y0,-.1,x0+u,y1,z,'k');if(s.includes('r'))K.box(BRONZE,x1-u,y0,-.1,x1,y1,z,'k')}
 // the cornice stands out a little more over the corner pier
 q.c.forEach(([t],i)=>{if(t==='C')K.box(BRONZE,X[i]-.3,TOP-.05,.4,X[i+1]+.3,TOP+1.55,.78,'k'),K.box(CAP,X[i]-.35,TOP+1.55,.3,X[i+1]+.35,TOP+1.95,.88,'k')})}
/** the tall ground floor: one dark sheet of glass from the plinth to the canopy, thin bars, a line of bars at the height of a door. entry = [middle in metres, number] */
function base(K,l,f,down,{entry=null,h=HL}={}){const n=max(1,round(l/4.6)),w=l/n;K.quad(GRAN,[0,-down,0],[l,-down,0],[l,.3,0],[0,.3,0]);K.box(GRAN,0,.28,-.6,l,.36,.05,'k');
 const ei=entry?min(n-1,floor(entry[0]/w)):-1;if(ei>=0)lobby(K,w*ei,w,h,entry[1]);
 for(const[a,b]of ei<0?[[0,l]]:[[0,w*ei],[w*(ei+1),l]]){if(b-a<.5)continue;const c=max(1,round((b-a)/4.5)),W=(b-a)/c;for(let i=0;i<c;i++){const x=a+W*i;K.at(0,0,-.14,0,()=>{K.sash(x,.36,W,h-.36,0,{m:FR,g:PODG[floor(K.R()*3)],cols:3,rows:[2.75/(h-.36)],fw:.035,mw:.05,fd:.08,sh:.9});if(K.q&&i%2===1){/* a door of glass: a heavier frame, a long handle */const u=x+W/3,v=x+W*2/3;for(const e of[u,v])K.box(FR,e-.05,.36,0,e+.05,3.1,.13,'kb');K.box(FR,u,.36,0,v,.5,.12,'kb');K.box(FR,u,2.6,0,v,2.7,.12,'k');K.box(STEEL,v-.2,1.05,.12,v-.16,2,.17,'')}})}
  for(const x of[a,b-.22])K.box(BRONZE,x,.3,-.4,x+.22,h,.03,'kb')}
 if(K.q)for(let x=1.2;x<l;x+=2.3)K.box(LAMP,x-.11,h-.02,.65,x+.11,h+.01,.87,'t')}
/** the way in: a deep lit niche with stone, oak, a green picture and the doors of the lift; a bronze canopy, the number, the panel with the bell */
function lobby(K,x,w,h,no){const a=x+.35,b=x+w-.35,H1=3.5,D=2.6;K.box(GRAN,x,.05,-.6,a,h,.02,'kb');K.box(GRAN,b,.05,-.6,x+w,h,.02,'kb');K.box(ANTH,a,H1,-.6,b,h,-.05,'k');K.quad(MARB,[a,.06,.02],[b,.06,.02],[b,.06,-D],[a,.06,-D]);K.quad(OAK,[a,.06,-D],[b,.06,-D],[b,H1,-D],[a,H1,-D]);K.quad(MARB,[a,.06,.02],[a,.06,-D],[a,H1,-D],[a,H1,.02]);K.quad(MARB,[b,.06,-D],[b,.06,.02],[b,H1,.02],[b,H1,-D]);K.quad(CAP,[a,H1,-D],[b,H1,-D],[b,H1,.02],[a,H1,.02]);
 const m=(a+b)/2;K.box(STEEL,m+.35,.08,-D+.01,m+1.35,2.3,-D+.05,'k');K.box(FR,m+.84,.08,-D+.05,m+.86,2.3,-D+.06,'k');for(const u of[a+.35,m+.1,b-.2])K.box(WARM,u-.05,1.3,-D+.01,u+.05,2.7,-D+.06,'k');K.box(mat('plaster','#efece2'),m-1.35,1,-D+.01,m-.25,2.5,-D+.05,'k');if(K.q)for(let i=0;i<5;i++)K.ball(mat('plaster',['#2f7a58','#3f9a6a','#2a6a72'][i%3]),m-.8+sin(i*2.1)*.24,1.75+cos(i*1.7)*.4,-D+.05,.2,7,.9);K.box(WARM,a+.3,H1-.05,-D+.4,b-.3,H1-.02,-.4,'t');
 // the glass wing doors stand open
 for(const[u,s]of[[a+.02,1],[b-.02,-1]])K.at(u,0,-.2,s*1.25,()=>{const v=s>0?0:-1.1;K.box(FR,v,.08,-.03,v+1.1,.16,.03,'');K.box(FR,v,2.6,-.03,v+1.1,2.7,.03,'');for(const o of[0,1.04])K.box(FR,v+o,.08,-.03,v+o+.06,2.7,.03,'')});
 K.box(BRONZE,a-.6,H1,-.1,b+.6,H1+.35,2.2,'k');K.box(WARM,a,H1-.02,.3,b,H1,1.9,'t');for(const u of[a-.45,b+.33])K.box(BRONZE,u,.05,1.95,u+.12,H1,2.07,'');K.box(ANTH,m-1.5,H1+.55,-.05,m+1.5,H1+1.25,.04,'k');word(K,LAMP,no,m,H1+.72,.36,{align:.5,z:.04,d:.03});
 K.box(STEEL,b+.05,1.25,.02,b+.28,1.75,.08,'k');K.box(LAMP,b+.09,1.58,.08,b+.24,1.7,.085,'k')}
function tower(K,t){const P=ring(K.w(t.P)),g=P.map(p=>K.gnd(...p)),f=max(...g)+.16,down=f-min(...g)+1.2;K.at(0,f,0,0,()=>{for(let i=0;i<4;i++){const A=P[i],B=P[(i+1)%4],s=side(A,B),l=len(A,B);K.on(A,B,0,()=>{face(K,l,t.F[s]);base(K,l,f,down,{entry:t.in[0]===s?[l*t.in[1],t.no]:null})})}
 /* the wide canopy, a bronze band over it */K.sweep(BRONZE,P,[[-.3,HL],[1.45,HL+.02],[1.55,HL+.12],[1.55,HL+.92],[1,HL+.95],[.1,HL+.98],[.1,Y0],[-.3,Y0+.02]]);K.sweep(CAP,P,[[.9,HL+.94],[1.62,HL+.94],[1.62,HL+1.08],[.1,HL+1.16]]);K.sweep(BRONZE,P,[[-.3,TOP-.02],[.1,TOP-.02],[.62,TOP+.1],[.62,TOP+1.5],[.3,TOP+1.55]]);K.sweep(CAP,P,[[.3,TOP+1.5],[.72,TOP+1.5],[.72,TOP+1.86],[-.35,TOP+1.9],[-.35,TOP+1]]);K.flat(ROOF,P,TOP+1);
 // on the roof: the white house of the lifts with a bronze edge, boxes of the ventilation, an aerial
 const cx=(P[0][0]+P[2][0])/2,cz=(P[0][1]+P[2][1])/2;K.at(cx,TOP+1,cz,RY,()=>{K.box(WHITE,-5.8,0,-3.1,5.8,2.7,3.1,'b');K.box(BRONZE,-6,2.7,-3.3,6,3.1,3.3,'');K.box(CAP,-6.1,3.1,-3.4,6.1,3.25,3.4,'');K.box(ANTH,1,0,3.1,2,2.1,3.14,'k');if(K.q){for(let i=0;i<14;i++){const a=i*PI*2/14+.2,u=cos(a)*(8.6+(i%3)*1.3),v=sin(a)*(6.4+(i%4)*1.2);K.cb(i%4===1?STEEL:CONC,u,0,v,i%3?.9:1.7,i%3?.75:1.05,.9);K.cb(DARKF,u,i%3?.75:1.05,v,i%3?1.05:1.85,.08,1.05)}for(let i=0;i<3;i++)K.at(-3+i*3,3.25,0,0,()=>K.lathe(STEEL,0,0,[[.35,0],[.35,.5],[.5,.55],[.3,.85],[0,.9]],10))}K.bar(STEEL,[4.6,3.2,1.5],[4.6,9.5,1.5],.035,5)})});void vents;return f}
/** a low part: glass between dark stone on the street sides, a bronze edge with a white rim, a flat dark roof */
function low(K,s,k){const P=ring(K.w(s.P)),g=P.map(p=>K.gnd(...p)),f=max(...g)+.14,down=f-min(...g)+1.2;K.at(0,f,0,0,()=>{for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],l=len(A,B),d=side(A,B);K.on(A,B,0,()=>{if(l>9)base(K,l,f,down);else{K.quad(GRAN,[0,-down,0],[l,-down,0],[l,HL,0],[0,HL,0])}
   // names on the edge of the canopy: from the crossing outwards at the corners, evenly on the other sides
   const shops=s.shops[d];if(!shops||l<9)return;const c=k===0?(d==='W'?1:-1):k===3?(d==='S'?1:-1):0,T=(c?['ELIF GARDEN',...shops]:shops).map(q=>q==='ЕЛИФ'?'ELIF GARDEN':q),h=.52;let x=c>0?.2:l-.2;T.forEach((q,i)=>{const w=wide(q)*h,u=c?(c>0?x:x-w):l*(i+.5)/T.length-w/2;x+=c*(w+1.3);if(u<-1||u+w>l+1)return;word(K,SIGN[(i+k)%3],q,u,HL+.27,h,{z:2.2,d:.07})})})}
 K.sweep(BRONZE,P,[[0,HL],[2.05,HL+.02],[2.2,HL+.14],[2.2,HL+.98],[1.2,HL+1]]);K.sweep(CAP,P,[[1.2,HL+.98],[2.28,HL+.98],[2.28,HL+1.14],[1,HL+1.2],[-.3,HL+1.2],[-.3,HL+.8]]);K.flat(ROOF,P,6.42);
 if(K.q){const x=P.reduce((a,p)=>a+p[0],0)/P.length,z=P.reduce((a,p)=>a+p[1],0)/P.length;for(let i=0;i<4;i++){const u=x+cos(i*1.7)*5.5-2,v=z+sin(i*1.7)*5;K.cb(STEEL,u,6.42,v,1.5,.85,1);K.cb(DARKF,u,7.27,v,1.6,.07,1.1)}}
 })}
export function elif(K){const w=(x,z)=>[x-EG[0],z-EG[1]],W=P=>P.map(p=>w(...p)),q=K.q;
 // ---- the ground first: slabs everywhere, the drive, the soft floor of the playground, lawns with a kerb
 Y.drape(K,Y.TILE,W(AREA),.165);Y.skirt(K,W(AREA));if(q)Y.drape(K,Y.TILE2,W([[-5084.2,2699],[-5082.6,2698.9],[-5067.6,2871.6],[-5069.2,2871.8]]),.175);
 const DR=[[-5078.3,2779.6],[-5038.6,2776],[-5036.4,2797.4],[-5003,2794.5],[-5002.5,2800.7],[-5042,2804.4],[-5044.4,2782.8],[-5077.7,2785.8]];Y.drape(K,Y.ASPH,W(DR),.178);if(q){Y.kerb(K,W([DR[1],DR[2],DR[3]]),{up:.165});Y.kerb(K,W([DR[4],[-5009,2801.3]]),{up:.165});Y.kerb(K,W([[-5030.5,2803.3],DR[5],DR[6]]),{up:.165})}
 for(const t of T)tower(K,t);S.forEach((s,k)=>low(K,s,k));
 // ---- the playground: a red floor with a blue lake in it
 const PG=[[-5037.5,2726.5],[-5015,2724.3],[-5013,2744.8],[-5035.5,2746.9]];Y.drape(K,mat('plaster','#9c4a38'),W(PG),.185);{const c=w(-5025.4,2735.6),b=[];for(let i=0;i<28;i++){const a=i*PI*2/28,r=1+.16*sin(a*3)+.1*cos(a*5);b.push([c[0]+cos(a)*8.3*r,c[1]+sin(a)*7*r])}Y.drape(K,mat('plaster','#2d5577'),b,.195)}
 const lawn=(P,k=true)=>{Y.drape(K,Y.GRASS,W(P),.19);if(k&&q)Y.kerb(K,W(P),{closed:true,up:.165})};
 lawn([[-5038.5,2749.5],[-5026.5,2748.4],[-5025.6,2757.8],[-5033,2762],[-5037.4,2762.5]]);lawn([[-5031,2806.6],[-5024.5,2806],[-5022.8,2822.5],[-5029.4,2823.1]]);lawn([[-5086+2.2,2703],[-5080.8,2702.8],[-5075.2,2768.6],[-5077.9,2768.8]]);lawn([[-5076.4,2795],[-5073.6,2794.8],[-5067.4,2866.2],[-5069.8,2866.4]]);
 if(!q)return;
 Y.playset(K,...w(-5026.5,2734.6),RY+PI*.5);Y.swing(K,...w(-5031.5,2742.6),RY);Y.spring(K,...w(-5019.5,2729.6),.7);Y.spring(K,...w(-5018,2732),-.4,'#2f8f4a');Y.spring(K,...w(-5035,2730),1.9,'#d9a02c');
 Y.court(K,...w(-5012.5,2826.5),RY,15,9.2,{floor:'#3f6f8a'});Y.workout(K,...w(-5024.4,2829.3),RY);
 // ---- the mouth of the garage towards Kataev street, marks for cars, bins
 Y.garage(K,...w(-5016.8,2752.8),RY+PI/2,{L:13.5,W:6});Y.bays(K,...w(-5029.5,2803.2),RY,8);Y.bays(K,...w(-5079.8,2707),RY+PI/2-PI,1,{w:0,l:0});Y.bins(K,...w(-5043.4,2831.5-5.5),RY+PI/2,3);
 // ---- fences with gates: the way in from Rozybakiev street and the one to Kataev street stand open, the arms are up
 const F=(...P)=>Y.fence(K,W(P),{h:1.75});F([-5067,2775.2],[-5066.8,2777.6]);F([-5066,2786.9],[-5065.7,2790]);F([-5010.4,2720.8],[-5008.8,2738]);F([-5008.6,2740.4],[-5007.8,2748.6]);F([-5007.2,2757.3],[-5006.8,2761]);F([-5002.6,2792.6],[-5002.5,2793.4]);F([-5001.9,2802.3],[-5000.6,2816]);F([-5000.4,2818.2],[-4998.8,2834]);
 Y.fence(K,W([[-5084.6,2701.6],[-5078.9,2768.6]]),{h:1.05,gap:.16});Y.fence(K,W([[-5077,2794.6],[-5070.6,2867.4]]),{h:1.05,gap:.16});
 Y.barrier(K,...w(-5066.6,2778.2),RY-PI/2,3.4,1.25);Y.barrier(K,...w(-5065.9,2786.4),RY+PI/2,3.4,1.25);Y.barrier(K,...w(-5002.5,2794.1),RY-PI/2,5.6,1.25);Y.intercom(K,...w(-5065.5,2788.8),RY-PI/2);Y.intercom(K,...w(-5008.7,2739.9),RY+PI/2);Y.intercom(K,...w(-5000.4,2817.9),RY+PI/2);
 // a guard's box by the gate
 K.at(...((p)=>[p[0],K.gnd(...p)+.16,p[1]])(w(-5062.4,2788.2)),RY,()=>{K.box(ANTH,-1.1,0,-.9,1.1,.95,.9,'b');for(const[x0,z0,x1,z1]of[[-1.1,-.9,1.1,-.9],[-1.1,.9,1.1,.9]])for(const u of[x0,0,x1])K.box(FR,u-.04,.95,z0-.04,u+.04,2.3,z0+.04,'');K.box(SHOP,-1.05,.95,-.85,1.05,2.3,.85,'tb');K.box(BRONZE,-1.35,2.3,-1.15,1.35,2.5,1.15,'')});
 // ---- benches, urns, lamps, plants
 for(const[x,z,r]of[[-5036.4,2734,PI/2],[-5036,2738.5,PI/2],[-5025.5,2747.2,PI],[-5019,2746.5,PI],[-5023.6,2811,-PI/2],[-5023,2816.5,-PI/2],[-5012.6,2818.8,0],[-5016.6,2719.6+3.2,0]]){Y.bench(K,...w(x,z),RY+r);Y.urn(K,...w(x+(abs(r-PI/2)<.1||abs(r+PI/2)<.1?0:1.5),z+(abs(r-PI/2)<.1||abs(r+PI/2)<.1?1.5:0)))}
 for(const p of LAMPS)Y.lantern(K,...w(p[0],p[1]));for(let i=0;i<9;i++)Y.led(K,...w(-5082+i*.8+(i>4?1.4:0),2706+i*8+(i>7?26:0)),RY+PI/2,1);
 const R=rnd(5);for(let i=0;i<8;i++)Y.juniper(K,...w(-5037.2+i*1.25,2751.3+(i%2)*.8),1.3+R()*.9);for(let i=0;i<7;i++)Y.bush(K,...w(-5034.6+i*1.2,2757.5+(i%3)*.9),.42+R()*.2);Y.hedge(K,W([[-5030.3,2808],[-5028.9,2821.6]]));for(let i=0;i<5;i++)Y.juniper(K,...w(-5025.6+i*.35,2807.5+i*3.3),1.8,.42);
 Y.flowers(K,W([[-5083,2711],[-5081.4,2710.8],[-5080.6,2720.8],[-5082.2,2721]]),undefined,70);Y.flowers(K,W([[-5079.2,2752],[-5077.6,2751.8],[-5076.8,2761],[-5078.4,2761.2]]),undefined,60);Y.flowers(K,W([[-5073.8,2812],[-5072.2,2811.8],[-5071.2,2823],[-5072.8,2823.2]]),undefined,70);
 // rails and steps where the slope leaves the shops above the street, benches of the café
 for(const[x,z]of[[-5077.2,2712.5],[-5076.8,2717],[-5063.6,2806.5+0]]){Y.bench(K,...w(x-1.2,z),RY-PI/2)}
 for(const t of T){const P=ring(W(t.P));for(let i=0;i<4;i++){const A=P[i],B=P[(i+1)%4];if(side(A,B)!==t.in[0])continue;const n=max(1,round(len(A,B)/4.6)),u=(min(n-1,floor(t.in[1]*n))+.5)/n,x=B[0]+(A[0]-B[0])*u,z=B[1]+(A[1]-B[1])*u,a=Math.atan2(-(B[0]-A[0]),B[1]-A[1]);glow(K,Y.TILE,x,z,3.6,{a0:a-PI/2,a1:a+PI/2,k:.8})}}
 for(const p of S){const P=ring(W(p.P));for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],l=len(A,B),n=round(l/6);if(l<12||!p.shops[side(A,B)])continue;const a=Math.atan2(-(B[0]-A[0]),B[1]-A[1]);for(let k=0;k<n;k++){const u=(k+.5)/n;glow(K,Y.TILE,B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u,2.8,{a0:a-PI/2,a1:a+PI/2,k:.55,up:.2+k*.003})}}}
 void floor}
