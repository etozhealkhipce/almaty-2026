// Zone yassaui: Tole bi between Bauyrzhan Momyshuly and Yassaui, 483 m, both sides. Outlines, addresses, storeys, the stops: OpenStreetMap (December 2026).
// Looks from street photographs that were only looked at: KartaView drives 6142089 of 22 September 2022 (the whole northern half, 21 frames), 7764345 of 16 September 2023 and 8539721 of 25 January 2024 (the crossing with Momyshuly).
// Roofs, trees of the median, parked cars and all that lies south of the road: Esri World Imagery. Written by a = metres west along the street from (-10021, 2191) and b = metres north of that line: at(a, b).
// The halves of the road lie round b = 23.9 (ride west) and b = 2 (ride east), the side road of the north round b = 41. Format: README.md here.
// On no street photograph, therefore plain: the southern pavement, the ground floors of houses 1, 1A and 79A, the southern fuel station (its colours are not known), the towers 3 to 6, the low shed at a = 300.
import {F,L as PANEL} from './kit.js';import {C,r2,PALE,DARK,tools} from './republic-parts.js';
import {five,nine,board,walls,shopSigns,displayWindow,sign,streetObjects,roadSign,roadFrame,wallText,fuelCanopy,gasTank,cameraPortal,turnSign} from './street-kit.js';
const l0=Math.hypot(460,148),U=[-460/l0,148/l0],N=[-148/l0,-460/l0],A=[-10021,2191];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const WEST=Math.atan2(U[0],-U[1])*180/Math.PI,EAST=WEST+180,SOUTH=WEST-90;
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
const shed=(a0,a1,b0,b1,height,wall,o)=>({ring:flat(box4(a0,a1,b0,b1)),kind:1,lv:1,h:height,k:15,sd:.2,wall,shape:0,...o});
const tower=(sd,wall)=>F(sd,wall,{lv:12,h:38.9,shape:0}),yellow=(lv,wall,roof)=>({lv,kind:4,k:8,sd:.4,wall,h:lv===10?32.6:29.4,shape:0,roof});
export const houses=[
 // north, from the east: a kiosk, the round office house, the restaurant, the fuel station (built below), the hotel
 [...at(30,53),{lv:1,kind:1,k:4,sd:.3,wall:'#b9b3a6',h:3.7,shape:0}],[...at(42,93),{lv:3,kind:4,k:7,sd:.4,wall:'#cfc8b8',h:10.4,shape:0}],[...at(80,71),{lv:2,kind:1,k:4,sd:.3,wall:'#b79a6c',h:8.2,shape:0,roof:'#6f5a48'}],
 [...at(59,36),{gone:true,pass:true}],[...at(59,46),{gone:true}],[...at(89,51),{gone:true}],[...at(118,70),{lv:3,kind:4,k:8,sd:.5,wall:'#d5d0c4',h:10.8,shape:0}],
 // towers of twelve storeys: the first is of orange brick, the next ones grow grey; the two in the middle have seven
 [...at(160,72),tower(.7,'#b5826a')],[...at(152,104),tower(.62,'#a39683')],[...at(236,85),tower(.74,'#968a79')],[...at(368,88),tower(.66,'#a59985')],[...at(303,87),F(.6,'#b0a28c',{lv:7,h:23.2,shape:0})],[...at(306,103),F(.6,'#b0a28c',{lv:7,h:23.2,shape:0})],
 [...at(425,99),{lv:1,kind:1,k:3,sd:.4,wall:'#c6cbce',h:4.6,shape:0}],
 // south: the trade house, nine storeys behind it, the long slab with banks, the cafe
 [...at(40,-27),{lv:2,kind:1,k:7,sd:.4,wall:'#8d9a9c',h:7.8,shape:0}],[...at(40,-45),{lv:2,kind:1,k:7,sd:.5,wall:'#a5a69e',h:7.4,shape:0}],[...at(56,-56),nine({wall:'#a49a87',shape:0})],[...at(50.6,-24),{gone:true,pass:true}],[...at(50.6,-33),{gone:true}],[...at(29.4,-33.6),{gone:true,pass:true}],[...at(31.5,-31.5),{lv:1,kind:1,k:15,sd:.4,wall:'#8d9a9c',h:3.6,shape:0}],
 [...at(121,-47),five('panel',{wall:'#b9ad99',shape:0})],[...at(168,-103),five('panel',{wall:'#aea795',shape:0})],[...at(124,-85),five('panel',{wall:'#c0b093',shape:0})],[...at(188,-50),{lv:2,kind:1,k:8,sd:.4,wall:'#b7a084',h:7.4,shape:0,roof:'#8d8f8e'}],
 // the yellow block with blue bays, its lower wings under red roofs
 [...at(225,-41),yellow(10,'#c9a869','#80827f')],[...at(252,-43),yellow(9,'#c2a167','#8c3f3a')],[...at(279,-41),yellow(10,'#cbab70','#85868a')],[...at(278,-69),yellow(9,'#c5a56c','#8c3f3a')],[...at(223,-68),yellow(9,'#c4a266','#934540')],[...at(330,-71),yellow(9,'#c0a06e','#8a3d38')],
 // the southern fuel station (built below), a white office house, the supermarket, the round house under a red cone, nine storeys behind
 [...at(351,-20),{gone:true}],[...at(359,-46),{lv:3,kind:4,k:12,sd:.4,wall:'#d3d1ca',h:9.6,shape:0}],[...at(427,-45),{lv:2,kind:1,k:15,sd:.2,wall:'#d6d6d1',h:9,shape:0,roof:'#d9d8d2'}],[...at(459.5,-40),{lv:2,kind:1,k:8,sd:.4,wall:'#b39a80',h:6.8,shape:0,roof:'#565b5e'}],
 [...at(394,-73),nine({wall:'#9f9584',sd:.6,shape:0})]];
