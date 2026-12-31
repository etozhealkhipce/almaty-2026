// Zone koktobe: Tole bi between Ormanov and Baglanova, 325 m: the flyover over the Kazachka gully, what lies under it, and the tunnel through the hill.
// Outlines, addresses, benches, pitches and the ways of the tunnel: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView drives 7383913 (eastward, 11 June 2023), 6312793 (westward, 3 November 2022),
// 6191753 (westward, 7 October 2022); the court and the ramps under the first spans from news of September 2024; roofs and trees from Esri World Imagery (March 2026).
// The same frame as piece 46: a = metres east from (991, 283), b = metres north; this piece is a = 569 … 895 and the tunnel up to a = 944. The line and the heights of the flyover stand in tole-bi-46.js.
// Estimated: height of the portal (from the photograph 38 m before it), where the piers stand east of a = 584, the hill over the tunnel. On no photograph: the walls of the houses in the gully (only their roofs) and the ground under the flyover east of a = 625.
import {C,r2,tools} from './republic-parts.js';
import {at,mid,top as deck,HALF,FAR,MOUTH,HIGH,pier} from './tole-bi-46.js';
import {fence,bench,bin,streetObjects,deckRail,stoneWall,coveredWay,flowerBaskets,cameraMast} from './street-kit.js';
const A=[991,283],l0=Math.hypot(569,37),U=[569/l0,-37/l0],N=[-37/l0,-569/l0],R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));

// ---------------------------------------------------------------- the tunnel
// Two bores of two lanes side by side, each with a walk 2.4 m wide behind the guard rail. o = metres from the middle, the same on both sides
const END=944,H=5.05,WALL=.6,OUT=12.9,WALK=11.7;
/** the lanes as pieces [from, to, inner edge, outer edge]: the edges move by less than 35 cm from piece to piece, so nobody falls off. The walk ends in the lanes: from PASS[0] on they take it in and then
 *  narrow to the cutting of the map, which has no walk beside the road */
const PASS=[904,926],BORE=[[856,859,0,10.4],[859,862,.3,10.4],[862,865,.6,10.4],[865,885,.9,10.4],[885,PASS[0],.9,10.4],[PASS[0],911,.9,OUT],...Array.from({length:15},(_,i)=>[911+i*2,913+i*2,i<13?.9:1.05,+lerp(OUT-.28,8.65,i/14).toFixed(2)]),[941,944.6,1.15,8.65]];
/** where the hill is open before the portal, between the stone wings */
const cutting=e=>R([[835.4,mid(835.4)-14.4-e],[857,mid(857)-13.8-e],[857,mid(857)+13.8+e],[835.4,mid(835.4)+14.4+e]]);
/** the edge of the lanes as it is drawn */
const edge=a=>lerp(10.4,8.65,(a-926)/(END-926));
/** height of the way at a, o metres north of the middle. Towards the eastern mouth each half gets level across, as the cutting is */
const level=a=>lerp(1,0,(a-922)/19),top=(a,o=0)=>{const c=Math.sign(o)*4.9;return deck(a,c+(o-c)*level(a))};
export function ways(T,X,Z){
 const old=T.strips.filter(s=>s.kind===3&&s.cls===2&&!s.open);if(X!==1536||Z!==0||old.length!==2)return;
 T.strips=T.strips.filter(s=>!old.includes(s));
 // the open pit of `inlay` is still lawn (0) in the raster, and the near relief with its grass grows on every such cell: up to 5.6 m over the lanes. 9 = nothing there, as far as the middle of the wings: a cell is half a metre
 T.over=[...(T.over||[]),{code:9,ring:cutting(.4).flatMap(p=>[p[0]-X,p[1]-Z])}];
 const put=(L,g,o)=>{const Q=g>0?L.slice().reverse():L;T.strips.push({flags:17,lanes:1,street:0,edge:-1,off:0,kind:3,open:true,...o,P:Q.flatMap(([a,v])=>{const p=at(a,mid(a)+g*v);return[p[0]-X,p[1]-Z,top(a,g*v)]}),T:Q.map(([a])=>(deck(a,-HALF)-deck(a,HALF))/2/HALF*-g*level(a))})};
 for(const g of[1,-1]){const s=old.find(q=>(q.P[0]>q.P.at(-3))===g>0)||old[0];
  for(const[a0,a1,i,e]of BORE)put([[a0,(i+e)/2],[a1,(i+e)/2]],g,{cls:2,flags:s.flags,lanes:2,street:s.street,edge:s.edge,off:s.off,w:e-i});
  // before the portal the slope is dug away: a cutting has no ground, so nobody runs into the grass that would lie across the lanes
  put([[MOUTH,HALF],[846,HALF],[FAR,HALF]],g,{kind:2,cls:2,flags:9,lanes:2,street:s.street,edge:s.edge,off:s.off,w:HALF*2+.1});put([[MOUTH,12.5],[844,12.5],[FAR,WALK]],g,{kind:2,cls:7,flags:136,w:3.2});
  // the ends of the pieces are square to the way and not to the frame: the walk goes on a little under the lanes
  put([[FAR-.6,WALK],[880,WALK],[PASS[0]+.9,WALK]],g,{cls:7,flags:144,w:2.4})}}

