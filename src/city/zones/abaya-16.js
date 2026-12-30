// Zone elif: Abai avenue between Gagarin avenue and Rozybakiev street, both sides, 418 m. Outlines, addresses, walks: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7083641 (8 April 2023, eastward on the southern half),
// 6330713 (12 November 2022, westward on the northern half), 6350041 (14 November 2022), 7516393 and 7187977 (the two crossings, 2023); pictures of the finished blocks of the housing quarter on pages of its sellers (2024); the satellite picture of Esri for roofs, car parks, lawns, the park.
// Written by a = metres west of Gagarin avenue along the southern half of the road and b = metres north of it: at(a, b). The southern half lies askew: its kerbs go from b = 5 and -8 in the east to 3 and -10 in the west; the northern one from 30 to 43.
// The satellite is newer than the drives: where they show the black fence of a building site, the quarter stands now. Its blocks 12 and 14 throw no long shadow: two storeys, the others nine and a mansard.
// On no picture from the ground: the walls of 143 to its yard, the yards behind the shops, the quarter along Rozybakiev. They are kept plain. The names on the boards are general words. Format: README.md here.
import {M} from './kit.js';import {C,r2,PALE,DARK,STEEL} from './republic-parts.js';import {trolley,curtain} from './opera-kit.js';
import {fence,door,board,bench,bin,kiosk,barrier,walls,awning,showcase,displayWindow,sign,streetObjects,roadPaint,roadSign,lightPoster,roadFrame,hungSignal,turned,mansard,honeyScreen,archGable,laths,towerFront,fuelCanopy,priceStele} from './street-kit.js';
const O=[-4725,2216],LEN=Math.hypot(416,39),U=[-416/LEN,39/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),disc=(a,b,r,n=14)=>Array.from({length:n},(_,i)=>at(a+Math.cos(i*Math.PI*2/n)*r,b+Math.sin(i*Math.PI*2/n)*r));
const HEAD=k=>(Math.atan2(k*N[0],-k*N[1])*180/Math.PI+360)%360,NORTH=HEAD(1),SOUTH=HEAD(-1),EAST=84.6,WEST=264.6;
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:4,lv:1,shape:0,...o});
const BRICK='#74503f',LOW={lv:2,kind:1,k:3,sd:.4,wall:'#8b8d8c',h:8.6,shape:0,roof:'#6c7274'},TALL={lv:10,kind:4,k:11,sd:.4,wall:BRICK,h:34,shape:0,roof:'#5b6466',bare:true};
const OCHRE=(o)=>({...M(13,'#c5a26c',.4),kind:4,h:42,roof:'#6d7073',...o});
export const houses=[
 // north: the ribbed office of five storeys, the grey house behind the glass hall, the tower with the arch, the long shop under red sheets, the three ochre towers and the low office behind them
 [...at(126,78),{lv:5,kind:4,k:7,sd:.5,wall:'#a1937b',h:18.6,shape:0,roof:'#6b4a36',plinth:C('#6d6455')}],
 [...at(191,88),{lv:3,kind:1,k:12,sd:.4,wall:'#a8a698',h:11.4,shape:0,roof:'#7c8a84',plinth:C('#6a6a64')}],
 [...at(256,80),{lv:14,kind:4,k:10,sd:.35,wall:'#c3b799',h:45,shape:0,roof:'#6e7274',plinth:C('#7b5a50'),bare:true}],
 [...at(340,60),{lv:2,kind:1,k:3,sd:.5,wall:'#b8a98a',h:9.3,shape:0,roof:'#8a3a31',plinth:C('#6e6455'),blind:e=>e.L>100}],
 [...at(366,85),OCHRE()],[...at(335,85),OCHRE({wall:'#c8a771'})],[...at(305,85),OCHRE({wall:'#c19d68'})],
 [...at(292,108),{lv:2,kind:4,k:8,sd:.4,wall:'#b9ae97',h:7.4,shape:1,roof:'#7a4a3d'}],
 // south: the shop of the filling station under its bent roof, the housing quarter
 [...at(246,-20),{gone:true}],[...at(246,-29),{gone:true}],
 [...at(247,-43),{lv:1,kind:1,k:5,sd:.5,wall:'#7f8f93',h:6.2,shape:0,roof:'#8b9c9d'}],
 [...at(296,-52),LOW],[...at(345,-47),LOW],[...at(321,-53),TALL],[...at(371,-57),TALL],[...at(381,-79),TALL]];
export const build=[
 // not on the map: the hall of bronze glass before 112, the low glass front and the porch of 143, the narrow stone house at the drive, the stand of the football pitch
 vol(168.6,181.6,59.4,69.2,{h:8.9,lv:2,kind:1,k:5,sd:.5,wall:'#94815c',roof:'#7f8e88'}),vol(73.2,92.4,65.4,69.3,{h:3.7,kind:1,k:5,sd:.4,wall:'#7f97a3',roof:'#8f9a9c'}),vol(143.8,155.2,64.6,69.4,{h:3.9,kind:1,k:3,sd:.4,wall:'#8d8570',roof:'#7f8c86'}),
 vol(268.3,271.3,57,66.2,{h:7,lv:2,kind:1,k:12,sd:.5,wall:'#b3a485',shape:1,roof:'#94392f'}),vol(209.6,213.4,-66.6,-42.8,{h:3.6,kind:7,k:15,sd:.6,wall:'#a9b0b2',roof:'#93a0a3'})];
