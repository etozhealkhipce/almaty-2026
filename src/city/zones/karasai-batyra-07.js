// Zone circus: Karasai batyr street from Baitursynov west to Adi Sharipov, both sides, 281 m. Outlines and addresses: OpenStreetMap (December 2026). Looks from pictures that were only looked at: KartaView drives 7380169 of
// 10 June 2023 (along the street), 7187977 of 1 May 2023 (down Baitursynov) and 4730361 of 9 March 2022 (up Sharipov). Kerbs, bays, roofs, cars: Esri World Imagery of 20 March 2026. Storeys: 88 three, 90/92 four (1964, brick), Dosmukhamedov 71 five, by pages of
// offices and flats; 63, 107, 111 and Sharipov 72 counted on the frames, 109A on the map.
// a = metres west of the middle of Baitursynov, c = metres north of the chord to the middle of Sharipov: at(a, c). The kerbs drift to the north on the way west: 2.3 at the begin, 4.8 at the end.
// The line of the street (two rows to the west between two rows of parked cars) is `redraw` in circus.js. Format: README.md here.
// On no picture: the yards, the backs, the ground floor of 88 behind its trees, 109A behind the fence, what closes the drive of the police yard.
import {C,r2} from './republic-parts.js';
import {dressed} from './opera-kit.js';
import {five,door,bench,bin,streetLamp,fence,walls,displayWindow,sign,awning,streetObjects,roadSign,noStopSign,signalPost,prioritySign,roadPaint,lowWall,gatePost,tinFence,planter,turned,panelJoints,canopy,wallText,namesBoard} from './street-kit.js';
const A=[-2191,966],U=[-.996037,.088932],N=[-.088932,-.996037],WEST=265,NORTH=355,SOUTH=175;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),box=(...q)=>strip(...q).flat();
/** the front of 88 and of 90/92, the kerb in the north: none of them is parallel to the street */
const f88=a=>-35.56+(a-24)*.045,f90=a=>-20.73+(a-141.15)*.0265,kerb=a=>1.36+a*.0145;

// ---------------------------------------------------------------- houses
const TEAL='#6fa99b';
const flats=o=>five('plaster',{lv:4,h:13.6,shape:1,...o}),office=o=>({kind:4,k:0,sd:.5,shape:0,...o});
export const houses=[
 // the corner of Baitursynov: 63 in yellow plaster, 107 in a peach one, both of four storeys under hipped tin
 [...at(30,40),flats({wall:'#e2b343',roof:'#a3adb0',plinth:'#8b7a62',sd:.42})],
 [...at(64,17),flats({wall:'#c99f6c',roof:'#a7b1b4',plinth:'#7d6b58',sd:.55})],
 // the police: a long house of five storeys behind the yard, two behind it
 [...at(117,45),office({lv:5,h:17.2,wall:'#b9bdb6',roof:'#6b4a3e',plinth:C('#74716a'),balconies:false})],
 [...at(80,65),office({lv:4,h:14,wall:'#a9aba6',roof:'#a0a39f',plinth:C('#6d6c67'),balconies:false})],
 [...at(117,80),office({lv:3,h:10.6,wall:'#b7b3a6',roof:'#b3bab8',balconies:false})],
 // 111: grey-beige slabs, blind ends, shops below
 [...at(194,17),five('panel',{lv:4,h:13.7,wall:'#b2aa97',shape:1,roof:'#a6a7a1',plinth:'#77726a',sd:.8})],
 // Sharipov 72: ochre, three storeys, the ground floor painted grey; Dosmukhamedov 71 in the yard
 [...at(262,41),flats({lv:3,h:10.7,wall:'#cd9a50',roof:'#98a3a6',plinth:'#83857f',sd:.36})],
 [...at(204,59),five('brick',{h:16.4,wall:'#b39c80',shape:1,roof:'#a2adb1',sd:.3})],
 // 90 and 92 are one long house, the map leaves a slit between them: built below
 [...at(170,-27),{gone:true}],[...at(227,-26),{gone:true}],
 // 88 is one outline on the map, in life two fronts: it is built below
 [...at(72,-41),{gone:true}],
 [...at(29,-67),office({lv:3,h:11,wall:'#79a89b',roof:'#5e6061',shape:1,balconies:false})],
 [...at(226,-63),flats({lv:3,h:10.7,wall:'#c9a468',roof:'#9da6a6',sd:.4})],
 [...at(167,-66),office({lv:2,h:7.8,wall:'#a7a296',roof:'#5d646a',shape:1,balconies:false})]];
