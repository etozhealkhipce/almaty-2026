// Zone circus: Karasai batyr street from Adi Sharipov west to Muratbaev, both sides, 287 m. Outlines and addresses: OpenStreetMap (December 2026). Looks from pictures that were only looked at: KartaView drives 7380169 of
// 10 June 2023 (along the street), 4730361 of 9 March 2022 (up Sharipov) and 4730409 of the same day (down Shagabutdinov); kn.kz and korter.kz for the houses of ten storeys. Kerbs, bays, roofs, cars: Esri World Imagery of 20 March 2026.
// a = metres west of the middle of Sharipov, c = metres north of the line to the middle of Muratbaev: at(a, c). The north kerb runs at 5.2, at 8.8 before the new houses and at 9.1 along the old ceramic factory; the south one at -5.2, with bays.
// The line of the street east of Shagabutdinov (two rows to the west between parked cars) is `redraw` in circus.js. Format: README.md here.
// On no picture: the yards, 98 and 102 behind their trees, the upper floors of 110, the back of 123. The relief on 123 is the work of an artist: only a plain ceramic panel stands in its place.
import {C,r2} from './republic-parts.js';
import {dressed} from './opera-kit.js';
import {five,modern,door,bench,bin,streetLamp,fence,walls,displayWindow,framedWindow,sign,awning,wallText,streetObjects,roadSign,turnSign,signalPost,signalArm,prioritySign,roadPaint,turned,panelJoints,towerFront,gableAwning,archGable,conditioner,noticeBoard} from './street-kit.js';
const A=[-2471,991],U=[-.996201,.087081],N=[-.087081,-.996201],NORTH=355,SOUTH=175;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),box=(...q)=>strip(...q).flat();

// ---------------------------------------------------------------- houses
const GONE={gone:true},flats=o=>five('panel',{h:16.4,shape:1,...o}),office=o=>({kind:4,k:0,sd:.5,shape:0,...o});
/** ten storeys of 3.15 m; the panels of another colour begin over the ground floor of dark stone */
const FH=3.15,H=1+10*FH,DARK10='#666b73',STONE=C('#55585b'),WHITE10='#d3d3ce',CREAM10='#cdc5b4',SAND10='#b3a798',ORANGE='#c08761';
const panel=(a0,a1,c0,c1,wall,o)=>({ring:box(a0,a1,c0,c1),kind:4,lv:9,h:H,min:FH,k:11,sd:.4,wall,shape:0,shops:0,balconies:false,entrances:[],...o});
/** the front of the ceramic factory 123, from its west to its east end */
const f123=a=>11.4+(a-177.1)*.0183;
export const houses=[
 [...at(30,59),GONE],[...at(71,24),GONE],
 // the third house of the new quarter stands in the yard
 [...at(71,81),modern({lv:10,h:H,wall:'#c4c3be',roof:'#96938b',shops:0,sd:.35})],
 // 88 Shagabutdinov: five storeys of slabs, a blind end to the street
 [...at(117,77),flats({wall:'#aaa598',shape:2,roof:'#a3b2b7',plinth:'#76736b',sd:.8,blind:e=>e.L<14})],
 // the factory is built below; its hall and the workshops behind it, the business centre at Muratbaev
 [...at(200,15),GONE],[...at(224,49),office({lv:2,h:7.4,wall:'#bcae99',roof:'#6b574b',balconies:false})],
 [...at(248,75),office({lv:3,h:10.4,wall:'#b2aa9b',roof:'#8f9a9d',balconies:false})],
 [...at(263,41),office({lv:5,h:17.4,k:7,sd:.5,wall:'#8a8f94',roof:'#8d917f',balconies:false})],
 // south: 98, the tall house 100, 102 in pale siding
 [...at(40,-28),office({lv:2,h:7.4,shape:1,wall:'#c2b8a3',roof:'#a3a7a6',sd:.4,balconies:false})],
 [...at(68,-41),office({lv:8,h:26.3,k:12,sd:.45,wall:'#d3b978',roof:'#b3b2ab',plinth:C('#8d7a5c'),balconies:false,entrances:[at(62,-18.2)]})],
 [...at(102,-23),office({lv:2,h:7.4,shape:1,wall:'#b2b6b5',roof:'#a49e90',sd:.3,balconies:false})],
 // old flats: 103 Shagabutdinov, 108 in grey-beige slabs, 110 round the corner
 [...at(158,-46),flats({lv:4,h:13.7,wall:'#9f9585',roof:'#ab9b8b',plinth:'#6f6a61',sd:.75})],
 [...at(205,-23),flats({wall:'#a89b87',roof:'#a69f93',plinth:'#746c60',sd:.8})],
 [...at(250,-25),flats({wall:'#a5938a',roof:'#8fa3ab',plinth:'#6f645d',sd:.7})]];