export const fronts=[door(at(80,65.4),66),door(at(119,69.3),14),door(at(151,64.6),42),door(at(173.4,59.4),1),door(at(192.6,60.8),2),
 door(at(283.4,56.4),4),door(at(293.6,56.4),3),door(at(303,56.4),13),door(at(318.6,56.4),18),door(at(331.8,56.4),11),door(at(345.6,56.4),8),door(at(363,56.4),2),door(at(376.4,56.4),1),
 door(at(287,-42.2),65),door(at(303,-42.2),4),door(at(316,-42.3),0),door(at(329.4,-42.3),30),door(at(343,-39.5),1),door(at(359.6,-39),11)];

// ---------------------------------------------------------------- the ground
const mid=a=>18.5-(a-80)*.0125,kerbS=a=>-7.2-a*.0085;// the walk of the middle; the southern kerb
/** the car parks in bays at the northern kerb and before 143, the forecourt of the station with its two ways out */
const BAYS=[[193.6,222],[240.6,269],[279.6,309.4],[318.4,364.4]];
export const wide=[...BAYS.map(([a,e])=>strip(a,e,42.4,47.8)),strip(139.6,172.4,49.2,63.2),strip(133.6,139.7,42.6,62),strip(104,133.7,57.6,62),
 strip(236.8,258.6,-31,-13.8),strip(258.5,271.4,-44,-13.8),strip(259.6,276,-13.9,-9)];
const run=(a0,a1,b0,b1,s=36)=>{const n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n,f=v=>typeof v==='function'?v:()=>v,p=f(b0),q=f(b1);return Array.from({length:n},(_,i)=>{const a=a0+i*d,e=a+d;return[0,[at(a,p(a)),at(e,p(e)),at(e,q(e)),at(a,q(a))],null,true]})};
const PAVE=(...P)=>[2,strip(...P),null,true];
export const inlay=[
 // the middle: one walk instead of three, and no ditches
 ...run(71,397.6,2.4,a=>mid(a)-1.45),...run(71,397.6,a=>mid(a)+1.45,30.8),
 // the southern verge: no walk at the kerb
 ...run(71,196,-15.2,-6.6),...run(196,228,-15.4,-8),...run(236.6,258.4,-13.7,-9.4),...run(280,318,-17.8,-9.4),...run(318,345,-19.4,-9.6),
 // the northern verge and its beds
 ...run(104.6,133.4,42.6,45.7),...run(140,172.4,42.6,45.7),...run(104.6,133.4,49,57.4),...run(172.6,192.4,42.6,45.4),...run(270,271.8,42.8,47.6),...run(309.6,318.2,42.8,47.8),...run(364.8,397,42.4,45.4),...run(366,391,50.4,55.4),
 // paving from the kerb to the walls
 PAVE(66,104.4,42.6,65.2),PAVE(172.6,186.4,49,59.2),PAVE(186.4,200,54,60.4),PAVE(190,226.4,48,51.6),PAVE(237.4,271,48,55.6),PAVE(278,366,48,56.2),PAVE(346,403,-25,-10.2),PAVE(284.4,334.6,-42,-31.6),PAVE(334.8,369,-39.2,-30.4),[2,line([369.2,-30.4],[395.4,-30],[395.4,-64],[391,-60],[389.4,-58],[369.2,-38.4]),null,true],
 // seats in the middle: a round place and a bay beside the walk
 [2,disc(122.6,mid(122.6)+1.2,3.7)],PAVE(330.4,343.6,10.8,14.6),
 // the sports ground: rubber in two colours, the green pitch
 [8,strip(156,177,-67,-37.2),[56,78,96,255]],[8,strip(177,190.2,-67,-37.2),[139,121,66,255]],[8,strip(190.6,209.4,-67,-37.2),[62,112,58,255]],
 // the path round the hill of the park
 [2,disc(89,-34.6,3.6),null,true]];
