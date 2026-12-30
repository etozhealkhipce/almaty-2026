// Zone nomad: Tole bi from Aitiev west to Sypataev, both sides, 454 m, the crossing with Auezov in the middle. Outlines, addresses, bus stops: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 6349993 of 14 November, 6198809 of 7 October (they see the north side) and 4980985 of 28 March 2022 (no leaves: the south side); Commons, 20 March 2025, two pictures of the southern pavement; the satellite for roofs, lawns, parking and the median.
// 181 with 5 and 3a on Auezov: three houses of 17 storeys, finished 2020 to 2023 (open pages of the complex). The frame is that of tole-bi-14.js: a = metres west along the street (276 to 730 here), c = metres north. Format: README.md here.
// On no picture: the walls of 174 and 176 behind the elms (a corner of one of them only), the yards, all backs. 177V stood in scaffolding in 2022: it is drawn finished, from the parts that were not covered. Signs carry the general words of the game.
import {F,SHOP} from './kit.js';import {C,PALE,DARK,STEEL,PANE} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {five,nine,stalin,door,board,bench,bin,walls,shopSigns,showcase,displayWindow,sign,streetObjects,roadSign,crossingArm,globeFence} from './street-kit.js';
import {at,paint,patch,crack,letter} from './tole-bi-14.js';
const U=[-.99519,.0977],WEST=264.4,EAST=84.4,NORTH=354.4,SOUTH=174.4;
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p));
/** 0…1 from a number, always the same */
const rnd=(i,k=0)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
/** an outline whose sides are cut into short pieces: the plain style (4) puts garage doors on long ones */
const ring=(a0,a1,c0,c1,m=4.7)=>{const P=[[a0,c0],[a1,c0],[a1,c1],[a0,c1]];return P.flatMap((p,i)=>{const q=P[(i+1)%4],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/m);return Array.from({length:n},(_,k)=>at(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n))}).flat()};

// ---------------------------------------------------------------- houses
const GRAPHITE='#454b53',TOWER={kind:3,k:11,lv:17,h:56,sd:.9,wall:GRAPHITE,shape:0,bare:true};
export const houses=[
 // north: the bank 177A, 177V, the brick restaurant and the hotel behind it, 181 are built below in the place of the map's boxes
 ...[[303,45],[346,43],[380,44],[408,44],[511,45],[500,91],[640,60]].map(p=>[...at(...p),{gone:true}]),
 [...at(332,69),nine({wall:'#c4af95',sd:.72})],[...at(416,72),five('brick',{wall:'#bd9878',h:17.6,sd:.4,balconies:false,plinth:'#7a6a5e'})],[...at(383,71),five('panel',{wall:'#b7aa97',sd:.7})],
 [...at(506,142),{...TOWER,sd:.86}],
 [...at(557,52),{lv:1,kind:4,k:4,sd:.4,wall:'#4a4d50',h:7.4,shape:0,roof:'#4b4d50'}],
 // south: the kiosk beside 160, the round shop at the corner, brown brick behind it, the long market hall, two-storey houses behind elms
 [...at(438.5,-34),{lv:1,kind:1,k:3,sd:.4,wall:'#6e5a4e',h:3.7,shape:0,roof:'#7a5748',shops:1}],
 [...at(520,-35),{lv:1,kind:1,k:3,sd:.3,wall:'#55595e',h:5.6,shape:0,roof:'#a9aaa6',shops:1}],
 [...at(518,-66),F(.7,'#8a6c5c')],[...at(534,-73),F(.62,'#8a6c5c')],[...at(498,-82),F(.75,'#917362')],
 [...at(566,-55),SHOP(2,'#c9b894',{h:6.6,roof:'#9fb0b8'})],
 [...at(595,-29),stalin({lv:2,h:7.4,wall:'#cdb48a',roof:'#6b4236',plinth:'#7f705e'})],
 [...at(631,-30),{lv:2,kind:1,k:8,sd:.35,wall:'#b9a184',h:7.6,shape:2,roof:'#ad352c'}],
 [...at(646,-30),SHOP(1,'#a59c8e',{h:4.4,roof:'#8b979c'})],[...at(654,-30),SHOP(1,'#968d80',{h:4.7,roof:'#7f8a90'})],
 [...at(668,-30),{lv:2,kind:1,k:8,sd:.6,wall:'#a3978a',h:7.4,shape:2,roof:'#7b4a35'}],[...at(641,-43),{lv:1,kind:4,k:8,sd:.5,wall:'#a89c8c',h:4.4,shape:0,roof:'#8b8f8e'}],
 [...at(705,-39),stalin({lv:2,h:8,wall:'#dbb766',roof:'#82908c',plinth:'#8a7a5e'})]];
export const build=[
 {ring:ring(280.4,326.4,39.4,52),kind:4,k:4,sd:.5,lv:1,h:5.5,wall:'#d8c6a2',shape:0,roof:'#7c8488'},
 {ring:ring(329.2,364,34.8,52),kind:4,k:4,sd:.5,lv:1,h:10.8,wall:'#cbc3b1',shape:0,roof:'#77828a'},
 {ring:ring(370,391,37.6,51.6),kind:4,k:4,sd:.4,lv:1,h:4.3,wall:'#b3a48e',shape:0,roof:'#858b8e'},
 {ring:ring(391,424.5,37.4,50.4,60),kind:4,k:0,sd:.12,lv:1,h:4.7,wall:'#8a6656',shape:0,roof:'#7e858a',balconies:false},
 // 181: two storeys of glass under a tower; 5 on Auezov beside it
 {ring:ring(486.6,536.7,32.2,58,60),kind:4,k:4,sd:.5,lv:2,h:7.7,wall:'#3a3d41',shape:0,roof:'#6c6f70',one:'tole-bi-15 181'},
 {ring:ring(488.2,535.6,36.2,57.4,60),...TOWER,one:'tole-bi-15 181',far:{k:11,lv:17,h:56,wall:'#8b969c'}},
 {ring:ring(486.5,514,78.4,104.6,60),...TOWER,sd:.93,far:{k:11,lv:17,h:56,wall:'#84979c'}},
 // the eastern half of the old carpet factory in its white skin
 {ring:ring(576.6,696.6,43,75,60),kind:1,k:15,sd:.8,lv:1,h:12.6,wall:'#dddcd8',shape:0,roof:'#9ba3a6'}];
