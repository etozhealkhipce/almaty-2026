// Tole Bi, segment 45 of 48: Kairbekov to Begalin, 283 m, both sides. The first 30 m (x < 740) belong to the hand-made centre: centreFix, src/city/centre.js; the rest is a street of the zone koktobe.
// Outlines, addresses, gates, benches: OpenStreetMap, December 2026. Looks: KartaView drives 7383897, 7383961, 7383913, 7383977 (11 June 2023), 7365849 (8 June 2023, west), 6193321 (October 2022, Kairbekov), only looked at; Esri satellite 2026, 0.3 m a pixel.
// Begalin 7 (12 storeys over a recessed ground floor, travertine, 2020): pictures from the air and the drawn fronts of its architects and of korter.kz. Its name on the wall is left out, and so is the painting on Kairbekov 70.
// Not on any picture: the walls of the houses behind the trees (Karmysov 5 and 6, the hall in the park, Begalin 9 and 9A); they are kept plain and take only the colour of their roofs.
import {HALL} from './kit.js';import {C,r2,tools} from './republic-parts.js';
import {fence,walls,centreWall,centreKit,streetObjects,streetLamp,roadPaint,roadSign,noStopSign,bendSign,passSign,laneMast,flowerBaskets,pylon,noiseFence,castFence,tinFence,stoneWall,raisedBoom,canopy,wallText,showcase,door,bench,bin} from './street-kit.js';
import {laySquare} from '../../square/streets.js';import {at as next} from './tole-bi-46.js';

const L0=Math.hypot(281,31),U=[281/L0,-31/L0],N=[-31/L0,-281/L0],A=[710,314];
/** a = metres from Kairbekov to the east, b = metres north of the line (710, 314) – (991, 283) */
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** where the tiles begin: x = 740 */
const edge=b=>30.2+.1103*b;

// ---- the carriageway. The map draws a lawn with a ditch between the two ways and the southern one 2 m too narrow; in life a kerb with two guard rails parts them
const MID=[[26,-.6],[40,-.75],[60,-1.1],[80,-.95],[92,-.8],[100,-.35],[110,.35],[120,1.2],[130,2.4],[140,3.5],[150,4.6],[160,5.3],[175,6],[190,6.15],[210,6.1],[230,6],[245,5.65],[260,4.95],[283,4.05],[291,3.95]],M=a=>mix(MID,a);
const SOUTH=[[31,-9.1],[44,-10.7],[60,-11],[76,-11.6],[90,-11.7],[100,-11.4],[110,-10.7],[120,-10],[130,-9],[140,-8],[150,-7],[160,-6.1],[175,-4.9],[190,-4.6],[205,-4.6],[220,-4.8],[240,-5.2],[255,-5.6],[268,-5.7],[274,-4.6]],KS=a=>mix(SOUTH,a);
const NORTH=[[30,10.2],[60,9.8],[80,9.8],[100,10.4],[120,10.8],[130,11.8],[140,12.6],[150,13.9],[160,14.5],[180,15.3],[200,15.5],[220,15.3],[235,15.7],[250,15.1],[270,14.4],[282,14.2]],KN=a=>mix(NORTH,a);
const steps=(a0,a1,d=10)=>{const o=[a0];for(let a=Math.ceil((a0+1)/d)*d;a<a1-1;a+=d)o.push(a);o.push(a1);return o};
/** a strip along the street between two lines f and g */
const strip=(a0,a1,f,g)=>[...steps(a0,a1).map(a=>[a,f(a)]),...steps(a0,a1).reverse().map(a=>[a,g(a)])];
const E1=next(12,4.9+.0178*12),toMine=([x,z])=>[(x-A[0])*U[0]+(z-A[1])*U[1],(x-A[0])*N[0]+(z-A[1])*N[1]],END=toMine(E1);
export const wide=[
 R([[edge(M(31)+.8),M(31)+.8],...steps(34,283).map(a=>[a,M(a)+.8]),[END[0],END[1]+.8],[288,10],...steps(34,283).reverse().map(a=>[a,mix([[34,6],[110,6.4],[140,9],[180,11],[283,10]],a)]),[edge(5.5),5.5]]),
 R([[edge(M(31)-.8),M(31)-.8],...steps(34,283).map(a=>[a,M(a)-.8]),[END[0],END[1]-.8],[288,-1],[276,-2],...steps(34,274).reverse().map(a=>[a,KS(a)]),[edge(-9),-9]]),
 // the ways in and out of the yard of Begalin 7, its yard before the shops, the car park at the corner
 R([[159,-5],[170.6,-4],[169.8,-9],[169,-13.6],[163.8,-13.6],[161.6,-9]]),R([[218.4,-3.6],[226,-3.8],[224.8,-9],[224,-13.6],[218.6,-13.6],[219,-9]]),
 R([[164,-13],[169,-13],[171,-16.9],[217.6,-16.9],[218.6,-13],[224,-13],[223.8,-22],[221,-24.9],[198,-24],[170,-23.2],[164.4,-18]]),R([[259.4,-15.2],[281,-15.2],[281,-25.4],[259.4,-25.4]])];
