// Zone opera: Kunaev street from Kabanbai Batyr south to Abai avenue, 780 m. Outlines and addresses come from OpenStreetMap; storeys and looks come from pictures that were only looked at: KartaView drive 6312985 of November 2022, the crossing of Kurmangazy street on
// Commons (2026), the hotel Dostyk after vlast.kz (2016) and the fire station after Kursiv (November 2025, before its overhaul was finished). Left as the rules draw them: the houses on the list of renewed fronts (Kunaev 164, Kurmangazy 31 and 32, Abai 23 and 27) and those the trees hide (122, 130); 181B has its storeys, use and colour from the map only.
// Number 151 is a building site on the map since October 2026, so nothing stands there. Format: README.md here.
import {SHOP} from './kit.js';import {PALE,WHITE,STEEL,DARK,walls,shops} from './opera-kit.js';
const FLATS=(lv,wall,h,o)=>({lv,kind:4,k:0,sd:.5,wall,h,shape:1,roof:'#6a645d',...o});
export const houses=[
 // the west side: 135 of grey-brown plaster, 139 with its gable, 153 over the supermarket, the long house at Shevchenko behind a dark pavilion, the hotel Dostyk, the green number 181
 [-207,1047,FLATS(4,'#9c8d7b',14.2)],[-210,1074,FLATS(4,'#9c8d7b',14.2)],[-219,1131,{lv:2,kind:4,k:1,sd:.9,wall:'#d8cfb3',h:8,shape:2,roof:'#8a4a45'}],[-193,1268,FLATS(5,'#a19684',17.2,{roof:'#4f4943'})],[-176.5,1268,SHOP(1,'#8d8b85',{h:4.6})],
 [-233,1376,FLATS(5,'#a99d88',17,{shape:0})],[-182,1430,FLATS(5,'#a99d88',17,{shape:0})],[-172,1390,SHOP(1,'#2f2c2a',{h:4})],[-169,1598,{lv:5,kind:4,k:0,sd:.5,wall:'#7b3a3f',h:17.6,shape:0}],[-148,1677,{lv:8,kind:4,k:0,sd:.5,wall:'#cbb08c',h:26.3,shape:0}],[-144,1711,{lv:3,kind:4,k:0,sd:.5,wall:'#4f8370',h:11.4,shape:1,roof:'#8f9391'}],
 // the east side: the fire station of pink shell stone, the institute, the two grey houses beyond Kurmangazy street
 [-126,1187,{lv:2,kind:4,k:8,sd:.5,wall:'#c0917d',h:7.6,shape:1,roof:'#4b4643'}],[-78,1266,FLATS(5,'#9f957f',17.4)],[-104,1586,FLATS(4,'#a59b85',14.4)],[-100,1655,FLATS(5,'#a0978a',17)]];
/** the verges are planted anew below, by the pictures */
export const clear=[[[-196.6,976.5],[-193.5,1016.8],[-190.4,1057],[-186.6,1097.4],[-182.8,1137.6],[-192.1,1138.5],[-195.9,1098.3],[-199.6,1057.8],[-202.8,1017.5],[-205.9,977.3]],
 [[-183.3,975.5],[-180.2,1015.7],[-177,1056],[-173.3,1096.1],[-169.4,1136.4],[-159.7,1135.5],[-163.5,1095.2],[-167.2,1055.2],[-170.4,1015],[-173.5,974.7]],
 [[-180,1168.6],[-175.1,1220],[-170.3,1271.3],[-165.4,1322.5],[-170.7,1323],[-175.6,1271.8],[-180.4,1220.5],[-185.2,1169.1]],
 [[-166.6,1167.4],[-161.8,1218.7],[-157,1270.1],[-152,1321.5],[-136.8,1320.2],[-141.8,1268.7],[-146.5,1217.3],[-151.4,1165.9]],
 [[-163,1349.7],[-158.8,1391.2],[-154.5,1432.7],[-150.4,1474.2],[-146.2,1515.7],[-151.5,1516.2],[-155.7,1474.7],[-159.8,1433.2],[-164,1391.7],[-168.3,1350.2]],
 [[-149.7,1348.3],[-145.4,1389.8],[-141.2,1431.3],[-137.1,1472.8],[-132.9,1514.3],[-123.2,1513.4],[-127.3,1471.9],[-131.5,1430.3],[-135.7,1388.8],[-139.9,1347.3]],
 [[-140.8,1550.4],[-137.4,1586],[-133.1,1621.5],[-144.7,1622.6],[-148.9,1587.4],[-152.3,1551.5]],
 [[-132,1549.6],[-128.6,1585],[-124.4,1620.5],[-111.9,1619.2],[-116.1,1583.5],[-119.4,1548.4]],
 [[-132,1637.3],[-128.6,1685.3],[-139.2,1686.1],[-142.5,1638.1]],
 [[-123.2,1636.7],[-119.8,1684.7],[-108.2,1683.8],[-111.6,1635.9]],
 [[-127.4,1698.4],[-123.8,1738.4],[-132.4,1739.2],[-136,1699.2]],
 [[-118.7,1697.6],[-115.1,1737.6],[-102.5,1736.5],[-106.1,1696.5]]];
