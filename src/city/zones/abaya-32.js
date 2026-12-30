// Zone mikro: Abai avenue between Yassaui street and Taitory batyr street, both sides, 505 m, piece 32 of 34. Outlines, addresses, walks, the footbridge: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 7627673 (3 August 2023, westwards on the northern half; its places lag 15 m behind, half the picture has the tangent .64), the satellite picture of Esri (later than the drive: the median is planted, the new houses stand).
// Written by a = metres west of Yassaui along the line of the piece and b = metres north of it: at(a, b). The lawn between the halves lies from b = 8 to 3 at the start and from -1 to -6 at the end.
// On no picture from the ground: everything built after 2023 (the white block of seven storeys, the three slabs of nine, the finished front of the office with the blue roof, the pale stele, the little park), the southern walk. They are kept plain: outline, height by the shadow and colours come from above.
import {C,r2} from './republic-parts.js';
import {modern,fence,bench,bin,walls,streetObjects,roadPaint,roadSign,turnSign,castFence,pylon,lowWall,treeStakes,panelJoints,showcase,awning,trussWalk,barrelCover,legPair,riverSign,archHall} from './street-kit.js';
const O=[-9770,4814],LEN=Math.hypot(489,128),U=[-489/LEN,128/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const NO=HEAD(0,1),SO=HEAD(0,-1),WE=HEAD(1,0),EA=HEAD(-1,0);
/** b of a line of knots [a, b] at a */
const along=K=>a=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]];return p[1]+(q[1]-p[1])*Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])))};

// ---------------------------------------------------------------- houses
export const houses=[
 // south: the brown cottage behind the building site, the brick house under a violet roof, the green roof behind it, three new slabs of two sections
 [...at(109,-50),{lv:1,h:4.4,wall:'#a8957c',shape:2,roof:'#6a4c3d'}],[...at(240,-58),{lv:2,h:7.2,wall:'#a48a6d',shape:1,roof:'#474a70',plinth:C('#7a6a58')}],[...at(265,-76),{lv:2,h:7,wall:'#bdb29c',shape:1,roof:'#3b4a48'}],
 ...[[420,-104,'#d3d2cb'],[469,-108,'#d8d3cc'],[520,-112,'#cfd1cf']].map(([a,b,wall])=>[...at(a,b),modern({lv:9,h:27.4,shops:0,wall,roof:'#7b8481',plinth:'#6d6f6e'})]),
 // north: the white block, two cottages at the walk, the red roof; the office with the blue roof takes the place of a cottage
 [...at(102,60),modern({lv:7,h:22,shops:0,entrances:[at(94,52.1),at(110,51.9)],wall:'#d5d2c9',sd:.3,roof:'#4f5557',plinth:'#8a857b'})],[...at(143,51),{lv:1,h:4.2,wall:'#c4b697',shape:1,roof:'#a89c8a'}],[...at(179,61),{lv:2,h:6.4,wall:'#cfc8b8',shape:2,roof:'#a5a39a'}],[...at(175,76),{lv:2,h:7,wall:'#b7a68c',shape:1,roof:'#474f50'}],
 [...at(261,78),{gone:true}],[...at(293,66),{lv:1,h:4.2,wall:'#c8bca6',shape:2,roof:'#b23a38'}],[...at(317,69),{lv:1,h:4.2,wall:'#b8ad99',shape:2,roof:'#a39c90'}]];
const vol=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),kind:4,lv:1,shape:0,...o});
export const build=[
 // the office of four storeys: brown walls, a band of glass in the middle of the front, a wide eave (a shell in 2023, under its blue roof on the satellite picture)
 vol(247,275,58,86,{lv:4,h:13.4,k:12,sd:.4,wall:'#9c8a76',roof:'#5b8596',plinth:C('#6f6355'),entrances:[at(261,58)]}),
 // the low walls of the hall of bent sheets
 {ring:line([117.5,-59],[159,-51.2],[160.4,-65],[118.9,-72]).flat(),kind:7,lv:1,h:1.6,k:4,sd:.2,wall:'#9aa0a0',roof:'#8f9696',shape:0,blind:()=>true}];

