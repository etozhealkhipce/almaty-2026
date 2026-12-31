// Zone elif: Serkebaev avenue from Timiryazev to Utepov, both sides, 696 m. Outlines and addresses: OpenStreetMap (December 2026), storeys too unless the photographs show another number (139A, 206e). Looks, only looked at: KartaView drives
// 7516393 (5 July 2023, southward) and 7552105 (19 July 2023, northward). Written by s = metres south of Timiryazev along the middle of the road and d = metres to the west of it: A(s, d); east is minus. Kerbs near |d| = 6.7.
// On no picture: the yard sides, the southern wall of 159, the porches behind the trees of 200 and 198. They keep the general look. Entrances of the houses along the street go to their yard sides: on the street the pictures show shops only.
// The words on the boards are general words. Format: README.md here.
import {P,M,O} from './kit.js';import {C} from './republic-parts.js';import {walls as wallsOf,unhang,paint,curtain,trolley,shops as covers} from './opera-kit.js';
import {displayWindow,sign,rollShutter,streetObjects,roadSign,signalPost,noStopSign,namesBoard,pipeRail,marketTent,cashBooth,cladFront,tinParapet,guardBooth,roadPaint} from './street-kit.js';
const AX=[[-20,-4609.07,3696.96],[23,-4604.97,3739.76],[123,-4594.85,3839.25],[167,-4589.76,3882.95],[199,-4586.89,3914.82],[260,-4580.17,3975.45],[368,-4569.84,4082.95],[511,-4556.4,4225.32],[522,-4555.76,4236.3],[566,-4551.82,4280.12],[577,-4550.42,4291.04],[638,-4545.45,4351.83],[679,-4541.62,4392.65],[711,-4538.95,4424.54],[720,-4538.41,4433.52]];
/** places along a line of points [s, x, z]: leg gives the piece s lies on and its direction, A the point of the city at s along it and d to its right hand */
export const r2=v=>Math.round(v*100)/100,axisOf=AX=>{const leg=s=>{let i=0;while(i<AX.length-2&&AX[i+1][0]<s)i++;const[p,q]=[AX[i],AX[i+1]],l=Math.hypot(q[1]-p[1],q[2]-p[2]);return[p,(s-p[0])/(q[0]-p[0])*l,(q[1]-p[1])/l,(q[2]-p[2])/l]};
 return{leg,A:(s,d=0)=>{const[p,t,ux,uz]=leg(s);return[r2(p[1]+ux*t-uz*d),r2(p[2]+uz*t+ux*d)]}}};
export const{leg,A}=axisOf(AX);
const strip=(s0,s1,d0,d1)=>[A(s0,d0),A(s1,d0),A(s1,d1),A(s0,d1)],line=(...L)=>L.map(p=>A(...p)),SOUTH=174.8,NORTH=354.8,EAST=84.8,WEST=264.8;

// ---------------------------------------------------------------- houses
const SLATE='#7d7a75',DARKTIN='#4c4845',P4=(wall,o)=>P(4,wall,.45,{h:13.9,shape:1,roof:SLATE,...o}),O2=(wall,o)=>O(wall,{h:7.8,roof:SLATE,...o}),yard=(...p)=>({entrances:p});
export const houses=[
 // ---- west, Timiryazev to Basenov: plaster of about 1960 in every yellow there is, long fronts and end walls by turns
 [-4620,3810,P4('#dccf98',{roof:'#7c3440',...yard([-4627.4,3802.6],[-4625.9,3819.1])})],[-4616,3834,{lv:2,kind:1,k:8,sd:.4,wall:'#cbbfa4',h:7.4,shape:0,roof:'#8c8880'}],[-4639,3855,P4('#dcc36c',{roof:'#5c5652'})],
 [-4613,3897,P4('#e2c765',{roof:'#39705f',...yard([-4621.5,3890],[-4621.1,3905.6])})],[-4621,3934,P4('#e2d08a',{roof:DARKTIN})],[-4616,3982,P4('#dcc04c',{roof:DARKTIN})],[-4602,4015,P4('#ded2a6',{roof:'#7c3440',...yard([-4609.1,4008],[-4607.7,4023])})],[-4609,4053,P4('#d9c050',{roof:DARKTIN})],
 // ---- west, Basenov to Utepov: the fire station, the institute behind its concrete screen, small houses of the fifties
 [-4604,4127,{lv:2,kind:4,k:12,sd:.4,wall:'#d9d9d4',h:7.6,shape:1,roof:'#5b2b2c'}],[-4583,4183,{lv:5,kind:4,k:12,sd:.4,wall:'#c9c7bf',h:16.9,shape:0,roof:'#8d8a84'}],[-4604,4173,{lv:4,kind:4,k:12,sd:.4,wall:'#c9c7bf',h:13.7,shape:0,roof:'#8d8a84'}],
 [-4590,4220,P4('#e0d49a',{roof:DARKTIN})],[-4577,4257,O2('#b7a78c',{roof:'#6d6a66'})],[-4573,4297,O2('#d2b66c')],[-4568,4335,O2('#d6bf82')],[-4563,4377,O2('#dcca92',{roof:'#6b4d40',...yard([-4570,4377.3])})],
 // ---- east, Timiryazev to Basenov
 [-4575,3804,P4('#dcc0ac',{roof:'#2f7d60',...yard([-4569.8,3795],[-4568.6,3812.5])})],[-4548,3847,{lv:4,kind:3,k:0,sd:.8,wall:'#857a70',h:13.7,shape:0,roof:'#77736d'}],[-4557,3887,M(12,'#dfcf9f',.7,{h:41,shape:0,roof:'#a39a86',...yard([-4548.6,3885.7])})],[-4567,3887,{entrances:[],lv:1,kind:1,k:8,sd:.4,wall:'#86716a',h:5.4,shape:0,roof:'#8d8880'}],
 [-4551,3928,P4('#e0d08c')],[-4547,3976,P4('#dfd3ac')],[-4555,4011,P4('#d8c58c',{roof:'#39705f',...yard([-4548.8,4002.4],[-4546.9,4018.5])})],[-4540,4046,P4('#dcc258',{roof:DARKTIN})],
 // ---- east, Basenov to Utepov: the clinic, the tower of glass, two long yellow houses; the second has three storeys, four on the map
 [-4522,4126,{lv:4,kind:4,k:10,sd:.4,wall:'#c9b1a2',h:14.8,shape:0,roof:'#8f8a84'}],[-4542,4160,{lv:1,kind:4,k:8,sd:.4,wall:'#b8b4aa',h:3,shape:0}],[-4530,4192,{lv:10,kind:4,k:10,sd:.4,wall:'#ccb68e',h:33,shape:0,roof:'#9b958a'}],
 [-4530,4258,P4('#dfd094',{roof:'#6d6a66'})],[-4521,4318,P(3,'#dcc67c',.45,{h:10.7,shape:1,roof:DARKTIN})],[-4513,4371,O2('#dcc87e',{roof:'#6d6a66'})]];
const vol=(s0,s1,d0,d1,o)=>({ring:strip(s0,s1,d0,d1).flat(),kind:1,lv:1,k:8,sd:.4,shape:0,...o});
/** what the map does not have: the shop of dark sheets round the northern end of 139, the glazed shop and the pavilion with a brown top south of 141, the low part of 149, the kiosk of black glass, the row of kiosks before 165 */
export const build=[{ring:line([85.2,14.4],[69.6,14.4],[69.6,28],[75.6,28],[75.6,16.6],[85.2,16.6]).flat(),kind:1,lv:1,h:4.3,k:8,sd:.4,wall:'#74767a',shape:0,roof:'#55575b'},
 vol(142,146.8,17.6,24,{h:3.1,wall:'#d8cfb4',roof:'#a8a49a'}),vol(147.2,155.6,15.8,24,{h:4.4,wall:'#cbc8c2',roof:'#4d4641'}),vol(299,306.4,15.6,19,{h:3.7,wall:'#ddd3b4',roof:'#c9c7c0'}),
 vol(586.4,592.4,12.8,15.8,{h:3.3,wall:'#6d7073',roof:'#55575b'}),vol(652.6,667.6,12.4,14.4,{h:3.1,wall:'#8a6a55',roof:'#6b625a'})];
