// Zone sayran: Tole bi between Tlendiev street and Surikov lane, the second half (422 m), both sides: the Panorama houses, the bridge over the Bolshaya Almatinka, 277, the lots before Surikov lane; the lake front with its gate and promenade.
// Outlines, addresses, storeys, stops, crossings: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7187977 of 1 May 2023, 6349993 of 14 November 2022 and 6142089 of 22 September 2022 (all three ride west on the northern half);
// the renewed lake front: news pictures of May 2025 and December 2026, its plan and planting off the satellite picture taken after the renewal.
// Written by a = metres west along the chord from (-6971, 1192) and b = metres north of it: at(a, b).
// On no street photograph, therefore kept plain: the yards behind the houses, the back rows of the Panorama, the lots north of 61, the pavilion beside the gate. The lake front is level here, its low terraces are drawn as rows of granite.
import {C,r2,STEEL,DARK} from './republic-parts.js';
import {door,fence,board,walls,showcase,wallText,deadTrack,streetObjects,roadPaint,arcadeWall,pylon,signalArm,cameraPortal,turnSign,globe,castFence,treeStakes,towerFront} from './street-kit.js';
const A=[-6971,1192],L0=Math.hypot(410,99),U=[-410/L0,99/L0],N=[-99/L0,-410/L0];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>line([a0,b0],[a1,b0],[a1,b1],[a0,b1]);
/** a line of the map or of the satellite picture, b by a */
const mix=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const p=K[i],q=K[i+1],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
// kerbs of the southern half (south, north) and of the northern half (south, north), read every 10 m off the tiles
const KS=mix([[-6,-15.4],[20,-15.8],[50,-15.7],[60,-16.3],[80,-16.7],[120,-17.4],[140,-17.7],[150,-18.4],[200,-19.1],[220,-20],[260,-20.6],[268,-19.7],[280,-19.8],[290,-20.5],[320,-21.1],[360,-21.7],[380,-22.5],[432,-23.4]]);
const MS=mix([[-6,-5.5],[40,-5.7],[60,-6],[90,-6.5],[100,-7.2],[150,-8],[200,-8.8],[210,-9.4],[240,-9.9],[250,-10.5],[265,-10.7],[270,-12.4],[320,-13.3],[330,-13.9],[380,-14.7],[400,-15],[410,-15.6],[432,-16]]);
const MN=mix([[-6,5.7],[10,5],[30,4.1],[40,3.4],[60,3.1],[100,2.5],[140,1.7],[150,1.2],[200,.4],[210,.3],[220,-.4],[250,-.9],[300,-1.7],[320,-2],[330,-1.7],[360,-2.1],[400,-2.7],[410,-2.3],[432,-2.8]]);
const KN=mix([[-6,15.8],[10,15.4],[20,14.6],[40,13.8],[60,13.5],[70,12.9],[90,12.5],[130,11.9],[170,11.2],[200,10.8],[220,10],[260,8.8],[280,8.5],[300,8.1],[310,8.4],[330,8.2],[360,7.8],[400,7.6],[432,7.1]]);
const MID=a=>(MS(a)+MN(a))/2;
/** the old iron fence between the pavement and the lake */
const RAIL=[[62.4,-22.8],[88.3,-23.7],[199.8,-27],[209.2,-27.1],[228.8,-27.3],[243.2,-27.5],[276.6,-27.9],[579.9,-33]],FL=mix(RAIL);
// the promenade: the edge of the lawn and the edge over the water, east and west of the intake
const PNE=[[62.5,-25],[71.7,-30.8],[83.3,-38],[96.7,-44.2],[111.7,-48.7],[126.7,-51.3],[145,-51.3],[165,-48.7],[186.7,-42.2],[202.5,-35.3],[203.4,-31.7],[226.7,-31.7]];
const PSE=[[226.7,-34.7],[218.3,-40.8],[205,-50],[193.3,-57],[176.7,-63.7],[160,-69.2],[143.3,-73],[130,-74.6],[109.2,-74.4],[77.5,-95.8],[76.7,-113],[71.7,-186.7]];
const PNW=[[256.3,-28],[279,-32.5],[296.7,-40.8],[316.7,-47.5],[336.7,-52.5],[356.7,-56.7],[376.7,-60.5],[400,-63],[432,-64.6]];
const PSW=[[256.3,-35.3],[271.7,-44.2],[286.7,-51.3],[303.3,-58.3],[323.3,-65],[343.3,-71.7],[363.3,-77],[383.3,-81.3],[406.7,-85.3],[432,-86.7]];

