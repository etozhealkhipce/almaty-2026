// Zone circus: Abai avenue, Adi Sharipov street to the west, 340 m (segment 9 of 34, part 1 of 2), both sides, to the first line of houses.
// Outlines, addresses, storeys: OpenStreetMap (January 2027; the baked tiles merge the whole hospital at Abai 91 into one 2-storey box).
// Looks, only looked at: KartaView 6330713 (12 November 2022, north half westward), 6315961 (7 November 2022, centre/south half eastward),
// Esri World Imagery (January 2027); archcode.kz (pool 48, 1967, rebuilt in the 2000s; wedding palace 101A, 1971, round, 34 m across, white
// marble, ornament screens, spruces and fountains before it), 2GIS/zoon (Abai 91, ten storeys), welcome.kz (Dostyk 48A, 1983).
// Written by a = metres west of Adi Sharipov along the avenue, b = metres north of it.
// Seen on the pictures: two carriageways 13 m each with a 0.6 m kerb strip between them up to Shagabutdinov street (a 140), then one wide
// 27 m road that drifts south; south side the long one-storey shop row 46 (white-grey walls, red sign band, blue-green sheet roof), the
// round pool 48 with terracotta walls and teal glass, a silver barrel-vault hall behind it, the pale bank 48, the tan ribbed sports centre
// 48A behind spruces, the low pavilion 48V; north side the corner shop pavilion with its awning, the ten-storey oncology institute with
// cream ornamented panels and teal stair strips, the four-storey slab 91 behind the trees, the one-storey shop row in front of the
// four-storey brick flats 99, 101 and 232 (walls #91816e, hipped roofs), and the round white wedding palace 101A on its paved forecourt
// with spruces, a hedge and a steel barrier at the kerb. Not seen on any picture: the fronts of 99, 101, 232 and the wings of 91 behind
// the trees, the back yards of 46A, 46B, 48/3 and 48V; they keep plain office or yard looks. The two fountains of 101A are not modelled.
// Format: README.md here.
import {C,r2} from './republic-parts.js';
import {five,nine,door,bench,bin,kiosk,board,fence,streetLamp,walls,streetObjects} from './street-kit.js';
import {SHOP} from './kit.js';
const O0=[-2375,1998],LEN=Math.hypot(339,20),U=[-339/LEN,20/LEN],N=[-U[1],U[0]];
/** a = metres west of Adi Sharipov along Abai, b = metres north of the axis */
export const at=(a,b)=>r2([O0[0]+U[0]*a+N[0]*b,O0[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat();
const TEAL=C('#2b8f93'),MINT=C('#7fbfb4'),RED=C('#b7362f'),EAVE=C('#3d96a2'),MARBLE=C('#e8e3d6');

// ---------------------------------------------------------------- looks of the houses of the map
const yard=(lv,wall,roof,o={})=>({lv,h:1.4+lv*3.1,kind:4,k:4,sd:.4,wall,roof,shape:1,bare:true,balconies:false,shops:0,plinth:C('#8a8172'),...o});
const flatRow={lv:1,kind:8,k:12,sd:.38,wall:'#c9a37c',roof:'#7d5c4c',shape:0,bare:true,balconies:false,shops:0,plinth:C('#7a5f4d')};
export const houses=[
 // north: the corner shop pavilion; behind it the tiles keep one merged box of the hospital, rebuilt below
 [...at(17,35),SHOP(1,'#b8ad96',{h:4.4,shape:1,roof:'#7b665c',sd:.42,shops:1,bare:true,plinth:C('#6f6557'),entrances:[]})],
 [...at(60,65),{gone:true}],
 // the one-storey shop row at the kerb (a 176-217) and the four-storey brick flats behind it
 [...at(196,26),SHOP(1,'#56514c',{h:4.3,shape:0,roof:'#6f6c67',sd:.36,shops:1,bare:true,plinth:C('#44403c'),entrances:[]})],
 [...at(182,58),five('brick',{lv:4,h:14,wall:'#91816e',plinth:'#7a6f60',shape:1,roof:'#8f8f8f',sd:.34,shops:0,bare:true,entrances:[at(182.5,66.6),at(197,66.5)]})],
 [...at(240,47),five('brick',{lv:4,h:14,wall:'#91816e',plinth:'#7a6f60',shape:1,roof:'#9d9384',sd:.42,shops:0,bare:true,entrances:[at(225.5,54.7),at(240,54.5),at(254.2,54.4)]})],
 [...at(242,100),five('brick',{lv:4,h:14,wall:'#91816e',plinth:'#7a6f60',shape:1,roof:'#9ba2ac',sd:.5,shops:0,bare:true,entrances:[at(227.5,93.5),at(241.8,93.2),at(256,93.0)]})],
 // the round wedding palace 101A and its annex; the round body itself is built below (three nested boxes of the tiles go one by one)
 [...at(310,76),{gone:true}],[...at(310,76),{gone:true,pass:true}],[...at(310,76),{gone:true,pass:true}],
 [...at(310,91),{lv:2,h:7.4,kind:4,k:4,sd:.3,wall:'#ded8ca',roof:'#cdc8bb',shape:0,bare:true,balconies:false,shops:0,plinth:C('#b9b0a0')}],
 // south: the long shop row 46, its yards, the pool 48 with its vaulted hall, the bank, the sports centre 48A, the pavilion 48V, the toilet
 [...at(74,-25),SHOP(1,'#d6d3cc',{h:4.7,shape:0,roof:'#3d96a2',sd:.4,shops:1,bare:true,plinth:C('#736f68'),entrances:[]})],
 [...at(79,-48),yard(1,'#cfc9bc','#7a7772',{shape:0})],
 [...at(110,-48),{lv:2,h:7.8,kind:3,k:4,sd:.4,wall:'#cdbb9a',roof:'#7a5946',shape:2,bare:true,balconies:false,shops:0,plinth:C('#857561')}],
 [...at(104,-80),{lv:1,h:4.4,kind:5,k:13,sd:.45,wall:'#cfc4ab',roof:'#6f665c',shape:2,plinth:C('#7d7565'),shops:0}],
 [...at(126,-40),flatRow],
 [...at(147,-41),{lv:2,h:12.6,kind:8,k:5,sd:.4,wall:'#b3764f',roof:'#2f9aa0',shape:1,bare:true,balconies:false,shops:0,plinth:C('#8a5a40'),entrances:[]}],
 [...at(127,-79),{lv:2,h:7.4,kind:8,k:12,sd:.38,wall:'#cfd0cc',roof:'#b7babb',shape:0,bare:true,balconies:false,shops:0,plinth:C('#9a9b98'),entrances:[]}],
 [...at(148,-69),{lv:3,h:11.5,kind:8,k:12,sd:.35,wall:'#cfd0cc',roof:'#b7babb',shape:2,bare:true,balconies:false,shops:0,plinth:C('#9a9b98'),entrances:[]}],
 [...at(163,-81),yard(2,'#c8b9a4','#a45b44',{kind:8,plinth:C('#8d7e6c')})],
 [...at(167,-42),{lv:1,h:4.5,kind:8,k:12,sd:.38,wall:'#c9c5be',roof:'#2f9aa0',shape:0,bare:true,balconies:false,shops:0,plinth:C('#8a5a40'),entrances:[]}],
 [...at(174,-70),{lv:3,h:10.7,kind:4,k:12,sd:.4,wall:'#d8d7d2',roof:'#7f8380',shape:0,bare:true,balconies:false,shops:0,plinth:C('#8e8b84'),entrances:[],pass:true}],
 [...at(200,-70),{lv:4,h:14.6,kind:4,k:12,sd:.42,wall:'#d9d8d3',roof:'#7c807e',shape:0,bare:true,balconies:false,shops:0,plinth:C('#8e8b84'),entrances:[]}],
 [...at(250,-75),{lv:3,h:21,kind:4,k:7,sd:.32,wall:'#c9a87a',roof:'#666666',shape:0,bare:true,balconies:false,shops:0,plinth:C('#8f7d63'),entrances:[]}],
 [...at(295,-55),SHOP(1,'#e4e1d9',{h:4.5,shape:0,roof:'#a0a0a0',sd:.35,shops:1,bare:true,plinth:C('#8b8882'),entrances:[]})],
 [...at(324.5,-39),{lv:1,h:3.0,kind:4,k:4,sd:.4,wall:'#b8b3a8',roof:'#904141',shape:1,bare:true,balconies:false,shops:0,plinth:C('#7f7a70')}]
];

// ---------------------------------------------------------------- the hospital at 91: separate blocks from OpenStreetMap
const tower=nine({lv:10,h:30,wall:'#ddd3b6',plinth:'#9c9078',shape:0,roof:'#77756f',sd:.28,shops:0,bare:true,balconies:true,kind:4});
const drum=(()=>{const P=[],ac=309.8,bc=75.2,r=16.6;for(let i=0;i<20;i++){const t=i/20*Math.PI*2;P.push([ac+Math.cos(t)*r,bc+Math.sin(t)*r])}return P;})();
const PAL={lv:2,kind:4,k:7,sd:.3,wall:'#e8e3d6',roof:'#dfdacd',shape:0,bare:true,balconies:false,shops:0,plinth:C('#c4beb0')};
export const build=[
 {ring:flat([[45.9,84.1],[30.0,84.8],[28.5,52.9],[28.3,47.4],[44.1,46.7],[44.3,50.6],[44.9,62.2],[45.7,80.8]]),...tower,far:{k:2,lv:10,h:30,wall:'#ddd3b6'}},
 {ring:flat([[28.5,52.9],[17.6,53.4],[19.1,85.3],[30.0,84.8]]),...yard(1,'#d4cfc0','#85827a')},
 {ring:flat([[85.2,58.3],[84.7,48.7],[56.7,50.0],[44.3,50.6],[44.9,62.2],[67.4,61.2],[67.3,59.1]]),...yard(1,'#d2cdbf','#7d7a72')},
 {ring:flat([[68.2,79.8],[62.3,80.1],[45.7,80.8],[44.9,62.2],[67.4,61.2],[68.1,74.7]]),...yard(2,'#cfcabc','#7a7770')},
 {ring:flat([[128.7,71.9],[113.9,72.6],[73.6,74.4],[68.1,74.7],[67.4,61.2],[67.3,59.1],[85.2,58.3],[114.7,57.0],[127.9,56.4],[128.1,59.5]]),...yard(4,'#d2d4d2','#8a8f92',{h:13.8,sd:.38})},
 {ring:flat([[62.3,80.1],[62.6,85.5],[68.5,85.2],[68.2,79.8]]),...yard(1,'#cfc9bb','#7e7b74',{h:3.4})},
 {ring:R(drum).flat(),...PAL,h:12.6,far:{k:7,lv:2,h:12.6,wall:'#e8e3d6'}}
];

// ---------------------------------------------------------------- shops at the foot of the houses
export const fronts=[
 // corner pavilion on the north, its south wall b 29.5-30.4
 door(at(11,30.3),1),door(at(18,30.2),3),door(at(25,29.9),78),
 // the long row 46: bank, phones, cosmetics, coffee, cafe, kitchen, sweets, clothes, hardware
 ...[38,46,55,64,73,83,93,103,111].map((a,i)=>[...at(a,-17.0),[5,24,27,65,1,3,20,8,31][i]]),
 // the shop row 176-217 in front of the flats
 door(at(181,23.4),1),door(at(188,23.4),60),door(at(197,23.4),78),door(at(206,23.4),72),door(at(214,23.4),12),
 // pharmacy of 99, the two doors of 48V
 door(at(171.3,51.6),4),door(at(291,-39.5),3),door(at(299,-39.5),1)
];

// ---------------------------------------------------------------- fences, barriers, trees, lamps, boards, wires, things
const kerbN=a=>a<160?15:a<190?14:a<210?13:a<230?12.5:a<250?12:a<270?11:a<290?10.5:a<310?9.5:8.5;
export const fences=[
 // steel W-beam barrier at the north kerb before the wedding palace and past it, as in 6330713 frames 20-24
 fence([at(296,kerbN(296)+.25),at(310,kerbN(310)+.25),at(326,kerbN(326)+.25),at(338,kerbN(338)+.25)],3,.75),
 // clipped hedges of the forecourt, a gap on its axis (a 308-312)
 fence([at(294,24.5),at(306,24.5)],2,1.25),fence([at(314,24.5),at(328,24.5)],2,1.25),
 // hedge and conifer screen on the grass verge between the service drive and the pavement before 48A (6315961 frames 19-23)
 fence([at(230,-23.6),at(246,-23.6)],2,1.3),fence([at(254,-23.6),at(278,-23.6)],2,1.3)
];
export const trees=[
 // spruces and pines of the forecourt of 101A (archcode.kz), gaps on its axis
 ...[298,302,306,316,320,324].map((a,i)=>[...at(a,26.5+(i%2)*1.6),8+(i%3)*1.1,3]),
 ...[290,296,326].map((a,i)=>[...at(a,31),7+(i%2),2]),
 // conifers and shrubs of the verge before the sports centre 48A, as in 6315961 frames 19-23
 ...[228,234,242,250,258,266,274].map((a,i)=>[...at(a,-24.9-(i%2)*.5),8+(i*3%4),3]),
 ...[233,241,257,269].map((a,i)=>[...at(a,-25.7),2.6+(i%2)*.5,4]),
 // bushes at the east end of the corner pavilion (6330713 frame 01)
 [...at(8,28.6),1.4,4],[...at(10.5,28.4),1.1,4]
];
export const lamps=[
 streetLamp(at(68,20.2),Math.atan2(-N[1],-N[0]),1),streetLamp(at(128,19.8),Math.atan2(-N[1],-N[0]),1),
 streetLamp(at(190,16.0),Math.atan2(-N[1],-N[0]),1),streetLamp(at(262,13.7),Math.atan2(-N[1],-N[0]),1),
 streetLamp(at(40,-15.4),Math.atan2(N[1],N[0]),1),streetLamp(at(85,-15.7),Math.atan2(N[1],N[0]),1),
 streetLamp(at(130,-17.0),Math.atan2(N[1],N[0]),1),streetLamp(at(175,-17.5),Math.atan2(N[1],N[0]),1),
 streetLamp(at(258,-18.6),Math.atan2(N[1],N[0]),1)
];
export const boards=[
 board(at(34,26.8),80,3,2),board(at(102,27.2),80,5,2),
 board(at(71,-10.6),270,1,2),board(at(210,-22.6),270,2,2),board(at(332,20.5),90,4,3)
];
export const wires=[{P:[...at(0,7.2),...at(20,6.75),...at(140,5.6),...at(150,2.4),...at(160,1.8),...at(210,0.3),...at(250,-1.2),...at(290,-2.5),...at(330,-4.3),...at(340,-4.4)],w:14.6,trolley:true}];
export const things=[
 // benches of the forecourt of 101A and of the south park near the end, bins of the map
 bench(at(299.5,30),0),bench(at(317,30),0),bench(at(325,30),0),
 bench(at(337,-24.5),0),bench(at(339,-26),0),
 bin(at(52.4,24.5),0),bin(at(71.1,23.9),0),bin(at(195.3,-23.2),0),bin(at(276.9,22.3),0),bin(at(290.2,-25.0),0),bin(at(332.5,-25.6),0),
 // the green newspaper box by the shelter of the stop "Stadion"
 kiosk(at(89,-15.3),90)
];

// ---------------------------------------------------------------- drawn details
const WALL={
 // south wall of the ten-storey block: point, west corner, east corner (left to right seen from the avenue)
 h91:[...at(36,60),...at(44.1,46.7),...at(28.3,47.4)],
 // street (north) wall of the shop row 46: point, east corner, west end
 h46:[...at(74,-25),...at(33.6,-17.1),...at(114.8,-17.1)]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL);
 // 91: cream panels with teal glass stair strips, as in 6330713 frame 01
 let W=wall('h91');
 if(W){const L=W.L,H=30;W.B(S.gl,L-2.0,H/2,.1,3.2,H-.6,.2,TEAL);W.B(S.gl,.8,H/2,.1,1.5,H-.6,.2,TEAL);W.B(S.gl,L*.5,H/2,.08,1.2,H-.8,.16,MINT);W.B(S.met,L/2,H-.25,.16,L+.3,.35,.3,C('#c9bd9c'))}
 // 46: the red sign band along the whole row, a grey fascia and the blue-green sheet eave above it
 W=wall('h46');
 if(W){const L=W.L;W.B(S.met,L/2,3.32,.14,L-.9,.95,.26,RED);W.B(S.trim,L/2,4.02,.12,L+.2,.34,.34,C('#8f8b84'));W.B(S.trim,L/2,4.3,.3,L+.5,.2,.7,EAVE)}
 // 101A: the round body of white marble with its ornament screens read as vertical ribs around the drum
 const ring=streetObjects(kit,at,U);
 for(let i=0;i<40;i++){const t=i/40*Math.PI*2,p=ring(309.8+Math.cos(t)*16.75,75.2+Math.sin(t)*16.75,0);if(p)p.B(p.S.trim,0,0,6.1,.42,12.2,.5,MARBLE)}
}
