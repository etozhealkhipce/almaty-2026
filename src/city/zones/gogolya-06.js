// Zone almaly: Gogol street from Nauryzbai Batyr west to Seifullin avenue, both sides, 281 m.
// Outlines, storeys, addresses, yard doors and shop nodes: OpenStreetMap (February 2027).
// Looks, only looked at: KartaView drive 6542985 of 9 January 2023 along the whole piece, drives 4926425 (28 March 2022, Nauryzbai Batyr),
// 6204873 (9 October 2022) and 7187881 (1 May 2023, Seifullin), Wikimedia Commons photograph of Gogol 129 of 31 March 2024; web pages name the houses.
// The alley Maulenov crosses at a 140; the low shop pavilion before 100 is not on the map and is built from the January drive.
// On no picture: all yard sides, the roofs of 39, 96, 98, 100 behind the trees, the inside of the pavilion. Signs carry general words only.
// a = metres west from the middle of Nauryzbai Batyr, b = metres north of the chord to the middle of Seifullin. Format: README.md here.
import {C} from './republic-parts.js';
import {five,stalin,door,walls,roadSign,streetObjects,roadPaint,wallText,wallPaint,showcase,sign} from './street-kit.js';
const A=[-1422,-56],B=[-1702,-29],L0=Math.hypot(B[0]-A[0],B[1]-A[1]),U=[(B[0]-A[0])/L0,(B[1]-A[1])/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres west from Nauryzbai Batyr, b = metres north of the chord to Seifullin */

export const at=(a,b)=>[r2(A[0]+U[0]*a+N[0]*b),r2(A[1]+U[1]*a+N[1]*b)];
const ring=(...P)=>P.map(p=>at(...p)),flat=(...P)=>ring(...P).flat();
// ---------------------------------------------------------------- houses
/** 117/127: long five-storey house of reinforced concrete, faded ochre-yellow, flat roof with a black iron rail; nine entrances from the yard, street front all shops */
const H117=five('panel',{lv:5,h:16.9,wall:'#c9b07c',plinth:'#736d62',shape:0,roof:'#77756f',sd:.83,shops:1});
/** the unnumbered wing from 142 to 190: same height, plastered and a little paler, also shops below */
const HWING=five('plaster',{lv:5,h:16.9,wall:'#d1bb89',plinth:'#756e63',shape:0,roof:'#77756f',sd:.57,shops:1});
/** 39 (Nauryzbai Batyr 39): four storeys, cream-ochre, enclosed loggias, shops along the north wall */
const H39=five('plaster',{lv:4,h:13.7,wall:'#ccb583',plinth:'#6c665c',shape:1,roof:'#796754',sd:.43,shops:1});
/** 96: four storeys, warm ochre, a stack of glazed loggias near the corner, hipped grey-brown roof */
const H96=five('plaster',{lv:4,h:13.7,wall:'#c5ab76',plinth:'#6b655b',shape:1,roof:'#70665b',sd:.55,shops:2});
/** 98: four storeys, paler yellow, flush front without projecting balconies, dark shop band */
const H98=five('plaster',{lv:4,h:13.7,wall:'#d1ba7f',plinth:'#68635a',shape:1,roof:'#695a4b',sd:.62,shops:2,balconies:false});
/** 100: five storeys, pale cream-yellow, behind the low pavilion */
const H100=five('plaster',{lv:5,h:16.9,wall:'#d0c39d',plinth:'#786f62',shape:1,roof:'#6c5f52',sd:.48,shops:0});
/** 129: three storeys, sandy ochre plaster, flat roof with a thin iron rail, shops across the ground floor (hotel in 2023/2024) */
const H129=stalin({lv:3,h:10.5,wall:'#cfb684',plinth:'#7c7163',shape:0,roof:'#77756f',sd:.35,shops:1,balconies:false});
/** 129A: two-storey service wing near Seifullin, pale cream plaster, flat roof with a thin rail, dark garage opening, faded mural */
const H129A={lv:2,kind:4,h:7.4,k:8,sd:.35,wall:'#d4c8a5',plinth:C('#797467'),shape:0,roof:'#77756f',shops:0,bare:true};
/** 108: four-storey corner house of apricot-ochre plaster, brown corner piers, arched ground floor (k 1, sd>.62), dark hipped roof, bookshop at the corner */
const H108=stalin({lv:4,h:13.7,wall:'#c7975b',plinth:'#77583f',shape:1,roof:'#554b42',sd:.66,shops:0,balconies:false});
export const houses=[
 [...at(90,28),H117],[...at(140,28),{...HWING,pass:true}],[...at(166,28),HWING],
 [...at(223,20),H129],[...at(254,17),H129A],
 [...at(46,-27),H39],[...at(88,-41),H96],[...at(118,-41),H98],[...at(174,-37),H100],[...at(246,-28),H108]
];

// ---------------------------------------------------------------- what the map does not have
/** the one-storey shop pavilion in front of 100: taupe-grey cladding, dark fascia, large shop windows, glazed door */
export const build=[
 {ring:flat([149.5,-17.2],[185.5,-17.2],[185.5,-27.0],[149.5,-27.0]),kind:1,lv:1,h:4.7,k:3,sd:.4,wall:'#b3a798',plinth:C('#6d6a63'),shape:0,roof:'#3f4144',shops:0,bare:true}
];

// ---------------------------------------------------------------- shops and entrances
const D=(a,b,t)=>door(at(a,b),t);
const b39=a=>-20.4+(a-18)*.9/55.4;
const b96=a=>-35.0+(a-73)*.5/30.1;
const b98=a=>-34.8+(a-103.2)*.6/30.1;
const b108=a=>-21.6-(a-227.5)*.5/37;
export const fronts=[
 // 117/127: shops along the grey ground floor (points stay in the tile of the house)
 D(43,21.25,1),D(56,21.25,8),D(70,21.25,28),D(89,21.25,4),D(98,21.25,12),D(110,21.25,7),
 // the unnumbered wing
 D(151,21.15,55),D(164,21.15,42),D(178,21.15,13),D(187,21.15,4),
 // 129
 D(207,11.7,8),D(214,11.7,1),D(231,11.7,11),D(238,11.7,30),
 // 39
 D(24,b39(24),53),D(31,b39(31),13),D(41,b39(41),1),D(51,b39(51),4),D(60,b39(60),0),D(68,b39(68),5),
 // 96
 D(78,b96(78),8),D(88,b96(88),28),D(98,b96(98),43),
 // 98
 D(108,b98(108),58),D(117,b98(117),8),
 // the pavilion before 100
 D(157,-17.2,8),D(174,-17.2,12)
];

// ---------------------------------------------------------------- the ground
/** the hard forecourt in front of 96/98 and around the pavilion before 100; the map leaves it as grass */
export const inlay=[
 [2,ring([72.0,-34.6],[134.4,-33.8],[134.4,-15.8],[72.0,-16.4]),null,true],
 [2,ring([145.8,-30.4],[203.0,-29.4],[203.0,-16.2],[145.8,-16.9]),null,true]
];
/** one tree of the map stands inside the shop pavilion */
export const clear=[ring([173.2,-24.2],[177.4,-24.2],[177.4,-19.2],[173.2,-19.2])];

// ---------------------------------------------------------------- planting
const E='elm',K='oak',S='street',BIR='birch';
// the missing kerb row on the north side before the alley, irregular in height, kind and spacing; the south row and the older north trees remain
const NORTH=[];
const addTree=(a,b,h,k)=>NORTH.push([...at(a,b),h,k]);
[
 [28.5,5.9,14.5,E],[37.6,6.2,17.2,K],[47.2,5.8,12.8,S],[56.8,6.3,19.1,S],[67.4,6.1,15.2,E],
 [78.4,6.4,18.6,K],[90.2,6.0,13.4,E],[101.6,6.3,18.9,S],[112.3,5.9,15.6,K],[123.2,6.2,16.8,E],[131.4,6.0,13.9,E]
].forEach(t=>addTree(...t));
// a few younger trees in the second row before the shops of 117 and the wing, where the drive shows gaps
[
 [45.2,15.4,9.6,BIR],[74.0,15.1,7.4,E],[118.6,14.6,8.2,E],[143.6,15.3,10.4,K]
].forEach(t=>addTree(...t));
export const trees=NORTH;

// ---------------------------------------------------------------- things, cars, wires
/** south kerb of the carriageway, metres north of the chord: the road bends a little west */
const bend=(...P)=>a=>{let i=0;while(i<P.length-4&&a>P[i+2])i+=2;const t=Math.max(0,Math.min(1,(a-P[i])/(P[i+2]-P[i])));return P[i+1]+(P[i+3]-P[i+1])*t};
const EDGE=bend(0,-7,60,-7,100,-8,150,-8,180,-9,220,-9,260,-10,285,-10);
const car=a=>[...at(a,EDGE(a)+1.05),+(-U[0]).toFixed(4),+(-U[1]).toFixed(4)];
/** parked cars along the south kerb, nose east, uneven gaps; cleared at the mid-block crossing, alley and bus stop */
const CARS=[24.3,29.8,35.4,41.0,46.7,52.2,58.1,63.6,69.3,75.1,80.8,86.4,92.2,98.0,104.1,109.8,115.5,121.3,
 148.8,154.4,160.1,165.8,171.6,177.3,183.0,188.7,194.4,200.1,205.8,211.5,217.2,222.9,228.6,234.3,240.0,245.7,251.4,257.1];
export const cars=CARS.map((a,i)=>car(a+(i%3===1?.25:0)));
export const things=[
 [...at(129.8,-12.2),354,'stop'],[...at(125.4,-12.6),354,'bench'],[...at(123.2,-13.0),354,'bin']
];
export const wires=[{P:[-1423.4,-55.7,-1435.3,-54.4,-1556.2,-41.2,-1560.7,-40.6,-1617.2,-34.5,-1634.9,-32.6,-1691.1,-26.4,-1703.8,-25.2],w:9.6,trolley:true}];
const {line,patch,crack}=roadPaint(at);
export const marks=[
 ...[[33,-2.2,4.8,1.3,.33],[58,.4,3.6,1.1,.38],[86,-3.4,5.2,1.5,.31],[112,1.6,3.2,1.2,.42],[162,-2.8,4.4,1.4,.34],[204,-3.6,3.8,1.2,.37],[238,-1.4,5.0,1.5,.33]].flatMap(p=>patch(...p)),
 ...[[[40,-3.0],[47,-2.6],[54,-3.2]],[[98,2.2],[106,2.6],[114,2.1]],[[170,-3.8],[178,-3.4],[186,-4.0]],[[226,-4.4],[234,-4.0],[242,-4.5]]].flatMap(crack)
];

// ---------------------------------------------------------------- the picture
const WALL={
 n117a:[...at(90,28),...at(137.4,21.2),...at(85.1,21.3)],
 n117b:[...at(60,28),...at(82.8,21.3),...at(39.9,21.3)],
 nwing:[...at(166,28),...at(189.8,21.1),...at(142.2,21.2)],
 n129:[...at(223,20),...at(243.8,11.65),...at(202.4,11.7)],
 n129a:[...at(254,17),...at(260.7,11.0),...at(247.0,10.8)],
 s39:[...at(46,-27),...at(18.0,-20.4),...at(73.4,-19.5)],
 s96:[...at(88,-41),...at(73.0,-35.0),...at(103.1,-34.5)],
 s98:[...at(118,-41),...at(103.2,-34.8),...at(133.3,-34.2)],
 s108:[...at(246,-28),...at(227.5,-21.6),...at(264.5,-22.1)],
 pav:[...at(167,-22),...at(149.5,-17.2),...at(185.5,-17.2)]
};
const IRON=C('#54565a'),DARK=C('#303338');
function band(S,W,y0,y1,c,o=.045,d=.09){W.B(S.trim,W.L/2,(y0+y1)/2,o,W.L+.04,y1-y0,d,c)}
function roofRail(W,h,c,step=2.6){const S=W.S;W.B(S.met,W.L/2,h+.55,.11,W.L,.06,.06,c);W.B(S.met,W.L/2,h+.3,.11,W.L,.045,.045,c);const n=Math.max(1,Math.round(W.L/step));for(let i=0;i<=n;i++){const u=Math.min(W.L-.03,Math.max(.03,W.L*i/n));W.B(S.met,u,h+.29,.11,.055,.54,.055,c)}}
export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ground-floor shop bands that tie the separate shop fronts together
 for(const k of['n117a','n117b']){const W=wall(k);if(W){W.S=S;band(S,W,0,3.25,C('#74756e'),.04,.085);roofRail(W,16.9,IRON)}}
 {const W=wall('nwing');if(W){W.S=S;band(S,W,0,3.25,C('#7c7b72'),.04,.085);roofRail(W,16.9,IRON)}}
 {const W=wall('n129');if(W){W.S=S;band(S,W,0,3.3,C('#877e6f'),.04,.085);roofRail(W,10.5,IRON,2.5)};draw129(kit,W)}
 {const W=wall('n129a');if(W){W.S=S;draw129a(kit,W)}}
 {const W=wall('s39');if(W){W.S=S;band(S,W,0,3.25,C('#4a4b4b'),.04,.085)}}
 {const W=wall('s96');if(W){W.S=S;band(S,W,0,3.25,C('#3d3f42'),.04,.085)}}
 {const W=wall('s98');if(W){W.S=S;band(S,W,0,3.25,C('#303236'),.04,.085)}}
 {const W=wall('s108');if(W){W.S=S;windowSigns108(kit,W)}}
 {const W=wall('pav');if(W){W.S=S;drawPavilion(kit,W)}}
 // signs at the mid-block crossing and at the bus stop, with the blue bus board
 roadSign(place(134.9,-9.5),{h:2.6,w:.72,g:1});
 roadSign(place(135.7,8.2),{h:2.6,w:.72,g:-1});
 roadSign(place(132.1,-9.4),{kind:'stop',h:2.55,w:.78,g:1});
}
/** 129: a few black wrought-iron window guards on the upper floor, as on the March 2024 photograph */
function draw129(kit,W){
 if(!W)return;const {S}=kit,iron=C('#33363a'),bw=(W.L-.9)/Math.max(1,Math.floor((W.L-.9)/3)),fh=(10.5-1)/3;
 for(const i of[2,5,8,11]){const u=.45+(i+.5)*bw;if(u>W.L-1)continue;const y=.7+fh*2+.62;
  W.B(S.met,u,y+.28,.13,1.45,.05,.05,iron);W.B(S.met,u,y+.02,.13,1.45,.04,.05,iron);
  for(let k=-2;k<=2;k++)W.B(S.met,u+k*.32,y+.15,.13,.04,.5,.04,iron);
 }
}
/** 129A: garage opening in the west end, flat faded mural patches, thin roof rail */
function draw129a(kit,W){
 if(!W)return;const {S}=kit,plinth=C('#797467'),iron=C('#3f4245'),frame=C('#8d8880'),dark=C('#17191b');
 // roof rail
 roofRail(W,7.4,iron,2.3);
 // dark service opening at u=11.4 (towards the eastern end), 2.6 m wide, 2.55 m high
 W.B(S.trim,11.4,1.32,.08,3.15,2.74,.16,frame);
 W.B(S.met,11.4,1.26,.15,2.72,2.56,.08,dark);
 for(let k=0;k<3;k++)W.B(S.met,11.4,2.18+.28*k,.2,2.7,.035,.05,frame.map(v=>v*.85));
 W.B(S.trim,11.4,.06,.3,3.35,.12,.62,plinth.map(v=>v*.9));
 // faded mural: plain colour fields, not a copy
 wallPaint({S},W,[
  [C('#9c5b3c'),[[.15,1.25],[1.15,1.25],[1.15,4.55],[.15,4.55]]],
  [C('#b58a4a'),[[.35,2.8],[1.02,3.2],[1.0,4.25],[.3,3.85]]],
  [C('#3f6f6a'),[[3.3,1.05],[4.35,1.05],[4.35,2.55],[3.3,2.55]]],
  [C('#a8553a'),[[3.55,2.8],[4.25,3.15],[4.2,4.35],[3.5,4.0]]],
  [C('#546f82'),[[6.2,3.45],[7.05,3.45],[7.05,5.35],[6.2,5.35]]],
  [C('#b2884e'),[[9.65,1.6],[10.1,1.6],[10.1,3.0],[9.65,3.0]]]
 ],[]);
}
/** 108: brown corner piers and a belt, the arches themselves are painted by facade style 1; three shopfronts drawn in the wall of the house */
function windowSigns108(kit,W){
 if(!W)return;const {S}=kit,stone=C('#8b5c3e'),light=C('#d6c9ae'),frame=C('#4f3f34'),glass=[.04,.048,.055];
 W.B(S.trim,.42,6.7,.12,.62,13.3,.2,stone);W.B(S.trim,W.L-.42,6.7,.12,.62,13.3,.2,stone);
 W.B(S.trim,W.L/2,3.52,.12,W.L+.06,.28,.2,light);W.B(S.trim,W.L/2,11.2,.14,W.L+.08,.26,.22,light);
 W.B(S.trim,W.L/2,13.35,.2,W.L+.22,.32,.42,stone.map(v=>v*1.1));
 const bay=(u,w,text,board)=>{
  showcase({S},W,u,w,{bottom:.34,top:3.02,depth:.14,color:glass});
  for(const e of[-1,1])W.B(S.trim,u+e*(w/2+.09),1.68,.16,.17,2.82,.14,frame);
  W.B(S.trim,u,3.1,.16,w+.34,.13,.16,frame);W.B(S.trim,u,.37,.16,w+.34,.15,.16,frame.map(v=>v*.8));
  const dw=1.05,du=u+w*.28;
  for(const e of[-dw/2,dw/2])W.B(S.trim,du+e,1.6,.18,.07,2.6,.09,frame);
  W.B(S.met,du,1.28,.2,.05,.24,.06,[.55,.52,.45]);
  sign(kit,W,u,w+.2,3.5,{text,color:board,height:.62,offset:.18,depth:.16});
 };
 bay(5.6,2.9,'БАНК',C('#1b3e6c'));
 bay(18.8,3.1,'КӨШІРМЕ • КОПИЦЕНТР',C('#3b3d3f'));
 bay(30.8,3.1,'КІТАП • КНИГИ',C('#24503c'));
}
/** the low shop pavilion before 100: cladding, dark fascia, sign, and the white iron guard at its foot */
function drawPavilion(kit,W){
 const {S}=kit,taupe=C('#b3a798'),plinth=C('#6d6a63'),dark=C('#303338'),trim=C('#5d5f60');
 // plinth and a shallow shadow under the dark fascia
 band(S,W,0,.32,plinth,.04,.09);
 W.B(S.trim,W.L/2,3.15,.05,W.L+.02,.16,.1,trim.map(v=>v*.8));
 W.B(S.met,W.L/2,4.02,.1,W.L+.08,1.2,.2,dark);
 W.B(S.trim,W.L/2,4.62,.16,W.L+.15,.1,.3,dark.map(v=>v*1.2));
 // white general word on the dark fascia, no trade mark
 wallText({S},W,'МАГАЗИН',W.L*.52,4.0,.42,[.74,.73,.68],{offset:.215,w:.33});
 wallText({S},W,'ДҮКЕН',W.L*.22,4.0,.34,[.68,.67,.62],{offset:.215,w:.27});
 // vertical cladding joints between the windows
 for(let u=1.1;u<W.L-.8;u+=3.5)W.B(S.trim,u,1.85,.045,.08,3.0,.05,taupe.map(v=>v*.82));
}
