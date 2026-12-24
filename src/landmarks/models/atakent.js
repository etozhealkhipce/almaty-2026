// Atakent, the former exhibition of the republic (VDNKh): five pointed arches over the entrance (1983, Almatygiprogor), a square and a formal garden with a fountain behind them.
// Plan: OpenStreetMap (way 1239601596 and its neighbours). Heights: worked out from one photograph by fitting its camera to the plan, twice: 19.3 m to the tips, piers of 12.3 m, give or take .3 m.
// Looked at, not copied: Wikimedia Commons "Almaty IMG 3297", "Almaty IMG 3293", "ALAFontanAtakent" (garden and arches from the south), tengrinews.kz of December 2026 (from the street); hedges and lawns after a satellite picture.
// Not found: the depth of the thin pillars, the ornament of the capitals from close by. Both are guesses in the manner of the rest. The sculpture of 2026 beside the arches is being taken away and is left out.
// Frame of the arches: turned by RY, x to the east along the row, the street in the north (-z). Height 0 = .14 over the ground in the middle of the row.
import {mat,ring,circle} from '../kit.js';import {drape,urn,TILE,SOIL,LED} from './yard.js';
import {RY,STEP,DEEP,PASS,ROW,SQUARE,PLOTS,TUBS,SEATS,ROSES,FOUNTAIN,PAVE,FRAMES,BLOCKS,THUJA,LOW,LAMPS,BENCHES,BINS,POTS} from './atakent-data.js';
const{PI,cos,sin,acos,hypot,min,max,round,ceil,abs}=Math;
const SH=mat('travertine','#d6cab2'),SH1=mat('travertine','#d0c4ab','solid',0,1,1),SH2=mat('travertine','#bdb199'),LIT=mat('travertine','#d6cab2','solid',0,1,3),CAP=mat('travertine','#c8bca3','solid',0,1,4),SHEET=mat('metal','#b4babd','bronze',.85),SOF=mat('metal','#a3a6a5','solid',.35,1,4),RIB=mat('concrete','#b3b0a8'),BASE=mat('granite','#4b4c4d','solid',.3),LATT=mat('concrete','#9d9079'),RED=mat('granite','#8d5a47','solid',.5),RED2=mat('granite','#7a4b3b','solid',.35),
 BLK=mat('metal','#23272a','solid',.3),WOOD=mat('wood','#8a5f3a'),WALL=mat('stone','#9d978c','solid',0,1,1),HEDGE=mat('plaster','#47612f','leaf'),HEDGE2=mat('plaster','#4c6732','leaf'),THU=mat('plaster','#3c5a30','leaf'),THU2=mat('plaster','#7d8a38','leaf'),ROSE=['#c23a58','#d8748a','#e9dccb','#b3262b'].map(c=>mat('plaster',c,'leaf')),GREEN=mat('plaster','#1f7a55'),PAINT=['#d9b13a','#2f6fb0','#b8322a','#2f7a4a'].map(c=>mat('plaster',c));
