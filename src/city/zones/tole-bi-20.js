// Zone sayran: Tole bi from Turgut Ozal west to Brusilovsky, both sides, 348 m. Outlines, addresses, the crossings: OpenStreetMap (December 2026). Looks from street photographs that were only looked at:
// KartaView drives 7187977 of 1 May 2023, 6349993 of 14 November, 6312857 of 3 November and 6142089 of 22 September 2022, all of them westward along the northern half; roofs and the forecourts from an aerial picture without a date.
// Written by a = metres west of Ozal along the street and c = metres north of the southern half of the road: at(a, c). The street bends, its kerbs are S0, S1 (southern half) and N0, N1 (northern half). Format: README.md here.
// On no picture: the yards and back walls, the mosque behind its portal, the school but for bits between the trees, the walls towards Ozal south of 260. Signs carry general words, no names of firms.
import {HALL,SHOP} from './kit.js';import {C,r2,PALE,WHITE,DARK} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {five,stalin,door,board,bin,streetLamp,walls,shopSigns,showcase,displayWindow,sign,streetObjects,roadSign,arcadeWall,wallText,wallPaint,turned,tramTrack,pipeRail,stoneRail} from './street-kit.js';
const A=[-5868,946],U=[-.98877,.14947],N=[-.14947,-.98877],WEST=261.4,EAST=81.4;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),flat=P=>P.flat();
// ---- the kerbs
const KA=[-20,8,60,120,150,188,220,235,250,280,305,328,345],along=V=>a=>{let i=0;while(i<KA.length-2&&KA[i+1]<a)i++;return V[i]+(V[i+1]-V[i])*(a-KA[i])/(KA[i+1]-KA[i])};
const S0=along([-3.8,-2.4,.2,3,4.35,6.1,7.5,7.6,6.4,4,2,.3,-1.2]),N0=along([10.4,11.9,15.4,18.6,20,21.8,23.1,23.1,22.3,20.6,19.2,18,17]),S1=a=>S0(a)+10.1,N1=a=>N0(a)+10.1;
/** a strip of ground between two lines that follow the kerbs */
const ribbon=(a0,a1,f,g)=>{const M=[a0,...KA.filter(a=>a>a0+1&&a<a1-1),a1];return[...M.map(a=>at(a,f(a))),...M.reverse().map(a=>at(a,g(a)))]};

// ---------------------------------------------------------------- houses
// 260: a house of the light industry, 147 m long; u = metres from its corner at Ozal, v = metres before its front
const E=[.99838,.05697],L260=147.44,D260=18.83,b=(u,v)=>at(13.8+E[0]*u-E[1]*v,-15+E[1]*u+E[0]*v);
const OCHRE='#bd9850',part=(u0,u1,o)=>({ring:flat([b(u0,0),b(u1,0),b(u1,-D260),b(u0,-D260)]),kind:4,lv:4,h:18.3,sd:.3,wall:OCHRE,shape:0,roof:'#5d5650',one:'tole-bi-20 260',...o});
export const build=[part(0,94.4,{k:12}),part(94.4,133,{k:4}),part(133,L260,{k:0,sd:.5,h:16.5,wall:'#a8967e'})];
const plain=(lv,h,wall,o)=>({lv,kind:4,k:8,sd:.5,h,wall,shape:0,roof:'#85837e',...o});
export const houses=[[...at(88,-20),{gone:true}],
 // south, from Turkebayev on: 262 in rose plaster, the low shops on both sides of the market gate, the canteen, the trade house of glass, the glazed corner
 [...at(205,-13),stalin({lv:2,kind:1,h:8.2,wall:'#d3bfba',roof:'#8d9395',plinth:'#8a7a72'})],
 [...at(235,-14),plain(1,4.3,'#cbbfae',{kind:1,k:3,shops:0})],[...at(253,-9),plain(1,4,'#a79f92',{kind:1,k:3})],
 [...at(279,-8),plain(2,7.6,'#d2cbbb',{kind:1,k:4})],[...at(292,-15),plain(2,7.8,'#b9b3a6',{kind:1,k:3})],[...at(311,-17),plain(4,13.2,'#c2bcae',{k:12,sd:.6})],[...at(330.5,-30),{lv:3,kind:1,k:5,sd:.4,h:10.2,wall:'#3d5c60',shape:0,roof:'#6e7173'}],
 [...at(250,-50),plain(3,11,'#bdb5a5',{k:12})],[...at(200,-47),plain(3,10.4,'#c4bcab',{k:12,sd:.2})],[...at(187,-30),plain(1,4.2,'#b4aa9a')],
 [...at(157,-60),plain(3,11.6,'#b9ad99',{k:12,sd:.4})],[...at(30,-68),plain(2,8,'#7f9499',{kind:1,k:3})],
 // north, from Ozal on: the low wing with the cafés, the supermarket behind the parked cars, the long house beside the mosque, the mosque, the white hall, the green snack bar
 [...at(26,60),plain(2,7.6,'#c6c1b8',{kind:1,k:3})],[...at(54,72),plain(1,8.4,'#a3a5a4',{kind:1,k:15,sd:.7})],[...at(88,70),plain(2,9.6,'#cdb88f',{k:7,sd:.3,roof:'#8f8a80'})],[...at(103,72),plain(2,9,'#d2c19c',{kind:9,k:8,sd:.6,roof:'#8f9aa0'})],
 [...at(125,53),plain(1,7.7,'#dcd9d0',{k:4})],[...at(150,58),plain(1,4.6,'#6e3a30',{kind:1,k:3})],[...at(149,74),plain(2,8,'#b9b1a2')],[...at(120,86),plain(2,8,'#c0b7a5',{kind:1,k:3})],
 // the school in its trees, then the row of shops up to Brusilovsky
 [...at(210,77),{lv:3,kind:8,k:1,sd:.3,h:11.4,wall:'#c9cdb9',shape:1,roof:'#4b7fae'}],
 [...at(279,53),plain(1,5,'#dcdad2',{kind:1,k:15,sd:.8})],[...at(294,46),plain(1,6.9,'#d9d9d3',{kind:1,k:15,sd:.8})],[...at(309,47),plain(1,4.7,'#5c5d5c',{kind:1,k:4})],[...at(324,46),plain(1,4.4,'#6a5143',{kind:1,k:8,sd:.4,shape:1,roof:'#93412f'})],
 [...at(322,80),plain(2,7.6,'#c9bfa6',{shape:1,roof:'#8a8d8c'})]];
export const fronts=[[7,0],[19,4],[32,11],[79,2],[99,0],[113,17],[127,39],[140.5,4]].map(([u,k])=>door(b(u,0),k))
 .concat([[196.5,-6.6,2],[213.4,-5.6,17],[230,-5.05,1],[239.5,-4.45,0],[249,-4.4,39],[258.6,-4.4,11],[275.5,-1.7,1],[292,-5.3,11],[303.4,-6.25,17],[316.5,-7.05,0],
  [27.5,46.3,1],[54,59.5,0],[62.5,59.9,0],[125.2,45.1,8],[146,52.3,1],[155.5,52.9,1],[288.3,39.4,39],[297.4,36,0],[309,41.1,8],[323.5,39.6,3]].map(([a,c,k])=>door(at(a,c),k)));

