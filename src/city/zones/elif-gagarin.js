// Zone elif: Gagarin avenue from Kurmangazy to Satpaev, its eastern half and the boulevard, 650 m. Outlines and addresses: OpenStreetMap (December 2026), storeys too. Looks, only looked at: KartaView drive 7187977 (1 May 2023, northward on the
// eastern half); the satellite picture of Esri for the annex of 100, the dark pavilion, the podium of 124, the court, the broad walk and the rows of cars. Written by s = metres south of Kurmangazy along the middle of the EASTERN half (one-way
// north, kerbs near |d| = 5) and d = metres to the west of it: A(s, d); the boulevard is plus, the houses of the east are minus. Posts and shelters stand about ten metres before the place the camera wrote down: its fixes lag.
// On no picture from the ground: the western half and its houses (only the satellite, only the ends at Abay and Satpaev), the yards, the walls behind the thicket at Mynbaev. They keep the general look. The words on the boards are general words. Format: README.md here.
import {P} from './kit.js';import {C} from './republic-parts.js';import {axisOf,dress,r2} from './elif-serkebaev.js';
import {roadSign,noStopSign,namesBoard,signalPost,screenPillar,pipeRail,cladFront,tinFence,lowWall,roadPaint,wallText} from './street-kit.js';
const AX=[[0,-4754.6,1978.2],[9.54,-4753.7,1987.7],[70.12,-4747.9,2048],[147.29,-4740.4,2124.8],[192.61,-4735.9,2169.9],[203.57,-4734.8,2180.8],[221.6,-4728.5,2197.7],[241.51,-4721.4,2216.3],[256.09,-4719.9,2230.8],[316.44,-4713.4,2290.8],[327.81,-4712.1,2302.1],[386.74,-4706.9,2360.8],[443.55,-4702.1,2417.4],[454.56,-4701.6,2428.4],[462.9,-4700.8,2436.7],[586.83,-4688.3,2560],[654.78,-4681.4,2627.6],[668.64,-4680.1,2641.4],[682.6,-4678.8,2655.3]];
export const{leg,A}=axisOf(AX);
const strip=(s0,s1,d0,d1)=>[A(s0,d0),A(s1,d0),A(s1,d1),A(s0,d1)],line=(...L)=>L.map(p=>A(...p)),SOUTH=174.5,EAST=84.5;
const h1=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses
const SLABS={lv:8,kind:3,k:10,sd:.6,wall:'#b8b0a0',h:26.3,shape:0,shops:0,balconies:false,entrances:[]},low=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:4,shape:1,roof,...o});
export const houses=[
 // 100: a flat wall of stone slabs with small windows and not one balcony; its two bits over the passage
 [-4715,2053,SLABS],[-4708,2125,SLABS],[-4708,2120,SLABS],
 // behind the thicket at Mynbaev: low houses under grey tin; the green roof on the corner, the two halves of 68
 [-4677,2381,low('#b7ab95','#84898a',{entrances:[A(409,-33.75)]})],[-4677,2412,low('#b3a893','#7b7f80',{h:3.6,entrances:[A(440,-29.35)]})],[-4671,2447,P(3,'#b9ad97',.5,{h:10.5,shape:1,roof:'#46574f'})],[-4656,2453,P(5,'#b3a48c',.5,{h:16.9,shape:0,roof:'#8d8a84'})],[-4652,2453,P(5,'#b3a48c',.5,{h:16.9,shape:0,roof:'#8d8a84'})],
 // the kiosk on the boulevard is built again below, of boards
 [-4721,2422,{gone:true}]];
const vol=(s0,s1,d0,d1,o)=>({ring:strip(s0,s1,d0,d1).flat(),kind:1,lv:1,k:8,sd:.4,blank:true,shape:0,shops:0,...o});
/** what the map does not have: the two halls of pale stone along the footway before 100, the dark pavilion at Abay, the podium of 124; the kiosk of boards */
export const build=[vol(25,87,-19.2,-14.8,{h:6.8,lv:2,wall:'#b9b2a1',roof:'#8d8a82'}),vol(8,23.6,-18.4,-14.4,{h:5.6,wall:'#b9b2a1',roof:'#5d7a5c'}),vol(293,310,-31.6,-15.6,{h:4.9,wall:'#2b3034',roof:'#4a4d50'}),vol(318.6,383,-24,-17.6,{h:10.8,lv:3,wall:'#a9aaa8',roof:'#8d8a84'}),vol(445.2,449.3,14.9,22.7,{h:2.7,wall:'#4a4d4f',roof:'#565e60'})];
/** the way into the food shop of 100, in place of the small shop of the map */
export const fronts=[[...A(111.5,-27.2),0]];

