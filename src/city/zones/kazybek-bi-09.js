// Baitursynova to Adi Sharipova. KartaView 4926425, 4904953, 6198057,
// 6198777, 6030185 (2022), 7187977 (2023). Distances west, offsets north.
import {O,HALL,SHOP} from './kit.js';
import {five,modern,door,fence,streetLamp,roadPaint,streetObjects,gatePost,roadSign,signalPost,walls,archWindow,awning,displayWindow,framedWindow,mansard,dormer,outer} from './street-kit.js';
import {C} from './republic-parts.js';

const U=[-.995072,.099153],r=x=>Math.round(x*100)/100;
const at=(a,b)=>[r(-2246+a*U[0]-b*U[1]),r(396+a*U[1]+b*U[0])];
const points=P=>P.map(p=>at(...p)),box=(a,c,b,d)=>points([[a,b],[c,b],[c,d],[a,d]]);
const office=(wall,roof,extra)=>O(wall,{kind:4,roof,balconies:false,...extra});
const FRONT=e=>e.N[1]>.5; // the wall that looks at the street from the north
export const houses=[
 [...at(24,17),SHOP(1,'#ae3830',{h:3.8,shops:0,roof:'#534c47',shape:0,entrances:[]})],
 [...at(35,27),HALL(3.6,'#cac5b4',{shape:2,roof:'#828988'})], // 29a
 // 119: pale stone under a red mansard, a portico with a balcony. 121: brown walls, two rows of white arches.
 // Their street fronts are drawn below, the yard sides keep the common windows.
 [...at(75,34),office('#c3b28f','#994f3d',{h:7.2,k:8,shape:0,bare:true,blind:FRONT,entrances:[]})],
 [...at(64,51),office('#bdab92','#8f4b39',{lv:3,h:10.6,k:1})],
 [...at(109,28),office('#94735f','#8a4937',{lv:3,h:12.6,k:10,bare:true,blind:e=>FRONT(e)||e.N[0]>.5,entrances:[]})],
 [...at(132,20),office('#c5bdac','#949d9e',{h:7.1,shape:2,k:8,entrances:[at(132,15.4)]})],
 [...at(141,13),HALL(2.9,'#999388',{roof:'#727675'})],
 // The pink flank and the lighter, recessed balconies above the shops.
 [...at(165,32),modern({lv:10,h:32.1,k:10,wall:'#c8958a',sd:.34,plinth:'#996445',balconies:false,shops:0})],
 [...at(191,31),modern({lv:10,h:31.7,wall:'#c6b6a3',sd:.74,plinth:'#746257',shops:0})],
 [...at(226,30),O('#d3cbbb',{h:7.2,roof:'#90877d',sd:.62,entrances:[at(227,24.5)]})], // 127
 [...at(255,29),office('#b0bfc2','#788589',{k:8,shape:0,h:7.9,entrances:[]})], // 34A
 [...at(42,-25),O('#ce9752',{h:8.1,roof:'#6d5044',plinth:'#d5c9b0',balconies:false,entrances:[at(27,-25)]})], // 31
 [...at(85,-24),O('#bfac93',{roof:'#747674',sd:.24,entrances:[at(77,-23)]})], // 106
 [...at(115,-29),office('#c6bcaa','#848a8b',{lv:3,h:10.5,k:1,entrances:[at(115,-18)]})], // 108
 [...at(161,-23),HALL(4.5,'#8e9497',{shape:0,roof:'#636668'})],
 [...at(201,-23),five('panel',{wall:'#c0b9a9',h:16.5,shape:0,sd:.69,shops:0,entrances:[at(181,-30),at(207,-29.6),at(236,-29.3)]})],
 [...at(215,-13),{gone:true}], // 110: the baked shop strip reaches all the way to the kerb
 [...at(261,-24),office('#bfb8a7','#767c7c',{h:7.8,k:8,entrances:[]})] // 100/39
];
// Keep the party wall of 110 exactly; leave room for the pavement and shop steps.
const east=at(169.3,-14.5),west=at(249.9,-14.5);
export const build=[{ring:box(75,83,22.4,27.6).flat(),...office('#c9b994','#b8ab8d',{lv:1,h:6.6,k:8,shape:0,bare:true,blind:()=>true,entrances:[]})},
 {ring:[-2412.5,429.15,-2492.8,436.7,...west,...east],...SHOP(1,'#9b9c9b',{shops:0,h:4.25,shape:0,roof:'#757878',entrances:[]})}];
