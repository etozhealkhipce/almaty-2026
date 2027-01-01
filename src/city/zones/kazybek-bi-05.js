// Kazybek bi, Zheltoksan to Nauryzbai Batyr. OSM footprints, Esri roofs and parking.
// Looks: Commons P1180210 (2024), the gas-pipe and yard photographs (2025),
// KartaView 6198057/7764297 along Zheltoksan (2022/23) and the corner cafe gallery.
import {stalin,archWindow,awning,displayWindow,outer,walls} from './street-kit.js';
import {C} from './republic-parts.js';

const L=Math.hypot(282,24),ux=-282/L,uz=24/L;
// a west along the street, b north of the line between intersections.
const at=(a,b)=>[-1106+a*ux-b*uz,296+a*uz+b*ux].map(v=>Math.round(v*100)/100);
const strip=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(p=>at(...p));
const low=(lv,h,wall,roof,sd,shape=0,kind=4)=>stalin({lv,h,wall,roof,sd,shape,kind,balconies:false,shops:0});
const grey='#b9b3a5',hip='#81776e',brown='#76665b';
const flats=(lv,h,wall,sd,roof,one)=>stalin({lv,h,wall,sd,roof,one,plinth:'#84766a',shops:0});
const zheltoksan=flats(3,10.5,grey,.66,'#9b9485','kb5-64');
const nauryzbai=flats(4,13.7,'#b6a18b',.81,hip,'kb5-68');

export const houses=[
 // The yellow stucco house with arched windows on the north corner.
 [-1151,280,stalin({lv:3,h:10.9,wall:'#e4c78c',roof:'#785c4b',sd:.58,plinth:'#9c8260',shops:0})],
 [-1204.5,282.7,low(3,10.5,'#c7c1ae','#a69b83',.36,1)], // 81–83, pale pitched roof
 [-1290.5,290.2,low(2,7.4,'#cea175','#6d6960',.29)], // 85, peach plaster
 [-1321.3,296.1,low(1,3.8,'#b8ab96','#87837b',.63,2,1)], // the cafe pavilion is not a private house
 [-1346.8,293.5,low(2,7.4,'#c3baaa','#afaca2',.77)], // 89/1, pale flat roof
 [-1368.2,263.6,low(3,10.5,'#c2b49d',brown,.52,1,3)], // Nauryzbai Batyr 76
 // South side: the two wings at Zheltoksan and the two wings at Nauryzbai use the same roof within each pair.
 [-1130.4,346.2,zheltoksan],
 [-1175,327.3,zheltoksan],
 [-1265.9,354.1,low(3,10.5,'#c1b6a4','#84837a',.42)], // court, 66
 [-1287.5,336.4,low(2,7.4,'#b7a995','#a39f8e',.67)], // separate low building by the court
 [-1331.9,340.8,nauryzbai],
 [-1357.3,367.6,nauryzbai],
];

// Keep the baked road and crossing corners. Cut the paving into the soft ground behind
// the existing parking apron, and connect the existing doors without paving the ditch.
export const inlay=[
 [2,strip(218,266,11.6,14.2)],
 [2,strip(238.6,241.2,13.8,16.05)], // 89/1
 [2,strip(182.4,184.75,9.2,14.65)], // house 85 door
 [2,strip(188.55,190.8,9.2,14.65)], // existing shop in the same facade
];
// Break the generic tree row across the open parking apron, leaving the corner trees.
export const clear=[strip(221,256,5.7,7.3)];

const facade={
 yellow:[-1151,280,-1165.85,287.75,-1132.2,284.6],
 cafe:[-1130.4,346.2,-1123.15,363.6,-1126.5,327.75],
 pipe:[-1290.5,290.2,-1317.95,299.1,-1262.15,295],
};
const STONE=C('#dfd1b3'),OCHRE=C('#d9b677'),CREAM=C('#c4b69c'),PIPE=C('#827747');

export function draw(kit){
 const {S,rod}=kit,{wall}=walls(kit,facade);
 const Y=wall('yellow');
 if(Y){
  // Mask the standard rectangular ground-floor bays where the photo has stone arches.
  const start=8.5,end=Y.L-.22;
  Y.B(S.trim,(start+end)/2,1.58,.04,end-start,3.07,.08,OCHRE);
  const W=outer(Y,.075);
  for(const u of[10.05,13.35,16.65,19.95,23.25,26.55,29.85])archWindow(kit,W,u,.55,1.69,.88,{stone:STONE,band:.15});
  Y.B(S.trim,Y.L/2,10.62,.12,Y.L,.24,.31,STONE);
 }
 const F=wall('cafe');
 if(F){
  // Zheltoksan side: cream pilasters and fabric over the dark shop panes; no brand.
  const start=18.3,end=F.L-.35;
  F.B(S.trim,(start+end)/2,1.81,.045,end-start,3.5,.1,CREAM);
  for(const u of[21.2,26.15,31.05])displayWindow(kit,F,u,3.4,{bottom:.32,top:2.65,frame:[.12,.115,.095]});
  awning(kit,F,26.85,17,3.02,1.6,CREAM);
 }
 const P=wall('pipe');
 if(P){
  const line=[[5.1,.62],[9.2,.62],[9.42,.69],[9.62,.94],[9.86,1.01],[15.4,1.01]];
  for(let i=1;i<line.length;i++)rod(S.met,P.at(...line[i-1],.13),P.at(...line[i],.13),.028,PIPE);
 }
}
