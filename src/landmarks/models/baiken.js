// Baiken mosque (2014), Zhandosov and Rozybakiev: cream stone, a stepped cross in plan, a gilded dome of 18 m, four eight-sided minarets of 50 m, twelve gilded domes on the roof.
// Plan: OpenStreetMap (way 51826333 and its parts). Heights: worked out from two photographs taken from the air (camera fitted to the plan, the two agree within a metre).
// Looked at, not copied: welcome.kz (from the north-west), kapital.kz (from the pavement, north-east), informburo.kz (from the south, and the domes close by), wanderon.com (from the north).
// No photograph of the EAST side was found: its windows follow the rhythm of the north side. The stairs in the west are simplified.
// Frame: turned by RY, x to the east, the portico looks north (-z). Origin (-4979.93, 3478.54), height 0 = the ground at the north-western minaret.
import {mat,grow,circle} from '../kit.js';import {GL} from '../parts.js';import {drape,TILE} from './yard.js';import {RY,ARMS as Q,cross,BODY,TERRACE,MINARETS,APRON,BUSHES} from './baiken-data.js';
const{PI,cos,sin,max,round,ceil,floor}=Math;
const W=mat('plaster','#dccfb6','solid',0,1,1),W2=mat('travertine','#cdbd9f'),WL=mat('plaster','#e4dac6'),GD=mat('metal','#deae33','bronze',.95),GD2=mat('metal','#a87a1c','bronze',.9),DK=mat('granite','#41372d','solid',.35),BL=mat('tiles','#46536a'),PL=mat('granite','#3d4146','solid',.35),PV=mat('paving','#7d7b78'),RF=mat('bitumen','#4d5155'),FR=mat('metal','#4a382a'),IR=mat('metal','#2b2d30','solid',.35),DR=mat('wood','#5b3a26'),HG=mat('plaster','#3f5a34','leaf');
/** heights: terrace, roof, edge of the roof, inner roof, its edge, foot of the great dome */
const F=1.9,T=15,H=15.7,T2=17.1,H2=18.3,D=25.3;
const oct=(x,z,ap)=>circle(x,z,ap/cos(PI/8),8,PI/8);

/** pointed arch of width w with its foot at y0 and its tip at y1: from the right foot over the top to the left foot. k = radius in widths: the great arches are nearly round, the windows sharp */
const arch=(m,w,y0,y1,n,k=w>2?.62:.9)=>{const r=w*k,c=r-w/2,h=y1-w*Math.sqrt(k-.25),a1=Math.acos(c/r),P=[[m+w/2,y0]];for(let i=0;i<=n;i++){const a=a1*i/n;P.push([m-c+cos(a)*r,h+sin(a)*r])}for(let i=n-1;i>=0;i--){const a=a1*i/n;P.push([m+c-cos(a)*r,h+sin(a)*r])}P.push([m-w/2,y0]);return P};
/** a band t wide round an outline, standing d out of the wall */
const band=(K,m,A,t,d)=>{const n=A.length,c=(A[0][0]+A[n-1][0])/2,h=A[1][1],w=A[0][0]-c,k=(w+t)/w,o=p=>[c+(p[0]-c)*k,p[1]>h?h+(p[1]-h)*k:p[1]];for(let i=0;i+1<n;i++){const a=A[i],b=A[i+1],p=o(a),q=o(b);K.quad(m,[b[0],b[1],d],[a[0],a[1],d],[p[0],p[1],d],[q[0],q[1],d]);K.quad(m,[q[0],q[1],d],[p[0],p[1],d],[p[0],p[1],0],[q[0],q[1],0])}};
/** glass in an outline at depth z with a dark frame: a post, two bars that part in the head, crossbars */
const glass=(K,A,z,{post=1,bars=[.3]}={})=>{K.seed=floor(K.R()*255);K.poly3(GL,A.map(p=>[p[0],p[1],z]));K.seed=0;if(!K.q)return;const n=A.length,c=(A[0][0]+A[n-1][0])/2,w=A[0][0]-c,y=A[0][1],h=A[1][1],f=z+.05,i=1-.07/w,q=p=>[c+(p[0]-c)*i,p[1]>h?h+(p[1]-h)*i:p[1]];for(let k=0;k+1<n;k++){const a=A[k],b=A[k+1],p=q(a),r=q(b);K.quad(FR,[r[0],r[1],f],[p[0],p[1],f],[a[0],a[1],f],[b[0],b[1],f])}
 K.box(FR,c-w,y,z,c+w,y+.08,f,'kblr');for(let k=1;k<=post;k++){const x=c-w+2*w*k/(post+1);K.box(FR,x-.03,y,z,x+.03,h,f,'ktb')}for(const b of[...bars,1])K.box(FR,c-w,y+(h-y)*b-.03,z,c+w,y+(h-y)*b+.03,f,'klr');if(post===1)for(const s of[-1,1])K.bar(FR,[c,h,z+.03],[c+s*w*.62,h+w*.72,z+.03],.028,4)};
