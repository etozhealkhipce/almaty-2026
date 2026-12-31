// Zone nomad: Karasai batyr street from Nurly zhol west to Zharokov, both sides, 278 m, with the mouth of Sypataeva and the crossing of Zharokov.
// Outlines, storeys, addresses, trees and lamps: OpenStreetMap (December 2026). Look: Esri World Imagery (spring of 2026),
// KartaView drives 6510425 and 6510489 (28 December 2022) at the Zharokov crossing, a Yandex user photo of 193 (summer, no date),
// and directories 2GIS / Yandex (2025-2026); the fronts of 185 and 187 were repaired in 2023 (Krisha, 24 July 2023).
// On no picture: the street fronts of 185, 187, 14, 180 and 191, every fence except the green sheet of 14, the yard cover and the shop signs.
// a = metres west of the middle of Nurly zhol, c = metres north of the axis of Karasai batyr: at(a, c).
import {C,r2} from './republic-parts.js';
import {door,streetLamp,fence,walls,wallText,streetObjects,roadSign,signalPost,gatePost,tinFence} from './street-kit.js';
const A=[-4183,1155],U=[-0.9952831,0.0970132],N=[-U[1],U[0]];
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const line=(...P)=>P.map(p=>at(...p));

// ---------------------------------------------------------------- houses
export const houses=[
 // 14: two storeys of pale yellow plaster under a grey-green hipped roof; green sheet fence and yard trees
 [...at(240.2,26.8),{lv:2,kind:4,k:8,sd:.47,wall:'#dccdaa',h:7.4,shape:1,roof:'#87948d',plinth:C('#7e7464'),balconies:false,entrances:[at(229,20.8),at(238,20.5),at(247,20.3),at(255,20.1)]}],
 // 185: two storeys, pale grey cross-hipped roof, light plaster after the repair, shops below
 [...at(32.4,32.7),{lv:2,kind:4,k:8,sd:.59,wall:'#d8c7a4',h:7.4,shape:1,roof:'#a7aba7',plinth:C('#817767'),balconies:false,entrances:[at(21.3,32.9),at(24.5,23.3),at(42,23.3)]}],
 // 187: two storeys, pale walls, cool grey sheet roof with a brown rear part
 [...at(73.6,31.3),{lv:2,kind:4,k:8,sd:.53,wall:'#e0d6c0',h:7.4,shape:1,roof:'#8e989c',plinth:C('#807667'),balconies:false,entrances:[at(66.5,23.25),at(74.5,23.25),at(82,23.25),at(86,31.2)]}],
 // 191: the bath house Sultan, three storeys, a dark green hipped roof over the front, flat wings behind; the yard recess faces the street
 [...at(136.2,36),{lv:3,kind:4,k:0,sd:.46,wall:'#cdbb9e',h:10.5,shape:1,roof:'#3d594a',plinth:C('#7c6f5e'),balconies:false,entrances:[at(118.8,40.1),at(124,30.25),at(136.2,34.3)]}],
 // the low cafe building west of 191 (191A), pale cream walls, blue-grey gable roof
 [...at(159.4,48.4),{lv:1,kind:5,k:8,sd:.4,wall:'#cfc5ae',h:4.2,shape:2,roof:'#78949b',plinth:C('#7d786d')}],
 // 193: the beer hall Hmelnitsa, two storeys and a steep orange-red tile gable, cream plaster with dark half-timbering
 [...at(191.6,27.9),{lv:2,kind:4,k:8,sd:.5,wall:'#e7dfce',h:7.8,shape:2,roof:'#9c4b32',plinth:C('#6f6558'),balconies:false}],
 // the back houses of the same yards, every one of its own tone
 [...at(178.8,65),{lv:2,kind:4,k:8,sd:.52,wall:'#d9d1bd',h:7.4,shape:1,roof:'#7a6a5c',plinth:C('#7c7264')}],
 [...at(209.8,71.5),{lv:2,kind:4,k:8,sd:.44,wall:'#cfc6b2',h:7.4,shape:1,roof:'#77695c',plinth:C('#7a7062')}],
 [...at(67.5,74.9),{lv:2,kind:4,k:8,sd:.58,wall:'#d7cdb8',h:7.4,shape:1,roof:'#8a6d56',plinth:C('#7b7163')}],
 [...at(251.1,65.8),{lv:2,kind:4,k:8,sd:.49,wall:'#d4cbb8',h:7.4,shape:0,roof:'#8b8780',plinth:C('#7b7163')}],
 [...at(125.9,112.4),{lv:2,kind:4,k:8,sd:.57,wall:'#d6c7a8',h:7.4,shape:0,roof:'#8a8276',plinth:C('#7d7264')}],
 // 180: three storeys, 138 m long slab south of the street, pale plaster, flat light roof, teal west end
 [...at(171.5,-38.2),{lv:3,kind:3,k:0,sd:.54,wall:'#d9d6cc',h:10.5,shape:0,roof:'#aaa89f',plinth:C('#7f7a70'),entrances:[at(110,-31.6),at(128,-31.7),at(146,-31.9),at(164,-32),at(182,-32.2),at(200,-32.3),at(218,-32.4)]}]
];
export const fronts=[
 door(at(28,23.3),12),door(at(38,23.3),41),
 door(at(194,19.8),2),
 door(at(120,-31.6),0)];

// ---------------------------------------------------------------- the green sheet fence of 14 and its gates
const F_A=222,F_B=258.8,F_C=10.8;
export const fences=[
 fence(line([F_A,F_C],[235.6,F_C]),5,1.8),fence(line([239.6,F_C],[F_B,F_C]),5,1.8),
 fence(line([F_B,F_C],[F_B,20]),5,1.8)];

