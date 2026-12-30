// Zone mikro: Abai avenue from 345 m to 690 m west of Yantarnaya street, both sides: micro-districts 3 (north) and 6 (south), up to the crossing with Sain street. It goes on where abaya-25.js ends and uses its frame:
// a = metres west of Yantarnaya, b = metres north of the line (-7672, 3867) - (-7950, 4072).
// Outlines, addresses, crossing, paths: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView 5948905 (21 August 2022, westward on the northern half, every 13 m of the piece); the hotel 48А from the pictures of its booking pages (2025);
// kerbs, bays, ditches, roofs, the painted island: satellite picture of Esri, moved 1.5 m south so that its kerbs meet those of the map. Storeys: 2GIS (11 five, 48А four), the others by shadows and by their neighbours.
// The outline of house 11 on the map holds a low link at its western end as well: here they are two houses.
// On no photograph from the ground: the fronts of 27, 26, 25 and 24 behind their trees, house 48, the pavilions 5А, everything on the yard side. They are plain. Boards carry general words. Format: README.md here.
import {HALL,SHOP} from './kit.js';import {C,STEEL,tools} from './republic-parts.js';import {trolley,curtain} from './opera-kit.js';import {at} from './abaya-25.js';
import {five,fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,streetObjects,roadPaint,roadSign,turnSign,signalPost,pipeRail,canopy,panelJoints,balconyColumns,scrollFence,childrenBoard,schemeBoard,noStopSign,noseSign} from './street-kit.js';
export {at};
const LEN=Math.hypot(278,205),U=[-278/LEN,205/LEN],N=[-U[1],U[0]];
const R=P=>P.map(p=>at(...p)),strip=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=HEAD(-N[0],-N[1]),WEST=HEAD(...U),EAST=HEAD(-U[0],-U[1]);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const line=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};

// ---------------------------------------------------------------- kerbs from north to south. NT, NB, ST, SM as the map has them, NK and SB as they are: the northern half gains a lane after the drive at 440, the southern one has a bay for cars
const NT=line([[346,1.4],[360,2],[380,2.75],[400,3.5],[420,4.5],[440,5.1],[460,5.6],[480,6],[500,6.75],[520,7.1],[540,8],[560,9],[580,10],[600,11.25],[620,12.25],[640,12.75],[655,14.5]]);
const NK=line([[346,1.4],[360,2],[380,2.75],[400,3.5],[420,4.5],[442,5.2],[460,6.5],[485,7.4],[525,9.1],[560,10.6],[600,12.6],[628,13.3],[645,13.5],[655,14.6]]);
const NB=line([[346,-8.97],[360,-8],[380,-7.5],[400,-6.5],[420,-5.5],[440,-5],[460,-4.5],[480,-4],[500,-3.5],[520,-3],[540,-2],[560,-1],[580,.25],[600,1],[620,2.25],[640,2.75],[660,3.25],[680,4.25],[690,4.75]]);
const ST=line([[346,-17.25],[360,-16.5],[380,-15.5],[400,-14.5],[420,-13.5],[440,-12.5],[460,-11.25],[480,-10.25],[500,-9.25],[520,-8.5],[540,-7],[560,-5.25],[580,-3.5],[600,-2.5],[620,-1.5],[640,-.25],[660,.75],[680,2.5],[690,3.5]]);
const SM=line([[346,-27.1],[360,-26.75],[380,-25.5],[400,-24.5],[420,-23.5],[440,-22.25],[460,-21.5],[480,-20.5],[500,-19.25],[520,-18.5],[540,-17],[560,-15.25],[580,-13.5],[600,-12.5],[620,-11.25],[640,-10.6],[655,-9.75]]);
const SB=line([[346,-27.1],[362,-26.9],[383,-26.9],[400,-26.4],[431,-25.8],[437,-28.4],[475,-27.6],[479,-24.6],[492,-23.8],[520,-22.6],[550,-19.9],[580,-18.2],[600,-16.9],[625,-14.4],[645,-11.4],[655,-9.8]]);
/** the footpaths, their northern edge */
const NP=line([[346,15.4],[360,16.2],[380,16.75],[400,17.25],[420,18.2],[440,19.3],[483,21.3],[520,23.7],[560,26.3],[600,29],[637,31.2]]),SP=line([[346,-35],[360,-34.75],[380,-33.75],[400,-32.75],[424,-31.6],[478,-29.4],[500,-27.75],[520,-26.75],[540,-25.5],[560,-24],[580,-22.5],[600,-21.75],[620,-20.75],[642,-19.4]]);
const FB=a=>NB(a)-.75,MIDDLE=a=>(NB(a)+ST(a))/2;
/** the front of house 11 */
const FRONT=a=>-45.69+(a-503.17)*.0528;
const steps=(a0,a1,s)=>{const n=Math.max(1,Math.round((a1-a0)/s));return Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n)};
/** the ground between two lines, cut into pieces: one long ring would be cut by every triangle of the road */
const between=(f,g,a0,a1,piece=44)=>steps(a0,a1,piece).slice(1).map((e,i,L)=>{const s=i?L[i-1]:a0,K=steps(s,e,9);return R([...K.map(a=>[a,f(a)]),...K.slice().reverse().map(a=>[a,g(a)])])});
const lay=(code,rings,tint=null)=>rings.map(r=>[code,r,tint,true]),up=(f,d)=>a=>f(a)+d;

