// Zone mikro: Abai avenue between Altynsarin avenue and Yantarnaya street, both sides, 456 m. Outlines and addresses: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7083609 (8 April 2023, north-east on the southern half)
// and 7681945 (25 August 2023, down Altynsarin avenue), press photographs of the new trading house 10B (August 2025) and of its building site with the white house behind it (June 2024), the entrance of the metro on Commons (January 2025), the satellite picture of Esri for roofs, car parks and kerbs.
// Written by a = metres south-west of Altynsarin avenue along the southern half of the road and b = metres north-west of it: at(a, b). The lawn between the halves lies from b = 3 to 12. The map has five things that no picture shows: two walks and a ditch in the lawns, one long market hall instead of two houses, kerbs without parking bays.
// On no picture from the ground: the yard sides, the café on the corner from the avenue, the northern front of the glass house 10A, everything behind the first line. They are kept plain. The names on the boards are general words.
import {C,r2,PALE,DARK} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {five,nine,fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,shopSigns,wallText,streetObjects,roadPaint,roadSign,turnSign,crossingArm,roadFrame,hungSignal,turned,canopy,lowWall,panelJoints,goldFence,metroPavilion,framePlate} from './street-kit.js';
const O=[-7354,3540],LEN=Math.hypot(318,327),U=[-318/LEN,327/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const NW=HEAD(0,1),SE=HEAD(0,-1),SW=HEAD(1,0),NE=HEAD(-1,0);
/** the skew blocks of the southern side: s(metres from the left corner, metres out of the front) */
const skew=([a0,b0],[a1,b1])=>{const l=Math.hypot(a1-a0,b1-b0),p=(a1-a0)/l,q=(b1-b0)/l,s=(u,o)=>[+(a0+p*u-q*o).toFixed(2),+(b0+q*u+p*o).toFixed(2)];s.l=l;return s};
const H5=skew([201.91,-31.48],[256.67,-50.41]),H6=skew([261.57,-29.38],[316.39,-48.31]),H7=skew([327.39,-28.39],[382.15,-47.32]),H8=skew([387.68,-28.43],[442.47,-47.39]);
const yard=(s,...u)=>u.map(v=>at(...s(v,-12.05)));

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:1,lv:1,shape:0,...o}),bay=(s,u0,u1,o,k)=>({ring:[s(u0,-.2),s(u1,-.2),s(u1,o),s(u0,o)].flatMap(p=>at(...p)),kind:1,lv:1,shape:0,...k});
const BLOCK=(wall,sd,e,o)=>five('panel',{lv:4,h:13.4,wall,sd,shape:0,roof:'#7d7f7b',plinth:'#77726a',entrances:e,...o});
const PLAZA={k:15,sd:.2,wall:'#d8d2c4',roof:'#5d645d',one:'abai10b'},GLASS={k:15,sd:.2,one:'abai10a'};
export const houses=[
 // north: the café on the corner, the white house with cornices, the market hall of the map goes, the brown house with urns, the slab of nine storeys, the shops before it
 [...at(26,49),{lv:1,kind:1,k:3,sd:.4,wall:'#4d382d',h:4.7,shape:0,roof:'#6f716e'}],
 [...at(46,59),{lv:3,kind:4,k:12,sd:.4,wall:'#d9d1be',h:12.2,shape:0,roof:'#93a6aa',plinth:C('#8d8676')}],
 [...at(200,56),{gone:true}],
 [...at(333,56),{lv:5,kind:4,k:0,sd:.2,wall:'#7f5b49',h:16.6,shape:0,roof:'#a9bcbc',plinth:C('#54443a'),balconies:false}],
 [...at(370,60),nine({wall:'#b8ad99',sd:.62,h:29,plinth:'#6d655a'})],
 [...at(394,47),{lv:1,kind:1,k:3,sd:.5,wall:'#6d5c4b',h:4.4,shape:0,roof:'#a3a8a6'}],
 // the quiet blocks behind them
 [...at(116,98),BLOCK('#b3a996',.35,undefined,{shape:1,roof:'#7d5146'})],[...at(223,98),BLOCK('#aea694',.55)],[...at(322,98),BLOCK('#b7ae9d',.75)],
 // south: the end of house 2 under a red roof, the café in grey siding, house 3 in dark pebble-dash, the clinic, house 4 with shops along its side, three skew blocks with balconies that the tenants have built up
 [...at(68,-65),five('panel',{lv:4,h:13.2,wall:'#aaa08e',sd:.3,shape:1,roof:'#8f343c',plinth:'#6c665d'})],
 [...at(92,-40),{lv:1,kind:1,k:15,sd:.2,wall:'#8d9194',h:6.8,shape:0,roof:'#b3bbbb'}],
 [...at(114,-66),five('panel',{lv:4,h:13.6,wall:'#9b958a',sd:.5,shape:1,roof:'#b9ae9b',plinth:'#66625c'})],
 [...at(139,-45),{lv:3,kind:4,k:12,sd:.6,wall:'#d5cdb9',h:10.9,shape:0,roof:'#a5b1b1',plinth:C('#8a8375'),entrances:[at(148.02,-45)]}],
 [...at(159,-66),five('panel',{lv:4,h:13.4,wall:'#a9a598',sd:.7,shape:0,roof:'#74797a',plinth:'#6b675f'})],
 [...at(...H5(29,-6)),BLOCK('#bdb096',.3,yard(H5,9,29,49))],[...at(...H6(29,-6)),BLOCK('#aca28f',.62,yard(H6,9,29,49))],[...at(...H7(29,-6)),BLOCK('#a49b8c',.45,yard(H7,9,29,49),{plinth:'#5f5a54'})],[...at(...H8(29,-6)),BLOCK('#b9b1a0',.8,yard(H8,9,29,49))],
 [...at(202,-88),{lv:3,kind:4,k:4,sd:.4,wall:'#b1a793',h:10.4,shape:0}],
 // the two roofs of the metro of the map: drawn whole below
 [...at(424,-20.5),{gone:true,pass:true}],[...at(436,48),{gone:true,pass:true}]];
export const build=[
 // the trading house of 2025: two storeys, a longer middle part that stands a little higher
 vol(53,209,48,69.4,{h:10.2,lv:2,...PLAZA,far:{k:15,lv:2,h:10.5,wall:'#d0c4b8'}}),vol(98.4,152,48.4,70.2,{h:11,lv:2,...PLAZA}),
 // the house in green glass: panels up to the third floor, the upper storeys behind them, the porch in the east
 {ring:line([228,43.9],[317,41],[317,67.2],[228,68.6]).flat(),kind:1,lv:4,shape:0,h:15.6,...GLASS,wall:'#4f8d88',roof:'#8ea3a0',far:{k:5,lv:5,h:20,wall:'#6fa39e'}},vol(236,311,46.8,64.4,{h:20.2,lv:5,...GLASS,wall:'#579a95',roof:'#9aa19a'}),
 // shops built on: the clinic, the side of house 4, the ground floors of the skew blocks
 vol(130.4,149,-26.9,-23.7,{h:4.2,k:3,sd:.4,wall:'#dcdcd6',roof:'#8d9291'}),vol(166.1,170.6,-59,-37,{h:4.1,k:3,sd:.4,wall:'#4b3833',roof:'#6d6e6b'}),
 bay(H5,.5,8.9,3.4,{h:4.4,k:3,sd:.3,wall:'#cdb071',roof:'#8b8371'}),bay(H5,9.1,20.4,3,{h:4.1,k:3,sd:.3,wall:'#d5d7d5',roof:'#7f8685'}),bay(H6,17.4,25.8,3.4,{h:4.3,k:3,sd:.4,wall:'#4a4a4a',roof:'#6f716e'}),bay(H6,38.4,47.4,2.6,{h:4,k:3,sd:.4,wall:'#54524f',roof:'#6f716e'}),
 bay(H7,.6,19.4,3.6,{h:4.4,k:3,sd:.3,wall:'#3a3b3e',roof:'#6c6e6c'}),bay(H7,32.6,42.6,3,{h:4.2,k:3,sd:.4,wall:'#7a6f66',roof:'#74736e'})];
