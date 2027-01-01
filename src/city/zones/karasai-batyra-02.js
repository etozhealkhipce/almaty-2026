// Zone opera: Karasai Batyr street, second piece, from Shokan Valikhanov to Nazarbayev avenue, both sides, 424 m.
// Outlines, storeys and addresses: OpenStreetMap, November 2026. Roof shapes, roof colours, yards and drives: Esri World Imagery, 2025-2026.
// There is no KartaView drive along this piece: drives 6312985 (Kunaev, 2022), 6046249 and 4812393 (Nazarbayev, 2022) only look across it.
// Two photographs were found: Wikimedia Commons, house 125 Tulebaeva (15 January 2020: grey precast panels, dark plinth, brown door, plaques)
// and the Kunaev house museum next door at 117 (same day: beige plaster, dark red plinth, grey roof). House 119 Tulebaeva is described by
// 2GIS and Zakon.kz: two storeys, brick, three entrances, built 1969; house 125 by 2GIS: four storeys, three entrances; house 124 Nazarbayev
// by 2GIS: four storeys of brick, three entrances, 1940. Museums at Tulebaeva 125 and 130 from their own pages.
// Walls and balconies of the other houses are a modest guess from the map colours, the storeys and the usual houses of the quarter.
// The park between Kunaev and Tulebaeva, its fountain and benches are on the map; the benches come from public/props/places.bin. Format: README.md here.
import {C} from './tall-kit.js';
import {five,stalin,walls,conditioner,wallStain} from './street-kit.js';

