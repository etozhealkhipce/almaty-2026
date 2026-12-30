// Zone centre, Tole bi street, segment 5: Abylai Khan avenue to Nauryzbai Batyr street (x -948 to -1371, 425 m), both sides.
// Sources: OpenStreetMap outlines, storeys, doors and shop fronts; KartaView drives 6349993 and 6315625 (November 2022), 4904905 (March 2022),
// 6349993 of the same day, 6315609 at Nauryzbai, 7741001 and 7764297 (September 2023); 2GIS, krisha.kz and vlast.kz for the storeys and history of houses 63, 69, 70, 78, 82, 82A, 111;
// Esri World Imagery for roofs, parking aprons and the garden strip before 111.
// House looks: 97 three-storey cream classicism of 1937 (3 storeys on the picture, OSM had 2), 63 two-storey cream classic with arcade, 111 cream-yellow three-storey clinic,
// 71 two-storey cream-panel mall (Silk Way City), 70 four-storey glazed Children's World, 72 three-storey shops row, 76 four-storey school with red iron roof,
// 78 nine-storey house of 1974 (OSM had 2 storeys), 80 two-storey salmon classic, 82A two-storey brick office, 82 three-storey cream house with white pilasters,
// 69 eight-storey concrete office behind the mall. Not seen on any photograph: yards behind 76/74, the exact colours of 69 and 120, the third storey of 82 (OSM and 2GIS say 3, from the street reads 2).
import {stalin,streetLamp,board,fence,walls,planter,streetObjects} from './street-kit.js';
import {C} from './republic-parts.js';

