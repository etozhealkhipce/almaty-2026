// Zone opera: Kabanbai Batyr street from Seifullin avenue east to Abylai Khan, 700 m. Outlines and addresses come from OpenStreetMap, storeys too unless the photographs show another number; looks come from pictures that were only looked at:
// KartaView drives 4812409 of March, 6315609 and 6350153 of November, 6510489 of December 2022; the museum after govibester.com, the gastronom after archcode.kz, the school after Tengrinews of October 2024. The corner houses of Zheltoksan were being renewed in November 2026 and still have
// the look of 2022: no picture of the finished work was found. Number 126 behind a green net and the houses the trees hide are not listed. Format: README.md here.
import {SHOP} from './kit.js';import {PALE,WHITE,STEEL,DARK,walls,shops,trolley} from './opera-kit.js';
const OFFICE=(lv,wall,h,o)=>({lv,kind:4,k:0,sd:.5,wall,h,shape:1,roof:'#6a655e',...o});
export const houses=[
 // the north side from Seifullin: hotel Rixos, behind the park the police with a colonnade and the tall pale block, the beige house with shops at Zheltoksan, the bakery before the end wall of number 89
 [-1501,1031,{lv:8,kind:4,k:1,sd:.5,wall:'#e6dcc4',h:28,shape:1,roof:'#8a8f8c'}],[-1292,1017,OFFICE(3,'#cabfa6',12.6)],[-1250,1042,OFFICE(3,'#cabfa6',12.6)],[-1155,1033,OFFICE(5,'#d8cdb7',18.4)],[-1178,1038,OFFICE(5,'#d8cdb7',18.4)],[-1099,1025,{lv:4,kind:3,k:1,sd:.5,wall:'#d3c49c',h:13.6,shape:1,roof:'#5a4c44'}],[-1016,1018,SHOP(1,'#77726b',{h:4.2})],
 // the south side: the long house with mustard balconies, the wooden museum of the city (one storey, the map says four), the grey house with karaoke, school 25, the grey house with bays (the map says two storeys), the cream house with shops
 [-1515,1132,{lv:8,kind:4,k:0,sd:.5,wall:'#ad9a83',h:26.3,shape:0}],[-1388,1112,{lv:1,kind:4,k:8,sd:.5,wall:'#e0b765',h:5.3,shape:1,roof:'#8a4c55'}],[-1340,1120,OFFICE(3,'#b5ad9f',12.4,{shape:0})],[-1282,1150,{lv:3,kind:8,k:0,sd:.5,wall:'#e0643e',h:11.4,shape:1,roof:'#7d6a62'}],
 [-1131,1094,{lv:6,kind:4,k:0,sd:.5,wall:'#a89e90',h:21.5,shape:0}],[-1075,1082,{lv:3,kind:3,k:1,sd:.5,wall:'#d3c29a',h:11.8,shape:1,roof:'#6b5a4c'}],
 // the roof of the gallery round the gastronom
 [-960,1053.5,{lv:1,kind:4,k:4,sd:.5,wall:'#b3a384',h:5.1,shape:0,pass:true}]];
/** the verges are planted anew below, by the pictures */
export const clear=[// under the canopy of the gastronom along Abylai Khan
 [[-925.5,1048],[-912.6,1057.6],[-909,1099.8],[-919.8,1100.4],[-923,1065],[-926,1053]],
 [[-1570.7,1094.1],[-1532.7,1090.2],[-1494.7,1086.3],[-1456.7,1082.4],[-1457.1,1078.1],[-1495.1,1082.1],[-1533.1,1085.9],[-1571.1,1089.8]],
 [[-1569.3,1107.4],[-1531.3,1103.6],[-1493.3,1099.7],[-1455.3,1095.7],[-1454.3,1105],[-1492.4,1108.9],[-1530.4,1112.8],[-1568.4,1116.7]],
 [[-1431.7,1079.8],[-1384.7,1074.9],[-1337.7,1070.1],[-1339.8,1048.9],[-1386.9,1053.7],[-1433.9,1058.6]],
 [[-1430.3,1093.1],[-1383.3,1088.2],[-1336.3,1083.4],[-1335.4,1093.2],[-1382.3,1098],[-1429.3,1102.9]],
 [[-1297.7,1066.2],[-1232.7,1059.8],[-1233.9,1047.1],[-1298.9,1053.5]],
 [[-1296.3,1079.6],[-1231.3,1073.2],[-1230.3,1083.4],[-1295.3,1089.8]],
 [[-1222.6,1058.9],[-1187.6,1055.5],[-1188.9,1042.8],[-1223.9,1046.1]],
 [[-1221.4,1072.2],[-1186.4,1068.9],[-1185.5,1078.1],[-1220.5,1081.5]],
 [[-1161.7,1053],[-1108.6,1047.8],[-1109.6,1037.6],[-1162.7,1042.7]],
 [[-1160.3,1066.3],[-1107.4,1061.2],[-1106.5,1070.4],[-1159.4,1075.6]],
 [[-1097.7,1046.8],[-1055.7,1042.6],[-1056.1,1038.3],[-1098.1,1042.5]],
 [[-1096.3,1060.1],[-1054.3,1055.9],[-1053.4,1065.2],[-1095.4,1069.4]],
 [[-1013.8,1038],[-971.3,1032.9],[-928.8,1027.7],[-930.2,1016.5],[-972.7,1021.6],[-1015.2,1026.8]],
 [[-1012.2,1051.3],[-969.7,1046.2],[-927.2,1041],[-926.7,1044.8],[-969.2,1049.9],[-1011.7,1055.1]]];
