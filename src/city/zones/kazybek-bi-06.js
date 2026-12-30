// Kazybek bi street from Nauryzbai Batyr west to Seifullin avenue, both sides, 280 m. at(a, b): a = metres west of the crossing with Nauryzbai Batyr, b = metres north of the line between the two crossings.
// Outlines, shops, gates and paths: OpenStreetMap (December 2026). Roofs, heights by the length of the shadows, paths and crowns: Esri World Imagery.
// Looks: KartaView drives 6204873 of 9 October 2022, 4812537 of 18 March 2022 and 7187977 of 1 May 2023, all along Seifullin: they show the corner house 470/105, house 468, the trusses over the avenue and the trees.
// One photograph of the street itself (Wikimedia Commons, 19 February 2025): bin, strip of earth, open ditch in a concrete tray, lawn, kerb with parked cars.
// On no photograph: the street walls of 49/61, 72, 78, 80, 97 and 472. They are plain types of their age with the roof, the height and the colour of the roof that are seen from above; the colours of their walls are a guess.
import {five,stalin,board,streetLamp,bin,walls,wallText,streetObjects,roadFrame,hungSignal,noStopSign,lightPoster,lowWall,roadPaint} from './street-kit.js';
import {C,WHITE,DARK} from './republic-parts.js';

const U=[-.996619,.082158],N=[-.082158,-.996619],r2=v=>Math.round(v*100)/100;
export const at=(a,b)=>[r2(-1388+U[0]*a+N[0]*b),r2(320+U[1]*a+N[1]*b)];
const R=P=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);

// ---------------------------------------------------------------- houses
const TIN='#8d999b',GONE={gone:true};
export const houses=[
 // north side
 [...at(26,31),five('plaster',{wall:'#c9bfab',plinth:'#77706a',sd:.62,shape:0,shops:0})],
 [...at(92,19),five('brick',{wall:'#b9a68c',plinth:'#6f675f',sd:.34,shape:0,shops:0,entrances:R([[62,27.2],[82,27.4],[102,27.6],[122,27.8]])})],
 [...at(204,21),GONE],
 // second row, seen through the gaps
 [...at(246,57),stalin({wall:'#cfa176',roof:'#7a5645',sd:.35})],[...at(166,83),five('brick',{wall:'#c3b195',shape:1,roof:'#b3aa98',sd:.7})],
 // south side: 72 is long and low under grey tin, 80 stands far back behind its trees
 [...at(22,-60),stalin({wall:'#d3c3a3',roof:TIN,sd:.52})],
 [...at(46,-27),stalin({wall:'#dccdae',roof:TIN,h:14.6,sd:.7,entrances:R([[46.5,-21],[39,-32.6],[55,-32.4]])})],
 [...at(89,-51),GONE],
 [...at(138,-37),{lv:4,kind:3,k:0,sd:.28,h:13.7,wall:'#b89c80',shape:1,roof:TIN,entrances:R([[131,-44],[146,-43.4]])}],
 [...at(172,-56),GONE],
 [...at(198,-31),{lv:1,kind:5,k:13,sd:.4,h:3.6,wall:'#cbc4b4',shape:0}],
 [...at(221,-102),five('panel',{wall:'#b9b4a8',plinth:'#77726a',h:18.2,shape:0,shops:0,sd:.45})]];
