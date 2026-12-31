// Zone nomad: Tole bi from Uraz Isaev west to Aitiev, both sides, 276 m. Outlines, addresses, the bus stop: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView drives
// 6349993 of 14 November, 6312841 of 3 November, 6198809 of 7 October (down Aitiev) and 4980985 of 28 March 2022 (down Nurmakov, no leaves). Trades of the shops: open lists of addresses.
// Written by a = metres west of Isaev along the street and c = metres north of the southern half of the road (its kerbs lie at c = -3.2 and 15.4 in the east, -4.8 and 16.7 in the west): at(a, c). Format: README.md here.
// On no picture: houses 150 and 152 behind the trees but for the west end of 152, the yards, the place of the next masts of the power line. Signs carry the general words of the game. The upper storeys of the arcade before 171 are read from two frames.
import {S as SHELL} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {BAY,bays} from '../series.js';
import {five,stalin,door,board,walls,shopSigns,showcase,displayWindow,sign,streetObjects,roadSign,crossingArm,arcadeWall,pickets,planter,globeFence,pylon,balconyColumns} from './street-kit.js';
const A=[-3660,731],U=[-.99519,.0977],N=[-.0977,-.99519],WEST=264.4,EAST=84.4,NORTH=354.4;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p)),flat=P=>P.flat();

// ---------------------------------------------------------------- houses
const GATE='tole-bi-14 gate',STONE='#cbbcae',gate=(a0,a1,o)=>({ring:flat(strip(a0,a1,-31.9,-46.8)),kind:4,k:10,sd:.7,lv:7,h:23.2,wall:STONE,shape:0,one:GATE,...o});
export const houses=[
 // north: 165, five storeys of beige slabs with loggias; 171 yellow, 173 pale green, both of two storeys; 173A of three, ochre plaster
 [...at(72,41),SHELL(5,'#968b78',{h:16.9,shape:0,sd:.638,plinth:C('#6b6055')})],
 [...at(195,43),stalin({lv:2,h:7.8,wall:'#bf9f5e',roof:'#6a4a38',plinth:'#64533f'})],
 [...at(230.6,41),stalin({lv:2,h:7.8,wall:'#a9d8bb',roof:'#b3b8ba',plinth:'#8b8d86'})],
 [...at(258,53),stalin({lv:3,h:10.8,wall:'#b0825f',roof:'#8a8c8d',plinth:'#5c4a3b'})],
 // south: long slabs; 156 of seven storeys, white stone; the house over Aitiev is built below; 160 goes on to the west
 [...at(97,-36),five('panel',{wall:'#c9c5ba',sd:.8})],[...at(30,-42),five('panel',{wall:'#b9b0a1',sd:.6})],
 [...at(210,-37),SHELL(7,'#e9e4d8',{h:23.2,shape:0,balconies:false,plinth:C('#6f6a60')})],[...at(286,-39),{gone:true}],[...at(360,-37),{lv:7,kind:3,k:12,sd:.4,wall:'#aaa498',h:23.2,shape:0,shops:2}]];
export const build=[
 // the house over Aitiev: six storeys over two passages, the western part stands on the ground
 gate(281.8,291.1),gate(269.5,281.9,{min:6.2}),gate(269.5,271,{k:15,lv:1,h:6.3,sd:.3}),gate(275.6,278,{k:15,lv:1,h:6.3,sd:.3}),
 // the porch of 165
 {ring:flat(strip(49.4,55,30.2,36.3)),kind:4,k:8,sd:.4,lv:1,h:4.1,wall:'#c4b796',shape:0,roof:'#77736a'}];
const w165=a=>35.4+(a-21.4)*.004;
export const fronts=[[66.5,0],[80,58],[94.5,11],[103.6,1]].map(([a,k])=>door(at(a,w165(a)),k)).concat([[261,36.1,0],[254.6,35.9,4],[222.6,33,8],[195,36.2,2]].map(([a,c,k])=>door(at(a,c),k)));