const G=(code,P)=>[code,R(P),null,true];
/** the concrete ditch between kerb and walk, in three pieces between the ways in */
const DITCH=[[77,158.6],[171,218],[226.4,272.6]];
export const inlay=[
 // the kerb between the guard rails, up to where the next piece goes on
 G(2,[[edge(M(31)+.82),M(31)+.82],...steps(34,150).map(a=>[a,M(a)+.82]),...steps(34,150).reverse().map(a=>[a,M(a)-.82]),[edge(M(31)-.82),M(31)-.82]]),G(2,[...strip(150,283,a=>M(a)+.82,a=>M(a)-.82).slice(0,-steps(150,283).length),[END[0]-2.6,END[1]+.82],[END[0]-2.6,END[1]-.82],...steps(150,283).reverse().map(a=>[a,M(a)-.82])]),
 // north: paving from the kerb, no ditch on any picture
 G(2,[[edge(10),10],...steps(33,106).map(a=>[a,KN(a)-.3]),...steps(33,106).reverse().map(a=>[a,KN(a)+2.6]),[edge(12.6),12.6]]),G(2,strip(124,200,a=>KN(a)-.3,a=>KN(a)+2.4)),G(2,strip(200,279,a=>KN(a)-.3,a=>KN(a)+2.4)),
 // the square over the river: the map lets the water begin 7 m too early
 G(2,[[83,15],[93,15.2],[97.5,17.9],[92.8,26.4],[84.6,23.4]]),
 // south: lawn as far as the river, then grass, ditch and walk
 G(0,[[edge(-9),-9],...steps(33,77).map(a=>[a,KS(a)]),...steps(33,77).reverse().map(a=>[a,mix([[33,-11.8],[44,-13.4],[77,-13.9]],a)]),[edge(-11.4),-11.4]]),
 G(2,strip(33,77,a=>mix([[33,-11.8],[44,-13.4],[77,-13.9]],a),a=>mix([[33,-15.8],[77,-16.7]],a))),G(2,box4(43,58.4,-19.7,-15.8)),
 ...DITCH.flatMap(([a0,a1])=>[G(0,strip(a0,a1,KS,a=>KS(a)-2.6)),G(3,strip(a0+.8,a1-.8,a=>KS(a)-.75,a=>KS(a)-1.75)),G(2,strip(a0,a1,a=>KS(a)-2.6,a=>KS(a)-5.2))]),
 // behind the new line of the walk the old one is a grass bank
 G(0,strip(171,218,a=>KS(a)-5.2,()=>-14.6)),G(0,strip(226.4,268,a=>KS(a)-5.2,()=>-14.6)),
 // the way to the door of the pavilion; the end of the last ditch at Begalin
 G(2,box4(33.1,34.9,-22.7,-15.7)),G(2,[[272.4,-5.4],[277,-4.2],[277,-7.4],[272.4,-8.4]]),G(2,[[272.4,-4.3],[275.4,-3.8],[275.4,-6],[272.4,-5.6]]),G(2,[[285,4.4],[294,4.6],[294,3],[285,2.9]]),
 // the yard of Kairbekov 70
 G(2,[[31.2,17.2],[48,17.4],[45,40],[32.6,40]])];
export const clear=[R([[25,-13],[44,-17.4],[76,-18],[100,-17.4],[130,-15.4],[160,-14.8],[226,-15.4],[281,-14.8],[279,20],[200,21.4],[160,20.6],[122,16],[88,16.6],[28,15.4]]),R(box4(82,97.4,14,27)),R(box4(42,58.6,-20,-15)),R(box4(38,40,-22,-20)),R(box4(59,64,-23,-18)),R(box4(154,172,-25,-13)),R(box4(108,121,-46,-31))];

