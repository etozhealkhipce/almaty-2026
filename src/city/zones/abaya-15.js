// Zone elif: Abai avenue between Zharokov street and Gagarin avenue, both sides, 365 m. Outlines and addresses: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7083641 (8 April 2023, eastward on the southern half),
// 6330713 (12 November 2022, westward on the northern half), 7187977 (1 May 2023, Gagarin) and 6204841 (8 October 2022, Zharokov); the satellite picture of Esri for roofs, car parks, paths and canopies; brokers' pictures of the
// complex Gagarin 124 (brightrich.kz, kn.kz); the exits of the underground: almaty-metro.narod.ru, 2011, unchanged on the drive of 2023; storeys of Aimanov 124: 2GIS (six and more, three on the map), height by two photographs and its shadow.
// Written by a = metres west of Zharokov along the southern half of the road and b = metres north of it: at(a, b). Kerbs: south near b = -7.8, the lawn between the halves from 5.5 to 29.6, north near 43.
// On no picture from the ground: the yard sides, the ground floor of 141 behind the firs, the exit on the lane Aimanov, the inside of the stairs. They are kept plain. The names on the boards are general words.
import {C,r2,PALE,DARK,tools} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {fence,door,board,bench,bin,kiosk,walls,awning,showcase,displayWindow,sign,shopSigns,streetObjects,roadPaint,roadSign,noStopSign,lightPoster,roadFrame,hungSignal,pipeRail,ribbonFront,metroShell,glassVault,archCanopy} from './street-kit.js';
const O=[-4362,2182],LEN=Math.hypot(363,34),U=[-363/LEN,34/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),disc=(a,b,r,n=14)=>Array.from({length:n},(_,i)=>at(a+Math.cos(i*Math.PI*2/n)*r,b+Math.sin(i*Math.PI*2/n)*r));
const HEAD=k=>(Math.atan2(k*N[0],-k*N[1])*180/Math.PI+360)%360,NORTH=HEAD(1),SOUTH=HEAD(-1),EAST=84.7,WEST=264.7;

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:4,lv:1,shape:0,...o}),poly=(P,o)=>({ring:line(...P).flat(),kind:1,lv:1,shape:0,...o});
const FLATS={kind:3,k:12,balconies:false,shape:0,roof:'#6f6d68'},TOWER={kind:3,k:11,sd:.8,wall:'#4f463f',balconies:false,shape:0,roof:'#a8a193'};
export const houses=[
 // north: nine storeys at Zharokov and its wing, the slab of seven storeys that runs to Gagarin with a passage to the yard, the end walls along Gagarin
 [...at(48,78),{...FLATS,lv:9,sd:.4,wall:'#8d7965',h:29.4}],[...at(21,101),{...FLATS,lv:5,sd:.6,wall:'#9a8a77',h:16.9,balconies:true}],
 [...at(149,79),{...FLATS,lv:7,sd:.4,wall:'#8a735c',h:23.2,shops:1}],[...at(197.1,79),{...FLATS,lv:7,sd:.4,wall:'#8a735c',h:23.2}],[...at(271,80),{...FLATS,lv:7,sd:.4,wall:'#8a735c',h:23.2}],
 [...at(339,161),{lv:8,kind:3,k:10,sd:.6,wall:'#b6aa97',h:26.3,shape:0,shops:2}],[...at(339,89),{lv:8,kind:3,k:10,sd:.6,wall:'#b6aa97',h:26.3,shape:0}],[...at(339,94),{lv:8,kind:3,k:10,sd:.6,wall:'#b6aa97',h:26.3,shape:0}],
 // south: what the map takes for houses are exits of the underground and their vents; the office at Aimanov is built again below in its two parts
 ...[[264,-22],[222,-60],[238.6,-51.3],[140,-78]].map(p=>[...at(...p),{gone:true}]),
 // the complex at Gagarin: four towers of brown panels between cream piers, a low block of glass, the plain office behind them
 [...at(221,-93),{...TOWER,lv:16,h:51.5}],[...at(206,-126),{...TOWER,lv:14,h:45.2}],[...at(312,-94),{...TOWER,lv:16,h:51.5}],[...at(328,-126),{...TOWER,lv:14,h:45.2}],[...at(268,-97),{lv:4,kind:4,k:5,sd:.5,wall:'#3f6fae',h:13.7,shape:0,roof:'#8f9190'}],
 [...at(158,-125),{lv:4,kind:4,k:12,sd:.4,wall:'#a9a69e',h:14.6,shape:0}]];
