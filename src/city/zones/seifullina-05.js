// Seifullina, Abai to Satpaev. KartaView 6211417, 6330713 and 6046249 (2022),
// OSM tile and aerial outlines; no. 546 also in the Satbayev University 2022 campus study, fig. 12.
import {P,O} from './kit.js';
import {C} from './republic-parts.js';
import {renewed} from './opera-kit.js';
import {castFence,fence,kiosk,nine,noStopSign,priceStele,ribbonFront,stalin,streetObjects,walls} from './street-kit.js';

const HYDRO=[-1553,1959],SLAB=[-1460,2208],SLAB_H=29.4;
export const houses=[
 [...HYDRO,stalin({lv:4,h:13.7,kind:4,sd:.46,wall:'#ac634c',plinth:'#716962',shape:0,roof:'#777676',balconies:false,bare:true})],
 [-1485,1993,O('#b29a7a',{lv:1,h:4.2,kind:1,roof:'#904c3e'})],
 // The dormitory walls are obscured; only their roof profiles and the mapped heights are used.
 [-1471,2024,P(3,'#c7c1af',.39,{kind:4,h:10.5,shape:1,roof:'#8f9796',balconies:false})],
 [-1459,2079,P(3,'#bdb9ac',.62,{kind:4,h:10.5,shape:1,roof:'#858e8b',balconies:false})],
 [-1458,2148,P(3,'#bfb5a4',.51,{kind:4,h:10.5,shape:1,roof:'#8a8076',balconies:false})],
 [-1571,2081,P(7,'#b6a18b',.58,{k:12,kind:4,h:23.2,shape:0,roof:'#7b7771',balconies:false})],
 [...SLAB,nine({h:SLAB_H,wall:'#ab9280',plinth:'#70655d',roof:'#716965',balconies:false,shops:2})],
];

// Behind the existing walk, not at the traffic kerb. Leave the stair gap and the apron of 597A open.
const old=[[-1532.7,2040],[-1531.4,2062],[-1529.6,2086],[-1529.1,2093]];
const north=[[-1538,2101],[-1533.8,2102],[-1533.9,2113.9],[-1537.8,2114]];
const south=[[-1536.4,2127.4],[-1533.9,2127.4],[-1532.4,2145],[-1530.6,2166],[-1534,2167]];
export const fences=[fence(old,1,1.35),fence(north,1,3.55),fence(south,1,3.15)];
const narrow=(P,w)=>[...P.map(([x,z])=>[x-w,z]),...P.slice().reverse().map(([x,z])=>[x+w,z])];
export const clear=[narrow(old,.8),narrow(south.slice(1,-1),.8),
 // A tree at the foot of the wall and the small paved apron would cut the access.
 [[-1534,2114.2],[-1528.6,2114.2],[-1527.6,2127],[-1534.4,2127]]];
// Set back from the through walk at the south lip of the driveway (October 2022).
export const things=[kiosk([-1534,2010.5],86)];
export const inlay=[
 [2,[[-1536.8,2006],[-1529.6,2006],[-1528.9,2016],[-1536,2016]]],
 [2,[[-1534.4,2115],[-1522.8,2115],[-1522.2,2126.5],[-1534.4,2126.5]],null,true]
];

// The west facade advances in three sections. Each strip runs from north to south as seen from the road.
const W={slabN:[...SLAB,-1473.1,2185.2,-1469.2,2223.3],slabM:[...SLAB,-1465.8,2223,-1462.2,2257.7],
 slabS:[...SLAB,-1457.9,2257.3,-1454,2294.2],hydroE:[...HYDRO,-1544,1995,-1547.2,1956],
 hydroN:[...HYDRO,-1556.4,1947,-1546.7,1946.2]};
const STONE=C('#d8cfc0'),BASE=C('#706660');
export function draw(kit){
 const {wall}=walls(kit,W),{S}=kit;
 for(const [name,seed,parapet] of [['slabN',17,'#9b806c'],['slabM',28,'#a58c77'],['slabS',51,'#9f826b']]){
  const w=wall(name);if(!w)continue;
  ribbonFront(kit,w,{lv:9,h:SLAB_H,seed,parapet:C(parapet),side:C('#947660'),cell:7.8,out:.78,open:.12});
 }
 renewed(kit,wall,[['hydroE',13.7,1.1,BASE,4,STONE],['hydroN',13.7,1.1,BASE,4,STONE]]);
 for(const [name,bays] of [['hydroE',7],['hydroN',2]]){
  const w=wall(name);if(!w)continue;
  for(let i=0;i<=bays;i++)w.B(S.trim,.34+(w.L-.68)*i/bays,8.35,.04,.48,9,.16,STONE);
 }
 // Straight iron panels on the concrete caps, following the slope on either side of the opening.
 for(const [a,b,h] of [[north[1],north[2],3.55],[south[1],south[3],3.15]]){
  castFence({...kit,y:(x,z)=>kit.y(x,z)+h+.07},a,b,{arc:false,h:.95,step:2.8,color:C('#514e49')});
 }
 // The filling station's tall blue pylon, without a logo or invented prices. Set back from both approaches.
 const place=streetObjects(kit,(x,z)=>[x,z],[.2,.98]);
 noStopSign(place(-1526,2106,7.5),{plate:false});
 priceStele(place(-1514,2221),{h:7,w:1.75,color:C('#2c69a1'),rows:5});
}
