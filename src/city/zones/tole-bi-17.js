// Zone nomad: Tole bi from Aimanov west over Gagarin to Radostovets, both sides, 407 m. Outlines, addresses, entrances, drives, the two bus stops, the crossings: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 6349993 of 14 November 2022 (the north side), 6510489 of 28 December 2022 (the south side to Gagarin) and 7187977 of 1 May 2023 (Gagarin and the west half); Commons, 20 March 2025: the walk before 2 on Gagarin;
// the restaurant's own evening pictures for the front of 2 on Gagarin; the satellite of 2026 for kerbs, bays, beds, posts and roofs.
// The frame is that of tole-bi-14.js: a = metres west along the street (1024 to 1431 here), c = metres north. Format: README.md here.
// On no picture: the fronts of 202A, 200B and 200A but for its red roof and dark wall, the ground floors of 202 to 206 behind the trees, the yards, all backs. They are kept plain. Signs carry the general words of the game.
import {C,DARK,STEEL} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {nine,door,board,bin,walls,showcase,displayWindow,sign,streetObjects,roadSign,turnSign,laths,kerbRing,noseSign,stoneWall,globe,column,tramTrack,wallText,signalPost,cameraArm,lowWall} from './street-kit.js';
import {at,paint,patch,crack,letter} from './tole-bi-14.js';
const U=[-.99519,.0977],WEST=264.4,EAST=84.4,NORTH=354.4,SOUTH=174.4;
export const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=P=>P.map(p=>at(...p));
/** 0…1 from a number, always the same */
export const rnd=(i,k=0)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
/** an outline cut into pieces of 4.7 m: the plain style (4) puts garage doors on walls over 5 m. Windows are drawn below */
export const cutUp=P=>P.flatMap((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(l/4.7-.05);return Array.from({length:n},(_,k)=>at(p[0]+(q[0]-p[0])*k*4.7/l,p[1]+(q[1]-p[1])*k*4.7/l))}).flat(),ring=(a0,a1,c0,c1)=>cutUp([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);

// ---------------------------------------------------------------- houses
const SIDING='#c9c4b6',plain=o=>({kind:4,k:4,sd:.5,lv:1,shape:0,...o}),ONE='tole-bi-17 2',STONEWALL='#8d7d69';
export const houses=[
 // 2 on Gagarin (a restaurant, clad and glazed) and the cafe 200A are built below in the place of the map's boxes
 ...[[1159,-40],[1278,-21]].map(p=>[...at(...p),{gone:true}]),
 // the slabs of nine storeys, each of another batch of panels; the ways in of 192 are on its yard side
 [...at(1068,-36),nine({wall:'#a0927d',sd:.43,entrances:[[1046,-44.6],[1062.1,-44],[1075.4,-43.4],[1089.6,-42.9]].map(p=>at(...p))})],
 [...at(1108,-43),nine({wall:'#ab9a80',sd:.42})],[...at(1130,-60),nine({wall:'#a89a86',sd:.44})],[...at(1155,-79),nine({wall:'#9f9583',sd:.41})],[...at(1180,-88),nine({wall:'#aa9c87',sd:.43})],[...at(1041,-76),nine({wall:'#a59681',sd:.47})],
 [...at(1387,-36),nine({wall:'#9b9587',sd:.42})],[...at(1344,-42),nine({wall:'#b9a98f',sd:.44})],[...at(1328,-57),nine({wall:'#aea08b',sd:.41})],[...at(1303,-73),nine({wall:'#a49c8d',sd:.43})],[...at(1278,-89),nine({wall:'#a89c89',sd:.46})],
 [...at(1328,-37),{lv:6,h:20.4,kind:4,k:12,sd:.42,wall:'#b7b2a7',shape:0,roof:'#a3a7a8'}],[...at(1286,-41),{lv:2,h:8.4,kind:4,k:8,sd:.52,wall:'#b9ab98',shape:0,roof:'#6c7470'}],[...at(1413,-80),{lv:5,kind:3,k:0,sd:.7,wall:'#b3aa99'}]];
export const build=[
 {ring:ring(1159.9,1193.9,-46.4,-26),...plain({lv:3,h:12.6,wall:SIDING,roof:'#8f9a9b'}),one:ONE,far:{k:12,lv:3,h:12.6,wall:'#8d8478'}},
 {ring:ring(1178.9,1193.6,-59.4,-46.2),...plain({lv:2,h:7.6,wall:'#b5b0a4',roof:'#8f9a9b'}),one:ONE},
 {ring:cutUp([[1123.4,-30.2],[1160.2,-30.2],[1160.2,-46],[1138.7,-46],[1138.7,-52.6],[1123.4,-52.6]]),...plain({lv:2,h:8.2,wall:SIDING,roof:'#7d888a'}),one:ONE},
 // the raised terraces before it, faced with rough stone
 {ring:ring(1159.4,1196.4,-26.2,-23),...plain({h:1.75,wall:STONEWALL,roof:'#8e867a'}),one:ONE},
 {ring:ring(1130.6,1159.6,-30.4,-27.4),...plain({h:1.75,wall:STONEWALL,roof:'#8e867a'}),one:ONE},
 {ring:ring(1262,1297.8,-27,-15.7),...plain({h:3.6,wall:'#5f4334',roof:'#8f3d36'}),one:'tole-bi-17 200',far:{k:8,lv:1,h:4.8,wall:'#5f4334',roof:'#9a423a'}}];
export const fronts=[[1086.6,-29.2,2],[1056.2,-30.4,14],[1367,-28.7,18],[1415,-28.4,66]].map(([a,c,k])=>door(at(a,c),k));

// ---------------------------------------------------------------- the ground
/** the southern kerb lies where the satellite shows it, with bays for cars before 192 and 202A; the northern one stands back at the park */
export const wide=[[[1030.4,-2.6],[1106,-2.6],[1103,-8.4],[1033.4,-8.4]],[[1120.4,-2.6],[1197,-2.6],[1194,-5],[1122,-5]],[[1258,-1],[1428,-1],[1424.5,-4.2],[1339,-4.2],[1336.4,-7.2],[1311.6,-7.2],[1309,-4.2],[1261.5,-4.2]],
 [[1190,19],[1262.4,19],[1261.4,21.9],[1191.5,21.9]],[[1283,19],[1428,19],[1425.5,21.7],[1285.5,21.7]],[[1140.2,5.4],[1147.8,5.4],[1147.8,11.4],[1140.2,11.4]]].map(line);
/** the old bed of the tram between the two ways: a gap to turn at a = 1144, a small island in the mouth of Gagarin */
const ISLES=[[[1023.4,3.9],[1139.6,3.9],[1140.1,4.6],[1140.1,9.6],[1139.4,10.3],[1023.4,10.3]],[[1147.9,4.6],[1148.5,3.9],[1201.6,3.9],[1203.2,5.2],[1203.2,8.8],[1201.6,10.3],[1148.5,10.3],[1147.9,9.6]],
 [[1221.6,5],[1222.8,4],[1242.4,4],[1238.4,7.3],[1233.6,9],[1224,9.3],[1221.6,8]],/* goes on in tole-bi-18.js to the gap at 1549 */[[1251.4,6],[1253.2,4.2],[1547.6,4.2],[1548.6,5.4],[1548.6,9.4],[1547.6,10.4],[1253.4,10.4],[1251.4,8.6]]];
/** only what lies over the asphalt; the strip of the map between them is paved by inlay, so that no grass grows through */
export const ground=[...[[1023.3,1139.6,3.9,6.9],[1148.4,1201.7,3.9,7],[1253.2,1428,4.2,8.3]].map(q=>[2,strip(...q)]),[2,line(ISLES[2])]];
export const asphalt=[strip(1204,1246,4.4,11.4)];
export const inlay=[
 ...[[1023.3,1081,5.9,10.4],[1081,1140.4,6,10.4],[1147.6,1202.4,6,10.4],[1252,1310,7.6,10.8],[1310,1370,7.6,10.8],[1370,1428,7.6,10.8]].map(q=>[2,strip(...q),null,true]),
 // north: one walk from the kerb to the trees of the park, no ditch on any picture
 ...[[1030.6,1080,19.7,24.3],[1080,1130,19.7,24.3],[1130,1176.6,19.7,24.3],[1190.4,1230,21.6,24.4],[1230,1261.8,21.6,24.4],[1284,1312,21.6,23.7],[1312,1361.6,21.6,28.2]].map(q=>[2,strip(...q),null,true]),[2,strip(1356.8,1361.2,28,31.6),null,true],[2,strip(1277.4,1284.2,19.9,23.7),null,true],
 // soil and grass: under the elms where they stand at the kerb, behind the low wall
 ...[[1361.8,1427,21.6,29.4],[1284,1311.8,23.8,29.8],[1312,1356.6,28.4,30.2],[1190.4,1261.8,24.5,30.4]].map(q=>[0,strip(...q),null,true]),
 // south: soil with old trees between the bay and the walk, the open place at the bus stop, the walk under the trees before 2
 ...[[1033.6,1060,-11.4,-8.2],[1060,1103,-11,-8.2],[1121.6,1143,-8.7,-4.7],[1155.4,1163.6,-13.2,-8.8]].map(q=>[0,strip(...q),null,true]),
 [2,strip(1120.6,1143,-12.2,-8.7),null,true],[2,strip(1143,1155.4,-14.6,-4.6),null,true],[2,strip(1155.4,1163.6,-8.8,-4.6),null,true],[2,strip(1163.6,1182,-13.6,-4.6),null,true],[2,strip(1155.4,1163.6,-14.6,-13.2),null,true],
 [2,strip(1164,1194.4,-22.9,-18.4),null,true],[2,strip(1186.4,1191.4,-18.4,-12),null,true],
 // west of Gagarin: one walk, by the trees before the cafe, then beside the kerb
 [0,strip(1262.4,1299.4,-9.3,-3.9),null,true],[2,strip(1299.4,1311.4,-12.2,-3.9),null,true],[2,strip(1311.4,1337,-9.6,-6.8),null,true],[2,strip(1337,1380,-7.4,-3.9),null,true],[2,strip(1380,1424,-7.4,-3.9),null,true],
 [2,strip(1310,1337.4,-25.9,-9.6),null,true]];
export const moveStops=[[-4805.65,848.75,...at(1152,-7.2)],[-4977.75,838.25,...at(1324.6,25.2)]];
export const clear=[strip(1023.4,1430,2.6,12),strip(1029,1177.4,19.6,30.6),strip(1188.6,1270,19.8,30.6),strip(1282.4,1430,19.8,30.2),strip(1029,1200,-18.6,-2),strip(1118,1200,-27,-18.6),strip(1254.6,1430,-18.6,-1.4),strip(1254.6,1340,-28,-18.6)];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // south, Aimanov to the drive of 194: old elms, a leaning birch, three spruces at the wall
 [1034.6,-15.6,14.6,'street'],[1041.8,-10.2,11,'elm'],[1046.4,-16.8,9.4,'elm'],[1050.8,-21.6,9.6,3],[1056.2,-23,8,3],[1061.4,-21.8,10.4,3],[1062.8,-9.9,10.6,'birch'],[1069.6,-16.4,15.4,'street'],[1075.4,-9.8,12.8,'birch'],[1081.8,-17.8,13,'elm'],[1085,-9.6,10,'birch'],[1090.6,-15.4,16,'street'],[1094.6,-9.9,13.4,'birch'],[1101,-16.8,12.2,'elm'],
 // before 2 on Gagarin
 [1123.4,-7.2,14.2,'birch'],[1126.8,-6.8,11.4,'birch'],[1130,-7.7,15.8,'street'],[1134.4,-6.9,12.6,'birch'],[1139.6,-7.4,13.8,'birch'],[1124.8,-15.8,15,'elm'],[1131.6,-14.6,13.4,'elm'],[1140.4,-15.8,16.4,'street'],[1157.2,-10.4,12.4,'elm'],[1161.8,-11.8,15.2,'street'],[1169.4,-16.2,7.2,3],[1176.2,-15.8,5.8,3],[1183,-16.4,8.6,3],[1186.4,-7,12.2,'elm'],[1194.6,-15.6,14.4,'elm'],
 // west of Gagarin: birches before the cafe, one great elm, then a dense row to Radostovets
 [1259.6,-8.2,11.8,'birch'],[1265,-7.4,13.6,'birch'],[1268.2,-8.6,12.2,'birch'],[1276.4,-7.2,9.6,'elm'],[1282.6,-8,14.4,'elm'],[1290.8,-7.4,11.6,'birch'],[1296.4,-7.8,13.2,'elm'],[1304.6,-14.4,17.6,'street'],[1303.2,-21.8,4.2,3],[1305.8,-24.4,3.6,3]];
