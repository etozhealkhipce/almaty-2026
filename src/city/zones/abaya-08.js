// Zone circus: Abai avenue, Baitursynov street to Adi Sharipov street, 282 m, both sides, to the first line of houses and their yard drives.
// Outlines, addresses, storeys, walks and channels: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView 6330713 (12 November 2022, westward on the northern half), 6315961 (7 November 2022, eastward on the
// southern half), 7187977 (1 May 2023) and 6046249 (6 September 2022). Written by a = metres west of Baitursynov along the avenue,
// b = metres north of it. What the pictures show: a kerbed lawn median 1-2 m wide with trees only in its first part (a 25-94), a raised
// lawn strip 0.8-0.9 m wide behind them; on the north side parked cars at the kerb, a narrow grass strip with a channel, the pavement
// (b 23-25.5) and a second path in the park belt; behind them a long four-storey cream plaster block, Abai 85, the main building of the
// Academy of Sport and Tourism (kazast.edu.kz, gov.kz 2026), with a low dark metal railing on the park side of the walk; a small
// one-storey house; then Abai 89, four storeys of plaster with white frames and glazed balconies (the fire report of 12 January 2023
// describes the same block), its shops and the two-storey cafe annex 89/1 at Adi Sharipov (2GIS 2026). On the south side a broad
// paved promenade with a bicycle path; the sports palace of Baluan Sholak, Abai 44 (1967, rebuilt 2011: pale panel volumes, dark
// glazing, terracotta granite podium and ramp, curved canopy on stone pylons; archcode.kz, almatnews.kz 2026); the terracotta retail
// block Abai 44A (the former Fashion Centre Promenade, three storeys since 2025, 2GIS; two storeys and a flat roof on the map) behind
// its service loop; and the one-storey pavilion 48/4 of the Central Stadium at the corner. Not seen on any picture: the yards behind
// the first line and the facades of the south houses behind their trees; they keep plain ordinary looks. Signs carry general words.
// Format: README.md here.
import {C,r2} from './republic-parts.js';
import {five,door,board,canopy,streetObjects,noseSign,fence} from './street-kit.js';
import {SHOP} from './kit.js';
const O0=[-2094,1972],LEN=Math.hypot(281,26),U=[-281/LEN,26/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O0[0]+U[0]*a+N[0]*b,O0[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];
const P4=C('#8a6757'),PLASTER='#d9cca8';

// ---------------------------------------------------------------- the median
// The northern carriageway of the map bends south after a = 52, so the grass median of the map pinches out at a = 98.8. The kerbed lawn of
// the pictures goes on to the end of the piece: a ground patch over the asphalt, 0.82 m wide, the narrowest that keeps the left lane clear.
const cN=a=>a<=52.2?15.6:a<=99.7?15.6+(a-52.2)*(13.4-15.6)/47.5:13.4+(a-99.7)*.3/182.3;
const bR=a=>Math.max(7.64,Math.min(8.75,cN(a)-6.84));
const med=(()=>{const L=[],R=[];for(let a=98;a<=274;a+=8){L.push(at(a,6.82));R.push(at(a,bR(a)))}
 return [...L,at(276,6.82),at(277.4,6.98),at(278.2,7.25),at(277.6,7.55),at(276.4,7.64),...R.reverse()];})();
export const ground=[[0,med]];
/** the channel of the map inside the median of the first half: grass, as in the pictures of the whole avenue there */
export const lawn=[strip(21,67,7.3,8.5)];

// ---------------------------------------------------------------- the ground details
export const inlay=[[2,strip(237,272,29.45,38.86),null,true]]; // paved forecourt of the shops of 89/1, up to the walk

// ---------------------------------------------------------------- houses
const academy=five('plaster',{lv:4,h:14.2,wall:'#d8ccb0',plinth:'#8d816d',roof:'#6d6b65',shape:0,sd:.38,shops:0,bare:true,balconies:false,kind:8});
const block89=five('plaster',{lv:4,h:14,wall:PLASTER,plinth:'#8b7e69',roof:'#6c6a64',shape:0,sd:.46,shops:0});
const annex89=SHOP(2,'#d7c6a9',{h:7.7,shape:1,roof:'#6c5a50',plinth:C('#7a6b5c'),shops:1});
const palace={lv:4,kind:4,k:15,sd:.34,wall:'#cfd3d1',h:16.5,shape:0,roof:'#74777a',plinth:P4,balconies:false,shops:0,bare:true};
const palaceWing={...palace,lv:3,h:11.6};
const vestibule={lv:3,kind:4,k:5,sd:.4,wall:'#3f5553',h:9.6,shape:0,roof:'#5c6768',plinth:P4,balconies:false,shops:0,bare:true};
const palaceBox={lv:1,kind:4,k:15,sd:.34,wall:'#c9b9a2',h:3.8,shape:0,roof:'#6f7071',plinth:P4,balconies:false,shops:0,bare:true};
const promenade=SHOP(3,'#a9664f',{h:10.5,shape:0,roof:'#6d6c68',plinth:C('#6d5347'),sd:.44});
const home1={lv:1,kind:5,k:13,sd:.45,wall:'#d6cdb8',h:4.2,shape:2,roof:'#6f665c',plinth:C('#7d7565'),shops:0};
export const houses=[
 // north, from Baitursynov: the academy, a small one-storey house, the long residential block
 [...at(70,60),academy],[...at(151,54),home1],[...at(210,53),block89],
 // its two-storey cafe and shop annex that wraps the corner at Adi Sharipov
 [...at(258,43),annex89],
 // south: the arena of the sports palace, its glazed vestibule, its side wings and the low annex
 [...at(77,-100),palace],[...at(77.5,-51),vestibule],
 [...at(43.2,-99.4),palaceWing],[...at(109.8,-99.8),palaceWing],[...at(108.6,-51.9),palaceBox],
 // the promenade block behind its service loop, and the stadium pavilion at the corner
 [...at(180,-60),promenade],[...at(269,-31),{...home1,wall:'#cdc4b0',roof:'#7a6b5c',sd:.5}]];
// the two massive white corner volumes of the palace that frame the glazed front (archcode.kz, almatnews.kz 2026)
const TW={kind:4,lv:6,h:21.8,k:11,sd:.34,wall:'#d7d9d6',shape:0,roof:'#8a8c8a',plinth:P4,balconies:false,shops:0,blind:false};
export const build=[
 {ring:[...at(48.35,-48.8),...at(58.85,-48.7),...at(58.8,-59.5),...at(48.4,-59.5)].flat(),...TW},
 {ring:[...at(96.3,-48.85),...at(106.75,-48.85),...at(106.6,-60.05),...at(96.3,-60.05)].flat(),...TW}];

// ---------------------------------------------------------------- shops and their forecourt
const b89=a=>39.08-.00604*(a-238.2); // north wall of 89/1, from Adi Sharipov westward
export const fronts=[door(at(243.5,b89(243.5)),7),door(at(250,b89(250)),1),door(at(256.5,b89(256.5)),3),
 door(at(263,b89(263)),11),door(at(268.8,b89(268.8)),18)];

// ---------------------------------------------------------------- fences
// The low dark railing between the park belt and the grounds of the academy (seen in 6330713, 11-122 m), and the terracotta retaining
// walls of the forecourt of the palace behind the south promenade (6315961, 10-086 m).
const pathB=a=>a<57.7?43.5+(a-13.8)*.0023:43.6+(a-57.7)*.0184;
export const fences=[
 fence([at(15,pathB(15)+1.55),at(55.5,pathB(55.5)+1.55)],0,1.15),
 fence([at(60.5,pathB(60.5)+1.55),at(131,pathB(131)+1.55)],0,1.15),
 fence([at(52,-26.3),at(74,-26.6)],1,1.0),
 fence([at(81,-26.6),at(108,-26.8)],1,1.0)];

// ---------------------------------------------------------------- trees, lamps, the stop, boards, wires
// Six old elms and oaks in the park belt of the academy, where the map has too few between the two paths.
export const trees=[[64,37.5,14,'elm'],[76,38.6,16,'oak'],[90,37,13,'elm'],[103,39.2,17,'oak'],
 [116,37.4,15,'elm'],[125,38.8,12,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k]);
/** the stop of the map stands on the median, where no picture has a shelter; the east half of the pair is at the bus bay in the south kerb */
export const moveStops=[[...at(52,7.4),...at(38,-11.3),6.19]];
export const boards=[board(at(180,26.1),160,4,2),board(at(271.5,36.2),160,6,2),board(at(206,-28.6),340,2,2)];
/** trolley wires along the median, poles on both kerbs every 31 m, as in the piece to the east */
export const wires=[{P:[...at(22,8.25),...at(62,7.7),...at(100,7.1),...at(278,7.2)],w:15.1,trolley:true}];

// ---------------------------------------------------------------- drawn details
export function draw(kit){
 const place=streetObjects(kit,at,U);
 const nose=place(23,7.25,0);if(nose)noseSign(nose);
 // the curved glass canopy over the entrance of the palace, on six stone pylons; the ground falls to the north, so every pylon
 // takes its own foot and reaches up to the canopy
 const q=place(77.5,-44.2,0);
 if(q){canopy(q,{l:26.4,w:9,h:6.2,deep:1.1,edge:C('#334a47'),posts:[]});
  const top=kit.y(...at(77.5,-44.2))+6.2;
  for(const aa of[65.7,70.4,75.1,79.9,84.6,89.3]){const P=at(aa,-41.0),pl=place(aa,-41.0,0),H=top-kit.y(...P);
   if(pl)pl.B(pl.S.trim,0,0,H/2,.64,H,.64,C('#8d6453'));}}
}
