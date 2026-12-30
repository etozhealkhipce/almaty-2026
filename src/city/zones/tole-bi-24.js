// Zone sayran: Tole bi between Surikov lane and Utegen Batyr street (515 m), both sides: 279/1 to 279Д, two filling stations, the rows of small shops, the western end of the lake promenade, the coach station 294.
// Outlines, addresses, stops, crossings: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 5970345 of 23 August 2022, 6349993 of 14 November 2022 and 7187977 of 1 May 2023 (all three ride west on the northern half);
// the coach station: news pictures of August 2025; what changed since then off the satellite picture taken after the lake front was renewed: the cafe at a = 47…80 is gone, its lot is empty behind a fence; the promenade turns south at a square.
// Written by a = metres west along the chord from (-7381, 1291) and b = metres north of it: at(a, b).
// On no street photograph, therefore kept plain: the yards behind the first line, the west and the south side of the coach station, the car park before it, the fence of the empty lot.
import {C,r2,STEEL,DARK} from './republic-parts.js';
import {HALL} from './kit.js';
import {door,fence,board,nine,streetLamp,walls,showcase,sign,shopSigns,awning,wallText,deadTrack,streetObjects,roadPaint,turnSign,crossingArm,laneMast,castFence,treeStakes,tinParapet,fuelCanopy,priceStele,frame,pen} from './street-kit.js';
const A=[-7381,1291],L0=Math.hypot(489,161),U=[-489/L0,161/L0],N=[-161/L0,-489/L0];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>line([a0,b0],[a1,b0],[a1,b1],[a0,b1]);
/** b by a along a broken line */
const mix=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const p=K[i],q=K[i+1],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
// kerbs read every 10 m off the tiles: a, northern half (north, south), southern half (north, south)
const T=[[8,7.6,-2.1,-15.4,-22.9],[20,8.1,-1.8,-14.6,-22.4],[40,9.3,-.8,-13.8,-21.3],[60,10.8,.8,-12.5,-19.8],[80,12,2,-11.3,-18.5],[100,13.3,3.3,-9.8,-17.4],[120,14.6,4.6,-9,-16.5],[140,15.5,5.5,-7.8,-15],[170,17,7,-5.8,-13.8],[190,18.3,8.3,-5,-12.3],[210,19.5,9.5,-4.1,-11.5],[230,20.8,10.5,-2.9,-10.6],
 [260,21.8,11.5,-1.8,-9.2],[280,22.5,12.5,-1,-8.5],[300,23.3,13.3,.2,-7.7],[320,24.3,14.3,1,-6.6],[340,25,15,1.8,-6],[360,25.6,15.7,2.1,-5.4],[380,26,16.1,2.8,-5],[400,26.8,16.8,3.3,-4.3],[420,27.3,17.2,4,-3.5],[440,27.9,18,4.7,-3],[460,28.7,18.8,5.1,-2.5],[480,29.1,19.3,5.8,-1.6],[500,29.8,19.8,6.5,-.9]];
const [KN,MN,MS,KS]=[1,2,3,4].map(k=>mix(T.map(t=>[t[0],t[k]]))),MID=a=>(MS(a)+MN(a))/2;
/** the piece before ends on a line across the street that is turned by 4.7 degrees against this one */
const seam=b=>9.7-.081*b;
/** the old iron fence between the pavement and the lake */
const RAIL=[[12.7,-29.6],[160.3,-20.1],[181.6,-18.9]],FL=mix(RAIL);
// the promenade off the satellite picture: the edge of the lawn, the quarter circle of the square round Q, the edge over the water east and south of it
const Q=[209,-13],arc=(r,f0,f1,n)=>Array.from({length:n+1},(_,i)=>{const f=(f0+(f1-f0)*i/n)*Math.PI/180;return[Q[0]-Math.cos(f)*r,Q[1]-Math.sin(f)*r]});
const PN=[[15.4,-63.6],[36.7,-61.2],[70,-56.7],[103,-49.3],[130,-40],[156.7,-28.3],[173.3,-23.3],[182.7,-19.6]];
const PE=[[17.2,-85.6],[36.7,-86.4],[70,-78.3],[103,-70],[130,-61.7],[143,-55]],PC=arc(56,37,74,5),PS=[[195,-80],[193,-100],[192.5,-120],[194,-140],[198,-156],[203,-170]];
const PW=[[218.5,-170],[215,-156],[211,-140],[209.3,-120],[210,-100],[210,-16.4]];

