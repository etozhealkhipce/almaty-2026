// Zone koktobe: Tole bi between Begalin and Ormanov, 570 m, both sides, with the flyover over Ormanov, its covered walks and the footbridge at Gorky park.
// Outlines, addresses, piers, stops: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView drives 7383913 (eastward), 7383897 (westward beside the ramp) and 7383977 of 11 June 2023;
// what they do not show from Esri World Imagery. Written by a = metres east along the street from (991, 283) and b = metres north of that line: at(a, b). Format: README.md here.
// Estimated: heights of the flyover (from how its stone wall grows along the drive), the slopes of the covered walks. On no street photograph: the houses behind the fences on the south side, only their roofs are known.
import {HALL} from './kit.js';import {C,r2,PALE,tools} from './republic-parts.js';
import {fence,walls,streetObjects,streetLamp,deckRail,streetMast,roadPaint,noStopSign,turned,stoneWall,coveredWay,noiseFence,flaredPillar,noseSign} from './street-kit.js';
const l0=Math.hypot(569,37),U=[569/l0,-37/l0],N=[-37/l0,-569/l0],A=[991,283];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** middle of the two guard rails between the carriageways */
const M=a=>4.9+.0178*a;

// ---------------------------------------------------------------- the flyover
// The map lets both ways climb over 90 m from a = 291 and draws two narrow bridges with a gap from a = 382. In life the ground is level as far as the nose of the side roads, one ramp 21 m wide rises from there between walls of brown stone, and the open spans begin at a = 543.
// Its grade goes on evenly through the tunnel (piece 47): on the photographs one looks straight through it from the bridge, so there is no step or bend at the mouth.
export const HALF=5.2,FAR=856,MOUTH=835.4;/* from here on the way lies in the slope: a cutting, piece 47 */const START=385,END=543;
const MID=[[START,11.75],[470,10.85],[546.5,6.6],[FAR,-12.6],[944,-17.8]],LEVEL=[[START,6.62],[395,6.72],[410,7.05],[425,7.5],[440,8],[455,8.55],[470,9.15],[485,9.75],[500,10.4],[515,11.1],[530,11.8],[543,12.4],[555,12.95],[944,26.5]],LEAN=[[START,.14],[440,0],[640,0],[944,.3]];
const lean=a=>mix(LEAN,a);export const mid=a=>mix(MID,a),top=(a,o=0)=>mix(LEVEL,a)-lean(a)*o/HALF;// o = metres north of the middle
/** pieces short enough that the game puts no square pillars of its own under them: the round piers are drawn */
const LONG=[640,656,672,688,704,720,736,752,768,784,800,816,MOUTH];
const KNOTS=[385,395,410,425,440,455,470,485,500,515,530,543,554,559,570,584,598,612,625,...LONG];
/** the raised walks: [points [a, b, height over the sea], width]. From the park over the road to the turns of the covered way on the south side; along both sides of the ramp up to the walks of the flyover */
const WALK=12.5,onDeck=(g,a,o=WALK)=>[a,mid(a)+g*o,top(a,g*o)];
const WAYS={
 bridge:[[[280.3,-9,14.1],[279.6,6,13.87],[278.9,14,13.6],[278.3,24,13.4]],3],landing:[[[277,24.4,13.4],[293,24.4,13.4]],7.2],
 north:[[[279,25.9,13.4],[277,25.9,13.4],[262,25.7,12],[247,25.5,10.6],[232,25.35,9.2],[220,25.2,8.1]],2.6],
 s1:[[[280.3,-7,14.1],[280.3,-9,14.1],[280.3,-21,13.27],[280.3,-33.7,12.39],[280.3,-36.3,12.39]],2.6],t1:[[[280.3,-35,12.39],[276.2,-35,12.39]],2.6],s2:[[[276.2,-36.3,12.39],[276.2,-33.7,12.39],[276.2,-24,11.7],[276.2,-14.1,11.03],[276.2,-11.5,11.03]],2.6],
 t2:[[[276.2,-12.8,11.03],[272,-12.8,11.03]],2.6],s3:[[[272,-11.5,11.03],[272,-14.1,11.03],[272,-24,10.35],[272,-33.7,9.67],[272,-36.3,9.67]],2.6],t3:[[[272,-35,9.67],[267.6,-35,9.67]],2.6],s4:[[[267.6,-36.3,9.67],[267.6,-33.7,9.67],[267.6,-22,8.85]],2.6],
 south:[[[437,-9.9,7.14],[450.5,-12.1,7.9],[466,-13,8.75],[482,-13.9,9.65],[498,-14.7,10.5],[514,-15.5,11.35],[528,-16.2,12.1],[540.3,-16.8,12.75],[545.6,-12.4,12.9],[551,-7.6,13]],2.6],
 northRamp:[[[444,33.4,5.89],[453,34.6,6.45],[468,34,7.45],[483,33.3,8.45],[498,32.6,9.45],[513,31.9,10.45],[528,31.2,11.45],[542.4,30.4,12.4],[547.8,25.4,12.6],[553,19.4,12.75]],2.6],
 deckS:[[...[549,555,557,570,584,598,612,625,...LONG].map(a=>onDeck(-1,a))],3.2],deckN:[[...[549,555,557,570,584,598,612,625,...LONG].map(a=>onDeck(1,a))],3.2]};
