// Kazybek bi street from Seifullin avenue west to Masanchi street, both sides, 295 m. at(a, b): a = metres west of the crossing with Seifullin, b = metres north of the line between the two crossings.
// Outlines, addresses, storeys, shops, gates and drives: OpenStreetMap (December 2026). Roofs, crowns, the kerbs, parked rows: Esri World Imagery; the houses of the north side stand there 6 to 8 m nearer to the street than on the map, and so do they on the photographs.
// Looks: KartaView drive 7187977 of 1 May 2023 along the whole street, 4812537 of 18 March 2022 and 6204873 of 9 October 2022 along Seifullin; Wikimedia Commons, the house of the Zenkovs (17 January 2010); kn.kz, pictures of the residential towers (2023).
// On no photograph: the yard sides, the west end of 109, the finished ground floors of the towers (in 2023 behind a hoarding, drawn after the pictures of the builder), the house 50 above its trees.
import {stalin,streetLamp,bin,bench,walls,wallText,streetObjects,roadSign,roadPaint,archWindow,lowWall,tinFence,lightPoster} from './street-kit.js';
import {frame,rect,vol,pen,C} from './tall-kit.js';
import {DARK} from './republic-parts.js';
import {tone,unhang} from './opera-kit.js';

const U=[-.996404,.084728],N=[-.084728,-.996404],r2=v=>Math.round(v*100)/100;
export const at=(a,b)=>[r2(-1667+U[0]*a+N[0]*b),r2(343+U[1]*a+N[1]*b)];
const R=P=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]),ring=(a0,a1,b0,b1)=>box(a0,a1,b0,b1).flat();
/** the kerbs of 2023: 17.5 m apart with the parked rows, the map has the 13 m between them */
const kn=a=>7.1+(a-18)*.0053,ks=a=>-10.6+(a-18)*.0073;

// ---------------------------------------------------------------- houses
const GONE={gone:true},TIN='#8f9a9a',short=l=>e=>e.L<l;
export const houses=[
 // 531, an office slab of 1980: orange tiles between ribs
 [...at(33,49),{lv:8,kind:4,k:7,sd:.42,h:27.4,wall:'#de9a72',shape:0,shops:0}],
 ...[[43,-34],[43,-79],[97,33],[138,30],[169,33],[217,38],[265,25],[285,-25]].map(p=>[...at(...p),GONE]),
 // 50 / 92: four storeys of dark plaster behind old elms, pale tin roof
 [...at(100,-23),stalin({lv:4,h:13.6,wall:'#8f8678',plinth:'#5d574f',roof:'#aca697',sd:.38})],
 // the wing of the hospital at Amangeldy street, salmon plaster
 [...at(173,-60),{lv:3,kind:8,k:0,sd:.55,h:11.4,wall:'#c39a81',shape:1,roof:'#a9b0b0'}],
 // the clinical hospital in the depth, pale stone
 [...at(284,-70),{lv:5,kind:8,k:10,sd:.4,h:17.6,wall:'#c6b491',shape:0}]];

// the two residential towers at Seifullin 533: one drawing, two places. The front looks at the avenue
const RED='#7e2030',GREY='#b4b5b7',IRON='#33363b',FH=3.2,H=1+13*FH,LOW=1+12*FH,TOWERS=[frame(at(31,-46.9),at(31,-21.1),25.2),frame(at(31,-91.6),at(31,-65.8),25.2)];
const tower=w=>{const{A,B:D}=w,o={shops:0,entrances:[]},c=(i,j)=>rect(...(i>0?[A-5.4,A-.02]:[.02-A,5.4-A]),...(j>0?[D-5.4,D-.02]:[.02-D,5.4-D]));return[
 vol(w,rect(-A,A,-D,D),1+2*FH,2,3,IRON,{kind:1,shops:1}),
 vol(w,rect(.6-A,A-.6,.6-D,D-.6),H,13,11,GREY,{...o,far:{k:11,lv:13,h:H,wall:'#96797d'}}),
 ...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,j])=>vol(w,c(i,j),LOW,12,11,RED,{...o,sd:.3})),
 vol(w,rect(-5.8,5.8,-D-.2,D+.2),LOW-.04,12,5,'#4a525c',o),vol(w,rect(-A-.2,A+.2,-5.6,5.6),LOW-.04,12,5,'#4a525c',o),
 vol(w,rect(-3.6,3.6,-2.8,2.8),H+2.4,14,4,'#6d3038',o)]};