// ---------------------------------------------------------------- houses in the gully: outline and storeys of the map, roofs from the satellite
const V=(a,b,lv,wall,roof,o)=>[...at(a,b),{lv,kind:5,k:13,sd:.4,wall,shape:1,roof,...o}];
export const houses=[
 V(608,62,2,'#c3b19b','#7a5044',{h:6.6}),V(651,42,2,'#d6c7a4','#b2453f',{kind:8,k:8,h:7.2,sd:.3}),V(767,71,3,'#cfc7b4','#8f9b9d',{kind:8,k:8,h:10.8,sd:.6}),
 V(832,85,2,'#bba98f','#8d4c40',{h:6.4}),V(820,65,2,'#c9bda6','#c3b9a7',{h:5.8}),V(817,47,2,'#b2a38e','#b9b1a3',{h:6,shape:2}),V(899,64,1,'#c6b69c','#74483d',{h:4.8}),
 V(616,-41,2,'#a4978a','#665850',{h:6.2,shape:0,kind:4,k:10}),V(616,-61,2,'#bda68c','#6d5249',{h:6.6}),V(654,-28,2,'#c4bda9','#a5afab',{h:6.4,shape:2}),V(647,-49,1,'#b9ac98','#8a9b9d',{h:4.6}),V(636,-67,1,'#c8bba2','#99a4a4',{h:4.8}),
 V(686,-28,2,'#cbb79b','#ab3b3b',{h:6}),V(698,-46,2,'#c8a988','#b05840',{h:6.4}),V(686,-69,1,'#b7b1a4','#91a0a4',{h:4.8}),V(731,-63,2,'#c1b7a5','#a4aeac',{h:6.6}),V(719,-82,2,'#bca78f','#8a8e8e',{h:6.2}),
 V(751,-56,2,'#cdb497','#ab583f',{h:7}),V(756,-38,1,'#b8b6ac','#c5c6c0',{h:3.6,shape:0}),V(810,-68,1,'#c2c0b6','#c9ccc7',{h:4.4}),V(798,-83,1,'#b3a894','#8c989a',{h:4.6}),V(906,-80,1,'#bfa88b','#7b4b40',{h:4.8}),V(869,-91,1,'#c4b196','#864a41',{h:4.8}),
 V(667,-90,2,'#c0b29b','#8d9a9e',{h:6.4}),V(702,-95,2,'#c9b89c','#7c5246',{h:6.6})];

// ---------------------------------------------------------------- the ground under the flyover: bare earth where no rain falls, the court and the ramps, two pitches, two playgrounds
const EARTH=[126,112,92,255],COURT=[74,78,82,255],SKATE=[139,138,133,255],RUBBER=[134,82,66,255],SAND=[176,157,122,255];
const strip=(a0,a1)=>[0,R([[a0,mid(a0)-11],[a1,mid(a1)-11],[a1,mid(a1)+11],[a0,mid(a0)+11]]),EARTH],pad=(a0,a1,b0,b1,c)=>[8,R(box4(a0,a1,b0,b1)),c];
export const inlay=[strip(580,604),strip(604,628),strip(628,646),strip(646,663),strip(673,696),strip(696,719),strip(730,750),strip(750,770),strip(789,811),strip(811,834),
 pad(587,602.6,-8,16,COURT),pad(607,624.4,-8,14,SKATE),pad(679,694.6,-10.4,5,SAND),pad(738,753.4,-13,.4,COURT),pad(759,770.6,-12.6,-1.4,RUBBER),pad(794,808.6,-15.4,-3.6,RUBBER),
 // the mouth of the tunnel: the hill is open where the road runs in between the stone wings
 [null,cutting(0)]];