const RAISED=new Set([134112,132771,132758,132757,132767,132775,132782,132780,132790,132793,134106]),ROAD={132770:1,132768:1},FOOT=new Set([132772,132776,132788,132779]);
/** changes the raised ways of a tile (level.js): what is level becomes a street or a path on the ground, the flyover and the walks get the line and the heights above */
export function ways(T,X,Z){
 if(!T.strips.some(s=>RAISED.has(s.edge)))return;
 const S=[],LN=[],had={},back=(x,z)=>{const p=x+X-A[0],q=z+Z-A[1];return[p*U[0]+q*U[1],p*N[0]+q*N[1]]};
 for(const s of T.strips){const g={cls:s.cls,flags:s.flags,w:s.w,lanes:s.lanes,street:s.street,edge:s.edge,off:s.off},xz=s.P.filter((v,i)=>i%3<2);
  if(ROAD[s.edge]){const P=[];for(let i=0;i<xz.length;i+=2)P.push([xz[i],xz[i+1]]);const west=back(...P[0])[0]>back(...P.at(-1))[0],p=at(START,mid(START)+(west?1:-1)*HALF);P[west?'unshift':'push']([p[0]-X,p[1]-Z]);LN.push({...g,P:P.flat()});continue}
  if(FOOT.has(s.edge)){LN.push({...g,P:xz});continue}
  if(RAISED.has(s.edge)){had[s.edge]??=s;continue}
  if(s.cls===10){const[a,b]=back(s.P[0],s.P[1]);if(a>260&&a<300&&b>-40&&b<40)continue}
  S.push(s)}
 // every piece goes on a little under its neighbour at the border of the tile, its sides miss a wedge there
 const lay=(P,o)=>{let run=[],lt=[];const L=P.map(([a,b,y,t=0])=>[A[0]+U[0]*a+N[0]*b-X,A[1]+U[1]*a+N[1]*b-Z,y,t]),end=()=>{if(run.length>3)S.push({flags:136,lanes:1,street:0,edge:-1,off:0,rail:.12,cls:7,...o,P:run,...lt.some(v=>v)?{T:lt}:{}});run=[];lt=[]},add=p=>{run.push(p[0],p[1],p[2]);lt.push(p[3])};
  for(let k=0;k+1<L.length;k++){const p=L[k],q=L[k+1];let t0=0,t1=1;for(const[d,v]of[[p[0]-q[0],p[0]],[q[0]-p[0],512-p[0]],[p[1]-q[1],p[1]],[q[1]-p[1],512-p[1]]]){if(d<0)t0=Math.max(t0,v/d);else if(d>0)t1=Math.min(t1,v/d);else if(v<0)t1=-1}
   if(t1-t0<1e-6){end();continue}const e=t=>p.map((v,n)=>v+(q[n]-v)*t),g=2/Math.hypot(q[0]-p[0],q[1]-p[1]);if(t0>0)end();if(!run.length)add(e(t0>0?Math.max(0,t0-g):0));add(e(t1<1?Math.min(1,t1+g):1));if(t1<1)end()}end()};
 for(const[edge,g]of[[134112,1],[132771,-1]]){const s=had[edge],o={cls:2,flags:9,lanes:2,street:s?.street??0,edge,off:s?.off??0,w:HALF*2+.1,rail:.25};
  for(const[c,d,kind]of[[START,END,0],[END,MOUTH,1]]){const K=KNOTS.filter(a=>a>=c&&a<=d);if(g>0)K.reverse();lay(K.map(a=>[a,mid(a)+g*HALF,top(a,g*HALF),lean(a)/HALF*-g]),{...o,kind})}}
 const EDGE={bridge:132767,landing:132758,south:132782,northRamp:132790,deckS:132793,deckN:134106};
 for(const k in WAYS){const[P,w]=WAYS[k],low=k==='south'||k==='northRamp'?3:0,o={w,edge:EDGE[k]??-1};if(low)lay(P.slice(0,low),{...o,kind:0});lay(low?P.slice(low-1):P,{...o,kind:k==='s4'?0:1})}
 T.strips=S;T.lines=[...T.lines.filter(q=>{if(q.cls!==10)return true;const[a,b]=back(q.P[0],q.P[1]);return!(a>215&&a<300&&b>-40&&b<40)}),...LN]}

