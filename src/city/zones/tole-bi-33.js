// Tole bi, piece 33: the part cut through the private houses of Kalkaman-2 in 2026, from Anet baba (-11225, 2831) over the canal to (-11618, 3112), 483 m, both sides.
// Axes, bridges, addresses, storeys: OpenStreetMap, December 2026 (the new halves are dated September 2026 there). Profile of the new road (kerb, strip of soil, maroon cycle path, grey pavers with a yellow line, tall pale lamps, bare earth):
// one street photograph of 19 September 2026 on Commons, taken 0.4 km east of here. Roofs, sheds, plot walls, the grove at the canal: satellite picture of spring 2026, when the road was still being built. All only looked at.
// On NO photograph and therefore plain: this very piece after the opening, walls and windows of every house, material of the plot walls, the railings of the bridges, the places of the lamps.
// Written by a = metres west along the chord and b = metres north of it: at(a, b). The two halves of the road run across the chord: NR and SR are their middles. Format: README.md here.
import {r2} from './republic-parts.js';
import {fence,streetObjects,roadSign,pylon,turned} from './street-kit.js';
const L=Math.hypot(393,281),U=[-393/L,281/L],N=[-281/L,-393/L],END=483;
export const at=(a,b)=>r2([-11225+U[0]*a+N[0]*b,2831+U[1]*a+N[1]*b]);
const strip=P=>P.map(p=>at(...p)),noise=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- the two halves of the road, each 10.5 m wide
const NR=[[-74.8,38.6],[25.7,24.8],[75,17.4],[120.3,8.7],[132.6,5.3],[176.3,-5.2],[200,-12.2],[226,-20.9],[281.1,-39.5],[318.9,-52],[334.2,-57.3],[355.7,-64.8],[382,-71.4],[491.4,-100.3],[554.6,-113.7]];
const SR=[[-44.7,10.1],[38,-.9],[113.9,-14.8],[144.4,-23],[183.5,-34],[216.7,-44.2],[244.5,-52.5],[267.5,-61.7],[282.7,-72.9],[296.7,-83.5],[304.4,-88.3],[321,-94.1],[368.1,-110.9],[438.9,-133.4],[482.4,-143.5],[577.7,-156.6]];
/** the point d metres north of the middle R, at a along it, and the way of the road there; corners are rounded over 6 m */
const spot=(R,a,d)=>{const y=t=>{let i=0;while(i<R.length-2&&R[i+1][0]<t)i++;const[p,q]=[R[i],R[i+1]];return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0])},s=(y(a+3)-y(a-3))/6,l=Math.hypot(1,s);return[a-s/l*d,y(a)+d/l,s]};
/** the line d metres north of R from a0 to a1, with points only where the road bends: every point more cuts the lawns of the map into more triangles */
const along=(R,d,a0,a1)=>{const o=[a0,...R.flatMap(p=>[p[0]-3,p[0]+3]).filter(a=>a>a0+1&&a<a1-1),a1];return o.map(a=>spot(R,a,d).slice(0,2))};
const ribbon=(R,d0,d1,a0=0,a1=END)=>strip([...along(R,d0,a0,a1),...along(R,d1,a0,a1).reverse()]);

