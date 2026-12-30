// Zone sayran: Tole bi between Tlendiev street and Surikov lane, 422 m, both sides, the first row and the yards behind it.
// Outlines, addresses, storeys, stops, crossings: OpenStreetMap (December 2026); the oncoming line of the road is read off the lines of the tiles.
// Looks only looked at: KartaView drives 7187977 of 1 May 2023 (28 frames), 6349993 of 14 November 2022 (24) and 6142089 of 22 September 2022 (29),
// Esri World Imagery for roofs, courts, parked rows and all that lies behind the trees. All three drives go west along the northern half; the southern half has no street photograph.
// Written by a = metres west along the chord from (-6561, 1092) and b = metres north of it: at(a, b).
// On no street photograph, therefore kept plain: the southern walls of 278-284 and 286, the yards behind the houses, the roofs of the market 274.
// Corrected by the newer photographs and directories: 265 is a low office house of three storeys (not nine), 267 is the four-storey court house, 271 is the four-storey furniture salon.
import {F,L as PANEL} from './kit.js';
import {C,r2} from './republic-parts.js';
import {five,door,fence,walls,showcase,wallText,deadTrack,streetObjects,board,bin,bench,roadPaint} from './street-kit.js';
const A=[-6561,1092],L0=Math.hypot(410,100),U=[-410/L0,100/L0],N=[-100/L0,-410/L0];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p));
const box=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(p=>at(...p));
/** the middle of the southern and of the northern carriageway, read every 10 m off the map */
const mix=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const p=K[i],q=K[i+1],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
const SC=mix([[0,-.2],[10,-.2],[41,-.45],[67,-.8],[93,-1.2],[104,-1.4],[128,-2.6],[229,-5.6],[251,-6.2],[295,-7.4],[329,-8.3],[401,-10.3],[422,-10.5]]);
const NC=mix([[0,21.6],[10,21.5],[41,21.0],[67,20.2],[93,19.1],[104,18.7],[136,17.5],[176,16.0],[195,15.3],[422,10.6]]);
const sK=a=>SC(a)-5,sN=a=>SC(a)+5,nS=a=>NC(a)-5,nN=a=>NC(a)+5,MID=a=>(sN(a)+nS(a))/2;