// ---------------------------------------------------------------- the ground
export const wide=[...between(up(NT,-1.2),NK,444,650),...between(up(SM,1.2),SB,352,651),
 // the lawn in the middle ends at the gap to turn round; from there on only paint parts the two halves
 ...between(up(NB,.9),up(ST,-.9),519,694),R([[516.2,-2.4],[519.4,-2.4],[519.4,-5]]),R([[516.2,-9.2],[519.4,-9.2],[519.4,-6.6]]),
 // cars stand before the pavilions 5А and before the cafe 24А
 R([[385,-25],[399,-24.6],[399,-33.4],[385,-34.2]]),R([[641.5,20],[664,21.8],[672,26],[678,31.4],[677,35.4],[668,36],[651,36],[644,32.6]])];
const EARTH=[126,110,82,200],DRY=[122,112,78,170];
const GREEN=[[346,482.6],[487.4,519]],DITCH=[[346,481.6],[489.4,512]];
export const inlay=[
 // the lawn in the middle: one ditch near the southern half with trodden earth before it, the crossing
 ...GREEN.flatMap(([a,b])=>lay(0,between(up(NB,.3),up(ST,-.3),a,b))),...DITCH.flatMap(([a,b])=>[...lay(12,between(up(ST,.9),up(ST,.1),a,b),DRY),...lay(3,between(up(ST,1.55),up(ST,1),a,b,60))]),[2,strip(482.6,487.4,-10.4,-3.6),null,true],
 // north: the end of the platform; lawn from the kerb to the only path, a ditch in it; the crossing goes up to the path
 [2,R([[346,.7],[357.4,1.6],[357.4,8.4],[346,8.2]]),null,true],...lay(0,between(up(NP,-2.6),up(NK,-.3),357.4,437)),...lay(0,between(up(NP,-2.6),up(NK,-.3),443,628)),...lay(0,between(up(NP,4.2),NP,444,482)),...lay(2,between(NP,up(NP,-2.6),346,437)),...lay(2,between(NP,up(NP,-2.6),443,637)),
 ...[[361,434],[446,480.6],[489.6,624]].flatMap(([a,b])=>lay(3,between(up(NK,2.35),up(NK,1.8),a,b))),[2,R([[482.6,7],[487.4,7.2],[487.4,19.2],[482.6,19]]),null,true],...lay(0,between(()=>19.4,up(NK,-.3),641.6,662)),[0,R([[628.6,13],[641.8,13.2],[641.8,19.5],[635,19.5]]),null,true],
 // south: lawn, the walk in it, broad and of asphalt between the pavilions and the street at 481
 ...lay(0,between(up(SB,.3),()=>-39,346,385)),...lay(0,between(up(SB,.3),()=>-38.6,399,478)),...lay(0,between(up(SB,.3),()=>-40.8,485,579)),...lay(0,between(up(SB,.3),()=>-37,585,640)),
 [0,R([[641,-12.2],[646,-11.6],[655,-10.1],[663,-10.9],[668,-13.2],[668,-15.4],[641,-16.6]]),null,true],...lay(2,between(SP,up(SP,-2.6),346,424)),...lay(2,between(up(SP,1),()=>-36.4,424,478)),...lay(2,between(SP,up(SP,-2.5),485,579)),...lay(2,between(SP,up(SP,-2.5),585,642)),[2,R([[482.6,-24.4],[487.4,-24],[487.4,-30.6],[482.6,-31]]),null,true],
 // before the doors: pavilions 5А, the shop on the corner, the pavilion across the street, house 11, house 48
 [2,R([[365,-36],[399.4,-34.6],[399.4,-40],[393.6,-45],[365,-45]]),null,true],[2,R([[459.6,-36.3],[478.6,-36.3],[478.6,-39.6],[459.6,-39.6]]),null,true],[2,R([[485,-30.4],[501,-29.6],[501,-36],[485,-36]]),null,true],
 ...lay(2,between(up(FRONT,3.4),up(FRONT,-.2),503,582)),[2,R([[510.6,-29],[513.2,-28.9],[513.2,-42],[510.6,-42.2]]),null,true],[2,R([[543.6,-27],[546.2,-26.9],[546.2,-40.4],[543.6,-40.6]]),null,true],[2,R([[587.4,-42.5],[628,-40],[628,-36.6],[587.4,-39.1]]),null,true],[2,strip(604,606.6,-38.4,-23.4),null,true],
 // the terrace of the restaurant beside the shop, soil under the old trees at the kerb where cars climb
 [2,R([[429,-37.4],[463.6,-37.4],[463.8,-52],[446,-52],[429,-46.4]]),null,true],[0,R([[494,-24.6],[520,-23.4],[545,-21.2],[545,-23.4],[520,-25.6],[494,-26.8]]),EARTH,true],[0,R([[402,-27],[422,-26.6],[422,-30],[402,-30.4]]),DRY,true],...[[431.2,-40.4],[447.4,-41],[456.8,-46.8],[441.6,-48]].map(([a,b])=>[0,strip(a-.8,a+.8,b-.8,b+.8),EARTH,true])];

