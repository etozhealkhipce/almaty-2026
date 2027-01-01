// Zone elif: Zharokov street from Timiryazev south to Khodzhanov, 1700 m, the continuation of elif-zharokov.js. Outlines and addresses: OpenStreetMap (December 2026), storeys too unless the photographs show another number (4 Utepov, 253, 255, 257 and the low houses at s 921 and 971).
// Looks, only looked at: KartaView drives 7550953 (19 July 2023, northward, Basenov to Timiryazev) and 6204841 (8 October 2022, southward, the whole length; its places lag ten metres behind, which is put right here).
// Written by s = metres south of Timiryazev along the middle of the street and d = metres to the west of it: A(s, d); east is minus. One road with kerbs near |d| = 6.6 down to Utepov (s 725), two halves with a planted strip between them after it, kerbs near |d| = 9…11.
// On no picture: the eastern side behind its trees and walls from Basenov to Utepov (but for the low white building at s 661…681) and after Si Sinkhai, the front of the boards on the arm after Basenov, the yards, the western houses behind greenery. They keep the general look. The four houses of five storeys at s 817…934 were a building site in 2022: they get the plain look of
// a new house, their colours were not found. Left out: the paintings on the corner house at Timiryazev and on 4 Utepov, the banner on the house opposite, names of firms, the cycle lane along the eastern kerb (a task of its own). The words on the boards are general words. Format: README.md here.
import {F,P,L,M,O} from './kit.js';import {C} from './republic-parts.js';import {axisOf,dress,r2} from './elif-serkebaev.js';
import {roadFrame,framePlate,hungSignal,namesBoard,laneBoard,passSign,roadSign,noStopSign,limitSign,pylon,globeFence,tinFence,towerFront,bayStripes,cladFront,mansard} from './street-kit.js';
const AX=[[0,-4217.5,3680.9],[40.69,-4213.6,3721.4],[138.89,-4203.7,3819.1],[168.23,-4200.8,3848.3],[271.75,-4190.4,3951.3],[341.72,-4183.3,4020.9],[362.32,-4181.3,4041.4],[417.16,-4176.1,4096],[450.42,-4172.9,4129.1],[520.54,-4166.2,4198.9],[576.69,-4160.9,4254.8],[677.15,-4151.3,4354.8],[727.74,-4145.9,4405.1],[747.4,-4143.4,4424.6],[775.13,-4139.1,4452],[833.81,-4130.2,4510],[897.53,-4122.9,4573.3],[932.42,-4119.3,4608],[957.24,-4116.8,4632.7],[1017.52,-4111,4692.7],[1103.69,-4103,4778.5],[1189.27,-4095,4863.7],[1216.9,-4092.3,4891.2],[1242.21,-4090,4916.4],[1261.28,-4088.4,4935.4],[1366.38,-4079.2,5040.1],[1376.9,-4078.6,5050.6],[1446.6,-4072.1,5120],[1526.94,-4064.7,5200],[1576.15,-4060.2,5249],[1651.36,-4053.3,5323.9],[1680.58,-4050.7,5353],[1714.74,-4047.4,5387],[1814.24,-4037.4,5486]];
export const{leg,A}=axisOf(AX);
const strip=(s0,s1,d0,d1)=>[A(s0,d0),A(s1,d0),A(s1,d1),A(s0,d1)],line=(...L)=>L.map(p=>A(...p)),NORTH=354.8;
const cut=(a,b,l,f)=>{const n=Math.max(1,Math.round((b-a)/l)),w=(b-a)/n;return Array.from({length:n},(_,i)=>f(a+i*w,a+(i+1)*w))};

// ---------------------------------------------------------------- houses
const SLATE='#7f7c77',P4=(wall,o)=>P(4,wall,.45,{h:13.9,shape:1,roof:SLATE,...o}),low=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:3.8,shape:2,roof,...o}),F9=(wall,o)=>F(.8,wall,{h:27.6,shape:0,roof:'#8b8880',blind:e=>e.L<17,...o}),office=(lv,wall,h,o)=>({lv,kind:4,k:12,sd:.4,wall,h,shape:0,roof:'#8d8a84',...o});
export const houses=[
 // ---- west, Timiryazev to Basenov: pale stone on brick, cream tiles with columns of red brick, yellow plaster over shops
 [-4242,3736,P(3,'#cdc5b1',.45,{h:10.7,shape:1,roof:'#5a544f',balconies:false})],[-4233,3787,{lv:3,kind:4,k:10,sd:.4,wall:'#d8d0b8',h:11,shape:1,roof:'#7d4a3c',entrances:[],shops:0}],
 [-4224,3855,P4('#d9c488')],[-4217,3921,P(5,'#dccb92',.45,{h:16.9,shape:1,roof:SLATE})],[-4212,3977,P4('#d9c27c')],[-4219,4017,P4('#dcca82')],
 // ---- west, Basenov to Utepov and its southern corner: grey-brown concrete, a long house of grey-brown brick with a pink end wall (five storeys on the pictures, three on the map)
 [-4192,4297,{lv:3,kind:4,k:10,sd:.4,wall:'#8d8374',h:12,shape:0,roof:'#77736d'}],[-4201,4423,P(5,'#8f7f6d',.2,{h:16.9,shape:0,roof:'#77736d',blind:e=>e.L<14})],
 // ---- west, Utepov to Si Sinkhai: a cafe, old village houses, a house with a glazed gable, the office of brown-red stone and blue glass (three storeys, two on the map), the inn under a green roof, houses under slate, the long panel house
 [-4162,4463,{lv:2,kind:1,k:8,sd:.4,wall:'#9a968e',h:6.2,shape:2,roof:'#6f6d69',shops:0}],[-4157,4499,O('#d3d2cb',{h:6.2,shape:2,roof:SLATE})],[-4152,4523,{lv:2,kind:4,k:8,sd:.4,wall:'#66686a',h:6.4,shape:2,roof:'#55585b',entrances:[],blind:e=>e.L<13}],[-4165,4563,office(3,'#7f655b',11,{entrances:[],blind:e=>e.L>12})],
 [-4155,4596,{lv:1,kind:1,k:8,sd:.4,wall:'#c8bda3',h:4.3,shape:2,roof:'#3f7668',shops:0,entrances:[]}],[-4148,4622,low('#c9c0ab',SLATE,{kind:1})],[-4144,4649,low('#cdc8ba','#767b80',{kind:1,h:4.4})],[-4139,4686,low('#c6c0b2',SLATE,{kind:1})],[-4138,4785,L(5,'#b9b1a0',.8,{h:16.9,shape:1,roof:SLATE})],
 // ---- west, Si Sinkhai to Khodzhanov: white terraces, panels of nine storeys, the cafe, the supermarket, low shops
 [-4128,4920,office(3,'#d4d3cd',11,{balconies:false})],[-4179,4926,F9('#b3a895')],[-4136,4937,F9('#aaa08e')],[-4124,4979,F9('#a99d8b')],[-4136,5022,F9('#b3a895')],[-4115,5029,{lv:3,kind:1,k:8,sd:.4,wall:'#b9ae9a',h:10.6,shape:0,roof:'#77736d',shops:0}],
 [-4110,5065,{lv:2,kind:1,k:8,sd:.4,wall:'#d6d3ca',h:7.4,shape:0,roof:'#a19d95',shops:0}],[-4130,5073,F9('#b0a592')],[-4110,5113,F9('#aca08e')],[-4109,5156,{lv:2,kind:1,k:8,sd:.4,wall:'#a9a79f',h:7,shape:0,roof:'#8d8a84'}],[-4132,5175,F9('#b3a895')],[-4105,5175,F9('#b0a592')],
 [-4096,5227,{lv:1,kind:1,k:8,sd:.4,wall:'#cdc2a2',h:4.7,shape:0,roof:'#6f7579',shops:0,blind:()=>true}],
 // ---- east: pale stone with a blind end wall, yellow plaster behind the wall of its yard; 2 Utepov in grey-brown tiles with a blind end wall; the new houses; twelve storeys of cream panels and turquoise glass
 [-4134,3759,{lv:5,kind:4,k:10,sd:.7,wall:'#bdb29e',h:17.4,shape:0,roof:'#8d8a84',blind:e=>e.L<19}],[-4090,4260,P(5,'#d6c594',.5,{h:16.9,shape:1,roof:SLATE})],[-4075,4414,P(5,'#a5947c',.8,{h:16.9,shape:0,roof:'#8d8a84',blind:e=>e.L<17})],
 ...[[-4097,4503],[-4094,4533],[-4091,4562],[-4089,4592]].map(([x,z])=>[x,z,M(5,'#d2c8b4',.7,{h:17.4,shape:0,roof:'#a39a86'})]),[-4040,4772,M(12,'#dacfb4',.73,{h:41,shape:0,roof:'#a39a86',balconies:false})]];
