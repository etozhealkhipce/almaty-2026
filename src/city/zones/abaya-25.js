// Zone mikro: Abai avenue from Yantarnaya street 345 m west towards Airikh street, both sides: the square over the metro station Saryarka, micro-districts 3 (north) and 6 (south).
// Outlines, addresses, stops, crossing, paths: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView 7083609 (8 April 2023, eastward on the southern half, all of the piece) and 5948905 (21 August 2022, westward on the northern half, from a = 299 on);
// kerbs, lawns, ditches, the slabs of the square, roofs: satellite picture of Esri. Storeys: 2GIS (3Б five, 3 four), a list of houses of a service company (28 five).
// Written by a = metres west of Yantarnaya and b = metres north of the line (-7672, 3867) - (-7950, 4072): at(a, b). The road drifts across that line, so its kerbs are lines of a below.
// On no photograph from the ground: the fronts of 30, 29, 28 and of the cafe 30А behind their trees, all yard sides, the square west of the lift. They are plain. Boards carry general words.
// Left to the piece east of here: the two big pavilions of the metro. Format: README.md here.
import {HALL,SHOP} from './kit.js';import {C,r2,PALE,DARK,STEEL,tools} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {five,fence,door,board,bench,bin,walls,awning,showcase,displayWindow,sign,streetObjects,roadPaint,roadSign,turnSign,signalPost,pipeRail,lowWall,heatPipe,canopy,panelJoints,balconyColumns,scrollFence,bikeDock} from './street-kit.js';
const O=[-7672,3867],LEN=Math.hypot(278,205),U=[-278/LEN,205/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),strip=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360,NORTH=HEAD(...N),SOUTH=HEAD(-N[0],-N[1]),WEST=HEAD(...U),EAST=HEAD(-U[0],-U[1]);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const line=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};

// ---------------------------------------------------------------- the kerbs of the map from north to south, and the southern one as it is: a lane of parked cars from 88 to 176, a bay at the stop
const NT=line([[-4,21.75],[17,18.5],[31,16.5],[45,14.5],[59,12.25],[73,10.25],[87,7.5],[94,6.5],[108,4.25],[122,2.25],[136,.25],[143,-1],[150,-2],[164,-2.75],[178,-3.75],[192,-4],[206,-4],[220,-3.75],[234,-4],[248,-3.5],[262,-2.5],[276,-2],[290,-1.25],[304,-.5],[318,0],[332,.5],[346,1],[360,2]]);
const NB=line([[-4,11.75],[17,8.75],[31,6],[45,3.75],[59,1.75],[73,-.25],[87,-2.5],[101,-4.5],[115,-6.75],[129,-8.75],[143,-10.75],[157,-12.25],[171,-13.25],[185,-14],[206,-14],[227,-14],[241,-13.75],[255,-13.25],[269,-12.25],[283,-11.5],[297,-11],[311,-10.5],[325,-9.5],[339,-9.25],[353,-8.75],[360,-8]]);
const ST=line([[-4,3.25],[17,0],[31,-2],[45,-4.25],[59,-6.25],[73,-8.5],[87,-10.5],[101,-12.5],[115,-14.5],[129,-16.75],[143,-18.75],[157,-19.75],[171,-20.75],[185,-21.5],[199,-21],[220,-21.25],[241,-20.5],[255,-20.75],[269,-20.25],[283,-20],[297,-19.75],[311,-18.75],[325,-18.25],[339,-17.5],[353,-17],[360,-16.5]]);
const SM=line([[3,-7.75],[17,-10],[31,-12],[45,-14.25],[59,-16.25],[73,-18.25],[87,-20.5],[101,-22.5],[115,-24.75],[129,-26.75],[143,-28.75],[150,-29.25],[171,-30.75],[185,-31.5],[206,-31.5],[227,-31],[255,-30.75],[283,-30],[297,-29.5],[311,-29.25],[325,-28.25],[339,-27.75],[346,-27],[360,-26.75]]);
const SB=line([[14,-9.6],[24,-12],[40,-14.7],[60,-17.9],[74,-20],[79,-20.2],[86,-20.6],[91,-24.6],[100,-27],[120,-29.8],[140,-32.2],[160,-33.7],[172,-34.2],[177.6,-31.6],[184,-31.6],[190,-32.7],[240,-32.9],[247,-33],[251,-34],[284,-33.6],[289,-32.2],[300,-31.6],[320,-30.4],[336,-29.2],[346,-27.1]]);
/** the footpaths: the far one behind the lawn on each side, its northern edge */
const NP=line([[101,22.5],[108,21],[122,19.75],[136,18.25],[150,16.25],[164,15],[178,13],[192,11.6],[227,12],[262,12.75],[290,13.5],[318,14.5],[346,15.4]]),SP=line([[84,-28.4],[100,-31],[120,-33.2],[140,-35.6],[160,-36.8],[186,-36.8],[240,-37.2],[262,-37.4],[300,-36.8],[346,-35]]);
/** the fence of the lawn; it takes over at the last post of the railing in the east, 2.4 m into this piece */
const FB=a=>a<2.5?9.13:NB(a)-.75;
/** the front of house 3Б */
const FRONT=a=>-43.6+(a-10.47)*.0485;
const steps=(a0,a1,s)=>{const n=Math.max(1,Math.round((a1-a0)/s));return Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n)};
/** the ground between two lines, cut into pieces: one long ring would be cut by every triangle of the road */
const between=(f,g,a0,a1,piece=44)=>steps(a0,a1,piece).slice(1).map((e,i,L)=>{const s=i?L[i-1]:a0,K=steps(s,e,9);return R([...K.map(a=>[a,f(a)]),...K.slice().reverse().map(a=>[a,g(a)])])});
const lay=(code,rings,tint=null)=>rings.map(r=>[code,r,tint,true]),up=(f,d)=>a=>f(a)+d;

