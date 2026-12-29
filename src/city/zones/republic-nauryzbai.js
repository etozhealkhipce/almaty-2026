// Zone republic, Nauryzbai Batyr street: the twin towers 152A and 152B of 2004. Outlines and 16 storeys: OpenStreetMap; looks from photographs that were only looked at (kn.kz, krisha.kz, korter.kz, pages without a date of the pictures).
// Counted there: 4 storeys of brown stone, 11 rows of windows over them on the gable faces, 12 loggias, the top three balconies of a stack larger than the rest, four corner oriels. Estimated: a storey of 3 m, so the brown part ends at 12 m,
// the outer walls at 38.5 m, the eaves at 43 and 45.6 m; depth of bays, eaves and gables. The two gables of a tower look south-west (loggias) and north-east (windows only). Format: README.md here, tools: republic-parts.js.
import {C,NIGHT,PANE,tools,r2} from './republic-parts.js';
/** a tower by the corners of its gable face to the south-west and the depth behind it; at(a, b): metres along that face from its middle, metres out of the middle of the tower */
const tower=(W,S,D)=>{const l=Math.hypot(S[0]-W[0],S[1]-W[1]),t=[(S[0]-W[0])/l,(S[1]-W[1])/l],n=[-t[1],t[0]],c=[(W[0]+S[0])/2-n[0]*D/2,(W[1]+S[1])/2-n[1]*D/2];return{c,t,n,at:(a,b)=>[c[0]+a*t[0]+b*n[0],c[1]+a*t[1]+b*n[1]]}};
const TW=[tower([-1217.1,1965.4],[-1200.85,1987],24.4),tower([-1212.55,2010.1],[-1196.4,2031.5],24.4)];
const BEIGE='#dccdab',STONE='#7b5b4c',mir=P=>[...P,...P.map(([a,b])=>[a,-b]).reverse()],both=P=>[...P,...P.map(([a,b])=>[-a,b]).reverse()];
// quarter outlines; pieces of wall under 1.8 m get no windows from the facade shader, which is how the blank corners are made
const GABLE=[[9.4,11.3],[8,12.4],[4.3,12.4],[4.3,12.8],[0,12.8]],CORE=mir([...GABLE,...GABLE.slice(0,-1).map(([a,b])=>[-a,b]).reverse()]),
 SIDE=[[12.6,11.6],[12.6,9.95],[12.6,8.3],[12.6,6.7],[12.6,5.2],[13.2,5.2],[13.2,0]],WING=[[9.4,11.6],...SIDE,...SIDE.slice(0,-1).map(([a,b])=>[a,-b]).reverse(),[9.4,-11.6]],
 FOOT=mir(both([[13.5,5.5],[13,5.5],[13,8.4],[13,11.9],[8.7,11.9],[8.7,12.7],[4.6,12.7],[4.6,13.1]])),box=(a,b0,b1)=>[[a,b1],[-a,b1],[-a,b0],[a,b0]];