// ---------------------------------------------------------------- houses
const tower13=(wall,sd)=>({lv:13,kind:2,k:11,sd,wall,h:42,shape:0,roof:'#8e8d86'});
const tower21=(wall,sd)=>({lv:21,kind:2,k:11,sd,wall,h:67.2,shape:0,roof:'#ababab'});
const aul=(wall,sd)=>({lv:10,kind:3,k:2,sd,wall,h:32.6,shape:0,roof:'#8b8a85',plinth:C('#6f6c68')});
const home=(wall,roof,lv=1,shape=2)=>({lv,kind:5,k:13,sd:.4,wall,roof,shape,h:lv>1?7.4:4.2});
export const houses=[
 // north, from Tlendiev westwards: the low car wash and the three-storey block 263А, the nine-storey panel slabs behind them
 [...at(24,53),{lv:2,kind:1,k:4,sd:.32,wall:'#c9af88',h:7.4,shape:1,roof:'#8b9292'}],
 [...at(41,101),F(.56,'#b6aa98',{lv:9,h:29.4,shape:0,roof:'#898782'})],
 [...at(59,56),{lv:3,kind:1,k:4,sd:.36,wall:'#d8cbb1',h:10.5,shape:0,roof:'#8f8d87'}],
 [...at(65,106),F(.64,'#b1a695',{lv:9,h:29.4,shape:0,roof:'#898782'})],
 [...at(90,55),{lv:3,kind:1,k:4,sd:.44,wall:'#d6cab3',h:10.4,shape:0,roof:'#8b8b86'}],
 [...at(107,86),{lv:4,kind:1,k:7,sd:.4,wall:'#c6bba7',h:14.4,shape:0,roof:'#86857f'}],
 [...at(109,130),{lv:2,kind:4,k:8,sd:.5,wall:'#c9bda6',h:7.4,shape:1,roof:'#7d4f42'}],
 [...at(129,111),{lv:2,kind:4,k:8,sd:.45,wall:'#cdbfa8',h:7.4,shape:1,roof:'#7b4d40'}],
 [...at(154,54),{lv:2,kind:1,k:15,sd:.2,wall:'#d3c8b0',h:9.2,shape:0,roof:'#8a8983'}],
 [...at(164,99),{lv:2,kind:4,k:8,sd:.4,wall:'#c7b79f',h:7.4,shape:1,roof:'#8a4638'}],
 [...at(179,145),{lv:2,kind:4,k:8,sd:.5,wall:'#c2b8a3',h:7.4,shape:1,roof:'#777a78'}],
 [...at(193,43),home('#cfc4b0','#7a4a3c')],
 [...at(201,126),{lv:3,kind:4,k:7,sd:.45,wall:'#b7b0a2',h:10.8,shape:0,roof:'#888781'}],
 [...at(228,41),{lv:3,kind:1,k:4,sd:.42,wall:'#9b9994',h:10.5,shape:0,roof:'#7f7f7c'}],
 [...at(232,152),{lv:2,kind:4,k:8,sd:.5,wall:'#cabfa8',h:7.4,shape:1,roof:'#7a4b3e'}],
 [...at(244,95),{lv:2,kind:4,k:15,sd:.2,wall:'#c6bca8',h:7.4,shape:0,roof:'#898983'}],
 [...at(246,129),{lv:3,kind:4,k:7,sd:.5,wall:'#b8b1a3',h:10.8,shape:0,roof:'#85847f'}],
 [...at(251,44),{lv:4,kind:1,k:4,sd:.3,wall:'#d5c8ad',h:13.8,shape:0,roof:'#86857f'}],
 [...at(281,50),{lv:2,kind:1,k:4,sd:.46,wall:'#d7d4cb',h:8.6,shape:0,roof:'#8a8b88'}],
 [...at(317,137),five('panel',{wall:'#b9ad99',sd:.6,h:16.9,shape:0,roof:'#8c8a84'})],
 [...at(318,107),tower13('#d1c2a2',.52)],[...at(323,89),tower13('#cdbf9e',.58)],
 [...at(337,62),tower13('#d0c1a0',.48)],[...at(360,138),five('panel',{wall:'#b6aa96',sd:.66,h:16.9,shape:0,roof:'#8c8a84'})],
 [...at(364,59),tower13('#cec0a1',.55)],[...at(390,140),five('panel',{wall:'#bcb09c',sd:.72,h:16.9,shape:0,roof:'#8c8a84'})],
 // the huge old outline of the quarter under construction is not a house: the towers stand on their own
 [...at(340,84),{gone:true}],
 // south: the market 274 and its pavilions, the ten-storey blocks of the Aul, the 21-storey towers of Kausar, plain low houses behind
 [...at(34,-51),{lv:3,kind:1,k:8,sd:.4,wall:'#d2c7ae',h:10.5,shape:0,roof:'#8a8884'}],
 [...at(39,-92),{lv:2,kind:4,k:8,sd:.45,wall:'#cdc1aa',h:7.4,shape:1,roof:'#78483c'}],
 [...at(50,-133),{lv:2,kind:4,k:8,sd:.5,wall:'#c2b7a2',h:7.4,shape:1,roof:'#7b4d41'}],
 [...at(59,-39),{lv:2,kind:4,k:8,sd:.38,wall:'#c9bda6',h:7.4,shape:1,roof:'#7a4a3e'}],
 [...at(87,-52),{lv:2,kind:4,k:4,sd:.4,wall:'#c8bda8',h:7.4,shape:1,roof:'#815046'}],
 [...at(92,-94),{lv:2,kind:4,k:8,sd:.42,wall:'#bfb5a0',h:7.4,shape:1,roof:'#6f6f6b'}],
 [...at(132,-85),aul('#a9b6c7',.54)],[...at(145,-55),aul('#b1becd',.66)],
 [...at(179,-52),aul('#adbac9',.58)],[...at(197,-77),aul('#b3bfce',.7)],
 [...at(252,-119),tower21('#b6cdbd',.52)],[...at(282,-65),tower21('#bfd2c4',.6)],
 [...at(318,-81),tower21('#b9cdbd',.56)],[...at(350,-108),tower21('#b6cdbd',.62)],
 [...at(358,-67),tower21('#bdd0c1',.5)],
 // low private houses of the yard behind the towers
 [...at(10,123),home('#c8bda8','#7a4b3e',2,1)],[...at(25,108),home('#cfc4ae','#7b4d40',2,1)],
 [...at(62,-168),home('#c7baa5','#7b4b3f',2,1)],[...at(78,-157),home('#cbbd9e','#7c4d40')],
 [...at(87,-165),home('#c2b7a2','#7c4d40',2,1)],[...at(104,-146),home('#cfc3ac','#786a5c')],
 [...at(136,-169),home('#c8bca5','#8a5248')],[...at(150,-146),home('#d1c5ae','#7a4b3e')],
 [...at(157,-165),home('#c5b9a2','#7b4b3f',2,1)],[...at(201,-139),home('#cbc0aa','#7b4b3f')],
 [...at(212,-111),home('#c6b9a2','#6e6e6b')],[...at(233,-166),{lv:2,kind:4,k:8,sd:.5,wall:'#c7bca8',h:7.4,shape:1,roof:'#7c4d40'}],
 [...at(246,-57),home('#c7b9a3','#76564a')],[...at(325,-146),home('#cbbfa8','#7a4d40')],
 [...at(350,-147),home('#c8bca4','#7b4e41')],[...at(405,-138),home('#cabda5','#7c4f42',2,1)]
];
// low grey annex of the Panorama court along the pavement (seen on the satellite and behind the fence)
export const build=[{ring:box(316,394,36,44),kind:1,lv:1,h:3.8,k:4,sd:.4,wall:'#b3afa5',shape:0,roof:'#6f6d70'}];

