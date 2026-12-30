// Zone mikro: Abai avenue between Ayrkha street and Baurzhan Momyshuly street, part 3 of 3, from -8894,4530 to -9228,4656, 357 m, both sides.
// Outlines, addresses, walks, fronts: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7627673 (3 August 2023, westward on the northern half),
// 5948905 (21 August 2022, the junction at Momyshuly); the Esri satellite image for roofs, yards, driveways and storeys.
// Press and catalogue pages: 2GIS and eco-service.kz for the service yard of Mamy-4 1A (1a/1..4), kn.kz and korter.kz for the new nine-storey houses 51A, 52, 55A of Zhetysu-1 (2019).
// Written by a = metres west-south-west from (-8894, 4530) and b = metres north-west from the chord: at(a, b). The median shifts from b = -13 in the east to b = 0 at Momyshuly.
// On no street picture: the inner yards of the service base (1A/1..4), the back of the trading house 1G, the north side of 51A and the yards along Zhetysu-1. They are kept plain.
import {C,r2} from './republic-parts.js';
import {trolley} from './opera-kit.js';
import {five,fence,door,board,bench,bin,walls,showcase,sign,streetObjects,wallText,rollShutter,glassVault,roadPaint,streetLamp} from './street-kit.js';
import {M} from './kit.js';
const O=[-8894,4530],LEN=Math.hypot(334,126),U=[-334/LEN,126/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p));
const HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const NORTH=HEAD(0,1),SOUTH=HEAD(0,-1),EAST=HEAD(-1,0);
// carriageway centre lines of the map: the northern half drifts from b = -7.3 to 8, the southern from -19.4 to -3.8
const NC=[[-15,-8.7],[1,-7.3],[78.4,-4.5],[111,-3.5],[137.7,-2.7],[197.5,-.4],[223.7,1],[324.8,6.3],[332.7,6.8],[341.4,7.3],[355,8]];
const SC=[[-15,-20],[1.5,-19.4],[36.7,-18.6],[187.4,-12.7],[291.8,-7.2],[333.1,-5.1],[345.8,-4.3],[355,-3.8]];
const interp=(L,a)=>{if(a<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(a<=L[i][0]){const p=L[i-1],q=L[i];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])}return L.at(-1)[1]};
const nC=a=>interp(NC,a),sC=a=>interp(SC,a);
const GONE=[...at(313,24.3),{gone:true,pass:true}],GONE2=[...at(315.3,-20),{gone:true,pass:true}];