// ---------------------------------------------------------------- houses
const T1={lv:13,h:42},T2={lv:13,h:42},SAND='#cfbf98',GREYISH='#bbb4a5';
const tall=(wall,o)=>({lv:13,kind:2,k:11,sd:.55,wall,h:42,shape:0,roof:'#7d8a8c',balconies:false,...o});
const low=(wall,roof,o)=>({lv:1,kind:1,k:8,sd:.4,wall,roof,shape:2,h:4,...o});
export const houses=[
 // the first ring of the Panorama: sand-coloured towers on a grey ground floor (the map gives the ground floor three storeys and one tower five)
 [...at(40,58),tall(SAND,{sd:.52})],[...at(62,58),tall(SAND,{sd:.58})],[...at(20,80),tall(SAND,{sd:.48,roof:'#8f4a40'})],[...at(12,108),tall('#c9ba96',{sd:.6})],
 [...at(77.5,49),{lv:1,kind:1,k:4,sd:.4,wall:'#8f918f',h:4.4,shape:0,roof:'#77777a'}],
 // the second ring: greyer walls, a ground floor of shops
 [...at(120,60),tall(GREYISH,{sd:.56})],[...at(156,58),tall(GREYISH,{sd:.62})],[...at(181,62),tall('#b5afa2',{sd:.5})],[...at(112,95),tall(GREYISH,{lv:12,h:38.8,sd:.6})],
 [...at(180,45),{lv:1,kind:1,k:4,sd:.42,wall:'#b7ad99',h:4.6,shape:0,roof:'#7c7a74'}],
 // the single towers of the yards
 [...at(77,119),tall('#cabd9f',{lv:15,h:48.4,sd:.6})],[...at(148,140),tall('#bfb7a6',{lv:15,h:48.4,sd:.54})],[...at(173,124),tall('#c2baa8',{lv:15,h:48.4,sd:.64})],[...at(9,133),tall('#cbbb95',{lv:12,h:38.9,sd:.5})],
 // 277: six storeys of pale metal sheets
 [...at(308,38),{lv:6,kind:4,k:10,sd:.7,wall:'#cdcec9',h:21.6,shape:0,roof:'#8ba09c'}],
 [...at(289,82),{lv:1,kind:7,k:15,sd:.2,wall:'#a9a79f',h:5,shape:0,roof:'#93a6aa'}],[...at(321,120),low('#b3a690','#6d4b3c')],
 [...at(292.5,57.5),low('#a8a59b','#8c9294',{h:3,shape:0})],[...at(318.5,58.5),low('#b0ada2','#93999a',{h:3,shape:0})],[...at(331.5,59),low('#a79f90','#7d7b75',{h:3,shape:0})],
 // the lots before Surikov lane: 61 of yellow boards, its annexe, the brown roofs behind
 [...at(405,28),{lv:1,kind:1,k:4,sd:.4,wall:'#d2b470',h:4.9,shape:0,roof:'#8f9c9d'}],[...at(388,24),{lv:1,kind:1,k:8,sd:.4,wall:'#c8bca3',h:3.9,shape:0,roof:'#7f9092'}],
 [...at(391,60),low('#bcab8f','#5d463b',{lv:2,h:6.4})],[...at(408,44),low('#a99c88','#6a5648',{h:3.6})],[...at(370,86),low('#b8b4a8','#aeb0a6',{lv:2,h:7})],[...at(366,103),low('#b6a48d','#9a4538',{lv:2,h:7})],
 [...at(390,81),low('#b2ab9b','#3f8a52',{h:3.8})],[...at(430,59),low('#c0b39b','#a8433b',{h:4})]
];
export const build=[
 // a low dark shed at the drive of the Panorama, a small pavilion of dark glass beside the gate of the lake (both off the satellite picture)
 {ring:box(61,81.5,33.4,41.2).flat(),kind:6,lv:1,h:3.2,k:4,sd:.4,wall:'#8b8983',shape:0,roof:'#4a4b4d'},
 {ring:box(39.6,44.8,-44.4,-39.6).flat(),kind:1,lv:1,h:3.1,k:4,sd:.4,wall:'#5a5d5e',shape:0,roof:'#55585a'}
];
/** a point in the house, the left and the right end of the wall as seen from the street */
const WALL={t1a:[...at(62,58),...at(77.14,52.88),...at(52.4,46.91)],t1b:[...at(40,58),...at(52.4,46.91),...at(42.33,44.53)],t1c:[...at(40,58),...at(42.33,44.53),...at(17.6,59.6)],t1d:[...at(12,85),...at(15.39,68.32),...at(8.44,94.78)],
 t2a:[...at(181,62),...at(195.72,59.19),...at(170.5,52.9)],t2b:[...at(156,58),...at(170.5,52.9),...at(145.65,46.74)],t2c:[...at(120,60),...at(135.65,44.28),...at(110.92,59.34)],t2w:[...at(181,62),...at(191.93,74.48),...at(195.72,59.19)],
 p1:[...at(77.5,49),...at(78.92,46.78),...at(41.44,37.58)],p2:[...at(77.5,49),...at(41.44,37.58),...at(11.19,56.97)],q1:[...at(180,45),...at(200.35,40.87),...at(175.6,34.74)],q2:[...at(180,45),...at(172.62,46.67),...at(134.75,37.32)],q3:[...at(180,45),...at(134.75,37.32),...at(104.51,56.71)],
 o:[...at(308,38),...at(327.55,26.01),...at(288.22,26.54)],oe:[...at(308,38),...at(285.27,35.14),...at(285.41,41.6)],k:[...at(405,28),...at(417.63,21.89),...at(393.77,21.01)],pav:[...at(42,-42),...at(39.6,-39.6),...at(44.8,-39.6)]};
/** a point on a wall, u metres from its left end */
const on=(n,u)=>{const[,,ax,az,bx,bz]=WALL[n],l=Math.hypot(bx-ax,bz-az);return r2([ax+(bx-ax)*u/l,az+(bz-az)*u/l])};
export const fronts=[door(on('q2',7),1),door(on('q2',16),0),door(on('q2',28),4),door(on('q3',10),31),door(on('q3',24),2),door(on('q1',12),18),door(on('p2',15),0),door(on('p2',27),3),door(on('p1',20),18),
 door(on('o',17),18),door(on('k',4.6),2)];

// ---------------------------------------------------------------- the ground
const steps=(a0,a1,d=13)=>{const n=Math.max(1,Math.round((a1-a0)/d));return Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n)};
const band=(a0,a1,f,g)=>{const K=steps(a0,a1);return[...K.map(a=>at(a,f(a))),...K.slice().reverse().map(a=>at(a,g(a)))]};
/** direction of the promenade at a, as metres of b for a metre of a */
const slope=a=>{const f=mix(a<240?PNE:PNW);return a<100?0:(f(a+3)-f(a-3))/6};
/** a bed: middle, length along the promenade, width */
const bed=([a,b,l,w])=>{const s=slope(a),k=Math.hypot(1,s),p=(e,g)=>at(a+(e*l/2-g*w/2*s)/k,b+(e*l/2*s+g*w/2)/k);return[p(-1,-1),p(1,-1),p(1,1),p(-1,1)]};
// square beds of the square before the gate and along the lawn, long ones on the lake side: counted on the satellite picture
const BEDS=[[158.7,-53.5],[149.5,-54.8],[139,-56],[128.7,-56],[119.2,-55.8],[111.2,-55.2],[103.7,-53.8],[96.2,-51.5],[89,-48.3],[82.5,-45.3],[76.5,-41.3],[71.3,-37.8],[65.7,-34.5],[53.5,-42.2],[54.7,-49.7],[55.8,-56.3],[57,-63.5],[57.7,-70.7],[58,-78.2],[57.8,-85.5],[57.8,-92.8],[57.7,-100.7],
  [81.2,-57.2],[88.3,-60],[95.7,-63.3],[69.8,-65.7],[70.5,-73.5],[70.5,-81.7]].map(p=>[...p,3.6,3.6]).concat([[56.3,-112.5,3.8,11.5],[55,-125.7,3.8,5],[53.7,-141.2,3.8,15],[52.5,-162.5,3.8,14.5],[52.2,-186,3.8,20],
  [428.7,-72.2,12.5,2.3],[412.5,-70.8,6.6,2.3],[395.8,-69,13,2.3],[378.7,-66.2,7,2.3],[361,-62.5,13,2.3],[344.8,-58.2,6,2.3]]);