// ---------------------------------------------------------------- the ground
export const wide=[...between(up(SM,1.2),SB,14,78),...between(up(SM,1.2),SB,87,177.6),...between(up(SM,1.2),SB,184,345),
 // cars stand on the lawn's edge before the cafe; the yard side of the southern walk is a car park
 R([[251.6,-4.6],[272.6,-3.4],[270.4,3.2],[256.6,3.4]]),R([[106,-37.4],[126,-38.6],[150,-40.6],[150,-45.4],[126,-44],[106,-41.6]])];
const EARTH=[126,110,82,200],DRY=[122,112,78,170];
/** pieces of the middle lawn between the gaps, the run of its fence, of its ditch */
const LAWN=[[-2,148],[151.4,176.6],[180.4,290.2],[296.8,346]],MID=[[1.6,145.4],[154.8,173.2],[184.4,290.2],[296.8,346]],DITCH=[[-1.6,143.6],[156.4,171.6],[186,289.6],[297.4,346]];
const disc=(a,b,p,q,n=16)=>R(Array.from({length:n},(_,i)=>[a+Math.cos(i*Math.PI*2/n)*p,b+Math.sin(i*Math.PI*2/n)*q])),arc=(a,b,r0,r1,t0,t1,n=9)=>{const f=(r,t)=>[a+Math.cos(t)*r,b+Math.sin(t)*r],T=Array.from({length:n},(_,i)=>t0+(t1-t0)*i/(n-1));return R([...T.map(t=>f(r1,t)),...T.reverse().map(t=>f(r0,t))])};
export const inlay=[
 // the lawn in the middle of the avenue: no walk on it, one ditch of concrete near the southern half with trodden earth before it
 ...LAWN.flatMap(([a,b])=>lay(0,between(up(NB,.3),up(ST,-.3),a,b))),...DITCH.flatMap(([a,b])=>[...lay(12,between(up(ST,.9),up(ST,.1),a,b),DRY),...lay(3,between(up(ST,1.55),up(ST,1),a,b,60))]),
 // the crossing: a walk of its own width, as the ditches end before it
 [2,strip(291.2,295.8,-20.4,-10.8),null,true],
 // north, west of the square: lawn from the kerb to the path, its ditch lies further from the road; the link of the crossing, the platform of the stop
 ...lay(0,between(up(NT,6.2),up(NT,-.3),100,236)),...lay(3,between(up(NT,3.3),up(NT,2.75),107,232)),...lay(0,between(up(NT,6.4),up(NT,-.3),243.6,346)),
 [2,R([[291.2,-1.8],[295.8,-1.6],[295.8,11.9],[291.2,11.7]]),null,true],[2,R([[331,.2],[346,.7],[346,8.2],[331,7.2]]),null,true],[2,R([[333.6,7],[336.2,7.2],[336.2,12.9],[333.6,12.8]]),null,true],
 // the square: slabs from the kerb to the yard road, lawns cut into them, the grey sports ground
 [2,R([[-6.5,21.8],[10,19.2],[24,17],[40,14.8],[58,12.1],[58,40],[24,46],[-1.7,46],[-3.15,37],[-6.5,37.6]]),null,true],[2,R([[58,12.1],[74,9.8],[88,7],[97,5.8],[97.5,15],[98.5,22],[98.5,30],[100,38],[58,40]]),null,true],[2,R([[-1.7,46],[24,46],[58,40],[100,38],[101.6,46],[102,62],[.9,62]]),null,true],
 [0,disc(27,37.4,11.4,6.6),null,true],[0,arc(24.6,56,6.8,10.4,-.9,1.1),null,true],[0,arc(24.6,56,6.8,10.4,2.1,4.1),null,true],
 [0,R([[38.6,38.2],[44,32.6],[54,28],[70,24.6],[84,23],[96.6,22.2],[97,29],[84,34],[66,36],[54,38.4],[44,39.8]]),null,true],[0,R([[39.4,61.9],[39.4,49.6],[44,42.4],[63,41],[63,61.9]]),null,true],[7,R([[65,61.9],[65,38.2],[98,36.6],[99.4,46],[99.6,61.9]]),null,true],
 [0,R([[33.6,18.4],[42,17.2],[51,15.6],[51,20],[42,21.4],[33.6,22.2]]),EARTH,true],[0,R([[73.4,12.2],[83,10.2],[92.4,8.6],[92.4,12.8],[83,14.6],[73.4,16.2]]),null,true],
 // south, before the shops of 3Б: asphalt from the kerb to the low wall, soil and trees behind it, a walk along the windows
 [2,R([[8,-8],[14,-9.2],[24,-11.6],[40,-14.4],[40,-26.3],[2.2,-26.3],[3,-22],[4,-17],[5,-12.2]]),null,true],[2,R([[40,-14.4],[60,-17.6],[74,-19.7],[79.4,-20],[79.6,-26.3],[40,-26.3]]),null,true],
 [0,R([[4,-26.3],[42,-26.3],[42,-34.6],[4,-35.8]]),EARTH,true],[0,R([[42,-26.3],[57.2,-26.3],[57.2,-33.9],[42,-34.6]]),EARTH,true],[0,R([[60.6,-26.3],[79.4,-26.3],[79.4,-33],[60.6,-33.7]]),EARTH,true],[2,strip(57.2,60.6,-34.4,-26.3),null,true],
 [2,R([[4,-35.8],[42,-34.6],[79.4,-33],[79.6,FRONT(79.6)+.1],[42,FRONT(42)+.1],[10.4,FRONT(10.4)+.1],[4,-43]]),null,true],
 [0,R([[4.4,-21.8],[19.6,-23],[19.6,-26.3],[3.6,-26.3]]),EARTH,true],[0,R([[8,-16.6],[19.4,-17.2],[19.4,-18.6],[8,-18]]),null,true],[0,R([[62,-24.6],[76.4,-21.6],[78.8,-22.4],[78.8,-26.3],[63,-26.3]]),DRY,true],
 // south, west of the yard road: lawn with old trees, one walk instead of two, the platform
 ...lay(0,between(up(SB,.3),()=>-41,86.6,178.6)),...lay(0,between(up(SB,.3),()=>-42,182.6,346)),...lay(2,between(SP,up(SP,-2.7),84.8,346)),
 [2,R([[247,-32.6],[251,-33.7],[284,-33.3],[287,-32.6],[287,-37.4],[262,-37.6],[247,-37.4]]),null,true],[2,R([[291,-31.4],[296.4,-31.2],[296.4,-37],[291,-37.2]]),null,true],
 // from the walk to the doors of the shops
 [2,R([[282.6,-39],[306,-38.8],[305.4,-61.4],[297,-57.8],[292,-55.8],[283.4,-52]]),null,true],[2,R([[203.8,-39],[207,-39],[208.4,-53],[210.6,-55.4],[208.9,-59.6],[205.4,-58],[204.4,-52]]),null,true],[2,R([[233.6,-61.9],[236.6,-63.2],[238.8,-58],[241.6,-39.4],[238.8,-39.4],[236,-56.8]]),null,true],[2,strip(266.2,269.4,12.4,21.3),null,true],
 // pits of the two trees in the slabs
 [0,strip(59.4,61,15,16.6),EARTH,true],[0,strip(68.6,70.2,13.8,15.4),EARTH,true]];