const AX=-948,AZ=465,BX=-1371,BZ=511,L0=Math.hypot(BX-AX,BZ-AZ),U=[(BX-AX)/L0,(BZ-AZ)/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres west from Abylai Khan, b = metres north of the chord; the carriageway drifts about 3.5 m north along the stretch, so edges follow the raster */
export const at=(a,b)=>[r2(AX+a*U[0]+b*N[0]),r2(AZ+a*U[1]+b*N[1])];
const R=q=>q.map(p=>at(...p));
const mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** north and south edges of the carriageway, metres from the chord (checked on the tile raster) */
const KN=[[0,4.4],[60,4.6],[70,5.1],[255,5.1],[300,5.6],[350,6.1],[370,6.9],[425,7]],KS=[[0,-8.2],[160,-8.1],[180,-7.1],[255,-7.1],[275,-6.1],[330,-6.1],[350,-5.3],[380,-5.1],[400,-4.1],[425,-4.1]];
const kn=a=>mix(KN,a),ks=a=>mix(KS,a);

// ---------------------------------------------------------------- houses
export const houses=[
 // north side
 [...at(45,33),stalin({lv:3,kind:4,h:11.8,wall:'#e7d8b3',shape:0,sd:.55,plinth:'#9c8f7a'})],                 // 97, classicism 1937, cream with dentil cornice
 [...at(95,38),stalin({lv:2,kind:4,h:9.8,wall:'#e4d5b0',shape:0,sd:.62,plinth:'#a3947a',shops:2})],          // 63, two-storey cream classic with arcade, cafe
 [...at(210,45),stalin({lv:3,kind:4,h:11.4,wall:'#ecd9a3',shape:0,sd:.68,plinth:'#aa9a80',shops:2})],       // 111, cream-yellow clinic and offices
 [...at(309,75),{lv:8,kind:4,h:27.2,k:7,sd:.5,wall:'#d2cdc1',shape:0}],                                     // 69, eight-storey concrete office behind the mall
 [...at(360,55),{lv:2,kind:1,h:9,k:12,sd:.3,wall:'#e8e4d7',shape:0,shops:1}],                               // 71, mall: one tall storey of cream panels, glazed front, flat roof
 // south side
 [...at(35,-40),{lv:4,kind:1,h:15.4,k:5,sd:.35,wall:'#d9d8d2',shape:0,shops:2,bare:true}],                  // 70, Children's World: four storeys, glass and aluminium panels
 [...at(76,-28),stalin({lv:3,kind:3,h:11.2,wall:'#ded2b7',shape:0,sd:.7,plinth:'#92846f',shops:2})],       // 72, three-storey house with shops on the ground floor
 [...at(118,-27),{lv:1,kind:5,h:4.2,k:8,sd:.4,wall:'#d8ccb5',shape:1,roof:'#8a5142',shops:2}],              // 118, one-storey shop pavilion before Zheltoksan
 [...at(120,-60),{lv:4,kind:4,h:13.8,k:1,sd:.4,wall:'#d5ccb7',shape:0}],                                    // rear four-storey wing along the lane
 [...at(200,-70),{lv:4,kind:8,h:14.2,k:1,sd:.4,wall:'#e5d2a5',shape:1,roof:'#93483a'}],                     // 76, school 39, 1933, cream, red iron roof
 [...at(251,-70),{lv:2,kind:4,h:7.8,k:1,sd:.5,wall:'#d8cbb0',shape:0}],                                     // 74, two-storey wing of the school yard
 [...at(303,-43),{lv:9,kind:3,h:27.2,k:2,sd:.45,wall:'#c7c1b3',shape:0}],                                   // 78, nine-storey house of 1974 at Chaykovskogo
 [...at(327,-29),stalin({lv:2,kind:3,h:8.5,wall:'#dbab9e',shape:1,roof:'#7d5848',sd:.6,shops:2})],          // 80, two-storey salmon classic with shops
 [...at(367,-36),{lv:2,kind:4,h:7.8,k:0,sd:.4,wall:'#c7b6a1',shape:0}],                                     // 82A, two-storey brick office
 [...at(392,-35),stalin({lv:3,kind:3,h:10.8,wall:'#ecd8a1',shape:0,sd:.85,plinth:'#a8957a',shops:2})],      // 82, cream classic, white pilasters, cafes
 [...at(305,-84),{lv:3,kind:4,h:10.6,k:1,sd:.5,wall:'#d8cbb1',shape:0}]                                     // 95, three-storey house in the yard
];

// ---------------------------------------------------------------- ground: walks from the pavements to the doors across the front lawns
// [a0,a1, b0,b1]
const WALKS=[
 // 70 and 72: shop fronts along the south lawn, pavement edge at -15.5
 [20.8,23.4,-22.6,-15.2],[44.5,47.1,-22.3,-15.2],
 [57.4,60,-21.9,-15.2],[64.9,67.3,-21.4,-15.2],[79.9,82.3,-20.9,-15.2],[94.6,97.2,-20.5,-15.2],
 [104,110.8,-24.6,-22.2],
 // 63: across the parking apron to the arcade, north pavement edge at 12
 [70.3,72.7,11.7,30.9],[85.3,87.7,11.7,30.8],[93.2,95.6,11.7,30.7],[100.3,102.7,11.7,30.6],[107.1,109.5,11.7,30.5],
 [115.3,117.7,11.7,30.4],
 // 111: through the garden strip, north pavement edge at 12
 [166.6,169,11.7,41.6],[185,187.4,11.7,38.4],[202.8,205.2,11.7,40.1],[214,216.4,11.7,39.9],[228.3,230.7,11.7,39.4],[241.6,244,11.7,37.3],
 // 80, 82, 82A, school 76
 [324.3,326.7,-22.3,-10.2],
 [391,393.4,-17.1,-9.5],[364.6,367,-17.1,-10.3],
 [197,201,-49.9,-14.3]
];
export const inlay=WALKS.map(([a0,a1,b0,b1])=>[2,R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]])]);

// ---------------------------------------------------------------- planting and hedges
export const trees=[
 // before house 97: two clipped spruces and young elms in the garden behind the billboard
 [...at(14,18.4),6.6,3],[...at(25,18.6),7.3,3],[...at(30.5,21.8),13.5,'elm'],[...at(36.5,20.6),14.6,'oak'],[...at(42.5,21.6),12.2,'elm'],
 // in the yards of 69 and 95, where the map has none
 [...at(318.5,63.4),11.2,'elm'],[...at(320,86),13.8,'oak'],[...at(292.8,-70),12.4,'elm']
];
export const fences=[fence(R([[11.5,15.2],[27,15.6]]),2,1.05)];