// ---------------------------------------------------------------- the ground
const EARTH=[126,111,86,240],RED=[108,60,48,255],EDGE=4.6,CUT=40,K0=6.05,K1=8.05,K2=9.95,EAST=-50;/* the northern path begins at the lane beside piece 32 */
/** how far the bare earth of the building site reaches: the plots on both sides */
const NORTH=[[0,36],[40,56],[62,55.6],[104,49.6],[130,37],[151,36],[170,35],[177,14],[187,11.8],[196,9.4],[252,17.4],[275,16],[277.6,-5],[301,-11.4],[322,-17.4],[346,-14],[383,-12],[384,-38],[399,-46],[400,-53.2],[444,-45],[472,-40.4],[END,-38.6]];
const SOUTH=[[0,-20],[26,-25],[44,-24.6],[48,-32.4],[78,-30.6],[85,-32],[111,-38],[120,-46],[131,-52],[144,-58.6],[157,-67],[168,-72],[180,-68],[203,-84],[212,-98],[214,-116],[248,-113],[279,-110.6],[322,-112],[323.4,-139],[438,-131.6],[446,-150],[END,-160]];
/** the canal: its eastern and western edge from north to south */
const WATER=[[[144.9,34.2],[150.5,11.7],[161.7,-33.4],[165.7,-49.1],[172.6,-75.6]],[[149.9,34.6],[156,10.5],[167.3,-34.9],[170.5,-47.9],[177.6,-75.2]]];
/** lanes of earth that the building site left, still on the map */
const TRACKS=[[[0,43.3],[18.8,40.7],[41.1,37.9],[84.6,29.3],[98.8,22.9],[108.9,17.2],[114,13.4]],[[4.6,-12.6],[63,-21.1],[76.5,-24.3],[110,-32]],[[114.6,-34.4],[120.6,-39.8],[132.1,-46.5],[156.3,-59.6],[160.4,-63]]];
const track=P=>{const w=3.4,e=s=>P.map((p,i)=>{const q=P[Math.max(0,i-1)],r=P[Math.min(P.length-1,i+1)],l=Math.hypot(r[0]-q[0],r[1]-q[1]);return[p[0]-(r[1]-q[1])/l*w*s,p[1]+(r[0]-q[0])/l*w*s]});return strip([...e(1),...e(-1).reverse()])};
/** weeds on the earth, dark spots of the picture: a, b, half length, half width */
const WEEDS=[[33,13,11,3.4],[72,6,8,3],[140,20,6,4],[134,-37,7,4],[184,-23,8,3.4],[229,-38,8,3],[247,-31,9,4.6],[232,-62,5,4],[196,-62,8,9],[240,-100,17,6],[283,-101,12,5],[292,-63,9,4],[326,-73,10,4],[357,-28,10,7],[347,-125,16,6],[398,-91,12,5],[424,-104,14,6],[455,-112,11,8],[449,-57,14,5],[466,-155,9,3]];
const blob=([a,b,p,q],k)=>strip(Array.from({length:7},(_,i)=>{const t=i/7*6.2832,r=.72+.5*noise(a+i*3.1,k);return[a+Math.cos(t)*p*r,b+Math.sin(t)*q*r]}));
const G=(code,P,tint=null)=>[code,P,tint,true];
/** earth between two lines, in pieces from bend to bend: one long ring would be cut by every triangle of the road */
const earth=(P,Q)=>{const y=(R,a)=>{let i=0;while(i<R.length-2&&R[i+1][0]<a)i++;const[p,q]=[R[i],R[i+1]];return p[1]+(q[1]-p[1])*Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])))},S=[...P,...Q].map(p=>p[0]).filter(a=>a>4&&a<END-4).sort((p,q)=>p-q).reduce((o,a)=>a-o.at(-1)<CUT?o:[...o,a],[0]);S.push(END);
 const part=(R,a,b)=>[[a,y(R,a)],...R.filter(p=>p[0]>a+.2&&p[0]<b-.2),[b,y(R,b)]];return S.slice(1).map((b,i)=>G(12,strip([...part(P,S[i],b),...part(Q,S[i],b).reverse()]),EARTH))};
