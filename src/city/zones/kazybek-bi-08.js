// Masanchi to Baitursynova. KartaView 7187977 (May 2023), Esri World Imagery,
// clinic: koz.kz/about/kaznii-almaty/ (2026). Metres west and north of the chord.
import {O,HALL} from './kit.js';
import {streetLamp,roadPaint,streetObjects,fence,tinFence,guardBooth,signalArm,archCanopy} from './street-kit.js';
import {C} from './republic-parts.js';

const U=[-.995208,.097775],r=x=>Math.round(x*100)/100;
const at=(a,b)=>[r(-1961+a*U[0]-b*U[1]),r(368+a*U[1]+b*U[0])];
const points=P=>P.map(p=>at(...p)),box=(a,c,b,d)=>points([[a,b],[c,b],[c,d],[a,d]]);
const office=(wall,roof,extra)=>O(wall,{kind:4,roof,shops:0,balconies:false,...extra});
export const houses=[
 // The little return of 91 at Masanchi belongs to the previous block.
 [...at(41,40),office('#b6a48c','#825449',{lv:1,h:3.9,k:6})], // Aiteke bi 120B
 [...at(74,34),office('#d5c9ad','#929d9e',{h:7.8,k:1,sd:.27,entrances:[at(98,29.2)]})], // 117/1
 [...at(121,25),{gone:true}], // end wall of 117/1a is closer to the pavement
 [...at(159,34),office('#bdb39f','#6c645d',{sd:.65,entrances:[at(141,34)]})], // 117A
 [...at(203,32),office('#d7d1c2','#878887',{k:4,h:7.1,entrances:[at(193,31)]})], // 117B
 [...at(260,34),office('#c5bca4','#818e8d',{lv:3,h:10.4,k:10,shape:2,entrances:[at(250,35)]})], // Baitursynova 30
 [...at(105,-37),office('#d6c6a9','#959995',{kind:8,k:1,h:7.9})] // original wings of Tole bi 95A
];
export const build=[
 {ring:box(116,126.8,16.3,37.5).flat(),...office('#e0d1b3','#829192',{h:7.2,plinth:'#685955',entrances:[at(126.8,22)]})},
 {ring:box(105.4,116,24.5,31).flat(),...HALL(3.5,'#c7bca7',{shape:2,roof:'#874538',entrances:[]})},
 // Five-storey treatment block in the courtyard, not a height change to the whole hospital.
 {ring:box(133,171,-48.5,-29.8).flat(),kind:8,lv:5,h:17,k:5,sd:.36,wall:'#c3bdb0',plinth:'#766350',shape:0,roof:'#8e9190',entrances:[at(152.5,-29.8)]}
];

// Four lanes plus the parked edges. Taper back to the mapped corners at both ends.
export const wide=[points([[11,5],[16,8.2],[91,7.9],[172,7.8],[258,7.3],[267,5],[267,4],[11,4]]),
 points([[9,-5],[13,-8.6],[80,-9.1],[165,-9.3],[259,-9.6],[268,-6],[268,-5]]),
 box(128.2,133,7,40),box(238.5,243.3,6,40),box(208,212.6,-29,-7),
 // yard behind the short hospital wing
 points([[28,-23],[60,-23],[65,-28],[76,-36],[77,-48],[31,-48]])];
const grass=(...p)=>[0,box(...p),null,true],walk=(...p)=>[2,box(...p),null,true];
export const inlay=[
 grass(14,266,7,15.6),grass(10,266,-16.3,-8),
 // Tie into the east footpath centre at 9.6, and the paths along Baitursynova at 13.5 and -15.
 [2,points([[6,8.5],[21,11],[86,11.4],[131,12.5],[272,12.2],[272,14.7],[131,15.1],[86,14],[21,13.6],[6,10.8]]),null,true],
 walk(6,272,-16,-13.3),walk(96,100,12,29.4),walk(126.8,129,15,28),walk(132,141,32,36),
 walk(189,194,14,32),walk(243,250.4,33,37),walk(113,127,14,16.4),
 walk(148,157,-30,-14),walk(175.5,178.3,-23,-14),walk(256.6,259,-23,-14),
 walk(239,244,10,16),walk(263,271,6,14),walk(264,272,-15,-6)];
export const clear=[box(8,270,4,16),box(7,270,-17,-5),box(132,172,-49,-29),box(27,78,-48,-22),box(115,127,16,22),box(128,133,15,39),box(238,244,15,39)];
const sheet=[[11,32,17],[36,54,17],[216,237.8,16.6],[244,266,17.4]];
export const fences=[...sheet.map(([a,c,b])=>fence(points([[a,b],[c,b]]),5,2)),
 fence(points([[32,17],[36,17]]),4,1.9),fence(points([[54,17],[79,17],[94,17]]),0,1.6),
 fence(points([[102,17],[115.9,17]]),0,1.45),fence(points([[134,16.2],[169,16.2],[169,23]]),0,1.85),
 fence(points([[214,24],[214,16.6],[216,16.6]]),1,1.9),fence(points([[19,-18],[55,-18],[60,-20]]),0,1.6)];

