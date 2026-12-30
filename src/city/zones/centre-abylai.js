// Abylai Khan from Makataev to the Arbat, the western side: nos. 53, 55 and 59.
// ---- No. 53. Outline, storeys and paths: OpenStreetMap. Street elevations and the staggered fins: Renco, Abylai Khan Plaza; entrance: Commons, Mercure Almaty City Center.jpg.
import {C,tools} from './republic-parts.js';
const X=-1080,Z=-585,H=34,BRASS=C('#ba935a'),LIGHT=C('#ddc597'),DARK=C('#343d49'),SILL=C('#cdd3dc'),GLASS=[.022,.035,.048];
export const houses=[[X,Z,{kind:4,lv:11,h:H,k:5,sd:.4,shape:0,wall:'#53616b'}]];
// The two walks meet in a paved fan in front of the glass corner, inside the rows of trees.
export const inlay=[[2,[[-1090,-552],[-1082,-558],[-1068,-574],[-1062,-574],[-1058.6,-552.5],[-1065,-545.6],[-1088,-544.5]]]];
const P=[[-1166.8,-543.45],[-1083.6,-551.5],[-1077.3,-554.7],[-1071.95,-559.4],[-1067.45,-570.85],[-1065.45,-571.05],[-1071.25,-629.05]];
function plaza(kit){const{S}=kit;
 const{wall,quad}=tools(kit),side=i=>wall(X,Z,...P[i],...P[i+1]);
 // Follow the floor plane even along the uphill wing. A projecting band has a soffit and a lid, but no hidden back.
 function band(W,a,b,y,h,d,c){const p=(u,v,o)=>W.pt(u,v,o),f=y+h;
  W.G(a,b,y,f,c,d,S.trim);
  for(const v of [y,f])quad(S.trim,p(a,v,0),p(b,v,0),p(b,v,d),p(a,v,d),[0,v===y?-1:1,0],c)}
 for(const i of [0,5]){const W=side(i);if(!W)continue;const L=W.L,n=i?8:12,w=L/n,m=w*(i?5:6),a=i?w:0,b=i?L:L-w;
  band(W,-.4,L+.4,34.35,.42,2.4,BRASS);band(W,0,L,3.8,.4,2.6,DARK);
  W.B(S.trim,i?.25:L-.25,17.2,.42,1.05,35,1.32,BRASS);
  // Seven white ledges interrupted by a narrow bronze ladder. The top two floors sit behind tall fins.
  for(let j=0;j<7;j++)for(const [l,r] of [[a,m-1.42],[m+1.42,b]])band(W,l,r,8+j*3.25,.48,.68,SILL);
  for(const u of [m-1.42,m+1.42])W.B(S.met,u,16,.47,.22,24,.82,BRASS);
  for(let j=0;j<22;j++)W.G(m-1.42,m+1.42,5+j,5.1+j,LIGHT,.7,S.met);
  for(let j=1;j<n;j++)W.B(S.met,j*w,30.95,.49,.19,7.05,.89,BRASS);
 }
 // Three chords of the glazed corner. Short alternating lengths of pale and bronze metal over dark glazing.
 for(let i=1;i<=3;i++){const W=side(i);if(!W)continue;const L=W.L,n=i===3?4:2;
  W.G(-.08,L+.08,-.4,H+.4,GLASS,.2);band(W,-.5,L+.5,3.8,.48,1.7,DARK);band(W,-.3,L+.3,34.3,.46,1.1,BRASS);
  for(let j=0;j<n;j++){const u=j*L/n;W.B(S.met,u,17,.24,.14,34.6,.24,DARK);
   for(let k=0;k<32;k++){const y=6.2+k*.8,t=(i+j+k)%3;W.G(j?u:-.12,u+L/n+(j===n-1?.12:0),y,y+(t?.13:.24),t===0?LIGHT:t===1?BRASS:DARK,.43,S.met)}}
  if(i===2)for(const u of [1,L-1])W.B(S.trim,u,1.7,.3,.58,4.2,.62,SILL);
 }
}

