// Zone nomad: Karasai batyr street from Isaev west to Aitiev, both sides, 282 m. Outlines, addresses, storeys: OpenStreetMap (November 2026). Nobody has driven along this piece with a camera; looks come from pictures that were
// only looked at: two views from the air of the builder of Status 2.0 (one of April 2026), KartaView drive 6510489 of 28 December 2022 (down Aitiev), a page about the medical centre at 152, the press on the yard of 169 (2024, 2025).
// Kerbs, bays, walks, fences, roofs: Esri World Imagery; its roofs lean .22 m to the west and .36 m to the south of their foot for a metre of height, turned round: foot = roof + (.22, -.36) h.
// a = metres west of the middle of Isaev, c = metres north of the chord between the two crossings: at(a, c). All cars go west in two rows (c = 2.4 to -4.8), buses also east in a lane of their own (to -7.8) that the map draws as lawn.
// On no picture: the south wall of 169 behind its trees (only its balconies from above), the north wall of the red house at Aitiev, the ground floors behind the pink house, the yard round Status 2.0 after the builders left. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {curtain} from './opera-kit.js';
import {five,door,bench,bin,streetLamp,fence,walls,wallText,displayWindow,streetObjects,roadSign,roadPaint,tinFence,lowWall,gatePost,tinGable,panelJoints} from './street-kit.js';
const A=[-3618,1099],U=[-.9950722,.0991531],N=[-.0991531,-.9950722],WEST=276,EAST=96,NORTH=6,SOUTH=186;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p));

// ---------------------------------------------------------------- houses
/** a volume of a house by its four sides; volumes of one house share the floor. A lower one stands .16 m or more out of a higher one */
const vol=one=>(a0,a1,c0,c1,h,lv,k,wall,o)=>({ring:strip(a0,a1,c0,c1).flat(),kind:4,lv,h,k,sd:.5,wall,shape:0,balconies:false,one:'karasai-12 '+one,...o});
/** the same without windows: style 4 puts garage doors on pieces of wall over 5 m, so the sides are cut */
const blind=one=>(a0,a1,c0,c1,h,lv,wall,o)=>{const P=[[a0,c0],[a1,c0],[a1,c1],[a0,c1]],ring=P.flatMap((p,i)=>{const q=P[(i+1)%4],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/4.8);return Array.from({length:n},(_,k)=>at(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n)).flat()});return{ring,kind:4,lv,h,k:4,sd:.5,wall,shape:0,balconies:false,one:'karasai-12 '+one,...o}};
const GONE={gone:true};
export const houses=[
 // 169: five storeys of cream panels, 110 m, a low hipped roof the colour of sand
 [...at(76,23),five('panel',{wall:'#cbc4b5',h:16.9,sd:.86,shape:1,roof:'#a59d91',plinth:'#8b857b'})],
 // Nurmakov 92 behind it and 75 across the crossing: the same years, other panels
 [...at(122,69),five('panel',{wall:'#c3b9a6',sd:.72,shape:0})],
 [...at(165,45),five('panel',{wall:'#d6d2c8',sd:.94,shape:0,plinth:'#77726b',shops:2})],
 // 175, the kindergarten: two storeys of salmon plaster under a red roof
 [...at(217,38),{lv:2,kind:8,k:8,sd:.5,wall:'#d8b39d',h:7.8,shape:1,roof:'#8d3a33',plinth:C('#8f857b')}],
 // the clinic behind the notaries: cream, three storeys, flat
 [...at(250,55),{lv:3,kind:4,k:0,sd:.55,wall:'#dcc897',h:11.6,shape:0,roof:'#8b8880',balconies:false}],
 // the long low hall behind 152/1
 [...at(214,-80),{lv:1,kind:4,k:15,sd:.2,wall:'#b8b3a6',h:5.4,shape:0,roof:'#8f9893'}],
 // built anew below, or pulled down for Status 2.0 and the lot at Isaev
 ...[[266,26],[63,-38],[12,-21],[252,-30],[167,-48],[209,-63],[125,-66],[121,-91],[111,-113]].map(p=>[...at(...p),GONE])];