// ---------------------------------------------------------------- houses. Private houses get the colours of their roofs, no invented plots
const V=(a,b,lv,wall,roof,o)=>[...at(a,b),{lv,kind:0,k:13,sd:.4,wall,shape:1,roof,...o}];
export const houses=[
 V(50,-40,2,'#b5a894','#626b6d',{kind:1,k:8,h:6.6,sd:.5}),V(89,-24,1,'#c3b69d','#8f877a',{h:4.4}),V(77,-55,1,'#c9b79a','#a5352f'),V(121,-34,2,'#c9b49a','#a1605a',{h:6}),V(138,-35,1,'#b8b09a','#48574a',{h:4.6}),V(148,-22,1,'#c6c8c2','#a3aaa2',{k:15,shape:2,h:4.6}),
 V(181,-27,1,'#c4b8a2','#7a4a3c'),V(181,-39,2,'#bfa78a','#a0543c',{h:6.4}),V(123,-62,1,'#d0bca4','#a86a62',{h:4.8}),V(163,-53,1,'#b7ab98','#50616a'),
 V(222,-19,2,'#c2bdb0','#94938d',{shape:2,h:6}),V(237,-42,1,'#d2bb94','#ad5836',{h:4.8}),V(221,-62,2,'#cbb89c','#a83630',{h:6.4}),V(269,-46,1,'#bcb5a6','#77828a',{h:4.5}),
 [...at(296,-31),HALL(5.2,'#b9bab4',{kind:1,roof:'#bcc4c6'})],V(323,-65,1,'#b79f86','#8a4c38'),V(353,-52,2,'#bdb39e','#42594c',{h:6.2}),V(426,-55,1,'#c0b49c','#868c90'),V(470,-61,1,'#b3a58f','#8a8f92',{shape:2}),V(546,-40,1,'#c9bda6','#8f8d86'),V(549,-61,1,'#b5a48a','#857d72',{shape:2}),
 // the offices at Ormanov: five storeys in greyish stone in the north, seven in pale slabs in the south
 [...at(529,50),{lv:5,kind:4,k:10,sd:.6,wall:'#a69684',h:17.4,shape:0,plinth:C('#6f655a')}],[...at(592,-42),{lv:7,kind:4,k:10,sd:.35,wall:'#c1b196',h:23.6,shape:0,plinth:C('#7b7064')}],
 [...at(595,43),HALL(4.6,'#b4b2aa',{roof:'#c3c4bf'})]];
/** the gate house of cream boards at the fence */
export const build=[{ring:flat(box4(121.4,126.4,-13.2,-16.8)),kind:1,lv:1,h:3.1,k:8,sd:.4,wall:'#cfc5a8',shape:1,roof:'#7d7368'}];

// ---------------------------------------------------------------- the ground
const G=(code,P)=>[code,R(P),null,true];
export const wide=[
 // both ways reach to the narrow kerb with the guard rails; from the footbridge on the road opens to the side roads, one asphalt to the foot of the ramp
 R([[8,3.2],[13,M(13)-.8],[278,M(278)-.8],[278,1.5],[12,-3]]),
 R([[277,M(277)-.8],[411,mid(411)-.2],[411,mid(411)-9.6],[388,1.5],[383,1.2],[380,-.6],[377,-6.4],[372,-7],[330,-6.9],[318,-6.5],[309,-4.9],[300,-2],[292,.2],[284,.7],[277,.9]]),
 R([[2,8],[12,M(12)+.8],[278,M(278)+.8],[278,18.4],[12,13.6],[2,13.4]]),
 R([[277,M(277)+.8],[411,mid(411)+.2],[411,mid(411)+9.6],[388,21.9],[383,22.4],[380,24],[376,27.6],[362,28.2],[345,28.4],[330,28],[318,26.4],[302,22.6],[290,20.4],[277,19]]),
 // the places where the buses stop, the way to the gate house, the court of the pale hall, the car park behind the corner house
 R([[126,15.4],[133,19.2],[153,19.5],[160,16.4],[160,15],[126,14.6]]),R([[151,-1],[157,-4.4],[180,-4],[187,-.6],[187,.4],[151,-.2]]),
 R([[126,-1.6],[128.6,-3.6],[129.4,-7.6],[136.6,-7.4],[137.6,-3.4],[140.4,-1.3],[140,0],[126,-.6]]),
 R([[285,1.4],[285,-24.6],[305.6,-24.6],[305.6,-10],[307.4,-7],[309,-4],[309,0]]),R([[10,-18.4],[46,-18.6],[61,-16.4],[62.4,-28.8],[37.8,-28.4],[33,-29.2],[10,-29.2]])];
