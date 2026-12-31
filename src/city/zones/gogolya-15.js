// Zone nomad: Gogol street from Aitiev west to Auezov, both sides, 185 m, ending in a T-junction at Auezov. Outlines, addresses, storeys, kerbs and drives: OpenStreetMap (December 2026).
// Looks from photographs that were only looked at: KartaView drive 6198809 of 7 October 2022 (eastward along the whole piece), Wikimedia Commons photographs of the Auezov crossing of June 2025 and the Aitiev view of February 2025, and Esri World Imagery for roofs, fences, parking rows and the corner.
// The block is a factory territory on the north side (walls, clipped trees, pale halls, a long single-storey yellow building with a crenellated parapet and a white corner building with a painted side wall) and a tree belt with a warehouse and yard behind a fence on the south side.
// On no picture: the yard sides of the halls, the north wall near Aitiev, the exact murals and the insides of the yards; they are kept plain. The painted wall is shown by plain colour fields, not a copy.
// a = metres west of the middle of Aitiev, c = metres north of the chord to the middle of Auezov: at(a, c). Traffic goes east in three lanes, buses come against it along the north kerb. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {fence,streetLamp,walls,streetObjects,roadSign,signalPost,roadPaint} from './street-kit.js';
const L=Math.hypot(183,25),A=[-3989,213],U=[-183/L,25/L],N=[-U[1],U[0]],NORTH=0,EAST=90;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),flat=(...P)=>ring(...P).flat();
const h01=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
const plain={shops:0,balconies:false,bare:true};
/** heights: the north halls 8.4, the long yellow hall 6.2, the painted corner hall 6.0, the south warehouse 8.4, 210 8.0, the south yard house 7.6 */
export const houses=[
 [...at(102,18),{lv:1,kind:4,k:15,sd:.31,h:6.2,wall:'#d8cba4',shape:2,roof:'#7d888a',plinth:C('#6f6a5e'),...plain}],
 [...at(34.7,40),{lv:2,kind:4,k:15,sd:.3,h:8.4,wall:'#d3ccb6',shape:2,roof:'#8d9b9e',plinth:C('#777165'),...plain}],
 [...at(155,30),{lv:1,kind:4,k:15,sd:.33,h:6,wall:'#d8d4c8',shape:0,roof:'#8b979a',plinth:C('#6e6a61'),...plain}],
 [...at(100,52),{lv:2,kind:4,k:15,sd:.3,h:8.4,wall:'#cfc9ba',shape:2,roof:'#87959a',plinth:C('#726e64'),...plain}],
 [...at(89,85),{lv:2,kind:4,k:15,sd:.3,h:8.2,wall:'#c6c2b6',shape:2,roof:'#8d9a9e',plinth:C('#706c63'),...plain}],
 [...at(30,-28),{lv:1,kind:7,k:15,sd:.32,h:8.4,wall:'#c9c5b9',shape:2,roof:'#8b999c',plinth:C('#746f64'),...plain}],
 [...at(105,-40),{lv:2,kind:4,k:15,sd:.34,h:8,wall:'#c9c5b9',shape:2,roof:'#8fa1a4',plinth:C('#726f66'),...plain}],
 [...at(142,-32),{lv:2,kind:4,k:15,sd:.35,h:7.6,wall:'#c6bfb0',shape:0,roof:'#82796d',plinth:C('#726c60'),...plain}],
 [...at(25,-80),{lv:1,kind:7,k:15,sd:.3,h:8,wall:'#c5c2b8',shape:2,roof:'#8a989b',plinth:C('#706d65'),...plain}],
 [...at(90,-88),{lv:1,kind:7,k:15,sd:.3,h:8.2,wall:'#c8c5ba',shape:2,roof:'#8a989b',plinth:C('#706d65'),...plain}]
];
/** the white roof near Aitiev and the small sage-green gatehouse at the south drive */
export const build=[
 {ring:flat([4,19],[17,19],[17,25],[4,25]),kind:4,lv:1,k:15,sd:.35,h:5.4,wall:'#cfcdc4',shape:0,roof:'#98a4a6',plinth:C('#79766e'),...plain},
 {ring:flat([60,-12.4],[68,-12.4],[68,-15.8],[60,-15.8]),kind:4,lv:1,k:8,sd:.45,h:3.9,wall:'#b9c2a6',shape:2,roof:'#7c8082',plinth:C('#868678'),...plain}
];

