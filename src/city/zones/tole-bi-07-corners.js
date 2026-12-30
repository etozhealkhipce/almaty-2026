// Tole bi at Seifullin: the finished office tower on the north corner with its court, the block of flats behind it, and the campus of the medical university on the south side.
// Tower: design note of 2022 (24 x 33 m, ten storeys and a plant floor, 45 m to the parapet, dark granite, silver frames); three photographs of the finished house from the air on cremap.kz;
// footprint from Esri World Imagery of 2024-12, 2025-10 and 2026-03. Its north side stands on no picture and repeats the east one. The steel sculpture in the pool and the name on the walls are left out on purpose.
// Campus: photographs of the alley and of the gate (Wikipedia, inbusiness.kz, university site). The street side of both wings is hidden by trees: only the cornice, the belt and the foot go round from the alley.
import {C,frame,rect,plain,vol,pen} from './tall-kit.js';
import {tools} from './republic-parts.js';
import {walls,WHITE,DARK,PALE} from './opera-kit.js';
import {bench,column,planter,sign,streetObjects,turned} from './street-kit.js';
import {at,ux,uz} from './tole-bi-07.js';

const ring=P=>P.map(p=>at(...p)),box=(a,b,c,d)=>ring([[a,c],[b,c],[b,d],[a,d]]);
const T=frame(at(52,47.5),at(28,47.5),33),CORE=-5.4;
const STONE=C('#26272b'),GREY=C('#4d525b'),GOLD=C('#c08d2c'),FIN=C('#24262b'),PINK='#e6b4a6';
// Floors of the facade style lie at .7 + 3.667 i: the belts of the tower are on them.
const BELT=[19.03,26.37,33.7,37.37],BLOCK=[[11.9,18.6],[19.45,25.95],[26.8,33.28],[34.12,36.95],[37.8,41.6]];

export const houses=[[-1703.7,424.9,{lv:12,kind:4,k:11,sd:.5,h:40.6,wall:'#7c2528',shape:0}]];
export const build=[
 vol(T,rect(CORE-.2,12,-16.5,16.5),45,12,5,'#34383f',{entrances:[at(31.9,47.4)],far:{k:5,lv:12,h:45,wall:'#3c4048'}}),
 vol(T,plain(-12,CORE,-16.3,15.5),46.4,12,4,'#2c2d31'),
 // the two lodges of the campus gate
 ...[[149.9,153.6],[136.4,140.1]].map(([a,b])=>({ring:box(a,b,-22.6,-18.6).flat(),kind:4,lv:1,h:3.5,k:8,sd:.4,wall:PINK,shape:0}))];
// The fences of the map go as a whole (by their middle point) and come back with room for the gate and the drive.
export const clear=[box(15.5,54,25,92),box(135.5,156,-25,-12),box(13.2,15.2,-8.3,-6.3),box(280.5,282.5,-63.3,-61.3)];
export const fences=[
 {kind:0,h:1.8,P:ring([[14.2,-20.8],[14.2,-7.3],[136.4,-15.2],[136.4,-18.6]])},
 {kind:0,h:1.8,P:ring([[153.6,-18.6],[154,-15.2],[281.4,-14.7],[281.5,-62.3],[282.3,-170.5],[232,-171.7],[227.9,-171.8]])},
 {kind:2,h:.75,P:ring([[16.2,33],[16.2,62]])},{kind:2,h:.75,P:ring([[16.2,66.5],[16.2,88]])},{kind:2,h:.75,P:ring([[21.5,26.9],[39,26.9],[43.5,29.5],[45.6,33.5],[45.6,40]])}];
export const inlay=[
 [2,ring([[14.6,24.6],[46.3,24.6],[46.3,40.6],[52,40.6],[52,47.6],[28,47.6],[28,91],[14.6,91]]),null,true],
 // from the pavement of Tole bi to the gate: the map had a lawn there
 [2,ring([[136.8,-6],[156,-7.2],[153.6,-14],[153.6,-19],[150,-25],[140,-25],[136.4,-19],[136.4,-14]]),null,true]];
