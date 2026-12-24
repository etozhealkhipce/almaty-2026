// The Academy of Sciences (1957): yellow walls, white mouldings, a portal thirty metres wide with a pointed arch and a gallery of eight columns; three-storey wings round two yards; a second portal of white stone on the south side.
// Heights read off a frontal photograph against the 30.6 m of the portal in OSM. Origin (-3.5, 1429.1); outlines © OpenStreetMap contributors, ODbL.
import {mat,rect,grow,ring} from '../kit.js';import {GL,DARKF,CONC,LEAF,vents} from '../parts.js';
const{PI,cos,sin,hypot,round,max,min,abs}=Math;
const Y=mat('stucco','#cf9c48'),Y2=mat('stucco','#be8c3e'),WH=mat('stucco','#e6e6e4'),WH2=mat('stucco','#cfd0cf'),GR=mat('granite','#7a716c'),BR=mat('wood','#6b3423'),RF=mat('metal','#7b6a62','solid',.25),PAV=mat('paving','#a39c92'),BZ=mat('metal','#7a6434','bronze',.5),IR=mat('metal','#3a3f42'),RG=mat('granite','#8c5a4c');
/** pointed arch from the right foot over the top to the left foot */
const arch=(w,y0,h,n)=>{const r=w*.6,c=r-w/2,a1=Math.acos(c/r),P=[[w/2,y0]];for(let i=0;i<=n;i++){const a=a1*i/n;P.push([-c+cos(a)*r,h+sin(a)*r])}for(let i=n-1;i>=0;i--){const a=a1*i/n;P.push([c-cos(a)*r,h+sin(a)*r])}P.push([-w/2,y0]);return P};
/** the band between two arches of the same shape, at depth z, facing out */
const band=(K,m,w0,w1,y0,h,z0,z1,n)=>{const A=arch(w0,y0,h,n),B=arch(w1,y0,h,n);for(let i=0;i+1<A.length;i++)K.quad(m,[A[i+1][0],A[i+1][1],z0],[B[i+1][0],B[i+1][1],z1],[B[i][0],B[i][1],z1],[A[i][0],A[i][1],z0])};
const win=(y,w,h)=>({y,w,h,d:.26,st:{m:BR,g:GL,cols:2,rows:[.36,.7],fw:.09}});
/** a portal: x along the front, +z out; W width, D depth of the block */
function portal(K,W,D,north){const n=K.q?14:5,TW=7.7,I=W/2-TW,B1=16.8,B2=18.1,LT=22,TC=25.4,AT=28.9,S=(x0,x1,z)=>[[x0,z],[x1,z]];
 K.prism(GR,rect(-W/2-.35,-D,W/2+.35,-3.05),-5,2.3);for(const s of[-1,1]){const e=north?5.45:5.8;K.prism(GR,s<0?rect(-W/2-.35,-3.2,-e,.35):rect(e,-3.2,W/2+.35,.35),-5,2.3)}
 // body behind the front
 K.prism(Y,rect(-W/2+.1,-D,W/2-.1,-3.4),2.2,TC-.4,{top:RF});
 for(const s of[-1,1]){const a=s<0?-W/2:I,b=s<0?-I:W/2,m=(a+b)/2;// the corner towers
  const ops=north?[win(6.2,1.5,2.5),win(10.6,1.5,2.4)].map(o=>({...o,x:TW/2-.75})):[{...win(2.6,1.5,11),x:TW/2-.75}];K.wall(Y,[b,0],[a,0],2.2,TC-3,ops);K.prism(Y,rect(a,-3.6,b,-.5),2.2,TC-3,{top:null});
  if(K.q){for(let y=3.2;y<B1;y+=.98)K.box(Y2,a,y,0,b,y+.03,.006,'kblr');if(north){K.box(WH,m-1.1,7.65,0,m+1.1,8.3,.16,'k');K.box(WH,m-.35,11.7,0,m+.35,12.4,.06,'k')}}if(!north)for(const e of[-1,1])K.box(WH,m+e*1.05-.3,2.4,0,m+e*1.05+.3,14.6,.1,'k');
  if(north){// the star rosette
   const y=(B2+TC-3)/2+.1;K.at(m,y,.02,0,()=>{for(const r of[0,PI/4])K.rot('z',r,()=>K.box(WH,-.86,-.86,0,.86,.86,.09,'k'));if(K.q){for(let i=0;i<16;i++){const a=i*PI/8;K.ball(WH,cos(a)*1.05,sin(a)*1.05,.05,.13,6);K.bar(WH2,[cos(a)*.3,sin(a)*.3,.11],[cos(a+PI/8)*.72,sin(a+PI/8)*.72,.11],.045,4)}K.ball(WH2,0,0,.06,.2,8)}})}
  const Q=rect(a,-D,b,0);K.sweep(WH,Q,[[0,TC-3],[.16,TC-2.9],[.16,TC-1.9],[.35,TC-1.8],[.35,TC-1.4],[.75,TC-.7],[.95,TC-.55],[.95,TC-.2],[-.4,TC]])}
 // two white belts round the block, the recessed middle
 const Zm=-.55;for(const y of[B1])for(const[a,b,z]of[[-W/2,-I,0],[I,W/2,0],[-I,I,Zm]]){K.box(WH,a,y,z-.4,b,y+.45,z+.14,'k');K.box(WH,a,y+.45,z-.4,b,B2-.35,z+.08,'k');K.box(WH,a,B2-.35,z-.4,b,B2,z+.3,'k')}for(const s of[-1,1])K.box(WH,min(s*W/2,s*W/2+s*.14),B1,-D,max(s*W/2,s*W/2+s*.14),B2,.14,'');
 // the wall with the arch
 const aw=north?10.9:11.6,ah=9.9,A=arch(aw,2.2,ah,n),top=A.reduce((m,p)=>max(m,p[1]),0),MW=north?Y:WH;
 K.quad(MW,[-I,2.2,Zm],[-aw/2,2.2,Zm],[-aw/2,B1,Zm],[-I,B1,Zm]);K.quad(MW,[aw/2,2.2,Zm],[I,2.2,Zm],[I,B1,Zm],[aw/2,B1,Zm]);for(let i=1;i+2<A.length;i++)K.quad(north?WH:MW,[A[i+1][0],A[i+1][1],Zm],[A[i][0],A[i][1],Zm],[A[i][0],B1,Zm],[A[i+1][0],B1,Zm]);
 if(north&&K.q)for(const s of[-1,1])for(let i=0;i<80;i++){const u=K.R(),v=K.R(),x=s*(aw/2-.35-u*3),y=B1-.35-v*2.6,l=A.filter(p=>abs(p[0]-x)<.7).reduce((m,p)=>max(m,p[1]),0);if(y>l+.3)K.ball(WH2,x,y,Zm-.03,.12+.1*K.R(),6)}
 band(K,MW,aw,aw-.9,2.2,ah,Zm,Zm-.7,n);band(K,WH,aw-.9,aw-1.1,2.2,ah,Zm-.7,Zm-.42,n);band(K,WH,aw-1.1,aw-1.6,2.2,ah,Zm-.42,Zm-.42,n);band(K,WH,aw-1.6,aw-1.9,2.2,ah,Zm-.42,Zm-1,n);band(K,north?Y:WH,aw-1.9,aw-2.1,2.2,ah,Zm-1,-3,n);
 const N=arch(aw-2.1,2.2,ah,n);K.poly3(north?Y:GL,N.map(p=>[p[0],p[1],-3]));for(const s of[-1,1])K.box(GR,s<0?-aw/2:aw/2-.9,-1,Zm-.8,s<0?-aw/2+.9:aw/2,2.25,Zm+.05,'k');
 if(north){K.at(0,12.6,-2.98,0,()=>{K.lathe2(BZ,0,0,.05,1.05,K.q?32:12);if(K.q)for(let i=0;i<24;i++){const a=i*PI/12;K.bar(BZ,[cos(a)*.35,sin(a)*.35,.07],[cos(a)*.98,sin(a)*.98,.07],.035,4)}});
  // carved white door frame with a stepped gable
  K.box(WH,-3,-.2,-3,3,8.2,-2.3,'k');K.box(WH,-3.35,8.2,-3,3.35,8.95,-1.95,'k');K.poly3(WH,[[-3.3,8.95,-2.1],[3.3,8.95,-2.1],[1.5,9.5,-2.1],[.8,9.6,-2.1],[0,10.1,-2.1],[-.8,9.6,-2.1],[-1.5,9.5,-2.1]]);for(const[r,z]of[[2.35,-2.2],[1.85,-2.1]])for(const s of[-1,1])K.box(WH2,s*r-.09,1.2,-2.32,s*r+.09,7,z,'k');K.relief(WH2,-2.7,7.2,5.4,.75,-2.29,.09,(u,v)=>.5+.5*sin(u*60)*cos(v*9),.09);
  K.sash(-1,1.05,2,3.6,2.28,{m:BR,g:GL,cols:2,rows:[.74],door:true,fw:.12});K.sash(-1,4.9,2,1.1,2.28,{m:DARKF,g:GL,cols:3,fw:.07})}
 else{if(K.q){for(let i=-3;i<4;i++)K.bar(BR,[i*1.25,2.2,-2.95],[i*1.25,ah,-2.95],.05,4);for(const y of[5.4,7.9,ah])K.bar(BR,[-4.7,y,-2.95],[4.7,y,-2.95],.06,4);for(let i=1;i<9;i++){const a=i*PI/9;K.bar(BR,[0,ah,-2.95],[cos(a)*4.6,ah+sin(a)*4.6*.98,-2.95],.04,4)}}K.box(WH,-2.6,-.2,-3,2.6,6.4,-2,'k');K.box(WH2,-1.8,.3,-2.05,1.8,4.7,-1.95,'k');K.sash(-1.5,1.05,3,3.4,1.9,{m:BR,g:GL,cols:3,rows:[.75],door:true,fw:.11})}
 // the gallery: eight columns, a balustrade, windows behind
 const pm=north?Y:WH;K.quad(WH2,[-I,B2,-3.4],[-I,B2,Zm],[I,B2,Zm],[I,B2,-3.4]);K.quad(Y2,[-I,B2,-3.38],[I,B2,-3.38],[I,LT,-3.38],[-I,LT,-3.38]);for(const s of[-1,1]){const P=[[s*I,B2,-3.4],[s*I,B2,0],[s*I,LT,0],[s*I,LT,-3.4]];K.poly3(Y,s<0?P:P.reverse())}
 const st=2*I/7;for(let i=0;i<8;i++){const x=-I+.32+i*(2*I-.64)/7;K.cb(pm,x,B2,-1,.52,LT-B2-.75,.52);if(K.q){K.cb(WH,x,B2,-1,.68,.3,.68);for(const[y,w]of[[LT-.75,.62],[LT-.5,.74],[LT-.25,.88]])K.cb(WH,x,y,-1,w,.25,w)}else K.cb(WH,x,LT-.75,-1,.75,.75,.75);if(i<7){const c=x+st/2-.05;K.at(c-.48,0,-3.36,0,()=>K.sash(0,B2+.7,.96,2.1,.0,{m:BR,g:GL,cols:2,rows:[.65],fw:.08}))}}
 K.at(0,0,-.95,0,()=>K.balustrade(WH,[[I-.3,0],[-I+.3,0]],B2,{h:.95,gap:.25,post:st}));
 // the attic with the great cornice of palmettes
 K.box(WH,-I,LT,-3.4,I,TC,Zm+.1,'k');K.prism(WH,rect(-I-1.6,-D+1,I+1.6,-1),TC-.3,AT-3.1,{top:null});const C=rect(-I-1.8,-D+1,I+1.8,-.55);K.sweep(WH,C,[[0,AT-3.1],[.25,AT-2.9],[.3,AT-2.5],[1,AT-1.45],[1.25,AT-1.3],[1.25,AT-.95],[-.5,AT-.7]]);K.prism(WH,grow(C,-.9),AT-.9,AT-.05,{top:RF});if(K.q)K.on([I+1.8,-.55],[-I-1.8,-.55],0,l=>{for(let x=.2;x<l;x+=.62){K.at(x+.3,AT-1.95,.63,0,()=>{K.rot('x',-.6,()=>{K.ball(WH2,0,0,.0,.2,6,1.5)})})}});
 if(north){for(let k=0;k<2;k++)for(let i=0;i<(k?21:18);i++){if(i===5||i===(k?12:9))continue;K.cb(BZ,-4.3+i*.44*(k?.98:1),TC-1.75-k*.75,Zm+.12,.26,.42,.06)}K.flag(0,AT,-D/2,7,'#1aa6c4')}
 K.steps(GR,[aw/2+(north?1.5:0),.35],[-aw/2-(north?1.5:0),.35],1.05,7,.15,.38,{cheek:.7});K.box(PAV,-aw/2,.6,-3,aw/2,1.05,.35,'');
 if(north)for(const s of[-1,1]){const x=s*12.6,z=3.4;K.cb(RG,x,-1.5,z,2.6,2.6,2.6);K.cb(RG,x,1.1,z,1.5,1,1.5);K.lathe(WH2,x,z,[[.45,2.1],[.3,2.5],[.2,2.9],[.17,5.4],[.32,5.5]],12);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;K.ball(mat('plaster','#f6f2e6','lamp'),x+cos(a)*.42,5.75,z+sin(a)*.42,.24,8)}K.ball(mat('plaster','#f6f2e6','lamp'),x,6.25,z,.26,8)}}