const TERRA='#a87d6e',BRICK='#7b5445',TAN='#cbb596',PALE='#d5d1c8',BEIGE='#9d8768',SNOW='#dbdbd7',PINK='#c78f85',RED='#a4483a',PEACH='#cda681';
const S2=vol('status'),S2b=blind('status'),M=vol('152'),Mb=blind('152'),K=vol('152/1'),Kb=blind('152/1'),O=vol('146'),Ob=blind('146'),R=vol('red'),Rb=blind('red'),P=vol('pink'),Pb=blind('pink'),Q=vol('134');
export const build=[
 // Status 2.0, Nurmakov 148, ready in the autumn of 2026: a beige slab of ten storeys, white fields of windows on it, a brown foot with shops
 S2b(97,118,-95,-26.5,33,10,BEIGE,{roof:'#4b4d57',far:{k:11,lv:10,h:33,wall:'#cbc5ba'}}),
 ...[[-57.4,-30.2],[-92,-64.8]].flatMap(([c0,c1])=>[S2(116,118.3,c0,c1,32.5,10,0,SNOW),S2(96.7,99,c0,c1,32.5,10,0,SNOW)]),
 S2(103,110.6,-29,-26.2,32.5,10,0,SNOW),S2(103,110.6,-95.3,-92.6,32.5,10,0,SNOW),S2b(96.3,118.7,-95.7,-25.8,4.3,1,'#6f5d4c',{roof:'#5c5046'}),
 // 152, the medical centre: ten storeys of terracotta tiles, the stairs in a tower to the street, red machine rooms; the side to Nurmakov is beige with ribbon windows over brown granite
 M(159.3,175,-70.1,-39,33,10,0,TERRA,{roof:'#4e5059',far:{k:0,lv:10,h:33,wall:TERRA}}),Mb(159.3,166.4,-41,-33.7,32.8,10,TERRA,{roof:'#4e5059'}),Mb(159.8,165.9,-40.4,-34.3,35.6,10,'#7a201b',{roof:'#5f636a'}),
 Mb(164.6,172.8,-60.5,-52.6,35.4,10,'#7a201b',{roof:'#5f636a'}),M(159,161,-69.8,-44.6,32.6,10,12,'#b8ae97',{sd:.3}),Mb(158.75,163,-70.3,-33.4,4.4,1,'#5d4238'),
 // the pink house before it: two storeys, a low wing to the crossing, a shed between it and the tower
 P(176,191,-38,-19.2,7.2,2,8,PINK,{kind:1,sd:.4,roof:'#b6b0a3'}),P(169.4,176.4,-29.4,-19.9,4.3,1,8,PINK,{kind:1,sd:.6,roof:'#a9adb0'}),Pb(160.4,176.2,-32.9,-29.2,3.3,1,'#8f8e8a',{roof:'#a4aaae'}),
 // 152/1, the business centre round the yard: brown tiles for five storeys, white over them, sand-coloured under the roof; the west block is a storey higher
 K(181.4,236.2,-70.8,-55,29.8,9,0,TAN,{roof:'#565a60',far:{k:0,lv:9,h:29.8,wall:'#b39a88'}}),K(181.2,236.3,-71,-54.8,26.6,8,0,PALE),K(181,236.4,-71.2,-54.6,17,5,0,BRICK,{entrances:[at(191.4,-54.6),at(217,-54.6)]}),Kb(195,221,-69.4,-62,32.6,9,'#c9ccce',{roof:'#aeb6ba'}),
 K(236.4,270.8,-71.4,-53.6,33,10,0,TAN,{roof:'#565a60',far:{k:0,lv:10,h:33,wall:'#b39a88'}}),K(236.4,271,-71.6,-53.4,29.8,9,0,PALE),K(236.4,271.2,-71.8,-53.2,17,5,0,BRICK,{entrances:[at(254,-53.2)]}),
 K(259,270.8,-92,-71,33,10,0,TAN,{roof:'#7f939c'}),K(258.8,271,-92.2,-71,29.8,9,0,PALE),
 // the red house at Aitiev over a foot of grey stone, its lower part towards the yard
 R(244.4,273.6,-48,-17.8,8.6,2,8,RED,{kind:1,sd:.5,roof:'#7e8b8d'}),Rb(237,244.8,-36.1,-18.2,4.8,1,'#a9553f',{roof:'#9a9d96'}),
 // 146: four storeys, white, the middle steps forward with bevelled corners; made of plain walls, the windows are drawn
 {...Ob(55.6,69.2,-43.8,-30.2,14.6,4,'#dad6cb',{roof:'#b5b0a3'})},{...Ob(57.8,67,-31,-28,14.4,4,'#dad6cb',{roof:'#b5b0a3'})},Ob(50.6,74.2,-43.6,-31.4,11.4,3,'#d2cdc1',{roof:'#c4beb0'}),O(50.4,74.4,-44.4,-42.8,11.2,3,12,'#d6d2c7',{sd:.4}),
 // 134, the chamber of notaries: peach plaster; its green roof, the porch and the round bay are drawn over these
 Q(258.5,273.3,20.6,34.8,4.9,1,8,PEACH,{sd:.45,roof:'#3f6654'}),Q(267.4,273.5,15.8,21.4,4.5,1,8,PEACH,{sd:.5,shape:1,roof:'#41695a'})];
export const fronts=[door(at(184,-19.2),2),door(at(172.6,-19.9),0),door(at(266,-17.8),2),door(at(118.7,-36.6),0),door(at(118.7,-50.8),69),door(at(118.7,-71.4),4),door(at(118.7,-85.6),30),door(at(158.75,-48),34),door(at(159.7,24),0),door(at(159.7,49),13)];