export const fronts=[door(at(24,15.5),3),door(at(166,24.5),1),door(at(188,25),11),door(at(199,25),0),door(at(254,21),14),door(at(260,-14),2),
 ...[176,189,205,222,239].map((a,i)=>door(at(a,-14.5),[17,8,11,8,0][i]))];

// The carriageway drifts south by nearly four metres. Keep the two existing
// yard crossings at 70 and 145, and the parking forecourt below 121.
export const wide=[points([[12,4],[17,8],[60,7.6],[104,7.2],[137,6.6],[157,6.4],[210,5.6],[253,4.6],[268,3.8],[273,1],[12,1]]),
 points([[12,-6],[18,-8.6],[67,-9],[133,-9.6],[166,-9.9],[245,-10],[269,-10.6],[269,-6]]),
 box(55,59.5,7,28),box(244,247.5,4,36)];
const walk=(...p)=>[2,box(...p),null,true],grass=(...p)=>[0,box(...p),null,true];
export const inlay=[grass(14,270,2,15),grass(14,135,-17,-11),
 [2,points([[8,7.1],[19,9.3],[63,9.2],[130,8.4],[155,7.8],[217,7.3],[265,6.7],[275,5],[275,7.6],[265,9.3],[217,10],[155,10.5],[130,11.1],[63,11.9],[19,12],[8,10]]),null,true],
 walk(16,30,10,15.8),walk(52,61,9,28),walk(76.6,81.4,10,22.3),walk(95,124,8,22.4),walk(128,136,9,16),
 walk(145,207,7,25.4),walk(224.8,229,8,25),walk(250,258,8,22),walk(266,274,3.6,9),
 [2,points([[8,-12.7],[65,-12.7],[132,-13],[151,-11.7],[171,-10],[243,-10],[252,-12],[275,-13],[275,-15.5],[252,-14.6],[243,-14.7],[171,-14.7],[151,-15],[132,-15.7],[65,-15.4],[8,-15.4]]),null,true],
 walk(12,27.5,-27,-13),walk(70,77.5,-25,-14),walk(113,117,-19,-14),walk(151,169,-17.5,-12),walk(253,268,-15,-11),walk(268,275,-14,-10)];
export const clear=[box(12,273,1,21),box(13,272,-17,-6),box(55,60,20,28),box(245,248,20,36)];
export const fences=[fence(points([[31,16],[42,16],[42,19]]),1,2),fence(points([[42,19],[54,19]]),0,1.8),
 fence(points([[62,17],[75.5,17]]),1,.45),fence(points([[82.5,17],[93,17]]),1,.45),
 fence(points([[210,12],[224,12]]),0,1.4),fence(points([[230,12],[243,12]]),2,1.2),
 fence(points([[248,10.6],[250,10.6]]),2,1.1),fence(points([[258,10.6],[267,10.6]]),2,1.15),
 fence(points([[78,-17],[95,-17],[95,-22]]),0,1.3)];

const row=P=>P.map(([a,b,h,k='street'])=>[...at(a,b),h,k]);
export const trees=row([
 [17,13,16],[32,13.3,14,'elm'],[39,12.9,16],[45,14,9,'elm'],[51,13.5,15,'oak'],[64,14,9,'elm'],[69,19.5,5,'elm'],[73.6,15.2,13,'birch'],[88,14.4,12,2],[92,13,13],
 [140.9,19.5,11,2],[140.7,26,9,2],[154,6.9,13,'elm'],[182,6.5,12],[203,6.4,15,'oak'],[209,13.8,14],[215,11.1,9,'elm'],[221,14.4,16],[232,15,11,'oak'],[237,10.9,15],[242,13.6,7,'elm'],[249,15.2,13],[262,14,11,'elm'],
 [17,-10.6,16],[25,-10,14],[32,-10.7,15,'elm'],[40,-10.4,13],[48,-10.9,16],[56,-11,11,'oak'],[62,-10.5,15],[80,-11,14,'elm'],[87,-11.3,17],[93,-10.8,14],[101,-11.4,16],[108,-11,10,'elm'],[119,-11.6,17],[126,-11.2,13],[132,-11,15,'elm'],
 [155,-10.9,13],[165,-10.7,16],[184,-11,14,'elm'],[199,-11.3,17],[215,-11.4,15],[231,-11.2,14,'oak'],[248,-11.8,15],[265,-11.9,17],
 [127.4,12.9,2.4,3],[127.2,14.1,2.9,3],[136.8,12.9,2.7,3],[137.9,13,2.2,3]
]);
export const lamps=[[34,8.6],[85,8.1],[127.7,7.8],[161,6.9],[195,6.4],[226,6],[260,5.4]].map(([a,b])=>streetLamp(at(a,b),1.471));
const park=(A,b,g)=>A.map(a=>[...at(a,b),g*U[0],g*U[1]]);
export const cars=[...park([52,63,70.3,77,84,91],6.1,1),...park([113.8,119.7,131],5.3,1),...park([158,166,173,187,194,201],4.6,1),
 ...park([211,218,225.7,233.5,240],3.7,1),...park([23,29.3,36,49,56],-7.3,-1),...park([80,88,102,109,117],-7.8,-1),...park([160,173,180,193,201,211,219,226,239],-8.6,-1)];
