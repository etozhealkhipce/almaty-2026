// Zone republic: Abai avenue between Abylai Khan avenue and Chaikovsky street, both sides, 285 m. Written by a = metres west of the crossing of Abylai Khan and b = metres north of the line (-818, 1854) - (-1102, 1880): at(a, b). Kerbs: south near b = -5.5, lawn in the middle 8 to 10, north near 23.5; Zheltoksan crosses at a = 131 to 166.
// Looks from pictures that were only looked at: KartaView 6315961 and 6315993 (7 November 2022, eastward on the southern half), 6211417 (12 October 2022, westward on the northern half), 6312985 (4 November 2022), 6046249 (6 September 2022, Zheltoksan), an aerial picture without a date.
// Number 26, the surgical clinic of the zooveterinary institute (1954): its middle on a photograph in the Russian Wikipedia, the wings between the trees on 6315961, the plan of the roofs from the air. 47 and 51/53 are on the city's list of fronts renewed in 2026;
// 365info.kz (16 October 2026) shows a front of three storeys with gables over the windows and curved black rails under the news about 51/53. No picture of 47 after the work was found: it gets the pale stone of its neighbour 35/37.
// Zheltoksan 171: the map says two storeys, the pictures show a pale panel house of nine. No picture: the one-storey houses at the library, number 24, the yard sides. Not shown: the apple and the red figure on the pavement, the words on number 26.
// Described elsewhere: the library (republic-abai.js), the northern trees and posts east of Zheltoksan, Zheltoksan 168 (opera-abai.js), the lamps in the middle (republic-abai-middle.js). Format: README.md here.
import {C,r2} from './republic-parts.js';import {trolley,renewed} from './opera-kit.js';
import {stalin,nine,board,bench,bin,kiosk,fence,streetLamp,walls,streetObjects,roadSign,noStopSign,lightPoster,signalArm,laneMast,cameraArm,lowWall,roadPaint,stairCover} from './street-kit.js';
const O=[-818,1854],LEN=Math.hypot(284,26),U=[-284/LEN,26/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],EAST=84.7,WEST=264.7;

// ---------------------------------------------------------------- houses
const CREAM='#dfcda6',TIN='#a8473f',ATTIC=11.4,MID=16;
export const houses=[
 [...at(70,57),{lv:4,kind:3,k:0,sd:.5,wall:'#cfc4a9',h:14,shape:1,roof:'#6b4c4c',plinth:C('#6b5d50')}],
 [...at(210,57),stalin({lv:3,sd:.5,h:11.2,wall:'#d8d0ba',roof:'#8d9497',plinth:'#8a8172'})],
 [...at(285,-46),{lv:2,kind:8,k:1,sd:.5,wall:CREAM,h:9.4,shape:1,roof:TIN,plinth:C('#6d4a40'),bare:true,entrances:[]}],
 [...at(197,-80),nine({wall:'#bbb8ae',h:28,sd:.3,shape:0})],
 [...at(70,-45),{lv:1,kind:4,k:4,sd:.4,wall:'#b3aa98',h:3.4,shape:0}],[...at(70,-78),{lv:2,kind:4,k:4,sd:.4,wall:'#a9a89f',h:6,shape:0}]];
/** a wing's end with its round bay towards the avenue: from a0 to a1, a high attic */
const bay=(a0,a1)=>{const m=(a0+a1)/2,r=5,P=[[a1,-49],[a1,-34.6]];for(let i=0;i<=6;i++){const t=i*Math.PI/6;P.push([m+Math.cos(t)*r,-34.6+Math.sin(t)*2.6])}P.push([a0,-34.6],[a0,-49]);return{ring:P.flatMap(p=>at(...p)),kind:8,lv:2,h:ATTIC,k:1,sd:.5,wall:CREAM,shape:1,roof:TIN,bare:true}};
export const build=[
 // number 26: the middle of three storeys, the two ends
 {ring:strip(271,299.5,-38.4,-55).flat(),kind:8,lv:3,h:MID,k:15,sd:.2,wall:CREAM,shape:1,roof:TIN,bare:true},bay(228.3,244),bay(325.4,341.6),
 // the low shops along the east side of Zheltoksan 171, from the air only
 {ring:strip(185.8,190.4,-52,-90).flat(),kind:1,lv:1,h:3.6,k:3,sd:.3,wall:'#c4bdae',shape:0}];

