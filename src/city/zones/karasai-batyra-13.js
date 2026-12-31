// Zone nomad: Karasai batyr street from Aitiev west to Nurly zhol, both sides, 285 m, with the crossing of Auezov. Outlines, addresses, storeys: OpenStreetMap (December 2026). Looks come from pictures that were only looked at:
// KartaView drive 6046201 (6 September 2022: along the street from a = 135 to Auezov, then up Auezov), 6510489 (28 December 2022: down Aitiev), the press on school 124 after its repair (26 August 2026), on the art school (2015), of the hotel at Auezov 19.
// Kerbs, bays, walks, fences, roofs: Esri World Imagery, spring of 2026; its roofs lean .22 m to the west and .36 m to the south of their foot for a metre of height, turned round: foot = roof + (.22, -.36) h.
// a = metres west of the middle of Aitiev, c = metres north of the chord between the two crossings: at(a, c). East of Auezov two rows go west (c = 3 to -4.2) and buses east in a lane of their own (to -7); west of it all go west.
// On no picture: the fronts of 156A, 162/1, 164 and 178 to this street (trees and shade), the shops before 156A, the fence of school 124 after its repair (the one of 2022 stands here), what rises behind the hoarding at Auezov 19.
// Left out on purpose: the mural of the art school (only its fields of colour are here), its sculptures. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {curtain} from './opera-kit.js';
import {five,nine,door,bin,bench,barrier,streetLamp,fence,walls,wallText,streetObjects,roadSign,roadPaint,tinFence,castFence,gatePost,panelJoints,ribbonFront,archWindow,archCanopy,column,outer,slatRoof,signalPost,framePlate,hungSignal,displayWindow,cladFront} from './street-kit.js';
const L=Math.hypot(284,28),A=[-3899,1127],U=[-284/L,28/L],N=[-U[1],U[0]],NORTH=6,SOUTH=186,WEST=276,EAST=96;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p));
/** a band along the street whose two edges are bent lines [[a, c], …] */
const band=(low,high)=>line(...low,...[...high].reverse());

// ---------------------------------------------------------------- houses
const vol=one=>(a0,a1,c0,c1,h,lv,k,wall,o)=>({ring:strip(a0,a1,c0,c1).flat(),kind:4,lv,h,k,sd:.5,wall,shape:0,balconies:false,one:'karasai-13 '+one,...o});
const GONE={gone:true},GREY='#a49d90',STONE='#b7a68c',TIN='#b9c1c2';
const small=(wall,roof,o)=>({lv:1,kind:3,k:8,sd:.4,wall,h:4,shape:2,roof,balconies:false,...o});
export const houses=[
 // school 124: two storeys, white sheets with green and orange fields since August 2026, a dark tin roof
 [...at(53,120),{lv:2,kind:8,k:8,sd:.5,wall:'#d3d4d0',h:8.2,shape:1,roof:'#565f63',plinth:C('#6f6d68')}],
 // the small house of transformers behind it, sheds behind the art school
 [...at(106,47.6),small('#cfc8b6','#8a8c88')],[...at(128,79.4),small('#b9ac98','#8f8a80')],
 // the nine storeys of 156 across the yard, the hotel with its beige slabs
 [...at(70,-105.7),nine({wall:'#a39b8d'})],[...at(25,-104),{lv:5,kind:4,k:12,sd:.4,wall:'#cbb68c',h:17,shape:0,balconies:false}],
 // 162/1: offices over workshops, white walls under a roof of pale tin
 [...at(118,-29.4),{lv:3,kind:4,k:12,sd:.35,wall:'#d8d5cb',h:10,shape:0,roof:'#93a39f',balconies:false,plinth:C('#8a857b')}],
 // 164 at the corner of Auezov: two high storeys, a grey flat roof, a cafe below
 [...at(154,-24.7),{lv:2,kind:4,k:12,sd:.7,wall:'#cdc4b1',h:8.7,shape:0,roof:'#7b7872',balconies:false,plinth:C('#7d7468')}],
 // the low houses behind it up Auezov, every roof of its own colour
 [...at(162,-41.5),small('#c9bda6','#b5453d')],[...at(147,-41.6),small('#b8a994','#6d4f3f')],[...at(164,-49.8),small('#c4b69e','#a8433c',{h:3.4})],[...at(163,-63),small('#d0c9ba','#4f8a93')],[...at(164.7,-73.8),small('#c2bbab','#8d979a')],[...at(145.8,-81.7),small('#b3a893','#7f6a58')],
 [...at(145.6,-60.8),{lv:2,kind:4,k:12,sd:.3,wall:'#d2cbbb',h:7.2,shape:0,roof:'#7f979d',balconies:false}],[...at(149.7,-88.7),{lv:2,kind:4,k:8,sd:.6,wall:'#c8b99c',h:7.4,shape:1,roof:'#8a8d8b'}],[...at(105,-43.7),small('#b59f86','#6a4236')],
 // 178: five storeys of pale panels, 110 m, behind old trees
 [...at(290,-37),five('panel',{wall:'#cfcabd',sd:.9,h:16.6,shape:0,plinth:'#8b867c'})],
 // built anew below, or pulled down: the front wing of the hotel, a house in the yard of the school, one on Tekstilnaya
 ...[[230,40],[140,20],[84,20.7],[30,-30],[222.9,-73.8],[105.6,-57.3]].map(p=>[...at(...p),GONE])];
