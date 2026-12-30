// Zone republic: Abai avenue between Chaikovsky street and Seifullin avenue, both sides, 428 m. Written by a = metres west of the crossing of Chaikovsky and b = metres north of the line (-1102, 1880) - (-1528, 1920): at(a, b). Kerbs: south near b = -5.4, lawn in the middle 8 to 10.8, north near 24; Nauryzbai Batyr crosses at a = 125 to 160, Seifullin from 412.
// Looks from pictures that were only looked at: KartaView 6315961 and 6315993 (7 November 2022, eastward on the southern half), 6046249 (6 September 2022) and 6211417 (12 October 2022, westward on the northern half), 6330713 (12 November 2022, the crossing of Seifullin),
// Wikimedia Commons (29 April 2026, Chaikovsky 149) and an aerial picture without a date (roofs, walks, the shelter, the path to number 28). The positions of the two eastward drives run up to 40 m ahead of the place, corrected by the aerial picture.
// 59, 61, 63 and 65 are on the city's list of fronts renewed in 2026; no picture of them after the work was found: they get the pale stone and black rails of the neighbours that have one, roofs from the air, storeys from the map.
// Only from the air: 28 but for its eastern wing, 26Г, 30А, Nauryzbai 148; their walls are plain and by eye. Number 26 belongs to abaya-04.js, the towers behind the iron fence to republic-nauryzbai.js. Not shown: names on boards and on the shop, the picture in its window. Format: README.md here.
import {C,r2} from './republic-parts.js';import {DARK,trolley,renewed} from './opera-kit.js';
import {stalin,board,bench,bin,door,fence,streetLamp,walls,streetObjects,roadSign,noStopSign,lightPoster,signalArm,signalPost,cameraArm,hungSignal,roadFrame,lowWall,gatePost,roadPaint,displayWindow,awning,railBalcony,airBasket} from './street-kit.js';
const O=[-1102,1880],LEN=Math.hypot(426,40),U=[-426/LEN,40/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],EAST=84.7,WEST=264.7;

// ---------------------------------------------------------------- houses
const RED='#a2412d',COAL='#56575a';
/** the shop round the corner of Seifullin: a dark ground floor with a wide cornice, its corner is round */
const SHOP=[[379,-13.9],[408.4,-13.9],[410.9,-14.6],[412.7,-16.4],[413.4,-18.9],[413.4,-29.5]];
export const houses=[
 [...at(247,57),stalin({lv:4,sd:.35,h:14.2,wall:'#cbbf9f',roof:'#6b4b45',plinth:'#6b5d50',balconies:false})],
 [...at(320,57),stalin({lv:4,sd:.62,h:13.8,wall:'#d6ccb4',roof:'#9da3a2',plinth:'#7a7062',balconies:false})],
 [...at(384,57),stalin({lv:4,sd:.48,h:13.8,wall:'#cdbf9d',roof:'#8d9595',plinth:'#6b5d50',balconies:false})],
 [...at(92,56),stalin({lv:4,sd:.7,h:14,wall:'#d3c7aa',roof:'#8b9596',plinth:'#7a7062',balconies:false})],
 [...at(115,80),stalin({lv:4,sd:.25,h:14,wall:'#c9b993',roof:'#9c4038',plinth:'#6b5d50'})],
 // Chaikovsky 149: six storeys of sand-coloured stone, the upper one under a dark roof
 [...at(35,78),{lv:6,kind:3,k:1,sd:.4,wall:'#cbb892',h:21,shape:1,roof:'#4d4a50',plinth:C('#7b6a58')}],
 [...at(24,100),{lv:3,kind:4,k:0,sd:.3,wall:'#cdc0a3',h:10.8,shape:1,roof:'#8f9697'}],
 // number 28 of the agrarian university, 26Г with its dark canopy, the low house in the yard
 [...at(179,-50),{lv:3,kind:8,k:1,sd:.5,wall:'#d5c7a4',h:11,shape:1,roof:'#7f4a3d',plinth:C('#7a6656'),entrances:[at(179.7,-32.1),at(238,-56.45)]}],
 [...at(76,-40),{lv:2,kind:4,k:4,sd:.4,wall:'#b8b0a1',h:7.4,shape:0,roof:'#9a9b98',plinth:C('#55585a')}],
 [...at(76,-18),{lv:1,kind:4,k:15,sd:.2,wall:'#6d7072',h:4.6,shape:0,roof:'#54585b',pass:true}],
 [...at(335.6,-50),{lv:1,kind:4,k:4,sd:.3,wall:'#b9b09e',h:4,shape:2,roof:'#4c6f62'}],
 // Seifullin 538: red walls between white strips under a red tin roof
 [...at(360,-40),{gone:true}],
 [...at(392,-76),{lv:1,kind:4,k:4,sd:.4,wall:'#b0a694',h:4.2,shape:0}]];