export const inlay=[
 // earth from the plots to the kerbs and between the halves: the map draws ditches and scraps of pavement there that begin and end nowhere
 ...earth(along(NR,EDGE,0,END),NORTH),...earth(along(SR,-EDGE,0,END),SOUTH),...earth(along(NR,-EDGE,0,END),along(SR,EDGE,0,END)),
 ...WEEDS.map((w,k)=>G(10,blob(w,k))),...TRACKS.map(P=>G(6,track(P))),G(5,strip([...WATER[0],...WATER[1].slice().reverse()])),
 // cycle path and pavement on the outer side of each half, over the canal in one piece
 G(12,ribbon(NR,EDGE,K2+.35,EAST,0),EARTH),G(2,strip([[-57.4,59.4],[-50.6,45.6],[-47.2,45.4],[-53.8,60.6]])),G(8,ribbon(NR,K0,K1,EAST),RED),G(2,ribbon(NR,K1,K2,EAST)),G(8,ribbon(SR,-K0,-K1,4),RED),G(2,ribbon(SR,-K1,-K2,4)),
 // the crossing: from pavement to pavement over the earth in the middle
 G(2,strip([[365.9,-109.5],[372,-96.8],[379.9,-70.6],[384.1,-71.8],[376.1,-96],[370.1,-111.2]])),
 G(2,[...ribbon(NR,EDGE,K1+.1,379.6,384.4)]),G(2,ribbon(SR,-EDGE,-K1-.1,365.8,370.4))];
/** the trees, lamps and fences that rules had put on the building site */
export const clear=[ribbon(NR,1,K2+.35,EAST,0),strip([...along(SR,-1,0,END),...SOUTH.slice().reverse()]),strip([...along(NR,1,0,END),...NORTH.slice().reverse()]),strip([...along(NR,1,0,END),...along(SR,-1,0,END).reverse()])];

// ---------------------------------------------------------------- lamps, signs and lines of the new road
/** where other lanes run into the road, by its four edges: no lamp and no yellow line there */
const GAPS={no:[[102,126],[214,243],[340,362],[376,388]],ni:[[214,236],[376,388]],si:[[208,232],[262,306],[362,375]],so:[[-1,8],[108,128],[206,226],[272,304],[362,375],[430,452]]};
const open=(k,a,m=0)=>GAPS[k].some(g=>a>g[0]-m&&a<g[1]+m);
/** a = first lamp; the steps differ by some metres, a lamp that would stand in a gap or on the bridge moves on */
const row=(k,R,d,first,step)=>{const o=[];for(let a=first;a<END-3;){if(open(k,a,1.5)||Math.abs(a-155-(R===SR?9:0))<9){a+=3;continue}const[p,b,s]=spot(R,a,d),g=-Math.sign(d),v=[N[0]*g-U[0]*g*s,N[1]*g-U[1]*g*s];o.push([...at(p,b),+Math.atan2(v[1],v[0]).toFixed(3),1]);a+=step+noise(a,step)*5-2.5}return o};
export const lamps=[...row('no',NR,5.72,-22,35),...row('so',SR,-5.72,27,36),...row('ni',NR,-5.8,31,38),...row('si',SR,5.8,12,37)];
const YELLOW=[];for(const[k,R,g]of[['no',NR,1],['so',SR,-1]])for(let a=g>0?EAST+2:1;a<END-6;a+=5){if(open(k,a+2.5,3))continue;const p=at(...spot(R,a,9*g)),q=at(...spot(R,a+5,9*g)),l=Math.hypot(q[0]-p[0],q[1]-p[1]);YELLOW.push([(p[0]+q[0])/2,(p[1]+q[1])/2,(q[0]-p[0])/l,(q[1]-p[1])/l,l,.3,1,.13])}
export const marks=YELLOW;

