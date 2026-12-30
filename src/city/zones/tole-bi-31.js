// Zone mikro: Tole bi from Yassaui west to the bend where the new road leaves the old one, 440 m, both sides. Outlines and addresses, the masts of the 220 kV line, the new road: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 6142089 of 22 September 2022 (rides west on the northern half, 27 frames of this piece), the front of the market of car parts on a newspaper's picture (2023 or later),
// the house 30А on six pictures of a housing catalogue (2014 and later), Esri World Imagery (already with the road works) for roofs, hedges, rows of cars and all that lies south of the road.
// Written by a = metres west along the street from (-10481, 2339) and b = metres north of that line: at(a, b). The halves of the road lie round b = 23 (west) and b = 1.5 (east) as far as a = 270, then they bend to the south.
// Two pictures of Commons show 2026: the new road from its south-western end (19 September: red cycle surface beside grey paving, bare earth, new lamps on every kerb) and Yassaui with the eastern side of the market.
// On no picture, therefore plain: the fronts of 1Б, 2, 30/1 and 30/2, the pumps, the sheds behind the car park. Format: README.md here.
import {HALL} from './kit.js';import {C,r2,PALE,DARK,tools,bare} from './republic-parts.js';
import {nine,five,door,board,bench,bin,walls,sign,wallText,awning,displayWindow,streetObjects,roadSign,roadPaint,pylon,noStopSign,barFrame,canopy,frame,rect,vol} from './street-kit.js';
const A=[-10481,2339],LEN=Math.hypot(382,117),U=[-382/LEN,117/LEN],N=[-117/LEN,-382/LEN];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const head=(u,n)=>(Math.atan2(U[0]*u+N[0]*n,-(U[1]*u+N[1]*n))*180/Math.PI+360)%360,WEST=head(1,0),EAST=head(-1,0),NORTH=head(0,1),SOUTH=head(0,-1);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
// the kerbs of the map, read off across the street: a, southern kerb, the two kerbs of the median, northern kerb
const T=[[14,-3.7,7.3,18.6,28.9],[30,-3.8,7.3,18.2,28.8],[50,-4,7,18,28.5],[90,-3.8,6.8,17.8,28.3],[130,-4.5,6,18,28.5],[170,-4.8,5.8,18.2,28.6],[210,-5.8,4.8,18,28.3],[250,-6,4.5,18.3,28.5],[270,-7.3,3.6,18,28.5],[290,-9.3,1,17.3,27.8],
 [310,-11.5,-1.3,14.5,25.5],[330,-16,-5,9.8,20.5],[350,-21.8,-10.8,2.8,14.8],[370,-28.3,-17.8,-2.5,8.3],[390,-35.8,-24.3,-9.8,1.5],[400,-40.5,-29,-13.5,-2.3],[410,-45.3,-33.8,-17,-6],[420,-49.8,-38,-20.8,-9.3],[430,-54.8,-43,-24.3,-13],[440,-59,-47.5,-28.3,-16.4],[450,-64,-52,-33.3,-21.5]];
const read=k=>a=>{let i=0;while(i<T.length-2&&T[i+1][0]<a)i++;const p=T[i],q=T[i+1];return p[k]+(q[k]-p[k])*(a-p[0])/(q[0]-p[0])},[KS,MS,MN,KN]=[1,2,3,4].map(read);
/** a ring along the street between two of those lines */
const band=(a0,a1,f,g)=>{const K=[a0,...T.map(t=>t[0]).filter(a=>a>a0+1&&a<a1-1),a1];return[...K.map(a=>[a,f(a)]),...[...K].reverse().map(a=>[a,g(a)])]};