const row=(c,a0,a1,step,k,h0,h1,skip,wob=1)=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k),q=rnd(i,k+37),x=a+q*1.5,z=c+(p-.5)*wob;if(p>.14&&!(skip&&skip(x))&&!TREES.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.5))TREES.push([+x.toFixed(2),+z.toFixed(2),+(h0+(h1-h0)*q).toFixed(1),q>.62?'street':p>.93?'birch':'elm']);a+=step*(.7+.6*q)}};
row(-10.4,1340,1429,5.4,3,9.5,15.5,null,1.6);row(-16.6,1343,1424,7.4,5,8,14.5,null,2);
// the park: elms behind the walk, clipped round ones behind the low wall, old leaning ones right at the kerb west of the drive
row(25.6,1031,1176,4.4,11,9,15,x=>Math.abs(x-1122)<2.6);row(28.6,1031,1176,6,13,8,14);
row(27.4,1189,1270,4.1,17,5.4,7.6,x=>[1195,1202.2,1225,1246,1261.7].some(b=>Math.abs(b-x)<1.4));
row(24.9,1285,1310,4.6,19,11,17);row(29.4,1286,1356,5.2,23,10,16);row(23.4,1363,1428,4.2,29,11,18.5);row(27.2,1364,1428,5.6,31,9,16,null,1.4);
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
/** no railings on any picture, neither between the two ways nor along the park */
export const noRails=[[-4962,776,-4786,902]];
export const noTrees=[[-5094,792,-4676,882]];
export const boards=[[...at(1145.6,-9.8),EAST+.6,7,1],[...at(1121.8,26),WEST+.6,4,1],[...at(1318.6,25.4),WEST+.6,0,1],[...at(1388.4,-10.8),EAST+.6,3,1]];
export const wires=[{P:[...at(1026,8),...at(1429,8)],w:11.4}];
export const things=[bin(at(1330.6,26.4),SOUTH),bin(at(1147.2,-8.4),NORTH),[...at(1224.4,7.4),EAST,'cabinet'],[...at(1204.6,26.6),SOUTH,'cabinet'],bin(at(1184.4,-12.4),NORTH)];
/** cars in the two bays and before 202A, with places free */
export const cars=[];{const bay=(a0,a1,c,step,k)=>{for(let a=a0,i=0;a<=a1;a+=step,i++){const q=rnd(i,k);if(q<.24)continue;const w=(q-.5)*.06;cars.push([...at(a+(q-.5)*.7,c+(q-.5)*.3),-U[0]-U[1]*w,-U[1]+U[0]*w])}};bay(1037.4,1100,-7.2,6.3,2);bay(1315,1334,-6.05,6.2,4);
 for(const[a,c,s]of[[1313,-20.4,1],[1315.8,-20.2,-1],[1322.4,-14.2,1],[1331.6,-14.6,-1]])cars.push([...at(a,c),-U[1]*s,U[0]*s])}
