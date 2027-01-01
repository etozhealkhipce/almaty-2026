// Karasai Batyr, park to Masanchi. The city and Informburo (Oct–Nov 2026) show the renewed walk and the ochre house at 500 Seifullin.
// OpenStreetMap and Esri World Imagery give the first row and drives; most facades west of Seifullin have no dated street view.
// Keep the mapped roads, crossings and kindergarten fence. KartaView 6204873 (2022), 7380169 (2023) show the junctions before renewal.
import {stalin,five,modern,bench,bin,streetLamp} from './street-kit.js';
import {O} from './kit.js';
import {C,r2} from './republic-parts.js';
import {hash} from '../series.js';

// Metres west and north of the chord from the park to Masanchi.
const LEN=Math.hypot(472,45),U=[-472/LEN,45/LEN];
const at=(a,b)=>r2([-1435+U[0]*a-U[1]*b,896+U[1]*a+U[0]*b]);
const ring=P=>P.map(([a,b])=>at(a,b));
const box=(a0,a1,b0,b1)=>ring([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const low=(wall,roof,sd,options)=>O(wall,{roof,sd,balconies:false,...options});
const office=(lv,h,wall,roof,shape,plinth,sd)=>({kind:4,k:12,lv,h,wall,roof,shape,plinth:C(plinth),sd,balconies:false});

export const houses=[
 // The Maulenov corner; number 96 on the park side is shared with the previous piece.
 [...at(35,-40),low('#aea491','#777d79',.37,{kind:4})],
 [...at(26.4,-2.8),low('#9b9d91','#737774',.49,{kind:4,k:4,lv:1,h:2.9,shape:0})],
 [...at(67,66),stalin({wall:'#d0bb92',plinth:'#7c7568',roof:'#a4aaa8',shape:2,sd:.48,h:13.7})],
 // 500 Seifullin / 79 Karasai Batyr: brick under ochre render; retain the mapped shops.
 [...at(116,22),stalin({wall:'#cf995d',plinth:'#80564b',roof:'#abafaa',sd:.69,h:14.1})],
 [...at(165.1,33),office(1,4.2,'#a88a71','#888780',0,'#6d6055',.45)],
 // 502: flat roof and office glazing, without residential balcony stacks or generated shops.
 [...at(108,-36),modern({kind:4,lv:9,h:29.4,k:12,shape:0,wall:'#b8a797',plinth:'#786d65',roof:'#a3a39d',sd:.61,shops:0,balconies:false})],
 [...at(136,-6),office(2,7.4,'#aea99d','#92938e',0,'#77716b',.36)],
 // West of Seifullin: old corner wing, long five-storey building and its low flat-roofed wing.
 [...at(226,24),stalin({kind:4,lv:3,h:10.5,wall:'#c3ae93',plinth:'#786b61',roof:'#90695b',sd:.39,balconies:false})],
 [...at(274,26),five('plaster',{kind:4,h:16.9,wall:'#bdb5a3',plinth:'#80776d',roof:'#afb7b4',shape:2,sd:.62,balconies:false})],
 [...at(317,25),office(2,7.4,'#929998','#656e70',0,'#606562',.56)],
 [...at(273,-30),five('brick',{h:16.9,wall:'#c2ad92',plinth:'#786b60',roof:'#a2acac',shape:1,sd:.33})],
 // Amangeldy to Masanchi: keep the mapped setbacks; no unconfirmed shopfronts.
 [...at(346,-37),low('#aaa496','#777977',.48,{kind:4,shape:0})],
 [...at(375,32),low('#b4ad91','#647c66',.27,{kind:4})],
 [...at(431,31),low('#c2b9a2','#b1b8b2',.54)],
 [...at(453,49),low('#b6af9d','#a9b0ae',.65)],
 [...at(404,-53),low('#bbb39b','#909a97',.73,{kind:8,h:7.4,shape:0})]
];

// Inlay clips to the existing asphalt and ditches instead of drawing a second pavement on top.
const ribbon=P=>ring([...P.map(([a,b,w])=>[a,b-w]),...P.slice().reverse().map(([a,b,w])=>[a,b+w])]);
const PARK=[[23.8,3.83,2.5],[39,3.5,2.3],[54,3.15,2.25],[109,2,2.25],[124,2.32,2.18],
 [150,2.3,2.15],[158,1.05,2.25],[168.7,.8,2.2]];
const WALK=[[191.8,.73,2.1],[196.4,.6,2.55],[247,-.3,2.55],[289,-1.07,2.58],[296.2,-1.2,2.05]];
const NORTH=[[300,8.52,1.05],[318,8.4,1.05],[337,8.3,1.02],[383,8,1.05],[426,7.72,1.04],[461.5,7.48,1.05]];
export const inlay=[
 ...[PARK,WALK,NORTH].map(P=>[2,ribbon(P)]),
 // Connect the mapped doors and shop fronts to the parallel walk through the lawn, not the road.
 ...[[90,3.4,15.55],[114.2,3.85,14.75],[123.1,3.6,14.45],[148.5,3.6,13.65]].map(([a,b0,b1])=>[2,box(a-.82,a+.82,b0,b1)]),
 [2,ring([[306,9.3],[328.8,9.1],[329,14.55],[305.8,15.1]])]
];

// Keep the established canopy; clear only the checked entry gaps and trunk on the new walk.
export const clear=[box(59.7,60.9,.38,1.45),box(113.35,115.05,3.8,14.72),box(147.65,149.35,3.55,13.61)];
const POSTS=[[31.2,6.65],[38,.66],[55.2,6.02],[65.5,5.76],[75.4,-.78],[83,5.4],[94,-.66],
 [108,5.18],[119,-.76],[126,5.23],[136,-.7],[145,5.27],[155,4.23],[164,-2.1],
 [199,4.45],[207.5,-3.5],[217,-3.66],[227,4.04],[238,3.76],[249,-4.23],[262,3.32],[274,-4.65],[284,3.08],[293,-5.08],
 [306,10.38],[351,9.86],[376,-17.35],[389,9.6],[415,-16.2],[429,9.35],[449,-15.47],[457,9.15]];
export const lamps=POSTS.map(([a,b],i)=>streetLamp(at(a,b),i%3===0?1.48:-1.67,0));

const SEATS=[[35.5,5.6,1],[58,1.34,-1],[78,4.51,1],[105,.33,-1],[129,4.14,1],[154,-.4,-1],
 [203.5,3.1,1],[226,-2.88,-1],[249,2.48,1],[270,-3.42,-1],[289,1.65,1],[309,8.95,1],[378,8.14,1],[441,7.8,1]];
export const things=SEATS.flatMap(([a,b,g],i)=>{
 const heading=g>0?175:355;
 return [bench(at(a,b),heading,'bench_cast'),...(i%3===0?[bin(at(a+1.65,b+g*.18),heading)]:[])];
});

// Low shrubs in groups, leaving gaps for desire lines and benches. The new small trees stand
// in the north bed of 500 Seifullin; the shared broadleaf is a proxy for the 2026 planting.
const beds=[[68,88,a=>5.9-(a-68)*.02],[93,103,a=>5.51-(a-93)*.018],
 [117.5,122,()=>5.05],[131,142,()=>5.5],[155.4,158.5,()=>4.6],
 [206,221,a=>4.65-(a-206)*.012],[231,243,a=>4.43-(a-231)*.019],
 [253,263,a=>4.13-(a-253)*.022],[278,289,a=>3.55-(a-278)*.022],
 [227,241,a=>-4.3-(a-227)*.013],[256,266,a=>-4.74-(a-256)*.014]];
const YOUNG=[[104,7.3,6.4],[112,7,5.8],[119,6.7,6.9],[127,6.1,5.5],
 [134,5.8,6.6],[141,5.5,5.9],[153,5.2,5.4],[166,4.5,5.7]];
const close=(P,a,b,d)=>P.some(([x,z])=>Math.hypot(a-x,b-z)<d);
const shrubs=([a0,a1,edge])=>{
 const out=[];
 for(let a=a0;a<a1;a+=1.75+1.25*hash(a,a0,42)){
  const r=hash(a,a1,41),b=edge(a)+(r-.5)*.24;
  if(close(POSTS,a,b,1.25)||close(SEATS,a,b,2.5)||close(YOUNG,a,b,1.5))continue;
  out.push([...at(a,b),.62+.3*r,4]);
 }
 return out;
};
export const trees=[...beds.flatMap(shrubs),...YOUNG.map(([a,b,h])=>[...at(a,b),h,'elm'])];
