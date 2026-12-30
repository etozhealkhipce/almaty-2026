// Zone circus: Tole bi from Mukanov west to Baizakov, 278 m, both sides. Outlines, addresses and storeys: OpenStreetMap and 2GIS building lists (December 2026).
// Looks from KartaView drives 6349993 of 14 November 2022, 6030185 of 5 September 2022, 4730409 and 4730361 of 9 March 2022, 6312841 of 3 November 2022 and a picture of 20 March 2025 on Wikimedia Commons, only looked at.
// Seen: the filling station with a canopy and a price pole on the site of house 153; the two-storey corner of Baizakov 136 with a burger place; the glass eight-storey office 155 and its low glazed wing 155A; the four-storey shopping centre 136 with a blank wall towards Zhumaliev;
// the nine-storey panel blocks 141, 143, 145, 147 and the twelve-storey block behind them at Zhumaliev 86; the two-storey services hall 143A; the five-storey ochre house at Mukanov 140; the three-storey houses with shops and cafe terraces 130B and its neighbour; the one-storey burger kiosk before the shopping centre.
// On no picture: the backs of all houses, the yard behind 155, the south-west car park between the trees. Signs carry the general words of the game, no names and no emblems.
import {C} from './republic-parts.js';
import {five,nine,door,walls,sign,streetObjects,fence} from './street-kit.js';
const A=[-3103,670],E=[-3380,696],L=Math.hypot(E[0]-A[0],E[1]-A[1]),U=[(E[0]-A[0])/L,(E[1]-A[1])/L],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** t = metres west from the axis of Mukanov along the street, c = metres north of its middle (south is below 0): at(t, c). */
export const at=(t,c)=>[r2(A[0]+U[0]*t+N[0]*c),r2(A[1]+U[1]*t+N[1]*c)];

// ---------------------------------------------------------------- houses
export const houses=[
 // north side: four nine-storey panel blocks standing back among the trees, the twelve-storey block behind them
 [-3198,632,nine({wall:'#d7cfba',sd:.62,shops:2})],[-3225,631,nine({wall:'#cec7b4',sd:.66})],
 [-3176,614,nine({wall:'#c9c4b4',sd:.58})],[-3164,599,nine({wall:'#d2cdbe',sd:.60})],
 [-3229,584,{lv:12,kind:3,k:2,sd:.56,wall:'#d8d2c2',h:38.6,shape:0}],
 // Tole bi 143A: the two-storey services hall of cream plaster, a bank and a coffee shop at the pavement
 [-3150,626,{lv:2,kind:4,k:12,sd:.42,wall:'#e2dbc8',h:7.4,shape:0}],
 // Tole bi 155: eight storeys of blue-grey glass, its three-storey glazed wing 155A at the south
 [-3327,614,{lv:8,kind:4,k:5,sd:.5,wall:'#5b8eb8',h:26.4,shape:0}],
 [-3272,636,{lv:3,kind:4,k:12,sd:.44,wall:'#d6d2c7',h:10.8,shape:0,shops:1}],
 // Tole bi 151 / Baizakov 136: two storeys of pale plaster with a burger place on the ground floor
 [-3351,656,{lv:2,kind:4,k:0,sd:.52,wall:'#ded6c1',h:7.2,shape:0}],
 // the filling station on the site of 153: three low pieces of the map give way to the canopy and the shop
 [-3303,659,{gone:true}],[-3304,650,{gone:true}],[-3303,654,{gone:true}],
 // south side: the ochre three-storey house at the corner of Mukanov (brown base and two upper storeys on the March 2022 picture), two three-storey houses with shops, the shopping centre and a burger kiosk
 [-3124,710,five('plaster',{lv:3,wall:'#cfa970',plinth:'#6f4d3b',h:10.6,shape:0})],
 [-3149,707,{lv:3,kind:3,k:0,sd:.46,wall:'#d6cebd',h:10.4,shape:0,shops:1}],
 [-3203,711,{lv:3,kind:3,k:0,sd:.56,wall:'#d9cfb8',h:10.4,shape:0,shops:1}],
 [-3272,759,{lv:4,kind:1,k:12,sd:.46,wall:'#c4bfb3',h:13.8,shape:0,shops:2}],
 [-3254,718,{lv:1,kind:1,k:3,sd:.4,wall:'#d8cbb2',h:4.4,shape:0,shops:1}],
 // the nine-storey on the west side of Baizakov behind the car park, a little warmer than the rest
 [-3347,791,nine({wall:'#d3ccb8',sd:.65})]
];