/** a wall of length l (in its own frame) from y0 to y1 with columns of openings [{x,w,o:[[foot,tip,kind,options]…]}] from the bottom up.
 *  kind: 'g' glass, 'o' open to what is behind, 'b' blind, 'r' a square-headed pane. back = seen from inside too */
function pierced(K,m,l,y0,y1,C,{d=.35,trim=.13,back=false}={}){const S=(a,b,c,e,z=0)=>{if(b-a<.002||e-c<.002)return;K.quad(m,[a,c,z],[b,c,z],[b,e,z],[a,e,z]);if(back)K.quad(m,[b,c,-d],[a,c,-d],[a,e,-d],[b,e,-d])};
 if(!K.q&&!C.some(c=>c.o.some(o=>o[2]==='o'))){S(0,l,y0,y1);for(const c of C)for(const o of c.o)if(o[2]==='g')glass(K,arch(c.x,c.w,o[0],o[1],2),.05);return}
 let x=0;for(const c of C){const a=c.x-c.w/2,b=c.x+c.w/2;S(x,a,y0,y1);x=b;let y=y0;for(const[f,t,k,o={}]of c.o){S(a,b,y,f);y=t;const A=k==='r'?[[b,f],[b,t],[a,t],[a,f]]:arch(c.x,c.w,f,t,K.q?c.w>2?10:6:3),e=o.d??d;
   if(k!=='r')for(let i=1;i+2<A.length;i++){const p=A[i],q=A[i+1];K.quad(m,[q[0],q[1],0],[p[0],p[1],0],[p[0],t,0],[q[0],t,0]);if(back)K.quad(m,[p[0],p[1],-d],[q[0],q[1],-d],[q[0],t,-d],[p[0],t,-d])}
   for(let i=0;i+1<A.length;i++){const p=A[i],q=A[i+1];K.quad(W2,[p[0],p[1],-e],[p[0],p[1],0],[q[0],q[1],0],[q[0],q[1],-e])}if(f>y0+.01)K.quad(W2,[a,f,0],[b,f,0],[b,f,-e],[a,f,-e]);
   if(k==='g')glass(K,A,-e,o);else if(k==='b')K.poly3(m,A.map(p=>[p[0],p[1],-e]));else if(k==='r'){K.seed=floor(K.R()*255);K.quad(GL,[a,f,-e],[b,f,-e],[b,t,-e],[a,t,-e]);K.seed=0;if(K.q)K.box(FR,c.x-.03,f,-e,c.x+.03,t,-e+.05,'ktb')}
   if(K.q&&trim&&k!=='r')band(K,WL,A,o.t??trim,.07);if(K.q&&k==='g'&&o.sill!==0)K.box(WL,a-.2,f-.16,0,b+.2,f,.2,'k')}S(a,b,y,y1)}S(x,l,y0,y1)}