// ---------------------------------------------------------------- the ground
/** north: bays for parked cars behind the lanes, as far as the corners; south: the bus lane; the row of cars before the medical centre on Nurmakov */
export const wide=[
 line([19.4,1],[131,1],[131,2.6],[128.6,2.6],[126,4.9],[22.4,4.9],[19.4,2.2]),line([156,1],[179,1],[179,2.6],[177.6,4.9],[158.6,4.9],[156,2.7]),line([185,1],[273,1],[273,2.6],[270.4,4.9],[186.6,4.9],[185,2.6]),
 line([8,-4],[133,-4],[141,-4],[141,-14.6],[139.2,-14.6],[137.6,-10.6],[135,-8.4],[132,-7.8],[16,-7.8],[10,-7.4],[7,-6.2]),line([145,-3.9],[277.8,-3.9],[277.8,-12],[276.4,-9.6],[274.4,-8.2],[271,-7.8],[155,-7.8],[151,-8.4],[148.6,-10.6],[147,-14.6],[145,-14.6]),
 line([145,-19],[147.4,-19],[153.6,-21.4],[153.6,-60],[147.4,-62.6],[145,-62.6])];
const pave=(...p)=>[2,strip(...p),null,true],soil=(...p)=>[0,strip(...p),null,true];
/** the ditch between the bays and the walk, whole between two ways over it */
const DITCH=[[25,63],[65.4,124],[160,177],[188,211],[222.4,269]];
export const inlay=[
 // north: soil with the ditch in it, then the walk of the map; paving where people wait and turn
 soil(9.6,21,1.6,6.9),soil(176.8,179.4,2.7,6.9),soil(184.2,186,2.7,6.9),soil(271.6,277.2,2.7,8),pave(271.6,277.2,8,12.4),soil(19.6,127,4.9,6.9),soil(157.4,178.4,4.9,6.9),soil(185.8,212,4.9,6.9),soil(221.4,271.6,4.9,6.9),...DITCH.map(([a,b])=>[3,strip(a,b,5.65,6.35),null,true]),
 pave(63,65.4,4.9,6.9),pave(212,221.4,4.9,8.4),pave(127,134.6,2.75,9.6),pave(19.6,127,6.9,9.2),pave(157.4,178.4,6.9,10.2),pave(185.8,271.6,6.9,11),pave(22.8,29.6,9.2,16.9),
 // south: one lawn with old trees between the bus lane and the walk instead of the ditch and the second walk of the map
 [0,line([5.4,-5.4],[9.2,-5.4],[9.2,-12.75],[2.2,-12.75],[3.4,-9]),null,true],[2,strip(4,38.6,-19.4,-15.1),[138,120,96,255],true],soil(9,22.2,-12.75,-7.8),soil(25.8,65,-12.75,-7.8),soil(69,82.2,-12.75,-7.8),soil(86.8,130.6,-12.75,-7.8),soil(157,201.2,-12.75,-7.8),soil(206,229.4,-12.75,-7.8),soil(234.2,273,-12.75,-7.8),
 [1,strip(22.6,25.4,-15.4,-7.6),null,true],[1,strip(65.3,68.7,-19,-7.6),null,true],[1,strip(47.4,77,-27.6,-18.6),null,true],
 // before the shops of Status 2.0, before the pink house, along the medical centre, before 146; the yard of 152/1 is of reddish slabs
 pave(118.9,122.6,-95,-25.6),pave(96.4,122.6,-25.7,-22.4),pave(108,111,-22.4,-15.25),pave(158.6,191,-19.1,-14.6),pave(158.6,169.4,-29.2,-19.1),pave(191,201,-38,-14.6),pave(153.8,158.6,-66,-14.6),pave(57,68,-28,-27.4),pave(264,268,-17.7,-14.8),
 [2,line([211,-21.4],[225,-21.4],[228.4,-24.6],[225.4,-28.4],[210.6,-28.4],[207.8,-24.6]),[142,112,102,255],true]];
export const clear=[strip(9,276,-1,15.9),strip(8,276.4,-17.6,-3),strip(3.4,49,-28.6,-12),strip(45,82,-50,-14),strip(94,135,-100,-14),strip(145.6,158,-64,-17),strip(159,204,-39,-14),strip(204,231,-53,-28.6),strip(257,276,13,40),strip(186,246,15,22.4),strip(236,272,-93,-52)];

