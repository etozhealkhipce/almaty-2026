// Zone almaly: Tole bi from Baitursynova west to Adi Sharipova, both sides, 282 m.
// Outlines, storeys and addresses: OpenStreetMap. Looks: KartaView drives 6349993 (14 November 2022), 6312825 (3 November 2022), 7187977 (1 May 2023), 6030185 (5 September 2022);
// web pages of the owners and city directories for Tole bi 101 (business centre, 10 storeys), 109 (3-storey stone-clad block with arched windows; the modern campus behind is 109A), 111 (SOS clinic, 2 storeys), 102/104/106 (housing).
// Not seen on photographs: back walls and yards behind 102, 104, 106, 109 and 111; the roof of 101 behind its parapet.
import {walls,streetLamp,board,fence,sign} from './street-kit.js';
const AX=-2227,AZ=590,BX=-2508,BZ=615,L0=Math.hypot(BX-AX,BZ-AZ),U=[(BX-AX)/L0,(BZ-AZ)/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres west from Baitursynova, b = metres north of the middle of Tole bi */
export const at=(a,b)=>[r2(AX+U[0]*a+N[0]*b),r2(AZ+U[1]*a+N[1]*b)];
const R=q=>q.map(p=>at(...p)),PANE=[.3,.25,.7,.25,.7,.75,.3,.75],north=Math.atan2(-U[0],U[1]);

// ---------------------------------------------------------------- houses
export const houses=[
 // 101: business centre Dalich, ten storeys, cream stone piers, blue-green glazing, glass drum at the west corner
 [-2305,550,{lv:10,kind:4,h:36.2,k:12,sd:.35,wall:'#d8ccb4',plinth:'#9c8e78',shape:0,roof:'#77756f',shops:0,bare:true}],
 // 102: long four-storey Soviet block with shops, flat roof, weathered grey-brown plaster
 [-2290,630,{lv:4,kind:3,h:13.4,k:0,sd:.44,wall:'#8f857a',plinth:'#655e55',shape:0,roof:'#6b6963',shops:2}],
 // 104: four-storey brick-plaster block with hipped roof
 [-2397,637,{lv:4,kind:3,h:14.2,k:0,sd:.63,wall:'#b8a58f',plinth:'#7c6d5d',shape:1,roof:'#6e4c40',shops:2}],
 // 106: three-storey brick dormitory with an L wing and a dark hipped roof; behind a concrete wall
 [-2460,640,{lv:3,kind:3,h:12.6,k:0,sd:.71,wall:'#9a6f5f',plinth:'#6b564c',shape:1,roof:'#4f4d46',shops:0}],
 // 106a: two-storey wing in the yard behind 106
 [-2450,667,{lv:2,kind:4,h:7.2,k:0,sd:.52,wall:'#cfc2ae',plinth:'#8b8072',shape:0,roof:'#77756f',shops:0}],
 // 109: three-storey beige stone-clad block with tall upper windows, flat roof and roof signs
 [-2440,558,{lv:3,kind:4,h:11.4,k:1,sd:.36,wall:'#d6c7ad',plinth:'#8c7d68',shape:0,roof:'#77756f',shops:0}],
 // 111: SOS medical centre on the corner of Adi Sharipova, two storeys, pale stone, flat roof, turquoise frontage
 [-2487,574,{lv:2,kind:4,h:9.4,k:1,sd:.28,wall:'#d9cdb5',plinth:'#8f8371',shape:0,roof:'#77756f',shops:0,bare:true}],
 // 49: former lyceum at Dosmukhamedova 49, two storeys and a steep dark roof, red-brown walls, white trim
 [-2396,544,{lv:2,kind:4,h:11.2,k:1,sd:.58,wall:'#9d604d',plinth:'#6f5548',shape:1,roof:'#3f4743',shops:0}],
 // 43: five-storey corner block along Baitursynova
 [-2249,656,{lv:5,kind:3,h:16.2,k:0,sd:.47,wall:'#8a857d',plinth:'#615d57',shape:0,roof:'#6b6965',shops:2}]
];

// ---------------------------------------------------------------- ground
// The map has a grassy gap between the pavement and the shops of 102/104 and the walk in front of 106: in the photographs these are paved aprons under the trees.
export const inlay=[
 [2,R([[29,-25.6],[29,-5.4],[121,-5.4],[121,-25.6]])],
 [2,R([[156,-25.6],[156,-5.4],[191,-5.4],[191,-25.6]])],
 [2,R([[214,-14.2],[214,-5.4],[263,-5.4],[263,-14.2]])],
 // forecourt of the clinic 111 and the drive apron before 109
 [2,R([[247,15.1],[247,29.6],[268.5,29.6],[268.5,15.1]])],
 [2,R([[184,33.2],[184,41.2],[240,41.2],[240,33.2]])],
 // three ways through the planted strip between the pavement and the service road before 101
 [2,R([[42.5,14.9],[42.5,17.3],[45.5,17.3],[45.5,14.9]])],
 [2,R([[78.5,14.9],[78.5,17.3],[81.5,17.3],[81.5,14.9]])],
 [2,R([[114.5,14.9],[114.5,17.3],[117.5,17.3],[117.5,14.9]])]
];
// a tree of the map stands inside the front wing of 102
export const clear=[R([[83.8,-24],[86.5,-24],[86.5,-20.6],[83.8,-20.6]])];

// ---------------------------------------------------------------- fences
export const fences=[
 // low concrete parapet along the north kerb before 109, as in the 2022 drives
 fence(R([[147,11.7],[247,11.7]]),1,.95),
 // weathered concrete wall along the pavement before 106
 fence(R([[214,-14.4],[263,-14.4]]),1,1.95)
];

// ---------------------------------------------------------------- planting
const hh=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
// an irregular belt of conifers and a clipped hedge behind the parapet before 109, with tall elms and oaks rising over it
const CONIF=[[152.4,20.1,5.8],[158.1,22.6,7.1],[164.3,19.4,4.6],[170.2,24.3,8.2],[176.8,21.2,5.2],[183.1,23.4,6.8],[189.4,19.8,4.8],[195.2,25.1,7.6],[201.7,21.5,5.4],[208.2,23.8,6.4],[214.3,20.2,4.5],[220.1,24.5,7.2],[226.6,21.3,5.9],[232.1,23.1,6.6],[238.4,20.4,5.1],[243.8,22.7,6.9]];
const TALL=[[157.3,25.4,16.4,'elm'],[177.5,26.2,19.1,'oak'],[200.4,25.8,15.3,'street'],[223.3,26.5,18.4,'elm'],[242.6,25.7,14.8,'oak']];
export const trees=[
 ...CONIF.map(([a,b,h],i)=>[...at(a,b),r2(h+hh(a,3)*.7),3]),
 ...TALL.map(([a,b,h,f])=>[...at(a,b),h,f]),
 // bushes of the hedge along the walk behind the parapet (a gap where the old tree of the map stands)
 ...Array.from({length:74},(_,i)=>{const a=149.2+i*1.32+hh(i,5)*.5,b=16.7+hh(i,6)*.55;return Math.abs(a-174.7)<1.1?null:[...at(a,b),r2(.82+hh(i,7)*.55),4]}).filter(Boolean)
];

// ---------------------------------------------------------------- lamps and boards
export const lamps=[
 streetLamp(at(128,10.7),north,1),
 streetLamp(at(150,-4.8),north+Math.PI,1)
];
export const boards=[
 // double advertising stand by the business centre and the large hoarding before the clinic
 board(at(21,15.6),264,5,2),
 board(at(267,17.4),264,2,2)
];

// ---------------------------------------------------------------- walls that carry details
const P101=[-2305,550],P109=[-2440,558],P111=[-2487,574];
const WALL={
 w101:[...P101,...at(119.7,32.5),...at(100.5,32.8)],
 c1: [...P101,...at(100.7,42.2),...at(78.4,42.7)],
 c2: [...P101,...at(78.3,38.9),...at(64.9,39.2)],
 c3: [...P101,...at(64.9,42.5),...at(42.3,42.9)],
 e101:[...P101,...at(42.1,34.9),...at(23.5,35.2)],
 s109:[...P109,...at(240,40.9),...at(181,41.6)],
 s111:[...P111,...at(265.6,29.0),...at(249.6,28.8)]
};
/** an arched opening of glass in a wall: u along, h spring line, w wide, hh rise */
const archGlass=({S},W,u,h,w,hh,d,col)=>{W.B(S.gl,u,h-hh/2,.12,w,hh,.12,col);const r=w/2,n=6;for(let i=0;i<n;i++){const a=i*Math.PI/n,b=(i+1)*Math.PI/n;S.gl.quad(W.at(u+Math.cos(a)*r,h+Math.sin(a)*r,.12),W.at(u+Math.cos(b)*r,h+Math.sin(b)*r,.12),W.at(u,h+0,.12),W.at(u,h,.12),[W.nx,0,W.nz],PANE,col)}};
/** the storage drum at the west corner of 101 */
function drum101(kit){const {S}=kit;const H=(()=>{for(const b of S.bs||[]){if(b.gone||b.part)continue;const q=b.P;let x=-2305-kit.X,z=550-kit.Z,c=false;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if((q[i+1]>z)!==(q[j+1]>z)&&x<(q[j]-q[i])*(z-q[i+1])/(q[j+1]-q[i+1])+q[i])c=!c;if(c){const E=S.planes[b.ix];return{y:(u,v,h)=>E.a+E.gx*u+E.gz*v+h}}}return null})();if(!H)return;
 const [cx,cz]=at(117.6,35.4),x=cx-kit.X,z=cz-kit.Z,Y=h=>H.y(x,z,h),r=3.5,N=28,teal=[.04,.12,.16],cream=[.63,.56,.42];
 const cyl=(m,r0,h0,r1,h1,c,n=N)=>{const p=(k,r,h)=>{const a=k*Math.PI*2/n;return[x+Math.cos(a)*r,Y(h),z+Math.sin(a)*r]};for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,l=Math.hypot(r1-r0,h1-h0)||1,Nv=[Math.cos(a)*(h1-h0)/l,(r0-r1)/l,Math.sin(a)*(h1-h0)/l];if(m===S.gl)S.gl.quad(p(k,r0,h0),p(k+1,r0,h0),p(k+1,r1,h1),p(k,r1,h1),Nv,PANE,c);else S.trim.quad(p(k,r0,h0),p(k+1,r0,h0),p(k+1,r1,h1),p(k,r1,h1),Nv,null,c)}};
 cyl(S.gl,r,-.4,r,32.4,teal);
 for(let h=0;h<32;h+=3.6)cyl(S.trim,r+.07,h,r+.07,h+.3,cream);
 cyl(S.trim,r+.32,32.4,r*.28,35.1,[.15,.21,.2]);
 cyl(S.trim,r*.28,35.1,r*.05,35.5,[.45,.36,.16]);
 kit.rod(S.met,[x,Y(35.5),z],[x,Y(38.2),z],.07,[.55,.42,.12]);
}
export function draw(kit){
 const {S,rod}=kit,{wall}=walls(kit,WALL),cream=[.63,.55,.41],stone=[.66,.59,.45],teal=[.05,.42,.48],dark=[.03,.05,.06],white=[.68,.66,.6];
 // ---- 101: two-storey stone arcade, glass bays between piers, cornice
 for(const nm of ['w101','c1','c2','c3','e101']){const W=wall(nm);if(!W)continue;const L=W.L;
  W.B(S.trim,L/2,.22,.1,L+.3,.45,.26,cream.map(v=>v*.78));
  W.B(S.gl,L/2,2.15,.11,L-1.4,3,L-.4,dark);
  const n=Math.max(3,Math.round(L/3.25)),bw=(L-.9)/n;
  for(let i=0;i<=n;i++)W.B(S.trim,i===0?.45:i===n?L-.45:.45+i*bw,2.25,.22,.95,4.6,.32,stone);
  W.B(S.trim,L/2,4.55,.24,L+.2,.62,.36,cream);
  for(let j=0;j<8;j++){const h=5.4+j*3.65;for(let i=0;i<n;i++)W.B(S.gl,.45+(i+.5)*bw,h,.1,bw-1.05,2.35,.13,[.04,.12,.16])}
  for(let i=0;i<=n;i++)W.B(S.trim,i===0?.45:i===n?L-.45:.45+i*bw,20.4,.19,.88,30.1,.26,stone.map(v=>v*1.04));
  W.B(S.trim,L/2,35.15,.28,L+.5,.5,.48,cream.map(v=>v*1.07));W.B(S.trim,L/2,35.55,.42,L+.24,.24,.7,cream);
 }
 {const W=wall('e101');if(W)sign(kit,W,W.L*.45,W.L*.42,4.52,{text:'БАНК',color:[.46,.04,.25],height:.62,offset:.44,depth:.2})}
 {const W=wall('c3');if(W)sign(kit,W,W.L*.55,6.2,4.52,{text:'ДӘРІХАНА • АПТЕКА',color:[.05,.32,.16],height:.62,offset:.44,depth:.2})}
 drum101(kit);
 // ---- 109: dark shop glass at the foot, stone piers, white cornice, roof signs
 {const W=wall('s109');if(!W)return;const L=W.L;
  W.B(S.gl,L/2,2.0,.11,L-1.7,2.9,.14,dark);
  const n=Math.max(4,Math.round(L/7)),bw=(L-.9)/n;
  for(let i=0;i<=n;i++){const u=i===0?.45:i===n?L-.45:.45+i*bw;W.B(S.trim,u,2.2,.22,.88,4.4,.3,stone);W.B(S.trim,u,7.9,.16,.52,6.5,.2,cream)}
  W.B(S.trim,L/2,.25,.1,L+.2,.42,.24,cream.map(v=>v*.75));
  W.B(S.trim,L/2,4.5,.24,L+.2,.55,.34,cream);
  W.B(S.trim,L/2,11.05,.24,L+.4,.5,.4,cream.map(v=>v*1.06));
  W.B(S.trim,L/2,12.0,.05,L*.34,.12,.1,[.1,.1,.1]);
  sign(kit,W,L*.22,L*.26,12.35,{text:'ДӘРІХАНА • АПТЕКА',color:[.55,.06,.05],height:1.25,offset:.02,depth:.2});
  sign(kit,W,L*.56,L*.32,12.35,{text:'БАНК',color:[.05,.32,.4],height:1.25,offset:.02,depth:.2});
 }
 // ---- 111: turquoise clinic frontage, glazed ground floor, canopy and green cross
 {const W=wall('s111');if(!W)return;const L=W.L,uD=W.L*.55;
  W.B(S.gl,L/2,1.95,.11,L-1.5,2.7,.14,dark);
  for(const u of [.45,L*.28,L*.72,L-.45])W.B(S.trim,u,2.2,.2,.55,4.3,.28,stone);
  W.B(S.trim,L/2,4.05,.2,L+.1,.8,.3,teal);
  W.B(S.trim,L/2,8.95,.26,L+.4,.55,.38,white);
  sign(kit,W,L*.38,L*.46,4.05,{text:'СТОМАТОЛОГИЯ',color:teal,height:.68,offset:.36,depth:.16});
  W.B(S.met,uD,4.9,.55,4.3,1.15,1.5,teal);
  W.B(S.trim,uD,5.5,.58,4.55,.13,1.6,white);
  W.B(S.trim,uD,6.15,.16,.24,1.05,.16,[.03,.42,.16]);
  W.B(S.trim,uD,6.15,.16,.95,.24,.16,[.03,.42,.16]);
 }
}

// clinic door on the south wall, on the same axis as the main entrance
export const fronts=[door1127()];
function door1127(){return [...at(257,28.8),18]}