/** shops the pictures show; the numbers are lines of `shops` in public/city/index.json. The common rule draws none in a house lower than 3.9 m and on a wall with another house close before it: the doors of 139, 149, 161 and of the small shops are in FACE below */
export const fronts=[[78,14.4,8],[112.8,14.4,31],[133.2,18.8,11],[150.6,17.6,13],[543.8,17,84],[624,15.2,21],
 [77,-17,4],[83.6,-17,17],[90,-17,11],[102.6,-17,8],[219.6,-16,1],[521.6,-17,0],[562.4,-17,8],[586.8,-20,0],[604.6,-20,34],[611.4,-20,8],[624.4,-20,1],[667.8,-20.4,14]].map(([s,d,k])=>[...A(s,d),k]);

// ---------------------------------------------------------------- the ground
/** two car parks along the eastern kerb, before the clinic and before the tower of glass */
const PARK=[[392,455],[466.6,506]];
export const wide=[...PARK.map(([a,b])=>line([a,-6.5],[a+3,-9.2],[b-3,-9.2],[b,-6.5])),/* the open drive of the fire station */line([393.4,6.5],[395,14.4],[422,14.4],[423.6,6.5])];
const pave=(s0,s1,d0,d1)=>{const n=Math.max(1,Math.round((s1-s0)/30)),l=(s1-s0)/n;return Array.from({length:n},(_,i)=>[2,strip(s0+i*l,s0+(i+1)*l,d0,d1)])};
/** paving from the footways to the shops */
export const inlay=[...pave(85.4,108,13.4,15.8),...pave(69.8,85.2,13.4,14.3),...pave(109.6,121,13.3,14.3),...pave(130,146.4,12.2,17.5),...pave(147.4,155.4,12,15.7),...pave(163.4,195.6,11.8,15.4),...pave(207.4,214,11.8,18),...pave(283,298,11.8,17.9),...pave(299.2,306.2,11.8,15.5),...pave(306.6,311.6,11.8,17.9),
 ...pave(449,484,11.9,14),...pave(502,510.4,11.8,16.6),...pave(528,554.6,11.9,16.6),...pave(567.6,572,11.8,17),...pave(587,592,11.8,12.7),...pave(621.8,626.2,11.8,15),
 ...pave(74,106,-16.8,-13.9),/* no lawn before the ramp of the tower */...pave(153.8,183.6,-17.6,-11.2),...pave(183.6,195.4,-19.7,-11.2),...pave(216,222.6,-15.6,-12.8),...pave(469,493,-19.4,-12),...pave(518.6,528,-16.6,-12),...pave(558,572,-16.4,-12),...pave(599.6,629.6,-19.4,-12),...pave(664.4,672,-19.8,-12)];

// ---------------------------------------------------------------- posts with a lamp on top and a bracket for the wires of the trolley buses, near where the pictures show them
const WPOST=[[40,8.7],[73.6,8.8],[119.6,8.8],[161,8.8],[206,8.8],[250,8.8],[286,8.8],[313.6,8.8],[339,8.7],[375.4,9.4],[426.6,8.9],[453.4,8.9],[481.6,8.8],[516.6,8.9],[557,8.8],[587.6,8.9],[620,8.9],[655,8.8],[678,9]],
 EPOST=[[36,-8.6],[68.4,-8.8],[118.4,-8.4],[153.6,-7.2],[201.4,-7.3],[239,-7.3],[279,-7.2],[314.4,-7.1],[340,-8.4],[380.4,-8.7],[414,-9.2],[453,-8.8],[480,-9.7],[513.6,-8.8],[546,-8.8],[580.6,-8.8],[604.6,-8.8],[644,-8.7],[673.4,-8.8]];
const AXIS=(s,g)=>{const[,,ux,uz]=leg(s);return+Math.atan2(-ux*g,uz*g).toFixed(3)};
export const lamps=[...WPOST,...EPOST].map(([s,d])=>[...A(s,d),AXIS(s,d>0?1:-1),1]);
/** the rows of the map between road and footway go, the trees below stand where the pictures have them */
export const clear=[[27,62],[67.5,96],[96,122],[125,166.4],[171,196],[201,241],[250.5,284],[284,316],[321.5,341]].flatMap(([a,b])=>[strip(a,b,6.9,9.9),strip(a,b,-9.9,-6.9)]).concat([[374,416],[416,458.4],[464,484],[490,508],[526,574],[579.4,606],[606,634.6],[640.6,675]].flatMap(([a,b])=>[strip(a,b,6.9,9.9),strip(a,b,-9.9,-6.9)]),[strip(441,455,-20,-13),strip(470,480,-18,-12.6),strip(482,487,-11,-7),strip(536,542,11.6,14),strip(624,630,-15,-12.6)]);
const h1=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
/** a row: height, kind, how far one may stand off its place across the street, then [s, d], … */
const row=(h,kind,w,L)=>L.map(([s,d])=>[...A(s,d+w*(h1(s,7)-.5)),r2(h*(.84+.32*h1(s,3))),kind]),all=(d,...S)=>S.map(s=>[s,d]);
export const trees=[
 // west: maples, elms, the young row before 141, an old poplar at the crossing and one at the fire station, acacias before the institute, chestnuts and elms to the south
 ...row(8,'street',.1,all(8.8,46,53,101)),...row(11,'elm',.1,all(8.8,107.6,113.8)),...row(4.4,'street',.1,all(8.8,127.4,133.6,140,146.2,152.4)),...row(17,1,0,[[180,8.8],[384.4,8.9]]),
 ...row(8.6,'elm',.1,all(8.8,187,194,212.6,219.4,227,235.2,243)),...row(9.4,'street',.1,all(8.8,257.4,265,272.6,280)),...row(10,'elm',.1,all(8.8,293.4,300,306.6,320.4,334.4)),
 ...row(11,3,0,[[443.4,15.4],[444,20]]),...row(12,2,0,[[447.4,18],[443,26]]),...row(7,'street',.1,all(8.8,458.6,464,470,475.6)),...row(12.5,'elm',0,all(8.8,498.4,505.6,511.4)),
 ...row(10.5,'oak',.1,all(8.8,538.4,545,551)),...row(12.5,'elm',.1,all(8.8,575,581.4,594,600.6,607.4,613.8,627,632.8)),...row(11,'oak',.1,all(8.8,646,661,668)),
 ...row(9.5,'elm',.8,all(14,218,226,234)),...row(9,'street',.8,all(13.6,266,274,316,324)),...row(10,'elm',.6,all(13.8,576,582,600,607,614.6,633)),...row(9.5,'street',.6,all(13.4,645.6)),
 // east: poplars before 190, elms before the tower, rows on the lawns beyond the footway, the thicket before the clinic, poplars and maples along the long yellow houses
 ...row(15,1,.1,all(-8.7,77,90.4,97,104,110.6)),...row(14,1,.2,all(-13.4,109,115)),...row(13,'elm',.2,all(-13.2,134.6,141.4)),...row(15,1,.3,all(-13,206,212,227.6,232,237)),
 ...row(13.5,'elm',.3,all(-13,267,275,290.4)),...row(9.5,'street',.3,all(-12.9,303.6,309.6,328,334)),
 ...row(12,'elm',.6,[[388,-15.4],[395,-15.2],[401.6,-15.6],[408.6,-15.2],[415,-15.6],[427.6,-15.2],[434,-15.6]]),...row(10,'street',1.6,[[391.6,-21],[399,-22.4],[405.6,-20.6],[412.4,-22],[430.6,-21.4]]),...row(13.4,1,0,[[384.6,-19],[437.6,-20]]),
 ...row(10,'elm',.8,[[232,-18],[236,-22],[329,-15.6]]),...row(8.5,'street',.5,all(-14,538.4,545,581.4,586.8,633.8)),...row(6.5,'oak',0,[[497.6,-13.4]]),...row(14,1,.1,all(-8.7,518.6,524)),...row(9.5,'oak',.1,all(-8.7,541,552.4,559,566,587.4,593.4,599.4)),...row(10.5,'elm',.1,all(-8.7,620.6,627,633)),...row(9,'street',.1,all(-8.7,650.6,657.4,664,669))];