export const build=[
 // the outline of the map; built again so that the old shop doors behind the dark shop go with the old house
 {ring:[392.1,-65.8,410.3,-65.6,409.9,-21.2,355.1,-21.8,355.6,-68.4,370.8,-68.3,370.5,-34.9,391.9,-34.7].flatMap((v,i,L)=>i%2?[]:at(v,L[i+1])),lv:3,kind:4,k:0,sd:.5,wall:RED,h:10.8,shape:1,roof:'#7c3a34',plinth:C('#5d4a44')},
 {ring:[...SHOP,[409.4,-29.5],[409.4,-21.8],[379,-22.2]].flatMap(p=>at(...p)),kind:1,lv:1,h:5,k:15,sd:.2,wall:COAL,shape:0,roof:'#5f6163',bare:true}];
export const fronts=[door(at(386.9,-13.95),1),door(at(362.2,-21.75),28),door(at(410.1,-36),3),door(at(355.35,-46.5),28)];

// ---------------------------------------------------------------- ground
/** the middle and the verges are grass without ditches; the northern walk is one and lies further from the kerb than on the map */
const grass=(...q)=>[0,strip(...q),null,true];
export const inlay=[
 grass(2,118.5,7,11.6),grass(162.5,403,7,11.9),grass(8,118.5,23,34.2),grass(162.5,403,23.2,35),grass(18,50.5,-7.9,-5),grass(88,121,-16,-5.2),grass(163.5,262,-8.05,-4.8),grass(289,328.5,-8.05,-4.9),grass(334,403,-8.1,-4.9),
 [2,strip(7,123.5,29,33.4)],[2,strip(160,404,30,34.6)],
 // the pavement of brick slabs from the drive of number 26 to Nauryzbai, wide at the stop
 [2,strip(51,90,-14.4,-5.8),null,true],[2,strip(90,123.5,-10.7,-5.8),null,true],
 // the second stop, and the broad way to the doors of number 28
 [2,strip(262,289,-10.6,-5.6),null,true],[2,strip(232.3,243.6,-55.9,-10.3)],
 // before the red house the walk reaches the walls
 [2,strip(344,378.8,-13.4,-8)],[2,strip(360.2,364.2,-15.8,-13.2)]];
export const clear=[strip(2,411,6.6,11.6),strip(7,121,28.6,33.9),strip(162,404,29.6,34.9),strip(52,126,-16,-6.3),strip(258.5,291,-10.8,-6.4),strip(378,417,-31,-12.8),strip(231.5,244.4,-56,-10)];
/** the concrete wall between the kerb and the old elms: solid, it is drawn below */
export const fences=[fence([at(166,-5.75),at(208,-5.72),at(253,-5.7)],5,.95)];
export const moveStops=[[-1203.65,1896.75,...at(70.5,-7.5)]];
/** the posts of the map and new ones between them: they all carry the wires */
const SOUTH=[[37,-6],[64.6,-6.2,1],[85.3,-6],[110.2,-6.1],[164.6,-6.6,1],[186.2,-6.4,1],[205.9,-6.2],[238.3,-6.4,1],[269.9,-5.8],[292.8,-6,1],[315,-5.8],[338.4,-6,1],[367.3,-6.1,1],[395.2,-6.2]],
 NORTH=[[16.1,23.9],[47.7,24.4,1],[80,24.1],[111.4,24.7,1],[170.3,24.4],[202.5,24.8,1],[234.3,24.6],[266.7,25,1],[298.3,24.7],[330.6,25.3,1],[362.3,24.9],[393.4,25.4,1],[460.9,25.1]];
