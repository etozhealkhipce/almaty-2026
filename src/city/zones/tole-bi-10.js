// Zone circus: Tole bi from Adi Sharipov west to Muratbaev, both sides, 286 m. Outlines, addresses and shop doors: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 6349993 (to the west, 14 November 2022),
// 6030185 (to the east, 5 September 2022), 4730361 and 4730409 (9 March 2022); kerbs, roofs and parking places: Esri World Imagery, checked on the zebras of the map. Metres: a = west from the axis of Sharipov, b = north of the middle line of the map.
// The road has three lanes each way, 18 m, with the bus lane at the kerb; the map had 13. Its middle lines are `redraw` in circus.js, a bay for parked cars lies before number 113.
// The slabs 113 and 125 are one series: every 36 m a screen of concrete honeycomb, between two screens a pile of loggias. The place of each was reckoned from three photographs.
// On no picture: the yards and back walls; 122 and 124 stand behind trees, of 124 only the top of the west end was seen (the same series), so their screens stand by the rhythm of the other side; the ground floors behind the trees at 122.
// Left out: the figures of the mural on number 127 (tole-bi-11.js has its place and colours) and all names of firms.
import {S as SHELL} from './kit.js';import {C} from './republic-parts.js';
import {five,nine,walls,streetObjects,roadPaint,streetLamp,board,bench,bin,fence,door,sign,displayWindow,shopSigns,honeyScreen,loggiaStack,underpassHall,canopy,planter,pipeRail,raisedBoom,roadSign} from './street-kit.js';
const L0=Math.hypot(285,27),U=[-285/L0,27/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
export const at=(a,b)=>[r2(-2508+U[0]*a+N[0]*b),r2(615+U[1]*a+N[1]*b)];
const R=(...P)=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>R([a0,b0],[a1,b0],[a1,b1],[a0,b1]),steps=(a,b,d)=>Array.from({length:Math.max(1,Math.round((b-a)/d))+1},(_,i)=>a+(b-a)*i/Math.max(1,Math.round((b-a)/d)));
const h1=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},WEST=264.6,EAST=84.6;

// ---------------------------------------------------------------- houses
const STONE113='#c9bb9d',STONE125='#bfb093',slab=(wall,o)=>SHELL(5,wall,{h:16.9,shape:0,roof:'#77746d',plinth:C('#857a68'),balconies:false,shops:0,...o});
export const houses=[
 // 113: three pieces of the map, the middle one stands over the way into the yard
 [...at(80,37),slab(STONE113,{one:'tb10 113'})],[...at(142.4,37),slab(STONE113,{one:'tb10 113',pass:true})],[...at(153,37),slab('#c4b595',{one:'tb10 113'})],
 [...at(216,37),slab(STONE125,{one:'tb10 125'})],
 // 122 and 124: the same series, greyer, in the shade of the trees
 [...at(188,-42),slab('#b0a792',{shops:2})],[...at(244,-41),slab('#b9ad95',{shops:2})],
 // 110 and Shagabutdinov 66: nine storeys of panels, white ribs and red-brown fields
 [...at(68,-48),nine({wall:'#b7b0a4',sd:.72,h:29.4})],[...at(111,-64),nine({wall:'#aea79b',sd:.66,h:29.4})],
 // Sharipov 77A: two storeys of pale stone behind a balustrade, an attic storey set back; 77 behind it
 [...at(20,-36),{lv:2,kind:4,k:4,sd:.4,wall:'#b9b5aa',h:8.2,shape:0,roof:'#6f6e69',one:'tb10 77a'}],[...at(25.5,-66),{lv:2,kind:4,k:4,sd:.6,wall:'#a9a396',h:7.4,shape:1,roof:'#5d6b62'}],
 // the restaurant 112 is drawn anew below
 [...at(113,-39),{gone:true}]];