export const fronts=[[287,39.4,5],[322,39.4,1],[346.6,34.8,11],[374,37.6,0],[383,37.6,58],[398,37.4,1],[561,37.4,11],[551,37.4,11],
 [592,-19.8,1],[602,-19.8,4],[626,-20.6,1],[636,-20.6,8],[668,-20.9,0],[662,-20.9,2],[561,-21.3,31],[571,-21.3,4]].map(([a,c,k])=>door(at(a,c),k));

// ---------------------------------------------------------------- the ground
/** where the asphalt really ends (a kerb of the map goes only when the middle of its edge lies inside, so two rings follow a whole edge in a sliver): cars stand square to the kerb before the restaurant, before 185 and before the round shop, along it before the mall */
export const wide=[[at(382,16),at(431,16),at(429.5,27.3),at(384,27.3)],[at(478.4,16),at(568.3,16),at(568,18.4),at(567.2,26.6),at(546.6,26.6),at(545.2,17.75),at(486,17.6),at(478.4,17.4)],[at(575,16),at(695,16),at(693.5,21),at(577,21)],[at(488,-4),at(541,-4),at(539,-12.6),at(490,-12.6)],[at(588.5,-4),at(677.2,-4),at(677.2,-5.95),at(619,-5.95),at(617,-7.7),at(590.4,-7.7),at(588.5,-5.95)]];
export const asphalt=[strip(311.5,440.2,5.8,8),strip(553,740,7.2,8.7)];
/** lawns with paths between them before the mall */
export const lawn=[strip(578.5,637.6,24,31),strip(578.5,637.6,33,41.4),strip(642,691,24,31),strip(642,691,33,41.4)];
const MEDIAN=[[481,6.6],[482.2,6.1],[545,6.1],[562,3.5],[600,3.3],[780,3.3],[819,4.1],[832,6.4],[833,7.4],[832,8.6],[819,10.1],[500,10.1],[482.4,9.3],[481,8.6]];
/** the raised strip between the two ways, and its blunt nose east of the crossing */
export const ground=[[2,line(...MEDIAN)],[2,strip(439,452.4,6.5,9)]];
/** first the strips of soil with trees: no ditch on any picture */
export const inlay=[...[[286.6,383.8,16.9,20.2],[430.9,436.2,16.9,20.6],[487,545.6,16.9,20.7],[286.8,314,-8,-3.4],[314,438.6,-6.45,-3.1],[555.6,678.3,-8.6,-5],[683,725.4,-8.6,-5]].map(q=>[0,strip(...q),null,true]),[0,strip(704.5,729.5,24.6,40.6)],[2,strip(281.4,328.6,31.8,39.5)],[2,[at(328.6,28.5),at(341,28.5),at(341,21.4),at(383.4,21.5),at(383.4,37.7),at(364.2,37.7),at(364.2,34.9),at(328.6,34.9)]],[2,strip(383.4,431.4,27.4,37.6)],
 [2,[at(486.8,28.6),at(508,28.6),at(508,21.4),at(545.4,21.6),at(545.4,37.3),at(537,37.3),at(537,32.3),at(486.8,32.3)]],[2,strip(545.4,567.4,26.7,37.5)],[2,strip(343.4,358.4,16.9,22.6)],[2,strip(510.4,527.4,16.9,21.8)],
 [2,strip(490,545.6,-13.8,-12.7)],[2,strip(505.8,548,-23.5,-13.9)]];
export const clear=[strip(281,383,20,39),strip(383,432,16.6,37),strip(486,509,29,32),strip(509,546,20.5,37),strip(545.4,568,16.6,37),strip(574,696,17,43),strip(702,737,21,42.6),strip(486,549,-23,-4.6),strip(478,836,3.4,10.4),strip(400,441,5.6,9.4),strip(556,577,-21,-8),strip(584,619,-8.3,-4),strip(327,343,-9.8,-8.4),strip(669,675,-12,-6)];
/** the rule for young trees keeps off: every tree before the mall is written down here */
export const noTrees=[[-4392,738,-4232,790]];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // north, from Aitiev: old elms beside the poles, the big one behind the bus shelter
 [286.6,18.7,16.5,'street'],[293.8,18.4,13,'elm'],[301.4,18.8,9.5,'elm'],[318.2,18.5,12,'elm'],[331.6,18.6,7.5,'birch'],[340.6,33.4,8.5,'elm'],[368.4,24.6,17.5,'street'],[375.4,19.3,12.4,'elm'],[379.8,30.5,11,'elm'],
 // the corner garden before Auezov
 [434.6,25.4,12.5,'elm'],[437.2,31.6,14,'elm'],[442.8,29,11.5,'oak'],[445.6,34.6,13,'elm'],[438.6,38.4,9.5,'elm'],[433.6,19,9,'birch'],[448.8,39.8,10.5,'elm'],
 // the bed at 181
 [489.6,24.4,11.5,'elm'],[494.8,26.2,9,'elm'],[499.2,24.2,12.5,'elm'],[505,26,7,'birch'],[524.4,19.1,6,'oak'],[538.6,19.2,9.8,'elm'],
 // south, east of Auezov: a pair of old trees between two young ones
 [404.6,-5.3,15.5,'street'],[412.4,-11.6,13.5,'elm'],[420.6,-12.4,16,'street'],
 // south, from 172 on: old elms on both sides of the pavement, no wall is seen through them
 [579.4,-13.4,16.4,'street'],[588.8,-12.6,14.2,'elm'],[593.6,-15.6,17.4,'street'],[606.4,-12.8,15.6,'street'],[611.8,-16.2,13,'elm'],[617.2,-13,17.8,'street'],[624.6,-7,15,'elm'],[627.4,-14.6,16.2,'street'],[634.8,-12.4,12.2,'elm'],[643.2,-15.2,17,'street'],[650.8,-12.6,14.6,'elm'],[655,-16.4,15.8,'street'],[663.4,-12.8,13.4,'elm'],
 [679.8,-16.6,11.6,'elm'],[684.6,-12.6,16.8,'street'],[692.4,-15.4,13.8,'elm'],[699.6,-7.1,15.2,'street'],[701.8,-18.6,12,'elm'],[708.2,-13.2,17.2,'street'],[715.8,-20.4,10.4,'elm'],[718.6,-12.4,14.4,'street'],[721.4,-7,11.8,'elm']];