// ---------------------------------------------------------------- the ground
/** cars stand aslant with their noses to the houses on a strip level with the road */
const PARK=[[24,42],[345,385],[391,441],[485,509],[580,600]];
export const wide=PARK.map(([a,b])=>line([a,-4.8],[a+3,-9.4],[b-3,-9.4],[b,-4.8]));
const cut=(a,b,f)=>{const n=Math.max(1,Math.round((b-a)/36)),l=(b-a)/n;return Array.from({length:n},(_,i)=>f(a+i*l,a+(i+1)*l))},lay=(code,s0,s1,d0,d1,c=null,over=true)=>cut(s0,s1,(a,b)=>[code,strip(a,b,d0,d1),c,over]);
/** the walk in the middle of the boulevard: d of its axis on the map */
const MID=[[262,32.5],[299,32.4],[361,31.5],[413,30.1],[443,29],[463,29],[495,29.5],[552,30.6],[583,30.8],[654,31.4]],mid=s=>{let i=0;while(i<MID.length-2&&MID[i+1][0]<s)i++;const[a,b]=[MID[i],MID[i+1]];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])};
const broad=(a,b)=>cut(a,b,(p,q)=>[2,line([p,mid(p)-2.2],[q,mid(q)-2.2],[q,mid(q)+2.2],[p,mid(p)+2.2]),null,true]);
const COURT=[411.4,435.4,13.6,27.6];
export const inlay=[
 // the boulevard: grass right up to the kerb where the common rule lays a second pavement; the broad walk
 ...lay(0,22,186,5.3,10.8),...lay(0,268,437,5.3,9.6),...lay(0,470,650,5.3,9.2),...broad(262,442),...broad(464,653),
 // the blue court in its red rim
 [8,strip(...COURT),[98,52,46,255]],[8,strip(COURT[0]+1.6,COURT[1]-1.6,COURT[2]+1.6,COURT[3]-1.6),[50,68,98,255]],
 // the east: paving from the footway to the stone halls and the shops of 100, round the pavilion and before 124, to the porches of 132; behind the strips of cars the footway goes on closer to the houses
 ...lay(2,8,42,-14.4,-9.9),...lay(2,42,88,-14.7,-9.9),...lay(2,88,141,-26.6,-9.9),...lay(2,288,314,-15.5,-10.2),[2,line([341,-8.2],[346,-9.5],[384,-9.5],[391,-8.2],[391,-17.4],[341,-17.4]),null,true],...lay(2,318.6,341,-17.4,-9.8),...lay(2,570,593,-16.8,-11.8),
 // before the door of the kiosk
 [2,strip(449.3,450.5,14.6,23),null,true]];

// ---------------------------------------------------------------- lamps: tall grey posts on the boulevard, one on the other side at the shops of 100
const LAMP=[[27,5.6],[56,5.6],[87,5.6],[117,5.6],[147,5.6],[176,5.6],[104,-7.1],[136,-7.1],[272,5.5],[301,5.5],[331,5.5],[360,5.6],[389,5.6],[419,5.6],[472,5.5],[501,5.4],[530,5.4],[559,5.5],[588,5.5],[617,5.5],[645,5.5]];
const TURN=(s,g)=>{const[,,ux,uz]=leg(s);return+Math.atan2(-ux*g,uz*g).toFixed(3)};
export const lamps=LAMP.map(([s,d])=>[...A(s,d),TURN(s,d>0?1:-1),1]);
/** the rows of the map at both kerbs go, the trees below stand where the pictures have them; nothing grows through the new walls and the broad walk */
export const clear=[...cut(22,188,(a,b)=>strip(a,b,5,10.4)),...cut(266,440,(a,b)=>strip(a,b,5,9.4)),...cut(468,652,(a,b)=>strip(a,b,5,9)),...cut(14,146,(a,b)=>strip(a,b,-26.8,-5)),...cut(264,318,(a,b)=>strip(a,b,-33,-5)),...cut(318,391,(a,b)=>strip(a,b,-24.6,-5)),...cut(391,447,(a,b)=>strip(a,b,-21.4,-5)),...cut(466,652,(a,b)=>strip(a,b,-16.6,-5)),
 ...[[262,442],[464,653]].flatMap(([a,b])=>cut(a,b,(p,q)=>line([p,mid(p)-2.7],[q,mid(q)-2.7],[q,mid(q)+2.7],[p,mid(p)+2.7]))),strip(COURT[0]-.8,COURT[1]+.8,COURT[2]-.8,COURT[3]+.8),strip(449,451.6,14.4,23.2),strip(179.4,182,-8.2,-5.9)];