const e='elm',o='oak',s='street',w='birch';
/** old elms at the kerb, thickest between Shevchenko and Kurmangazy, oaks at the corners, tall poplars in the square of the Academy, spruces along the hotel and before the institute. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kind 1 is a poplar, 3 a spruce */
export const trees=[
 [-173.9,978.9,17,e],[-181.1,984.5,21.5,e],[-197.5,985.6,22,e],[-180.3,992.2,20.6,s],[-197,992.7,19.3,s],[-172.5,998.2,14.7,s],[-196.4,1000.3,21.1,s],[-179.5,1001.3,20,o],[-196.1,1008,21.4,s],[-179.1,1009.8,20.3,e],[-178.6,1015.4,19,e],[-194.9,1016.9,21.3,e],
 [-170,1018.5,16.1,s],[-194.9,1021.7,21,e],[-169.1,1030.1,17.1,e],[-177.1,1035.2,17.7,o],[-172.5,1037,14.2,s],[-176.4,1042.4,19.4,e],[-193,1046.9,20.2,e],[-170.9,1047.1,18.3,s],[-175.4,1051.2,19.5,s],[-190.6,1056.7,20.1,e],[-175.1,1058.6,17.4,e],[-170.6,1061.5,15.6,e],
 [-191.4,1064.2,20.3,e],[-169,1069.3,16.3,e],[-190.4,1073.7,18.8,e],[-173.4,1074.2,19.8,o],[-189.9,1079.5,20.7,e],[-173,1081.6,19.9,e],[-172.6,1087.2,21,e],[-188.9,1088.4,19.1,e],[-166.9,1089,15.5,e],[-188.5,1095.3,20.9,e],[-171.6,1097.2,23,1],[-166.6,1097.3,17.2,e],
 [-193.4,1104.2,9.8,s],[-170.4,1106.1,21.1,e],[-187.4,1106.8,18.5,e],[-169.9,1115,20,s],[-164.9,1120.1,16,e],[-169.1,1122.4,19,o],[-185.6,1126.7,11,w],[-168.6,1129,18.7,s],[-163.9,1130.8,14.8,s],[-164.5,1166.9,19.5,o],[-158.1,1169.7,14.8,w],[-181.4,1171.2,10.9,e],
 [-164,1172.9,20.3,w],[-186.9,1173.3,14,e],[-157.4,1177.8,15.8,s],[-165.1,1181.1,16.7,e],[-180.1,1186.4,8.2,e],[-156.1,1187.8,17.6,e],[-155.6,1195.4,14.3,e],[-177.6,1198.6,10.3,s],[-161.4,1203.2,20,o],[-153.9,1206.6,18.5,s],[-160.5,1213.2,20,e],[-153.5,1214.3,13.8,w],
 [-159.9,1219.4,20,s],[-177.1,1220.6,12.8,s],[-153.1,1222.4,15.8,s],[-159.1,1228.5,19.3,s],[-151.8,1229.4,18.4,w],[-159.5,1239.4,20,e],[-151.1,1242.8,13.4,e],[-174.4,1247,11.2,s],[-157.1,1251,17.8,o],[-150.1,1251.6,15.8,w],[-156.6,1256.9,16.4,s],[-149,1260.6,9,3],
 [-148.5,1266.6,10,3],[-148.1,1273.6,9,3],[-154.5,1275.2,18,w],[-146.6,1286.7,15.4,e],[-170.5,1287.5,12.6,e],[-154,1295.4,15.9,w],[-144.9,1296.9,18.3,e],[-153.4,1300.4,18.4,w],[-143.9,1305.9,17.9,s],[-151.6,1308.2,19.1,e],[-143.1,1313.6,17.1,s],[-172.6,1324.1,19,o],
 [-144,1348.7,18.7,e],[-172,1350.6,20,o],[-142.9,1354.7,20,o],[-167.9,1356.2,20,e],[-162.5,1357.7,20.9,e],[-147.1,1357.7,21.1,o],[-146.4,1363.1,20.9,o],[-160.9,1373.2,18.2,e],[-140.6,1374.7,26,1],[-140,1380.7,27,1],[-145.6,1385.4,19.6,e],[-143.2,1393,21.5,o],
 [-158.6,1398,22.7,e],[-139.1,1398,16.7,s],[-142.1,1403.1,17.8,o],[-137.2,1408.7,25,1],[-157,1412.7,20.5,s],[-141.1,1415.5,20.6,o],[-136.6,1421.4,20.3,e],[-156,1422.5,19,s],[-139.9,1425.9,20.7,s],[-155.5,1427.4,22.6,e],[-135.5,1431,20.8,e],[-138.7,1437.3,19,s],
 [-134.3,1440.7,16.3,s],[-137.9,1446.8,18,s],[-137.1,1453,18,e],[-152.5,1456.6,19,e],[-133,1456.7,20.5,e],[-132.2,1461.9,19.6,e],[-151.9,1462.5,19.1,e],[-131.6,1468.8,22,o],[-152.4,1470.3,22.2,e],[-130.4,1476.7,21,e],[-134.1,1483,21.4,s],[-133.5,1489.7,21.2,s],
 [-132.5,1498.1,21.2,s],[-128.3,1503.2,20.3,s],[-127.5,1511.6,16.1,e],[-125.9,1549,21,e],[-147.9,1551.6,19,o],[-141.5,1556.4,16.4,s],[-124.9,1557,22,e],[-130,1559.1,19,s],[-149.4,1561.3,7,3],[-140.7,1564.3,14.7,s],[-123,1565.5,13.8,e],[-129.1,1567,22.1,e],
 [-140.6,1570.5,14.8,s],[-148.5,1571.3,8,3],[-122.6,1571.5,15.2,e],[-128.4,1572.1,19.4,e],[-139.7,1576.1,16.4,s],[-127.9,1579.8,19.7,e],[-147.5,1581.4,9,3],[-122.5,1582.8,21,e],[-138.9,1584.2,16.9,s],[-127,1587.4,22.3,s],[-121.3,1588.8,14.4,s],[-146.4,1591.7,7,3],
 [-137.4,1594.7,15.6,s],[-126,1597.7,22.2,s],[-120,1600.5,16.4,s],[-145.2,1601.7,8,3],[-125.5,1602.9,19.5,e],[-118.6,1608.6,15,s],[-144,1611.7,9,3],[-124,1613,19.7,e],[-135.6,1615.4,16.7,s],[-142.8,1621.5,7,3],[-133.6,1637.2,15,s],[-140.5,1637.9,9,3],
 [-122,1639,19.1,s],[-116.2,1640.3,13.8,s],[-121.5,1645.9,18.6,e],[-133,1646.4,14.3,s],[-115,1650.2,16.9,e],[-121,1652.3,19.7,e],[-114.8,1658.5,14.2,s],[-120.4,1659.8,21,e],[-131,1665.2,14.9,e],[-114.4,1665.8,14.7,s],[-120,1666.7,21.7,s],[-113.6,1672.9,16.8,e],
 [-130.6,1674.4,15.3,e],[-119,1674.7,20.1,s],[-118.4,1682.8,18.7,e],[-117.5,1695.7,21,e],[-128.5,1702.6,18.9,e],[-117,1703,20.9,e],[-116,1713.1,20.3,e],[-127.4,1715.1,16.2,e],[-115,1721.3,18.5,e],[-126.6,1723.3,15.3,e],[-115.1,1726.8,18.5,e],[-125.6,1732.7,18.4,s],
 [-113.9,1733.2,18.5,e]];
