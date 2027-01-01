// Zone republic: Abai avenue, piece 1 of 34: Dostyk avenue to Shokan Valikhanov street, both sides, 277 m.
// a = metres west from the crossing with Dostyk (303, 1750), b = metres north of the line (303, 1750) - (27, 1776); kerbs and walks from the map.
// South side: the corners belong to republic-dostyk-north.js (Dostyk house 'Abai 2', Abai 2) and republic-abai.js (KIMEP 4 at Valikhanov); the wing, the link and the long Valikhanov house are drawn here from the same pictures.
// Looked at: KartaView 6315993 and 6315961 (7 November 2022), 5986601 (26 August 2022, Dostyk), satellite Esri (no date). In every drive the north side is hidden behind the median trees: storeys and colours of 1, 15, 17, 17a are from OpenStreetMap, the year 1969 of 17 and the green wall from 2GIS, the reconstruction of 1 of 2021 from the city press; no street photograph of the north-side fronts was found.
// Not shown: the back walls and courts, the skylights of the red roof of 4, the words of the shop signs (generic names only).
import {C,r2,tools} from './republic-parts.js';
import {five,stalin,door,bench,bin,roadSign,board,streetObjects} from './street-kit.js';
const O=[303,1750],LEN=Math.hypot(276,26),U=[-276/LEN,26/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const EAST=84.7,WEST=264.7;

// ---------------------------------------------------------------- houses
const P15=at(90,58),P17=at(233,66),P17A=at(200,55),P1=at(36,74),P1P=at(36,100),PA2W=at(98,-30),PA2L=at(117,-24),PA4=at(170,-28);
export const houses=[
 // north side: 15 is the yellow three-storey of the fifties, 17 the brick five-storey of 1969 with a one-storey row of shops 17a in front of it, 1 the five-storey house of social services (renewed 2021)
 [...P15,stalin({lv:3,h:11.3,wall:'#e1d441',sd:.42,shape:1,roof:'#939999',plinth:'#7b6d5c'})],
 [...P17,five('brick',{lv:5,h:16.6,wall:'#a09988',sd:.34,shape:0,roof:'#7b7b7b',plinth:'#736b61'})],
 [...P17A,{lv:1,kind:1,k:15,sd:.24,wall:'#d1d1d1',h:4.1,shape:0,roof:'#a6a6a6',plinth:C('#85837d')}],
 [...P1,stalin({lv:5,h:15.8,kind:4,wall:'#cfc9ab',sd:.5,shape:0,roof:'#7d7d7d',plinth:'#6a655d',bare:true})],
 // the outer part of the map repeats the same slab: drop it, the inner house takes its look
 [...P1P,{gone:true,pass:true}],
 // south side: the wing of the 1954 white house, the glazed link of 1978, the long Valikhanov house with a cream classical front and a red roof
 [...PA2W,{lv:5,h:16.8,kind:4,k:15,sd:.2,wall:'#cbc7b9',shape:1,roof:'#978f8b',plinth:C('#6f746c'),bare:true}],
 [...PA2L,{lv:3,h:9,kind:4,k:8,sd:.5,wall:'#c9c5b6',shape:0,roof:'#918f89',plinth:C('#6f746c'),bare:true,pass:true}],
 [...PA4,{lv:3,h:11.6,kind:4,k:15,sd:.2,wall:'#d0c9b6',shape:0,roof:'#9a5e45',plinth:C('#7c7d75'),bare:true}]
];

// ---------------------------------------------------------------- shops of the north side (generic names, no marks)
const F17A=a=>52+(a-141)/119+.35,F15=a=>49+(a-48)/84+.35;
export const fronts=[
 // 17a: the row of cafes and shops along Abai; from the places of the map (addresses 15, 17, 17a), names replaced by ordinary words
 door(at(150,F17A(150)),3),door(at(160,F17A(160)),15),door(at(171,F17A(171)),1),door(at(183,F17A(183)),65),door(at(194,F17A(194)),3),
 door(at(204,F17A(204)),2),door(at(216,F17A(216)),2),door(at(227,F17A(227)),15),door(at(237,F17A(237)),40),door(at(247,F17A(247)),0),door(at(256,F17A(256)),5),
 // 15: fast food at the corner of Dostyk, rental and the dentist
 door(at(50,F15(50)),3),door(at(55,F15(55)),33),door(at(75,F15(75)),14)
];

// ---------------------------------------------------------------- the open ramps of the underpass at Dostyk (no roof in the pictures)
function openRamp(p,U,l,w,{deep=2.7,stone=C('#8a5a48'),tile=C('#8f8a7f')}={}){
 const at2=(u,v)=>r2([p[0]+U[0]*u-U[1]*v,p[1]+U[1]*u+U[0]*v]),box=(d,e=d)=>[at2(-l/2-d,-w/2-d),at2(l/2+e,-w/2-d),at2(l/2+e,w/2+d),at2(-l/2-d,w/2+d)],pit=box(0);
 return{pit,apron:box(.6,.6),rim:{kind:5,h:1.0,P:[at2(l/2,-w/2-.2),at2(-l/2-.2,-w/2-.2),at2(-l/2-.2,w/2+.2),at2(l/2,w/2+.2)]},draw(kit){
  if(!kit.here(...p))return;const{S,X,Z,y,rod}=kit,{quad}=tools(kit),B=kit.box,Y=y(...p),W=(u,v,h)=>{const q=at2(u,v);return[q[0]-X,Y+h,q[1]-Z]},g=(u,v)=>y(...at2(u,v))-Y,D=(u,v,h=0)=>[U[0]*u-U[1]*v,h,U[1]*u+U[0]*v],face=(m,P,n,c)=>quad(m,...P.map(q=>W(...q)),D(...n),c),k=v=>c=>c.map(q=>q*v),a=l/2,b=w/2,hy=u=>g(u,0)-deep*(a-u)/(2*a);
  // the floor and the two side walls of the ramp
  const N1=8;
  for(let i=0;i<N1;i++){const u0=a-2*a*i/N1,u1=a-2*a*(i+1)/N1,h0=hy(u0),h1=hy(u1);
   face(S.trim,[[u0,-b,h0],[u0,b,h0],[u1,b,h1],[u1,-b,h1]],[0,0,1],k(i%2?.68:.74)(tile));
   for(const s of[-1,1]){const q0=g(u0,s*b)+.01,q1=g(u1,s*b)+.01;face(S.trim,[[u0,s*b,h0],[u1,s*b,h1],[u1,s*b,q1],[u0,s*b,q0]],[0,-s],k(.62+.08*((i+s)%2))(stone))}
  }
  // the dark way under the avenue at the deep end
  const lo=hy(-a),hi=g(-a,0);
  face(S.trim,[[-a+.01,-b+.35,lo+.02],[-a+.01,b-.35,lo+.02],[-a+.01,b-.35,hi-.45],[-a+.01,-b+.35,hi-.45]],[1,0,0],k(.78)(tile));
  face(S.met,[[-a+.02,-b+.62,lo+.05],[-a+.02,b-.62,lo+.05],[-a+.02,b-.62,hi-.6],[-a+.02,-b+.62,hi-.6]],[1,0,0],[.02,.022,.024]);
  // brown stone parapets with a pale cap and a steel rail, on the ground of each piece
  const wall=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),m=Math.max(1,Math.round(L/2.4)),t=D((u1-u0)/L,(v1-v0)/L);for(let i=0;i<m;i++){const f=(i+.5)/m,u=u0+(u1-u0)*f,v=v0+(v1-v0)*f,h=g(u,v),s=.94+.12*kit.hash(u*3+p[0],v*3,97);B(S.trim,...W(u,v,h+.48),t[0],t[2],L/m-.02,.96,.3,stone.map(c=>c*s),true);B(S.trim,...W(u,v,h+.99),t[0],t[2],L/m,.08,.38,[.3,.28,.25],true)}};
  for(const s of[-1,1])wall(a,s*(b+.17),-a-.32,s*(b+.17));wall(-a-.17,-b-.32,-a-.17,b+.32);
  for(const s of[-1,1]){const v=s*(b+.17),m=Math.max(1,Math.round(l/2.2));for(let i=0;i<=m;i++){const u=a-2*a*i/m,h=g(u,v)+.95;rod(S.met,W(u,v,h),W(u,v,h+.46),.024,[.5,.51,.52])}
   for(const hh of[.16,.3,.44]){for(let i=0;i<m;i++){const u0=a-2*a*i/m,u1=a-2*a*(i+1)/m,q0=g(u0,v)+.95+hh,q1=g(u1,v)+.95+hh;rod(S.met,W(u0,v,q0),W(u1,v,q1),.022,[.53,.54,.55])}}}
 }};
}
const RAMP_S=openRamp(at(23.5,-8.5),U,15.8,2.8),RAMP_N=openRamp(at(26.05,28.7),U,12.7,2.6);