/** a row: height, kind, how far one may stand off its place across the street, then [s, d], … */
const row=(h,kind,w,L)=>L.map(([s,d])=>[...A(s,d+w*(h1(s,7)-.5)),r2(h*(.84+.32*h1(s,3))),kind]),all=(d,...S)=>S.map(s=>[s,d]);
export const trees=[
 // the boulevard: old elms and maples close to the kerb, their crowns over the left lane
 ...row(12.5,'elm',1.6,all(8,33,43,63,71,80,96,110,124,133,154,168)),...row(11,'street',1.6,all(8.2,38,50,75,92,103,129,141,161,181)),...row(12,'street',1.4,all(7.8,276,285,296,309,322,336,349,364,377,394,408,425,433)),...row(13,'elm',1.4,all(7.8,280,291,304,316,328,342,356,371,383,401,414)),
 ...row(13,'elm',1.2,all(8,478,488,508,522,537,552,568,582,597,612,628,640)),...row(12,'street',1.2,all(8,483,494,515,528,545,574,590,604,621,634)),...row(14,1,1,all(8,498,563)),
 // east: elms before the blank wall, old poplars at the shops
 ...row(9.5,'elm',.5,all(-11.6,31,47,58,70,83)),...row(8.5,'street',.4,all(-11.4,39,52,64,76)),...row(13,'street',.4,all(-7.1,109,114.6,120,126,131)),...row(10,'elm',.6,all(-11,98,118,129)),
 // two young ones behind the board on the corner of Abay
 ...row(4.4,'street',.1,[[177.4,-8.4],[179.2,-9.3]]),
 // the wood of poplars before Abay, two great trees at the pavilion and the mouth of the lane
 ...row(14.5,1,1.4,all(-13.6,268.6,270.8,275.4,277.8,283,285.6)),...row(11.5,'street',.2,all(-7,271,278.4,286.6)),...row(12.5,'elm',2.4,all(-19,267,275.4,287)),...row(10.5,'elm',.2,all(-7.1,293.4,297.6)),...row(13.5,'elm',.2,[[325.4,-7.2],[333,-7.1]]),
 // old trunks behind the cars before 124, the thicket on both sides of Mynbaev
 ...row(13,'elm',.3,all(-10.8,350,361,372)),...row(12.5,'street',.3,all(-13.4,402.6,419,434)),...row(9,'street',2,all(-16.2,399.6,406,411.6,417,423.4,429,436,441)),...row(8,'elm',1.6,all(-18.8,397,404,410,416,422.4,428,434.6,440)),...row(2.6,4,2.4,all(-13.4,396,401,405,409,414,418.4,424,427.6,432,438)),
 ...row(9.5,'street',2,all(-14.4,469,473.6,478,483,488,494,499.6)),...row(11,'elm',.3,all(-7,474,481)),...row(2.6,4,1.4,all(-12.9,467,471,475.6,480,485.6,491,496.6)),
 // a dense row of poplars and maples before 132
 ...row(15.5,1,.5,all(-13.2,511,515.4,519.6,524,528.6,533,542,546.4,551)),...row(10,'street',.4,all(-7,514,522.6,531,540,549,558,567,576.6)),...row(9,'elm',.6,[[506,-14.2]]),...row(13,1,.4,all(-13,556,561.4,566)),
 ...row(12,'street',.4,all(-13.2,595.4,601.4)),...row(11,'elm',1,all(-14.4,607,618,624)),...row(11,'elm',.4,all(-13,629.4,636,642.6)),...row(10.5,'street',.2,all(-7,619,625,632,640))];

// ---------------------------------------------------------------- things
const FENCED=[[COURT[0],COURT[2]],[COURT[1],COURT[2]],[COURT[1],COURT[3]],[COURT[0],COURT[3]],[COURT[0],COURT[2]]];
/** 2 hedge, 5 a solid core of what is only drawn: the net round the court, the sheets before the thicket, the wall of the terrace */
export const fences=[{kind:5,h:3,P:line([COURT[0],19.6],[COURT[0],COURT[2]],[COURT[1],COURT[2]],[COURT[1],COURT[3]],[COURT[0],COURT[3]],[COURT[0],21.4])},{kind:5,h:2.1,P:line([392,-20.8],[443,-20.8])},...[[91,101],[106,112],[116,127],[131,140]].map(([a,b])=>({kind:5,h:.6,P:line([a,-12.9],[b,-12.9])})),
 ...[[488,519],[521.6,556],[560,593],[597,648]].map(([a,b])=>({kind:2,h:.8,P:line([a,7],[b,7])}))];
