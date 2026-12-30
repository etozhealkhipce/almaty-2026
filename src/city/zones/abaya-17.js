// Zone elif: Abai avenue between Rozybakiev and Islam Karimov streets, both sides, 392 m. Outlines, addresses, walks: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7083641 (8 April 2023) and 6350041 (14 November 2022), both eastward on the southern half,
// 7516393 (the crossing of Rozybakiev, July 2023), a photograph of the tower 130 on Commons (17 August 2026), the pages of its builder, the satellite picture of Esri: kerbs, roofs, car parks, the middle. The satellite is newer than the drives: no building fences any more.
// Written by a = metres west of Rozybakiev along the southern half of the road and b = metres north of it: at(a, b). The kerbs lie askew: KS, MS, MN, KN below, taken from the ground of the map, which agrees with the satellite to a metre.
// No drive goes westward on the northern half: 159B is seen only through the trees; 159A, the Korean centre (its front was renewed in January 2026) and 163 only from above (colours, storeys, roofs). They are kept plain, and so are all yards. The quarter behind 130 has the nine storeys its builder names. The names on the boards are general words.
// Format: README.md here.
import {M,HALL} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {five,fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,shopSigns,streetObjects,roadPaint,roadSign,noStopSign,roadFrame,hungSignal,mansard,tinGable,panelJoints,rollShutter,guardBooth,raisedBoom,turned} from './street-kit.js';
const O=[-5141,2255],LEN=Math.hypot(390,39),U=[-390/LEN,39/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p));
const HEAD=k=>(Math.atan2(k*N[0],-k*N[1])*180/Math.PI+360)%360,NORTH=HEAD(1),SOUTH=HEAD(-1),EAST=84.3,WEST=264.3;
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
/** a line that bends: [a, b, a, b, …] → b at any a */
const bend=(...P)=>a=>{let i=0;while(i<P.length-4&&a>P[i+2])i+=2;const t=Math.max(0,Math.min(1,(a-P[i])/(P[i+2]-P[i])));return P[i+1]+(P[i+3]-P[i+1])*t};
/** kerbs from south to north: southern half, the middle, northern half; WALK = the one path of the middle, WS = where the southern verge ends and the walk begins */
const KS=bend(20,-9.8,60,-9.2,100,-8.3,140,-7.7,200,-6.3,260,-5.7,300,-4.8,340,-3.8,360,-3.8,384,-4.3),MS=bend(22,6.1,76,6.1,92,4.8,130,5.8,170,6.3,210,7.3,250,7.8,290,8.8,330,9.8,384,9.3),
 MN=bend(20,29,60,29.5,110,29,140,28.5,180,27.5,220,26.5,250,26,280,24.3,310,22.8,340,21.8,370,20.3,384,19.4),KN=bend(20,42.5,90,43,110,42.5,150,41.5,200,40.3,250,39,300,37,340,35,384,33),
 WALK=bend(22,13.2,80,13.6,120,14.6,160,15,200,16,215,17.6,240,18,334,17.6),WS=bend(66,-11.6,160,-12,300,-12.6,384,-13);
const band=(a0,a1,f,g,s=14)=>{const n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n;return Array.from({length:n},(_,i)=>{const p=a0+i*d,q=p+d;return[at(p,f(p)),at(q,f(q)),at(q,g(q)),at(p,g(p))]})};
const up=(f,d)=>a=>f(a)+d;

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:4,lv:1,shape:0,...o}),quarter=(wall,sd)=>M(9,wall,sd,{h:29.4,roof:'#6c6f70'});
const ONE='abai163',PINK='#cfa596';
export const houses=[
 // south: the black box of the clothes shop, the white half-timbered bar, the shop with green boards, the tower of twelve storeys and its quarter
 [...at(29,-33),{lv:2,kind:1,k:15,sd:.3,wall:'#3d3f42',h:6.4,shape:0,roof:'#7b8688'}],
 [...at(47,-32),{lv:2,kind:1,k:12,sd:.4,wall:'#dedcd4',h:7.2,shape:0,roof:'#4d5254'}],
 [...at(29,-48),{lv:2,kind:1,k:12,sd:.5,wall:'#d5d2c8',h:7.6,shape:0,roof:'#c9c8c2'}],
 [...at(66,-47),{lv:2,kind:1,k:12,sd:.6,wall:'#dbdad3',h:7.4,shape:1,roof:'#4e5a60'}],
 [...at(130,-47),{lv:12,kind:4,k:12,sd:.6,wall:'#cbbfa6',h:39.4,shape:0,roof:'#5a5c5d'}],
 [...at(164,-91),quarter('#d8d6cf',.9)],[...at(119,-100),quarter('#8a4f42',.7)],[...at(165,-150),quarter('#dbd9d2',.9)],[...at(211,-122),quarter('#d3d1ca',.7)],[...at(257,-122),quarter('#d9d7d0',.9)],
 // the little house in the wood (satellite), without a private yard
 [...at(225.6,-40.6),{lv:1,kind:4,k:12,sd:.4,wall:'#b9a591',h:3.6,shape:0,roof:'#7d7f7a'}],
 // the row of shops before Karimov: a white pavilion under a brown roof, one with a dark board, the blue gable, orange brick under a wine-red mansard, garages, the yellow pavilions of the car service
 [...at(289,-27),{lv:1,kind:1,k:3,sd:.4,wall:'#d9d9d3',h:4.4,shape:0,roof:'#5b4a40'}],
 [...at(314,-26),{lv:1,kind:1,k:3,sd:.5,wall:'#cfcabd',h:4,shape:0,roof:'#5f7478'}],
 [...at(332,-26),{lv:3,kind:1,k:12,sd:.5,wall:'#a5694a',h:9.8,shape:0,roof:'#6a3234',plinth:C('#6d5648')}],
 [...at(363,-26),{lv:1,kind:1,k:15,sd:.5,wall:'#b9b6ac',h:4.4,shape:0,roof:'#7d9092'}],[...at(376,-25),{lv:1,kind:1,k:15,sd:.5,wall:'#c2a24a',h:4,shape:0,roof:'#7f9395'}],[...at(382,-20),{lv:1,kind:1,k:3,sd:.5,wall:'#c8a640',h:3.4,shape:0,roof:'#8a8d88'}],
 // north: the long row of shops, the halls behind the lawn, the Korean centre; 163 is built below out of its real parts
 [...at(88,54),{lv:1,kind:1,k:15,sd:.5,wall:'#cbc6b8',h:4.7,shape:0,roof:'#64777b',plinth:C('#6f6a61')}],
 [...at(168,92),{lv:3,kind:4,k:12,sd:.5,wall:'#d3d0c6',h:11,shape:0,roof:'#8f9893',plinth:C('#7a776f')}],
 [...at(217,85),{lv:4,kind:8,k:12,sd:.7,wall:'#dedcd5',h:14.2,shape:0,roof:'#6a6a64',plinth:C('#5d5f60')}],
 [...at(310,75),{gone:true}],[...at(310,75),{gone:true}],
 [...at(376,107),{...five('panel',{wall:PINK,sd:.33,h:16.6,balconies:false}),roof:'#5a473d'}]];