// ---------------------------------------------------------------- what the map does not have
export const build=[
 // the shop of the filling station, north of the canopy
 {ring:[...at(190,46),...at(204,46),...at(204,36),...at(190,36)],kind:1,lv:1,h:4.3,k:3,sd:.4,wall:'#e4dfd3',shape:0,roof:'#8d8a84',shops:1}
];

// ---------------------------------------------------------------- doors on the walls
export const fronts=[
 // hall 143A
 door([-3153,634.5],5),door([-3142,633.8],1),door([-3135,633],16),
 // shops of the panel block 145
 door([-3206,640.5],3),door([-3198,639.8],0),door([-3190,639.2],1),
 // 147
 door([-3225,637.8],1),door([-3230,638.2],24),
 // lower glazed wing 155A
 door([-3285,644],16),door([-3271,647.2],5),door([-3260,643.5],39),
 // corner 151 / Baizakov 136
 door([-3346,664.2],3),door([-3356,665],3),
 // shopping centre 136
 door([-3295,728.4],7),door([-3283,728],33),door([-3275,727.4],8),
 // burger kiosk 136/1
 door([-3253,710],3),
 // 130B and its easterly neighbour
 door([-3222,702.8],38),door([-3208,701.7],0),door([-3194,700.5],5),door([-3184,699.7],1),
 door([-3158,698.1],1),door([-3146,697.1],4),door([-3138,696.5],30)
];

// ---------------------------------------------------------------- the ground
/** paving between the carriageway and the yards, one strip instead of the pieces of the map */
const strip=(t0,t1,c0,c1)=>[at(t0,c0),at(t1,c0),at(t1,c1),at(t0,c1)];
export const inlay=[
 [2,strip(10,183,9.4,17.4)],[2,strip(213,275,9.4,17.4)],
 [2,strip(12,275,-19,-10.4)],
 // the forecourt of the filling station, asphalt from the kerb to the back of the shop
 [1,strip(183,213,10,47)],
 // walks from the pavements to the doors, and paved aprons along the houses set back from the street
 [2,strip(12,36,-30.5,-19)],[2,strip(34,66,-24.5,-19)],[2,strip(76,128,-23.8,-19)],
 [2,strip(150.5,156,-26.8,-19)],
 [2,strip(152,217,-41.6,-38.2)],[2,strip(170.5,172,-38.2,-19)],[2,strip(193.5,195.5,-38.2,-19)],
 [2,strip(27.2,29.6,17.4,41.2)],[2,strip(34,36.4,17.4,41.2)],[2,strip(45.3,47.7,17.4,41.2)],
 [2,strip(73,108,36,40.5)],[2,strip(108,127,36,44.5)],
 [2,strip(82,85,17.4,36)],[2,strip(90.5,93.5,17.4,36)],[2,strip(100,103,17.4,36)],[2,strip(113,116,17.4,36)],
 [2,strip(148,159,35,44.2)],[2,strip(159,172,35,41.3)],[2,strip(172,186,35,44.8)],
 [2,strip(163,166,17.4,35)],[2,strip(178,181,17.4,35)],
 [2,strip(234,238,17.4,29)],[2,strip(238,258,26.5,30.5)]
];
export const clear=[strip(182,214,11,50)];