// ---------------------------------------------------------------- the houses
const V=(a,b,lv,wall,roof,o)=>[...at(a,b),{lv,kind:0,k:13,sd:.4,wall,shape:1,roof,...o}],TRAV='#cbbfa8',BASE='#4a4643';
export const houses=[
 // Begalin 7: a storey is 3 m, thirteen rows with the shops below; its low wing with the shops
 [...at(212,-40),{lv:13,kind:4,k:10,sd:.35,wall:TRAV,h:40,shape:0,balconies:false,plinth:C(BASE)}],[...at(183,-29),{lv:2,kind:4,k:10,sd:.35,wall:'#c6baa4',h:7.4,shape:0,balconies:false,entrances:[],plinth:C('#6c645b')}],
 // the store with a gable to the street, the shed behind it, the hall in the park; Karmysov 12 is gone from the satellite picture
 [...at(151,-29),HALL(6.2,'#8d9294',{kind:4,shape:2,roof:'#59636a'})],V(157,-53,1,'#b5ab98','#66706f',{h:4.4}),[...at(95,-54),{lv:2,kind:4,k:8,sd:.5,wall:'#c4b79d',h:8.4,shape:1,roof:'#5c676c'}],[...at(114.6,-38.6),{gone:true}],
 // Begalin street
 [...at(248,-81),{lv:4,kind:4,k:1,sd:.5,wall:'#c4ad89',h:16.6,shape:0,balconies:false,roof:'#87806f'}],V(252,-34,1,'#beb29b','#4f595b',{h:4.7}),V(267,-41,1,'#aaa79e','#8c9294',{k:15,shape:0,h:3.4}),
 [...at(303,-39),HALL(4.7,'#5b4a40',{kind:1,shape:0,roof:'#c5c4be'})],V(301,-72,2,'#c9bb9f','#3f7f62',{h:6.8}),V(299,-89,1,'#b9ae9b','#8b7f72',{h:4.6}),
 // north: Karmysov street, the long store behind the block wall, Kairbekov 55
 V(189,46,1,'#bdb39e','#8d9896',{h:4.8}),V(205,45,1,'#c8bda6','#3c67a0',{h:5}),[...at(249.6,60),HALL(6.4,'#b4aea0',{kind:7,shape:2,roof:'#bdb6a6'})],[...at(63,83),{lv:3,kind:4,k:7,sd:.4,wall:'#b8ac97',h:11,shape:0,roof:'#8f8e88'}]];
/** the shops of the low wing: groceries, coffee, chemist */
export const fronts=[door(at(191.6,-24.4),0),door(at(182.4,-24.1),1),door(at(173.6,-23.8),4)];
export const build=[
 // not on the map: the grey store and the white gate house behind the block wall, the roof beside Karmysov 5, the gate house, the booth and the shed of blocks on the south side
 {ring:flat(box4(247.8,268.8,21.7,27.9)),...HALL(6.6,'#87919a',{shape:0,roof:'#b9bfbf'})},{ring:flat(box4(270.2,276.8,20.7,28.1)),...HALL(4.3,'#c9ccca',{sd:.8,shape:0,roof:'#a9b2b5'})},
 {ring:flat([[165.5,43.5],[175.5,51.5],[180.6,43.4],[172.6,37]]),lv:1,kind:5,k:13,sd:.6,wall:'#b9ae9a',h:4.2,shape:0,roof:'#9aa3a4'},
 {ring:flat(box4(29.2,38.8,-29,-22.6)),lv:1,kind:1,k:4,sd:.4,wall:'#8d857b',h:3.9,shape:2,roof:'#3e5a48'},
 {ring:flat(box4(160.8,162.8,-16.8,-14.8)),lv:1,kind:1,k:4,sd:.3,wall:'#d0cfc9',h:2.8,shape:0,roof:'#a7a9a7'},{ring:flat(box4(214.4,217,-16.4,-14.2)),lv:1,kind:1,k:4,sd:.3,wall:'#4b403a',h:2.9,shape:0,roof:'#57514b'},
 {ring:flat(box4(269.2,272,-14.8,-12)),lv:1,kind:1,k:4,sd:.3,wall:'#8d8c87',h:2.6,shape:0,roof:'#6b5a4c'}];