/** a house from its corners */
const built=(P,o)=>({ring:ring(...P).flat(),...o}),yard=a=>at(a,-34.8+(a-141.5)*.0266);
const plain=(R,o)=>({ring:R,kind:4,k:15,sd:.2,lv:1,shape:0,...o});
export const build=[
 // 90/92: ochre plaster, white glazed loggias, stairs from the yard
 built([[141.15,-20.73],[198.2,-19.22],[198.4,-33.3],[141.56,-34.8]],{...flats({wall:'#c79e58',roof:'#8f877b',sd:.47}),plinth:C('#7c6d5a'),entrances:[150,169.8,189].map(yard)}),
 built([[198.2,-19.22],[254.44,-17.74],[254.84,-31.81],[198.4,-33.3]],{...flats({wall:'#c29955',roof:'#8a8379',sd:.6}),plinth:C('#7c6d5a'),entrances:[207,226.7,246].map(yard)}),
 // 88: turquoise over a brown ground floor in the east, cream with brown piers in the west
 {ring:ring([24,-35.56],[66,f88(66)],[66.7,-48.55],[24.7,-50.45]).flat(),kind:4,k:0,sd:.44,lv:3,h:11.4,wall:TEAL,shape:1,roof:'#5e6061',plinth:C('#6b5147'),balconies:false,entrances:[at(42,f88(42))]},
 {ring:ring([66,f88(66)],[120.2,-31.23],[120.88,-46.08],[66.7,-48.55]).flat(),kind:4,k:0,sd:.62,lv:3,h:11.5,wall:'#c4b79c',shape:1,roof:'#b2bbbc',plinth:C('#6f5a49'),balconies:false,entrances:[at(108,f88(108))]},
 // the dark shops before the wing on Baitursynov
 plain(box(16,25.4,-75,-57.5),{h:4.3,wall:'#343d39',roof:'#4d5151'}),
 // the bakery round the corner of 63: one storey, brick below, a high parapet of brown boards
 plain(ring([14,9.9],[38,9.75],[38,22.2],[23,22.5],[23,33.5],[14,33.5]).flat(),{h:4.7,wall:'#9b8b74',roof:'#8b8d8b'}),
 // the police yard: the guard house under brown tiles, the white hall with the board
 plain(box(96.8,101.3,9.5,20.4),{h:3.1,wall:'#7b7467',shape:1,roof:'#6b4638'}),
 plain(box(119,132,9.7,21.8),{h:4.9,wall:'#d2d3cd',roof:'#a9b4b4'})];
export const fronts=[
 // number of a trade: the list `shops` of public/city/index.json
 door(at(29.2,9.8),30),door(at(14,15.15),1),door(at(56,9.65),13),door(at(72.4,9.55),4),door(at(82.4,9.45),14),
 door(at(152,10),14),door(at(164,10),12),door(at(178,10),11),door(at(217,9.95),42),door(at(234,9.9),21),
 door(at(146,f90(146)),11),door(at(154.4,f90(154.4)),8),door(at(161.6,f90(161.6)),17),door(at(179,f90(179)),38),door(at(187.6,f90(187.6)),0),door(at(201.3,f90(201.3)),10),door(at(216,f90(216)),21),
 door(at(262,18.45),0),door(at(267.55,29),8),door(at(267.4,41),13),door(at(86,f88(86)),1),door(at(56,f88(56)),6)];

// ---------------------------------------------------------------- the ground
export const wide=[
 // the drive to the police yard
 ring([89.6,1.8],[97.6,1.8],[96.4,4.6],[96.2,10.2],[90.4,10.2],[90.3,4.6]),
 // before 88: a mouth at 36, a yard for cars along the walk, open to the street from 67 to 69, a paved strip with the lamps between its two rows
 ring([35.4,-7],[45,-7],[44.4,-11.5],[66.4,-11.5],[67.2,-7],[121.4,-7],[121.8,-9.4],[121.4,-11.3],[69,-11.3],[69,-12.2],[121.6,-12.2],[121.8,-17],[36.4,-17.5]),
 // the south kerb between the side street and Sharipov lies one or two metres further out than on the map
 ring([140.6,-6],[141.2,-7.4],[143,-8.1],[250,-8.1],[256,-7.4],[261,-5.7],[261,-4.6],[200,-5])];