// ---------------------------------------------------------------- roofs by the picture; colours of walls are a choice among those usual in Kalkaman
const SLATE='#9a958a',ASH='#86857f',DARK='#4b4844',STEEL='#7f9094',PALE='#99a7a9',BLUE='#3f659c',TEAL='#3d5f61',GREEN='#33604c',MOSS='#587352',BROWN='#59423a',RUST='#8a5c4a',RED_='#97423a',WINE='#74302f';
const WHITE='#d8d4c8',CREAM='#cdc0a2',GREY='#b0aba0',BRICK='#9b6b56',SAND='#c3b092',YOLK='#c9ab74';
const home=(roof,wall,sd=.5,o)=>({lv:1,kind:5,k:13,sd,wall,roof,shape:2,h:4.7,...o}),two=(roof,wall,sd=.5,o)=>home(roof,wall,sd,{lv:2,h:7.2,...o}),HIP={shape:1};
const shed=(roof,wall,h=3)=>({lv:1,kind:7,k:15,sd:.2,wall,roof,shape:0,h}),wing=(roof,wall,h=3.8)=>({lv:1,kind:0,k:13,sd:.4,wall,roof,shape:2,h});
export const houses=[
 // south, from Anet baba to the canal
 [-4,-62,two(ASH,CREAM,.3)],[29,-53,home(RUST,GREY,.62,{h:4.3})],[67,-67,home(SLATE,WHITE,.2,{h:5.4})],[100,-60,home(DARK,BRICK,.7,{h:5.2,...HIP})],[103,-78,home(RED_,WHITE,.4,HIP)],[123,-88,home(SLATE,SAND,.8)],[134,-76,home(ASH,GREY,.15,{h:4.3})],
 // north, between Anet baba and the canal
 [-7,100,home(ASH,SAND,.6)],[15,84,home(PALE,WHITE,.35,{h:5.1})],[61,79,home(DARK,CREAM,.75)],[56,93,two(SLATE,GREY,.25)],[77,65,home(GREEN,WHITE,.55,{h:5.3,...HIP})],[66,64,home(BROWN,GREY,.1,{h:3.7})],[89,60,home(SLATE,SAND,.45,{h:3.5})],
 // north, the odd side of Sagatov street behind its lane, then the even side with the backs to Tole bi
 [199,28,home(SLATE,BRICK,.3,{h:4.4})],[217,59,home(PALE,CREAM,.7,{h:5.4,...HIP})],[243,37,two(ASH,WHITE,.6,{h:6.8})],[262,53,home(WINE,YOLK,.4,{h:5.8,...HIP})],[287,37,two(RED_,CREAM,.2,{h:6.9})],[319,40,home(SLATE,GREY,.85,{h:5})],[339,42,home(RED_,WHITE,.5,{h:4.9})],
 [296,9,home(ASH,SAND,.15,{h:4.2,shape:0})],[312,12,two(GREEN,WHITE,.7,{h:7.4,...HIP})],[335,15,home(STEEL,BRICK,.45)],[373,18,two(DARK,CREAM,.3,{h:7.6,...HIP})],[388,17,home(MOSS,GREY,.65)],[414,5,home(SLATE,WHITE,.25,{h:5.2})],[444,11,home(BROWN,SAND,.55,{h:5.4})],
 // the old lane Tole bi, 308/15 to 308/21
 [405,-42,home(SLATE,GREY,.8,{h:4})],[425,-36,home(SLATE,CREAM,.35,{h:5.1})],[441,-30,home(ASH,WHITE,.6,{h:4.6})],[464,-26,two(DARK,BRICK,.2,{h:6.6})],
 // south of the road: the backs of Mashan street, then its far side
 [241.5,-139,two(SLATE,CREAM,.7,{h:6.7})],[271,-139,two(SLATE,GREY,.3,{h:6.4})],[294,-136,home(GREEN,WHITE,.5,{h:5.5,...HIP})],[310,-137,home(SLATE,SAND,.15,{h:5})],[321,-160,home(TEAL,BRICK,.6)],[354,-158,home(GREEN,CREAM,.25,{h:5.2,...HIP})],[381,-156,home(BROWN,WHITE,.75,{h:5.3,...HIP})],[400,-154,home(MOSS,SAND,.4)],
 // the map fills a whole plot at the canal with one building; its houses are built below
 [154,83,{gone:true}]].map(([a,b,look])=>[...at(a,b),look]);
