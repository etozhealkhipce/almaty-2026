// Zone mikro: Abai avenue between Taitory batyr street and Aitei batyr street, both sides, 274 m, piece 33 of 34. Outlines, addresses, walks, the footbridge: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 7627673 (3 August 2023, westwards on the northern side road; its places lag some 15 m behind, half the picture has the tangent .64), press photographs of the new quarter Kalkaman-2 (5 August 2026: slabs of nine storeys in stripes of colour,
// the kindergarten, the bare earth between it and the avenue, the white house under a blue roof across the road), the satellite picture of Esri for ditches, bays, parked cars, young firs, the fifth slab and the house that the map does not have.
// Written by a = metres west of Taitory batyr along the line of the piece and b = metres north of it: at(a, b). The lawn between the halves lies from b = -5 to -10 at the start, 1 to -6.5 at the footbridge and -3 to -12 at the end.
// On no picture from the ground: the southern walk and platform, the eastern sides and northern ends of the slabs (drawn like the sides that are seen), the back of the office. The map has two walks and two ditches in the lawns that no picture shows.
// The halves keep the width of the map, three lanes of 3.5 m; the satellite picture shows them one to three metres wider.
import {C,r2} from './republic-parts.js';
import {fence,bench,bin,walls,streetObjects,roadPaint,roadSign,awning,archWindow,gatePost,tinFence,lowWall,trussWalk,barrelCover,legPair,bayStripes,blindBoard,crossRail} from './street-kit.js';
const O=[-10259,4942],LEN=Math.hypot(256,99),U=[-256/LEN,99/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const NO=HEAD(0,1),SO=HEAD(0,-1),WE=HEAD(1,0),EA=HEAD(-1,0);
const jit=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
/** b of a line of knots [a, b] at a */
const along=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]];return p[1]+(q[1]-p[1])*Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])))};
// the kerbs of the map from north to south: side road, northern half, southern half, side road
const n1=along([[20,24.75],[60,25.75],[90,26.25],[130,26],[200,25.75],[240,24.5],[274,23.9]]),n2=along([[0,17.5],[20,17.75],[60,18.75],[100,19.25],[140,19.25],[180,18.5],[220,18],[260,17.25],[274,16.8]]);
const nk=along([[0,6.3],[20,7],[40,7.75],[60,8.5],[80,9.25],[100,10.25],[120,11],[160,11.25],[180,11],[220,10.5],[240,9],[260,8.25],[274,7]]),nm=along([[0,-4.5],[20,-3.75],[60,-2],[100,-.5],[120,.25],[140,1],[180,.25],[220,-.25],[240,-1.25],[260,-2.5],[274,-3.4]]);
const sm=along([[0,-9.75],[20,-8.5],[40,-7.75],[100,-7],[140,-6.5],[180,-6],[200,-7.5],[220,-8.75],[240,-9.75],[260,-11],[274,-11.9]]),sk=along([[0,-20.5],[20,-19.25],[40,-18],[100,-17.5],[140,-17],[160,-16.5],[200,-17.75],[220,-19],[240,-20.5],[260,-21.25],[274,-22.6]]);
const s1=along([[0,-28.5],[40,-27.5],[80,-26.75],[120,-26],[170,-26],[200,-26.5],[240,-28],[274,-29.4]]),s2=along([[0,-33],[20,-32.5],[40,-31.75],[80,-31],[120,-30.5],[170,-30.25],[200,-31],[240,-32.25],[260,-33],[274,-33.8]]);

