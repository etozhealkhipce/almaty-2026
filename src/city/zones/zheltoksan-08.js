// Zone republic: Zheltoksan street, segment 8 of 11: Abai avenue to Satpaev street, 433 m from (-962,1852) to (-918,2283), both sides with the first line of houses.
// Written by a = metres south of the start, b = metres west of the line (east is below 0). Carriageways b -10…2 (northbound) and 13…27 (southbound), between them the boulevard with two walks.
// Looks, pictures only looked at: KartaView 6046249 (6 September 2022, 29 pictures northward), 6315993 (7 November 2022), 6211417 (12 October 2022); Wikimedia Commons "Желтоқсан көшесі (Алматы).jpg" (19 June 2026: the memorial, 172, the media centre);
// gov.kz (8 May 2025: the media centre while it was built, from above); Esri aerial picture without a date (roofs, shelters, walks, lengths of the shadows). Outlines: OpenStreetMap, edited 2026.
// Measured: 171 throws a shadow of 23 m where the three storeys of 173 throw 13 m, so it has five storeys and not the two of the map. The pylons are 9.2 and 7.4 m by two pictures, the media centre about 26 m.
// Not seen from the street: the walls of 171, 173, 175, 177/4, 20/22 and the house at a 305 behind the old trees; colours of the map, ordinary types. Left out: the bronze figure and the stone wing of the memorial (a sculpture of its author), signs with names of firms.
import {C,r2,tools,NIGHT} from './republic-parts.js';
import {five,stalin,door,bench,bin,board,streetLamp,fence,awning} from './street-kit.js';

const X0=-962,Z0=1852,L0=Math.hypot(44,431),UX=44/L0,UZ=431/L0;
export const at=(a,b)=>r2([X0+UX*a-UZ*b,Z0+UZ*a+UX*b]);
const R=P=>P.map(p=>at(...p)),BOX=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]),RING=(a0,a1,b0,b1)=>BOX(a0,a1,b0,b1).flat(),SPOT=(a,b,r=.6)=>BOX(a-r,a+r,b-r,b+r);
/** courses: what looks across the street to the west or east, along it to the south */
const WEST=264,EAST=84,SOUTH=174;

// ---------------------------------------------------------------- the houses
const PANEL={kind:4,k:15,sd:.8,shape:0,wall:'#d3d5d5',balconies:false},MEDIA={...PANEL,one:'media'};
export const houses=[
 [...at(95,55),five('panel',{wall:'#c2b9a6',plinth:'#7a7266',h:16.9,shape:0,sd:.35})],
 [...at(181,55),{lv:3,kind:4,k:12,sd:.3,wall:'#d9c9a5',plinth:C('#756b5c'),h:10.5,shape:0,roof:'#7b7d7a'}],
 [...at(235,77),{lv:3,kind:4,k:1,sd:.4,wall:'#d9c9a5',plinth:C('#7d7262'),h:10.5,shape:1,roof:'#8c3f2e',balconies:false}],
 [...at(264,55),{lv:2,kind:4,k:8,sd:.5,wall:'#c8a98a',plinth:C('#887a68'),h:7.4,shape:2,roof:'#b3b6b2'}],
 [...at(305,49),{lv:2,kind:4,k:8,sd:.3,wall:'#d8b98a',h:7.4,shape:1,roof:'#5f4f46'}],
 [...at(373,67),{gone:true}],
 [...at(144,-29),stalin({lv:4,wall:'#b3a58d',plinth:'#74685b',h:13.7,roof:'#28473f'})],
 [...at(208,-29),{lv:2,kind:4,k:15,sd:.2,wall:'#e6dcc6',plinth:C('#8d8b85'),h:7.4,shape:2,roof:'#bab9b4'}],
 [...at(309,-48),five('plaster',{lv:4,wall:'#e2d1a6',plinth:'#7f7668',h:13.7,shape:1,roof:'#604139',sd:.4})],
 [...at(360,-26),{gone:true}]];
