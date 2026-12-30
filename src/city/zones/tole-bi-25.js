// Zone sayran: Tole bi from Utegen Batyr street to Otarskaya street (586 m), both sides. North: the corner of City Plus, the shopping centre 285, the car services, the cafe and the blue row 285Г. South: 11А with the car showroom, 308, the Edelweiss towers 298 on their podiums, the workshops.
// Outlines, addresses, power lines, crossings: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7187977 of 1 May 2023, 6349993 of 14 November 2022, 5970345 of 23 August 2022 (all ride west on the northern half);
// Edelweiss: letting pictures of kn.kz; City Plus: pictures of the builder on korter.kz and the drive of 2023; what changed later (308 without its low wing, houses 1 to 4 finished, sheds) off the satellite.
// Written by a = metres west along the chord from (-7870, 1452) and b = metres north of it: at(a, b). The street bows to the north by 50 m in the middle.
// On no street photograph, therefore kept plain: 285Б, the long dark roof on the car park, 296, the yards and sheds behind the first line, the backs of the houses, the southern shops between a = 377 and 400.
import {C,r2,STEEL,DARK} from './republic-parts.js';
import {HALL} from './kit.js';
import {door,fence,board,walls,showcase,sign,shopSigns,awning,wallText,deadTrack,streetObjects,roadPaint,turnSign,crossingArm,noStopSign,barFrame,school40,cameraPortal,rollShutter,tinParapet,tinFence,towerFront,gatePost,pylon} from './street-kit.js';
const A=[-7870,1452],L0=Math.hypot(539,229),U=[-539/L0,229/L0],N=[-229/L0,-539/L0];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),box=(a0,a1,b0,b1)=>line([a0,b0],[a1,b0],[a1,b1],[a0,b1]),flat=P=>P.flat();
/** b by a along a broken line */
const mix=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const p=K[i],q=K[i+1],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
// kerbs read every 20 m off the tiles: a, northern half (north, south), southern half (north, south)
const T=[[24,33,23.2,9.2,1.6],[40,33.75,24,10.25,3],[60,35.75,25.25,12.25,4.75],[80,37.75,27.25,14.25,6.75],[100,39,29.25,16.25,8.75],[120,40.9,30.75,18,10.75],[140,42.5,32.75,19.75,12.75],[160,44.5,34.25,23.1,13],[180,46.5,36.4,25,15],[200,48.5,38.75,26.75,16.5],[220,50.5,40.75,29.25,19],[240,52.5,42.75,31.25,21.5],[260,54.5,44.5,33.75,23.5],[280,56.25,46,35.25,25],[300,57.75,48,36.5,26.25],
 [320,58.75,48.3,37.5,27.25],[340,59,48.75,37.4,27.5],[360,58.75,48.8,37.75,27.25],[380,57.5,47.6,37.5,27.25],[400,55.75,46.2,36.75,27],[420,54.5,44.5,33.75,23.8],[440,52,42.3,31,20.5],[460,49.25,39,28,17.6],[480,46.25,36.4,24.75,14.5],[500,43.25,33.2,21.5,11.25],[520,40.5,30.5,18.75,8.5],[540,37.5,27.5,15.25,5.5],[560,34.5,24.7,12.25,2.5],[578,32,22.2,10.3,0]];
const [KN,MN,MS,KS]=[1,2,3,4].map(k=>mix(T.map(t=>[t[0],t[k]]))),MID=a=>(MS(a)+MN(a))/2;

// ---------------------------------------------------------------- houses
const gone=(a,b)=>[...at(a,b),{gone:true}],plainHouse=(wall,h,roof,o)=>({lv:1,kind:1,k:15,sd:.2,wall,h,shape:0,roof,...o});
const TILE='#a98d76',CREAM='#ddd3b2',SHED='#aaa395',BLUE='#2a63a3',PLUS={kind:3,lv:9,h:29.4,k:11,sd:.2,wall:CREAM,balconies:false,shape:0,roof:'#8c8980',plinth:C('#a39a84')},EDEL={kind:3,lv:12,h:39.6,k:11,sd:.45,wall:'#8d7467',balconies:false,shape:0,roof:'#83817a',plinth:C('#5f4a40')};
export const houses=[
 // the corner: two rows of small shops before the four houses of City Plus, nine storeys each by the plan of the builder
 [...at(33,59),plainHouse('#a4947c',4.4,'#8f9a9b')],[...at(62,50.5),plainHouse('#7a6350',4.6,'#b3b8b6')],[...at(48,110),{...PLUS,shops:1}],[...at(67,85),{...PLUS,shops:1}],[...at(102,75),{...PLUS,shops:1,sd:.14}],[...at(103,150),PLUS],
 // the shopping centre of white sheets, its lower part to the west is built below
 [...at(215,150),HALL(9.8,'#cfccc3',{sd:.7,kind:1,roof:'#c9bfae'})],gone(249,100),
 // car services: 285Б (roof only), the low grey one, the beige one with the orange board, 14 behind it, the shop of lamps and tyres
 [...at(282,92),{lv:2,kind:4,k:10,sd:.4,wall:'#c3b79f',h:8,shape:0,roof:'#a9b2b4'}],[...at(267,84),plainHouse('#5d5850',3.4,'#4f5455')],[...at(314,89.5),plainHouse('#b7a88f',4.8,'#7f8c8c')],[...at(337,94),{lv:2,kind:4,k:10,sd:.3,wall:'#c2b094',h:9.6,shape:0,roof:'#97a09f',balconies:false}],[...at(322,127),{lv:3,kind:4,k:10,sd:.5,wall:'#bbaa90',h:10.5,shape:0,roof:'#a2a59f',balconies:false}],[...at(353,79),plainHouse('#a58c6b',4.1,'#a5b0b0')],
 // the cafe of pale boards; 285Г is two houses and a wheel shop: built below
 [...at(459,67),plainHouse('#bda687',3.7,'#3f3d3c')],gone(520,56),
 // south: 11А with its brick porch house, the clinic and its tower, the showroom of dark metal and the hall behind it
 [...at(51,-22),plainHouse('#7d5342',4.6,'#4f6076')],[...at(55,-62),{lv:3,kind:8,k:12,sd:.5,wall:'#c9c7c0',h:12,shape:0,roof:'#8f9293',balconies:false}],[...at(54,-107),{lv:9,kind:8,k:12,sd:.45,wall:'#cfccc4',h:29.4,shape:0,roof:'#8d8f8f',balconies:false}],
 [...at(99,-22),plainHouse('#5b5f63',8.6,'#75868a',{kind:4})],[...at(101,-57),HALL(8,'#8f918f',{roof:'#d2cbbd'})],[...at(95,-90),HALL(7,'#8b8d8b',{roof:'#9b9b94'})],
 // 308 white with boards; 296 behind it (roof only)
 [...at(177,-14),{lv:2,kind:1,k:10,sd:.3,wall:'#cfcdc5',h:7,shape:0,roof:'#8f9d9f',balconies:false}],[...at(172,-85),HALL(6.4,'#a9a498',{roof:'#8fa09c'})],
 // Edelweiss of 2013: towers of brown and sand-coloured slabs, twelve storeys counted on the photographs of the street, nine to ten in the yard; podiums of four storeys with bands of dark glass
 [...at(233,-40),EDEL],[...at(285,-12),EDEL],[...at(341,-31),EDEL],...[[239,-108],[295,-129],[347,-98]].map(p=>[...at(...p),{...EDEL,lv:10,h:33.4}]),
 [...at(241,-15),plainHouse(TILE,15.2,'#8a8880',{kind:4,plinth:C('#5f4a40')})],[...at(334,-8),plainHouse(TILE,13.6,'#8a8880',{kind:4,plinth:C('#5f4a40')})],
 // the workshops: 302А and the cream house with red eaves
 [...at(389,-22),HALL(5.2,SHED,{roof:'#b9b4a6'})],[...at(514,-29),{lv:2,kind:4,k:8,sd:.4,wall:'#d1bd93',h:8.6,shape:0,roof:'#8b8f8c',balconies:false}]];