// ---------------------------------------------------------------- the ground
/** the place for the cars before the supermarket, round the drive of the map */
export const wide=[ring([38,36],[81.4,37.6],[81.4,56.6],[38,54.8])];
const DUST=[126,117,102,245];
export const inlay=[
 // the median: dust and the rails of the old tram, no ditch and no tree on any picture
 [12,ribbon(4,152.6,a=>S1(a)-.8,a=>N0(a)+.8),DUST,true],[12,ribbon(181,326.6,a=>S1(a)-.8,a=>N0(a)+.8),DUST,true],
 // south: paving from the kerb to the houses
 [2,[...ribbon(12.6,157,a=>S0(a)-6.6,a=>S0(a)+.8)],null,true],[2,[b(.2,-.6),b(L260-.2,-.6),at(161,S0(158)-5),at(120,S0(120)-6),at(60,S0(60)-6),at(13.4,S0(13)-6)],null,true],
 [2,[at(187,-7.4),at(226,-6),at(326,-9),at(326,-15),at(337.4,-14.4),at(337.4,-5),...ribbon(187,326,a=>S0(a)+.8,a=>S0(a)+.8).slice(0,10).reverse()],null,true],
 // north: straight behind the kerb, no ditch
 [2,ribbon(12.6,153,a=>N1(a)-.8,a=>N1(a)+7.7),null,true],[2,ribbon(187,328.6,a=>N1(a)-.8,a=>N1(a)+5.4),null,true],
 [2,ring([16.5,29],[92,33],[92,49],[83.5,48.4],[83.5,60.6],[33.8,58.2],[33.8,47],[20.4,46.2],[16.5,46]),null,true],
 [2,ring([91.8,33],[162,35.6],[162,53.4],[140.6,52.4],[136,46],[113.6,45],[109.6,50],[107,62.4],[91.6,69.4]),null,true],
 [2,ring([259,34.6],[336.4,32],[336.4,44],[332,44],[332,39.6],[315.4,39.4],[303.8,41.2],[303.4,36.6],[291,35.9],[291,39.8],[285.4,39.6],[285.2,48.8],[262,47.4],[259,40]),null,true],
 // soil round the trees at the kerb
 [0,ribbon(15.6,29,a=>N1(a)+.1,a=>N1(a)+3.2)],[0,ribbon(91.6,101,a=>N1(a)+.1,a=>N1(a)+1.9)],[0,ribbon(143.6,151.6,a=>N1(a)+.1,a=>N1(a)+2.6)],[0,ribbon(143.4,155.6,a=>S0(a)-3,a=>S0(a)-.2)],[0,ribbon(17,29,a=>S0(a)-3.4,a=>S0(a)-.8)],
 // the row of trees behind the wall of the school stands on soil, the pitch lies behind it
 [0,ring([188,40.8],[235,41.6],[235,53],[188,52.4]),null,true]];
export const clear=[[...ribbon(9.6,338.6,a=>S0(a)-9,a=>N1(a)+7)],ring([13,40],[92,40],[92,57.6],[13,57.6]),ring([140,38],[163.6,38],[163.6,67.4],[140,67.4]),ring([284,33],[338,31],[338,46],[314,50],[284,44]),ring([92,38],[139,38],[139,45],[109,58],[92,50]),ring([222,-32],[272,-32],[272,0],[222,0])];

// ---------------------------------------------------------------- what stands on it
const kerbN=o=>a=>N1(a)+o,kerbS=o=>a=>S0(a)+o,T=(f,...L)=>L.map(([a,d,...o])=>[...at(a,f(a)+d),...o]);
export const trees=[
 // before the parked cars at Ozal: elms, two lean over the road in the photographs
 ...T(N1,[18.4,1.7,10.5,'elm'],[22.7,2.3,8.2,'elm'],[26.4,1.5,11.6,'street'],[33.4,3.9,9.4,'elm'],[36,2.4,10.8,'street'],[43.8,3.2,8.6,'elm']),
 // five trunks in one clump beside the board
 ...T(N1,[93.1,.9,10.4,'elm'],[95.4,1.1,12.6,'street'],[97.2,.8,11.2,'elm'],[99.3,1.3,9.6,'elm']),
 ...T(N1,[145.6,1.3,3.4,2],[148.4,1.5,8.4,'birch'],[150.4,1.6,11.4,'elm']),
 // behind the wall of the school
 ...[[190.4,46.6,10.5,'elm'],[195.7,44.2,8.4,'birch'],[199.2,49.4,13.5,'street'],[204.8,44.8,9.6,'elm'],[207.6,50.8,12.2,'elm'],[213.9,45.1,11.4,'oak'],[219.7,48.9,14.2,'street'],[223.1,44.6,8.8,'elm'],[229.8,47.2,12.8,'elm'],[236.4,45.3,10.2,'elm'],[240.1,50.2,13.8,'street'],[246.8,45.9,9.2,'birch'],[252.7,48.8,12.4,'elm'],[256.4,44.6,8,'elm'],[308.6,56.8,14.6,'elm'],[340.8,52,11,'elm']].map(([a,c,...o])=>[...at(a,c),...o]),
 // south: few
 ...T(S0,[18.2,-2.2,10.8,'elm'],[22.9,-1.9,9.2,'elm'],[27.6,-2.4,11.4,'elm'],[110.5,-3.9,6.8,'birch'],[146.4,-1.6,8.6,'birch'],[150.9,-2.1,9.8,'elm'],[154.2,-1.8,5.6,'birch']),
 [...at(217.8,-2.9),5.8,2],[...at(266.4,-8.6),8.4,'elm'],[...at(267,-15.4),9.6,'birch']];
/** poles in the dust between the halves; those with two arms carry the lamps, the others only the cables */
const POLES=[[57.5,1],[78.2,1],[99.4,1],[121.3,1],[142,1],[229,0],[252.4,0],[275.2,1],[303.4,1],[319.8,0]],pole=a=>at(a,N0(a)-1.6);
export const lamps=POLES.filter(p=>p[1]).flatMap(([a])=>[1.42,1.42+Math.PI].map(k=>streetLamp(pole(a),k))).concat([streetLamp(at(259.4,1.3),-1.72,0)]);
export const boards=[board(at(15.2,27.9),WEST,3,1),board(at(89.6,N1(89.6)+2.6),WEST,1,1),board(at(189.6,N1(189.6)+6.3),WEST,6,1)];
export const masts=[[...at(152.4,N1(152.4)+3.2),WEST,11.6],[...at(188.4,S0(188.4)-.9),EAST,9]];
export const things=[bin(at(103.6,36.6),WEST),bin(at(166.8,-9.6),EAST),bin(at(224.4,-3.6),EAST),bin(at(288.8,36.9),WEST),[...at(159.4,38.2),WEST,'cabinet'],[...at(140.6,-7.2),EAST,'cabinet_wide'],[...at(37.2,57.2),WEST,'rack']];
// ways in along 260, as openings of the low wall of purple stone
const PARAPET=[[1,5.4],[9,17.2],[21,30.2],[34,42.6],[51,59],[67.6,77],[81.4,97],[101.4,111],[115.2,125.2],[129,138.4]];
const BARS=[[101.6,117],[118.8,138.6]],WALL_A=[187.4,257.6],wallC=a=>N1(a)+8.5;
export const fences=[...PARAPET.map(([p,q])=>({kind:5,h:.8,P:[b(p,3.4),b(q,3.4)]})),...BARS.map(([p,q])=>({kind:5,h:1.9,P:ring([p,38.4],[q,38.8])})),
 {kind:1,h:1.9,P:[187.4,204,220,235,250,257.6].map(a=>at(a,wallC(a)))},{kind:0,h:1.7,P:ring([187.4,40.4],[188,53],[188.6,69])}];