const POOL=[34,34.5],round=(r,n=28)=>Array.from({length:n},(_,i)=>[POOL[0]+r*Math.cos(i*2*Math.PI/n),POOL[1]+r*Math.sin(i*2*Math.PI/n)]);
export const shut=[ring(round(3.7,14))];
export const trees=[149.8,140.2].flatMap(a=>[...Array.from({length:5},(_,i)=>-26.5-2.1*i),...Array.from({length:9},(_,i)=>-46-2.2*i)].map((b,i)=>[...at(a,b),2.3+.35*Math.sin(i*2.3+a),3]));
export const lamps=[-31,-43.6,-54,-66.5].flatMap(b=>[[...at(150.9,b),Math.atan2(-uz,-ux),0],[...at(139.1,b),Math.atan2(uz,ux),0]]);
export const things=[-41,-68].flatMap(b=>[bench(at(149.6,b),90),bench(at(140.4,b),270)]);

const WALL={tower:[...at(32,60),...at(28,47.5),...at(28,80.5)],
 flatsE:[-1703.7,424.9,...at(31.4,102.7),...at(30.8,128.2)],flatsS:[-1703.7,424.9,...at(57,103.3),...at(31.4,102.7)],
 alleyE:[...at(120,-55),...at(135,-43.1),...at(134.7,-66)],alleyW:[...at(165,-55),...at(154.9,-65.8),...at(155.1,-44)],
 north1:[...at(120,-55),...at(115.7,-43.1),...at(135,-43.1)],north2:[...at(120,-55),...at(54.9,-46.1),...at(115.7,-46.4)],
 north3:[...at(165,-55),...at(155.1,-44),...at(173,-44.1)],north4:[...at(165,-55),...at(173,-47.2),...at(259.8,-47.2)],north5:[...at(165,-55),...at(259.8,-33),...at(274.9,-33)]};