const vol=(s0,s1,d0,d1,o)=>({ring:strip(s0,s1,d0,d1).flat(),kind:1,lv:1,k:8,sd:.4,blank:true,shape:0,shops:0,...o});
/** what the map does not have: the dentist's shop out of 219, the kiosk before 204, the low white building with its wall before Utepov, the terrace of the cafe 275A, the shop, the florist and the blue stand round 289 */
export const build=[vol(227.4,236.8,14.7,17.6,{h:3.9,wall:'#d8d6ce',roof:'#a8a49a'}),vol(115.2,119.2,-13.3,-11.9,{h:2.9,wall:'#26282b',roof:'#26282b'}),vol(1354.4,1364.6,22.3,25.1,{h:2.1,wall:'#25312b',roof:'#5b4a3c'}),
 vol(1552.4,1564.6,20.8,24,{h:4.4,wall:'#4d5150',roof:'#5f6568'}),vol(1565.4,1571,19.8,23.4,{h:3.3,wall:'#3c443f',roof:'#5f6568'}),vol(1531.2,1534.2,19.9,22,{h:2.8,wall:'#3f6ea3',roof:'#c9c9c5'}),vol(660.6,681,-23.4,-17.4,{h:3.2,wall:'#d3c8ad',roof:'#4b4d49'})];

// ---------------------------------------------------------------- the ground
/** places for cars along the western kerb before the panel houses, where the pictures show a row of them */
const PARK=[[1271,1359],[1405,1480]],K=(s,g)=>{const T=g>0?[[740,9.3],[785,9.75],[820,10],[855,10.5],[890,11],[960,11.2],[1030,11.2],[1100,10.75],[1170,10.25],[1240,10],[1345,9.6],[1380,9.75],[1450,10.3],[1590,10.25],[1660,10.75]]:[[740,8.9],[785,9.1],[820,9.75],[855,10.25],[890,10.7],[925,11],[1030,11.2],[1100,10.75],[1170,10.25],[1240,9.5],[1415,9.5],[1485,10],[1590,10.25],[1660,10.5]];let i=0;while(i<T.length-2&&T[i+1][0]<s)i++;const[a,b]=[T[i],T[i+1]];return r2(a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(s-a[0])/(b[0]-a[0]))))};
export const wide=PARK.map(([a,b])=>line([a,K(a,1)-.5],[a+3,12],[b-3,12],[b,K(b,1)-.5]));
/** how far the grass of the middle strip reaches to both sides */
const MID=s=>{const T=[[752,1.1],[790,1.55],[850,2.15],[900,2.75],[965,3.05],[1035,3.05],[1080,2.6],[1174,2],[1242,1.5],[1358,1.5],[1420,1.55],[1470,1.75],[1520,2.1],[1600,2.15],[1676,2.3]];let i=0;while(i<T.length-2&&T[i+1][0]<s)i++;const[a,b]=[T[i],T[i+1]];return r2(a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(s-a[0])/(b[0]-a[0]))))};
const pave=(s0,s1,d0,d1)=>cut(s0,s1,30,(a,b)=>[2,strip(a,b,d0,d1)]);
export const inlay=[
 // from the footways to the shops
 ...pave(76,132,12,16),...pave(145.8,200,12,15.8),...pave(211.4,236.6,12,16),...pave(243.6,258,12,16.6),...pave(277.8,301,12.2,17.3),...pave(328.6,338,12.2,15.8),...pave(777.6,787.4,14.6,16),...pave(919.6,926,16.2,20),...pave(1378,1399,20.8,22.1),...pave(1489,1506,19.6,25.4),...pave(1530.6,1571.4,18.4,20),...pave(1537.4,1552.2,20,23),
 // the strip between the halves is grass and shrubs: no walk in the middle of it, no ditches along its kerbs as on the map
 ...[[752,1013,26],[1029,1174,29],[1242,1358,29],[1392,1676,28.4]].flatMap(([a,b,l])=>cut(a,b,l,(p,q)=>[0,[A(p,-MID(p)),A(q,-MID(q)),A(q,MID(q)),A(p,MID(p))],null,true])),
 // the same at its ends, where it is narrower or wider
 ...[[745.6,752,.95],[1027.8,1029,1.1],[1174,1179.2,2.25],[1237.2,1242,1.8],[1358,1363.6,1.8],[1386.4,1392,1.8]].map(([a,b,w])=>[0,strip(a,b,-w,w),null,true])];