const PODIUM=[[14.8,71.7],[14.8,66.8],[19.6,61.4],[27.6,60.3],[29.6,63.7],[70,63.7],[72,61.2],[81,60.4],[81.4,71.9]],HALL141=[[200,73],[200,59.4],[339.4,59.4],[339.4,73.8]],CORNER=[[339.5,73.8],[339.5,58],[357.4,58],[357.4,86.6],[345.8,86.6],[343.4,85],[343.4,74]];
export const build=[
 // the flat-roofed shops under the nine storeys, the blind brick tower of stairs at its end, a small yellow shop
 poly(PODIUM,{h:4.5,k:3,sd:.4,wall:'#8b7f6e',roof:'#a3947f'}),vol(80.9,90,66.4,84,{h:12.3,lv:4,k:12,sd:.3,wall:'#5c4336',roof:'#8b8578',blind:()=>true}),vol(84.2,89.8,60.4,66.1,{h:3.5,kind:1,k:3,sd:.4,wall:'#c39b3c',roof:'#8b4c3b'}),
 // shops put before the first floor of 141, its trading hall with the round canopies, the pharmacy on the corner
 vol(110.6,124,69.4,72.9,{h:4.1,kind:1,k:3,sd:.4,wall:'#a49a8a',roof:'#8f8d86'}),vol(171.4,188.6,69.8,73.1,{h:4,kind:1,k:3,sd:.6,wall:'#8d8578',roof:'#a5a29a'}),
 poly(HALL141,{h:5.2,k:3,sd:.4,wall:'#8f7b61',roof:'#6b6e68'}),poly(CORNER,{h:7.2,lv:2,k:3,sd:.6,wall:'#b7a283',roof:'#77756d'}),
 // Aimanov 124: a tower and a low block, both of blue glass in a dark grid
 vol(104.4,129.4,-96.9,-59.9,{h:34,lv:8,k:5,sd:.5,wall:'#37599a',roof:'#8c9696',far:{k:5,lv:8,h:34,wall:'#37599a'}}),vol(129.6,175,-94,-60,{h:15.5,lv:3,k:5,sd:.5,wall:'#37599a',roof:'#929c9c'}),
 // huts over the vents of the station, faced with pinkish stone
 vol(50,53.4,-28.4,-23.2,{h:2.7,k:15,sd:.2,wall:'#a48d7c',roof:'#8b8a83'}),vol(52.6,57.4,-60.4,-54.4,{h:3,k:15,sd:.2,wall:'#a48d7c',roof:'#8b8a83'}),vol(26,28.8,-56.8,-53,{h:2.5,k:15,sd:.2,wall:'#a48d7c',roof:'#8b8a83'}),vol(235.4,241.8,-54.2,-48.3,{h:2.9,k:15,sd:.2,wall:'#a48d7c',roof:'#8b8a83'})];
/** shops where the pictures or the map show them */
export const fronts=[door(at(35,63.7),5),door(at(50,63.7),1),door(at(63,63.7),0),door(at(76.4,60.8),13),door(at(87,60.4),3),door(at(114,69.4),4),door(at(121,69.4),0),door(at(134,73),11),door(at(147,73),17),door(at(176,69.8),66),door(at(184,69.8),13),
 door(at(221,59.4),7),door(at(261,59.4),32),door(at(311,59.4),28),door(at(349,58),4),door(at(142,-60),2),door(at(163,-60),41),door(at(270,-79.2),17)];

// ---------------------------------------------------------------- the ground
/** slanting car parks at the northern kerb, a small one before the shops of 141, the row behind the park of the station */
export const wide=[strip(82.6,104.4,42,49.4),strip(150.8,177.4,42,49.4),strip(201,246,42,49.4),strip(248.6,290.2,42,49.4),strip(292.8,338.8,42,49.4),strip(16,88,-73,-66.8)];
const GRASS=(a0,a1,b0,b1,s=42)=>{const n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n;return Array.from({length:n},(_,i)=>[0,strip(a0+i*d,a0+(i+1)*d,b0,b1),null,true])},PAVE=(a0,a1,b0,b1,s=42)=>GRASS(a0,a1,b0,b1,s).map(([,r])=>[2,r,null,true]);
export const inlay=[
 // the middle: one walk, not three, no ditches; round places with benches and a longer one near Zharokov
 ...GRASS(16.4,343,5.2,17.4),...GRASS(16.4,343,20.4,30.4),[2,strip(48,70,12.4,17.8)],[2,disc(94.6,17.6,4.2)],[2,disc(200,18.8,3.6)],[2,disc(259.4,17,5)],
 // north: the square over the stairs at Zharokov, the platform of the stop, the walk along the car parks, all of it paved to the walls
 ...PAVE(14.6,82.4,42.6,64.4),...PAVE(82.4,104.6,49.6,64.6),...PAVE(104.4,151,42.6,54),...PAVE(177.2,193.4,42.6,50),...PAVE(199,201.2,42.6,53.6),...PAVE(150.6,194,49.6,54),...PAVE(104.6,193.6,53.8,73.2),...PAVE(200.2,357,49.8,53.6),...PAVE(338.6,360.4,42.6,50),...[221,261,311].flatMap(a=>PAVE(a-5.4,a+5.4,53.4,60)),...PAVE(340,357,53.4,58.2),
 // beds in the paving
 ...[[21.6,31,44.4,47.6],[69.6,81.4,44.4,46.6],[105.4,109.4,44.4,48.8],[141.4,150.4,44.2,49.6],[178,192,44.2,49.8],[103.6,109.4,54.6,59.4],[125.6,131,54.4,58.4],[152.6,168.6,53.9,59.4],[172,187.6,54.2,60],[246.2,248.4,43.4,49.8],[290.4,292.6,43.4,49.8],[339.2,345.4,44.2,49.6]].map(r=>[0,strip(...r),null,true]),
 // south: grass behind the kerb and one walk to the lane Aimanov, a paved strip at the kerb beyond it; no ditch
 ...GRASS(16.6,92.8,-12.4,-7.4),...GRASS(102.6,181.6,-12.8,-7.4),...PAVE(191.6,341,-10,-7.4),...GRASS(191.6,264,-13.4,-9.9),...GRASS(281,341,-13.4,-9.9),
 // where the map draws the stairs of the station as paths there is a lawn; the forecourts of the four exits
 ...GRASS(16,93,-29.4,-15.2),...GRASS(74.6,91.4,-36.6,-32.2),...GRASS(74.6,90.6,-46,-41.4),...GRASS(224.4,233,-38.4,-32.8),...GRASS(224.4,233,-47.6,-41.2),...GRASS(229.6,246,-63,-59),...GRASS(245.6,257.6,-23.8,-20),
 [2,strip(12,18,-28.6,-14.6),null,true],[2,strip(81.6,93.4,-26.4,-14.6),null,true],[2,strip(273,281,-27,-14.6),null,true],[2,strip(206,214,-65.4,-56.2),null,true],[2,strip(231.4,242,-21.8,-15.6),null,true]];
