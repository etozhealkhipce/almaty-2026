// Zone mikro: Abai avenue, piece 21 of 34, part 2 of the way from Prokofiev street to Utegen Batyr street, both sides, 397 m.
// a = metres west-southwest from (-6514, 2730), b = metres to the north-west (positive = the park and Sairan lake side, negative = the ice arena side).
// Sources: OpenStreetMap (outlines, addresses, roads, stops, December 2026); KartaView 6350041 (14 November 2022, eastward, 13 frames), 7083609 (8 April 2023, eastward, 8 frames),
// 5970345 (23 August 2022, the crossing); Esri World Imagery (roofs, parking, paths, tree rows); 2GIS and Zoon (AKAS business centre 218/1, 6 storeys; restaurant Traktir Medved, Shchepetkova 137; Hogo, Sairan 2/1; cafe Bukhara, Sairan 2/2);
// Commons panoramio "Spusk vody" (the reservoir weir north of the park). No photograph shows: the back yards south of 218/1 and of the restaurant, the east end of Hogo, the yard side of the 5-storey house 2, the inside of the arena. They are kept plain.
// Signs carry general words only: Hogo and Bukhara are not in the name sheet, so the signs read "РЕСТОРАН", "Дәмхана". Format: README.md here.
import {C,r2,tools} from './republic-parts.js';
import {trolley} from './opera-kit.js';
import {five,nine,door,bench,bin,fence,walls,laths,showcase,sign,streetObjects,roadPaint,board,castFence,fuelCanopy,priceStele,tinFence} from './street-kit.js';