const panel=(wall,sd,o)=>({...five('panel',{wall,sd,h:16.6,balconies:false}),one:ONE,...o});
export const build=[
 // 163: the cream slab, a joint set back, the pink slab, the low round corner of one storey
 {ring:line([257,66.9],[327.6,65.9],[327.6,83],[257,83.9]).flat(),...panel('#dcd3b8',.62,{roof:'#a39a8a'})},
 {ring:line([330.6,65.9],[363.6,65.4],[363.6,82.3],[330.6,82.8]).flat(),...panel(PINK,.37,{roof:'#74878b'})},
 vol(326.4,331.8,68.6,81,{h:15.4,lv:5,k:15,wall:'#b8a898',roof:'#74878b',one:ONE}),
 {ring:line([364,65.4],[365.3,60.9],[367.9,58.5],[372.4,57.1],[377.2,58.2],[380.8,61.7],[382,65.6],[382,68.6],[363.4,68.6]).flat(),kind:1,lv:1,h:4.8,k:3,sd:.4,wall:PINK,shape:0,roof:'#555350',one:ONE},
 // on the satellite, not on the map: the white shed beside the bar's car park, the podium of the tower with a garden on its roof, the long shed behind the shops
 vol(77,87.6,-46.4,-38.6,HALL(4.2,'#cdccc6',{sd:.6,roof:'#c6c7c3'})),vol(153.4,172,-64,-37,{h:5.2,kind:1,k:15,sd:.3,wall:'#5d5a57',roof:'#7f8a68'}),vol(294,317.6,-41.6,-33.6,HALL(4.4,'#b9b5aa',{sd:.7,roof:'#7e9194'}))];
/** shops where the pictures or the map show them */
export const fronts=[door(at(27,-24.3),8),door(at(46.5,-23.7),15),door(at(65,-39.4),31),door(at(114,-38.8),3),door(at(124,-38.7),1),door(at(135,-38.6),4),door(at(146,-38.4),13),door(at(162,-37),13),door(at(289,-19.6),26),door(at(300,-22.6),26),door(at(313.7,-20.1),31),door(at(332,-18.6),26),door(at(381.6,-17.7),3),
 door(at(54,48.4),3),door(at(64,48.5),4),door(at(79,48.7),7),door(at(88,48.8),0),door(at(97,48.9),15),door(at(111,49.1),13),door(at(123,49.2),24),door(at(133,49.3),1),door(at(351,65.6),4),door(at(374.8,57.7),1),door(at(217,77.7),36)];

