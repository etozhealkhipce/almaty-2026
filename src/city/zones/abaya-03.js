// Zone republic: Abai avenue between Nazarbaev and Abylai Khan avenues, both sides, 426 m. Written by a = metres west of the crossing of Nazarbaev and b = metres north of the line (-394, 1815) - (-818, 1854): at(a, b). Kerbs: south near b = -5, lawn in the middle at 8, north near 23.
// Looks from street photographs that were only looked at: KartaView 6315961 and 6315993 (7 November 2022, eastward on the southern half), 6312985 (4 November 2022, westward on the northern half), an aerial picture without a date.
// The fronts of 12 and 35/37 were renewed in 2026: the city says on 29 December that all 70 houses of the first stage in the Bostandyk district (12 is one of them) and 72 of 75 in the Almaly district (35/37 is on its list) are finished.
// No picture of these two after the work was found: they get what the neighbour number 40 shows (time.kz, 4 December 2026), pale limestone, a foot of brown granite, black rails and baskets; storeys, windows, balconies and chimneys of 12 are those of 2022.
// Described elsewhere: the theatre, the archive, the four rows of the north side (opera-abai.js), the college 10 and the library (republic-abai.js), the hotel (republic-nazarbaev.js), the middle and the wires (republic-abai-middle.js). Format: README.md here.
import {C,r2} from './republic-parts.js';import {DARK,dressed,renewed} from './opera-kit.js';
import {five,stalin,door,board,bench,bin,walls,sign,displayWindow,laths,streetObjects,roadSign,noStopSign,lightPoster,signalPost,roadPaint,stairCover} from './street-kit.js';
const O=[-394,1815],LEN=Math.hypot(424,39),U=[-424/LEN,39/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],EAST=84.7,WEST=264.7;

// ---------------------------------------------------------------- houses
const STONE='#d3c6a8';
export const houses=[
 [...at(230,-22),stalin({lv:3,sd:.6,h:10.5,wall:STONE,roof:'#5a4239',plinth:'#6b5d50'})],
 // one long house in two halves of the map
 [...at(45,53),five('plaster',{wall:'#d1c7ad',sd:.42,h:17,shape:1,roof:'#8b9391',plinth:'#6b5d50',shops:2})],[...at(100,53),five('plaster',{wall:'#cec3a7',sd:.47,h:17,shape:1,roof:'#87908f',plinth:'#6b5d50',shops:2})]];
export const fronts=[door(at(217.1,-15.75),5)];
/** the dark shop in the corner between number 12 and its wing: on the pictures, not on the map */
export const build=[{ring:strip(250.6,258.4,-17.2,-28.1).flat(),kind:1,lv:1,h:3.9,k:15,sd:.2,wall:'#3a3c3f',shape:0,roof:'#55585a'}];

// ---------------------------------------------------------------- ground
/** the two eastern stairs of the underpass at Abylai Khan; the southern one stands 4 m west of its place on the aerial picture, clear of the zebra */
const NE=stairCover(at(401.4,27.4),U.map(v=>-v),8,4.8),SE=stairCover(at(417,-9.3),U.map(v=>-v),10.6,3.7);
export const lawn=[strip(394.6,407,23.8,31.2)];
export const shut=[NE.pit,SE.pit];
export const inlay=[
 // the college: brown slabs from its canopy to the kerb, no ditch
 [2,strip(128,172,-12.6,-4.9),null,true],
 // number 12: a walk along the shops, ways to it from the pavement
 [2,strip(212.4,259,-15.8,-13.2)],[2,strip(215.3,218.9,-13.3,-8.4)],[2,strip(241,244.6,-13.3,-8.4)],[2,strip(254.8,258.4,-13.3,-8.4)],[2,strip(250.6,259,-17.3,-15.7)],
 [2,strip(394.8,406.8,23.9,31),null,true],[2,strip(409.8,424,-12.6,-6.2),null,true],[null,NE.pit],[null,SE.pit]];
export const fences=[NE.rim,SE.rim];
/** the southern verge is planted anew; the open drive between 10 and 12 has no gate */
export const clear=[strip(98,268,-8.8,-4.05),strip(203,209.5,-15,-11),strip(193.6,196,-17.2,-15.2),NE.apron,SE.apron];
/** no rails before the lights of Abylai Khan on any picture */
export const noRails=[[-818,1780,-725,1875]];
/** the three lamps of the map that stood in that verge, they carry the wires */
export const lamps=[[126.3,-4.7],[190.3,-5],[260.9,-5.3]].map(p=>[...at(...p),-Math.PI/2-.09,1]);

// ---------------------------------------------------------------- trees of the southern verge: high poplars in groups and a few elms, wide gaps before the college
export const trees=[[99,-5.6,19,'street'],[103.6,-6.5,20.5,1],[107.8,-5.7,17.5,1],[173.2,-6.2,9.5,'birch'],[187.4,-6.3,20,1],[194.8,-6.6,13.5,'elm'],[210.2,-6.7,17,1],[217.3,-6.1,9,'oak'],[222.4,-6.8,19.5,1],[231.6,-6.4,12,'elm'],[238.9,-6.9,7.5,'birch'],
 [248.8,-6.3,16.5,'street'],[253.9,-6.9,13,'elm'],[260.2,-6.4,18.5,'street'],[266.3,-7.2,11,'elm']].map(([a,b,...o])=>[...at(a,b),...o]);