/** posts that carry a lamp and the wires of the trolley buses */
const SOUTHERN=[[19,-8.8],[38.2,-8.7],[62,-8.8],[83,-8.7],[105.6,-8.8],[127,-8.8],[145.2,-8.9],[169.8,-8.8],[193.4,-10.8],[219,-10.8],[247,-10.7],[285.2,-10.8],[310.4,-10.8],[334.6,-10.7]],NORTHERN=[[17.6,45.6],[41,45],[67,45.2],[107.4,45],[128.4,45],[149.2,45.2],[179,45.2],[201.6,50.3],[224,50.2],[247.3,45],[270,50.2],[291.5,45],[316,50.2],[341.2,45.2]];
const POST=[...SOUTHERN,...NORTHERN],small=(a,b,r=1.7)=>strip(a-r,a+r,b-r,b+r);
export const lamps=POST.map(([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]});
export const clear=[...Array.from({length:8},(_,i)=>strip(15.6+i*41,15.6+(i+1)*41+.1,5.6,30)),...[8,57,106,155].map(a=>strip(a,a+49.1,42.6,72)),...[201,249,297].map(a=>strip(a,a+48.1,42.6,73.6)),...Array.from({length:8},(_,i)=>strip(15.6+i*41,15.6+(i+1)*41+.1,-14.4,-6)),
 strip(14,92,-30,-14),strip(100,180,-58,-42),strip(228,284,-28,-14),strip(204,246,-67,-46)];
/** no rails at these crossings on any picture */
export const noRails=[[-4738,2110,-4350,2235]];

