// Zone circus: Karasai batyr street from Masanchi west to Baitursynov, both sides, 285 m. Outlines and addresses: OpenStreetMap (November 2026). Looks from pictures that were only looked at: KartaView drives 7380169 of
// 10 June 2023 (along the street) and 7187977 of 1 May 2023 (down Baitursynov), views from the air and from the street in the press on the Nikolsky market (2022), pages of the hotel at Baitursynov 54. Kerbs, bays, roofs: Esri World Imagery.
// a = metres west of the middle of Masanchi, c = metres north of the chord between the two crossings: at(a, c). The road is straight in life: its kerbs lie at c = 2.4 and -10, the map had them 8 m apart and drifting to the south.
// The two rows of cars, the cycle lane at the north kerb and its posts: `redraw` and `cycle` in circus.js. Format: README.md here.
// On no picture: the yards, the back of 95, the low part of 57A behind the gate, the shed in the trees at a = 37 (satellite only). The low pavilion at a = 219 is on two frames and behind trees on both.
import {C,r2} from './republic-parts.js';
import {curtain,unhang} from './opera-kit.js';
import {door,bench,bin,streetLamp,fence,walls,displayWindow,sign,streetObjects,roadSign,roadPaint,pickets,tinFence,lowWall,gatePost} from './street-kit.js';
const A=[-1907,941],U=[-.996148,.087689],N=[-.087689,-.996148],WEST=265,EAST=85,NORTH=355,SOUTH=175;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p)),box=(a0,a1,c0,c1)=>strip(a0,a1,c0,c1).flat();

// ---------------------------------------------------------------- houses
const WHITE='#d3d1c9',office=(o)=>({kind:4,k:0,sd:.6,shape:0,...o});
export const houses=[
 // 84, the corner of Masanchi: four storeys of grey-beige slabs, a dark foot
 [...at(50,-32),office({lv:4,h:15.6,wall:'#b5a994',roof:'#74716b',plinth:C('#4d4741'),balconies:false})],
 // 57A: the map holds all of it as one low outline, it is built below
 [...at(137,-60),{gone:true}],
 // 95, the old faculty of chemistry: five storeys, 166 m of pale bands and ribbon windows, brown ground floor
 [...at(100,40),{kind:8,k:12,lv:5,h:17.6,sd:.4,wall:'#c9c6bd',shape:0,roof:'#c4c1b8',plinth:C('#6b554b'),balconies:false,entrances:[at(139.5,31.8)]}],
 // the former market: a tower of five storeys, a hall of two, low rows round its yard
 [...at(204.4,-31),office({lv:5,h:17.8,wall:'#dbd8d2',roof:'#9a9d9f',plinth:C('#8d8a84'),balconies:false})],
 [...at(228.4,-31),office({lv:2,h:9.3,wall:WHITE,roof:'#a3a6a7',sd:.3,plinth:C('#7d7a75'),balconies:false})],
 [...at(175,-60),{kind:1,k:3,lv:1,h:3.9,sd:.4,wall:'#cda94a',shape:0}],
 [...at(256.6,-60),office({lv:1,h:4.3,wall:'#cfcabd',roof:'#84504a',sd:.8})],
 // Baitursynov 54: the hotel of cream stone and brown glass, low trade before it
 [...at(240,48),office({lv:6,h:21.2,wall:'#d8c6a6',roof:'#8d8a82',sd:.2,plinth:C('#96795c'),balconies:false})],
 [...at(245,33.5),office({lv:1,h:4.6,wall:'#cdbfa9',roof:'#8c7f86',sd:.8})],
 [...at(264,20),office({lv:1,h:3.7,wall:'#b8a9b6',roof:'#988b9b',sd:.8})],
 [...at(245,13),office({lv:1,h:3.5,wall:'#cfc7ae',roof:'#6f7f94',sd:.8})]];
