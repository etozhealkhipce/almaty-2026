// Zone circus: Karasai batyr street from Mukanov west to Baizakov, both sides, 274 m, with the crossing of Zhumaliev. Outlines, addresses, passages, walks, lawns: OpenStreetMap (much of it drawn anew in September and October 2026).
// Looks from pictures that were only looked at: KartaView drives 7380217 of 10 June 2023 (to Mukanov, then down it), 6030185 of 5 September 2022 (Zhumaliev), 4730361 of 9 March 2022 (Baizakov), 528823 of August 2017 (Mukanov);
// the press of the city on 126 (June 2025: an extension pulled down; December 2023: a memorial plate), a clinic in 194. Roofs, kerbs, parked cars: Esri World Imagery of 2026; a roof there leans .22 m to the east and .36 m to the north of its foot for a metre of height.
// a = metres west of the middle of Mukanov, c = metres north of the chord to the middle of Baizakov: at(a, c). The north kerb runs at 4.8 with a row of parked cars, the south one at -6.2. Format: README.md here.
// No drive goes along the middle of the piece. On no picture: the street fronts of 126, 128, 151 and 153 between their ends (length and place of the loggias of 151 and 153 are read off the slanting view of the satellite, those of 126 and 128 are the ones of its yard), the ground floors there.
// The north end of 233 Mukanov stands 13 m further north than the map has it: so say the satellite and the drive of 2023; its south half stands where the map has it.
import {C,r2} from './republic-parts.js';
import {five,bench,bin,streetLamp,fence,door,walls,sign,streetObjects,roadSign,signalPost,laneMast,laneLimit,roadPaint,panelJoints,loggiaStack,cladFront,balconyColumns,conditioner,bikeDock,pillarFence} from './street-kit.js';
const L=Math.hypot(273,27),A=[-3067,1045],U=[-273/L,27/L],N=[-U[1],U[0]],NORTH=354,SOUTH=174;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),box=(...q)=>strip(...q).flat();

// ---------------------------------------------------------------- houses
/** five storeys of 3.08 m, nine of 3.16 m, six of 3.2 m */
const GONE={gone:true},H5=16.4,F5=3.08,H9=29.4,F9=28.4/9,H6=20.2,F6=3.2,end=e=>e.L<16.5;
const flats=o=>five('panel',{h:H5,shape:1,balconies:false,shops:0,blind:end,...o});
/** nine storeys clad in slabs of stone, 1985: loggias are drawn below */
const slabs9=(wall,o)=>({lv:9,h:H9,kind:3,k:10,sd:.7,wall,shape:0,roof:'#7d7f7b',shops:0,balconies:false,plinth:C('#6d5f56'),...o});
const W151='#b7ae9f',R151='#b3bcbb',W194='#dcdbd6';
export const houses=[
 [...at(68,24),GONE],[...at(250,24),GONE],[...at(45,-47),GONE],[...at(250,-70),GONE],
 [...at(35.8,92),slabs9('#aa9f97')],
 // 233, three storeys on the map: the part over the way to the yard and the south half
 [...at(44,-122.3),slabs9('#ada196',{lv:8,pass:true})],[...at(42,-150),slabs9('#b5aa9f')],
 [...at(248,64),five('panel',{h:H5,wall:'#a89f91',shape:0,roof:'#7b7f7b',sd:.76,plinth:'#6f6a62',blind:end})],
 // 153: brown-grey slabs, as its end on Zhumaliev shows; 126 pale slabs; 128 between the two
 [...at(200,20),flats({wall:'#9b9085',roof:'#98a39f',plinth:'#6a635b',sd:.78,entrances:[172,188,205,225].map(a=>at(a,27.6))})],
 [...at(90,-33),flats({wall:'#bfb8a8',roof:'#a3adac',plinth:'#7b766c',sd:.82,entrances:[61.2,80.6,99.9,119.3].map(a=>at(a,-40))})],
 [...at(195,-34),flats({wall:'#aca393',roof:'#94a5a9',plinth:'#6f695f',sd:.71,entrances:[169,186,204,221].map(a=>at(a,-41))})],
 // the low office in the yard of 126
 [...at(112.6,-77),{lv:2,kind:4,k:8,sd:.5,h:7.4,wall:'#c6bda9',shape:1,roof:'#9cb0b5',shops:0,balconies:false}]];