const vol=(a0,a1,b0,b1,o)=>({ring:box(a0,a1,b0,b1).flat(),shape:0,balconies:false,...o}),HALL={kind:4,k:15,sd:.3,lv:1};
export const build=[
 // the shops before 113: dark panels, one step lower round the corner of Sharipov
 vol(35,118,26.2,31.7,{...HALL,h:4.7,wall:'#4a4d50',roof:'#a5a49c',one:'tb10 113'}),vol(17.6,35.2,29.6,38,{...HALL,h:4.7,wall:'#474a4d',roof:'#8f8e88',one:'tb10 113'}),
 vol(212.6,270.9,29,31.7,{...HALL,h:4.6,wall:'#c9bfa9',roof:'#b9b5a8',one:'tb10 125'}),
 vol(11,27.6,-29.4,-44,{lv:3,kind:4,k:4,sd:.4,wall:'#c0bcb2',h:11.2,shape:1,roof:'#434a47',one:'tb10 77a'}),
 // the restaurant: a dark frame of two storeys, a low room of pink stone before it
 vol(105,120.8,-33.4,-47.6,{...HALL,h:8.7,wall:'#4b4a49',roof:'#5b5c5c',one:'tb10 112'}),vol(106.4,121.6,-27.6,-33.6,{...HALL,h:4.1,wall:'#a38d86',roof:'#bdbab0',one:'tb10 112'}),
 // the shop at the underpass of Muratbaev
 vol(262.4,270.8,-15.7,-19.4,{...HALL,h:3.1,wall:'#c6b99a',roof:'#8d8a80',one:'tb10 under'})];
/** trades by their number in index.json; the doors of the map at 122, 124 and 110 stay */
export const fronts=[[24.6,29.6,4],[32,29.6,11],[53.9,26.2,7],[67.8,26.2,7],[92.3,26.2,30],[108.6,26.2,0],[148.2,31.4,37],[153.4,31.4,24],[158.8,31.4,42],[170,31.4,31],[184,31.4,13],[194.6,31.4,8],
 [268.4,29,34],[258.7,29,12],[253.9,29,8],[244.2,29,28],[234.5,29,4],[229.6,29,55],[219.9,29,0],[113.4,-27.6,2],[264.9,-15.7,0]].map(([a,b,k])=>door(at(a,b),k));

// ---------------------------------------------------------------- the ground
/** the kerbs from corner to corner in one ring with rounded ends; the place for cars before 125, with the two mouths of the map */
export const wide=[R([2.5,14.5],[4.6,14.5],[5.2,12.4],[7,10.9],[10,10.4],[33.5,10.4],[36.5,13.3],[118,13.3],[121,10.4],[262,10.4],[267,9.2],[279.5,9.2],[282.4,10.2],[284.2,12.6],[286.5,12.6],[286.5,-11.5],[284.2,-11.5],[283,-9],[280.5,-7.6],[276,-7.1],[266,-7.2],[258,-7.7],[10,-7.7],[6.8,-8.3],[5,-9.8],[4.5,-12],[2.5,-12]),
 box(196.6,262,16.6,27.2)];
export const inlay=[
 // south: a strip of lawn with the old elms between the kerb and the footway of the map, paved at the stop only
 [0,box(24,131.4,-7.7,-10.85)],[0,box(151,229,-7.7,-11)],[0,box(251.5,262.4,-7.7,-11)],[2,box(229,251.5,-7.7,-11.3)],
 // north: the footway goes round the bay of the parked cars
 [2,R([9.7,10.4],[33,10.4],[36.3,13.3],[118.2,13.3],[121.3,10.4],[137.8,10.4],[137.8,14.6],[122.8,14.6],[119.8,17.6],[34.6,17.6],[31.6,14.6],[9.7,14.6])],
 [2,R([147.2,10.4],[262,10.4],[267,9.2],[271.4,9.2],[271.4,16.4],[195.6,16.4],[195.6,14.6],[147.2,14.6])],
 // the walks along the houses and the ways to them
 [2,box(35,118,23.4,26.6)],[2,box(27,35,26.4,30)],[2,box(146.8,196.6,26.8,31.6)],[2,box(196.6,273,27.2,31.6)],[2,box(262,279.3,16.4,27.2)],
 [2,box(40,46.4,17.5,23.6)],[2,box(66,69.6,17.5,23.6)],[2,box(101.2,103.8,17.5,23.6)],[2,box(124,126.6,14.5,26.6)],[2,box(118,138,26.4,31.6)],[2,box(164.6,167.4,14.5,27)],[2,box(184.8,187,14.5,27)],
 // south: the cars before 77A, the walk to the restaurant, the shop at the underpass
 [2,box(15.6,37.4,-13.3,-24)],[2,box(110.6,116,-13.6,-27.8)],[2,box(258,283.6,-13,-19.6)]];