// ---- No. 55, the hotel that took the place of the Zhetysu in 2021. Outline: OpenStreetMap, but the street side is one plane from corner to corner, as every photograph shows it.
// Looks: the pictures of the hotel (street side from above) and KartaView 4904905 of 24 March 2022, frames 42-44, only looked at. Counted: a glazed ground floor, four rows of tall windows, a blind row, a dark edge; seventeen windows in a row.
// The sides to Makataev and Alimzhanov streets are seen from afar only: the same cladding, windows by eye. No letters and no signs.
const HX=-1085,HZ=-478,HH=21.5,INK=C('#262a33'),INK2=C('#363b46'),WHITE=C('#dcdcd6'),RUST=C('#3b2a26'),TEAL=[.03,.075,.075],SHOPGLASS=C('#8aa3a6'),LIT=C('#d9c7a0');
const NE=[-1082.36,-517.66],SE=[-1074.83,-438.25],NW=[-1151.8,-511.2],SW=[-1144.3,-432.3];
const HOTEL=[SE,[-1109.8,-435.4],SW,[-1145.6,-445.8],[-1131,-447.1],[-1131.1,-448.6],[-1095.7,-451.9],[-1095.5,-450.4],[-1091.3,-450.9],[-1091.5,-453.6],[-1092.8,-453.5],[-1094.1,-467.6],[-1092.8,-467.7],[-1094.5,-485.8],[-1095.8,-485.6],[-1096.5,-492.6],[-1095.2,-492.6],[-1096.2,-503],[-1100.4,-502.6],[-1100.3,-501],[-1135.5,-497.8],[-1135.7,-499.3],[-1150.5,-497.9],NW,NE];
houses.push([HX,HZ,{gone:true}]);
export const build=[{ring:HOTEL.flat(),kind:4,lv:5,h:HH,k:5,sd:.4,wall:'#343842',shape:0,one:'abylai55'}];
/** metres along the street side from its south end, metres before it */
const EL=Math.hypot(NE[0]-SE[0],NE[1]-SE[1]),EU=[(NE[0]-SE[0])/EL,(NE[1]-SE[1])/EL],east=(u,o)=>[SE[0]+EU[0]*u-EU[1]*o,SE[1]+EU[1]*u+EU[0]*o].map(v=>+v.toFixed(2));
const PORT=[37,50],APRON=[[0,0],[0,9],[36,9.6],[36,11.8],[51,11.8],[51,4.2],[EL,4.2],[EL,0]].map(p=>east(...p));
inlay.push([2,APRON]);
// the two pines and the spruce before the northern half
export const trees=[[56,8.6,9,2],[60.5,9.4,11,2],[66,8.4,8,3]].map(([u,o,h,k])=>[...east(u,o),h,k]);
export const clear=[[[0,.3],[0,8.6],[35.5,9.4],[35.5,13],[51.5,13],[51.5,4.4],[EL,4.4],[EL,.3]].map(p=>east(...p))];

