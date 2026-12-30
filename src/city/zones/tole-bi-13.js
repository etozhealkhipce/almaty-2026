// Tole bi, Baizakov to Uraz Isaev. OSM footprints; KartaView 6349993 and 6312841 (Nov 2022), 4730345 (Mar 2022).
// a west along the shopfronts, c north. The Isaev waypoint is on the southern carriageway, not the centre line.
import {SHOP} from './kit.js';
import {C,r2} from './republic-parts.js';
import {five,door,board,streetObjects,school40,crossingArm,roadSign,roadPaint,walls,sign,showcase,fence} from './street-kit.js';
const U=[-.99548,.095],N=[-U[1],U[0]];
export const at=(a,c)=>r2([-3380+a*U[0]+c*N[0],696+a*U[1]+c*N[1]]);
const strip=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)];

// The through passage at Chokin has its own raised part and a narrow western pier.
const east=five('brick',{wall:'#b6a48b',sd:.37,plinth:'#71685b',roof:'#74695f',shape:1});
export const houses=[
 [-3474,667,east],[-3524,673,{...east,pass:true}],[-3528,675,east],
 [-3588,679,five('brick',{wall:'#c8bca7',sd:.48,plinth:'#82786d',roof:'#7f7973',shape:1})],
 [-3412,730,{kind:4,lv:6,k:12,h:19.8,sd:.46,wall:'#b9ad9e',shape:0,plinth:C('#685650')}],
 [-3467,734,five('plaster',{lv:4,h:13.7,wall:'#a09c88',plinth:'#655f54',roof:'#655c54',shape:1,balconies:false})],
 // Low retail building in deep shade. Keep the mapped upper floor and rear door; 150 belongs to the next piece.
 [-3568,743,SHOP(2,'#999388',{shops:0,h:7.4,shape:0,plinth:C('#625f57')})],
 [-3557,764,five('panel',{wall:'#bdb7aa',roof:'#77726c',shape:1})]
];
export const fronts=[
 door(at(29,29.15),16),door(at(209,29.8),4),door(at(221,29.9),0),
 door(at(13.1,-31),1),door(at(21,-22.4),15),door(at(31.6,-22.55),1),
 door(at(62,-22.3),0),door(at(94,-22.4),27),door(at(110,-22.45),8),door(at(120,-22.45),27),
 door(at(160,-21),12),door(at(185,-21),59),door(at(200,-21),17)
];

// Fill only the sliver between the two road polygons. No divider or lamp on the double white line.
export const wide=[strip(18,244,-3.15,.5)];
export const clear=[strip(18,218,-4,1),strip(12,134,8,29),strip(149,265,7,29),strip(13,127,-22,-9),strip(152,266,-21,-10)];
const pave=(...p)=>[2,strip(...p),null,true],soil=(...p)=>[0,strip(...p),null,true];
export const inlay=[
 // Retain both mapped footways and their turns into the side streets. Leave the shelter and both crossings on hard ground.
 soil(25,96,8.5,11.6),pave(96,129,9.3,15.2),soil(149,237,8.3,11.9),soil(255,263,7.6,11.8),
 pave(20,37,13,29.3),pave(37,130,25.6,29.55),pave(91,95,14,25.6),pave(121,130,14,25.6),
 pave(187,231,23,30),pave(206,212,14,23),pave(219,223,14,23),pave(237,255,8,12.4),
 // Paved aprons along the corner bar, the shops of 144 and the low trading row.
 pave(10,55,-22.75,-15.8),pave(55,126,-22.6,-13.6),pave(153,230,-21.1,-17),
 ...[[57,-16.8],[72,-17.4],[86,-17.2],[102,-16.7],[115,-17.6]].map(([a,c])=>soil(a-.95,a+.95,c-.8,c+.8)),
 soil(158,229,-15.4,-11.4),soil(230,260,-14.5,-11.3),pave(250,256,-44.3,-16.3),pave(264,268,-44.5,-14.2)
];

const trunks=[
 [16,17,14],[23,10.9,12],[32,11,16],[39,16.3,9],[48,10.3,15.5],[54,10.8,12],[58,17.4,10],[66,10.4,17],[72,11,14],[77,16.8,9],[86,10.9,13],[89,10.6,16],[100,17,12],[116,16.8,14],
 [151,11,13],[156,16.7,10],[164,10.6,15.5],[171,11.2,12],[175,16.4,14],[181,10.3,17],[188,10,12],[195,16.7,9],[202,10.6,15],[213,10.1,13],[216,16.8,8],[224,10.5,16],[232,10.2,14],[236,16.5,11],[257,9.7,16],[262,17.5,12],
 [57,-16.8,13],[72,-17.4,16],[86,-17.2,12],[102,-16.7,15],[115,-17.6,10],
 [156,-14.2,13],[167,-13.6,16],[176,-14.7,12],[183,-13.4,17],[197,-14.4,14],[204,-13.2,10],[212,-14.2,16],[218,-13.6,12],[227,-14.3,15],[234,-13.2,14],[243,-13.9,16],[249,-13,11],[259,-13.5,15]
];
export const trees=trunks.map(([a,c,h])=>[...at(a,c),h,h>14?'street':'elm']);
export const fences=[[160,185,21.3],[190,204,21.6],[233,255,24]].map(([a,b,c])=>fence([at(a,c),at(b,c)],2,1.05));
export const boards=[board(at(13,15.7),264.5,2),board(at(133,11.6),264.5,5)];
export const cars=[[239,1],[244,-1],[249.3,-1],[253,1]].map(([a,g])=>[...at(a,10.3),g*N[0],g*N[1]]);
export const wires=[{P:[...at(24,-1.7),...at(277,-1.7)],w:11.9}];
const {line,patch}=roadPaint(at);
export const marks=[...patch(61,5,3.8,1.9,.33),...patch(117,-7.3,3.3,1.2,.39),...patch(172,2.1,5,1.7,.32),...patch(247,-4,2.7,1.3,.4),
 ...[-.16,.16].flatMap(d=>[line([27,-1.8+d],[121,-1.2+d],.12),line([130,-1.2+d],[204,-1.45+d],.12)])];

export function draw(kit){
 const place=streetObjects(kit,at,U);
 school40(place(43,10.6));school40(place(82,10.8));roadSign(place(159,10.8),{kind:'straight'});
 crossingArm(place(121.5,11.2));crossingArm(place(129.6,-14.9),{side:1,g:1});
 crossingArm(place(264.4,8.9));crossingArm(place(272.4,-12.5),{side:1,g:1});
 // Two glazed faces wrap the corner below the offices. Same word atlas and glass as the other shops.
 const {wall}=walls(kit,{north:[-3412,730,...at(13.2,-22.3),...at(41.5,-22.7)],east:[-3412,730,...at(13,-42.6),...at(13.2,-22.3)]});
 for(const side of ['north','east']){
  const W=wall(side);if(!W)continue;
  showcase(kit,W,W.L/2,W.L-.2,{bottom:3.85,top:6.25,depth:.33,color:C('#485359')});
  sign(kit,W,W.L/2,W.L,6.65,{color:C('#403938'),height:1.04,offset:.26});
  sign(kit,W,W.L*.58,6,6.65,{text:'БАР',color:C('#403938'),height:.95,offset:.48});
 }
}