// ---------------------------------------------------------------- the ground
/** wider than on the map: the southern half at Rozybakiev with cars along the shops; pockets for angled cars on the northern side, the pocket before the brick house, the car parks of the bar and of the tower */
export const wide=[line([8,3.2],[92,4.5],[76,6.1],[24,6.1]),line([19.5,-9.4],[24.5,-11.6],[63.6,-11.6],[67,-8.4]),strip(95.4,136.8,42,47.2),line([325.4,35],[357.6,33.4],[356.6,40.3],[326.6,40.3]),strip(322.4,340.4,-14.4,-3.2),strip(60.6,94,-36,-16.4),strip(101,183,-31,-22.6)];
const G=(a0,a1,f,g)=>band(a0,a1,f,g).map(P=>[0,P,null,true]),flat=v=>()=>v,NB=bend(22,23.4,150,22.4,200,21.6,230,20.6,262,19.4,334,18.9);
export const inlay=[
 // the middle: one walk instead of two, no ditches; the bare earth of the grove stays between
 ...G(22,346,up(MS,-.4),up(WALK,-1.2)),...G(22,346,NB,up(MN,.6)),...G(346,390,up(MS,-.4),up(MN,.6)),...band(22,336,up(WALK,-1.35),up(WALK,1.35)).map(P=>[2,P,null,true]),[2,line([334,15.2],[347,15],[347,20.4],[334,20.6]),null,true],[2,line([210,17],[222,17.4],[219,21.4],[212,20.8]),null,true],
 // the southern verge, one walk behind it, beds and fronts
 ...G(65.4,93.6,up(KS,.6),WS),...G(100.2,184.6,up(KS,.6),WS),...G(188.6,272.6,up(KS,.6),WS),...G(278.4,322.6,up(KS,.6),WS),...G(340.2,385,up(KS,.6),WS),
 [2,line([20,-11.9],[66.6,-11.9],[66.6,-16.2],[56,-16.2],[56,-23.6],[18.2,-24.2]),null,true],...band(66.6,93,up(WS,-4.3),WS).map(P=>[2,P,null,true]),...band(101,182.8,up(WS,-4.3),WS).map(P=>[2,P,null,true]),...band(190.4,271.6,up(WS,-4.3),WS).map(P=>[2,P,null,true]),
 ...G(102,182,flat(-22.4),up(WS,-4.4)),...G(191,271,flat(-20),up(WS,-4.4)),[2,line([280.6,-19.4],[293.8,-19.4],[293.8,-22.4],[306.8,-22.4],[309.4,-20],[321.6,-19.9],[321.6,-12.8],[280.6,-12.5]),null,true],[2,strip(104.4,172,-38.2,-31.2),null,true],
 // two beds with old trees in the paving before the shops
 [0,strip(23.6,34.4,-15.4,-12.8),null,true],[0,strip(43.4,53.2,-15.2,-12.9),null,true],
 // north: paving up to the walls of the row, grass over the ditch, the walk round the pocket
 [2,strip(38,137.2,47.4,50),null,true],...G(248.4,327,up(KN,-.4),up(KN,1.7)),...G(356.8,384.6,up(KN,-.4),up(KN,1.9)),...band(142.6,236.6,up(KN,-.2),up(KN,1.2)).map(P=>[2,P,null,true]),[2,strip(73,95.6,43.6,46.4),null,true],[2,strip(323,360,40.5,43),null,true]];
/** posts with a lamp and the wires of the trolley buses, from the frames of the drives and the shadows on the satellite; then the plain lamps of the middle */
const SOUTHERN=[27.4,89.2,151,199.2,247.4,300.4,350.2].map(a=>[a,a<60?-12.4:+(KS(a)-1.1).toFixed(1)]),NORTHERN=[23.4,55.6,88.8,149.4,199.6,249.6,298.6,344.4].map(a=>[a,a>95&&a<137?47.6:a>326&&a<357?40.8:+(KN(a)+1.1).toFixed(1)]),
 MIDDLE=[[47.6,7.2,1],[138.8,7.2,1],[226.2,8.8,1],[281.6,9.8,1],[336.4,11,1],[65.1,28.2,-1],[128.9,27.4,-1],[189.1,26,-1],[290.4,22.6,-1],[354.3,19.8,-1]];
const POST=[...SOUTHERN,...NORTHERN,...MIDDLE],small=(a,b,r=1.7)=>strip(a-r,a+r,b-r,b+r),turn=g=>+Math.atan2(N[1]*g,N[0]*g).toFixed(3);
export const lamps=[...[...SOUTHERN,...NORTHERN].map(([a,b])=>[...at(a,b),turn(b<0?1:-1),1]),...MIDDLE.map(([a,b,g])=>[...at(a,b),turn(-g),1])];
export const clear=[...POST.map(([a,b])=>small(a,b)),...band(22,383,up(MS,-1.6),up(MN,1.2),40),...band(20,383,up(WS,-3.4),up(KS,.8),40),strip(59,94,-37,-15),strip(100,183,-37.4,-15),strip(20,56,-23,-12),strip(94,138,42.2,49.6),strip(324,359,33.4,43),small(323,36.4),strip(191,221,-46,-17.6),strip(230,271,-46,-17.6),strip(152.6,172.8,-79,-36),strip(191,271,-49.6,-46)];
/** no rails on any picture */
export const noRails=[[-5540,2190,-5130,2310]];
/** the shelter stands on the northern walk: the satellite shows a bus there */
export const moveStops=[[...at(44.8,28),...at(45.5,45.6),3.05]];