const e='elm',o='oak',s='street',w='birch';
/** old elms that lean over the street at the park, spruces before the museum and pines before the police, big oaks from the school to Zheltoksan. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kinds 2 and 3 are pine and spruce */
export const trees=[
 [-1572.4,1092.4,12.5,e],[-1571.7,1113.4,15.2,e],[-1561.9,1091.5,13.8,o],[-1545.3,1115.3,6,3],[-1543.7,1089.5,14.2,e],[-1536.4,1088.5,12.2,s],[-1530.5,1109.7,15.9,e],[-1529,1088,12.1,s],[-1525.4,1109.3,16.9,e],[-1522.6,1102.9,17,s],[-1517.4,1087.1,13,s],[-1513.5,1101.9,18.3,s],
 [-1501.4,1106.6,17.8,e],[-1490.1,1105.6,16.3,s],[-1490,1085.5,13.3,e],[-1482.2,1104.4,15.1,e],[-1473.1,1103.6,17.3,e],[-1464.7,1096.9,17.5,s],[-1460.2,1102.7,15.2,s],[-1454.2,1102,16.3,e],[-1434.4,1062.3,16.5,e],[-1432.3,1071.7,18.3,s],[-1432.1,1095.4,17.4,e],[-1432,1079.5,20.2,s],
 [-1426.9,1079.1,18.1,e],[-1424.2,1064.2,18.3,s],[-1422,1094.1,15.4,s],[-1421.9,1069.9,20.9,e],[-1414.8,1093.4,16.5,e],[-1413.9,1069.8,18,e],[-1413.5,1063.6,18.1,e],[-1405.7,1068.9,19.1,e],[-1405.6,1091.1,17.1,e],[-1403.2,1100.7,6.5,3],[-1400,1067.4,19,e],[-1399.2,1075.9,19.2,s],
 [-1397.5,1091.6,15.7,e],[-1397.2,1100,6,3],[-1392.3,1067.8,20,s],[-1391.6,1061.1,18.5,s],[-1390.7,1090.9,17.1,s],[-1385.2,1090.5,17.3,e],[-1382.1,1073.1,20.8,e],[-1379.6,1058.9,16.7,s],[-1377.5,1065.4,17.2,s],[-1376.2,1089.4,15.5,s],[-1375.2,1098,6,3],[-1369.9,1059.4,17.7,e],
 [-1369.2,1097.9,6.5,3],[-1368.2,1064.3,20.4,s],[-1366,1088.5,17.8,e],[-1364.4,1071,18.5,e],[-1361.6,1064.7,17.7,e],[-1360.2,1097.4,6,3],[-1357.7,1092,14.5,s],[-1357.2,1086,16.4,s],[-1356.1,1070.1,17.8,e],[-1353.5,1063.1,18.4,s],[-1351.8,1056.3,16.7,e],[-1349.4,1069.5,20.8,s],
 [-1348.9,1090.5,14.6,e],[-1344.6,1085.9,17.3,s],[-1343.1,1069,18.9,s],[-1341.6,1055.4,16,e],[-1339.1,1089.9,14.3,e],[-1301.1,1093.4,16,o],[-1296.8,1054.8,4.5,w],[-1294.7,1085.7,17,s],[-1285.8,1053.7,4.6,e],[-1285.7,1084.8,18,o],[-1284.1,1064.4,5.2,w],[-1282.1,1078.6,18.7,o],
 [-1275.7,1083.9,18,o],[-1272.7,1063.5,4.4,e],[-1267.1,1077.1,18.6,o],[-1265.7,1082.9,17.5,o],[-1262.7,1062.5,4.6,e],[-1255.7,1081.9,18,o],[-1250.2,1056,4.8,w],[-1244.7,1080.8,19,o],[-1240.8,1074.5,17.8,o],[-1237.7,1060,15,3],[-1235.7,1079.9,17,s],[-1231.2,1054.1,5,e],
 [-1222.7,1058.6,12,2],[-1220.9,1073.9,16.2,e],[-1215.2,1051.8,4.6,e],[-1214.8,1077.9,18,e],[-1211.8,1073.1,16.9,e],[-1210.7,1046.4,12,2],[-1205.8,1077.1,17,s],[-1204.2,1050.8,4.8,e],[-1197.7,1045.1,11,2],[-1196.4,1071.5,15.6,s],[-1190.8,1075.6,16,e],[-1190.4,1054,7.6,e],
 [-1180.7,1054.6,11,2],[-1163.8,1051.4,10,2],[-1159.9,1067.9,15.8,s],[-1151.2,1051.6,17.6,s],[-1150.8,1067,17.6,s],[-1143,1049.5,14.4,s],[-1141.2,1066.4,14.4,s],[-1133.7,1065.5,15.5,e],[-1129.9,1048,15.7,s],[-1129.8,1069.4,14.9,o],[-1125.4,1064.4,15.7,s],[-1122.7,1069.1,13.5,e],
 [-1121.8,1047,15.1,e],[-1118.6,1063.9,15.1,e],[-1115.2,1068.2,13.7,e],[-1111.3,1063.5,16.9,e],[-1110.7,1045.9,16.9,s],[-1097,1045.1,15.1,s],[-1094.4,1062,19,s],[-1091,1044.1,16.8,e],[-1087.3,1059.6,19.5,o],[-1079.3,1043.1,15.5,s],[-1078.9,1059.9,18.1,o],[-1072.6,1059.4,19.3,s],
 [-1060.4,1058.5,18,o],[-1058.7,1041,17,s],[-1015.1,1036.6,15,o],[-1009.6,1029,10.8,e],[-1005.5,1035.1,15.6,s],[-1000.4,1028,9.3,e],[-999.1,1034.6,14.7,s],[-993.8,1027.5,11.9,o],[-988.9,1033.1,15.8,o],[-984.6,1026.7,9.8,o],[-982.4,1032.4,14.5,e],[-974.6,1025.8,9.2,e],
 [-965.1,1025.1,9.1,e],[-959.8,1024.5,11.8,e],[-958,1029.6,12.6,e],[-957.4,1045.1,17.3,e],[-950.9,1028.5,14.6,s],[-950,1045.4,15.1,e],[-949.3,1022.1,12,e],[-944.9,1027.9,13,o],[-938.3,1021.9,11.3,e],[-937.6,1043.9,16.2,s]];
