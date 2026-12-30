// Abai, Zhetysu 2 and 3 opposite Mamyr 4. KartaView 5948905 and 7627673, August 2022 and 2023.
import {O,SHOP} from './kit.js';
import {C,r2} from './republic-parts.js';
import {trolley,unhang} from './opera-kit.js';
import {door,bench,bin,board,streetLamp,streetObjects,roadSign,signalPost,framePlate,roadPaint,walls,displayWindow,awning,towerFront} from './street-kit.js';
const L=Math.hypot(333,126),U=[-333/L,126/L],N=[-U[1],U[0]];
const at=(a,b)=>r2([-8561+U[0]*a+N[0]*b,4404+U[1]*a+N[1]*b]);
// The survey chord drifts nearly fourteen metres away from the kerb over this block.
const edge=(a,d)=>at(a,-16+.039*a+d);
const strip=(a,b,c,d)=>[edge(a,c),edge(b,c),edge(b,d),edge(a,d)];
const office=(lv,k,wall,sd,roof='#858687')=>({kind:4,lv,h:lv*3.3+.5,k,wall,sd,roof,shape:0,plinth:'#64615e',balconies:false});
const cottages=[
 [1,-84,'#af8069','#726359'],[31,-77,'#c9977c','#a45745'],
 [43,-78,'#b49279','#767970'],[72,-75,'#d0b596','#777d73'],[89,-78,'#b99978','#5b5048'],
 [121,-73,'#ccb096','#485c50'],[184,-77,'#d5b68f','#a45543'],[225,-73,'#d2ad89','#a35e49'],
 [254,-68,'#b89678','#a35240',1],[287,-72,'#d5c3a6','#316444'],[304,-70,'#bd9577','#9e5441'],
 [323,-74,'#c7ae92','#8f5141'],[352,-69,'#d6b797','#ad614d']
];
export const houses=[
 // The three low neighbouring commercial buildings, then the two office blocks.
 [...at(6,35),SHOP(2,'#b79d83',{shape:1,roof:'#726d67',shops:0})],
 [...at(28,36),office(2,12,'#d7cabe',.45)], [...at(48,36),office(2,7,'#c6b69e',.23)],
 [...at(16,-2),SHOP(1,'#65544b',{h:3.7,shops:0,shape:0})],
 [...at(73,40),office(5,5,'#c1bba7',.36)], [...at(109,42),office(6,7,'#d9cfba',.68)],
 [...at(134,46),SHOP(1,'#96938a',{shops:0,roof:'#737e7b'})],
 // Zhetysu 3: long dining hall, low neighbour, seven-level Aspan, retail strip and Fortune.
 [...at(181,42),SHOP(1,'#b89779',{h:5.1,shape:2,roof:'#838b89',shops:0})],
 [...at(233,38),office(2,4,'#c5ad97',.6,'#696967')],
 [...at(257,45),office(7,7,'#cfceca',.16,'#515558')],
 [...at(294,40),office(2,12,'#c1b297',.34)], [...at(313,50),office(3,4,'#cebfa9',.63)],
 [...at(301,11),SHOP(1,'#bcb3a1',{h:4.45,shops:0,shape:0,roof:'#686966'})],
 [...at(319,20),SHOP(1,'#958878',{shops:0,shape:0})],
 [...at(340,25),SHOP(2,'#d5c3aa',{h:7.7,shops:0,shape:0,roof:'#8f8a7f'})],
 [...at(150,-78),{...office(3,4,'#cdbd9f',.27,'#435f4e'),shape:1}],
 ...cottages.map(([a,b,wall,roof,lv=2])=>[...at(a,b),O(wall,{roof,lv,h:lv*3.1+1,k:13})])
];
export const fronts=[[16,-4.2,3],[25,26.35,10],[69,29.2,18],[77,29.5,5],[164,35.7,2],[209,38.6,15],
 [252,34.2,1],[284,7.56,1],[294,7.88,0],[304,8.21,3],[315,8.58,1],[339,16.5,3]].map(([a,b,k])=>door(at(a,b),k));
