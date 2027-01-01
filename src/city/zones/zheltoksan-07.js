// Zone opera: Zheltoksan street, piece 7 of 11, from Shevchenko (z 1415) to Abai avenue (z 1852), 439 m, both sides.
// Outlines, storeys, doors and shop addresses: OpenStreetMap (2026). Looks were only looked at:
// KartaView drive 6046249 (6 September 2022, 28 frames northward, the camera sits about 19 m south of its label in that drive),
// 6019513 (2 September 2022), 6312969 and 6315993 (November 2022, the corner at Shevchenko),
// Esri World Imagery (roofs: 159 has a pale blue-grey hipped roof, 164 a rust-red one, 155 a flat pale one);
// the house pages of the town (155 is the twelve-storey block of 2015 with offices on the ground floor, 162 a three-storey
// house of two entrances, 166 the six-storey clinic of neurology, 51/53 the medical block at Abai, 167 the house of the merchant
// Gavrilov, a monument of the early twentieth century, clad since the nineties). The dense old trees of 2022 hide almost every
// wall here: colours and storeys follow OSM tags, the frames and the air picture. Not seen on any picture: the back walls, the
// yard of 166, the south wall of 155 and the inside of the court in its middle. Signs are words of the game sheet, no firm names.
import {stalin,streetLamp,bench,bin,board,door} from './street-kit.js';

const X0=-1002,Z0=1415,X1=-962,Z1=1852,L=Math.hypot(X1-X0,Z1-Z0),UX=(X1-X0)/L,UZ=(Z1-Z0)/L;
/** metres south from (-1002, 1415), metres west of the line (east is negative) */
export const at=(a,c)=>[X0+UX*a-UZ*c,Z0+UZ*a+UX*c];

