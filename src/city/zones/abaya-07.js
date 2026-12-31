// Abai, Masanchi to Baitursynov. Metres west and north of the survey line.
// KartaView 6330713 and 6315961 (Nov 2022), Esri World Imagery, Commons
// (Apr 2026). No. 38 was a building site: finishes from the Miracle project
// (galereya.kz/projects/miracle, Krisha 2024). The tower is in circus-abai.
import {C,r2} from './republic-parts.js';
import {five,modern,door,bench,board,streetLamp,walls,streetObjects,balconyColumns,towerFront,showcase,sign,wallText,roadFrame,framePlate,hungSignal,noStopSign,roadSign,signalArm} from './street-kit.js';
const L=Math.hypot(291,27),U=[-291/L,27/L];
const at=(a,b)=>r2([-1803+a*U[0]-b*U[1],1945+a*U[1]+b*U[0]]);
const strip=(a,d,b,c)=>[at(a,b),at(d,b),at(d,c),at(a,c)];
const old=(wall,roof,sd,options)=>five('plaster',{lv:4,h:13.7,shape:1,wall,roof,sd,plinth:'#71685c',...options});
const cream=old('#ded5ba','#66635f',.37),brick=modern({lv:7,h:23.2,wall:'#b17c65',shops:0,balconies:false,plinth:'#554b47'});
export const houses=[
 // The two halves of 75 and the rooms over the existing yard passage.
 [...at(65,51),cream],[...at(87,51),{...cream,pass:true,balconies:false}],[...at(92,51),cream],
 [...at(45,67),old('#d2c8ae','#6e6964',.43)],
 [...at(113,52),old('#d4ccb6','#675f59',.6)],
 [...at(180,52),old('#c9c4af','#68544a',.51,{balconies:false})],
 [...at(248,56),old('#d5bc93','#a59d90',.72)],
 [...at(262,44),modern({kind:1,k:3,lv:2,h:7.4,wall:'#947355',shops:0,balconies:false})],
 [...at(52,-24),old('#d9b685','#79695c',.66,{lv:3,h:10.5})],
 [...at(110,-25),brick],[...at(132,-27),{...brick,sd:.65}],
 [...at(131,-54),{...brick,lv:10,h:32.6,wall:'#a87763'}],
 [...at(165,-24),old('#dfb989','#65554a',.42,{balconies:false})],
 [...at(202,-20),modern({kind:4,k:4,lv:2,h:7.4,wall:'#506f99',balconies:false,shops:0})]];
// The map pins the pizza counter to the back wall of the extension.
export const fronts=[door(at(262,40.5),3),door(at(68.6,-19.3),35)];

// Keep both kerbs and all three yard mouths. Inlays clip to asphalt. Bridge
// the irrigation channel at the shops, not along the whole garden strip.
export const inlay=[
 [0,strip(28,268,6,11),null,true],
 ...[[16,78,-8.6,-4],[88,140,-9,-4],[147,184,-9,-4],[191,270,-9.6,-5],
 [25,76,-20.4,-11],[96,139,-20.8,-10],[149,182,-19.7,-11],[194,261,-15.2,-11],
 [22,272,26,31],[51,143,41,46.3],[65,81,30,42],[85.6,90.2,30,61],
 [93,110,30,42],[128,135,30,42],[143,151,30,60],[158,163,30,55],
 [212,218,30,55],[230,255,42,49.6],[237,242,30,43],[254,272,30,40.7]]
 .map(args=>[2,strip(...args),null,true])];
// Replace the regular line of small trees along the north kerb, leaving
// the second row, driveways, map lamps and stop in their original positions.
export const clear=[strip(30,269,23.5,25.4),strip(66,69,38,41),strip(75,78,36,39),
 strip(98,105,36,42),strip(131,133,36,38),strip(157,159,44,46),strip(99,101,-19,-18),
 strip(44,47,-16,-13),strip(68,71,-15,-12),strip(175,178,-17,-15)];