// ---------------------------------------------------------------- street furniture
// hoardings: the big one before 97 (drive 2022), one at the mall corner, one at the Nauryzbai crossing
export const boards=[
 board(at(19,21.2),185,4,2),
 board(at(304.5,18.5),180,2,1),
 board(at(419,-13.6),196,7,2)
];
// signal gantries: over the westbound lanes before Zheltoksan and over the eastbound lanes after it; over the westbound lanes before Nauryzbai
export const masts=[
 [...at(128.5,9.8),265,10.5],
 [...at(158,-10.6),85,10.5],
 [...at(403,9.6),265,10.5]
];
// parked cars: along both kerbs where the drives show them, and in the parking aprons before 63 and the mall 71
const alongU=()=>[...U],alongE=()=>[-U[0],-U[1]],north=()=>[...N],south=()=>[-N[0],-N[1]];
const kerbS=[8,15,22,29,36,52,59,66,92,100,113,164,171,198,205,226,233,240,282,289,340,347,362,375,396],
 kerbN=[8,15,22,45,52,82,89,96,103,110,117,165,173,181,189,197,205,213,221,238,246],
 park63N=[63,65.8,68.6,71.4,74.2,77,82,84.8,87.6,99,101.8,104.6],
 park63S=[64,66.8,69.6,82.8,85.4,101.8,104.6],
 park71N=[306,308.8,311.6,314.4,317.2,328,330.8,333.6,344,346.8,349.6,358,360.8,363.6,372,374.8,377.6,388,390.8,393.6],
 park71S=[306,308.8,311.6,322,324.8,338,340.8,354,356.8,366,368.8,382,384.8,394];
export const cars=[
 ...kerbS.map(a=>[...at(a,ks(a)+1.3),...alongE()]),
 ...kerbN.map(a=>[...at(a,kn(a)-1.3),...alongU()]),
 ...park63N.map(a=>[...at(a,16.4),...north()]),
 ...park63S.map(a=>[...at(a,20.2),...south()]),
 ...park71N.map(a=>[...at(a,16.6),...north()]),
 ...park71S.map(a=>[...at(a,21.4),...south()])
];

// ---------------------------------------------------------------- what only the eye sees
// the long mall front (two straight pieces of the wavy footprint): cream panel wall under a pale coping, dark strip, terracotta entrance block with glass doors, colour boards (no firm names)
const WALL={mallW:[...at(380,55),...at(402.5,34),...at(354,34)],mallE:[...at(320,42),...at(344,33),...at(303.5,33)]};
export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),pale=[.62,.61,.57],cream=[.8,.785,.72],terra=[.56,.255,.14],charcoal=[.14,.145,.15],
  B=(W,u,h,o,l,hh,d,c)=>W.B(S.trim,u,h,o,l,hh,d,c);
 const shell=(W,from,to)=>{const L=W.L;
  W.B(S.trim,L/2,8.62,.14,L+.3,.44,.52,pale);
  W.B(S.trim,L/2,8.22,.08,L,.16,.14,pale.map(v=>v*.82));
  for(let u=from;u<to;u+=3.2)W.B(S.trim,u,6.35,.03,.06,3.7,.06,cream.map(v=>v*.76));
  for(const h of[4.62,7.9])W.B(S.trim,L/2,h,.04,L,.08,.1,cream.map(v=>v*.84));
 };
 const E=wall('mallE');
 if(E){shell(E,2,E.L-15.5);const L=E.L;
  B(E,L-15.4,4.5,.12,1.2,8.8,.28,charcoal);
  B(E,L-7.4,4.4,.1,13.6,8.8,.26,terra);
  B(E,L-7.4,4.55,.26,13.9,.22,.12,terra.map(v=>v*1.15));
  B(E,L-7.4,1.95,.24,3.6,3.6,.1,[.22,.1,.06]);
  E.B(S.gl,L-7.4,1.9,.3,2.9,3.1,.06,[.05,.06,.07]);
  B(E,L-7.4,1.9,.34,.07,3.1,.05,[.1,.1,.1]);
  B(E,L-7.4,2.4,.34,2.9,.06,.05,[.1,.1,.1]);
  B(E,L-7.4,5.6,.26,5.4,1.3,.26,[.5,.13,.32]);
  B(E,L-11.2,5.54,.26,1.1,.9,.24,[.8,.8,.78]);
  B(E,L-27,5.8,.1,5.2,1.35,.26,[.72,.48,.05]);
  B(E,L-27,6.86,.1,2.4,.3,.2,[.16,.14,.08]);
 }
 const N=wall('mallW');
 if(N){shell(N,2,N.L-2);
  B(N,10,5.5,.1,6.4,1.3,.26,[.55,.08,.07]);
  B(N,23.5,5.2,.1,4.2,1.1,.24,[.2,.3,.42]);
 }
 // terracotta planters along the terrace of the cafe in house 82
 const place=streetObjects(kit,at,U);
 if(kit.here(...at(392,-12)))for(const[a,l,h]of[[384.5,2.2,.62],[388.2,1.8,.6],[395.6,2.4,.66],[399.6,2,.6]])planter(place(a,-12.2),l,.65,h,C('#b0672c'));
}