// ---------------------------------------------------------------- ground
/** the two western stairs of the underpass at Abylai Khan */
const NW=stairCover(at(24.8,27.4),U,8,4.8),SW=stairCover(at(8.9,-8.3),U,10,3.7);
/** no ditch at the southern kerb before the library, none in the middle west of Zheltoksan; on the north side one broad walk instead of the map's two narrow ones */
const LAWN=[strip(23.5,120.5,-8.1,-5.95),strip(31.5,120,24.1,34.3),strip(175,235,25.1,34),strip(259,273,25.1,34),strip(176.5,287,7.8,9.8)];
export const shut=[NW.pit,SW.pit];
/** steps of number 26: half width, the platform across the wall, number and depth of the steps. Heights of slabs are absolute, like the terrain; the picture lies 14 cm above */
const HP=12.4,PF=[-38.4,-35.9],FL=5,T=.36,E26=[...at(285.25,0),-U[0],-U[1],HP];
export const slabs=[[...E26,35.9,38.5,49.41,49.41],[...E26,34.1,35.91,48.5,49.41]];
export const inlay=[...LAWN.map(q=>[0,q,null,true]),
 [2,strip(14,127,28.8,33.2)],[2,strip(17,31.6,23.95,29)],[2,strip(31.6,36.2,26,28.9)],[2,strip(156.8,275.5,29,33.6)],[2,strip(235,259,23.7,29.1),null,true],
 [2,strip(2.4,17,-13.9,-5.95),null,true],[null,NW.pit],[null,SW.pit],
 // paths: a cut across the lawn to the yard of 171, the curved one to number 26 and its forecourt
 [2,[at(186.6,-10.8),at(184.2,-10.8),at(173.6,-25.4),at(175.6,-26.4)]],
 [2,[[263.9,-10.8],[261.2,-10.8],[259.9,-16.5],[262.6,-24.2],[270.5,-31.6],[274,-31.6],[273.4,-29.8],[265,-22.8],[262.8,-16.3]].map(p=>at(...p)),[172,128,112,255]],
 [2,strip(272.6,297.8,-38.3,-29.8),[172,128,112,255]],[2,strip(281,289.4,-30,-10.8),[172,128,112,255]],
 // earth round the two trunks on the paved corner
 [0,strip(164.8,166.8,25.6,27.6)],[0,strip(171.9,173.9,25.2,27.2)]];
export const clear=[strip(20,126,-8.6,-5.7),strip(176,287,6.6,10.6),strip(158,275.5,23.55,27.6),strip(227.5,303,-37.8,-12),NW.apron,SW.apron];
export const fences=[NW.rim,SW.rim,fence([at(188.4,-14.6),at(216.6,-14.6)],5,1.2)];
/** lamps that stood in the cleared verges, and new ones between them: they all carry the wires */
const SOUTH=[[-32.6,-5.8],[-.6,-6.1,1],[19.4,-6.4,1],[47.6,-6],[79.6,-6.3,1],[111.6,-6.3],[144.5,-6.4],[177.3,-6.3,1],[205.6,-6.3],[232.4,-6.2,1],[258.2,-6.2],[290.4,-6.2,1],[322.1,-6.1]],
 NORTH=[[120.9,25.8],[159,24.1,1],[190,24.1,1],[221.6,25.4,1],[253.9,23.9,1],[274.4,25.4,1],[301.3,23.8]];
export const lamps=[...SOUTH.filter((p,i)=>i>1&&i!==6&&i!==8&&i!==10&&i!==12).map(p=>streetLamp(at(...p),-Math.PI/2-.09)),...NORTH.filter(p=>p[2]).map(p=>streetLamp(at(...p),Math.PI/2-.09))];