// ---------------------------------------------------------------- houses
const blind=(wall,h,roof,o)=>({lv:1,kind:1,k:15,sd:.2,wall,h,shape:0,roof,...o}),gone=(a,b,o)=>[...at(a,b),{gone:true,...o}];
const WOOD='#4a3a30',SAND='#cdb47c',TERM='#c9b58c';
export const houses=[
 // 279/1: boards of sand colour, the restaurant with its red board
 [...at(20,25),blind(SAND,6,'#93a1a3')],
 // the cafe is torn down but for its western end, dark wood under grey tiles
 gone(65,26),gone(49.5,25),gone(70,46),gone(50,40),gone(86,35),[...at(97,29),blind(WOOD,4.4,'#6f7274',{shape:2})],
 // 279Б with the chemist's, 279Б/1 of pale slabs, the low beige house behind the poplar, 279В
 [...at(217,38.5),blind('#c9c3b5',7.6,'#9aa5a7',{lv:2})],[...at(240,40.5),blind('#cbc6b9',8.4,'#55585a',{lv:2})],[...at(266,44),blind('#bfb299',3.9,'#7f959c')],[...at(285,41.8),blind('#8f8477',4.2,'#8c9a9c')],
 // 279Д is rounded towards the street, the canopies of the filling stations stand on posts: built again below
 gone(305.5,46),gone(336,46,{pass:true}),[...at(335,64),blind('#c9b795',4.6,'#a9aca4')],
 gone(459,-49,{pass:true}),[...at(459,-67),{lv:2,kind:4,k:10,sd:.4,wall:'#c4bba8',h:7.2,shape:0,roof:'#7f8480'}],
 // the rows of shops, the market behind them
 [...at(377,37),blind(WOOD,3.7,'#7c7f7c')],[...at(415,39),blind('#54443a',3.9,'#8b9798')],[...at(402,48.5),blind('#8d7d69',6.6,'#93a3a5',{lv:2})],[...at(418.3,45.6),blind('#7c6d5e',4.4,'#77736c')],
 [...at(469,50),blind('#776e61',3.7,'#8ea0a2')],[...at(462,81),HALL(5.6,'#a9a294',{roof:'#8fa1a4'})],[...at(493,84),HALL(6,'#b0a898',{roof:'#93a4a6'})],[...at(471,95.8),HALL(4.8,'#a49c8d',{roof:'#8b9a98'})],[...at(441,91),HALL(4.8,'#9f9585',{roof:'#6d5f55'})],[...at(475,101.6),HALL(5,'#a39a8a',{roof:'#8c9b9d'})],[...at(452,62),HALL(4.8,'#b3ab9b',{roof:'#c9cbc8'})],
 // the house with the red roof at the corner of the cross street
 [...at(146,48),{lv:2,kind:5,k:13,sd:.4,wall:'#b9ab98',h:6.6,shape:1,roof:'#8a4338'}],
 // 11, 12 and 13 of the first micro-district behind the line: nine storeys of grey and beige panels
 [...at(190,100),nine({wall:'#b7ad9a',sd:.72})],[...at(260,105),nine({wall:'#b0a591',sd:.66})],[...at(329,108),nine({wall:'#b9ae99',sd:.78})],
 // the coach station is one hall under one roof: its parts on the map go
 ...[[313,-147],[326,-147],[338,-146],[376,-145],[413,-144],[426,-144],[439,-143],[376,-121],[300,-147]].flatMap(([a,b])=>[gone(a,b),gone(a,b,{pass:true})])
];
const ROUND=[[298.4,50.1],[298.6,41.6],[301,38.9],[305.6,37.7],[310.2,38.9],[312.7,41.6],[312.4,50.5]];
const STATION=frame(at(305.6,-129),at(445.6,-124.3),38.3),flat=P=>P.flat();
export const build=[
 {ring:flat(box(82.6,91.2,20.6,34.2)),...blind(WOOD,4.4,'#74787a',{shape:2})},
 {ring:flat(line(...ROUND)),...blind('#cfcdc6',7.4,'#8d8a80',{lv:2})},
 {ring:flat(box(329.4,341.6,50.6,58.4)),...blind('#c9b795',4.6,'#a9aca4')},
 {ring:flat(box(450.2,469.4,-60.8,-53.8)),...blind('#c2b7a2',4.4,'#8f9490')},
 {ring:flat(box(494.4,502.2,44,52.4)),...blind('#6e5f4f',3.9,'#80827d')},
 {ring:[[-70,19.15],[70,19.15],[70,-19.15],[-70,-19.15]].flatMap(p=>r2(STATION.at(...p))),kind:4,lv:3,h:10.6,k:10,sd:.5,wall:TERM,shape:0,roof:'#77756c',balconies:false,far:{k:4,lv:3,h:15,wall:'#6d6a62'}}];
/** a point in the house, the left and the right end of the wall as seen from the street */
const w=(a,b,a1,b1,a0,b0)=>[...at(a,b),...at(a1,b1),...at(a0,b0)];
const WALL={r1:w(20,25,17.4,19.8,6,18.9),r2:w(20,25,28.9,18.5,17.6,17.6),r3:w(20,25,34.4,20.1,28.8,19.6),m1:w(97,29,102.3,22.9,92.6,22.5),m2:w(87,29,91.2,20.6,82.6,20.6),
 b:w(217,38.5,223.9,34.2,210.2,34.1),be:w(217,38.5,210.2,34.1,210.2,42.9),b1:w(240,40.5,255.1,36.9,225.5,34.8),b1e:w(240,40.5,225.5,34.8,224.8,44.3),b1w:w(240,40.5,254.5,46.4,255.1,36.9),l:w(266,44,271.8,37.3,261.1,36.7),v:w(285,41.8,293.3,37.6,278.1,36.5),
 ...Object.fromEntries([1,2,3,4].map(i=>['d'+i,w(305.5,46,...ROUND[i+1],...ROUND[i])])),
 s:w(377,37,384.1,34.8,370.6,34.4),n:w(415,39,437,36.9,391.7,35.9),n2:w(402,48.5,410.5,45.1,393.7,44.2),k:w(469,50,493.9,46.3,444.6,45.8),c:w(498,48,502.2,44,494.4,44),ce:w(498,48,502.2,52.4,502.2,44),
 t11:w(190,100,199.3,84.3,185.6,83.4),t12:w(260,105,268.4,88.7,254.7,87.7),t13:w(329,108,337,92.4,323.3,91.3)};
/** a point on a wall, u metres from its left end */
const on=(n,u)=>{const[,,ax,az,bx,bz]=WALL[n],l=Math.hypot(bx-ax,bz-az);return r2([ax+(bx-ax)*u/l,az+(bz-az)*u/l])};
const DOORS=[['r1',9,1],['r2',3,2],['m2',4.3,1],['b',3.6,4],['b1',3.4,17],['b1',10.6,19],['b1',17.8,4],['b1',25.4,24],['v',4,3],['v',11.2,3],['d2',2.35,3],['s',3.4,0],['s',10,49],
 ['n',4.2,8],['n',11.4,24],['n',18.6,30],['n',26,2],['n',33.4,1],['n',41,3],['k',5,43],['k',11.6,24],['k',18.4,0],['k',25,26],['k',32,17],['k',38.4,35],['k',45,24],['c',3.9,0]];
export const fronts=DOORS.map(([n,u,t])=>door(on(n,u),t));

// ---------------------------------------------------------------- the ground
const steps=(a0,a1,d=13)=>{const n=Math.max(1,Math.round((a1-a0)/d));return Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n)};
const band=(a0,a1,f,g,s)=>{const K=steps(a0,a1),p=(a,h)=>{const b=h(a);return at(s&&a===a0?seam(b):a,b)};return[...K.map(a=>p(a,f)),...K.slice().reverse().map(a=>p(a,g))]};
// the median is open lawn with the dead tracks as far as a = 423, plain paving beyond; gaps for turning at 104…124 and 284…296
const RUN=[[10,104],[124,186.4],[193,284],[296,344.2],[346.8,367.4],[370,423]],TRACK=s=>a=>MID(a)+(s?-1.85:1.85),lawnS=a=>MS(a)+.12,lawnN=a=>MN(a)-.12;
export const wide=[
 // the bay of the southern stop, the car park and the yard of the coaches, the forecourts of the two filling stations, the car park between the shops
 line([376,-4],[428,-3],[425,-11.2],[416,-12.6],[388,-12.8],[380,-10.6]),line([342,-25.2],[396.5,-25.2],[396.5,-108],[342,-108]),box(431,482.5,-82,-27),box(315.6,363.4,37,70),box(367.6,390.8,41.2,72)];