/** 151 and 194 stand over a passage to the yard: two parts on the ground and a bridge between them */
const p151=o=>({kind:3,k:0,sd:.8,lv:5,h:H5,wall:W151,shape:0,roof:R151,shops:0,balconies:false,plinth:C('#726c62'),one:'karasai-10 151',entrances:[],...o});
const p194=o=>({kind:4,k:12,sd:.4,lv:6,h:H6,wall:W194,shape:0,roof:'#6f7673',shops:0,balconies:false,plinth:C('#5d6064'),one:'karasai-10 194',entrances:[],...o});
const p200=o=>({kind:3,k:0,sd:.74,lv:5,h:H5,wall:'#94897d',shape:2,shops:0,balconies:false,plinth:C('#675f57'),...o});
/** the north half of 233 climbs with Mukanov in three parts, each on a floor of its own */
const P233=[[[45.5,-27],[30.5,-28],[30.5,-33],[23.5,-33],[23.5,-59],[40.5,-59],[40.5,-55],[35,-55],[35,-40],[45.5,-40]],[[40.5,-59],[28.5,-59],[29.5,-87],[33.5,-87],[33.5,-107],[45.9,-107],[45.5,-82],[40.5,-82]],[[46,-107],[33.5,-107],[33.5,-121.7],[46,-120.7]]];
const E233=[[[35,-47]],[[40.5,-68],[45.8,-96]],[[46,-113.5]]];
export const build=[
 {ring:box(88.4,126.9,16.6,32.2),...p151({entrances:[at(96,32.2),at(111.2,32.2)]})},{ring:box(48.2,84.6,16.6,32.2),...p151({entrances:[at(54.3,32.2),at(70.7,32.2)]})},
 {ring:box(84.6,88.4,16.6,32.2),...p151({lv:4,min:F5})},
 // the hipped roof of tin lies over all three
 {ring:box(48.1,127,16.5,32.3),...p151({k:15,sd:.2,lv:1,min:H5-.1,h:H5+.45,shape:1})},
 {ring:box(241.3,258.8,12.5,33.5),...p194({entrances:[at(258.8,23)]})},{ring:box(241.3,258.8,36.7,41),...p194()},{ring:box(241.3,258.8,33.5,36.7),...p194({lv:5,min:F6})},
 ...P233.map((P,i)=>({ring:ring(...P).flat(),...slabs9(['#b3a79c','#ada196','#b5aa9f'][i]),entrances:E233[i].map(p=>at(...p))})),
 // the shop in the corner of 233
 {ring:box(22,30.4,-33.1,-27.6),kind:1,k:4,sd:.5,lv:1,h:4.3,wall:'#7a5a4b',shape:0,roof:'#a39c90',shops:0,balconies:false,entrances:[]},
 // 200 Baizakov: a dark roof over its north half, pale tin over the south one
 {ring:box(243.9,256.2,-66,-27.7),...p200({roof:'#4d3b35',entrances:[at(243.9,-38),at(243.9,-55)]})},{ring:box(243.9,256.2,-115.3,-66),...p200({wall:'#9f968b',roof:'#a9bcc0',entrances:[at(243.9,-80),at(243.9,-100)]})}];
// 194 and 153 keep the doors of the map
export const fronts=[door(at(256.2,-36),1),door(at(256.2,-49),11)];

