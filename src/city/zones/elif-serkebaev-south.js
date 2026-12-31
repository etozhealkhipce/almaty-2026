// Zone elif: Serkebaev avenue from Utepov to Khodzhanov, both sides, 1000 m, the continuation of elif-serkebaev.js. Outlines and addresses: OpenStreetMap (December 2026), storeys too unless the photographs show another number (93, 219/1, 205, 236b, 230 and the
// low shops of the eastern side). Looks, only looked at: KartaView drive 7516393 (5 July 2023, southward). Written by s = metres south of Timiryazev along the middle of the road and d = metres to the west of it: A(s, d); east is minus. Kerbs near |d| = 6.7.
// The footway of the western side at s 700…960 lies at the kerb on the photographs and behind a lawn on the map: the map stays, so posts stand on the lawn. Left out: the statue at s 1038 (a work of its author), the road works of 2023 south of Khodzhanov.
// On no picture: yard sides, the walls behind the trees of 8, 210 and of the school at s 1465…1520. The words on the boards are general words. Format: README.md here.
import {P,M,O,HALL} from './kit.js';import {C} from './republic-parts.js';import {curtain,trolley} from './opera-kit.js';import {axisOf,dress,r2} from './elif-serkebaev.js';
import {displayWindow,sign,roadSign,signalPost,noStopSign,limitSign,namesBoard,laneBoard,pipeRail,marketTent,guardBooth,cladFront,bayStripes,ribbonFront,honeyScreen,tinParapet,tinFence,pillarFence,lowWall,cameraPortal,childrenBanner,childrenBoard,roadPaint,streetObjects} from './street-kit.js';
const AX=[[660,-4543.4,4373.74],[679,-4541.62,4392.65],[711,-4538.95,4424.54],[720,-4538.41,4433.52],[775,-4531.58,4488.1],[845,-4525.3,4557.82],[911,-4518.89,4623.5],[920,-4517.9,4632.45],[1105,-4499.63,4816.55],[1200,-4489.35,4910.99],[1220,-4486.79,4930.82],[1232,-4485.89,4942.79],[1337,-4476.35,5047.35],[1453,-4464.48,5162.74],[1567,-4453.69,5276.23],[1652,-4445.96,5360.88],[1661,-4444.93,5369.82],[1720,-4439.33,5428.55]];
export const{leg,A}=axisOf(AX);
const strip=(s0,s1,d0,d1)=>[A(s0,d0),A(s1,d0),A(s1,d1),A(s0,d1)],line=(...L)=>L.map(p=>A(...p)),SOUTH=174.8,NORTH=354.8,EAST=84.8,WEST=264.8;

// ---------------------------------------------------------------- houses
const SLATE='#7d7a75',TIN='#8f4640',RUSTY='#865a46',DARKTIN='#4c4845',P5=(wall,o)=>P(5,wall,.8,{h:16.9,shape:0,roof:'#8d8a84',...o}),low=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:3.4,shape:1,roof,...o}),shop=(wall,h,o)=>({lv:1,kind:1,k:8,sd:.4,wall,h,shape:0,roof:'#a19d95',shops:0,...o});
export const houses=[
 // ---- west: panel houses with their end walls to the street, the kindergarten, village houses under red and rusty tin
 [-4588,4457,P5('#a89882')],[-4576,4506,P5('#c0b196')],[-4575,4579,O('#d6ccb4',{roof:TIN})],[-4551,4623,low('#cfc0a0',TIN)],[-4546,4654,O('#d3c8b0',{roof:TIN,h:6.6})],[-4569,4652,low('#cfc4ac',TIN)],[-4534,4672,low('#d8d2c2','#7c4a3c')],[-4538,4695,low('#cfc8b6',RUSTY)],
 [-4527,4804,low('#c4b99f',SLATE,{shape:2})],[-4526,4826,O('#c2b495',{roof:SLATE,h:6.4,shape:2})],[-4520,4847,low('#cdbb98','#8f3f34')],[-4519,4856,low('#c9b892',RUSTY)],[-4518,4884,low('#cbbd9f',RUSTY,{shape:2})],
 // the clinic in two blocks of white, grey and blue sheets; the pale house behind the trees; 219/1 is a low house under red tin on the pictures, five storeys on the map
 ...[[-4521,4903],[-4519,4916]].map(([x,z])=>[x,z,{lv:6,kind:4,k:12,sd:.4,wall:'#cfd2d4',h:22.5,shape:0,roof:'#8f9294',balconies:false,entrances:[]}]),[-4525,4994,P5('#cdc2aa')],[-4502,5042,{lv:2,kind:1,k:8,sd:.4,wall:'#9a9690',h:7.2,shape:0,roof:'#8d8a84'}],[-4499,5072,low('#d3c7b0','#8c3a32',{h:3.5})],[-4493,5135,O('#d6b568',{roof:RUSTY,h:6.8})],
 // the two towers of sixteen storeys; 93 has ten storeys on the pictures, five on the map; the blind end of 13; the cafe
 [-4547,5203,M(16,'#a29482',.73,{h:56,shape:0,roof:'#8b8880',balconies:false})],[-4499,5261,M(16,'#d3d1ca',.73,{h:56,shape:0,roof:'#8b8880',balconies:false})],[-4483,5329,P(10,'#94897a',.8,{h:32,shape:0,roof:'#77736d',balconies:false,blind:e=>e.L<13})],[-4555,5370,P5('#9f9a8e',{blind:e=>e.L<13})],[-4475,5387,HALL(10.4,'#c9b698',{lv:2,entrances:[],blind:()=>true,roof:'#a89a82'})],
 // ---- east: five storeys behind elms, a row of low shops where the map has two and three storeys
 [-4455,4442,P5('#c6baa2')],[-4507,4514,P5('#c9bda4')],[-4452,4526,P5('#c4b8a0')],[-4501,4582,shop('#d2d0c8',4.2)],[-4494,4621,shop('#d6d4cc',4.4)],[-4469,4655,shop('#d0cbbd',4.8)],[-4484,4701,{lv:1,kind:1,k:8,sd:.4,wall:'#8d7a66',h:3.9,shape:1,roof:'#75604f'}],
 [-4452,4759,P(3,'#d6c8a6',.45,{h:10.7,shape:1,roof:SLATE})],[-4481,4783,{lv:3,kind:4,k:12,sd:.4,wall:'#b3aa9a',h:10.5,shape:0,roof:'#5f7a68'}],[-4471,4834,shop('#cfcac0',4.6)],[-4435,4835,P5('#cdbf9f')],[-4468,4882,{lv:2,kind:4,k:8,sd:.4,wall:'#d2ab45',h:7.4,shape:0,roof:'#8d8a84',blind:e=>e.L>15&&e.L<18}],
 [-4435,5015,{lv:4,kind:4,k:10,sd:.7,wall:'#dcd4c0',h:14.8,shape:0,roof:'#8f8a84',blind:e=>e.L>36&&e.L<39}],[-4420,5136,HALL(12.8,'#ddd2b4',{lv:3,entrances:[],blind:()=>true,roof:'#a89a82'})],[-4424,5199,P(3,'#d0b36c',.45,{h:10.7,shape:0,roof:SLATE})],
 [-4420,5258,{lv:2,kind:1,k:8,sd:.4,wall:'#b98f52',h:7.4,shape:0,roof:'#77736d'}],[-4420,5284,{lv:2,kind:1,k:8,sd:.4,wall:'#6d3838',h:7,shape:0,roof:'#5b5653'}],[-4408,5328,{lv:2,kind:1,k:8,sd:.4,wall:'#d0d0cb',h:7.6,shape:0,roof:'#8d8a84'}],[-4389,5386,M(10,'#dcd8cc',.73,{h:32.6,shape:0,roof:'#a39a86',balconies:false})]];