export const clear=[box(5,284,-4.5,-10.9),box(5,284,7,17.9),box(17,274,23.3,31.3),box(196,264,13.8,29),box(15,38,-13.2,-24.4),box(104,123.4,-26.8,-34),box(258,284,-13.4,-19.8),box(39,47,17,24),box(123,127.6,14,27)];
export const moveStops=[[-2746.25,644.3,...at(240,-9.3)]];

// ---------------------------------------------------------------- what stands on it
const NORTH=Math.atan2(N[1],N[0]);/* from the southern kerb to the road */
export const lamps=[[35.6,-8.6],[67,-8.6],[96.2,-8.6],[134.4,-9.2],[166,-8.6],[201.4,-8.6],[256.6,-8.6]].map(p=>streetLamp(at(...p),NORTH,1)).concat([[31,11.2],[68,14.1],[105,14.1],[132,11.2],[169,11.2],[205.4,11.2],[250.6,11.2]].map(p=>streetLamp(at(...p),NORTH+Math.PI,1)));
/** old elms at both kerbs with gaps, pruned poplars west of number 113's shops, a thicket before 110, 122 and 124 */
export const trees=[
 [20.2,16.3,17,'street'],[27.4,15.9,14.2,'elm'],[39.2,14.9,16.2,'street'],[46.9,15.2,11.8,'elm'],[53,14.8,17.6,'street'],[63.6,15.1,13.4,'oak'],[72.3,14.9,18.1,'street'],[83.4,15.2,14.8,'elm'],[91,15,10.2,'oak'],[98.9,14.8,17,'street'],[112.4,15.1,15.8,'elm'],
 [121.8,16.6,19,1],[128.9,17.1,21.4,1],[131.7,16.2,17.2,1],[135.6,18,12.4,'elm'],[149,16.4,14.8,'elm'],[153.1,16,18.2,1],[157,17.3,20.4,1],[162.6,15.9,16.6,'street'],[171.8,16.4,12.8,'elm'],[177.9,15.9,17,'street'],[182.7,17.4,8.6,'oak'],[191.4,16.1,15.3,'elm'],[266.4,17.4,15.6,'elm'],
 [28.2,-9.3,15.6,'street'],[42.6,-9.5,17.4,'street'],[48.9,-9.2,12.6,'elm'],[57.4,-9.4,18.2,'street'],[63.2,-9.6,16,'elm'],[73.8,-9.2,17,'street'],[84.6,-9.5,10.8,'oak'],[90.3,-9.3,18.6,'street'],[102.6,-9.4,15.2,'elm'],[113.9,-9.2,17.8,'street'],[122.7,-9.6,13.4,'elm'],[129.2,-9.3,16.4,'street'],
 [153.8,-9.4,16.8,'street'],[160.4,-9.2,13.6,'elm'],[172.2,-9.5,18.4,'street'],[178.1,-9.3,15,'elm'],[187.6,-9.4,17.2,'street'],[196.8,-9.2,11.6,'oak'],[206.9,-9.5,16.6,'street'],[214.6,-9.3,18,'elm'],[224.9,-9.4,14.2,'street'],[261.2,-9.5,16.2,'street'],
 [43.4,-16.6,12.6,'elm'],[51.2,-18.3,9.4,'oak'],[58.6,-15.8,14,'elm'],[66.8,-17.6,10.8,'birch'],[89.7,-16.4,13.2,'oak'],[97,-18.2,15,'elm'],[104.6,-15.9,11.4,'birch'],[120.9,-19.6,9.8,'elm'],[128.4,-16.8,13.8,'oak'],[98.6,-24.4,10.6,'elm'],[54.8,-25.6,11.8,'elm'],
 [156.8,-16.4,13,'elm'],[163.8,-22.6,10.2,'birch'],[180.2,-17.9,14.6,'elm'],[187.4,-22.4,11.2,'oak'],[193.4,-16.2,15.2,'elm'],[205.8,-20.4,12.4,'elm'],[211,-15.9,9.2,'birch'],[219.4,-21.8,13.4,'oak'],[226.8,-17.4,14.8,'elm'],[245.6,-18.2,12,'elm'],[250.2,-23.6,14.2,'oak']].map(([a,b,...o])=>[...at(a,b),...o])
 // hedges in lumps before the shops of 113, a few bushes at the kerbs
 .concat(steps(48,64,1.5).concat(steps(71,99.6,1.5),steps(105.6,117,1.5)).filter(a=>h1(a,2)>.14).map(a=>[...at(a+h1(a,3)*.5,21.4+h1(a,4)*1.1),r2(1.1+h1(a,5)*1),4]),
  [[126.9,18.4],[130,19.6],[155.2,18.8],[160,19.6],[174.6,18.9],[60.8,-14.9],[92.8,-15.2],[118.6,-16.2],[125.2,-20.4],[199.6,-16.6],[215.4,-17.8]].map(([a,b])=>[...at(a,b),r2(1.2+h1(a,6)*1.3),4]));