// ---------------------------------------------------------------- things
export const things=[bench(at(290.5,34.9),175,'bench_cast'),bench(at(302.2,34.8),176,'bench_cast'),bin(at(304,34.8),175),bench(at(321.3,34.6),174,'bench_cast'),bench(at(334.8,34.2),175,'bench_cast'),bin(at(336.5,34.2),175),bench(at(351.6,34.4),176,'bench_cast'),bench(at(372.2,34.5),175,'bench_cast'),
 bin(at(131,-7.4),355),bin(at(247,-13.7),355),[...at(377.4,-6.6),355,'cabinet']];
export const boards=[board(at(73,-7),EAST,6,1),board(at(110.8,-6.6),EAST,3,1),board(at(213.8,-6.8),EAST,0,2),board(at(287.2,-7),EAST,5,1),board(at(340.6,-7.6),EAST,2,1),board(at(372.4,-7),EAST,6,1),board(at(44.6,26.2),WEST,3,2)];

// ---------------------------------------------------------------- the road: cracks, mended places, arrows in the lanes at the kerb
const {line,patch,crack}=roadPaint(at),arrow=(a,b,g)=>[line([a,b],[a+2.6*g,b],.16),line([a+3.6*g,b],[a+2.3*g,b+.42],.2),line([a+3.6*g,b],[a+2.3*g,b-.42],.2)];
export const marks=[
 ...patch(58,16.4,5.5,2.1,.4),...patch(171,19.6,3.2,1.6,.5),...patch(263,13.1,7,1.8,.35),...patch(331,18.7,4,2.4,.45),...patch(88,2.6,4.5,1.9,.4),...patch(236,-1.2,3.4,1.5,.5),...patch(352,3.8,6,2,.35),
 ...crack([[76,16.8],[84,17.3],[90,16.6],[97,17.4],[103,17]]),...crack([[128,14.9],[134,15.6],[139,15.1],[147,15.8]]),...crack([[206,17.7],[214,17],[219,17.6]]),...crack([[251,18.6],[251.6,15.2],[250.9,11.5]]),...crack([[301,16.7],[309,17.3],[318,16.5]]),
 ...crack([[124,1.6],[133,1.1],[141,1.8]]),...crack([[196,3.9],[196.7,.4],[196,-3.4]]),...crack([[303,1.7],[311,2.2],[320,1.4],[328,2]]),
 ...arrow(98,-2.9,-1),...arrow(232,-3.1,-1),...arrow(358,-3.2,-1),...arrow(66,21,1),...arrow(318,21.3,1),...arrow(371,21.2,1)];

// ---------------------------------------------------------------- the picture
const GRANITE=C('#75675a'),FOOT=C('#5b5047'),PALEST=C('#d9cfb6'),BRICK=C('#7c4236'),IRON=[.022,.023,.025],GLASS=[.05,.065,.08],WOOD=C('#a5552a');
const WALL={n12:[...at(230,-22),-603.6,1850.3,-641.7,1853.6],e12:[...at(230,-22),-602.4,1864.2,-603.6,1850.3],n37:[...at(45,53),-469.6,1774.4,-416.6,1769.4],n35:[...at(100,53),-527,1779.8,-469.6,1774.4],
 shop:[...at(254,-22),...at(250.6,-17.2),...at(258.4,-17.2)],shopW:[...at(254,-22),...at(258.4,-17.2),...at(258.4,-28.1)],kiosk:[-676.5,1860,...at(281.7,-17.15),...at(289.2,-17.15)],kioskE:[-676.5,1860,...at(281.7,-21.2),...at(281.7,-17.2)]};