// ---------------------------------------------------------------- the ground
/** the south kerb, one lane further out than on the map */
export const wide=[ring([18.4,-4.6],[21.4,-6.2],[121.4,-6.2],[124.4,-4.6]),ring([161,-4.8],[164,-6.2],[236.4,-6.2],[236.4,-4.8]),
 // the drives through 151 and 194
 strip(84.7,88.3,15,33.6),strip(239.5,260.6,33.7,36.5)];
const soil=(...P)=>[0,ring(...P),null,true],pave=(...P)=>[2,ring(...P),null,true],lane=(...q)=>[2,strip(...q),null,true];
/** the middle of the south walk, 2.3 m wide, comes nearer to the houses towards the west */
const w=a=>a<138?-10.4-(a-14)*.0135:-12.1-(a-152)*.0205,walk=(a0,a1)=>pave([a0,w(a0)+1.15],[a1,w(a1)+1.15],[a1,w(a1)-1.15],[a0,w(a0)-1.15]);
const verge=(a0,a1)=>soil([a0,-5],[a1,-5],[a1,w(a1)+1.15],[a0,w(a0)+1.15]),back=(a0,a1,c)=>soil([a0,w(a0)-1.15],[a1,w(a1)-1.15],[a1,c],[a0,c]);
export const inlay=[
 // north, Mukanov to Zhumaliev: the walk lies at the kerb behind the cars, a lawn goes on to the house
 pave([15.4,4.4],[83.6,4.4],[83.6,7.4],[15.4,7.4]),soil([17,7.4],[83.6,7.4],[83.6,10.4],[17,10.4]),soil([89.2,7.4],[132,7.4],[132,10.4],[89.2,10.4]),
 // Zhumaliev to the forecourt of 194: earth with a row of trees, the walk, a lawn
 soil([156,4.4],[241,4.4],[241,6.6],[156,6.6]),pave([160,6.6],[241,6.6],[241,8.7],[160,8.7]),soil([160,8.7],[227.8,8.7],[227.8,10.3],[160,10.3]),
 pave([227.8,8.7],[231.2,8.7],[231.2,12.5],[227.8,12.5]),pave([241,4.2],[259.4,4.2],[259.4,12.4],[241,12.4]),
 // south: grass with trees, the walk, the thicket before the houses
 verge(17.4,76.4),pave([76.4,-5],[86.6,-5],[86.6,w(86.6)+1.15],[76.4,w(76.4)+1.15]),verge(86.6,124.6),walk(16,134),back(16,134,-14.6),
 // to the green door of the corner shop
 lane(13.6,22,-29.8,-28),
 verge(157,236.4),walk(152.4,236.6),back(152.4,236.6,-15.6),verge(241.4,256),pave([241.4,w(241)+1.15],[262,w(256)+1.15],[262,-15.4],[241.4,-15.4]),pave([249,-9.6],[255.4,-9.6],[255.4,-13],[249,-13])];
