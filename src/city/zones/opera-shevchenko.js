// Zone opera: Shevchenko street from Abylai Khan west to Seifullin avenue, 700 m, one way to the west. Outlines and addresses come from OpenStreetMap; storeys and looks come from pictures that were only looked at: KartaView drives 4812393 of March 2022 (without leaves),
// 6019513, 6129209, 6204841, 6312969 of autumn 2022; the pages of the houses Nur-Ay (kn.kz), Molodezhny (korter.kz) and Karatal (cremap.kz). Houses the trees hide (numbers 77, 73, 76, 72) and the two on the list of renewed fronts (Shevchenko 65, Zheltoksan 156) are left as the rules draw them. Format: README.md here.
import {SHOP} from './kit.js';import {PALE,WHITE,STEEL,DARK,walls,shops} from './opera-kit.js';
const NUR=(lv,h)=>({lv,kind:3,k:11,sd:.6,wall:'#dcdcd8',h,shape:0}),BLOCK=(lv,wall,h,o)=>({lv,kind:4,k:7,sd:.5,wall,h,shape:0,...o});
export const houses=[
 // the south side from Seifullin: the grey institute under a green roof beyond the avenue, Nur-Ay with its tower at Mauletov street, Karatal, the tall house Shanyrak, the long institute with a portico, a brick house, number 80 over its shops
 [-1596,1524,BLOCK(8,'#a39a8c',31)],[-1621,1506,BLOCK(8,'#a39a8c',31)],[-1523,1503,NUR(10,33)],[-1495,1500,NUR(10,33)],[-1460,1498,NUR(10,33)],[-1399,1502,NUR(13,42.4)],[-1350,1491,{lv:11,kind:4,k:5,sd:.5,wall:'#5f86bd',h:37,shape:0}],[-1307,1514,{lv:18,kind:3,k:11,sd:.6,wall:'#d3c4aa',h:56.4,shape:0}],
 [-1240,1475,BLOCK(5,'#b9ab95',19.4)],[-1111,1486,{lv:4,kind:3,k:0,sd:.5,wall:'#a8927e',h:13.8,shape:1,roof:'#5c6660'}],[-1068,1457,BLOCK(5,'#cdbd9f',19)],
 // the north side: the dark pavilion with a teal roof, Molodezhny in two blocks and the white round house behind it (the map gives the blocks three storeys), the pinkish house with shops, the pale stone house at Zheltoksan
 [-1515,1428,SHOP(1,'#3f3b37',{h:4.8,shape:1,roof:'#3d5f5a'})],[-1465,1430,{lv:12,kind:4,k:0,sd:.2,wall:'#dcc9a0',h:39.4,shape:0}],[-1462,1376,{lv:12,kind:4,k:0,sd:.2,wall:'#dcc9a0',h:39.4,shape:0}],[-1504,1385,{lv:14,kind:3,k:11,sd:.6,wall:'#e4e1d9',h:45.2,shape:0}],
 [-1186,1410,{lv:4,kind:4,k:0,sd:.5,wall:'#b89e8b',h:13.8,shape:1,roof:'#6a5a50'}],[-1050,1386,BLOCK(5,'#c8b694',17)]];
/** the verges are planted anew below, by the pictures */
export const clear=[[[-1550.6,1460.9],[-1498.6,1456.2],[-1446.6,1451.6],[-1447.5,1441.3],[-1499.5,1446],[-1551.5,1450.6]],
 [[-1549.4,1474.2],[-1497.4,1469.6],[-1445.4,1464.9],[-1444.6,1474.2],[-1496.6,1478.8],[-1548.6,1483.5]],
 [[-1424.5,1449.7],[-1383.9,1446.4],[-1343.2,1443.1],[-1302.5,1439.9],[-1303.1,1432.6],[-1343.8,1435.9],[-1384.5,1439.1],[-1425.1,1442.4]],
 [[-1423.5,1463],[-1382.8,1459.8],[-1342.1,1456.5],[-1301.5,1453.2],[-1300.4,1466.5],[-1341.1,1469.7],[-1381.7,1473],[-1422.4,1476.3]],
 [[-1268.7,1436.8],[-1212.7,1431.2],[-1156.7,1425.6],[-1157.7,1415],[-1213.7,1420.6],[-1269.7,1426.2]],
 [[-1267.3,1450.2],[-1211.3,1444.6],[-1155.3,1439],[-1154.3,1449],[-1210.3,1454.6],[-1266.3,1460.2]],
 [[-1131.6,1423.2],[-1077.1,1418.2],[-1022.6,1413.2],[-1023.6,1402.9],[-1078.1,1407.9],[-1132.6,1413]],
 [[-1130.4,1436.6],[-1075.9,1431.5],[-1021.4,1426.5],[-1020.2,1439.8],[-1074.7,1444.8],[-1129.2,1449.8]],
 [[-985.7,1409.7],[-937.1,1404.9],[-888.6,1400.4],[-889.1,1395.1],[-937.6,1399.6],[-986.2,1404.4]],
 [[-984.3,1423],[-935.9,1418.3],[-887.4,1413.7],[-886.2,1426],[-934.7,1430.5],[-983.1,1435.2]]];