// ---------------------------------------------------------------- houses
const shed=(a0,a1,b0,b1,height,wall,o)=>({ring:flat(box4(a0,a1,b0,b1)),...HALL(height,wall,{kind:1,shape:0,...o})}),shop=(a0,a1,b0,b1,height,wall,o)=>({ring:flat(box4(a0,a1,b0,b1)),kind:1,lv:1,h:height,k:4,sd:.3,wall,shape:0,...o});
const gone=(...P)=>P.map(p=>[...at(...p),{gone:true}]);
export const houses=[
 // north: the market of car parts (its front is drawn below), the pink house under a red roof, sheds and workshops
 [...at(87,150),{lv:2,kind:1,k:15,sd:.2,wall:'#c9b98a',h:7.6,shape:0,roof:'#7f958f'}],
 [...at(170,104),{lv:3,kind:3,k:13,sd:.4,wall:'#d49a88',h:11.4,shape:2,roof:'#96403a'}],[...at(190,102),HALL(6.4,'#a7877a',{kind:1,shape:0,roof:'#8a4038'})],
 [...at(157,143),{lv:3,kind:3,k:13,sd:.6,wall:'#c8b18f',h:10.2,shape:1,roof:'#7d4a3c'}],[...at(269.5,92.6),shopLook('#b9bab4',4.2,'#99a39d')],[...at(260,107),{lv:3,kind:3,k:13,sd:.3,wall:'#c4b49a',h:10,shape:1,roof:'#8a9a98'}],
 [...at(301,111),HALL(6.8,'#c7a98a',{kind:1,shape:2,roof:'#b4573f'})],...gone([215,107],[340,108.6]),
 // south: the trade house of four storeys, the slabs of nine; 32 stands with its bare end to those who come from the city
 [...at(65,-40),{lv:4,kind:1,k:12,sd:.42,wall:'#b7b1a4',h:14.2,shape:0,shops:1}],
 [...at(80,-78),nine({wall:'#aa9c88',sd:.72,shape:0})],[...at(300,-47),nine({wall:'#a38d78',sd:.6,shape:0})],[...at(348,-113),nine({wall:'#b3a593',sd:.8,shape:0})],
 ...gone([208.2,-87.6],[201.8,-37.8]),/* the canopy of the map is an open roof */[...at(202,-26.2),{gone:true,pass:true}],
 [...at(299,-132),five('panel',{wall:'#b7ab98',sd:.7,shape:0})],[...at(415,-107),{lv:3,kind:4,k:4,sd:.4,wall:'#c0b7a6',h:10.4,shape:0,roof:'#84857f'}],
 [...at(174,-75),{lv:3,kind:4,k:12,sd:.5,wall:'#8f8e8a',h:10.6,shape:0,roof:'#77787a'}],[...at(229.8,-56),shopLook('#aca595',4,'#83837d')],
 /* yellow plaster, a dark hip roof on the lower one */[...at(362,-60),{lv:1,kind:1,k:4,sd:.5,wall:'#cdb981',h:4.8,shape:1,roof:'#4e463f'}],[...at(385,-90),{lv:2,kind:1,k:4,sd:.3,wall:'#d0bd88',h:6.8,shape:0,roof:'#8b8a83',plinth:C('#7d4638')}]];
function shopLook(wall,height,roof){return{lv:1,kind:1,k:4,sd:.3,wall,h:height,shape:0,roof}}

// the house 30А: white between two red stairs, two red storeys at the foot, yellow corners at the top
const ALEM=frame(at(180.4,-100),at(227,-63.7),14.7),WHITE='#d9d5ca',RUST='#8c3a33',SUN='#d3ab57';
const alem=[vol(ALEM,rect(-29.4,29.4,-7.35,7.35),28.6,9,11,WHITE,{kind:3,sd:.5,far:{k:11,lv:9,h:28.6,wall:'#cbb5a4'}}),vol(ALEM,rect(-29.58,29.58,-7.53,7.53),6.4,2,11,RUST,{kind:3,sd:.5}),
 ...[[-17,-11.4],[12.6,18.2]].map(([p,q])=>vol(ALEM,rect(p,q,-8,8.5),30.8,9,11,RUST,{kind:3,sd:.4})),
 ...[[-29.56,-22.6],[-8.6,-1.4],[22.4,29.56]].map(([p,q])=>vol(ALEM,rect(p,q,-7.5,7.5),28.75,9,11,SUN,{kind:3,sd:.5,min:22.4}))];
// the market of car parts: a drum of blue glass in the middle of the front, low rows of shops before the wings
const DRUM=[87,113.6,15.6],arc=Array.from({length:13},(_,i)=>{const t=Math.PI*(1.13+.74*i/12);return[DRUM[0]+Math.cos(t)*DRUM[2],DRUM[1]+Math.sin(t)*DRUM[2]]});
export const build=[...alem,
 {ring:flat([...arc,[101,111.5],[73,111.5]]),kind:1,lv:3,h:12.6,k:5,sd:.55,wall:'#27558f',shape:0,roof:'#6f8793'},
 shop(104.6,126,100.4,108.7,4.1,'#a98d63',{roof:'#8da098'}),shop(48,69.6,101.6,108.7,4.1,'#6e3a34',{roof:'#8da098'}),
 shed(196.3,232.4,90.6,121,7.2,'#bcbdb7',{roof:'#a9b1ac'}),shed(234.6,246.6,90.4,116,6,'#8b9090',{roof:'#5b6364'}),shop(248.4,259.2,90.2,97.2,4.4,'#b0a996',{roof:'#5f6666'}),
 shed(319.6,343.6,95.4,120,6.6,'#d3cbb6',{roof:'#7d3a37'}),shed(343.8,356.6,95.6,120,6.6,'#c9c6ba',{roof:'#2f4f9b'}),shed(133.6,140.2,82.6,108,4.4,'#b9bcb4',{roof:'#a4afa9'}),
 // south: a row of kiosks before the grove, the shop of the fuel station, a store behind it
 shop(131,151.4,-22,-18.6,3.2,'#a39d8d',{roof:'#b7bab5'}),shop(196,207.8,-44.2,-32.2,4.2,'#c3c4be',{roof:'#8e9a9a'}),shop(229.2,239.2,-43.6,-34,4.6,'#a9a594',{roof:'#919b9b'})];