// 172 is two houses in life: a yellow one of about 1950 and the restaurant with stone tiles. 171 has a low row of shops before it.
// The media centre (2025, five storeys, open since 2026) stands where the map has the old television centre: a tall block whose front to the street is a deep niche between two cheeks under a lid, and the low hall of the studios north of it
export const build=[
 {ring:RING(326,351,-35.1,-19.7),...stalin({lv:2,wall:'#dcbf7c',plinth:'#a39a88',h:7.8,shape:2,roof:'#b4b5b1',balconies:false})},
 {ring:RING(351,388,-34,-18.9),lv:2,kind:1,k:15,sd:.2,wall:'#bda684',plinth:C('#8f7c62'),h:8.2,shape:2,roof:'#69717b',balconies:false,far:{k:1,lv:2,h:8.2,wall:'#bda684'}},
 {ring:RING(58,104,43.3,47.9),lv:1,kind:1,k:3,sd:.4,wall:'#b8ad9a',h:4.2,shape:0,roof:'#8f8a83',shops:1},
 {ring:RING(371,392,52,107.5),...MEDIA,lv:5,h:26,far:{k:12,lv:5,h:26,wall:'#d3d5d5'}},
 {ring:RING(371,373.4,47,52.2),...MEDIA,lv:5,h:26},{ring:RING(389.6,392,47,52.2),...MEDIA,lv:5,h:26},
 {ring:RING(373.2,389.8,47,52.2),...MEDIA,lv:1,h:26,min:21.6},
 {ring:RING(328.5,371.2,47,107.5),...PANEL,wall:'#cfd1d0',lv:2,h:12.4,roof:'#9a9d9e'}];

// ---------------------------------------------------------------- the terrace of the memorial: level, so its walls grow to the north where the street falls; six steps up from the square in the south, ten in the north. Heights as the relief counts them, the picture lies .14 higher
const YT=63.8,RS=.15,T0=362,T1=378,TB=[4.6,14.6],TR=.4,NB=[7.7,11.1],NT=.32,NN=10,RN=.16;
const STEPS=Array.from({length:6},(_,i)=>[T1+i*TR,T1+(i+1)*TR,YT-(i+1)*RS]),NSTEPS=Array.from({length:NN},(_,i)=>[T0-(i+1)*NT,T0-i*NT,YT-(i+1)*RN]),NA=T0-NN*NT;
const slab=(a0,a1,b0,b1,h)=>[...at((a0+a1)/2,0),+UX.toFixed(5),+UZ.toFixed(5),+((a1-a0)/2+.01).toFixed(3),b0,b1,h,h];
export const slabs=[slab(T0,T1,...TB,YT),...STEPS.map(([a,b,h])=>slab(a,b,...TB,h)),...NSTEPS.map(([a,b,h])=>slab(a,b,...NB,h))];
const PLINTH=[370.4,376.4,5.7,13.3];
export const shut=[BOX(...PLINTH)];

// ---------------------------------------------------------------- the ground
const RED=[118,30,34,255];
export const inlay=[
 // the square round the memorial from kerb to kerb, without the ditches; beds with flowers on both sides of the way to the crossing
 [2,BOX(359.6,392,1.2,18),null,true],[2,BOX(354.6,359.6,4.6,14)],
 [0,BOX(391,416,3.9,6),RED],[0,BOX(393,414.5,13.6,15.7),RED],
 // the wide pavement on the east side, from the kerb to the houses
 [2,R([[290.5,-4],[398,-4],[398,-19.6],[351.6,-19.6],[351.6,-15],[290.5,-15]]),null,true],
 // under the shelters of the western stop
 [2,BOX(49,70,24.7,26.8)],
 // the pale walk before the media centre, into its niche, and two links to the pavement
 [2,BOX(329,404,42.2,47)],[2,BOX(373.4,389.6,46.9,52)],[2,BOX(371.4,374.6,35.4,42.4)],[2,BOX(400.5,403.5,35.4,42.4)]];

// ---------------------------------------------------------------- what the pictures do not show goes: the railings of the boulevard, the elms of 13 to 20 m in its rows, the trees on the wide pavement
export const clear=[BOX(38,360,1.9,4.3),BOX(38,361,10.5,15),SPOT(267.7,6.3),SPOT(274.3,6.3),SPOT(288.4,6.6),SPOT(30,5.3),SPOT(30,11.5),SPOT(362,4.7),BOX(357,384,1.2,15.4),SPOT(307,1.4,.8),
 BOX(338,384,-11.2,-9.6),SPOT(365,-16.3),SPOT(96.4,43.9),SPOT(350.3,47.3),SPOT(234,-15,1)];