const O=[-6514,2730],LEN=Math.hypot(302,257),U=[-302/LEN,257/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),HEAD=v=>(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360,NORTH=HEAD(N),SOUTH=(NORTH+180)%360,WEST=HEAD(U);
const bend=(...P)=>a=>{let i=0;while(i<P.length-4&&a>P[i+2])i+=2;const t=Math.max(0,Math.min(1,(a-P[i])/(P[i+2]-P[i])));return P[i+1]+(P[i+3]-P[i+1])*t};
/** kerbs of the carriageway of the map: KS = south kerb, KN = north kerb; MID = the middle of the median between the halves */
const KS=bend(0,24.4,20,23.25,40,22.25,60,20.75,80,19.5,100,18.25,120,17,140,15.75,160,14.5,180,13.25,200,11.75,220,9.75,240,8,260,6.25,280,4.25,300,2.5,320,.75,340,-1,360,-3,380,-5.5,397,-8),
 KN=bend(0,52.6,20,51.5,40,50.5,60,49.5,80,47.5,100,45.75,120,44,140,42,160,40.25,180,38.5,200,37,220,35.25,240,33.5,260,32,280,30.25,300,28.75,320,27,340,25.25,360,23.5,380,21,397,18.5),
 MID=a=>(KS(a)+KN(a))/2;
const band=(a0,a1,f,g,s=10)=>{const n=Math.max(1,Math.round((a1-a0)/s)),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return[...A.map(a=>at(a,f(a))),...A.reverse().map(a=>at(a,g(a)))]};

// ---------------------------------------------------------------- houses
const HOME=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:4.2,shape:1,roof,...o});
const NINE=wall=>nine({lv:9,h:29.4,wall,plinth:'#6c6860',roof:'#7c7d79',shape:0,shops:0});
const ARENA={lv:3,kind:4,k:15,sd:.2,wall:'#cfd4d3',h:10.2,shape:0,roof:'#a7aeb0',plinth:C('#7f8583'),shops:0,balconies:false,bare:true};
const HOGO={lv:2,kind:1,k:4,sd:.4,wall:'#76553c',h:7.2,shape:0,roof:'#3c3a37',plinth:C('#44332a'),shops:0,balconies:false,bare:true};
const BUKHARA={lv:1,kind:1,k:13,sd:.5,wall:'#b9a688',h:4.3,shape:1,roof:'#8a4534',plinth:C('#6a5f52'),shops:0,balconies:false};
const AKAS={lv:6,kind:4,k:12,sd:.45,wall:'#cdb6a2',h:20,shape:0,roof:'#8a8c88',plinth:C('#7d756c'),shops:0,balconies:false,bare:true};
const MEDVED={lv:2,kind:1,k:6,sd:.45,wall:'#7d5a3c',h:7.6,shape:2,roof:'#6f7c77',plinth:C('#4f3c2c'),shops:0,balconies:false};
const FSSHOP={lv:1,kind:1,k:4,sd:.4,wall:'#e0e2de',h:4.3,shape:0,roof:'#7d7f7b',plinth:C('#6b6d68'),shops:0,balconies:false,bare:true};
const PAV220={lv:1,kind:1,k:3,sd:.4,wall:'#3b3d3f',h:4.2,shape:0,roof:'#2c2e30',plinth:C('#2a2b2c'),shops:0,balconies:false,bare:true};
const OFFICE={lv:3,kind:4,k:12,sd:.4,wall:'#c8c6be',h:10.5,shape:0,roof:'#7a7c79',plinth:C('#6b6962'),shops:0,balconies:false,bare:true};
const SHED={lv:1,kind:4,k:4,sd:.4,wall:'#c6cac7',h:3.1,shape:0,roof:'#7e8586',plinth:C('#7c7f7b'),shops:0,balconies:false};
export const houses=[
 // north: one small pavilion stands in the park of the reservoir
 [...at(88.5,75),{lv:1,kind:4,k:4,sd:.5,wall:'#c8bca8',h:3.5,shape:1,roof:'#a14a34',plinth:C('#7c7468'),shops:0,balconies:false}],
 // north behind Sadovnikova street: two 9-storey panel slabs, the 5-storey house 2 in cream plaster, the low Hogo, cafe Bukhara, the office behind
 [...at(270.6,68.4),NINE('#b6b2a8')],[...at(252.3,96.2),NINE('#c0bcb1')],
 [...at(315.7,77.5),five('plaster',{lv:5,h:16.2,wall:'#cdbb9a',sd:.35,plinth:'#7a7064',roof:'#858681',shape:0,shops:0})],
 [...at(316.7,45.8),HOGO],[...at(337.2,45.5),BUKHARA],[...at(362.3,73.2),OFFICE],
 // south: house 133/6, the next 5-storey block, the ice arena and its two low sheds
 [...at(23.5,-42.3),five('brick',{lv:5,h:16.2,wall:'#c6b9a2',sd:.4,plinth:'#7b7367',roof:'#8a8c88',shape:0,shops:0})],
 [...at(33,-71.5),five('panel',{lv:5,h:16.2,wall:'#b7ad9d',sd:.55,plinth:'#6f6960',roof:'#7f807c',shape:0,shops:0})],
 [...at(85.7,-3.5),SHED],[...at(84.7,-20.4),{...SHED,sd:.6,wall:'#bfc4c1'}],
 [...at(118.2,-44.9),ARENA],
 // south after the spillway: AKAS business centre 218/1, restaurant Traktir Medved 137, the fuel station shop (its canopy is drawn below), house 145 behind, pavilion 220
 [...at(276.9,-36.2),AKAS],[...at(319.3,-35.3),MEDVED],[...at(362,-33.1),FSSHOP],[...at(364.3,-23.6),{gone:true,pass:true}],
 [...at(270.4,-96.1),nine({lv:10,h:32.6,wall:'#c4bfb3',plinth:'#6e6a62',roof:'#7c7d7a',shape:0,shops:0})],
 [...at(397.4,-29.6),PAV220],
 // private houses of the yards south of the avenue, no two alike
 [...at(302,-57.4),HOME('#c7b49a','#8a4a38')],[...at(310.6,-66.4),HOME('#b9ab97','#6f7680',{sd:.6})],
 [...at(301.9,-83.8),{lv:2,kind:5,k:13,sd:.5,wall:'#cfc5b2',h:7,shape:1,roof:'#7a4a3c'}],
 [...at(305.7,-94.9),HOME('#b3a795','#5f727a',{sd:.7,lv:2,h:7.2})],
 [...at(314.7,-100.5),{lv:2,kind:5,k:13,sd:.45,wall:'#c9bfae',h:7.2,shape:1,roof:'#8a4f3c'}],
 [...at(226.3,-87.7),HOME('#c2b5a0','#7c6e62')],[...at(360.2,-89.6),HOME('#b9ad9b','#7b4b3f')],
 [...at(384.2,-68.6),{lv:2,kind:5,k:13,sd:.55,wall:'#c6bba9',h:7,shape:1,roof:'#6e5a4c'}],
 [...at(393.7,-55),HOME('#c9bda9','#8b5a45')],[...at(348.3,-107.4),HOME('#c0b39e','#7e4a3a')]
];
export const fronts=[door(at(272.6,-27.55),5),door(at(276.6,-27.8),0),door(at(311,-15.1),2),door(at(322,-16.15),2),
 door(at(316,39.95),2),door(at(337,38.2),1),door(at(362,-30.1),0),door(at(395.5,-27.1),49)];

