// Zone mikro: Tole bi from the middle of Aksai to Momyshuly, both sides, 398 m. Outlines, addresses, crossings, the stop on the south side: OpenStreetMap (December 2026).
// Looks from street photographs that were only looked at: KartaView drives 7764345 of 16 September 2023 (along the north half, into the yards of 15 and 18), 8566505 of 27 February 2024 (the yards, no leaves),
// 6142089 of 22 September 2022 (the whole north half), 5948905 of August 2022 and 8539721 of January 2024 (along Momyshuly). Roofs, parked rows, lamps, the rails: Esri World Imagery. Storeys of 15A, 23, 24: open directory.
// Written by a = metres west along the street from (-9642, 2071) and b = metres north of that line: at(a, b). The halves of the road lie round b = 23 and b = 1. Format: README.md here.
// On no picture from near: the fronts of 16, 16A, 20 and 23 of Aksai-2 behind the trees, 8A, the porch of 17A. They are kept plain. The ramp of the bridge over Sain (a < 47) is that of the map.
import {F,SHOP} from './kit.js';import {C,r2,PALE,WHITE,STEEL,DARK,tools} from './republic-parts.js';import {unhang} from './opera-kit.js';
import {five,door,board,walls,showcase,displayWindow,sign,streetObjects,roadSign,crossingArm,column} from './street-kit.js';
const l0=Math.hypot(379,120),U=[-379/l0,120/l0],N=[-120/l0,-379/l0],A=[-9642,2071],mod=a=>(a%360+360)%360;
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]],ring=(...q)=>R(box4(...q)).flat();
const WEST=mod(Math.atan2(U[0],-U[1])*180/Math.PI),EAST=mod(WEST+180),NORTH=mod(WEST+90),SOUTH=mod(WEST-90);
/** the middle lines of the two halves on the map: they wander by a metre */
const mix=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
const cn=mix([[53,22.7],[91,22.5],[165,23.1],[266,23.9],[372,23],[397,23.6]]),cs=mix([[61,-1.4],[98,-.9],[178,.2],[293,1.4],[397,1.6]]);
/** a ring along the street between two lines beside it */
const band=(a0,a1,f,g)=>{const K=[a0];for(let a=a0+15;a<a1-5;a+=15)K.push(a);K.push(a1);return[...K.map(a=>[a,f(a)]),...K.reverse().map(a=>[a,g(a)])]};
const rnd=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
export const houses=[
 // Aksai-1, the north side: two towers of brown and beige loggias, the slabs of nine storeys, the car wash, the shop with the curved front
 [...at(62,70),F(.72,'#a8977f',{lv:14,h:45.2})],[...at(44,88),F(.8,'#ab9b84',{lv:12,h:38.9})],[...at(127,95),F(.72,'#c3b392')],[...at(166,78),F(.76,'#b9a987')],[...at(228,61),F(.86,'#c6b795')],[...at(336,76),F(.92,'#b3a28c')],
 [...at(109,63),{lv:1,kind:1,k:15,sd:.7,wall:'#dcdfde',h:4.9,shape:0,roof:'#8f9698'}],[...at(137,65),{lv:1,kind:1,k:3,sd:.5,wall:'#d8d4c8',h:5.6,shape:0,roof:'#94a3a6',shops:0}],[...at(189,62),{lv:1,kind:4,k:8,sd:.4,wall:'#cbbd9e',h:4.2,shape:1,roof:'#5d5651'}],
 [...at(30,59),{lv:1,kind:4,k:8,sd:.5,wall:'#c4b99f',h:4.2,shape:1,roof:'#6f6a64'}],
 // Aksai-2, the south side: grey panels of five storeys with a row of shops before 24, the slab 25 with its blind end to the street
 [...at(118.5,-74),five('panel',{wall:'#b7b1a4',sd:.8,shape:0,h:15.9})],[...at(137,-58),five('panel',{wall:'#b1aa9d',sd:.74,shape:0,h:15.9})],[...at(146,-58),{...five('panel',{wall:'#b1aa9d',sd:.74,shape:0,h:15.9}),pass:true}],[...at(169,-58),five('panel',{wall:'#a8a39b',sd:.86,shape:0,h:15.9})],
 [...at(210,-53),five('panel',{wall:'#b6ada0',sd:.77,shape:0,h:15.9})],[...at(270,-49),five('panel',{wall:'#a7a5a2',sd:.9,shape:0,h:15.9,plinth:'#77736d'})],[...at(222,-100),five('panel',{wall:'#b3aa9b',sd:.7,shape:0,h:15.9})],
 [...at(270,-40.4),SHOP(1,'#8d8a86',{h:4.1,shape:0,roof:'#777a7b',shops:0})],[...at(134,-45),{lv:1,kind:4,k:8,sd:.5,wall:'#b5ae9f',h:4,shape:0,roof:'#7d7b76'}],[...at(333,-56),F(.74,'#a3988a')],[...at(338,-92),F(.7,'#aa9e8c')],
 [...at(56,-62),{lv:3,kind:4,k:12,sd:.4,wall:'#b8b2a6',h:10.5,shape:0,roof:'#7f7d79'}],
 // the row of kiosks behind the stop and the cover before them (drawn below), the kiosk at the corner
 [...at(335.5,-20.4),SHOP(1,'#7c342c',{h:3.7,shape:0,roof:'#8f999a',shops:0})],[...at(332,-14),{gone:true,pass:true}],[...at(377.6,-15),SHOP(1,'#8b8478',{h:3.2,shape:0,roof:'#6d7274',shops:0})]];