// ---------------------------------------------------------------- trees
const e='elm',o='oak',s='street';
export const trees=[
 // the southern verge: old elms that lean over the road, no poplars
 [25.6,-7.5,14.5,e],[33.2,-7.3,17,s],[39.1,-7.6,13,e],[53.4,-7.2,17.5,s],[58.2,-7.7,11,e],[66,-7.4,16.5,s],[73.3,-7.6,18,s],[86.6,-7.3,15,e],[91.4,-7.7,17.2,s],[98.9,-7.4,12,e],[105.2,-7.5,18.3,s],[117.1,-7.6,14,e],
 // the northern verge east of Zheltoksan
 [38.7,26.6,17,s],[45.4,26.1,12.5,e],[52.8,26.8,18,s],[59.3,26.3,15,s],[70.2,26.7,18.5,s],[78.3,26.2,13.5,e],[85.9,26.9,17,s],[99.4,26.4,16,s],[104.8,26.9,11.5,e],[113.6,26.5,17.5,s],
 // and west of it
 [165.8,26.6,15.5,s],[172.9,26.2,17.8,s],[180.4,26.9,13,e],[186.1,26.5,18.6,s],[196.7,26.3,16,s],[202.5,26.9,19,s],[211.8,26.6,14.2,e],[217.6,26.2,18,s],[227.4,26.7,17,s],[262.4,26.6,18.8,s],[269,26.3,13.6,e],
 // round heads cut every year in the middle, up to Zheltoksan
 ...[29.4,36.2,42.7,49.1,57.4,63.2,70.9,77.1,84.6,91.8,97.9,106.3,112.8].map((a,i)=>[a,9+.2*Math.sin(i*2.3),+(4.8+.6*Math.sin(i*1.9)).toFixed(1),e]),
 // west of it only young ones, and one that is grown
 ...[180.2,186.1,191.3,197.4,208.2,213.9,219.1,230.8,236.4,242.2,258.7,264.1,275.2,281].map((a,i)=>[a,8.9+.2*Math.sin(i*1.7),+(2.7+.5*Math.sin(i*2.6)).toFixed(1),'birch']),[250.6,8.9,8.5,2],
 // behind the southern walk
 [177.2,-13.3,14,e],[180.6,-12.9,17,s],[190.8,-13.1,12.5,e],[199.3,-12.8,17.5,s],[208.4,-13.2,13,e],[215.4,-12.6,16.5,s],[195.5,-20.6,15,e],[207.8,-23.4,16,s],
 // the garden of number 26: blue spruces in thick groups, a round maple at the walk, a pine
 [229.8,-14.2,12,3],[233.6,-18.6,14.5,3],[236.9,-13.6,13,3],[240.7,-17.2,15.5,3],[244.5,-13.4,11,3],[247.9,-17.9,14,3],[231.2,-24.3,12.5,3],[238.3,-24,13.5,3],[246.2,-24.7,11.5,3],[251.8,-14.6,12.5,3],[258.2,-13.9,9,3],[256.9,-21.4,5.5,3],[262.4,-30.2,4.5,3],
 [271.6,-13.6,15,o],[267.4,-18.8,11,e],[277.7,-12.7,13.5,o],[276.6,-22.2,12,e],[292.9,-13.4,14,2],[294.6,-20.4,14,3],[299.8,-14.8,13,3],[300.3,-24.8,12,3],[279.2,-27.4,3.4,3],[291.6,-27.6,3.6,3]].map(([a,b,...q])=>[...at(a,b),...q]);

// ---------------------------------------------------------------- things
export const things=[kiosk(at(33.8,27.4),355),bin(at(36.9,28.2),355),bench(at(43.4,34),175,'bench_cast'),bench(at(61.2,33.9),176,'bench_cast'),bin(at(63,33.9),175),bench(at(88.6,34),174,'bench_cast'),bench(at(196.4,34.1),175,'bench_cast'),bin(at(198.2,34.1),175),
 bin(at(241,28.4),355),bin(at(180.6,-11.2),355),bench(at(270.8,-15.4),92,'bench_iron'),kiosk(at(169,-35.4),265),kiosk(at(169,-45.4),265),[...at(205.8,-29.6),20,'swing'],[...at(121.8,27.8),265,'cabinet'],[...at(170.8,-9.6),85,'cabinet']];
export const boards=[board(at(118.4,-14.4),EAST,3,2),board(at(265.6,-11.9),EAST,5,2),board(at(156.4,28),WEST,1,2),board(at(20.4,-15),EAST,6,1)];