export const fronts=[door(at(20.2,45),1),door(at(20.2,53),3),door(at(26,38.3),1),door(at(45.8,44.7),2),
 ...[[70,8],[92,8],[128,25],[160,28],[186,11]].map(([a,k])=>door(at(a,48),k)),door(at(252,43.1),1),door(at(296,41.7),8),door(at(308,41.3),24),door(at(334.6,42.9),18),door(at(364,53.1),17),door(at(388,42.7),0),door(at(399.6,42.5),41),
 door(at(91.6,-30.1),2),door(at(134,-23.7),18),door(at(145.6,-23.7),4),door(at(170.6,-42),15),door(at(170.6,-52.6),1),
 door(at(...H5(4.6,3.4)),39),door(at(...H5(12,3)),34),door(at(...H5(17.4,3)),34),door(at(...H6(19.6,3.4)),19),door(at(...H6(23.8,3.4)),4),door(at(...H6(43,2.6)),13),door(at(...H7(5,3.6)),17),door(at(...H7(14.6,3.6)),8),door(at(...H7(35,3)),12),door(at(...H7(40,3)),42)];

// ---------------------------------------------------------------- the ground
const WALK=a=>a<178?-20.2:-20.2+(a-178)*.05;
/** parking bays at both kerbs, the drive between the two trading houses and the car park before the new one */
export const wide=[line([24.4,-4.5],[26.8,-13.4],[230.8,-13.4],[234.6,-4.5]),line([313,-4.5],[315.6,-11.3],[367.6,-11.3],[370,-4.5]),line([389,-4.5],[391.4,-11.3],[443.4,-11.3],[446.6,-4.5]),
 line([53.4,20.4],[55.6,28.4],[90.8,28.4],[93.4,31.5],[267.6,31.5],[271,20.4]),line([293.6,20.4],[296,26.4],[327,26.4],[329.4,20.4]),
 strip(210,217.4,31,74),strip(138.6,209.2,35.4,46.4),strip(160.6,173.6,31,35.8)];