const ROW=(kind,s)=>s.trim().split(/\s+/).map(q=>{const[a,b,h]=q.split(',').map(Number);return[...at(a,b),h,kind]});
export const trees=[
 // the boulevard: the places of the map, low clipped crowns, a few higher near Abai
 ...ROW('elm','46.1,10.7,10.9 54.1,10.8,10.3 63.5,10.9,11.8 69.8,2,10.7 72,11,10.3 77.4,2.1,12.8 89.7,11.2,9.5 94.1,2.1,8.2 99.1,11.3,7.8 102.7,2.1,9.3 124,11.5,8.1 124.5,2.3,9.1 133.7,2.4,8 142.8,2.5,7.6 149.5,11.8,7.3 157.4,11.9,8.2 182,12.2,8.4 183.5,2.9,6.6 250.8,13.2,7.8 257.3,2.7,7.1 265.3,2.7,8.7 274.3,6.3,9 284.8,13.6,7 288.2,2.6,8'),
 ...ROW('oak','42.4,10.7,10.7 44.4,2,10.1 61.5,2,9.6 80.6,11.1,9.6 86.5,2.1,8.3 107,2.1,8.2 108.2,11.3,7.6 115.1,2.2,8.8 115.8,11.4,7.9 132,11.6,8 141.3,11.7,8.6 150.7,2.6,7.2 158.8,2.7,8.7 165.8,12,8 167.6,2.7,8.6 175.9,2.8,8.5 190.8,12.3,9.1 192.9,2.9,6.7 199.9,12.5,9.3 202.5,2.9,7.5 209,12.6,8.3 211.5,2.8,8.8 217.7,12.7,8.1 219.5,2.8,6.8 225.9,12.9,7.7 227.2,2.8,8.8 234.5,12.9,8 234.7,2.8,8.7 240.8,2.7,8.8 243,13,6.7 249,2.7,8.4 259.3,13.3,8 267.6,13.4,9.1 267.7,6.3,7.6 274.6,2.7,7.6 276.2,13.5,7.3 282.5,2.6,8.6 288.4,6.6,7.8 294.1,13.7,6.9 303.4,13.8,7.4 305.2,2.9,6.5 311.7,13.9,7.8 320.7,14,7 321.9,3.1,7.8 328.3,14.1,7.7 331.3,3.3,6.8 336.4,14.1,7.2 340.2,3.5,6.4 343.9,14.2,7.8 348.2,3.6,6.7 352.3,14.4,6.6 355.4,3.8,7.4'),
 // its southern end is one dense row of balls
 ...ROW('oak','299.4,2.8,7.1 311.1,3,6.3 316.6,3,7.3 326.5,3.2,7 335.6,3.4,7.5 344.5,3.5,7.2'),
 // shrubs and young trees under the windows of the yellow house and at the end wall of 170
 ...ROW(4,'328.6,-17.4,3.1 331.9,-16.8,2.6 336.3,-17.6,3.4 343.2,-17.2,2.9 347.1,-17.7,3.2 320.8,-17.6,2.7'),...ROW('elm','340,-17.3,5.4 323.9,-18.2,6.1'),...ROW('birch','296.8,-17.6,5.8 303.6,-17,6.6')];

// ---------------------------------------------------------------- what stands on the street
export const fences=[
 // a clipped hedge along the boulevard with a gap, another one at the eastern pavement; the wall of grey blocks and the tin gate beside 168b
 fence(R([[296,4.15],[321.5,4.3]]),2,1),fence(R([[325.5,4.35],[339,4.5]]),2,1),fence(R([[243.5,-15.3],[262,-15.4]]),2,1.1),
 fence(R([[199,-15.6],[217.5,-15.4]]),0,1.8),fence(R([[217.5,-15.4],[223.5,-15.3]]),4,2.1),fence(R([[223.5,-15.3],[234,-15],[234,-24]]),1,2.4),
 // solids of the terrace: its walls and the cheeks of the northern steps, drawn below
 ...[[[T0,NB[0]],[T0,TB[0]],[T1,TB[0]]],[[T0,NB[1]],[T0,TB[1]],[T1,TB[1]]],[[T0,NB[0]],[NA,NB[0]]],[[T0,NB[1]],[NA,NB[1]]]].map(P=>fence(R(P),5,3.2))];
