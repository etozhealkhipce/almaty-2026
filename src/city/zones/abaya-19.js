// Zone mikro: Abai avenue between Turkebaev and Prokofiev streets, both sides, 369 m, with the crossing of Brusilovsky and the entrances of the metro station Sairan. Outlines, addresses, walks: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 6350041 (14 November 2022, eastward on the southern half: both sides); the towers Terracotta, Abai 164: photographs of kn.kz and the pages of the builder (2022); the towers behind the car park, Brusilovsky 245, and the
// restaurant Prokofiev 244: tengrinews.kz (2026); the metro pavilion: the page of the station on metroalmaty.kz; roofs, kerbs, walks, car parks: the satellite picture of Esri. The hoarding of 2022 before Terracotta is gone on it.
// Written by a = metres west of Turkebaev along the avenue, b = metres north of the line between the two crossings: at(a, b). The kerbs lie askew: KS, KN below, taken from the ground of the map, which agrees with the satellite to a metre.
// On no picture: the walls of the private houses in the north (only roofs), the grey shop at (109, 37), the house Brusilovsky 233 and the sheds behind it, the yards. They are kept plain. Signs carry general words. Format: README.md here.
import {HALL} from './kit.js';import {C,r2,DARK} from './republic-parts.js';import {trolley} from './opera-kit.js';import {frame,rect,vol,plain,pen} from './tall-kit.js';
import {fence,door,board,bench,bin,walls,showcase,sign,wallText,streetObjects,roadPaint,roadSign,noStopSign,roadFrame,framePlate,hungSignal,passSign,kerbRing,tinFence,bikeDock,metroVault,loggiaColumn} from './street-kit.js';
const O=[-5867,2343],LEN=Math.hypot(345,130),U=[-345/LEN,130/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),HEAD=v=>(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360,NORTH=HEAD(N),SOUTH=(NORTH+180)%360,WEST=HEAD(U),EAST=(WEST+180)%360;
/** a line that bends: [a, b, a, b, …] → b at any a */
const bend=(...P)=>a=>{let i=0;while(i<P.length-4&&a>P[i+2])i+=2;const t=Math.max(0,Math.min(1,(a-P[i])/(P[i+2]-P[i])));return P[i+1]+(P[i+3]-P[i+1])*t};
/** kerbs; WS, WN = the outer edges of the walks; MID = the lawn between the halves */
const KS=bend(10,-5.75,30,-4,60,-1.25,90,1.5,130,4.75,160,4.75,170,5.5,210,4.5,240,4,260,2.4,290,.5,310,-1.25,340,-3.75,360,-5.25),WS=bend(10,-9.5,30,-9.5,60,-6.75,90,-4,130,-.5,150,-.5,250,-5,280,-7,300,-8,330,-10.1,350,-11.25,360,-11.9),
 KN=bend(10,19.5,40,23,70,26.5,100,29.25,130,31.5,160,33.75,210,34.25,240,34,260,32,290,29.25,310,27.25,340,23.75,350,22.75),WN=bend(240,41,250,40.25,270,39.25,300,37.75,320,36.25),
 MID=bend(46,10.8,60,11.8,80,14,100,15.6,130,17.9,155,19.3,210,19.4,230,18.9,250,18.1,270,16.4,290,14.7,310,13,330,11.2,350,8.8),SA=bend(0,0,92,8,129,11.1,182,11.9,206,11.3,243,10.2,294,6.5,320,4.6,370,.3),NA=bend(0,11.5,89,21.7,129,24.6,178,28.2,196,27.8,241,26.8,281,23.2,365,14.2);
const up=(f,d)=>a=>f(a)+d,band=(a0,a1,f,g,s=12)=>{const n=Math.max(1,Math.round((a1-a0)/s)),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return[...A.map(a=>at(a,f(a))),...A.reverse().map(a=>at(a,g(a)))]};

// ---------------------------------------------------------------- the five towers of Terracotta: ivory over graphite over brick red, one corner red from the ground to the top, another of glass
const IVORY='#cdc8bb',GRAPH='#565b61',RED='#8e4031',GLASS='#76828c',ROOF='#6b6c69',NO={roof:ROOF};
const square=(L,R,d,base)=>{const w=frame(L,R,d),{A,B}=w;return{w,build:[
 vol(w,rect(-A,A,-B,B),61,20,11,IVORY,{...NO,far:{k:11,lv:20,h:61,wall:'#a08b80'}}),vol(w,rect(-A-.16,A+.16,-B-.16,B+.16),31,10,11,GRAPH,NO),
 vol(w,base?rect(-A-.32,-1,-B-.32,B+.32):rect(-2,A+.32,-B-.32,B-2),16,5,11,RED,NO),vol(w,rect(A-9,A+.48,B-13.4,B+.48),64,21,11,RED,NO),
 vol(w,rect(-A-.62,-A+3.8,B-4.6,B+.62),61.6,20,5,GLASS,NO),vol(w,rect(-5,5,-6,4),65.4,21,4,GRAPH,NO)]}};
const slab=(L,R,d,k)=>{const w=frame(L,R,d),{A,B}=w,part=(p,q,low)=>[vol(w,rect(p,q,-B-.16,B+.16),22,7,11,low?GRAPH:RED,NO),vol(w,rect(p,q,-B-.16,B+.16),40,13,11,low?RED:GRAPH,{...NO,min:22}),vol(w,rect(p,q,-B-.16,B+.16),61.6,20,11,IVORY,{...NO,min:40})];
 return{w,build:[vol(w,rect(-A,A,-B,B),61,20,5,GLASS,{...NO,far:{k:11,lv:20,h:61,wall:'#97877f'}}),...part(-A+4.4,-3.2,k),...part(3.2,A-4.4,!k),
  vol(w,rect(-A-.3,-A+1,-B+3,B-3),61.3,20,11,IVORY,NO),vol(w,rect(-A-.46,-A+1,-B+2.8,B-2.8),31,10,11,GRAPH,NO),vol(w,rect(-A-.62,-A+1,-B+2.6,B-2.6),16,5,11,RED,NO),
  vol(w,rect(-A+9,-A+16,-4,4),64.6,21,4,GRAPH,NO),vol(w,rect(A-16,A-9,-4,4),64.6,21,4,GRAPH,NO)]}};
const TA=square(at(50,-40.9),at(76.4,-33.7),28.4,true),TB=square(at(111.6,-38.5),at(138.6,-30.8),26.6,false),
 TC=slab(at(175.9,-47.3),at(192.3,-109.6),17,false),TD=slab(at(111.3,-65),at(129,-128),18.4,true),TE=slab(at(48.4,-77.2),at(66,-142),18,false);
// ---- Brusilovsky 245, two slabs of twelve storeys behind the car park: dark glass, piers and a crown of sandstone, three or four columns of open balconies
const SAND='#c9b48c',SMOKE='#4f5a59';
const quarter=(L,R,d,C3)=>{const w=frame(L,R,d),{A,B}=w,S=(P,h,o)=>vol(w,P,h,12,4,SAND,{roof:'#77756e',...o});return{w,C3,build:[
 vol(w,rect(-A,A,-B,B),37,12,5,SMOKE,{roof:'#77756e',far:{k:11,lv:12,h:39,wall:'#a4977c'}}),S(plain(-A-.16,-A+1.6,-B-.16,B+.16,4.4),39.4),S(plain(A-1.6,A+.16,-B-.16,B+.16,4.4),39.4),S(plain(-A+1.6,A-1.6,-B-.16,B+.16,4.4),39.1,{min:36.6}),
 ...C3.map(u=>vol(w,rect(u-3.1,u+3.1,-B-.4,B+.4),40.8,12,11,SAND,{roof:'#77756e'}))]}};
const QA=quarter(at(263,-78),at(317,-65),15.4,[-19,0,19]),QB=quarter(at(323,-87),at(376,-74),16.4,[-19.5,-.5,18.5]);

// ---------------------------------------------------------------- houses
const HOME=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:4.2,shape:1,roof,...o}),TWO={lv:2,h:7.2},POD={lv:1,kind:1,k:3,sd:.4,wall:'#4b4e52',h:5.4,shape:0,roof:'#6d7a55'};
export const houses=[
 ...[[66.9,-51.1],[128.7,-47.4],[175.9,-80.6],[111,-98.5],[48.6,-111.8]].map(p=>[...at(...p),{gone:true}]),
 // the entrances of the metro: drawn below
 [...at(246,-12.5),{gone:true}],[...at(251,48.5),{gone:true,pass:true}],
 // the low blocks between the towers, green roofs on them
 [...at(97.7,-49.5),POD],[...at(42,-58),{...POD,sd:.5}],[...at(158.6,-44),{...POD,sd:.6}],
 // the restaurant of dark glass at Prokofiev; the grey shed beside the car park
 [...at(355,-49),{lv:2,kind:4,k:5,sd:.5,wall:'#39444b',h:9,shape:0,roof:'#59626a',plinth:C('#3a3c3e')}],[...at(264.6,-52.7),HALL(5,'#66686a',{shape:1,roof:'#4b5057',sd:.3})],
 // the corner of Brusilovsky: two low houses under pale tin, sheds of brick behind them
 [...at(228.5,-41.8),{lv:1,kind:1,k:4,sd:.5,wall:'#bdb6a8',h:5,shape:1,roof:'#a5b1b3'}],[...at(225.3,-58),{lv:1,kind:1,k:4,sd:.3,wall:'#c6b79c',h:4.6,shape:0,roof:'#9fadaf'}],
 [...at(241.1,-53.1),HALL(3.6,'#9b8a78',{shape:2,roof:'#7b614c'})],[...at(232.9,-76),{lv:1,kind:4,k:8,sd:.4,wall:'#a8927c',h:4.4,shape:1,roof:'#85604c'}],[...at(232,-92),HOME('#b7ab98','#8f8778')],[...at(250.6,-85),HOME('#a99c88','#7c6a58')],
 // north: the flower shop in grey sheets, the store of three floors
 [...at(58,34),{lv:1,kind:1,k:15,sd:.3,wall:'#777a7b',h:6.6,shape:0,roof:'#8d9899'}],[...at(311.3,59.4),{lv:3,kind:1,k:12,sd:.45,wall:'#c3b79c',h:11.6,shape:0,roof:'#76868a',plinth:C('#6b655b')}],
 // north: the private houses between Turkebaev and Marshak, Marshak and Brusilovsky, behind the small Abai street. Roofs from above, no two alike
 [...at(11.4,33.3),HOME('#c9bba3','#a79e8a')],[...at(5.6,47),HOME('#b9a996','#865146',{sd:.6})],[...at(4,59.7),HOME('#d2c7b0','#b3ab98',{sd:.3})],[...at(2.2,71.1),HOME('#c4b7a4','#bdb5a1',{shape:2})],[...at(-.2,82.3),HOME('#a99a88','#8d8576')],
 [...at(53,63.5),HOME('#cfc4b2','#8b979b',{sd:.6})],[...at(69.2,60.4),HOME('#d3c3a6','#9c3a30',{sd:.3,h:4.8})],[...at(49.6,76.1),HOME('#b3a390','#78604f')],[...at(65.3,81.2),HOME('#c8bca8','#8a4538')],[...at(43.7,94.5),HOME('#beb2a0','#9d9686')],
 [...at(99.5,49),HOME('#b8ac98','#877b6b',{shape:2})],[...at(95.7,65.6),HOME('#d5ccba','#c4beb0',{sd:.6})],[...at(90.8,80.6),HOME('#bfae97','#958b7c')],[...at(106.4,78),HOME('#cdbfa8','#a65a48')],
 [...at(154.9,46.2),HOME('#c2b49c','#6f6c61',{sd:.3})],[...at(152.5,58.1),HOME('#d0c2aa','#985440',{sd:.6})],[...at(147.3,75.6),HOME('#d6cbb8','#857b6f',TWO)],[...at(134,71.6),HOME('#b6a994','#b0aa9b')],[...at(128.2,88.9),HOME('#d9ceba','#96402f',TWO)],
 [...at(186.3,89),HOME('#d4c6ad','#8d887c',TWO)],[...at(215,85.1),HOME('#c9baa2','#955d4b',TWO)],[...at(232.1,87.7),HOME('#d8d0c0','#a4a297',{...TWO,sd:.6})],[...at(255.5,85.3),HOME('#cbb594','#874c3c',TWO)],[...at(256.5,66.6),HOME('#bca893','#a0583f',{...TWO,h:6.8,sd:.6})],
 [...at(337.7,60.8),HOME('#cbbfab','#87929a')],[...at(330.2,77.3),HOME('#b7a791','#8c7d6e',{sd:.6})],[...at(331.5,92.5),HOME('#c3b7a3','#989183',{shape:2})]];
