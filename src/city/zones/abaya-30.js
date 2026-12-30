// Abai west of Momyshuly. KartaView 5948905 (Aug 2022), 7627673 (Aug 2023),
// OSM outlines and Esri imagery (after the work on Sadvakasova 160). a west, b towards Zhetysu.
import {C,r2} from './republic-parts.js';
import {five,nine,fence,bench,bin,streetLamp,streetObjects,metroPavilion,noStopSign,roadPaint} from './street-kit.js';
const L=Math.hypot(292,85),U=[-292/L,85/L],N=[-U[1],U[0]];
const at=(a,b)=>r2([-9228+a*U[0]+b*N[0],4656+a*U[1]+b*N[1]]);
const line=(...p)=>p.map(q=>at(...q)),strip=(a,c,b,d)=>line([a,b],[c,b],[c,d],[a,d]);
// The two eastern stairs are at right angles. The western pair both rise to the west.
const stairs=[[56,26,18,8,0],[24.5,-42,18,7,90],[217,23,16,7.6,0],[218,-20.5,20,8.5,0]];
const lift={lv:1,h:3.85,k:5,kind:4,sd:.35,wall:'#729da6',shape:0,roof:'#93aeb0',bare:true};
const home=(lv,wall,roof,shape=1)=>({lv,h:lv*3.1+1,kind:5,k:13,sd:.35,wall,roof,shape});
export const houses=[
 ...stairs.map(([a,b])=>[...at(a,b),{gone:true,pass:true}]),
 ...[[34,-23],[186,-20],[186,28]].map(p=>[...at(...p),lift]),
 [...at(46,80),nine({wall:'#b57560',h:29.3,sd:.67,plinth:'#835f56',shape:0,roof:'#847469',shops:2})],
 [...at(44,57),{lv:2,kind:1,k:3,sd:.3,h:7.3,wall:'#99888a',shape:1,roof:'#919b99'}],
 [...at(89,60),five('brick',{wall:'#d1b695',sd:.22,plinth:'#857568',h:16.8,shape:0,roof:'#777872'})],
 [...at(158,58),five('brick',{wall:'#c7a987',sd:.29,plinth:'#77695e',h:16.6,shape:0,roof:'#737875'})],
 // The map still gives the glazed office at the end of 18 just one floor.
 [...at(205,57),{kind:4,k:5,lv:6,h:20.8,sd:.44,wall:'#a09b8b',shape:0,roof:'#817b71'}],
 // One walled vacant plot on Ulagat in the aerial view; no longer three houses.
 ...[[232,51],[248,49],[265,54]].map(p=>[...at(...p),{gone:true}]),
 [...at(291,55),home(1,'#a78e73','#61564e',2)],
 [...at(30,-67),{lv:2,kind:4,k:8,h:7.8,sd:.6,wall:'#d4c5ae',shape:0,roof:'#8f9189'}],
 [...at(102,-49),home(2,'#aa805e','#485953')],
 [...at(158,-55),home(1,'#c7aa91','#b6a79c')],
 [...at(182,-54),home(2,'#c9ac88','#874c41',2)],
 // The open concrete frame of 2023 now has a flat roof; height estimated from roof displacement.
 [...at(250,-46),{kind:4,k:12,lv:5,h:16.7,sd:.63,wall:'#bd7969',shape:0,roof:'#737875',balconies:false}]
];
// Roofs behind the long yard wall, missing in the tile.
export const build=[
 {ring:strip(56,67,-52,-42).flat(),...home(1,'#ac947e','#545b56')},
 {ring:strip(71,83,-52,-44).flat(),...home(1,'#b59270','#526853',2)},
 {ring:strip(129,146,-57,-45).flat(),...home(2,'#c6af8a','#4e6059')}
];
// Leave the crossing and the end of the next junction at their baked widths.
// The long pockets stop before the access to the parking rows.
export const wide=[
 line([17,11],[29,15.4],[54,15.4],[64,18.3],[155,18.3],[164,15.7],[287,15.7],[303,12],[303,10],[17,10]),
 line([17,-6],[17,-8],[30,-11.6],[84,-11.6],[94,-14.5],[150,-14.5],[162,-11.4],[287,-11.4],[303,-8],[303,-6]),
 line([164,15],[176,15],[182,31],[163,31],[168,24]),strip(74,161,26.6,39.6)
];
const pave=(...p)=>[2,strip(...p),null,true],grass=(...p)=>[0,strip(...p),null,true];
export const inlay=[
 // A raised, paved divider rather than two lines of trees and an open ditch.
 pave(17,111,-1,5),pave(111,213,-1,5),pave(213,303,-1,5),
 pave(16,54,12,34),pave(54,181,14,27),pave(181,232,13,31),pave(232,303,21,26),
 grass(25,54,14,18.5),grass(232,283,13,21),pave(283,303,13,21),
 pave(17,32,-53,-9),pave(32,85,-24,-9),grass(38,85,-15,-9),pave(85,163,-22,-9),
 pave(163,232,-26,-9),pave(232,300,-25,-9),grass(235,295,-19,-14),
 [2,line([29,-50],[33,-51],[39,-37],[51,-24],[46,-24],[36,-35])],
 pave(195,215,41,52),pave(246,250,-41,-25),pave(220,230,-40,-26)
];
export const clear=[strip(17,304,-29,41),strip(49,199,41,56),strip(220,280,42,61)];
export const moveStops=[[-9344.75,4674.8,...at(110,21.2)],[-9337.4,4698.7,...at(102,-17.4)]];
export const lamps=[
 [[39,16.4],[76,19.2],[115,19.35],[150,19.2],[181,16.75],[214,16.7],[246,16.8],[278,16.75],[301,16.4]],
 [[35,-12.7],[72,-12.6],[108,-15.6],[145,-15.55],[177,-12.45],[207,-12.5],[242,-12.4],[275,-12.5]]
].flat().map(([a,b])=>{const s=b>0?-1:1;return streetLamp(at(a,b),Math.atan2(s*N[1],s*N[0]))});
export const fences=[
 ...stairs.map(([a,b,l,w,yaw])=>{const p=(x,z)=>yaw?at(a-z,b+x):at(a+x,b+z),x=l/2,z=w/2;
  return fence([p(x,-z),p(-x,-z),p(-x,z),p(x,z)],5,3)}),
 fence(line([226,49],[226,45],[278,46],[278,61]),4,2.1)
];
export const trees=[
 [23,36,13,1],[29,39,9.3,'elm'],[34,44,12,'street'],[52,45,7.6,'oak'],[59,48,8.2,'elm'],
 [66,47,6.6,'elm'],[74,44,9,'oak'],[87,46,8.4,'elm'],[92,47,6,'elm'],[104,45,7.7,'oak'],
 [116,47,8,'elm'],[136,45,7.2,'elm'],[145,46,9.5,'oak'],[151,44,6.3,'elm'],[163,46,7.8,'elm'],
 [174,45,8.5,'oak'],[186,44,6.1,'elm'],[191,46,8,'elm'],[281,48,6.4,'elm'],
 [61,-39,5.3,'elm'],[87,-42,8,1],[108,-40,6.7,'elm'],[128,-43,5.6,'elm'],[150,-45,8,'oak'],
 [170,-44,7.6,'elm'],[199,-45,8.3,'elm'],[284,-39,6.5,'elm'],[296,-36,8.1,'oak']
].map(([a,b,h,k])=>[...at(a,b),h,k]);
const north=Math.atan2(N[0],-N[1])*180/Math.PI,south=north+180;
export const things=[bench(at(31,21),south),bin(at(33,21),south),[...at(69,24),south,'rack'],[...at(73,24),south,'rack'],
 bench(at(87,23),south),bench(at(94,23),south,'bench_cast'),bin(at(96,23),south),bin(at(120,22),south),
 bench(at(199,23),south),bin(at(201,23),south),bench(at(229,24),south),bin(at(227.4,24),south),
 bench(at(195,-21),north),bin(at(197,-21),north)];
export const cars=[77,80.2,83.5,89.7,93,96.2,102.8,106,109.3,112.6,119,125.6,128.8,132,138.6,142,145.3,151.6,155].map((a,i)=>{
 const s=i%4===2?1:-1,r=.055*Math.sin(a),c=Math.cos(r),d=Math.sin(r);
 return [...at(a,29.4+.22*Math.cos(a)),s*(N[0]*c+U[0]*d),s*(N[1]*c+U[1]*d)]});
const ink=roadPaint(at);
export const marks=[[46,6,3.8,1.4,.28],[104,-5,4.2,1.8,.33],[179,10,5.8,1.35,.31],[269,9,2.6,1.7,.45]].flatMap(p=>ink.patch(...p));
export function draw(kit){
 const place=streetObjects(kit,at,U);
 for(const [a,b,l,w,yaw] of stairs)metroPavilion(place(a,b,yaw),{l,w,g:1,low:1.55,high:5.1,orange:C('#859799')});
 noStopSign(place(26,16.6));noStopSign(place(159,19.4));
}
