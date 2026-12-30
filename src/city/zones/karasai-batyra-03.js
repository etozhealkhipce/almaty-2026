// Zone opera: Karasai Batyr street, third piece, from Nazarbayev avenue to Abylai Khan avenue, both sides, 474 m.
// Outlines, storeys, addresses: OpenStreetMap, November 2026. Roofs, yards, parked cars, green islands, pools: Esri World Imagery, 2025-2026.
// No drive goes along the piece. Seen on photographs that were only looked at: 127, 135 and 137 Nazarbayev (KartaView 6046249 of September and 4812393 of March 2022);
// 129 Panfilov, the telephone exchange of 1978-1983 behind a net of steel pipes (archcode.kz, Vlast, The Steppe); 127 Panfilov, the first House of Government, now the
// academy of arts, yellow plaster (Vlast, 17 September 2026); the signs at Nazarbayev (Wikimedia Commons, 26 July 2026).
// On no picture: the fronts of 56 Karasai and 114 Panfilov and the small houses in the yards; they are plain on purpose. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {dressed} from './opera-kit.js';
import {five,stalin,walls,streetObjects,yieldSign,steelPosts} from './street-kit.js';

/** a = metres west of Nazarbayev along the street, b = metres north of its line */
const U=[-.995486,.094908],at=(a,b)=>r2([-491+U[0]*a-U[1]*b,805+U[1]*a+U[0]*b]),ring=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];

// ---------------------------------------------------------------- houses
const PALE='#d9d0bd',YELLOW='#d8c67f',TIN='#8e979c';
const office=o=>({lv:7,kind:4,k:12,sd:.6,h:23.2,shape:0,wall:PALE,roof:'#cfcfca',plinth:C('#6e4536'),...o});
const academy=o=>({lv:3,kind:4,k:12,sd:.3,h:11,shape:1,wall:YELLOW,roof:TIN,plinth:C('#8b8168'),...o});
const low=o=>({lv:1,kind:5,k:8,sd:.5,h:4.2,shape:1,balconies:false,wall:'#cdbf9f',plinth:C('#82786a'),...o});
export const houses=[
 // 127 Nazarbayev: seven storeys of pale stone slabs, broad windows in brown frames, a white roof; its lower hall in the yard
 [-550,775,office()],[...at(28,95),office({sd:.62})],[...at(76,50),office({lv:4,h:13.7,wall:'#cfc6b2',roof:'#6f7273'})],[...at(80,76),low({kind:4,wall:'#c9c0ac',roof:'#777a7a'})],
 // 135 Nazarbayev: two storeys of peach plaster on a high grey foot under grey metal
 [...at(27,-40),{lv:2,kind:4,k:8,sd:.4,h:7.8,shape:1,balconies:false,wall:'#d8bb8c',plinth:C('#77746e'),roof:'#7d8386'}],
 // 137 Nazarbayev: four storeys, pale yellow over a red ground floor
 [...at(22,-86),stalin({lv:4,h:13.7,sd:.5,kind:4,wall:'#ded8ae',plinth:'#6a3a30',roof:'#8b8d8c'})],
 // 56 Karasai: four storeys under the green hipped roof; the front is on no picture
 [...at(69,-27),stalin({lv:4,h:13.7,sd:.45,kind:4,balconies:false,wall:'#cbbd9c',plinth:'#7a7264',roof:'#3b8770'})],
 // the low garages in its yard
 [...at(58,-76),low({kind:4,shape:0,wall:'#b9ab90',roof:'#7a6255'})],
 // 114 Panfilov: the long five-storey house, its end to the street, pale grey roof
 [...at(107,-60),five('plaster',{lv:5,h:17,wall:'#c6b592',plinth:'#786f61',shape:1,roof:'#b1b4af',sd:.35})],
 // 127 Panfilov: the first House of Government, yellow plaster in several blocks
 [...at(166,40),academy()],[...at(260,30),academy({h:13,shape:2,wall:'#d3c07a',sd:.32})],[...at(204,80),academy({lv:4,h:14,wall:'#dccb8a',sd:.28})],[...at(195,46),academy({h:12,shape:0,wall:'#d5c37e',sd:.34})],
 [...at(213,63),academy({lv:1,h:3.4,shape:0,k:8})],[...at(224,85),academy({lv:1,h:3.4,shape:0,k:8})],[...at(213,47.5),academy({lv:1,h:3.4,shape:0,k:8,wall:'#c9ba84'})],
 // 129 Panfilov: nine storeys of sand-coloured panels, drawn windows and the net of pipes are below; the clad podium
 [...at(203,-30),{lv:9,kind:4,k:4,sd:.5,h:29.4,shape:0,wall:'#b8a382',roof:'#a8a295'}],
 [...at(188,-20),{lv:1,kind:4,k:12,sd:.6,h:4.2,shape:0,wall:'#b7b3a8',plinth:C('#6d6a64'),roof:'#aaa498'}],
 // the small houses of its yard
 [...at(224,-48),low({lv:2,kind:4,h:7.4,wall:'#a9917b',roof:'#6d4b43'})],[...at(253,-44),low({kind:4,wall:'#cfcabd',roof:'#a9adad'})],[...at(262,-21),low({wall:'#bcae90',roof:'#75685c'})],[...at(245,4),low({wall:'#c4b48f',roof:'#6f675d'})]];