// ---------------------------------------------------------------- what grows and stands
export const trees=[
 // north: clipped thujas before the rusty fence, the tree at the end of the concrete wall, elms, oaks and pines behind it
 ...[31.9,33.6,35.4,37,39.1,40.9,42.6,45].map((a,i)=>[a,15.9+(i%3)*.12,1.9+((i*7)%5)*.2,3]),[48.7,16.5,7.4,'elm'],[52.4,20.8,9.6,'elm'],[57.8,22.6,11.8,'elm'],[62.2,20.2,8.4,'oak'],[66.6,23.7,12.6,'elm'],[72.4,27.2,13.4,2],[75.2,23.9,7.6,'elm'],[80.4,32.4,14.6,2],[85.8,31.6,10.4,'elm'],[91.6,36.8,12,2],[101.8,42.4,9,'elm'],
 // the wedge between the street and Karmysov: elms, bushes, no row
 [131.6,20.9,3.2,4],[137.9,21.6,6.4,'elm'],[142.2,23.4,8.8,'elm'],[146.4,21.2,5.2,'birch'],[150.8,24.6,9.8,'elm'],[153.4,21.6,2.6,4],[157.2,23.2,7.6,'elm'],[160.6,26.7,10.4,'oak'],[162,21.9,6,'elm'],[168.6,24.6,8.2,'elm'],[174.8,26.2,6.8,'elm'],[181.4,24.4,9.4,'elm'],[188.2,27,7.2,'elm'],[197.6,24.8,8.6,'elm'],[201,27.2,10.2,'elm'],
 // bushes before the block wall
 [251.6,19.6,1.2,4],[255.4,19.9,1,4],[263.2,19.7,1.7,4],[265.7,19.6,2.1,4],[268.3,19.9,1.8,4],
 // south: young trees on the lawn, spruces and elms of the park behind the walk
 [47.2,-12.4,3.6,'elm'],[51.4,-12.9,4.8,'birch'],[53.9,-12.2,3.2,3],[58.6,-12.7,5.6,'elm'],[62.8,-12.9,4.2,'elm'],[65.1,-12.4,5.2,'birch'],[69.7,-12.9,3.8,3],[73.6,-12.8,4.9,'elm'],
 [27.8,-19,11.4,'elm'],[38.6,-18.7,13.2,'elm'],[41.6,-31.4,14.4,'elm'],[61.8,-20.8,9.8,'elm'],[79.2,-19.6,8.8,'elm'],[84.4,-21.4,11.6,'elm'],[90.2,-19.4,7.2,3],[95.6,-20.4,9.4,'elm'],[99.8,-23,12.2,3],[104.4,-19.4,6.6,'elm'],[109.6,-20.6,8.6,'elm'],[113.4,-18.4,5.4,'elm'],[117.8,-19.8,9.8,'elm'],[121.4,-18.2,7.4,'elm'],[128.4,-20.8,8,'elm'],[136.4,-22,10.4,'elm'],[107.2,-18.2,1.8,4],[115.6,-17.4,2.2,4],[122.7,-15.8,1.4,4],
 // young pines before the covered walk
 [173.4,-11.9,3.4,2],[176.6,-12.6,2.8,2],[180.9,-11.8,3.8,2],[184.1,-12.5,3.1,2],[189.3,-12,3.6,2],[193.8,-12.7,2.7,2],[198.2,-11.8,3.5,2],[205.4,-12.2,8.4,'elm'],[210.7,-12.9,10.2,'elm'],
 // the bank west of Begalin: old elms, low growth under them
 [229.6,-12.4,5.8,3],[234.2,-13,11.8,'elm'],[239.6,-12.1,9.2,'elm'],[243.4,-13.4,13.4,'elm'],[249.8,-12.6,10.6,'elm'],[254.6,-13.6,12.2,'elm'],[260.4,-12.4,6.8,'elm'],[265.8,-12.8,4.9,3],[232,-11.6,1.5,4],[246.8,-11.9,1.8,4],[257.3,-11.6,1.3,4],
 [240,-26.4,8.2,'elm'],[262.6,-29.2,7.8,'oak']].map(([a,b,...o])=>[...at(a,b),...o]);
const LAMPS=[46,86.4,130,171.2,212.4,257],TO_N=Math.atan2(N[1],N[0]);
export const median=[{x0:740,x1:991,a:TO_N,at:LAMPS.map(a=>at(a,M(a)))}];
/** lanterns at the railing of the river walk */
export const lamps=[[104.6,19.3],[118.2,26.3]].map(([a,b])=>streetLamp(at(a,b),TO_N,0));
export const things=[bench(at(88.6,16.4),186),bench(at(92,16.6),191),bin(at(90.3,16.7),186)];
const RAIL=steps(31,283,20),WALLN=[[46.8,17],[66,17.3],[71,20],[84,27.8],[113.4,45.6],[129.6,54.6]],RIVER=[[[92.6,26.8],[97.5,18.2],[130,37]],[[92.6,26.8],[130,48.3]],[[44.4,-19.8],[57,-19.8],[52.9,-30],[47.4,-41]],[[44.4,-19.8],[41.2,-30],[36,-41]]],STONE=[[124.4,-15.9],[143.2,-14.3]],NOISE=[[203.4,21.8],[246.8,21.6]],TIN=[163.6,203.2,21.5],RUST=[30.6,46.6,16.7];
export const fences=[
 ...[-1,1].map(g=>fence([...RAIL.map(a=>at(a,M(a)+g*.42)),next(8.1,5.044+g*.42)],3,.8)),
 // drawn below, these lines make them solid
 ...RIVER.map(P=>fence(R(P),5,1.1)),fence(R(NOISE),5,4),fence(R([[TIN[0],TIN[2]],[TIN[1],TIN[2]]]),5,2.3),fence(R([[RUST[0],RUST[2]],[RUST[1],RUST[2]]]),5,2.4),fence(R(STONE),5,2.4),
 fence(R(WALLN),1,2.2),fence(R([[247,20.7],[269.8,20.6]]),1,2.6),
 ...[[28.3,32.8],[35.2,43.4]].map(([a,b])=>fence(R([[a,-20.3],[b,-20.3]]),2,1.25)),...[[28,33],[35,43.6]].map(([a,b])=>fence(R([[a,-20.9],[b,-20.9]]),0,1.7)),fence(R([[171.6,-16.4],[213.6,-16.4]]),0,1.7),fence(R([[232,-44],[232,-25.6],[259,-25.8]]),4,2)];