// ---------------------------------------------------------------- the ground
export const noPaint=[[-4170,200,-3991,255]];
/** a map tree stands under the roof of the south yard house */
export const clear=[ring([143.5,-17.2],[148,-17.2],[148,-21.5],[143.5,-21.5])];

// ---------------------------------------------------------------- what stands on it
const E='elm',K='oak',O='street',BIR='birch',P='pine';
const TREES=[
 // north, Aitiev to the long yellow hall: the map knows only a few of the trees of this row
 [5.5,8.5,15,K],[12,8.8,12.5,O],[19.5,8.4,16.5,E],[27,9,13.5,K],[35,8.6,17,O],[53.5,8.7,14,E],
 // behind the bus stop and along the pale hall
 [88.5,8.6,15,E],[91.5,8.9,16.5,K],[124,13.2,11,2],
 // the corner near Auezov: tall trees around the painted hall
 [140.5,13.5,9,BIR],[146,13.8,10,BIR],[163.5,9,14,E],[171,18,15,K],[172,21,13,E],[176,22,12,2],
 // south, from the Aitiev corner and the warehouse apron behind the tree belt
 [7.5,-8.6,13,E],[12.5,-8.4,11,BIR],[22,-15.2,14,K],[33,-15.5,16,E],[54,-15.6,14,K],
 [86,-13,12,BIR],[96,-12.5,14,E],[104,-16.5,17,K],[113,-14,13,E],[121,-15.5,15,K],[128,-12.8,11,BIR],
 [133,-14.5,16,E],[139,-16.5,18,K],[147,-14,12,BIR],[153,-15.5,15,E],[159,-13.5,11,E],
 [167,-14,15,K],[168,-15.5,14,K]
];
// rounded clipped shrubs in front of the walls (tree kind 4), irregular and with gaps
const BUSH=[
 [45.5,15.2,1.6],[47.8,16,2.2],[52.5,15.8,1.4],[56,17.2,2.4],[60.5,15.4,1.7],[64.5,16.8,2.8],[68,15.2,1.5],
 [71,14.2,1.4],[76,14.6,1.8],[82.5,14.3,1.2],[88.5,14.8,1.9],[95,14.2,1.3],[101.5,14.6,1.6],[108,14.4,1.2],
 [114,14.8,1.8],[119.5,14.3,1.4],[123,14.6,1.6],[126.5,14.2,1.3],[130,14.5,1.9],
 [136.5,14,1.5],
 [143.5,14.2,1.5],[147.5,14.5,1.9],[152,14.2,1.4],[156.5,14.6,1.7],[161,14.3,1.5],[165,14.6,1.9],[167,13.8,1.3],
 [77,-12,1.3],[80,-14.5,1.8],[83.5,-16.5,1.5],[87,-15.8,2],[89.5,-13,1.4],[93.5,-14.2,1.7],[98,-13.5,1.5],
 [102,-14.8,1.9],[106.5,-12.6,1.3],[109.5,-13.2,1.6],[114.5,-15.8,1.8],[119,-14.6,1.4],[123.5,-13,1.7],
 [127,-14.9,1.5],[131.5,-12.9,1.6],[135.5,-14.2,1.8],[140,-13.4,1.4],[144,-15.6,1.7],[148,-13,1.5],
 [152.5,-14.4,1.9],[156,-12.4,1.3],[161,-13.8,1.6],[164.5,-12,1.4]
].map(t=>[...t,4]);
export const trees=[...TREES,...BUSH].map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[
 streetLamp(at(55,7.4),1.44),streetLamp(at(87.5,7.4),1.44),
 streetLamp(at(126.5,-7.3),4.58)
];
export const fences=[
 fence(ring([0.6,15],[47,15]),1,1.8),
 fence(ring([51.8,15],[132,15]),1,1.8),
 fence(ring([132,15],[134.6,15]),1,1.7),
 fence(ring([134.6,15],[139.2,15]),4,1.9),
 fence(ring([139.2,15],[142,15]),1,1.7),
 fence(ring([142,15],[167,15]),1,.8),
 fence(ring([128.5,-20.3],[158.5,-20.3]),1,1.8)
];
/** parked cars along the south kerb, irregular gaps, and off-street on the warehouse apron; noses east */
const car=(a,c,t=0)=>[...at(a,c),+(-U[0]-N[0]*t).toFixed(4),+(-U[1]-N[1]*t).toFixed(4)];
export const cars=[
 ...[6.5,12.2,17.9,23.6,29.3,35,40.7,46.4,52.1,64.6,69.2,77.6,83.2,88.8,94.4,100,105.7,111.4,117,122.6,128.2,133.8,139.4,145,150.6,156.2,161.8,166.4].map((a,i)=>car(a,-5.55+.06*Math.sin(a*2.3),.02*Math.sin(i*4))),
 ...[8.5,13.5,19.5,25,30.5,35.8].map((a,i)=>[...car(a,-12.6+.1*Math.sin(a),.04*Math.sin(i*2)),.13])
];
export const wires=[{P:[...at(1.5,.35),...at(182.5,.35)],w:9.6,trolley:true}];
const {line:paint,patch,crack}=roadPaint(at),run=(a0,a1,c,on,off,w)=>{const o=[];for(let a=a0;a<a1-.3;a+=on+off)o.push(paint([a,c],[Math.min(a1,a+on),c],w));return o};
export const marks=[
 ...[[12,-1.2,4.2,1.3,.33],[28,2.6,5.6,1.2,.36],[47,-3,3.2,1.6,.3],[69,.6,6.2,1.1,.38],[90,3.2,3.8,1.5,.32],[112,-2.4,4.6,1.5,.35],[134,1.2,5,1.3,.33],[152,-3.2,3.4,1.7,.36],[168,2.4,4.2,1.2,.31]].flatMap(p=>patch(...p)),
 ...[[[16,6.2],[23,6.5],[31,6.1]],[[40,-.8],[46,-.3],[51,-1]],[[63,5.8],[63.5,2],[62.9,-2.4],[63.2,-5]],[[84,-.6],[91,-.2],[97,-.8]],[[116,4],[123,4.4],[130,3.9]],[[139,4],[139.5,.4],[139,-4]],[[151,-2.6],[158,-2.2],[165,-2.8]]].flatMap(crack),
 // bus lane line along the north side, broken at the crossing and at the corner zebra
 ...run(2,55.5,4.85,9.6,0,.15),...run(62,165.5,4.85,9.6,0,.15),
 // lane dividers
 ...[1.65,-1.55].flatMap(c=>[...run(5,54.5,c,2.6,4.4,.13),...run(62.5,166,c,2.6,4.4,.13)]),
 // edge of the kerb parking lane
 ...run(6,54,-4.65,.7,1.3,.11),...run(63,166,-4.65,.7,1.3,.11)
];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={
 f121:on([102,17.6],[132.1,16.5],[69.4,15.8]),
 f115:on([155,30],[168.2,17.1],[142.1,17]),
 w115:on([155,30],[168.1,45],[168.1,17.1]),
 w120:on([35,30],[44.9,15.3],[24.7,15.2]),
 wGuard:on([64,-14.4],[60,-12.4],[68,-12.4]),
 wGuardW:on([64,-14.4],[68,-12.4],[68,-15.8])
};
const NIGHT=[.03,.036,.042],WHITE=[.66,.65,.61],DARK=[.05,.052,.058],STEEL=[.3,.31,.32],SHADE=[.5,.08,.02];
export function draw(kit){
 const {wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 hall121(kit,wall('f121'));hall115(kit,wall('f115'),wall('w115'));hall120(kit,wall('w120'));guard(kit,wall('wGuard'),wall('wGuardW'));street(kit,place);
}
/** the long single-storey yellow hall of the factory (a 69-132): plinth, plaster with stains, high small windows, one dark door, a band under a crenellated parapet */
function hall121(kit,W){
 if(!W)return;const S=kit.S,YEL=C('#d7c8a0'),LIGHT=C('#e6dcc0'),PLINTH=C('#6d6a61'),STAIN=C('#bfb08a');
 W.B(S.trim,W.L/2,3.3,.03,W.L,4.6,.08,YEL);
 W.B(S.trim,W.L/2,.48,.07,W.L+.08,1.05,.16,PLINTH);
 W.B(S.trim,W.L/2,5.36,.1,W.L+.12,.2,.22,LIGHT);
 W.B(S.trim,W.L/2,6.0,.12,W.L+.2,.42,.3,LIGHT);
 for(let u=.45;u<W.L-.3;u+=.95)W.B(S.trim,u,5.55,.11,.44,.26,.1,STAIN);
 for(const u of[8,17.5,26.5,35.5,45,53.5])W.B(S.trim,u,3.25,.075,.18,4.4,.1,LIGHT.map(v=>v*.97));
 for(const u of[3,22.5,58.5])W.B(S.met,u,2.9,.125,.12,3.9,.1,C('#5c5c58'));
 for(let k=0;k<16;k++){const u=1.4+k*3.85+h01(k,5);if(Math.abs(u-6.5)<1||Math.abs(u-57)<1.2)continue;const l=.5+1.1*h01(k,6);W.B(S.trim,u,5.0-l/2,.072,.16+.28*h01(k,7),l,.02,STAIN)}
 for(const u of[14,25,36,47]){W.B(S.trim,u,3.55,.075,1.25,1.15,.08,C('#6f6a5c'));W.B(S.gl,u,3.55,.11,1.05,.95,.06,NIGHT)}
 for(const [u,w] of [[6.5,1.5],[57,1.3]]){W.B(S.trim,u,1.32,.08,w+.22,2.7,.12,C('#6f6a5c'));W.B(S.met,u,1.26,.13,w,2.5,.1,C('#454a48'))}
}
/** the painted corner hall at Auezov (a 142-168): white plaster, dark plinth, dark brown eave, plain colour fields on the west wall where the picture was seen; the south wall is quiet */
function hall115(kit,W,Ww){
 const S=kit.S,CREAM=C('#d9d4c7'),PLINTH=C('#6c6961'),EAVE=C('#6a493b'),STAIN=C('#c4c0b4');
 if(W){
  W.B(S.trim,W.L/2,3.22,.03,W.L,4.65,.08,CREAM);
  W.B(S.trim,W.L/2,.45,.07,W.L+.08,1,.16,PLINTH);
  W.B(S.trim,W.L/2,5.4,.09,W.L+.1,.18,.2,CREAM.map(v=>v*.94));
  W.B(S.trim,W.L/2,5.76,.11,W.L+.2,.44,.28,EAVE);
  for(const u of[3.2,W.L-3.2])W.B(S.met,u,2.9,.13,.11,3.9,.1,C('#5c5c58'));
  for(let k=0;k<7;k++){const u=1.8+k*3.4+h01(k,2),l=.5+.9*h01(k,4);W.B(S.trim,u,5.0-l/2,.072,.15+.25*h01(k,5),l,.02,STAIN)}
  for(const [u,w] of [[4.2,1.3],[13,1.1],[21.2,1.3]]){W.B(S.trim,u,1.35,.08,w+.2,2.65,.12,C('#55534d'));W.B(S.met,u,1.3,.13,w,2.45,.1,C('#3f4644'))}
  for(const u of[9,17.5]){W.B(S.trim,u,3.9,.075,1.15,.95,.08,C('#6f6c62'));W.B(S.gl,u,3.9,.11,.95,.75,.06,NIGHT)}
 }
 if(Ww){
  Ww.B(S.trim,Ww.L/2,3.22,.03,Ww.L,4.65,.08,CREAM);
  Ww.B(S.trim,Ww.L/2,.45,.07,Ww.L+.08,1,.16,PLINTH);
  Ww.B(S.trim,Ww.L/2,5.76,.11,Ww.L+.2,.44,.28,EAVE);
  const e=Ww.L;
  // broad colour fields after the painted wall: rust, charcoal, teal, pale grey. Not a copy of the picture.
  Ww.B(S.trim,e-7.5,3.2,.065,5,3.3,.02,C('#b5572d'));
  Ww.B(S.trim,e-11.2,2.4,.065,3.2,2.1,.02,C('#b5572d'));
  Ww.B(S.trim,e-12.5,3.55,.067,2.6,2.5,.02,C('#36332f'));
  Ww.B(S.trim,e-5.2,1.7,.067,2.2,1.5,.02,C('#36332f'));
  Ww.B(S.trim,e-9,4.3,.069,2.7,1.2,.02,C('#3f7f79'));
  Ww.B(S.trim,e-14.6,1.65,.067,2.3,1,.02,C('#3f7f79'));
  Ww.B(S.trim,e-4,4.65,.069,1.7,.95,.02,C('#c7c4b8'));
 }
}
/** the pale cream two-storey hall near Aitiev (a 25-45): mostly seen over the wall and trees */
function hall120(kit,W){
 if(!W)return;const S=kit.S,CREAM=C('#d2ccb8'),PLINTH=C('#756f64');
 W.B(S.trim,W.L/2,4.0,.03,W.L,8.0,.08,CREAM);
 W.B(S.trim,W.L/2,.55,.07,W.L+.06,1.15,.16,PLINTH);
 W.B(S.trim,W.L/2,7.72,.08,W.L+.1,.2,.18,CREAM.map(v=>v*.9));
 for(const y of[2.35,5.55])for(let i=0;i<4;i++){const u=2.6+i*4.9;W.B(S.trim,u,y,.075,1.5,1.5,.08,C('#6e6a5e'));W.B(S.gl,u,y,.11,1.3,1.3,.06,NIGHT)}
 for(const u of[1.4,6.2,11.2,16.2,W.L-1.4])W.B(S.trim,u,4.0,.075,.16,7.4,.09,CREAM.map(v=>v*.95));
}
/** the sage-green single-storey gatehouse at the south drive (a 60-68): plinth, white-framed window, dark door */
function guard(kit,W,Ww){
 const S=kit.S,SAGE=C('#b9c2a6'),PLINTH=C('#868678'),EAVE=C('#6d7270'),FRAME=C('#dedbd2');
 if(W){
  W.B(S.trim,W.L/2,2.05,.03,W.L,3.5,.08,SAGE);
  W.B(S.trim,W.L/2,.38,.07,W.L+.06,.8,.14,PLINTH);
  W.B(S.trim,W.L/2,3.72,.09,W.L+.1,.3,.22,EAVE);
  const win=2.3,door=5.7;
  W.B(S.trim,win,1.85,.08,1.66,1.5,.1,FRAME);W.B(S.gl,win,1.85,.14,1.42,1.26,.06,NIGHT);W.B(S.trim,win,1.85,.19,.06,1.3,.04,FRAME);
  W.B(S.trim,door,1.28,.085,1.32,2.52,.11,FRAME.map(v=>v*.82));W.B(S.met,door,1.22,.14,1.12,2.36,.08,C('#4e5553'));
 }
 if(Ww){
  Ww.B(S.trim,Ww.L/2,2.05,.03,Ww.L,3.5,.08,SAGE);
  Ww.B(S.trim,Ww.L/2,.38,.07,Ww.L+.06,.8,.14,PLINTH);
  Ww.B(S.trim,Ww.L/2,3.72,.09,Ww.L+.1,.3,.22,EAVE);
  Ww.B(S.trim,Ww.L/2,1.85,.08,1.04,1.26,.1,FRAME);Ww.B(S.gl,Ww.L/2,1.85,.14,.86,1.04,.06,NIGHT);
 }
}
/** signs, lights, crossing posts */
function street(kit,place){
 const foot=C('#d9a51c');
 // the marked crossing at a 58.5 and the corner crossing at Auezov
 roadSign(place(56.6,9.4),{h:2.6,w:.72,g:-1});
 roadSign(place(60.2,-8.8),{h:2.6,w:.72,g:1});
 roadSign(place(168.6,9.5),{h:2.6,w:.72,g:-1});
 roadSign(place(172.2,-8.4),{h:2.6,w:.72,g:1});
 // parking at the south kerb and the bus lane at the stop
 roadSign(place(52.8,-8.6),{kind:'parking',h:2.5,w:.7,g:1});
 roadSign(place(149,-8.4),{kind:'parking',h:2.5,w:.7,g:1});
 roadSign(place(125.8,7.9),{kind:'bus',h:2.6,w:.75,g:-1});
 // the lights of the Auezov junction
 signalPost(place(171.6,9.6),{side:-1,g:1,foot});
 signalPost(place(173.2,-9.8),{side:1,g:-1,foot});
 signalPost(place(167.8,10.1),{side:-1,g:-1,foot});
}
