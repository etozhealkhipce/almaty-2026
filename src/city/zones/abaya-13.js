// Abai avenue, segment 13 of 34: Manas to Auezov, 375 m, both sides and the green strip between the two ways. Outlines, addresses, trees of the south side, benches: OpenStreetMap, 2025 and 2026.
// Looks, only looked at: KartaView drives 7083641 (8 April 2023, along the southern way, 24 frames), 7388985 (12 June 2023, Manas), 6046201 (6 September 2022, Auezov); Esri satellite; four pictures of the arcade of number 109В (letting agent, undated).
// Number 64 has nine storeys, not the four of the map: its blind end is measured on the frame at a = 228, its shadow and its lean on the satellite picture say the same. Number 109А is a block of flats of four storeys (2GIS), not a school.
// On no picture: the walls of 109А behind its trees and of all houses in the yards. They are kept plain and take only the colour of their roofs. Signs carry the general words of the game.
import {C,r2,tools} from './republic-parts.js';
import {five,nine,door,bench,bin,board,fence,streetLamp,walls,shopSigns,showcase,displayWindow,sign,streetObjects,roadPaint,roadSign,lightPoster,archWindow,outer,wallText} from './street-kit.js';

const A=[-3615,2113],U=[-.995626,.093423],N=[-.093423,-.995626];
/** a = metres from Manas to the west, b = metres north of the line (-3615, 2113) – (-3988, 2148); the southern way lies between b = -5 and 8.5, the northern one between 31 and 44.5 */
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]],flat=P=>R(P).flat(),HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360;
const WEST=HEAD(...U),EAST=HEAD(-U[0],-U[1]),NORTH=HEAD(...N),SOUTH=HEAD(-N[0],-N[1]),TO_N=Math.atan2(N[1],N[0]),TO_S=Math.atan2(-N[1],-N[0]);

// ---------------------------------------------------------------- houses
const SHELL='#cfc6b4',V=(a,b,o)=>[...at(a,b),o],yard=(a,b,wall,roof,o={})=>V(a,b,five('panel',{wall,shape:1,roof,...o}));
export const houses=[
 // 60: rough grey-brown plaster, a hipped roof of old sheets, shops along the whole foot
 V(60,-28,five('plaster',{lv:4,h:13.9,wall:'#a0958a',plinth:C('#4d565f'),shape:1,roof:'#7d7b73',sd:.2,shops:0,entrances:[at(47,-34.9),at(61,-34.5),at(75,-34.2)]})),
 // the black restaurant at the corner of Manas
 V(27,-24,{lv:1,kind:1,k:4,sd:.3,wall:'#35302d',h:4.6,shape:0,roof:'#9c4a43',shops:0,entrances:[]}),
 // 64: nine storeys of pale panels
 V(146,-35,nine({wall:'#c3c4bf',h:27.6,shape:0,roof:'#5b3f37',shops:0,plinth:C('#7f8182'),entrances:[at(126,-41.5),at(146,-41.5),at(166,-41.6)]})),
 // 68: an office of four high storeys behind white sheets, ribbons of windows
 V(280,-26,{lv:4,kind:4,k:12,sd:.4,wall:'#ced1d0',h:17.2,shape:0,roof:'#7f8380',balconies:false,bare:true,plinth:C('#86513f'),entrances:[at(287,-17.9)]}),
 // 109А, its roof is a patchwork of brown, green and beige sheets
 V(83,85,five('plaster',{lv:4,h:13.7,wall:'#c2b7a2',plinth:C('#8a8073'),shape:2,roof:'#6d4a40',sd:.6,shops:2,entrances:[at(48,92.3),at(70,92.4),at(97,92.5),at(119,92.6)]})),
 // 109В: the arcade and the towers behind it, one pale stone
 V(240,92,{lv:3,kind:4,k:4,sd:.5,wall:SHELL,h:12.2,shape:0,roof:'#77766f',bare:true,entrances:[]}),
 V(150,97,{lv:25,kind:4,k:7,sd:.4,wall:SHELL,h:79.8,shape:0,bare:true}),V(215,125,{lv:20,kind:4,k:7,sd:.4,wall:SHELL,h:64.1,shape:0,bare:true}),V(255,125,{lv:18,kind:4,k:12,sd:.4,wall:SHELL,h:58,shape:0,bare:true}),
 // the pavilion on the car park
 V(335,79,{lv:1,kind:1,k:3,sd:.4,wall:'#b7b1a5',h:5.2,shape:0,roof:'#8e9595',shops:1}),
 // the yards: roofs from the satellite picture
 yard(25,-107,'#b7ab95','#a89f8c'),yard(79,-110,'#aaa294','#7c7d74'),yard(122,-91,'#b4b0a4','#74776f',{sd:.4}),yard(167,-97,'#a9a08f','#6f7269',{sd:.7}),yard(209,-127,'#a4907c','#4f4640',{sd:.3})];