// ---------------------------------------------------------------- the ground
/** the map draws a strip of soil and a ditch between the road and the bus bay */
export const wide=[[at(176.6,-2.2),at(212.3,-2.4),at(212,-5.28),at(177.4,-5.1)]];
/** no ditch on any picture: trees stand in a strip of soil behind the kerb */
export const lawn=[strip(3,128,14.8,18.4),strip(3,128,-6.4,-2.6),strip(150,232,-6.2,-2),strip(238,259,-6.6,-2.4),strip(272,278.6,-34.5,-16),strip(279.4,286,-34.5,-15)];
/** a strip of dry soil grass with a wavy edge, close in colour to the dry lawn beside it */
const soil=(a0,a1,c0,c1)=>{const n=6,lo=[],hi=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;lo.push(at(a,c0+.28*Math.sin(i*2.3+a0)));hi.push(at(a,c1+.28*Math.sin(i*1.7+a0+1.4)))}return[0,[...lo,...hi.reverse()],[76,63,38,104]]};
export const inlay=[
 // before the shops of 165, with the walk to its porch
 [2,[at(55,23.3),at(108,23.5),at(108,35.68),at(55,35.48)]],
 // strips of dry soil along the kerb in the west, open at the crossing and at the drive
 soil(217.4,243,16.5,18.1),soil(249.6,256.6,17.1,18.7),soil(263.4,272.6,17.1,18.7),
 // walks to the doors of 171, 173 and 173A
 [2,[at(201.7,21),at(204.1,21),at(204.1,36.25),at(193,36.25),at(193,33.6),at(201.7,33.6)]],[2,strip(220.6,224.6,21.1,33.1)],
 [2,[at(264.6,21.6),at(267.6,21.6),at(269.4,30),at(269.4,36),at(250.6,35.7),at(250.6,30.4),at(264.6,30.4)]],
 // through the house over Aitiev
 [2,strip(271.1,275.5,-31.5,-47.4),null,true],[2,strip(278.1,281.7,-31.5,-47.4),null,true]];
export const clear=[strip(54,109,23.6,35.4),strip(186,205,21.6,36),strip(249,270,29,36),strip(219.6,225.6,21,33),strip(270,284.6,-31.8,-22),strip(123.6,131.9,-30,-12.5)];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // old tall elms right behind the kerb before the shops of 165, thick leaning trunks, gaps between them
 [59.4,18.6,17.5,'street'],[67.8,18.1,19,'street'],[75.6,18.8,16.2,'street'],[84.4,18.2,18.4,'street'],[93.2,18.9,15.8,'street'],[102.6,18.3,18.8,'street'],
 // the corner garden west of Nurmakov
 [147.5,23.4,12.5,'elm'],[153.6,25.6,9,'birch'],[158.4,22.6,14.5,'street'],[162.6,27.2,10,'elm'],[165.8,23,16.5,'street'],[157.2,30.4,8,'birch'],
 // between the troughs before the wooden fence; one leans in the photographs, none is as tall as the next
 [181.8,17.5,11.5,'elm'],[185.9,17.8,15,'street'],[192.4,17.4,9.5,'elm'],[195,17.9,13.5,'street'],[199.4,17.3,16,'street'],[204.9,17.6,10.5,'elm'],[208.6,17.4,14,'street'],
 // the strip before 173 and 173A
 [218.7,17.5,16.5,'street'],[219.8,17.1,14.5,'street'],[220.9,17.6,17.5,'street'],[229.8,17.2,12,'elm'],[233.2,23.2,10.5,'elm'],[237.6,17.3,14.5,'street'],[241.2,23.8,8,'birch'],[252.2,17.8,12.5,'elm'],[255.4,24.4,11,'elm'],[261.8,25.6,9,'birch'],[268.8,17.8,17,'street']];