// ---------------------------------------------------------------- houses
const low=(o)=>({lv:2,kind:3,k:8,sd:.4,shape:1,balconies:false,...o});
export const houses=[
 // 108/99, four storeys of grey-beige plaster under a brown metal roof, four entrances to the street
 [-139.3,738.6,stalin({lv:4,h:14,wall:'#bdb799',plinth:'#7b7062',roof:'#8f7070',sd:.5})],
 // 108 Kunaev: the one-storey registry office at the west end of the long house
 [-186,745,{lv:1,kind:4,k:8,sd:.5,h:4.2,shape:0,wall:'#d8b98a',plinth:C('#8a7a62'),roof:'#4f6a5c',balconies:false}],
 // 110, five storeys of pale concrete panels, flat grey roof, three entrances to the street
 [-170,810,five('panel',{lv:5,h:17,wall:'#c9c5b6',plinth:'#77736a',shape:0,roof:'#9a9d9f',sd:.7})],
 // 42 and 121, six storeys of beige plaster with red hipped roofs at the corner of Kunaev
 [-242.9,802.8,stalin({lv:6,h:20,wall:'#d0c0a2',plinth:'#7a6b5a',roof:'#9c4d46',sd:.42})],
 [-260.1,825.3,stalin({lv:6,h:20,wall:'#d0c0a2',plinth:'#7a6b5a',roof:'#9c4d46',sd:.44})],
 // 48, the little yellow two-storey house with a dark red hipped roof in the middle of the park side
 [-290.9,808.4,low({lv:2,kind:5,h:8,wall:'#e5d676',plinth:C('#8a7a5c'),roof:'#714141'})],
 // 138, four storeys of beige plaster under a red hipped roof on Tulebaeva
 [-317.3,827.6,stalin({lv:4,h:13.7,wall:'#d8c6a8',plinth:'#7d6a58',roof:'#a85a55',sd:.5})],
 // 52, two storeys of pale plaster with a red hipped roof and a small blue porch
 [-390.4,817.4,stalin({lv:2,h:8,wall:'#dccfae',plinth:'#7c6c58',roof:'#9a4b46',sd:.55,balconies:false,kind:4})],
 // 122 Nazarbayev, the two-storey National Press Club at the corner of the avenue, pale yellow under a dark red roof
 [-445.3,798.9,stalin({lv:2,h:7.4,wall:'#dcd1a7',plinth:'#7b6a55',roof:'#7a4a48',sd:.5,balconies:false,kind:4})],
 // 124 Nazarbayev, four storeys of yellow brick, 1940, three entrances, bars on the ground floor
 [-446.9,835.5,stalin({lv:4,h:14,wall:'#e6e0b7',plinth:'#7e6a52',roof:'#7a4d4a',sd:.5})],
 // 120 Furmanova, four storeys of grey-green plaster, 1940, pale grey metal roof with roof lights
 [-450,760,stalin({lv:4,h:14,wall:'#8e927c',plinth:'#67665a',roof:'#a8a9a7',sd:.5})],
 // 119 Kunaev / 47 Karasai, five storeys of grey-beige plaster, light grey hipped roof, three entrances to Kunaev
 [-246.2,733.1,five('plaster',{lv:5,h:17,wall:'#a79986',plinth:'#756b5e',shape:1,roof:'#a9a9a6',sd:.5})],
 // 130 Tulebaeva, the Musrepov museum in a five-storey house of beige plaster with a grey roof, three entrances to the park
 [-295.9,757.4,five('plaster',{lv:5,h:15,wall:'#c9bca6',plinth:'#7a6f5f',shape:1,roof:'#858585',sd:.5})],
 // 128 Tulebaeva, five storeys of the same beige plaster behind it, dark red-brown hipped roof
 [-323.6,723.8,five('plaster',{lv:5,h:17,wall:'#c9bca6',plinth:'#7a6f5f',shape:1,roof:'#6b3a36',sd:.45})],
 // 119 Tulebaeva, the memorial apartment of D. Kunaev: two storeys of white plaster on a dark red plinth, built 1969, three entrances to Tulebaeva
 [-410,770,five('plaster',{lv:2,h:7.4,wall:'#e6e0d2',plinth:'#7d4a3e',shape:1,roof:'#9a9a96',sd:.5,entrances:[[-376.36,744],[-375.5,755],[-374.32,770]]})],
 // 120A Furmanova, one low storey in the yard behind it
 [-424.5,731.2,low({lv:1,kind:5,h:4.2,wall:'#d8c8a4',plinth:C('#8a7a62'),roof:'#4f5f56'})],
 // the private one-storey house in the trees north of 130
 [-276.6,721.7,low({lv:1,kind:5,h:4.2,wall:'#e6d2a0',plinth:C('#8a7a62'),roof:'#8a5340'})],
 // 125 Tulebaeva, the Mukanov museum: four storeys of grey precast panels, dark plinth, three entrances to Tulebaeva
 [-361.3,858.5,five('panel',{lv:4,h:14,wall:'#8b8576',plinth:'#4f4b45',shape:1,roof:'#a9a9a6',sd:.75,entrances:[[-360.2,848],[-358.7,866],[-357.5,880]]})],
 // 38, the five-storey house along Valikhanov at the south-west corner of the piece
 [-85,850,five('plaster',{lv:5,h:16.9,wall:'#c7bca3',plinth:'#7a7164',shape:1,roof:'#a8a8a5',sd:.45})],
 // 39 Karasai, five storeys behind the long 108/99, brown-red hipped roof
 [-130.1,697.3,five('plaster',{lv:5,h:17,wall:'#d5cda4',plinth:'#7a7164',shape:1,roof:'#86563c',sd:.5})],
 // the one-storey shop in the yard behind 110
 [-173.9,839.6,{lv:1,kind:1,k:8,sd:.5,h:4.2,shape:1,wall:'#e3d8bd',plinth:C('#8a7f6c'),roof:'#56645c',balconies:false}]
];