/** bars before the clinic; solid cores (kind 5) of what is only drawn: the terrace of the tower, stalls, the cash machine, the booth */
export const fences=[{kind:0,h:1.3,P:line([384,-13],[440.6,-13])},...[[[154.4,-20],[154.4,-17.9],[183,-17.9],[183,-20]],[[115.4,13.2],[119.8,13.2]],[[179,14],[184.2,14]],[[187.2,14],[191.6,14]],[[307.9,15.6],[310.9,15.6]],[[537.8,15.4],[539,15.4]],[[427.8,16.4],[429.4,16.4]]].map((L,i)=>({kind:5,h:i?1:1.6,P:line(...L)}))];
export const wires=[],masts=[[...A(342.6,8.7),SOUTH,8],[...A(371.4,-9.2),NORTH,8],[...A(682.6,9.2),SOUTH,8]],boards=[[...A(369.4,13.2),NORTH,2,1],[...A(379.4,-12.6),SOUTH,5,1],[...A(688,-18),SOUTH,1,1]];
const NOSE=(s,d,g)=>{const[,,ux,uz]=leg(s);return[...A(s,d),+(ux*g).toFixed(3),+(uz*g).toFixed(3)]};
export const cars=[398.6,404.8,411,417.6,423.4,435.2,441.4,447.2,472.4,478.8,485.4,497.6].map(s=>NOSE(s,-8.1,-1));
export const things=[[...A(327.4,9.6),WEST,'stop'],[...A(260.6,-9.4),EAST,'stop'],[...A(96.4,9.4),WEST,'bin'],[...A(322.6,10),WEST,'bin'],[...A(265.4,-9.6),EAST,'bin'],[...A(131.4,-14.6),EAST,'cabinet_wide']];
/** the middle of the road round the crossing: a hatched strip between solid lines */
const ink=roadPaint(A),HATCH=[[124,157.6],[177.6,246]];
/** the crossing with lights is not in the zebras of the map: painted here, white and yellow by turns as those are */
const ZEBRA=Array.from({length:13},(_,i)=>ink.line([166.2,i-6],[169.8,i-6],.5,i%2));
export const marks=ZEBRA.concat(HATCH.flatMap(([a,b])=>{const n=Math.ceil((b-a)/20),l=(b-a)/n;return[...Array.from({length:n},(_,i)=>[-.62,.62].map(d=>ink.line([a+i*l,d],[a+(i+1)*l,d],.12))).flat(),...Array.from({length:Math.floor((b-a)/3.2)},(_,i)=>ink.line([a+1+i*3.2,-.55],[a+2.2+i*3.2,.55],.2))]}));

// ---------------------------------------------------------------- the picture
/** walls that carry something: a point inside the house, then the ends from left to right as seen from outside. Along the street what hangs on them is given by s, on end walls (names with a capital) by metres from the left */
const W={w139:[-4620,3810,-4612.4,3826.3,-4615.4,3793.2],trade:[-4616,3834,-4609.6,3838.6,-4610.4,3827.6],w141:[-4639,3855,-4611.8,3860.6,-4612.7,3846.6],w143:[-4613,3897,-4604.1,3913.2,-4605.1,3881.2],N143:[-4613,3897,-4605.1,3881.2,-4621.8,3881.7],w145:[-4621,3934,-4602.4,3940.3,-4604.1,3924.6],w147:[-4616,3982,-4598.1,3987.4,-4599.2,3973.6],
 w149:[-4602,4015,-4593.4,4028.8,-4596.1,3999.4],w151:[-4609,4053,-4590.9,4057.9,-4592.3,4043.8],w153:[-4604,4127,-4591.9,4150.9,-4597.1,4100.1],w155:[-4583,4183,-4573.1,4201.1,-4576.4,4163.7],N155:[-4583,4183,-4576.4,4163.7,-4592.4,4165.3],S155:[-4583,4183,-4588.9,4202.4,-4573.1,4201.1],w157:[-4590,4220,-4573.1,4225.6,-4574.6,4211.1],
 w159:[-4577,4257,-4569.8,4270.5,-4571.6,4243.1],w161:[-4573,4297,-4565.6,4309.8,-4567.9,4282.9],w163:[-4568,4335,-4560.5,4351.4,-4563.4,4318.4],w165:[-4563,4377,-4555.7,4388.4,-4557.9,4363.9],S165:[-4563,4377,-4568.8,4389.6,-4555.7,4388.4],
 e190:[-4575,3804,-4582.4,3787,-4580,3822.1],e192:[-4548,3847,-4576.9,3842.8,-4575.8,3856.6],e194:[-4557,3887,-4567.4,3867.2,-4563.7,3907.4],pod:[-4567.4,3887,-4571.1,3867.4,-4567.3,3907.8],e196:[-4551,3928,-4570.2,3920.8,-4569.2,3937.2],e198:[-4547,3976,-4564.9,3969.7,-4563.7,3984.3],e200:[-4555,4011,-4563.6,3996.1,-4559.8,4028.2],e202:[-4540,4046,-4558,4040.2,-4556.6,4054.9],
 cliN:[-4522,4126,-4537.4,4093.8,-4533.9,4128.5],cliM:[-4522,4126,-4534.9,4130.3,-4534.7,4136.3],cliS:[-4522,4126,-4533.1,4136.4,-4530.9,4159.2],tow:[-4530,4192,-4540.9,4180.5,-4538.4,4206],Ntow:[-4530,4192,-4520.8,4178.6,-4540.9,4180.5],Stow:[-4530,4192,-4538.4,4206,-4518.3,4204.1],e206d:[-4530,4258,-4539,4230.4,-4533.6,4285.9],e206e:[-4521,4318,-4530.4,4295.3,-4525.9,4342.1],e13:[-4513,4371,-4525.1,4354,-4522.6,4384.5]};