export const wires=[{P:[...at(24.4,1.35),...at(120,1.35)],w:9.6},{P:[...at(154.6,1.35),...at(219,1.35)],w:9.6}];
export const fences=[fence(R([203.4,15.3],[234.4,15.3]),5,1),fence(R([242.6,15.3],[261,15.3]),5,1),fence(R([281,-15.9],[274.6,-15.9]),5,2.8),fence(R([281,-15.9],[281,-19.3],[274.6,-19.3]),5,2.8)];
export const boards=[board(at(15.4,17.4),WEST,3,1),board(at(256,-14.6),EAST,6,1)];
export const things=[bench(at(155,-20.6),354),bench(at(169.4,-26.2),354),bench(at(190.4,-25),354),bin(at(171.9,-26.2),354),bin(at(278.4,14.6),174),[...at(270.2,14.2),174,'cabinet']];
export const cars=[...[41.2,47.4,53,64.3,78.6,84.5,95.7,101.4,114.2].map(a=>[...at(a,12.15+.12*Math.sin(a)),...U]),
 ...[19.2,22,27.6,30.4,33.3].map((a,i)=>[...at(a,-18.2+.25*Math.sin(a)),...(i%3===1?N.map(v=>-v):N)]),
 ...[205,207.9,213.4,221.6,224.6,227.5,241.8,250.2,254.9,257.8].map((a,i)=>[...at(a,24+.2*Math.sin(a)),...(i%4===2?N.map(v=>-v):N)])];
const P=roadPaint(at),run=(a,b,d,f,w,gap=0)=>steps(a,b,d).slice(1).map((t,i,l)=>{const s=i?l[i-1]:a;return P.line([s,f],[t-gap,f],w)});
/** wear first, white over it: wheel tracks in every lane, mended places with tar round them, cracks; how worn the road is was seen, not where every patch lies */
export const marks=[...[-6.2,-3.1,-.2,2.9,5.9,8.9].flatMap((b,i)=>[-.78,.78].flatMap((o,j)=>steps(20+i*1.7,262-j*2.3,13).slice(1).map((t,k,l)=>{const s=k?l[k-1]:20+i*1.7;return P.line([s,b+o+.12*Math.sin(s*.09+i)],[t,b+o+.12*Math.sin(t*.09+i)],.62+.12*((i*3)%4),3,.12+.05*((i*5+j)%4))}))),
 ...[[31,-5.2,4.4,2.2,.34],[49,4.2,7.4,1,.42],[66,-1.6,2.8,2,.3],[82,8.6,3.4,2.2,.36],[104,-4.4,8.8,.8,.42],[127,5.4,3.2,2.5,.32],[141,-2.6,4.8,2.8,.4],[158,3.2,2.4,1.8,.42],[176,-5.8,6.6,1.4,.34],[195,7.4,3.8,2.4,.38],[211,.1,9.4,.7,.42],[233,-3.4,3,2.2,.34],[252,5.6,5.4,1.6,.38]].flatMap(q=>P.patch(...q)),
 ...[[[38,9.6],[38.8,6.8],[38.2,4],[39.1,1.8]],[[88,-.8],[91.4,-.4],[95,-1],[98.6,-.5]],[[150,-7.2],[150.7,-4.6],[150.1,-2.2]],[[202,3.6],[205.6,4],[209,3.5],[213.4,3.9]],[[243.6,9.8],[243,7],[244.1,4.4]]].flatMap(P.crack),
 ...[-.15,.15].flatMap(o=>run(19.5,267,6,1.35+o,.14)),...[[20,133],[150,262]].flatMap(([a,b])=>[7.35,-4.65].flatMap(f=>run(a,b,6,f,.16))),...[[37,117,10.55]].flatMap(([a,b,f])=>run(a,b,5,f,.12,2.6)),
 ...[58,121,176,226].flatMap(a=>P.letter(a,8.9,-1)),...[46,108,184,218].flatMap(a=>P.letter(a,-6.2,1))];

