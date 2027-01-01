// Zone almaly: Kazybek bi, segment 13 of 17 — Bayzakov street west to Urazy Isaev street, both sides, 282 m.
// Outlines, addresses, doors, shop fronts, drives: OpenStreetMap tiles (December 2026). Looks from photographs only looked at:
// KartaView drives 4980985 (28 March 2022, west half, positions ~6 m behind the tag), 4904953 and 4730345 (24 and 9 March 2022, Bayzakov crossing);
// Esri World Imagery for roofs, yards, the school fence and cars; addresses and uses from city directories (2GIS and others).
// The east half (a 0–130) was seen only from the Bayzakov crossing and from above, the yard walls of all houses and 122 in detail are on no picture:
// they are kept plain and ordinary. There is no open aryk in the photographs: the narrow OSM ditches are covered with grass and earth.
// a = metres west from the middle of the Bayzakov crossing, c = metres north of the street axis. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {five,door,bin,fence,streetLamp,walls,streetObjects,roadSign,roadPaint,panelJoints,conditioner,pillarFence,gatePost,globe,sign,awning,archWindow} from './street-kit.js';
const A=[-3397,510],B=[-3678,537],L=Math.hypot(B[0]-A[0],B[1]-A[1]),U=[(B[0]-A[0])/L,(B[1]-A[1])/L],N=[-U[1],U[0]];
const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]),line=P=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>line([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);
/** the axis of the carriageway wanders about two metres south towards Isaev street */
const C0=[[-20,-1.15],[15.7,-1.3],[129.1,-1.1],[142.7,-1.0],[188,-1.6],[280.5,-2.8],[300,-3.0]];
const c0=a=>{for(let i=1;i<C0.length;i++)if(a<=C0[i][0]){const[t0,v0]=C0[i-1],[t1,v1]=C0[i];return v0+(v1-v0)*(a-t0)/(t1-t0)}return C0.at(-1)[1]};
const HW=4.8; // half the carriageway between kerbs, 9.6 m: the map drew 7.5 m as on the next piece west

// ---------------------------------------------------------------- houses
const H4=13.7,H5=16.9,HCOL=12.6;
/** the street wall of 177 and 183 is not quite parallel to the axis */
const f177=a=>11.0-(a-15)*.9/95.5,f183=a=>11.1;
export const houses=[
 // 177: five levels (shops below four residential rows; the map says four), pale grey precast panels, flat roof, long shop front
 [...at(62.8,17.5),five('panel',{lv:5,h:H5,wall:'#b3b0a7',sd:.62,shape:0,roof:'#7e7c77',plinth:'#66635d',shops:2})],
 // 122: small private house between 177 and Chokina, two storeys, light plaster and a hipped roof (seen only from above and from the side)
 [...at(121.1,20.4),{lv:2,kind:5,k:8,sd:.44,h:7.4,wall:'#d3c6a8',shape:1,roof:'#6d5b50',plinth:C('#928878')}],
 // 183: four levels (shops below three), dark grey-brown render, flat roof, long block from Chokina to Isaev
 [...at(209.6,17.1),five('panel',{lv:4,h:H4,wall:'#807b73',sd:.78,shape:0,roof:'#6d6b66',plinth:'#585550',shops:2})],
 // 164: long five-storey dark slab on the south side from Bayzakov to Chokina, flat roof, pale frames, glazed and open balconies
 [...at(71.7,-26.9),five('brick',{lv:5,h:H5,kind:3,wall:'#7b746c',sd:.66,shape:0,roof:'#605e5a',plinth:'#5b5651',shops:0})],
 // 168: the old college of 168: three storeys of warm cream plaster under a green hipped roof, three projecting bays to the street
 [...at(208.5,-37.3),{lv:3,kind:8,k:1,sd:.32,h:HCOL,wall:'#d6bd8b',shape:1,roof:'#6f8b78',plinth:C('#b39c80')}],
 // the two five-storey college wings flanking the yard, pale grey-beige plaster, flat roofs
 [...at(162.5,-40.6),five('plaster',{lv:5,h:H5,kind:8,wall:'#aaa59a',sd:.55,shape:0,roof:'#77756f',plinth:'#6d6860',balconies:false,shops:0})],
 [...at(258.2,-37.6),five('plaster',{lv:5,h:H5,kind:8,wall:'#b2aca0',sd:.61,shape:0,roof:'#7b7974',plinth:'#736e65',balconies:false,shops:0})],
 // the five-storey houses of the second line, seen above the front roofs
 [...at(91.8,52.7),five('panel',{lv:5,h:H5,wall:'#aaa49a',sd:.71,shape:1,roof:'#8a918e',plinth:'#68635c'})],
 [...at(229.5,53.8),five('panel',{lv:5,h:H5,wall:'#a19b91',sd:.74,shape:1,roof:'#848b88',plinth:'#635e57'})],
 // long five-storey slabs of the big south yard, seen above 164 and behind the college
 [...at(116.3,-88.3),five('panel',{lv:5,h:H5,wall:'#a9a296',sd:.69,shape:1,roof:'#848a87',plinth:'#67625b'})],
 [...at(26.7,-86.2),five('panel',{lv:5,h:H5,wall:'#a29b8f',sd:.77,shape:1,roof:'#7f8886',plinth:'#625d56'})]
];

// shop doors with their own trade; the rest of the row is filled by the rule
export const fronts=[
 // 177: clinic by the corner, grocery, supermarket, chemist, cafe
 door(at(25,f177(25)),18),door(at(38,f177(38)),0),door(at(56,f177(56)),7),door(at(70,f177(70)),4),door(at(96,f177(96)),1),
 // 183: grocery, barber, cafe, grocery in the west half (the corner shop is baked at 174.5; a door before 189 m falls into the next tile and is not placed)
 door(at(196,f183(196)),0),door(at(214,f183(214)),13),door(at(234,f183(234)),1),door(at(248,f183(248)),0)
];

// ---------------------------------------------------------------- the ground
const mid=a=>c0(a);
const ringRun=(a0,a1,lo,hi,n=48)=>{const S=[],T=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;S.push([a,lo(a)]);T.push([a,hi(a)])}return line([...S,...T.reverse()])};
export const wide=[
 ringRun(8,278,a=>mid(a)+3.1,a=>mid(a)+HW),
 ringRun(8,278,a=>mid(a)-HW,a=>mid(a)-3.1)
];
const paved=ring=>[2,ring,null,true],soil=ring=>[0,ring,null,true];
export const inlay=[
 // north: soil and grass between the new kerb and the walk; the narrow OSM ditch becomes earth
 soil(strip(24,121,1.6,5.45)),soil(strip(149,172,1.6,5.45)),soil(strip(172,202,1.6,4.95)),soil(strip(202,242,1.6,4.45)),soil(strip(242,278,1.6,3.95)),
 // south: earth with the trees between kerb and walk, the ditch filled in the same colour
 soil(strip(24,121,-7.5,-5.0)),soil(strip(147,228,-8.5,-5.0)),soil(strip(228,258,-9.0,-5.0)),soil(strip(258,277,-9.5,-5.0)),
 // paved aprons in front of the long shop fronts, between the walk and the wall
 paved(line([[15.2,7.5],[110.5,7.5],[110.5,10.1],[15.2,11.0]])),
 paved(line([[162.6,7.5],[256.6,7.5],[256.6,11.1],[162.6,11.1]])),
 // ways to the doors: 122, the college gate and its portal
 paved(strip(120.6,122.2,7.5,12.2)),
 paved(strip(187.5,189.7,-15.6,-9.6))
];
// clear the wrongly drawn OSM fence of the school (its front line lies on the carriageway), the old kerb lamps and nothing else
const CLEAR_LAMPS=[[31.7,2.9],[63.7,-5.4],[95.7,3.1],[158.7,3.0],[190.7,-5.8],[222.8,2.1],[254.7,-6.7]];
export const clear=[
 strip(150,258,-5.0,-2.2),strip(150,157,-78,-35),strip(190,273,-78,-70),
 ...CLEAR_LAMPS.map(([a,c])=>strip(a-.8,a+.8,c-.8,c+.8))
];