export const inlay=[
 ...RUN.map(([a0,a1])=>[0,band(a0,a1,lawnS,lawnN,a0===10),null,true]),...RUN.flatMap(([a0,a1])=>[0,1].map(s=>[10,band(a0,a1,a=>TRACK(s)(a)-1.45,a=>TRACK(s)(a)+1.45,a0===10),null,true])),
 ...[[186.4,193],[344.2,346.8],[367.4,370],[423,499.6]].map(([a0,a1])=>[2,band(a0,a1,lawnS,lawnN),null,true]),
 // the northern pavement lies at the kerb and reaches the fences and the shops
 [2,band(10,44.4,a=>KN(a)-.5,mix([[10,18.7],[17.4,19.6],[17.6,17.5],[29,18.4],[29.1,19.5],[44.4,20]]),true),null,true],[2,band(49.6,104.6,a=>KN(a)-.5,mix([[49.6,17.4],[82,19.6],[91.4,20.8],[104.6,22.6]])),null,true],
 [2,band(110.4,154.6,a=>KN(a)-.5,mix([[110.4,21.4],[154.6,23]])),null,true],[2,band(170.4,201,a=>KN(a)-.5,a=>KN(a)+6),null,true],[2,band(201,257,a=>KN(a)-.5,mix([[201,33],[224.5,34.2],[225.5,34.9],[255.1,37],[257,37]])),null,true],
 [2,band(257,298,a=>KN(a)-.5,a=>KN(a)+5.4),null,true],[2,line([277.6,32.8],[294,33.6],[293.8,37.8],[277.8,36.6]),null,true],[2,line([281,27.6],[283.2,27.7],[283.2,33.2],[281,33.1]),null,true],
 [2,line([298,KN(298)-.5],[316,KN(316)-.5],[316,42],[298,42]),null,true],[2,line([316,KN(316)-.5],[336,KN(336)-.5],[357,KN(357)-.5],[357,37],[316,37]),null,true],[2,band(357,437.4,a=>KN(a)-.5,mix([[357,35],[370,34.6],[384.4,35],[391.6,36.1],[437.4,37]])),null,true],
 // before the western row a strip of lawn stays at the kerb
 [2,line([442,32.4],[502.4,34],[502.4,46.4],[442,46]),null,true],
 // the southern pavement as far as the iron fence, then past the square and the trees
 [2,band(10,182,a=>KS(a)+.5,a=>FL(a)-.35,true),null,true],[2,band(182,250,a=>KS(a)+.5,()=>-16.6),null,true],[2,line([384,-12.2],[420,-12],[420,-20.8],[384,-20.8]),null,true],
 // the promenade and its square
 [2,line(...PN,[183.6,-16.4],...PW.slice().reverse(),...PS.slice().reverse(),...PC.slice().reverse(),...PE.slice().reverse()),null,true]];
const slope=a=>{const f=mix(PN);return(f(a+3)-f(a-3))/6},bed=([a,b,l,g,s=slope(a)])=>{const k=Math.hypot(1,s),p=(e,h)=>at(a+(e*l/2-h*g/2*s)/k,b+(e*l/2*s+h*g/2)/k);return[p(-1,-1),p(1,-1),p(1,1),p(-1,1)]};
// beds: long ones in the lane by the lawn, square ones on two arcs of the square, low ones among the rows of granite
const LONG=[[155,-36.7,5,2.3],[143.3,-41.7,6,2.3],[124,-49.3,12,2.3],[109.3,-54.3,6,2.3],[94,-59,12,2.3],[73.7,-63.7,6,2.3],[51.7,-68,12,2.3],[35.7,-69.7,6.4,2.3]],tan=([a,b])=>-(a-Q[0])/(b-Q[1]);
const SQUARE=[[200.7,-39.8],[191.8,-36],[185.8,-30],[195.7,-52.7],[187.2,-48.7],[180,-43.7],[174.2,-37.3]].map(p=>[...p,3.6,3.6,tan(p)]),LOW=[[28.3,-77.4],[38.3,-80.6],[56.7,-75.2],[71.3,-73.2],[85.7,-69.2],[100.7,-65.8],[114.7,-61]].map(p=>[...p,4.8,1.2]);
inlay.push(...LONG.concat(SQUARE).map(b=>[0,bed(b),[92,118,58,255]]),...LOW.map(b=>[0,bed(b),[104,116,66,255]]));
/** trees, lamps and fences of the map go: the median is open, the slope to the lake bare, the shops have no trees before them */
export const clear=[line([9,-25],[182,-17.4],[340,-12.9],[500,-8.6],[502,45.6],[437,45.4],[391,35.8],[316,43.4],[314,43.4],[257,36],[201,33.5],[201,26],[112,22.4],[44,18.8],[9,18.8]),line([13,-24.6],[183.4,-17.6],[183.4,-60],[13,-92]),box(46,81.4,20,50),box(341,396.8,-108,-25),box(430,483,-82.4,-26.6)];
// the northern stop stands among the tracks on the map, its bus stops on the northern half; the southern one goes behind its bay
export const moveStops=[[...at(215.1,8.6),...at(221.6,24.7),Math.atan2(U[1],U[0])],[...at(396.7,-5.9),...at(395.4,-15.6)]];