export const clear=[strip(16.6,131.5,4.9,16.4),strip(13.4,131.5,-25.4,-4.9),strip(152.6,268.6,4,12.4),strip(152.6,236.4,-26.4,-4.9),strip(241.6,263,-27.4,-5.2),strip(262,268.8,20,30),strip(21.5,29,-60,-27),strip(13.6,22,-31.6,-26.8)];
export const moveStops=[[...at(80.3,-6.8),...at(80.6,-8)]];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // north-east: drooping elms before 151, bushes between them
 [20.4,10.4,15.6,'street'],[25.8,12.6,12.2,'elm'],[33.6,9.8,17.2,'street'],[38.2,13,9.6,'elm'],[45,10.6,14.4,'elm'],[52.8,11.8,16.4,'street'],[57.6,9.4,7.2,'elm'],[63.8,12,13.4,'elm'],[72.4,10.2,15.8,'street'],[78.8,12.6,10.8,'elm'],
 [92.4,11.4,14.2,'elm'],[97.8,9.7,8.4,'elm'],[104.6,12.2,16.8,'street'],[112.4,10.4,13,'elm'],[117.2,13,10.2,'oak'],[124.8,9.8,15.2,'street'],[129.6,12.4,11.6,'elm'],
 [30.2,14.6,1.8,4],[42,14.2,1.4,4],[67.6,14.4,2,4],[76,14.6,1.5,4],[100.6,14.5,1.9,4],[121,14.7,1.6,4],
 // south-east: the great poplar at the corner, elms in the grass, a thicket before 126
 [15.6,-13.8,23,1],[24.8,-7.6,14.8,'street'],[31.4,-8.3,11.4,'elm'],[41.6,-7.5,15.8,'street'],[47,-8.4,6.4,'elm'],[55.8,-7.8,13.6,'elm'],[66.2,-8.2,16.6,'street'],[72.8,-7.7,9.8,'elm'],[90.4,-7.9,14.2,'elm'],[97,-8.6,17.4,'street'],[108.4,-7.6,12.4,'oak'],[114.2,-8.5,15.4,'elm'],
 [28,-14.6,13.2,'elm'],[36.4,-17.8,10.6,'elm'],[50.6,-16,12.8,'elm'],[60.4,-19.6,14.4,'elm'],[70,-15.4,9.2,'elm'],[78.8,-18.4,15.6,'street'],[88.2,-15.8,11.2,'elm'],[99.4,-19.2,13.8,'elm'],[107.6,-15.6,8.6,'elm'],[118.4,-18.2,14.8,'elm'],[127.4,-15.8,12,'elm'],
 [44.4,-16.8,2.2,4],[65.2,-17.2,1.8,4],[84,-20.4,2.4,4],[94,-17,1.6,4],[113,-20,2.1,4],
 // north-west: a row in the earth at the kerb and one behind the walk
 [157.6,10.8,14.6,'elm'],[164.2,5.8,12.8,'elm'],[172.8,5.6,15.4,'street'],[179.4,5.9,8.2,'elm'],[190.2,5.7,14,'elm'],[199.6,5.5,16.2,'street'],[205.4,5.9,7.4,'elm'],[214.8,5.7,13.2,'elm'],[223.2,5.6,15,'elm'],[235.6,5.8,11.2,'elm'],
 [166.8,10.6,11.8,'elm'],[176,9.9,15.8,'street'],[185.4,10.8,13.4,'elm'],[194.8,10,9.6,'elm'],[202.2,10.9,14.2,'elm'],[211,9.9,16.6,'street'],[220.6,10.7,12,'elm'],[237.6,10.4,9,'elm'],
 [170.4,11.4,1.6,4],[182,11.2,2,4],[198.4,11.5,1.4,4],[216,11.4,1.8,4],[225.4,11.3,1.2,4],
 // south-west: elms in the grass, older ones before 128
 [167.8,-7.8,15.2,'street'],[176.2,-8.6,12.6,'elm'],[183.4,-7.6,17,'street'],[188.6,-9,7.8,'elm'],[199.2,-8,14.4,'elm'],[208.8,-8.8,16.2,'street'],[215,-7.7,10.8,'elm'],[224.6,-8.5,14.8,'elm'],[232.4,-7.9,12.2,'oak'],
 [158.4,-16.8,13.6,'elm'],[168.6,-18.4,15.4,'elm'],[179,-17,10.4,'elm'],[190,-20.2,14.8,'street'],[201.6,-17.6,12.4,'elm'],[212.6,-20,9.4,'elm'],[222,-17.4,15.8,'elm'],[231.6,-19.8,13,'elm'],
 [173.6,-20.8,2.2,4],[196,-18.4,1.8,4],[217.4,-18.6,2,4],[246.4,-7.7,13.4,'elm'],[256.6,-9.2,15,'street'],[251,-20.4,14.2,'elm'],[260.2,-19.6,11.6,'elm']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[[20.2,-7.1],[59.6,-7],[103.2,-7.2],[172,-7.1],[205.2,-7],[234.4,-7.3]].map(p=>streetLamp(at(...p),4.61)).concat([[267.6,31.4]].map(p=>streetLamp(at(...p),3.03)));
