// Seifullin to Masanchi. KartaView 6349993 (November 2022), 4904921, 4904937 and 4812537 (March 2022).
// OpenStreetMap outlines and shop doors; roof shapes, paths and parking bays checked against Esri World Imagery.
import {walls,shops,curtain,WHITE,DARK,PALE} from './opera-kit.js';
import {raisedBoom,streetObjects,roadPaint,laneMast,wallText,conditioner} from './street-kit.js';

// Metres west along Tole bi, then north. The road climbs across its width, not just along it.
const l=Math.hypot(295,28);
export const ux=-295/l,uz=28/l;
export const at=(a,b)=>[-1649+ux*a-uz*b,536+uz*a+ux*b].map(v=>Math.round(v*100)/100);
const ring=P=>P.map(p=>at(...p)),rect=(a,b,c,d)=>ring([[a,c],[b,c],[b,d],[a,d]]);
const edge=a=>17.4-.012*a;
// The two corners themselves, the tower and the campus gate, are in tole-bi-07-corners.js. The gatehouse sits on the south lip of the campus drive.
export const build=[
 {ring:rect(15.2,21,-30.7,-24.4).flat(),kind:4,lv:1,h:3,k:8,sd:.38,wall:'#c8bda8',shape:1,roof:'#943e32'}
];
export const clear=[rect(11,287,-6,23.5),/* a tree of the map in the middle of the walk */rect(131.5,137,23.4,26),rect(70,119,23,44),rect(15,21.5,-31,-24)];
// Round the corners into the existing crossing. The two deeper cuts on the north side are for nose-in parking.
export const wide=[ring([[7,22],[10,22],[11,19.5],[14,17.8],[20,17.2],[51,16.9],[54,21.8],[135,20.9],[141,16],
 [157,15.7],[220,14.9],[225,19.9],[253,19.5],[256,14.4],[279,14.1],[291,12.7],[291,-2.8],[279,-6],[150,-4.5],[23,-2.9],[15,-3],[10,-5],[7,-6]])];
export const lawn=[rect(15,281,-6.8,0),rect(153,282,10,20.7)];
export const inlay=[
 // One continuous paved apron from the stop to the drive. The shops straddle a tile boundary.
 [2,ring([[10,16],[138,14.8],[144.6,14.8],[144.6,28],[116,28],[116,37],[113,37],[113,49],[89,49],[89,45],[104,45],[104,26],[69,26],[69,24.5],[11,25]]),null,true],
 [2,ring([[149,19.7],[223,18.9],[223,18],[256,17.6],[256,18.5],[279,18.2],[279,13.8],[285,13.5],[285,21.4],[255,21.8],[255,24],[250,24],[250,35],[236,35],[236,24],[222,24],[222,22],[149,23]]),null,true],
 // The second footway, close under the west wing of the clinic, and its link to the pavement.
 [2,ring([[249.5,27],[301,27],[301,29.2],[249.5,29.2]]),null,true],[2,ring([[282.8,21],[285,21],[285,27.4],[282.8,27.4]]),null,true],
 // Preserve the main avenue into the medical campus and both end junctions.
 [2,ring([[12,-2],[21,-2],[21,-4.9],[138,-6.3],[138,-9.6],[12,-8.2]]),null,true],
 [2,ring([[151,-6.45],[276,-7.95],[276,-5],[284,-5],[284,-11.4],[151,-9.8]]),null,true]];

export const moveStops=[[-1699.25,525.35,...at(39,20.2)]];
// Halfway between the two one-way carriageways. Stop before both junctions.
const axis=a=>edge(a)-10,{line}=roadPaint(at);
export const wires=[{P:[...at(26,axis(26)),...at(279,axis(279))],w:11.2}];
export const marks=[-.15,.15].flatMap(d=>Array.from({length:44},(_,i)=>{
 const a=17+6*i;return line([a,axis(a)+d],[a+6,axis(a+6)+d],.14);
}));
const south=Math.atan2(-ux,uz);
export const lamps=[...[23,67,103,158,188,221,268].map(a=>[...at(a,edge(a)+(a>50&&a<140?5.8:1)),south,1]),
 ...[21,54,94,128,168,202,245,273].map(a=>[...at(a,-3.65-a*.012),south+Math.PI,1])];