// ---------------------------------------------------------------- houses
export const houses=[
 // north: the two low rows of garages and workshops before the yard of the market; the market 1G; the fast-food house 1/3; offices 1V; flats 1; the small shops; the butcher row 1A; 1B; cafe 54/2; five-storey 53, 54, 55; the new nine-storey 52, 55A, 51A
 [...at(13.3,12.2),{lv:1,kind:4,k:15,sd:.2,wall:'#d3c5aa',h:3.8,shape:1,roof:'#6a6a64',plinth:C('#7a7368')}],
 [...at(47.2,13.7),{lv:1,kind:4,k:15,sd:.3,wall:'#cdbfa4',h:3.9,shape:1,roof:'#5f625c',plinth:C('#776f63')}],
 [...at(35.5,91.4),{lv:2,kind:1,k:12,sd:.4,wall:'#d6cab0',h:8.4,shape:0,roof:'#77746e',plinth:C('#837c70'),far:{k:12,lv:2,h:8.4,wall:'#d6cab0'}}],
 [...at(80.2,43.2),{lv:2,kind:1,k:3,sd:.45,wall:'#c28b6b',h:7.6,shape:1,roof:'#4f6a5c',plinth:C('#6a4e3d'),balconies:false,far:{k:3,lv:2,h:7.6,wall:'#c28b6b'}}],
 [...at(98.6,46.8),{lv:3,kind:4,k:12,sd:.35,wall:'#d9cfb8',h:10.5,shape:0,roof:'#75746f',plinth:C('#7b7468'),far:{k:12,lv:3,h:10.5,wall:'#d9cfb8'}}],
 [...at(116.3,91.1),{lv:5,kind:3,k:2,sd:.45,wall:'#c9bfa8',h:16.9,shape:1,roof:'#4f6a5c',plinth:C('#6e6559')}],
 [...at(127.3,18.8),{lv:1,kind:5,k:13,sd:.35,wall:'#e8e2d4',h:3.9,shape:2,roof:'#4f6a5c',plinth:C('#8b7f6f')}],
 [...at(142.5,20.8),{lv:1,kind:5,k:13,sd:.45,wall:'#ded8ca',h:4.0,shape:2,roof:'#5d6b62',plinth:C('#857c6e')}],
 [...at(150.5,22.5),{lv:1,kind:5,k:13,sd:.55,wall:'#e6dfcc',h:4.1,shape:2,roof:'#6a6f62',plinth:C('#7b7468')}],
 [...at(132.6,36.5),{lv:2,kind:1,k:3,sd:.55,wall:'#d2c5aa',h:7.4,shape:1,roof:'#5d6b62',plinth:C('#6b6255'),balconies:false}],
 [...at(180.2,65.4),{lv:2,kind:1,k:12,sd:.4,wall:'#c9aa8a',h:7.5,shape:0,roof:'#77746e',plinth:C('#6d5f50')}],
 [...at(224.7,36.3),{lv:2,kind:1,k:3,sd:.5,wall:'#ded2b6',h:7.4,shape:1,roof:'#6d7278',plinth:C('#746a5b'),balconies:false}],
 [...at(227.2,89.9),five('brick',{lv:5,h:16.9,wall:'#d6c6a4',sd:.55,shape:1,roof:'#6d7278',plinth:'#6b655b'})],
 [...at(250.6,63.9),five('panel',{lv:5,h:16.9,wall:'#d0c1a0',sd:.65,shape:1,roof:'#6a7076',plinth:'#6b655b'})],
 [...at(288.6,59.1),five('panel',{lv:5,h:16.9,wall:'#cfc7b6',sd:.5,shape:1,roof:'#5d6b62',plinth:'#6b655b'})],
 [...at(291.1,93.7),M(9,'#a9603f',.4,{h:29.5,shape:0,roof:'#6d6862',plinth:C('#54463d'),far:{k:11,lv:9,h:29.5,wall:'#a9603f'}})],
 [...at(308.7,61.7),M(9,'#a45a3c',.5,{h:29.2,shape:0,roof:'#6d6862',plinth:C('#54463d'),far:{k:11,lv:9,h:29.2,wall:'#a45a3c'}})],
 [...at(300,129),M(9,'#a9603f',.45,{h:29.5,shape:0,roof:'#6d6862',plinth:C('#54463d'),far:{k:11,lv:9,h:29.5,wall:'#a9603f'}})],
 // south: private houses of Mamy-4 120, 121, 121A; the long one-storey service buildings of the yard of 1A (car repair 1a/4, car wash 1A/1, inspection 1A/2, the three low warehouses of 1A/3); the small shed near Momyshuly
 [...at(-2.9,-69.8),{lv:2,kind:5,k:13,sd:.45,wall:'#d6c5a2',h:7.0,shape:1,roof:'#3f5a4c',plinth:C('#7a7161')}],
 [...at(19.3,-67.1),{lv:1,kind:5,k:13,sd:.4,wall:'#b47a5d',h:4.3,shape:2,roof:'#5d6b62',plinth:C('#6e5a4a')}],
 [...at(38.1,-65.6),{lv:2,kind:4,k:8,sd:.45,wall:'#ddd2ba',h:7.4,shape:1,roof:'#6d7278',plinth:C('#736b5f')}],
 [...at(134.8,-47.9),{lv:1,kind:1,k:15,sd:.2,wall:'#cfc0a0',h:4.7,shape:0,roof:'#6e6a62',plinth:C('#7a7368'),far:{k:15,lv:1,h:4.7,wall:'#cfc0a0'}}],
 [...at(209.6,-60.1),{lv:1,kind:4,k:15,sd:.3,wall:'#cdbfa4',h:5.2,shape:0,roof:'#76726b',plinth:C('#6e675c'),far:{k:15,lv:1,h:5.2,wall:'#cdbfa4'}}],
 [...at(212.5,-36.1),{lv:1,kind:4,k:15,sd:.2,wall:'#4b4d4e',h:4.65,shape:0,roof:'#5c5e5d',plinth:C('#343637')}],
 [...at(259.8,-35.2),{lv:1,kind:4,k:15,sd:.3,wall:'#d2c6ae',h:5.4,shape:0,roof:'#8a8c89',plinth:C('#777168'),far:{k:15,lv:1,h:5.4,wall:'#d2c6ae'}}],
 [...at(253.0,-48.7),{lv:1,kind:4,k:15,sd:.35,wall:'#d4c8b0',h:5.2,shape:0,roof:'#8b8d8a',plinth:C('#787268'),far:{k:15,lv:1,h:5.2,wall:'#d4c8b0'}}],
 [...at(260,-60.5),{lv:1,kind:4,k:15,sd:.4,wall:'#d6c9b0',h:5.6,shape:0,roof:'#8a8c89',plinth:C('#777168'),far:{k:15,lv:1,h:5.6,wall:'#d6c9b0'}}],
 [...at(303.9,-61.5),{lv:1,kind:5,k:13,sd:.5,wall:'#a86f52',h:4.2,shape:2,roof:'#7a4038',plinth:C('#6e5a4a')}],
 // the two bare roofs of the underpass over the stairs are drawn as glass vaults below
 GONE,GONE2];
