// Baitursynova to Adi Sharipova. KartaView 4926425, 4904953, 6198057,
// 6198777, 6030185 (2022), 7187977 (2023). Distances west, offsets north.
import {O,HALL,SHOP} from './kit.js';
import {five,modern,door,fence,streetLamp,roadPaint,streetObjects,gatePost,roadSign,signalPost,walls,archWindow,awning,displayWindow} from './street-kit.js';
import {C} from './republic-parts.js';

const U=[-.995072,.099153],r=x=>Math.round(x*100)/100;
const at=(a,b)=>[r(-2246+a*U[0]-b*U[1]),r(396+a*U[1]+b*U[0])];
const points=P=>P.map(p=>at(...p)),box=(a,c,b,d)=>points([[a,b],[c,b],[c,d],[a,d]]);
const office=(wall,roof,extra)=>O(wall,{kind:4,roof,balconies:false,...extra});
export const houses=[
 [...at(24,17),SHOP(1,'#ae3830',{h:3.8,shops:0,roof:'#534c47',shape:0,entrances:[]})],
 [...at(35,27),HALL(3.6,'#cac5b4',{shape:2,roof:'#828988'})], // 29a
 [...at(75,34),office('#af9480','#994f3d',{lv:3,h:11.2,k:1,bare:true,entrances:[at(76,27)]})], // 119
 [...at(64,51),office('#bdab92','#8f4b39',{lv:3,h:10.6,k:6})],
 [...at(109,28),office('#d9c6a4','#904937',{k:1,sd:.65,entrances:[at(108,22)]})], // 121
 [...at(132,20),office('#c5bdac','#949d9e',{h:7.1,shape:2,k:6,entrances:[at(132,15.4)]})],
 [...at(141,13),HALL(2.9,'#999388',{roof:'#727675'})],
 // The pink flank and the lighter, recessed balconies above the shops.
 [...at(165,32),modern({lv:10,h:32.1,k:10,wall:'#c8958a',sd:.34,plinth:'#996445',balconies:false,shops:0})],
 [...at(191,31),modern({lv:10,h:31.7,wall:'#c6b6a3',sd:.74,plinth:'#746257',shops:0})],
 [...at(226,30),O('#d3cbbb',{h:7.2,roof:'#90877d',sd:.62,entrances:[at(227,24.5)]})], // 127
 [...at(255,29),office('#b0bfc2','#788589',{k:6,shape:0,h:7.9,entrances:[]})], // 34A
 [...at(42,-25),O('#ce9752',{h:8.1,roof:'#6d5044',plinth:'#d5c9b0',balconies:false,entrances:[at(27,-25)]})], // 31
 [...at(85,-24),O('#bfac93',{roof:'#747674',sd:.24,entrances:[at(77,-23)]})], // 106
 [...at(115,-29),office('#c6bcaa','#848a8b',{lv:3,h:10.5,k:1,entrances:[at(115,-18)]})], // 108
 [...at(161,-23),HALL(4.5,'#8e9497',{shape:0,roof:'#636668'})],
 [...at(201,-23),five('panel',{wall:'#c0b9a9',h:16.5,shape:0,sd:.69,shops:0,entrances:[at(181,-30),at(207,-29.6),at(236,-29.3)]})],
 [...at(215,-13),{gone:true}], // 110: the baked shop strip reaches all the way to the kerb
 [...at(261,-24),office('#bfb8a7','#767c7c',{h:7.8,k:6,entrances:[]})] // 100/39
];
// Keep the party wall of 110 exactly; leave room for the pavement and shop steps.
const east=at(169.3,-14.5),west=at(249.9,-14.5);
export const build=[{ring:[-2412.5,429.15,-2492.8,436.7,...west,...east],...SHOP(1,'#9b9c9b',{shops:0,h:4.25,shape:0,roof:'#757878',entrances:[]})}];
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
 walk(16,30,10,15.8),walk(52,61,9,28),walk(72,80,10,27.5),walk(95,124,8,22.4),walk(128,136,9,16),
 walk(145,207,7,25.4),walk(224.8,229,8,25),walk(250,258,8,22),walk(266,274,3.6,9),
 [2,points([[8,-12.7],[65,-12.7],[132,-13],[151,-11.7],[171,-10],[243,-10],[252,-12],[275,-13],[275,-15.5],[252,-14.6],[243,-14.7],[171,-14.7],[151,-15],[132,-15.7],[65,-15.4],[8,-15.4]]),null,true],
 walk(12,27.5,-27,-13),walk(70,77.5,-25,-14),walk(113,117,-19,-14),walk(151,169,-17.5,-12),walk(253,268,-15,-11),walk(268,275,-14,-10)];
