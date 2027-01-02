// Zone circus: Zhambyl street between Baitursynov and Muratbaev street and on to the west (x -3600…-1700), the first row.
// Outlines: OpenStreetMap (January 2027); storeys from OpenStreetMap or counted on the photos.
// Looks, only looked at: KartaView sequences 6510489 and 4730361, Zhambyl street (winter).
// Seen: the yellow four-storey house with two tall arched windows in dark surrounds, the glass office,
// the mint house behind a fence, the white seven-storey block over a dark glazed floor, the long yellow houses,
// the tower with teal glazing over a brown podium, five-storey blocks with balconies, small cream houses under
// hip roofs, the stone house with arched windows, the house with a blue mansard, the blue-gabled house,
// the pale house with a teal band over a red-brown ground floor. Sizes of windows and bands are judged by eye.
// Left as the map has them: everything hidden behind the trees. Signs carry no words and no trade marks.
// Not drawn: the passage arch of the yellow house, the fences, the white loggias of the mint house.
import {C} from './republic-parts.js';
import {five,modern,walls,archWindow} from './street-kit.js';

const plain=(lv,h,wall,roof,o={})=>modern({lv,h,wall,roof,kind:3,shape:0,bare:true,balconies:false,shops:0,plinth:'#77736b',...o});
const hip={shape:1};
const flats=(wall,o={})=>five('plaster',{wall,roof:'#77736e',h:16.9,lv:5,balconies:true,shops:0,bare:true,plinth:'#77736b',...o});
export const houses=[
 [-1830,1335,flats('#d6b468',{h:13.6,lv:4,balconies:false,plinth:'#4b4744'})],
 [-1768.89,1274.06,plain(3,10.5,'#d8bb74','#77706a',hip)],
 [-1827.21,1251.82,plain(2,7.4,'#d9c28c','#6b4a38',hip)],
 [-1902.99,1342.02,plain(3,10.5,'#b9bcba','#5f6062',{kind:1})],
 [-1957.29,1299.42,plain(2,7.4,'#a9cbbd','#6f6c66',hip)],
 [-2064.54,1365.99,plain(7,23.2,'#e4e2dc','#77736e',{plinth:'#2c2e30'})],
 [-2219.6,1326.01,plain(3,10.5,'#d6ae55','#7a6a5c',hip)],
 [-2258,1392.41,plain(4,13.6,'#b7d3c0','#77736e')],
 [-2341.63,1332.86,plain(2,7.4,'#b3bcc0','#6f6c68',hip)],
 [-2351.03,1388.63,plain(12,38.9,'#d8d0bd','#77736e',{plinth:'#7a4f3c'})],
 [-2383.7,1392.44,plain(9,29.4,'#d8d0bd','#77736e',{plinth:'#7a4f3c'})],
 [-2407.92,1402.9,plain(12,38.9,'#d8d0bd','#77736e',{plinth:'#7a4f3c'})],
 [-2401.52,1332.46,plain(5,16.9,'#d9ccae','#7c4238')],
 [-2453.54,1409.6,flats('#c6c7c3')],
 [-2517.25,1354.13,flats('#cbb68c')],
 [-2522.7,1403.29,plain(2,7.4,'#ded0a8','#6f6c66',hip)],
 [-2547.85,1412.09,plain(2,7.4,'#ded0a8','#6f6c66',hip)],
 [-2645.26,1360.22,plain(2,8.5,'#d3a95c','#77736e')],
 [-2694.13,1442.27,plain(3,10.5,'#cdb996','#6f6c66')],
 [-2748.56,1363.93,plain(2,7.4,'#d6c7a4','#3d6f9f')],
 [-2943.64,1448.31,plain(2,7.4,'#ddd3b4','#2f5f9a',{shape:2})],
 [-3064.48,1383.63,flats('#b7ae9e',{balconies:false})],
 [-3095.51,1444.12,flats('#bdb6a5')],
 [-3115.49,1406.78,flats('#bab2a2')],
 [-3178.68,1460.65,plain(2,7.4,'#ddcf9f','#6f6c66',hip)],
 [-3207.06,1410.14,plain(5,16.9,'#d5c49c','#77736e',{plinth:'#8a4a3c'})],
 [-3250.53,1418.3,flats('#bcb09a')],
 [-3261.04,1497.88,plain(2,7.4,'#9fc0d4','#6f6c66',hip)]
];