export const lamps=[...SOUTH.filter(p=>p[2]).map(p=>streetLamp(at(...p),-Math.PI/2-.09)),...NORTH.filter(p=>p[2]).map(p=>streetLamp(at(...p),Math.PI/2-.09))];

// ---------------------------------------------------------------- trees
const e='elm',o='oak',s='street',y='birch';
export const trees=[
 // the middle: young ones up to Nauryzbai, then tall pines and larches in loose groups, brown below, with wide gaps
 ...[9.6,16.2,24.8,30.1,38.9,52.4,57.7,66.3,78.8,84.1,95.2,101.7,108.9].map((a,i)=>[a,9.3+.25*Math.sin(i*1.7),+(2.9+.6*Math.sin(i*2.6)).toFixed(1),y]),
 [168.4,9.2,15.5,2],[173.6,9.8,17,2],[183.9,9.1,13,3],[190.2,9.6,16.5,2],[195.1,9,14.2,2],[207.7,9.7,17.8,2],[213.4,9.2,15.1,2],[218.2,9.9,12.4,3],[231.6,9.4,16.8,2],[246.3,9.8,14.6,2],[251.1,9.1,17.4,2],[262.9,9.6,15.8,2],[279.4,9.3,16.9,2],[284.6,10,13.7,2],[301.8,9.5,15.2,2],[327.2,9.8,14.1,2],[349.7,9.4,17.6,2],[371.3,9.9,9.4,y],[389.6,9.5,13.8,2],
 // the northern verge: high elms, their foot in the grass between kerb and walk, a few saplings
 [61.9,27.7,16.8,s],[70.4,27.2,14.5,e],[92.3,27.8,17.6,s],[104.6,27.4,13.2,e],
 [167.6,28.1,17,s],[175.2,27.5,12.6,e],[183.1,28.3,18.2,s],[189.4,27.9,15.4,s],[199.7,28.2,13.1,o],[208.2,27.6,17.3,s],[215.9,28.4,18.6,s],[229.1,27.8,14.4,e],[239.6,28.2,16.9,s],[246.8,27.5,11.8,o],[257.4,28.3,17.7,s],[272.9,27.9,15.9,s],[279.8,28.2,12.3,e],[288.5,27.6,18.4,s],[303.9,28.1,14.7,e],[311.6,27.7,16.2,s],
 [179.3,26.4,3.4,y],[194.3,26.2,2.8,4],[222.7,26.5,3.1,4],[250.7,26.3,3.8,y],[263.4,27.1,2.9,4],[266.2,27.9,3.3,4],[283.9,26.4,2.6,4],[316.6,26.5,4.1,y],
 // behind the northern walk, before the houses
 [174.4,36.3,15.3,e],[186.7,36.8,17.9,s],[211.2,36.4,13.8,e],[226.4,36.9,16.4,s],[242.1,36.2,12.7,o],[318.3,36.7,14.8,e],[331.8,37.1,16.6,s],[363.1,36.6,13.3,o],[395.7,36.2,15.7,s],
 // the garden west of number 26: blue spruces in a thick group, a round maple at the walk
 [21.8,-13.2,14,3],[25.6,-17.8,15.5,3],[29.4,-13.9,12.5,3],[31.8,-19.6,14.5,3],[37.9,-17.6,13,3],[24.3,-23.4,11.5,3],[34.7,-25,13.5,3],[44.6,-20.4,10.5,3],[47.3,-13.4,14.5,o],
 // bare trunks between the walk and the iron fence at Nauryzbai
 [92.6,-12.9,13.5,e],[99.8,-13.6,16.5,s],[108.3,-12.7,12.4,e],[113.9,-13.8,17.2,s],[121.2,-13.1,14.1,e],
 // behind the stop, before the red house
 [264.3,-12.4,15.2,o],[271.8,-12.1,9.5,3],[279.6,-12.6,11.5,3],[286.4,-12,13.8,o],[353.6,-16.6,15.4,s],[368.9,-15.9,12.8,e]].map(([a,b,...q])=>[...at(a,b),...q]);