export const cars=[...[[176,-18.1],[182,-18.2],[194.6,-18],[200.8,-18.2]].map(([a,b])=>[...at(a,b),...U]),...[[261.6,-22.6,1],[264.7,-22.4,-1],[267.7,-22.7,1],[270.8,-22.5,1]].map(([a,b,g])=>[...at(a,b),N[0]*g,N[1]*g]),...[[42.6,33.6],[42.2,28.6],[43.4,24]].map(([a,b],i)=>[...at(a,b),U[0]*(i%2?1:-1),U[1]*(i%2?1:-1)])];
const {line,patch}=roadPaint(at),Y=1,long=(f,a0,a1,c,w=.13)=>{const o=[],n=Math.max(1,Math.round((a1-a0)/8));for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;o.push(line([p,f(p)],[q,f(q)],w,c))}return o};
export const marks=[...patch(52,4,5,1.5,.32),...patch(94,-6.4,6,1.8,.38),...patch(127,6.8,4.2,1.6,.34),...patch(166,-1.8,6.4,2,.36),...patch(206,10.4,5,1.5,.32),...patch(246,.6,5.6,1.7,.36),
 ...long(a=>M(a)-1.15,32,283,Y),...long(a=>M(a)+1.15,32,283,Y),...long(a=>KN(a)-.55,32,104,0),...long(a=>KN(a)-.55,134,279,0),...DITCH.flatMap(([a0,a1],i)=>long(a=>KS(a)+.5,i?a0:33,a1,0))];

