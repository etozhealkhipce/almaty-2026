// Zone almaly: Kazybek bi from Adi Sharipov street west to Muratbaev street, both sides, 286 m. Outlines, addresses, drives: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 4904953 (24 March 2022, no leaves), 4980969 (28 March 2022), 6198777 and 6198793 (7 October 2022), the pictures of the Bastau complex (139, three houses of 13 storeys, 2016) at kn.kz and novostroyki-almaty.kz, the satellite for roofs and parking.
// a = metres west along the street from the crossing with Sharipov street, c = metres north. The places of the photographs are some 10 m behind their real ones. Format: README.md here.
// On no picture: the yard sides of 116, 124 and 58, the western and northern walls of the two rear houses of 139. They repeat the sides that are seen, or stay plain. The carriageway keeps the 13 m of the map, in life it is nearer to 9 m between Shagabutdinov and Muratbaev.
import {C,r2} from './republic-parts.js';import {hash} from '../series.js';
import {five,door,bench,bin,fence,streetLamp,walls,streetObjects,roadSign,roadPaint,panelJoints,bayStripes,loggiaStack,displayWindow,framedWindow,wallText,signalPost,noStopSign,guardBooth,lowWall,namesBoard,loweredBoom,conditioner} from './street-kit.js';
const L=286.37,A=[-2527,424],U=[-285/L,28/L],N=[-U[1],U[0]];
const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]),line=P=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>line([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=(NORTH+180)%360,WEST=HEAD(...U),EAST=(WEST+180)%360;

// ---------------------------------------------------------------- houses
const H4=13.7,H5=16.9,H13=41.7,LV=13,FH=(H13-1)/LV;
const south=e=>e.N[1]>.7,east=e=>e.N[0]>.7,end=e=>e.L<20&&Math.abs(e.N[1])>.7;
/** the stairs of 116 and 124 open to the street, their narrow windows stand over the doors */
const D116=[25,39.8,54.6,69.4,84.2,99,113.8,128.4],D124=[167.4,183,198.6,214.2,229.8,245.4,261];
export const houses=[
 [...at(75,-24),five('panel',{h:H5,wall:'#a19b8f',sd:.83,shape:1,roof:'#8a9694',plinth:'#625d56',entrances:D116.map(a=>at(a,-17.9))})],
 [...at(214,-23),five('panel',{h:H5,wall:'#969085',sd:.77,shape:1,roof:'#7e9294',plinth:'#5b5750',entrances:D124.map(a=>at(a,-15-1.6*(a-159.5)/110))})],
 [...at(122,50),five('panel',{h:H5,wall:'#b8b0a0',sd:.86,shape:2,roof:'#b3b7b4',plinth:'#77706a'})],
 // Muratbaev street 110: four storeys, both ends without windows, a hipped tin roof
 [...at(266,35),five('panel',{lv:4,h:H4,wall:'#8f8779',sd:.72,shape:1,roof:'#a5adab',plinth:'#625c53',blind:end})],
 // 139, the three towers; the southern and eastern walls of the first are covered by balconies and drawn below
 [...at(166,22),{lv:LV,kind:3,k:11,sd:.73,h:H13,wall:'#d8a084',shape:0,roof:'#9a9891',balconies:false,shops:0,plinth:C('#6b3527'),blind:e=>south(e)||east(e),entrances:[at(164,13.05)]}],
 [...at(229,38),{lv:LV,kind:3,k:11,sd:.73,h:H13,wall:'#e9e4d6',shape:0,roof:'#c9c4b6',balconies:false,shops:0,plinth:C('#6b3527'),entrances:[at(220.7,24.4),at(220.5,51.2)]}],
 [...at(202,48),{lv:LV,kind:3,k:11,sd:.73,h:H13,wall:'#ebe5d2',shape:0,roof:'#8d8b85',balconies:false,shops:0,plinth:C('#6b3527'),entrances:[at(202,41.1)]}],
 // behind the first tower: a private house with a shop under a dark tin roof
 [...at(168,40),{lv:2,kind:5,k:8,sd:.45,h:6.6,wall:'#6f8a72',shape:1,roof:'#5a3f3c'}],
 // the school on Aiteke bi beyond the lawn: red walls over a pale foot, tin roofs
 [...at(58,63),{lv:2,kind:8,k:8,sd:.55,h:7.6,wall:'#ad5440',shape:0,roof:'#c6c8c4',plinth:C('#c9c2b4')}]];
/** the one-storey link of brick tiles between the two rear towers */
export const build=[{ring:strip(210,220.8,45.5,56).flat(),kind:4,k:8,sd:.5,lv:1,h:4.1,wall:'#8a4a38',shape:0,roof:'#8d8b85',one:'kazybek-bi-10 139'}];
export const fronts=[door(at(157.2,18.6),4),door(at(157.2,27.2),0),door(at(159.6,42.8),10)];

// ---------------------------------------------------------------- the ground
/** the row of parked cars east of Shagabutdinov street stands outside the lanes; the asphalt before the towers */
export const wide=[line([[13.5,.9],[16.5,3.9],[103.5,3.9],[106.2,4.2],[106.2,.9]]),line([[110.4,.9],[110.4,4.2],[113,3.9],[128.5,3.9],[131.5,.9]]),strip(156,239.6,3.5,11.4)];
const paved=P=>[2,line(P),null,true],soil=P=>[0,line(P),null,true],box=(a0,a1,c0,c1)=>[[a0,c0],[a1,c0],[a1,c1],[a0,c1]];
const disc=(a,c,r,n=18)=>Array.from({length:n},(_,i)=>[a+Math.cos(i*2*Math.PI/n)*r,c+Math.sin(i*2*Math.PI/n)*r]);
const PLAY=[200,23.4];
/** a straight path w wide */
const path=(p,q,w)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=-(q[1]-p[1])/l*w/2,y=(q[0]-p[0])/l*w/2;return paved([[p[0]+x,p[1]+y],[q[0]+x,q[1]+y],[q[0]-x,q[1]-y],[p[0]-x,p[1]-y]])};
export const inlay=[
 // north, east block: bare earth with the trees at the kerb, the walk behind it
 soil(box(16,105.9,1.2,5.5)),soil(box(110.7,133,1.2,5.5)),paved(box(12,105.9,5.5,8)),paved(box(110.7,137,5.5,8)),
 // north, west block: a walk between the kerb and the parking, earth with shrubs before Muratbaev 110
 paved([[150,1.4],[239.6,1.7],[279,1.9],[279,4.5],[239.6,4.5],[239.6,3.5],[150,3.5]]),soil(box(239.8,276,4.5,13.8)),
 paved(box(156,182,11.4,13.1)),paved(box(186.3,214.4,11.4,13.2)),paved(box(218.6,239.8,11.4,15.2)),
 // the yard of 139: a round place of rubber, four paths, lawn between them
 soil(box(187,213.6,13.2,33)),path([188.5,14.5],[211.5,32],1.7),path([211.5,14.5],[188.5,32],1.7),path([200,13],[200,33],1.7),paved(disc(...PLAY,7)),[8,line(disc(...PLAY,5.2)),[122,62,52,255],true],
 // south: the walk lies at the kerb, then earth up to the houses, a path to every door
 paved([[12,-11.4],[137,-11],[137,-14.4],[12,-14.4]]),soil(box(15,136.4,-17.9,-14.4)),paved([[152,-10.8],[280,-10.4],[280,-13.9],[152,-13.9]]),soil([[153,-13.9],[275,-13.9],[275,-16.8],[153,-15.2]]),
 ...D116.map(a=>paved(box(a-.85,a+.85,-18,-14.3))),...D124.map(a=>paved(box(a-.85,a+.85,-17,-13.8)))];
export const clear=[strip(13,137.5,1,13),strip(13,137.5,-17.6,-10.2),strip(149.5,240,1.2,13.2),strip(240,280,1.2,13.6),strip(152,280,-16.4,-10),strip(152,194,13,33.5),strip(187,214,13,34)];

// ---------------------------------------------------------------- what stands on it
const T=[
 // north at the kerb, east block: elms of every age, two and three together, gaps where one fell
 [18.2,4.8,9,'elm'],[24.6,4.7,14.5,'street'],[27.3,4.9,12,'elm'],[37.9,4.8,15.5,'street'],[45.2,4.6,8,'elm'],[52.4,4.9,14,'street'],[54.1,4.6,12.6,'elm'],[63.3,4.8,16,'street'],[71.8,4.7,13.2,'elm'],[74.4,4.9,15.4,'street'],[76.1,4.7,14.2,'street'],[86.7,4.8,10.4,'elm'],[93.2,4.7,15,'street'],[101.4,4.9,12.4,'elm'],
 [113.6,4.8,14.6,'street'],[121.9,4.7,11.8,'elm'],[125.3,4.9,15.2,'street'],[131.6,4.8,6.2,'oak'],
 // behind the walk and across the lawn as far as the school
 [16.4,10.4,17,'street'],[21.7,16.8,12,'elm'],[29.8,11.6,13,'elm'],[33.6,22.4,15,'oak'],[41.8,10.2,16,'street'],[47.5,18,11.6,'elm'],[56.2,11.3,14.6,'elm'],[60.4,34,13,'elm'],[69.3,10.4,15.2,'street'],[72.6,17.4,12.8,'oak'],[80.2,11.8,13.6,'elm'],[84.6,27,14.4,'elm'],[90.4,16.2,10.8,'elm'],[97.4,10.6,15.8,'street'],[99.8,22.8,12.2,'elm'],
 [112.4,11,12.6,'elm'],[119.4,11.2,14,'street'],[126.8,10.6,11,'elm'],[132.8,13.4,15,'street'],[134.4,21,10,'elm'],
 // the corner before the first tower: maples and a young pair in the bed
 [151.4,5.4,13.6,'elm'],[153.7,8.8,15.2,'street'],[152.2,14.2,9.6,'elm'],[154.4,20.4,11,'elm'],
 // the yard of the towers, planted in 2016
 [189.6,20,4.4,'birch'],[192.8,29.4,5.6,'oak'],[207.6,30.2,5,'birch'],[210.4,19.8,4.8,'oak'],[196.4,14.8,3.8,'birch'],[205.2,15.2,4.6,'birch'],[196.4,15.9,1.1,4],[212.2,26.2,1.2,4],[189,25.4,1.3,4],
 // before Muratbaev 110: an old elm of three trunks, junipers, shrubs
 [243.2,8.6,12.4,'elm'],[247.6,6.4,14,'street'],[255.4,7.2,14.8,'street'],[256.5,7.8,13.6,'street'],[256.1,6.5,12.6,'elm'],[265.3,9.2,11.8,'elm'],[268.8,6.2,3.1,3],[270.6,7.1,2.6,3],[272.4,6,3.4,3],[274.5,10.8,15,'street'],[251.3,10.4,1.7,4],[260.4,6.4,1.5,4],[262.6,11.2,1.9,4],
 // south, east block: an old spreading elm at 37, close old trunks further on
 [19.6,-15.7,9.4,'elm'],[33.4,-15.6,16.4,'street'],[45.9,-15.8,13.8,'elm'],[50.2,-15.4,15.6,'street'],[60.8,-15.6,17,'street'],[63.4,-15.9,14.2,'elm'],[74.6,-15.5,15.8,'street'],[79.7,-15.8,16.6,'street'],[89.6,-15.6,12.2,'elm'],[93.8,-15.5,16.2,'street'],[104.6,-15.7,14.8,'street'],[108,-15.5,11.4,'elm'],[119.8,-15.6,15.4,'street'],[123.6,-15.9,13.4,'elm'],[134.2,-15.6,14.4,'elm'],
 // south, west block: thin old trunks that lean over the walk
 [155.4,-14.9,13.4,'elm'],[160.8,-14.7,15.8,'street'],[171.6,-14.7,14.2,'elm'],[174.2,-14.8,16,'street'],[179.4,-14.7,12.2,'elm'],[188.7,-14.8,15.4,'street'],[193.6,-14.7,13,'elm'],[204.2,-14.8,16.6,'street'],[207.4,-14.7,14.8,'street'],[218.6,-14.9,15.8,'street'],[221.8,-14.8,11.6,'elm'],[224.9,-14.9,14.4,'street'],[235.2,-14.8,13.6,'elm'],[238.6,-14.9,16.2,'street'],[250.2,-15,12.8,'elm'],[254.3,-14.9,15.6,'street'],[265.9,-15,14.4,'street'],[271.8,-14.9,16.4,'street'],[273.6,-19.2,11,'elm']];
/** shrubs nobody clips, with holes; none in the way to a door */
const DOORS=[...D116,...D124],shrubs=(a0,a1,c,step,h0,h1)=>{for(let a=a0;a<a1;){const p=hash(a,c,31),q=hash(a,c,32),z=c+(p-.5)*.7;if(q>.17&&!DOORS.some(d=>Math.abs(d-a)<2.9)&&!T.some(t=>Math.hypot(t[0]-a,t[1]-z)<.8))T.push([+a.toFixed(2),+z.toFixed(2),+(h0+(h1-h0)*p).toFixed(1),4]);a+=step*(.7+.6*q)}};
shrubs(17,49,-16.3,1.9,1,1.7);shrubs(50,136,-16.2,2.3,1.2,2.4);shrubs(160,268,-15.2,3.1,.9,1.9);shrubs(47,103,11.9,3.3,.9,2.1);shrubs(114,134,9.6,2.8,1,2.2);shrubs(241,275,12.4,3,1,1.8);
export const trees=T.map(([a,c,...o])=>[...at(a,c),...o]);
const cover=(a0,a1,c0,c1)=>{const o=[];for(let a=a0;a<a1;a+=26){const P=strip(a,Math.min(a1,a+26),c0,c1),x=P.map(p=>p[0]),z=P.map(p=>p[1]);o.push([Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)])}return o};
export const noTrees=[...cover(12,138,-17.6,13),...cover(150,280,-16,13)];
/** the masts stand on the south side, behind the walk */
export const lamps=[[28.6,-14.75],[63.9,-14.8],[97,-14.75],[130.4,-14.8],[169.4,-14.2],[202,-14.2],[232.6,-14.25],[263,-14.25]].map(([a,c])=>streetLamp(at(a,c),Math.atan2(N[1],N[0])));
export const things=[bin(at(12.6,8.9),EAST),bin(at(150.6,-14.6),NORTH),bin(at(188.6,13.9),SOUTH),bin(at(211.4,13.9),SOUTH),
 ...[[196.2,30.2,0],[203.8,30.4,0],[193.6,17.2,1],[206.6,17,1]].map(([a,c,s])=>bench(at(a,c),s?NORTH:SOUTH,'bench_slab')),[...at(201.4,24.4),WEST,'slide'],[...at(191.4,25.6),SOUTH,'swing'],[...at(208.4,24.6),SOUTH,'seesaw']];
