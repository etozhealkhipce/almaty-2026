// Zone opera: Zheltoksan street, piece 6 of 11, from Kabanbai Batyr (z 1046) to Shevchenko (z 1415), 371 m, both sides.
// Outlines, storeys, doors and the addresses: OpenStreetMap (2026). Looks were only looked at:
// KartaView drive 6046249 (6 September 2022, northward, 22 frames), 6350153 (20 November 2022, at Kabanbai), 6312969 (4 November 2022, at Shevchenko);
// Esri World Imagery (roofs, courtyards, parking), 2GIS house pages (storeys: 144 is 4 in life, the map says 3; 122 is 3 and brick, the map says 5; 137 has 10 entrances;
// 148 is an administrative and restaurant block; 156 has a grocery open 24 h and a fur shop) and the city list of renewed fronts of December 2026
// (Zheltoksan 129/135, 137, 144, 156 and Kabanbai 122 are being renewed: the pictures are of 2022, the finished fronts were not found).
// The dense old trees hide most walls of 129, 131, 133, 137, 144 and 156 in every picture: colours and floors follow the 2022 frames and the air picture.
// Kabanbai 122 and the corner house 71 are drawn by opera-kabanbai-west.js and opera-shevchenko.js; this file only adds the street fronts and the yards of both.
// Not seen on any picture: the backs of all houses, the yard wing behind 144 (number 63), the south half of 148, and the small yard sheds.
// Sign words are taken from the game sheet, no firm names.
import {stalin,five,streetObjects,roadSign,bin,door,board,walls,displayWindow,sign,pickets,roadFrame} from './street-kit.js';

const X0=-1036,Z0=1046,X1=-1002,Z1=1415,L=Math.hypot(X1-X0,Z1-Z0),UX=(X1-X0)/L,UZ=(Z1-Z0)/L;
/** metres south from (-1036, 1046), metres west of the line (east is negative) */
export const at=(a,c)=>[X0+UX*a-UZ*c,Z0+UZ*a+UX*c];

// ---------------------------------------------------------------- houses
const PLASTER=(lv,wall,sd,o)=>five('plaster',{lv,kind:3,h:1.4+3.1*lv,wall,sd,plinth:'#7b766c',shape:1,roof:'#858684',shops:2,...o});
export const houses=[
 // Zheltoksan 129/135: five storeys of grey-beige plaster, shops on the ground floor (trees hide the walls in KartaView 6046249)
 [...at(70,24),PLASTER(5,'#cbc4b2',.44,{roof:'#878886'})],
 // 131: five storeys, cooler grey plaster, a hairdresser and a shop below
 [...at(102,24),PLASTER(5,'#c2c3bc',.52,{roof:'#7e8081'})],
 // 133: five storeys, weathered grey plaster, white window frames, enclosed loggias (frame at 188 m)
 [...at(141,25),PLASTER(5,'#b8b3a6',.38,{roof:'#77797a'})],
 // 137: the long five-storey house with the rounded corner at Zhambyl, flat grey roof, exhibition hall and cafes on the ground floor
 [...at(240,24),PLASTER(5,'#d5ccb8',.47,{shape:0,roof:'#7b7c79'})],
 // 144 / Zhambyl 63: three tall storeys of beige plaster, white surrounds, dark brown gabled roof, shops below (frames at 188 and 214 m; air picture)
 [...at(100,-27),stalin({lv:3,kind:3,k:1,sd:.5,wall:'#d9c8a4',plinth:'#807667',h:11,shape:2,roof:'#6d5546',shops:2,balconies:false})],
 // the south annex of 144 and its rear wing along Zhambyl (the map calls the wing 63), both behind the same trees
 [...at(163,-27),stalin({lv:1,kind:1,k:1,sd:.5,wall:'#dccba7',plinth:'#807667',h:4.2,shape:1,roof:'#6d5546',shops:1,balconies:false})],
 [...at(158,-48),stalin({lv:3,kind:3,k:1,sd:.53,wall:'#d6c5a1',plinth:'#807667',h:11,shape:2,roof:'#6d5546',shops:0,balconies:false})],
 // 148: the administrative and restaurant block at Zhambyl: three storeys of pale plaster with a flat grey roof, its dark gabled hall is drawn below
 [...at(230,-30),{lv:3,kind:1,k:7,sd:.45,wall:'#d8d4c6',plinth:'#8a8478',h:10.5,shape:0,roof:'#7e7f7b',shops:0}],
 // 156: four storeys of weathered cream plaster over a dark ochre foot, shallow balconies, pale hipped roof (frames at 324 and 349 m; air picture)
 [...at(322,-22),stalin({lv:4,kind:3,k:1,sd:.5,wall:'#d9c9a4',plinth:'#8d7658',h:14,shape:1,roof:'#a89f90',shops:2})],
 // the corner office at Shevchenko: four storeys, pale sand plaster, flat blue-grey roof (air picture; fronts hidden by trees)
 [...at(346,-27),{lv:4,kind:4,k:0,sd:.5,wall:'#dccdaf',plinth:'#8b8476',h:13.7,shape:0,roof:'#8e979c'}],
];