// ---------------------------------------------------------------- furniture and planting
export const things=[
 // white umbrellas and tables before the cafes of the two three-storey houses
 ...[98,103.5,109,114.5].map((t,i)=>[...at(t,-18.3+(i%2)*.5),(i*53+215)%360,'terrace']),
 ...[44,49.5,55].map((t,i)=>[...at(t,-18.6+(i%2)*.4),(i*47+190)%360,'terrace']),
 // shelters, benches and bins at the two bus stops
 [...at(93,13.1),175,'stop'],[...at(97,13.2),175,'bench'],[...at(90,15.2),175,'bin'],
 [...at(93.5,-13.2),355,'stop'],[...at(98,-13.6),355,'bench'],[...at(89,-14.4),355,'bin'],
 // a green-framed kiosk at the corner of Baizakov, the barrier of the paid car park
 [...at(269,17.4),180,'kiosk'],[...at(233,-19.5),90,'x_barrier']
];
export const fences=[
 // the low dark railing of the yard before 151 and 155, open at the drive of the burger place
 fence([at(227,19.7),at(233,19.7)],0,1.0),fence([at(239,19.7),at(275,19.7)],0,1.0)
];
export const trees=[
 // young evergreens at the corner of Zhumaliev, as on the picture of November 2022
 [...at(126,20),8.5,2],[...at(130,22.5),8,3],[...at(133.5,26),9,3],
 [...at(217,26),11,'elm']
];
export const boards=[
 // billboards on the north side before the filling station and at the corner, and one opposite the first on the south
 [...at(50,16.4),175,1,2],[...at(48,-16.2),355,4,1],
 [...at(195,16.2),175,6,2],[...at(248,16.4),175,3,2],[...at(262,16.6),175,7,2]
];
export const wires=[{P:[...at(2,0.4),...at(276,0.4)],w:11.6}];
export const cars=[
 ...[168,173.5,179,186,192,197.5,203].map(t=>[...at(t,-29),...N]),
 ...[236,240.5,245,249.5,254,258.5].map(t=>[...at(t,-29),...N]),
 ...[236,241,246,251].map(t=>[...at(t,-40),-N[0],-N[1]]),
 ...[160,164.5].map(t=>[...at(t,-33),...N])
];

// ---------------------------------------------------------------- the picture
const RED=C('#b3221c'),WHITE=C('#eeebe2'),CREAM=C('#d7d2c6'),DARK=C('#24272a'),GREY=C('#8d8c86'),BLUE=C('#1d5fa8'),GREEN=C('#2a5a3c');
export function draw(kit){
 const {S}=kit,thing=streetObjects(kit,at,U);
 // the filling station: canopy on four white posts, two islands with six pumps, a red price pole at the corner
 const q=thing(198,27);
 if(q){
  q.B(S.trim,0,0,5.82,22.4,.26,18.4,CREAM);
  q.B(S.met,0,0,5.42,22.5,.64,18.5,RED);
  q.B(S.met,0,0,5.05,22.7,.1,18.7,WHITE);
  for(const u of[-9.4,9.4])for(const v of[-7.6,7.6]){q.rod(S.trim,[u,v,-.3],[u,v,5.15],.3,WHITE);q.post(u,v,.36)}
  for(const v of[-4,3]){
   q.B(S.trim,0,v,.11,16.5,.22,1.3,CREAM,false);
   for(const u of[-5.6,0,5.6]){
    q.B(S.met,u,v,.95,.8,1.5,.55,WHITE,false);q.B(S.met,u,v,1.78,.86,.26,.6,RED,false);
    q.B(S.met,u,v+.31,1.22,.52,.42,.05,DARK,false);q.rod(S.met,[u+.33,v,.8],[u+.33,v,1.45],.035,DARK);q.post(u,v,.5)
   }
  }
 }
 const p=thing(187,19);
 if(p){p.B(S.trim,0,0,2.3,.36,4.6,.36,WHITE);p.B(S.met,0,0,5.15,.16,1.9,1.6,RED);p.B(S.trim,0,0,5.15,.2,1.45,1.2,WHITE);p.post(0,0,.35)}
 // boards with the words of the game on three walls
 const {wall}=walls(kit,{
  city:[-3272,759,-3263.5,728.4,-3315.2,731.5],
  burger:[-3351,656,-3338.8,661.9,-3362.6,663.5],
  hall:[-3145,626,-3165.6,634.8,-3126.8,630.9]
 });
 const Wc=wall('city');if(Wc)sign(kit,Wc,Wc.L*.55,15,12.15,{text:'СУПЕРМАРКЕТ',height:1.5,depth:.5,offset:.24,color:RED});
 const Wb=wall('burger');if(Wb)sign(kit,Wb,Wb.L*.5,7.6,4.5,{text:'БУРГЕРЫ',height:.95,depth:.32,offset:.22,color:RED});
 const Wh=wall('hall');
 if(Wh){sign(kit,Wh,Wh.L*.27,4.2,3.45,{text:'БАНК',height:.85,depth:.3,offset:.2,color:BLUE});sign(kit,Wh,Wh.L*.7,4,3.45,{text:'КОФЕЙНЯ',height:.85,depth:.3,offset:.2,color:GREEN})}
}