const e='elm',o='oak',s='street',w='birch';
/** old elms on both sides, densest from Chaikovsky to Zheltoksan; poplars before Nur-Ay, spruces before Karatal and the institute, two great oaks at the corners of Chaikovsky and Zheltoksan. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kind 1 is a poplar, 3 a spruce */
export const trees=[
 [-1540.5,1457.9,16.5,e],[-1538.7,1451.8,12.6,e],[-1532.5,1474.4,12.4,s],[-1532.4,1457,15,e],[-1531.2,1452,10.5,w],[-1526,1474,14.2,s],[-1523.1,1456.5,15.4,e],[-1517.9,1447.6,12.5,e],[-1510.6,1455.6,16.6,e],[-1506.1,1447.8,11.8,e],[-1504.4,1455,15.7,e],[-1500.9,1471.4,13.9,s],
 [-1494.4,1455.4,17,e],[-1487.2,1470.5,12.1,e],[-1483.9,1454.5,17.3,e],[-1479.2,1452.5,15,s],[-1477.2,1469.6,17,e],[-1467,1451.5,17.1,e],[-1461,1468.5,11.9,s],[-1458.6,1450.9,14.6,e],[-1452.7,1450.6,18,e],[-1449.1,1467.4,13.5,s],[-1423.3,1442.7,15,e],[-1421.9,1463.5,24,1],
 [-1418.7,1447.5,16.3,e],[-1413.2,1441.9,15.9,o],[-1412.3,1464.4,23,1],[-1411.8,1447.1,15.8,e],[-1405.8,1446.6,15.8,e],[-1403.7,1471.5,22,1],[-1400.9,1440.8,15.4,e],[-1397.5,1445.7,19.3,s],[-1397.2,1463,10,s],[-1397.1,1470.9,10.4,e],[-1390.1,1440,13.8,o],[-1389.3,1445.1,19.7,s],
 [-1388.4,1461.9,11.1,w],[-1381.1,1444.6,16.8,s],[-1380.9,1439.5,12.9,e],[-1372.4,1443.5,16.2,e],[-1372.1,1460.7,10.9,w],[-1369.7,1468,5,3],[-1364.7,1467.9,5.5,3],[-1356.8,1458,12.2,w],[-1351.6,1458.9,12.5,s],[-1350.4,1441.5,19.3,e],[-1341.9,1436.3,13.4,e],[-1335.7,1465.3,5,3],
 [-1334.8,1440.5,19.2,e],[-1331.3,1457.4,5.5,3],[-1321.2,1439.3,18.9,e],[-1319.4,1456.5,9.7,w],[-1313.2,1438.5,18.5,s],[-1309.1,1455.4,11.4,s],[-1305.5,1462.1,11.4,s],[-1303,1433.6,19,e],[-1262.9,1433.9,20,e],[-1260.3,1450.9,14.9,s],[-1259.5,1457.5,15.4,s],[-1254.8,1433.6,19,e],
 [-1254.4,1450.5,13.2,e],[-1253.9,1457.3,13,e],[-1247.8,1450,15.7,s],[-1246.4,1456.4,15.8,s],[-1243.7,1432.2,16.6,e],[-1238.4,1448.9,13,e],[-1237.7,1456.1,14.1,e],[-1234.6,1431.6,18.4,e],[-1232.4,1448.5,15.4,s],[-1228.7,1455.5,16.6,s],[-1226.2,1447.7,14.8,e],[-1224.2,1430.4,18.5,e],
 [-1219.7,1446.9,16.9,e],[-1219,1454.6,13.3,e],[-1211.7,1446.5,15.5,s],[-1206,1428.5,16.3,s],[-1205,1445.4,13.3,s],[-1197.9,1428.1,16.8,e],[-1195.2,1445,16.7,e],[-1194.4,1452.5,12,3],[-1190.1,1427.1,18.8,s],[-1185.4,1451.6,10,3],[-1182.5,1443.6,16.8,e],[-1179.9,1426,18.2,e],
 [-1175.9,1443,14.3,s],[-1174.4,1450.5,11,3],[-1170.7,1441,16.6,e],[-1167.9,1425,16,s],[-1163,1449.5,12.9,e],[-1162.7,1424.6,17.8,e],[-1156.8,1444.9,19,o],[-1132.8,1421.5,17,e],[-1129.7,1415.9,17.2,s],[-1128.4,1437.1,19.5,s],[-1127.6,1443.3,17,s],[-1124.8,1421,21.5,e],
 [-1123.2,1436.5,20.4,e],[-1122.3,1415.3,16.2,s],[-1119.6,1446.5,19.5,s],[-1115.8,1414.4,18.1,e],[-1114.4,1437.1,19,e],[-1112.1,1419.7,20.6,s],[-1109.4,1443.1,16.7,s],[-1097.6,1413.1,16.6,e],[-1095.3,1445.4,9,3],[-1093.8,1434.9,17.4,s],[-1092.6,1418,21.9,s],[-1086.2,1440.4,18.2,s],
 [-1086.1,1417,21.4,e],[-1082.6,1411.3,19.9,e],[-1080.1,1416.5,20.1,e],[-1079.9,1434,18.6,e],[-1079.7,1440.2,16.9,e],[-1074.1,1433.4,20.3,s],[-1071.1,1411,19.5,s],[-1069,1438.1,19,s],[-1065.8,1432.4,18.8,s],[-1061.2,1438.2,17.9,e],[-1060.2,1432.1,19.9,s],[-1054.9,1431.5,17.6,e],
 [-1052.5,1415.4,18.2,e],[-1045.8,1437.2,16.7,e],[-1045.7,1430.4,20.4,s],[-1040.6,1441.9,7,3],[-1034.9,1412.5,18.2,e],[-1032.6,1429.4,20.9,s],[-1031.3,1439.3,8,3],[-1029.8,1434.3,18.7,s],[-1028.2,1411.6,16.3,e],[-1026.2,1428.9,20.6,s],[-1020.4,1437.5,21,o],[-982.4,1431.4,16.1,s],
 [-978,1424,17.5,e],[-976.5,1407,17.2,s],[-972.3,1429.2,14.8,e],[-967.2,1423,20.5,e],[-959.9,1405.4,18.8,e],[-958.4,1429,16.4,s],[-958.1,1422.4,19.3,e],[-950.5,1404.5,15.2,s],[-942.7,1421,17.4,e],[-939.3,1427.1,14.7,e],[-937.4,1403,15,s],[-937.4,1420.6,18.6,e],
 [-931.5,1402.6,16.2,e],[-929.4,1425.6,15.7,e],[-927.4,1419.5,18.2,e],[-922.1,1401.6,16.6,e],[-921.6,1418.9,18.6,e],[-921,1425.3,17.1,e],[-915.1,1401,16.6,e],[-911.1,1423.6,17.1,e],[-904.3,1401.4,18.5,e],[-903.2,1422.9,15.7,e],[-895.1,1399,17.8,s],[-894.5,1416,19.1,o]];