// ---------------------------------------------------------------- houses
/** entrances on the yard side of a house of the northern row: the wall starts at a0, b0 and climbs by k */
const yard=(a0,b0,k,L)=>L.map(a=>at(a,b0+(a-a0)*k));
export const houses=[
 // north: known from the map and from above only; one red roof goes over 26 and 25
 [...at(396,31),five('panel',{wall:'#b3aa9b',sd:.79,h:16.9,shape:1,roof:'#aaa69b',plinth:'#6f675d',shops:0,entrances:yard(367.06,36.53,.0425,[377,396,415])})],
 [...at(478,34),five('panel',{wall:'#b9ae9d',sd:.83,h:16.9,shape:1,roof:'#a1474a',plinth:'#73695d',shops:0,entrances:yard(449.33,38.61,.0457,[459,478,497])})],
 [...at(536,37),five('panel',{wall:'#aca28f',sd:.77,h:16.9,shape:1,roof:'#a8494b',plinth:'#6a6358',shops:0,entrances:yard(507.25,41.19,.0517,[517,536,555])})],
 [...at(614,40),five('panel',{wall:'#a59d92',sd:.86,h:16.9,shape:2,roof:'#5b4b45',plinth:'#5f574e',shops:0,entrances:yard(583.75,45.11,.0495,[594,613,632])})],
 [...at(661,47),SHOP(1,'#cbb896',{h:5.2,shape:0,roof:'#6b5a50',shops:0,plinth:C('#6a4a3c')})],
 // south
 [...at(433,-63),five('panel',{lv:4,wall:'#b2a593',sd:.87,h:13.8,shape:0,roof:'#6b716c',plinth:'#76695a',balconies:false,shops:0,blind:e=>e.L<14,entrances:[at(412.8,-61.65),at(430.4,-68.9),at(447.9,-76.12)]})],
 [...at(471,-55),{...HALL(7.8,'#cdb27c',{shape:0,roof:'#9aa9ab'}),kind:1}],[...at(542,-50),{gone:true}],
 [...at(608,-47),five('plaster',{lv:4,wall:'#c6bca7',sd:.72,h:13.8,shape:2,roof:'#b4ae9f',plinth:'#7d7264',shops:0,entrances:[at(598,-53.25),at(617,-52.09)]})],
 [...at(658,-49),{lv:4,kind:4,k:5,sd:.5,h:16.6,wall:'#3a5c98',shape:0,roof:'#a5aaa8',entrances:[at(670.9,-41.8)]}],
 // the second row, seen between the others
 [...at(464,-108),five('panel',{lv:4,wall:'#a99e8c',sd:.81,h:13.8,shape:0,roof:'#74766f',plinth:'#76695a',shops:0})],[...at(677,-89),five('panel',{wall:'#b5ab9c',sd:.76,h:16.9,shape:1,roof:'#a7b0ae',plinth:'#70675c',shops:0})]];
/** walls that carry something, [a point inside, left, right] as seen from outside */
const PLACE={n27:[[396,31],[425.83,26.25],[367.52,23.76]],n26:[[478,34],[507.56,29.49],[449.79,26.77]],n25:[[536,37],[565.62,32.55],[507.78,29.52]],n24:[[614,40],[643.25,35.62],[584.27,32.69]],
 cafe:[[661,47],[676.08,41.06],[645.89,39.62]],cafeW:[[661,47],[675.49,54.92],[676.08,41.06]],six:[[433,-63],[408.67,-46.1],[461.95,-68.07]],sixE:[[433,-63],[403.77,-57.92],[408.67,-46.1]],sixW:[[433,-63],[461.95,-68.07],[456.99,-79.87]],
 shop:[[471,-55],[463.67,-39.22],[478.19,-38.95]],shopE:[[471,-55],[464,-66.37],[463.67,-39.22]],shopW:[[471,-55],[478.19,-38.95],[478.69,-79.64]],
 el:[[540,-50],[503.17,-45.69],[572.67,-42.02]],elE:[[540,-50],[503.76,-58.8],[503.17,-45.69]],elW:[[540,-50],[572.67,-42.02],[573.3,-55.14]],link:[[577,-48],[572.6,-42.7],[581.02,-42.26]],
 low:[[608,-47],[587.32,-42.28],[627.63,-39.83]],hotel:[[655,-49],[641.24,-41.1],[666.48,-39.69]],hotel1:[[655,-49],[666.48,-39.69],[669.23,-39.97]],hotel2:[[655,-49],[669.23,-39.97],[672.61,-43.62]],hotel3:[[655,-49],[672.61,-43.62],[673.04,-50.02]],hotel4:[[655,-49],[673.04,-50.02],[670.12,-56.51]],hotelE:[[655,-49],[642.3,-58.71],[641.24,-41.1]]};
