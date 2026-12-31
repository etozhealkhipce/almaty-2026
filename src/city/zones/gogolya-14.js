// Zone nomad: Gogol street from Urazy Isaev west to Aitiev, both sides, 280 m, with the crossing of Nurmakov. Outlines, addresses, storeys, drives, the bus lane against the traffic: OpenStreetMap (December 2026).
// Looks from pictures that were only looked at: KartaView drive 6198809 of 7 October 2022 (eastward along the whole piece, the only one here), a photograph of Aitiev from Gogol of February 2025 (Commons),
// Esri World Imagery for roofs, kerbs, the row of parked cars; a roof there leans .22 m to the east and .36 m to the north of its foot for a metre of height, which gave the heights together with the drive.
// a = metres west of the middle of Isaev, c = metres north of the chord to the middle of Aitiev: at(a, c). Traffic goes east in three lanes, buses come against it at the north kerb. Format: README.md here.
// The concrete frame behind a grey fence at Isaev 3 (2022) has a roof and blue glass on the satellite: it stands finished here. On no picture: its street front, the shops at a 156 to 176 north, the eight storeys in the yard of 253, every yard side. They are kept plain.
import {C,r2} from './republic-parts.js';
import {bin,streetLamp,board,fence,walls,streetObjects,roadSign,signalPost,laneMast,namesBoard,roadPaint,cladFront,framedWindow,archWindow,castFence,tinFence,lowWall,displayWindow,wallText,conditioner} from './street-kit.js';
const L=Math.hypot(277,38),A=[-3712,175],U=[-277/L,38/L],N=[-U[1],U[0]],NORTH=352,EAST=82;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),box=(...q)=>strip(...q).flat(),flat=(...P)=>ring(...P).flat();
const h01=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
const GONE={gone:true},plain={shops:0,balconies:false,bare:true};
/** heights: 253 14.2, the white wing 15, the factory 26, the winery 12.6, the glass corner 13, the grey shop 8.4 */
const H253=14.2,HW=15,HF=26,HV=12.6,H4=13,HS=8.4,H194=12;
export const houses=[
 [...at(29,28.6),{lv:3,kind:4,k:12,sd:.3,h:H253,wall:'#b5a797',shape:0,roof:'#77756f',plinth:C('#6f675c'),entrances:[at(19.5,19.4),at(25.2,38.6)],...plain}],
 // behind it: eight storeys on the map, a white rim round a dark roof on the satellite
 [...at(53.7,42.8),{lv:7,kind:4,k:12,sd:.3,h:22,wall:'#bcb3a6',shape:0,roof:'#5f625f',...plain}],
 // the white wing in two parts, 36 m on the map, 15 by its lean and by the drive; the factory beside it
 [...at(81.9,27.6),{lv:3,kind:4,k:12,sd:.3,h:HW,wall:'#cbbdaf',shape:0,roof:'#6c6e6a',entrances:[at(80,20.2),at(72.4,27.2)],...plain}],
 [...at(101.5,29.4),{lv:3,kind:4,k:12,sd:.3,h:HW,wall:'#cbbdaf',shape:0,roof:'#6c6e6a',entrances:[at(97.6,20.6)],...plain}],
 [...at(120.3,67.4),{lv:4,kind:7,k:15,sd:.3,h:HF,wall:'#b09a8a',shape:0,roof:'#6a6c69',...plain}],
 // the shops across Nurmakov, the winery and its hall
 [...at(178.3,52.3),{lv:1,kind:1,k:15,sd:.62,h:7,wall:'#b9b3a8',shape:0,roof:'#8fa0a4',entrances:[at(177.2,19.95),at(161.4,19.5)],...plain}],
 [...at(244.6,21.2),{lv:2,kind:4,k:15,sd:.62,h:HV,wall:'#b3aa76',shape:0,roof:'#66757a',plinth:C('#7b7560'),entrances:[at(246.4,15.3),at(208.7,21.1)],...plain}],
 [...at(262,79.6),{lv:1,kind:7,k:15,sd:.3,h:9,wall:'#b5aea0',shape:0,roof:'#b9b7ae',...plain}],
 // Isaev 3 finished, the low house before it
 [...at(26.7,-27.7),{lv:2,kind:4,k:12,sd:.3,h:9,wall:'#c1c3c0',shape:0,roof:'#a9babd',plinth:C('#6d6f70'),entrances:[at(32,-21.5)],...plain}],
 [...at(18,-14.4),{lv:1,kind:1,k:8,sd:.5,h:3.6,wall:'#b3aa9c',shape:0,roof:'#8d9494',...plain}],
 // Nurmakov 4: white slabs to the west, blue glass on the round front
 [...at(116,-23),{lv:3,kind:4,k:12,sd:.3,h:H4,wall:'#cfcbc3',shape:0,roof:'#b4b8b8',plinth:C('#6a6866'),...plain}],
 [...at(163.6,-27),{lv:1,kind:1,k:8,sd:.4,h:4.6,wall:'#c9c2b4',shape:2,roof:'#a5342b',...plain}],
 [...at(179.3,-20.5),{lv:1,kind:1,k:8,sd:.5,h:3.7,wall:'#d3cfc5',shape:1,roof:'#7d4a3e',...plain}],
 [...at(255.5,-24.5),{lv:3,kind:4,k:12,sd:.3,h:H194,wall:'#97978f',shape:0,roof:'#a6b7ba',...plain}],
 // stand anew below, without the shop doors the map has where the drive shows a bare wall
 [...at(88.6,-23.5),GONE],[...at(223.3,-29.5),GONE]];
