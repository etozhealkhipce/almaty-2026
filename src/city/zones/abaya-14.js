// Zone elif: Abai avenue between Auezov and Zharokov streets, both sides, 376 m. Outlines and addresses: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7083641 (8 April 2023, eastward on the southern half),
// 6330713 (12 November 2022, westward on the northern half), 6046201 and 6204841 (the two crossings, autumn 2022), the satellite picture of Esri for roofs, car parks, lawns and the middle; storeys of 125 (eight, five on the map): 2GIS.
// Written by a = metres west of Auezov along the southern half of the road and b = metres north of it: at(a, b). Kerbs: south near b = -6, the lawn between the halves from 7.5 to 31.5, north near 45. No picture of the ground shows a ditch.
// On no picture from the ground: the yard sides, the front of 125A behind its trees, the ends of the car park, the basin near a = 220 (map and satellite). They are kept plain. The names on the boards are general words.
// Described elsewhere: the grey office 76, the cafe beside it and 109 (elif-auezov.js), the glass office 124 (elif-zharokov.js). Format: README.md here.
import {HALL} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,shopSigns,wallText,streetObjects,roadPaint,roadSign,lightPoster,roadFrame,hungSignal,turned,lowWall,gatePost} from './street-kit.js';
const O=[-3988,2148],LEN=Math.hypot(374,34),U=[-374/LEN,34/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),disc=(a,b,r,n=14)=>Array.from({length:n},(_,i)=>at(a+Math.cos(i*Math.PI*2/n)*r,b+Math.sin(i*Math.PI*2/n)*r));
const HEAD=k=>(Math.atan2(k*N[0],-k*N[1])*180/Math.PI+360)%360,NORTH=HEAD(1),SOUTH=HEAD(-1),EAST=84.8,WEST=264.8;

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:4,lv:1,shape:0,...o});
export const houses=[
 // north: the brick corner with a screen, the narrow end of the institute, the long office of the seventies in brown stone, the two white halls of the furniture house, the office of eight storeys, the canteen
 [...at(30,80),{lv:3,kind:1,k:3,sd:.35,wall:'#8a4b3c',h:10.8,shape:1,roof:'#7f929c',plinth:C('#5d4a42')}],
 [...at(57,90),{lv:5,kind:4,k:12,sd:.4,wall:'#a39d92',h:17.2,shape:0,roof:'#6d4c40',plinth:C('#6f6b64')}],
 [...at(120,65),{lv:5,kind:4,k:12,sd:.55,wall:'#a58a6c',h:17.8,shape:0,roof:'#64696b',plinth:C('#5f5043'),blind:e=>e.L<17}],
 [...at(134,55),{lv:1,kind:1,k:3,sd:.4,wall:'#6f655a',h:4.4,shape:0,roof:'#7b776e'}],
 [...at(227,67),{lv:4,kind:1,k:15,sd:.7,wall:'#e3e1da',h:15.6,shape:0,roof:'#a9a698'}],
 [...at(286,68),{lv:3,kind:1,k:15,sd:.7,wall:'#e3e1da',h:12,shape:0,roof:'#b1ad9d'}],
 [...at(303,107),{lv:8,kind:4,k:7,sd:.4,wall:'#ab9270',h:29,shape:0,roof:'#6a6761',plinth:C('#6e6252')}],
 [...at(340,61),{lv:3,kind:1,k:12,sd:.4,wall:'#ddd8c9',h:11,shape:2,roof:'#93a5a6',plinth:C('#857d70')}],
 // south: the office 76 gets its roof of red tin, its end walls have no windows; the club in black, the shops, the restaurant
 [...at(66,-30),{lv:5,kind:4,k:12,sd:.5,wall:'#a69c8d',h:17.7,shape:2,roof:'#8d4a38',plinth:C('#6a635a'),blind:e=>e.L<17.5}],
 [...at(108,-26),{lv:2,kind:1,k:3,sd:.3,wall:'#3a3b3d',h:7,shape:0,roof:'#8f9492'}],
 [...at(134,-23.5),{lv:2,kind:1,k:12,sd:.5,wall:'#cfcec8',h:8,shape:0,roof:'#5d6d6d'}],
 [...at(169,-29),{lv:2,kind:1,k:3,sd:.6,wall:'#dcdbd4',h:7.8,shape:0,roof:'#8a7058'}]];