const car=(a,c,turn=0)=>{const t=turn*Math.PI/180;return[...at(a,c),r2([N[0]*Math.cos(t)+U[0]*Math.sin(t)])[0],r2([N[1]*Math.cos(t)+U[1]*Math.sin(t)])[0]]};
export const cars=[...[41.2,44.1,47.3,53,55.8,62.2,65.1,68.4,74.3].map((a,i)=>car(a,39.6+a*.02,i%4===2?183:3)),...[42.6,48.8,51.7,57.4,60.4,67.2,70.1,73].map((a,i)=>car(a,52.2,i%3?182:-1)),
 ...[227.6,230.5,233.6,251.8,254.8].map((a,i)=>car(a,-.9,i%2?178:2)),car(272.6,3-5.6,88)];
const paint=(p,q,w=.15,kind=0,v)=>{const s=at(...p),e=at(...q),l=Math.hypot(e[0]-s[0],e[1]-s[1]);return[+((s[0]+e[0])/2).toFixed(2),+((s[1]+e[1])/2).toFixed(2),(e[0]-s[0])/l,(e[1]-s[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
/** the letter of the bus lane, seen by those who ride west (g = -1) or east */
const letter=(a,c,g)=>[paint([a,c],[a+3.4*g,c-.6],.22),paint([a,c],[a+3.4*g,c+.6],.22),paint([a+2.3*g,c-.4],[a+2.3*g,c+.4],.3)];
const patch=(a,c,l,w,v)=>[paint([a-l/2,c],[a+l/2,c],w,2,v),...[-1,1].map(s=>paint([a-l/2,c+s*w/2],[a+l/2,c+s*w/2],.05,2,.8)),...[-1,1].map(s=>paint([a+s*l/2,c-w/2],[a+s*l/2,c+w/2],.06,2,.75))];
const crack=P=>P.slice(1).map((p,i)=>paint(P[i],p,.045,2,.7));
export const marks=[...[[26,17.6,1.6,1.1,.6],[39,14.8,5.2,1.3,.36],[70,22.3,2.6,2.2,.32],[96,20.2,7.4,.9,.42],[133,27.1,3.2,1.8,.34],[214,29.6,6.6,1.2,.4],[241,25.9,2.4,2.4,.3],[268,29.4,4.6,1.4,.38],[298,24.6,3.4,1.9,.33],[52,3.2,4.4,1.2,.35],[104,9.4,2.8,2.1,.32],[206,10.4,5.8,1,.4],[247,13.6,3,2,.33],[291,6.2,6.2,.9,.4]].flatMap(p=>patch(...p)),
 ...[[[47,23.6],[47.6,20.4],[47,17.2],[47.9,14.8]],[[112,21.4],[116,21.9],[120.4,21.3],[125,22.1]],[[224,32.2],[224.7,28.8],[224.1,25.4]],[[283,27.7],[287.6,27.2],[292,27.9]],[[84,2.4],[84.6,5.8],[84.1,9.6]],[[236,9.4],[240.4,9.9],[245,9.2]]].flatMap(crack),
 ...[29,64,126,218,264].flatMap(a=>letter(a,N1(a)-1.7,-1)),...[36,98,212,286].flatMap(a=>letter(a,S0(a)+1.7,1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],In=u=>b(u,-6);
/** walls that carry something, from left to right as seen from the street */
const WALL={m1:[...In(40),...b(0,0),...b(94.4,0)],m3:[...In(110),...b(94.4,0),...b(133,0)],m4:[...In(140),...b(133,0),...b(L260,0)],e260:[...In(40),...b(0,-D260),...b(0,0)],w260:[...In(140),...b(L260,0),...b(L260,-D260)],
 h262:onWall([205,-13],[189.5,-6.9],[221.8,-5.2]),e262:onWall([205,-13],[190.2,-20.9],[189.5,-6.9]),w262:onWall([205,-13],[221.8,-5.2],[222.6,-19.1]),h262a:onWall([235,-14],[226.2,-5.3],[243.4,-4.2]),h262b:onWall([253,-9],[244.8,-4.4],[262.5,-4.4]),
 h264a:onWall([279,-8],[270.1,-1.4],[286.9,-2.3]),e264a:onWall([279,-8],[272,-14.4],[270.1,-1.4]),h264:onWall([292,-15],[287.4,-5],[295.2,-5.5]),
 h266:onWall([311,-17],[297.1,-5.9],[323.7,-7.5]),e266:onWall([311,-17],[298.7,-29.1],[297.1,-5.9]),w266:onWall([311,-17],[323.7,-7.5],[324.9,-29.2]),h266d:onWall([330.5,-30],[325.4,-14.6],[336,-13.6]),r2641:onWall([282,-27],[275.3,-37.3],[274.6,-20.2]),
 h227:onWall([26,60],[34.6,46.7],[21,45.9]),h229:onWall([54,72],[74.7,60.5],[33.8,58.5]),h47:onWall([88,70],[91.9,48.4],[86.3,48]),e47:onWall([88,70],[86.3,48],[83,99.5]),hall:onWall([125,53],[135.8,45.6],[114,44.6]),snack:onWall([150,58],[160.4,53.2],[141.5,52]),esnack:onWall([150,58],[141.5,52],[140.7,63.6]),
 keys:onWall([279,53],[284.9,48.7],[274.1,48.4]),ekeys:onWall([279,53],[274.1,48.4],[273.7,57.9]),h243b:onWall([294,46],[303.6,36.3],[291.1,35.6]),i243b:onWall([294,46],[290.9,39.5],[286,39.2]),e243b:onWall([294,46],[286,39.2],[285.1,55.4]),h243:onWall([309,47],[315.1,41.5],[304.3,40.8]),h245:onWall([324,46],[331.8,40.1],[316.8,39.1]),
 school:onWall([285,70],[295.7,66.5],[259.3,65.3])};
const o=C(OCHRE),MAROON=C('#6a2733'),WINE=[.17,.03,.035],RED=[.4,.03,.025],GREEN=[.03,.2,.07],BLUE=C('#1f5fa0'),TEAL=C('#2c86a4'),YELLOW=[.55,.36,.03],STONE=C('#74565a'),CREAM=C('#d3c096'),LILAC=[.5,.44,.55],BLACK=[.03,.03,.034],GREY=C('#8b8a86');
export function draw(kit){
 const{S,X,Z,here,y,rod,wire}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),onb=(u,v)=>{const[a,c]=[13.8+E[0]*u-E[1]*v,-15+E[1]*u+E[0]*v];return place(a,c,3.27)};
 const cooler=(W,u,h)=>{W.B(S.met,u,h,.24,.8,.56,.34,[.58,.58,.55]);W.B(S.met,u-.12,h,.42,.42,.42,.02,[.16,.16,.16])};
 const pipe=(W,u,h)=>W.B(S.met,u,h/2-.2,.09,.11,h,.11,[.36,.36,.35]);
 // ---- 260: ochre and maroon, a cream parapet with a band of ornament
 const parapet=(W,l,r)=>{const m=(l+r)/2,w=r-l;W.B(S.trim,m,17.35,.05,w,1.9,.1,CREAM);W.B(S.trim,m,16.9,.11,w,.36,.05,[.2,.13,.17]);W.B(S.met,m,18.36,.14,w+.1,.16,.42,[.05,.045,.045]);for(let u=l+.5;u<r-.4;u+=.98)W.B(S.trim,u,16.9,.14,.5,.18,.02,[.46,.36,.32])};
 const rows=[[1.6,3.36],[5.92,7.68],[10.25,12.01],[14.57,16.33]];/* the ribbons of windows of this facade style */
 {const W=wall('m1');if(W){const n=Math.floor(W.L/6.05),d=W.L/n,free=[[0,W.L,4.6,rows[1][0]],[0,W.L,rows[1][1],rows[2][0]],[0,W.L,rows[2][1],rows[3][0]]];
  for(let i=0;i<=n;i++){const u=Math.min(W.L-.42,Math.max(.42,i*d)),w=i===0||i===n?.84:.95;for(const[p,q]of rows.slice(1)){W.B(S.trim,u,(p+q)/2,.02,w,q-p+.04,.04,o);free.push([u-w/2,u+w/2,p,q])}if(i%3===1)cooler(W,u+1.1,rows[1+i%2][0]-.42);if(i%5===2)cooler(W,u-1.2,rows[3][0]-.4)}
  wallPaint(kit,W,[[MAROON,[[0,4.6],[0,12.4],[9.5,4.6]]],[MAROON,[[41,4.6],[56.4,15],[70.5,4.6]]],[MAROON,[[83.4,14.9],[94.4,13.4],[94.4,6]]]],free);parapet(W,0,82.6);
  // the staircase stands a metre higher and has a ribbon of glass blocks under its roof
  W.B(S.trim,88.5,17.95,-4.9,11.7,3.3,10.1,o);W.B(S.trim,88.5,19.66,-4.9,12.1,.16,10.5,[.07,.065,.06]);W.B(S.met,88.5,18.1,.17,10.6,.75,.06,[.16,.2,.23]);for(let u=83.6;u<94;u+=.9)W.B(S.trim,u,18.1,.2,.06,.75,.05,[.3,.32,.32]);
  // the shops under a dark band; every tenant has a board of his own
  W.B(S.trim,W.L/2,4.05,.06,W.L,1.05,.12,C('#5b3a35'));W.B(S.trim,W.L/2,-.2,.05,W.L,1.6,.1,STONE.map(v=>v*.8));
  for(const[u,w,t]of[[3.4,3,'clothes'],[11.4,4,'showcase'],[15.4,2.6,'food'],[23.4,4,'pharmacy'],[28,3,'books'],[36.6,4.4,'office'],[74.4,4,'clothes'],[84.6,5,'showcase'],[91,4.4,'salon']])displayWindow(kit,W,u,w,{trade:t,top:3.2});
  sign(kit,W,9,5,4.1,{text:'АЯҚ КИІМ • ОБУВЬ',color:WINE,height:.85});sign(kit,W,21.6,5,4.1,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.85});sign(kit,W,33.6,4.6,4.1,{text:'КИІМ • ОДЕЖДА',color:YELLOW,height:.85});sign(kit,W,76.6,5,4.1,{text:'Ателье',color:RED,height:.85});sign(kit,W,86.8,5.4,4.1,{text:'АЛТЫН • ЗОЛОТО',color:BLUE,height:.85});
  wallText(kit,W,'САУДА ОРТАЛЫҒЫ',26,13.25,.9,[.4,.05,.04],{offset:.06});
  // the way in: a gallery on red posts, two stairs, a broad board that swells in the middle under half a sun
  const l=40.6,r=69.8,m=(l+r)/2,F=4.3,IRON=[.03,.03,.034];W.B(S.trim,m,F-.12,2.2,r-l,.24,4.3,GREY);W.B(S.trim,m,8.72,2.4,r-l+.6,.22,4.9,C('#59333a'));W.B(S.met,m,8.14,4.72,r-l+.6,1.1,.14,C('#6b2f3d'));for(const u of[l-.2,r+.2])W.B(S.met,u,8.14,2.4,.12,1.1,4.6,C('#6b2f3d'));
  W.B(S.met,m,8.2,4.95,5.4,1.3,.5,RED);W.B(S.met,m,8.2,5.24,3.6,1.3,.14,RED.map(v=>v*1.15));wallText(kit,W,'САУДА ОРТАЛЫҒЫ',m-8.6,8.14,.72,LILAC,{offset:4.8});wallText(kit,W,'ТОРГОВЫЙ ЦЕНТР',m+8.6,8.14,.72,LILAC,{offset:4.8});
  for(let k=0;k<9;k++){const t=.12+k*(Math.PI-.24)/8,p=(q,s)=>W.at(m+Math.cos(t+s*.13)*q,8.86+Math.sin(t+s*.13)*q,5);S.met.quad(p(.95,-1),p(1.75,-1),p(1.75,1),p(.95,1),[W.nx,0,W.nz],null,k%2?[.6,.36,.05]:[.62,.56,.44]);S.met.quad(p(.95,1),p(1.75,1),p(1.75,-1),p(.95,-1),[-W.nx,0,-W.nz],null,[.3,.24,.16])}
  for(const u of[l+.3,47.4,m-2.7,m+2.7,63,r-.3])for(const v of[4.35]){W.B(S.met,u,3.6,v,.34,8.9,.34,MAROON);W.B(S.met,u,5.5,v,.37,1,.37,YELLOW);const p=W.at(u,0,v);(kit.T.posts??=[]).push({x:p[0],z:p[2],r:.24,k:'post'})}
  for(const h of[F+.55,F+1.05])for(const[p,q]of[[l,45.6],[m-3.4,m+3.4],[64.8,r]])rod(S.met,W.at(p,h,4.25),W.at(q,h,4.25),.03,IRON);for(let u=l;u<r;u+=.42)if(u<45.6||Math.abs(u-m)<3.4||u>64.8)rod(S.met,W.at(u,F,4.25),W.at(u,F+1.05,4.25),.013,IRON);
  for(const[from,to,c]of[[59.4,66.8,C('#2a6ea6')],[51,43.6,C('#7a2c30')]]){const n=14,d=(from-to)/n,s=Math.sign(from-to);for(let k=0;k<n;k++)W.B(S.met,to+(k+.5)*d,(k+.6)*F/n,3.35,Math.abs(d)+.05,.07,1.35,c);
   for(const v of[2.68,4.02]){const a=W.at(to,.1,v),e=W.at(from,F-.05,v);rod(S.met,a,e,.07,c);rod(S.met,W.at(to,1.1,v),W.at(from,F+1,v),.03,IRON);for(let k=0;k<=5;k++){const t=k/5,u=to+(from-to)*t;rod(S.met,W.at(u,F*t,v),W.at(u,F*t+1.02,v),.018,IRON)}}void s}
  showcase(kit,W,44.4,5,{bottom:F+.15,top:F+2.9});showcase(kit,W,m,6,{bottom:F+.1,top:F+3});showcase(kit,W,66,5,{bottom:F+.15,top:F+2.9});
  for(const[u,w,t]of[[45,6,'clothes'],[m,5,'showcase'],[65,6,'bank']])displayWindow(kit,W,u,w,{trade:t,top:3.3});for(const[u,c]of[[45,GREEN],[65,WINE]])W.B(S.met,u,3.75,.3,5.6,.6,.2,c);
  for(const u of[.2,40.2,82.8])pipe(W,u,17.8)}}
 {const W=wall('m3');if(W){/* a blank wall, one row of windows over the shops, small squares of relief that climb in a slant */
  wallPaint(kit,W,[[MAROON,[[0,5.4],[0,16.4],[16.4,16.4]]],[MAROON,[[29,16.4],[38.6,16.4],[38.6,8]]]],[[0,W.L,8.1,16.4],[0,1.2,5.2,8.1],[W.L-1.1,W.L,5.2,8.1]]);parapet(W,0,W.L);
  for(let i=0;i<9;i++){const u=3.6+i*4.05;if(i===0)continue;W.B(S.trim,u,6.7,.03,3.1,1.9,.06,[.55,.55,.52]);W.B(S.gl,u,6.7,.05,2.96,1.76,.06,[.1,.14,.19]);for(const e of[-.5,.5])W.B(S.trim,u+e,6.7,.12,.07,1.8,.04,[.55,.55,.52]);W.B(S.trim,u,7.2,.12,3,.06,.04,[.55,.55,.52]);if(i%3===1)cooler(W,u+1.95,5.6)}
  for(const[u,h]of[[14.8,13.6],[15.9,12.7],[17,11.8],[18.1,10.9],[21.4,13.2],[22.5,12.2],[23.6,11.2],[19.6,9.6],[26.4,11.6],[27.5,10.6]])for(const[e,g]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])W.B(S.trim,u+e,h+g,.04,.32,.32,.08,[.2,.09,.06]);
  wallText(kit,W,'САУДА ОРТАЛЫҒЫ',24.6,8.9,.42,WHITE,{offset:.14});W.B(S.met,24.6,8.9,.08,6.6,.72,.08,[.05,.08,.13]);for(const h of[8.5,8.35])rod(S.met,W.at(1,h,.2),W.at(37,h-.25,.2),.018,BLACK);
  W.B(S.trim,W.L/2,4.05,.06,W.L,1.05,.12,C('#5b3a35'));W.B(S.trim,W.L/2,-.2,.05,W.L,1.6,.1,STONE.map(v=>v*.8));for(const[u,w,t]of[[9,4.4,'food'],[13.6,3,'cafe'],[23.4,4.6,'clinic'],[28.4,3,'office'],[36,3.4,'pharmacy']])displayWindow(kit,W,u,w,{trade:t,top:3.2});
  shopSigns(kit,wall,[['m3',1.6,8,3.75,1.4,C('#a06a3c')]]);sign(kit,W,12,5.4,4.1,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:RED,height:.85});sign(kit,W,20,5,4.1,{text:'СТОМАТОЛОГИЯ',color:TEAL,height:.85});sign(kit,W,32,5,4.1,{text:'Сувениры',color:C('#7a2a78'),height:.85});W.B(S.met,37,4.1,.18,2.6,.85,.24,GREEN);pipe(W,38.3,17.8)}}
 {const W=wall('m4');if(W){W.B(S.trim,W.L/2,16.3,.1,W.L+.1,.36,.3,C('#6b5f51'));W.B(S.trim,W.L/2,-.2,.05,W.L,1.6,.1,STONE.map(v=>v*.8));W.B(S.met,W.L/2,3.95,.2,W.L-1,.85,.3,C('#4f9a3a'));sign(kit,W,W.L/2,5.4,3.95,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.8,offset:.42,depth:.05});for(const u of[3,11.8])displayWindow(kit,W,u,3,{trade:'pharmacy',top:3.2});W.B(S.met,11.4,8.9,.12,2.9,.95,.1,[.07,.09,.13]);wallText(kit,W,'ОПТИКА',11.4,8.9,.42,WHITE,{offset:.18});cooler(W,5.4,9.4);cooler(W,9,13.2)}}
 {const W=wall('e260');if(W){const free=[[0,W.L,4.6,rows[1][0]],[0,W.L,rows[1][1],rows[2][0]],[0,W.L,rows[2][1],rows[3][0]]];for(const u of[.45,6.4,12.4,18.4])for(const[p,q]of rows.slice(1)){W.B(S.trim,u,(p+q)/2,.02,.9,q-p+.04,.04,o);free.push([u-.45,u+.45,p,q])}
  wallPaint(kit,W,[[MAROON,[[18.83,4.6],[18.83,12.4],[7,4.6]]]],free);parapet(W,0,W.L);W.B(S.trim,W.L/2,4.05,.06,W.L,1.05,.12,C('#5b3a35'));for(const[u,t]of[[3,'food'],[9,'clothes'],[15.4,'bank']])displayWindow(kit,W,u,4.2,{trade:t,top:3.2});sign(kit,W,9,5,4.1,{text:'Телефоны • Ремонт',color:YELLOW,height:.85});sign(kit,W,15.4,4.6,4.1,{text:'БАНК',color:RED,height:.85})}
  const Q=wall('w260');if(Q){Q.B(S.trim,Q.L/2,16.3,.1,Q.L+.1,.36,.3,C('#6b5f51'));Q.B(S.met,4,3.95,.2,7,.85,.3,C('#4f9a3a'));for(const[u,t]of[[4,'pharmacy'],[11,'cafe']])displayWindow(kit,Q,u,4,{trade:t,top:3.2})}}
 // the low wall of purple stone before the shops
 PARAPET.forEach(([p,q],i)=>{const n=Math.ceil((q-p)/3);for(let k=0;k<n;k++){const l=(q-p)/n,w=onb(p+l*(k+.5),3.4);if(!w)continue;w.B(S.trim,0,0,.22,l,1,.36,STONE.map(v=>v*(.84+((i+k*3)%4)*.07)),false);for(let e=0;e<5;e++)w.B(S.trim,-l/2+l*(e+.5)/5,.19,.2+(e*3+k)%3*.17,l/5-.1,.2+(e+k)%2*.08,.04,STONE.map(v=>v*(.7+((e*5+k+i)%4)*.16)));w.B(S.trim,0,0,.75,l,.08,.44,STONE.map(v=>v*1.2))}});
 // ---- 262: rusticated corners, a red band with the boards of the shops, a white cornice
 for(const n of['h262','e262','w262']){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,7.95,.18,W.L+.4,.3,.4,PALE);W.B(S.trim,W.L/2,4.62,.06,W.L,.16,.14,PALE);for(const e of[.4,W.L-.4])for(let k=0;k<13;k++)W.B(S.trim,e<1?(k%2?.32:.42):W.L-(k%2?.32:.42),.5+k*.56,.04,k%2?.64:.84,.48,.1,C('#dfd2cc'));
  if(n!=='w262')W.B(S.met,W.L/2,4,.2,W.L-1.8,.84,.26,RED);W.B(S.trim,W.L/2,-.2,.05,W.L,1.3,.12,C('#81726c'))}
 {const W=wall('h262');if(W){sign(kit,W,6,5,4,{text:'БАНК',color:RED,height:.8,offset:.36,depth:.05});sign(kit,W,16,5.4,4,{text:'СТОМАТОЛОГИЯ',color:RED,height:.8,offset:.36,depth:.05});sign(kit,W,28,4.4,4,{text:'АЛТЫН • ЗОЛОТО',color:[.09,.08,.02],height:.8,offset:.36,depth:.05});for(const[u,w,t]of[[3.6,3,'bank'],[10.6,3.4,'bank'],[14.6,3,'office'],[20.2,3,'salon'],[27.6,3.4,'showcase']])displayWindow(kit,W,u,w,{trade:t,top:3.1});cooler(W,9.4,5.2);cooler(W,22.4,5.3);pipe(W,31.4,7.8)}
  const Q=wall('e262');if(Q){sign(kit,Q,Q.L/2,5,4,{text:'БАНКОМАТ 24',color:RED,height:.8,offset:.36,depth:.05});displayWindow(kit,Q,4,3.2,{trade:'bank',top:3.1});displayWindow(kit,Q,10,3.2,{trade:'office',top:3.1})}}
 // ---- the low shops, each with its board, and the gate of the market between them
 {const W=wall('h262a');if(W){shopSigns(kit,wall,[['h262a',.3,17,3.55,0,YELLOW,C('#c9c3b6'),C('#c9c3b6')]]);sign(kit,W,3.1,4.6,3.55,{text:'АЛТЫН • ЗОЛОТО',color:YELLOW,height:.86,offset:.34,depth:.05});sign(kit,W,8.7,4.8,3.55,{text:'ДОНЕР',color:RED,height:.6,offset:.34,depth:.05});sign(kit,W,14.2,4.6,3.55,{text:'НАУБАЙХАНА • ПЕКАРНЯ',color:WINE,height:.6,offset:.34,depth:.05});W.B(S.trim,W.L/2,4.3,.2,W.L,.2,.6,C('#ddd4c6'))}
  const Q=wall('h262b');if(Q){shopSigns(kit,wall,[['h262b',5.6,17.4,3.3,1.5,C('#8c8a80'),C('#c2a23a'),C('#8c8a80')]]);sign(kit,Q,8,4.6,3.95,{text:'Кеңсе тауарлары',color:YELLOW,height:.7,offset:.3});sign(kit,Q,14.4,4.8,3.95,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:C('#b5b13a'),height:.7,offset:.3})}
  const q=place(244.6,-3.5);if(q){const top=u=>Math.abs(u)<2.7?4.05+1.15*Math.sqrt(1-(u/2.72)**2):3.95,sand=C('#cdb9a0');arcadeWall(q,-4.4,4.4,0,.9,top,[[0,0,2.05,1.35],[-3.45,.7,2.2,.55],[3.45,.7,2.2,.55]],sand);
   for(const u of[-4.2,-2.7,2.7,4.2])q.B(S.trim,u,.5,1.95,.34,3.9,.16,sand.map(v=>v*1.16));for(const u of[-3.45,3.45])q.B(S.trim,u,.5,3.86,1.8,.16,.22,sand.map(v=>v*1.2));q.B(S.met,0,-.3,1.7,2.7,3.4,.08,[.13,.14,.15]);for(let h=.2;h<3.3;h+=.28)q.B(S.met,0,-.24,h,2.7,.05,.04,[.2,.21,.22]);
   letters3(q,'БАЗАР',0,.5,4.08,.62,RED);for(const u of[-4.2,-1.8,1.8,4.2])q.post(u,0,.35)}}
 // ---- 264A: white planks on the side, a canopy along the front, a red and yellow board; 264 beside it
 {const W=wall('h264a');if(W){W.B(S.trim,W.L/2,3.9,.9,W.L+.2,.7,1.8,C('#c9c5bb'));for(let u=.4;u<W.L;u+=1.5)W.B(S.trim,u,3.9,1.82,.05,.7,.04,[.3,.29,.27]);W.B(S.trim,W.L/2,7.3,.3,W.L+.1,.9,.6,C('#d6d1c6'));W.B(S.trim,W.L/2,5.75,.03,W.L-1.4,1.9,.06,[.4,.4,.38]);showcase(kit,W,W.L/2,W.L-1.7,{bottom:4.9,top:6.6,depth:.1});for(let u=1.6;u<W.L-1;u+=1.7)W.B(S.trim,u,5.75,.14,.09,1.8,.05,[.42,.42,.4]);
   for(const[u,w,t]of[[2.4,3,'cafe'],[9,4,'food'],[13.8,3.6,'bakery']])displayWindow(kit,W,u,w,{trade:t});sign(kit,W,W.L/2,5,3.9,{text:'Дастарқан',color:RED,height:.62,offset:1.84,depth:.05});rod(S.met,W.at(.3,0,1.7),W.at(.3,3.6,1.7),.06,[.3,.3,.3]);rod(S.met,W.at(W.L-.3,0,1.7),W.at(W.L-.3,3.6,1.7),.06,[.3,.3,.3])}
  const Q=wall('e264a');if(Q){for(let h=.8;h<7.2;h+=.32)Q.B(S.trim,Q.L/2,h,.03,Q.L-.05,.28,.06,C('#d8d2c2').map(v=>v*(.94+.05*(Math.round(h*3)%3))));W3(Q);sign(kit,Q,Q.L*.62,4,5.3,{text:'Дастарқан',color:RED,height:1.05});Q.B(S.met,Q.L*.62,4.62,.14,4.6,.16,.14,YELLOW);Q.B(S.met,Q.L*.62,5.98,.14,4.6,.16,.14,YELLOW)}
  const R=wall('h264');if(R){R.B(S.trim,R.L/2,7.4,.12,R.L+.1,.7,.24,C('#cfcabf'));shopSigns(kit,wall,[['h264',.4,R.L-.4,3.5,1.6,C('#3a5f86')]])}}
 function W3(Q){Q.B(S.trim,2.6,6.2,.08,1.1,.75,.06,[.16,.17,.18])}
 // ---- 266: a front of blue glass under a broad band, a banner over the doors
 {const W=wall('h266');if(W){curtain(kit,W,W.L/2,8.3,W.L-.5,9,14,3,C('#1d6a7c'),C('#1f4a6e'));W.B(S.met,W.L/2,13.55,.55,W.L+1.2,1.75,1.1,TEAL);W.B(S.met,W.L/2,14.5,.55,W.L+1.5,.14,1.3,[.5,.52,.52]);wallText(kit,W,'САУДА ҮЙІ',5.6,13.55,.82,WHITE,{offset:1.12});wallText(kit,W,'ТОРГОВЫЙ ДОМ',20.8,13.55,.82,WHITE,{offset:1.12});
   for(let k=0;k<8;k++){const t=k*Math.PI/8,e=t+Math.PI/8,m=W.L/2-.6,p=(a,r,z)=>W.at(m+Math.cos(a)*r,12.9+Math.sin(a)*r*1.35,z);S.met.quad(p(t,0,1.3),p(t,1.75,1.3),p(e,1.75,1.3),p(e,0,1.3),[W.nx,0,W.nz],null,C('#9fc3cf'));S.met.quad(p(e,0,1),p(e,1.75,1),p(t,1.75,1),p(t,0,1),[-W.nx,0,-W.nz],null,C('#7d9aa3'));S.met.quad(p(t,0,1.32),p(t,1.2,1.32),p(e,1.2,1.32),p(e,0,1.32),[W.nx,0,W.nz],null,C('#2a6c96'))}
   W.B(S.met,9.4,4.1,.5,14,1.5,.3,C('#1d3f86'));wallText(kit,W,'БАЗАР ТАСТАҚ',9.4,4.1,.8,[.6,.07,.05],{offset:.68});W.B(S.met,21.4,3.6,.4,5,.7,.3,YELLOW);for(const[u,w,t]of[[2.8,3.4,'clothes'],[11.4,5,'showcase'],[16.6,3.4,'office'],[24,3.6,'food']])displayWindow(kit,W,u,w,{trade:t,top:3.1})}
  const Q=wall('w266');if(Q){curtain(kit,Q,3.2,8.3,6,9,3,3,C('#1d6a7c'),C('#1f4a6e'));Q.B(S.met,3.2,13.55,.3,6.6,1.75,.6,TEAL)}const R=wall('e266');if(R){curtain(kit,R,R.L-2,10.4,3.8,4.8,2,2,C('#1d6a7c'),C('#1f4a6e'));R.B(S.met,R.L-2,13.55,.3,4.4,1.75,.6,TEAL);R.B(S.trim,R.L/2-2.4,13,.1,R.L-4.6,.5,.3,C('#a9a59b'))}}
 {const W=wall('h266d');if(W){W.B(S.met,W.L/2,3.6,.2,W.L-.6,.9,.3,C('#274a70'));sign(kit,W,W.L/2,5.4,3.6,{text:'ДҮКЕН • МАГАЗИН',color:C('#274a70'),height:.8,offset:.4,depth:.05})}
  /* the hoarding on the roof of the corner */const q=place(330.8,-17.2);if(q){for(const u of[-4.4,0,4.4])for(const v of[-.5,.9])q.rod(S.met,[u,v,9.8],[u,0,13.4],.06,[.2,.2,.2]);q.B(S.met,0,.1,12.2,10,3.2,.3,[.1,.12,.2],true);for(const[g,k]of[[1,2],[-1,5]]){const U0=.75+(k%2)*.125,V0=1-((k>>1)+1)*.125,p=(e,h)=>q.p(e*4.8*-g,.1+.17*g,12.2+h*1.5);S.sign.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),q.dir(0,g),[U0,V0,U0+.125,V0,U0+.125,V0+.125,U0,V0+.125],null)}}}
 {const W=wall('r2641');if(W){/* the green board on the roof of the market behind */W.B(S.trim,5,11.8,-1.6,6.4,1.6,3,C('#6f5a49'));W.B(S.met,5,13.5,-1.4,7.4,1.7,3.6,C('#157a56'));wallText(kit,W,'ТАСТАҚ',5,13.5,.95,WHITE,{offset:.42})}}
 // ---- the north side: cafés at the corner, the supermarket
 {const W=wall('h227');if(W){W.B(S.met,W.L/2,6.4,.3,W.L+.3,1.7,.6,C('#cfccc6'));W.B(S.met,W.L/2,3.6,.35,W.L-.6,.9,.5,RED);sign(kit,W,W.L/2,6,3.6,{text:'БУРГЕРЫ',color:RED,height:.8,offset:.64,depth:.05});for(const[u,w,t]of[[2.8,4,'cafe'],[10.6,4,'cafe']])displayWindow(kit,W,u,w,{trade:t})}
  const Q=wall('h229');if(Q){for(let u=2;u<Q.L-1;u+=4.62)Q.B(S.trim,u,4,.06,.4,8.4,.16,C('#8d8f8e'));Q.B(S.met,Q.L/2,8.3,.12,Q.L+.2,.3,.3,[.2,.2,.21]);Q.B(S.trim,Q.L/2,3.5,1.3,24,.3,2.6,C('#8a8c8b'));Q.B(S.met,Q.L/2,5,.4,15,1.7,.5,[.42,.05,.04]);wallText(kit,Q,'СУПЕРМАРКЕТ',Q.L/2,5,.95,WHITE,{offset:.68});for(const[u,w,t]of[[7,6,'food'],[16.4,5,'food'],[27,5,'showcase'],[34.6,5,'cafe']])displayWindow(kit,Q,u,w,{trade:t});for(const u of[9.2,20.4,31.6]){const p=Q.at(u,0,2.45);rod(S.met,[p[0],p[1]-.6,p[2]],Q.at(u,3.4,2.45),.09,[.3,.3,.3]);(kit.T.posts??=[]).push({x:p[0],z:p[2],r:.14,k:'post'})}}}
 // ---- the long house beside the mosque: sandstone, tall dark windows; the minaret stands free before it
 for(const n of['h47','e47']){const W=wall(n);if(W){W.B(S.trim,W.L/2,9.3,.2,W.L+.4,.6,.44,C('#ddcaa2'));W.B(S.trim,W.L/2,.1,.06,W.L,1.6,.14,C('#8d7a58'));if(n==='h47'){W.B(S.met,W.L/2,3.5,.3,W.L-.3,.8,.4,BLACK);sign(kit,W,W.L/2,4.6,3.5,{text:'Дәмхана',color:BLACK,height:.7,offset:.54,depth:.05})}}}
 {const q=place(95,47.4),w=C('#d9d3c2'),d=C('#b7ae98');if(q){turned(q,[[1.35,-.3],[1.35,.5],[1.05,.8],[.95,11.4],[1.1,11.9],[1.65,12.5]],w,8);turned(q,[[1.65,12.5],[1.65,12.62],[.8,12.66]],d,8);turned(q,[[.86,12.6],[.82,15.6],[1.12,15.9],[1.12,16.15],[.72,16.2],[.7,16.9],[.45,17.7],[.16,18.5],[.02,19.3]],w,8);
  for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/4,c=Math.cos(a),s=Math.sin(a);q.rod(S.trim,[c*1.55,s*1.55,12.6],[c*1.55,s*1.55,13.5],.05,w);const e=a+Math.PI/4;q.rod(S.trim,[c*1.55,s*1.55,13.5],[Math.cos(e)*1.55,Math.sin(e)*1.55,13.5],.05,w);if(k%2)q.B(S.met,c*.8,s*.8,14.3,.34,1.5,.34,[.07,.08,.09],true)}for(const h of[3.6,7.4])turned(q,[[1.04,h],[1.12,h+.08],[1.12,h+.3],[1.02,h+.38]],d,8);q.post(0,0,1.2)}
  const m=place(101.3,79.3);if(m){turned(m,[[5,8.4],[5,10.6],[5.25,10.7],[5.25,11]],C('#d2c19c'),16);turned(m,[[4.75,11],[4.9,12.2],[4.5,13.6],[3.6,14.9],[2.2,15.9],[.8,16.5],[.12,16.9],[.06,18.2]],[.5,.32,.075],16,S.met)}}
 // ---- the white hall: slabs of stone with slits of dark glass between them, a tall fin, a black portal
 {const W=wall('hall');if(W){const L=W.L,w=C('#dedad0');for(const[p,q]of[[1.2,4.4],[5.6,8.4],[9,11.8],[12.9,15.6]]){W.B(S.trim,(p+q)/2,3.85,.35,q-p,7.9,.7,w);W.B(S.trim,(p+q)/2,7.86,.35,q-p+.06,.1,.78,w.map(v=>v*.8))}
   for(const u of[5,8.7,12.35])W.B(S.met,u,3.9,.06,u===5?1.1:.7,7.3,.08,[.06,.075,.085]);W.B(S.trim,.5,4.7,.8,.55,10,1.7,w);W.B(S.met,18.6,4.2,.5,5,8.8,1,[.045,.046,.05]);W.B(S.trim,18.6,8.7,.52,5.3,.3,1.1,w);W.B(S.met,18.6,1.6,1.04,3,3,.06,[.09,.11,.13]);W.B(S.met,18.6,1.6,1.08,.07,3,.03,[.3,.3,.3]);sign(kit,W,18.6,3.8,5.9,{text:'Дәмхана',color:[.045,.046,.05],height:.9,offset:1.03,depth:.04});W.B(S.trim,L/2,-.1,.4,L,1,.86,C('#8c8a84'))}}
 BARS.forEach(([p,q])=>{const n=Math.ceil((q-p)/7),d=(q-p)/n;for(let k=0;k<n;k++){const a=p+d*(k+.5);stoneRail(place(a,38.4+.4*(a-101.6)/37),d)}});
 // ---- the snack bar under a green band, umbrellas before it
 for(const n of['snack','esnack']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,3.95,.45,W.L+.7,1.1,.9,C('#6e8f22'));W.B(S.met,W.L/2,4.56,.45,W.L+.9,.12,1.1,[.08,.09,.07]);if(n==='snack'){sign(kit,W,5,5.6,3.95,{text:'ДОНЕР',color:C('#5d7a1c'),height:.86,offset:.94,depth:.04});sign(kit,W,13.4,5.6,3.95,{text:'Самса • Лагман',color:WINE,height:.86,offset:.94,depth:.04});for(const[u,w,t]of[[2.2,3,'cafe'],[9.6,4.4,'cafe'],[17,2.6,'bakery']])displayWindow(kit,W,u,w,{trade:t})}else displayWindow(kit,W,5.8,6,{trade:'cafe'})}
 for(const[a,c]of[[143.4,47.6],[148.7,48.3],[152.6,46.9]]){const q=place(a,c,a*7);if(!q)continue;turned(q,[[.3,0],[.3,.07],[.03,.1],[.03,2.3]],[.2,.2,.2],6);turned(q,[[.32,1.35],[.24,2],[.05,2.75]],C('#c8b48c'),6);turned(q,[[.55,.72],[.55,.76],[.02,.77]],C('#7a5b40'),10);q.post(0,0,.45)}
 // ---- the school: a piece in orange between the trees
 {const W=wall('school');if(W){W.B(S.trim,29.4,5.6,.12,7.4,11.6,.24,C('#c25a2c'));for(const l of[0,1,2])for(const u of[27.4,31.4]){W.B(S.trim,u,2.6+l*3.5,.27,2.3,1.9,.06,PALE);W.B(S.gl,u,2.6+l*3.5,.29,2.1,1.7,.04,[.09,.12,.15])}}}
 // ---- keys and repairs, the shop in white planks, the dark shop, the house under a red roof
 {const W=wall('h243b');if(W){W.B(S.met,W.L/2,6.7,.4,W.L+.4,.3,1,C('#c4c4be'));W.B(S.met,8.6,5.1,.16,6.4,1.5,.2,C('#1f8a3c'));wallText(kit,W,'ДҮКЕН',8.6,5.1,.9,WHITE,{offset:.28});for(const u of[3,6.2]){W.B(S.trim,u,2,.05,2,2,.1,PALE);W.B(S.gl,u,2,.1,1.8,1.8,.06,[.08,.14,.13]);W.B(S.met,u-.45,1.9,.17,.7,1.3,.02,C('#3f9a4c'))}}
  const I=wall('i243b');if(I)I.B(S.trim,I.L/2,6.7,.1,I.L,.3,.3,C('#c4c4be'));
  const Q=wall('e243b');if(Q){const l=Q.L;W5(Q,l)}
  const K=wall('h243');if(K){K.B(S.met,K.L/2,4.25,1,K.L+.4,.95,2,[.05,.052,.06]);sign(kit,K,K.L/2,6,4.25,{text:'КИІМ • ОДЕЖДА',color:[.05,.2,.08],height:.8,offset:2.03,depth:.04});for(let j=0;j<4;j++)K.B(S.trim,1+j*2.95,1.7,.12,.46,3.5,.24,[.13,.13,.13]);for(const u of[2.45,8.3])displayWindow(kit,K,u,2.4,{trade:'clothes',bottom:.8,top:3.3,frame:[.06,.06,.06]})}
  const R=wall('h245');if(R){sign(kit,R,4.4,5.2,3.35,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:C('#2d6a35'),height:1});for(const u of[3,11.6]){R.B(S.trim,u,1.75,.05,2.5,1.7,.1,C('#7fae33'));R.B(S.gl,u,1.75,.1,2.2,1.4,.06,[.09,.11,.1]);R.B(S.trim,u,1.75,.17,.08,1.5,.03,C('#7fae33'))}R.B(S.trim,R.L/2,.2,.08,R.L+.1,1.1,.18,C('#55504a'))}}
 function W5(Q,l){/* a low annexe with a blue board, a white door */Q.B(S.met,5,3.55,.3,8.4,1.3,.3,C('#1d57a6'));wallText(kit,Q,'КЛЮЧИ • РЕМОНТ'.replace(' • ','-'),5,3.55,.62,WHITE,{offset:.47});Q.B(S.met,5,2.8,.32,8.4,.1,.32,WHITE);Q.B(S.met,8.2,1.1,.08,1.1,2.2,.1,[.6,.6,.58]);Q.B(S.met,13.6,3.6,.14,3,4.4,.12,[.62,.6,.56]);for(const[h,c]of[[5,[.6,.2,.04]],[3.9,[.12,.12,.13]],[2.7,[.6,.2,.04]]])Q.B(S.met,13.6,h,.22,2.4,.8,.03,c);cooler(Q,1.4,5.3);void l}
 {const W=wall('ekeys');if(W){W.B(S.trim,W.L/2,4.9,.1,W.L+.1,.3,.3,[.3,.3,.3])}}
 {const q=place(261.4,37.6);if(q){/* a tall yellow sign on one leg */q.rod(S.met,[0,0,-.2],[0,0,5.2],.07,[.3,.3,.3]);q.B(S.met,0,0,3.9,.1,3,1.3,YELLOW,true);for(const h of[4.8,3.8,3])for(const g of[-1,1])q.B(S.met,g*.06,0,h,.02,.36,.95,[.05,.05,.05]);q.post(0,0,.12)}}
 // ---- rails of the tram, poles and cables between the halves
 for(const[p,q]of[[12,152],[184,326]]){const P=[];for(let a=p;a<=q;a+=7)P.push(at(a,S1(a)+1.75));tramTrack(kit,P)}
 POLES.forEach(([a,l],i)=>{const[x,z]=pole(a),n=POLES[i+1],q=place(a,N0(a)-1.6);if(!q)return;if(!l){turned(q,[[.17,-.2],[.15,3],[.12,8.7],[.02,8.72]],[.5,.5,.48],8);q.post(0,0,.2)}q.B(S.trim,0,0,.1,.62,.5,.62,[.34,.33,.31]);if(!n)return;const[s,t]=pole(n[0]);for(const[h,sag]of[[8.1,.5],[7.75,.65],[7.35,.6]])wire([x-X,y(x,z)+h,z-Z],[s-X,y(s,t)+h,t-Z],n[0]-a>50?sag*2.4:sag,.05,.3,n[0]-a>50?10:5)});
 pipeRail(place(204.4,N1(204.4)+.7,-1.6),13.4);
 // ---- signs
 roadSign(place(192.6,N1(192.6)+.8),{kind:'bus',h:2.7});roadSign(place(157.6,N1(157.6)+1),{h:2.7});roadSign(place(326.4,N1(326.4)+.8),{h:2.7});roadSign(place(142.4,S0(142.4)-.7),{kind:'parking',h:2.7,g:1});roadSign(place(179.8+8.4,S0(188)-.8),{h:2.7,g:1});
 void HALL;void SHOP;void five;void DARK;void rod;
}
function letters3(q,s,u,v,h,size,c){/* words on a gate, read from the road: the reader looks south, his left is east */const W={nx:q.dir(0,1)[0],nz:q.dir(0,1)[2],at:(a,b,o)=>q.p(a,v+o,b)};wallText({S:q.S},W,s,u,h,size,c,{offset:.02})}