// ---------------------------------------------------------------- yard trees that the general court rule no longer plants around described houses
export const trees=[
 [-473,838.4,12.2,0],[-468.3,816.2,11,0],[-467.6,728.5,14.2,0],[-463.5,761,8.9,0],[-460.2,787,9.7,0],[-454.7,860.8,11.4,0],[-438.8,811,3.6,0],[-438.3,819.1,1.1,4],[-437.8,826.9,1.4,4],[-423.9,811.4,13.5,0],[-421.3,835.7,12.5,0],[-409.5,827.8,12.8,0],[-400.6,744.6,10.3,0],[-399,738.9,14.2,0],[-384.3,862.9,14.6,0],[-322.6,773.6,1.3,4],[-315.7,772.8,1.1,4],[-315.2,712,13.1,0],[-309,772.2,1.7,4],[-297.3,749.8,12,0],[-290.2,749.3,11.4,0],[-286.6,821.5,8.6,0],[-281.5,749.3,10.8,0],[-280.5,769.7,3.9,0],[-273.6,768.6,1.5,4],[-265.3,768,1.5,4],[-256.3,708.4,12,0],[-255.6,718.4,14.3,0],[-252.6,736.8,14.4,0],[-248.8,820.9,5,0],[-241.7,847.8,8.3,0],[-238.7,813.7,1.5,4],[-237.3,851.1,9.2,0],[-236.4,822.2,7.5,0],[-233.7,706.8,1.5,4],[-232.4,715.2,4.8,0],[-231.6,722.5,1.5,4],[-230.7,734.8,1.2,4],[-229.4,742.8,1.3,4],[-228.8,748,4,0],[-227.9,756.2,5.1,0],[-198.2,715.2,15.5,0],[-180.6,788.1,1.3,4],[-167.6,787.1,1.5,4],[-144.2,715.7,12,0],[-128.3,825.3,9.1,0],[-127,834.4,8.7,0],[-109.5,753.2,11.1,0],[-107.1,687.2,9.8,0],[-83,708.9,14.4,0]
];

// ---------------------------------------------------------------- walks from the doors to the pavements, laid where the court rule no longer walks
export const inlay=[
 [2,[[-148.14,710.26],[-147.08,721.01],[-145.79,720.88],[-146.85,710.14]]],
 [2,[[-424.36,726.04],[-424.95,720.02],[-426.24,720.14],[-425.65,726.16]]],
 [2,[[-337.78,733.66],[-340.56,733.99],[-340.41,735.28],[-337.62,734.95]]],
 [2,[[-339.83,716.11],[-342.11,716.38],[-341.96,717.67],[-339.67,717.4]]],
 [2,[[-271.24,766.31],[-270.72,771.59],[-269.43,771.46],[-269.95,766.19]]],
 [2,[[-295.74,768.71],[-295.22,773.99],[-293.93,773.86],[-294.45,768.59]]],
 [2,[[-320.14,771.16],[-319.62,776.44],[-318.33,776.31],[-318.85,771.04]]],
 [2,[[-235.38,711.39],[-229.86,710.78],[-230.01,709.49],[-235.52,710.1]]],
 [2,[[-232.98,732.34],[-227.96,731.78],[-228.1,730.49],[-233.12,731.05]]],
 [2,[[-230.68,753.29],[-225.91,752.76],[-226.05,751.47],[-230.82,752]]],
 [2,[[-105.39,747.26],[-104.68,754.53],[-103.38,754.4],[-104.1,747.14]]],
 [2,[[-127.89,749.46],[-127.2,756.48],[-125.91,756.35],[-126.6,749.34]]],
 [2,[[-150.44,751.61],[-149.7,759.13],[-148.41,759],[-149.15,751.49]]],
 [2,[[-172.94,753.81],[-172.23,761.08],[-170.93,760.95],[-171.65,753.69]]],
 [2,[[-389.95,812.02],[-390.25,805.98],[-391.55,806.04],[-391.25,812.08]]],
 [2,[[-326.32,841.36],[-328.11,841.55],[-327.97,842.84],[-326.18,842.65]]],
 [2,[[-329.07,814.81],[-331.11,815.02],[-330.97,816.32],[-328.93,816.1]]],
 [2,[[-174.16,789.84],[-174.64,784.56],[-175.94,784.68],[-175.45,789.96]]],
 [2,[[-150.86,787.74],[-151.34,782.46],[-152.64,782.58],[-152.15,787.86]]],
 [2,[[-440.79,816.39],[-431.53,815.54],[-431.65,814.24],[-440.91,815.1]]],
 [2,[[-439.19,833.64],[-429.93,832.79],[-430.05,831.49],[-439.31,832.35]]],
 [2,[[-185.81,844.96],[-189.59,845.28],[-189.48,846.58],[-185.69,846.25]]],
 [2,[[-83.99,794.79],[-78.46,794.32],[-78.58,793.02],[-84.11,793.5]]],
 [2,[[-82.04,817.04],[-76.02,816.52],[-76.13,815.23],[-82.16,815.75]]],
 [2,[[-80.09,839.29],[-73.57,838.73],[-73.68,837.44],[-80.21,838]]],
 [2,[[-376.22,744.64],[-369.94,744.16],[-370.04,742.86],[-376.32,743.35]]],
 [2,[[-375.38,755.64],[-369.09,755.16],[-369.19,753.86],[-375.48,754.35]]],
 [2,[[-374.22,770.64],[-367.94,770.16],[-368.04,768.87],[-374.32,769.35]]],
 [2,[[-360.1,848.64],[-357.06,848.38],[-357.17,847.09],[-360.21,847.35]]],
 [2,[[-358.57,866.64],[-355.03,866.35],[-355.14,865.05],[-358.68,865.35]]]
];