// ---------------------------------------------------------------- lamps: posts of concrete on both sides of the single road, white ones with one arm along the halves, two arms on the strip between them near Khodzhanov
const WP=[[61,8.4],[97,8.4],[132,8.4],[168,8.4],[204,8.4],[239.5,8.4],[279.5,8.4],[316,8.4],[370,8.4],[401,8.4],[435,8.4],[470,8.4],[505,8.4],[540.5,8.4],[572,8.4],[608,8.4],[643,8.4]],EP=[[67,-8.5],[91,-8.5],[115,-8.5],[142,-8.5],[176,-8.5],[205,-8.5],[238.5,-8.5],[271.5,-8.5],[304.5,-8.5],[330,-8.5],[380,-8.5],[415,-8.5],[445,-8.5],[485,-8.5],[520,-8.5],[554,-8.5],[589,-8.5],[624,-8.5],[656,-8.5]];
const W1=[752,784.5,818,851.5,885,919,949,983,1010.6,1044,1077,1110,1143,1176,1240,1274,1306,1332,1357,1391,1424,1457,1490,1519,1545],E1=[760,793,826,859,892,925,985,1046,1078,1111,1144,1172,1241,1273,1306,1339,1391,1424,1457,1490,1522,1554],MID2=[1572,1602,1632,1662];
const TURN=(s,g)=>{const[,,ux,uz]=leg(s);return+Math.atan2(-ux*g,uz*g).toFixed(3)},parked=s=>PARK.some(([a,b])=>s>a-1&&s<b+1);
export const lamps=[...[...WP,...EP].map(([s,d])=>[...A(s,d),TURN(s,d>0?1:-1),1]),...W1.map(s=>[...A(s,parked(s)?12.25:K(s,1)+.27),TURN(s,1),1]),...E1.map(s=>[...A(s,-K(s,-1)-.5),TURN(s,-1),1]),...MID2.flatMap(s=>[1,-1].map(g=>[...A(s,0),TURN(s,-g),1]))];
/** lamps of the map after Utepov that stand between the new ones */
const OLD=[[749.6,-9.5],[813.6,-10.2],[850.5,10.7],[915.1,11.3],[973.2,11.5],[1040,11.6],[1045.4,-11.6],[1104,11.1],[1109.4,-11.1],[1168,10.6],[1173.3,-10.7],[1201,-10.4],[1243.9,10.2],[1286.6,-10.1],[1307.8,10.1],[1350.6,-10.1],[1393,10.2],[1408.7,-10.2],[1457,10.5],[1472.7,-10.4],[1521,10.6],[1536.7,-10.6],[1542.8,10.7],[1592,10.8],[1600.7,-10.8],[1656,11],[1664.6,-11.1]];
/** the crossing with Si Sinkhai is plain asphalt on the pictures, the map leaves an island of grass in a ditch in its middle */
export const asphalt=[strip(1197.5,1214.5,-3.6,3.6)];
/** the rows of the map at the kerbs, on the strip between the halves and on the western side go, the trees below stand where the pictures have them */
export const clear=[...[[55,134],[143,265],[278,336],[368,515],[526,571],[583,671]].flatMap(([a,b])=>cut(a,b,45,(p,q)=>strip(p,q,6.9,9.9))),...[[55,162],[173,336],[368,671]].flatMap(([a,b])=>cut(a,b,45,(p,q)=>strip(p,q,-9.9,-6.9))),...[[74,134,12.2,16],[636,646,13,16]].map(p=>strip(...p)),
 ...[[742,1012],[1029,1183],[1234,1371],[1383,1674]].flatMap(([a,b])=>cut(a,b,45,(p,q)=>strip(p,q,-4,4))),...[[744,768],[1036,1180],[1236,1361],[1386,1522],[1533,1571],[1581,1674]].flatMap(([a,b])=>cut(a,b,40,(p,q)=>strip(p,q,10.9,14.2))),...OLD.map(([s,d])=>strip(s-.9,s+.9,d-.9,d+.9)),strip(1351,1366,15.5,25),strip(1472,1484,15,17.5),strip(294,296.6,11.8,13.4),/* these two stand in the line of a wall and of a fence */strip(646.9,648.9,-18.2,-16.4),strip(888,890,16.5,18.2)];
const h1=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
/** a row: height, kind, how far one may stand off its place across the street, then [s, d], … */
const row=(h,kind,w,L)=>L.map(([s,d])=>[...A(s,d+w*(h1(s,7)-.5)),r2(h*(.84+.32*h1(s,3))),kind]),all=(d,...S)=>S.map(s=>[s,d]);
/** n shrubs from a to b on the strip between the halves, by turns to the left and to the right */
const shrubs=(a,b,step,h)=>cut(a,b,step,(p,q)=>[r2((p+q)/2+(h1(p,5)-.5)*step*.5),(h1(p,2)<.5?-1:1)*(.5+h1(p,4)*.7)]).flatMap(p=>row(h,4,0,[p]));
export const trees=[
 // west: old oaks and maples along the shops, elms at Timiryazev
 ...row(11.5,'elm',.1,all(8.8,56,66,73,80,88)),...row(11.5,'oak',.1,all(8.8,104,111,119,126,146,153,161,175,182,189,197,211,219)),...row(10.5,'street',.1,all(8.8,226,233,247,255,263,286,293,301,309,323,331)),
 ...row(12,'oak',.1,all(8.8,377,408,415,422,428,443,450,457,463,477,484,491,498,512)),...row(11,'street',.1,all(8.8,528,534,548,555,562,584,591,600,616,623,630,636,650,657,664)),...row(12,'elm',1,[[636,13.6],[646,13.8],[655,13.6]]),
 // east: elms before 204, then the dense row of oaks before the walls
 ...row(12.5,'elm',.1,all(-8.8,59,75,83,99,107)),...row(12,'oak',.1,all(-8.8,149,155,161,182,189,196,212,219,226,232,245,252,259,265,278,285,292,298,311,317,324)),
 ...row(12,'oak',.1,all(-8.8,372,388,395,402,408,422,429,436,462,469,476,492,499,506,513,527,534,541,548,561,568)),...row(11,'street',.1,all(-8.8,575,582,596,603,610,617,631,638,645,651,663)),
 // after Utepov, west: great elms, spruces before the office, two poplars, the old elm by the slate roof
 ...row(14,'elm',.6,all(15.3,752.5,760.5,768)),...row(11,'elm',.4,all(15.5,792.6,799,806.6)),...row(14.5,'elm',0,[[828.4,18.2]]),...row(6,3,0,[[869,19],[881.4,19.2]]),...row(7.5,'street',0,[[891,19.6]]),...row(18,1,0,[[917,17],[928.2,17]]),...row(13.5,'elm',0,[[942,16.9],[963.4,16.9]]),...row(10.5,'elm',.3,all(17,972,985,995.6)),
 // the thicket before 6 Si Sinkhai
 ...row(10.5,'oak',.1,all(12.95,1036,1051,1059,1067,1085,1093)),...row(10.5,'oak',.1,all(12.5,1101,1118,1126,1134,1151,1159,1167)),...row(9.5,'street',2.4,all(22,1046,1057,1068,1079,1090,1101,1112,1123,1134,1145,1156,1167)),
 // maples and elms before the panel houses, oaks after the crossing and along the wall of concrete
 ...row(10,'street',.5,all(16,1238,1247,1271,1280,1289,1298,1307,1316,1325,1334,1343)),...row(11,'elm',1.4,all(26,1272,1283,1294,1305,1316,1327)),...row(11,'oak',.4,all(16.3,1388,1397,1406,1415,1424,1433,1442,1451,1460,1469,1487,1496)),...row(10,'elm',2,all(25.4,1408,1419,1430,1441,1452,1463)),...row(9.5,'oak',.1,all(12.2,1486,1497,1505,1512)),
 ...row(6.5,'elm',0,[[1560.6,12.3]]),...row(15,1,0,[[1582,12.6]]),...row(10.5,'oak',.1,all(12.65,1588,1596,1602,1608.6,1615,1621.6,1628,1634.6,1641,1647.6,1661,1668)),
 // the strip between the halves: pines, some spruces among shrubs, a row of young trees before the pylons, dark pines after it
 ...row(9.5,2,1.2,all(.2,808,833,846,871,884,905,918,941,967,988,1000,1045,1054,1072,1084,1107,1118,1142,1153,1176)),...row(9,2,.5,all(0,1237,1246,1271,1284,1311,1322,1336,1361,1386,1394,1404,1414,1531,1544)),...row(7.8,3,.4,all(-.2,819,858,893,929,976,1036,1063,1095,1131,1165,1258,1297,1349,1537.6,1550.6)),...row(6.5,3,.4,all(-.4,838,876,911,947,981,1049,1090,1124,1159,1252,1291,1329,1409,1560)),
 ...row(5.2,'street',.4,all(0,1426,1433,1440,1447,1454,1461,1468,1475,1482,1489,1496,1503,1510,1517,1579,1586,1593,1610,1617,1624,1640,1647,1654)),
 ...shrubs(774,832,7,1.8),...shrubs(836,952,3.6,2.5),...shrubs(963,1011,3.4,2.7),...shrubs(1031,1178.6,3.2,2.8),...shrubs(1237,1361,3.8,2.5),...shrubs(1386,1422,5,1.9),...shrubs(1526,1562,3.8,2.1),...shrubs(1576,1672,8,1.5)];