// ---------------------------------------------------------------- houses
const L5='#b1a99b',BROWN='#5d4a42';
export const houses=[
 // south: the long panel house with shops, two shorter ones in lighter panels with hipped roofs, three of four storeys turned to the road by a corner
 [...at(46,-49),five('panel',{wall:'#b7b1a5',sd:.86,h:16.9,shape:0,roof:'#77786f',plinth:BROWN,balconies:false,shops:0,blind:e=>e.L<15,entrances:[at(19,-56.5),at(36.5,-55.7),at(54,-54.9),at(71.5,-54.1)]})],
 [...at(110,-56),five('panel',{wall:'#c0beb6',sd:.9,h:16.9,shape:1,roof:'#9aa19f',plinth:'#7a766e',balconies:false,shops:0,blind:e=>e.L<13,entrances:[at(100,-62.9),at(121,-61.8)]})],
 [...at(151,-61),five('panel',{wall:'#c3c0b7',sd:.82,h:16.9,shape:1,roof:'#8f9896',plinth:'#7a766e',balconies:false,shops:0,blind:e=>e.L<13,entrances:[at(141,-67),at(162,-66)]})],
 [...at(239,-71),five('panel',{lv:4,wall:'#ab9f8b',sd:.88,h:13.8,shape:0,roof:'#7d7c73',plinth:'#76695a',balconies:false,shops:0,blind:e=>e.L<14,entrances:[at(219.2,-70),at(236,-77.2),at(252.8,-84.4)]})],
 [...at(305,-69),five('panel',{lv:4,wall:'#b0a692',sd:.84,h:13.8,shape:0,roof:'#6d726c',plinth:'#76695a',balconies:false,shops:0,blind:e=>e.L<14,entrances:[at(285.5,-68.3),at(302.2,-75.5),at(319,-82.7)]})],
 [...at(366,-65),five('panel',{lv:4,wall:'#ada08c',sd:.8,h:13.8,shape:0,roof:'#7b7c74',plinth:'#76695a',shops:0,blind:e=>e.L<14})],
 // north: known from the map and from above only
 [...at(173,33),five('panel',{wall:L5,sd:.78,h:16.9,shape:0,roof:'#727a74',plinth:'#6f675c',shops:0,blind:e=>e.L<16,entrances:[at(125.6,38),at(144.4,38.9),at(163.3,39.7),at(182.2,40.6),at(201,41.5),at(220,42.3)]})],
 [...at(278,73),five('panel',{wall:'#b4aa9a',sd:.8,h:16.9,shape:1,roof:'#a09e94',plinth:'#71695e',shops:0})],[...at(337,52),five('panel',{wall:'#a99f90',sd:.85,h:16.9,shape:1,roof:'#aaa89e',plinth:'#6d655a',shops:0})],
 [...at(268,31),SHOP(1,'#cbbd9f',{h:4.5,shape:0,roof:'#8a887e',shops:0,plinth:C('#6a5a4a')})]];
/** walls that carry something, [left, right] as seen from outside, and a point inside */
const PLACE={shop:[[46,-49],[10.47,-43.6],[80.53,-40.2]],shopW:[[46,-49],[80.53,-40.2],[81.01,-53.58]],shopE:[[46,-49],[11.03,-56.91],[10.47,-43.6]],pale:[[110,-56],[90.35,-51.84],[131,-49.76]],paleE:[[110,-56],[90.83,-63.36],[90.35,-51.84]],
 red:[[151,-61],[131.33,-55.86],[171.17,-53.94]],redW:[[151,-61],[171.17,-53.94],[171.67,-65.49]],four:[[239,-71],[215.66,-54.12],[266.69,-76.06]],fourE:[[239,-71],[210.4,-66.2],[215.66,-54.12]],fourW:[[239,-71],[266.69,-76.06],[261.43,-88.14]],
 salon:[[305,-69],[282,-52.35],[333.14,-74.34]],salonE:[[305,-69],[276.67,-64.48],[282,-52.35]],salonW:[[305,-69],[333.14,-74.34],[327.8,-86.48]],cafe:[[268,31],[284.61,22.38],[253.65,20.05]]};