const {line,patch,crack}=roadPaint(at);
export const marks=[...patch(48,2.6,4.3,1.1,.28),...patch(162,-2,3.1,1.5,.4),...crack([[83,2],[92,2.2],[99,1.9],[104,2],[109,1.8]]),
 ...crack([[217,-2],[226,-2.3],[230,-2.1],[244,-2.5]]),line([17,5.5],[42,5.5],.12),...[18,23,28,33,38].map(a=>line([a,5.5],[a+2,7.5],.12))];

// Corners as mapped, left to right as seen from outside.
const A=[-2338.5,377.9],B=[-2310.6,374.95],D=[-2311.95,362.4],E=[-2339.85,365.35],YARD=at(76,34);
const WALLS={front:[...YARD,...A,...B],side:[...YARD,...B,...D],back:[...YARD,...D,...E],west:[...YARD,...E,...A],porch:[...at(79,25),...at(83,22.4),...at(75,22.4)],
 arches:[...at(109,28),-2369.15,385.85,-2342.2,383.25],flank:[...at(109,28),-2342.2,383.25,-2343.6,368.65]};
const RED=C('#94503f'),STONE=C('#d2c4a2'),IVORY=C('#ded8ca'),BROWN=C('#5a4336');
function pale(kit,wall){
 const {S}=kit,F=wall('front');if(!F)return;
 for(const n of['front','side','back','west'])mansard(kit,wall(n),{eave:7.2,top:10.7,color:RED});
 const L=F.L,I=13-.4;S.trim.quad(F.at(2.6,10.7,-2.6),F.at(L-2.6,10.7,-2.6),F.at(L-2.6,10.7,2.6-I),F.at(2.6,10.7,2.6-I),[0,1,0],null,RED.map(v=>v*.85));
 for(const u of[3.3,18.4,23.8])archWindow(kit,F,u,.95,4.3,1.15,{stone:STONE,bars:2});
 F.B(S.trim,L/2,.4,.03,L,.8,.08,STONE.map(v=>v*.6));
 const top=outer(F,-.24);for(const u of[3.3,18.4,23.8]){dormer(kit,F,u,8.85,{w:1.9,o:-.3,color:STONE});archWindow(kit,top,u,8.3,8.95,.55,{stone:IVORY,band:.16,bars:2,sill:false})}
 // The portico: an arched way in, a balcony over it, a low gable on four columns.
 const P=wall('porch');if(!P)return;const M=P.L/2,N=[P.nx,0,P.nz];
 archWindow(kit,P,M,.12,3.5,1.7,{bars:4,stone:IVORY,sill:false});P.B(S.trim,M,.02,.5,4.6,.2,1,STONE.map(v=>v*.8));
 P.B(S.trim,M,6.55,-2.4,P.L+.5,.3,5.5,IVORY);
 for(const h of[6.86,7.62])P.B(S.trim,M,h,-.05,P.L,.13,.26,IVORY);for(let u=.3;u<P.L;u+=.37)P.B(S.trim,u,7.24,-.05,.15,.66,.15,IVORY);
 for(const u of[.35,2.7,5.3,P.L-.35])for(const[h,l,w]of[[8.2,3,.4],[6.95,.5,.58],[9.65,.22,.6]])P.B(S.trim,u,h,-.45,w,l,w,IVORY);
 P.B(S.trim,M,9.95,-2.2,P.L+.5,.4,4.9,IVORY);
 const g=(u,h,o)=>P.at(u,h,o),l=-.35,r=P.L+.35,e=10.15,t=11.75,k=Math.hypot(r-M,t-e),tx=P.nz,tz=-P.nx;
 S.trim.quad(g(l,e,.2),g(r,e,.2),g(M,t,.2),g(M,t,.2),N,null,STONE);S.trim.quad(g(r,e,-7.6),g(l,e,-7.6),g(M,t,-7.6),g(M,t,-7.6),N.map(v=>-v),null,STONE);
 for(const q of[-1,1]){const x=q<0?l:r,n=[tx*q*(t-e)/k,(r-M)/k,tz*q*(t-e)/k],K=q<0?[g(x,e,.35),g(M,t,.35),g(M,t,-7.6),g(x,e,-7.6)]:[g(M,t,.35),g(x,e,.35),g(x,e,-7.6),g(M,t,-7.6)];S.trim.quad(...K,n,null,RED)}
}
function brown(kit,wall){
 const {S}=kit,quoin=(W,u)=>{for(let h=.9,i=0;h<12;h+=.6,i++)W.B(S.trim,u,h,.05,i%2?.95:.65,.34,.12,IVORY)};
 const W=wall('arches'),V=wall('flank');
 if(W){const L=W.L,p=L/6;
  for(let i=0;i<6;i++){const u=(i+.5)*p,door=i===2;
   archWindow(kit,W,u,door?.12:.95,2.75,1.15,{stone:IVORY,bars:door?2:3,sill:!door});archWindow(kit,W,u,5.05,6.9,1.45,{stone:IVORY,bars:3,sill:false});
   framedWindow(kit,W,u,9.75,11.75,3.1,{frame:IVORY,bars:2})}
  W.B(S.trim,2.5*p,.02,.5,3,.2,1,IVORY.map(v=>v*.6));
  // the white balcony along the whole second floor
  W.B(S.trim,L/2,4.85,.5,L,.2,1,IVORY);W.B(S.trim,L/2,5.85,.93,L,.1,.12,IVORY);for(let u=.1;u<L;u+=L/42-.005)W.B(S.trim,u,5.4,.93,.09,.95,.09,IVORY);
  for(const u of[.4,2*p,4*p,L-.4])quoin(W,u);
  W.B(S.trim,L/2,9.1,.1,L,.28,.3,IVORY);W.B(S.trim,L/2,12.42,.25,L+1,.32,.6,BROWN);W.B(S.trim,L/2,.4,.02,L,.8,.07,C('#6b5a4d'))}
 if(V){const L=V.L;for(const u of[L*.27,L*.73]){archWindow(kit,V,u,5.05,6.9,1.3,{stone:IVORY,bars:3});framedWindow(kit,V,u,9.75,11.75,3.4,{frame:IVORY,bars:2});framedWindow(kit,V,u,1.2,3.1,1.7,{frame:IVORY})}
  for(const u of[.4,L-.4])quoin(V,u);V.B(S.trim,L/2,9.1,.1,L,.28,.3,IVORY);V.B(S.trim,L/2,4.6,.08,L,.22,.2,IVORY);V.B(S.trim,L/2,12.42,.25,L+1,.32,.6,BROWN);V.B(S.trim,L/2,.4,.02,L,.8,.07,C('#6b5a4d'))}
}

export function draw(kit){
 const place=streetObjects(kit,at,U);
 for(const a of[62,66.4,71,75.5,82.5,86.9,93])gatePost(place(a,17),C('#d6cfba'),.42,1.85);
 signalPost(place(270,4.7));roadSign(place(267.4,5.2),{w:.88});roadSign(place(268,-11.6),{w:.88});
 const {wall}=walls(kit,{...WALLS,shops:[...at(190,-15.5),...east,...west]});
 pale(kit,wall);brown(kit,wall);
 const shops=wall('shops');
 if(shops){
  awning(kit,shops,15.2,30,3.42,.77,C('#375887'));
  awning(kit,shops,55.3,49.8,3.45,.62,C('#9a9992'));
  for(const u of[2.35,13,27,43,61,76])displayWindow(kit,shops,u,4.6,{trade:'clothes',frame:C('#888986'),top:2.72});
 }
}
