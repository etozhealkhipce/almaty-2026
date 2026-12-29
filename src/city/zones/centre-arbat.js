// Zone centre, the Arbat: Zhibek Zholy street between Abylai Khan and Nazarbaev, closed to cars. Its frame, ground, plants and things; the houses are in centre-arbat-houses.js.
// Written by a = metres along the middle of the street from the kerb of Abylai Khan to the east, b = metres to the south of it. Lawns, fountains, long benches, tree rows and outlines: OpenStreetMap, edited 2019 to December 2026.
// Looks, only looked at: Wikimedia Commons (27 November 2022, 5 March 2023, 21 March 2025), Tengrinews (September 2017, 24 August 2023), Forbes Kazakhstan (18 November 2026), almatybyvadim.kz (autumn, no date). The rebuilding planned for 2025 was put off
// (Vlast, 28 April 2026), so this is the street of 2017 after the repair of 2023. By eye, good to a metre or two: single trees, lamps, the narrow beds in the middle, the boards on ropes. Not shown by any picture: the underpass below Nazarbaev, which is left as the map has it. Format: README.md here.
import {C,r2,tools} from './republic-parts.js';
const O=[-1013.6,-320.9],U=[.9948,-.10184];
export const at=(a,b)=>[O[0]+U[0]*a-U[1]*b,O[1]+U[1]*a+U[0]*b];
export const box=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(p=>r2(at(...p)));
const ring=s=>s.split(' ').map(p=>r2(at(...p.split(',').map(Number)))),rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- ground
/** lawns inside the paving: along the department store, along the long house, at Panfilov street, before the school; then those of the southern side */
const LAWN=['50.3,-8.2 50.2,-3.6 27.1,-4 27.2,-8.5','122.2,-7.6 122.3,-4.1 60.8,-4.3 60.8,-7.8','197.5,-8 197.5,-3.4 182.1,-2.7 173.8,-4.6 141.1,-3.9 141.1,-9.3 176.9,-8.8 183.2,-7.8','201,-8 201,-3.9 203.6,-4.1 216.7,-2.7 222.8,-3.1 257.7,-3 257.8,-7.7 247,-8 245.6,-7.5',
 '276.1,-3.7 283.5,-3.5 283.9,-6.9 276.2,-9.9','272.1,-9.1 272,-3 262.7,-3.1 262.7,-5.6','296.4,-2.7 304.6,-3.4 316,-2.7 323.1,-2.7 342.9,-2.8 342.9,-6.5 296.6,-8.2','376,-6.6 364,-6.9 350.9,-6.3 351,-4 355.7,-2.7 371.5,-5.1',
 '282.3,15 282.4,18.9 278,18.9 276.8,15.1','271.6,15 271.7,18.6 265.3,18.4 265.5,15','20,9.2 78,9.2 78,12.6 20,12.6','84,9.4 91,9.4 91,12.4 84,12.4','96.5,9.4 103.5,9.4 103.5,12.4 96.5,12.4','109,9.4 115.5,9.4 115.5,12.4 109,12.4','300,9.4 328,9.8 328,12.6 300,12.2','347,9.9 366,10.6 366,13.4 347,12.9','331,16.4 366,17.2 366,20.6 331,20.2'].map(ring);