// ---------------------------------------------------------------- the ground
/** the kerbs of both halves as the satellite picture shows them: four lanes each, a pocket at the northern stop, no fourth lane between the footbridge and the gap */
const NK=[[24,22.6],[30,23.3],[62,23.2],[120,22.5],[210,21.8],[258,21.8],[264,20.6],[282,17.3],[325,16.4],[331,17.4],[337,19.3],[345,19.6],[400,18.8],[455,16.8]],NM=[[26,9.2],[34,7.9],[100,7.5],[135,7],[250,6.4],[280,5.4],[333,5],[345,4.4],[376,3.4],[400,2.2],[440,.2],[460,-1.4],[480,-2.9],[500,-4.3],[512,-5.1]];
const SM=[[24,3.3],[34,4.1],[45,4],[100,3],[130,2.5],[180,1.9],[250,1.1],[280,0],[333,-.7],[345,-1],[376,-1.9],[400,-2.4],[440,-4],[470,-5.2],[500,-6.2],[505,-6.6],[512,-9.9]],SK=[[26,-9.6],[45,-10],[100,-12.4],[116,-13.6],[126,-13.4],[230,-14.7],[258,-14.7],[264,-13.6],[272,-12.9],[300,-13],[328,-13.4],[336,-13.8],[345,-16.2],[347,-16.7],[400,-18.6],[455,-20.2],[461,-20.5]];
const nk=along(NK),nm=along(NM),sm=along(SM),sk=along(SK);
export const wide=[line(...NK,[461,18],[468,14.6],[474,13],[480,12],[500,10.2],[505,9.4],[511,6.6],...[...NM].reverse()),line(...SM,[512,-12.5],[466,-12.5],...[...SK].reverse()),strip(334.5,345,-2.5,7),
 // the car park before the office
 line([199,47.6],[217,48.2],[236,46],[249,43.6],[251,45.6],[270,48.8],[270,57],[246,57],[245,59.6],[199,59.6])];
const cut=(a0,a1,s=40)=>{const n=Math.max(1,Math.round((a1-a0)/s));return Array.from({length:n},(_,i)=>[a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n])};
/** a verge from kerb to kerb or walk; it reaches under the asphalt a little, which stays */
const verge=(k,a0,a1,lo,hi,c=null)=>cut(a0,a1).map(([p,q])=>[k,line([p,lo(p)],[q,lo(q)],[q,hi(q)],[p,hi(p)]),c,true]),flat=b=>()=>b,SLABS=[168,164,154,255],RED=[150,92,74,255];
const disc=(a,b,r,n=12)=>line(...Array.from({length:n},(_,i)=>[a+Math.cos(i*Math.PI*2/n)*r,b+Math.sin(i*Math.PI*2/n)*r]));
export const inlay=[
 // the middle: pale slabs before the junction, a planted lawn behind them, concrete over the river
 ...verge(2,24,132.5,a=>sm(a)-.6,a=>nm(a)+.6,SLABS),...verge(0,132.5,334.5,a=>sm(a)-.6,a=>nm(a)+.6),...verge(0,345,377,a=>sm(a)-.6,a=>nm(a)+.6),...verge(2,377,402,a=>sm(a)-.6,a=>nm(a)+.6,SLABS),...verge(0,402,512,a=>sm(a)-.6,a=>nm(a)+.6),
 // north: one lawn between the kerb and the cycle path, neither ditch nor second walk
 ...verge(0,26,62.4,a=>nk(a)-.8,flat(28.9)),...verge(0,72,211,a=>nk(a)-.8,flat(28.7)),...verge(0,218.4,230,a=>nk(a)-.8,flat(28.2)),...verge(0,258.6,334,a=>nk(a)-.8,flat(24.6)),
 [0,line([474,12.4],[500,9.6],[507,8.6],[507,16.4],[490,18],[478,19.6],[474,16]),null,true],
 // the platform of the stop, the walk at the rail over the river, the square with its beds, the walk to Taitory batyr
 [2,strip(230,258.6,21,36),null,true],[2,line([329,24],[337,18.6],[345,18.8],[400,18],[455,16],[459,18.4],[462,20.6],[462,24],[420,25],[400,25.2],[345,25.6],[329,28.6]),null,true],
 [2,line([418,23],[462,23],[463,27],[458,31],[437,33.2],[418,34.3]),null,true],[0,line([422.8,23.6],[427.8,23.4],[427.8,30],[422.8,30.2]),null,true],[0,line([438,22.8],[454,22.4],[459.4,24.6],[459,26.6],[454,27.8],[438,28.8]),null,true],
 [2,line([462,23],[470,25.7],[480,26.4],[502,26.4],[505,30.5],[473,31],[463,27]),null,true],
 // a way from the drive to the doors of the white block
 [2,strip(66,112,46.4,48.6),null,true],[2,strip(92.8,95.2,48.4,52.3),null,true],[2,strip(108.8,111.2,48.4,52.1),null,true],
 // south: the lawns between the avenue and its side road, the platform, the walk at the rail
 [0,line([25,-9],[45,-9.2],[78,-10.8],[78,-19.2],[60,-18.6],[40,-21.6],[31,-22],[25,-15]),null,true],[0,line([78,-10.8],[114,-12],[114,-19],[108,-20],[78,-19.2]),null,true],...verge(0,128,229,a=>sk(a)+.7,flat(-18.6)),[2,strip(229,258.6,-13.8,-20),null,true],...verge(0,258.6,330,flat(-11.4),flat(-19.4)),
 [2,line([362,-16.2],[400,-17.6],[455,-19.4],[461,-23],[457,-25.4],[404,-24.4],[366,-23]),null,true],
 // the little park at the river: red paths and round beds
 [2,strip(306,343,-41.4,-39.6),RED],[2,line([341.2,-41],[343,-40.4],[352,-24],[350,-24]),RED],[2,disc(312.5,-46,5),RED],[0,disc(312.5,-46,3)],[2,disc(336,-51,5),RED],[0,disc(336,-51,3.1)],[2,line([335,-45.6],[336.8,-45.6],[337,-41.2],[335.2,-41.2]),RED],[2,line([336.4,-56],[338,-55.6],[344,-66],[342.4,-66.8]),RED],[2,disc(342,-70.4,4.6),RED],[0,disc(342,-70.4,2.7)]];