const shed=(P,wall,h,roof,o)=>({ring:flat(line(...P)),...plainHouse(wall,h,roof,o)});
export const build=[
 shed([[245.7,90.4],[258.6,91.6],[256.6,110.4],[244,109.2]],'#c9c5ba',7.4,'#c6bcaa'),
 // a long low dark roof on the car park (satellite only)
 shed([[137,80.4],[181,84.4],[180.2,92],[136.3,88]],'#6f6b64',3.4,'#3d4346'),
 // 285Г: the bar in brown boards and blue tin, the blue garages set back beside it, the wheel shop of one high storey
 shed([[477,55.5],[508.8,50.9],[511,66.4],[479.3,70.9]],BLUE,8.8,'#8f938b',{lv:2,kind:4,k:15}),shed([[509,54.5],[543,49.6],[544.8,61.6],[511,66.3]],BLUE,8.2,'#8f938b',{lv:2,kind:4,k:15}),shed([[543.2,47.6],[565,44.5],[566.7,58.3],[544.9,61.4]],'#c5b48f',5.9,'#9fb4b9'),
 // the brown pavilion beside the showroom
 shed([[126.9,-16.6],[134.8,-16.1],[134.4,-6.6],[126.5,-7.1]],'#6f4c39',5,'#8b9496'),
 // workshops along the southern side: roofs and outlines off the satellite, fronts off the drive of 2023
 shed([[371.6,2.6],[380.6,3.2],[379.4,12],[371.4,11.6]],'#8d4a35',3.8,'#6f4335'),shed([[382,13],[390,13.6],[411.6,-45],[405.8,-47]],SHED,4.8,'#94a19f'),shed([[398.2,4.8],[404.6,7],[420,9.8],[431,-24.6],[422,-28],[424.4,-41],[414.6,-43.6]],'#b0553a',5.2,'#97a4a2'),
 shed([[432,8.4],[450.8,8.4],[452,-8],[434.4,-13]],'#8f857a',4.2,'#b9bcb0'),shed([[468,-3],[478,.4],[505,-1],[505.2,-16.6],[485.6,-15.4],[484.4,-22],[474.2,-23]],'#cbc7bb',4.4,'#5a4438',{lv:1}),
 shed([[473.6,-23.4],[484.8,-22.4],[497.4,-26.6],[497,-41],[480.4,-47]],SHED,4.8,'#a9b3b3'),shed([[517.6,.4],[532,-1],[531.6,-8.6],[519.4,-6.4]],'#a89a86',3.8,'#aab5b8'),shed([[522.6,-9],[532,-8.9],[531.4,-24],[522.4,-20.8]],'#8b7a6a',3.8,'#5a4438')];
/** a point in the house, the left and the right end of the wall as seen from outside */
const w=(a,b,a1,b1,a0,b0)=>[...at(a,b),...at(a1,b1),...at(a0,b0)];
const WALL={
 p2:w(67,85,81.8,78.6,54.1,74.7),p2e:w(67,85,54.1,74.7,52.4,91.6),p2w:w(67,85,80.1,95.5,81.8,78.6),p3:w(102,75,120.8,68.6,84.6,64.7),p3e:w(102,75,84.6,64.7,82.8,81.6),p3w:w(102,75,119.1,85.5,120.8,68.6),p1:w(48,110,59.2,96.1,38.8,94.2),p1e:w(48,110,38.8,94.2,36.3,124),p4w:w(103,150,101.1,199.8,111.9,101.1),
 r:w(62,50.5,73.7,48.5,50.2,46.6),re:w(62,50.5,50.2,46.6,49.7,52.5),q:w(33,59,29.6,46,28.2,71.4),qs:w(33,59,37.4,46.5,29.6,46),
 mf:w(215,150,245.4,90.2,197.7,85.5),me:w(215,150,197.7,85.5,195.7,114.4),mx:w(250,100,258.6,91.6,245.7,90.4),
 mg:w(215,150,195.7,114.4,188.8,115.3),mi:w(215,150,184.7,117.1,176.3,124.8),mh:w(215,150,172.8,134.7,142.5,132.1),
 b:w(282,92,294.1,80.4,273.1,77.7),g:w(314,89.5,330,84.9,306.3,82.7),o:w(337,94,348.6,88.9,332.6,82),oe:w(337,94,332.6,82,325.6,98.2),s:w(353,79,358.5,71.7,353.1,69.6),se:w(353,79,353.1,69.6,346.8,85.8),
 c:w(459,67,468.9,59.5,447.9,61.7),ce:w(459,67,447.9,61.7,449.4,75),ga:w(493,60,508.8,50.9,477,55.5),gae:w(493,60,477,55.5,479.3,70.9),gaw:w(493,60,511,66.4,508.8,50.9),gb:w(527,58,543,49.6,509,54.5),gc:w(555,53,565,44.5,543.2,47.6),gce:w(555,53,543.2,47.6,543.6,50.6),gcw:w(555,53,566.7,58.3,565,44.5),
 h:w(51,-22,42.7,-15.4,58.6,-13.9),he:w(51,-22,44.1,-30.3,42.7,-15.4),k:w(55,-62,49,-91.7,46.7,-33.1),kn:w(55,-62,46.7,-33.1,60.2,-32.5),t:w(54,-107,45.9,-113.8,45.1,-102.1),
 a:w(99,-22,73,-13.6,122.9,-10.5),ae:w(99,-22,72.3,-34,71.5,-15.5),aw:w(99,-22,125.2,-13,126.3,-30.8),
 n:w(177,-14,168.8,-2.3,183.9,-1.5),ne:w(177,-14,169.9,-25.9,168.8,-2.3),
 e5:w(233,-40,224.6,-54,222.3,-27.2),n5:w(233,-40,222.3,-27.2,242.3,-25.8),n3:w(285,-12,258.1,-4.5,310.9,-.2),e3:w(285,-12,259.5,-24.6,258.3,-6.6),w3:w(285,-12,310.9,-2.4,312.6,-20.6),n1:w(341,-31,329.4,-19,349.8,-16.8),w1:w(341,-31,349.8,-16.8,352.1,-42.9),
 u4:w(241,-15,221.8,-6.8,251.6,-4.8),u4e:w(241,-15,222.3,-27.2,220.9,-7.9),u2:w(334,-8,318.9,.5,348.6,3.3),u2w:w(334,-8,350.6,1.7,351.7,-11),
 x1:w(376,8,371.4,11.6,379.4,12),x2:w(386,10,382,13,390,13.6),x3:w(410,0,404.6,7,420,9.8),x3e:w(410,0,398.2,4.8,404.6,7),x4:w(442,0,432,8.4,450.8,8.4),x5:w(490,-8,478,.4,505,-1),x5e:w(490,-8,468,-3,478,.4),x7:w(524,-4,517.6,.4,532,-1),x6:w(514,-29,503,-23.8,518.7,-21.6)};
/** a point on a wall, u metres from its left end */
const on=(n,u)=>{const[,,ax,az,bx,bz]=WALL[n],l=Math.hypot(bx-ax,bz-az);return r2([ax+(bx-ax)*u/l,az+(bz-az)*u/l])};
const DOORS=[['r',5,3],['r',12,1],['r',19,0],['q',5,13],['q',13,4],['q',21,24],['g',21.6,9],['g',17.2,26],['s',2.9,26],['se',12.6,9],['c',6.4,1],['ga',14,15],['ga',24.4,1],
 ['n',4,4],['n',11,19],['ne',8,17],['x1',4,26],['x3',4.4,9],['x3',11.4,26],['x4',4.8,9],['x4',14.4,0],['x5',6,1],['x5',20,31],['x7',7,30]];
export const fronts=DOORS.map(([n,u,t])=>door(on(n,u),t));