// ---------------------------------------------------------------- the picture
const GREEN=C('#4aa51f'),PANEL=C('#3b3e41'),CREAM=C('#d6cab0'),PIER=C('#c3b595'),BRICK=C('#a9602f'),RIB=C('#d3cec2'),RED=C('#7b3f36'),GREY=C('#8d9092'),SMOKE=C('#48494a'),LIT=[.17,.135,.085],BLUE=C('#2a63a8'),PALE=[.62,.61,.57];
const w=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],WALL={
 h113:w([80,37],[140.5,31.3],[19.1,31.5]),p113:w([153,37],[161.8,31.4],[144,31.4]),h125:w([216,37],[270.4,31.4],[161.8,31.4]),s113:w([76,28.8],[118,26.2],[35,26.2]),c113:w([25,30.6],[35.2,29.6],[17.6,29.6]),e113:w([25,30.6],[17.6,29.6],[17.6,38]),
 s125:w([240,30.2],[270.9,29],[212.6,29]),e125:w([240,30.2],[212.6,29],[212.6,31.7]),
 h122:w([188,-42],[159.2,-36.2],[218.1,-35.4]),h124:w([244,-41],[218.1,-35.5],[269.8,-34.7]),h110:w([68,-48],[32.7,-42.2],[103.2,-41.4]),
 n77:w([10,-28],[9,-27.4],[20.7,-27.1]),n77b:w([10,-28],[20.7,-27.1],[29.2,-27.7]),w77:w([10,-28],[29.2,-27.7],[29.6,-45.5]),
 rw:w([113,-40],[120.8,-33.4],[120.8,-47.6]),rn:w([113,-40],[105,-33.4],[120.8,-33.4]),ln:w([114,-30],[106.4,-27.6],[121.6,-27.6]),lw:w([114,-30],[121.6,-27.6],[121.6,-33.6]),
 un:w([266,-17],[262.4,-15.7],[270.8,-15.7])};