// ---------------------------------------------------------------- openings in the two front fences where the walks to the doors cross them
export const clear=[
 [[-186.9,787.5],[-185.9,787.5],[-185.9,788.5],[-186.9,788.5]],
 [[-405,809.7],[-404,809.7],[-404,810.7],[-405,810.7]]
];
export const fences=[
 {kind:0,h:1.8,P:[[-136.5,783.8],[-150.85,785.008]]},
 {kind:0,h:1.8,P:[[-152.15,785.117],[-174.15,786.969]]},
 {kind:0,h:1.8,P:[[-175.45,787.079],[-186.4,788],[-186.4,791]]},
 {kind:0,h:1.8,P:[[-412.3,868.8],[-415.1,839.2],[-417.9,811.8],[-404.5,810.2],[-391.4,808.657]]},
 {kind:0,h:1.8,P:[[-390.1,808.504],[-364.6,805.5],[-361.6,831.5]]}
];

// ---------------------------------------------------------------- picture: plaques, the belt of 125, the fountain of the park
const GRAN=[.055,.055,.058],BRONZE=[.34,.27,.16],GOLD=[.5,.4,.16],BLUE=[.05,.13,.3],STONE=[.27,.265,.255],STONE2=[.3,.29,.28];
export function draw(kit){
 const{S,X,Z,here,y,box}=kit;
 const {wall}=walls(kit,{
  // house 130 west end, looking at Tulebaeva: five memorial plaques from the map
  p130:[-300,760,-333,759.6,-331.8,772.3],
  // house 119 Tulebaeva east wall: the plaque to D. Kunaev and a small museum board
  p119:[-385,755,-374.3,770.3,-376.9,737.1],
  // house 125 Tulebaeva east wall: the red-brown belt over the dark plinth and the museum plaques
  p125:[-365,858,-357,885.9,-361.6,831.5],
  // 122 Nazarbayev, the two-storey press club: four walls for seams, wear and air conditioners
  w122:[-445.3,798.9,-455.9,793.7,-454.8,806.0],n122:[-445.3,798.9,-435.9,792.0,-455.9,793.7],
  s122:[-445.3,798.9,-454.8,806.0,-434.8,804.2],e122:[-445.3,798.9,-434.8,804.2,-435.9,792.0]
 }),W={p130:wall('p130'),p119:wall('p119'),p125:wall('p125'),w122:wall('w122'),n122:wall('n122'),s122:wall('s122'),e122:wall('e122')};
 if(W.p130){const w=W.p130;for(const u of[1.4,3.4,6.4,8.4,11.4]){
  w.B(S.trim,u,1.72,.04,.58,.76,.08,GRAN);
  w.B(S.met,u,1.72,.085,.44,.6,.03,BRONZE);
  w.B(S.met,u,1.9,.1,.26,.26,.02,GOLD);
 }}
 if(W.p119){const w=W.p119;
  w.B(S.trim,4.8,1.78,.04,.64,.84,.08,GRAN);
  w.B(S.met,4.8,1.78,.085,.5,.68,.03,BRONZE);
  w.B(S.met,4.8,1.96,.1,.3,.3,.02,GOLD);
  w.B(S.trim,2.8,1.55,.04,.46,.62,.08,BLUE);
  w.B(S.trim,2.8,1.77,.085,.36,.12,.02,[.55,.55,.52]);
 }
 if(W.p125){const w=W.p125;
  w.B(S.trim,23.2,1.78,.04,.62,.82,.08,GRAN);
  w.B(S.met,23.2,1.78,.085,.48,.66,.03,BRONZE);
  w.B(S.met,23.2,1.98,.1,.28,.28,.02,GOLD);
  w.B(S.met,23.2,1.78,.1,.16,.24,.02,[.16,.12,.08]);
  w.B(S.trim,25.6,1.55,.04,.44,.6,.08,BLUE);
  w.B(S.trim,25.6,1.76,.085,.34,.11,.02,[.55,.55,.52]);
 }
 // 122 Nazarbayev: a plaster seam between the storeys, rain streaks and damp on the clean walls, air conditioners in the gaps between windows
 {const c=C('#ccc4a7'),cl=c.map(v=>v*.8);
  for(const n of['w122','n122','s122','e122']){const V=W[n];if(!V)continue;const L=V.L;
   V.B(S.trim,L/2,3.62,.02,L-.7,.055,.035,cl);
   [[.12,.75],[.34,.45],[.61,.6],[.86,.5]].forEach(([f,w],i)=>wallStain(kit,V,L*f,4.6+((i*7)%3)*.5,6.9+((i*5)%3)*.15,w,c,70,15,.016));
   [[.26,1.2],[.7,1.5]].forEach(([f,w])=>wallStain(kit,V,L*f,.08,1.35,w,c,15,85,.014))}
  if(W.w122){conditioner(S,W.w122,4.27,5.5);conditioner(S,W.w122,4.27,2.15)}
  if(W.n122)conditioner(S,W.n122,8.6,5.45)}
 // the fountain at Tulebaeva: a low granite rim round the water of the map and three small jets
 if(here(-348.65,789.0)){const cx=-348.65,cz=789.0,Y=y(cx,cz)-.2,L=10.6,D=8.9;
  box(S.trim,cx-X,Y,784.82-Z,1,0,L,1.45,.36,STONE,true);
  box(S.trim,cx-X,Y,793.2-Z,1,0,L,1.45,.36,STONE,true);
  box(S.trim,-353.84-X,Y,cz-Z,0,1,D,1.45,.36,STONE2,true);
  box(S.trim,-343.46-X,Y,cz-Z,0,1,D,1.45,.36,STONE2,true);
  const jet=(x,z,h,w)=>{const Y0=y(x,z)-.85;for(const[ux,uz]of[[1,0],[0,1]])S.spray.face([[x-ux*w/2-X,Y0,z-uz*w/2-Z],[x+ux*w/2-X,Y0,z+uz*w/2-Z],[x+ux*w*.3-X,Y0+h,z+uz*w*.3-Z],[x-ux*w*.3-X,Y0+h,z-uz*w*.3-Z]],[0,1,0],null,[[-1,1],[1,1],[1,.1],[-1,.1]])};
  jet(-350.0,789.0,2.1,.36);jet(-348.65,789.0,2.5,.42);jet(-347.3,789.0,2.1,.36);
 }
}
