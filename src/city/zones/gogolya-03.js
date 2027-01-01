// Zone centre, Gogol street, segment 3 of 18: Nazarbayev avenue to Baiseitova street (both sides, 281 m).
// Outlines, addresses, storeys, trees, lamps, crossings, the two metro entrances of Zhibek Zholy station: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 6542985 of 9 January 2023 (eastward along the whole piece, bare trees), 6030217 of 5 September 2022 (green),
// 4926377 of 28 March 2022 (Nazarbayev corner), Esri World Imagery for roofs and yards; public pages (2GIS, metroalmaty.kz) name the houses and shops.
// Panfilov street is a wide pedestrian crossing, a 124 to 158: its paving and crossings are the map's, nothing extra is built there.
// Not seen on any picture: yard sides, roofs behind parapets, the inside of the metro pavilions, the backs of 60 and 78-102; they keep plain looks.
// Signs and shop fronts carry general kinds and words only, temporary 2022-2023 hoardings and trolley wires are not repeated.
// a = metres west from the middle of Nazarbayev avenue to the middle of Baiseitova street, b = metres north of the chord. Format: README.md here.
import {C} from './republic-parts.js';
import {five,stalin,walls,streetObjects,bench,bin} from './street-kit.js';

const A=[-580,-136], B=[-860,-109], L0=Math.hypot(B[0]-A[0],B[1]-A[1]), U=[(B[0]-A[0])/L0,(B[1]-A[1])/L0], N=[-U[1],U[0]], r2=v=>Math.round(v*100)/100;
/** a = metres west from Nazarbayev avenue, b = metres north of the chord */
export const at=(a,b)=>[r2(A[0]+U[0]*a+N[0]*b),r2(A[1]+U[1]*a+N[1]*b)];
const ring=(...P)=>P.map(p=>at(...p));

// ---------------------------------------------------------------- houses
/** Gogol 77 / Nazarbayev 85: seven storeys of grey-beige panels, flat grey roof, glazed loggias, air conditioners, dark shop band below */
const H77=five('panel',{lv:7,h:23.4,k:2,wall:'#c9c6ba',plinth:'#63615a',shape:0,roof:'#7b7b78',sd:.43,shops:1,balconies:true});
/** Gogol 87 / Panfilov 111, corner wing at Panfilov street: four storeys of brick, pale grey-yellow plaster, white trim, shallow grey-green hipped roof, cafes below */
const H87A=stalin({lv:4,h:14.1,wall:'#cfc6aa',plinth:'#6c6558',shape:1,roof:'#77817d',sd:.56,shops:1,balconies:false});
/** Gogol 87, western wing: the same house a shade warmer, ochre plaster, shops and services below */
const H87B=stalin({lv:4,h:14.1,wall:'#cfbf93',plinth:'#6b6252',shape:1,roof:'#747e7a',sd:.48,shops:1,balconies:false});
/** Panfilov 80 behind 77: five storeys of pale plaster under a hipped red-brown roof */
const H80=five('plaster',{lv:5,h:16.9,wall:'#d9c8a0',plinth:'#6f685c',shape:1,roof:'#8b4a3a',sd:.5,shops:0,balconies:false});
/** the low annex in the yard behind 77 (b 30-35): plain pale plaster */
const H77Y={kind:4,lv:1,h:4.4,k:8,sd:.35,wall:'#c7c2b4',plinth:C('#716d63'),shape:0,roof:'#7b7b76',balconies:false};
/** Gogol 58: two storeys of dark panels and glass with a white fascia band and large advert panels, flat roof, shops (OSM had one storey) */
const H58={kind:1,lv:2,h:8.6,k:12,sd:.42,wall:'#838789',plinth:C('#3e4042'),shape:0,roof:'#3e4143',shops:1,balconies:false};
/** Gogol 74 behind 58: seven storeys of cream plaster, white frames, string courses, steep red-terracotta hipped roof with dormers */
const H74={kind:3,lv:7,h:24.6,k:1,sd:.5,wall:'#d7c9a2',plinth:C('#6c6256'),shape:1,roof:'#874334',shops:0,balconies:false};
/** Panfilov 113 / Gogol 56: eight storeys of warm yellow-beige brick, white frames, glazed loggias, flat pale roof, polyclinic and shops below */
const H113={kind:3,lv:8,h:26.2,k:0,sd:.5,wall:'#d8c9a0',plinth:C('#6f685c'),shape:0,roof:'#8e8e8b',shops:1,balconies:true};
/** Panfilov 84 / Gogol 54, the metro engineering block: eight storeys of reinforced concrete, pale cream-grey walls, flat grey roof, regular windows */
const H54={kind:2,lv:8,h:26.0,k:0,sd:.45,wall:'#d3ccb9',plinth:C('#6a665d'),shape:0,roof:'#77756f',shops:0,balconies:false};
/** the two red-brown single-storey metro entrance pavilions of Zhibek Zholy station (windowless walls, portals drawn below) */
const HMET={kind:4,lv:1,h:4.9,k:15,sd:.3,wall:'#9a5a46',plinth:C('#5d3a2d'),shape:0,roof:'#5a4d48',shops:0,balconies:false,bare:true};
/** low shop pavilions before Panfilov: ochre and cream, flat roofs with high parapets, shops below */
const HS1={kind:4,lv:2,h:7.4,k:8,sd:.45,wall:'#c8a86a',plinth:C('#5a4c3b'),shape:0,roof:'#4b4b47',shops:1,balconies:false};
const HS2={kind:4,lv:2,h:7.4,k:8,sd:.5,wall:'#cdc2a4',plinth:C('#5a5449'),shape:0,roof:'#4a4c49',shops:1,balconies:false};

