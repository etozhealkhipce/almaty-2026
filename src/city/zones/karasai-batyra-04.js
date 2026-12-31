// Zone opera: Karasai Batyr street, fourth piece, from Abylai Khan avenue past Zheltoksan, Tchaikovsky and Nauryzbai Batyr to the park, both sides, 474 m. Here the street is an alley for walkers.
// Outlines, storeys, addresses, paths: OpenStreetMap, November and December 2026. Roofs, parked cars, the forecourt of the theatre: Esri World Imagery, taken before the alley was renewed.
// Looks, only looked at: 71 (six storeys of the series 158, round and square loggias), 69, 69A, 96 Maulenov, the building of 1932 at Nauryzbai: Vlast, 18 September 2020; its north wing also KartaView 6315609, November 2022;
// the theatre: Commons, 2023, Vlast 2020, a travel page of October 2025; 67, 121 and 132 Zheltoksan: KartaView 6046249 of September and 6315625 of November 2022; the Ambassador also Commons, 1997.
// The alley: renewed in 2025 as far as Nauryzbai (1865 m2 of pavers, 3120 m2 of asphalt, 18 benches, 28 lamps) and in 2026 beyond it (pinkish pavers, rows of shrubs): the city, July 2025 and October 2026.
// On no picture: the fronts of 65, 68, 150 and of 123 Zheltoksan towards the alley, the low houses along Nauryzbai and in the yards; they are plain on purpose. Busts and statues are left out. Format: README.md here.
import {C,r2,PANE} from './republic-parts.js';
import {dressed} from './opera-kit.js';
import {hash} from '../series.js';
import {five,stalin,walls,streetObjects,streetLamp,bench,bin,board,awning,loggiaStack,roundLoggias,kerbRing,roadSign,wallText,archWindow} from './street-kit.js';