const low=(R,o)=>({ring:R,kind:4,k:8,sd:.3,lv:1,shape:0,entrances:[],...o});
/** the factory: two storeys of pink plaster stand out under a third one of grey */
const mass=(a0,a1,c0,c1,s0,s1,o)=>[
 {ring:ring([a0,c0],[a1,c1],[a1,s1],[a0,s0]).flat(),kind:4,k:0,sd:.52,lv:2,h:7.8,wall:'#c9ae97',plinth:C('#8d7d6e'),shops:0,balconies:false,entrances:[],...o,shape:0,roof:'#8b7b6c'},
 {ring:ring([a0+.17,c0+.17],[a1-.17,c1+.17],[a1-.17,s1-.17],[a0+.17,s0-.17]).flat(),kind:4,k:0,sd:.52,lv:3,h:11.2,wall:'#aeaca4',shops:0,balconies:false,entrances:[],...o}];
const long=e=>e.L>60;
export const build=[
 // Qarasai quarter, 119: a slab across the street, dark grey with panels of white, cream and orange
 {ring:box(21.9,37.4,16.8,101),kind:3,lv:10,h:H,k:11,sd:.4,wall:DARK10,shape:0,roof:'#9a958b',shops:0,balconies:false,entrances:[at(37.4,31),at(37.4,58),at(37.4,84)]},
 panel(33.8,37.7,16.5,17.2,WHITE10),panel(30.2,31.6,16.55,17.2,ORANGE,{blind:()=>true}),panel(21.6,29.8,16.5,17.2,CREAM10,{sd:.6}),
 ...[[17.2,23,CREAM10],[25.6,30.6,WHITE10],[32,33.4,ORANGE,1],[34.6,41.2,SAND10],[45.6,52.4,WHITE10],[56.4,63.6,CREAM10],[65,66.4,ORANGE,1],[70.4,76.6,WHITE10],[81,88,SAND10],[92.6,101,CREAM10]].map(([p,q,w,b])=>panel(21.6,22.3,p,q,w,b?{blind:()=>true}:{})),
 // its neighbour along the street
 {ring:box(51.5,90.3,16.7,32.3),kind:3,lv:10,h:H,k:11,sd:.4,wall:DARK10,shape:0,roof:'#9a958b',shops:0,balconies:false,entrances:[at(61.3,32.3),at(80.6,32.3)]},
 ...[[86.2,90.6,WHITE10],[81.7,85.1,SAND10],[80,81.3,ORANGE,1],[76.6,79.6,SAND10],[66,71.4,CREAM10],[60.6,64.6,WHITE10],[58.6,60,ORANGE,1],[51.2,56.2,CREAM10]].map(([p,q,w,b])=>panel(p,q,16.3,17,w,b?{blind:()=>true}:{})),
 panel(90,90.6,17.2,25,WHITE10),panel(51.2,51.8,17.2,32.3,'#bdb9b0',{blind:()=>true}),
 // 123: the long front, the wing at the drive, the red portal, the porch with a round gable, the glazed vestibule
 ...mass(188.2,253.6,f123(188.2),f123(253.6),34,34,{shape:1,roof:'#5b4940',blind:long}),
 ...mass(177.1,188.2,f123(177.1),f123(188.2),60.8,60.8,{shape:1,roof:'#a5b3b9',blind:e=>e.L<13}),
 low(box(183.7,187.9,9.95,12.2),{h:3.3,k:4,wall:'#d6c8ae',roof:'#7a5f50',blind:()=>true}),
 low(box(210.2,216.6,10.35,12.6),{h:3.6,k:4,wall:'#d5c6a8',blind:()=>true}),
 // 125: the white machine floor over the grey slabs, the low entrance before them
 {ring:box(255.4,264,28,44),kind:4,lv:6,h:21.6,k:4,sd:.5,wall:'#d9dad7',shape:0,roof:'#8d917f',shops:0,entrances:[]},
 low(box(259.8,271.2,17.4,21),{h:4.4,k:5,wall:'#4d5358',roof:'#c9cac7',entrances:[at(263.4,17.4)]}),
 // 100: the pyramids of its roof
 {ring:box(61,74.6,-61,-30),kind:4,lv:9,h:29.4,k:4,sd:.5,wall:'#c9b98f',shape:1,roof:'#8ba398',shops:0,entrances:[]},
 // not on the map, seen from above and on the frames: a brick cottage, a white hall, the shops at the corner, a pink house behind them
 low(box(20.8,27.4,-28,-16.4),{h:4,shape:2,wall:'#b06f49',roof:'#94504a',entrances:[at(27.4,-22)]}),
 low(box(34.4,49.8,-54,-42.4),{h:5,k:15,wall:'#c3c3bd',roof:'#c3c4bf',sd:.6}),
 low(box(107.9,121.6,-16,-11.3),{h:3.7,k:4,wall:'#c0c4c3',roof:'#9a9f9f',blind:()=>true}),
 low(box(109,122,-23.4,-16),{lv:2,h:7,shape:2,wall:'#8d9292',roof:'#97abb5',sd:.4}),
 low(box(112.6,123.4,-38.6,-25.6),{h:3.8,shape:2,wall:'#c293a0',roof:'#a9683f',entrances:[at(123.4,-31)]})];