// ---------------------------------------------------------------- what stands on it
/** elms, oaks and maples; no two steps and no two heights alike. Crowns from the satellite and the two views from the air */
const TREES=[
 // north: some between the bay and the ditch, more between the walk and the house
 [21.2,5.6,9,'elm'],[34.6,5.2,11.5,'elm'],[52.8,5.2,8.5,'elm'],[79.8,5.3,12.5,'street'],[93.2,5.2,9.5,'elm'],[107.4,5.3,11,'elm'],[125.2,6,10,'elm'],
 [12.6,11.2,14,'street'],[14.6,20.4,11,'elm'],[17.8,12.8,12.5,'elm'],[33.2,11.6,12.8,'elm'],[37.8,13,10.5,'elm'],[44.3,11.2,14.2,'street'],[49.4,12.6,9.6,'birch'],[56.8,11.4,13.4,'elm'],[60.9,13.2,11,'elm'],[69.6,11.3,12.2,'elm'],[74.8,12.8,14.6,'street'],[84.7,11.2,10.8,'elm'],
 [89.3,12.9,13.2,'elm'],[97.8,11.6,11.6,'oak'],[103.1,13.1,9.2,'birch'],[111.6,11.3,14,'street'],[116.2,12.7,12,'elm'],[123.4,11.4,10.2,'elm'],[132.8,13.6,13.6,'elm'],[134,21.6,11.4,'elm'],[133.2,30.4,13,'elm'],
 [159.6,12.4,10.8,'elm'],[166.8,12.2,8.6,'elm'],[173.8,12.9,12.6,'elm'],[176.4,20.4,14,'street'],[175.2,29,11.2,'elm'],[186.4,13.8,13.4,'elm'],[188,24.6,12,'elm'],
 [196.8,5.2,10.6,'elm'],[231.2,5.3,12.4,'elm'],[247.4,5.2,9.4,'elm'],[197.4,16.4,12.2,'elm'],[203.8,19.6,10.2,'elm'],[211.6,17.2,13.6,'elm'],[218.9,20.8,9,'birch'],[226.4,17,11.8,'elm'],[233.2,19.4,14.2,'street'],[239.4,16.4,10.6,'elm'],[246.6,18.4,12.6,'elm'],[253.2,17.4,8.8,'elm'],
 // two blue spruces at the fence of the notaries
 [275,28.4,12.5,3],[274.9,33.8,10.6,3],
 // south: a few by the lot, a leaning row before 146, a dense group before Status 2.0
 [11.8,-10.4,14.6,'street'],[17.4,-11.4,11.2,'elm'],[20.4,-9.4,12.6,'elm'],[29.4,-11,10.4,'elm'],[37.6,-9.8,13.8,'elm'],[43.2,-11.2,12,'elm'],[48.8,-9.6,15,'street'],[55.7,-10.8,10.8,'elm'],[61.4,-9.5,13,'elm'],[72.6,-10.6,14.4,'elm'],[78.8,-9.7,11.6,'elm'],
 [92.4,-12.1,12.8,'elm'],[93.4,-9.8,15.6,'street'],[98.8,-11.3,13.4,'elm'],[103.2,-9.5,11,'elm'],[107.3,-17.8,12.2,'elm'],[112.6,-10.7,16.2,'street'],[117.7,-9.6,13.2,'elm'],[121.4,-11.6,14.8,'elm'],[127.6,-9.9,12.4,'elm'],[115.4,-18.4,10.4,'elm'],[125.6,-19.4,13.4,'elm'],[131.4,-24.8,11.8,'elm'],[132.6,-37,9.8,'elm'],[131.8,-51.6,12.6,'elm'],[132.4,-73,10.2,'elm'],
 [101.4,-19.6,3.4,3],[96.8,-19.2,2.2,4],[25.6,-20.4,9.4,'elm'],[34.8,-23.4,11.6,'elm'],
 [161.8,-10.6,8.4,'elm'],[184.6,-10.4,10.8,'elm'],[193.4,-11.2,9,'elm'],[207.4,-10.2,11.8,'elm'],[226.6,-10.9,7.8,'elm'],[236.6,-10,14.2,'street'],[242.2,-11.3,12.4,'elm'],[247.6,-9.8,13.2,'elm'],[262.8,-10.7,9.2,'elm'],
 // the lawns of the yard of 152/1
 [207.6,-20.6,3.2,3],[208.8,-26.6,2.6,4],[227.8,-21,3.6,3],[227.6,-26.8,2.4,4]];