export const boards=[board(at(33,-19.6),266,5,1),board(at(313,-10.8),SOUTH,3,1),board(at(410.5,33.1),SOUTH-8,6,1)];
export const lamps=[...[[76.3,12.5],[258.4,14.8],[129.6,-9.7],[196,-9.4],[245,-9.6],[303,-9.3],[366,-8.4],[392.5,-8]].map(p=>streetLamp(at(...p),3.05)),...[[388.5,5],[406,6.6],[389.5,14.2],[404.5,13]].map(p=>streetLamp(at(...p),3.05,0))];
export const fronts=[door(at(311,-19.45),0)];
const shelter=(a,b,h)=>[...at(a,b),h,'stop'];
export const things=[
 shelter(331,-10.7,WEST),shelter(343,-10.6,WEST),shelter(355,-10.4,WEST),shelter(58.8,25.6,EAST),shelter(67.8,25.7,EAST),bin(at(334.2,-10.9),WEST),bin(at(357.8,-10.6),WEST),
 // the boulevard: benches on the grass between the two walks
 bench(at(89,6),WEST),bench(at(167,6.5),EAST),bench(at(215,7),WEST),bench(at(271.2,6.8),WEST),bench(at(346,7.4),WEST),bench(at(350,7.4),EAST),
 // the square: backs to the flowers
 bench(at(393.6,6.9),WEST),bench(at(400.8,6.9),WEST),bench(at(409.5,6.9),WEST),bench(at(395.5,12.7),EAST),bench(at(401.6,12.7),EAST),bench(at(410.4,12.7),EAST),bin(at(397,6.8),WEST),bin(at(398.6,12.8),EAST),bin(at(412.2,6.8),WEST),
 // the garden at the corner of Abai
 bench(at(44,-44),EAST),bench(at(51,-39),EAST)];