// ---------------------------------------------------------------- what stands in the yards
/** old elms, oaks, birches and one spruce before 185; no two heights or steps alike; the two street rows of the map stay */
const TREES=[
 // north, the gardens of 185, 187, 191, 193 and 14
 [22.5,14,11.8,'elm'],[26,16,11.8,3],[31.5,19,13.6,'street'],[34.5,13,10.8,'oak'],[35,20.5,11.4,'elm'],
 [47.5,11.2,10.6,'birch'],[57.8,19,13.2,'oak'],
 [63.5,12,11.4,'oak'],[70.5,18.5,13.1,'street'],[78.5,12.5,11,'elm'],[85,17,12.6,'oak'],
 [99,15.5,12.2,'street'],
 [128.5,22.5,12.4,'elm'],[131.5,12.5,10.6,'birch'],[144.5,14.5,13.4,'street'],[153,20.5,11.6,'oak'],[156,12,10.2,'elm'],
 [177,11.2,12.5,'elm'],[185.5,16.5,11.8,'oak'],[199,15,13.2,'street'],[207,11.5,10.4,'birch'],
 [215.5,12.5,12,'oak'],[216.5,22,14,'street'],
 [225.5,14.5,11.6,'oak'],[233.5,16.5,12.8,'elm'],[242.5,13.5,11.2,'street'],[251,17,10.4,'birch'],[257.5,13,11.8,'elm'],
 // south, the belt between the walk and the drive before 178 and 180
 [18.5,-14.2,11.6,'elm'],[35.2,-15,12.8,'oak'],[47.8,-15.5,10.6,'birch'],
 [75.5,-15.8,11.2,'oak'],[96.5,-16,12.4,'elm'],[100.5,-15.8,11.2,'birch'],
 [112,-14.8,12.4,'oak'],[126,-15.6,10.8,'birch'],[139,-14.6,13,'elm'],[153,-15.2,11.6,'oak'],
 [168,-14.5,12.8,'elm'],[184,-15.8,10.6,'birch'],[199,-14.7,13.4,'street'],[216,-15.4,11.2,'oak'],
 [229,-15.4,12.6,'elm'],[248.5,-14.6,11.4,'birch'],[256,-13.4,12.2,'oak']];
export const trees=TREES.map(([a,c,h,k])=>[...at(a,c),h,k]);
export const lamps=[streetLamp(at(100.5,-6.7),4.62)];

// ---------------------------------------------------------------- the picture
const DKG=C('#31594a'),GATEC=C('#5a2f25'),WOOD=[.13,.082,.05],IRON=[.05,.05,.055],PLATE=[.66,.66,.63];
export function draw(kit){
 const{S}=kit,place=streetObjects(kit,at,U),across=streetObjects(kit,(t,c)=>at(c,t),N);
 // ---- 14: dark green profiled sheet fence with dark red-brown posts, a foot gate on the street and a drive gate from Zharokov
 for(const[a0,a1,b]of [[F_A,235.6,F_C],[239.6,F_B,F_C]])tinFence(place,a0,a1,b,{h:1.8,color:DKG,side:-1,sheet:2.4,seed:3});
 tinFence(across,F_C,20,F_B,{h:1.8,color:DKG,side:1,sheet:2.4,seed:5});
 for(const[a,b]of [[F_A,F_C],[235.6,F_C],[239.6,F_C],[F_B,F_C],[F_B,20]])gatePost(place(a,b),GATEC,.42,2);
 // ---- 193: half-timbering of the upper storey on the street side, below the steep orange roof
 {const W=walls(kit,{f:[...at(191.6,27.9),...at(210,19.1),...at(172.5,20.7)]}).wall('f');
  if(W){W.B(S.trim,W.L/2,3.82,.055,W.L-.3,.22,.14,WOOD);W.B(S.trim,W.L/2,7.02,.055,W.L-.3,.18,.14,WOOD);W.B(S.trim,W.L/2,.45,.05,W.L-.1,.26,.12,WOOD);
   const n=Math.max(1,Math.floor((W.L-.9)/3.1)),bw=(W.L-.9)/n;
   for(let i=0;i<=n;i++)W.B(S.trim,.45+i*bw,5.45,.06,.15,3.1,.12,WOOD)}}
 // ---- Zharokov: a mast with the lights over Karasai, the street names under its arm, a low pedestrian light at the south corner
 signalPost(place(267,6.2),{arm:8,side:-1,g:-1,h:7.4});
 const b=place(267,4.2);
 if(b){b.B(S.met,-.46,0,5.75,.06,1.3,2.9,PLATE,true);const v=b.dir(-1,0),W={nx:v[0],nz:v[2],at:(u,h,o)=>b.p(-.5-o,u,h)};wallText(kit,W,'ЖАРОКОВА',0,6.05,.3,IRON,{offset:.02});wallText(kit,W,'КАРАСАЙ БАТЫРА',0,5.45,.3,IRON,{offset:.02})}
 signalPost(place(266,-8.8),{arm:.4,side:1,g:-1,h:3.9,foot:C('#c58f17')});
 // crossing signs at Klochkov (86) and before Zharokov (261)
 for(const[a,c,g]of [[81.5,5.8,-1],[80.2,-8,-1],[261.5,5.8,-1],[260.2,-8,-1]])roadSign(place(a,c),{h:2.7,g});
}