const kiosk=(a0,a1,b0,b1,wall,h=3.1,o)=>({ring:ring(a0,a1,b0,b1),kind:1,k:4,lv:1,sd:.4,h,wall,shape:0,...o});
export const build=[
 // the porch of cream stone along the west side of 15
 {ring:ring(73.8,78.4,63,77.4),kind:1,k:8,sd:.4,lv:1,h:4,wall:'#cfc09c',shape:0,roof:'#8a8070',balconies:false},
 // kiosks at the kerb lane in the east, brown ones at the corner of Momyshuly
 kiosk(20.6,28.2,42.6,46.8,'#5d4136'),kiosk(9.4,18.8,42.9,46.8,'#40474a',2.9),kiosk(361,367.2,51.6,57,'#6a4b36',3)];
/** shoes, clothes, a chemist, a baker, a grocer, copies: the boards that can be read between the trees */
export const fronts=[[127.6,58.6,0],[254.2,-38.5,28],[262,-38.5,8],[270,-38.5,4],[279,-38.5,30],[288.6,-38.5,42],[298.4,-38.5,0],[243.4,-38.5,24]].map(([a,b,k])=>door(at(a,b),k));

// ---------------------------------------------------------------- the ground
const G=(code,P)=>[code,R(P),null,true],up=(f,d)=>a=>f(a)+d;
/** the lane along the houses is one broad sheet of asphalt; the parking before the shops; the mouths of the yards */
export const wide=[band(108,281,()=>-19,()=>-16.4),box4(119.4,148.8,35.4,47),box4(180.4,203,39.2,45),[[281,-16.2],[301,-16.2],[301,-27],[281,-27]]].map(R);
export const inlay=[
 // one lawn from kerb to kerb between the halves, broken by the crossings and the turn: no ditch and no walk on any picture
 G(2,[[101.5,3],[101.5,19.2],[110.3,19.2],[110.3,3]]),G(2,[[367.3,3],[367.3,19.4],[377,19.4],[377,3]]),G(0,[[377,3],[377,20],[392,20],[392,3]]),G(2,[[366,26.6],[366,30.9],[386.4,30.9],[386.4,26.6]]),G(2,[[366,-8.2],[366,-2.6],[388.4,-2.6],[388.4,-8.2]]),
 G(0,[[25,3],[25,19],[101.6,19],[101.6,3]]),G(0,[[110.2,3],[110.2,19.4],[367.4,19.4],[367.4,3]]),
 // soil with elms right behind the kerb instead of the ditch, paving where people wait and turn
 G(0,[[27,26.4],[27,28.7],[36,29.6],[48.1,29.6],[48.1,26.4]]),G(2,band(94.6,110.7,up(cn,4),up(cn,6.95))),G(0,band(48,89,up(cn,4),up(cn,6.95))),G(0,band(154,263.5,up(cn,4),up(cn,6.95))),G(0,band(269,366,up(cn,4),up(cn,6.95))),
 G(0,[[28,-12.4],[28,-5],[68,-5],[68,-12.4]]),G(0,band(64,95,up(cs,-7.05),up(cs,-4))),G(0,band(110,296,up(cs,-7.05),up(cs,-4))),
 G(2,band(110.6,153.6,up(cn,4),()=>35.3)),G(2,band(297.4,366,up(cs,-8.4),up(cs,-4))),G(2,[[313,-8.6],[349,-8.6],[349,-16.9],[313,-16.4]]),
 // from the end of the walk to the lane, before the kiosks, the terrace at the corner, the kiosk
 G(2,[[24,28.6],[30,28.6],[30,38.4],[24,38.4]]),G(2,[[8,41],[29.4,40.6],[29.4,42.55],[8,42.85]]),G(2,[[349.4,36.4],[370,36.4],[370,46.8],[349.4,46.8]]),G(2,[[360,50.4],[368.4,50.4],[368.4,51.55],[360,51.55]]),
 G(2,[[121.6,50.6],[153,50.6],[153,57.95],[121.6,58.65]]),G(2,[[104.6,47.2],[114,47.2],[114,52.65],[104.6,52.75]]),G(2,[[78.45,62],[80.6,62],[80.6,78.4],[78.45,78.4]])];
export const clear=[box4(8,17,17,25.5),box4(22,386,2.5,19.6),[...band(40,366,up(cn,4.4),()=>35.3)],box4(28,68,-13,-4),band(56,297,up(cs,-12),up(cs,-4)),band(297,366,up(cs,-8),up(cs,-4)),band(106,303,()=>-19.6,()=>-12.4),box4(280,302,-28,-16),box4(312,350,-17,-8.6),
 box4(118.6,149.6,35,48),box4(179.6,204,38.6,45.8),box4(103.6,114,46,53),box4(120.6,154,50,59),box4(347,371.4,34.6,48),box4(359,369.4,50.4,58),box4(7,30.6,40,48),box4(73,82,60,79),box4(23,30.6,28,39)].map(R);

