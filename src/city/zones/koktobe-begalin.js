// Zone koktobe: Begalin street (the houses still carry the name Kokkinaki) from Tole bi to Bekkhozhin, 1.1 km uphill to the south. Outlines and addresses come from OpenStreetMap, looks from the street
// photographs of KartaView drive 7383977 (June 2023), which were only looked at. The camera always looks south there: east is on its left, west on its right.
// Everything along the street is written down by z and by the distance from its middle, + = east; at() turns that into a place.
import {SHOP} from './kit.js';import {sheet} from '../plots-draw.js';import {BIT} from '../../bits.js';
const AXIS=[[989.6,262.9],[992.3,293.3],[994.3,313.8],[995.4,328],[996.7,346.9],[999.1,382.8],[1005,469],[1009.5,512],[1015.9,575],[1022.3,638],[1024,659],[1027.4,700.1],[1030.7,742.4],[1030.4,753.3],[1032,771],[1033.7,788.7],[1034.5,797.4],[1038.4,842.4],[1045.2,939],[1050.6,1014],[1051,1024],[1049.8,1033.4],[1038,1060.7],[1024,1094.2],[1011.3,1124.7],[999.2,1201.4],[986.1,1288.3],[974.8,1369.8],[960.6,1468.3]];
/** a point of the street: z along its middle, o metres to the east of it */
export const at=(z,o)=>{let i=0;while(i<AXIS.length-2&&AXIS[i+1][1]<z)i++;const[a,b]=AXIS[i],[c,d]=AXIS[i+1],l=Math.hypot(c-a,d-b),t=(z-b)/(d-b);return[a+(c-a)*t+(d-b)/l*o,z-(c-a)/l*o]};
const flat=l=>l.flat().map(v=>+v.toFixed(2)),C=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);

