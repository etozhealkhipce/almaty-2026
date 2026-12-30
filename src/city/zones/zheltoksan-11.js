// Zone station: Zheltoksan street, piece 11 of 11, from Raiymbek avenue to Tuzov street, 245 m, both sides.
// Outlines, storeys, doors, fences, trees, lamps, the road: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView 7537689 of 14 July 2023 (the whole piece, looking south), 7764297 of 16 September 2023,
// 6052457 of 6 September 2022 and 6204873 of 9 October 2022 at the Raiymbek junction; 2GIS search results for the addresses
// (Zheltoksan 22 = 5-storey brick flats with 4 entrances, Zheltoksan 12 = hotel Astra, Zheltoksan 14 = kindergarten 67,
// 15/12 and 15/4 = car showrooms of Virazh); Esri World Imagery is older than the showrooms and the hotel and was used only
// for the general line of drives and planting. No street photographs later than July 2023 exist: the east faces of 24, 22
// and the kindergarten behind trees, all yard faces and the 2025 `building:part` over the Aito plot are not on any picture.
// The 2025 building:part without tags (no address, no height) overlaps the whole showroom and is not drawn: it is gone.
// Written as a = metres north along the street from (-1248, -1238), b = metres to the east of that chord; the carriageway
// itself drifts east from b=-0.4 to b=+2.9 and the ground falls 2.1 % to the north.
import {C,r2,PALE,WHITE,DARK,STEEL,PANE,bare} from './republic-parts.js';
import {door,bin,board,walls,streetLamp,streetObjects,roadSign,noStopSign,fence} from './street-kit.js';
const A=[-1248,-1238],LEN=Math.hypot(32,243),U=[-32/LEN,-243/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
/** the middle of the carriageway of the map, b at a */
const AX=[[0,-.4],[14.4,.3],[60.6,.4],[94.2,.5],[120,1.2],[143.9,1.6],[157.3,2.5],[182.5,2.9],[235.2,2.9],[244.5,2.8]];
const bc=a=>{let i=0;while(i<AX.length-2&&AX[i+1][0]<a)i++;const p=AX[i],q=AX[i+1];return p[1]+(q[1]-p[1])*Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])))};
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
export const houses=[
 // the untagged 2025 building:part over the whole showroom plot: removed, the showroom below stays
 [...at(40,-50),{gone:true}],
 // Aito / Virazh showroom on Raiymbek 159: three storeys, rounded corner, dark glass grid with pale panels
 [...at(44,-60),{lv:3,kind:4,k:7,sd:.35,wall:'#b7bec1',h:10.8,shape:0,roof:'#77797b',bare:true}],
 // Astra hotel, Zheltoksan 12: six storeys, greenish curtain wall, cream stone, dark low floor; entrance to the street
 [...at(208,25),{lv:6,kind:4,k:5,sd:.4,wall:'#334247',h:20,shape:0,roof:'#77756f',bare:true,entrances:[at(207.5,16.2)]}],
 // Zheltoksan 15/12: two-storey white car centre with dark ribbons of glass, from the south end to the north
 [...at(108,-30),{lv:2,kind:4,k:12,sd:.35,wall:'#d5d9d8',h:7.6,shape:0,roof:'#8a8e8f',bare:true}],
 // Zheltoksan 15/4 (15G): three-storey showroom and service, pale panels, glass bands
 [...at(168,-32),{lv:3,kind:4,k:12,sd:.45,wall:'#c9d0d2',h:10.7,shape:0,roof:'#828789',bare:true}],
 // Zheltoksan 15: three-storey white service hall with a high strip window
 [...at(213,-28),{lv:3,kind:4,k:15,sd:.35,wall:'#d6d8d3',h:10.6,shape:0,roof:'#999b9a',bare:true}],
 // Zheltoksan 24: three-storey brown brick commercial house with shops at the street
 [...at(67,23),{lv:3,kind:4,k:0,sd:.28,wall:'#98765f',h:10.8,shape:0,roof:'#77756f'}],
 // Zheltoksan 22: five-storey brick flats, four entrances (the map has one, along the north wing wall)
 [...at(92,25),{lv:5,kind:3,k:0,sd:.32,wall:'#ae8a6d',h:16.2,shape:0,roof:'#7c7974',entrances:[at(112,39),at(111.5,51),at(111,64),at(110.5,76)]}],
 // kindergarten 67, Zheltoksan 14: two storeys of warm plaster under a red-brown hipped roof
 [...at(155,45),{lv:2,kind:8,k:0,sd:.62,wall:'#d9c692',h:7.8,shape:1,roof:'#8c4a3a'}],
 // Raiymbek 153 and 151: three-storey brick flats of the fifties, shops on the avenue side of 151
 [...at(25,35),{lv:3,kind:3,k:1,sd:.55,wall:'#d7c4a0',h:11,shape:1,roof:'#7d5a48'}],
 [...at(25,85),{lv:3,kind:3,k:1,sd:.45,wall:'#c9b38e',h:10.8,shape:1,roof:'#6f5346'}],
 // four-storey flats behind the hotel
 [...at(217,75),{lv:4,kind:3,k:1,sd:.5,wall:'#d3bfa0',h:14,shape:1,roof:'#7d5a48'}]
];