const V=[[CORE,43,14],[WING,37,12],[WING.map(([a,b])=>[-a,b]),37,12],[FOOT,12.1,4,4,STONE],[box(7.6,-11.4,11.4),45.6,15],[box(4.2,9.6,12.5),48.9,16],[box(4.2,-12.5,-9.6),48.9,16],[box(2.3,9.7,12.4),51.2,16],[box(2.3,-12.4,-9.7),51.2,16]];
export const houses=TW.map(w=>[...r2(w.c),{gone:true}]);
export const build=TW.flatMap(w=>V.map(([P,h,lv,k=10,wall=BEIGE])=>({ring:P.flatMap(p=>r2(w.at(...p))),kind:4,lv,h,k,sd:.3,wall,shape:0})));
/** low walls of rough stone before the shops (the photographs show a terrace; here the ground is level) and the pillars of the gate: things to run into */
const LOW=[[0,-6.5,-2.2],[0,2.2,11.6],[1,-7.5,-2.2],[1,2.2,6.6]].map(([i,a,b])=>[TW[i].at(a,14.4),TW[i].at(b,14.4)]),GATE=[2033.6,2038.2,2043.9,2047.5].map(z=>[-1219.5+(z-2033.6)*.075,z]);
export const fences=[...LOW.map(P=>({kind:1,h:.8,P:P.map(p=>r2(p))})),...GATE.map(([x,z])=>({kind:1,h:3,P:[r2([x-.02,z-.25]),r2([x+.02,z+.25])]}))];
/** old trees between the street and the drive, as the photographs show them; places by eye */
export const trees=[[-1228,1971.5,14,'street'],[-1227.2,1983,13,'elm'],[-1225.4,1995,15,'street'],[-1224.2,2004.5,13,'street'],[-1222.4,2017,14,'elm'],[-1221.4,2027.5,13,'street']];
export const cars=[],boards=[],masts=[],inlay=[];
const PALE=C('#cfcac0'),SLATE=[.145,.155,.172],SLATE2=[.2,.21,.225],BROWN=C(STONE),SAND=C(BEIGE).map(v=>v*.97),GOLD=[.25,.165,.055],GOLD2=[.16,.105,.042],DIM=[.05,.052,.055],RED=C('#8a3f2c'),IRON=[.035,.035,.038];
/** rough stone on the slab sheet, blocks of 60 by 30 cm: a box over the plain wall of the fence */
function stone({S,X,Z,y},a,b,t,h,k=1){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-u[1],u[0]],p=(e,o,h)=>{const q=e?b:a,x=q[0]+n[0]*o+u[0]*(e?.12:-.12),z=q[1]+n[1]*o+u[1]*(e?.12:-.12);return[x-X,y(x,z)+h,z-Z]},c=(m,d)=>[...BROWN.map(v=>v*255*m*k),d],L=l*2+.5,F=[[0,0],[L,0],[L,h*2],[0,h*2]];
 for(const g of[1,-1])S.slab.face([p(0,t*g,-.2),p(1,t*g,-.2),p(1,t*g,h),p(0,t*g,h)],[n[0]*g,0,n[1]*g],[c(.8,190),c(.8,190),c(.95,60),c(.95,60)],F);
 for(const e of[0,1])S.slab.face([p(e,-t,-.2),p(e,t,-.2),p(e,t,h),p(e,-t,h)],[u[0]*(e?1:-1),0,u[1]*(e?1:-1)],[c(.8,190),c(.8,190),c(.95,60),c(.95,60)],[[0,0],[t*4,0],[t*4,h*2],[0,h*2]]);
 S.slab.face([p(0,-t-.04,h),p(1,-t-.04,h),p(1,t+.04,h),p(0,t+.04,h)],[0,1,0],[c(1.25,40),c(1.25,40),c(1.25,40),c(1.25,40)],[[.1,.1],[L,.1],[L,.5],[.1,.5]])}
/** the gate over the drive: pillars of stone and a flat arcade of terracotta plaster */
function gate(kit){const{S,X,Z,y}=kit,{quad}=tools(kit);if(!kit.here(...GATE[1]))return;const T=C('#a5604a'),t=.3,y0=Math.max(...GATE.map(p=>y(...p)));for(const p of GATE)stone(kit,[p[0]-.02,p[1]-.22],[p[0]+.02,p[1]+.22],.34,3.25+y0-y(...p));
 for(let i=0;i<3;i++){const a=GATE[i],b=GATE[i+1],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),n=[-d[1]/l,d[0]/l],K=6,q=(f,o,h)=>[a[0]+d[0]*f+n[0]*o-X,y0+h,a[1]+d[1]*f+n[1]*o-Z],arch=k=>3.2+.95*Math.sqrt(Math.max(0,1-(2*k/K-1)**2));
  for(let k=0;k<K;k++){const e=k/K,f=(k+1)/K,g=arch(k),h=arch(k+1);for(const o of[1,-1])quad(S.trim,q(e,t*o,g),q(f,t*o,h),q(f,t*o,4.6),q(e,t*o,4.6),[n[0]*o,0,n[1]*o],T);quad(S.trim,q(e,-t,g),q(e,t,g),q(f,t,h),q(f,-t,h),[0,-1,0],T.map(v=>v*.6))}
  for(const o of[1,-1])quad(S.trim,q(0,.42*o,4.55),q(1,.42*o,4.55),q(1,.42*o,4.8),q(0,.42*o,4.8),[n[0]*o,0,n[1]*o],T.map(v=>v*1.15));quad(S.trim,q(0,-.42,4.8),q(1,-.42,4.8),q(1,.42,4.8),q(0,.42,4.8),[0,1,0],T)}}