// ---------------------------------------------------------------- the picture
const WHITE=C('#dcdad2'),PALE=C(TRAV),DARK=[.045,.045,.05],BRONZE=[.075,.055,.07],GREY=C('#8d8a83'),BLUE=C('#1f5fa8'),IRON=[.022,.023,.025];
const WALL={n:[...at(212,-40),...at(228.59,-25.92),...at(196.94,-24.64)],e:[...at(212,-40),...at(227.71,-48.41),...at(228.59,-25.92)],wing:[...at(183,-29),...at(196.94,-24.64),...at(168.87,-23.66)],store:[...at(151,-29),...at(159,-16),...at(146,-15)],wash:[...at(303,-39),...at(314,-36),...at(291,-36)],booth:[...at(273.5,24),...at(270.2,20.7),...at(276.8,20.7)],cafe:[...at(34,-26),...at(38.8,-22.6),...at(29.2,-22.6)]};
/** Begalin 7: bronze glass on the rounded corners, a cornice, grey boxes of the air conditioners under the windows, a dark colonnade below */
function tower(kit,W){
 const{S}=kit;for(const k of['n','e']){const w=W(k);if(!w)continue;const n=k==='n',L=w.L,ends=n?[0,L]:[L];
  for(const u of ends){const c=u?L-1.7:1.7;w.B(S.gl,c,22,.3,3.4,33.6,.6,BRONZE);w.B(S.met,c,5.15,.36,3.5,.4,.7,[.11,.085,.08]);for(let l=2;l<=13;l++)w.B(S.met,c,.7+l*3-.1,.36,3.5,.34,.7,[.11,.085,.08]);for(const g of[-1.7,0,1.7])w.B(S.met,c+g,22,.38,.1,33.6,.66,DARK)}
  w.B(S.trim,L/2,39.5,.45,L+.9,1,.9,WHITE);w.B(S.trim,L/2,38.7,.2,L+.4,.35,.4,PALE.map(v=>v*.9));w.B(S.trim,L/2,4.5,.35,L+.6,.55,.7,PALE.map(v=>v*1.05));
  const m=Math.floor((L-.9)/3.2),bw=(L-.9)/m;for(let i=n?2:0;i<m-1;i+=2)for(let l=2;l<13;l++)if(((i*5+l*7)%11)>1)w.B(S.met,.45+(i+.5)*bw,.7+l*3+.35,.3,1.15,.6,.52,C('#8f8f8c').map(v=>v*(.86+.05*((i+l)%5))));
  // the recessed ground floor: shade between pale piers
  w.B(S.met,L/2,2.15,.12,L-.2,4.1,.24,[.03,.03,.033]);const p=n?7:4;for(let i=0;i<=p;i++)w.B(S.trim,.4+(L-.8)*i/p,2.2,.3,.7,4.3,.6,C('#8b8175'));for(let i=0;i<p;i++)w.B(S.gl,.4+(L-.8)*(i+.5)/p,1.85,.24,(L-.8)/p-1.6,2.5,.06,[.07,.085,.1])}
 {const w=W('wing');if(w){const L=w.L;w.B(S.trim,L/2,7.35,.3,L+.4,.6,.6,WHITE);w.B(S.trim,L/2,3.95,.14,L+.1,.4,.28,PALE);w.B(S.trim,L/2,.35,.06,L+.1,.75,.12,GREY)}}
}
/** the store with its gable, the car wash behind blue curtains, the white gate house with blue edges, the pavilion at the walk */
function small(kit,W){
 const{S}=kit;{const w=W('store');if(w){for(let u=.35;u<w.L;u+=.62)w.B(S.met,u,2.9,.03,.16,5.4,.05,C('#a3a7a6'));w.B(S.trim,w.L/2,.25,.06,w.L,.6,.12,GREY)}}
 {const w=W('wash');if(w){const L=w.L;w.B(S.met,L/2,4.1,.4,L+.5,1.1,.8,C('#3b2d27'));for(let i=0;i<=5;i++)w.B(S.met,.3+(L-.6)*i/5,1.8,.14,.35,3.6,.28,C('#4a3a33'));for(let i=0;i<5;i++){const u=.3+(L-.6)*(i+.5)/5,l=(L-.6)/5-.5;if(i===2){w.B(S.met,u,1.75,.05,l,3.4,.08,DARK);showcase(kit,w,u,l-.6,{bottom:.8,top:2.7,depth:.16});continue}w.B(S.met,u,1.75,.05,l,3.4,.08,[.035,.04,.05]);for(let k=0;k<7;k++)w.B(S.trim,u-l/2+(k+.5)*l/7,1.8,.1+.03*(k&1),l/7+.02,3.2,.05,BLUE.map(v=>v*(.75+.1*((k*3+i)%5))))}wallText(kit,w,'АВТОМОЙКА',L*.42,4.1,.62,C('#7fc3dd'),{offset:.85})}}
 {const w=W('booth');if(w){for(const u of[.08,w.L-.08])w.B(S.met,u,2.1,.06,.16,4.2,.12,BLUE);w.B(S.met,w.L/2,4.2,.06,w.L+.1,.18,.14,BLUE);w.B(S.met,w.L/2,3.05,.04,w.L,.1,.08,BLUE);for(let k=1;k<9;k++)w.B(S.met,w.L/2,k*.34,.015,w.L-.3,.03,.03,C('#a4aaab'))}}
 {const w=W('cafe');if(w){for(let k=1;k<8;k++)w.B(S.trim,w.L/2,k*.42,.02,w.L,.03,.04,C('#6b645b'));for(const u of[2.1,7.5])showcase(kit,w,u,2.1,{bottom:.9,top:2.5,depth:.14});w.B(S.met,4.8,1.3,.08,1.2,2.4,.12,C('#4a3428'));w.B(S.trim,4.8,-.2,.6,1.8,.8,1.1,GREY);wallText(kit,w,'КАФЕ',4.8,2.95,.42,C('#d9cfae'),{offset:.12})}}
}
/** the tall screen on the lawn: a map of the turn ahead to the west, a plain advertisement to the east */
function screen(kit,place){
 const a=39.4,b=-12.3,q=place(a,b);if(!q)return;const{S}=kit,G=C('#8b8882');q.B(S.trim,0,0,.2,1.1,.7,3,G,false);q.B(S.met,0,0,3.9,.5,6.9,2.4,DARK,true);q.post(0,0,.9);
 for(const g of[-1,1]){const w=centreWall(kit,at(a+g*.26,b-g*1.2),at(a+g*.26,b+g*1.2));if(!w)continue;const B=(u,h,o,l,hh,c)=>w.B(S.met,u,h,o,l,hh,.03,c);
  B(1.2,5.75,.02,2.1,2.6,C(g<0?'#2447a8':'#8f3b2c'));B(1.2,2.45,.02,2.1,3.1,C(g<0?'#c9c4b8':'#d3c39d'));
  if(g<0){wallText(kit,w,'8ОО М',1.2,6.6,.34,WHITE,{offset:.05});B(.85,5.35,.05,.16,.9,WHITE);B(1.2,5.85,.05,.86,.16,WHITE);B(1.55,5.5,.05,.16,.6,WHITE);for(let k=0;k<3;k++)B(1.55,5.22-k*.07,.05,.46-k*.15,.07,WHITE)}else wallText(kit,w,'ПАРК',1.2,5.75,.5,WHITE,{offset:.05});
  wallText(kit,w,'ЖАРНАМА',1.2,3.2,.24,C('#4a4640'),{offset:.05});for(const h of[2.5,2.15,1.8])B(1.2,h,.05,1.5-(h<2?.5:0),.12,C('#8a857b'))}
}
export function draw(kit){
 const{S,X,Z,here,y}=kit,{quad}=tools(kit),place=streetObjects(kit,at,U),{wall}=walls(kit,WALL);
 tower(kit,wall);small(kit,wall);screen(kit,place);
 for(const a of LAMPS)flowerBaskets(place,a,M(a));
 // ---- north: rusty sheets, the grey sheets, the fence against the noise, the railing of the river, signs
 tinFence(place,RUST[0],RUST[1],RUST[2],{h:2.4,color:C('#86431f')});tinFence(place,TIN[0],TIN[1],TIN[2],{h:2.3,color:C('#9da2a3'),seed:3});noiseFence(kit,R(NOISE),{h:4,bay:3.9});
 for(const P of RIVER)for(let i=0;i+1<P.length;i++)castFence(kit,at(...P[i]),at(...P[i+1]),{h:1.05,color:IRON,arc:false});
 // the mouths of the culvert: a parapet of concrete under the railing
 for(const[p,q]of[[[92.6,26.8],[97.5,18.2]],[[44.4,-19.8],[57,-19.8]]]){const P=at(...p),Q=at(...q),l=Math.hypot(Q[0]-P[0],Q[1]-P[1]),m=[(P[0]+Q[0])/2,(P[1]+Q[1])/2];if(here(...m))kit.box(S.trim,m[0]-X,y(...m)+.02,m[1]-Z,(Q[0]-P[0])/l,(Q[1]-P[1])/l,l+.8,.5,.5,C('#9a978f'),false)}
 for(const[a,b]of[[106.4,11.1],[98.6,11],[127.6,12.3]])bendSign(place(a,b,180),{side:-1});roadSign(place(122.6,12),{g:1,h:2.7});passSign(place(112.6,17.2),1);
 raisedBoom(place(278,19.2),C('#a5231c'),C('#d9a916'));
 // ---- south: signs on the outside of the bend, the wall of rough blocks, the covered walk, barriers of the yard
 for(const a of[96.4,108.8,121.6])bendSign(place(a,KS(a)-2.2),{side:-1});noStopSign(place(229.4,-7.3));
 {const[p,q]=STONE,P=at(...p),Q=at(...q),l=Math.hypot(Q[0]-P[0],Q[1]-P[1]),u=[(Q[0]-P[0])/l,(Q[1]-P[1])/l],n=[u[1],-u[0]],g=(t,v,o)=>{const x=P[0]+u[0]*t+n[0]*o,z=P[1]+u[1]*t+n[1]*o;return[x-X,y(P[0]+u[0]*t,P[1]+u[1]*t)-.25+v,z-Z]},dark={colors:[C('#4f4943'),C('#6d655c')],joint:C('#38332e'),w:.8,h:.42};
  if(here((P[0]+Q[0])/2,(P[1]+Q[1])/2)){for(const s of[1,-1])stoneWall(kit,0,l,(t,v,o)=>g(t,v,s*(.17+o)),()=>2.55,[n[0]*s,0,n[1]*s],dark);quad(S.trim,g(0,2.55,.24),g(l,2.55,.24),g(l,2.55,-.24),g(0,2.55,-.24),[0,1,0],C('#6b655d'));for(const e of[0,l/2,l]){const c=g(e,1.35,0);kit.box(S.trim,...c,u[0],u[1],.5,2.8,.5,C('#5a534c'),false)}}}
 canopy(place(187.4,-14.9),{l:28,w:2.1,h:2.9,edge:C('#5b5148'),deep:.22,posts:[-13.4,-8,-2.7,2.7,8,13.4].map(u=>[u,-.8])});
 raisedBoom(place(170.2,-14.4),C('#c9c8c2'),C('#b3261e'));raisedBoom(place(217.8,-13.4),C('#c9c8c2'),C('#b3261e'));
 // the green cross of the chemist over the booth
 {const q=place(215.7,-15.3);if(q){const c=C('#1f8a4c');q.rod(S.met,[0,0,2.8],[0,0,3.7],.04,IRON);q.B(S.met,0,0,4,.14,.95,.3,c,true);q.B(S.met,0,0,4,.14,.3,.95,c,true)}}
 // the mast of the power line in the park
 pylon(place(70,-26.4),{h:25});
}