// ---------------------------------------------------------------- fronts and paving
export const fronts=[door(at(57.2,16.8),3),door(at(78,16.9),0)];
const G=(code,P,over=true)=>[code,R(P),null,over];
export const inlay=[
 // path from the pavement across the Aito lawn to the showroom door
 G(2,box4(47.5,50.8,-24.2,-8.2)),
 // path to the door of 15/12 and the paved apron before its north end
 G(2,box4(106.8,109.8,-17.8,-7.8)),G(2,[[123,-10],[135.6,-10],[135.6,-17.6],[123,-17.9]]),
 // the forecourt before 15/4 and the strip from the pavement to its door
 G(2,[[145.2,-10.2],[190,-10.2],[190,-15.7],[145.2,-17.5]]),G(2,box4(166.2,168.6,-10.2,-5.8)),
 // paved apron before the shops of Zheltoksan 24
 G(2,[[50,10],[84.8,10],[84.8,17.8],[50,16.3]]),
 // forecourt of the hotel and walk along the kindergarten front from its gate
 G(2,[[190.8,12],[227.1,12],[227.1,17.5],[190.8,15.7]]),G(2,box4(159.3,168.3,29.2,31.7)),
 // paths along the north wing of Zheltoksan 22 to its entrances and out to the yard road
 G(2,[[112.4,33.8],[114.6,33.8],[114.6,79.2],[110.2,79.2]]),G(2,box4(114.4,119,53.2,55.8))
];
export const clear=[
 [at(159.4,19.5),at(160.2,19.5),at(160.2,20.3),at(159.4,20.3)],
 [at(155.1,69.2),at(155.9,69.2),at(155.9,70),at(155.1,70)]
];

// ---------------------------------------------------------------- fences, things, boards, lamps
export const fences=[
 // the kindergarten plot: pale corrugated sheet instead of the lattice of the map, gate at a=158 kept open
 fence(R([[159.8,19.9],[183.4,20.5],[182.2,70.4],[174.1,70],[155.5,69.6],[131.6,69.2],[132.9,19.3],[156.3,19.8]]),4,2),
 // dark fence behind the trees before Raiymbek 153 and 151
 fence(R([[17,13.7],[34,13.9],[48.6,14.2]]),0,1.8)
];
export const things=[bin(at(52.5,-10.2),90)];
export const boards=[board(at(25,12.0),0,4,1)];
const toEast=Math.atan2(N[1],N[0]);
export const lamps=[streetLamp(at(190.5,-6.4),toEast,1),streetLamp(at(173,7.25),toEast+Math.PI,1)];

// ---------------------------------------------------------------- cars along the kerbs
const EC=[24,29,34,40,45.5,50,55,61,66.5,71,76,82,88,93.5,99,104,109.5,115,120.5,126,131.5,137,142.5,147.5,166,171.5,177,183,188.5,194,199.5,205,210.5,216,221.5,226.5],
 WC=[198,203.5,209,215,221,226.5,231];
export const cars=[
 ...EC.map(a=>[...at(a,bc(a)+2.6),...U]),
 ...WC.map(a=>[...at(a,bc(a)-2.6),-U[0],-U[1]])
];