// ---------------------------------------------------------------- what grows
const TREES=[
 // the lawn: the great elm at the kerb of the north half, a smaller one behind it, two young ones at the wire over the lanes
 [321.4,16.4,16,'street'],[326.6,15.4,8.5,'elm'],[88.4,15.6,7.5,'elm'],[92.6,14.8,5.4,'birch'],
 // west of the drive to 18: a lone great elm at the kerb, maples and shrubs further on, tall ones round the terrace
 [272.8,29.9,17,'street'],[277.4,34.9,12.5,'elm'],[297.6,35.2,5.4,'birch'],[304.2,34.8,4.8,'birch'],[309.8,35.4,6,'elm'],[318.6,35,5.2,'birch'],[331.6,35.5,9.5,'elm'],[346.8,35.2,12,'elm'],[364.6,34.9,13.5,'elm'],[372.4,46.8,12,'elm'],
 // firs and pines beside the car wash and the porch
 [117.2,43.6,9,3],[114.3,46.1,7.6,3],[111.2,43,8.4,3],[107.4,45.2,6.4,3],[103.6,43.4,7.2,3],[115.8,41.4,5.4,3],[81.6,57.6,3.2,4],
 // before 18 and 17
 [158.2,42.8,13,'elm'],[163.4,45.6,11,'elm'],[171.6,43.4,14.5,'street'],[207.4,42.8,13.5,'street'],[213.2,45.9,10,'elm'],[221,43,15,'street'],[227.8,46.2,9,'birch'],[234.6,42.7,12.5,'elm'],[243.4,45.6,14,'street'],[251.2,42.9,11.5,'elm'],[257,45.8,13,'elm'],
 // the south side: round the cover of the kiosks and at the corner
 [308.6,-11.6,15.5,'street'],[304.2,-20.4,11,'elm'],[352.6,-13.4,13,'elm'],[357.8,-17.2,14.5,'street'],[353.4,-22.4,10.5,'elm'],[363.2,-13.2,11.5,'elm'],[366.4,-19.6,13,'elm'],[360.2,-25.6,12,'elm'],
 // the garden before 16 and the green court before 23: poplars, birches, firs
 [116.4,-22.8,9,'elm'],[121.6,-27.4,8,3],[127.4,-23.6,10,3],[133.6,-28.8,8.6,3],[139.4,-23.4,11,'elm'],[171.4,-23.2,12,'elm'],[182.6,-24.8,8,3],[191.4,-23.6,11.5,'elm'],[199.8,-26.8,9.5,'birch'],[208.4,-22.8,12,'elm'],[217.2,-25.6,10,'birch'],
 [44.6,-9,9.5,'elm'],[53.8,-10.6,12,'elm'],[60.4,-8,10,'elm']];
/** old elms right behind the kerb, as the photographs of the drives have them: gaps, leaning rows of different age */
const NORTHROW=[47.4,52.2,56.6,62.8,66.4,71.8,76.9,83.6,155.8,160.4,167.2,171.6,177.9,182.4,188.8,195.2,199.6,207.4,212.2,217.8,224.6,229.2,236.8,241.4,247.9,254.4,259.2,283.4,315.2,355.8],
 SOUTHROW=[65.2,70.8,85.6,89.8,111.6,118.2,122.6,129.8,134.4,141.6,147.2,152.4,160.8,166.6,171.2,185.4,190.2,197.6,203.4,208.2,215.8,220.6,228.4,234.6,239.2,246.8,253.6,258.4,266.2,272.6,277.4,284.8],
 INNER=[113.8,121.4,131.2,137.6,150.4,156.8,168.8,187.4,199.4,206.2,218,225.6,242.4,249.6,262.6,270.2];
const elm=(a,b,k)=>{const r=rnd(a,k);return[a,+(b+(rnd(a,k+1)-.5)*.5).toFixed(2),+(r<.16?7+r*18:12+r*5).toFixed(1),r<.16?'birch':r<.72?'street':'elm']};
const ROWS=[...NORTHROW.map(a=>elm(a,cn(a)+6.05,1)),...SOUTHROW.map(a=>elm(a,cs(a)-6.3,2)),...INNER.map(a=>elm(a,cs(a)-11.4,3))],SHRUBS=[];
for(let a=286;a<344;a+=1.7)if(rnd(a,5)>.42&&!TREES.some(t=>Math.abs(t[0]-a)<1.2&&Math.abs(t[1]-35)<1.6))SHRUBS.push([+a.toFixed(1),+(34.7+rnd(a,6)*.8).toFixed(2),+(.9+rnd(a,7)*1.1).toFixed(2),4]);
for(let a=104.4;a<113.8;a+=1.1)SHRUBS.push([+a.toFixed(1),51.6,.8+rnd(a,8)*.3,4]);
export const trees=[...TREES,...ROWS,...SHRUBS].map(([a,b,...o])=>[...at(a,b),...o]);