// Old, high crowns on the south pavement. On the north the young trees sit
// between the trunks rather than opposite the ones across the street.
const row=(b,P)=>P.map(([a,h,k='street',d=0])=>[...at(a,b+d),h,k]);
export const trees=[
 ...row(9.6,[[17,8,'elm',.4],[23,14],[30.6,12,'oak'],[36,7,'elm',-.3],[43.1,16],[50.5,15,'elm'],[59.6,13],[65,16,'oak',.5],[71.7,9,'elm'],[76,12,'elm',.6],[85,15],[91,8,'elm'],[97,14,'oak',.7],[106.4,16],[114,13,'elm'],[120,15],[136.6,8,'elm'],[142,16],[148,14],[158.5,12,'elm',.4],[164,17],[171.5,14,'oak'],[176,7,'elm',1],[182,15],[188,13,'elm'],[194.4,14],[202,16],[207,10,'elm',.7],[215,13],[223.5,17,'oak'],[231.4,14],[236,9,'elm'],[246,15],[252.7,13,'elm'],[259,16]]),
 ...row(-11.1,[[12.5,14],[20,15,'elm'],[28,16],[34.6,12,'oak'],[43,17],[50.2,13],[56.9,14,'elm'],[69,17,1],[74,13],[85.8,14],[93,11,'elm'],[101,16],[110.7,15],[118,13,'oak'],[125.2,14],[133,17],[141,16,'elm'],[154,12],[162.8,16],[170,15],[182.8,14],[189,16,'elm'],[197,12],[203.7,15],[218,9,'elm'],[225.4,17,'oak'],[232,13],[242.6,15],[250,14],[262,16]]),
 ...row(19,[[25,12,'elm'],[46,14],[61,12,'oak'],[72,10,'elm'],[88,16],[109,9,'elm'],[144,13],[155,12,'elm'],[167,15],[178,14],[185,16,'oak'],[198,9,'elm'],[221,11],[228,12,'elm'],[254,14]]),
 ...row(-18.9,[[24,12,'elm'],[38,14],[52,11,'oak'],[91,15],[107,11,'elm'],[119,14],[137,13],[166,16],[183,12],[201,15],[224,7,'elm'],[239,13],[249,14]])];
export const lamps=[...[14.3,55,102,125.3,155,196.6,233.5].map(a=>streetLamp(at(a,8.85),1.473)),
 ...[25,60,111.9,149,186,228.6,261].map(a=>streetLamp(at(a,-10.25),4.615))];
const parked=(A,b,g)=>A.map(a=>[...at(a,b),g*U[0],g*U[1]]);
export const cars=[...parked([22,29.4,36,45.3],6.9,1),...parked([18,24.2,31.7,38,45,51.3,57],-7.5,-1),
 ...parked([87,94,105.6,115,235],-8,-1),...[34,37,43,46,49,56,59].map(a=>[...at(a,-26),U[1],-U[0]])];
const {patch,crack,line}=roadPaint(at);
export const marks=[...patch(27,4.7,5.6,1.1,.28),...patch(98,5.6,3,.9,.42),...patch(174,1.6,2.1,1,.25),
 ...crack([[12,4.1],[19,4.3],[24,4],[30,4.3],[32,4.2],[43,4.35]]),...crack([[73,5.6],[79,5.35],[82,5.6],[89,5.3],[92,5.35]]),
 line([119,7.6],[119,5.9],.12),line([119,5.9],[126,5.9],.12),line([126,5.9],[126,7.6],.12)];
export const shut=[box(186.8,189.2,-20.4,-18),box(211.5,213.9,16.5,18.9)];
export function draw(kit){
 const place=streetObjects(kit,at,U);
 for(const [a,c,b] of sheet)tinFence(place,a,c,b,{side:-1,color:C('#c8c6b9'),seed:a});
 guardBooth(place(188,-19.2),{size:2.4,wall:C('#756f61'),roof:C('#494847')});
 guardBooth(place(212.7,17.7),{size:2.4,wall:C('#9fa9ae'),roof:C('#41566a')});
 archCanopy(place(152.5,-28,180),{w:8,d:3.8,h:3.45,rise:.95,face:C('#c9b692'),roof:C('#8c8077')});
 signalArm(place(264.6,7.8),6.2);
}