/** heights of an arch: base, wings, piers, where the curve begins */
const Y0=.35,YW=11.1,YP=12.3,YS=13.9;
/** half of a pointed outline from the foot to the tip: [x, y, normal x, normal y, length so far]. w = half the width, r = radius of its two arcs */
const half=(w,r,y0,n)=>{const a=acos((r-w)/r),P=[[w,y0,1,0,0],[w,YS,1,0,YS-y0]];for(let i=1;i<=n;i++){const t=a*i/n;P.push([w-r+cos(t)*r,YS+sin(t)*r,cos(t),sin(t),YS-y0+t*r])}return P};
/** the plane between two outlines, looking along +z (f 1) or -z (f -1); a surface along an outline from z0 to z1, seen from outside (f 1) or from below (f -1) */
const face=(K,m,A,B,z,f)=>{for(const s of[-1,1])for(let i=0;i+1<A.length;i++){const q=[A[i],B[i],B[i+1],A[i+1]].map(p=>[p[0]*s,p[1],z]);K.poly3(m,s*f>0?q:q.reverse())}};
/** light of the lamps at the foot of the piers on such a plane: weaker the higher */
const glow=(K,A,B,z,f)=>{const d=p=>.3-.14*(p[1]-YP)/7;for(const s of[-1,1])for(let i=0;i+1<A.length;i++){const e=[A[i],B[i],B[i+1],A[i+1]],q=e.map(p=>[p[0]*s,p[1],z]),D=e.map(d);s*f>0?K.stain(LIT,q,D):K.stain(LIT,q.reverse(),D.reverse())}};
const curl=(K,m,A,z0,z1,f)=>{for(const s of[-1,1])for(let i=0;i+1<A.length;i++){const a=A[i],b=A[i+1],q=[[a,z1],[a,z0],[b,z0],[b,z1]],o=s*f>0?q:q.reverse();K.sq(m,o.map(([p,z])=>[p[0]*s,p[1],z]),o.map(([p])=>[p[2]*s*f,p[3]*f,0]),o.map(([p,z])=>[z,p[4]]))}};
function arch(K){const n=K.q?11:4,O=half(3.3,6.07,YP,n),A=half(2.73,4.91,YP,n);
 // the shell: a band of stone in front and behind with a groove in it, polished sheet outside, a net of diamonds below
 for(const f of[-1,1]){if(K.q){const a=half(2.9,5.25,YP,n),b=half(3.13,5.72,YP,n);face(K,SH,A,a,f*1.75,f);face(K,SH2,a,b,f*1.68,f);face(K,SH,b,O,f*1.75,f);glow(K,A,a,f*1.754,f);glow(K,a,b,f*1.684,f);glow(K,b,O,f*1.754,f);curl(K,SH2,a,f>0?1.68:-1.75,f>0?1.75:-1.68,1);curl(K,SH2,b,f>0?1.68:-1.75,f>0?1.75:-1.68,-1)}else face(K,SH,A,O,f*1.75,f)}
 curl(K,SHEET,O,-1.75,1.75,1);
 const r=half(2.3,4.29,YW+.25,n),R=half(2.73,4.91,YW+.25,n);if(K.q){curl(K,SOF,A,.45,1.75,-1);curl(K,SOF,A,-1.75,-.45,-1)}else curl(K,SOF,A,-1.75,1.75,-1);
 for(const f of[-1,1])face(K,RIB,r,R,f*.45,f);curl(K,SOF,r,-.45,.45,-1);
 // two piers: a cross in plan, the pilasters go higher than the wings
 for(const s of[-1,1])K.at(3*s,0,0,s>0?0:PI,()=>{K.box(SH2,-.6,Y0,-2.02,.6,YP-.55,2.02,'b');K.box(SH1,-.85,Y0,-.65,.85,YW,.65,'b');K.box(SH,-.92,YW,-.72,.92,YW+.25,.72,'');K.box(CAP,-.68,YP-.55,-2.16,.68,YP-.1,2.16,'');K.box(SH,-.74,YP-.1,-2.22,.74,YP,2.22,'');K.box(SHEET,.3,YW+.25,-.6,.7,YP-.02,.6,'b');
  for(const f of[-1,1]){const z=f*2.1,o=f>0?'kb':'fb';for(const x of[-.61,.07]){K.box(SH,x,Y0,min(z,f*2.02),x+.54,YP-.55,max(z,f*2.02),o);if(K.q){const e=z+f*.004,q=[[x,Y0,e],[x+.54,Y0,e],[x+.54,YP-.55,e],[x,YP-.55,e]],d=[.52,.52,.3,.3];f>0?K.stain(LIT,q,d):K.stain(LIT,q.reverse(),d.reverse())}}
   if(K.q)for(let i=0;i<4;i++)K.at(-.48+i*.32,YP-.32,f*2.165,f>0?0:PI,()=>K.rot('z',PI/4,()=>K.box(SH,-.075,-.075,0,.075,.075,.03,'k')))}})}