/** the low roof slab over the metro pavilions and the upper storeys of the engineering block: same colours as their parents */
const H54P={...H54,pass:true};
const HS2P={...HS2,pass:true};
const HMETP={kind:4,lv:1,h:4.2,k:15,sd:.3,wall:'#9a5a46',roof:'#5a4d48',shape:0,balconies:false,bare:true,pass:true};

export const houses=[
 // north side, east to west
 [...at(71,22),H77],[...at(181,20),H87A],[...at(231,21),H87B],
 [...at(113,66),H80],[...at(113,32),H77Y],
 // south side, east to west
 [...at(57,-38),HS1],[...at(95,-47),HS2],[...at(92,-37.5),HS2P],
 [...at(108,-34),HMET],[...at(118.4,-32),HMET],[...at(104.5,-41.3),HMET],
 [...at(112,-27),HMETP],[...at(115,-38),H54P],
 [...at(112,-95),H54],[...at(168,-48),H113],[...at(222,-28),H58],[...at(300,-44),H74]
];

// ---------------------------------------------------------------- trees
// The old row along the north kerb before 77 and 87 is missing from the map: planted from the 2023 drive, varied in kind, height and spacing, gaps at Panfilov and the lamps
export const trees=[
 [27.4,6.9,16.8,'street'],[34.6,7.2,14.2,'oak'],[41.5,6.8,18.6,'elm'],[54.3,7.0,15.4,'elm'],[62.1,6.9,19.1,'street'],
 [69.4,7.2,13.7,'birch'],[77.8,6.8,17.5,'elm'],[88.9,7.1,15.8,'oak'],[99.7,6.9,19.4,'street'],[108.2,7.0,14.6,'elm'],[116.4,6.8,17.2,'street'],
 [161.8,7.1,17.6,'elm'],[169.9,6.9,14.8,'oak'],[177.6,7.2,18.9,'street'],[186.4,6.8,13.9,'birch'],[194.8,7.0,19.3,'elm'],
 [203.1,7.1,16.1,'street'],[211.6,6.9,15.2,'oak'],[219.9,7.2,18.4,'elm'],[228.7,6.8,14.1,'birch'],[237.3,7.0,19.0,'street'],
 [245.8,7.1,16.3,'elm'],[253.9,6.9,17.5,'oak'],[261.2,7.0,13.8,'elm']
].map(([a,b,h,k])=>[...at(a,b),h,k]);

/** a bush of the map stands inside the wall of 77 */
export const clear=[ring([63.1,10.8],[67.5,10.8],[67.5,15.2],[63.1,15.2])];

// ---------------------------------------------------------------- street furniture
/** benches and bins on the south pavement before Gogol 58 (OSM points), facing the road */
export const things=[
 bench(at(222.0,-12.2),354),bench(at(229.2,-12.4),354),bench(at(236.5,-12.5),354),
 bin(at(218.6,-12.1),354),bin(at(241.2,-12.6),354)
];

// ---------------------------------------------------------------- the picture
const WALL={
 n77:[...at(71,22),...at(122,16),...at(21,15)],
 n87a:[...at(181,20),...at(207,13),...at(155,13)],
 n87b:[...at(231,22),...at(264,13),...at(212,13)],
 s58:[...at(222,-28),...at(191,-20),...at(254,-20)],
 s113:[...at(168,-48),...at(159,-19),...at(176,-19)],
 m1:[...at(103.6,-30),...at(101.9,-23),...at(105.6,-23)]
};
function band(S,W,y0,y1,c,o=.05,d=.1){W.B(S.trim,W.L/2,(y0+y1)/2,o,W.L+.04,y1-y0,d,c)}