export const things=[bin(at(157,7.6),SOUTH),bin(at(172.4,9),SOUTH),bin(at(88.4,-9.9),NORTH),bin(at(18.4,-8.6),NORTH),bin(at(245.4,11.6),SOUTH),bench(at(247.6,11.5),SOUTH)];
export const fences=[fence(ring([22.6,-46],[22.6,-57]),5,1.2)];
const car=(a,c,t=0)=>[...at(a,c),...[0,1].map(i=>+(U[i]+N[i]*t).toFixed(4))];
/** north kerb: the cars of the satellite; two before 126 at the lights */
export const cars=[25.6,31.4,37.2,50.4,56.2,62.8,69.6,75.2,98.2,105.4,112.4,170.2,175.8,182,187.8,194.2,200.6,217,222.8,229.4,236.2].map((a,i)=>car(a,3.72+.09*Math.sin(a*3),.02*Math.sin(i*5)));
const {line:paint,patch,crack}=roadPaint(at),dashes=(a0,a1,c)=>{const o=[];for(let a=a0;a<a1-.3;a+=4.6)o.push(paint([a,c],[Math.min(a1,a+1.6),c],.13));return o};
const ahead=(a,c)=>[paint([a,c],[a+3,c],.18),paint([a+2.5,c-.42],[a+3.7,c],.2),paint([a+2.5,c+.42],[a+3.7,c],.2)],turn=(a,c,s)=>[paint([a,c],[a+2.4,c],.18),paint([a+2.4,c],[a+3,c+s*.8],.18),paint([a+2.1,c+s*.75],[a+3.2,c+s*1.05],.2)];
export const marks=[...[[27,-1.2,3.8,1.5,.34],[49,.8,5.6,1.2,.31],[66,-3.4,2.8,1.9,.36],[93,1.2,4.2,1.4,.33],[111,-2.4,6.2,1.7,.35],[168,-.6,3.2,1.6,.32],[189,-3.8,5,1.3,.36],[209,1.4,2.6,1.8,.3],[227,-1.8,4.4,1.5,.34]].flatMap(p=>patch(...p)),
 ...[[[35,4.2],[35.6,.8],[35.1,-3],[35.4,-5.8]],[[72,-1.2],[78,-.8],[83.4,-1.5]],[[118.2,3.8],[118.7,-.6],[118.1,-5.6]],[[179.6,4],[180.2,.6],[179.7,-4.2]],[[213,-2.8],[219.4,-2.3],[225,-3]]].flatMap(crack),
 ...dashes(20,118,-4.5),...dashes(164,234,-4.4),...turn(236.6,-4.4,-1),...ahead(237.4,-1.5),...ahead(238.2,1.3)];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={w151:on([110,24],[126.9,16.6],[88.4,16.6]),e151:on([66,24],[84.6,16.6],[48.2,16.6]),/* the bridges share the floor of their neighbours */b151:on([110,24],[88.4,16.6],[84.6,16.6]),t1:on([110,24],[88.4,16.6],[88.4,32.2]),t2:on([66,24],[84.6,32.2],[84.6,16.6]),z151:on([110,24],[126.9,32.2],[126.9,16.6]),
 s153:on([200,20],[241.1,12.6],[159.5,12.7]),e153:on([200,20],[159.5,12.7],[159.5,27.6]),n126:on([90,-33],[51.6,-25.7],[129,-25.7]),s126:on([90,-33],[128.9,-40],[51.6,-39.9]),w126:on([90,-33],[129,-25.7],[128.9,-40]),e126:on([90,-33],[51.6,-39.9],[51.6,-25.7]),
 n128:on([195,-34],[159,-26.7],[231.7,-27.4]),e128:on([195,-34],[158.9,-40.9],[159,-26.7]),w200:on([250,-45],[256.2,-27.7],[256.2,-66]),n200:on([250,-45],[243.9,-27.7],[256.2,-27.7]),
 s194:on([250,24],[258.8,12.5],[241.3,12.5]),w194:on([250,24],[258.8,33.5],[258.8,12.5]),x194:on([250,39],[258.8,41],[258.8,36.7]),b194:on([250,24],[258.8,36.7],[258.8,33.5]),t3:on([250,24],[241.3,33.5],[258.8,33.5]),t4:on([250,39],[258.8,36.7],[241.3,36.7]),
 s227:on([35,30],[47.8,20.9],[19.8,20.4]),e227:on([35,30],[19.8,20.4],[19.5,47.4]),
 n233:on([38,-35],[30.5,-28],[45.5,-27]),e233:on([28,-45],[23.5,-59],[23.5,-33]),shopE:on([26,-30],[22,-33.1],[22,-27.6]),shopN:on([26,-30],[22,-27.6],[30.4,-27.6])};