// ---------------------------------------------------------------- arrivals, shops and signs on the walls
const WALL={
 meb:[...at(150,55),...at(177,42),...at(129,42)],
 meb2:[...at(250,44),...at(264,35),...at(237,35)],
 avto:[...at(228,40),...at(239,32),...at(216,32)],
 c263:[...at(55,60),...at(74,42),...at(37,42)],
 c265:[...at(90,55),...at(102,35),...at(78,35)],
 pano:[...at(315,108),...at(326,95),...at(303,95)],
 t4:[...at(335,58),...at(354,45),...at(316,45)],
 t5:[...at(364,58),...at(378,48),...at(350,48)],
 kaus:[...at(282,-65),...at(266,-49),...at(299,-49)]
};
export const fronts=[
 // 263А: three doors of the street block; 265: offices and a chemist
 door(at(45,42),2),door(at(55,42),1),door(at(65,42),3),
 door(at(86,35),18),door(at(94,35),5),door(at(100,35),0),
 // furniture hall and salon
 door(at(140,42),32),door(at(152,42),32),door(at(165,42),32),
 door(at(245,35),32),door(at(256,35),32),door(at(280,40),5),
 // car service and the glass foot of the Kausar house
 door(at(228,32),9),door(at(234,32),26),
 door(at(278,-49),7),door(at(288,-49),4),
 // market 274 and two shops in the Kausar row
 door(at(34,-36),75),door(at(314,-65),0),door(at(352,-51),1)
];