/** a low house by the corners of its front and its depth: [name, a0, b0, a1, b1, depth] */
const LOW=[['p1',368.8,-43.6,375.3,-43.5,9.4],['p2',375.2,-42.4,381.6,-42.3,12.6],['p3',381.5,-43.1,387.9,-43,14.2],['p4',387.8,-44.2,393.2,-44.1,9.8],['kiosk',485,-36,499.2,-35.4,6.4]];
const ringOf=([,a0,b0,a1,b1,d])=>[[a0,b0-d],[a0,b0],[a1,b1],[a1,b1-d]];
for(const L of LOW)PLACE[L[0]]=[[(L[1]+L[3])/2,L[2]-L[5]/2],[L[1],L[2]],[L[3],L[4]]];
PLACE.kioskE=[PLACE.kiosk[0],[485,-42.4],[485,-36]];
const WALL=Object.fromEntries(Object.entries(PLACE).map(([k,P])=>[k,P.flatMap(p=>at(...p))]));
const box=(P,hh,wall,roof)=>({...HALL(hh,wall,{shape:0,roof}),kind:1,ring:R(P).flat()});
export const build=[...LOW.map((L,i)=>box(ringOf(L),[3.9,4.3,4.1,3.8,4.2][i],['#c4bba6','#b9b5aa','#c9bd9c','#b4a996','#c6bfb0'][i],['#a9b8bd','#9fb1b8','#b2bdbf','#a3b3b8','#7f9391'][i])),box([[487.4,-57.6],[487.4,-42.2],[498.8,-41.7],[499.2,-57]],3.6,'#b8ae9c','#b3aa96'),
 {...five('panel',{wall:'#c0b09f',sd:.89,h:16.9,shape:0,roof:'#6d746f',plinth:'#6d6054',balconies:false,shops:0,blind:e=>false,entrances:[511,527,543,559].map(a=>at(a,-58.8+(a-503.76)*.0528))}),ring:R([[503.76,-58.8],[503.17,-45.69],[572.67,-42.02],[573.3,-55.14]]).flat()},
 box([[573.2,-54.5],[572.6,-42.7],[581.02,-42.26],[581.6,-54.1]],4.1,'#bdb3a2','#9a7f66')];
const front=(n,u)=>{const[,l,r]=PLACE[n],L=Math.hypot(r[0]-l[0],r[1]-l[1]);return at(l[0]+(r[0]-l[0])*u/L,l[1]+(r[1]-l[1])*u/L)};
export const fronts=[door(front('p1',3.2),0),door(front('p2',3.2),30),door(front('p4',2.7),38),door(front('shop',7.2),2),door(front('shopE',17),32),door(front('kiosk',4),12),door(front('kiosk',10.4),20),
 door(front('el',9),7),door(front('el',27),1),door(front('el',42),0),door(front('el',59),11),door(front('link',4.2),23),door(front('low',9),4),door(front('low',18.4),14),door(front('low',31),0),door(front('cafe',12),2)];

// ---------------------------------------------------------------- lamps, things
const DIR=g=>+Math.atan2(N[1]*g,N[0]*g).toFixed(3);
const SPOLE=[357.6,380.6,405.2,434.2,458.6,474,497.4,522.6,549,573.8,598.6,622.8,646.4].map(a=>[a,SB(a)-.75]),NPOLE=[361.4,388.6,415.2,434.4,447.4,467.2,497.8,524.6,551.8,577.4,601,622.8,646.8].map(a=>[a,NK(a)+.8]);
export const lamps=[...SPOLE.map(p=>[...at(...p),DIR(1),1]),...NPOLE.map(p=>[...at(...p),DIR(-1),1])];
/** everything rules had put here goes: the rows of the map stood on walks that are gone */
export const clear=[[346.5,437,23.4],[437,485,25.6],[485,560,28.4],[560,606,31.6],[606,650,31.6]].map(([a,b,n])=>R([[a,a<485?-38.8:a<560?-41:-37],[b,a<485?-38.8:a<560?-41:-37],[b,n],[a,n]])).concat([strip(366,399,-44,-38.8),strip(428,464,-52,-38.8),strip(650,692,-1,6),strip(641,679,19.6,36.6),strip(586,630,-41.8,-36.4)]);
export const things=[bench(at(350.6,6.2),SOUTH,'bench_slab'),bin(at(353.4,6.3),SOUTH),bin(at(476.9,-35.4),NORTH),bin(at(503.2,-41.4),NORTH),bench(at(533,-39.6),NORTH),bench(at(405.4,13.6),NORTH),bench(at(470.6,17.6),NORTH),bin(at(472.8,17.7),NORTH),bench(at(541.4,20.8),NORTH),bin(at(643.8,-36.4),NORTH)];
export const boards=[board(at(514.8,-6.1),EAST,2,2),board(at(568.4,-20.8),WEST,5,1)];
const RAIL=[529,567];
export const fences=[fence(R(steps(345.5,480,14).map(a=>[a,FB(a)])),5,1.1),fence(R(steps(...RAIL,13).map(a=>[a,NK(a)+6.6])),5,1.1),
 // the terrace of the restaurant
 fence(R([[429.4,-46],[429.4,-37.7],[446.6,-37.7]]),0,1.05),fence(R([[450.4,-37.7],[459.4,-37.7]]),0,1.05)];

