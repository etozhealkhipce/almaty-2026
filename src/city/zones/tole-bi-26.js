// Zone sayran: Tole bi from Otarskaya west towards Sain, the first half (448 m), both sides. Outlines and addresses: OpenStreetMap (December 2026). Looks, only looked at: KartaView drives 7187977 of 1 May 2023 and
// 6142089 of 22 September 2022 (both ride west on the northern half, 22 + 26 frames), a letting agent's picture of 293/1 from over the street, and the satellite for all that lies behind trees.
// Written by a = metres west of Otarskaya along the southern half of the road and c = metres to the north of it: at(a, c). The southern half has its kerbs near c = -6 and 4, the northern one near 15 and 25; between them lies
// a lawn with the tracks of the tram that stopped in 2015. Format: README.md here.
// On no picture: the front of 302Б behind its trees, 302 and the hall east of the pipes (roofs only), the tower Л behind the glass one, the yards. They are kept plain. The names on the boards are the general words of the game.
import {HALL} from './kit.js';import {C,r2,PALE,DARK,STEEL,tools} from './republic-parts.js';
import {five,fence,door,walls,awning,showcase,displayWindow,sign,streetObjects,roadSign,gatePost,roadPaint,tinParapet,heatPipe,deadTrack,laneMast,schemeBoard} from './street-kit.js';
const A=[-8409,1681],LEN=Math.hypot(427,135),U=[-427/LEN,135/LEN],N=[-135/LEN,-427/LEN];
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const strip=(a0,a1,c0,c1)=>[at(a0,c0),at(a1,c0),at(a1,c1),at(a0,c1)],line=(...P)=>P.map(p=>at(...p)),flat=P=>P.flat();
const HEAD=k=>(Math.atan2(k*N[0],-k*N[1])*180/Math.PI+360)%360,NORTH=HEAD(1),SOUTH=HEAD(-1);
// the lines of the map, read off every 10 m: a, kerb south, kerbs of the lawn, kerb north, the two edges of either pavement
const T=[[8,-2.4,7.9,20,30.1,-15.2,-10.3,32.6,35.4],[20,-4.1,6,18.5,28.6,-13.6,-7.6,31.2,33.8],[30,-4.9,5.1,17.3,27.4,-13.4,-7.6,30.1,32.8],[40,-5.1,4.9,16.5,26.5,-13.2,-7.7,29.1,32],[60,-5.5,4.6,15.9,26,-12.9,-8.1,27.7,31.2],[80,-5.8,4.2,15.6,25.7,-12.5,-8.4,27.4,30.9],
 [100,-6.1,3.9,15.5,25.6,-12.4,-8.7,27.8,30.8],[130,-6.4,3.6,15.4,25.5,-13.2,-9.1,28,31],[150,-6.4,3.6,15.3,25.4,-13.5,-9,28,31.1],[180,-6,4,15.2,25.3,-13.4,-8.6,27.8,31.2],[210,-5.5,4.5,15.1,25.2,-13.3,-8.1,27.8,31.3],[250,-5.6,4.5,14.8,24.9,-13.2,-8.1,27.5,31.4],
 [300,-5.6,4.5,14.5,24.6,-13.1,-8.2,27.2,31.7],[330,-5.7,4.4,14.3,24.4,-13.5,-8.3,26.9,31.9],[350,-6,4.1,14.1,24.2,-14,-8.6,26.8,31.7],[380,-6.4,3.6,13.9,23.9,-14.7,-9,26.5,31.5],[400,-6.9,3.1,13.7,23.8,-15,-9.5,26.4,31.4],[420,-7.4,2.6,13.3,23.4,-15.4,-10,26,31.1],[445,-8.1,1.9,12.5,22.6,-15.9,-10.5,25.2,30.5]];
const read=k=>a=>{let i=0;while(i<T.length-2&&T[i+1][0]<a)i++;const p=T[i],q=T[i+1];return p[k]+(q[k]-p[k])*(a-p[0])/(q[0]-p[0])};
const [KS,LS,LN,KN,WS0,WS1,WN0,WN1]=[1,2,3,4,5,6,7,8].map(read),MID=a=>(LS(a)+LN(a))/2;
/** a ring along the street between two of those lines */
const band=(a0,a1,f,g)=>{const K=[a0,...T.map(t=>t[0]).filter(a=>a>a0+1&&a<a1-1),a1];return[...K.map(a=>at(a,f(a))),...K.reverse().map(a=>at(a,g(a)))]};