/** solid cores of what is only drawn: 0 bars, 1 wall, 5 nothing to see */
const SHEETS=[[789.4,810.4,16.9,'#a3a19a'],[811.4,826.6,17.2,'#8f8379'],[841,862,16.1,'#a9b3ba'],[929.6,950,18,'#8fa09a'],[962.4,968.6,18,'#719590'],[968.6,984,18,'#7c766f'],[984,1001.4,18,'#98a5ad'],[1002.6,1013.6,18.2,'#c3ccd0']],WALLS=[[138,163.6,-17.4],[172.6,326,-17.4],[553.4,660,-17.4],[681.4,697,-17.4],[1580,1674,19.4]];
export const fences=[...SHEETS,...WALLS].map(([a,b,d])=>({kind:5,h:2,P:line([a,d],[b,d])})).concat([{kind:5,h:1.8,P:line([111,-17.4],[138,-17.4])},{kind:5,h:2,P:line([545,-17.4],[553.4,-17.4])},{kind:5,h:1.8,P:line([865,16.9],[895,16.9])},{kind:5,h:2,P:line([493,16.8],[516,16.8])},{kind:5,h:2,P:line([525.6,16.8],[572,16.8])},{kind:0,h:1.7,P:line([368,-17.4],[545,-17.4])}]);
export const wires=[],masts=[[...A(1232.6,-K(1232,-1)-.4),NORTH,8],[...A(367.5,-7.6),NORTH,7.6],[...A(1171,K(1171,1)+.5),NORTH-180,7.8]],boards=[[...A(57.7,8.9),NORTH,2,1],[...A(541,12.9),NORTH,5,1],[...A(595.6,12.9),NORTH,5,1],[...A(723.6,13.4),NORTH,1,1],[...A(712.6,-13.6),NORTH,5,1],[...A(1567.6,12.9),NORTH,0,1],[...A(1656.6,0),NORTH,6,1]];
const NOSE=(s,d,g)=>{const[,,ux,uz]=leg(s);return[...A(s,d),+(ux*g).toFixed(3),+(uz*g).toFixed(3)]};
export const cars=[...[1277,1283.4,1289.6,1302,1308.4,1314.8,1327,1339.6,1346],...[1411,1417.4,1430,1436.2,1442.6,1449,1461,1467.4,1473.6]].map(s=>NOSE(s,10.95,1));
/** the stop before 204 stands where its sign is on the pictures, 66 m to the south of the map */
export const moveStops=[[-4203.05,3743.85,...A(130,-8.3)]];
export const things=[[...A(1242.6,13.9),84.8,'bin'],/* a stop the map does not have */[...A(640.5,10.8),84.6,'stop']];

// ---------------------------------------------------------------- the picture
/** walls that carry something: a point inside the house, then the ends from left to right as seen from outside. Along the street what hangs on them is given by s, on end walls (names with a capital) by metres from the left */
const W={w50:[-4242,3736,-4227.4,3754.4,-4230.2,3716.6],w215:[-4233,3787,-4222.3,3814.4,-4226.2,3757.9],w217:[-4224,3855,-4215.6,3882.2,-4218.9,3827.3],w219:[-4217,3921,-4208.4,3948,-4212.5,3892.6],S219:[-4217,3921,-4221.7,3949,-4208.4,3948],w221:[-4212,3977,-4204.9,3993.8,-4207.1,3959],w223:[-4219,4017,-4199.9,4023,-4200.4,4009.3],
 w592:[-4192,4297,-4172.6,4310.6,-4175.8,4272.1],w4u:[-4201,4423,-4158.6,4426.8,-4159.6,4413.8],w251:[-4162,4463,-4153.9,4467,-4154.7,4457.4],N251:[-4162,4463,-4154.7,4457.4,-4169.1,4458.4],w255:[-4152,4523,-4145.4,4527.8,-4146.2,4518],w257:[-4165,4563,-4149.9,4573.8,-4151.4,4553.3],N257:[-4165,4563,-4151.4,4553.3,-4167.4,4554.4],S257:[-4165,4563,-4177.7,4575.8,-4149.9,4573.8],
 w8:[-4155,4596,-4140.4,4604.1,-4141,4594.1],N8:[-4155,4596,-4141,4594.1,-4151.1,4594.6],w271:[-4128,4920,-4119.7,4928.1,-4120.9,4910.6],N271:[-4128,4920,-4120.9,4910.6,-4136.8,4911.6],N275:[-4124,4979,-4119.4,4942.8,-4133.1,4943.9],N283:[-4110,5113,-4106.1,5078.1,-4119.4,5079.2],w275a:[-4115,5029,-4104.2,5040.7,-4106.1,5016.3],
 wsm:[-4110,5065,-4098.6,5075.2,-4100.9,5051.9],Nsm:[-4110,5065,-4100.9,5051.9,-4120.8,5053.9],w285a:[-4105,5175,-4091.9,5181.8,-4093.7,5164.3],S285a:[-4105,5175,-4112.6,5183.8,-4091.9,5181.8],w289:[-4096,5227,-4084.8,5240.4,-4086.8,5212.2],N289:[-4096,5227,-4086.8,5212.2,-4107.1,5213.6],S289:[-4096,5227,-4105.1,5241.8,-4084.8,5240.4],
 N2u:[-4075,4414,-4023.9,4403.9,-4126.1,4411.4],/* the points the map gives for these two lie in their courtyards */e204:[...A(100,-24),-4188.5,3769.2,-4187.1,3787.2],e230:[...A(1100,-36),-4077.7,4707.9,-4065.4,4841.6],N230:[...A(1040,-36),-4025.1,4703.1,-4077.7,4707.9]};