// ---------------------------------------------------------------- ground: the walk between the two halves has four green islands, the yard of 56 is asphalt up to the house
const ISLES=[[20,30.5],[39,63],[72,78.4],[81.4,87.6]];
export const inlay=[[2,ring(15.4,86.4,8.5,10.7),null,true],...ISLES.map(([a,c])=>[0,[at(a+.8,5.4),at(c-.6,5.4),at(c,6),at(c,9.7),at(c-.6,10.3),at(a+.8,10.3),at(a,9.7),at(a,6)]])];
export const wide=[ring(40.4,83.4,-36.2,-48.6)];

// ---------------------------------------------------------------- trees: small spruces beside the pools instead of old elms, low shrubs on the islands
export const clear=[ring(26.6,34.8,31,60.6),ring(67.6,70,8.6,10.8),ring(214.5,254.6,-15.4,-37.8)];
export const trees=[
 ...[[28.7,26.4,4.4],[29,29.9,5.2],[28.6,33,4.8],[28.8,36.5,3.7],[29,43,5.6],[28.7,46.4,4.9],[28.9,49.5,5.9],[28.6,56,4.2],[33.9,26,5.3],[34.2,29.4,4.1],[33.8,36,5.7],[34.1,39.2,5],[33.9,42.7,4.5],[34.2,45.8,6.1],[33.8,52.6,4.8],[34,55.8,5.4]].map(([a,b,h])=>[...at(a,b),h,3]),
 // two young spruces at the north wall of 135
 [...at(29.6,-14.7),3.1,3],[...at(33.8,-14.4),2.6,3],[...at(75.2,8.3),9.4,'elm'],
 ...[[21.4,8.9,1.1],[22.8,7,.9],[24.3,8.8,1.2],[26.4,7.4,1],[28.2,8.9,1.3],[29.3,6.9,.8],[40.3,7.1,1],[41.6,8.6,1.2],[44.7,7.2,.9],[46.3,8.8,1.1],[48.2,6.8,1.3],[50.1,8.2,.9],[54,7,1.2],[55.8,8.7,1],[57.6,7.3,.8],[59.2,8.5,1.2],[62,7.2,1],[73.2,6.9,1.1],[77.2,7,.9],[82.8,7,1.2],[84.4,6.6,.8],[86.6,7.4,1]].map(([a,b,h])=>[...at(a,b),h,4])];
export const lamps=[[...at(24.6,-12.6),1.476,0]];

// ---------------------------------------------------------------- parked cars from the satellite: the court of the academy, the bare lot behind the exchange, the yard of 56
const NS=[-U[1],U[0]],car=(a,b,v=NS)=>[...at(a,b),...v];
const COURT=[[250.4,40.3],[247.6,40.5],[238.8,40.2],[236,40.4],[231,40.1],[223.2,40.4],[218.2,40.2],[214.6,40.5]],COURT2=[[249.4,34.4],[239.6,33],[234,28.2],[225.4,28.8],[219.4,33.3]];
export const cars=[...COURT.map(p=>car(...p)),...COURT2.map(([a,b],i)=>car(a,b,i%2?NS:U)),
 ...[[252.2,-18.4],[249.5,-18.8],[244.4,-19.2],[241.3,-19],[229.8,-18.5],[226.6,-18.9]].map(p=>car(...p)),car(245,-30.4,U),car(224.6,-29,[-.8,.6]),
 ...[[77,-41.4],[73.7,-41.8],[62.7,-41.5],[59.8,-41.2],[54.2,-41.6],[51.1,-41.3]].map(p=>car(...p))];