// ---------------------------------------------------------------- the road: the solid line of the kerb lane, arrows, cracks, mended places
const {line,patch,crack}=roadPaint(at),arrow=(a,b,g)=>[line([a,b],[a+2.6*g,b],.16),line([a+3.6*g,b],[a+2.3*g,b+.42],.2),line([a+3.6*g,b],[a+2.3*g,b-.42],.2)],long=(a0,a1,b)=>Array.from({length:Math.round((a1-a0)/8)},(_,i)=>line([a0+i*8,b],[a0+i*8+8.02,b],.14));
export const marks=[
 ...patch(66,-1.2,4.2,1.8,.4),...patch(94,17.6,5.6,2.2,.4),...patch(203,14.2,3.4,1.7,.45),...patch(238,1.6,6.2,1.9,.35),...patch(166.6,19.2,7,1.6,.4),
 ...crack([[37,18.2],[44,17.6],[51,18.4],[57,18]]),...crack([[78,13.4],[84,14.1],[90,13.5]]),...crack([[210,16.6],[213,17.6],[217,16.9],[221,18]]),...crack([[262,15.2],[268,16.1],[273,15.6]]),...crack([[70,3.1],[78,2.5],[85,3.3]]),...crack([[196,.6],[205,1.2],[213,.5],[219,1.1]]),...crack([[251,-3.8],[251.8,-.4],[251,3.2]]),
 ...long(180,252,-2.1),...long(180,276,20.1),
 ...arrow(48,1.2,-1),...arrow(48,-2.3,-1),...arrow(196,1.2,-1),...arrow(196,4.6,-1),...arrow(252,1.2,-1),...arrow(96,15.2,1),...arrow(96,18.6,1),...arrow(216,15.2,1),...arrow(258,18.4,1)];

// ---------------------------------------------------------------- the picture
const FOOT=C('#5b5047'),PALEST=C('#d9cfb6'),LIME=C('#ddd6c3'),IRON=[.022,.023,.025],PANEL=C('#c9c4b2'),LIGHT=C('#dcd9cf'),GOLD=C('#b9a04a'),YEL=C(CREAM),DOOR=C('#4a1f18'),STONE=C('#6b4a42'),GLASS=[.075,.1,.125],SOFFIT=C('#b5a986');
const WALL={n47:[...at(70,57),-940.9,1814.6,-849.9,1806],e47:[...at(70,57),-849.9,1806,-851.3,1791.8],w47:[...at(70,57),-942.2,1800.6,-940.9,1814.6],
 n51:[...at(210,57),-1088.5,1828.3,-982,1818.4],e51:[...at(210,57),-982,1818.4,-985.7,1780],w51:[...at(210,57),-1092,1791.1,-1088.5,1828.3],
 mid:[...at(285,-46),...at(271,-38.4),...at(299.5,-38.4)],wE:[...at(285,-46),...at(243.9,-40.5),...at(271,-40.5)],wW:[...at(285,-46),...at(299.4,-40.2),...at(325.5,-40.2)]};