/** walls of what is built above, by s and d: a point inside, the left and the right end */
for(const[n,p,l,r]of[['ann',[78,15.4],[85.2,14.4],[69.6,14.4]],['Nann',[72,20],[69.6,14.4],[69.6,28]],['zar',[144.4,20],[146.8,17.6],[142,17.6]],['pav',[151,20],[155.6,15.8],[147.2,15.8]],['Npav',[151,20],[147.2,15.8],[147.2,24]],['Spav',[151,20],[155.6,24],[155.6,15.8]],['med',[302.6,17],[306.4,15.6],[299,15.6]],['blk',[589.4,14],[592.4,12.8],[586.4,12.8]],['Nblk',[589.4,14],[586.4,12.8],[586.4,15.8]],['row',[660,13.4],[667.6,12.4],[652.6,12.4]]])W[n]=[...A(...p),...A(...l),...A(...r)];
const PALE=[.6,.6,.58],DARK=[.05,.052,.056],GRAPH=[.055,.058,.064],RED=[.4,.03,.025],MAROON=C('#6d1f33'),TURQ=C('#4f9591'),TEAL=C('#1f7f86'),BLUE=C('#33559a'),NAVY=C('#1c2f5c'),YELLOW=C('#e2b01c'),ORANGE=C('#c9713c'),GREEN=C('#4f8a48'),BROWN=C('#6a4a35'),UMBER=C('#4a342a'),PINK=C('#b8527f'),RUST=C('#8f6750'),STONE=C('#b39c86'),GRANITE=C('#685850'),CREAM=C('#d9cba4'),SAND=C('#c4ac86'),WHITE=[.68,.68,.66],STEEL=[.42,.43,.44],CONC=C('#b8a684'),SLAB=C('#cfcdc6'),PURPLE=C('#4a3a9c');
/** the fronts, wall by wall. p sheet [from, to, height from, to, thickness, colour]; w show window [from, to, goods, frame, foot, top]; b board [from, to, middle, height, colour, word]; c cover [from, to, height, depth, below 0 on posts, colour]; r shutter [from, to, top, colour]; g plain dark glass [from, to, foot, top]; d door with a show window beside it and steps [middle, goods, frame, top, width] */
const FACE={
 // 139: dark sheets, then board after board, a ribbed dark cover over brown glazed doors at the southern end
 ann:[['p',69.6,85.2,3.3,4.5,.1,GRAPH],['p',69.6,85.2,-1.6,.55,.1,GRAPH],['p',69.6,76.95,.5,3.4,.1,GRAPH],['p',79.6,85.2,.5,3.4,.1,GRAPH],['w',81.4,84.4,'clothes',DARK,.7,3]],
 Nann:[['p',0,13.6,3.3,4.5,.1,GRAPH],['p',0,13.6,-1.6,.75,.1,GRAPH],['p',0,1.4,.6,3.4,.1,GRAPH],['p',12,13.6,.6,3.4,.1,GRAPH],['p',4.4,5.2,.6,3.4,.1,GRAPH],['p',8.2,9,.6,3.4,.1,GRAPH],['w',1.4,4.4,'clothes',DARK,.75,3.2],['w',5.2,8.2,'clothes',DARK,.75,3.2],['w',9,12,'clothes',DARK,.75,3.2],['b',2,5.2,3.9,.72,DARK,'КИІМ • ОДЕЖДА']],
 w139:[['p',85.4,108,-1.2,.42,.1,C('#7d766c')],['b',85.5,89.4,3.66,.8,C('#51798a')],['d',87.6,'cafe',BLUE],['b',89.6,91.2,3.66,.8,YELLOW],['c',91,95.6,2.78,1.1,C('#5aa08c')],['b',91.4,95.6,3.5,.5,UMBER,'НАУБАЙХАНА • ПЕКАРНЯ'],['d',93,'bakery',UMBER,2.45],['d',97.4,'food',BROWN],['r',99.4,101.4,2.7,UMBER],['d',103.8,'clothes',BROWN],['b',95.8,99.4,3.66,.8,UMBER],['b',99.6,100.9,3.7,.9,RED],['p',101,108,3.1,4.3,.5,C('#4d5055')],['b',101.3,103.4,3.6,.8,WHITE],['w',105.8,107.7,'clothes',BROWN,.1,2.9]],
 // the trade house: a white cover, a terrace over it, a white board and a maroon band under the roof
 trade:[['p',109.9,120.9,3.15,3.55,1.5,WHITE],['p',109.9,120.9,6.6,7.5,.16,MAROON],['b',110.4,114.8,5.4,1.7,WHITE],['w',116.8,120.6,'food',BROWN,.4,2.9],['p',115.4,120.8,3.9,6.3,.06,C('#8f8474')]],
 w141:[['b',129.4,136.8,3.9,.72,RED],['w',137.6,141.4,'food',PALE,.7,2.8]],
 zar:[['d',144.4,'food',PALE,2.4],['p',142,146.8,2.66,3.3,.3,YELLOW],['p',142,146.8,2.5,2.68,.32,BLUE]],
 pav:[['p',147.1,155.7,3,4.5,.7,UMBER],['p',147.2,155.6,-1.4,.5,.12,C('#7d5a55')]],Npav:[['p',0,8.2,3,4.5,.7,UMBER],['p',0,8.2,-1.4,.5,.12,C('#7d5a55')]],Spav:[['p',0,8.2,3,4.5,.7,UMBER],['p',0,8.2,-1.4,.5,.12,C('#7d5a55')]],
 // 143: a bank behind turquoise frames on pinkish stone, a cornice, small shops with white shutters
 w143:[['p',163.4,175.6,3.3,4.7,.5,MAROON],['p',163.4,175.6,-1.2,.8,.3,STONE],['w',163.8,175.2,'office',TURQ,.8,3.2],['p',175.6,195.4,2.82,2.98,.34,CREAM],['b',176.2,181.4,4.12,.62,BLUE],['b',182,185.4,4.05,.56,RED],['b',188.6,194,4.05,.6,YELLOW],['d',178,'pharmacy',PALE,2.75],['r',180,182.4,2.7,PALE],['d',184.6,'food',PALE,2.75],['r',187,189.4,2.7,PALE],['d',191.4,'food',PALE,2.75]],
 N143:[['p',0,16.2,3.3,4.7,.5,MAROON],['p',0,16.2,-1.2,.8,.3,STONE],['w',.4,15.8,'office',TURQ,.8,3.2]],
 w145:[['p',207.2,213.4,3.2,4,.5,ORANGE]],w147:[['p',256.4,270,3.55,3.75,1.1,WHITE]],
 // 149: a blue and white board on white posts, the bay of a restaurant in red brick, a low part of cream plaster with a white band
 w149:[['c',282.8,288.4,3.5,-1.5,WHITE],['b',282.8,288.4,3.4,.62,BLUE,null,1.52],['d',285.4,'clinic',WHITE,2.8],['d',293.5,'cafe',C('#6d4a30'),3.1,5.4],['d',308.6,'salon',PALE],['p',289.4,290.6,-1.4,.7,.5,C('#7d5a4e')],['p',292.6,297.8,-1.4,.7,.5,C('#7d5a4e')],['p',289.4,290.6,.7,3.2,.5,C('#7d5a4e')],['p',296.4,297.8,.7,3.2,.5,C('#7d5a4e')],['p',289.4,297.8,3.2,3.7,.5,C('#9a7460')]],
 med:[['p',299,306.4,3,3.8,.5,WHITE],['p',299,306.4,-1.4,.7,.1,GRANITE]],
 w151:[['b',327.8,332.4,3.9,.8,C('#a03028')],['c',335,341,3.36,1.1,YELLOW],['p',332.6,334.9,.4,3.2,.1,C('#78594c')]],
 // 157: the pharmacy in green and white
 w157:[['p',502.2,509.8,3.2,4.1,.3,WHITE],['p',506,509.8,3.3,4,.34,GREEN],['p',502.4,504.6,-1,1,.12,GREEN],['p',508.9,509.8,-1,1,.12,GREEN],['p',502.4,504.6,1,3.2,.1,WHITE],['b',503,506.6,4.6,.7,WHITE]],
 // 159: a pharmacy with barred windows, a black shop under a dark blue awning, a part of grey-blue sheets
 w159:[['b',527.6,534.3,3.5,.72,WHITE],['w',528.2,534.2,'pharmacy',WHITE,.8,2.8],['b',541.4,546.2,3.95,.8,DARK],['c',541.4,546.2,3,1.1,NAVY],['p',540,541.4,-1,3.4,.12,SAND],['p',546.2,547.4,-1,3.4,.12,SAND],['p',547.4,549.8,-1,3.5,.12,C('#6d7f8c')]],
 w161:[['b',567.4,573.4,3.5,.75,YELLOW],['d',570,'electronics',BLUE],['w',572.2,574.8,'bank',BLUE,.8,2.8]],blk:[['p',586.3,592.5,2.75,3.45,.3,WHITE],['w',586.7,592.1,'clothes',DARK,.2,2.7]],Nblk:[['p',0,3,2.75,3.45,.3,WHITE],['w',.3,2.7,'clothes',DARK,.2,2.7]],
 w163:[['b',621.6,626.4,3.5,.7,YELLOW],['p',603.4,621.6,-1.2,1,.1,C('#5b5a58')],['p',626.4,636,-1.2,1,.1,C('#5b5a58')]],
 row:[['d',656.4,'cafe',UMBER,2.5],['d',663.6,'food',UMBER,2.5],['p',652.6,654.5,-1,3.2,.1,UMBER],['p',658.3,661.7,-1,3.2,.1,C('#8a3226')],['p',665.5,667.6,-1,3.2,.1,UMBER],['p',652.6,667.6,2.95,3.5,.3,UMBER],['w',658.7,661.3,'bakery',RED,.8,2.6]],
 // 190: green, blue, turquoise, red with a porch, pink; a plinth of brown brick
 e190:[['p',72.2,75,-1.4,.9,.12,C('#70574d')],['b',72.8,79,3.7,.7,GREEN],['b',79.4,85.6,3.7,.7,BLUE],['w',79,81.6,'office',PALE,.7,2.9],['b',86.6,92.2,3.7,.8,C('#7fb8b4')],['w',85.6,88,'salon',YELLOW,.5,2.9],['b',92.8,99,3.4,.6,RED,null,1.62],['c',92.8,99,3.4,-1.6,C('#6e3a30')],['c',100,105.4,3.3,1.2,PINK]],
 // 194: the podium in grey-brown tiles, large windows, a pink band; glass round the terrace on its roof
 pod:[['p',154.2,194.2,4.05,5.5,.1,C('#7d665f')],['p',154.2,194.2,-1.9,.12,.1,C('#7d665f')],['b',174.6,194,4.65,1,PINK],['b',155.4,159.4,4.6,.9,GREEN,'СУПЕРМАРКЕТ'],...[[155.2,5.4],[161.2,4.2],[169.9,4.4],[175,5.4],[181.6,5.4],[188.2,5.4]].map(([s,l],i)=>['w',s,s+l,i<2?'food':'clothes',DARK,.12,4]),['d',167.6,'office',DARK,3.6],['c',163,172,4.2,1.9,GRAPH]],
 e196:[['p',216.6,222.8,3.3,4.2,.16,DARK],['p',216.6,217.7,-1,3.3,.12,C('#a98446')],['p',221.6,222.8,-1,3.3,.12,C('#a98446')]],e198:[['c',257,263,3.36,1.2,TURQ]],
 e200:[['c',294.8,302,3.3,-1.7,WHITE],['b',295,301.8,3.4,.56,PURPLE,null,1.72]],e202:[['c',331.8,338,3.36,1.1,TURQ],['p',327.6,332.9,-1,3,.1,C('#97958f')],['p',336.9,341.4,-1,3,.1,C('#97958f')]],
 // the clinic: a pale band with small dark windows under the roof, a red plinth, a glazed stair between two sheets of pale stone
 ...Object.fromEntries([['cliN',382,416.6],['cliS',425,447]].map(([n,a,b])=>[n,[['p',a,b,12.9,14.5,.12,C('#d8d2c4')],['p',a,b,-2.6,.7,.12,C('#7d5f59')],...Array.from({length:Math.floor((b-a-1)/2.9)},(_,i)=>['g',a+1.4+i*2.9,a+2.3+i*2.9,13.3,14.1])]])),cliM:[['p',418,424.2,-1.6,14.7,.12,C('#d8d2c4')]],
 // 206d: white below, an orange band at the corner; brown brick with pale stripes at the southern end
 e206d:[['p',517.6,519.7,-1.9,3.3,.1,PALE],['p',523.5,531,-1.9,3.3,.1,PALE],['p',517.6,531,3.3,4.1,.24,ORANGE],['g',525.4,526.6,1,2.4],['p',531,551,-1.6,.8,.1,C('#7f625c')],['p',551,560.5,-1.4,3.3,.1,C('#6d5149')],['p',564.3,573.8,-1,3.3,.1,C('#6d5149')],...[.9,1.7,2.5].flatMap(h=>[['p',551,560.5,h,h+.16,.13,SAND],['p',564.3,573.8,h,h+.16,.13,SAND]]),['p',551,573.8,3.3,3.9,.16,WHITE],['g',553.4,555,1.1,2.4],['g',557,558.6,1.1,2.4],['g',567,568.6,1.1,2.4],['g',570.4,572,1.1,2.4]],
 // 206e: a long yellow board, a grey shop with white windows, a brown one, stone with pillars and lamps at the southern corner
 e206e:[['b',584,590,3.6,.6,YELLOW],['p',591,602.6,-1.4,.8,.1,C('#5c4a44')],['b',592,600.6,3.6,.5,C('#6f7173')],['w',592.4,599.6,'food',WHITE,.8,2.8],['p',606.6,609.4,-1,3.4,.1,UMBER],['p',602.8,606.6,3.3,3.7,.2,C('#4d5a52')],['p',609.4,618,3.3,4.1,.2,UMBER],['w',613.4,617.8,'clothes',BROWN,.4,3],['p',618.4,629.8,3.2,4,.3,STONE],['p',618.4,622.5,-.6,3.2,.1,STONE],['p',626.3,629.8,-.6,3.2,.1,STONE],...[618.6,621.4,622.6,626.4,629.4].map(s=>['p',s-.22,s+.22,-.6,3.2,.34,C('#c6b196')])],
 e13:[['p',642.4,672.8,-1.2,.9,.1,C('#5b5a58')],['b',659.6,664.6,3.5,.7,RED],['b',664.8,672.6,3.5,.7,TEAL]],
 // 165: boards round the corner of Utepov
 w165:[['b',669.6,677.6,3.45,.85,WHITE],['d',675,'cafe',BROWN]],S165:[['b',10.6,13.1,3.45,.85,TEAL],['b',8.2,10.4,3.45,.7,GREEN],['b',3.2,8,3.45,.7,C('#c9a9a6')],['d',9.2,'clinic',PALE]]};