export const fronts=[door(at(136.4,28.8),20)];

// ---------------------------------------------------------------- the ground and its ways
/** a path from the walk to a door across the lawn or the planting strip */
const PAVE=(...P)=>[2,strip(...P),null,true];
export const inlay=[
 PAVE(223.5,225.0,17.0,30.4),  // cafe 54/2
 PAVE(174.6,176.2,47.6,50.4),  // pharmacy in 1B
 PAVE(208.2,210.6,-54.9,-42.2),// inspection 1A/2
 PAVE(203.2,205.2,-31.4,-17.4) // car wash 1A/1
];
/** the concrete retaining wall between the grass bank and the service yard of 1A/4 */
const WALLPTS=[[95,-40.9],[100,-40.6],[105,-40.4],[110,-39.9],[115,-39.6],[120,-39.4],[125,-39.1],[130,-38.9],[135,-38.6],[140,-38.4],[145,-38.6],[150,-38.4],[155,-37.9],[160,-37.6],[165,-37.4],[170,-37.1],[175,-36.9],[180,-36.6],[184,-36.4]];
const PAVN=[303.8,321.9,20.6,28.0],PAVS=[305.6,324.2,-23.6,-16.4],rect=P=>[[P[0],P[3]],[P[1],P[3]],[P[1],P[2]],[P[0],P[2]],[P[0],P[3]]];
export const clear=[
 strip(305.4,324.8,-24.4,-15.6),strip(303.2,322.6,20.1,28.5),
 // the elm that stands in the median at the lamp of a = 159
 [at(159.4,-6.35),at(159.9,-6.8),at(159.4,-7.2),at(158.9,-6.8)]
];
export const fences=[
 fence(line(...WALLPTS),1,1.15),
 {kind:5,h:2.4,P:line(...rect(PAVN))},{kind:5,h:2.4,P:line(...rect(PAVS))}
];

// ---------------------------------------------------------------- things, boards, signs
export const things=[
 [...at(292,-15),NORTH,'stop'],bin(at(295,-16.6),NORTH),
 bench(at(142.2,5.4),SOUTH),bin(at(144.4,5.5),SOUTH),
 bin(at(206,-18.5),NORTH)
];
export const boards=[board(at(203,13.2),EAST,1,2)];
/** the first southern lamp of the map: the piece to the east clears this corner, so it is set again under the wires */
const LAMP=[-14.3,-25.5];
export const lamps=[streetLamp(at(...LAMP),Math.atan2(N[1],N[0]))];