export const build=[
 shed(52.5,65.5,47.2,53.6,4.5,'#cfcbbd',{roof:'#3d6f9d'}),shed(28.5,49.6,-11.4,-20.1,4.6,'#56707a'),shed(296,306,-27,-36,3.4,'#b3a28a'),shed(337.4,347.6,-14,-25,4.1,'#c4c4bf',{roof:'#8f9190'})];

// ---------------------------------------------------------------- the ground
const G=(code,P,over=true)=>[code,R(P),null,over];
/** the map lays paths and ditches on the median and behind the northern kerb: the photographs show grass from kerb to kerb */
const GRASS=[[box4(30.6,106.9,5.8,18.9)],[box4(113,163.4,5.6,18.9)],[box4(168.4,458,5.6,19)],[box4(143.6,192,28.4,35.4)],[[[206,28.4],[458,28.4],[458,36.4],[320,36],[250,34.6],[222,31.4]]]].map(q=>G(0,q[0]));
/** the forecourt of the fuel station, a second row along the side road, places for cars on the south, the yard of the southern station */
export const wide=[R([[33.4,27.6],[33.4,48],[50,48],[50.4,54.2],[68.8,54.2],[68.8,43.4],[77.4,43.4],[77.4,30.4],[74.6,27.8]]),
 R([[262.4,39.8],[262.4,46.6],[264.4,48.4],[314.6,48.8],[316.4,47],[316.4,40.4]]),R([[324.6,40.8],[324.6,47],[326.6,48.8],[400,49.2],[401.8,47.4],[401.8,41.4]]),R([[408,41.6],[408,47.4],[410,48.8],[444,48.8],[448.4,46.6],[450,42.4]]),
 R([[111.4,-2],[113.6,-13.4],[133,-14],[136,-2]]),R([[145.6,-2],[147.4,-14],[161.6,-14],[164.6,-12],[164.6,-2]]),R([[347.8,-13],[347.8,-26],[371,-26],[371,-13]])];
export const inlay=[...GRASS,G(2,[[97.6,28.4],[97.6,33.2],[134,33.4],[136.4,31.2],[136.4,28.7]]),G(2,[[13.2,30.6],[13.2,38.2],[32.6,38.2],[32.6,30.6]])];
export const clear=[R(box4(30.6,107,5,19.4)),R(box4(112,164,5,19.4)),R(box4(167.6,459,5,19.4)),R(box4(96,205.6,28,37)),R([[205.6,28],[460,28],[460,37],[206,37]]),R(box4(14,97,28,58.6)),R(box4(222,462,36.8,50)),R(box4(110,137,-15,-2)),R(box4(145,165,-15,-2)),R(box4(27,51,-21,-10.6)),R(box4(335,372,-27,-12.4)),R(box4(294,308,-37,-26))];