export const build=[...TA.build,...TB.build,...TC.build,...TD.build,...TE.build,...QA.build,...QB.build,
 // the low grey shop at the walk, seen from above only
 {ring:line([101.5,41],[118,42.4],[118.6,36.9],[102,35.6]).flat(),kind:1,lv:1,h:3.9,k:3,sd:.4,wall:'#b1ab9e',shape:0,roof:'#9a9b95'}];
export const fronts=[door(at(88,-45.2),7),door(at(103,-40.9),14),door(at(150,-36.8),1),door(at(163,-33.2),13),door(at(37,-44.6),11),
 door(at(57,27.9),12),door(at(53.6,27.5),34),door(at(305.9,51.7),7),door(at(344.3,-46.3),2),door(at(319,49.4),31),door(at(107,36),0),door(at(233,-35.3),1)];

// ---------------------------------------------------------------- the ground
/** where the map lets the halves run into one sheet: the narrow lawn between them, as wide as the lanes leave room for */
const half=a=>(NA(a)-SA(a))/2-6.2,mid=a=>(NA(a)+SA(a))/2,NOSE=[...[50,57,64,71,78.6].map(a=>[a,mid(a)-half(a)]),...[78.6,71,64,57,50].map(a=>[a,mid(a)+half(a)])];
export const ground=[[0,line(...NOSE)]];
const pave=P=>[2,P,null,true];
/** the walks lie at the kerb, without a ditch between them and the road (drive of 2022, satellite). The rings run into the road, which stays */
export const inlay=[pave(band(9,158,up(KS,.4),up(WS,.9))),pave(band(263,357,up(KS,.4),up(WS,.4))),pave(band(242,324,up(KN,-.4),up(WN,-.3))),
 // red-brown courts before the low blocks of Terracotta, the way to the restaurant
 pave(line([85,-12.8],[97.6,-12],[104,-39.6],[84,-45.2])),pave(line([17,-19],[23.5,-18.7],[41,-42.4],[26,-46.6])),pave(line([152,-9],[157,-8.8],[166,-31.6],[146,-37])),pave(line([338,-39],[362,-33.5],[362.5,-42.2],[340.2,-47.2]))];