export function draw(kit){
 const {S,X,Z,T,y}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),W=wall;
 /** screens and loggias of a slab by its bays, counted from the left */
 const bays=(n,k,color,H,L,o={})=>{const q=W(n);if(!q)return;const b=(q.L-.9)/k,m=(i,c)=>.45+(i+c/2)*b;
  H.forEach(([i,holes=0,slats=0],j)=>honeyScreen(kit,q,m(i,2),4.1,16.1,{w:2*b-.1,color:color.map(v=>v*(.86+.05*(j%3))),slats,holes:[[-1.5,14.6,1.7,1.6],[1.5,11.4,1.7,1.6],[-1.5,8.4,1.7,1.6],[1.5,5.4,1.8,1.7]].filter((_,e)=>holes>>e&1),...o}));
  L.forEach(([i,c,x=0],j)=>loggiaStack(kit,q,m(i,c)+x,c*b-.15+Math.abs(x)*2,{color,seed:j*11+k}))};
 const a113=C(STONE113),a125=C(STONE125);
 bays('h113',37,a113,[[9,13],[20,6],[31,11,7.4]],[[0,5,-1.6],[5,2],[14,4],[25,4],[35,2]]);
 bays('h125',33,a125,[[5,7,7.2],[16,14],[27,5]],[[0,2],[10,4],[20,4],[31,2]]);
 bays('p113',5,C('#c4b595'),[],[[3,2,.3]]);
 bays('h122',18,C('#b0a792'),[[3,5],[13,10]],[[0,1],[7,4],[17,1]],{deep:false});bays('h124',15,C('#b9ad95'),[[3,9],[10,6]],[[0,1],[6,3],[13,2]],{deep:false});
 // ---- the shops before 113: a green band over dark panels, windows full of goods between the doors, a green field at the corner
 {const q=W('s113');if(q){const L=q.L,n=10;for(let i=0;i<n;i++)q.B(S.met,(i+.5)*L/n,4.15,.14,L/n-.03,.95,.28,GREEN.map(v=>v*(.9+.18*h1(i,7))));for(let u=2.2,i=0;u<L-2;u+=6.1,i++){if([9.4,25.7,50.2,64.1].some(d=>Math.abs(d-u)<4.6))continue;displayWindow(kit,q,u,3.9,{trade:i%3?'food':'bakery',top:3.05,frame:PANEL.map(v=>v*1.6)})}
  sign(kit,q,38,6,4.15,{text:'СУПЕРМАРКЕТ',color:GREEN,height:.74,offset:.3,depth:.06});sign(kit,q,13.5,5.8,4.15,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:GREEN,height:.72,offset:.3,depth:.06});sign(kit,q,62.6,5.8,4.15,{text:'НАУБАЙХАНА • ПЕКАРНЯ',color:GREEN,height:.72,offset:.3,depth:.06})}}
 {const q=W('c113');if(q){q.B(S.met,q.L/2,4.15,.14,q.L+.2,.95,.28,GREEN);q.B(S.met,15.4,1.75,.07,3,3.7,.14,GREEN.map(v=>v*.86));sign(kit,q,10.8,5.4,4.15,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.7,offset:.3,depth:.06})}const e=W('e113');if(e)e.B(S.met,e.L/2,4.15,.14,e.L,.95,.28,GREEN.map(v=>v*.92))}
 shopSigns(kit,W,[['p113',.8,16.6,3.75,0,BLUE,C('#e0ddd2'),C('#30527f')]]);
 // ---- 125: a colonnade under a deep pale cover, shops behind it
 {const q=W('s125');if(q){const L=q.L,n=12,b=L/n;for(let i=0;i<3;i++)q.B(S.trim,(i+.5)*L/3,4.1,.82,L/3-.02,.82,1.64,CREAM.map(v=>v*(.94+.05*i)));
  for(let i=0;i<=n;i++){const u=Math.max(.35,Math.min(L-.35,i*b)),p=q.at(u,0,1.32),g=y(p[0]+X,p[2]+Z)-p[1];q.B(S.trim,u,(3.75+g-.2)/2,1.32,.5,3.95-g,.42,PIER);(T.posts??=[]).push({x:p[0],z:p[2],r:.34,k:'post'})}
  [1,4,6,9,11].forEach((i,k)=>displayWindow(kit,q,(i+.5)*b,3.7,{trade:['clothes','showcase','books','food','salon'][k],top:3.1}));
  sign(kit,q,L*.3,4.6,4.12,{text:'КИІМ • ОДЕЖДА',color:SMOKE,height:.58,offset:1.7,depth:.08});sign(kit,q,L*.72,4.4,4.12,{text:'ОПТИКА',color:SMOKE,height:.55,offset:1.7,depth:.08})}}
 // ---- the blade of concrete at the entrance, its tip bent to the west
 {const q=place(246.4,26.8);if(q){const A=[[0,1,-.2],[0,1,2.6],[.3,1.02,4.6],[1.9,2,7]],F=(v,g)=>{for(let i=0;i<3;i++){const[a,b,h]=A[i],[c,d,k]=A[i+1],e=i===2?1.1:0;q.Q(S.trim,[[a,v,h],[-b,v,h],[-d+e*2.6,v,k-e*1],[c,v,k]],[0,g],PIER)}};F(.18,1);F(-.18,-1);
  for(const E of[A.map(([a,,h])=>[a,h]),[[-1,-.2],[-1,2.6],[-1.02,4.6],[.86,5.9]],[[.86,5.9],[1.9,7]]])for(let i=0;i+1<E.length;i++){const[a,h]=E[i],[c,k]=E[i+1],g=E.length===4&&E[0][0]===0?1:-1;q.Q(S.trim,[[a,-.18,h],[a,.18,h],[c,.18,k],[c,-.18,k]],[g,0,.25],PIER.map(v=>v*.8))}q.post(-.5,0,.55)}}
 // ---- the pale pergola at the corner of Muratbaev, troughs with bushes, the railing and the lifted boom of the car park
 canopy(place(272,21.3),{l:15,w:4.4,h:3.3,deep:.75,edge:CREAM,posts:[]});for(const[u,v]of[[-6.9,-1.8],[-2.4,-1.8],[2.4,-1.8],[6.9,-1.8],[-6.9,1.8],[-2.4,1.8],[2.4,1.8],[6.9,1.8]]){const q=place(272+u,21.3+v);if(q){q.B(S.trim,0,0,1.6,.62,3.5,.45,PIER,false);q.post(0,0,.36)}}
 for(const a of[275.2,277.6])planter(place(a,17),1.6,.8,.7,C('#4f5a4c'));
 for(const[a,b]of[[203.4,234.4],[242.6,261]])for(let k=0,n=Math.round((b-a)/7.6),d=(b-a)/n;k<n;k++)pipeRail(place(a+(k+.5)*d,15.3),d,[GREY,GREY.map(v=>v*.9)],1.05);
 raisedBoom(place(235.2,15.4),PALE,C('#b3261e'),1);
 // ---- 110: white ribs from the ground to the roof, red-brown fields under the windows of every second row
 {const q=W('h110');if(q){const k=21,b=(q.L-.9)/k;for(let i=0;i<=k;i++)q.B(S.trim,.45+i*b,15.2,.13,.3,28,.26,RIB.map(v=>v*(.92+.1*h1(i,8))));for(let i=0;i<k;i+=2)for(let j=1;j<9;j++)q.B(S.trim,.45+(i+.5)*b,1.45+j*3.1,.06,b-.34,1,.12,RED.map(v=>v*(.85+.3*h1(i,j+10))))}}
 // ---- Sharipov 77A: a red-brown belt, a white balustrade before the attic storey
 for(const n of['n77','n77b','w77']){const q=W(n);if(!q)continue;const L=q.L;q.B(S.trim,L/2,4.15,.05,L,.62,.1,RED);q.B(S.trim,L/2,8.25,.14,L+.3,.3,.5,RIB);q.B(S.trim,L/2,9.1,.08,L+.1,.14,.26,RIB);for(let u=.3;u<L;u+=.62)q.B(S.trim,u,8.72,.08,.16,.66,.16,RIB)}
 // ---- the restaurant: walls of glass between piers of orange brick under a dark frame, a pale cover over the low room
 {const q=W('rw');if(q){const L=q.L;q.B(S.gl,L/2,4.25,.1,L-4.6,6.6,.14,LIT);for(let i=0;i<=4;i++)q.B(S.met,2.3+i*(L-4.6)/4,4.25,.2,.1,6.6,.12,SMOKE);q.B(S.met,L/2,4.3,.2,L-4.6,.16,.12,SMOKE);for(const u of[1.35,L-1.35])q.B(S.trim,u,4,.12,1.8,7.6,.24,BRICK);q.B(S.met,L/2,8.35,.45,L+1,1.1,.9,SMOKE);q.B(S.trim,L/2,.35,.16,L,.9,.32,BRICK.map(v=>v*.85))}}
 {const q=W('rn');if(q){const L=q.L;q.B(S.gl,L/2,6.1,.1,L-5,2.6,.14,LIT);for(let i=0;i<=4;i++)q.B(S.met,2.5+i*(L-5)/4,6.1,.2,.1,2.6,.12,SMOKE);for(const u of[1.5,L-1.5])q.B(S.trim,u,6,.12,1.9,3.6,.24,BRICK);q.B(S.met,L/2,8.35,.45,L+1,1.1,.9,SMOKE)}}
 {const q=W('ln');if(q){const L=q.L;for(const u of[2.7,L-3])displayWindow(kit,q,u,4,{trade:'cafe',bottom:.8,top:3.1,frame:SMOKE});q.B(S.trim,L/2,4.15,.7,L+1.2,.3,1.6,PALE);q.B(S.trim,L/2,.25,.12,L+.1,.8,.24,BRICK)}const e=W('lw');if(e){displayWindow(kit,e,e.L/2,3.6,{trade:'cafe',bottom:.8,top:3.1,frame:SMOKE});e.B(S.trim,e.L/2,4.15,.4,e.L+.6,.3,1,PALE);e.B(S.trim,e.L/2,.25,.12,e.L,.8,.24,BRICK)}}
 // ---- the underpass at Muratbaev, the shop beside it
 underpassHall(place(277.8,-17.6),{l:6.4,w:3.4,g:1});
 {const q=W('un');if(q){displayWindow(kit,q,6.2,3.4,{trade:'food',top:2.35});sign(kit,q,6.1,4,2.95,{text:'Мини-маркет',color:BLUE,height:.75,offset:.24})}}
 roadSign(place(9.4,12.2),{kind:'cross',g:-1,h:2.8});roadSign(place(269.4,10.6),{kind:'cross',g:-1,h:2.8});roadSign(place(279.6,-9),{kind:'cross',g:1,h:2.8});roadSign(place(33.6,11.9),{kind:'parking',g:-1,h:2.7});roadSign(place(152.2,11.3),{kind:'bus',g:-1,h:2.7});roadSign(place(131.8,-8.8),{kind:'bus',g:1,h:2.7});
}