const RAIL=C('#a59d8d'),PALE=C('#c3bcad'),BROWN=C('#6b4c3e'),CREAM=C('#d9d2c0'),BLUE=C('#1d4f94'),WHITE=[.62,.62,.59],PLAIN=C('#a39b8e'),NIGHT=[.05,.075,.13];
export function draw(kit){
 const{S,hash}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 /** stacks of loggias: [middle from the left, width], from the second storey to the last */
 const stacks=(W,P,color,o)=>{if(W)P.forEach(([u,w],i)=>loggiaStack(kit,W,u,w,{h0:.7+F5,floors:4,fh:F5,depth:1.1,color,seed:i*7+W.L,...o}))};
 // ---- the old flats: loggias in groups of every length, seams of the slabs, plain ends with streaks
 stacks(wall('w151'),[[6,8.8],[19.6,8.4],[29.8,5]],RAIL);stacks(wall('e151'),[[5.8,9.2],[15.2,5.6],[26,8]],RAIL);
 stacks(wall('s153'),[[9,11],[23.4,8.4],[37.4,9.8],[50.2,9.6],[62,9.4],[73.6,8]],C('#978d7e'));
 stacks(wall('n126'),[[10,9],[27.4,6],[44.6,9.2],[64.4,8.6]],C('#b0a996'));stacks(wall('s126'),[[9.4,8.4],[28.4,10.2],[47.8,8.6],[67.6,9.4]],C('#b0a996'));
 stacks(wall('n128'),[[8.8,8.2],[25,9.6],[43.4,5.8],[60.6,9]],C('#9d9484'));stacks(wall('w200'),[[9,8.6],[24.6,6.2],[33.4,5.4]],C('#887d70'));
 for(const[n,c,k]of[['w151','#9a9183',3],['e151','#9a9183',6],['s153','#80766b',4],['n126','#9f988a',8],['n128','#8f8678',9],['w126','#9f988a',2],['e126','#9f988a',11],['e128','#8f8678',5],['e153','#7b7166',7],['n200','#756b60',12]]){const W=wall(n);if(W)panelJoints(kit,W,5,H5,C(c),.92,k)}
 for(const[n,c]of[['e153','#8b8177'],['e126','#b4ad9e'],['w126','#b4ad9e']]){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,.2,.05,W.L-.1,1.5,.1,C('#6d675f'));
  for(let k=0;k<7;k++){const u=1.1+k*(W.L-2)/7+.7*hash(k*3,W.L*5,51),l=1.2+3*hash(k*5,W.L*3,52);S.trim.quad(W.at(u-.1,H5-l,.035),W.at(u+.1,H5-l,.035),W.at(u+.26,H5,.035),W.at(u-.2,H5,.035),[W.nx,0,W.nz],null,C(c).map(v=>v*.82))}}
 {const W=wall('e153');if(W){conditioner(S,W,2.2,8.3);conditioner(S,W,12.9,5.4)}}{const W=wall('z151');if(W){W.B(S.trim,W.L/2,H5/2-.4,.04,W.L-.04,H5+.6,.08,C('#aca394'));panelJoints(kit,{...W,at:(u,h,o)=>W.at(u,h,o+.08)},5,H5,C('#958c7f'),.9,13)}}
 // the plate of the poet at the corner of 126, without a portrait
 {const W=wall('e126');if(W){W.B(S.trim,12.6,4.1,.03,1.2,.8,.06,[.03,.031,.034]);for(let k=0;k<4;k++)W.B(S.met,12.4,4.33-k*.14,.065,.62,.035,.01,[.4,.4,.38])}}
 // ---- the passage under 151: plain walls, a ceiling, a pale rim
 {const W=wall('b151');if(W){W.B(S.trim,W.L/2,F5-.06,-7.75,W.L+.1,.12,15.5,C('#8f887c'));W.B(S.trim,W.L/2,F5+.1,.06,W.L+.7,.34,.14,PALE);for(const u of[-.17,W.L+.17])W.B(S.trim,u,1.2,.06,.34,3.9,.14,PALE)}}
 for(const n of['t1','t2']){const W=wall(n);if(W)W.B(S.trim,W.L/2,1,.05,W.L,4.2,.1,PLAIN)}
 // ---- 194: white slabs with narrow dark blue windows, a column of open balconies, a glazed ground floor under a belt of signs
 const front=(W,n,skip,o)=>{if(!W)return;cladFront(kit,W,{lv:6,h:H6,bay:W.L/n-.02,win:[1.3,1.7],sill:1,panes:1,color:C('#cfcec9'),frame:C('#33507d'),glass:NIGHT,foot:C('#7f8388'),joint:1.6,skip:(i,l)=>!l||skip.includes(i),...o});
  W.B(S.gl,W.L/2,1.75,.14,W.L-1.2,2.4,.1,[.045,.075,.13]);for(let u=.6;u<W.L-.3;u+=1.9)W.B(S.met,u,1.75,.21,.09,2.4,.06,BLUE);W.B(S.trim,W.L/2,3.32,.55,W.L+.3,.5,1.1,WHITE.map(v=>v*.94));W.B(S.met,W.L/2,3.08,.55,W.L,.05,1.06,[.34,.35,.36])};
 const open=(W,k)=>balconyColumns(kit,W,k,{lv:6,h:H6,k:0,colors:['#c4c2bb','#8f3c33'],some:.3,from:2});
 {const W=wall('s194');front(W,5,[2]);if(W){open(W,[2]);sign(kit,W,7.2,5.4,4.15,{text:'СТОМАТОЛОГИЯ',color:BLUE,height:.8,offset:.3})}}{const W=wall('w194');front(W,6,[2]);if(W){open(W,[2]);sign(kit,W,5,4.6,3.95,{text:'ДӘРІХАНА • АПТЕКА',color:C('#a5422a'),height:.75,offset:.9})}}front(wall('x194'),1,[]);
 {const W=wall('b194');if(W){const q=(u0,u1,h0,h1,o,c)=>S.trim.quad(W.at(u0,h0,o),W.at(u1,h0,o),W.at(u1,h1,o),W.at(u0,h1,o),[W.nx,0,W.nz],null,c);q(0,W.L,F6,H6,.05,C('#cfcec9'));for(let l=1;l<6;l++)W.B(S.gl,W.L/2,.5+l*F6+1.85,.07,1.3,1.7,.06,NIGHT);W.B(S.trim,W.L/2,F6-.06,-8.8,W.L+.1,.12,17.6,C('#9a9a96'));W.B(S.trim,W.L/2,F6+.15,.1,W.L,.3,.2,WHITE)}}
 for(const n of['t3','t4']){const W=wall(n);if(W)W.B(S.trim,W.L/2,1,.05,W.L,4.4,.1,C('#a9a9a5'))}
 // ---- nine storeys of pink-grey stone on Mukanov: wide loggias; a brown foot, the corner shop with a green door
 const high=(n,P,c)=>{const W=wall(n);if(!W)return;P.forEach(([u,w],i)=>loggiaStack(kit,W,u,w,{h0:.7+F9,floors:8,fh:F9,depth:1.15,color:c,seed:i*11+W.L}));panelJoints(kit,W,9,H9,c.map(v=>v*.82),.7,W.L|0)};
 high('s227',[[4.4,5],[14,9.6],[24.6,4.4]],C('#b0a69d'));high('e227',[[6.6,8.6],[19,6.2]],C('#b0a69d'));high('n233',[[7.4,8.2]],C('#a99e94'));high('e233',[[6.4,6.4],[18.6,8.2]],C('#a99e94'));
 {const W=wall('e233');if(W){W.B(S.trim,W.L/2,1.25,.06,W.L,4.7,.12,BROWN);for(const u of[4,8.6,14.6,20.8]){W.B(S.gl,u,2.1,.14,2.6,1.9,.06,[.05,.06,.07]);W.B(S.met,u,1.08,.2,2.9,.1,.2,CREAM)}}}
 for(const[n,g]of[['shopE',1],['shopN',0]]){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,3.95,.16,W.L+.3,.8,.4,CREAM);W.B(S.trim,W.L/2,.1,.07,W.L,1,.14,C('#4f3a31'));
  if(g){W.B(S.gl,1.6,1.7,.08,1.9,1.7,.06,[.05,.07,.09]);W.B(S.met,4.2,1.35,.08,1.15,2.2,.1,C('#1f7a3a'));W.B(S.met,4.2,2.6,.2,1.7,.3,.5,C('#2f9a49'));for(let k=0;k<3;k++)W.B(S.trim,4.2,-.12-k*.17,.6+k*.16,1.9,.2,1.2+k*.32,PLAIN)}
  else for(const u of[2.2,5.6])W.B(S.gl,u,1.75,.08,2.1,1.7,.06,[.05,.07,.09])}
 pillarFence(kit,at(22.6,-46),at(22.6,-57),{h:1.2,w:.4,iron:.8,stone:BROWN,base:C('#4f3a31'),balls:false});
 // ---- signs and lights at the three crossings
 for(const[a,c,g]of[[17.4,5.4,-1],[16.6,-6.4,-1],[132.6,5.5,-1],[128.2,-6.1,-1],[154.8,5.6,1],[155.2,-6,1],[262.6,-7.4,1]])roadSign(place(a,c),{h:2.6,w:.72,g});
 roadSign(place(22.4,5.4),{kind:'parking',h:2.5});laneLimit(place(26.2,5.35),{lanes:'ls'});laneLimit(place(161.6,5.4),{lanes:'ls'});
 signalPost(place(15,5.6),{side:-1,foot:C('#d9a51c')});signalPost(place(14.8,-6.1),{side:1,foot:C('#d9a51c')});signalPost(place(134.8,5.7),{side:-1,foot:C('#d9a51c')});signalPost(place(134.4,-6.2),{side:1,foot:C('#d9a51c')});signalPost(place(152.2,5.9),{side:-1,g:1,foot:C('#d9a51c')});
 // the light on a long arm over Zhumaliev, the mast with lanes before Baizakov
 signalPost(place(133,-16.4,90),{arm:6.4,side:-1});laneMast(place(262.2,5.6),{side:-1,g:-1,reach:8.6,lanes:'ssr',h:5.7,cross:false});
 bikeDock(place(264.4,25.6,90),{n:5});bikeDock(place(250.2,-10.2),{n:5});
}