export const fronts=[
 // number of a trade: the list `shops` of public/city/index.json
 door(at(27.6,16.8),0),door(at(21.9,24.4),8),door(at(21.9,54.8),13),door(at(83.4,16.7),39),door(at(62.4,16.7),40),door(at(118.8,16.9),14),
 door(at(194.6,f123(194.6)),18),door(at(238.6,f123(238.6)),4),
 door(at(181.6,-17.7),18),door(at(230.8,-15.35),39),door(at(247.2,-17.7),14),door(at(264.4,-17.65),0),door(at(269.1,-26.5),23),door(at(269.2,-39.3),1)];

// ---------------------------------------------------------------- the ground
export const wide=[
 // north: two rows of cars and the drive before the new house, a row along the factory, the yard before 125
 ring([47.4,4.4],[49.2,8.8],[91,8.8],[91,16.3],[100.4,16.3],[100.6,4.4]),
 ring([171.4,4.4],[173.2,9.1],[249.4,9.1],[249.6,12.6],[253.9,12.7],[254.2,18.8],[259.6,18.8],[259.6,17.2],[271.2,17.2],[271.2,10.5],[257.2,10.5],[256.4,4.4]),
 // south: a row along the kerb, then cars with their noses to the trees; a row before 108
 ring([13.6,-4.4],[15.4,-6.9],[49.2,-6.9],[50.8,-10.6],[88.6,-10.6],[88.6,-4.4]),
 ring([175.6,-4.4],[177.8,-7.7],[224.4,-7.7],[227,-4.4])];
const pave=(...P)=>[2,ring(...P),null,true],lane=(a0,a1,c0,c1)=>[2,strip(a0,a1,c0,c1),null,true],soil=(...P)=>[0,ring(...P),null,true];
export const inlay=[
 // north: the forecourt of the new house, paths to its neighbour, the walk along the factory
 lane(49.4,91,8.8,16.25),lane(26,29.2,10.4,16.5),...[24.4,54.8].map(c=>lane(8.1,21.55,c-1.2,c+1.2)),lane(14.5,17.5,5.3,8.1),lane(14.5,17.5,-8,-6.9),lane(110.8,122.4,10.2,17),
 pave([170.2,7.7],[172.8,7.7],[173.3,9.1],[249.3,9.1],[249.4,12.6],[210,11.95],[177.2,11.4],[170.2,10.3]),
 ...[[172.4,10.2],[206.4,10.5],[248.1,10.8]].map(([a,c])=>soil([a-1.2,c-.6],[a+1.2,c-.6],[a+1.2,c+.6],[a-1.2,c+.6])),soil([256.9,5.3],[273.1,5.3],[273.1,7.6],[257,7.6]),soil([5.6,5.5],[41,5.3],[41,7.9],[5.6,7.8]),
 // south: grass at the kerb, one walk that steps back behind the cars, paths to the doors
 soil([5.4,-5.3],[14.4,-5.4],[15.6,-6.9],[44,-6.9],[43,-7.9],[5.4,-7.9]),pave([42.6,-7.85],[44,-6.9],[49.2,-6.9],[50.8,-10.6],[83.6,-10.6],[83.6,-13.2],[48,-13.2],[42.6,-10.5]),
 pave([87.9,-10.6],[88.7,-10.6],[88.7,-7],[92.6,-7],[92.6,-10.6],[90.6,-13.2],[87.9,-13.2]),soil([88.7,-5.3],[126,-5.3],[126,-7],[88.7,-7]),
 pave([57.4,-13.2],[74.6,-13.2],[74.6,-18.2],[57.4,-18.2]),pave([101.8,-10.4],[125,-10.4],[125,-11.4],[107.6,-11.4],[107.6,-14],[101.8,-14]),
 soil([143.2,-5.4],[165.5,-5.4],[165.5,-8.1],[149,-8.1],[143.2,-7.8]),soil([170.3,-5.4],[176.1,-5.4],[177.8,-7.7],[178,-8.1],[170.3,-8.1]),soil([224.4,-7.7],[226.4,-5.4],[233,-5.4],[233,-8.15],[224.2,-8.15]),soil([237.8,-5.4],[273,-5.5],[273,-8.2],[237.8,-8.2]),
 lane(180,183.2,-16.1,-10.6),pave([218.6,-10.7],[232.8,-10.7],[232.6,-15.3],[218.6,-15.6]),pave([244.4,-10.7],[269.2,-10.7],[269.1,-17.6],[244.2,-17.7])];
export const clear=[strip(4.6,132,-15,10.7),strip(142.6,272.6,-15.4,10.8),strip(103,124.4,-39,-10.9),strip(20,28,-29,-15),strip(33.6,50.4,-55,-41.6),strip(243,270,-17.6,-10)];