const line=(p,q,w=.07)=>{const a=at(...p),b=at(...q),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),(b[0]-a[0])/l,(b[1]-a[1])/l,+l.toFixed(2),w,0,.14]};
const loop=P=>P.map((p,i)=>line(p,P[(i+1)%P.length])),ring=(a,b,r,k0=0,k1=12)=>Array.from({length:k1-k0},(_,i)=>{const e=k=>[a+Math.cos(k*Math.PI/6)*r,b+Math.sin(k*Math.PI/6)*r];return line(e(k0+i),e(k0+i+1))});
export const marks=[...loop(box4(588,601.6,-7,15)),line([588,4],[601.6,4]),...ring(594.8,4,1.8),...loop(box4(592.4,597.2,-7,-1.2)),...loop(box4(592.4,597.2,9.2,15)),...ring(594.8,-5.4,5.6,0,6),...ring(594.8,13.4,5.6,6,12),
 ...loop(box4(739,752.4,-12,-.6)),line([745.7,-12],[745.7,-.6]),...loop(box4(680.4,693.2,-9.4,4))];
export const things=[bench(at(632,10.6),180,'bench_slab'),bench(at(644,9.8),176,'bench_slab'),bench(at(697.4,7.4),184,'bench_slab'),bench(at(744,4.4),178,'bench_slab'),bench(at(605.4,17.6),182,'bench_slab'),bin(at(634.6,10.8),180),bin(at(746.7,4.2),180),
 [...at(762.4,-9.4),94,'slide'],[...at(767.4,-4.6),4,'swing'],[...at(798.4,-7.2),86,'carousel'],[...at(804.6,-11.6),2,'swing']];

// ---------------------------------------------------------------- trees, railings
export const clear=[box4(560,735,-16,17),box4(735,858,-28,8),box4(843,858,-28,4),box4(845,866,-30,6),box4(1008,1012,-24,-20.6)].map(R);
const NEAR=[// north: elms and maples between the flyover and the yards, a tall poplar, the scrub above the track
 [581,24.4,11,'elm'],[590.8,29.8,13.4,'elm'],[597.4,24.8,9.6,'elm'],[606,28.4,12.2,'elm'],[616.4,25.2,14,'elm'],[627,27,10.8,'elm'],[634.8,23.6,8.4,'elm'],[643.2,26.4,12.6,'elm'],[652,22.8,9.8,'elm'],[659.4,25.6,13,'oak'],
 [691.8,22.4,12.4,'elm'],[700.6,35.6,14.2,'elm'],[696.4,22.6,10.2,'elm'],[703.8,29,13.6,'elm'],[711.2,34.8,12,'elm'],[716.2,18.4,26,1],[709.4,19.4,8.6,'elm'],
 [733,33.4,10.6,'elm'],[741.6,29.8,12.8,'elm'],[752.4,31.6,9.4,'elm'],[764.2,33.2,11.6,'elm'],[779.8,35.8,10.2,'elm'],[785.4,14,7.6,'elm'],[793.6,17.4,9.2,'elm'],[804.8,19.8,8,'elm'],[826.4,14.2,7.2,'elm'],[838.2,18.6,10.4,'elm'],[847.6,14.8,9,'elm'],[853.4,24,11.8,'elm'],
 // south: the wood on both sides of the lanes
 [599.6,-15.2,9.4,'elm'],[611.4,-16.4,11.8,'elm'],[620.2,-17,8.6,'elm'],[629.8,-20.2,12.4,'elm'],[638,-18.2,10,'elm'],[676.2,-19.6,9,'elm'],[699.6,-21.4,11.6,'elm'],[708.4,-24.2,13.2,'elm'],[714,-31.6,10.4,'elm'],[716.6,-20.8,8.8,'elm'],
 [737.8,-24.6,10.6,'elm'],[748.4,-27,8.2,'elm'],[765.6,-29.4,9.8,'elm'],[773.4,-38.2,11.4,'elm'],[794.8,-29.6,10.2,'elm'],[801.4,-37.4,13,'elm'],[809,-30.8,11.2,'elm'],[817.6,-36.2,14.4,'elm'],[824.4,-30.2,10.6,'elm'],[831.8,-38.4,13.4,'elm'],[838.8,-31.4,12,'elm'],[846.4,-39.2,14.8,'elm'],[850.8,-31.8,10.8,'elm'],[857.4,-37.6,12.6,'elm'],
 // young firs and maples on the crown of the hill, seen over the portal
 [870.4,-4.2,3.6,3],[873.8,-10.8,4.4,3],[871.2,-16.4,3.2,'elm'],[877.6,-13,4.8,3],[880.6,-6.6,3.4,'elm'],[882.4,-19.8,5,3],[875.6,-23.4,3.8,3],[884.2,-12.4,4.2,3],[869.8,-24.8,3.4,'elm'],[886.4,-2.4,3.6,3],[879.4,4.6,5.6,'elm'],[872.6,9.8,6.8,'elm']];