const plain=(a0,a1,c0,c1,o)=>({ring:box(a0,a1,c0,c1),kind:4,k:15,sd:.2,lv:1,shape:0,...o});
export const build=[
 // 57A: a front of bare grey concrete with two columns of windows, a long wing of five pale storeys behind it, low roofs behind the gate
 plain(103,146,-41.6,-20,{lv:4,h:15.4,wall:'#8f8a80',roof:'#8fa0a6'}),
 {ring:box(128.2,145.6,-113,-41.7),kind:4,k:12,sd:.7,lv:5,h:18,wall:'#c5b99f',shape:0,roof:'#a3a6a4'},
 plain(81.2,102.9,-41.4,-27.4,{h:5.2,wall:'#9b968b',roof:'#8fa0a6'}),
 {ring:box(22,128,-124.5,-97.5),kind:4,k:0,sd:.6,lv:2,h:7.4,wall:'#b0a897',shape:0},
 // the guard house beside the gate, dark grey siding
 plain(93.6,101.6,-26.6,-21.8,{h:4.4,wall:'#56585a',roof:'#5b5d5f'}),
 // the shed in the trees and the low cream shops behind the north walk
 plain(31.5,42.8,18.6,23.4,{h:3,wall:'#a29c8f',roof:'#8a5b45'}),
 {ring:box(219.4,230.8,14.6,18.9),kind:1,k:15,sd:.2,lv:1,h:3.4,wall:'#cbc4ab',shape:0,roof:'#7d7a74'}];
export const fronts=[door(at(218.4,-19.4),0),door(at(228.6,-19.4),8),door(at(238.4,-19.4),4),door(at(203,-19.7),16),door(at(227.4,14.6),58)];

// ---------------------------------------------------------------- the ground
/** the north kerb in one line, the drive behind 95; the south kerb with its bays: before 84, at the gate, along the former market */
export const wide=[
 [at(99,1),at(277.4,-.6),at(277.4,2.4),at(270,2.4),at(140,2.4),at(99,2.55)],
 [at(211.4,1),at(217.6,1),at(217.6,19.6),at(214.4,19.6),at(213.6,12),at(212.4,5),at(211.2,2.6)],
 [at(7.1,-3.2),at(7.1,-12.6),at(8.3,-10.9),at(10.6,-10),at(20.9,-10),at(21.3,-15.7),at(81.8,-15.7),at(82,-21.7),at(93.4,-21.7),at(97,-21.6),at(97,-15.6),at(98.9,-12.8),at(102.4,-10.8),at(107,-10),at(157.6,-10),at(160.2,-11.2),at(161.3,-13.6),
  at(165.6,-13.8),at(166.4,-13),at(209.4,-13),at(211.6,-12.3),at(247.4,-12.3),at(248.8,-14),at(253.3,-14),at(254.4,-11.4),at(257.4,-10),at(274.6,-10),at(276.5,-10.9),at(277.4,-12.6),at(277.4,-3)]];
const pave=(...p)=>[2,strip(...p),null,true],soil=(...p)=>[0,strip(...p),null,true];
export const inlay=[
 // north: a strip of soil with the old trees behind the kerb, the walk behind it, an open square before the door of 95
 soil(14.6,132.8,1,6.1),soil(143.2,265.8,1,6.1),pave(12.6,266.4,6.1,8.7),pave(132.8,143.2,1,6.1),pave(265.8,272,1,6.1),pave(133.4,146,8.7,31.6),pave(224.6,230.6,8.7,14.6),
 // south: the paved corner, the walk between the cars and 84 with a path to its door, soil round the trees
 pave(12.4,20.9,-15.7,-9.4),pave(12.4,82,-18.2,-15.7),soil(18.9,47.6,-22.9,-18.2),soil(52.4,81,-22.9,-18.2),pave(47.6,52.4,-22.9,-18.2),
 soil(97.2,161.3,-13.9,-9),soil(165.8,210,-15.4,-12),soil(210,249,-16.3,-11),soil(254.2,265.6,-12.6,-9)];