/** corners of a low addition before a wall: from u0 to u1 along it, `out` metres deep */
const before=(name,u0,u1,out)=>{const[,l,r]=PLACE[name],L=Math.hypot(r[0]-l[0],r[1]-l[1]),t=[(r[0]-l[0])/L,(r[1]-l[1])/L],p=(u,o)=>[l[0]+t[0]*u-t[1]*o,l[1]+t[1]*u+t[0]*o];return[p(u0,-.3),p(u0,out),p(u1,out),p(u1,-.3)]};
const BOX={black:before('salon',.3,10.8,3.2),orange:before('salon',10.9,22.6,1.5),kiosk:before('fourE',4.4,12.2,4.4)};
for(const[k,[i,p,q]]of Object.entries(BOX))PLACE[k]=[[(i[0]+q[0])/2,(i[1]+q[1])/2],p,q];
const WALL=Object.fromEntries(Object.entries(PLACE).map(([k,P])=>[k,P.flatMap(p=>at(...p))]));
export const build=[{...HALL(4.4,'#33363a',{shape:0,roof:'#4c4b48'}),kind:1,ring:R(BOX.black).flat()},{...HALL(4.6,'#c9c4b8',{shape:0,roof:'#8a5a34'}),kind:1,ring:R(BOX.orange).flat()},{...HALL(4.2,'#b9b6ae',{shape:0,roof:'#8d8f8c'}),kind:1,ring:R(BOX.kiosk).flat()}];
const front=(n,u)=>{const[,l,r]=PLACE[n],L=Math.hypot(r[0]-l[0],r[1]-l[1]);return at(l[0]+(r[0]-l[0])*u/L,l[1]+(r[1]-l[1])*u/L)};
export const fronts=[door(front('shop',26),0),door(front('shop',48.5),28),door(front('shop',61.5),8),door(front('pale',26),14),door(front('pale',36),4),door(front('black',4.2),11),door(front('orange',7),2),door(front('kiosk',4),42),door(front('four',21),19),door(front('cafe',17),2)];

// ---------------------------------------------------------------- lamps, stops, things
const DIR=g=>+Math.atan2(N[1]*g,N[0]*g).toFixed(3);
const SPOLE=[8.6,36.2,64.4,93.4,121.8,151.2,187.6,214.4,242.6,272.2,301.6,330.4].map(a=>[a,SB(a)-(a>90&&a<175?.9:.75)]),NPOLE=[13.4,44.8,72.6,110.4,139.2,167.8,197.6,225.4,247.2,280.6,308.8,337.4].map(a=>[a,NT(a)+.8]);
SPOLE[0][1]=-10.4;
export const lamps=[...SPOLE.map(p=>[...at(...p),DIR(1),1]),...NPOLE.map(p=>[...at(...p),DIR(-1),1]),[...at(235.6,8.4),+Math.atan2(U[1],U[0]).toFixed(3),1]];
/** everything rules had put here goes: the rows of the map stood on the walks that are gone */
const CLEAR=[[-6.5,41],[41,99],[99,170],[170,240],[240,300],[300,346.5]];
export const clear=CLEAR.map(([a,b],i)=>R([[a,-41.4],[b,-41.4],[b,i<2?63:24],[a,i<2?63:24]])).concat([strip(279,307,-61,-41)]);
export const moveStops=[[-7866.6,4049.9,...at(262,-36),Math.atan2(-U[1],-U[0])],[-7955.45,4072.2,...at(343,6),Math.atan2(U[1],U[0])]];
export const things=[[...at(36.8,-18.4),NORTH,'stop'],[...at(33.6,-18.6),NORTH,'bin'],bench(at(268.4,-35.9),NORTH,'bench_slab'),bench(at(271.4,-35.8),NORTH,'bench_slab'),bin(at(258.6,-36),NORTH),bin(at(339.8,6.2),SOUTH),
 bench(at(18.4,52.2),EAST+30,'bench_cast'),bench(at(30.6,59.4),SOUTH+40,'bench_cast'),bench(at(18.8,60),SOUTH,'bench_cast'),bin(at(31.2,52.6),SOUTH,'bin_stone'),bench(at(46.6,24.6),SOUTH),bench(at(64.2,22),SOUTH),bin(at(61.6,22.4),SOUTH),bench(at(30.4,-36.6),NORTH),[...at(243.6,-46.6),NORTH,'cabinet_wide']];
export const boards=[board(at(89,-28.4),WEST,4,2)];
const LIFT=[[-4,42.6],[4,42.6],[4,50.6],[-4,50.6]];
const RAIL=[298.4,330.6];
export const fences=[...MID.map(([a,b])=>fence(R(steps(a+.8,b-.5,14).map(v=>[v,FB(v)])),5,1.1)),fence(R([...LIFT,LIFT[0]]),5,2.6),
 // the plain iron fence behind the stop and along the path
 fence(R([...steps(...RAIL,16).map(a=>[a,NT(a)+2.7]),[330.7,NT(330.7)+2.7],[330.7,7.9],[333.2,8]]),5,1.1),fence(R([[336.6,8.2],[346,8.8]]),5,1.1),
 // brown tiles hold the soil before the shops
 fence(R([[21,-26.5],[57,-26.5]]),5,.7),fence(R([[60.8,-26.5],[79,-26.5]]),5,.7),fence(R([[8.4,-17.3],[19,-17.9]]),2,.8)];