export function draw(kit){const{S,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 NW.draw(kit);SW.draw(kit);
 trolley(kit,SOUTH.map(p=>[...at(...p),1,7]),N[0],N[1]);trolley(kit,NORTH.map(p=>[...at(...p),-1,7.6]),-N[0],-N[1],{arm:1,pair:[2.5,3.1],band:.2});
 renewed(kit,wall,[['n47',14,.9,FOOT,3.95,PALEST,6.2,4.6],['e47',14,.9,FOOT,3.95,PALEST,6.2,4.6],['w47',14,.9,FOOT,3.95,PALEST,6.2,4.6],...['n51','e51','w51'].map(k=>[k,11.2,.8,C('#8a8172'),4,LIME,6,4.75])]);
 const basket=(W,u,h)=>{W.B(S.met,u,h,.3,1,.72,.5,[.16,.16,.155]);for(let i=0;i<6;i++)W.B(S.met,u,h-.3+i*.12,.57,1.02,.035,.03,IRON)},
  // a rail that bellies out over a pale slab on two brackets
  balcony=(W,u,h,l)=>{W.B(S.trim,u,h,.5,l,.18,1,LIME);for(const g of[-1,1])W.B(S.trim,u+g*(l/2-.25),h-.24,.3,.2,.3,.6,LIME);const n=Math.round(l/.26),bar=p=>{rod(S.met,W.at(...p(.1,.92)),W.at(...p(.42,1.06)),.013,IRON);rod(S.met,W.at(...p(.42,1.06)),W.at(...p(1,.92)),.013,IRON)};
   for(let i=0;i<=n;i++)bar((y,d)=>[u-l/2+.05+(l-.1)*i/n,h+y,d]);for(const g of[-1,1])for(const d of[.2,.55])rod(S.met,W.at(u+g*(l/2-.05),h+.1,d),W.at(u+g*(l/2-.05),h+1,d),.013,IRON);
   for(const y of[.14,1]){rod(S.met,W.at(u-l/2+.05,h+y,.92),W.at(u+l/2-.05,h+y,.92),.025,IRON);for(const g of[-1,1])rod(S.met,W.at(u+g*(l/2-.05),h+y,0),W.at(u+g*(l/2-.05),h+y,.92),.025,IRON)}},
  // the pale box with cut ornament round an air conditioner
  box=(W,u,h)=>{W.B(S.trim,u,h,.32,1.05,.72,.6,LIME);for(const x of[-.26,0,.26])W.B(S.met,u+x,h,.625,.1,.36,.01,FOOT)};
 // ---- number 47: black baskets on the piers, never one over the other
 for(const k of['n47','w47']){const W=wall(k);if(W){const n=Math.floor((W.L-.9)/3.1),w=(W.L-.9)/n;for(let i=0;i*3+1<n;i++)basket(W,.45+w*(1+i*3-(i%3===1)),4.75+3.25*((i*5+1)%3))}}
 // ---- number 51/53: every window in a frame of stone, gables on the first floor, ledges on the second; brackets under the cornice, flat piers, balconies in columns that keep no strict step
 for(const k of['n51','e51','w51']){const W=wall(k);if(!W)continue;const n=Math.floor((W.L-.9)/3),w=(W.L-.9)/n,fh=10.2/3,m=i=>.45+(i+.5)*w,open=i=>k==='n51'&&[3,4,10,16,17,24,30,31].includes(i),nz=[W.nx,0,W.nz];
  for(let i=0;i<n;i++){const u=m(i);for(let f=0;f<3;f++){const b=.7+f*fh+.62,t=b+1.95;if(f?open(i):k==='n51'&&[3,8,10,17,24,27,31].includes(i)/* doors and shops */)continue;for(const g of[-1,1])W.B(S.trim,u+g*.77,(b+t)/2,.07,.2,t-b+.1,.14,LIME);W.B(S.trim,u,t+.12,.09,1.86,.2,.18,LIME);if(!f){W.B(S.trim,u,t+.2,.13,.3,.42,.26,LIME);continue}W.B(S.trim,u,b-.12,.16,2,.16,.32,LIME);
     if(f===1){const p=(x,y,o)=>W.at(u+x,t+.24+y,o);S.trim.quad(p(-1.02,0,.24),p(1.02,0,.24),p(0,.52,.24),p(0,.52,.24),nz,null,LIME);for(const g of[-1,1]){const a=p(g*1.1,0,.3),c=p(0,.6,.3),a1=p(g*1.1,0,0),c1=p(0,.6,0),q=g>0?[a,a1,c1,c]:[a1,a,c,c1];S.trim.quad(...q,[W.nz*g*.5,.87,-W.nx*g*.5],null,LIME)}}else W.B(S.trim,u,t+.3,.17,2.05,.13,.34,LIME)}
   if((i*7+3)%5===0&&!open(i))box(W,u+w/2,4.95+fh*(i%2))}
  for(let u=.4;u<W.L;u+=.9)W.B(S.trim,u,10.32,.24,.26,.26,.36,LIME);for(let i=0;i<=n;i+=6){W.B(S.trim,.45+i*w,7.2,.06,.42,6,.12,LIME)}
  if(k==='n51')for(const[i,l,both]of[[3.5,2,1],[10,1,1],[16.5,2,0],[24,1,1],[30.5,2,1]]){const u=m(i);for(const f of both?[1,2]:[2]){balcony(W,u,.62+f*fh,l>1?w+2.1:2.3);for(const g of l>1?[-.5,.5]:[0]){W.B(S.gl,u+g*w,.75+f*fh+1.2,.05,1.15,2.3,.1,GLASS);for(const v of[-.67,.67])W.B(S.trim,u+g*w+v,.75+f*fh+1.2,.08,.18,2.4,.16,LIME)}}}}
 // ---- number 26, the middle: five bays between white columns, doors in the three inner ones, pairs of windows, pointed niches above; a row of small teeth under the cornice, a parapet
 {const W=wall('mid');if(W){const c=W.L/2,P=4.2,niche=(u,y)=>{for(const g of[-1,1]){W.B(S.gl,u+g*.52,y+1.05,.05,.84,2.1,.06,GLASS);const p=(x,h)=>W.at(u+g*.52+x,y+h,.085);S.gl.quad(p(-.42,2.1),p(.42,2.1),p(0,2.5),p(0,2.5),[W.nx,0,W.nz],[.3,.25,.7,.25,.7,.75,.3,.75],GLASS);W.B(S.trim,u+g*.52,y+1.2,.1,.06,2.2,.05,LIGHT);W.B(S.trim,u+g*.52,y+1.5,.1,.84,.06,.05,LIGHT);W.B(S.trim,u+g*1,y+1.15,.12,.12,2.3,.14,LIGHT)}W.B(S.trim,u,y+1.2,.12,.18,2.4,.14,GOLD)};
   W.B(S.trim,W.L/2,-1,.06,W.L+.1,2,.12,STONE);
   for(let i=-2;i<=2;i++){const u=c+i*P;if(Math.abs(i)<2){W.B(S.trim,u,2.15,.06,2.3,4.3,.12,GOLD);W.B(S.trim,u,2,.1,1.8,4,.14,LIGHT);W.B(S.trim,u,1.4,.15,1.5,2.8,.12,DOOR);W.B(S.trim,u,1.4,.22,.05,2.75,.03,DOOR.map(v=>v*.4));for(const x of[-.37,.37])for(const h of[.6,1.5,2.35])W.B(S.trim,u+x,h,.215,.5,.62,.02,DOOR.map(v=>v*1.5));W.B(S.trim,u,3.4,.185,1.3,.5,.03,GOLD)}else{for(const g of[-1,1])W.B(S.gl,u+g*.52,2.1,.05,.84,2.1,.06,GLASS);W.B(S.trim,u,.95,.12,2.3,.14,.24,LIGHT);W.B(S.trim,u,2.1,.1,.16,2.1,.1,LIGHT)}
    for(const g of[-1,1]){W.B(S.gl,u+g*.52,6.5,.05,.84,2,.06,GLASS);W.B(S.trim,u+g*.52,6.5,.09,.06,2,.05,LIGHT);W.B(S.trim,u+g*.52,7,.09,.84,.06,.05,LIGHT);W.B(S.trim,u+g*1,6.5,.1,.12,2.1,.12,LIGHT)}W.B(S.trim,u,6.5,.12,.18,2.1,.14,GOLD);W.B(S.trim,u,5.4,.14,2.4,.14,.28,LIGHT);W.B(S.trim,u,8.35,.06,.36,.36,.08,GOLD);
    niche(u,10.05);for(const g of[-1,1]){const p=(x,h,d)=>W.at(u+x,h,d);W.B(S.trim,u+g*1.4,11.2,.14,.24,2.3,.28,SOFFIT);const q=g<0?[p(-1.52,12.35,.28),p(0,12.95,.28),p(0,13.2,.28),p(-1.52,12.6,.28)]:[p(0,12.95,.28),p(1.52,12.35,.28),p(1.52,12.6,.28),p(0,13.2,.28)];S.trim.quad(...q,[W.nx,0,W.nz],null,SOFFIT)}}
   for(let i=0;i<6;i++){const u=c+(i-2.5)*P;W.B(S.trim,u,.2,.6,1.75,.5,1.2,STONE);W.B(S.trim,u,.62,.55,1.5,.34,1.1,LIGHT);W.B(S.trim,u,.95,.5,1.3,.34,1,GOLD);
    for(let k=0;k<7;k++){const f=t=>Math.PI*t/7,p=(t,h)=>W.at(u+Math.cos(f(t))*.55,h,.12+Math.sin(f(t))*.72),v=f(k+.5),x=Math.cos(v),d=Math.sin(v);S.trim.quad(p(k,1.1),p(k,8.3),p(k+1,8.3),p(k+1,1.1),[W.nz*x+W.nx*d,0,-W.nx*x+W.nz*d],null,LIGHT.map(q=>q*(.94+.06*(k%2))))}
    W.B(S.trim,u,8.85,.5,1.2,1.15,1,GOLD);W.B(S.trim,u,9.75,.55,1.75,.7,1.15,LIGHT);W.B(S.trim,u,10.15,.6,1.95,.16,1.3,LIGHT)}
   W.B(S.trim,c,9.65,.16,W.L,.7,.32,LIGHT);W.B(S.trim,c,10.05,.24,W.L,.12,.48,LIGHT);
   for(let u=.4;u<W.L-.2;u+=.62){W.B(S.trim,u,14.72,.12,.3,.5,.24,LIGHT);W.B(S.trim,u+.31,14.95,.2,.3,.36,.4,LIGHT)}W.B(S.trim,c,15.3,.32,W.L+.3,.34,.64,LIGHT);W.B(S.trim,c,15.75,.4,W.L+.6,.24,1,LIGHT);W.B(S.trim,c,16.5,.12,W.L,1.3,.3,PANEL);W.B(S.trim,c,17.2,.12,W.L+.2,.14,.44,LIGHT);
   // the platform and five steps of dark stone
   for(let i=0;i<=FL;i++){const d=PF[1]-PF[0]+i*T;W.B(S.trim,c,-.02-i*.17-.9,d/2+.02,HP*2-(i?0:.01),1.8,d,STONE.map(v=>v*(.82+.1*(i%2))))}}}
 // the wings: a pale band under the eaves and over the foot
 for(const k of['wE','wW']){const W=wall(k);if(W){W.B(S.trim,W.L/2,9.1,.2,W.L,.3,.4,LIGHT);W.B(S.trim,W.L/2,8.3,.06,W.L,.16,.12,LIGHT);W.B(S.trim,W.L/2,4.7,.05,W.L,.2,.1,LIGHT)}}
 // ---- the lawn in the middle lies higher than the northern half: a low wall holds it. A low edge along the northern ditch, the white wall of the playground
 lowWall(place,23,109,10.05,{h:.55,w:.3,color:C('#93806d')});for(const[a,b]of[[40.5,46],[55.5,70.5],[74.5,96.5],[100.5,116]])lowWall(place,a,b,36.9,{h:.4,w:.35,color:C('#a9a59a')});for(const[a,b]of[[173,212],[217.5,247.5],[253,272]])lowWall(place,a,b,36.9,{h:.4,w:.35,color:C('#a9a59a'),seed:3});
 lowWall(place,188.4,216.6,-14.6,{h:1.2,w:.25,step:2.4,color:C('#c6c4bc')});
 // ---- lights, boards over the lanes, signs, posters
 signalArm(place(124.4,24.7),6.5);signalArm(place(170.6,-6.9,180),6.5);signalArm(place(129.8,-14.2,90),5.5);
 cameraArm(place(122.6,-6.7),{reach:8.5,cams:[3.2,6.4],side:1,g:1});laneMast(place(101.4,24.5),{lanes:'ssr',reach:6});laneMast(place(194.4,-6.35),{side:1,g:1,lanes:'ssr',reach:6});
 noStopSign(place(103.2,-6.4),{g:1});roadSign(place(236.4,-6.3),{kind:'bus',g:1});roadSign(place(229.6,25.4),{kind:'bus',g:-1});noStopSign(place(41.6,24.4),{g:-1});roadSign(place(270.6,25.3),{kind:'parking',g:-1});
 lightPoster(place(108.8,24.9),{color:C('#1f7a4d'),word:'КОНЦЕРТ'});lightPoster(place(161.6,25.6),{color:C('#c9a227')})}