// ---------------------------------------------------------------- the ground
const steps=(a0,a1,d=13)=>{const n=Math.max(1,Math.round((a1-a0)/d));return Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n)};
const band=(a0,a1,f,g)=>{const K=steps(a0,a1);return[...K.map(a=>at(a,f(a))),...K.slice().reverse().map(a=>at(a,g(a)))]},past=(f,d)=>a=>f(a)+d;
// one lawn between the halves with the rails of the tram, open at the two turning places
const RUN=[[27.8,147],[166,345.4],[355.8,571.8]],TRACK=s=>a=>MID(a)+(s?-1.95:1.95);
/** grass between the northern kerb and the walk instead of the ditch of the map; the drives stay as they are */
const VERGE=[[28,79.6],[113,477],[537.4,545.4]];
export const wide=[
 band(147,166,past(MS,-.6),past(MN,.6)),band(345.4,355.8,past(MS,-.6),past(MN,.6)),
 // vans and cars stand before the towers in a strip of their own; the workshops have open asphalt as far as their doors
 band(207,342,past(KS,-6.2),past(KS,.6)),band(357,469,mix([[357,14],[382,16.6],[400,13.4],[420,12.6],[469,11.4]]),past(KS,.6)),line([506.4,-6],[515.6,-6],[515.6,KS(515)+.4],[506.4,KS(506)+.4]),
 // car parks of the shopping centre, before the car services, before 285Г
 line([188,59],[257,63.6],[257,88.6],[246,87.6],[198.6,83],[188,83]),line([261.6,64.8],[299,67.4],[299,79],[294,78.4],[272,75.4],[261.6,75.4]),line([302.6,68],[345,68.4],[345,81],[331.4,80.4],[330,82.6],[306,80.6],[302.6,80.6]),band(478.4,537.4,past(KN,-.6),mix([[478.4,53],[508.4,48.6],[509,51.8],[537.4,47.7]])),band(545.4,562.6,past(KN,-.6),mix([[545.4,44.9],[562.6,42.4]])),
 line([295.6,62],[301,58.4],[313.4,61.8],[313.4,69],[295.6,68]),
 // yards between the sheds
 line([363.4,12],[371,12],[371.6,2.4],[377,-7.8],[374,-9.4],[368,-9]),line([391,13],[397.8,5],[413.8,-43.4],[411,-44.6]),line([458,11],[466.2,9],[467.6,-2.8],[461,-2.6])];
const walkS=mix([[40,.6],[60,2.2],[100,6],[140,10],[148,10.2],[206,14]]);
export const inlay=[
 ...RUN.map(([a0,a1])=>[0,band(a0,a1,past(MS,.12),past(MN,-.12)),null,true]),...RUN.flatMap(([a0,a1])=>[0,1].map(s=>[10,band(a0+.4,a1-.4,a=>TRACK(s)(a)-1.45,a=>TRACK(s)(a)+1.45),null,true])),
 ...VERGE.map(([a0,a1])=>[0,band(a0,a1,past(KN,-.5),past(KN,2.7)),null,true]),
 [2,band(28,79.6,past(KN,2.7),past(KN,7.3)),null,true],[2,line([48.8,43],[76,45.4],[76,48.6],[50.2,46.5],[48.8,46.4]),null,true],[2,line([25.4,46.2],[29.5,46.2],[28.1,71.4],[24.6,71.4]),null,true],
 // the stop: slabs from the kerb to the hedge
 [2,band(79.6,113,past(KN,-.5),past(KN,8.2)),null,true],
 // bare earth of the empty lot behind the pavement; slabs before the cafe and along the fronts of 285Г
 [10,line([372,66.6],[428.6,62.6],[429,78],[374,83]),null,true],[2,line([447.6,58],[469.4,55.8],[469,59.4],[447.8,61.6]),null,true],[2,line([478,53],[508.4,48.6],[508.8,50.8],[477,55.4]),null,true],[2,line([509,51.8],[542.6,47],[542.8,49.5],[509.2,54.3]),null,true],[2,line([543,45.2],[564.6,42],[565,44.4],[543.2,47.5]),null,true],
 [2,band(564.6,571.4,past(KN,-.5),past(KN,5)),null,true],
 // south: one walk behind a verge; the second one of the map goes under the lawn
 [0,band(28,147,a=>walkS(a)-10.6,past(KS,.5)),null,true],[0,band(147,206,past(KS,-2),past(KS,.5)),null,true],[0,band(342,351,past(KS,-2.6),past(KS,.5)),null,true],[2,band(26,143,a=>walkS(a)-2.9,walkS),null,true],
 // the pale slabs before 308, where a low wing stood until 2023
 [2,line([148,-3.6],[168.6,-2.2],[184,-1.4],[199.6,-1.2],[199.6,14.6],[180,13.1],[160,11.1],[148,10.9]),null,true],
 // before the towers: a walk along the podiums, trees on earth in front of it
 [0,band(214,342,mix([[214,3.4],[252,4.4],[318,7],[342,9]]),past(KS,-6.2)),null,true],[2,band(212,344,mix([[212,-5.6],[222,-6.5],[251,-4.7],[258,-4.3],[311,0],[319,.7],[344,3.2]]),mix([[212,3.4],[252,4.4],[318,7],[344,9]])),null,true],
 // before the workshops slabs a few steps wide; the trees behind them stand on earth
 [2,line([371,11.7],[379.4,12.1],[390,13.7],[398,5.6],[404.6,7.1],[420,9.9],[431.8,8.5],[451,8.5],[451,11.4],[420,12.6],[400,13.4],[390,16.4],[371,14.6]),null,true],
 [0,line([469.6,3.4],[505.6,2],[505.6,KS(505)+.4],[487,KS(487)+.4],[469.6,KS(469.6)+.4]),null,true],[2,line([467.4,-2.8],[478,.5],[505.6,-.9],[505.6,2],[477,3.4],[466.4,-.2]),null,true],
 [0,line([516.4,3.4],[571,-7],[571,KS(571)+.4],[540,KS(540)+.4],[516.4,KS(516)+.4]),null,true],[2,line([516.4,.5],[532,-.9],[571,-9.8],[571,-7],[532,1.8],[516.4,3.4]),null,true]];
export const clear=[line([21,-10],[60,-12.8],[126,-9.6],[200,-1],[221,-6],[258,-3.6],[318,1.4],[352,4],[366,4],[400,4],[431,7],[452,7.6],[466,-2],[505,-1],[570,-13],[571,42.8],[543,49],[509,53.6],[476,58.4],[446,63],[428,80],[372,84],[346,71],[331,84],[294,80],[198,84.8],[188,84],[125,66],[84,63.6],[76,58],[49,47],[27,46]),line([466,-24],[506,-18],[532,-25],[545,-2],[466,2]),line([369,2],[470,4],[500,-20],[500,-49],[400,-50],[376,-8])];

// ---------------------------------------------------------------- what grows and stands there
const S='street',E='elm',B='birch';
export const trees=[
 // the green tunnel at the corner: elms that lean over the kerb, no two of one height
 [30.6,1.3,9.6,E],[33.8,1.8,10.8,E],[39.4,1.4,11.4,S],[43.2,2,9.2,E],[48.6,1.2,10.4,E],[52.4,1.9,8.6,E],[56.8,1.5,11,E],[62.3,1.7,9.8,E],[65.4,1.3,8.2,E],[70.9,1.9,10.2,E],[75.8,1.4,7.6,E],[36.4,8.8,8,E],[45,9.4,1.6,4],[71.6,9.2,1.4,4],
 // behind the stop, then between the cars of the shopping centre
 [96.4,10.4,8.6,E],[100.8,14.2,10.4,E],[106.6,12,9.2,E],[103.4,18.4,7.8,E],[109.4,9.6,1.8,4],[115.6,9.8,5.2,B],
 [152.6,4.2,12.4,E],[157.4,3.2,11,E],[162.2,5.4,14.2,S],[166.8,2.2,12.8,E],[171.4,4.8,15.4,S],[177.6,3.4,13.6,S],[183.4,1.7,11.4,E],[156.4,9,10.2,E],[169.6,9.2,12,E],[180.4,9,10.8,E],
 [204.4,3.8,18.4,S],[208.2,1.9,16.6,S],[212.6,4.4,19.2,S],[218.4,3,17.2,S],[222.6,1.6,11.4,E],[227.4,3.7,12.6,E],[237.8,1.8,13.4,E],[242.6,3.9,15.2,E],[247.8,2,12.2,E],[239.6,10,9.6,E],[222,9.6,10.4,E],
 [265.8,2.4,14,E],[269.6,4.2,11.6,E],[314.6,1.6,15.6,S],[318.8,2.2,12.6,E],[324.6,1.4,10.6,E],[322.4,9.6,9,E],
 // round crowns at the verge of the empty lot, bushes behind; elms round the cafe
 [373.4,1.7,8.2,E],[378.8,2.1,9.4,E],[389.2,11.4,6.8,E],[399.4,9.8,8.4,E],[408.6,13,7.4,E],[417.2,10.2,9.2,E],[383.6,13.6,2,4],[404,15.2,2.3,4],[423,12.6,1.9,4],
 [450.8,1.6,9.8,E],[455.4,1.9,11.6,E],[463.2,1.5,8.8,E],[471.4,2.6,12.8,S],[451.4,27.8,13.4,S],[458.6,29.8,15.6,S],[466.8,28.4,14.2,S],[473.2,26,12,E],
 // the poplar-like tree before 285Г and the bushes at Otarskaya
 [541.4,3.4,14.6,S],[566.4,6.4,3,4],[569.6,6.2,2.2,4],[568,8.4,7.4,E]].map(([a,o,...r])=>[...at(a,KN(a)+o),...r]).concat([
 // south: the clump before the showroom, birches and elms before the podiums
 [52.4,-3.2,13.4,E],[57.2,-1,15.2,S],[61.6,-4.6,12.2,E],[34.6,-6.2,14.4,S],[31.4,-13.4,16,S],[36.2,-19.6,13.2,E],
 [213.8,9.4,9.6,B],[217.4,7.2,11.2,B],[220.6,10.2,10.2,B],[225.8,8,14.6,E],[231.4,10.8,15.8,E],[236.2,7.2,13.2,E],[243.4,11.6,12,E],[249.6,8.4,6.4,3],[262.4,9.8,11.8,E],[268.8,12.8,13.8,E],[275.2,9.4,12.4,E],[281.6,13.6,14.6,E],[288.4,10.2,11.2,E],[294.8,13.8,13.4,E],[299.2,10,9.4,B],[304.6,14.2,15,E],[311.2,11.4,14.2,E],[317.6,15.6,13.2,E],[323.8,12.2,15.6,E],[330.4,16.2,14.4,E],[336.8,13,12.6,E],[340.4,17,11.4,E],
 // a wide crown by the blue wall, the two big ones before the checkered shop, the thicket before the corner
 [360.6,19.4,8.8,E],[420.8,15.4,7.2,E],[469.4,12.2,10.4,E],[474.8,9.4,15.8,E],[481.6,7.6,17.4,S],[488.4,9.8,14.6,E],[494.2,6.6,12.4,E],[501.4,8.4,13.6,E],[519.6,6.2,14.8,E],[524.8,4.4,12.6,E],[530.4,5.8,16.2,S],[536.2,2.8,11.8,E],[543.6,-2.4,1.7,4],[548.2,-1.2,2.2,4],[553.8,-3.4,1.8,4],[561.4,-3,2.4,4],[566.8,-5.2,1.6,4],[558.2,-1.6,7.4,E]].map(([a,b,...r])=>[...at(a,b),...r]));
