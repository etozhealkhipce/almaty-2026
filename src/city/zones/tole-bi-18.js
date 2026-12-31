// Zone nomad: Tole bi from Radostovets west over Rozybakiev to Anosov, both sides, 437 m. Outlines, addresses, entrances, drives, the two bus stops, the crossings: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 7187977 of 1 May 2023 (the south side and the middle), 6349993 of 14 November 2022 (the north side), 4980985 and 4981001 of 28 March 2022 (the lot before the mall), 6330713 of 12 November 2022 (Rozybakiev);
// Commons, aerial pictures of 13 July 2023 and a sphere of 21 December 2022 for roofs and corners, 20 March 2025 for the bus stop and 191; the satellite of 2026 for kerbs, beds, lots and the posts of the lamps.
// The frame is that of tole-bi-14.js: a = metres west along the street (1431 to 1868 here), c = metres north. Format: README.md here.
// On no picture: the ground floors of 210 to 214 and 218 behind the trees, the front of 224, the side of 216 to the yard, the yards and all backs. They are kept plain. Signs carry the general words of the game.
import {C,DARK,STEEL} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {nine,five,door,board,bin,fence,walls,showcase,displayWindow,awning,sign,streetObjects,roadSign,turnSign,noStopSign,noseSign,kerbRing,column,tramTrack,wallText,signalPost,hungSignal,cameraArm,cameraPortal,roadFrame,archWindow,tinGable,pipeRail} from './street-kit.js';
import {at,paint,patch,crack,letter} from './tole-bi-14.js';import {strip,rnd,cutUp,onWall,conditioner} from './tole-bi-17.js';
const U=[-.99519,.0977],WEST=264.4,EAST=84.4,NORTH=354.4,SOUTH=174.4;
const line=P=>P.map(p=>at(...p)),box=(a0,a1,c0,c1)=>cutUp([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);

// ---------------------------------------------------------------- houses
const CREAM='#d9ccb0',SIDING='#b9ad99',ONE='tole-bi-18 ',plain=o=>({kind:4,k:4,sd:.5,lv:1,shape:0,...o}),tower=(wall,o)=>({lv:12,kind:3,k:12,sd:.3,h:38.4,wall,shape:0,roof:'#6f6d6a',...o});
export const houses=[
 // the mall, 191 with the shop at its corner, the pub, the black shop beside it and 214A are built below in the place of the map's boxes
 ...[[1560,72],[1677,52],[1655,55],[1650,-25],[1669,-24],[1579,-41]].map(p=>[...at(...p),{gone:true}]),
 // south: slabs of nine storeys that step back from the street, each of another batch of panels
 [...at(1479,-36),nine({wall:'#b3ac9e',sd:.42})],[...at(1532,-44),nine({wall:'#a8a093',sd:.45})],[...at(1558,-49),nine({wall:'#b8ad99',sd:.41})],[...at(1775,-44),nine({wall:'#a19d94',sd:.44})],
 [...at(1484,-87),five('panel',{wall:'#b5ab9b',shape:2,roof:'#5b3a3c'})],[...at(1581,-120),five('panel',{wall:'#c9c3b5',shops:0})],
 // the low houses west of Rozybakiev: a second roof of brown tin, an old house of two storeys with a stall at its corner, an office of four storeys that leans on 218
 [...at(1648,-41.6),{lv:1,h:3.9,kind:1,k:8,sd:.4,wall:'#c0a988',shape:1,roof:'#4d3937'}],[...at(1690.6,-25),{lv:2,h:6.9,kind:1,k:8,sd:.55,wall:'#ad977b',shape:1,roof:'#5d544c'}],[...at(1717.6,-44),{lv:4,h:14.2,kind:4,k:12,sd:.5,wall:'#c4b08f',shape:0,roof:'#98a0a1'}],
 [...at(1690.6,-58),{lv:2,h:7,kind:3,k:8,sd:.45,wall:'#b8aa90',shape:1,roof:'#6d7f77'}],[...at(1690.6,-102),{lv:2,h:7.2,kind:3,k:8,sd:.6,wall:'#c2b59c',shape:1,roof:'#83817c'}],[...at(1855,-42.6),{lv:2,h:7.2,kind:3,k:8,sd:.5,wall:'#c3b699',shape:1,roof:'#57453f'}],
 // north: the two sheds in the trees, the towers of twelve storeys, the cafe in the yard, the slab 201 with its white bays
 [...at(1471,93),{lv:1,h:9.6,kind:7,k:15,sd:.2,wall:'#c2b6a8',shape:0,roof:'#98a1a4'}],[...at(1506,68),{lv:1,h:5.2,kind:7,k:15,sd:.7,wall:'#c9cac6',shape:0,roof:'#9aa3a7'}],
 [...at(1689.6,98),tower('#877c71')],[...at(1698.4,71),tower('#8f8375')],[...at(1677.4,126),tower('#81776d')],[...at(1700.8,52),{lv:1,h:4.1,kind:1,k:8,sd:.6,wall:'#86705a',shape:0,roof:'#65564a'}],
 [...at(1779,60),nine({wall:'#aca28f',sd:.47})],[...at(1847,84),nine({wall:'#b1a897',sd:.43})]];
export const build=[
 // the mall: a long hall with a red leaning front, a lower wing towards Rozybakiev
 {ring:box(1519,1580.2,54.4,101),...plain({kind:1,h:10.6,wall:SIDING,roof:'#a3a9a8'}),one:ONE+'189',far:{k:15,lv:1,h:10.6,wall:'#8f4a3f',roof:'#a3a9a8'}},
 {ring:box(1580,1598.6,56,90.4),...plain({kind:1,h:8.2,wall:SIDING,roof:'#8a3a36'}),one:ONE+'189'},
 // 191: three storeys under a red roof, a low wing behind, the shop at the corner and its green hall
 {ring:box(1665,1686.4,38,60.4),...plain({kind:1,lv:3,h:11.7,wall:CREAM,roof:'#8f3b35'}),one:ONE+'191',far:{k:8,lv:3,h:13.2,wall:CREAM,roof:'#94413a'}},
 {ring:box(1647.6,1686.2,60.2,74.8),...plain({kind:1,lv:2,h:8.2,wall:'#cdc2ab',roof:'#87948f'}),one:ONE+'191'},
 {ring:box(1647.6,1665.2,38,46),...plain({kind:1,h:4.5,wall:'#c8c3b6',roof:'#3f5a4c'}),one:ONE+'191'},{ring:box(1648,1665.2,45.8,60.4),...plain({kind:1,h:3.9,wall:'#a89c89',roof:'#34483f'}),one:ONE+'191'},
 // the pub: plaster below, a glazed floor with a brown roof above; the black shop
 {ring:box(1643,1658,-34,-15.1),...plain({kind:1,h:3.9,wall:'#cbbb9a',roof:'#54393a'}),one:ONE+'216'},{ring:box(1644.7,1656.3,-32.4,-17),...plain({kind:1,lv:2,h:6.7,wall:'#4b3b33',shape:1,roof:'#513a3b'}),one:ONE+'216',far:{k:8,lv:2,h:6.9,wall:'#a08e74',shape:1,roof:'#513a3b'}},
 {ring:box(1661.4,1676.2,-33.2,-15.1),...plain({kind:1,lv:2,h:7.5,wall:'#47494b',roof:'#8d8c87'}),one:ONE+'216b'},
 // 214A: two storeys with a tin roof
 {ring:box(1568.2,1590.4,-52.4,-30),...plain({kind:1,lv:2,h:7.6,wall:'#c6c5be',roof:'#94a5ab'}),one:ONE+'214'},
 // the cafe with a deck at the corner of the drive, not on the map
 {ring:box(1839.4,1866.1,-22.5,-12.6),...plain({kind:1,h:4,wall:'#46352b',roof:'#4f5659'}),one:ONE+'cafe'}];
export const fronts=[[1510,-29.6,12],[1492,-29.7,39],[1535,-37.7,11],[1741,-38,2],[1766.4,-38,18],[1799,-37.9,17],[1784,54,2]].map(([a,c,k])=>door(at(a,c),k));

// ---------------------------------------------------------------- the ground
/** kerbs where the satellite and the lanes of the photographs put them; a bay for cars before 191; the gaps in the strip between the two ways */
export const wide=[[[1435.4,-1],[1605,-1],[1601.6,-4.2],[1438.8,-4.2]],[[1645,-1],[1825,-1],[1821.6,-4.2],[1648.4,-4.2]],
 [[1427.9,19],[1604,19],[1600.8,21.7],[1425.4,21.7]],[[1646,19],[1862.6,19],[1859.4,21.8],[1692.4,21.8],[1690,23.8],[1657.4,23.8],[1655,21.7],[1649,21.7]],
 ...[[1548.6,1555.4],[1603.8,1636.2],[1641.4,1646.8],[1703.6,1709]].map(([a,b])=>[[a,5.4],[b,5.4],[b,11.4],[a,11.4]])].map(line);
const nib=(a0,a1,c0=4.2,c1=10.4)=>[[a0,c0+1.2],[a0+1,c0],[a1-1,c0],[a1,c0+1.2],[a1,c1-1.2],[a1-1,c1],[a0+1,c1],[a0,c1-1.2]];
/** the old bed of the tram; its first part belongs to the ring of tole-bi-17.js. In the west it narrows to the strip of the map */
const ISLES=[nib(1555.4,1603.8),nib(1636.2,1641.4),nib(1646.8,1703.6),[[1709,5.4],[1710,4.2],[1800,4.2],[1815,5],[1830,8],[1864,8.3],[1864,11.2],[1850,10.6],[1710,10.4],[1709,9.2]]];
/** only what lies over the asphalt; the strip of the map between them is paved by inlay */
export const ground=[...[[1428,1548.5,4.2,8.6],[1555.5,1603.7,4.3,8.5],[1636.4,1641.3,4.4,8.3],[1646.9,1703.5,4.3,8.3],[1709.1,1800,4.3,8.3]].map(q=>[2,strip(...q)]),[2,line([[1800,4.2],[1815,5],[1830,8],[1830,8.3],[1800,8.3]])]];
const paved=q=>[2,strip(...q),null,true],soil=q=>[0,strip(...q),null,true];
export const inlay=[
 ...[[1428,1490,7.6,10.8],[1490,1548.5,7.6,10.8],[1555.5,1603.7,7.6,10.8],[1636.4,1641.3,7.6,10.8],[1646.9,1703.5,7.6,10.8],[1709.1,1760,7.6,10.8],[1760,1815,7.6,10.9],[1822.4,1864,7.7,11.6]].map(paved),[2,strip(1815,1822.4,7.6,8.9),null,true],
 // a hollow in the strip where weeds grow
 soil([1815,1822.4,8.9,10.9]),
 // north, Radostovets to the lot: soil with old elms at the kerb, the walk behind it
 ...[[1426.8,1438.6,25.2,26.7],[1426.8,1449,21.6,25.4],[1449,1477,21.6,24.9],[1481.6,1524.6,21.6,24.9],[1533.4,1566,21.6,24.7],[1566,1599.6,21.6,24.7]].map(soil),...[[1449,1477,24.9,27.6],[1481.6,1526.6,24.9,27.6],[1532.4,1601,24.7,27.4]].map(paved),
 // before 191 all is paved but two beds; the open place at the bus stop; then grass from the kerb to the walk
 ...[[1655.4,1692.4,23.7,33.4],[1648.6,1655.4,21.6,33.4],[1646.6,1664.6,33.4,38]].map(paved),[2,strip(1669.6,1678.4,33.4,37.9),null,true],soil([1660.4,1674,25,27.6]),soil([1680.4,1690,25,27.6]),
 [2,line([[1701.6,21.7],[1739,21.7],[1737,25.4],[1731.4,30.8],[1707.4,30.8]]),null,true],soil([1739.4,1860,21.7,26.6]),
 // paths to the doors of 201
 ...[1727.5,1741.7,1750.6,1784,1804.5,1824].map(a=>paved([a-.9,a+.9,37.4,53.6])),
 // south: one walk beside the kerb, soil with trees behind it
 ...[[1439,1521.6,-7.4,-4],[1527.4,1601,-7.4,-4],[1711.6,1826,-7.4,-4],[1572,1592,-11,-7.4],[1534,1544,-10.6,-7.4],[1649,1683,-15,-4],[1641.4,1649,-15,-11],[1834,1866.4,-12.6,-1.9]].map(paved),
 soil([1683,1703.2,-13,-7.2]),
 // before the mall
 ...[[1519.4,1546,41,54.6],[1546,1580,50.6,54.6],[1580,1604,50.6,56.2]].map(paved),
 // to the doors of the slabs and before 214A
 ...[1510,1492].map(a=>paved([a-.9,a+.9,-29.6,-7.4])),...[1741,1766.4,1799].map(a=>paved([a-.9,a+.9,-37.9,-32.4])),paved([1568.4,1602,-30,-26.4]),paved([1590.4,1596,-52,-30])];
export const moveStops=[[-5370.2,877.1,...at(1718.4,26.6)],[-5233,888.85,...at(1581.6,-7)]];
export const clear=[strip(1430,1868,2.6,12.6),strip(1427,1606,19,28.6),strip(1645.6,1702,19,37.4),strip(1704,1862,19,35),strip(1437,1524,-8,-1.2),strip(1527,1608,-11.6,-1.2),strip(1640.6,1704.9,-15,-1.2),strip(1711,1826.6,-8,-1.2),strip(1833.4,1868,-23.4,-1.2),strip(1566,1602,-30,-25),...[1492,1510].map(a=>strip(a-1.6,a+1.6,-29,-7)),...[1727.5,1741.7,1750.6,1784,1804.5,1824].map(a=>strip(a-1.6,a+1.6,34,53))];

// ---------------------------------------------------------------- what stands on it
const TREES=[[1669.4,26.4,15.4,'street'],[1685.4,26.2,8.6,'elm'],[1712.6,33.8,16.2,'street'],[1724.8,33,11.4,'elm'],[1733.6,32.6,13.2,'elm'],
 // junipers and bushes at the front of 191
 [1681.2,35.8,2.6,4],[1683.4,35.4,3.1,4],[1685,36,2.4,4],[1666.8,36,2.3,4],[1679.8,36.6,2.1,4],
 // the corner of Rozybakiev and the trees before the old house
 [1599.2,-9.6,16.6,'street'],[1594.8,-10.8,14.2,'elm'],[1568.4,-9.4,13.8,'elm'],[1530.4,-9.8,12.6,'elm'],[1687.4,-10.2,12.8,'elm'],[1692.8,-9.4,14.6,'street'],[1699.4,-10.6,11.6,'elm']];
const BOARDS=[1478.4,1536,1745.6,1842.6];
/** paths, boards and the bars for exercise keep their place free of trees: a, c, metres */
const FREE=[[1492,-9.2,1.7],[1510,-9.2,1.7],[1517.4,-9.4,3.2],[1504,-9.2,4.4],[1541,-9.2,4]];
const row=(c,a0,a1,step,k,h0,h1,wob=1,skip)=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k),q=rnd(i,k+37),x=a+q*1.5,z=c+(p-.5)*wob;if(p>.14&&!(skip&&skip(x))&&!FREE.some(f=>Math.hypot(f[0]-x,f[1]-z)<f[2])&&!(c>0&&BOARDS.some(b=>Math.abs(b-x)<1.5))&&!TREES.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.4))TREES.push([+x.toFixed(2),+z.toFixed(2),+(h0+(h1-h0)*q).toFixed(1),q>.66?'street':p>.95?'birch':'elm']);a+=step*(.7+.6*q)}};
// old elms at the northern kerb as far as the lot, fewer before it, a thin young wood before 201
row(23.2,1429,1475,4.2,41,10,17.5);row(23.2,1483,1523,4.8,43,10,16.5);row(23.1,1535,1597,7.2,47,9,14.5);row(29.8,1486,1522,6.6,53,8,13.5);
row(23.6,1741,1859,4.6,59,8,14);row(27.4,1743,1859,6.2,61,8.5,15,1.8);row(32,1746,1860,7.4,67,9,15.5,2);
// the south: a dense row behind the walk
row(-9.2,1440,1520,5.4,71,9.5,16,1.6);row(-9.4,1546,1566,6.2,73,10,15,1);row(-9.2,1713,1824,5,79,8.5,15.5,1.8);
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const boards=[[...at(BOARDS[0],24.2),WEST+.6,2,1],[...at(BOARDS[1],23.4),WEST+.6,5,1],[...at(BOARDS[2],25),WEST+.6,3,1],[...at(BOARDS[3],25),WEST+.6,6,1],[...at(1657.8,26.4),WEST+.6,1,1],[...at(1517.4,-9.4),EAST+.6,0,1],[...at(1636.4,-9.8),EAST+.6,4,1],[...at(1768,26.6),WEST+.6,7,1],[...at(1584.6,-10.4),EAST+.6,5,1]];
export const wires=[{P:[...at(1433,8),...at(1864,8)],w:11.4}];
export const things=[bin(at(1713.2,27.6),SOUTH),bin(at(1575.8,-9.4),NORTH),bin(at(1646.6,34.6),SOUTH),[...at(1537,-9.2),NORTH,'rack'],[...at(1541,-9.2),NORTH,'rack'],[...at(1605.2,25.8),SOUTH,'cabinet'],[...at(1650.2,-9.4),NORTH,'cabinet'],[...at(1724.6,27.4),SOUTH,'bench']];
/** the lot before the mall in two rows with places free, the bay before 191, cars at the drive beside 216 */
export const cars=[];{const put=(a,c,ux,uz,i,k)=>{const q=rnd(i,k),w=(q-.5)*.06,x=ux*U[0]-uz*U[1],z=ux*U[1]+uz*U[0];cars.push([...at(a+(q-.5)*.3,c+(q-.5)*.5),x-z*w,z+x*w])};
 for(let a=1549,i=0;a<1604;a+=2.9,i++){if(rnd(i,83)>.34&&a<1601)put(a,36.4,0,i%4?-1:1,i,83);if(rnd(i,89)>.42&&Math.abs(a-1570)>3)put(a,49.4,0,i%3?1:-1,i,89)}
 for(const[a,i]of[[1661,1],[1667.4,2],[1680,3],[1686.4,4]])put(a,22.7,1,0,i,97)}