const WALL_N=[[1126,1176.4],[1190.6,1262.4],[1265.8,1270]],STEPS=[1186.6,1191];
export const fences=[...WALL_N.map(([a,b])=>({kind:5,h:.6,P:line([[a,24.6],[b,24.6]])})),{kind:5,h:1.7,P:line([[STEPS[0],-23],[STEPS[0],-20.4],[STEPS[1],-20.4],[STEPS[1],-23]])}];
/** patches, cracks, worn wheel tracks at the lights, the letter of the bus lane */
export const marks=[...[[1041,1.4,5.6,1.2,.36],[1066,13,4.2,1.8,.3],[1078,-2.8,3.2,1.6,.38],[1098,16.8,8.4,.9,.4],[1116,.6,2.8,2.2,.34],[1133,12.4,6.2,1,.38],[1168,18.4,3.4,1.7,.34],[1187,-.6,4.8,1.4,.36],[1211,12.8,3.8,2.6,.3],[1238,16.2,2.4,1.6,.42],[1277,1.8,6.6,1,.38],[1291,13.8,3.2,2,.32],[1322,17.6,7.2,.9,.4],[1338,.4,2.6,1.9,.34],[1359,12.6,4.6,1.2,.38],[1384,-1.8,3.4,2.2,.32],[1402,15.4,5.2,1.1,.4],[1418,1.2,2.8,1.8,.36]].flatMap(p=>patch(...p)),
 ...[[[1052,16.8],[1052.7,13.6],[1052.1,11]],[[1089,2.4],[1094,2.8],[1099.6,2.1]],[[1154,14.4],[1160,14],[1165,14.6]],[[1206,-1.8],[1211,-1.2],[1217,-2]],[[1302,3],[1302.8,-.2],[1302.1,-3.4]],[[1346,18.4],[1351,18],[1357,18.7]],[[1391,3.4],[1396,3],[1402.6,3.6]]].flatMap(crack),
 ...[[1056,17.6],[1160,17.6],[1294,18.6],[1396,18.6]].flatMap(([a,c])=>letter(a,c,-1)),...[[1172,-3.5],[1050,-3.3],[1400,-2.8],[1290,-2.8]].flatMap(([a,c])=>letter(a,c,1)),
 ...[[1171,16.1],[1171,13]].flatMap(([a,c])=>[paint([a-2.4,c],[a+1.2,c],.16),paint([a+.6,c-.45],[a+2.4,c],.16),paint([a+.6,c+.45],[a+2.4,c],.16)])];