// ---------------------------------------------------------------- what grows and stands there
export const trees=[
 // before 279/1: three old trunks; behind the tin fence and on the lawn of the corner: old elms
 [12.6,15.4,16.8,'street'],[17.8,14.5,18.4,'street'],[21,15,16,'elm'],[117.6,25.2,13.4,'elm'],[124.4,27.4,15.6,'street'],[128.2,25,11.8,'elm'],[139.8,26.8,16.2,'elm'],[145.4,25.4,13.9,'street'],
 [173,32.6,15.4,'elm'],[178.8,41.2,14.2,'street'],[176.4,27.2,12.6,'elm'],[171.8,45.8,13.4,'elm'],[186.4,27,1.6,4],[189.2,27.8,1.3,4],[196.8,28.6,1.7,4],[193.4,41.5,1.4,4],
 [212.8,28,13.2,'elm'],[228.8,28.8,14.8,'street'],[237.4,27.4,11.6,'elm'],
 // the poplar and the elms before the low house, bushes before 279В and on the island of the filling station
 [268.2,31.8,15.2,1],[261.4,30.6,11.4,'elm'],[274.6,32,12.9,'elm'],[279.6,30.4,1.4,4],[285.4,31,1.8,4],[291.2,30.8,1.3,4],[330.8,31,1.1,4],[337.6,31.4,.9,4],[344.8,31.2,1.2,4],
 [53,24,1.5,4],[61.4,33,1.9,4],[72.2,27.6,1.4,4],[76.4,41,2.2,4],
 // south: the clump beside the square, spruces along the car park, the thicket before the corner
 [218.6,-18.6,14.6,'elm'],[232.8,-23.4,13.2,'elm'],[236.4,-18.8,15.8,'street'],[243,-17.8,14.2,'elm'],[241,-30.6,12.4,'elm'],[246.8,-21.6,13.7,'elm'],[221.4,-33.4,9.6,'elm'],
 [281.4,-17.8,7.4,3],[285.2,-18.6,9.2,3],[290.8,-17.6,6.6,3],[299.4,-18.2,10.4,3],[304.6,-17.4,8.1,3],[309.2,-18.8,9.6,3],[334,-17.4,8.8,3],[343.8,-17.8,11.2,3],[347.4,-15.6,7.2,3],[356.2,-18,9.8,3],[366.8,-16.4,8.2,3],[371,-18.4,6.4,3],
 [403.6,-28.8,11.6,'elm'],[405.8,-38.4,13.2,'elm'],[402.6,-51,10.4,'elm'],[406.4,-63.4,12.8,'elm'],
 [459.6,-13.6,15.6,'street'],[466.2,-17.2,13.8,'elm'],[471.4,-13.2,16.8,'elm'],[482.8,-14.4,14.4,'elm'],[487,-17.6,16.2,'street'],[494.2,-14.8,12.2,'elm'],[498.4,-25.4,14.8,'elm'],[493.6,-31.8,13,'elm'],[499,-43.2,15.2,'elm'],
 ...LONG.flatMap(([a,b,l],i)=>l>8?[[a-3.6,b-3.6*slope(a),4.7+.3*(i%3),'birch'],[a+3.4,b+3.4*slope(a),5.3-.2*(i%4),'elm']]:[[a,b,4.9+.25*(i%3),i%2?'elm':'birch']]),...SQUARE.map(([a,b],i)=>[a,b,5+.35*(i%4),i%3?'elm':'birch'])
].map(([a,b,...o])=>[...at(a,b),...o.map(v=>typeof v==='number'?+v.toFixed(2):v)]);
const TWINS=[52.7,97.5,143.5,184,231,278.5,320.7,366.2,411.4,458];
export const median=[{x0:at(500,0)[0],x1:at(12,0)[0],a:Math.atan2(N[1],N[0]),at:TWINS.map(a=>at(a,MID(a)))}];
const TO=Math.atan2(-N[1],-N[0]);
export const lamps=[...[31.5,74,127.5,180,240.8,303.5,331.6,374.8,404.6,433.8,472.5].map(a=>streetLamp(at(a,KN(a)+1),TO)),
 /* slim masts of the promenade */...[[30,-65],[47,-63],[64,-60],[82,-56],[100,-52.6],[117,-47],[134,-41],[150,-34],[167,-28.6],[181,-24],[206.6,-22],[206.6,-48],[206.4,-70],[206.4,-92],[205.8,-114],[206.8,-134],[210.4,-152]].map(([a,b])=>[...at(a,b),0,0])];
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=(NORTH+180)%360,WEST=HEAD(...U),EAST=(WEST+180)%360;
export const things=[[...at(231.8,24.9),SOUTH,'stop'],[...at(226.8,24.9),SOUTH,'bin'],[...at(147,21.3),SOUTH,'bin'],[...at(299.6,30.6),SOUTH,'bin_stone'],[...at(388.2,33.6),SOUTH,'bin'],[...at(452.4,35.4),SOUTH,'bin'],[...at(400.8,-15.8),NORTH,'bin'],[...at(196.6,23.8),SOUTH,'bench'],
 ...[[43,-65.4,SOUTH],[62,-62.4,SOUTH],[84,-58.6,SOUTH],[102,-53.4,SOUTH],[132,-44,SOUTH],[163,-32.6,SOUTH],[203.6,-30,EAST],[204.4,-58,EAST],[204.4,-84,EAST],[204,-104,EAST],[204.4,-126,EAST]].map(([a,b,h])=>[...at(a,b),h,'bench']),...[[59,-62.8],[112.6,-50.2],[203.8,-33.4],[204.4,-61.4],[204,-107.4]].map(([a,b])=>[...at(a,b),0,'bin_stone'])];
export const fences=[
 fence(line(...RAIL),5,1.2),fence(line(...PE,...PC,...PS),5,1.1),
 // the empty lot, the gardens behind the pavement, the concrete wall behind the filling station
 fence(line([50.4,50],[49.8,18],[80.6,20.6],[81.4,49.6]),4,2.1),fence(line([111.4,21.9],[133,22.7],[151.4,23.6]),4,2),fence(line([364.4,39.6],[364.6,56],[366.2,76]),1,2.2),fence(line([364.6,79.2],[340,75.6],[314.6,71.8]),1,2.4)];
const row=(list,g=1)=>list.map(([a,b,s=0])=>[...at(a,b),...r2(s?[U[0]*g,U[1]*g]:[N[0]*g,N[1]*g])]);
export const cars=[...row([[345.6,-28.4],[348.4,-28.2],[354,-28.6],[359.6,-28.3],[365,-28.5],[373.4,-28.3],[382,-28.4],[384.8,-28.6],[390.4,-28.2]]),...row([[347.2,-36],[350,-36.3],[352.8,-36.1],[361.4,-36.2],[367,-36],[371.6,-36.3],[384.6,-36.2],[387.2,-36]],-1),
 ...row([[293.6,-31.6],[296.6,-31.4],[303,-31.7],[305.8,-31.5],[314.4,-31.6],[317.4,-31.4]]),...row([[381.6,60,1],[381.8,55.2,1],[370.4,55.4,1],[370.6,52.2,1],[370.4,49.2,1],[370.8,60.4,1]]),...row([[427,-33],[427.2,-36.4]].map(p=>[...p,1]))];