/** the long low beds stand between two rows of granite: metres from the edge over the water */
const ROWS=[3.6,5.6,7.6,9.6],LOW=[[217.2,-37.3],[209.2,-42.8],[197.2,-46.2],[180,-56.8],[165.8,-58.5],[157.8,-66.2],[141.5,-66.5],[124,-71.7],[111,-67.3],[415.3,-78.7],[400,-80.5],[391,-74.3],[371,-72.5],[351.8,-66.2],[322,-58.8],[308.7,-57.2],[280.3,-43.2]].map(([a,b])=>{const f=mix(a<240?PSE.slice(0,9).reverse():PSW),k=Math.hypot(1,slope(a)),o=(b-f(a))/k,s=[4.6,6.6,8.6].reduce((p,q)=>Math.abs(q-o)<Math.abs(p-o)?q:p);return[a,f(a)+s*k,5,1.3]});
const RUN=[[-6,67.6],[73.4,432]],TRACK=s=>a=>MID(a)+(s?-1.85:1.85),DRAWN=[[-6,40.5],[55,67.6],[73.4,432]];
export const wide=[
 // the car park before the shops of the Panorama and the one beside 277: the map has their drives only
 line([101,26.6],[134,26.6],[168,26.8],[168,33.2],[137,33.2],[112,47.5],[101,47.5]),line([331.5,21.8],[351,21.8],[351,40],[351,56],[331.5,56],[331.5,40])];
export const inlay=[
 // the lawn of the median over the ditches of the map, the crossing, the beds of the dead tracks
 [2,band(67.6,73.4,a=>MS(a)+.12,a=>MN(a)-.12),null,true],...RUN.map(([a0,a1])=>[0,band(a0,a1,a=>MS(a)+.12,a=>MN(a)-.12),null,true]),...DRAWN.flatMap(([a0,a1])=>[0,1].map(s=>[10,band(a0,a1,a=>TRACK(s)(a)-1.45,a=>TRACK(s)(a)+1.45),null,true])),
 // the pavements lie at the kerb, five metres on the north, up to the iron fence on the south
 [2,band(2,286,a=>KN(a)-.5,a=>KN(a)+5),null,true],[2,band(286,342,a=>KN(a)-.5,()=>19.4),null,true],[2,band(342,432,a=>KN(a)-.5,a=>KN(a)+5),null,true],
 [2,band(46.6,432,a=>KS(a)+.5,a=>a<62?-22.6:FL(a)-.35),null,true],
 // the red-brown forecourt of the first tower, the way from the pavement down to the drive
 [2,line([8,28.5],[60.8,28.5],[60.8,42],[42,38],[12,57.4])],
 // before the shops of the second ring, the steps of 277 and the doors of 61
 [2,line([104,56.4],[134.6,37.6],[172.6,47],[176,34.9],[200.4,41],[200.4,33.4],[196,31.8],[180,29],[168,33],[137,33],[112,47.2],[103,56])],[2,box(302.6,318.4,19.2,26.8)],[2,box(400,417.4,12.2,22.6)],
 // the river below the bridge is a dry bed under old trees as far as the wall
 [0,box(231,252.4,16.2,44),null,true],
 // the two landings between the pavement and the promenade
 [2,box(203.4,216,-32,-27.2)],[2,box(265.8,279,-32.8,-27.6)],
 // the promenade: pale paving, east with the square before the gate
 [2,line([46.8,-22.3],[62.5,-22.6],...PNE,...PSE,[75,-200],[46.7,-200],[46.7,-150],[46.8,-100],[46.8,-60])],
 [2,line(...PNW,...PSW.slice().reverse())],
 // the deck of the intake round its open shaft
 [2,box(230,235,-46.6,-27.2),null,true],[2,box(246.5,250,-46.6,-27.2),null,true],[2,box(235,246.5,-46.6,-36.6),null,true],
 ...BEDS.map(b=>[0,bed(b),[92,118,58,255]]),...LOW.map(b=>[0,bed(b),[104,116,66,255]])
];
/** trees, lamps and the sheet metal fence of the map go: the median and the lake lawn are open, the elms of the north stand behind the pavement */
export const clear=[
 line([2,-23],[432,-23],[432,13.2],[393,21],[372,21],[286,20.5],[286,46],[212,46],[212,30.5],[32,30.5],[32,22.4],[2,22.4]),line([44.4,-20],[432,-20],[432,-92],[44.4,-92]),line([45.6,-91],[82,-91],[76,-202],[45.6,-202]),
 box(100,202,28.6,60),
 // the last piece of that fence is one line of the map to a = 601: it is put back below as an iron one
 box(578.9,580.9,-34,-32)];

// ---------------------------------------------------------------- what grows and stands there
const jit=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
// saplings of the lake lawn, planted in 2025 in loose rows; nothing in the shade of the paths
const SAP=[];for(let a=76;a<428;a+=6.4)for(const k of[0,1,2]){if(a>198&&a<284||jit(a,k)<.34)continue;const b=-30.5-k*7.6-3*jit(a,k+3),n=mix(a<240?PNE:PNW)(a),x=a+4.4*jit(a,k+6);if(b<n+3)continue;SAP.push([x,b,2.6+1.9*jit(a,k+9),k===1?1:'birch'])}
const YOUNG=[...BEDS.filter(b=>b[3]===3.6).map((b,i)=>[b[0],b[1],4.8+1.7*jit(i,1),i%3?'elm':'birch']),[56.3,-109,5.4,'elm'],[56.3,-116,5,'birch'],[55,-125.7,5.6,'elm'],[53.7,-136,5.2,'elm'],[53.7,-146,5.8,'birch'],[52.5,-158,5.3,'elm'],[52.5,-167,4.9,'elm'],[52.2,-179,5.5,'birch'],[52.2,-192,5.1,'elm'],
 ...[432-1.5,424.8,412.5,399.6,391.8,378.7,364.8,357,344.8].map((a,i)=>[a,BEDS.slice(-6).reduce((p,q)=>Math.abs(q[0]-a)<Math.abs(p[0]-a)?q:p)[1],4.6+1.6*jit(i,2),i%2?'birch':'elm']),...LOW.filter((_,i)=>i%3!==1).map((b,i)=>[b[0],b[1],4.4+1.5*jit(i,4),i%2?'elm':'birch'])];