// the plantings of 2021 before the mall: thin young oaks in the east, narrow poplars in the west, with gaps
[[25.8,579.5,637,5.1,0],[29.6,581,637,5.6,1],[35.4,580,636,6.3,2],[39.6,584,637,7.1,3],[25.6,643.5,690,4.7,4],[29.4,643,690,5.2,5],[36.2,644,690,6.1,6],[26,705.6,729,3.5,7],[30.6,706,729,3.9,8],[35,705.8,729,4.2,9]].forEach(([c,a0,a1,step,k])=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k),q=rnd(i,k+31);if(p>.16){const west=a>704||a>655&&q>.55;TREES.push([+(a+q*.7).toFixed(2),+(c+(p-.5)*1.1).toFixed(2),+(west?4.6+q*3.4:4+q*4.6).toFixed(1),west?1:q>.5?'oak':q>.24?'birch':'elm'])}a+=step*(.72+.56*q)}});
const HEDGE=[];for(const[a0,a1,c]of[[641,657,-12.1],[688.6,719.6,-11.9],[487.4,507.4,23.1],[436,447,24.6]])for(let a=a0,i=0;a<a1;a+=1.15,i++){const k=rnd(a,c);if(k>.12&&!TREES.some(t=>Math.hypot(t[0]-a,t[1]-c)<1))HEDGE.push([a,c-k*.3,.7+k*.4,4])}
// round shrubs in the row before the round shop
for(const[a,h]of[[509,1.7],[514.2,2.2],[518.8,1.5],[525,2],[529.6,2.3],[535.4,1.6],[541,2.1]])HEDGE.push([a,-15.4-rnd(a)*.4,h,4]);
export const trees=[...TREES,...HEDGE].map(([a,c,...o])=>[...at(a,c),...o]);
export const boards=[board(at(283.6,18.3),WEST,0,1),board(at(436.4,20.6),WEST,2,2),board(at(488.2,20.6),WEST,5,1),board(at(543.6,24.6),WEST,3,1),board(at(668.6,22.4),WEST,6,1),board(at(335,-9.2),EAST,1,1),board(at(442.6,-9.8),EAST,4,1),board(at(672,-9),EAST,7,1)];
export const wires=[{P:[...at(283,6.6),...at(438,7.4)],w:12.4}];
export const things=[bin(at(351,21.6),SOUTH),bin(at(521.6,21.6),SOUTH),bin(at(573.4,-11.6),NORTH),bench(at(512.4,29.6),SOUTH),bench(at(524.6,29.4),SOUTH),bin(at(518.2,29.7),SOUTH),bin(at(640.2,31.8),SOUTH),[...at(434.4,22.2),SOUTH,'cabinet_wide'],[...at(484.6,21.4),SOUTH,'cabinet']];
/** cars on the parking places, square to the kerb with some places free, and in a row along the lawn */
export const cars=[];{const row=(a0,a1,c,step,k,turn)=>{for(let a=a0,i=0;a<=a1;a+=step,i++){const q=rnd(i,k);if(q<.17)continue;const s=turn?(q>.6?-1:1):1,w=(q-.5)*.07;cars.push([...at(a+(q-.5)*.3,c+(q-.5)*.5),...(turn?[(-.0977+U[0]*w)*s,(-.99519+U[1]*w)*s]:U)])}};row(387.5,427,23.9,2.75,1,true);row(549.5,564.5,23.2,2.8,2,true);row(493.5,536,-9.4,2.8,3,true);row(582,690,19.7,6.1,4,false)}
/** the low wall of brown brick between the parked cars and the pavement */
const LOW=[[590.6,594.8],[597.2,606.4],[608.6,617]];
export const fences=[...LOW.map(([a,b])=>({kind:5,h:.6,P:line([a,-8.05],[b,-8.05])})),{kind:5,h:1.7,P:line([393,33],[407,33])},{kind:5,h:1.7,P:line([411,33],[423.6,33])}];
export const marks=[...[[296,14.6,5.2,1.6,.34],[333,1.6,3.4,2.2,.36],[366,12.6,8.2,.9,.42],[404,3.6,2.8,2.4,.32],[425,15.4,4.6,1.4,.38],[497,3.2,6.4,1.1,.4],[528,15.6,3.2,2.3,.34],[566,-1.4,4.4,1.7,.36],[612,13.2,7.8,.9,.42],[644,-3.4,2.6,2.2,.3],[676,16.8,4.8,1.5,.38],[708,.4,3.6,2,.34]].flatMap(p=>patch(...p)),
 ...[[[318,11.6],[322,11.9],[326.4,11.4],[331,11.8]],[[389,16.8],[389.7,13.9],[389.1,10.8]],[[520,13],[520.6,10.6]],[[588,17.4],[592,17.1],[597,17.6]],[[655,1.8],[655.8,-1],[655.2,-4]]].flatMap(crack),...[[300,16.2],[596,17.4],[690,17.4]].flatMap(([a,c])=>letter(a,c,-1)),...[[520,-3.9],[640,-4],[352,-2.1]].flatMap(([a,c])=>letter(a,c,1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from outside */
const WALL={bank:onWall([303,45],[326.4,39.4],[280.4,39.4]),v177:onWall([346,43],[364,34.8],[329.2,34.8]),v177e:onWall([346,43],[329.2,34.8],[329.2,52]),row:onWall([380,44],[391,37.6],[370,37.6]),fort:onWall([408,44],[424.5,37.4],[391,37.4]),fortW:onWall([408,44],[424.5,50.4],[424.5,37.4]),hotel:onWall([416,72],[428.3,59.2],[405.5,58.3]),
 pod:onWall([511,34],[536.7,32.2],[486.6,32.2]),podE:onWall([511,34],[486.6,32.2],[486.6,58]),podW:onWall([511,34],[536.7,58],[536.7,32.2]),
 ts:onWall([511,45],[535.6,36.2],[488.2,36.2]),te:onWall([511,45],[488.2,36.2],[488.2,57.4]),tw:onWall([511,45],[535.6,57.4],[535.6,36.2]),tn:onWall([511,45],[488.2,57.4],[535.6,57.4]),bs:onWall([500,91],[514,78.4],[486.5,78.4]),be:onWall([500,91],[486.5,78.4],[486.5,104.6]),
 s185:onWall([557,52],[567.6,37.6],[546.4,37.3]),mall:onWall([640,60],[696.6,43],[576.6,43]),mallE:onWall([640,60],[576.6,43],[576.6,75]),
 k160:onWall([360,-37],[291.2,-30.3],[433.2,-29.3]),round:onWall([520,-35],[505.7,-23.6],[545.3,-23.7]),r1:onWall([520,-35],[499.9,-31.6],[505.9,-31.4]),r2:onWall([520,-35],[494.4,-35.6],[499.9,-31.6]),r3:onWall([520,-35],[491.6,-40.4],[494.4,-35.6]),r4:onWall([520,-35],[491.1,-52.8],[490.8,-43]),
 hall:onWall([566,-55],[556.8,-21.3],[576.9,-21.1]),h172:onWall([595,-29],[585.4,-19.8],[608.3,-19.7]),h174:onWall([631,-30],[620.3,-20.5],[641.7,-20.7]),h176:onWall([668,-30],[658.1,-20.9],[678.2,-21.1])};
const RED=[.3,.028,.03],GREEN=[.03,.2,.09],BLUE=[.03,.07,.18],PINK=[.42,.09,.2],BRICK=C('#7c665b'),CREAM=C('#d8d2bf'),TEAL=C('#238a98'),TIN=C('#63423a'),GLASS=[.075,.11,.145],SMOKE=[.06,.075,.085],OCHRE=C('#a8834f'),STONE=C('#77736c');
/** a front of the new houses: cream frames round tall glass between strips of graphite, the three upper storeys in turquoise */
function frames(kit,W,n,from,H=56){const{S}=kit,fh=(H-1)/17,step=W.L/n,w=step*.6;
 for(let i=0;i<n;i++){const u=step*(i+.5)+(i%2?-.25:.3),l0=from/fh|0,h0=.7+Math.max(1,l0)*fh+.4,h1=.7+14*fh,h2=H-.6;
  curtain(kit,W,u,(h0+h1)/2,w-.5,h1-h0,3,Math.round((h1-h0)/fh/2),GLASS,[.12,.13,.14]);curtain(kit,W,u,(h1+h2)/2,w-.5,h2-h1,3,2,[.05,.13,.16],[.1,.14,.15]);
  for(const g of[-1,1]){W.B(S.trim,u+g*w/2,(h0+h1)/2,.24,.5,h1-h0+.6,.48,CREAM);W.B(S.trim,u+g*w/2,(h1+h2)/2,.24,.5,h2-h1,.48,TEAL)}
  for(let l=0;l*2*fh+h0<h1-1;l++)W.B(S.trim,u,h0+l*2*fh,.22,w,.42,.44,CREAM);W.B(S.trim,u,h1,.25,w+.5,.55,.5,TEAL);W.B(S.trim,u,h2,.25,w+.5,.5,.5,TEAL);
  // the strip beside it: turquoise above, a shelf at every second floor
  const e=u+w/2+(step-w)/2;if(e<W.L-.5){W.B(S.met,e,(h1+h2)/2+1.6,.05,(step-w)*.34,h2-h1-3.6,.1,TEAL)}}
 W.B(S.trim,W.L/2,H-.05,.12,W.L+.24,.5,.3,CREAM.map(v=>v*.8))}
/** a joint of tiles: thin dark lines over a wall */
const joints=(S,W,h0,h1,dh,du,c)=>{for(let h=h0;h<h1;h+=dh)W.B(S.trim,W.L/2,h,.012,W.L,.03,.03,c);for(let u=du;u<W.L-.2;u+=du)W.B(S.trim,u,(h0+h1)/2,.012,.03,h1-h0,.03,c)};
export function draw(kit){
 const{S,X,Z,here,y,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),nrm=W=>[W.nx,0,W.nz];
 // ---- 177A: a long cream front, one row of tall windows in blue and brown, a slope of red-brown tin
 {const W=wall('bank');if(W){const N=[W.nx*.3,.95,W.nz*.3],L=W.L,e0=[-.5,5.2,.9],R=[-7,8.1];S.trim.quad(W.at(e0[0],e0[1],e0[2]),W.at(L+.5,e0[1],e0[2]),W.at(L+.5,R[1],R[0]),W.at(-.5,R[1],R[0]),N,null,TIN);S.trim.quad(W.at(L+.5,5.3,-13),W.at(-.5,5.3,-13),W.at(-.5,R[1],R[0]),W.at(L+.5,R[1],R[0]),[-N[0],N[1],-N[2]],null,TIN.map(v=>v*.8));
  S.trim.quad(W.at(L+.5,5.2,.9),W.at(-.5,5.2,.9),W.at(-.5,5.1,0),W.at(L+.5,5.1,0),[0,-1,0],null,CREAM.map(v=>v*.5));W.B(S.met,L/2,5.17,.9,L+1,.16,.08,TIN.map(v=>v*.7));for(const g of[0,1]){const u=g?L+.02:-.02,n=[W.nz*(g?1:-1),0,-W.nx*(g?1:-1)],a=W.at(u,5.2,.2),b=W.at(u,5.2,-12.8),t=W.at(u,8,-7);S.trim.quad(g?a:b,g?b:a,t,t,n,null,C('#d8c6a2'))}
  W.B(S.trim,L/2,.35,.06,L,1.5,.14,STONE);W.B(S.trim,L/2,1.75,.05,L,.1,.12,CREAM.map(v=>v*.7));W.B(S.trim,L/2,4.85,.08,L,.4,.18,CREAM);
  for(let k=0;k<11;k++){const u=9.2+k*2.75;W.B(S.gl,u,3.2,.05,2.1,2.3,.08,SMOKE);for(const e of[-1.05,1.05])W.B(S.met,u+e,3.2,.09,.09,2.36,.1,DARK);for(const[e,c]of[[-.55,BLUE],[.02,[.13,.06,.035]],[.58,BLUE]])W.B(S.met,u+e*1.02,3.2,.1,.24,2.3,.05,c);W.B(S.trim,u+1.37,3.2,.05,.3,2.7,.12,CREAM)}
  W.B(S.met,4.4,3.5,.2,6,.85,.3,C('#c4591c'));sign(kit,W,4.4,4.6,3.5,{text:'БАНКОМАТ 24',color:C('#c4591c'),height:.62,offset:.38,depth:.04});for(const u of[8.2,22.1,40.4])W.B(S.met,u,2.6,.12,.1,5,.1,[.45,.43,.38])}}
 // ---- 177V: pale tiles, tall glass over a red canopy, stairs at the door
 {const W=wall('v177');if(W){const J=C('#968f80');joints(S,W,1.2,10.4,1.32,2.9,J);curtain(kit,W,16.8,7.2,15.4,4.2,9,1,SMOKE,DARK,CREAM);W.B(S.met,17.4,4.25,1.35,18.6,.75,2.7,C('#8b4a43'));W.B(S.trim,17.4,3.84,1.35,18.4,.06,2.6,[.3,.29,.27]);for(const u of[8.8,14.4,20.4,26])rod(S.met,[...W.at(u,-.3,2.4)],[...W.at(u,3.9,2.4)],.08,STEEL);
  curtain(kit,W,11.8,1.9,5.6,3,3,1,SMOKE,DARK);curtain(kit,W,23.4,1.9,5.2,3,3,1,SMOKE,DARK);displayWindow(kit,W,23.4,2.4,{trade:'clothes',offset:.2});W.B(S.trim,W.L/2,-.1,.07,W.L,1.1,.14,STONE);W.B(S.trim,W.L/2,10.65,.1,W.L+.3,.4,.4,C('#8f897b'));sign(kit,W,17.4,7,4.25,{text:'КИІМ • ОДЕЖДА',color:C('#8b4a43'),height:.66,offset:2.72,depth:.04})}
  const E=wall('v177e');if(E){joints(S,E,1.2,10.4,1.32,2.9,C('#968f80'));E.B(S.trim,E.L/2,-.1,.07,E.L,1.1,.14,STONE);curtain(kit,E,8.4,6.4,4.4,3,3,1,SMOKE,DARK)}}
 // ---- a row of small shops, then the restaurant like an old fort: brick with a toothed wall
 {const W=wall('row');if(W){for(const[u,l,t,c]of[[3.4,6,'ДОНЕР',RED],[10.2,6.6,'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',BLUE],[17.2,6.4,'Алма кафе',GREEN]]){W.B(S.met,u,3.65,.3,l,1.1,.5,c);sign(kit,W,u,Math.min(l-.4,5.4),3.65,{text:t,color:c,height:.74,offset:.57,depth:.04});displayWindow(kit,W,u-1.9,1.9,{trade:c===BLUE?'food':c===RED?'cafe':'bakery'})}W.B(S.trim,W.L/2,-.1,.06,W.L,1.1,.12,STONE)}
  for(const n of['fort','fortW']){const F_=wall(n);if(!F_)continue;const k=Math.round(F_.L/1.24);for(let i=0;i<k;i++)F_.B(S.trim,(i+.5)*F_.L/k,4.92,-.05,.7,.72,.42,BRICK.map(v=>v*(.88+.24*rnd(i,5))));F_.B(S.trim,F_.L/2,4.5,.08,F_.L+.1,.2,.26,BRICK.map(v=>v*.75));F_.B(S.trim,F_.L/2,-.1,.08,F_.L,1.2,.18,STONE);for(let u=.35;u<F_.L;u+=F_.L/8*.985)F_.B(S.trim,u,2.1,.12,.6,4.7,.26,BRICK.map(v=>v*.92))}
  const G=wall('fort');if(G){sign(kit,G,17,7.4,6.1,{text:'РЕСТОРАН',color:C('#7c1f1c'),height:1.2,offset:.12,depth:.2});for(const u of[14.4,19.6])G.B(S.met,u,5.35,.02,.09,1.1,.09,DARK)}}
 for(const[a,l]of[[400,14],[417.3,12.6]])globeFence(place(a,33),l);
 // ---- the hotel behind: a deep ochre cornice under a slope of red tin
 {const W=wall('hotel');if(W){const L=W.L;W.B(S.trim,L/2,16.2,.6,L+.4,1.9,1.2,OCHRE);S.trim.quad(W.at(-.4,17.15,1.4),W.at(L+.4,17.15,1.4),W.at(L+.4,18.7,-1.6),W.at(-.4,18.7,-1.6),[W.nx*.46,.89,W.nz*.46],null,TIN);S.trim.quad(W.at(L+.2,17.1,-1.6),W.at(-.2,17.1,-1.6),W.at(-.2,18.7,-1.6),W.at(L+.2,18.7,-1.6),[-W.nx,0,-W.nz],null,TIN);for(let l=0;l<3;l++)W.B(S.trim,L*.34,6.1+l*3.3,.5,L*.6,.9,1,PALE);for(let l=0;l<3;l++)showcase(kit,W,L*.34,L*.6,{bottom:6.55+l*3.3,top:8.6+l*3.3,depth:.95})}}
 // ---- 181: the podium, red boards in the east, dark ones in the west; the tower
 for(const[n,u0,u1,c]of[['pod',25,50.1,RED],['podE',0,15,RED],['pod',0,25,[.07,.075,.08]],['podW',14,25.8,[.07,.075,.08]]]){const W=wall(n);if(!W)continue;const u=(u0+u1)/2,l=u1-u0,k=Math.round(l/3);
  curtain(kit,W,u,2.05,l,3.1,k,1,GLASS,DARK);curtain(kit,W,u,5.05,l,1.9,k,1,GLASS,DARK);W.B(S.met,u,3.85,.5,l,.62,.9,c);W.B(S.met,u,6.75,.75,l+(c===RED?.5:0),1.3,1.5,c);W.B(S.trim,u,.2,.1,l,.7,.2,STONE);W.B(S.trim,u,7.45,.72,l+.4,.12,1.5,[.2,.2,.2]);for(let i=0;i<=k;i+=2)W.B(S.met,u0+.1+i*(l-.2)/k,3.2,.16,.2,6.4,.24,DARK)}
 {const W=wall('pod');if(W){sign(kit,W,41,8,6.75,{text:'ДҮКЕН • МАГАЗИН',color:RED,height:.95,offset:1.52,depth:.04});sign(kit,W,30.5,6.6,6.75,{text:'СУПЕРМАРКЕТ',color:RED,height:.95,offset:1.52,depth:.04});sign(kit,W,45,4.6,3.85,{text:'БАНК',color:RED,height:.5,offset:.97,depth:.04});sign(kit,W,8,5.8,3.85,{text:'КОФЕЙНЯ',color:GREEN,height:.55,offset:.97,depth:.04});sign(kit,W,17.5,5.4,3.85,{text:'Телефоны • Ремонт',color:C('#b98a1c'),height:.55,offset:.97,depth:.04});for(const[u,t]of[[4.6,'cafe'],[13,'showcase'],[28,'food'],[37,'showcase'],[47,'bank']])displayWindow(kit,W,u,2.6,{trade:t,offset:.2})}
  const E=wall('podE');if(E)sign(kit,E,7.4,7.6,6.75,{text:'ДҮКЕН • МАГАЗИН',color:RED,height:.95,offset:1.52,depth:.04})}
 for(const[n,k,f]of[['ts',5,7.8],['te',2,7.8],['tw',2,7.8],['tn',4,3],['bs',3,3],['be',3,3]]){const W=wall(n);if(W)frames(kit,W,k,f)}
 // ---- 185: a dark box with boards as high as its upper half
 {const W=wall('s185');if(W){const L=W.L;for(const[u,l,h,hh,c]of[[5.4,10.2,5.4,3,C('#2f7a3a')],[15.9,10,5.8,2.2,C('#23407e')]])W.B(S.met,u,h,.35,l,hh,.6,c);sign(kit,W,5.4,8.6,5.7,{text:'Телефоны • Ремонт',color:C('#2f7a3a'),height:1.3,offset:.68,depth:.04});sign(kit,W,15.9,8.4,5.8,{text:'ДҮКЕН • МАГАЗИН',color:C('#23407e'),height:1.2,offset:.68,depth:.04});curtain(kit,W,L/2,2.1,L-.8,3.2,7,1,GLASS,DARK);W.B(S.trim,L/2,.1,.1,L,.9,.2,STONE);S.trim.quad(W.at(0,3.8,1.5),W.at(L,3.8,1.5),W.at(L,4.3,.1),W.at(0,4.3,.1),[W.nx*.34,.94,W.nz*.34],null,TIN.map(v=>v*.6));S.trim.quad(W.at(L,3.79,1.5),W.at(0,3.79,1.5),W.at(0,3.9,.1),W.at(L,3.9,.1),[0,-1,0],null,DARK)}}
 // ---- the mall: seams of its white skin, the folded corner with a screen of lamps, the way in under it
 {const W=wall('mall'),E=wall('mallE'),J=C('#a5a5a2');
  if(W){const L=W.L;for(let h=1.2;h<12.4;h+=1.4)W.B(S.trim,(L-13)/2,h,.012,L-13,.03,.03,J);for(let u=3.2;u<L-13;u+=3.2)W.B(S.trim,u,6.4,.012,.03,12,.03,J);W.B(S.trim,(L-8)/2,.1,.05,L-8,.9,.14,C('#8f8f8b'));W.B(S.trim,L/2,12.62,.06,L+.2,.24,.36,C('#c9c9c5'));sign(kit,W,L-15.5,8.6,13.9,{text:'СУПЕРМАРКЕТ',color:C('#a3161a'),height:1.6,offset:-.4,depth:.3});for(const u of[L-18.8,L-12.2])W.B(S.met,u,13,-.4,.12,1,.12,STEEL)}
  // the screen hangs over the corner, wide above and narrow below, in bands of violet and blue
  for(const[Q,dir,l]of[[W,-1,13],[E,1,11]]){if(!Q)continue;const u0=dir<0?Q.L:0,n=18,H0=3.9,H1=12.45;for(let i=0;i<n;i++){const h0=H0+(H1-H0)*i/n,h1=H0+(H1-H0)*(i+1)/n,w0=l*i/n+.3,w1=l*(i+1)/n+.3,m=5;for(let k=0;k<m;k++){const p=(t,w,h)=>Q.at(u0+dir*w*t,h,.12),a=p(k/m,w0,h0),b=p((k+1)/m,w0,h0),c=p((k+1)/m,w1,h1),d=p(k/m,w1,h1),q=rnd(i,l)*.8+rnd(i*7+k,l)*.2,v=i%3===2?[.2+.05*q,.19+.05*q,.27+.05*q]:[.07+.12*q,.07+.07*q,.16+.13*q];S.met.quad(...(dir<0?[b,a,d,c]:[a,b,c,d]),nrm(Q),null,v)}}
   Q.B(S.met,u0+dir*4.6,1.95,.1,8.6,3.3,.14,DARK);showcase(kit,Q,u0+dir*4.6,7.8,{bottom:.3,top:3.4,depth:.26});Q.B(S.trim,u0+dir*4.8,3.72,.5,9.4,.3,1,C('#b9b9b5'))}}
 // ---- a tall board with a map and lamps at the corner of the drive, a signpost of the parking behind it
 {const q=place(574.4,22.6);if(q){q.B(S.met,0,0,3.4,.55,7,1.7,[.045,.047,.05],false);for(const s of[-1,1]){q.B(S.met,s*.29,0,5.6,.03,1.8,1.46,BLUE);q.B(S.met,s*.29,0,2.9,.03,2.9,1.46,C('#6d3f6e'));q.B(S.met,s*.31,.1,5.75,.03,.24,.8,[.7,.7,.68]);q.B(S.met,s*.31,.1,5.75,.03,.8,.24,[.7,.7,.68]);q.B(S.met,s*.31,0,4.5,.03,.1,1.3,[.6,.6,.58]);q.B(S.met,s*.31,0,2.3,.03,1.2,.8,C('#b48a78'))}q.B(S.trim,0,0,.1,.9,.5,2.1,STONE);q.post(0,-.5,.45);q.post(0,.5,.45)}}
 // ---- 160: green awnings over dark shops near the crossing
 shopSigns(kit,wall,[['k160',44,58,3.35,1.5,C('#23603c'),C('#1f5535')],['k160',96,104,3.5,0,C('#2c3a66')]]);{const W=wall('k160');if(W)for(const[u,t]of[[47.4,'food'],[54.6,'salon'],[100,'office']])displayWindow(kit,W,u,2.8,{trade:t})}
 // ---- the round shop: white ribs lean out from the edge of the roof to the ground
 for(const n of['round','r1','r2','r3','r4']){const W=wall(n);if(!W)continue;const c=n==='round'?11:n==='r4'?3:2,P=(u,h,o)=>W.at(u,h,o);W.B(S.met,W.L/2,5.1,.45,W.L+.5,.9,.9,[.12,.125,.135]);W.B(S.trim,W.L/2,5.58,.5,W.L+.6,.1,1.1,C('#a9aaa6'));
  for(let i=0;i<c;i++){const u=(i+.5)*W.L/c,w=.13,q=[[.35,5.5],[1,5.5],[2.5,-.15],[1.9,-.15]],t=[W.nz,0,-W.nx];for(const s of[-1,1])S.trim.quad(...(s>0?[3,2,1,0]:[0,1,2,3]).map(k=>P(u+s*w,q[k][1],q[k][0])),t.map(v=>v*s),null,PALE);S.trim.quad(P(u-w,-.15,2.5),P(u+w,-.15,2.5),P(u+w,5.5,1),P(u-w,5.5,1),[W.nx*.97,.25,W.nz*.97],null,PALE);S.trim.quad(P(u+w,-.15,1.9),P(u-w,-.15,1.9),P(u-w,5.5,.35),P(u+w,5.5,.35),[-W.nx,0,-W.nz],null,PALE.map(v=>v*.7));const b=P(u,0,2.2);(kit.T.posts??=[]).push({x:b[0],z:b[2],r:.25,k:'post'})}}
 {const W=wall('round');if(W){for(const[u,l,t,c]of[[7,7.4,'Телефоны • Ремонт',BLUE],[17.6,6.6,'ДҮКЕН • МАГАЗИН',C('#1f6f86')],[30,8,'КОФЕЙНЯ',C('#5a2f1a')]]){sign(kit,W,u,l,7.15,{text:t,color:c,height:1.7,offset:-.6,depth:.3});for(const g of[-1,1])W.B(S.met,u+g*l*.36,5.95,-.6,.12,.9,.12,STEEL)}for(const[u,t]of[[6,'showcase'],[13.2,'clothes'],[20.4,'showcase'],[27.6,'cafe'],[34.8,'salon']])displayWindow(kit,W,u,3,{trade:t})}}
 // ---- the market hall 170: beige, pink and green boards, two vaults of blue glass on the roof
 {const W=wall('hall');if(W){const L=W.L;W.B(S.trim,L/2,6.35,.25,L+.3,.5,.6,C('#d6c9a6'));W.B(S.trim,L/2,.1,.08,L,.9,.16,STONE);W.B(S.met,5.6,3.75,.3,10.2,.95,.5,PINK);W.B(S.met,15.6,3.75,.3,8.2,.95,.5,GREEN);sign(kit,W,5.6,6.6,3.75,{text:'СҰЛУЛЫҚ • КРАСОТА',color:PINK,height:.74,offset:.57,depth:.04});sign(kit,W,15.6,6.4,3.75,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.74,offset:.57,depth:.04});
  for(const[u,l,h]of[[5.3,8.6,6.6],[14.8,8.6,6.5]]){const r=1.7,n=7,p=(t,e,k=1)=>W.at(u+e*l/2,h+Math.sin(t)*r*k,-2.4+Math.cos(t)*r*k);for(let i=0;i<n;i++){const a=i*Math.PI/n,b=a+Math.PI/n,m=(a+b)/2,N=[W.nx*Math.cos(m),Math.sin(m),W.nz*Math.cos(m)];S.met.quad(p(a,-1),p(a,1),p(b,1),p(b,-1),N,null,[.05,.15,.26].map(v=>v*(.9+.2*rnd(i,u))));for(let k=0;k<=4;k++)rod(S.met,p(a,-1+k/2,1.01),p(b,-1+k/2,1.01),.04,PALE);for(const e of[-1,1]){const c=W.at(u+e*l/2,h,-2.4),q=e>0?[c,p(a,e),p(b,e),c]:[c,p(b,e),p(a,e),c];S.met.quad(...(e>0?[q[0],q[2],q[1],q[0]]:[q[0],q[2],q[1],q[0]]),[W.nz*e,0,-W.nx*e],null,[.07,.17,.27])}}}}}
 // ---- 172: corners of dressed stone, a belt, a board over the door. 174 and 176: boards, on 176 three small gables
 {const W=wall('h172');if(W){const Q=C('#a98f66');for(const u of[.3,W.L-.3])for(let k=0;k<14;k++)W.B(S.trim,u,.4+k*.5,.05,k%2?.55:.75,.42,.12,Q);W.B(S.trim,W.L/2,3.8,.06,W.L,.22,.14,Q);W.B(S.trim,W.L/2,7.2,.14,W.L+.3,.3,.32,Q);}
  const A=wall('h174');if(A){W3(kit,A,RED,'РЕСТОРАН')}const B=wall('h176');if(B){W3(kit,B,C('#4d2a72'),'Дүкен 24/7');for(let k=0;k<3;k++){const u=B.L*(k+.5)/3,w=2.5,b=7.35,t=9.7,n=nrm(B),f=(x,h,o)=>B.at(u+x,h,o);S.trim.quad(f(-w,b,.12),f(w,b,.12),f(0,t,.12),f(0,t,.12),n,null,C('#5f3a2c'));for(const s of[-1,1]){const g=[f(s*w*1.1,b-.1,.35),f(0,t+.15,.35),f(0,t+.15,-4),f(s*w*1.1,b-.1,-4)];S.trim.quad(...(s>0?[g[0],g[3],g[2],g[1]]:g),[B.nz*s*.68,.73,-B.nx*s*.68],null,C('#6e4433'))}}}}
 // ---- the low brick wall on the south
 for(const[a,b]of LOW){const l=b-a,m=place((a+b)/2,-8.05);if(!m)continue;m.B(S.trim,0,0,.2,l,.7,.28,BRICK,false);m.B(S.trim,0,0,.56,l,.06,.34,BRICK.map(v=>v*1.2));for(const e of[-l/2,l/2])m.B(S.trim,e,0,.4,.5,1.3,.5,BRICK.map(v=>v*.9))}
 // ---- stone along the median, in lengths of 6 m with a joint; its nose with a striped plate and an arrow
 for(let i=0;i<MEDIAN.length;i++){const p=MEDIAN[i],q=MEDIAN[(i+1)%MEDIAN.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/6)),t=Math.atan2(-(q[1]-p[1]),q[0]-p[0])*-180/Math.PI;for(let k=0;k<n;k++){const f=(k+.5)/n,m=place(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,t);if(m)m.B(S.trim,0,0,-.06,l/n-.02,.2,.18,C('#8d8b85').map(v=>v*(.88+.2*rnd(k,i))),true)}}
 for(const[a,c,g]of[[482.6,7.4,-1],[451.4,7.8,1]]){const q=place(a,c);if(!q)continue;q.post(0,0,.15);q.rod(S.met,[0,0,-.1],[0,0,2.3],.035,STEEL);for(let k=0;k<4;k++)q.B(S.met,g*.05,0,.55+k*.22,.03,.22,.42,k%2?DARK:C('#d99a12'),true);const f=(P,o,col)=>q.Q(S.met,P.map(([u,h])=>[g*o,u*g,1.95+h]),[g,0],col);for(const r of[0,.7854])f([0,1,2,3].map(k=>[.36*Math.cos(r+k*Math.PI/2),.36*Math.sin(r+k*Math.PI/2)]),.06+r*.01,C('#1553a8'));f([[-.2,.13],[-.13,.2],[.2,-.13],[.13,-.2]],.09,[.72,.72,.7])}
 // ---- two big yellow urns with flowers in the corner garden
 for(const[a,c]of[[446.4,25.6],[448.6,27.8]]){const q=place(a,c);if(!q)continue;for(const[h,r]of[[.3,.32],[.8,.42],[1.25,.5]])q.rod(S.trim,[0,0,h-.3],[0,0,h+.2],r,C('#c99a10'));for(let k=0;k<9;k++){const e=k*2.4,r=.12+.03*k;q.rod(S.trim,[Math.cos(e)*r*.5,Math.sin(e)*r*.5,1.4],[Math.cos(e)*r*1.5,Math.sin(e)*r*1.5,1.72+.1*(k%3)],.09,k%4===3?C('#a8553a'):C('#50682f').map(v=>v*(.8+.05*k)))}q.post(0,0,.5)}
 // ---- signs
 roadSign(place(312,18.4),{kind:'parking',h:2.7});roadSign(place(372,18.4),{kind:'parking',h:2.7});roadSign(place(580.6,22.4),{kind:'parking',h:2.8});crossingArm(place(485.4,18.6));roadSign(place(549,-7.6),{kind:'bus',h:2.6,g:1});
 // ---- red paint before Auezov, white slanting bars
 {const n=Math.round((437-300)/.75),w0=a=>6.55,w1=a=>6.55+Math.min(2.55,.15+(a-300)*.055),Y=.105;for(let i=0;i<n;i++){const a=300+i*.75,s=1.1,m=place(a,7);if(!m)continue;const p=(e,k)=>{const c=w0(e)+(w1(e)-w0(e))*k,[x,z]=at(e+s*k*(w1(e)-w0(e))/2.55,c);return[x-X,y(x,z)-Y,z-Z]};S.trim.quad(p(a,0),p(a+.75,0),p(a+.75,1),p(a,1),[0,1,0],null,i%4?[.19,.055,.045]:[.33,.3,.28]);S.trim.quad(p(a,1),p(a+.75,1),p(a+.75,0),p(a,0),[0,1,0],null,i%4?[.19,.055,.045]:[.33,.3,.28])}}
}
/** a two-storey shop house of the south side: a board, windows with goods, a plinth of stone */
function W3(kit,W,c,text){const{S}=kit;W.B(S.met,W.L/2,3.55,.25,W.L-1,.95,.4,c);sign(kit,W,W.L/2,6,3.55,{text,color:c,height:.76,offset:.47,depth:.04});W.B(S.trim,W.L/2,.2,.1,W.L,1.3,.2,STONE);for(const e of[2.2,W.L-2.2])displayWindow(kit,W,e,2.4,{trade:e<5?'cafe':'food'})}