// ---------------------------------------------------------------- cars: parallel rows at both kerbs, the yards of the market, the restaurant 1B and the cafe 54/2
const par=(a,b,g)=>[...at(a,b),+(g*U[0]).toFixed(3),+(g*U[1]).toFixed(3)];
const turned=(a,b,u,n)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)];
export const cars=[
 ...[8.2,14.6,19.8,26.4,32.2,38.8,45.6,51.2,57.8,64.4].map(a=>par(a,nC(a)+3.85,1)),
 ...[85.6,92.4,99.8].map(a=>par(a,nC(a)+3.85,1)),
 ...[118.2,124.6,130.4].map(a=>par(a,nC(a)+3.85,1)),
 ...[154.2,160.8,167.4,174.2,181.2,187.4].map(a=>par(a,nC(a)+3.85,1)),
 ...[202.4,208.8,215.4,222.6].map(a=>par(a,nC(a)+3.85,1)),
 ...[236.2,243.4,250.8,258.2,265.6,273.4,281.2,288.6,295.4].map(a=>par(a,nC(a)+3.85,1)),
 ...[27.4,34.2,41.4,48.6,56.2,63.4,70.8,78.4,85.6].map(a=>par(a,sC(a)-3.85,-1)),
 ...[113.4,120.6,127.8,135.4,142.8,150.2,157.8,165.4,172.6,179.4].map(a=>par(a,sC(a)-3.85,-1)),
 ...[206.2,213.4,220.8,228.2,235.4,242.8,253.6,261.2,268.6,275.4,281.8].map(a=>par(a,sC(a)-3.85,-1)),
 // the yard of the market 1G
 ...[[42,19],[46.5,19],[51,19],[56,19],[61,19],[66,19],[43.5,26],[48,26],[53,26],[58,26],[63,26],[67,26],[44,33],[49,33],[54,33],[59,33],[64,33],[45,40],[50,40],[55,40],[60,40],[65,40],[46,46],[52,46],[58,46],[64,46]].map(p=>turned(...p,0,1)),
 // before the restaurant 1B and the cafe 54/2
 ...[[166,30],[170.5,30],[175,30],[179.5,30],[184,30],[168,42],[173,42],[178,42],[183,42]].map(p=>turned(...p,0,1)),
 ...[[214,48],[219,48],[224,48],[229,48]].map(p=>turned(...p,0,1))
];