const PORTAL=[250.6,261.8],PB=67.2;
export const build=[
 // the low wing at the east end of 64
 {ring:flat(box(103.6,116.5,-40.9,-21.6)),kind:1,lv:1,h:4.1,k:3,sd:.4,wall:'#a8a59b',shape:0,roof:'#8b8d86',shops:0},
 // the white stair tower of 68
 {ring:flat(box(279.6,283.4,-20,-16.2)),kind:4,lv:1,h:20.6,k:15,sd:.7,wall:'#d6d8d6',shape:0,roof:'#8a8c89'},
 // the porch of 109В
 {ring:flat(box(PORTAL[0],PORTAL[1],PB,75.4)),kind:4,lv:1,h:14.8,k:4,sd:.5,wall:SHELL,shape:0,roof:'#8f8b80',bare:true}];
export const fronts=[door(at(80,-21.5),4),door(at(68,-21.8),66),door(at(43,-22.4),2),
 door(at(110,-21.6),3),door(at(123,-29.4),0),door(at(147,-29.4),7),door(at(168,-29.4),19),
 door(at(236,-17.5),5),door(at(266,-17.8),24),door(at(340,-18.4),5),
 door(at(56,76.5),0),door(at(92,76.6),18),door(at(113,76.7),13),
 door(at(256.2,PB),7)];

// ---------------------------------------------------------------- the ground
const G=(code,P)=>[code,R(P),null,true],sq=(a,b,r=.92)=>G(0,box(a-r,a+r,b-.92,b+.92));
/** trees of the south side: old leaning elms before 60 and 64, clipped round ones and young elms on the car park of 68 [a, b, height, kind] */
const E='elm',O='street',INBAY=[[33.8,-8.9,15.6,O],[46.9,-8.9,17.8,O],[55.6,-8.9,14.2,O],
 [217.2,-8.1,6.1,E],[225,-8.1,6.6,E],[232.8,-8.1,5.8,E],[241.1,-8.1,8.9,E],[256.8,-8.1,6.4,E],[264.1,-8.1,9.8,E],[277.3,-8.1,5.9,E],[287.2,-8.1,6.7,E],[296.4,-8.1,6.2,E],[310.3,-8.1,6.9,E],[319.2,-8.1,6.3,E],[329.1,-8.1,7.1,E],[340.2,-8.1,6.5,E],[347.8,-8.1,7.4,E],
 [215.4,-11.5,9.6,E],[235.2,-11.5,12.4,E],[254.4,-11.5,11.2,E],[275.2,-11.5,13.1,E],[290.3,-11.5,8.4,E],[309.2,-11.5,10.6,E],[326.3,-11.5,7.2,E],[338.2,-11.5,9.4,E]];