// ---- No. 59 opposite the department store: five storeys of grey blocks, loggias with solid grey fronts, half of them glazed by the tenants, a low attic of blocks with slots, shops under a dark band.
// Outline and storeys: OpenStreetMap. Looks: KartaView 4904905 (24 March 2022, frames 46-50), 7741001 (12 September 2023, frames 72-76), 6315593 (6 November 2022), only looked at. The middle of the front is hidden by the trees: its rhythm repeats that of the two ends.
// The south end carries a painting and before that carried another one: here it is a plain wall. Who glazed what comes from the place, not from the pictures, but for the four loggias at the north end.
const BX=-1064,BZ=-368,BH=17.1,BLOCK=C('#8b8a86'),SMOOTH=C('#a3a29d'),FRONT=C('#6f6f6d'),ATTIC=C('#96958c'),FRAME=C('#d9d9d4'),BAND=C('#2b2a2c'),SHADE=C('#4b4b4a'),PLASTIC=C('#c9c8c2'),WOOD=C('#8a6a48'),AWN=C('#b98f7e'),ROOM=[.055,.062,.068];
houses.push([BX,BZ,{kind:4/* no balconies by rule: the loggias are drawn below */,lv:5,h:BH,k:0,sd:.75,shape:0,wall:'#8b8a86',shops:1,bare:true}],
 // the block behind it in the same grey, the low cafe at its north end: one storey, dark band over glass (same drives)
 [-1111,-399,{kind:3,lv:5,h:16.9,k:0,sd:.75,shape:0,wall:'#95938c'}],[-1064,-409,{kind:1,lv:1,h:5,k:3,sd:.4,shape:0,wall:'#3a3c40'}]);
const B0=[-1055,-332.6],B1=[-1061.9,-405.1],BL=Math.hypot(B1[0]-B0[0],B1[1]-B0[1]),BU=[(B1[0]-B0[0])/BL,(B1[1]-B0[1])/BL],front=(u,o)=>[B0[0]+BU[0]*u-BU[1]*o,B0[1]+BU[1]*u+BU[0]*o].map(v=>+v.toFixed(2));
// the pavement reaches from the shops to the walk; the second row of trees stands in it, each in its own bed
inlay.push([2,[[0,.05],[BL,.05],[BL,13.4],[36,12.6],[14,11.6],[0,10.6]].map(p=>front(...p))]);
for(const[x,z]of[[-1055.8,-401.4],[-1055.3,-394.1],[-1054.5,-387.6],[-1054,-381.4],[-1053.1,-374],[-1051.8,-366.5],[-1051.3,-360.3],[-1050.5,-353],[-1049.6,-346.1]])inlay.push([0,[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([a,b])=>[+(x+BU[0]*a-BU[1]*b).toFixed(2),+(z+BU[1]*a+BU[0]*b).toFixed(2)])]);
/** the terraces before the shops: a hedge in a wooden box, from u0 to u1 metres along the front */
const BOXES=[[20,25.5],[28,33],[44,49.5],[52,57.5]],BO=4.3;
export const fences=BOXES.map(([a,b])=>({kind:2,h:1.05,P:[front(a+.3,BO),front(b-.3,BO)]}));
const SPAN=BL/4,FLOOR=j=>4.35+j*3.14;// four stairs; the floors above the shops