// ---------------------------------------------------------------- trees: old elms and oaks in uneven rows between the halves, elms at the southern kerb, firs before the trading hall
const S='street',E='elm',K='oak',B='birch',h1=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
const FREE=[[59,15,12.4],[94.6,17.6,5.4],[200,18.8,4.8],[259.4,17,6.2]],row=(b,a0,a1,step,seed)=>{const o=[];let a=a0+h1(seed,1)*4,i=0;while(a<a1){const q=h1(i,seed),w=h1(i,seed+9),B1=b+(h1(i,seed+5)-.5)*2.2;if(q>.13&&!FREE.some(f=>Math.hypot(f[0]-a,f[1]-B1)<f[2]))o.push([a,B1,w<.2?8.5+w*14:11.6+w*5.4,q<.6?S:q<.8?E:q<.95?K:B]);a+=step*(.68+.8*h1(i,seed+3));i++}return o};
const TREES=[...row(8.4,25,342,8.6,1),...row(12.2,20,342,11,2),...row(15.4,26,340,17,3),...row(23.2,18,342,10.4,4),...row(27.2,19,342,8.8,5),
 // north: the square, the beds at the car parks, the lawn before 141
 [24.4,46,12.4,S],[29.2,45.8,8.8,E],[73.4,45.6,13.2,S],[79.8,45.4,10.4,E],[106.6,57.2,8.2,2],[143.6,46.4,10.8,E],[147,48,12.9,S],[128.2,56.4,9.2,2],[154.6,56.8,11.8,E],[160.8,57.6,12.6,S],[166.2,55.8,9.4,E],[181.6,46.8,12.2,S],[186.4,47.8,11.1,E],[190.4,56.8,8.4,2],[343.4,46.4,9.8,E],[351.6,54.8,12.6,S],[346.2,55.2,10.6,E],
 ...[203.6,208.4,211.8,229,233.6,240.2,244.8,249.4,253.6,268.8,273.2,279.6,284.2,288.6,293.4,299.2,303.4,319.4,324,328.8,335.2].map((a,i)=>[a,56.4+(h1(i,21)-.5)*1.5,4.4+h1(i,22)*3.4,i%5===3?2:3]),
 // south: leaning elms behind the kerb
 [28.6,-10.4,6.4,E],[73.8,-10.6,7.2,E],[103.8,-10.6,14.2,S],[108.8,-10.8,14.6,S],[114.2,-10.4,12.8,S],[122.6,-11,15.4,S],[131.8,-10.6,13.9,E],[136.9,-11.2,15,S],[150.6,-10.8,13.2,S],[156.8,-10.3,15.6,S],[163.4,-11.1,12.4,E],[175.2,-10.7,14.1,S],[179.4,-11.4,11.2,E],
 [196.8,-12,10.4,E],[203.2,-11.8,13.6,S],[211.4,-12.2,14.8,S],[214.8,-11.9,11.9,E],[226.2,-12.1,13.8,S],[233.4,-11.8,12.2,E],[240.8,-12.2,10.6,E],[253.6,-12,14.2,S],[260.4,-11.9,11.4,E],[287.8,-12.1,14.9,S],[295.6,-12,12.6,E],[305.8,-12.1,13.4,S],[317.2,-11.9,15.2,S],[323.6,-12.2,10.8,E],[330.2,-12,13.7,S],[339,-12.1,14.4,S],
 // the park over the station, young firs before the glass office, saplings on the lawn of the complex
 ...[[21,-45.4],[33.4,-48.8],[41.8,-44.6],[46.2,-57.8],[63.6,-46.2],[70.4,-61.4],[36.2,-61.8],[78.8,-52.6],[83.4,-62.2],[60.2,-52.2]].map(([a,b],i)=>[a,b,6.8+h1(i,31)*4.6,[E,S,B,E,K][i%5]]),
 ...[[109.6,-20.8],[116.8,-24.6],[139.2,-19.4],[146.4,-23.8],[151.8,-20.2],[160.2,-25.2],[167.4,-19.8],[171.8,-26],[127.4,-44.2],[156.6,-45.6]].map(([a,b],i)=>[a,b,3.2+h1(i,41)*3,3]),
 ...[[199.6,-25.8],[206.4,-21.4],[218.6,-26.2],[222.4,-19.8],[287.2,-24.8],[296.4,-20.6],[303.8,-26.4],[312.6,-22.2],[321.2,-26.8],[329.4,-20.8],[339.8,-25.4],[298.4,-48.6],[307.2,-56.4],[316.6,-52.2],[327.4,-59.4],[336.2,-48.8],[266.4,-48.2],[273.8,-55.6],[256.2,-57.4],[280.4,-62.2],[204.2,-48.6]].map(([a,b],i)=>[a,b,3.8+h1(i,51)*3,i%4?B:E])];
const BUSH=[[23,45.2,1.2],[30.2,46.6,1],[71.4,45.4,1.3],[142.2,45.6,1.2],[156.8,54.8,1.6],[163.4,58.4,1.3],[174.6,55.8,1.9],[177.4,57.8,1.7],[180.8,56,2.1],[184.6,58.2,1.8],[188.2,46,1.3],[214,57,1.5],[266,56.4,1.6],[317.4,57,1.4],[331.8,56.2,1.7],[35.6,8.6,1.2],[88.4,27.8,1.5],[164.4,9.4,1.3],[243.6,27.2,1.6],[306.8,8.8,1.4],[59,-18.2,1.3],[44.2,-19.4,1.1]].map(p=>[...p,4]);
export const trees=[...TREES,...BUSH].map(([a,b,...o])=>[...at(a,b),+o[0].toFixed(1),...o.slice(1)]);

// ---------------------------------------------------------------- things
/** exits of the underground: [a of the mouth, b, +1 when the stairs go down to the west]; vaults over the stairs of the passage: [middle, side of the way down] */
const SHELLS=[[15.8,-23.6,1],[83,-21.2,-1],[274.2,-22.1,-1],[212.8,-60.6,1]],VAULTS=[[47,1],[67.8,-1]];
export const fences=[...SHELLS.map(([a,b,g])=>fence(line([a,b-4],[a+g*16.4,b-4],[a+g*16.4,b+4],[a,b+4]),5,1.5)),...SHELLS.map(([a,b,g])=>fence(line([a+g*1.7,b-4],[a+g*1.7,b+4]),5,2)),
 ...VAULTS.map(([a,g])=>fence(line([a-g*7,52.4],[a+g*7,52.4],[a+g*7,60],[a-g*7,60]),5,1)),...VAULTS.map(([a,g])=>fence(line([a-g*5.8,52.4],[a-g*5.8,60]),5,1.6)),fence(line([233.4,-19.6],[239.6,-19.6],[239.6,-15.4],[233.4,-15.4],[233.4,-19.6]),5,2)];