export const clear=[strip(24,512,-19.4,24.6),strip(26,334,22,30),strip(330,506,14,34),strip(336,462,-26,-14),strip(229,260,-20,-12),strip(199,276,38,60),strip(246,276,56,88),strip(114,162,-74,-49),strip(228,234,20,38),strip(303,352,-76,-36),strip(76,128,50,71),strip(440,466,-46,-40)];
/** double posts in the middle, single ones at the walks; the field `median` would take the second kind away */
const LAMPS=[43,73.4,103.2,134.4,164.4,193.8,223.4,254,285.8,315.6,347.4,372.8,405,432.2,461.2,490.4],mid=a=>(nm(a)+sm(a))/2;
const lampAt=([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]};
export const lamps=[...LAMPS.flatMap(a=>[1,-1].map(g=>[...at(a,mid(a)),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1])),...[...[[36,25.6],[80,25.4],[116,25.2],[151.6,24.9],[187,24.7],[222.4,24.4],[262.4,23.8],[297.8,18.4],[339,26.9],[368,24.9],[403.6,24.4],[439.4,23.8],[474.6,31.7]],...[[52,-14.8],[90,-15.6],[141,-15.6],[176.4,-16],[212,-16.2],[262,-16.4],[298.6,-15.8],[352.6,-20.6],[390,-23.6],[427,-24.6],[455.4,-24.9],[491,-23.6]]].map(lampAt)];