// ---------------------------------------------------------------- shop doors
// Trades follow the house pages and the 2022 frames (groceries, chemist, cafes, furs, clothes gallery); no names.
export const fronts=[
 // 129 branches 129/135: a sandwich bar during the day
 door(at(67.5,16.8),3),
 // 131: hairdresser
 door(at(96,17.0),13),
 // 133: a cafe and a small gallery near the corner of Zhambyl
 door(at(140.8,17.1),1),
 // 137: exhibition hall, coffee shop, bar, cafe, beauty salon along the street
 door(at(219,17.1),25),door(at(234,17.2),65),door(at(250,17.3),15),door(at(268,17.5),1),door(at(282,17.6),11),
 // 144: the row of shops between the entrances (clothes, food, chemist, coffee, cafe at the terrace)
 door(at(55.5,-21.2),8),door(at(79.8,-21.2),78),door(at(99.2,-21.2),4),door(at(120.5,-21.2),65),door(at(139.5,-21.2),1),
 // 148: restaurant and bar of the entertainment block, a cafe and fast food further south
 door(at(234,-14.5),2),door(at(244,-14.5),1),door(at(254,-14.5),15),door(at(263,-14.5),3),
 // 156: the grocery open round the clock and the fur shop
 door(at(320,-15.6),78),door(at(336,-15.7),8),
];

// ---------------------------------------------------------------- ways from the doors to the pavements
const PATH=(a,w,c0,c1)=>[at(a-w/2,c0),at(a+w/2,c0),at(a+w/2,c1),at(a-w/2,c1)];
const W_PATHS=[60.9,67.5,74.4,79.3,96,101.9,108.9,118.2,128.3,140.8,154.5].map(a=>[2,PATH(a,2.2,16.9,12.7)]);
const E137_PATHS=[219,234,250,268,282].map(a=>[2,PATH(a,2.4,17.2,12.9)]);
const E144_PATHS=[43.4,49.1,55.5,61.9,69.6,79.8,90.1,99.2,110.6,120.5,131.1,139.5,151.7].map(a=>[2,PATH(a,2.2,-21.25,-15.2)]);
const E148_PATHS=[234,244,254,263].map(a=>[2,PATH(a,2.4,-14.4,-12.8)]);
const E156_PATHS=[307.8,313.6,320,331.3,336].map(a=>[2,PATH(a,2.2,-15.85,-13.1)]);
export const inlay=[
 ...W_PATHS,...E137_PATHS,...E144_PATHS,...E148_PATHS,...E156_PATHS,
 // the paved café terrace in front of the corner of 144
 [2,PATH(151.5,16.5,-20.6,-17.0)],
];

// ---------------------------------------------------------------- things in the way
// the map puts a tree in the corner of the yard of 144 at Zhambyl
export const clear=[[at(171,-33.2),at(174.2,-33.2),at(174.2,-30.4),at(171,-30.4)]];

// ---------------------------------------------------------------- fences and the café terrace of 144
export const fences=[
 {kind:5,h:1.45,P:[at(143,-17.4),at(148.2,-17.4)]},
 {kind:5,h:1.45,P:[at(153.2,-17.4),at(160,-17.4)]},
];

// ---------------------------------------------------------------- trees
const e='elm',o='oak',s='street',w='birch';
/** missing trees of the west row on the grass before the ditch, the first metres of the east row, the last gap and trees of the yards; placed on the grass of the tile, heights from the air picture */
const KERB=[
 // west kerb row, between the mapped trees (97, 112, 132, 140, 146) and to Shevchenko
 [14,13.0],[26,8.4],[38,8.5],[51,8.6],[63,8.7],[75,8.9],[86,8.2],[106,8.4],[121,8.6],[158,9.0],[170,9.2],
 [212,9.5],[226,9.5],[240,9.4],[254,9.4],[268,9.4],[282,9.3],[296,9.3],[309,9.3],[322,9.0],[349,10.0],[361,11.0],
 // east kerb row near Kabanbai and before Shevchenko
 [24,-10.2],[358,-9.9],
];
const YARD=[
 // west yards behind 129, 131, 133 and 137 (grass, clear of sheds and walls)
 [58,36],[73,38],[86,34],[101,38],[113,35],[127,36],[139,38],[153,34],[165,34],
 [222,33],[238,33.5],[252,40],[267,40],[280,40],
 // west yard behind the corner house 71
 [302,50],[316,33],
 // east yards behind 144 and 156, and behind the corner house at Shevchenko
 [90,-41],[108,-45],[126,-46],[141,-43],
 [326,-37.5],[337,-40],
];
export const trees=[
 ...KERB.map(([a,b],i)=>[...at(a,b),13.2+(i*7%5)*1.15,[e,o,s,o,e][i%5]]),
 ...YARD.map(([a,b],i)=>[...at(a,b),11.5+(i*11%7)*.95,[e,s,o,e,s,o][i%6]]),
].filter(t=>Number.isFinite(t[0]));

