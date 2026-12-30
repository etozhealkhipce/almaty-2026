// Tole bi, Brusilovsky to Tlendiev. OSM footprints, KartaView 7187977 (May 2023),
// 6142089, 6312857 and 6349993 (autumn 2022). Distances west, then north of the south carriageway.
import {C,r2} from './republic-parts.js';
import {curtain} from './opera-kit.js';
import {walls,nine,door,board,bin,kiosk,gableAwning,streetObjects,deadTrack,awning,wallText,displayWindow,showcase,column,tinParapet,fillingStation,roadPaint} from './street-kit.js';
const U=[-349,94].map(v=>v/Math.hypot(349,94)),N=[-U[1],U[0]];
const at=(a,b)=>r2([-6212+a*U[0]+b*N[0],998+a*U[1]+b*N[1]]),ring=(...P)=>P.map(p=>at(...p));
const hall=(lv,h,wall,k=8,sd=.42)=>({kind:4,lv,h,wall,k,sd,shape:0,roof:'#86827b'});
export const houses=[
 [...at(65,-22),{...hall(2,9.7,'#c4b397',4),roof:'#774f40'}],
 [...at(140,-21),{...hall(4,13.7,'#497aa1',12,.7),bare:true}],
 [...at(208,-29),hall(2,7.3,'#b3a89a',3)],
 [...at(246,-23),{...hall(4,13.6,'#ad7960',12,.35),bare:true}],
 // The blue canopy is in front of the service building, not a third floor.
 [...at(292,-26),hall(1,4.4,'#c9c6b7',4,.3)],
 [...at(298,-46),hall(2,7.1,'#a69b90')],
 [...at(330,-34),hall(3,10.1,'#c8bfa9',4)],
 [...at(344,-30),hall(3,10.1,'#baae9b',4,.6)],
 [...at(118,40),{...hall(1,4.45,'#ad684a',3),kind:1,roof:'#524841',bare:true}],
 [...at(231,49),{...hall(2,7.6,'#d0c4ae',8,.2),kind:1,roof:'#774d3d'}],
 [...at(221,84),nine({wall:'#b4aa9c'})],[...at(236,73),nine({wall:'#b9ad97',sd:.52})],
 [...at(288,85),nine({wall:'#b69c81',sd:.8})]
];
export const fronts=[[54,-14.9,31],[95,-14.7,26],[132,-12.5,59],[159,-11.7,5],[245,-13.6,2],
 [104,36.2,19],[114,36,44],[124,35.8,19],[138,35.6,43],[219,43,4],[226,44,34]].map(([a,b,k])=>door(at(a,b),k));

