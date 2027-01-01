// Zone almaly: Kazybek bi, segment 11 of 17 — Muratbaev street to Mukanov street, both sides, 310.6 m.
// Sources: OpenStreetMap tiles (outlines, addresses, drives, fences); KartaView drives 4904953 (24 March 2022), 4980969 (28 March 2022), 6198809 (7 October 2022) and 6198793; Esri World Imagery for roofs and yards.
// Looks: north 145 and south 126 are long five-storey panel blocks with white frames and glazed loggias; 132/130 are five-storey panel ends facing the street before the Esentai channel; the 12-storey ochre tower at Kozhamkulova 165 has white glazed balcony stacks; the low shops 155, 1 and 157 are one-storey with metal roofs, the first with green/teal tyre-service fascia; south 177 is a red-brick grocery in front of the cream two-storey 142 with a dark hipped roof; the rest of the south side are small private houses behind grey/green sheet fences.
// Not on any picture: the yard sides of 127, 145, 126, 132, 130, 133 and the back of 163; the interiors of the private plots at the west end. They repeat the seen sides or stay plain. The channel at a≈150 is the Esentai; its water and banks are the map's.
import {C,r2} from './republic-parts.js';
import {five,modern,door,fence,walls,streetObjects,wallText,loggiaStack,conditioner,streetLamp,bin,roadSign,signalPost,yieldSign,roadPaint,displayWindow,awning,lowWall,panelJoints} from './street-kit.js';

