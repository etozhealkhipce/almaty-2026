// Zone circus: Tole bi street from Muratbaev west to Mukanov, both sides, 311 m. Outlines, addresses and the bridge over the Esentai come from OpenStreetMap (December 2026), looks from street
// photographs that were only looked at: KartaView drives 4730361 (west) and 4730409 (east) of 9 March 2022, 6030185 of 5 September and 6349993 of 14 November 2022; roofs from an aerial picture without a date.
// Everything is written by t = metres west of the axis of Muratbaev along the street and c = metres north of its middle (south is below 0): at(t, c). Format: README.md here, tools: tall-kit.js, republic-parts.js.
// Widened: the map gives the carriageway east of Kozhamkulov 14.5 m, the photographs show three lanes each way with the bus lane at the kerb. West of Muratbaev the north kerb goes 2.5 m out, and the footway, the kerb trees and the bus stop with its railing move with it.
// On no picture: the east and south side of the tower, the yard behind the yellow wall, the private houses behind their fences. The shops carry the general words of the game, no names and no emblems; the steel figures of the little square are left out.
import {S as SHELL} from './kit.js';import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,PANE,tools} from './republic-parts.js';import {frame,rect,vol,pen} from './tall-kit.js';import {bit,BIT} from '../../bits.js';import {NAMES} from '../../buildings.js';import {letters} from '../../landmarks/parts.js';
import {streetObjects,gatePost,raisedBoom,gateway,roadPaint} from './street-kit.js';
const A=[-2793,642],U=[-.99595,.08995],N=[-.08995,-.99595];
export const at=(t,c)=>r2([A[0]+U[0]*t+N[0]*c,A[1]+U[1]*t+N[1]*c]);
const strip=(t0,t1,c0,c1)=>[at(t0,c0),at(t1,c0),at(t1,c1),at(t0,c1)],line=(...P)=>P.map(p=>at(...p)),steps=(a,b,d)=>Array.from({length:Math.round((b-a)/d)+1},(_,i)=>a+(b-a)*i/Math.round((b-a)/d));
const WEST=264.8,EAST=84.8;/* headings of the two directions of travel */

// ---------------------------------------------------------------- houses
/** Muratbaev 147, the office tower of white stone and blue glass: seven storeys and a frame on the roof, three low ones on the map */
const TOWER=frame(at(25,-36.4),at(53,-36.4),35),TH=30.6,TA=TOWER.A,TB=TOWER.B;
/** Tole bi 128, the restaurant: two storeys of cream plaster, the third behind a burgundy roof, round turrets on the corners */
const REST=[-3027,726],TURRETS=[[-3018.2,704.6],[-3042.6,707.7],[-3013.6,724]];
const HUT=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:4.2,shape:2,roof,...o});
export const houses=[[...at(39,-57),{gone:true}],
 // Tole bi 127: grey-beige shell stone, loggias, shops in the east end
 [-2850,612,SHELL(5,'#bcae94',{h:16.9,shape:0,shops:2})],
 [...REST,{lv:2,kind:4,k:4,sd:.3,wall:'#cdbd97',h:8,shape:0,roof:'#6b2a28'}],
 // the yard behind the yellow wall: a tin roof, half of it red
 [-2885,703,{lv:2,kind:4,k:8,sd:.5,wall:'#cfc6b0',h:7,shape:1,roof:'#8f3a33'}],[-2909,687,{lv:1,kind:5,k:4,sd:.3,wall:'#b9b4a8',h:3.4,shape:2,roof:'#a9aeb0'}],
 // private houses west of the river: dark green boards at the bridge, tin roofs behind the fence
 [-3030,638,HUT('#58645a','#878783',{h:4.8,k:6,sd:.96})],[-3031,629,HUT('#bcb2a0','#78534d',{sd:.97})],[-3045,633.5,HUT('#cbc5b6','#4c7f86')],[-3065,639,HUT('#d6d2c8','#b4b8b8')],[-3088.5,624.5,HUT('#c5b9a4','#8f5a5c')],
 [-3082.5,612.5,{lv:2,kind:5,k:13,sd:.5,wall:'#cfc8b8',h:7.4,shape:1,roof:'#96999a'}],[-3085.5,590.5,{lv:2,kind:5,k:13,sd:.5,wall:'#d8cfbd',h:7.4,shape:1,roof:'#9a3a36'}]];
export const build=[vol(TOWER,rect(-TA,TA,-TB,TB),TH,7,15,'#dfe0dd',{sd:.7,far:{k:12,lv:7,h:32,wall:'#b7c3cc'}}),
 // the guard's hut at the gate of the tower
 {ring:[...at(61.6,-20.6),...at(66,-20.6),...at(66,-17),...at(61.6,-17)],kind:4,lv:1,h:2.8,k:8,sd:.5,wall:'#dedbd3',shape:2,roof:'#6d6963',one:'tb11 hut'}];

// ---------------------------------------------------------------- the ground
/** three lanes each way with the bus lane at the kerb: from the corner of Muratbaev to the mouth of Kozhamkulov; the south kerb 4.4 m out, the north one 2.5 m (the second northern piece reaches into the narrow bay before the crossing); every end lies on a corner or inside the asphalt of the map */
export const wide=[[at(14.6,-5),at(23,-9.6),at(121,-9.6),at(132.8,-9.6),at(132.8,-5),at(120,-5)],
 [at(14.6,7.7),at(23,10.5),at(121.4,10.5),at(121.4,7.7)],
 [at(121,5.6),at(132.8,5.6),at(132.8,9.7),at(132.8,10.5),at(121,10.5)]];
export const inlay=[
 // the pavements run from the kerb to the green fence in the north, to the strip of earth in the south
 [2,strip(15.2,120.4,7.4,16.9),null,true],[2,[at(14.6,-5),at(23,-9.4),at(120.8,-9.4),at(120.8,-14),at(34,-14),at(34,-24.6),at(10,-24.6),at(10,-13)],null,true],
 // the deck of the bridge: the map leaves the river open between the carriageway and the footways
 [2,strip(179.4,217.6,9.4,15.7),null,true],[2,strip(179.4,217.6,-9.8,-17.4),null,true],
 // the forecourt of the restaurant, and the gate of the tower
 [2,strip(226.4,259,-17.2,-39.4)],[2,strip(54,68,-14,-30)],[2,strip(255.4,263,17.6,21.4)]];