// ---------------------------------------------------------------- houses
const RED=C('#a3222b'),TEAL=C('#23818d'),ORANGE=C('#dd8a1f'),TAUPE=C('#9a8675'),BLACK=C('#2c2928'),BROWN=C('#665b55');
/** the slabs of Kalkaman-2: corners NE, SE, SW, NW as the map has them, colour of the stripes, colour of the foot */
const SLABS=[[[19.19,-83.18],[21.42,-137.32],[35.18,-136.71],[32.95,-82.57],TEAL,BLACK],[[70.12,-81.39],[72.35,-135.53],[86.11,-134.92],[83.88,-80.78],RED,BLACK],[[138.57,-78.29],[138.93,-132.46],[152.64,-132.3],[152.28,-78.13],ORANGE,BROWN],[[139.9,-148],[140.26,-202.17],[153.97,-202.01],[153.61,-147.84],TEAL,BLACK]];
const NINE=(q,o)=>({lv:9,kind:3,k:11,sd:.73,h:28,shape:0,wall:'#dbd9d3',roof:'#8b8d8a',plinth:C('#4b4744'),shops:0,balconies:false,blind:e=>e.L<17,entrances:[.24,.76].map(t=>at(q[3][0]+(q[2][0]-q[3][0])*t,q[3][1]+(q[2][1]-q[3][1])*t)),...o});
const mid=q=>at((q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2),V=(a,b,lv,wall,roof,o)=>[...at(a,b),{lv,kind:5,k:13,sd:.4,wall,shape:1,roof,...o}];
export const houses=[
 ...SLABS.slice(0,3).map(q=>[...mid(q),NINE(q)]),
 // the kindergarten: two storeys, pale walls between boards of green and yellow
 [...at(200,-120),{lv:2,kind:8,k:0,sd:.5,h:8.2,shape:0,wall:'#dcd8ca',roof:'#5b5e61',plinth:C('#6a6863'),balconies:false,bare:true,entrances:[at(191.98,-126)]}],
 // the office on the corner: travertine, its glass is drawn
 [...at(36,52),{lv:3,kind:4,k:12,sd:.4,h:14,shape:0,wall:'#c6b294',roof:'#5f8a93',plinth:C('#6f6a62'),blind:()=>true,entrances:[at(35.3,41.25)],balconies:false}],
 // the garden house of the map is gone on the satellite picture
 [...at(159,49),{gone:true}],
 // the second line: roofs as they look from above
 V(71,73,1,'#a89a88','#6b5140'),V(122,73,1,'#b8ab96','#7b7f80'),V(178,82,1,'#bfb29c','#54685c'),V(205,86,1,'#c2b8a6','#7d4a3c'),V(268,77,2,'#cbbfa6','#5d6163',{h:7.2})];
export const build=[
 {ring:SLABS[3].slice(0,4).flatMap(p=>at(...p)),...NINE(SLABS[3])},
 // brick in 2023, white under a dark blue roof in 2026: two storeys, a bay on each side of the front
 {ring:line([244.4,41.8],[249.6,41.8],[249.6,43.4],[257.8,43.4],[257.8,41.8],[263,41.8],[263,58.6],[244.4,58.6]).flat(),kind:0,lv:2,k:13,sd:.4,h:7.4,shape:1,wall:'#d9d6cc',roof:'#33475a',plinth:C('#8a857b'),entrances:[at(253.7,43.4)]}];

// ---------------------------------------------------------------- the ground
const EARTH=[128,109,82,225],SLATE=[150,147,140,255];
const cut=(a0,a1,s=40)=>{const n=Math.max(1,Math.round((a1-a0)/s));return Array.from({length:n},(_,i)=>[a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n])};
/** a lawn from kerb to kerb; it reaches under the asphalt a little, which stays */
const verge=(a0,a1,lo,hi)=>cut(a0,a1).map(([p,q])=>[0,line([p,lo(p)],[q,lo(q)],[q,hi(q)],[p,hi(p)]),null,true]);
const lane=(a0,a1,b0,b1,c)=>[2,strip(a0,a1,b0,b1),c||null,true],pitch=(P,c)=>[8,line(...P),c];
/** the bays of both stops, the car park along the southern side road */
export const wide=[line([112,8],[115,10.8],[122.5,14.8],[156.5,14.8],[164.5,11.2],[167,8]),line([108,-14],[111,-17.4],[121,-20.2],[152,-20.2],[161,-16.5],[164,-14]),
 line([8,s2(8)+1],[10.5,s2(10.5)-1.8],[40,s2(40)-1.8],[80,s2(80)-1.8],[106,s2(106)-1.8],[109,s2(109)+1]),line([198,s2(198)+1],[201,s2(201)-1.8],[240,s2(240)-1.8],[260,s2(260)-1.8],[267,s2(267)-1.8],[270,s2(270)+1])];
export const inlay=[
 ...verge(0,274.4,a=>nk(a)-.8,a=>n2(a)+.8),...verge(0,274.4,a=>sm(a)-.8,a=>nm(a)+.8),
 // the platforms of the stops, the square at both stairs of the footbridge, the way to the side roads
 lane(121,153,14.6,19.6),lane(121,153,-26.6,-20),lane(143,185,25.4,36,SLATE),lane(145,172,-39.2,-30,SLATE),
 // before the office: the court inside its fence and the path to the walk
 lane(15.4,56,38.4,42.6),lane(33.4,37.4,31,38.6),
 // the yard of the white house
 lane(263,273,38,60),lane(252,255.4,37.6,43.6),
 // Kalkaman-2: bare levelled earth between the walk and the drive, walks of slabs along the houses, playgrounds in soft colours
 [10,line([9.5,-40.2],[60,-39],[112,-38],[143,-40],[143,-66.5],[60,-65.6],[11,-66.5]),EARTH,true],[10,line([143,-40],[174,-40],[220,-39],[268,-41],[268,-70],[180,-68],[143,-66.5]),EARTH,true],
 ...[[34.2,-79],[85,-77.6]].flatMap(([a,b])=>[lane(a+3.6,a+6.6,b-59,b),lane(a-1,a+3.8,-97.8,-94.8),lane(a-1,a+3.8,-124.4,-121.4)]),
 lane(178.8,191.6,-133,-126,SLATE),lane(180.4,187.6,-155,-93,SLATE),lane(180.4,265.6,-98.6,-92.6,SLATE),
 pitch([[163,-92],[174,-91],[174.6,-99],[169,-104],[163,-101]],[52,104,128,255]),pitch([[163.4,-108],[174.4,-107],[174.6,-119],[163.6,-119]],[126,58,48,255]),pitch([[163.6,-125],[170,-124],[174.8,-130],[174.6,-138],[163.8,-138]],[62,112,92,255])];
export const clear=[strip(0,274.6,-13,23),strip(8,274.6,24,33.6),strip(0,274.6,-31,-13),strip(1,276,-72,-30),strip(56,98,34,60),strip(190,274.4,33,62),strip(100,186,34,42),strip(150,170,42,54),strip(12,60,33,42.4),strip(156,272,-150,-72)];
const SP=[[14,44.2,73.6,104,160.6,190,220.4,250],[8,38.6,68,98.4,129,158,187.4,218,247.6],[10.6,40,70.4,100,176,205.6,236]],ANG=Math.atan2(N[1],N[0]),two=(a,b)=>[0,Math.PI].map(g=>[...at(a,b),+(ANG+g).toFixed(3),1]),lawn=a=>(nm(a)+sm(a))/2;
/** masts with two arms in all three lawns */
export const lamps=[...SP[0].flatMap(a=>two(a,n2(a)-1.1)),...SP[1].flatMap(a=>two(a,lawn(a))),...SP[2].flatMap(a=>two(a,s1(a)+1.2))];
/** the car park at the houses and the shelter of the southern stop stands on its platform, behind the bay */
export const moveStops=[[...at(137.3,-18.5),...at(137.3,-22.4)]];

// ---------------------------------------------------------------- trees: whips in the lawns, small firs at the walks, old gardens in the north
const LAMPED=SP.flat(),free=(a,k)=>!SP[k].some(l=>Math.abs(l-a)<1.4)&&Math.abs(a-168)>3.4;
const ROW=Array.from({length:58},(_,i)=>i).flatMap(i=>{const a=3+i*4.7+jit(i,1)*2;return a>272||jit(i,2)<.2||!free(a,1)?[]:[[a,lawn(a)+(i%2?1.2:-1.1)+jit(i,3)*.4,2.4+jit(i,4)*2.2,i%9===4?4:'birch']]});
const KERB=[4.6,10,19.4,25.6,33.8,39.2,50.4,56,62.8,69,80.4,86.2,94,110.6,174.6,181.4,186.6,197,203.4,212,216.8,227.6,234.4,241,246,257,263.4,271].map((a,i)=>[a,n2(a)-(i%3===1?1.4:4.4)-jit(i,5)*.5,2.6+jit(i,6)*2.4,'birch']).filter(p=>free(p[0],0)&&p[1]>nk(p[0])+1);
const SOUTH=[14.8,22.4,29,46.6,55.4,63,78.6,88,94.6,182,193.6,199,212.4,226.8,243,254.6,262].map((a,i)=>[a,(sk(a)+s1(a))/2+(jit(i,7)-.5)*2.2,2.3+jit(i,8)*1.8,i%6===5?4:'birch']);
const FIRS=(a0,a1,b,k)=>Array.from({length:Math.floor((a1-a0)/4.1)},(_,i)=>i).flatMap(i=>jit(i,k)<.24?[]:[[a0+i*4.1+jit(i,k+1)*1.4,b(a0+i*4.1)+(jit(i,k+2)-.5)*.5,1.2+jit(i,k+3)*1.1,3]]);
const HEDGE=a=>n1(a)+1.5;
export const trees=[...ROW,...KERB,...SOUTH,...FIRS(14,94,HEDGE,20),...FIRS(196,268,HEDGE,40),...FIRS(60,96,()=>35.4,50),...FIRS(104,142,()=>37.6,60),...FIRS(194,236,()=>35.6,70),[18,35.6,2.2,3],[25.4,35.2,1.8,3],[43.6,35.4,2.4,3],[50.6,35.8,1.7,3],
 // the gardens behind the fence, the tree before the white house
 ...[[107.6,46.8,8.2],[113.4,53,9.6],[124.6,45.4,7.4],[131.8,50.2,10.2],[139,44.8,6.8],[156.6,46.4,7.8],[164.8,52.8,9],[175.4,46.6,6.6],[237.6,41.2,6.8],[222.4,40.4,5.6]].map(p=>[...p,'elm']),[145.6,56.6,12.4,1],
 // the big tree of the satellite picture at the southern walk, young ones at the new houses
 [222.6,-41.6,9.2,'elm'],[216.8,-43,6.8,'elm'],...[[43.6,-79],[62.4,-79.6],[94.6,-88],[95,-106],[94.4,-128],[43.8,-104],[44.2,-117],[95.6,-79.4],[62.8,-108],[132.6,-96]].map(([a,b],i)=>[a,b,2.6+jit(i,9)*1.4,'birch'])].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);