// ---------------------------------------------------------------- trees
const S='street',E='elm',K='oak',B='birch',clearOf=(a,b,r=2.4)=>POST.every(p=>Math.hypot(p[0]-a,p[1]-b)>r);
/** the grove of the middle: old elms at the southern kerb, oaks near Rozybakiev, gaps, no two of one height */
const grove=(k,f,a0,a1,step)=>{const o=[];for(let a=a0+rnd(k,1)*step,i=k*100;a<a1;a+=step*(.62+rnd(i,2)*.85),i++){if(rnd(i,3)<.12)continue;const b=f(a)+(rnd(i,4)-.5)*1.9,q=rnd(i,5),oak=a<120?.5:.2;if(!clearOf(a,b)||Math.abs(b-WALK(a))<2&&a<340||a>332&&a<349&&b>14&&b<21.6)continue;o.push([a,b,q<.08?5+rnd(i,6)*4:10.5+rnd(i,6)*7,q<.08?B:q<.08+oak?K:q<.86?S:E])}return o};
const TREES=[...grove(1,up(MS,2.3),24,382,8.6),...grove(2,up(MS,5),30,215,11),...grove(3,up(WALK,3.6),24,300,8.8),...grove(4,a=>(WALK(a)+MN(a))/2+1,24,212,9.4),...grove(5,up(MN,-2.4),24,382,8.4),
 // the southern verge: elms clipped to round crowns on thick crooked trunks, five to eight metres, in close groups with gaps
 ...[[69.6,-9.6,6.6],[73.8,-9.2,7.1],[79.6,-9.8,6.2],[85.4,-9.4,7.4],[104.6,-10,6.8],[109.2,-9.7,7.3],[114.4,-10.3,6.1],[121.6,-9.5,5.7],[126,-10,7],[131.9,-9.3,6.4],[139.4,-9.8,7.5],[143.7,-9.2,6],[147.4,-9.9,6.7],[155.6,-9.4,7.2],[160.4,-9,6.6],[166.3,-9.7,5.9],[172.2,-9.1,7],[180.2,-9.3,6.3],
  [193.4,-8.6,7.1],[203.4,-8.2,6.4],[206.8,-9.1,7.4],[211.6,-8.4,5.8],[217.8,-8.8,6.9],[222.4,-8,6.2],[229.8,-8.7,7.3],[234.4,-8.1,6.6],[240.2,-8.5,7],[252.4,-8.2,5.9],[256.6,-8.9,7.2],[262.8,-8,6.5],[267.6,-8.5,6.9],[284.6,-8.1,6.3],[291.8,-7.4,7.1],[296.2,-8,6],[305.2,-7.3,6.7],
  [343.6,-6.6,7.2],[346.6,-10,6.4],[353.4,-6.9,6.9],[356.2,-10.4,7.4],[360.8,-6.5,6.1],[363.4,-9.8,7],[367.6,-7,7.3],[371.8,-10.2,6.6],[374.4,-6.8,6.2],[379.6,-9.4,6.8]].map((p,i)=>[...p,i%4===1?E:K]),
 [176.4,-8.8,4.6,B],[310.8,-10.6,13.6,S],[316.4,-8.4,6.2,K],
 // before the shops at Rozybakiev
 [25.8,-14.1,11.6,S],[31.9,-14,13.2,E],[45.6,-14,10.4,E],[50.8,-14.1,12.3,S],
 // north: dark spruces and leafy trees before the halls, the thicket before 163
 ...[[147.6,60.4,10.4],[153.8,58.6,12.2],[160.2,61.4,9.1],[170.6,57.8,11.4],[177.2,60.6,13],[183.4,58.2,11.9],[189,61.2,12.6],[195.8,59,10.2],[201.6,60.8,12.9],[208.2,58.4,11.1],[213.6,60.2,9.6],[220.4,57.8,12]].map(p=>[...p,3]),
 ...grove(6,flat(50.6),148,230,9.6),...grove(7,flat(45.4),252,322,7.6),...grove(8,flat(51.6),252,326,8.4),...grove(9,flat(58.4),252,322,9),[362.4,41.8,10.8,E],[369.6,44.2,12.4,K],[376.8,40.2,11.2,S],[343.8,45.6,11.6,S],[352.2,46.8,9.8,E]];
/** the young wood of spruces between the two yard streets, dense, in no rows; and the small ones in the beds before the tower */
const WOOD=[];for(let j=0;j<5;j++)for(let i=0;i<15;i++){const k=j*31+i,a=193.6+i*5.2+rnd(k,7)*3.2,b=-21.8-j*5.2-rnd(k,8)*3;if(rnd(k,9)<.2||a>270||a<229.6&&b<-35.4&&b>-45.6&&a>192)continue;WOOD.push([a,b,4.4+rnd(k,10)*5.4,k%9===4?2:3])}
const YOUNG=[104.8,108.9,112.2,117.6,120.4,126.1,131.8,134.6,141.9,147.2,150.4,157.8,163.3,167.6,172.9,178.4].map((a,i)=>[a,-18.6-rnd(i,11)*1.8,1.7+rnd(i,12)*1.5,i%5===3?B:3]);
const BUSH=[[101.9+1.2,-10.8,1.6],[106.9,-8.4+-1.8,1.5],[236.2,55.4,1.8],[262,40.8,1.9],[284,41,1.6],[312,40.6,2.1],[364,39.4,1.8]].map(p=>[...p,4]);
export const trees=[...TREES,...WOOD,...YOUNG,...BUSH].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);
export const fences=[
 // clipped hedges beside the walk of the middle, with the gaps of the pictures
 ...[[46,79],[84,109],[118,137],[143,168],[190,209],[226,252],[256,276],[288,318]].map(([a0,a1])=>fence([a0,(a0+a1)/2,a1].map(a=>at(a,WALK(a)-2.5)),2,.85)),
 // sheets of tin where the wood ends (satellite)
 fence(line([190.6,-47.8],[230,-48],[271,-48.2]),4,2.2)];

// ---------------------------------------------------------------- things
export const things=[bench(at(203.4,18.9),SOUTH),bench(at(213.6,20.6),SOUTH,'bench_cast'),bin(at(216.2,20.8),SOUTH),bench(at(255.4,15.6),NORTH),bench(at(302.6,15.5),NORTH),bench(at(337.6,19.8),SOUTH,'bench_cast'),bench(at(343.2,19.9),SOUTH,'bench_cast'),bench(at(340.4,15.6),NORTH,'bench_cast'),bin(at(345.8,18),NORTH),bench(at(97.6,15.9),SOUTH),
 bin(at(41,47.4),SOUTH),bin(at(92.4,46.4),SOUTH),bin(at(118.6,-32),NORTH,'bin_stone'),bench(at(128,-32.2),NORTH,'bench_iron'),bench(at(140.6,-32.2),NORTH,'bench_iron'),bin(at(309,-13.6),NORTH),[...at(140,51.6),WEST,'cabinet'],[...at(58.2,-20.6),WEST,'container'],[...at(58.3,-26.9),WEST,'container_dark']];