// ---------------------------------------------------------------- trees
const S='street',E='elm',K='oak',B='birch',POPLAR=1,PINE=2,SPRUCE=3,BUSH=4;
/** a row with holes in it and no two trees alike: kinds are taken by chance */
const row=(a0,a1,step,f,wob,lo,hi,kinds,k,full=.86)=>{const o=[];for(let a=a0+h(a0,k)*step*.5;a<a1;a+=step*(.72+.56*h(a,k+1))){if(h(a,k+2)>full)continue;o.push([a,f(a)+(h(a,k+3)-.5)*2*wob,lo+(hi-lo)*h(a,k+4),kinds[h(a,k+5)*kinds.length|0]])}return o};
const POST=[...SPOLE,...NPOLE,[480.6,-5.2],[480.8,8.2],[491.6,-24.6],[514.8,-6.1],[568.4,-20.8],[380,4.2],[424,6.2],[559.4,12]];
const inWay=([a,b])=>b<-20&&(a>383.6&&a<400.4&&b>-46||a>477.4&&a<489.6||a>577.6&&a<586.6)||b>-30&&b<20&&a>481&&a<489||b>0&&a>435.6&&a<444.4||b>10&&a>624||b<-28&&(a>509.4&&a<514.4||a>542.4&&a<547.4||a>602.8&&a<607.8)||a>602.8&&a<607.8&&b<-22&&b>-38||a>484&&a<502&&b<-28.6&&b>-37;
const TREES=[
 // the middle: big old pines, some of them brown, young elms between; a clipped hedge all along the iron fence up to the crossing
 [349.6,-13.4,10.8,PINE],[356.8,-11.8,6.4,E],[363.2,-13.2,12.6,PINE],[371.4,-11.2,8.6,E],[379.8,-12.4,11.4,PINE],[385.6,-10.2,13.1,PINE],[396.8,-11.4,7.2,E],[404.6,-9.6,11.8,PINE],[409.2,-11,12.9,PINE],[415.8,-8.9,9.8,PINE],[424.4,-9.8,6.8,K],[430.6,-8.4,12.2,PINE],[434.8,-10.2,11.1,PINE],[441.4,-8.2,12.7,PINE],[452.6,-8.8,7.6,E],[461.2,-7.4,8.4,E],[469.8,-8.3,6.2,K],[475,-6.8,7,E],
 [490.8,-6.4,10.6,PINE],[494.6,-7.4,11.9,PINE],[499.4,-5.8,12.4,PINE],[504.2,-7,10.2,PINE],[508.6,-6,11.3,PINE],[512,-7.2,2.6,SPRUCE],...row(346.6,478.6,2.5,up(NB,-1.65),.18,.9,1.45,[BUSH],3,.88),
 // north: old elms and poplars crowd at the kerb and over the path, bushes under them; young trees after the crossing, then a dense row of oaks
 ...row(359,434,7.2,up(NK,3.9),.8,10,16,[S,E,E,K],13,.9),...row(360,434,6.8,up(NP,1.9),.7,9,15,[E,S,K],23,.85),...row(362,433,8.6,up(NK,9),1.1,5,11,[E,K,B],33,.8),...row(446,480,6.4,up(NK,4.4),.8,11,16.5,[S,E,S],43,.95),...row(447,480,7.4,up(NK,9.4),1,6,12,[E,K],53,.8),[455.4,8.9,1.8,BUSH],[461.8,9.6,2.1,BUSH],[464.4,9.2,1.5,BUSH],
 ...row(491,528,7.6,up(NK,4.6),.9,9,16,[S,E,E],63,.9),[517.6,11.4,15.8,S],...row(492,560,6.2,up(NK,8.8),1.1,4,8.5,[E,B,K],73,.85),...row(530,574,5.6,up(NK,3.7),.5,8.5,13,[K,E,S],83,.92),...row(575,623,4.6,up(NK,3.6),.45,7,10.5,[K,K,E],93,.93),...row(562,622,6.6,up(NK,8.4),1,5,9.5,[K,E,B],103,.85),
 ...[[372,21.4,2],[384.6,20.9,1.6],[409.6,22,2.3],[452,24.6,1.9],[494.6,26.2,2.2],[528.4,27.2,1.7]].map(p=>[...p,BUSH]),[643.6,17.4,5.4,E],[648.8,16.9,7.2,E],[653,17.6,3.4,SPRUCE],[657.4,17.4,6.6,K],[660.6,18,1.6,BUSH],
 // south: elms along the kerb, a thin birch by the pavilions, an old wood before house 11, two tall trees where the road narrows, spruces at house 48
 ...row(347,382,7.2,up(SB,-2.6),.8,8,14,[S,E,K],113,.9),...row(348,364,7.6,()=>-39.4,.6,9,13,[E,S],123),[401.6,-29.4,12.6,S],[410.4,-28.6,9.4,B],[416.8,-29,10.8,E],[424.6,-28,13.2,S],[403.4,-37.4,9.6,E],[412.8,-37.2,11.2,E],[420.4,-36.6,7.4,K],[431.2,-40.4,8.2,E],[441.6,-48,9.8,E],[447.4,-41,6.4,K],[456.8,-46.8,8.8,E],
 ...row(492,577,6.4,up(SB,-2),.5,9,16,[S,E,K,E],133,.88),...row(493,577,6.9,up(SP,-5.2),1,8,14.5,[E,S,K],143,.85),...row(516,575,8.4,a=>FRONT(a)+5.2,.5,6,11,[E,K,B],153,.75),[587.8,-24.6,9.4,SPRUCE],[590.4,-28.6,11.2,SPRUCE],[593.6,-25.4,8.4,SPRUCE],[589.6,-33,7.6,SPRUCE],
 ...row(588,622,7.4,up(SB,-2.3),.6,10,15,[S,E],163,.9),...row(596,640,7.2,up(SP,-5.4),1.1,8,13,[E,K,E],173,.85),[606.4,-18.8,15.6,POPLAR],[628.8,-17.4,16.4,S],[633.6,-16.2,14.8,S],...row(646,668,5.8,()=>-23.8,.7,6,10,[E,K,B],183,.85)];