export const fronts=[door(at(80.7,-30.2),26),door(at(273.4,-38.9),0)];

// ---------------------------------------------------------------- the ground
const G=(code,P,over=true)=>[code,R(P),null,over];
/** the map draws a ditch and a path on the median and a second pavement behind the southern kerb: there is grass on the pictures and one pavement before the houses */
const inner=top=>[a=>KS(a)-1.7,()=>top];
const DUST=[118,102,78,255],RED_WAY=[108,60,48,255],WALKS=[[310,-20.6],[346,-28.6],[350,-30],[360,-33.2],[370,-37],[380,-40.4],[390,-44.6],[400,-49],[410,-53.2],[420,-57.4],[430,-61.7],[440,-66]],walk=a=>{let i=0;while(i<WALKS.length-2&&WALKS[i+1][0]<a)i++;const p=WALKS[i],q=WALKS[i+1];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
/** the new road: bare earth between its halves and beside them, one walk with the red cycle surface, that the next piece goes on with */
const earth=(a0,a1,f,g)=>[12,R(band(a0,a1,f,g)),DUST,true];
export const inlay=[earth(309,444,MS,MN),earth(349,443,a=>walk(a)+2.6,a=>KS(a)-2.4),[8,R([...band(349,440,a=>walk(a)+1.2,a=>walk(a)+3.1).reduce((o,p,i,P)=>(i===P.length/2&&o.push([445.15,-67.29],[445.68,-65.47]),o.push(p),o),[])]),RED_WAY,true],
 G(0,band(16.4,85.6,MS,MN)),G(0,band(90,261.6,MS,MN)),G(0,[[261.6,2],[261.6,18.6],[272,18.6],[272,2]]),G(0,band(276.5,297.4,MS,MN)),G(0,band(262,296.6,a=>KS(a)-2.4,a=>a<272?-13.7:-13.7-(a-272)*.13)),
 ...[[14,70,-10.1],[77,85.6,-10.1],[90,157,-10.1],[172.4,195.6,-12.2],[247.4,262,-13.6]].map(([p,q,top])=>G(0,band(p,q,...inner(top)))),
 G(2,box4(86,89.6,6.4,18.4)),G(2,box4(86,89.6,-11.2,-8.4)),G(2,box4(86,89.6,30.2,36.2)),G(2,box4(200.6,213.4,-14.8,-10.2)),
 // the open pavement at the northern stop
 G(2,box4(98.6,114,28.2,36.6))];
/** the car park of the market, a row of places under the trees, the yard of the fuel station */
export const wide=[R(box4(134.6,404,63.2,88)),R(box4(104.4,254,53.2,60.4)),R([[186.4,-20.6],[217.6,-20.6],[217.6,-32.6],[186.4,-32.6]])];
export const clear=[R(band(306,445,a=>KS(a)-15,a=>KN(a)+4)),R(box4(14.5,262.4,-10.4,18.4)),R(box4(14.5,95,29,57)),R(box4(95,262.4,28.8,62)),R(box4(262.4,410,31,62)),R(box4(134,406,62,89)),R(box4(40,134,94,109.4)),R(box4(128,156,-25,-15)),R(box4(185.6,219,-46,-15)),R(box4(218,240.6,-45,-30)),R(box4(174,240,-117,-60))];

// ---------------------------------------------------------------- lamps
const toNorth=Math.atan2(N[1],N[0]),toSouth=toNorth+Math.PI;
const NL=[24.6,71.8,104.2,145.6,176.4,210.8,244.2],SL=[22,57.9,102.6,148.8,181.4,193.4,235],NEW=[[KS,-2.4,[312,352.6,381,409.4,436.8],0],[MS,2.2,[322.6,371.2,398.6,427.6],1],[KN,1.2,[310.4,338.2,374.6,403.8,431.4],1]];
export const lamps=[...NL.map(a=>[...at(a,KN(a)+.9),toSouth,1]),...SL.map(a=>[...at(a,KS(a)-2.1),toNorth,1]),...NEW.flatMap(([f,d,L,back])=>L.map(a=>[...at(a,f(a)+d),(back?toSouth:toNorth)-.36,1]))];

// ---------------------------------------------------------------- green
const MASTS=[[33,276,0],[33,94,45],[66,76,90],[458,83,90]],WALK=[36,38.9],SPOTS=[...NL.map(a=>[a,29.4]),[143.4,29.6],[84.4,29.6],[12.6,33.4],[20.4,40],[176,34.9],[180.6,34.9],[178.4,35],[247.4,39.8],[82,41],[91.6,41.4]];
const open=(a,b)=>a>299&&a<309&&b<34||a>75.6&&a<101&&b>28||a>97&&a<115&&b<37||b>WALK[0]-.7&&b<WALK[1]+.6||a>94&&b>40.7&&b<46.9||a>157.4&&a<163.2&&b>40||a>256&&a<271&&b>40||SPOTS.some(p=>Math.hypot(p[0]-a,p[1]-b)<1.5);
const GROVE=[];
/** rows that nobody drew with a ruler: [b, step, from, to, share of pines at both ends] */
for(const[b0,s,a0,a1,p0,p1]of[[31.6,4.7,17,262,0,.45],[34.2,5.3,15,262,0,.5],[40,5.6,15,262,0,.35],[48.6,8.4,18,256,.02,.12],[51.9,8.8,16,256,0,.08],[33.4,5.2,264,404,.86,1],[39.9,5.6,272,404,.7,.95],[49.6,8.2,272,402,.25,.3],[56,7.4,266,402,0,.04]])
 for(let a=a0+h(b0,1)*3;a<a1;a+=s*(.62+h(a,b0)*.86)){const b=b0+(h(a,3+b0)-.5)*(b0>45?2.2:1.3),q=h(a,5+b0),pine=q<p0+(p1-p0)*(a-a0)/(a1-a0);if(open(a,b)||h(a,7+b0)<.07)continue;
  GROVE.push(pine?[a,b,8.4+h(a,8+b0)*6,2]:h(a,9+b0)<.22?[a,b,13.4+h(a,8+b0)*4,'street']:[a,b,7+h(a,8+b0)*5.6,'elm'])}
/** the old elms at the crossing, the young maples round the way over the median, suckers behind the hedge */
const SINGLE=[[15.4,33.8,17.2,'street'],[21.6,31.9,15.6,'street'],[17.2,42.4,16.4,'street'],
 [79.6,14.6,5.2,'elm'],[82.8,11.8,4.4,'elm'],[84,15.8,5.8,'birch'],[92.4,13.4,5.4,'elm'],[95.8,16,4.6,'elm'],[98.6,12.2,6,'elm'],[103.4,14.8,4.9,'birch'],[129.4,14.4,5.6,'elm'],[133.8,12.8,4.4,'elm'],[141.2,15,6.4,'elm'],[151,13.2,5,'elm'],[158.6,14.6,6.1,'elm'],[184.4,12.6,4.4,'elm']];
/** south: elms between the kerb and the pavement, a clump of dark spruces and pines at the way in and at the fuel station */
const SOUTHERN=[];for(let a=18;a<262;a+=5.6+h(a,41)*5.2){const b=KS(a)-2.7-h(a,42)*1.9;if(a>69&&a<78||a>83.6&&a<92||a>157&&a<172||a>195&&a<232||a>237&&a<248||SL.some(s=>Math.abs(s-a)<1.8))continue;const dark=a>140&&a<195||a>231&&a<238;
 SOUTHERN.push(dark&&h(a,43)>.25?[a,b,6.4+h(a,44)*5.4,h(a,45)>.5?3:2]:[a,b,6.6+h(a,44)*6.4,'elm'])}
const WOOD=[[112,-20.4,11],[118.6,-28,13.4],[113.4,-36.2,10.2],[124.4,-33.6,12.6],[126.8,-25.4,9.2],[133.4,-30.8,14],[141.2,-27.4,11.6],[138.6,-38,12.2],[146.8,-34.4,9.8],[149.2,-45,12.8],[128.4,-44.6,13.2],[117.4,-50.4,11.8],[178.6,-26.4,10.6],[180.8,-36.8,12.2],[176.4,-46.4,11],[190.8,-50.2,9.4],[203.6,-53.4,10.8],[214.4,-49.4,9],[222.8,-27.6,10.4],[226.4,-20.6,12.4],[234.2,-23,11.2],[222.4,-39.4,9.6]].map(p=>[...p,'elm']);
export const trees=[...GROVE,...SINGLE,...SOUTHERN,...WOOD].map(([a,b,...o])=>[...at(a,b),...o]);
/** clipped hedges along both kerbs of the median, taller than a car, with the breaks they have from above: [from, to, height] */
const line=(list,f)=>list.map(([p,q,k])=>({kind:2,h:k,P:R([p,...T.map(t=>t[0]).filter(a=>a>p+2&&a<q-2),q].map(a=>[a,f(a)]))}));
export const fences=[
 ...line([[27.4,37.6,2.1],[38.4,52.8,1.9],[53.6,75.2,2.2],[108.6,124.4,2],[126.2,142.4,2.2],[145.8,164.6,2.3]],a=>MN(a)-1.3),
 ...line([[26.8,44.2,1.7],[45.4,61.8,1.6],[63,78,1.8],[107.8,117,1.5],[118.4,143.2,1.9],[146,176.4,1.8],[189.4,195.6,1.5],[197,205.2,1.6],[207.4,221.6,1.7],[232.2,240.4,1.6],[252,261,1.8]],a=>MS(a)+1.4),
 // a low one before the car park, the pale wall of the pink house
 {kind:2,h:1,P:R([[22,56],[47.6,56]])},{kind:2,h:.9,P:R([[49.4,56.1],[74,56]])},{kind:1,h:2.2,P:R([[141.4,88.6],[186.8,88.4]])},{kind:1,h:2.2,P:R([[281,88.6],[318.4,89]])},
 // solid only, the pumps are drawn below
 {kind:5,h:1.5,P:R([[196.6,-26.4],[207.4,-26.4]])}];

// ---------------------------------------------------------------- what stands on it
export const boards=[board(at(12.6,33.4),EAST,3,1)];
export const things=[[...bench(at(20.4,40),SOUTH)],[...bench(at(176,34.9),NORTH)],[...bench(at(180.6,34.9),NORTH)],[...bin(at(178.4,35),NORTH)],[...bin(at(115.2,33.6),SOUTH)],[...bin(at(214.6,-11.4),NORTH)],[...bench(at(102.4,99),SOUTH)],[...bench(at(72,99.6),SOUTH)]];
const heading=(p,q)=>{const l=Math.hypot(p,q);return[+((U[0]*p+N[0]*q)/l).toFixed(3),+((U[1]*p+N[1]*q)/l).toFixed(3)]},CARS=[];
/** cars across a row, never at one distance, with free places between them */
const row=(a0,a1,b,share,k)=>{for(let a=a0;a<a1;a+=2.75+h(a,k)*.35)if(h(a,k+1)<share&&!(a>157&&a<163.6)&&!(a>255&&a<264))CARS.push([a,b+(h(a,k+2)-.5)*.8,(h(a,k+3)-.5)*.08,h(a,k+4)>.4?1:-1])};
row(106,250,57.4,.34,51);row(140,252,67.4,.56,56);row(142,250,72.9,.6,61);row(332,398,73,.62,66);row(272,318,73.2,.2,71);row(142,186,84.8,.5,76);row(196,250,85.6,.36,81);row(286,310,85.2,.5,86);row(326,390,84.8,.34,91);
export const cars=CARS.map(([a,b,p,q])=>[...at(a,b),...heading(p,q)]);
const {line:stripe,patch,crack}=roadPaint(at);
export const marks=[...patch(47,24.6,5.4,1.7,.34),...patch(128,21.4,3.4,2.2,.3),...patch(196,25,7.6,1.1,.38),...patch(233,20.6,2,1.2,.55),...patch(62,2.4,6.2,1.4,.32),...patch(133,-1.2,4,2.4,.34),...patch(224,1.6,5.4,1.2,.36),
 ...crack([[158,22.4],[163,21.8],[168.4,22.6],[174,22]]),...crack([[236,24.8],[236.6,21.4],[235.8,19]]),...crack([[112,3.4],[118,2.8],[123.4,3.6]]),
 // the solid line of the bus lane along the northern half
 ...[[30,78],[94,160],[172,240]].map(([p,q])=>stripe([p,KN((p+q)/2)-3.5],[q,KN((p+q)/2)-3.5],.14))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={marketE:onWall([87,150],[47.6,108.6],[47.8,212.7]),market:onWall([87,150],[126.3,108.8],[47.6,108.6]),rowW:onWall([115,104],[126,100.4],[104.6,100.4]),rowE:onWall([58,105],[69.6,101.6],[48,101.6]),
 trade:onWall([65,-40],[24.2,-31.4],[105.2,-30]),tradeE:onWall([65,-40],[24.4,-50.1],[24.2,-31.4]),flats:onWall([300,-47],[249.5,-39.3],[302.7,-38.2]),fuel:onWall([202,-38],[196,-32.2],[207.8,-32.2]),
 kiosks:onWall([141,-20],[131,-18.6],[151.4,-18.6]),long:onWall([330,108],[343.6,95.4],[319.6,95.4]),blue:onWall([350,108],[356.6,95.6],[343.8,95.6]),grey:onWall([212,105],[232.4,90.6],[196.3,90.6])};
const SKY=C('#2f86c4'),NAVY=C('#1d3f7c'),YELLOW=C('#e2ab22'),GLASS=[.015,.05,.17],RED=C('#a5282a'),GREY=C('#8b8c88');
export function draw(kit){const g0=kit.S.gl.q.n;paint(kit);bare(kit,g0)}// no air conditioners on the glass drawn here
function paint(kit){
 const{S,X,Z,here,y,wire}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad,house,ring}=tools(kit);
 // ---- the market of car parts: two wings that climb to the drum, blue glass, a yellow belt, a sky-blue edge that bends with the roof
 {const W=wall('market');if(W){const n=[W.nx,0,W.nz],back=[-W.nx,0,-W.nz],mid=W.L/2,half=13.8,top=s=>8.3+2.9*(1-(1-s)**1.8),q=(m,P,k,c)=>quad(m,...P.map(p=>W.at(...p)),k,c);
  for(const g of[-1,1]){const end=mid-half,U_=s=>mid+g*(half+end*(1-s)),K=12;
   for(let i=0;i<K;i++){const s0=i/K,s1=(i+1)/K,u0=U_(s0),u1=U_(s1),t0=top(s0),t1=top(s1),glass=i>2;
    if(glass){for(const[l,m]of[[0,.5],[.5,1]]){const v0=u0+(u1-u0)*l,v1=u0+(u1-u0)*m,w0=t0+(t1-t0)*l,w1=t0+(t1-t0)*m,e=.75+.5*h(i*2+l*2+g,95);q(S.gl,[[v0,4.9,.2],[v1,4.9,.2],[v1,w1-1.3,.2],[v0,w0-1.3,.2]],n,GLASS.map(c=>c*e))}
     for(const u of[u0,(u0+u1)/2])W.B(S.met,u,(4.9+t0-1.2)/2,.24,.09,t0-6.1,.1,NAVY)}
    else q(S.met,[[u0,4.9,.2],[u1,4.9,.2],[u1,t1-1.3,.2],[u0,t0-1.3,.2]],n,YELLOW);
    q(S.met,[[u0,t0-1.35,.75],[u1,t1-1.35,.75],[u1,t1,.75],[u0,t0,.75]],n,SKY);q(S.met,[[u0,t0,.75],[u1,t1,.75],[u1,t1,-.5],[u0,t0,-.5]],[0,1,0],SKY.map(c=>c*.8));q(S.met,[[u0,t0-1.35,.75],[u1,t1-1.35,.75],[u1,t1-1.35,.1],[u0,t0-1.35,.1]],[0,-1,0],SKY.map(c=>c*.5));q(S.met,[[u0,7.4,-.5],[u1,7.4,-.5],[u1,t1,-.5],[u0,t0,-.5]],back,GREY)}
   W.B(S.met,mid+g*(half+end/2),4.65,.25,end,.6,.3,YELLOW);
   {const u=U_(0),c=[-g*0+(g>0?W.nz:-W.nz),0,g>0?-W.nx:W.nx];q(S.met,[[u,top(0)-1.35,.75],[u,top(0)-1.35,-.5],[u,top(0),-.5],[u,top(0),.75]],c,SKY)}}
  // general words over the roof, as they stand there, without the name of the place
  for(const[t,u]of[['АВТОБӨЛШЕКТЕР ӘЛЕМІ',14],['МИР АВТОЗАПЧАСТЕЙ',64.2]])[...t].forEach((c,i)=>{if(c===' ')return;const v=u+(i-(t.length-1)/2)*.98,e=top(1-(Math.abs(v-mid)-half)/(mid-half));wallText(kit,W,c,v,e+.76,1.15,NAVY,{offset:.3});W.B(S.met,v,e+.08,.24,.98,.1,.1,DARK)});
  // two broad steps and the doors in the glass of the drum
  for(let k=0;k<2;k++)W.B(S.trim,mid,.075*(2-k),9.7,16+k*1.4,.15*(2-k),4+k*.8,[.36,.35,.33]);W.B(S.met,mid,1.5,10.75,6.2,2.7,.4,NAVY);for(const u of[-2,0,2])W.B(S.gl,mid+u,1.5,10.98,1.7,2.4,.04,[.05,.075,.1])}}
 // its side to Yassaui: yellow, a row of blue windows, stalls under one blue awning
 {const W=wall('marketE');if(W){W.B(S.met,W.L/2,5.7,.08,W.L,3.4,.16,YELLOW);W.B(S.met,W.L/2,7.5,.3,W.L+.4,.6,.6,SKY);W.B(S.met,W.L/2,3.7,1.3,W.L,.16,2.6,C('#2c5f94'));
  for(let k=0;k<17;k++){const v=3.4+k*6.1;W.B(S.met,v,5.9,.18,3.6,1.5,.08,NAVY);W.B(S.gl,v,5.9,.24,3.3,1.2,.04,GLASS);W.B(S.met,v+3.05,1.85,2.45,.1,3.7,.1,GREY);if(h(k,98)>.35)displayWindow(kit,W,v,4.2,{trade:['showcase','food','clothes','cafe'][k%4]});else W.B(S.met,v,1.5,.07,4,2.9,.1,k%2?C('#50647c'):C('#74777a'))}}}
 {const H=house(...at(87,108));if(H){const front=(x,z)=>(x-A[0])*N[0]+(z-A[1])*N[1]<111;ring(H,S.met,11.1,12.9,.35,SKY,front);ring(H,S.met,4.4,5.2,.2,YELLOW,front);ring(H,S.met,8.1,8.25,.1,NAVY,front)}}
 {const W=wall('rowW');if(W){W.B(S.met,W.L/2,3.75,.3,W.L+.4,1,.7,C('#cdb88c'));for(const[u,w,t]of[[3,4.6,'cafe'],[9.2,4.8,'showcase'],[16,5.6,'bakery']])displayWindow(kit,W,u,w,{trade:t});sign(kit,W,5.6,6.4,3.8,{text:'Дәмхана',color:C('#6a4526'),offset:.7,height:.8});sign(kit,W,15.8,7.6,3.8,{text:'НАУБАЙХАНА • ПЕКАРНЯ',color:C('#7b5a2e'),offset:.7,height:.8})}}
 {const W=wall('rowE');if(W){W.B(S.met,W.L*.27,3.75,.3,W.L*.52,.9,.7,RED);W.B(S.met,W.L*.77,3.75,.3,W.L*.46,.9,.7,DARK);for(const[u,w,t]of[[3.4,4.8,'cafe'],[9,3.6,'food'],[16.6,6.6,'office']])displayWindow(kit,W,u,w,{trade:t});sign(kit,W,5.6,6.6,3.8,{text:'КОФЕЙНЯ',color:RED,offset:.7,height:.75});sign(kit,W,16.6,6.4,3.8,{text:'Самса • Лагман',color:DARK,offset:.7,height:.75})}}
 // ---- the sheds behind the car park: shop windows under one pale board, gates of the workshops
 {const W=wall('long');if(W){W.B(S.met,W.L/2,4.6,.9,W.L+.4,.9,1.8,C('#d8d2bd'));W.B(S.met,W.L/2,4.05,1,W.L+.4,.22,1.9,YELLOW);for(let k=0;k<4;k++)displayWindow(kit,W,3.2+k*5.8,k===2?3.2:4.6,{trade:['food','showcase','clothes','food'][k]});sign(kit,W,6.4,7,4.6,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:C('#2d6a3c'),offset:1.85,depth:.06,height:.75})}}
 {const W=wall('blue');if(W){W.B(S.met,W.L/2,4.6,.9,W.L,.9,1.8,C('#d8d2bd'));W.B(S.met,W.L/2,4.05,1,W.L,.22,1.9,YELLOW);for(const u of[3.4,9.4])displayWindow(kit,W,u,4.4,{trade:'showcase'})}}
 {const W=wall('grey');if(W){for(const u of[4,10.4,18.4,25,32]){W.B(S.met,u,1.8,.06,3.8,3.6,.1,h(u,97)>.5?C('#56687a'):C('#7a7d7c'));for(let k=1;k<6;k++)W.B(S.met,u,k*.6,.12,3.8,.05,.03,DARK)}sign(kit,W,21.6,7.4,4.6,{text:'ДҮКЕН • МАГАЗИН',color:C('#294f86'),height:.9});W.B(S.trim,W.L/2,.12,.06,W.L,.9,.12,C('#6f6d68'))}}
 // ---- the trade house 1Б: shops on the ground floor, a pale belt, the words of its trade
 {const W=wall('trade');if(W){W.B(S.met,W.L/2,3.95,.16,W.L+.2,.8,.32,C('#5f6a74'));W.B(S.trim,W.L/2,14,.16,W.L+.4,.5,.4,PALE);
  for(const[u,w,t]of[[6,5,'cafe'],[13.4,5,'showcase'],[21,5.4,'clothes'],[29.4,5,'office'],[37.6,5,'showcase'],[64.4,4.6,'office'],[75.4,4.4,'showcase']])displayWindow(kit,W,u,w,{trade:t});
  wallText(kit,W,'АВТОЗАПЧАСТИ',52,3.95,.52,PALE,{offset:.34});sign(kit,W,6,5.4,3.95,{text:'Асхана',color:RED,offset:.4,height:.7});sign(kit,W,21,5.6,3.95,{text:'КИІМ • ОДЕЖДА',color:C('#3e4a35'),offset:.4,height:.7});sign(kit,W,37.6,5,3.95,{text:'ДҮКЕН • МАГАЗИН',color:C('#1c4e92'),offset:.4,height:.7})}
  const E=wall('tradeE');if(E){E.B(S.met,E.L/2,3.95,.16,E.L+.2,.8,.32,C('#5f6a74'));displayWindow(kit,E,4.6,4.6,{trade:'cafe'});displayWindow(kit,E,14,4.4,{trade:'food'});sign(kit,E,4.6,4.8,3.95,{text:'Чайхана',color:RED,offset:.4,height:.7})}}
 // ---- house 32: a grocer in the flats of the ground floor; the row of kiosks before the grove
 {const W=wall('flats');if(W){for(const[u,w,t]of[[20,3.6,'food'],[27.6,3.6,'food']])displayWindow(kit,W,u,w,{trade:t});awning(kit,W,23.8,13,3.1,1.2,C('#3b7a4a'));sign(kit,W,23.8,7.6,3.75,{text:'Мини-маркет',color:C('#2d6a3c'),height:.8})}}
 {const W=wall('kiosks');if(W){for(let k=0;k<5;k++){const u=2.2+k*4;W.B(S.met,u,2.75,.12,3.7,.55,.2,[RED,C('#28518c'),C('#3b6f45'),C('#b8892c'),C('#5c5f62')][k]);if(k===3)W.B(S.met,u,1.2,.06,2.8,2.3,.1,GREY);else displayWindow(kit,W,u,2.9,{trade:['flowers','showcase','food','','cafe'][k],bottom:.8,top:2.35})}}}
 // ---- the fuel station: a pale roof with a blue edge on four posts, two pumps, the shop behind
 {const w=C('#cfd2d0'),q=canopy(place(202,-26.4),{l:21.6,w:10.2,h:4.7,edge:C('#8fa9c4'),posts:[[-7,-3.1],[7,-3.1],[-7,3.1],[7,3.1]]});if(q){
   q.B(S.trim,0,0,.05,9.8,.3,1.2,[.33,.32,.3]);for(const u of[-3.2,3.2]){q.B(S.met,u,0,1.05,.9,1.75,.5,w);q.B(S.met,u,0,1.5,.7,.4,.54,DARK);q.B(S.met,u,0,.42,.92,.3,.52,C('#2a62ad'));for(const e of[-1,1])q.rod(S.met,[u+.5,e*.14,1.7],[u+.54,e*.2,.4],.025,DARK)}
   for(const u of[-6.6,0,6.6])for(const v of[-2.4,2.4])q.B(S.met,u,v,4.62,.9,.06,.5,[.72,.72,.68],true)}
  const W=wall('fuel');if(W){W.B(S.met,W.L/2,3.8,.12,W.L+.2,.6,.3,C('#2a62ad'));displayWindow(kit,W,3.4,4.2,{trade:'food'});W.B(S.met,8.4,1.15,.08,1.6,2.3,.1,DARK);W.B(S.gl,8.4,1.2,.14,1.3,2,.04,[.05,.075,.09])}}
 // ---- signs by the kerb, the yellow frames that keep cars off the walks
 roadSign(place(84.4,29.6),{h:2.7});roadSign(place(84.8,16.6),{h:2.7});roadSign(place(91.2,8),{h:2.7,g:1});roadSign(place(91.2,-5),{h:2.7,g:1});noStopSign(place(143.4,29.6));roadSign(place(116.4,29.6),{kind:'bus',h:2.7});
 for(const[a,b,r]of[[82,41,0],[91.6,41.4,0],[247.4,39.8,90]])barFrame(place(a,b,r));
 // ---- the power line: four masts, the wires between them. The arms of a mast stand across the line
 {const tip=([a,b,r],k)=>{const[p,q]=at(a,b),t=[[1,.62,3.1],[-1,.7,3.1],[1,.8,2.6]][k],g=r*Math.PI/180,d=[U[0]*Math.cos(g)-U[1]*Math.sin(g),U[1]*Math.cos(g)+U[0]*Math.sin(g)];return[p+d[0]*t[0]*t[2]-X,y(p,q)+t[1]*31-1.1,q+d[1]*t[0]*t[2]-Z]};
  MASTS.forEach((m,i)=>{const p=at(m[0],m[1]);if(!here(...p))return;pylon(place(...m),{h:31,base:5});const n=MASTS[i+1];if(!n)return;const l=Math.hypot(n[0]-m[0],n[1]-m[1]);for(let k=0;k<3;k++)wire(tip(m,k),tip(n,k),Math.min(8,l*l*6e-5),.07,.6,Math.max(3,Math.round(l/18)))})}
}