const pave=(a,b,c,d)=>[2,strip(a,b,c,d),null,true];
export const inlay=[
 // Keep the through footway behind the trees. The map also has short parallel strips against the kerb.
 ...[[7,26],[34,54],[208,218],[226,242],[249,265],[280,344]].map(([a,b])=>[0,strip(a,b,.8,6.6),null,true]),
 pave(12,20,10,16),pave(62,84,20,43),pave(94,128,34,45),pave(156,171,10,16),pave(157,219,38,49),
 pave(222,266,16,42),pave(280,324,9,13),pave(330,346,10,23),
 pave(14,17,-38,-24),pave(49,52,-38,-24),pave(74,77,-40,-24),pave(124,128,-40,-24),pave(134,138,-42,-24),pave(243,246,-42,-24)
];
export const clear=[strip(0,355,-33,17),strip(156,218,38,47),strip(222,266,16,42),strip(62,84,20,42),strip(94,128,34,43)];
const north=[[20,1.9],[48,1.6],[77,1.9],[107,1.8],[136,2.1],[167,2],[193,1.6],[226,2.2],[251,2.7],[283,1.8],[312,2],[340,1.7]];
const south=[[9,-26.8],[37,-27.1],[65,-26.8],[96,-26.7],[121,-27.4],[150,-28],[182,-29.3],[211,-29.4],[239,-29.5],[262,-29.7],[293,-30.3],[325,-29.8]];
export const lamps=[...north,...south].map(([a,d])=>streetLamp(edge(a,d),Math.atan2(N[1],N[0])+(d>0?Math.PI:0)));
const T=1,E='elm',S='street',K='oak';
const row=[
 [8,4,12,S],[11,2.8,17,T],[17,4.2,13,T],[24,3.8,9,E],[35,4,14,S],[43,2.7,16,T],[52,5,11,E],
 [66,4,13,S],[73,3.2,17,T],[81,4.8,12,S],[97,4.1,14,T],[104,2.9,11,K],[113,4.8,12,S],[120,3.3,9,E],[128,5,15,T],
 [133,2.5,10,K],[142,4,13,S],[158,4.2,16,T],[164,3.3,18,T],[179,4.5,17,T],[185,3.2,13,E],[190,5.3,9,K],
 [206,3.3,16,T],[214,5.1,10,E],[217,3.5,14,S],[229,4.1,12,K],[235,2.9,13,E],[241,4.5,11,S],[254,3.6,12,E],[263,4.4,8,K],
 [288,3.7,10,E],[296,4.3,12,S],[304,3.8,14,E],[310,5.2,11,K],[319,3.9,15,T],[325,4.6,18,T],[332,3.6,13,T],[337,4.1,10,S],
 [6,-30,4,E],[25,-29.3,5,K],[55,-28.7,6,E],[69,-30.1,14,T],[88,-28,5,E],[101,-30,4.6,K],[116,-29,6,E],
 [143,-31,6,E],[155,-30,9,S],[163,-29,11,E],[169,-31,9,K],[179,-29.5,12,E],[187,-30,14,T],[194,-28,10,S],
 [202,-31,9,E],[210,-30,11,K],[217,-28.6,10,S],[225,-30.5,12,E],[232,-29.7,9,E],[252,-30,9,K],[259,-31,10,S],
 [280,-30,12,E],[287,-31,10,K],[295,-30,8,E],[301,-32.5,11,S],[312,-30,12,E],[321,-28.8,10,K],[329,-31,11,S],[338,-29.4,9,E],[346,-31,10,K]
];
export const trees=row.map(([a,d,h,k])=>[...edge(a,d),h,k]);
const heading=(x,z)=>Math.atan2(x,-z)*180/Math.PI,front=heading(-N[0],-N[1]),east=heading(-U[0],-U[1]);
export const boards=[board(edge(83,2),east,3,2),board(edge(281,4.8),east,6,2)];
export const things=[bench(edge(158,14.2),front),bench(edge(160.6,14.2),front),bin(edge(156.4,14.1),front),bin(edge(162.1,14.2),front),
 ...[165,167.3,169.6].map(a=>[...edge(a,7.6),front,'rack'])];
const parked=(a,b,g)=>{const t=.07*Math.sin(a*1.35);return[...at(a,b),g*(N[0]*Math.cos(t)+U[0]*Math.sin(t)),g*(N[1]*Math.cos(t)+U[1]*Math.sin(t))]};
export const cars=[parked(65,20,1),parked(72.5,20.6,-1),parked(80.4,20.8,-1),
 parked(171,32.4,-1),parked(178,32.7,-1),
 parked(226,15.7,-1),parked(230,16.3,1),parked(239,16.5,1)];
const ink=roadPaint(edge);
export const marks=[...ink.letter(53,-1.7,1),...ink.letter(185,-1.8,1),...ink.letter(320,-1.75,1),
 ...[[45,-6,4,1.7,.32],[84,-2.1,2.5,1.1,.38],[127,-14,6,2,.3],[193,-7,4.3,1.6,.34],[237,-18,6,1.9,.37],[306,-5,4,1.4,.32]].flatMap(p=>ink.patch(...p)),
 ink.line([342,-.3],[342,-9.6],.42)];
const face=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
export function draw(kit){
 const place=streetObjects(kit,edge,U);
 for(const a of [171,178])roadSign(place(a,1.4),{g:a<174?-1:1});
 roadSign(place(178,-27.2),{g:1});
 signalPost(place(345,1.6),{arm:7.6});signalPost(place(345,-27.6),{arm:1.2,side:1});
 roadSign(place(345,1.6),{post:false,v:-6.3,h:5.85,w:1,g:-1});
 framePlate(place(345.46,-1.8),'sssr',{h:5.85,g:-1});
 for(const [posts,g] of [[north,-1],[south,1]])trolley(kit,posts.map(([a,d])=>[...edge(a,d),g,Math.abs(d+10.5)]),N[0]*g,N[1]*g,{arm:4.5});
 const {wall}=walls(kit,{row:face([301,11],[323.5,8.86],[279.99,7.42]),tower:face([257,45],[265.65,34.01],[247.37,34.31]),pizza:face([340,25],[346.05,16.64],[333.6,16.37])});
 const W=wall('row');
 if(W){
  W.B(kit.S.trim,W.L/2,4.03,.12,W.L,.64,.26,C('#a74a64'));
  for(const u of [3.7,14,24.5,34.5])displayWindow(kit,W,u,4.3,{trade:'cafe',bottom:.42,top:2.86});
 }
 const A=wall('tower');
 if(A){
  // Three dark window stacks set into the pale cladding of Aspan, not the generic office grid.
  unhang(kit,A,[[A.L/2,13.65,A.L,19.5]]);
  A.B(kit.S.trim,A.L/2,13.65,.06,A.L,19.5,.15,C('#cfceca'));
  towerFront(kit,A,{lv:7,h:23.6,bays:[[3.1,2.6],[9.14,4.2],[15.2,2.6]],glass:[.065,.09,.12],band:C('#353639')});
  for(const [u,h] of [[5.2,16],[6.36,10],[11.94,15],[13.2,10]])A.B(kit.S.trim,u,h,.17,.88,10,.12,C('#41454a'));
  awning(kit,A,A.L/2,5.2,3.56,1.35,C('#515357'))}
 const P=wall('pizza');if(P)awning(kit,P,P.L/2,9.8,3.65,1.1,C('#a44a38'));
}