// ---------------------------------------------------------------- houses
const vol=(one,ring,lv,h,o)=>({ring:flat(line(...ring)),kind:4,lv,h,k:10,sd:.7,shape:0,one:'tole-bi-26 '+one,...o}),box=(a0,a1,c0,c1)=>[[a0,c0],[a1,c0],[a1,c1],[a0,c1]],gone=(...P)=>P.map(p=>[...at(...p),{gone:true}]);
const TUFA='#b59f86',PINK='#dfb09c',CREAM='#cdbfa4',SLABS='#94887a';
export const houses=[...gone([85,60],[165,66],[280,65],[390,-80],[440,50]),
 // the two towers of 291/1: the southern one is glass from the ground up
 [...at(50,52),{lv:10,kind:4,k:5,sd:.62,wall:'#3f8796',h:33.5,shape:0,roof:'#8b8a84'}],[...at(24,65),{lv:9,kind:4,k:5,sd:.35,wall:'#587f8c',h:29.4,shape:0,roof:'#b9b3a4'}],
 // 291Б/1: six storeys of cream tiles, its narrow end to the street
 [...at(124,59),five('panel',{lv:6,kind:4,h:20.2,wall:'#d3c6aa',sd:.8,balconies:false,plinth:'#7c7468'})],
 // the long hall with a red roof west of the kiosk: a blind end of rough plaster
 [...at(396,70),HALL(9.8,'#96897a',{shape:2,roof:'#7a4035'})],
 // south: a plain hall behind the pipes, the blue house and 302 behind 302Б
 [...at(100,-120),HALL(11,'#a7a298',{sd:.7})],[...at(186,-110),{lv:3,kind:4,k:1,sd:.8,wall:'#2b97ea',h:12,shape:0,roof:'#77756f'}],[...at(248,-120),HALL(9.5,'#aaa396',{sd:.7})],
 [...at(200,-45),{lv:3,kind:4,k:10,sd:.3,wall:CREAM,h:11,shape:1,roof:'#b9bab2',plinth:C('#857a69')}]];
export const build=[
 // 291/1 Г: three storeys of warm stone under a parapet of tin, the hall of the works behind it
 vol('g',box(65.9,105,32.8,51.8),3,11.4,{wall:TUFA,roof:'#7f9496',entrances:[at(99.3,32.8)],plinth:C('#8a7a68')}),vol('g',[[65.4,51.95],[104.9,51.95],[103.6,120.4],[64.7,119.4]],1,8.6,{k:15,sd:.7,kind:7,wall:'#b3b1a6',roof:'#a3aaa6'}),
 // 291Б: pink, a storey of glass set back under the roof
 vol('b',box(140.2,191,57.1,76.4),3,10.6,{k:0,sd:.5,wall:PINK,roof:'#8f8f86',entrances:[at(165.6,57.1)],plinth:C('#9b7568')}),vol('b',box(143,188.6,58.6,75),4,14.1,{k:5,sd:.5,wall:'#69808a',shape:1,roof:'#90938a'}),
 // the light pavilion behind the spruces (satellite only)
 {ring:flat(line(...box(198.6,211.6,41.6,47.4))),kind:4,lv:1,h:3.5,k:8,sd:.5,wall:'#c9c4b7',shape:0,roof:'#b9bfc0'},
 // the canteen of plain sheets beside the drive
 {ring:flat(line(...box(228.8,237.8,33.6,37.6))),kind:4,lv:1,h:3.4,k:15,sd:.2,wall:'#cabd98',shape:0,roof:'#7a2f28'},
 // 293/1: five storeys of grey-brown slabs, a lower wing on either side
 vol('m',box(253.2,314.3,49.1,66.4),5,17.3,{sd:.3,wall:SLABS,shape:1,roof:'#4c423c',entrances:[at(262.2,49.1),at(293.6,49.1)],plinth:C('#6f665c')}),vol('m',box(253.4,304.4,66.6,77.8),4,13.9,{sd:.3,wall:SLABS}),
 vol('e',box(229.8,253,52.7,76.9),3,10.4,{wall:'#978b7e',shape:1,roof:'#c2c3bd',entrances:[at(247.6,52.7)]}),vol('w',box(314.5,331,57.5,85.5),3,10.6,{k:0,sd:.5,wall:'#69a84c',roof:'#4c4f50',entrances:[at(328.6,57.5)]}),
 // a white one-storey house, the sheds of the garages, the kiosk at the bus lane
 {ring:flat(line(...box(318.4,326.4,35.4,41.2))),kind:4,lv:1,h:3.3,k:8,sd:.5,wall:'#c4c0b5',shape:0,roof:'#6d6b66'},
 {ring:flat(line([344.6,35.2],[349.2,35.2],[353.4,35.2],[357.8,35.2],[357.8,41.6],[344.6,41.6])),kind:6,lv:1,h:3.3,k:4,sd:.4,wall:'#a5a39c',shape:0,roof:'#8f918e'},
 {ring:flat(line(...box(376.6,382.2,34,38))),kind:1,lv:1,h:3.3,k:15,sd:.2,wall:'#d9c264',shape:0,roof:'#4f6b5a'},
 // 299: four high storeys between ribs of concrete, the works behind
 vol('o',box(423.2,461.7,39.9,57.1),4,18.4,{k:7,sd:.4,wall:'#9a8f7f',roof:'#a9adac',entrances:[at(442.4,39.9)],plinth:C('#6f685d')}),vol('o',box(427.5,452,57.3,105.9),2,10,{k:15,sd:.2,kind:7,wall:'#a39a8a',roof:'#a6826f'}),
 // 304: pink plaster, a red band under the roof, the hall of the works behind
 vol('s',box(393.6,440,-46,-33.2),3,11.6,{k:0,sd:.5,wall:PINK,roof:'#57463e',entrances:[at(409,-33.2)],plinth:C('#8f6f64')}),vol('s',box(334.8,393.4,-62,-48),3,10.4,{k:0,sd:.5,wall:'#dcbda9',roof:'#9aa09a',entrances:[at(371,-48)],plinth:C('#8f7a6c')}),
 vol('s',[[334.7,-62.2],[393.5,-62.2],[393.5,-46.2],[444.3,-46.2],[444.3,-116.2],[334.7,-116.4]],1,9.8,{k:15,sd:.7,kind:7,wall:'#b2ada1',roof:'#9ea6a2'}),
 // the chimney of the heating plant beyond the piece, 100 m, seen from its first metre: concrete, then seven belts of red and white (measured on six frames)
 ...[[0,22,4.6],[22,60,4],...[0,1,2,3,4,5,6].map(i=>[60+i*5.7,60+(i+1)*5.7,3.4-i*.09,i%2])].map(([h0,h,r,w])=>({ring:Array.from({length:14},(_,i)=>at(551+Math.cos(i*Math.PI/7)*r,-125-Math.sin(i*Math.PI/7)*r)).flat(),kind:7,lv:1,h,...h0?{min:h0}:{},k:4,sd:.2,wall:w===undefined?'#aaa294':w?'#dcd8d0':'#b8492f',shape:0,roof:'#8d877c'}))];