// walls as seen from the street, left end first, after a point inside the house
const WALL={
 yellow:[-1830,1335,-1734,1321.7,-1854.8,1330.7],
 tower:[-2351.03,1388.63,-2333.15,1380.35,-2377.45,1384.65],
 towerMid:[-2383.7,1392.44,-2377.45,1384.65,-2393,1386.1],
 towerWest:[-2407.92,1402.9,-2393.2,1384.05,-2408.85,1385.6],
 red92:[-2401.52,1332.46,-2421,1354.7,-2374.2,1350.25],
 pale122:[-2453.54,1409.6,-2449.1,1389.25,-2498.9,1393.2],
 shop124:[-2522.7,1403.29,-2511.5,1396.7,-2530.3,1396.9],
 stone186:[-2694.13,1442.27,-2689.95,1410.35,-2701.8,1411.4],
 blue211:[-2748.56,1363.93,-2755,1382.2,-2731.75,1378.25],
 amber:[-2645.26,1360.22,-2655.05,1372.75,-2629.35,1371.75],
 pharm153:[-3207.06,1410.14,-3222.55,1426.7,-3190.05,1423.25]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL);
 const DARK=C('#3f3d3d'),CREAM=C('#e4d9bc'),TEAL=C('#3f8f8a'),BROWN=C('#7a4f3c'),RED=C('#8f4038'),WHITE=C('#e6e4dd'),GLASS=[.045,.075,.095],BLUEGL=[.05,.17,.17];
 let W=wall('yellow');
 // two tall arches near the western end in dark grey surrounds over a dark plinth
 if(W){const L=W.L;const V={...W,at:(u,y,o=0)=>W.at(u,y,o+.35),B:(s,u,y,o,...r)=>W.B(s,u,y,o+.35,...r)};for(const u of[L-12,L-5]){W.B(S.trim,u,3.4,.22,5.2,6.8,.24,DARK);archWindow(kit,V,u,.9,4.2,1.7,{stone:CREAM,band:.3});}W.B(S.trim,L/2,13.5,.3,L+.4,.35,.6,CREAM);}
 // the tower: teal glazing in upright bands, a brown podium of two storeys with a canopy
 const tower=(W,h,cols)=>{if(!W)return;const L=W.L;for(const f of cols){W.B(S.gl,L*f,(h+7)/2,.2,2.4,h-8,.26,BLUEGL);for(let y=7;y<h-1;y+=3.15)W.B(S.trim,L*f,y,.36,2.5,.28,.14,TEAL);}W.B(S.trim,L/2,3.4,.35,L+.3,6.8,.6,BROWN);for(let u=2;u<L-1;u+=3.4){W.B(S.gl,u,1.7,.68,2.4,2.8,.04,GLASS);W.B(S.gl,u,5.1,.68,2.4,1.8,.04,GLASS);}W.B(S.met,L/2,3.6,1.1,L+.2,.28,1,DARK);};
 tower(wall('tower'),38.9,[.14,.5,.86]);tower(wall('towerMid'),29.4,[.5]);tower(wall('towerWest'),38.9,[.5]);
 W=wall('red92');
 if(W){const L=W.L;for(let u=3;u<L-1;u+=6.2)W.B(S.trim,u,8.45,.18,1.2,16.9,.22,RED);}
 W=wall('pale122');
 if(W){const L=W.L;W.B(S.trim,L*.5,8.6,.2,2.6,16.4,.25,TEAL);for(let y=3.4;y<16;y+=3.1)W.B(S.gl,L*.5,y,.35,1.6,1.6,.04,GLASS);}
 W=wall('shop124');
 if(W){const L=W.L;W.B(S.met,L/2,3.3,.15,L*.8,.8,.3,C('#a32f2a'));W.B(S.gl,L/2,1.4,.12,L*.7,2.6,.1,GLASS);}
 W=wall('stone186');
 if(W){const L=W.L;for(let u=1.9;u<L-1;u+=2.7)archWindow(kit,W,u,4,7.8,.85,{stone:CREAM,band:.2});W.B(S.trim,L/2,10.4,.3,L+.4,.45,.6,CREAM);}
 W=wall('blue211');
 if(W){const L=W.L;for(let u=2.5;u<L-2;u+=3.6)archWindow(kit,W,u,4.2,5.9,.75,{stone:WHITE,band:.18});W.B(S.met,L/2,8.1,-.4,L+.4,1.5,1,C('#3d6f9f'));}
 W=wall('amber');
 if(W){const L=W.L;archWindow(kit,W,L/2,.7,5.6,2,{stone:CREAM,band:.4,bars:3});}
 W=wall('pharm153');
 if(W){const L=W.L;W.B(S.trim,L/2,1.9,.15,L+.1,3.8,.2,RED);for(const y of[7.3,13.6])W.B(S.trim,L/2,y,.2,L+.1,.9,.25,C('#9cc3c6'));for(let u=2;u<L-1.5;u+=3.2)W.B(S.gl,u,1.6,.27,2,2.4,.04,GLASS);W.B(S.met,L/2,3.5,.55,L*.6,.35,.8,WHITE);}
}