export const lamps=[
 [-1545.8,1458.7,-1,-8.5],[-1514.8,1455.6,-1,-8.7],[-1484.8,1453.2,-1,-8.5],[-1451.6,1451.7,-1,-7],[-1421.7,1447.6,-1,-8.5],[-1391.6,1446.7,-1,-7],[-1359.6,1444.1,-1,-7],[-1325.7,1439.7,-1,-8.7],[-1304.7,1437.7,-1,-9],[-1261.7,1435.6,-1,-7.2],[-1235.7,1433.2,-1,-7],[-1204.7,1430.1,-1,-7],[-1173.7,1427,-1,-7],
 [-1131.6,1422.9,-1,-7],[-1110.6,1421,-1,-7],[-1080.6,1418.2,-1,-7],[-1049.8,1413.9,-1,-8.5],[-1021.8,1411.3,-1,-8.5],[-983.8,1407.7,-1,-8.5],[-956.7,1406.5,-1,-7],[-925.7,1403.5,-1,-7],[-894.7,1400.6,-1,-7],[-1544.2,1475.6,1,8.5],[-1513.2,1472.8,1,8.5],[-1482.4,1468.8,1,7.3],[-1451.4,1465.8,1,7],
 [-1420.3,1464.8,1,8.8],[-1390.3,1462.4,1,8.8],[-1358.3,1459.6,1,8.5],[-1322.4,1455.2,1,7],[-1303.3,1455.2,1,8.5],[-1262.2,1451.5,1,8.5],[-1234.3,1447.2,1,7],[-1203.3,1444.1,1,7],[-1172.3,1441.2,1,7.3],[-1110.3,1435.3,1,7.3],[-1078.2,1433.6,1,8.5],[-1048.2,1430.8,1,8.5],[-1019.2,1428.6,1,9],
 [-983.1,1425.2,1,9],[-955.3,1420.4,1,7],[-924.3,1417.5,1,7],[-892.3,1414.5,1,7]].map(([x,z,g])=>[x,z,g<0?Math.PI/2-.091:-Math.PI/2-.091,1]);