const N0=a=>M(a)+8.6,S0=a=>M(a)-9;// just inside the kerbs of the map
export const inlay=[
 // the kerb between the guard rails
 G(2,[[9,M(9)-.82],[9,M(9)+.82],[140,M(140)+.82],[140,M(140)-.82]]),G(2,[[140,M(140)-.82],[140,M(140)+.82],[278,M(278)+.82],[278,M(278)-.82]]),G(2,[[278,M(278)-.82],[278,M(278)+.82],[386,mid(386)+.82],[386,mid(386)-.82]]),
 // north: paved from kerb to wall and fence, no ditch on any picture; grass where the map had paving behind the wall
 G(2,[[6,N0(6)],[6,17.3],[73,17.6],[73,N0(73)]]),G(2,[[73,N0(73)],[73,17.6],[84,20.4],[126,21],[126,N0(126)]]),G(2,[[126,N0(126)],[126,21],[132,25.2],[155,25.4],[163,21.8],[163,N0(163)]]),G(2,[[163,N0(163)],[163,21.8],[199,22.6],[219,23.8],[219,N0(219)]]),G(2,[[219,N0(219)],[219,23.8],[280,22.4],[280,N0(280)]]),
 G(0,[[6,17.7],[6,20.4],[73,21.4],[73,18]]),G(0,[[222,23.9],[222,27.6],[276,28.4],[276,22.7]]),
 G(2,[[280,18.6],[280,22.4],[292,28.2],[300,27.4],[300,20.8]]),G(2,[[300,20.8],[300,25.4],[318,29.2],[331,31],[346,31.2],[346,27.4],[330,27.2],[318,25.4]]),
 // the walk beside the northern side road, between the ends of the map's own paving
 G(2,[[394,27.4],[394,31],[447,31.6],[447,28.2]]),G(2,[[447,28.2],[447,31.6],[497,29.4],[497,25.4]]),
 // south: grass between kerb and walk, two islands before the gate house, paving at the stop
 G(0,[[10,S0(10)],[10,-6.9],[92.5,-5.7],[92.5,S0(92.5)]]),G(0,[[104.4,S0(104.4)],[104.4,-7.6],[129.6,-7.6],[129.6,S0(129)]]),G(0,[[136.4,S0(136)],[136.4,-7.2],[152,-7.2],[152,S0(152)]]),
 G(2,[[104.4,-7.6],[104.4,-11.6],[196,-10.6],[196,-6.8],[152,-7.2],[138,-7.2]]),G(2,[[152,S0(152)],[152,-7.3],[196,-7],[196,S0(196)]]),
 G(0,[[207,S0(207)],[207,-2.7],[262,-1.9],[262,S0(262)]]),G(2,[[206.4,-3.2],[206.4,-8.2],[283.4,-7.6],[283.4,S0(283.4)],[262,S0(262)],[262,-2.2]]),
 G(2,[[307,-3],[307,-9.6],[326,-10],[326,-5.8]]),G(2,[[396,-6.4],[396,-10.1],[442,-9.9],[442,-5.8]]),
 // the last metres of ditches beside the mouths
 G(0,[[92,S0(92)],[92,-5.7],[95.9,-5.7],[95.9,S0(96)]]),G(0,[[102.4,S0(102)],[102.4,-6.4],[104.6,-6.4],[104.6,S0(104)]]),G(2,[[195.8,S0(196)],[195.8,-6.9],[198.4,-6.9],[198.4,S0(198)]]),G(2,[[204.4,S0(204)],[204.4,-5.6],[207.2,-5.4],[207.2,S0(207)]]),G(2,[[283,-6],[283,1.2],[288,1.4],[288,-6]]),
 // ledges along the foot of the ramp and the island under the flyover
 G(2,[[378,mid(385)+8.4],[378,25.4],[386,25.2],[470,25],[470,mid(470)+9]]),G(2,[[470,mid(470)+9],[470,25],[543,20],[543,mid(543)+9]]),G(2,[[376,mid(385)-8.4],[376,-3],[386,-2.6],[470,-3.2],[470,mid(470)-9]]),G(2,[[470,mid(470)-9],[470,-3.2],[543,-7],[543,mid(543)-9]]),G(2,[[543,-6],[543,18.4],[562,17.6],[562,-6]])];
const d0=[[1158.75,274.95,168.5,-7.6],[1133,255.45,143.5,24]];
export const moveStops=d0.map(([x,z,a,b])=>[x,z,...at(a,b)]);
export const clear=[
 box4(6,391,-5.6,22.6),box4(391,560,-9,27),box4(560,740,-20,24),box4(83,200,19,25.4),box4(282,392,21,34.6),box4(392,512,25,37.8),box4(512,556,24,34.6),box4(216,296,21,29.4),box4(432,556,-20,-7),
 box4(262,308,-38,-2),box4(306,376,-10.4,-2),box4(103,199,-13,-3),box4(206,262,-10,-1),box4(118,128,-18,-12),box4(9,63,-30,-17),box4(65,95,-12.6,-10.6)].map(R);