/** the row at the kerb is close but not even; before the towers cars stand with the nose to the fence */
const along=[18.6,24.1,30.4,36,41.7,49.8,55.5,61.1,67.2,72.8,81,86.7,92.4,98.3,114.3,120,125.8],nose=[161.2,164,170.3,173.1,190.3,192.2,197.7,200.4,203.2,208.6,211.3,223.6,226.4,229.3,234.7];
export const cars=[...along.map(a=>[...at(a,2.75),U[0],U[1]]),...nose.map((a,i)=>{const g=i%4===2?-1:1;return[...at(a,8.4+hash(a,7,3)*.5),N[0]*g,N[1]*g]})];
export const fences=[fence(line([[17,-15],[24,-15]]),0,.7),fence(line([[26.2,-15],[38.6,-15]]),0,.7),fence(line([[41,-15],[48,-15]]),0,.7),
 fence(line([[46,10.9],[78,10.9]]),0,1.1),fence(line([[80,10.9],[103,10.9]]),0,1.1),fence(line([[112,14.2],[132,14.2]]),0,1.1),
 fence(line([[188,13.4],[198.6,13.4]]),0,.8),fence(line([[201.4,13.4],[213,13.4]]),0,.8),fence(line([[243,5],[258,5]]),5,.5),/* the booth is solid */fence(line([[186.9,9.1],[188.9,9.1],[188.9,11.1],[186.9,11.1],[186.9,9.1]]),5,2.4)];