export const trees=TREES.filter(p=>!inWay(p)&&!POST.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1.7)).filter((p,i,L)=>p[3]===BUSH||!L.slice(0,i).some(q=>q[3]!==BUSH&&Math.hypot(q[0]-p[0],q[1]-p[1])<2.2)).map(([a,b,t,k])=>[...at(a,b),+t.toFixed(1),k]);

// ---------------------------------------------------------------- cars and paint
const car=(a,b,g,t=0)=>{const c=Math.cos(t),s=Math.sin(t),u=[-U[0]*c+N[0]*s,-U[1]*c+N[1]*s];return[...at(a,b),+(u[0]*g).toFixed(3),+(u[1]*g).toFixed(3)]};
export const cars=[...[441,447,453.4,459.2,470.4].map(a=>car(a,SB(a)+1.3,1,-.02)),car(508.8,SB(508.8)+1.3,1,-.05),car(515.2,SB(515.2)+1.25,1,-.05),
 ...[[387.4,-1.5],[390.5,-1.62],[396.4,-1.54]].map(([a,t])=>car(a,-29.8,1,t)),...[[650.2,26.4,1.5],[653.4,26,1.6],[659.2,27.6,1.55],[662.4,27.9,1.62]].map(([a,b,t])=>car(a,b,1,t))];
const ink=roadPaint(at),solid=(f,a0,a1,w=.15,k=0)=>steps(a0,a1,14).slice(1).map((e,i,L)=>{const s=i?L[i-1]:a0;return ink.line([s,f(s)],[e,f(e)],w,k)}),dashes=(f,a0,a1)=>steps(a0,a1,4.4).slice(1).map(a=>ink.line([a-3.2,f(a-3.2)],[a-1.6,f(a-1.6)],.22));
/** the painted island behind the gap: from edge to edge at 528, a point at 567 */
const ISLE=[528.4,567],isle=(a,s)=>{const t=(a-ISLE[0])/(ISLE[1]-ISLE[0]);return MIDDLE(a)+s*(1-t)*(NB(a)-ST(a)-.7)/2};
export const marks=[...[[368,-3.4,4.6,1.4,.33],[398,-20.4,5.4,1.2,.35],[452,1.4,3.8,1.7,.32],[506,-15.6,6.2,1.1,.36],[548,4.2,5,1.5,.33],[592,-8.4,4.4,1.8,.34],[616,7.4,6.8,1.1,.35],[638,-5.2,3.6,1.6,.33]].flatMap(p=>ink.patch(...p)),
 ...[[[411,3.6],[411.8,-.4],[411.2,-5]],[[466,-12],[466.8,-16.4],[466.2,-22]],[[584,9],[584.8,3.6],[584.2,.6]]].flatMap(ink.crack),
 ...solid(up(NT,-3.65),346,404),...dashes(up(NT,-3.65),406,436),...solid(up(NT,-3.65),446,476),...solid(up(NT,-3.65),492,512),...dashes(up(NT,-3.3),516,636),...solid(up(ST,-6.95),346,380),...dashes(up(ST,-6.95),382,402),...solid(up(ST,-6.95),404,476),...solid(up(ST,-6.95),494,560),...dashes(up(ST,-6.95),562,636),
 // the row of parked cars, the yellow line at the kerb, the double line from the point of the painted island to the crossing
 ...steps(438.6,472,2.1).map(a=>ink.line([a,SB(a)+2.75],[a+.95,SB(a+.95)+2.75],.13)),...solid(up(SB,.28),353,383,.09,1),...solid(up(SB,.28),528,576,.09,1),...solid(up(NK,-.28),447,476,.09,1),...solid(up(NK,-.28),530,620,.09,1),
 ...[-.15,.15].flatMap(d=>solid(up(MIDDLE,d),567,692,.13)),...[1,-1].flatMap(s=>steps(...ISLE,8).slice(1).map((e,i,L)=>{const a=i?L[i-1]:ISLE[0];return[...ink.line([a,isle(a,s)],[e,isle(e,s)],.16),.014]})),
 ...steps(530.4,562,2.2).map(a=>[...ink.line([a,isle(a,-1)+.1],[a+1.1,isle(a+1.1,1)-.1],.2),.014])];

// ---------------------------------------------------------------- the picture
const WINE=C('#6d2028'),YELLOW=C('#d7b04a'),CREAM=C('#d6c8a8'),WHITEW=[.66,.66,.62],BLACK=[.03,.031,.034],BLUEG=[.035,.12,.36],RED=[.4,.03,.025],TEAL=C('#2f6d6a'),AZURE=C('#2d63a0'),PAINT=C('#a8493f');
const HOUSE=[
 // wall, storeys, height, joints, how many, balconies: bays, colours, glazed
 ['n27',5,16.9,'#948b7c',.7],['n26',5,16.9,'#988e7d',.75],['n25',5,16.9,'#8d8472',.7],['n24',5,16.9,'#877f74',.75],['six',4,13.8,'#8b6e50',.8,[0,5,6,10,11,16],['#c9c2b0','#a89368','#d2cfc4','#7f8d92'],.8],['sixE',4,13.8,'#8b6e50',1],['sixW',4,13.8,'#8b6e50',1],
 ['el',5,16.9,'#97846f',.8,[0,4,5,10,11,16,17,21],['#b9b3a6','#8b6b57','#d1cdc2','#7e8f9b','#a58d63'],.75],['elE',5,16.9,'#97846f',1,[2],['#b9b3a6','#8b8a84'],.6],['elW',5,16.9,'#97846f',1]];