export const fences=[fence(line([[1839.6,-9.4],[1849.4,-9.4]]),0,.9),fence(line([[1853.4,-9.4],[1865.8,-9.4]]),0,.9)];
/** patches, cracks, the letter of the bus lane, arrows before the lights */
const arrow=(a,c,g)=>[paint([a,c],[a+3.6*g,c],.16),paint([a+3*g,c-.45],[a+4.8*g,c],.16),paint([a+3*g,c+.45],[a+4.8*g,c],.16)];
export const marks=[...[[1444,15.6,5.8,1.2,.36],[1462,.4,3.6,1.9,.32],[1488,18.2,7.4,.9,.4],[1503,-2.4,3,1.7,.36],[1521,13,4.4,2,.3],[1543,1.8,6.2,1,.38],[1566,17.4,2.8,2.2,.34],[1588,-1.2,5,1.3,.36],[1617,8.6,3.6,2.4,.32],[1628,16.4,5.2,1.1,.4],[1659,2.2,3.2,1.8,.34],[1676,13.4,6.8,1,.38],[1697,18.8,3,2.1,.32],[1722,-.4,5.6,1.2,.36],[1738,14.8,2.8,1.8,.34],[1763,1.6,7,.9,.4],[1786,18,4.2,1.6,.34],[1808,13.2,3.2,2.1,.32],[1846,15.2,5.4,1.1,.38]].flatMap(p=>patch(...p)),
 ...[[[1454,2.6],[1459,2.2],[1465,3]],[[1496,13.2],[1496.8,16.6],[1496.2,19.4]],[[1534,-1.6],[1539,-1.1],[1545,-1.9]],[[1612,12.4],[1618,13],[1625,12.2]],[[1668,17.4],[1673,17.9],[1680,17.1]],[[1729,3.2],[1729.8,.2],[1729,-3]],[[1773,16.2],[1779,15.7],[1784,16.5]],[[1835,18.4],[1841,18],[1848,18.7]]].flatMap(crack),
 ...[[1470,19.6],[1562,19.6],[1716,19.8],[1822,19.9]].flatMap(([a,c])=>letter(a,c,-1)),...[[1500,-2.7],[1590,-2.7],[1720,-2.7],[1782,-2.7]].flatMap(([a,c])=>letter(a,c,1)),
 ...[[1584,12.3,1],[1584,16,1],[1586,19.6,1],[1668,6.1-3.9,-1],[1668,-.8,-1]].flatMap(p=>arrow(...p))];