/** pole with balls and a crescent on top of a dome; s = its height */
function crescent(K,x,y,z,s){const r=s*.016+.02;K.bar(GD,[x,y-.15,z],[x,y+s*.72,z],r,6);if(!K.q)return;K.ball(GD,x,y+s*.16,z,s*.085,8);K.ball(GD,x,y+s*.4,z,s*.055,8);const c=s*.14,q=(u,k)=>[x+cos(u)*c*k,y+s*.72+c+sin(u)*c*k,z];for(let i=0;i<9;i++){const a=PI*.72+i*PI*.17,b=a+PI*.17,t=i<4.5?i:8-i;K.bar(GD,q(a,1),q(b,1),r*(.7+t*.28),4,r*(.7+t*.28))}}
/** a gilded dome: profile in shares of r. Diamond tiles are drawn as two families of fine seams */
const GREAT=[[.985,0],[1,.12],[.997,.28],[.965,.48],[.9,.67],[.79,.85],[.645,1.01],[.47,1.145],[.28,1.245],[.12,1.31],[.045,1.35],[.015,1.41]],CAP=[[.95,0],[1,.3],[1,.8],[.97,1.12],[.88,1.42],[.71,1.68],[.47,1.86],[.22,1.96],[.08,2.02],[.02,2.12]],LOW=[[.84,0],[.98,.15],[1,.36],[.94,.57],[.79,.76],[.57,.91],[.34,1.02],[.16,1.12],[.06,1.21],[.02,1.3]];
function dome(K,x,z,y,r,P,n,seams=0,fine=1){K.lathe(GD,x,z,P.map(p=>[p[0]*r,y+p[1]*r]),n,{sm:true});if(!K.q||!seams)return;const M=[];/* finer steps along the profile, all of one length */for(let i=0;i+1<P.length;i++)for(let k=0;k<fine;k++)M.push([P[i][0]+(P[i+1][0]-P[i][0])*k/fine,P[i][1]+(P[i+1][1]-P[i][1])*k/fine]);const w=PI/seams;for(let j=0;j+3*fine-2<M.length;j++)for(let i=0;i<seams;i++)for(const s of[-1,1]){const q=(p,u)=>[x+cos(u)*(p[0]*r+.006),y+p[1]*r,z+sin(u)*(p[0]*r+.006)],a=2*w*i+s*w*j;K.bar(GD2,q(M[j],a),q(M[j+1],a+s*w),.016,3)}}
/** an open eight-sided lantern with a gilded cap and a crescent; ap = half its width, y0 = floor, y1 = under the cap */
function lantern(K,x,z,ap,y0,y1,rc){const P=oct(x,z,ap),w=2*ap*Math.tan(PI/8);for(let i=0;i<8;i++)K.on(P[i],P[(i+1)%8],0,l=>pierced(K,W,l,y0,y1,[{x:l/2,w:w*.6,o:[[y0+.02,y1-.45,'o']]}],{d:.2,trim:.06,back:true}));
 K.flat(W2,P,y0+.01);K.flat(W2,P,y1-.02,{up:false});K.sweep(WL,P,[[0,y1-.3],[.12,y1-.12],[.12,y1],[.2,y1+.08],[.2,y1+.2],[-.1,y1+.24]]);K.flat(WL,P,y1+.22);dome(K,x,z,y1+.2,rc,CAP,K.q?28:10,K.q&&rc>1.2?14:0);crescent(K,x,y1+.2+rc*2.1,z,1.7)}