/** the southern edge of the lawn in the middle, behind the ditch of concrete that the pictures show there */
const LOW=[[24,4.2],[40,4.6],[60,5],[80,5.2],[100,5.7],[160,6.2],[200,5.9],[220,5.6],[300,5.2],[360,4.8],[457,4.8]],low=a=>{let i=0;while(i+2<LOW.length&&LOW[i+1][0]<a)i++;const[p,q]=[LOW[i],LOW[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const lawns=(a0,a1,s=36)=>{const n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n;return Array.from({length:n},(_,i)=>{const p=a0+i*d,q=p+d;return[0,line([p,low(p)],[q,low(q)],[q,13],[p,13]),null,true]})};
const lane=(a0,a1,b0,b1,c)=>[2,strip(a0,a1,b0,b1),c,true];
/** a path from the walk to a door of a skew block */
const path=(s,u,o,w=1.3)=>[2,[at(...s(u-w,o)),at(...s(u+w,o)),at(s(u+w,o)[0]+.4,WALK(s(u,o)[0])-1),at(s(u-w,o)[0]-.2,WALK(s(u,o)[0])-1)],null,true];
export const inlay=[
 // the middle: grass from kerb to kerb, trodden earth at the avenue and between the two gaps for turning
 ...lawns(24,46),...lawns(46,118.6),...lawns(122,141.4),...lawns(144.8,369.4),...lawns(385.8,457),
 // the southern lawn has neither the ditch nor the walk at the kerb
 [0,line([229.4,-5.2],[273,-5.2],[273,-14.2],[229.4,-16.4]),null,true],[0,line([273,-5.2],[316.4,-5.2],[316.4,-11.6],[273,-14.2]),null,true],
 lane(23.6,28,-13.4,-7.6),lane(366.6,392,-11.4,-7),
 lane(312.4,372,-14.6,-11.3),lane(388,450,-14.4,-11.3),lane(408,447,-27.4,-14.2),
 path(H5,4.6,3.6),path(H5,14.4,3.2,2.6),path(H6,21.7,3.6,2.4),path(H6,43,2.8),path(H7,9.6,3.8,3.4),path(H7,37.6,3.2,2.4),
 lane(131,148.6,-23.8,-19),lane(170.4,175.6,-60,-21),lane(84,99,-29.8,-21),lane(54.6,75.4,-31.6,-21),
 // no short rests of the ditch between the northern bays
 [0,strip(23.6,56,20.4,25.6),null,true],[0,strip(268.6,297,20.4,24),null,true],
 // the northern walk behind the bays, the platform of the stop, the squares before the houses
 lane(49.6,56,24,33.7),lane(54,93.4,28.4,31.6),lane(56,160.6,31.5,33.7),lane(173.6,210,31.5,33.7),lane(217.4,268,31.5,33.7),lane(267.4,273,24,33.7),lane(290,331,26.4,28.8),
 lane(14.6,51.6,35.2,38.2),lane(33.4,51.6,38.2,44.6),
 lane(52.8,138.6,38.7,47.9),lane(52.8,61,33.7,38.7),lane(122.6,138.6,33.7,38.7),lane(138.6,210,46.4,47.9),
 [2,line([217.4,36.6],[237,36.6],[238,33.7],[262,33.7],[262,42.7],[228,43.8],[217.4,44.2]),null,true],[2,line([262,39.8],[300,38.6],[300,33.7],[313,33.7],[313,41.1],[262,42.7]),null,true],
 lane(333.4,336.2,28,42.7),lane(371.4,374,28,53),lane(430.8,447,36,61)];
const SOUTHERN=[[28,-14.4],[56,-14.3],[82,-14.4],[116.7,-14.3],[137.4,-14.4],[165,-14.3],[198,-14.3],[234.8,-12.6],[262,-7.6],[289,-7.7],[317.4,-12.2],[346,-12.2],[398.6,-12.2],[430,-12.3]];
const NORTHERN=[[57.6,29.2],[86.6,29.2],[114,32.2],[142.4,32.2],[177,32.2],[204,32.2],[233,32.2],[262.6,32.2],[289.9,21.8],[321.5,27.2],[353.9,21.6],[393.5,21.3],[442.6,21.4]],OLD=new Set([289.9,353.9,393.5,442.6]);
const lampAt=([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]};
export const lamps=[...SOUTHERN,...NORTHERN.filter(p=>!OLD.has(p[0]))].map(lampAt);
export const clear=[strip(21,372,-19,-4.4),strip(386,454,-19,-4.4),strip(21,458,2,13.4),strip(49,272,20.6,47.8),strip(290.4,331,20.6,29.4),strip(18,51,34.6,38),strip(33,40,38,45),strip(208,218.6,30,75),strip(406,448,-28,-13),strip(430,448,34,62),strip(222,320,30,43.6),
 strip(52,211,46,71),strip(130,177,-26.4,-19),strip(165.6,176.4,-61,-20),strip(53,100,-32,-19),...[[H5,0,21],[H6,17,48],[H7,0,43]].map(([s,p,q])=>[s(p,.2),s(q,.2),s(q,5),s(p,5)].map(v=>at(...v))),strip(204.6,220,-31,-20),strip(279.6,288,-34,-15.4),strip(301,306,-41,-15.4),strip(332.6,342.4,-30,-14.8),strip(360,368,-38,-14.8),strip(371,375,28,54),strip(333,337,28,43)];
/** the stop at the trading house stands behind the bay, where the satellite shows its two roofs */
export const moveStops=[[-7405.2,3557.9,...at(73.5,30.4)]];

// ---------------------------------------------------------------- trees: pines of forty years, half of them brown, and old crab trees in the middle; elms and birches in the south
const S='street',E='elm',K='oak',B='birch';
const TREES=[
 [57.4,7.6,9.2,2],[65.2,8.1,11.4,2],[74.6,7.2,6.4,E],[93.8,7.4,8.2,2],[102.6,7.9,10.6,2],[110.8,7,5.2,E],[151.2,7.8,5.6,E],[153.6,8.3,8.6,2],[159.4,7.3,10.9,2],[166.8,7.9,11.8,2],[180.2,7.7,12.2,2],[189.7,7.2,10.1,2],[204.4,8,6.6,E],[213.1,7.4,5.4,E],[226.8,7.9,4.6,B],[236.2,7.5,10.4,2],[247.6,7.1,7.8,E],
 [262.8,7.8,6.2,E],[271.4,7.3,8.4,E],[277.9,8.2,7.6,E],[288.8,7.5,8.9,E],[299.6,7.1,5.8,B],[314.2,7.8,11.6,2],[324.8,7.3,8.7,E],[331.6,8.1,7.4,E],[344.4,7.6,9.3,2],[351.2,7.2,8.8,2],[358.8,7.9,6.9,E],[366.4,7.4,7.7,E],[391.8,7.3,5.6,E],[396.4,7.9,4.1,2],[401.2,7.2,3.2,2],[407.6,7.8,4.8,2],[412.9,7.4,3.6,2],[419.8,8,5.3,2],[431.4,7.3,3.9,2],[438.6,7.7,2.9,2],[452.3,7.5,4.4,2],
 // south: birches and spruces at the avenue, the row at the clinic, tall elms before the skew blocks
 [33.6,-16.2,12.4,E],[47.8,-16.4,11.6,B],[52.6,-17.3,13.2,B],[61.2,-17.1,12.2,3],[65.8,-16.3,13.8,2],[72.4,-16.8,10.4,B],[77.8,-17.4,9.2,3],[91.4,-16.6,9.8,B],[98.2,-17.2,12.8,B],[105.8,-16.4,7.2,E],[110.6,-17.3,8.1,E],[126.4,-16.9,6.4,E],[143.8,-16.6,5.1,B],[151.8,-21.6,8.8,3],[154.6,-23.2,7.4,3],[159.8,-16.8,9.6,B],
 [184.2,-25.4,7.7,E],[184.6,-16.2,12.6,B],[190.8,-17.1,14.8,S],[196.4,-24.2,13.6,E],[205.6,-16.4,15.4,S],[213.2,-15.9,16.2,S],[222.6,-16.8,14.1,E],[229.6,-24.4,12.2,E],[238.8,-9.4,9.4,B],[246.2,-10.8,14.6,S],[251.4,-20.6,12.8,E],[258.6,-9.8,11.2,B],[268.4,-10.6,15.6,S],[275.2,-9.2,13.4,E],[282.8,-10.9,16.8,S],[290.6,-10.2,14.2,E],[296.4,-9.6,12.6,S],[304.8,-10.4,15.1,S],[292.4,-21.4,11.8,E],[309.6,-20.2,13.7,S],
 [323.4,-15.8,12.9,E],[331.8,-15.4,11.4,B],[338.6,-16.2,13.8,B],[352.4,-15.9,14.9,B],[358.8,-15.4,10.8,B],[365.6,-16.4,12.7,E],[377.2,-19.8,13.6,S],[389.4,-16.6,14.4,B],[394.6,-19.2,12.2,E],[403.8,-17.8,16.4,S],[409.4,-30.8,14.8,S],[418.6,-31.4,12.6,E],[433.8,-30.2,15.2,S],[405.2,-24.6,11.6,E],
 // north: the corner, young ones along the new car park, the thicket between the glass house and the park
 [22.4,33,7.4,E],[29.8,32.6,5.2,B],[41.6,33.2,8.6,K],[47.4,33.4,9.8,E],[66.4,35.2,3.2,B],[78.8,35,3.6,B],[93.2,35.3,2.9,B],[109.6,35.1,3.4,B],[118.4,35,3.1,B],[146.6,34.6,3.3,B],[153.8,34.5,2.8,B],[183.2,34.6,3.5,B],[196.6,34.5,3,B],
 [226.6,34.9,4.2,B],[276.4,35.8,9.6,E],[284.2,36.4,11.8,S],[288.8,34.6,10.4,E],[294.6,36.2,8.2,B],[320.6,33.6,12.2,S],[327.4,35.8,10.6,E],[341.8,34.8,13.2,S],[348.6,38.6,11.4,E],[353.4,32.8,12.6,E],[352.6,45.4,10.2,K],[361.2,36.2,13.8,S],[367.4,43.6,11.1,E],[378.8,33.4,9.4,E],[388.4,32.6,12.8,S],[398.2,33.8,11.9,S],[405.6,36.6,10.3,E]];
/** thujas at the café, clipped bushes at the shops and in the beds of the new square */
const BUSH=[[81.6,-26.4,1.7],[83.1,-28.6,1.5],[99.6,-26.8,1.9],[100.4,-29.2,1.6],[208.8,-24.8,1.3],[216.4,-28.2,1.5],[232.6,33.8,1.3],[265.4,36.4,1.4],[271.8,35.9,1.2],[388.2,38.9,1.3],...[62.6,65.8,70.2,74.6,81.4,86.2,90.8,97.6,101.4,106.2,113.8,121].map((a,i)=>[a,37.2+(i%3)*.3,.7+(i*5%4)*.14])].map(p=>[...p,4]);
export const trees=[...TREES,...BUSH].map(([a,b,...o])=>[...at(a,b),+o[0].toFixed(1),...o.slice(1)]);
const RAIL=[[47.4,9.9,115.4,9.6],[149.4,9.4,368.8,9.1],[388.6,9.1,457,9.4]];
export const fences=[...RAIL.map(([a,b,c,d])=>fence(line([a,b],[c,d]),5,1.1)),
 // solid for the glass of the metro, the wedge and the black railing of the car park
 fence(line([432,-24.3],[414.8,-24.3]),5,3),fence(line([414.8,-16.7],[432,-16.7],[432,-24.3]),5,3),fence(line([432.2,39.4],[432.2,56.6],[439.8,56.6],[439.8,39.4]),5,3),
 fence(line([176,34.6],[209,34.6]),0,1.05),fence(line([139.4,34.6],[159.6,34.6]),0,1.05),fence(line([61.4,33.9],[122.2,33.9]),0,.6)];

// ---------------------------------------------------------------- things
export const things=[bench(at(44.2,-18.4),NW),bench(at(84.4,-18.3),NW),bin(at(87,-18.4),NW),bench(at(121.6,-18.4),NW,'bench_cast'),bin(at(...H6(27.4,4.6)),NW),bin(at(394.4,-15.4),NW),bench(at(411.4,-14.9),NW),bin(at(413.8,-14.9),NW),[...at(441.6,-15.6),NW,'rack'],[...at(20.4,-23.6),NW,'rack'],
 bench(at(66,40.2),NW,'bench_cast'),bench(at(84.6,40.3),NW,'bench_cast'),bench(at(103.4,40.2),NW,'bench_cast'),bin(at(87.2,40.2),NW),bin(at(136.4,44.8),NW,'bin_stone'),bin(at(236.2,38.4),SE),bench(at(244.6,35.2),NW),bin(at(337.6,31.4),SE),
 [...at(309.4,-25.6),NW,'cabinet_wide'],[...at(378.6,45.2),SE,'cabinet'],[...at(217.2,-63.6),NE,'container']];
export const boards=[board(at(42.2,-17.6),NE,3,2),board(at(119,-16.4),NE,1,2),board(at(401.2,-15.9),NE,4,2),board(at(406.4,31.2),NE,6,2)];
const turn=(a,b,u,n)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)],slant=(a,b,u,n)=>{const t=Math.atan2(n,u)+Math.sin(a*7.3)*.05;return turn(a,b,Math.cos(t),Math.sin(t))};
export const cars=[
 // nose to the kerb on both sides, with the gaps of the satellite picture
 ...[90.6,93.4,102.4,106.2,116.2,119,127.8,133.2,140.8,147.4,154.2,157,160.4,163.4,178,180.8,185,189,192.2,195,199.6,202.2,225,227.8,236.2,239,241.6,247.4,250,253,256.4,259.6].filter(a=>![114,142.4,177,204,233,262.6].some(l=>Math.abs(l-a)<1.2)).map(a=>slant(a,28.4,.47,.88)),
 ...[141,144.2,148.2,151.4,154.8,158,187.8,199.6,202.4,208.6,211.6,214.8,218,221.8,225.2,228.2].map(a=>slant(a,-10.4,-.62,-.78)),
 // along the kerb
 ...[63.4,70.6,77,86.4,99.8,106.4,114.2,122.8].map(a=>turn(a,-12.1,-1,0)),...[321.4,328,334.6,341.2,350.4,357.2,364].map(a=>turn(a,-10,-1,0)),...[396.6,407.4,414,420.6,428.2,434.8,441].map(a=>turn(a,-10,-1,0)),...[299.8,306.4,318.6].map(a=>turn(a,25,1,0)),
 // the car park of the trading house
 ...[141.4,146.8,152.2,157.6].map(a=>turn(a,38.4,0,1)),...[178.6,184,186.7,192.1,197.5,200.2,205.6].map(a=>turn(a,38.4,0,1)),...[[213.8,43,1],[212.4,62,-1]].map(([a,b,k])=>turn(a,b,0,k)),
 ...[[172.6,-29],[173,-68.4]].map(p=>turn(...p,0,1))];
const ink=roadPaint(at),long=(a0,a1,b0,b1,w=.15,dash=0)=>{const o=[],s=dash||20,n=Math.ceil((a1-a0)/s),f=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];for(let i=0;i<n;i++){const p=f(i),q=f(i+(dash?.5:1));o.push(ink.line(p,q,w))}return o};
export const marks=[...[[38,-1.4,4.8,1.3,.34],[71,1.1,6.4,1,.3],[96,-9.2,5.2,2.2,.36],[133,-4.6,3.4,2,.38],[172,.6,5.2,1.2,.3],[196,-11,7,1.6,.34],[251,-2.4,7.2,.9,.38],[296,1.2,3.2,2.2,.3],[336,-3.2,6,1.3,.36],[419,-1.6,4.4,1.7,.32],[64,16.4,5,1.6,.34],[109,24.6,8.4,2.4,.34],[158,18.6,3.6,2.2,.3],[221,27,7.8,2,.36],[262,14.4,5.4,1.2,.32],[318,18.2,6.6,1,.36],[361,15,4.2,1.7,.3],[424,17,5.4,1.2,.34]].flatMap(p=>ink.patch(...p)),
 ...[[[88,-12.9],[88.8,-8],[88.2,-3],[89,2.4]],[[182,-1.4],[189,-.8],[196,-1.6],[203,-.9]],[[276,12],[276.6,15.4],[275.9,18.8],[276.8,21]],[[341,2.6],[341.7,-1.2],[341,-5],[341.8,-10.8]],[[147,22],[153,22.8],[160,22.2],[168,23]]].flatMap(ink.crack),
 // the lane of the buses, the dashes before the bays, the bays of the car park, the hatched corners at the crossing
 ...long(60,230,-4.9,-4.6),...long(236,366,-4.4,-4.5),...long(392,440,-4.6,-4.6),...ink.letter(164,-6.6,-1),...ink.letter(262,-5.7,-1),...long(60,228,-8.1,-8,.14,2),...long(316,366,-8.2,-8.2,.14,2),...long(392,442,-8.2,-8.2,.14,2),...long(94,266,24.6,24.2,.14,2),
 ...Array.from({length:8},(_,i)=>ink.line([139.4+i*2.7,35.8],[139.4+i*2.7,40.8],.1)),...Array.from({length:13},(_,i)=>ink.line([176+i*2.7,35.8],[176+i*2.7,40.8],.1)),...Array.from({length:11},(_,i)=>ink.line([24+i*2.6,23.1],[25.4+i*2.6,25],.2))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],bayWall=(s,u0,u1,o)=>onWall(s((u0+u1)/2,1),s(u0,o),s(u1,o));