const T=vol('156a'),K=vol('kasteev'),H=vol('hotel'),R=vol('triumph');
export const build=[
 // 156A: nine storeys of grey panels, narrow end to the street, and the row of low shops before it, every roof different
 {ring:strip(34,47.4,-68,-35).flat(),h:28.6,...nine({wall:GREY,sd:.62}),one:'karasai-13 156a'},
 T(31.2,50.2,-34.86,-16.4,4.5,1,3,'#c4bba9',{kind:1,sd:.4,roof:TIN}),T(42.2,50.4,-17,-12.6,4.2,1,8,'#c9b79a',{kind:1,sd:.3,roof:'#cfd0ca'}),T(31,42.4,-17.2,-12.3,3.9,1,8,'#b49a80',{kind:1,sd:.6,roof:'#8b5b43'}),T(23.6,31.2,-17,-12.8,3.6,1,8,'#cdc5b4',{kind:1,sd:.5,roof:'#c6c4bb'}),T(23.2,31.4,-33,-16.8,4.1,1,8,'#c0a88c',{kind:1,sd:.7,roof:'#94573f'}),
 // the art school, Auezov 38A: three storeys, windows in bands; a low link and a hall to the east
 K(146.6,159.5,15.8,57,11.4,3,12,'#a98f8a',{kind:8,sd:.4,roof:'#6e716f',far:{k:12,lv:3,h:11.4,wall:'#b98f78'}}),K(139.4,146.8,15.2,27,4.6,1,12,'#cfc8ba',{kind:8,sd:.3,roof:'#8f9189'}),K(120,139.6,19.8,28.2,4.9,1,12,'#b3a797',{kind:8,sd:.6,roof:'#7f9498'}),
 // the hotel at Auezov 19: ten storeys, ribbons of white balconies to the south; a wing of five along Auezov. Its front wing is pulled down
 H(243,281.6,39.4,55,34,10,12,'#d2cfc6',{kind:3,sd:.4,roof:'#8f8d86',far:{k:12,lv:10,h:34,wall:'#cfccc3'}}),H(225.4,242.8,56.6,101.6,17,5,12,'#cbc6ba',{kind:3,sd:.6,roof:'#8a8780'}),
 // the banquet hall at Auezov 25: pale stone, a balcony on columns; a glass pavilion in brown wood before its north end
 R(209,237,-97,-41,12.6,2,1,STONE,{sd:.5,roof:'#9fb0b2',far:{k:1,lv:2,h:12.6,wall:STONE}}),R(210,236,-41.4,-33,5.3,1,15,'#6b5442',{kind:1,sd:.2,roof:'#4d4640'}),
 // a shed in the yard of the school
 {ring:strip(64,77.4,20.6,27).flat(),...small('#aaa294','#55625c',{kind:4,h:3.4})}];
export const fronts=[door(at(46.4,-12.6),0),door(at(36.6,-12.3),80),door(at(27.4,-12.8),11),door(at(23.2,-24.6),2),door(at(110,-23.6),9),door(at(127.4,-23.5),41)];

// ---------------------------------------------------------------- the ground
/** north: the bay for parked cars, open over the drive to the school; south: the bus lane to both corners; the row of cars on Tekstilnaya; the wider road west of Auezov */
export const wide=[
 line([15,1],[163,1],[163,2.3],[160.4,5.7],[18,5.7],[15,2.3]),
 line([3.4,-3.6],[80,-3.6],[95,-3.6],[95,-7],[84,-7],[80,-7],[16,-7.1],[9.6,-7.5],[6.4,-8.4],[4.4,-10.4],[3.4,-13]),line([94,-3.6],[176.6,-3.6],[176.6,-13],[175.4,-10.4],[173,-8.6],[169,-7.4],[163,-7],[94,-7]),
 line([81.9,-14.4],[86.4,-14.4],[86.4,-44],[81.9,-44]),
 line([203.6,-4],[238,-4],[238,-8.8],[210,-8.8],[206,-8.1],[203.6,-7]),line([248,-4],[298,-4],[298,-6.7],[286,-8.8],[248,-8.8])];