export const build=[
 // the dark ribbed joint between the two white halls; the works hall behind them and the low green roof behind 125 (satellite)
 vol(257.4,272.4,62.6,74,{h:9.4,k:15,sd:.2,wall:'#54585a',roof:'#7a7c78',lv:2}),vol(243,291,88.4,106.4,HALL(7.6,'#b3ad9c',{sd:.7,roof:'#b5b09f'})),vol(317.4,331,88,105,HALL(5.4,'#b8a894',{sd:.7,roof:'#5b7470'})),
 // not on the map: the low house with a brown awning west of the club, the shop of two storeys east of the restaurant, the shed behind house 80
 vol(116.2,123.6,-29.5,-21.4,{h:4.2,kind:1,k:3,sd:.4,wall:'#7a5a44',shape:2,roof:'#7d5238'}),vol(145,161.4,-35,-19.6,{h:7.4,lv:2,kind:1,k:12,sd:.5,wall:'#d6d3c8',roof:'#8d9c9d'}),vol(126.2,141.6,-37.4,-28.4,HALL(6.4,'#a9a69c',{sd:.7,roof:'#66605a'}))];
/** shops where the pictures show doors or boards */
export const fronts=[door(at(29,59),3),door(at(56,54.2),24),door(at(92,56.2),1),door(at(118,56.4),42),door(at(154,56.7),20),door(at(172,56.9),5),door(at(205,57.4),32),door(at(249,57),32),door(at(286,58),32),door(at(337.4,52.6),2),
 door(at(105.4,-20),15),door(at(131,-19),17),door(at(139,-19),24),door(at(151,-19.6),1),door(at(174,-22),2),door(at(65,-21.6),41)];

// ---------------------------------------------------------------- the ground
/** car parks at the kerb: angled rows on the northern side, a drive along the shops on the southern one, the yard beside the basin */
export const wide=[strip(108.5,136.4,45,49.6),strip(194.4,297,43.6,49.2),strip(26,93.6,-14.9,-10.6),strip(99.6,181,-14.6,-10),strip(130.8,138,-10.4,-5.6),strip(197,213.4,-35.6,-20),strip(190.6,197.4,-27.4,-20.6)];
const GRASS=(a0,a1,b0,b1,s=42)=>{const n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n;return Array.from({length:n},(_,i)=>[0,strip(a0+i*d,a0+(i+1)*d,b0,b1),null,true])};
export const inlay=[
 // the middle: one walk, not three, and no ditches
 ...GRASS(22.4,357,6.2,18.6),...GRASS(22.4,357,22.6,32.6),
 // the southern verge behind the kerb; one walk along the houses instead of two
 ...GRASS(21,92.6,-10.6,-5.4),...GRASS(101,130.6,-10,-5.6),...GRASS(138.2,181,-10,-6),...GRASS(191,328,-14.6,-6.2),...GRASS(341.6,357,-14.8,-6.6),
 // the northern verge: beds at the corner, before the long office and past the car park
 [0,strip(20,37.6,45.8,50.4),null,true],[0,strip(87,107.6,46,50.4),null,true],[0,strip(137.6,161,45.7,49.2),null,true],...GRASS(296.9,357,43.4,48.4),
 // paving from the walk to the walls
 [2,strip(21.4,38,50.3,58.4),null,true],[2,strip(44.6,69.4,45.2,53.6),null,true],[2,strip(75.6,82.6,45.8,56),null,true],[2,strip(193.6,299.4,51,57.6),null,true],[2,strip(328.6,350.4,51,53),null,true],
 [2,strip(101.6,115,-20.4,-17.6),null,true],[2,strip(115,179,-21.6,-17.2),null,true],[2,strip(40,93,-22,-17.8),null,true],
 // the round place with benches and the longer one near Zharokov
 [2,disc(190,20.2,3.8)],[2,strip(293.4,323,16.4,24.6)],
 // the basin
 [2,strip(214.4,227.2,-28.4,-17)],
 // the platform of the stop is joined to the walk
 [2,strip(328,331.4,-15.8,-11.6),null,true],[2,strip(337.6,340.8,-15.8,-11.6),null,true]];
