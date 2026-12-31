// Zone opera: Zheltoksan street, piece 5 of 11, from Bogenbai Batyr (z 669) to Kabanbai Batyr (z 1046), 379 m, both sides.
// Outlines, storeys, doors and shop addresses: OpenStreetMap (2026). Looks were only looked at:
// KartaView drives 6315625 (6 November 2022, northward), 6046249 (6 September 2022, northward), 7764297 (16 September 2023, the Bogenbai crossing),
// Esri World Imagery (roofs, fence, the courtyard behind 134 and 138), Wikimedia Commons "Lada 4x4, Almaty" (April 2024, Bogenbai 138) and "Hotel Ambassador" (1997);
// addresses and the shops of Bogenbai 138, Zheltoksan 132, 136 and 138 by their public pages (2026). The fronts of Zheltoksan 117-168 were being renewed in 2026:
// the photographs here are of 2022-2024, the finished look was not found. The alleys of Karasai Batyr (houses 65, 67, 69, 132, 134, 123, 121) are described in
// karasai-batyra-04.js; this file only changes what the Zheltoksan views show and adds the missing houses, trees, lamps, fences and signs.
import {stalin,five,streetObjects,roadSign,bin,walls,shopSigns,awning,displayWindow} from './street-kit.js';

const AX=-1071,AZ=669,LEN=Math.hypot(35,377),UX=35/LEN,UZ=377/LEN;
/** metres south from (-1071, 669) along the chord, metres west of it */
export const at=(a,c)=>[AX+UX*a-UZ*c,AZ+UZ*a+UX*c];

// ---------------------------------------------------------------- houses
// The middle of the picture on both sides is already described by the Karasai piece; these are the houses it does not reach or where the 2022 pictures show another wall.
export const houses=[
 // Bogenbai 136 = Zheltoksan 126: four storeys, ochre plaster with white pilasters, shops all along the ground floor, flat dark roof (frames at 43, 65, 87 m)
 [...at(26,-60),stalin({lv:4,kind:3,k:1,sd:.5,wall:'#dfc47e',plinth:'#7d7468',h:13.7,shape:0,roof:'#8a8a87',shops:1})],
 // Bogenbai 138: three storeys, cream plaster over a dressed stone ground floor, slate hip roof, market and cafe below (Commons April 2024, satellite)
 [...at(55,23),stalin({lv:3,kind:4,k:1,sd:.5,wall:'#e3d09d',plinth:'#9a8d79',h:10.5,shape:1,roof:'#7d8185',shops:1,balconies:false})],
 // the low two-storey annex on the west side before Kabanbai: pale plaster, flat roof, dark shop base (KartaView 6046249, frame at 372 m)
 [...at(336,24),stalin({lv:2,kind:4,k:1,sd:.4,wall:'#dacba8',plinth:'#7e7568',h:7.4,shape:0,roof:'#85837e',shops:2,balconies:false})],
 // Zheltoksan 136: a two-storey retail pavilion in the yard gap, cream walls, pale grey hip roof (satellite; bars and restaurants inside)
 [...at(287,-27),stalin({lv:2,kind:1,k:3,sd:.4,wall:'#e0dbcf',plinth:'#8c857a',h:7.4,shape:1,roof:'#8e9293',shops:1,balconies:false,entrances:[at(279.6,-20.26),at(290.2,-20.22)]})],
 // Zheltoksan 138: five-storey brick house in the depth of the yard, warm tan plaster, pale grey hipped roof (satellite; frames at 262-307 m)
 [...at(288,-47),five('brick',{lv:5,kind:3,h:17,sd:.45,wall:'#d9b77e',plinth:'#7c6a58',shape:1,roof:'#7d888b',shops:2})],
 // the three-storey house before Kabanbai: ochre plaster, red-orange hipped roof, entrances from the street (satellite roof, frames at 307-334 m)
 [...at(323,-25),stalin({lv:3,kind:3,k:1,sd:.5,wall:'#d9be8d',plinth:'#7d6b59',h:11,shape:1,roof:'#a9584a',shops:2,entrances:[at(316,-18.8),at(332,-18.8)]})],
];

// ---------------------------------------------------------------- shop doors
// Zone fronts get a cover of cloth where the hash allows it; the kinds follow the shop signs of the pictures and the house pages (no names).
export const fronts=[
 // Zheltoksan 132: the six shop bays of the peach house (pharmacy, clothes, bar, butcher, groceries at the public pages of 2026)
 [...at(79.2,-18.64),4],[...at(94.2,-18.66),8],[...at(109.2,-18.68),15],[...at(124.2,-18.71),38],[...at(139.2,-18.73),0],[...at(154.2,-18.75),8],
 // Bogenbai 138: market, cafe and pizza at the foot of the cream house
 [...at(48.8,16.75),1],[...at(58,16.86),1],[...at(66,16.95),7],
];

// ---------------------------------------------------------------- paths from the doors to the pavements
const PATH=(a,w,c0,c1)=>[at(a-w/2,c0),at(a+w/2,c0),at(a+w/2,c1),at(a-w/2,c1)];
export const inlay=[
 // Zheltoksan 132: six shop doors and the house door between them
 ...[79.2,94.2,109.2,118.5,124.2,139.2,154.2].map(a=>[2,PATH(a,2.4,-18.85,-14.2)]),
 // Bogenbai 136 / Zheltoksan 126: three street doors
 ...[27.5,46.3,65.1].map(a=>[2,PATH(a,2.4,-18.9,-14.2)]),
 // Bogenbai 138: the three shop doors, the hotel door of Zheltoksan 121 and the shop door of Karasai 69
 ...[48.8,58,66,116.7,168.9].map(a=>[2,PATH(a,2.4,10.6,16.95)]),
 // Zheltoksan 136: two doors of the shop pavilion
 ...[279.6,290.2].map(a=>[2,PATH(a,2.4,-20.35,-13.6)]),
 // the three-storey house before Kabanbai: two street doors
 ...[316,332].map(a=>[2,PATH(a,2.4,-18.95,-13.4)]),
 // the low annex on the west side: its door
 [2,PATH(336.6,2.4,10.6,16.7)],
];