// Keep the two original kerbs, the U-turn and the junctions. Replace the drains and the
// extra paths in the reservation; paving continues up to the shop walls, except at tree beds.
const mid=a=>12.05+Math.min(a,93)*.013-Math.max(0,a-120)*.011;
const runs=[[24,259],[279,339]],strip=(a,b,c,d)=>ring([a,c],[b,c],[b,d],[a,d]);
export const clear=[strip(11,350,-16,42),strip(92,152,42,45)];
export const inlay=[
 ...runs.map(([a,b])=>[12,strip(a,b,5,20),[73,65,52,245],true]),
 [2,ring([9,0],[354,0],[354,-10],[347,-10],[347,-23],[315,-24],[315,-20],[269,-20],[259,-14],[232,-14],[227,-18],[189,-25],[184,-12],[174,-12],[111,-14],[109,-16],[23,-16],[9,-7]),null,true],
 [2,ring([7,26],[353,24],[353,32],[339,34],[339,43],[330,43],[330,34],[319,34],[317,39],[271,39],[263,50],[212,42.7],[193,52],[181,43],[175,37],[98,37],[92,35],[7,34]),null,true],
 [0,strip(26,69,34,41),null,true],[0,strip(140,147,30.9,32.4)],
 [0,strip(152,165,31.2,33.6)],[0,strip(183,198,31.3,34.4)],
 [0,strip(277,311,30,33.7)],[0,strip(186,216,-8.7,-5.2)],[0,strip(247,258,-9,-5.8)],
 [0,strip(324,338,-10,-7.2)]
];
const poles=[31,58.5,89,116,146.5,177,208,238,254,286.5,315,335].map(a=>at(a,mid(a)));
export const median=[{x0:at(349,0)[0],x1:at(11,0)[0],a:Math.atan2(N[1],N[0]),at:poles}];
export const trees=[
 [27,38,10.7,'elm'],[33,36,8.2,'elm'],[36,40,13,'street'],[42,37,11.8,'oak'],[51,39,9.2,'elm'],[57,36.6,12.7,'street'],[61,39.7,8.3,'elm'],[68,38,11,'elm'],
 [141,31.5,1.3,4],[143.4,31.6,1,4],[153,32,8.3,'elm'],[159,32.6,12.3,'street'],[162.4,32,9.7,'elm'],
 [184.6,32.5,9.5,'elm'],[187,32,1.2,4],[189.2,32,1.5,4],[191,32,1.2,4],[194,33,13.2,'street'],
 [280,32,5.4,'elm'],[285.6,31.6,5,'elm'],[293,32.4,6.6,'elm'],[297.8,31.4,4.7,'elm'],[306,32,9.3,'street'],
 [188,-6.8,5.2,'elm'],[193,-7,7.6,'elm'],[201,-6.1,10.7,1],[212,-7.4,6.8,'elm'],
 [248,-7.4,13.4,1],[253,-6.8,8.7,'elm'],[257,-7.8,11.2,1],[326,-8.6,12.2,1],[334,-8.3,10.6,1]
].map(([a,b,...p])=>[...at(a,b),...p]);
export const boards=[board(at(19,35),255,3),board(at(273,32),255,1),board(at(340,31),255,6)];
export const things=[kiosk(at(23.5,33.6),165),bin(at(69,32),255),bin(at(151,-5),75)];
export const cars=[[31,-9,4],[34,-9.2,-2],[37.3,-9,174],[43,-8.7,5],[46,-9,2],[49.1,-9.1,181],[59,-9.3,175],[62.2,-9,1],[67.8,-9.2,7],
 [204,36,174],[207.4,36,5],[212.8,35.8,177],[239,37,4],[242.2,37.1,6],[246,37,182],[330,-14,4],[333.6,-14,176]].map(([a,b,g])=>[...at(a,b),Math.sin(g*Math.PI/180),-Math.cos(g*Math.PI/180)]);
const {patch,crack}=roadPaint(at);
export const marks=[...patch(48,27,15,.9,.42),...patch(161,23,5,1.2,.35),...patch(302,2,9,.86,.37),...crack([[117,1],[119,1.4],[121,1.1],[125,2.1]])];