// ---------------------------------------------------------------- the ground
const pave=P=>[2,P,null,true],lawn=P=>[0,P,null,true];
/** the median between the halves runs on to Utegen Batyr, broken at the turn into Sadovnikova street and before the stop line */
const mseg=(a0,a1)=>{const n=Math.max(2,Math.round((a1-a0)/3)),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n),hw=a=>a<15?1.7-a/15*.5:a<30?1.2-(a-15)/15*.2:1;
 return[...A.map(a=>at(a,MID(a)-hw(a))),...A.reverse().map(a=>at(a,MID(a)+hw(a)))]};
export const ground=[mseg(0,299),mseg(318,381)].map(r=>[0,r]);
const SW0=bend(0,19.25,10,18.3,20,18,30,17.5,40,17,50,16.4,60,15.6,70,15,80,14.5,90,13.75,100,13,110,12.4,120,11.75,130,11,140,10.25,150,9.5,160,8.75,170,8,180,7,190,6,200,5,209,4.2),
 SW1=bend(0,21.85,10,21.05,20,20.6,30,20.2,40,20,50,19.8,60,19.3,70,18.5,80,17.5,90,16.75,100,15.75,110,15,120,14.25,130,13.5,140,13,150,12.25,160,11.75,170,11,180,9.5,190,8.5,200,7.5,209,7.75),
 SW1b=bend(209,7.75,220,9.5,230,6.05,240,5.05),DWI=bend(262,-2.5,270,-3.75,280,-5);
const NW0=bend(206,.25,220,2.75,294,2.75);
/** south edge of the outer walk of the map between 260 and 340 m, and the north wall of the restaurant 137 as a line in b */
const SWO=bend(260,-2.5,270,-3.75,280,-5,290,-6.25,300,-7.5,310,-8,320,-8.25,330,-8.75,340,-9),MWALL=a=>-13.4-.0976*(a-295.6);
export const inlay=[
 // north 0..182: lawn at the kerb, one walk, lawn over the second walk of the map
 lawn(band(0,182,a=>KN(a)+.25,a=>KN(a)+4.8)),pave(band(0,182,a=>KN(a)+4.8,a=>KN(a)+8.4)),lawn(band(0,182,a=>KN(a)+8.4,a=>KN(a)+11)),
 // south 0..209: the walk carried on from abaya-20, lawn between it and the kerb
 pave(band(0,209,SW0,SW1)),lawn(band(0,209,SW1,a=>KS(a)-.25)),
 // south 209..238: lawn between the wide walk by the spillway and the kerb
 lawn(band(209,238,SW1b,a=>KS(a)-.3)),
 // north 213..294: lawn at the kerb, wide walk, lawn behind it
 lawn(band(213,294,a=>KN(a)+.25,a=>KN(a)+NW0(a))),pave(band(213,294,a=>KN(a)+NW0(a),a=>KN(a)+NW0(a)+4.15)),lawn(band(213,294,a=>KN(a)+NW0(a)+4.15,a=>KN(a)+NW0(a)+6)),
 // south 238..347: lawn at the kerb over ditch and wood strip, the two walks of the map stay
 lawn(band(238,347,a=>KS(a)-2.65,a=>KS(a)-.35)),
 // north 316..365: lawn, wide walk, lawn over the scraps of the map walk
 lawn(band(316,365,a=>KN(a)+.25,a=>KN(a)+2.7)),pave(band(316,365,a=>KN(a)+2.7,a=>KN(a)+6.95)),lawn(band(316,365,a=>KN(a)+6.95,a=>KN(a)+9.2)),
 // forecourt before Hogo and Bukhara, the car apron before AKAS with a walk to its doors, the apron of the restaurant, and the stop apron (last, so they win)
 pave(band(313,332,()=>34.7,()=>40.2)),pave(band(332,344,()=>34.7,()=>38.6)),
 pave(band(262,296,()=>-28.2,()=>-12.5)),pave(band(272.3,276.9,SWO,()=>-12.6)),pave(band(297,338,SWO,a=>MWALL(a)+.3)),
 pave(band(390,404,()=>-27.2,()=>-22.3)),
 pave(band(265,273,DWI,a=>KS(a)-.35))
];