export const lamps=[
 [-197.8,982.6,-1,-8.3],[-194,1013.5,-1,-6.9],[-191.2,1048.6,-1,-6.9],[-190.3,1075.8,-1,-8.3],[-186.1,1105.7,-1,-6.9],[-185.8,1131.9,-1,-9.1],[-181.6,1168.8,-1,-8.3],[-178.5,1200.8,-1,-8.3],[-174.3,1230.6,-1,-6.9],[-171.4,1261.6,-1,-6.9],[-168.4,1291.8,-1,-6.9],[-167.7,1315.7,-1,-8.4],[-162.7,1354.7,-1,-6.9],
 [-159.8,1385.7,-1,-7.1],[-156.4,1416.7,-1,-6.9],[-153.2,1447.7,-1,-6.9],[-150.2,1478.7,-1,-6.9],[-147.3,1509.7,-1,-7.1],[-141.8,1551.5,-1,-5.5],[-139.8,1572.5,-1,-5.5],[-136.9,1602.7,-1,-5.9],[-133.7,1635.4,-1,-6],[-131.2,1663.4,-1,-5.5],[-127.7,1704.5,-1,-5.2],[-125.8,1726.5,-1,-5.2],[-181.2,981.4,1,8.3],
 [-180.2,1012.5,1,6.9],[-177.7,1044.4,1,6.9],[-175.1,1075.3,1,6.9],[-172.2,1105.3,1,6.9],[-168.7,1127.2,1,8.3],[-166.1,1168.3,1,7.2],[-163.2,1198.3,1,7.2],[-160.2,1230.3,1,7.2],[-157.7,1260.4,1,6.9],[-154.6,1291.2,1,6.9],[-150.2,1315.2,1,9.1],[-147.6,1353.2,1,8.3],[-144.5,1383.2,1,8.3],
 [-142.6,1415.3,1,6.9],[-139.5,1446.3,1,6.9],[-135,1477.2,1,8.3],[-131.7,1508.1,1,8.6],[-130.4,1550.5,1,5.9],[-129.2,1570.5,1,5.3],[-125.6,1601.3,1,5.5],[-122.2,1635.6,1,5.5],[-120.2,1663.6,1,5.5],[-117.6,1697.5,1,5.5],[-115.1,1724.5,1,5.5]].map(([x,z,g])=>[x,z,g<0?.09:Math.PI+.09,1]);