// ---------------------------------------------------------------- what stands on it
/** maples and elms of sixty years with gaps, old poplars at 230, a pine and a juniper before the factory */
const TREES=[
 // north, Sharipov to the new house
 [7.4,7,15.5,'street'],[12.2,6.4,13,'elm'],[15.8,13.6,11,'elm'],[19,6.9,17,'oak'],[25,6.2,12.5,'elm'],[29.2,7.1,16.2,'street'],[34.4,6.5,14,'elm'],[39.2,6.8,10.5,'elm'],
 // round the crossing of Shagabutdinov; a tall poplar
 [105.8,6.6,14.5,'elm'],[109.4,7.2,11,'elm'],[113.2,7.3,16.5,'street'],[120.4,6.7,13,'elm'],[129,7.1,22,1],[106.8,13.4,12.5,'elm'],
 [146.4,6.7,10.5,'elm'],[150.8,11.9,12,'elm'],[155.2,6.6,11.4,'birch'],[160.6,11.4,9.6,'elm'],[172.4,10.2,11.8,2],
 // before the factory: a bush of roses, a juniper as high as the roof; the thicket at Muratbaev
 [206.4,10.5,1.9,4],[248.1,10.8,11.6,3],[258.8,6.7,9.4,'elm'],[262.4,7,6.2,'birch'],[265.6,6.4,12.6,'elm'],[270.4,6.9,15.6,'street'],[272,12.4,13.2,'elm'],[272.4,22.6,15,'street'],
 // south, before 98 and 100
 [8,-6.7,14.5,'street'],[10.4,-13.6,17.4,'oak'],[13.8,-7.4,11.6,'elm'],[17.6,-12.8,15.8,'elm'],[23.2,-7.5,16.6,'street'],[28.6,-7.4,13.2,'elm'],[31,-13.4,18,'oak'],[35.4,-7.5,15.4,'elm'],[40.2,-7.3,12,'elm'],[44.6,-14.8,16,'street'],[51.6,-14.3,14.6,'elm'],[54.8,-14.8,17.6,'oak'],[77.2,-14.6,16.8,'street'],[82,-15.2,13.4,'elm'],
 // the feathery elm at the drive, trees between the shops and Shagabutdinov
 [94.8,-6.1,13.6,'elm'],[98.6,-12.8,15.6,'street'],[104.4,-6.2,9.8,'elm'],[123.8,-6.2,12.4,'elm'],
 // before 103 and 108
 [148,-6.7,15.4,'street'],[148.4,-13.2,12.2,'elm'],[153.4,-6.6,16.8,'oak'],[157.8,-7,13.4,'elm'],[160,-13.8,15,'elm'],[161.8,-6.6,11.6,'birch'],[174.2,-7,10.6,'elm'],[176,-13.2,14.2,'elm'],
 [186.4,-12.4,16.2,'street'],[190.6,-13.4,12.6,'elm'],[195.2,-12,17,'oak'],[201.4,-12.9,14.4,'elm'],[205.8,-12.2,17.8,'street'],[211.6,-13,13,'elm'],[216.4,-12.3,15.8,'elm'],[227.2,-7,21,1],[228.7,-6.7,19.6,1],
 // before 110
 [243.6,-6.6,17.2,'street'],[248.2,-7.1,12.2,'elm'],[251.4,-6.7,16,'oak'],[256.8,-7,18,'street'],[262.6,-6.5,13.6,'elm'],[266.2,-7.1,15.2,'street']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[[90.4,-6.2],[119.2,-6.2],[150.2,-6.1],[225.6,-7.1],[260,-6.1]].map(p=>streetLamp(at(...p),4.62)).concat([streetLamp(at(6.4,6.6),1.48)]);
export const things=[bin(at(21,10),SOUTH),bin(at(170.8,8.3),SOUTH),bin(at(200.6,9.8),SOUTH),bin(at(219.4,9.9),SOUTH),bin(at(271.4,8.2),SOUTH),bin(at(224.8,-11.2),NORTH),bench(at(241.6,-11.2),NORTH),
 // the playground on the corner of Shagabutdinov
 bench(at(149.6,24),265),bench(at(149.7,29.4),265),[...at(154.6,27),90,'swing'],[...at(154.4,35.6),85,'slide']];
export const fences=[
 // the garden of 102 behind bars
 fence(ring([91.8,-21],[91.8,-11.6],[101.4,-11.5]),0,1.6)];
/** a parked car: turned by g degrees from the direction north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 // along both kerbs from Sharipov, then two rows before the new house and noses to the trees opposite
 ...[21.4,26.8,32,37.8,54.2,60,65.4,71.2].map(a=>car(a,3.75+.08*Math.sin(a*3),90)),...[22.4,27.6,33,38.8,45.6].map(a=>car(a,-5.75+.07*Math.sin(a*2),90)),
 ...[57.8,63.6,68.8,75.4,84.6].map(a=>car(a,7.45+.07*Math.sin(a),a>70?90:270)),
 ...[[53.8,182],[57.2,177],[60.4,184],[66.8,195],[71.4,192],[74.6,197],[80.8,190]].map(([a,g])=>car(a,-7.95+.1*Math.sin(a),g)),
 car(110.4,4,90),car(115.8,4.1,90),
 // along the factory and before 108, on the yard of 125
 ...[179.2,185.6,191.8,203.4,208.8,214.6,220.4,226.8,232.6,238.4].map(a=>car(a,8+.08*Math.sin(a*2),90)),...[181.4,187.2,192.4,199.6,205.2,214,219.4].map(a=>car(a,-6.5+.07*Math.sin(a*3),90)),
 car(256.4,15.2,182),car(263,13.6,96),
 // the lot beside the wing
 ...[37.6,43.8,46.8,49.8].map((c,i)=>car(160.6,c,i%2?90:270))];
const {line:paint,patch,crack}=roadPaint(at),dashes=(a0,a1,c)=>{const o=[];for(let a=a0;a<a1-.3;a+=2.9)o.push(paint([a,c],[Math.min(a1,a+1.5),c],.12));return o};
/** a crossing over the street, white and yellow by turns, and the line before which the cars stop */
const zebra=(a,c0,c1)=>Array.from({length:Math.floor(c1-c0)+1},(_,i)=>paint([a-1.9,c0+i],[a+1.9,c0+i],.5,i%2)),halt=a=>paint([a,-4.8],[a,4.8],.3);
export const marks=[...[[27,.4,3.6,1.6,.33],[58,-2.4,5.4,1.2,.37],[96,1.8,3,1.7,.3],[113,-3,4.6,1.1,.36],[155,1.4,4.2,1.8,.34],[189,3.2,2.6,2,.36],[212,-2.8,6,1.2,.35],[243,2.6,3.4,1.6,.32]].flatMap(p=>patch(...p)),
 ...[[[47,2],[47.7,-.8],[47.1,-4]],[[81,-.6],[86,-.2],[91.4,-.9]],[[173,3.8],[173.8,.6],[173.1,-3.6]],[[231,.6],[236,1],[241.6,.3]]].flatMap(crack),
 ...dashes(19,47,2.55),...dashes(19,49,-4.75),...dashes(175,248,6.8),...dashes(178,224,-5.3),...zebra(16,-6.1,5),...zebra(127.4,-4.7,4.6),...zebra(275.2,-4.8,4.6),halt(117.4),halt(263.4)];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={s119:on([30,40],[37.4,16.8],[21.9,16.8]),e119:on([30,40],[21.9,16.8],[21.9,101]),s51:on([70,24],[90.3,16.7],[51.5,16.7]),w51:on([70,24],[90.3,32.3],[90.3,16.7]),e51:on([70,24],[51.5,16.7],[51.5,32.3]),
 end88:on([117,60],[122.7,16.8],[110.4,16.9]),s123:on([200,20],[253.6,f123(253.6)],[177.1,f123(177.1)]),porch:on([185.8,11],[187.9,9.95],[183.7,9.95]),porchE:on([185.8,11],[183.7,9.95],[183.7,12.2]),hall:on([213,11.4],[216.6,10.35],[210.2,10.35]),
 s125:on([263,40],[271.5,20.7],[255.1,20.3]),low125:on([265,19],[271.2,17.4],[259.8,17.4]),n100:on([68,-40],[56.8,-18.3],[79.1,-18]),e100:on([68,-40],[57.3,-64.1],[56.8,-18.3]),w100:on([68,-40],[79.1,-18],[79.6,-63.8]),
 shops:on([115,-14],[107.9,-11.3],[121.6,-11.3]),shopsW:on([115,-14],[121.6,-11.3],[121.6,-16]),upper:on([115,-20],[122,-16],[122,-23.4]),
 n108:on([200,-23],[177.1,-16.2],[232.6,-15.3]),n110:on([250,-25],[244.1,-17.7],[269.1,-17.6])};
const RED=C('#c21a17'),BLUE=C('#1a55a5'),WINE=C('#8c1f27'),WHITE=[.62,.62,.59],DARK=[.05,.052,.056],YELLOW=C('#d9b562'),CREAM=C('#d9ccb0'),PINK=C('#b98d84'),OCHRE=C('#c98f35'),FRAME=[.56,.56,.53];
export function draw(kit){
 const{S,hash}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the new quarter: dark stone below, pale canopies over the doors, dark windows of the shops
 dressed(kit,wall,[['s119',STONE],['e119',STONE],['s51',STONE],['w51',STONE],['e51',STONE]]);
 for(const[n,U0]of[['s119',[9.8]],['e119',[7.6,38]],['s51',[6.9,27.9]]]){const W=wall(n);if(W)for(const u of U0){W.B(S.trim,u,3.5,.95,4,.2,1.9,WHITE);W.B(S.met,u,3.36,1,3.6,.08,1.7,DARK)}}
 {const W=wall('s51');if(W)for(const[u,t]of[[12.6,'office'],[18.4,'clothes'],[33.4,'showcase']])displayWindow(kit,W,u,3.6,{trade:t,bottom:.7,top:3,frame:[.05,.055,.06]})}
 // boxes for the cold air under some of the windows
 {const W=wall('s51');if(W)for(let k=2;k<10;k++)for(const u of[2.2,12.4,19.9,31.6])if(hash(u*7,k*5,31)<.45)W.B(S.met,u,.7+k*FH+.16,.62,.95,.5,.42,[.55,.55,.52])}
 {const W=wall('end88');if(W)panelJoints(kit,W,5,16.4,C('#8b877c'),.95,3)}
 // ---- 123, the factory: u counts from its west end
 {const W=wall('s123');if(W){const u=a=>253.6-a,X=(a0,a1)=>[(u(a0)+u(a1))/2,Math.abs(a1-a0)];
  W.B(S.trim,W.L/2,7.72,.14,W.L+.2,.34,.3,C('#c3a78d'));W.B(S.trim,W.L/2,7.3,.05,W.L,.12,.1,C('#d2bca4'));W.B(S.trim,W.L/2,.2,.05,W.L,1.1,.1,C('#8d7d6e'));
  // wide windows in three panes on both upper floors, not all of one width, some gone small
  for(let k=0;k<16;k++){const a=190.6+k*4.02,w=k%7===5?1.1:2.5;for(const[y,o]of[[5,0],[8.55,-.17]]){if(y<6&&a>245.6)continue;
   const V=o?{...W,B:(m,x,h,d,...r)=>W.B(m,x,h,d+o,...r)}:W;framedWindow(kit,V,u(a),y,y+1.55,w,{frame:FRAME,glass:hash(k*9,y*7,33)<.35?[.16,.17,.16]:[.05,.07,.075],bars:w>2?2:1,cross:.66});
   if(hash(k*5,y*3,35)<.42)conditioner(S,V,u(a)-w/2-.75,y+.7+.5*hash(k,y,36))}}
  for(const a of[181,186.4])for(const y of[5,8.55])framedWindow(kit,W,u(a),y,y+1.5,1.1,{frame:FRAME,bars:1});
  for(const a of[177.6,200.7,224.9,252.9])W.B(S.met,u(a),5.4,.14,.13,11,.13,[.4,.39,.36]);
  // rain has washed the plaster under the eaves and the belt
  for(let k=0;k<22;k++){const a=179+k*3.4+hash(k,3,41)*1.6,h=.5+1.1*hash(k,5,42);S.trim.quad(W.at(u(a)-.25,7.2-h,.012),W.at(u(a)+.2,7.2-h,.012),W.at(u(a)+.32,7.2,.012),W.at(u(a)-.36,7.2,.012),[W.nx,0,W.nz],null,C(k%3?'#b89c86':'#a88f7b'))}
  // the ground floor from the east: a low window, the porch, the red portal of the clinic, blue and red boards
  displayWindow(kit,W,u(180.1),3.8,{trade:'office',bottom:.5,top:2.4});gableAwning(kit,W,u(185.8),5,3.25,2.35,1.15,C('#7a5f50'));
  for(const[a0,a1,t]of[[189.4,191.8,'clinic'],[197.8,200.4,'clinic'],[203,208.8,'office'],[219.4,222.6,'clinic'],[227.4,230.2,'office'],[231.6,234.6,'clinic']]){const[m,l]=X(a0,a1);displayWindow(kit,W,m,l,{trade:t,bottom:.75,top:2.75})}
  {const m=u(194.6);W.B(S.met,m,3.95,1.05,6,1.15,2.1,RED);W.B(S.met,m,3.3,1.05,5.4,.16,1.9,RED.map(v=>v*.6));for(const g of[-1,1])W.B(S.met,m+g*2.55,1.1,1.75,.55,5,.55,RED)}
  for(const[a0,a1]of[[201.8,210.2],[216.6,218.2]]){const[m,l]=X(a0,a1);W.B(S.met,m,3.6,.16,l,.95,.2,BLUE)}wallText(kit,W,'МРТ КТ УЗИ',u(206),3.6,.48,WHITE,{offset:.27});
  {const[m,l]=X(218.4,243.4);W.B(S.met,m,3.62,.15,l,.85,.2,WINE);wallText(kit,W,'ЕМХАНА',u(222.6),3.62,.42,WHITE,{offset:.26});wallText(kit,W,'АНАЛИЗЫ',u(231),3.62,.42,WHITE,{offset:.26})}
  for(const g of[0,1]){const x=u(241.2+g*1.7);W.B(S.met,x,.7,.55-.2*g,.5,5.8,.7,WINE)}
  // the lit cross and a panel of glazed tiles, grey and green
  {const x=u(244.6);W.B(S.met,x,4.9,.75,.1,.1,1.4,DARK);for(const[w,h,c,o]of[[1.36,.5,RED,1.02],[.5,1.36,RED,1.02],[1.24,.38,WHITE,1.06],[.38,1.24,WHITE,1.06]])W.B(S.met,x,4.9,o,w,h,.16,c)}
  {const x=u(246.5);W.B(S.trim,x,4.6,.06,2,4.3,.12,C('#4b554c'));for(let i=0;i<4;i++)for(let j=0;j<9;j++){const t=hash(i*7,j*5,44);W.B(S.trim,x-.72+i*.48,2.72+j*.47,.13+.05*t,.44,.43,.1+.1*t,C(['#5d6a5c','#69725f','#4f5f57','#727866'][t*4|0]))}}}}
 {const W=wall('porch');if(W){archGable(kit,W,2.1,3.05,4.2,1.35,{o:.06,d:.4,color:CREAM,stone:C('#bfae90'),rim:.24});W.B(S.met,2.1,1.15,.06,1.15,2.3,.1,FRAME);W.B(S.gl,2.1,1.5,.1,.5,1.1,.08,[.07,.08,.085]);W.B(S.met,3.25,1.5,.1,.3,.2,.12,DARK)}}
 {const W=wall('porchE');if(W)for(const[i,j]of[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2]])W.B(S.gl,.72+i*.5,2.3-j*.5,.03,.43,.43,.06,[.04,.042,.05])}
 {const W=wall('hall');if(W){W.B(S.met,W.L/2,3.6,.12,W.L+.3,.95,.3,BLUE);wallText(kit,W,'УЗИ МРТ',W.L/2,3.6,.48,WHITE,{offset:.3});W.B(S.gl,2,1.4,.06,2.6,2.7,.1,[.09,.11,.11]);for(const x of[.7,2,3.3])W.B(S.met,x,1.4,.12,.09,2.8,.1,FRAME);W.B(S.gl,5,1.55,.06,1.9,1.9,.1,[.2,.22,.21])}}
 for(const g of[-2.55,2.55]){const q=place(194.6+g,9.98);if(q)q.post(0,0,.34)}
 // ---- 125: blue glass between the slabs, the white board over its entrance, rails of the ramp
 {const W=wall('s125');if(W)towerFront(kit,W,{lv:5,h:17.4,from:1.4,bays:[[4.2,3],[12.2,3]],glass:[.05,.11,.28],band:C('#7d8388')})}
 {const W=wall('low125');if(W){W.B(S.trim,W.L/2,3.75,.35,W.L+.5,1.4,.7,WHITE);displayWindow(kit,W,2.8,3.6,{trade:'office',bottom:.4,top:2.9,frame:[.4,.41,.42]})}}
 // ---- 100: turquoise glass, a yellow portal over steps of pink stone
 for(const[n,b]of[['n100',[[5.6,4],[16.6,4]]],['e100',[[9,4],[21,4],[34,4]]],['w100',[[11,4],[24,4],[37,4]]]]){const W=wall(n);if(W)towerFront(kit,W,{lv:8,h:26.3,from:1.6,bays:b,glass:[.05,.24,.25],band:C('#cdb271')})}
 {const W=wall('n100');if(W){const m=5.3;W.B(S.trim,m,4.5,1.7,10.4,.9,3.4,YELLOW);W.B(S.trim,m,5.05,1.72,10.8,.2,3.7,C('#e6d3a0'));W.B(S.trim,m,4,1.65,9.9,.14,3.2,CREAM);for(const g of[-1,1]){W.B(S.trim,m+g*4.75,1.6,3.05,.6,5.2,.6,YELLOW);W.B(S.trim,m+g*2,1.6,3.05,.45,5.2,.45,YELLOW)}
  for(let k=0;k<3;k++)W.B(S.trim,m+1.2,-.92-k*.15,1.9+k*.19,12.6+k*.5,1.7,3.8+k*.38,PINK.map(v=>v*(1-.05*k)));W.B(S.gl,m,1.6,.1,3.4,3,.12,[.06,.09,.09]);for(const x of[-1.7,0,1.7])W.B(S.met,m+x,1.6,.17,.1,3.1,.1,C('#6b4a2a'))}}
 for(const u of[-4.75,-2,2,4.75]){const q=place(62.1+u,-15.05);if(q)q.post(0,0,.32)}
 // ---- the corner shops: pale siding in ribs, a red board, barred windows
 {const W=wall('shops');if(W){for(let h=.2;h<3;h+=.3)W.B(S.met,W.L/2,h,.02,W.L,.03,.03,[.4,.42,.42]);W.B(S.met,W.L/2,3.25,.12,W.L+.1,.85,.22,RED.map(v=>v*.8));sign(kit,W,4.2,5.6,3.25,{text:'ДҮКЕН • МАГАЗИН',color:RED.map(v=>v*.8),height:.66,offset:.2,depth:.1});
  for(const[u,w]of[[2.2,2.6],[9.9,3.2]]){W.B(S.gl,u,1.65,.05,w,1.3,.08,[.06,.07,.075]);for(let x=-w/2;x<=w/2+.01;x+=.24)W.B(S.met,u+x,1.65,.13,.03,1.4,.03,[.5,.5,.48])}
  for(const u of[5.6,12.6]){W.B(S.met,u,1.05,.05,1,2.1,.1,C(u<6?'#6c6f70':'#3d4245'));W.B(S.trim,u,-.55,.5,1.5,1.1,1,C('#8b8982'))}}}
 {const W=wall('shopsW');if(W){W.B(S.met,W.L/2,3.25,.12,W.L+.1,.85,.22,RED.map(v=>v*.8));displayWindow(kit,W,2.3,2.8,{trade:'showcase',bottom:.8,top:2.5})}}
 {const W=wall('upper');if(W)W.B(S.met,3.6,5.6,.1,3.4,.7,.14,WHITE)}
 {const q=place(97,-11.4);if(q)q.B(S.met,0,.06,1.1,3.6,.95,.04,C('#2f8f6a'))}
 // ---- 108: the clinic at its east end, the white shop at its west one; 110: ochre and pink shops
 {const W=wall('n108');if(W){W.B(S.met,4.8,4.12,.16,8.6,.66,.24,WINE);wallText(kit,W,'МЕДИЦИНСКИЙ ЦЕНТР',4.8,4.12,.36,WHITE,{offset:.3});
  /* the ground lies .9 m under the floor of the house here */W.B(S.trim,47,.6,1.1,8.6,4.7,2.2,C('#c9c8c1'));W.B(S.trim,47,3.02,1.15,9,.2,2.5,C('#8b8a85'));const V={...W,at:(u,h,o)=>W.at(u,h,o+2.2),B:(m,u,h,o,...r)=>W.B(m,u,h,o+2.2,...r)};displayWindow(kit,V,45,3.4,{trade:'pharmacy',bottom:0,top:1.85});W.B(S.met,49.6,.28,2.26,1.1,2.2,.1,FRAME);sign(kit,V,46.4,5.4,2.5,{text:'ДӘРІХАНА • АПТЕКА',color:[.6,.6,.57],height:.62});
  for(const[u,t]of[[14,'office'],[20.6,'showcase'],[36,'office']])displayWindow(kit,W,u,2.4,{trade:t,bottom:1,top:2.6})}}
 {const W=wall('n110');if(W){W.B(S.trim,7.6,.9,.05,7.2,5.6,.1,PINK);displayWindow(kit,W,7.8,2.6,{trade:'office',bottom:1,top:2.6});W.B(S.trim,15.6,.9,.05,6.6,5.6,.1,OCHRE);displayWindow(kit,W,15.4,5,{trade:'food',bottom:-.1,top:2.6,frame:[.12,.09,.05]});awning(kit,W,17.4,12.6,3.7,1.2,[.07,.06,.06])}}
 for(const u of[219.8,228.4]){const q=place(u,-13.3);if(q)q.post(0,0,.4)}
 // ---- posts with wires, signs, lights
 for(const[a,c]of[[88.6,9.5],[104.6,7.2]]){const q=place(a,c);if(q){q.rod(S.met,[0,0,-.3],[0,0,8.6],.12,[.52,.52,.49]);q.B(S.met,.1,0,5.6,.34,.5,.26,[.5,.5,.48],true);q.post(0,0,.18)}}
 turnSign(place(8.4,6.1),{kind:'ahead',h:2.4});roadSign(place(37.6,5.9),{kind:'parking',h:2.6});roadSign(place(171.6,-6.1),{kind:'parking',h:2.6});
 roadSign(place(18.2,6),{h:2.6,g:1});for(const p of[[122.8,7.2],[122.4,-5.9],[268.4,6.1],[269,-6.2]])roadSign(place(...p),{h:2.6,w:.8});
 signalArm(place(124.8,6.3),6.2);signalPost(place(127,-5.9),{side:1,foot:C('#d9a51c')});signalPost(place(269.8,6.2),{side:-1,foot:C('#d9a51c')});signalPost(place(270.4,-6),{side:1,foot:C('#d9a51c')});
 noticeBoard(place(227.9,9.95),['ВОДИТЕЛЬ','ВНИМАНИЕ','СЛЕПЫЕ','ПЕШЕХОДЫ']);
 // the red post at the island before Muratbaev, lamps in the shape of a lantern along the factory
 {const q=place(258,8.6);if(q)turned(q,[[.1,-.1],[.1,.9],[.06,1]],RED,8)}
 for(const a of[182.2,198.8,217.6,235.4,248.8]){const q=place(a,9.85);if(q){q.rod(S.met,[0,0,-.1],[0,0,2.9],.04,DARK);q.B(S.met,0,0,3.02,.26,.3,.26,[.3,.29,.26],true);q.post(0,0,.1)}}
}