function tower(kit){
 const K=pen(kit,T);if(!K)return;const{S}=K,{drum,post}=tools(kit);
 // side, from, to, how the belts run on round the two ends, bays of the foot
 const south=K.side(0,16.5),east=K.side(1,12),north=K.side(2,16.5),FACE=[[south,CORE,12,0,1,3],[east,-16.5,16.5,1,1,7],[north,-12,-CORE,1,0,3]];
 FACE.forEach(([F,a,b,i,j,bays],f)=>{
  const belt=(h0,h1,o,c=GREY)=>F.B(S.trim,a-i*o,b+j*o,h0,h1,o,c);
  for(const h of BELT){belt(h-.42,h+.24,.5);belt(h+.24,h+.43,.68)}
  belt(41.6,44.2,.3,C('#43464c'));belt(44.2,44.65,.5);belt(44.65,45.04,.75);
  if(f)belt(10.95,11.9,1.2);
  // fins before the glass; storeys three to four are golden near the street corner, seven to eight all along
  const n=Math.round((b-a)/.92),pt=[(u,h,o)=>[u,16.5+o,h],(u,h,o)=>[12+o,-u,h],(u,h,o)=>[-u,-16.5-o,h]][f],along=[[1,0],[0,-1],[-1,0]][f];
  // front and two cheeks only: the belts hide both ends
  const fin=(u,h0,h1,o,c)=>{F.R(S.met,u-.06,u+.06,h0,h1,o,c);for(const g of[-1,1])K.Q(S.met,[pt(u+g*.06,h0,0),pt(u+g*.06,h0,o),pt(u+g*.06,h1,o),pt(u+g*.06,h1,0)],K.dir(along[0]*g,along[1]*g),c)};
  BLOCK.forEach(([h0,h1],k)=>{
   const inset=k===0||k===2;
   for(let q=1;q<n;q++){
    const u=a+(b-a)*q/n,edge=f===0?b-u:f===1?u-a:99;if(inset&&edge<1.25)continue;
    const gold=k===2||(k===0&&edge<6.6);fin(u,h0,h1,gold?.2:.3,gold?GOLD:FIN)}
   if(inset&&f<2)f?F.B(S.trim,a,a+1.1,h0,h1,.24,GREY,false):F.B(S.trim,b-1.1,b,h0,h1,.24,GREY,false);
  });
  // the foot: tall glass between piers of dark granite, each pane in a golden line
  F.B(S.met,a,b,5.6,6.1,.12,FIN,false,false);
  for(let q=0;q<=bays;q++){
   const m=a+(b-a)*q/bays,l=q?m-.62:a,r=q<bays?m+.62:b;F.B(S.trim,l,r,-1.6,10.95,.28,STONE,false);
   if(q)F.B(S.met,l-.13,l,0,10.95,.36,GOLD,false);if(q<bays)F.B(S.met,r,r+.13,0,10.95,.36,GOLD,false);
   if(q&&q<bays)F.B(S.met,m-.04,m+.04,3,8.2,.33,GOLD,false)}
 });
 // the slab over the entrance reaches out over three round golden columns
 south.B(S.trim,CORE-.2,13.2,10.95,11.55,2.9,GREY);south.B(S.trim,CORE-.2,13.4,11.55,11.9,3.1,GREY);
 for(const a of[-.8,5.2,11.7]){const[x,z]=T.at(a,18.9);drum(K.H,x,z,S.met,.34,-1.2,.34,10.95,GOLD,12);post(x-kit.X,z-kit.Z,.4)}
 {const[x,z]=T.at(8.1,17.5);drum(K.H,x,z,S.met,1.25,-.3,1.25,2.7,[.035,.045,.05],14);drum(K.H,x,z,S.met,1.38,2.7,1.38,3,GREY,14);drum(K.H,x,z,S.met,1.38,3,.01,3,GREY,14);post(x-kit.X,z-kit.Z,1.3)}
 // the stair shaft of polished stone: one slit of glass in a golden frame, golden lines on the yard side
 const shaft=K.side(0,15.5),yard=K.side(3,12);
 for(const u of[-9.9,-8.3])shaft.B(S.met,u-.09,u+.09,0,42.6,.2,GOLD,false);shaft.B(S.met,-9.99,-8.21,42.5,42.7,.2,GOLD);
 for(let i=0;i<11;i++)shaft.G(-9.8,-8.4,.9+i*3.78,4.4+i*3.78,.08,[.06,.085,.09],false);
 for(const u of[4,-15.6])yard.B(S.met,u-.09,u+.09,0,43,.16,GOLD,false);
 shaft.B(S.trim,-12.4,CORE,10.95,11.9,.4,GREY);yard.B(S.trim,-16.3,15.9,10.95,11.9,.4,GREY);
 shaft.B(S.trim,-12.4,CORE,45.5,46.45,.4,GREY);yard.B(S.trim,-16.3,15.9,45.5,46.45,.4,GREY);
 K.box(S.trim,-8.8,6,5,8,46.4,48.3,GREY);
 // two doors on the avenue under small dark covers
 const W=walls(kit,WALL).wall('tower');
 for(const[q,text]of[[4,'КОФЕЙНЯ'],[5,'НАУБАЙХАНА • ПЕКАРНЯ']]){
  const u=-16.5+(q+.5)*33/7;east.B(S.met,u-1.1,u+1.1,2.75,3.05,1.35,FIN);for(const g of[-1.02,.94])east.B(S.met,u+g,u+g+.08,-.6,2.75,1.3,FIN,false);
  east.B(S.met,u-.9,u+.9,-.2,2.7,.16,[.03,.04,.045],false);
  for(let i=0;i<3;i++)east.B(S.trim,u-1.3-i*.3,u+1.3+i*.3,-1.3,-.01-i*.17,1.5+i*.34,[.3,.3,.31],true);if(W)sign(kit,W,u+16.5,2.9,3.75,{text,height:.62,offset:.3})}
}