const low=(q,h,wall,roof,o)=>({ring:box(...q),kind:1,lv:1,k:8,sd:.5,h,wall,shape:0,roof,entrances:[],...plain,...o});
export const build=[
 {ring:flat([104,-30.5],[103.9,-18],[73.1,-16.4],[72.5,-28.9]),kind:1,lv:2,k:15,sd:.62,h:HS,wall:'#77787c',shape:0,roof:'#a0694a',plinth:C('#55565a'),entrances:[at(89.4,-17.25)],...plain},
 {ring:flat([246.8,-14.5],[199.8,-14.6],[199.7,-44.5],[246.8,-44.5]),kind:1,lv:1,k:15,sd:.62,h:5.3,wall:'#b4aca1',shape:1,roof:'#93a3a7',plinth:C('#7e786e'),entrances:[at(207.4,-14.6)],...plain},
 // three low ones between the grey shop and Isaev 3
 low([57,67.6,-20.4,-11.7],3.5,'#a19a93','#adb6b7',{entrances:[at(61.4,-11.7)]}),low([51.8,56.4,-19,-11.6],3.1,'#9a8c7d','#a08d7c'),low([53,60.4,-28,-21.6],3,'#a39d92','#98a09c'),
 // the red-brown block before Nurmakov 4, the tyre shop behind it
 low([124.4,131.4,-19,-12.6],4.1,'#a65a42','#a9aaa6',{plinth:C('#6f4234')}),low([128.4,132.2,-27.8,-20.4],3,'#bdb7aa','#b3a894',{entrances:[at(132.2,-25.6)]}),
 // the old low house at the corner of Aitiev
 low([262.9,268.4,-28.2,-17.7],3.3,'#8f7766','#9fb0b3',{k:13,sd:.2,kind:5,shape:2,entrances:[at(262.9,-20.4)]})];

// ---------------------------------------------------------------- the ground
/** two bays for the parked cars at the south kerb */
export const wide=[ring([15.4,-4.7],[19,-7.5],[112.6,-7.5],[116.4,-5.1]),ring([205.6,-5.9],[209,-7.6],[260.6,-7.6],[264.4,-6]),];
const soil=(...P)=>[0,ring(...P),null,true],pave=(...P)=>[2,ring(...P),null,true],S=(...q)=>[0,strip(...q),null,true],W=(...q)=>[2,strip(...q),null,true];
export const inlay=[
 // north, Isaev to Nurmakov: bare earth with the old trees at the kerb, the walk, forecourts of asphalt up to the houses
 soil([-1,7.6],[60.6,7.6],[60.6,10.5],[8,10.5],[-1,11.1]),pave([-1,11.1],[8,10.5],[60.7,10.5],[60.7,13.6],[-1,13.7]),W(2.4,60.6,13.5,20.2),S(65.1,122.6,7.4,10.5),W(122.6,127.2,7.4,10.5),S(127.2,137.6,7,10.5),W(65.2,140.3,10.5,13.5),W(72.6,132.4,13.5,21.4),
 // Nurmakov to the drive of the winery: earth with clipped elms, asphalt up to the shops
 S(152.2,202.2,6.8,9.9),W(151.6,202.3,9.9,12.6),W(156,201.8,12.6,21),
 // the winery: earth and shrubs, a low wall, the walk, grass at the foot of the house, a way to the door
 soil([207,6.6],[279.3,6.6],[279.3,9.2],[267,10.8],[207,10.8]),pave([206.9,10.8],[267,10.8],[279.3,9.2],[279.3,12.2],[267,13.3],[206.9,13.3]),S(207.4,241,13.3,15.6),soil([248.4,13.3],[267,13.3],[279.3,12.2],[279.3,15.6],[248.4,15.6]),W(241,248.4,13.3,15.6),
 // south, Isaev to Nurmakov: the walk lies at the kerb behind the cars, earth round the trees
 W(10.4,135,-8.3,-4.7),W(12,135,-11.1,-8.3),S(33.6,50.6,-13,-11.1),W(24.6,51.2,-22.6,-13),W(24.6,33.6,-13,-11.1),W(56.6,68,-11.9,-11),W(72.8,104,-19.6,-11.1),W(104,124.2,-20.4,-11.1),W(124.2,134.6,-12.7,-11.1),W(131.6,134.8,-28,-12.7),
 // Nurmakov to the drive of 192: old elms in the earth between the kerb and the walk
 S(150.6,189.4,-8.8,-5.6),W(150,189.6,-12.7,-8.8),W(155.8,185.4,-19.6,-12.7),
 // 192: grass on the point of the kerb, a strip with trees behind the cars, the walk goes to the wall
 S(194.6,205.6,-9.3,-5.7),soil([205.6,-5.7],[209.4,-7.4],[260.4,-7.4],[264.6,-5.8],[264.6,-9.3],[205.6,-9.3]),W(194.4,264.6,-12.8,-9.3),W(199.4,213,-15,-12.8),S(213,247.4,-14.8,-12.8),W(247.4,262.6,-19,-12.8),
 // the corner of Aitiev
 S(264.6,272.4,-9,-5.8),W(262.6,274,-12.9,-9),S(262.6,273.6,-17.9,-12.9)];
export const clear=[strip(-1,141,6.4,20.8),strip(145.4,203,6.4,19.2),strip(206.8,280,6.2,15.2),strip(9.4,136,-20.6,-4.5),strip(24,43,-21,-9),strip(145.6,189.6,-16,-5),strip(193.8,274,-14.4,-5),strip(60,70,-13,-5)];