// ---------------------------------------------------------------- trees: whips with stakes in the middle and along the northern kerb, old gardens behind the southern walk
const jit=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
const ROW=Array.from({length:44},(_,i)=>i).flatMap(i=>{const a=137+i*4.45+jit(i,1)*1.7;return a>332||jit(i,2)<.14||LAMPS.some(l=>Math.abs(l-a)<1.3)||Math.abs(a-274)<3?[]:[[a,mid(a)+(i%2?1.15:-1.05)+jit(i,3)*.4,2.5+jit(i,4)*1.9,'birch']]});
const FAR=[348.6,353.2,359.6,364.1,407.8,412.2,418.9,426.6,437.8,444.2,449,456.6,467,473.2,480.9,487.6].map((a,i)=>[a,mid(a)+(i%2?.9:-.8),2.4+jit(i,9)*2,i%5===2?4:'birch']);
export const trees=[...ROW,...FAR,
 // north, at the kerb and at the walks
 ...[[40.4,26.6,3.1],[47.8,25.8,2.6],[56.2,26.8,3.4],[77.6,27.2,2.8],[93.4,26.4,3.6],[101.8,27.4,2.4],[122.6,27.6,3.2],[127.4,26.2,2.7],[142.2,27.8,3.5],[149.2,27.4,2.9],[168,27.2,3.8],[171.4,26.4,2.6],[192.6,27.5,3.1],[199.8,26.6,3.3],[223.6,27.6,2.8]].map(p=>[...p,'birch']),
 ...[[27.6,42.4,7.8],[33.8,45.6,9.4],[41.2,43.8,6.6],[52.6,42.2,5.4],[133.4,43.6,6.8],[152.8,42.8,5.8],[163.6,42,4.6],[190.4,50.6,8.8],[196.2,54.8,7.6],[193.8,62.4,9.2],[287.6,47.4,7.4],[296.8,50.8,6.2],[306.4,47.2,8.4],[312.8,54.6,7],[330.6,41.4,4.8]].map(p=>[...p,'elm']),
 ...[[259.8,34.4,1.5],[262.4,34.8,1.3],[265.2,34.5,1.6],[268.2,34.9,1.4],[318.8,18.7,1.2],[325.4,18.9,1.1]].map(p=>[...p,4]),
 // the thin trees along the square and the fence of the last house
 ...[[424.4,36.2,2.8],[430.2,36.6,2.4],[441.6,35.4,3.4],[446.8,34.8,2.6],[452.4,34.6,3.1],[459.6,33.8,2.9],[466.4,34,3.6],[471.8,33.4,3.8]].map(p=>[...p,'birch']),[425.4,26.8,1.2,4],[442.6,25.6,1.1,4],[451.2,25.2,1.3,4],
 // south: the shoots behind the walk, the gardens, firs at the park
 ...[[84.6,-32.4,5.2],[91.8,-35.8,6.4],[97.4,-33.2,5.8],[148.4,-31.2,5.4],[158.2,-30.8,6.6],[162.4,-31.6,4.8],[180.6,-31.2,7.2],[184.4,-32,5.6],[188.8,-30.9,6.2],[206.8,-31.4,4.4],[220.4,-31.6,6.8],[224.6,-31,5.4],[231.2,-32.2,6]].map(p=>[...p,'elm']),
 ...[[226.4,-42.8,8.6],[227.2,-56.2,9.4],[254.8,-44.6,7.8],[261.6,-47.4,6.4],[276.4,-60.2,8.2],[187.4,-53.6,6.8],[193.6,-57.4,7.4]].map(p=>[...p,'elm']),
 ...[[311.8,-34.6,3.4],[315.4,-35.8,4.6],[320.2,-36.2,4.2],[326.4,-37.4,3.1],[329.2,-37.8,3.6],[332.8,-37.6,3.3],[336.4,-37.9,2.9],[339.6,-37.2,3.8],[347.8,-46.4,4],[350.6,-52.8,3.6],[352.2,-60.4,4.4]].map(p=>[...p,3]),
 [312.5,-46,1.4,4],[336,-51,1.6,4],[342,-70.4,1.5,4]].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);