/** posts that carry a lamp and the wires of the trolley buses */
const SOUTHERN=[[34.5,-7.2],[62.6,-7.2],[89,-7.4],[113.4,-7.5],[143,-7.7],[171.4,-7.8],[204,-7.8],[232.6,-7.9],[261,-8],[300,-8],[345,-8.2]],NORTHERN=[[21.6,46.8],[47,46.8],[78.8,46.9],[104.4,46.9],[139.4,46.6],[170.8,46.6],[200.4,50],[243.8,49.9],[268,49.8],[294.6,49.7],[325.4,45.2],[347,45.2]];
const POST=[...SOUTHERN,...NORTHERN],small=(a,b,r=1.7)=>strip(a-r,a+r,b-r,b+r);
export const lamps=POST.map(([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]});
export const clear=[...POST.map(([a,b])=>small(a,b)),...[[48.5,8.3],[137.8,7.7],[222.7,7.3],[286.7,7.1],[121.7,31.6],[185.7,31.1],[236.4,30.7],[300.4,30.2],[80.3,-6.3],[105.7,-6.5],[169.7,-6.8],[254.7,-7.1],[318.7,-7.3],[344.8,-7.6],[31,45.8],[56.4,46.3],[332.6,44.3],[19.5,-7],[19.5,8.8],[354.4,30],[354.4,44.6]].map(p=>small(...p,1.3)),
 strip(22,182,-20,-9.8),strip(129.6,139.2,-10,-5),strip(192,297,43,51),strip(195,215,-37,-19),small(121.6,-8.2),strip(107,137.6,44,51),strip(43,82.6,44.6,52),disc(190,20.2,5),strip(292,324,15.6,25),strip(212,229,-30,-16),strip(229.6,273.6,-39,-18)];
/** no rails at these two crossings on any picture */
export const noRails=[[-4378,2090,-3962,2190]];

// ---------------------------------------------------------------- trees: a thicket of old elms and oaks between the halves, whitewashed trunks along the shops
const S='street',E='elm',K='oak',B='birch';
const TREES=[
 // the middle: the rows of the map are too thin
 [25,14.8,13.6,S],[31.8,25.6,15.4,K],[39.4,12.6,16.2,S],[44.2,17,9.4,E],[52.6,14.2,14.8,S],[57.4,26.4,13.2,K],[66.3,11.9,15.6,E],[71.5,16.6,12.1,S],[79.8,13.8,16.8,S],[84.1,27.3,14.4,K],[95.7,15.2,13.7,E],[101.2,25.9,16.1,S],[108.9,12.2,15.2,S],[117.6,16.4,10.2,B],[122.8,26.6,14.9,E],
 [131.4,13.6,16.4,S],[139.9,15.9,12.8,K],[147.7,27.2,15.8,S],[153.2,12.4,14.1,E],[161.5,26,17.2,K],[166.8,15.4,13.3,S],[178.3,12.9,15.9,S],[182.6,26.8,12.4,E],[199.6,14.6,16.3,S],[207.4,26.5,14.7,K],[213.9,12.5,11.2,B],[221.7,15.8,15.1,S],[229.5,27.1,16.6,S],[238.2,13.4,13.9,E],[246.9,16.2,15.3,K],[255.1,26.2,12.7,S],
 [262.4,12.8,16.7,S],[271.6,15.1,14.2,E],[279.3,26.9,15.7,K],[287.7,13.1,12.9,S],[301.8,12.2,14.6,S],[311.5,26.7,16,E],[319.9,12.6,13.1,K],[329.6,15.7,15.5,S],[338.4,26.1,11.6,B],[347.3,13.3,14.3,S],
 // north: the corner, the pair before the end of the long office, the big oaks of the car park, the grove before the office of eight storeys
 [24.6,48.6,5.2,B],[33.6,48.2,6.4,E],[91,48.3,11.4,E],[98.8,48,13.2,S],[143.2,47.5,12.6,S],[151.8,47.8,14.4,S],[158.6,47.3,9.2,E],[221.4,50.3,12.8,K],[232.4,50.4,14.6,K],[252,50.2,11.8,K],[277.4,50.2,10.6,E],
 [303.6,54.6,13.4,E],[309.2,60.8,14.8,K],[306.4,68.4,12.6,E],[314.8,55.8,15.2,S],[316.9,66.4,13.8,E],[321.4,61.2,14.2,K],[324.2,71.6,12.2,E],[311.8,74.4,13.6,S],[301.9,75.6,11.4,E],[319.2,77.4,12.9,K],[306.8,46.9,13.7,S],[317.8,47.4,14.9,E],[329.3,47.1,12.3,K],[339.6,47.8,13.9,S],[353.2,56.4,12.4,E],[354.6,66.8,13.6,S],
 // south: along the shops, the lawns west of the lane, round the basin and the car park
 [107.2,-8.4,14.6,S],[121.6,-8.2,15.8,S],[127.4,-8.5,12.4,E],[149.6,-8.6,15.4,S],[156.4,-8.4,13.8,S],[164.2,-8.7,14.9,E],[177.8,-8.8,12.7,S],[196.8,-11.6,13.4,E],[209.4,-12.2,15.6,S],[218.6,-10.9,12.2,K],[241.2,-11.8,14.4,E],[249.6,-10.6,11.7,K],[272.4,-11.4,15.2,S],[285.8,-11.2,13.1,E],[307.6,-10.8,14.7,K],[319.4,-11.6,12.8,E],
 [216.2,-32.4,12.6,E],[222.8,-35.6,13.8,S],[208.6,-38.6,14.2,S],[196.6,-33,11.9,E],[347.8,-11.4,13.3,S],[353.4,-10.2,11.2,E]];