/** middle a, b, length, depth, turn, look: what stands on the picture and not in the tiles of the game */
const NEW=[
 [35.7,-35.4,13,14,.16,home(BLUE,WHITE,.4,{h:5.6,...HIP})],[62.8,-45.4,27,19,.17,shed(STEEL,GREY,4.6)],[115.4,-65.6,16.6,9.6,.17,home(PALE,SAND,.6)],[96.4,-48,8,9.4,.17,wing(STEEL,GREY)],[117,-50.4,5.2,8,.17,shed(PALE,GREY)],[93,-39.6,12.6,5,.14,shed(SLATE,SAND,2.8)],[106,-43.4,9.6,5,.17,shed(RUST,GREY,2.7)],
 [19,71.6,12,4.6,-.12,shed(PALE,WHITE,2.8)],[161.6,47,12.6,16.4,.3,home(PALE,WHITE,.5,{h:5.6})],[151,69.5,7.4,4.8,.25,shed(SLATE,GREY,2.9)],[153.4,75.4,6,5,.25,shed(ASH,SAND,3.1)],[162,78,9.6,6.8,.25,wing(SLATE,CREAM)],[156.6,93,14,12,.25,shed(ASH,WHITE,4.2)],
 [212,30,9.4,14,.13,home(ASH,GREY,.8)],[231,41,7.4,21,.13,wing(PALE,WHITE,4.1)],[253,36,5,14.4,.13,shed(STEEL,GREY,3.2)],[271,36,6,8.4,.13,shed(SLATE,WHITE,2.9)],[299.4,42,7,15,.13,wing(TEAL,CREAM,4)],[335.4,-4,8.6,17.6,.13,wing(PALE,BRICK,4.2)],
 [402.6,-24.6,7.6,16,.2,wing(PALE,CREAM,4)],[394.6,-10.4,16.6,6,.17,shed(BROWN,SAND,3.1)],[442.6,-9.6,6.6,15,.17,wing(SLATE,GREY)],
 [217.6,-139.8,7,12.4,.06,shed(TEAL,GREY,3.3)],[236.8,-121.4,13.6,13.4,.06,home(BROWN,BRICK,.45,{h:5.2})],[255,-128.4,9.8,29,.05,wing(BROWN,SAND,4.4)],[276.4,-122.6,5.4,14,.05,shed(SLATE,WHITE,3)],[284,-129,5.6,24,.05,wing(SLATE,GREY,3.7)],[296.6,-118.4,5,15.6,.05,shed(SLATE,SAND,3.1)],[304.4,-118.4,7.4,15.4,.05,wing(SLATE,WHITE,4)],
 [337,-160,12,19,.08,home(STEEL,WHITE,.35,{h:5.4,...HIP})]];
export const build=NEW.map(([a,b,l,w,t,look])=>({...look,ring:strip([[-l,-w],[l,-w],[l,w],[-l,w]].map(([p,q])=>[a+p/2-q/2*t,b+q/2+p/2*t])).flat()}));

// ---------------------------------------------------------------- plot walls towards the road (their lines on the picture, their kinds a guess: 1 wall, 4 sheet), railings where the canal goes under
const PLOTS=[[4,2,[26.4,-44],[26.4,-26.4],[33,-26]],[4,2,[37.4,-25.8],[44.4,-25.2],[44.4,-33.6]],[1,1.9,[85.4,-46],[85.4,-33.6],[96.4,-35.6]],[4,1.8,[100.6,-36.8],[111.6,-39.4],[113.6,-44]],
 [4,2,[151.4,56],[151.8,37.6],[158,38]],[4,2,[162.4,38],[169.6,37.6],[171.4,46]],
 [1,2.1,[279.4,1.6],[279.4,-4.4],[301,-10.8],[321.4,-16.8]],[1,2.1,[321.4,-16.8],[329.6,-14.4]],[4,1.9,[341,-13],[341.6,4]],[4,1.8,[383.6,-6],[383.8,-14.6],[395.6,-16]],
 [4,2,[213.8,-147],[213.8,-117.4],[229,-116.2]],[1,2,[244.6,-114.6],[249.4,-113.8]],[1,2,[260.8,-114.4],[273,-113.4]],[4,1.9,[279.4,-111.2],[293.4,-110]],[1,2,[308.8,-110.4],[321.6,-112.8],[322,-139]]];