/** what stands between two arches: two thin pillars and a lattice of crossed bars with horns on both sides */
function gap(K){for(const s of[-1,1]){K.box(SH1,s>0?.075:-.525,Y0,-.45,s>0?.525:-.075,9.75,.45,'b');K.box(SH,s>0?.045:-.555,9.75,-.48,s>0?.555:-.045,9.9,.48,'');const a=.525,b=1.19,n=6,h=7/n;if(!K.q)continue;
  for(const x of[a+.04,b-.04])K.box(LATT,min(s*(x-.04),s*(x+.04)),2.6,-.07,max(s*(x-.04),s*(x+.04)),9.6,.07,'tb');for(let i=0;i<n;i++){const y=2.6+i*h,c=s*(a+b)/2;K.bar(LATT,[s*a,y,0],[s*b,y+h,0],.055,4);K.bar(LATT,[s*b,y,0],[s*a,y+h,0],.055,4);
   for(const u of[-1,1])for(const v of[-1,1]){const p=[[c,y+h/2,.06],[c+u*.13,y+h/2+v*.17,.06],[c+u*.05,y+h/2+v*.27,.06],[c+u*.01,y+h/2+v*.2,.06]];for(let k=0;k<3;k++)K.bar(LATT,p[k],p[k+1],.024,3)}}}}
/** a clipped hedge along a ring: flat top, edges a little rounded, follows the ground. w = width, h = height */
function hedge(K,P,h=.85,w=.85){const g=(x,z)=>K.gnd(x,z)+.12,F=[[-w/2,0],[-w/2,h-.12],[-w/2+.12,h],[w/2-.12,h],[w/2,h-.12],[w/2,0]],n=P.length,off=P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],e=[p[0]-a[0],p[1]-a[1]],f=[c[0]-p[0],c[1]-p[1]],l=hypot(...e),m=hypot(...f),u=[e[1]/l,-e[0]/l],v=[f[1]/m,-f[0]/m],k=1/max(.35,1+u[0]*v[0]+u[1]*v[1]);return[(u[0]+v[0])*k,(u[1]+v[1])*k]});
 for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],a=off[i],b=off[(i+1)%n],k=K.q?max(1,ceil(hypot(B[0]-A[0],B[1]-A[1])/2.2)):1,at=(t,f)=>{const x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t,o=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return[x+o[0]*f[0],g(x,z)+f[1],z+o[1]*f[0]]};for(let q=0;q<k;q++){const m=(i*5+q)%3?HEDGE:HEDGE2;for(let j=0;j<5;j++)K.quad(m,at(q/k,F[j+1]),at(q/k,F[j]),at((q+1)/k,F[j]),at((q+1)/k,F[j+1]))}}}