// ---------------------------------------------------------------- the houses
export const houses=[
 // Shevchenko 76: three storeys of pale yellow plaster, hipped grey roof, deep in the yard behind 158
 [...at(30,-39),stalin({lv:3,kind:3,k:1,sd:.52,wall:'#dfcb8c',plinth:'#8a8376',h:11,shape:1,roof:'#9b9d9e',shops:0,balconies:false})],
 // 158: three storeys, yellow-ochre plaster, dark plinth, hipped grey roof, white frames, a row of small shops below
 [...at(47,-24),stalin({lv:3,kind:3,k:1,sd:.56,wall:'#dcc57c',plinth:'#75684f',h:11,shape:1,roof:'#8d9193',shops:2,balconies:false})],
 // 160: four storeys of ochre plaster over a dark ochre foot, brown-red hipped roof, white frames, glazed balcony stacks, AC units
 [...at(101,-23),stalin({lv:4,kind:3,k:1,sd:.5,wall:'#c9b378',plinth:'#86765b',h:14,shape:1,roof:'#6f4d4d',shops:2,balconies:true})],
 // 162: three storeys, pale cream plaster, white pilasters, hipped grey roof, a boutique and a cafe below (two entrances)
 [...at(158,-25),stalin({lv:3,kind:3,k:1,sd:.46,wall:'#e0d5ab',plinth:'#7c7466',h:11,shape:1,roof:'#a3a5a5',shops:2,balconies:false})],
 // 164: four storeys, ochre plaster over a dark taupe plinth, rust-red hipped roof, shops along the street, L-wing east
 [...at(250,-26),stalin({lv:4,kind:3,k:1,sd:.6,wall:'#cdbb8c',plinth:'#71655a',h:14,shape:1,roof:'#8a4b36',shops:2,balconies:true})],
 // the low retail pavilion before 164, a cafe patio under dark awnings at the corner of Kurmangazy
 [...at(221,-23),stalin({lv:2,kind:1,k:3,sd:.4,wall:'#dcd2bb',plinth:'#6f6254',h:7.4,shape:1,roof:'#6c5b4e',shops:1,balconies:false})],
 // 166: the clinic: six storeys of pale cream plaster, flat roof, rows of windows and dark glazed loggias, set back with a yard
 [...at(320,-38),stalin({lv:6,kind:3,k:1,sd:.4,wall:'#d6cdb0',plinth:'#7d7566',h:20,shape:0,roof:'#7a5a4c',shops:0,balconies:true})],
 // 155: the twelve-storey block of 2015 (Ak Alem) between Shevchenko and Kurmangazy, pale grey plaster, flat pale roof,
 // offices on the ground floor, an open court in the middle of its front
 [...at(74,26),{lv:12,kind:2,k:11,sd:.45,wall:'#d9d5c9',plinth:'#8a867c',h:38.9,shape:0,roof:'#b6b9b8',shops:2,balconies:true}],
 // 159: five storeys of pale cream plaster on a dark brown shop foot, hipped pale grey roof, three entrances from the pavement
 [...at(242,22),stalin({lv:5,kind:3,k:1,sd:.44,wall:'#e2d8bd',plinth:'#4d4238',h:16.9,shape:1,roof:'#8d9a9d',shops:1,balconies:true})],
 // the two-storey office before 155: pale grey plaster, hipped grey roof, behind an iron fence
 [...at(50,25),stalin({lv:2,kind:4,k:1,sd:.5,wall:'#c6c5bb',plinth:'#7e7c72',h:7.4,shape:1,roof:'#8a8d8d',shops:2,balconies:false})],
 // the small one-storey service house in the same plot
 [...at(33,25),{lv:1,kind:5,k:4,sd:.4,wall:'#d6ccb0',plinth:'#7e776a',h:4.2,shape:1,roof:'#8f9190',shops:0,balconies:false}],
 // the three-storey flat-roofed office after 155
 [...at(164,26),stalin({lv:3,kind:4,k:1,sd:.5,wall:'#d9d0b8',plinth:'#7e7668',h:10.5,shape:0,roof:'#7c7c78',shops:2,balconies:false})],
 // 167: the house of the merchant Gavrilov, a monument of the early twentieth century, three storeys in depth, hipped roof hidden by trees
 [...at(334,29),stalin({lv:3,kind:4,k:1,sd:.5,wall:'#ddc894',plinth:'#857a66',h:10.5,shape:0,roof:'#7c7a76',shops:0,balconies:false})],
 // the two-storey office between 159 and 167
 [...at(297,27),stalin({lv:2,kind:4,k:1,sd:.5,wall:'#d6d0bc',plinth:'#7f786b',h:7.4,shape:1,roof:'#8a8c8c',shops:0,balconies:false})],
 // Abai 51/53: three storeys of ochre plaster, hipped dark brown roof, the medical block north of the avenue
 [...at(384,22),stalin({lv:3,kind:4,k:1,sd:.5,wall:'#dcc68a',plinth:'#7d7260',h:11.2,shape:1,roof:'#6f5546',shops:0,balconies:false})],
];

// ---------------------------------------------------------------- ways from the doors to the pavements
const PATH=(a,w,c0,c1)=>[at(a-w/2,c0),at(a+w/2,c0),at(a+w/2,c1),at(a-w/2,c1)];
export const inlay=[
 // 158
 [2,PATH(32.2,1.4,-17.1,-13.1)],[2,PATH(37.8,2.0,-17.1,-13.1)],[2,PATH(48.6,1.6,-17.1,-13.1)],[2,PATH(56.2,2.0,-17.1,-13.1)],[2,PATH(60.3,1.4,-17.1,-13.1)],
 // 160, the coffee shop with its wider terrace walk
 [2,PATH(86.4,1.6,-17.1,-13.1)],[2,PATH(92.4,2.0,-17.1,-13.1)],[2,PATH(110.8,3.2,-17.1,-13.1)],
 // 162
 [2,PATH(144.3,2.0,-18.6,-14.2)],[2,PATH(152.5,1.6,-18.6,-14.2)],[2,PATH(163.1,2.0,-18.6,-14.2)],
 // 164 and its pavilion
 [2,PATH(221.4,2.6,-18.6,-13.6)],[2,PATH(242.6,1.6,-18.6,-13.6)],[2,PATH(258.6,1.6,-18.6,-13.6)],[2,PATH(272.6,1.6,-18.6,-13.6)],
 // 166: three walks from the clinic doors across the front yard
 [2,PATH(300.9,2.0,-32.6,-13.8)],[2,PATH(326.1,2.6,-32.6,-13.8)],[2,PATH(351.2,2.0,-32.6,-13.8)],
 // 155, the office building and its south wing
 [2,PATH(71.8,1.6,18.2,14.2)],[2,PATH(130.8,1.6,18.2,14.2)],[2,PATH(139.3,2.2,18.2,14.2)],[2,PATH(142.8,1.6,18.2,14.2)],
 // 159: the shop row sits right on the pavement
 [2,PATH(223.5,1.8,14.5,10.9)],[2,PATH(225.2,1.6,14.5,10.9)],[2,PATH(242.2,1.8,14.5,10.9)],[2,PATH(246.2,1.6,14.5,10.9)],[2,PATH(260.9,1.8,14.5,10.9)],
 // small houses of the west side
 [2,PATH(33.1,1.6,18.2,15.1)],[2,PATH(46.9,2.0,18.2,14.5)],[2,PATH(163.9,2.0,17.4,14.8)],
];