export const wires=[],masts=[],boards=[[...A(356,-11.6),SOUTH,4,1],[...A(234,-8.6),SOUTH,2,2],[...A(183.4,-6.9),SOUTH,3,1]];
const slant=(s,k=0)=>{const[,,ux,uz]=leg(s),t=.86+.1*(h1(s,5)-.5),c=-Math.cos(t),e=Math.sin(t);return[...A(s,-7.2-k),+(ux*c+uz*e).toFixed(3),+(uz*c-ux*e).toFixed(3)]};
export const cars=[28.6,32,35.4,349.6,353,359.8,363.2,366.6,373.4,376.8,380,395.4,398.8,402.2,409,412.4,415.8,422.6,426,432.8,436.2,489.6,493,499.8,503.2,585,588.4,595].map(s=>slant(s));
/** the shelter of the map at Mynbaev stands twelve metres to the south on the pictures, the one before Satpaev eight */
export const moveStops=[[-4705.6,2301.5,...A(339.6,-6.6)],[-4680.25,2574,...A(610,-6.6)]];
export const things=[[...A(86.6,-8.4),EAST,'stop'],[...A(82.8,-7.6),EAST,'bin'],...[[300,1],[338,-1],[372,1],[404,-1],[486,1],[524,-1],[566,1],[604,-1],[640,1]].flatMap(([s,g])=>[[...A(s,mid(s)+g*2.9),g>0?EAST:EAST+180,'bench'],[...A(s+2,mid(s)+g*2.9),g>0?EAST:EAST+180,'bin']])];
const ink=roadPaint(A);
/** an arrow for those who ride north: straight on, with a branch to the left (L) or to the right (R) */
const arrow=(s,d,k)=>{const n=14,g=k==='L'?1:-1,head=(p,u,l,w)=>Array.from({length:n},(_,i)=>{const t=(i+.5)/n*l,h=w*(1-i/n);return ink.line([p[0]+u[0]*t-u[1]*h,p[1]+u[1]*t+u[0]*h],[p[0]+u[0]*t+u[1]*h,p[1]+u[1]*t-u[0]*h],l/n+.01)}),e=Math.SQRT1_2;
 return[ink.line([s+2.4,d],[s-1,d],.18),...head([s-1,d],[-1,0],1.3,.46),...(k==='s'?[]:[ink.line([s+1.5,d+g*.06],[s+.72,d+g*.84],.18),...head([s+.74,d+g*.82],[-e,g*e],.8,.36)])]};
const zig=(s0,s1)=>{const n=Math.round((s1-s0)/3),l=(s1-s0)/n;return Array.from({length:n},(_,i)=>ink.line([s0+i*l,i%2?-3.2:-4.6],[s0+(i+1)*l,i%2?-4.6:-3.2],.12,1))};
const solid=(a,b)=>[-1.67,1.67].flatMap(d=>cut(a,b,(p,q)=>ink.line([p,d],[q,d],.13)));
export const marks=[...[[29,'LsR'],[52,'LsR'],[281,'ssR'],[302,'ssR'],[474.6,'LsR']].flatMap(([s,k])=>[...k].flatMap((v,i)=>arrow(s,3.3-i*3.3,v))),...arrow(228,3.3,'L'),...arrow(228,0,'s'),...arrow(228,-3.3,'s'),...solid(15,48),...solid(266,296),...solid(467.6,480),...zig(76,97),...zig(598,619),
 ink.line([14.6,-4.7],[14.6,4.7],.35),ink.line([264.4,-4.7],[264.4,4.7],.35),ink.line([467,-4.7],[467,4.7],.35),ink.line([470.4,-4.7],[470.4,4.7],.3,1)];

// ---------------------------------------------------------------- the picture
const PALE=[.6,.6,.58],DARK=[.05,.052,.056],GRAPH=[.055,.058,.064],RED=[.4,.03,.025],WHITE=[.68,.68,.66],GREY=C('#8d9092'),STEEL=[.42,.43,.43],YELLOW=C('#d9a51c'),BROWN=C('#5c5149'),UMBER=C('#3f2c25'),NAVY=C('#2b4a86'),GREEN=C('#2f7a54'),STONE=C('#bdb6a4'),K=[.02,.022,.024];
const W={w100:[-4715,2053,-4725.8,1988.6,-4713.9,2118.4],w132:[-4664,2529,-4677.9,2495.9,-4670.8,2564.3]};
/** walls of what is built above, by s and d: a point inside, the left and the right end */
for(const[n,p,l,r]of[['hall',[50,-17],[25,-14.8],[87,-14.8]],['Nhall',[50,-17],[25,-19.2],[25,-14.8]],['Shall',[50,-17],[87,-14.8],[87,-19.2]],['small',[16,-16],[8,-14.4],[23.6,-14.4]],['Nsmall',[16,-16],[8,-18.4],[8,-14.4]],['Ssmall',[16,-16],[23.6,-14.4],[23.6,-18.4]],
 ['pav',[301,-23],[293,-15.6],[310,-15.6]],['Npav',[301,-23],[293,-31.6],[293,-15.6]],['Spav',[301,-23],[310,-15.6],[310,-31.6]],['pod',[350,-20],[318.6,-17.6],[383,-17.6]],['Npod',[350,-20],[318.6,-24],[318.6,-17.6]],['Spod',[350,-20],[383,-17.6],[383,-24]],['kioS',[447,19],[449.3,22.7],[449.3,14.9]],['kioN',[447,19],[445.2,14.9],[445.2,22.7]],['kioE',[447,19],[449.3,14.9],[445.2,14.9]],['kioW',[447,19],[445.2,22.7],[449.3,22.7]]])W[n]=[...A(...p),...A(...l),...A(...r)];