// ---------------------------------------------------------------- trees
const S='street',E='elm',K='oak',B='birch',PINE=2,SPRUCE=3,BUSH=4;
const gap=a=>a>143&&a<157.4||a>170&&a<187.6||a>287.6&&a<299.4,path=a=>a>201.6&&a<209.4||a>236&&a<243.4||a>281&&a<308;
/** a row with holes in it and no two trees alike: kinds are taken by chance */
const row=(a0,a1,step,f,wob,lo,hi,kinds,k,full=.86)=>{const o=[];for(let a=a0+h(a0,k)*step*.5;a<a1;a+=step*(.72+.56*h(a,k+1))){if(h(a,k+2)>full)continue;o.push([a,f(a)+(h(a,k+3)-.5)*2*wob,lo+(hi-lo)*h(a,k+4),kinds[h(a,k+5)*kinds.length|0]])}return o};
const POST=[...SPOLE,...NPOLE],clearOf=(L,r)=>L.filter(([a,b])=>!POST.some(p=>Math.hypot(p[0]-a,p[1]-b)<r));
const TREES=[
 // the middle: old pines and elms one by one, tall whips of saplings between them close to the fence
 [6.4,6.6,4.6,PINE],[11.8,5.4,5.4,PINE],[18.6,4.4,6.2,PINE],[30.2,2.6,7.2,PINE],[34.8,1.8,5.8,PINE],[41.6,.4,8.4,PINE],[56.8,-1.9,9.6,PINE],[63.4,-2.4,7.4,E],[70.6,-4.4,10.2,PINE],[84.6,-6.2,11.4,PINE],[89.8,-7.4,10.4,PINE],[95.6,-7.7,12.1,PINE],[101.8,-8.8,11.2,PINE],[108.4,-9.6,12.6,PINE],[113.6,-11.2,13.4,S],[126.4,-12.6,10.6,E],[132.4,-13.7,9.4,E],[139.8,-15.1,11.8,PINE],
 [160.6,-16.4,6.4,E],[166.8,-16.7,7.6,PINE],[189.8,-17.4,13.2,PINE],[193.6,-18.2,11.6,PINE],[206.4,-17.2,8.2,E],[218.2,-17.8,12.8,S],[222.6,-17,11.4,PINE],[239.4,-17.3,11.8,E],[244.8,-16.4,12.4,PINE],[263.8,-16,6.8,K],[268.6,-16.6,6.2,K],[276.4,-15.4,5.8,E],[283.6,-15.6,12.6,S],[287.2,-15.2,10.8,PINE],[302.8,-15.4,12.2,E],[309.6,-14.4,11.2,PINE],[340.8,-12.6,9.8,PINE],
 ...row(22,142,4.4,up(NB,-2.1),.45,3.8,6.6,[B,B,E],3,.8),...row(188,286,4.2,up(NB,-2),.45,4,7,[B,B,E],13,.8),...row(300,345,3,up(NB,-2),.4,4.4,7,[B,E,B],23,.9),
 // the square: spruces in the round bed, young trees along the kerb, bushes and trees of the lawns
 [23.4,38.4,3.8,SPRUCE],[27.2,36.6,4.4,SPRUCE],[30.8,38.8,3.4,SPRUCE],[36.4,20,5.4,E],[42.8,19.4,7.2,K],[48.6,17.9,5.8,B],[60.2,15.8,5.2,B],[69.4,14.6,4.6,E],[76.8,14.2,5.8,E],[88.2,10.8,7,B],[82.4,12.6,1.2,BUSH],[86.2,12.1,1.4,BUSH],
 [51.6,33.6,6.8,E],[59.4,31.4,5.2,B],[67.2,30.6,7.8,K],[76.2,28.4,6.2,B],[85.4,28.8,9.4,B],[91.8,25.8,10.6,B],[93,27.4,8.6,E],[47.2,36.4,1.5,BUSH],[72.6,33.4,1.7,BUSH],[43.2,52.6,5.6,E],[48.4,46.6,6.6,B],[55.2,52.8,7.4,K],[59.4,45.4,5.4,E],[51.6,58.4,6,B],[33.4,59.2,1.6,BUSH],[33.8,54.6,1.4,BUSH],[15.8,57.4,1.5,BUSH],
 // north: birches and elms before house 30, a thicket at its windows, dense old elms and pines round the stop
 ...row(106.6,232,10.5,up(NT,5),.6,5,11,[B,E,B,PINE],33,.8),...row(119,232,6.6,a=>Math.min(NP(a)+3,21),.5,9,14.5,[E,S,K,E],43),...[[113.6,24.6,2.2],[121,21.9,1.8],[176.4,20.6,2.4],[188.8,21.8,2]].map(p=>[...p,BUSH]),...row(150,229,8.4,a=>Math.min(NP(a)+8,22.4),.9,8,12.5,[E,K,B],53),
 ...row(246,287,8,up(NT,8.6),1,7,12,[E,PINE,K],63),...row(299,330,6.4,up(NT,5.6),1,9,15,[E,S,PINE],73),[304.6,1.4,13.6,PINE],...row(298,340,6.2,up(NP,3.6),1,11,16,[S,E,K,S],83),...row(299,339,6.6,up(NP,9.8),1.2,10,15,[E,K,E],93),[340.4,11.2,12.4,E],[344.8,11.6,14.2,S],[339.2,18.8,12.8,K],
 // south: before the shops
 [27.6,-29.8,14.6,S],[34.2,-31.4,15.4,E],[17.6,-30.4,11.8,E],[9,-30.2,10.6,E],[50.4,-29.4,12.8,K],[45,-31.6,5.6,SPRUCE],[54.2,-31.4,1.6,BUSH],[40.2,-29,1.8,BUSH],[66.6,-29.6,13.8,S],[75.2,-24.6,8.8,E],[73.6,-30.2,9.6,E],[12.4,-24.6,6.2,E],
 // the lawn beside the parked cars, two rows; then the shady walk past the turned houses
 ...row(97,175,8.2,up(SB,-2.1),.45,11,16,[S,E,K,S],103,.92),...[[99,-36.6,10.4],[92.6,-34.8,11.6],[158.6,-42,12.4],[170.6,-42.6,13.4]].map(p=>[...p,E]),[134.4,-51.6,7.2,SPRUCE],[111.4,-48.7,5.6,SPRUCE],
 ...row(188,246,6.4,up(SB,-2.2),.45,11,16,[S,E,S,K],113,.9),...row(188,246,8.6,()=>-43.6,1.4,10,15,[E,S,K],123),[254.4,-42.6,13.8,S],[262.2,-41.8,15.6,E],[272.8,-42.8,12.6,S],[283.8,-44.6,9.8,K],
 ...row(300,345,7.4,up(SB,-2.4),.5,9,14.5,[S,E,K],133,.85),...row(309,344,7.6,()=>-42.4,1,7.5,12,[E,K,B],143,.8)];