const vol=(s0,s1,d0,d1,o)=>({ring:strip(s0,s1,d0,d1).flat(),kind:1,lv:1,k:8,sd:.4,shape:0,shops:0,...o});
/** what the map does not have: the fruit shop and the trade house after 181, the row of shops before 195 and 192, the porch and the optician of the clinic, the stone foot of 91/1, the stalls at the end of 13; in the east the shop of red-brown tiles and the glazed wing of 236b */
export const build=[vol(801.6,808.6,13.5,17,{h:3.5,wall:'#8d8f90',roof:'#5f6062'}),vol(812.4,832.6,13.6,22,{h:7.4,lv:2,wall:'#d3d2cc',roof:'#8f8a80'}),
 vol(1085,1093.5,14.2,19.6,{h:5,wall:'#918e88',roof:'#77756f'}),vol(1095.4,1104.9,14.2,19.7,{h:4.2,wall:'#8c9296',roof:'#6b6a68'}),vol(1104.9,1116.4,14.6,19.8,{h:4.2,wall:'#9aa0a4',roof:'#6b6a68'}),
 vol(1186,1196,15.2,18.2,{h:5.2,wall:'#d3d4d3',roof:'#a3a5a6'}),vol(1200,1210.6,15.2,18.2,{h:4.4,wall:'#8b8d8e',roof:'#a3a5a6'}),vol(1513.4,1580,29.8,34.4,{h:8.4,lv:2,wall:'#83786d',roof:'#8f8a80'}),vol(1645.2,1655.2,24.4,28.5,{h:3,wall:'#6d675f',roof:'#4a4643'}),
 vol(1033,1057.2,-28,-16.4,{h:4.8,wall:'#5f382e',roof:'#8d8a84'}),vol(1344,1368,-25.1,-18,{h:7,lv:2,wall:'#cfcac0',roof:'#77756f'})];
/** shops the pictures show besides those of the map; the numbers are lines of `shops` in public/city/index.json. The doors of the low shops are in FACE below */
export const fronts=[[1089.6,14.2,1],[1098.4,14.2,35],[1102.4,14.2,0],[1108,14.6,11],[1113.4,14.6,17],[1206,15.2,34],[1191,15.2,18],[1040,-16.4,31],[1052,-16.4,0],[1064,-15,4],[1078,-15.6,8],[1116,-14.2,1],[1126,-14,23],[1135,-14,30],[910.6,-19.7,0],[934,-24,1],[944,-24,7],[1362,-18,14],[1576,-24.5,9]].map(([s,d,k])=>[...A(s,d),k]);

// ---------------------------------------------------------------- the ground
/** places for cars along the kerbs, where the pictures show rows of them */
const PARK=[[927,980,-1],[1286,1336,-1],[1600,1648,-1],[1527,1583,1],[1599,1646,1]];
export const wide=PARK.map(([a,b,g])=>line([a,6.5*g],[a+3,9.2*g],[b-3,9.2*g],[b,6.5*g]));
const pave=(s0,s1,d0,d1)=>{const n=Math.max(1,Math.round((s1-s0)/30)),l=(s1-s0)/n;return Array.from({length:n},(_,i)=>[2,strip(s0+i*l,s0+(i+1)*l,d0,d1)])};
/** paving from the footways to the shops */
export const inlay=[...pave(736,744,12.8,15.8),...pave(768,776,12.8,16.4),...pave(801,833,12.2,13.4),...pave(935.4,938.8,12.6,18.4),...pave(1084.4,1116.8,12.9,14.1),...pave(1128.8,1131,13,19.6),...pave(1186,1211,13.4,15.1),...pave(1324,1335,12.6,16.8),
 ...pave(1477,1512,14.6,31.2),...pave(1512,1580,24.4,29.6),...pave(1612,1628,14.4,24.4),...pave(1667,1684,12.6,16.4),
 ...pave(842,900,-17,-12.4),...pave(905,917,-19.4,-12.6),...pave(922,973,-23.6,-12.6),...pave(984,999,-19.2,-12.6),...pave(1032,1057.4,-16.2,-12.6),...pave(1058,1088,-14.6,-12.8),...pave(1255,1262,-25.6,-12.8),...pave(1262,1272,-25.2,-14.4),...pave(1296,1320,-25.2,-14.4),...pave(1344,1368,-17.8,-12.8),...pave(1424,1440,-21.6,-13),
 ...pave(1546,1558,-17,-12.8),...pave(1571.6,1584,-24.2,-12.8),...pave(1596,1649,-21,-12.8),...pave(1673.4,1688.6,-18.6,-13)];

// ---------------------------------------------------------------- posts with a lamp on top and a bracket for the wires of the trolley buses, near where the pictures show them
const WPOST=[[735,8.8],[770,8.8],[820,8.8],[864,8.9],[914.6,9],[955,8.9],[990,8.8],[1031,8.8],[1067,8.8],[1117,8.9],[1157,8.9],[1184,8.8],[1244,8.9],[1267,8.8],[1302,8.8],[1341,8.9],[1380,8.8],[1414,8.9],[1437,8.8],[1485,8.9],[1519,8.8],[1562,9.6],[1605,9.6],[1642,9.6]],
 EPOST=[[741,-8.8],[786,-8.9],[822,-8.8],[863,-8.9],[896,-8.8],[939,-9.6],[985,-8.8],[1016,-8.8],[1068,-8.7],[1114,-8.8],[1153,-8.8],[1184,-8.8],[1239,-8.9],[1275,-8.8],[1309,-9.6],[1343,-8.8],[1379,-8.9],[1415,-8.8],[1465,-8.8],[1486,-8.8],[1522,-8.8],[1560,-8.9],[1610,-9.6],[1640,-9.6]];
const AXIS=(s,g)=>{const[,,ux,uz]=leg(s);return+Math.atan2(-ux*g,uz*g).toFixed(3)};
export const lamps=[...WPOST,...EPOST].map(([s,d])=>[...A(s,d),AXIS(s,d>0?1:-1),1]);
/** the rows of the map between road and footway go, the trees below stand where the pictures have them; under the new shops the swings of the yards go as well */
const both=(a,b,...g)=>{const n=Math.ceil((b-a)/45),l=(b-a)/n;return Array.from({length:n},(_,i)=>g.map(k=>strip(a+i*l,a+(i+1)*l,6.9*k,9.9*k))).flat()};
export const clear=[...both(726,774,1),...both(777,832,1),...both(837,909,1),...both(914,1022,1),...both(1030,1072,1),...both(1090,1189,1),...both(1236,1443,1),...both(1458,1586,1),...both(1595,1650,1),
 ...both(726,772,-1),...both(779,830,-1),...both(838,909,-1),...both(914,1000,-1),...both(1007,1021,-1),...both(1031,1073,-1),...both(1090,1189,-1),...both(1236,1443,-1),...both(1449,1649,-1),strip(1031,1058,-30,-15),strip(832,852,13.8,16.6),strip(1234,1300,14.6,16)];