// ---------------------------------------------------------------- shop fronts on top of the map
// the clinic door of 166 (the town's list of the medical centre; no name)
export const fronts=[door(at(326,-31.8),18)];

// ---------------------------------------------------------------- things in the way
export const clear=[
 // the map puts two trees inside 164 and its corner
 [at(240.5,-18),at(245,-18),at(245,-12.5),at(240.5,-12.5)],
 [at(210,-29.5),at(215.5,-29.5),at(215.5,-24),at(210,-24)],
];

// ---------------------------------------------------------------- trees
const E='elm',O='oak',S='street';
/** old trees of the east row between Shevchenko and Kurmangazy (the map has none there) and gaps of the west kerb row */
const ROW=[
 // east verge before 158, 160 and 162: uneven steps of 4 to 14 m, sizes 13 to 19 m
 [25,-15.0,15.5,O],[29.5,-14.6,13.2,S],[40,-13.9,17.8,E],[51,-14.5,14.6,O],[64.5,-14.7,18.6,E],[76,-15.2,13.8,S],[81,-15.6,16.9,O],
 [97,-14.6,15.2,E],[103.5,-14.8,19.1,O],[118,-14.6,14.4,S],[128.5,-15.9,17.3,E],[136,-15.3,15.8,O],[159.5,-15.7,18.2,E],
 [175.5,-15.4,14.9,S],[184,-15.9,17.1,O],[197,-15.5,16.3,E],[205.5,-16.0,13.7,O],[213,-15.2,18.8,E],
 // west strip between ditch and pavement where the map leaves holes
 [70,10.4,14.2,O],[88.5,10.2,15.8,E],[95.5,10.5,18.9,O],[174.5,10.3,14.6,S],[183,10.5,17.2,E],
 // west kerb before 159 where the map has the row on the road edge
 [231,8.4,15.0,E],[239,8.2,17.5,O],[249,8.5,14.0,S],[256,8.3,16.8,E],
 [318.5,10.4,17.2,E],[326,10.2,14.3,O],[334,10.5,18.0,E],[353.5,10.3,15.9,S],
];
export const trees=ROW.map(([a,b,h,k])=>[...at(a,b),h,k]);

// ---------------------------------------------------------------- lamps, boards, stops
export const lamps=[
 streetLamp(at(196,13.4),0),streetLamp(at(214,-10.8),Math.PI),streetLamp(at(306.5,10.6),0),streetLamp(at(392,-10.9),Math.PI),
];
export const boards=[
 board(at(256,-11.6),178,5,2),
 board(at(286.5,-11.4),176,2,1),
];

// ---------------------------------------------------------------- what stands on the pavement
const SIDE=264;
const shelter=(a,b,h)=>[...at(a,b),h,'stop'];
export const things=[
 // the bus stop of the map at a 50 on the east side, its shelter, bin; the second stop before the clinic at a 360 (frames at 356 and 375)
 shelter(49.5,-10.7,SIDE),bin(at(52.6,-10.5),SIDE),
 shelter(360,-10.6,SIDE),bin(at(356.6,-10.4),SIDE),bench(at(364.4,-11.0),SIDE),
 // bins at the crossings of Kurmangazy and Abai as on the map
 bin(at(172.5,-14.2),SIDE),bin(at(211.5,12.6),0),bin(at(419.5,-15.0),SIDE),
];