export const trees=[
 // south: young elms and a thuja on the slope, a low spruce on the island, a tall poplar at the stop, the old stump of an elm by Kasteev street
 [36.4,-13.6,5.2,3],[42.6,-6,4.4,'elm'],[46.8,-5.6,3.6,'elm'],[52.7,-6.1,5.4,'elm'],[84.6,-14.2,12,'elm'],[107.8,-14.8,13.5,'elm'],[114.6,-5.7,3.8,3],[117.4,-14.6,10.5,'elm'],[145.7,-5,4.6,'elm'],[149.3,-9.6,9,'elm'],
 [156.8,-13.6,11,'elm'],[164.2,-14.4,12.6,'elm'],[172.9,-13.4,9.4,'elm'],[180.6,-12.6,17,1],[193.4,-12.8,13,'street'],[210.6,-10.6,9.6,'elm'],[216.2,-10.4,7.2,'elm'],[251.4,-11.8,8,'elm'],[257.6,-14.4,9.6,'elm'],
 [311.8,-12.6,7.6,'elm'],[319.6,-13.2,9,'elm'],[329.4,-14.8,6.4,'elm'],[338.3,-13.8,7.6,'elm'],[348.9,-14.6,5.6,'elm'],[359.2,-15.8,8.2,'elm'],[367.6,-13.9,6.2,'elm'],
 // north: elms and oaks that lean over the fence of the park
 [88.6,26.2,12.4,'elm'],[96.2,28.6,14,'elm'],[109.4,25.8,11,'oak'],[119,27.4,13,'elm'],[166.4,26.4,12.2,'elm'],[176.8,25.7,10,'elm'],[188.7,27.3,14.4,'oak'],[299.4,31.6,9.6,'elm'],[309.6,33.8,11.4,'elm'],[327.4,35.6,12.8,'elm'],[341.8,36.4,10.6,'elm'],[363.2,36.8,13.4,'elm'],[379.6,36.2,11,'elm'],[401.4,37.4,12.6,'elm'],[423.8,36.8,14,'elm'],
 ...[[210,28,1.6],[213.4,29.2,1.3],[326,-11.6,1.4],[333.2,-11.2,1.1],[345.6,-11.8,1.5],[354,-11.4,1.2],[364.4,-12,1.3]].map(p=>[...p,4]),
 // clipped thujas between the walk and the office
 ...[514.2,516.9,519.4,522.4,524.8,529.3,532,534.4].map((a,i)=>[a,33.2+(i%3)*.12,2.3+((i*7)%5)*.22,3])].map(([a,b,...o])=>[...at(a,b),...o]);
const LAMPS=[15.5,48,81.4,116,149.7,184,217.4,251,302.6,335,368.4];export const HIGH=[398.6,431,464.4,497,530.6,563,596.4,629,662,694.6,727,760,792.6,825];
const TO_N=Math.atan2(N[1],N[0]);
export const median=[{x0:996,x1:1376,a:TO_N,at:LAMPS.map(a=>at(a,M(a)))}];
export const lamps=[...[[312,26.6],[342.6,29.6],[374,30],[406.6,30.2],[438,30.4],[470.4,29.8],[503,28]].map(([a,b])=>streetLamp(at(a,b),TO_N+Math.PI)),...[[321,-8.2],[352.4,-8.4],[384,-9],[416.6,-8.6],[449,-9.2],[481.4,-10.6],[514,-12.4]].map(([a,b])=>streetLamp(at(a,b),TO_N))];
const NOISE=[[[296,29.4],[310,31.4],[326,33],[345,33.4],[392,33.5],[440,34],[447.6,37.2]],[[447.6,37.2],[500,35.9],[511.6,35.4]]];
export const fences=[
 // the guard rails on both sides of the kerb
 ...[-1,1].map(g=>fence(R([[8.1,M(8.1)+g*.42],[12,M(12)+g*.42],[140,M(140)+g*.42],[278,M(278)+g*.42],[383,mid(385)+g*.42]]),3,.8)),fence(R([[263,-.9],[281.6,-.5]]),3,.8),
 // north: the wall of grey blocks, sheets towards the park. The gate, the noise fence and the wall in the south are drawn below, these lines only make them solid
 fence(R([[4,17.5],[73,17.8],[84.4,20.6]]),1,2.7),fence(R([[84.4,20.7],[128,22.6]]),4,2.2),fence(R([[163,23],[199,23.8]]),4,2.2),...NOISE.map(P=>fence(R(P),5,3)),
 fence(R([[66,-11.3],[94,-12.2]]),4,2.3),fence(R([[104.6,-12.6],[121.3,-13.2]]),4,2.3),fence(R([[126.6,-13],[152,-12.6],[152.4,-16.4],[195.6,-16.8]]),4,2.3),fence(R([[207.4,-8.5],[258,-7.9]]),5,3.1),
 fence(R([[308,-10.2],[323,-10.4]]),4,2.4),fence(R([[323,-10.6],[372,-11]]),1,.6),fence(R([[379,-11.6],[397.6,-11.8]]),2,1.5)];