export const boards=[[...at(166,17.4),264,6,1],[...at(265,15.8),264,2,1]];
export const masts=[[...at(277,15.6),264,8.4]];
export const cars=[57,60,63,72,75.2,81,84,86.9,95,98,110,113,116,122,128,131,227,230,233,238.5,241.5,247.8,251].map((a,i)=>{
 const t=.095+.04*Math.sin(a),s=i%5===1?-1:1;
 return [...at(a,edge(a)+2.55+.18*Math.cos(a)),-s*Math.sin(t),-s*Math.cos(t)]});
// Tall, high-crowned trees on the campus side, interrupted at the alley. Keep the deeper plantings of the map.
const row=(A,b)=>A.map((a,i)=>[...at(a,b(a)+.21*Math.sin(a)),12.8+2.6*Math.cos(a*2)+i%4,['street','elm','street','oak','elm'][i%5]]);
export const trees=[...row([25,34,41,49,60,68,76,85,101,109,117,124,159,165,176,185,193,208,216,224,233,240,251,260,267],a=>-3.8-.012*a),
 ...row([55,77,88,100,119,127,134],a=>edge(a)+5.75),...row([162,173,181,196,204,212,217,259,271],a=>edge(a)+1.55),
 ...row([170,179,187,198,211,219,229,258,267,276,283,293],a=>a>250?24.4+.5*Math.sin(a):26.4+1.6*Math.sin(a)),
 ...Array.from({length:26},(_,i)=>[...at(181+i*1.52+.19*Math.cos(i*3),18.38-i*.016+.12*Math.sin(i)),.85+.11*Math.sin(i),4])];

const older=(lv,wall,h,sd,roof='#9d4e42')=>({kind:8,k:1,sd,lv,h,wall,shape:1,roof});
export const houses=[
 [-1708,508,{lv:1,kind:1,k:3,sd:.42,h:4.5,wall:'#74564c',shape:0}],
 [-1750,489,{lv:9,kind:4,k:12,sd:.55,h:30.3,wall:'#ded9ca',shape:0,bare:true}],
 [-1780,510,{lv:4,kind:4,k:7,sd:.96,h:14.1,wall:'#696767',shape:0}],
 [-1895,515,older(2,'#e1d6c1',8.4,.96,'#875046')],
 [-1679,576,{lv:4,kind:4,k:1,sd:.56,h:14.2,wall:'#d7aca0',shape:0}],
 [-1691,590,older(2,'#ceb09a',7.4,.21)],[-1748,602,older(2,'#e6b4a6',9.6,.43,'#b0594b')],[-1845,612,older(2,'#e6b4a6',9.6,.57,'#a9443a')]
];
const WALL={court89:[-1780,510,-1792.55,502.75,-1791.25,521.75],
 office:[-1750,489,-1782.45,499.7,-1718,494.35],east:[-1750,489,-1718,494.35,-1719.65,478.35],
 cafe:[-1708,508,-1717.1,517.8,-1697.7,516.15],grill:[-1780,510,-1791.25,521.75,-1769.4,520.25],
 clinic:[-1895,515,-1910.75,526.8,-1880.95,524.25],
 west:[...at(280,46),...at(305.1,39.9),...at(259.6,39.5)],east2:[...at(200,46),...at(229.7,39.8),...at(178.9,39.3)],far:[...at(320,47),...at(335.8,44),...at(305.1,43.8)],
 cafeSide:[-1708,508,...at(46.6,24.4),...at(46.5,40.2)],gate:[...at(18,-27.5),...at(15.2,-30.7),...at(15.2,-24.4)]};