// ---------------------------------------------------------------- houses. A private house with a look of its own (kind 0) gets no invented plot: its real fence is below
const V=(lv,wall,roof,o)=>({lv,kind:0,k:13,sd:.4,wall,shape:1,roof,...o});
export const houses=[
 // ---- the east side from Tole bi upwards
 [1015.2,319.7,V(1,'#b9a184','#8d4a3a',{shape:2})],[1017.1,352.9,V(2,'#cdb58a','#a4543f')],[1016.6,369.7,V(1,'#b8a48c','#6f4a3a',{shape:2})],[1023.6,394.8,V(2,'#b7a78f','#7b7874',{k:10,shape:0})],[1030.7,418.2,{lv:3,kind:4,k:12,sd:.4,wall:'#c9b8a0',h:10.2,shape:0}],[1027,435,V(2,'#d8a896','#6b5549',{h:6.6})],
 [1036.5,484.4,V(2,'#d6d1c4','#8f8f8d',{shape:2,h:6.8})],[1025,502.9,V(2,'#c4b49c','#7a5a4a')],[1036.4,576.6,V(2,'#c8b79c','#6f4a3a')],[1035.6,592.2,V(1,'#d8d3c8','#828282')],[1040.2,609.4,V(1,'#b59a80','#7b7874',{shape:2})],[1052,654.6,V(1,'#a5836e','#6d5a50',{shape:2})],[1045.9,667.5,V(1,'#8a6a50','#6b5549',{shape:2})],
 [1045.3,704.9,V(1,'#c9bda6','#828282',{shape:2})],[1046.9,725.1,V(1,'#cfc3ab','#7a3f30',{shape:2})],
 // the block with shops: 30 storeys on the map, on the photographs shops, eight storeys and one more behind a terrace
 [1056.4,768.7,{lv:9,kind:3,k:11,sd:.62,wall:'#a5614d',h:29.4,shape:0,shops:0}],[1056.9,818.5,{lv:3,kind:4,k:12,sd:.4,wall:'#c3ab8c',h:10.5,shape:0}],
 [1054.8,850.4,V(1,'#a3806a','#6d5a50',{shape:2})],[1064.7,851.5,V(1,'#c9bda6','#828282',{shape:2})],[1043,1083.1,V(2,'#b98a72','#8d3a34',{h:6})],[1032.5,1111.2,V(2,'#b79a82','#7a5a4a',{h:6})],[1043.3,1119.7,V(1,'#a88a74','#6b5549',{shape:2})],
 [1029.9,1145.8,V(1,'#a78c7c','#7a6a5c',{shape:2})],[1027.3,1158.8,V(1,'#c8bca6','#828282',{shape:2})],[1019,1170.1,V(1,'#b8a184','#6f4a3a',{shape:2})],[1013.5,1192.9,V(1,'#b5a68f','#6b5549',{shape:2})],[1007.1,1229.7,V(2,'#d8cfc6','#8a7468',{k:8,shape:0,h:7.2})],[1008.9,1257,V(1,'#b8b0a4','#6f4a3a',{shape:2})],
 [1001.7,1277,V(2,'#c6bca8','#8d8d8b',{h:6.4})],[1005.6,1302.3,V(2,'#c9bda6','#7d4a3c',{h:6.4})],[999.9,1322,V(1,'#cfc9bd','#6d5a50',{shape:2})],[993.9,1334.4,V(1,'#e2dfd6','#8b8580',{shape:2})],[987,1359.8,V(1,'#cfcac0','#777673',{shape:2})],[998.1,1361.7,V(1,'#d3c8b2','#828282',{shape:2})],
 // the corner of Bekkhozhin: a new house in cream stone, the tower block behind it is grey and white
 [982.1,1387.6,{lv:3,kind:4,k:10,sd:.25,wall:'#d9ccb8',h:11.6,shape:0}],[1000,1430,{lv:11,kind:3,k:11,sd:.8,wall:'#d5d3cd',h:35.8,shape:0}],
 // ---- the west side
 [979.9,325.6,V(1,'#d5c29c','#8a7468',{shape:0})],[925,330,{lv:5,kind:4,k:10,sd:.3,wall:'#d9c49c',h:18,shape:0}],[971.1,366.7,{lv:2,kind:4,k:8,sd:.4,wall:'#d9cdb4',h:7.4,shape:1,roof:'#a04a40'}],[963.4,395.9,V(2,'#dcd2bf','#6d5a50',{h:7.6})],[978.5,416.3,V(2,'#b99a68','#a7a49c',{shape:2,h:6.4,k:8})],[980.1,445.5,{lv:2,kind:4,k:8,sd:.5,wall:'#d5cdba',h:6.4,shape:2,roof:'#8f8f8d'}],
 [990.2,492.5,V(1,'#dcd8cf','#8b8478',{shape:2,h:4.6})],[980.6,515.8,V(2,'#dad7d0','#6d5a50',{h:7})],[999,514.3,V(1,'#3f5f92','#5d5652',{shape:0,h:3.2,k:15})],[986.6,530,V(1,'#8a5a48','#5a4038',{shape:2})],[982.7,562,V(1,'#cdc6b8','#828282',{shape:2})],[993.5,581.9,V(2,'#cfc2a8','#7b7874')],[995,595.3,V(2,'#c8b79c','#6f4a3a')],[1000,612.7,V(2,'#c4b49c','#7b7874')],
 [989.6,632.8,{lv:3,kind:4,k:12,sd:.4,wall:'#a48f7a',h:10.5,shape:1,roof:'#5b4a42'}],[998.9,655.4,V(1,'#cfc9bd','#828282')],[1001.8,671.4,V(2,'#dcd4c4','#7b7874',{h:7})],[1001.6,688.2,V(2,'#c9c2b4','#3d3b3c',{h:8.4,k:8})],[993.8,717.2,V(1,'#a8977f','#5a4038',{shape:2})],[1012.8,735.9,V(2,'#c4b49c','#6b4a3c',{h:6.4})],
 // the white cafe with a gable, green yards, the glass front on Kabanbay batyr
 [1009.6,766.6,{lv:1,kind:1,k:8,sd:.5,wall:'#e6e4de',h:5.2,shape:2,roof:'#6e6e70'}],[1016.1,784.6,V(1,'#c9bda6','#7a3f30')],[1012.6,801.8,V(2,'#cdc0a8','#7b7874')],[1017.8,827,{lv:2,kind:4,k:5,sd:.4,wall:'#7fa6bd',h:8.2,shape:0}],
 // after the crossing: brown boards under a burgundy roof storey
 [1024,855.8,{lv:2,kind:1,k:8,sd:.5,wall:'#7c4a34',h:4,shape:0,roof:'#4a2030'}],[1002.3,861.9,{lv:2,kind:1,k:8,sd:.5,wall:'#7c4a34',h:7.4,shape:0,roof:'#4a2030'}],[1018.7,881.7,V(1,'#a79c8c','#777673',{shape:2})],[1022.6,904.1,V(2,'#c3bbac','#6f6a66')],[1008.9,919.5,V(2,'#bcb5a7','#6f6a66')],
 [1023.4,938.2,{lv:3,kind:4,k:10,sd:.6,wall:'#a39b90',h:10.5,shape:0}],[1022.6,960,V(1,'#d9d4c9','#7d3a35',{h:4.6})],[1024.1,982.8,V(1,'#cfc3ab','#4a5a4c')],[1022.6,996,V(1,'#a8584a','#3f7d80')],[1020.3,1013.2,V(1,'#b8674f','#7a3f30')],[1021.3,1024.4,V(1,'#c9bda6','#7b7874')],[1031.7,1044.5,V(1,'#cfcabf','#8f8f8d')],[1019.7,1064.2,V(1,'#c8bca6','#828282',{shape:2})],
 [1012.2,1089.8,V(1,'#c2a88a','#b04a42',{shape:1})],[997.1,1112.8,V(2,'#cdb18a','#7a5a4a',{k:10,h:6.8})],[994.1,1129.8,V(1,'#d3cfc4','#a9b0a4')],[995.4,1149,V(1,'#c9bda6','#828282')],[990.6,1164.1,V(1,'#b8a184','#7b7874')],[989.8,1191.5,V(2,'#d8c79e','#7a5a4a')],[983,1216.7,V(2,'#e3e2de','#7b7874',{shape:2,h:6.6})],[974.6,1245.9,V(2,'#cfc3ab','#6f4a3a')],[972.4,1260.5,V(1,'#c9bda6','#828282')],
 [969.3,1290.5,V(1,'#b9b2a5','#6b5549',{shape:2})],[970.4,1309.5,V(1,'#a88a74','#6f4a3a',{shape:2})],[966.3,1325.6,V(1,'#c4b49c','#a5764a',{shape:2})],[949.6,1354.9,V(1,'#c9bda6','#828282')],
 // the long low house in grey plaster with sky-blue window frames, one of the oldest here
 [960.5,1379,V(1,'#8b8379','#8a7f74',{h:4,k:8})]];
/** buildings the map does not have: the grey shed behind the corner shop, the shop under a green tiled roof, the blue barn with a rusty roof */
const box=(z0,z1,o0,o1)=>flat([at(z0,o0),at(z0,o1),at(z1,o1),at(z1,o0)]);
export const build=[{ring:box(861.5,875.5,-17,-9.6),kind:7,lv:1,h:4.6,k:15,sd:.2,wall:'#a9aeb0',shape:0},{...SHOP(1,'#d8ccb2'),k:8,h:3.2,ring:box(983,993,-12.6,-5.6),shape:1,roof:'#33493f'},{ring:box(1409.5,1419,-12.6,-5.8),kind:0,lv:1,h:4,k:15,sd:.2,wall:'#2f6aa8',shape:2,roof:'#b5653c'}];