/** the lamps with two arms: places by their shadows on the satellite */
const TWINS=[45,88.6,133,179,225,266.3,304,334.5,362.6,410.8,474,512.6,547.4];
export const median=[{x0:at(574,0)[0],x1:at(26,0)[0],a:Math.atan2(N[1],N[0]),at:TWINS.map(a=>at(a,MID(a)))}];
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=(NORTH+180)%360,WEST=HEAD(...U),EAST=(WEST+180)%360;
export const things=[[...at(86.8,43.6),SOUTH,'kiosk'],[...at(98.6,41.9),SOUTH,'bin'],[...at(100.8,45),SOUTH,'bench'],[...at(27.6,38.6),SOUTH,'bin'],[...at(224.6,57.4),SOUTH,'bin_stone'],[...at(440.6,KN(440.6)+3.4),SOUTH,'stop'],[...at(445.8,KN(445.8)+3),SOUTH,'bin'],[...at(511.6,51.2),SOUTH,'bin'],[...at(463,58.2),SOUTH,'bin'],
 [...at(24.6,37),EAST,'cabinet'],[...at(249,2.6),NORTH,'bench'],[...at(290.4,4.6),NORTH,'bench'],[...at(292.8,4.6),NORTH,'bin_stone'],[...at(326,5),NORTH,'bench'],[...at(467.4,1.2),NORTH,'bin'],[...at(189.8,56.8),SOUTH,'x_barrier'],[...at(121.4,56.6),SOUTH,'x_barrier']];
const SHEET=[[562.8,569.8]];
export const fences=[
 // hedges behind the northern walk and in the beds between the drives
 ...[[30,46.4],[50.4,77.4]].map(([a0,a1])=>fence(steps(a0,a1).map(a=>at(a,KN(a)+7.8)),2,1.15)),...[[129,185],[203,228],[237,251],[265.6,292.6],[314.6,326]].map(([a0,a1])=>fence(steps(a0,a1).map(a=>at(a,KN(a)+7.6)),2,.8)),
 // the wall of concrete slabs round the empty lot, the hedge of the corner house, the iron fence of the towers, the low wall round the slabs before 308
 fence(line([385,66.4],[404,65.2],[427.6,63.2]),1,2),fence(line([428.4,63.4],[429.4,77.6],[402,80.8],[374,83.4]),1,2.2),fence(line([28.6,-9.6],[40.6,-8.2]),2,1.1),fence(line([64,-8.6],[121,-4.6]),2,.9),fence(line([206.6,-3],[208.8,-28],[211,-62]),0,1.6),fence(line([200.4,-1],[200.2,-24]),1,.7),
 // solid only, draw() makes the picture: sheet iron beside the wheel shop, the blue wall, the gate walls of the southern car park
 ...SHEET.map(([a0,a1])=>({kind:5,h:2.3,P:line([a0+3,41.2],[a1,40.2])})),{kind:5,h:2.6,P:line([364.4,-2],[364.6,12.4],[370.9,12.6])},{kind:5,h:2,P:line([577.6,-13.4],[583.6,-15])}];
const row=(list,k=1,s=0)=>list.map(([a,b])=>{const j=Math.sin(a*7.3+b)*.06,d=s?U:N,e=s?N:U;return[...at(a,b),k*d[0]+j*e[0],k*d[1]+j*e[1]].map(v=>+v.toFixed(3))}),slant=(list,t)=>list.map(([a,b])=>[...at(a,b),...r2([N[0]*Math.cos(t)+U[0]*Math.sin(t),N[1]*Math.cos(t)+U[1]*Math.sin(t)])]);
export const cars=[
 // the long row of vans before the towers, close but with gaps, and what stands behind it
 ...slant([214.4,217.2,222.8,225.6,228.5,234,237,239.8,245.6,251.2,254,256.9,262.6,265.4,271,273.9,276.8,282.4,288,291,293.8,299.4,302.3,308,313.6,316.4,319.4,325,328,333.6,336.4].map(a=>[a,KS(a)-3.3]),.16),
 // north: before the shopping centre, before the car services
 ...row([[140,62],[143,62.2],[149,62.6],[158,63.4],[161,63.6],[172.4,64.6],[178.4,65.2],[146,71.2],[152,71.6],[155,71.8],[164,72.6],[170,73.2]],-1),...row([[204,66.6],[207,66.8],[213,67.4],[219,68],[222,68.2],[231,69],[237,69.6],[246,70.4],[207,75.4],[216,76.2],[225,77],[228,77.2],[240,78.2]]),
 ...row([[268,72.6],[271,72.8],[276.8,73.2],[279.8,73.4],[285.6,73.8],[291.4,74],[294.4,74.2],[277,67.4],[283,67.6],[289,67.8]]),...row([[306,73],[309,73.2],[312,73.2],[317.8,73.6],[323.4,73.8],[329.4,74],[340.4,73.2]]),
 // slanting before 285Г
 ...slant([483.6,486.6,489.6,495.2,498,501,506.6,509.6].map(a=>[a,KN(a)+4.2]),-.3),...slant([519,522,533.4,536.6].map(a=>[a,KN(a)+4.4]),.1),
 // south: before the corner house and the workshops
 ...row([[372.8,-3.2],[373.4,-6]],1,1),...row([[395.2,18],[400.8,17.8],[407,17.4],[409.8,17.4],[424.6,15.6]]),...row([[463.4,6.8],[463.8,3.8],[464.2,.9]],1,1)];