/** two square beds of young spruces beside the basin */
const SPRUCES=[[232.4,6,4],[254,7,4]].flatMap(([a0,n,m],k)=>Array.from({length:n*m},(_,i)=>{const q=(i*37+k*11)%13/13,w=(i*17+k*5)%7/7;return i%11===7?null:[a0+(i%n)*2.6+q*.7,-20.4-(i/n|0)*4.6-w*.9,4.2+q*2.6,3]})).filter(Boolean);
/** the clipped hedge along the drive of 76 is broken by single bushes */
const BUSH=[[29.4,-9,1.7],[51.2,-9.1,1.5],[74.8,-9,1.9],[78.6,-8.8,1.3],[36.6,47.4,1.2],[88.6,49.2,1.4],[156,46.8,1.3],[300.6,52.6,2.1],[326,53.6,1.8]].map(p=>[...p,4]);
export const trees=[...TREES,...SPRUCES,...BUSH].map(([a,b,...o])=>[...at(a,b),+o[0].toFixed(1),...o.slice(1)]);
export const fences=[...[[25.4,46.6],[48.8,60.8],[65.2,86.4]].map(([a,b])=>fence(line([a,-9.9],[b,-9.9]),2,1.05)),
 // the low white rail before the big car park
 fence(line([272,-14.2],[325.6,-14.2]),0,.85)];

// ---------------------------------------------------------------- things
export const things=[bench(at(21.8,23.2),SOUTH),bench(at(28.4,18.2),NORTH),bin(at(20.2,23.1),SOUTH),bin(at(26.3,18.1),NORTH),bench(at(188.2,23.2),SOUTH,'bench_cast'),bench(at(192.4,22.9),SOUTH,'bench_cast'),bench(at(190.4,17.2),NORTH,'bench_cast'),bin(at(186.8,18.4),NORTH),
 bench(at(298.2,23.8),SOUTH),bench(at(307.4,24),SOUTH),bench(at(303,17.1),NORTH),bench(at(316.8,17.3),NORTH),bin(at(311.2,23.9),SOUTH),bin(at(183.6,48.4),SOUTH),bin(at(62.8,52.2),SOUTH,'bin_stone'),bin(at(342.4,-16.2),NORTH),
 bench(at(217.4,-27.4),NORTH),bench(at(224.6,-27.2),NORTH,'bench_cast'),[...at(178.6,52.8),SOUTH,'rack'],[...at(163.4,51.8),SOUTH,'cabinet'],[...at(311,-48.6),EAST,'container'],[...at(313.4,-48.5),EAST,'container_dark']];
export const boards=[board(at(82.4,47.9),WEST,3,2),board(at(148.4,46.7),WEST,5,2),board(at(351.8,-9.4),EAST,0,2)];
const slant=(a,b,t,k)=>{const j=t+Math.sin(a*7.3+b)*.05,c=Math.cos(j)*k,s=Math.sin(j);return[...at(a,b),c*N[0]+s*U[0],c*N[1]+s*U[1]].map(v=>+v.toFixed(3))};
export const cars=[
 // slanting rows at the northern kerb
 ...[111,114,117.2,123.4,126.6,132.6].map(a=>slant(a,47.2,.5,1)),...[205.6,208.8,215.4,218.6,224.8,231,236,239.4,248.6,256.4,259.8,263,273.4,276.6,283.2,289].map(a=>slant(a,46.9,.55,1)),
 // the drive of the southern shops, cars along it and nose to the walk
 ...[[33,1],[39.4,1],[53.6,1],[69.8,-1],[76.4,-1],[84.6,1],[103.8,1],[112.2,-1],[119,1],[144.6,1],[152,1],[173.4,-1]].map(([a,k])=>[...at(a,-13.4),k*U[0],k*U[1]].map(v=>+v.toFixed(3))),
 ...[[200.4,-23],[200.2,-29.4],[203.4,-33.2],[206.8,-33],[210.6,-24.4]].map(p=>slant(...p,.08,-1)),
 // the big car park near Zharokov: four rows with gaps
 ...[280,282.8,288.2,291,296.6,302.2,305.2,310.8,316.4,319.2,324.8,330.4,336,338.8,344.6,350.2].map(a=>slant(a,-22.8,0,1)),...[299,304.6,310,313,318.4,324,329.6,332.4,338,343.6].map(a=>slant(a,-32.6,0,-1)),...[281.4,287,292.6,295.4].map(a=>slant(a,-37,0,-1)),...[321.6,327.2,333,341.4].map(a=>slant(a,-38.4,0,1))];