// ---------------------------------------------------------------- the pools at 127 are four squares behind one granite rim
const PA=[18.2,27.3],PB=[27.8,35.1,42.4,49.7,57];
export const fences=[{kind:5,h:.5,P:[at(PA[0],PB[0]),at(PA[1],PB[0]),at(PA[1],PB[4]),at(PA[0],PB[4]),at(PA[0],PB[0])]}];

// ---------------------------------------------------------------- picture
const PIPE=[.4,.42,.44],BALL=[.5,.52,.54],RIM=[.46,.48,.5],SLIT=[.035,.045,.055],SEAM=[.27,.215,.14],GRANITE=C('#74443a'),STONE=[.3,.28,.25],BLUE=C('#23335e'),DRAIN=[.36,.35,.32];
/** heights of the crossings of the net: even below, taller at the three office floors */
const LEVEL=[0,1,2,3,4,5,6,7,8].map(j=>4.4+j*2.05).concat([23.4,26,28.6]);
/** one side of the net of pipes: from u0 to u1 along the wall, n rhombs across; down = two more rows to the ground */
function net({S,rod},W,u0,u1,n,down=false){
 const H=down?[-1,1.7,...LEVEL]:LEVEL,m=H.length-1,bend=m-3,d=(u1-u0)/n/2,o=.85,p=(i,j,k=o)=>W.at(u0+i*d,H[j],k),pipe=(a,b)=>rod(S.met,a,b,.105,PIPE);
 // a pipe runs straight until the edge of the wall or the row where the net gets taller
 for(const g of[-1,1])for(const[j0,j1]of[[0,bend],[bend,m]])for(let i=0;i<=2*n;i++)for(let j=j0;j<j1;j++){
  if((i+j)%2||j>j0&&i!==(g>0?0:2*n))continue;const l=Math.min(j1-j,g>0?2*n-i:i);if(l>0)pipe(p(i,j),p(i+g*l,j+l))}
 // balls at the crossings: four small faces, and a short arm to the wall at every fourth row
 for(let j=0;j<=m;j++)for(let i=j%2;i<=2*n;i+=2){const c=p(i,j,o+.24),r=.2,q=[[-r,0],[0,-r],[r,0],[0,r]].map(([a,b])=>W.at(u0+i*d+a,H[j]+b,o+.02));for(let k=0;k<4;k++){const a=q[k],b=q[(k+1)%4],s=[[-1,-1],[1,-1],[1,1],[-1,1]][k];S.met.quad(a,b,c,c,[(W.nx-W.nz*-s[0]*.7)/1.41,s[1]*.5,(W.nz-W.nx*s[0]*.7)/1.41],null,BALL)}
  if(j%4===2&&i>0&&i<2*n)rod(S.met,p(i,j,0),p(i,j),.06,PIPE)}}
/** what is on the panels behind the net: narrow slits up to the sixth floor, broad windows on the three above, seams of the panels, the clad edge of the roof */
function panels({S},W,n,{from=0,foot=4.6}={}){
 const c=W.L/n;for(let i=from;i<n;i++){const u=(i+.5)*c;if(i%2===0)W.B(S.gl,u,(foot+19.4)/2,.03,.7,19.4-foot,.06,SLIT);for(const h of[21.4,24.6,27.45])W.B(S.gl,u,h,.03,c*.66,1.75,.06,SLIT)}
 for(let j=2;j<9;j++)W.B(S.trim,W.L/2,.7+3.19*j-.15,.012,W.L,.07,.024,SEAM)}