/** long fronts with balconies from 3.76 m up: what hangs over their shops stays below */
const UNDER=new Set(['w139','w143','w149','e190','e200','e206d','e206e','w159','w161','w163','w165','S165','e13']);
/** a screen of concrete before the storeys of the institute: between upright pipes leaning bars that cross, and a pair of small open boxes beside every second pipe. n columns, m rows from h0 to h1 */
function screen({S},W,h0,h1,n=30,m=6){
 const N=[W.nx,0,W.nz],D=[0,-1,0],w=(W.L-.6)/n,h=(h1-h0)/m,o=.62,b=.2,t=.07,dark=CONC.map(v=>v*.5),flat=(p,q,r,s,c)=>S.trim.quad(W.at(...p,o),W.at(...q,o),W.at(...r,o),W.at(...s,o),N,null,c);
 const bar=(x0,y0,x1,y1,c)=>{const l=Math.hypot(x1-x0,y1-y0),a=-(y1-y0)/l*t,e=(x1-x0)/l*t;flat([x0-a,y0-e],[x1-a,y1-e],[x1+a,y1+e],[x0+a,y0+e],c);S.trim.quad(W.at(x0-a,y0-e,b),W.at(x1-a,y1-e,b),W.at(x1-a,y1-e,o),W.at(x0-a,y0-e,o),D,null,dark)};
 W.B(S.trim,W.L/2,(h0+h1)/2,.05,W.L-.1,h1-h0,.1,[.085,.08,.075]);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=.3+i*w,y=h0+j*h,k=CONC.map(v=>v*(.9+.16*((i*7+j*5)%4)/3)),c=x+w/2,v=y+h/2;
  /* four bars that leave a small square open in the middle */bar(x+.05,y+.02,c-.02,v-.3,k);bar(c+.02,v-.3,x+w-.05,y+.02,k);bar(x+.05,y+h-.02,c-.02,v+.3,k);bar(c+.02,v+.3,x+w-.05,y+h-.02,k);
  for(const g of[-1,1])bar(c+g*.02,v-.3,c+g*.3,v,k),bar(c+g*.3,v,c+g*.02,v+.3,k);
  if((i+j)%2){for(const e of[-.36,.36]){const q=x+.02,r=v+e;for(const[a,d,l,u]of[[-.3,0,.1,.66],[.3,0,.1,.66],[0,-.29,.5,.1],[0,.29,.5,.1]])W.B(S.trim,q+a,r+d,o+.06,l,u,.34,k)}}}
 for(let i=0;i<=n;i++)W.B(S.met,.3+i*w,(h0+h1)/2,o+.1,.075,h1-h0,.075,i%3?[.5,.48,.45]:[.36,.27,.21]);
}
/** boxes of fruit on a slanting stand, l along the street, under a string of lamps or a tent; g = the side of the buyers */
function stall(q,l,g){if(!q)return;const S=q.S,F=['#c8331f','#d98a1c','#5f8f2c','#c9b22c','#7a2440','#d9672a','#8fae3a'].map(v=>C(v)),n=Math.round(l/.62);q.B(S.trim,0,0,.32,l,.7,1.3,C('#5c5148'),false);
 for(let i=0;i<n;i++)for(let r=0;r<3;r++){const u=-l/2+(i+.5)*l/n,v=g*(.42-r*.42),y=.72+r*.14;q.B(S.trim,u,v,y,l/n-.05,.16,.4,C('#a98b5e'),false);q.B(S.trim,u,v,y+.09,l/n-.12,.1,.32,F[(i*3+r*5+i*r)%7],false)}}