// Seen from the street, left to right. The long market has two different elevations.
const edge=(...p)=>ring(...p).flat(),facades={
 market:edge([65,-22],[23.8,-15.1],[109.1,-14.6]),blue:edge([140,-21],[111.8,-13],[174,-11.3]),
 bronze:edge([246,-23],[234.2,-13.8],[256.5,-13.3]),brick:edge([118,40],[146.9,35.4],[99.2,36.3]),
 arcade:edge([231,49],[267,49.8],[212.5,42]),corner:edge([324,39],[331.8,35.1],[319.2,33.5]),
 side:edge([324,39],[319.2,33.5],[317.4,46.1])
};
export function draw(kit){
 const {S,X,Z,here,y,wire}=kit,{wall}=walls(kit,facades),place=streetObjects(kit,at,U);
 const brown=C('#593e32'),blue=C('#265c91'),cream=C('#dacfb8'),steel=C('#474341');
 const M=wall('market');if(M){
  curtain(kit,M,11,5.9,19,2.35,12,1,[.105,.125,.13]);curtain(kit,M,32,5.9,12,.94,9,1,[.13,.14,.14]);
  wallText(kit,M,'СТРОИТЕЛЬНЫЙ РЫНОК',14,8.2,.83,blue);
  awning(kit,M,20,39,3.55,-1.7,steel);
  M.B(S.met,63,9.42,.34,44,.95,1.24,brown);
  for(let i=0;i<=10;i++)M.B(S.trim,41+i*4.38,4.5,.15,.28,9,.34,brown);
  wallText(kit,M,'ЗАПЧАСТИ',65,9.38,.58,cream,{offset:1});
 }
 const B=wall('blue');if(B){
  curtain(kit,B,18,8,33.5,8.6,14,3,[.15,.22,.25],C('#777d80'));
  curtain(kit,B,52,7,15.5,10,8,3,[.096,.163,.19],C('#a9a9a2'));
  awning(kit,B,20,37,3.25,1.1,C('#a3426a'));wallText(kit,B,'САУДА ОРТАЛЫҒЫ',18,12.95,.72,brown);
 }
 const T=wall('bronze');if(T){curtain(kit,T,11,8.35,19.5,9.8,10,3,[.132,.108,.103]);awning(kit,T,11,19,3.05,1.65,steel)}
 const L=wall('brick');if(L){
  L.B(S.met,L.L/2,3.7,.28,L.L,1.4,.62,steel);awning(kit,L,7,13,2.8,-1.4,steel);
  for(const [u,w,c,text] of [[5,7,'#ac8c51','ЛОМБАРД'],[14,6,'#c59922','АЛТЫН'],[22,6,'#347653','КРЕДИТ'],[29,5,'#ceaa42','ЛОМБАРД'],[35,5,'#d3cfc5','ЗАЙМ'],[42,7,'#d9d3c5','ЗОЛОТО']]){
   L.B(S.met,u,3.7,.64,w,.96,.16,C(c));wallText(kit,L,text,u,3.7,.56,u===22?cream:steel,{offset:.74});
  }
  for(const u of[4,14,28,38])displayWindow(kit,L,u,3.1,{trade:'bank',top:2.72,frame:brown});
 }
 const A=wall('arcade');if(A){
  for(const [u,rise,c] of [[6,.93,'#92989a'],[14,1.22,'#745343'],[22,1.35,'#8a9498'],[30,1.08,'#684d41']])
   gableAwning(kit,A,u,7.98,3.95,2.65,rise,C(c));
  for(const u of[2,10,18,26,34]){
   const p=A.at(u,3.93,2.14),x=p[0]+X,z=p[2]+Z,a=(x+6212)*U[0]+(z-998)*U[1],b=(x+6212)*N[0]+(z-998)*N[1];
   column(place(a,b),p[1]-y(x,z),.25,u===2?C('#cda62b'):cream);
  }
  displayWindow(kit,A,44.7,2.9,{trade:'clinic',frame:steel});
  displayWindow(kit,A,52,3.25,{trade:'pharmacy',frame:brown});
  awning(kit,A,46,15,3.6,1.2,blue);
  for(const [u,text] of [[41.7,'ОПТИКА'],[49.4,'АПТЕКА']])wallText(kit,A,text,u,3.23,.38,cream,{offset:1.22});
 }
 for(const name of['corner','side']){const W=wall(name);if(!W)continue;
  tinParapet(kit,W,{h0:6.96,h1:8.5,o0:.86,o1:.15,color:C('#74483b')});
  W.B(S.trim,W.L/2,3.86,.36,W.L,.28,.92,brown);
  for(let i=0;i<3;i++)showcase(kit,W,(i+.5)*W.L/3,3.25,{bottom:4.15,top:6.78,color:[.073,.126,.112]});
  for(let i=0;i<=3;i++)W.B(S.trim,i*W.L/3,5.5,.7,.18,3,.18,brown);
  for(const h of[4.18,4.82,6.72])W.B(S.trim,W.L/2,h,.71,W.L,.1,.14,brown);
 }
 fillingStation(place(295,-13.6),{length:23,width:8.3,color:blue});
 for(const [a,b] of runs)for(const d of[-2,2])deadTrack(kit,at,a,b,s=>mid(s)+d,{top:.085});
 const end=([x,z],h)=>[x-X,y(x,z)+h,z-Z];
 poles.forEach((p,i)=>{const q=poles[i+1];if(!q||!here(...p))return;for(const h of[7.4,8])wire(end(p,h),end(q,h),h===8?.55:.85,.055,.27,6)});
}
