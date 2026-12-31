// Zone republic: Abai avenue between Seifullin avenue and Masanchi street, both sides, 276 m. Written by a = metres west of the crossing of Seifullin and b = metres north of the line (-1528, 1920) - (-1803, 1945): at(a, b). Kerbs: south near b = -5.5, lawn in the middle 8.5 to 11, north near 24.5; Amanheldy street enters from the north at a = 122 to 133.
// Looks from street photographs that were only looked at: KartaView 6315961 (7 November 2022, eastward on the southern half), 6330713 (12 November 2022, westward on the northern half), 6211417 (12 October 2022), 6046249 (6 September 2022) and 6330713 at the crossings; an aerial picture was not found.
// 32: the branch of Kazgidromet, a four-storey Stalin-era range of red plaster with white pilasters, a white cornice and a dark plinth (culttourism.ru, vlast.kz, 12 April 2019; the number and the walls on 6315961).
// 34: a long five-storey grey panel block with shops along the ground floor, from the yard drive at a = 101 to the Masanchi corner (2GIS lists Abaya 34 / Masanchi 96); the closed loggias are from 6315961. 69: the former Turksib hospital of 1950, three storeys of cream brick under a dark hipped roof, the wings and courtyards from the map, hidden by the tree belt in the pictures (2GIS, Wikipedia, informburo.kz).
// 65A, 92 and the deep houses of the block are completely screened by the trees in every picture: they get plain looks, no details are invented. The median is a kerbed lawn without an open ditch in all pictures (14, 19, 22), the map's ditch there is turned to grass. Format: README.md here.
import {C,r2,STEEL,DARK} from './republic-parts.js';
import {five,stalin,bench,bin,board,streetLamp,walls,panelJoints,balconyColumns,streetObjects,roadSign} from './street-kit.js';
const O=[-1528,1920],LEN=Math.hypot(275,25),U=[-275/LEN,25/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];
const WEST=264.7;

// ---------------------------------------------------------------- houses
export const houses=[
 // 32: Kazgidromet, red plaster between wide white pilasters
 [...at(55,-28),{...stalin({lv:4,h:13.7,wall:'#ae4f35',roof:'#5b5755',plinth:'#573a32',balconies:false,shape:0}),kind:4,sd:.42}],
 // 34: the long five-storey panel block of shops and flats, from the yard drive to Masanchi 96
 [...at(180,-25),five('panel',{lv:5,h:16.5,wall:'#8b8e8c',sd:.82,shape:0,roof:'#77756f',plinth:'#5b5752',balconies:false,shops:1})],
 // 69: the former hospital of Turksib, three storeys of cream brick, hipped dark roof
 [...at(200,90),{...stalin({lv:3,h:12,wall:'#d4c6a2',roof:'#5b514b',plinth:'#796b59',balconies:false,shape:1}),kind:4,sd:.35}],
 // 65A: two-storey restaurant building in the green belt, hidden by trees in every picture
 [...at(45,57),{lv:2,kind:1,k:3,sd:.45,wall:'#c6b596',h:7.8,shape:1,roof:'#6b4d43',plinth:'#6f6659'}],
 // the houses of the block behind the tree belt: plain, none of them is seen from the avenue
 [...at(68,82),{...stalin({lv:2,h:7.6,wall:'#d1c3a5',roof:'#69564a',plinth:'#7a6c5a',balconies:false,shape:1}),sd:.5}],
 [...at(89,124),{lv:2,kind:4,k:4,sd:.4,wall:'#c7bda7',h:8,shape:0,roof:'#75736d',plinth:'#6d6355'}],
 [...at(107,165),{...stalin({lv:2,h:7.6,wall:'#cfc2a3',roof:'#62564d',plinth:'#786a59',balconies:false,shape:1}),kind:4,sd:.45}],
 [...at(153,156),{...stalin({lv:3,h:11.4,wall:'#d7c9a7',roof:'#665a52',plinth:'#7d6f5c',balconies:false,shape:1}),kind:4,sd:.55}],
 [...at(32,160),{...stalin({lv:2,h:7.6,wall:'#cbbfa2',roof:'#6a5a4f',plinth:'#776a59',balconies:false,shape:1}),kind:4,sd:.4}],
 [...at(113,-57),{lv:3,kind:4,k:1,sd:.5,wall:'#c8bda5',h:11,shape:0,roof:'#74726d',plinth:'#6c6254',balconies:false}],
 [...at(215,-77),{lv:2,kind:4,k:4,sd:.4,wall:'#c5bba5',h:7.6,shape:0,roof:'#74726d',plinth:'#6b6254'}]];

// ---------------------------------------------------------------- ground
/** the median is a kerbed lawn in every picture; the map's open ditch in it is turned to grass */
export const lawn=[strip(22,252,5.5,13.5)];
/** the southern walk is paved from the kerb to the walls, the trees stand in pits in it; no grass or open ditch along the kerb in the pictures, the yard drive at a = 101 stays open */
export const inlay=[[2,strip(20,98.5,-8.6,-4.2),null,true],[2,strip(105.5,268,-8.6,-4.2),null,true]];