const ring=(...P)=>R(P).flat();
export const build=[
 // Seifullin 470 / Kazybek bi 105: four storeys of grey-brown plaster under dark eaves, 112 m long; the end at Maulenov street is one storey with a flat roof
 {ring:ring([151.2,13],[263,14],[263,29],[151.2,28.2]),...stalin({wall:'#978d7e',plinth:'#5b4a3e',roof:'#6d4f43',sd:.6,shops:0,one:'kb6 470',entrances:R([[162,28.3],[185,28.5],[208,28.6],[231,28.8],[252,28.9]])})},
 {ring:ring([144.2,14.4],[151.2,14.4],[151.2,28.2],[144.2,28.2]),kind:1,lv:1,h:4,k:8,sd:.4,wall:'#a89f90',shape:0,one:'kb6 470'},
 // Kazybek bi 78: a low corner under a red tin roof beside the drive, two flat blocks of five storeys behind and next to it
 {ring:ring([68.7,-20.2],[80.6,-20.2],[80.6,-35],[68.7,-35]),kind:4,lv:2,h:7.6,k:8,sd:.55,wall:'#cdb596',shape:1,roof:'#93402f',one:'kb6 78',entrances:R([[74.6,-20.2]])},
 {ring:ring([80.6,-20.6],[119.4,-20.6],[119.4,-35.2],[80.6,-35.2]),...five('panel',{wall:'#c6c3b8',plinth:'#7f7a72',sd:.22,shape:0,shops:0,h:16.9,one:'kb6 78',entrances:R([[91,-35.2],[109.6,-35.2]])})},
 {ring:ring([69.2,-35],[80.4,-35],[80.4,-89],[69.2,-89]),...five('panel',{wall:'#c0b8a6',plinth:'#7f7a72',sd:.66,shape:0,shops:0,h:16.6,one:'kb6 78',entrances:R([[80.4,-46],[80.4,-64],[80.4,-82]])})},
 // the kindergarten-like house in the yard behind the fence: two storeys, its front lies back from the line of the map
 {ring:ring([166,-30],[179,-30],[178,-90],[164,-90]),kind:8,lv:2,h:7.6,k:8,sd:.3,wall:'#d3c19c',shape:0,entrances:R([[179,-44]])}];
/** 11 beauty, 42 copies, 3 and 2 food, 19 pawnbroker, 12 flowers, 10 parcels, 15 bar; places from OpenStreetMap */
export const fronts=[[148,14.4,1],[213.5,13.5,11],[223.6,13.6,42],[230,13.7,3],[236.8,13.8,2],[243.6,13.8,5],[253.4,13.9,19],[108,-20.6,12],[90,-20.6,10],[224.5,-29,15]].map(([a,b,k])=>[...at(a,b),k]);

// ---------------------------------------------------------------- the ground
export const inlay=[
 // before the shops of the corner house, a paved bay at the kerb, the steps of the flower shop, the door of the bar, the door of the red corner
 [2,R([[206.5,10.2],[263.2,10.6],[263.2,14.4],[206.5,13.8]])],[2,box(144.2,151,10,14.6)],[2,box(186.4,197.6,4.2,8.8),null,true],
 [2,box(105.6,110.4,-20.8,-14.2)],[2,box(87.6,92.4,-20.8,-14.2)],[2,box(222.4,226.6,-29.2,-26.6)],[2,box(73.4,75.8,-20.4,-14.4)],[2,box(45.2,47.8,-21.2,-14.4)],
 // Seifullin: the great trees stand in earth between the pavement and the kerb
 [11,box(267.3,269.4,17,29)],[11,box(267.3,269.4,38,62)]];
export const clear=[box(143,146.4,21.5,24.5),box(72.6,76.6,-17.5,-14.2),box(44.8,48.6,-17.4,-14.4),box(87,92.8,-17.4,-14.4),box(19,262,5.4,7.6),box(19,262,-11.8,-7.6),R([[206,10.4],[262.8,10.8],[262.8,13.8],[206,13.4]])];