export const clear=[strip(14,131,-5.5,-13.4),strip(15,122,8.2,11.6),strip(9,60,-13.4,-26),strip(60,72,-14,-32),strip(72,123,-13.4,-17.6),strip(180,216,-10,-18),strip(180,216,9.5,16),strip(224,259,-14,-39.4),strip(224,300,19.6,22.6),[at(129,-17),at(130,-60),at(124,-60),at(124,-17)],strip(47,54,-37.5,-42)];

// ---------------------------------------------------------------- what stands on it
export const lamps=[[56,-10.3],[91,-10.3],[122.4,-10.4],[199,-16.4]].map(p=>[...at(...p),4.62,1]).concat([[32,17.9],[95,17.9],[198,15]].map(p=>[...at(...p),1.48,1]));
/** no two alike: tall old elms and poplars close the crowns over the road on both sides, young ones in the strip before the yellow wall, two poplars at the board; hedges of thuja behind the green fence */
export const trees=[[36,-10.8,20,'street'],[48,-10.6,16,'street'],[62,-10.5,22,'street'],[74.6,-10.5,18.5,'street'],[87,-10.6,21,'elm'],[99,-10.4,19,'street'],[111.5,-10.5,13.5,'elm'],[118,-10.7,23,'street'],[128.6,-10.9,24,1],[130.3,-11.1,22,1],[142.5,-13.8,24,1],[148,-12.8,20,'street'],[158.5,-21.6,15.5,'elm'],[163,-12.4,22,1],[29.5,-24.6,15,'elm'],[52,-24,14,'elm'],
 [78,-15.8,8.6,'oak'],[86.2,-17.1,7.4,'birch'],[92,-15.8,9.6,'elm'],[99,-16.2,8,'oak'],[105.5,-15.8,8.8,'birch'],[117,-16,9.8,'elm'],
 [18.6,11.9,17,'street'],[30,11.7,19,'street'],[42,11.5,22,'street'],[76,11.4,21,'street'],[88,11.5,19,'elm'],[96,11.6,23,'street'],[106.4,11.3,17.5,'street'],[118,11.3,15,'elm'],[146,12.8,20,'street'],[158,12.4,22,1],[171,12.2,19,'street'],[176,12.8,24,1],[230,18.9,9,'oak'],[250.5,18.4,9.5,'elm'],[266,18.2,9,'oak'],[285,18.6,8.6,'elm'],
 [31,-19,3.6,3],[35.5,-21,2,4],[38.5,-21.4,2.4,4],[41.5,-20.8,2.2,4],[44.5,-21.4,3.4,3],[47.5,-21,2.3,4],[122.4,19.9,8.5,3]].map(([t,c,...o])=>[...at(t,c),...o])
 .concat([...steps(24,54,2.3),...steps(69,120,2.3)].map((t,i)=>[...at(t,20.2+(i*7%5)*.2),1.9+(i*11%6)*.14,4]));
export const fences=[
 // the yellow wall, solid here, drawn below; walls and parapets the same way (kind 5)
 {kind:5,h:2.6,P:line([68.6,-18.6],[126.4,-18.6],[126.4,-58])},{kind:5,h:1.05,P:line([184.5,-17],[221,-17])},{kind:5,h:1.05,P:line([181.5,15.3],[213.5,15.3])},{kind:5,h:.75,P:line([23,17.4],[54,17.4])},{kind:5,h:.75,P:line([68,17.4],[120,17.4])},
 // the shop and the stairs of the underpass, open to the west
 {kind:5,h:3.4,P:line([19.2,-19.5],[10.4,-19.5],[10.4,-23.7],[26.6,-23.7])},{kind:5,h:.95,P:line([19.2,-19.5],[26.6,-19.5])},{kind:5,h:3,P:line([15.5,-19.5],[15.5,-23.7])},
 {kind:5,h:1.4,P:line([36,-19],[53.6,-19])},
 // sheets before the private houses, open at the blue gate, which is solid itself
 {kind:5,h:2.3,P:line([243.4,21.6],[255.8,21.6])},{kind:5,h:2.6,P:line([255.8,21.6],[262.4,21.6])},{kind:5,h:2.3,P:line([262.4,21.6],[296,21.6])}];