// ---------------------------------------------------------------- the picture
const IVORY=C('#e4dfd2'),CORN=C('#ded6c6'),TERRA=C('#8e3a31'),GRANITE=C('#6b635a'),COPE=C('#8b8378'),FLAG=C('#a08d7f'),DARKST=C('#3d3734'),PINK=C('#a9745c'),PALEST=C('#c9c5bb'),ROOFD=C('#2d2f32'),FOOTC=C('#8f7c62');
const PANELS=['#e6e7e6','#d5d7d7','#b9bcbf','#8f9397','#e0e1e0'].map(C);
export function draw(kit){
 const {S,here,hash}=kit,{wall,quad}=tools(kit),face=(h,l,r)=>{const W=wall(...at(...h),...at(...l),...at(...r));return W&&Object.assign(W,{at:W.pt,nx:W.n[0],nz:W.n[2]})};
 /** a shop window: panes in a dark frame (a box of S.gl on this wall would come out white) */
 const shopGlass=(W,u,w,h0,h1)=>{W.B(S.met,u,(h0+h1)/2,.05,w+.16,h1-h0+.16,.12,ROOFD);W.G(u-w/2,u+w/2,h0,h1,NIGHT,.14)};
 /** an open terrace on the first floor behind a white balustrade */
 const loggia=(W,u0,u1)=>{const m=(u0+u1)/2,l=u1-u0;W.G(u0,u1,4.5,7.4,NIGHT,.12);W.B(S.trim,m,4.42,.32,l+.3,.2,.5,CORN);W.B(S.trim,m,5.32,.34,l+.2,.14,.24,CORN);for(let k=0;k<=12;k++)W.B(S.trim,u0+l*k/12,4.88,.34,k%6?.12:.34,.78,k%6?.12:.34,CORN);for(const u of[u0,u1])W.B(S.trim,u,5.95,.16,.42,3.1,.3,CORN)};
 /** panels as triangles whose inner corners stand out a little, each with a tone of its own */
 const facets=(W,u0,u1,h0,h1,n,m,seed)=>{const V=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const e=i===0||i===n,f=j===0||j===m,k=t=>hash(i*3.1+seed*17,j*5.3+seed,t);V.push([u0+(u1-u0)*(i+(e?0:(k(61)-.5)*.6))/n,h0+(h1-h0)*(j+(f?0:(k(62)-.5)*.6))/m,.1+(e||f?0:k(63)*.38)])}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=V[j*(n+1)+i],b=V[j*(n+1)+i+1],c=V[(j+1)*(n+1)+i+1],d=V[(j+1)*(n+1)+i];(hash(i+seed,j,64)<.5?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]]).forEach((t,k)=>{const P=t.map(v=>W.pt(...v)),p=[0,1,2].map(q=>P[1][q]-P[0][q]),r=[0,1,2].map(q=>P[2][q]-P[0][q]),N=[p[1]*r[2]-p[2]*r[1],p[2]*r[0]-p[0]*r[2],p[0]*r[1]-p[1]*r[0]],l=(Math.hypot(...N)||1)*(N[0]*W.n[0]+N[2]*W.n[2]<0?-1:1);quad(S.trim,P[0],P[1],P[2],P[2],N.map(v=>v/l),PANELS[Math.floor(hash(i*2+k+seed*3,j,65)*5)%5])})}};

 // ---- the restaurant in 172: stone tiles, high windows in white bays with a red awning each, a loggia at the corner of Satpaev, a gable with a white cornice, a striped roof over the tables
 {const W=face([370,-26],[351,-18.9],[388,-18.9]);if(W){
  W.B(S.trim,W.L/2,.45,.08,W.L,.9,.18,FOOTC);W.B(S.trim,W.L/2,4.12,.07,W.L,.22,.18,CORN);W.B(S.trim,W.L/2+.2,7.92,.28,W.L+.9,.5,.58,CORN);
  for(let i=0;i<9;i++){const u=1.9+3.42*i;W.B(S.trim,u,5.95,.05,1.72,3.3,.12,CORN);W.G(u-.62,u+.62,4.75,7.2,NIGHT,.13);W.B(S.trim,u,5.95,.15,.07,2.4,.06,CORN);W.B(S.trim,u,4.62,.12,1.5,.12,.26,CORN);awning(kit,W,u,1.62,7.02,.62,TERRA);shopGlass(W,u,2.1,.95,2.9)}
  loggia(W,31.4,36.4);
  for(let i=0;i<7;i++)awning(kit,W,4.2+i*4.1,4.1,3.15,-3.5,C('#6d4a35'));for(let i=0;i<13;i++)W.B(S.trim,3.1+i*2.25,3.31,1.75,1.05,.08,3.5,C('#d9ccb0'))}
  const Q=face([370,-26],[388,-18.9],[388,-34]);if(Q){const m=Q.L/2;Q.B(S.trim,m,.45,.08,Q.L,.9,.18,FOOTC);Q.B(S.trim,m,7.92,.3,Q.L+.8,.5,.62,CORN);
   // the roof hangs .5 m over the wall and rises .55 of its half width
   const w=m+.5,rise=w*.55,p=(u,k)=>Q.pt(u,8.2+k,.56),q=(u,k)=>Q.pt(u,8.2+k,.1);for(const g of[-1,1]){const a=m+g*w;quad(S.trim,p(a,-.05),p(a,-.6),p(m,rise-.6),p(m,rise-.02),Q.n,CORN);quad(S.trim,p(a,-.6),q(a,-.6),q(m,rise-.6),p(m,rise-.6),[0,-1,0],CORN)}
   loggia(Q,.6,6);for(const u of[8.3,11.2,14]){Q.B(S.trim,u,5.95,.05,1.6,3.3,.12,CORN);Q.G(u-.6,u+.6,4.75,7.2,NIGHT,.13)}
   for(const u of[1.9,5]){Q.B(S.trim,u,1.95,.06,2.3,2.5,.12,CORN);Q.G(u-.95,u+.95,.95,2.95,NIGHT,.14)}}}

 // ---- the shop in the end of 170: a dark flat roof over its glass
 {const W=face([309,-30],[302,-19.7],[316.3,-19.35]);if(W){shopGlass(W,5,4.6,.5,3);awning(kit,W,7.2,9.4,3.35,-1.9,C('#3b3a3a'))}}

 // ---- the media centre: white, grey and dark triangles that stand out a little one from the other; in the niche a wall of dark glass with a blue balcony
 {const W=face([381,80],[392,107.5],[392,52]);if(W){facets(W,40.5,60.5,0,26,5,5,1);facets(W,0,40.5,20.4,26,10,1,2);
   for(let f=0;f<3;f++)for(let i=0;i<4;i++){const u=.6+i*10;W.B(S.trim,u+4.4,6.3+f*4.7,.04,9.2,2.5,.1,C('#6f7376'));W.G(u,u+8.8,5.2+f*4.7,7.4+f*4.7,NIGHT,.12)}}
  const E=face([372.2,50],[392,47],[371,47]);if(E){facets(E,0,21,21.6,26,6,1,3);facets(E,0,2.4,0,21.6,1,5,4);facets(E,18.6,21,0,21.6,1,5,5);quad(S.trim,E.pt(2.4,21.56,0),E.pt(18.6,21.56,0),E.pt(18.6,21.56,-5),E.pt(2.4,21.56,-5),[0,-1,0],ROOFD)}
  const G=face([381,80],[389.6,52],[373.4,52]);if(G){const m=G.L/2,u=6.6,w=12.4;G.G(0,G.L,.3,21.5,[.035,.055,.075],.08);for(let i=0;i<=10;i++)G.B(S.met,G.L*i/10,10.9,.14,.1,21.2,.12,ROOFD);for(let f=0;f<=5;f++)G.B(S.met,m,.3+f*4.24,.13,G.L,f?.5:.3,.12,ROOFD);
   G.B(S.trim,u,13.7,1.45,w,1.5,2.9,C('#1f4b80'));for(let k=0;k<=3;k++)G.B(S.met,u-w/2+w*k/3,15,2.84,.07,1.1,.07,ROOFD);G.B(S.met,u,15.5,2.84,w,.06,.08,ROOFD);
   G.B(S.trim,m,3.35,.9,6.4,.3,1.8,PANELS[2]);for(const v of[-1,1])G.B(S.met,m+v*1.5,1.6,.2,.12,2.9,.16,PANELS[3])}
  // the hall of the studios: seams between the panels and small windows high up
  const H=face([350,80],[371,47],[328.5,47]);if(H)for(let i=0;i<9;i++){const u=3+i*4.55;H.B(S.met,u+2.2,6,.02,.06,12,.05,PANELS[3]);if(i%4!==2)H.G(u-.8,u+.8,8,8.7,NIGHT,.06)}}

 if(here(...at(370,9.5)))memorial(kit);
}