export const boards=[board(at(199.4,24.6),EAST,2,1),board(at(409.6,31.6),EAST,6,1)];
const ink=roadPaint(at),solid=(a0,a1,f)=>steps(a0,a1,20).slice(1).map((b,i,K)=>{const a=i?K[i-1]:a0;return ink.line([a,f(a)],[b,f(b)],.16)}),busN=a=>KN(a)-3.4,busS=a=>KS(a)+3.4;
export const marks=[...ink.patch(38,KN(38)-4.4,8,1.4,.34),...ink.patch(92,KS(92)+4.6,7,1.8,.36),...ink.patch(214,KN(214)-1.6,11,1.1,.38),...ink.patch(272,MN(272)+2.4,6.6,1.5,.32),...ink.patch(338,KS(338)+1.7,9,1.2,.36),...ink.patch(447,KN(447)-5,8.4,1.6,.34),
 ...ink.crack([[134,KN(134)-1],[134.7,KN(134)-3.6],[134,KN(134)-6.4],[135,KN(134)-8.8]]),...ink.crack([[322,KS(322)+1],[322.8,KS(322)+3.8],[322.2,KS(322)+6]]),...ink.crack([[395,KN(395)-3],[400,KN(395)-3.8],[406,KN(395)-3.2]]),
 ...[[14,42],[52,100],[114,150],[176,184],[196,280],[300,312],[362,382],[392,432]].flatMap(([a,b])=>solid(a,b,busN)),...[[14,182],[198,244],[268,318],[330,372]].flatMap(([a,b])=>solid(a,b,busS)),
 ...[60,132,206,268,398].flatMap(a=>ink.letter(a,KN(a)-1.7,-1)),...[64,138,212,300].flatMap(a=>ink.letter(a,KS(a)+1.7,1))];

// ---------------------------------------------------------------- the picture
const IRON=[.17,.18,.19],ZINC=[.36,.37,.38],BROWN=C('#6d4231'),RED=C('#9c2a2e'),NAVY=C('#24477f'),CREAM=C('#d6c48f'),TEAL=C('#2f8f8c'),OCHRE=C('#c99a2c'),BLACK=[.045,.045,.05],TILE=C('#a48a58'),PALE=[.55,.54,.5],GLASS=[.07,.09,.1];
/** points along a line every few metres, `o` metres to its left */
const along=(P,o,d=6)=>{const K=[];for(let i=0;i+1<P.length;i++){const n=Math.max(1,Math.round(Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1])/d));for(let k=i?1:0;k<=n;k++)K.push([P[i][0]+(P[i+1][0]-P[i][0])*k/n,P[i][1]+(P[i+1][1]-P[i][1])*k/n])}
 return K.map((p,i)=>{const a=K[Math.max(0,i-1)],b=K[Math.min(K.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]-(b[1]-a[1])/l*o,p[1]+(b[0]-a[0])/l*o]})};