export const boards=[
 [-201.9,978.9,176,2,1],[-166.1,1170.4,356,5,1]];
export const masts=[
 [-189.3,1139.7,176,7],[-171,1324,176,7],[-151.8,1517.2,176,7],[-143.5,1350.2,356,7]];
/** the tall screen before Shevchenko street */
const SCREEN=[-169.8,1291];
/** walls that carry something: a point in the house, then the wall from left to right as seen from outside */
const WALL={w135:[-210,1074,-195.7,1100.8,-201.1,1046.8],w139:[-219,1131,-193.5,1136,-194.8,1122],s139:[-219,1131,-244.1,1140.4,-193.5,1136],w153:[-193,1268,-178.5,1291.5,-183,1242],shop:[-176.5,1268,-174,1291,-178.4,1244.5],longA:[-182,1430,-175.8,1408.5,-180,1368.2],longB:[-182,1430,-169.5,1449,-173.9,1408.3],longC:[-182,1430,-163.5,1489.2,-167.9,1448.8],longN:[-233,1376,-193.5,1360.5,-274.9,1368.5],
 pav:[-172,1390,-157.6,1488.5,-170.8,1366.8],pavN:[-172,1390,-170.8,1366.8,-178.3,1367.3],hotE:[-169,1598,-144.9,1651.5,-154.1,1554.8],hotN:[-169,1598,-154.1,1554.8,-189.1,1558],green:[-144,1711,-135.3,1724.5,-137.4,1695.4],fire:[-126,1187,-143.9,1189.5,-140.6,1229.4],fireN:[-126,1187,-98.3,1171.2,-132.6,1174],inst:[-78,1266,-79.1,1231.2,-97,1232.7],w158:[-104,1586,-113.8,1556,-107.2,1618.2],w162:[-100,1655,-108.3,1634.1,-104.6,1677.6]};