export const fronts=[door(at(379.6,34),0),door(at(231.4,33.6),1),door(at(399,-33.2),31),door(at(430,-33.2),87),door(at(352,-48),26)];

// ---------------------------------------------------------------- the ground
/** car parks between the southern pavement and the houses: the map knows the first one only */
export const wide=[strip(104.6,138.6,-27.4,-14.2),strip(231,288.4,-32,-14.4),strip(333,382.6,-34.6,-15.6),strip(391,441,-25.6,-16.8)];
/** no ditch on any frame: a strip of grass behind a high kerb, open where one drives in; one lawn between the halves of the road, without the walks and ditches of the map */
const GRASS=[[9,101],[109,123],[134,141],[151,166.5],[176.5,215],[226,326.5],[344.5,373],[376,384],[389.5,404],[415.5,440.5]],OPEN=[[101,109],[123,134],[141,151],[326.5,344.5],[373,376],[384,389.5]];
const DRY=[[104,205.5],[214.5,330],[337.5,438]],track=s=>a=>MID(a)+(s?-1.95:2.2);
export const inlay=[
 ...GRASS.map(([a,b])=>[0,band(a,b,a=>KN(a)-.6,a=>WN0(a)-.04),null,true]),...OPEN.map(([a,b])=>[2,band(a,b,a=>KN(a)-.6,a=>WN1(a)-.3),null,true]),
 [2,band(287,438,WS0,a=>WS1(a)-.02),null,true],...[[10,288.4],[297.6,438.4]].map(([a,b])=>[0,band(a,b,a=>WS1(a)+.04,a=>KS(a)+.6),null,true]),
 [0,band(4,206.6,a=>LS(a)-.7,a=>LN(a)+.7),null,true],[0,band(213.6,440.6,a=>LS(a)-.7,a=>LN(a)+.7),null,true],
 // the beds of the tracks are drier than the lawn
 ...DRY.flatMap(([a,b])=>[0,1].map(s=>[10,band(a,b,a=>track(s)(a)-1.35,a=>track(s)(a)+1.35)])),
 // walks to the doors
 [2,strip(260.6,263.8,WN1(262)-.1,49)],[2,strip(292,295.2,WN1(294)-.1,49)],[2,strip(246.4,248.8,WN1(248)-.1,52.6)],[2,strip(228.2,238.4,WN1(233)-.1,33.6)],[2,strip(66,105,WN1(80)-.3,32.7)],[2,strip(375.4,383.4,WN1(380)-.1,33.9)],[2,strip(441,443.8,WN1(442)-.1,39.8)],[2,strip(327.4,330,WN1(329)-.1,57.4)],
 [2,strip(394,440,-33.1,-26)],[2,strip(350,373,-47.9,-35)]];
export const clear=[strip(5,441,-30,33.4),strip(28,441,-56,-29),strip(60,470,33,57)];