export function draw(kit){
 const {S,X,Z,here,y,wire,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),loc=(p,h)=>{const q=at(...p);return[q[0]-X,y(...q)+h,q[1]-Z]};
 const free=(n,u,r=2.4)=>!DOORS.some(d=>d[0]===n&&Math.abs(d[1]-u)<r),foot=(W,h,c)=>W.B(S.trim,W.L/2,h/2,.06,W.L,h,.14,c);
 const boards3=(W,h0,h1,c,step=.42)=>{for(let h=h0;h<h1;h+=step)W.B(S.trim,W.L/2,h,.012,W.L,.03,.03,c)};
 // ---- 279/1: yellow boards on a red-brown foot, big windows in brown frames; the restaurant with pilasters, a cornice and its red board; the narrow western part
 for(const n of['r1','r2','r3']){const W=wall(n);if(!W)continue;foot(W,1.1,C('#7f5140'));boards3(W,1.5,5.8,[.34,.27,.13]);W.B(S.trim,W.L/2,6.02,.42,W.L+.1,.16,.95,[.09,.085,.08]);
  if(n==='r1')for(const[u,l]of[[2,2.6],[5.6,2.6]]){W.B(S.trim,u,2.85,.06,l+.3,2.7,.12,BROWN);showcase(kit,W,u,l,{bottom:1.6,top:4.1,depth:.18,color:GLASS})}
  if(n==='r2'){for(const u of[.35,5.6,W.L-.35])W.B(S.trim,u,1.95,.14,.6,3.9,.3,BROWN);W.B(S.trim,W.L/2,3.95,.2,W.L,.3,.42,BROWN);W.B(S.met,W.L/2,5.05,.22,W.L-.2,1.75,.16,RED);sign(kit,W,W.L/2,8.4,5.05,{text:'РЕСТОРАН',color:RED,height:1.4,offset:.3,depth:.06});showcase(kit,W,8.4,4.4,{bottom:1.3,top:3.6,depth:.16,color:GLASS})}
  if(n==='r3'){W.B(S.met,1.6,1.15,.05,1,2.1,.08,[.2,.2,.2]);showcase(kit,W,3.6,2.8,{bottom:3.9,top:5.3,depth:.14,color:GLASS});sign(kit,W,3.4,3.4,3.3,{text:'Дастарқан',color:NAVY,height:.6})}}
 // ---- what is left of the cafe: planks, posts, small dark panes
 for(const n of['m1','m2']){const W=wall(n);if(!W)continue;foot(W,.5,[.12,.11,.1]);for(let u=.3;u<W.L;u+=1.55)W.B(S.trim,u,2.2,.07,.2,4.2,.14,[.05,.037,.03]);for(const h of[1.5,3.4])W.B(S.trim,W.L/2,h,.06,W.L,.16,.12,[.055,.04,.032]);if(n==='m1')for(const u of[1.9,5,8])showcase(kit,W,u,1.3,{bottom:1.65,top:3.2,depth:.12,color:[.05,.055,.055]})}
 // ---- 279Б: blue glass over the chemist's, a balcony, the green cross; its eastern side is blind but for two windows
 {const W=wall('b');if(W){foot(W,.6,[.27,.26,.24]);for(const u of[2,6.8,11.4])showcase(kit,W,u,2.9,{bottom:4.4,top:6.7,depth:.16,color:[.05,.11,.2]});W.B(S.trim,5.6,4,.65,5.4,.18,1.3,PALE);for(const u of[3,4.3,5.6,6.9,8.2])rod(S.met,W.at(u,4.1,1.25),W.at(u,5.1,1.25),.02,STEEL);rod(S.met,W.at(2.9,5.1,1.25),W.at(8.3,5.1,1.25),.03,STEEL);
   showcase(kit,W,10.2,3,{bottom:.9,top:2.9,depth:.16,color:GLASS});sign(kit,W,10,4.6,3.45,{text:'ДӘРІХАНА • АПТЕКА',color:RED,height:.7});for(const[l,h]of[[1.1,.36],[.36,1.1]])W.B(S.met,7,3.1,.8,l,h,.16,C('#2f9f52'));W.B(S.trim,W.L/2,7.5,.1,W.L,.3,.26,[.3,.3,.28])}
  const E=wall('be');if(E){foot(E,.6,[.27,.26,.24]);for(const u of[2.6,5.8])showcase(kit,E,u,1.3,{bottom:4.5,top:5.9,depth:.1,color:GLASS})}}
 // ---- 279Б/1: slabs with joints, brown windows, boards of many colours, the leaning cream parapet with a turquoise board at the western end, two flights of steps
 for(const n of['b1','b1e','b1w'])tinParapet(kit,wall(n),{h0:8.3,h1:10.1,o0:.12,o1:.75,step:1.9,color:CREAM.map(v=>v*.9),cap:[.3,.29,.26]});
 {const W=wall('b1');if(W){foot(W,1,[.24,.235,.22]);for(let u=1.2;u<W.L;u+=1.2)W.B(S.trim,u,4.9,.008,.025,7,.02,[.36,.35,.32]);for(const h of[2.2,3.4,4.6,5.8,7])W.B(S.trim,W.L/2,h,.008,W.L,.025,.02,[.36,.35,.32]);
   for(const u of[2.6,6.2,11.6,14.4,19.6,24.2,27.4])showcase(kit,W,u,1.9,{bottom:5.3,top:7.4,depth:.14,color:[.075,.07,.065]});for(const u of[7,14.2,21.6])if(free('b1',u))showcase(kit,W,u,2.4,{bottom:1.2,top:3.1,depth:.14,color:GLASS});
   shopSigns(kit,wall,[['b1',.3,8.6,4.35,0,BLACK,OCHRE],['b1',8.9,21.6,4.35,0,C('#2f8a4c'),PALE,C('#3f9a50')],['b1',22,29.2,4.35,0,OCHRE,C('#8a8d8b')]]);W.B(S.met,3.4,9.2,.62,6.4,1.5,.1,TEAL);sign(kit,W,3.4,5.6,9.25,{text:'Телефоны • Ремонт',color:TEAL,height:1,offset:.72,depth:.08})}}
 {const W=wall('l');if(W){foot(W,.5,[.3,.28,.24]);W.B(S.trim,W.L/2,3.8,.12,W.L+.2,.3,.3,[.33,.25,.19]);showcase(kit,W,8.4,1.2,{bottom:1.6,top:2.5,depth:.08,color:GLASS})}}
 // ---- 279В: the blue ribbed fascia over the eateries, a flat awning on posts over the terrace, bulbs along its edge
 {const W=wall('v');if(W){foot(W,.5,[.16,.15,.14]);W.B(S.met,W.L/2,3.7,.3,W.L+.2,1.3,.5,C('#1f4f9a'));for(let u=.2;u<W.L;u+=.45)W.B(S.met,u,3.7,.565,.06,1.24,.03,C('#1a4386'));sign(kit,W,3.2,4.4,3.75,{text:'БУРГЕРЫ',color:RED,offset:.64,depth:.1});sign(kit,W,10.6,5,3.75,{text:'ДОНЕР',color:C('#1a4386'),offset:.64,depth:.1});
   shopSigns(kit,wall,[['v',.1,W.L-.1,2.96,-3.1,[.13,.12,.12],[.13,.12,.12],[.13,.12,.12]]]);for(let u=.4;u<W.L;u+=.6)W.B(S.trim,u,2.76,3.05,.07,.1,.07,[.72,.66,.48]);if(free('v',7.6))showcase(kit,W,7.6,2.2,{bottom:.8,top:2.6,depth:.12,color:GLASS})}}
 // ---- 279Д: a white rounded front, a ribbon of windows, two red lines, a rail on the roof, the little tower with its mast
 for(const n of['d1','d2','d3','d4']){const W=wall(n);if(!W)continue;foot(W,.4,[.25,.25,.24]);showcase(kit,W,W.L/2,W.L-.5,{bottom:4.4,top:6,depth:.12,color:GLASS});if(n!=='d2')showcase(kit,W,W.L/2,W.L-.7,{bottom:.7,top:2.7,depth:.12,color:GLASS});W.B(S.trim,W.L/2,6.95,.4,W.L+.35,.95,.9,[.56,.555,.53]);W.B(S.met,W.L/2,3.35,.1,W.L,.1,.08,RED);W.B(S.met,W.L/2,3.6,.1,W.L,.1,.08,RED);
  for(const h of[8,8.5])rod(S.met,W.at(0,h,-.4),W.at(W.L,h,-.4),.03,STEEL);for(const u of[.1,W.L/2])rod(S.met,W.at(u,7.3,-.4),W.at(u,8.5,-.4),.03,STEEL)}
 {const W=wall('d3');if(W)sign(kit,W,W.L/2,3.9,6.95,{text:'ДОНЕР',color:PALE,height:.8,offset:.9,depth:.06});const E=wall('d1');if(E){E.B(S.trim,2,8.5,-1.2,1.9,2.6,1.9,[.55,.54,.51]);for(const h of[8.2,8.6,9])E.B(S.met,2,h,-.23,1.1,.1,.06,RED);rod(S.met,E.at(2,9.8,-1.2),E.at(2,12.6,-1.2),.035,STEEL);for(const g of[-.4,.4]){rod(S.met,E.at(2-g,12.5,-1.2),E.at(2+g,12.5,-1.2),.02,STEEL);rod(S.met,E.at(2,12.5,-1.2-g),E.at(2,12.5,-1.2+g),.02,STEEL)}}}
 // ---- the filling stations: a beige canopy on white posts with its blue column of prices, a red one before the coach station
 fuelCanopy(place(336.6,46),{l:28.4,w:9.6,h:4.9,deep:1.25,edge:C('#cbbd9a'),line:C('#b8a987'),posts:[[-11.5,-2.6],[-4,-2.6],[4,-2.6],[11.5,-2.6],[-11.5,2.6],[11.5,2.6]],pumps:[-7.6,0,7.6]});
 fuelCanopy(place(459.4,-48.8),{l:30.6,w:8.8,h:4.8,deep:1.1,edge:C('#a82a24'),line:[.6,.6,.57],posts:[[-12,0],[-4,0],[4,0],[12,0]],pumps:[-8,8]});
 priceStele(place(357.8,33.4),{color:C('#23479a')});
 // ---- the brown shop under a skirt of tiles; the row beside it with its gable of planks, one dark front with a board over every door
 {const W=wall('s');if(W){foot(W,.5,[.1,.085,.07]);awning(kit,W,W.L/2,W.L+.2,3.5,1.25,TILE);for(let u=.4;u<W.L;u+=.62)rod(S.trim,W.at(u,4.33,.14),W.at(u,3.37,1.27),.035,TILE.map(v=>v*.8));for(const u of[.4,6.7,W.L-.4])W.B(S.trim,u,1.7,.1,.3,3.3,.2,[.07,.052,.04]);sign(kit,W,6.7,3.2,4.5,{text:'Дүкен 24/7',color:RED,height:.75,offset:.45})}}
 {const W=wall('n');if(W){foot(W,.45,[.11,.095,.08]);for(let u=.2;u<W.L;u+=3.72)W.B(S.trim,u,1.75,.1,.24,3.4,.2,[.06,.046,.036]);for(const u of[7.8,15,22.3,29.7,37.2])if(free('n',u,3))showcase(kit,W,u,2.6,{bottom:.7,top:2.6,depth:.14,color:GLASS});
   shopSigns(kit,wall,[['n',.2,14.6,4.35,0,OCHRE,C('#a8467c'),BLACK,BLACK],['n',14.8,41.4,4.35,0,PALE,BROWN,C('#4b3a2e'),C('#4b3a2e'),RED,C('#3b3734')]]);for(let u=.4;u<W.L-3;u+=.75)W.B(S.trim,u,3.72,.42,.07,.1,.07,[.72,.66,.48]);
   W.B(S.trim,43.4,5.5,.25,4.4,1.3,.16,C('#6a4d33'));for(const u of[41.4,45.2])W.B(S.trim,u,3,.2,.3,6.2,.3,C('#5a4630'));const p=W.at(26,3.9,-2.4);rod(S.met,p,[p[0],p[1]+3.2,p[2]],.28,C('#5e3328'));rod(S.met,[p[0],p[1]+3.2,p[2]],[p[0],p[1]+3.45,p[2]],.36,C('#4c2a22'))}
  const V=wall('n2');if(V)showcase(kit,V,V.L/2,V.L-1.4,{bottom:4.7,top:6,depth:.12,color:GLASS})}
 // ---- the western row: rough brown stone between shutters and doors, small boards of every colour at two heights, the brown corner
 {const W=wall('k');if(W){for(let u=.3,i=0;u<W.L;u+=3.3,i++)W.B(S.trim,u,1.8,.12,.5+.12*(i%3),3.6,.26,[.2+.02*(i%3),.18+.02*(i%2),.15]);for(const u of[8.3,15,21.7,28.4,35.2,41.8])if(free('k',u,3)){const z=Math.round(u)%2;z?W.B(S.met,u,1.45,.07,2.3,2.6,.08,[.33,.33,.32]):showcase(kit,W,u,2.3,{bottom:.6,top:2.6,depth:.12,color:GLASS});if(z)for(let h=.4;h<2.7;h+=.24)W.B(S.met,u,h,.118,2.3,.03,.02,[.22,.22,.215])}
   const K=[RED,OCHRE,BLACK,NAVY,C('#b9b6ac'),C('#a3352e'),OCHRE,NAVY,C('#2d6f8a'),RED,OCHRE,BLACK,C('#b7663a'),NAVY,RED];K.forEach((c,i)=>{const l=W.L/K.length;W.B(S.met,(i+.5)*l,4+.28*(i%3===1)-.06*(i%2),.2+.05*(i%2),l-.16,.85+.3*(i%3===1),.2,c)})}
  for(const n of['c','ce']){const V=wall(n);if(!V)continue;W2(V)}}
 function W2(V){for(let h=.5;h<3;h+=.5)V.B(S.trim,V.L/2,h,.02,V.L,.03,.05,[.09,.075,.06]);V.B(S.trim,V.L/2,3.55,.16,V.L+.3,1,.34,C('#4a382b'));if(V.L>8)for(const u of[2.2,6.2])showcase(kit,V,u,2.2,{bottom:.8,top:2.6,depth:.12,color:GLASS})}
 // ---- the painted end of 11 and the sand-coloured ends of its neighbours
 for(const[n,c]of[['t11',C('#bf7a30')],['t12',C('#b59a72')],['t13',C('#ad9470')]]){const W=wall(n);if(W){W.B(S.trim,W.L/2,15,.05,W.L-.1,27.4,.1,c);for(let h=4;h<28;h+=3.1)W.B(S.trim,W.L/2,h,.11,W.L-.1,.05,.03,c.map(v=>v*.6))}}
 // ---- the coach station of 1983: walls of shell stone set back under a black eave that leans out on all four sides, a pale ribbed rim, glass and concrete posts in the middle
 {const H=pen(kit,STATION);if(H){const a=70,b=19.15,E=6.6,h0=9.9,h1=14.3,h2=15.1,F=H.side(0,b),dark=[.05,.05,.052],rim=[.3,.3,.285];
   const R=[[[-a,b],[a,b],0,1,24],[[a,b],[a,-b],1,0,7],[[a,-b],[-a,-b],0,-1,24],[[-a,-b],[-a,b],-1,0,7]],out=([p,q])=>[p+Math.sign(p)*E,q+Math.sign(q)*E],mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
   for(const[p,q,nx,ny,n]of R)for(let i=0;i<n;i++){const s=i/n,t=(i+1)/n,k=.85+.3*H.hash(i*3.7+nx*9,ny*5,31),u0=mid(p,q,s),u1=mid(p,q,t),v0=mid(out(p),out(q),s),v1=mid(out(p),out(q),t);
     H.Q(S.trim,[[...u0,h0],[...u1,h0],[...v1,h1],[...v0,h1]],H.dir(nx,ny,-1.4),dark.map(v=>v*k));H.Q(S.met,[[...v0,h1],[...v1,h1],[...v1,h2],[...v0,h2]],H.dir(nx,ny),rim.map(v=>v*k));H.Q(S.met,[[...mid(v0,v1,.96),h1],[...v1,h1],[...v1,h2],[...mid(v0,v1,.96),h2]].map(([x,z,h])=>[x+nx*.05,z+ny*.05,h]),H.dir(nx,ny),rim.map(v=>v*.5))}
   for(let i=0;i<8;i++){const x0=-(a+E)+(a+E)*2*i/8,x1=x0+(a+E)/4;H.Q(S.trim,[[x0,b+E,h2],[x1,b+E,h2],[x1,-b-E,h2],[x0,-b-E,h2]],H.dir(0,0,1),[.23,.225,.2].map(v=>v*(.92+.16*H.hash(i,3,33))))}
   F.B(S.trim,-a,a,0,.9,.16,[.2,.19,.18]);for(let u=-30;u<30;u+=3)for(const[g0,g1]of[[1,3.6],[4.3,6.9],[7,9.8]])F.G(u+.08,u+2.92,g0,g1,.14,[.06,.085,.1],false);F.B(S.trim,-30.4,30.4,3.6,4.3,.3,[.28,.27,.25]);
   for(let u=-65;u<=65.1;u+=10)F.B(S.trim,u-.45,u+.45,0,h0+.6,1.1,[.36,.35,.32]);F.B(S.trim,-a,-31,3.7,4,2.6,[.33,.32,.29]);F.B(S.trim,31,a,3.7,4,2.6,[.33,.32,.29]);F.rail(-a,-31,4,2.5,IRON);F.rail(31,a,4,2.5,IRON);for(let u=-66;u<=66;u+=11)if(Math.abs(u)>32)F.B(S.trim,u-.25,u+.25,0,3.8,2.5,[.33,.32,.29]);
   F.B(S.trim,-7,7,3.3,3.7,3.4,[.3,.3,.29]);for(const u of[-6.4,6.4])F.B(S.trim,u-.2,u+.2,0,3.4,3.2,[.32,.31,.29]);
   // the letters stand on the northern edge of the roof
   const n=H.dir(0,1),sheet=m=>({nx:n[0],nz:n[2],at:(u,h,o)=>H.p(m+u,b+E-1+o,h)});for(const[m,t]of[[-58,'АЛМАТЫ'],[43,'САЙРАН']]){wallText(kit,sheet(m),t,0,16.6,2,C('#3560a0'),{offset:0});for(const u of[-4,0,4])rod(S.met,H.p(m+u,b+E-1.2,h2),H.p(m+u,b+E-1.2,17.4),.05,STEEL);rod(S.met,H.p(m-5,b+E-1.15,15.9),H.p(m+5,b+E-1.15,15.9),.04,STEEL)}}}
 // ---- the iron fence of the lake, the steel rail over the water, rows of granite in the pale paving
 for(let i=0;i+1<RAIL.length;i++)castFence(kit,at(...RAIL[i]),at(...RAIL[i+1]),{color:IRON,arc:false});
 {const K=along([...PE,...PC,...PS],0,2.4);for(let i=0;i<K.length;i++){if(!here(...at(...K[i])))continue;const q=loc(K[i],-.1),n=K[i+1];rod(S.met,q,[q[0],q[1]+1.12,q[2]],.045,ZINC);if(n)for(const[h,r]of[[1.05,.04],[.78,.014],[.52,.014],[.26,.014]])rod(S.met,loc(K[i],h),loc(n,h),r,ZINC)}}
 const slab=(P,o)=>{const E=along(P,o),F=along(P,o+.5);let d=0;for(let i=0;i+1<E.length;i++){const l=Math.hypot(E[i+1][0]-E[i][0],E[i+1][1]-E[i][1]);d+=l;if(!here(...at((E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2)))continue;const c=[74,73,71,60];S.slab.face([E[i],E[i+1],F[i+1],F[i]].map(p=>loc(p,.045)),[0,1,0],[c,c,c,c],[[d-l,0],[d,0],[d,.5],[d-l,.5]])}};
 for(const o of[3.6,5.6,7.6,9.6]){slab([...PE,[158,-49.4]],o);slab(PS,o)}for(const r of[32,34,46,48,50,52])slab(arc(r,24,70,8),0);
 for(const p of[...SQUARE,...LONG.filter(p=>p[2]<8)])treeStakes(place(p[0],p[1],p[0]*37%90));
 // ---- signs: the crossing on arms, the turns, the lanes before the corner; two bent concrete posts of the line at Furkat street; the yellow board of the repairs
 crossingArm(place(187.4,KN(187.4)+.9));crossingArm(place(193,KS(193)-.9,180));turnSign(place(125.5,MN(125.5)-1),{kind:'back'});turnSign(place(282.6,MS(282.6)+1,180),{kind:'back'});laneMast(place(498.6,KN(498.6)+1),{lanes:'sssr',reach:9});
 {const q=place(45.4,21.4);if(q)for(const g of[-1,1]){q.rod(S.trim,[g*1,0,-.2],[g*.2,0,8.6],.16,[.42,.41,.38]);q.post(g*.95,0,.22)}}
 // ---- the dead tracks and the wires along the lamps of the median
 for(const[a0,a1]of RUN)for(const s of[0,1])deadTrack(kit,at,a0===10?seam(TRACK(s)(10)):a0,a1,TRACK(s),{top:.11});
 for(let i=0;i<TWINS.length;i++){const p=[TWINS[i],MID(TWINS[i])],m=TWINS[i+1];if(!m||!here(...at(...p)))continue;const r=[m,MID(m)];wire(loc(p,7.1),loc(r,7.1),1,.09,.9,6);wire(loc(p,6.2),loc(r,6.2),1.5,.12,.13,6)}
}