export const build=[...TOWERS.flatMap(tower),
 {ring:ring(33.4,54.6,-65.8,-46.9),kind:1,lv:2,h:1+2*FH,k:3,sd:.4,wall:IRON,shape:0,shops:0},
 // sheds behind the drive beside the towers
 {ring:ring(61.8,67.4,-24,-18.4),kind:4,lv:1,h:3,k:4,sd:.3,wall:'#a39a8b',shape:0,entrances:[]},
 // 531: a low part with arches before its south end
 {ring:ring(24.6,41.8,12.7,16.75),kind:1,lv:1,h:4.6,k:4,sd:.5,wall:'#cf9298',shape:0,roof:'#8b8f90',blind:()=>true,entrances:[]},
 // 109, the ambulance station: ribbons of glass between pale panels
 {ring:ring(62,129.6,17.2,35.6),kind:4,lv:4,h:15.2,k:12,sd:.3,wall:'#cdbcae',shape:1,roof:'#66716f',shops:0,blind:short(22),entrances:R([[105,17.2]])},
 {ring:ring(131.4,142.6,20.4,37),kind:4,lv:1,h:4.2,k:8,sd:.4,wall:'#c8bca6',shape:1,roof:'#6f7876',entrances:R([[142.6,28]])},
 // 115, the wooden house of the Zenkovs under plaster, end of the 19th century: windows and trim in draw()
 {ring:ring(162.4,175.8,14.8,41),kind:4,lv:1,h:4.9,k:8,sd:.5,wall:'#d9bd94',shape:1,roof:'#74645a',blind:()=>true,entrances:R([[162.4,33]])},
 // the long whitewashed garage of the ambulances and its flat wing
 {ring:ring(188.6,226,16.6,28.2),kind:4,lv:1,h:5,k:8,sd:.6,wall:'#cbc6b8',shape:2,roof:'#6d4a3e',blind:()=>true,entrances:R([[188.6,23]])},
 {ring:ring(226,235.2,17.4,60),kind:4,lv:1,h:4.6,k:8,sd:.3,wall:'#bdb8aa',shape:0,entrances:R([[226,42]])},
 // 117, eight storeys of cream panels
 {ring:ring(240.6,280.6,13.7,28),kind:4,lv:8,h:27.4,k:11,sd:.62,wall:'#cbc4b3',shape:0,shops:0,entrances:[]},
 // the front of the hospital: four storeys of stone between low wings, two gatehouses
 {ring:ring(265,296.6,-49.95,-25.8),kind:8,lv:4,h:14.6,k:10,sd:.5,wall:'#b3a893',shape:0,entrances:R([[279,-25.8]])},
 {ring:ring(251.8,265,-40,-30),kind:8,lv:1,h:4.4,k:8,sd:.3,wall:'#b9ae99',shape:0,entrances:[]},{ring:ring(296.6,314.6,-42,-30),kind:8,lv:1,h:4.4,k:8,sd:.4,wall:'#b9ae99',shape:0,entrances:[]},
 {ring:ring(205.6,212.2,-22.6,-17.6),kind:4,lv:1,h:3.7,k:8,sd:.35,wall:'#b8aa95',shape:0,blind:()=>true,entrances:[]},
 {ring:ring(205.8,212.4,-40.6,-29),kind:4,lv:1,h:3.7,k:8,sd:.55,wall:'#b8aa95',shape:0,entrances:R([[212.4,-35]])}];
/** 2 restaurant, 4 pharmacy, 0 groceries, 17 electronics, 49 kiosk goods; places from OpenStreetMap and the photographs */
export const fronts=[[33.4,12.7,2],[274.4,13.7,4],[256.4,13.7,0],[36.4,-21.1,65],[49.8,-21.1,11]].map(([a,b,k])=>[...at(a,b),k]);

// ---------------------------------------------------------------- the ground
export const wide=[
 // the north kerb; round at Seifullin, a nose before the crossing at Masanchi
 R([[15.2,3.9],[16.6,5.6],[18.6,kn(18.6)],[100,kn(100)],[190,kn(190)],[278,kn(278)],[280.4,7.6],[281.6,5.7],[190,5],[100,4.4]]),
 // the south kerb on both sides of Amangeldy street
 R([[15.2,-7.7],[100,-7.1],[134.6,-6.8],[133.6,-8.6],[131,ks(131)],[18.6,ks(18.6)],[16.6,-9.4]]),
 R([[155,-6.7],[279.4,-5.7],[278.2,-7.6],[275.6,ks(275.6)],[158.2,ks(158.2)],[155.8,-8.6]]),
 // the drive beside the towers into the yard of 50, the way of the ambulances to the door of the hospital
 R([[69,-9.6],[74.6,-9.6],[75.6,-16],[81,-24],[81,-48],[76.2,-48],[76.2,-25.6],[70.2,-17.6]]),
 R([[249.2,-8.2],[262.8,-8.2],[264.4,-16.4],[291,-18.4],[291,-25.7],[259.4,-25.7],[251.6,-17.6]]),
 // the car park beside 115 and the yard of the ambulances
 R([[148,15.8],[162,15.8],[162,58],[152.4,58],[151.2,46]]),R([[187,28.6],[225.8,28.6],[225.8,72],[187,72]])];