/** the outer metre of the southern walk is bare soil under the trees; the second walk at the northern kerb is a lawn; no ditch in the middle */
inlay.push(...[band(9,150,up(WS,.9),up(WS,-1)),band(327,349,up(KN,-.3),a=>a<333?32.9:32.4),band(82,154,up(MID,-2),up(MID,2)),band(208,353,up(MID,-2.1),up(MID,2.1))].map(P=>[0,P,null,true]));
export const clear=[band(9,158,up(KS,.2),up(WS,-.8)),band(263,357,up(KS,.2),up(WS,-.8)),band(242,325,up(KN,.2),up(WN,-.2)),band(325,351,up(KN,.9),()=>32),
 band(98,154,up(MID,-1.6),up(MID,1.6)),band(212,350,up(MID,-1.8),up(MID,1.8)),line([84,-12],[98,-11],[105,-40],[83,-46]),line([16,-19],[25,-18.5],[42,-42],[25,-47]),line([151,-9],[158,-8.8],[167,-31],[145,-37]),
 line([100,34],[120,36],[120,44],[100,42.5]),line([234,-18],[258,-18],[258,-6.6],[234,-6.6]),line([239,42.6],[264,42.6],[264,55],[239,55]),line([203,1],[209.5,1],[209.5,3.8],[203,3.8]),line([255,-62],[320,-60],[380,-73],[380,-95],[320,-108],[255,-96])];