export const fences=[
 // rails of the road over the river; the dark railing behind the slope and along the walk
 fence(line([345.4,20.4],[372,20.1],[400,19.6],[428,18.6],[454.6,17.7]),3,.75),fence(line([347.6,-17.4],[372,-18.3],[400,-19.3],[428,-20],[455,-20.9]),3,.75),
 fence(line([282,24.3],[327.6,24.3]),5,1.1),fence(line([345,25.9],[384,25.7]),5,1.1),fence(line([403,25.6],[417.6,25.3]),5,1.1),fence(line([377.6,-1.5],[401.6,-2]),5,1),fence(line([377.6,3.7],[401.6,2.4]),5,1),
 // sheets round the sites, the yards behind the southern walk
 fence(line([9.4,-79],[9.4,-30.4],[28,-29.6],[53,-26.9],[76,-26.7],[101.6,-28.6],[101.6,-73]),4,2.2),fence(line([104,-29.2],[134,-32.8],[200,-33.8],[215,-36],[222.4,-39.4]),4,2),fence(line([226,-35.4],[252,-37],[296,-36.4]),4,1.7),
 fence(line([404,-37.6],[425.8,-39]),4,2.2),fence(line([433.2,-39.4],[466,-41.6],[494.6,-43.4]),4,2.2),fence(line([133,44.6],[131.6,42.4],[153.6,40.6]),4,1.6),fence(line([246.4,57],[246.4,60]),5,1)];

/** both stops stand behind the kerbs of the picture, not of the map */
export const moveStops=[[-10007.75,4856.75,...at(240,26.4)],[-10000.4,4887.85,...at(237.4,-16.6)]];
// ---------------------------------------------------------------- things
export const things=[bench(at(444,28.9),SO,'bench_cast'),bench(at(453,28),SO,'bench_cast'),bin(at(448.6,28.6),SO),bin(at(249.4,28.4),SO),bench(at(252.6,29.4),SO),bin(at(250.4,-17.2),SO),bench(at(318.4,-42.4),NO,'bench_cast'),bench(at(328.8,-42.5),NO,'bench_cast'),bin(at(323.4,-42.4),NO),bench(at(341.4,-47.6),EA,'bench_cast')];
const turn=(a,b,u,n)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)];
export const cars=[
 // the side road is one long car park: along its southern kerb, with the gaps of the satellite picture
 ...[134.8,140.6,146.2,152.6,158.8,165.2,171.8,178.6,184.8,190.4,196.2,207.4,213.8,221.6,228.6].map((a,i)=>turn(a,-23.9-(a>176?.2:0)+jit(i,5)*.2,-1,0)),...[485.4,491.6,497].map(a=>turn(a,-30.4,-1,0)),
 ...[[204.4,55.4],[207.2,55.8],[215.8,55.5],[226.6,55.3],[232.2,55.6],[240.8,54.4]].map(([a,b],i)=>turn(a,b,0,i%3?1:-1)),turn(258.4,52.6,-.8,-.6)];
const ink=roadPaint(at),long=(a0,a1,f,w=.15,dash=0)=>{const s=dash||18,n=Math.ceil((a1-a0)/s),o=[];for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=p+(a1-a0)/n*(dash?.4:1);o.push(ink.line([p,f(p)],[q,f(q)],w))}return o};
/** the solid line of the bus lane on both halves */
const NB=along([[30,15.6],[120,15],[210,13.9],[282,12.9],[345,12.2],[400,10.7],[455,7.9],[500,5.9]]),SB=along([[20,-2.5],[100,-4.7],[120,-4.9],[260,-7.6],[345,-9.7],[400,-11.1],[455,-13],[500,-15.2]]);
export const marks=[...[[58,11.2,6.4,1.3,.34],[88,20.4,4.8,1.6,.3],[139,12.6,7.2,1.1,.36],[196,17.4,5.4,2,.32],[247,10.2,6,1.2,.3],[306,14.8,4.4,1.7,.34],[356,8.6,6.8,1.3,.32],[418,13.2,5.2,1.5,.3],[482,3.4,5.8,1.2,.34],[67,-6.6,5.4,1.4,.32],[118,-1.2,6.2,1.2,.36],[163,-9.8,4.6,1.8,.3],[219,-4.4,7,1.1,.34],[284,-3.2,5,1.6,.32],[351,-12.8,6.4,1.4,.3],[424,-8.8,5.2,1.7,.36],[201,-20.4,4.2,1.5,.3],[290,-22.6,4.8,1.3,.32]].flatMap(p=>ink.patch(...p)),
 ...[[[109,8.4],[109.5,12],[108.8,16.6],[109.6,21.8]],[[232,-1],[232.7,-5],[231.9,-9.6],[232.6,-13.8]],[[391,4],[391.6,8.2],[390.9,12.6],[391.5,17.6]],[[330,-3],[330.6,-7],[329.9,-11.8]]].flatMap(ink.crack),
 ...long(34,210,NB),...long(218,334,NB),...long(345,500,NB),...long(24,330,SB),...long(347,500,SB),...[90,137.6,186.4,234.8,326.4,428,476].flatMap(a=>ink.letter(a,NB(a)+2,1)),...[62,112,155,200.4,242,293,340.6,394,446].flatMap(a=>ink.letter(a,SB(a)-2,-1)),
 ...long(348,454,a=>nk(a)-3.9,.14,3.2),...long(136,226,a=>sk(a)+3.6,.14,3.2),...long(349,452,a=>sk(a)+3.8,.14,3.2),
 ...Array.from({length:12},(_,i)=>ink.line([203+i*2.75,53.2],[203+i*2.75,57.8],.1)),...Array.from({length:6},(_,i)=>ink.line([254.4,-19.4-i*1],[258.2,-19.4-i*1],.5))];