const pave=(...P)=>[2,ring(...P),null,true],lane=(a0,a1,c0,c1)=>[2,strip(a0,a1,c0,c1),null,true],soil=(...P)=>[0,ring(...P),null,true];
/** the upper edge of the south walk after the side street: it comes nearer to the kerb on the way west */
const walk=a=>-15.8+(a-132)*.0504;
export const inlay=[
 // north: the forecourt of the bakery, a strip along 107, the walk before the yard of the police, a standing place cut into the verge, paths to the doors of 111
 lane(14.2,37,7.9,9.85),lane(41,89.6,8,9.6),lane(97.4,132,8,9.65),lane(90.4,96.7,10.1,26.6),lane(101.4,118.9,9.9,28),lane(103.4,108.8,2.95,5.9),
 ...[152,164,178,193.7].map(a=>lane(a-1.1,a+1.1,8.1,10)),...[217,234].map(a=>lane(a-1.1,a+1.1,8.8,9.95)),lane(256.4,267.6,9.6,18.4),
 // south: soil under the trees instead of the second walk of the map, one walk behind the cars, paths to 88, the forecourt of the shops of 90
 soil([18.4,-8.8],[35.2,-8.6],[36.2,-17.4],[18.4,-17.7]),soil([44.2,-7.9],[67,-7.7],[66.8,-11.5],[44.2,-11.5]),
 soil([139.8,-6.9],[142.4,-7.9],[254,-8.05],[262,-5.7],[274,-5.6],[274,-7.7],[254,-8.5],[254,walk(254)-.1],[139.8,walk(139.8)-.1]),
 pave([24,-17.7],[36.4,-17.55],[121.8,-17.05],[129,-17],[129,-19.2],[24,-20.6]),
 ...[42,56,86,108].map(a=>lane(a-1.1,a+1.1,f88(a)+.05,-19.2)),
 pave([141.4,walk(141.4)-1.2],[199,walk(199)-1.2],[199,f90(199)+.05],[141.4,f90(141.4)+.05]),lane(214.8,217.2,f90(216)+.05,-12.4),lane(200.1,202.5,f90(201.3)+.05,-13)];
export const clear=[strip(13,262,-14.6,10.2),strip(13.4,131,-30.8,-14),strip(13.2,38,10,35),strip(140.6,256,-18.4,-14),strip(95,133,9,24),strip(14,26,-76,-56)];