/** lamp posts: x, z, side of the street, metres from the axis. Those of the south side carry the wires of the trolley buses, see draw */
const POSTS=[
 [-1572.7,1094,-1,-7],[-1541.9,1089.1,-1,-8.7],[-1510.7,1087.7,-1,-7],[-1479.7,1084.5,-1,-7],[-1417.7,1078,-1,-7],[-1386.9,1073.3,-1,-8.5],[-1355.7,1071.6,-1,-7],[-1293.7,1065.3,-1,-7.2],[-1260.7,1062.3,-1,-7],[-1233.7,1059.6,-1,-7],[-1200.7,1056.2,-1,-7.2],[-1162.7,1052.8,-1,-7],[-1138.8,1048.9,-1,-8.5],
 [-1107.8,1045.9,-1,-8.5],[-1076.8,1042.9,-1,-8.5],[-1053.9,1040.6,-1,-8.5],[-1013.8,1037.7,-1,-7],[-983.8,1034.1,-1,-7],[-953,1028.8,-1,-8.5],[-925.8,1027,-1,-7],[-1569.3,1107.7,1,7],[-1540.3,1104.8,1,7],[-1509.3,1101.6,1,7],[-1478.3,1098.4,1,7],[-1454.3,1095.9,1,7],[-1416.3,1092,1,7],
 [-1385.3,1088.7,1,7],[-1354.3,1085.5,1,7],[-1292.3,1079.7,1,7.3],[-1261.3,1076.4,1,7],[-1232.3,1073.6,1,7],[-1199.3,1070.4,1,7],[-1162.2,1068.3,1,8.5],[-1137.3,1064.4,1,7],[-1107.3,1061.5,1,7],[-1075.2,1059.8,1,8.5],[-1052.1,1057.5,1,8.5],[-1013.2,1051.7,1,7],[-982.2,1048,1,7],
 [-951.2,1044.2,1,7],[-924.2,1040.9,1,7]];
export const lamps=POSTS.map(([x,z,g])=>[x,z,g<0?Math.PI/2-.1045:-Math.PI/2-.1045,1]);
export const boards=[
 [-1573.8,1113.5,84,1,1],[-1574.2,1094,84,4,1],[-1290.8,1079.4,84,7,1],[-1149.8,1065.7,84,2,1]];
export const masts=[
 [-1343.3,1084.5,84,7],[-1061.3,1057,84,7],[-929.1,1041.6,84,7]];