/** a strip along a kerb: from o0 to o1 metres behind it */
const strip=(k,a0,a1,o0,o1)=>R([[a0,k(a0)+o0],[a1,k(a1)+o0],[a1,k(a1)+o1],[a0,k(a0)+o1]]),soil=P=>[0,P,null,true],paved=P=>[2,P,null,true];
export const inlay=[
 // north: grass with the trees, then the walk; before 117 the walk reaches from the kerb to the wall
 soil(strip(kn,18.6,236,.02,2.3)),paved(strip(kn,18,236,2.3,4.9)),paved(R([[236,kn(236)],[278,kn(278)],[283.4,9.6],[283.4,13.6],[236,13.6]])),
 paved(R([[162.4,kn(162)+4.9],[175.8,kn(175)+4.9],[175.8,14.7],[162.4,14.7]])),paved(R([[102.4,kn(102)+4.9],[107.8,kn(107)+4.9],[107.8,17.1],[102.4,17.1]])),
 // south: before the towers paved to the wall with holes for the trees, then grass and the walk
 soil(strip(ks,18.6,28.8,-1.8,-.02)),paved(strip(ks,18,28.8,-4.5,-1.8)),
 paved(R([[28.8,ks(29)-.02],[58.6,ks(58)-.02],[58.6,-21],[28.8,-21]])),...[[31.6,-12.5],[37.8,-12.7],[45.9,-12.4],[52.3,-12.6]].map(([a,b])=>[0,box(a-.7,a+.7,b-.7,b+.7),null,true]),
 soil(strip(ks,58.6,68.2,-1.8,-.02)),paved(strip(ks,58.6,69.4,-4.5,-1.8)),soil(strip(ks,75.2,131,-1.8,-.02)),paved(strip(ks,75.4,134.6,-4.5,-1.8)),
 soil(strip(ks,158.2,248.6,-1.8,-.02)),paved(strip(ks,154.8,250,-4.5,-1.8)),soil(strip(ks,263.4,275.6,-1.8,-.02)),paved(strip(ks,264,282,-4.5,-1.8)),
 // the gate of the wing, the door of the gatehouse, the car park of the hospital
 paved(R([[169.2,ks(169)-.02],[173.4,ks(173)-.02],[173.4,-15.8],[169.2,-15.8]])),paved(box(205.8,212,-17.5,-13.4)),[2,box(220.6,241,-37.4,-26.4)],
 // the ends of the ditch at the noses of the kerb
 paved(box(131.6,135.4,-9.9,-7.9)),paved(box(154.4,157,-9.7,-7.5)),paved(box(276.6,280,-8.7,-6.4))];
export const clear=[box(17,282,4.6,19.4),box(17,133,-15,-7.6),box(156,281,-15.4,-6.4),box(28,59,-20.6,-13),box(68,82,-48,-15),box(248,292,-25,-15),box(219,242,-38,-26),box(160,178,13,43),box(129.6,144,14,20)];

// ---------------------------------------------------------------- what stands on it
const row=(L,b)=>L.map(([a,h,k='elm',o=0])=>[...at(a,b(a)+o),h,k]);
const bush=(a0,a1,b,h,s)=>{const L=[];for(let a=a0,i=0;a<a1;i++){const p=Math.abs(Math.sin(i*12.9+s)*43758.5)%1;if(p>.08)L.push([...at(a,b+(p-.5)*.35),+(h*(.85+.3*p)).toFixed(2),4]);a+=.95+.5*p}return L};
export const trees=[
 ...row([[21.4,11.6],[27.2,9.2],[34.9,12.8,'elm',.3],[41.6,10.4],[60.6,8.2,'elm',.3],[65.8,13.6,'street'],[70.9,14.8],[76.2,12.1,'elm',-.2],[83.9,16.2,'street'],[88.8,11.4],[95.4,15.1,'elm',.2],[100.6,9.8],[111.7,16.8,'street'],[117.2,13.2,'elm',.3],[121.9,15.4,'street'],[127.6,12.4],[131.2,14.7,'street',.2],[139.6,13.8],
  [151.8,16.4,'street'],[154.1,14.2,'street',.3],[166.9,13.1,'elm',-.2],[178.8,16.7,'street'],[190.9,10.8],[195.7,15.8,'street',.2],[201.8,12.6],[204.7,14.4,'elm',.3],[210.6,17.2,'street'],[216.9,13.9],[219.8,11.2,'elm',-.2],[227.4,15.6,'street'],[232.3,17.4,'street',.2]],a=>kn(a)+1.15),
 // on the lawns behind the walk, on the pavement of 117
 ...[[64.8,14.3,6.4,'elm'],[79.6,14.9,9.6,'elm'],[92.7,14.6,7.8,2],[114.8,14.8,12.2,3],[124.3,14.6,10.4,'elm'],[158,14,11.8,'elm'],[238.2,10.6,14.2,'street'],[248.4,9.6,12.8,'elm'],[273.8,9.9,17.6,'oak'],[283.6,20.8,12.4,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k]),
 // south: old elms lean over the road
 ...[[31.6,-12.5,15.4,'street'],[37.8,-12.7,12.2,'elm'],[45.9,-12.4,14.6,'street'],[52.3,-12.6,11.6,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k]),
 ...row([[22.4,13.6,'street'],[60.2,14.8],[64.9,16.6,'street',-.2],[77.4,17.4,'street'],[80.9,13.2],[86.8,16.1,'street',.2],[92.1,12.4],[95.6,15.7],[103.9,17.8,'street'],[108.2,13.1,'elm',-.2],[113.8,14.9],[121.4,16.3,'oak'],[127.7,11.2],
  [159.9,15.8,'street'],[163.6,13.9,'elm',-.2],[168.3,16.4,'street'],[178.6,17.6,'street'],[183.4,12.8],[189.7,15.4,'oak'],[196.2,18.2,'street'],[214.8,16.9,'street'],[219.7,13.4],[228.9,17.1,'oak'],[236.4,14.8],[243.7,12.2],[272.6,15.6,'street']],a=>ks(a)-.95),
 ...[[80.3,-15.6,7.2,'elm'],[89.6,-15.8,11.4,'elm'],[98.2,-15.4,8.6,'elm'],[112.4,-15.7,12.6,'elm'],[158.2,-15.4,10.4,'elm'],[184.6,-16.6,13.4,'street'],[193.4,-17.8,11.2,'elm'],[217.6,-16.8,9.4,3],[224.8,-17.4,12.6,'elm'],[232.4,-16.9,7.8,3],[238.9,-17.6,10.8,'elm'],[246.6,-19.4,5.2,3],[244.3,-23.2,6.4,3],[248.4,-26.2,4.6,3],[293.6,-22.6,4.2,3]].map(([a,b,h,k])=>[...at(a,b),h,k]),
 // hedges: before 109, before the car park; round bushes at the drive
 ...bush(66.6,101.6,13.6,1.35,1),...bush(108.6,129,13.7,1.25,5),...bush(213.6,243.6,-15.1,1.2,9),...bush(252.4,257,-28.6,1.3,3),...[[60.2,13.9,1.7],[62.8,14.4,1.9],[186.2,-15.8,1.6]].map(([a,b,h])=>[...at(a,b),h,4]),
 // Seifullin: the raised lawn before 531
 ...[[17.6,24.4,14.2,'street'],[18.2,33.1,12.6,'elm'],[17.8,49.6,15.8,'street'],[18.1,58.8,13.4,'elm'],[17.7,70.2,16.2,'street']].map(([a,b,h,k])=>[...at(a,b),h,k])];