// ---------------------------------------------------------------- lamps and the trolley wires
/** the posts of the map and those added between them: roughly one every 30 m; all carry the trolley wires */
const POST_S=[[20,-6.3,1],[42,-6.15,1],[84.9,-6.1],[127.3,-5.9],[160,-5.65,1],[191.3,-5.4],[222,-5.4,1],[255.2,-4.85]],
 POST_N=[[8,25.3,1],[33.1,25],[66,24.65,1],[97,24.5],[138.1,24.1],[170,23.8,1],[202,23.4],[236,23.15,1],[269,22.9,1]];
export const lamps=[...POST_S.filter(p=>p[2]).map(p=>streetLamp(at(p[0],p[1]),-Math.PI/2-.09)),...POST_N.filter(p=>p[2]).map(p=>streetLamp(at(p[0],p[1]),Math.PI/2-.09))];

// ---------------------------------------------------------------- trees
// taller trees in the front garden of 32, between the walk and the wall
export const trees=[[30,-16.5,15,'street'],[44,-18,13,'elm'],[52,-15.5,17,'street'],[72,-18,12.5,'oak'],[80,-16,15.5,'street']].map(([a,b,...q])=>[...at(a,b),...q]);

// ---------------------------------------------------------------- things
export const things=[
 bench(at(73.2,35.2),178,'bench_cast'),bench(at(81.4,35.4),177,'bench_cast'),bin(at(83.4,35.4),177),
 bench(at(150.4,34.8),178,'bench_cast'),bench(at(158,35),179,'bench_cast'),bin(at(160,35),179),
 bin(at(221,-9.4),355)];
export const boards=[board(at(179,35.5),WEST,4,2),board(at(245,35.2),WEST,1,2)];

// ---------------------------------------------------------------- the picture
const H32_W=C('#d8d0bd'),EDGE=C('#4c4e50');
const WALL={
 h32:[...at(55,-28),...at(30.7,-25.5),...at(87.1,-24.9)],h32e:[...at(26,-28),...at(21,-24.4),...at(30.7,-24.3)],
 h34:[...at(180,-25),...at(107.7,-17.8),...at(252.5,-17.9)]};
/** bracket arms on the posts and the two wires of the trolley buses over each carriageway */
function wireLine(kit,list,dx,dz,dist){
 const{S,X,Z,here,y,rod,wire}=kit,atp=(p,o,h)=>[p[0]+dx*(dist-o)-X,y(p[0],p[1])+h,p[1]+dz*(dist-o)-Z],W=list.map(([a,b])=>at(a,b));
 W.forEach((p,i)=>{if(!here(p[0],p[1]))return;const q=[p[0]-X,p[1]-Z],Y=y(p[0],p[1]);
  rod(S.met,[q[0],Y+6.35,q[1]],atp(p,2.8,6.5),.04,STEEL);
  rod(S.met,[q[0],Y+7.5,q[1]],atp(p,4.6,6.45),.02,DARK);
  const n=W[i+1];if(n)for(const o of[3.2,3.8])wire(atp(p,o,6.1),atp(n,o,6.1),.15,.1,.13,3)});
}
export function draw(kit){const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 32: white pilasters between the bays, two white belts and the cornice, all a little dirty
 for(const k of['h32','h32e']){const W=wall(k);if(!W)continue;const n=Math.max(1,Math.floor((W.L-.9)/3)),bw=(W.L-.9)/n;
  for(let i=0;i<=n;i++){const u=Math.max(.3,Math.min(W.L-.3,.45+i*bw));W.B(S.trim,u,6.45,.06,.5,11.7,.12,H32_W)}
  W.B(S.trim,W.L/2,7.15,.08,W.L,.2,.16,H32_W);W.B(S.trim,W.L/2,12.55,.12,W.L+.2,.46,.26,H32_W);W.B(S.trim,W.L/2,13.32,.05,W.L,.42,.1,H32_W)}
 // ---- 34: joints and stains of the grey panels, closed loggias of grey, beige and white, the dark sheet edging
 {const W=wall('h34');if(W){panelJoints(kit,W,5,16.5,C('#7d807e'),.82,4);
  balconyColumns(kit,W,[1,4,8,11,15,19,22,26,29,33,37,40,43],{lv:5,h:16.5,colors:[C('#9b9b94'),C('#b4a88e'),C('#c5c2b6')],some:.82,seed:7});
  W.B(S.met,W.L/2,16.36,.2,W.L+.2,.2,.5,EDGE)}}
 // ---- the trolley wires of both carriageways
 wireLine(kit,POST_S.map(p=>[p[0],p[1]]),N[0],N[1],10.4);
 wireLine(kit,POST_N.map(p=>[p[0],p[1]]),-N[0],-N[1],11.6);
 // ---- bus stop flags
 roadSign(place(73.0,26.8),{kind:'bus',g:-1});roadSign(place(158.6,26.3),{kind:'bus',g:-1});roadSign(place(219.2,-6.2),{kind:'bus',g:1})}