const SOUTHERN=[72.6,112,161.6,205.4,249,296,350.8,392].map(a=>[a+.4,+(kerbS(a)-1.35).toFixed(1)]),NORTHERN=[[79.4,45.8],[121.6,45.6],[165.2,46.2],[209.2,48.7],[254.8,48.7],[304.6,48.7],[350.4,48.7],[383.6,45]];
const POST=[...SOUTHERN,...NORTHERN],small=(a,b,r=1.7)=>strip(a-r,a+r,b-r,b+r);
export const lamps=POST.map(([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]});
export const clear=[...POST.map(([a,b])=>small(a,b)),...[[80.4,43.4],[112.5,29.3],[144.3,43.7],[176.5,29.6],[208.3,44],[248.2,44.2],[322.5,29.4],[354.7,43.3],[386.5,28.6],[353.9,-10.7],[321.9,3.5],[289.9,-10.9],[231.3,3.6],[213.7,-10.4],[181.9,4.4],[149.7,-9.4],[118,5.4],[85.8,-8.4],[387.4,-10.6],[72.6,6.4],[388.4,28],[388.4,43.9]].map(p=>small(...p,1.3)),
 strip(66,227,43.6,68.6),strip(236.4,397,43.4,55.6),strip(70,397,9.6,26.6),strip(69,228,-17.6,-6.8),strip(235.6,403,-25.6,-9),strip(235.6,272,-46,-13),strip(282,336,-42,-30.6),strip(142.4,214.6,-68,-35.6),disc(89,-34.6,5)];

// ---------------------------------------------------------------- trees: old elms and oaks, no row is straight
const S='street',E='elm',K='oak',B='birch',KIND=[S,E,K,S,E,S,K,E,S,B];
/** trees from a0 to a1 about every step metres; rows = lines beside the street, taken by turns; some are missing, no two of one height */
const grove=(a0,a1,step,rows,h0,h1,seed,gap=.14)=>Array.from({length:Math.floor((a1-a0)/step)},(_,i)=>{if(rnd(i,seed)<gap)return null;const a=a0+(i+.5+(rnd(i,seed+1)-.5)*.8)*step,r=rows[(i*3+(rnd(i,seed+2)*2|0))%rows.length];return[a,(typeof r==='function'?r(a):r)+(rnd(i,seed+3)-.5)*1.5,h0+(h1-h0)*rnd(i,seed+4),KIND[rnd(i,seed+5)*10|0]]}).filter(Boolean);
const far=(L,P,r)=>{const o=[];for(const t of L)if([...P,...o].every(p=>Math.hypot(t[0]-p[0],t[1]-p[1])>r))o.push(t);return o};
const TREES=far([
 ...grove(73,395,4.4,[a=>mid(a)-3.2,a=>mid(a)+3,a=>mid(a)-6,a=>mid(a)+6.4],9.5,17,3),
 ...grove(76,226,6.4,[a=>kerbS(a)-2.4,a=>kerbS(a)-5.6,a=>kerbS(a)-2.8],10.5,16.5,11),...grove(282,344,7.6,[a=>kerbS(a)-2.6,a=>kerbS(a)-5.2],9.5,14.5,19,.1),...grove(238,257,6,[-12.4],8,11.5,23,0),
 ...grove(105,133,5.2,[47,55.4,51.6],9.5,14.8,29,.08),...grove(173.6,192,5.4,[44.7],11,15.6,31,0),...grove(141,171,7.4,[46.6],10.4,15,37,.1),...grove(202,227,5.6,[54.6,60.4,66.8],9,14.4,41),...grove(366,396,6.2,[43.9,52.6,44.2],11.6,16.2,43,.05)],
 [...POST,[122.6,mid(122.6)+1.2],[337,13],[183,46.4],[393.6,51.8],[72.6,6.4],[388.4,44],[127.5,-10.6],[182,-9],[353.8,9.1]],2.6);
export const trees=[...TREES,
 // the paved corner, the bays, the platform of the southern stop
 [70.4,51.8,8.2,E],[77.2,56.4,10.6,S],[84,49.6,12.4,S],[91.4,53.8,9.6,E],[99.6,50.2,13.2,S],[101.6,58.2,10.2,K],[238.8,49.2,11.8,E],[247.6,49.4,13.6,S],[262.4,49,12.6,S],[270.9,46.2,9.4,E],[288,49.6,11,S],[313.4,45.4,14.6,S],[327.4,49.4,13.8,S],[340.2,49.2,12.6,E],[358.6,49.6,14.4,S],
 [349.6,-14.2,10.2,E],[356.8,-16.4,11.8,S],[379.6,-13.2,12.6,S],[384.4,-18.4,9.4,E],[396.8,-20.6,10.8,S],
 // the park: a hill with young spruces, broad trees round it, a screen behind the walk along the sports ground
 ...[[82,-42],[85.4,-44.6],[88.8,-43],[92.6,-46.2],[96.2,-42.6],[86.6,-49],[94.6,-50.4],[101,-46.8]].map(([a,b],i)=>[a,b,3.8+rnd(i,51)*3,3]),...grove(98,138,5.2,[-26,-37,-46,-31.6],8,13.6,57,.05),...grove(143,232,6.6,[-23.4,-27.8,-31.6],8.4,13.2,61,.1),
 // conifers and bushes: under the windows of 143, the thuja between the bays, the hedge near Rozybakiev
 ...[106,110.4,113.8,119.6,122.4,127.8].map((a,i)=>[a,65.6+rnd(i,63)*1.4,2.2+rnd(i,64)*1.6,3]),[136.8,65.8,4.6,3],[158.6,66.4,5.2,3],[161.4,65.9,4.1,3],[316.4,46.2,4.4,3],
 ...Array.from({length:15},(_,i)=>[367+i*1.65+rnd(i,71)*.8,rnd(i,72)<.5?51.4:54.2,1.2+rnd(i,73)*1.1,4]),...Array.from({length:9},(_,i)=>[106+i*2.9+rnd(i,75),63.6+rnd(i,76)*.8,1+rnd(i,77)*.6,4])].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);