export const lamps=[...[28.6,68.2,107.4,142.4,162.2,199.4,239.2,272.2].map(a=>streetLamp(at(a,kn(a)+.55),1.49)),...[62.4,101.9,176.6,222.4,265.8].map(a=>streetLamp(at(a,ks(a)-.6),4.63))];
export const things=[bin(at(63.6,12.7),175),bin(at(153.3,12.6),175),bin(at(233.8,13.2),175),bin(at(129.8,-15.4),355),bin(at(207.2,-13.9),355),bench(at(110.6,-15.8),355),bench(at(243.2,-14.3),355),bench(at(268.4,11.7),175)];
const line=(L,b,g)=>L.map(a=>[...at(a,b(a)),U[0]*g,U[1]*g]);
export const cars=[...line([24.8,37.6,64.2,75.7,82.1,88.3,97.8,113.7,120.4,134.6,157.3,163.8,171.9,178.2,193.7,200.1,206.6,214.9,221.4,230.8,243.6,249.9,258.2,264.6],a=>kn(a)-1.1,1),
 ...line([26.3,32.9,41.8,63.1,80.4,93.6,108.8,115.2,162.9,169.6,181.7,188.1,194.8,209.2,215.6,222.1,229.4,236,242.4],a=>ks(a)+1.1,-1),
 ...[[223.4,-30.2],[226.2,-30.4],[232,-30.2],[234.8,-30.3],[237.8,-30.2]].map(p=>[...at(...p),...N,.13]),...[21,24.2,30.6,33.8,40.2,46.4,49.6].map(b=>[...at(158.6,b),...U]),...[[192,45],[195,45.2],[201.2,45],[207.4,45.1],[210.2,45.2]].map(p=>[...at(...p),...N])];
export const fences=[{kind:5,h:1.7,P:R([[154.8,-14.5],[169.2,-14.5]])},{kind:5,h:1.7,P:R([[173.4,-14.5],[199.4,-14.3]])},{kind:5,h:2,P:R([[176,15],[183.2,15]])},{kind:5,h:2,P:R([[151.4,15],[162.3,15]])},{kind:0,h:1.6,P:R([[130.4,13.2],[143.2,13.4]])}];
const {patch,crack}=roadPaint(at);
export const marks=[...[[34,1.4,6.2,2.4,.34],[58.4,-5.6,8.4,1.1,.4],[79,-2.4,3.6,2.2,.36],[104,2.6,7.2,1.4,.38],[126,-4.8,4.8,2.6,.34],[151,1.2,5.2,2,.4],[176,-3.2,9.4,.9,.42],[208,2.8,4.2,2.2,.32],[231,-1.8,6.8,1.6,.36],[262,3.4,3.8,2.8,.34]].flatMap(q=>patch(...q)),
 ...[[[42,5.4],[42.6,2.2],[41.8,-1.4],[42.9,-6.2]],[[69,-1.2],[74.6,-.7],[81.8,-1.3]],[[117,4.6],[116.2,1.1],[117.4,-3.4]],[[168,.6],[173.4,1.2],[181,.5]],[[219,5.8],[219.8,1.6],[218.7,-3.8],[219.9,-7]],[[250,.8],[256,.2],[263.4,.9]]].flatMap(crack)];