export const trees=[
 // the old elms between the northern pavement and the drive, uneven in step, height and lean
 [33.5,20.6,15.5,'elm'],[39,21.6,13,'elm'],[44.6,20,16.5,'street'],[52,21.3,14.2,'elm'],[57.4,20.2,16,'elm'],[63,21.8,11.5,'oak'],[78.6,20.4,15.8,'street'],[84,21.5,13.4,'elm'],[88.8,19.4,16.2,'elm'],[96.4,20.9,14.5,'elm'],[101,19.2,12.2,'street'],[106.8,20.8,16.8,'elm'],[114.5,19.3,14.6,'elm'],[119.3,21.2,15.4,'elm'],
 [125.4,18.9,13.2,'oak'],[133.6,20.4,16.1,'elm'],[138.2,19.1,12.8,'elm'],[147.8,20.6,15.2,'street'],[153.1,18.8,14.1,'elm'],[158,20.8,16.4,'elm'],[166.6,19.2,12,'elm'],[172.3,21,14.9,'elm'],[181,19,13.7,'elm'],[186.2,21.6,10.8,'birch'],
 // the thicket of the river bed and the maples behind its fence
 [214.6,20.2,9.4,'birch'],[221.8,23.4,14.6,'elm'],[229,19.6,16.2,'elm'],[233.4,26.8,13.1,'street'],[238.6,21.5,11.4,'birch'],[243.2,29.4,14.8,'elm'],[247.5,20.4,15.3,'oak'],[253.6,25.2,12.2,'elm'],[263.4,20.6,14.4,'elm'],[266.4,27.5,10.6,'birch'],[272.8,19.8,11.9,'elm'],[225.4,31.8,8.8,'elm'],[259,34.6,9.6,'elm'],
 [218.2,17.6,1.7,4],[236.4,17.8,2.1,4],[250.6,17.4,1.5,4],[257.2,17.9,1.9,4],[264.3,16.6,1.6,4],[278.4,16.4,1.8,4],
 // before 277: dark spruces and bushes at the steps, bushes round the foot of the mast
 [333.2,20.8,3.6,3],[336.4,21.4,4.4,3],[325.6,20.6,3.2,3],[296.2,21.2,2.6,3],[300.4,20.8,1.5,4],[322.4,21.6,1.7,4],[293,20.6,1.3,4],
 [353.4,18.4,1.6,4],[356.2,22.8,2.2,4],[364.4,24.6,1.9,4],[354.6,28.5,2.4,4],[361.2,34.8,2.1,4],[355.4,37.8,5.2,'birch'],[357.4,44.6,6.4,'elm'],
 // the pines behind the hedge, the three trunks at the corner of 61
 [383.6,16.6,11.6,2],[396.4,17.4,9.2,2],[378.8,16.2,5.4,'birch'],[413.2,14.6,17.4,'elm'],[415.6,16.2,18.2,'street'],[409.8,14.8,13.5,'elm'],
 // the old trees of the southern pavement, all the photographs show
 [66.4,-20.6,15.4,'elm'],[72.8,-21.4,13.2,'elm'],[80,-21.2,14.4,'street'],[165.2,-23.6,9.8,'elm'],[227.2,-24.6,10.6,'elm'],[262.4,-25.2,7.4,'elm'],
 ...YOUNG,...SAP].map(([a,b,...o])=>[...at(a,b),...o.map(v=>typeof v==='number'?+v.toFixed(2):v)]);