export const cars=[[13.4,1],[18.2,1],[26.4,-1],[30,1],[41.6,-1],[56,1]].map(([a,g],i)=>[...at(a,-23+(i%3)*.3),N[0]*g,N[1]*g]);
const {line,patch}=roadPaint(at),Y=1,long=(f,a0,a1,c,w=.13)=>{const o=[],n=Math.round((a1-a0)/12);for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;o.push(line([p,f(p)],[q,f(q)],w,c))}return o};
/** the edges of the side roads and the fields of arrows before the noses of the ramp */
const LINK_N=[[380,26],[445,26.3],[543,21.3]],LINK_S=[[377,-3.8],[434,-3],[492,-5.8],[540,-8.8]];
const nose=(p,q,r,s,n)=>[line(p,q,.16,Y),line(r,s,.16,Y),...Array.from({length:n},(_,i)=>{const t=(i+.9)/(n+.3),e=(u,v,k)=>[u[0]+(v[0]-u[0])*k,u[1]+(v[1]-u[1])*k],a=e(p,q,t),b=e(r,s,t);return line(e(a,b,.14),e([a[0]-1.4,a[1]],[b[0]-1.4,b[1]],.86),.42)})];
export const marks=[
 ...patch(26,-1,5,1.6,.34),...patch(71,11,4.4,1.4,.36),...patch(97.6,-1.2,6,2.2,.4),...patch(134,12.6,3.4,1.7,.3),...patch(203,3.4,7,1.5,.38),...patch(238,13.6,4.2,2,.32),...patch(312,.4,5.4,1.8,.36),...patch(356,21,3.6,1.5,.32),
 ...long(a=>M(a)-1.15,14,382,Y),...long(a=>M(a)+1.15,14,382,Y),...long(a=>M(a)-9.05,14,90,0),...long(a=>M(a)-8.95,210,280,Y),...long(a=>M(a)+8.75,164,274,Y),
 ...nose([345,mid(385)-9.6],[383,mid(385)-9.4],[345,1.7],[381,-.1],6),...nose([343,21.2],[383,21.3],[343,21.7],[381,23.6],6),
 ...long(a=>mix(LINK_N,a)-2.15,386,542,Y),...long(a=>mix(LINK_N,a)+2.15,346,542,Y),...long(a=>mix(LINK_S,a)-3,344,540,Y),...long(a=>mix(LINK_S,a)+3,386,540,Y)];

// ---------------------------------------------------------------- the picture
const YELLOW=C('#d59a16'),PIPE=C('#8c8f8f'),CAP=C('#776a5e'),KERB=C('#8b877e'),DARKRAIL=C('#54585c'),WHITERAIL=C('#c4c6c3');
const WALL={hq:[...at(592,-42),...at(585,-32),...at(585,-53)]};
/** five plain round pillars in a row under a beam */
export function pier(kit,a){const{S,X,Z,y}=kit,{quad}=tools(kit),place=streetObjects(kit,at,U),pt=(a,b,h)=>{const p=at(a,b);return[p[0]-X,h,p[1]-Z]},n=[N[0],0,N[1]],s=[-N[0],0,-N[1]],ground=(a,b)=>y(...at(a,b))-.13;
 const m=mid(a);if(!kit.here(...at(a,m)))return;for(const o of[-10,-5,0,5,10]){const q=place(a,m+o);if(!q)continue;const h=top(a,o)-1.05-ground(a,m+o)-.13;turned(q,[[.78,-.4],[.78,.8]],C('#4d5052'),12);turned(q,[[.7,.8],[.7,h-.9]],C('#c2bfb6'),12);q.post(0,0,.72)}
  const f=(d,o,h)=>pt(a+d,m+o,top(a,o)-1.09-h);for(const g of[-1,1]){quad(S.trim,f(g*.8,-11,0),f(g*.8,11,0),f(g*.8,11,1),f(g*.8,-11,1),[U[0]*g,0,U[1]*g],C('#c2bfb6'));quad(S.trim,f(-.8,g*11,0),f(.8,g*11,0),f(.8,g*11,1),f(-.8,g*11,1),g>0?n:s,C('#c2bfb6'))}quad(S.trim,f(-.8,-11,1),f(.8,-11,1),f(.8,11,1),f(-.8,11,1),[0,-1,0],C('#8f8d86'))}