/** narrow beds in the pale band */
const BED=['144,-2.4 172,-1.2 172.6,-.5 171,-.5 144.4,-1.6','213,1.1 218,2.5 224,2.6 219,1.2','237,1.1 242,2.5 248,2.6 243,1.2'].map(ring);
const PLAY=box(332,343.5,8.4,14);
/** the mouth of Baiseitova street belongs to the walk */
export const pave=[box(122,137,-1.6,15.6)];
export const inlay=[[2,box(13.6,60.5,-21.2,-3.8)],[2,box(13.6,22,3.2,17)],[0,box(143,204,4.3,6.2)],...LAWN.map(r=>[0,r]),...BED.map(r=>[11,r]),[8,PLAY,[46,74,82,255]]];
/** fountains: two groups of a high basin, a slab with small jets and a low basin, one plain basin before the school. [a0, a1, b0, b1] */
const FOUNT=[[83.5,97.4,-1.1,2.1,1],[98.8,112.7,-1.1,2.1,-1]],BASIN=[347.9,353.5,4,6.6];
/** long benches of boards: [a0, b0, a1, b1, depth, 1 = the wall of a bed behind it] */
const LONG=[[62,-4.0,84,-4.0,.62],[88,-4.0,118,-4.0,.62],[22,8.8,77,8.8,.6],[143.4,3.7,204,3.9,.62,1],[209,3.9,232,3.9,.62,1],[297,-9.1,340.8,-7.9,.6],[355.7,-2.2,371,-4.6,.6],[381.6,17.9,395.8,18.7,.6],[352,-8.2,376,-7.6,.6]];
const shutLine=(P,h=.45)=>({kind:5,h,P:P.map(p=>r2(at(...p)))}),loop=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1],[a0,b0]];
export const fences=[...FOUNT.map(f=>shutLine(loop(...f))),shutLine(loop(...BASIN)),...LONG.map(([a,b,c,d,w])=>shutLine([[a,b-w*.2],[c,d-w*.2]])),...LONG.map(([a,b,c,d,w])=>shutLine([[a,b+w*.3],[c,d+w*.3]]))];
export const shut=[...FOUNT,BASIN].map(f=>box(...f));
/** what the map plants here goes, the rows below follow the pictures */
export const clear=[box(14,141,-21,17),box(141,262,-20,3.5),box(262,376,-17,14)];

// ---------------------------------------------------------------- plants: old elms on the southern side and before the long house, young limes and spruces at the store, pines behind the long bench
const T=[];const put=(a,b,h,k)=>T.push([...r2(at(a,b)),+h.toFixed(1),k]);
[29,35.5,42,48].forEach((a,i)=>put(a,-6.2,5.2+rnd(i,1)*1.6,'birch'));[64,70.5,77,86,93,100.5,107,114,120].forEach((a,i)=>i%4===2?put(a,-6.1,4.6+rnd(i,2),3):put(a,-6,5+rnd(i,3)*2,'birch'));
[25,38,52,66,76,87.5,100,112].forEach((a,i)=>put(a,10.9,15+rnd(i,4)*4,i%3===1?'elm':'street'));
[148,163,181,194,206,221,236,251].forEach((a,i)=>put(a,-6.2,11.5+rnd(i,5)*4,i%2?'elm':'street'));[154,169,188,213,229,244].forEach((a,i)=>put(a,-6.4,1.6+rnd(i,6)*.7,4));
[146,151.5,157,163.5,169,175,181,187,193.5,199].forEach((a,i)=>put(a,6.6+rnd(i,7)*2.4,7+rnd(i,8)*3.5,i%4===3?3:2));[211,217.5,224,230].forEach((a,i)=>put(a,6.8+rnd(i,9)*2,6+rnd(i,10)*3,3));
for(let a=145,i=0;a<231;a+=1.7,i++)if(a<203||a>210)put(a,4.9+rnd(i,11)*.6,.75+rnd(i,12)*.4,4);
[[265.5,-4.6,4.4],[269.5,-6.6,5.4],[278.5,-6.2,5.8],[281.5,-4.8,3.9]].forEach(([a,b,h])=>put(a,b,h,3));[[268.5,16.8],[279.8,17]].forEach(([a,b],i)=>put(a,b,13+i*2,'street'));
[298.5,308,318,328,338].forEach((a,i)=>i%2?put(a,-5.4,6.5+i,3):put(a,-5.6,11+rnd(i,13)*3,'elm'));[302.5,313,323,333].forEach((a,i)=>put(a,-5.4,1.5+rnd(i,14)*.5,4));[354,362,370].forEach((a,i)=>put(a,-5.6,9+rnd(i,15)*4,i%2?'birch':'elm'));
[303,313.5,324,350,361].forEach((a,i)=>put(a,11.3,12.5+rnd(i,16)*4,i%2?'elm':'street'));for(let a=333,i=0;a<365;a+=3.1,i++)put(a,18.6+rnd(i,17)*.6,.9+rnd(i,18)*.5,4);
for(const[r,n]of[[[144.8,171.4,-1.95,-.9],19],[[215,222,1.7,2],6],[[239,246,1.7,2],6]])for(let i=0;i<n;i++){const t=(i+.5)/n;put(r[0]+(r[1]-r[0])*t,r[2]+(r[3]-r[2])*t,.45+rnd(i,19)*.25,4)}
export const trees=T;