const h1=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
/** a row: height, kind, how far one may stand off its place across the street, then [s, d], … */
const row=(h,kind,w,L)=>L.map(([s,d])=>[...A(s,d+w*(h1(s,7)-.5)),r2(h*(.84+.32*h1(s,3))),kind]),all=(d,...S)=>S.map(s=>[s,d]);
export const trees=[
 // west: elms before 167 and 181, the garden behind the painted fence, the elms at the stop, the young row along the brick pillars, poplars on the way to Baikadamov
 ...row(11,'elm',.1,all(8.8,729.6,740.4,746,752)),...row(8.5,'street',.1,all(8.8,760,776.6,790,796)),...row(10,3,0,[[785,13.6]]),...row(10.5,'elm',1.6,all(16.4,839.4,851,857.6,864,874,884)),...row(9.5,'street',2,all(24,853,860,880)),
 ...row(11,'elm',.3,all(14.8,904,917.6,919.6,927,933)),...row(12,'elm',.1,all(8.8,923,931,937,945)),...row(3.4,4,1,all(12.9,966,970,974,978,982)),...row(6,'street',.6,all(15.6,968,973,983)),...row(14,'elm',0,[[986.4,8.8],[994.4,8.8],[998,8.9]]),
 ...row(6.4,'street',.1,all(8.8,1012.4,1018,1036,1042,1048,1054,1060)),...row(7,'street',.2,all(16,1012,1019,1026,1033,1040,1047,1054)),...row(12,1,0,[[1099.6,8.9],[1112,8.9]]),...row(9.5,'elm',.1,all(8.8,1121,1134.6,1168,1174.6,1179)),...row(13,1,.1,all(8.8,1142.6,1145.2)),...row(7.5,'street',.4,all(14.4,1202,1206)),
 // the thicket after Baikadamov, the tall ones along the red fence, a poplar before Berezovsky
 ...row(8.5,'elm',.1,all(8.8,1240,1250,1257,1273.6,1281,1289.6,1296,1309,1316.4,1323)),...row(10,'elm',3,all(17,1238,1245.6,1253,1261,1269,1277,1285,1293,1301,1310)),...row(9,'street',4,all(24,1242,1251,1262,1272,1283,1294,1305)),
 ...row(13,1,.1,all(8.8,1349,1363.6)),...row(8.5,'street',.1,all(8.8,1331,1356,1371,1387.6,1394,1401)),...row(9.5,'elm',1,all(15.4,1343,1348,1354,1366,1378,1386,1403,1410,1419)),...row(14.5,1,0,[[1425.6,8.9]]),...row(3,4,.8,all(12.6,1399,1403.6,1430,1434)),
 // young maples and shrubs before the towers, the elms before 93, maples at the crossing
 ...row(5.4,'street',.1,all(8.8,1463,1469.6,1476,1492,1498,1504)),...row(5.6,'street',.8,all(16.4,1516,1524,1532,1540,1548,1556,1564,1572)),...row(1.9,4,1,all(14.6,1519,1522,1528,1536,1544,1552,1560,1568)),...row(11.5,'elm',1.4,all(16.4,1600.6,1608,1630.6,1638.6)),...row(8.5,'street',.6,all(13.8,1644.6,1649)),
 // east: two rows of elms down to Ivanov-Sokolsky, a pine and thin poplars at the florists, the great elms
 ...row(12,'elm',.1,all(-8.8,730,736,748,755,762,768.6)),...row(11.5,'elm',.8,all(-13.6,732,739.6,747,754,761,768)),...row(11,'elm',.1,all(-8.8,781,792.6,799,806,813)),...row(11,'elm',.6,all(-13.4,784,791,798,805,812,819)),...row(9.5,2,0,[[827,-12.6]]),...row(15.5,1,.1,all(-8.8,840,845.4,850.6)),
 ...row(13,'elm',.1,all(-8.8,857,869.6,876)),...row(8.5,'street',.1,all(-8.8,883,889)),...row(15,1,.1,all(-8.8,901,906)),...row(11,'elm',.1,all(-8.8,915,924.6)),...row(10,'street',.4,all(-13,929,936,948)),...row(13.5,'elm',.1,all(-12.9,976,982.6)),...row(12.5,'elm',.1,all(-8.8,990,995)),
 ...row(10,'elm',.4,all(-13,1010,1015.6)),...row(4,4,.4,all(-13.6,1012.6,1018)),...row(14,1,.1,all(-8.8,1061,1071.6)),...row(8,'street',.1,all(-8.8,1092,1099)),...row(11,'oak',.6,all(-13.4,1094,1110)),...row(14.6,1,.1,all(-8.8,1130,1133.4)),
 ...row(9,'elm',.6,all(-13,1146,1151,1158,1165,1172,1179)),...row(9,'street',.1,all(-8.8,1141,1147,1160,1167,1175)),
 // the poplars and maples before 236b, the two great poplars at its glazed wing, the grove before 236
 ...row(14,1,.1,all(-8.8,1244.6,1256.6)),...row(10,'elm',.1,all(-8.8,1250.6,1263,1269,1281.6)),...row(9.5,'oak',1,all(-15.6,1276,1283,1290,1324,1331,1338)),...row(17,1,0,[[1339,-9],[1348.6,-9]]),...row(9.5,'street',.1,all(-8.8,1355,1362,1369)),...row(9.5,'elm',1,all(-15,1374,1380.6,1387,1394)),...row(9,'street',.1,all(-8.8,1386,1409)),
 ...row(1.5,4,.2,all(-14.4,1419,1421,1423,1439,1441)),...row(12,'elm',.1,all(-8.8,1457.4,1462)),...row(10,'street',.8,all(-13.6,1467,1474,1481,1488,1496)),...row(9,'street',.1,all(-8.8,1472.6,1479)),...row(12.5,'elm',.1,all(-8.8,1493,1500,1507,1514,1529)),...row(11.5,'elm',.8,all(-14.2,1503,1511,1518,1526,1534)),
 ...row(9.5,'elm',.1,all(-8.8,1571,1578,1594)),...row(12,'elm',.4,all(-13.2,1604,1628,1636,1644))];
/** solid cores of what is only drawn: 0 bars, 1 wall, 2 hedge, 4 sheets, 5 nothing to see */
export const fences=[[[838,13.5],[841,13.5]],[[849,13.5],[868.6,13.5]],[[871.6,13.5],[877.6,13.5]],[[881,13.5],[890.6,13.5]],[[890.6,13.5],[935,13.5]],[[939.4,13.3],[946.6,13.3]],[[950.6,13.3],[963.6,13.3]],[[988,13.4],[1000,13.4]],[[1003.4,13.4],[1062.6,13.4]],[[1117,14.4],[1128.6,13.5]],[[1131.2,13.5],[1178,13.5]],[[1178,13.5],[1186,13.5]],[[1196.6,13.5],[1212,13.5]],[[1340,13.4],[1360,13.4]],[[1363,13.4],[1396,13.4]],[[1597.4,-15.4],[1612,-15.4]]].map(L=>({kind:5,h:1.8,P:line(...L)}))
 .concat([{kind:2,h:1.9,P:line([894,14],[912,14])},{kind:2,h:1.9,P:line([914.6,14],[934,14])},{kind:2,h:1.5,P:line([1666.4,14],[1669.6,14])},{kind:2,h:1.5,P:line([1673,14],[1686,14])},{kind:2,h:1.1,P:line([1418,-14.4],[1424,-14.4])},{kind:2,h:1.1,P:line([1437.4,-14.4],[1441.6,-14.4])},{kind:0,h:1.3,P:line([1236,14.4],[1322,14.4])}]);
export const wires=[],masts=[[...A(722,-9.2),NORTH,8],[...A(1187.4,8.8),SOUTH,8],[...A(1220.6,-9),NORTH,8],[...A(1651.6,8),SOUTH,8],[...A(1672.6,-9),NORTH,8]],boards=[[...A(713.6,12.6),NORTH,3,1],[...A(1332,12.8),NORTH,6,1],[...A(1640,13),NORTH,4,1]];
const NOSE=(s,d,g)=>{const[,,ux,uz]=leg(s);return[...A(s,d),+(ux*g).toFixed(3),+(uz*g).toFixed(3)]};
export const cars=[[-1,932,944.6,950.8,957,963.2,970],[-1,1291.6,1298,1316,1322.4,1329],[-1,1606,1617,1623.6,1630,1636],[1,1533,1539.4,1546,1552.4,1569,1575.6],[1,1611,1617.4,1624,1630.4,1636.6]].flatMap(([g,...S])=>S.map(s=>NOSE(s,8.1*g,g)));
/** the stop of Berezovsky stands 28 m to the north of where the map has it, the one before 91/1 thirteen */
export const moveStops=[[-4458.8,5137.05,...A(1400,-8.3)],[-4465.6,5238.2,...A(1511.6,8.2)]];
export const things=[[...A(1007,9.8),WEST,'stop'],[...A(1048,-9.6),EAST,'stop'],[...A(1400.6,-9.6),EAST,'stop'],[...A(1511.6,9),WEST,'stop'],[...A(1002.6,10),WEST,'bin'],[...A(1044,-10),EAST,'bin'],[...A(1395.6,-10),EAST,'bin'],[...A(1507.4,9.2),WEST,'bin'],[...A(1666.6,-10),EAST,'cabinet_wide']];
/** hatched strips between solid lines in the middle of the road round three crossings, a round 40 painted on both lanes */
const ink=roadPaint(A),HATCH=[[855,907.6],[914.4,932],[1036,1079.6],[1086,1116],[1402,1442.4],[1449.4,1486]],RING=(s,d)=>Array.from({length:10},(_,i)=>{const p=k=>[s+1.9*Math.cos(k*Math.PI/5),d+1.05*Math.sin(k*Math.PI/5)];return ink.line(p(i),p(i+1),.16)}).concat([[[.9,.12],[-.3,.62]],[[-.3,.68],[-.3,.02]],[[.9,.2],[-.9,.2]],[[.9,-.18],[-.9,-.18]],[[.9,-.62],[-.9,-.62]],[[.84,-.14],[.84,-.66]],[[-.84,-.14],[-.84,-.66]]].map(([a,b])=>ink.line([s-a[0],d+a[1]],[s-b[0],d+b[1]],.12)));
export const marks=HATCH.flatMap(([a,b])=>{const n=Math.ceil((b-a)/20),l=(b-a)/n;return[...Array.from({length:n},(_,i)=>[-.62,.62].map(d=>ink.line([a+i*l,d],[a+(i+1)*l,d],.12))).flat(),...Array.from({length:Math.floor((b-a)/3.2)},(_,i)=>ink.line([a+1+i*3.2,-.55],[a+2.2+i*3.2,.55],.2))]}).concat(RING(985,1.8),RING(985,5));