// ---------------------------------------------------------------- what stands on it
export const trees=[
 // corner trees at Bayzakov that the map left out
 ...[[13,4.6,14.5,'street'],[18.5,4.3,11.8,'elm'],[15,-6.9,15.2,'street'],[21.5,-7.0,12.6,'elm']].map(([a,c,...o])=>[...at(a,c),...o])
];
/** lamps of the map moved from the old kerb to the new one, alternating sides */
const LAMP_POS=[[31.7,2.9],[63.7,-5.4],[92.8,3.1],[158.7,3.0],[190.7,-5.8],[222.8,2.1],[254.7,-6.7]];
export const lamps=LAMP_POS.map(([a,c])=>{
 const side=c>0?1:-1,cc=mid(a)+side*(HW+.38);
 return streetLamp(at(a,cc),side>0?Math.atan2(-N[1],-N[0]):Math.atan2(N[1],N[0]));
});
export const things=[bin(at(12.4,6.9),90),bin(at(181.5,7.9),270)];
/** parked cars along both kerbs, dense but with gaps, 5–11 m apart */
const car=(a,side)=>[...at(a,mid(a)+side*3.72),...((side>0)?[-U[0],-U[1]]:[U[0],U[1]])];
const NORTH=[22.5,29.0,36.0,47.5,55.0,64.5,72.0,86.0,93.5,101.0,109.0,166.0,173.5,181.0,189.0,197.5,206.0,214.5,223.0,232.0,241.0,249.5,257.5];
const SOUTH=[27.0,34.5,42.0,53.0,61.5,70.0,80.0,88.0,96.5,106.0,113.5,156.0,165.0,173.5,182.0,191.0,200.0,210.0,219.0,228.5,238.0,247.0,256.0,265.0];
export const cars=[...NORTH.map(a=>car(a,1)),...SOUTH.map(a=>car(a,-1))];
export const fences=[
 // low railing in front of 164, broken at the ways into the front gardens
 ...[[24,38.5],[41.5,57],[60,76],[79.5,95],[98,120]].map(([a,b])=>fence(line([[a,-10.4],[b,-10.4]]),0,.85)),
 // the sheet fence of 122 with a gate
 fence(line([[111.5,11.2],[120.2,11.2]]),4,1.65),fence(line([[122.8,11.2],[129.5,11.2]]),4,1.65),
 // the college fence on its stone plinth, its line following the back of the walk; solid also where pillarFence draws it
 ...[[[153.7,-10.3],[184.8,-10.3]],[[191.4,-10.3],[222,-10.8]],[[222,-10.8],[258,-11.4]],[[258,-11.4],[268.8,-11.9]],[[153.7,-10.3],[153.4,-43]],[[268.8,-11.9],[268.6,-43]]].map(([[a0,c0],[a1,c1]])=>fence(line([[a0,c0],[a1,c1]]),5,2.0))
];