/** a = metres west of (-963, 850) along the street, b = metres north of its line */
const LEN=Math.hypot(472,46),U=[-472/LEN,46/LEN],at=(a,b)=>r2([-963+U[0]*a-U[1]*b,850+U[1]*a+U[0]*b]),strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],flat=P=>P.flatMap(p=>at(...p)),box=(...s)=>strip(...s).flat();
/** the middles of the lanes: one before Zheltoksan, two behind it, one behind the theatre */
const line=P=>a=>{let i=0;while(i<P.length-2&&P[i+1][0]<a)i++;const[p,q]=[P[i],P[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const EAST=line([[-26,-5.3],[43,-4],[62,-4]]),NORTH=line([[104,1],[227,2.45],[231,2.45],[355,1.9]]),SOUTH=line([[103,-10.9],[227,-8.35],[231,-8.3],[352,-6.75]]),PARK=line([[386,6.1],[498,3.9]]);

// ---------------------------------------------------------------- houses
const office=o=>({lv:2,kind:4,k:12,sd:.6,h:7.4,shape:0,balconies:false,wall:'#b5ab98',roof:'#8b8a85',...o}),low=o=>({lv:1,kind:4,k:8,sd:.5,h:4.2,shape:1,balconies:false,wall:'#c0b091',roof:'#7a6e66',plinth:C('#7d766a'),...o});
export const houses=[
 // 65 and 67: four storeys each under one line of pale tin; 67 is ochre like its neighbour at the corner, the front of 65 is on no picture
 [...at(30,21),stalin({lv:4,h:13.9,sd:.55,wall:'#d8c193',plinth:'#857b6c',roof:'#b3b8b6'})],
 [...at(58,21),stalin({lv:4,h:13.9,sd:.35,wall:'#d9a862',plinth:'#7f6d5e',roof:'#aab1b0'})],
 // 132 Zheltoksan: peach plaster, shops below, white frames round the columns of loggias (drawn below)
 [...at(65,72),{lv:4,kind:3,k:0,sd:.5,h:14.2,shape:2,balconies:false,wall:'#d5a98c',plinth:C('#6e5a50'),roof:'#b9bcb8',shops:2}],
 // 121 Zheltoksan, the hotel Ambassador: three storeys, yellow with white trim, a brown foot
 [...at(114,70),stalin({lv:3,h:11.4,sd:.45,kind:4,wall:'#ddb044',plinth:'#6d3a2c',roof:'#a8a49a'})],
 // 69: 107 metres of four ochre storeys, white belts, a dark wooden eave
 [...at(160,22),stalin({lv:4,h:14,sd:.8,wall:'#dba85c',plinth:'#8f5f50',roof:'#96685a'})],
 // 150 Tchaikovsky under green tin, 69A yellow with a white cornice
 [...at(207,45),stalin({lv:2,h:8,sd:.6,kind:4,balconies:false,wall:'#cbb88d',plinth:'#7b7263',roof:'#6cab84'})],
 [...at(258,34),stalin({lv:2,h:8.4,sd:.4,kind:4,balconies:false,wall:'#d2a03c',plinth:'#7d6b52',roof:'#b7b6ae'})],
 // 71: a nine-storey series kept to six floors; brick-red tiles between white panels, the loggias are drawn below
 [...at(300,22),{lv:6,kind:3,k:0,sd:.8,h:18.7,shape:0,balconies:false,wall:'#b9836a',plinth:C('#8b857b'),roof:'#7d7d79',entrances:[273.6,291.2,308.8,326.4].map(a=>at(a,28))}],
 // the row along Nauryzbai: a low pavilion with green glass, then small houses
 [...at(345.5,30),low({shape:0,k:4,h:4.4,wall:'#c9c3b4',roof:'#9a968c'})],[...at(341,54),low({h:4.8,wall:'#b9aa8f',roof:'#7b5647'})],[...at(342.6,70),low({lv:2,h:7.4,wall:'#c8b893',roof:'#c0beb7'})],[...at(341.6,88),low({lv:2,h:7.4,wall:'#b9b1a2',roof:'#8f8c86'})],
 // 68: five storeys of pale brick, a flat sand-coloured roof
 [...at(203,-28),five('brick',{wall:'#b6a288',plinth:'#7a7166',sd:.3,h:16.6,shape:0,roof:'#c6bba6'})],
 // 123 Zheltoksan: six storeys clad in pale slabs
 [...at(135,-31),{lv:6,kind:4,k:10,sd:.7,h:21.4,shape:0,balconies:false,wall:'#bdb19c',plinth:C('#6f6a62'),roof:'#7b7d7c'}],
 // Nauryzbai 108 with its yard: the outline of the map holds two buildings, they are built below
 [...at(300,-32),{gone:true}],[...at(255,-32),office({lv:3,h:10.6,shape:1,k:4,sd:.4,wall:'#c1bcae',roof:'#a9aeab'})],
 [...at(295,-90),office({lv:3,h:10.5,wall:'#b8b1a1',sd:.3})],[...at(233.5,-55),low({h:3.6,shape:0,wall:'#a8a08f',roof:'#6b6863'})],[...at(148,-82),office({wall:'#b4a78f',shape:1,roof:'#7c7f7e'})],[...at(189,-81),office({wall:'#a9a496',sd:.35,roof:'#aaa79e'})],
 // 62 Karasai, 134 Zheltoksan: a red roof along the alley, a grey one along the street; built below as two
 [...at(45,-25),{gone:true}],
 // the theatre, built below; 75 behind it; the sheds in the yard of 65
 [...at(425,22),{gone:true}],[...at(445.8,46.5),office({lv:3,h:10.4,k:4,wall:'#bfb296',roof:'#b3a184'})],
 [...at(35,86.8),low({wall:'#b5a68c'})],[...at(24.3,93.1),low({wall:'#a99f8c',roof:'#6f5a50'})],
 // 96 Maulenov: four yellow storeys, white trim, brown tin
 [...at(476,26),stalin({lv:4,h:15,sd:.55,wall:'#e3b340',plinth:'#8b867d',roof:'#6f473b'})]];

const ARC=Array.from({length:10},(_,i)=>{const t=i*Math.PI/18;return[418.5-23.1*Math.sin(t),36-23.2*Math.cos(t)]}),THEATRE={kind:4,shape:0,balconies:false,one:'uyghur-theatre'},POLICE={kind:4,k:12,shape:1,balconies:false,roof:'#8fa5a3'};
const CORNER={...stalin({lv:4,h:14,wall:'#d8c8a0',plinth:'#857a68'})};
export const build=[
 {...CORNER,sd:.4,roof:'#a9584a',ring:box(31.5,57.9,-32.5,-18.2),entrances:[at(38.4,-32.5),at(51,-32.5)]},
 {...CORNER,sd:.65,roof:'#a3aba9',ring:flat([[58.6,-73],[73.6,-72.8],[72.9,-32.1],[69.3,-32.2],[69.1,-20.1],[57.9,-20.2],[57.9,-32.5]]),entrances:[at(73.5,-62.6),at(73.1,-42.3)]},
 // the drum of brown and yellow glass, the hall behind it, the low wing to the west
 {...THEATRE,lv:4,k:5,sd:.5,h:15.6,wall:'#6f5f3c',roof:'#7fc4c2',ring:flat([...ARC].reverse().concat([[418.5,36.4],[395.4,36.4]]))},
 {...THEATRE,lv:3,k:12,sd:.45,h:12.4,shape:2,wall:'#9c9484',roof:'#6dbdba',plinth:C('#6f695f'),ring:box(393.4,417,36.4,89.5)},
 {...THEATRE,lv:3,k:12,sd:.7,h:10.4,wall:'#d3c795',roof:'#a5a9a7',plinth:C('#8d8674'),ring:box(418.5,453,14.6,30.6)},
 // the building of 1932: the north wing in beige since its renewal, the middle one still grey
 {...POLICE,lv:5,sd:.5,h:17.6,wall:'#d5c8ab',plinth:C('#6b4f40'),ring:flat([[285.3,-39],[332,-39],[332.2,-61.4],[348.6,-61.4],[348.3,-27.6],[345.5,-25.2],[285.3,-25]])},
 {...POLICE,lv:4,sd:.3,h:14.2,wall:'#a5a59c',plinth:C('#6e6c66'),ring:flat([[327.8,-104],[343.4,-103.8],[343.3,-91.1],[348.2,-91.1],[348,-70.2],[343.3,-70.2],[343.2,-61.6],[327.2,-61.6]]),entrances:[at(348.1,-80.6)]}];
export const fronts=[[...at(66,-20.1),50]];

// ---------------------------------------------------------------- ground: the lanes are narrower than on the map, the forecourt of the theatre is paved round a bed
const lawn=(f,a0,a1,p,q)=>[0,[a0,(a0+a1)/2,a1].map(a=>at(a,f(a)+p)).concat([a1,(a0+a1)/2,a0].map(a=>at(a,f(a)+q)))];
const edges=(f,a0,a1,w,old)=>[lawn(f,a0,a1,-old,-w),lawn(f,a0,a1,w,old)];
const BED=Array.from({length:14},(_,i)=>{const t=i*Math.PI/7;return[396.9+4.7*Math.cos(t),-.4+4.7*Math.sin(t)]});
export const inlay=[
 ...edges(EAST,-25,58.6,2.35,3.65),...edges(NORTH,110,226.6,2.35,3.6),...edges(NORTH,232,355,2.35,3.6),...edges(SOUTH,110,226.6,1.95,3.6),...edges(SOUTH,232,351,1.95,3.6),
 [2,[[383.6,30],[392,37],[398,36],[414,20],[414,12],[409.6,8.6],[407,0],[401.4,-9],[392.4,-18.6],[383.6,-18.6]].map(p=>at(...p)),null,true],
 [2,[at(407,PARK(407)-2.5),at(498.5,PARK(498.5)-2.5),at(498.5,PARK(498.5)+2.5),at(407,PARK(407)+2.5)]],
 // from the doors of 65, 67 and 69 to the walks
 ...[[17.5,5,10.7],[36.1,5.6,10.9],[58.8,6.2,14],[129.6,3,14.2],[153.6,3.4,14.7],[176.9,3.6,15]].map(([a,b0,b1])=>[2,strip(a-.95,a+.95,b0,b1)]),
 [0,BED.map(p=>at(...p)),[92,74,54,255]]];
/** Tchaikovsky street is wider than the drive of the map: cars stand on both sides of it */
export const wide=[strip(226.4,236.6,14.2,57)];
export const clear=[strip(386,408.6,-7.6,13),strip(225.6,237.6,13.6,58)];

// ---------------------------------------------------------------- trees: old elms and oaks along the lanes, no two steps alike; shrubs at their edges
const ELMS=[[-22,.5,15,'elm'],[-13.6,-11.4,17,'oak'],[-8.6,.9,12.5,'elm'],[14.3,1,18,'street'],[15.7,-11.9,14.5,'elm'],[23.2,.8,16,'oak'],[31.8,1.3,13,'elm'],[36.3,-10.7,16.5,'street'],[40.6,.6,19,'oak'],[43.2,-12.3,12,'elm'],[47.8,1.5,9,'birch'],[49.6,-9.7,17.5,'elm'],[54.6,.9,15.5,'street'],[30.9,8.2,8.5,'elm'],[50.7,9,10,'elm'],
 [111.4,8.3,16,'street'],[120.6,7.5,13.5,'elm'],[134.3,8.8,18,'oak'],[142.6,7.3,15,'elm'],[148.4,9.5,11.5,'elm'],[165.4,8.2,17.5,'street'],[180,9.7,9.5,'birch'],[191.2,8.5,16.5,'elm'],[198.4,9.8,19,'oak'],[205.6,8,14,'elm'],[250.6,8.7,15.5,'elm'],[257.5,9.4,12,'elm'],[264.8,7.9,18,'street'],[279.4,9,9,'birch'],[291.3,8.4,16,'oak'],[298.2,9.5,13,'elm'],[304.7,8,17.5,'street'],[311.8,8.9,14.5,'elm'],[331.6,7.7,12.5,'elm'],[337.3,9.3,16.5,'oak'],
 [133.6,-5.3,17,'elm'],[145.7,-5.2,14,'street'],[156.8,-4.2,19,'oak'],[169.2,-3.7,12.5,'elm'],[176.5,-4.5,16,'elm'],[183.3,-2.9,18,'street'],[190.7,-4.2,14.5,'oak'],[195.6,-2.9,11,'elm'],[216.4,-3.2,17,'elm'],[222,-2.4,13,'elm'],[237.9,-3.5,14,'elm'],[254.4,-2.5,16,'street'],[260.9,-3.8,18.5,'oak'],[268.3,-2.7,13,'elm'],[276.2,-3.3,15.5,'elm'],[287.6,-2.4,17,'street'],[294.8,-3,12,'elm'],[303.5,-2.4,19,'oak'],[309.2,-2.8,14,'elm'],[336.8,-2.6,13.5,'elm'],[345.6,-2.5,17,'street'],
 [187.8,-12.4,15,'elm'],[199.5,-12.3,13,'elm'],[212.3,-12,17,'street'],[221.7,-11.9,11.5,'elm'],[247.2,-12.4,16,'elm'],[256.3,-12.2,18.5,'oak'],[271.6,-12,14,'elm'],[281,-12.8,12,'elm'],[290.2,-12.1,17.5,'street'],[299.6,-13,15,'elm'],[308.7,-12.3,13,'elm'],[326.4,-11.7,16,'oak']];
/** benches: metres along, which lane, side of it (1 north); a bin beside every other one */
const SEATS=[[-12,EAST,1],[8.4,EAST,-1],[21,EAST,1],[37.6,EAST,-1],[52,EAST,1],[118.6,NORTH,1],[137,NORTH,-1],[156.4,NORTH,1],[172.6,NORTH,-1],[194.2,NORTH,1],[209.4,NORTH,-1],[247.6,NORTH,1],[270.8,NORTH,-1],[288,NORTH,1],[319.6,NORTH,-1],[339.4,NORTH,1],[163,SOUTH,1],[262.6,SOUTH,-1],
 [417.4,PARK,1],[435.8,PARK,-1],[454.6,PARK,1],[473.4,PARK,-1],[488.6,PARK,1]];
/** lamps on thin black posts: metres along, metres across */
const POSTS=[...[[-18,1],[-1,-1],[15,1],[30.4,-1],[45,1],[57,-1]].map(([a,g])=>[a,EAST(a)+g*2.75]),...[[113.6,-1],[133,1],[147.4,-1],[166.8,-1],[182.6,1],[203,-1],[214.6,1],[244,1],[261.4,1],[278.4,-1],[295.6,1],[313,-1],[328.4,1],[346.6,-1]].map(([a,g])=>[a,NORTH(a)+g*2.75]),
 ...[[127,1],[152,-1],[186,1],[217,-1],[252,1],[285,-1],[317,1],[347,-1]].map(([a,g])=>[a,SOUTH(a)+g*2.35]),...[[412.6,1],[421.4,-1],[428,1],[440.2,-1],[448.6,1],[458.4,-1],[467,1],[477.6,-1],[485.6,1],[494,-1]].map(([a,g])=>[a,PARK(a)+g*2.8])];
export const lamps=POSTS.map(p=>streetLamp(at(...p),1.5,0));
const shrubs=(a0,a1,f,o,h)=>{const L=[];for(let a=a0,i=0;a<a1;i++){const r=hash(a*7,o*11+a0,41);if(r>.12&&!SEATS.some(([s,g,q])=>g===f&&q*o>0&&Math.abs(a-s-.6)<2.6)&&!POSTS.some(p=>Math.hypot(p[0]-a,p[1]-f(a)-o)<1.3))L.push([...at(a,f(a)+o+(r-.5)*.5),+(h*(.75+.55*r)).toFixed(2),4]);a+=1.35+1.1*hash(a*5,o*3+a1,42)}return L};
export const trees=[...ELMS.map(([a,b,...o])=>[...at(a,b),...o]),...shrubs(411,494,PARK,3.15,.72),...shrubs(411,494,PARK,-3.15,.68),
 ...shrubs(-20,-14,EAST,3,1),...shrubs(25,35,EAST,-3.1,1.1),...shrubs(40.6,49,EAST,3,.9),...shrubs(139,147,NORTH,3.2,1),...shrubs(178,188,NORTH,-3.2,1.1),...shrubs(200,206,NORTH,3.2,.9),...shrubs(252,264,NORTH,3.2,1),...shrubs(296,307,NORTH,-3,.95),...shrubs(325,335,NORTH,3.1,1.1),
 ...[[0,0,1.2],[1.9,.8,1],[-1.7,1.2,1.1],[.4,2.3,.9],[-.8,-1.9,1.05],[2.2,-1.5,.95],[-2.9,-.6,.9],[3.1,1.9,.8],[-1.9,2.9,.85],[1.1,-3,.85],[-2.7,-2.4,.8]].map(([a,b,h])=>[...at(396.9+a,-.4+b),h,4])];

// ---------------------------------------------------------------- lamps, benches, bins, boards, cars
const facing=g=>g>0?174.4:354.4;
export const things=SEATS.flatMap(([a,f,g],i)=>[bench(at(a,f(a)+g*(f===SOUTH?1.5:1.85)),facing(g),'bench_cast'),...(i%2?[]:[bin(at(a+1.9,f(a)+g*(f===SOUTH?1.6:1.95)),facing(g))])]);
export const boards=[board(at(382.2,-28.5),356,3,1),board(at(104.2,9.3),176,5,1)];
const NS=[-U[1],U[0]];
export const cars=[...[17.4,23,28.4,39.6,45.1,52.8].map((b,i)=>[...at(235.4+(i%3)*.12,b),...NS]),...[18.2,25.4,31,42.2,47.6].map((b,i)=>[...at(227.7+(i%2)*.14,b),-NS[0],-NS[1]])];
/** the wide crossing of Zheltoksan with lights: white and yellow by turns */
export const marks=Array.from({length:15},(_,i)=>[...at(81.9+i,-15.1),...NS,5,.5,i%2]);

// ---------------------------------------------------------------- picture
const IVORY=C('#d9d4c6'),BELT=C('#cfc6b0'),PIPE=C('#c99a2a'),EAVE=C('#5b3a28'),TEAL=C('#2c8a88'),BLUE=C('#1f7c93'),STONE=C('#94664e'),NIGHT=[.03,.034,.04],DRAIN=[.34,.35,.34];
const south=(a1,a0,b1,b0=b1)=>[...at(a1,b1),...at(a0,b0)];
/** the drum of the theatre: a dark ground floor behind stone pillars, five rows of tinted panes with yellow ones among them, a broad blue brow */
function drum({S},wall){
 const ROWS=[[4.5,6.2],[6.2,7.9],[7.9,9.6],[9.6,11.2],[11.2,12.9]];
 for(let i=0;i<9;i++){const W=wall('d'+i);if(!W)return;const L=W.L,N=[W.nx,0,W.nz],n=3,pane=(u0,u1,h0,h1,c)=>S.gl.quad(W.at(u0,h0,.09),W.at(u1,h0,.09),W.at(u1,h1,.09),W.at(u0,h1,.09),N,PANE,c);
  for(const g of[0,1])pane(g*L/2,(g+1)*L/2,.35,3.8,i===4?[.085,.06,.035]:NIGHT);
  W.B(S.trim,.02,1.95,.32,.8,3.9,.62,STONE);if(i===8)W.B(S.trim,L-.02,1.95,.32,.8,3.9,.62,STONE);W.B(S.trim,L/2,.16,.16,L+.1,.32,.3,STONE.map(v=>v*.7));
  W.B(S.met,L/2,4.15,.36,L+.2,.62,.7,TEAL);
  ROWS.forEach(([h0,h1],j)=>{for(let k=0;k<n;k++){const r=hash(i*7+k*3,j*13,77),gold=j===3?r>.12:j===4?r>.62:r>.96,t=.75+.5*r;pane(k*L/n,(k+1)*L/n,h0,h1,(gold?[.33,.25,.055]:[.05,.036,.026]).map(v=>v*t))}W.B(S.met,L/2,h0,.13,L,.07,.1,[.05,.045,.04])});
  for(let k=0;k<n;k++)W.B(S.met,k*L/n,8.7,.13,.07,8.5,.1,[.05,.045,.04]);
  W.B(S.met,L/2,14.25,.38,L+.24,2.6,.76,BLUE);W.B(S.met,L/2,15.62,.44,L+.28,.16,.9,BLUE.map(v=>v*1.5));
  if(i===4){W.B(S.met,L/2,3.62,1.1,L+1.2,.24,2.1,TEAL.map(v=>v*.8));wallText({S},W,'ТЕАТР',L/2,14.3,1.1,IVORY,{offset:.8})}}
 for(const[k,u]of[['d0',.1],['d8',3.9]]){const W=wall(k);W.B(S.met,u,8.4,.42,.6,9.2,.84,TEAL)}
}
export function draw(kit){
 const{S,X,Z,rod}=kit;
 const P71=at(300,22),P69=at(160,22),P132=at(65,72),P96=at(476,26),PN=at(310,-32),PD=at(412,30),wall=walls(kit,{
  s71:[...P71,...south(335,264.9,15.7,15.2)],n71:[...P71,...at(264.9,27.9),...at(334.9,28.4)],e71:[...P71,...at(264.9,15.2),...at(264.9,27.9)],w71:[...P71,...at(334.9,28.4),...at(335,15.7)],
  s69:[...P69,...south(214.4,107.4,15.6,14)],e69:[...P69,...at(107.4,14),...at(107.2,29.6)],w69:[...P69,...at(214.2,31.1),...at(214.4,15.6)],
  w132:[...P132,...at(71.6,115.9),...at(71.9,28.1)],a121:[...at(114,70),...at(107,31.8),...at(107.2,109.3)],e121:[...at(114,70),...south(120.7,107,31.8)],
  s69a:[...at(258,34),...south(264,251.5,21.1,21.3)],s96:[...P96,...south(492.5,459.3,20.4,19)],w96:[...P96,...at(491.9,34.3),...at(492.5,20.4)],
  nN:[...PN,...at(285.3,-25),...at(345.5,-25.2)],wN:[...PN,...at(348.3,-27.6),...at(348.6,-61.4)],pav:[...at(345.5,30),...at(348.3,45.1),...at(350.6,15.7)],
  ...Object.fromEntries(ARC.slice(1).map((q,i)=>['d'+i,[...PD,...at(...ARC[i]),...at(...q)]]))}).wall;
 // ---- 71: in each of the four sections a round, a square and again a round column of loggias; white panels between the red tiles
 {const W=wall('s71');if(W){const l=W.L/4;for(let i=0;i<4;i++){const u=i*l;for(const e of[2.2,l-2.2])roundLoggias(kit,W,u+e,{h0:.95,floors:6,fh:2.82,seed:i*5+e});
   loggiaStack(kit,W,u+l/2,3.5,{h0:.95,floors:6,fh:2.82,depth:1.1,seed:i*3+1,color:C(['#c3bcae','#b7ab98','#cbc6ba','#b0a797'][i])});
   for(const e of[.28,4.25,l-4.25,l-.28])W.B(S.trim,u+e,9.4,.07,.5,17.6,.14,IVORY)}W.B(S.trim,W.L/2,18.45,.2,W.L+.3,.4,.4,IVORY)}}
 {const W=wall('n71');if(W){const l=W.L/4;for(let i=0;i<4;i++)loggiaStack(kit,W,(i+.5)*l+3.1,3.3,{h0:.95,floors:6,fh:2.82,depth:1.1,seed:i*7+2,color:C(['#b9b09f','#c6c0b3','#ada28f','#bfb8aa'][i])});for(let i=0;i<=4;i++)W.B(S.trim,Math.min(W.L-.28,Math.max(.28,i*l)),9.4,.07,.5,17.6,.14,IVORY)}}
 for(const k of['e71','w71']){const W=wall(k);if(W)for(const u of[.28,W.L/2,W.L-.28])W.B(S.trim,u,9.4,.07,.5,17.6,.14,IVORY)}
 // ---- 69: belts, corners, the eave and the yellow gas pipe along the foot
 for(const k of['s69','e69','w69']){const W=wall(k);if(!W)continue;for(const h of[4.35,10.9])W.B(S.trim,W.L/2,h,.07,W.L+.1,.22,.14,BELT);for(const u of[.3,W.L-.3])W.B(S.trim,u,7.6,.06,.6,6.4,.12,BELT);W.B(S.trim,W.L/2,13.86,.36,W.L+.7,.2,.8,EAVE)}
 {const W=wall('s69');if(W){for(let i=0;i<5;i++){const u0=2+i*20.9,u1=u0+(i===4?18:17.8);rod(S.met,W.at(u0,.62,.22),W.at(u1,.62,.22),.05,PIPE);rod(S.met,W.at(u1,.62,.22),W.at(u1,4.05,.22),.045,PIPE)}for(const u of[26.8,53.4,80])W.B(S.met,u,7,.1,.13,13.6,.13,DRAIN)}}
 // ---- 132 Zheltoksan: four columns of loggias in white frames
 {const W=wall('w132');if(W)[11,33,55,77].forEach((u,i)=>{loggiaStack(kit,W,u,3.4,{h0:4.1,floors:3,fh:3.12,depth:.95,seed:i*4+3,color:C('#cfc9bb')});for(const g of[-1,1])W.B(S.trim,u+g*2.05,8.8,.5,.62,9.6,1,IVORY);W.B(S.trim,u,13.65,.5,4.7,.34,1.04,IVORY)})}
 // ---- the Ambassador: a white portico with a black cover over the door in the middle
 {const W=wall('a121');if(W){const u=42.2;for(const e of[-3.9,-1.3,1.3,3.9])W.B(S.trim,u+e,5.4,.34,.42,6.4,.66,IVORY);W.B(S.trim,u,8.75,.4,9,.5,.8,IVORY);awning(kit,W,u,8.4,3.35,2.3,[.02,.021,.023])}
  for(const k of['a121','e121']){const V=wall(k);if(V){V.B(S.trim,V.L/2,11.1,.2,V.L+.3,.36,.4,IVORY);V.B(S.trim,V.L/2,4.2,.07,V.L,.2,.14,IVORY)}}}
 {const W=wall('s69a');if(W){W.B(S.trim,W.L/2,8.05,.24,W.L+.5,.5,.5,IVORY);for(const u of[.35,W.L-.35])W.B(S.trim,u,4.4,.06,.5,6.8,.12,IVORY)}}
 // ---- 96 Maulenov: cornice and belt; an attic with an empty niche over the end that looks down the alley
 for(const k of['s96','w96']){const W=wall(k);if(W){W.B(S.trim,W.L/2,14.7,.3,W.L+.6,.5,.62,IVORY);W.B(S.trim,W.L/2,4.5,.08,W.L,.26,.16,IVORY)}}
 {const W=wall('w96');if(W){const m=W.L/2;W.B(S.trim,m,16.6,-.2,11.4,3.3,.7,C('#cf9d36'));W.B(S.trim,m,18.4,-.1,12.2,.44,1.1,IVORY);for(const e of[-5.4,-1.9,1.9,5.4])W.B(S.trim,m+e,16.6,.2,.62,3.3,.16,IVORY);
   archWindow(kit,{...W,at:(u,h,o)=>W.at(u,h,o+.16),B:(M,u,h,o,...r)=>W.B(M,u,h,o+.16,...r)},m,15.3,16.9,.72,{glass:[.2,.13,.035],bars:1,sill:false});
   for(const h of[5.2,8.5])loggiaStack(kit,W,m,3,{h0:h,floors:1,fh:3,depth:1.05,seed:h,color:IVORY})}}
 // ---- the wing of 1932: a brown ground floor
 dressed(kit,wall,[['nN',C('#6f5443'),C('#4e3c32')],['wN',C('#6f5443'),C('#4e3c32')]]);
 // ---- the pavilion at Nauryzbai: green glass under a pale edge
 {const W=wall('pav');if(W){for(const[u,w]of[[5,5.4],[12.6,6.6],[22.6,8.4]])W.B(S.gl,u,1.7,.07,w,2.5,.12,[.02,.05,.035]);W.B(S.met,W.L/2,3.7,.4,W.L+.2,.6,.8,[.5,.5,.47])}}
 drum(kit,wall);
 // ---- on the ground: the white rim of the bed, signs of the crossings
 const place=streetObjects(kit,at,U);kerbRing(place,BED,C('#cfccc2'));
 roadSign(place(363.2,-10.4,90),{h:2.7,g:1});roadSign(place(363.1,-12.6,90),{h:2.3,g:1,w:.6,kind:'parking'});roadSign(place(379.7,-1.6,90),{h:2.7,g:1});roadSign(place(98.2,-20.6,90),{h:2.6});
}