export function draw(kit){const{S,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 NE.draw(kit);SE.draw(kit);
 dressed(kit,wall,[['n12',GRANITE,FOOT],['e12',GRANITE,FOOT]]);
 renewed(kit,wall,[['n12',10.5,0,GRANITE,0,PALEST,3.1,4.95],['e12',10.5,0,GRANITE,0,PALEST,4.3,4.95],['n37',17,.9,FOOT,3.95,PALEST,6.2,4.6],['n35',17,.9,FOOT,3.95,PALEST,6.2,4.6]]);
 // a slab with a black rail before a window, a black basket for the box of an air conditioner
 const balcony=(W,u,h,l)=>{W.B(S.trim,u,h,.5,l,.16,1,PALEST);for(const o of[.16,.55,.98])rod(S.met,W.at(u-l/2+.05,h+o,.96),W.at(u+l/2-.05,h+o,.96),.025,IRON);const n=Math.round(l/.24);for(let i=0;i<=n;i++)rod(S.met,W.at(u-l/2+.05+(l-.1)*i/n,h+.1,.96),W.at(u-l/2+.05+(l-.1)*i/n,h+.98,.96),.014,IRON);for(const g of[-1,1])rod(S.met,W.at(u+g*(l/2-.05),h+.98,0),W.at(u+g*(l/2-.05),h+.98,.96),.025,IRON)},
  basket=(W,u,h)=>{W.B(S.met,u,h,.3,1,.72,.5,[.16,.16,.155]);for(let i=0;i<6;i++)W.B(S.met,u,h-.3+i*.12,.57,1.02,.035,.03,IRON)};
 // ---- number 12
 {const W=wall('n12');if(W){const n=12,w=(W.L-.9)/n,m=i=>.45+(i+.5)*w;
   // the big windows of the shops under a ledge; the bank on the eastern corner has its door in fronts
   for(const[i,trade]of[[3,'clothes'],[4,'clothes'],[6,'food'],[7,'food']])displayWindow(kit,W,m(i),2.5,{trade,bottom:.35,top:3.1});sign(kit,W,m(6.5),w*1.8,3.72,{text:'Мини-маркет',height:.75});
   for(const i of[4,5]){W.B(S.gl,m(i),5.75,.07,1.75,2.7,.12,GLASS);for(const g of[-.92,0,.92])W.B(S.met,m(i)+g,5.75,.12,.09,2.8,.12,IRON)}
   for(const i of[4,5,10])W.B(S.gl,m(i),8.55,.07,1.1,2.2,.12,GLASS);balcony(W,m(4.5),7.35,w*1.95);balcony(W,m(10),7.35,2.6);for(const[i,h]of[[1.5,8.9],[6.5,5.8],[7.5,8.9],[2.5,5.8]])basket(W,m(i),h);
   for(const u of[.35,W.L-.35])rod(S.met,W.at(u,.2,.16),W.at(u,9.8,.16),.06,[.5,.49,.45]);
   // four stacks of brick over the ridge
   for(const[u,o]of[[9.6,-5.2],[11.9,-5.2],[24.8,-5.4],[31.5,-8.6]]){W.B(S.trim,u,12.6,o,1.25,3.6,.75,BRICK);W.B(S.trim,u,14.45,o,1.45,.16,.95,BRICK.map(v=>v*.7))}}
  const E=wall('e12');if(E){basket(E,3.7,8.9);basket(E,7,5.8)}}
 // ---- the dark shop in the corner: panes from the floor, a thick edge of sheet metal
 {const W=wall('shop');if(W){displayWindow(kit,W,2.5,3.6,{trade:'food',bottom:.2,top:2.8,frame:IRON});W.B(S.gl,6,1.35,.06,1.3,2.5,.1,GLASS);for(const g of[-.7,.7])W.B(S.met,6+g,1.35,.1,.09,2.6,.12,IRON);W.B(S.met,W.L/2,3.4,.2,W.L+.4,1,.4,[.06,.063,.067]);sign(kit,W,2.6,3.2,3.4,{text:'КОФЕЙНЯ',height:.6,offset:.44,depth:.08})}
  const Q=wall('shopW');if(Q){for(const[u,l]of[[2.4,3.2],[6.4,3.2]])displayWindow(kit,Q,u,l,{trade:'food',bottom:.3,top:2.8,frame:IRON});Q.B(S.met,Q.L/2,3.4,.2,Q.L,1,.4,[.06,.063,.067])}}
 // ---- 35/37: black baskets on the piers, never one over the other
 for(const k of['n37','n35']){const W=wall(k);if(W)for(let i=0;i<8;i++){const w=(W.L-.9)/Math.floor((W.L-.9)/3.1);basket(W,.45+w*(1+i*2-(k==='n35'?i%3===1:i%4===2)),4.95+3.2*((i*7+(k==='n35'?1:0))%4))}}
 // ---- the kiosk in the square west of Baiseitova: laths of red-brown wood under a dark flat roof that stands out
 {const W=wall('kiosk');if(W){laths(kit,W,1.9,3.3,{bottom:.15,top:2.65,color:WOOD});laths(kit,W,5.9,2.6,{bottom:.15,top:2.65,color:WOOD});W.B(S.met,4.05,1.3,.05,.9,2.3,.08,IRON);W.B(S.met,W.L/2,2.95,-1.9,W.L+1.1,.3,5.2,[.05,.052,.055])}
  const E=wall('kioskE');if(E)laths(kit,E,E.L/2,E.L-.3,{bottom:.15,top:2.65,color:WOOD})}
 // ---- signs, posters, the yellow post with lights before the zebra
 noStopSign(place(36.5,-5.9),{g:1});roadSign(place(193.6,-5.8),{kind:'parking',g:1});roadSign(place(336.8,-6),{kind:'bus',g:1});roadSign(place(35.5,24.2),{kind:'parking',g:-1});roadSign(place(236,24),{kind:'bus',g:-1});
 lightPoster(place(198.8,-6.5),{color:C('#c9a227')});lightPoster(place(262.8,-6.6),{color:C('#1f7a4d'),word:'КОНЦЕРТ'});signalPost(place(405.4,-5.9),{side:1,g:1,foot:C('#d39a12')})}