// ---------------------------------------------------------------- what stands on it
const E='elm',K='oak',O='street',B=4;
const TREES=[
 // north, 253: old elms and maples in the earth, in twos and threes, some leaning into the road
 [2.6,9.2,14.6,O],[6.9,8.7,10.8,K],[11.2,9.4,16.8,O],[19.8,8.9,13.2,K],[23,9.6,9.4,E],[28.4,8.8,17.4,O],[36.2,9.3,12.4,K],[39.4,8.8,15.6,O],[49.8,9.2,13.8,K],[53.2,8.9,16.2,O],[56.6,9.5,8.6,E],
 // the white wing: a group of three over a thicket, then single ones; thin ones before the factory
 [66.8,9.1,16.8,O],[68.7,9.7,15.2,O],[71.2,8.9,13.4,E],[86.6,9.2,17.6,O],[89.4,8.8,14.4,E],[92.2,9.5,16.4,O],[101.4,9,15.8,O],[103.3,9.6,12.6,E],[115.6,9.3,11.8,E],[119,8.8,14.8,O],[129.2,9.2,16.2,K],[132,9.7,9.8,E],[135.4,9,14.2,E],
 // the shops: elms clipped to a dense round crown, no two of one size
 [157.8,8.6,6.6,K],[161.7,8.4,7.4,E],[166.3,8.8,7.1,K],[171.6,8.3,7.9,E],[175,8.7,6.8,K],[182.4,8.5,7.7,E],[187.6,8.2,7.2,K],[193.8,8.7,8.3,E],[200.2,8.4,4.6,K],
 // the winery: clipped round crowns on short thick trunks
 [211.4,8.7,6.8,E],[214.2,8.4,5.8,K],[219.8,8.8,7,E],[224.4,8.5,5.4,K],[230,8.9,6.6,E],[238.4,8.4,6.9,E],[243.2,8.8,5.2,K],[251.6,8.5,5.6,K],[254,9,5.1,K],[259.2,8.6,7.2,E],[264.6,8.8,5.7,K],[268.8,8.4,7.4,E],[274.6,8.7,6.4,E],
 // south: a wide maple behind the walk, poplars and an ailing elm by the low shops, the round tree before the red-brown block
 [36.8,-11.9,11.8,K],[44.6,-12.2,9.6,E],[48.8,-11.8,6.4,E],[69.8,-11.7,13.2,O],[131.2,-8.4,10.6,K],
 // the dark elms between Nurmakov and the drive
 [155.6,-7.4,13.4,E],[161.8,-7,15.2,O],[166.4,-7.6,12.8,E],[172.8,-7.1,16.6,O],[177.4,-7.7,14.2,E],[180.6,-7,15.8,O],
 // before the long wall of 192, thin and half bare; two before 194; the great ones at Aitiev
 [217.4,-8.6,8.8,E],[223.6,-8.4,10.2,K],[240.2,-8.5,9.8,K],[245.4,-8.7,8.2,E],[253.8,-8.6,10.6,E],[258.4,-8.4,9.4,E],[266.6,-7.6,14.4,O],[270.6,-8.1,15.8,O],[270.4,-14.6,12.2,E]];