// ---------------------------------------------------------------- the first 30 m, in the hand-made centre
const near=(e,a,b,d=2.5)=>{const p=at(a,b);return Math.hypot(e.mid[0]-p[0],e.mid[1]-p[1])<d};
const LOOKS=new Map([
 // Kairbekov 70: white boards under a red gable roof, small windows high up; the walls that the street sees are drawn below
 [49372,{lv:2,kind:4,k:8,sd:.4,wall:'#d9d8d2',h:6.6,shape:2,roof:'#94322b',blind:e=>near(e,29.8,26.4,3)||near(e,24.1,16.6,3)}],
 [49374,{lv:1,kind:1,k:8,sd:.5,wall:'#bfb39c',h:4.8,shape:1,roof:'#4b554e'}]]);
const GROUND=[{k:'road',P:R([[13.8,1.4],[30.8,1.2],[30.8,-3],[13.8,-3]])},{k:'pave',P:R([[26.2,M(26)+.82],[31,M(31)+.82],[31,M(31)-.82],[26.2,M(26)-.82]])},
 {k:'pave',P:R([[23.6,10.4],[31.6,10.15],[31.6,12.8],[23.6,12.8]])},{k:'soft',P:R([[23.6,-8.6],[30.6,-9.1],[30.6,-11.2],[24.8,-10.4]])}];