// ---------------------------------------------------------------- the picture
/** walls that carry something: a point inside the house, then the ends from left to right as seen from outside. Along the street what hangs on them is given by s, on end walls (names with a capital) by metres from the left */
const W={w167:[-4588,4457,-4551.6,4460.6,-4552.7,4447.4],w181:[-4576,4506,-4546.2,4520.1,-4548.8,4483.4],flo:[-4501,4582,-4508.9,4552.9,-4501.3,4611.2],e905:[-4494,4621,-4499.9,4615.3,-4498.6,4627.6],e948:[-4469,4655,-4493.8,4631.7,-4489,4683.1],rest:[-4484,4701,-4492.1,4694.5,-4490.7,4709.2],Nrest:[-4484,4701,-4477.4,4693.1,-4492.1,4694.5],
 e230a:[-4481,4783,-4489.4,4770.1,-4484.9,4797.3],N230a:[-4481,4783,-4476.4,4767.9,-4489.4,4770.1],e232a:[-4471,4834,-4484.6,4822.6,-4483.9,4832.7],f232a:[-4471,4834,-4483.9,4832.7,-4481.6,4850.6],N234:[-4468,4882,-4461.3,4870.8,-4477.6,4872.3],e234:[-4468,4882,-4477.6,4872.3,-4475.6,4892.8],N203:[-4518,4884,-4514.1,4874.8,-4522.9,4875.4],
 cliN:[-4521,4903,-4509.4,4906.6,-4510.1,4897.2],cliS:[-4519,4916,-4506.8,4924.1,-4508.4,4906.5],Ncli:[-4521,4903,-4510.1,4897.2,-4532,4899.2],Scli:[-4519,4916,-4529.6,4926.1,-4506.8,4924.1],w215a:[-4502,5042,-4493.6,5047.3,-4494.4,5035.6],N215a:[-4502,5042,-4494.4,5035.6,-4509.7,5036.6],
 e236b:[-4435,5015,-4457.9,4963.3,-4449.6,5059.7],N236b:[-4435,5015,-4420.4,4960.1,-4457.9,4963.3],e236:[-4420,5136,-4445.7,5128.4,-4443.9,5148.7],N236:[-4420,5136,-4396.5,5124.2,-4445.7,5128.4],w915:[-4547,5203,-4492.1,5207.3,-4493.7,5189.4],N915:[-4547,5203,-4493.7,5189.4,-4601.6,5199],w911:[-4499,5261,-4486.9,5291.8,-4493,5228.6],N911:[-4499,5261,-4493,5228.6,-4510.6,5230.3],
 w93:[-4483,5329,-4475.6,5346.9,-4479.6,5309.5],N93:[-4483,5329,-4479.6,5309.5,-4491,5310.7],w13:[-4555,5370,-4474.1,5367.9,-4475.2,5356.1],w95:[-4475,5387,-4459.8,5396.1,-4461,5375.8],N95:[-4475,5387,-4461,5375.8,-4491.1,5377.6],e1493:[-4424,5199,-4438,5172.1,-4433.6,5228.4],e68:[-4420,5258,-4438.6,5253.6,-4437.4,5266.1],N68:[-4420,5258,-4402.4,5250.4,-4438.6,5253.6],
 e1578:[-4420,5284,-4428.9,5278.6,-4427.6,5290.9],e70:[-4408,5328,-4430.1,5302.6,-4424.9,5356.6],N70:[-4408,5328,-4390.8,5298.8,-4430.1,5302.6],e72:[-4389,5386,-4424.8,5379.9,-4423.6,5396],N72:[-4389,5386,-4353.9,5375.1,-4424.8,5379.9]};
/** walls of what is built above, by s and d: a point inside, the left and the right end */
for(const[n,p,l,r]of[['fru',[805,15],[808.6,13.5],[801.6,13.5]],['tra',[822,18],[832.6,13.6],[812.4,13.6]],['Ntra',[822,18],[812.4,13.6],[812.4,22]],['cor',[1089,17],[1093.5,14.2],[1085,14.2]],['Ncor',[1089,17],[1085,14.2],[1085,19.6]],['ra',[1099,17],[1104.9,14.2],[1095.4,14.2]],['rb',[1110,17],[1116.4,14.6],[1104.9,14.6]],
 ['por',[1191,17],[1196,15.2],[1186,15.2]],['Npor',[1191,17],[1186,15.2],[1186,18.2]],['opt',[1205,17],[1210.6,15.2],[1200,15.2]],['Sopt',[1205,17],[1210.6,18.2],[1210.6,15.2]],['foot',[1546,32],[1580,29.8],[1513.4,29.8]],['Nfoot',[1546,32],[1513.4,29.8],[1513.4,34.4]],['sta',[1650,26],[1655.2,24.4],[1645.2,24.4]],
 ['red',[1045,-20],[1033,-16.4],[1057.2,-16.4]],['Nred',[1045,-20],[1033,-28],[1033,-16.4]],['wing',[1356,-20],[1344,-18],[1368,-18]],['Nwing',[1356,-20],[1344,-25.1],[1344,-18]]])W[n]=[...A(...p),...A(...l),...A(...r)];