/** shrubs nobody clips, brown and thick, with holes: a thicket at the drive of the white wing, a long row before the winery */
const shrubs=(a0,a1,c,step,lo,hi,k)=>{for(let a=a0,i=0;a<a1;a+=step*(.65+.8*h01(i,k)),i++){const q=c+(h01(i,k+5)-.5)*.8;if(h01(i,k+9)>.16&&!TREES.some(t=>Math.hypot(t[0]-a,t[1]-q)<.75))TREES.push([+a.toFixed(2),+q.toFixed(2),+(lo+(hi-lo)*h01(i,k+3)).toFixed(1),B])}};
shrubs(72.6,80.6,9.4,1.3,1.4,2.7,3);shrubs(208.6,278,9.9,1.7,.8,1.9,11);shrubs(214,239.6,14.6,3.4,.6,1.2,23);shrubs(250,266,14.4,3.1,.6,1.3,29);shrubs(196.4,200,-7.8,1.6,.5,.8,37);shrubs(158.6,200,9.3,6.4,.6,1.1,41);
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[[15.4,9.1],[45.6,9],[82.6,8.6],[106.4,8.7],[138.6,11.6],[159.8,8.4],[197,8],[234.4,8.3],[262.2,8.2]].map(p=>streetLamp(at(...p),1.43)).concat([[8.2,-6.2],[31.2,-8],[63.6,-8.1],[98.8,-8],[116.8,-6.9],[170,-6.6],[220.6,-8.3],[236.6,-8.2],[263.4,-7.4]].map(p=>streetLamp(at(...p),4.57)));
export const things=[bin(at(24.8,13.9),NORTH),bin(at(174,13.2),NORTH),bin(at(210.8,-12.6),NORTH),bin(at(93.6,-11.6),NORTH)];
export const boards=[board(at(187.2,-7.6),EAST,4,1)];
export const fences=[fence(ring([74.4,-12.9],[89.4,-12.9]),5,1.6),fence(ring([94.6,-12.9],[103.6,-12.9]),5,1.6),fence(ring([43.4,-13.4],[51.6,-13.4]),5,2),fence(ring([268.8,-18.4],[273.6,-18.4]),5,2.1),fence(ring([211,10.8],[240.6,10.8]),5,.5),fence(ring([248.8,10.8],[266.6,10.8]),5,.5)];
/** the row at the south kerb, noses to the east as they stand on the satellite; three before 253 along the house, three before the factory */
const car=(a,c,t=0)=>[...at(a,c),+(-U[0]-N[0]*t).toFixed(4),+(-U[1]-N[1]*t).toFixed(4)];
export const cars=[...[23.4,33.8,46,51.7,58.2,64.6,76.2,87.4,92.6,104,109.4,211.8,218.6,225,231.4,237.2,244,251.6,257.2].map((a,i)=>car(a,-6.38+.08*Math.sin(a*3),.02*Math.sin(i*5))),...[[5.2,16.6],[13.4,16.8],[29.6,16.5]].map(([a,c],i)=>car(a,c,.03*(i-1))),...[113.6,116.8,129.8].map((a,i)=>[...at(a,16.6-i*.2),...[0,1].map(k=>+(N[k]+U[k]*.08*(i-1)).toFixed(4))])];
/** wires of the trolley buses over both ways */
export const wires=[{P:[...at(276,.35),...at(4,.35)],w:8.4,trolley:true}];
export const noPaint=[[-3989,160,-3713,232]];
const {line:paint,patch,crack}=roadPaint(at),run=(a0,a1,c,on,off,w)=>{const o=[];for(let a=a0;a<a1-.3;a+=on+off)o.push(paint([a,c],[Math.min(a1,a+on),c],w));return o};
/** arrows for those who drive east, to smaller a: t = 0 ahead, 1 to the left as well, -1 to the right as well */
const arrow=(a,c,t)=>[paint([a,c],[a-3,c],.18),paint([a-2.5,c-.42],[a-3.7,c],.2),paint([a-2.5,c+.42],[a-3.7,c],.2),...t?[paint([a-.9,c],[a-1.8,c+t*.85],.17),paint([a-1.1,c+t*.95],[a-2.1,c+t*1.02],.17),paint([a-1.7,c+t*.45],[a-2.1,c+t*1.02],.17)]:[]];
export const marks=[
 ...[[14,-1.2,4.2,1.4,.33],[31,2.8,5.6,1.2,.36],[55,-3.2,3,1.8,.3],[74,.4,6.4,1.1,.38],[93,3.4,3.6,1.5,.32],[109,-2.6,4.8,1.6,.35],[163,1,5.2,1.3,.33],[184,-3.4,3.4,1.8,.36],[208,2.6,6,1.2,.31],[228,-1.4,3.2,1.7,.37],[247,.8,5.4,1.2,.32],[268,-2.8,3,1.6,.34]].flatMap(p=>patch(...p)),
 ...[[[20,6.6],[27,6.9],[35,6.5]],[[42,-.8],[48,-.3],[53,-1]],[[66.4,5.8],[66.9,2],[66.3,-2.4],[66.6,-5]],[[98,-.6],[105,-.2],[111,-.8]],[[171,3.6],[178,4],[185,3.5]],[[216,4],[216.5,.4],[216,-4.4]],[[236,-2.8],[243,-2.4],[250,-3]],[[259,5.8],[265,6.1],[272,5.7]]].flatMap(crack),
 // the line of the bus lane, broken at the drives; the lanes; the places of the parked cars
 ...[[4,58],[67.6,119.6],[151.8,199],[210,274]].flatMap(([a,b])=>run(a,b,4.85,9.6,0,.15)),...run(58.6,67,4.85,1,1,.15),...run(199.4,209.6,4.85,1,1,.15),
 ...[1.55,-1.8].flatMap(c=>[...run(9,118,c,2.4,4.6,.13),...run(210,272,c,2.4,4.6,.13),...run(151.8,206,c,6,.9,.13)]),...run(21,111.6,-5.25,.7,1.3,.11),...run(210.4,259.6,-5.25,.7,1.3,.11),
 paint([151.2,-5.4],[151.2,4.7],.4),...[172,196].flatMap(a=>[...arrow(a,3.2,1),...arrow(a-.6,-.1,0),...arrow(a,-3.6,-1)])];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={s253:on([29,28.6],[47,18.7],[2,20]),w253:on([29,28.6],[47.1,27.4],[47,18.7]),e253:on([29,28.6],[2,20],[3.1,39.1]),
 s72:on([81.9,27.6],[92,20.5],[72.5,20]),e72:on([81.9,27.6],[72.5,20],[72.1,34.4]),s91:on([101.5,29.4],[111.7,20.8],[92,20.5]),sF:on([120.3,67.4],[131.9,21.1],[111.7,20.8]),wF:on([120.3,67.4],[128.7,114],[131.9,21.1]),
 shops:on([178.3,52.3],[201.4,20.5],[156.9,19.4]),sV:on([244.6,21.2],[280.4,15.3],[208.7,15.3]),eV:on([244.6,21.2],[208.7,15.3],[208.7,26.8]),wV:on([244.6,21.2],[280.4,27.5],[280.4,15.3]),
 w4:on([116,-23],[127.9,-19.8],[127.5,-31.4]),n0:on([116,-23],[122.4,-19.7],[127.9,-19.8]),n1:on([116,-23],[118.4,-18.1],[122.4,-19.7]),n2:on([116,-23],[113.8,-17.5],[118.4,-18.1]),n3:on([116,-23],[109.1,-17.8],[113.8,-17.5]),n4:on([116,-23],[104.6,-19.2],[109.1,-17.8]),
 grey:on([88.6,-23.5],[73.1,-16.4],[103.9,-18]),greyE:on([88.6,-23.5],[72.5,-28.9],[73.1,-16.4]),hut:on([62,-16],[57,-11.7],[67.6,-11.7]),hutW:on([62,-16],[67.6,-11.7],[67.6,-20.4]),red:on([128,-16],[131.4,-12.6],[131.4,-19]),tyres:on([130,-24],[132.2,-20.4],[132.2,-27.8]),
 n192a:on([179.3,-20.5],[174,-16],[185,-16]),w192a:on([179.3,-20.5],[185,-16],[184.5,-25]),n196:on([163.6,-27],[156.1,-19.3],[170.5,-18.8]),
 n192:on([223,-29],[199.8,-14.6],[246.8,-14.5]),e192:on([223,-29],[199.7,-44.5],[199.8,-14.6]),n194:on([255.5,-24.5],[248.7,-18.4],[261.8,-17.9]),w194:on([255.5,-24.5],[261.8,-17.9],[262.2,-30.6])};