// ---------------------------------------------------------------- fences: from z to z, how far from the middle, what (sheet, brick, wood, panel, slate, gate, vine, bars), colour, height, plinth.
// The pavements of the map end 8.5 m from the middle as far as z 940, so the fences stand behind them; further up there are none
const W=-9.3,E=9.3,UW=-4.6,UE=4.7,GREEN=C('#1f9a78'),RED=C('#7c2f2a'),GREY=C('#b9bdbc'),PINK=C('#a98078'),BROWN=C('#8a6c60'),BLUE=C('#2d66a4'),BLACK=C('#2a2b2d'),STONE=C('#a89c88'),BLOCK=C('#aba69c');
const FR=[
 // ---- west
 [357.5,361.5,W,'brick',BROWN,2],[362,368.5,W,'gate',GREEN,2.5],[368.5,385.5,W,'sheet',GREEN,2.35],[385.5,391,W,'sheet',C('#8d9294'),2.2],[391,398,W,'bars',BLACK,2.1],[398,405.5,W,'gate',C('#3a3c3f'),2.1],[409,424,W,'slate',C('#9aa09a'),2],[424,433,W,'sheet',GREY,2],[435.5,455.5,W,'sheet',GREY,2],
 [482,487,W,'sheet',GREY,2.1],[498,507,W,'vine',0,2.6],[521.5,526.5,W,'gate',RED,2.4],[526.5,541,W,'sheet',RED,2.3],[541,546,W,'panel',GREY,2.1],[546,556,W,'sheet',GREY,2.1],[558.5,563,W,'gate',C('#4a5552'),2.2],[563,577,W,'sheet',GREY,2.2],[577,601,W,'vine',0,2.5],[601,612.5,W,'sheet',GREY,2.1],
 [630,647,W,'sheet',GREY,2],[649.5,653.5,W,'bars',BLACK,2],[653.5,663,W,'sheet',C('#9ea4a4'),2.2],[663,679,W,'sheet',GREY,2.1],[709,720,W,'sheet',C('#53585b'),2.1],[721.5,726,W,'gate',C('#d8d8d4'),2.1],[726,732,W,'sheet',C('#d8d8d4'),2.1],[732,750,W,'vine',0,2.6],[772,781,W,'sheet',GREY,2],
 [876,879.5,W,'brick',STONE,2.4],[879.5,884,W,'bars',BLACK,2.2],[884,893,W,'panel',STONE,2.1],[893,901,W,'panel',C('#8d7a68'),2.1],[912,917.5,W,'gate',C('#8fa3b3'),2.3],[917.5,927,W,'brick',C('#8d7a68'),2.3],[948,962,-7.4,'panel',C('#857a6e'),2.3],
 [974.5,982,-6,'sheet',C('#2f5a45'),2.4],[994.5,999.5,-6,'brick',C('#9c4a3a'),2.2],[1001.5,1006,-6,'gate',C('#2b6f7c'),2.3],[1006,1011,-6,'gate',BLACK,2.2],[1011,1031,-6,'louvre',C('#4a4d50'),1.9],[1035,1043,-5.6,'brick',STONE,2],[1045,1049.5,-6,'gate',GREY,2.3],[1049.5,1062,-5.4,'sheet',C('#d5d6d2'),1.9],
 [1062,1076,-5.4,'vine',0,2.4],[1077.5,1096,UW,'woven',C('#7d6a50'),2],[1099,1106,UW,'vine',0,1.8],[1106,1122,UW,'bars',BLACK,2],[1125.5,1134,UW,'sheet',C('#7f8c84'),2.1],[1136,1158,UW,'vine',0,2.7],[1160,1177,UW,'sheet',C('#3a77b0'),2],[1178.5,1183,UW,'gate',C('#6d7a80'),2.3],
 [1206,1212.5,UW,'panel',BLOCK,2.3],[1214.5,1219,UW,'gate',C('#4d6d80'),2.3],[1219,1241,UW,'panel',BLOCK,2.3],[1241,1253,UW,'sheet',C('#c9ccc9'),2.4],[1253,1270,UW,'vine',0,2.8],[1271,1284,UW,'panel',C('#d9d8d2'),2.2],[1285.5,1290,UW,'gate',BLACK,2.3],[1290,1300,UW,'panel',C('#9a938a'),2.3],
 [1300,1312,UW,'brick',C('#6d4a3c'),2.3],[1314,1318,UW,'gate',C('#5a3f38'),2.2],[1318,1343,UW,'vine',0,3],[1343,1359,UW,'vine',0,2.7],[1387.5,1408.5,UW,'sheet',BLUE,2.1],[1420,1424,UW,'sheet',BLUE,2.1],
 // ---- east
 [331.5,342,E,'brick',C('#7a6156'),2.4],[344.5,349.5,E,'gate',BLACK,2.4],[349.5,362,E,'forged',STONE,2.2],[363.5,381,E,'posts',C('#74584e'),2.3],[383,391,E,'gate',C('#4d3630'),2.5],[391,396.5,E,'brick',C('#6d4f48'),2.5],[419,428,E,'wood',C('#5a4a3c'),1.7],[440,451,E,'sheet',GREY,2.1],
 [483,494.5,E,'vine',0,1.9],[509.5,515,E,'brick',C('#a08a78'),2.2],[517,521.5,E,'gate',BLACK,2.3],[521.5,545,E,'brick',PINK,2.3],[546.5,566,E,'brick',PINK,2.4],[568,584,E,'wood',C('#4f4438'),1.8],[586,590.5,E,'gate',C('#cfd0cc'),2.3],[590.5,600,E,'panel',STONE,2.1],[600,611,E,'brick',C('#8f8074'),2.4],[613,618,E,'gate',BLACK,2.5],[618,622,E,'brick',C('#8f8074'),2.4],
 [644,652,E,'brick',C('#8d6a5a'),2.3],[654,662,E,'wood',C('#4f4438'),1.8],[663.5,680,E,'wood',C('#54483c'),1.8],[682,697,E,'sheet',C('#5a4a42'),2],[699,712,E,'vine',0,2],[849,862,E,'sheet',C('#ccd5dc'),2.1],[863.5,867,E,'gate',C('#5a2f2c'),2],[867,880.5,E,'panel',C('#cf9c98'),2],
 // the coloured slabs of the kindergarten, then white ones without a gap as far as Chernyakhovsky
 [882,936.5,E,'colour',0,1.65],[948.5,976,7.6,'colour',0,1.65],[976,1022,7.6,'slab',C('#dedcd6'),2.1],[1022,1049,7.4,'slab',C('#dedcd6'),2.1],[1377,1380,UE,'sheet',C('#4a342e'),2],
 [1067,1072,UE,'vine',0,2.3],[1072,1094,UE,'sheet',C('#4f3a38'),2.1],[1094,1102,UE,'sheet',C('#3a72ad'),2.1],[1103.5,1116.5,UE,'brick',PINK,2.4],[1134,1152,UE,'brick',PINK,2.6],[1154,1158.5,UE,'gate',C('#6d5a50'),2.3],[1158.5,1180,UE,'sheet',C('#c3c8c8'),2.1],[1182,1198,UE,'panel',BLOCK,1.6],[1200,1205,UE,'gate',C('#cfd0cc'),2.2],[1205,1213,UE,'panel',C('#b7aea2'),2.3],
 [1214.5,1219,UE,'gate',BLACK,2.4],[1219,1223.6,UE,'panel',C('#b0a595'),2.4],[1227.6,1236,UE,'panel',C('#b0a595'),2.4],[1238,1242.5,UE,'gate',C('#d5d5d0'),2.4],[1242.5,1254,UE,'panel',BLOCK,2.4],[1255.5,1260,UE,'gate',C('#c9c9c4'),2.4],[1260,1284,UE,'panel',C('#9c9a92'),2.4],[1296,1304,UE,'panel',C('#8f8a80'),2.3],[1305.5,1310,UE,'garage',C('#d9d9d4'),2.5],[1310,1316,UE,'sheet',C('#8f9698'),2.2],
 [1317,1321.5,UE,'garage',C('#d9d9d4'),2.5],[1321.5,1325,UE,'gate',C('#8d979b'),2.4],[1325,1332,UE,'sheet',C('#a9bcc4'),2],[1333.5,1338,UE,'bars',BLACK,2],[1340,1351,UE,'sheet',GREY,2]];