const CREAM=[.66,.6,.45],SOOT=[.045,.043,.042],GLASS=[.045,.052,.06],WARM=[.13,.085,.04],RED=[.42,.045,.035],GATE=[.4,.05,.035],STONE=[.5,.3,.225],BASE=[.17,.085,.065],SILVER=[.5,.52,.54],SLAB=[.42,.4,.36],PLASTER=[.4,.35,.27];
/** shops, see opera-kit.js. No names on the signs */
const strips=[['w135',16,30,3.6,1.3,DARK,DARK]];
export function draw(kit){const{S,X,Z,T,here,y,box}=kit,{wall}=walls(kit,WALL),post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'}),each=(n,f)=>{for(const k of n){const W=wall(k);if(W)f(W,k)}},bay=(W,b)=>{const k=Math.max(1,Math.floor((W.L-.9)/b));return[k,(W.L-.9)/k]};
 // a glazed balcony of flat grey or brown boards, every flat its own
 const loggia=(W,u,h,l,i,f,d=1)=>{const c=.8+.35*kit.hash(i*7,f*5,61),q=kit.hash(i,f*3,62);W.B(S.trim,u,h+.45,d/2,l,.95,d,q<.4?[.36*c,.32*c,.26*c]:q<.75?[.42*c,.4*c,.36*c]:[.24*c,.2*c,.16*c]);if(q>.22){W.B(S.gl,u,h+1.6,d/2-.05,l-.15,1.3,d-.12,[.1,.115,.12]);W.B(S.trim,u,h+2.32,d/2,l,.12,d+.06,[.4,.38,.34])}};
 // ---- 135: glazed bays from the second storey up in two columns, open balconies on slabs between them
 each(['w135'],W=>{const[k,b]=bay(W,3.1);for(let i=2;i<k;i+=3)for(let f=1;f<4;f++)loggia(W,.45+(i+.5)*b,.75+f*3.36,i%2?2.6:3.2,i,f,i%2?.8:1.1);W.B(S.trim,W.L/2,13.9,.3,W.L+.4,.4,.8,[.3,.27,.23])});
 // ---- 139: a gable with two arched windows and a round-headed one over them, a belt, a canopy on two columns
 each(['w139'],W=>{const m=W.L/2;W.B(S.trim,m,3.9,.12,W.L+.1,.3,.24,PALE);for(const[u,h,r,t]of[[m-2.4,5.1,.75,1.2],[m+2.4,5.1,.75,1.2],[m,8.2,.5,.7]]){W.B(S.trim,u,h+t/2,.05,r*2+.5,t+r+.5,.1,PALE);W.B(S.gl,u,h+t/2+.05,.12,r*2,t+r,.08,GLASS)}W.B(S.trim,m,3.2,1.2,W.L-2,.45,2.4,CREAM);for(const g of[-1,1]){const u=m+g*(W.L/2-1.6),p=W.at(u,0,2.1);W.B(S.trim,u,1.2,2.1,.45,4,.45,PALE);post(p[0],p[2],.3)}});
 each(['s139'],W=>W.B(S.trim,W.L/2,3.9,.12,W.L+.1,.3,.24,PALE));
 // ---- 153: rows of loggias over the whole front, no two alike, under a dark roof that stands out; the shops below in a pale band, a red board without lettering
 each(['w153'],W=>{const n=Math.round(W.L/3.5),l=W.L/n;for(let i=0;i<n;i++){if(i%7===3)continue;for(let f=1;f<5;f++)loggia(W,(i+.5)*l,.9+f*3.26,l-.12,i,f,1.1)}W.B(S.trim,W.L/2,17.1,.6,W.L+1,.3,1.7,[.1,.085,.075])});
 each(['shop'],W=>{W.B(S.gl,W.L/2,1.75,.08,W.L-1,2.9,.1,GLASS);for(let i=0;i<=14;i++)W.B(S.trim,.5+i*(W.L-1)/14,1.6,.14,.3,3.4,.2,SOOT);W.B(S.trim,W.L/2,3.95,.3,W.L+.3,1.35,.7,[.5,.49,.45]);W.B(S.met,W.L*.42,4.15,.72,13,1.5,.16,RED);W.B(S.met,W.L*.42-7.4,3.4,.72,1.4,3,.18,RED);W.B(S.trim,W.L/2,-.5,.12,W.L,1.5,.24,SLAB)});
 // ---- the long house between Shevchenko and Kurmangazy: glazed balconies in columns; the dark pavilion before it, warm light behind its glass at the crossing
 each(['longA','longB','longC','longN'],W=>{const[k,b]=bay(W,3.1);for(let i=1;i<k;i+=4)for(let f=1;f<5;f++)loggia(W,.45+(i+.5)*b,.75+f*3.25,2.9,i,f);W.B(S.trim,W.L/2,16.8,.15,W.L+.2,.4,.3,[.32,.29,.25])});
 each(['pav','pavN'],(W,n)=>{const m=Math.max(1,Math.round(W.L/9)),l=W.L/m;for(let i=0;i<m;i++){const c=n==='pavN'||i>m-4?WARM:GLASS,u=(i+.5)*l;W.B(S.gl,u,1.55,.08,l-.8,2.7,.1,c)}for(let i=0;i<=m;i++)W.B(S.trim,Math.min(W.L-.2,Math.max(.2,i*l)),1.5,.14,.4,3.4,.24,SOOT);W.B(S.trim,W.L/2,3.55,.55,W.L+.2,.8,1.3,SOOT);W.B(S.trim,W.L/2,-.5,.1,W.L,1.4,.2,[.12,.11,.1])});
 // ---- the hotel Dostyk: dark red walls between cream belts and bays, glass bays under the eaves, a flared silver edge of ribs on the roof
 each(['hotE','hotN'],(W,n)=>{W.B(S.trim,W.L/2,1.7,.12,W.L+.1,5.4,.24,CREAM);for(const h of[7.6,10.9,16.4])W.B(S.trim,W.L/2,h,.16,W.L+.2,.55,.32,CREAM);const c=n==='hotN'?[W.L*.27,W.L*.5,W.L*.73]:Array.from({length:Math.floor(W.L/8)},(_,i)=>(i+.5)*W.L/Math.floor(W.L/8));
  for(const u of c){W.B(S.trim,u,10.6,.5,5,11.6,1,CREAM);for(const[h,t]of[[14.1,2.7],[10.1,1.9],[6.9,1.7]])W.B(S.gl,u,h,1.02,3.1,t,.08,GLASS);for(const g of[-1,1]){W.B(S.trim,u+g*1.45,15.3,1.05,.7,.55,.1,CREAM);W.B(S.trim,u+g*2.5,9.5,.62,.5,9.4,1.24,PALE)}}
  // the ribs lean outwards: three steps
  for(const[h,o]of[[17.1,.5],[17.7,.85],[18.3,1.15]])W.B(S.met,W.L/2,h,o/2,W.L+o*2,.58,o,SILVER);const k=Math.round(W.L/.9);for(let i=0;i<=k;i++)W.B(S.met,i*W.L/k,17.9,1.02,.16,1.5,.42,[.62,.64,.66])});
 // its portico along Kurmangazy street: a heavy cream band bent inwards, on eight grey columns
 each(['hotN'],W=>{const n=16,O=u=>5.6+3*((2*u/W.L-1)**2),P=i=>{const u=i*W.L/n;return[u,O(u)]};for(let i=0;i<n;i++){const[a,p]=P(i),[b,q]=P(i+1);for(const[h0,h1,d]of[[4.1,5,0],[5,5.35,.35],[5.35,5.9,.15]]){const Q=(u,o,h)=>W.at(u,h,o);S.trim.quad(Q(a,p+d,h0),Q(b,q+d,h0),Q(b,q+d,h1),Q(a,p+d,h1),[W.nx,0,W.nz],null,CREAM);S.trim.quad(Q(b,q-1.1-d,h0),Q(a,p-1.1-d,h0),Q(a,p-1.1-d,h1),Q(b,q-1.1-d,h1),[-W.nx,0,-W.nz],null,CREAM);S.trim.quad(Q(a,p+d,h1),Q(b,q+d,h1),Q(b,q-1.1-d,h1),Q(a,p-1.1-d,h1),[0,1,0],null,CREAM);S.trim.quad(Q(b,q+d,h0),Q(a,p+d,h0),Q(a,p-1.1-d,h0),Q(b,q-1.1-d,h0),[0,-1,0],null,CREAM.map(v=>v*.6))}}
  for(const u of[.35,W.L-.35])W.B(S.trim,u,4.95,4.1,.7,1.75,8.3,CREAM);for(let i=0;i<8;i++){const u=.6+i*(W.L-1.2)/7,o=O(u)-.55,p=W.at(u,0,o);W.B(S.trim,u,1.4,o,.75,5.6,.75,[.27,.27,.255]);post(p[0],p[2],.5)}W.B(S.gl,W.L/2,1.7,.28,9,3.2,.1,WARM)});
 // ---- 181: cream pilasters and window frames on green, a round pediment in the middle with a round window, balusters on the edge of the roof
 each(['green'],W=>{const[k,b]=bay(W,3.1),m=W.L/2,r=4.6,n=14;for(let i=0;i<=k;i++)W.B(S.trim,.45+i*b,5.6,.16,.5,10.4,.32,CREAM);for(let i=0;i<k;i++)for(let f=0;f<3;f++){const u=.45+(i+.5)*b,h=.75+f*3.5;W.B(S.trim,u,h+2.6,.12,1.9,.28,.24,CREAM);W.B(S.trim,u,h+.62,.12,1.9,.2,.24,CREAM)}for(const h of[3.9,11.2])W.B(S.trim,m,h,.25,W.L+.3,.4,.5,CREAM);
  for(let i=0;i<Math.round(W.L/.7);i++){const u=.35+i*.7;if(Math.abs(u-m)>r+.2)W.B(S.trim,u,11.75,.2,.22,.7,.22,CREAM)}W.B(S.trim,m,12.15,.2,W.L+.2,.16,.4,CREAM);
  const P=(i,q)=>[m-Math.cos(i*Math.PI/n)*q,11.4+Math.sin(i*Math.PI/n)*q*.72],G=[.075,.22,.16];for(let i=0;i<n;i++){const[a,c]=P(i,r),[d,f]=P(i+1,r),[g,h]=P(i,r+.4),[j,l]=P(i+1,r+.4);S.trim.quad(W.at(a,11.4,.3),W.at(d,11.4,.3),W.at(d,f,.3),W.at(a,c,.3),[W.nx,0,W.nz],null,G);S.trim.quad(W.at(d,11.4,-.5),W.at(a,11.4,-.5),W.at(a,c,-.5),W.at(d,f,-.5),[-W.nx,0,-W.nz],null,G);S.trim.quad(W.at(a,c,.42),W.at(d,f,.42),W.at(j,l,.42),W.at(g,h,.42),[W.nx,0,W.nz],null,CREAM);S.trim.quad(W.at(g,h,.42),W.at(j,l,.42),W.at(j,l,-.5),W.at(g,h,-.5),[0,1,0],null,CREAM)}
  W.B(S.trim,m,13,.34,1.9,1.9,.1,CREAM);W.B(S.gl,m,13,.42,1.3,1.3,.08,GLASS);for(const g of[-1,1])W.B(S.trim,m+g*2.6,12.5,.34,.8,.8,.1,CREAM)});
 // ---- the fire station: courses of pink shell stone on a dark foot, a row of red gates with panes under arches
 each(['fire','fireN'],W=>{W.B(S.trim,W.L/2,-.3,.1,W.L+.1,1.6,.2,BASE);W.B(S.trim,W.L/2,7.45,.3,W.L+.4,.3,.7,[.09,.075,.07]);W.B(S.trim,W.L/2,6.9,.12,W.L+.1,.4,.24,STONE);for(let i=1;i<8;i++)W.B(S.trim,W.L/2,.5+i*.8,.02,W.L,.035,.05,STONE.map(v=>v*.6))});
 each(['fire'],W=>{const l=4.6,n=6,u0=W.L-.6-n*l;for(let i=0;i<n;i++){const u=u0+(i+.5)*l;W.B(S.trim,u,2.2,.06,4,5.4,.12,STONE.map(v=>v*1.1));W.B(S.met,u,.65,.16,3.3,1.7,.1,GATE);W.B(S.gl,u,2.6,.15,3.1,2.2,.08,GLASS);W.B(S.gl,u,4,.15,2.3,.6,.08,GLASS);for(const g of[-1.65,-.8,0,.8,1.65])W.B(S.met,u+g,2.4,.2,.1,g===0||Math.abs(g)>1?3.6:2.4,.08,GATE);for(const h of[1.5,2.6,3.7])W.B(S.met,u,h,.2,3.3,.1,.08,GATE)}});
 // ---- 158/160: plain grey plaster, a panel of open brickwork over the entrance, a white porch with columns further on
 each(['w158'],W=>{const v=21,q=45,c=PLASTER;W.B(S.trim,v,8.7,.12,3.4,10,.24,c);for(let i=0;i<8;i++)for(let j=0;j<22;j++)if((i+j)%2)W.B(S.trim,v-1.4+i*.4,4.1+j*.43,.27,.26,.26,.08,c.map(t=>t*.45));W.B(S.trim,v,3.1,.9,4.6,.25,1.8,SLAB);W.B(S.met,v,1.4,.1,1.8,2.6,.1,SOOT);
  W.B(S.trim,q,3.6,1.5,6.4,.6,3,WHITE);W.B(S.trim,q,-.4,1.5,6.4,1.3,3,SLAB);for(const g of[-2.8,-1,1,2.8]){const p=W.at(q+g,0,2.7);W.B(S.trim,q+g,1.6,2.7,.4,3.6,.4,WHITE);post(p[0],p[2],.3)}W.B(S.met,q,1.5,.1,1.8,2.6,.1,SOOT);W.B(S.trim,W.L/2,14.1,.3,W.L+.4,.4,.8,c)});
 each(['w162'],W=>{const[k,b]=bay(W,3.1);for(let i=2;i<k;i+=4)for(let f=1;f<5;f++)loggia(W,.45+(i+.5)*b,.75+f*3.25,2.9,i,f)});
 shops(kit,wall,strips);
 // ---- the screen: a dark case on a foot, a field of dull colour without a picture
 if(SCREEN&&here(...SCREEN)){const x=SCREEN[0]-X,z=SCREEN[1]-Z,Y=y(...SCREEN);box(S.met,x,Y+3.4,z,.996,.09,1.7,6.6,.5,SOOT,true);for(const g of[-1,1])for(const[h,t,c]of[[5.2,2.4,[.34,.36,.4]],[2.7,2.5,[.4,.13,.13]]])box(S.met,x-g*.09*.27,Y+h,z+g*.996*.27,.996,.09,1.4,t,.03,c,true);post(x,z,.8)}}