/** the balcony: a floor at y, stone posts with balls at the corners, iron between them */
function balcony(K,P,y,h=1){K.flat(PV,P,y);if(!K.q){K.sweep(W2,P,[[-.05,y],[-.05,y+h*.8]]);return}const R=grow(P,-.14);for(const p of R){K.cb(WL,p[0],y,p[1],.2,h,.2);K.ball(WL,p[0],y+h+.09,p[1],.14,7)}for(let i=0;i<8;i++)K.railing(IR,[R[i],R[(i+1)%8]],y,{h:h*.82,gap:.24})}
/** windows laid on the eight faces of a shaft: pointed panes, a blind arch over each */
const faces=(K,P,f)=>{for(let i=0;i<8;i++)K.on(P[i],P[(i+1)%8],0,l=>f(l/2,l))};
function minaret(K,x,z){const g=K.gnd(x,z),A=oct(x,z,2.13),B=oct(x,z,1.74),y0=g-1.2;
 // the foot up to the first balcony
 K.prism(W,A,y0,17.95,{top:null});K.sweep(PL,A,[[.12,y0],[.12,g+.55],[0,g+.62]]);faces(K,A,(m,l)=>{const a=arch(m,.66,13.05,14.75,K.q?5:2);K.at(0,0,.03,0,()=>glass(K,a,0,{bars:[.5]}));if(!K.q)return;band(K,WL,arch(m,1.28,12.4,16.15,7),.1,.06);for(const s of[.1,l-.1])K.box(WL,s-.09,g+.6,0,s+.09,16.4,.045,'kbt');K.box(GL,m-.12,F+.6,0,m+.12,F+.95,.03,'k')});
 for(const y of[16.62,17.6])K.sweep(BL,A,[[0,y],[.05,y],[.05,y+.24],[0,y+.24]]);K.sweep(W,A,[[0,17.95],[.08,18.3],[.34,18.95],[.52,19.25],[.52,19.6],[.6,19.62],[.6,19.78]]);balcony(K,grow(A,.6),19.78,1.05);
 // the shaft, a little thinner at the top, up to the second balcony
 K.sweep(W,B,[[.08,19.7],[0,42.2]]);if(K.q){K.sweep(WL,B,[[.2,19.75],[.2,20.3],[.07,20.5]]);for(const p of B){const u=[(p[0]-x)/1.88,(p[1]-z)/1.88];K.bar(WL,[p[0]+u[0]*.06,20.4,p[1]+u[1]*.06],[p[0]-u[0]*.03,42,p[1]-u[1]*.03],.07,4)}}
 faces(K,B,m=>{K.at(0,0,.05,0,()=>glass(K,arch(m,.62,39,40.65,K.q?5:2),0,{bars:[.5]}));if(K.q)K.at(0,0,.02,0,()=>band(K,WL,arch(m,1.02,38.5,41.65,6),.09,.06))});
 K.sweep(W,B,[[0,42.2],[0,43.35],[.08,43.6],[.4,44.05],[.46,44.1],[.46,44.3]]);for(const y of[42.3,43.1])K.sweep(BL,B,[[0,y],[.05,y],[.05,y+.2],[0,y+.2]]);balcony(K,grow(B,.46),44.3,1);lantern(K,x,z,1.32,44.3,47.45,1.42)}
/** the small towers at the corners of the inner roof */
function turret(K,x,z){const A=oct(x,z,1.12);K.prism(W,A,T,18.2,{top:null});K.sweep(W,A,[[0,18.2],[.06,18.35],[.34,18.95],[.4,19],[.4,19.25]]);balcony(K,grow(A,.4),19.25,.85);lantern(K,x,z,.92,19.25,22.2,1.04)}