export function draw(kit){
 const{S,X,Z,here,y}=kit,{quad}=tools(kit),place=streetObjects(kit,at,U),pt=(a,b,h)=>{const p=at(a,b);return[p[0]-X,h,p[1]-Z]},on=(a,b)=>here(...at(a,b)),up=[0,1,0],n=[N[0],0,N[1]],s=[-N[0],0,-N[1]],ground=(a,b)=>y(...at(a,b))-.13;
 // ---- the ramp: stone walls under a dark band, a ledge at their foot; the end of the fill under the first span
 for(const[g,nn]of[[1,n],[-1,s]]){const e=a=>mid(a)+g*(HALF*2+.4),yy=a=>top(a,g*HALF*2)+.02,low=a=>ground(a,e(a))-.2;
  stoneWall(kit,392,END,(a,v,o)=>pt(a,e(a)+g*o,low(a)+v),a=>Math.max(.2,yy(a)-.5-low(a)),nn,{on:a=>on(a,e(a))});
  for(let a=386;a<END-.1;a+=6){const m=Math.min(END,a+6);if(!on((a+m)/2,e(a)))continue;const c=g*.12;quad(S.trim,pt(a,e(a)+c,yy(a)-.52),pt(m,e(m)+c,yy(m)-.52),pt(m,e(m)+c,yy(m)+.27),pt(a,e(a)+c,yy(a)+.27),nn,CAP);quad(S.trim,pt(a,e(a)-g*.1,yy(a)+.27),pt(m,e(m)-g*.1,yy(m)+.27),pt(m,e(m)+c,yy(m)+.27),pt(a,e(a)+c,yy(a)+.27),up,CAP)}
  deckRail(kit,at,{a0:START,a1:FAR,line:a=>mid(a)+g*(HALF*2+.2),level:a=>top(a,g*HALF*2)+.27,post:YELLOW,pipe:PIPE,step:3});
  deckRail(kit,at,{a0:START,a1:FAR,line:a=>mid(a)+g*.42,level:a=>top(a)+.2,post:YELLOW,pipe:PIPE,step:4.2});
  // the kerb between the ways hides the seam of the two halves
  for(let a=START;a<FAR;a+=6){const m=Math.min(FAR,a+6);if(!on((a+m)/2,mid(a)))continue;const c=.68,p=(u,o,h)=>pt(u,mid(u)+g*o,top(u)+h);quad(S.trim,p(a,0,.2),p(m,0,.2),p(m,c,.2),p(a,c,.2),up,KERB);quad(S.trim,p(a,c,-.03),p(m,c,-.03),p(m,c,.2),p(a,c,.2),nn,KERB)}
  // paint: dashes between the two lanes, a yellow line at both edges
  const strip=(a,m,o,w,c)=>{const f=(u,v)=>pt(u,mid(u)+g*v,top(u,g*v)+.036);quad(S.trim,f(a,o-w),f(m,o-w),f(m,o+w),f(a,o+w),up,c)};
  for(let a=386;a<FAR;a+=8){if(!on(a+2,mid(a)))continue;strip(a,Math.min(FAR,a+3),5.3,.06,PALE);for(const o of[1.1,9.8])strip(a,Math.min(FAR,a+8),o,.065,C('#c8952a'))}}
 {const b0=mid(END)-HALF*2-.4,b1=mid(END)+HALF*2+.4,lo=b=>ground(END,b)-.2;stoneWall(kit,b0,b1,(b,v,o)=>pt(END+.03+o,b,lo(b)+v),b=>top(END)-1-lo(b),[U[0],0,U[1]],{on:b=>on(END,b)})}
 for(const a of HIGH)if(on(a,mid(a)))streetMast(kit,at,a,mid(a),top(a)+.2,{h:10,arms:[1,-1]});
 // ---- the piers beside Ormanov street: five plain round pillars under a beam
 for(const a of[559,584])pier(kit,a);
 // ---- the walks: roofs of pale plastic over the slopes, open railings over the road and along the flyover
 const W=(k,c,d)=>WAYS[k][0].slice(c,d).map(([a,b,h])=>[...at(a,b),h+.02]),cream=C('#cfc6a4');
 coveredWay(kit,W('bridge',0,3).concat([[...at(278.6,20.6),13.5]]),{w:3,roof:null,rail:DARKRAIL,post:DARKRAIL});
 coveredWay(kit,W('landing'),{w:7.2,h:2.7,bay:4,arch:.9,sides:[],roof:cream});{const p=(a,b)=>[...at(a,b),13.42];for(const P of[[p(293,20.8),p(293,28)],[p(293,28),p(277,28)],[p(293,20.8),p(280.4,20.8)],[p(277,20.8),p(277,24.3)]])coveredWay(kit,P,{w:0,out:0,roof:null,sides:[1],rail:DARKRAIL,post:DARKRAIL});
  for(const[a,b]of[[277.4,21.2],[281,27.7],[285,20.9],[285,27.9],[289,20.9],[289,27.9],[292.8,20.9],[292.8,27.9]]){const q=place(a,b);if(q)q.B(S.met,0,0,13.42-ground(a,b)-.13+1.35,.1,2.8,.1,DARKRAIL)}}
 coveredWay(kit,W('north',1),{arch:.35,roof:cream,rail:DARKRAIL,post:DARKRAIL});
 for(const[k,c,d]of[['s1',1,4],['s2',1,4],['s3',1,4],['s4',1,3]])coveredWay(kit,W(k,c,d),{arch:.45,roof:cream,rail:DARKRAIL,post:DARKRAIL});
 // the turns: a roof, and a railing on the outer side only
 for(const[k,c,d,g]of[['s1',3,5,-1],['s2',0,2,-1],['s2',3,5,1],['s3',0,2,1],['s3',3,5,-1],['s4',0,2,-1],['t1',0,2,-1],['t2',0,2,1],['t3',0,2,-1]])coveredWay(kit,W(k,c,d),{arch:.45,roof:k[0]==='t'?null:cream,sides:[g],rail:DARKRAIL,post:DARKRAIL});
 for(const[k,c]of[['south',1],['northRamp',1]])coveredWay(kit,W(k,c,8),{roof:cream,rail:WHITERAIL,post:WHITERAIL});
 for(const k of['south','northRamp'])coveredWay(kit,W(k,7),{roof:null,rail:WHITERAIL,post:WHITERAIL});
 coveredWay(kit,W('deckS',2),{w:3.2,roof:null,sides:[1],rail:WHITERAIL,post:WHITERAIL});coveredWay(kit,W('deckN',2),{w:3.2,roof:null,sides:[-1],rail:WHITERAIL,post:WHITERAIL});
 // their pillars: the underside is 1.1 m below the walk
 const under=(k,a,b)=>{const P=WAYS[k][0];let best=null,bd=1e9;for(let i=0;i+1<P.length;i++){const p=P[i],q=P[i+1],dx=q[0]-p[0],dz=q[1]-p[1],t=Math.max(0,Math.min(1,((a-p[0])*dx+(b-p[1])*dz)/(dx*dx+dz*dz))),e=Math.hypot(p[0]+dx*t-a,p[1]+dz*t-b);if(e<bd){bd=e;best=p[2]+(q[2]-p[2])*t}}return best-1.1-ground(a,b)-.13};
 for(const[k,a,b,l=2.2]of[['bridge',278.9,M(278.9),2.6],['s1',280.3,-8.4],['s1',280.3,-21],['s1',280.3,-34],['s2',276.2,-28],['s2',276.2,-14],['landing',281,22.6,3],['landing',281,26.8,3],['landing',291,22.6,3],['landing',291,26.8,3],['north',266,25.7],['north',254,25.6],['north',242,25.45],['south',480,-13.8],['south',492,-14.4],['south',504.6,-15],['south',517,-15.6],['south',530,-16.3],['south',540.4,-16.7],['northRamp',483,33.3],['northRamp',493,32.8],['northRamp',505,32.3],['northRamp',516,31.8],['northRamp',528,31.2],['northRamp',542,30.4]]){const h=under(k,a,b);if(h>1.1)flaredPillar(place(a,b),h,{l,r:k==='bridge'?.35:.4})}
 // ---- fences: the noise fence of the park, the blue gate at the mouth of the yard, the high wall on the south side: concrete below, white blocks between posts above
 for(const P of NOISE)noiseFence(kit,R(P));
 {const q=place(-.4,17.4);if(q){for(const e of[-1.6,1.6]){q.B(S.met,e,0,1.15,3.1,2.1,.07,C('#1d4f9c'),true);for(let k=-3;k<4;k++)q.B(S.met,e+k*.42,0,1.15,.05,2.1,.11,C('#173f80'),true)}for(const e of[-3.3,3.3])q.B(S.trim,e,0,1.2,.34,2.7,.34,C('#8b8a85'))}}
 for(let i=0;i<13;i++){const a=207.4+i*50.6/13,m=a+50.6/26,q=place(m,-8.5+(m-207.4)*.0119);if(!q)continue;const L=50.6/13,k=.94+.1*((i*5)%4)/3;q.B(S.trim,0,0,.2,L+.02,1.1,.4,C('#55534f'));q.B(S.trim,0,0,1.05,L+.02,.7,.36,C('#a3a098').map(v=>v*k));q.B(S.trim,0,0,2.2,L+.02,1.62,.24,C('#bdbab1').map(v=>v*k));for(let j=0;j<7;j++)for(const g of[-1,1])q.B(S.trim,0,g*.122,1.52+j*.23,L-.3,.018,.01,C('#85827a'));q.B(S.trim,-L/2,0,2.22,.34,1.66,.4,C('#a19d94'));q.B(S.trim,0,0,3.05,L+.1,.1,.42,C('#8e8b83'))}
 // ---- the gate of ribbed sheets beside the gate house, signs
 {const q=place(131.4,-12.84);if(q)for(const e of[-2,2])for(const g of[-1,1])q.B(S.met,e,g*.09,1.2,3.8,2.2,.04,C('#6d6f6d'),true)}
 noseSign(place(382.4,1.5));noStopSign(place(214.6,-1.4));
 // ---- the name of nobody on the roof of the office, only the frame of the sign and its cornice
 {const w=walls(kit,WALL).wall('hq');if(w){w.B(S.trim,w.L/2,23.4,.2,w.L+.4,.5,.4,C('#8d8069'));for(const h of[4,7.35,10.7,14.05,17.4,20.75])w.B(S.trim,w.L/2,h,.05,w.L,.14,.1,C('#a3947b'))}}
}