const HEDGE=[];for(const[a0,a1]of[[9.4,47.6],[110,121]])for(let a=a0;a<a1;a+=1.12){const v=Math.sin(a*12.9898)*43758.5453,k=v-Math.floor(v);if(k>.07)HEDGE.push([a,24.5+k*.25,.9+k*.35,4])}
export const trees=[...TREES,...HEDGE].map(([a,c,...o])=>[...at(a,c),...o]);
export const boards=[board(at(9.8,16.6),WEST,0,1),board(at(107.6,16.7),WEST,3,1),board(at(154.8,18.2),WEST,6,1),board(at(161,-4.1),EAST,4,1)];
/** lights and blue boards over the lanes, before Nurmakov on both ways */
export const masts=[[...at(113.4,16.6),WEST,9],[...at(155.4,-3.7),EAST,9]];
export const wires=[{P:[...at(8,5.95),...at(272,5.95)],w:10.2}];
export const things=[[...at(235,-6.7),NORTH,'stop'],[...at(231.2,-7.4),NORTH,'bin'],[...at(149.6,22.4),174.4,'cabinet_wide'],[...at(151.9,22.2),174.4,'cabinet'],[...at(146.4,20.3),174.4,'bin'],[...at(109.4,22.9),174.4,'bin']];
const PALES=[[183.6,201.2],[204.4,209.2]],GLOBES=[[241.7,244],[248.7,251.2]];
/** solid only: draw() makes the picture */
export const fences=[...PALES.map(([a,b])=>({kind:5,h:1.25,P:line([a,21.6],[b,21.6])})),...GLOBES.map(([a,b])=>({kind:5,h:1.7,P:line([a,33.8],[b,33.8])})),
 {kind:5,h:3,P:line([188.4,24.2],[197.6,24.2],[197.6,29.8],[188.4,29.8],[188.4,24.2])},{kind:5,h:1,P:line([60.4,35.4],[60.4,30.2],[58.4,30.2])}];