export const trees=[
 [34,24.5,13],[41,24.3,15],[50,24.5,11,'oak'],[58,24.1,17],[64,24.5,16],
 [74,24.3,14,'elm'],[81,24.6,13],[91,24.3,16],[99,24.5,15],[109,24.3,18],
 [117,24.1,12],[126,24.5,16,'elm'],[134,24.4,14],[141,24.2,17],[153,24.6,12],
 [160,24.2,15],[169,24.6,18],[177,24.3,14],[186,24.5,17],[192,24.3,16,'oak'],
 [201,24.4,13],[210,24.5,16],[220,24.1,15],[227,24.4,14],[236,24.2,16],
 [244,24.4,12,'elm'],[253,24.6,15],[260,24.5,16],[266,24.2,13],
 [44,25.5,4.2,'elm'],[149,25.5,5,'elm'],[196,25.5,4.7,'elm']
].map(([a,b,h,k='street'])=>[...at(a,b),h,k]);
export const things=[bench(at(83,42.4),175,'bench_cast')];
export const boards=[board(at(182,25.2),265,4,2)];
export const lamps=[streetLamp(at(73,23.3),1.48),streetLamp(at(136,23.1),1.48),streetLamp(at(201,23.1),1.48),streetLamp(at(98,-6.4),-1.66)];
export const wires=[{P:[...at(31,9),...at(250,8)],w:15.1,trolley:true}];

const front=(x,z,a,b,c,d)=>[...at(x,z),...at(a,b),...at(c,d)];
const faces={
 flats:front(165,-24,148.5,-19.5,182.3,-18.3),north:front(180,52,212.8,46.5,162.5,46),
 east:front(110,-25,97,-20.7,126.6,-20.2),west:front(132,-27,126.6,-20.2,138.6,-20.1),
 blue:front(202,-20,194,-15.1,217.3,-14.9),pizza:front(262,44,271.1,40.3,254.4,40.6)};
export function draw(kit){
 const {wall}=walls(kit,faces),place=streetObjects(kit,at,U);
 const south=wall('flats'),north=wall('north');
 if(south)balconyColumns(kit,south,[1,4,8],{lv:4,h:13.7,some:.53,colors:['#b79d80','#cebc99','#bba487']});
 if(north)balconyColumns(kit,north,[2,6,9,13],{lv:4,h:13.7,some:.68,colors:['#aaa794','#d1cdbd','#908e83']});
 for(const [key,bays] of [['east',[[3,5.1],[12,2.7],[19.1,3],[23.1,3],[27,3]]],['west',[[2,3],[9.4,4.2]]]]){
  const W=wall(key);if(!W)continue;
  towerFront(kit,W,{lv:7,h:23.2,bays,glass:[.095,.11,.13],band:C('#604a42')});
  sign(kit,W,W.L/2,W.L,3.55,{height:.54,color:C('#dbcfb6')});
 }
 const blue=wall('blue');if(blue){
  showcase(kit,blue,11.6,22.1,{top:6.4,color:[.09,.18,.21]});
  sign(kit,blue,11.6,23.2,6.85,{height:.86,color:C('#355d98')});
  sign(kit,blue,14,18.3,3.57,{height:.52,color:C('#cbc9c4')});
 }
 const pizza=wall('pizza');if(pizza){
  showcase(kit,pizza,3.7,6.4,{top:3});showcase(kit,pizza,13.4,5.3,{top:3});
  sign(kit,pizza,8.35,16.7,3.96,{height:1.04,color:C('#423b35')});
  wallText(kit,pizza,'ПИЦЦА',8.35,3.96,.68,C('#e7c89b'),{offset:.3});
 }
 signalArm(place(17,-6.4,180),6);
 roadSign(place(125.5,-7.2),{g:1,kind:'bus'});noStopSign(place(181,-7.2),{g:1,plate:false});
 // The truss stays horizontal over the crossfall; lift the signs with it.
 const a=268.5,p=at(a,-7.4),q=at(a,24.4),top=Math.max(kit.y(...p),kit.y(...q));
 roadFrame(kit,p,q,{legs:C('#535459'),foot:C('#63605a'),bays:22});
 for(const [b,g,lanes] of [[1,1,'sss'],[17,-1,'sssr']]){
  const lift=top-kit.y(...at(a,b));
  framePlate(place(a,b),lanes,{g,h:7.55+lift});hungSignal(place(a,b),6.1+lift,g);
 }
}