// ---------------------------------------------------------------- trees: pruned elms at the walk with gaps, spruces behind the hedge, thin young trees on the lawn in the middle
const S1=[[12,14.5,'street'],[19,9.2,'elm'],[24.5,15.8,'street'],[33,12.6,'oak'],[39,16.4,'street'],[51,13.2,'elm'],[56,15.1,'street'],[66,6.4,'birch'],[73.5,14.6,'street'],[79,16.7,'oak'],[88.5,11.8,'elm'],[103,15.4,'street'],[108.5,17.2,'street'],[121,13.7,'street'],[126,16.1,'elm'],[133.5,8.4,'birch'],[140,14.9,'street'],[147.5,12.3,'oak']],
 SP=[[271,-10,7.6],[275.5,-9.6,5.2],[288,-10,8.3],[292.5,-10.6,6.1],[301,-10.7,9],[305.4,-10.1,6.8],[311,-11.2,8.1],[316.6,-11.6,5.6],[320.6,-11.9,7.4],[327,-12.4,4.9]];
export const trees=[...S1.map(([a,h,k],i)=>[...at(a,WS(a)+.15+(i*7%5)*.12),h,k]),...SP.map(([a,b,h])=>[...at(a,b),h,3]),
 ...[[214,5.2],[221.5,7.9],[232,4.6],[237,6.3],[252,5.6],[266,8.6],[271.5,4.4],[283,6.1],[297,5],[302,7.2],[316,4.7],[325,6.4]].map(([a,h],i)=>[...at(a,MID(a)+(i%3-1)*.16),h,i%4===1?'elm':'birch']),
 // the northern side: trees behind the fence, on the lawns of the square and before the store
 ...[[21,28.6,9.4,'elm'],[29,30.4,12.7,'oak'],[35.5,33.2,7.6,'birch'],[122.5,40.4,13.6,'elm'],[130,42.6,15.8,'street'],[136,40.7,11.9,'elm'],[142.5,43.6,14.4,'oak'],[97,41.4,6.2,'birch'],
  [270,45.2,6.7,'birch'],[277.5,43.9,9.8,'elm'],[293,43.4,5.4,'birch'],[309,41.9,7.1,'elm'],[331,39.4,8.8,'elm'],[345,38.4,6.2,'birch'],[331,28.6,3.4,2],[335.2,28.9,2.6,2],[340.6,27.6,3.9,2],[345.5,27.2,2.9,2],
  // the lawns of the towers: young trees and shrubs
  [72,-24.6,5.8,'birch'],[79,-23.4,4.6,'birch'],[57,-27.5,6.9,'elm'],[108,-24.6,5.2,'birch'],[121,-20.4,6.4,'elm'],[129,-19.5,4.4,'birch'],[137,-17,5.6,'birch'],[63,-21,1.5,4],[67,-20.4,1.2,4],[113,-19.6,1.4,4],[116.5,-19,1.1,4],
  // the little garden by the metro
  [212.5,-8.4,5.6,'birch'],[226.5,-6.8,4.2,'birch'],[216,-19,9.4,'elm'],[228,-24.5,11,'oak'],[222,-27.6,8.2,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k])];