/** a bed that is one clipped block */
function block(K,P,h=.8){const Q=ring(P);for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],y=K.gnd(...a)+.1,z=K.gnd(...b)+.1;K.quad(HEDGE,[b[0],z,b[1]],[a[0],y,a[1]],[a[0],y+h,a[1]],[b[0],z+h,b[1]])}K.flat(HEDGE2,Q,0,{dy:(x,z)=>K.gnd(x,z)+.1+h})}
export const thuja=(K,x,z,low)=>{const y=K.gnd(x,z)+.1,v=abs(sin(x*12.9+z*78.2)),h=low?2.5+v*.5:3.5+v*.8,r=low?.62:.6+v*.14;K.lathe(low?THU2:THU,x,z,[[r*.45,y],[r*.95,y+h*.12],[r,y+h*.3],[r*.74,y+h*.6],[r*.36,y+h*.86],[.02,y+h]],9,{sm:true})};
/** a black post with two or three old lanterns */
function lamp(K,x,z,n){const y=K.gnd(x,z)+.15,h=3.3;K.lathe(BLK,x,z,[[.2,y],[.2,y+.12],[.09,y+.2],[.07,y+.8],[.045,y+h]],8);const one=(u,v,b)=>{K.lathe(LED,u,v,[[.06,b],[.12,b+.26]],K.q?6:4);K.lathe(BLK,u,v,[[.15,b+.26],[.03,b+.4],[0,b+.46]],K.q?6:4);K.q&&K.cyl(BLK,u,b-.05,v,.05,.05,5)};if(n>2||!K.q)one(x,z,y+h);if(K.q)for(const s of[-1,1]){K.tube(BLK,[[x,y+h-.35,z],[x+s*.2,y+h-.42,z],[x+s*.38,y+h-.25,z],[x+s*.38,y+h-.1,z]],.018,4);one(x+s*.38,z,y+h-.08)}}
function bench(K,x,z,ry){K.at(x,K.gnd(x,z)+.15,z,ry,()=>{for(const s of[-.8,.8])K.box(BLK,s-.03,0,-.2,s+.03,.42,.2,'b');for(let i=0;i<4;i++)K.box(WOOD,-1.05,.42,-.23+i*.12,1.05,.47,-.13+i*.12,K.q?'':'b')})}
/** roses of four colours in an oval in the middle of a round lawn, a low kerb round it */
function roses(K,x,z,r){const y=(u,v)=>K.gnd(u,v),C=circle(x,z,r,K.q?36:12),k=circle(x,z,r-.14,K.q?36:12);for(let i=0;i<C.length;i++){const j=(i+1)%C.length,p=(q,h)=>[q[0],y(...q)+h,q[1]];K.quad(RIB,p(C[j],.05),p(C[i],.05),p(C[i],.24),p(C[j],.24));K.quad(RIB,p(C[j],.24),p(C[i],.24),p(k[i],.24),p(k[j],.24));K.quad(RIB,p(k[i],.1),p(k[j],.1),p(k[j],.24),p(k[i],.24))}
 const oval=circle(0,0,1,20).map(p=>[x+p[0]*3,z+p[1]*1.9]);drape(K,SOIL,oval,.17);if(!K.q){K.ball(HEDGE,x,y(x,z)+.2,z,2.4,10,.25);return}const R=K.R;for(let i=0;i<46;i++){const a=i*2.39996,d=Math.sqrt((i+.5)/46),u=x+cos(a)*d*2.75,v=z+sin(a)*d*1.65,b=y(u,v)+.17,h=.45+R()*.35;K.ball(i%2?HEDGE:HEDGE2,u,b+h*.55,v,.33+R()*.08,6,h*1.5);for(let c=0;c<5;c++){const t=R()*6.28,e=.12+R()*.24,w=.045+R()*.03;K.cb(ROSE[(i>>2)%4],u+cos(t)*e,b+h*(.95+R()*.25)-e*.25,v+sin(t)*e,w*2,w*1.6,w*2)}}}
function fountain(K,x,z,r){const y=K.gnd(x,z)+.17,P=circle(x,z,r,K.q?44:16);K.basin(RED,P,y,{h:.55,w:.36,water:.34,deep:.35});if(K.q)K.sweep(RED2,P,[[.0,.47+y],[.07,.49+y],[.07,.56+y],[-.4,.56+y]]);K.lathe(RED,x,z,[[.8,y+.2],[.8,y+1.05],[.86,y+1.07],[.86,y+1.15],[0,y+1.15]],24);
 K.jet(x-.25,y+1.1,z,5.2,.42,3);K.jet(x+.4,y+1.1,z+.1,4.3,.3,2);if(K.q)for(let i=0;i<28;i++){const a=i*2*PI/28;K.arc([x+cos(a)*(r-.45),y+.42,z+sin(a)*(r-.45)],[x+cos(a)*(r-2.3),y+.34,z+sin(a)*(r-2.3)],.75,.06)}}