/** the grille before the hotel, the grille between stone posts before the school */
export const fences=[{kind:0,h:1.7,P:[[-1547.3,1085.4],[-1535.3,1084.2],[-1523.3,1082.9],[-1511.3,1081.7],[-1499.3,1080.5],[-1487.3,1079.3],[-1475.3,1078],[-1463.3,1076.8]]},{kind:0,h:1.8,P:[[-1294.2,1091.2],[-1291.2,1090.9],[-1288.2,1090.1],[-1285.2,1090.3],[-1282.2,1090],[-1279.2,1089.2],[-1276.2,1089.4],[-1273.2,1088.6],[-1270.2,1088.4],[-1267.2,1088.6],[-1264.2,1087.8],[-1261.2,1088],[-1258.2,1087.2],[-1255.2,1086.9],[-1252.2,1086.6],[-1249.2,1086.3],[-1246.2,1086],[-1243.2,1085.7],[-1240.2,1085.4],[-1237.3,1084.6],[-1234.2,1084.8],[-1231.2,1084.5]]}];
/** the lattice over the road before Zheltoksan: the north post, the south post; signs of the crossings on an arm: x, z, side of the street */
const FRAME=[[-1103.7,1046.9],[-1102.1,1063.1]],SIGNS=[[-1443.5,1102,1],[-1436.3,1074.6,-1],[-1187.2,1070.9,1],[-1160.7,1052.5,-1]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from outside */
const WALL={long:[-1515,1132,-1486.3,1123.5,-1549.3,1129.4],hotel:[-1501,1031,-1539,1064.1,-1486.3,1056.6],hotelE:[-1501,1031,-1486.3,1056.6,-1463.4,1053.8],musW:[-1388,1112,-1396,1108.5,-1411.7,1109.5],musW2:[-1388,1112,-1411.7,1108.3,-1419.2,1108.8],musC:[-1388,1112,-1380.2,1100.8,-1396.4,1101.9],musE:[-1388,1112,-1354.8,1104,-1379.8,1105.6],
 songE:[-1340,1120,-1331.4,1139.1,-1334.7,1101.8],songN:[-1340,1120,-1334.7,1101.8,-1344,1102.3],colW:[-1250,1042,-1276.3,1055.9,-1243.4,1053.1],colE:[-1250,1042,-1241.1,1052.9,-1217.2,1050.8],porch:[-1292,1017,-1296.9,1047.4,-1282.8,1046.3],police:[-1155,1033,-1168.3,1042.7,-1133.5,1039.4],policeW:[-1178,1038,-1185.3,1044.2,-1173,1043],
 school:[-1282,1150,-1228.8,1100.2,-1290.8,1105.4],schoolW:[-1282,1150,-1290.8,1105.4,-1283,1199.5],bays:[-1131,1094,-1107.5,1083.2,-1155.8,1087.4],baysW:[-1131,1094,-1155.8,1087.4,-1154.3,1105.5],cream:[-1075,1082,-1052.7,1072.6,-1099.7,1076.9],beige:[-1099,1025,-1109.6,1033.5,-1068.8,1029],yellow:[-983,1015,-995.7,1022.4,-928.9,1015.7],yellowW:[-983,1015,-1013.5,1011.2,-1012.2,1024],bakery:[-1016,1018,-1020.4,1011.8,-1019.3,1024.8],hall:[-960,1060,-925.3,1048.2,-1014.7,1056],
 hallNW:[-960,1060,-1014.7,1056,-1018.8,1058.8],hallW:[-960,1060,-1018.8,1058.8,-1017.7,1070.5],hallSW:[-960,1060,-1017.7,1070.5,-1011.8,1072.9],hallNE:[-960,1060,-913.1,1057.8,-925.3,1048.2],hallE:[-960,1060,-909.5,1099.3,-913.1,1057.8],hallSE:[-960,1060,-919.8,1100.2,-909.5,1099.3],shopN:[-960,1060,-926,1052.8,-1012.9,1060.3],shopW:[-960,1060,-1012.9,1060.3,-1011.8,1072.9]};
const MUSTARD=[.47,.27,.045],WOOD=[.29,.085,.022],ROOF=[.24,.075,.085],OCHRE=[.72,.45,.14],BASE=[.06,.027,.022],YELLOW=[.72,.5,.09],SLAB=[.52,.51,.47],SAND=[.5,.42,.29],TAN=[.42,.29,.15],RED=[.4,.03,.025],BLACK=[.02,.022,.026],GLASS=[.05,.055,.062],CREAM=[.66,.6,.47],SIGN=[.72,.4,.02],BLUE=[.02,.14,.4];
/** shops, see opera-kit.js. No names on the signs */
const strips=[['long',2,61,3.7,0,SIGN,SIGN,RED,SIGN,SIGN,BLACK,SIGN],['cream',.4,6,3.75,0,BLACK],['cream',6.4,16.6,3.75,0,[.09,.04,.025],[.09,.04,.025]],['cream',17,20.6,3.9,0,RED],['cream',21,26,3.75,0,BLACK],['cream',26.5,32,3.75,0,[.3,.48,.5]],['cream',32.4,37.4,3.75,0,[.13,.38,.05]],['cream',37.8,42,3.75,0,[.02,.05,.12]],['cream',42.4,46.8,3.9,0,BLACK],
 ['beige',1,11,3.7,0,CREAM,[.45,.3,.08]],['beige',11.6,21.4,3.6,1,[.62,.1,.02],[.62,.1,.02],[.62,.1,.02]],['beige',23.5,32.5,3.7,0,BLACK,BLACK],['bakery',.4,12.6,3.6,-1.6,BLACK,BLACK],['bays',36,41,3.3,.9,[.03,.25,.08]]];
export function draw(kit){const{S,X,Z,T,here,y,box,rod}=kit,{wall}=walls(kit,WALL),post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'}),each=(n,f)=>{for(const k of n){const W=wall(k);if(W)f(W,k)}};shops(kit,wall,strips);
 // one pair of trolley wires, over the south half of the road
 trolley(kit,POSTS.filter(p=>p[2]>0),.1045,-.9945);
 const bay=(W,b)=>{const k=Math.max(1,Math.floor((W.L-.9)/b));return[k,(W.L-.9)/k]},cornice=(W,h,c,d=.5)=>{W.B(S.trim,W.L/2,h-.6,.1,W.L+.1,.6,.2,c);W.B(S.trim,W.L/2,h-.16,d/2,W.L+d,.3,d,c)};
 // the long house: rows of mustard balconies, some of them glazed, between narrow strips with the windows of the stairs
 each(['long'],W=>{const n=7,l=W.L/n;for(let i=0;i<n;i++)for(let f=1;f<8;f++){const u=(i+.5)*l,h=.75+f*3.16;W.B(S.trim,u,h+.42,.62,l-1.7,1.05,1.2,MUSTARD);if(kit.hash(i*7+3,f*5,61)<.55){W.B(S.gl,u,h+1.65,.55,l-1.9,1.35,.95,[.1,.12,.13]);W.B(S.trim,u,h+2.4,.6,l-1.7,.14,1.2,PALE)}}});
 // the hotel: a white foot of two storeys, belts, a heavy cornice, rows of white balconies
 each(['hotel','hotelE'],W=>{for(const h of[7.3,20])W.B(S.trim,W.L/2,h,.16,W.L+.2,.45,.32,WHITE);cornice(W,28,WHITE,1);const[k,b]=bay(W,3);for(let i=1;i<k-1;i+=3)for(let f=2;f<7;f++){const u=.45+(i+.5)*b,h=.9+f*3.4;W.B(S.trim,u,h,.5,2.7,.2,1,WHITE);W.B(S.trim,u,h+.95,.92,2.7,.14,.16,WHITE);for(let j=0;j<=6;j++)W.B(S.trim,u-1.27+j*.423,h+.5,.92,.13,.8,.12,WHITE)}});
 // ---- the museum: yellow walls, carved wood under the eaves and round the windows, a brown foot
 each(['musW','musW2','musE'],W=>{W.B(S.trim,W.L/2,-.1,.09,W.L,1.6,.18,BASE);W.B(S.trim,W.L/2,4.72,.22,W.L+.1,.8,.4,WOOD);const[k,b]=bay(W,3.1);for(let i=0;i<k;i++){const u=.45+(i+.5)*b;W.B(S.trim,u,3.28,.12,2.1,.34,.24,WOOD);W.B(S.trim,u,1.42,.12,1.9,.2,.24,WOOD);for(const g of[-.8,.8])W.B(S.trim,u+g,2.35,.08,.24,1.7,.16,WOOD);W.B(S.trim,u,2.3,.05,.09,1.5,.1,WOOD);W.B(S.trim,u,2.65,.05,1.4,.08,.1,WOOD)}});
 each(['musC'],W=>{const tri=(m,a,b,h,t,q,c)=>m.quad(W.at(a,h,q),W.at(b,h,q),W.at((a+b)/2,t,q),W.at((a+b)/2,t,q),[W.nx,0,W.nz],null,c),roof=(a,b,h,t,q)=>{const g=(a+b)/2,d=Math.hypot(g-a,t-h);for(const[u,v]of[[a,-1],[b,1]]){const Q=[W.at(u,h,-.6),W.at(u,h,q),W.at(g,t,q),W.at(g,t,-.6)];if(v>0)Q.reverse();S.trim.quad(...Q,[0,(g-a)/d,0],null,ROOF)}};
  W.B(S.trim,W.L/2,-.1,.09,W.L,1.6,.18,BASE);W.B(S.trim,8.1,7,-2.2,9.8,4.4,4.8,OCHRE);W.B(S.trim,8.1,8.35,.28,10.4,1.1,.2,WOOD);W.B(S.trim,8.1,9.05,-2,11.4,.26,6,ROOF);W.B(S.trim,8.1,9.4,-2,8,.5,3.6,ROOF);
  for(const u of[.35,3.75,12.45,15.85])W.B(S.trim,u,2.9,.14,.62,5.6,.28,WHITE);
  for(const[a,b]of[[-.1,4.1],[12.1,16.3]]){W.B(S.trim,(a+b)/2,4.55,.3,b-a,1.1,.5,WOOD);tri(S.trim,a-.2,b+.2,5.1,6.5,.56,WOOD);roof(a-.35,b+.35,5.1,6.62,.75);const u=(a+b)/2;W.B(S.gl,u,2.4,.1,2,2.1,.1,GLASS);for(const g of[-1.05,-.35,.35,1.05])W.B(S.trim,u+g,2.4,.14,.16,2.3,.2,WOOD);for(const h of[1.3,2.9,3.55])W.B(S.trim,u,h,.14,2.4,.18,.24,WOOD)}
  // the porch on two pairs of posts with its gable, the door, the steps between two slopes of red stone
  for(const u of[4.95,11.25]){W.B(S.trim,u,2.4,2.3,.42,4.5,.42,WOOD);W.B(S.trim,u,2.4,.4,.42,4.5,.42,WOOD);const p=W.at(u,0,2.3);post(p[0],p[2],.3)}W.B(S.trim,8.1,4.75,1.4,7.4,.75,2.6,WOOD);tri(S.trim,4.1,12.1,5.1,7,2.75,WOOD);roof(3.9,12.3,5.1,7.12,2.95);W.B(S.trim,8.1,1.95,.12,2.5,3,.2,[.2,.05,.015]);W.B(S.trim,8.1,-.6,1.35,7.2,2.2,2.6,BASE);
  for(let i=0;i<5;i++)W.B(S.trim,8.1,.35-i*.19-.6,2.82+i*.32,4.4,1.3,.33,[.13,.07,.06]);for(const g of[-1,1])W.B(S.trim,8.1+g*2.55,-.15,3.4,.6,1.6,1.7,[.28,.1,.07])});
 // ---- the grey house at Nauryzbai Batyr: belts, a pylon of dark glass at the corner, stairs under a cover on columns
 each(['songE','songN'],W=>{for(const h of[4.2,8.1])W.B(S.trim,W.L/2,h,.1,W.L+.1,.34,.2,PALE);cornice(W,12.4,PALE)});
 each(['songE'],W=>{W.B(S.gl,W.L-1.3,6.6,.7,2.2,13.4,1.4,[.04,.065,.075]);W.B(S.met,W.L-10,4.35,1.7,11,.8,3.4,[.09,.075,.04]);for(let i=0;i<4;i++){const u=W.L-15+i*3.3;W.B(S.trim,u,1.5,3,.42,5.2,.42,PALE)}W.B(S.trim,W.L-10,-.35,1.6,11,1.5,3.2,SLAB)});
 // ---- the police: a colonnade of flat pilasters three storeys high, a porch of square columns at the corner of the two wings
 each(['colW','colE'],W=>{const[k,b]=bay(W,3.1);for(let i=0;i<=k;i++){const u=.45+i*b;W.B(S.trim,u,5.7,.28,.85,10.4,.56,CREAM);W.B(S.trim,u,10.75,.32,1.1,.4,.66,PALE)}W.B(S.trim,W.L/2,11.4,.36,W.L+.2,.9,.75,CREAM);W.B(S.trim,W.L/2,12.1,.55,W.L+.6,.5,1.1,CREAM);W.B(S.trim,W.L/2,-.2,.35,W.L,1.6,.7,SLAB)});
 each(['porch'],W=>{W.B(S.trim,W.L/2,5.4,.06,W.L-2,10.2,.12,[.1,.092,.08]);for(let i=0;i<4;i++)W.B(S.trim,.7+i*(W.L-1.4)/3,5.3,.6,.95,10.8,.95,CREAM);W.B(S.trim,W.L/2,11.6,.6,W.L+.6,1.6,1.3,CREAM)});
 // the pale block behind the pines: strips between the windows, two belts, a heavy cornice
 each(['police','policeW'],W=>{const[k,b]=bay(W,3.1);for(let i=0;i<=k;i+=2)W.B(S.trim,.45+i*b,9.4,.09,.6,10.2,.18,WHITE);for(const h of[4,14.8])W.B(S.trim,W.L/2,h,.12,W.L+.1,.36,.24,WHITE);cornice(W,18.4,WHITE,.9)});
 // ---- school 25: orange below, yellow between the windows of the third storey, white belts and corners; the wing of 1962 towards the street with dark glass over a long canopy
 const upper=(W,a,z)=>{const[k,b]=bay(W,3.1);W.B(S.trim,(a+z)/2,7.95,.05,z-a,.85,.1,YELLOW);W.B(S.trim,(a+z)/2,10.55,.05,z-a,.95,.1,YELLOW);for(let i=0;i<=k;i++){const u=.45+i*b;if(u>a+.4&&u<z-.4)W.B(S.trim,u,9.25,.05,b-1.98,1.7,.1,YELLOW)}W.B(S.trim,(a+z)/2,7.4,.1,z-a,.26,.2,WHITE);W.B(S.trim,(a+z)/2,11.2,.25,z-a+.2,.36,.5,WHITE);W.B(S.trim,(a+z)/2,-.4,.08,z-a,1.9,.16,[.12,.115,.11])},quoin=(W,u)=>{for(let i=0;i<13;i++)W.B(S.trim,u,.9+i*.8,.08,i%2?.75:1.05,.62,.16,WHITE)};
 each(['school'],W=>{upper(W,33.5,W.L);quoin(W,W.L-.55);W.B(S.trim,16.6,6.6,.35,33.2,13.8,.7,SLAB);W.B(S.gl,14.2,9,.74,20,8.4,.12,[.035,.04,.05]);for(let i=0;i<=10;i++)W.B(S.met,4.2+i*2,9,.82,.1,8.4,.08,STEEL);for(const h of[7,9.6,12])W.B(S.met,14.2,h,.82,20,.1,.08,STEEL);W.B(S.gl,16.6,1.9,.74,30,3.6,.1,BLACK);W.B(S.trim,16.6,4.2,2.4,32.6,.95,4.1,SLAB);for(let i=0;i<6;i++){const p=W.at(3+i*5.4,0,3.7);W.B(S.trim,3+i*5.4,1.6,3.7,.4,4.4,.4,[.16,.09,.07]);post(p[0],p[2],.28)}});
 each(['schoolW'],W=>{upper(W,0,W.L);quoin(W,.55)});
 // stone posts of its fence
 fences[1].P.forEach(([a,b],i)=>{if(i%2||!here(a,b))return;const Y=y(a,b);box(S.trim,a-X,Y+.95,b-Z,.9945,-.1045,.62,2.1,.62,[.2,.18,.15],true);box(S.trim,a-X,Y+2.05,b-Z,.9945,-.1045,.8,.16,.8,[.3,.28,.24],true)});
 // ---- the grey house: a brown ground floor under a belt, glazed bays from the second storey to the roof
 each(['bays','baysW'],W=>{const[k,b]=bay(W,3.1),l=1.4;for(let i=0;i<=k;i++)W.B(S.trim,.45+i*b,1.9,.05,b-1.98,4,.1,[.13,.085,.06]);W.B(S.trim,W.L/2,3.95,.14,W.L+.1,.4,.28,[.3,.26,.21]);W.B(S.trim,W.L/2,21.3,.2,W.L+.3,.5,.4,SAND);for(let i=2;i<k;i+=4){const u=.45+(i+.5)*b;W.B(S.trim,u,12.4,.45,3.1,16.6,.9,[.3,.275,.24]);for(let f=1;f<6;f++)for(const g of[-1,0,1])W.B(S.gl,u+g*.95,.75+f*3.35+1.5,.92,.82,l,.06,[.12,.14,.15])}});
 // the cream house: pillars and a black foot of the shops, big panes between them
 each(['cream'],W=>{for(let i=0;i<9;i++){const l=W.L/9,u=(i+.5)*l;W.B(S.gl,u,1.7,.08,l-.9,2.7,.1,[.045,.05,.055])}for(let i=0;i<=9;i++)W.B(S.trim,Math.min(W.L-.4,Math.max(.4,i*W.L/9)),1.5,.12,.75,3.6,.22,CREAM);W.B(S.trim,W.L/2,-.55,.14,W.L,1.5,.26,BLACK);W.B(S.trim,W.L/2,4.5,.22,W.L+.2,.3,.44,CREAM)});
 // number 89: white pilasters over a ground floor of pale stone
 each(['yellow','yellowW'],(W,n)=>{const[k,b]=bay(W,3);for(let i=0;i<=k;i+=n==='yellow'?2:1)W.B(S.trim,.45+i*b,7.4,.14,.75,6.2,.28,WHITE);W.B(S.trim,W.L/2,4.15,.12,W.L+.1,.36,.24,WHITE);cornice(W,11.4,WHITE,.8)});
 // ---- the gastronom: its canopy goes round three sides of the house and is carried everywhere. The floor is level, the street climbs: a terrace with a balustrade on Kabanbai Batyr, a porch with a stair at Zheltoksan, a glazed front along Abylai Khan
 {const stop=(W,a,b,o)=>{const n=Math.ceil((b-a)/1.2);for(let i=0;i<=n;i++){const p=W.at(a+(b-a)*i/n,0,o);post(p[0],p[2],.3)}},col=(W,u,o=-.7)=>{const p=W.at(u,0,o);W.B(S.trim,u,.9,o,.62,6.2,.62,TAN);W.B(S.trim,u,3.75,o,.86,.4,.86,SAND);post(p[0],p[2],.36)},
  rail=(W,a,b)=>{const l=b-a,u=(a+b)/2,n=Math.max(2,Math.round(l/.75));W.B(S.trim,u,1.02,-.5,l,.16,.3,SAND);W.B(S.trim,u,.12,-.5,l,.3,.34,SAND);for(let k=1;k<n;k++)W.B(S.trim,a+k*l/n,.58,-.5,.17,.75,.17,TAN)},
  glaze=(W,a,b,o,h0,h1)=>{const l=b-a,n=Math.max(1,Math.round(l/2.6));W.B(S.gl,(a+b)/2,(h0+h1)/2,o,l,h1-h0,.1,[.04,.045,.052]);for(let k=0;k<=n;k++)W.B(S.met,a+k*l/n,(h0+h1)/2,o+.06,.12,h1-h0,.1,BLACK);W.B(S.met,(a+b)/2,h1-.85,o+.06,l,.1,.1,BLACK);W.B(S.trim,(a+b)/2,h0-1.1,o,l+.1,2.3,.22,SAND.map(v=>v*.7))};
  // the band of the canopy, the same on every side
  each(['hall','hallNW','hallW','hallSW','hallNE','hallE','hallSE'],W=>{W.B(S.trim,W.L/2,4.6,-.08,W.L+.3,1.1,.5,SAND);W.B(S.trim,W.L/2,5.2,.1,W.L+.6,.24,.9,SAND)});
  // the terrace: foot, columns, balustrade, and in the last bay the wide pier with the arch
  each(['hall'],W=>{const m=12,l=W.L/m,z=W.L-.15,a=z-7.4,u0=a+1.3,r=2.25,h0=1.6,o=-.35;W.B(S.trim,W.L/2,-1.05,-.5,W.L-.2,2.3,.4,SAND.map(v=>v*.8));W.B(S.trim,W.L/2,-.02,-2.5,W.L-.4,.12,4.2,SLAB);stop(W,.4,W.L-.4,-.5);for(let i=0;i<m;i++)col(W,Math.max(.5,i*l));for(let i=0;i<m-1;i++)rail(W,Math.max(.5,i*l)+.35,(i+1)*l-.35);
   W.B(S.trim,a+.65,2.05,-.6,1.3,4.1,.5,SAND);W.B(S.trim,(u0+2*r+z)/2,2.05,-.6,z-u0-2*r,4.1,.5,SAND);const y0=u=>h0+Math.sqrt(Math.max(0,r*r-(u-u0-r)**2)),n=14;for(let k=0;k<n;k++){const p=u0+r-r*Math.cos(k*Math.PI/n),q=u0+r-r*Math.cos((k+1)*Math.PI/n);S.trim.quad(W.at(p,y0(p),o),W.at(q,y0(q),o),W.at(q,4.15,o),W.at(p,4.15,o),[W.nx,0,W.nz],null,SAND);S.trim.quad(W.at(q,y0(q),o),W.at(p,y0(p),o),W.at(p,y0(p),o-.5),W.at(q,y0(q),o-.5),[0,-1,0],null,SAND.map(v=>v*.6))}rail(W,u0,u0+2*r)});
  each(['shopN'],W=>glaze(W,.6,W.L-.6,.06,.35,3.95));
  // the corner of Zheltoksan: columns, seven steps between low walls, the glazed entrance, the red board (no lettering)
  each(['hallNW'],W=>{col(W,W.L-.3);W.B(S.trim,W.L/2,-.55,-.6,W.L-.6,3.2,.4,SAND.map(v=>v*.8));stop(W,.6,W.L-.6,-.6);W.B(S.met,W.L/2,5.95,.12,W.L-.3,1,.3,[.55,.025,.02])});
  each(['hallW'],W=>{for(const u of[4.1,7.8])col(W,u);for(let i=0;i<7;i++)W.B(S.trim,W.L/2,-1.42+i*.23-1,-.75-i*.34,W.L-1,2,.36,[.16,.1,.08]);W.B(S.trim,W.L/2,-1,-4.2,W.L-.4,2.05,2.6,SLAB);for(const u of[.35,W.L-.35])W.B(S.trim,u,-.75,-1.9,.35,2.6,2.6,SAND);stop(W,.4,W.L-.4,-.5)});
  each(['hallSW'],W=>{col(W,.35);W.B(S.trim,W.L/2+.4,1,-.5,W.L-1.2,6.2,.4,SAND);stop(W,.6,W.L-.3,-.5)});
  each(['shopW'],W=>{glaze(W,1,W.L-1,.3,.1,3.95);for(const u of[1,4.6,8,W.L-1])W.B(S.trim,u,2,.4,.7,4.2,.4,TAN);W.B(S.met,6.3,1.3,.42,2.2,2.5,.1,[.1,.05,.03])});
  // along Abylai Khan and round its corner: a row of columns, the shop glass two metres behind it, a plain end
  each(['hallNE','hallE'],W=>{const n=Math.round(W.L/5.2);for(let i=0;i<=n;i++)col(W,Math.min(W.L-.5,Math.max(.5,i*W.L/n)));glaze(W,W.L<20?.4:1.6,W.L-.9,-2.4,.45,4.05);stop(W,.6,W.L-.6,-2.4)});
  each(['hallSE'],W=>{W.B(S.trim,W.L/2-1,1.6,-.5,W.L-2.2,5,.4,SAND);stop(W,.3,W.L-2.2,-.5)})}
 // ---- the lattice over the road, plain grey steel
 {const[a,b]=FRAME;for(const p of[a,b])if(here(...p)){rod(S.met,[p[0]-X,y(...p)-.2,p[1]-Z],[p[0]-X,y(...p)+7.4,p[1]-Z],.16,STEEL);post(p[0]-X,p[1]-Z,.22)}
  if(here(...a)){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,Y=Math.max(y(...a),y((a[0]+b[0])/2,(a[1]+b[1])/2))+6.4,at=(u,h,q)=>[a[0]-X+tx*u-tz*q,Y+h,a[1]-Z+tz*u+tx*q],n=Math.round(L/1.3);for(const h of[0,.75])for(const q of[-.3,.3])rod(S.met,at(0,h,q),at(L,h,q),.05,PALE);for(let i=0;i<n;i++)for(const q of[-.3,.3])rod(S.met,at(i*L/n,i%2?.75:0,q),at((i+1)*L/n,i%2?0:.75,q),.03,PALE)}}
 // a post with an arm over the road: on the south side the blue sign in its yellow frame looks west, on the north side east
 for(const[a,b,g]of SIGNS){if(!here(a,b))continue;const x=a-X,z=b-Z,Y=y(a,b),q=[-g*.1045*4.2,-g*4.2],f=-g;rod(S.met,[x,Y-.2,z],[x,Y+6.6,z],.11,STEEL);post(x,z,.16);rod(S.met,[x,Y+6.2,z],[x+q[0],Y+6.3,z+q[1]],.05,STEEL);const u=x+q[0]*.72,v=z+q[1]*.72;box(S.met,u,Y+5.65,v,.1045,.9945,1.15,1.15,.06,SIGN,true);box(S.met,u+f*.05,Y+5.65,v,.1045,.9945,.85,.85,.05,BLUE,true);box(S.met,u+f*.09,Y+5.62,v,.1045,.9945,.4,.42,.04,PALE,true)}}