/** collisions: kind 5 = drawn elsewhere, here by draw() below */
export const fences=FR.map(([z0,z1,o,,,h])=>({kind:5,h,P:[at(z0,o),at(z1,o)].map(p=>p.map(v=>+v.toFixed(2)))})).concat([
 // the bars round the kindergarten from the map, without the part that ran over the pavement and the asphalt
 {kind:0,h:1.8,P:[[1051.5,881.6],[1120.5,877.8],[1206,881],[1204.8,900.5],[1220,917.3]]},{kind:0,h:1.8,P:[[1049.8,1051.9],[1056,1060],[1074.6,1064.6],[1137,1075.8],[1152.4,1082.6],[1176.4,1030],[1179,1024]]}]);

/** trees, lamps and the old fence of the map make room: the parking before the restaurant, the front of the block, the shed, the wall of the kindergarten, whose line ran over the asphalt */
const ring=(z0,z1,o0,o1)=>[at(z0,o0),at(z0,o1),at(z1,o1),at(z1,o0)];
export const clear=[ring(312,357,-22,-3.5),ring(740,800,3.5,12),ring(612,629,-13,-3.5),ring(752,770,-14,-3.5),ring(859,877,-18,-8),ring(806,831,-9.4,-3.5),ring(848,858,-9.4,-3.5),ring(880,1060,3.5,13),ring(873,876,8.5,11),...[[1120.5,877.8],[1137.3,1077.1]].map(([x,z])=>[[x-1,z-1],[x+1,z-1],[x+1,z+1],[x-1,z+1]])];
/** pavement on the side of the kindergarten, forecourts of the shops and of the block, yards where cars stand */
export const ground=[[2,ring(946,1056,3.6,5.6)],[2,ring(744,799,3.7,9.6)],[2,ring(315,342,-13.2,-6)],[0,ring(330.5,342,-16.8,-13.3)],[2,ring(613,629,-9.8,-6)],[2,ring(983,993.5,-5.6,-3.6)],[2,ring(1397,1424,3.6,5.6)]];