// ---------------------------------------------------------------- trees: every side as its crowns lie on the picture from above, gaps at the drives and the paved bay
const row=(L,b)=>L.map(([a,h,k='elm',o=0])=>[...at(a,b(a)+o),h,k]);
export const trees=[
 ...row([[22.6,15.5],[30.2,17.2,'street'],[36.8,13.4,'oak'],[50.4,14.6],[57.9,17.8,'street'],[66.8,9.2,'birch'],[73.1,14.1,'oak'],[84.6,16.3],[90.2,7.4,'birch'],[99.8,15.2,'street'],[106.3,13.1],[117.7,16.8,'oak'],[124.4,14.7,'street'],
  [161.4,17.4,'street'],[168.2,15.1],[179.3,18.3,'oak'],[202.8,16.4],[209.1,8.6,'birch'],[218.6,15.3,'street'],[227.4,18.6,'oak'],[238.8,17.1],[245.9,19.2,'street'],[256.1,18.2,'oak']],a=>6.1+.0016*a),
 ...row([[25.2,16.2,'street'],[31.4,14.3],[39.8,18.7,'oak',-.9],[47.3,16.1,'elm',-.7],[52.6,17.9,'street'],
  [77.6,18.2,'street',-.9],[84.7,15.4],[95.1,16.7,'oak'],[101.6,14.2],[109.9,17.3,'street',-.6],[119.4,15.8],[126.1,13.6,'oak'],[137.2,18.1,'street'],[143.9,15.2,'elm',-.6],[151.7,19.1,'street'],[158.8,16.4],[166.4,14.4,'oak'],
  [194.6,13.2],[200.8,16.6,'street'],[228.3,17.5],[235.9,19.4,'oak'],[243.7,15.8,'street'],[249.6,18.4]],()=>-9.45),
 // Seifullin before the corner house and north of its drive
 ...[[268.3,20.6,18.6,'oak'],[268.2,27.2,16.8,'elm'],[268.4,40.4,19.4,'oak'],[268.2,49.8,17.2,'street'],[268.3,58.6,18.1,'oak']].map(([a,b,h,k])=>[...at(a,b),h,k])];
export const lamps=[streetLamp(at(114.2,-9.45),4.63)];
export const things=[bin(at(163.8,6.2),175),bin(at(9.6,-17),85)];
// the hoarding on a post at the pawnbroker's corner looks at the cars that go north
export const boards=[board(at(265.4,12.2),355,3,1)];

// ---------------------------------------------------------------- what the years left on the asphalt
const {patch,crack}=roadPaint(at);
export const marks=[...[[26,-1.2,4.4,2.2,.34],[48.5,-5.2,7,1.1,.4],[63.4,.8,3.2,2.4,.36],[88,-3.4,9.2,.8,.42],[107,1.6,3.6,1.9,.32],[131,-5.6,4.2,1.7,.38],[149.5,-1.4,5.4,2.6,.34],[171,1.2,2.6,1.8,.42],[188.7,-4.6,8.4,.9,.38],[205,-.6,3,2.2,.34],[226,1.4,6.2,1.2,.4],[246.4,-3.8,3.4,2.5,.36]].flatMap(q=>patch(...q)),
 ...[[[34,3.2],[34.7,.6],[34.1,-2],[35,-5.6]],[[74,-1.1],[78.2,-.6],[82.6,-1.2],[86,-.8]],[[119,2.8],[118.4,.2],[119.2,-2.6]],[[160.4,-2.2],[165,-1.7],[169.8,-2.3]],[[214,3],[214.8,.2],[214.2,-3.1],[215,-6.4]],[[235,-1.6],[239.4,-1.1],[244.2,-1.7]]].flatMap(crack)];