// ---------------------------------------------------------------- posts, lamps
const S_POSTS=[[13.3,-6.4],[45,-3.2],[77,-.7],[110,2.4],[143,4.1],[171.4,4.7],[213,3.6],[226.1,3.3],[258,1.9],[289.6,-.1],[321,-2.9],[353.3,-5.4]],N_POSTS=[[16,20.7],[48,24.8],[80,28.2],[113,31],[146,33.7],[177.4,38.1,11.8],[211.7,34.8],[243,34.4],[276,31.1],[308,28.1],[339.8,24.3]];
const ANG_S=Math.atan2(N[1],N[0]),ANG_N=Math.atan2(-N[1],-N[0]);
/** lamps on the concrete posts between those of the map; the masts in the middle carry an arm to each side */
export const lamps=[...[[13.3,-6.4],[45,-3.2],[77,-.7],[110,2.4],[143,4.1],[258,1.9],[289.6,-.1],[321,-2.9],[353.3,-5.4]].map(p=>[...at(...p),ANG_S,1]),...[[48,24.8],[113,31],[243,34.4],[276,31.1],[308,28.1]].map(p=>[...at(...p),ANG_N,1]),
 ...[[146,18.9],[219,19.2],[258.7,17.3],[306.4,13.4],[338,10.3]].flatMap(p=>[[...at(...p),ANG_S,1],[...at(...p),ANG_N,1]])].map(p=>p.map(v=>+v.toFixed(3)));

// ---------------------------------------------------------------- things
export const moveStops=[[...at(135.8,3),...at(135.8,1.3)],[...at(317.3,-3.5),...at(317.3,-6)]];
export const things=[[...at(286,35.6),SOUTH,'stop'],bench(at(268,38.3),SOUTH),bin(at(270.4,38.2),SOUTH),bench(at(301.5,36.4),SOUTH),bin(at(299.2,36.6),SOUTH),bench(at(254,39.3),SOUTH),
 bench(at(219.6,-10.2),(NORTH+90)%360),bench(at(226.6,-10.4),(NORTH+270)%360),bin(at(219.4,-8),NORTH),bin(at(228.2,-8.2),NORTH),bench(at(274,-5.6),NORTH),bin(at(276.2,-5.7),NORTH),bench(at(294,-6.9),NORTH),bin(at(312,-8),NORTH),bin(at(132.4,.4),NORTH),[...at(349,-38),NORTH,'terrace'],[...at(357,-36.5),NORTH,'terrace']];
const HEDGE=[[266,296],[300,321],[325,355]].map(([p,q])=>[p,(p+q)/2,q].map(a=>[a,WS(a)-.75]));
/** clipped hedges behind the western walk with gaps at the paths; the dark fence of the towers; solid walls of the metro entrances */
export const fences=[...HEDGE.map(P=>fence(line(...P),2,.95)),fence(line([278,-58.6],[319,-60.6],[340,-56]),4,2.2),
 ...[[237.4,254.8,-16.2,-8.8],[242.4,261.8,44.6,52.6]].map(([p,q,c,d])=>fence(line([p,c],[p,d],[q,d],[q,c],[p,c]),5,2)),fence(line([120,37.7],[152.6,39.6]),5,2)];