const GARDEN=[[104.6,41.4],[145,40.2],[182.4,38.6]],KG=[[[178.6,-126],[178.6,-89],[267,-92]],[[257,-158],[178.6,-158],[178.6,-133]]];
export const fences=[
 // solid for what draw() shows: the sheets of the gardens, the railing of the platform
 fence(line(...GARDEN),5,1.9),fence(line([121.6,18.3],[151,18.3]),5,1.1),
 fence(line([57,62.6],[56.6,38.2],[37.8,38.2]),0,1.5),fence(line([33,38.2],[15,38.2]),0,1.5),fence(line([57.4,64],[97,62.4]),1,1.8),
 fence(line([231.6,37.4],[251.6,37]),1,1.9),fence(line([255.8,36.9],[273.4,36.4],[274.6,60]),1,1.9),fence(line([195,55.4],[216.4,52]),1,.8),fence(line([231.6,37.4],[232.6,60]),4,1.8),
 // the black railing of the kindergarten
 ...KG.map(P=>fence(line(...P),0,1.7))];

// ---------------------------------------------------------------- things
export const things=[bench(at(48.2,33),SO),bench(at(238.4,31.5),SO),bin(at(50.8,33),SO),bench(at(161,-116.4),WE,'bench_cast'),bench(at(161,-111),WE,'bench_cast'),[...at(168.6,-96),SO,'slide'],[...at(169,-113),WE,'swing'],[...at(166.4,-132),SO,'carousel'],[...at(171.4,-134),SO,'seesaw'],[...at(161.6,-31.4),EA,'bin']];
const turn=(a,b,u=1,n=0)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)],JUNC=[115,151.6];
export const cars=[
 // where the satellite picture shows them: along the northern kerb of the northern side road, along the southern kerb of the southern one, at the kindergarten
 ...[10.5,18.7,25,32.8,45.8,55,61.7,68,119,125.5,132,138,143.8,161.4,199,205.2,222,255.6].map((a,i)=>turn(a,n1(a)-1.15-jit(i,11)*.15)),
 ...[14,23.3,30.8,43.8,56.7,63,69.2,75.6,82,88.2,94.4,101.4].map((a,i)=>turn(a,s2(a)-.7-jit(i,12)*.15,-1)),...[126.6,133.4,140,179,185.4,193.7].map(a=>turn(a,s2(a)+1.15,-1)),...[203,214.7,221.2,227.6,237].map((a,i)=>turn(a,s2(a)-.7-jit(i,13)*.15,-1))];