// ---------------------------------------------------------------- the picture
/** a point inside, then the wall from left to right as seen from outside */
const south=(p,a0,a1,b)=>[...at(...p),...at(a1,b),...at(a0,b)],north=(p,a0,a1,b)=>[...at(...p),...at(a0,b),...at(a1,b)],east=(p,a,b0,b1)=>[...at(...p),...at(a,b0),...at(a,b1)];
const WALL={e531:[...at(33,49),...at(24.42,16.78),...at(25.24,81.48)],s531:[...at(33,49),...at(42.35,16.55),...at(24.42,16.78)],w531:[...at(33,49),...at(43.22,81.25),...at(42.35,16.55)],n531:[...at(33,49),...at(25.24,81.48),...at(43.22,81.25)],
 archS:south([33,14.5],24.6,41.8,12.7),archE:east([33,14.5],24.6,12.7,16.75),
 s109:south([97,26],62,129.6,17.2),e109:east([97,26],62,17.2,35.6),w109:[...at(97,26),...at(129.6,35.6),...at(129.6,17.2)],zS:south([169,28],162.4,175.8,14.8),zE:east([169,28],162.4,14.8,41),garage:south([207,22],188.6,226,16.6),garageE:east([207,22],188.6,16.6,28.2),
 s117:south([260,21],240.6,280.6,13.7),w117:[...at(260,21),...at(280.6,28),...at(280.6,13.7)],e117:east([260,21],240.6,13.7,28),hosp:north([280,-38],265,296.6,-25.8),hospE:east([280,-38],265,-49.95,-25.8),gateN:north([209,-20],205.6,212.2,-17.6),gateE:east([209,-20],205.6,-22.6,-17.6)};
const PALE=C('#cfc9bb'),BAND=C('#8e9396'),PINK=C('#d08c93'),STONE=C('#a39d92'),ORANGE=C('#c98348'),MAROON=C('#5b2a30'),FOOT=C('#6b665e'),WOOD=C('#7a4a24'),GREEN=C('#2f6d52'),TEAL=C('#2e7680'),PANEL=C('#c9c1b0'),SIGNRED=C('#a5202c'),GOLD=C('#c99a2e'),CREAM=C('#d3cbb8'),GLASS=[.045,.055,.065],SOOT=C(IRON),SNOW=[.66,.66,.65],SKY=C('#7fa9c4');
/** a window of its own: frame, panes, bars */
const pane=({S},W,u,h,w,hh,c,o=0)=>{W.B(S.trim,u,h,o+.05,w,hh,.1,c);W.B(S.gl,u,h,o+.1,w-.2,hh-.2,.04,GLASS);W.B(S.trim,u,h,o+.13,.07,hh-.1,.04,c);W.B(S.trim,u,h+hh*.2,o+.13,w-.1,.07,.04,c)};

/** dark frames round the glass and the red corners, a pale belt between the two halves, a white crown */
function dressTower(kit,w){
 const K=pen(kit,w);if(!K)return;const{S}=K,M=S.trim,T0=1+2*FH+.1,T1=T0+4*FH,T2=T1+2*FH,T3=LOW-.1;
 for(let i=0;i<4;i++){const d=i%2?w.A:w.B,hw=i%2?w.B:w.A,F=K.side(i,d),g=i%2?5.6:5.8;
  for(const[h0,h1]of[[T0,T1],[T2,T3]]){for(const s of[-1,1])F.B(M,s*g-.45,s*g+.45,h0,h1,.62,SOOT);F.B(M,-g-.7,g+.7,h1-.8,h1,.78,SOOT);F.B(M,-g-.7,g+.7,h0,h0+.5,.7,SOOT);for(const u of[-2.7,0,2.7])F.B(M,u-.14,u+.14,h0+.5,h1-.8,.42,SOOT);
   for(const s of[-1,1]){const x=s*(hw-2.7);for(const e of[-2.68,2.38])F.B(M,x+e,x+e+.3,h0,h1,.24,SOOT);F.B(M,x-2.8,x+2.8,h1-.55,h1,.36,SOOT)}}
  for(let k=0;k<6;k++)F.B(M,-g+.2+k*(2*g-.4)/5-.38,-g+.2+k*(2*g-.4)/5+.38,T1,T2,.5,SNOW);
  F.B(M,-hw-.55,hw+.55,H-.9,H+.05,.55,SNOW,true);F.B(M,-g-1,g+1,H-1.7,H-.9,.5,SNOW);for(const s of[-1,1])F.B(M,s*(hw-2.7)-.4,s*(hw-2.7)+.4,LOW+.05,H-.9,.12,SNOW);
  // the ground floor: dark piers, a belt of iron
  F.B(M,-hw-.3,hw+.3,1+2*FH-1.1,1+2*FH+.05,.32,SOOT,true);const n=Math.round(hw*2/4.3);for(let k=0;k<=n;k++){const u=-hw+k*2*hw/n;F.B(M,Math.max(-hw,u-.32),Math.min(hw,u+.32),-.6,1+2*FH-1.1,.24,SOOT)}}
}
/** the carved frame of a window of the Zenkovs: sill, side boards, a hood in steps */
const carved=(kit,W,u)=>{const{S}=kit,h=2.35;pane(kit,W,u,h,1.05,2.3,WOOD.map(v=>v*.8));for(const g of[-1,1])W.B(S.trim,u+g*.66,h,.1,.26,2.6,.2,WOOD);W.B(S.trim,u,h+1.42,.13,1.66,.34,.26,WOOD);W.B(S.trim,u,h+1.68,.18,1.86,.14,.36,WOOD.map(v=>v*1.15));W.B(S.trim,u,h+1.82,.1,1.1,.16,.2,WOOD);W.B(S.trim,u,h-1.35,.15,1.72,.16,.3,WOOD)};
const quoins=({S},W,u)=>{W.B(S.trim,u,2.35,.05,.72,4.3,.1,SNOW);for(let k=0;k<8;k++)W.B(S.trim,u,.55+k*.52,.085,.66,.36,.09,SNOW.map(v=>v*.97))};
/** the strokes of src/landmarks/parts.js have no Latin Y, P and T: the Cyrillic letters of the same shape stand in */
const latin=t=>t.replace(/Y/g,'У').replace(/P/g,'Р').replace(/T/g,'Т');
/** a cross of two bars */
const cross=({S},W,u,h,r,o,c)=>{W.B(S.met,u,h,o,r*2,r*.62,.06,c);W.B(S.met,u,h,o+.004,r*.62,r*2,.06,c)};