/** walls that carry something, from left to right as seen from the street */
export const WALL={corner:onWall([26,49],[32.31,38.39],[20.26,38.26]),cornerE:onWall([26,49],[20.26,38.26],[20.13,59.79]),white:onWall([46,59],[51.28,44.7],[40.22,44.72]),whiteW:onWall([46,59],[51.48,73.95],[51.28,44.7]),
 plaza:onWall([70,58],[209,48],[53,48]),plazaW:onWall([200,58],[209,69.4],[209,48]),plazaE:onWall([60,58],[53,48],[53,69.4]),
 glass:onWall([232,50],[317,41],[228,43.9]),glassW:onWall([314,60],[317,67.2],[317,41]),glassE:onWall([232,50],[228,43.9],[228,68.6]),top:onWall([260,50],[311,46.8],[236,46.8]),topW:onWall([300,55],[311,64.4],[311,46.8]),
 urns:onWall([333,56],[346.56,42.67],[322.54,43.22]),tall:onWall([370,60],[381.56,53.27],[357.51,53.08]),tallW:onWall([370,60],[381.49,67.84],[381.56,53.27]),low:onWall([394,47],[406.53,42.45],[380.92,42.8]),
 end2:onWall([68,-65],[60.04,-33.35],[74.75,-33.15]),cafe:onWall([92,-40],[85.18,-30.25],[97.97,-30]),cafeW:onWall([92,-40],[97.97,-30],[98.17,-48.88]),end3:onWall([114,-66],[106.7,-34.29],[121.3,-34.48]),
 med:onWall([139,-45],[130.95,-26.28],[148.81,-26.99]),medW:onWall([139,-45],[148.81,-26.99],[147.2,-63.5]),medLow:onWall([140,-25],[130.4,-23.7],[149,-23.7]),end4:onWall([159,-66],[151.32,-34.17],[166.17,-34.1]),side4:onWall([168,-45],[170.6,-37],[170.6,-59]),
 b5:onWall(H5(29,-6),H5(0,0),H5(H5.l,0)),b6:onWall(H6(29,-6),H6(0,0),H6(H6.l,0)),b7:onWall(H7(29,-6),H7(0,0),H7(H7.l,0)),b8:onWall(H8(29,-6),H8(0,0),H8(H8.l,0)),
 taxi:bayWall(H5,.5,8.9,3.4),optic:bayWall(H5,9.1,20.4,3),pawn:bayWall(H6,17.4,25.8,3.4),pub:bayWall(H6,38.4,47.4,2.6),big:bayWall(H7,.6,19.4,3.6),notary:bayWall(H7,32.6,42.6,3)};