const KERBS=[[[31,M(31)+.82],[26.2,M(26)+.82],[26.2,M(26)-.82],[31,M(31)-.82]],[[31.6,10.15],[23.6,10.4]]].map(P=>R(P).flat()),MAST=[17.4,11.2];
export function centreFix(W0){
 const W=laySquare(W0,GROUND,KERBS),ab=t=>toMine([t[0],t[1]]),keep=t=>{const[a,b]=ab(t);return!(a>13.5&&a<32&&b>-3.4&&b<1.6)};
 const buildings=W.buildings.map(b=>{const l=LOOKS.get(b.id);return l?{...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape===2?'gabled':'hipped',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}}:b});
 const p=at(28.4,M(28)),TURN=Math.atan2(U[1],U[0]);
 return{...W,buildings,trees:W.trees.filter(keep),walls:[...(W.walls||[]),{x:p[0],z:p[1],ry:-TURN,hl:2.2,hw:.6}],streetPosts:[...(W.streetPosts||[]),[...at(...MAST),.2]],
  extra:[...(W.extra||[]),chunk=>drawCentre(centreKit(chunk,725,310,x=>x>705&&x<745))]};
}
function drawCentre(kit){
 const{S}=kit,place=streetObjects(kit,at,U),RAILS=C('#8f9393');
 // the ends of the two guard rails
 for(const g of[-1,1]){const q=place(28.6,M(28)+g*.42);if(!q)continue;q.B(S.met,.1,0,.62,4.2,.3,.06,RAILS,true);q.B(S.met,.1,g*.03,.62,4.2,.1,.08,RAILS.map(v=>v*.7),true);for(const u of[-1.7,.2,1.9])q.B(S.met,u,-g*.08,.35,.1,.8,.1,RAILS.map(v=>v*.8),false)}
 passSign(place(26.9,M(27)),-1);laneMast(place(...MAST),{side:1,g:1,reach:6.6,lanes:'ssr'});
 // Kairbekov 70, the wall to the yard: three windows under the eaves, one behind a shutter, an air conditioner, a grey foot
 {const w=centreWall(kit,at(29.4,16.4),at(30.2,36.4));if(w){for(const[u,l]of[[3.4,.9],[8.2,1.9],[13.4,1.9],[17.6,1.4]]){w.B(S.trim,u,4.7,.06,l+.24,1.3,.12,C('#c3c2bc'));w.B(S.gl,u,4.7,.12,l,1.06,.06,[.06,.07,.08])}w.B(S.met,8.2,5.05,.16,1.9,.45,.06,C('#b9b9b4'));w.B(S.met,11,5.3,.3,.85,.6,.36,C('#c4c4bf'));w.B(S.trim,w.L/2,.3,.06,w.L+.1,.7,.12,C('#8c8a84'))}}
 {const w=centreWall(kit,at(18.8,16.8),at(29.4,16.4));if(w){w.B(S.trim,w.L/2,.3,.06,w.L+.1,.7,.12,C('#8c8a84'));w.B(S.trim,w.L/2,3.5,.03,w.L,.05,.05,C('#bcbbb5'));for(const u of[.1,w.L-.1])w.B(S.met,u,3.2,.08,.12,6.2,.12,C('#a9a9a4'))}}
}
