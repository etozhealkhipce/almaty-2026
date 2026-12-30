// Zone mikro: Abai avenue between Islama Karimova and Turkebaeva streets, both sides, 340 m. Outlines, addresses and storeys: OpenStreetMap (2026).
// Looks, only looked at: KartaView drive 6350041 (14 November 2022, eastward on the southern half; the leafless drive shows both sides) and the Commons photograph
// "shops and cafes at Abay Avenue 160" (17 August 2026); roofs and yards: Esri World Imagery; complexes: O'NER Towers (Abay 165 blocks 8, 9, 10; BI Group, 2022-2024),
// Gaukhartas (Abay 150/230, MAG Group, 2009), Kristall (Abay 160 k2, k5, k8, Qazaq Stroy, 2024). 2GIS gave the storeys of 160 (18-21, the map has 20).
// Written as a = metres west of Karimova along the southern half of Abay, b = metres north of it: at(a, b). South carriageway b -3..9.5, median 10..17.5,
// north carriageway 18..31 (east of Turgut Ozala) and one carriageway -4..21 west of it, south pavement b -9..-5, north pavement 34..38 (east) and 20..30 (west).
// On no picture: the yard sides of the towers, the houses beyond the second row of the private sector, the garages behind the fence of 177A. They are kept plain.
// The 2022 drive shows the blue hoarding of the Kristall site; the 2026 photograph shows the finished shops, so the hoarding and its map fence are gone.
// Format: README.md here.
import {F,M} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {door,board,bench,bin,walls,sign,wallText,roadSign,streetObjects} from './street-kit.js';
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
 [311.3,-23.4,17.3,'elm'],[220.2,-9.9,14.2,'street'],[310.1,-13.3,12.4,'oak'],[214.7,-18.9,13,'birch'],[240.1,-19.9,13.9,'elm'],[276,-20.7,14.2,'street'],[228.3,-21.2,17.9,'elm'],[267.2,-17.5,16.7,'oak']];
export const trees=T.map(([a,b,h,k])=>[...at(a,b),h,k]);

// ---------------------------------------------------------------- things, boards, parked cars
export const things=[[...at(62,-10.7),NORTH,'stop'],bench(at(67.4,-10.6),NORTH),bin(at(57.2,-10.4),NORTH)];
export const boards=[board(at(52,-12.6),WEST,3,2)];
export const cars=[
 // drive of Gaukhartas along its wall, two rows with gaps
 [-5543.9,2316.1,-0.99,0.144],[-5545.3,2324.8,-0.993,0.115],[-5542.8,2307.4,0.992,-0.124],[-5550.3,2316.7,-0.99,0.144],[-5551.7,2325.3,-0.993,0.115],[-5549.2,2308.1,0.992,-0.124],[-5556.1,2321.8,-0.99,0.144],[-5558.1,2325.7,-0.993,0.115],[-5554.2,2317.9,0.992,-0.124],[-5562.5,2322.1,-0.99,0.144],[-5564.6,2325.9,-0.993,0.115],[-5560.6,2318.3,0.992,-0.124],[-5568.9,2322.5,-0.99,0.144],[-5571,2326.3,-0.993,0.115],[-5567,2318.8,0.992,-0.124],[-5575.3,2322.7,-0.99,0.144],[-5577.4,2326.5,-0.993,0.115],[-5573.4,2318.9,0.992,-0.124],[-5581.7,2323.1,-0.99,0.144],[-5583.8,2326.9,-0.993,0.115],[-5579.9,2319.4,0.992,-0.124],[-5588.2,2323.4,-0.99,0.144],[-5590.2,2327.1,-0.993,0.115],[-5586.3,2319.8,0.992,-0.124],[-5601,2324,-0.99,0.144],[-5603.1,2327.7,-0.993,0.115],[-5599.1,2320.4,0.992,-0.124],[-5613.8,2324.8,-0.99,0.144],[-5615.9,2328.6,-0.993,0.115],[-5611.9,2321,0.992,-0.124],[-5620.2,2325.2,-0.99,0.144],[-5622.3,2328.7,-0.993,0.115],[-5618.3,2321.7,0.992,-0.124],[-5633.3,2324.2,-0.99,0.144],[-5635.2,2329.4,-0.993,0.115],[-5631.6,2319.1,0.992,-0.124],[-5639.4,2326.9,-0.99,0.144],[-5641.6,2329.8,-0.993,0.115],[-5637.4,2324,0.992,-0.124],[-5645.8,2327.3,-0.99,0.144],[-5648,2330,-0.993,0.115],[-5643.8,2324.6,0.992,-0.124],[-5652.2,2327.7,-0.99,0.144],[-5654.4,2330.4,-0.993,0.115],[-5650.2,2325.1,0.992,-0.124],[-5658.6,2328.1,-0.99,0.144],[-5660.8,2330.8,-0.993,0.115],[-5656.6,2325.5,0.992,-0.124],[-5677.8,2329.3,-0.99,0.144],[-5680.1,2331.6,-0.993,0.115],[-5675.7,2327,0.992,-0.124],
 // drive before the court of Kristall
 [-5713.4,2359.8,-0.99,0.144],[-5726.6,2361,-0.99,0.144],[-5739.7,2362.2,-0.99,0.144],[-5754.2,2354.8,-0.99,0.144],[-5757.6,2352.6,0.986,-0.164],[-5761.1,2353.2,-0.99,0.144],[-5767.5,2354.5,-0.99,0.144],[-5774,2355.8,-0.99,0.144],[-5780.5,2357.2,-0.99,0.144],[-5793.4,2359.8,-0.99,0.144],[-5806.4,2362.3,-0.99,0.144],[-5819.4,2365,-0.99,0.144],[-5825.9,2366.3,-0.99,0.144],[-5832.3,2367.6,-0.99,0.144],[-5838.8,2369,-0.99,0.144],[-5845.3,2370.3,-0.99,0.144],[-5851.8,2371.6,-0.99,0.144],
 // the lane before the five private houses, the corner of Karimova
 [-5733.6,2283.2,0.99,-0.144],[-5739.8,2283.9,0.99,-0.144],[-5746.1,2284.3,0.99,-0.144],[-5752.4,2285,0.99,-0.144],[-5758.7,2285.4,0.99,-0.144],[-5765,2285.9,0.99,-0.144],[-5771.3,2286.5,0.99,-0.144],[-5777.6,2287,0.99,-0.144],[-5783.9,2287.5,0.99,-0.144],[-5790.2,2288,0.99,-0.144],
 [-5537.2,2323.5,-0.32,0.947],[-5537.7,2320.2,-0.32,0.947],[-5541.6,2323.8,-0.32,0.947],[-5542.1,2320.6,-0.32,0.947]];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={o150:onWall([63.9,-55.8],[47.2,-39.7],[99,-34.17]),show:onWall([205,-24],[202.5,-13.3],[211.8,-13.2])};
const RED=[.55,.075,.06],SOOT=[.055,.058,.062],SLATE=[.42,.44,.43],IVORY=C('#d6d2c6');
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
}