const PALE=[.6,.6,.58],DARK=[.05,.052,.056],GRAPH=[.055,.058,.064],RED=[.4,.03,.025],WHITE=[.68,.68,.66],STEEL=[.42,.43,.44],TURQ=C('#3f8f8c'),BLUE=C('#44668f'),NAVY=C('#34486a'),GREEN=C('#3f8a5a'),YELLOW=C('#c2a14c'),MAROON=C('#6d2430'),UMBER=C('#4a342a'),BROWN=C('#6a4a35'),CREAM=C('#d9cba4'),GREY=C('#8d9092'),GRANITE=C('#64504a'),PURPLE=C('#494263'),BRICK=C('#7d7268'),SKY=C('#527f98');
/** the fronts, wall by wall, in the words of elif-serkebaev.js: p sheet, w show window, b board, c cover, r shutter, g dark glass, d door */
const FACE={
 w167:[['p',732.2,745,-1.4,.9,.12,C('#b08f56')],['p',735.6,741.4,4,16.6,.1,C('#8d7160')]],w181:[['b',768.6,775.4,3.5,.7,C('#a02c26')]],
 // the fruit shop under a long board; the trade house: white sheets, yellow round the windows, red frames below, a blue board
 fru:[['b',801.7,808.5,3.1,.8,NAVY],['d',804.2,'food',BROWN,2.4],['p',801.6,802.7,-1,2.6,.1,GREY]],
 tra:[['p',812.4,832.6,6.7,7.6,.5,C('#b3aa92')],['p',812.4,832.6,3.3,3.9,.24,PALE],...[814.6,818,821.4,824.8,828.2].map(s=>['p',s-.95,s+.95,4.1,6.3,.1,C('#b5a36c')]),...[814.6,818,821.4,824.8,828.2].map(s=>['g',s-.65,s+.65,4.4,6]),['w',813,816.6,'food',RED,.7,3],['d',819.2,'pharmacy',RED],['w',822.4,825.6,'clothes',RED,.7,3],['d',828.4,'showcase',RED],['b',825,832.4,4,.9,NAVY],['p',812.4,832.6,-1.4,.6,.1,C('#8f8a80')]],
 Ntra:[['p',0,8.4,6.7,7.6,.3,C('#b3aa92')],['p',0,1,-1,6.7,.12,C('#b5a36c')]],
 // the row before 195 and 192: grey brick under a ribbed band, then low fronts with a board each
 cor:[['p',1085,1093.5,3.5,5.1,.24,C('#a5a5a1')]],Ncor:[['p',0,5.4,3.5,5.1,.24,C('#a5a5a1')],['b',.6,4.8,4.3,.72,C('#2f8fa8')],['w',.7,4.7,'cafe',BROWN,1.2,2.8]],ra:[['p',1100.2,1104.9,3.2,4.3,.14,MAROON]],
 rb:[['p',1104.9,1116.4,3.9,4.3,.2,C('#c4c4c0')]],
 // the clinic: a white porch, the optician behind dark glass
 por:[['p',1186,1196,4.4,5.3,.2,PALE]],Npor:[['p',0,3,4.4,5.3,.2,PALE]],opt:[['p',1200,1210.6,3.5,4.5,.3,PALE],['w',1200.2,1203.8,'clinic',DARK,.5,3.2],['w',1208.2,1210.4,'clinic',DARK,.5,3.2]],Sopt:[['p',0,3,3.5,4.5,.3,PALE],['w',.3,2.7,'clinic',DARK,.5,3.2]],
 w215a:[['p',1323.7,1335.3,4.2,7.3,.1,WHITE],['c',1324.4,1330.4,3.4,1.1,TURQ],['w',1325,1330,'clinic',PALE,.8,2.9]],N215a:[['p',0,15.3,4.2,7.3,.1,WHITE]],
 // 91/5: black glass, a band of brown stone, the glazed storey of a clinic, a board; the same round its northern corner
 w915:[['p',1476.8,1494.7,3.7,4.9,.2,BRICK],['w',1477.4,1494,'office',DARK,.2,3.6],['b',1479,1488,8.4,.7,C('#2f6f62'),'СТОМАТОЛОГИЯ']],N915:[['p',0,46,3.7,4.9,.2,BRICK],['w',.4,45.6,'office',DARK,.2,3.6]],
 // 93: shops below the ribbons of glass
 w93:[['p',1598,1635.2,-1.6,.9,.12,C('#6f665c')],['p',1598,1635.2,3.4,3.75,.9,PALE],['w',1600,1604.4,'food',BROWN,.8,2.9],['w',1606,1610.4,'food',BROWN,.8,2.9],['b',1599.4,1610.8,4.1,.62,C('#9fb4b8')],['b',1619.6,1629.6,4.1,.62,GREEN],['w',1629.4,1633.6,'office',BROWN,.8,2.9]],
 w13:[['b',1645.6,1649.6,4,1.6,C('#4f8fa8')],['b',1651.6,1654.4,4,1.6,C('#c98a3c')]],sta:[['p',1645.2,1655.2,2.5,3.1,1.2,GRAPH],['w',1646,1650,'food',GRAPH,.9,2.4],['r',1651,1654.4,2.4,GREY]],
 // the florists: white frames, red boards at the northern end
 flo:[['b',842,852,3.7,.66,C('#a02c26')],['p',852,900.4,3.42,3.98,.2,PALE],...[844.6,855.4,865,874.4,884.6,893.8].map(s=>['w',s-1.7,s+1.7,'flowers',WHITE,.4,3])],
 e905:[['p',904.8,917.3,3.7,4.5,.2,PALE],['w',905.2,908.6,'food',WHITE,.4,3.1],['w',913,917,'food',WHITE,.4,3.1]],
 e948:[['p',922,973,4,4.9,.24,C('#c9c4b6')],['w',922.8,931,'food',WHITE,.4,3.2],['p',937.6,941.2,-1,3.9,.1,YELLOW],['p',947,951,-1,3.9,.1,YELLOW],['w',938,940.9,'food',YELLOW,.5,3.1],['w',947.3,950.7,'food',YELLOW,.5,3.1],['c',953,961,3.5,1.6,GREEN],['w',953.6,960.4,'food',WHITE,.5,3.1],['w',962.6,972.4,'cafe',WHITE,.4,3.2]],
 rest:[['w',984.8,989.6,'cafe',UMBER,.3,3],['w',994,998.6,'cafe',UMBER,.3,3],['b',985.6,997.6,3.9,.5,RED]],Nrest:[['w',1,13.8,'cafe',UMBER,.3,3]],
 // the shop of red-brown tiles: a long cream band with boards, a deep cover at the door
 red:[['p',1033,1057.2,3.6,4.9,.4,CREAM],['b',1035,1043.4,4.25,.7,GREEN,null,.5],['b',1045,1050.6,4.25,.6,C('#c9702c'),null,.5],['b',1051.2,1056.6,4.25,.8,C('#2f8f6a'),'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',.5],['p',1036.4,1043.6,3.4,3.65,2.6,CREAM],['w',1033.6,1036.6,'clothes',PALE,1,2.6],['w',1044.6,1047,'clothes',PALE,1,2.6],['p',1033,1057.2,-1.4,.5,.12,GRANITE]],Nred:[['p',0,11.6,3.6,4.9,.4,CREAM],['b',5,10.6,4.25,.7,GREEN,null,.5],['p',0,11.6,-1.4,.5,.12,GRANITE]],
 // 230a: purple and dark glass on the ground floor; 232a: low shops, each with its board, under one white cover
 e230a:[['p',1060,1087.2,3.4,4.1,.5,GRAPH],['w',1067.4,1074.6,'clothes',PURPLE,.3,3.1],['w',1082.4,1086.8,'food',PURPLE,.3,3.1],['p',1060,1061.4,-1,3.4,.2,C('#4a5fa0')]],N230a:[['p',0,13.2,3.4,4.1,.5,GRAPH],['w',2,12,'clothes',PURPLE,.3,3.1]],
 e232a:[['p',1112.7,1122.7,3.9,4.7,1.1,WHITE]],f232a:[['p',1122.9,1140.7,3.9,4.7,1.1,WHITE],['w',1129.4,1131.5,'food',WHITE,.5,3],['w',1137.4,1140.4,'food',WHITE,.5,3]],
 N234:[['b',9.4,16,4.6,1.1,C('#3d4f48'),'Ателье'],['p',0,16.3,-1.4,.6,.1,C('#7d7468')]],e234:[['p',1163,1183.2,-1.4,.6,.1,C('#7d7468')],['w',1166,1169.4,'office',BROWN,.9,2.8],['w',1176,1180,'office',BROWN,.9,2.8],['c',1171,1174.6,3.2,1.4,UMBER]],
 // 236b: a high plinth of red granite, boards at the southern part; a glazed entry at the blind northern wall
 e236b:[['p',1255,1352,-2,1,.14,GRANITE],['b',1269,1278,4.1,.6,BLUE],['b',1318,1330,4.1,.8,WHITE],['b',1318,1333,7.6,.7,WHITE],['b',1335,1342,4.1,.8,C('#a83a34')]],N236b:[['p',0,37.6,-2,1,.14,GRANITE],['g',24,30,1.2,6.2],['c',23,31,3.2,1.6,C('#a9a496')]],
 wing:[['p',1344,1368,3.2,4.1,.2,PALE],['p',1344,1368,6.2,7.1,.3,PALE],['g',1344.6,1367.4,4.3,6],['g',1344.6,1358.8,.5,3],['g',1364.4,1367.6,.5,3],['b',1352,1358.6,3.7,1.2,C('#8c2436'),'КӨШІРМЕ • КОПИЦЕНТР'],['p',1344,1368,-1.4,.4,.12,GRANITE]],Nwing:[['p',0,7.1,3.2,4.1,.2,PALE],['p',0,7.1,6.2,7.1,.3,PALE],['g',.4,6.8,4.3,6],['g',.4,6.8,.5,3]],
 e1493:[['p',1465,1521,-1.4,.8,.1,C('#8f7a54')],['c',1466,1474,3.2,1.2,BLUE],['w',1466.4,1473.6,'food',BLUE,.7,2.9],['w',1509,1518,'food',YELLOW,.8,2.9]],
 // 68: a yellow shop under a band of six colours, ochre above with a blue strip; the wash behind it in dark red
 e68:[['p',1546,1558.4,-1,3.3,.1,C('#a8935c')],['w',1547,1550.4,'food',YELLOW,.7,2.7],['d',1553.4,'food',YELLOW],...['#a3564e','#b58550','#b8a763','#66896a','#5a7f9a','#6d5f86'].map((c,i)=>['p',1546,1558.4,3.3+i*.13,3.43+i*.13,.6-i*.05,C(c)]),['b',1549.6,1555.4,4.6,.9,NAVY],['p',1551.4,1552.6,5.1,7.4,.12,SKY]],N68:[['p',24.3,36.3,-1,3.3,.1,C('#a8935c')],...['#a3564e','#b58550','#b8a763','#66896a','#5a7f9a','#6d5f86'].map((c,i)=>['p',24.3,36.3,3.3+i*.13,3.43+i*.13,.6-i*.05,C(c)])],
 e1578:[['p',1571.7,1583.9,3.4,4.1,.16,PALE],['b',1572,1575.4,4.9,.8,DARK]],
 // 70: white sheets, a blue field, a long purple board, red and lilac panels below; a bay of brown glass, bright blue sheets at the southern end
 e70:[['p',1595.5,1623,4.2,7.7,.1,C('#d3d3cf')],['p',1609,1615,4.4,7.4,.16,C('#7f9fae')],['p',1595.6,1622.6,3.2,4.2,.4,PURPLE],['p',1595.5,1623,-1.6,.8,.1,C('#5f5a60')],['p',1595.6,1599,.8,3.2,.12,C('#7a4045')],['p',1602.4,1605,.8,3.2,.12,C('#a58fb0')],['w',1605.4,1612.4,'showcase',PURPLE,.7,3],
  ['p',1623,1635,4,7.5,.3,C('#5c3a30')],['p',1623,1624.6,-1.4,4,.3,C('#5c3a30')],['p',1631.6,1635,-1.4,4,.3,C('#5c3a30')],['g',1624,1628.8,4.2,6.8],['g',1629.4,1634.4,4.2,6.8],['p',1635,1649.5,-1.4,7.7,.14,SKY],['p',1637.4,1643.4,3.6,7,.18,C('#c9c44a')],['b',1636,1645,7.2,.8,WHITE],['g',1637,1643,.9,3],['p',1645,1649.5,3.4,6.6,.2,DARK]],N70:[['p',0,39.5,4.2,7.7,.1,C('#d3d3cf')],['p',0,39.5,-1.6,.8,.1,C('#5f5a60')]],
 e72:[['p',1673.2,1689,-1.4,.9,.12,C('#6d6a66')],['p',1673.2,1689,3.6,4,.3,C('#6d6a66')]]};