const ink=roadPaint(at),long=(a0,a1,f)=>cut(a0,a1,20).map(([p,q])=>ink.line([p,f(p)],[q,f(q)],.15)),NB=a=>nk(a)-3.55,SB=a=>sk(a)+3.55;
export const marks=[...[[27,2.4,6.2,1.3,.32],[66,5.8,4.8,1.6,.3],[96,1.6,7,1.1,.34],[141,8.2,5.2,1.8,.3],[187,3.4,6.4,1.2,.34],[231,6.2,4.6,1.5,.3],[262,-.6,5.8,1.3,.32],[18,-15.6,5.4,1.4,.32],[58,-10.4,6.6,1.2,.34],[112,-12.8,4.8,1.7,.3],[176,-9.2,7.2,1.1,.36],[214,-15.4,5,1.6,.32],[252,-13.4,6,1.3,.3],[83,21.6,5.6,1.8,.32],[173,22.4,4.6,1.4,.3],[92,-28.6,5,1.5,.3]].flatMap(p=>ink.patch(...p)),
 ...[[[53,-1.6],[53.6,2.2],[52.9,6.6]],[[206,1],[206.7,5.4],[206,9.8]],[[124,-7.4],[124.6,-12],[123.8,-16.4]],[[240,-10.8],[240.6,-15],[240,-19.6]]].flatMap(ink.crack),
 ...long(2,113,NB),...long(167,273,NB),...long(2,109,SB),...long(163,273,SB),...[12,62,111,176,210,260].flatMap(a=>ink.letter(a,nk(a)-1.8,1)),...[33,82,182,234,268].flatMap(a=>ink.letter(a,sk(a)+1.8,-1)),
 // the crossing of the southern side road at the stairs
 ...Array.from({length:4},(_,i)=>ink.line([150,-26.7-i],[153.2,-26.7-i],.5))];