function court(kit){
 const{S,X,Z,y,here,hash}=kit;if(!here(...at(...POOL)))return;
 const g=([a,b],h)=>{const[x,z]=at(a,b);return[x-X,y(x,z)+h,z-Z]},up=[0,1,0];
 const face=(P,h,c,dirt=22)=>S.slab.face(P.map(p=>g(p,h)),up,P.map(()=>[...c.map(v=>v*255),dirt]),P),slab=(a,b,c,d,h,k,t)=>face([[a,c],[b,c],[b,d],[a,d]],h,k,t);
 const NIGHT=[.075,.084,.102],CHALK=[.46,.46,.45],ASH=[.24,.25,.265];
 const field=(a0,a1,b0,b1)=>{const n=Math.ceil((a1-a0)/4),m=Math.ceil((b1-b0)/4);for(let i=0;i<n;i++)for(let j=0;j<m;j++)slab(a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n,b0+(b1-b0)*j/m,b0+(b1-b0)*(j+1)/m,.15,NIGHT)};
 field(16.8,45.2,27.4,40.6);field(28,52,40.6,47.4);field(16.8,28,40.6,90.6);
 // pale slabs scattered through the dark ones, thicker towards the doors
 for(let j=0;j<16;j++)for(let i=0;i<19;i++){const b=37.7+j*.6,a=28.4+i*1.2+(j%2)*.6,k=hash(i,j,182);if(Math.hypot(a+.6-POOL[0],b+.3-POOL[1])<6.4||k>.2+.045*j)continue;slab(a,a+1.2,b,b+.6,.165,hash(i,j,183)<.62?CHALK:ASH)}
 // a white ring of stone, a low dark rim and still water; the sculpture of the place is not copied
 const O=round(5.6),M=round(3.75),I=round(3.4),n=O.length;
 for(let i=0;i<n;i++){const j=(i+1)%n,c=(i+.5)*2*Math.PI/n,N=[ux*Math.cos(c)-uz*Math.sin(c),0,uz*Math.cos(c)+ux*Math.sin(c)];
  face([M[i],O[i],O[j],M[j]],.18,CHALK);face([I[i],M[i],M[j],I[j]],.46,ASH);
  S.slab.face([g(M[i],.1),g(M[j],.1),g(M[j],.46),g(M[i],.46)],N,Array(4).fill([...ASH.map(v=>v*230),70]),[[i,.1],[i+.8,.1],[i+.8,.4],[i,.4]]);
  S.pool.face([g(POOL,.36),g(I[i],.36),g(I[j],.36)],up)}
}
/** white tubs with thujas along the kerb of the avenue */
function tubs(kit,place){for(let i=0;i<13;i++){const q=place(12.7,32.5+i*4.4);if(!q)continue;planter(q,1,1,.8,[.6,.6,.58]);turned(q,[[.3,.7],[.44,1.15],[.27,1.95],[.02,2.75]],[.028+.008*Math.sin(i*2),.062,.026],7)}}

/** glazed bays between white strips on the red block of flats behind the tower */
function flats(kit,wall){
 const{S}=kit;for(const[name,M]of[['flatsE',[6.6,18.9]],['flatsS',[12.8]]]){const W=wall(name);if(!W)continue;
  W.B(S.trim,W.L/2,3.5,.12,W.L,7.4,.24,[.03,.031,.034]);W.B(S.trim,W.L/2,40.2,.4,W.L+.8,.9,.8,[.62,.62,.6]);
  for(const u of M){for(const[h,l]of[[13.2,11.4],[22.2,5.4],[31,11]]){W.B(S.trim,u,h,.28,8.8,l,.56,[.075,.082,.092]);for(let i=0;i<4;i++)W.B(S.gl,u-3.15+i*2.1,h,.6,1.6,l-.5,.1,[.07,.095,.11])}for(let i=0;i<5;i++)W.B(S.trim,u-4.2+i*2.1,22,.66,.4,29,.16,WHITE)}}
}