// ---------------------------------------------------------------- what stands on it
const S='street',E='elm',B='birch',OAK='oak';
const TREES=[
 // north: the huge poplar-like tree at the corner, little cypresses before the glass, spruces before 291Б, a chestnut, the tall row before 293/1, whitewashed trunks before 299
 [59.6,34.4,19.5,S],[14.6,37,4.3,3],[17.2,36.7,3.8,3],[22.4,37.2,4.6,3],[25.2,36.8,4,3],[62.8,26.8,7.6,B],[112.6,38.4,8.5,E],[117.4,36.6,7,E],
 [143.4,42.2,14.5,3],[149.2,36.6,12.5,3],[154.8,40.3,16.5,3],[158.9,46.4,13,3],[176.4,36.7,13.6,3],[181,39.2,17,3],[186.3,43.6,14.2,3],[190.4,37.3,15.8,3],[194.6,39.4,11.4,3],[203.2,36.4,12.5,OAK],[208.6,38.6,9,E],[214.4,36.9,10.5,OAK],
 [242.3,41.6,12,OAK],[256.8,35.8,18.5,S],[266.4,38.4,20,S],[271.2,35.3,17.4,S],[279.6,37.6,19.2,S],[286.8,41.2,9.6,E],[299.2,35.6,12.8,E],[304.6,39.7,10.4,E],[309.8,34.6,14.6,S],[315.4,43.4,12,E],[334.2,45,13.5,E],[329.9,34.1,8.2,B],[248.9,34.6,16.6,S],[262.8,43.6,13.8,E],[275.6,41.8,15.4,S],[290.4,36.2,16.8,S],[302.2,43.8,12.4,E],[320.6,33.4,13.8,S],[342.2,46.2,14.4,E],[349.8,47.4,15.6,S],[357.4,46.6,13.2,E],[362.8,49.8,16.2,S],[377.4,44.2,13.6,E],[383.8,47.6,15,S],[368.4,54.6,14.8,S],
 [341.4,33.4,17.5,S],[365.4,38.6,12,E],[371.5,43,14,E],[386.9,33.9,11.5,E],[392.2,34.9,8.4,B],[413.4,33.6,17.6,S],[418.3,33,16.2,S],[424.6,33.8,19,S],[431.2,33.1,15.4,S],[436.6,34,18,S],
 // south, along the kerb: birches, elms and old street trees with gaps
 [52.3,-6.9,8.4,B],[88.4,-7.3,12.4,E],[97.2,-7.1,14.6,S],[111.8,-7.8,9.8,B],[126.7,-7.7,11.6,E],[150.9,-7.8,13.4,S],[157.6,-7.6,12.2,B],[163.4,-8,14.4,B],[170.8,-7.4,12.8,E],[178.3,-7.5,15.6,S],[186.9,-7.1,13.8,E],[195.8,-7.2,16.4,S],[203.1,-6.8,11,B],[213.7,-7,12.2,E],[222.4,-6.7,14.2,S],[230.6,-7,12.9,E],[249.4,-6.8,12.8,B],[256.2,-7,14.2,B],[266.8,-6.7,13.4,B],[279.3,-6.9,11,E],
 [301.2,-6.9,14.2,S],[309.7,-7.1,12.4,E],[318.6,-6.8,13.2,S],[341.2,-7.4,9.2,E],[347.4,-7.2,12.4,B],[352.3,-7.6,14.2,B],[360.1,-7.4,10.4,E],[372.3,-7.7,12.6,S],[391.6,-8.1,13,B],[398.2,-8.4,11.4,B],[406.8,-8.3,14.2,B],[417.4,-8.8,9.4,E],[428.2,-9.1,12.4,E],
 [120.4,-7.4,10.6,B],[136.9,-7.9,13.2,E],[154.2,-7.3,10.4,E],[167.1,-7.7,11.6,B],[174.7,-7.8,13.7,B],[182.6,-7.2,11.4,B],[191.2,-7.6,12.6,B],[199.8,-6.9,13.6,E],[208.4,-7.1,14.8,S],[218.2,-7,11.8,B],[238.4,-7.2,11.2,E],[261.4,-7.1,11.7,E],[272.8,-7,14.6,S],[313.9,-7.4,11.2,B],[324.2,-7,12.2,B],[366.4,-7.3,13.4,B],[402.6,-8.2,12.2,B],[411.7,-8.6,12.8,B],[423.1,-9,13.8,S],
 // and behind the pavement
 [153.4,-22.8,13.2,S],[168.4,-27.2,13.6,S],[176.4,-15.6,12.4,E],[185.2,-19.8,15.4,S],[194.6,-26.4,12.8,E],[203.4,-15.8,14.6,S],[211.2,-19.6,15.2,S],[220.2,-27.4,14.2,S],[227.4,-23.2,12.4,E],[302.4,-34.4,12.8,S],[314.8,-31.2,14,S],[319.6,-41.2,12.2,E],[323.2,-27.8,13,S],[386.8,-38.4,11.6,E],[150.2,-30.6,12.2,S],[148.2,-44.6,13.4,E],
 [156.2,-16.8,14.6,S],[163.8,-20.6,12.2,E],[172.6,-17.4,15.8,S],[180.4,-23.2,11,E],[189.7,-16.6,14,E],[198.3,-21.8,16.2,S],[207.6,-17.2,12.8,E],[215.8,-23.4,13.6,S],[223.6,-17,11.6,E],[299.8,-19.4,13.8,E],[305.2,-27.8,15,S],[311.6,-17.2,12,E],[317.4,-24.6,14.6,S],[322.6,-33.4,11.8,E],[307.3,-37.6,13.2,E],[321.8,-17.4,10.4,B],[386.2,-19.6,12.6,E],[387.4,-29.8,10.8,S],
 [62.4,-39.6,12.6,E],[77.2,-44.8,14.2,S],[51.3,-46.2,11.4,E],[89.6,-37.2,9.8,E]];