const CONC=C('#b3a493'),BACK=C('#8d8073'),YEL=C('#c99a24'),BLUE=C('#1d4f94'),WHITE=[.66,.65,.61],NIGHT=[.05,.062,.075],DARK=[.05,.052,.058],RED=C('#b02a24'),OLIVE=C('#aea56f'),CREAM=C('#d2cab6'),PINK=C('#b39d8d'),WING=C('#cdbfb1'),CHAR=C('#3e4247'),SKY=[.05,.13,.33],GREEN=C('#2f8a3c');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 offices(kit,wall);wing(kit,wall);shops(kit,wall);winery(kit,wall,place);corner(kit,wall);south(kit,wall);street(kit,place);
}
/** 253: three high storeys of the seventies, open galleries between pairs of thin piers, a heavy attic; yellow boards along it */
function offices(kit,wall){
 const{S}=kit,F=wall('s253'),W=wall('w253'),f=4.05,y=l=>.45+l*f;
 if(F){const n=9,d=F.L/n;F.B(S.trim,F.L/2,6.1,.05,F.L,12.6,.1,BACK);
  for(let i=0;i<=n;i++)for(const g of[-.46,.46]){const u=i*d+g;if(u<.2||u>F.L-.2)continue;F.B(S.trim,u,5.7,.52,.3,11.9,.96,CONC.map(v=>v*(.92+.12*h01(i+g,3))))}
  for(const u of[.3,F.L-.3])F.B(S.trim,u,6.6,.56,.6,13.7,1.12,CONC);
  for(let i=0;i<n;i++)for(let l=0;l<3;l++){const u=(i+.36+.24*(h01(i,l)>.5))*d;if(!l&&i===5)continue;F.B(S.trim,u,y(l)+1.95,.11,1.5,2.6,.06,CONC.map(v=>v*.72));F.B(S.gl,u,y(l)+1.95,.15,1.3,2.4,.06,NIGHT);if(h01(i*3,l+7)<.3)conditioner(S,F,u+1.25,y(l)+.95)}
  for(const l of[1,2])F.B(S.trim,F.L/2,y(l)-.02,.57,F.L,.86,1.14,CONC.map(v=>v*(l===1?.95:1)));
  F.B(S.trim,F.L/2,12.95,.62,F.L+.3,2.5,1.24,CONC.map(v=>v*1.04));F.B(S.trim,F.L/2,12.9,1.25,F.L+.3,.07,.03,CONC.map(v=>v*.6));F.B(S.met,F.L/2,H253+.05,.6,F.L+.4,.1,1.36,CONC.map(v=>v*.55));
  // streaks under the attic and the belts
  for(let k=0;k<16;k++){const u=1+k*2.75+h01(k,5);F.B(S.trim,u,12.2+.4*h01(k,8),1.245,.16+.3*h01(k,9),.9+.8*h01(k,6),.02,CONC.map(v=>v*.86))}
  const strip=(u,w,h,color,text,ink,k=.42)=>{F.B(S.met,u,h,1.2,w,.74,.1,color);wallText(kit,F,text,u,h,k,ink,{offset:1.26})};
  strip(35.6,13,y(2),YEL,'ОКНА ЖАЛЮЗИ',DARK);strip(17.6,9.6,y(2),YEL,'РЕМОНТ ТЕХНИКИ',DARK,.36);strip(29,13.4,12.1,YEL,'ДИВАНДАР МЕБЕЛЬ',DARK);wallText(kit,F,'ОФИСЫ',15.6,13,1.1,BLUE,{offset:1.27});strip(7.4,6.4,3.6,WHITE,'КӨШІРМЕ КОПИЯ',BLUE,.34);
  // the door in the middle
  F.B(S.gl,5.5*d,1.75,.16,3.2,2.6,.08,NIGHT);for(const g of[-1.6,0,1.6])F.B(S.met,5.5*d+g,1.75,.22,.08,2.6,.06,WHITE)}
 if(W){W.B(S.trim,W.L/2,H253/2,.05,W.L,H253,.1,C('#b9a891'));for(const u of[.5,W.L-.5])W.B(S.trim,u,H253/2,.12,.9,H253,.14,CONC);for(const[u,h]of[[4.6,6.6],[4.6,10.4]]){W.B(S.trim,u,h,.12,2.5,1.9,.06,CONC.map(v=>v*.75));W.B(S.gl,u,h,.16,2.3,1.7,.05,[.2,.19,.17])}W.B(S.met,W.L/2,12.3,.13,W.L-1.8,.12,.08,CONC.map(v=>v*.5))}
 const V=wall('e253');if(V)cladFront(kit,V,{lv:3,h:H253,bay:6,win:[2.2,1.8],color:C('#b3a38f'),frame:CONC.map(v=>v*.75),glass:NIGHT,skip:i=>i===1,joint:2.4,seed:5});
}
/** the white wing with wide windows in frames, a dark canopy over its door; the factory: small upright windows in smooth pinkish plaster, grey stripes on the ground floor */
function wing(kit,wall){
 const{S}=kit,o={lv:3,h:HW,win:[3.4,2.6],panes:3,sill:1.1,color:WING,frame:[.4,.385,.36],glass:NIGHT,foot:C('#8a8178')};
 cladFront(kit,wall('s72'),{...o,bay:4.8,skip:(i,l)=>!l&&i===2,seed:2});cladFront(kit,wall('e72'),{...o,bay:7,win:[2.2,2.2],panes:2,skip:i=>!i,seed:6});
 const F=wall('s91');if(F){cladFront(kit,F,{...o,bay:4.9,skip:(i,l)=>!l&&i===2,seed:4});const u=111.7-97.6;F.B(S.met,u,3.75,1.35,6.6,.26,2.7,DARK);for(const g of[-3,3])F.B(S.met,u+g,1.8,2.5,.12,3.8,.12,DARK);F.B(S.gl,u,1.75,.14,2.9,2.5,.1,NIGHT);for(const g of[-1.45,0,1.45])F.B(S.met,u+g,1.75,.21,.08,2.5,.06,WHITE)}
 const G=wall('sF'),W=wall('wF'),q={lv:4,h:HF,win:[1.05,2.9],panes:1,sill:.7,frame:[.2,.17,.15],glass:NIGHT,color:PINK,foot:C('#4b4e54')};
 if(G){cladFront(kit,G,{...q,bay:2.85,field:(i,l)=>l?null:C('#cfc5bb'),skip:(i,l)=>!l,seed:8});for(let i=0,n=7;i<n;i++){const u=(i+.5)*G.L/n;if(i===3){G.B(S.met,u,1.5,.1,1.8,2.6,.1,DARK);continue}G.B(S.trim,u,2.1,.09,1.15,3.6,.08,C('#565b63'));G.B(S.gl,u,4.6,.09,1.1,1.1,.08,[.16,.15,.12])}}
 if(W){cladFront(kit,W,{...q,bay:3.3,skip:(i,l)=>!l&&i%4>0,seed:9});for(let k=0;k<18;k++){const u=2+k*5.1+h01(k,4)*2,l=1.4+3*h01(k,5);W.B(S.trim,u,HF-.5-l/2,.06,.2+.3*h01(k,6),l,.02,PINK.map(v=>v*.86))}}
 const r=wall('sF');if(r)r.B(S.trim,8.6,HF+1.4,-14,5.4,2.9,7,PINK.map(v=>v*.95));
}
/** shops across Nurmakov: green, then brick red with three round-headed niches, then orange with a red tin porch; a long pale band of signs over them */
function shops(kit,wall){
 const{S}=kit,W=wall('shops');if(!W)return;const u=a=>201.4-a,P=(a0,a1,c)=>W.B(S.trim,u((a0+a1)/2),2.35,.05,a1-a0,4.9,.1,c),SOFT=C('#c6bbaa'),BRICK=C('#8c4d3d'),GRASS=C('#8f9750'),FIRE=C('#b4552e');
 P(187.9,201.4,GRASS);P(181.4,187.9,BRICK);P(173.6,181.4,FIRE);P(156.9,173.6,SOFT);W.B(S.trim,W.L/2,.05,.08,W.L,.9,.16,C('#66605a'));
 W.B(S.met,u(191.3),5.75,.3,20,2.5,.5,C('#b9bcbe'));W.B(S.met,u(191.3),4.46,.32,20.1,.08,.56,C('#7c7f82'));wallText(kit,W,'ЕСІК ДВЕРИ',u(196.4),5.75,.72,RED,{offset:.57});wallText(kit,W,'ДҮКЕН',u(184.6),5.75,.95,C('#8e2340'),{offset:.57});
 W.B(S.trim,u(165.2),6.4,.12,16.5,1.3,.24,SOFT.map(v=>v*.86));
 for(const a of[198,192.2])framedWindow(kit,W,u(a),1.15,2.95,1.5);conditioner(S,W,u(189.2),2.7);W.B(S.met,u(195.1),1.4,.1,1.1,2.1,.1,[.42,.42,.4]);
 for(const a of[186.4,184.6,182.8])archWindow(kit,W,u(a),1.25,2.35,.42,{band:.16,stone:C('#b98a68'),glass:[.1,.07,.05]});
 // the porch
 W.B(S.met,u(179.2),3.5,1.1,5.4,.14,2.2,RED);W.B(S.met,u(179.2),3.86,.75,5.5,.6,1.5,RED.map(v=>v*.8));for(const g of[-2.5,2.5])W.B(S.met,u(179.2)+g,1.65,2.05,.12,3.5,.12,WHITE);W.B(S.gl,u(179.2),1.7,.13,2.6,2.4,.06,[.3,.24,.12]);for(const g of[-1.3,0,1.3])W.B(S.met,u(179.2)+g,1.7,.18,.08,2.4,.06,WHITE);
 for(const a of[170.8,164.9])framedWindow(kit,W,u(a),1.05,2.9,1.9);conditioner(S,W,u(168.4),3.2);
}
/** 223, the old winery: olive plaster, pairs of white pilasters with a narrow niche between them, a white balustrade all along under a high attic, a portal that steps forward */
function winery(kit,wall,place){
 const{S}=kit,F=wall('sV'),a=k=>280.4-k;
 for(const n of['sV','eV','wV']){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,HV/2,.05,W.L,HV,.1,OLIVE);W.B(S.trim,W.L/2,.25,.1,W.L+.1,1.3,.2,C('#87806a'));
  for(const[y,h,d]of[[7.75,.3,.4],[9.6,.24,.36]])W.B(S.trim,W.L/2,y,d/2,W.L+.2,h,d,CREAM);W.B(S.trim,W.L/2,8.7,.11,W.L,1.6,.06,OLIVE.map(v=>v*.62));W.B(S.met,W.L/2,HV+.06,.2,W.L+.5,.16,.6,C('#5d6468'));
  for(let i=0,m=Math.round(W.L/.92);i<m;i++){const big=i%7===0;W.B(S.trim,(i+.5)*W.L/m,8.68,.17,big?.62:.24,1.66,big?.26:.16,CREAM)}
  for(const u of[.35,W.L-.35])W.B(S.trim,u,5.3,.16,.6,10.8,.32,CREAM)}
 if(F){
  // eleven fields; the portal takes the middle ones, so they are not of one width
  const X=[0,6.9,14,21.2,28.4,43.2,49.6,55.8,62,F.L];
  X.forEach((u,i)=>{if(!i||i===X.length-1)return;for(const g of[-.86,.86])F.B(S.trim,u+g,3.9,.18,.52,7.5,.36,CREAM);F.B(S.trim,u,3.9,.08,1.2,7.4,.08,CREAM.map(v=>v*.86));archWindow(kit,F,u,1.7,4.1,.36,{band:.14,bars:1,stone:CREAM,glass:[.12,.11,.09]});F.B(S.trim,u,.55,.24,2.6,.5,.48,CREAM.map(v=>v*.8))});
  // the corners of every field are cut round under the band
  for(let i=0;i+1<X.length;i++){if(i===4)continue;const u0=X[i]+(i?1.2:.7),u1=X[i+1]-(i+2<X.length?1.2:.7);for(const[u,g]of[[u0,1],[u1,-1]])for(const[w,y]of[[.7,7.42],[.42,7.12],[.2,6.75]])F.B(S.trim,u+g*w/2,y,.09,w,.36,.06,CREAM.map(v=>v*.94));if(i!==0&&i!==8)framedWindow(kit,F,(u0+u1)/2+(i%2?.4:-.5),1.1,3.5,1.35,{frame:CREAM})}
  // the portal
  const m=35.8;F.B(S.trim,m,6.2,.35,13,12.6,.7,C('#bfae94'));for(const g of[-6,-3.1,3.1,6]){F.B(S.trim,m+g,5.6,.85,.85,10.4,.5,C('#d3bfae'));F.B(S.trim,m+g,10.9,.9,1.15,.4,.7,CREAM);F.B(S.trim,m+g,.5,.9,1.15,1,.7,CREAM)}F.B(S.trim,m,11.5,.85,13.8,.8,1.5,CREAM);F.B(S.trim,m,12.1,1,14.4,.4,1.9,CREAM.map(v=>v*.9));F.B(S.trim,m,13.1,.3,9.6,1.7,.9,OLIVE);F.B(S.trim,m,14,.3,10,.16,1.1,CREAM);
  for(const g of[-4.55,0,4.55])F.B(S.gl,m+g,7,.74,g?1.3:3.2,3.6,.08,NIGHT);for(const g of[-4.55,4.55])F.B(S.gl,m+g,2.6,.74,1.3,2.4,.08,NIGHT);F.B(S.gl,m,1.85,.76,2.8,2.7,.1,NIGHT);for(const g of[-1.4,0,1.4])F.B(S.met,m+g,1.85,.84,.1,2.7,.08,CREAM);
  F.B(S.trim,m,3.85,1.5,7.4,.35,1.6,CREAM);for(const g of[-3.3,3.3])F.B(S.trim,m+g,1.75,1.95,.4,3.9,.4,CREAM);
  // two steps of the attic near the east end
  F.B(S.trim,F.L-9,HV+.5,-.1,7,.9,.5,OLIVE);F.B(S.trim,F.L-9,HV+1.15,-.1,3.6,.5,.5,OLIVE);
  for(let k=0;k<15;k++){const u=2+k*4.8+h01(k,3)*2;if(Math.abs(u-m)<7.4)continue;const l=.7+1.4*h01(k,4);F.B(S.trim,u,HV-.1-l/2,.105,.2+.3*h01(k,5),l,.02,OLIVE.map(v=>v*.82))}}
 for(const[p,q]of[[211,240.6],[248.8,266.6]])lowWall(place,p,q,10.8,{h:.45,w:.26,step:2.6,color:C('#8b867b')});
}
/** Nurmakov 4 at the crossing: white slabs with three rows of windows to the west, bands of blue glass on the round front; the red-brown block, the tyre shop */
function corner(kit,wall){
 const{S}=kit,W=wall('w4'),SLAB=C('#d2cfc8');
 if(W)cladFront(kit,W,{lv:3,h:H4,bay:3.8,win:[1.7,1.6],sill:1.3,color:SLAB,frame:[.32,.32,.31],glass:NIGHT,foot:C('#716e6a'),joint:1.3,seed:3});
 for(const n of['n0','n1','n2','n3','n4']){const F=wall(n);if(!F)continue;const l=F.L,k=Math.max(3,Math.round(l/1.3));F.B(S.trim,l/2,H4/2,.05,l+.04,H4+.1,.1,SLAB);for(const[y0,y1]of[[5,8],[9.1,12]]){F.B(S.gl,l/2,(y0+y1)/2,.13,l-.02,y1-y0,.1,SKY);for(let i=0;i<=k;i++)F.B(S.met,l*i/k,(y0+y1)/2,.2,.07,y1-y0,.06,[.3,.33,.38]);F.B(S.met,l/2,(y0+y1)/2+.4,.2,l,.07,.06,[.3,.33,.38])}
  F.B(S.gl,l/2,1.95,.13,l-.3,2.9,.1,[.03,.06,.14]);for(let i=0;i<=k;i++)F.B(S.met,l*i/k,1.95,.2,.09,2.9,.06,BLUE);F.B(S.trim,l/2,4.1,.5,l+.3,.85,1,[.5,.51,.52]);if(n==='n2')wallText(kit,F,'ФИТНЕС',l/2,4.1,.5,BLUE,{offset:1.02})}
 const R=wall('red');if(R){R.B(S.trim,R.L/2,4.05,.08,R.L+.2,.2,.3,C('#7d4030'));for(let i=1;i<4;i++)R.B(S.trim,R.L*i/4,2,.03,.03,3.8,.04,C('#7d4030'))}
 const T=wall('tyres');if(T){T.B(S.met,3.7,2.75,.35,6.6,.6,.12,YEL);wallText(kit,T,'ШИНОМОНТАЖ',3.7,2.75,.36,WHITE,{offset:.43});T.B(S.gl,2,1.45,.08,1.9,1.2,.06,NIGHT)}
}
/** the south side: the long grey shop under a high charcoal board, low shops, the red-roofed ones, the wall of 192, the grey three storeys at Aitiev */
function south(kit,wall){
 const{S}=kit,G=wall('grey');
 for(const n of['grey','greyE']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,7.1,.3,W.L+.6,3,.6,CHAR);W.B(S.met,W.L/2,HS+.24,.3,W.L+.7,.1,.7,DARK);for(let y=1;y<5.6;y+=.42)W.B(S.trim,W.L/2,y,.02,W.L,.035,.05,C('#5d5e62'));for(let i=1;i<W.L/3;i++)W.B(S.met,i*3,7.1,.61,.03,2.9,.02,DARK)}
 if(G){for(const[u,w]of[[2.6,1],[6.4,1.9],[11,1.9],[15.4,1],[19.6,1.9],[24,1],[28,1.9]])framedWindow(kit,G,u,3.7,5.1,w,{bars:1});for(const u of[7.6,21.8]){G.B(S.met,u,1.5,.08,2.6,2.8,.12,[.6,.6,.58]);G.B(S.met,u,1.5,.16,.04,2.7,.03,DARK)}for(const u of[4,12.4,27.4])framedWindow(kit,G,u,1,2.5,1.4,{bars:1});
  wallText(kit,G,'АВТОБӨЛШЕКТЕР',9.6,7,1,RED,{offset:.62});wallText(kit,G,'АВТОЗАПЧАСТИ',23.4,7,.86,YEL,{offset:.62})}
 for(const n of['hut','hutW']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,3.2,.45,W.L+1,.9,.9,C('#454142'));if(n==='hut'){framedWindow(kit,W,2,1,2.3,1.5,{bars:1});framedWindow(kit,W,8.2,1,2.3,1.7,{bars:1});}}
 // 192A and 196: red boards along the eaves
 for(const[n,t,k]of[['n192a','ПРОДУКТЫ',.5],['w192a','ТАБИҒИ ТАҒАМ',.42],['n196','ЖЕМІС КӨКӨНІС',.5]]){const W=wall(n);if(!W)continue;const y=n==='n196'?4.5:3.75;W.B(S.met,W.L/2,y,.72,W.L+1.1,.95,.12,RED);W.B(S.met,W.L/2,y-.52,.36,W.L+1.1,.07,.76,C('#6b3a31'));wallText(kit,W,t,W.L/2,y,k,WHITE,{offset:.8});if(n==='w192a'){framedWindow(kit,W,6.4,1,2.4,1.6,{bars:1});W.B(S.met,.4,1.7,.12,.11,3.4,.11,WHITE)}else for(const u of[2,W.L-2])framedWindow(kit,W,u,1.05,2.4,1.2,{bars:1})}
 // 192: a bare wall in fields, a cornice, a cable; the shop at its east end under a dark canopy
 const F=wall('n192');for(const n of['n192','e192']){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,5.05,.14,W.L+.3,.42,.3,C('#a39b90'));W.B(S.trim,W.L/2,4.3,.05,W.L,.1,.1,C('#a39b90'));for(let i=0,m=Math.round(W.L/6);i<=m;i++)W.B(S.trim,Math.max(.25,Math.min(W.L-.25,i*W.L/m)),2.3,.07,.46,4.4,.14,C('#a8a095'));for(let k=0;k<W.L/4;k++){const u=1.2+k*3.9+h01(k,W.L|0);W.B(S.trim,u,3.7-.6*h01(k,3),.06,.16+.26*h01(k,4),1.1+h01(k,5),.02,C('#a29a8e'))}}
 if(F){F.B(S.met,6.3,3.95,1,12.4,.34,2,CHAR);F.B(S.met,6.3,3.74,1,12,.06,1.9,YEL);F.B(S.met,8.2,4.55,1.7,8,.8,.12,GREEN);wallText(kit,F,'ДҮКЕН МАГАЗИН',8.2,4.55,.46,WHITE,{offset:1.78});for(const u of[1.4,5.4])F.B(S.met,u,4.8,1.5,.07,1.7,.07,DARK);F.B(S.met,3.4,5.3,1.5,5.4,.07,.07,DARK);wallText(kit,F,'ТОРТТАР',3.4,5.75,.8,RED,{offset:1.55});for(const u of[2.8,6.5])displayWindow(kit,F,u,2.8,{trade:'food',bottom:.7,top:3})}
 // 194: grey storeys over a glazed shop, a yellow frame, a blue strip under the glass
 for(const n of['n194','w194']){const W=wall(n);if(!W)continue;cladFront(kit,W,{lv:3,h:H194,bay:3.2,win:[1.6,1.7],color:C('#8f9088'),frame:[.4,.4,.38],glass:NIGHT,skip:(i,l)=>!l,joint:1.9,seed:7});W.B(S.gl,W.L/2,2.2,.15,W.L-1.6,2.2,.1,[.09,.085,.08]);W.B(S.met,W.L/2,.75,.16,W.L-1.4,.75,.12,C('#1b62a8'));for(let u=.9;u<W.L-.6;u+=2.1)W.B(S.met,u,2.2,.22,.09,2.2,.06,WHITE);W.B(S.met,W.L/2,3.85,.28,W.L+.1,.95,.36,WHITE);
  if(n==='n194'){W.B(S.met,.45,3.6,.4,.9,7.2,.66,YEL);W.B(S.met,3.6,6.9,.4,7.2,.7,.66,YEL);wallText(kit,W,'ДҮКЕН',7.4,3.85,.62,BLUE,{offset:.48});}}
}
/** signs, lights, fences */
function street(kit,place){
 const{S}=kit,DUSK=C('#4b4e53');
 castFence(kit,at(74.4,-12.9),at(89.4,-12.9),{h:1.6,color:[.03,.032,.035]});castFence(kit,at(94.6,-12.9),at(103.6,-12.9),{h:1.6,color:[.03,.032,.035]});
 tinFence(place,43.4,51.6,-13.4,{h:2,color:DUSK,side:1,seed:2});tinFence(place,268.8,273.6,-18.4,{h:2.1,color:DUSK,side:1,seed:5});
 // the crossing in front of the factory, the lights of Nurmakov
 for(const[a,c,g]of[[128.2,-7.2,1],[121.6,-6.4,-1],[128.2,8.2,1],[119.7,8.4,-1],[150.8,-7.6,1],[136.4,8.4,-1],[276.6,-9.6,1]])roadSign(place(a,c),{h:2.6,w:.72,g});
 roadSign(place(114.6,-8.1),{kind:'parking',h:2.5,g:1});roadSign(place(195.8,-7.4),{kind:'parking',h:2.4,g:1});roadSign(place(264.8,-8.4),{kind:'parking',h:2.5,g:1});roadSign(place(249.4,8.2),{kind:'parking',h:2.5,g:1});roadSign(place(208.3,8.9),{kind:'bus',h:2.6,g:-1});
 const foot=C('#d9a51c');signalPost(place(149.4,-6.9),{side:1,g:1,foot});signalPost(place(129.4,8.1),{side:-1,g:1,foot});signalPost(place(136.6,-7),{side:1,g:1,foot});signalPost(place(138.4,9.4),{side:-1,g:-1,foot});signalPost(place(136,-14.4,90),{side:-1,g:-1,foot});
 // the mast over the lanes before Nurmakov with the names of the streets beside it
 laneMast(place(155.4,8.3),{side:-1,g:1,reach:8.4,lanes:'ssr',h:5.7,cross:false});{const q=place(155.55,4.6);if(q)namesBoard({...q,post(){},rod(){}},[['↑','БАЙЗАҚОВ'],['↔','НҰРМАҚОВ']],{g:1,foot:5.5,w:2.7})}
 // where the ditch of the map ends under ground
 for(const[a,c]of[[-1.15,9.6],[279.2,8.1]]){const q=place(a,c);if(q)q.B(S.trim,0,0,.1,.34,.5,1.5,C('#a7a396'),false)}
}