/** walls of what is built above, by s and d: a point inside, the left and the right end */
for(const[n,p,l,r]of[['den',[232,16],[236.8,14.7],[227.4,14.7]],['Nden',[232,16],[227.4,14.7],[227.4,16.6]],['Sden',[232,16],[236.8,16.6],[236.8,14.7]],['kio',[117,-12.6],[115.2,-11.9],[119.2,-11.9]],['gar',[670,-20],[660.6,-17.4],[681,-17.4]],['ter',[1360,23.4],[1364.6,22.3],[1354.4,22.3]],['Nter',[1360,23.4],[1354.4,22.3],[1354.4,25]],['ann',[1558,22],[1564.6,20.8],[1552.4,20.8]],['Nann',[1558,22],[1552.4,20.8],[1552.4,23.2]],['Sann',[1558,22],[1564.6,23.2],[1564.6,20.8]],['flo',[1568,21.6],[1571,19.8],[1565.4,19.8]],['Nflo',[1568,21.6],[1565.4,19.8],[1565.4,20.8]],['blu',[1532.6,21],[1534.2,19.9],[1531.2,19.9]]])W[n]=[...A(...p),...A(...l),...A(...r)];
const PALE=[.6,.6,.58],DARK=[.05,.052,.056],GRAPH=[.055,.058,.064],RED=[.4,.03,.025],WHITE=[.68,.68,.66],TEAL=C('#6a918c'),BRICK=C('#7b6257'),TERRA=C('#94705f'),UMBER=C('#4a342a'),WOOD=C('#9a5f2c'),BROWN=C('#6a4a35'),MAROON=C('#5c3c42'),GREY=C('#8d9092'),YELLOW=C('#c9a02c'),BLUE=C('#3f6ea3'),TURQ=C('#5b8a90'),STONE=C('#7f655b'),NAVY=C('#2f4a78'),GLASS=C('#47697c');
const stripes=(w,lv)=>Array.from({length:5},(_,i)=>['p',i*w/5+.06,(i+1)*w/5-.06,-.6,lv*3.05,.07,i%2?C('#cfcbc0'):C('#8c7a72')]);
/** the fronts, wall by wall, in the words of elif-serkebaev.js: p sheet, w show window, b board, c cover, r shutter, g dark glass, d door */
const FACE={
 w50:[['p',34.4,72,-1.8,.9,.12,C('#7e5c50')],...[37,42.4,47.8,53.2,58.6,64,69.4].map(s=>['g',s-.5,s+.5,-.35,.3])],
 // 215: show windows between pillars of brick under a long teal band
 w215:[['p',75.9,132.2,-1.8,.74,.1,BRICK],['p',75.9,132.2,3.4,4.35,.3,TEAL],...[76.6,89.6,94.2,104.6,111.4,118.6,125.4,131.6].map(s=>['p',s-.5,s+.5,.8,3.4,.2,BRICK]),['w',77.4,88.8,'office',GRAPH,.8,3.3],['d',92,'office',GRAPH],['p',94.6,104.2,.74,3.35,.07,C('#9a8b7e')],['w',95.4,99.4,'showcase',GRAPH,.8,3.1],['d',101.8,'office',GRAPH],['w',105.3,110.7,'clothes',GRAPH,.8,3.3],['d',114.4,'showcase',WHITE],['w',119.3,124.7,'office',GRAPH,.8,3.3],['w',126,131,'office',GRAPH,.8,3.3],['b',120,124.4,3.1,.5,DARK]],
 // 217: brown-pink plaster at the southern end, a dark shop in frames of wood, a grey front, a green board, the lawyer's yellow plate
 w217:[['p',190.2,200.4,-1.6,3.2,.1,TERRA],['g',191.6,193.2,1,2.5],['g',196.4,198,1,2.5],['b',192.4,195.4,3.3,.6,C('#8f4a6c')],['b',181.8,190,3.4,.62,DARK],['w',185.6,189.8,'food',WOOD,.5,3],['d',183.8,'food',WOOD],['p',177.4,181.6,-1.4,3.6,.14,MAROON],['p',168.8,177.2,-1.4,3.1,.1,GREY],['b',172.4,177,3.4,.6,C('#5f5870')],['g',174.6,176.2,1,2.5],['d',170.8,'showcase',BROWN],['b',169,172.2,3.4,.6,BLUE],['b',162.6,167.6,3.4,.62,C('#23402f')],['d',165.2,'flowers',DARK],['p',146,161.6,-1.4,.7,.1,C('#b08a5c')],['d',158.4,'office',BROWN],['g',154.6,156.4,1.1,2.6],['g',150.8,152.2,1.1,2.6],['p',149,149.5,.9,3.5,.3,YELLOW],['b',152.6,157,3.4,.56,BLUE]],
 // 219: brown shutters and boards at the southern end, the dentist under a yellow band, dark fronts at the northern
 w219:[['p',244,258,2.9,3.68,.2,UMBER],['b',244.3,247.4,3.3,.56,WHITE,null,.34],['b',249.4,252.8,3.3,.56,C('#3a2c26'),null,.34],['d',246,'showcase',UMBER],['r',248.4,253,2.8,C('#5a4136')],['r',253.4,257.6,2.8,C('#5a4136')],['p',219.6,226.6,-1.4,3.5,.1,C('#5f5a53')],['d',222.4,'salon',GRAPH],['b',220,226,3.4,.5,DARK],['p',212,218.8,.9,2.7,.1,TURQ],['g',259.8,261.2,1,2.5],['g',263.4,264.8,1,2.5]],
 S219:[['p',0,13.2,-1.4,3.2,.1,C('#b09a78')],['g',3,4.4,1,2.5],['g',8.4,9.8,1,2.5]],
 den:[['p',227.4,236.8,2.9,3.9,.3,YELLOW],['p',227.4,236.8,-1.6,.8,.1,C('#8f2f2c')],['b',228.6,235.4,3.4,.7,YELLOW,'СТОМАТОЛОГИЯ',.42],['w',227.7,230.6,'clinic',WHITE,.8,2.85],['d',232.4,'clinic',WHITE,2.8],['w',234.1,236.5,'clinic',WHITE,.8,2.85]],...Object.fromEntries(['Nden','Sden'].map(n=>[n,[['p',0,1.9,2.9,3.9,.3,YELLOW],['p',0,1.9,-1.6,.8,.1,C('#8f2f2c')],['w',.1,1.8,'clinic',WHITE,.8,2.85]]])),
 // 221: a blue board beside yellow posts, a brown front; 223: a shop on the corner of Basenov
 w221:[['p',277.8,301,2.95,3.6,.2,UMBER],['b',287.2,293.8,3.3,.66,BLUE,null,.34],['b',278.4,286.4,3.3,.56,C('#7c8a3a'),null,.34],...[278.2,282.4,286.6].map(s=>['p',s-.14,s+.14,-.8,2.95,.34,YELLOW]),['w',278.6,282,'cafe',UMBER,.5,2.9],['d',284.4,'cafe',UMBER],['d',289,'showcase',GRAPH],['w',291,293.8,'food',GRAPH,.5,2.9],['r',295,300.4,2.85,C('#4a3530')]],
 w223:[['b',329,337.4,3.4,.62,DARK,'ДҮКЕН • МАГАЗИН'],['p',328.5,342.1,-1.4,.7,.1,C('#8d8272')]],
 // the pink end wall of 4 Utepov
 w4u:[['p',734.7,747.3,-1.6,16.6,.08,C('#a98679')]],
 w251:[['p',778.2,787.6,3.1,4.2,.3,GRAPH],['b',778.8,786.6,3.66,.66,RED,'Алма кафе',.44],['w',778.6,782,'cafe',GRAPH,.5,3],['d',785,'cafe',GRAPH]],N251:[['p',0,14.4,3.1,4.2,.3,GRAPH],['g',2,4,1,2.6],['g',6,8,1,2.6]],
 // the inn: curtains behind wide panes under the green roof
 w8:[['w',916.6,920.4,'cafe',BROWN,.8,2.9],['d',923.4,'cafe',BROWN],['b',917.6,925.4,3.4,.7,C('#8c2436'),'Дәмхана',.3]],N8:[['w',1,4.6,'cafe',BROWN,.8,2.9],['w',5.6,9.2,'cafe',BROWN,.8,2.9]],
 // stripes of red and pale paint on the end walls of 275 and 283
 N275:stripes(13.7,9),N283:stripes(13.3,9),
 // 275A: white panes over the dark wall of the terrace
 w275a:[['p',1340.4,1364.6,3.5,4.3,.3,GRAPH],['p',1340.4,1364.6,7.2,7.6,.3,WHITE],['w',1355.2,1364.2,'cafe',WHITE,2.3,3.4]],ter:[['p',1354.4,1364.6,-1.8,1.75,.06,C('#35403a')],['p',1354.4,1364.6,1.75,2.1,.3,C('#a4482c')]],Nter:[['p',0,2.6,-1.8,1.75,.06,C('#35403a')],['p',0,2.6,1.75,2.1,.3,C('#a4482c')]],
 // the supermarket: a long red band over pale walls, glass between white pillars at the southern part
 wsm:[['p',1377,1399.4,3.7,4.9,.3,RED],['b',1379.6,1386.4,4.3,.84,RED,'СУПЕРМАРКЕТ',.44],['p',1377,1386,-1.6,3.7,.1,PALE],['b',1380.6,1386.2,3.36,.62,PALE,null,.42],['g',1378.4,1380,2,2.8],...[1391.4,1395.2,1399].map(s=>['p',s-.25,s+.25,-1.4,3.7,.34,WHITE]),['w',1391.8,1394.8,'food',GRAPH,.3,3.6],['w',1395.6,1398.6,'food',GRAPH,.3,3.6]],Nsm:[['p',0,20,3.7,4.9,.3,RED],['p',0,20,-1.6,3.7,.1,PALE]],
 // 285A: a flat cover of concrete over dark glass
 w285a:[['p',1489,1506,3.5,4,1.5,C('#9a9a95')],['w',1494.6,1499.4,'showcase',GRAPH,.3,2.75],['w',1500.2,1505.4,'food',GRAPH,.3,2.75],['b',1501,1504.6,3.1,.5,RED]],S285a:[['p',0,20.6,-1.4,3.6,.1,C('#8d8a84')]],
 // 289: steps to a red door, cream walls on a grey foot, silver letters under a mansard of grey sheets; posters on the dark part, the florist behind it
 w289:[['p',1537.2,1552.2,-2.2,.66,.09,C('#8b877f')],['g',1538.4,1540.8,1.1,2.9],['g',1542.2,1544.6,1.1,2.9],['g',1546,1548,1.1,2.9],['p',1549,1552.2,.7,3.3,.1,C('#8f2f2c')],['d',1550.9,'showcase',UMBER],['b',1538,1548.6,3.72,.6,GREY,'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',.6]],N289:[['p',0,20.3,-2.2,.7,.14,C('#8b877f')],['g',2,4,1.1,2.9],['g',8,10,1.1,2.9]],
 ann:[['p',1552.4,1564.6,.8,4.2,.05,C('#6f7372')],['p',1552.4,1564.6,-2,.8,.1,TURQ],['b',1553,1560.4,3.5,.8,DARK],['p',1553.6,1555.8,1,2.8,.1,PALE],['p',1556.2,1558.4,1,2.8,.1,C('#7fa59a')],['d',1562.2,'showcase',GRAPH,2.7]],Nann:[['p',0,2.4,-2,.8,.1,TURQ],['b',.1,2.3,3.5,.8,DARK]],flo:[['b',1565.6,1570.8,2.8,.7,C('#8c2436'),'ГҮЛДЕР • ЦВЕТЫ'],['d',1568.4,'flowers',GRAPH,2.4]],blu:[['p',1531.2,1534.2,.9,2.1,.1,PALE]],
 kio:[['w',115.4,119,'food',GRAPH,.9,2.3],['b',115.3,119.1,2.7,.5,C('#b0552c')]],
 // the low building before Utepov: small dark windows, a plain door under a short cover, a dark edge of the roof
 gar:[['p',660.6,681,3.4,3.66,.4,C('#3f423f')],...[665.9,669.1,674.6,676.6,679.4].map(s=>['g',s-.45,s+.45,.95,2.35]),['p',671.9,672.9,-.7,2.1,.07,C('#b5ab95')],['p',671.5,673.3,2.4,2.5,.7,C('#5a5750')]],
 // 204: a foot of darker stone; 2 Utepov: shops under a band of blue and white tiles round the corner
 e204:[['p',90.9,108.7,-1.6,1,.08,C('#8f8473')],...[92.6,98,103.4,107].map(s=>['p',s-.45,s+.45,1,17,.16,C('#cbc1ac')])],
 N2u:[['p',62,102.3,3.3,4.2,.6,C('#7f95a8')],['w',66,71,'food',WHITE,.5,3.1],['w',73,78,'clothes',WHITE,.5,3.1],['d',81,'cafe',WHITE],['w',83.4,88,'cafe',WHITE,.5,3.1],['w',90,95,'office',WHITE,.5,3.1],['b',83,90,3.75,.7,NAVY,'Асхана',.72]]};