/** firs that hide 146 from the street: tight, of different height, open at the gate */
const FIRS=[43.2,45.1,47.6,49.4,51.9,54,55.8,58.4,60.3,62.4,71.6,73.4,75.9,77.8].map((a,i)=>[a,-17.3-.5*Math.sin(a*2.1),+(4.6+1.5*Math.sin(a*1.7)+i%3*.5).toFixed(1),3]).concat([-20.6,-23.2,-27,-29.1,-32.8,-35.4,-38.7,-41,-45].map((c,i)=>[79+.3*Math.sin(c),c,+(5.2+1.4*Math.sin(c*1.3)+i%2*.7).toFixed(1),3]));
export const trees=[...TREES,...FIRS].map(([a,c,...o])=>[...at(a,c),...o]);
/** nothing by the rule for yards between the houses and the road: all that is seen there is written above */
export const noTrees=[0,27,54,81,108,155,182,209,236].map(a=>{const P=strip(a,a+27,-19,15.6),x=P.map(p=>p[0]),z=P.map(p=>p[1]);return[Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]});
export const lamps=[[31.4,1.48],[66.8,1.48],[99.8,1.48],[128.4,1.48],[167.4,1.47],[199.4,1.47],[237.6,1.47],[272.4,1.47]].map(([a,g])=>streetLamp(at(a,5.3),g)).concat([streetLamp(at(53,-8.5),4.62)]);
export const things=[bin(at(222.4,8),SOUTH),bin(at(126,-13.4),NORTH),bench(at(108.6,-21),NORTH),bench(at(268.6,-12.1),SOUTH),bin(at(270.6,-12.3),SOUTH),bench(at(212.4,-18.9),SOUTH),bench(at(222,-18.9),SOUTH),bin(at(187.6,-17.2),NORTH)];
/** the shelter stands behind the bay, not in it */
export const moveStops=[[...at(216.3,4.4),...at(216.3,6.6)]];
const FENCE=[247.2,274.1,13.8];
export const fences=[
 // the notaries: solid here, the picture is made in draw(); hedges at the corner and along the foot of 152/1
 fence(line([FENCE[0],FENCE[2]],[FENCE[1],FENCE[2]]),5,2),fence(line([FENCE[1],FENCE[2]],[FENCE[1],26.4]),5,2),fence(line([261.4,12.7],[273.4,12.7]),2,1),
 fence(line([194.4,-53.4],[212.6,-53.4]),2,.8),fence(line([221.4,-53.4],[235,-53.4]),2,.8),
 // the terraces of the pink house, open to the yard on one side
 fence(line([191.4,-15.7],[200.8,-15.7]),5,1),fence(line([200.8,-15.7],[200.8,-21.8]),5,1),fence(line([200.8,-23.2],[200.8,-36.8]),5,1),fence(line([191.4,-36.8],[200.8,-36.8]),5,1)];