const s='street',e='elm',o='oak',w='birch',T=(z,d,h,k)=>[...at(z,d).map(v=>+v.toFixed(1)),h,k];
export const trees=[
 // blue spruces before the restaurant and at the pink wall
 ...[[314,11],[318,12.5],[332,12],[335.5,10],[339.5,11.5],[354.5,9.5]].map(([z,h])=>T(z,-14.9,h,3)),...[[514,14],[518.5,12.5],[526,13.5],[532,12]].map(([z,h])=>T(z,12.4,h,3)),T(551,12.6,9,2),T(609,12.8,9,2),
 // poplars and old elms: the giants at Bogenbay batyr, the row before the white wall
 T(447,12.4,17,1),T(481,12.4,19,s),T(484.5,-11.2,20,1),T(500.5,-11.6,18,1),T(560,12.8,21,1),T(570.5,12.6,20,1),T(664,12.6,18,1),T(672,12.5,15,s),T(686,12.4,14,s),T(601,-12.6,14,s),T(588,-12.4,11,e),T(646,-12.6,15,s),T(655,-12.8,14,e),T(669,-12.6,12,o),T(714,-12.8,13,e),T(742,-12.6,16,s),T(778,-12.4,14,e),T(790,-12.6,15,s),
 T(886,12.6,14,s),T(893,12.8,13,e),T(904,12.4,12,s),T(919,12.6,11,e),T(931,12.7,13,s),T(954,10.6,10,e),T(962,10.8,12,s),T(971,10.5,11,o),T(983,10.6,13,s),T(992,10.4,14,e),T(1001,10.6,13,s),T(1011,10.3,15,s),T(1020,10.4,14,e),T(1031,10.2,14,s),T(1037.5,10.2,15,s),T(1043.5,10,13,e),
 T(975.5,-12,17,1),T(900,-12.8,9,e),
 // the narrow part: fruit trees and elms over the fences
 T(1075,7.6,13,s),T(1099,7.4,9,e),T(1068,-8,8,o),T(1101,-7.4,7,w),T(1142,-7.6,10,e),T(1156.5,-7.4,9,o),T(1171.5,-7.2,11,e),T(1177.5,-7.4,10,e),T(1163,8,8,e),T(1184,8,9,e),T(1200,8,9,w),T(1209.5,7.8,15,s),T(1243,7.8,14,s),T(1250,-7.6,11,e),T(1257,-7.4,12,s),T(1266,-7.6,10,e),
 T(1266,7.6,8,e),T(1324,-7.4,10,e),T(1334,-7.6,11,o),T(1344,-7.4,10,e),T(1353,-7.4,11,e),T(1346,8,12,e),T(1352.5,8.2,11,s),
 // clipped junipers on the corner of Bekkhozhin, the pyramid poplar beyond the blue fence
 ...[1381.4,1389.4,1391.8,1394.2,1396.6].map((z,i)=>T(z,4.5,1.7+i%3*.2,4)),T(1398,7,14,s),T(1407,7.2,15,s),T(1425,-8,20,1)];
const L=(z,d)=>[...at(z,d).map(v=>+v.toFixed(1)),d>0?Math.PI:0,1];
export const lamps=[L(330,-5.5),L(749,-5.5),L(782,-5.5),L(622,-5.5),L(812,-5.5),L(958,-5.3),L(1002,-5.2),L(1040,-5),L(1078,-4.6),L(1118,-4.4),L(1174,4.6),L(1212,4.6),L(1262,4.6),L(1301,4.6),L(1345,4.6)];
export const cars=[[316.4],[319.6],[331.8],[335],[338.2]].map(([z])=>[...at(z,-11).map(v=>+v.toFixed(2)),.94,.34]).concat([[749],[755.5],[762],[768.5],[776],[783]].map(([z])=>[...at(z,6.2).map(v=>+v.toFixed(2)),.05,.999]));

// ---------------------------------------------------------------- the picture
const GAS=[.62,.42,.04],CONC=[.42,.41,.385],POLE=[.4,.39,.37],STEEL=[.13,.14,.14],SLABS=[C('#a9b9cf'),C('#a8323a'),C('#e8e4d2'),C('#b9c4d6'),C('#e6dfb4'),C('#a8323a')];
/** the gas pipe on its posts: points [z, distance, height]; it steps over the gates */
const PIPES=[[[882,-9.3,2.4],[884.5,-9.3,4.6],[897,-9.3,4.6],[909,-9.3,4.6],[921,-9.3,4.6],[930,-5.4,4.9],[941,-5.4,4.9],[951,-5.4,4.9],[963,-6.4,4.8],[974,-5,4.8],[987,-5,4.9],[999,-5,4.8],[1012,-5,4.8],[1023,-5,4.8],[1037,-5,4.8],[1050,-4.9,4.7],[1063,-4.7,4.7],[1076,-4.7,4.6],[1088,-4.6,4.6],[1100,-4.4,4.6],[1112,-4.4,5],[1123.5,-4.4,5],[1136,-4.4,4.4],[1149,-4.4,4.4],[1161,-4.4,4.4],[1174,-4.4,4.4],[1187,-4.4,4.4],[1196,-4.4,4.8],[1206,-4.4,4.8],[1218,-4.4,4.4],[1231,-4.4,4.4],[1243,-4.4,4.2]],
 [[1272,-4.4,3.1],[1284,-4.4,3.1],[1285,-4.4,4.4],[1298,-4.4,4.4],[1299,-4.4,3.1],[1312,-4.4,3.1]],[[739,10.4,3.9],[751,10.6,3.9],[763,10.8,3.9],[776,11,3.9],[787,11.1,3.5],[788,11.1,4.6],[800,11.1,4.6]]];