/** clipped hedges with gaps along the northern edge of the middle, wire round the sports ground */
export const fences=[...[[76,92],[98,131],[139,176],[205,238],[246,279],[288,322],[329,371]].map(([a,e])=>fence(line([a,28.4],[e,28.4]),2,.8)),
 fence(line([143,-36.6],[166,-36.6],[190.4,-36.6],[214,-36.6]),0,3),fence(line([143,-36.6],[143,-68]),0,3),fence(line([190.4,-37],[190.4,-67]),0,3),fence(line([214,-36.6],[214,-68]),0,3)];

// ---------------------------------------------------------------- things
export const things=[bench(at(120.2,22.2),SOUTH),bench(at(125.2,22),SOUTH,'bench_cast'),bin(at(118.8,20.6),SOUTH),bench(at(332.6,11.7),NORTH,'bench_cast'),bench(at(341.2,11.8),NORTH,'bench_cast'),bench(at(326,12.6),NORTH),bin(at(343,14),NORTH,'bin_stone'),bench(at(214,mid(214)+2.2),SOUTH),bin(at(216.2,mid(214)+2.1),SOUTH),
 [...at(97.4,45.6),SOUTH,'stop'],kiosk(at(62.8,58.6),SOUTH),bin(at(101.6,47),SOUTH),[...at(68.4,62.6),SOUTH,'rack'],[...at(178.4,55.6),SOUTH,'terrace'],[...at(188.6,56.8),SOUTH,'terrace'],[...at(194.6,56.6),SOUTH,'terrace'],bench(at(258.8,51.4),SOUTH,'bench_slab'),bin(at(275.4,50),SOUTH,'bin_stone'),bin(at(334,51),SOUTH),[...at(353.6,50.8),SOUTH,'cabinet_wide'],barrier(at(271.4,54.8),NORTH),
 [...at(361.8,-20.2),NORTH,'rack'],[...at(364.4,-20.2),NORTH,'rack'],bench(at(353,-21.6),NORTH),bin(at(355.4,-21.6),NORTH),[...at(289.6,-20.6),NORTH,'cabinet'],
 [...at(162,-44),NORTH,'slide'],[...at(181.6,-43),NORTH,'swing'],[...at(170.6,-48.6),NORTH,'carousel'],[...at(184.4,-51),EAST,'seesaw'],[...at(173,-41.4),EAST,'arch'],bench(at(146.4,-43),EAST),bench(at(146.4,-50),EAST),bin(at(146.2,-46.6),EAST)];
export const boards=[board(at(393.6,51.8),EAST,4,2),board(at(306,-13.6),WEST,2,1),board(at(66.6,-13),WEST,6,2)];
const slant=(a,b,t,k)=>{const j=t+Math.sin(a*7.3+b)*.05,c=Math.cos(j)*k,s=Math.sin(j);return[...at(a,b),c*N[0]+s*U[0],c*N[1]+s*U[1]].map(v=>+v.toFixed(3))};
export const cars=[
 ...[196,199.2,205.6,212.4,215.6,218.8, 243.4,250.2,259.4,265.8, 282.4,285.6,292,295.2,298.4,301.6,307.6, 321.2,324.4,331,334.2,337.4,343.8,347,356,362].map(a=>slant(a,45.2,.42,1)),
 // two rows before 143
 ...[142.4,145.2,148,153.6,156.4,162,164.8,167.6].map(a=>slant(a,51.7,0,-1)),...[141.6,144.4,147.2,155.8,158.6,161.4,167].map(a=>slant(a,60.6,0,1)),
 // beside the filling station and on the drive of the quarter
 ...[[262,-24.6],[262.2,-34],[268.6,-22],[268.8,-25],[268.6,-28],[266.8,-33.6]].map(p=>slant(...p,.2,1)),...[[289.6,-33],[295.6,-33.1]].map(([a,b])=>[...at(a,b),U[0],U[1]].map(v=>+v.toFixed(3)))];