const P=roadPaint(at);
export const marks=[
 ...[[29,-1.6,4.6,1.4,.3],[47,-7.8,3.2,1.8,.34],[66,-3.2,6,1.1,.4],[88,-8.6,4,1.5,.3],[119,-2.4,3.6,1.8,.34],[158,-7.4,5.2,1.2,.36],[176,-.6,3,1.6,.3],[206,-3.8,6.6,1.1,.42],[233,-8.2,3.4,1.7,.3],[256,-1.8,4.4,1.5,.36]].flatMap(p=>P.patch(...p)),
 // the long joint in the middle, broken in places
 ...[[[16,-4.9],[27,-4.6],[38,-5],[49,-4.7]],[[53,-4.8],[66,-4.5],[79,-4.9],[92,-4.6]],[[95,-4.8],[108,-4.5],[121,-4.9],[131,-4.6]],[[156,-4.7],[169,-4.4],[182,-4.8],[195,-4.5]],[[198,-4.6],[212,-4.3],[226,-4.7],[240,-4.4]],[[243,-4.5],[256,-4.2],[270,-4.5]],[[163,-1],[166,-1.8],[171,-1.4]],[[73,-8],[76,-7.2],[81,-7.6]]].flatMap(P.crack),
 // the crossing east of Shagabutdinov street, and the hatched corner behind it
 ...Array.from({length:12},(_,i)=>P.line([133.2,-10.4+i*.98],[137,-10.4+i*.98],.46)),
 P.line([139.2,.9],[141.6,-1],.14),P.line([141.6,-1],[146,-.4],.14),P.line([141.2,.6],[142.6,-.8],.2),P.line([143,1],[144.4,-.6],.2)];