export function baiken(K){/* the ground is asked for in metres that are not turned: here every part, the paving too, asks in the frame of the model */const G=K.gnd,g=(x,z)=>G(x*cos(RY)+z*sin(RY),z*cos(RY)-x*sin(RY));K.gnd=g;K.at(0,0,0,RY,()=>{
 // ---- the terrace of dark granite, its rail with gaps for the stairs and the minarets
 K.prism(PL,TERRACE,-3,F,{top:PV});K.sweep(WL,TERRACE,[[0,F-.22],[.1,F-.2],[.1,F+.02],[-.4,F+.03]]);
 const rail=P=>K.balustrade(WL,P,F,{h:.95,gap:K.q?.42:1,r:.085,post:2.6,w:.17}),X=11.3,Z=23.15,M=16.3,N=17.05,E=19.65,L=11.05,DZ=9.6;
 for(const s of[-1,1])for(const t of[-1,1])rail([[s*7.9,t*Z],[s*X,t*Z],[s*X,t*N],[s*M,t*N],[s*M,t*14.3]]);rail([[E,-L],[E,L]]);rail([[-E,-DZ+1.25],[-E,DZ-1.25]]);
 // stairs: a wide one before the northern portico, as many steps as the slope asks for, two narrow ones to the street in the west; in the south the ground is level with the terrace
 const stairs=(A,B,O)=>{const n=max(1,ceil((F-O.y)/.155)),h=(F-O.y)/n,d=.33;K.steps(PL,A,B,F,n,h,d,{cheek:0});K.on(A,B,F,l=>{for(const x of[-.22,l+.22]){K.poly3(PL,[[x+.18,-h*n-.8,0],[x+.18,-h*n-.8,n*d+.2],[x+.18,-h*n+.1,n*d+.2],[x+.18,.1,0]]);K.poly3(PL,[[x-.18,.1,0],[x-.18,-h*n+.1,n*d+.2],[x-.18,-h*n-.8,n*d+.2],[x-.18,-h*n-.8,0]]);K.quad(WL,[x-.18,-h*n+.1,n*d+.2],[x+.18,-h*n+.1,n*d+.2],[x+.18,.1,0],[x-.18,.1,0]);K.quad(PL,[x-.18,-h*n-.8,n*d+.2],[x+.18,-h*n-.8,n*d+.2],[x+.18,-h*n+.1,n*d+.2],[x-.18,-h*n+.1,n*d+.2]);if(!K.q)continue;
    const k=max(1,round(n*d/.42)),Y=u=>-h*n*u+.1;for(let i=0;i<k;i++){const u=(i+.5)/k;K.lathe(WL,x,n*d*u,[[.07,Y(u)-.03],[.1,Y(u)+.24],[.05,Y(u)+.6],[.08,Y(u)+.8]],6,{sm:true})}K.bar(WL,[x,Y(0)+.85,0],[x,Y(1)+.85,n*d],.13,4);for(const u of[0,1]){K.cb(WL,x,Y(u)-.1,n*d*u,.34,1.12,.34);K.ball(WL,x,Y(u)+1.16,n*d*u,.17,8)}}})};
 stairs([-7.3,-Z-.15],[7.3,-Z-.15],{y:g(0,-29)+.17});for(const z of[-DZ,DZ])stairs([-E-.15,z+1],[-E-.15,z-1],{y:g(-22.5,z)+.17});

 // ---- north and south: the arm with its portico, the shoulders with two storeys of windows
 for(const a of[0,PI])K.at(0,0,0,a,()=>{const[p,z1]=Q[0],[s,z2]=Q[1],[e,z3]=Q[2],AX=[-5.4,0,5.4],B=3.4;
  K.on([-p,-z1],[p,-z1],0,l=>{pierced(K,W,l,F,9,AX.map(x=>({x:x+p,w:4.6,o:[[F,8.05,'o',{d:.85}]]})),{trim:.24});pierced(K,W,l,9,T,AX.flatMap(x=>[-1.08,1.08].map(q=>({x:x+q+p,w:.92,o:[[10.35,13.45,'g']]}))));
   // the piers have caps where the arches spring
   if(K.q)for(const[u,v]of[[0,1.65],[6.25,7.05],[11.65,12.45],[l-1.65,l]])K.box(WL,u-.06,5,-.86,v+.06,5.3,.1,'');
   // the porch: floor of the terrace, side walls, ceiling, a door between two tall windows
   K.at(0,0,-B,0,()=>{K.quad(W2,[l-1,F,0],[l-1,F,B-.4],[l-1,8.6,B-.4],[l-1,8.6,0]);K.quad(W2,[1,F,B-.4],[1,F,0],[1,8.6,0],[1,8.6,B-.4]);K.quad(WL,[1,8.6,0],[l-1,8.6,0],[l-1,8.6,B],[1,8.6,B]);
    pierced(K,W2,l,F,8.6,AX.map((x,i)=>({x:x+p,w:3,o:[i===1?[F,7.2,'g',{sill:0,post:3,bars:[.62]}]:[F+.9,7.2,'g',{post:3,bars:[.35,.7]}]]})),{d:.25,trim:.18});K.box(DR,p-1.05,F,-.22,p+1.05,F+2.45,-.12,'kb');if(K.q){K.box(FR,p-.03,F,-.12,p+.03,F+2.45,-.09,'kb');for(const q of[-.14,.1])K.box(GD2,p+q,F+.95,-.12,p+q+.04,F+1.35,-.05,'k')}})});
  // sides of the arm: a narrow blind niche near the front
  for(const t of[-1,1]){const A=t>0?[[p,-z1],[p,-z2]]:[[-p,-z2],[-p,-z1]];K.on(...A,0,l=>pierced(K,W,l,F,T,[{x:t>0?l-1.25:1.25,w:.8,o:[[F+.4,7.9,'b',{d:.16}]]}]));
   const S=t>0?[[p,-z2],[s,-z2]]:[[-s,-z2],[-p,-z2]];K.on(...S,0,l=>pierced(K,W,l,F,T,[1.55,3.55].map(x=>({x:t>0?l-x+.1:x-.1,w:.92,o:[[2.6,7.4,'g',{bars:[.25,.6]}],[10.1,13.25,'g']]})).sort((u,v)=>u.x-v.x)));
   // behind the minarets there is only wall
   const G=t>0?[[s,-z2],[s,-z3]]:[[-s,-z3],[-s,-z2]],J=t>0?[[s,-z3],[e,-z3]]:[[-e,-z3],[-s,-z3]];for(const q of[G,J])K.on(...q,0,l=>K.quad(W,[0,F,0],[l,F,0],[l,T,0],[0,T,0]))}});
 // ---- west, the wall of the mihrab: windows only at the ends, between them two sunk frames and a blind arch
 {const[e,z]=Q[2],C=1.45,end=x=>({x,w:.92,o:[[F+.15,F+1.5,'r'],[3.95,7.75,'g'],[10.2,13.3,'g']]});K.on([-e,z],[-e,-z],0,l=>{const m=l/2;pierced(K,W,l,F,T,[end(C),{x:m,w:4.3,o:[[F+.5,9.9,'b',{d:.3}]]},end(l-C)]);
   const frame=(h,y,t,d)=>{for(const s of[-1,1])K.box(WL,m+s*h-(s>0?t:0),F,0,m+s*h+(s>0?0:t),y,d,'kb');K.box(WL,m-h+t,y-t,0,m+h-t,y,d,'klr')};frame(4.85,14,.42,.16);frame(4.3,13.45,.16,.09);frame(3.15,12,.4,.2);frame(2.62,11.47,.14,.1);if(K.q)for(let i=-1;i<2;i++)K.box(WL,m+i*1.25-.3,F+.7,-.3,m+i*1.25+.3,7.1,-.18,'kb')})}
 // ---- east (no photograph): three pairs, as upstairs in the north
 {const[e,z]=Q[2];K.on([e,-z],[e,z],0,l=>pierced(K,W,l,F,T,[-5.4,0,5.4].flatMap(x=>[-1.08,1.08].map(q=>({x:l/2+x+q,w:.92,o:[[2.6,7.4,'g',{bars:[.25,.6]}],[10.2,13.3,'g']]})))))}
 // ---- belt over the arches, cornice, the flat roof with its edge
 /* it stops at the frames of the western wall */{const e=Q[2][0],i=BODY.findIndex(([x,z],j)=>x===-e&&z>0&&BODY[(j+1)%BODY.length][0]===-e),R=[...BODY.slice(i+1),...BODY.slice(0,i+1)];K.sweep(W2,[[-e,-4.85],...R,[-e,4.85]],[[0,8.95],[.09,9],[.09,9.5],[.14,9.55],[.14,9.65],[0,9.7]],{closed:false})}K.sweep(WL,BODY,[[0,14.05],[.07,14.1],[.07,14.2],[0,14.25]]);K.sweep(WL,BODY,[[0,14.75],[.1,14.8],[.14,14.95],[.36,15.2],[.36,15.4],[.42,15.45],[.42,15.62],[.3,H],[-.3,H],[-.3,T]]);K.flat(RF,BODY,T);
 if(K.q)for(let i=0;i<BODY.length;i++)K.dentils(WL,BODY[i],BODY[(i+1)%BODY.length],14.45,{w:.16,h:.28,d:.1,gap:.42});
 // ---- the inner roof, twelve low domes round it, four small towers
 const IN=cross([[5.75,15],[9.2,12.2],[12.4,8.3]]);K.prism(W,IN,T-.1,H2-.2,{top:null});K.sweep(WL,IN,[[0,H2-.3],[.12,H2-.22],[.12,H2],[-.3,H2],[-.3,T2]]);K.flat(RF,IN,T2);
 for(const s of[-1,1])for(const u of[-4.95,0,4.95]){for(const[x,z]of[[u,s*17.7],[s*15,u]]){dome(K,x,z,T+.05,1.93,LOW,K.q?28:10)}}
 for(const s of[-1,1])for(const t of[-1,1])turret(K,s*10.65,t*11.3);
 // ---- the drum: eight sides with two windows each, a dark belt with a gilded pattern, the great dome
 const O=oct(0,0,8.9);faces(K,O,(m,l)=>{pierced(K,W,l,T2,22,[-1.85,1.85].map(x=>({x:m+x,w:.95,o:[[18.55,21,'g']]})),{d:.3});if(K.q)for(const x of[.28,l-.28])K.box(WL,x-.28,T2,0,x+.28,22,.12,'kb')});K.flat(W2,O,22);
 const n=K.q?72:24;K.lathe(WL,0,0,[[8.85,21.85],[9.7,22],[9.85,22.25],[9.85,22.6],[9.5,22.75],[9.2,22.8]],n);K.lathe(DK,0,0,[[9.2,22.75],[9.2,24.7]],n);K.lathe(WL,0,0,[[9.2,24.6],[9.45,24.75],[9.45,25.15],[9.35,25.25],[8.7,D+.05]],n);
 if(K.q){for(const y of[22.95,24.5])K.lathe(GD2,0,0,[[9.2,y-.04],[9.235,y-.04],[9.235,y+.04],[9.2,y+.04]],n);const c=48,w=PI/c,q=(a,y)=>[cos(a)*9.225,y,sin(a)*9.225];for(let i=0;i<c;i++){const a=2*w*i;for(const s of[-1,1]){K.bar(GD2,q(a-s*w,23.25),q(a,23.72),.03,3);K.bar(GD2,q(a,23.72),q(a+s*w,24.2),.03,3)}for(const y of[23.12,24.34])K.ball(GD2,...q(a+w,y),.07,5)}}
 dome(K,0,0,D,8.95,GREAT,K.q?72:24,40,2);crescent(K,0,D+8.95*1.4,0,3.5);
 for(const p of MINARETS)minaret(K,...p);
 // ---- paving round the terrace up to the pavements, the clipped hedge towards the crossing
 drape(K,TILE,APRON,.17,{cell:4});if(K.q)for(const[x,z]of BUSHES){const y=g(x,z)+.1,h=.67+.16*K.R();K.lathe(HG,x,z,[[.36,y],[.44,y+h*.35],[.36,y+h*.75],[.1,y+h]],7,{sm:true})}});K.gnd=G}