const rail=(R,d,a)=>fence(strip([spot(R,a-7,d),spot(R,a,d),spot(R,a+7,d)].map(p=>p.slice(0,2))),0,1.1);
const TANK=[82,93.4];
export const fences=[...PLOTS.map(([kind,h,...P])=>fence(strip(P),kind,h)),rail(NR,10.3,154.6),rail(NR,-5.9,157),rail(SR,5.9,163),rail(SR,-10.3,164.8),
 // solid only, the picture is drawn below: the foot of the water tower
 fence(strip([[TANK[0]-.4,TANK[1]],[TANK[0]+.4,TANK[1]]]),5,9)];

// ---------------------------------------------------------------- green: the old grove on the western bank, single trees in the yards. Kinds are a guess
export const trees=[[181.4,-79,11.5,'elm'],[186,-73.4,9.2,'elm'],[190.6,-81,13,'elm'],[186.8,-88.6,10.4,'street'],[194,-88,8.2,'elm'],[193.4,-75.4,6.8,'birch'],[198.4,-81.4,10.8,'elm'],[182.6,-94,9.6,'elm'],[190,-109,12.2,'elm'],[194.4,-118,9,'elm'],[192.4,-128.4,7.4,'birch'],
 [52,-28.6,6.4,'elm'],[82.4,-52,7.8,'elm'],[24.4,-31.4,8.6,'elm'],[130.2,-63,6.2,'birch'],[110.4,67,7.2,'elm'],[118,72.6,5.4,'birch'],[139.4,58,8.8,'elm'],[136.4,49.4,6.6,'elm'],[174.4,62,7.6,'elm'],
 [222.6,33.4,6,'birch'],[282.6,10,5.6,'birch'],[326,-6.4,8.4,'elm'],[317.4,-9,5.2,'birch'],[350.4,4.6,9.4,1],[354,8.2,11.2,1],[356.8,3.4,8,1],[414.8,-17.6,6.6,'elm'],[430,-15,5.4,'birch'],[455,-9.6,7.4,'elm'],
 [265.6,-122,6.2,'elm'],[227.4,-134.4,5.2,'birch'],[316,-124,7.2,'elm'],[331,-131.4,6,'elm'],[405,-139.8,7.8,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k]);

// ---------------------------------------------------------------- crossing signs, the water tower behind the first houses, the mast of the old power line
/** the next mast to the west belongs to the piece at Alty Alash and stands there at the same height and turn */
const MAST=[308,67],NEXT=[462.7,8.6],TURN=90-13.1,GREY_=[.36,.37,.36],LID=[.27,.28,.27];
export function draw(kit){
 const{X,Z,y,here,wire}=kit,place=streetObjects(kit,at,U),yaw=s=>Math.atan(s)*180/Math.PI;
 for(const[R,a,d,g]of[[NR,378.4,5.7,-1],[NR,378.4,-5.7,-1],[SR,372,-5.7,1],[SR,372,5.7,1]]){const[p,b,s]=spot(R,a,d);roadSign(place(p,b,yaw(s)),{g})}
 turned(place(...TANK),[[.62,-.2],[.62,8.6],[1.5,10],[1.5,14.4],[.18,15.6],[.18,15.9]],GREY_,14);const q=place(...TANK);if(q){q.B(q.S.met,.9,0,5,.05,8.6,.4,LID,true);q.post(0,0,.7)}
 const ends=pylon(place(...MAST,TURN),{h:21,base:2.6});if(ends?.length&&here(...at(...MAST))){const m=at(...MAST),n=at(...NEXT),e=y(...n)-y(...m);for(const p of ends)wire(p,[p[0]+n[0]-m[0],p[1]+e,p[2]+n[1]-m[1]],4.6,.08,.13,14)}
}
