// Zone nomad: Tole bi from Sypataev west over Zharokov to Aimanov, both sides, 294 m. Outlines, addresses, entrances, the bus stop on the south: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 6349993 of 14 November (the north side), 6510489 of 28 December (the south side) and 4980985 of 28 March 2022 (no leaves); Commons, 20 March 2025: the porch of the clinic at the corner of Zharokov; the satellite for roofs, beds and kerbs.
// The frame is that of tole-bi-14.js: a = metres west along the street (730 to 1024 here), c = metres north. Format: README.md here.
// On no picture: the front of 180 and the piece between it and 182 (elms before them), the yards, all backs; the front of the end bay of 187 is seen from its sides only. Signs carry the general words of the game.
import {F,SHOP} from './kit.js';import {C,DARK,STEEL} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {stalin,nine,door,board,bench,bin,walls,showcase,displayWindow,sign,streetObjects,roadSign,planter,gatePost,globe,outer,archWindow,archGable,mansard,dormer,laths,kerbRing,passSign} from './street-kit.js';
import {at,paint,patch,crack,letter} from './tole-bi-14.js';
const U=[-.99519,.0977],WEST=264.4,EAST=84.4,NORTH=354.4,SOUTH=174.4;
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=P=>P.map(p=>at(...p));
/** 0…1 from a number, always the same */
const rnd=(i,k=0)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
/** an outline cut into pieces of 4.7 m: the plain style (4) puts garage doors on walls over 5 m, a shop door wants one of 4.4 m. Windows are drawn below */
const cutUp=P=>P.flatMap((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(l/4.7-.05);return Array.from({length:n},(_,k)=>at(p[0]+(q[0]-p[0])*k*4.7/l,p[1]+(q[1]-p[1])*k*4.7/l))}).flat(),ring=(a0,a1,c0,c1)=>cutUp([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);

// ---------------------------------------------------------------- houses
const SAND='#cbb084',ONE='tole-bi-16 187',SLAB='#9f9686',plain=(o)=>({kind:4,k:4,sd:.5,lv:1,shape:0,...o});
export const houses=[
 // 187 with its arches, the bank beside it, 182 at the corner and 1 on Zharokov are built below in the place of the map's boxes
 ...[[760,60],[842,58],[802,-29],[880,-27]].map(p=>[...at(...p),{gone:true}]),
 [...at(699.3,59),{...plain({lv:2,h:13.2,wall:SAND,roof:'#7c7f80'}),pass:true}],
 [...at(753,-29),stalin({lv:2,h:7.8,wall:'#d8b777',roof:'#6b4a3a',plinth:'#82725a'})],[...at(778,-27),SHOP(1,'#b9a88c',{h:3.7,roof:'#8b8f8e',shops:0})],
 // the wall of nine storeys on the south, each house a step behind the last
 [...at(984,-35),nine({wall:SLAB,sd:.43,entrances:[961.4,974.6,991.6,1007.7].map(a=>at(a,-41.1))})],[...at(932,-44),F(.42,'#a39a89')],[...at(907,-53),F(.44,'#9b9283')],[...at(888,-58),F(.41,'#a59b8a')]];
export const build=[
 {ring:ring(701.8,792.3,43.4,75.4),...plain({lv:2,h:13.2,wall:SAND,roof:'#8b9092'}),one:ONE,far:{k:14,lv:2,h:13.2,wall:SAND}},
 {ring:ring(792.3,812.2,43.4,106.8),...plain({lv:2,h:14.2,wall:SAND,roof:'#8b9092'}),one:ONE},
 {ring:ring(792.9,807.1,36.4,52),...plain({lv:2,h:16.2,wall:'#c2aa82',roof:'#6f7270'}),one:ONE},
 {ring:ring(791.6,809.2,32.6,36.7),...plain({h:4,wall:'#c9b48e',roof:'#a79d8a'}),one:ONE},
 {ring:ring(837,847.4,42,74),...plain({lv:3,h:11,wall:'#cfcfc9',roof:'#8b9092'}),far:{k:12,lv:3,h:11,wall:'#cfcfc9'}},
 // 182: an orange house of two storeys, glazed terraces of wood round its street sides
 {ring:ring(784.2,821.1,-36.3,-22.3),...plain({lv:2,h:7,wall:'#b8583c',roof:'#5f6f69'}),one:'tole-bi-16 182',far:{k:8,lv:2,h:9.6,wall:'#b8583c',roof:'#5d3b30'}},
 {ring:ring(784.6,824.2,-22.5,-17.4),...plain({h:3.3,wall:'#6d452b',roof:'#6b3a2a'}),one:'tole-bi-16 182'},
 {ring:ring(820.9,824.2,-36,-22.3),...plain({h:3.3,wall:'#6d452b',roof:'#6b3a2a'}),one:'tole-bi-16 182'},
 // 1 on Zharokov: the clinic with the chemist in its northern end, the cafe west of it
 {ring:ring(862,876.5,-61.5,-18.5),...plain({h:4.9,wall:'#c4bba9',roof:'#8b9295'}),one:'tole-bi-16 1'},
 {ring:cutUp([[876.3,-18.9],[909.9,-18.9],[909.9,-29.2],[899.7,-29.2],[899.7,-36.5],[876.3,-36.5]]),...plain({h:4.2,wall:'#dcd6c8',roof:'#8d6a5c'}),one:'tole-bi-16 1'}];
export const fronts=[[739.8,43.4,17],[781.2,43.4,27],[800,32.6,2],[844,42,5],[818,-17.4,1],[797,-17.4,1],[824.2,-29,2],[869,-18.5,4],[862,-24.4,18],[862,-36.6,18],[893.4,-18.9,1],[966.9,-28.6,14],[957,-28.6,13],[1002.8,-28.6,4]].map(([a,c,k])=>door(at(a,c),k));

// ---------------------------------------------------------------- the ground
/** bays where cars stand along the kerb: before 187, before 180 and 182, before 1 and 188 to 190, along the park */
export const wide=[[at(741,16),at(796.5,16),at(794.4,23.1),at(743,23.1)],[at(741,-4),at(808,-4),at(805.4,-8.4),at(744,-8.4)],[at(884.5,-3),at(1013,-3),at(1010,-8.45),at(888,-8.45)],strip(900.9,905,5.5,12),[at(924.5,17),at(1016.4,17),at(1015,24.3),at(928,24.3)]];
/** the raised strips between the two ways: a pointed nose at Zharokov, a gap to turn at a = 903 */
const EAST_ISLE=[[848.4,4.7],[849.2,3.9],[899.6,3.9],[900.9,4.9],[900.9,9.4],[899.8,10.3],[866,10],[858,9.3],[852,7.2]],WEST_ISLE=[[905,4.5],[905.8,3.9],[1023.4,3.9],[1023.4,10.3],[905.8,10.25],[905,9.7]];
/** only what lies over the asphalt; the strip of the map between them is paved by inlay, so that no grass grows through */
export const ground=[[848.4,4.7,849.2,3.9,899.6,3.9,900.9,4.9,900.9,8.35,855.4,8.35,852,7.2],[905,4.5,905.8,3.9,1023.4,3.9,1023.4,6.4,960,6.5,935,6.55,909,6.85,905,6.85]].map(P=>[2,P.flatMap((v,i)=>i%2?[]:[at(v,P[i+1])])]);
/** no ditch on any picture of these two sides, and none on the median. Soil of the beds, then what is walked on. Short rings, four corners each */
export const inlay=[
 ...[[849.6,900.4,6.3,10.2],[905,964,6.4,10.25],[964,1023.3,6.25,10.3]].map(q=>[2,strip(...q),null,true]),
 // north: a lawn at the kerb up to the bay, beds of poplars before 187, the walks to its doors stay paved
 ...[[700.6,742.4,18.4,20.95],[734.4,742.4,23.65,28.6],[742.4,758.4,23.15,28.6],[765.2,794.4,23.15,28.6],[734.4,758.4,31.3,40.4],[765.2,780,31.3,40.4],[782,789.4,31.3,40.4],[796.6,817.2,18.7,28.4],[831,849.4,23.2,29.6],
  [868.6,900,24,25.7],[914,927.6,24,25.7],[927.6,971,24.35,25.9],[971,1015.2,24.35,25.9]].map(q=>[0,strip(...q),null,true]),
 [2,strip(729.8,734.2,23.5,43.2)],[2,strip(830.6,849.6,19,21.6),null,true],[2,strip(868.4,900,19.2,22.7),null,true],[2,strip(900,927.9,19.9,22.9),null,true],[2,strip(1015.4,1019.8,20.2,23),null,true],
 // south: soil with old trees between the bay and the walk
 ...[[735.4,746.4,-8.3,-5.5],[803,820.4,-8.35,-5.6],[886.6,903,-11.2,-8.5],[907,930.6,-11.2,-8.5],[940.2,975,-11.35,-8.5],[975,1011.6,-11.5,-8.5],[863.6,883.6,-11.4,-8.2]].map(q=>[0,strip(...q),null,true]),
 [2,strip(826,833,-8.3,-5.5),null,true],[2,strip(866,885,-8,-4.9),null,true],[2,strip(845.8,853.4,-7,-5.2),null,true],[0,strip(1010.4,1018.6,-6.5,-4.7),null,true]];
export const clear=[strip(733,796,15,42.2),strip(796,830,17,43),strip(829.5,851,17,41.5),strip(866,1016.5,17,33.6),strip(866,904,33.6,42),strip(904,956.8,33.6,65),strip(956.8,1016,33.6,42),strip(846,1023.4,3.2,11.2),strip(742,826.5,-15,-4),strip(844,1013,-11.8,-3.4),strip(782,826,-22.4,-14),strip(859,912,-18.6,-14.6)];
export const noTrees=[[-4482,745,-4392,791.5],[-4684,775,-4522,807]];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // two old pines and a third behind the drive, before the west end of 187
 [815.6,38.4,16,2],[818.6,43.6,14,2],[832.8,40.2,12.5,2],
 // the south between Sypataev and Zharokov: elms on both sides of the walk
 [746.4,-12.1,15.4,'street'],[753.8,-12.7,9,'elm'],[757.6,-17.8,12.5,'elm'],[765.2,-12.3,16.8,'street'],[771.4,-17.6,10.6,'elm'],[779.6,-12,14.2,'street'],[789.8,-12.3,16.2,'elm'],[801,-12,17,'street'],[811.8,-7.2,13.2,'elm'],[816.4,-12.2,15.2,'street'],
 // round the corner of Zharokov and before 1
 [869.4,-9.6,15.6,'street'],[875.2,-10.3,12.4,'birch'],[880.6,-9.4,17,'street'],[864.8,-9.9,13.8,'elm'],
 [888.4,-10.2,14.4,'elm'],[894.8,-9.8,15.8,'street'],[900.2,-10.4,10.8,'birch'],[909.6,-10,16.4,'street'],[916.8,-9.8,12.6,'elm'],[922.4,-10.4,15.2,'birch'],
 // before 188 and 190
 [943.6,-10,13.2,'elm'],[951.2,-9.7,16.6,'street'],[957.4,-10.4,9.4,'birch'],[967.6,-9.9,14.8,'elm'],[975.8,-10.3,17.2,'street'],[983,-9.8,13.6,'birch'],[991.4,-10.2,15.4,'street'],[1001.8,-9.8,11.6,'elm'],[1007.6,-10.5,14.2,'birch']];