export const clear=[box(12,273,1,21),box(13,272,-17,-6),box(55,60,20,28),box(245,248,20,36)];
export const fences=[fence(points([[31,16],[42,16],[42,19]]),1,2),fence(points([[42,19],[54,19]]),0,1.8),
 fence(points([[62,17],[72,17]]),0,1.45),fence(points([[80,17],[93,17]]),0,1.45),
 fence(points([[210,12],[224,12]]),0,1.4),fence(points([[230,12],[243,12]]),2,1.2),
 fence(points([[248,10.6],[250,10.6]]),2,1.1),fence(points([[258,10.6],[267,10.6]]),2,1.15),
 fence(points([[78,-17],[95,-17],[95,-22]]),0,1.3)];

const row=P=>P.map(([a,b,h,k='street'])=>[...at(a,b),h,k]);
export const trees=row([
 [17,13,16],[32,13.3,14,'elm'],[39,12.9,16],[45,14,9,'elm'],[51,13.5,15,'oak'],[64,14,13,'birch'],[69,19,10,2],[83,14.4,11,2],[88,15,7,'elm'],[92,13,13],
 [125,13.4,9,2],[137,18,11,2],[154,6.9,13,'elm'],[182,6.5,12],[203,6.4,15,'oak'],[209,13.8,14],[215,11.1,9,'elm'],[221,14.4,16],[232,15,11,'oak'],[237,10.9,15],[242,13.6,7,'elm'],[249,15.2,13],[262,14,11,'elm'],
 [17,-10.6,16],[25,-10,14],[32,-10.7,15,'elm'],[40,-10.4,13],[48,-10.9,16],[56,-11,11,'oak'],[62,-10.5,15],[80,-11,14,'elm'],[87,-11.3,17],[93,-10.8,14],[101,-11.4,16],[108,-11,10,'elm'],[119,-11.6,17],[126,-11.2,13],[132,-11,15,'elm'],
 [155,-10.9,13],[165,-10.7,16],[184,-11,14,'elm'],[199,-11.3,17],[215,-11.4,15],[231,-11.2,14,'oak'],[248,-11.8,15],[265,-11.9,17],
 [125.7,11.8,2.4,3],[127.3,11.8,2.9,3],[136.6,11.5,2.7,3],[138.1,11.5,2.2,3]
]);
export const lamps=[[34,8.6],[85,8.1],[123,7.7],[161,6.9],[195,6.4],[226,6],[260,5.4]].map(([a,b])=>streetLamp(at(a,b),1.471));
const park=(A,b,g)=>A.map(a=>[...at(a,b),g*U[0],g*U[1]]);
export const cars=[...park([52,63,70.3,77,84,91],6.1,1),...park([116,122.4,130],5.3,1),...park([158,166,173,187,194,201],4.6,1),
 ...park([211,218,225.7,233.5,240],3.7,1),...park([23,29.3,36,49,56],-7.3,-1),...park([80,88,102,109,117],-7.8,-1),...park([160,173,180,193,201,211,219,226,239],-8.6,-1)];
const {line,patch,crack}=roadPaint(at);
export const marks=[...patch(48,2.6,4.3,1.1,.28),...patch(162,-2,3.1,1.5,.4),...crack([[83,2],[92,2.2],[99,1.9],[104,2],[109,1.8]]),
 ...crack([[217,-2],[226,-2.3],[230,-2.1],[244,-2.5]]),line([17,5.5],[42,5.5],.12),...[18,23,28,33,38].map(a=>line([a,5.5],[a+2,7.5],.12))];

export function draw(kit){
 const place=streetObjects(kit,at,U);
 for(const a of[62,67,72,80,84.5,89,93])gatePost(place(a,17),C('#d6cfba'),.42,1.85);
 signalPost(place(270,4.7));roadSign(place(267.4,5.2),{w:.88});roadSign(place(268,-11.6),{w:.88});
 const {wall}=walls(kit,{hotel:[...at(75,34),-2338.5,377.9,-2310.6,374.95],shops:[...at(190,-15.5),...east,...west]});
 const hotel=wall('hotel');
 if(hotel)for(const u of[3.1,8.5,19.5,24.9])archWindow(kit,hotel,u,4.1,5.65,1.65,{bars:3,stone:C('#d8d1c1')});
 const shops=wall('shops');
 if(shops){
  awning(kit,shops,15.2,30,3.42,.77,C('#375887'));
  awning(kit,shops,55.3,49.8,3.45,.62,C('#9a9992'));
  for(const u of[2.9,13,27,43,61,76])displayWindow(kit,shops,u,4.6,{trade:'clothes',frame:C('#888986'),top:2.72});
 }
}