export const boards=[board(at(34.4,-12.4),EAST,1,2),board(at(91.4,-9.4),EAST,4,2),board(at(243.8,-8),EAST,6,2),board(at(377,-8.6),EAST,2,2)];
const slant=(a,b,t,k)=>{const j=t+Math.sin(a*7.3+b)*.05,c=Math.cos(j)*k,s=Math.sin(j);return[...at(a,b),c*N[0]+s*U[0],c*N[1]+s*U[1]].map(v=>+v.toFixed(3))},along=(a,b,k)=>[...at(a,b),k*U[0],k*U[1]].map(v=>+v.toFixed(3));
export const cars=[
 // the angled pockets of the northern side
 ...[98.6,101.8,105,108.4,114.8,118,121.2,127.8,131,134.2].map(a=>slant(a,44.8,.5,1)),...[329.4,332.8,342.4,345.8,349,352.4].map(a=>slant(a,37.6,.5,1)),
 // along the shops at Rozybakiev, the pocket before the brick house
 ...[27.2,33.8,46.6,53.2,60].map(a=>along(a,-10.3,-1)),...[[325,-5.6],[325.3,-8.3],[324.8,-11],[337.7,-5.4],[337.4,-10.9]].map(([a,b],i)=>along(a,b,i%2?1:-1)),
 // the car park beside the bar, the row before the tower, the yard before 163
 ...[62.6,65.4,68.2,73.8,76.6,82.2,85,90.6].map((a,i)=>slant(a,-19.4,0,i%3?1:-1)),...[67.6,70.4,76,78.8,84.4,87.2].map((a,i)=>slant(a,-26.4,0,i%3?1:-1)),...[63.4,69,71.8,80.2,85.8].map(a=>slant(a,-33,0,-1)),
 ...[106,108.8,114.4,120,122.8,128.4,136.8,139.6,145.2,153.6,159.2,162,170.4,176].map((a,i)=>slant(a,-28.2,0,i%4?1:-1)),...[342.4,345.2,350.8,356.4].map(a=>slant(a,59.4,0,1))];