/** the fronts, wall by wall, in the words of elif-serkebaev.js: p sheet, w show window, b board, c cover, r shutter, g dark glass, d door */
const FACE={
 // 100: a cafe in brown, a supermarket behind white cloth, a shop in blue and yellow
 w100:[['p',91,106,-1,4.2,.1,BROWN],['b',91.6,104,3.75,.6,RED],['w',91.6,95.6,'cafe',UMBER,.4,3],['d',98,'cafe',UMBER],['w',100.4,105,'cafe',UMBER,.4,3],['p',106,124.4,-1,4.4,.1,PALE],['b',107,123.6,4,.9,WHITE,null,.36],['p',106.4,109,.2,3.1,.24,WHITE],['p',114.2,118.6,.2,3.1,.24,WHITE.map(v=>v*.93)],['d',120.6,'food',PALE],
  ['p',125,142.6,-1,3.3,.1,PALE],['p',125,142.6,3.3,4.2,.4,YELLOW],['w',126,131.6,'showcase',NAVY,.4,3.1],['d',134,'showcase',NAVY],['w',136.4,142,'showcase',NAVY,.4,3.1]],
 // the southern end of the stone hall: a frame of brown stone round a dark board, a door
 hall:[['p',77.4,87,5.2,6.2,.34,BROWN],['p',77.4,78.6,-1,5.2,.34,BROWN],['p',85.8,87,-1,5.2,.34,BROWN],['p',79.4,82.4,2.4,4.7,.1,DARK],['d',84.4,'office',UMBER,2.6]],
 pod:[['b',326,330,3.9,.7,C('#8f2f2c')],['d',328,'clothes',DARK,3.2],['w',331,335,'clothes',DARK,.4,3.2],['b',342,347,3.9,.7,GREEN],['d',344.4,'pharmacy',DARK,3.2],['w',347.6,351.6,'pharmacy',DARK,.4,3.2],['w',356,360,'office',DARK,.4,3.2],['d',364,'office',DARK,3.2],['w',368,372,'office',DARK,.4,3.2],['w',375,379,'office',DARK,.4,3.2]],
 w132:[['p',571,579,-1,3.2,.1,C('#b9b2a2')],['b',571.4,578.6,3.4,.62,YELLOW],['d',575,'food',UMBER],['p',585.3,588.7,-1,3.1,.1,C('#b9b2a2')],['b',583.6,590.4,3.4,.62,NAVY],['d',587,'office',PALE]]};
/** a mast at the right kerb with an arm over the road for those who ride north: names, lanes, the yellow rhomb or the triangle, light, countdown; one more light on the post. [s, d of the post, lanes, names, yield, countdown] */
const GANTRY=[[18,-6.5,'LsR',[['↑','ШЕВЧЕНКО'],['↔','ҚҰРМАНҒАЗЫ']],false,true],[222.4,-6.6,'Lss',[['↑','ҚҰРМАНҒАЗЫ'],['←','АБАЙ']],true,false],[262.4,-6.2,'ssR',[['↑','ҚҰРМАНҒАЗЫ'],['→','АБАЙ']],true,true],[465.4,-6.6,'LsR',[['↑','АБАЙ'],['↔','МЫҢБАЕВ']],false,true]];
const lights=(q,u,v,h)=>{q.B(q.S.met,u,v,h,.24,1,.36,K,true);for(let k=0;k<3;k++)q.B(q.S.met,u+.14,v,h+.3-k*.3,.05,.2,.2,k===2?[.02,.5,.2]:k?[.09,.06,.01]:[.1,.015,.01],true)};
function gantry(place,s,d,lanes,names,give,count){const q=place(s,d);if(q){const{S}=q,y=6.35,sheet=(v,P,c,o=.12)=>q.Q(S.met,P.map(([a,b])=>[o,v-a,y+b]),[1,0,0],c),W=[.7,.7,.68];
  q.rod(S.met,[0,0,-.2],[0,0,8.3],.15,PALE);q.post(0,0,.24);for(const h of[y-.66,y+.66])q.rod(S.met,[0,0,h],[0,9.6,h],.045,GREY);for(let v=.4;v<9.4;v+=1.5)q.rod(S.met,[0,v,y-.66],[0,v+.75,y+.66],.022,GREY);
  // three lanes on blue
  const c=5.15;q.B(S.met,.06,c,y,.07,1.25,2.95,C('#1f63c0'),true);[...lanes].forEach((k,i)=>{const x=(i-1)*.95,g=k==='L'?-1:1;sheet(c,[[x-.05,-.46],[x+.05,-.46],[x+.05,.2],[x-.05,.2]],W);sheet(c,[[x-.17,.18],[x+.17,.18],[x,.48],[x,.48]],W);if(k!=='s'){sheet(c,[[x,-.2],[x+g*.24,-.2],[x+g*.24,-.1],[x,-.1]],W);sheet(c,[[x+g*.22,-.3],[x+g*.42,-.15],[x+g*.42,-.15],[x+g*.22,0]],W)}if(i)for(const b of[-.42,-.1,.22])sheet(c,[[x-.5,b],[x-.45,b],[x-.45,b+.2],[x-.5,b+.2]],W)});
  // the sign
  const r=7.25;if(give){q.B(S.met,.05,r,y,.05,1.2,1.2,WHITE,true);sheet(r,[[-.5,.4],[0,-.48],[.5,.4],[.5,.4]],C('#c22a24'));sheet(r,[[-.33,.3],[0,-.28],[.33,.3],[.33,.3]],W,.135)}else{sheet(r,[[-.58,0],[0,-.58],[.58,0],[0,.58]],W);sheet(r,[[-.46,0],[0,-.46],[.46,0],[0,.46]],C('#e0a81c'),.135)}
  lights(q,.1,8.2,y);if(count){q.B(S.met,.1,8.95,y+.28,.2,.5,.56,K,true);for(const e of[-.13,.13])q.B(S.met,.22,8.95+e,y+.28,.03,.32,.16,[.75,.22,.03],true)}lights(q,.24,0,3.1)}
 const n=place(s,d+2.1);if(n)namesBoard({...n,rod(){},post(){}},names,{g:1,w:2.75,row:.55,foot:5.75})}