const TWINS=[33,79,126,172,218,264,304,344,384,428];
export const median=[{x0:at(434,0)[0],x1:at(4,0)[0],a:Math.atan2(N[1],N[0]),at:TWINS.map(a=>at(a,MID(a)))}];
/** slim masts of the promenade */
export const lamps=[[61.6,-39.5],[62.4,-59],[63,-81],[63.4,-104],[62.6,-130],[61.4,-156],[74,-48.6],[92.6,-55.6],[115.4,-59.8],[134,-60],[154.2,-58.6],[175,-52.6],[194.6,-43.8],[213.4,-35],[273,-35.4],[291.6,-41.4],[312,-49.6],[333.8,-56],[353,-60.8],[370,-64.4],[387.4,-66.4],[404.6,-68.6],[420.6,-69.6]].map(([a,b])=>[...at(a,b),0,0]);
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=(NORTH+180)%360,WEST=HEAD(...U),EAST=(WEST+180)%360;
export const things=[
 ...[[56.6,-45.9,EAST],[52.2,-53,WEST],[59.2,-60,EAST],[60.6,-74.4,EAST],[54.8,-81.8,WEST],[60.4,-96.8,EAST],[84.6,-41.4,SOUTH],[99.8,-49,SOUTH],[115.2,-52.4,SOUTH],[134,-52.6,SOUTH],[154,-51.6,SOUTH],[85.4,-62,NORTH],[92.4,-65.4,NORTH],[353,-58.4,SOUTH],[370,-61.8,SOUTH],[386.6,-64.4,SOUTH],[403.8,-65.8,SOUTH],[420.4,-66.6,SOUTH],[172,-48.6,SOUTH],[326,-52.4,SOUTH]].map(([a,b,h])=>[...at(a,b),h,'bench']),
 ...[[60.6,-47.6],[60.8,-67],[123.8,-52.8],[146,-52.8],[178.4,-46.6],[318,-49.8],[361.4,-60],[395,-65.2]].map(([a,b])=>[...at(a,b),0,'bin_stone'])
];
export const fences=[
 // solids of the iron fences and of the steel rail over the water; the gaps are the landings and the floating bridge
 ...[[62.4,203.6],[215.6,266],[278.8,432]].map(([a0,a1])=>fence(line([a0,FL(a0)],...RAIL.filter(p=>p[0]>a0+1&&p[0]<a1-1),[a1,FL(a1)]),5,1.2)),fence(line([432,FL(432)],[579.9,-33],[599,-33.5]),0,1.2),
 fence(line([216,KN(216)+5.3],[244,KN(244)+5.3],[270,KN(270)+5.3]),5,1.2),fence(line([274,KN(274)+5.3],[281.6,KN(281.6)+5.3]),5,1.2),
 fence(line(...PSE.slice(0,3),[199.5,-53.3]),5,1.1),fence(line([190.4,-58.2],...PSE.slice(4,9)),5,1.1),fence(line(...PSW.slice(0,3),[293.6,-54.2]),5,1.1),fence(line([302.6,-58],...PSW.slice(4)),5,1.1),
 fence(line([230.2,-27.6],[230.2,-46.4],[249.8,-46.4],[249.8,-27.6]),5,1.3),fence(line([235.2,-27.4],[235.2,-36.4],[246.3,-36.4],[246.3,-27.4]),5,1),
 // the sheets of the yard before the hedge, the hedge in its brick trough
 fence(line([356.8,17.2],[367.2,16.6]),4,2.2),fence(line([375.6,16],[377.6,15.4],[377.6,22.4]),4,2.2),fence(line([378.4,14.3],[388,14.2],[398.6,14]),2,1.15)
];
const row=(list,g=1)=>list.map(([a,b,s=0])=>[...at(a,b),...r2(s?[U[0]*g,U[1]*g]:[N[0]*g,N[1]*g])]);
export const cars=[...row([[106,31.2],[108.8,31],[111.5,31.3],[117.2,31.1],[120,30.8],[126,31.2],[128.7,31],[134.4,30.6],[143,30.6],[145.8,30.4],[151.4,30.7],[157,30.5],[159.8,30.3],[165.2,30.6]]),...row([[24,33],[27,33.2],[33,32.8]],-1),
 ...row([[334.4,30.5,1],[334.6,33.4,1],[334.3,39.2,1],[348.6,33.8,1],[348.4,39.8,1],[348.7,42.7,1],[348.3,50.2,1]])];
export const boards=[board(at(27,20.4),WEST,3,1),board(at(338.4,18.4),WEST,5,2)];
const ink=roadPaint(at),solid=(a0,a1,f)=>steps(a0,a1,20).slice(1).map((b,i,K)=>{const a=i?K[i-1]:a0;return ink.line([a,f(a)],[b,f(b)],.16)});
const busN=a=>KN(a)-3.4,busS=a=>KS(a)+3.4;
export const marks=[...ink.patch(112,KN(112)-4.6,9,1.3,.34),...ink.patch(196,KS(196)+4.8,6.5,1.9,.36),...ink.patch(255,KN(255)-1.5,12,1,.38),...ink.patch(356,MN(356)+2.2,7.4,1.5,.32),...ink.patch(402,KS(402)+1.6,10,1.1,.36),
 ...ink.crack([[143,KN(143)-1],[143.8,KN(143)-3.4],[143.2,KN(143)-6],[144.4,KN(143)-8.6]]),...ink.crack([[312,KS(312)+1],[313,KS(312)+3.6],[312.3,KS(312)+6]]),...ink.crack([[226,KN(226)-3],[230,KN(226)-3.7],[235,KN(226)-3.1]]),
 ...[[84,128],[152,277],[296,339],[350,366],[378,414]].flatMap(([a,b])=>solid(a,b,busN)),...[[86,206],[222,430]].flatMap(([a,b])=>solid(a,b,busS)),
 ...[168,248,318,396].flatMap(a=>ink.letter(a,KN(a)-1.7,-1)),...[171,250,330,409].flatMap(a=>ink.letter(a,KS(a)+1.7,1))];

// ---------------------------------------------------------------- the picture
const IRON=[.17,.18,.19],GILT=C('#a8762c'),SLATE=C('#4a5058'),PALEST=[.56,.55,.51],BLUE=C('#2d53a6'),GRANITE=[.25,.25,.245],BROWN=C('#7a4236'),ZINC=[.36,.37,.38];
/** points along a line of the promenade every few metres, `o` metres towards the lawn */
const along=(P,o,g,d=6)=>{const Q=[];for(let i=0;i+1<P.length;i++){const n=Math.max(1,Math.round(Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1])/d));for(let k=i?1:0;k<=n;k++)Q.push([P[i][0]+(P[i+1][0]-P[i][0])*k/n,P[i][1]+(P[i+1][1]-P[i][1])*k/n])}
 return Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]-(b[1]-a[1])/l*o*g,p[1]+(b[0]-a[0])/l*o*g]})};