// ---------------------------------------------------------------- the footbridge
const BN=[168.58,33.73,45.8],BS=[167.8,-36.75,47.9],LN=[165.6,33.7,45.8],LS=[164.8,-36.8,47.9],FN=[148.6,33.5,40.26],FS=[147.4,-37,42.4];
/** the stairs of the map fall six metres in thirteen; in life they run east for some twenty under their arched roofs. The deck keeps its heights, low kerbs instead of parapets */
export function ways(T,X,Z){
 if(X!==-10752||Z!==4608)return;const put=([a,b,y])=>{const p=at(a,b);return[p[0]-X,p[1]-Z,y]},near=(P,q)=>{const p=at(q[0],q[1]);return Math.hypot(P[0]+X-p[0],P[1]+Z-p[1])<2.5};
 T.strips=T.strips.map(s=>{if(s.edge!==-1)return s;const n=near(s.P,BN),m=near(s.P,BS);if(!n&&!m)return s;
  if(s.kind===1)return{...s,rail:.17};return{...s,kind:1,rail:.17,P:(n?[BN,LN,FN]:[BS,LS,FS]).flatMap(put)}});
}

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],OFF=[36,52];
/** walls that carry something, from left to right as seen from outside */
export const WALL={south:on(OFF,[51.67,40.08],[18.92,42.43]),east:on(OFF,[18.92,42.43],[20.45,63.02]),west:on(OFF,[53.24,60.69],[51.67,40.08]),north:on(OFF,[20.45,63.02],[53.24,60.69]),
 kgW:on([240,-125],[249.77,-113.55],[247.57,-151.13]),kgE:on([200,-120],[190.7,-147.82],[193.14,-106.29]),kgN1:on([200,-120],[198.99,-101.19],[206.16,-101.58]),kgN2:on([240,-120],[236.72,-108.63],[243.95,-109.05]),kgN3:on([220,-128],[209.41,-125.09],[230.22,-126.21])};