// ---------------------------------------------------------------- the picture
/** walls that carry something, from left to right as seen from outside */
const WALL={mf:onWall([1550,72],[1580.2,54.4],[1519,54.4]),me:onWall([1550,72],[1519,54.4],[1519,101]),wf:onWall([1590,72],[1598.6,56],[1580,56]),we:onWall([1590,72],[1598.6,90.4],[1598.6,56]),
 hf:onWall([1675,50],[1686.4,38],[1665,38]),he:onWall([1675,50],[1665,38],[1665,60.4]),hw:onWall([1675,50],[1686.4,60.4],[1686.4,38]),sf:onWall([1656,42],[1665.2,38],[1647.6,38]),se:onWall([1656,42],[1647.6,38],[1647.6,46]),
 pn:onWall([1650,-16],[1643,-15.1],[1658,-15.1]),pe:onWall([1650,-16],[1643,-34],[1643,-15.1]),pw:onWall([1650,-16],[1658,-15.1],[1658,-34]),un:onWall([1650,-25],[1644.7,-17],[1656.3,-17]),ue:onWall([1650,-25],[1644.7,-32.4],[1644.7,-17]),uw:onWall([1650,-25],[1656.3,-17],[1656.3,-32.4]),
 bn:onWall([1669,-24],[1661.4,-15.1],[1676.2,-15.1]),be:onWall([1669,-24],[1661.4,-33.2],[1661.4,-15.1]),on:onWall([1690.6,-25],[1684.4,-14.8],[1696.7,-14.4]),
 dn:onWall([1579,-41],[1568.2,-30],[1590.4,-30]),dw:onWall([1579,-41],[1590.4,-30],[1590.4,-52.4]),gn:onWall([1717.6,-44],[1712,-34.9],[1723.2,-34.9]),ge:onWall([1717.6,-44],[1712,-53],[1712,-34.9]),e218:onWall([1775,-44],[1723.1,-51],[1723.2,-38.1]),
 kn:onWall([1850,-18],[1839.4,-12.6],[1866.1,-12.6]),ke:onWall([1850,-18],[1839.4,-22.5],[1839.4,-12.6]),s201:onWall([1779,60],[1840.4,54.2],[1718.1,53.3])};