const ink=roadPaint(at),solid=(a0,a1,b0,b1)=>{const o=[],n=Math.ceil((a1-a0)/20),f=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];for(let i=0;i<n;i++)o.push(ink.line(f(i),f(i+1),.16));return o};
export const marks=[...[[88,-2.4,4.8,1.3,.36],[131,1.8,6,1.1,.32],[168,-5.4,3.4,2,.38],[214,-1.2,5.2,1.2,.3],[262,-6.8,7,1,.4],[318,-3.4,3.2,2.2,.32],[356,1,6.2,1.2,.36],[96,34.6,4.2,1.7,.34],[148,40.2,6.6,1,.4],[190,32.4,3.6,2.1,.3],[246,37.8,5.4,1.2,.36],[304,33.2,4.2,1.5,.32],[352,39,6.4,1,.38]].flatMap(p=>ink.patch(...p)),
 ...[[[118,-7.4],[118.8,-3.6],[118.2,.4],[119,3.8]],[[232,31.4],[238.6,32],[245,31.5],[251.4,32.2]],[[291,31],[291.6,35],[291,39],[291.8,42]],[[338,2.4],[338.7,-1.6],[338,-5.4],[338.9,-9]]].flatMap(ink.crack),
 ...solid(82,222,-4.6,-5.9),...solid(282,352,-6.2,-6.8),...solid(104,190,39.8,39.8),...solid(278,374,39.7,39.4)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={ribs:onWall([126,78],[178.56,69.32],[74.36,69.24]),ribsE:onWall([126,78],[74.36,69.24],[74.38,86.72]),hall:onWall([175,64],[181.6,59.4],[168.6,59.4]),hallE:onWall([175,64],[168.6,59.4],[168.6,69.2]),hallW:onWall([175,64],[181.6,69.2],[181.6,59.4]),grey:onWall([191,88],[199.54,60.84],[184.54,60.74]),
 arch:onWall([256,80],[268.05,55.96],[245.41,55.8]),bay:onWall([256,80],[259.95,55],[252.78,54.93]),archE:onWall([256,80],[245.41,55.8],[244.97,113.56]),archW:onWall([256,80],[267.6,113.72],[268.05,55.96]),shop:onWall([340,60],[390.39,56.39],[279,56.44]),shopE:onWall([340,60],[279,56.44],[279.03,70.55]),shopW:onWall([340,60],[390.4,70.25],[390.39,56.39]),
 t157:onWall([366,85],[374.44,73.82],[357.74,73.66]),t155:onWall([335,85],[343.49,72.93],[326.72,72.91]),t153:onWall([305,85],[313.16,72.35],[296.44,72.34]),t157e:onWall([366,85],[352.2,78.12],[352.14,91.07]),t155e:onWall([335,85],[321.28,77.43],[321.23,90.78]),t153e:onWall([305,85],[290.95,76.84],[290.95,90.2]),
 q12:onWall([296,-52],[283.93,-42.18],[307.63,-42.22]),q13:onWall([321,-53],[307.63,-42.22],[334.97,-42.37]),q14:onWall([345,-47],[334.72,-39.73],[368.52,-38.72]),q15:onWall([371,-57],[368.52,-38.72],[388.84,-58.31]),q16:onWall([381,-79],[388.84,-58.31],[388.85,-91.65]),
 q13e:onWall([321,-53],[307.58,-61.46],[307.63,-42.22]),q13w:onWall([321,-53],[334.97,-42.37],[334.88,-55.89]),q15e:onWall([371,-57],[352.26,-55.36],[368.52,-38.72]),fuel:onWall([247,-43],[237.15,-32.26],[254.84,-31.4])};
const BRONZE=[.3,.2,.085],MARBLE=C('#dcd9d0'),GRANITE=C('#8f6a5e'),STONE=C('#c2b394'),RIB=C('#a99a80'),REDTIN=C('#93372e'),CROWN=C('#74463a'),RED=[.4,.03,.025],BLACK=[.03,.031,.034],GREEN=[.03,.16,.08],ORANGE=C('#d9772b'),NAVY=[.02,.045,.17],BLUE=C('#1f63c0'),YELLOW=C('#e0a81c'),WALLW=[.68,.67,.63],SLATE=C('#3d4144');
/** blue plates with an arrow for every lane, hung in a frame over the road; g: the side of u they are read from */
function plate(q,g,n,h=7.55){if(!q)return;const w=n*.95+.1,r=-g,f=(P,c)=>q.Q(q.S.met,P.map(([a,b])=>[g*.52,a*r,h+b]),[g,0],c);q.B(q.S.met,g*.46,0,h,.07,1.25,w,BLUE,true);
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.95;f([[x-.06,-.45],[x+.06,-.45],[x+.06,.18],[x-.06,.18]],WALLW);f([[x-.2,.16],[x+.2,.16],[x,.48],[x,.48]],WALLW)}}
function yellow(q,g,h=7.55){if(!q)return;const f=(r,o,c)=>q.Q(q.S.met,[[g*o,-r,h],[g*o,0,h-r],[g*o,r,h],[g*o,0,h+r]],[g,0],c);q.B(q.S.met,g*.46,0,h,.06,1.1,1.1,[.5,.5,.48],true);f(.5,.52,WALLW);f(.38,.54,YELLOW)}
export function draw(kit){
 const{S:T}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 143: deep concrete fins under a heavy cornice, two stair wells behind a lattice of concrete that stand over the roof
 {const W=wall('ribs');if(W){const wells=[25.8,82.6],n=34;for(let i=0;i<=n;i++){const u=.2+(W.L-.4)*i/n;if(wells.some(w=>Math.abs(u-w)<2.9))continue;W.B(T.trim,u,10.9,.5,.24,13.4,1,RIB.map(v=>v*(.92+.16*rnd(i,81))));W.B(T.trim,u,17.4,.8,.24,.9,1.6,RIB)}
   W.B(T.trim,W.L/2,18.2,.85,W.L+.6,.9,1.7,C('#a89b84'));W.B(T.trim,W.L/2,4.1,.3,W.L,.45,.6,C('#8f836d'));
   for(const u of wells){W.B(T.trim,u,10.2,.45,5,20.2,.9,C('#6f6551'));for(const g of[-1,1])W.B(T.trim,u+g*2.6,10.3,.62,.36,20.6,1.24,RIB);W.B(T.trim,u,20.3,.62,5.6,.7,1.24,C('#a89b84'));honeyScreen(kit,W,u,4.6,19.7,{w:4.9,r:.62,depth:1.12,color:C('#b3a588'),deep:false})}
   for(const[u,w,t]of[[36,5,'office'],[68,4.4,'books'],[74.6,4.4,'showcase']])displayWindow(kit,W,u,w,{trade:t});sign(kit,W,59.4,5.4,3.65,{text:'СТОМАТОЛОГИЯ',color:BLUE,height:.75})}
  const e=wall('ribsE');if(e){e.B(T.trim,e.L/2,18.2,.4,e.L+.6,.9,.8,C('#a89b84'));for(const u of[.3,e.L-.3])e.B(T.trim,u,9,.3,.6,18,.6,RIB)}}
 // ---- the hall of bronze glass under a wide flat roof, the grey house behind it
 for(const k of['hall','hallE','hallW']){const W=wall(k);if(!W)continue;curtain(kit,W,W.L/2,4.75,W.L-.3,7.9,Math.round(W.L/1.9),2,BRONZE,[.16,.12,.07]);W.B(T.trim,W.L/2,9,.8,W.L+3,.75,1.7,C('#b6ad98'))}
 {const W=wall('grey');if(W){awning(kit,W,W.L/2,W.L-1,3.2,2.2,C('#b9b3a3'));sign(kit,W,W.L/2,6.2,4.5,{text:'Дастарқан',color:GREEN,height:.9})}}
 // ---- 151: a bay of bronze glass between white piers under a round arch, a portico of red granite on both sides of it, a brown attic
 {const W=wall('arch');if(W){W.B(T.trim,W.L/2,4.2,.06,W.L,9.4,.12,GRANITE);W.B(T.trim,W.L/2,42.9,.08,W.L+.1,4,.16,CROWN);for(const[a,b]of[[.2,6.3],[17.1,22.5]]){W.B(T.trim,(a+b)/2,9.6,1.8,b-a+.5,1.5,3.6,C('#a37d70'));W.B(T.trim,(a+b)/2,10.5,1.85,b-a+.9,.35,4,C('#b08a7c'));W.B(T.gl,(a+b)/2,4.4,.16,b-a-.8,7,.06,[.05,.06,.065]);for(const t of[0,.5,1])W.B(T.trim,a+.45+(b-a-.9)*t,4.1,3,.9,9.4,.9,GRANITE)}}
  const G=wall('bay');if(G){curtain(kit,G,G.L/2,25,G.L-.1,40,5,13,BRONZE,[.17,.13,.08]);for(const g of[-1,1])G.B(T.trim,G.L/2+g*(G.L/2+.8),22.4,.1,1.6,46.4,1.9,MARBLE);archGable(kit,G,G.L/2,45.4,G.L+3.2,4.6,{o:.55,d:1.3,color:BRONZE,stone:MARBLE,rim:1.2});awning(kit,G,G.L/2,G.L,3.9,2.4,STEEL);showcase(kit,G,G.L/2,G.L-1,{bottom:.2,top:3.5,depth:.14})}
  for(const k of['archE','archW']){const e=wall(k);if(e){e.B(T.trim,e.L/2,42.9,.1,e.L,4,.2,CROWN);e.B(T.trim,e.L/2,4.2,.06,e.L,9.4,.12,C('#a58d7f'));for(let i=0;i<9;i++)e.B(T.gl,3.4+i*6.3,43,.22,2.2,1.5,.05,[.05,.06,.07]);for(let i=0;i<8;i++)e.B(T.gl,4.6+i*6.9,2.6,.14,4,3,.06,[.05,.06,.07])}}
  for(const a of[246,248.3,250.5,262.2,264.8,267.4]){const q=place(a,52.9);if(q)q.post(0,0,.55)}}
 // ---- 157A: courses of pale stone, windows cut slantwise in pairs, laths under a steep eave of red sheets; dark boards over the shops
 {const W=wall('shop');if(W){mansard(kit,W,{eave:6.95,top:9.45,out:1.5,run:.12,color:REDTIN});
   for(const h of[4.75,5.2,5.65])W.B(T.trim,W.L/2,h,.02,W.L,.04,.06,C('#8f8168'));for(let i=0;i<92;i++)W.B(T.trim,.6+i*1.2,6.45,.1,.5,.85,.2,STONE.map(v=>v*(.6+.12*rnd(i,83))));
   const N3=[W.nx,0,W.nz],PANE=[.3,.25,.7,.25,.7,.75,.3,.75],cut=(u,g)=>{const p=(e,h,o)=>W.at(u+g*e,h,o),w=1.35,q=(m,a,o,c)=>{const P=[p(.1-a,4.55-a,o),p(w+a,4.55-a,o),p(w+a,5.1+a*.5,o),p(.1-a,5.95+a,o)];g>0?m.quad(...P,N3,m===T.gl?PANE:null,c):m.quad(P[1],P[0],P[3],P[2],N3,m===T.gl?PANE:null,c)};q(T.trim,.1,.05,PALE);q(T.gl,0,.08,[.1,.13,.16])};
   for(let u=22,i=0;u<88;u+=5.3+rnd(i,85)*.9,i++)if(i!==5){cut(u,1);cut(u,-1)}for(let u=92,i=0;u<110;u+=3.1,i++){W.B(T.trim,u,5.2,.04,1.6,1.05,.08,PALE);W.B(T.gl,u,5.2,.09,1.4,.85,.04,[.07,.09,.11])}
   W.B(T.trim,9,5.35,.03,15.4,1.75,.06,DARK);W.B(T.gl,9,5.35,.08,15,1.5,.06,[.07,.085,.09]);for(const u of[1.5,5.2,9,12.8,16.5])W.B(T.trim,u,5.35,.12,.24,1.8,.2,STONE);laths(kit,W,9,17,{bottom:.2,top:4.2,step:.42,color:C('#4d5148')});
   W.B(T.met,W.L/2,3.92,.2,W.L-19,.85,.36,C('#34302e'));
   for(const[u,w,t]of[[39,5.6,'salon'],[51.4,5.4,'clothes'],[65.2,5,'clinic'],[77.4,5,'showcase'],[82.8,4.6,'showcase'],[102,4.2,'food']])displayWindow(kit,W,u,w,{trade:t});
   for(const[u,w,t,c]of[[27.4,9,'РЕСТОРАН',RED],[14.6,5.6,'Чайхана',BLACK],[45,6,'КИІМ • ОДЕЖДА',NAVY],[58.6,6.4,'СҰЛУЛЫҚ • КРАСОТА',GREEN],[71.8,6.2,'Тіс емханасы',C('#5c1f22')],[87.4,5.4,'САЛОН КРАСОТЫ',BLACK],[96.8,6.2,'ДОНЕР',ORANGE],[107,6,'ДӘРІХАНА • АПТЕКА',GREEN]])sign(kit,W,u,w,3.95,{text:t,color:c,height:.95,offset:.34});
   for(const u of[23,25.8,29,31.8])W.B(T.trim,u,1.7,.3,.5,3.6,.5,RED);for(let u=74.4;u<86;u+=2.7)W.B(T.trim,u,1.75,.32,.42,3.6,.4,WALLW)}
  for(const k of['shopE','shopW']){const e=wall(k);if(e){mansard(kit,e,{eave:6.95,top:9.45,out:1.5,run:.12,color:REDTIN,ends:[0,1]});e.B(T.trim,e.L/2,6.45,.1,e.L,.8,.2,C('#8f8168'))}}}
 // ---- the three towers: columns of glazed loggias in pale frames, the upper storeys and the stair wells in brown
 for(const k of['t157','t155','t153']){const W=wall(k);if(!W)continue;towerFront(kit,W,{lv:13,h:42,from:2,balconies:[[3.1,3.2],[13.6,3.2]],tone:C('#d6cfbd')});W.B(T.trim,W.L/2,39.8,.1,W.L+.2,4.8,.2,CROWN);W.B(T.trim,W.L/2,42.4,.2,W.L+.7,.5,.6,C('#8d7a68'));for(const u of[5.6,11.1])W.B(T.trim,u,20,.12,.5,39,.24,C('#d3b987'));for(const u of[3.1,8.4,13.6])W.B(T.gl,u,39.6,.22,2,1.4,.05,[.05,.06,.07]);
  const e=wall(k+'e');if(e){e.B(T.trim,2.1,21,.12,4.2,42,.24,CROWN);e.B(T.trim,e.L/2,39.8,.1,e.L,4.8,.2,CROWN);for(let h=4;h<38;h+=3.15)e.B(T.gl,2.1,h,.26,1.3,1.5,.05,[.06,.07,.08])}}
 // ---- the quarter: white piers and belts before brown brick and dark glass, two storeys of shops at the foot, a dark mansard
 const foot=(W,h)=>{const n=Math.max(2,Math.round(W.L/4.4)),d=W.L/n;for(let i=0;i<n;i++){showcase(kit,W,(i+.5)*d,d-.7,{bottom:.35,top:3.5,depth:.14});showcase(kit,W,(i+.5)*d,d-.7,{bottom:4.5,top:7.2,depth:.14})}for(let i=0;i<=n;i++)W.B(T.trim,Math.min(W.L-.3,Math.max(.3,i*d)),h/2-.2,.3,.6,h+.4,.6,MARBLE);W.B(T.trim,W.L/2,4,.18,W.L,.55,.36,C('#4a4d4f'));W.B(T.trim,W.L/2,h-.35,.4,W.L+.4,.8,.8,MARBLE)};
 for(const k of['q12','q14']){const W=wall(k);if(W)foot(W,8.6)}
 for(const k of['q13','q15','q16','q13e','q13w','q15e']){const W=wall(k);if(!W)continue;if(k.length<4)foot(W,8.2);const n=Math.max(3,Math.round(W.L/3.6)),d=W.L/n;for(let i=0;i<=n;i++)W.B(T.trim,Math.min(W.L-.28,Math.max(.28,i*d)),19.7,.2,.56,23,.4,MARBLE);for(const h of[17.6,24.2,30.7])W.B(T.trim,W.L/2,h,.16,W.L+.1,.42,.32,MARBLE);
  W.B(T.met,W.L/2,32.4,.12,W.L+.1,3.1,.24,SLATE);for(let i=0;i<n;i++)W.B(T.gl,(i+.5)*d,32.3,.27,d-1.2,1.9,.05,[.07,.09,.11]);W.B(T.met,W.L/2,34.05,.25,W.L+.5,.3,.7,C('#565b5e'));if(W.L>25)for(const g of[.26,.74])W.B(T.gl,(Math.floor(n*g)+.5)*d,19.6,.3,d-.6,22,.5,[.1,.14,.17])}
 // ---- the filling station: a pale roof on posts that spread like a V, pumps between them, the blue column of prices at the way out
 {const q=fuelCanopy(place(246,-21.6),{l:19,w:17.6,h:5.3,deep:.7,edge:C('#c9ccc9'),line:C('#8f9698'),pumps:[-4.6,0,4.6]});if(q){for(const u of[-7,7])for(const v of[-4.6,4.6]){for(const g of[-1,1])q.rod(T.met,[u,v,-.1],[u+g*1.7,v,5.4],.17,WALLW);q.B(T.trim,u,v,.2,.9,.5,.9,C('#b5b3aa'));q.post(u,v,.5)}}
  priceStele(place(257.6,-12),{h:8,w:1.8,color:C('#1d5fc4'),rows:5});const W=wall('fuel');if(W){showcase(kit,W,W.L/2,W.L-1.4,{bottom:.3,top:3.6,depth:.16});sign(kit,W,W.L/2,6,4.4,{text:'Мини-маркет',color:BLUE,height:.9})}}
 // ---- the arbour of the park, the tub in the bay of the middle walk
 {const q=place(89,-34.6);if(q){for(let i=0;i<6;i++){const a=i*Math.PI/3,u=Math.cos(a)*2.3,v=Math.sin(a)*2.3;q.rod(T.trim,[u,v,-.1],[u,v,2.6],.08,C('#6d4c35'));q.post(u,v,.12)}turned(q,[[3,2.5],[3,2.62],[.1,4.1]],C('#3f3d3c'),6);turned(q,[[2.9,2.5],[.05,2.55]],C('#6d4c35'),6)}
  const p=place(337,13);if(p){turned(p,[[1.15,-.1],[1.25,.62],[1.02,.62],[1,.45],[.02,.5]],C('#9c968a'),12);p.post(0,0,1.25)}}
 // ---- frames with signs and lights before both crossings, their feet yellow under blue
 roadFrame(kit,at(72.6,-9.4),at(72.6,6.4));roadFrame(kit,at(388.4,28),at(388.4,43.9));
 for(const[b,n]of[[2.6,2],[-2.6,2]])plate(place(72.6,b),1,n);yellow(place(72.6,0),1);hungSignal(place(72.6,-5.8),6.4,1);
 for(const[b,n]of[[32.4,2],[38.8,2]])plate(place(388.4,b),-1,n);yellow(place(388.4,35.6),-1);hungSignal(place(388.4,41.6),6.4,-1);
 // ---- wires of the trolley buses on the lamp posts of both sides
 for(const[L,g]of[[SOUTHERN,1],[NORTHERN,-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,g>0?.2-a*.0085-b:b-38]),g*N[0],g*N[1],{band:.2});
 // ---- signs and light boxes
 for(const a of[191.8,238.6,317])roadSign(place(a,48.9),{kind:'parking',g:-1});roadSign(place(102.6,45.4),{kind:'bus',g:-1});roadSign(place(226,-10.4),{kind:'bus',g:1});
 lightPoster(place(137.2,65.4,90),{word:'КОНЦЕРТ'});lightPoster(place(127.5,-10.6),{word:'КОНЦЕРТ',color:ORANGE});lightPoster(place(182.6,46.6),{color:C('#1c93b5')});
}