function campus(kit,wall,place){
 const{S}=kit,{post}=tools(kit),BRONZE=[.23,.165,.075],FOOT=[.13,.085,.065];
 // the two porticoes that face each other over the alley: eight square pillars with bronze capitals
 for(const name of['alleyE','alleyW']){const W=wall(name);if(!W)continue;const n=8;
  W.B(S.trim,W.L/2,8.95,.8,W.L,1.15,1.9,WHITE);W.B(S.trim,W.L/2,9.58,.98,W.L+.5,.2,2.4,PALE);
  for(let i=0;i<n;i++){const u=.55+i*(W.L-1.1)/(n-1);
   W.B(S.trim,u,4.2,1.3,.84,8.4,.84,WHITE);W.B(S.trim,u,.15,1.3,.96,1.1,.96,FOOT);W.B(S.trim,u,7.95,1.3,1,.82,1,BRONZE);W.B(S.trim,u,4.2,.07,.7,8.4,.2,WHITE);
   const p=W.at(u,0,1.3);post(p[0],p[2],.5)}}
 for(const name of['north1','north2','north3','north4','north5']){const W=wall(name);if(!W)continue;
  W.B(S.trim,W.L/2,9.05,.14,W.L+.2,.9,.28,WHITE);W.B(S.trim,W.L/2,9.55,.28,W.L+.5,.16,.56,PALE);W.B(S.trim,W.L/2,4.95,.06,W.L,.24,.12,WHITE);W.B(S.trim,W.L/2,-.4,.07,W.L,2,.14,FOOT)}
 // the gate: an arch on two rusticated piers, pairs of grey columns, lodges with white tops, iron leaves that stand open
 const q=place(145,-20.6);if(!q)return;const R=2.7,H=3.9,N=12,IRON=[.02,.021,.023];
 for(const g of[-1,1]){
  q.B(S.trim,g*3.15,0,1.95,.9,3.9,.9,WHITE);for(let h=.5;h<3.6;h+=.55)q.B(S.trim,g*3.15,0,h,.96,.07,.96,[.42,.36,.33]);q.post(g*3.15,0,.55);
  q.B(S.trim,g*4.5,.3,.12,1.9,.34,1.7,FOOT);q.B(S.trim,g*4.5,.5,4.02,1.9,.4,1.1,WHITE);
  for(const u of[4.05,4.95])column(place(145+g*u,-20.1),3.85,.2,[.23,.245,.26]);
  q.B(S.trim,g*6.75,0,3.6,4.3,.4,4.6,WHITE);
  for(let i=0;i<=12;i++)q.rod(S.met,[g*2.6,-.1-i*.21,.15],[g*2.6,-.1-i*.21,2.9-.5*Math.sin(Math.PI*i/24)],.018,IRON);
  for(const h of[.2,1.3,2.3])q.rod(S.met,[g*2.6,-.1,h],[g*2.6,-2.62,h],.03,IRON);
 }
 const p=(k,r,v)=>{const a=Math.PI*k/N;return[r*Math.cos(a),v,H+r*Math.sin(a)]},r1=R+.9;
 for(let k=0;k<N;k++){const a=Math.PI*(k+.5)/N,c=Math.cos(a),s=Math.sin(a);
  for(const v of[-.42,.42])q.Q(S.trim,[p(k,R,v),p(k+1,R,v),p(k+1,r1,v),p(k,r1,v)],[0,Math.sign(v),0],WHITE);
  q.Q(S.trim,[p(k,R,-.42),p(k+1,R,-.42),p(k+1,R,.42),p(k,R,.42)],[-c,0,-s],PALE);q.Q(S.trim,[p(k,r1,-.42),p(k+1,r1,-.42),p(k+1,r1,.42),p(k,r1,.42)],[c,0,s],WHITE)}
}

export function draw(kit){
 const{wall}=walls(kit,WALL),place=streetObjects(kit,at,[ux,uz]);
 tower(kit);court(kit);tubs(kit,place);flats(kit,wall);campus(kit,wall,place);
}
