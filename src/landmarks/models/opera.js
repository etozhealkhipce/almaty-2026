// The Abay opera (1941): yellow walls, white columns, green roof. Front looks north to the fountain. Local frame: x along the front to the east, z into the house.
import {mat,rect,grow,circle} from '../kit.js';import {figures,horns,lattice} from '../pattern.js';
const Y=mat('plaster','#dac384'),W=mat('plaster','#e9e6dc'),G=mat('metal','#1f7355','solid',.35),GR=mat('granite','#85888a'),RED=mat('granite','#8a5a50','solid',.3),GOLD=mat('plaster','#8f7433'),PALE=mat('plaster','#d9cfae'),DARK=mat('wood','#4a3524','solid',.3),GL=mat('plaster','#25333c','glass'),FR=mat('wood','#5b4632'),BR=mat('metal','#5a5148','bronze',.4),CONC=mat('concrete','#9b978e');
const win={m:FR,g:GL,cols:2,rows:[.62],fw:.07},door={m:FR,g:GL,cols:2,rows:[.74],fw:.1,door:true,panel:DARK,handle:mat('metal','#c9a24a','bronze',.7)};
export function opera(K){K.at(0,0,0,.0803,()=>{
 // ---- the portico block 35 x 7, 21 m to the cornice
 const H1=6.35,HC=16.1,XC=[-11,-6.6,-2.2,2.2,6.6,11];
 K.prism(GR,grow(rect(-17.5,0,17.5,7),.22),-1.2,1.05,{top:GR});
 // ground floor: five doors between the piers under the columns
 const doors=K.bays(-11,11,4.4,()=>({y:0,w:2.1,h:3.7,d:.55,st:door})).map(o=>({...o,x:o.x+17.5}));
 K.wall(Y,[-17.5,0],[17.5,0],0,H1,doors,{mr:W});
 K.on([-17.5,0],[17.5,0],0,()=>{for(const o of doors){K.trim(PALE,o,.32,.09,{sill:false});K.relief(GOLD,o.x-.3,o.y+o.h+.02,o.w+.6,.3,.09,.05,horns(.3,.35),.05)}for(const x of XC){K.box(W,x+17.5-.75,0,0,x+17.5+.75,H1,.12,'kb');K.box(GR,x+17.5-.82,-.6,0,x+17.5+.82,1.05,.24,'kb')}
  for(const y of[1.6,2.4,3.2,4,4.8,5.6])for(const[a,b]of[[0,5.6],[29.4,35]])K.box(mat('plaster','#cbb274'),a,y,-.01,b,y+.035,.012,'kblr')});
 K.sweep(W,rect(-17.5,0,17.5,7),[[0,H1-.05],[.16,H1],[.16,H1+.2],[0,H1+.28]]);
 // the pylons beside the columns and the deep loggia between them
 for(const[a,b]of[[-17.5,-11.9],[11.9,17.5]]){K.wall(Y,[a,0],[b,0],H1,HC+.2);K.on([a,0],[b,0],H1,l=>{const m=l/2;K.box(Y,m-1.05,1.1,.0,m+1.05,7.2,.05,'kb');K.box(GOLD,m-.95,.75,0,m+.95,1.05,.08,'k');for(const s of[-1,1]){const x=m+s*1.75;K.box(W,x-.42,.35,0,x+.42,7.9,.34,'k');K.box(W,x-.52,.0,0,x+.52,.36,.44,'k');K.box(W,x-.55,7.9,0,x+.55,8.2,.46,'k')}K.box(W,m-2.45,8.2,0,m+2.45,8.75,.42,'k');K.box(W,m-2.6,8.75,0,m+2.6,8.95,.6,'k');K.box(W,m-1.2,1.05,0,m-1.03,7.4,.1,'k');K.box(W,m+1.03,1.05,0,m+1.2,7.4,.1,'k');K.box(W,m-1.2,7.2,0,m+1.2,7.4,.1,'k')});
  const s=a<0?b:a;K.wall(Y,[s,a<0?0:4.2],[s,a<0?4.2:0],H1,HC+.2)}
 for(const s of[-1,1])K.wall(Y,[s*17.5,s>0?0:7],[s*17.5,s>0?7:0],0,HC+.2);
 K.flat(PALE,rect(-11.9,0,11.9,4.2),H1+.02);K.flat(W,rect(-11.9,0,11.9,4.2),HC,{up:false});
 {// back wall of the loggia: two rows of windows in tall ornamented frames
  const o=K.bays(-11,11,4.4,i=>[{y:.35,w:1.15,h:2.3,d:.3,st:win},{y:4.3,w:1.25,h:2.2,d:.3,arch:true,st:win}]).map(q=>({...q,x:q.x+11.9}));K.wall(Y,[-11.9,4.2],[11.9,4.2],H1,HC,o,{mr:W});
  K.on([-11.9,4.2],[11.9,4.2],H1,()=>{for(let i=0;i<5;i++){const x=11.9-8.8+i*4.4,f=lattice(.42),P=(u,v)=>{const cx=u-1.25,arc=v>7.2?Math.hypot(cx,v-7.2)>1.25:false,wd=Math.abs(cx)<.68&&(v>.28&&v<2.72||v>4.24&&v<6.5-(Math.abs(cx)>.4?.3:0));return arc||wd?-1:Math.max(f(u,v),Math.abs(cx)>1.12||v>7.2&&Math.hypot(cx,v-7.2)>1.12?1:0)};K.relief(PALE,x-1.25,.05,2.5,8.4,.0,.07,P,.075)}})}
 for(const x of XC){K.box(W,x-.75,H1,-.12,x+.75,H1+.6,1.42,'b');K.box(BR,x-.77,H1+.32,-.14,x+.77,H1+.55,1.44,'');K.frustum(W,x,H1+.6,.65,1.34,HC-H1-1.45,1.12);K.box(W,x-.62,HC-.95,.03,x+.62,HC-.85,1.27,'');K.frustum(GOLD,x,HC-.85,.65,1.16,.7,1.6);K.box(GOLD,x-.85,HC-.15,-.2,x+.85,HC,1.5,'');for(const z of[3.7])K.frustum(W,x,H1,z,1,HC-H1-.8,.86);K.frustum(GOLD,x,HC-.8,3.7,.9,.8,1.25)}
 for(let i=0;i<5;i++)K.balustrade(W,[[XC[i]+.8,.45],[XC[i+1]-.8,.45]],H1+.05,{h:.95,gap:.27,post:9,r:.09});
 // entablature: carved band, frieze with figures, cornice, green skirt and the crest of horns
 const F0=rect(-17.6,-.1,17.6,7);K.prism(W,F0,HC,HC+3.2,{top:null,bottom:W});
 K.on([-17.6,-.1],[17.6,-.1],HC,()=>{K.relief(GOLD,.05,.02,35.1,.55,.02,.1,horns(.55,.6),.055);K.relief(GOLD,5.75,.75,23.7,1.95,.02,.24,figures(1.95,3),.07);K.box(W,5.6,.62,0,29.6,.76,.16,'k');for(const x of[1.4,30.8])K.relief(GOLD,x,1.1,3,1.2,.02,.1,horns(1.2,1),.06)});
 for(const[a,b]of[[[-17.6,7],[-17.6,-.1]],[[17.6,-.1],[17.6,7]]])K.on(a,b,HC,l=>K.relief(GOLD,.05,.02,l-.1,.55,.02,.1,horns(.55,.6),.08));
 K.sweep(W,F0,[[0,HC+3],[.2,HC+3.1],[.28,HC+3.35],[1.15,HC+3.5],[1.2,HC+3.95],[1.42,HC+4.25],[1.42,HC+4.4],[.6,HC+4.42]]);K.dentils(W,[-17.6,-.1],[17.6,-.1],HC+3.1,{w:.24,h:.24,d:.3,gap:.48,z:.2});
 K.sweep(G,F0,[[1.35,HC+4.42],[.35,HC+5],[.35,HC+5.1],[-1,HC+5.1]]);K.flat(G,F0,HC+5.05);
 const crest=(P,y)=>{for(let i=0;i+1<P.length;i++)K.on(P[i],P[i+1],y,l=>{K.box(W,0,0,-.08,l,.12,.08,'b');K.box(W,0,.98,-.05,l,1.06,.05,'');const n=Math.round(l/.95);for(let j=0;j<n;j++)K.horn(W,l*(j+.5)/n,.1,l/n*.95,.9,0,.045)})};
 crest([[17.4,6.5],[17.4,.2],[-17.4,.2],[-17.4,6.5]],HC+5.1);K.flag(0,HC+5,3.4,8,'#1aa9c4');
 // ---- the body: front shoulders 52 m wide, long sides with white pilasters
 const B0=[[26.1,6.8],[27.1,9],[27.4,20.8],[26.4,20.9],[27.4,79.4],[27.6,89.6],[-24.2,90.4],[-25.4,22.5],[-26.4,22.6],[-26.6,9.7],[-25.8,7]],HB=15.6;
 K.prism(GR,grow(B0,.2),-1.6,1.05,{top:GR});
 const E=(A,B,o=[])=>K.wall(Y,A,B,0,HB,o,{mr:W});
 E([17.5,6.8],[26.1,6.8]);E([-25.8,7],[-17.5,7]);
 K.on([17.5,6.8],[26.1,6.8],0,()=>K.box(mat('plaster','#8fa3b5'),1.9,6.3,0,6.7,14.3,.1,'k'));K.on([-25.8,7],[-17.5,7],0,()=>K.box(mat('plaster','#c98a48'),1.6,6.3,0,6.4,14.3,.1,'k'));
 for(const[A,B]of[[[27.1,9],[26.1,6.8]],[[27.4,20.8],[27.1,9]],[[26.4,20.9],[27.4,20.8]],[[-25.8,7],[-26.6,9.7]],[[-26.6,9.7],[-26.4,22.6]],[[-26.4,22.6],[-25.4,22.5]],[[-24.2,90.4],[27.6,89.6]]])E(B,A);
 for(const[A,B]of[[[26.4,20.9],[27.4,79.4]],[[27.4,79.4],[27.6,89.6]],[[-24.2,90.4],[-25.4,22.5]]]){const L=Math.hypot(A[0]-B[0],A[1]-B[1]),n=Math.round(L/4.2),o=K.bays(.6,L-.6,4.2,()=>[{y:1.7,w:1.5,h:2.7,st:win},{y:6.9,w:1.6,h:4.6,st:{...win,rows:[.36,.7]}},{y:12.5,w:1.4,h:1.35,st:{...win,rows:[]}}]);
  E(A,B,o);K.on(A,B,0,l=>{for(const q of o){K.trim(W,q,.14,.08,{sill:q.y<12});if(q.y===6.9)K.box(W,q.x-.35,q.y+q.h+.18,0,q.x+q.w+.35,q.y+q.h+.4,.3,'k')}for(let i=0;i<=n;i++){const x=.6+(l-1.2)*i/n;K.box(W,x-.42,H1,0,x+.42,14.3,.26,'kb');K.box(W,x-.52,14,0,x+.52,14.3,.34,'k');K.box(W,x-.5,H1,0,x+.5,H1+.4,.33,'k')}K.pipe(W,.25,0,HB-.4)})}
 K.sweep(W,B0,[[0,H1-.05],[.16,H1],[.16,H1+.2],[0,H1+.28]]);K.sweep(W,B0,[[0,HB-1.2],[.12,HB-1.15],[.14,HB-.45],[.75,HB-.35],[.8,HB],[1.05,HB+.25],[1.05,HB+.38],[.3,HB+.4]]);K.sweep(G,B0,[[1,HB+.4],[-1.4,HB+1.1]]);K.railing(mat('metal','#3e6b58'),grow(B0,.35),HB+.55,{h:.8,gap:.35,r:.02,closed:true});
 // green roof over the hall, sloping up to the stage tower
 {const y=HB+1.05,a=grow(B0,-1.3);K.flat(G,a,y);K.at(0,0,48,Math.PI/2,()=>K.hip(G,-1,-23,39,23,y,5.2,{e:.2}));for(let z=12;z<46;z+=3)for(const s of[-1,1])K.bar(G,[s*22.6,y+.3,z],[s*.3,y+5.25,z],.05,4)}
 // ---- the stage tower: a broad gable to the front
 {const T=rect(-16.7,46.4,18.9,73),y=31;K.prism(Y,T,HB,y,{top:null});K.prism(Y,rect(-16.4,73,19,90),HB,25,{top:G});K.sweep(W,T,[[0,y-7],[.12,y-6.95],[.12,y-6.7],[0,y-6.6]]);K.sweep(G,T,[[0,y-7.6],[.25,y-7.5],[0,y-7.3]]);K.sweep(W,T,[[0,y-1],[.1,y-.95],[.55,y-.4],[.6,y]]);K.sweep(W,rect(-16.4,73,19,90),[[0,24],[.5,24.6],[.55,25]]);
  K.at(1.1,0,59.7,Math.PI/2,()=>{K.hip(G,-13.3,-17.8,13.3,17.8,y,3.9,{e:.7,gable:true,mg:Y})});K.box(G,-2,y+3.4,56,4.2,y+5.2,63);
  for(const z of[76,80,84,88])for(const x of[19])K.box(GL,x,19,z-1,x+.05,21,z+1,'l')}
 // ---- wings at the back round the yard
 for(const[x0,x1]of[[-39.7,-14.4],[19.2,44.5]]){const z0=102.6,z1=116.2,P=rect(x0,z0,x1,z1),st={m:W,g:GL,cols:2,rows:[.65]};K.prism(GR,grow(P,.15),-1.5,.8,{top:GR});for(const[A,B]of[[[x0,z0],[x1,z0]],[[x1,z0],[x1,z1]],[[x1,z1],[x0,z1]],[[x0,z1],[x0,z0]]]){const l=Math.hypot(A[0]-B[0],A[1]-B[1]),o=K.bays(.5,l-.5,3.4,()=>[{y:1.4,w:1.3,h:2.1,st},{y:5.6,w:1.3,h:2.1,st}]);K.wall(Y,A,B,0,9.6,o);K.on(A,B,0,()=>o.forEach(q=>K.trim(W,q,.12,.06)))}K.sweep(W,P,[[0,9],[.4,9.4],[.45,9.6]]);K.hip(G,x0,z0,x1,z1,9.6,3,{e:.6})}
 K.prism(Y,rect(-14.4,105.4,19.2,116),-1,7.6,{top:G});K.sweep(W,rect(-14.4,105.4,19.2,116),[[0,7],[.35,7.4],[.4,7.65]]);
 // ---- lamps with clocks and notice boards on the terrace
 for(const s of[-1,1]){const x=s*17.6,z=-7.4;K.prism(RED,circle(x,z,1.25,8,.39),-1,.55);K.prism(RED,circle(x,z,.95,8,.39),.55,1.25);K.lathe(W,x,z,[[.42,1.25],[.45,1.6],[.24,1.8],[.2,2.3],[.27,2.5],[.18,2.7],[.13,6.4],[.24,6.6],[.24,6.75]],12,{sm:true});K.ball(BR,x,7.3,z,.5,12);const g=mat('plaster','#f4efe2','lamp');for(let i=0;i<5;i++){const a=i*Math.PI*2/5;K.bar(BR,[x,6.75,z],[x+Math.cos(a)*.95,7,z+Math.sin(a)*.95],.035,5);K.ball(g,x+Math.cos(a)*.95,7.3,z+Math.sin(a)*.95,.24,9)}K.ball(g,x,8.15,z,.26,9);
  K.at(s*24.6,0,-5,0,()=>{K.box(W,-1.9,-.5,-.5,1.9,.35,.5,'b');for(const u of[-1.45,1.45])K.box(W,u-.3,.35,-.3,u+.3,2.7,.3,'b');K.box(W,-2.1,2.7,-.6,2.1,3.1,.6);K.box(mat('plaster','#cfd8dc'),-1.05,.8,-.12,1.05,2.4,.12)})}
 // the long basin in front with its row of jets
 const P=[[-24.4,-41],[23,-41.3],[23,-30.5],[-24.4,-30]],g0=K.gnd(-.7*1,-36)+.14;K.basin(RED,P,g0,{h:.75,w:.7,water:.45,deep:.8});for(let i=0;i<9;i++)K.jet(-20+i*4.8,g0+.45,-35.8,i%2?5.5:8.5,.55);for(let i=0;i<22;i++)K.arc([-22+i*2.05,g0+.5,-31.6],[-22+i*2.05,g0+.45,-34.6],1.5)})}