const BAYLAMPS=[[245.4,-8.1],[282.1,-8.1],[307.9,-8.1],[337.8,-8.1]];
/** a car park from b0 at the road back to b1, with beds r wide on either side of the trunks and lamps cut into its rear edge down to b */
const comb=(a0,a1,b0,b1,b,X)=>R([[a0,b0],[a1,b0],[a1,b1],...X.slice().sort((p,q)=>q[0]-p[0]).flatMap(([a,r])=>[[a+r,b1],[a+r,b],[a-r,b],[a-r,b1]]),[a0,b1]]),beds=b=>INBAY.filter(p=>p[1]===b).map(p=>[p[0],.9]);
/** cars stand on asphalt before the restaurant and before 68; two rows of them before the arcade */
export const wide=[comb(25,61,-2,-9.8,-8,beds(-8.9)),comb(209.6,351.2,-4,-9,-7.2,[...beds(-8.1),...BAYLAMPS.map(p=>[p[0],.5])]),comb(210.2,350.6,-9,-12.4,-10.6,beds(-11.5)),R([[146,52.6],[341,52.6],[341,66.2],[168,66.2],[162,68.4],[152,74],[146,74]])];
/** green strip: one walk with round bays, not the three of the map */
const WALK=[[22.6,17.6],[146,17.6],[148.4,14.6],[160.4,14.6],[162.6,17.6],[266.4,17.6],[270.4,14.4],[287.6,14.4],[291.4,17.6],[334.6,17.6],[337.6,16.4],[342.6,16.4],[345.4,17.6],[353.4,17.6],[353.4,21.4],[291.4,21.4],[287.6,23.4],[270.4,23.4],[266.4,21.4],[232.4,21.4],[230.6,23.2],[225.4,23.2],[223.6,21.4],[88.2,21.4],[86.4,23.4],[82.4,23.4],[80.6,21.4],[22.6,21.4]];
export const inlay=[
 [0,R(box(22.6,353.4,9.3,17.65))],[0,R(box(22.6,353.4,21.35,30.4))],G(2,WALK),G(0,box(273.6,284.2,17.8,20)),
 // south: paving from the verge to the shops
 G(2,[[34.6,-9.8],[61,-9.8],[62.6,-8],[88.8,-8],[88.2,-21.1],[34.4,-22.4]]),G(2,box(21.2,34.6,-15.4,-9.8)),
 // no ditch on any frame here: grass behind the kerb
 ...[[62.4,88.6],[103.6,147.4],[168,181.6]].map(([p,e])=>G(0,box(p,e,-7.65,-3.8))),
 G(2,box(103,182,-13.4,-7.6)),G(2,box(103.4,116.4,-21.5,-13.4)),G(2,box(116.6,175.4,-29.2,-24.4)),G(2,box(121.4,125,-24.5,-13.3)),G(2,box(145,149,-24.5,-13.3)),G(2,box(166.4,169.6,-24.5,-13.3)),
 G(2,[[210.6,-12.3],[350.4,-12.3],[352,-18.3],[209,-17.1]]),
 ...INBAY.map(([a,b])=>sq(a,b)),...BAYLAMPS.map(([a,b])=>sq(a,b,.52)),
 // north: the red walk to 109А and the paving before its shops, the forecourt of the arcade
 [2,R(box(89.8,94.4,49.6,72)),[150,104,90,255],true],G(2,box(34.4,131,71.4,76.3)),G(2,box(168,300,66.1,73.9))];
export const clear=[R(box(20.4,352.6,-19.4,-3.4)),R(box(20.4,354,8.6,31)),R(box(117,176,-29,-19)),R(box(140,343,51,73.8)),R(box(12,34.6,-35,-10)),R(box(89,95.4,50,76)),R(box(30,131,70.6,76.4))];

// ---------------------------------------------------------------- what grows and stands
const SIDE=[[63.9,-6.1,17.4,O],[70.7,-5.9,18.8,O],[75.4,-6.4,3.4,E],[79.3,-6.2,16.2,O],[86.1,-6,18.1,O],[66.6,-13.2,13.4,E],[82.7,-13.8,12.2,E],
 [106.8,-6.1,17.2,O],[113.9,-6.3,18.6,O],[119.2,-6,15.4,O],[127.4,-6.4,17.9,O],[134.1,-6.1,16.6,O],[143.2,-6.2,18.2,O],[168.4,-6.2,16.9,O],[174.6,-6.4,18.4,O],[181.8,-6.3,15.1,O],[199.4,-6.8,14.6,E],[203.4,-7.4,16.2,O],
 [109.8,-14.8,14.8,O],[129.2,-15.6,16.1,O],[137.6,-14.9,13.2,E],[153.4,-15.8,17.3,O],[161.2,-15.1,14.4,O],[173.2,-15.7,15.7,O],
 [131.4,-20.6,12.6,E],[139.6,-21.2,10.8,E],[156.8,-20.9,13.4,E],[162.2,-21.4,8.8,E],[172.8,-20.4,11.6,E],[119,-18.6,2,4],[128,-18.8,1.6,4],[135.4,-18.4,1.9,4],[152,-19,2.1,4],[160.6,-18.2,1.5,4]];