const ink=roadPaint(at),solid=(a0,a1,f)=>{const o=[],n=Math.ceil((a1-a0)/18);for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;o.push(ink.line([p,f(p)],[q,f(q)],.16))}return o},BUS=up(KS,3.5);
export const marks=[...[[44,-1.6,4.8,1.3,.36],[71,3.1,6.4,1.1,.32],[112,-2.4,3.4,2.1,.38],[148,2.2,5.2,1.2,.3],[177,-3.6,7.2,.9,.4],[223,3.6,3.2,2.2,.32],[259,-1.2,5.6,1.3,.36],[317,4.4,6.8,1.1,.34],[362,2,4.4,1.7,.36],[58,38.4,4.2,1.8,.34],[104,34.2,7,1,.4],[163,36.8,3.4,2.2,.3],[214,31.6,5.8,1.2,.36],[272,32.8,4.4,1.6,.32],[318,29,6.4,1,.38]].flatMap(p=>ink.patch(...p)),
 ...[[[96,-6.8],[96.7,-3],[96.2,.8],[97,3.9]],[[168,33],[174.6,33.6],[181,33],[187.4,33.8]],[[238,-3.6],[238.6,0],[238.1,3.4],[238.9,6.6]],[[276,28],[276.6,31.4],[276.1,35.4]],[[289,-2.6],[296,-2],[303,-2.7]]].flatMap(ink.crack),
 ...solid(104,180,BUS),...solid(192,270,BUS),...solid(284,320,BUS),...solid(342,380,BUS),...[[172,1],[258,1],[374,1]].flatMap(([a])=>ink.letter(a,KS(a)+1.8,-1)),
 // the crossing of the walk over the yard street beside the tower
 ...[95.2,96.4,97.6,98.8].map(a=>ink.line([a,-12.4],[a,-15.4],.5))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={black:onWall([29,-33],[17.6,-24.5],[40.2,-24]),blackE:onWall([29,-33],[18,-41.6],[17.6,-24.5]),bar:onWall([47,-32],[40.2,-24],[52.7,-23.5]),barW:onWall([47,-32],[52.7,-23.5],[53.5,-40.3]),base:onWall([66,-47],[56.3,-39.3],[75,-39.6]),
 tower:onWall([130,-47],[107.9,-38.9],[151.9,-38.3]),towerE:onWall([130,-47],[108.1,-56.1],[107.9,-38.9]),towerW:onWall([130,-47],[151.9,-38.3],[152.1,-55.6]),towerS:onWall([130,-47],[152.1,-55.6],[108.1,-56.1]),pod:onWall([162,-60],[153.4,-37],[172,-37]),podW:onWall([162,-60],[172,-37],[172,-64]),
 nine:onWall([164,-91],[155.4,-79.3],[172.2,-79]),nineW:onWall([164,-91],[172.2,-79],[172.6,-102.9]),longW:onWall([165,-150],[172.6,-102.9],[174.5,-199]),
 shopA:onWall([289,-27],[284.2,-19.6],[293.6,-19.6]),shopB:onWall([300,-27],[293.6,-22.6],[306.6,-22.6]),blue:onWall([314,-26],[309.6,-20.2],[317.8,-20]),brick:onWall([332,-26],[322.2,-18.3],[341.5,-18.8]),brickE:onWall([332,-26],[321.8,-32.7],[322.2,-18.3]),brickW:onWall([332,-26],[341.5,-18.8],[341.1,-33.1]),brickS:onWall([332,-26],[341.1,-33.1],[321.8,-32.7]),
 garage:onWall([363,-26],[358,-18.3],[368.3,-19.2]),yellow:onWall([382,-20],[377.9,-17.7],[384.1,-17.6]),row:onWall([88,54],[137.4,49.4],[38,48.2]),hall:onWall([168,92],[189.9,85.3],[146.6,83.4]),korea:onWall([217,85],[230.7,78.2],[204.2,77.2]),
 cream:onWall([300,75],[327.6,65.9],[257,66.9]),pink:onWall([345,75],[363.6,65.4],[330.6,65.9]),round:onWall([372,63],[377.2,58.2],[372.4,57.1])};
const BLACK=[.03,.031,.034],WHITEW=[.68,.67,.63],BLUE=C('#1f63c0'),NAVY=[.02,.045,.17],RED=[.4,.03,.025],WINE=C('#7e1f3c'),TEAL=[.02,.27,.26],GREEN=[.05,.2,.06],YELLOW=C('#e0a81c'),FOOT=C('#4d4a48'),FRAME=C('#3f4142'),SLAT=C('#8f8c84'),CREAMY=C('#d6ccb4');
/** blue plates with an arrow for every lane, hung in a frame over the road; g: the side of u they are read from */
function plate(q,g,n,h=7.55){if(!q)return;const w=n*.95+.1,r=-g,f=(P,c)=>q.Q(q.S.met,P.map(([a,b])=>[g*.52,a*r,h+b]),[g,0],c);q.B(q.S.met,g*.46,0,h,.07,1.25,w,BLUE,true);
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.95;f([[x-.06,-.45],[x+.06,-.45],[x+.06,.18],[x-.06,.18]],WHITEW);f([[x-.2,.16],[x+.2,.16],[x,.48],[x,.48]],WHITEW)}}
function yellowSign(q,g,h=7.55){if(!q)return;const f=(r,o,c)=>q.Q(q.S.met,[[g*o,-r,h],[g*o,0,h-r],[g*o,r,h],[g*o,0,h+r]],[g,0],c);q.B(q.S.met,g*.46,0,h,.06,1.1,1.1,[.5,.5,.48],true);f(.5,.52,WHITEW);f(.38,.54,YELLOW)}
export function draw(kit){
 const{S:T,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the black box: white letters, a wine-red board at its western end, a steel edge
 {const W=wall('black');if(W){W.B(T.met,W.L/2,6.3,.1,W.L+.2,.25,.3,STEEL);sign(kit,W,6,4.6,6.4,{text:'КИІМ • ОДЕЖДА',color:BLACK,height:1.1});W.B(T.met,17.4,4.4,.14,9,2.3,.2,WINE);sign(kit,W,17.4,4.7,5.6,{text:'Бутик',color:WINE,height:1,offset:.3,depth:.08});for(const u of[2.8,13.6,19.4])displayWindow(kit,W,u,4,{trade:'showcase'})}const e=wall('blackE');if(e)for(let u=1.4;u<e.L;u+=3.1)e.B(T.met,u,3.2,.03,.07,6,.06,[.09,.092,.096])}
 // ---- the bar: dark beams on white plaster, a gable to the street, black awnings
 {const beams=(W,gable)=>{for(const h of[3.5,6.9])W.B(T.trim,W.L/2,h,.08,W.L+.1,.24,.16,BLACK);const n=Math.round(W.L/2.1);for(let i=0;i<=n;i++)W.B(T.trim,Math.min(W.L-.1,Math.max(.1,i*W.L/n)),5.2,.07,.18,3.2,.14,BLACK);for(let i=0;i<n;i+=2)rod(T.trim,W.at((i+.08)*W.L/n,3.7,.07),W.at((i+.3)*W.L/n,6.7,.07),.06,BLACK);
   if(gable){for(const u of[W.L*.3,W.L/2,W.L*.7])W.B(T.trim,u,7+(u===W.L/2?.95:.5),.07,.16,u===W.L/2?1.8:.95,.12,BLACK)}};
  const W=wall('bar');if(W){tinGable(kit,W,{depth:16.6,eave:7,top:9.8,color:C('#3f4447'),face:C('#d9d7ce'),rim:BLACK});beams(W,true);awning(kit,W,W.L/2,W.L-1,3,1.5,BLACK);sign(kit,W,8.8,4.2,3.6,{text:'БАР',color:RED,height:.7,offset:.24})}const w=wall('barW');if(w)beams(w)}
 {const W=wall('base');if(W){sign(kit,W,4.6,4,6,{text:'ДҮКЕН • МАГАЗИН',color:GREEN,height:1.1});W.B(T.met,13.4,4,.16,7,1.1,.24,GREEN);W.B(T.trim,W.L/2,7.2,.14,W.L+.3,.3,.4,PALE)}}
 // ---- 130: cream slabs over a dark foot of two storeys, dark belts of different length, screens of upright slats, dark strips between the windows
 {const fh=38.4/12,Y=k=>.75+k*fh,foot=(W,glass=true)=>{W.B(T.trim,W.L/2,3.4,.06,W.L+.12,7.2,.12,FOOT);W.B(T.trim,W.L/2,7.1,.3,W.L+.7,.42,.7,FRAME);if(!glass)return;const n=Math.round(W.L/4.9),d=W.L/n;for(let i=0;i<n;i++){showcase(kit,W,(i+.5)*d,d-1.3,{bottom:.3,top:3.2,depth:.2,color:[.06,.075,.085]});showcase(kit,W,(i+.5)*d,d-1.9,{bottom:4.3,top:6.5,depth:.2,color:[.06,.08,.095]})}},
   belt=(W,k,a,b)=>W.B(T.trim,(a+b)/2,Y(k)-.12,.4,b-a,.34,.8,FRAME),slats=(W,a,b,k0,k1,c=SLAT,step=.72)=>{for(let u=a+.2;u<b;u+=step)W.B(T.met,u,(Y(k0)+Y(k1))/2,.5,.13,(k1-k0)*fh-.3,.3,c)},strip2=(W,u,k0,k1)=>W.B(T.trim,u,(Y(k0)+Y(k1))/2,.05,.5,(k1-k0)*fh-.4,.1,FRAME);
  const W=wall('tower');if(W){foot(W);belt(W,5,0,30);belt(W,8,18,W.L+.4);belt(W,5,36,W.L+.4);belt(W,10,3,24);belt(W,3,8,20);slats(W,1.6,7.4,3,5);slats(W,20,30,5,8);slats(W,36,43.4,5,8);slats(W,9,14.6,8,10);slats(W,26.6,30.4,8,12,CREAMY,.95);slats(W,14.8,18.4,2.1,5,CREAMY,.95);slats(W,31.6,35.2,2.1,8,CREAMY,.95);for(const[u,a,b]of[[.35,2.1,12],[19.2,5,12],[35.8,8,12],[8.2,2.1,8],[W.L-.35,2.1,12]])strip2(W,u,a,b);W.B(T.trim,W.L/2,39.2,.08,W.L+.3,.5,.4,CREAMY);
   for(let i=0;i<6;i++)awning(kit,W,3.7+i*7.3,4.6,3.55,1.4,FRAME)}
  const w=wall('towerW');if(w){foot(w);belt(w,5,0,12);belt(w,8,4,w.L+.4);belt(w,10,0,9);slats(w,1,6.4,5,8);slats(w,4.6,8.6,8,10);for(const[u,a,b]of[[.35,2.1,12],[9.6,2.1,8],[w.L-.35,2.1,12]])strip2(w,u,a,b);w.B(T.trim,w.L/2,39.2,.08,w.L+.3,.5,.4,CREAMY)}
  const e=wall('towerE');if(e){foot(e);belt(e,3,0,10);belt(e,8,2,e.L);slats(e,10.4,15.6,3,5);slats(e,3,8.4,8,10);for(const u of[.35,e.L-.35])strip2(e,u,2.1,12);e.B(T.trim,e.L/2,39.2,.08,e.L+.3,.5,.4,CREAMY)}
  const s=wall('towerS');if(s){foot(s,false);belt(s,5,0,26);belt(s,9,14,s.L);s.B(T.trim,s.L/2,39.2,.08,s.L+.3,.5,.4,CREAMY)}
  // the podium: a gate of dark stone before the glass, a railing round the garden on its roof
  const p=wall('pod');if(p){for(const[u,w]of[[4.6,6.6],[12.6,6.6]])showcase(kit,p,u,w,{bottom:.3,top:3.5,depth:.16,color:[.06,.075,.085]});for(const u of[.5,8.6,p.L-.5])p.B(T.trim,u,3.8,1.4,.9,7.8,.9,FOOT);p.B(T.trim,p.L/2,7.5,1.4,p.L+.1,.9,.9,FOOT);sign(kit,p,12.6,4.4,5,{text:'САЛОН КРАСОТЫ',color:FRAME,height:.8});p.B(T.met,p.L/2,6.2,.05,p.L,.06,.06,FRAME);for(let u=.4;u<p.L;u+=.55)p.B(T.met,u,5.65,.05,.03,1.1,.03,FRAME)}
  const v=wall('podW');if(v){v.B(T.met,v.L/2,6.2,.02,v.L,.06,.06,FRAME);for(let u=.4;u<v.L;u+=.8)v.B(T.met,u,5.65,.02,.03,1.1,.03,FRAME)}
  // the houses of the quarter: bars of colour beside the windows, a white rim
  const tint=[C('#c9992c'),C('#5b9a5a'),C('#3f7fae'),C('#8c8f91')];for(const[k,step,j]of[['nine',4.2,0],['nineW',4.8,2],['longW',6.1,1]]){const q=wall(k);if(!q)continue;for(let i=0,u=1.6;u<q.L-1;i++,u+=step){const f=1+(i*5+j)%6,c=tint[(i*3+j)%4];q.B(T.trim,u,Y(f)*.97+3,.05,.42,5.6,.1,c)}q.B(T.trim,q.L/2,29,.1,q.L+.2,.8,.24,PALE);for(const h of[10.4,19.8])q.B(T.trim,q.L/2,h,.08,q.L,.22,.16,PALE)}}
 // ---- the shops before Karimov
 {const W=wall('shopA');if(W){W.B(T.met,W.L/2,4.1,.12,W.L+.3,.8,.3,WHITEW);W.B(T.met,W.L/2,3.62,.14,W.L+.3,.16,.32,BLUE);sign(kit,W,W.L/2,4.1,5.6,{text:'ДҮКЕН • МАГАЗИН',color:BLUE,height:.6,offset:.32,depth:.06})}
  const b=wall('shopB');if(b){b.B(T.met,b.L/2,4,.14,b.L,.95,.28,BLACK);sign(kit,b,4,4,5.4,{text:'Телефоны • Ремонт',color:BLACK,height:.8,offset:.32,depth:.06});displayWindow(kit,b,2.4,3,{trade:'showcase'});displayWindow(kit,b,10.6,3,{trade:'showcase'})}
  const g=wall('blue');if(g){tinGable(kit,g,{depth:12.4,eave:4,top:6.6,color:C('#5d7276'),face:C('#1c4fa0'),rim:BLUE});sign(kit,g,g.L/2,3.6,g.L-.6,{text:'ДҮКЕН • МАГАЗИН',color:NAVY,height:.8});for(const u of[1.5,6.6])displayWindow(kit,g,u,2.2,{trade:'showcase'})}
  for(const k of['brick','brickE','brickW','brickS']){const w=wall(k);if(w)mansard(kit,w,{eave:9.7,top:13.2,color:C('#6b2c30')})}
  const w=wall('brick');if(w){w.B(T.trim,w.L/2,3.5,.1,w.L,.3,.2,C('#7a4a34'));shopSigns(kit,wall,[['brick',.4,18.8,4.3,0,BLACK,PALE,RED]]);sign(kit,w,6.4,7.2,7,{text:'Ателье',color:C('#c9b48c'),height:.8});for(const u of[2.6,14.8,17.8])displayWindow(kit,w,u,2.4,{trade:'showcase'})}
  const r=wall('garage');if(r){for(const u of[2,5.4,8.6])rollShutter(kit,r,u,2.6,2.8,[.36,.37,.37]);r.B(T.met,r.L/2,3.7,.1,r.L,.7,.2,YELLOW)}const y=wall('yellow');if(y)sign(kit,y,y.L/2,3,5,{text:'Самса • Лагман',color:GREEN,height:.6})}
 // ---- 159B: boards of every colour over a pale row, canopies, windows between the doors
 {const W=wall('row');if(W){W.B(T.trim,W.L/2,4.65,.16,W.L+.3,.24,.5,C('#8d9a9c'));shopSigns(kit,wall,[['row',1,13,3.9,0,NAVY,PALE],['row',14.6,27.6,3.9,0,GREEN,YELLOW],['row',41.6,52.6,3.95,0,BLACK,WINE],['row',55,65,3.9,0,TEAL],['row',77,92,3.95,0,RED,TEAL,PALE]]);
   sign(kit,W,33.6,3.9,7.4,{text:'Телефоны • Ремонт',color:NAVY,height:.9});sign(kit,W,72,3.95,7.4,{text:'ДӘРІХАНА • АПТЕКА',color:[.03,.24,.1],height:.95});awning(kit,W,58.4,15,3.15,1.6,C('#d2d0c8'));awning(kit,W,84,7,3.1,1.5,RED);
   for(const[u,w,t]of[[8.6,3,'food'],[19.6,3.4,'showcase'],[30.6,2.6,'showcase'],[44.4,3.4,'food'],[54,2.6,'food'],[62.6,3.2,'food'],[68.6,2.6,'showcase'],[78.4,3,'showcase'],[88.4,3.4,'food'],[94.6,3,'showcase']])displayWindow(kit,W,u,w,{trade:t})}}
 // ---- behind the lawn: a band under the roof of the hall, the porch and grey ribs of the Korean centre
 {const W=wall('hall');if(W){W.B(T.trim,W.L/2,10.8,.12,W.L+.3,.4,.3,PALE);W.B(T.trim,W.L/2,.5,.05,W.L,1.2,.1,C('#7a776f'))}const k=wall('korea');if(k){for(const u of[.4,8.6,k.L-8.6,k.L-.4])k.B(T.trim,u,7.4,.2,.5,13.6,.4,C('#8d8f8f'));k.B(T.trim,k.L/2,13.9,.15,k.L+.3,.5,.4,C('#8d8f8f'));k.B(T.trim,k.L/2,3.6,1.3,7,.4,2.6,FRAME);for(const s of[-3.2,3.2])k.B(T.trim,k.L/2+s,1.6,2.3,.3,3.8,.3,FRAME)}}
 // ---- 163: mended joints between the slabs, the round corner with a board
 {const c=wall('cream');if(c)panelJoints(kit,c,5,16.6,C('#a89e88'),.7,3);const p=wall('pink');if(p)panelJoints(kit,p,5,16.6,C('#a5847a'),.7,8);const r=wall('round');if(r)sign(kit,r,r.L/2,4,4.2,{text:'КОФЕЙНЯ',color:WINE,height:.8})}
 // ---- the frame with signs and lights before Rozybakiev, its feet yellow under blue
 roadFrame(kit,at(22.4,-12.9),at(22.4,7.4));plate(place(22.4,4.4),1,2);hungSignal(place(22.4,1.9),6.4,1);yellowSign(place(22.4,.4),1);plate(place(22.4,-2),1,2);hungSignal(place(22.4,-9.6),6.4,1);
 // ---- wires of the trolley buses
 for(const[L,g]of[[SOUTHERN,1],[NORTHERN,-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,g*7.4]),g*N[0],g*N[1],{band:.2});
 // ---- signs, the boulders at the ends of the verge, the red booth and the boom of the yard at 163
 for(const a of[70.4,318.6])roadSign(place(a,KS(a)-1.2),{kind:'parking',g:1});roadSign(place(357.4,KS(357)-1.1),{kind:'bus',g:1});noStopSign(place(249,KS(249)-1.1),{g:1});roadSign(place(94.2,48),{kind:'parking',g:-1});roadSign(place(271,-12.2),{g:1});
 for(const[a,b,r]of[[320,-8.2,.95],[381.2,-11.6,1.05]])turned(place(a,b),[[r,-.1],[r*1.06,r*.35],[r*.82,r*.8],[r*.4,r*1.02],[.02,r*1.05]],C('#86827a'),8);
 guardBooth(place(231.6,67.6),{wall:C('#d8d3c6'),roof:C('#a03c2e')});raisedBoom(place(232.6,65.6),C('#c9501e'));
}