// young poplars on sticks before 187 and the bank, planted close, with gaps
[[25.2,735.4,757.6,3,0],[27.6,736.6,757.8,3.3,1],[33.2,735.6,757.6,3.4,2],[37.4,736.8,757.4,3.6,3],[25.4,766.4,794,3.1,4],[27.8,767.4,793.6,3.4,5],[33.4,766.6,788.6,3.5,6],[37.6,767.4,788.2,3.6,7],[21.6,798.2,816.6,2.9,8],[24.4,797.8,816.4,3,9],[27.2,799,816.2,3.3,10],[24.2,832,848.8,3,11],[27.4,832.8,848.6,3.2,12]].forEach(([c,a0,a1,step,k])=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k+40),q=rnd(i,k+71);if(p>.15)TREES.push([+(a+q*.6).toFixed(2),+(c+(p-.5)*.9).toFixed(2),+(4.4+q*3.2).toFixed(1),p>.93?'birch':1]);a+=step*(.75+.5*q)}});
// the park: elms in broken rows right behind the kerb, thin and thick, more of them beyond the path
[[27,870,1014,4.6,0],[29.2,872,1014,6.4,1],[35.6,868,1014,6.6,2],[39.4,870,904,7,3],[39,958,1014,7.4,4]].forEach(([c,a0,a1,step,k])=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k+11),q=rnd(i,k+23);if(p>.17&&Math.abs(a-876)>2&&!TREES.some(t=>Math.hypot(t[0]-a-q*1.6,t[1]-c)<2.6))TREES.push([+(a+q*1.6).toFixed(2),+(c+(p-.5)*(k?2:1)).toFixed(2),+(9.5+q*8).toFixed(1),q>.66?'street':q>.2?'elm':p>.7?'oak':'birch']);a+=step*(.7+.6*q)}});
const HEDGE=[];for(const[a0,a1,c]of[[797.2,799.6,31.2],[803.2,809.6,31.2],[834.2,840,32.6],[843.4,847.8,32.6],[886.4,902,-15.6]])for(let a=a0,i=0;a<=a1;a+=.95,i++){const k=rnd(a,c);if(k>.1)HEDGE.push([a,c+(k-.5)*.2,.75+k*.35,4])}
export const trees=[...TREES,...HEDGE].map(([a,c,...o])=>[...at(a,c),...o]);
export const boards=[board(at(876.4,27.2),WEST,2,2),board(at(1012.4,-10.4),EAST,5,2),board(at(752.6,19.5),WEST,6,1),board(at(846,-9.4),EAST,1,1)];
export const wires=[{P:[...at(733,6),...at(1020,6)],w:10.6}];
export const things=[[...at(907,23.6),SOUTH,'stop'],bin(at(911.6,24.4),SOUTH),bench(at(806.4,30.2),SOUTH),bin(at(853,-8.2),NORTH),bin(at(822.6,-7),NORTH),[...at(850.6,23),SOUTH,'cabinet']];
/** cars along the kerbs with some places free */
export const cars=[];{const row=(a0,a1,c,step,k,s)=>{for(let a=a0,i=0;a<=a1;a+=step,i++){const q=rnd(i,k);if(q<.2||Math.abs(a-935.4)<5.4)continue;const w=(q-.5)*.05;cars.push([...at(a+(q-.5)*.6,c+(q-.5)*.3),(U[0]-U[1]*w)*s,(U[1]+U[0]*w)*s])}};row(747,791,21.9,6.2,1,1);row(748,802,-7.3,6.4,2,-1);row(892,1006,-7.3,6.3,3,-1);row(931.5,1011,23.1,6.2,4,1)}
const WALL_S=[[886.2,902.6],[907,929.4]];
export const fences=WALL_S.map(([a,b])=>({kind:5,h:.9,P:line([[a,-14.9],[b,-14.9]])}));
/** the half of the road beside the kerb is newer and darker on the north; patches, cracks, the letter of the bus lane */
export const marks=[...[[829.5,13],[877,13],[891,15],[906,15],[921,15],[936,15]].flatMap(([a,l])=>[paint([a-l/2,17.5],[a+l/2,17.5],3.6,2,.2)]),paint([823,15.65],[836,15.65],.06,2,.6),paint([870.5,15.65],[943,15.65],.06,2,.6),
 ...[[748,13.2,4.6,1.5,.34],[771,1.4,6.8,.9,.4],[806,12.6,3.2,2.2,.32],[842,-1.6,5.2,2.4,.34],[853,13.4,2.6,1.8,.4],[889,1.2,4.4,1.7,.32],[917,13.2,7.6,.9,.4],[944,-4.6,3,2.2,.36],[968,2.2,8,.9,.36],[987,18.6,4.2,1.6,.34],[1012,-3.6,2.4,1.2,.44],[1014,12.8,3.6,1.4,.36]].flatMap(p=>patch(...p)),
 ...[[[763,14],[767,14.4],[772,13.8]],[[884,16.8],[884.7,13.8],[884.2,11.4]],[[931,1.6],[931.8,-1.4],[931.1,-4.6]],[[979,13],[984,13.3],[990,12.7]]].flatMap(crack),...[[786,16.6],[965,17.6]].flatMap(([a,c])=>letter(a,c,-1)),...[[990,-3.7],[878,-3.6],[760,-3.9]].flatMap(([a,c])=>letter(a,c,1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from outside */
const WALL={arc:onWall([750,60],[792.3,43.4],[701.8,43.4]),blk:onWall([809.6,60],[812.2,43.4],[807.1,43.4]),blkW:onWall([809.6,60],[812.2,106.8],[812.2,43.4]),bay:onWall([800,40],[807.1,36.4],[792.9,36.4]),bayE:onWall([800,40],[792.9,36.4],[792.9,43.4]),bayW:onWall([800,40],[807.1,43.4],[807.1,36.4]),annex:onWall([800,34],[809.2,32.6],[791.6,32.6]),annexE:onWall([800,34],[791.6,32.6],[791.6,36.7]),annexW:onWall([800,34],[809.2,36.7],[809.2,32.6]),
 bank:onWall([842,58],[847.4,42],[837,42]),bankE:onWall([842,58],[837,42],[837,74]),bankW:onWall([842,58],[847.4,74],[847.4,42]),
 n182:onWall([802,-29],[784.2,-22.3],[821.1,-22.3]),w182:onWall([802,-29],[821.1,-22.3],[821.1,-36.3]),s182:onWall([802,-29],[821.1,-36.3],[784.2,-36.3]),e182:onWall([802,-29],[784.2,-36.3],[784.2,-22.3]),tn:onWall([802,-20],[784.6,-17.4],[824.2,-17.4]),tw:onWall([823,-29],[824.2,-17.4],[824.2,-36]),te:onWall([802,-20],[784.6,-22.5],[784.6,-17.4]),
 clN:onWall([869,-30],[862,-18.5],[876.5,-18.5]),clE:onWall([869,-30],[862,-61.5],[862,-18.5]),cafe:onWall([890,-25],[876.5,-18.9],[909.9,-18.9]),cafeW:onWall([890,-25],[909.9,-18.9],[909.9,-29.2]),h190:onWall([984,-35],[948.8,-28.5],[1018.9,-28.6])};
const SANDY=C('#c9ad7f'),CREAM=C('#dccba6'),SHADE=C('#a08a66'),BROWN=C('#3f2a20'),RED=C('#a3161a'),SMOKE=[.06,.075,.085],STONE=C('#77736c'),ROOF=C('#5d3b30'),WOOD=C('#7a4a2b'),YELLOW=C('#d9a02a'),TURQ=C('#1f9fc0'),GREEN=C('#1f6b45'),BRICK=C('#9a4a38');
/** a rough wall without windows: stains that run down, a repair of another tone */
const rough=(S,W,h0,h1,k)=>{for(let i=0;i<Math.round(W.L*1.1);i++){const q=rnd(i,k),p=rnd(i,k+7),u=.5+q*(W.L-1),w=.18+p*.55,t=h1-p*p*4,b=Math.max(h0,t-2-q*6),c=SANDY.map(v=>v*(i%3?.72+.12*p:1.12));S.trim.quad(W.at(u-w/2,b,.02+i*.0015),W.at(u+w/2,b,.02+i*.0015),W.at(u+w*.4,t,.02+i*.0015),W.at(u-w*.4,t,.02+i*.0015),[W.nx,0,W.nz],null,c)}};
const conditioner=(S,W,u,h)=>{W.B(S.met,u,h,.24,.86,.58,.34,[.6,.6,.57]);W.B(S.met,u-.12,h,.42,.44,.44,.02,[.2,.2,.2])};
/** a window of the clinic: panes in black frames */
const black=(kit,W,u,w)=>curtain(kit,W,u,1.7,w,2.7,Math.max(1,Math.round(w/1.2)),1,[.09,.11,.12],DARK);
export function draw(kit){
 const{S,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 187, the old carpet factory: two great bays with an arch and a round gable, four windows with round heads between them, a terrace rail on the roof
 {const W=wall('arc');if(W){const L=W.L,u=a=>792.3-a,BIG=[724.5,761.4],SMALL=[704.6,710.6,716.4,733.4,739.8,746.1,752.5,769.9,775.6,781.2,786.8],PIL=[707.6,713.5,736.6,743,749.3,772.7,778.4,784];
  W.B(S.trim,L/2,-.35,.08,L,1.5,.16,STONE);W.B(S.trim,L/2,5.55,.16,L+.1,.34,.32,CREAM);W.B(S.trim,L/2,5.95,.07,L,.3,.14,SHADE);W.B(S.trim,L/2,11.75,.09,L,.3,.18,CREAM);W.B(S.trim,L/2,12.75,.3,L+.3,.36,.6,CREAM);W.B(S.trim,L/2,13.15,.42,L+.4,.3,.84,SHADE);
  for(const[i,a]of SMALL.entries()){archWindow(kit,W,u(a),6.9,9.2,1.2);if(a===739.8||a===781.2)continue;showcase(kit,W,u(a),4,{bottom:.55,top:3.7,depth:.1,color:SMOKE});for(const e of[-2,-.7,.7,2])W.B(S.met,u(a)+e,2.1,.12,.1,3.2,.1,BROWN);W.B(S.met,u(a),4.25,.2,4.5,.95,.4,i%4===2?C('#8c1f1c'):BROWN)}
  for(const[a,l,t,c]of[[710.6,3.9,'Бутик',BROWN],[733.4,3.9,'ДҮКЕН • МАГАЗИН',BROWN],[746.1,3.9,'КИІМ • ОДЕЖДА',C('#8c1f1c')],[775.6,3.9,'КОФЕЙНЯ',BROWN],[786.8,3.9,'Сувениры',C('#8c1f1c')]])sign(kit,W,u(a),l,4.25,{text:t,color:c,height:.62,offset:.42,depth:.04});
  for(const a of PIL){W.B(S.trim,u(a),5.8,.14,.72,11.8,.28,SANDY.map(v=>v*1.08));W.B(S.trim,u(a),11.5,.2,.98,.4,.4,CREAM);W.B(S.trim,u(a),.4,.2,.94,1,.4,CREAM);W.B(S.trim,u(a),13.85,.05,.62,1.1,.62,SANDY);W.B(S.trim,u(a),14.6,.05,.34,.5,.34,CREAM);W.B(S.trim,u(a),14.95,.05,.16,.4,.16,CREAM)}
  for(let k=0;k<L;k+=4.5){const e=Math.min(k+4.5,L);rod(S.met,W.at(k,14.3,-.5),W.at(e,14.3,-.5),.025,DARK);rod(S.met,W.at(k,13.8,-.5),W.at(e,13.8,-.5),.018,DARK);rod(S.met,W.at(k,13.2,-.5),W.at(k,14.3,-.5),.025,DARK)}
  for(const[i,a]of BIG.entries()){const x=u(a),P=outer(W,1);W.B(S.trim,x,6.45,.5,12.4,15.9,1,SANDY.map(v=>v*1.04));archWindow(kit,P,x,5.3,7.6,3.7,{band:.55,bars:6,stone:CREAM});
   for(const g of[-1,1])for(const e of[4.75,5.75]){P.B(S.trim,x+g*e,6.2,.16,.7,11.8,.32,SANDY.map(v=>v*1.14));P.B(S.trim,x+g*e,12.1,.22,.9,.42,.44,CREAM);P.B(S.trim,x+g*e,.2,.22,.9,1.2,.44,CREAM)}
   P.B(S.trim,x,12.75,.26,12.8,.4,.52,CREAM);P.B(S.trim,x,14.3,.16,12.7,.26,.32,SHADE);archGable(kit,P,x,14.4,8.6,2.1,{color:SANDY,stone:CREAM,posts:[5.4,1.3]});
   P.B(S.trim,x,-.3,.7,8,.9,1.4,STONE);P.B(S.gl,x,2,.05,7,3.3,.1,SMOKE);for(const e of[-.12,.12])P.B(S.met,x+e,1.4,.16,.05,.8,.06,[.45,.4,.28]);for(const e of[-3.5,-1.2,1.2,3.5])P.B(S.met,x+e,2,.1,.12,3.4,.12,BROWN);P.B(S.met,x,4.4,.7,7.6,.8,1.4,i?C('#c08a1e'):C('#8c1f1c'));sign(kit,P,x,5.6,4.4,{text:i?'ДҮКЕН • МАГАЗИН':'СУПЕРМАРКЕТ',color:i?C('#c08a1e'):C('#8c1f1c'),height:.66,offset:1.42,depth:.04})}
  for(const a of[728.9,765.7])conditioner(S,W,u(a)-3.4,3.1)}}
 // its west end: a high bay with bare rough sides, a gable with two spikes, a low glazed shop before it
 {const W=wall('bay');if(W){const L=W.L;for(const e of[.7,L-.7])W.B(S.trim,e,8,.12,1,16,.24,SANDY.map(v=>v*1.1));W.B(S.trim,L/2,13.4,.2,L+.2,.36,.4,CREAM);W.B(S.trim,L/2,16.1,.3,L+.8,.36,.6,CREAM);archGable(kit,W,L/2,16.3,8.8,2.2,{color:SANDY,stone:CREAM,posts:[5.6,1.4]})}
  for(const[n,k]of[['bayE',3],['bayW',5],['blkW',9]]){const Q=wall(n);if(!Q)continue;const H=n==='blkW'?14:16;rough(S,Q,1,H-.6,k);Q.B(S.trim,Q.L/2,H+(n==='blkW'?.1:.1),.16,Q.L+.2,.3,.32,CREAM);Q.B(S.trim,Q.L/2,-.3,.05,Q.L,1.7,.1,STONE)}
  {const Q=wall('bayE');if(Q)for(const[u,h]of[[5.9,7.4],[4.8,7.4],[5.9,9.7],[4.8,9.7],[5.9,5.2]])conditioner(S,Q,u,h)}
  const A=wall('annex');if(A){const L=A.L;displayWindow(kit,A,3.6,4.6,{trade:'cafe',bottom:.5,top:3});displayWindow(kit,A,L-3.6,4.6,{trade:'showcase',bottom:.5,top:3});A.B(S.trim,L/2,3.75,.2,L+.4,.6,.4,CREAM);A.B(S.trim,L/2,-.2,.06,L,1.3,.12,STONE);archGable(kit,A,L/2,4.05,6.4,1.1,{color:RED,stone:CREAM,d:.3,rim:.16});}
  for(const n of['annexE','annexW']){const Q=wall(n);if(Q){Q.B(S.gl,Q.L/2,1.8,.05,Q.L-1,2.4,.1,SMOKE);Q.B(S.trim,Q.L/2,3.75,.2,Q.L,.6,.4,CREAM)}}}
 // ---- the bank: a turquoise frame round tall glass, white bands
 {const W=wall('bank');if(W){const L=W.L,P=outer(W,.1);curtain(kit,W,L/2,5.6,L-1.6,10,4,3,[.09,.13,.16],DARK);for(const e of[.5,L-.5])W.B(S.met,e,5.6,.45,1,12.6,.9,TURQ);W.B(S.met,L/2,11.1,.45,L,1.6,.9,TURQ);for(const h of[3.9,7.4])P.B(S.trim,L/2,h,.12,L-2,.8,.24,C('#dcdcd6'));sign(kit,W,L/2,5.4,11.1,{text:'БАНК',color:TURQ,height:1.2,offset:.93,depth:.04})}
  for(const[n,g]of[['bankE',0],['bankW',1]]){const Q=wall(n);if(!Q)continue;const L=Q.L,x=u=>g?L-u:u;Q.B(S.met,x(.5),5.6,.1,1,12.6,.2,TURQ);Q.B(S.met,x(4.5),11.1,.1,9,1.6,.2,TURQ);curtain(kit,Q,x(4.6),5.6,6.6,9,3,3,[.09,.13,.16],DARK);Q.B(S.trim,L/2,-.3,.05,L,1.6,.1,STONE);for(let u=11;u<L-1;u+=3.5)for(let l=0;l<3;l++){Q.B(S.trim,x(u),2.2+l*3.4,.05,1.8,1.8,.1,[.66,.66,.63]);Q.B(S.gl,x(u),2.2+l*3.4,.1,1.5,1.5,.06,SMOKE)}if(!g)conditioner(S,Q,19.2,7)}}
 // ---- 182: windows in yellow frames, a brown roof with a row of dormers, terraces of wood and glass under boards
 for(const[n,ends,D]of[['n182',10,1],['w182',4,1],['s182',10,0],['e182',4,0]]){const W=wall(n);if(!W)continue;const L=W.L;mansard(kit,W,{eave:7,top:10,color:ROOF});if(n==='n182')S.trim.quad(W.at(2.6,10,-2.6),W.at(L-2.6,10,-2.6),W.at(L-2.6,10,-11.4),W.at(2.6,10,-11.4),[0,1,0],null,C('#5f6f69'));
  for(let i=0;i<ends;i++){const u=L*(i+.5)/ends;if(D)dormer(kit,W,u,8.45,{o:-.3,color:ROOF.map(v=>v*.8)});W.B(S.trim,u,5.3,.05,1.65,1.85,.1,D?YELLOW:C('#c9b9a0'));W.B(S.gl,u,5.3,.11,1.3,1.5,.05,SMOKE);W.B(S.trim,u,5.3,.14,.06,1.5,.05,C('#5b3a26'))}
  if(!D){for(let i=0;i<ends;i++){const u=L*(i+.5)/ends;if(n==='s182'){W.B(S.trim,u,2,.05,1.4,1.7,.1,C('#c9b9a0'));W.B(S.gl,u,2,.11,1.1,1.4,.05,SMOKE)}}}}
 for(const[n,house,out]of[['tn','n182',4.9],['tw','w182',3.1],['te',null,0]]){const W=wall(n);if(!W)continue;const L=W.L,k=Math.round(L/2.6);
  for(let i=0;i<k;i++){const u=(i+.5)*L/k;W.B(S.trim,u,.45,.05,L/k-.2,.95,.1,WOOD.map(v=>v*(.75+.35*rnd(i,3))));W.B(S.gl,u,1.95,.04,L/k-.24,1.8,.08,[.1,.1,.085]);W.B(S.trim,u,1.95,.07,.07,1.8,.06,WOOD)}for(let i=0;i<=k;i++)W.B(S.trim,i*L/k,1.55,.1,.2,3.4,.2,WOOD.map(v=>v*.7));W.B(S.trim,L/2,-.35,.05,L,1.1,.12,STONE);
  // its roof of brown tin climbs to the wall of the house
  if(house){W.B(S.trim,L/2,3.12,.5,L+.4,.14,1,WOOD.map(v=>v*.6));const n1=[W.nx*.24,.97,W.nz*.24];S.trim.quad(W.at(-.2,3.2,1.05),W.at(L+.2,3.2,1.05),W.at(L+.2,4.35,-out+.02),W.at(-.2,4.35,-out+.02),n1,null,ROOF.map(v=>v*1.15))}}
 {const W=wall('tn');if(W){for(const[u,l,t,c]of[[34.4,8.6,'ДОНЕР',RED],[25,7.4,'КОФЕЙНЯ',C('#8c1f1c')],[16.4,6.8,'Самса • Лагман',BROWN],[7,7,'Дастарқан',C('#5a2f1a')]]){W.B(S.met,u,3.75,.75,l,.95,.25,c);sign(kit,W,u,l-.6,3.75,{text:t,color:c,height:.8,offset:.9,depth:.04})}}
  const Q=wall('tw');if(Q){Q.B(S.met,3.2,3.75,.75,5.4,.95,.25,RED);sign(kit,Q,3.2,4.8,3.75,{text:'ДОНЕР',color:RED,height:.8,offset:.9,depth:.04});archGable(kit,outer(Q,.6),12,3.3,5,1.5,{color:WOOD,stone:WOOD.map(v=>v*.6),d:.3,rim:.2});sign(kit,Q,12,3.8,3.75,{text:'Асхана',color:C('#5a2f1a'),height:.7,offset:.74,depth:.04})}}
 // ---- 1 on Zharokov: the chemist under a deep dark board; the clinic: black frames, laths of wood, a step with a yellow edge
 {const W=wall('clN');if(W){const L=W.L;W.B(S.met,L/2,3.95,.6,L+.5,1.1,1.2,C('#2f3a37'));sign(kit,W,L/2+.6,6.4,3.95,{text:'ДӘРІХАНА • АПТЕКА',color:C('#2f3a37'),height:.8,offset:1.22,depth:.04});displayWindow(kit,W,3.2,4.4,{trade:'pharmacy',offset:.2});displayWindow(kit,W,L-3.2,4.4,{trade:'pharmacy',offset:.2});for(const e of[.45,5.8,L-5.8,L-.45])W.B(S.trim,e,1.6,.12,.7,3.6,.24,C('#b98a45'));W.B(S.trim,L/2,-.1,.06,L,.9,.14,STONE)}
  const E=wall('clE');if(E){const L=E.L,x=c=>c+61.5;for(const[c,w]of[[-20.4,3.2],[-27.2,2.8],[-33.4,2.6],[-40.6,2.8]])laths(kit,E,x(c),w,{bottom:.42});for(const[c,w]of[[-23.6,2.8],[-30.4,3],[-37,4],[-44.2,3.8]])black(kit,E,x(c),w);
   E.B(S.met,x(-33),3.75,.5,29,.7,1,C('#3a3f42'));sign(kit,E,x(-30),6.6,3.75,{text:'Тіс емханасы',color:C('#17707a'),height:.6,offset:1.02,depth:.04});E.B(S.trim,x(-33.2),.06,1.1,28.6,.34,2.2,[.4,.39,.37]);E.B(S.trim,x(-33.2),.16,2.16,28.6,.17,.12,C('#d9b400'));E.B(S.trim,x(-33.2),-.14,2.5,28.6,.24,.7,[.33,.33,.31]);
   for(let c=-49;c>-60;c-=3.6){E.B(S.trim,x(c),2.1,.05,1.7,1.7,.1,[.6,.59,.55]);E.B(S.gl,x(c),2.1,.1,1.4,1.4,.06,SMOKE)}conditioner(S,E,x(-46.8),3.4)}}
 // the cafe: a white wall, green cloth on posts before it, a low wall of brick with balls on its posts
 {const W=wall('cafe');if(W){const L=W.L,u0=7.6,u1=L+.8,N=[W.nx*.28,.96,W.nz*.28],w=(u1-u0)/6;W.B(S.trim,L/2,-.1,.06,L,.9,.12,STONE);
  for(let i=0;i<6;i++){const a=u0+i*w,b=a+w,c=GREEN.map(v=>v*(i%2?.88:1.08));S.trim.quad(W.at(a,2.55,3.7),W.at(b,2.55,3.7),W.at(b,3.6,.02),W.at(a,3.6,.02),N,null,c);S.trim.quad(W.at(b,2.53,3.7),W.at(a,2.53,3.7),W.at(a,3.58,.02),W.at(b,3.58,.02),N.map(v=>-v),null,c.map(v=>v*.6));W.B(S.trim,(a+b)/2,2.42,3.7,w,.28,.04,c.map(v=>v*1.2))}
  for(let i=0;i<=6;i++){const p=W.at(u0+i*w,-.3,3.55);rod(S.met,p,W.at(u0+i*w,2.6,3.55),.04,GREEN.map(v=>v*.6))}
  for(const[u,t]of[[3.6,'bakery'],[12.4,'cafe'],[21.8,'cafe'],[29.4,'cafe']])displayWindow(kit,W,u,3,{trade:t,bottom:.8,top:2.7});sign(kit,W,20,6,3.85,{text:'КОФЕЙНЯ',color:GREEN,height:.6,offset:.1,depth:.12});W.B(S.met,3.6,3.55,.4,5.4,.14,.8,GREEN)}
  const Q=wall('cafeW');if(Q){for(const u of[2.8,7.4]){Q.B(S.gl,u,1.8,.06,1.8,1.5,.06,SMOKE);Q.B(S.met,u,2.85,.35,2.3,.12,.7,GREEN)}}
  for(const[a,b]of WALL_S){const n=Math.round((b-a)/2.8),l=(b-a)/n;for(let i=0;i<=n;i++){const q=place(a+i*l,-14.9);if(q){q.B(S.trim,0,0,.45,.42,1.5,.42,BRICK,true);q.B(S.trim,0,0,1.24,.52,.09,.52,BRICK.map(v=>v*.7));if(i%2===0)globe(q,1.42,.16)}if(i<n){const m=place(a+(i+.5)*l,-14.9);if(m){m.B(S.trim,0,0,.2,l-.42,.9,.24,BRICK.map(v=>v*(.86+.2*rnd(i,a))),false);m.B(S.trim,0,0,.68,l-.42,.07,.32,STONE);for(const h of[.86,1.05])m.B(S.met,0,0,h,l-.42,.05,.05,BRICK.map(v=>v*.7))}}}}
  const g=place(930.4,-10.6);if(g){gatePost(g,BRICK,.6,1.1);globe(g,1.36,.2)}}
 // ---- 190: a way in under a white arch, shops in the ground floor
 {const W=wall('h190');if(W){const u=a=>a-948.8,P=outer(W,.55);W.B(S.trim,u(962.2),2.2,.27,4.2,4.7,.54,C('#cfcbc0'));archWindow(kit,P,u(962.2),.2,2.5,1.05,{bars:2,stone:C('#dedad0'),sill:false});P.B(S.trim,u(962.2),4.5,.1,4.6,.3,.6,C('#dedad0'));
  for(const[a,l,t,c,d]of[[957,4,'САЛОН КРАСОТЫ',C('#6b1f24'),'salon'],[1002.8,5.4,'ДӘРІХАНА • АПТЕКА',C('#1d7a44'),'pharmacy']]){W.B(S.met,u(a),3.75,.35,l,.85,.7,c);sign(kit,W,u(a),l-.5,3.75,{text:t,color:c,height:.62,offset:.72,depth:.04});for(const g of[-1,1])displayWindow(kit,W,u(a)+g*1.7,1.3,{trade:d,bottom:.8,top:2.9})}}}
 // ---- troughs of brick before the shop and the bank, a grey one in the park
 for(const[a,c,l]of[[798.4,31.2,3],[806.4,31.2,7],[837.2,32.6,6.4],[845.6,32.6,4.8]])planter(place(a,c),l,.8,.62,BRICK);planter(place(871.6,26.6),3,.9,.5,C('#8b8983'));
 // ---- between the two ways, and the signs
 kerbRing(place,EAST_ISLE);kerbRing(place,WEST_ISLE);passSign(place(850.6,5.2),1);passSign(place(831.6,7.4),-1);passSign(place(907.6,7.2),-1);
 roadSign(place(903.4,21.6),{kind:'bus',h:2.7});roadSign(place(904.6,-9.2),{kind:'bus',h:2.6,g:1});roadSign(place(928.4,-9.4),{kind:'parking',h:2.8,g:1});roadSign(place(807.4,-9),{kind:'parking',h:2.7,g:1});roadSign(place(743.4,24.2),{kind:'parking',h:2.7});
}