const L=Math.hypot(309,31),A=[-2812,452],U=[-309/L,31/L],N=[-U[1],U[0]];
const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]),line=P=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>line([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);
const bridge={a0:141,a1:163,s:-7.9,n:2.1};
const {a0,a1,s,n}=bridge;
const parapets=[s-.22,n+.22];

const H5=16.9,H12=38.9,FH=(H12-.7)/12;
export const houses=[
 // ---- north side
 // 145: long five-storey panel block, grey-brown, white frames, glazed loggias, low hipped roof
 [...at(53.9,20),five('panel',{lv:5,h:H5,wall:'#a39c91',sd:.61,shape:1,roof:'#7f8b88',plinth:'#6c655d',entrances:[]})],
 // 127: two-storey plastered building in the yard behind 145
 [...at(25,60.5),{lv:2,kind:4,k:8,sd:.38,h:7.4,wall:'#cfc7b3',shape:1,roof:'#6c574a',plinth:C('#8a8172')}],
 // 132: five-storey panel block with its end to the street before the channel
 [...at(116.6,30.3),five('panel',{lv:5,h:H5,wall:'#a6a199',sd:.72,shape:1,roof:'#8b918e',plinth:'#6a655f'})],
 // 130: second five-storey block behind 132, long side on Kozhamkulova street
 [...at(114.3,66.3),five('panel',{lv:5,h:H5,wall:'#9f9b93',sd:.77,shape:1,roof:'#868b87',plinth:'#66615b'})],
 // 163: two-storey dark red-brown brick in the yard, terracotta hipped roof (seen behind trees from the street)
 [...at(212.8,66.9),{lv:2,kind:4,k:8,sd:.5,h:7.4,wall:'#8a4a3a',shape:1,roof:'#9e4b3a',plinth:C('#6a3a30')}],
 // Kozhamkulova 165: twelve-storey ochre tower with white glazed balcony columns drawn below
 [...at(217.7,33.1),modern({lv:12,kind:3,h:H12,wall:'#c58a52',sd:.74,shape:0,roof:'#8d8a82',shops:0,plinth:'#6b5a4a',balconies:false})],
 // 155: one-storey tyre workshop with a salmon hipped roof and the green fascia drawn below (commercial, no private plot fence)
 [...at(243.8,28),{lv:1,kind:4,k:8,sd:.42,h:4.4,wall:'#b6b1a8',shape:1,roof:'#b37a72',plinth:C('#8f8a82')}],
 // 1: one-storey house behind the workshop, pale cream walls, blue-grey gabled sheet roof
 [...at(260.8,28.4),{lv:1,kind:5,k:8,sd:.4,h:4.2,wall:'#d8d2b4',shape:2,roof:'#7f95a3',plinth:C('#9a9483')}],
 // 157: one-storey house, cream, silver-blue pitched roof (behind the green sheet fence)
 [...at(277.6,31),{lv:1,kind:5,k:8,sd:.46,h:4.2,wall:'#d9d3bd',shape:2,roof:'#8a9ca6',plinth:C('#9d9684')}],
 // Mukanova 124: two-storey dark brown brick house inside the fenced yard at the corner
 [...at(290.5,31.7),{lv:2,kind:5,k:8,sd:.52,h:7.4,wall:'#6d5a4c',shape:1,roof:'#7b5a50',plinth:C('#54443a')}],
 // 122 and 120: low private houses in the same yard
 [...at(293.8,49.8),{lv:1,kind:5,k:8,sd:.44,h:4.2,wall:'#c9c2b1',shape:1,roof:'#7a6a5c'}],
 [...at(290.7,66.6),{lv:1,kind:5,k:8,sd:.47,h:4.2,wall:'#b8b2a0',shape:1,roof:'#6f7478'}],
 // ---- south side
 // 126: long five-storey panel block, darker grey-brown, white frames, glazed loggias; shop "Кит" in the east end
 [...at(64.8,-22.7),five('panel',{lv:5,h:H5,wall:'#938d84',sd:.55,shape:1,roof:'#7b807c',plinth:'#635d56',entrances:[at(26,-16.4),at(39,-16.4),at(52,-16.4),at(65,-16.4),at(78,-16.4),at(91,-16.4),at(104,-16.4)]})],
 // 133 and 127: five-storey blocks in the yard south of 126
 [...at(52.7,-67.5),five('panel',{lv:5,h:H5,wall:'#a9a294',sd:.68,shape:1,roof:'#8a8c86',plinth:'#6b655d'})],
 [...at(96.9,-134.5),five('panel',{lv:5,h:H5,wall:'#a8a397',sd:.6,shape:0,roof:'#858782',plinth:'#69645c'})],
 // 177: one-storey red-brick grocery on the corner of Kozhamkulova street, dark grey-green metal roof
 [...at(190.3,-17.7),{lv:1,kind:5,k:8,sd:.5,h:4.4,wall:'#a8513c',shape:1,roof:'#5c615a',plinth:C('#7d4334')}],
 // 142: two-storey cream house behind the panel fence, dark grey hipped roof
 [...at(211.1,-18.9),{lv:2,kind:5,k:8,sd:.55,h:7.4,wall:'#d9cba8',shape:1,roof:'#5f5f5c',plinth:C('#8d8270')}],
 // private houses of the Mukanov plots (mostly hidden behind fences and trees)
 [...at(200.5,-45.4),{lv:1,kind:5,k:8,sd:.4,h:4.2,wall:'#c7b9a0',shape:1,roof:'#7d6a5c'}],
 [...at(222,-55.4),{lv:1,kind:5,k:8,sd:.46,h:4.2,wall:'#bfb6a5',shape:2,roof:'#666b70'}],
 [...at(207.8,-67.3),{lv:1,kind:5,k:8,sd:.5,h:4.2,wall:'#c9bfae',shape:2,roof:'#7a4a3e'}],
 [...at(249.2,-38.7),{lv:1,kind:5,k:8,sd:.43,h:4.2,wall:'#c2b8a8',shape:1,roof:'#5f6a70'}],
 [...at(271.2,-40),{lv:1,kind:5,k:8,sd:.48,h:4.2,wall:'#cabfa9',shape:1,roof:'#756053'}],
 [...at(291.2,-39.3),{lv:1,kind:5,k:8,sd:.41,h:4.2,wall:'#bdb5a5',shape:1,roof:'#6d7477'}],
 [...at(290,-74.6),{lv:1,kind:5,k:8,sd:.5,h:4.2,wall:'#c6bca9',shape:2,roof:'#8a4a3e'}],
 // 130: long two-storey outbuilding behind the yards, plastered, grey slate roof
 [...at(274.1,-62),{lv:2,kind:5,k:8,sd:.45,h:7.4,wall:'#cdc3ad',shape:1,roof:'#7d736a',plinth:C('#8d8574')}]
];

// grocery 177 opens to the street; the dark red brick gate and the cream house 142 are behind their fences
export const fronts=[door(at(190.2,-12.75),0)];

// the green profiled fence of the west-end plots and the pale panel fences of the south yards the map lacks
export const fences=[
 fence(line([[250,13.7],[284,13.6]]),4,1.7),
 fence(line([[296.6,13.5],[301.2,13.5]]),4,1.7),
 fence(line([[227.1,-13.6],[248.8,-13.5]]),1,1.8),
 fence(line([[252.8,-13.5],[274.8,-13.4]]),4,1.7),
 fence(line([[278.8,-13.4],[301,-13.3]]),4,1.7),
 ...parapets.map(c=>fence(line([[a0,c],[a1,c]]),5,.71))
];

// Repair the gap between the baked road and the two walks over the river. Keep the banks outside the deck.
export const inlay=[
 [1,strip(a0,a1,s,n),null,true],
 [2,strip(a0,a1,s-2.2,s),null,true],[2,strip(a0,a1,n,n+2.6),null,true],
 // The shop apron is behind the footway; leave the strip along the kerb free to walk through.
 [2,line([[235.4,10.6],[250,10.6],[250,21.6],[238,22.6],[235.4,18.2]])],
 // Short walk from the street to the grocery door, at the same level as the existing sidewalk.
 [2,strip(188.9,192,-13,-10.9),null,true]
];

// Clear the baked kerbside row only where replaced, and the fence across the workshop apron.
export const clear=[
 strip(.5,128,2,7.8),strip(.5,128,-13.5,-7.4),
 strip(a0,a1,s-2.2,n+2.6),strip(235.4,251.2,12.6,22.7)
];

// no lane paint west of the shops: the 2022 photographs show bare asphalt there
export const noPaint=[[-3122,463,-3015,493]];

// ---------------------------------------------------------------- planting
// old elms and oaks of the avenue: uneven gaps, lean and height; none stands on the bridge or in a doorway
const T=[
 // north kerb, east block
 [6.4,4.4,13.8,'elm'],[14.6,4.6,17.8,'street'],[23.8,4.3,12.4,'elm'],[31.6,4.7,18.4,'street'],[37.2,4.5,10.8,'elm'],[46.4,4.4,16.4,'street'],[55.1,4.6,14.2,'elm'],[66.7,4.5,18.8,'street'],[73.1,4.3,12.8,'elm'],[81.8,4.7,16.9,'street'],[90.6,4.4,13.5,'elm'],[99.2,4.6,19.2,'street'],[108.4,4.3,14.8,'elm'],[116.3,4.5,16.2,'street'],[122.1,4.7,10.6,'elm'],
 // west block: keep the walk and the workshop apron open; the crowns are behind them
 [184.6,15.7,16.4,'street'],[198.1,10.5,13.2,'elm'],[224.4,18.3,17.4,'street'],[256.7,16.2,17.6,'street'],[274.1,13.1,13.2,'elm'],[284.5,15.9,15.4,'street'],[297.2,18.6,12.4,'elm'],
 // south kerb, east block
 [15.8,-13.6,12.2,'elm'],[27.2,-13.6,17.8,'street'],[35.4,-12.5,10.6,'elm'],[44.1,-13.4,16.2,'street'],[50.6,-12.4,19.2,'street'],[58.9,-12.2,13.8,'elm'],[68.4,-12.5,18.4,'street'],[76.2,-12.2,15.1,'elm'],[84.8,-12.4,17.6,'street'],[92.6,-12.1,12.8,'elm'],[101.4,-12.4,18.8,'street'],[109.2,-12.2,14.4,'elm'],[117.6,-12.4,16.6,'street'],
 // south of the west block's sidewalk, with breaks at the shop, gates and crossings
 [181.2,-12.2,16.8,'street'],[223.6,-14.5,13.4,'elm'],[231.8,-14.4,16.4,'street'],[241.2,-14.3,18.2,'street'],[258.6,-14.2,16.9,'street'],[266.4,-12.5,13.1,'elm'],[283.6,-12.4,14.4,'elm'],[291.4,-12.1,16.2,'street'],
 // yards and plots
 [28,32,12.8,'elm'],[72,30,11.2,'elm'],[98,31,13.6,'oak'],[102.4,19,11.4,'elm'],
 [140,16,12.4,'elm'],[166,16,13.8,'oak'],[170,22,10.6,'elm'],
 [203,60,12.4,'oak'],[222,62,14.2,'elm'],[232,55,11.8,'elm'],[263,20,10.4,'oak'],[272,20,9.2,'elm'],[284,21,12.8,'elm'],[296,48,13.4,'oak'],[251,46,12.2,'elm'],[268,48,11.4,'oak'],
 [197.2,-17.6,11.4,'oak'],[204,-28,10.4,'elm'],[213,-29,12.2,'oak'],[222,-17.8,11.6,'elm'],[231,-18.2,10.6,'elm'],[239,-17.4,9.4,'oak'],[247,-19,12.8,'elm'],[257,-19,10.2,'elm'],[266,-18.4,11.6,'oak'],[276,-18.2,9.6,'elm'],[285,-18.6,12.4,'elm'],[293,-18.4,10.8,'elm'],[298,-19.4,11.2,'oak'],[204,-36,11.6,'elm'],[224,-36,12.8,'oak'],[240,-50,12.2,'elm'],[258,-50,11.4,'oak'],[270,-50,13.2,'elm'],[282,-50,10.8,'elm'],[299,-52,12.4,'elm'],
 // undergrowth behind the walks
 [20,11.8,1.7,4],[33,11.6,1.2,4],[58,11.9,1.6,4],[77,12.5,1.9,4],[93,13.2,1.3,4],[118,11.5,1.5,4],[193,15.2,1.4,4],[256,14.6,1.7,4],[274,15.9,1.3,4],[289,16.3,1.6,4]
];
export const trees=T.map(([a,c,...o])=>[...at(a,c),...o]);

// ---------------------------------------------------------------- lamps
const lampNorth=[[16,2.4],[48,4.9],[80,4.8],[111,4.6],[137,4.9],[182.6,6.8],[215,10.6],[249,9.8],[282,11.4]];
const lampSouth=[[31,-13.8],[63,-13.8],[95,-13.8],[121,-13.8],[184,-13.8],[204,-13.8],[236,-13.8],[268,-13.8],[298,-13.8]];
export const lamps=[
 ...lampNorth.map(([a,c])=>streetLamp(at(a,c),Math.atan2(-N[1],-N[0]))),
 ...lampSouth.map(([a,c])=>streetLamp(at(a,c),Math.atan2(N[1],N[0])))
];

// ---------------------------------------------------------------- parked cars
// East of the river, park on the north kerb only. West of it use the workshop apron.
const alongN=[12,19,30,38,47,56,69,76,88,102,111,118];
const fore=[[239.1,15.2],[242,15.8],[245.3,15.2],[248.1,16.3]];
export const cars=[
 ...alongN.map(a=>[...at(a,1.35),...U]),
 ...fore.map(([a,c],i)=>[...at(a,c),N[0]*(i===1?-1:1),N[1]*(i===1?-1:1),.13])
];

// ---------------------------------------------------------------- paint and small things
const P=roadPaint(at);
export const marks=[
 ...[[38,-4.6,4.8,1.5,.32],[74,-2.2,3.6,1.8,.35],[108,-6.8,5.4,1.4,.3],[158,-3.2,4.2,1.6,.34],[196,-6.4,6,1.3,.38],[238,-2.8,4.6,1.5,.32],[272,-5.4,5.2,1.4,.34]].flatMap(p=>P.patch(...p)),
 ...[[[18,-4.8],[30,-4.5],[42,-4.9]],[[55,-4.6],[67,-4.3],[80,-4.8]],[[96,-4.9],[110,-4.6],[124,-5]],[[156,-4.6],[170,-4.3],[184,-4.8]],[[198,-4.5],[212,-4.2],[226,-4.6]],[[240,-4.4],[254,-4.1],[268,-4.4]],[[162,-1.2],[166,-2],[171,-1.5]],[[72,-8],[76,-7.2],[81,-7.6]]].flatMap(P.crack)
];
export const things=[
 bin(at(6.6,11.5),90),bin(at(125,-15.8),90),bin(at(294.4,12.5),90)
];

// ---------------------------------------------------------------- the picture
const WALL={
 t165:[...at(217.7,33),...at(226.9,22.4),...at(207.6,23.3)],
 shop:[...at(243.8,28),...at(248.66,23.34),...at(239.29,23.05)],
 groc:[...at(190.3,-17.7),...at(185.48,-13.05),...at(194.79,-12.72)],
 s145:[...at(53.9,20),...at(87.76,13.28),...at(20.12,13.33)],
 s126:[...at(64.8,-22.7),...at(17.47,-16.39),...at(112.25,-16.43)],
 s132:[...at(116.6,30.3),...at(124.49,14.35),...at(109.45,14)]
};
const EAVE=C('#57504a'),JOINT=C('#c2bdb0');
export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 145, 126, 132: weathered joints, mended panels and dark eaves of the old panel blocks
 for(const[n,some,k]of[['s145',.65,31],['s126',.7,47],['s132',.55,59]]){const W=wall(n);if(!W)continue;
  panelJoints(kit,W,5,H5,JOINT,some,k);
  W.B(S.met,W.L/2,H5-.05,.28,W.L+.5,.16,.56,EAVE)}
 // ---- the ochre tower: three columns of white glazed balconies on the street wall, a darker plinth, AC units
 {const W=wall('t165');
  if(W){const col=(u,w,k)=>loggiaStack(kit,W,u,w,{h0:.7+FH,floors:11,fh:FH,depth:1.0,rail:1.1,color:C('#e3e0d8'),cell:1.7,seed:k});
   col(2.4,3.7,7);col(8.8,3.7,13);col(15.1,3.7,19);
   W.B(S.trim,W.L/2,2,.03,W.L,4,.08,C('#5b544c'));
   W.B(S.met,W.L/2,H12+.25,.02,W.L+.4,.5,.28,C('#3f3c38'));
   conditioner(S,W,5.4,7.4);conditioner(S,W,12.2,10.6);conditioner(S,W,17.8,6.6)}}
 // ---- 155: the tyre workshop: dark open bays, green and teal fascia with plain words, red-brown roof edge
 {const W=wall('shop');
  if(W){
   W.B(S.trim,W.L/2,1.55,.08,W.L-1.2,2.5,.1,C('#424748'));
   for(const u of[.35,.68])W.B(S.trim,u*W.L,1.6,.16,1.5,2.3,.14,C('#2c2f30'));
   W.B(S.met,W.L/2,3.65,.1,W.L-.4,.95,.18,C('#1f8a76'));
   W.B(S.met,W.L*.24,3.65,.2,W.L*.44,.9,.04,C('#18a39a'));
   W.B(S.met,W.L*.73,3.65,.2,W.L*.48,.9,.04,C('#2e9b3f'));
   wallText(kit,W,'ХРАНЕНИЕ ШИН',W.L*.26,3.65,.42,C('#f1efe6'),{offset:.26});
   wallText(kit,W,'ШИНОМОНТАЖ',W.L*.73,3.65,.46,C('#f6f3e2'),{offset:.26});
   W.B(S.met,W.L/2,4.35,.25,W.L+.3,.12,.5,C('#8f4a3c'));
  }}
 // ---- 177: red-brick grocery: two shop windows with goods, dark blue awning, white band with red letters
 {const W=wall('groc');
  if(W){
   displayWindow(kit,W,2.2,2.4,{trade:'food',bottom:.55,top:2.85});
   displayWindow(kit,W,7.25,2.5,{trade:'food',bottom:.55,top:2.85});
   awning(kit,W,4.72,8.2,2.45,.95,C('#26456e'));
   W.B(S.met,4.72,3.55,.18,8.4,.54,.18,C('#e6e1d4'));
   wallText(kit,W,'МОЛОЧКА-БАКАЛЕЯ',4.72,3.55,.34,C('#a32b22'),{offset:.3});
  }}
 // ---- alternating painted concrete on the bridge edges, clear of the approaches
 for(const c of parapets)for(let i=0;i<8;i++){
  const a=a0+(a1-a0)*i/8,b=a0+(a1-a0)*(i+1)/8;
  lowWall(place,a,b,c,{h:.71,w:.42,step:3,color:C(i%2?'#555754':'#ddd8ca')})}
 // ---- lights at the end junctions; the intermediate crossings use signs
 const YELLOW=C('#d59a1d');
 signalPost(place(4.5,4.7),{foot:YELLOW,side:-1});signalPost(place(4.8,-13.1),{foot:YELLOW,side:1,g:1});
 signalPost(place(298.8,8.5),{foot:YELLOW,side:-1,arm:3.2});signalPost(place(299.8,-12.4),{foot:YELLOW,side:1,g:1});
 for(const[a,c]of[[6,4.8],[5.8,-12.6],[124.7,5.1],[125.2,-12.2],[170,5.8],[169.2,-11.8],[294.2,8.3],[294.2,-12]]){const q=place(a,c);roadSign(q,{h:2.5,w:.8,g:-1});roadSign(q,{h:2.5,w:.8,g:1,post:false})}
 yieldSign(place(300.4,8.3),{g:-1,h:2.9,w:.85,turn:1});
}