export const boards=[board(at(147.4,49.6),EAST,3,2),board(at(33,41),EAST,1,1),board(at(366.6,15.8),EAST,5,2)];
const ink=roadPaint(at),solid=(a0,a1,f)=>steps(a0,a1,20).slice(1).map((b,i,K)=>{const a=i?K[i-1]:a0;return ink.line([a,f(a)],[b,f(b)],.16)}),busN=past(KN,-3.4);
export const marks=[...ink.patch(58,KN(58)-4.2,7,1.3,.34),...ink.patch(96,KS(96)+3.2,6.4,1.7,.34),...ink.patch(172,MN(172)+2.6,9,1.2,.36),...ink.patch(236,KN(236)-1.8,5.6,1.8,.34),...ink.patch(286,KS(286)+4.4,8.2,1.1,.36),...ink.patch(371,KN(371)-5.2,10.4,1.4,.32),...ink.patch(428,KS(428)+2.4,6.8,2,.36),...ink.patch(492,MN(492)+2,7.6,1.2,.34),...ink.patch(546,KS(546)+5,5.4,1.6,.36),
 ...ink.crack([[116,KN(116)-1],[116.8,KN(116)-3.8],[116.2,KN(116)-6.6],[117.2,KN(116)-9]]),...ink.crack([[318,KS(318)+1],[319,KS(318)+4.2],[318.4,KS(318)+7]]),...ink.crack([[454,KN(454)-3],[459,KN(454)-4.6],[466,KN(454)-5]]),
 ...[[34,78],[128,184],[204,250],[266,340],[360,426],[450,476]].flatMap(([a,b])=>solid(a,b,busN)),...[62,150,240,330,410,462].flatMap(a=>ink.letter(a,KN(a)-1.7,-1))];

// ---------------------------------------------------------------- the picture
const NAVY=C('#24477f'),SKY=C('#2a63a3'),RED=C('#9c2a2e'),GLASS=[.055,.075,.09],SMOKE=[.035,.04,.045],SAND=C(TILE),BROWN=C('#5b3f33'),PALE=[.55,.54,.5],WHITE=[.68,.67,.64],OCHRE=C('#c99a2c'),TEAL=C('#2c9484'),AMBER=C('#d58f2e'),IRON=[.1,.105,.11];
/** a front of Edelweiss: piers of sand-coloured slabs from foot to roof, a brown column of loggias under a little gable between every two of them, sand-coloured loggias beside it, a deep eave. gables = middles along the wall, side = columns [middle, width] beside them */
function gabled(kit,W,{lv,h,from=1,gables,side}){
 if(!W)return;const{S}=kit,N3=[W.nx,0,W.nz];towerFront(kit,W,{lv,h,from,balconies:side,tone:[.4,.28,.19]});towerFront(kit,W,{lv,h,from,balconies:gables.map(u=>[u,4.6]),tone:[.2,.13,.1]});
 const y0=from>1?.7+(from-1)*(h-1)/lv:0;for(const u of[.5,W.L-.5])W.B(S.trim,u,(y0+h)/2,.3,1,h-y0,.6,SAND);W.B(S.trim,W.L/2,h-.35,.65,W.L,.9,1.3,SAND.map(v=>v*1.05));
 for(const u of gables){for(const g of[-1,1])W.B(S.trim,u+g*2.7,(y0+h+1.2)/2,.72,.7,h+1.2-y0,1.44,SAND);W.B(S.trim,u,h+1.7,.1,6.6,2.2,2.9,SAND.map(v=>v*1.08));
  const p=(e,y)=>W.at(u+e,y,1.57),dark=C('#5a3226');S.trim.quad(p(-2.2,h-1.6),p(2.2,h-1.6),p(2.2,h+.6),p(-2.2,h+.6),N3,null,dark);S.trim.quad(p(-2.2,h+.6),p(2.2,h+.6),p(0,h+2),p(0,h+2),N3,null,dark)}}
/** a front of City Plus: strips of sea green between windows, orange fields under some of them, a green crown at the ends of the wall */
function plus(kit,W,h,lv,seed=0){
 if(!W)return;const{S,hash}=kit,n=Math.max(1,Math.floor((W.L-.9)/2.9)),bw=(W.L-.9)/n,f=(h-1)/lv,top=.7+lv*f;
 for(let i=0;i<=n;i++){const r=hash(i*3+seed,W.L*2,41),e=i===0||i===n;if(r<.36||e){const y0=r<.2?.7+4*f:.7+f;W.B(S.trim,Math.min(W.L-.34,Math.max(.34,.45+i*bw)),(y0+top)/2,.05,e?.66:Math.max(.6,bw-2.2),top-y0,.1,TEAL)}}
 for(let i=0;i<n;i++)if(hash(i+seed,W.L,42)<.6)for(let k=2;k<lv;k++)if(hash(i*5+seed,k*3,43)<.82)W.B(S.trim,.45+(i+.5)*bw,.7+k*f+.3,.05,1.5,.5,.1,AMBER.map(v=>v*(.85+.25*hash(i,k,44))));
 W.B(S.trim,W.L/2,h-.3,.14,W.L+.2,.5,.3,TEAL.map(v=>v*.7))}