SLABS.forEach((q,i)=>{const c=[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2];WALL['w'+i]=on(c,q[3],q[2]);WALL['e'+i]=on(c,q[1],q[0]);WALL['n'+i]=on(c,q[0],q[3]);WALL['s'+i]=on(c,q[2],q[1])});
/** stripes over the bays of the long sides: [bay, from storey, to storey, 1 the bright colour, 0 taupe], and the columns of balconies */
const LONG=[[[[0,2,9,0],[2,1,9,1],[5,0,9,1],[6,0,9,1],[7,2,9,0],[9,0,7,1],[12,0,9,1],[13,4,9,0],[16,2,6,0],[17,6,9,0]],[8,14]],[[[0,4,9,0],[1,2,6,0],[4,0,9,1],[5,2,9,0],[8,0,8,1],[11,0,9,1],[12,0,9,1],[15,1,9,1],[17,2,9,0]],[3,9]]];
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),STONE=C('#cdbb9c'),SHADE=C('#a8977b'),GLASS=[.055,.08,.1],FRAME=[.04,.045,.045];
 // ---- the office: bands of glass round the corners, tall windows between pilasters, a cornice over the ground floor, a stepped middle with a round window
 const tall=(W,u,w,h0,h1)=>{W.B(M.gl,u,(h0+h1)/2,.05,w,h1-h0,.06,GLASS);for(const g of[-1,1])W.B(M.trim,u+g*(w/2+.22),(h0+h1)/2,.1,.4,h1-h0+.5,.2,STONE);W.B(M.met,u,(h0+h1)/2,.1,.07,h1-h0,.06,FRAME);for(let h=h0+1.5;h<h1-.4;h+=1.7)W.B(M.met,u,h,.1,w,.07,.06,FRAME)};
 const corner=(W,u,w)=>{for(let k=0;k<7;k++)W.B(M.gl,u,5.6+k*1.12,.04,w,.52,.05,GLASS);for(let k=0;k<3;k++)W.B(M.gl,u,1.1+k*1.15,.04,w,.5,.05,GLASS)};
 for(const[k,from,to,n]of[['south',3.4,11.2,3],['east',3.4,0,4],['west',3.4,0,4],['north',3.4,0,6]]){const W=wall(k);if(!W)continue;const L=W.L;
  W.B(M.trim,L/2,4.6,.28,L+.56,.5,.56,STONE);W.B(M.trim,L/2,13.7,.18,L+.36,.5,.36,STONE);W.B(M.trim,L/2,.45,.05,L,.9,.1,C('#7f786c'));corner(W,1.7,2.6);corner(W,L-1.7,2.6);
  const put=(a,b,m)=>{for(let i=0;i<m;i++){const u=a+(b-a)*(i+.5)/m;tall(W,u,1.7,5.3,12);tall(W,u,1.7,.95,3.95);W.B(M.met,u+(b-a)/m/2,7.6,.16,.16,.34,.2,FRAME)}};
  if(!to){put(from,L-from,n);continue}put(from,to,n);put(L-to,L-from,n);
  // the middle: it stands out, rises in two steps and carries the arch over the entrance
  const c=L/2;W.B(M.trim,c,9.1,.17,9.8,8.4,.34,C('#c6b294'));W.B(M.trim,c,14.4,-.1,9.8,1.3,.9,STONE);W.B(M.trim,c,15.3,-.1,7.4,.9,.9,STONE);W.B(M.trim,c,15.85,-.05,7.8,.2,1.1,SHADE);W.B(M.trim,c,13.5,.4,9.9,.22,.14,SHADE);
  const F={...W,at:(u,h,o)=>W.at(u,h,o+.35),B:(m,u,h,o,...r)=>W.B(m,u,h,o+.35,...r)};archWindow(kit,F,c,5.9,9.6,2.9,{glass:GLASS,stone:STONE,bars:4});
  W.B(M.trim,c,4.55,1.1,7.4,.6,2.2,STONE);W.B(M.trim,c,4.95,1.1,7.7,.2,2.4,SHADE);for(const g of[-1,1]){W.B(M.trim,c+g*3.2,1.9,1.8,.62,5,.62,STONE);W.B(M.gl,c+g*2.1,2,.05,1.3,2.9,.06,GLASS)}}
 // ---- Kalkaman-2: stripes of colour round the windows of the long sides, blind white ends with ribbons, a black foot of two storeys
 SLABS.forEach((q,i)=>{const[,,,,hot,foot]=q,O2={lv:9,h:28,foot,low:2};
  ['w','e'].forEach((s,j)=>{const W=wall(s+i),[S,open]=LONG[(i+j)%2];if(!W)return;bayStripes(kit,W,S.map(([b,f,t,c])=>[b,f,t,c?hot:TAUPE]),{...O2,open:open.filter(()=>i!==0||j===0),slab:hot});W.B(M.trim,W.L/2,28,.06,W.L+.1,.3,.24,C('#a9a8a3'))});
  ['n','s'].forEach((s,j)=>{const W=wall(s+i);if(!W)return;const L=W.L;W.B(M.trim,L/2,3.1,.04,L+.1,7.2,.1,foot);W.B(M.trim,L/2,28,.06,L+.1,.3,.24,C('#a9a8a3'));
   for(const[u,w,a,b,c]of j?[[.16,1.5,6.7,27.8,TAUPE],[.38,.85,9.5,25,hot],[.52,.32,14,26.4,BLACK],[.66,.9,16,27.8,hot],[.88,.8,8.4,27.8,hot]]:[[.12,.8,9.2,27.8,hot],[.3,.9,12.4,27.8,hot],[.46,.32,10,22.6,BLACK],[.6,.85,7.6,21,hot],[.9,1.5,6.7,27.8,TAUPE]])W.B(M.trim,u*L,(a+b)/2,.05,w,b-a,.08,c);
   awning(kit,W,L*.42,3.6,2.9,1.3,C('#8f9394'))})});
 // the kindergarten: boards between the windows, a dark porch towards the playgrounds
 {const G=C('#1f7a45'),Y=C('#e0a21c'),T=C('#a59a86');for(const k of['kgW','kgE','kgN1','kgN2','kgN3']){const W=wall(k);if(!W)continue;const n=Math.max(1,Math.floor((W.L-.9)/3.1)),d=(W.L-.9)/n;for(let i=0;i<=n;i++)W.B(M.trim,Math.min(W.L-.42,Math.max(.42,.45+i*d)),4.2,.05,.84,7.4,.1,[G,Y,G,T][(i+k.length)%4]);W.B(M.trim,W.L/2,8.15,.1,W.L+.2,.28,.24,C('#8f9091'))}
  const W=wall('kgE');if(W){const u=21.8;W.B(M.trim,u,3.5,1.9,9,.7,3.8,C('#5a4f46'));for(const g of[-1.05,-.45,.45,1.05])W.B(M.trim,u+g*3.8,1.35,3.3,.6,4,.6,C('#7d6f62'))}}
 // ---- the footbridge: steel over the deck, arched roofs over the stairs, a flat one over each landing, shafts of concrete, legs in the lawns
 const P=([a,b,y],d=0)=>[...at(a,b),y+d];trussWalk(kit,P([167.82,-35.4,47.9]),P([168.56,32.4,45.84]));
 for(const[t,l,f]of[[BN,LN,FN],[BS,LS,FS]]){barrelCover(kit,P(l),P(f),{});
  const q=place(t[0]-.6,t[1]),h=q&&t[2]-kit.y(...at(t[0]-.6,t[1]));if(!q)continue;q.B(M.trim,0,0,h/2-.7,2.2,h-1,1.9,C('#b0afa8'),false);q.B(M.trim,0,0,h-1.3,3.6,.5,3.2,C('#a5a49d'),true);q.post(0,0,1.1);
  for(const u of[-1.9,1.9])for(const v of[-1.5,1.5])q.rod(M.met,[u,v,h],[u,v,h+3],.05,C('#8d989c'));q.B(M.met,0,0,h+3.05,4.6,.14,3.7,C('#d9dbd8'),true)}
 for(const[b,g]of[[16.6,1.05],[-1.8,1],[-21.4,1]]){const q=place(168.2+b*.011,b);if(q)legPair(q,45.8+(33.73-b)*.0298-1.12-kit.y(...at(168.2,b)),{spread:g})}
 // ---- the platform in the north: a black railing with crosses, signs; troughs of concrete in both lawns
 crossRail(kit,at(121.6,18.3),at(151,18.3));for(const[a,b,o]of[[153.8,28,{}],[149.8,17.6,{}],[154.4,17.4,{g:1}],[149.4,-25.2,{g:1}],[154.2,-34.4,{}],[121.6,16.8,{kind:'bus'}],[152.6,-21.6,{kind:'bus',g:1}]])roadSign(place(a,b),o);
 blindBoard(place(112.6,27.8));
 for(const[a0,a1,b0,b1]of[[1,37,14,15.4],[40,76,15.5,16.2],[76,113,16.4,17.2],[180,216,15.9,15],[218,272,14.8,12.8],[1,37,-24.6,-22.9],[40,76,-22.6,-21.8],[76,110,-21.8,-21.4],[180,216,-21.8,-22.4],[218,272,-23.2,-25.6]]){const n=Math.round((a1-a0)/9);for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n,b=b0+(b1-b0)*(i+.5)/n;lowWall(place,p,q-.02,b,{h:.12,w:.5,step:9,color:C('#c2bdb0').map(v=>v*(.88+.2*jit(i+a0,14)))})}}
 // ---- the fence of the gardens: posts of brick, sheets of tin between them; the first piece is brick breast-high
 {const g=along(GARDEN);for(let i=0,a=104.6;a<182;a+=3.3,i++){const b=(g(a)+g(Math.min(182.4,a+3.3)))/2,q=place(a,g(a));if(q)gatePost(q,C(i%4?'#7d4a3c':'#87584a'),.4,1.95+.08*jit(i,15));tinFence(place,a+.2,Math.min(182.4,a+3.1),b,{h:1.6+.2*jit(i,16),color:C(i<5?'#8c5e4e':i%6===5?'#6f8a94':'#9a9d9b'),side:-1,seed:i})}}
}