// ---------------------------------------------------------------- green
const GAP=[[106,113.4],[161.8,169.6]],open=a=>GAP.some(g=>a>g[0]-1.6&&a<g[1]+1.6),PINES=[];
// two loose rows of pines on the median, old and young ones mixed, thinner towards Yassaui; a few elms have come up between them
for(const[b0,k]of[[9.4,1],[14.2,2]])for(let a=33+k*1.7;a<452;a+=3.6+h(a,k)*5.4+(a>400?4:0)){if(open(a)||h(a,k+2)<.1)continue;const q=h(a,k+4),b=b0+(h(a,k+6)-.5)*2.4;PINES.push([a,b,q>.9?8+h(a,9)*5:q<.22?5.2+h(a,9)*2.6:9.4+h(a,9)*7,q>.9?'elm':a>405&&q<.5?3:2])}
// north: old elms behind the kerb, maples between them and the side road, more of them before the towers
const ROW=[];for(let a=229;a<455;a+=4.8+h(a,11)*7.4)ROW.push([a,30.5+h(a,12)*1.1,h(a,13)>.32?12+h(a,14)*5.5:7+h(a,14)*3.6,h(a,13)>.32?'street':'elm']);
for(let a=259;a<452;a+=6.4+h(a,15)*8.6)ROW.push([a,33.2+h(a,16)*1.7,6.6+h(a,17)*5.4,h(a,18)>.8?'oak':'elm']);
for(const[a0,a1,b0,b1,s]of[[228,250,47,50,7],[264,314,56.4,60,6.6],[327,394,56.8,61,7],[146,180,37.6,46,5.6],[186,200,37.4,45,6.4],[114,131,37,46.5,4.8],[70,79,43,55,4.6]])for(let a=a0+h(a0,20)*2;a<a1;a+=s*(.6+h(a,21)*.9))ROW.push([a,b0+(b1-b0)*h(a,22),7+h(a,23)*7,h(a,24)>.86?'birch':'elm']);
const SOUTHERN=[[74.6,-13.8,9.5,'elm'],[78.9,-20.4,12,'elm'],[86.2,-15.6,8,'birch'],[92.8,-23.8,13,'elm'],[97.4,-13.2,10.5,'elm'],[104.6,-19.4,11.5,'elm'],[108.2,-26.8,9,'elm'],[118.4,-20.2,12.5,'elm'],[128.6,-23.4,10,'elm'],[141.4,-17.8,9,'elm'],[152.6,-20.6,11,'elm'],
 [172.4,-14.6,8.5,'elm'],[178.2,-20.8,10,'elm'],[186.4,-13.4,7,3],[191.8,-22.6,11.5,'elm'],[243.6,-13,9,'elm'],[262.2,-12.6,11,'elm'],[281.6,-13.2,8,'elm'],[301.4,-22.4,7,'elm'],
 [377.8,-17,10,'elm'],[384.2,-16.6,7.5,3],[391.6,-17.2,9,3],[400.4,-16.4,11,3],[409.8,-17.4,8,'elm'],[418.6,-16.2,7,3],[431.2,-17.2,12,'elm'],[440.6,-16.8,9.5,3],[448.2,-17.2,8,3]];
/** bushes between the old trunks, never two of one size */
const BUSHES=[[284.6,31.4,1.6],[287.2,32.2,2],[289.9,31.2,1.3],[318.4,32,1.8],[346.8,31.3,1.4],[349,32.4,2.1],[371.2,31.6,1.7],[394.8,32,1.9],[397.4,31.2,1.4],[427.4,32.4,1.8],[443.2,31.4,1.5]];
export const lampSpots=[101.6,147.4,217.4,247.6,291.8,333.4,374.2,419.6,454.8];
const POSTS=[...lampSpots.map(a=>[a,29.9]),[408,17],[408,30.6],[31.4,17.2],[31.4,30.2],[461,30.2],[33.6,12]],free=([a,b])=>!POSTS.some(p=>Math.hypot(p[0]-a,p[1]-b)<1.7);
export const trees=[...PINES,...ROW,...SOUTHERN,...BUSHES.map(p=>[...p,4])].filter(free).map(([a,b,...o])=>[...at(a,b),...o]);
/** clipped hedges along the kerb of the northern half: a few low blocks in the east, one long row in the middle, broken again in the west. [from, to, height] */
const HEDGES=[[60.4,64.2,1.2],[92,96.4,1.3],[119.4,128.6,1.55],[131,133.4,1.1],[176.4,181.8,1.5],[184.2,190.6,1.35],[198.4,219.6,1.5],[220.8,247,1.4],[248.6,262.4,1.55],[264.6,286.4,1.45],[289.8,301,1.6],[303.4,306.6,1.2],[311.4,322.8,1.5],[326.6,330.2,1.15],[334.2,341,1.5],[343.4,346,1.25],[351.8,355.4,1.45],[357.6,366,1.5],[369.8,381.6,1.4],[388.2,404.6,1.55],[411.4,414.8,1.8],[423.2,430.4,1.7],[433,439.8,1.9],[443.6,452,1.75]];
export const fences=[...HEDGES.map(([a,b,k])=>({kind:2,h:k,P:R([[a,16.7],[b,16.7]])})),
 // seen in the gaps: shorter ones along the southern kerb
 ...[[205.4,214,1.3],[238.2,249.6,1.4],[276,283.4,1.2],[318.6,331,1.35],[372.4,380.2,1.3]].map(([a,b,k])=>({kind:2,h:k,P:R([[a,7.6],[b,7.6]])})),
 {kind:2,h:2.5,P:R([[78.6,35.4],[78.6,43.6]])},
 // solid only, the picture is drawn below: tank and pumps
 {kind:5,h:2.4,P:R([[69.6,40.4],[74.8,40.4]])},{kind:5,h:1.5,P:R([[55.4,42.2],[62.6,42.2]])},{kind:5,h:1.5,P:R([[354.4,-19.4],[361.6,-19.4]])}];