/** the memorial on the boulevard: a level terrace of granite with steps, a white lattice between round posts on its walls, two pylons with notched sides */
function memorial(kit){
 const {S,X,Z,rod,y}=kit,{post}=tools(kit),UP=[0,1,0],N=[-UX,0,-UZ],SO=[UX,0,UZ],E=[UZ,0,-UX],WE=[-UZ,0,UX],Q=(a,b,h)=>[X0+UX*a-UZ*b-X,h+.14,Z0+UZ*a+UX*b-Z];
 /** a face of stone: corners [a, b, height], the side it looks to, colour; the joints run along the street and with the height */
 const put=(P,n,c)=>{const k=[...c.map(v=>v*255),50],w=n===UP?q=>[q[0],q[1]]:n===N||n===SO?q=>[q[1]+40,q[2]-50]:q=>[q[0],q[2]-50];S.slab.face(P.map(q=>Q(...q)),n,P.map(()=>k),P.map(w))};
 /** a block of stone; sides: which of n, s, e, w can be seen */
 const block=(a0,a1,b0,b1,h0,h1,c,sides='nsew',top=c)=>{const s=c.map(v=>v*.86);if(sides.includes('n'))put([[a0,b0,h0],[a0,b1,h0],[a0,b1,h1],[a0,b0,h1]],N,s);if(sides.includes('s'))put([[a1,b0,h0],[a1,b1,h0],[a1,b1,h1],[a1,b0,h1]],SO,c);if(sides.includes('e'))put([[a0,b0,h0],[a1,b0,h0],[a1,b0,h1],[a0,b0,h1]],E,s);if(sides.includes('w'))put([[a0,b1,h0],[a1,b1,h0],[a1,b1,h1],[a0,b1,h1]],WE,s);if(top)put([[a0,b0,h1],[a1,b0,h1],[a1,b1,h1],[a0,b1,h1]],UP,top)};
 const FOOT=61.4;
 // the floor, the steps, the walls with their coping
 block(T0,T1,...TB,FOOT,YT,GRANITE,'nsew',FLAG);for(const[a,b,h]of STEPS)block(a,b,...TB,FOOT,h,COPE,'sew');for(const[a,b,h]of NSTEPS)block(a,b,...NB,FOOT,h,COPE,'n');
 block(T0-.12,T1,TB[0]-.12,TB[0]+.3,YT-.1,YT+.26,COPE);block(T0-.12,T1,TB[1]-.3,TB[1]+.12,YT-.1,YT+.26,COPE);
 for(const[p,q]of[[TB[0]+.3,NB[0]-.3],[NB[1]+.3,TB[1]-.3]])block(T0-.12,T0+.3,p,q,YT-.1,YT+.26,COPE,'ns');
 for(const b of[NB[0]-.3,NB[1]])for(const[a0,a1,h]of[[T0-1.6,T0+.3,YT+.27],[NA,T0-1.6,YT-.72]])block(a0,a1,b,b+.3,FOOT,h,COPE);
 // the lattice: posts with a round head, between them laths that lean both ways
 const line=(a0,b0,a1,b1)=>{const n=Math.round(Math.hypot(a1-a0,b1-b0)/2.05),pt=(t,h)=>Q(a0+(a1-a0)*t,b0+(b1-b0)*t,YT+.26+h);
  for(let i=0;i<=n;i++){rod(S.trim,pt(i/n,0),pt(i/n,.96),.24,IVORY);rod(S.trim,pt(i/n,.96),pt(i/n,1.1),.16,IVORY)}
  for(let i=0;i<n;i++)for(let k=0;k<5;k++){const u=(i+.12+k*.15)/n,v=u+.17/n;rod(S.met,pt(u,.12),pt(v,.8),.045,IVORY);rod(S.met,pt(v,.12),pt(u,.8),.045,IVORY)}};
 line(T1-.2,TB[0]+.05,T0+.1,TB[0]+.05);line(T1-.2,TB[1]-.05,T0+.1,TB[1]-.05);line(T0+.1,TB[0]+.05,T0+.1,NB[0]-.4);line(T0+.1,TB[1]-.05,T0+.1,NB[1]+.4);
 // the dark plinth and the foot of the pylons
 const Y1=YT+.42,Y2=Y1+.4;block(...PLINTH,YT,Y1,DARKST);block(371.2,375.8,6.3,12.9,Y1,Y2,C('#7a4438'));
 /** a pylon of bands [height, west edge, east edge]: a broad face to the south, narrow at the back */
 const pylon=(a0,a1,B,c)=>{const f=.24;B.slice(1).forEach(([h1,w1,e1],i)=>{const[h0,w0,e0]=B[i],k=(w,e)=>[e+(w-e)*f,w-(w-e)*f],p=k(w0,e0),q=k(w1,e1),y0=Y2+h0,y1=Y2+h1,m=c.map(v=>v*(i%2?.95:1)),d=m.map(v=>v*.93);
   put([[a1,e0,y0],[a1,w0,y0],[a1,w1,y1],[a1,e1,y1]],SO,m);put([[a0,p[0],y0],[a0,p[1],y0],[a0,q[1],y1],[a0,q[0],y1]],N,m);put([[a1,w0,y0],[a0,p[1],y0],[a0,q[1],y1],[a1,w1,y1]],WE,d);put([[a1,e0,y0],[a0,p[0],y0],[a0,q[0],y1],[a1,e1,y1]],E,d)});
  const[h,w,e]=B.at(-1),g=(w-e)*f;put([[a0,e+g,Y2+h],[a0,w-g,Y2+h],[a1,w,Y2+h],[a1,e,Y2+h]],UP,c)};
 pylon(373.5,375.5,[[0,8.95,6.5],[3.2,9.15,6.36],[5.5,9.8,6.2],[6.4,9,6.16],[7.2,9.65,6.12],[8.8,6.5,6]],PALEST);
 pylon(371.3,373.2,[[0,12.7,9.6],[4.3,12.35,9.35],[5.2,12.25,10],[6.2,12.15,9.2],[6.7,12.1,9.7],[7,11.2,10.7]],PINK);
 // cubes of stone before the steps, solid
 for(const b of[6.1,8.4,10.9,13.2]){const h=y(...at(385,b)),q=Q(385,b,h);block(384.7,385.3,b-.3,b+.3,h-.1,h+.78,COPE);post(q[0],q[2],.42)}
}