/** bushes at the foot of the houses and between the tracks and the kerb */
const BUSH=[[66.8,26.9,1.4],[69.9,27,1],[243.6,34.6,2.2],[246,36.4,1.7],[311.6,33.2,1.6],[316.8,33.6,1.9],[354.4,33.7,2.3],[389.4,33.4,1.8],[108.4,34.8,2],[59.2,-15.2,1.6],[149.8,-16.2,1.8]].map(p=>[...p,4]);
export const trees=[...TREES,...BUSH].map(([a,c,...o])=>[...at(a,c),...o]);
/** lamps with two arms on the lawn: their places are read off the satellite by their shadows */
const TWINS=[28.5,60,89.5,117,148,186.5,225.5,252.5,282,311,341,370,403,434.5],post=a=>[a,MID(a)+.25];
export const median=[{x0:at(441,0)[0],x1:at(2,0)[0],a:Math.atan2(N[1],N[0]),at:TWINS.map(a=>at(...post(a)))}];
export const moveStops=[[-8568.7,1703.35,...at(147.2,29.6)]];
export const things=[[...at(143.8,29.4),SOUTH,'bin'],[...at(243.6,33.2),SOUTH,'cabinet_wide'],[...at(245.6,33.2),SOUTH,'cabinet'],[...at(268.8,32.6),SOUTH,'bin_stone'],[...at(353.2,32.4),SOUTH,'bin_stone'],[...at(420.6,31.9),SOUTH,'bin'],
 ...[[256.2,33],[267.6,33.1],[281.4,33],[290.2,33.2],[304.8,33],[12.4,35.9],[20,35.4],[30.2,34.8]].map(([a,c])=>[...at(a,c),SOUTH,'lamp'])];
/** gates and walls of sheet iron: from, to, across, height, colour */
const SHEETS=[[106.4,110.2,32.6,2.3,[.13,.15,.18]],[371.6,376.4,33.5,2.5,[.33,.35,.36]],[382.4,386.2,33.5,2.9,[.42,.44,.44]]];
export const fences=[
 // clipped hedges at the northern pavement
 ...[[[10,36],[38,33.4]],[[38,33.4],[56.8,32.5]],[[139.4,33],[167.4,33]],[[177.4,33],[199.8,33.1]],[[264.8,33.9],[291,33.9]],[[296.2,33.9],[307.6,33.9]]].map(P=>fence(line(...P),2,1.05)),
 // the steel gate and the white wall beside 291/1 Г, walls of concrete slabs, sheet iron round the garages
 fence(line([105.2,32.6],[106.2,32.6]),1,2.4),fence(line([110.4,32.6],[114.8,32.6]),1,2.4),fence(line([358,33.6],[371.6,33.4]),1,2.1),fence(line([239,33.6],[242.2,33.6]),0,2.2),
 fence(line([28.4,-30],[97,-30]),1,2.3),fence(line([104.6,-28.6],[126,-28.6]),1,2),
 // solid only, draw() makes the picture: the pipes
 ...SHEETS.map(([a,b,c,h])=>({kind:5,h,P:line([a,c],[b,c])})),...[line([100,-13.8],[100,-36.4],[124.8,-36.4],[127,-66])].map(P=>({kind:5,h:1.8,P}))];
const facing=(a,c,k)=>{const j=Math.sin(a*7.3+c)*.05;return[...at(a,c),k*N[0]+j*U[0],k*N[1]+j*U[1]].map(v=>+v.toFixed(3))};
export const cars=[...[52.2,61.4,64.3,68,71.4,86.2].map(a=>[a,-18.8,1]),...[45,58.2,62.3,66.1,75.4,80,87.3].map(a=>[a,-26.8,-1]),...[107.4,110.4,113.6,121,130.4].map(a=>[a,-17.2,1]),...[108.8,114.6,119.2,122.4,131.2,135].map(a=>[a,-24.4,-1]),
 ...[239,245.4,256.3,259.4,262.5,267.8,271.2,281.4].map(a=>[a,-17.6,1]),...[262.6,268,274.2].map(a=>[a,-29.2,-1]),...[345.4,353.2,356.1,366.8,371.4,376.6].map(a=>[a,-18.6,1]),...[341.2,350.4,355.4,360.2].map(a=>[a,-31.8,-1]),
 ...[396.4,400.2,404.4,409.2,413.3,416.8,421.4,425,429.2,436.6].map(a=>[a,-19.6,1])].map(p=>facing(...p));