/** machines for exercise, yellow pipes on the grass */
const trainer=(q,k)=>{if(!q)return;const{S}=q,Y=C('#e0ad1a');q.rod(S.met,[0,0,-.2],[0,0,k%2?1.5:1.9],.06,Y);q.post(0,0,.3);if(k%2){q.rod(S.met,[-.7,0,1.35],[.7,0,1.35],.04,Y);for(const g of[-1,1]){q.rod(S.met,[g*.5,0,1.35],[g*.5,.3,.35],.03,Y);q.B(S.met,g*.5,.36,.3,.18,.06,.4,DARK,true)}}else{q.rod(S.met,[0,0,.5],[0,.9,.5],.05,Y);q.B(S.met,0,.9,.58,.42,.08,.42,DARK,true);q.rod(S.met,[-.45,.1,1.75],[.45,.1,1.75],.04,Y);for(const g of[-1,1])q.rod(S.met,[g*.45,.1,1.75],[g*.45,.45,1.35],.03,Y)}};
export function draw(kit){const{S,rod,here,y,X,Z,bars}=kit,{wall,place}=dress(kit,{W,FACE,UNDER:new Set(['w132']),leg,A});
 let U;
 // ---- the stone halls: slabs in even rows, brown piers, a thin tin rim; the portal of brown stone with a cover at s 35
 for(const[n,h,at]of[['hall',6.8,[4.4,14.2,19,23.8,28.6,33.4,38.2,43,47.8]],['Nhall',6.8,[]],['Shall',6.8,[]],['small',5.6,[.5,5.2,10,15]],['Nsmall',5.6,[]],['Ssmall',5.6,[]]])if(U=wall(n)){const f=(u0,u1,h0,h1,o,c)=>S.trim.quad(U.at(u0,h0,o),U.at(u1,h0,o),U.at(u1,h1,o),U.at(u0,h1,o),[U.nx,0,U.nz],null,c);
  const m=Math.round(h/.62);for(let j=0;j<m;j++)f(0,U.L,j*h/m,(j+1)*h/m,.03,STONE.map(v=>v*(.94+.1*h1(j,n.length))));for(let j=1;j<m;j++)f(0,U.L,j*h/m-.012,j*h/m+.012,.036,STONE.map(v=>v*.62));f(0,U.L,-1.2,.02,.034,C('#5f574d'));
  for(const u of at)U.B(S.trim,u,h/2-.5,.05,.62,h+1,.1,BROWN);U.B(S.met,U.L/2,h+.04,.1,U.L+.24,.16,.3,C('#6b655b'))}
 if(U=wall('hall')){const u=9.4;for(const e of[-1.5,1.5])U.B(S.trim,u+e,1.6,.35,.7,5.2,.7,BROWN);U.B(S.trim,u,4.3,.35,3.7,1.1,.7,BROWN);U.B(S.trim,u,1.2,.05,2.3,5,.08,UMBER);S.gl.quad(...[[u-.85,-.1],[u+.85,-.1],[u+.85,2.4],[u-.85,2.4]].map(([a,b])=>U.at(a,b,.1)),[U.nx,0,U.nz],[.3,.25,.7,.25,.7,.75,.3,.75],[.06,.055,.05]);for(const e of[-.9,0,.9])U.B(S.met,u+e,1.15,.12,.07,2.6,.06,UMBER.map(v=>v*1.6));U.B(S.trim,u+2.5,1.7,.06,.7,.5,.06,C('#c9a53a'));
  U.B(S.trim,42,3.1,.07,.05,.05,.05,BROWN)}
 // ---- the pavilion: dark ribs from the ground to the roof, squares of ochre and grey scattered under the northern part of the eaves, the boxes of the air conditioners
 for(const n of['pav','Npav','Spav'])if(U=wall(n)){U.B(S.met,U.L/2,2,.03,U.L,5.8,.06,GRAPH);for(let u=.2;u<U.L;u+=.42)U.B(S.met,u,2,.075,.05,5.8,.03,GRAPH.map(v=>v*1.7));U.B(S.met,U.L/2,4.82,.1,U.L+.24,.38,.3,DARK);U.B(S.met,U.L/2,5.26,.05,U.L+.2,.56,.12,DARK);
  if(n==='pav')for(let i=0;i<13;i++)for(let j=0;j<4;j++){const r=h1(i,j+31);if(r<.52||i>6&&r<.8)continue;U.B(S.met,.6+i*.9,4.35-j*.62,.1,.86,.58,.05,[C('#a9853f'),C('#8b8f90'),C('#c9c5b6'),C('#a9853f')][(i*3+j)%4])}
  if(n==='Spav')for(const u of[3,6.4,9.6]){U.B(S.met,u,1.5,.3,.9,.66,.36,WHITE);U.B(S.met,u-.12,1.5,.49,.46,.46,.02,[.2,.2,.2])}
  if(n==='Npav'){U.B(S.met,12,1.1,.1,1.1,2.5,.08,C('#6d7072'));U.B(S.met,12.36,1,.16,.05,.3,.05,DARK)}}
 // ---- the podium of 124: pale grey plates, two rows of small windows over the shops, a rail along its roof
 for(const n of['pod','Npod','Spod'])if(U=wall(n)){cladFront(kit,U,{lv:3,h:10.7,bay:3.2,win:[1.15,1.75],sill:.95,panes:1,color:C('#a7a9a8'),frame:GRAPH,foot:C('#6d6f70'),joint:.8,seed:n.length,skip:(i,l)=>l===0||h1(i,l+3)<.16});
  for(let u=.3;u<U.L;u+=1.6)U.B(S.met,u,11.3,-.3,.05,1.1,.05,PALE);for(const h of[11.35,11.85])U.B(S.met,U.L/2,h,-.3,U.L-.5,.05,.05,PALE)}
 for(const[s,l]of[[338,7],[354,6]])pipeRail(place(s,-15.4),l,[PALE,PALE],1);
 // ---- red letters on the white board of the food shop in 100
 if(U=wall('w100')){const a=U.at(0,0,0),t=s=>{const p=A(s,-27);return(p[0]-X-a[0])*U.nz-(p[1]-Z-a[2])*U.nx};wallText(kit,U,'СУПЕРМАРКЕТ',t(111.4),4,.62,RED,{offset:.485});wallText(kit,U,'ПРОДУКТЫ',t(119.6),4,.44,RED,{offset:.485})}
 // ---- 132: rails at the two porches
 for(const s of[570.2,578.4,582.6,591.6]){const q=place(s,-14.9,90);if(q)pipeRail(q,2.6,[STEEL,STEEL],1)}
 // ---- a low wall of concrete with earth behind it before the shops of 100, grey sheets before the thicket at Mynbaev
 for(const[a,b]of[[91,101],[106,112],[116,127],[131,140]])lowWall(place,a,b,-12.9,{h:.6,color:C('#7d776d')});tinFence(place,392,443,-20.8,{h:2.1,color:C('#8f9290'),side:1,seed:11});
 // ---- the kiosk: upright boards of orange wood on a dark foot, a flat roof that stands out, a dark door to the road of Mynbaev
 for(const n of['kioS','kioN','kioE','kioW'])if(U=wall(n)){const w=C('#a5622c');U.B(S.trim,U.L/2,.1,.04,U.L,.9,.08,GRAPH);for(let u=.09;u<U.L;u+=.18)U.B(S.trim,u,1.58,.03,.15,2.06,.05,w.map(v=>v*(.78+.4*h1(u*10|0,n.charCodeAt(3)))));U.B(S.met,U.L/2,2.56,.1,U.L+.4,.26,.24,GRAPH);U.B(S.met,U.L/2,2.76,.2,U.L+.7,.2,.8,GRAPH);U.B(S.met,U.L/2,2.99,.05,U.L+.2,.48,.12,GRAPH);if(n==='kioS'){U.B(S.met,U.L*.56,1.25,.06,1.5,2.1,.1,C('#34383a'));U.B(S.met,U.L*.56,1.25,.115,.04,2,.02,DARK);U.B(S.trim,U.L*.24,1.7,.07,.32,.42,.03,C('#d9b53a'))}}
 // ---- the court: a green net between posts, two baskets
 {const G=C('#1f5a3c');for(let i=0;i<4;i++){const[a,b]=[FENCED[i],FENCED[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(L/3);for(let k=0;k<n;k++){const p=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n],m=A(...p(k+.5));if(!here(...m)||i===3&&Math.abs(p(k+.5)[1]-20.5)<1.2)continue;const e=A(...p(k)),f=A(...p(k+1)),g=(q,h)=>[q[0]-X,y(...q)+h,q[1]-Z],D=Math.hypot(f[0]-e[0],f[1]-e[1]),t=[(f[0]-e[0])/D,(f[1]-e[1])/D];
   rod(S.met,g(e,-.2),g(e,3.05),.04,G);for(const h of[.1,1.5,3])rod(S.met,g(e,h),g(f,h),.025,G);for(let r=0;r<2;r++)bars.quad(g(e,.1+r*1.45),g(f,.1+r*1.45),g(f,1.55+r*1.45),g(e,1.55+r*1.45),[-t[1],0,t[0]],[0,0,D*2.2,0,D*2.2,1,0,1],G)}}
  for(const[s,g]of[[414,1],[432.8,-1]]){const q=place(s,20.6);if(!q)continue;q.rod(S.met,[-g*.6,0,-.2],[-g*.6,0,3.1],.08,STEEL);q.post(-g*.6,0,.14);q.rod(S.met,[-g*.6,0,3.1],[g*.4,0,3.1],.05,STEEL);q.B(S.met,g*.42,0,3.3,.05,1.05,1.7,WHITE,true);for(let k=0;k<8;k++){const o=a=>[g*.72+Math.cos(a*Math.PI/4)*.23,Math.sin(a*Math.PI/4)*.23,3];q.rod(S.met,o(k),o(k+1),.015,[.6,.13,.04])}}}
 // ---- the yellow machines at s 80…100
 [[77.2,16.4],[83.6,16.2],[88,14],[92.6,16],[97,14.6]].forEach(([s,d],k)=>trainer(place(s,d,k*40),k));
 // ---- masts over the lanes and the lights of the crossings
 for(const g of GANTRY)gantry(place,...g);
 // the white plate with the word stop in two languages on its own thin post beside the mast before Abay; the boards of the street are solid
 const stop=place(262.8,-7.2);if(stop){stop.rod(S.met,[0,0,-.2],[0,0,2.7],.03,STEEL);stop.post(0,0,.08);stop.B(S.met,.03,0,2.5,.04,.56,1,WHITE,true);const F=stop.dir(1,0),V={nx:F[0],nz:F[2],at:(u,h,o)=>stop.p(.03+o,-u,h)};wallText(kit,V,'ТОҚТА',0,2.64,.19,DARK,{offset:.03});wallText(kit,V,'СТОП',0,2.37,.19,DARK,{offset:.03})}
 for(const[s,d]of[[356,-11.6],[234,-8.6],[183.4,-6.9]])place(s,d)?.post(0,0,.24);
 signalPost(place(441,6.3),{arm:4.4,side:-1,g:1,h:7.6,foot:PALE});for(const[s,d]of[[14.6,6.2],[196,6.4],[466,6.3],[441,-6.6]])signalPost(place(s,d),{arm:.2,side:d>0?1:-1,g:1,h:3.9,foot:YELLOW});
 for(const[s,d,g]of[[12.6,-6.4,1],[12.4,6.6,1],[440.6,-7.6,1],[439.6,7.4,1],[467.2,7.4,1],[463.2,-7.8,1]]){const q=place(s,d);if(!q)continue;roadSign(q,{kind:'cross',g,w:.8});q.B(S.met,.03,0,1.95,.05,.38,.8,C('#eab012'),true);q.B(S.met,.06,0,1.95,.02,.26,.66,WHITE,true);for(const e of[-.15,.15])q.B(S.met,.075,e,1.94,.02,.14,.14,DARK,true)}
 noStopSign(place(483.4,-6.6),{g:1,plate:false});roadSign(place(605,-6.4),{kind:'stop',g:1,w:.62});
 // ---- the bright pillar at the pavilion, a white board that shows the way to a car park
 screenPillar(place(304,-8.7),{h:6.3,w:1.9,word:'ЖАРНАМА',fields:[C('#c98a78'),C('#a77fc0'),C('#c79fc9'),C('#c99fb8')],frame:C('#8c4fb0')});namesBoard(place(347.6,-10.6),[['→','ПАРКИНГ']],{g:1,w:2,row:.9,foot:2.3})}