// ---------------------------------------------------------------- things
export const things=[bench(at(177.4,35.4),175,'bench_cast'),bench(at(191.6,35.3),176,'bench_cast'),bin(at(193.4,35.3),175),bench(at(219.8,35.5),175,'bench_cast'),bench(at(248.6,35.6),174,'bench_cast'),bin(at(250.4,35.6),175),bench(at(296.2,35.5),175,'bench_cast'),bench(at(341.3,35.4),176,'bench_cast'),bin(at(343.2,35.4),175),
 bench(at(48.7,34.3),175,'bench_cast'),bench(at(87.4,34.2),176,'bench_cast'),bin(at(89.2,34.2),175),bench(at(34.2,-11.6),355,'bench_iron'),bench(at(39.4,-11.6),356,'bench_iron'),bin(at(83.6,-13.4),355),bench(at(105.1,-11.5),355,'bench_iron'),bin(at(103.2,-11.4),355),bin(at(246.4,-11.4),355),bench(at(248.6,-11.5),354,'bench_iron'),[...at(120.6,27.4),265,'cabinet']];
export const boards=[board(at(13.4,27),WEST,3,1),board(at(129.4,-12.3),175,1,1),board(at(159.4,-12.2),175,5,1),board(at(165.2,27.3),WEST,6,1),board(at(258.2,-8.9),EAST,2,1),board(at(344.9,-7.3),EAST,4,1)];

// ---------------------------------------------------------------- the road: the solid line of the kerb lanes, yellow teeth at the stops, arrows, mended places
const {line,patch,crack}=roadPaint(at),arrow=(a,b,g)=>[line([a,b],[a+2.6*g,b],.16),line([a+3.6*g,b],[a+2.3*g,b+.42],.2),line([a+3.6*g,b],[a+2.3*g,b-.42],.2)],long=(a0,a1,b)=>Array.from({length:Math.round((a1-a0)/8)},(_,i)=>line([a0+i*8,b],[a0+i*8+8.02,b],.14)),
 teeth=(a0,a1)=>{const n=Math.round((a1-a0)/4);return Array.from({length:n},(_,i)=>line([a0+i*(a1-a0)/n,i%2?-2.9:-4.9],[a0+(i+1)*(a1-a0)/n,i%2?-4.9:-2.9],.12,1))};
export const marks=[
 ...patch(29,16.8,4.8,1.9,.4),...patch(74,2.2,5.6,1.8,.35),...patch(191,19.4,3.6,1.7,.45),...patch(247,1.4,6.4,2,.35),...patch(308,14.6,5.2,1.8,.4),...patch(372,-1.4,4.2,2.1,.4),
 ...crack([[52,18.1],[59,17.4],[67,18.2]]),...crack([[96,13.6],[103,14.3],[110,13.8]]),...crack([[178,.7],[186,1.4],[195,.8]]),...crack([[221,16.9],[228,17.6],[236,17]]),...crack([[270,14.2],[270.8,17.6],[270.1,20.8]]),...crack([[318,3.2],[327,2.5],[335,3.1]]),...crack([[349,18.4],[356,17.7],[364,18.5]]),
 ...teeth(59,83),...teeth(267,287),...long(20,52,-2.1),...long(180,260,-2.1),...long(294,398,-2.1),...long(16,112,20.4),...long(172,396,20.6),
 ...arrow(98,-3.6,-1),...arrow(186,1.3,-1),...arrow(186,4.8,-1),...arrow(186,-3.7,-1),...arrow(300,-3.6,-1),...arrow(101,15.3,1),...arrow(101,18.7,1),...arrow(101,22.3,1),...arrow(212,22.4,1),...arrow(304,22.6,1),...arrow(378,15.6,1),...arrow(378,18.9,1),...arrow(378,22.7,1)];