const ink=roadPaint(at),solid=(a0,a1)=>{const o=[];for(let a=a0;a<a1;a+=20){const b=Math.min(a1,a+20);o.push(ink.line([a,KN(a)-3.4],[b,KN(b)-3.4],.16))}return o};
export const marks=[...[[36,3.4,3.2,1.9,.3],[70,20.4,5.2,1.3,.4],[118,-1.8,4.2,2.2,.32],[163,17.4,7.5,.9,.42],[199,.6,3,2.4,.34],[246,22.9,5.8,1.7,.36],[288,-3.2,6.4,1.1,.4],[326,18.2,2.8,2.2,.32],[366,1,4.6,1.6,.36],[411,16.4,8.4,.8,.42]].flatMap(p=>ink.patch(...p)),
 ...[[[52,25],[52.6,22.4],[52.1,19.2],[53,16.6]],[[138,-5.2],[138.8,-2],[138.2,1.4],[139,3]],[[232,17],[236.4,17.4],[241,16.8],[246.6,17.2]],[[384,-6],[384.7,-3],[384,.4]]].flatMap(ink.crack),
 ...solid(38,124),...solid(152,214),...solid(226,326),...solid(346,404),...[73,148,213,270,341,407].flatMap(a=>ink.letter(a,KN(a)-1.7,-1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
const WALL={g:onWall([85,42],[105,32.8],[65.9,32.8]),ge:onWall([85,42],[65.9,32.8],[65.9,51.8]),gw:onWall([85,42],[105,51.8],[105,32.8]),m:onWall([280,58],[314.3,49.1],[253.2,49.1]),k:onWall([233,35.6],[237.8,33.6],[228.8,33.6]),ke:onWall([233,35.6],[228.8,33.6],[228.8,37.6]),
 w:onWall([322,70],[331,57.5],[314.5,57.5]),kiosk:onWall([379,36],[382.2,34],[376.6,34]),b:onWall([165,66],[191,57.1],[140.2,57.1]),j:onWall([124,59],[132.5,46.5],[116.3,46.8]),
 s:onWall([416,-40],[393.6,-33.2],[440,-33.2]),se:onWall([416,-40],[393.6,-46],[393.6,-33.2]),sw:onWall([416,-40],[440,-33.2],[440,-46]),s2:onWall([364,-55],[334.8,-48],[393.4,-48]),n:onWall([200,-45],[156.1,-35],[260.5,-34.4]),ne:onWall([200,-45],[156.1,-60],[156.1,-35]),nw:onWall([200,-45],[260.5,-34.4],[260.6,-53.9])};
const TIN=[.4,.41,.4],RED=[.3,.05,.035],ORANGE=[.62,.13,.02],WINE=[.2,.04,.03],NAVY=[.02,.045,.17],GREEN=[.03,.2,.12],POLE=[.42,.41,.38],WOOD=[.2,.16,.12],IRON=[.1,.12,.13],GLASS=[.05,.075,.09];
export function draw(kit){
 const{S:M,X,Z,here,y,rod,wire}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{post:solidPost}=tools(kit);
 // ---- 291/1 Г: the parapet, a blue awning over the door at the west end, a strip of darker stone at the foot
 for(const k of['g','ge','gw'])tinParapet(kit,wall(k),{h0:10.5,h1:12.9,o0:.35,o1:.8,color:TIN});
 {const W=wall('g');if(W){awning(kit,W,5.7,3.6,2.95,1.5,[.05,.12,.24]);sign(kit,W,5.7,3.2,4.3,{text:'Ателье',color:DARK,height:.7});W.B(M.trim,W.L/2,.12,.05,W.L,.9,.12,C('#85745f'));W.B(M.met,30,6.2,.12,.11,8.6,.11,[.5,.48,.43])}}
 // ---- low black pavilion and a porch on white posts between the hedge and the glass tower
 {const q=place(50.2,38.6);if(q){q.B(M.met,0,0,1.55,13.2,3.1,3.6,[.045,.047,.05],false);q.B(M.met,0,0,3.18,13.8,.2,4.2,[.07,.07,.075]);for(let k=0;k<6;k++)q.Q(M.gl,[[-6+k*2.1,-1.83,.5],[-4.2+k*2.1,-1.83,.5],[-4.2+k*2.1,-1.83,2.7],[-6+k*2.1,-1.83,2.7]],[0,-1],GLASS);for(const u of[-4.8,-1.6,1.6,4.8])q.post(u,0,1.7)}
  const p=place(30.4,44);if(p){p.B(M.trim,0,0,3.3,7.4,.3,4.4,[.5,.49,.46]);p.B(M.met,0,-2.24,3.72,6.6,.56,.08,DARK);for(const u of[-3.3,-1.1,1.1,3.3]){p.B(M.trim,u,-1.9,1.55,.24,3.3,.24,PALE,false);p.post(u,-1.9,.2)}}}
 // ---- 291Б/1: brown belts between the rows of windows; 291Б: a white cornice under its glass storey
 {const W=wall('j');if(W)for(let i=1;i<6;i++)W.B(M.trim,W.L/2,.55+i*3.22,.04,W.L-.2,.62,.1,C('#8d7258'));const V=wall('b');if(V){V.B(M.trim,V.L/2,10.5,.22,V.L+.4,.34,.5,PALE);V.B(M.trim,V.L/2,3.95,.05,V.L,.2,.12,PALE)}}
 // ---- the barrier and gate posts of the drives
 for(const a of[127.6,137.4])gatePost(place(a,32.2),[.46,.45,.42],.42,1.15);for(const[a,c]of[[106,32.6],[110.6,32.6],[114.8,32.6]])gatePost(place(a,c),[.62,.61,.57],.5,2.5);gatePost(place(242.6,33.6),C('#96684a'),.6,2.3);
 // ---- the canteen: brick at the foot, posts between the sheets, a red tin awning, its board on the roof
 {const W=wall('k');if(W){W.B(M.trim,W.L/2,.35,.06,W.L,.9,.12,C('#83543f'));for(let k=0;k<=6;k++)if(k!==4)W.B(M.met,k*W.L/6,1.9,.08,.07,2.5,.1,WOOD);awning(kit,W,W.L/2,W.L+.6,2.75,1.5,RED);sign(kit,W,W.L/2,6.4,3.95,{text:'Асхана',color:PALE.map(v=>v*.9),height:.8,offset:.1,depth:.14})}const e=wall('ke');if(e){e.B(M.trim,e.L/2,.35,.06,e.L,.9,.12,C('#83543f'));awning(kit,e,e.L/2,e.L,2.75,.8,RED)}}
 // ---- 293/1: the long orange board of its canteen, two porches with flat dark roofs, slabs between the storeys, a lift house with aerials
 {const W=wall('m');if(W){W.B(M.met,36.4,4.1,.22,23.6,1.7,.26,ORANGE);sign(kit,W,36.4,9.4,4.1,{text:'Асхана',color:ORANGE,height:1.5,offset:.4,depth:.06});for(const k of[24.2,48.5])W.B(M.met,k,4.1,.37,.12,1.7,.06,PALE);
  for(const u of[20.7,52.1]){W.B(M.met,u,3.25,1.5,8.2,.42,3,[.075,.07,.066]);for(const e of[-3.6,3.6]){W.B(M.trim,u+e,1.35,2.5,.42,3.6,.42,C('#7d7368'));const p=W.at(u+e,0,2.5);solidPost(p[0],p[2],.3)}}
  for(let i=1;i<5;i++)W.B(M.trim,W.L/2,.6+i*3.26,.03,W.L,.1,.07,C('#6d6359'));W.B(M.trim,W.L/2,17.1,.3,W.L+.6,.24,.7,C('#4a413b'));
  W.B(M.trim,32,19.4,-7,8.6,2.6,4.6,C('#5a4e46'));for(const u of[29.4,30.2,34.6])rod(M.met,W.at(u,20.6,-6.4),W.at(u,24.6,-6.4),.05,STEEL)}
  const g=wall('w');if(g)g.B(M.trim,3.2,5.2,.06,6.2,10.4,.12,C('#d8c13e'))}
 // ---- the white wall of slabs with a row of round holes, red and grey doors of the garages
 {for(let k=0;k<5;k++){const q=place(359.4+k*2.7,33.55);if(q){q.B(M.trim,0,-.1,1.05,2.5,1.96,.1,[.6,.6,.57],false);for(let j=-2;j<3;j++){const f=(i,r)=>[j*.46+Math.cos(i*Math.PI/4)*r,-.17,1.78+Math.sin(i*Math.PI/4)*r];for(let i=0;i<8;i+=2)q.Q(M.trim,[[j*.46,-.17,1.78],f(i,.15),f(i+1,.15),f(i+2,.15)],[0,-1],[.13,.13,.125])}}}
  const q=place(347,35.2);if(q){q.B(M.met,0,-.1,1.25,3.6,2.6,.12,[.17,.04,.033],false);q.B(M.met,0,-.18,1.25,.06,2.6,.05,WINE,false)}for(const a of[351.6,355.6]){const p=place(a,35.2);if(p){p.B(M.met,0,-.1,1.25,3,2.5,.12,IRON.map(v=>v*2.6),false);p.B(M.met,0,-.18,1.25,.06,2.5,.05,IRON,false)}}}
 for(const[a,b,c,h,col]of SHEETS){const q=place((a+b)/2,c),l=b-a,n=Math.round(l/.3);if(q){q.B(M.met,0,0,h/2,l,h,.05,col,false);for(let k=0;k<n;k++)for(const s of[-1,1])q.B(M.met,-l/2+(k+.5)*l/n,s*.03,h/2,.13,h-.04,.03,col.map(v=>v*(k%5?.86:.7)),false)}}
 // ---- the kiosk: a green awning, a blue board over it
 {const W=wall('kiosk');if(W){awning(kit,W,W.L/2,W.L+.5,2.75,1.2,GREEN);sign(kit,W,W.L/2,3.4,3.9,{text:'Дүкен 24/7',color:NAVY,height:.8,offset:.1,depth:.14})}}
 // ---- 304: the red band under the roof, dark boards over the shops, a white canopy at the eastern part
 for(const k of['s','se','sw'])tinParapet(kit,wall(k),{h0:10.3,h1:12,o0:.14,o1:.16,step:1.6,color:C('#a5473c')});
 {const W=wall('s');if(W){W.B(M.met,W.L-9.5,3.7,.2,13,1.05,.3,NAVY);sign(kit,W,W.L-9.5,6.2,3.7,{text:'ДҮКЕН • МАГАЗИН',color:NAVY,height:.9,offset:.42,depth:.06});for(const u of[W.L-14.2,W.L-6])displayWindow(kit,W,u,3.4,{trade:'showcase'});awning(kit,W,15.4,4.6,3.15,-2.2,PALE)}
  const V=wall('s2');if(V){tinParapet(kit,V,{h0:9.6,h1:10.9,o0:.14,o1:.16,step:1.6,color:C('#a5473c')});awning(kit,V,36.2,9,3.2,-2.6,PALE)}}
 // ---- 302Б: a dark red band under the roof, the tall window of the staircase in its eastern end
 for(const k of['n','ne','nw'])tinParapet(kit,wall(k),{h0:10.1,h1:11.5,o0:.14,o1:.16,step:2.2,color:C('#8f4438')});
 {const W=wall('ne');if(W){W.B(M.trim,16.4,5.6,.05,3.5,8.2,.14,PALE.map(v=>v*.8));showcase(kit,W,16.4,2.9,{bottom:1.9,top:9.3,depth:.2,color:GLASS});for(const h of[3.75,5.6,7.45])W.B(M.met,16.4,h,.22,2.9,.08,.08,PALE);W.B(M.met,16.4,5.6,.22,.08,7.4,.08,PALE)}}
 // ---- the heating mains: up out of the ground beside the pavement, to the south, then along the works
 for(const[o,r]of[[-1.5,.46],[0,.5],[1.55,.42]])heatPipe(kit,[[...at(100+o,-14.2),-.6],[...at(100+o,-14.25),1.25],[...at(100+o,-36.4-o),1.25],[...at(126+o,-36.4-o),1.25],[...at(127.6+o,-68),1.25]],r);
 // ---- the lawn between the halves: dead tracks, masts of concrete that carried their wire, cables from lamp to lamp
 for(const[a,b,s]of[[106,204,0],[104,199.5,1],[219,328.5,0],[216,322,1],[340,436,0],[346,398,1],[403,438.5,1]])deadTrack(kit,at,a,b,track(s));
 for(const[a,h]of[[12,8.6],[131.4,8.8],[266.5,8.9],[297,8.7],[386.6,8.8]]){const q=place(a,MID(a)+.3);if(q){q.B(M.trim,0,0,h/2-.1,.3,h,.3,POLE,false);q.post(0,0,.26)}}
 for(let i=0;i<TWINS.length;i++){const p=at(...post(TWINS[i])),n=TWINS[i+1];if(!here(...p))continue;const q=place(...post(TWINS[i]));if(q&&i%3===1)q.B(M.met,0,-.22,2.5,.36,.5,.26,[.5,.5,.48],true);if(!n)continue;const r=at(...post(n)),e=(v,h)=>[v[0]-X,y(...v)+h,v[1]-Z];wire(e(p,7.1),e(r,7.1),.8,.09,.9,6);wire(e(p,6.1),e(r,6.1),1.3,.14,.13,6)}
 // ---- bare poles at the northern kerb, two of them with a lamp; none stands straight
 for(const[a,lean,lampOn]of[[97.4,.1,1],[118.6,-.05,0],[164.2,.55,0],[231.6,.15,0],[262.8,-.2,1],[322.4,.1,0]]){const c=KN(a)+1.1,q=place(a,c);if(!q)continue;q.rod(M.trim,[0,0,-.2],[lean,.04,8.6],.1,lampOn?POLE:WOOD.map(v=>v*1.5));q.post(0,0,.2);if(lampOn){q.rod(M.met,[lean*.9,0,8.2],[lean*.9,-1.7,9],.035,STEEL);q.B(M.met,lean*.9,-1.95,9,.22,.12,.6,[.45,.45,.43],true)}}
 // ---- signs
 laneMast(place(433.6,KN(433.6)+1.1),{reach:7.4});schemeBoard(place(412.8,KN(412.8)+1.3));roadSign(place(449.4,LN(445)-.9),{h:2.6});roadSign(place(449.4,LS(445)+1),{h:2.6,g:1});roadSign(place(438.6,KS(438.6)-1),{h:2.6,g:1});
}