/** a parked car: turned by g degrees from the direction north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 ...[24.8,30.6,36.4,42.9,48.3,56.1,61.4,69.7,76.2,86,91.6,99.3,105.2,110.8,161.6,167.2,174.6,190.3,196.6,202.6,226.4,233.6,239.6,246.8,255.4,260.9,267.2].map((a,i)=>car(a,3.62+.12*Math.sin(a*2.3),90+1.6*Math.sin(a))),
 ...[-23.4,-26,-28.7,-34,-36.6,-39.4,-44.6,-47.2,-52.6,-55.2].map((c,i)=>car(151,c,(i%4===1?-90:90)+3*Math.sin(c))),...[51.4,54.2,72].map((a,i)=>car(a,-22.4,[2,181,-1][i]))];
const {line:paint,letter,patch,crack}=roadPaint(at),long=(a0,a1,c,step=24)=>{const o=[];for(let a=a0;a<a1;a+=step)o.push(paint([a,c],[Math.min(a1,a+step),c],.14));return o},dashes=(a0,a1,c,on=1,off=1)=>{const o=[];for(let a=a0;a<a1-.3;a+=on+off)o.push(paint([a,c],[Math.min(a1,a+on),c],.14));return o};
export const marks=[...[[27,-2.4,5.4,1.8,.32],[58,.6,3.2,1.4,.36],[74,-6.2,4.4,1.9,.3],[113,-3.4,6.2,1.2,.36],[171,-6.4,3.6,1.6,.34],[196,-1.6,4.8,2,.3],[224,.4,2.8,1.3,.38],[258,-5.9,5.2,1.7,.32]].flatMap(p=>patch(...p)),
 ...[[[41,1.8],[41.6,-1.4],[41,-4.6]],[[95,-5.4],[99.4,-5.9],[104.6,-5.5]],[[208,2],[208.7,-1.2],[207.9,-4.4]],[[249,-1],[252.6,-1.5],[257,-.9]]].flatMap(crack),
 // the line of the bus lane, broken where one drives across it, its letters read by who comes from the west
 ...long(14,20,-4.9),...long(28,62,-4.9),...long(72,80,-4.9),...long(90,130,-4.9),...long(156,199,-4.9),...long(208,227,-4.9),...long(237,275,-4.9),...[[20,28],[62,72],[80,90],[199,208],[227,237]].flatMap(([a,b])=>dashes(a,b,-4.9)),...[40,118,190,254].flatMap(a=>letter(a,-6.4,1)),
 // the crossing over Aitiev at the north walk
 ...[278.7,279.9,281.1,282.3,283.5,284.7].map(a=>paint([a,8.2],[a,12],.5))];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={h169:on([76,23],[130.9,17],[21.4,17.1]),
 sw0:on([117.5,-44],[118.3,-30.2],[118.3,-57.4]),sw1:on([117.5,-78],[118.3,-64.8],[118.3,-92]),se0:on([97.5,-44],[96.7,-57.4],[96.7,-30.2]),sn:on([106,-27],[103,-26.2],[110.6,-26.2]),foot:on([118.5,-60],[118.7,-25.8],[118.7,-95.7]),footN:on([106,-26],[96.3,-25.8],[118.7,-25.8]),
 tower:on([162,-34],[159.3,-33.7],[166.4,-33.7]),side:on([159.5,-56],[159,-69.8],[159,-44.6]),
 pink:on([183,-28],[176,-19.2],[191,-19.2]),
 yard:on([200,-55.5],[181,-54.6],[236.4,-54.6]),yardW:on([250,-55.5],[236.4,-53.2],[271.2,-53.2]),
 red:on([260,-30],[244.4,-17.8],[273.6,-17.8]),redW:on([260,-30],[273.6,-17.8],[273.6,-48]),
 mid:on([62,-29],[57.8,-28],[67,-28]),west:on([73.8,-38],[74.2,-31.4],[74.2,-43.6]),wingE:on([53,-35],[50.6,-31.4],[55.6,-31.4]),wingW:on([72,-35],[69.2,-31.4],[74.2,-31.4]),
 not:on([265,28],[273.3,20.6],[258.5,20.6])};
const IRON=[.05,.05,.055],GLASS=[.065,.08,.1],BLUE=[.04,.12,.24],WHITE=[.66,.66,.63],GREEN=C('#3f6654'),STONE=C('#8d8b84'),PEACHY=C(PEACH),BROWN=C('#5c4034'),ROSE=C(PINK),PALE_LINE=C('#bfb8aa');
/** a window that stands on a wall without its own: a frame, dark glass, n posts between the panes */
const pane=({S},W,u,h,w,hh,n=2,c=GLASS,f=WHITE)=>{W.B(S.trim,u,h,.04,w+.18,hh+.18,.1,f);W.B(S.gl,u,h,.075,w,hh,.06,c);for(let i=1;i<n;i++)W.B(S.trim,u-w/2+i*w/n,h,.1,.07,hh,.05,f)};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 169: joints between the panels, mended by hand
 {const W=wall('h169');if(W)panelJoints(kit,W,5,16.9,C('#8f887b'),.55,12)}
 // ---- Status 2.0: ledges for the air conditioners under the windows and a bronze cheek beside each, the storeys one above the other as the shader has them
 for(const[k,ledge]of[['sw0',1],['sw1',1],['sn',1],['se0',0]]){const W=wall(k);if(!W)continue;const n=Math.max(1,Math.floor((W.L-.9)/3.1)),d=(W.L-.9)/n,BR=C('#8a6f4c'),nn=[W.nx,0,W.nz];
  for(let l=1;l<10;l++)for(let i=0;i<n;i++){const u=.45+(i+.5)*d,y=.7+l*3.2;S.trim.quad(W.at(u+.98,y+.85,.03),W.at(u+1.3,y+.85,.03),W.at(u+1.3,y+2.5,.03),W.at(u+.98,y+2.5,.03),nn,null,BR);if(ledge&&(i+l)%2)W.B(S.trim,u,y+.52,.26,1.7,.3,.5,WHITE)}
  for(const u of[.12,W.L-.12])W.B(S.trim,u,18.4,.06,.3,28,.16,WHITE)}
 {const W=wall('foot');if(W){W.B(S.trim,W.L/2,4.45,1,W.L+.4,.42,2.1,C('#57483b'));for(let i=0;i<11;i++){const u=3.2+i*6.35;if([10.8,25,45.6,59.8].some(v=>Math.abs(v-u)<3.6))continue;displayWindow(kit,W,u,3.6,{trade:['office','showcase','salon'][i%3],frame:C('#3c3630')})}}}
 {const W=wall('footN');if(W){W.B(S.trim,W.L/2,4.45,.5,W.L+.4,.42,1.1,C('#57483b'));for(const u of[4.6,11.2,17.8])displayWindow(kit,W,u,3.4,{trade:u>11&&u<12?'showcase':'office',frame:C('#3c3630')})}}
 // ---- 152: one wide window to a storey in the stair tower, small ones beside it; the side to Nurmakov with its glass, letters and gold ornament
 {const W=wall('tower');if(W)for(let l=1;l<10;l++)pane(kit,W,3.6,.7+l*3.2+1.55,3.9,1.35,4,[.05,.1,.12])}
 {const W=wall('side');if(W){curtain(kit,W,11,22.4,6.6,14,5,4,[.045,.13,.21],C('#5a4a42'),C('#6b4d42'));wallText(kit,W,'МЕДИЦИНА ОРТАЛЫҒЫ',12.6,13.55,1.1,C('#a3212a'),{offset:.16});
  W.B(S.trim,W.L-1.3,18.6,.06,2.5,27.4,.16,C('#4b2f22'));for(let i=0;i<13;i++){const h=6.2+i*2.05;for(const s of[-1,1]){const u=W.L-1.3+s*.6,p=(x,y)=>W.at(u+x,h+y,.16);S.trim.quad(p(0,-.48),p(.48,0),p(0,.48),p(-.48,0),[W.nx,0,W.nz],null,C('#a8843f'));S.trim.quad(...[[0,-.2],[.2,0],[0,.2],[-.2,0]].map(([x,y])=>W.at(u+x,h+y,.175)),[W.nx,0,W.nz],null,C('#4b2f22'))}}
  W.B(S.trim,21.8,4.1,1.1,6,.75,2.2,C('#6b1f22'))}}
 // ---- the pink house: a band under the roof, a glass lantern on it, awnings striped red and white over two terraces
 {const W=wall('pink');if(W){W.B(S.trim,W.L/2,7.05,.1,W.L+.2,.34,.3,WHITE);W.B(S.trim,W.L/2,.35,.05,W.L,.9,.12,STONE);displayWindow(kit,W,3.4,2.8,{trade:'food'});displayWindow(kit,W,12.4,2.6,{trade:'food'});
  const c=[7.5,-9],p=(u,o,h)=>W.at(c[0]+u,h,c[1]+o),r=2.7,h0=7.25,h1=9.2;for(const[a,b]of[[[-r,r],[r,r]],[[r,r],[r,-r]],[[r,-r],[-r,-r]],[[-r,-r],[-r,r]]]){const mx=(a[0]+b[0])/2/r,mo=(a[1]+b[1])/2/r,q=.81;S.met.quad(p(...a,h0),p(...b,h0),p(0,0,h1),p(0,0,h1),[(W.nz*mx+W.nx*mo)*.59,q,(-W.nx*mx+W.nz*mo)*.59],null,mo>0?[.07,.08,.09]:[.05,.06,.07])}}}
 for(const[c0,c1]of[[-21.8,-15.7],[-36.8,-23.2]]){const n=Math.round((c1-c0)/2.1),d=(c1-c0)/n,cm=(c0+c1)/2;
  for(let i=0;i<n;i++){const q=place(196.1,c0+(i+.5)*d);if(!q)continue;const top=i%2?C('#8e2a2a'):[.6,.59,.56];q.Q(S.met,[[-4.9,-d/2,3.5],[4.9,-d/2,2.95],[4.9,d/2,2.95],[-4.9,d/2,3.5]],[.06,0,1],top);q.Q(S.met,[[-4.9,-d/2,3.44],[4.9,-d/2,2.89],[4.9,d/2,2.89],[-4.9,d/2,3.44]],[0,0,-1],top.map(v=>v*.6));q.B(S.met,4.92,0,2.82,.05,.36,d,top,true)}
  for(const c of[c0+.1,cm,c1-.1]){const q=place(200.8,c);if(q){q.rod(S.met,[0,0,-.1],[0,0,2.95],.05,IRON);q.post(0,0,.08)}}
  const q=place(200.8,cm);if(q)q.B(S.trim,0,0,.42,.2,1.04,c1-c0,ROSE.map(v=>v*.86),false);const e=place(196.1,c1>-20?c1:c0);if(e){e.B(S.trim,0,0,.42,9.4,1.04,.2,ROSE.map(v=>v*.86),false);for(const u of[-4.6,0,4.6])e.rod(S.met,[u,0,.8],[u,0,3.2],.045,IRON);e.B(S.met,0,0,3.05,9.6,.22,.08,C('#8e2a2a'))}}
 // ---- 152/1: the line of ornament under the top storey, roofs over the two doors
 for(const[k,h]of[['yard',26.9],['yardW',30.1]]){const W=wall(k);if(!W)continue;W.B(S.trim,W.L/2,h,-.2,W.L,.42,.5,C('#94604c'));W.B(S.trim,W.L/2,17.05,.02,W.L+.1,.16,.3,PALE_LINE)}
 {const W=wall('yard');if(W)for(const[u,w,c]of[[10.4,11,[.62,.62,.6]],[36,8,C('#c9b184')]]){W.B(S.trim,u,3.5,1.3,w,.42,2.6,c);for(const s of[-1,1])W.B(S.trim,u+s*(w/2-.4),1.6,2.3,.28,3.6,.28,c.map(v=>v*.8));for(const s of[-1,1])displayWindow(kit,W,u+s*3,2.2,{trade:'office'})}}
 // ---- the red house: a foot of grey stone as high as a man, a cornice; tall blue windows in heavy frames over it to Aitiev
 for(const k of['red','redW']){const W=wall(k);if(!W)continue;W.B(S.trim,W.L/2,k==='red'?.55:.85,.06,W.L+.14,k==='red'?1.3:2.1,.16,STONE);W.B(S.trim,W.L/2,8.45,.14,W.L+.3,.3,.4,C('#7b352b'));
  if(k==='redW')for(const u of[7.6,8.9,10.2])pane(kit,W,u,3.4,.6,.7,1);else{W.B(S.met,6.4,5.6,.3,.9,.6,.4,[.55,.55,.52])}}
 // ---- 146: wide bands of glass between white floors in the middle, blue glass at its corners, few windows in the wings, a dark way in under it
 {const W=wall('mid');if(W){for(let l=1;l<4;l++)pane(kit,W,W.L/2,.9+l*3.4+1.4,6,l===2?2.1:1.7,6,[.06,.055,.05],C('#8b857a'));for(const u of[.75,W.L-.75])W.B(S.gl,u,7.6,.06,1.1,12,.1,BLUE);W.B(S.trim,W.L/2,1.75,.02,6,2.9,.08,IRON);W.B(S.gl,W.L/2,1.55,.08,2.4,2.4,.06,GLASS);W.B(S.trim,W.L/2,3.6,1.2,7,.3,2.4,WHITE);for(const s of[-1,1])W.B(S.trim,W.L/2+s*3.2,1.7,2.2,.26,3.6,.26,WHITE);W.B(S.trim,W.L/2,14.45,.08,W.L+.2,.3,.3,WHITE)}}
 for(const k of['wingE','wingW']){const W=wall(k);if(W)for(let l=0;l<3;l++)pane(kit,W,W.L/2,.7+l*3.45+1.6,1.3,1.6,2)}
 {const W=wall('west');if(W)for(let l=0;l<3;l++)for(const u of l===1?[2.2,8.4]:[2.2])pane(kit,W,u,.7+l*3.45+1.6,1.1,1.7,2)}
 // ---- 134: the big green roof with its gable to the street, a porch with a white balustrade, brown pillars between grey sheets
 {const W=wall('not');if(W)tinGable(kit,W,{depth:14.2,eave:4.7,top:9.3,over:.6,color:GREEN,face:PEACHY,rim:C('#c9c6bc')})}
 {const q=place(262.8,18.4);if(q){q.B(S.trim,0,0,.16,8.6,.8,4.4,C('#a99d8c'),false);for(const u of[-4,0,4])q.B(S.trim,u,-2,2,.36,3.4,.36,PEACHY);q.Q(S.met,[[-4.7,-2.7,3.6],[4.7,-2.7,3.6],[4.7,2.3,4.75],[-4.7,2.3,4.75]],[0,-.22,1],GREEN);q.B(S.trim,0,-2.6,3.5,9.4,.24,.14,WHITE);q.Q(S.trim,[[-4.7,-2.7,3.55],[4.7,-2.7,3.55],[4.7,2.3,4.7],[-4.7,2.3,4.7]],[0,0,-1],PEACHY.map(v=>v*.6));
  q.B(S.trim,0,-2.05,1.42,8.6,.12,.24,WHITE);for(let u=-3.8;u<4;u+=.42)if(Math.abs(u)>.3)q.B(S.trim,u,-2.05,.96,.13,.82,.13,WHITE,false)}}
 {const G=C('#9aa5ab'),q0=place,side=streetObjects(kit,(t,c)=>at(FENCE[1]-c,FENCE[2]+t),N);tinFence(q0,FENCE[0],FENCE[1],FENCE[2],{h:1.85,color:G,side:1,seed:5});tinFence(side,0,12.6,0,{h:1.85,color:G,side:-1,seed:8});
  for(const a of[247.2,251.8,256.3,260.9,265.5,270,274.1])gatePost(place(a,FENCE[2]),BROWN,.5,2.2);for(const t of[4.3,8.5,12.6])gatePost(side(t,0),BROWN,.5,2.2)}
 // ---- the walls round the lawns of the yard, a grey cabinet at the drive of Status 2.0
 for(const[a,b]of[[205.4,211],[225,230.6]]){lowWall(place,a,b,-18.6,{h:.5,w:.3});lowWall(place,a,b,-28.4,{h:.5,w:.3})}
 {const q=place(88.4,-10.1);if(q){q.B(S.met,0,0,1.05,1.9,2.3,1.4,C('#9a9d9c'),false);q.B(S.met,0,0,2.26,2.05,.12,1.55,C('#6f7271'));for(const u of[-.45,.45])q.B(S.met,u,.72,1.05,.82,1.8,.03,C('#868a89'));q.post(-.4,0,.8);q.post(.4,0,.8)}}
 // ---- signs: give way and the arrows of the two directions at Aitiev, parking at the bays, the crossings
 {const q=place(274.6,-11.6,90);if(q){const g=-1,f=(P,k,c)=>q.Q(S.met,P.map(([a,h])=>[g*(.05+k),-a*g,h]),[g,0],c),RD=[.42,.02,.02],BL=C('#1553a8');q.rod(S.met,[0,0,-.2],[0,0,3.35],.04,[.45,.46,.46]);q.post(0,0,.1);q.B(S.met,0,.95,2.95,.05,.75,1.05,BL,true);
  f([[-.86,3.3],[-.43,2.55],[-.43,2.55],[0,3.3]],0,RD);f([[-.7,3.21],[-.43,2.73],[-.43,2.73],[-.16,3.21]],.02,WHITE);
  for(const[h,s]of[[3.13,-1],[2.76,1]]){const m=.95;f([[m-.3,h-.035],[m+.3,h-.035],[m+.3,h+.035],[m-.3,h+.035]],.02,WHITE);f([[m+s*.42,h],[m+s*.22,h-.12*s],[m+s*.22,h-.12*s],[m+s*.22,h+.12*s]],.02,WHITE)}}}
 for(const a of[23.4,160.4,224.2])roadSign(place(a,5.2),{kind:'parking',h:2.7});roadSign(place(132.4,3.7),{h:2.6,g:-1});roadSign(place(154,3.8),{h:2.6,g:1});roadSign(place(213.4,5.4),{kind:'bus',h:2.7});
}