function hotel(kit){const{S,hash}=kit,K=tools(kit),{wall,quad,post,loc}=K;
 /** cladding of one side: dark sheet, tall windows one above the other, white strips that change places from row to row. b0, b1 = metres without windows at the ends */
 const clad=(A,B,n,b0,b1,seed)=>{const W=wall(HX,HZ,...A,...B);if(!W)return null;const L=W.L,w=(L-b0-b1)/n,strip=(a,b,y,h)=>W.G(a,b,y,y+h,WHITE,.27,S.met);
  W.G(-.2,L+.2,4.9,HH-1.15,INK,.2,S.met);W.B(S.met,L/2,HH-.45,.2,L+.6,1.5,.4,INK2);
  for(let k=0;k<5;k++){const y=4.95+k*3.4,h=k<4?3.32:1.75;if(k)W.B(S.met,L/2,y-.04,.24,L+.4,.09,.14,INK2);
   for(let i=0;i<n;i++){const u=b0+i*w,q=(i+k)%2,r=(hash(seed+i,k,71)-.5)*.16;if(k<4)W.G(u+w*.08,u+w*.36,y,y+h,TEAL,.24);
    if(q){strip(u+w*(.42+r*.3),u+w*.54,y,h);strip(u+w*.68,u+w*(.9+r*.3),y,h)}else{strip(u+w*.4,u+w*(.62+r*.3),y,h);strip(u+w*(.84+r*.3),u+w*.96,y,h)}}
   for(const[a,b]of[[0,b0],[L-b1,L]])for(let i=0,m=Math.round((b-a)/1.55);i<m;i++){const u=a+(b-a)*i/m,q=(b-a)/m;strip(u+q*(k%2?.1:.42),u+q*(k%2?.56:.9),y,h)}}
  for(let i=0;i<n;i++)for(const e of[.06,.38])W.B(S.met,b0+(i+e)*w,11.7,.28,.08,13.5,.2,INK2);
  // the ground floor: tall glass between dark posts, a brown band over it
  W.G(-.1,L+.1,.05,4.25,SHOPGLASS,.2,S.trim);W.B(S.met,L/2,.45,.24,L+.4,.9,.16,WHITE);W.B(S.trim,L/2,4.55,.35,L+.7,.72,.7,RUST);W.B(S.met,L/2,3.0,.3,L+.2,.12,.14,INK2);W.B(S.met,L/2,.95,.3,L+.2,.14,.3,WHITE);for(let u=0;u<=L+.01;u+=L/Math.round(L/4.2))W.B(S.met,u,2.1,.28,.26,4.3,.2,INK);return W};
 clad(NE,NW,13,2.5,2.5,3);const Y=clad(SW,SE,13,2.5,2.5,5);if(Y){/* the door to Alimzhanov street, where the map has it */Y.B(S.met,51.3,1.55,.45,2.3,3.1,.5,INK);Y.G(50.35,52.25,.1,2.8,TEAL,.72)}const W=clad(SE,NE,17,1.2,10.5,1);if(!W)return;
 /** a flat roof on the street side: lid, soffit and the edges that can be seen */
 const roof=(a,b,o0,o1,y,h,fc=RUST,sc=RUST)=>{const p=(u,o,v)=>W.pt(u,v,o),N=W.n,T=[EU[0],0,EU[1]];quad(S.met,p(a,o0,y+h),p(b,o0,y+h),p(b,o1,y+h),p(a,o1,y+h),[0,1,0],INK2);quad(S.trim,p(a,o0,y),p(b,o0,y),p(b,o1,y),p(a,o1,y),[0,-1,0],sc);
  quad(S.met,p(a,o1,y),p(b,o1,y),p(b,o1,y+h),p(a,o1,y+h),N,fc);for(const[u,g]of[[a,-1],[b,1]])quad(S.met,p(u,o0,y),p(u,o1,y),p(u,o1,y+h),p(u,o0,y+h),T.map(v=>v*g),RUST)};
 roof(-.3,PORT[0],.3,6,4.3,.55);roof(PORT[1],W.L+.3,.3,2.3,4.45,.35);roof(...PORT,.3,11.4,4.2,.75,WHITE,LIT);
 for(const[u,o]of[[.4,5.6],[19,5.6],[PORT[0]+.5,10.9],[PORT[1]-.5,10.9]]){const q=east(u,o),g=loc(q,-.2),t=W.pt(u,4.4,o)[1];kit.box(S.met,g[0],(g[1]+t)/2,g[2],EU[0],EU[1],.42,t-g[1],.42,RUST,true);post(g[0],g[2],.34)}
 // the doors under the big roof stand a little before the glass
 for(const u of[41,46.5]){W.B(S.met,u,1.6,.5,3.4,3.2,.6,INK);W.G(u-1.45,u-.05,.1,2.9,TEAL,.83);W.G(u+.05,u+1.45,.1,2.9,TEAL,.83)}}