export function draw(kit){
 const {S,X,Z,here,y,wire,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),loc=(p,h)=>{const q=at(...p);return[q[0]-X,y(...q)+h,q[1]-Z]};
 /** a free-standing plane for letters: u to the right as seen by those who look at it. s = 1 it looks north, -1 south */
 const plane=(q,s)=>{const n=q.dir(0,s);return{nx:n[0],nz:n[2],at:(u,h,o)=>q.p(u*s,o*s,h)}};
 // ---- the towers of the Panorama: columns of glass and of balconies, the letters on the roof of the second ring
 const near={...T1,tone:[.52,.45,.32],band:[.55,.49,.36],glass:[.05,.17,.38]},far={...T2,tone:[.47,.44,.38],band:[.5,.48,.43],glass:[.1,.18,.24]};
 towerFront(kit,wall('t1a'),{...near,bays:[[2.4,3.6]],balconies:[[8.4,4.4],[15,3.6],[21.6,4.6]]});towerFront(kit,wall('t1b'),{...near,bays:[[8.2,3.4]],balconies:[[3,4]]});
 towerFront(kit,wall('t1c'),{...near,bays:[[26.4,3.8]],balconies:[[4.6,4.6],[11.4,3.8],[18.8,4.8]]});towerFront(kit,wall('t1d'),{...near,balconies:[[6,4.4],[14.6,3.8],[22,4.4]]});
 towerFront(kit,wall('t2a'),{...far,bays:[[2.6,3.8]],balconies:[[9,4.2],[16.2,3.6],[22.6,4.2]]});towerFront(kit,wall('t2b'),{...far,balconies:[[4.4,4.4],[12.6,3.6],[20.8,4.4]]});
 towerFront(kit,wall('t2c'),{...far,bays:[[3.2,3.8]],balconies:[[10,4.4],[17.2,3.6],[24.4,4.2]]});towerFront(kit,wall('t2w'),{...far,balconies:[[5,4],[11.4,3.6]]});
 {const W=wall('t2b');if(W){W.B(S.met,W.L/2,42.5,-.3,17.4,.12,.12,STEEL);for(const u of[-8,-4,0,4,8])W.B(S.met,W.L/2+u,42.9,-.35,.1,1.9,.1,STEEL);wallText(kit,W,'ПАНОРАМА',W.L/2,43.7,1.9,C('#256f93'),{offset:-.25})}}
 // ---- their ground floors: windows with boards over some of them in the first, shops in the second
 for(const[n,c]of[['p1',[.3,.31,.31]],['p2',[.3,.31,.31]],['q1',[.42,.38,.31]],['q2',[.42,.38,.31]],['q3',[.42,.38,.31]]]){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,.35,.06,W.L,.7,.14,c.map(v=>v*.6));W.B(S.trim,W.L/2,4.25,.1,W.L,.3,.24,c.map(v=>v*1.1));
  for(let u=3.4,k=0;u<W.L-2;u+=4.5,k++){const w=on(n,u);if(fronts.some(f=>Math.hypot(f[0]-w[0],f[1]-w[1])<3.1))continue;n[0]==='p'&&k%3===1?W.B(S.trim,u,2.1,.06,2.3,1.6,.1,C('#b98a4e')):showcase(kit,W,u,2.4,{bottom:1.2,top:3,depth:.16,color:[.07,.09,.1]})}}
 // ---- 277: blue sheets on the lower floors and under the roof, the portico of three arches, the iron stair on the east
 {const W=wall('o');if(W){for(const[u,w]of[[1.4,2.2],[6.9,1.8],[27.2,1.8],[31.6,2],[35.4,1.6],[38.4,1.6]])W.B(S.trim,u,3.4,.05,w,6.8,.1,BLUE);W.B(S.trim,W.L/2,21.3,.12,W.L+.3,.55,.34,BLUE);W.B(S.trim,W.L/2,.35,.08,W.L,.7,.18,GRANITE);
   for(const h of[7.1,10.5,14,17.4])W.B(S.trim,W.L/2,h,.02,W.L,.07,.05,[.36,.37,.37]);for(const u of[5,30,37])W.B(S.met,u,19.2,.3,.9,.7,.5,[.55,.55,.53])}
  const q=place(310.5,23.4);if(q){arcadeWall(q,-7.2,7.2,0,.5,()=>7.4,[[-5,0,4.6,1.15],[0,0,4.1,2.5],[5,0,4.6,1.15]],BLUE);q.B(S.trim,0,0,8.1,14.8,1.5,.7,PALEST,true);q.B(S.trim,0,1.4,7.45,14.4,.2,2.9,PALEST,true);for(const g of[-1,1]){q.B(S.trim,g*7,1.5,3.6,.4,7.4,2.6,BLUE);q.B(S.trim,g*9.2,-1.2,.45,.6,1.1,5.6,GRANITE);q.B(S.trim,g*9.2,-1.2,1.05,.8,.12,5.8,GRANITE.map(v=>v*1.25))}
   for(const u of[-7,-3.2,3.2,7])q.post(u,0,.4);q.B(S.met,0,-.42,9.7,8.6,1.9,.16,C('#2f78b8'),true);wallText(kit,plane(q,-1),'БИЗНЕС ЦЕНТР',0,9.7,.72,[.7,.7,.68],{offset:.54})}
  const E=wall('oe');if(E){for(let k=0;k<6;k++){const h=3.5*(k+1);E.B(S.met,E.L/2,h,.8,E.L,.12,1.6,ZINC);rod(S.met,E.at(0,h+1,1.55),E.at(E.L,h+1,1.55),.03,ZINC);rod(S.met,E.at(k%2?.4:E.L-.4,h-3.4,1.1),E.at(k%2?E.L-.4:.4,h,1.1),.09,ZINC)}for(const u of[.1,E.L-.1])E.B(S.trim,u,11,1.5,.34,22,.34,[.5,.5,.48]);E.B(S.trim,E.L/2,22,.8,E.L+.4,.3,1.8,[.42,.42,.41])}}
 // ---- 61: brown frames, posts and foot on yellow boards
 {const W=wall('k');if(W){W.B(S.trim,W.L/2,.55,.07,W.L,1.1,.16,BROWN);W.B(S.trim,W.L/2,4.7,.2,W.L+.4,.3,.5,[.2,.18,.16]);for(const u of[.3,8.2,W.L-.3])W.B(S.trim,u,2.4,.1,.55,4.6,.22,BROWN);for(let h=1.6;h<4.4;h+=.42)W.B(S.trim,W.L/2,h,.015,W.L,.03,.04,[.36,.27,.12]);
  for(const[u,w]of[[11.2,3],[15.8,3],[20.8,2.4]]){W.B(S.trim,u,2.45,.08,w+.4,2.3,.12,BROWN);showcase(kit,W,u,w,{bottom:1.5,top:3.4,depth:.2,color:[.08,.1,.11]})}wallText(kit,W,'КАФЕ',15.8,4.1,.5,C('#3557a0'),{offset:.16})}}
 {const W=wall('pav');if(W)showcase(kit,W,W.L/2,4.2,{bottom:.3,top:2.7,depth:.14,color:[.06,.08,.09]})}
 // ---- the gate of the lake, late 1980s: four slate pillars with golden feet, lattice arches, a dome over a basin, the medallion under the beam
 {const q=place(54.6,-21.2);if(q){
  q.B(S.trim,0,0,.2,4.9,.55,4.4,[.42,.42,.4]);
  for(const[u,h,cap]of[[-6.5,6.8,3.3],[6.5,6.8,3.3],[-1.65,8.4,0],[1.65,8.4,0]]){q.B(S.trim,u,0,.15,1.1,.6,1.2,[.4,.4,.38]);q.B(S.met,u,0,h/2,.66,h,.8,SLATE);q.B(S.met,u,0,1.95,.78,2.9,.92,GILT.map(v=>v*.8),true);for(const e of[-.24,0,.24])for(const g of[-1,1])q.B(S.met,u+e,g*.47,1.95,.07,2.9,.06,GILT,true);
   if(cap)q.B(S.met,u,0,cap,1,.42,1.2,GILT,true);for(const g of[-1,1]){const z=g*.42;for(let y0=cap?3.8:4.2;y0<h-1.3;y0+=.62){q.rod(S.met,[u-.2,z,y0],[u+.2,z,y0+.62],.022,GILT);q.rod(S.met,[u+.2,z,y0],[u-.2,z,y0+.62],.022,GILT)}}q.post(u,0,.5)}
  // the canopy on its back pillars, the dome, the basin
  for(const e of[-1.65,1.65]){q.B(S.met,e,-1.9,1.9,.5,3.2,.5,GILT.map(v=>v*.8));q.post(e,-1.9,.3)}
  q.B(S.met,0,-.7,3.5,4.7,.45,3.6,GILT.map(v=>v*.85),true);for(let k=-7;k<8;k++)for(const v of[1.13,-2.53])q.B(S.met,k*.32,v,3.5,.08,.45,.06,GILT,true);
  {const n=12,m=4,p=(k,j)=>{const a=k*Math.PI*2/n,b=j*Math.PI/2/m;return[Math.cos(a)*Math.cos(b)*1.25,-.7+Math.sin(a)*Math.cos(b)*1.25,3.72+Math.sin(b)*1.2]};for(let j=0;j<m;j++)for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,b=(j+.5)*Math.PI/2/m;q.Q(S.met,[p(k,j),p(k+1,j),p(k+1,j+1),p(k,j+1)],[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)],(k+j)%2?[.4,.41,.42]:[.31,.32,.34])}}
  q.B(S.met,0,-.7,.95,.5,.9,.5,DARK);q.B(S.met,0,-.7,1.45,1.5,.25,1.5,[.09,.09,.095],true);q.post(0,-.7,.8);
  // beams, their lattice arches, the medallion
  for(const g of[-1,1]){q.B(S.met,g*4.08,0,5.45,4.2,.22,.3,GILT,true);const T=t=>[g*(1.98+4.2*t),0],f=t=>5.3-1.7*Math.pow(Math.abs(2*t-1),3);for(let k=0;k<8;k++){const t0=k/8,t1=(k+1)/8;q.rod(S.met,[...T(t0),f(t0)],[...T(t1),f(t1)],.04,GILT);q.rod(S.met,[...T(t0),5.3],[...T(t1),f(t1)],.018,GILT);q.rod(S.met,[...T(t1),5.3],[...T(t0),f(t0)],.018,GILT);q.rod(S.met,[...T(t0),5.56],[...T((t0+t1)/2),5.95],.018,GILT);q.rod(S.met,[...T((t0+t1)/2),5.95],[...T(t1),5.56],.018,GILT)}}
  q.B(S.met,0,0,7.4,2.7,.14,.2,GILT,true);q.B(S.met,0,0,6.25,.94,1.3,.16,[.06,.062,.066],true);for(const g of[-1,1]){q.B(S.met,0,g*.09,6.25,.5,.06,.02,GILT,true);q.B(S.met,0,g*.09,6.4,.3,.3,.02,GILT,true);for(const e of[-1,1]){q.rod(S.met,[g*.47,0,6.25],[g*.9,0,6.25+e*.3],.02,GILT);q.rod(S.met,[g*.9,0,6.25+e*.3],[g*1.32,0,6.25],.02,GILT)}}
  for(const s of[1,-1])wallText(kit,plane(q,s),'САЙРАН',0,7.78,.48,GILT,{offset:.02})}}
 // ---- iron fences: dark along the lake, grey with golden caps before the river; the twin golden posts of the bridge
 for(const[a0,a1]of[[62.4,203.6],[215.6,266],[278.8,432]]){const K=[a0,...RAIL.map(p=>p[0]).filter(a=>a>a0+1&&a<a1-1),a1];for(let i=0;i+1<K.length;i++)castFence(kit,at(K[i],FL(K[i])),at(K[i+1],FL(K[i+1])),{color:IRON,arc:false})}
 for(const[a0,a1]of[[216,244],[244,270],[274,281.6]])castFence(kit,at(a0,KN(a0)+5.3),at(a1,KN(a1)+5.3),{color:[.29,.3,.31],cap:GILT});
 for(const a of[214.4,272]){const q=place(a,KN(a)+5.3);if(!q)continue;q.B(S.trim,0,0,.25,1.9,.7,.8,[.3,.22,.19]);for(const g of[-1,1]){q.B(S.met,g*.5,0,1,.3,.9,.3,IRON);q.rod(S.met,[g*.5,0,1.4],[g*.5,0,3.7],.09,GILT)}for(let k=0;k<6;k++){const f=t=>[Math.cos(t)*.5,0,3.7+Math.sin(t)*.5];q.rod(S.met,f(k*Math.PI/6),f((k+1)*Math.PI/6),.09,GILT)}q.post(0,0,.8)}
 // ---- rows of granite across the pale paving, the steel rail over the water
 const strip=(P,o,g,N0,lim)=>{const E=along(P,o,g),F=along(P,o+.5,g);let d=0;for(let i=0;i+1<E.length;i++){const m=[(E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2],l=Math.hypot(E[i+1][0]-E[i][0],E[i+1][1]-E[i][1]);d+=l;if(!here(...at(...m))||lim(m))continue;const q=[E[i],E[i+1],F[i+1],F[i]].map(p=>loc(p,.045)),c=[74,73,71,60];S.slab.face(g>0?q:q.slice().reverse(),[0,1,0],[c,c,c,c],(g>0?[[d-l,0],[d,0],[d,.5],[d-l,.5]]:[[d-l,.5],[d,.5],[d,0],[d-l,0]]))}};
 const E1=mix(PNE.slice(0,10)),W1=mix(PNW);
 // the lines run west to east and east to west: g turns `o` towards the lawn on both sides
 for(const o of ROWS){strip(PSE.slice(0,9),o,-1,E1,m=>m[0]>202?m[1]>-33.4:m[1]>E1(m[0])-1.6);strip(PSW,o,1,W1,m=>m[1]>W1(m[0])-1.4)}
 for(const o of[.3,2.3,4.3,6.3])strip(PSE.slice(8),o,-1,E1,()=>false);
 for(const P of[[...PSE.slice(0,3),[199.5,-53.3]],[[190.4,-58.2],...PSE.slice(4,9)],[...PSW.slice(0,3),[293.6,-54.2]],[[302.6,-58],...PSW.slice(4)]]){const Q=along(P,0,1,2.4);for(let i=0;i<Q.length;i++){if(!here(...at(...Q[i])))continue;const q=loc(Q[i],-.1),n=Q[i+1];rod(S.met,q,[q[0],q[1]+1.12,q[2]],.045,ZINC);if(n)for(const[h,r]of[[1.05,.04],[.78,.014],[.52,.014],[.26,.014]])rod(S.met,loc(Q[i],h),loc(n,h),r,ZINC)}}
 // ---- the landings between granite cheeks, the stakes of the young trees
 for(const a of[203.2,216.2,265.6,279.2]){const q=place(a,-29.6);q?.B(S.trim,0,0,.3,.4,.8,5,GRANITE)}
 for(const p of YOUNG)if(p[1]>-110)treeStakes(place(p[0],p[1],p[0]*37%90));
 // ---- the intake: concrete round the shaft, white sheets with the name of the lake, a rail over them
 {const q=place(240,-36.9);if(q){const white=[.6,.6,.58],rust=[.13,.07,.045];
  for(const[u,v,l,w]of[[-9.8,0,.25,19],[9.8,0,.25,19],[0,-9.5,19.8,.25]]){q.B(S.trim,u,v,.1,l+.15,.5,w+.15,[.3,.29,.27]);q.B(S.met,u,v,.85,l>1?l:.1,1.05,w>1?w:.1,white,true)}
  for(const[a,b]of[[[-9.8,-9.5],[-9.8,9.5]],[[9.8,-9.5],[9.8,9.5]],[[-9.8,-9.5],[9.8,-9.5]]])q.rod(S.met,[...a,1.6],[...b,1.6],.03,ZINC);for(const u of[-9.8,-4.9,0,4.9,9.8])q.rod(S.met,[u,-9.5,0],[u,-9.5,1.62],.035,ZINC);
  for(const u of[-5.8,.2,6.2])wallText(kit,{nx:q.dir(0,-1)[0],nz:q.dir(0,-1)[2],at:(e,h,o)=>q.p(-e,-9.5-o,h)},'САЙРАН',u,.88,.55,[.1,.1,.105],{offset:.075});
  for(const s of[-1,1]){const n=q.dir(s,0);wallText(kit,{nx:n[0],nz:n[2],at:(e,h,o)=>q.p(s*(9.8+o),s*e,h)},'САЙРАН',0,.88,.55,[.1,.1,.105],{offset:.075})}
  for(const[u,v,l,w]of[[-4.9,5,.3,9.2],[6.4,5,.3,9.2],[.75,.4,11.6,.3]]){q.B(S.trim,u,v,.45,l,1,w,[.33,.32,.3])}for(let k=0;k<12;k++)q.B(S.met,-4.4+k*.94,.6,-.1,.14,.9,.1,rust)}}
 // ---- the wall across the river bed
 {const q=place(241.7,44.3);q?.B(S.trim,0,0,.4,22,1.2,.45,[.36,.35,.32])}
 // ---- the hedge in its trough of brick, globes over it, posts of the gate to the yard
 for(const[a,l]of[[383.6,10.4],[394,10]]){const q=place(a,14.15);q?.B(S.trim,0,0,.16,l,.62,1.1,C('#8a5a49'))}
 for(const[a,b]of[[379.2,15.6],[386.4,15.4],[392.8,15.7],[399.6,15.2]]){const q=place(a,b);if(!q)continue;q.rod(S.met,[0,0,-.1],[0,0,2.5],.05,DARK);globe(q,2.72,.24,[.66,.64,.55]);q.post(0,0,.09)}
 for(const a of[367.4,375.4]){const q=place(a,16.5);if(q){q.B(S.met,0,0,1.15,.18,2.5,.18,DARK);q.post(0,0,.14)}}
 // ---- lights and signs of the crossing, the sign of the turn, the beam with cameras over both halves
 signalArm(place(66.2,KN(66)+.8),6.4,5.8);signalArm(place(74.6,KS(74)-.8,180),6.4,5.8);turnSign(place(30,MN(30)-1),{kind:'back'});
 cameraPortal(kit,at(197,KN(197)+.8),at(198,MID(198)),{side:-1,cams:[.08,.2,.36,.5,.62,.78,.9],bus:.28,posts:[[.45,.45,.43],[.45,.45,.43]],beam:[.4,.4,.38]});cameraPortal(kit,at(198,MID(198)),at(199,KS(199)-.8),{side:1,cams:[.14,.3,.46,.6,.8],posts:[[.45,.45,.43],[.45,.45,.43]],beam:[.4,.4,.38]});
 // ---- the mast of the power line beside 277 and the next one beyond the lake
 const M=[[359.6,31],[645,-222]],ends=M.map(p=>pylon(place(...p,48),{h:29,base:4.6}));{const a=at(...M[0]),b=at(...M[1]);if(here(...a)){const e=y(...b)-y(...a);for(const p of ends[0])wire(p,[p[0]+b[0]-a[0],p[1]+e,p[2]+b[1]-a[1]],7,.06,.9,16)}}
 // ---- the dead tracks and the wires along the lamps of the median
 for(const[a0,a1]of DRAWN)for(const s of[0,1])deadTrack(kit,at,a0,a1,TRACK(s),{top:.11});
 for(let i=0;i<TWINS.length;i++){const p=[TWINS[i],MID(TWINS[i])],m=TWINS[i+1];if(!m||!here(...at(...p)))continue;const r=[m,MID(m)];wire(loc(p,7.1),loc(r,7.1),1,.09,.9,6);wire(loc(p,6.2),loc(r,6.2),1.5,.12,.13,6)}
}