// ---------------------------------------------------------------- the ground
const band=(a0,a1,f,g)=>{const K=[a0];for(let a=a0+14;a<a1-4;a+=14)K.push(a);K.push(a1);return[...K.map(a=>at(a,f(a))),...K.reverse().map(a=>at(a,g(a)))];};
const RUN=[[16,125],[130,228],[233,366],[371,416]],GAPS=[[125,130],[228,233],[366,371]];
const TRACK=s=>a=>MID(a)+(s?-1.85:1.85);
const MED=[];
for(const[g0,g1]of GAPS)MED.push([2,band(g0,g1,a=>sN(a)+.12,a=>nS(a)-.12),null,true]);
for(const[a0,a1]of RUN)MED.push([0,band(a0,a1,a=>sN(a)+.12,a=>nS(a)-.12),null,true]);
for(const[a0,a1]of RUN)for(const s of[0,1])MED.push([10,band(a0,a1,a=>TRACK(s)(a)-1.45,a=>TRACK(s)(a)+1.45),null,true]);
const PATH=[
 [45,30,42],[55,30,42],[65,30,42],[86,30,35],[94,30,35],[100,30,35],
 [140,30,42],[152,30,42],[165,30,42],[228,29,32],[234,29,32],
 [245,30,35],[256,30,35],[280,30,40],[278,-37,-49],[288,-37,-49]
].map(([a,b0,b1])=>[2,box(a-1.4,a+1.4,Math.min(b0,b1),Math.max(b0,b1)),null,true]);
export const inlay=[
 ...MED,...PATH
];

// ---------------------------------------------------------------- what stands on the pavement and the lawn
export const trees=[
 // young staked trees of the Panorama court on the grass strip in front of the towers, with gaps and no two of a height
 [345,34.4,3.8,'birch'],[352,35,4.6,'elm'],[359.5,34.2,3.4,'birch'],[367,35.4,5.1,'elm'],[374.5,30.5,4.2,'birch'],[382,31.2,3.6,'elm'],[389.5,34.3,4.8,'birch'],[404,35,4.4,'elm'],[412,34.4,3.9,'birch'],
 // bushes in the grass before the Panorama towers
 [348,35.9,1.5,4],[365,36.1,2,4],[397,30,1.7,4],[408,30.2,1.5,4],
 // a few older trees in the southern yards where the map has none
 [74,-77,9.4,'elm'],[168,-84,8.6,'oak'],[242,-77,7.2,'birch'],[378,-112,10.4,'elm'],[404,-61,8.8,'elm']
].map(([a,b,...o])=>[...at(a,b),...o]);
const TWINS=[22,52,82,112,143,174,205,236,267,298,329,360,391,416],post=a=>[a,MID(a)];
export const median=[{x0:at(416,0)[0],x1:at(22,0)[0],a:Math.atan2(N[1],N[0]),at:TWINS.map(a=>at(...post(a)))}];
export const things=[
 [...at(385,-18.2),0,'stop'],[...at(390,-20.6),0,'bench_iron'],[...at(380,-18.4),0,'bin'],
 [...at(395,22),180,'stop'],[...at(401,24.2),180,'bench_iron'],[...at(389,21.6),180,'bin']
];
/** fences: the hoarding along the north frontage (drawn below), the dark bar fence of the Panorama court, the picket of the car service */
export const fences=[
 ...[[62,76],[80,134],[138,173]].map(([a,b])=>fence(line([a,29.4],[b,29.4]),5,2.4)),
 fence(line([40,31.4],[60,31.4]),5,1.15),
 ...[[296,331],[337,371],[377,388]].map(([a,b])=>fence(line([a,28.6],[b,28.6]),0,1.7)),
 ...[[217,226],[230,238]].map(([a,b])=>fence(line([a,30.5],[b,30.5]),0,1.45))
];
const carRow=(list,g=1)=>list.map(([a,b])=>[...at(a,b),...(g>0?U:[-U[0],-U[1]])]);
export const cars=[
 ...carRow([[126,-27.2],[136,-27.4],[146,-27.1],[156,-27.3],[166,-27.2]]),
 ...carRow([[305,29.4],[313,30],[321,30.6],[398,39.2],[406,39.6],[414,39.3]],-1)
];
export const boards=[board(at(414,32.5),84,2,2)];
const ink=roadPaint(at);
export const marks=[
 ...ink.patch(58,NC(58)-1.2,13,1.1,.35),...ink.patch(168,SC(168)+1.4,9,.9,.4),
 ...ink.patch(290,NC(290)+1,11,1.3,.35),...ink.patch(392,SC(392)-1.5,8,1,.38),
 ...ink.crack([[120,SC(120)+1],[122,SC(122)-.4],[124,SC(124)+1.8],[127,SC(127)+.6]]),
 ...ink.crack([[335,NC(335)-1.4],[338,NC(338)-2.2],[341,NC(341)-1.1]])
];