export const boards=[[...at(131.6,-13.6),EAST,1,1],[...at(244,17.9),WEST,2,2],[...at(293.5,-16.4),EAST,5,1]];
export const wires=[{P:[...at(20,1.4),...at(303,1.4)],w:11.6}];
/** the bus stop of the map stood right behind the old northern kerb: it moves north with the kerb, off the bus lane */
export const moveStops=[[-2854.25,637.95,...at(60.64,12.04)]];
export const cars=[228.5,231.2,239.8,242.5,245.2,250.6].map(t=>[...at(t,-35),...N]);
/** the line of the bus lane and the letter A in it; a line in short pieces follows the ground */
const paint=(a,b,w=.15,kind=0,v)=>{const p=at(...a),q=at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[+((p[0]+q[0])/2).toFixed(2),+((p[1]+q[1])/2).toFixed(2),(q[0]-p[0])/l,(q[1]-p[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
const letter=(t,c,g)=>[paint([t,c],[t+3.4*g,c-.6],.22),paint([t,c],[t+3.4*g,c+.6],.22),paint([t+2.3*g,c-.4],[t+2.3*g,c+.4],.3)];
/** the double line in the middle: a little north of the axis of the map up to Kozhamkulov; it stops at the mouths of streets and at crossings only */
const MID=[[15,1.35],[120,1.35],[136,.4],[146,.1],[222,-.35],[240,-1.1],[280,-.65],[300,-.35]],bend=(L,t)=>{let i=0;while(i<L.length-2&&L[i+1][0]<t)i++;const[a,b]=L[i],[c,d]=L[i+1];return b+(d-b)*Math.max(0,Math.min(1,(t-a)/(c-a)))},mid=t=>bend(MID,t);
const run=(a,b,d,f,w,gap=0)=>steps(a,b,d).slice(1).map((t,i,l)=>{const s=i?l[i-1]:a;return paint([s,f(s)],[t-gap,f(t-gap)],w)}),double=(a,b)=>[-.15,.15].flatMap(o=>run(a,b,6,t=>mid(t)+o,.14));
/** the two halves west of the bridge lie apart on the map: their middles */
const HS=t=>bend([[232,-5.4],[280,-5]],t),HN=t=>bend([[233.6,2.4],[280,3.7]],t);
const lines=[...double(16.5,128.6),...double(149.6,218),...double(226.6,294.2),
 ...[-3.35,3.35,6.7].flatMap(o=>run(155.6,222.6,8.4,t=>mid(t)+o,.13,5.2)),...run(150,217,8.4,t=>mid(t)-6.7,.15),
 ...[t=>HS(t)-1.67,t=>HS(t)+1.67,t=>HN(t)-1.67,t=>HN(t)+1.67].flatMap(g=>run(227,245,6,g,.13,3))];
/** what years have left on the asphalt: tracks of wheels in every lane, no lane like the next; places mended, with a seam of tar round them; cracks closed with tar. The photographs show an even, dark, mended surface, not where every patch lies */
const tracks=[[18,128,[-7.7,-3.5,-.2,2.8,5.8,8.9]],[150,294,[-8.2,-5,-1.9,1.5,4.9,7.4]]].flatMap(([a,b,C],n)=>C.flatMap((c,i)=>[-.78,.78].flatMap((o,j)=>steps(a+i*1.7,b-j*2.3,13).slice(1).map((t,k,l)=>{const s=k?l[k-1]:a+i*1.7;return paint([s,c+o+.12*Math.sin(s*.09+i)],[t,c+o+.12*Math.sin(t*.09+i)],.62+.12*((i*3+n)%4),3,.13+.05*((i*5+j+n)%4))}))));
const {patch}=roadPaint(at);
const crack=(P,w=.045)=>P.slice(1).map((p,i)=>paint(P[i],p,w,2,.72));
const mended=[...[[27,-3.6,4.2,2.3,.34],[43,5.4,7,1.1,.42],[58,-7.6,2.6,1.9,.3],[73,3,3.4,2.4,.36],[88.5,-2.2,9.5,.8,.44],[104,-6.4,3,2.6,.3],[57,8.8,3.6,2.2,.36],[96,8.4,4.2,1.7,.34],[117,4.6,5.2,1.7,.38],[153.5,4.8,5,2.5,.36],[161,-4.6,2.4,1.8,.44],[169,-.9,11,.7,.4],[180.4,5.2,1.1,6.4,.42],[188.5,2.2,4.4,2.6,.4],[193,-5.2,6.5,1.5,.34],[198.5,5.6,2.6,2.2,.46],[205.5,-1.9,3.8,1.9,.36],[212,3.9,8,.8,.42],[229,-3.2,4.6,2.8,.38],[241,3.4,6.2,1.2,.42],[255,-6,3,2.2,.34],[268,2,5,2,.36],[284,-3.8,7.5,.9,.42]].flatMap(p=>patch(...p)),
 ...[[[33,-9],[33.7,-6.2],[33.2,-3.4],[34.1,-.6]],[[64,.2],[66.8,.5],[69.5,.1],[73.4,.6],[77,.4]],[[97,7],[96.5,4.6],[97.3,2.2]],[[157,-1.6],[160.5,-1.2],[163.9,-1.7],[168,-1.3]],[[190.6,8.8],[191.3,6.2],[190.9,3.6],[191.8,1.4],[191.4,-1.8],[192.2,-4.2]],[[194,1.6],[197.2,2],[200.5,1.5],[204.8,1.9],[208.6,1.4]],[[209.4,-8.6],[208.8,-5.7],[209.7,-3.1],[209.3,-.9]],[[233,6.9],[232.4,4],[233.3,1.2]],[[249,-1.9],[252.4,-2.3],[256.8,-1.8],[260.1,-2.2]],[[276,7.6],[276.7,4.9],[276.1,2.4]]].flatMap(P=>crack(P))];
export const marks=[...tracks,...mended,...lines,...steps(25,121,8).slice(1).map(t=>paint([t-8,-5.75],[t,-5.75])),...steps(26,44,3).map(t=>paint([t,-6.1],[t+1.2,-6.1])),...letter(64,-7.7,1),...letter(110,-7.7,1),
 // the bus lane of the western half: the solid line from the third lane, short dashes where the buses enter, the letter A in it
 ...steps(25,121,8).slice(1).map(t=>paint([t-8,7.45],[t,7.45])),...steps(26,44,3).map(t=>paint([t,7.8],[t+1.2,7.8])),...letter(64,8.95,-1),...letter(110,8.95,-1),
 ...letter(166,-8.3,1),...letter(268,-8.3,1),...letter(170,8.2,-1),...letter(262,8,-1)];

// ---------------------------------------------------------------- the picture
const CREAM=C('#cfc4a6'),SEAM=C('#8f8468'),GRANITE=C('#8a5a4c'),YELLOW=C('#cdb988'),UMBER=C('#3a2722'),POST=['#6c6056','#75685d','#62584f','#6f6258'].map(C),FOOT=C('#8f8672'),CONCRETE=C('#a5a49e'),TURQ=C('#4f9c8c'),BURG=C('#50292a'),PLASTER=C('#d5c7a4'),STONE=C('#e2e2de'),GLASS=[.05,.075,.105],BLUEG=[.055,.1,.155],ORANGE=C('#f0a81a'),RED=C('#b3261e'),SIGN=[.02,.12,.4],GATE=C('#38566f'),ROYAL=C('#2c3f69'),SHEETS=['#b9bab3','#aeb0aa','#c2c0b6'].map(C);
/** a word on the sheet of signs that src/buildings.js draws: 1024 x 128 for each in a sheet of 4096 x 2048, sixteen in a column. A narrower board takes the middle of its strip */
const WORDS=[...new Set(Object.values(NAMES).flat())],word=(n,part=1)=>{const i=WORDS.indexOf(n),x=((i>>4)+.5)/4,w=part/8,y=1-(i%16)/16;return[x-w,y-.0605,x+w,y-.0605,x+w,y-.002,x-w,y-.002]};
/** the board for flowers among those of the kiosks, its middle */
const FLOWERS=[3588,1252,4092,1252,4092,1184,3588,1184].map((v,i)=>i%2?1-v/2048:v/4096);
export function draw(kit){const{S,X,Z,T,here,y,rod,bars}=kit,{house,ring,wall,drum,arch}=tools(kit);
 const thing=streetObjects(kit,at,U);
 /** panels of cream metal laid in rows, a dark joint between them */
 const clad=(q,u,v,h0,h1,l,w)=>{const n=Math.max(1,Math.round((h1-h0)/.34)),d=(h1-h0)/n;q.B(S.trim,u,v,(h0+h1)/2,l-.06,h1-h0-.02,w-.06,SEAM);for(let i=0;i<n;i++)q.B(S.trim,u,v,h0+(i+.5)*d,l,d-.035,w,CREAM)};
 // ---- the underpass at Muratbaev: a flower shop, a leaning portal of cream panels, a roof over the stairs with walls of red granite
 {const q=thing(18.5,-21.6);if(q){clad(q,2.8,0,2.95,3.95,10.8,4.7);clad(q,-6,2.15,0,1.15,4.6,.3);q.B(S.met,-5.3,0,3.25,5.8,.8,4.3,DARK);
   for(let i=0;i<4;i++)q.Q(S.gl,[[-8+i*1.35,1.95,1.1],[-6.7+i*1.35,1.95,1.1],[-6.7+i*1.35,1.95,2.85],[-8+i*1.35,1.95,2.85]],[0,1],[.16,.15,.11]);q.B(S.trim,-5.3,-2,1.5,5.8,3,.2,CREAM,false);q.B(S.trim,-8.1,0,1.5,.2,3,4.1,CREAM,false);q.B(S.met,-5.3,2.16,3.25,3.3,.54,.06,DARK);S.sign.quad(q.p(-6.9,2.2,3.02),q.p(-3.7,2.2,3.02),q.p(-3.7,2.2,3.48),q.p(-6.9,2.2,3.48),q.dir(0,1),FLOWERS,[1,1,1]);
   // the portal: its edges lean, wide at the foot towards the shop
   for(const v of[2.3,-2.1])for(let i=0;i<9;i++){const f=h=>[-4.4+h*.5,-.9+h*.32],h0=i*.34,h1=h0+.305,[a,b]=f(h0),[c,d]=f(h1);q.Q(S.trim,[[a,v,h0],[b,v,h0],[d,v,h1],[c,v,h1]],[0,Math.sign(v)],CREAM)}q.Q(S.trim,[[-4.4,2.28,0],[-.9,2.28,0],[.1,2.28,3],[-2.9,2.28,3]],[0,1],SEAM);q.Q(S.trim,[[-.9,2.3,0],[-.9,-2.1,0],[.1,-2.1,3],[.1,2.3,3]],[1,0],C('#a89d80'));
   q.B(S.trim,4,2.1,.47,7.6,.95,.26,GRANITE);q.B(S.trim,3.8,-2.1,1.5,7.8,3,.2,C('#b8b2a4'),false);q.B(S.trim,1.4,0,.47,.26,.95,4.2,GRANITE);for(const u of[4.2,7.7])q.rod(S.met,[u,2.1,.9],[u,2.1,3],.07,DARK);
   q.Q(S.met,[[1.6,1.9,.03],[7.2,1.9,.03],[7.2,-1.9,.03],[1.6,-1.9,.03]],[0,0,1],NIGHT);for(let k=0;k<4;k++)q.B(S.trim,7.1-k*.34,0,.045+k*.004,.3,.03,3.7,CONCRETE,false);q.rod(S.met,[7.7,0,.95],[1.8,0,.4],.03,STEEL)}}
 // ---- pillars of red granite and black bars along the yard of the tower, the pillars of its gate, a lifted boom
 for(let t=36;t<54;t+=3.5){const q=thing(t,-19);if(!q)continue;q.B(S.trim,0,0,.85,.5,1.7,.5,GRANITE);q.B(S.trim,0,0,1.75,.62,.1,.62,GRANITE);if(t<53){q.B(S.trim,1.75,0,.2,3.1,.4,.3,GRANITE);const h=.42,k=1.45;bars.quad(q.p(.25,0,h),q.p(3.25,0,h),q.p(3.25,0,k),q.p(.25,0,k),q.dir(0,1),[0,0,3,0,3,1,0,1],DARK);q.rod(S.met,[.25,0,k],[3.25,0,k],.025,DARK)}}
 for(const t of[54.6,60.4,67.4])gatePost(thing(t,-18.4),GRANITE);
 raisedBoom(thing(60.2,-16.8),ORANGE,RED);
 /** one bay of the yellow wall: worn plaster on both faces, a grey foot, a cap of tin, a brown post; every bay has a tone and a height of its own */
 const plaster=(q,d,i)=>{const r=k=>kit.hash(i*3.7,k,53),tone=.9+.2*r(1),col=YELLOW.map((v,k)=>v*tone*(k===2?.92+.16*r(2):1)),pc=POST[i*3%4].map(v=>v*(.85+.4*r(3))),up=2.6+.05*r(4);
  for(const g of[1,-1]){const n=q.dir(0,g),w=[n[2],-n[0]],face=(u,h,l,H,D,c,seed,lid=2)=>{const o=q.p(u,0,0);bit(S.bits,{A:[o[0],o[2]],t:w,N:[n[0],n[2]]},0,o[1]+h,l,H,D,c,BIT.plaster,seed,lid)};
   face(0,.24,d-.3,up-.24,.07,col,r(5+g));face(0,-.3,d-.3,.58,.12,FOOT.map(v=>v*(.85+.3*r(8))),r(9+g),1);face(-d/2,-.3,.44+.03*r(11),up+.36+.05*r(12),.13,pc,r(13+g),1)}
  q.B(S.met,0,0,up+.03,d-.42,.06,.22,pc)};
 // ---- the yellow wall: panels of plaster between dark posts, along the street and round the corner of Kozhamkulov
 for(const[a,b]of[[[68.6,-18.6],[126.4,-18.6]],[[126.4,-18.6],[126.4,-58]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(L/4.1),d=L/n,side=a[0]===b[0];for(let i=0;i<n;i++){const t=a[0]+(b[0]-a[0])*(i+.5)/n,c=a[1]+(b[1]-a[1])*(i+.5)/n,q=thing(t,c,side?-90:0);if(!q)continue;plaster(q,d,i+(side?20:0))}}
 // ---- the green fence of the northern pavement: low bays of rods with a lozenge
 for(const[a,b]of[[23,54],[68,120]])for(let t=a;t<b;t+=2){const q=thing(t,17.4);if(!q)continue;q.rod(S.met,[0,0,-.1],[0,0,.86],.035,TURQ);for(const h of[.2,.74])q.rod(S.met,[0,0,h],[2,0,h],.022,TURQ);for(const[e,f]of[[.2,.74],[.74,.2]])q.rod(S.met,[.5,0,e],[1.5,0,f],.014,TURQ);for(const u of[.5,1.5])q.rod(S.met,[u,0,.2],[u,0,.74],.014,TURQ)}
 // ---- the bus stop stands on a deck over the old ditch: pipes round both ends
 for(const[t,g]of[[53.6,-1],[68.2,1]]){const q=thing(t,14.6);if(!q)continue;for(const v of[-1,1]){for(const u of[0,2*g])q.rod(S.met,[u,v,-.1],[u,v,1.05],.035,CONCRETE);for(const h of[1.02,.55])q.rod(S.met,[0,v,h],[2*g,v,h],.028,CONCRETE);q.post(0,v,.07);q.post(2*g,v,.07)}}
 // ---- the bridge over the Esentai: concrete blocks at the ends, a kerb and a railing between them; a low white wall leads on in the south
 for(const[a,b,c]of[[184.5,214.5,-17],[181.5,213.5,15.3]]){for(const t of[a+1.5,b-1.5]){const q=thing(t,c);if(q){q.B(S.trim,0,0,.48,3,1.05,.45,CONCRETE,false);q.B(S.trim,0,0,1.03,3.1,.07,.55,PALE)}}
  const n=12,d=(b-a-6)/n;for(let i=0;i<n;i++){const q=thing(a+3+d*(i+.5),c);if(!q)continue;q.B(S.trim,0,0,.05,d,.3,.4,CONCRETE,false);const g=c<0?1:-1;bars.quad(q.p(-d/2,0,.2),q.p(d/2,0,.2),q.p(d/2,0,.95),q.p(-d/2,0,.95),q.dir(0,g),[0,0,d,0,d,1,0,1],STEEL);q.rod(S.met,[-d/2,0,1],[d/2,0,1],.06,PALE);if(i)q.rod(S.met,[-d/2,0,.1],[-d/2,0,1],.04,STEEL)}}
 {const q=thing(217.8,-17);if(q)q.B(S.trim,0,0,.25,6.4,.7,.35,WHITE,false)}
 // ---- signs over the lanes: the crossing at Kozhamkulov, yellow frames on bent arms; the bus lane, blue
 const plate=(q,u,v,h,w,g,cross)=>{q.B(S.met,u,v,h,.06,w,w,cross?ORANGE:SIGN);const e=.045*g,k=cross?w*.38:0;if(cross){q.Q(S.met,[[u+e,v-k,h-k],[u+e,v+k,h-k],[u+e,v+k,h+k],[u+e,v-k,h+k]],[g,0],SIGN);const m=[u+e*1.5,v,h+k*.8];q.Q(S.met,[[u+e*1.5,v-k*.85,h-k*.75],[u+e*1.5,v+k*.85,h-k*.75],m,m],[g,0],WHITE);q.B(S.met,u+e*1.7,v,h-k*.15,.012,k*.8,k*.22,DARK)}else{q.B(S.met,u+e,v,h-.12,.02,w*.5,w*.12,WHITE);const m=[u+e*1.3,v,h+w*.36];q.Q(S.met,[[u+e*1.3,v-.17,h+.08],[u+e*1.3,v+.17,h+.08],m,m],[g,0],WHITE);q.B(S.met,u+e,v,h-w*.34,.02,w*.16,w*.44,WHITE)}};
 for(const[t,c,g]of[[149.6,-12.4,1],[143.2,12.3,-1]]){const q=thing(t,c);if(!q)continue;const s=c<0?1:-1,K=[[0,5.1],[.9,6],[2.2,6.6],[3.9,6.9],[5.6,6.9]];q.rod(S.met,[0,0,-.2],[0,0,5.4],.09,PALE);for(let i=0;i<4;i++)q.rod(S.met,[0,K[i][0]*s,K[i][1]],[0,K[i+1][0]*s,K[i+1][1]],.055,PALE);plate(q,.02*g,5.6*s,6.7,1.1,g,true);plate(q,.1*g,0,3.2,1.05,g,true);q.post(0,0,.14)}
 for(const[t,c,g]of[[126.4,-10.6,1],[16.6,11.5,-1]]){const q=thing(t,c);if(!q)continue;const s=c<0?1:-1;q.rod(S.trim,[0,0,-.2],[0,0,8.2],.15,CONCRETE);q.rod(S.met,[0,0,5.8],[0,3.4*s,5.8],.035,STEEL);plate(q,.03*g,3.4*s,5.7,1,g,false);q.post(0,0,.2)}
 // ---- yellow boards of warning on two legs: a red triangle over a white field
 for(const[t,c,g]of[[43.4,12.6,-1],[102.5,12.4,-1],[155.6,-13.2,1]]){const q=thing(t,c);if(!q)continue;for(const v of[-.42,.42]){q.rod(S.met,[g*-.35,v,-.1],[0,v,2.4],.035,STEEL);q.post(0,v,.07)}q.B(S.met,0,0,3.35,.06,2.1,1.15,ORANGE);const e=g*.045,m=[e,0,3.95],k=[e*1.4,0,3.78];q.Q(S.met,[[e,-.4,3.25],[e,.4,3.25],m,m],[g,0],RED);q.Q(S.met,[[e*1.4,-.25,3.33],[e*1.4,.25,3.33],k,k],[g,0],WHITE);q.B(S.met,e,0,2.85,.02,.24,.62,WHITE)}
 // ---- the arch at the restaurant: two cream pillars, a beam with a red line of light
 gateway(thing(239,-17.4,-40),PLASTER);
 // ---- the terrace of the restaurant on the bank: a burgundy roof on posts, black railings
 for(let i=0;i<6;i++){const q=thing(215.4,-34-i*4.4);if(!q)continue;const d=4.4;q.Q(S.trim,[[-6,d/2,2.7],[6,d/2,3.3],[6,-d/2,3.3],[-6,-d/2,2.7]],[-.1,0,1],BURG);q.Q(S.trim,[[-6,d/2,2.68],[6,d/2,3.28],[6,-d/2,3.28],[-6,-d/2,2.68]],[.1,0,-1],BURG.map(v=>v*.5));q.B(S.trim,-6,0,2.6,.12,.4,d,BURG);for(const u of[-6,0,6]){q.rod(S.trim,[u,d/2,-.1],[u,d/2,2.9],.08,UMBER);q.post(u,d/2,.12)}bars.quad(q.p(-6,-d/2,.1),q.p(-6,d/2,.1),q.p(-6,d/2,1),q.p(-6,-d/2,1),q.dir(-1,0),[0,0,d,0,d,1,0,1],DARK);
  if(!i){q.B(S.trim,0,d/2,2.95,12,.45,.12,BURG);bars.quad(q.p(-6,d/2,.1),q.p(6,d/2,.1),q.p(6,d/2,1),q.p(-6,d/2,1),q.dir(0,1),[0,0,12,0,12,1,0,1],DARK)}}
 // ---- the pavilion of the little square: four yellow columns under a pale dome
 {const q=thing(130.2,24.2);if(q){const O=C('#d9b13f');for(const u of[-1.2,1.2])for(const v of[-1.2,1.2]){q.B(S.trim,u,v,1.4,.34,2.8,.34,O,false);q.B(S.trim,u,v,2.72,.5,.18,.5,O);q.post(u,v,.25)}q.B(S.trim,0,0,3.05,3.1,.5,3.1,O);const D=[[1.35,3.3],[1.25,3.85],[.85,4.35],[.25,4.65]],p=(k,i)=>[Math.cos(k*Math.PI/4)*D[i][0],Math.sin(k*Math.PI/4)*D[i][0],D[i][1]];for(let i=0;i<3;i++)for(let k=0;k<8;k++)q.Q(S.trim,[p(k,i),p(k+1,i),p(k+1,i+1),p(k,i+1)],[Math.cos((k+.5)*Math.PI/4),Math.sin((k+.5)*Math.PI/4),.3+i*.5],PALE);q.rod(S.met,[0,0,4.6],[0,0,5.6],.04,PALE)}}
 // ---- pale ribbed sheets before the private houses
 for(const[a,b]of[[243.4,255.8],[262.4,296]]){const n=Math.round((b-a)/2.5),d=(b-a)/n;for(let i=0;i<n;i++){const q=thing(a+d*(i+.5),21.6);if(!q)continue;q.B(S.met,0,0,1.12,d+.04,2.4,.05,SHEETS[i*7%3],false);for(let k=0;k<6;k++)q.B(S.met,-d/2+(k+.5)*d/6,-.04,1.12,.09,2.38,.04,SHEETS[i*7%3].map(v=>v*.84),false)}}
 // ---- the blue gate of the workshop between the private houses, a dark board over it
 {const q=thing(259.1,21.6);if(q){for(const[u,c]of[[-1.65,GATE],[1.65,GATE.map(v=>v*.8)]]){q.B(S.met,u,0,1.2,3.2,2.8,.12,c,false);for(let k=-3;k<4;k++)q.B(S.met,u+k*.45,-.07,1.3,.05,2.5,.04,c.map(v=>v*.7),false)}for(const u of[-3.36,3.36])q.B(S.met,u,0,2.1,.16,4.6,.2,DARK,false);q.B(S.met,0,-.02,3.5,6.8,1.7,.3,ROYAL);/* the word for a workshop on the side of the street; what is written there cannot be read on the photographs */letters({q:1,quad:(m,...P)=>{if(P.every(p=>p[2]===P[0][2]&&p[2]>0))q.Q(m,P.map(p=>[-p[0],-.17-p[2],p[1]]),[0,-1],WHITE)}},S.met,'ШЕБЕРХАНА',0,3.3,.66,{align:.5,d:.02});q.B(S.met,0,-.18,3.02,4.6,.06,.03,WHITE)}}
 restaurant(kit,{house,ring,drum,arch,wall});tower(kit);
 // ---- Tole bi 127: the shops of the east end lie behind a row of stone pillars under a pale slab; one stair well has a screen of concrete honeycomb
 {const W=wall(-2850,612,-2888.2,622.3,-2813.2,614.2);if(W){const b=C('#c9b48c');W.B(S.trim,61.5,3.95,1.5,26.5,.95,3,C('#d8ceb6'));for(let u=49.2;u<75;u+=6.1){const q=W.pt(u,0,2.65),g=y(q[0]+X,q[2]+Z)-q[1];W.B(S.trim,u,(3.5+g-.2)/2,2.65,.95,3.7-g,.6,b);(T.posts??=[]).push({x:q[0],z:q[2],r:.5,k:'post'})}
   /* boards with words, each of its own size, on the band over the pillars */
   const board=(n,u,h,o,l,H,col=DARK,part=1)=>{W.B(S.met,u,h,o,l+.1,H+.08,.1,col);const e=o+.06;S.sign.quad(W.pt(u-l/2,h-H/2,e),W.pt(u+l/2,h-H/2,e),W.pt(u+l/2,h+H/2,e),W.pt(u-l/2,h+H/2,e),W.n,word(n,part),[1,1,1])};
   board('АЯҚ КИІМ • ОБУВЬ',52.1,3.45,3.12,5.4,.68,C('#5c3b32'));board('ОПТИКА',58.5,4.5,3.08,2.4,.56,C('#27415a'),.54);board('ГҮЛДЕР • ЦВЕТЫ',64.2,3.9,3.07,5.8,.74,C('#365c40'));board('Дүкен 24/7',71.1,3.6,3.1,2.5,.6,C('#6b5a24'),.52);
   // the shop west of them: a display behind glass in white frames, with a sheet of blue film along its foot
   W.B(S.trim,44,2.02,.1,5.7,2.5,.1,PALE);for(let k=0;k<4;k++){const u=41.35+k*1.325,v=u+1.325,m=k%2?7:0,a=m%4/4,b=1-((m>>2)+1)/3,x0=a+.006+(k>1?.12:0),x1=x0+.118;S.pane.quad(W.pt(u+.04,1.3,.17),W.pt(v-.04,1.3,.17),W.pt(v-.04,3.18,.17),W.pt(u+.04,3.18,.17),W.n,[x0,b+.06,x1,b+.06,x1,b+.3,x0,b+.3],[1,1,1]);W.B(S.met,u+.6625,1.05,.17,1.24,.46,.03,C(['#4d7f9c','#5788a3','#47758f','#5383a0'][k]));if(k)W.B(S.trim,u,2.02,.17,.07,2.4,.07,WHITE)}
   board('КІТАП • КНИГИ',44,3.52,.22,3.7,.48,DARK,.96);
   const u0=26.2,H=1.55,R=.9;W.B(S.met,29,17.4,.5,6.2,2.1,1,C('#6f7d88'));W.B(S.trim,29,10.2,.1,5.8,12.4,.05,C('#6f6a60'));for(let j=0;j<8;j++)for(let i=0;i<6;i++){const u=u0+i*R+(j%2?R/2:0),h=4.4+j*H,P=[[u,h],[u,h+R*.75],[u+R/2,h+H],[u+R,h+R*.75]];if(u+R>32.1)continue;for(let k=0;k<3;k++)rod(S.trim,W.pt(P[k][0],P[k][1],.45),W.pt(P[k+1][0],P[k+1][1],.45),.07,PALE)}}}
 /** the big painting on the east end wall of 127: only its place, size and colours (grey blue over a cream wall, 6349993 of 14 November 2022). The figures of its author are left out, the shapes are our own.
  * A band = colour, places along the wall from its south corner, lower and upper edge in metres; each lies 2 cm before the last */
 if(here(-2813.7,608.5)){const a=[-2813.2,614.2],b=[-2814.2,602.9],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,Y=Math.min(y(...a),y(...b)),n=[-tz,0,tx];
  [['#6f8496',[.3,2.4,4.6,7.2,9.6,11],[3.2,3.1,3.2,3.1,3.2,3.1],[9.2,12.2,15.2,15.3,11.6,10.6]],['#39526b',[1,3,5.2,7.4,9],[13.4,12.6,12.9,13,13.5],[13.7,15.2,15.6,15.2,13.9]],['#4a6178',[6.8,8.2,9.6,10.9],[5.9,6.2,6,6.1],[8.8,10.4,10.6,9.2]],
   ['#a9bac4',[.6,3.2,5.8,8.4,10.8],[6.2,7.6,8,7,6.4],[7.4,9.6,9.4,8.2,7]],['#2f6fa6',[.3,2.5,4.7,6.9,9.1,11],[3.1,3.1,3.1,3.1,3.1,3.1],[4.6,5.6,4.7,5.8,4.9,5.5]],['#7fb2cf',[.3,2.5,4.7,6.9,9.1,11],[4,4.9,4.1,5.1,4.3,4.8],[4.3,5.3,4.4,5.5,4.6,5.2]],
   ['#c9a53a',[6.6,8.2,9.8],[9.7,10.3,10.1],[9.9,11,10.3]],['#c9a53a',[1.2,2.4,3.4],[9.7,10.6,11.1],[9.9,11.3,11.3]]].forEach(([c,u,lo,hi],j)=>{const col=C(c),o=.07+j*.02,p=(e,h)=>[a[0]+tx*e-tz*o-X,Y+h,a[1]+tz*e+tx*o-Z];
    for(let i=0;i+1<u.length;i++)S.trim.quad(p(u[i],lo[i]),p(u[i+1],lo[i+1]),p(u[i+1],hi[i+1]),p(u[i],hi[i]),n,null,col)})}}
/** the restaurant: the roof storey, arched windows in two rows, a balcony over the door, turrets with domes, a glass room on the roof */
function restaurant(kit,{house,ring,drum,arch,wall}){const{S,X,Z,here,bars}=kit;if(!here(...REST))return;const H=house(...REST);if(!H)return;
 ring(H,S.trim,7.7,8.1,.55,PLASTER);ring(H,S.trim,8.1,11.4,.45,BURG,()=>true,true,-1.7);ring(H,S.trim,3.9,4.25,.18,PLASTER);ring(H,S.trim,-1.5,.6,.1,C('#9b8f76'));
 const n=H.V.length;for(let i=0;i<n;i++){const a=H.V[i],b=H.V[(i+1)%n];if(H.N[i][2]<8)continue;const W=wall(...REST,b[0]+X,b[1]+Z,a[0]+X,a[1]+Z);if(!W)continue;const m=Math.floor((W.L-6)/3.1),d=(W.L-6)/m;for(let k=0;k<m;k++){const u=3+(k+.5)*d;arch(W,u,.95,1.5,1.5,NIGHT,PLASTER);arch(W,u,4.95,1.35,1.4,NIGHT,PLASTER);if(k%2){W.B(S.trim,u,9.5,.05,1.5,1.7,1.4,PLASTER);W.G(u-.45,u+.45,8.95,10.05,[.06,.075,.09],.78);W.B(S.trim,u,10.42,.05,1.8,.22,1.7,BURG)}}
  if(H.N[i][1]<-.9){W.B(S.trim,W.L/2,4.2,.75,W.L-5,.22,1.5,PLASTER);const p=(u,h)=>W.pt(u,h,1.45),l=W.L-5;bars.quad(p(2.5,4.3),p(W.L-2.5,4.3),p(W.L-2.5,5.3),p(2.5,5.3),W.n,[0,0,l,0,l,1,0,1],DARK);W.B(S.met,W.L/2,5.3,1.45,l,.06,.06,DARK);for(let u=4.5;u<W.L-3;u+=(W.L-9)/3)W.B(S.trim,u,2,1.2,.45,4.2,.45,PLASTER)}}
 for(const[x,z]of TURRETS){drum(H,x,z,S.trim,2.75,-1.5,2.75,11.6,PLASTER);drum(H,x,z,S.trim,3.15,7.6,3.15,7.95,PLASTER);drum(H,x,z,S.trim,3.25,11.4,3.25,11.75,BURG);drum(H,x,z,S.trim,3.25,11.75,2.7,11.76,BURG);for(const[r0,h0,r1,h1]of[[2.95,11.7,2.85,12.9],[2.85,12.9,2.3,14.1],[2.3,14.1,1.35,14.9],[1.35,14.9,.1,15.3]])drum(H,x,z,S.trim,r0,h0,r1,h1,BURG);
  for(let k=0;k<12;k++){const a=k*Math.PI/6,c=Math.cos(a),s=Math.sin(a);/* only the windows outside of the house */let inn=false;for(let i=0,j=n-1;i<n;j=i++){const p=H.V[i],q=H.V[j],u=x-X+c*3.4,v=z-Z+s*3.4;if((p[1]>v)!==(q[1]>v)&&u<(q[0]-p[0])*(v-p[1])/(q[1]-p[1])+p[0])inn=!inn}for(const h of inn?[9.4]:[1,5,9.4]){const e=.42,p=(g,w)=>[x-X+c*2.8-s*g,H.y(x-X,z-Z,w),z-Z+s*2.8+c*g],m=p(0,h+1.75);S.met.quad(p(e,h),p(-e,h),p(-e,h+1.3),p(e,h+1.3),[c,0,s],null,NIGHT);S.met.quad(p(e,h+1.3),p(-e,h+1.3),m,m,[c,0,s],null,NIGHT)}}}
 // the glass room on the roof
 {const[x,z]=[-3028,722],p=(u,v,h)=>[x-X+u,H.y(x-X,z-Z,h),z-Z+v];for(const[u,v,w,d]of[[0,-7,18,0],[0,7,18,0],[-9,0,0,14],[9,0,0,14]]){const g=w?[0,0,Math.sign(v)]:[Math.sign(u),0,0],k=w?6:5;for(let i=0;i<k;i++){const a=(i-k/2)/k,b=(i+1-k/2)/k,P=(f,h)=>p(u+w*f,v+d*f,h),q=[P(a,11.3),P(b,11.3),P(b,13.7),P(a,13.7)];if((w&&v<0)||(d&&u>0))q.reverse();S.gl.quad(...q,g,PANE,[.12,.15,.17]);kit.rod(S.met,P(a,11.2),P(a,13.8),.06,PALE)}}kit.box(S.met,...p(0,0,13.85),1,0,18.6,.2,14.6,CONCRETE,true)}}
/** the tower: white stone, a field of glass behind ribs, a bay of blue glass, pairs of windows with low railings at the sides, a frame of steel round the roof */
function tower(kit){const K=pen(kit,TOWER);if(!K)return;const{S}=K,fh=4.1,F=K.side(0,TB);
 const field=(E,a,b,n,o,c,ribs)=>{const w=(b-a)/n;for(let i=0;i<n;i++)for(let k=1;k<7;k++){E.G(a+i*w,a+(i+1)*w,.9+k*fh,.9+k*fh+2.9,o,c,false,.3);E.R(S.met,a+i*w,a+(i+1)*w,.9+k*fh+2.9,.9+(k+1)*fh,o,c.map(v=>v*.55))}for(let i=0;i<=n;i++)ribs?E.B(S.trim,a+i*w-.2,a+i*w+.2,4.6,29.9,.6,STONE,false):E.R(S.met,a+i*w-.04,a+i*w+.04,5,29.7,o+.04,DARK)};
 field(F,-13.3,-11.9,1,.1,BLUEG);field(F,-9.8,4.6,9,.1,GLASS,true);
 // the bay stands out of the wall
 F.B(S.trim,7.3,13.1,4.6,29.9,.7,STONE,true);field(F,7.7,12.7,3,.76,BLUEG);
 // the ground floor: dark glass, a canopy of white steel before the entrance
 F.G(-9.8,4.6,.3,4,.08,[.06,.07,.08],false);for(let u=-9.8;u<4.7;u+=2.4)F.B(S.trim,u-.25,u+.25,-1,4.4,.4,STONE,false);F.B(S.trim,-10,4.8,4.3,4.75,3.6,STONE);for(const u of[-9.6,-3.4,-1.8,4.4])F.R(S.trim,u-.2,u+.2,-1,4.4,3.4,STONE);
 for(const i of[1,2,3]){const E=K.side(i,i===2?TB:TA),L=(i===2?TA:TB)-.6;for(const u of i===2?[-9,0,9]:[-11.2,-5.9,-.6,7.9,12.4])for(let k=0;k<7;k++){const h=1.3+k*fh;for(const e of[-1.85,.1])E.G(u+e,u+e+1.75,h,h+2.6,.06,GLASS);if(k){E.B(S.trim,u-2,u+2,h-.25,h-.1,.35,STONE);E.rail(u-1.9,u+1.9,h-.1,.33,STEEL,false,.8)}}
  for(const u of i===2?[-13,13]:[-15.4,3.6,16])for(let k=0;k<7;k++){E.G(u-.65,u+.65,1+k*fh,1+k*fh+3,.08,BLUEG,false,.3);E.R(S.met,u-.65,u+.65,k*fh+4,k*fh+5.1,.08,BLUEG.map(v=>v*.5))}E.B(S.trim,-L-.8,L+.8,29.7,31.1,.4,STONE,false)}
 F.B(S.trim,-TA-.2,TA+.2,29.9,31.1,.9,STONE,false);
 // the frame round the roof
 for(const[i,L,D]of[[0,TA,TB],[1,TB,TA],[2,TA,TB],[3,TB,TA]]){const E=K.side(i,D),n=Math.round(L*2/3.2),x=k=>-L-1+(2*L+2)*k/n;for(const h of[31.9,32.9])E.B(S.trim,-L-1.6,L+1.6,h-.11,h+.11,1.7,STONE,false,true);for(let k=0;k<=n;k++)E.B(S.trim,x(k)-.1,x(k)+.1,30.8,33,1.6,STONE,false)}
 K.box(S.trim,0,-3,9,7,30.6,33.4,STONE)}