const pave=(...p)=>[2,strip(...p),null,true],soil=(...p)=>[0,strip(...p),null,true];
/** the ditch leaves the kerb before the art school and comes back at the corner */
const DITCH=[[17,6.5],[49.4,6.5]],DITCH2=[[57.8,6.5],[98,6.6],[112,7.3],[128,7.9],[143,8.3],[153,7.6],[162.6,6.8]],DITCH3=[[211,6.8],[281.7,6.8]];
const wall3=P=>[3,band(P.map(([a,c])=>[a,c-.32]),P.map(([a,c])=>[a,c+.32])),null,true];
export const inlay=[
 // north, Aitiev to Auezov: lawn with the ditch, then the walk before the fence of the school
 soil(15.4,49.8,5.7,9),soil(57.4,98,5.7,9),[0,band([[98,5.7],[162.8,5.7]],[[98,9],[112,9.8],[162.8,9.8]]),null,true],soil(162.8,166.4,3,9.6),
 pave(7.4,15.4,8,12.8),pave(15.4,98,9,12.8),[2,band([[98,9],[112,9.8],[169.4,9.8]],[[98,12.8],[112,12.8],[169.4,12.8]]),null,true],
 [1,strip(50.4,56.8,5.5,16),null,true],[2,strip(50.4,56.8,16,44),[150,146,136,255],true],pave(30.6,46.6,44,78),wall3(DITCH),wall3(DITCH2),
 // the court of the school
 [2,strip(75,92.4,24,49),[146,132,110,255],true],
 // south, Aitiev to Tekstilnaya: the lot before the shops, the walk that turns round their corner
 pave(6.4,14,-13,-7.6),soil(14,23.2,-13,-7.1),pave(5,23.2,-16,-13),[2,strip(5.2,23,-36.4,-16),[152,147,136,255],true],pave(23.2,25,-16,-9.4),soil(25,50.6,-9.4,-7),pave(25,50.6,-12.9,-9.4),pave(23.2,25,-12.7,-9.4),
 soil(50.6,80,-9.2,-7),pave(50.6,84.4,-12,-9.2),soil(50.6,79.2,-17,-12),
 // Tekstilnaya to Auezov
 soil(94.6,98.6,-9.2,-7),pave(98.6,111.4,-9.2,-7),soil(111.4,136.4,-9.2,-7),pave(93.6,136.4,-12,-9.2),soil(96,136.4,-19,-12),[1,strip(136.4,140.6,-19.2,-6.8),null,true],soil(140.6,166.2,-9.2,-7),pave(140.6,167,-12,-9.2),soil(141,166.6,-15.6,-12),pave(141.6,166.4,-18.9,-15.9),
 // north, Auezov to Nurly zhol: pines and the ditch in one lawn, the walk along the hoarding; the cleared lot
 soil(208,277.4,3.5,10.4),soil(277.4,282.8,3.5,6.2),wall3(DITCH3),pave(202,280,10.4,13),[6,strip(205.4,276.4,14.4,39),null,true],[6,strip(205.4,242.6,39,55.6),null,true],
 // south: the walk along the fence of the banquet hall, its lot and the drive from Auezov, the walk before 178
 soil(209,237.6,-12.2,-8.8),pave(203.6,238.4,-15.2,-12.2),[2,strip(206.4,238,-33,-16.4),[148,141,128,255],true],[1,strip(195,206.6,-24,-19.4),null,true],
 [0,line([249,-8.8],[286,-8.8],[299.6,-6.6],[299.6,-9.4],[288,-10.9],[249,-10.9]),null,true],[2,line([249,-10.9],[288,-10.9],[299.8,-9.4],[299.8,-12],[288,-13.4],[249,-13.4]),null,true],soil(251.6,299,-17.4,-13.4)];
export const clear=[strip(4,168.4,-.6,13.6),strip(9,60,13.6,40),strip(62,94,18,50),strip(119,168.6,13.4,30),strip(5,55,-37,-2.6),strip(55,83.4,-14,-2.6),strip(82,86.6,-45,-13.4),strip(98.4,99.8,11,43.6),strip(93.4,168,-15,-2.6),strip(200,280,-.6,16),strip(205,280,14,55),strip(199.6,239,-42,-2.6),strip(195,206,-25,-18),strip(248.4,299,-17,-2.6)];