// ---------------------------------------------------------------- paint
const P=roadPaint((a,c)=>at(a,c+mid(a)));
const zebra=Array.from({length:11},(_,i)=>P.line([271.2,-4.35+i*.86],[274.0,-4.35+i*.86],.45));
export const marks=[
 ...[[22,1.2,4.2,1.5,.34],[37,-1.8,5.4,1.2,.3],[51,.6,3.4,1.8,.38],[66,-1.4,6.2,1.1,.33],[83,1.0,4.6,1.6,.3],[99,-2.0,3.8,1.4,.36],[115,.4,5.0,1.5,.32],
   [160,-1.2,4.4,1.6,.34],[176,1.4,6.0,1.2,.31],[193,-1.6,4.8,1.5,.37],[209,.8,3.6,1.7,.33],[225,-1.0,5.8,1.3,.35],[242,1.2,4.6,1.5,.3],[258,-1.4,5.2,1.4,.34]].flatMap(p=>P.patch(...p)),
 ...[[[14,-.9],[24,-1.1],[34,-.8],[44,-1.0]],[[57,-.7],[68,-1.0],[79,-.6],[90,-.8]],[[102,-.5],[112,-.8],[122,-.5],[131,-.6]],
   [[154,-.7],[166,-1.0],[178,-.9],[190,-1.2]],[[196,-1.3],[208,-1.5],[220,-1.4],[232,-1.7]],[[238,-1.8],[250,-2.0],[262,-2.1],[272,-2.2]],
   [[36,1.0],[45,.8],[53,.9]],[[165,-2.4],[172,-2.0],[179,-2.5]],[[218,-3.3],[226,-3.0],[234,-3.6]]].flatMap(P.crack),
 ...zebra
];
/** no lane paint along the block on any photograph */
export const noPaint=[[-3672,503,-3406,552]];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={
 f177:onWall([62,17],[110.5,10.1],[15,11]),
 e177:onWall([62,17],[15,11],[15.1,24.9]),
 f183:onWall([209,17],[256.6,11.1],[162.6,11.1]),
 e183:onWall([209,17],[162.6,11.1],[162.6,23.1]),
 f164:onWall([72,-27],[21.5,-20.3],[121.7,-18.8]),
 // the three projecting bays of the old college
 t1:onWall([188.5,-25],[182.7,-15.5],[194.7,-15.5]),
 t2:onWall([209,-25],[203.7,-16.7],[214.6,-16.7]),
 t3:onWall([228,-25],[222.7,-15.1],[233.8,-15.1])
};
const JOINT=C('#c7c3b7'),JOINT_D=C('#9b968c'),EAVE=C('#504d49'),PALE=C('#ddd0b0'),STONE=C('#cdbda0');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 177: mended panel joints, dark eave, air conditioners, the deep blue awning over one shop near the corner
 {const W=wall('f177');
  if(W){panelJoints(kit,W,5,H5,JOINT,.68,3);W.B(S.met,W.L/2,H5-.06,.3,W.L+.5,.16,.62,EAVE);
   for(const[u,h]of[[6.5,9.2],[15,12.4],[27,7.2],[38,13.1],[52,8.4],[64,11.6],[81,6.8],[90,10.4]])conditioner(S,W,u,h);
   awning(kit,W,86.5,7.0,2.68,1.15,C('#1e5fa8'))}}
 // ---- 183: dull mended joints on dark render, dark eave, air conditioners, one long red fascia at the east corner
 {const W=wall('f183');
  if(W){panelJoints(kit,W,4,H4,JOINT_D,.62,7);W.B(S.met,W.L/2,H4-.05,.3,W.L+.5,.16,.62,EAVE);
   for(const[u,h]of[[8,8.6],[21,11.2],[41,6.9],[58,10.8],[73,8.2],[89,11.8]])conditioner(S,W,u,h);
   sign(kit,W,87.0,5.6,3.16,{color:C('#a32622'),height:.58,offset:.18,depth:.22})}}
 // ---- 164: pale mended joints on the dark slab, dark eave, a few units
 {const W=wall('f164');
  if(W){panelJoints(kit,W,5,H5,JOINT,.56,11);W.B(S.met,W.L/2,H5-.06,.3,W.L+.5,.16,.62,EAVE);
   for(const[u,h]of[[10,9.4],[24,13.2],[41,7.6],[57,12.0],[74,8.8],[90,11.4]])conditioner(S,W,u,h)}}
 // ---- 168: the old college: stone plinth and pilasters, cornice, the high arched portal in the east bay
 for(const[n,arc]of[['t1',1],['t2',0],['t3',0]]){const W=wall(n);if(!W)continue;
  W.B(S.trim,W.L/2,.9,.06,W.L+.2,1.8,.16,C('#b8a284'));
  W.B(S.trim,W.L/2,HCOL-.6,.12,W.L+.4,.55,.3,PALE);
  for(const u of[.42,W.L-.42])W.B(S.trim,u,HCOL/2,.09,.56,HCOL-2.4,.18,PALE);
  if(arc){archWindow(kit,W,W.L/2,.35,5.0,1.95,{stone:PALE,band:.34,bars:2,sill:true})}
  else{for(const u of[W.L*.3,W.L*.7])W.B(S.trim,u,3.2,.1,1.5,3.2,.16,C('#c9b58f'))}}
 // ---- the college fence: cast iron on a stone foot with pale pillars and globes, an opening at the portal
 const PF={step:3.15,h:1.82,w:.5,foot:.44,iron:1.52,stone:C('#c8b698'),base:C('#8b8072'),balls:true};
 for(const[a0,cA,a1,cB]of[[153.7,-10.3,184.8,-10.3],[191.4,-10.3,222,-10.8],[222,-10.8,258,-11.4],[258,-11.4,268.8,-11.9],[153.7,-10.3,153.4,-43],[268.8,-11.9,268.6,-43]])
  pillarFence(kit,at(a0,cA),at(a1,cB),PF);
 for(const a of[184.9,191.3]){const q=place(a,-10.3);if(q){gatePost(q,C('#c8b698'),.66,2.35);globe(q,2.78,.25)}}
 // ---- crossing signs by the worn zebra east of Chokina and the one before Isaev street
 for(const[a,c]of[[128.2,mid(128.2)+HW+.62],[128.2,mid(128.2)-HW-.62],[271.4,mid(271.4)+HW+.62],[271.4,mid(271.4)-HW-.62]]){
  const q=place(a,c);if(!q)continue;roadSign(q,{h:2.55,w:.72,g:-1});roadSign(q,{h:2.55,w:.72,g:1,post:false});
 }
}
