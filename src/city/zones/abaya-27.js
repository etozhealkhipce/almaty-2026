// Zone mikro: Abai avenue from the crossing with Sain (under it the cutting) west to the first drive of Zhetysu 2, 357 m, both sides. Outlines and addresses: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drives 5948905 (21 August 2022) and 7627673 (3 August 2023), both along the northern half, 5948889 (2022, under the crossing); the offers of 102D for rent (2026); the satellite picture of Esri for roofs, car parks, kerbs and lamps.
// Written by a = metres west of the crossing along the chord of the piece and b = metres north of it: at(a, b). The road bends: its middle goes from b = 0 at the crossing to b = -29 at a = 220 and stays there.
// The map differs from every picture in three things: a strip of lawn between the halves (there is only paint), a canal eight metres wide on the northern side (a shed and a wall stand on it), a walk along the southern kerb (it lies behind the lawn).
// On no picture from the ground: the sides and yards of all houses but 102D, 100B, the filling station at 100B from near, the five storeys behind the trees of Zhetysu 2 below the roof. They are kept plain. No marks of firms, the painting on the long wall is only its colours.
import {C,r2,PALE,DARK} from './republic-parts.js';import {trolley} from './opera-kit.js';import {bays} from '../series.js';
import {O as COTTAGE} from './kit.js';import {lamps as NEXT} from './abaya-28.js';
import {five,fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,shopSigns,wallText,streetObjects,roadPaint,roadSign,streetLamp,laneMast,signalPost,fuelCanopy,priceStele,pipeRail,turned,noStopSign,prioritySign} from './street-kit.js';
const O=[-8227,4278],LEN=Math.hypot(334,126),U=[-334/LEN,126/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,b0,b1)=>line([a0,b0],[a1,b0],[a1,b1],[a0,b1]);
const HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360,WEST=HEAD(1,0),EAST=HEAD(-1,0),NORTH=HEAD(0,1),SOUTH=HEAD(0,-1);
/** b of a line along the street, given by a few of its points */
const along=P=>a=>{let i=0;while(i+2<P.length&&P[i+1][0]<a)i++;const[p,q]=[P[i],P[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const NK=along([[120,-8.7],[140,-12],[160,-14.7],[180,-17.2],[200,-18.4],[220,-19.4],[240,-19.7],[280,-19],[300,-18.4],[320,-17.6],[340,-16.8],[360,-15.9]]),
 SK=along([[120,-31.4],[140,-33.3],[160,-36],[172,-37.8],[186,-39.7],[204,-41.2],[240,-41.8],[300,-41.9],[340,-41.8],[350,-41.4],[357,-38.2]]),
 MID=along([[66,-10],[80,-12],[100,-16.3],[120,-19.8],[140,-22.7],[160,-25.2],[180,-27.6],[200,-28.9],[220,-30],[240,-29.8],[260,-29.5],[280,-29],[300,-28.7],[328,-27.6],[345,-27],[357,-26.6]]);
/** a ribbon between two such lines */
const band=(a0,a1,lo,hi,s=12)=>{const n=Math.max(1,Math.round((a1-a0)/s)),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return line(...A.map(a=>[a,lo(a)]),...A.reverse().map(a=>[a,hi(a)]))};
const lvl=b=>()=>b;

// ---------------------------------------------------------------- houses
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:1,lv:1,shape:0,...o}),flat5=(wall,sd,o)=>five('panel',{wall,sd,shape:0,roof:'#7c7f7d',plinth:'#77716a',...o});
const RED='#a4503f';
export const houses=[
 // the filling station at the corner: its canopy is drawn whole below; the shop behind the pumps; the long low house of shops, dark since 2023
 [...at(153,11),{gone:true,pass:true}],
 [...at(157,24),{lv:1,kind:1,k:3,sd:.4,wall:'#d5d6d2',h:3.9,shape:0,roof:'#8d9496'}],
 [...at(183,-1),{lv:1,kind:1,k:15,sd:.2,wall:'#3b3c3e',h:5.3,shape:0,roof:'#84959b'}],
 // the office of five storeys behind the trees: a pale grid over dark windows, a grey-blue roof
 [...at(305,33),{lv:5,kind:4,k:4,sd:.35,wall:'#a89c8c',h:17,shape:1,roof:'#6f848c',plinth:C('#6e675e'),entrances:[at(305.6,18.24)]}],
 // the panel blocks of Zhetysu 2 behind it, flat roofs all
 [...at(309,69),flat5('#c6c1b4',.8)],[...at(268,56),flat5('#bdb6a7',.6)],[...at(266,92),flat5('#c2bbab',.7)],[...at(227,111),flat5('#b8b2a4',.5)],[...at(173,114),flat5('#c4beb0',.4)],
 // south: the banqueting hall 102/1, the business centre 102D, 100B, the offices 100/5
 [...at(151,-102),{lv:2,kind:4,k:12,sd:.4,wall:'#c4b08e',h:8.6,shape:2,roof:'#8f979a',plinth:C('#83786a'),entrances:[at(149.6,-87.38)]}],
 [...at(204,-92),{lv:3,kind:4,k:15,sd:.2,wall:'#b9bab6',h:12.2,shape:0,roof:'#8fa0a6',plinth:C('#4a4b4e'),entrances:[at(203.8,-76.04)]}],
 [...at(264,-107),{lv:2,kind:4,k:4,sd:.4,wall:'#b7a58c',h:7.6,shape:0,roof:'#a9adab'}],
 [...at(318,-87),{lv:6,kind:4,k:7,sd:.3,wall:'#a4907c',h:21.6,shape:0,roof:'#a3aaa8',plinth:C('#6b5d50'),entrances:[at(321,-77.94)]}],
 [...at(269,-90),{lv:1,kind:1,k:3,sd:.4,wall:'#d3d6cf',h:4.1,shape:0,roof:'#8d9493'}],[...at(269,-75),{gone:true,pass:true}],
 // the red roofs and the brown one between and behind them
 [...at(299,-91),COTTAGE('#b9a084',{lv:1,h:3.9,k:13,roof:RED})],[...at(292,-74),COTTAGE('#c4ab8b',{lv:1,h:3.6,k:13,roof:RED})],[...at(288,-86),COTTAGE('#b59c80',{lv:1,h:3.7,k:13,roof:'#93463a'})],
 [...at(354,-84),COTTAGE('#cbb493',{lv:1,h:4.6,k:13,roof:'#6a5647'})],[...at(341,-115),COTTAGE('#cdb79a',{lv:2,h:7,k:13,roof:'#a8523f'})],[...at(325,-110),COTTAGE('#c2aa8c',{lv:2,h:6.8,k:13,roof:'#9d4a3c'})],[...at(311,-115),COTTAGE('#d0bc9f',{lv:2,h:7.1,k:13,roof:'#ab5745'})]];
export const build=[
 // behind the wall: a shed under a red roof; at the drive: the dark cafe and the orange kiosk
 vol(213.4,226.4,5.2,9.4,{kind:7,k:15,sd:.2,wall:'#8a7a6b',h:3.1,shape:2,roof:'#9c4238'}),
 vol(349.2,353.6,3.6,11,{k:3,sd:.4,wall:'#6b4a35',h:3.7,roof:'#54524f'}),vol(350.4,357.4,-3.2,2.6,{k:3,sd:.4,wall:'#b9672b',h:3.5,roof:'#7b7f80'})];
export const fronts=[door(at(176,-5.27),3),door(at(183.4,-5.7),22),door(at(190.4,-6.1),17),door(at(156,21.65),0),door(at(349.2,7.4),1),door(at(354,-3.2),3),door(at(268.4,-86.05),0)];

// ---------------------------------------------------------------- the ground
const EARTH=[122,108,84,255];
export const wide=[
 // paint, not lawn, between the halves
 band(64,356.5,a=>MID(a)-2.6,a=>MID(a)+2.6),line([23,1.6],[52,-5],[52,-7.6],[23,-.9]),
 // the southern half is three metres wider than on the map
 band(166,357,a=>SK(a),lvl(-35.6)),
 // the forecourts: the pumps, the low house of shops
 line([122.6,3],[131,-1.4],[148,-.6],[163.4,-5],[170.9,-5],[172,3.6],[170.6,20],[165.4,31],[128,31],[122.6,22]),line([170.7,-4.9],[194.9,-6.3],[200,-6],[200.4,-19],[190,-18.4],[176,-17.2],[169.4,-16.4]),
 // the car parks: the banqueting hall, 100/5, the pumps in the south, the one with the drive
 line([120.6,-42],[157.6,-43.8],[162,-86],[137.2,-88.5],[133.6,-80],[120.6,-68]),strip(304.6,333.4,-72,-50.8),line([249,-62.4],[283.6,-62.4],[284,-86],[256.4,-86]),line([336.6,-50.4],[351.2,-50.4],[351.8,-40],[357,-37.6],[357,-70],[336.6,-70])];
export const inlay=[
 // the canal of the map: bare ground behind the wall, grass before it
 [0,line([268.4,2.4],[255,10.5],[222,9.6],[184,32],[138,48],[118,62],[106,71],[98,62],[112,48],[134,33.6],[172,20.6],[196,3],[222,.8],[254,.8],[262,-4.6],[269.6,-4]),EARTH,true],
 [0,line([196.4,1.8],[262,1.8],[268.6,-7.6],[196.4,-8.6]),null,true],[0,line([256,-10.8],[267.6,-10.4],[267.6,-17.8],[256,-18]),null,true],[0,strip(259,267.6,-19.4,-17.4),null,true],
 // grass from the ditch to the old walk before the wall, no second walk at the kerb
 [0,band(201.4,284,a=>NK(a)+1.4,lvl(-11.6)),null,true],[0,band(304.6,337.4,a=>NK(a)+2.2,a=>-9.5+(a-304)*.012),null,true],
 // the walk goes past the low house of shops; the way to the offices, their paved foot
 [2,line([200.2,-8.6],[204.4,-8.8],[204.4,-11.4],[200.2,-11.4]),null,true],[2,line([282,15.4],[329.4,15.8],[329.5,18.7],[282,17.5]),null,true],[2,line([345.6,-7],[357,-6.6],[357,-3.2],[349.2,-3.2],[349.2,3.6],[345.6,3.6]),null,true],[2,strip(345.6,349.2,3.6,11),null,true],
 // south: lawn at the kerb, the walk behind it, the slope where it leaves the kerb
 [0,band(165,218.8,lvl(-50),a=>SK(a)),null,true],[0,band(226.8,230,lvl(-46),a=>SK(a)),null,true],[0,band(236.4,292,lvl(-46.2),a=>SK(a)),null,true],[0,band(306,351,lvl(-50.2),a=>SK(a)),null,true],
 [2,line([153,-35.2],[160,-36.2],[170,-46],[218.8,-46.4],[218.8,-48.8],[167,-48.6],[152.6,-39.6]),null,true],[2,strip(201.8,205.2,-51,-48.5),null,true],[2,strip(226.8,232,-48.8,-46.4),null,true],[2,strip(306,351.4,-48.6,-46.2),null,true],
 // before the doors of 102D and 100/5
 [2,line([193,-70],[213.6,-70],[213.2,-75.3],[193,-76.8]),null,true],[2,strip(305.8,330,-78,-72),null,true]];
export const clear=[band(64,357,a=>MID(a)-3.4,a=>MID(a)+3.4),band(168,337,a=>NK(a)-.4,lvl(.6)),strip(346,357.4,-15.6,12),line([121,4],[131,-2.6],[172,-7],[172,32],[121,32]),line([169,-4],[201,-5],[201,-20],[169,-17]),
 band(123,357,lvl(-50.6),a=>SK(a)+1.4),line([120.6,-41],[158.6,-43],[163,-87],[136,-89],[119.6,-70]),strip(304,334,-78,-50),line([248,-61.4],[285,-61.4],[285,-87],[255,-87]),strip(336,357,-71,-50),strip(192.6,214,-76.6,-69.6),
 // the grates of the map between the lanes of the bridge and along its edge: the real railing is low, yellow and white; those of the cutting come back below
 strip(24.3,25.3,12,13),strip(22.8,23.7,-11.1,-10.1),strip(55.9,56.9,14,15),strip(19.2,20.2,-21,-20),strip(106,268,1.4,3.4),strip(281,330,15.4,18.4)];
const N_LAMPS=[166.4,207.8,247.4,286.2,322.4,351.6],S_LAMPS=[129.4,160.6,197.4,229,272,313.8,349.6],northB=a=>a<170?-14.9:NK(a)+1,southB=a=>SK(a)-1.2,TURN=Math.atan2(N[1],N[0]);
export const lamps=[...N_LAMPS.map(a=>streetLamp(at(a,northB(a)),+(TURN+Math.PI).toFixed(3))),...S_LAMPS.map(a=>streetLamp(at(a,southB(a)),+TURN.toFixed(3)))];
/** the halves are painted below, line by line */
export const noPaint=[[-8553,4300,-8292,4432]];

// ---------------------------------------------------------------- trees: tall elms and poplars in the north, birches before the hall, elms and spruces before the offices
const S='street',E='elm',K='oak',B='birch';
const TREES=[
 [203.2,-4.4,6.4,K],[206,-13.6,15.8,S],[209.6,-13.2,14.3,S],[210.2,-4,12.6,E],[213.6,-15.2,13.1,E],[217.8,-5.2,9.8,E],[221.4,-14.2,15.2,S],[226.6,-15.4,11.9,E],[229.8,-3.6,13.4,E],[234.4,-14.6,14.5,S],[238.2,-5.4,8.4,K],[242,-15.6,11.6,E],[250.8,-14.8,15.1,S],[254.6,-4.4,12.7,E],[259.6,-15.4,10.4,E],
 [273.2,-4.2,11.4,E],[275.8,-14.6,13.8,S],[280.4,-4.8,9.1,E],[299,-3.4,12.2,E],[306,-12.4,14.8,S],[309.4,-3.6,10.3,E],[313.2,-13.2,12.5,E],[317,-11.8,15.6,S],[325.2,-3.2,13,E],[326.8,-12.2,14.1,S],[331,-11,16.6,1],[334.4,-12.8,17.4,1],[348.4,-14.2,15.7,1],[355.2,-10.6,17.3,1],[352.4,-9.4,12.8,E],
 [168.4,-41.8,11.2,B],[171.8,-44.2,12.7,B],[176,-42.4,9.4,B],[179.8,-44.4,12.4,B],[184.2,-43.4,13.2,B],[188.6,-44.6,10.2,E],[192.4,-43.2,12.5,B],[202.6,-44,11.1,E],[207.4,-44.9,8.6,B],[212.4,-43.6,9.3,E],
 [240.8,-43.9,13.3,S],[246.4,-44.8,12.1,E],[252.6,-43.7,9.8,E],[258.6,-45,14.6,S],[265,-44.1,11.7,E],[277.6,-44.7,13.1,S],[282.4,-43.8,9.2,E],[287,-45.1,6.2,K],[254.6,-53.6,6.4,3],[260.4,-55.4,7.7,3],[266.8,-53.2,5.7,3],[273.4,-55,7.2,3],
 [308.2,-44.4,13.7,S],[318.6,-44.2,8.5,3],[322.6,-45,9.4,3],[327.2,-44,7.8,3],[331.6,-44.8,12.3,E],[336.4,-43.8,15.7,S],[342.8,-44.7,7.1,E]];
/** clipped bushes: under the birches, before the offices, round the stop */
const BUSH=[[174,-43.4,1.2],[190.6,-44.8,1.4],[205,-43.2,1],[249.4,-43.4,1.5],[269,-44.9,1.3],[279.9,-43.2,1.1],[320.8,-43.2,1.6],[325,-45.2,1.8],[232,-5,1.3],[215.4,-3.6,1.1]].map(p=>[...p,4]);
export const trees=[...TREES,...BUSH].map(([a,b,...o])=>[...at(a,b),...o]);
/** the long wall of the plot that nothing is built on, its corner steps back at the path to the yards; pickets before 102D; the railings of the bridge are solid */
const LONG=[[197.6,1.9],[248,1.9],[248,9.6],[261.4,9.6]],RAILS=[[[30.4,18.8],[56.2,14.3]],[[19.9,-20.4],[46,-25.8]]];
export const fences=[fence(line(...LONG),1,2.3),fence(line([170,-50.4],[201.4,-50.4]),0,1.3),fence(line([205.6,-50.4],[214.6,-50.4]),0,1.3),...RAILS.map(P=>fence(line(...P),5,1.05)),...[[[101.56,232.83],[56.37,14.48]],[[46.25,-26],[18.77,-148.91]],[[19.73,-20.56],[1.6,-103.39]]].map(P=>fence(line(...P),0,1.8))];
export const things=[bench(at(230.6,-7.6),SOUTH),bin(at(233,-7.6),SOUTH),bin(at(303.4,-11.2),SOUTH),bench(at(310.4,-10.2),SOUTH),bin(at(345.9,.6),EAST),bin(at(203.8,-9),SOUTH),[...at(216.2,-49.6),NORTH,'cabinet'],[...at(279.4,-49.4),NORTH,'cabinet_wide']];
export const boards=[board(at(11.6,20.8),WEST,1,2),board(at(101.4,2.6),WEST,5,2),board(at(203.4,-17),WEST,3,1),board(at(66.6,-28.4),EAST,6,2)];
const turn=(a,b,u,n)=>{const t=Math.atan2(n,u)+Math.sin(a*7.3+b)*.05,c=Math.cos(t),s=Math.sin(t);return[...at(a,b),+(c*U[0]+s*N[0]).toFixed(3),+(c*U[1]+s*N[1]).toFixed(3)]};
export const cars=[...[173.4,179.2,182,193.6].map(a=>turn(a,-9.6,.1,1)),...[286.4,292,294.8,300.4,312.6].map(a=>turn(a,4.2,0,-1)),...[[124.6,-52],[124.8,-57.4]].map(p=>turn(...p,-1,.1)),...[[141,-79],[146.8,-79.6],[152.4,-79.2]].map(p=>turn(...p,0,-1)),
 ...[179.6,182.4,188.2,195,206.4].map(a=>turn(a,-54.6,0,1)),...[309,314.8,320.4,329].map(a=>turn(a,-54.4,0,1)),...[[339.6,-56],[339.4,-61.6],[339.8,-64.4],[347.2,-56.2],[347,-62]].map(p=>turn(...p,1,0))];

// ---------------------------------------------------------------- paint
const ink=roadPaint(at),runs=(a0,a1,f,w=.15,dash=0,gap=dash)=>{const o=[],s=dash?dash+gap:14,n=Math.max(1,Math.round((a1-a0)/s)),d=(a1-a0)/n;for(let i=0;i<n;i++){const p=a0+i*d,q=p+(dash||d);o.push(ink.line([p,f(p)],[q,f(q)],w))}return o},off=(f,d)=>a=>f(a)+d;
const HALF=a=>Math.max(.35,1.5-(a-66)*.0105);
export const marks=[
 // patches and seams of tar
 ...[[84,-6.4,5.4,1.2,.34],[106,-25.6,6,1.6,.36],[133,-16.2,4.4,2,.34],[151,-30.6,7,1.3,.36],[178,-21.6,5.4,1.8,.3],[205,-36.6,6.2,2.2,.36],[232,-23,3.4,1.6,.34],[251,-33.6,8,1,.38],[269,-25.4,5.2,2,.32],[291,-37.2,4.6,1.5,.36],[318,-31.6,6.4,1.1,.34],[336,-20.8,5,1.7,.36]].flatMap(p=>ink.patch(...p)),
 ...[[[118,-29.6],[118.6,-25],[118,-21.6]],[[196,-24],[204,-24.6],[212,-23.9],[221,-24.8]],[[243.6,-40.6],[244.2,-36],[243.5,-31.4]],[[300,-27],[300.7,-23],[300,-19.4]],[[262,-32.4],[270,-33],[279,-32.2]]].flatMap(ink.crack),
 // the middle: white edges of the red field, then the double line, the pocket for the turn into the first drive with its hatched nose
 ...runs(67,182,a=>MID(a)-HALF(a)),...runs(67,182,a=>MID(a)+HALF(a)),...runs(182,328,off(MID,-.16)),...runs(182,328,off(MID,.16)),...runs(328,357,off(MID,.1)),
 ink.line([328,-27.7],[341.4,-30.2]),ink.line([341.4,-30.2],[345,-27.4]),...[330.6,333.2,335.8,338.4,341].map((a,i)=>ink.line([a,-27.7],[a+1.2,-28.3-i*.42],.3)),...runs(343,357,off(MID,-3.5),.15,2,2),
 // the north: two rows and the lane of the buses
 ...runs(70,120,a=>MID(a)+HALF(a)+3.3,.13,3,5),...runs(88,164,a=>MID(a)+HALF(a)+6.6,.13,3,5),...runs(120,337,a=>MID(a)+3.5,.13,3,5),...runs(172,337,a=>NK(a)-3.7),...runs(346,357,a=>NK(a)-3.7),...[[200,216],[240,264],[306,334]].flatMap(([p,q])=>runs(p,q,a=>NK(a)-3.3,.3,1,1)),...ink.letter(219,-21.6,1),
 // the south: three rows and the buses
 ...runs(72,164,a=>MID(a)-HALF(a)-3.3,.13,3,5),...runs(94,164,a=>MID(a)-HALF(a)-6.6,.13,3,5),...runs(164,342,a=>MID(a)-3.4,.13,3,5),...runs(188,357,a=>MID(a)-6.6,.13,3,5),...runs(200,218,off(MID,-9.3)),...runs(238,298,off(MID,-9.3)),...runs(307,340,off(MID,-9.3)),...runs(219,237,off(MID,-9.3),.15,1.5,1.5),...ink.letter(262,-40.2,-1),
 ink.line([71.6,-13.2],[69.8,-22.6],.4)];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from outside */
export const WALL={shop:onWall([183,-1],[194.78,-6.36],[170.85,-4.97]),shopE:onWall([183,-1],[170.85,-4.97],[172.05,3.61]),shopW:onWall([183,-1],[195.34,2.35],[194.78,-6.36]),kiosk:onWall([157,24],[163.97,20.07],[147.98,23.23]),
 office:onWall([305,33],[329.77,18.86],[280.81,17.6]),officeE:onWall([305,33],[280.81,17.6],[280.2,46.28]),officeW:onWall([305,33],[329.16,47.54],[329.77,18.86]),
 cafe:onWall([351,7],[349.2,3.6],[349.2,11]),grill:onWall([354,0],[357.4,-3.2],[350.4,-3.2]),
 hall:onWall([151,-102],[136.9,-88.64],[162.4,-86.12]),bc:onWall([204,-92],[193.04,-76.81],[213.12,-75.38]),bcW:onWall([204,-92],[213.12,-75.38],[215.2,-106.23]),bcE:onWall([204,-92],[195.13,-107.71],[193.04,-76.81]),
 tower:onWall([318,-87],[305.76,-78.42],[330.05,-77.65]),towerE:onWall([318,-87],[306.26,-96.62],[305.76,-78.42]),towerW:onWall([318,-87],[330.05,-77.65],[330.56,-95.84]),pump:onWall([269,-90],[263.15,-86.16],[273.78,-86])};
const BLACK=[.02,.021,.024],STONE=C('#d9d3c4'),BLUE=C('#23479a'),GRAPHITE=C('#3d4044'),MAROON=C('#6b2a2a'),GLASS=[.075,.1,.13],YELLOW=C('#d9b53a'),CREAM=C('#d8d6c8');
/** piers at every second joint of the window bays and a belt at every floor: they never cut a window */
const grid=(M,W,k,lv,h,c,d=.26,every=1)=>{const[n,bw]=bays(k,W.L),fh=(h-1)/lv;for(let i=0;i<=n;i+=every)W.B(M.trim,.45+i*bw,h/2,d/2,.34,h-.2,d,c);for(let j=1;j<=lv;j++)W.B(M.trim,W.L/2,.7+j*fh-.06,d*.4,W.L,.3,d*.8,c.map(v=>v*.93))};
/** the red field in the middle of the road, worn, in lengths of three metres that follow the ground */
const field=kit=>{const{S,X,Z,here,y,hash}=kit;for(let a=67;a<182;a+=3){const e=Math.min(182,a+3);if(!here(...at(a,MID(a))))continue;const p=(q,g)=>{const[x,z]=at(q,MID(q)+HALF(q)*g*.93);return[x-X,y(x,z)-.13+.009,z-Z]},w=.82+.3*hash(...at(a,0),61),c=C('#a3665c').map(v=>v*w);S.trim.quad(p(a,-1),p(e,-1),p(e,1),p(a,1),[0,1,0],null,c)}};
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 field(kit);
 // ---- the crossing: the low railings over the cutting, masts with the rows, lights, the cone of flowers, signs
 for(const[p,q]of RAILS)pipeRail(place((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI),Math.hypot(q[0]-p[0],q[1]-p[1]),[CREAM,YELLOW],1.05);
 laneMast(place(8.6,18.4),{side:-1,g:-1,reach:8.6,lanes:'ssss',h:5.8,cross:false});laneMast(place(77.4,-25),{side:1,g:1,reach:8.4,lanes:'ssr',h:5.8,cross:false});
 signalPost(place(9.8,17.6),{arm:3.6,side:-1,g:-1});signalPost(place(76.2,-25.2),{arm:3.6,side:1,g:1});signalPost(place(70.2,14.6,90),{side:1,g:1});signalPost(place(8.9,-25,90),{side:-1,g:-1});
 {const q=place(6.4,19.4);if(q){turned(q,[[1.15,0],[1.25,.5],[.95,.62]],C('#6f5a45'),12);for(const[r,h,c]of[[1.2,.62,'#a8482f'],[.92,1.25,'#5c6b32'],[.66,1.8,'#b0562f'],[.42,2.3,'#53642e']])turned(q,[[r*.7,h-.12],[r,h+.12],[r*.82,h+.4],[r*.3,h+.52]],C(c),11);turned(q,[[.2,.6],[.2,2.5],[.06,3]],C('#4d5c2c'),7);q.post(0,0,1.2)}}
 noStopSign(place(79,-.2));prioritySign(place(84.6,-1.4));roadSign(place(92.4,20.6,60),{g:1});
 // ---- the pumps: a canopy with a blue edge on white posts, the column of prices, the small blue pointer
 {const q=fuelCanopy(place(153.7,10.9,-11.3),{l:16,w:21.6,h:5,deep:1.05,edge:BLUE,line:PALE,posts:[[-5,-6.6],[5,-6.6],[-5,6.6],[5,6.6]],pumps:[-5,0,5]});if(q)q.B(M.met,0,0,4.92,15.6,.1,21.2,C('#c9cbc8'),true)}
 priceStele(place(148.4,-7.2),{h:8,w:1.9,color:BLUE,rows:5});
 {const q=place(161,-12.9);if(q){q.B(M.met,0,0,1.05,.24,2,.8,BLUE);q.B(M.met,0,.44,1.05,.26,2,.1,PALE);for(const g of[-1,1])q.B(M.met,g*.13,0,1.4,.02,.12,.5,C('#c0392f'),true);q.post(0,0,.4)}}
 {const W=wall('kiosk');if(W){W.B(M.met,W.L/2,3.4,.12,W.L+.1,.8,.24,BLUE);sign(kit,W,4.2,4.4,3.4,{text:'Мини-маркет',color:BLUE,height:.7,offset:.26,depth:.05});showcase(kit,W,12,4.4,{color:GLASS})}}
 // ---- the low house of shops: dark glass from side to side, a white cloth on slender posts, boards above it
 {const W=wall('shop');if(W){W.B(M.trim,W.L/2,1.75,.05,W.L-.4,3.3,.1,BLACK);for(let i=0;i<8;i++)showcase(kit,W,1.6+i*2.97,2.6,{bottom:.3,top:3.15,depth:.14,color:i%3===1?[.09,.07,.05]:GLASS});awning(kit,W,W.L/2,W.L-.3,3.45,2.3,C('#c4c2bb'));
   W.B(M.met,W.L/2,4.6,.12,W.L,1.1,.24,BLACK);[[3.1,'Асхана',MAROON],[8.6,'КОФЕЙНЯ',MAROON],[14.4,'Бутик',C('#5a4630')],[20.2,'ДҮКЕН • МАГАЗИН',C('#2c3f35')]].forEach(([u,text,color])=>sign(kit,W,u,5,4.6,{text,color,height:.9,offset:.26,depth:.06}));W.B(M.met,W.L/2,5.25,.1,W.L+.3,.12,.4,GRAPHITE)}
  for(const k of['shopE','shopW']){const e=wall(k);if(e){e.B(M.met,e.L/2,5.2,.1,e.L+.2,.14,.3,GRAPHITE);showcase(kit,e,e.L/2+(k==='shopE'?-2:2),3,{bottom:.6,color:GLASS})}}}
 // ---- the painted wall: sheets of green, blue and ochre, worn away at the foot
 for(let i=0;i<20;i++){const q=place(199.2+i*2.5,1.78);if(!q)continue;const c=[['#3f8a86','#2f6f8c'],['#4d9a7a','#3a7f92'],['#6a9a58','#357a86'],['#b08a48','#3f8f8a'],['#3b7fa0','#56945f']][(i*7+i%3)%5].map(C);q.B(M.trim,0,-.08,.62,2.46,.7,.05,c[0].map(v=>v*.8),true);q.B(M.trim,0,-.08,1.55,2.46,1.2,.05,c[1],true);if(i%3===1)q.B(M.trim,.3,-.1,1.35,1.1,.8,.05,C('#b5633f'),true)}
 // ---- the office behind the trees: the pale grid on its front and sides, the porch
 {for(const k of['office','officeE','officeW']){const W=wall(k);if(W){grid(M,W,4,5,17,STONE,.34);W.B(M.trim,W.L/2,17.05,.3,W.L+.6,.4,.7,STONE)}}
  const W=wall('office');if(W){W.B(M.met,24.2,3.7,1.3,9.6,.3,2.6,C('#8f9490'));for(const u of[19.8,28.6])W.B(M.trim,u,1.6,2.4,.32,4,.32,STONE)}}
 {const W=wall('cafe');if(W){W.B(M.trim,W.L/2,3.2,.1,W.L,.8,.2,C('#4a3324'));sign(kit,W,W.L/2,3.6,3.2,{text:'Дастарқан',color:C('#5a2f1a'),height:.65,offset:.22,depth:.05});showcase(kit,W,1.5,1.8,{color:[.1,.07,.04]});awning(kit,W,W.L/2,6.8,2.75,1.3,C('#7a3f24'))}
  const g=wall('grill');if(g){sign(kit,g,g.L/2,4.4,3.15,{text:'ДОНЕР',color:C('#a8321f'),height:.7});showcase(kit,g,1.4,1.8,{bottom:1,color:[.1,.07,.04]});awning(kit,g,g.L/2,6.4,2.7,1.2,C('#c9742c'))}}
 // ---- the hall: pale piers, a cornice, its two words in red
 {const W=wall('hall');if(W){const[n,bw]=bays(12,W.L);for(let i=0;i<=n;i+=2)W.B(M.trim,.45+i*bw,4.1,.12,.42,8,.24,C('#dccfb2'));W.B(M.trim,W.L/2,8.45,.25,W.L+.6,.4,.6,C('#dccfb2'));awning(kit,W,12.7,5.4,3.3,2,C('#7d3a30'));wallText(kit,W,'ЗАЛ ТОРЖЕСТВ',12.8,9.3,1,C('#a3271f'),{offset:.3});W.B(M.trim,12.8,9.3,.12,11.6,1.5,.24,C('#d2c19c'))}}
 // ---- 102D: pale boards of metal, a dark frame round six great windows, a black canopy, dark stone at the foot, narrow dark columns on the sides
 {const W=wall('bc');if(W){const d=W.L*.37;for(let h=1;h<12;h+=.6)W.B(M.met,d/2,h,.012,d,.03,.03,C('#7d7e7b'));W.B(M.met,(d+W.L)/2,6.1,.08,W.L-d,12.1,.16,GRAPHITE);for(const[u,w]of[[d+3.1,5.2],[d+9.3,5.6]])for(const[a,b]of[[.5,3.4],[4.6,7.4],[8.3,11.1]]){showcase(kit,W,u,w,{bottom:a,top:b,depth:.24,color:[.09,.13,.18]});for(let i=1;i<5;i++)W.B(M.met,u-w/2+w*i/5,(a+b)/2,.26,.07,b-a,.05,BLACK)}
   W.B(M.met,d+3.2,3.9,1.1,8,.28,2.1,BLACK);W.B(M.trim,d/2,.4,.06,d,1.4,.14,GRAPHITE);W.B(M.met,W.L/2,12.2,.1,W.L+.3,.2,.4,GRAPHITE)}
  for(const[k,P]of[['bcW',[.36,.55,.69,.87]],['bcE',[.16,.4,.64]]]){const e=wall(k);if(!e)continue;for(let h=1;h<12;h+=.6)e.B(M.met,e.L/2,h,.012,e.L,.03,.03,C('#7d7e7b'));for(const t of P){e.B(M.met,e.L*t,6.4,.06,2.3,11.4,.12,GRAPHITE);for(const[a,b]of[[1.1,3.6],[4.3,7.4],[8.1,11]])showcase(kit,e,e.L*t,1.9,{bottom:a,top:b,depth:.18,color:GLASS})}e.B(M.trim,e.L/2,.3,.06,e.L,1.2,.13,GRAPHITE)}}
 // ---- 100/5: belts and a wide cornice in stone, a round corner of bronze glass from the first floor up, the raised middle of the parapet
 {for(const k of['tower','towerE','towerW']){const W=wall(k);if(!W)continue;const fh=20.6/6;for(let j=1;j<6;j++)W.B(M.trim,W.L/2,.7+j*fh-.06,.09,W.L,.26,.18,C('#c3b8a6'));W.B(M.trim,W.L/2,21.3,.45,W.L+1,.5,1,C('#c9c1b2'));W.B(M.trim,W.L/2,3.4,.1,W.L,.4,.2,C('#7d6b5a'));if(k==='tower'){W.B(M.trim,W.L*.6,22,.1,6.4,1.4,.7,C('#b9ae9d'));W.B(M.met,W.L*.6,3.7,1,5,.25,2,C('#6d5c4e'))}}
  const q=wall('tower')&&place(306.6,-79.2);if(q){turned(q,[[2.7,3.6],[2.7,20.8]],[.09,.075,.06],16,M.met);for(let j=1;j<7;j++)turned(q,[[2.72,.7+j*3.43-.5],[2.78,.7+j*3.43-.3],[2.72,.7+j*3.43-.1]],C('#b5a894'),16);for(let i=0;i<16;i+=2){const a=(i+.5)*Math.PI/8;q.rod(M.met,[Math.cos(a)*2.72,Math.sin(a)*2.72,3.6],[Math.cos(a)*2.72,Math.sin(a)*2.72,20.6],.05,C('#8d8172'))}turned(q,[[2.2,3.45],[2.75,3.6]],C('#a89b88'),16);turned(q,[[2.75,20.8],[3,21.1],[3,21.6],[.05,21.7]],C('#c9c1b2'),16)}}
 // ---- the pumps in the south: a white canopy with a green line; at the kerb of the corner station its tall column, blue under green
 fuelCanopy(place(268.4,-76.6),{l:13,w:17,h:4.9,deep:.95,edge:C('#cfd3cc'),line:C('#57b431'),posts:[[-4.4,-5.4],[4.4,-5.4],[-4.4,5.4],[4.4,5.4]],pumps:[-3.6,3.6]});
 {const W=wall('pump');if(W){W.B(M.met,W.L/2,3.7,.12,W.L+.1,.6,.24,C('#57b431'));sign(kit,W,3,3.6,3.05,{text:'Мини-маркет',color:C('#2f6f3a'),height:.6})}}
 {const q=place(127.4,-40.4);if(q){q.B(M.trim,0,0,.1,.9,.5,2.6,[.33,.32,.3]);q.B(M.met,0,0,5.8,.44,11.4,2.1,C('#1f4f98'));q.B(M.met,0,.9,5.8,.48,11.4,.34,C('#7fa83a'));for(const g of[-1,1])q.B(M.met,g*.24,-.15,10.2,.03,1.5,1.3,C('#7fa83a'),true);q.post(0,0,1)}}
 // ---- wires of the trolley buses on the posts of both sides
 trolley(kit,N_LAMPS.map(a=>[...at(a,northB(a)),-1,northB(a)-NK(a)+6.1]),-N[0],-N[1],{arm:4.6,band:.2});trolley(kit,S_LAMPS.map(a=>[...at(a,southB(a)),1,SK(a)-southB(a)+(a>340?10.6:6.1)]),N[0],N[1],{arm:4.6,band:.2});
 // and on to the first post of the next piece on either side: its wires hang 12.4 and 16.3 m from the posts, less the pair
 for(const[a,b,r,n,m,g]of[[351.6,northB(351.6),7.1,NEXT[0],12.4,-1],[349.6,southB(349.6),11.8,NEXT[12],16.3,1]]){const p=at(a,b);if(!kit.here(...p))continue;
  const hang=([x,z],d)=>[x+N[0]*g*d-kit.X,kit.y(x,z)+6.1,z+N[1]*g*d-kit.Z];for(const o of[3.2,3.8])kit.wire(hang(p,r-o),hang(n,m-o),.15,.2,.13,3)}
}