// ---------------------------------------------------------------- the picture
export const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from outside */
const WALL={rc:onWall([1177,-36],[1159.9,-26],[1193.9,-26]),rcW:onWall([1177,-36],[1193.9,-26],[1193.9,-46.4]),rcE:onWall([1177,-36],[1159.9,-46.4],[1159.9,-26]),ann:onWall([1142,-38],[1123.4,-30.2],[1160.2,-30.2]),
 tf:onWall([1175,-24.6],[1159.4,-23],[1196.4,-23]),tw:onWall([1175,-24.6],[1196.4,-23],[1196.4,-26.2]),te:onWall([1175,-24.6],[1159.4,-26.2],[1159.4,-23]),af:onWall([1145,-29],[1130.6,-27.4],[1159.6,-27.4]),ae:onWall([1145,-29],[1130.6,-30.4],[1130.6,-27.4]),
 cf:onWall([1280,-21],[1262,-15.7],[1297.8,-15.7]),cw:onWall([1280,-21],[1297.8,-15.7],[1297.8,-27]),ce:onWall([1280,-21],[1262,-27],[1262,-15.7]),cb:onWall([1280,-21],[1297.8,-27],[1262,-27]),
 so:onWall([1328,-37],[1320.9,-26.3],[1334.8,-26.1]),h192:onWall([1068,-36],[1034.4,-31.2],[1102.8,-28.6]),h206:onWall([1387,-36],[1352.2,-28.8],[1420.9,-28.4])};