export const boards=[board(at(159.4,-6),WEST,5,2),board(at(347,-13.6),WEST,2,1),board(at(338.4,31.2),EAST,6,2)];
/** [a, b, turn from the way west in degrees]: noses to the walk before the towers, on both sides of the car park of the metro, with the gaps of a real one */
export const cars=[[21,-13.4,91],[23.7,-13.3,89],[29.2,-12.9,270],[31.8,-12.8,92],[34.6,-12.6,88],[40.2,-12.1,90],[42.9,-11.8,271],[45.5,-11.6,89],[58.4,-10.6,91],[61.2,-10.4,89],[69.5,-9.7,272],[72.2,-9.5,90],[77.9,-8.9,88],[84.6,-8.2,91],[87.4,-8,269],[99.5,-6.6,92],[102.2,-6.5,89],[107.8,-5.9,90],[118.6,-5,271],[121.3,-4.8,88],[127,-4.4,91],[134.6,-4.2,90],[140.2,-4,89],
 [274.6,-13.6,91],[277.4,-13.8,270],[283,-14.1,89],[285.7,-14.3,92],[318.8,-25,90],[321.6,-25.2,271],[296,-24,91],[301.6,-24.2,89],[304.4,-24.3,271],[312.8,-24.6,90],[296.4,-34,90],[307.6,-33.6,269],[310.4,-33.7,92],[316,-34,89],[349.4,-17.8,2],[356.8,-18.2,-1]].map(([a,b,t])=>{const c=Math.cos(t*Math.PI/180),d=Math.sin(t*Math.PI/180);return[...at(a,b),+(U[0]*c+N[0]*d).toFixed(3),+(U[1]*c+N[1]*d).toFixed(3)]});