const RED=C('#8a3630'),RUST=C('#9a6a2e'),CREAMY=C(CREAM),STONE=C('#e0d6be'),GLASS=[.06,.075,.085],WHITE=C('#cfcec8'),GREEN=C('#1f7a54'),MAROON=C('#5a1f2c'),BLUE=C('#1d3f8f'),GOLD=C('#d9a516'),BROWN=C('#54393a'),FRAME=C('#4a3529'),PLINTH=C('#77726a'),GREY=[.6,.6,.58],TRUSS=C('#b4b6b5');
const tri=(m,W,P,c)=>{const q=P.map(([u,h,o])=>W.at(u,h,o));m.quad(...q,q[2],[W.nx,0,W.nz],null,c)};
/** a red A of two beams with a white board in it, leaning out of the front of the mall */
const tent=(S,W,u,w,top,o,fill)=>{const h0=.1,b=.5;for(const g of[-1,1]){const p=(k,h,d)=>W.at(u+g*k,h,d);const Q=g>0?[p(w/2,h0,o),p(0,top,o),p(0,top-1,o),p(w/2-b*1.3,h0,o)]:[p(w/2-b*1.3,h0,o),p(0,top-1,o),p(0,top,o),p(w/2,h0,o)];S.met.quad(...Q,[W.nx,0,W.nz],null,RED);
  const s=1/Math.hypot(w/2,top),n=[(W.nz*g*top+0)*s,w/2*s,-W.nx*g*top*s],E=[p(w/2,h0,o),p(w/2,h0,0),p(0,top,0),p(0,top,o)];S.met.quad(...(g>0?E:[E[1],E[0],E[3],E[2]]),n,null,RED.map(v=>v*.8))}
 const at0=(h)=>w/2*(1-h/top);const lo=3.5,hi=top-1.1;S.trim.quad(W.at(u-at0(lo)+.5,lo,o-.06),W.at(u+at0(lo)-.5,lo,o-.06),W.at(u+at0(hi)*.25,hi,o-.06),W.at(u-at0(hi)*.25,hi,o-.06),[W.nx,0,W.nz],null,fill);W.B(S.trim,u,lo-.08,o-.1,2*at0(lo)-1,.2,.22,fill.map(v=>v*.7))};