export function atakent(K){const C=P=>K.w(P),g=(x,z)=>K.gnd(x,z);
 K.at(0,0,0,RY,()=>{for(let i=-2;i<=2;i++)K.at(i*STEP,0,0,0,()=>arch(K));for(let i=0;i<6;i++){const a=i?(i-3)*STEP+PASS:-2*STEP-4.1,b=i<5?(i-2)*STEP-PASS:2*STEP+4.1;K.box(BASE,a,-.6,-DEEP,b,Y0,DEEP,'b');if(i&&i<5)K.at((a+b)/2,0,0,0,()=>gap(K))}});
 // ---- paving: under the arches, and the square behind them where the map of the game still has a road
 drape(K,TILE,C(ROW),.18);drape(K,TILE,C(SQUARE),.18);for(const P of PAVE)drape(K,TILE,C(P),.18);
 for(const P of PLOTS){const Q=C(P);if(K.q)for(let i=0;i+1<Q.length;i++){const a=Q[i],b=Q[i+1],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/.28)),p=(t,h)=>[a[0]+(b[0]-a[0])*t,g(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)+h,a[1]+(b[1]-a[1])*t];for(const h of[.24,.68])K.bar(BLK,p(0,h),p(1,h),.018,4);for(let k=0;k<=n;k++)K.bar(BLK,p(k/n,.1),p(k/n,.68),k%6?.008:.02,3)}}
 for(const P of TUBS){const Q=ring(C(P)),y=min(...Q.map(p=>g(...p)));K.prism(BASE,Q,y-.2,y+.5,{top:SOIL});const[a,b,c,d]=C(P);for(let i=0;i<(K.q?9:3);i++){const t=(i+.5)/(K.q?9:3),x=(a[0]+b[0])/2*(1-t)+(c[0]+d[0])/2*t,z=(a[1]+b[1])/2*(1-t)+(c[1]+d[1])/2*t;K.ball(i%2?HEDGE:HEDGE2,x,y+.6,z,.5+(i*7%5)*.04,7,.7)}}
 // the bench round each half-round bed
 for(const P of SEATS){const Q=C(P);for(let i=0;i+1<Q.length;i++){const a=Q[i],b=Q[i+1];K.on(a,b,g(...a)+.14,l=>{K.box(WOOD,-.03,.4,-.42,l+.03,.47,.06,'b');if(K.q)K.box(RIB,l/2-.12,0,-.34,l/2+.12,.4,0,'tb')})}}
 // ---- the garden
 for(const P of FRAMES)hedge(K,ring(C(P)));for(const P of BLOCKS)block(K,C(P));for(const[x,z,low]of THUJA)thuja(K,...C([[x,z]])[0],low);
 for(const P of LOW){const Q=C(P);for(let i=0;i+1<Q.length;i++){const a=Q[i],b=Q[i+1],y=min(g(...a),g(...b))+.1;K.on(a,b,y,l=>{K.box(WALL,-.05,-.3,-.16,l+.05,.55,.16,'b');K.box(RIB,-.08,.55,-.21,l+.08,.63,.21,'')})}}
 for(const[x,z,r]of ROSES)roses(K,...C([[x,z]])[0],r);fountain(K,...C([FOUNTAIN])[0],FOUNTAIN[2]);
 for(const[x,z,n]of LAMPS)lamp(K,...C([[x,z]])[0],n);for(const[x,z,a]of BENCHES)bench(K,...C([[x,z]])[0],a);if(!K.q)return;
 for(const p of C(BINS))K.cyl(GREEN,p[0],g(...p)+.15,p[1],.24,.62,10,.27);for(const[x,z,c]of POTS){const[u,v]=C([[x,z]])[0],y=g(u,v)+.15;K.cyl(PAINT[c],u,y,v,.26,.45,12,.32);K.ball(HEDGE2,u,y+.5,v,.27,6,.7)}for(const p of C([[-3843.6,3752],[-3803.2,3749.6]]))urn(K,...p)}