const ink=roadPaint(at),solid=(a0,a1,b0,b1)=>{const o=[],n=Math.ceil((a1-a0)/20),f=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];for(let i=0;i<n;i++)o.push(ink.line(f(i),f(i+1),.16));return o};
export const marks=[...[[41,-2.1,4.6,1.4,.36],[88,3.6,6.2,1.1,.32],[127,-3.8,3.2,2.1,.38],[168,1.2,5.4,1.2,.3],[232,-1.6,7.4,.9,.4],[281,4.2,3,2.3,.32],[322,-3.4,5.8,1.3,.36],[63,41.2,4,1.8,.34],[118,36.4,7,1,.4],[176,39.6,3.4,2.2,.3],[227,34.8,5.6,1.2,.36],[290,40.4,4.4,1.6,.32],[336,35.2,6.6,1,.38]].flatMap(p=>ink.patch(...p)),
 ...[[[112,-4.8],[112.7,-1.2],[112.2,2.4],[113,5.8]],[[190,34],[196.4,34.6],[203,34.1],[209.6,34.8]],[[258,33],[258.6,36.8],[258.1,40.6],[258.9,43]],[[312,5],[312.6,1.4],[312,-2],[312.8,-5.4]]].flatMap(ink.crack),
 ...solid(118,172,-2.9,-3),...solid(204,326,-3.1,-3.3),...solid(82,172,41.9,41.4),...solid(206,344,41.4,40.4)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={corner:onWall([30,80],[37.01,58.99],[22.11,58.84]),end:onWall([57,90],[62.43,53.87],[50.07,54]),long:onWall([120,65],[180.31,57.21],[82.44,56.34]),porch:onWall([134,54.4],[146.83,52.21],[127.8,52.14]),
 white:onWall([227,67],[256.77,56.73],[197.66,57.48]),whiteE:onWall([227,67],[197.66,57.48],[197.92,76.63]),whiteW:onWall([227,67],[257.04,75.88],[256.77,56.73]),hall:onWall([286,68],[299.01,58.16],[272.79,57.73]),hallE:onWall([286,68],[272.79,57.73],[272.5,76.94]),joint:onWall([265,68],[272.4,62.6],[257.4,62.6]),
 tall:onWall([303,107],[312.04,84.4],[294.08,84.27]),tallE:onWall([303,107],[294.08,84.27],[293.87,129.69]),tallW:onWall([303,107],[311.78,129.81],[312.04,84.4]),food:onWall([340,61],[349.97,52.65],[328.94,52.04]),
 o76:onWall([66,-30],[39.06,-21.55],[93,-21.17]),o76w:onWall([66,-30],[93,-21.17],[93.08,-37.53]),club:onWall([108,-26],[102.12,-19.84],[114.58,-19.96]),low:onWall([120,-25],[116.2,-21.4],[123.6,-21.4]),shop:onWall([134,-23.5],[126.03,-18.97],[142.09,-18.81]),pale:onWall([153,-27],[145,-19.6],[161.4,-19.6]),
 joy:onWall([169,-29],[162.06,-22.02],[176.48,-22.11]),joyE:onWall([169,-29],[161.96,-36.44],[162.06,-22.02]),joyW:onWall([169,-29],[176.48,-22.11],[176.38,-36.53])};
const COPPER=C('#8b5b40'),FROST=[.2,.31,.34],BROWN=C('#7c6550'),SHELL=C('#a58d6c'),TEAL=[.02,.27,.26],NAVY=[.02,.045,.17],RED=[.4,.03,.025],BLACK=[.03,.031,.034],BLUE=C('#1f63c0'),YELLOW=C('#e0a81c'),WALLW=[.68,.67,.63];
/** blue plates with an arrow for every lane, hung in a frame over the road; g: the side of u they are read from */
function plate(q,g,n,h=7.55){if(!q)return;const w=n*.95+.1,r=-g,f=(P,c)=>q.Q(q.S.met,P.map(([a,b])=>[g*.52,a*r,h+b]),[g,0],c);q.B(q.S.met,g*.46,0,h,.07,1.25,w,BLUE,true);
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.95;f([[x-.06,-.45],[x+.06,-.45],[x+.06,.18],[x-.06,.18]],WALLW);f([[x-.2,.16],[x+.2,.16],[x,.48],[x,.48]],WALLW)}}
function yellow(q,g,h=7.55){if(!q)return;const f=(r,o,c)=>q.Q(q.S.met,[[g*o,-r,h],[g*o,0,h-r],[g*o,r,h],[g*o,0,h+r]],[g,0],c);q.B(q.S.met,g*.46,0,h,.06,1.1,1.1,[.5,.5,.48],true);f(.5,.52,WALLW);f(.38,.54,YELLOW)}
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the brick corner: a dark screen without a picture over a red awning
 {const W=wall('corner');if(W){W.B(M.met,W.L/2,7.2,.16,W.L-2.4,4.4,.3,BLACK);W.B(M.trim,W.L/2,10.7,.2,W.L+.5,.4,.5,C('#6a372c'));awning(kit,W,W.L/2,W.L-1.6,3.2,1.5,RED);sign(kit,W,W.L/2,5.4,4.3,{text:'ДОНЕР',color:BLACK,height:.9})}}
 // ---- the narrow end of the institute: painted plaster in quiet fields, the cornice, the board of the ground floor
 {const W=wall('end');if(W){W.B(M.trim,W.L/2,17,.14,W.L+.3,.4,.4,C('#6d655b'));W.B(M.trim,W.L/2,3.75,.1,W.L,.3,.2,PALE);sign(kit,W,W.L/2,6.4,4.4,{text:'Телефоны • Ремонт',color:TEAL,height:.8})}}
 // ---- 115: ribs of brown stone at the joints and the ends, the heavy band under the roof, shops in the western part
 {const W=wall('long');if(W){for(const u of[.35,32.6,52.4,71,W.L-.35])W.B(M.trim,u,8.8,.42,.75,18.6,.84,BROWN);W.B(M.trim,W.L/2,17.4,.2,W.L,1.1,.4,C('#8d7357'));W.B(M.trim,W.L/2,4,.12,W.L,.35,.24,BROWN);
  shopSigns(kit,wall,[['long',3,31,4.75,0,NAVY,RED,NAVY,BLUE],['long',72,96,4.75,0,BLACK,[.06,.2,.12],PALE]]);for(const[u,w,t]of[[3.6,4.6,'food'],[16.6,5,'showcase'],[30.6,2.6,'food'],[76.4,4.4,'food'],[93,5,'showcase']])displayWindow(kit,W,u,w,{trade:t});
  sign(kit,W,66.4,4.6,4.75,{text:'КОФЕЙНЯ',color:[.05,.2,.13]})}
  const P=wall('porch');if(P){P.B(M.trim,P.L/2,4.35,.9,P.L+1.4,.95,2,C('#8b8172'));P.B(M.met,P.L/2,4.35,1.93,P.L-3,.7,.08,PALE);for(const u of[.6,P.L-.6])P.B(M.trim,u,1.9,1.5,.5,4.2,.5,BROWN)}}
 // ---- 117: blank white panels over a dark ground floor of glass, a copper attic, slanting bays of frosted glass
 const glassFoot=(W,top)=>{W.B(M.trim,W.L/2,top/2,.05,W.L-.4,top+.3,.1,BLACK);const n=Math.round(W.L/5.8),d=(W.L-.6)/n;for(let i=0;i<n;i++)showcase(kit,W,.3+(i+.5)*d,d-.5,{bottom:.35,top:top-.25,depth:.18,color:[.05,.065,.075]});W.B(M.trim,W.L/2,top+.2,.3,W.L+.1,.5,.6,C('#8f8f88'))};
 const bay=(W,u,w,h0,h1,o)=>{W.B(M.met,u,(h0+h1)/2,o/2,w,h1-h0,o,[.38,.41,.41]);W.B(M.gl,u,(h0+h1)/2,o+.03,w-.24,h1-h0-.3,.06,FROST);for(let h=h0+2.3;h<h1-1;h+=2.3)W.B(M.met,u,h,o+.07,w,.09,.05,[.38,.41,.41])};
 {const W=wall('white');if(W){glassFoot(W,3.5);W.B(M.met,W.L/2,14.1,.16,W.L+.3,3,.32,COPPER);for(let i=0;i<9;i++)W.B(M.gl,4+i*6.4,13.4,.34,1.5,.8,.06,[.05,.06,.07]);for(const u of[1.2,13.8,28.4,49.6,W.L-1.2])bay(W,u,1.8,3.9,12.7,.75);bay(W,40.4,4.4,3.9,15.9,1.3);
  for(const u of[7.5,21.4,34.4,55])W.B(M.trim,u,8,.035,.05,8.4,.07,[.42,.42,.4]);wallText(kit,W,'МЕБЕЛЬ',21,7.6,1.15,C('#6b4a2c'))}
  for(const k of['whiteE','whiteW']){const e=wall(k);if(e){e.B(M.met,e.L/2,14.1,.16,e.L,3,.32,COPPER);e.B(M.trim,e.L/2,1.8,.05,e.L,3.9,.1,C('#5d605f'))}}}
 {const W=wall('hall');if(W){glassFoot(W,3.4);bay(W,6.4,1.9,4.2,10.8,.7);bay(W,W.L-1.1,1.6,4,11.7,.6);W.B(M.trim,W.L/2,11.9,.1,W.L+.3,.3,.3,PALE);wallText(kit,W,'КУХНИ',15.4,7.4,1,C('#6b4a2c'))}const e=wall('hallE');if(e)e.B(M.trim,e.L/2,1.8,.05,e.L,3.9,.1,C('#5d605f'))}
 {const W=wall('joint');if(W){for(let u=.4;u<W.L;u+=.62)W.B(M.met,u,6.6,.08,.16,5.6,.16,[.1,.11,.11]);showcase(kit,W,W.L/2,W.L-1,{bottom:.3,top:3.3,depth:.12})}}
 // ---- 125: a lattice of concrete before every wall
 for(const k of['tall','tallE','tallW']){const W=wall(k);if(!W)continue;const n=Math.round(W.L/2.3);for(let i=0;i<=n;i++)W.B(M.trim,Math.min(W.L-.1,Math.max(.1,i*W.L/n)),16.6,.34,.2,25.2,.68,SHELL);for(let i=1;i<=8;i++)W.B(M.trim,W.L/2,.8+i*3.52,.3,W.L+.5,.24,.6,SHELL.map(v=>v*.9))}
 // ---- the canteen: a stepped canopy of pale stone and its red board
 {const W=wall('food');if(W){W.B(M.trim,W.L/2,4.1,.8,W.L,.6,1.6,C('#cfc7b2'));W.B(M.trim,W.L/2,4.25,1.5,11,.9,1.9,C('#d8d1bd'));for(const u of[W.L/2-4.8,W.L/2+4.8])W.B(M.trim,u,1.8,2.1,.45,4,.45,C('#cfc7b2'));sign(kit,W,W.L/2,6.4,7.5,{text:'Асхана',color:RED,height:1.2});for(const u of[4,17])displayWindow(kit,W,u,4.6,{trade:'food'})}}
 // ---- 76: a dark foot, the west end in cream plaster with one tall strip of windows
 {const W=wall('o76');if(W){W.B(M.trim,W.L/2,.5,.06,W.L,1.2,.12,C('#6a635a'));W.B(M.trim,W.L/2,17.4,.25,W.L+.4,.3,.6,C('#5e4238'))}
  const e=wall('o76w');if(e){e.B(M.trim,e.L/2,8.7,.05,e.L,16.8,.1,C('#c9bd9d'));for(const h of[5.2,8.6,12])e.B(M.trim,e.L/2,h,.105,e.L,.05,.02,C('#a89c80'));e.B(M.gl,10.4,10,.12,1.5,11.6,.06,[.08,.1,.12]);for(let h=5.4;h<16;h+=1.6)e.B(M.trim,10.4,h,.16,1.6,.14,.06,PALE);e.B(M.met,4.6,1.3,.14,3,2.6,.1,[.42,.42,.4]);e.B(M.trim,e.L/2,17.2,.25,e.L+.4,.3,.6,C('#5e4238'))}}
 // ---- the shops: black club, brown awning, pale house with boards in many colours, one with green awnings
 {const W=wall('club');if(W){W.B(M.met,W.L/2,5.4,.12,W.L,2.6,.24,BLACK);sign(kit,W,W.L/2,4.4,5.5,{text:'БАР',color:RED,height:1,offset:.3,depth:.1});showcase(kit,W,10.2,4,{bottom:.4,top:3.3})}
  const l=wall('low');if(l){awning(kit,l,l.L/2,l.L+.4,2.9,1.9,C('#7d5238'));sign(kit,l,l.L/2,5.4,3.95,{text:'Самса • Лагман',color:[.03,.16,.08],height:.75,offset:.3})}
  const p=wall('shop');if(p){W0(p);sign(kit,p,3.6,5.2,4.4,{text:'Телефоны • Ремонт',color:NAVY,height:1});p.B(M.met,8.6,4.4,.18,3.6,1,.3,YELLOW);sign(kit,p,13,4.4,4.4,{text:'Бутик',color:BLACK,height:1});for(const u of[1.8,9])displayWindow(kit,p,u,2.6,{trade:'showcase'})}
  const q=wall('pale');if(q){awning(kit,q,q.L/2,q.L-.6,3.1,1.5,TEAL);sign(kit,q,q.L/2,6,4.5,{text:'КОФЕЙНЯ',color:TEAL,height:.8});for(const u of[1.9,13])displayWindow(kit,q,u,3,{trade:'food'});q.B(M.trim,q.L/2,7.2,.12,q.L+.2,.3,.3,PALE)}}
 function W0(p){p.B(M.trim,p.L/2,7.8,.12,p.L+.2,.4,.3,PALE);p.B(M.trim,p.L/2,3.7,.08,p.L,.16,.16,PALE)}
 // ---- the restaurant: a wide green band under the roof, white frames round tall windows, thin green posts
 for(const k of['joy','joyE','joyW']){const W=wall(k);if(!W)continue;W.B(M.met,W.L/2,6.9,.2,W.L+.4,1.7,.4,TEAL);W.B(M.trim,W.L/2,5.9,.24,W.L+.5,.18,.5,WALLW);for(let i=0,n=Math.round(W.L/2.4);i<=n;i++)W.B(M.trim,Math.min(W.L-.12,Math.max(.12,i*W.L/n)),2.9,.14,.24,5.8,.28,WALLW);if(k==='joy')sign(kit,W,6,6.4,6.9,{text:'РЕСТОРАН',color:TEAL,height:1.1,offset:.42,depth:.05})}
 // ---- frames with signs and lights before both crossings, their feet yellow under blue
 roadFrame(kit,at(19.5,-7),at(19.5,8.8));roadFrame(kit,at(354.4,29.5),at(354.4,44.6));
 for(const[b,n]of[[4.6,2],[-1.2,2]])plate(place(19.5,b),1,n);yellow(place(19.5,1.8),1);hungSignal(place(19.5,-4),6.4,1);
 for(const[b,n]of[[33.6,2],[40,2]])plate(place(354.4,b),-1,n);yellow(place(354.4,36.8),-1);hungSignal(place(354.4,42.6),6.4,-1);
 // ---- wires of the trolley buses on the lamp posts of both sides
 for(const[L,g]of[[SOUTHERN,1],[NORTHERN,-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,g>0?1-b:b-38]),g*N[0],g*N[1],{band:.2});
 // ---- signs, light boxes, white posts at the drive beside 76, the low wall at the car park
 for(const a of[128,196,262.6])roadSign(place(a,50.4),{kind:'parking',g:-1});roadSign(place(66.4,46.4),{kind:'bus',g:-1});roadSign(place(327,-7.6),{kind:'bus',g:1});
 lightPoster(place(118.4,-8.6,90),{word:'КОНЦЕРТ'});
 for(const b of[-19.4,-20.6,-21.8])gatePost(place(99.4,b),PALE,.16,.7);lowWall(place,105,117,-9.3,{h:.42,w:.3});
 // ---- the round basin: pale stone, still water
 {const q=place(220.4,-22.6);if(q){turned(q,[[3.1,-.1],[3.1,.5],[2.72,.5],[2.72,.3]],C('#b9b2a3'),18);turned(q,[[2.74,.3],[.02,.31]],[.05,.085,.09],18);turned(q,[[.3,.2],[.24,.8],[.5,.9],[.02,.94]],C('#a69f90'),10);q.post(0,0,3.1)}}
}