// ---------------------------------------------------------------- trees and hedges
const TT=[
 // lawn before the showroom on Raiymbek 159
 [23,-12.4,5.6,2],[26.5,-10.6,3.6,3],[30,-14.2,6.2,2],[33.5,-10.4,4,3],[37,-13.6,1.2,4],[40.5,-11,3.2,3],
 [44,-14.8,5.2,2],[54,-11,4.6,3],[57.2,-15.2,6,2],[58.2,-13.2,1.3,4],[66.5,-11.4,3.4,3],[70,-11.5,5.5,2],[72.5,-10.8,1.3,4],
 // lawn before 15/12
 [86,-10.2,4,3],[89,-12.6,5.6,2],[92.5,-9.8,3.2,3],[96,-13.8,6,2],[99.5,-10.6,1.4,4],[102.5,-12.4,4.4,3],
 [105.5,-9.6,3,3],[112,-13.4,5.8,2],[115,-10.2,4.8,3],[118.5,-13.8,1.3,4],[121.5,-10,3.6,3],
 [127.8,-9,4.2,3],[131,-9.2,5.8,2],[133.8,-9,1.4,4],
 // strip between the pavement and the forecourt of 15/4
 [149.6,-8.8,4.2,3],[152.6,-9.2,5.6,2],[155.6,-8.6,3.4,3],[159.2,-9.4,1.3,4],[162.2,-8.7,4.6,3],[165.2,-9.4,5.2,2],
 [171.8,-8.8,3.8,3],[175.4,-9.4,6,2],[179,-8.6,4.4,3],[182.4,-9.1,1.4,4],[186,-8.8,3.6,3],[188.6,-9,5,2],
 // before the white hall of Zheltoksan 15
 [193.5,-9.6,4,3],[198.4,-10.2,5.8,2],[203.4,-9.3,3.4,3],[208.4,-10.4,6,2],[214.2,-9.4,4.6,3],
 [219.6,-9.8,5.4,2],[224.8,-9.2,3.8,3],[229.8,-10.4,1.3,4]
];
const HEDGE=[];
for(let a=133.5;a<183;a+=1.15){if(a>155.2&&a<161.2)continue;if(a>136.8&&a<139.4)continue;if(a>167.2&&a<170.2)continue;HEDGE.push([a+h(a,31)*.16,13.2+h(a,32)*.14,.92+h(a,33)*.3,4])}
export const trees=[...TT,...HEDGE].map(([a,b,t,k])=>[...at(a,b),t,k]);

// ---------------------------------------------------------------- patches and tar seams on the asphalt
const PATCH=[[65,-1.4,6,.35],[79,1,4,.45],[112,-.8,8,.3],[141,1.2,5,.4],[166,-1.6,6,.35],[198,1.1,7,.3],[217,-1.2,4,.45],[229,.8,8,.3]];
export const marks=[
 ...PATCH.map(([a,o,len,w])=>{const [x,z]=at(a,bc(a)+o);return [x,z,U[0],U[1],len,w,2]}),
 ...[88,148,207].map((a,i)=>{const [x,z]=at(a,bc(a)+.3*i);return [x,z,N[0],N[1],4.4-i*.4,.18,2]})
];