// ---------------------------------------------------------------- what stands
/** white lamps with two arms between the rails; their feet and shadows are on the satellite picture */
const LAMPS=[24,55.6,83,119,155.6,194,231,268.3,304,337.4];
export const median=[{x0:-10020,x1:-9650,a:Math.atan2(N[1],N[0]),at:LAMPS.map(a=>at(a,9.9))}];
export const lamps=[[...at(21.6,29.4),Math.atan2(-N[1],-N[0]),1]];
export const boards=[board(at(40,29.5),WEST,1,1),board(at(342.6,35),WEST,5,1)];
export const things=[[...at(122.4,33.4),SOUTH,'stop'],[...at(118.2,33.8),SOUTH,'bin'],[...at(127.6,34),SOUTH,'bench_iron'],[...at(369.2,31.8),SOUTH,'bin'],[...at(316.4,-10.4),NORTH,'bin'],[...at(230.2,49.2),SOUTH,'bench'],[...at(241.6,49.2),SOUTH,'bench']];
/** solid only: draw() makes the picture */
export const fences=[{kind:5,h:1.3,P:R([[349.8,36.8],[369.6,36.8],[369.6,45.6]])},{kind:5,h:.4,P:R([[46.4,34.6],[86,34.6]])}];
export const cars=[...[122.6,125.4,131,133.7,139.4,142.1,144.9].map((a,i)=>[a,44.4,i%3===1?-1:1]),...[182.8,185.6,191.2,196.6,199.4].map((a,i)=>[a,42.4,i%2?1:-1]),...[284,286.8,295.8,298.6].map((a,i)=>[a,-24.2,i%3?1:-1])].map(([a,b,g])=>[...at(a,b),N[0]*g,N[1]*g]);
const paint=(p,q,w=.12,kind=0,v)=>{const a=at(...p),b=at(...q),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),(b[0]-a[0])/l,(b[1]-a[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
/** places that were mended with a seam of tar round them, long cracks, the unbroken line beside the row of the buses */
const patch=(a,b,l,w,v)=>[paint([a-l/2,b],[a+l/2,b],w,2,v),...[-1,1].map(s=>paint([a-l/2,b+s*w/2],[a+l/2,b+s*w/2],.05,2,.8)),...[-1,1].map(s=>paint([a+s*l/2,b-w/2],[a+s*l/2,b+w/2],.06,2,.75))],line=(a0,a1)=>{const o=[];for(let a=a0;a<a1;a+=14){const m=Math.min(a1,a+14);o.push(paint([a,cn(a)+1.68],[m,cn(m)+1.68],.13))}return o};
export const marks=[...[[62,25,5,1.6,.34],[118,19.6,3.4,2,.3],[139,26.4,7.6,1,.42],[186,21.4,2.8,2.4,.3],[214,26,9,.9,.4],[262,26.6,4.2,1.8,.44],[301,20.6,3.2,2.1,.32],[348,26.8,6.4,1.1,.4],[76,.8,4.4,1.7,.34],[128,-3.2,8,1,.42],[201,2.6,3,2.2,.3],[247,-1.4,6.2,1.3,.38],[326,-.8,11,2.4,.36],[352,3.6,3.6,1.9,.32]].flatMap(p=>patch(...p)),
 ...[[[96,24.6],[96.6,21.8],[95.9,19.2]],[[172,27],[176,26.6],[181,27.1],[186,26.5]],[[284,20],[288.6,20.6],[293,20.1]],[[231,3.4],[235,3],[240,3.6]],[[340,-2],[340.8,1],[340.1,4]]].flatMap(P=>P.slice(1).map((p,i)=>paint(P[i],p,.045,2,.7))),...line(118,156),...line(174,258),...line(276,360)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={s15:onWall([64,70],[72.6,60.4],[59.5,61.1]),t15:onWall([56,72],[59.9,67.2],[52,67.7]),porch:onWall([76,70],[78.4,77.4],[78.4,63]),porchS:onWall([76,70],[78.4,63],[73.8,63]),
 wash:onWall([109,63],[114.1,52.7],[104.4,52.8]),washE:onWall([109,63],[104.4,52.8],[104.6,72.7]),washW:onWall([109,63],[114.2,72.6],[114.1,52.7]),h18a:onWall([137,65],[153.2,58],[121.4,58.7]),shops:onWall([270,-40.4],[235.6,-38.5],[305,-38.5]),
 end25:onWall([333,-56],[327.6,-38.7],[339.3,-39]),row:onWall([335.5,-20.4],[326.5,-16.9],[344.6,-17.3]),k1:onWall([24,44.6],[28.2,42.6],[20.6,42.6]),k2:onWall([14,44.6],[18.8,42.9],[9.4,42.9]),k4:onWall([377.6,-15],[373.5,-11.9],[381.4,-12.2]),k3:onWall([364,54],[367.2,51.6],[361,51.6])};
const RED=C('#b3211c'),CREAM=C('#d0c19b'),BLUE=C('#38648f'),MAGENTA=C('#a63a86'),TENT=C('#92332b'),WOOD=C('#6a452e'),RUST=C('#6a4a38'),BEIGE=C('#b3a288'),BROWN=C('#5f4a3e'),GREY=C('#8f877b'),BOARD=C('#1b58a6'),CONCRETE=C('#a9a69d');
export function draw(kit){
 const{S,X,Z,here,y,hash}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad}=tools(kit);
 // ---- the rails of the old tram in the grass: two tracks, flush with the ground at the crossings and the turn
 {const flush=a=>a>100&&a<111||a>159&&a<171||a>366&&a<378;
  for(const b of[7.4,12.6])for(let a=57;a<385;a+=6){const m=Math.min(385,a+6);if(!here(...at(a,b)))continue;const f=flush((a+m)/2),h=f?.03:.13,P=(u,o,v)=>{const[x,z]=at(u,b+o);return[x-X,y(x,z)-(f?.13:0)+v,z-Z]};
   for(const o of[-.76,.76]){quad(S.met,P(a,o-.04,h),P(m,o-.04,h),P(m,o+.04,h),P(a,o+.04,h),[0,1,0],RUST);if(!f)for(const g of[-1,1])quad(S.met,P(a,o+g*.04,0),P(m,o+g*.04,0),P(m,o+g*.04,h),P(a,o+g*.04,h),[N[0]*g,0,N[1]*g],RUST.map(v=>v*.6))}}}
 // ---- the trough of concrete slabs between the elms and the kerb lane
 for(let a=46.4;a<86;a+=2.2){const q=place(a+1.05,34.6);if(!q)continue;const k=.82+.3*hash(a*3,7,91),t=(hash(a*5,3,92)-.5)*.05;for(const g of[-1,1])q.B(S.trim,0,g*.34,.1+t,2.1,.34,.12,CONCRETE.map(v=>v*k),false);q.B(S.trim,0,0,.0,2.1,.05,.6,C('#55504a'))}
 // ---- pipes over the lanes: the board of the village with cameras, the lights before Momyshuly
 const pipe=(a,b0,b1,h,c)=>{const p=place(a,b0),q=place(a,b1),m=place(a,(b0+b1)/2);for(const e of[p,q])if(e){e.rod(S.met,[0,0,-.2],[0,0,h+.35],.13,c);e.post(0,0,.2)}if(m)m.rod(S.met,[0,(b0-b1)/2,h],[0,(b1-b0)/2,h],.06,STEEL);return m};
 {const q=pipe(85.4,15.6,29.9,6.5,PALE);if(q){q.B(S.met,0,4.3,6.3,.08,.95,2.3,STEEL,true);q.B(S.met,-.05,4.3,6.3,.05,.88,2.22,WHITE,true);for(const[v,h,w]of[[4.4,6.56,1.7],[4.6,6.3,1.3],[4.3,6.06,1.5]])q.B(S.met,-.085,v,h,.02,.09,w,C('#3b5f86'),true);
   for(const v of[-4.6,-1.4,1.4])q.B(S.met,-.1,v,6.72,.34,.16,.16,DARK,true)}}
 {const q=pipe(367.2,16.2,29.8,6.7,PALE);if(q){const head=(v,h,on)=>{q.B(S.met,-.06,v,h,.26,.96,.34,DARK,true);for(let k=0;k<3;k++)q.B(S.met,-.2,v,h+.3-k*.3,.05,.19,.19,k===on?[[.5,.03,.02],[.6,.33,.03],[.02,.5,.2]][k]:[.05,.05,.045],true)};
   head(1.2,6.25,2);head(-6.4,2.9,2);head(6.4,2.9,2);
   q.B(S.met,-.05,.2,6.3,.05,.78,.78,C('#d9d6cc'),true);{const e=.29,P=(u,v)=>[-.085,.2+u,6.3+v];q.Q(S.met,[P(-e,0),P(0,-e),P(e,0),P(0,e)],[-1,0],C('#e0a712'))}
   q.B(S.met,-.05,-1.2,6.3,.05,.78,1.7,BOARD,true);for(const v of[-.55,0,.55]){q.B(S.met,-.09,-1.2+v,6.2,.03,.4,.08,WHITE,true);q.Q(S.met,[[-.11,-1.36+v,6.4],[-.11,-1.04+v,6.4],[-.11,-1.2+v,6.6],[-.11,-1.2+v,6.6]],[-1,0],WHITE)}
   q.B(S.met,-.05,-3.2,6.3,.05,.78,2,BOARD,true);for(const[h,w]of[[6.47,1.5],[6.14,1.2]])q.B(S.met,-.09,-3.1,h,.03,.1,w,WHITE,true)}}
 // ---- signs of the crossing, no stopping, the row of the buses
 crossingArm(place(100.6,29.6));crossingArm(place(111.8,-7.4),{side:1,g:1});roadSign(place(101.2,16.6),{h:2.7});roadSign(place(110.6,5.4),{h:2.7,g:1});roadSign(place(157.6,30.4),{kind:'bus',h:2.6});roadSign(place(179.2,41),{kind:'parking',h:2.6});
 for(const[a,b,g]of[[281.6,29.8,-1],[193.2,-5.7,1]]){const q=place(a,b);if(!q)continue;q.rod(S.met,[0,0,-.2],[0,0,2.7],.035,STEEL);q.post(0,0,.1);const e=t=>[Math.cos(t)*.34,Math.sin(t)*.34];for(let k=0;k<10;k++){const s=k*Math.PI/5,t=s+Math.PI/5,[p,r]=[e(s),e(t)];for(const[f,o,c]of[[1,.05,RED],[.76,.06,BOARD],[1,-.05,STEEL]])q.Q(S.met,[[g*o,0,2.5],[g*o,p[0]*f,2.5+p[1]*f],[g*o,r[0]*f,2.5+r[1]*f],[g*o,0,2.5]],[g*Math.sign(o),0],c)}
  for(const d of[-1,1])q.Q(S.met,[[g*.07,-.2,2.5-d*.2-.035],[g*.07,.2,2.5+d*.2-.035],[g*.07,.2,2.5+d*.2+.035],[g*.07,-.2,2.5-d*.2+.035]],[g,0],RED)}
 // ---- the tower 15: piles of loggias with cut corners, brown, beige and glazed by turns
 const pile=(W,u,w,key)=>{const fh=(45.2-1)/14,n=[W.nx,0,W.nz],tx=W.nz,tz=-W.nx,c=.62,d=1.3,s=Math.SQRT1_2;
  for(let l=1;l<14;l++){const z=.7+l*fh,r=hash(key*13+l*7,l*3,95),col=[BROWN,BEIGE,GREY,BEIGE,WHITE][r*5|0].map(v=>v*(.85+.3*hash(l*5,key,96))),glass=hash(l*11,key*5,97)<.62;
   W.B(S.trim,u,z-.1,(d-c)/2,w,.17,d-c,GREY);W.B(S.trim,u,z-.1,d-c/2,w-2*c,.17,c,GREY);W.B(S.trim,u,z+.5,d-.04,w-2*c,1.05,.09,col);
   for(const g of[-1,1]){const p=(h,k)=>k?W.at(u+g*w/2,h,d-c):W.at(u+g*(w/2-c),h,d),m=[(n[0]+g*tx)*s,0,(n[2]+g*tz)*s];quad(S.trim,p(z-.18,0),p(z-.18,1),p(z+1.02,1),p(z+1.02,0),m,col);W.B(S.trim,u+g*(w/2-.05),z+.5,(d-c)/2,.1,1.05,d-c,col.map(v=>v*.9));
    if(glass){const q=(h,o)=>W.at(u+g*w/2,h,o),k=[.1,.12,.14];quad(S.gl,p(z+1.02,0),p(z+1.02,1),p(z+fh-.2,1),p(z+fh-.2,0),m,k);quad(S.gl,q(z+1.02,0),q(z+1.02,d-c),q(z+fh-.2,d-c),q(z+fh-.2,0),[g*tx,0,g*tz],k)}}
   if(glass){W.B(S.gl,u,z+(1.02+fh-.2)/2,d-.06,w-2*c,fh-1.24,.08,[.1,.12,.14]);for(const e of[-w/2+c,0,w/2-c])W.B(S.trim,u+e,z+(1.02+fh-.2)/2,d,.07,fh-1.22,.06,PALE)}}
  W.B(S.trim,u,44.4,(d-c)/2,w,.2,d-c,GREY);W.B(S.trim,u,44.4,d-c/2,w-2*c,.2,c,GREY)};
 {const W=wall('s15');if(W){unhang(kit,W,[[W.L/2,24,W.L,41]]);pile(W,3.3,5.2,1);pile(W,W.L-3.3,5.2,2)}const V=wall('t15');if(V){unhang(kit,V,[[V.L/2,24,V.L,41]]);pile(V,V.L/2,5,3)}}
 // ---- its porch: round columns, a cornice of three steps, the red board of the restaurant
 {const W=wall('porch'),V=wall('porchS');for(const E of[W,V])if(E){for(const[h,o,t]of[[3.35,.5,.3],[3.68,.62,.34],[4.02,.74,.28]])E.B(S.trim,E.L/2,h,o/2,E.L+(E===W?o:o*2),t,o,CREAM.map(v=>v*(h>3.6&&h<3.9?1.06:.94)))}
  if(W){W.B(S.trim,W.L/2,.3,.05,W.L,.9,.1,C('#9d8d6c'));for(const u of[2.2,6.2,9.4])displayWindow(kit,W,u,2.3,{trade:'cafe',bottom:.8,top:2.8});W.B(S.met,12.6,1.15,.08,1.5,2.3,.1,C('#3d2a20'));sign(kit,W,W.L/2,7,4.72,{text:'РЕСТОРАН',color:RED,height:.95,offset:.55})}
  for(const b of[63.3,66.6,70.2,73.8,77.1])column(place(79,b),3.25,.22,CREAM)}
 // ---- the car wash: blue below, white above, shutters, a cube of magenta over the corner
 for(const[k,n]of[['wash',0],['washE',5],['washW',3]]){const W=wall(k);if(!W)continue;W.B(S.trim,W.L/2,1.4,.04,W.L+.08,3.1,.08,BLUE);W.B(S.trim,W.L/2,3.1,.08,W.L+.16,.14,.16,C('#c9cdcd'));W.B(S.trim,W.L/2,4.75,.1,W.L+.2,.3,.22,C('#e2e4e2'));
  for(let i=0;i<n;i++){const u=W.L*(i+.6)/(n+.2);W.B(S.met,u,1.35,.11,2.7,2.7,.08,C('#cdd1d2'));for(let j=1;j<6;j++)W.B(S.met,u,j*.45,.16,2.7,.03,.02,C('#9ea4a6'))}
  if(!n){W.B(S.met,2.2,1.1,.1,1,2.2,.08,C('#d6d9d9'));for(const u of[5,7.8])displayWindow(kit,W,u,1.9,{trade:'office',bottom:1,top:2.5})}else if(n===5)sign(kit,W,12,9,5.35,{text:'КӨЛІК ЖУУ • АВТОМОЙКА',color:RED,height:.95,offset:.1})}
 {const W=wall('wash');if(W){W.B(S.met,W.L-1.5,5.9,-1.35,2.3,2.3,2.3,MAGENTA);W.B(S.met,W.L-1.5,5.9,-.19,.12,1.7,.03,PALE)}}
 // ---- 18A: three low round gables with a red rim over the windows
 {const W=wall('h18a');if(W){const n=[W.nx,0,W.nz];for(const u of[5.4,W.L/2,W.L-5.4]){const p=(t,r,o)=>W.at(u+Math.cos(t)*r,4.7+Math.sin(t)*r*.42,o);for(let k=0;k<8;k++){const a=k*Math.PI/8,b=a+Math.PI/8;quad(S.trim,p(a,4.4,.12),p(b,4.4,.12),W.at(u,4.7,.12),W.at(u,4.7,.12),n,C('#dedacf'));quad(S.trim,W.at(u,4.7,-.1),p(a,4.4,-.1),p(b,4.4,-.1),W.at(u,4.7,-.1),n.map(v=>-v),C('#a8a49a'));quad(S.met,p(a,4.35,.16),p(a,4.62,.16),p(b,4.62,.16),p(b,4.35,.16),n,RED);quad(S.met,p(a,4.62,.16),p(b,4.62,.16),p(b,4.62,-.12),p(a,4.62,-.12),[W.nz*Math.cos(a+.2),Math.sin(a+.2),-W.nx*Math.cos(a+.2)],RED)}}
  sign(kit,W,5.4,5,3.7,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:RED,height:.8});sign(kit,W,W.L/2,4.6,3.7,{text:'Дәмхана',color:C('#1d57a8'),height:.8})}}
 // ---- the row of shops before 24: boards of different trades, displays, a thin roof over the doors
 {const W=wall('shops');if(W){W.B(S.trim,W.L/2,4.08,.5,W.L+.4,.14,1.1,C('#8a8f90'));W.B(S.trim,W.L/2,.1,.06,W.L,.9,.12,C('#6f6b66'));for(const[u,w,t]of[[13.2,3,'showcase'],[22.6,2.4,'clothes'],[30.4,2.2,'clothes'],[39,2.4,'pharmacy'],[48.2,3,'bakery'],[57.9,2.8,'office'],[67,2.2,'food']])displayWindow(kit,W,u,w,{trade:t,top:2.7})}}
 // ---- 25: ribs of concrete on the upper part of its blind end
 {const W=wall('end25');if(W){for(let k=0;k<6;k++)W.B(S.trim,W.L/2-1.5+k*.62,25.2,.08,.2,4.6,.16,C('#8d8375'));W.B(S.trim,W.L/2,28.9,.1,W.L+.2,.3,.22,C('#8d8375'))}}
 // ---- the kiosks behind the stop under a long bent roof
 {const q=place(332.4,-13.6);if(q){const K=[[3.5,3.9],[1.6,4.02],[-.6,3.98],[-2.6,3.78],[-3.7,3.6]],T=C('#b9b4a8');for(let i=0;i+1<K.length;i++){const[p,r]=[K[i],K[i+1]],l=Math.hypot(r[0]-p[0],r[1]-p[1]),n=[0,(p[1]-r[1])/l*-1,Math.abs(p[0]-r[0])/l];for(const[o,g,c]of[[.1,1,T],[0,-1,T.map(v=>v*.55)]])q.Q(S.trim,[[-12.6,p[0],p[1]+o],[12.6,p[0],p[1]+o],[12.6,r[0],r[1]+o],[-12.6,r[0],r[1]+o]],n.map(v=>v*g),c);for(const g of[-1,1])q.Q(S.trim,[[g*12.6,p[0],p[1]],[g*12.6,r[0],r[1]],[g*12.6,r[0],r[1]+.1],[g*12.6,p[0],p[1]+.1]],[g,0],C('#7a4a40'))}
   q.B(S.met,0,3.5,3.92,25.2,.34,.08,C('#8a3b31'),true);for(const u of[-11.6,-5.8,0,5.8,11.6]){q.rod(S.met,[u,3,-.2],[u,3,3.85],.06,STEEL);q.post(u,3,.12)}}
  const W=wall('row');if(W){for(const[u,text,c]of[[3.1,'Самса • Лагман',C('#2f6aa0')],[9,'Дүкен 24/7',RED],[15,'ДӘРІХАНА • АПТЕКА',C('#1d7a44')]])sign(kit,W,u,5.2,3.08,{text,color:c,height:.62});for(const u of[2,8,14])displayWindow(kit,W,u,2.6,{trade:u<9?'food':'pharmacy',top:2.6});for(const u of[4.8,10.8,16.8])W.B(S.met,u,1.08,.07,1.1,2.16,.1,C('#5d6468'))}}
 // ---- kiosks
 {const W=wall('k1');if(W){sign(kit,W,W.L/2,3.4,2.62,{text:'ДОНЕР',color:C('#7a2418'),height:.7});showcase(kit,W,1.4,1.9,{bottom:.9,top:2.1,depth:.1});W.B(S.met,6.6,1.4,.06,1.3,1.7,.08,C('#c79a26'));W.B(S.met,4,1.05,.06,1,2.1,.08,C('#2f2723'))}const V=wall('k2');if(V){sign(kit,V,V.L/2,4,2.5,{text:'Мини-маркет',color:DARK,height:.64});for(const u of[2,7.4])displayWindow(kit,V,u,2.2,{trade:'food',bottom:.8,top:2.1});V.B(S.met,4.7,1.05,.06,1,2.1,.08,C('#23282b'))}
  const M=wall('k4');if(M){sign(kit,M,M.L/2,4.6,2.7,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:C('#1c4f9a'),height:.66});for(const u of[1.7,6.6])displayWindow(kit,M,u,2.2,{trade:'food',bottom:.8,top:2.2});M.B(S.met,4.2,1.05,.06,1,2.1,.08,C('#5d6468'))}
  const Q=wall('k3');if(Q){sign(kit,Q,Q.L/2,4.4,2.6,{text:'Самса • Лагман',color:RED,height:.7});showcase(kit,Q,Q.L/2,3.2,{bottom:1,top:2.1,depth:.12});for(let k=0;k<5;k++)Q.B(S.trim,Q.L/2,.12+k*.2,.05,Q.L,.03,.03,C('#4a3426'))}}
 // ---- the summer terrace at the corner: a fence of planks with flower boxes, red sails on black poles
 {const run=(a,b,l,turn)=>{const q=place(a,b,turn);if(!q)return;q.B(S.trim,0,0,.2,l,.5,.24,C('#5a3b30'),false);for(let k=0;k<4;k++)q.B(S.trim,0,0,.56+k*.17,l-.16,.145,.05,WOOD.map(v=>v*(.85+.3*hash(a*3+k,b,98))),true);for(const e of[-l/2,l/2])q.B(S.trim,e,0,.65,.16,1.4,.18,C('#3d291f'),false);q.B(S.trim,0,0,1.28,l-.1,.2,.3,C('#3d291f'),true);for(let u=-l/2+.25;u<l/2-.1;u+=.42)q.B(S.trim,u,(hash(u*9,a,99)-.5)*.08,1.42+hash(u*7,a,97)*.05,.36,.14,.26,[.05,.11+.05*hash(u,a,95),.03],false)};
  for(let k=0;k<8;k++)run(351+k*2.45,36.8,2.4,0);for(let k=0;k<4;k++)run(369.6,38+k*2.45,2.4,90);
  for(const[a,b,w,h]of[[353,41,2.4,4.5],[358.1,40.6,2.5,4.9],[363.2,41.3,2.4,4.6],[367,42.6,1.9,4]]){const q=place(a,b,hash(a,b,94)*16-8);if(!q)continue;const E=[[-w,-w,2.3],[w,-w,2.7],[w,w,2.25],[-w,w,2.75]],t=[.35,.2,h];for(let i=0;i<4;i++){const e=E[i],f=E[(i+1)%4],m=[[0,-1],[1,0],[0,1],[-1,0]][i],c=TENT.map(v=>v*(.8+.14*i));q.Q(S.trim,[e,f,t,t],[m[0]*.62,m[1]*.62,.78],c);q.Q(S.trim,[e,f,t,t],[-m[0]*.62,-m[1]*.62,-.78],c.map(v=>v*.55));q.rod(S.met,[e[0],e[1],-.1],[e[0],e[1],e[2]+.05],.045,DARK);q.post(e[0],e[1],.1)}
   q.rod(S.met,[t[0],t[1],-.1],[t[0],t[1],h],.05,DARK);q.B(S.trim,-.9,.3,.72,1.2,.06,.8,WOOD);q.B(S.trim,-.9,.3,.35,.1,.7,.1,DARK,false);for(const s of[-1,1])q.B(S.trim,-.9,.3+s*.85,.42,1.2,.08,.34,WOOD.map(v=>v*.8))}}
}