/** a post of soft plastic, red with white bands: it bends under a wheel, so it is not solid */
const flap=q=>{if(!q)return;q.B(q.S.met,0,0,.04,.32,.08,.32,DARK,false);for(let k=0;k<5;k++)q.B(q.S.met,0,0,.17+k*.17,.13,.171,.13,k%2?WHITE:RED,false)};
/** the fronts of both pieces of the avenue (elif-serkebaev-south.js is the other): draws FACE, a list as above, on the walls of W and gives back what the single houses need. UNDER = the walls with balconies over their shops */
export function dress(kit,{W,FACE,UNDER,leg,A}){const{S,y,X,Z}=kit,{wall}=wallsOf(kit,W),place=(s,d,yaw=0)=>{const[,,ux,uz]=leg(s);return streetObjects(kit,A,[ux,uz])(s,d,yaw)};
 const along=(n,U,s)=>{const w=W[n];if(!/^[a-z]/.test(n))return s;const p=A(s,0),tx=U.nz,tz=-U.nx;return(p[0]-w[2])*tx+(p[1]-w[3])*tz};
 /** the shop doors of a wall, those of the map too: metres from its left end */
 const doorsOf=(n,U)=>kit.T.fronts.map(f=>[f.x+X-W[n][2],f.z+Z-W[n][3]]).filter(([x,z])=>Math.abs(x*U.nx+z*U.nz)<1).map(([x,z])=>x*U.nz-z*U.nx).filter(u=>u>0&&u<U.L);
 const drawn=(n,U,a,b)=>[along(n,U,a),along(n,U,b)].sort((p,q)=>p-q);
 /** pieces of a wall beside its own doors, given as they are drawn, from and to; what the common rule hung there goes, up to the height h, the doors stay */
 const beside=(U,own)=>{let R=[[0,U.L]];for(const[a,b]of own)R=R.flatMap(([p,q])=>q<a||p>b?[[p,q]]:[[p,a],[b,q]].filter(v=>v[1]-v[0]>.3));return R},bare=(U,own,h)=>unhang(kit,U,[[U.L/2,(h+4.4)/2,U.L,h-4.4],...beside(U,own).map(([a,b])=>[(a+b)/2,2.2,b-a-.8,3.6])]);
 /** the common sill of the storey runs across the doors in one piece: whatever is longer than half the wall and hangs below the height h goes */
 const noSill=(U,h)=>{const a=U.at(0,0,0),A=S.trim.q.a;for(let o=0;o<S.trim.q.n;o+=27){if(A[o+26]<0||Math.hypot(A[o+3]-A[o],A[o+5]-A[o+2])<U.L/2)continue;const x=(A[o]+A[o+6])/2-a[0],z=(A[o+2]+A[o+8])/2-a[2],d=x*U.nx+z*U.nz,u=x*U.nz-z*U.nx;if(d>.02&&d<1.2&&u>0&&u<U.L&&(A[o+1]+A[o+7])/2<h)for(let k=3;k<12;k++)A[o+k]=A[o+k%3]}};
 /** a glazed door with a show window beside it and steps down to the pavement: u = the middle, top = height over the floor */
 const entry=(U,u,trade,frame,top=2.85,w=3.1)=>{const v=u-w/2+.62,p=U.at(v,0,.5),g=y(p[0]+X,p[2]+Z)-p[1],h=Math.max(0,g)+.03,t=Math.min(top,h+2.3),dark=frame.map(c=>c*.45);displayWindow(kit,U,u+.6,w-1.3,{trade,frame,bottom:Math.max(.5,h+.35),top});
  U.B(S.trim,v,(h+top)/2,.07,1.24,top-h,.14,dark);S.gl.quad(U.at(v-.46,h+.12,.16),U.at(v+.46,h+.12,.16),U.at(v+.46,t-.1,.16),U.at(v-.46,t-.1,.16),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.085,.1,.11]);for(const e of[-.54,.54])U.B(S.trim,v+e,(h+t)/2,.16,.14,t-h,.08,frame);for(const e of[h+.06,t-.03])U.B(S.trim,v,e,.16,1.2,.12,.08,frame);U.B(S.met,v+.34,h+1.05,.21,.04,.5,.05,STEEL);
  if(g<-.1){const n=Math.max(1,Math.round(-g/.17)),r=-g/n;for(let i=0;i<n;i++){const o=.9+i*.3;U.B(S.trim,v,(g-.15-i*r)/2,o/2,1.7,-g+.15-i*r,o,C('#a7a399').map(c=>c*(1-.05*i)))}if(-g>.3){const q=U.at(v,0,.45);(kit.T.boxes??=[]).push({x:q[0],z:q[2],ux:U.nz,uz:-U.nx,hl:.85,hw:.45,h:-g,k:'step'})}}};
 /** an awning flat enough to stay under a balcony and over a show window: attached at h + .4, k deep */
 const shade=(U,a,b,h,k,c)=>{const d=Math.hypot(k,.45),q=(u,o,e)=>U.at(u,h+e,o),N=[U.nx,0,U.nz];S.trim.quad(q(a,k,-.05),q(b,k,-.05),q(b,.1,.4),q(a,.1,.4),[U.nx*.45/d,k/d,U.nz*.45/d],null,c);S.trim.quad(q(b,k,-.05),q(a,k,-.05),q(a,.1,.4),q(b,.1,.4),[0,-1,0],null,c.map(v=>v*.5));S.trim.quad(q(a,k,-.3),q(b,k,-.3),q(b,k,-.05),q(a,k,-.05),N,null,c);S.trim.quad(q(b,k,-.3),q(a,k,-.3),q(a,k,-.05),q(b,k,-.05),[-U.nx,0,-U.nz],null,c.map(v=>v*.6))};
 // ---- the fronts of the list above
 for(const n in FACE){const U=wall(n);if(!U)continue;const low=UNDER.has(n),own=doorsOf(n,U);
  const items=FACE[n].filter(e=>e[0]!=='d').map(([k,a,b,...o])=>{const p=along(n,U,a),q=along(n,U,b);return[k,Math.max(0,Math.min(p,q)),Math.min(U.L,Math.max(p,q)),...o]});
  // air conditioners behind what is drawn go, the doors of the shops stay
  unhang(kit,U,items.flatMap(([k,a,b,...o])=>{const[h0,h1]=k==='p'?o:k==='b'?[o[0]-o[1]/2,o[0]+o[1]/2]:k==='w'?[o[2],o[3]]:k==='r'?[0,o[0]]:k==='c'?[o[0]-.4,o[0]+.6]:o;let R=[[a,b]];for(const u of own)R=R.flatMap(([p,q])=>q<u-2.3||p>u+2.3?[[p,q]]:[[p,u-2.3],[u+2.3,q]].filter(v=>v[1]-v[0]>.9));return R.map(([p,q])=>[(p+q)/2,(Math.max(h0,.3)+Math.min(h1,low?3.4:h1))/2,q-p-.8,Math.max(.1,Math.min(h1,low?3.4:h1)-Math.max(h0,.3))])}));
  for(const[k,a,b,...o]of items){const u=(a+b)/2,l=b-a;if(l<.1)continue;
   if(k==='p'){let[h0,h1,d,c]=o;if(low&&h1>3.7&&h0>1){h0=Math.max(2.72,h0-h1+3.7);h1=3.7}U.B(S.trim,u,(h0+h1)/2,d/2,l,h1-h0,d,c)}
   else if(k==='b'){const[h,t,c,text,out]=o,m=low?Math.min(h,3.68-t/2):h;sign(kit,U,u,l,m,{color:c,text,height:t,offset:out||(own.some(v=>v>a-1.5&&v<b+1.5)?.36:.2)})}
   else if(k==='w')displayWindow(kit,U,u,l,{trade:o[0],frame:o[1],bottom:o[2],top:o[3]});
   else if(k==='r')rollShutter(kit,U,u,l,o[0],o[1],.14);
   else if(k==='g'){U.B(S.trim,u,(o[0]+o[1])/2,.08,l+.16,o[1]-o[0]+.16,.16,PALE);S.gl.quad(U.at(a,o[0],.175),U.at(b,o[0],.175),U.at(b,o[1],.175),U.at(a,o[1],.175),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.06,.075,.085])}
   else if(k==='c')o[1]>0?shade(U,a,b,low?Math.min(o[0],3.2):o[0],o[1],o[2]):covers(kit,wall,[[n,a,b,low?Math.min(o[0],2.98):o[0],o[1],o[2]]])}
  for(const[k,m,...o]of FACE[n])if(k==='d')entry(U,along(n,U,m),...o)}
 return{wall,place,along,drawn,beside,bare,noSill,entry,shade}}