export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 for(const w of TOWERS)dressTower(kit,w);
 // ---- 531: a pale parapet with drips, the grey belt over the ground floor, the porch
 for(const n of['s531','n531']){const q=WALL[n];if(wall(n))tone(kit,q.slice(2,4),q.slice(4),C('#bfa780'))}/* the blank ends are plaster, not tiles */
 for(const n of['e531','s531','w531','n531']){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,26.4,.1,W.L+.4,2.1,.2,PALE);W.B(S.met,W.L/2,27.5,.12,W.L+.5,.1,.34,BAND)}
 {const W=wall('e531');if(W){const P=24.6;for(const[a,b]of[[0,P-6],[P+6,W.L]]){W.B(S.met,(a+b)/2,4.15,.3,b-a,1.35,.6,BAND);for(let u=a+1.2;u<b;u+=2.4)W.B(S.met,u,4.15,.61,.04,1.3,.03,BAND.map(v=>v*.6))}
  for(const s of[-1,1])W.B(S.trim,P+s*5.55,2,1.7,.9,5.2,3.4,STONE);W.B(S.trim,P,4.85,1.8,12,.5,3.6,STONE);W.B(S.met,P,3.95,3.2,10.2,1.3,.25,BAND);W.B(S.met,P,3.95,3.36,6.4,1.05,.08,SKY);wallText(kit,W,'БИЗНЕС-ЦЕНТР',P,3.95,.46,C('#1f4f86'),{offset:3.42});
  W.B(S.gl,P,1.5,.1,10,3.2,.2,GLASS);for(let k=0;k<=5;k++)W.B(S.met,P-5+k*2,1.5,.24,.1,3.2,.08,DARK);for(let k=0;k<3;k++)W.B(S.trim,P,-.12-k*.17,2+k*.32,10.2,.17,3.6+k*.64,STONE.map(v=>v*(.95-.05*k)))}}
 for(const n of['archS','archE']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,3.95,.28,W.L+(n==='archS'?.6:0),1.25,.56,BAND);W.B(S.trim,W.L/2,.1,.07,W.L,1.6,.14,C('#a2917c'));
  for(const u of n==='archS'?[2.6,5.6,12.2,15]:[2.05]){archWindow(kit,W,u,.95,2.15,.85,{stone:PINK.map(v=>v*.8),band:.16});W.B(S.met,u+1.35,2.3,.14,.16,.42,.2,DARK)}}
 // ---- 109: the orange band under the eaves and round the ends, the blue star of the ambulances
 for(const n of['s109','e109','w109']){const W=wall(n);if(!W)continue;const l=W.L;W.B(S.trim,l/2,14.62,.07,l+.1,1.05,.14,ORANGE);W.B(S.trim,l/2,.05,.07,l+.1,1.5,.14,MAROON);
  if(n==='s109')for(const u of[.35,l/3,l*.66,l-.35])W.B(S.met,u,7.2,.14,.13,14.6,.13,SNOW);else{for(const u of[.7,l-.7])W.B(S.trim,u,7.4,.06,1.4,13.6,.12,ORANGE);for(const h of[5.8,9.2,12.4])pane(kit,W,n==='e109'?l*.72:l*.4,h,1.5,1.6,SNOW)}
  if(n==='e109')for(let k=0;k<3;k++){const t=k*Math.PI/3,c=Math.cos(t),s=Math.sin(t),u=l*.4,h=9,p=(x,y)=>W.at(u+x*c-y*s,h+x*s+y*c,.1+k*.006);S.met.quad(p(-.3,-1.25),p(.3,-1.25),p(.3,1.25),p(-.3,1.25),[W.nx,0,W.nz],null,C('#1c4ea0'))}}
 // the white roof over the way where the ambulances load, beside the east end
 {const q=place(56,26.4);if(q){q.B(S.met,0,0,4.5,11.4,.34,6,SNOW,true);for(const u of[-5.4,5.4])for(const v of[-2.7,2.7]){q.rod(S.met,[u,v,-.2],[u,v,4.4],.08,BAND);q.post(u,v,.12)}}}
 // ---- the house of the Zenkovs
 {const W=wall('zS');if(W){const l=W.L;for(const u of[.36,3.5,l-.36])quoins(kit,W,u);for(const u of[1.95,5.4,8,10.8])carved(kit,W,u);for(const u of[5.4,8,10.8]){W.B(S.trim,u,-.1,.2,1.5,.7,.4,FOOT.map(v=>v*1.3));W.B(S.trim,u,-.02,.41,.8,.34,.03,DARK)}W.B(S.trim,9.4,2.3,.04,.5,.36,.05,DARK)}
  const E=wall('zE');if(E){for(const u of[.36,10.4])quoins(kit,E,u);for(const u of[2.4,5.2,8,13,16.2,22.6])carved(kit,E,u)}
  for(const F of[W,E])if(F){F.B(S.trim,F.L/2,.02,.06,F.L+.1,1.2,.12,C('#8d8f92'));F.B(S.trim,F.L/2,4.55,.16,F.L+.4,.5,.32,WOOD.map(v=>v*.7));F.B(S.trim,F.L/2,4.82,.3,F.L+.6,.12,.6,WOOD.map(v=>v*.55));
   for(const u of F===W?[3.5,F.L-.5]:[F.L-9])for(const[h,s]of[[5.4,.8],[5.95,.95],[6.4,.6],[6.75,.34]])F.B(S.met,u,h,-.35,s,s===.95?.14:.62,s,GREEN)}}
 tinFence(place,176,183.2,15,{h:2,color:C('#4b8f9c'),side:-1,seed:3});tinFence(place,151.4,162.3,15,{h:1.9,color:C('#8d938f'),side:-1,seed:7});
 // ---- the garage: tall blue-green windows in a whitewashed wall
 {const W=wall('garage');if(W){const l=W.L,n=10;W.B(S.trim,l/2,-.05,.06,l,1.1,.12,FOOT.map(v=>v*.7));W.B(S.trim,l/2,4.86,.18,l+.4,.18,.4,C('#5a4238'));for(let i=0;i<n;i++)pane(kit,W,2.1+i*(l-4.2)/(n-1),2.35,1.2,2.7,TEAL);for(const u of[8.2,23.4])W.B(S.met,u,2.2,.14,.12,4.7,.12,BAND)}
  const E=wall('garageE');if(E)W2(kit,E)}
 {const q=place(224.2,12.9);if(q){q.B(S.met,0,0,.75,.9,1.5,.5,C('#4d8791'));q.B(S.met,0,0,1.53,1,.08,.6,C('#3b6a73'));q.post(0,0,.5)}}
 // ---- 117: dark glass in two tall fields, a cream belt over the glazed ground floor
 {const W=wall('s117');if(W){const l=W.L;unhang(kit,W,[[l*.32,15.2,7.4,21.6],[l*.68,15.2,7.4,21.6]]);for(const u of[l*.32,l*.68]){W.B(S.gl,u,15.2,.16,7.4,21.6,.32,[.03,.034,.04]);for(let k=0;k<=7;k++)W.B(S.met,u,4.5+k*3.05,.34,7.5,.12,.06,DARK);for(const x of[-3.7,-1.85,0,1.85,3.7])W.B(S.met,u+x,15.2,.34,.1,21.6,.06,x===0?PALE:DARK)}
   W.B(S.trim,l/2,3.75,.5,l+.6,.75,1,CREAM);W.B(S.trim,l/2,-.35,.16,l+.2,1.5,.32,STONE);const n=9;for(let k=0;k<=n;k++)W.B(S.trim,.3+k*(l-.6)/n,1.6,.2,.5,3.6,.4,CREAM);
   for(let k=0;k<n;k++){const w=(l-.6)/n,u=.3+(k+.5)*w;if([6.2,24.2].some(x=>Math.abs(x-u)<2.4))continue;W.B(S.gl,u,1.75,.08,w-.6,2.8,.16,GLASS);for(const x of[-.7,.7])W.B(S.met,u+x,1.75,.18,.06,2.8,.05,DARK)}
   wallText(kit,W,'БИЗНЕС-ЦЕНТР',l*.52,3.76,.5,GOLD,{offset:1.03});wallText(kit,W,'АПТЕКА',6.6,3.76,.46,C('#1c9a5b'),{offset:1.03});cross(kit,W,3.2,3.9,.55,1.08,C('#1c9a5b'));W.B(S.trim,l/2,27.35,.3,l+.8,.35,.8,C('#5d5a55'))}
  for(const n of['w117','e117']){const E=wall(n);if(E){E.B(S.trim,E.L/2,3.75,.3,E.L,.75,.6,CREAM);E.B(S.trim,E.L/2,-.35,.14,E.L,1.5,.28,STONE);E.B(S.trim,E.L/2,27.35,.3,E.L+.6,.35,.8,C('#5d5a55'))}}}
 // ---- the hospital: slits under the roof, the belt over the door of the emergency ward
 {const W=wall('hosp');if(W){const l=W.L;unhang(kit,W,[[l/2,12.95,l,3.5],[l/2,4.3,l,1.8],[2.9,9.85,5,2.9],[l-2.9,9.85,5,2.9]]);W.B(S.trim,l/2,12.95,.08,l+.16,3.5,.16,PANEL);for(const[a,b]of[[3,8],[9,14.6],[17,22.6],[23.6,28.6]])W.B(S.trim,(a+b)/2,13.3,.165,b-a,.5,.03,DARK);W.B(S.trim,l/2,14.78,.2,l+.7,.24,.7,PANEL.map(v=>v*1.08));
   W.B(S.trim,l/2,4.55,.75,l-6.4,1.15,1.5,SNOW);W.B(S.met,l/2,3.3,1.5,13,.85,.14,SNOW);for(const u of[l/2-5.4,l/2-1.9,l/2+5.6])cross(kit,W,u,3.3,.3,1.6,SIGNRED);wallText(kit,W,latin('EMERGENCY'),l/2+1.9,3.48,.3,SIGNRED,{offset:1.58});wallText(kit,W,latin('DEPARTMENT'),l/2+1.9,3.08,.3,SIGNRED,{offset:1.58});
   W.B(S.gl,l/2,1.3,.12,11,2.8,.24,GLASS);for(let k=0;k<=6;k++)W.B(S.trim,l/2-5.5+k*11/6,1.3,.28,.1,2.8,.08,SNOW);for(const s of[-1,1]){W.B(S.trim,l/2+s*6.8,1.6,.75,.5,4.8,1.5,PANEL);for(const h of[6.9,10.3])W.B(S.met,l/2+s*8.9,h-.9,.35,.85,.6,.45,SNOW.map(v=>v*.8))}
   const say=(L,u)=>{W.B(S.trim,u,9.85,.06,5,2.9,.12,PANEL);L.forEach((t,i)=>wallText(kit,W,t,u,10.9-i*.95,.56,SIGNRED,{offset:.16,w:.3}))};say(['ҚАЛАЛЫҚ','КЛИНИКАЛЫҚ','АУРУХАНА'],2.9);say(['ГОРОДСКАЯ','КЛИНИЧЕСКАЯ','БОЛЬНИЦА'],l-2.9);
   for(let k=0;k<8;k++){const t=k*Math.PI/4,p=(r,e)=>W.at(l/2+Math.cos(e)*r,12.6+Math.sin(e)*r,.24);S.met.quad(p(0,0),p(.85,t),p(.85,t+Math.PI/4),p(0,0),[W.nx,0,W.nz],null,GOLD)}
   kit.rod(S.met,W.at(l/2,14.6,-1.2),W.at(l/2,20,-1.2),.05,SNOW);const f=(u,h)=>W.at(l/2+u,h,-1.2);for(const g of[1,-1])S.met.quad(...(g>0?[f(0,18.7),f(1.9,18.6),f(1.9,19.8),f(0,19.9)]:[f(1.9,18.6),f(0,18.7),f(0,19.9),f(1.9,19.8)]),[W.nx*g,0,W.nz*g],null,C('#1f8fa8'))}}
 // the light roof on thin posts before it
 for(const a of[273.2,286]){const q=place(a,-21.4);if(!q)continue;q.B(S.met,0,0,3.7,9.3,.1,4.6,[.5,.54,.55],true);for(const v of[-2.2,2.2]){q.rod(S.met,[-4.6,v,3.62],[4.6,v,3.62],.05,SNOW);for(const u of[-4.4,4.4]){q.rod(S.met,[u,v,-.2],[u,v,3.65],.05,SNOW);q.post(u,v,.09)}}}
 // the gatehouse: white doors, a ramp with a rail
 {const W=wall('gateN');if(W){W.B(S.trim,1.7,1.15,.06,1.1,2.4,.12,SNOW);W.B(S.gl,1.7,1.3,.13,.8,1.7,.03,GLASS);pane(kit,W,4.6,1.7,1.8,1.4,SNOW);W.B(S.met,3.4,3.55,.12,6.9,.3,.3,PANEL)}
  const E=wall('gateE');if(E){pane(kit,E,1.5,1.7,2,1.4,SNOW);W3(kit,E);E.B(S.met,E.L/2,3.55,.12,E.L,.3,.3,PANEL)}}
 // ---- the wall of the hospital wing: grey blocks with sheets of tin over them, two leaves of a gate
 for(const[a0,a1,s]of[[154.8,169.2,1],[173.4,199.4,5]]){lowWall(place,a0,a1,-14.4,{h:.95,w:.3,step:2.6,color:C('#8f9294')});tinFence(place,a0,a1,-14.55,{h:1.7,color:C('#4d5a64'),sheet:2.6,seed:s});for(let a=a0;a<=a1+.1;a+=(a1-a0)/Math.round((a1-a0)/5.2)){const q=place(a,-14.42);if(q)q.B(S.trim,0,0,.85,.42,1.9,.42,C('#9b9d9c'))}}
 for(const s of[-1,1]){const q=place(171.3+s*2,-15.4,90);if(q){q.B(S.met,0,0,1.05,1.9,1.7,.05,C('#7c8589'),true);q.post(0,0,.3)}}
 // ---- signs
 roadSign(place(98.2,kn(98)+.5,180),{kind:'parking',g:1});lightPoster(place(104.4,kn(104)+1.3),{color:C('#2b6fa3')});roadSign(place(276.6,kn(277)+.6),{g:-1,h:2.7});roadSign(place(270,ks(270)-.6),{g:-1,h:2.7});
}
/** the gate of the garage in its east end; the door of the gatehouse */
function W2({S},W){W.B(S.met,W.L*.36,1.6,.07,3.4,3.4,.14,TEAL);for(const g of[-1,0,1])W.B(S.met,W.L*.36+g*1.6,1.6,.15,.09,3.3,.05,TEAL.map(v=>v*.6));W.B(S.trim,W.L/2,-.05,.06,W.L,1.1,.12,FOOT.map(v=>v*.7))}
function W3({S},W){W.B(S.trim,3.7,1.15,.06,1.5,2.4,.12,SNOW);for(const g of[-1,1])W.B(S.gl,3.7+g*.34,1.3,.13,.52,1.8,.03,GLASS)}