/** the same wall h metres higher: for fronts laid only over the upper storeys */
const over=(U,h)=>U&&{...U,at:(u,v,o)=>U.at(u,v+h,o),B:(m,u,v,...r)=>U.B(m,u,v+h,...r)};
/** posts of blue and yellow paint or grey ones under a truss over the road */
const PAINT={legs:C('#2f86c0'),foot:C('#d9a821')},PLAIN={legs:C('#8d9092'),foot:C('#7f8284')};
/** a crossing sign on a field of yellow-green, as at the crossings of this street */
const framed=(q,g)=>{if(!q)return;q.B(q.S.met,-g*.035,0,2.44,.03,1.42,1.02,C('#d8c022'),true);roadSign(q,{kind:'cross',g,w:.8,h:2.6});q.B(q.S.met,g*.01,0,1.96,.03,.28,.66,WHITE,true)};
export function draw(kit){const{S,rod,y,X,Z,wire}=kit,{wall,place}=dress(kit,{W,FACE,UNDER:new Set(['w217','w219','w221','w223']),leg,A}),glass=(U,a,b,h0,h1,o,c)=>S.gl.quad(U.at(a,h0,o),U.at(b,h0,o),U.at(b,h1,o),U.at(a,h1,o),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],c);
 let U;
 // ---- 215: cream tiles, three columns of red brick between the windows of the upper storeys
 if(U=wall('w215')){const n=Math.round((U.L-.3)/3.5);cladFront(kit,over(U,3.9),{lv:2,h:7,bay:3.5,win:[1.5,1.7],sill:.7,panes:2,color:C('#dad2ba'),frame:WHITE,joint:.62,foot:TEAL,seed:4,field:i=>[2,6,7,n-3].includes(i)?BRICK:null})}
 // ---- the concrete house before Utepov: a slab over the first storey, upright ribs before the two above it
 if(U=wall('w592')){const n=Math.round(U.L/3.05),c=C('#7d7365');U.B(S.trim,U.L/2,3.95,.5,U.L-.1,.22,1,C('#a59b8a'));U.B(S.trim,U.L/2,11.9,.4,U.L-.1,.5,.8,C('#857b6c'));for(let i=0;i<=n;i++)U.B(S.trim,Math.min(U.L-.12,Math.max(.12,i*U.L/n)),7.9,.35,.2,7.7,.7,c)}
 // ---- 255: a gable of glass in a white frame
 if(U=wall('w255')){const L=U.L,m=L/2,t=8.3;for(const g of[-1,1]){const a=U.at(m+g*(L/2+.5),4.6,.3),b=U.at(m,t,.3);rod(S.trim,a,b,.2,WHITE);rod(S.trim,U.at(m+g*(L/2+.5),4.6,.8),U.at(m,t,.8),.2,WHITE)}for(const u of[1.6,L-1.6])U.B(S.trim,u,2.6,.18,.5,6.4,.36,WHITE);U.B(S.trim,m,5.6,.16,L-3.2,.3,.3,WHITE);for(let i=0;i<3;i++)for(const[h0,h1]of[[.3,2.7],[2.9,5.4]]){const w=(L-4)/3,a=2+i*w;glass(U,a+.05,a+w-.05,h0,h1,.12,[.1,.12,.13].map(v=>v*(.85+.15*((i+h0|0)%3))))}S.gl.quad(U.at(2.4,5.8,.12),U.at(L-2.4,5.8,.12),U.at(m+.2,7.7,.12),U.at(m-.2,7.7,.12),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.1,.12,.13])}
 // ---- 257: sheets of brown-red stone, strips and a large field of blue glass, a rail round the roof
 for(const n of['w257','N257','S257'])if(U=wall(n)){cladFront(kit,U,{lv:3,h:11,bay:3.2,win:[1,1.4],color:STONE,joint:.72,foot:C('#5f4a42'),skip:()=>true,seed:6});for(const h of[11.5,11.95])U.B(S.met,U.L/2,h,-.1,U.L,.05,.05,PALE);for(let u=.1;u<=U.L;u+=2)U.B(S.met,Math.min(u,U.L-.05),11.5,-.1,.05,1,.05,PALE);
  const G=n==='w257'?[[2.4,7.6,1.2,7.6,3],[17.2,17.8,1,10.4,1],[19,19.6,1,10.4,1]]:n==='N257'?[[1.8,4.6,1,10.6,2],[6,6.9,7,10.4,1],[8,8.9,7,10.4,1],[11,13.4,1,10.6,2]]:[[3,5,4.4,10.4,1]];for(const[a,b,h0,h1,m]of G){U.B(S.met,(a+b)/2,(h0+h1)/2,.05,b-a+.12,h1-h0+.12,.1,GRAPH);const w=(b-a)/m,k=Math.max(1,Math.round((h1-h0)/3.2));for(let i=0;i<m;i++)for(let j=0;j<k;j++)glass(U,a+i*w+.05,a+(i+1)*w-.05,h0+j*(h1-h0)/k+.04,h0+(j+1)*(h1-h0)/k-.04,.115,GLASS.map(v=>v*(.75+.2*((i*2+j)%3))))}
  if(n==='w257'){const q=U.at(5,0,.6),g=y(q[0]+X,q[2]+Z)-q[1];U.B(S.trim,13,(g+1.3)/2,.12,1.6,2.6-g,.1,GRAPH)}}
 // ---- 271: terraces of white slabs one over the other, brown panels between the panes
 for(const n of['w271','N271'])if(U=wall(n)){for(const h of[3.7,7.3,10.9])U.B(S.trim,U.L/2,h,.55,U.L+(n==='w271'?1.1:0),.5,1.1,WHITE);for(const h of[.5,4.2,7.8]){for(let u=.4,i=0;u<U.L-1;u+=2.5,i++){const e=Math.min(U.L-.3,u+2.4);if(i%4===2){U.B(S.trim,(u+e)/2,h+1.4,.04,e-u,2.8,.08,C('#726861'));continue}glass(U,u,e,h,h+2.8,.06,[.09,.11,.12].map(v=>v*(.8+.13*((i*3+h|0)%4))))}if(h>1)U.B(S.gl,U.L/2,h+.35,1.02,U.L,.7,.04,[.2,.24,.25])}}
 // ---- 230: columns of turquoise glass between cream and light brown panels
 if(U=wall('e230')){const n=Math.floor((U.L-.9)/2.9),T=C('#a88f70'),B=[];for(let i=2;i<n;i+=6)B.push([i,1,12,T],[i+3,1,12,T]);bayStripes(kit,U,B,{lv:12,h:41});towerFront(kit,U,{lv:12,h:41,bays:Array.from({length:Math.floor(n/6)},(_,k)=>[.45+(k*6+4)*(U.L-.9)/n,4.6]),glass:C('#5f8689').map(v=>v*.8),band:C('#cfc6ae')})}
 if(U=wall('N230')){const n=Math.floor((U.L-.9)/2.9),T=C('#a88f70');bayStripes(kit,U,[2,7,10,15].map(i=>[i,1,12,T]),{lv:12,h:41});towerFront(kit,U,{lv:12,h:41,bays:[4,12].map(i=>[.45+(i+.5)*(U.L-.9)/n,5]),glass:C('#5f8689').map(v=>v*.8),band:C('#cfc6ae')})}
 // ---- the terrace of 275A: boxes of red flowers on the edge, posts with a cover of pale cloth, a string of small lamps
 if(U=wall('ter')){const L=U.L;for(let u=.9;u<L;u+=1.5)U.B(S.trim,u,2.42,-.1,1.1,.3,.34,(u*2|0)%2?C('#b03a24'):C('#a8562c'));for(let i=0;i<=4;i++)U.B(S.met,.1+i*(L-.2)/4,3.4,-.16,.08,2.6,.08,GRAPH);U.B(S.trim,L/2,4.72,-1.3,L,.08,2.6,C('#c9c4b6'));for(let u=.3;u<L;u+=.55)U.B(S.met,u,4.3-.22*Math.sin(Math.PI*((u*4/L)%1)),-.14,.09,.09,.09,C('#f2c06a'))}
 // ---- the sheets of the mansards, on three sides each
 for(const[n,o,ends]of[['ann',0],['Nann',0,[1,0]],['Sann',0,[0,1]],['w289',1],['N289',1,[1,0]],['S289',1,[0,1]]])if(U=wall(n))mansard(kit,U,{...(o?{eave:4.1,top:7.4,out:.5,run:.35}:{eave:4.25,top:7.5,out:.45,run:1.2}),color:C('#7c7f80'),ends});
 // ---- walls, sheets, gates
 for(const[a,b,d,c]of SHEETS)tinFence(place,a,b,d,{h:a===841?2.7:2.1,color:C(c),side:-1,seed:a|0});for(const[a,b]of[[493,516],[525.6,572]])tinFence(place,a,b,16.8,{h:2,color:C('#a9bfcb'),side:-1,seed:a|0});tinFence(place,545,553.2,-17.4,{h:2.3,color:C('#2f4f86'),side:1,seed:2});
 const CREAM=C('#cfc08c'),slabs=(a,b,d,h,c,l=3)=>cut(a,b,l,(p,q)=>{const e=place((p+q)/2,d);if(!e)return;const k=.94+.1*h1(p,6),w=q-p;e.B(S.trim,0,0,h/2-.15,w-.06,h+.3,.16,c.map(v=>v*k),false);e.B(S.trim,-w/2,0,h/2-.1,.2,h+.36,.26,c.map(v=>v*k*.86),false)});
 slabs(138,163.6,-17.4,2.4,CREAM);slabs(172.6,326,-17.4,2.4,CREAM);slabs(553.4,660,-17.4,1.7,C('#b5afa0'));slabs(681.4,697,-17.4,2.4,C('#d0c7b0'));slabs(1580,1674,19.4,2.5,C('#c2bdae'));
 tinFence(place,111,138,-17.4,{h:1.9,color:C('#4a4643'),side:1,seed:5});cut(865,895,6,(a,b)=>globeFence(place((a+b)/2,16.9),b-a,4));
 // ---- the board of the wash on two legs under a red top, the sign of another wash on a leaning post
 {const q=place(902.8,15.2);if(q){for(const e of[-.7,.7]){q.B(S.met,0,e,1.5,.1,3.2,.1,PALE,false);q.post(0,e,.1)}q.B(S.met,0,0,1.8,.08,2.3,1.3,C('#a8b4bd'),true);q.B(S.met,0,0,2.3,.1,.6,1.1,C('#6f8fae'),true);q.B(S.met,0,0,3.2,.14,.36,2,C('#a3201c'),true)}}
 {const q=place(1538.4,11.9);if(q){q.rod(S.met,[0,0,-.2],[-.4,0,8.6],.09,[.5,.5,.48]);q.post(0,0,.14);q.B(S.met,-.24,0,3.2,.05,1.2,.9,C('#1553a8'),true);q.B(S.met,-.28,0,3.4,.03,.5,.5,WHITE,true);q.B(S.met,-.28,0,2.84,.03,.1,.6,WHITE,true)}}
 // ---- frames over the road: before Basenov on painted posts, on both sides of Utepov on grey ones
 const names=(q,rows,g=-1,w=2.3)=>q&&namesBoard({...q,rod(){},post(){}},rows,{g,w,row:.5,foot:6.95});
 roadFrame(kit,A(336,8.7),A(336,-8.7),{...PAINT,bays:13});framePlate(place(336,4.4),'sr',{g:-1});names(place(335.5,6.8),[['↑','УТЕПОВА'],['→','БАСЕНОВА']]);hungSignal(place(336,1.6),6.1,-1);
 roadFrame(kit,A(670.4,8.7),A(670.4,-8.7),{...PLAIN,bays:13});hungSignal(place(670.4,.7),6.1,-1);framePlate(place(670.4,1.9),'',{g:-1});framePlate(place(670.4,4),'lsr',{g:-1});names(place(669.9,6.9),[['↔','УТЕПОВА'],['↑','ХОДЖАНОВА']]);
 roadFrame(kit,A(733.4,K(740,1)+.5),A(733.4,-K(740,-1)-.5),{...PLAIN,bays:14});hungSignal(place(733.4,-2.4),6.1,1);
 // live lamps on the boxes of the three arms, the one after Basenov is seen from both sides
 for(const[s,d,g]of[[367.62,-1.1,1],[367.38,-1.1,-1],[1170.88,K(1171,1)-6.2,-1],[1232.72,6.5-K(1232,-1),1]])hungSignal(place(s,d),6.1,g);
 names(place(733.9,-5.6),[['↔','УТЕПОВА'],['↑','БАСЕНОВА']],1);
 // ---- signs
 for(const[s,d,g]of[[1012.8,K(1012,1)+.9,-1],[1031.6,-K(1031,-1)-.5,1],[1185.4,K(1185,1)+1,-1],[1231.8,K(1231,1)+1,-1],[1185.4,-K(1185,-1)-1,1],[1372.4,K(1372,1)+1,-1],[1372.4,0,-1],[1381.4,-K(1381,-1)-1,1]])framed(place(s,d),g);
 passSign(place(748.4,0));passSign(place(1234.6,0));for(const[s,d,g]of[[566.6,9,-1],[147,9,-1]])noStopSign(place(s,d),{g,plate:false});roadSign(place(100,9.2),{kind:'parking',g:-1});roadSign(place(628,7.8),{kind:'stop',g:-1,w:.62});limitSign(place(1284.6,12.3),{n:40});laneBoard(place(1654.6,13.1),{through:true});
 // ---- the power line: a lattice mast in the yard behind 285A, one on the eastern side, then poles of concrete with two arms along that side
 {const M=[[1517,64],[1560,-17.2]],ends=M.map(p=>pylon(place(...p,M[0][1]===p[1]?62:31),{h:25,base:M[0][1]===p[1]?3.4:2.7})),N=[1746,-18],q=place(...N),run=(a,p,b,sag)=>{const u=A(...p),v=A(...b),dx=v[0]-u[0],dz=v[1]-u[1],e=y(...v)-y(...u);return[a[0]+dx,a[1]+e+sag,a[2]+dz]};
  for(const p of ends[0]||[])wire(p,run(p,M[0],M[1],0),3.4,.05,.9,14);for(const p of ends[1]||[])wire(p,run(p,M[1],N,-2.6),4.6,.05,.9,16);
  if(q){q.B(S.trim,0,0,10.6,.5,21.6,.5,[.42,.41,.38],false);q.post(0,0,.4);for(const[h,w]of[[19.4,3.2],[16.2,6]]){q.B(S.met,0,0,h,.16,.18,w,GRAPH,true);for(const e of[-1,1]){q.rod(S.met,[0,e*w/2,h],[0,0,h+1.3],.04,GRAPH);q.rod(S.trim,[0,e*w/2,h],[0,e*w/2,h-1],.07,[.2,.12,.08])}}}}
}
