// Zone mikro: Abai avenue between Islama Karimova and Turkebaeva streets, both sides, 340 m. Outlines, addresses and storeys: OpenStreetMap (2026).
// Looks, only looked at: KartaView drive 6350041 (14 November 2022, eastward on the southern half; the leafless drive shows both sides) and the Commons photograph
// "shops and cafes at Abay Avenue 160" (17 August 2026); roofs and yards: Esri World Imagery; complexes: O'NER Towers (Abay 165 blocks 8, 9, 10; BI Group, 2022-2024),
// Gaukhartas (Abay 150/230, MAG Group, 2009), Kristall (Abay 160 k2, k5, k8, Qazaq Stroy, 2024). 2GIS gave the storeys of 160 (18-21, the map has 20).
// Written as a = metres west of Karimova along the southern half of Abay, b = metres north of it: at(a, b). South carriageway b -3..9.5, median 10..17.5,
// north carriageway 18..31 (east of Turgut Ozala); west of it the map draws one carriageway -4..21, with the narrow green strip STRIP between the two ways, south pavement b -9..-5, north pavement 34..38 (east) and 20..30 (west).
// On no picture: the yard sides of the towers, the houses beyond the second row of the private sector, the garages behind the fence of 177A. They are kept plain.
// The 2022 drive shows the blue hoarding of the Kristall site; the 2026 photograph shows the finished shops, so the hoarding and its map fence are gone.
// Format: README.md here.
import {F,M} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {door,board,bench,bin,fence,walls,sign,wallText,roadSign,streetObjects,roadFrame,framePlate,hungSignal,signalPost,kerbRing,screenPillar} from './street-kit.js';
const O=[-5531,2294],LEN=Math.hypot(336,49),U=[-336/LEN,49/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p));
const HEADING=v=>(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360,NORTH=HEADING(N),WEST=HEADING(U);

// ---------------------------------------------------------------- houses
const GL={lv:16,kind:2,k:5,sd:.4,wall:'#b6bcbb',h:51.5,shape:0,roof:'#77766f',plinth:C('#37393b')};
const RES=(sd,wall,o)=>({lv:16,kind:3,k:11,sd,wall,h:51.5,shape:0,roof:'#706f69',plinth:C('#6f6c64'),...o});
const KR=(wall,sd,o)=>M(20,wall,sd,{roof:'#6e6c65',plinth:C('#3a3836'),...o});
const ON=(wall,sd)=>M(17,wall,sd,{roof:'#6f6f68',plinth:C('#8a7e6b')});
const HOME=(wall,roof,o)=>({lv:2,kind:5,k:13,sd:.4,wall,h:7.4,shape:1,roof,plinth:C('#7b7062'),...o});
export const houses=[
 // south, Gaukhartas: the two glass towers of sixteen storeys with faceted plans, the long four-storey office in front, the slabs and the low annex behind
 [...at(21.1,-66.3),GL],[...at(130.7,-55.8),{...GL,sd:.5,wall:'#b1b8b8'}],
 [...at(63.9,-55.8),{lv:4,kind:4,k:5,sd:.4,wall:'#bfc3c0',h:13.7,shape:0,roof:'#77766f',plinth:C('#3b3d3f')}],
 [...at(27.6,-140.8),RES(.4,'#cdc8bc')],[...at(29.7,-188.9),RES(.5,'#c8c3b7')],[...at(138.1,-131.4),RES(.4,'#cbc6ba',{h:51.5})],
 [...at(140.2,-179.9),RES(.6,'#c6c1b5')],[...at(86.1,-169.8),F(.5,'#c9c4b8',{lv:17,h:54.6,shape:0})],
 [...at(16.6,-123.8),{lv:3,kind:4,k:11,sd:.4,wall:'#b7b3aa',h:10.5,shape:0,roof:'#6f6e68'}],
 // south, the car showroom at the corner of Turgut Ozala: dark glass with a pale fascia
 [...at(185.7,-27.9),{lv:2,kind:4,k:5,sd:.45,wall:'#3f454a',h:7.4,shape:0,roof:'#606264',plinth:C('#2a2c2e')}],
 [...at(191.5,-17.4),{lv:1,kind:4,k:5,sd:.4,wall:'#4a5055',h:4.2,shape:0,roof:'#626466'}],
 // south, Kristall (Abay 160): travertine and fibre cement panels in honey beige on a dark foot; the towers stand 40 m back behind their court
 [...at(200.2,-63.8),KR('#cdc0a5',.45)],[...at(257.6,-64.5),KR('#c7baa0',.5)],[...at(310.1,-69),KR('#d0c3a9',.55)],
 [...at(285,-115.3),KR('#c9bca2',.4)],[...at(259.8,-160.5),KR('#c6b99f',.5)],[...at(307.1,-152.3),KR('#cabda3',.45)],
 [...at(200.6,-156.2),KR('#c8bba1',.5)],[...at(233.8,-202.2),KR('#cdc0a5',.45)],
 // north, O'NER Towers (Abay 165 blocks 8, 9, 10): pale travertine and fibre cement, 17 storeys, in the park behind the avenue; nine-storey slabs of the same quarter behind
 [...at(35.2,82.3),ON('#dcd2bc',.5)],[...at(80.5,83.3),ON('#d8ceb8',.45)],[...at(122.2,85.3),ON('#e0d6c0',.55)],
 [...at(26.3,133.8),F(.5,'#b8b1a2',{lv:9,roof:'#6d6d67'})],[...at(24.9,162.6),F(.6,'#b3ac9d',{lv:9,roof:'#6d6d67'})],
 [...at(46.2,186.6),F(.5,'#bbb4a5',{lv:9,roof:'#6d6d67'})],[...at(38,203),F(.6,'#b6ae9e',{lv:9,roof:'#6d6d67'})],
 [...at(125.5,167.5),F(.5,'#b9b2a3',{lv:9,roof:'#6d6d67'})],[...at(126.8,137.2),F(.6,'#b3ac9d',{lv:9,roof:'#6d6d67'})],
 [...at(96,187.4),{lv:5,kind:3,k:0,sd:.5,wall:'#b9b2a3',h:16.9,shape:1,roof:'#7a4a3a'}],
 // north-west, the row of five two-storey private houses with pale hipped roofs behind their fences, the small house at the pavement, the back row
 [...at(188.6,53.7),HOME('#d7c9b4','#b5b3a6')],[...at(215.8,55),HOME('#dccfb9','#d3d6d6')],
 [...at(243.8,57.1),HOME('#d8ccb6','#c9c0a8')],[...at(283.4,61),HOME('#d4c8b3','#c2c4bf')],
 [...at(313.9,59.3),HOME('#d0c9b8','#a9b3a6')],
 [...at(203.6,32.2),HOME('#cfcabf','#8b8e89',{sd:.5})],
 [...at(177.7,95.2),HOME('#d6cab5','#9a5a45')],[...at(191.1,91.9),HOME('#d9ccb6','#c6c8c3')],
 [...at(208.4,95.9),HOME('#d6cbb7','#b9b7ae',{lv:1,h:4.2})],[...at(256.6,104.8),HOME('#d6cbb7','#8f9a99',{lv:1,h:4.2})],
 [...at(286.4,101.5),HOME('#d9cdb8','#c3bfb2',{lv:1,h:4.2})],[...at(319.2,104.2),HOME('#d6ccb9','#7d6a5f',{lv:1,h:4.2})],
 [...at(230.1,102.3),HOME('#d8ccb8','#6b5b52')]].filter(Boolean);

export const fronts=[
 // Kristall: the shops of the three towers face the court (2026 photograph)
 door(at(197,-43.3),0),door(at(204,-42.9),1),door(at(211,-42.5),3),door(at(217,-42.1),30),
 door(at(255,-43.95),65),door(at(262,-43.57),3),door(at(270,-43.14),0),door(at(275,-42.87),13),
 door(at(308,-48.58),0),door(at(315,-48.2),4),door(at(322,-47.82),1),door(at(328,-47.45),30),
 // Gaukhartas office at the drive: bank, cafe, chemist
 door(at(60,-37.15),5),door(at(82,-35.0),1),door(at(100,-33.25),4)];

// ---------------------------------------------------------------- the ground
/** the green strip between the two ways west of Turgut Ozala, which the map leaves out; seen on the drive of 2022 and from above. There it is 2 to 3 m wide and as long as the
 *  piece; here only as wide as the lanes of the map leave room for, and it ends where the ways come together */
const STRIP=[[186.4,11.9],[187.4,11.35],[197,10.95],[230,9.68],[266.8,8.42],[268,8.72],[267,9.13],[230,10.9],[197,12.4],[187.4,12.9],[186.4,12.4]];
export const ground=[[0,line(...STRIP)]];
export const inlay=[
 // paved apron of the Gaukhartas office between its wall and the drive, the bus stop pad, the courts of the three Kristall towers and the ways from the pavement to them
 [2,line([56,-37.9],[104,-33.5],[104,-22.6],[56,-26.4]),null,true],
 [2,strip(57.2,67.8,-13.4,-5.8),null,true],
 [2,strip(191.5,224,-43.4,-33.6),null,true],[2,strip(247.5,282,-44.2,-33.8),null,true],[2,strip(299.5,334.5,-49.4,-33.5),null,true],
 [2,strip(258,264,-33.8,-28.4),null,true],[2,strip(312,318,-33.5,-28),null,true],
 [2,strip(194,198,-33.6,-8.2),null,true],[2,strip(314,318.4,-33.5,-8.2),null,true]];
/** the fence of the Kristall site of the map and one tree on the corner drive, one in the paved court go */
export const clear=[
 strip(182,185,-63,-59),strip(321,324,-127,-124),
 strip(264,267.2,-41.5,-38.5),strip(335,338,-30.5,-27)];

// ---------------------------------------------------------------- posts, wires, lamps
const S_POSTS=[[24.1,-4.2],[56,-5.4],[88.1,-3.1],[120,-4.4],[150,-2.2],[195.6,-2.2],[228,-5.3],[259.6,-4.4],[292,-8.4],[323.5,-6.6]],
 N_POSTS=[[15.5,32.7],[47,38.6],[79.5,30.3],[111,36.2],[143.5,27.8],[197.5,25.5],[229.5,29.2],[261.5,22.5],[297,26.2]];
const cS=a=>a<171?2.5+3.3*Math.min(1,a/171):5.8-5.1*Math.min(1,(a-171)/169);
const cN=a=>a<99?26.2-3.8*a/99:a<171?22.4-2.7*(a-99)/72:19.7-8.2*(a-171)/169;
const ANG_S=Math.atan2(N[1],N[0]),ANG_N=Math.atan2(-N[1],-N[0]);
const ADD_S=[[56,-5.4],[120,-4.4],[150,-2.2],[228,-5.3],[292,-8.4]],ADD_N=[[47,38.6],[111,36.2],[229.5,29.2],[297,26.2]];
export const lamps=[...ADD_S.map(([a,b])=>[...at(a,b),ANG_S,1]),...ADD_N.map(([a,b])=>[...at(a,b),ANG_N,1])];

// ---------------------------------------------------------------- trees: the park of O'NER is planted densely, the private yards and the verges by the towers too
const T=[ /* north-east park and its upper lawn */
 [102.3,55.6,15.7,'birch'],[30.9,43.6,11.3,'elm'],[31,53.1,18.3,'street'],[51.9,52.6,15.3,'elm'],[79.2,54,11.8,'oak'],[90,54.6,17.4,'street'],[71.6,52.4,13.7,'elm'],[153.4,44.6,12.6,'street'],[90.1,40.7,18.9,'oak'],[114.6,54.9,12.9,'birch'],[109.3,39.4,13.6,'elm'],[66.5,55.6,11.3,'street'],[96.7,46.9,14.3,'elm'],[90.3,45.8,18.7,'oak'],[98.6,42.9,14,'street'],[138,38.6,13.7,'elm'],[154,50,15.4,'street'],[55.3,54.9,16.6,'oak'],[58.7,49.8,14.8,'birch'],[114.5,41.4,16.8,'elm'],[22.8,54.7,12.6,'street'],[114,46.8,18.2,'elm'],
 [25.6,66.4,11.6,'elm'],[49.6,65.8,15.6,'oak'],[54.8,75.6,11.7,'street'],[89.4,66.9,16.9,'elm'],[76.6,64.9,15.1,'street'],[81.3,66.5,15.7,'oak'],[57.8,64.6,17.5,'birch'],[130.2,68.8,12.5,'elm'],[103.9,75.7,15.7,'street'],
 /* north-west frontage, yards and back gardens */
 [283.8,35.1,15,'elm'],[251.7,32.2,12.3,'street'],[231.3,36.1,14.5,'oak'],[188.4,34.4,12.6,'birch'],[308.9,35.1,13.6,'elm'],[290.2,32.6,16.4,'street'],[244.7,35.9,14,'elm'],[222,32.3,14.1,'oak'],[259.3,34.8,15.5,'street'],[303.3,33,16.6,'elm'],
 [320.1,80.9,14.5,'birch'],[311.9,47.3,13.6,'elm'],[263.1,73.8,11.3,'street'],[314.5,82.3,16.2,'elm'],[189.6,71.6,11.1,'oak'],[286.2,49.5,13,'street'],[203.3,69.5,14.1,'elm'],[291.1,54.2,12.6,'street'],[274.7,78.9,17.7,'oak'],[272.5,72.6,9.1,'birch'],[258.7,50.3,13.2,'elm'],[212.8,75.3,10.4,'street'],
 /* south verge of Gaukhartas and the lawn before the court of Kristall */
 [44.3,-13.6,12,'elm'],[27.4,-14.7,16.2,'oak'],[36.1,-14.9,10.4,'street'],[70.8,-10.5,12.6,'elm'],[77.5,-11.1,13.3,'street'],[93.6,-10.3,14,'oak'],[49.4,-12.5,14.9,'birch'],
 [311.3,-23.4,17.3,'elm'],[220.2,-9.9,14.2,'street'],[310.1,-13.3,12.4,'oak'],[214.7,-18.9,13,'birch'],[240.1,-19.9,13.9,'elm'],[276,-20.7,14.2,'street'],[228.3,-21.2,17.9,'elm'],[267.2,-17.5,16.7,'oak'],
 /* spruces and clipped shrubs on the lawn before the office, no two of one height (2022 drive) */
 [95.4,-9.4,4.6,3],[99.2,-10.2,6.3,3],[109.6,-9.1,5.4,3],[113.1,-10.3,3.7,3],[117.8,-9.6,7.1,3],[124.9,-9.9,4.9,3],[128.3,-9,1.5,4],[130.6,-9.4,1.2,4],[133.9,-9.1,5.8,3],[138.8,-9,1.6,4],[141.3,-9.1,1.3,4]];
export const trees=T.map(([a,b,h,k])=>[...at(a,b),h,k]);

// ---------------------------------------------------------------- things, boards, parked cars
export const things=[[...at(62,-10.7),NORTH,'stop'],bench(at(67.4,-10.6),NORTH),bin(at(57.2,-10.4),NORTH),bench(at(127,-8.3),NORTH),
 // the terraces of the cafes before Kristall (2026 photograph)
 ...[[258.5,-39.4],[266.5,-38.4],[273.5,-39.8],[312,-44],[320.5,-43.2]].map(p=>[...at(...p),NORTH,'terrace'])];
/** the low railing between the walk and the parking place of the office (2022 drive) */
export const fences=[fence(line([143.2,-9.4],[160.5,-9.4]),0,1)];
export const boards=[board(at(52,-12.6),WEST,3,2)];
/** [a, b, turn from the way west in degrees]: nose to the wall of the office and of the first tower, along the kerb before Kristall and in the northern lane, with the gaps of a real parking place */
export const cars=[
 [13.6,-20.6,89],[16.3,-20.7,91],[19.1,-20.8,89],[21.7,-20.8,271],[27.4,-21.1,90],[32.9,-21.5,92],[9.7,-14.7,0],[16.4,-14.5,-1],[22.7,-14.4,2],[39,-18.6,0],[44.4,-18.7,2],[51.6,-18.6,1],
 [57,-19.5,269],[62.4,-19.6,272],[65.4,-19.7,268],[68,-19.6,88],[70.9,-19.4,272],[81.7,-19.8,267],[84.4,-19.5,271],[87.2,-19.4,91],[90.1,-19.8,269],[92.9,-19.5,267],[98.2,-19.4,272],[100.9,-19.7,271],
 [103.9,-15.1,270],[112.3,-15,268],[115.3,-15.4,271],[132.1,-15,269],[134.8,-15,89],[137.6,-15.1,269],[140.4,-15.4,271],[143.3,-15.1,273],
 [240.1,-25.8,1],[247.3,-26.5,-1],[253.7,-26.5,-3],[276.6,-28.4,0],[283.6,-29,1],[289.5,-28.9,2],[303.3,-29.2,2],[308.9,-29.7,-2],[315.5,-29.5,-3],[322.3,-30,-1],[328.3,-30.2,-1],
 [201,40.8,183],[219.1,41.6,181],[226.6,41.9,1],[232,42.3,180],[244.6,42.7,181],[251.9,43,178],[257.9,43.2,181]].map(([a,b,t])=>{const c=Math.cos(t*Math.PI/180),d=Math.sin(t*Math.PI/180);return[...at(a,b),+(U[0]*c+N[0]*d).toFixed(3),+(U[1]*c+N[1]*d).toFixed(3)]});

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={o150:onWall([63.9,-55.8],[47.2,-39.7],[99,-34.17]),show:onWall([205,-24],[202.5,-13.3],[211.8,-13.2])};
const FOOT=C('#d9ae22'),RED=[.55,.075,.06],SOOT=[.055,.058,.062],SLATE=[.42,.44,.43],IVORY=C('#d6d2c6');
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- Gaukhartas office: pale bands over the glass, the long red light of the podium
 {const W=wall('o150');if(W){
  W.B(M.trim,W.L/2,13.1,.16,W.L,.55,.36,SLATE);W.B(M.trim,W.L/2,3.9,.15,W.L,.28,.32,SOOT);
  W.B(M.trim,W.L*.62,4.65,.22,W.L*.44,.8,.42,RED);
  sign(kit,W,W.L*.15,4.65,3.2,{text:'БАНК',color:SOOT,height:.76});
  sign(kit,W,W.L*.9,4.65,3.2,{text:'КОФЕЙНЯ',color:[.05,.18,.12],height:.76})}}
 // ---- the showroom: a pale fascia with its name over dark glass
 {const W=wall('show');if(W){
  W.B(M.trim,W.L/2,6.6,.16,W.L,1,.34,IVORY);W.B(M.trim,W.L/2,1.5,.12,W.L,.22,.26,SOOT);
  wallText(kit,W,'АВТОСАЛОН',W.L/2,6.6,.62,C('#1c252c'))}}
 // ---- the wires of the trolley buses along both sides
 trolley(kit,S_POSTS.map(([a,b])=>[...at(a,b),1,+(cS(a)-b).toFixed(2)]),N[0],N[1],{band:.2});
 trolley(kit,N_POSTS.map(([a,b])=>[...at(a,b),-1,+(b-cN(a)).toFixed(2)]),-N[0],-N[1],{band:.2});
 // ---- signs of the bus stop and of the parking place of Kristall
 roadSign(place(64.6,-5.95),{kind:'bus',g:1});
 roadSign(place(262,-6.6),{kind:'parking',g:1});
 // ---- both sides of Turgut Ozala: blue and yellow frames with lanes and lights, the kerb of the strip, the lit pillar at the corner of the showroom
 kerbRing(place,STRIP);
 roadFrame(kit,at(198,11.65),at(198,-3.6),{foot:FOOT,bays:12});framePlate(place(198,2.2),'sss');framePlate(place(198,5.2),'');hungSignal(place(198,7),6.3,1);
 roadFrame(kit,at(136,12.3),at(136,29),{foot:FOOT,bays:13});framePlate(place(136,20.6),'lss',{g:-1});hungSignal(place(136,24),6.3,-1);signalPost(place(136.5,12.3),{arm:3.4,side:-1,g:1});
 screenPillar(place(208,-8.3));
}