export const trees=NEAR.map(([a,b,...o])=>[...at(a,b),...o]);
export const fences=[fence(R([[866.6,1.4],[866.4,-26.2]]),0,1.1),fence(R([[586,-9],[603.6,-9]]),0,3),fence(R([[586,17],[603.6,17]]),0,3),fence(R([[945.5,-18],[1010.2,-22.4],[1057.6,-25]]),3,.8)];

// ---------------------------------------------------------------- the picture
const CONC=C('#a5a6a2'),SLAB=C('#94979b'),PLINTH=C('#8b887f'),PAVE=C('#97938a'),YELLOW=C('#d59a16'),PIPE=C('#8c8f8f'),WHITE=[.72,.72,.7],BLACK=[.03,.03,.032],LAMP=[.62,.6,.52],MET=C('#b9bab6');
export function draw(kit){
 const{S,X,Z,here,y,box,rod}=kit,{quad}=tools(kit),place=streetObjects(kit,at,U),on=(a,b)=>here(...at(a,b)),up=[0,1,0],west=[-U[0],0,-U[1]],east=[U[0],0,U[1]],side=g=>[N[0]*g,0,N[1]*g];
 /** o metres north of the middle, h over the road */
 const pt=(a,o,h)=>{const p=at(a,mid(a)+o);return[p[0]-X,top(a,Math.max(-14,Math.min(14,o)))+h,p[1]-Z]},pa=(a,o,yy)=>{const p=at(a,mid(a)+o);return[p[0]-X,yy,p[1]-Z]},land=(a,o)=>y(...at(a,mid(a)+o));
 const B=(a,o,h,l,hh,w,c)=>{if(on(a,mid(a)+o))box(S.trim,...pt(a,o,h),U[0],U[1],l,hh,w,c,true)};
 // ---- piers, baskets of flowers on the lamps, the wire between them, the mast with cameras
 for(const a of[605,626,647,676,697,715,735,756,789.5,812])pier(kit,a);
 const lamps=HIGH.filter(a=>a>560);
 lamps.forEach((a,i)=>{if(on(a,mid(a)))flowerBaskets(place,a,mid(a),top(a)+.2-land(a,0));
  const q=lamps[i+1];if(q)for(let k=0;k<4;k++){const w=t=>{const u=a+(q-a)*t;return pt(u,0,9.1-3.6*t*(1-t))};if(on(a+(q-a)*(k+.5)/4,mid(a)))rod(S.met,w(k/4),w((k+1)/4),.014,BLACK)}});
 if(on(783,mid(783)))cameraMast(place(783,mid(783)),{base:top(783)+.2-land(783,0)});
 if(!on(850,mid(850)))return;
 // ---- the end of the bridge in the slope
 {const g=[-14.3,-7,0,7,14.3];for(let i=0;i<4;i++){const f=(o,t)=>pa(835.5,o,t?top(835.5,o)-.95:land(835.5,o)-1);quad(S.trim,f(g[i],0),f(g[i+1],0),f(g[i+1],1),f(g[i],1),west,CONC)}}
 // ---- wings of brown stone, from the edge of the bridge up to the beam
 const TOP=9,wing=a=>lerp(14.35,13.75,(a-835)/21),rise=a=>a<842?.25:lerp(1.3,TOP,(a-842)/13.4);
 for(const g of[1,-1]){const low=a=>Math.min(-1.3,land(a,g*wing(a))-top(a,g*14)-.6);
  stoneWall(kit,835.4,855.6,(a,v,o)=>pt(a,g*wing(a)-g*o,v-1.3),a=>rise(a)+1.3,side(-g));
  for(let i=0;i<10;i++){const a=835.4+i*2.02,m=a+2.02,p=(u,o,h)=>pt(u,g*(wing(u)+o),h);/* a floor from under the walk to the wing */quad(S.trim,pt(a,g*12.8,-.02),pt(m,g*12.8,-.02),p(m,.1,-.02),p(a,.1,-.02),up,PAVE);quad(S.trim,p(a,.5,low(a)),p(m,.5,low(m)),p(m,.5,rise(m)),p(a,.5,rise(a)),side(g),PLINTH);quad(S.trim,p(a,-.12,rise(a)+.02),p(m,-.12,rise(m)+.02),p(m,.56,rise(m)+.02),p(a,.56,rise(a)+.02),up,CONC);quad(S.trim,p(a,-.12,rise(a)-.24),p(m,-.12,rise(m)-.24),p(m,-.12,rise(m)+.02),p(a,-.12,rise(a)+.02),side(-g),CONC)}
  quad(S.trim,pt(835.4,g*14.35,-2),pt(835.4,g*14.85,-2),pt(835.4,g*14.85,.27),pt(835.4,g*14.35,.27),west,CONC)}
 // between the bridge and the portal: the kerbs under the rails, the railing of the walks
 for(const g of[1,-1]){for(let i=0;i<4;i++){const a=MOUTH+i*5.15,m=a+5.15;for(const[o,w,h]of[[10.45,.5,.26]]){/* as wide as the slot between the lanes and the walk */const p=(u,v,z)=>pt(u,g*v,z);quad(S.trim,p(a,o,h),p(m,o,h),p(m,o+w,h),p(a,o+w,h),up,PLINTH);quad(S.trim,p(a,o,0),p(m,o,0),p(m,o,h),p(a,o,h),side(-g),PLINTH);quad(S.trim,p(a,o+w,0),p(m,o+w,0),p(m,o+w,h),p(a,o+w,h),side(g),PLINTH)}}
  coveredWay(kit,[[MOUTH,12.5],[844,12.5]].map(([a,o])=>[...at(a,mid(a)+g*o),top(a,g*o)+.02]),{w:3.2,roof:null,sides:[-g],rail:C('#c4c6c3'),post:C('#c4c6c3')})}
 // ---- the portal: a beam of grey slabs, its posts, the plate with stripes on the nose between the bores
 const face=(o0,o1,h0,h1,a,c,n=west)=>quad(S.trim,pt(a,o0,h0),pt(a,o1,h0),pt(a,o1,h1),pt(a,o0,h1),n,c);
 for(let i=0;i<12;i++){const o=-14.3+i*28.6/12,k=.95+((i*5)%4)*.03;face(o+.02,o+28.6/12-.02,H,7.4,855.2,SLAB.map(v=>v*k));face(o+.02,o+28.6/12-.02,7.44,TOP,855.2,SLAB.map(v=>v*k*1.12))}
 face(-14.3,14.3,H,TOP,855.23,PLINTH);
 for(const g of[1,-1]){face(g*OUT,g*14.3,-.3,H,855.2,CONC);quad(S.trim,pt(855.2,g*OUT,-.1),pt(856.2,g*OUT,-.1),pt(856.2,g*OUT,H),pt(855.2,g*OUT,H),side(-g),CONC);quad(S.trim,pt(855.2,g*WALL,-.1),pt(856.2,g*WALL,-.1),pt(856.2,g*WALL,H),pt(855.2,g*WALL,H),side(g),CONC);quad(S.trim,pt(855.2,g*WALL,H),pt(856.2,g*WALL,H),pt(856.2,g*OUT,H),pt(855.2,g*OUT,H),[0,-1,0],PLINTH)}
 face(-WALL,WALL,-.1,H,855.2,C('#7d7369'));face(-.52,.52,.5,2.1,855.14,WHITE);
 for(let k=0;k<4;k++){const h=.52+k*.4;quad(S.trim,pt(855.1,-.52,h+.18),pt(855.1,.52,h),pt(855.1,.52,h+.2),pt(855.1,-.52,h+.38),west,BLACK)}
 // the round sign over the lanes of the way east: 50
 {const o=-5.4,h=5.7,disc=(r,a,c)=>{for(let k=0;k<4;k++){const p=t=>pt(a,o+Math.cos(t*Math.PI/6)*r,h+Math.sin(t*Math.PI/6)*r),e=k*3;quad(S.met,p(e),p(e+1),p(e+2),p(e+3),west,c);if(!k)quad(S.met,p(0),p(3),p(6),p(9),west,c)}},bar=(u,v,w,t)=>quad(S.met,pt(855.02,o-u-w/2,h+v-t/2),pt(855.02,o-u+w/2,h+v-t/2),pt(855.02,o-u+w/2,h+v+t/2),pt(855.02,o-u-w/2,h+v+t/2),west,BLACK);
  disc(.36,855.1,[.5,.03,.02]);disc(.27,855.06,WHITE);
  for(const v of[-.13,0,.13])bar(-.09,v,.12,.035);bar(-.135,.065,.035,.13);bar(-.045,-.065,.035,.13);for(const v of[-.13,.13])bar(.09,v,.12,.035);for(const u of[.045,.135])bar(u,0,.035,.26)}
 // the slope goes on from the edge of the beam
 const GRASS=[[.13,.15,.055],[.11,.135,.05],[.145,.15,.065]];
 for(let i=0;i<7;i++){const o=-14.85+i*29.7/7,m=o+29.7/7,p=(a,v)=>pa(a,v,a<860?top(855.2,0)+TOP-.02:land(a,v)+.1);quad(S.trim,p(855.2,o),p(855.2,m),p(867,m),p(867,o),up,GRASS[i%3])}
 for(const g of[1,-1]){const o=g*14.85,p=(a,h)=>pa(a,o,h);quad(S.trim,p(855.2,land(855.2,o)-.4),p(867,land(867,o)-.4),p(867,land(867,o)+.1),p(855.2,top(855.2,0)+TOP-.02),side(g),PLINTH)}
 // ---- inside
 const K=[856,862,868,874,880,886,892,898,904,910,918,926,932,938,END];
 for(let i=0;i+1<K.length;i++){const a=K[i],m=K[i+1],c=(a+m)/2,k=.5+.5*Math.exp(-Math.min(c-855,945-c)/11),t=(col,f=1)=>col.map(v=>v*k*f);
  for(const g of[1,-1]){const p=(u,o,h)=>pt(u,g*o,h),q=(o0,h0,o1,h1,n,col)=>quad(S.trim,p(a,o0,h0),p(m,o0,h0),p(m,o1,h1),p(a,o1,h1),n,t(col));
   q(OUT,-.1,OUT,H-.7,side(-g),CONC);q(WALL,-.1,WALL,H-.7,side(g),CONC);
   q(OUT,H-.7,OUT-.8,H,[N[0]*-g*.66,-.75,N[1]*-g*.66],PLINTH);q(WALL,H-.7,WALL+.8,H,[N[0]*g*.66,-.75,N[1]*g*.66],PLINTH);q(WALL+.8,H,OUT-.8,H,[0,-1,0],PLINTH);
   q(WALL+.34,.5,WALL+.34,-.1,side(g),PLINTH);q(WALL,.5,WALL+.34,.5,up,PLINTH);
   // the walk and its kerb; where the way leads from the walk into the lanes the kerb is open
   const e=edge(a),f=edge(m),pass=a>=PASS[0]&&m<=PASS[1],w=(u,o,h)=>p(u,o,h);
   quad(S.trim,w(a,e+(pass?0:.35),.05),w(m,f+(pass?0:.35),.05),w(m,OUT,.05),w(a,OUT,.05),up,t(PAVE));
   if(!pass){quad(S.trim,w(a,e,.26),w(m,f,.26),w(m,f+.35,.26),w(a,e+.35,.26),up,t(PLINTH));quad(S.trim,w(a,e,0),w(m,f,0),w(m,f,.26),w(a,e,.26),side(-g),t(PLINTH));quad(S.trim,w(a,e+.35,0),w(m,f+.35,0),w(m,f+.35,.26),w(a,e+.35,.26),side(g),t(PLINTH))}
   // joints of the wall, lamps under the ceiling and their cable
   for(const o of[OUT-.015,WALL+.015]){const n=side(o>5?-g:g);quad(S.trim,p(a+.03,o,.05),p(a+.1,o,.05),p(a+.1,o,H-.7),p(a+.03,o,H-.7),n,BLACK);const v=o>5?o-.16:o+.16;B(c-1.6,g*v,H-.95,.42,.3,.3,LAMP);B(c+1.4,g*v,H-.95,.42,.3,.3,LAMP);rod(S.met,p(a,v,H-.76),p(m,v,H-.76),.02,BLACK)}
   // paint
   const s=(u,z,v,b,col)=>quad(S.trim,p(u,v-b,.038),p(z,v-b,.038),p(z,v+b,.038),p(u,v+b,.038),up,col);
   quad(S.trim,p(a,e-.72,.038),p(m,f-.72,.038),p(m,f-.59,.038),p(a,e-.59,.038),up,t(C('#c8952a')));s(a,m,1.25,.065,t(C('#c8952a')));if(i%2===0)s(a,a+3,5.4,.06,t(WHITE))}}
 for(const g of[1,-1])for(const[a0,a1]of[[FAR,PASS[0]],[PASS[1],941]])deckRail(kit,at,{a0,a1,line:a=>mid(a)+g*(edge(a)+.2),level:a=>top(a,g*10.4)+.27,post:YELLOW,pipe:PIPE,step:3});
 // ---- the eastern mouth: walls from the ends of the walks to the cutting, a beam over the lanes that holds the hill
 for(const g of[1,-1]){const e=8.65,p=(o,h)=>pt(END-.03,g*o,h);quad(S.trim,p(e,-.1),p(OUT,-.1),p(OUT,H),p(e,H),west,CONC);
  for(let k=0;k<3;k++){const o=.4+k*2.9,m=o+2.9,f=v=>Math.max(top(END,g*v)+H+.6,land(END+.05,g*v)+.8);quad(S.trim,pt(END+.05,g*o,H-.02),pt(END+.05,g*m,H-.02),pa(END+.05,g*m,f(m)),pa(END+.05,g*o,f(o)),east,CONC);quad(S.trim,pa(END+.05,g*o,f(o)),pa(END+.05,g*m,f(m)),pa(END-.45,g*m,f(m)),pa(END-.45,g*o,f(o)),up,PLINTH);quad(S.trim,pa(END-.45,g*o,f(o)-1.4),pa(END-.45,g*m,f(m)-1.4),pa(END-.45,g*m,f(m)),pa(END-.45,g*o,f(o)),west,CONC)}}
 // ---- the warning before the tunnel: a triangle over a board with stripes, behind the rail of the way east
 {const o=-10.9,a=846,q=pt(a,o,0);rod(S.met,q,pt(a,o,3.1),.035,MET);B(a-.05,o,1.35,.05,1.1,.5,[.62,.42,.04]);for(let k=0;k<3;k++){const h=.95+k*.34;quad(S.trim,pt(a-.09,o-.25,h),pt(a-.09,o+.25,h+.16),pt(a-.09,o+.25,h+.3),pt(a-.09,o-.25,h+.14),west,BLACK)}
  const tri=(r,d,c)=>quad(S.met,pt(a-d,o-r,2.72-r*.58),pt(a-d,o+r,2.72-r*.58),pt(a-d,o,2.72+r*1.16),pt(a-d,o,2.72+r*1.16),west,c);tri(.46,.05,[.55,.03,.02]);tri(.3,.07,WHITE);quad(S.met,pt(a-.09,o-.03,2.6),pt(a-.09,o+.03,2.6),pt(a-.09,o+.04,2.86),pt(a-.09,o-.04,2.86),west,BLACK)}
 // ---- under the first spans: two hoops, the ramps of the skaters
 for(const[b,g]of[[-7,1],[15,-1]]){const q=place(594.8,b-g*.9);if(!q)continue;q.rod(S.met,[0,0,0],[0,0,3],.09,BLACK);q.rod(S.met,[0,0,3],[0,g*1.1,3.4],.07,BLACK);q.B(S.met,0,g*1.14,3.45,1.8,1.05,.05,WHITE);for(const s of[-1,1])q.rod(S.met,[s*.23,g*1.17,3.05],[s*.16,g*1.62,3.05],.014,[.6,.12,.02]);q.rod(S.met,[-.16,g*1.62,3.05],[.16,g*1.62,3.05],.014,[.6,.12,.02]);q.post(0,0,.12)}
 const RAMP=C('#a9a8a2'),GREEN=C('#3f9a55'),ramp=(a,b,L,W,h,g)=>{const q=place(a,b);if(!q)return;/* rises along g*u over L metres to h, W wide */const n=5,x=i=>g*(-L/2+L*i/n),z=i=>.13+h*(i/n)**1.8;for(let i=0;i<n;i++){q.Q(S.trim,[[x(i),-W/2,z(i)],[x(i+1),-W/2,z(i+1)],[x(i+1),W/2,z(i+1)],[x(i),W/2,z(i)]],[-g*.4,0,.9],RAMP);for(const s of[-1,1])q.Q(S.trim,[[x(i),s*W/2,0],[x(i+1),s*W/2,0],[x(i+1),s*W/2,z(i+1)],[x(i),s*W/2,z(i)]],[0,s],WHITE)}
  q.B(S.trim,g*(L/2+.6),0,(h+.13)/2,1.2,h+.13,W,RAMP,true);q.Q(S.trim,[[g*(L/2+.6),-W/2,h+.14],[g*(L/2+1.2),-W/2,h+.14],[g*(L/2+1.2),W/2,h+.14],[g*(L/2+.6),W/2,h+.14]],[0,0,1],GREEN);for(const v of[-W/2,0,W/2])q.rod(S.met,[g*(L/2+1.15),v,h],[g*(L/2+1.15),v,h+1.1],.025,GREEN);q.rod(S.met,[g*(L/2+1.15),-W/2,h+1.1],[g*(L/2+1.15),W/2,h+1.1],.025,GREEN)};
 ramp(620.6,-1.6,3.2,9,1.3,1);ramp(610.2,6.8,3,7.4,1.1,-1);
 {const q=place(615.6,2.6);if(q){for(const g of[-1,1])q.Q(S.trim,[[g*2.6,-1.6,.14],[g*1,-1.6,.6],[g*1,1.6,.6],[g*2.6,1.6,.14]],[g*.28,0,.96],RAMP);q.B(S.trim,0,0,.3,2,.6,3.2,RAMP,true);for(const g of[-1,1])q.Q(S.trim,[[-2.6,g*1.6,.1],[2.6,g*1.6,.1],[1,g*1.6,.6],[-1,g*1.6,.6]],[0,g],WHITE);q.rod(S.met,[-2.6,1.2,.5],[2.6,1.2,.5],.03,GREEN);for(const u of[-2.5,0,2.5])q.rod(S.met,[u,1.2,.1],[u,1.2,.5],.025,GREEN)}}
 // the net over the sand
 {const p=[place(686.8,-9.6),place(686.8,4.2)];if(p[0]&&p[1]){for(const q of p){q.rod(S.met,[0,0,0],[0,0,2.5],.045,MET);q.post(0,0,.08)}for(const h of[1.5,1.8,2.1,2.4]){const e=q=>{const v=q.p(0,0,h);return v};rod(S.met,e(p[0]),e(p[1]),.012,h>2.3?WHITE:BLACK)}}}
}