export const clear=[strip(13,266,-1,9.6),strip(127,152,9.6,31.4),strip(218,232.4,9.6,20),strip(210.4,219,9.6,20.4),strip(30,44.6,17,25),strip(8,264,-21.4,-3),strip(86,96,-23.4,-21.2)];

// ---------------------------------------------------------------- what stands on it
/** old oaks, elms and maples; no two steps and no two heights alike, places from the frames where a trunk can be measured */
const TREES=[
 [17.8,5,13.5,'elm'],[26.6,4.4,17.5,'oak'],[32.4,5.3,15,'elm'],[43.4,4.2,19,'oak'],[48.7,5.4,11.5,'elm'],[57.8,4.5,18,'street'],[65.6,5,14,'elm'],[74.2,4.2,20,'oak'],[80.3,5.5,12.5,'elm'],[90.8,4.4,17,'oak'],[97.2,5.2,14.5,'elm'],[108,4.3,18.5,'street'],
 [114.8,5.1,13,'elm'],[120.3,4.3,16.5,'oak'],[130.4,4.4,19.5,'street'],[146.6,5,15.5,'oak'],[151.3,4.2,18,'oak'],[157,5.3,13,'elm'],[165.4,4.4,19,'oak'],[171.2,5.2,16,'elm'],[176.3,4.2,20,'oak'],[188,4.7,15,'oak'],[193.2,5.4,12,'elm'],[200.2,4.2,18.5,'street'],[207,5.1,14,'elm'],
 [221.6,4.4,17,'oak'],[228,5.3,12.5,'elm'],[241.4,4.6,18,'oak'],[248.3,5.4,10,'elm'],[257.2,4.3,16.5,'oak'],[148.2,14.4,14,'elm'],[149.4,23.8,16,'oak'],[131.2,18.6,15,'elm'],[130.6,26.4,12,'birch'],
 // before 84: pines, a broad spruce, small round firs
 [23.6,-19.8,14.5,2],[31.4,-20.1,12.5,3],[41.8,-20.3,4.4,3],[56.2,-20.2,3.7,3],[66.4,-20.4,2.4,4],[77.3,-19.9,14,2],
 // leaning elms after the gate, maples along the parked cars, a wood before the hall
 [104.8,-18.3,15.5,'street'],[109.2,-18.1,17.5,'street'],[111.6,-12.6,14,'elm'],[119.2,-12.1,16,'elm'],[126.8,-12.7,11.5,'elm'],[132.6,-18.6,13,'elm'],[138.4,-12,17,'street'],[147.3,-12.6,12.5,'elm'],[154.2,-12.2,15.5,'elm'],
 [169.4,-14.4,12,'elm'],[176.2,-14.2,15,'elm'],[184.8,-14.5,10.5,'elm'],[191.4,-14.1,14.5,'elm'],[200.8,-14.4,12.5,'elm'],[208,-14.6,15.5,'elm'],[215.6,-14.4,10,'elm'],[234.8,-14.8,11.5,'elm'],[241,-14.2,14,'elm'],[246.2,-15,9.5,'elm'],[256.4,-16.2,15.5,'oak'],[261.8,-14.9,10.5,'elm']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[39.2,70.1,103.8,124,142.8,183,225.2,262].map(a=>streetLamp(at(a,3.1),1.48)).concat([[134,13],[145,21]].map(p=>streetLamp(at(...p),1.5,0)));
export const masts=[[...at(265,3.3),WEST,8.4]];
export const things=[bench(at(133.9,17.4),EAST),bench(at(133.9,22.6),EAST),bin(at(145.4,12.2),WEST),bin(at(53.6,-18.8),NORTH),bin(at(110.2,-13.1),NORTH),...[257.4,259.8,262.2].map(a=>[...at(a,-11.6),NORTH,'rack'])];
const GATE=[[81.6,93.4]],WOOD=[[166.6,169.8],[174.8,195.6]];
export const fences=[
 // clipped hedges behind the north walk, open at the paths
 ...[[19,58],[62.5,99],[106,129.6],[149.4,178],[181,206.4]].map(([a,b])=>fence(line([a,9.9],[b,9.9]),2,1.05)),
 // a wall of concrete beside the guard house and one up to the drive; the gate and the wooden fence are only solid here, draw() makes the picture
 fence(line([101.7,-22],[102.9,-22]),1,2.6),fence(line([146.2,-20.6],[160.9,-21.4]),1,2.3),...GATE.map(([a,b])=>fence(line([a,-22.4],[b,-22.4]),5,2.5)),...WOOD.map(([a,b])=>fence(line([a,-19.3],[b,-19.6]),5,1.6))];
/** a parked car: turned by g degrees from the direction north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 ...[[24.2,14],[27.1,18],[30,12],[33.1,16],[38.8,20],[41.6,15],[44.5,12],[47.7,17],[53.4,14],[56.3,19],[59.1,13],[62.2,16],[67.6,12],[70.6,18],[73.7,15],[79.2,14]].map(([a,g],i)=>car(a,-12.85+.15*Math.sin(a*3),i%5===2?g+180:g)),
 ...[108.6,114.4,120.4,131,136.9,143.4,155].map(a=>car(a,-8.75+.08*Math.sin(a),90)),
 ...[169.8,173,176.4,179.5,185.9,189.2,192.4,198.8,202,205.4].map((a,i)=>car(a,-10.4,-32-i%3*2)),...[218.4,221.7,225,231.8,235.1,243.2].map((a,i)=>car(a,-9.75,-42-i%2*3))];
const {line:paint,patch,crack}=roadPaint(at),dashes=(a0,a1,c)=>{const o=[];for(let a=a0;a<a1;a+=2.9)o.push(paint([a,c],[Math.min(a1,a+1.5),c],.12));return o};
export const marks=[...[[29,-5.4,4.2,1.6,.34],[58,-2.2,2.6,2,.3],[91,-7.4,5.5,2.4,.36],[118,-5.8,3,1.4,.4],[149,-2.6,6.4,.9,.38],[196,-6,2.8,2.2,.3],[227,-3.1,4.8,1.2,.36]].flatMap(p=>patch(...p)),
 ...[[[47,-1.6],[47.7,-4.2],[47.1,-7.4]],[[104,-4.6],[108.4,-4.2],[113,-4.8]],[[181,-1.4],[181.8,-4],[181.2,-7]]].flatMap(crack),
 ...dashes(22,81,-9.9),...dashes(107,158,-7.8),...dashes(167,209,-7.8),...dashes(213,247,-7.8)];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={h84:on([50,-32],[18.7,-23],[81.2,-23.8]),front:on([120,-30],[103,-20],[146,-20]),guard:on([97,-24],[93.6,-21.8],[101.6,-21.8]),h95:on([100,40],[212.8,31.8],[47,31.8]),
 tower:on([204.4,-31],[196.3,-19.7],[212.4,-19.6]),hall:on([228.4,-31],[214.5,-19.4],[242.2,-20]),hotel:on([240,48],[255,52.5],[255.1,44.9]),low:on([225,17],[230.8,14.6],[219.4,14.6])};
const STONE=C('#a89c87'),GREY=C('#8b877f'),PANEL=C('#c3c2bc'),DARK=[.05,.052,.056],PLUM=[.13,.04,.11],BLUE=[.03,.09,.22],YELLOW=[.5,.34,.04],GLASS=[.07,.085,.1],RUST=C('#6d3a30'),IRON=C('#3f4245');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 84: joints between the slabs, a brown cornice, the box over its door
 {const W=wall('h84');if(W){for(const h of[4.4,8,11.6])W.B(S.trim,W.L/2,h,.03,W.L,.07,.06,STONE.map(v=>v*.62));W.B(S.trim,W.L/2,15.35,.3,W.L+.5,.34,.7,C('#6e6055'));
  const u=49.9-18.7;W.B(S.trim,u,3.75,1.5,6.2,.95,3,C('#b99f72'));W.B(S.trim,u,3.2,1.5,6.4,.14,3.1,C('#7c6b50'));for(const e of[-2.8,2.8])W.B(S.trim,u+e,1.3,2.7,.32,4.1,.32,STONE);W.B(S.trim,u,.02,1.3,5.6,.24,2.6,GREY)}}
 // ---- 57A: two columns of windows in bare concrete, joints, a low roof along the foot
 {const W=wall('front');if(W){for(const h of[4.3,7.9,11.5])W.B(S.trim,W.L/2,h,.03,W.L,.08,.06,GREY.map(v=>v*.6));for(let k=1;k<7;k++)W.B(S.trim,k*W.L/7,7.6,.025,.07,15,.05,GREY.map(v=>v*.7));W.B(S.trim,W.L/2,15.3,.12,W.L+.3,.4,.4,GREY.map(v=>v*.7));
  for(const[u,w]of[[5.3,1.5],[9.2,1],[27.6,1.5],[37,1]])for(let l=0;l<4;l++){const h=2.3+l*3.6;W.B(S.trim,u,h,.05,w+.16,1.86,.1,[.5,.5,.47]);W.B(S.gl,u,h,.1,w,1.7,.06,GLASS);W.B(S.trim,u,h,.14,.06,1.7,.04,[.5,.5,.47])}}}
 // ---- the guard house: ribs of siding, a darker box on top, an open door over a ramp with a rail; the gate beside it
 {const W=wall('guard');if(W){W.B(S.met,W.L/2,3.75,.1,W.L+.3,1.35,.3,IRON);for(let h=.4;h<3;h+=.32)W.B(S.met,W.L/2,h,.02,W.L,.03,.04,IRON);W.B(S.met,1.5,1.2,.05,1.7,2.2,.08,DARK);W.B(S.met,2.6,1.2,.45,.05,2.1,.85,C('#c9b56c'));W.B(S.gl,5.6,1.8,.05,1.2,1,.08,GLASS)}}
 for(const[a,b]of GATE){tinFence(place,a,b,-22.4,{h:2.5,color:C('#585c5e'),side:1,sheet:2.36,seed:3});gatePost(place(a-.1,-22.4),C('#77736b'),.4,2.7);gatePost(place(b,-22.4),C('#77736b'),.4,2.7)}
 // ---- 95: the roof over the door, a dressed ground floor
 {const W=wall('h95');if(W){const u=212.8-139.5;W.B(S.trim,u,3.7,1.7,7.4,.34,3.4,C('#b9b6ad'));for(const e of[-3.3,3.3])W.B(S.trim,u+e,1.5,3.1,.36,4.3,.36,C('#a5a299'));W.B(S.trim,u,0,1.6,7,.26,3.2,GREY);W.B(S.trim,W.L/2,17.35,.14,W.L+.3,.4,.4,C('#a9a69d'))}}
 // ---- the tower of the market: blue glass from the second storey on
 {const W=wall('tower');if(W){unhang(kit,W,[[W.L/2,9.6,W.L,17]]);curtain(kit,W,W.L/2,10.6,W.L-1.1,13,8,4,[.055,.15,.29],C('#8e9396'),PANEL);displayWindow(kit,W,3,3.4,{trade:'office'});displayWindow(kit,W,11.6,3.4,{trade:'food'});sign(kit,W,W.L/2,6,3.5,{text:'ДҮКЕН • МАГАЗИН',color:BLUE,height:.7})}}
 // ---- the hall: the upper storey hangs over the shops, its windows are wider below than above
 {const W=wall('hall');if(W){unhang(kit,W,[[W.L/2,4.6,W.L,9]]);W.B(S.trim,W.L/2,7,.85,W.L+.1,5.7,1.7,PANEL);W.B(S.trim,W.L/2,9.9,.85,W.L+.3,.14,1.9,C('#8f9293'));for(let k=1;k<10;k++)W.B(S.trim,k*W.L/10,7,1.71,.04,5.6,.03,PANEL.map(v=>v*.72));
  for(let k=0;k<5;k++){const u=3+k*(W.L-6)/4,n=[W.nx,0,W.nz],q=(x,h,o)=>W.at(u+x,h,o);S.met.quad(q(-1.95,4.95,1.74),q(1.95,4.95,1.74),q(1.55,7.15,1.74),q(-1.55,7.15,1.74),n,null,C('#77787a'));
   S.gl.quad(q(-1.75,5.1,1.77),q(1.75,5.1,1.77),q(1.4,7,1.77),q(-1.4,7,1.77),n,[.3,.25,.7,.25,.7,.75,.3,.75],k%2?[.16,.035,.04]:[.1,.045,.05])}
  for(const u of[.4,8.8,18.6,W.L-.4])W.B(S.trim,u,1.9,1.4,.44,4.6,.44,PANEL.map(v=>v*.9));
  [[4.9,6.4,YELLOW,'Телефоны • Ремонт'],[12,6.6,PLUM,'КИІМ • ОДЕЖДА'],[19.4,6.6,BLUE,'СҰЛУЛЫҚ • КРАСОТА'],[25,3.6,RUST,'Ателье']].forEach(([u,w,color,text])=>sign(kit,W,u,w,4.55,{text,color,height:.78,offset:1.84,depth:.12}));
  for(const[u,t]of[[7,'clothes'],[11.2,'showcase'],[17.4,'salon'],[21,'bakery']])displayWindow(kit,W,u,2.5,{trade:t})}}
 // ---- a tent of the café on yellow posts beside it, the brown wooden fence
 {const q=place(212.6,-17.2);if(q){for(const u of[-1.7,1.7])for(const v of[-1.1,1.1])q.rod(S.met,[u,v,-.1],[u,v,2.6],.05,YELLOW),q.post(u,v,.09);q.B(S.trim,0,0,2.66,3.7,.12,2.5,C('#cfc8b6'));q.B(S.trim,0,1.24,2.46,3.7,.34,.03,C('#bdb49f'))}}
 WOOD.forEach(([a,b],i)=>{const n=Math.max(1,Math.round((b-a)/2.6)),d=(b-a)/n;for(let k=0;k<n;k++)pickets(place(a+d*(k+.5),-19.3-.3*(k+.5)/n),d,{seed:i*7+k,foot:.2,h:1.65,wood:RUST,stone:GREY})});
 // ---- the hotel: a tall field of brown glass
 {const W=wall('hotel');if(W){unhang(kit,W,[[W.L/2,11,W.L,16]]);curtain(kit,W,W.L/2,11,W.L-.8,15.4,5,5,[.09,.06,.045],C('#6d5a44'),C('#cbb898'))}}
 // ---- the low shops in the north: a blue edge of the roof, one shop window
 {const W=wall('low');if(W){W.B(S.met,W.L/2,3.2,.2,W.L+.3,.36,.5,C('#3b5f8f'));displayWindow(kit,W,7.4,2.2,{trade:'food'});W.B(S.met,9.7,.7,.25,.8,.56,.36,[.55,.55,.52])}}
 // ---- the square before 95: low walls of grey stone, a bed of yellow flowers; a red post at the walk
 lowWall(place,147.2,151,9.2,{h:.6,w:.5});lowWall(place,128.8,132.6,9.2,{h:.6,w:.5});{const q=place(209.4,9.7);if(q){q.B(S.met,0,0,.8,.42,1.7,.36,C('#8f2a22'));q.post(0,0,.26)}}
 // ---- signs
 for(const p of[[19.6,-10.9],[108.4,-11],[166.2,-13.7]])roadSign(place(...p),{kind:'parking',h:2.7});roadSign(place(9.8,-11.4),{h:2.6});roadSign(place(263.6,-11),{h:2.6,g:1});
}