// ---------------------------------------------------------------- the picture
const PALEST=C('#d9cfb6'),LIME=C('#ddd6c3'),SAND=C('#d2c39f'),FOOT=C('#5b5047'),GRANITE=C('#7a7062'),WHITE=C('#cfcac0'),STEELY=C('#6a6b6e'),CREAM=C('#e0d5b8'),IRON=[.022,.023,.025];
const w=(p,a,b)=>[...at(...p),...at(...a),...at(...b)],n61=[247,57],n63=[320,57],n65=[384,57],n59=[92,56],RD=[360,-40],SH=[395,-17];
const WALL={n61:w(n61,[275.6,50.3],[219.2,50.6]),e61:w(n61,[219.2,50.6],[219.3,65]),w61:w(n61,[275.7,64.7],[275.6,50.3]),n63:w(n63,[347.8,49.9],[292.7,50.1]),e63:w(n63,[292.7,50.1],[292.8,63.7]),w63:w(n63,[347.8,63.5],[347.8,49.9]),
 n65:w(n65,[400.7,51.2],[366.2,50.5]),e65:w(n65,[366.2,50.5],[366,63.2]),w65:w(n65,[400.4,64],[400.7,51.2]),n59:w(n59,[109.1,48.9],[76,49]),e59:w(n59,[76,49],[76.1,64]),w59:w(n59,[109.2,63.4],[109.1,48.9]),
 n149:w([35,78],[50,69],[20.4,68.4]),c26:w([76,-40],[66.3,-26.4],[86.7,-26.3]),m28:w([179,-50],[187.4,-56],[285.9,-56.9]),e28:w([179,-50],[171.9,-32],[187.6,-32.2]),w28:w([179,-50],[286.1,-33.1],[302.6,-33.3]),
 r:w(RD,[355.1,-21.8],[409.9,-21.2]),rw:w(RD,[409.9,-21.2],[410.3,-65.6]),re:w(RD,[355.6,-68.4],[355.1,-21.8]),...Object.fromEntries(SHOP.slice(1).map((q,i)=>['s'+i,w(SH,SHOP[i],q)]))};