/** pipes over the street: z, on the west, on the east, height, colour */
const OVER=[[891,-9.4,9.4,5.2,[.2,.16,.09]],[1352,-4.5,4.7,5.4,GAS]];
/** poles with wires, concrete ones on the west as far as Chernyakhovsky, then they change sides. true = with a strut */
const POLES=[[[329,-5.5],[358,-5.5],[388,-5.5],[418,-5.5],[449,-5.5,1],[489,-5.5,1],[519,-5.5],[549,-5.5],[579,-5.5],[609,-5.5],[640,-5.5],[671,-5.5],[708,-5.5],[738,-5.5],[769,-5.5],[798,-5.5],[820,-5.5,1],[852,-5.5,1],[882,-5.5],[911,-5.5],[935,-5.5,1],[964,-5.3],[994,-5.3],[1026,-5.3,1],[1057,-4.6],[1086,-4.5],[1115,-4.4]],[[1115,-4.4],[1147,4.6],[1176,4.6],[1208,4.6],[1239,4.6],[1268,4.6],[1296,4.6],[1326,4.6],[1357,4.6],[1386,-4.6],[1415,-4.6]]];
export function draw(kit){const{S,X,Z,T:tile,here,y,box:B,rod,wire,hash}=kit,post=(x,z,r)=>(tile.posts??=[]).push({x,z,r,k:'post'}),loc=(p,h)=>[p[0]-X,y(p[0],p[1])+h,p[1]-Z];
 /** a wall in level pieces: each stands a step higher than the last, as the street climbs; under it a plinth down to the ground */
 const KIND={sheet:BIT.sheet,brick:BIT.brick,wood:BIT.wood,panel:BIT.panel,slate:BIT.slate,gate:BIT.gate,garage:BIT.garage,vine:BIT.vine,posts:BIT.sheet};
 for(const[z0,z1,o,what,col,h]of FR){const a=at(z0,o),b=at(z1,o),L=Math.hypot(b[0]-a[0],b[1]-a[1]),one=what==='gate'||what==='garage',n=one?1:Math.max(1,Math.round(L/(what==='colour'||what==='slab'?2.7:what==='vine'?3:3.2))),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,g=o<0?1:-1,nx=tz*g,nz=-tx*g;/* n looks at the street */
  for(let i=0;i<n;i++){const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n],q=[a[0]+(b[0]-a[0])*(i+1)/n,a[1]+(b[1]-a[1])*(i+1)/n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(!here(...m))continue;
   const l=L/n,ya=y(...p),yb=y(...q),top=Math.max(ya,yb),low=Math.min(ya,yb),r=hash(...m,81),sd=hash(...a,82),x=m[0]-X,z=m[1]-Z,face=(c,k,w,hh,y0,seed=sd,back=true)=>{for(const f of back?[1,-1]:[1])sheet(S.bits,p[0]-X+nx*w*f,p[1]-Z+nz*w*f,q[0]-X+nx*w*f,q[1]-Z+nz*w*f,y0-.25,y0-.25,hh+.25,[nx*f,nz*f],c,k,seed)},
    plinth=(hh,d,c=CONC)=>B(S.trim,x,(low-.3+top+hh)/2,z,tx,tz,l+.01,top+hh-low+.3,d,c),pier=(u,c,w=.42,extra=.2)=>{const v=[m[0]+tx*u,m[1]+tz*u];B(S.trim,v[0]-X,(low-.3+top+h+extra)/2,v[1]-Z,tx,tz,w,top+h+extra-low+.3,w,c);B(S.trim,v[0]-X,top+h+extra+.05,v[1]-Z,tx,tz,w+.12,.1,w+.12,CONC,true)};
   if(what==='vine'){plinth(.12,.1,[.2,.19,.17]);for(const f of[1,-1])sheet(S.bits,p[0]-X+nx*.22*f,p[1]-Z+nz*.22*f,q[0]-X+nx*.22*f,q[1]-Z+nz*.22*f,low-.25,low-.25,h+.35+r*.5,[nx*f,nz*f],[.07+r*.03,.15+r*.04,.03],BIT.vine,r);B(S.trim,x,(low+top+h)/2-.1,z,tx,tz,l,h-.5,.36,[.035,.07,.018])}
   else if(what==='colour'||what==='slab'){/* slabs between posts: painted ones with a row of rings above, white ones with a relief */const c=what==='slab'?col.map(v=>v*(.86+.2*r)):SLABS[(i+(r<.25?1:0))%6];plinth(.1,.3);B(S.trim,x,top+.1+(h-.1)/2,z,tx,tz,l-.2,h-.1,.1,c,true);for(const k of what==='slab'?[.5,1,1.5]:[.55])for(const e of[-.32,0,.32])B(S.trim,x+tx*e*l+nx*.06,top+k,z+tz*e*l+nz*.06,tx,tz,l*.22,.3,.05,c.map(v=>v*.86),true);
    if(what==='colour')for(const e of[-.3,-.1,.1,.3])B(S.trim,x+tx*e*l+nx*.06,top+h-.24,z+tz*e*l+nz*.06,tx,tz,.26,.24,.05,[.16,.17,.16],true);B(S.trim,p[0]-X,top+h/2,p[1]-Z,tx,tz,.2,h+.5,.22,CONC)}
   else if(what==='bars'){plinth(.3,.3);for(const k of[.45,h-.12])rod(S.met,[p[0]-X,top+k,p[1]-Z],[q[0]-X,top+k,q[1]-Z],.03,col);const N=Math.round(l/.16);for(let k=0;k<=N;k++){const u=k/N;rod(S.met,[p[0]+(q[0]-p[0])*u-X,top+.3,p[1]+(q[1]-p[1])*u-Z],[p[0]+(q[0]-p[0])*u-X,top+h+(k%2?.08:0),p[1]+(q[1]-p[1])*u-Z],.014,col)}}
   else if(what==='louvre'||what==='woven'||what==='forged'){/* panels between stone posts */const c=what==='louvre'?[.55,.55,.53]:what==='woven'?C('#8f4a40'):col;plinth(.35,.3,what==='woven'?C('#8f4a40'):CONC);pier(-l/2,c);if(i===n-1)pier(l/2,c);if(what==='forged'){B(S.met,x,top+h*.55,z,tx,tz,l-.4,h*.8,.05,[.03,.032,.035],true);for(const k of[.35,.75])rod(S.met,[p[0]-X+nx*.05,top+h*k,p[1]-Z+nz*.05],[q[0]-X+nx*.05,top+h*k,q[1]-Z+nz*.05],.03,[.3,.23,.09])}
    else for(let k=.42;k<h-.05;k+=what==='woven'?.16:.2)B(S.met,x,top+k,z,tx,tz,l-.4,what==='woven'?.13:.15,.06,col.map(v=>v*(.75+.5*hash(m[0]+k*9,m[1],83))),true)}
   else{const thick=what==='brick'?.15:what==='panel'?.11:.025,k=KIND[what];plinth(what==='brick'||what==='panel'?.28:one?.02:.16,thick*2+.12);if(thick>.05){face(col,k,thick,h,top);B(S.trim,x,top+h+.04,z,tx,tz,l+.02,.08,thick*2+.14,CONC,true);for(const u of[-1,1])B(S.trim,x+tx*u*(l/2-.02),top+h/2,z+tz*u*(l/2-.02),tx,tz,.04,h,thick*2,col)}
    else face(col.map(v=>v*(.92+.16*r)),k,thick,h,top,one?r:sd);if(what==='posts'||one){pier(-l/2,what==='posts'?C('#7a5c50'):[.2,.2,.2],what==='posts'?.42:.14,.15);if(one||i===n-1)pier(l/2,what==='posts'?C('#7a5c50'):[.2,.2,.2],what==='posts'?.42:.14,.15)}}}}
 // ---- yellow gas pipes
 for(const P of PIPES)for(let i=0;i<P.length;i++){const a=P[i],p=at(a[0],a[1]),n=P[i+1];if(!here(...p))continue;const A=loc(p,0);rod(S.met,[A[0],A[1]-.2,A[2]],loc(p,a[2]),.055,i?STEEL:GAS);post(A[0],A[2],.12);if(n)rod(S.met,loc(p,a[2]),loc(at(n[0],n[1]),n[2]),.085,GAS)}
 for(const[z,o0,o1,h,c]of OVER){const p=at(z,o0),q=at(z,o1);if(!here(...p))continue;const top=Math.max(y(...p),y(...q))+h;for(const v of[p,q]){rod(S.met,loc(v,-.2),[v[0]-X,top,v[1]-Z],.08,c);post(v[0]-X,v[1]-Z,.14)}rod(S.met,[p[0]-X,top,p[1]-Z],[q[0]-X,top,q[1]-Z],.09,c)}
 // ---- concrete poles, their struts, five wires
 for(const P of POLES)P.forEach(([z,o,strut],i)=>{const p=at(z,o),n=P[i+1],H=8.4;if(!here(...p))return;const A=loc(p,0),q=at(z+1,o),tx=q[0]-p[0],tz=q[1]-p[1],l=Math.hypot(tx,tz),ux=tx/l,uz=tz/l;if(i||P===POLES[0]){B(S.trim,A[0],A[1]+H/2-.1,A[2],ux,uz,.22,H+.2,.2,POLE);B(S.trim,A[0],A[1]+.6,A[2],ux,uz,.34,1.4,.32,CONC);post(A[0],A[2],.2);for(const k of[7.6,8.1])B(S.met,A[0],A[1]+k,A[2],-uz,ux,1.3,.08,.08,STEEL);
   if(strut){const b=at(z+2.6,o);rod(S.trim,loc(b,-.2),loc(p,6.9),.11,POLE);post(b[0]-X,b[1]-Z,.2)}}
  if(n){const b=at(n[0],n[1]);for(const[d,h]of[[-.55,8.2],[0,8.2],[.55,8.2],[-.5,7.7],[.5,7.7]])wire([A[0]-uz*d,A[1]+h,A[2]+ux*d],[b[0]-uz*d-X,y(...b)+h,b[1]+ux*d-Z],.55,.1,.13,4)}});
 const slab=(z0,z1,o,h,l,hh,d,c,mat=S.trim)=>{const a=at(z0,o),b=at(z1,o),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(here(x,z))B(mat,x-X,y(x,z)+h,z-Z,(b[0]-a[0])/L,(b[1]-a[1])/L,L*l,hh,d,c,true)};
 // ---- the porch of the restaurant: two pairs of stone columns under a heavy cornice over the way into the yard
 {const c=C('#d8bd8c');for(const z of[343,351.5])for(const o of[-9.4,-12.6]){slab(z-.45,z+.45,o,2.3,1,4.9,.9,c);slab(z-.6,z+.6,o,.4,1,.9,1.2,c.map(v=>v*.85));const p=at(z,o);if(here(...p))post(p[0]-X,p[1]-Z,.6)}slab(341.8,352.7,-11,5,1,.7,5.2,c);slab(341.3,353.2,-11,5.5,1,.35,6.2,c.map(v=>v*1.1));slab(343,351.5,-11,5.95,.8,.6,3.6,c.map(v=>v*.9))}
 // ---- the red fence under a tin roof; the shop of brick posts and glass with a blue sign
 for(const z of[522,527,532,537,541]){const p=at(z,-9.7);if(here(...p)){rod(S.met,loc(p,0),loc(p,3.6),.05,RED);}}slab(521,542,-11,3.7,1,.07,3.6,[.09,.08,.075],S.met);
 {const c=C('#b4532f');for(let i=0;i<5;i++){const z=615+i*3.3;slab(z-.25,z+.25,-10,1.5,1,3.2,.5,c);if(i<4)slab(z+.25,z+3.05,-10.3,1.5,1,2.8,.12,[.035,.04,.045],S.met)}slab(614.6,628.6,-9.8,3.2,1,.35,2.4,[.1,.075,.06]);slab(617.5,625.5,-8.8,3.85,1,.75,.12,[.02,.09,.34],S.met)}
 // ---- the block: white floor slabs between the brick, a pale ground floor of shops, a storey set back on the roof
 const R=[[1045.8,794.7],[1041.2,745.1],[1067,742.8],[1071.7,792.3]],mid=[1056.4,768.7];if(here(...mid)){const Y=y(1043.5,770);R.forEach((a,i)=>{const b=R[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,m=[(a[0]+b[0])/2,(a[1]+b[1])/2],s=Math.sign((m[0]-mid[0])*-tz+(m[1]-mid[1])*tx),q=(u,h,o,l,hh,d,c,k=S.trim)=>B(k,m[0]+tx*u-tz*s*o-X,Y+h,m[1]+tz*u+tx*s*o-Z,tx,tz,l,hh,d,c,true),white=C('#e6e3dc');
   for(let k=0;k<9;k++)q(0,4.1+k*3.1,.16,L+.7,.5,.5,white);q(0,2.1,.1,L+.2,3.6,.25,C('#b79f86'));const n=Math.floor(L/5);if(i===0||i===1)for(let k=0;k<n;k++)q((k+.5)*L/n-L/2,1.75,.26,L/n-1.3,2.6,.08,[.035,.04,.045],S.met);if(i===0)for(const[u,l,c]of[[-15,5,[.03,.03,.035]],[2,4,[.03,.22,.1]],[14,5,[.3,.03,.03]]])q(u,3.35,.34,l,.6,.12,c,S.met)});
  const tx=.0924,tz=.9957;B(S.trim,mid[0]-X,Y+31,mid[1]-Z,tx,tz,40,2.9,18,C('#d6d1c8'));for(let k=-3;k<4;k++)B(S.met,mid[0]+tx*k*5.4-tz*9.05-X,Y+31,mid[1]+tz*k*5.4+tx*9.05-Z,tx,tz,2.6,1.6,.08,[.05,.06,.07]);B(S.trim,mid[0]-X,Y+33.4,mid[1]-Z,tx,tz,14,2,10,C('#c9c4bb'))}
 // ---- the burgundy storey over the brown corner shop, its blue foot
 slab(851.6,859.6,-14.6,5.4,1,2.9,9.8,C('#4f2136'));slab(853.5,858,-9.6,5.2,1,1.5,.12,[.05,.075,.095],S.met);slab(852.4,859,-9.75,.45,1,.95,.14,C('#3f8fc0'));
 // ---- the white gable of the cafe, sign boards of the shops
 {const p=[1016.6,765.6];if(here(...p))B(S.met,p[0]+.35-X,y(...p)+3.3,p[1]-Z,.1,.995,5,.7,.1,[.03,.03,.033],true)}slab(985,990,-5.4,2.75,1,.55,.1,C('#d9b13a'),S.met);slab(989.5,992,-5.45,1.5,1,1.3,.08,[.04,.045,.05],S.met);
 // ---- house 75: an outside stair of wood and steel up to the first floor
 {const c=C('#6f4a38');for(let k=0;k<14;k++)slab(1110+k*.42,1110.42+k*.42,-6.1,3-k*.21,1,.07,1.1,c);slab(1105.5,1110,-6.1,3.05,1,.12,1.2,c);for(const o of[-5.55]){const a=at(1110,o),b=at(1115.9,o),d=at(1105.5,o);if(here(...a)){for(const h of[.95,.5]){rod(S.met,loc(a,3+h),loc(b,.2+h),.03,c);rod(S.met,loc(d,3+h),loc(a,3+h),.03,c)}for(let k=0;k<=6;k++)rod(S.met,loc(at(1110+k*.98,o),3-k*.47),loc(at(1110+k*.98,o),3.95-k*.47),.02,c);for(const v of[a,d])rod(S.met,loc(v,0),loc(v,3.05),.05,c)}}}
 // ---- the grey house on Bekkhozhin: sky-blue frames round white windows, a plinth, blocks and a slab of concrete before it
 {const P=[966.2,1384.7],Q=[967.4,1374.8],sky=C('#4a9fd0'),l=Math.hypot(Q[0]-P[0],Q[1]-P[1]),tx=(Q[0]-P[0])/l,tz=(Q[1]-P[1])/l;if(here(966.8,1379.8)){const Y=Math.max(y(...P),y(...Q))+.25;for(let i=0;i<4;i++){const u=(i+.5)*l/4,x=P[0]+tx*u+.06-X,z=P[1]+tz*u-Z;B(S.trim,x,Y+1.75,z,tx,tz,1.35,1.95,.1,sky,true);B(S.met,x+.05,Y+1.75,z,tx,tz,1.05,1.65,.08,[.06,.07,.08],true);for(const e of[-.5,0,.5])B(S.trim,x+.1,Y+1.75,z+e*1,tx,tz,.07,1.65,.05,[.62,.63,.62],true);B(S.trim,x+.1,Y+2.1,z,tx,tz,1.05,.07,.05,[.62,.63,.62],true)}
   B(S.trim,966.9-X,Y-.35,1379.75-Z,tx,tz,l+.2,1,.34,C('#7d766d'))}for(const[z,ll,h]of[[1376,1.5,.42],[1378.5,1.1,.34],[1380.6,1.6,.4],[1383.2,1.2,.32]])slab(z,z+ll,-5.1,h/2,1,h,.55,CONC)}
 // ---- slabs of an old ditch left at the kerb before house 56
 slab(494,497.5,-5.6,.3,1,.6,1.5,[.36,.35,.32]);slab(494.2,498,-5.5,.68,1,.16,1.7,[.4,.39,.36])}