export const trees=clearOf(TREES.filter(([a,b])=>!(b<0&&b>-22&&gap(a))&&!(b<-38&&a>180&&path(a))),1.7).map(([a,b,t,k])=>[...at(a,b),+t.toFixed(1),k]);

// ---------------------------------------------------------------- cars and paint
const car=(a,b,g,t=0)=>{const c=Math.cos(t),s=Math.sin(t),u=[-U[0]*c+N[0]*s,-U[1]*c+N[1]*s];return[...at(a,b),+(u[0]*g).toFixed(3),+(u[1]*g).toFixed(3)]};
export const cars=[...[95.8,101.6,107.8,113.4,119.8,126,138.4,144.6,150.4,163.2].map(a=>car(a,SB(a)+1.3,1,Math.atan2(SB(a-3)-SB(a+3),6))),
 // noses towards the walk in the yard
 ...[109.4,112.2,117.8,120.6,123.4,129,131.8,137.4,140.2,146].map(a=>car(a,line([[106,-39.7],[126,-41.3],[150,-43.2]])(a),1,Math.PI/2)),car(257.6,1,1,.95),car(261,1.2,1,.95),car(267.8,.6,1,.8)];
const ink=roadPaint(at),solid=(f,a0,a1,w=.15,k=0)=>steps(a0,a1,14).slice(1).map((e,i,L)=>{const s=i?L[i-1]:a0;return ink.line([s,f(s)],[e,f(e)],w,k)});
export const marks=[...[[52,8.4,5.2,1.2,.34],[118,-2.6,3.4,1.8,.32],[206,-8.8,6.4,1.1,.36],[314,-4.6,4.6,1.5,.32],[70,-13.6,6,1.2,.35],[132,-22.8,4.2,1.9,.33],[224,-26.4,7,1.1,.36],[276,-31.8,5,1.6,.38],[318,-23,3.8,2,.32]].flatMap(p=>ink.patch(...p)),
 ...[[[162,-4],[162.6,-7.4],[162,-11]],[[236,-22],[236.8,-26],[236.2,-31.6]],[[84,-12],[84.6,-15.6],[84,-19.4]]].flatMap(ink.crack),
 // the bus lanes, the row of parked cars, the yellow line at the southern kerb
 ...solid(up(ST,-6.95),10,143),...solid(up(ST,-6.95),158,172),...solid(up(ST,-6.95),188,286),...solid(up(ST,-6.95),302,346),...solid(up(NT,-3.65),4,94),...solid(up(NT,-3.65),106,233),...solid(up(NT,-3.65),246,285),...solid(up(NT,-3.65),300,346),
 ...steps(93,172,2.1).map(a=>ink.line([a,SB(a)+2.75],[a+.95,SB(a+.95)+2.75],.13)),...solid(up(SB,.28),24,76,.09,1),...solid(up(SB,.28),190,288,.09,1),...solid(up(SB,.28),299,344,.09,1),
 // the crossing goes on over the wider half
 [...at(293.6,-30.25),...U.map(v=>+v.toFixed(5)),4,.5,1],[...at(293.6,-31.2),...U.map(v=>+v.toFixed(5)),4,.5,0]];

// ---------------------------------------------------------------- the picture
const OLIVE=C('#66705a'),GRANITE=C('#5a4038'),CREAM=C('#cdbf9d'),YELLOW=C('#d9b421'),LIME=C('#a3a32a'),RED=[.4,.03,.025],NAVY=[.02,.05,.2],BLACK=[.03,.031,.034],GAS=[.62,.42,.06],TEAL=[.05,.36,.38],GLASS=[.045,.3,.33],WHITEW=[.66,.66,.62],RUST=C('#8f4a22'),JOINT=C('#8d8779'),TILE=C('#6b453c');
const HOUSE=[
 // wall, storeys, height, joints, how many, balconies: bays, colours, glazed
 ['shop',5,16.9,'#97917f',.7,[0,5,6,10,11,15,16,21],['#4b6a3f','#4b6a3f','#4b6a3f','#557547','#4c86a8','#c08a3a'],.8],['shopW',5,16.9,'#a3a196',1],['shopE',5,16.9,'#a3a196',1],['pale',5,16.9,'#9b9a92',.7,[0,3,4,8,9,12],['#7f97a8','#a9a9a2','#6e8a9c','#9a8a68'],.8],['paleE',5,16.9,'#9b9a92',1],
 ['red',5,16.9,'#9d9a90',.75,[0,3,4,8,11],['#7b4436','#7b4436','#86503e','#b9b4a6'],.75],['redW',5,16.9,'#a5a298',1],['four',4,13.8,'#86684a',.8,[1,5,6,10,11,16],['#cfc7b2','#b39a68','#d6d3c8','#8f8b82'],.8],['fourE',4,13.8,'#86684a',1],['fourW',4,13.8,'#86684a',1],
 ['salon',4,13.8,'#8d6f4c',.85,[0,5,6,10,11,16],['#a9b3b0','#c2a468','#d3d0c5','#8c8272'],.8],['salonE',4,13.8,'#8d6f4c',1],['salonW',4,13.8,'#8d6f4c',1]];