/** no line divides the carriageway on any photograph */
export const noPaint=[[-2805,408,-2538,464]];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** the four walls of a house by its corners, left to right as seen from outside: a0 a1 east and west, c0 c1 south and north */
const four=(k,a0,a1,c0,c1)=>{const m=[(a0+a1)/2,(c0+c1)/2];return{[k+'s']:onWall(m,[a1,c0],[a0,c0]),[k+'e']:onWall(m,[a0,c0],[a0,c1]),[k+'n']:onWall(m,[a0,c1],[a1,c1]),[k+'w']:onWall(m,[a1,c1],[a1,c0])}};
const WALL={...four('p',157.2,175.2,13.05,31.15),h110:onWall([266,35],[273.5,14],[258,14.2]),n110:onWall([266,35],[258.7,56.6],[274.2,56.3]),
 qs:onWall([229,38],[238.6,15.4],[220.8,15.1]),qe:onWall([229,38],[220.8,15.1],[220.3,60.6]),qw:onWall([229,38],[238.1,60.8],[238.6,15.4]),qn:onWall([229,38],[220.3,60.6],[238.1,60.8]),
 rs:onWall([202,48],[210,41],[193.5,41.3]),re:onWall([202,48],[193.5,41.3],[193.8,56.1]),rw:onWall([202,48],[210.3,55.7],[210,41]),
 s58:onWall([122,50],[129.2,15.8],[116.7,15.5]),e58:onWall([122,50],[116.7,15.5],[115.5,85.4]),
 e116:onWall([75,-24],[17.4,-29.4],[17.4,-17.9]),n116:onWall([75,-24],[17.4,-17.9],[135.8,-18]),w116:onWall([75,-24],[135.8,-18],[135.7,-29.5]),
 e124:onWall([214,-23],[158.7,-28.1],[159.5,-15]),n124:onWall([214,-23],[159.5,-15],[269.6,-16.6]),w124:onWall([214,-23],[269.6,-16.6],[269.6,-30.3])};