/** pickets of welded strips, each bay in its own paint, on two rails between posts; g = the side of the street */
function pickets({S,X,Z,here,y,rod,bars,box},s0,s1,d,h,paint,bay=2.6){const n=Math.max(1,Math.round((s1-s0)/bay)),l=(s1-s0)/n;for(let i=0;i<n;i++){const a=A(s0+i*l,d),b=A(s0+(i+1)*l,d);if(!here(...a))continue;const c=paint[i%paint.length],p=(q,v)=>[q[0]-X,y(...q)+v,q[1]-Z],L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L];
 for(const o of[0,.06])bars.quad(...[[a,.12],[b,.12],[b,h],[a,h]].map(([q,v])=>{const r=p(q,v);return[r[0]+t[0]*o,r[1],r[2]+t[1]*o]}),[-t[1],0,t[0]],[0,0,l,0,l,1,0,1],c);for(const v of[.4,h-.3])rod(S.met,p(a,v),p(b,v),.03,c);box(S.met,...p(a,h/2),t[0],t[1],.09,h+.2,.09,c.map(v=>v*.8))}}
/** two leaves of a gate of sheets in a frame, l wide */
const gate=(q,l,h,c)=>{if(!q)return;for(const g of[-1,1]){q.B(q.S.met,g*l/4,0,h/2+.06,l/2-.06,h,.05,c,false);for(const v of[.2,h/2,h-.04])q.B(q.S.met,g*l/4,0,v,l/2-.06,.07,.1,c.map(k=>k*1.2),true);q.B(q.S.met,g*l/2,0,h/2,.12,h+.3,.12,c.map(k=>k*.7),false)}};
/** a pillar of rough grey stone */
const pillar=(q,h=2.3,c=C('#8f8d88'))=>{if(!q)return;q.B(q.S.trim,0,0,h/2-.1,.5,h+.2,.5,c,false);q.B(q.S.trim,0,0,h+.05,.62,.1,.62,c.map(v=>v*1.2),true)};
/** a post of soft plastic, red with white bands: it bends under a wheel, so it is not solid */
const flap=q=>{if(!q)return;q.B(q.S.met,0,0,.04,.32,.08,.32,DARK,false);for(let k=0;k<5;k++)q.B(q.S.met,0,0,.17+k*.17,.13,.171,.13,k%2?WHITE:RED,false)};
export function draw(kit){const{S,rod,here,y,X,Z}=kit,{wall,place,noSill}=dress(kit,{W,FACE,UNDER:new Set(['w181','w167']),leg,A}),solid=(U,u,o,r)=>{const p=U.at(u,0,o);(kit.T.posts??=[]).push({x:p[0],z:p[2],r,k:'post'})},glass=(U,a,b,h0,h1,o,c)=>S.gl.quad(U.at(a,h0,o),U.at(b,h0,o),U.at(b,h1,o),U.at(a,h1,o),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],c);
 let U;
 // ---- the clinic: white sheets, bands of grey and strips of blue glass from the ground to the roof, two dark storeys at the foot
 const CLI={lv:6,h:22.4,bay:3.1,win:[1.25,1.5],sill:1,panes:1,color:C('#cdd1d3'),frame:C('#8d9296'),joint:.9,foot:C('#5b5f63')};
 for(const[n,seed]of[['cliN',1],['cliS',2],['Ncli',3],['Scli',4]])if(U=wall(n)){cladFront(kit,U,{...CLI,seed,field:(i,l)=>l<1?C('#5f666b'):l===3||l===5?C('#b4babd'):null});if(n!=='Ncli'&&n!=='cliN')for(let u=3.1;u<U.L-2;u+=6.2)U.B(S.trim,u,12.6,.07,.7,19,.1,C('#7f9db8'))}
 // ---- 91/5: a white grid at the street end, bays of brown and white by turns, a turquoise rim; white balconies with black rails at the south-eastern corner
 const LIGHT=C('#d6d5d0'),RIM=C('#3f9f96');
 if(U=wall('N915')){bayStripes(kit,U,[...[0,1,2,3,4,5].map(i=>[i,2,14,LIGHT]),...[9,10,11,16,17,18,23,24,25,30,31,32].map(i=>[i,2,13,LIGHT])],{lv:16,h:56,open:[4,10,17,24,31],slab:C('#b9b6ae')});tinParapet(kit,U,{h0:55,h1:56.2,o0:.1,o1:.3,step:2.4,color:RIM});glass(U,.4,45.6,5.1,8,.12,[.09,.11,.12]);for(let u=.4;u<46;u+=1.9)U.B(S.met,u,6.55,.14,.07,2.9,.08,GRAPH)}
 if(U=wall('w915')){bayStripes(kit,U,[0,1,2,3,4].map(i=>[i,2,16,LIGHT]),{lv:16,h:56});tinParapet(kit,U,{h0:55,h1:56.2,o0:.1,o1:.3,step:2.4,color:RIM});glass(U,.3,U.L-.3,5.1,8,.12,[.09,.11,.12]);for(let u=.3;u<U.L;u+=1.9)U.B(S.met,u,6.55,.14,.07,2.9,.08,GRAPH);
  for(let j=3;j<16;j++){const h=.7+j*55/16;U.B(S.trim,2.9,h-.1,.95,5.8,.3,1.9,LIGHT);U.B(S.met,2.9,h+.98,1.84,5.7,.06,.06,GRAPH);U.B(S.met,2.9,h+.5,1.84,5.7,.8,.03,[.12,.125,.13]);for(const u of[.06,5.74])U.B(S.met,u,h+.5,.95,.03,.95,1.8,[.12,.125,.13])}}
 // ---- 91/1: a white grid with columns of dark balconies, the northern end nearly black between white bands
 if(U=wall('w911')){const n=21;bayStripes(kit,U,[[n-1,2,16,C('#4a4441')],[n-2,2,16,C('#4a4441')]],{lv:16,h:56,open:[8,10,12,14,16,18],slab:C('#55585b')});for(let j=3;j<16;j+=2)U.B(S.trim,U.L-3,.7+j*55/16,.1,6,.42,.2,LIGHT)}
 if(U=wall('N911')){bayStripes(kit,U,[0,1,2,3,4].map(i=>[i,2,16,C('#4a4441')]),{lv:16,h:56});for(let j=3;j<16;j+=2)U.B(S.trim,U.L/2,.7+j*55/16,.1,U.L,.42,.2,LIGHT)}
 for(const n of['foot','Nfoot'])if(U=wall(n)){cladFront(kit,U,{lv:2,h:8.3,bay:5.6,win:[4.4,2.6],sill:.5,panes:3,color:BRICK,frame:DARK,foot:C('#5f564e'),joint:.36,seed:5});for(let u=.1;u<U.L-.5;u+=2.8){const v=Math.min(U.L-.05,u+2.76);glass(U,u,v,8.75,9.7,.1,[.2,.25,.27])}U.B(S.met,U.L/2,9.73,.1,U.L-.1,.06,.06,GRAPH)}
 // the dark roof between the towers on two pairs of leaning legs
 {const q=place(1504,31);if(q){q.B(S.met,0,0,6.9,15.6,.9,6.4,GRAPH,true);q.B(S.met,0,-3.24,6.9,15.6,.7,.04,C('#6d7072'),true);for(const u of[-5.4,5.4])for(const g of[-1,1]){q.rod(S.met,[u,-2.2,-.1],[u+g*1.5,-2.2,6.5],.17,GRAPH);q.post(u,-2.2,.4)}}}
 // ---- 93: ribbons of glazed loggias, two brown pipes over the blind end, a net of pale squares on its upper part
 if(U=wall('w93'))ribbonFront(kit,U,{lv:10,h:32,cell:5.2,open:.1,seed:3,parapet:C('#6d6257'),side:C('#8d8273')});
 if(U=wall('N93')){U.B(S.trim,U.L/2,15.9,.04,U.L,32,.08,C('#8f8577'));U.B(S.trim,U.L/2,29,.06,U.L-.4,5,.1,C('#a59b8c'));for(let i=1;i<10;i++)U.B(S.trim,.2+i*(U.L-.4)/10,29,.115,.06,5,.02,C('#7d7367'));for(let j=1;j<5;j++)U.B(S.trim,U.L/2,26.5+j,.115,U.L-.4,.06,.02,C('#7d7367'));for(const u of[2.3,3.1])rod(S.met,U.at(u,-.2,.42),U.at(u,34.4,.42),.2,C('#4a332b'));for(const h of[3,8.4,14,19.6,25,30.6])U.B(S.met,2.7,h,.22,1.5,.1,.44,C('#4a332b'))}
 // ---- 95: a tall portal of beige stone with a pointed window, lattices of dark metal on glass, a dark plinth
 if(U=wall('w95')){const L=U.L,pt=(u,w,h0,h1,h2,o,m,c,uv=null)=>{const N=[U.nx,0,U.nz];m.quad(U.at(u-w,h0,o),U.at(u+w,h0,o),U.at(u+w,h1,o),U.at(u-w,h1,o),N,uv,c);m.quad(U.at(u-w,h1,o),U.at(u+w,h1,o),U.at(u+w*.62,h1+(h2-h1)*.66,o),U.at(u-w*.62,h1+(h2-h1)*.66,o),N,uv,c);m.quad(U.at(u-w*.62,h1+(h2-h1)*.66,o),U.at(u+w*.62,h1+(h2-h1)*.66,o),U.at(u,h2,o),U.at(u,h2,o),N,uv,c)},P=C('#d3c1a2'),m=L-9.1;
  for(const[a,b]of[[0,6.5],[14,L]])U.B(S.trim,(a+b)/2,.1,.08,b-a,1.6,.16,C('#4d4a47'));for(const e of[-4.6,4.6])U.B(S.trim,m+e,5.4,.35,1,11,.7,P);U.B(S.trim,m,10.7,.35,10.2,1.2,.7,P);U.B(S.trim,m,11.4,.3,10.6,.3,.9,P);U.B(S.met,m,7,.06,8.2,6.2,.08,[.04,.045,.056]);
  honeyScreen(kit,U,m,3.9,10,{w:8.2,r:.55,depth:.24,color:C('#2f3136'),holes:[[0,5.8,2.9,4.4]],deep:false});pt(m,1.45,3.95,6.6,9,.26,S.trim,P);pt(m,1.15,4.1,6.5,8.6,.29,S.gl,[.1,.13,.17],[.3,.25,.7,.25,.7,.75,.3,.75]);
  U.B(S.met,L-1.9,6.4,.35,3.7,4.2,.6,[.04,.045,.056]);honeyScreen(kit,U,L-1.9,4.3,8.6,{w:3.6,r:.5,depth:.72,color:C('#2f3136'),deep:false});U.B(S.met,2.4,5.2,.06,3.6,4.4,.08,[.04,.045,.056]);honeyScreen(kit,U,2.4,3,7.4,{w:3.6,r:.5,depth:.24,color:C('#2f3136'),deep:false});sign(kit,U,2.4,4.4,8.7,{color:C('#b7a486'),text:'Дәмхана',height:1.2,offset:.16})}
 if(U=wall('N95')){U.B(S.trim,U.L/2,.1,.08,U.L+.1,1.6,.16,C('#4d4a47'));U.B(S.met,2.1,6.4,.35,4,4.2,.6,[.04,.045,.056]);honeyScreen(kit,U,2.1,4.3,8.6,{w:3.9,r:.5,depth:.72,color:C('#2f3136'),deep:false});for(const u of[8.4,14,19.6]){U.B(S.met,u,5.4,.06,3.4,4.2,.08,[.04,.045,.056]);honeyScreen(kit,U,u,3.3,7.6,{w:3.4,r:.5,depth:.24,color:C('#2f3136'),deep:false})}}
 for(const s of[1668.4,1675,1679.4,1683.6])marketTent(place(s,15.4),{w:2.6,h:2.5,cloth:C('#d0cdc4')});
 // ---- 236: tall brown windows, a long board, a round roof over a foyer of brown glass, letters under the roof
 if(U=wall('e236')){const L=U.L,n=10,a=1,b=L-1,p=i=>{const t=-1+2*i/n;return[a+(b-a)*i/n,2.6+2.5*(1-t*t)]},G=C('#5a4032');U.B(S.trim,L/2,-.5,.1,L+.1,2.6,.2,C('#74463c'));for(const u of[3.4,12.4])for(const[h0,h1]of[[5.9,8],[8.7,12]]){U.B(S.trim,u,(h0+h1)/2,.05,2.1,h1-h0,.1,G);glass(U,u-.95,u-.04,h0+.1,h1-.1,.11,[.1,.08,.07]);glass(U,u+.04,u+.95,h0+.1,h1-.1,.11,[.12,.095,.08])}
  for(let i=0;i<n;i++){const q=p(i),r=p(i+1),g=[.095,.07,.055].map(v=>v*(.85+.3*(i%3)/2)),N=[U.nx,0,U.nz];S.gl.quad(U.at(q[0],.8,1.5),U.at(r[0],.8,1.5),U.at(r[0],r[1],1.5),U.at(q[0],q[1],1.5),N,[.3,.25,.7,.25,.7,.75,.3,.75],g);S.met.quad(U.at(q[0],q[1],2),U.at(r[0],r[1],2),U.at(r[0],r[1]+.1,-.05),U.at(q[0],q[1]+.1,-.05),[0,1,0],null,G);S.met.quad(U.at(r[0],r[1]-.04,2),U.at(q[0],q[1]-.04,2),U.at(q[0],q[1]-.04,0),U.at(r[0],r[1]-.04,0),[0,-1,0],null,G.map(v=>v*.6));U.B(S.met,q[0],(q[1]+.8)/2,1.52,.08,q[1]-.8,.08,G);rod(S.met,U.at(q[0],q[1],2),U.at(r[0],r[1],2),.09,G)}
  for(const e of[a,b])U.B(S.trim,e,1.6,.75,.12,2.2,1.5,C('#74463c'));U.B(S.trim,L/2,.1,.8,b-a,1.4,1.6,C('#74463c'));solid(U,a,1.4,.3);solid(U,b,1.4,.3);U.B(S.met,L/2,1.9,1.53,b-a,.07,.05,G);
  sign(kit,U,16.6,7,6.6,{color:WHITE,height:.9});U.B(S.met,16.6,6.6,.3,6.2,.4,.03,RED);U.B(S.trim,L/2,12.7,.15,L+.2,.3,.4,C('#c4b690'))}
 if(U=wall('N236'))U.B(S.trim,U.L/2,-.5,.1,U.L+.1,2.6,.2,C('#74463c'));
 // ---- 72: yellow and coral fields between white ones
 if(U=wall('N72'))bayStripes(kit,U,[[1,1,9,'#b8995f'],[2,1,9,'#b8995f'],[5,3,6,'#ab7a69'],[6,3,6,'#ab7a69'],[7,6,9,'#b8995f'],[10,1,5,'#b8995f'],[11,1,5,'#b8995f'],[12,5,9,'#b8995f'],[15,2,5,'#ab7a69'],[16,2,5,'#ab7a69'],[17,5,9,'#b8995f'],[18,5,9,'#b8995f'],[21,1,9,'#b8995f'],[22,1,4,'#ab7a69']].map(([i,a,b,c])=>[i,a,b,C(c)]),{lv:10,h:32.6,low:1,foot:C('#8d8a84')});
 if(U=wall('e72'))bayStripes(kit,U,[[0,1,9,'#b8995f'],[2,3,6,'#ab7a69'],[3,3,6,'#ab7a69'],[4,6,9,'#b8995f']].map(([i,a,b,c])=>[i,a,b,C(c)]),{lv:10,h:32.6});
 // ---- 70: the steps of the shop with blue rails
 if(U=wall('e70')){for(const h of[.5,1])for(const[a,b]of[[2,13]])U.B(S.met,(a+b)/2,h,4.4,b-a,.05,.05,NAVY);for(let i=0;i<=8;i++)U.B(S.met,2+i*11/8,.5,4.4,.05,1.1,.05,NAVY)}
 // ---- 203: boarded yellow gable
 if(U=wall('N203')){const o=.06,N=[U.nx,0,U.nz],c=C('#c08f3a');S.trim.quad(U.at(.1,3.3,o),U.at(U.L-.1,3.3,o),U.at(U.L/2,5.7,o),U.at(U.L/2,5.7,o),N,null,c)}
 // ---- west: painted pickets and turquoise gates of the kindergarten, turquoise bars before the hedge, green nets over its yard
 const LOT=['#b89a3f','#3f6f9a','#6d4f3f','#8a4436','#b89a3f','#5a5f6a'].map(c=>C(c));pickets(kit,838,841,13.5,2,LOT);pickets(kit,849,868.6,13.5,2,LOT);for(const s of[841.2,848.8])pillar(place(s,13.5),2.2,TURQ);gate(place(870.1,13.5),3,2.2,TURQ);pickets(kit,871.6,877.6,13.5,2,[C('#8a4436'),TURQ]);gate(place(879.3,13.5),3.4,2.2,TURQ);pickets(kit,881,890.6,13.5,2,[TURQ]);pickets(kit,890.6,935,13.5,2,[TURQ],3);
 for(const[a,b]of[[897,905],[906,914],[915,923],[924,931]])for(let k=0;k<4;k++){const H=[3.4,2.9,2.8,3.1,3.7],p=(s,d,h)=>{const q=A(s,d);return here(...A(a,16))?[q[0]-X,y(...A((a+b)/2,17))+h,q[1]-Z]:null},d0=14.4+k*1.3,d1=d0+1.3;if(!p(a,d0,0))continue;const Q=[p(a,d0,H[k]),p(b,d0,H[k]+.2),p(b,d1,H[k+1]+.2),p(a,d1,H[k+1])],g=C('#3f6a58').map(v=>v*(.9+k*.06));S.trim.quad(...Q,[0,1,0],null,g);S.trim.quad(Q[3],Q[2],Q[1],Q[0],[0,-1,0],null,g.map(v=>v*.6));if(!k||k===3)for(const s of[a,b]){const q=place(s,k?19.6:14.4);if(q)q.rod(S.met,[0,0,-.2],[0,0,k?3.8:3.6],.04,TURQ)}}
 // blue gates between pillars of grey stone, a dark one beside them
 for(const s of[939.4,942.8,946.6,950.6,952.6,958.4,963.4])pillar(place(s,13.3));for(const[s,l]of[[941.1,2.9],[944.7,3.3],[951.6,1.5],[955.5,5.3]])gate(place(s,13.3),l,2,C('#5b88a8'));gate(place(960.9,13.3),4.5,2.2,C('#3f302a'));
 // pillars of red-brown brick with pale bars before the college, the yellow gate, the hut of the guard
 const PILLAR={step:3.4,h:2.1,w:.5,iron:1.95,stone:C('#6f5850'),base:C('#6f5850'),balls:false};pillarFence(kit,A(988,13.4),A(1000,13.4),PILLAR);pillarFence(kit,A(1003.4,13.4),A(1033,13.4),PILLAR);pillarFence(kit,A(1033,13.4),A(1062.6,13.4),PILLAR);gate(place(1001.7,13.4),3.2,1.9,C('#a88f4a'));guardBooth(place(1005,17.4),{size:2.6,wall:C('#d3d1ca'),roof:C('#8c3a32')});
 // the brown cover of the oil shop, turquoise gates, grey sheets as far as the clinic, black bars before it
 {const q=place(1119.2,15.4);if(q){q.B(S.met,0,0,3.3,4.6,.8,3,UMBER,true);q.B(S.met,0,-1.54,3.3,4,.5,.04,C('#a8502c'),true);for(const u of[-2.1,2.1])q.rod(S.met,[u,-1.3,-.1],[u,-1.3,3],.06,DARK)}}
 gate(place(1119.2,13.9),3.8,2,C('#5f6062'));gate(place(1123.2,13.7),3.6,2,TURQ);gate(place(1127,13.6),3.2,2,TURQ);tinFence(place,1131.2,1178,13.5,{h:2.1,color:C('#8f9290'),side:-1,seed:4});pickets(kit,1178,1186,13.5,1.7,[[.03,.032,.036]],2.7);pickets(kit,1196.6,1212,13.5,1.7,[[.03,.032,.036]],2.6);
 // a low wall under the bars after Baikadamov, dark red sheets before 219
 lowWall(place,1236,1322,14.4,{h:.6,color:C('#a39e92')});tinFence(place,1340,1360,13.4,{h:2,color:C('#5a2c2b'),side:-1,seed:7});tinFence(place,1363,1396,13.4,{h:2,color:C('#5a2c2b'),side:-1,seed:9});gate(place(1361.5,13.4),2.8,2,C('#4a2424'));
 marketTent(place(811,12.9),{w:3.2,h:2.5,cloth:C('#4f8f4a')});
 // ---- rails at the crossing of Zhuravlev: blue posts, yellow pipes
 for(const[s,l]of[[1090.9,4.4],[1099.8,7.2]])pipeRail(place(s,9.4),l,[C('#2f7fb5'),C('#d9b53a')],1);for(const s of[1060.8,1071.4,1092])pipeRail(place(s,-9.4),6.8,[C('#2f7fb5'),C('#d9b53a')],1);
 // ---- the banners over the road before it, the boards of the school, signs along the street
 cameraPortal(kit,A(1088,-8.8),A(1088,8.8),{h:6.6,posts:[PALE,PALE],beam:PALE});childrenBanner(place(1088,3.4));childrenBanner(place(1088,-3.4));
 for(const[s,d,g]of[[1080.4,9.4,-1],[1086.2,-9.2,1],[908,9.2,-1],[914,-9.2,1],[1442.6,9.2,-1],[1449,-9.2,1]])roadSign(place(s,d),{kind:'cross',g,w:.8});
 childrenBoard(place(988,9),{limit:40});childrenBoard(place(1029,9.2));for(const[s,d,g]of[[955.8,9.8,-1],[1104,9.6,-1],[1240,9.8,-1],[1343.6,9.6,-1],[709,8.8,-1],[797,-9.8,1],[1258,-9.8,1]])noStopSign(place(s,d),{g,plate:false});
 limitSign(place(1382.6,9.2),{n:40});roadSign(place(1586,9.4),{kind:'parking',g:-1});roadSign(place(1648,9.8),{kind:'parking',g:-1});laneBoard(place(1181,12),{});
 namesBoard(place(1178,9.2),[['↑','ХОДЖАНОВА'],['→','БАЙКАДАМОВА']],{g:-1});namesBoard(place(1595.6,10),[['→','ХОДЖАНОВА']],{g:-1});
 for(const[a,b]of HATCH)for(let s=a+3;s<b-1;s+=8.2)flap(place(s,0));
 // ---- the wires
 const[,,ux,uz]=leg(1200);trolley(kit,[[678,9],...WPOST].map(([s,d])=>[...A(s,d),1,d]),uz,-ux);trolley(kit,[[673.4,-8.8],...EPOST].map(([s,d])=>[...A(s,d),-1,-d]),-uz,ux)}