/** no railings at Nurmakov on any picture */
export const noRails=[[-3850,715,-3745,765]];
export const paint=(a,b,w=.15,kind=0,v)=>{const p=at(...a),q=at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[+((p[0]+q[0])/2).toFixed(2),+((p[1]+q[1])/2).toFixed(2),(q[0]-p[0])/l,(q[1]-p[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
/** the letter of the bus lane, read by those who ride west (g = -1) or east */
export const letter=(a,c,g)=>[paint([a,c],[a+3.4*g,c-.6],.22),paint([a,c],[a+3.4*g,c+.6],.22),paint([a+2.3*g,c-.4],[a+2.3*g,c+.4],.3)];
/** places that were mended, with a seam of tar round them, and cracks */
export const patch=(a,c,l,w,v)=>[paint([a-l/2,c],[a+l/2,c],w,4,v)];
export const crack=P=>P.slice(1).map((p,i)=>paint(P[i],p,.045,2,.7));
export const marks=[...[[22,11.4,3.6,2.1,.32],[47,2.2,6.5,1.1,.42],[63,8.9,2.4,2.6,.3],[88,12.8,8,.9,.4],[101,.4,3.1,1.9,.36],[168,11.8,5.4,1.5,.38],[187,3.1,2.6,2.3,.3],[206,8.4,9.5,.8,.44],[224,.3,3.4,2.2,.34],[243,13.4,2.2,1.8,.42]].flatMap(p=>patch(...p)),
 ...[[[34,14.6],[34.6,11.9],[34,9],[35,6.2]],[[71,4.9],[74.4,5.2],[78,4.7],[82.5,5.3]],[[179,13.9],[179.7,10.8],[179.1,8]],[[215,4.4],[219,4.8],[223.6,4.2],[228,4.9]]].flatMap(crack),
 ...[[76,13.7],[183,14.1],[204,14.2]].flatMap(([a,c])=>letter(a,c,-1)),...[[92,-1.5],[34,-1.5],[219,-1.1]].flatMap(([a,c])=>letter(a,c,1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={h165:onWall([72,41],[122.4,35.8],[21.4,35.4]),h171:onWall([195,43],[207.2,36.3],[183.1,36.1]),h173:onWall([230.6,41],[241.3,33.8],[220.4,32.9]),e173:onWall([230.6,41],[220.4,32.9],[219.7,48.7]),
 h173a:onWall([258,53],[264.4,36.2],[251.6,35.8]),e173a:onWall([258,53],[251.6,35.8],[250.8,70.6]),h156:onWall([210,-37],[154.7,-29.2],[269.4,-30]),porch:onWall([52,33],[55,30.2],[49.4,30.2])};
const RED=[.24,.03,.025],GREEN=[.02,.17,.09],YELLOW=[.48,.33,.045],WINE=[.2,.025,.03],PURPLE=[.14,.05,.24],BRONZE=[.12,.05,.03],CREAM=C('#cbbf9f'),CONCRETE=C('#787770'),TIN=C('#54463b'),TROUGH=C('#5b5654'),BROWN=C('#59524b');
export function draw(kit){
 const{S,X,Z,here,y,rod,wire}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 const bay=(W,k)=>{const n=Math.floor((W.L-.9)/3);return .45+(k+.5)*(W.L-.9)/n};
 /** narrow runs of rain from the top of a wall. They keep to the piers between the windows: each goes to the nearest edge of a bay, b = width of the bays */
 const runs=(W,top,list,col,b=3)=>{const d=(W.L-.9)/Math.max(1,Math.floor((W.L-.9)/b));for(const[v,w,l]of list){const u=.45+Math.round((v-.45)/d)*d;S.trim.quad(W.at(u-w/2,top-l,.025),W.at(u+w/2,top-l,.025),W.at(u+w/2,top,.025),W.at(u-w/2,top,.025),[W.nx,0,W.nz],null,col)}};
 /** a stone face with joints and dirt: colour linear, dirt 0…255 (higher = darker at the foot) */
 const slab=(P,n,c,dirt)=>S.slab.face(P,n,P.map((_,i)=>[...c.map(v=>Math.round(v*255)),Array.isArray(dirt)?dirt[i]:dirt]),P.map(p=>[p[0]+p[2],p[1]]));
 /** a dark window with a round head and a frame of brown wood */
 const arched=(W,u,h,w,hh)=>{const p=(k,q,o)=>W.at(u+Math.cos(k)*q,h+hh+Math.sin(k)*q,o),n=[W.nx,0,W.nz],r=w/2;W.B(S.met,u,h+hh/2,.05,w+.24,hh,.14,BRONZE);W.B(S.met,u,h+hh/2,.09,w-.1,hh-.1,.1,[.05,.06,.075]);
  for(let j=0;j<6;j++){const a=j*Math.PI/6,b=a+Math.PI/6;S.met.quad(p(a,r-.05,.14),p(b,r-.05,.14),p(b,0,.14),p(a,0,.14),n,null,[.05,.06,.075]);S.met.quad(p(a,r-.05,.15),p(a,r+.13,.15),p(b,r+.13,.15),p(b,r-.05,.15),n,null,BRONZE)}W.B(S.met,u,h+hh/2+.2,.16,.07,hh+.5,.03,BRONZE);W.B(S.met,u,h+hh,.16,w,.07,.03,BRONZE)};
 // ---- 165: a red awning, a long yellow board, dark shops; all on a foot of brown stone
 {const W=wall('h165');if(W){const u=a=>122.4-a;W.B(S.trim,u(84.6),-.25,.06,46,.9,.14,BROWN);W.B(S.trim,u(84.6),4.35,.5,46,.18,1,C('#9c9484'));
  shopSigns(kit,wall,[['h165',u(71),u(62.4),3.35,1.25,RED],['h165',u(107),u(90),3.65,0,DARK,WINE,DARK]]);W.B(S.met,u(80.6),3.65,.2,15,.95,.3,YELLOW);
  sign(kit,W,u(80.6),5.2,3.65,{text:'Сувениры',color:RED,height:.7,offset:.42,depth:.06});
  for(const[a,w,t]of[[75,4.6,'clothes'],[85.4,5,'showcase'],[70,2.4,'food'],[90.9,2.6,'salon'],[99.2,4.4,'bakery']])displayWindow(kit,W,u(a),w,{trade:t})}}
 {const q=place(57.7,32.8);if(q){/* the porch: a flat roof on six pillars, a balustrade */q.B(S.trim,0,0,3.75,5.6,.4,5.4,CREAM);q.B(S.trim,0,-.1,4,5.9,.12,5.8,CREAM.map(v=>v*.8));
  for(const u of[-1.6,.5,2.5])q.B(S.trim,u,-2.4,1.7,.34,3.8,.34,CREAM,false),q.post(u,-2.4,.24);q.B(S.trim,2.5,.4,1.7,.34,3.8,.34,CREAM,false);
  for(const h of[.12,.86]){q.B(S.trim,1.7,-2.4,h,1.5,.14,.22,CREAM);q.B(S.trim,2.5,0,h,.22,.14,4.8,CREAM)}for(let k=0;k<5;k++)q.B(S.trim,1.1+k*.3,-2.4,.5,.12,.62,.12,CREAM);for(let k=0;k<14;k++)q.B(S.trim,2.5,-2.1+k*.33,.5,.12,.62,.12,CREAM)}
  const W=wall('porch');if(W)W.B(S.trim,W.L/2,3.9,.1,W.L+.3,.3,.24,CREAM.map(v=>v*.85))}
 // ---- 171: windows with round heads above, a brown roof over the ground floor
 {const W=wall('h171');if(W){const n=Math.floor((W.L-.9)/3);for(let k=0;k<n;k++)arched(W,bay(W,k),4.35,1.55,1.25);for(let k=0;k<4;k++){const l=(W.L-1)/4;S.trim.quad(W.at(.5+k*l,3.05,1.3),W.at(.5+(k+1)*l,3.05,1.3),W.at(.5+(k+1)*l,3.75,.06),W.at(.5+k*l,3.75,.06),[W.nx*.5,.86,W.nz*.5],null,[.13,.045,.035].map(v=>v*(1+k%2*.25)));W.B(S.met,.5+(k+.5)*l,2.98,1.28,l,.2,.05,WINE)}W.B(S.trim,W.L/2,7.5,.1,W.L+.2,.26,.24,C('#e6cf94'));runs(W,7.4,[[2.2,.18,1.6],[5.8,.26,2.4],[9.1,.14,1.2],[12.8,.22,2.0],[16.4,.12,1.7],[19.5,.24,2.5],[22.4,.16,1.3]],C('#9f8350'))}}
 // ---- the arcade before it: two walls of grey concrete under a roof that falls to the east
 {const q=place(193,27);if(q){const top=u=>4.7+u*.42,low=[[-3.1,0,1.5,.8],[-1,0,1.5,.8],[1.1,0,1.5,.8],[3.2,0,1.5,.8]],high=[[3.35,3.05,4.75,.75],[1.45,3.05,4.1,.68],[-.2,3.05,3.55,.45]];
  for(const v of[-2.65,2.65])arcadeWall(q,-4.5,4.5,v,.3,top,[...low,...high],CONCRETE);q.B(S.trim,0,0,2.8,9,.16,5.2,CONCRETE.map(v=>v*.8));
  const E=[[-4.9,-3.1],[4.8,-3.1],[4.8,3.1],[-4.9,3.1]];for(const[o,s]of[[.2,1],[.06,-1]])q.Q(S.trim,E.map(([u,v])=>[u,v,top(u)+o]),[-.39*s,0,.92*s],s>0?TIN:TIN.map(v=>v*.45));for(const s of[-1,1])q.Q(S.trim,[[-4.9,s*3.1,top(-4.9)+.02],[4.8,s*3.1,top(4.8)+.02],[4.8,s*3.1,top(4.8)+.2],[-4.9,s*3.1,top(-4.9)+.2]],[0,s],TIN);
  for(const u of[-4.9,4.8])q.B(S.trim,u,0,top(u)+.1,.06,.2,6.2,TIN);for(let v=-2.6;v<2.7;v+=.65)q.Q(S.trim,[[-4.9,v,top(-4.9)+.23],[4.8,v,top(4.8)+.23],[4.8,v+.06,top(4.8)+.23],[-4.9,v+.06,top(-4.9)+.23]],[-.39,0,.92],TIN.map(v=>v*.7))}}
 // ---- its fence: pales on a wall of stone, a gate with a round head, troughs of dark stone at the kerb
 PALES.forEach(([a,b],i)=>{const n=Math.round((b-a)/2.5),d=(b-a)/n;for(let k=0;k<n;k++)pickets(place(a+d*(k+.5),21.6),d,{seed:i*9+k})});
 {const q=place(202.8,21.6);if(q){arcadeWall(q,-1.6,1.6,0,.42,()=>3.5,[[0,0,1.75,1.05]],CONCRETE);q.B(S.trim,0,0,3.56,3.4,.12,.56,CONCRETE);for(const u of[-1.35,1.35])q.post(u,0,.28)}}
 for(const[a,l,h]of[[183.9,1.9,.62],[188.6,2.3,.7],[197.3,1.8,.6],[202.4,3.2,.42],[206.9,1.7,.66]])planter(place(a,17.6),l,h<.5?1.3:.62,h,TROUGH);
 planter(place(154.8,18.2),4.4,1.2,.72,TROUGH);
 // ---- 173: a white cornice, little gables over the upper windows, a balcony, boards of the textile shop
 {const W=wall('h173');if(W){const n=Math.floor((W.L-.9)/3);W.B(S.trim,W.L/2,7.45,.12,W.L+.3,.3,.3,PALE);W.B(S.trim,W.L/2,3.75,.05,W.L,.14,.12,PALE);
  for(let k=0;k<n;k++){const u=bay(W,k),t=W.at(u,6.95,.16);W.B(S.trim,u,6.3,.09,1.9,.13,.2,PALE);S.trim.quad(W.at(u-.95,6.36,.16),W.at(u+.95,6.36,.16),t,t,[W.nx,0,W.nz],null,PALE)}
  const b=bay(W,1);W.B(S.trim,b,3.98,.6,3,.16,1.2,PALE);W.B(S.met,b,4.4,1.16,3,.62,.05,C('#6b2b2c'));for(const e of[-1.48,1.48])W.B(S.met,b+e,4.4,.6,.05,.62,1.1,C('#6b2b2c'));W.B(S.met,b,4.85,1.17,3.04,.05,.06,DARK);
  sign(kit,W,bay(W,3),3,3.35,{text:'КИІМ • ОДЕЖДА',color:PURPLE,height:.7});W.B(S.met,bay(W,4),1.7,.12,.9,2,.08,PURPLE);for(const[k,h]of[[2,5],[5,2.4]])W.B(S.met,Math.min(bay(W,k)+1.4,W.L-.6),h,.24,.78,.55,.34,[.6,.6,.57])}
  const E=wall('e173');if(E)E.B(S.trim,E.L/2,7.45,.12,E.L+.3,.3,.3,PALE)}
 // ---- 173A: a chemist and a grocer behind brown stone, glazed balconies over them
 {const W=wall('h173a');if(W){W.B(S.trim,W.L/2,-.3,.12,W.L,1.1,.24,BROWN);for(const u of[.35,W.L/2-.2,W.L-.4])W.B(S.trim,u,1.5,.12,.7,3,.22,BROWN);
  W.B(S.met,3.3,3.45,.7,6.6,.8,1.3,RED);W.B(S.met,9.7,3.45,.7,6.1,.8,1.3,GREEN);sign(kit,W,3.3,5,3.45,{text:'ДҮКЕН • МАГАЗИН',color:RED,height:.62,offset:1.38,depth:.05});sign(kit,W,9.7,5.2,3.45,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.62,offset:1.38,depth:.05});
  for(const[u,w,t]of[[1.35,1.1,'food'],[5.5,1.3,'office'],[7.4,1.1,'pharmacy'],[11.8,1,'pharmacy']])displayWindow(kit,W,u,w,{trade:t});
  for(const l of[1,2]){const v=.7+l*3.27;W.B(S.trim,W.L/2,v-.1,.65,3.1,.16,1.3,PALE.map(c=>c*.8));if(l===1){W.B(S.met,W.L/2,v+.45,1.24,3.1,.9,.06,C('#8a7a5c'));for(const e of[-1.52,1.52])W.B(S.met,W.L/2+e,v+.45,.65,.06,.9,1.2,C('#8a7a5c'))}
   else{W.B(S.trim,W.L/2,v+.45,.65,3.1,.95,1.26,PALE);showcase(kit,W,W.L/2,3,{bottom:v+.92,top:v+2.3,depth:1.24});for(const e of[-1.5,-.5,.5,1.5])W.B(S.trim,W.L/2+e,v+1.6,1.24,.07,1.45,.06,PALE);W.B(S.trim,W.L/2,v+2.4,.68,3.2,.12,1.4,PALE)}}}
  const E=wall('e173a');if(E){E.B(S.trim,1.7,1.4,.1,3.4,3.6,.2,BROWN);E.B(S.met,1.9,3.45,.16,3.4,.8,.24,GREEN)}
  if(W)runs(W,10.4,[[1.2,.16,1.6],[3.1,.22,2.2],[5.4,.12,1.2],[7.6,.24,2.5],[9.9,.14,1.7],[11.8,.2,1.4]],C('#96735a'));
  const q=place(267.9,34.4);if(q){/* a machine for payments under a hood */const o=[.72,.4,.02];q.B(S.met,0,0,.95,.85,1.95,.75,o,false);q.B(S.met,0,-.15,2.1,.95,.34,1.05,o);q.B(S.met,0,-.4,.62,.7,.9,.05,RED);q.B(S.met,0,-.4,1.45,.5,.45,.04,[.04,.06,.09]);q.post(0,0,.45)}}
 for(const[a,b]of GLOBES)globeFence(place((a+b)/2,33.8),b-a);
 // ---- 156: a dark board and lit windows at the west end
 {const W=wall('h156');if(W){balconyColumns(kit,W,[1,3,6,8,11,13,16,18,21,24],{lv:7,h:23.2,k:10,colors:['#d9d5ca','#c9c5ba','#e8e3d8','#b8b5ad','#d4cfc1'],some:.7,seed:4});runs(W,22.6,[[4,.25,2.2],[9.5,.18,3.4],[14,.3,1.8],[19,.2,4.2],[24.5,.26,2.6],[30,.14,3.1],[35,.22,2.0],[41,.2,3.8],[47,.28,1.7],[52,.16,3.3],[58,.24,2.4],[64,.18,4.0],[70,.3,2.1],[76,.2,3.0],[82,.14,2.7],[92,.24,3.5],[104,.18,2.2]],C('#b3aa9a'),BAY[10]);W.B(S.trim,94.5,-.3,.08,27,1,.16,BROWN);W.B(S.met,94.5,3.6,.2,26,.9,.3,DARK);sign(kit,W,88,5,3.6,{text:'АЯҚ КИІМ • ОБУВЬ',color:DARK,height:.72,offset:.42,depth:.05});sign(kit,W,101,4.6,3.6,{text:'СҰЛУЛЫҚ • КРАСОТА',color:WINE,height:.72,offset:.42,depth:.05});[84.4,89.6,94.8,99.4,105].forEach((u,i)=>displayWindow(kit,W,u,3,{trade:['clothes','showcase','clothes','salon','salon'][i]}))}}
 // ---- the house over Aitiev: round corners of stone in the two passages, six rows of four narrow windows over the pier
 {const q=place(276.8,-31.9);if(q){const SC=C('#bfb1a2'),SD=C('#b5afa4'),SEAM=C('#857e74'),nN=q.dir(0,1,0),nS=q.dir(0,-1,0),nD=q.dir(0,0,-1);
  for(const[u0,u1]of[[-5.8,-1.2],[1.2,4.95]])for(const[v,nn]of[[.08,nN],[-14.98,nS]])for(const s of[-1,1]){const u=s<0?u0:u1;for(let k=0;k<4;k++){const a=k*Math.PI/8,b=a+Math.PI/8,r=1.1,P=t=>[u-s*r*(1-Math.sin(t)),v,6.25-r+r*Math.cos(t)];slab([q.p(u,v,6.25),q.p(...P(a)),q.p(...P(b))],nn,SC,[55,85,85])}}
  const beamC=C('#c1b3a4');
  slab([q.p(-6.6,.18,6.15),q.p(5.8,.18,6.15),q.p(5.8,.18,6.45),q.p(-6.6,.18,6.45)],nN,beamC,[150,150,50,50]);
  slab([q.p(-6.6,-.02,6.15),q.p(-6.6,.18,6.15),q.p(5.8,.18,6.15),q.p(5.8,-.02,6.15)],nD,beamC,150);
  for(let l=0;l<6;l++)for(let k=0;k<4;k++)q.B(S.met,-1.35+k*.9,.06,8+l*2.72,.42,1.75,.08,[.07,.08,.095]);for(let k=0;k<5;k++)q.B(S.trim,-1.8+k*.9,.1,15.1,.2,16.4,.2,C(STONE));
  /* brown runs down the stone between the windows, as on 6198809 of 7 October 2022; both parts of the house */
  for(const[a,b]of[[-7.3,5.1],[5,14.3]]){const[m,d]=bays(10,b-a);for(let i=0;i<=m;i++)for(const[e,w,l]of[[-.16,.1,9+i*37%7],[.12,.16,4.5+i*23%9]]){const u=a+.45+i*d+e;if(Math.abs(u)>1.95&&u-w>a&&u+w<b)q.Q(S.trim,[[u-w/2,.04,23-l],[u+w/2,.04,23-l],[u+w/2,.04,23],[u-w/2,.04,23]],[0,1],C(i%2?'#a3917f':'#b09f8e'))}}
  /* the two supports: whitewashed concrete gone grey, with a dark plinth and joints; the photograph shows the middle one as wide as the four narrow windows over it */
  for(const[u,w]of[[-6.55,1.62],[0,2.52]]){q.B(S.trim,u,-7.45,2.95,w,6.5,15.04,SD,false);for(const[v,nn]of[[.08,nN],[-14.98,nS]])slab([q.p(u-w/2,v,0),q.p(u+w/2,v,0),q.p(u+w/2,v,6.2),q.p(u-w/2,v,6.2)],nn,SD,[165,165,55,55]);q.B(S.trim,u,-7.45,.48,w+.14,.96,15.18,C('#534b43'),false);for(const h of[2.25,4.1])q.B(S.trim,u,-7.46,h,w+.04,.05,15.2,SEAM,false);for(const v of[.085,-14.985])for(const e of[-w*.245,w*.245])q.B(S.trim,u+e,v,3.1,.04,5.2,.03,SEAM,false)}}}
 // ---- signs
 roadSign(place(13.6,16.6),{kind:'bus',h:2.5});roadSign(place(179.4,16.9),{kind:'parking',h:2.7});roadSign(place(115.4,17),{h:2.6});roadSign(place(153.2,-4.4),{h:2.6,g:1});
 crossingArm(place(256.9,17.3));crossingArm(place(263.4,-5.6),{side:1,g:1});
 // ---- red paint between the halves on both sides of the crossing, white edges
 for(const[a0,a1,w0,w1]of[[236,254.6,.3,2.6],[264.6,274.4,2.6,2.4]]){const n=Math.round((a1-a0)/.7),d=(a1-a0)/n,W=a=>w0+(w1-w0)*(a-a0)/(a1-a0);for(let i=0;i<n;i++){const a=a0+i*d,b=a+d,m=place((a+b)/2,6.9);if(!m)continue;const p=(e,g)=>{const[x,z]=at(e,6.9+g*W(e)/2);return[x-X,y(x,z)-.105,z-Z]};S.trim.quad(p(a,-1),p(b,-1),p(b,1),p(a,1),[0,1,0],null,i%4?[.19,.055,.045]:[.33,.3,.28]);S.trim.quad(p(a,1),p(b,1),p(b,-1),p(a,-1),[0,1,0],null,i%4?[.19,.055,.045]:[.33,.3,.28])}}
 // ---- the power line along Nurmakov: the mast at the corner of 152 and the one that is seen far behind it
 const M=[[126.1,-22.6],[130.3,-298.7]].map(p=>at(...p)),ends=M.map((p,i)=>pylon(place(...[[126.1,-22.6],[130.3,-298.7]][i],90)));
 if(here(...M[0])){const dx=M[1][0]-M[0][0],dz=M[1][1]-M[0][1],e=y(...M[1])-y(...M[0]);for(const p of ends[0])wire(p,[p[0]+dx,p[1]+e,p[2]+dz],5,.06,.9,14)}
}