function flats(kit){const{S,hash}=kit,K=tools(kit),W=K.wall(BX,BZ,...B0,...B1);if(!W)return;const L=W.L,OUT=.8,top=FLOOR(4),box=(m,a,b,y0,y1,o0,o1,c)=>W.B(m,(a+b)/2,(y0+y1)/2,(o0+o1)/2,b-a,y1-y0,o1-o0,c);
 W.G(0,L,4.2,top+.1,SHADE,.2,S.trim);W.G(0,L,-1.6,3.5,C('#3d3b3c'),.07,S.trim);/* dark sheet between the shop windows */
 /** a window with a white frame and one bar, on the plane o */
 const win=(w,a,b,y0,y1,o,bars=1)=>{w.G(a-.07,b+.07,y0-.07,y1+.07,FRAME,o+.02,S.trim);const n=bars+1,d=(b-a)/n;for(let i=0;i<n;i++)w.G(a+i*d+.03,a+(i+1)*d-.03,y0,y1,ROOM,o+.05)};
 for(let s=0;s<4;s++){const a=s*SPAN,m=[a+.35,a+6.6,a+SPAN-6.6,a+SPAN-.35];
  // piers and the wall with the two windows of the stair and the kitchen between a pair of loggias
  box(S.trim,a,m[0],4.2,top,.2,OUT,BLOCK);box(S.trim,m[3],a+SPAN,4.2,top,.2,OUT,BLOCK);box(S.trim,m[1],m[2],4.2,top,.2,OUT,BLOCK);
  for(let j=0;j<4;j++){const y=FLOOR(j),mid=(m[1]+m[2])/2;for(const g of[-1.25,1.25])win(W,mid+g-.65,mid+g+.65,y+.95,y+2.4,OUT);if(hash(s,j,72)<.5)box(S.met,mid-.4,mid+.35,y+.25,y+.78,OUT,OUT+.32,PLASTIC);
   for(const[e,l,r]of[[0,m[0],m[1]],[1,m[2],m[3]]]){const end=s===3&&e===1,kind=end?[1,1,0,2][j]:(q=>q<.3?0:q<.78?1:2)(hash(s*2+e,j,73)),o=kind===2?OUT+.35:OUT;
    // slab and solid front; open ones show the wall behind, a door and a window
    box(S.trim,l,r,y-.16,y+1,o-.12,o,FRONT);box(S.trim,l,r,y-.16,y,.2,o-.12,SHADE);
    if(kind===0){const p=(u,v)=>W.pt(u,y+1,v);K.quad(S.trim,p(l,o-.12),p(r,o-.12),p(r,o),p(l,o),[0,1,0],SMOOTH);win(W,l+.7,l+1.5,y+.1,y+2.35,.22,0);win(W,l+1.8,l+3.6,y+.95,y+2.35,.22);continue}
    if(kind===2)box(S.trim,l,r,y+2.72,y+2.86,.2,o+.06,BAND);
    const n=5;box(S.trim,l,r,y+2.48,y+3,o-.1,o,kind===2?FRAME:FRONT);W.G(l,r,y+1,y+2.48,FRAME,o-.04,S.trim);for(let i=0;i<n;i++){const d=(r-l)/n,blind=hash(s*9+e*4+i,j,74)<.13;W.G(l+i*d+.06,l+(i+1)*d-.06,y+1.07,y+2.42,blind?PLASTIC:ROOM,o-.01,blind?S.trim:S.gl)}
    if(hash(s*2+e,j,75)<.35)box(S.met,r-1.1,r-.3,y+.2,y+.75,o,o+.32,PLASTIC)}}}
 // the dark edge of the roof and the attic of blocks behind it, with its slots
 box(S.trim,-.25,L+.25,top,top+.2,.05,OUT+.35,BAND);const p=(u,v,y)=>W.pt(u,y,v),T=[BU[0],0,BU[1]],Y=[top+.1,top+1.95];
 for(const[a,b,c,d,n]of[[.3,-.35,L-.3,-.35,W.n],[L-.3,-10.6,.3,-10.6,W.n.map(v=>-v)],[L-.3,-.35,L-.3,-10.6,T],[.3,-10.6,.3,-.35,T.map(v=>-v)]])K.quad(S.trim,p(a,b,Y[0]),p(c,d,Y[0]),p(c,d,Y[1]),p(a,b,Y[1]),n,ATTIC);
 K.quad(S.trim,p(.3,-.35,Y[1]),p(L-.3,-.35,Y[1]),p(L-.3,-10.6,Y[1]),p(.3,-10.6,Y[1]),[0,1,0],SHADE);box(S.trim,.2,L-.2,Y[1],Y[1]+.12,-.6,-.25,BAND);
 for(let i=0,n=24;i<n;i++){const u=1.6+i*(L-3.2)/(n-1);W.G(u-.13,u+.13,top+.75,top+1.35,BAND,-.32,S.trim)}for(const y of[.72,1.33])W.G(.3,L-.3,top+y,top+y+.03,SHADE,-.335,S.trim);
 // shops: one dark band along the whole house, a pale ledge over it
 box(S.trim,0,L,3.45,4.12,.15,1,BAND);box(S.trim,-.1,L+.1,4.12,4.3,.15,1.25,PLASTIC);
 // the summer roofs of the terraces and the wooden boxes of their hedges
 for(const[a,b]of BOXES){/* the ground falls away from the floor of the house: boxes and posts stand on the ground */for(let i=0,n=4,d=(b-a)/n;i<n;i++){const g=K.loc(front(a+(i+.5)*d,BO));kit.box(S.trim,g[0],g[1]+.22,g[2],BU[0],BU[1],d-.04,.8,.84,WOOD,true)}const q=(u,o,y)=>W.pt(u,y,o);K.quad(S.trim,q(a,1,3.35),q(b,1,3.35),q(b,BO+.1,2.75),q(a,BO+.1,2.75),[W.n[0]*.17,.98,W.n[2]*.17],AWN);K.quad(S.trim,q(a,1,3.34),q(b,1,3.34),q(b,BO+.1,2.74),q(a,BO+.1,2.74),[0,-1,0],AWN.map(v=>v*.6));W.G(a,b,2.5,2.75,AWN,BO+.1,S.trim);
  for(const u of[a+.1,b-.1]){const f=K.loc(front(u,BO),-.1),t=q(u,BO,2.75);kit.rod(S.met,f,t,.05,BAND);K.post(f[0],f[2],.1)}}
 // the ends: smooth grey walls, a column of windows on the side of the yard
 for(const[A,B,at]of[[[-1066.5,-331.5],B0,2.6],[B1,[-1073.4,-403.95],8.3]]){const E=K.wall(BX,BZ,...A,...B);if(!E)continue;E.G(-.02,E.L+(at<5?.8:0),at<5?3.2/* the door of the map stays free */:0,top,SMOOTH,.2,S.trim);if(at>5)E.G(-.8,0,4.2,top,SMOOTH,.2,S.trim);for(let j=0;j<4;j++)win(E,at-.75,at+.75,FLOOR(j)+.95,FLOOR(j)+2.4,.2)}
 // the cafe: a dark band over its glass on the two sides that the street sees
 for(const[A,B]of[[[-1055.7,-405.8],[-1056.5,-413.8]],[[-1056.5,-413.8],[-1073.3,-412.4]]]){const E=K.wall(-1064,-409,...A,...B);if(!E)continue;const l=E.L;E.G(0,l,.4,3.1,ROOM,.2);E.B(S.trim,l/2,4.1,.4,l+.8,1.9,.8,C('#2c2e33'));E.B(S.trim,l/2,.2,.25,l+.2,.6,.2,BAND);for(let i=0,n=Math.round(l/2.8);i<=n;i++)E.B(S.met,l*i/n,1.7,.26,.12,3,.16,BAND)}}

export function draw(kit){const{here}=kit;if(here(X,Z))plaza(kit);if(here(HX,HZ))hotel(kit);if(here(BX,BZ))flats(kit)}