const TEAL=C('#1f7f86'),CREAM=C('#d6cd9c'),PINK=C('#d3a091'),PALE=C('#e6e0cf'),BRICK=C('#7a3b2b'),DARK=C('#3b2a27'),JOINT=C('#c6c1b3'),EAVE=C('#57504a');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 /** a column of balconies from the second storey to the roof, with its strip of tin over the last */
 const stack=(W,u,w,color,seed)=>{if(!W)return;loggiaStack(kit,W,u,w,{h0:.7+FH,floors:LV-1,fh:FH,depth:1.1,rail:1.1,color,seed,cell:1.7});W.B(S.met,u,H13+.35,.55,w+.2,1.3,1.3,TEAL)};
 const brim=W=>W&&W.B(S.met,W.L/2,H13+.3,.02,W.L+.2,1.1,.3,TEAL),bayAt=(W,i,n=1)=>{const m=Math.max(1,Math.floor((W.L-.9)/2.9)),d=(W.L-.9)/m;return[.45+(i+n/2)*d,n*d]};
 const paint=(W,B)=>bayStripes(kit,W,B,{lv:LV,h:H13,low:1,foot:BRICK});
 // ---- 139, the first tower: balconies of blue-green tin and a panel of brown tiles to the street, cream and blue-green balconies to Shagabutdinov street over the shops
 {const s=wall('ps'),e=wall('pe'),n=wall('pn'),w=wall('pw');
  if(s){s.B(S.trim,.75,H13/2+1.9,.02,1.5,H13-3.8,.06,PALE);s.B(S.trim,4.6,2,.03,9.2,4,.1,BRICK);stack(s,5.1,7,TEAL,3);s.B(S.trim,13.55,H13/2,.05,9,H13,.14,BRICK);
   // the sheets of the painted panel, without its picture
   for(let i=0;i<4;i++)for(let j=0;j<9;j++){const k=.86+.26*hash(i*3+1,j*5+2,41);s.B(S.trim,10.95+i*1.72,14.6+j*2.9,.14,1.7,2.88,.05,TEAL.map(v=>v*k))}
   s.B(S.met,11.2,3.5,.9,3.8,.16,1.8,DARK)}
  if(e){e.B(S.trim,e.L/2,2,.03,e.L,4,.08,BRICK);stack(e,6.3,12.2,CREAM,11);stack(e,15.2,5.5,TEAL,17);displayWindow(kit,e,1.9,2.6,{trade:'food',top:2.9});displayWindow(kit,e,10.2,3,{trade:'food',top:2.9});displayWindow(kit,e,16.9,1.9,{trade:'food',top:2.9});conditioner(S,e,3.7,3.3)}
  if(n)paint(n,[]);if(w){paint(w,[]);const[u,l]=bayAt(w,1,2);stack(w,u,l,TEAL,23)}for(const W of[s,e,n,w])brim(W)}
 // ---- the second: blue-green, cream and blue-green balconies between pink strips, pink fields on the white southern end
 {const s=wall('qs'),e=wall('qe'),w=wall('qw'),n=wall('qn');
  for(const[W,k]of[[e,31],[w,47]])if(W){paint(W,[[3,1,LV,PINK],[11,1,LV,PINK]]);for(const[i,m,c]of[[0,3,TEAL],[4,7,CREAM],[12,3,TEAL]]){const[u,l]=bayAt(W,i,m);stack(W,u,l-.2,c,k+i)}for(const i of[3,11]){const[u,l]=bayAt(W,i);W.B(S.trim,u,H13+.7,-.9,l,1.9,2,PINK)}}
  if(s){paint(s,Array.from({length:12},(_,j)=>j%2?[[1,j+1,j+2,PINK],[3,j+1,j+2,PINK]]:[[0,j+1,j+2,PINK],[2,j+1,j+2,PINK]]).flat());
   // the hotel on its second storey: an iron stair along the wall to a landing with a door, a dark canopy, the word over it
   const top=.7+FH;for(let i=0;i<14;i++)s.B(S.met,8.9-i*.3,.24+(top-.24)*(i+1)/14-.06,1.35,.34,.07,1.2,DARK);s.B(S.met,2.75,top-.08,1.1,4.3,.16,1.9,DARK);
   for(const u of[.8,4.6])for(const o of[1.9])s.B(S.met,u,top/2,o,.12,top,.12,DARK);for(const h of[.55,1.05])s.B(S.met,2.75,top+h,2,4.3,.05,.05,DARK);
   for(const o of[.8,1.92])for(const h of[-.08,.55,1.05])kit.rod(S.met,s.at(4.8,top+h,o),s.at(9.05,.24+h,o),.03,DARK);
   framedWindow(kit,s,2.6,top+.05,top+2.25,1.5,{bars:2});s.B(S.met,3.4,top+2.75,1.3,6.4,.22,2.6,DARK);wallText(kit,s,'ҚОНАҚ ҮЙ',3.4,top+3.3,.66,C('#2c8a55'),{offset:2.5})}
  if(n)paint(n,[]);brim(s);brim(n)}
 // ---- the third stands back in the yard: pale, one wide column of blue-green balconies
 {const s=wall('rs'),e=wall('re'),w=wall('rw');if(s){paint(s,[]);const[u,l]=bayAt(s,1,3);stack(s,u,l,TEAL,61)}for(const W of[e,w])if(W)paint(W,[]);for(const W of[s,e,w])brim(W)}
 // ---- the panel houses: pale mended joints, dark eaves; the plate of an aerial on Muratbaev 110
 for(const[n,lv,h,k,some]of[['h110',4,H4,3,.8],['n110',4,H4,5,.7],['s58',5,H5,7,.6],['e58',5,H5,9,.5],['e116',5,H5,13,.7],['n116',5,H5,15,.72],['w116',5,H5,17,.7],['e124',5,H5,19,.7],['n124',5,H5,21,.62],['w124',5,H5,23,.7]]){const W=wall(n);if(!W)continue;panelJoints(kit,W,lv,h,JOINT,some,k);W.B(S.met,W.L/2,h-.05,.28,W.L+.5,.16,.56,EAVE)}
 {const W=wall('h110');if(W){conditioner(S,W,9.4,9.6);conditioner(S,W,13.6,12.2);W.B(S.met,12.4,2.6,.35,.75,.75,.07,PALE);W.B(S.met,12.4,2.6,.15,.06,.06,.36,DARK)}}
 // ---- the crossings: lights on yellow posts, signs on yellow boards seen from both ways
 const YELLOW=C('#d59a1d');signalPost(place(7.8,2.4),{foot:YELLOW,side:-1});signalPost(place(8,-12.6),{foot:YELLOW,side:1,g:1});signalPost(place(279.6,2.7),{foot:YELLOW,side:-1});signalPost(place(279.8,-11.6),{foot:YELLOW,side:1,g:1});
 for(const[a,c]of[[13.4,1.8],[12.9,-12.4],[131.8,4.4],[138.2,-11.7],[273.4,2.6],[273.2,-11.3]]){const q=place(a,c);roadSign(q,{h:2.5,w:.8,g:-1});roadSign(q,{h:2.5,w:.8,g:1,post:false})}
 noStopSign(place(154.6,2));namesBoard(place(67.4,-14.9),[['↔','АДИ ШАРИПОВА']],{g:1});
 // ---- the parking before the towers: the booth, lowered booms at both ways in, the low wall under the shrubs of 110
 guardBooth(place(187.9,10.1),{size:2,wall:C('#4a342d'),roof:C('#33302e')});loweredBoom(place(188.4,3.9),4.6);loweredBoom(place(220.6,3.9),4.6);lowWall(place,243,258,5,{h:.42});
}