export function draw(kit){
 const{S:M,X,Z,here,y}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad}=tools(kit);
 HOUSE.forEach(([n,lv,hh,c,some,bays,colors,glazed],i)=>{const W=wall(n);if(!W)return;panelJoints(kit,W,lv,hh,C(c),some,i);if(bays)balconyColumns(kit,W,bays,{lv,h:hh,colors,some:glazed,seed:i*7})});
 // ---- 3Б: shops from end to end under a band of olive tin, a foot of brown granite, cream piers; the entrance of the clothes shop stands out under a canopy
 {const W=wall('shop');if(W){const F=W.L;W.B(M.met,F/2,3.94,.3,F+.2,.56,.6,OLIVE);for(const[u0,u1]of[[0,23],[29,45.4],[51.6,58.4],[64.6,F]])W.B(M.trim,(u0+u1)/2,.42,.09,u1-u0,1.1,.18,GRANITE);for(const u of[.4,7.9,15.4,21.6,29.4,35.3,40.9,45.2,52.2,58.1,64.9,F-.4])W.B(M.trim,u,2,.16,.6,3.3,.32,CREAM);
  for(const[u,w,t]of[[5.2,4.6,'food'],[12.6,4,'food'],[18.6,4.4,'food'],[32.4,4.6,'showcase'],[38.2,4.2,'showcase'],[43.1,3.4,'showcase'],[55.2,4.8,'showcase'],[67.4,4,'showcase']])displayWindow(kit,W,u,w,{trade:t,bottom:.95,top:3.1,offset:.12});
  W.B(M.met,61.5,4.05,1,6.4,.8,2,OLIVE);W.B(M.trim,61.5,3.64,1,6.2,.08,1.9,C('#c48a3c'));for(const u of[58.8,64.2])W.B(M.trim,u,1.4,1.75,.3,4.5,.3,CREAM);sign(kit,W,61.5,4.6,4.15,{text:'КИІМ • ОДЕЖДА',color:RED,height:.7,offset:2.02,depth:.08});
  W.B(M.met,12.4,3.94,.62,15,.62,.08,C('#a9c4c2'));sign(kit,W,12.4,5.6,3.94,{text:'ДҮКЕН • МАГАЗИН',color:TEAL,height:.56,offset:.7,depth:.06})}
  // the yellow lean-to at the blind western end
  const e=wall('shopW');if(e){e.B(M.trim,6.6,1.55,.21,12.4,3.5,.42,YELLOW);e.B(M.met,6.6,3.42,.27,12.8,.5,.54,LIME);for(const[u,v]of[[2.2,.9],[2.2,1.75],[3.4,.9]])e.B(M.met,u,v,.5,.85,.66,.28,WHITEW);e.B(M.trim,6.6,16.7,.1,e.L+.2,.4,.2,C('#77746a'))}}
 // ---- 3А: white windows from pier to pier in the ground floor, blue board of the dentist, a pharmacy
 {const W=wall('pale');if(W){for(const u of[14.6,17.6,20.6,30.9]){W.B(M.trim,u,1.9,.08,2.9,3.4,.16,WHITEW);showcase(kit,W,u,2.4,{bottom:.9,top:3,depth:.24,color:[.07,.09,.11]})}}}
 // ---- 3: small shops at the near corner, a glass box with a red foot
 {const W=wall('four');if(W){W.B(M.met,12.4,3.35,.18,6.2,.6,.24,C('#6a2f7c'));displayWindow(kit,W,12.4,5.4,{trade:'showcase',bottom:.8})}
  const k=wall('kiosk');if(k){k.B(M.met,k.L/2,3.95,.2,k.L+.3,.6,.4,WHITEW);for(const u of[.4,k.L-.4])k.B(M.trim,u,1.8,.08,.8,3.7,.16,C('#8d2a26'))}}
 // ---- 4: the beauty shop in black glass, beside it an eating house under planks of rust
 {const k=wall('black');if(k){for(const[u,w]of[[1.1,1.7],[9.4,1.8]])showcase(kit,k,u,w,{bottom:.85,top:3.2,depth:.16,color:[.03,.05,.08]});k.B(M.met,k.L/2,4.02,.2,k.L+.4,.76,.4,BLACK);sign(kit,k,k.L/2,5.6,4.02,{text:'САЛОН КРАСОТЫ',color:BLACK,height:.68,offset:.43,depth:.05})}
  const o=wall('orange');if(o){o.B(M.trim,o.L/2,4.14,.16,o.L+.1,.96,.32,RUST);for(let u=.5;u<o.L;u+=.42)o.B(M.trim,u,4.14,.335,.035,.96,.03,RUST.map(v=>v*.55));sign(kit,o,o.L/2,5.4,4.14,{text:'Чайхана',color:RUST,height:.8,offset:.38,depth:.05});for(const[u,w]of[[1.4,2],[10.3,2]])showcase(kit,o,u,w,{bottom:.7,top:2.85,depth:.14});for(const u of[.2,2.6,9.1,o.L-.2])o.B(M.trim,u,1.6,.12,.2,3,.24,WHITEW)}}
 // ---- the cafe: a wooden band and its board, two white tents beside it
 {const W=wall('cafe');if(W){W.B(M.trim,W.L/2,4,.14,W.L+.2,.8,.28,C('#6e4a30'));sign(kit,W,12,6,4,{text:'РЕСТОРАН',color:C('#4a2f1f'),height:.8,offset:.34});for(const u of[4.6,10.4,25])displayWindow(kit,W,u,4.6,{trade:'food',bottom:.6})}
  for(const[a,b]of[[288.4,18.6],[288.8,23]])canopy(place(a,b,-3),{l:4.2,w:3.9,h:2.35,deep:.32,edge:WHITEW,posts:[[-1.9,-1.75],[1.9,-1.75],[-1.9,1.75],[1.9,1.75]].map(p=>p.map(v=>v*.98))})}
 // ---- the lawn: black iron with gold, from tip to tip; plain iron behind the northern stop
 for(const[a0,a1]of MID){const K=steps(a0+.8,a1-.5,14);for(let i=1;i<K.length;i++)scrollFence(kit,at(K[i-1],FB(K[i-1])),at(K[i],FB(K[i])))}
 {const P=[...steps(...RAIL,16).map(a=>[a,NT(a)+2.7]),[330.7,NT(330.7)+2.7],[330.7,7.9],[333.2,8]];for(let i=1;i<P.length;i++)if(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])>.6)scrollFence(kit,at(...P[i-1]),at(...P[i]),{gold:null});scrollFence(kit,at(336.6,8.2),at(346,8.8),{gold:null})}
 // ---- the square: pale stripes in the slabs, laid along the ground; the glass house of the lift
 const stripe=(p,q,w=.42)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(L/3),t=[(q[0]-p[0])/L,(q[1]-p[1])/L],e=[-t[1]*w/2,t[0]*w/2],g=(i,s)=>{const a=p[0]+(q[0]-p[0])*i/n+e[0]*s,b=p[1]+(q[1]-p[1])*i/n+e[1]*s,[x,z]=at(a,b);return[x-X,y(x,z)+.018,z-Z]};for(let i=0;i<n;i++)if(here(...at(p[0]+(q[0]-p[0])*(i+.5)/n,p[1]+(q[1]-p[1])*(i+.5)/n)))quad(M.trim,g(i,-1),g(i+1,-1),g(i+1,1),g(i,1),[0,1,0],C('#b9ab8d'))};
 {const l=a=>29.7-.156*a;stripe([-1.8,l(-1.8)],[97.4,l(97.4)]);for(const a of[11.4,30.6])stripe([a,NT(a)+.5],[a-.6,l(a)]);for(const a of[53,71.6])stripe([a,NT(a)+.5],[a-.6,l(a)]);stripe([7,l(7)+.3],[9.4,61]);stripe([12.6,31.8],[37.2,27.6],.3)}
 {const q=place(0,46.6);if(q){const T=[.02,.17,.17],e=3.9,H=u=>3.35-u*.17,P=(u,v,t)=>[u,v,t];q.B(M.trim,0,0,.06,8.3,.3,8.3,C('#6a665f'),false);
  for(const[u,v]of[[-e,-e],[0,-e],[e,-e],[e,0],[e,e],[0,e],[-e,e],[-e,0]])q.rod(M.met,[u,v,0],[u,v,H(u)],.07,STEEL);
  for(const s of[-1,1]){for(let i=0;i<4;i++){const u0=-e+i*e/2,u1=u0+e/2,k=.85+.3*h(i,s+9);q.Q(M.gl,[P(u0,s*e,.22),P(u1,s*e,.22),P(u1,s*e,H(u1)),P(u0,s*e,H(u0))],[0,s],GLASS.map(v=>v*k));if(s<0&&i===2)continue;q.Q(M.gl,[P(s*e,u0,.22),P(s*e,u1,.22),P(s*e,u1,H(s*e)),P(s*e,u0,H(s*e))],[s,0],GLASS.map(v=>v*k*.95))}}
  const r=e+.55;q.Q(M.met,[P(-r,-r,H(-r)+.1),P(r,-r,H(r)+.1),P(r,r,H(r)+.1),P(-r,r,H(-r)+.1)],[0,0,1],TEAL);q.Q(M.met,[P(-r,-r,H(-r)),P(r,-r,H(r)),P(r,r,H(r)),P(-r,r,H(-r))],[0,0,-1],T);
  for(const s of[-1,1]){q.Q(M.met,[P(-r,s*r,H(-r)),P(r,s*r,H(r)),P(r,s*r,H(r)+.1),P(-r,s*r,H(-r)+.1)],[0,s],STEEL);q.Q(M.met,[P(s*r,-r,H(s*r)),P(s*r,r,H(s*r)),P(s*r,r,H(s*r)+.1),P(s*r,-r,H(s*r)+.1)],[s,0],STEEL)}
  q.B(M.met,-e+.02,.98,1.15,.12,2.1,1.5,[.4,.41,.4],true)}}
 // ---- south of the road: the wall of brown tiles, hired bicycles, the yellow gas pipe that climbs over Yantarnaya street
 lowWall(place,21,57,-26.5,{h:.62,w:.36,step:2.4,color:TILE});lowWall(place,60.8,79,-26.5,{h:.62,w:.36,step:2.4,color:TILE});bikeDock(place(23.4,-20.6),{n:6});
 heatPipe(kit,[[...at(1.3,-29.4),-.1],[...at(1.3,-29.4),5.3]],.09,{color:GAS,legs:0});heatPipe(kit,[[...at(1.3,-29.4),5.3],[...at(-13.4,-28.2),5.3]],.09,{color:GAS,legs:0});heatPipe(kit,[[...at(-13.4,-28.2),5.3],[...at(-13.4,-28.2),-.1]],.09,{color:GAS,legs:0});
 place(1.3,-29.4)?.post(0,0,.12);place(-13.4,-28.2)?.post(0,0,.12);
 // ---- wires of the trolley buses on the lamp posts of both sides
 for(const[L,g]of[[SPOLE,1],[NPOLE,-1]])trolley(kit,L.map(([a,b])=>[...at(a,b),g,a>90&&a<175&&g>0?10.4:8.2]),g*N[0],g*N[1],{band:.2});
 // ---- the crossing with lights, its signs, blue and yellow pipes along the kerb before it, the stops, the gaps to turn round
 signalPost(place(298.6,SB(298.6)-.7),{arm:7,side:1,g:1});roadSign(place(298.6,SB(298.6)-.7),{kind:'cross',g:1,h:3.1,v:.62,post:false});roadSign(place(298.6,SB(298.6)-.7),{kind:'bus',g:1,h:6.3,w:.75,v:3.4,post:false});
 signalPost(place(288,NT(288)+.8),{arm:6.4,side:-1,g:-1});roadSign(place(288,NT(288)+.8),{kind:'cross',g:-1,h:3.1,v:-.62,post:false});roadSign(place(298,ST(298)+.62),{kind:'cross',g:1,h:2.7});roadSign(place(289.4,NB(289.4)-.5),{kind:'cross',g:-1,h:2.7});
 for(const[a,l]of[[277,7.6],[285.6,7.6]]){const q=place(a,SB(a)-.55,1.2);pipeRail(q,l)}
 roadSign(place(191.4,SB(191.4)-.9),{kind:'parking',g:1});turnSign(place(187,ST(187)+2.2),{g:1});turnSign(place(143.4,NB(143.4)-1.9),{g:-1});
}