const windows=(S,W,us,h,w,hh,frame=FRAME)=>{for(const u of us){W.B(S.trim,u,h,.05,w+.24,hh+.24,.1,frame);W.B(S.gl,u,h,.1,w,hh,.08,GLASS);W.B(S.met,u,h,.15,.06,hh,.04,frame)}};
export function draw(kit){
 const{S,rod,wire,here}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the mall: a red tin front that leans out over dark glass, white boards in red gables, pale siding with tall windows at the east end
 {const W=wall('mf');if(W){const L=W.L,E=48,N=[W.nx*.93,.36,W.nz*.93];curtain(kit,W,E/2,2.6,E,4.3,24,1,[.06,.07,.075],[.05,.045,.045]);W.B(S.trim,L/2,.2,.08,L,.7,.18,PLINTH);
   for(let i=0;i<16;i++){const u=i*E/16,v=u+E/16,k=.9+.16*rnd(i,5);S.met.quad(W.at(u,4.8,1.5),W.at(v,4.8,1.5),W.at(v,10.9,-.5),W.at(u,10.9,-.5),N,null,RED.map(q=>q*k))}W.B(S.met,E/2,4.72,.75,E,.16,1.6,RED.map(v=>v*.5));
   for(const g of[0,E]){const P=[[g,4.8,1.5],[g,4.8,0],[g,10.6,-.1],[g,10.6,-.4]].map(p=>W.at(...p));S.met.quad(...(g?P:[P[1],P[0],P[3],P[2]]),[W.nz*(g?1:-1),0,-W.nx*(g?1:-1)],null,RED.map(v=>v*.7))}
   tent(S,W,7,13,8.6,2.1,WHITE);tent(S,W,22,11,10.2,2.4,C('#c9b9a4'));tent(S,W,40.5,16,10.4,2.2,WHITE);
   wallText(kit,W,'СТРОЙМАТЕРИАЛЫ',13.4,9.8,.8,GREEN,{offset:-.02});wallText(kit,W,'ТЕХНИКА',30.8,5.6,.8,[.7,.68,.64],{offset:1.62});W.B(S.met,30.8,5.6,1.5,6.4,1.3,.16,DARK);wallText(kit,W,'ВСЁ ДЛЯ ДОМА',40.5,4.3,.62,GREEN,{offset:2.2});
   W.B(S.met,37.8,6.1,2.18,1.9,1.5,.06,GREEN);W.B(S.met,37.8,5.9,2.22,1,.8,.05,WHITE);W.B(S.met,43,6,2.18,2.5,.7,.06,GREEN);W.B(S.met,41.95,6.7,2.18,.16,.9,.06,GREEN);wallText(kit,W,'ДВЕРИ',22,4.2,.5,C('#8a4a1c'),{offset:2.4});
   showcase(kit,W,22,4,{bottom:.2,top:3,depth:.4,color:GLASS});W.B(S.met,22,3.1,.9,4.6,.14,1.8,DARK);
   for(let u=E+.6;u<L;u+=.62)W.B(S.trim,u,5.5,.02,.05,10.2,.05,C('#9c917f'));windows(S,W,[50.6,54.6,58.4],3.8,2.3,5,[.06,.06,.06])}
  const E=wall('me');if(E){for(let u=.6;u<E.L;u+=1.24)E.B(S.trim,u,5.4,.02,.05,10,.05,C('#9c917f'));E.B(S.trim,E.L/2,.2,.08,E.L,.7,.18,PLINTH);E.B(S.met,30,2,.08,4,3.6,.12,C('#8e938f'))}
  const F=wall('wf');if(F){const L=F.L;F.B(S.met,L/2,8.2,.2,L+.6,.5,.6,RED);F.B(S.trim,L/2,.2,.08,L,.7,.18,PLINTH);windows(S,F,[3.4,7.6,11.8],3.7,2.4,4.6,[.06,.06,.06]);for(let u=.6;u<L;u+=.62)F.B(S.trim,u,4.3,.02,.05,7.6,.05,C('#9c917f'))}
  const R=wall('we');if(R){const L=R.L;R.B(S.met,L/2,8.2,.2,L+.6,.5,.6,RED);R.B(S.trim,L/2,.2,.08,L,.7,.18,PLINTH);for(let i=0;i<5;i++)R.B(S.met,3+i*7,8.22,-9,1.1,.16,17.6,i%2?GREY:RED.map(v=>v*1.2));windows(S,R,[20,24.5,29],3.7,2.2,4.4,[.06,.06,.06]);for(let u=.6;u<L;u+=1.24)R.B(S.trim,u,4.3,.02,.05,7.6,.05,C('#9c917f'))}}
 // ---- 191: windows with round heads under the roof, plaster panels, a maroon band over the ground floor, a gable to the street
 {const face=(W,n,shop)=>{const L=W.L,d=L/n;for(let i=0;i<n;i++){const u=(i+.5)*d;archWindow(kit,W,u,8.1,9.5,.78,{glass:[.07,.06,.055],stone:STONE,band:.2});W.B(S.trim,u,7.3,.06,1.7,.9,.08,STONE);W.B(S.trim,u,7.3,.09,1.3,.55,.06,CREAMY);windows(S,W,[u],5.65,1.6,2.1);W.B(S.trim,i*d+.02,7.4,.12,.46,7.6,.24,STONE)}W.B(S.trim,L-.02,7.4,.12,.46,7.6,.24,STONE);
   W.B(S.trim,L/2,11.35,.18,L+.5,.5,.5,STONE);W.B(S.trim,L/2,.25,.08,L,.8,.16,PLINTH);if(shop){W.B(S.met,L/2,3.95,.35,L+.3,.95,.7,MAROON);curtain(kit,W,L/2,2.05,L-1,2.9,Math.round(L/2),1,[.05,.075,.07],[.05,.12,.1])}};
  const W=wall('hf');if(W){const L=W.L;tinGable(kit,W,{depth:22.4,eave:11.7,top:15.7,over:.6,color:C('#8f3b35'),face:CREAMY,rim:STONE});face(W,5,true);for(const u of[.3,L*.2,L*.4,L*.6,L*.8,L-.3])W.B(S.trim,u,1.75,.62,.42,3.5,.42,STONE);
   sign(kit,W,L*.3,4,3.95,{text:'БАНК',color:MAROON,height:.8,offset:.74,depth:.05});wallText(kit,W,'АСХАНА',L/2,13,.8,RED,{offset:.06});wallText(kit,W,'РЕСТОРАН',L/2,12.05,.55,GREEN,{offset:.06})}
  const E=wall('he');if(E)face(E,5,false);const Q=wall('hw');if(Q)face(Q,5,true);
  // the shop at the corner: a blue band over windows pasted with bright sheets
  for(const n of['sf','se']){const w=wall(n);if(!w)continue;const L=w.L;w.B(S.met,L/2,3.95,.3,L+.6,1.15,.6,BLUE);w.B(S.met,L/2,4.62,.3,L+.7,.14,.7,[.6,.61,.6]);w.B(S.trim,L/2,.3,.08,L,.7,.16,PLINTH);const k=Math.max(2,Math.round(L/3)),d=L/k,INK=['#8d2f62','#2d6f9e','#3f8a5f','#c27a2a','#6b4a86','#a33a35'];
   for(let i=0;i<k;i++){const u=(i+.5)*d;if(n==='sf'&&i===2){w.B(S.met,u,1.6,.12,d-.3,2.9,.1,DARK);showcase(kit,w,u,d-.6,{bottom:.3,top:2.9,depth:.2,color:GLASS});continue}w.B(S.met,u,1.95,.1,d-.24,2.5,.1,C(INK[(i+(n==='se'?3:0))%6]));w.B(S.met,u-.1*d,2.2,.16,d*.5,.9,.03,C('#cfcac0'));w.B(S.met,u,1.2,.16,d*.6,.2,.03,C('#d8b23c'))}
   if(n==='sf')sign(kit,w,L*.55,9,3.95,{text:'Телефоны • Ремонт',color:BLUE,height:.95,offset:.62,depth:.04})}}
 // ---- the pub: windows in brown frames, a skirt of brown tin, a dark band with a yellow word, the glazed floor above
 {for(const[n,us]of[['pn',[1.7,4.7,10.4,13.4]],['pe',[1.8,5,8.2,14.4,17.2]],['pw',[2,6,10]]]){const W=wall(n);if(!W)continue;const L=W.L;W.B(S.trim,L/2,.25,.07,L,.9,.14,C('#a08a6c'));windows(S,W,us,2.05,2.3,1.9);S.met.quad(W.at(-.9,3.15,1.1),W.at(L+.9,3.15,1.1),W.at(L,4.05,0),W.at(0,4.05,0),[W.nx*.63,.77,W.nz*.63],null,BROWN);W.B(S.met,L/2,3.1,1.06,L+2.1,.1,.08,BROWN.map(v=>v*.6));
   if(n!=='pw'){const u=n==='pn'?7.5:11.4;W.B(S.met,u,1.3,.1,1.5,2.5,.1,DARK);showcase(kit,W,u,1.2,{bottom:.5,top:2.4,depth:.18,color:GLASS});W.B(S.trim,u,.06,.8,2.2,.3,1.6,PLINTH)}conditioner(S,W,n==='pn'?3.2:6.6,.9)}
  for(const n of['un','ue','uw']){const W=wall(n);if(!W)continue;const L=W.L;W.B(S.met,L/2,4.45,.12,L+.3,.85,.24,C('#34363a'));curtain(kit,W,L/2,5.75,L-.5,1.6,Math.round(L/1.9),1,[.07,.075,.075],FRAME.map(v=>v*.7));if(n!=='uw')wallText(kit,W,'ГРИЛЬ БАР',L/2,4.45,.6,GOLD,{offset:.26})}
  // the mast of the telephone behind it
  const q=place(1659.8,-35);if(q){for(const[u,v]of[[-.5,-.4],[.5,-.4],[0,.5]])q.rod(S.met,[u,v,-.2],[u*.4,v*.4,15],.05,STEEL);for(let i=0;i<9;i++){const h=.8+i*1.6,k=1-.6*h/15,P=[[-.5*k,-.4*k],[.5*k,-.4*k],[0,.5*k]];for(let j=0;j<3;j++)q.rod(S.met,[...P[j],h],[...P[(j+1)%3],h+.9],.025,STEEL)}for(const[u,v]of[[-.45,0],[.45,.1],[0,-.5]])q.B(S.met,u,v,13.6,.28,1.9,.28,[.66,.66,.64],true);q.post(0,0,.6)}}
 // ---- the black shop: yellow frames, signs over both floors, a railed terrace before it
 {const W=wall('bn');if(W){const L=W.L;W.B(S.met,L/2,7,.25,L+.2,1,.5,C('#26282b'));for(const[u,t]of[[L*.27,'Телефоны • Ремонт'],[L*.74,'ДҮКЕН • МАГАЗИН']])sign(kit,W,u,L*.42,7,{text:t,color:C('#26282b'),height:.7,offset:.53,depth:.04});
   for(const u of[2.6,7.4,12.2]){W.B(S.met,u,4.9,.08,3.6,2.4,.14,GOLD);W.B(S.gl,u,4.9,.16,3.1,1.9,.08,GLASS)}W.B(S.met,L/2,3.4,.2,L,.5,.4,C('#3a4c86'));displayWindow(kit,W,3.6,4.4,{trade:'food',bottom:.5,top:2.9});displayWindow(kit,W,11.6,4,{trade:'food',bottom:.5,top:2.9});W.B(S.met,7.6,1.5,.1,1.5,2.8,.12,DARK);W.B(S.trim,.3,3.9,.3,.6,7.6,.7,C('#bfbcb2'))}
  const E=wall('be');if(E){E.B(S.met,E.L-4,4.9,.08,3.6,2.4,.14,GOLD);E.B(S.gl,E.L-4,4.9,.16,3.1,1.9,.08,GLASS);conditioner(S,E,5,5)}pipeRail(place(1664.4,-12.9),5.4,[GOLD,C('#c98a1c')],1.05)}
 // ---- 216: an old plastered house, a red stall at its corner; the brown attic of the office; the bands on the blind end of 218
 {const W=wall('on');if(W){W.B(S.met,3.4,1.5,.3,5.6,2.9,.6,C('#9c1f22'));W.B(S.met,3.4,1.35,.62,1.5,2.4,.06,DARK);sign(kit,W,3.4,4.6,3.25,{text:'Дүкен 24/7',color:C('#7d181b'),height:.6,offset:.5,depth:.3});for(let i=0;i<3;i++)W.B(S.trim,3.4,.12-i*.12,.9+i*.32,2.4,.3,.34,PLINTH);W.B(S.trim,W.L/2,6.7,.3,W.L+.4,.24,.7,C('#4b4139'))}
  for(const n of['gn','ge']){const Q=wall(n);if(!Q)continue;Q.B(S.trim,Q.L/2,12.9,.06,Q.L+.1,2.3,.14,C('#7a5844'));Q.B(S.met,Q.L/2,14.2,.06,Q.L+.2,.14,.3,[.5,.51,.5]);if(n==='gn'){Q.B(S.met,Q.L/2,1.3,.1,1.6,2.4,.12,DARK);Q.B(S.met,Q.L/2,2.9,.6,2.6,.14,1.2,[.4,.41,.41])}}
  const E=wall('e218');if(E)for(const[h0,h1,c]of[[15.5,17.3,'#8f5a41'],[17.3,18.7,'#c5c0b4'],[18.7,20.6,'#8f5a41']])E.B(S.trim,E.L/2,(h0+h1)/2,.02,E.L-.4,h1-h0,.06,C(c))}
 // ---- 214A: dark glass below, white boards above, a slope of tin over the front
 for(const n of['dn','dw']){const W=wall(n);if(!W)continue;const L=W.L;curtain(kit,W,L/2,1.9,L-1,2.9,Math.round(L/2.2),1,[.05,.06,.065],[.05,.05,.05]);W.B(S.met,L/2,3.75,.3,L+.3,.7,.6,C(n==='dn'?'#4a2b2c':'#b9bab6'));W.B(S.trim,L/2,.1,.1,L,.5,.2,PLINTH);windows(S,W,Array.from({length:6},(_,i)=>(i+.5)*L/6),5.6,2.2,1.5,C('#8d8f8c'));W.B(S.met,L/2,7.55,.3,L+.8,.3,.9,C('#94a5ab'));if(n==='dw')wallText(kit,W,'АВТОШКОЛА',6,3.76,.5,C('#a3161a'),{offset:.62});else sign(kit,W,15.6,4.6,3.75,{text:'Кеңсе тауарлары',color:C('#4a2b2c'),height:.6,offset:.62,depth:.04})}
 // ---- the cafe at the end: dark glass under a broad brick-red band, a canopy over the deck
 {const W=wall('kn');if(W){const L=W.L;W.B(S.trim,8,4.1,.16,16,1.5,.32,C('#8f4a30'));wallText(kit,W,'ШАШЛЫК',8,4.1,.62,[.7,.68,.62],{offset:.34});curtain(kit,W,L/2,1.75,L-.8,2.7,16,1,[.06,.065,.065],FRAME.map(v=>v*.6));W.B(S.met,L/2,3.25,1.3,L,.12,2.6,C('#4f5659'));for(let i=0;i<=6;i++){const u=.3+i*(L-.6)/6;W.B(S.trim,u,1.5,2.45,.14,3.4,.14,FRAME)}W.B(S.met,13.4,1.35,.16,1.6,2.4,.1,DARK)}
  const E=wall('ke');if(E){curtain(kit,E,E.L/2,1.75,E.L-.8,2.7,5,1,[.06,.065,.065],FRAME.map(v=>v*.6));E.B(S.trim,E.L/2,4.1,.16,E.L,1.5,.32,C('#8f4a30'))}}
 // ---- 201: awnings and signs of the small shops along its foot
 {const W=wall('s201');if(W)for(const[a,w,c,t]of[[1727.5,5.4,'#2f7d6a','ДӘРІХАНА • АПТЕКА'],[1741.7,4.4,'#7a3d5c','СҰЛУЛЫҚ • КРАСОТА'],[1750.6,4.6,'#2a6f94','Тіс емханасы'],[1804.5,4.4,'#6a3b2a','Шаштараз'],[1824,8.4,'#8a5a24','АЗЫҚ-ТҮЛІК • ПРОДУКТЫ']]){const u=1840.4-a;awning(kit,W,u,w,3.35,1.3,C(c).map(v=>v*.8));sign(kit,W,u,Math.min(w,4.6),3.85,{text:t,color:C(c),height:.62,offset:.2,depth:.12})}}
 // ---- between the two ways: kerbs, the rails of the old tram, wires from lamp to lamp
 ISLES.forEach(P=>kerbRing(place,P));
 for(const[a0,a1]of[[1427,1547.6],[1556.4,1602.8],[1647.8,1702.6],[1710,1798]])for(const c of[5.25,7.3]){const n=Math.round((a1-a0)/12);tramTrack(kit,Array.from({length:n+1},(_,i)=>at(a0+(a1-a0)*i/n,c)),{color:[.075,.062,.052]})}
 if(wire)for(let i=0;i+1<POLES.length;i++){const p=at(POLES[i],8.6),q=at(POLES[i+1],8.6);if(!here(...p))continue;for(const[o,h]of[[-.18,8.2],[.18,8.2],[0,7.8]])wire([p[0]-kit.X+U[1]*o,kit.y(...p)+h,p[1]-kit.Z-U[0]*o],[q[0]-kit.X+U[1]*o,kit.y(...q)+h,q[1]-kit.Z-U[0]*o],.55,.1,.13,5)}
 // ---- signs, lights, the two trusses and the beam with cameras at Rozybakiev
 turnSign(place(1502.4,9),{kind:'back'});turnSign(place(1556.8,8.8),{kind:'ahead',g:1});turnSign(place(1602.2,6),{kind:'ahead',g:1});noseSign(place(1637.6,7.2));turnSign(place(1710.8,8.8),{kind:'ahead'});turnSign(place(1748.6,5.2),{kind:'back',g:1});
 noStopSign(place(1712,22.7));roadSign(place(1714.4,22.9),{kind:'bus',h:2.8});roadSign(place(1575,-5),{kind:'bus',h:2.8,g:1});roadSign(place(1534.6,29.6),{kind:'parking',h:2.6});roadSign(place(1610.4,-5.4),{kind:'cross',h:2.6,g:1});roadSign(place(1601.8,23),{kind:'cross',h:2.6});
 const gate={legs:TRUSS,foot:TRUSS,bays:12};roadFrame(kit,at(1601,8.8),at(1601.9,24.2),gate);hungSignal(place(1601.2,12.6),6.5,-1);hungSignal(place(1601.5,17.8),6.5,-1);
 roadFrame(kit,at(1648.8,-6.2),at(1648,8.8),gate);hungSignal(place(1648.6,-1.4),6.5,1);
 cameraPortal(kit,at(1653.2,8.8),at(1653.8,25.4),{side:1,h:6.8,cams:[.12,.25,.4,.55,.7],bus:.82,posts:[TRUSS,C('#aaa79c')],beam:RUST});cameraArm(place(1639,-9.2,90),{reach:12,h:6.6,cams:[3,5,7,9,11],side:1,g:-1,color:TRUSS});
 for(const[a,c,g]of[[1612.4,23.6,-1],[1637.6,-6,1]])signalPost(place(a,c),{arm:.9,side:-1,g});signalPost(place(1636.6,24.4,90),{arm:.9,side:1});signalPost(place(1611.6,-7.2,90),{arm:.9,side:1,g:1});
 // ---- the yellow bars for exercise in the trees near 212
 for(const[a,c,w]of[[1506,-8.8,2.6],[1503.4,-10.6,1.8],[1501.6,-8.6,2.2]]){const q=place(a,c);if(!q)continue;for(const g of[-1,1]){q.rod(S.met,[g*w/2,0,-.2],[g*w/2,0,2.3],.045,GOLD);q.post(g*w/2,0,.09)}q.rod(S.met,[-w/2,0,2.25],[w/2,0,2.25],.03,GOLD);q.rod(S.met,[-w/2,0,1.2],[w/2,0,1.2],.03,GOLD)}
}
/** lamps with two arms between the two ways, as the shadows on the satellite count them */
const POLES=[1431.2,1476,1519.8,1563.2,1599.4,1647.8,1692.2,1736,1781.6,1826.6];
export const median=[{x0:-5505,x1:-5088,a:1.665,at:POLES.map((a,i)=>at(a,i===9?9.4:8.6))}];