// ---------------------------------------------------------------- trees: the map has the old trees of park, arena and kerb rows; the median row stops at 101 m in the map and is continued here
const rnd=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
const K='oak',E='elm',B='birch';
const MED=[107.5,114.2,122.8,131.6,139.5,148.4,157.2,166.8,175.1,183.6,192.4,201.1,210.2,219.5,228.4,237.8,247.1,256.4,266.2,272.8,281.4,290.2,297.6,324.8,333.6,343.1,352.4,361.2,369.8,377.4];
export const trees=[...MED.map((a,i)=>[a,MID(a)+(rnd(i,1)-.5)*.5,4.3+rnd(i,2)*2.0,i%5===3?E:i%7===2?K:E]),
 [54.8,KN(54.8)+2.2,7.6,E],[246.5,KS(246.5)-2.1,6.2,K],[269.8,KS(269.8)-2.0,5.4,E],[321.6,KS(321.6)-2.1,6.8,K]
].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);
/** map trees standing inside the walks laid here (listed after the check of the raster), cleared one by one */
export const clear=[];

// ---------------------------------------------------------------- posts, lamps and trolley wires
const SPOST=[22,52,84,116,148,182,222,246,280,312,338].map(a=>[a,KS(a)-.75]),NPOST=[20,50,82,114,146,178,210,242,270,334,360].map(a=>[a,KN(a)+.75]);
const ANG_S=Math.atan2(N[1],N[0]),ANG_N=Math.atan2(-N[1],-N[0]);
export const lamps=[...SPOST.map(p=>[...at(...p),ANG_S,1]),...NPOST.map(p=>[...at(...p),ANG_N,1])].map(p=>p.map(v=>+v.toFixed(3)));

// ---------------------------------------------------------------- things
export const things=[bench(at(206.2,6.3),NORTH+2),bin(at(204.5,6.6),NORTH),bin(at(273.6,3.2),SOUTH),bench(at(378.6,27.6),SOUTH),bin(at(381,28.2),SOUTH),
 bench(at(322.4,33.4),SOUTH),bin(at(324,33.5),SOUTH)];

// ---------------------------------------------------------------- fences, boards
const HOB=a=>SW0(a)-.45;
export const fences=[fence(line([74,HOB(74)],[181,HOB(181)]),5,2.0),fence(line([223,-6.9],[263,-6.9]),5,1.15)];
export const boards=[board(at(176,12.4),WEST,4,2),board(at(250.2,5.7),WEST,6,1),board(at(382,-17.6),WEST,2,2)];

// ---------------------------------------------------------------- parked cars: along both kerbs with the gaps of the photographs, rows in the car park before 218/1, a few at the arena apron
const turn=(a,b,u,n)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)];
export const cars=[
 ...[12,15.6,21,26.4,31,52,56.8,63,96,101.5,108,150,154.6,160,166,204,208.2,247,250.4,279,283,288,293,304,308.5,313.5,321,326].map((a,i)=>turn(a,KS(a)+2.0,-1,(i%4-1.5)*.04)),
 ...[8,13,19,68,73.8,106,111,180,185,231,236,241,294,298,318,323,328,335,340,356].map((a,i)=>turn(a,KN(a)-2.0,1,(i%3-1)*.05)),
 ...[228,233,238,243,248,253].map(a=>turn(a,-16,0,1)),...[230,236,242,248].map(a=>turn(a,-28,0,1))
];