/** rows of the green strip: gaps, other heights, no equal step; where the walk widens nothing grows */
const TONE=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)},GREEN=[];
[[11.6,24.4,6.9,15.6],[15.9,27.6,8.6,13.8],[23.9,25.8,9.2,13.2],[28.2,29.2,7.6,15.2]].forEach(([b,a0,step,h],r)=>{for(let a=a0,i=0;a<352;a+=step*(.72+.62*TONE(i,r)),i++){const q=b+(TONE(i,r+4)-.5)*.9,big=TONE(i,r+8);
 if(TONE(i,r+12)<.09||q>14&&q<24.4&&[[79.4,89.4],[145.6,162.8],[222.6,233.4],[265.4,292.4],[334,346]].some(([p,e])=>a>p&&a<e))continue;GREEN.push([+a.toFixed(1),+q.toFixed(2),+(h*(big<.14?.52:.86+.34*big)).toFixed(1),TONE(i,r+16)<.12?'oak':r%2?E:O])}});
const LOT=[[150.6,51.6,9.4,E],[160.2,51.2,12.8,E],[213.4,51.3,13.6,E],[222.2,51.8,8.2,E],[231.6,51.2,14.4,O],[243.4,51.6,12.2,E],[252.8,51.3,15.1,O],[264.4,51.7,10.6,E],[277.6,51.2,13.8,E],[289,50.9,14.6,O],[322.6,51.4,6.2,3],[333.4,51.2,7.4,3]];
export const trees=[...INBAY,...SIDE,...GREEN,...LOT].map(([a,b,...o])=>[...at(a,b),...o]);
export const lamps=[...[[84.4,-5.6],[146.6,-5.6],[171.4,-5.6],[206.4,-6],...BAYLAMPS].map(([a,b])=>streetLamp(at(a,b),TO_N)),...[[48.2,9.8],[112.5,9.3],[179.4,9.2],[247,8.9],[310.9,8.8]].map(([a,b])=>streetLamp(at(a,b),TO_S)),...[[67.9,30.7],[131.9,30.3],[190.6,30.7],[243.7,30.9],[301.4,30.9]].map(([a,b])=>streetLamp(at(a,b),TO_N)),
 ...[[56,22.4],[104.6,22.3],[262.6,22.5],[319.8,22.4]].map(([a,b])=>streetLamp(at(a,b),TO_S,0))];
export const things=[bench(at(150.6,15.6),NORTH),bench(at(157.8,15.5),NORTH),bin(at(154.3,15.4),NORTH),bench(at(272.2,21.9),SOUTH),bench(at(279.4,22.3),SOUTH),bench(at(286,22),SOUTH),bin(at(282.8,22.4),SOUTH),bench(at(115.2,16.9),NORTH),bin(at(112.4,16.8),NORTH),bench(at(228,22.4),SOUTH),bench(at(339.9,17.1),NORTH),bench(at(73,51.2),SOUTH),
 bench(at(141.4,-8.6),NORTH),bin(at(182.4,-8.4),NORTH),bin(at(91.4,-9.4),NORTH),bin(at(352.2,-14),NORTH),
 ...[103.4,105.6,107.8].map(a=>[...at(a,-8.3),NORTH,'rack']),[...at(232.4,70.2),SOUTH,'terrace'],[...at(241.6,70.4),SOUTH,'terrace'],[...at(269.4,70.2),SOUTH,'terrace']];
export const boards=[board(at(355.6,-14.8),WEST,3,2)],masts=[[...at(22.6,-6.8),EAST,8],[...at(351.8,46.4),WEST,8]];
export const fences=[fence(R([[36.2,-16.4],[39.8,-16.5]]),0,.9),fence(R([[45.6,-16.7],[51,-16.8]]),0,.9)];
export const wires=[{P:[205,236,267,298,329,350].flatMap(a=>at(a,1.4)),w:7.6,trolley:true}];
const lean=(a,b,g,t=0)=>{const c=Math.cos(t),s=Math.sin(t);return[...at(a,b),+(N[0]*c*g+U[0]*s).toFixed(3),+(N[1]*c*g+U[1]*s).toFixed(3)]};
export const cars=[...[[28.4,-1],[31,-1],[37,1],[40,-1],[43.2,-1],[50.4,-1],[53,1],[58.8,-1]].map(([a,g])=>lean(a,-7,g,.12)),
 ...[213.2,220,222.6,228.8,237.4,247.6,250.6,259.6,270.2,273,285.1,293,299.6,302.4,305,313.2,316,323,332,335.6,343.4].map((a,i)=>lean(a,-9.2,i%4===1?1:-1,.18)),
 ...[149,152,157.8,163.4,214.8,217.6,223.4,226.2,234.8,237.6,246,254.8,257.6,266.2,269,275,283.4,289.2,315,320.6,326.4,329.2].map((a,i)=>lean(a,55.2,i%5===2?-1:1)),
 ...[150.4,156,183.2,186,191.8,212,220.6,229.2,238,240.8,249.4,263.8,272.4,278.2,287,316.4].map((a,i)=>lean(a,63.4,i%3?-1:1))];