/** the renewed fronts: columns of balconies by window bay and storey, every house its own */
const RAILS={n61:[[3,1,2,3],[8,2,3],[12,1,2,3],[16,2]],n63:[[2,2,3],[6,1,2,3],[9,3],[14,1,2,3]],n65:[[2,1,2],[5,2,3],[8,1,2]],n59:[[3,1,2,3],[7,2]]};
export function draw(kit){const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 trolley(kit,SOUTH.map(p=>[...at(...p),1,7]),N[0],N[1]);trolley(kit,NORTH.map(p=>[...at(...p),-1,7.6]),-N[0],-N[1],{arm:1,pair:[2.5,3.1],band:.2});
 renewed(kit,wall,[...['n61','e61','w61'].map(k=>[k,14.2,.9,FOOT,4,PALEST,6.2,4.6]),...['n63','e63','w63'].map(k=>[k,13.8,1.1,GRANITE,3.95,LIME,6,4.7]),...['n65','e65','w65'].map(k=>[k,13.8,.8,FOOT,7.1,SAND,6.2,4.6]),...['n59','e59','w59'].map(k=>[k,14,1,GRANITE,4,LIME,9,4.6]),['n149',21,1.2,GRANITE,4.3,CREAM],['e28',11,0,FOOT,4.4,CREAM],['w28',11,0,FOOT,4.4,CREAM],['m28',11,0,FOOT,4.4,CREAM]]);
 for(const[k,L]of Object.entries(RAILS)){const W=wall(k);if(!W)continue;const n=Math.floor((W.L-.9)/3),bw=(W.L-.9)/n,fh={n61:3.3,n59:3.25}[k]??3.2,used=new Set(L.map(q=>q[0]));for(const[i,...F]of L)if(i<n)for(const f of F)railBalcony(kit,W,.45+(i+.5)*bw,.7+f*fh,{l:2.4+(i%3)*.25,slab:LIME});for(let i=1;i<n;i++)if((i*7+n)%4===0&&!used.has(i)&&!used.has(i-1))airBasket(kit,W,.45+i*bw,.9+fh*(1+(i*5+n)%3))}
 // ---- 26Г: glass under the canopy; 28: a flat roof on posts over the doors at the end of the way
 {const W=wall('c26');if(W)for(const u of[3.6,10.2,16.8])displayWindow(kit,W,u,5.4,{trade:'food',bottom:.4,top:3,frame:[.05,.052,.055]})}
 {const W=wall('m28');if(W)awning(kit,W,50.6,6,3.5,-2.6,CREAM)}
 // ---- the red house: white strips on every second pier, a white belt; the dark shop with piers of grey stone, glass between them and a cornice in three steps
 for(const k of['r','rw','re']){const W=wall(k);if(!W)continue;const n=Math.floor((W.L-.9)/3),bw=(W.L-.9)/n;for(let i=0;i<=n;i+=2)W.B(S.trim,Math.max(.25,Math.min(W.L-.25,.45+i*bw)),4.9,.05,.5,10,.1,WHITE);W.B(S.trim,W.L/2,10,.09,W.L+.1,.36,.2,WHITE);W.B(S.trim,W.L/2,7.35,.06,W.L,.16,.12,WHITE)}
 for(let i=0;i<5;i++){const W=wall('s'+i);if(!W)continue;const c=W.L/2,D=C('#4b4c4f');W.B(S.trim,c,4.15,.14,W.L+.06,1.2,.28,D);W.B(S.trim,c,4.86,.26,W.L+.16,.24,.52,D.map(v=>v*1.25));W.B(S.trim,c,3.5,.2,W.L+.1,.12,.4,D.map(v=>v*1.4));W.B(S.trim,c,.1,.08,W.L+.02,1,.16,D);
  const m=i===0?6:i===4?3:1,d=W.L/m;for(let j=0;j<=m;j++)if(m>1)W.B(S.trim,Math.max(.3,Math.min(W.L-.3,j*d)),1.7,.12,.6,3.6,.24,STEELY.map(v=>v*(.92+.06*(j%3))));
  for(let j=0;j<m;j++)if(!(i===0&&j===1))displayWindow(kit,W,(j+.5)*d,m>1?d-1.1:d-.05,{trade:(j+i)%2?'clothes':'food',bottom:.6,top:3.35,frame:[.06,.062,.066]})}
 // ---- the wall at the kerb, patched concrete; brick posts in the old iron fence before the towers
 lowWall(place,166,253,-5.72,{h:.95,w:.3,step:5.8,color:C('#a5a49e')});
 for(const a of[98.4,102.2,106.1,109.8,113.7,117.4,121.3,125.1,128.8])gatePost(place(a,-16.9),C('#7d5142'),.55,1.95);
 // ---- lights, the lattice over the lanes before Seifullin, signs, posters
 signalArm(place(120.2,24.9),6.5);signalArm(place(163.2,-6.3,180),6.5);signalPost(place(130.6,-7.4),{foot:C('#c58f17'),arm:.4,h:3.9,g:1});signalPost(place(156.6,-7.4),{foot:C('#c58f17'),arm:.4,h:3.9});
 const F=[at(405.6,26),at(405.6,9.4),at(405.6,-6.7)],legs=[.13,.135,.14];roadFrame(kit,F[0],F[1],{legs,foot:legs,bays:14});roadFrame(kit,F[1],F[2],{legs,foot:legs,bays:14});
 for(const b of[13.6,20.6])hungSignal(place(405.6,b),6.1,-1);hungSignal(place(405.6,2.2),6.1,1);for(const b of[15.4,16.6,17.8])roadSign(place(405.2,b),{kind:'bus',h:7.6,w:1.05,g:-1,post:false});
 cameraArm(place(291.4,24.9),{reach:7.5,cams:[2.8,5.6]});
 roadSign(place(87.4,-6.4),{kind:'bus',g:1});roadSign(place(290.6,-6.3),{kind:'bus',g:1});noStopSign(place(372.8,-6.3),{g:1});roadSign(place(382.4,-6.3),{kind:'parking',g:1});roadSign(place(159.6,24.9),{g:-1});roadSign(place(124.6,-6.3),{g:1});noStopSign(place(186.4,24.9),{g:-1});
 lightPoster(place(46.2,-6.4),{color:C('#2f7a3f'),word:'КОНЦЕРТ'});lightPoster(place(226.8,25.2),{color:C('#8a3b2c'),word:'ТЕАТР'});lightPoster(place(313.4,25.3),{color:C('#2a6fa8')});lightPoster(place(273.2,-9.9),{color:C('#a02a3a')})}