export const boards=[
 [-1486.7,1453.5,264,2,1],[-1301,1433.6,264,5,1],[-1315.3,1456,264,0,1],[-1023.8,1411.6,264,3,1]];
export const masts=[
 [-1544.3,1458.4,264,7],[-1263.8,1430.2,264,7],[-985.2,1403.7,264,7]];
/** trusses over the side streets: the two feet of the one at Nauryzbai Batyr, then at Zheltoksan */
const TRUSS=[[[-1305,1429],[-1269,1426]],[[-1016,1438],[-986,1435]]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from outside */
const WALL={nurA:[-1460,1498,-1442.4,1488.5,-1478.1,1491.2],nurB:[-1495,1500,-1478.1,1491.2,-1512.8,1493.7],nurC:[-1523,1503,-1512.8,1493.7,-1536.7,1495.5],nurW:[-1523,1503,-1536.7,1495.5,-1534.6,1523.6],nurE:[-1460,1498,-1441.2,1504.5,-1442.4,1488.5],towN:[-1399,1502,-1392.3,1484.8,-1408.9,1486.3],towE:[-1399,1502,-1389.4,1516.8,-1392.3,1484.8],towW:[-1399,1502,-1408.9,1486.3,-1406,1518.3],
 kar:[-1350,1491,-1331,1476.3,-1370.7,1480.2],karE:[-1350,1491,-1328.5,1502.1,-1331,1476.3],karW:[-1350,1491,-1370.7,1480.2,-1368.2,1505.8],shan:[-1307,1514,-1293.9,1558.1,-1299.2,1469.5],shanN:[-1307,1514,-1299.2,1469.5,-1319.9,1470.7],inst:[-1240,1475,-1155.7,1460.4,-1253.5,1470.3],
 eighty:[-1068,1457,-1040.6,1448.5,-1095.9,1452.6],eightyE:[-1068,1457,-1039.7,1461.7,-1040.6,1448.5],moloS:[-1465,1430,-1479.7,1443.1,-1443.8,1439.8],moloE:[-1465,1430,-1443.8,1439.8,-1447.2,1403.8],pink:[-1186,1410,-1209.9,1419,-1161.6,1414.7],greenE:[-1596,1524,-1583.3,1542.7,-1588.3,1493.8],greenN:[-1621,1506,-1588.3,1493.8,-1645,1497.8]};
const RED=[.5,.085,.03],GREY=[.16,.165,.17],SOOT=[.045,.046,.05],LIGHT=[.68,.68,.66],GLASS=[.045,.055,.065],SAND=[.56,.46,.31],CONC=[.42,.37,.29],BASALT=[.17,.17,.175],BLUE=[.035,.2,.42],YELLOW=[.62,.4,.03],GREEN=[.02,.19,.115],TAN=[.55,.47,.33];
/** shops, see opera-kit.js. No names on the signs */
const strips=[['pink',2,20,3.4,0,[.3,.29,.27],DARK,[.33,.2,.1]],['pink',30,47,3.4,2.2,DARK,DARK],['nurA',3,32,7,0,DARK,[.5,.3,.05],DARK,DARK],['kar',2,12,6.8,0,LIGHT],['kar',27,38,6.8,0,LIGHT]];
export function draw(kit){const{S,X,Z,T,here,y,box,rod}=kit,{wall}=walls(kit,WALL),post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'}),each=(n,f)=>{for(const k of n){const W=wall(k);if(W)f(W,k)}},bay=(W,b)=>{const k=Math.max(1,Math.floor((W.L-.9)/b));return[k,(W.L-.9)/k]};
 // ---- Nur-Ay: white pillars from the third storey to the roof, dark bands between the windows, red bays, two dark storeys of shops below, a thin dark roof that stands out
 each(['nurA','nurB','nurC','nurW','nurE','towN','towE','towW'],(W,n)=>{const H=n[0]==='t'?42.4:33,lv=n[0]==='t'?13:10,fh=(H-1)/lv,[k,b]=bay(W,2.9),lo=2*fh+.9,mid=(lo+H)/2;
  W.B(S.trim,W.L/2,lo/2-.8,.06,W.L,lo+1.6,.12,SOOT);for(let i=0;i<k;i++){const u=.45+(i+.5)*b;W.B(S.gl,u,lo/2+.1,.13,b-.75,lo-1.5,.08,GLASS)}for(let i=0;i<=k;i+=2)W.B(S.trim,.45+i*b,lo/2-.7,.2,.6,lo+1.4,.36,i%4?SOOT:[.2,.075,.045]);W.B(S.trim,W.L/2,lo,.2,W.L+.2,.4,.4,GREY);
  for(let f=2;f<lv-1;f++)W.B(S.trim,W.L/2,.7+f*fh+3.05,.05,W.L,1.1,.1,GREY);for(let i=0;i<=k;i++)W.B(S.trim,.45+i*b,mid-.6,.15,i%2?.3:.62,H-lo-1.2,.3,LIGHT);
  for(let i=2;i<k;i+=6){const u=.45+(i+.5)*b;for(const g of[-1,1])W.B(S.trim,u+g*(b/2-.2),mid-.9,.2,.66,H-lo-1.8,.4,RED);for(let f=2;f<lv-1;f++)W.B(S.trim,u,.7+f*fh+3.05,.16,b-.4,1.15,.32,RED)}
  W.B(S.trim,W.L/2,H-.45,.14,W.L+.1,1.1,.28,GREY);W.B(S.trim,W.L/2,H+.15,.55,W.L+1.1,.22,1.5,GREY)});
 // ---- Karatal: blue glass with thin lines, two pairs of white ribs from the ground to over the roof, pale stone at the sides, a white porch, a red board (no lettering)
 each(['kar'],W=>{for(let f=2;f<=11;f++)W.B(S.met,W.L/2,.9+f*3.27,.04,W.L,.12,.08,[.2,.27,.38]);for(let u=1.5;u<W.L;u+=3.1)W.B(S.met,u,21,.04,.1,30,.08,[.2,.27,.38]);for(const u of[W.L*.4,W.L*.46,W.L*.56,W.L*.62])W.B(S.trim,u,20.4,.3,.75,37,.6,LIGHT);W.B(S.gl,W.L*.51,21.5,.35,W.L*.09,33,.5,[.05,.1,.2]);W.B(S.trim,W.L/2,.9+6.54,.12,W.L+.2,.7,.24,LIGHT);W.B(S.trim,W.L/2,37.2,.2,W.L+.4,.6,.6,LIGHT);
  W.B(S.trim,W.L/2,4.6,3,17,.7,6,LIGHT);W.B(S.met,W.L/2,4.15,3,16.4,.1,5.6,[.12,.3,.28]);for(const u of[-7.8,-2.9,2.9,7.8]){const p=W.at(W.L/2+u,0,5.3);W.B(S.trim,W.L/2+u,1.6,5.3,.7,5.6,.7,LIGHT);post(p[0],p[2],.45)}W.B(S.trim,W.L/2,-.35,3.2,17,.9,6.4,[.2,.12,.09]);W.B(S.met,W.L/2,6.1,5.6,11,1.3,.2,[.55,.05,.04])});
 each(['karE','karW'],W=>{for(let u=.8;u<W.L;u+=3.2)W.B(S.trim,Math.min(u,W.L-.8),18.4,.1,1.7,37.2,.2,TAN);for(let f=1;f<=11;f++)W.B(S.trim,W.L/2,.9+f*3.27,.07,W.L,1.3,.14,TAN)});
 // ---- Shanyrak: loggias in two brown strips, a round gable on the roof
 each(['shan','shanN'],(W,n)=>{for(const u of n==='shan'?[W.L*.2,W.L*.42,W.L*.6,W.L*.82]:[W.L*.5]){W.B(S.trim,u,28,.35,3.4,52,.7,[.36,.25,.18]);for(let f=1;f<18;f++)W.B(S.gl,u,.7+f*3.08+1.5,.72,2.9,1.5,.08,[.1,.12,.13])}W.B(S.trim,W.L/2,56.2,.3,W.L+.4,.7,.8,TAN)});
 each(['shan'],W=>{const u=W.L*.72,r=6.5,n=12,P=i=>[u-Math.cos(i*Math.PI/n)*r,56+Math.sin(i*Math.PI/n)*r*.75];for(let i=0;i<n;i++){const[a,b]=P(i),[c,d]=P(i+1);S.trim.quad(W.at(a,56,.3),W.at(c,56,.3),W.at(c,d,.3),W.at(a,b,.3),[W.nx,0,W.nz],null,TAN);S.trim.quad(W.at(c,56,-1.5),W.at(a,56,-1.5),W.at(a,b,-1.5),W.at(c,d,-1.5),[-W.nx,0,-W.nz],null,TAN);S.trim.quad(W.at(a,b,.5),W.at(c,d,.5),W.at(c,d,-1.7),W.at(a,b,-1.7),[0,1,0],null,GREY)}});
 // ---- the institute: tall piers of concrete between narrow windows, a portico of grey polished stone three storeys high, its stair
 each(['inst'],W=>{const[k,b]=bay(W,3);for(let i=0;i<=k;i++)W.B(S.trim,.45+i*b,10.4,.22,.55,17,.44,CONC);W.B(S.trim,W.L/2,19,.35,W.L+.3,1,.7,CONC);W.B(S.trim,W.L/2,-.2,.12,W.L,2.4,.24,BASALT);
  const c=58.5;W.B(S.trim,c,12.6,1.1,17,1.5,2.2,BASALT);for(let i=0;i<6;i++){const u=c-7.7+i*3.08,p=W.at(u,0,1.6);W.B(S.trim,u,5.4,1.6,.8,13.2,.8,BASALT);post(p[0],p[2],.42)}W.B(S.gl,c,6.2,.46,15.4,11,.1,GLASS);for(let i=1;i<6;i++)W.B(S.met,c-7.7+i*2.57,6.2,.58,.12,11,.1,STEEL);W.B(S.trim,c,-.55,1.1,17.4,1.9,2.2,SAND.map(v=>v*.7));for(let i=0;i<3;i++)W.B(S.trim,c,-.6-i*.2,2.35+i*.3,13,1.3,.32,[.3,.28,.25])});
 // ---- number 80: fins of concrete, glazed bays in between, the shops below under a pale cover on posts that runs past the corner
 each(['eighty','eightyE'],W=>{const[k,b]=bay(W,3);for(let i=0;i<=k;i++)W.B(S.trim,.45+i*b,12.3,.3,.4,13.8,.6,TAN);for(let i=2;i<k;i+=5){const u=.45+(i+.5)*b;W.B(S.trim,u,11.8,.5,2.7,13,1,TAN);for(let f=1;f<5;f++)W.B(S.gl,u,.8+f*3.6+1.6,1.02,2.5,1.7,.08,[.12,.13,.13])}W.B(S.trim,W.L/2,18.9,.4,W.L+.6,1,1,TAN)});
 each(['eighty'],W=>{W.B(S.gl,W.L/2,1.9,.12,W.L-1,3.4,.1,GLASS);for(let i=0;i<=18;i++)W.B(S.met,.5+i*(W.L-1)/18,1.9,.2,.14,3.4,.1,SOOT);W.B(S.trim,W.L/2-1.5,4.5,2.6,W.L+3,1.3,5.2,[.66,.6,.48]);W.B(S.trim,W.L/2,-.65,1.2,W.L,1.7,2.4,[.3,.27,.23]);const n=9;for(let i=0;i<=n;i++){const u=.6+i*(W.L-1.2)/n,p=W.at(u,0,4.6);W.B(S.trim,u,1.2,4.6,.45,5.4,.45,[.5,.46,.38]);post(p[0],p[2],.32)}
  // the ramp with its white rails before the entrance
  W.B(S.trim,W.L*.62,-.7,3.6,9,1.3,2.4,[.3,.27,.23]);for(const q of[2.6,4.8])for(const h of[.35,.75])rod(S.met,W.at(W.L*.62-4.5,h-.1,q),W.at(W.L*.62+4.5,h-.1,q),.035,PALE)});
 // ---- number 75: balconies glazed in grey and brown, one above the other
 each(['pink'],W=>{const[k,b]=bay(W,3.1);for(const i of[1,5,9,13])if(i<k)for(let f=1;f<4;f++){const u=.45+(i+.5)*b,h=.75+f*3.1,c=.85+.3*kit.hash(i*5,f*9,72);W.B(S.trim,u,h+.4,.55,2.9,1,1.1,[.33*c,.29*c,.24*c]);if(kit.hash(i,f*3,73)<.6){W.B(S.gl,u,h+1.55,.5,2.75,1.3,.95,[.11,.125,.13]);W.B(S.trim,u,h+2.28,.55,2.95,.12,1.15,[.4,.37,.33])}}});
 // ---- Molodezhny: a belt over the ground floor, a white cornice
 each(['moloS','moloE'],W=>{W.B(S.trim,W.L/2,4,.1,W.L+.1,.4,.2,WHITE);W.B(S.trim,W.L/2,38.8,.3,W.L+.4,.9,.8,WHITE)});
 // ---- the institute beyond Seifullin: wide pillars, dark ground floor, the green band on the roof
 each(['greenE','greenN'],W=>{const[k,b]=bay(W,3);for(let i=0;i<=k;i+=2)W.B(S.trim,.45+i*b,16,.25,.9,27,.5,[.33,.3,.255]);W.B(S.trim,W.L/2,1.7,.1,W.L,4.6,.2,SOOT);W.B(S.met,W.L/2,31.2,.25,W.L+.6,1.7,.7,GREEN)});
 shops(kit,wall,strips);
 // ---- the blue fence of the stadium Dinamo, along the grille of the map
 {const A=[-1425,1441.9],B=[-1308,1432.1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(L/3),tx=(B[0]-A[0])/L,tz=(B[1]-A[1])/L;for(let i=0;i<n;i++){const u=A[0]+tx*(i+.5)*L/n,v=A[1]+tz*(i+.5)*L/n;if(!here(u,v))continue;const t=.88+.24*kit.hash(u,v,71);box(S.met,u-X,y(u,v)+1.1,v-Z,tx,tz,L/n-.06,2.3,.12,[.02*t,.17*t,.42*t],true)}}
 // ---- the brown pylon of the pavilion, its boards without lettering
 if(here(-1476,1444.6)){const x=-1476-X,z=1444.6-Z,Y=y(-1476,1444.6);box(S.met,x,Y+3.4,z,.996,-.091,1.7,7.2,.5,[.075,.05,.035],true);for(const[h,c]of[[5.9,[.62,.4,.03]],[4.5,[.45,.2,.06]],[3.3,[.5,.49,.45]],[2.2,[.2,.12,.07]]])box(S.met,x,Y+h,z,.996,-.091,1.4,h>5?1.3:.8,.56,c,true);post(x,z,.7)}
 // ---- trusses on pillars, blue above and yellow below
 for(const[a,b]of TRUSS){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;for(const p of[a,b])if(here(...p)){const x=p[0]-X,z=p[1]-Z,Y=y(...p);box(S.met,x,Y+1,z,tx,tz,.75,2.6,.75,YELLOW,true);box(S.met,x,Y+5,z,tx,tz,.7,5.4,.7,BLUE,true);post(x,z,.55)}
  if(here(...a)){const Y=Math.max(y(...a),y(...b))+6.2,at=(u,h,q)=>[a[0]-X+tx*u-tz*q,Y+h,a[1]-Z+tz*u+tx*q],n=Math.round(L/1.5);for(const h of[0,1])for(const q of[-.4,.4])rod(S.met,at(0,h,q),at(L,h,q),.055,STEEL);for(let i=0;i<n;i++)for(const q of[-.4,.4])rod(S.met,at(i*L/n,i%2?1:0,q),at((i+1)*L/n,i%2?0:1,q),.03,STEEL)}}}