export function draw(kit){const{S,X,Z,here,hash}=kit,{quad,house}=tools(kit);gate(kit);for(const[a,b]of LOW)if(here(...a))stone(kit,a,b,.19,.92);
 for(const w of TW){if(!here(...w.c))continue;const H=house(...w.c);if(!H)continue;
  const p=(a,b,h)=>{const q=w.at(a,b),x=q[0]-X,z=q[1]-Z;return[x,H.y(x,z,h),z]},dir=(a,b,y=0)=>{const l=Math.hypot(a,b,y)||1;return[(a*w.t[0]+b*w.n[0])/l,y/l,(a*w.t[1]+b*w.n[1])/l]},Q=(m,A,n,c)=>quad(m,p(...A[0]),p(...A[1]),p(...A[2]),p(...A[3]),n,c);
  /** a moulding along a way in plan (outside on the left when g = 1), its section as [out, height]; the corners are mitred */
  const band=(P,sec,c,m=S.trim)=>{const N=P.slice(1).map((q,i)=>{const d=[q[0]-P[i][0],q[1]-P[i][1]],l=Math.hypot(...d);return[-d[1]/l,d[0]/l]}),K=P.map((_,i)=>{const a=N[Math.max(0,i-1)],b=N[Math.min(N.length-1,i)],d=Math.max(.5,1+a[0]*b[0]+a[1]*b[1]);return[(a[0]+b[0])/d,(a[1]+b[1])/d]}),at=(i,s)=>[P[i][0]+K[i][0]*s[0],P[i][1]+K[i][1]*s[0],s[1]];
   for(let i=0;i<N.length;i++)for(let k=0;k+1<sec.length;k++){const a=sec[k],b=sec[k+1],o=b[1]-a[1],u=a[0]-b[0];Q(m,[at(i,a),at(i+1,a),at(i+1,b),at(i,b)],dir(N[i][0]*o,N[i][1]*o,u),o>.3?c:c.map(v=>v*(u<0?.62:1.12)))}};
  const flare=(h0,h1,out,n=3)=>{const s=[[0,h0]];for(let k=1;k<=n;k++){const o=out*k/n,a=h0+(h1-h0)*(k-.7)/n,b=h0+(h1-h0)*k/n;s.push([o,a],[o,b])}s.push([-.3,h1+.03]);return s};
  /** a wall seen from outside: at(along to the right, up, out) */
  const wall=(f,n)=>({n,at:f,R:(m,u,h,W,T,o,c)=>Q(m,[f(u-W/2,h,o),f(u+W/2,h,o),f(u+W/2,h+T,o),f(u-W/2,h+T,o)],n,c),
   /** a shelf or a parapet: front, top, underside, two ends */
   B(m,u,h,W,T,o0,o1,c,e=0){const a=u-W/2,b=u+W/2;Q(m,[f(a+e,h,o1),f(b-e,h,o1),f(b-e,h+T,o1),f(a+e,h+T,o1)],n,c);if(h<14)Q(m,[f(a+e,h+T,o1),f(b-e,h+T,o1),f(b,h+T,o0),f(a,h+T,o0)],[0,1,0],c.map(v=>v*1.1));/* nobody looks down on the higher ones */Q(m,[f(a+e,h,o1),f(b-e,h,o1),f(b,h,o0),f(a,h,o0)],[0,-1,0],c.map(v=>v*.6));const s=f(b,h,0),q=f(a,h,0),d=dir(s[0]-q[0],s[1]-q[1]);for(const[x,y,g]of[[a,a+e,-1],[b,b-e,1]])Q(m,[f(x,h,o0),f(y,h,o1),f(y,h+T,o1),f(x,h+T,o0)],d.map(v=>v*g),c)},
   /** panes one over the other with the light frame of the glass sheet round each */
   G(u,h0,h1,W,k,o,c){for(let i=0;i<k;i++){const a=h0+(h1-h0)*i/k,b=h0+(h1-h0)*(i+1)/k,q=(z=>z<.34?.42+z*.5:.8+.4*z)(hash(u*7+w.c[0],a*3+w.c[1],97)),v=[p(...f(u-W/2,a,o)),p(...f(u+W/2,a,o)),p(...f(u+W/2,b,o)),p(...f(u-W/2,b,o))];S.gl.quad(...v,n,[0,0,1,0,1,1,0,1],c.map(x=>x*q))}}});
  // ---- the gable faces: g = 1 south-west, -1 north-east
  for(const g of[1,-1]){const F=b=>wall((u,h,o)=>[g*u,g*(b+o),h],dir(0,g)),M=F(12.8),Y=F(12.4),B1=F(12.7),B0=F(11.9),BM=F(13.1);
   // stone cornice between the brown and the beige part, eaves of the two steps of the top
   for(const s of[1,-1]){const turn=P=>s*g>0?P.map(([a,b])=>[a*g*s,b*g]).reverse():P.map(([a,b])=>[a*g*s,b*g]);
    band(turn([[4.3,12.4],[8,12.4],[9.4,11.3],[9.4,0]]),flare(40.7,43.2,2.2),SLATE);band(turn([[4.6,11.4],[7.6,11.4],[7.6,0]]),flare(44.1,45.9,1.9,2),SLATE);
    band(turn([[4.6,13.1],[4.6,12.7],[8.7,12.7],[8.7,11.9],[11.3,11.9]]),[[0,11.4],[.22,11.5],[.22,11.8],[.42,11.9],[.42,12.35],[-.3,12.4]],SLATE2);
    // bays: wide windows, balconies on the four storeys under the eaves, narrow windows on the slanting piece
    const D=[s*1.1,1.4],u=s*6.15,ld=Math.hypot(1.4,1.1),sp=wall((v,h,o)=>{const q=.5+v/ld,a=8+1.4*(s>0?q:1-q),b=12.4-1.1*(s>0?q:1-q);return[g*s*(a+1.1/ld*o),g*(b+1.4/ld*o),h]},dir(g*D[0],g*D[1]));
    for(let l=4;l<14;l++){const h=1.5+l*3,top=l>8&&l<13;Y.G(u,h-(top?.5:0),h+1.6,top?3:2.6,1,.04,top?DIM:[.075,.07,.06]);if(top)sp.G(0,h,h+1.55,.95,1,.03,DIM);if(!top)Y.R(S.trim,u,h-.32,2.9,.24,.05,SAND.map(v=>v*1.12));else{Y.B(S.trim,u,h-1.05,3.5,1.05,0,.55,PALE,.2);sp.B(S.trim,0,h-1.05,1.5,1.05,0,.4,PALE,.1)}}
    // brown storeys: golden windows in pairs over a shop front between pillars, a lintel over it
    if(g>0){for(const e of[-1,1])B1.G(u+e*.8,7.4,10.9,1.25,2,.05,GOLD);B1.B(S.trim,u,6,4.4,.55,0,.75,SLATE2);for(const e of[-1,1])B1.B(S.trim,u+e*1.95,0,.6,6,0,.55,BROWN);for(const e of[-.85,.85])B1.G(u+e,.5,5.8,1.65,2,.06,GOLD2);B0.G(s*10.2,6.6,10.8,.95,2,.05,GOLD)}
    else for(let l=1;l<4;l++)B1.R(S.trim,u,.35+l*3,4,.2,.06,SLATE2)}
   // the pier in the middle: its wall over the eaves, the round gable of three rolls, golden panes round the arch
   const R=4.3,y0=46,K=10,pol=(r,k,o,b=12.8)=>{const a=Math.PI*k/K;return[g*-Math.cos(a)*r,g*(b+o),y0+Math.sin(a)*r]};
   M.R(S.trim,0,42.6,2*R,y0-42.6,.01,SAND);for(let k=0;k<K;k++){const a=Math.PI*(k+.5)/K,out=(s)=>dir(-Math.cos(a)*g*s,0,Math.sin(a)*s);Q(S.trim,[pol(0,k,.01),pol(R,k,.01),pol(R,k+1,.01),pol(0,k,.01)],M.n,SAND);
    for(const[r0,r1,o0,o1]of[[R,4.75,0,.35],[4.75,5.2,.35,.7],[5.2,5.65,.7,1.05]]){Q(S.trim,[pol(r0,k,o1),pol(r1,k,o1),pol(r1,k+1,o1),pol(r0,k+1,o1)],M.n,SLATE2);Q(S.trim,[pol(r0,k,o0),pol(r0,k,o1),pol(r0,k+1,o1),pol(r0,k+1,o0)],out(-1),SLATE.map(v=>v*.7))}
    Q(S.trim,[pol(5.65,k,1.05),pol(5.65,k,-3.4),pol(5.65,k+1,-3.4),pol(5.65,k+1,1.05)],out(1),SLATE);Q(S.trim,[pol(0,k,-3.3),pol(5.65,k,-3.3),pol(5.65,k+1,-3.3),pol(0,k,-3.3)],dir(0,-g),SLATE2)}
   for(let k=0;k<9;k++){const q=(r,i)=>p(...(a=>[g*-Math.cos(a)*r,g*12.85,y0+Math.sin(a)*r])(Math.PI*i/9)),c=(k%3?GOLD:GOLD2).map(v=>v*1.1);S.gl.quad(q(2.7,k+.06),q(3.4,k+.06),q(3.4,k+.94),q(2.7,k+.94),M.n,PANE,c)}
   if(g>0){// a half round window, the tall strip of golden panes, the loggias one over the other between two shallow piers
    for(let k=0;k<6;k++){const q=(r,i,o)=>p(...(a=>[-Math.cos(a)*r,12.8+o,y0+.3+Math.sin(a)*r])(Math.PI*i/6));S.gl.quad(q(.02,k,.04),q(1.75,k,.04),q(1.75,k+1,.04),q(.02,k+1,.04),M.n,PANE,GOLD2);Q(S.trim,[[-Math.cos(Math.PI*k/6)*1.75,12.92,y0+.3+Math.sin(Math.PI*k/6)*1.75],[-Math.cos(Math.PI*k/6)*1.95,12.92,y0+.3+Math.sin(Math.PI*k/6)*1.95],[-Math.cos(Math.PI*(k+1)/6)*1.95,12.92,y0+.3+Math.sin(Math.PI*(k+1)/6)*1.95],[-Math.cos(Math.PI*(k+1)/6)*1.75,12.92,y0+.3+Math.sin(Math.PI*(k+1)/6)*1.75]],M.n,PALE)}
    M.G(-2.95,22,45.8,.72,10,.05,GOLD);const D=[.045,.036,.032];BM.R(S.met,1.75,6.4,3,5.1,.03,D);M.R(S.met,1.75,12.4,3,32.2,.03,D);for(const e of[-1,1])M.B(S.trim,1.75+e*1.72,12.4,.44,32.4,0,.3,SAND);for(let l=2;l<15;l++)(l<4?BM:M).B(S.trim,1.75,.75+l*3,4.3,1,0,.62,PALE,.12)}
   else{// two columns of windows, dark panels between them near the top
    for(let l=9;l<13;l++)M.R(S.trim,0,1.7+l*3,2,1.05,.04,SLATE2)}}
  // ---- the two other faces: s = -1 north-west, 1 south-east
  for(const s of[1,-1]){const F=a=>wall((u,h,o)=>[s*(a+o),-s*u,h],dir(s,0)),A=F(12.6),M=F(13.2),B=F(13.5),B0=F(13),turn=P=>s>0?P.map(([a,b])=>[a,b]).reverse():P.map(([a,b])=>[-a,b]);
   band(turn([[9.4,11.6],[12.6,11.6],[12.6,5.2],[13.2,5.2],[13.2,-5.2],[12.6,-5.2],[12.6,-11.6],[9.4,-11.6]]),flare(36.3,38.5,.75,2),SLATE);for(const g of[1,-1]){const P=[[10,11.6],[12.6,11.6],[12.6,9.2]].map(([a,b])=>[a,b*g]);band(turn(g>0?P:P.reverse()),flare(34.6,35.6,.5,2),SLATE)}
   band(turn([[13,8.4],[13,5.5],[13.5,5.5],[13.5,-5.5],[13,-5.5],[13,-8.4]]),[[0,11.3],[.25,11.5],[.25,11.85],[.45,11.95],[.45,12.4],[-.3,12.45]],SLATE2);
   for(const e of[-1,1]){B.G(e*2,1.2,10.9,1.35,5,.05,GOLD);B0.G(e*6.8,1.2,6.2,.95,3,.05,GOLD2);
    // the stack of balconies in the corner: small ones with iron rails, the upper three large, of ribbed metal
    A.R(S.met,e*7.1,13,1.7,23,.03,[.07,.062,.055]);for(let l=4;l<12;l++){const h=.65+l*3;if(l<9){A.B(S.trim,e*7.1,h,2,.14,0,.95,SLATE2);A.R(S.met,e*7.1,h+.5,1.9,.06,.9,IRON);A.R(S.met,e*7.1,h+1,1.9,.08,.9,IRON);for(let k=0;k<4;k++)A.R(S.met,e*7.1-.9+k*.6,h+.14,.05,.9,.9,IRON)}else A.B(S.trim,e*7.1,h,3.4,1.15,0,1.35,SLATE2,.5)}}
   // two dormers with round heads before a red roof, over the edge of the terrace
   const T=F(11.6);for(const e of[-1,1]){const u=e*1.1;T.B(S.trim,u,37.6,1.9,3.6,-2.2,0,PALE);T.G(u,38.3,41.1,1.05,2,.05,GOLD2);for(let k=0;k<4;k++){const q=(r,i,o)=>T.at(u-Math.cos(Math.PI*i/4)*r,41.1+Math.sin(Math.PI*i/4)*r,o),a=Math.PI*(k+.5)/4;Q(S.trim,[q(0,k,.02),q(.95,k,.02),q(.95,k+1,.02),q(0,k,.02)],T.n,PALE);S.gl.quad(p(...q(.02,k,.06)),p(...q(.55,k,.06)),p(...q(.55,k+1,.06)),p(...q(.02,k+1,.06)),T.n,PANE,GOLD2);Q(S.trim,[q(.95,k,.02),q(.95,k,-2.2),q(.95,k+1,-2.2),q(.95,k+1,.02)],dir(0,s*Math.cos(a),Math.sin(a)),RED)}}
   Q(S.trim,[T.at(-3.4,38,-.5),T.at(3.4,38,-.5),T.at(3.4,42,-2.1),T.at(-3.4,42,-2.1)],dir(s*.93,0,.37),RED);for(const h of[39,39.5])M.B(S.met,0,h,10.2,.05,-.3,-.25,IRON);
   // ---- the oriels on the corners: a stone corbel, two rows of golden glass, a flat red dome
   for(const g of[1,-1]){const ca=s*12.1,cb=g*11.1,n=8,q=(k,r,h)=>{const a=(k+.5)*Math.PI*2/n;return[ca+Math.cos(a)*r,cb+Math.sin(a)*r,h]};for(let k=0;k<n;k++){const a=(k+1)*Math.PI*2/n,x=Math.cos(a),z=Math.sin(a);if(x*s<-.35||z*g<-.35||x*s+z*g<-.2)continue;let v=[.7,4.9];
     for(const t of[[2.35,6.3],[2.35,6.8],[2,6.9],[2,11.1],[2.5,11.7],[2.5,12.4],[2,12.5],[2,14.1],[2.45,14.5],[2.45,15],[1.8,15.1],[1.3,15.8],[.05,16.2]]){const o=t[1]-v[1],i=v[0]-t[0],gl=v[0]===2&&t[0]===2,c=t[1]>15.1?RED:SLATE2,A=[q(k,v[0],v[1]),q(k+1,v[0],v[1]),q(k+1,t[0],t[1]),q(k,t[0],t[1])];if(gl){const m=o>3?3:1;for(let i=0;i<m;i++){const f=.65+.65*hash(k+ca+i*5,v[1]+w.c[1],98),h0=v[1]+o*i/m,h1=v[1]+o*(i+1)/m;S.gl.quad(p(...q(k,2,h0)),p(...q(k+1,2,h0)),p(...q(k+1,2,h1)),p(...q(k,2,h1)),dir(x,z),PANE,GOLD.map(e=>e*f*1.15))}}else Q(S.trim,A,dir(x*o,z*o,i),i<-.05?c.map(e=>e*.7):c);v=t}}}}}}