const PALE=C(SIDING),GROOVE=C('#9d988b'),BROWN=C('#3b2a22'),BRONZE=[.085,.055,.045],SMOKE=[.06,.075,.085],STONE=C('#77736c'),POST=C('#7d5c4c'),RAIL=[.42,.43,.43],TIN=C('#96423a'),WOOD=C('#4a3226'),ORANGE=C('#b04a1c'),CONCRETE=C('#b9b5aa'),RED=C('#a3161a');
export const conditioner=(S,W,u,h)=>{W.B(S.met,u,h,.24,.86,.58,.34,[.6,.6,.57]);W.B(S.met,u-.12,h,.42,.44,.44,.02,[.2,.2,.2])};
/** boards of metal siding from h0 to h1 */
const siding=(S,W,u,l,h0,h1,d=.12)=>{W.B(S.trim,u,(h0+h1)/2,d/2,l,h1-h0,d,PALE);for(let h=h0+.5;h<h1-.1;h+=.5)W.B(S.trim,u,h,d+.004,l,.035,.012,GROOVE)};
/** a terrace: rough stone, a rail of four tubes between posts with a ball on top. gap = [u0,u1] left open for the steps */
const terrace=(kit,W,place,n,gap)=>{const{S,rod}=kit,L=W.L,T=1.75;stoneWall(kit,0,L,(u,v,o)=>W.at(u,v-.4,o+.03),()=>T+.4,[W.nx,0,W.nz],{w:.85,h:.42,colors:[C('#7d6f5e'),C('#a3937d')]});W.B(S.trim,L/2,T+.03,.02,L+.16,.12,.3,STONE);
 for(let i=0;i<=n;i++){const u=Math.min(L-.25,Math.max(.25,i*L/n)),q=place(u);W.B(S.trim,u,T+.62,-.2,.46,1.16,.46,POST);W.B(S.trim,u,T+1.24,-.2,.56,.09,.56,POST.map(v=>v*.75));if(q)globe(q,T+1.46+W.at(u,0,0)[1]-q.p(0,0,0)[1],.17);
  if(i===n)break;const a=u,b=Math.min(L-.25,(i+1)*L/n);for(const h of[.28,.52,.76,1.02])for(const[p,q]of gap&&a<gap[1]&&b>gap[0]?[[a,gap[0]],[gap[1],b]]:[[a,b]])if(q-p>.1)rod(S.met,W.at(p,T+h,-.2),W.at(q,T+h,-.2),h>1?.03:.018,RAIL)}};