export function draw(kit){
 const{S:M,X,Z,here,y}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad}=tools(kit);
 HOUSE.forEach(([n,lv,hh,c,some,bays,colors,glazed],i)=>{const W=wall(n);if(!W)return;panelJoints(kit,W,lv,hh,C(c),some,i+11);if(bays)balconyColumns(kit,W,bays,{lv,h:hh,colors,some:glazed,seed:i*7+3})});
 // ---- the shop on the corner of the street at 481: yellow walls, tall band of wine-red tin round three sides, white boards
 for(const n of['shop','shopE','shopW']){const W=wall(n);if(!W)continue;W.B(M.met,W.L/2,5.95,.2,W.L+.4,3.6,.4,WINE);W.B(M.met,W.L/2,7.8,.24,W.L+.6,.14,.6,WINE.map(v=>v*.6));W.B(M.trim,W.L/2,.3,.06,W.L,1.1,.12,C('#6b5a48'));
  if(n!=='shopW')for(let u=.4;u<W.L;u+=n==='shop'?6.8:6.6)W.B(M.trim,Math.min(u,W.L-.3),2.1,.09,.5,3.9,.18,YELLOW)}
 {const W=wall('shopE');if(W){for(const[u,t]of[[3.7,'showcase'],[9.8,'showcase'],[23.4,'showcase']])displayWindow(kit,W,u,4.4,{trade:t,bottom:.8,top:3.2});sign(kit,W,8.6,7.6,6.1,{text:'ДҮКЕН • МАГАЗИН',color:WINE,height:1,offset:.46,depth:.06});sign(kit,W,20.8,5.4,6.1,{text:'Дастарқан',color:WINE,height:1,offset:.46,depth:.06});W.B(M.met,24.6,4.6,.44,3.4,.8,.1,C('#3f8a3c'))}
  const n=wall('shop');if(n){showcase(kit,n,3,3.6,{bottom:.8,top:3.2});showcase(kit,n,11.6,3.4,{bottom:.8,top:3.2});sign(kit,n,7.2,6.4,6.1,{text:'Дастарқан',color:WINE,height:1.1,offset:.46,depth:.06})}
  const w=wall('shopW');if(w)for(const u of[5,13,21,30])showcase(kit,w,u,2.4,{bottom:1,top:3})}
 // ---- the pavilion across the street: dark red board, a green and a blue awning beside it
 {const W=wall('kiosk');if(W){W.B(M.met,W.L/2,4.02,.2,W.L+.4,.9,.4,WINE);sign(kit,W,7.2,6,4.02,{text:'ГҮЛДЕР • ЦВЕТЫ',color:WINE,height:.74,offset:.43,depth:.05});displayWindow(kit,W,7.2,2.6,{trade:'showcase',bottom:.8});displayWindow(kit,W,12.9,2,{trade:'food',bottom:.8})}
  const e=wall('kioskE');if(e){e.B(M.met,e.L/2,4.02,.2,e.L,.9,.4,WINE);awning(kit,e,1.7,2.9,3,1.5,TEAL);awning(kit,e,4.8,2.9,2.9,1.5,AZURE);showcase(kit,e,1.7,2.3,{bottom:.8,top:2.7});showcase(kit,e,4.8,2.3,{bottom:.8,top:2.7})}}
 // ---- the low pavilions 5А, seen from above only: a band of tin on each, no two alike
 for(const[n,c,hh]of[['p1','#4f6b52',3.6],['p2','#7d3a34',4],['p3','#b9b7ae',3.8],['p4','#3f5f7d',3.5]]){const W=wall(n);if(W)W.B(M.met,W.L/2,hh,.14,W.L-.06,.62,.28,C(c))}
 {const W=wall('p3');if(W)displayWindow(kit,W,3.2,4.4,{trade:'food',bottom:.7})}
 // ---- house 11: a granite foot under the shops; the ribbed roof of the low link looks over its edge
 {const W=wall('el');if(W){for(const[a,b]of[[0,6.6],[11.6,24.6],[29.4,39.6],[44.4,56.6],[61.4,W.L]])W.B(M.trim,(a+b)/2,.4,.08,b-a,1.1,.16,C('#5b4a40'));for(const[u,w,t]of[[14.4,3.8,'food'],[32.8,3.8,'showcase'],[47.6,3.8,'food'],[64.8,3.6,'showcase']])displayWindow(kit,W,u,w,{trade:t,bottom:.9,top:2.95,offset:.1})}
  const l=wall('link');if(l)for(let u=.35;u<l.L;u+=.62)l.B(M.trim,u,4,.22,.16,.2,.9,C('#8a6a4e'))}
 // ---- house 48: shops on the ground floor, a belt above them
 {const W=wall('low');if(W){W.B(M.trim,W.L/2,3.72,.1,W.L+.1,.24,.2,C('#8f8574'));for(const u of[5,13.6,24.6,36])showcase(kit,W,u,2.8,{bottom:.9,top:2.9,depth:.14})}}
 // ---- the hotel: blue glass from the ground to the roof round the bent corner, pale rim on top, a black porch at the corner
 for(const[n,cols]of[['hotel',14],['hotel1',2],['hotel2',3],['hotel3',4],['hotel4',4],['hotelE',10]]){const W=wall(n);if(!W)continue;curtain(kit,W,W.L/2,8.45,W.L-.04,15.9,cols,4,BLUEG,C('#8d99a8'));W.B(M.met,W.L/2,16.55,.2,W.L+.3,.4,.4,C('#a9afb0'))}
 {const W=wall('hotel2');if(W){W.B(M.met,W.L/2,4.05,1.9,7.2,.95,3.8,BLACK);W.B(M.met,W.L/2,3.52,1.9,6.9,.08,3.5,C('#5b5d5e'));for(const u of[-.8,W.L+.8])for(const o of[.9,3.5])W.B(M.met,u,1.6,o,.32,4.2,.32,BLACK);sign(kit,W,W.L/2,4.4,4.05,{text:'РЕСТОРАН',color:BLACK,height:.7,offset:3.84,depth:.06})}}
 // ---- the cafe 24А: a cream band with red letters over brown lines, dark glass and brown piers below
 {const W=wall('cafe');if(W){W.B(M.trim,W.L/2,4.35,.24,W.L+.3,1.5,.48,CREAM);for(const v of[3.68,3.86])W.B(M.met,W.L/2,v,.5,W.L+.36,.07,.06,C('#5c3a2e'));sign(kit,W,12,9,4.5,{text:'Асхана',color:RED,height:1.05,offset:.52,depth:.06});for(const u of[4.2,18.4,25.4])displayWindow(kit,W,u,4.6,{trade:'food',bottom:.6,top:3.2});for(const u of[.4,7.6,15,21.8,W.L-.4])W.B(M.trim,u,1.75,.12,.6,3.5,.24,C('#6b4436'))}
  const w=wall('cafeW');if(w)w.B(M.trim,w.L/2,4.35,.24,w.L+.3,1.5,.48,CREAM)}
 // ---- the porch of a shop in the middle of house 26, its small red roof is seen from above
 {const W=wall('n26');if(W)awning(kit,W,W.L-18.2,4.6,2.9,1.9,PAINT)}
 // ---- the terrace: white tents behind the rail
 for(const[a,b]of[[436.6,-43],[443.4,-43.4],[455,-41.4]])canopy(place(a,b,-2),{l:4.2,w:3.9,h:2.35,deep:.32,edge:WHITEW,posts:[[-1.85,-1.72],[1.85,-1.72],[-1.85,1.72],[1.85,1.72]]});
 // ---- fences: black iron with gold along the lawn, plain iron in the trees of the northern side; the low wall between the walk and the terrace
 {const P=steps(345.5,480,14);for(let i=1;i<P.length;i++)scrollFence(kit,at(P[i-1],FB(P[i-1])),at(P[i],FB(P[i])));const Q=steps(...RAIL,13);for(let i=1;i<Q.length;i++)scrollFence(kit,at(Q[i-1],NK(Q[i-1])+6.6),at(Q[i],NK(Q[i])+6.6),{gold:null})}
 // ---- red paint of the island, laid under its white stripes
 {const K=steps(...ISLE,3);for(let i=1;i<K.length;i++){const a=K[i-1],e=K[i];if(!here(...at((a+e)/2,MIDDLE((a+e)/2))))continue;const p=(a,s)=>{const[x,z]=at(a,isle(a,s));return[x-X,y(x,z)+.014,z-Z]};quad(M.trim,p(a,-1),p(e,-1),p(e,1),p(a,1),[0,1,0],C('#a4504a'))}}
 // ---- wires of the trolley buses; the first post of each side is the last one of the piece before
 for(const[L,g]of[[[[330.4,-29.63],...SPOLE],1],[[[337.4,1.46],...NPOLE],-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,g>0&&a>433&&a<476?11:8.2]),g*N[0],g*N[1],{band:.2});
 // ---- the crossing with lights at 485: a mast on the lawn reaches over the northern lanes, another over the southern ones; blue and yellow pipes at the kerb
 signalPost(place(480.6,-5.2),{arm:6.2,side:1,g:-1});signalPost(place(480.8,NK(480.8)+.8),{arm:1.1,side:-1,g:-1});signalPost(place(491.6,SB(491.6)-.8),{arm:6.8,side:1,g:1});
 roadSign(place(481.6,NB(481.6)-.55),{kind:'cross',g:-1,h:2.7});roadSign(place(489.2,ST(489.2)+.6),{kind:'cross',g:1,h:2.7});roadSign(place(491.6,SB(491.6)-.8),{kind:'cross',g:1,h:3.1,v:.62,post:false});
 for(const[a,l]of[[474,7.4],[492.4,6.4]])pipeRail(place(a,NK(a)+.55,2.4),l);
 // ---- boards before the school, the sign of the turn, of the bus lane, the board with the ways ahead, no stopping, the nose of the slip lane
 childrenBoard(place(380,NK(380)+1.2),{g:-1,limit:40});childrenBoard(place(424,NK(424)+1.2),{g:-1});turnSign(place(508.8,NB(508.8)-1),{g:-1});roadSign(place(515.8,NK(515.8)+.9),{kind:'bus',g:-1});schemeBoard(place(559.4,NK(559.4)+1.5),{g:-1});noStopSign(place(566.4,NK(566.4)+.8),{g:-1});noseSign(place(684,17.5));
}