// ---------------------------------------------------------------- what only the eye sees
export function draw(kit){
 const {S,X,Z,T,here,y,box,rod}=kit;
 const place=streetObjects(kit,at,U),g0=S.gl.q.n;
 // ---- road signs
 roadSign(place(159.4,-6.3),{kind:'cross',h:2.7,g:1});
 roadSign(place(155.2,12.5),{kind:'cross',h:2.7,g:-1});
 const qA=place(237.8,-6.3);
 if(qA){noStopSign(qA,{h:3.15,g:1});roadSign(qA,{kind:'cross',h:2.15,w:.66,g:1,post:false})}
 roadSign(place(232.8,12.4),{kind:'cross',h:2.7,g:-1});
 roadSign(place(214.5,12.5),{kind:'parking',h:2.6,g:-1});
 // ---- the low white wall of the car centre at the corner of Raiymbek, with a dark plaque
 for(let i=0;i<5;i++){const q=place(15.05+i*3.7,-10.4);if(!q)continue;q.B(S.trim,0,0,.58,3.72,1.16,.26,[.64,.65,.62])}
 const qw=place(17,-10.15);if(qw)qw.B(S.met,0,.15,.74,1.8,.5,.05,[.04,.045,.05]);
 // ---- the white sign panel and green emblem of the showroom on the corner
 {const W=walls(kit,{h39:[...at(45,-60),-1277.45,-1278.65,-1279.15,-1281.95]}).h39;
  if(W){W.B(S.trim,1.9,6.4,.12,2.6,4.6,.22,[.68,.69,.68]);W.B(S.met,1.9,8.3,.3,1.6,1.1,.06,[.04,.25,.13])}}
 // ---- the hotel: cream stone piers, belt and cornice, white fascia with a red sign, dark canopy
 {const W=walls(kit,{a:[at(208,25),-1260.35,-1465.4,-1257.45,-1429.2]}).a;
  if(W){const st=[.66,.6,.48],u=227.05-207.5;
   for(const e of[.55,W.L-.55])W.B(S.trim,e,10,.14,1,20,.28,st);
   W.B(S.trim,W.L/2,4.35,.12,W.L+.4,.35,.24,st);
   W.B(S.trim,W.L/2,19.6,.25,W.L+.3,.8,.5,st);
   W.B(S.trim,u,4.8,.55,9.4,1.15,.9,[.72,.72,.69]);
   W.B(S.met,u,4.8,1.02,6.9,.72,.06,[.45,.06,.05]);
   for(const e of[-1.2,0,1.2])W.B(S.met,u+e,4.8,1.06,.3,.28,.04,[.78,.6,.12]);
   W.B(S.met,u,3.75,.95,5.8,.22,1.9,[.18,.2,.21])}}
 // ---- 15/12: white corner panel with a green sign, white fascia and blue sign boards, roof frame
 {const W=walls(kit,{a:[at(108,-30),-1276.95,-1317.8,-1282.55,-1368.6]}).a;
  if(W){
   W.B(S.trim,1.5,3.8,.12,2.8,7.6,.24,[.68,.69,.68]);
   W.B(S.met,1.5,6.4,.26,1.8,1.25,.06,[.05,.26,.14]);
   W.B(S.trim,W.L/2,6.95,.18,W.L,.95,.36,[.70,.71,.70]);
   for(const[u,w]of[[25.5,7],[36,6.2],[43.5,5.2]])W.B(S.met,u,6.95,.38,w,.55,.08,[.05,.14,.4]);
   for(let u=2;u<W.L-1;u+=4.6)rod(S.met,W.at(u,7.4,.35),W.at(u,8.6,.35),.035,STEEL);
   rod(S.met,W.at(1.5,8.6,.35),W.at(W.L-1.5,8.6,.35),.04,STEEL);
   rod(S.met,W.at(1.5,8,.35),W.at(W.L-1.5,8,.35),.03,STEEL)}}
 // ---- 15/4: white fascia, green service band, white blank north bay with strip window, canopy, roof frame
 {const W=walls(kit,{a:[at(168,-32),-1284.35,-1381.9,-1288.3,-1422.75]}).a;
  if(W){
   W.B(S.trim,W.L/2,10.2,.18,W.L,.9,.36,[.70,.71,.70]);
   W.B(S.met,10,6.6,.2,15,.7,.35,[.04,.24,.12]);
   const wn=W.L-29.5,c=29.5+wn/2;
   W.B(S.trim,c,5.2,.07,wn,10.4,.12,[.68,.69,.67]);
   W.B(S.met,c,9.15,.15,wn+.2,.9,.28,[.47,.49,.5]);
   W.B(S.gl,c,8.1,.2,wn-2.4,1,.12,[.07,.09,.1]);
   W.B(S.met,20.5,3.95,1.05,5.8,.22,2.1,[.43,.46,.47]);
   W.B(S.trim,20.5,3.82,1.05,5.5,.04,1.9,[.6,.61,.6]);
   for(const u of[17,24])W.B(S.met,u,5.4,.3,1.4,.5,.06,[.05,.16,.4]);
   for(let u=2;u<W.L-1;u+=4.8)rod(S.met,W.at(u,10.5,.35),W.at(u,11.8,.35),.035,STEEL);
   rod(S.met,W.at(1.5,11.8,.35),W.at(W.L-1.5,11.8,.35),.04,STEEL)}}
 // ---- Zheltoksan 15: the silver ribbed band under the roof
 {const W=walls(kit,{a:[at(213,-28),-1286.9,-1426.05,-1290.8,-1467.9]}).a;
  if(W){W.B(S.met,W.L/2,9.7,.2,W.L,.85,.4,[.47,.49,.5]);W.B(S.trim,W.L/2,10.25,.16,W.L,.3,.24,[.62,.63,.62])}}
 // ---- flags before the showrooms, the boom and the guard box at the drive a=144
 for(const [i,a] of [127,129.4,131.8,134.2].entries()){const q=place(a,-15.3);if(!q)continue;
  q.rod(S.met,[0,0,0],[0,0,9.4],.045,[.7,.7,.68]);q.B(S.trim,.25,0,7.4,.62,.95,.04,i%2?[.62,.65,.68]:[.56,.6,.66]);q.post(0,0,.08)}
 const qb=place(141.9,-6.7);
 if(qb){qb.B(S.met,0,0,.55,.22,1.1,.22,[.38,.4,.41]);for(let i=0;i<7;i++)qb.B(S.met,.32+i*.62,0,.98,.62,.12,.1,i%2?[.42,.05,.04]:[.68,.68,.66]);qb.post(0,0,.18)}
 const qk=place(147.8,-10.5);
 if(qk){qk.B(S.trim,0,0,1.2,1.5,2.4,1.5,[.66,.67,.66]);qk.B(S.trim,0,0,1.85,1.6,.35,1.6,[.06,.18,.42]);
  qk.B(S.trim,0,0,2.46,1.78,.12,1.78,[.32,.34,.35]);
  qk.Q(S.gl,[[-.62,.76,.95],[.62,.76,.95],[.62,.76,1.7],[-.62,.76,1.7]],[0,1],[.07,.09,.11]);qk.post(0,0,.8)}
 // ---- no air conditioners on the glass and panels we described
 bare(kit,g0);
}