export function draw(kit){
 const {S,rod}=kit,{wall}=walls(kit,WALL);
 shops(kit,wall,[['cafe',1,8,3.35,1.15,[.24,.08,.04]],['grill',2,20,3.95,0,DARK]]);
 // Beside the tower: a pale upper storey under a flat white roof, and brown slats along the side that looks at its court.
 const cafe=wall('cafe');if(cafe){cafe.B(S.trim,4.9,4.55,-3.2,9.9,2.1,6.8,[.5,.5,.49]);cafe.B(S.trim,4.9,5.72,-3.2,10.7,.24,7.8,[.72,.72,.7]);cafe.B(S.met,14.5,4.95,-.05,9.6,.06,.06,[.45,.45,.45]);cafe.B(S.met,14.5,5.3,-.05,9.6,.06,.06,[.45,.45,.45])}
 const slats=wall('cafeSide');if(slats){slats.B(S.trim,9.6,2.2,.1,12,4.5,.2,[.05,.032,.024]);for(let u=3.8;u<15.6;u+=.42)slats.B(S.trim,u,2.2,.26,.14,4.5,.14,[.115,.068,.045])}
 const hut=wall('gate');if(hut){for(const u of[1.3,3.1]){hut.B(S.trim,u,1.75,.06,1.25,1.25,.12,WHITE);hut.B(S.gl,u,1.75,.1,1.02,1.02,.1,[.07,.1,.12])}hut.B(S.trim,5.1,1.12,.07,1.1,2.24,.14,WHITE);hut.B(S.gl,5.1,1.6,.12,.72,.95,.1,[.07,.1,.12])}
 const place=streetObjects(kit,at,[ux,uz]);
 raisedBoom(place(16.4,-23.7,90),[.62,.6,.56],[.5,.04,.03],1);
 const mast=place(15.8,18.55);
 if(mast){
  laneMast(mast,{reach:8,h:6.3});
  mast.B(S.met,0,-7.7,5.63,.32,1.22,.47,DARK);
  for(let i=0;i<3;i++)mast.B(S.met,-.18,-7.7,6.01-i*.38,.06,.26,.26,i===2?[.025,.51,.22]:i?[.13,.08,.02]:[.16,.025,.02]);
 }
 const screen=place(19.2,25.9,-12);
 if(screen){
  screen.B(S.met,0,0,2.1,.55,4.4,.55,DARK);screen.post(0,0,.32);
  screen.B(S.met,0,0,5.5,.38,3.35,6.2,DARK);screen.B(S.met,-.2,0,5.5,.05,3.1,6,[.29,.032,.55]);
  const n=screen.dir(-1,0);
  wallText(kit,{nx:n[0],nz:n[2],at:(u,h,o)=>screen.p(-o,u,h)},'АЛМАТЫ',0,5.5,.91,WHITE,{offset:.24});
 }
 const side=wall('court89');
 if(side){
  side.B(S.trim,side.L/2,-.12,.06,side.L,1.85,.13,[.068,.062,.059]);
  for(const h of[4.03,7.36,10.7,13.98])side.B(S.trim,side.L/2,h,.025,side.L,.07,.07,[.074,.073,.071]);
  for(const [u,h]of[[4,4.4],[13.5,4.4],[7,7.74],[13.5,11.06]])conditioner(S,side,u,h);
 }
 const grill=wall('grill');
 if(grill){
  for(const u of[4.2,17.6])curtain(kit,grill,u,7.65,3.1,6.6,2,2,[.17,.23,.26],PALE);
  // Restaurant (sixth label) and cuts of the cafe interior (third display) on the shared shop sheets. No two bays are alike: rooms, curtains, glass with the sky in it, plants.
  const face=(m,a,b,h,t,o,u,v,r,s)=>m.quad(grill.at(a,h,o),grill.at(b,h,o),grill.at(b,t,o),grill.at(a,t,o),[grill.nx,0,grill.nz],[u,v,r,v,r,s,u,s],null);
  face(S.sign,8,14,3.575,4.325,.31,.001,.626,.249,.6865);
  const WOOD=[.17,.085,.04],BRASS=[.5,.36,.14],CLOTH=[.42,.36,.28],LEAF=[.05,.1,.035],top=2.86;
  /** a cut of the picture, in its pixels: from, to (backwards = mirrored), upper and lower edge. The painted lamps hang above 205 and stay out */
  const room=(a,b,x0,x1,y0=212,y1=478)=>face(S.pane,a,b,.56,top,.2,(1024+x0)/2048,1-y1/1536,(1024+x1)/2048,1-y0/1536);
  // the things stand before the picture, so they move against it when one rides past
  const lamp=(u,h,w=.34)=>{grill.B(S.met,u,(h+top)/2,.36,.02,top-h,.02,DARK);grill.B(S.trim,u,h,.36,w,.17,.2,BRASS);grill.B(S.trim,u,h-.1,.36,w*.7,.04,.14,[1,.8,.48])};
  const table=(u,w)=>{grill.B(S.trim,u,1.18,.37,w,.05,.28,WOOD);grill.B(S.trim,u,.86,.37,.07,.62,.07,DARK);grill.B(S.trim,u-w*.2,1.25,.38,.09,.1,.09,[.6,.58,.52]);for(const g of[-1,1]){grill.B(S.trim,u+g*(w/2+.2),1.02,.36,.3,.07,.26,CLOTH);grill.B(S.trim,u+g*(w/2+.34),1.34,.36,.06,.62,.26,WOOD)}};
  const curtainOf=(a,b,h0)=>{const n=Math.round((b-a)/.16);for(let i=0;i<n;i++)grill.B(S.trim,a+(i+.5)*(b-a)/n,(h0+top)/2,.27+.035*(i%2),(b-a)/n,top-h0,.05,CLOTH.map(v=>v*(i%2?.92:.62)))};
  const plants=(a,b)=>{grill.B(S.trim,(a+b)/2,.74,.38,b-a-.1,.36,.26,[.1,.09,.08]);for(let u=a+.16,i=0;u<b-.1;u+=.23,i++){const h=.32+.34*Math.abs(Math.sin(i*2.4+a));grill.B(S.trim,u,.92+h/2,.36+.03*(i%2),.17,h,.17,LEAF.map(v=>v*(.75+.3*(i%3))))}};
  const sky=(a,b,h0=.56,h1=top)=>grill.B(S.gl,(a+b)/2,(h0+h1)/2,.2,b-a,h1-h0,.06,[.05,.068,.08]);
  const BAY=[2.1,4.5,6,9.35,12.65,14.1,17.3,19.9];
  for(const[a,b]of[[BAY[0],BAY[3]],[BAY[4],BAY[7]]]){const m=(a+b)/2,l=b-a;grill.B(S.met,m,1.96,.09,l,3.12,.18,DARK);
   // a stone sill and a frame that stand out by half a metre, panes of the sky over the cross bar
   grill.B(S.trim,m,.36,.32,l+.06,.4,.6,[.13,.125,.12]);grill.B(S.met,m,3.47,.34,l,.1,.56,DARK);grill.B(S.met,m,top+.03,.5,l,.07,.1,DARK);sky(a,b,top+.06,3.42)}
  for(const u of[...BAY,7.7,15.8])grill.B(S.met,u,1.99,.38,u===7.7||u===15.8?.05:.09,2.9,.46,DARK);
  room(2.15,4.45,10,236);lamp(2.95,2.25);lamp(3.85,2.45,.26);table(3.3,.9);
  sky(4.55,5.95);curtainOf(4.55,5.1,.6);
  room(6.05,7.67,430,300);room(7.73,9.3,500,366);lamp(6.7,2.1,.42);table(8.4,1.15);plants(6.05,7.3);
  sky(12.7,14.05);curtainOf(13.2,14.05,.6);
  room(14.15,15.77,236,390,190,470);room(15.83,17.25,120,10);lamp(14.7,2.5,.24);lamp(15.25,2.3,.24);lamp(16.6,2.15,.42);table(15,.8);
  sky(17.35,19.85);plants(17.35,19.85);
  // the way in under the name: two wooden leaves set back between the bays, a lit cover, long handles, a mat of stone, the menu
  {const m=11,w=BAY[4]-BAY[3];grill.B(S.met,m,1.9,.06,w,3.3,.12,DARK);sky(m-1.5,m+1.5,2.62,3.2);
   for(const g of[-1,1]){grill.B(S.trim,m+g*.53,1.38,.17,1,2.36,.1,WOOD);grill.B(S.gl,m+g*.53,1.62,.23,.68,1.5,.04,[.06,.07,.075]);grill.B(S.trim,m+g*.53,.55,.235,.68,.34,.04,WOOD.map(v=>v*.7));grill.B(S.met,m+g*.13,1.4,.31,.045,1.1,.05,BRASS);
    for(const h of[.95,1.85])grill.B(S.met,m+g*.13,h,.26,.04,.04,.1,BRASS);grill.B(S.trim,m+g*1.3,1.75,.16,.5,3.05,.14,[.2,.19,.18])}
   grill.B(S.met,m,3.34,.62,w+.1,.14,1.2,DARK);grill.B(S.trim,m,3.255,.7,w-.6,.03,.12,[1,.82,.52]);
   grill.B(S.trim,m,-.13,.75,w,.6,1.4,[.3,.29,.275]);grill.B(S.trim,m,-.28,.95,w+.6,.6,1.8,[.34,.33,.31]);
   grill.B(S.met,m+1.3,1.55,.26,.36,.52,.05,BRASS);grill.B(S.trim,m+1.3,1.55,.29,.3,.46,.02,[.62,.59,.5])}
 }
 // The green central bay rises between two stacks of white spandrels. Keep the shop doors below the first band.
 for(const name of ['office','east']){
  const W=wall(name);if(!W)continue;
  const u0=name==='office'?32:8,w0=name==='office'?17:8;
  for(const g of[-1,0,1])W.B(S.met,u0+g*w0*.43,30.77,-.44,.13,1.3,.14,DARK);
  W.B(S.met,u0,31.8,-.4,w0,2.25,.25,[.036,.102,.107]);
  wallText(kit,W,name==='office'?'БИЗНЕС ЦЕНТР':'БЦ 83',u0,31.8,1.55,WHITE,{offset:-.25});
  const glass=[.055,.23,.19],frame=[.12,.19,.17];
  if(name==='office')curtain(kit,W,32,16.9,15,25.9,8,8,glass,frame,WHITE);
  for(const [u,w]of name==='office'?[[12.3,23.5],[52,24]]:[[8,15.2]])for(let i=0;i<8;i++){
   const h=4.05+3.2*i;
   W.B(S.trim,u,h+.55,.12,w,1.16,.22,WHITE);
   W.B(S.gl,u,h+2.16,.09,w,2.1,.12,glass);
   for(let j=1;j<Math.round(w/2);j++)W.B(S.met,u+w*(j/Math.round(w/2)-.5),h+2.16,.18,.052,2.1,.06,frame);
  }
 }
 // The long wings of the clinic: dark foot, belt between the storeys, broad lesenes on the lines between windows, white cornice under the red roof.
 for(const name of['west','east2','far']){
  const W=wall(name);if(!W)continue;const k=Math.floor((W.L-.9)/3),bw=(W.L-.9)/k;
  const warm=name==='east2',trim=warm?[.61,.53,.42]:[.54,.56,.54];
  W.B(S.trim,W.L/2,-.25,.07,W.L,2.1,.14,warm?[.13,.089,.065]:[.096,.105,.1]);W.B(S.trim,W.L/2,4.1,.07,W.L,.26,.14,trim);
  if(warm)for(let i=0;i<k;i++)for(const h of[1.26,5.08])W.B(S.trim,.45+(i+.5)*bw,h,.105,1.72,.13,.26,trim);
  W.B(S.trim,W.L/2,7.75,.16,W.L+.3,.5,.32,WHITE);W.B(S.trim,W.L/2,8.08,.28,W.L+.5,.16,.56,PALE);
  for(let i=0;i<=k;i++)if(i%3===0||i===k)W.B(S.trim,i===0?.32:i===k?W.L-.32:.45+i*bw,4.05,.09,.62,6.9,.18,WHITE);
 }
 // Deep white arcade of the former city hospital. Raised capitals and a dark base under the round shafts.
 const W=wall('clinic');if(!W)return;
 const n=7,span=(W.L-1)/n,cornice=7.65;
 W.B(S.trim,W.L/2,cornice,1.25,W.L+.4,.55,2.6,WHITE);
 W.B(S.trim,W.L/2,8.02,1.33,W.L+.6,.18,2.8,PALE);
 for(let i=0;i<=n;i++){
  const u=.5+i*span;
  rod(S.trim,W.at(u,-.5,2.05),W.at(u,6,2.05),.33,WHITE);
  W.B(S.trim,u,.22,2.05,.86,.46,.86,[.37,.25,.19]);
  W.B(S.trim,u,5.75,2.05,.92,.3,.92,PALE);
  if(i===n)continue;
  const pt=(j,h,o)=>W.at(u+span*j/12,h,o),top=j=>5.9+1.48*Math.sin(Math.PI*j/12);
  for(let j=0;j<12;j++){
   const a=top(j),b=top(j+1);
   for(const [o,g]of [[2.42,1],[1.68,-1]])S.trim.quad(pt(j,a,o),pt(j+1,b,o),pt(j+1,cornice,o),pt(j,cornice,o),[g*W.nx,0,g*W.nz],null,WHITE);
   S.trim.quad(pt(j,a,1.68),pt(j+1,b,1.68),pt(j+1,b,2.42),pt(j,a,2.42),[0,-1,0],null,PALE);
  }
 }
}