export function draw(kit){const{S,rod,here,y,X,Z}=kit,{wall,place,along,drawn,beside,bare,noSill}=dress(kit,{W,FACE,UNDER,leg,A});
 let U;
 // ---- the trade house: a rail round the terrace over the white cover
 if(U=wall('trade'))for(const h of[4,4.5])U.B(S.met,U.L/2,h,1.42,U.L,.05,.05,STEEL);if(U)for(let i=0;i<=8;i++)U.B(S.met,.1+i*(U.L-.2)/8,4.02,1.42,.05,.98,.05,STEEL);
 // ---- 145: the porch on two posts of stone
 if(U=wall('w145')){U.B(S.trim,13,3.2,1.2,5.6,.2,2.4,PALE);U.B(S.trim,13,3.62,2.32,5.6,.74,.2,ORANGE);for(const u of[10.6,15.4]){U.B(S.trim,u,1,2.05,.55,4.2,.55,C('#a59786'));const p=U.at(u,0,2.05);if(p)(kit.T.posts??=[]).push({x:p[0],z:p[2],r:.34,k:'post'})}}
 // ---- 192: a pale field with two columns of dark rhombs, one to a storey
 if(U=wall('e192')){unhang(kit,U,[[8.4,6.8,7.4,13]]);const f=3.17,D=C('#5f544c'),P=C('#ab9e85'),h0=.75;U.B(S.trim,8.4,h0+2*f,.04,7.2,4*f,.08,P);paint(kit,U,[0,1,2,3].flatMap(j=>[6.6,10.2].map(u=>[D,[u-1.66,h0+(j+.5)*f,u,h0+j*f+.06,u+1.66,h0+(j+.5)*f,u,h0+(j+1)*f-.06]])))}
 // ---- 194: blue glass at the upper corners, blue bays, the yellow foot; glass round the roof of the podium, the raised terrace with its rail
 if(U=wall('e194')){for(const u of[2.6,U.L-2.6])curtain(kit,U,u,37.6,4.6,5,3,1,C('#3f6fa8'),[.09,.13,.2]);for(const[a,b]of[[0,U.L]])U.B(S.trim,(a+b)/2,12.35,.05,b-a,.45,.1,C('#8a7a66'))}
 if(U=wall('pod')){unhang(kit,U,[[U.L/2,2.2,U.L,4]]);const m=16,d=(U.L-.4)/m;for(let i=0;i<m;i++)S.gl.quad(U.at(.2+i*d,5.45,.02),U.at(.2+(i+1)*d,5.45,.02),U.at(.2+(i+1)*d,6.5,.02),U.at(.2+i*d,6.5,.02),[U.nx,0,U.nz],[0,0,1,0,1,1,0,1],[.2,.25,.29]);U.B(S.met,U.L/2,6.54,.02,U.L-.3,.08,.08,GRAPH);
  U.B(S.trim,14.6,-.9,1.1,29.2,1.86,2.2,C('#d3cfc6'));U.B(S.trim,14.6,.04,1.12,29.4,.08,2.26,C('#8f8b84'));for(const h of[.55,1.02])U.B(S.met,14.6,h,2.14,29.2,.05,.05,STEEL);for(let i=0;i<=20;i++)U.B(S.met,.05+i*29.1/20,.54,2.14,.05,1,.05,STEEL);for(const u of[.04,29.16])for(const h of[.55,1.02])U.B(S.met,u,h,1.1,.05,.05,2.1,STEEL);U.B(S.trim,7,-.75,2.22,11.6,1.1,.04,C('#a8352c'))}
 // ---- 153: dark narrow windows in white panels, red gates for the engines, a red plinth
 if(U=wall('w153')){const n=16;cladFront(kit,U,{lv:2,h:7.45,bay:U.L/n,win:[.95,1.75],sill:1,panes:1,color:SLAB,frame:DARK,joint:.62,foot:C('#7d3f39'),skip:(i,l)=>l===0&&i>4&&i<15||l===1&&i%2===1,seed:3});for(let k=0;k<5;k++){const u=U.L*(5+k*2+1)/n,g=-1.35+(4-k)*.31;U.B(S.met,u,(g+3.5)/2,.1,4.7,3.5-g,.2,C('#7d1c17'));U.B(S.met,u,(g+3.35)/2,.13,4.3,3.35-g,.22,C('#8a3a33'));for(const e of[-1.4,-.47,.47,1.4])S.gl.quad(U.at(u+e-.36,2.1,.25),U.at(u+e+.36,2.1,.25),U.at(u+e+.36,2.8,.25),U.at(u+e-.36,2.8,.25),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.08,.1,.11]);U.B(S.met,u,(g+3.35)/2,.25,.05,3.35-g,.03,C('#6d1712'))}}
 // ---- 155: the screen, granite and shop windows under it, folded sheets the colour of rust; both ends of pale panels with long windows
 if(U=wall('w155')){const own=[drawn('w155',U,466.6,469.45)];noSill(U,4);bare(U,own,17.5);for(const[a,b]of beside(U,own))U.B(S.trim,(a+b)/2,.9,.06,b-a,5.4,.12,GRANITE);for(let i=0;i<9;i++){const u=2.1+i*4.17;if(own.every(([a,b])=>u+1.7<a||u-1.7>b))displayWindow(kit,U,u,3.2,{trade:['food','cafe','office'][i%3],bottom:.35,top:2.85,frame:UMBER})}
  U.B(S.trim,U.L/2,4.2,.5,U.L+.4,1.16,1,RUST);sign(kit,U,U.L-5,4,4.2,{color:DARK,text:'РЕСТОРАН',height:.9,offset:1.1});screen(kit,U,4.8,15.4);tinParapet(kit,U,{h0:15.3,h1:17.5,o0:.75,o1:1.05,step:.5,color:RUST})}
 for(const[n,g]of[['N155',1],['S155',-1]])if(U=wall(n)){unhang(kit,U,[[U.L/2,9,U.L,17]]);const L=U.L,a=g>0?1.9:.5,b=g>0?L-.5:L-1.9;U.B(S.trim,L/2,6.8,.05,L,17,.1,SLAB);for(let k=0;k<9;k++)U.B(S.met,g>0?.12+k*.2:L-.12-k*.2,8.6,.16,.1,14,.16,C('#6d7378'));tinParapet(kit,U,{h0:15.3,h1:17.5,o0:.15,o1:.4,step:.5,color:RUST});
  for(let j=0;j<4;j++){const y0=4.9+j*2.75,m=8,d=(b-a)/m;U.B(S.trim,(a+b)/2,y0+.8,.07,b-a+.16,1.76,.14,PALE);for(let i=0;i<m;i++)S.gl.quad(U.at(a+i*d+.05,y0,.15),U.at(a+(i+1)*d-.05,y0,.15),U.at(a+(i+1)*d-.05,y0+1.6,.15),U.at(a+i*d+.05,y0+1.6,.15),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.075,.09,.1].map(v=>v*(.8+.5*((i*3+j*5)%4)/3)))}}
 // ---- the clinic: the stair behind dark blue glass
 if(U=wall('cliM'))curtain(kit,U,U.L/2,7,3.2,12.4,3,4,C('#22345f'),[.05,.07,.14]);
 // ---- 206b: glass in a white grid on three sides, piers and boxes of white, a portal of red-brown granite, pale stone round the glass in the north
 const LINE=[.55,.55,.52],GOLD=C('#7b8478');
 if(U=wall('tow')){const own=[drawn('tow',U,486.05,489.4)];noSill(U,4);bare(U,own,33);for(const[a,b]of beside(U,own))U.B(S.trim,(a+b)/2,1.2,.03,b-a,5.8,.06,GRANITE);U.B(S.trim,U.L/2,3.9,.035,U.L,.5,.07,GRANITE);curtain(kit,U,U.L/2,17.4,U.L-.3,26.4,18,8,GOLD,LINE);U.B(S.trim,U.L/2,31.8,.1,U.L,2.4,.2,SAND);for(const u of[.35,8.4,16.4,U.L-.35])U.B(S.trim,u,17.4,.2,.42,26.6,.4,WHITE);
  for(let j=0;j<6;j++)U.B(S.trim,1.7,9+j*3.3,.6,3,1.35,1.2,WHITE);for(const[u,j]of[[10.2,1],[10.2,3],[10.2,5],[12.9,2],[12.9,4],[12.9,6]])U.B(S.trim,u,6.6+j*3.3,.45,1.5,1.5,.9,WHITE);
  for(const u of[3.4,7,10.6])curtain(kit,U,u,1.9,2.7,3,3,1,[.09,.1,.1],[.5,.49,.45]);
  /* the portal round the door, rails between its pillars */for(const[a,b]of[[17.5,19.7],[22.7,24.5]])for(const h of[.5,1])U.B(S.met,(a+b)/2,h,2.1,b-a,.05,.05,STEEL);U.B(S.trim,21,3.9,1.2,8.4,1.5,2.4,C('#6f5c55'));for(const u of[17.2,20,22.4,24.8]){U.B(S.trim,u,1,2.1,.7,4.6,.7,C('#5c4a43'));const p=U.at(u,0,2.1);(kit.T.posts??=[]).push({x:p[0],z:p[2],r:.42,k:'post'})}}
 if(U=wall('Ntow')){unhang(kit,U,[[14,16,12,30]]);curtain(kit,U,15.2,16,9.2,26,7,8,GOLD,LINE);for(const u of[7,9.6])curtain(kit,U,u,16.4,1,29,1,9,GOLD,LINE);for(let j=0;j<6;j++)U.B(S.trim,U.L-1.1,9+j*3.3,.6,2.2,1.35,1.2,WHITE)}
 if(U=wall('Stow')){unhang(kit,U,[[6,16,12,30]]);curtain(kit,U,6,17.4,11.6,26.4,8,8,C('#6f8790'),LINE)}
 // ---- 206e: iron lamps on the pillars of the corner
 if(U=wall('e206e'))for(const s of[618.6,621.4,626.4,629.4])U.B(S.met,along('e206e',U,s),2.35,.42,.16,.34,.16,DARK);
 // ---- on the pavements: fruit before 139A and 143, tents, a cash machine, the booth at the fire station
 stall(place(117.6,13.2),4.4,-1);stall(place(181.6,14),5.2,-1);stall(place(189.4,14),4.4,-1);marketTent(place(182,13.4),{w:4,h:2.5,cloth:C('#1f3f8f')});marketTent(place(117.6,12.9),{w:3.2,h:2.4,cloth:C('#24479a')});marketTent(place(309.4,14.8),{w:3.6,h:2.4,cloth:C('#2c57b0')});stall(place(309.4,15.6),3,-1);
 cashBooth(place(538.4,15.4),{l:1.3,w:1.2,h:2.4,color:C('#b3241c'),machine:C('#d8d8d2')});guardBooth(place(428.6,16.4),{wall:C('#d9d9d4'),roof:C('#7d2a26')});
 // ---- the zigzag rail of turquoise pipes before 147
 for(const s of[231,238.6,246.2])pipeRail(place(s,12.5),7.4,[TURQ,TURQ],.95);
 // ---- the crossing at 169: lights on arms from both sides, signs; signs along the street
 signalPost(place(176.6,8.7),{arm:5,side:-1,g:-1,h:7.2,foot:[.47,.48,.48]});signalPost(place(160,-7.6),{arm:4.6,side:1,g:1,h:7.2,foot:[.47,.48,.48]});roadSign(place(173.8,8.6),{kind:'cross',g:-1,w:.8});roadSign(place(163,-7.5),{kind:'cross',g:1,w:.8});
 for(const[s,d,g]of[[104.4,9,-1],[389,9,-1],[434.6,8.9,-1],[348.6,-9,1],[582.4,-9,1],[674,-9,1]])noStopSign(place(s,d),{g,plate:false});roadSign(place(464.8,-8.6),{kind:'parking',g:1});roadSign(place(508,-9),{kind:'parking',g:1});
 namesBoard(place(84.6,-8.6),[['→','ТИМИРЯЗЕВ'],['→','ЖАРОКОВ']],{g:1});
 for(const s of[127,134,141,148,155,180,187.4,195,203,211,220,230,241])flap(place(s,0));
 // ---- the wires
 const[,,ux,uz]=leg(340);trolley(kit,WPOST.map(([s,d])=>[...A(s,d),1,d]),uz,-ux);trolley(kit,EPOST.map(([s,d])=>[...A(s,d),-1,-d]),-uz,ux)}