// ---------------------------------------------------------------- the picture
const TIN=[.42,.43,.42],BLUE=[.06,.13,.17],DARK=[.045,.047,.05],STEEL=[.3,.31,.32],YELLOW=[.62,.45,.05];
export function draw(kit){
 const {S,X,Z,here,y,wire}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{post:solidPost}=kit;
 // ---- the hoarding and its blue-green tarp with painted mountains, then the sheet-metal garage wall on a slant
 const hoard=(a0,a1,kind)=>{
  const m=(a0+a1)/2,l=a1-a0,q=place(m,29.4);if(!q)return;
  if(kind===0){
   q.B(S.met,0,0,1.1,l,2.2,.08,C('#4b3a2e'),false);
   for(let k=0;k<=Math.round(l/2.2);k++)q.B(S.met,-l/2+k*l/Math.round(l/2.2),0,1.12,.14,2.28,.14,C('#34281f'),false);
   for(let k=0;k<Math.round(l/2.4);k++)q.B(S.met,-l/2+(k+.5)*l/Math.round(l/2.4),0,1.95,.5,.3,.05,[.09,.19,.13],true);
  }else if(kind===1){
   q.B(S.met,0,0,1.25,l,2.5,.07,C('#3c6f78'),false);
   for(let k=0;k<Math.round(l/2.8);k++){const u=-l/2+k*l/Math.round(l/2.8),c=k%3===0?[.42,.52,.55]:k%3===1?[.13,.32,.36]:[.2,.4,.44];q.Q(S.met,[[u,-.04,.1],[u+1.9,-.04,.1],[u+1.4,-.04,2.2],[u+.2,-.04,2.3]],[0,-1],c);if(k%4===1)q.Q(S.met,[[u+.3,-.035,1.2],[u+1.2,-.035,2.2],[u+1.7,-.035,.6]], [0,-1],[.55,.6,.58])}
  }else{
   q.B(S.met,0,0,1.3,l,2.6,.08,C('#8d9696'),false);
   for(let k=0;k<Math.round(l/.45);k++)q.B(S.met,-l/2+(k+.5)*l/Math.round(l/.45),-.03,1.3,.11,2.55,.05,(k%4===0?[.46,.49,.48]:[.52,.55,.54]),false);
   q.B(S.met,0,-.42,2.78,l,2.5,.9,[.35,.36,.35]);q.B(S.met,0,-.85,2.6,l,.16,.16,[.22,.23,.23]);
  }
 };
 hoard(62,76,0);hoard(80,134,1);hoard(138,173,2);
 // ---- the low yellow railing at 263А
 {const q=place(50,31.4);if(q)for(let k=0;k<11;k++){const u=-10+k*2;q.B(S.met,u,0,.55,.1,1.1,.1,YELLOW,false)}const q2=place(50,31.4);if(q2)for(const h of[.45,.95])q2.B(S.met,0,0,h,20,.09,.08,YELLOW,false)}
 // ---- 1091830765: the blind furniture hall, letters over the loading yard, a band of windows and two air conditioners
 {const W=wall('meb');if(W){W.B(S.trim,W.L/2,.32,.06,W.L,.64,.14,C('#7b756b'));wallText(kit,W,'МЕБЕЛЬ',W.L/2,7.9,1.35,C('#3a4954'),{offset:.2});for(const u of[18,30])showcase(kit,W,u,3.4,{bottom:4.7,top:7.4,depth:.2,color:[.12,.15,.16]});for(const u of[2.5,6])W.B(S.trim,u,5.4,.24,1.1,.75,.42,C('#c9c8c1'))}}
 // ---- 271: the four-storey salon, a long band of show windows, big letters
 {const W=wall('meb2');if(W){W.B(S.trim,W.L/2,3.2,.05,W.L,.3,.12,C('#b9ad98'));W.B(S.trim,W.L/2,9.3,.05,W.L,.34,.14,C('#b9ad98'));for(const u of[7,15.5])showcase(kit,W,u,6.2,{bottom:4.4,top:7.9,depth:.22,color:[.1,.13,.14]});wallText(kit,W,'МЕБЕЛЬ',W.L/2,11.8,1.45,C('#394650'),{offset:.22});W.B(S.trim,W.L-4,1,.2,W.L-8,1.9,.3,C('#d9d4c8'))}}
 // ---- 271б: grey works with the blue word and dark glazing
 {const W=wall('avto');if(W){W.B(S.trim,W.L/2,.3,.06,W.L,.6,.14,C('#777571'));showcase(kit,W,W.L*0.42,7.4,{bottom:.6,top:3.4,depth:.22,color:[.07,.085,.09]});wallText(kit,W,'АВТОСЕРВИС',W.L*0.45,8.9,1.1,C('#1f5796'),{offset:.22})}}
 // ---- 263А: shop windows and a red word above the fascia
 {const W=wall('c263');if(W){W.B(S.trim,W.L/2,3.35,.06,W.L,.34,.16,C('#b9a98d'));W.B(S.trim,W.L/2,9.25,.08,W.L,.36,.2,C('#8e8b84'));wallText(kit,W,'МАГАЗИН',W.L/2,9.1,.95,C('#b3372b'),{offset:.26});for(const u of[9,21,32])showcase(kit,W,u,5.4,{bottom:4.2,top:6.4,depth:.18,color:[.09,.12,.13]})}}
 // ---- 265: the tall narrow slot and a dark strip at the foot
 {const W=wall('c265');if(W){W.B(S.trim,W.L/2,.35,.06,W.L,.7,.14,C('#817b70'));showcase(kit,W,W.L*0.58,1.7,{bottom:1.1,top:8.9,depth:.2,color:[.065,.085,.1]});showcase(kit,W,W.L*0.32,1.2,{bottom:.7,top:3,depth:.18,color:[.07,.09,.1]})}}
 // ---- Panorama: blue glass stair bays on the two front towers and the rooftop letters on the house behind
 for(const k of['t4','t5']){const W=wall(k);if(!W)continue;for(const u of[W.L*.3,W.L*.68])showcase(kit,W,u,2.7,{bottom:1.3,top:40.4,depth:.2,color:[.065,.13,.18]});for(const h of[3.1,13.2,26.1,39.5])W.B(S.trim,W.L/2,h,.06,W.L,.26,.12,C('#ded3bd'))}
 {const W=wall('pano');if(W){wallText(kit,W,'ПАНОРАМА',W.L/2,43,1.65,C('#2a7c96'),{offset:.1});W.B(S.trim,W.L/2,41.9,.05,W.L,.22,.1,C('#ded3bd'))}}
 // ---- 286/3: the green glass foot of Kausar
 {const W=wall('kaus');if(W){for(const[u,w]of[[6.5,10],[18,10.5],[29.5,9.5]])showcase(kit,W,u,w,{bottom:.8,top:7.7,depth:.22,color:[.055,.15,.13]});for(const h of[3.1,6.9,8.1])W.B(S.met,W.L/2,h,.3,W.L,.16,.1,C('#27302f'));wallText(kit,W,'КАУСАР',W.L/2,8.9,1.05,C('#2d7e6b'),{offset:.25})}}
 // ---- wires along the twin lamps of the median and the spare poles of the kerb
 for(const[a0,a1]of RUN)for(const s of[0,1])deadTrack(kit,at,a0,a1,TRACK(s),{top:.11});
 for(let i=0;i<TWINS.length;i++){const p=at(...post(TWINS[i])),n=TWINS[i+1];if(!here(...p))continue;const q=place(...post(TWINS[i]));if(q&&i%3===1)q.B(S.met,0,-.22,2.5,.36,.5,.26,[.5,.5,.48],true);if(!n)continue;const r=at(...post(n)),e=(v,h)=>[v[0]-X,y(...v)+h,v[1]-Z];wire(e(p,7.1),e(r,7.1),.8,.09,.9,6);wire(e(p,6.1),e(r,6.1),1.3,.14,.13,6)}
}