export const things=[bench(at(52.4,13.2),NORTH),bench(at(58,13),NORTH,'bench_cast'),bench(at(66.2,13.1),NORTH),bin(at(62.4,13),NORTH),bench(at(93.2,14.6),NORTH),bin(at(96.6,14.4),NORTH),bench(at(199,21.8),SOUTH,'bench_cast'),bench(at(256.4,13.4),NORTH),bench(at(262.2,13.6),NORTH,'bench_cast'),bin(at(259.6,12.8),NORTH,'bin_stone'),
 bench(at(119.4,-15.6),NORTH),bin(at(121.6,-15.7),NORTH),bench(at(154.4,-15.7),NORTH),bin(at(166.4,-15.6),NORTH),bench(at(172.6,-15.8),NORTH,'bench_cast'),bench(at(231.8,-12.4),SOUTH),bin(at(222.6,-16.8),NORTH),bin(at(248.6,-16.8),NORTH),bench(at(294,-29.6),SOUTH),bench(at(335,-29.6),SOUTH),bench(at(299.4,-41.6),NORTH),bench(at(317,-41.8),NORTH,'bench_cast'),bin(at(290.4,-41.6),NORTH),
 bench(at(329.4,-16.8),NORTH),bin(at(326.8,-16.9),NORTH),bench(at(278.6,54.4),SOUTH),bin(at(136.4,52.8),SOUTH),bin(at(170.8,54),SOUTH),bin(at(33.4,48.4),SOUTH,'bin_stone'),bench(at(80.6,52.4),SOUTH),[...at(108.4,62.4),SOUTH,'cabinet'],kiosk(at(277.4,-11.8),NORTH)];
export const boards=[board(at(12.6,53.6),WEST,2,1),board(at(146,45.8),WEST,5,1),board(at(243.4,50.9),WEST,1,1),board(at(343.2,47.9),WEST,3,1),board(at(53.2,-10.8),EAST,4,2),board(at(300.6,-11.6),EAST,6,1),board(at(344.6,-11.6),EAST,0,1)];
const slant=(a,b,t,k)=>{const j=t+Math.sin(a*7.3+b)*.05,c=Math.cos(j)*k,s=Math.sin(j);return[...at(a,b),c*N[0]+s*U[0],c*N[1]+s*U[1]].map(v=>+v.toFixed(3))};
export const cars=[...[85.4,88.6,94.8,98,101.2,153.6,156.8,163.4,166.6,169.8,173.8,204,207.2,213.6,216.8,223.6,226.8,230,236.4,239.8,251.6,254.8,261.4,264.6,267.8,274.2,280.8,284,287.2,295.8,299,302.2,308.8,315.4,318.6,325,328.2,334.8].map(a=>slant(a,46.1,.55,1)),
 // nose to the shops of 141, the row behind the park, two on the forecourt of the pharmacy
 ...[113.2,116.2,122,136.2,139.4,142.4].map(a=>slant(a,63.4,.06,1)),...[18.6,21.4,27,29.8,35.6,41.2,44,49.6,55.4,58.2,66.6,69.6,75.2,80.8,85.6].map((a,i)=>slant(a,-69.6,.04,i%4?1:-1))];