const RED=C('#7c2024'),REDSIGN=[.42,.03,.025],BLACK=[.03,.031,.034],BLUE=C('#1f56b0'),NAVY=[.02,.045,.17],GREEN=C('#1c7a4a'),TEAL=C('#2f8f95'),LIME=C('#cdbb9a'),LEDGE=C('#cbc5b7'),SEAM=C('#a59f92'),PANEL=C('#3b7571'),WOOD=C('#a05a2c'),GOLD=C('#c9a04e'),YELLOW=C('#e2ac1d'),WHITEISH=[.66,.66,.63];
const SHOPG=[.055,.075,.09];
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the corner: brown boards and a wide window of the café; the white house: cornices, pale frames, pilasters, a glazed foot
 {const W=wall('corner');if(W){for(let i=0;i<16;i++)W.B(M.trim,.4+i*.75,4,.07,.68,1.3,.12,C('#5a3d2c').map(v=>v*(.8+.4*(i*5%4)/3)));displayWindow(kit,W,3,4.6,{trade:'cafe'});sign(kit,W,8.6,4,4.1,{text:'КОФЕЙНЯ',color:C('#5a2f1a'),height:.85})}
  const e=wall('cornerE');if(e){for(const h of[4.45,3.4])e.B(M.trim,e.L/2,h,.12,e.L,.18,.24,C('#3a281e'));sign(kit,e,5,5.4,3.95,{text:'НАУБАЙХАНА • ПЕКАРНЯ',height:.8,color:C('#5a2f1a')})}
  for(const k of['white','whiteW']){const W=wall(k);if(!W)continue;for(const[h,o,t]of[[12,.3,.5],[8.6,.13,.3],[4.7,.16,.34]])W.B(M.trim,W.L/2,h,o,W.L+o*2,t,o*2,C('#cfc6b0'));for(const u of[.3,W.L-.3])W.B(M.trim,u,6,.08,.6,11.6,.16,C('#d3cab5'))}
  const f=wall('white');if(f)awning(kit,f,f.L/2,f.L-1,3.4,2.2,C('#8b5a3c'))}
 // ---- 10B: a glazed foot between pale piers, a deep ledge, plates of pale stone, bundles of dark red ribs that no two of are alike, letters on the roof, a frame of white tubes over the middle
 {const W=wall('plaza');if(W){W.B(M.trim,W.L/2,2.05,.03,W.L-.6,4,.06,BLACK);const n=28,d=W.L/n;for(let i=0;i<n;i++){showcase(kit,W,(i+.5)*d,d-.85,{bottom:.25,top:3.8,depth:.12,color:i%5===3?[.13,.1,.11]:SHOPG});if(i%2)W.B(M.met,(i+.5)*d,1.3,.15,.08,2.5,.06,DARK)}
   for(let i=0;i<=n;i++)W.B(M.trim,Math.min(W.L-.35,Math.max(.35,i*d)),2,.16,.7,4.3,.32,C('#d5cfc1'));W.B(M.trim,W.L/2,4.45,.7,W.L+1.4,.85,1.4,LEDGE);W.B(M.trim,W.L/2,3.98,.7,W.L+1.2,.1,1.36,SEAM);W.B(M.trim,W.L/2,10.15,.12,W.L+.3,.2,.3,C('#efebe1'));
   for(let i=1;i<W.L/3.1;i++)W.B(M.trim,i*3.1,7.5,.012,.035,5,.03,SEAM);for(let i=0;i<W.L/6.2;i++)W.B(M.trim,i*6.2+3.1,i%2?7.9:7.1,.012,6.2,.035,.03,SEAM);
   for(const[u,w,lo]of[[3.1,6,4.95],[8.8,.8,5],[15,4.4,5],[21.4,.8,5.1],[24,2,5],[30.6,.6,5],[32.6,1.6,5.2],[37.2,.5,5],[41.4,.6,5.1],[52,.6,5],[60.8,.9,5],[67.2,.9,5.2],[75.4,1.1,5],[80,1.3,5],[84.6,2.6,5],[91.5,5.4,4.95],[99.4,.7,5],[102.3,1.6,5.1],[108.6,.6,5],[113.8,2.2,5],[120.7,.6,5.2],[126.2,.8,5],[131.4,3.4,5],[138.6,.6,5],[143.9,1.8,5.1],[152.6,5.8,4.95]]){
    const mid=lo+2.2+(u*7%3)*.4;W.B(M.met,u,(lo+10.3)/2,.04,w,10.3-lo,.08,RED.map(v=>v*.6));const m=Math.max(2,Math.round(w/.34)),up=u>52&&u<112?10.9:10.4;for(let i=0;i<m;i++){const x=u-w/2+w*(i+.5)/m;W.B(M.met,x,(lo+mid)/2,.16,.15,mid-lo,.2,RED);W.B(M.met,x,(mid+up)/2,.27,.17,up-mid,.24,RED.map(v=>v*1.15))}}
   wallText(kit,W,'ТОРГОВЫЙ ДОМ',21,11.8,1.9,WHITEISH,{offset:.1});for(const u of[9,15,21,27,33])W.B(M.met,u,10.8,-.1,.08,1.1,.08,PALE);
   {const r=(a,b,t=.07)=>kit.rod(M.met,W.at(...a),W.at(...b),t,WHITEISH);for(const o of[-1.2,-6.2])r([57,12.6,o],[110,12.6,o]);for(let i=0;i<=8;i++){const u=57+i*6.6;r([u,12.6,.4],[u,12.6,-6.6]);if(i%2===0)for(const o of[-1.2,-6.2])r([u,10.9,o],[u,12.6,o],.05)}}
   shopSigns(kit,wall,[['plaza',44,61,3.95,0,BLUE,BLACK,C('#8d8f90'),NAVY]]);sign(kit,W,96,5,3.95,{text:'Дастарқан',color:C('#5a2f1a'),height:.8});sign(kit,W,122,5,3.95,{text:'КИІМ • ОДЕЖДА',color:BLACK,height:.8})}
  for(const k of['plazaW','plazaE']){const e=wall(k);if(!e)continue;e.B(M.trim,e.L/2,4.45,.3,e.L+.6,.85,.6,LEDGE);for(let i=1;i<e.L/3.1;i++)e.B(M.trim,i*3.1,7.5,.012,.035,5,.03,SEAM);const u=k==='plazaW'?e.L-2:2;e.B(M.met,u,7.6,.1,4,5.5,.2,RED);for(let i=0;i<11;i++)e.B(M.met,u-1.8+i*.36,7.6,.26,.15,5.5,.14,RED.map(v=>v*1.15))}
  canopy(place(213.6,53.6),{l:7,w:9,h:3.3,edge:BLACK,deep:.25,posts:[[3.2,-4],[3.2,4]]})}
 // ---- 10A: green panels in a grid, small windows in gold frames, boards by the dozen, a pale strip beside the tower, the upper storeys under a sloping rim of glass
 {const grid=(W,h0,h1,s=2.9)=>{for(let u=s;u<W.L-.5;u+=s)W.B(M.met,u,(h0+h1)/2,.02,.06,h1-h0,.04,PANEL);for(let h=h0+2.6;h<h1;h+=2.6)W.B(M.met,W.L/2,h,.022,W.L,.06,.04,PANEL)};
  const W=wall('glass');if(W){grid(W,.6,15.5);W.B(M.met,W.L/2,15.5,.15,W.L+.4,.35,.4,C('#9fc7bd'));W.B(M.met,82.5,8.1,.35,8.6,15,.7,C('#9ea9a7'));for(let h=1.6;h<15;h+=1.5)W.B(M.met,82.5,h,.71,8.6,.05,.03,C('#7d8886'));
   for(let i=0;i<13;i++)for(const h of[5.6,9.2,12.4]){const u=44+i*2.7;if((i*7+h*3|0)%5>1||u>77)continue;W.B(M.trim,u,h,.06,1.15,1.25,.1,GOLD.map(v=>v*.7));W.B(M.gl,u,h,.12,.95,1.05,.05,[.07,.13,.1])}
   [[47.4,13.4,5,1.7,WHITEISH],[56.6,12.8,3.4,1.2,NAVY],[52.4,10.7,3.8,2,YELLOW.map(v=>v*.7)],[59.4,10.4,1.9,2,BLACK],[47.2,8.4,3,1.2,BLACK],[52.2,7.4,3.6,1.1,REDSIGN],[57.6,7.2,2.6,1.1,C('#6b2a2a')],[64.4,9.8,4.2,1.8,C('#3c5a78')],[71,12.6,4,1.4,WHITEISH],[70.4,8.4,3.6,1.2,GREEN],[74.6,10.2,2.4,1.6,NAVY]].forEach(([u,h,w,t,c])=>W.B(M.met,u,h,.14,w,t,.16,c));
   sign(kit,W,65.6,5,4.6,{text:'КОФЕЙНЯ',color:C('#4b2f6a'),height:.9});sign(kit,W,21,5,4.6,{text:'АЛТЫН • ЗОЛОТО',color:REDSIGN,height:.9});sign(kit,W,9,4.6,4.6,{text:'Телефоны • Ремонт',color:NAVY,height:.9});
   W.B(M.met,W.L/2,3.75,.8,W.L-1,.2,1.6,C('#5f8b85'));W.B(M.met,W.L/2,3.95,1.62,W.L-1,.34,.08,C('#4a2f2c'));for(const u of[5,13,21,29,52,60,68,76])showcase(kit,W,u,6.6,{bottom:.35,top:3.3,depth:.1,color:SHOPG});
   // the leaning prism of dark glass before the middle
   const k=[W.nx,0,W.nz],T=(a,b,c,d,n,col)=>{const p=[a,b,c,d].map(q=>W.at(...q)),u=[0,1,2].map(i=>p[1][i]-p[0][i]),v=[0,1,2].map(i=>p[2][i]-p[0][i]),g=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];M.gl.quad(...(g<0?[p[3],p[2],p[1],p[0]]:p),n,[.3,.25,.7,.25,.7,.75,.3,.75],col)};
   for(let i=0;i<4;i++){const a=33+i*2.5,b=a+2.5;for(const[h0,o0,h1,o1]of[[-.3,4.6,6,2.6],[6,2.6,12.6,.1]])T([a,h0,o0],[b,h0,o0],[b,h1,o1],[a,h1,o1],[k[0]*.94,.33,k[2]*.94],[.03,.1+.015*(i%2),.1])}
   for(const[u,s]of[[33,-1],[43,1]]){const n=[W.nz*s,0,-W.nx*s];T([u,-.3,0],[u,-.3,4.6],[u,12.6,.1],[u,12.6,0],n,[.03,.09,.09])}
   for(const h of[0,6,12.6])W.B(M.met,38,h,h?h>7?.12:2.62:4.62,10.1,.14,.1,C('#6f9d97'))}
  for(const k of['glassW','glassE']){const e=wall(k);if(!e)continue;e.B(M.met,e.L/2,8,.03,e.L,15,.06,k==='glassW'?C('#93bdb4'):C('#5d918b'));grid(outerWall(e,.06),.6,15.5);e.B(M.met,e.L/2,15.5,.15,e.L+.4,.35,.4,C('#9fc7bd'))}
  const w=wall('glassW');if(w){wallText(kit,w,'ОДЕЖДА',17.6,11.6,1.1,REDSIGN);w.B(M.met,6,6.8,.12,3.4,4.6,.12,WHITEISH.map(v=>v*.8));w.B(M.trim,w.L/2,.9,.1,w.L,2.4,.12,C('#3d5552'))}
  for(const k of['top','topW']){const W=wall(k);if(!W)continue;W.B(M.gl,W.L/2,17,.08,W.L-.6,2,.1,[.06,.15,.15]);for(let u=2;u<W.L;u+=3.4)W.B(M.met,u,17.4,.2,.12,3.4,.3,C('#a6cbc2'));const n=Math.round(W.L/3.2),q=(i,h,o)=>[W.L*i/n,h,o];for(let i=0;i<n;i++)for(const s of[1,-1]){const P=[q(i,18.3,1.7),q(i+1,18.3,1.7),q(i+1,20,.1),q(i,20,.1)].map(p=>W.at(...p));M.gl.quad(...(s>0?P:[...P].reverse()),[W.nx*.6*s,.75*s,W.nz*.6*s],[.3,.25,.7,.25,.7,.75,.3,.75],(i%2?[.1,.3,.3]:[.08,.25,.26]).map(v=>v*(s>0?1:.5)))}W.B(M.met,W.L/2,18.3,1.72,W.L+3,.18,.12,C('#a6cbc2'))}
  // the tower like a sharpened pencil: grey glass, a green neck, a cone in gold
  const q=place(238.6,39.6);if(q){turned(q,[[1.62,-.3],[1.62,.5],[1.42,.6],[1.42,21]],C('#8b9794'),12);turned(q,[[1.46,21],[1.46,26.6]],C('#3f8f86'),12);turned(q,[[1.62,26.5],[1.62,26.8],[.04,31.6]],GOLD,12);for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;q.rod(M.met,[Math.cos(a)*1.44,Math.sin(a)*1.44,.4],[Math.cos(a)*1.44,Math.sin(a)*1.44,26.5],.05,GOLD)}for(let h=3;h<26;h+=2.6)turned(q,[[1.43,h-.05],[1.47,h],[1.43,h+.05]],C('#6d7876'),12);q.post(0,0,1.6)}}
 // ---- the brown house: a parapet with urns; the slab: worn ends, a brown foot; the shops before it: a brown band
 {const W=wall('urns');if(W){W.B(M.trim,W.L/2,16.5,.2,W.L+.4,.5,.5,C('#6a4a3c'));W.B(M.trim,W.L/2,17.1,-.1,W.L,.8,.3,C('#5f4034'));for(let i=0;i<=6;i++){const u=.4+i*(W.L-.8)/6;W.B(M.trim,u,17.3,-.05,.6,1.3,.5,C('#6a4a3c'));W.B(M.trim,u,18.2,-.05,.42,.42,.42,C('#7c5745'));W.B(M.trim,u,18.55,-.05,.2,.3,.2,C('#7c5745'))}for(const u of[4.2,8,12,16,19.8])W.B(M.trim,u,8.2,.12,.5,15.6,.24,C('#74503f'));awning(kit,W,W.L/2,5,3.2,1.6,C('#4a2f2c'));sign(kit,W,W.L/2,5,4.4,{text:'Тіс емханасы',color:GREEN})}
  for(const k of['tall','tallW']){const t=wall(k);if(t){t.B(M.trim,t.L/2,28.9,.25,t.L+.6,.3,.7,C('#5d4b41'));t.B(M.trim,t.L/2,3.2,.1,t.L,.3,.22,C('#6d5c4b'))}}
  const l=wall('low');if(l){l.B(M.met,l.L/2,3.75,.2,l.L+.3,1.1,.4,C('#5d4837'));for(const u of[3.4,9,21.6])displayWindow(kit,l,u,4.2,{trade:'showcase',top:2.9});sign(kit,l,6,5.6,3.75,{text:'Телефоны • Ремонт',color:C('#5d4837'),height:.85,offset:.42,depth:.06});sign(kit,l,18.4,5.4,3.75,{text:'ДҮКЕН • МАГАЗИН',color:C('#5d4837'),height:.85,offset:.42,depth:.06})}}
 // ---- house 2: a burger bar at the end wall and its fence of boards; the café: ribbed siding, a white awning on leaning posts
 {const W=wall('end2');if(W){W.B(M.met,W.L/2,3.6,.2,W.L-.6,1.2,.4,BLACK);sign(kit,W,W.L/2,5,3.7,{text:'БУРГЕРЫ',color:REDSIGN,offset:.44,depth:.06});for(const u of[3.4,11.2])showcase(kit,W,u,4.6,{color:[.09,.07,.05]});panelJoints(kit,W,4,13.2,C('#857d70'),.8,2)}
  for(const[a0,a1,b]of[[55.2,63.4,-22.6],[66.8,75,-22.6]])lowWall(place,a0,a1,b,{h:.95,w:.14,step:1.9,color:WOOD});
  for(const a of[55.6,60.4,65.1,69.8,74.6]){const q=place(a,-23.4);if(q){q.B(M.met,0,0,1.35,.12,2.7,.12,BLACK);q.B(M.met,0,-3.6,2.72,.1,.14,7.6,BLACK);q.post(0,0,.12)}}for(let i=0;i<4;i++){const q=place(65.1,-23.6-i*2.2);if(q)q.B(M.met,0,0,2.84,19.4,.1,.1,BLACK)}
  for(const k of['cafe','cafeW']){const c=wall(k);if(c)for(let h=k==='cafe'?3.9:.4;h<6.6;h+=.3)c.B(M.met,c.L/2,h,.03,c.L,.035,.06,C('#6f7376'))}
  const c=wall('cafe');if(c){c.B(M.trim,c.L/2,1.6,.05,c.L-1,3.4,.1,BLACK);showcase(kit,c,3.2,4.6,{color:[.1,.07,.05]});showcase(kit,c,10,4,{color:[.1,.07,.05]});awning(kit,c,c.L/2,c.L+1.6,3.2,4.2,C('#c9c8c2'));sign(kit,c,c.L/2,5.6,5.2,{text:'Дастарқан',color:C('#5a2f1a'),height:1.1});[REDSIGN,YELLOW,BLUE,GREEN].forEach((v,i)=>c.B(M.met,2.2+i*2.9,7.2+i%2*.3,.1,.9,.9,.12,v))}
  for(const a of[85.4,88.6,92,95.4,98.6]){const q=place(a,-25.9);if(q){q.rod(M.met,[0,0,-.2],[0,-.5,2.85],.07,WHITEISH);q.post(0,0,.12)}}}
 // ---- house 3: the end wall in dark pebble-dash with pale joints and a single column of windows
 {const W=wall('end3');if(W){W.B(M.trim,W.L/2,6.5,.035,W.L,14.6,.07,C('#6f6b63'));for(const h of[4,7.05,10.1])W.B(M.trim,W.L/2,h,.075,W.L,.07,.03,C('#aaa598'));for(const u of[5,9.8])W.B(M.trim,u,6.6,.075,.07,13.2,.03,C('#aaa598'));for(const h of[2.5,5.5,8.6,11.7]){W.B(M.trim,7.4,h,.09,1.05,1.5,.08,PALE);W.B(M.gl,7.4,h,.12,.85,1.3,.06,[.07,.09,.11])}W.B(M.trim,W.L/2,13.5,.3,W.L+.9,.3,.8,C('#4a4540'))}}
 // ---- the clinic: a front of glass in white bars with blue fields above, the wide white board, the low shops before it; grey glass and a dark poster on the side
 {const W=wall('med');if(W){W.B(M.trim,W.L/2,7,.06,W.L,6.4,.12,WHITEISH);const n=11,d=(W.L-.6)/n;for(let i=0;i<n;i++){const u=.3+(i+.5)*d;W.B(M.gl,u,5.6,.14,d-.22,2.2,.06,[.1,.17,.2]);W.B(M.gl,u,8,.14,d-.22,2.1,.06,[.12,.2,.23]);W.B(M.met,u,9.35,.14,d-.22,.45,.06,BLUE)}W.B(M.met,W.L/2,10.8,.35,W.L+.6,1.9,.5,WHITEISH);wallText(kit,W,'КЛИНИКА',5.2,10.8,1.25,REDSIGN,{offset:.62});wallText(kit,W,'ДӘРІГЕР',13.4,10.8,1.1,BLUE,{offset:.62})}
  const s=wall('medW');if(s){s.B(M.trim,s.L/2,10.7,.3,s.L+.3,.7,.7,C('#cdb78e'));s.B(M.met,4.6,7.6,.1,8.6,4,.16,[.03,.06,.065]);for(const h of[2,5.2,8.4])s.B(M.gl,12,h,.12,5.4,2.8,.12,[.07,.1,.09]);for(let i=0;i<=3;i++)s.B(M.trim,9.3+i*1.8,5.3,.2,.12,9.6,.08,PALE)}
  const l=wall('medLow');if(l){l.B(M.met,l.L/2,3.7,.2,l.L+.2,.95,.36,WHITEISH);sign(kit,l,4.6,5.4,3.7,{text:'СТОМАТОЛОГИЯ',color:BLUE,height:.85,offset:.42,depth:.05});sign(kit,l,10.2,3.6,3.7,{text:'ОПТИКА',color:GREEN,height:.85,offset:.42,depth:.05});sign(kit,l,15.6,5,3.75,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:1.05,offset:.44,depth:.08});for(const u of[1.8,8,17])showcase(kit,l,u,2.6,{bottom:.3,color:SHOPG})}}
 // ---- house 4: joints on its end, the shops along its side under a black and red board
 {const W=wall('end4');if(W){panelJoints(kit,W,4,13.4,C('#8a857a'),.85,5);W.B(M.trim,W.L/2,13.3,.25,W.L+.6,.28,.7,C('#4d4a46'))}
  const s=wall('side4');if(s){s.B(M.met,s.L/2,3.65,.2,s.L+.2,.95,.4,BLACK);sign(kit,s,5.2,5,3.65,{text:'Сырахана',color:C('#7a3f1f'),height:1.1,offset:.44,depth:.08});sign(kit,s,15,5.4,3.65,{text:'Чайхана',color:REDSIGN,height:.85,offset:.44,depth:.08});for(const u of[1.7,10.4,18.8])displayWindow(kit,s,u,3,{trade:'showcase',frame:WHITEISH})}}
 // ---- the skew blocks: joints, a dark thin eave, the shops in their colours
 [['b5',C('#978c76'),.6,3],['b6',C('#8b8272'),.85,7],['b7',C('#80786c'),.75,11],['b8',C('#988f80'),.7,13]].forEach(([k,c,some,i])=>{const W=wall(k);if(W){panelJoints(kit,W,4,13.4,c,some,i);W.B(M.trim,W.L/2,13.35,.3,W.L+.8,.24,.8,C('#45403b'))}});
 {const t=wall('taxi');if(t){t.B(M.met,t.L/2,3.7,.25,t.L+.3,1.15,.5,YELLOW);sign(kit,t,t.L/2,4.8,3.7,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:C('#8a6a10'),height:.75,offset:.52,depth:.05});t.B(M.trim,t.L/2,.5,.08,t.L,1.2,.16,C('#d1a75c'));for(const u of[1.7,7])showcase(kit,t,u,2.4,{bottom:1.1,top:2.95,color:[.07,.17,.3]});awning(kit,t,4.1,2.6,2.75,1.3,GREEN)}
  const o=wall('optic');if(o){o.B(M.met,o.L/2,3.6,.25,o.L+.2,1,.5,TEAL);sign(kit,o,2.9,3.6,3.6,{text:'ОПТИКА',color:TEAL,height:.8,offset:.52,depth:.05});sign(kit,o,8,3.6,3.6,{text:'ОПТИКА',color:TEAL,height:.8,offset:.52,depth:.05});for(const u of[.9,5.6,10.4])showcase(kit,o,u,1.6,{bottom:.7,color:SHOPG})}
  const p=wall('pawn');if(p){p.B(M.met,p.L/2,3.7,.22,p.L+.2,1,.44,BLACK);sign(kit,p,2.2,3.6,3.7,{text:'АЛТЫН • ЗОЛОТО',color:C('#3a3218'),height:.8,offset:.46,depth:.05});sign(kit,p,6.3,3.8,3.7,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.85,offset:.46,depth:.05});p.B(M.met,.8,1.95,.12,1.2,2,.1,YELLOW.map(v=>v*.8));displayWindow(kit,p,4.2,1.4,{trade:'pharmacy',bottom:.95});p.B(M.met,7.6,1.95,.12,1.2,2,.1,YELLOW.map(v=>v*.8))}
  const u=wall('pub');if(u){u.B(M.met,u.L/2,3.4,.22,u.L+.2,.95,.44,BLACK);sign(kit,u,u.L/2,5,3.4,{text:'САЛОН КРАСОТЫ',color:BLACK,height:.8,offset:.46,depth:.05});for(const x of[1.7,7.3])showcase(kit,u,x,2.6,{color:SHOPG})}
  const b=wall('big');if(b){b.B(M.met,b.L/2,3.75,.35,b.L+.4,1,.7,BLACK);sign(kit,b,4.8,5,3.75,{text:'Кеңсе тауарлары',color:NAVY,height:.8,offset:.72,depth:.05});sign(kit,b,14.6,5.6,3.75,{text:'Бутик',color:REDSIGN,height:.8,offset:.72,depth:.05});for(const x of[1.8,9.7,17.4])showcase(kit,b,x,3,{bottom:.35,top:3,color:SHOPG})}
  const n=wall('notary');if(n){sign(kit,n,2.6,4.6,3.6,{text:'ГҮЛДЕР • ЦВЕТЫ',color:C('#3f6fb8'),height:.95});sign(kit,n,7.6,3.8,3.6,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:C('#5b1f24'),height:.9});n.B(M.met,9.7,1.9,.3,.5,3,.5,REDSIGN);for(const x of[.9,5])showcase(kit,n,x,1.7,{color:SHOPG})}}
 // ---- the middle: the gilded railing; the metro on both sides, in the south with the glass box of its lift (the northern one is in abaya-25.js)
 for(const[a,b,c,d]of RAIL)goldFence(kit,at(a,b),at(c,d));
 metroPavilion(place(423.4,-20.5),{l:17.2,w:7.6,g:-1});metroPavilion(place(436,48,90),{l:17.2,w:7.6,g:-1});
 for(const[a,b]of[[443.6,-20.6]]){const q=place(a,b);if(!q)continue;for(const[u,v,l,w]of[[0,1.3,2.6,.08],[0,-1.3,2.6,.08],[1.3,0,.08,2.6],[-1.3,0,.08,2.6]])q.B(M.gl,u,v,1.6,l,2.9,w,[.05,.22,.25]);for(const u of[-1.3,1.3])for(const v of[-1.3,1.3])q.B(M.met,u,v,1.6,.12,3.2,.12,C('#a9abaa'));q.B(M.met,0,0,3.15,3,.16,3,C('#a9abaa'),true);q.post(0,0,1.4)}
 // ---- the frame with plates before the avenue, its feet yellow under blue; masts at the crossing, signs
 roadFrame(kit,at(19.5,6.4),at(19.5,-9.8));framePlate(place(19.5,4.2),'ls');framePlate(place(19.5,.4),'');framePlate(place(19.5,-3.4),'sr');hungSignal(place(19.5,-1.2),6.4,1);
 {const q=place(19.5,-7.2);if(q){q.B(M.met,.46,0,7.55,.07,1.1,2.6,WHITEISH,true);for(const h of[7.85,7.5,7.2])q.B(M.met,.51,0,h,.03,.1,1.9,DARK,true)}}
 crossingArm(place(390.4,-12.6),{side:1,g:1,reach:6.6});crossingArm(place(368.6,22.6),{side:-1,g:-1,reach:6.6});
 roadSign(place(374.2,3.9),{g:1});roadSign(place(374.4,-12.9),{g:1});roadSign(place(386.4,22.8),{g:-1});roadSign(place(240.4,-7.2),{kind:'parking',g:1});roadSign(place(184.2,-14.2),{kind:'parking',g:1});roadSign(place(96.4,32.1),{kind:'parking',g:-1});roadSign(place(65.8,29),{kind:'bus',g:-1});
 turnSign(place(149.2,6.9),{g:1});turnSign(place(139,6.8),{kind:'ahead',g:1});turnSign(place(114.6,10.6),{g:-1});
 // ---- wires of the trolley buses on the posts of both sides
 trolley(kit,SOUTHERN.map(([a,b])=>[...at(a,b),1,-2-b]),N[0],N[1],{arm:4.6,band:.2});trolley(kit,NORTHERN.map(([a,b])=>[...at(a,b),-1,b-16.6]),-N[0],-N[1],{arm:4.6,band:.2});
}
const outerWall=(W,o)=>({...W,B:(m,u,h,d,...r)=>W.B(m,u,h,d+o,...r)});