// ---------------------------------------------------------------- ground, fences
/** the teal panel wall along the KIMEP frontage; drawn below, solid by fences kind 5 */
const FENCE_B=-12.55,FENCE_A=[119,244];
export const inlay=[RAMP_S.pit,RAMP_N.pit].map(p=>[null,p]);
export const shut=[RAMP_S.pit,RAMP_N.pit];
export const clear=[RAMP_S.apron,RAMP_N.apron];
export const fences=[RAMP_S.rim,RAMP_N.rim,{kind:5,h:2.0,P:[at(FENCE_A[0],FENCE_B),at(FENCE_A[1],FENCE_B)]}];

// ---------------------------------------------------------------- trees at KIMEP (spruces from the pictures)
const SPRUCE=[[148,-17.8,8.2],[158,-18.0,9.5],[178,-17.4,7.2],[185,-17.8,9.8],[193,-17.5,8.0],[201,-18.1,10.6],[210,-17.6,7.6],[219,-17.9,11.0],[229,-17.5,9.2],[238,-17.9,8.4]];
export const trees=SPRUCE.map(([a,b,h])=>[...at(a,b),h,3]);

// ---------------------------------------------------------------- things, signs
export const things=[
 bench(at(20.4,44.3),176),bench(at(33.9,45.1),178),bench(at(17.2,57.3),90),bin(at(19.4,48.6),0),bin(at(18.2,56.3),0),bin(at(18.3,78.1),0),
 bench(at(177.3,-8.0),356),bench(at(186,-10.3),356),bin(at(188.6,-10.3),356),bench(at(233.2,-10.4),356),bin(at(235.8,-10.4),356)
];
export const boards=[board(at(242.5,-4.6),EAST,3,2)];