const ink=roadPaint(at),solid=(a0,a1,b0,b1)=>{const o=[],n=Math.ceil((a1-a0)/20),f=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];for(let i=0;i<n;i++)o.push(ink.line(f(i),f(i+1),.16));return o};
export const marks=[...[[34,2.4,5,1.2,.34],[72,-2.2,3.6,2,.3],[116,3.4,6.6,1,.38],[159,-4.2,4.2,1.6,.34],[214,1,7,1,.32],[263,-3.6,3.4,2.2,.36],[318,2.8,5.4,1.3,.33],[46,39.6,6,1.2,.36],[97,35.4,4,1.9,.32],[139,41,3.2,1.4,.36],[208,36.2,7.2,1,.34],[256,39.4,4.6,1.7,.3],[322,34.6,5.8,1.1,.37]].flatMap(p=>ink.patch(...p)),
 ...[[[58,5],[58.6,1.4],[58.1,-2.4],[58.8,-6]],[[134,31],[141,31.6],[148,31.2]],[[232,41.6],[232.8,38],[232.2,34.4],[233,31]],[[291,-6.6],[298,-6.1],[305,-6.7]]].flatMap(ink.crack),
 ...solid(112,172,-4,-4.1),...solid(200,336,-4.1,-4.2),...solid(24,84,39.8,39.8),...solid(112,182,39.7,39.6),...solid(204,336,39.6,39.4)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={nine:onWall([48,78],[80.7,72.2],[15.5,71.9]),nineE:onWall([48,78],[15.5,71.9],[15.5,84.7]),slabE:onWall([149,79],[194.4,73.2],[103.9,72.8]),slabEnd:onWall([149,79],[103.9,72.8],[103.8,84.6]),slabW:onWall([271,80],[343,74.2],[194.4,73.2]),
 pod:onWall([50,67],[70,63.7],[29.6,63.7]),podW:onWall([50,67],[81,60.4],[72,61.2]),podE:onWall([50,67],[27.6,60.3],[19.6,61.4]),stairs:onWall([86,75],[90,66.4],[80.9,66.4]),stairsE:onWall([86,75],[80.9,66.4],[80.9,84]),yellow:onWall([87,63],[89.8,60.4],[84.2,60.4]),
 shopA:onWall([117,71],[124,69.4],[110.6,69.4]),shopB:onWall([180,71.5],[188.6,69.8],[171.4,69.8]),hall:onWall([270,66],[339.4,59.4],[200,59.4]),hallE:onWall([270,66],[200,59.4],[200,73]),drug:onWall([350,66],[357.4,58],[339.5,58]),drugW:onWall([350,66],[357.4,86.6],[357.4,58]),
 blue:onWall([117,-78],[104.4,-59.9],[129.4,-59.9]),blueE:onWall([117,-78],[104.4,-96.9],[104.4,-59.9]),blueW:onWall([117,-78],[129.4,-59.9],[129.4,-96.9]),low:onWall([152,-77],[129.6,-60],[175,-60]),lowW:onWall([152,-77],[175,-60],[175,-94]),glass:onWall([268,-97],[245.2,-79.4],[288.8,-79.1])};
const CREAM=C('#d3c4a2'),STONE=C('#7b7871'),PANEL=C('#75685c'),TAN=C('#b09a78'),INK=C('#242a34'),NAVY=C('#17408c'),RED=[.4,.03,.025],GREEN=[.03,.16,.08],YELLOW=C('#e0a81c'),BLUE=C('#1f63c0'),WALLW=[.68,.67,.63],BRONZE=C('#5e4326'),BLACK=[.03,.031,.034];
/** blue plates with an arrow for every lane, hung in a frame over the road; g: the side of u they are read from */
function plate(q,g,n,h=7.55){if(!q)return;const w=n*.95+.1,r=-g,f=(P,c)=>q.Q(q.S.met,P.map(([a,b])=>[g*.52,a*r,h+b]),[g,0],c);q.B(q.S.met,g*.46,0,h,.07,1.25,w,BLUE,true);
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.95;f([[x-.06,-.45],[x+.06,-.45],[x+.06,.18],[x-.06,.18]],WALLW);f([[x-.2,.16],[x+.2,.16],[x,.48],[x,.48]],WALLW)}}
/** a tower of the complex: strips of blue glass from the stone foot to the roof, cream piers at the corners, a cream rim */
function living(kit,a,b,h){const{house,ring,faces}=tools(kit),p=at(a,b),H=house(...p),{trim,gl}=kit.S;if(!H)return;ring(H,trim,7.6,8.5,.3,STONE);ring(H,trim,h-.7,h+.7,.34,CREAM);
 for(const W of faces(...p,1.4,()=>true)){if(W.L<3.6){W.B(trim,W.L/2,(h+8)/2,.05,W.L,h-9,.12,CREAM);continue}for(const u of[.45,W.L-.45])W.B(trim,u,(h+8)/2,.09,.9,h-9,.2,CREAM);
  const n=Math.max(1,Math.round((W.L-2)/6.6)),d=(W.L-2)/n;for(let i=0;i<n;i++){const u=1+(i+.5)*d,w=Math.min(3.4,d*.55);W.G(u-w/2,u+w/2,8.8,h-1,[.055,.14,.32],.14);for(const g of[-1,1])W.B(trim,u+g*w/2,(h+8)/2,.1,.14,h-9.6,.2,INK)}}}
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- north: ribbons of loggias on both slabs, a rail along the roof of the long one
 ribbonFront(kit,wall('nine'),{lv:9,h:29.4,seed:3,open:.24});for(const[k,s]of[['slabE',11],['slabW',23]])ribbonFront(kit,wall(k),{lv:7,h:23.2,seed:s,open:.13,parapet:C('#7a6856'),side:C('#9a8468')});
 for(const k of['slabE','slabW']){const W=wall(k);if(W){for(const y of[24.4,25.2])W.B(M.met,W.L/2,y,-.3,W.L-1,.07,.07,[.09,.085,.08]);for(let u=.5;u<W.L;u+=4.4)W.B(M.met,u,24.2,-.3,.08,2.1,.08,[.09,.085,.08])}}
 {const W=wall('nineE');if(W){for(const h of[7.2,13.5,19.8,26.1])W.B(M.trim,W.L/2,h,.04,W.L,.08,.08,PANEL);W.B(M.trim,W.L/2,29.2,.15,W.L+.2,.5,.3,PANEL)}const e=wall('slabEnd');if(e){e.B(M.trim,1.6,13.4,.06,3.2,19,.12,TAN);for(let j=1;j<7;j++){e.B(M.trim,7.2,1.1+j*3.17,.3,5.4,1.1,.6,PANEL);e.B(M.gl,7.2,2.55+j*3.17,.24,5.2,1.7,.44,[.1,.12,.14])}}}
 // the flat roof over the shops at Zharokov: a pale parapet, glass under it
 for(const[k,D]of[['pod',[[2.2,3,'food'],[13.5,5.4,'showcase'],[27.5,6,'food'],[38.6,2.4,'showcase']]],['podW',[[1.4,2,'food']]],['podE',[[4,5,'showcase']]]]){const W=wall(k);if(!W)continue;W.B(M.trim,W.L/2,4.3,.35,W.L+.5,1,.7,C('#b8a888'));for(const[u,w,t]of D)displayWindow(kit,W,u,w,{trade:t});for(let u=.2;u<W.L;u+=5.05)W.B(M.trim,u,1.9,.12,.4,3.9,.24,C('#9d8f78'))}
 {const W=wall('pod');if(W){sign(kit,W,9,4,4.35,{text:'БАНК',color:GREEN,height:.75,offset:.8,depth:.12});sign(kit,W,31,4.4,4.35,{text:'Алма кафе',color:RED,height:.75,offset:.8,depth:.12})}}
 // the tower of stairs: brick with one slit of glass to the east, a pale side with three windows to the avenue
 {const W=wall('stairs');if(W){W.B(M.trim,W.L/2,6.4,.05,W.L,12,.1,C('#b99f77'));for(const h of[5.4,8.2,11])W.B(M.gl,W.L*.62,h,.12,1.1,1.5,.06,[.08,.1,.12])}const e=wall('stairsE');if(e){e.B(M.gl,3.2,7.8,.06,.9,8.4,.08,[.07,.08,.09]);e.B(M.trim,e.L/2,12.2,.12,e.L+.2,.35,.26,C('#6d5445'))}}
 {const W=wall('yellow');if(W){W.B(M.met,W.L/2,3.3,.3,W.L+.5,.5,.6,YELLOW)}}
 // shops on the first floor of 141
 {const W=wall('shopA');if(W){W.B(M.met,W.L/2,3.85,.12,W.L+.1,.4,.24,GREEN);displayWindow(kit,W,6.5,2.2,{trade:'food'})}
  const w=wall('shopB');if(w){w.B(M.met,w.L/2,3.75,.12,w.L+.1,.4,.24,NAVY);displayWindow(kit,w,8.6,3,{trade:'showcase'})}
  const e=wall('slabE');if(e){shopSigns(kit,wall,[['slabE',25,44.4,3.5,0,NAVY,RED,BLACK],['slabE',50.6,57.4,3.5,0,NAVY],['slabE',84,90,3.5,0,RED]]);for(const u of[28,33.6,39.6,43.4,50.4,56])showcase(kit,e,u,2.8,{bottom:.6,top:2.7});awning(kit,e,46.8,4.6,2.9,1.2,[.25,.03,.03])}}
 // the trading hall: a tan cornice on piers, three round canopies
 {const W=wall('hall');if(W){W.B(M.trim,W.L/2,4.6,.4,W.L+.6,1.2,.8,TAN);W.B(M.trim,W.L/2,5.28,.45,W.L+.8,.16,1,C('#8d7a5e'));for(let i=0;i<=24;i++){const u=.4+i*(W.L-.8)/24;W.B(M.trim,u,1.9,.25,.55,4.2,.5,TAN)}for(let i=0;i<24;i++){const u=.4+(i+.5)*(W.L-.8)/24;if(![28.4,78.4,118.4].some(c=>Math.abs(u-c)<4.6))showcase(kit,W,u,4.6,{bottom:.7,top:3.9,depth:.08,color:[.06,.075,.085]})}}
  const e=wall('hallE');if(e)e.B(M.trim,e.L/2,4.6,.2,e.L,1.2,.4,TAN);for(const[a,w]of[[221,null],[261,'САУДА ҮЙІ'],[311,'САУДА ҮЙІ']])archCanopy(place(a,57),{word:w})}
 {const W=wall('drug');if(W){sign(kit,W,W.L/2,14,6.6,{text:'ДӘРІХАНА • АПТЕКА',color:NAVY,height:1.5,offset:.35,depth:.3});W.B(M.trim,W.L/2,5.6,.08,W.L,.2,.16,C('#8b7a60'));for(const u of[3,14.6])displayWindow(kit,W,u,3.4,{trade:'showcase'})}
  const w=wall('drugW');if(w){shopSigns(kit,wall,[['drugW',1,27,4.3,0,YELLOW,NAVY,NAVY,YELLOW]]);for(const u of[4,11,18,25])displayWindow(kit,w,u,4.4,{trade:'food',top:3.4})}}
 // ---- over the stairs of the passage: two vaults, a white rail between them and the kerb
 for(const[a,g]of VAULTS)glassVault(place(a,56.2,g>0?0:180));for(const[a,l]of[[34.4,9],[57.4,5.4],[79,6]])pipeRail(place(a,51.4),l,[WALLW,PALE],.95);
 // ---- exits of the underground, a cube of bronze glass over the lift
 for(const[a,b,g]of SHELLS)metroShell(place(a,b,g>0?0:180));
 {const q=place(236.5,-17.5);if(q){q.B(M.trim,0,0,.15,6.4,.7,4.4,C('#8d6a55'),false);for(const e of[-1,1])q.B(M.trim,e*3.5,0,.1,.7,.34,2.4,C('#9b8474'),false);for(const[k,l,w]of[[[0,-1],5.6,3.6],[[0,1],5.6,3.6],[[-1,0],3.6,5.6],[[1,0],3.6,5.6]])for(let i=0;i<3;i++)for(const h of[.5,2.6]){const t=j=>-l/2+j*l/3,P=(s,y)=>k[0]?[k[0]*w/2,s,y]:[s,k[1]*w/2,y],z=.8+.12*((i*5+h*3|0)%4);q.Q(M.gl,[P(t(i),h),P(t(i+1),h),P(t(i+1),h+2.1),P(t(i),h+2.1)],[...k,0],[.2*z,.11*z,.04*z])}
  for(const u of[-2.8,-.93,.93,2.8])for(const v of[-1.8,1.8])q.B(M.met,u,v,2.6,.12,4.3,.12,BRONZE);for(const h of[2.6,4.7])for(const v of[-1.8,1.8])q.B(M.met,0,v,h,5.7,.14,.14,BRONZE);for(const h of[2.6,4.7])for(const u of[-2.8,2.8])q.B(M.met,u,0,h,.14,.14,3.7,BRONZE);q.B(M.met,0,0,4.85,6.2,.18,4.2,C('#4b3a28'),true)}}
 // ---- the office at Aimanov: dark bands and piers over blue glass
 for(const k of['blue','blueE','blueW']){const W=wall(k),t=k==='blueW'?15.6:.2;if(!W)continue;W.B(M.met,W.L/2,32.6,.25,W.L+.5,2.9,.5,INK);W.B(M.met,W.L/2,30,.08,W.L,.3,.16,INK);const n=Math.round(W.L/8);for(let i=0;i<=n;i++)W.B(M.met,Math.min(W.L-.5,Math.max(.5,i*W.L/n)),(31+t)/2,.16,1,31-t,.32,INK)}
 for(const k of['low','lowW']){const W=wall(k);if(!W)continue;W.B(M.met,W.L/2,14.1,.3,W.L+.6,2.9,.6,INK);W.B(M.met,W.L/2,8.6,.22,W.L,1.5,.44,INK);const n=Math.round(W.L/7.4);for(let i=0;i<=n;i++)W.B(M.met,Math.min(W.L-.5,Math.max(.5,i*W.L/n)),6.4,.26,1,12.8,.52,INK);W.B(M.trim,W.L/2,.3,.08,W.L,1,.16,STONE)}
 // ---- the complex and its block of glass with a dark screen
 for(const[a,b,h]of[[221,-93,51.5],[206,-126,45.2],[312,-94,51.5],[328,-126,45.2]])living(kit,a,b,h);
 {const W=wall('glass');if(W){W.B(M.met,16.4,8.4,.2,15.6,8.6,.32,[.035,.036,.042]);for(let i=1;i<6;i++)W.B(M.met,16.4,4.1+i*1.43,.37,15.6,.04,.02,[.075,.078,.085]);for(let i=1;i<10;i++)W.B(M.met,8.6+i*1.56,8.4,.37,.04,8.6,.02,[.075,.078,.085]);W.B(M.met,W.L/2,13.5,.12,W.L+.2,.4,.24,INK);W.B(M.trim,W.L/2,.35,.12,W.L,1.1,.24,STONE);sign(kit,W,34,7,4.4,{text:'СУПЕРМАРКЕТ',color:RED,height:1})}}
 // ---- frames with signs and lights before both crossings, the grey one on Gagarin
 roadFrame(kit,at(21.4,-8.9),at(21.4,6.9));roadFrame(kit,at(343.9,28.6),at(343.9,45.4));roadFrame(kit,at(354.4,-19.6),at(367.4,-19.6),{legs:PALE,foot:PALE,bays:11});
 for(const[b,n]of[[3.4,2],[-1.4,2],[-5.4,1]])plate(place(21.4,b),1,n);hungSignal(place(21.4,1),6.4,1);for(const[b,n]of[[32.6,2],[39.4,2]])plate(place(343.9,b),-1,n);hungSignal(place(343.9,36),6.4,-1);
 // ---- wires of the trolley buses on the lamp posts of both sides
 for(const[L,g]of[[SOUTHERN,1],[NORTHERN,-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,g>0?1-b:b-38]),g*N[0],g*N[1],{band:.2});
 // ---- signs, light boxes
 for(const a of[106.2,152,202])roadSign(place(a,50.2),{kind:'parking',g:-1});roadSign(place(112,45),{kind:'bus',g:-1});roadSign(place(283.4,-8.6),{kind:'bus',g:1});roadSign(place(99.6,-15.8),{g:1});noStopSign(place(248.4,-10.9));
 for(const[a,b]of[[338.4,-10.8],[192.6,46.6]])lightPoster(place(a,b,90),{word:'КОНЦЕРТ'});
}