export function draw(kit){
 const{S,rod,wire,here}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 2 on Gagarin: dark glass under a deep band of pale siding, a terrace of rough stone with balls of light, steps at the west end
 {const W=wall('rc');if(W){const L=W.L;siding(S,W,2.4,4.8,1.6,9.6);siding(S,W,L/2,L+.3,9.6,12.7,.3);W.B(S.met,L/2,12.74,.1,L+.5,.12,.6,STEEL);curtain(kit,W,4.8+(L-4.8)/2,5.75,L-4.8,7.7,20,3,BRONZE,[.03,.026,.024]);
  // panes that stand open, and thin tubes of light hung over the front
  for(const[u,n]of[[13.2,4],[18.6,3]])for(let k=0;k<n;k++)W.B(S.met,u+k*1.46,6.4,.12,1.3,1.1,.05,k%2?[.2,.16,.12]:[.12,.14,.16]);for(let i=0;i<13;i++){const u=5.6+i*2.2+rnd(i,3),h=2.4+rnd(i,8)*3;rod(S.met,W.at(u,h,.36),W.at(u+.5*(rnd(i,5)-.3),11.6,.4),.022,[.6,.61,.6])}
  sign(kit,W,20,7,11.2,{text:'РЕСТОРАН',color:C('#8f8b82'),height:1.1,offset:.34,depth:.06});W.B(S.met,28.8,3.1,.14,3.6,2.7,.12,DARK);showcase(kit,W,28.8,3.1,{bottom:1.8,top:4.1,depth:.24,color:SMOKE});W.B(S.met,28.8,4.6,.7,4.4,.14,1.4,DARK)}
  const Q=wall('rcW');if(Q){const L=Q.L;curtain(kit,Q,4.6,5.75,9.2,7.7,6,3,BRONZE,[.03,.026,.024]);siding(S,Q,L/2,L,9.6,12.7,.14);siding(S,Q,9.2+(L-9.2)/2,L-9.2,1.6,9.6);for(let l=0;l<2;l++)for(let i=0;i<3;i++){const u=11+i*3.2;Q.B(S.trim,u,3.6+l*3.2,.13,1.5,1.4,.06,[.6,.6,.57]);Q.B(S.gl,u,3.6+l*3.2,.17,1.25,1.15,.04,SMOKE);if((i+l)%2)conditioner(S,Q,u+1.5,3.4+l*3.2)}for(const[u,h]of[[3,10.6],[6.2,10.6],[9.8,10.8],[13,10.6]])conditioner(S,Q,u,h)}
  const E=wall('rcE');if(E)siding(S,E,E.L/2,E.L,8.3,12.7);
  // the lower part to the east: the same siding, tall brown strips of windows
  const A=wall('ann');if(A){const L=A.L;siding(S,A,L/2,L,1.6,8.2);A.B(S.met,L/2,8.3,.1,L+.3,.14,.5,STEEL);for(let u=4;u<L-2;u+=5.8){A.B(S.trim,u,4.9,.12,1.5,5.9,.1,BROWN);for(const h of[3.3,6.2])A.B(S.gl,u,h,.18,1.2,1.9,.05,SMOKE)}conditioner(S,A,7.4,6);conditioner(S,A,24.6,3)}
  const F=wall('tf'),G=wall('af');if(F){terrace(kit,F,u=>place(1159.4+u,-23.2),8,[27.4,31.4]);
   for(let i=0;i<8;i++){const h=1.72-i*.215;F.B(S.trim,29.4,h/2-.25,.16+i*.3,3.6,h+.5,.32,C(i%2?'#8b857b':'#938d83'))}for(const g of[-1,1]){F.B(S.trim,29.4+g*2,.75,1.25,.4,2.5,2.5,C('#8a7a66'));F.B(S.trim,29.4+g*2,2.03,1.25,.5,.08,2.6,STONE);for(const o of[.1,2.4])rod(S.met,F.at(29.4+g*2,2,o),F.at(29.4+g*2,2.95,o),.025,RAIL);rod(S.met,F.at(29.4+g*2,2.95,.1),F.at(29.4+g*2,2.95,2.4),.03,RAIL)}}
  if(G)terrace(kit,G,u=>place(1130.6+u,-27.6),6);
  for(const n of['tw','te','ae']){const Q=wall(n);if(!Q)continue;stoneWall(kit,0,Q.L,(u,v,o)=>Q.at(u,v-.4,o+.03),()=>2.15,[Q.nx,0,Q.nz],{w:.85,h:.42,colors:[C('#7d6f5e'),C('#a3937d')]});for(const h of[.28,.52,.76,1.02])rod(S.met,Q.at(0,1.75+h,-.2),Q.at(Q.L,1.75+h,-.2),h>1?.03:.018,RAIL)}}
 // ---- 200A: a low house of dark wood under a red tin roof of two slopes, a long row of windows to the street
 {const W=wall('cf'),R=5.9,E=3.75,o=.7,mid=5.3;if(W){const L=W.L,n=(k)=>[W.nx*k,.94,W.nz*k],Q=(u0,u1,d0,h0,d1,h1,N,c)=>S.met.quad(W.at(u0,h0,d0),W.at(u1,h0,d0),W.at(u1,h1,d1),W.at(u0,h1,d1),N,null,c);
   for(let i=0;i<12;i++){const u0=-.6+i*(L+1.2)/12,u1=u0+(L+1.2)/12,k=.88+.2*rnd(i,6);Q(u0,u1,o,E-.25,-mid,R,n(.34),TIN.map(v=>v*k));Q(u1,u0,-11.3-o,E-.25,-mid,R,n(-.34),TIN.map(v=>v*k*.92))}
   for(const u of[0,L]){const s=u?1:-1;S.trim.quad(...(u?[W.at(u,E-.3,0),W.at(u,E-.3,-11.3),W.at(u,R-.08,-mid),W.at(u,R-.08,-mid)]:[W.at(u,E-.3,-11.3),W.at(u,E-.3,0),W.at(u,R-.08,-mid),W.at(u,R-.08,-mid)]),[W.nz*s,0,-W.nx*s],null,WOOD)}
   W.B(S.met,L/2,E-.25,o-.04,L+1.2,.24,.08,TIN.map(v=>v*.6));W.B(S.trim,L/2,.2,.06,L,1.2,.12,C('#6d4a3b'));
   for(let i=0;i<9;i++){const u=2.2+i*3.9;if(i===4)continue;curtain(kit,W,u,2.05,3,1.7,3,1,[.08,.085,.08],WOOD.map(v=>v*.7))}for(let i=0;i<10;i++)W.B(S.trim,Math.min(L-.2,Math.max(.2,.25+i*3.9)),1.9,.12,.3,3.5,.24,WOOD.map(v=>v*.8));
   W.B(S.met,17.8,1.35,.14,2,2.6,.1,DARK);showcase(kit,W,17.8,1.7,{bottom:.3,top:2.4,depth:.24,color:SMOKE});W.B(S.trim,17.8,.05,.7,3.2,.3,1.4,STONE);sign(kit,W,17.8,5.4,3.2,{text:'Дастарқан',color:C('#4a1d18'),height:.7,offset:.42,depth:.06})}
  for(const n of['cw','ce','cb']){const Q=wall(n);if(!Q)continue;Q.B(S.trim,Q.L/2,.2,.06,Q.L,1.2,.12,C('#6d4a3b'));if(n!=='cb')laths(kit,Q,Q.L/2,Q.L-.6,{bottom:.9,top:3.4,step:.3,color:C('#5c3f2f')})}}
 // ---- 202A: a white porch between two columns, shops and doors of the slabs
 {const W=wall('so');if(W){const L=W.L;W.B(S.trim,L/2,2,.06,L,4.2,.12,C('#c3bfb4'));W.B(S.trim,L/2,4.15,.9,L-1,.5,1.8,C('#cfcbc0'));showcase(kit,W,L/2,L-3,{bottom:.2,top:3.4,depth:.18,color:[.07,.09,.1]});for(let u=2;u<L-1.4;u+=1.65)W.B(S.met,u,1.8,.2,.07,3.2,.06,[.6,.6,.58]);W.B(S.trim,L/2,.02,.9,L-1,.26,2.2,STONE);const Y=u=>place(1320.9+u,-24.7);for(const u of[1.2,L-1.2]){const q=Y(u);if(q)column(q,3.95+W.at(u,0,0)[1]-q.p(0,0,0)[1],.2,C('#cfcbc0'))}}
  const H=wall('h192');if(H){H.B(S.met,52.2,3.75,.45,5.2,.8,.9,ORANGE);sign(kit,H,52.2,4.8,3.75,{text:'ДҮКЕН • МАГАЗИН',color:ORANGE,height:.6,offset:.92,depth:.04});displayWindow(kit,H,54.4,1.6,{trade:'food',bottom:.8,top:2.8});H.B(S.met,21.8,3.75,.4,4,.7,.8,C('#1f6f86'));sign(kit,H,21.8,3.6,3.75,{text:'СТОМАТОЛОГИЯ',color:C('#1f6f86'),height:.55,offset:.82,depth:.04})}
  const K=wall('h206');if(K)for(const[u,t,c]of[[14.8,'Тіс емханасы','#2a6f94'],[62.8,'Кеңсе тауарлары','#6a3b2a']]){K.B(S.met,u,3.75,.4,4,.7,.8,C(c));sign(kit,K,u,3.6,3.75,{text:t,color:C(c),height:.55,offset:.82,depth:.04})}}
 // ---- the park side: a low wall of pale concrete behind the walk
 for(const[a,b]of WALL_N)lowWall(place,a,b,24.6,{color:CONCRETE});
 // ---- between the two ways: kerbs, the rails of the old tram in the asphalt, wires from lamp to lamp
 ISLES.forEach((P,i)=>kerbRing(place,P));
 for(const[a0,a1]of[[1028,1139],[1149,1201],[1254.4,1427]])for(const c of[5.25,7.3]){const n=Math.round((a1-a0)/12);tramTrack(kit,Array.from({length:n+1},(_,i)=>at(a0+(a1-a0)*i/n,c)),{color:[.075,.062,.052]})}
 if(wire)for(let i=0;i+1<POLES.length;i++){const p=at(POLES[i],8.6),q=at(POLES[i+1],8.6);if(!here(...p))continue;for(const[o,h]of[[-.18,8.2],[.18,8.2],[0,7.8]])wire([p[0]-kit.X+U[1]*o,kit.y(...p)+h,p[1]-kit.Z-U[0]*o],[q[0]-kit.X+U[1]*o,kit.y(...q)+h,q[1]-kit.Z-U[0]*o],.55,.1,.13,5)}
 {const q=place(1127.2,8.6);if(q){q.rod(S.met,[0,0,-.2],[.25,.1,4.6],.13,STEEL);q.rod(S.met,[.25,.1,4.6],[-.15,.2,8.8],.12,STEEL);q.post(0,0,.2)}}
 noseSign(place(1222.6,6.2));noseSign(place(1252.6,7.2));turnSign(place(1138.6,9),{kind:'back'});turnSign(place(1149.6,8.9),{kind:'ahead',g:1});
 // ---- lights, cameras and signs
 {const q=place(1224,6.5);if(q){q.rod(S.met,[0,0,-.2],[0,0,8],.13,STEEL);q.post(0,0,.2)}}
 signalPost(place(1168.4,8.8),{arm:6.4,side:1});signalPost(place(1176,25.6),{arm:.9,side:-1,h:8,foot:CONCRETE});signalPost(place(1195,26.2),{arm:.9,side:-1,h:8,foot:CONCRETE});signalPost(place(1246,26.2),{arm:.9,side:-1,h:8,foot:CONCRETE});
 for(const a of[1174.6,1247.6]){const q=place(a,24);if(q){q.rod(S.met,[0,0,-.2],[0,0,2.5],.035,STEEL);q.post(0,0,.09);q.B(S.met,-.03,0,2.25,.04,.62,1,[.66,.66,.64],true);const W={nx:q.dir(-1,0)[0],nz:q.dir(-1,0)[2],at:(u,h,o)=>q.p(-.03-o,u,h)};wallText(kit,W,'ТОҚТА',0,2.4,.2,DARK,{offset:.03});wallText(kit,W,'СТОП',0,2.1,.2,DARK,{offset:.03})}}
 cameraArm(place(1202.2,26.4),{reach:4.2,h:6.8,cams:[1.2,2.4,3.6],side:-1});cameraArm(place(1282.2,25.6),{reach:11,h:6.4,cams:[2.4,4.4,6.6,9.4,10.4],bus:5.6,side:-1});cameraArm(place(1181.4,-9.4),{reach:11,h:6.6,cams:[3.4,6,8.6],side:1,g:1});
 cameraArm(place(1223.6,-12.2),{reach:19,h:7,cams:[5,8,11,14,17],side:1,g:1});cameraArm(place(1224.8,26.4),{reach:20.2,h:7,cams:[6,9,12,15,18],side:-1});
 roadSign(place(1300.4,22.6),{kind:'bus',h:2.8});roadSign(place(1164.6,-6),{kind:'bus',h:2.7,g:1});roadSign(place(1258.6,24),{kind:'cross',h:2.6});roadSign(place(1265,-5.6),{kind:'cross',h:2.6,g:1});roadSign(place(1308.4,-5.2),{kind:'parking',h:2.6,g:1});
 // the red shield of a shop on a grey foot, before 192
 {const q=place(1037,-10.4,8);if(q){q.B(S.trim,0,0,.8,.45,1.8,1.5,C('#8f8f8c'));q.B(S.met,0,0,2.15,.42,1.05,2.5,RED,true);q.B(S.met,0,.35,2.85,.4,.42,1.5,RED,true);const L=g=>({nx:q.dir(g,0)[0],nz:q.dir(g,0)[2],at:(u,h,o)=>q.p(g*(.21+o),-u*g,h)});for(const g of[-1,1]){wallText(kit,L(g),'ДВЕРИ',0,2.2,.42,[.7,.7,.68],{offset:.02,w:.24});q.Q(S.met,[[-.6,.7],[.2,.7],[.2,1],[-.6,1]].map(([v,h])=>[g*.24,-v*g,h]),[g,0],RED);q.Q(S.met,[[.2,.55],[.65,.85],[.2,1.15],[.2,1.15]].map(([v,h])=>[g*.24,-v*g,h]),[g,0],RED)}q.post(0,0,.8)}}
}
/** lamps with two arms between the two ways, as the shadows on the satellite count them */
const POLES=[1025,1072.4,1119,1165.6,1199.6,1254.4,1299,1344.2,1388.2,1431.2];
export const median=[{x0:-5088,x1:-4676,a:1.665,at:POLES.slice(0,9).map(a=>at(a,8.6))}];