// ---------------------------------------------------------------- the picture
const CREAM=C('#d0c9b6'),TRIM=C('#ded9ca'),BASE=C('#787b72'),OCHRE=C('#b57f4d'),RAIL=C('#dbd6c8'),GLASS=[.035,.055,.07],
 PALE=C('#cbc7b9'),PALE_T=C('#dedbd0'),PALE_B=C('#6e746c'),TEAL=C('#5d9389'),TEAL_P=C('#6b9a91'),TEAL_C=C('#7aa79e');
function classic(kit,hx,hz,P){const{S,rod}=kit,{faces,arch}=tools(kit),{wall,trim,base}=P;
 for(const W of faces(hx,hz,2,()=>true)){const w=W.L,H=P.H;
  W.G(0,w,0,H+.4,wall,.20,S.trim);
  if(base)W.G(0,w,0,P.baseH||1.05,base,.215,S.trim);
  if(P.attic)W.G(0,w,P.attic[0],P.attic[1],P.attic[2],.21,S.trim);
  const n=Math.max(1,Math.round(w/P.bay)),b=w/n;
  for(let i=0;i<=n;i++){const u=Math.min(w-.15,Math.max(.15,i*b));W.B(S.trim,u,(P.pil[0]+P.pil[1])/2,.23,P.pilW,P.pil[1]-P.pil[0],.30,trim)}
  for(let i=0;i<n;i++){const u=(i+.5)*b;for(const r of P.rows){
   if(r[0]==='a'){const[,h0,h1,ww]=r;arch(W,u,h0,ww,h1-h0-ww/2,GLASS,trim,.255);W.B(S.trim,u,h0-.12,.245,ww+.45,.18,.26,trim)}
   else{const[,h0,h1,ww]=r;W.G(u-ww/2,u+ww/2,h0,h1,GLASS,.245,S.met);
    for(const g of[-1,1])W.B(S.trim,u+g*(ww/2+.07),(h0+h1)/2,.25,.16,h1-h0+.3,.16,trim);
    W.B(S.trim,u,h1+.1,.25,ww+.5,.2,.2,trim);W.B(S.trim,u,h0-.1,.25,ww+.44,.16,.22,trim)}}}
  for(const[y,hh,ww]of P.bands||[])W.B(S.trim,w/2,y,.27,ww==='full'?w+.12:ww,hh,.42,trim);
  if(P.cap)W.B(S.trim,w/2,P.cap[0],.27,w+.18,P.cap[1],.5,trim);
  if(P.railing){const y0=P.railing,y1=y0+.8;for(let u=.3;u<w;u+=.62)W.B(S.met,u,(y0+y1)/2,.26,.07,y1-y0,.07,P.rail);W.B(S.trim,w/2,y1+.05,.26,w,.1,.18,P.rail);W.B(S.trim,w/2,y0+.03,.26,w,.08,.16,P.rail)}
 }
}
export function draw(kit){const{S,X,Z,y,here,rod,box:B}=kit,{faces,quad,post}=tools(kit),place=streetObjects(kit,at,U);
 RAMP_S.draw(kit);RAMP_N.draw(kit);
 // ---- KIMEP house 4 (Abai 4): the long cream classical of 1978, tall arched windows, ochre fascia and a white rail on the roof
 classic(kit,PA4[0],PA4[1],{H:11.25,wall:CREAM,trim:TRIM,base:BASE,baseH:1.1,attic:[9.44,10.62,OCHRE],bay:4.35,pil:[1.1,9.02],pilW:.55,rows:[['r',1.45,3.95,1.35],['a',4.85,8.05,1.45]],bands:[[4.33,.18,'full'],[8.55,.32,'full'],[9.17,.5,'full']],cap:[10.78,.22],railing:10.98,rail:RAIL});
 // ---- the wing of the Dostyk house (Abai 2): white and grey classical, four rows of tall windows, hipped grey roof
 classic(kit,PA2W[0],PA2W[1],{H:16.2,wall:PALE,trim:PALE_T,base:PALE_B,baseH:1.1,bay:4.15,pil:[1.1,14.45],pilW:.62,rows:[['r',1.55,4.55,1.55],['r',5.2,8.1,1.55],['r',8.75,11.65,1.55],['a',12.35,15.25,1.5]],bands:[[14.55,.48,'full'],[15.55,.25,'full']],cap:[15.95,.34]});
 // ---- 17a: a low grey shop row under a plain fascia; signs and display windows come from fronts
 for(const W of faces(P17A[0],P17A[1],4,()=>true)){
  W.B(S.trim,W.L/2,3.68,.09,W.L,.34,.2,C('#b3b0a8'));W.B(S.trim,W.L/2,3.93,.11,W.L,.1,.26,C('#8f8d87'));
  W.G(0,W.L,0,.36,C('#9d9b95'),.07,S.trim);
 }
 // ---- house of social services 1: a glass entrance with a flat dark canopy and two posts on the south end
 {const W=faces(P1[0],P1[1],8,(x,z,N)=>N[1]>.8)[0];if(W){const u=W.L/2;
  W.G(u-3.6,u+3.6,.25,3.55,[.04,.06,.072],.12,S.met);for(const e of[-2.4,-.8,.8,2.4])W.B(S.met,u+e,1.9,.15,.1,3.3,.12,C('#33383a'));
  W.B(S.trim,u,3.72,.55,8.6,.24,1.35,C('#b9b3a2'));W.B(S.met,u,3.9,.9,8.8,.12,1.5,C('#3a3d3e'));
  for(const e of[-3.7,3.7])W.B(S.met,u+e,1.9,1.0,.18,3.8,.18,C('#7d7c77'))}}
 // ---- the teal boundary wall before KIMEP along the south walk
 {const [x0,z0]=at(FENCE_A[0],FENCE_B),[x1,z1]=at(FENCE_A[1],FENCE_B),L=Math.hypot(x1-x0,z1-z0),tx=(x1-x0)/L,tz=(z1-z0)/L,n=Math.round(L/2.6);
  for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;if(!here(x,z))continue;const Y=y(x,z);B(S.trim,x-X,Y+1.0,z-Z,tx,tz,L/n-.03,1.96,.18,i%2?TEAL:TEAL.map(v=>v*.94),true)}
  for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;if(!here(x,z))continue;const Y=y(x,z);B(S.trim,x-X,Y+1.04,z-Z,tx,tz,.16,2.1,.28,TEAL_P,true);B(S.trim,x-X,Y+2.13,z-Z,tx,tz,.22,.12,.34,TEAL_C,true)}}
 // ---- signs: bus stops at 81 and 98, parking before KIMEP
 roadSign(place(94.6,-6.9),{kind:'bus',g:1});roadSign(place(84.8,27.3),{kind:'bus',g:-1});roadSign(place(61,-7.6),{kind:'parking',g:1});
}