// ---------------------------------------------------------------- the footbridge
const DN=49.2,DS=51,BN=[274,40.5],BS=[274,-30],FOOT=253.6;
/** the stairs of the map fell six metres in eleven; in life they run east for twenty under their arched roofs. The deck keeps its heights, low kerbs instead of parapets */
export function ways(T,X,Z){
 if(X!==-10240||Z!==4608)return;const put=(a,b,y)=>{const p=at(a,b);return[p[0]-X,p[1]-Z,y]},near=(P,i,a,b)=>{const p=at(a,b);return Math.hypot(P[i]+X-p[0],P[i+1]+Z-p[1])<2.5};
 T.strips=T.strips.map(s=>{const P=s.P,e=P.length-3;if(s.edge!==-1)return s;
  if(s.kind===1&&near(P,0,274,-27)&&near(P,e,274,39))return{...s,rail:.17,P:[...put(...BS,DS),...put(274,-10,50.5),...put(274,4,50.2),...put(...BN,DN)]};
  if(s.kind===0&&near(P,0,274,39))return{...s,kind:1,rail:.17,P:[...put(...BN,DN),...put(271.4,40.5,DN),...put(FOOT,40.5,43.81)]};
  if(s.kind===0&&near(P,0,274,-27))return{...s,kind:1,rail:.17,P:[...put(...BS,DS),...put(271.4,-30,DS),...put(FOOT,-30,45.67)]};return s});
}

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from the street */
export const WALL={office:on([261,70],[275,58],[247,58]),officeE:on([261,70],[247,58],[247,86]),officeW:on([261,70],[275,86],[275,58]),block:on([102,60],[125.73,51.62],[77.67,52.37]),blockE:on([102,60],[77.67,52.37],[77.96,69.04]),
 n1:on([420,-104],[415.2,-76.3],[428.94,-77.25]),e1:on([420,-104],[411.31,-130.34],[415.2,-76.3]),n2:on([469,-108],[464.28,-80.56],[478.02,-81.51]),e2:on([469,-108],[460.39,-134.6],[464.28,-80.56]),n3:on([520,-112],[515.17,-84.81],[528.91,-85.76]),e3:on([520,-112],[511.28,-138.86],[515.17,-84.81])};
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),STEELY=C('#8d989c'),GREY=C('#a9aca8'),PALE=C('#d6d2c6'),GREEN=C('#22352b'),WHITE=[.7,.7,.68],GLASS=[.05,.075,.1];
 // ---- the office: a wide eave on struts, the glazed middle with pale floors, broad windows under the roof
 for(const k of['office','officeE','officeW']){const W=wall(k);if(!W)continue;W.B(M.trim,W.L/2,13.45,.75,W.L+1.5,.3,1.5,C('#8a8276'));W.B(M.met,W.L/2,13.7,.7,W.L+1.4,.22,1.6,C('#5b8596'));W.B(M.trim,W.L/2,.35,.06,W.L,1.3,.12,C('#75695b'))}
 {const W=wall('office');if(W){for(let i=0;i<4;i++){for(const h of[2.3,5.5,8.7,11.6])showcase(kit,W,11.2+i*1.9,1.7,{bottom:h-1.3,top:h+1.25,depth:.1,color:GLASS});W.B(M.trim,10.2+i*1.9,6.8,.1,.16,12.6,.2,PALE)}W.B(M.trim,17.8,6.8,.1,.16,12.6,.2,PALE);for(const h of[3.9,7.1,10.3])W.B(M.trim,14,h,.12,8,.4,.24,PALE);awning(kit,W,14,6,3.3,1.8,C('#d9d6cc'));awning(kit,W,5,5,3.1,1.4,C('#d9d6cc'))}}
 // ---- the white block: a frame of pale ribs over its middle, a cornice; the slabs: blind stripes of colour on the ends and long sides, joints
 {const W=wall('block');if(W){for(let i=0;i<=5;i++)W.B(M.trim,16.4+i*3.1,11,.14,.5,21,.28,C('#e2dfd6'));W.B(M.trim,W.L/2,21.8,.25,W.L+.5,.5,.5,C('#c3bdb0'));W.B(M.trim,W.L/2,3.7,.1,W.L,.3,.2,C('#b8b1a3'));awning(kit,W,W.L/2,5,3.2,1.7,GREY)}const e=wall('blockE');if(e){e.B(M.trim,e.L/2,21.8,.25,e.L+.5,.5,.5,C('#c3bdb0'));panelJoints(kit,e,7,22,C('#bdb8ad'),.6,3)}}
 [['n1','e1',C('#6f7d78'),C('#a68a3c')],['n2','e2',C('#c98a72'),C('#9c3f38')],['n3','e3',C('#56635f'),C('#c2b04a')]].forEach(([n,e,c,d],i)=>{const W=wall(n),V=wall(e);if(W){for(const[u,w]of[[.55,1],[W.L-.55,1]])W.B(M.trim,u,14,.04,w,26,.08,c);W.B(M.trim,W.L/2,27.3,.12,W.L+.24,.5,.24,C('#8d928f'));panelJoints(kit,W,9,27.4,C('#b5b4ad'),.75,20+i)}
  if(V){V.B(M.trim,V.L/2,27.3,.12,V.L+.24,.5,.24,C('#8d928f'));for(const u of[4.6,13.4,22.2,31.8,40.6,49.4])V.B(M.trim,u,13.8+(u*7%3),.05,.7,19+(u*5%4),.1,d);V.B(M.trim,V.L/2,14,.06,.9,26,.12,C('#6a6f6d'));panelJoints(kit,V,9,27.4,C('#b5b4ad'),.7,30+i)}});
 archHall(kit,at(117.5,-59),at(159,-51.2),13.8);
 // ---- the footbridge: steel over the deck, arched roofs over both stairs and landings, shafts of concrete with the lift beside them, legs at the kerbs
 const P=(a,b,y)=>[...at(a,b),y];trussWalk(kit,P(274,-28.2,DS-.02),P(274,38.8,DN+.04));
 for(const[b,y,foot,s]of[[40.5,DN,43.81,1],[-30,DS,45.67,-1]]){
  barrelCover(kit,P(271.4,b,y),P(FOOT,b,foot),{});barrelCover(kit,P(276,b,y),P(271.4,b,y),{w:3.8,wall:2.3,rise:.75,steps:false});
  const q=place(273.4,b),h=q&&y-kit.y(...at(273.4,b));if(q){q.B(M.trim,0,0,h/2-.7,2.4,h-1,1.9,C('#b0afa8'),false);q.B(M.trim,0,0,h-1.3,3.4,.5,3,C('#a5a49d'),true);q.post(0,0,1.1);q.B(M.met,3.6,0,(h+2.5)/2,2,h+2.9,1.9,C('#9aa1a1'),false);q.B(M.met,3.6,0,h+2.6,2.2,.16,2.1,C('#6f7777'),true);q.B(M.gl,3.6,-s*.96,1.25,1.1,2.1,.06,GLASS);q.post(3.6,0,1.1)}}
 for(const[b,y]of[[20.6,DN+.5],[-15.2,DS-.36]]){const q=place(274,b);if(q)legPair(q,y-1.12-kit.y(...at(274,b)))}
 // ---- the slope of concrete between the kerb and the cycle path, with the head of the culvert; the troughs of the lawns
 for(let i=0;i<11;i++){const q=place(285+i*4,22),k=.9+.16*jit(i,7);if(!q)continue;const c=C('#cbc6b8').map(v=>v*k);q.Q(M.trim,[[-1.98,-1.9,.02],[1.98,-1.9,.02],[1.98,1.9,.78],[-1.98,1.9,.78]],[0,-.19,.98],c);q.Q(M.trim,[[-1.98,1.9,-.3],[1.98,1.9,-.3],[1.98,1.9,.78],[-1.98,1.9,.78]],[0,1],c.map(v=>v*.7));for(const g of[-1,1])if(i===(g<0?0:10))q.Q(M.trim,[[g*1.98,-1.9,0],[g*1.98,1.9,-.3],[g*1.98,1.9,.78],[g*1.98,1.9,.78]],[g,0],c.map(v=>v*.7))}
 {const q=place(329.6,21.6);if(q){q.B(M.trim,0,0,.24,2,.8,1.8,C('#9d988c'),true);q.B(M.trim,0,0,.68,2.2,.12,2,C('#b9b4a6'),true);q.post(0,0,.9)}}
 for(const[a0,a1,b]of[[37,61,25.1],[76,116,25],[120,160,24.8],[164,208,24.4],[219.6,229,24.2],[33,72,-14.4],[72,111,-15.4],[131,180,-16.2],[180,228,-16.6],[262,326,-17]])lowWall(place,a0,a1,b,{h:.12,w:.55,step:8,color:C('#c9c4b6')});
 // ---- railings, the pale parapet and the stele, the power line
 for(const[a,b]of[[[282,24.3],[327.6,24.3]],[[345,25.9],[384,25.7]],[[403,25.6],[417.6,25.3]],[[377.6,-1.5],[401.6,-2]],[[377.6,3.7],[401.6,2.4]]])castFence(kit,at(...a),at(...b),{h:1.1,step:3,color:GREEN,arc:false});
 lowWall(place,364,400,-25.4,{h:.95,w:.4,step:4,color:C('#d5d3cc')});
 {const q=place(431.6,29.6);if(q){q.B(M.trim,0,0,.2,4.6,.6,2.6,C('#9c9a94'),true);q.B(M.trim,-.7,0,6,1.5,11.6,.7,WHITE,true);q.B(M.trim,.7,0,4.2,1.2,8,.6,C('#8f9ba0'),true);q.post(-.7,0,.9);q.post(.8,0,.8)}}
 const MASTS=[[355,-46.6],[391,-33.6],[384,42.4]].map(([a,b])=>{const q=place(a,b,90),E=pylon(q,{h:31,base:5.4});if(!q)return null;/* the other three arms: two circuits hang here */for(const[s,t,r]of[[-1,.62,3.1],[1,.7,3.1],[-1,.8,2.6]]){const y=t*31;q.rod(M.met,[0,0,y],[s*r,0,y+.1],.06,[.075,.07,.062]);q.rod(M.met,[0,0,y+1.1],[s*r,0,y+.15],.04,[.075,.07,.062]);q.rod(M.trim,[s*r,0,y],[s*r,0,y-1.1],.07,[.2,.12,.08]);E.push(q.p(s*r,0,y-1.1))}return E});
 for(const i of[0,1])if(MASTS[i]&&MASTS[2])MASTS[i].forEach((p,k)=>{if(i===0||k<3)kit.wire(p,MASTS[2][k],1.6,.12,.13,8)});
 // ---- signs: the river, turning back, crossings and lanes, the board for drivers about blind people
 riverSign(place(331.5,20.2),['ҚАРҒАЛЫ ӨЗЕНІ','Р. КАРГАЛИНКА']);turnSign(place(331.6,2.2));turnSign(place(350.6,1.4),{g:1});
 roadSign(place(253.2,-27.6),{});roadSign(place(259.6,-18.2),{g:1});roadSign(place(218.8,23.2),{kind:'bus'});roadSign(place(461.4,-3.2),{kind:'bus',g:1});
 for(const[a,b]of[[142.2,27.8],[168,27.2],[93.4,26.4],[56.2,26.8]])treeStakes(place(a,b));
}