// ---------------------------------------------------------------- what stands on it
/** maples, elms and oaks of sixty years, a few young ones; no even step, thin where the frames show the sky */
const LAWN=a=>kerb(a)+2-(a-60)*.0018,TREES=[
 // north, in the verge
 ...[[38.7,8.5,'street'],[43,11,'elm'],[47.2,6.5,'birch'],[53,9.5,'elm'],[58.8,16,'street'],[61.7,12.5,'elm'],[69.9,17,'oak'],[75.8,13,'elm'],[79.6,18.5,'street'],[86.4,14.5,'elm'],[110.6,15,'elm'],[113.7,18,'street'],[118.4,14,'elm'],
  [139.6,16,'elm'],[143.7,8,'birch'],[148.8,17.5,'oak'],[155.3,13.5,'elm'],[160.6,18,'street'],[167,15,'elm'],[171,12,'elm'],[175.2,18.5,'oak'],[182.6,15.5,'street'],[189.4,12.5,'elm'],[196.4,14,'elm'],[199.8,11,'elm'],[204.6,16,'street'],[209.3,13,'elm'],[213.7,17,'oak'],
  [222.4,14.5,'elm'],[226.3,18.5,'street'],[238.2,16,'oak'],[243.4,12,'elm'],[249.7,17.5,'street'],[257.4,15,'elm']].map(([a,...o])=>[a,LAWN(a)+.22*Math.sin(a*2.3),...o]),
 // south, before 88: old oaks at the corner and in the island, then a grove with two firs behind the walk
 [16.6,-15.6,17,'oak'],[20.6,-16,19,'oak'],[26.8,-10.6,15,'street'],[30.4,-14.2,13,'elm'],[33.4,-10.3,17,'oak'],[47.2,-10,18,'oak'],[52.8,-10.2,14,'elm'],[60.8,-9.9,17.5,'street'],
 [27.4,-24.2,16,'oak'],[33,-27.3,12,'elm'],[37.8,-23.2,17.5,'street'],[47.4,-26.4,13,'elm'],[52,-22.8,15,'oak'],[61.6,-24.6,14,3],[67.2,-22.9,13,'elm'],[73.2,-26,10.5,3],[80,-24.2,16.5,'street'],[91.2,-23.2,18,'oak'],[97.6,-26.2,12,'elm'],[103,-22.8,15.5,'street'],[113,-24.4,17,'oak'],[118.4,-27,11.5,'elm'],
 // south, before 90 and 92
 ...[[143.8,16.5,'street'],[147.6,12.5,'elm'],[153.6,17.5,'oak'],[158.7,14,'elm'],[164.6,18.5,'street'],[171.2,13,'elm'],[176.4,16,'oak'],[183.2,18,'street'],[190.2,12,'elm'],[194.8,16.5,'street'],[202,15,'elm'],[205.6,18,'oak'],[212.4,13.5,'elm'],[219.3,17,'street'],[224.8,12,'elm'],[232,16,'oak'],[236.3,18,'street'],[240.8,13.5,'elm'],[246.6,15.5,'street'],[252.6,12.5,'elm']].map(([a,...o])=>[a,-9.4+.25*Math.sin(a*1.7),...o]),
 [150.4,-12.6,10,'elm'],[161.8,-12.3,14,'street'],[174,-12.1,8,'birch'],[186.4,-11.9,13,'elm'],[208.4,-16.1,14,'elm'],[223,-15.6,16,'oak'],[238.4,-15,12.5,'elm'],[250.4,-14.6,15,'street']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[77.2,108].map(a=>streetLamp(at(a,-11.7),4.62)).concat([139.4,167.8,198.4,228.4,249.2].map(a=>streetLamp(at(a,-8.75),4.62)),[streetLamp(at(98.6,4.6),1.48)]);
export const things=[bin(at(130.6,8.9),SOUTH),bin(at(35.6,8.9),SOUTH),bin(at(192,8.95),SOUTH),bin(at(150.4,-16.2),NORTH),bench(at(147.8,-16.3),NORTH),bench(at(190.6,9),SOUTH),...[72.6,74.6].map(a=>[...at(a,-19.9),NORTH,'rack'])];
export const fences=[
 // the iron fence before the turquoise house, the wall of the police yard (its picture is in draw), rails at the shops of 90
 fence(ring([40.6,-21.4],[22.6,-22.1],[22.6,-33.6]),0,1.35),fence(ring([101.4,9.75],[119,9.75]),5,2.2),fence(ring([90.4,10.6],[96.6,10.6]),5,2.3),fence(ring([181.4,-17.6],[185.4,-17.5]),0,1)];
/** a parked car: turned by g degrees from the direction north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 ...[25.3,31.4,37.2,42.8,53.4,60.1,65.3,71.6,84,135.2,146.3,151.6,166.2,171.7,176.6,182.8,193.6,211.6,218.9,242.6].map(a=>car(a,kerb(a)-1.2+.07*Math.sin(a*3),90)),
 ...[20.4,26,31.2,50.6,56.9].map(a=>car(a,-7.35+.06*Math.sin(a),90)),...[146.6,151.4,156.8,163.3,170,176.1,181.8,187.4,193,205.2,237.6,243.4].map(a=>car(a,-6.95+.08*Math.sin(a*2),90)),
 // the double row before 88
 ...[[72,148],[76.6,152],[81.2,147],[84.5,150],[87.6,154],[98,149],[102.3,146],[106,151],[109.8,148],[113.4,152]].map(([a,g])=>car(a,-8.9+.12*Math.sin(a*3),g)),
 ...[[48.6,3],[51.4,-2],[54,1],[60.4,-4],[72.9,2],[75.6,-1],[81.3,3],[88.6,-3],[100.8,1],[113.9,-2],[118,2]].map(([a,g],i)=>car(a,-14.5+.1*Math.sin(a),i%3?g:g+180)),car(41.6,-15.6,96),car(93.4,22.5,8)];
const {line:paint,patch,crack}=roadPaint(at),dashes=(a0,a1,f)=>{const o=[];for(let a=a0;a<a1;a+=2.9)o.push(paint([a,f(a)],[Math.min(a1,a+1.5),f(a)],.12));return o};
/** more stripes of a zebra beyond the width of the lanes, white and yellow by turns like those of the game */
const stripes=(a,l,L)=>L.map(([c,k])=>paint([a-l/2,c],[a+l/2,c],.5,k));
export const marks=[...[[21,-4.4,3.4,1.8,.32],[49,-.6,4.8,1.1,.36],[74,-5.4,3,1.5,.3],[101,-2.4,6.2,1.2,.38],[139,-4.8,4,2,.33],[172,-1,3,1.6,.34],[208,-4.6,6.5,1.1,.38],[241,.6,3.6,1.9,.31]].flatMap(p=>patch(...p)),
 ...[[[34,1],[34.8,-2.2],[34.1,-5.6]],[[89,-3.3],[94,-2.9],[99.4,-3.6]],[[160,2.6],[160.9,-.4],[160.2,-4.8]],[[226,-2],[231,-1.5],[236.2,-2.2]]].flatMap(crack),
 ...dashes(19,88,a=>kerb(a)-2.3),...dashes(136,250,a=>kerb(a)-2.3),...dashes(18,34,()=>-6.2),...dashes(46,118,()=>-6.2),...dashes(144,252,()=>-5.9),
 ...stripes(11.5,4,[[.65,0],[-8.35,1]]),...stripes(126.2,4,[[-6.45,1],[-7.45,0]]),
 // the crossing of Sharipov on the south side
 ...Array.from({length:7},(_,i)=>paint([277.2+i,-15],[277.2+i,-12],.5,i%2))];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={east88:on([45,-42],[24,-35.56],[66,f88(66)]),west88:on([90,-40],[66,f88(66)],[120.2,-31.23]),end111:on([194,17],[145.39,10.06],[145.39,23.98]),shop72:on([262,41],[267.76,18.54],[255.78,18.37]),
 bakeS:on([18,14],[38,9.75],[14,9.9]),bakeE:on([18,14],[14,9.9],[14,33.5]),guard:on([99,15],[101.3,9.5],[96.8,9.5]),hall:on([125,15],[132,9.7],[119,9.7]),low:on([20,-66],[16,-75],[16,-57.5]),
 s90:on([170,-27],[141.15,-20.73],[198.2,-19.22])};
const WOOD=C('#6f3d29'),BRICK=C('#8b4a3a'),BLOCK=C('#75776c'),NAVY=C('#1d2a4a'),WHITE=[.62,.62,.59],DARK=[.05,.052,.056],RED=[.42,.03,.03],PLUM=[.27,.03,.13],GREEN=[.05,.3,.22];
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 dressed(kit,wall,[['east88',C('#7a574b')],['west88',C('#8a6c55')]]);
 // ---- 111: the blind end of big slabs
 {const W=wall('end111');if(W)panelJoints(kit,W,4,13.7,C('#8f8876'),.95,5)}
 // ---- the bakery: boards laid flat over the windows, a striped awning, brick piers, lit cases with bread
 for(const[n,way,text]of[['bakeS',2,'НАУБАЙХАНА • ПЕКАРНЯ'],['bakeE',1,'КОФЕЙНЯ']]){const W=wall(n);if(!W)continue;const l=W.L;
  W.B(S.trim,l/2,4.35,.2,l+.4,1.5,.4,WOOD);for(let k=0;k<5;k++)W.B(S.trim,l/2,3.78+k*.29,.42,l+.42,.03,.03,WOOD.map(v=>v*.55));
  for(let u=1.7,i=0;u<l-1.2;u+=3.55,i++){if(i!==way)displayWindow(kit,W,u,2.8,{trade:['cafe','bakery','cafe','food'][i%4],bottom:.75,top:2.85,frame:[.06,.045,.035]});W.B(S.trim,u+1.77,1.75,.1,.42,3.5,.2,C(i%2?'#a48d6c':'#8a7459'))}
  const m=Math.round(l/.55);for(let k=0;k<m;k++)awning(kit,W,(k+.5)*l/m,l/m+.1,3,1.05,k%2?[.6,.58,.53]:[.4,.05,.04]);
  sign(kit,W,n==='bakeS'?16.5:9.5,5.2,4.45,{text,color:RED,height:.78,offset:.5,depth:.1})}
 // its summer tables: troughs of flowers, two pale umbrellas
 for(const a of[17.4,20.6,23.8])planter(place(a,8.75),1.7,.55,.62,C('#4c3a30'));for(const a of[19,22.2]){const q=place(a,8.75);if(q){q.rod(S.met,[0,0,-.1],[0,0,2.75],.035,WHITE);q.post(0,0,.08);turned(q,[[1.35,2.3],[.05,2.85]],[.5,.48,.43],8);turned(q,[[1.35,2.3],[1.33,2.12]],[.42,.4,.36],8)}}
 // ---- the police yard: pillars of red brick, grey blocks between them, the tin gate, the frame of an awning behind
 lowWall(place,101.6,118.8,9.75,{h:2.1,w:.24,step:3.44,color:BLOCK});for(let k=0;k<=5;k++)gatePost(place(101.7+k*3.42,9.75),BRICK.map(v=>v*(.9+.05*(k%4))),.5,2.5);
 for(const a of[90.2,96.6])gatePost(place(a,10.6),BRICK,.5,2.6);tinFence(place,90.5,96.3,10.6,{h:2.3,color:C('#5d3b30'),side:-1,sheet:2.9,seed:2});
 canopy(place(110,20.6),{l:14,w:11,h:3.3,deep:.22,edge:WHITE,posts:[[-6.6,-5],[0,-5],[6.6,-5],[-6.6,5],[0,5],[6.6,5]]});
 {const W=wall('guard');if(W){for(const u of[.25,W.L-.25])W.B(S.trim,u,1.5,.06,.5,3.1,.14,BRICK);displayWindow(kit,W,W.L/2,2,{trade:'office',bottom:1,top:2.2,frame:[.06,.05,.045]})}}
 {const W=wall('hall');if(W){W.B(S.met,5.6,4.05,.12,10.8,1.7,.2,NAVY);kitText(kit,W,'ПОЛИЦИЯ',5.6,4.3,.72);kitText(kit,W,'АЛМАЛИНСКИЙ РАЙОН',5.6,3.58,.34);
  for(let h=.4;h<3.1;h+=.3)W.B(S.met,8.1,h,.03,8.6,.03,.04,[.36,.36,.34]);W.B(S.met,2.2,1.3,.06,2.1,2.5,.1,C('#4a2c22'));for(const e of[.75,3.7]){W.B(S.met,e,.95,1.05,.05,.05,1.3,WHITE);W.B(S.met,e,.42,1.65,.05,1.1,.05,WHITE)}}}
 // ---- Sharipov 72: the turquoise awning at the corner
 {const W=wall('shop72');if(W){W.B(S.trim,W.L/2,1.6,.05,W.L+.1,3.2,.1,C('#8f918c'));displayWindow(kit,W,2.4,2.8,{trade:'food'});displayWindow(kit,W,9.6,2.8,{trade:'clothes'});awning(kit,W,W.L/2,W.L-.6,3.35,1.1,GREEN)}}
 // ---- the dark shops on Baitursynov
 {const W=wall('low');if(W){for(const[u,t]of[[3,'clothes'],[7,'showcase'],[11,'clothes'],[15,'salon']])displayWindow(kit,W,u,3,{trade:t,frame:[.05,.055,.05]});sign(kit,W,W.L/2,5,3.7,{text:'Бутик',color:[.03,.05,.045],height:.75})}}
 // ---- 90: long windows of the shops between the doors
 {const W=wall('s90');if(W){for(const[u,w,t]of[[8.8,3,'salon'],[16.8,2.6,'clothes'],[33.6,3,'food'],[42.4,2.6,'showcase']])displayWindow(kit,W,u,w,{trade:t});W.B(S.met,5.2,3.72,.14,8.6,.16,.2,PLUM)}}
 // ---- the concrete post at the side street, signs, lights
 {const q=place(141.4,-10.7);if(q){q.rod(S.trim,[0,0,-.2],[0,0,8.4],.14,C('#a7a59e'));q.B(S.trim,0,0,.25,.95,.7,.95,C('#b2b0a8'),false);q.post(0,0,.5)}}
 for(const p of[[19,2.95],[134,4.5]])roadSign(place(...p),{kind:'parking',h:2.7});for(const p of[[16.6,-10.2],[143,-8.9]])roadSign(place(...p),{kind:'parking',h:2.7});
 roadSign(place(35.2,3.15),{h:2.7,w:.9});roadSign(place(122.6,4.35),{h:2.6});roadSign(place(122.4,-8.9),{h:2.6,g:1});noStopSign(place(100.4,3.95));
 signalPost(place(268.6,7),{side:-1});signalPost(place(268.6,-7.2),{side:1});prioritySign(place(266.4,6.9));namesBoard(place(260,6.85),[['↑','ШАҒАБУТДИНОВ'],['↔','ШАРИПОВА']]);
}
/** pale letters on a board that stands .22 m before the wall */
const kitText=(kit,W,text,u,h,s)=>wallText(kit,W,text,u,h,s,[.6,.6,.58],{offset:.22});