// ---------------------------------------------------------------- things
/** benches with backs before the flower bed of the long house, bins, the slide: [x, z, where the front looks in degrees, 0 north and clockwise, model] */
const south=174.2,north=354.2,thing=(a,b,h,k)=>[...r2(at(a,b)),h,k];
export const things=[...[146.5,150.6,154.7,158.8].map(a=>thing(a,-3.45,south,'bench_iron')),...[80.6,94,106.5].map(a=>thing(a,8.5,north,'bench_slab')),...[60.6,86,119.5,142.6,207,260.2].map(a=>thing(a,a>200&&a<210?-2.9:-3.4,south,'bin')),...[78.6,206.6,298,346].map(a=>thing(a,a>200&&a<210?3.6:8.6,north,'bin')),
 thing(335.5,11.2,90,'slide'),thing(340.8,10.6,0,'seesaw')];
/** lamps with two bells on both sides */
const LAMP=[[24,-3.4],[52.6,-3.4],[85.8,-4.9],[108,-4.9],[140,-3.3],[175,-4],[199.3,-3.4],[232,-2.6],[260.2,-2.4],[294,-3],[322,-2.3],[349,-3.6],[374,-3.6],[36,8.2],[80.8,8],[107,8.1],[138,8.3],[165,3.2],[206.4,3.2],[236,3.3],[262,8.6],[290,8.8],[330,8.9],[345.5,8.9],[372,9.2]];
/** plain boards on ropes over the western part: a, colour */
const HUNG=[[34,'#2c7458'],[47,'#873a62'],[60.4,'#2c7458'],[72.6,'#873a62']];
const WOOD=C('#8a5a36'),WOOD2=C('#a56c3f'),PALEM=[.6,.6,.57],IRON=[.05,.05,.055],GRAN=[.235,.23,.222],GRAN2=[.125,.125,.128],UMB=[.5,.49,.45];
export function draw(kit){const{S,X,Z,here,y,box:B,rod,hash}=kit,{post,loc,quad,curb}=tools(kit),e=[U[0],U[1]],L=(a,b,h=0)=>loc(at(a,b),h),mine=(a,b)=>here(...at(a,b));
 // ---- long benches: a dark body, four boards on it; where a bed lies behind, boards on the front too. Beams that follow the slope, open below
 const beam=(p,q,w,h0,h1,c)=>{const dx=q[0]-p[0],dz=q[2]-p[2],l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,v=(e,g,h)=>[e[0]+nx*g,e[1]+h,e[2]+nz*g];quad(S.trim,v(p,-1,h1),v(q,-1,h1),v(q,1,h1),v(p,1,h1),[0,1,0],c);for(const g of[-1,1])quad(S.trim,v(p,g,h0),v(q,g,h0),v(q,g,h1),v(p,g,h1),[nx*g*2/w,0,nz*g*2/w],c)},cap=(p,q,w,h0,h1,c)=>{const dx=q[0]-p[0],dz=q[2]-p[2],l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,v=(g,h)=>[p[0]+nx*g,p[1]+h,p[2]+nz*g];quad(S.trim,v(-1,h0),v(1,h0),v(1,h1),v(-1,h1),[-dx/l,0,-dz/l],c)};
 for(const[a0,b0,a1,b1,w,wall]of LONG){const len=Math.hypot(a1-a0,b1-b0),n=Math.round(len/3),ta=(a1-a0)/len,tb=(b1-b0)/len,l=len/n,P=(t,o,h=0)=>L(a0+ta*t-tb*o,b0+tb*t+ta*o,h),body=wall?C('#6d4a30'):[.07,.06,.055];
  for(let i=0;i<n;i++){const t=i*l;if(!mine(a0+ta*(t+l/2),b0+tb*(t+l/2)))continue;const p=P(t,0),q=P(t+l,0);beam(p,q,w-.08,-.1,.42,body);if(!i)cap(p,q,w-.02,-.1,.47,body);if(i===n-1)cap(q,p,w-.02,-.1,.47,body);
   for(let k=0;k<4;k++){const o=(k-1.5)*w/4,c=(hash(i,k+a0,31)<.5?WOOD:WOOD2).map(v=>v*(.85+.3*hash(i*3,k+b0,32)));beam(P(t+.008,o),P(t+l-.008,o),w/4-.018,.42,.475,c)}
   if(wall)for(let k=0;k<3;k++)beam(P(t+.008,-w/2+.03),P(t+l-.008,-w/2+.03),.05,.01+k*.135,.13+k*.135,WOOD.map(v=>v*(.85+.3*hash(i,k+7,33))))}}
 // ---- lamps: a slim post with a foot, two scrolls, two bells with a lit glass under them
 for(const[a,b]of LAMP){if(!mine(a,b))continue;const g=L(a,b,-.02),H=5.4,P=(u,h)=>[g[0]-e[1]*u,g[1]+h,g[2]+e[0]*u]/* the arms reach across the walk */;rod(S.met,P(0,-.1),P(0,.95),.13,PALEM);rod(S.met,P(0,.9),P(0,H),.062,PALEM);for(const h of[.35,.95,3.1])rod(S.met,P(0,h),P(0,h+.07),.17-h*.02,PALEM);rod(S.met,P(0,H),P(0,H+.35),.03,PALEM);post(g[0],g[2],.18);
  for(const s of[-1,1]){const A=[[0,4.35],[.32,4.42],[.55,4.75],[.62,5.1],[.8,5.3],[1,5.22],[1.06,5]];for(let i=0;i+1<A.length;i++)rod(S.met,P(A[i][0]*s,A[i][1]),P(A[i+1][0]*s,A[i+1][1]),.028,PALEM);
   const c=P(1.06*s,0),n=8;for(let k=0;k<n;k++){const p=(t,r,h)=>[c[0]+Math.cos(t*Math.PI*2/n)*r,g[1]+h,c[2]+Math.sin(t*Math.PI*2/n)*r],m=(k+.5)*Math.PI*2/n,N=[Math.cos(m)*.8,.6,Math.sin(m)*.8];quad(S.met,p(k,.09,5.02),p(k+1,.09,5.02),p(k+1,.23,4.72),p(k,.23,4.72),N,PALEM);quad(S.met,p(k,.09,5.02),p(k+1,.09,5.02),p(k+1,0,5.06),p(k,0,5.06),[0,1,0],PALEM);quad(S.trim,p(k,.21,4.72),p(k+1,.21,4.72),p(k+1,.1,4.6),p(k,.1,4.6),[N[0],-.6,N[2]],[.75,.71,.6])}}}
 // ---- fountains of grey granite
 const jet=(a,b,h0,h,w)=>{const g=L(a,b),Y=kitY+h0;for(const[u,v]of[[1,0],[0,1]])S.spray.face([[g[0]-u*w*.5,Y,g[2]-v*w*.5],[g[0]+u*w*.5,Y,g[2]+v*w*.5],[g[0]+u*w*.3,Y+h,g[2]+v*w*.3],[g[0]-u*w*.3,Y+h,g[2]-v*w*.3]],[0,1,0],null,[[-1,1],[1,1],[1,.1],[-1,.1]])};let kitY=0;
 const flat=(P,h,c)=>{const v=P.map(p=>{const q=L(...p);return[q[0],kitY+h,q[2]]});c?S.slab.face(v,[0,1,0],P.map(()=>[...c.map(q=>q*255),20]),P.map(p=>[p[0]+40,p[1]+9])):S.pool.face(v,[0,1,0])},wall=(P,w,h0,h1,c)=>curb(P.map(p=>at(...p)),w,kitY+h0,kitY+h1,c,S.slab,1.2),
  side=(P,h0,h1,c)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,-(q[0]-p[0])/l],A=L(...p),D=L(...q),k=[...c.map(v=>v*255),70];S.slab.face([[A[0],kitY+h0,A[2]],[D[0],kitY+h0,D[2]],[D[0],kitY+h1,D[2]],[A[0],kitY+h1,A[2]]],[U[0]*n[0]-U[1]*n[1],0,U[1]*n[0]+U[0]*n[1]],[k,k,k,k],[[40,.05],[40+l,.05],[40+l,.05+h1-h0],[40,.05+h1-h0]])});
 for(const[a0,a1,b0,b1,g]of FOUNT){const am=(a0+a1)/2;if(!mine(am,.5))continue;kitY=y(...at(am,.5))+.01;const q=(u,v)=>[g>0?a0+u:a1-u,g>0?b0+v:b1-v],R=(u0,u1,v0,v1)=>{const P=[q(u0,v0),q(u1,v0),q(u1,v1),q(u0,v1)];return P};
  wall(R(.15,13.7,.15,3.05),.3,-.35,.27,GRAN);flat(R(.2,13.6,.2,3),.05,GRAN2);// the outer kerb and the dark trough in it
  wall(R(1.05,4.45,.65,2.6),.36,0,.76,GRAN);flat(R(1.1,4.4,.7,2.55),.6);
  const D=[q(4.65,.75),q(9.6,.45),q(11,1.4),q(10.2,2.75),q(6,2.75),q(4.65,2.4)];side(g>0?D:D.slice().reverse(),0,.62,GRAN);flat(D,.62,GRAN2);
  wall(R(10.9,13.2,.7,2.5),.24,0,.42,GRAN);flat(R(11,13.1,.8,2.4),.3);
  for(const u of[1.9,2.75,3.6])jet(...q(u,1.62),.6,1.25-.2*Math.abs(u-2.75),.42);jet(...q(12,1.6),.3,.9,.36);for(let i=0;i<15;i++)jet(...q(5.6+(i%5)*.95,1.05+(i/5|0)*.62),.62,.16,.1)}
 {const[a0,a1,b0,b1]=BASIN,am=(a0+a1)/2,bm=(b0+b1)/2;if(mine(am,bm)){kitY=y(...at(am,bm))+.01;const R=d=>[[a0+d,b0+d],[a1-d,b0+d],[a1-d,b1-d],[a0+d,b1-d]];wall(R(.17),.34,-.35,.46,GRAN);flat(R(.2),.3);for(const u of[-1.6,0,1.6])jet(am+u,bm,.3,.8,.34)}}
 // ---- slot gutters: a dark strip of iron along the bench of the store and before the shops of the long house
 for(const[a0,a1,b]of[[16,120,-2.95],[143,256,-19.2]])for(let a=a0;a<a1;a+=2){if(!mine(a+1,b))continue;const c=[[a,b-.1],[a+2,b-.1],[a+2,b+.1],[a,b+.1]].map(p=>L(...p,.022));quad(S.met,...c,[0,1,0],IRON);for(let k=0;k<5;k++){const u=a+.2+k*.4,d=[[u,b-.085],[u+.03,b-.085],[u+.03,b+.085],[u,b+.085]].map(p=>L(...p,.026));quad(S.met,...d,[0,1,0],[.2,.2,.2])}}
 // ---- boards on ropes between thin posts, both sides plain
 for(const[a,c]of HUNG){const p=L(a,-3.2),q=L(a,8.2),H=6.3,n=[q[0]-p[0],q[2]-p[2]],l=Math.hypot(...n),t=[n[0]/l,n[1]/l],Y=Math.max(p[1],q[1]);if(!mine(a,2.5))continue;for(const g of[p,q]){rod(S.met,[g[0],g[1]-.1,g[2]],[g[0],Y+H+.9,g[2]],.05,[.2,.2,.2]);post(g[0],g[2],.14)}for(const h of[H+.62,H-.02])rod(S.met,[p[0],Y+h,p[2]],[q[0],Y+h,q[2]],.012,[.1,.1,.1]);B(S.trim,(p[0]+q[0])/2,Y+H+.3,(p[2]+q[2])/2,t[0],t[1],7.6,.62,.03,C(c).map(v=>v*.9),true)}
 // ---- the kerb where the asphalt of Baiseitova street begins
 for(let a=125.4;a<133.6;a+=1){if(!mine(a+.5,15.6))continue;const p=L(a+.5,15.6);B(S.trim,p[0],p[1]-.1,p[2],e[0],e[1],.985,.26,.18,[.3,.295,.28],true)}
 // ---- a mast with cameras, grey boxes on it, at Panfilov street
 if(mine(292.5,-1.9)){const g=L(292.5,-1.9),P=(u,h)=>[g[0]+e[0]*u,g[1]+h,g[2]+e[1]*u];rod(S.met,P(0,-.1),P(0,6.3),.09,PALEM);rod(S.met,P(0,5.7),P(2.7,5.95),.04,PALEM);for(const[h,w]of[[1.55,.34],[2.6,.3],[5.95,.5]])B(S.met,P(0,h)[0],g[1]+h,P(0,h)[2],e[0],e[1],w,w*1.35,.26,[.42,.42,.4],true);B(S.met,P(2.6,5.75)[0],g[1]+5.8,P(2.6,5.75)[2],e[0],e[1],.3,.16,.14,PALEM,true);post(g[0],g[2],.2)}
 // ---- two leaning blocks as tall as the bronze horns that stand here, without their shape
 for(const[a,b,s]of[[165.5,.1,1],[169.3,.7,-1]]){if(!mine(a,b))continue;const g=L(a,b),c=C('#5a3b29'),p=(u,v,h)=>[g[0]+e[0]*u-e[1]*v,g[1]+h,g[2]+e[1]*u+e[0]*v],A=[[-.55,-.4],[.55,-.4],[.55,.4],[-.55,.4]],q=(i,t)=>p(A[i%4][0]*(1-.35*t)+s*.55*t*t,A[i%4][1]*(1-.3*t),t*2.9-.05*(t<.1));for(let i=0;i<4;i++)for(let k=0;k<4;k++){const n=[[0,-1],[1,0],[0,1],[-1,0]][i];quad(S.trim,q(i,k/4),q(i+1,k/4),q(i+1,(k+1)/4),q(i,(k+1)/4),[e[0]*n[0]-e[1]*n[1],0,e[1]*n[0]+e[0]*n[1]],c)}quad(S.trim,q(0,1),q(1,1),q(2,1),q(3,1),[0,1,0],c);post(g[0],g[2],.6)}
 // ---- terraces: tables under umbrellas before the store and the long house
 for(const[a,b]of[[96,-12.6],[101,-12.6],[106,-12.6],[212,-13],[217,-13],[151,19.5],[156.5,19.8]]){if(!mine(a,b))continue;const g=L(a,b),p=(t,r,h)=>[g[0]+Math.cos(t)*r,g[1]+h,g[2]+Math.sin(t)*r];rod(S.met,p(0,0,0),p(0,0,2.75),.03,IRON);B(S.trim,g[0],g[1]+.03,g[2],1,0,.5,.07,.5,[.2,.2,.2],false);B(S.trim,g[0],g[1]+.73,g[2],e[0],e[1],.8,.04,.8,WOOD2);
  for(let k=0;k<8;k++){const t=k*Math.PI/4,u=t+Math.PI/4,m=(t+u)/2;quad(S.trim,p(t,1.35,2.25),p(u,1.35,2.25),p(u,0,2.72),p(t,0,2.72),[Math.cos(m)*.33,.94,Math.sin(m)*.33],UMB);quad(S.trim,p(t,1.33,2.24),p(u,1.33,2.24),p(u,0,2.7),p(t,0,2.7),[0,-1,0],UMB.map(v=>v*.55));quad(S.trim,p(t,1.35,2.08),p(u,1.35,2.08),p(u,1.35,2.25),p(t,1.35,2.25),[Math.cos(m),0,Math.sin(m)],UMB)}
  for(const s of[-1,1]){const c=[g[0]+e[0]*.78*s,g[2]+e[1]*.78*s];B(S.trim,c[0],g[1]+.45,c[1],e[0],e[1],.42,.04,.42,IRON,true);B(S.trim,c[0]+e[0]*.2*s,g[1]+.68,c[1]+e[1]*.2*s,e[0],e[1],.03,.42,.4,IRON,true);for(const u of[-1,1])for(const v of[-1,1])rod(S.met,[c[0]+e[0]*.18*u-e[1]*.18*v,g[1],c[1]+e[1]*.18*u+e[0]*.18*v],[c[0]+e[0]*.18*u-e[1]*.18*v,g[1]+.45,c[1]+e[1]*.18*u+e[0]*.18*v],.012,IRON)}post(g[0],g[2],.75)}}