const POWER=[[[441,151,32,5],[513,-4.5,32,4.4],[605,-185,32,5]],[[433,104,24,2.7],[500,-67,24,2.7]],[[359,153,24,2.7],[391,67,0],[472,-77,24,2.7]],[[336.4,145,24,2.7],[446,-78,24,2.7]]];
export function draw(kit){
 const{S,X,Z,here,y,wire,rod}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),loc=(p,h)=>{const q=at(...p);return[q[0]-X,y(...q)+h,q[1]-Z]};
 const foot=(W,h,c)=>W.B(S.trim,W.L/2,h/2,.06,W.L,h,.14,c),free=(n,u,r=2.6)=>!DOORS.some(d=>d[0]===n&&Math.abs(d[1]-u)<r);
 // ---- City Plus and the two rows of shops before it
 for(const[n,s]of[['p2',1],['p2e',4],['p2w',7],['p3',11],['p3e',14],['p3w',17],['p1',21],['p1e',24],['p4w',29]])plus(kit,wall(n),29.4,9,s);
 {const W=wall('r');if(W){foot(W,.5,[.13,.12,.11]);W.B(S.met,W.L/2,4,.24,W.L+.1,.9,.4,[.06,.055,.05]);sign(kit,W,5,4.6,4,{text:'БУРГЕРЫ',color:C('#b5451c'),offset:.5,depth:.1});sign(kit,W,12,3.6,4,{text:'КОФЕЙНЯ',color:C('#3a2a20'),offset:.5,depth:.1});sign(kit,W,19,4.4,4,{text:'Дүкен 24/7',color:RED,offset:.5,depth:.1});for(const u of[8.5,15.6])showcase(kit,W,u,2,{bottom:.7,top:2.8,depth:.12,color:GLASS})}
  const V=wall('re');if(V){foot(V,.5,[.13,.12,.11]);showcase(kit,V,V.L/2,3.4,{bottom:.7,top:2.8,depth:.12,color:GLASS})}
  const Q=wall('q');if(Q){foot(Q,.5,[.2,.19,.17]);shopSigns(kit,wall,[['q',.3,Q.L-.3,3.75,0,TEAL,C('#8a8d8b'),NAVY,OCHRE,RED]]);for(const u of[9,17])showcase(kit,Q,u,2.2,{bottom:.8,top:2.7,depth:.12,color:GLASS})}
  const K=wall('qs');if(K){foot(K,.5,[.2,.19,.17]);showcase(kit,K,K.L/2,3.6,{bottom:.8,top:2.7,depth:.12,color:GLASS})}}
 // ---- 285: white sheets with standing seams, the red belt, red letters over the roof, a glazed entrance at the cut corner
 for(const n of['mf','me','mg','mi','mh','mx']){const W=wall(n);if(!W)continue;const h=n==='mx'?7.4:9.8;foot(W,.8,[.2,.2,.19]);for(let u=2.4;u<W.L;u+=2.4)W.B(S.met,u,h/2,.02,.05,h-1,.05,[.42,.41,.385]);W.B(S.met,W.L/2,5.2,.08,W.L+.1,1.3,.16,RED);W.B(S.met,W.L/2,h-.1,.12,W.L+.2,.4,.4,[.5,.49,.46])}
 {const W=wall('mf');if(W){W.B(S.met,W.L-9,10.4,-.1,17,2.4,.5,WHITE);wallText(kit,W,'СУПЕРМАРКЕТ',W.L-9,10.7,1.35,RED);for(const u of[8,20,30]){W.B(S.met,u,2.2,.1,4,3.6,.16,[.2,.2,.2]);showcase(kit,W,u,3.6,{bottom:.3,top:3.9,depth:.24,color:GLASS})}awning(kit,W,20,8,4.3,-2.2,RED)}
  const V=wall('mg');if(V){showcase(kit,V,V.L/2,V.L-1.6,{bottom:.3,top:4.3,depth:.24,color:GLASS});awning(kit,V,V.L/2,V.L-1,4.5,-2.4,RED)}}
 // ---- 285Б and the low grey service: rows of gates; the beige one: tall windows, a white board to the street, an orange one to the east; the lamps and tyres under their white board
 {const W=wall('b');if(W){foot(W,.5,[.25,.24,.22]);W.B(S.met,W.L/2,4,.12,W.L-1,.8,.2,NAVY);wallText(kit,W,'АВТОЗАПЧАСТИ',W.L/2,4,.55,WHITE,{offset:.26});for(const u of[4,10.6,17.2])showcase(kit,W,u,3.8,{bottom:.5,top:3.2,depth:.14,color:GLASS})}
  const V=wall('g');if(V){foot(V,.4,[.22,.21,.19]);for(const u of[1.8,8.9,13.2,21.4])if(free('g',u,3))rollShutter(kit,V,u,2.6,3,[.3,.31,.31]);shopSigns(kit,wall,[['g',.3,V.L-.3,4.1,0,C('#8a8d8b'),NAVY,OCHRE,RED]])}}
 {const W=wall('o'),V=wall('oe');for(const w0 of[W,V])if(w0){foot(w0,.6,[.2,.19,.17]);for(let u=1.5;u<w0.L;u+=1.5)w0.B(S.trim,u,4.6,.01,.03,7.6,.02,[.32,.28,.22]);for(const h of[1.9,3.4,6.2])w0.B(S.trim,w0.L/2,h,.01,w0.L,.03,.02,[.32,.28,.22])}
  if(W){for(const[h0,h1]of[[.5,3.6],[4.4,7.4]])for(const u of[3.4,8.7,14])showcase(kit,W,u,4.2,{bottom:h0,top:h1,depth:.14,color:GLASS});W.B(S.met,W.L/2,8.7,.3,W.L+.6,2,.6,WHITE);wallText(kit,W,'АВТОСЕРВИС',W.L/2,8.7,1,NAVY,{offset:.64})}
  if(V){V.B(S.met,V.L/2,8.7,.3,V.L+.6,2,.6,C('#e0661c'));wallText(kit,V,'АВТОСЕРВИС',V.L*.45,8.7,1,WHITE,{offset:.64});showcase(kit,V,4,2.6,{bottom:4.6,top:6.6,depth:.12,color:GLASS});showcase(kit,V,12.6,2.6,{bottom:4.6,top:6.6,depth:.12,color:GLASS});V.B(S.met,5,1.7,.06,3.6,3.4,.12,[.33,.33,.31]);V.B(S.met,12.4,1.7,.06,3.6,3.4,.12,[.33,.33,.31])}}
 for(const n of['s','se']){const W=wall(n);if(!W)continue;foot(W,.5,[.17,.14,.1]);W.B(S.met,W.L/2,4.3,.24,W.L+.5,1.7,.5,WHITE);for(let u=.7;u<W.L;u+=1.3)W.B(S.trim,u,1.8,.02,.04,3.4,.03,[.2,.15,.1]);
  if(n==='s')wallText(kit,W,'ШИНЫ',W.L/2,4.3,.95,RED,{offset:.52});else{W.B(S.met,W.L*.68,4.3,.52,W.L*.55,1.35,.08,SMOKE);wallText(kit,W,'АВТОСВЕТ',W.L*.68,4.3,.85,WHITE,{offset:.6});wallText(kit,W,'ШИНО',W.L*.2,4.68,.62,RED,{offset:.52});wallText(kit,W,'МОНТАЖ',W.L*.2,3.9,.62,RED,{offset:.52});for(const u of[4,8.4])showcase(kit,W,u,3,{bottom:.9,top:2.9,depth:.12,color:SMOKE})}}
 // ---- the cafe: pale boards, a dark fascia, windows in dark frames, two lanterns
 for(const n of['c','ce']){const W=wall(n);if(!W)continue;foot(W,.35,[.13,.12,.11]);for(let h=.6;h<3;h+=.3)W.B(S.trim,W.L/2,h,.01,W.L,.03,.03,[.3,.24,.17]);W.B(S.met,W.L/2,3.5,.35,W.L+.7,1,.7,[.05,.048,.046]);for(let u=2.4;u<W.L-1;u+=4)if(free(n,u)){W.B(S.trim,u,1.75,.05,2.5,1.75,.1,[.06,.05,.045]);showcase(kit,W,u,2.2,{bottom:1,top:2.5,depth:.16,color:GLASS})}
  if(n==='c')for(const u of[8.6,W.L-2])W.B(S.trim,u,2.4,.14,.16,.34,.16,[.7,.62,.42])}
 // ---- 285Г, the bar: brown boards below, a ribbon of windows between blue piers, the blue tin fascia with letters; its first bay is blue with a green window
 const ribbon=(W,u0,u1,h0,h1,step)=>{const n=Math.round((u1-u0)/step),l=(u1-u0)/n;for(let i=0;i<n;i++){const u=u0+(i+.5)*l;showcase(kit,W,u,l-.8,{bottom:h0,top:h1,depth:.1,color:[.19,.2,.18]});for(let k=1;k<4;k++)W.B(S.trim,u-l/2+.4+(l-.8)*k/4,(h0+h1)/2,.13,.07,h1-h0,.06,PALE);W.B(S.trim,u,h0+(h1-h0)*.62,.13,l-.8,.06,.06,PALE)}for(let i=0;i<=n;i++)W.B(S.met,u0+i*l,(h0+h1)/2,.16,.66,h1-h0+.2,.32,SKY.map(v=>v*.8))};
 for(const n of['ga','gae','gaw']){const W=wall(n);if(!W)continue;tinParapet(kit,W,{h0:7.4,h1:9.2,o0:.35,o1:.6,step:1.7,color:SKY,cap:SKY.map(v=>v*.6)});ribbon(W,.3,W.L-.3,5,7.3,5.2);
  if(n!=='ga'){foot(W,.6,[.15,.15,.15]);continue}
  const e=W.L-4.6;W.B(S.trim,e/2,2.35,.1,e,4.7,.2,BROWN);for(let h=.35;h<4.7;h+=.28)W.B(S.trim,e/2,h,.205,e,.025,.02,BROWN.map(v=>v*.5));for(const u of[3,8.4,19.4])if(free('ga',u,2.8)){W.B(S.trim,u,1.75,.22,3.6,2.7,.1,WHITE);showcase(kit,W,u,3.3,{bottom:.55,top:2.95,depth:.32,color:GLASS})}
  W.B(S.met,W.L-2.3,3.9,.16,4.4,1.7,.3,SKY);sign(kit,W,W.L-2.3,3.6,3.9,{text:'РЕСТОРАН',color:RED,height:.8,offset:.36});showcase(kit,W,W.L-2.3,3.6,{bottom:.5,top:2.9,depth:.16,color:[.05,.1,.05]});wallText(kit,W,'БАР',W.L*.62,8.3,1.1,WHITE,{offset:.62});wallText(kit,W,'КОФЕЙНЯ',W.L*.32,4.1,.5,WHITE,{offset:.26})}
 // the garages: five gates between striped posts, yellow and white letters on the blue belt
 {const W=wall('gb');if(W){ribbon(W,.4,W.L-5,5,7.1,4.9);W.B(S.met,W.L/2,7.7,.24,W.L,1.1,.5,SKY);W.B(S.met,W.L/2,4.1,.2,W.L,1.4,.4,SKY.map(v=>v*.85));
   for(let i=0;i<6;i++){const u=5.2+i*5,p=u+2.5;if(u<W.L-3){W.B(S.met,u,1.65,.05,3.7,3.3,.1,i%3===1?SMOKE:[.36,.37,.36]);if(i%3!==1)for(let h=.4;h<3.2;h+=.45)W.B(S.met,u,h,.105,3.6,.04,.02,[.2,.21,.21])}if(p<W.L)for(let k=0;k<6;k++)W.B(S.met,p,.25+k*.5,.18,.34,.5,.34,k%2?OCHRE:DARK)}
   wallText(kit,W,'ШИНОМОНТАЖ',W.L*.72,4.15,.7,OCHRE,{offset:.42});wallText(kit,W,'АВТОМОЙКА',W.L*.32,4.15,.7,WHITE,{offset:.42});wallText(kit,W,'ШИНЫ - ДИСКИ',W.L*.62,7.7,.75,WHITE,{offset:.5});
   W.B(S.trim,2,5,.8,4,.25,1.6,PALE);W.B(S.met,2,5.6,1.55,4,1.05,.06,C('#5b4033'));W.B(S.met,2.1,1.6,.05,3.6,3.2,.1,WHITE);showcase(kit,W,2.1,3,{bottom:.5,top:2.7,depth:.16,color:GLASS});sign(kit,W,2.1,3.4,3.35,{text:'КОФЕЙНЯ',color:DARK,height:.7,offset:.14})}}
 // the wheel shop: four white shutters, black boards over them, red letters on the cream front
 {const W=wall('gc');if(W){foot(W,.3,[.2,.19,.17]);for(const u of[3.1,8.2,14.1,19.2])rollShutter(kit,W,u,4.1,3,[.6,.6,.585]);W.B(S.met,11.15,1.1,.05,1,2.15,.1,WHITE);W.B(S.met,W.L/2,3.62,.2,W.L-.4,.55,.24,SMOKE);wallText(kit,W,'АВТОМОЙКА - ШИНОМОНТАЖ',W.L/2,3.62,.34,RED,{offset:.34});W.B(S.trim,W.L/2,5.9,.12,W.L+.3,.3,.4,C('#d8c9a3'));wallText(kit,W,'ШИНЫ - ДИСКИ',W.L/2,4.95,.95,RED,{offset:.16})}
  const V=wall('gcw');if(V)foot(V,.4,[.2,.19,.17])}
 for(const[a0,a1]of SHEET)tinFence((a,b)=>place(a,41.2-(a-a0)*.14),a0+.3,a1,0,{h:2.4,color:C('#6d7073'),side:-1,seed:3});
 // ---- 11А: the brick porch house under a blue edge, the clinic with a blue crown, bands on its tower, the showroom: graphite sheets over a wall of glass
 for(const n of['h','he']){const W=wall(n);if(!W)continue;foot(W,.4,[.14,.1,.08]);W.B(S.met,W.L/2,4.35,.55,W.L+1,.8,1.1,NAVY);for(let u=2.6;u<W.L-1;u+=3.6)showcase(kit,W,u,2,{bottom:1.1,top:2.9,depth:.12,color:GLASS})}
 for(const n of['k','kn']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,11.3,.3,W.L+.4,1.8,.6,NAVY);W.B(S.met,W.L/2,4,.1,W.L,.5,.2,NAVY);if(n==='k'){wallText(kit,W,'МЕДЦЕНТР',W.L-8,11.3,1.1,WHITE,{offset:.64});awning(kit,W,W.L-20,9,3.2,-3,NAVY)}}
 {const W=wall('t');if(W)for(const u of[2,W.L-2])W.B(S.met,u,16,.08,2.2,25,.16,NAVY)}
 for(const n of['a','ae','aw']){const W=wall(n);if(!W)continue;foot(W,.5,[.12,.12,.125]);W.B(S.met,W.L/2,7.5,.3,W.L+.6,2.5,.6,[.115,.125,.135]);for(const h of[6.9,7.5,8.1])W.B(S.met,W.L/2,h,.61,W.L+.6,.04,.03,[.05,.055,.06]);const l=n==='a'?W.L-1:W.L*.5,m=n==='ae'?W.L*.7:n==='aw'?W.L*.3:W.L/2;showcase(kit,W,m,l,{bottom:.6,top:6.2,depth:.14,color:[.045,.065,.075]});const k=Math.round(l/2.6);for(let i=0;i<=k;i++)W.B(S.met,m-l/2+i*l/k,3.4,.2,.09,5.6,.12,IRON);for(const h of[2.4,4.3])W.B(S.met,m,h,.2,l,.09,.12,IRON)}
 // ---- 308: white, a green belt under the roof, the red board of the notary and small ones beside it
 for(const n of['n','ne']){const W=wall(n);if(!W)continue;foot(W,.4,[.22,.22,.21]);W.B(S.met,W.L/2,6.6,.2,W.L+.3,.7,.4,C('#1f5b4c'));if(n==='n'){W.B(S.met,W.L/2,3.4,.14,W.L-.4,.8,.24,WHITE);wallText(kit,W,'НОТАРИУС',4,3.4,.62,RED,{offset:.3});W.B(S.met,11,3.4,.3,5.4,.7,.1,C('#2f8a4c'))}else{sign(kit,W,8,6,3.4,{text:'Телефоны • Ремонт',color:RED,height:.8});wallText(kit,W,'НОТАРИУС',17,3.4,.62,RED,{offset:.14})}}
 // ---- Edelweiss: the towers by their gables, the podiums by bands of dark glass and the letters on the roof
 gabled(kit,wall('e5'),{lv:12,h:39.6,gables:[13.4],side:[[8.4,3.6],[18.4,3.6],[4,2.8],[23,2.8]]});gabled(kit,wall('n5'),{lv:12,h:39.6,from:5,gables:[10],side:[[4.8,3],[15.2,3]]});gabled(kit,wall('n3'),{lv:12,h:39.6,gables:[14,39],side:[[8.4,4],[19.6,4],[26.5,5],[33.4,4],[44.6,4]]});
 gabled(kit,wall('e3'),{lv:12,h:39.6,from:5,gables:[9],side:[[4,3],[14,3]]});gabled(kit,wall('w3'),{lv:12,h:39.6,from:5,gables:[9],side:[[4,3],[14,3]]});gabled(kit,wall('n1'),{lv:12,h:39.6,from:5,gables:[10.2],side:[[5,3],[15.4,3]]});gabled(kit,wall('w1'),{lv:12,h:39.6,from:5,gables:[13],side:[[8,3.4],[18,3.4],[22.6,2.6]]});
 for(const[n,H]of[['u4',15.2],['u4e',15.2],['u2',13.6],['u2w',13.6]]){const W=wall(n);if(!W)continue;foot(W,1.1,BROWN);for(let h=2;h<H;h+=1.2)W.B(S.trim,W.L/2,h,.012,W.L,.03,.03,SAND.map(v=>v*.6));for(let u=1.8;u<W.L;u+=1.8)W.B(S.trim,u,H/2,.012,.03,H-1,.03,SAND.map(v=>v*.6));W.B(S.trim,W.L/2,H+.1,.1,W.L+.2,.4,.6,SAND.map(v=>v*1.1));
  for(const[h0,h1]of[[1.1,3.7],[5.2,9.6]]){showcase(kit,W,W.L/2,W.L-2,{bottom:h0,top:h1,depth:.16,color:SMOKE});for(let u=1;u<=W.L-.9;u+=(W.L-2)/Math.round((W.L-2)/2.1))W.B(S.met,u,(h0+h1)/2,.18,.08,h1-h0,.06,[.12,.09,.075])}
  for(let u=3;u<W.L-1;u+=4.4)showcase(kit,W,u,.9,{bottom:11.2,top:12.1,depth:.08,color:SMOKE});W.B(S.trim,W.L/2,4.45,.5,W.L*.6,.3,1,BROWN);
  if(n==='u4'){const L={...W,at:(u,h,o)=>W.at(u,h,o-.5)};wallText(kit,L,'ҰСТАЗДАР ҮЙІ',W.L*.26,16.4,1.25,C('#d7dde0'),{offset:0});wallText(kit,L,'ДОМ УЧИТЕЛЯ',W.L*.76,16.4,1.25,C('#4f8fc4'),{offset:0});for(let u=1.6;u<W.L-1;u+=3)rod(S.met,W.at(u,15.2,-.55),W.at(u,17,-.55),.04,STEEL);rod(S.met,W.at(1.6,15.8,-.55),W.at(W.L-1,15.8,-.55),.04,STEEL)}
  if(n==='u2')for(const u of[2,8,14,20,26])W.B(S.trim,u,7.6,.9,.5,15.2,1.8,SAND)}
 // ---- the workshops: the blue wall at the corner, a red front with dark gates, a skirt of brown tin over the row, the checkered shop, the cream house with red eaves and letters on its roof
 for(const[p,yaw,l]of[[[364.5,5.2],90,14.4],[[367.8,12.5],0,6.4]]){const q=place(...p,yaw);if(q){q.B(S.met,0,0,1.3,l,2.7,.1,C('#2566ad'),false);for(let k=0;k<=Math.round(l/2.4);k++)for(const g of[-1,1])q.B(S.met,-l/2+k*l/Math.round(l/2.4),g*.08,1.35,.1,2.8,.06,C('#1b4c86'),false);q.B(S.met,0,0,2.72,l,.12,.16,C('#1b4c86'))}}
 {const W=wall('x1');if(W){awning(kit,W,W.L/2,W.L,2.9,1.1,C('#7a3026'));sign(kit,W,W.L/2,5.4,3.6,{text:'ДҮКЕН • МАГАЗИН',color:NAVY,height:.7})}const V=wall('x2');if(V){V.B(S.met,V.L/2,1.6,.06,4,3.2,.12,[.24,.25,.25]);V.B(S.met,V.L/2,4,.12,V.L,1,.22,OCHRE);wallText(kit,V,'АВТОСЕРВИС',V.L/2,4,.6,DARK,{offset:.26})}}
 for(const n of['x3','x3e']){const W=wall(n);if(!W)continue;foot(W,.5,[.12,.06,.045]);W.B(S.met,W.L/2,4.6,.14,W.L+.2,1.1,.28,C('#c98a1e'));if(n==='x3'){wallText(kit,W,'ЗАМЕНА МАСЛА',W.L/2,4.6,.62,C('#5c1612'),{offset:.3});W.B(S.met,8,1.5,.05,2.4,3,.1,C('#2f6b4a'))}else W.B(S.met,W.L/2,1.5,.05,3.6,3,.1,SMOKE)}
 {const W=wall('x4');if(W){foot(W,.5,[.12,.11,.1]);awning(kit,W,W.L/2,W.L+.6,3.3,1.7,C('#4a3040'));for(let u=.2;u<W.L;u+=.7)rod(S.met,W.at(u,4.14,.14),W.at(u,3.17,1.72),.03,C('#38232f'));sign(kit,W,9.6,3.8,4.4,{text:'КӨЛІК ЖУУ • АВТОМОЙКА',color:OCHRE,height:.9,offset:.5});for(const u of[1.4,9.6,18])if(free('x4',u))showcase(kit,W,u,2.4,{bottom:.6,top:2.6,depth:.12,color:GLASS})}}
 for(const n of['x5','x5e']){const W=wall(n);if(!W)continue;tinParapet(kit,W,{h0:3.3,h1:5,o0:1.1,o1:-.3,step:1.1,color:C('#50392e'),cap:C('#3d2b23')});const m=Math.max(2,Math.round(W.L/4.4));for(let i=0;i<=m;i++)for(let k=0;k<6;k++)W.B(S.trim,Math.min(W.L-.3,Math.max(.3,i*W.L/m)),.28+k*.55,.12,.56,.54,.24,(i+k)%2?[.045,.043,.042]:WHITE);for(let i=0;i<m;i++){const u=(i+.5)*W.L/m;if(free(n,u))showcase(kit,W,u,2,{bottom:1,top:2.6,depth:.12,color:GLASS})}}
 {const W=wall('x7');if(W){foot(W,.4,[.2,.18,.15]);awning(kit,W,W.L/2,W.L,2.9,1.2,PALE);showcase(kit,W,2.6,2.2,{bottom:.8,top:2.5,depth:.12,color:GLASS})}const V=wall('x6');if(V){V.B(S.met,V.L/2,8.4,.45,V.L+1,.7,.9,C('#93302c'));wallText(kit,{...V,at:(u,h,o)=>V.at(u,h,o-.4)},'РЕСТОРАН',V.L/2,9.7,1.1,WHITE,{offset:0});for(const u of[4.4,V.L/2,V.L-4.4])rod(S.met,V.at(u,8.4,-.45),V.at(u,10.1,-.45),.04,STEEL);rod(S.met,V.at(4,9.2,-.45),V.at(V.L-4,9.2,-.45),.035,STEEL)}}
 // two walls of pale stone at the gate of the southern car park
 {const q=place(580.6,-14.2,-15);if(q){q.B(S.trim,0,0,.95,6,2,.3,C('#c9bb9b'),false);q.B(S.trim,0,0,2,6.2,.16,.42,C('#d8ccb0'));for(const u of[-3,3])gatePost(place(580.6+u*.97,-14.2-u*.26),C('#bba985'),.6,2.5)}}
 // ---- the power lines that cross the street here, by the map: lattice masts, one of concrete at the northern walk
 for(const M of POWER){const P=M.map(m=>at(m[0],m[1])),ends=M.map((m,i)=>{const n=M[i+1]||m,o=M[i+1]?m:M[i-1],yaw=-Math.atan2(n[0]-o[0],n[1]-o[1])*180/Math.PI,q=place(m[0],m[1],n[1]<o[1]?yaw+180:yaw);
   if(m[2])return pylon(q,{h:m[2],base:m[3]});if(!q)return[];q.rod(S.trim,[0,0,-.3],[0,0,17.6],.24,C('#a89f8b'));q.post(0,0,.4);return[[3.1,.66],[-3.1,.74],[2.6,.84]].map(([s,t])=>{const h=t*17.6;q.rod(S.met,[0,0,h],[s,0,h+.2],.05,IRON);q.rod(S.trim,[s,0,h+.2],[s,0,h-.9],.07,[.2,.3,.26]);return q.p(s,0,h-.9)})});
  for(let i=0;i+1<M.length;i++){const dx=P[i+1][0]-P[i][0],dz=P[i+1][1]-P[i][1],e=y(...P[i+1])-y(...P[i]);ends[i].forEach((p,k)=>{const T=(m,j)=>m[2]?[.62,.7,.8][j]*m[2]-1.1:[.66,.74,.84][j]*17.6-.9;wire(p,[p[0]+dx,p[1]+e+T(M[i+1],k)-T(M[i],k),p[2]+dz],4,.05,.9,12)})}}
 // ---- over and beside the road: the beam with cameras, the crossing, the turns, the forbidden stop, the yellow board of the works, frames at the stop, a blue table of lanes on the lamp
 cameraPortal(kit,at(30,KN(30)+1),at(30,MN(30)-1.4),{cams:[.2,.36,.52,.68],side:-1});crossingArm(place(568.4,KN(568.4)+.9));crossingArm(place(583,KS(578)-1.2,180));turnSign(place(141.6,MN(141.6)-1),{kind:'back'});turnSign(place(341.8,MN(341.8)-1),{kind:'back'});turnSign(place(358.8,MS(358.8)+1,180),{kind:'back'});turnSign(place(569.6,MN(569.6)-1),{kind:'back'});turnSign(place(170,MS(170)+1,180),{kind:'back'});
 noStopSign(place(35.6,KN(35.6)+.8));school40(place(447,KN(447)+.9));for(const a of[112.4,114.9,117.4])barFrame(place(a,KN(a)+4.6),2);
 {const q=place(436.4,KN(436.4)+.9);if(q){q.rod(S.met,[0,0,-.1],[0,0,3],.035,STEEL);q.post(0,0,.09);for(const g of[-1,1]){q.B(S.met,g*.03,0,2.65,.04,.8,.6,C('#1553a8'),true);q.B(S.met,g*.055,0,2.72,.02,.34,.42,WHITE,true);q.B(S.met,g*.07,0,2.76,.02,.16,.32,DARK,true)}}}
 {const q=place(88.6,MID(88.6));if(q){q.B(S.met,0,1.1,5.7,.08,3,1.6,C('#2a78b8'),true);for(let k=0;k<6;k++)q.B(S.met,-.05,1.1,4.6+k*.42,.03,.16,1.2-.14*(k%3),WHITE,true);q.B(S.met,-.05,1.1,6.98,.03,.24,.9,WHITE,true);for(const h of[4.6,6.8])q.rod(S.met,[0,0,h],[0,.4,h],.03,STEEL)}}
 {const q=place(432,MID(432));if(q){q.B(S.trim,0,0,4.3,.3,8.8,.3,[.42,.41,.38],false);q.post(0,0,.26)}}
 // ---- the dead tracks, the cables from lamp to lamp
 for(const[a0,a1]of RUN)for(const s of[0,1])deadTrack(kit,at,a0,a1,TRACK(s),{top:.11});
 for(let i=0;i<TWINS.length;i++){const p=[TWINS[i],MID(TWINS[i])],m=TWINS[i+1];if(!m||!here(...at(...p)))continue;const r=[m,MID(m)];wire(loc(p,7.1),loc(r,7.1),1,.09,.9,6);wire(loc(p,6.2),loc(r,6.2),1.5,.12,.13,6)}
}