// ---------------------------------------------------------------- marks of wear
const ink=roadPaint(at);
export const marks=[
 ...ink.patch(26,nC(26)-1.2,4.6,1.15,.34),...ink.patch(56,sC(56)+1.2,5.2,1.4,.36),
 ...ink.patch(84,nC(84)+1.4,4.4,1.2,.32),...ink.patch(116,sC(116)-1.1,3.8,1.6,.38),
 ...ink.patch(158,nC(158)-1.3,5.4,1.3,.35),...ink.patch(192,sC(192)+1.2,4.8,1.1,.34),
 ...ink.patch(238,nC(238)+1.3,4.2,1.5,.33),...ink.patch(272,sC(272)-1.2,5.6,1.2,.36),
 ...ink.patch(298,nC(298)-1.1,3.6,1.7,.32),...ink.patch(18,sC(18)+1.4,4,1.2,.3),
 ...ink.crack([[52,sC(52)+3.4],[52.6,sC(52)+1.2],[52.1,sC(52)-1.6],[52.8,sC(52)-4]]),
 ...ink.crack([[118,nC(118)-3.6],[118.8,nC(118)-1.2],[118.2,nC(118)+1.4],[118.9,nC(118)+4]]),
 ...ink.crack([[246,sC(246)+3.2],[246.6,sC(246)+.8],[246.1,sC(246)-1.8],[246.8,sC(246)-4.2]])
];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={
 gar1:onWall([13.3,12.2],[24.2,11.0],[2.4,10.3]),gar2:onWall([47.2,13.7],[66.4,13.2],[28.1,11.4]),
 shop13:onWall([80.2,43.2],[90,25.3],[74.7,24.6]),
 service:onWall([134.8,-47.9],[90,-46.8],[179.3,-41.4]),carwash:onWall([212.5,-36.1],[197.7,-31.8],[226.9,-30.8]),
 mag:onWall([35.5,91.4],[70.6,54.3],[-1.7,51.4])
};
const SHUT=[[.24,.25,.24],[.20,.24,.22],[.28,.21,.16],[.26,.24,.20],[.19,.21,.23],[.23,.26,.24]],WHITEISH=[.66,.65,.61],BLUE=C('#1f5aa4'),RED=[.38,.04,.03],BAND=C('#8e8578'),PLINTH=C('#5d5850');
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the two low rows of garages and workshops: brown roller shutters between pale piers
 for(const[k,n,skip]of[['gar1',5,[]],['gar2',8,[2,5]]]){const W=wall(k);if(!W)continue;const d=W.L/n;
  W.B(M.trim,W.L/2,3.42,.1,W.L+.15,.42,.26,BAND);W.B(M.trim,W.L/2,.16,.08,W.L+.1,.32,.2,PLINTH);
  for(let i=0;i<n;i++){const u=(i+.5)*d;if(skip.includes(i)){W.B(M.trim,u,1.45,.05,d-.7,2.7,.1,C('#c8bca4'));continue}
   rollShutter(kit,W,u,Math.min(2.9,d-1.7),2.6,SHUT[(i+(k==='gar2'?2:0))%SHUT.length])}}
 // ---- the market 1G: a plain hall with a pale band and one long word over the parking
 {const W=wall('mag');if(W){W.B(M.trim,W.L/2,7.35,.16,W.L+.2,.55,.32,C('#a63b2c'));wallText(kit,W,'СУПЕРМАРКЕТ',W.L*.42,7.35,.62,WHITEISH,{offset:.36})}}
 // ---- the fast-food house 1/3: terracotta walls, white cornices and frames, broad windows
 {const W=wall('shop13');if(W){
  for(const[h,t,o]of[[3.45,.34,.13],[6.85,.4,.16],[.32,.62,.11]])W.B(M.trim,W.L/2,h,o,W.L+.12,t,o*1.4,WHITEISH);
  for(const u of[.42,W.L-.42])W.B(M.trim,u,3.55,.14,.62,6.8,.28,WHITEISH);
  const n=4,d=(W.L-1.4)/n;for(let i=0;i<n;i++){const u=.7+(i+.5)*d;
   W.B(M.trim,u,5.02,.07,1.62,1.45,.11,WHITEISH);W.B(M.gl,u,5.02,.15,1.34,1.18,.05,[.07,.09,.1]);
   W.B(M.trim,u,2.1,.07,d-.55,1.95,.1,WHITEISH);showcase(kit,W,u,d-.8,{bottom:1.2,top:2.95,depth:.16,color:[.09,.11,.12]})}
  sign(kit,W,W.L/2,5.2,3.95,{text:'БУРГЕРЫ',color:C('#76281c'),height:.72,offset:.22,depth:.2})}}
 // ---- the service building 1a/4: a long one-storey workshop, windows in a row, brown fascia, boards of the car service
 {const W=wall('service');if(W){W.B(M.trim,W.L/2,4.44,.12,W.L+.15,.42,.26,C('#6f6152'));W.B(M.trim,W.L/2,.27,.1,W.L+.1,.54,.22,C('#8b8174'));
  for(let u=4.8;u<W.L-3.2;u+=5.6){if(Math.abs(u-50)<3||Math.abs(u-69)<3)continue;W.B(M.trim,u,2.3,.12,1.9,1.42,.14,C('#d8d2c4'));W.B(M.gl,u,2.3,.2,1.62,1.16,.06,[.10,.13,.15])}
  for(const[u,w,t,c]of[[11,3.2,'СТО',BLUE],[27,5.4,'24 ЧАСА',RED],[58,3.2,'СТО',BLUE],[76,5.4,'24 ЧАСА',BLUE]])wallText(kit,W,t,u,3.86,.62,c,{offset:.32});
  rollShutter(kit,W,50,3.1,3.05,[.36,.38,.36]);rollShutter(kit,W,69,3.1,3.05,[.32,.34,.33])}}
 // ---- the car wash 1A/1: dark charcoal walls, brown fascia, a blue band with a long word, white-framed panes, an open bay, a white board on the roof
 {const W=wall('carwash');if(W){W.B(M.trim,W.L/2,4.3,.14,W.L+.1,.52,.3,C('#7a4b2f'));W.B(M.trim,W.L/2,.34,.1,W.L,.68,.2,C('#2f3132'));
  W.B(M.met,W.L/2,3.46,.24,W.L-1.2,.82,.1,BLUE);sign(kit,W,W.L/2,8.4,3.46,{text:'КӨЛІК ЖУУ • АВТОМОЙКА',color:BLUE,height:.78,offset:.3,depth:.07});
  for(const u of[4.3,8.4,12.5]){W.B(M.trim,u,1.9,.12,3.1,2.45,.16,C('#d9d6cc'));W.B(M.gl,u,1.9,.2,2.8,2.15,.06,[.10,.14,.16]);
   for(const x of[-1.36,0,1.36])W.B(M.trim,u+x,1.9,.24,.08,2.25,.08,C('#e4e2db'));W.B(M.trim,u,2.55,.24,2.8,.08,.08,C('#e4e2db'))}
  rollShutter(kit,W,17.6,2.6,2.65,[.26,.28,.28]);
  W.B(M.gl,23.4,1.65,.18,4.4,3.1,.06,[.03,.04,.05]);W.B(M.trim,23.4,3.28,.22,4.7,.16,.12,C('#c9c6bd'));
  const u=5.6;W.B(M.trim,u,5.28,.12,5.4,1.35,.18,C('#e8e6df'));wallText(kit,W,'АВТОМОЙКА',u,5.28,.62,BLUE,{offset:.25})}}
 // ---- the glass vaults over the stairs of the underpass and the carport of the yard
 glassVault(place(313.0,24.3),{l:17.5,w:6.5,base:.85,rise:3.0,stone:C('#8f8d86'),glass:[.10,.30,.28],rib:[.55,.56,.54]});
 glassVault(place(315.3,-20.0),{l:17.5,w:6.4,base:.85,rise:3.0,stone:C('#8f8d86'),glass:[.10,.30,.28],rib:[.55,.56,.54]});
 // ---- the trolley wires on the kerb lamps of both sides
 // the third number is the distance to the axis where the wires still swing over from the line of the piece to the east
 const tp=(L,dir)=>L.map(([a,b,o])=>[...at(a,b),dir,o??(dir>0?sC(a)-b:b-nC(a))]);
 const NL=[[16.8,-1.2,10],[94.3,1.5],[126.8,2.5],[190.7,4.8],[213.2,5.9],[277.1,9.3]],SL=[[...LAMP,9.7],[20.8,-24.4,6.6],[107.9,-21.3],[171.8,-18.8],[253.4,-14.7],[317.4,-11.4]];
 trolley(kit,tp(NL,-1),-N[0],-N[1],{band:.2});
 trolley(kit,tp(SL,1),N[0],N[1],{band:.2});
 // ---- the span from the last lamps of the piece to the east (a, b, metres to its axis), so that the wires do not end in the air
 for(const[a,b,o,L,g]of[[-16,-1,12.2,NL,-1],[-31.1,-33.1,19.3,SL,1]]){const p=at(a,b),q=at(L[0][0],L[0][1]);if(!kit.here(...p))continue;
  const end=(e,d)=>[e[0]+N[0]*g*d-kit.X,kit.y(...e)+6.1,e[1]+N[1]*g*d-kit.Z];
  for(const v of[3.2,3.8])kit.wire(end(p,o-v),end(q,L[0][2]-v),.15,.2,.13,3)}
}