// ---------------------------------------------------------------- fences
/** the dark metal fence of the yard between 134 and 136, 1.4 m high, with a 5 m gate for the courtyard */
export const fences=[
 {kind:0,h:1.4,P:[at(224,-16.8),at(246,-16.8)]},
 {kind:0,h:1.4,P:[at(251,-16.8),at(276.4,-16.8)]},
];

// ---------------------------------------------------------------- map things in the way: a tree inside 138, a tree over the shop door of 138, a tree at the pavilion door
export const clear=[
 [[-1009.3,933.7],[-1004.7,933.7],[-1004.7,938.3],[-1009.3,938.3]],
 [...([[55.2,11.5],[56.8,11.5],[56.8,13.3],[55.2,13.3]]).map(([a,c])=>at(a,c))],
 [...([[289.0,-19.3],[290.5,-19.3],[290.5,-17.6],[289.0,-17.6]]).map(([a,c])=>at(a,c))],
];

// ---------------------------------------------------------------- trees
/** old street trees of the west row (missing on the map) and the gaps of the east row; kinds and heights follow the pictures, spacing is not even */
export const trees=[
 // east side: before 132 and 134 the map has almost no trees
 [24,-12.2,14.5,'elm'],[45,-12.3,16,'oak'],[57,-12.4,13,'street'],
 [78,-12.6,15.5,'elm'],[88,-12.3,18,'oak'],[99,-12.7,13.5,'elm'],[111,-12.4,17,'street'],[122,-12.8,14.5,'elm'],
 // east side near Kabanbai
 [333,-12.7,14,'elm'],[343,-12.4,17,'oak'],[357,-12.8,15.5,'street'],
 // west side: the whole middle was empty on the map
 [43,13.2,16,'oak'],[71.5,13.4,14.5,'elm'],[79,13.8,18,'street'],[90,13.4,15,'elm'],[100,13.9,19,'oak'],[110,13.2,13.5,'elm'],
 [127,13.7,17,'street'],[137,13.3,14,'elm'],[147,13.8,18.5,'oak'],[157,13.4,12.5,'birch'],[173,13.6,16,'street'],[178,13.2,14.5,'elm'],[185,13.7,17,'oak'],
 [222,11.2,16,'elm'],[233,11.4,18,'oak'],[245,11.0,14,'street'],[257,11.3,16.5,'elm'],[269,11.1,13.5,'elm'],[291,11.2,17,'oak'],
 [303,11.0,15,'street'],[325,11.4,14,'elm'],[362,13.3,13,'elm'],
].map(([a,c,h,k])=>[...at(a,c),h,k]);

// ---------------------------------------------------------------- lamps and signs
/** street lamps on the west kerb, filling the 130 m gaps of the map, and one on the east side */
export const lamps=[
 ...[76,108,214,246,280,314,342].map(a=>[...at(a,6.9),6.19,1]),
 [...at(232,-10.8),3.05,1],
];
export const things=[bin(at(108,-13.3),90)];

// shop fronts of the two houses that belong to the neighbouring tile; a wall is [point inside, left corner, right corner] in world metres
const WALL={
 n136:[...at(26,-60),...at(18.1,-18.46),...at(74.5,-18.63)],
 n136r:[...at(287,-27),...at(276.75,-20.3),...at(295.1,-20.21)],
};
const BLUE=[.055,.16,.38],RED=[.4,.07,.06],GREY=[.16,.22,.27],WARM=[.38,.08,.07];
const SHOP=[[4.8,6,'food'],[17.8,8.4,'clothes'],[35.8,7.2,'cafe'],[43,5,'pharmacy'],[51.6,7.6,'bakery']];

export function draw(kit){
 const wall=walls(kit,WALL).wall;
 // Bogenbai 136 / Zheltoksan 126: white-framed shop windows and blue fascia boards under the yellow four storeys (frames at 43-87 m)
 const A=wall('n136'),R=wall('n136r');
 if(A){
  shopSigns(kit,wall,[['n136',.5,9,3.55,0,BLUE],['n136',9.6,27.8,3.55,0,GREY],['n136',28.4,46.8,3.55,0,BLUE],['n136',47.2,55.8,3.55,0,WARM]]);
  for(const[u,w,trade] of SHOP)displayWindow(kit,A,u,w,{trade,bottom:.55,top:2.9,frame:[.62,.62,.58]});
  awning(kit,A,51.6,7.2,2.98,1.25,[.19,.14,.11]);
 }
 // Zheltoksan 136: the two-storey shop pavilion, a red and a blue board over its windows
 if(R){
  shopSigns(kit,wall,[['n136r',.6,9,3.6,0,RED],['n136r',9.35,17.9,3.6,0,BLUE]]);
  displayWindow(kit,R,9.0,5.4,{trade:'food',bottom:.6,top:2.9,frame:[.5,.5,.46]});
  displayWindow(kit,R,15.7,2.6,{trade:'cafe',bottom:.6,top:2.9,frame:[.5,.5,.46]});
 }
 const place=streetObjects(kit,at,[UX,UZ]);
 roadSign(place(112,-13.4),{kind:'parking',g:1,h:2.6});
 roadSign(place(150,-13.4),{kind:'parking',g:1,h:2.6});
 roadSign(place(214,-13.4),{kind:'cross',g:1,h:2.7});
}