// ---------------------------------------------------------------- paint: patches and cracks on the asphalt
const ink=roadPaint(at);
export const marks=[
 ...[[24,36.4,5.2,1.3,.36],[52,35,3.8,2,.3],[84,32.4,6.4,1,.4],[131,28.4,4.6,1.7,.33],[163,26.6,6.2,1.1,.38],[203,22.6,3.4,2.2,.3],[238,18.4,7,1,.36],[262,16.6,4.4,1.5,.33],[291,14.6,5.8,1.2,.38],[329,10.6,3.6,2.1,.31],[371,5.6,6.8,1,.37],
 [33,25.4,5,1.3,.34],[86,21.6,4.2,1.8,.31],[137,19.4,6.4,1,.39],[186,16.2,3.8,2,.32],[224,13.4,5.6,1.2,.35],[271,9,6.8,1,.38],[319,4.6,4.4,1.7,.32],[366,1.4,6,1.2,.36]].flatMap(p=>ink.patch(...p)),
 ...[[[58,27.4],[58.7,31],[58.1,34.6]],[[151,19],[157.6,19.8],[164,19.9]],[[252,6.6],[252.8,10],[252.2,13.6]],[[343,2.4],[350,2.9],[357,2.1]],[[122,17.8],[122.8,21]],[[290,6],[297,6.6],[304,5.8]]].flatMap(ink.crack)
];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
export const WALL={hogo:onWall([316,45],[326,39.2],[306.7,40.3]),bukhara:onWall([337,45],[341.1,37.7],[332.1,38.3]),
 medved:onWall([315,-30],[295.6,-13.4],[332.5,-17]),akas:onWall([275,-38],[267.4,-27.1],[282.4,-28]),
 fs:onWall([362,-33],[356.3,-29.5],[368.2,-30.4]),pav220:onWall([395,-30],[390.9,-27],[397.3,-26.9])};