// ---------------------------------------------------------------- what stands on it
/** elms, oaks, maples; no two steps and no two heights alike */
const TREES=[
 // north: the corner of Aitiev, the lawn with the ditch, the thick rows before the art school
 [4.7,14.4,13.6,'street'],[12.4,14.6,11,'elm'],[21.6,8.1,9.2,'elm'],[35.2,8.3,11.8,'elm'],[41.8,8,8.4,'elm'],[61.2,8.2,12.6,'elm'],[66.4,8.4,10.2,'oak'],[74.3,8,13.4,'street'],[80.6,8.3,9.6,'elm'],[87.9,8.2,12.2,'elm'],[95.4,8.1,14.6,'street'],
 [103.4,8.7,11.2,'elm'],[109.1,8.9,13.8,'elm'],[115.6,9.1,10.4,'oak'],[121.8,9.2,15,'street'],[131.5,9.4,12.4,'elm'],[137.2,6.8,9,'elm'],[148.8,9.1,13.2,'elm'],[154.9,8.9,11.4,'elm'],[160.7,8.6,15.4,'street'],
 [101.8,15.6,14.2,'street'],[106.9,17.8,11.6,'elm'],[113.2,15.2,13,'elm'],[117.4,19.4,10.6,'elm'],[124.6,15.4,12.2,'elm'],[130.8,16.8,14.4,'elm'],[136.2,15,9.8,'birch'],[143.4,14.1,8.6,'elm'],[150.6,14.2,11.8,'elm'],[163.4,14.4,13.6,'elm'],[164.6,20.8,15.2,'street'],[163,32.6,12.8,'elm'],
 [18.4,15.4,10.8,'elm'],[24.8,17.2,12.6,'elm'],[29.6,15.8,9.4,'elm'],[34.4,18.6,13.2,'elm'],[41.2,15.6,11.4,'elm'],[46.8,17.8,10,'birch'],[60.4,15.8,13.8,'street'],[68.2,16.4,11.2,'elm'],[73.6,15.4,9.6,'elm'],[79.4,17.6,14.4,'street'],[86.8,16.2,12,'elm'],[92.6,18.4,10.6,'elm'],
 // north behind Auezov: pines, close, some brown, between the bay and the walk
 ...[[209.6,8.8,8.6],[212.4,5.4,10.4],[215.8,9.1,12.2],[219.1,5.7,9.4],[221.6,8.9,11.6],[225.7,5.3,12.8],[228.3,9.2,10.2],[232.6,8.7,8.8],[238.4,5.6,11.2],[241.8,8.9,12.6],[246.6,5.4,9.8],[251.3,9,11.8],[254.6,5.7,13],[261.7,8.8,10.6],[264.9,5.4,12],[269.2,9.1,11.2],[272.8,5.8,9.2],[275.6,8.8,12.4]].map(([a,c,h])=>[a,c,h,2]),
 // south: the shade before 156A is a lawn with few trees, then the grove to Tekstilnaya
 [17.2,-9.2,9.6,'elm'],[21.4,-11.4,7.8,'elm'],[29.8,-8.2,10.4,'elm'],[40.6,-8.1,8.8,'elm'],[52.6,-8.2,13.4,'street'],[62.8,-8.1,14.6,'street'],[67.6,-8.3,12.4,'oak'],[74.9,-8.1,13.8,'elm'],[53.8,-14.4,12.6,'elm'],[62.2,-14,10.8,'elm'],[64.9,-15.8,14.2,'street'],[70.6,-14,11.6,'oak'],[76.6,-15.4,13,'elm'],
 // Tekstilnaya to Auezov: a few by the stop, oaks before 162/1, the shady corner of the cafe
 [97,-8.1,12.2,'elm'],[113.8,-8.2,13.4,'oak'],[118.4,-8,11,'elm'],[124.9,-8.3,14.4,'street'],[131.2,-8.1,12.6,'oak'],[143.6,-8.2,13.6,'elm'],[148.2,-8,10.8,'elm'],[154.3,-8.3,14.8,'street'],[160.6,-8.1,12,'elm'],[99.4,-15,13.8,'elm'],[106.3,-13.6,11.4,'elm'],[112.7,-16.2,12.8,'elm'],[121.6,-14.2,10.2,'elm'],[128.8,-15.8,13.2,'elm'],[146.4,-13.6,9.4,'elm'],[158.4,-13.8,11.6,'elm'],
 // south behind Auezov: thin before the hall, thick before 178
 [211.4,-10.6,10.2,'elm'],[218.7,-10.1,8.4,'elm'],[223.6,-11,11.4,'elm'],[232.8,-10.4,12.8,'elm'],[236.4,-10.9,9.6,'elm'],
 [251.2,-9.9,13.4,'street'],[255.8,-9.7,11.6,'elm'],[262.4,-10,14.8,'street'],[266.7,-9.8,12.2,'elm'],[273.8,-9.9,13.6,'elm'],[279.1,-9.7,10.8,'elm'],[284.6,-10,15,'street'],[291.2,-8.9,12.6,'elm'],
 [253.6,-15.4,12.4,'elm'],[259.2,-14.6,14,'elm'],[264.3,-16.2,10.6,'birch'],[270.4,-15,13.2,'elm'],[277.2,-16.1,15.6,'street'],[282.6,-14.8,11.8,'elm'],[289.4,-15.8,13.8,'elm'],[295.1,-15.2,12,'elm'],[256.8,-24.8,11.2,'elm'],[268.4,-25.6,9.4,'elm'],[274.6,-24.6,13.4,'elm'],[288.2,-25.4,10.8,'elm']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const noTrees=[0,28,56,84,112,140,205,230,255].map(a=>{const P=strip(a,a+28,-17,15),x=P.map(p=>p[0]),z=P.map(p=>p[1]);return[Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]});
export const lamps=[...[[26,1.47],[63.4,1.47],[104.6,1.44]].map(([a,g])=>streetLamp(at(a,5.98),g)),streetLamp(at(158.2,6),1.46),streetLamp(at(135,-7.7),4.61),streetLamp(at(206.8,4.3),1.48),streetLamp(at(236.2,4.3),1.48),streetLamp(at(267.4,4.3),1.47)];
export const things=[bin(at(110.2,-8.4),NORTH),bench(at(100.8,-8.5),NORTH),bin(at(12.8,12.4),SOUTH),bin(at(167.4,12.2),SOUTH),bin(at(205.4,-14.6),NORTH),bin(at(22.2,-15.5),EAST),barrier(at(205.8,-21.6),EAST)];
/** the shelter stands behind the bus lane, not in it */
export const moveStops=[[...at(105,-6.3),...at(105,-8.5)]];
const YARD=[[9.6,75],[9.6,16.4],[13.2,13.4],[50,13.4]],YARD2=[[57.2,13.4],[97.4,13.4],[98.8,17],[98.8,42.6]];
export const fences=[fence(line(...YARD),5,1.6),fence(line(...YARD2),5,1.6),
 // the hoarding round the cleared lot, the brown fence of the banquet hall with its drive open
 fence(line([204.8,61.6],[204.8,14],[277,14],[277,38.8]),5,2.6),fence(line([238.2,-31],[238.2,-16],[205.6,-16],[205.6,-19.2]),5,1.5),fence(line([205.6,-24.2],[205.6,-46]),5,1.5)];
/** a parked car, turned by g degrees from north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 ...[20.8,25.9,31.2,37.6,43.7,61.8,67.9,73.4,79.8,85.6,91.2,100.4,106.6,112.4,125.2,136,142.4,148.3,154.6].map(a=>car(a,4.5+.14*Math.sin(a*2.3),90+1.7*Math.sin(a))),
 ...[213.4,219.6,226.3,233.4,250.6,256.4,263.6,270.4].map(a=>car(a,2.5+.1*Math.sin(a*1.7),90+1.4*Math.sin(a))),
 ...[-16.4,-19,-21.8,-26.8,-29.4,-33.9,-39.6,-42.2].map((c,i)=>car(84.3,c,(i%3===1?-90:90)+3*Math.sin(c))),
 ...[[17,-25.2,90],[16.8,-28.3,88],[9,-21.2,1],[6.7,-21.4,182],[213,-20.6,181]].map(p=>car(...p))];
const {line:paint,letter,patch,crack}=roadPaint(at),long=(a0,a1,c,step=24)=>{const o=[];for(let a=a0;a<a1;a+=step)o.push(paint([a,c],[Math.min(a1,a+step),c],.14));return o},dashes=(a0,a1,c,on=1,off=1)=>{const o=[];for(let a=a0;a<a1-.3;a+=on+off)o.push(paint([a,c],[Math.min(a1,a+on),c],.14));return o};
export const marks=[...[[22,1.2,4.6,1.7,.32],[47,-5.6,5.2,1.5,.34],[71,-1.8,3.4,2,.3],[118,1.4,5.8,1.3,.36],[139,-5.2,3.8,1.8,.32],[214,-2.2,5,1.9,.3],[231,-6.8,3.6,1.4,.36],[262,.8,4.4,1.7,.32],[279,-5.4,5.6,1.5,.34]].flatMap(p=>patch(...p)),
 ...[[[35,2.2],[35.6,-.8],[35,-4]],[[88.6,-.6],[92.8,-1.1],[98,-.7]],[[150,1.9],[150.7,-1.2],[150.1,-4.2]],[[224,2],[224.6,-2.4],[223.9,-7.4]],[[268,-3.6],[272.4,-4.1],[277,-3.5]]].flatMap(crack),
 // the bus lane: a pair of lines, broken where one turns across it
 ...[-3.95,-4.65].flatMap(c=>[...long(16,49,c),...dashes(49,58,c),...long(58,79,c),...dashes(79,134,c,2,1),...long(142,163,c),...dashes(134,142,c)]),...[33,128].flatMap(a=>letter(a,-5.9,1)),
 // west of Auezov three rows
 ...[-.6,-4.7].flatMap(c=>[...dashes(212,238,c,1.6,2.4),...dashes(249,278,c,1.6,2.4)])];
/** the wires of the trolleybus go on over the crossing up Auezov */
export const wires=[{P:[-4088.59,1098.1,...at(186.9,-2),...at(187.2,-52),...at(187.6,-102)],w:9.6,trolley:true}];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={sE:on([23,80],[16.3,46.4],[15.6,112.7]),sE1:on([23,48],[30.1,46.5],[16.3,46.3]),sW1:on([54,46],[61.1,44.6],[47.4,44.4]),sWe:on([53,60],[47.4,44.4],[47.1,70.2]),sEw:on([28,60],[29.8,70],[30.1,46.5]),
 t0:on([40,-36],[34,-35],[47.4,-35]),t1:on([35,-50],[34,-68],[34,-35]),s1:on([46,-14],[42.2,-12.6],[50.4,-12.6]),s2:on([36,-14],[31,-12.3],[42.4,-12.3]),s3:on([27,-14],[23.6,-12.8],[31.2,-12.8]),s4:on([24,-25],[23.2,-33],[23.2,-16.8]),
 kW:on([158,40],[159.5,57],[159.5,15.8]),kS:on([153,17],[159.5,15.8],[146.6,15.8]),kE:on([148,40],[146.6,27],[146.6,57]),
 hot:on([262,41],[281.6,39.4],[243,39.4]),
 tri:on([211,-69],[209,-97],[209,-41]),triN:on([222,-42],[209,-41],[237,-41]),pavN:on([222,-34],[210,-33],[236,-33]),pavE:on([211,-37],[210,-41.4],[210,-33]),
 off:on([118,-25],[100.1,-23.7],[136.1,-23.5]),cafe:on([154,-20],[141.4,-19.4],[166.4,-18.9])};
const IRON=[.05,.05,.055],WHITE=[.66,.66,.63],STO=C(STONE),SHADE=C('#8f7f68'),WOOD=C('#6a4a33'),GREEN=C('#2f8f57'),ORANGE=C('#df9427'),TEAL=C('#4f8f8c');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),up=streetObjects(kit,(t,c)=>at(-c,t),N);
 // ---- school 124: white sheets, black frames, green and orange fields that follow no rule
 {const F=k=>(i,l)=>{const q=kit.hash(i*3+k,l*5+k,61);return q<.16?GREEN:q<.34?ORANGE:null};
  for(const[k,n]of[['sE',1],['sE1',2],['sW1',3],['sWe',4],['sEw',5]])cladFront(kit,wall(k),{lv:2,h:8.05,bay:3.1,win:[1.85,1.85],joint:.62,field:F(n),seed:n});
  // a white porch with dark doors on the yard, as on the press pictures; which wall it stands at is a guess
  const W=wall('sWe');if(W){W.B(S.trim,13.6,1.6,1.4,6.2,3.3,2.8,C('#d3d4d0'));W.B(S.trim,13.6,3.35,1.7,7.2,.5,3.6,C('#c9cbc8'));for(const u of[-1.5,1.5]){W.B(S.met,13.6+u,1.45,2.82,2.2,2.5,.06,IRON);W.B(S.gl,13.6+u,1.45,2.87,1.9,2.2,.04,[.07,.085,.095])}}}
 // ---- 156A: joints mended by hand; the row of shops: awnings, windows, no two alike
 for(const[k,n]of[['t0',2],['t1',4]]){const W=wall(k);if(W)panelJoints(kit,W,9,28.6,C('#7f7a70'),.6,n)}
 {const a=wall('s1'),b=wall('s2'),c=wall('s3'),d=wall('s4');if(a){displayWindow(kit,a,1.9,2.4,{trade:'food'});displayWindow(kit,a,6.7,1.9,{trade:'food'});a.B(S.met,a.L/2,3.5,.5,a.L-.2,.1,1.1,C('#2f5c44'))}
  if(b){displayWindow(kit,b,2.4,3,{trade:'showcase',frame:C('#4a3b30')});b.B(S.met,b.L/2,3.35,.12,b.L-.3,.7,.2,C('#8f3a2e'))}if(c)displayWindow(kit,c,1.6,1.8,{trade:'salon'});
  if(d){for(const u of[2.8,5.6,11.6])displayWindow(kit,d,u,2.2,{trade:'office',frame:C('#3a2f28')});d.B(S.met,d.L/2,3.6,.7,d.L-.4,.12,1.5,C('#5b3a2c'))}}
 // ---- the art school: fields of colour from blue over rose to orange, turquoise to the street, white windows in bands
 {const BLUE=C('#3f86b3'),ROSE=C('#cc5a78'),FIRE=C('#d9683a'),SUN=C('#dfa33e'),SEA=C('#3f9c94'),VIO=C('#7a5aa0'),W=wall('kW'),V=wall('kS'),E=wall('kE');
  cladFront(kit,W,{lv:3,h:11.3,bay:3.4,win:[2.7,1.75],panes:3,color:ROSE,frame:WHITE,foot:C('#5d6b78'),field:(i,l,n)=>{const t=i/n+.08*Math.sin(i*2.1+l);return l===0?(t<.42?BLUE:t<.55?VIO:SUN):l===1?(t<.3?VIO:t<.62?ROSE:FIRE):t<.24?VIO:t<.5?ROSE:FIRE},skip:(i,l,n)=>l===0&&i===Math.floor(n*.45),seed:3});
  cladFront(kit,V,{lv:3,h:11.3,bay:3.1,win:[2.3,1.75],panes:2,color:SEA,frame:WHITE,foot:VIO,field:(i,l)=>l===0?SEA:l===1&&i<2?C('#4a8fa6'):l===2&&i<2?C('#c9a344'):SEA,skip:(i,l)=>l>0&&i<2,seed:5});
  cladFront(kit,E,{lv:3,h:11.3,bay:3.3,win:[2.5,1.75],panes:3,color:C('#a9a498'),frame:WHITE,seed:7});
  archCanopy(place(162.1,38.4,90),{w:6.4,d:4.8,h:2.9,rise:.8,face:C('#a3282c'),roof:C('#8d9091')});if(W){const u=Math.floor(W.L/3.4*.45)*3.43+1.7;W.B(S.met,u,1.55,.1,2.2,2.3,.1,IRON);W.B(S.gl,u,1.6,.16,1.9,2,.04,[.07,.085,.1])}
  if(W)for(const[u,h]of[[8.6,5.6],[19.4,9.3],[27.2,5.5],[33.6,9.2]])W.B(S.met,u,h,.3,.85,.58,.36,[.55,.55,.52])}
 // ---- the hotel: white ribbons of balconies
 ribbonFront(kit,wall('hot'),{lv:10,h:34,from:1,out:1.05,cell:3.5,open:.6,seed:4,parapet:C('#dcd9d0'),side:C('#c9c5ba'),glass:[.1,.115,.13]});
 // ---- the banquet hall: a rusticated foot, a belt, a cornice; three round-headed windows over a balcony on four columns
 for(const k of['tri','triN']){const W=wall(k);if(!W)continue;W.B(S.trim,W.L/2,6.1,.1,W.L+.2,.36,.3,STO);W.B(S.trim,W.L/2,12.35,.28,W.L+.6,.42,.66,STO);W.B(S.trim,W.L/2,11.9,.12,W.L+.3,.2,.34,SHADE);W.B(S.trim,W.L/2,.35,.06,W.L+.1,1,.16,SHADE)}
 {const W=wall('tri');if(W){const m=W.L/2,o=outer(W,.14);W.B(S.trim,m,9.1,.07,15,5.4,.14,STO);W.B(S.trim,m,3,.07,13,5.4,.14,SHADE);for(const u of[-4.6,0,4.6])archWindow(kit,o,m+u,7,9.3,1.15,{stone:C('#cfc0a4'),bars:4});
   W.B(S.trim,m,6.35,1.3,15.4,.34,2.6,STO);W.B(S.trim,m,7.42,2.42,15.2,.14,.22,STO);for(const s of[-1,1])W.B(S.trim,m+s*7.5,7.42,1.25,.22,.14,2.3,STO);for(let u=-7.4;u<7.5;u+=.44)W.B(S.trim,m+u,6.95,2.42,.14,.84,.14,C('#cbbca2'));
   for(const u of[-3.6,0,3.6]){W.B(S.met,m+u,1.75,.18,2.3,3.1,.1,WOOD);W.B(S.gl,m+u,1.8,.25,1.9,2.7,.05,[.07,.08,.085])}}
  for(const c of[-75.8,-71.4,-66.6,-62.2])column(place(206.9,c),6.2,.36,C('#c3b498'))}
 {for(const[k,l]of[['pavN',25.4],['pavE',7.8]]){const W=wall(k);if(!W)continue;curtain(kit,W,W.L/2,2.6,l,4.5,Math.round(l/1.7),2,[.07,.08,.075],WOOD);W.B(S.met,W.L/2,5.2,.5,W.L+1.2,.3,1.3,C('#5e4231'))}}
 slatRoof(place(217.4,-27.6),{l:13.6,w:6.6,h:2.95,posts:[[-6.5,-3],[-2.2,-3],[2.2,-3],[6.5,-3],[-6.5,3],[-2.2,3],[2.2,3],[6.5,3]],g:1});
 // ---- 162/1 and 164: the belt of tin under the roof, windows of the cafe
 {const W=wall('off'),V=wall('cafe');if(W){W.B(S.met,W.L/2,9.75,.12,W.L+.3,.5,.34,C('#8c9a97'));W.B(S.trim,W.L/2,3.75,.05,W.L,.24,.14,C('#a9a498'))}
  if(V){for(const u of[3.2,20.8])displayWindow(kit,V,u,3.4,{trade:'food',frame:C('#4b372a')});V.B(S.met,12.4,3.45,.9,12,.12,1.9,C('#6d3b2c'));for(const u of[6.8,18])V.B(S.met,u,1.6,1.75,.09,3.6,.09,IRON);V.B(S.met,V.L/2,8.45,.12,V.L+.3,.46,.34,C('#6f6c66'))}}
 // ---- fences: teal pickets of the school with two posts at the drive, grey sheets round the lot, brown sheets of the hall
 for(const P of[YARD,YARD2])for(let i=1;i<P.length;i++)castFence(kit,at(...P[i-1]),at(...P[i]),{h:1.5,step:2.6,color:TEAL,arc:false});
 for(const a of[50.2,57])gatePost(place(a,13.4),C('#8f8d86'),.42,2);
 {const SHEET=C('#9b9ea0');tinFence(place,204.8,277,14,{h:2.6,color:SHEET,side:-1,seed:3});tinFence(up,14,61.6,-204.8,{h:2.6,color:SHEET,side:1,seed:6});tinFence(up,14,38.8,-277,{h:2.6,color:SHEET,side:-1,seed:9});
  const BROWN=C('#57463b');tinFence(place,205.6,238.2,-16,{h:1.5,color:BROWN,side:1,sheet:3,seed:4});for(const[a,b]of[[-46,-24.2],[-19.2,-16]])tinFence(up,a,b,-205.6,{h:1.5,color:BROWN,side:1,sheet:3,seed:7});for(const c of[-19.2,-24.2])gatePost(place(205.6,c),C('#4a3a30'),.34,1.8)}
 // ---- the lights of Auezov: an arm over the lanes with give way, the arrows and the names; the far one over the other side; yellow posts at the walks
 {const q=place(165.4,6.1);signalPost(q,{arm:8.5,side:-1,g:-1,h:7.4});if(q)q.rod(S.met,[0,0,6.75],[0,-8.5,6.75],.05,IRON);
  framePlate(place(165.4,.6),'lsr',{g:-1,h:5.75});const e=place(165.4,-1.5);if(e){const f=(P,k,c)=>e.Q(S.met,P.map(([a,h])=>[-.46-k,a,h]),[-1,0],c);f([[-.55,6.3],[0,5.3],[0,5.3],[.55,6.3]],0,[.42,.02,.02]);f([[-.35,6.18],[0,5.55],[0,5.55],[.35,6.18]],.02,WHITE)}
  const b=place(165.4,3.75);if(b){b.B(S.met,-.46,0,5.75,.06,1.3,2.9,WHITE,true);const v=b.dir(-1,0),W={nx:v[0],nz:v[2],at:(u,h,o)=>b.p(-.5-o,u,h)};wallText(kit,W,'ЖАРОКОВА',0,6.05,.3,IRON,{offset:.02});wallText(kit,W,'АУЭЗОВА',0,5.45,.3,IRON,{offset:.02})}
  roadSign(place(165.8,6.6),{h:2.8,g:-1});
  signalPost(place(204.4,-10.4),{arm:7,side:1,g:-1,h:9.4});roadSign(place(204.8,-11.2),{h:2.7,g:-1});
  for(const[a,c,s]of[[174.4,-10.6,1],[202.6,5.4,-1]])signalPost(place(a,c),{arm:.4,side:s,g:-1,h:3.9,foot:C('#c58f17')});for(const[a,c]of[[173.2,-10],[203.4,6.2]])roadSign(place(a,c),{h:2.7,g:-1});
  const p=place(208.6,4.5);if(p){p.rod(S.met,[0,0,-.2],[0,0,4],.045,[.45,.46,.46]);p.post(0,0,.1);framePlate(p,'ss',{g:-1,h:3.5})}}
 for(const[a,c,g]of[[8.6,4.2,1],[14.6,4.4,-1],[13.6,-8,-1],[7.2,-9,1]])roadSign(place(a,c),{h:2.6,g});
 for(const a of[59.4,122])roadSign(place(a,6),{kind:'parking',h:2.6});roadSign(place(112,-7.6),{kind:'bus',h:2.7,g:1});
}