export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // 77: dark shop band and pale cornice over the shops
 let W=wall('n77');
 if(W){
  band(S,W,0,3.34,C('#4a4b49'),.05,.1);
  band(S,W,3.34,3.52,C('#b9b6a8'),.1,.16);
  for(let u=8.5;u<W.L-4;u+=11.3)W.B(S.met,u,12.2,.11,.11,23.2,.14,C('#8b8c87'));
 }
 // 87: dark ground floor bands with pale cornices, both wings
 for(const k of ['n87a','n87b']){W=wall(k);if(W){
  band(S,W,0,3.24,C('#4f473c'),.05,.1);
  band(S,W,3.24,3.5,C('#d9cfb5'),.1,.18);
 }}
 // 113: blue-grey commercial band at the foot
 W=wall('s113');
 if(W){
  band(S,W,0,3.05,C('#374650'),.05,.1);
  band(S,W,3.05,3.28,C('#ccd0cb'),.1,.18);
 }
 // 58: modern two-storey front: dark panels, light fascia, big advert light boxes, pale piers at the shops
 W=wall('s58');
 if(W){
  const L=W.L,dark=C('#3f4345'),pale=C('#d7d8d3'),joint=C('#55595b'),frame=C('#2c2f31');
  band(S,W,0,.36,C('#313436'),.05,.1);
  band(S,W,3.55,7.45,dark,.06,.11);
  for(let u=1.2;u<L-1;u+=3.15)W.B(S.trim,u,5.5,.13,.07,3.9,.03,joint);
  band(S,W,7.45,8.5,pale,.12,.24);
  band(S,W,7.33,7.45,C('#9da1a0'),.14,.18);
  const ads=[[6.2,5.2,0],[14.3,4.6,1],[22.9,5.6,2],[31.8,4.9,3],[40.7,5.6,0],[49.4,4.7,1],[57.6,5.3,2]];
  const col=[C('#e9e7de'),C('#d4dfe3'),C('#ead9d0'),C('#d8e3d5')],ink=[[.42,.45,.47],[.32,.36,.4],[.5,.38,.33],[.36,.44,.38]];
  for(const[u,w,i] of ads){
   W.B(S.trim,u,5.52,.18,w+.26,2.66,.05,frame);
   W.B(S.trim,u,5.52,.205,w,2.36,.04,col[i]);
   W.B(S.met,u-w*.18,5.95,.235,w*.38,1.0,.02,ink[i]);
   W.B(S.trim,u+w*.24,5.15,.235,w*.34,.55,.02,[.62,.64,.63]);
   W.B(S.trim,u+w*.15,5.87,.235,w*.28,.18,.02,ink[i].map(v=>v*.8));
  }
  // pale piers between the shop bays
  for(let u=3.0;u<L-2;u+=6.6)W.B(S.trim,u,1.75,.06,.32,3.4,.12,C('#b8b9b4'));
 }
 // the red-brown metro entrance pavilion at Zhibek Zholy: dark glass portal, pale frame, stepped parapet, low steps and rails
 W=wall('m1');
 if(W){
  const red2=C('#ad6b54'),pale=C('#cfc8ba'),steel=C('#767a79'),dk=C('#232a2c');
  W.B(S.trim,W.L/2,1.45,.08,2.5,2.7,.14,pale);
  W.B(S.gl,W.L/2,1.4,.12,2.16,2.5,.06,[.045,.055,.062]);
  W.B(S.met,W.L/2,1.4,.165,.08,2.5,.04,pale.map(v=>v*.82));
  W.B(S.trim,W.L/2,4.42,.11,W.L+.24,.62,.24,red2);
  W.B(S.trim,W.L/2,4.98,.11,2.6,.48,.26,red2);
  W.B(S.trim,W.L/2,5.36,.11,1.5,.34,.28,red2);
  // steps before the door and two handrails
  const q=place(103.8,-23.05);
  if(q){
   q.B(S.trim,0,.42,.24,3.1,.46,.8,C('#b6b3a8'),false);
   q.B(S.trim,0,.95,.12,3.1,.24,.5,C('#a9a69b'),false);
   for(const u of [-1.48,1.48]){
    q.rod(S.met,[u,.05,1.42],[u,1.18,.95],.035,steel);
    q.rod(S.met,[u,.05,.04],[u,.05,1.42],.03,steel);
    q.rod(S.met,[u,1.15,.02],[u,1.15,.95],.03,steel);
   }
  }
 }
}