export function academy(K){K.at(0,0,0,0,()=>{const H=13.4;
 const O=ring([[-68.9,2],[-75.4,2.6],[-80.8,-51.7],[-61.8,-53.5],[-60.4,-40.3],[-20.6,-44.1],[10,-46.7],[49.8,-50.7],[48.7,-63.3],[67.4,-65.1],[72.9,-11.4],[67.5,-11],[68.5,-1.6],[74,-2.2],[80.7,59.7],[62.4,61.4],[61.8,56.6],[27.2,60],[20.5,60.7],[-8.9,63.5],[-15.4,64.1],[-50.4,67.4],[-49.9,71.9],[-68,73.7],[-74.4,12],[-68,11.3]]),
  yards=[ring([[-14.7,-31.5],[-58.8,-27.5],[-55.9,.8],[-55,10],[-51,49.3],[-17.2,46.2],[-10.7,45.6],[-11.2,40.7],[-7.8,40.3]]),ring([[7.7,-33.4],[14.8,38.1],[18.1,37.7],[18.7,42.9],[25.3,42.2],[59.8,38.9],[55.4,-.3],[54.4,-9.7],[51.3,-37.4]])];
 const rows=()=>[{y:3.6,w:1.1,h:.8,d:.25,st:{m:BR,g:GL,cols:2,fw:.08}},win(5.5,1.35,2.1),win(9,1.35,2.1),win(12.4,1.35,2.05)];
 K.prism(GR,grow(O,.3),-6,1.7);
 const side=(a,b)=>{const l=hypot(a[0]-b[0],a[1]-b[1]);K.wall(Y,a,b,-3,H-1.1,l>3.6?K.bays(.9,l-.9,3.35,rows):[]);if(!K.q||l<3.6)return;K.on(a,b,0,()=>{K.box(WH,0,1.7,0,l,1.95,.32,'k');K.box(WH,0,H-2.6,0,l,H-2.35,.1,'k');const n=max(1,round((l-1.8)/3.35)),s=(l-1.8)/n;for(let k=0;k<n;k++){const x=.9+s*(k+.5);for(const y of[2.2,5.72])K.box(WH,x-.85,y,0,x+.85,y+.24,.14,'k');K.box(WH,x-.85,9.1,0,x+.85,9.36,.14,'k')}})};
 for(let i=0;i<O.length;i++)side(O[i],O[(i+1)%O.length]);for(const y of yards)for(let i=0;i<y.length;i++)side(y[(i+1)%y.length],y[i]);
 K.sweep(WH,O,[[0,H-1.1],[.15,H-1],[.15,H-.7],[.6,H-.3],[.7,H-.2],[.7,H],[-.3,H+.1]]);if(K.q)for(let i=0;i<O.length;i++)K.dentils(WH,O[i],O[(i+1)%O.length],H-.68,{w:.2,h:.24,d:.3,gap:.5,z:.1});K.flat(RF,grow(O,-.2),H+.08,{holes:yards});if(K.q)K.railing(IR,grow(O,-.4),H+.1,{h:.9,gap:.9,closed:true});
 // low roofs of sheet metal over the wings
 K.at(0,0,0,.0955,()=>{K.hip(RF,-64,-43.5,-19,-32.2,H+.1,2.6,{e:0});K.hip(RF,11,-43.5,56,-32.2,H+.1,2.6,{e:0});K.hip(RF,-64,53,-14,63,H+.1,2.4,{e:0});K.hip(RF,21,53,68,63,H+.1,2.4,{e:0})});
 // the four corner pavilions, one and a half storeys higher
 for(const P of[[[-80.8,-51.7],[-61.8,-53.5],[-59.9,-35],[-78.9,-33.2]],[[48.7,-63.3],[67.4,-65.1],[69.3,-46],[50.6,-44.2]],[[62.4,61.4],[80.7,59.7],[79,42],[60.5,43.6]],[[-49.9,71.9],[-68,73.7],[-69.9,55.5],[-51.6,53.7]]]){const q=ring(P);K.prism(Y,q,H-1.2,H+1.4,{top:RF});K.sweep(WH,q,[[0,H+.4],[.2,H+.5],[.2,H+1.2],[.4,H+1.3],[.95,H+2],[1.1,H+2.15],[1.1,H+2.45],[-.3,H+2.7]]);K.prism(WH,grow(q,-1.2),H+1.3,H+3.3,{top:RF})}
 // the spine between the yards; the portals
 K.at(-8.15,0,-74.85,PI+.0948,()=>portal(K,30.6,30,true));K.at(7.1,max(0,K.gnd(8,80)),74.8,.0955,()=>K.scale(1,.86,1,()=>portal(K,29.4,34,false)));
 if(K.q){vents(K,-60,-40,50,-34,H,8);vents(K,-46,54,54,60,H,7)}void DARKF;void CONC;void LEAF})}