// ---------------------------------------------------------------- what stands on it
/** tall posts with two arms on the northern kerb */
export const median=[{x0:-10480,x1:-10090,a:Math.atan2(N[1],N[0]),at:lampSpots.map(a=>at(a,29.9))}];
export const boards=[board(at(33.6,12),WEST,4,1),board(at(22.6,35.2),WEST,1,1)];
export const masts=[[...at(461,30.2),WEST,8]];
export const things=[[...at(108.4,32.3),SOUTH,'stop'],[...at(113.2,31.9),SOUTH,'bin'],[...at(395.4,-7.6),SOUTH+180,'bin'],[...at(17.4,36.8),SOUTH,'bin']];
const ROWCARS=[];for(let a=265;a<443;a+=5.5+h(a,31)*2.6)if(h(a,32)>.24&&!(a>312&&a<328)&&!(a>398&&a<411))ROWCARS.push([a,46.9+(h(a,33)-.5)*.5,h(a,34)>.3?1:-1,0]);
const slant=(a0,a1,b,s,skew)=>{const o=[];for(let a=a0;a<a1;a+=s)if(h(a,35)>.22)o.push([a,b+(h(a,36)-.5)*.7,skew,-1]);return o};
export const cars=[...ROWCARS,...slant(117,132,-9.6,2.9,.35),...slant(149.6,161,-9.4,2.9,-.2),[37.6,44.6,.1,1],[40.6,44.2,.1,1],[46.6,43.8,.15,-1]].map(([a,b,p,q])=>{const l=Math.hypot(p,q);return[...at(a,b),+((U[0]*p+N[0]*q)/l).toFixed(3),+((U[1]*p+N[1]*q)/l).toFixed(3)]});
const paint=(p,q,w=.12,kind=0,v)=>{const a=at(...p),b=at(...q),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),(b[0]-a[0])/l,(b[1]-a[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
/** the letter of the bus lane, read by those who ride west */
const letter=a=>[paint([a,27],[a-3.4,26.4],.22),paint([a,27],[a-3.4,27.6],.22),paint([a-2.3,26.6],[a-2.3,27.4],.3)];
export const marks=[...[[62,25.6,5.4,1.6,.34],[96,21,3.2,2.1,.3],[158,24.6,7,1,.38],[236,20.6,4,1.8,.3],[312,23.2,8.4,.9,.36],[391,20.4,1.6,.9,.62],[394,25,1.7,.9,.6],[436,24.4,5,2,.34],[78,2.4,6,1.4,.36],[139,.2,3.6,2.2,.32],[214,3.4,7.6,1,.38],[268,-.6,4.2,1.8,.34],[352,2.6,6.4,1.2,.36],[438,.4,3.8,2,.32]].flatMap(([a,b,l,w,v])=>[paint([a-l/2,b],[a+l/2,b],w,2,v),...[-1,1].map(s=>paint([a-l/2,b+s*w/2],[a+l/2,b+s*w/2],.05,2,.75))]),
 ...[[[182,28],[183,25],[182.4,22],[183.6,19.6]],[[276,27.4],[280,27],[285,27.6]],[[330,5.6],[330.8,2.6],[330.2,-.8]]].flatMap(P=>P.slice(1).map((p,i)=>paint(P[i],p,.045,2,.7))),...[212,296,352,428].flatMap(letter)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={eastR:onWall([80,71],[59.4,59.9],[58.8,81.1]),southR:onWall([80,71],[101.1,60.4],[63.4,59.1]),fuelS:onWall([59,52],[65.5,47.2],[52.5,47.2]),fuelE:onWall([59,51],[52.5,47.2],[52.5,53.6]),round:onWall([42,93],[52.9,76.4],[36.7,76]),hotel:onWall([118,70],[126.8,65.2],[113.9,61.1]),
 pavN:onWall([39,-15],[28.5,-11.4],[49.6,-11.4]),pavE:onWall([39,-15],[28.5,-20.1],[28.5,-11.4]),h1:onWall([121,-47],[81,-41.1],[160.7,-41.3]),cafe:onWall([188,-50],[179.8,-37.6],[195.5,-37.2]),
 n90a:onWall([225,-41],[217.3,-31.8],[223.9,-32.1]),n90b:onWall([225,-41],[223.8,-33.2],[233.1,-33.4]),n89:onWall([252,-43],[233.3,-37.1],[271.2,-37.8]),n88b:onWall([279,-41],[271.6,-33.8],[280.2,-34]),n88a:onWall([279,-41],[280.2,-31.7],[286.5,-31.9]),
 shopS:onWall([342,-20],[337.4,-14],[347.6,-14]),office:onWall([359,-46],[352.7,-32.7],[365.1,-32.6]),market:onWall([427,-45],[411.2,-28.5],[442.2,-27.8]),marketE:onWall([427,-45],[411.9,-61.4],[411.2,-28.5])};
const RED=C('#a8231f'),GREEN=C('#3f8a3c'),SAND=C('#c0a274'),BROWN=C('#4d3322'),CREAM=C('#d3c6a4'),CONCRETE=C('#8f8c86'),SHUTTER=C('#6e7276'),BLUE=C('#2456a6'),GLASS=[.02,.085,.32];
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad,house,drum}=tools(kit);
 // ---- the restaurant: brown windows over a red cloth, a heavy gable of yellow plaster to Momyshuly
 {const W=wall('eastR');if(W){const L=W.L,n=[W.nx,0,W.nz],b=[-W.nx,0,-W.nz];W.B(S.met,L/2,5.5,.07,L-5,2.9,.12,BROWN);for(let k=0;k<=9;k++)W.B(S.trim,2.5+(L-5)*k/9,5.5,.15,.16,2.9,.1,SAND.map(v=>v*.55));
  W.B(S.trim,L/2,7.6,.32,L+.7,.5,.7,SAND);W.B(S.trim,L/2,8.05,.16,L+.4,.4,.4,CREAM);const T=[[.4,8.2],[L-.4,8.2],[L*.71,11],[L*.29,11]],f=(o,m,c)=>quad(S.trim,...T.map(([u,v])=>W.at(u,v,o)),m,c);f(.1,n,SAND);f(-.5,b,SAND.map(v=>v*.7));
  for(const[i,j]of[[1,2],[2,3],[3,0]]){const[p,q]=[T[i],T[j]],m=i===2?[0,1,0]:[(i===1?1:-1)*W.nz*.6,.8,(i===1?-1:1)*W.nx*.6];quad(S.trim,W.at(...p,.3),W.at(...q,.3),W.at(...q,-.6),W.at(...p,-.6),m,CREAM);quad(S.trim,W.at(...p,.3),W.at(...q,.3),W.at(q[0],q[1]-.35,.3),W.at(p[0],p[1]-.35,.3),n,CREAM)}
  for(let k=0;k<12;k++){const t=k*Math.PI/6,v=t+Math.PI/6,p=(e,r)=>W.at(L/2+Math.cos(e)*r,9.5+Math.sin(e)*r,.16);quad(S.trim,p(t,.72),p(v,.72),p(v,.95),p(t,.95),n,SAND.map(c=>c*.7))}
  sign(kit,W,L/2,8,11.5,{text:'РЕСТОРАН',color:RED,height:1,offset:-.1});W.B(S.met,L/2,3.35,.75,L+1.4,.85,1.5,RED);sign(kit,W,L*.62,8.5,3.35,{text:'Самса • Лагман',color:RED,height:.8,offset:1.52,depth:.06});
  for(const[u,w,t]of[[3.4,4.4,'cafe'],[9.4,5.2,'food'],[16.6,5.6,'cafe']])displayWindow(kit,W,u,w,{trade:t})}
  const V=wall('southR');if(V){V.B(S.trim,V.L/2,7.95,.24,V.L+.5,.42,.6,CREAM);for(let k=0;k<11;k++)V.B(S.met,2.2+k*3.32,5.6,.07,1.15,2.1,.12,BROWN);V.B(S.met,V.L-7,3.35,.6,14.2,.8,1.2,C('#b9a79a'));V.B(S.met,V.L-7,2.98,1.2,14.2,.12,.05,RED);sign(kit,V,11,5.4,3.5,{text:'Асхана',color:RED,height:.8});for(const[u,w,t]of[[4,3,'cafe'],[10.6,3.4,'food'],[26.6,4.4,'cafe'],[33,4.4,'cafe']])displayWindow(kit,V,u,w,{trade:t})}}
 // ---- the northern fuel station: a white canopy with a green line, the shop, a car wash behind grey shutters, the tank for gas
 {const q=fuelCanopy(place(59,42.2),{l:13.4,w:9.4,posts:[[-4.2,-2.6],[4.2,-2.6],[-4.2,2.6],[4.2,2.6]],pumps:[-2.2,2.2]});if(q){q.B(S.met,-6.78,-3.1,5.3,.16,1.7,2.9,DARK,true);const d=q.dir(-1,0);wallText(kit,{at:(u,v,o)=>q.p(-6.86-o,u,v),nx:d[0],nz:d[2]},'АЗС',-3.1,5.3,.8,[.6,.72,.6]);for(const v of[-4.25,-1.95])for(let k=0;k<3;k++)q.B(S.met,-6.88,v,4.85+k*.45,.04,.16,.24,[.05,.62,.12],true)}}
 {const W=wall('fuelS');if(W){W.B(S.met,W.L/2,4.05,.12,W.L+.3,.62,.3,GREEN);W.B(S.met,W.L/2,4.44,.12,W.L+.4,.18,.36,PALE);for(const[u,w]of[[3,3.6],[10,3.6]])displayWindow(kit,W,u,w,{trade:'food',frame:C('#2f6e3a')});W.B(S.met,6.4,1.15,.1,1.5,2.3,.1,C('#2f6e3a'));W.B(S.gl,6.4,1.2,.16,1.2,2,.04,[.05,.075,.09])}
  const E=wall('fuelE');if(E){E.B(S.met,E.L/2,4.05,.12,E.L+.3,.62,.3,GREEN);E.B(S.met,E.L/2,4.44,.12,E.L+.4,.18,.36,PALE);wallText(kit,E,'АВТОМОЙКА',E.L/2,4.05,.42,[.62,.05,.04],{offset:.3});for(const u of[1.75,4.75]){E.B(S.met,u,1.45,.05,2.6,2.9,.1,SHUTTER);for(let k=0;k<9;k++)E.B(S.met,u,.3+k*.3,.11,2.5,.03,.02,SHUTTER.map(v=>v*.6))}}}
 gasTank(place(72.2,40.4),5.2,1);
 // ---- the round office house, the white front of the hotel
 {const W=wall('round');if(W){W.B(S.trim,W.L/2,10,.35,W.L+.8,.7,.9,PALE);displayWindow(kit,W,4.6,4.4,{trade:'office'});displayWindow(kit,W,11.4,4.4,{trade:'bank'});sign(kit,W,8,5.6,3.7,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:BLUE})}
  const V=wall('hotel');if(V){V.B(S.trim,V.L/2,3.5,.7,V.L,.22,1.5,PALE);V.B(S.trim,V.L/2,10.7,.2,V.L+.4,.3,.5,PALE);displayWindow(kit,V,3.2,3,{trade:'office'});displayWindow(kit,V,10,3,{trade:'cafe'});for(const u of[.5,V.L-.5])V.B(S.trim,u,1.7,1.25,.28,3.6,.28,PALE)}}
 // ---- the pavilion of the trade house: grey-green boards, a white and blue strip under red letters
 {const W=wall('pavN');if(W){W.B(S.met,W.L/2,4.15,.28,W.L+.6,.95,.6,PALE);W.B(S.met,W.L/2,3.62,.3,W.L+.6,.22,.62,BLUE);wallText(kit,W,'САУДА ҮЙІ',W.L/2,5.15,.85,RED,{offset:.1});W.B(S.met,W.L/2,4.67,.06,W.L*.42,.08,.16,DARK);
  for(const[u,w,t]of[[2.8,3.6,'office'],[7.6,3.6,'food'],[17.8,4.6,'clothes']])displayWindow(kit,W,u,w,{trade:t});W.B(S.met,12.4,1.2,.08,2.2,2.4,.12,DARK);W.B(S.gl,12.4,1.25,.16,1.9,2.1,.04,[.05,.075,.09]);sign(kit,W,5,5,4.15,{text:'Телефоны • Ремонт',color:C('#1f7f92'),height:.7,offset:.62,depth:.06});sign(kit,W,17.6,4.6,4.15,{text:'ДОНЕР',color:RED,height:.7,offset:.62,depth:.06})}
  const E=wall('pavE');if(E){E.B(S.met,E.L/2,4.15,.28,E.L+.6,.95,.6,PALE);E.B(S.met,E.L/2,3.62,.3,E.L+.6,.22,.62,BLUE);displayWindow(kit,E,2.6,3,{trade:'bakery'});displayWindow(kit,E,6.4,3,{trade:'food'});sign(kit,E,4.4,4.8,4.15,{text:'НАУБАЙХАНА • ПЕКАРНЯ',color:C('#8a5a24'),height:.7,offset:.62,depth:.06})}}
 // ---- house 1: banks and a chemist in flats of the ground floor, each with a front of its own
 {const W=wall('h1');if(W){const f=(u,w,text,c,t)=>{W.B(S.trim,u,1.5,.05,w+1.2,3.4,.1,c.map(v=>.12+v*.35));displayWindow(kit,W,u-w*.22,w*.5,{trade:t});sign(kit,W,u,w,3.3,{text,color:c,height:.75})};
  f(4,4.6,'ДҮКЕН • МАГАЗИН',C('#7a5a2c'),'showcase');f(20.4,6.4,'БАНК',C('#1d6b46'),'bank');f(29.4,5.6,'БАНКОМАТ 24',C('#9c2a25'),'bank');f(47.4,6.2,'ДӘРІХАНА • АПТЕКА',C('#2f7d4d'),'pharmacy');shopSigns(kit,wall,[['h1',60.8,66.6,2.9,1.1,C('#2b4f8a')]]);f(63.6,5,'Телефоны • Ремонт',C('#2b4f8a'),'office')}}
 {const W=wall('cafe');if(W){for(const[u,w]of[[2.8,3.4],[12.8,3.8]])displayWindow(kit,W,u,w,{trade:'cafe'});sign(kit,W,W.L/2,6,3.6,{text:'Дәмхана',color:C('#7d2f22'),height:.95});W.B(S.trim,W.L/2,7.2,.2,W.L+.4,.3,.5,CREAM)}}
 // ---- the yellow block: bays of blue glass from the second storey to the top, cream belts, a stepped cornice
 const bay=(n,u,w,floors,d=.75)=>{const W=wall(n);if(!W)return;const F0=3.95,f=3.17;for(let k=0;k<floors-1;k++){const y=F0+k*f;W.B(S.trim,u,y+.35,d/2,w+.12,.85,d+.1,CREAM);W.B(S.gl,u,y+1.95,d/2,w-.1,2.35,d-.1,GLASS)}W.B(S.trim,u,F0+(floors-1)*f+.15,d/2+.1,w+.5,.4,d+.3,CREAM);for(const e of[-1,1])W.B(S.trim,u+e*w/2,F0+(floors-1)*f/2,d/2,.14,(floors-1)*f,d+.06,CREAM)};
 bay('n90a',3.3,4.6,10,1);bay('n90b',5.4,3.2,10);bay('n88a',3.1,4.4,10,1);bay('n88b',3.6,3.2,10);for(const u of[5.4,14.4,23.6,32.8])bay('n89',u,3,9);
 for(const[n,H]of[['n90a',32.6],['n90b',32.6],['n88a',32.6],['n88b',32.6],['n89',29.4]]){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,H-.3,.3,W.L+.5,.5,.6,CREAM);W.B(S.trim,W.L/2,H-.85,.16,W.L+.3,.5,.34,CREAM);W.B(S.trim,W.L/2,3.75,.09,W.L,.3,.2,CREAM);W.B(S.trim,W.L/2,.2,.06,W.L,1.2,.14,C('#7a6f62'))}
 // ---- the southern fuel station, the office house, the supermarket, the cone over the round house
 fuelCanopy(place(358,-19.4),{l:18,w:9.4,line:C('#8b9094'),posts:[[-6,-2.6],[6,-2.6],[-6,2.6],[6,2.6]],pumps:[-2.4,2.4]});
 {const W=wall('shopS');if(W){W.B(S.met,W.L/2,3.75,.1,W.L+.2,.5,.26,C('#8b9094'));displayWindow(kit,W,3,3.6,{trade:'food'});W.B(S.met,7.6,1.15,.08,1.3,2.3,.1,DARK)}}
 {const W=wall('office');if(W){displayWindow(kit,W,3,3.4,{trade:'clinic'});displayWindow(kit,W,9.4,3.4,{trade:'office'});sign(kit,W,6.2,4.6,3.5,{text:'ОПТИКА',color:C('#1c4e92'),height:.8})}}
 {const W=wall('market');if(W){W.B(S.met,W.L/2,8.55,.12,W.L+.3,.7,.3,BLUE);for(let k=1;k<10;k++)W.B(S.met,W.L*k/10,6.3,.03,.05,3.7,.05,C('#a9aaa6'));for(let k=0;k<6;k++)displayWindow(kit,W,3.2+k*4.9,k===2?3:4.2,{trade:['food','bakery','showcase','food','cafe','food'][k],top:3.3});W.B(S.met,W.L/2,3.95,.9,W.L-2,.3,1.8,PALE);for(const u of[1.6,W.L/2-4,W.L/2+4,W.L-1.6])W.B(S.met,u,1.8,1.6,.16,4,.16,CONCRETE);sign(kit,W,W.L/2,11,6.1,{text:'СУПЕРМАРКЕТ',color:BLUE,height:1.35});W.B(S.trim,W.L/2,.1,.06,W.L,1,.12,CONCRETE)}
  const E=wall('marketE');if(E){E.B(S.met,E.L/2,8.55,.12,E.L+.3,.7,.3,BLUE);for(let k=1;k<10;k++)E.B(S.met,E.L*k/10,4.2,.03,.05,7.8,.05,C('#a9aaa6'));E.B(S.met,25,1.4,.06,3.2,2.8,.1,SHUTTER);E.B(S.trim,E.L/2,.1,.06,E.L,1,.12,CONCRETE)}}
 {const c=at(459.9,-39.4),H=house(...c);if(H){drum(H,...c,S.trim,8,6.75,.3,10.4,C('#8d4a44'),20);drum(H,...c,S.trim,8,6.55,8,6.75,CREAM,20);drum(H,...c,S.trim,7,6.55,8,6.55,CREAM.map(v=>v*.6),20)}}
 // ---- over the road: the beam with cameras at Momyshuly, the lattice that keeps tall lorries out, the beam over Yassaui
 cameraPortal(kit,at(31.4,17.2),at(31.4,30.2),{side:1,cams:[.24,.36,.44,.6,.72,.8],light:-.02,bus:.78,posts:[C('#b9bab6'),C('#a39c90')],beam:C('#5a3f33')});
 cameraPortal(kit,at(473,13.2),at(492.6,13.2),{side:-1,cams:[.1,.16,.3,.34,.5,.56,.7,.78],posts:[C('#a39c90'),C('#a39c90')],beam:C('#4b4a48')});
 roadFrame(kit,at(408,17),at(408,30.6),{legs:CONCRETE,foot:CONCRETE,bays:12});
 {const q=place(408,23.2);if(q){const f=(r0,r1,o,c)=>{for(let k=0;k<12;k++){const t=k*Math.PI/6,v=t+Math.PI/6,p=(e,r)=>[-o,Math.cos(e)*r,8.65+Math.sin(e)*r];q.Q(S.met,[p(t,r0),p(v,r0),p(v,r1),p(t,r1)],[-1,0],c);q.Q(S.met,[p(t,r0),p(v,r0),p(v,r1),p(t,r1)].map(([u,...e])=>[-.37,...e]),[1,0],CONCRETE)}};f(0,.44,.42,PALE);f(.44,.6,.42,RED);const d=q.dir(-1,0);wallText(kit,{at:(u,v,o)=>q.p(-.45-o,u,v),nx:d[0],nz:d[2]},'4,5',0,8.65,.34,DARK,{offset:0})}}
 // ---- signs of the turns through the median, the crossings, the bus lane
 turnSign(place(114.4,17.2),{kind:'ahead'});turnSign(place(171,17.2),{kind:'back'});turnSign(place(105.2,7.2),{kind:'back',g:1});roadSign(place(138.6,29.6),{kind:'bus',h:2.7});roadSign(place(104.4,29.7),{kind:'bus',h:2.7});roadSign(place(18.6,30.6),{h:2.7});roadSign(place(463.6,30.6),{h:2.7});roadSign(place(462.4,-5.6),{h:2.7,g:1})}