export function draw(kit){
 const{S,X,Z,here,y,box}=kit;
 const T=at(203,-30),D=at(188,-3),V=at(27,-40),R=at(22,-86);
 const wall=walls(kit,{
  exE:[...T,-677.5,878.5,-681.8,829.8],exN:[...T,-681.8,829.8,-702.3,831.6],exS:[...T,-698.3,880.4,-677.5,878.5],exW:[...T,-701,849.7,-698.3,880.4],exWn:[...T,-702.3,831.6,-701.3,844],stairs:[...T,-710.4,843.9,-709.7,851.5],
  podN:[...D,-675.3,822.8,-702.9,825.1],podE:[...D,-672.4,856.3,-675.3,822.8],
  peachE:[...V,-506.9,860.4,-510.1,824.1],peachN:[...V,-510.1,824.1,-542.3,826.7],
  redE:[...R,-497.3,911,-500.6,873.1],redN:[...R,-500.6,873.1,-513.4,874.2],
  wing:[...at(260,30),-758.5,814.7,-744.5,813.4],wingE:[...at(260,30),-744.5,813.4,-747.1,785.9]}).wall;
 // ---- the exchange
 {const E=wall('exE');if(E){
  panels(kit,E,14,{from:3});net(kit,E,-.85,E.L+.85,14);
  // the glass over the stairs of the main front, the full height, and the balcony added on the fourth floor
  E.B(S.gl,5.2,16.4,.05,4.2,23.6,.1,SLIT);for(let j=2;j<9;j++)E.B(S.met,5.2,.7+3.19*j,.12,4.3,.16,.08,RIM.map(v=>v*.6));
  E.B(S.trim,E.L-9.5,10.7,1.15,6.4,1.15,2.3,[.4,.38,.33])}
  for(const[k,n]of[['exN',6],['exS',6]]){const W=wall(k);if(W){panels(kit,W,n);net(kit,W,-.85,W.L+.85,n)}}
  {const W=wall('exW');if(W){panels(kit,W,9,{foot:1.4});net(kit,W,0,W.L+.85,9,true)}}{const W=wall('exWn');if(W){panels(kit,W,4,{foot:1.4});net(kit,W,-.85,W.L,4,true)}}
  {const W=wall('stairs');if(W)W.B(S.gl,W.L/2,15,.04,1.5,25,.08,SLIT)}
  for(const[k,a,b]of[['exE',1.15,1.15],['exN',1.15,1.15],['exS',1.15,1.15],['exW',0,1.15],['exWn',1.15,0]]){const W=wall(k);if(W)W.B(S.met,(W.L+b-a)/2,29.35,.55,W.L+a+b,1.35,1.2,RIM)}
  for(const k of['podN','podE']){const W=wall(k);if(W){W.B(S.met,W.L/2,3.85,.12,W.L+.2,.8,.26,RIM.map(v=>v*.9));W.B(S.met,W.L/2,.35,.05,W.L,.7,.1,[.14,.14,.14])}}}
 // ---- 135: the dark blue cover over the door to the avenue, rain pipes, air conditioners at the corner
 {const W=wall('peachE');if(W){const u=18.9;W.B(S.met,u,3.45,.95,5.4,1.05,1.9,BLUE);for(const g of[-1,1])W.B(S.met,u+g*2.45,1.4,1.7,.16,3.2,.16,BLUE);
   for(const v of[.5,W.L-.5])W.B(S.met,v,3.5,.1,.13,7.4,.13,DRAIN);W.B(S.met,W.L-1.7,4.7,.2,.85,.58,.34,[.42,.42,.4])}
  const N=wall('peachN');if(N)for(const v of[.4,N.L*.52])N.B(S.met,v,3.5,.1,.13,7.4,.13,DRAIN)}
 dressed(kit,wall,[['redE',C('#a5503f'),C('#6a3a30')],['redN',C('#a5503f'),C('#6a3a30')]]);
 // ---- the wing of the academy: zinc rain pipes at its corners
 for(const k of['wing','wingE']){const W=wall(k);if(W)for(const v of[.45,W.L-.45])W.B(S.met,v,5.2,.12,.16,10.8,.16,[.3,.32,.33])}
 // ---- the pools: rims, and a low stone table in the middle of every square
 const slab=(a,b,l,h,w,top,c)=>{const[x,z]=at(a,b);if(here(x,z))box(S.trim,x-X,y(x,z)+top-h/2,z-Z,U[0],U[1],l,h,w,c,true)},am=(PA[0]+PA[1])/2,al=PA[1]-PA[0];
 for(const b of PB)slab(am,b,al+.5,1.1,.5,.46,GRANITE);
 for(let i=0;i<4;i++){const b=(PB[i]+PB[i+1])/2,l=PB[i+1]-PB[i];for(const a of PA)slab(a,b,.5,1.1,l,.45,GRANITE);slab(am,b,3.4,1,3.4,.3,STONE);slab(am,b,1.7,.5,1.7,.5,GRANITE)}
 // ---- the exit to Nazarbayev: give way and turn right, steel posts along the kerb
 const place=streetObjects(kit,at,U);yieldSign(place(7.2,-3.6),{g:1});steelPosts(place,[[9,-3.5],[10.7,-3.5],[12.4,-3.5],[14.3,-3.5]]);
}