const WOOD=C('#7b4d30'),NAVY=C('#1d5fa6'),ORANGE=C('#e1871d'),DARKGLASS=[.05,.065,.08];
/** the barrel roof of the ice arena over the map's house: ribbed pale metal, closed gable ends, and a dark low annex at the near end */
function arenaRoof(kit){
 const{S,X,Z,y,rod}=kit,{quad}=tools(kit),M=10,BY=18,L=71.9,SPR=10.2,RISE=5.0,HW0=16.3,HW1=19.2;
 const E=[.2336,.9723],Wv=[-E[1],E[0]],c=at(118.65,-44.75),Y0=y(c[0],c[1]),METAL=C('#c9cfcd'),RIB=C('#9aa3a5');
 const hw=t=>HW0+(HW1-HW0)*t;
 const pt=(t,j)=>{const f=Math.PI*j/M,hh=hw(t),wx=c[0]+E[0]*(t-.5)*L+Wv[0]*Math.cos(f)*hh,wz=c[1]+E[1]*(t-.5)*L+Wv[1]*Math.cos(f)*hh;return[wx-X,Y0+SPR+Math.sin(f)*RISE,wz-Z]};
 for(let i=0;i<BY;i++){const t0=i/BY,t1=(i+1)/BY;for(let j=0;j<M;j++){const f=Math.PI*(j+.5)/M,hh=hw((t0+t1)/2);
  const n=[-E[1]*Math.cos(f)*RISE,hh*Math.sin(f),E[0]*Math.cos(f)*RISE],l=Math.hypot(...n),col=METAL.map(v=>v*(.9+.14*((i*5+j*3)%4)/3));
  quad(S.met,pt(t0,j),pt(t1,j),pt(t1,j+1),pt(t0,j+1),n.map(v=>v/l),col)}}
 for(let i=0;i<=BY;i++){const t=i/BY;for(let j=0;j<M;j++)rod(S.met,pt(t,j),pt(t,j+1),.09,RIB)}
 for(const j of[0,M/2,M])for(let i=0;i<BY;i++)rod(S.met,pt(i/BY,j),pt((i+1)/BY,j),.12,RIB);
 for(const t of[0,1]){const n=[t?E[0]:-E[0],0,t?E[1]:-E[1]],hh=hw(t);
  for(let j=0;j<M;j++){const f0=Math.PI*j/M,f1=Math.PI*(j+1)/M,ax=(t-.5)*L,
   P=(f,up)=>{const w=Math.cos(f)*hh;return[c[0]-X+E[0]*ax+Wv[0]*w,Y0+SPR+(up?Math.sin(f)*RISE:0),c[1]-Z+E[1]*ax+Wv[1]*w]};
   quad(S.met,P(f0,false),P(f1,false),P(f1,true),P(f0,true),n,t?C('#b7bfbf'):C('#b0b8b8'))}}
}
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 arenaRoof(kit);
 {const q=place(101.4,-9.6,0);if(q)q.B(M.trim,0,0,2.9,11,5.8,9,C('#667072'),false)}
 {const W=wall('hogo');if(W){laths(kit,W,W.L/2,W.L-.5,{bottom:.4,top:6.6,o:.12,color:WOOD});sign(kit,W,W.L*.42,5.75,5.4,{text:'РЕСТОРАН',color:C('#2c231c'),offset:.32,depth:.2})}}
 {const W=wall('bukhara');if(W)sign(kit,W,W.L/2,3.5,4.6,{text:'Дәмхана',color:C('#5b3320'),offset:.18,depth:.2})}
 {const W=wall('medved');if(W)sign(kit,W,W.L*.42,5.5,6,{text:'РЕСТОРАН',color:C('#3a2a1c'),offset:.24,depth:.22})}
 {const W=wall('akas');if(W){for(const[u,w]of[[2.6,2.6],[12.3,2.8]])showcase(kit,W,u,w,{bottom:.4,top:2.8,depth:.18,color:DARKGLASS});for(const u of[3.4,7.5,11.6])showcase(kit,W,u,2.6,{bottom:3.7,top:6.1,depth:.18,color:DARKGLASS});W.B(M.trim,W.L/2,6.7,.1,W.L+.2,.24,.24,C('#8b7f73'));W.B(M.trim,W.L/2,3.55,.09,W.L+.2,.16,.2,C('#8b7f73'))}}
 {const W=wall('fs');if(W){W.B(M.met,W.L/2,3.86,.06,W.L+.2,.8,.14,NAVY,false);W.B(M.met,W.L/2,3.36,.06,W.L+.2,.16,.16,ORANGE,false);showcase(kit,W,W.L*.42,W.L*.62,{bottom:.35,top:2.75,depth:.16,color:DARKGLASS})}}
 fuelCanopy(place(364.3,-23.6,0),{l:16,w:13,h:4.9,deep:1,edge:NAVY,line:ORANGE,posts:[[-5.8,-4.4],[0,-4.4],[5.8,-4.4],[-5.8,1.6],[0,1.6],[5.8,1.6]],pumps:[-5.8,0,5.8]});
 priceStele(place(371.2,-13.2),{h:7.2,w:1.8,color:NAVY,rows:4});
 {const W=wall('pav220');if(W){showcase(kit,W,W.L/2,W.L-1.2,{bottom:.35,top:2.75,depth:.14,color:[.04,.055,.065]});W.B(M.met,W.L/2,3.55,.08,W.L*.7,.5,.12,C('#22406e'))}}
 tinFence((a,b)=>place(a,HOB(a)+b,0),74,181,0,{h:2.0,color:C('#35a0ac'),side:1,sheet:2.6,seed:3});
 for(const[a,w,col]of[[96,5.4,C('#4f8f6b')],[128,6.2,C('#4f8f6b')],[162,4.6,C('#4f8f6b')],[118,1.4,C('#e3c42c')]]){const q=place(a,HOB(a)+.04,0);if(q)q.B(M.trim,0,0,.8,w,1.55,.03,col,true)}
 castFence(kit,at(223,-6.9),at(263,-6.9),{h:1.15,step:2.6,color:C('#2f6b42'),cap:C('#274f35'),arc:true});
 trolley(kit,SPOST.map(p=>[...at(...p),1,8.2]),N[0],N[1],{band:.2});
 trolley(kit,NPOST.map(p=>[...at(...p),-1,8.4]),-N[0],-N[1],{band:.2});
}