// the bus lane: a solid line beside the broken one of the map
const {line,patch,crack}=roadPaint(at),MID=[[15,2.95],[50,2.5],[90,2],[170,1.75],[200,1.45],[300,1.2],[352,1.1]],mid=a=>{let i=0;while(i<MID.length-2&&MID[i+1][0]<a)i++;const[p,q]=[MID[i],MID[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const solid=(a0,a1)=>{const o=[],n=Math.round((a1-a0)/8);for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;o.push(line([p,mid(p)-3.05],[q,mid(q)-3.05],.13))}return o};
export const marks=[...patch(68,4.4,6,1.8,.36),...patch(133,-3.2,5,1.6,.34),...patch(226,5.6,7,2,.38),...patch(289,-.6,4.4,1.5,.32),...patch(118,36.4,6,1.8,.35),...patch(262,40.2,5.4,1.7,.33),...crack([[166,3.8],[171,4.4],[177,3.9]]),...solid(27,88),...solid(103,178),...solid(202,350)];

// ---------------------------------------------------------------- the picture
const BLACK=[.018,.017,.017],GOLD=C('#c79a3c'),WHITE=C('#d9d8d2'),NIGHT=C('#20262b'),STONE=C(SHELL),TRIM=C('#ded7c8'),BRICK=C('#86513f'),WINE=C('#7a1f2b'),TURQ=C('#2f9aa0'),SMOKE=[.055,.065,.075];
const south=(a,b,a0,b0,a1,b1)=>[...at(a,b),...at(a0,b0),...at(a1,b1)],WALL={
 h60:south(60,-28,33.9,-22.7,87.6,-21.3),cafe:south(27,-24,20.9,-15.8,33.7,-15.4),cafeE:[...at(27,-24),...at(21.4,-33.4),...at(20.9,-15.8)],h64:south(146,-35,116.7,-29.3,175.6,-29.5),h68:south(230,-26,207.7,-17.2,354.2,-18.5),
 mall:[...at(240,92),...at(295,74),...at(174,74)],porch:[...at(256,72),...at(PORTAL[1],PB),...at(PORTAL[0],PB)]};
/** 60 and the restaurant: black bands with gold lines, a terrace under a grey cover, a white board on blue posts, dark panels at the west end */
function sixty(kit,wall){
 const{S}=kit;for(const k of['cafe','cafeE']){const W=wall(k);if(!W)continue;const L=W.L,n=k==='cafe'?4:6;W.B(S.met,L/2,3.95,.14,L+.3,1.25,.28,BLACK);for(const h of[3.42,4.5])W.B(S.met,L/2,h,.3,L+.32,.06,.04,GOLD);
  for(let i=0;i<n;i++){showcase(kit,W,L*(i+.5)/n,L/n-.45,{bottom:.55,top:3.1,depth:.1,color:SMOKE});W.B(S.trim,L*(i+.5)/n,.25,.08,L/n-.3,.5,.16,C('#4a3a30'))}}
 const W=wall('h60');if(!W)return;const u=a=>a-33.9;
 W.B(S.met,u(43),4.05,.2,17.6,1.1,.4,BLACK);W.B(S.met,u(43),3.55,.42,17.6,.06,.05,GOLD);sign(kit,W,u(43),6,4.05,{text:'РЕСТОРАН',color:BLACK,height:.8,offset:.34});shopSigns(kit,()=>W,[['a',u(35),u(51.6),3.4,-4.4,C('#b9b7ae')]]);
 for(const a of[37.4,48.6])showcase(kit,W,u(a),4.2,{bottom:.6,top:3,depth:.12,color:SMOKE});
 W.B(S.met,u(59),4.15,.35,7.4,1.5,.7,WHITE);for(const a of[55.8,62.2])W.B(S.met,u(a),1.6,.3,.28,3.3,.28,C('#24408c'));for(const a of[57.6,60.6])showcase(kit,W,u(a),2.4,{bottom:.5,top:2.9,depth:.12});
 W.B(S.met,u(75),3.75,.1,23.4,1.1,.2,NIGHT);W.B(S.met,u(75),.3,.07,23.4,.6,.14,NIGHT);for(const a of[72.2,83.7,86])showcase(kit,W,u(a),2.3,{bottom:.6,top:3.1,depth:.14});for(const a of[65,70.7,77.85,82.4,87.2])W.B(S.met,u(a),1.7,.1,.5,3.2,.2,NIGHT);
}
/** 64: a glazed row of shops under a flat cover, red and orange boards at its east end, engine rooms of the lifts on the roof */
function sixtyfour(kit,wall){
 const W=wall('h64'),{S}=kit;if(!W)return;const u=a=>a-116.7;
 shopSigns(kit,()=>W,[['a',u(128.4),u(174.6),3.55,-2.3,C('#c9c7be')]]);
 for(const[a,w,trade]of[[131.4,4.4,'clothes'],[136.8,4.4,'food'],[141.4,3,'food'],[152.4,4.4,'food'],[157.4,4,'showcase'],[162.4,4,'office'],[172.6,3,'office']])displayWindow(kit,W,u(a),w,{trade,bottom:.55,top:2.9});
 for(const[a,w,c]of[[119.2,4,C('#a8231f')],[127,3.6,C('#cf5a1c')]]){W.B(S.met,u(a),3.75,.14,w,.8,.28,c);displayWindow(kit,W,u(a),w-.6,{trade:'food',bottom:.55,top:2.9})}
 sign(kit,W,u(147),5.6,3.95,{text:'СУПЕРМАРКЕТ',height:.75,offset:2.4});
 for(const a of[119.4,137.6,157]){W.B(S.trim,u(a),28.9,-4.2,5,2.7,4,C('#8d8a82'));W.B(S.met,u(a),30.3,-4.2,5.4,.14,4.4,C('#6b6d68'))}
}
/** 68: joints of the white sheets, a foot of brick, coloured boards over the shops, the canopy with a round front */
function sixtyeight(kit,wall){
 const W=wall('h68'),{S}=kit;if(!W)return;const u=a=>a-207.7,L=W.L,JOINT=C('#a4a8a8');
 W.B(S.trim,L/2,.42,.06,L,.95,.12,BRICK);W.B(S.met,L/2,17.15,.1,L+.2,.3,.24,C('#b9bdbc'));for(const h of[5.1,9.1,13.1])W.B(S.met,L/2,h,.03,L,.05,.05,JOINT);
 for(const[a,w,c,text]of[[236,8,C('#2f9a3c'),'БАНК'],[261,5.4,C('#d3a11c'),null],[267.4,5,C('#2c8a4a'),'Телефоны • Ремонт'],[250.6,9.4,C('#8d9396'),null],[339.4,12.6,WINE,'БАНК']]){W.B(S.met,u(a),4.25,.16,w,.95,.32,c);if(text)sign(kit,W,u(a),4.4,4.25,{text,color:c,height:.8,offset:.24,depth:.2})}
 for(const[a,w,trade]of[[231,3.6,'office'],[241,3.4,'office'],[246,3.8,'showcase'],[255,3.4,'clothes'],[261,4.4,'clinic'],[271.4,3.4,'salon']])displayWindow(kit,W,u(a),w,{trade,bottom:1.05,top:3.4});
 // turquoise frames at the west end
 for(const a of[335.2,344.8,349.6]){showcase(kit,W,u(a),3.6,{bottom:1,top:3.5,depth:.12,color:[.05,.1,.115]});for(const h of[1,3.5])W.B(S.met,u(a),h,.16,3.8,.14,.1,TURQ);for(const e of[-1.85,-.62,.62,1.85])W.B(S.met,u(a)+e,2.25,.16,.12,2.5,.1,TURQ)}
 // the main entrance: two posts and a cover bent like a bow
 {const x=u(287),n=8,p=(i,o,d=0)=>{const t=Math.PI*i/n;return W.at(x-Math.cos(t)*2.4,3.3+Math.sin(t)*1.15+d,o)},{quad}=tools(kit);for(let i=0;i<n;i++){const t=Math.PI*(i+.5)/n,k=[-Math.cos(t)*W.nz,Math.sin(t),Math.cos(t)*W.nx];quad(S.met,p(i,.05),p(i+1,.05),p(i+1,2.4),p(i,2.4),k,C('#7b8286'));quad(S.met,p(i,.05,-.1),p(i+1,.05,-.1),p(i+1,2.4,-.1),p(i,2.4,-.1),k.map(v=>-v),C('#4d5356'));quad(S.met,p(i,2.4,-.1),p(i+1,2.4,-.1),p(i+1,2.4),p(i,2.4),[W.nx,0,W.nz],C('#5f666a'))}
  for(const g of[-1,1])W.B(S.met,x+g*2.3,1.65,2.25,.14,3.3,.14,C('#5f666a'))}
}
/** 109В: arches between piers of pale stone, a pylon, the porch with the great arch */
function arcade(kit,wall){
 const{S}=kit,W=wall('mall');if(W){const L=W.L,u=a=>295-a,F=outer(W,.7);
  W.B(S.trim,L/2,11.7,.45,L+.4,1.1,.9,STONE);W.B(S.trim,L/2,12.35,.55,L+.8,.3,1.2,TRIM);W.B(S.trim,L/2,.3,.1,L,.7,.2,C('#8f877a'));
  const BAYS=[290.2,280.6,267.6,242.3,234.7,227.1,213,203.6,194,184.6],DOORS=[280.6,267.6,242.3,227.1]/* the shops of the map */;
  for(const a of BAYS){const d=DOORS.includes(a);archWindow(kit,W,u(a),d?3.7:.8,6.4,3.1,{band:.5,bars:4,stone:TRIM,sill:false});W.B(S.trim,u(a),10.4,.12,7.6,.22,.24,TRIM)}
  for(const a of[294.4,285.4,274,249.4,238.5,230.9,219.6,208.2,198.8,189.4,180]){F.B(S.trim,u(a),5.55,-.32,1.3,11.1,.76,STONE);F.B(S.trim,u(a),6.5,-.26,1.6,.35,.9,TRIM);F.B(S.trim,u(a),.45,-.26,1.6,.9,.9,C('#9a9284'))}
  // the pylon with a panel
  for(const[a,c]of[[219.6,C('#274a86')]]){F.B(S.trim,u(a),7,-.1,3.6,14,1.2,STONE);F.B(S.trim,u(a),14.1,-.1,4.3,.4,1.8,TRIM);F.B(S.met,u(a),11.3,.56,2.7,2.7,.12,c);F.B(S.trim,u(a),6,.52,1.9,5.6,.1,TRIM)}
  wallText(kit,outer(W,.9),'МАГАЗИН',u(276),11.75,.85,C('#b3262a'));wallText(kit,outer(W,.9),'СУПЕРМАРКЕТ',u(238),11.75,.95,C('#b3262a'))}
 const P=wall('porch');if(P){const m=P.L/2;archWindow(kit,P,m,3.9,7.4,3.6,{band:.75,bars:4,stone:TRIM,sill:false});for(const g of[-1,1]){P.B(S.trim,m+g*(m-.6),6.3,.22,1.3,12.6,.44,STONE);P.B(S.trim,m+g*(m-.6),7.4,.3,1.6,.35,.7,TRIM)}
  P.B(S.trim,m,13,.3,P.L+.6,.4,.6,TRIM);P.B(S.trim,m,14.7,.45,P.L+1.2,.5,1,TRIM);P.B(S.trim,m,.4,.1,P.L,.9,.2,C('#8f877a'))}
}
export function draw(kit){
 const{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);sixty(kit,wall);sixtyfour(kit,wall);sixtyeight(kit,wall);arcade(kit,wall);
 lightPoster(place(177.8,-7.2));lightPoster(place(354.6,-8.4),{color:C('#a8322c'),word:'ТЕАТР'});
 roadSign(place(62.6,-5.9),{kind:'parking',g:1});roadSign(place(311,-7.6),{kind:'parking',g:1});roadSign(place(101.8,-5.9),{g:1});
}