// ---------------------------------------------------------------- lamps, boards, bins
export const lamps=[];
export const boards=[
 board(at(212,14.9),84,0,2),
 board(at(294,-16.8),264,4,1),
];
export const things=[bin(at(190,-16.2),180),bin(at(44,13.4),0)];

// ---------------------------------------------------------------- walls with shop boards
const WALL={
 n144:[...at(100,-27),...at(39.1,-21.2),...at(161.9,-21.2)],
 n148:[...at(230,-30),...at(198.5,-14.7),...at(269.6,-17.9)],
 n156:[...at(322,-22),...at(304.7,-15.5),...at(340.2,-15.8)],
};
const DARKBROWN=[.055,.045,.04],CREAM=[.55,.5,.4],BLACK=[.03,.03,.035],BLUE=[.08,.14,.18],GREEN=[.05,.14,.09],RED=[.25,.07,.06];
/** the dark gabled hall of Мята in the front of 148, the café terrace of 144 and the steel truss over the road before Shevchenko */
export function draw(kit){
 const {S,X,Z,here,box,rod}=kit,{wall}=walls(kit,WALL);
 // 148: dark cladding with a pale frame, gable end facing the street, big glazed shopfronts and a row of bulbs; no firm name
 const W=wall('n148');
 if(W){
  const c=16.5,w=27,base=7.1,apex=10.0,q=.14;
  W.B(S.trim,c,base/2,q,w,base,.12,DARKBROWN);
  S.trim.quad(W.at(c-w/2,base,.22),W.at(c+w/2,base,.22),W.at(c,apex,.22),W.at(c,apex,.22),[W.nx,0,W.nz],null,DARKBROWN);
  // pale timber corner piers and the eave board
  for(const u of[c-w/2+.35,c+w/2-.35])W.B(S.trim,u,(base+.2)/2,q+.1,.7,base+.4,.36,CREAM);
  W.B(S.trim,c,base+.02,q+.14,w+.5,.28,.42,[.09,.075,.06]);
  for(const u of[7.2,11.4,15.6,19.8,24,27.6])displayWindow(kit,W,u,3.5,{trade:u<12?'restaurant':u<20?'cafe':'showcase',bottom:.55,top:3.05,frame:[.11,.11,.12],offset:.30});
  W.B(S.trim,c,4.05,.20,24.5,.78,.26,BLACK);
  sign(kit,W,c,6.2,4.05,{text:'РЕСТОРАН',color:BLACK,height:.72,offset:.45,depth:.16});
  for(let u=c-w/2+1.2;u<=c+w/2-1.2;u+=2.1)W.B(S.met,u,4.78,.34,.16,.16,.1,[.62,.38,.1]);
  for(let i=0;i<6;i++)W.B(S.trim,c-w/2+1.5+i*(w-3)/5,.5,.06,w-3,.12,.14,CREAM.map(v=>v*.8));
 }
 // 144: the timber slat terrace of the café at the corner of Zhambyl, with two dark square umbrellas and a gap to walk in
 if(here(...at(150,-18.8))){
  const place=streetObjects(kit,at,[UX,UZ]);
  pickets(place(145.6,-17.4,0),5.2,{stone:[.16,.11,.08],wood:[.47,.31,.12],foot:.2,h:1.5,seed:2});
  pickets(place(156.6,-17.4,0),6.8,{stone:[.16,.11,.08],wood:[.47,.31,.12],foot:.2,h:1.5,seed:5});
  for(const[a,c] of [[146.2,-19.0],[155.2,-19.0]]){
   const[x0,z0]=at(a,c),Y=kit.y(x0,z0);
   box(S.met,x0-X,Y+1.35,z0-Z,UX,UZ,.06,2.7,.06,[.16,.15,.14],false);
   box(S.trim,x0-X,Y+2.62,z0-Z,UX,UZ,2.35,.13,2.35,[.11,.075,.05],true);
   box(S.trim,x0-X,Y+2.5,z0-Z,UX,UZ,2.5,.12,.18,[.28,.2,.14],true);
   box(S.trim,x0-X,Y+2.5,z0-Z,UX,UZ,.18,.12,2.5,[.28,.2,.14],true);
  }
 }
 // the old steel truss across the road at a ≈ 320 m, grey with rust (frames at 288, 324 and 349 m)
 roadFrame(kit,at(320,10.7),at(320,-11.7),{legs:[.15,.13,.11],foot:[.28,.22,.19],bays:20});
}