// ---------------------------------------------------------------- paint: patches, cracks, the line and the letters of the bus lanes
const ink=roadPaint(at),solid=(a0,a1,f)=>{const n=Math.ceil((a1-a0)/18);return Array.from({length:n},(_,i)=>{const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;return ink.line([p,f(p)],[q,f(q)],.16)})};
export const marks=[...[[32,1.4,5.4,1.3,.36],[58,8.6,3.6,2,.3],[94,6.2,6.8,1,.4],[124,13.6,4.4,1.7,.33],[148,8.4,6,1.2,.36],[219,13.7,7.4,1,.38],[247,6.4,3.8,2.1,.32],[281,10.6,5.6,1.3,.36],[318,2.2,4.6,1.6,.34],[344,6.4,6.6,1,.38],[38,18.6,5,1.4,.34],[101,25.6,6.6,1.1,.4],[139,22.6,3.4,2.2,.3],[222,30.2,6.2,1.2,.36],[263,22.4,4.2,1.8,.32],[299,24.6,7,1,.38],[336,19.4,4.4,1.5,.34]].flatMap(p=>ink.patch(...p)),
 ...[[[72,3.8],[72.8,7.4],[72.2,11]],[[133,24],[139.6,24.7],[146,24.1]],[[259,4.6],[259.7,8.4],[259.1,12]],[[306,16],[313,16.6],[320,15.7]]].flatMap(ink.crack),
 ...solid(24,86,up(SA,-3.35)),...solid(100,150,up(SA,-3.35)),...solid(214,262,up(SA,-3.35)),...solid(330,356,up(SA,-3.35)),...solid(24,82,up(NA,3.35)),...solid(98,150,up(NA,3.35)),...solid(212,254,up(NA,3.35)),...solid(300,350,up(NA,3.35)),
 ...[62,124,232,344].flatMap(a=>ink.letter(a,SA(a)-5,1)),...[70,134,226,322].flatMap(a=>ink.letter(a,NA(a)+5,-1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={food:onWall([355,-49],[339.9,-47.3],[368.1,-40.8]),flowers:onWall([58,34],[66,40.9],[67.7,29.2]),glass:onWall([58,34],[67.7,29.2],[50.3,27.1]),store:onWall([311.3,59.4],[330.1,47.5],[294.9,53.6]),side:onWall([311.3,59.4],[326.9,70.6],[330.1,47.5]),shop:onWall([109,39],[118.6,36.9],[102,35.6])};
const FOOT=C('#d9ae22'),PIER=C('#c9bfa6'),GOLD=C('#b98a2c'),PORTAL=C('#d3d2cc'),SEA=C('#2f8f87'),ROSE=C('#a22f49'),BRICKRED=C(RED),PALE_IVORY=C('#dcd8cc'),SANDS=C('#cbb58c'),INK=C('#e0ad1f');
/** fins of ivory between the windows of the upper half and the pale edge of the roof */
const fins=(K,f,u0,u1,from,o)=>{const n=Math.max(1,Math.round((u1-u0)/2.95)),d=(u1-u0)/n;for(let i=0;i<=n;i++)f.B(K.S.trim,u0+i*d-.22,u0+i*d+.22,from,61.6,o,PALE_IVORY,false);f.B(K.S.trim,u0-.3,u1+.3,61.1,62.1,o+.16,PALE_IVORY,false)};
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- Terracotta: the columns of open loggias, the ivory fins
 for(const{w}of[TA,TB]){const K=pen(kit,w);if(!K)continue;const f=K.side(1,w.A),g=K.side(0,w.B),h=K.side(2,w.B);loggiaColumn(K,f,-w.B+6.4,-w.B+9.6,{o:.48,b:20});fins(K,f,-w.B+14,w.B-.4,31.4,.2);fins(K,g,-w.A+4.4,w.A-9.4,31.4,.2);loggiaColumn(K,h,-1.6,1.6,{o:.32,b:19})}
 for(const{w}of[TC,TD,TE]){const K=pen(kit,w);if(!K)continue;for(const i of[0,2]){const f=K.side(i,w.B);for(const[p,q]of[[-w.A+4.6,-3.4],[3.4,w.A-4.6]]){const m=(p+q)/2;fins(K,f,p,m-2.2,40.3,.34);fins(K,f,m+2.2,q,40.3,.34);loggiaColumn(K,f,m-1.7,m+1.7,{o:.16,b:19})}}}
 // ---- Brusilovsky 245: a slab of sandstone and a railing to every storey of the balcony columns, dark lines over the glass
 for(const{w,C3}of[QA,QB]){const K=pen(kit,w);if(!K)continue;for(const i of[0,2]){const f=K.side(i,w.B);for(const u of C3)loggiaColumn(K,f,(i?-u:u)-2.6,(i?-u:u)+2.6,{o:.4,b:11,out:1.15,niche:C('#4c4a45'),slab:SANDS,iron:[.06,.06,.065]});for(let l=1;l<12;l++)f.R(M.met,-w.A+1.6,w.A-1.6,.7+l*3-.12,.7+l*3+.1,.03,[.16,.17,.165])}}
 // ---- the restaurant: a white portal round golden slats over the doors, leaning golden fins before the glass, a terrace on the roof
 {const W=wall('food');if(W){const L=W.L;W.B(M.trim,.45,5.4,.5,.9,10.8,1,PORTAL);W.B(M.trim,8.55,5.4,.5,.9,10.8,1,PORTAL);W.B(M.trim,4.5,10.35,.5,7.2,.9,1,PORTAL);
  for(let i=0;i<21;i++)W.B(M.met,1.2+i*.33,5.1,.3,.17,3.2,.24,GOLD);sign(kit,W,4.5,5.2,4.6,{text:'РЕСТОРАН',color:[.12,.085,.03],height:1.05,offset:.52,depth:.12});showcase(kit,W,4.5,6.6,{bottom:7,top:9.7,depth:.24,color:[.07,.095,.115]});
  const N3=[W.nx,0,W.nz],n=Math.round((L-10)/1.75);for(let i=0;i<n;i++){const u=9.9+i*1.75;if(Math.abs(u-13.4)<2.3)continue;/* a door of the map */const s=(i%3-1)*.32,q=o=>[W.at(u-s,.4,o),W.at(u-s+.16,.4,o),W.at(u+s+.16,8.4,o),W.at(u+s,8.4,o)],[a,b,c,d]=q(.42),[e,f,g,h]=q(.12);M.met.quad(a,b,c,d,N3,null,GOLD);M.met.quad(e,a,d,h,[W.nz,0,-W.nx].map(v=>-v),null,GOLD.map(v=>v*.8));M.met.quad(b,f,g,c,[W.nz,0,-W.nx],null,GOLD.map(v=>v*.8))}
  W.B(M.trim,(L+9)/2,8.75,.25,L-9,.6,.5,PORTAL);W.B(M.met,(L+9)/2,4.5,.12,L-9,.3,.18,[.2,.21,.21]);for(let u=9.6;u<L;u+=2.4)W.B(M.met,u,9.6,-.1,.06,1.1,.06,DARK);W.B(M.met,(L+9)/2,10.15,-.1,L-9.4,.07,.07,DARK);W.B(M.met,(L+9)/2,9.62,-.1,L-9.4,.9,.03,[.13,.15,.16])}}
 // ---- the flower shop: a dark band of sheets over low glass, yellow letters to those who come from the west
 {const W=wall('flowers');if(W){W.B(M.trim,W.L/2,5,.14,W.L,3,.24,C('#6d7072'));wallText(kit,W,'ГҮЛДЕР ЦВЕТЫ',W.L/2,5.5,.86,INK,{offset:.3,w:.44});}
  const G=wall('glass');if(G){G.B(M.trim,G.L/2,5.05,.22,G.L+.4,3,.42,C('#5f6365'));for(let i=1;i<7;i++)G.B(M.met,G.L*i/7,5.05,.44,.05,3,.03,C('#4b4f51'));showcase(kit,G,4.2,7.6,{bottom:.6,top:3.1,depth:.14});sign(kit,G,5,5.1,5.4,{text:'ГҮЛДЕР • ЦВЕТЫ',color:C('#2c4a35'),offset:.5});sign(kit,G,G.L-3.4,5.1,3,{text:'ОПТИКА',color:C('#24466a'),offset:.5})}}
 // ---- the store of three floors: pale piers, a sea-green band over the second floor and a red one over the first, the open frames before the front
 for(const[k,step]of[['store',4.4],['side',4.6]]){const W=wall(k);if(!W)continue;const n=Math.round(W.L/step);for(let i=0;i<=n;i++)if(k!=='store'||i!==4/* the door of the stairs */)W.B(M.trim,Math.min(W.L-.3,Math.max(.3,W.L*i/n)),5.8,.2,.6,11.6,.44,PIER);W.B(M.met,W.L/2,7.75,.16,W.L,.95,.3,SEA);W.B(M.met,W.L/2,4.1,.16,W.L,.95,.3,ROSE);W.B(M.trim,W.L/2,11.5,.2,W.L+.3,.5,.5,PIER)}
 {const W=wall('store');if(W){sign(kit,W,W.L*.3,4.1,7,{text:'СУПЕРМАРКЕТ',color:ROSE.map(v=>v*.8),height:.92,offset:.36});sign(kit,W,W.L*.74,7.75,5,{text:'КИІМ • ОДЕЖДА',color:SEA.map(v=>v*.8),height:.9,offset:.36})}}
 {const W=wall('shop');if(W)W.B(M.met,W.L/2,3.55,.14,W.L,.6,.24,C('#4a5a52'))}
 // ---- the metro: two vaults that face east
 metroVault(place(246.1,-12.5),{l:17.4,w:7.4});metroVault(place(252.1,48.6),{l:19.4,w:8});
 bikeDock(place(222.6,-16.4),{n:6});
 // ---- the green fence before the trees between Marshak and Brusilovsky
 tinFence((a,b)=>place(a,37.7+(a-120)*.0583+b,3.34),120,152.6,0,{color:C('#3f6e55'),side:-1});
 // ---- wires of the trolley buses; the first point is the last post of the piece before
 trolley(kit,[[-14.3,-9.9,7.8],...S_POSTS.map(p=>[...p,8.2])].map(([a,b,d])=>[...at(a,b),1,d]),N[0],N[1],{band:.2});
 trolley(kit,N_POSTS.map(([a,b,d=8.4])=>[...at(a,b),-1,d]),-N[0],-N[1],{band:.2});
 // ---- the crossing of Brusilovsky: blue and yellow frames before both stop lines, the sign on the nose of the lawn; signs at the stops
 roadFrame(kit,at(207.6,19.3),at(207.6,3),{foot:FOOT,bays:13});framePlate(place(207.6,9.6),'sss');framePlate(place(207.6,13.2),'');hungSignal(place(207.6,15.8),6.3,1);
 roadFrame(kit,at(155.6,18.95),at(155.6,34.2),{foot:FOOT,bays:13});framePlate(place(155.6,26.6),'lss',{g:-1});framePlate(place(155.6,29.9),'',{g:-1});hungSignal(place(155.6,23),6.3,-1);
 passSign(place(157.2,18.9),1);passSign(place(205.9,19.4),-1);kerbRing(place,NOSE);
 roadSign(place(147.4,3.9),{kind:'bus',g:1});roadSign(place(322.6,-3.1),{kind:'bus',g:1});roadSign(place(281,30.7),{kind:'bus',g:-1});noStopSign(place(110,2.05),{g:1,h:3});roadSign(place(262.4,-10.2),{kind:'parking',g:1});
}