// ---------------------------------------------------------------- the picture
/** a point inside, then the wall from left to right as seen from the street */
const WALL={south:[...at(204,21),...at(263,14),...at(151.2,13)],west:[...at(204,21),...at(263,29),...at(263,14)],nauryzbai:[...at(26,31),...at(20,11),...at(19,51)]};
const BROWN=C('#6a4a36'),FOOT=C('#4b382d'),BLACK=[.018,.019,.021],GOLD=C('#f2c230'),AMBER=[.92,.27,.03],PALE=C('#cfd0c8'),TRUSS=C('#b4b6b5'),BLUE=[.02,.12,.4],LEDGE=C('#aaa394');
export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the corner house: brown slabs between the shop windows, a black band with yellow letters round the corner, amber tubes beside the windows, a round yellow sign on top
 for(const [n,end] of [['south',58],['west',99]]){
  const W=wall(n);if(!W)continue;const e=Math.min(end,W.L),k=Math.floor((W.L-.9)/3),bw=(W.L-.9)/k;
  for(let i=0;i<=k;i++){const last=i===0||i===k,l=last?bw/2-.42:bw-1.62,u=i===0?l/2:i===k?W.L-l/2:.45+i*bw;if(u>e)break;if(n==='south'&&[9.6,19.4,26.2,33,39.4,49.5].some(s=>Math.abs(s-u)<2.3))continue;W.B(S.trim,u,2,.05,l,4,.1,BROWN);if(n==='west'||u<13)for(const s of last?[]:[-1,1])W.B(S.met,u+s*(l/2-.09),2.05,.13,.07,2.3,.06,AMBER)}
  W.B(S.trim,e/2,-.85,.08,e,1.7,.16,FOOT);
  const b=n==='west'?W.L:12.4;W.B(S.met,b/2,4.28,.2,b+.2,.82,.34,BLACK);W.B(S.met,b/2,3.84,.22,b+.24,.07,.38,GOLD);
  if(n==='west'){wallText(kit,W,'АЙЫРБАСТАУ',W.L*.27,4.28,.5,GOLD,{offset:.38});wallText(kit,W,'ОБМЕН ВАЛЮТ',W.L*.75,4.28,.5,WHITE,{offset:.38})}
  else wallText(kit,W,'ЛОМБАРД',6.4,4.28,.56,GOLD,{offset:.38});
  const c=n==='west'?W.L-2.2:10.6,p=(j,r,o)=>W.at(c+Math.cos(j*Math.PI/10)*r,5.45+Math.sin(j*Math.PI/10)*r*.78,o);
  for(const[r,o,col]of[[1,.3,BLACK],[.92,.32,GOLD]])for(let j=0;j<20;j+=2)S.met.quad(p(0,0,o),p(j,r,o),p(j+1,r,o),p(j+2,r,o),[W.nx,0,W.nz],null,col);
 }
 // ---- 49/61: a flat ledge runs over the shops on the side of Nauryzbai Batyr
 {const W=wall('nauryzbai');if(W){W.B(S.trim,14.5,3.86,.85,23,.26,1.7,LEDGE);W.B(S.met,14.5,3.86,1.72,23.05,.34,.05,DARK)}}
 // ---- the low concrete edge of the strip at Maulenov street
 lowWall(place,151.4,158,6.3,{h:.35,w:.26,step:2.2});
 // ---- trusses over Seifullin on both sides of the crossing; the lights hang over the lanes that drive towards them
 const gate={legs:TRUSS,foot:TRUSS,bays:14};
 roadFrame(kit,at(268.9,14.6),at(291.4,14.6),gate);roadFrame(kit,at(267.2,-21),at(290.8,-21),gate);
 for(const[a,b,g,text]of[[273.6,14.6,-1,'РАЙЫМБЕК'],[285.6,-21,1,'КАЗЫБЕК БИ']]){
  for(const s of[0,4.3])hungSignal(place(a+s*-g,b+g*.5,90),6.3,g);
  const q=place(a-2.1*g,b+g*.5,90);if(!q)continue;q.B(S.met,0,0,7.55,.07,2.5,1,PALE,true);
  const F={nx:q.dir(g,0)[0],nz:q.dir(g,0)[2],at:(u,h,o)=>q.p(g*o,-g*u,h)};wallText(kit,F,text,0,7.55,.3,BLACK,{offset:.05,w:.17});
  const r=place(a-6.6*g,b+g*.5,90);if(!r)continue;r.B(S.met,0,0,7.55,.07,1.7,1,BLUE,true);for(const v of[-.45,.45]){r.B(S.met,g*.05,v,7.42,.03,.12,.5,WHITE,true);const m=[g*.07,v,7.95];r.Q(S.met,[[g*.07,v-.2*g,7.64],[g*.07,v+.2*g,7.64],m,m],[g,0],WHITE)}
 }
 noStopSign(place(268.8,16,90));lightPoster(place(268.4,24,90),{color:C('#2c6b46')});
}
