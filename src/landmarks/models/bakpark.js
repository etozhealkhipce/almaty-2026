// The park behind Atakent as it stands in 2026, before its reconstruction: the fountains are dry. Three sites, each loads when the player comes near it:
// bakpark = the lawn west of Bakshasaray with the small fountain, bakfount = the big round fountain and the cascade, bakbowls = three bowls and the alley of thujas.
// Looked at, not copied: Wikimedia Commons "Atakent area" (the round fountain, lilacs, spruces), pictures of vlast.kz and informburo.kz (walks, benches, the crown of pipes), a satellite picture.
// Not found: the cascade and the bowls from the ground. Their outlines are from the map, the height of the kerbs and the pipes in them are a guess.
import {mat,circle,ring} from '../kit.js';import {drape,bench,urn} from './yard.js';import {thuja} from './atakent.js';
import {band,SMALL,BIG,RIM,WALKS,POOLS,BEDS,BOWLS,PLAZA,THUJAS,LAMPS,SEATS} from './bakpark-data.js';
const{PI,cos,sin,hypot,atan2,acos,max,round}=Math;
const SETTS=mat('paving','#a08c80'),RED=mat('paving','#9a6455'),GREY=mat('paving','#8f8a83'),EDGE=mat('concrete','#b4b0a6'),RIMM=mat('granite','#8a6455','solid',.2),STONE=mat('granite','#9b958c','solid',.3),GRAVEL=mat('bitumen','#75726c','solid',0,1.6),BED=mat('concrete','#7d7a72'),PALE=mat('concrete','#a39e92'),PIPE=mat('metal','#a9afb2','solid',.5),DIRT=mat('bitumen','#766b5c'),
 GREEN=mat('plaster','#4a6532','leaf');
/** a kerb that follows the ground along a ring or a line: w wide to the inside, its top h over the ground */
function rim(K,m,P,{w=.4,h=.35,closed=true}={}){const n=P.length,g=(p,u)=>[p[0],K.gnd(p[0],p[1])+u,p[1]],I=P.map((p,i)=>{const a=P[closed?(i+n-1)%n:max(0,i-1)],c=P[closed?(i+1)%n:Math.min(n-1,i+1)],dx=c[0]-a[0],dz=c[1]-a[1],l=hypot(dx,dz)||1;return[p[0]-dz/l*w,p[1]+dx/l*w]});
 for(let i=0;i<(closed?n:n-1);i++){const j=(i+1)%n;K.quad(m,g(P[j],-.2),g(P[i],-.2),g(P[i],h),g(P[j],h));K.quad(m,g(P[j],h),g(P[i],h),g(I[i],h),g(I[j],h));if(K.q)K.quad(m,g(I[i],.05),g(I[j],.05),g(I[j],h),g(I[i],h))}}
/** paving between two radii, in sectors; f(i) = material of a sector */
function annulus(K,f,x,z,r0,r1,up,n){const p=(a,r)=>{const u=x+cos(a)*r,v=z+sin(a)*r;return[u,K.gnd(u,v)+up,v]};for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n;K.quad(f(i),p(a,r0),p(b,r0),p(b,r1),p(a,r1))}}
/** a wide walk: pavers on the slope, a concrete kerb on both sides */
function walk(K,P,w,m=SETTS){const Q=K.w(P),R=band(Q,w),n=P.length;drape(K,m,R,.172,{cell:6});if(!K.q)return;for(const s of[R.slice(0,n),R.slice(n)])for(let i=0;i+1<n;i++){const a=s[i],b=s[i+1],l=hypot(b[0]-a[0],b[1]-a[1]),k=max(1,round(l/5)),ox=(b[1]-a[1])/l*.07,oz=-(b[0]-a[0])/l*.07;for(let q=0;q<k;q++){const p=(t,d,h)=>{const x=a[0]+(b[0]-a[0])*t+ox*d,z=a[1]+(b[1]-a[1])*t+oz*d;return[x,K.gnd(x,z)+h,z]},t=q/k,u=(q+1)/k;K.quad(EDGE,p(u,1,.05),p(t,1,.05),p(t,1,.23),p(u,1,.23));K.quad(EDGE,p(u,1,.23),p(t,1,.23),p(t,-1,.23),p(u,-1,.23));K.quad(EDGE,p(t,-1,.1),p(u,-1,.1),p(u,-1,.23),p(t,-1,.23))}}}
/** what every part has: walks, lamps, benches with a bin */
function common(K,part,walks){const C=P=>K.w(P);for(const i of walks)walk(K,...WALKS[i]);if(!K.q)return;for(const p of C(LAMPS[part]))K.globe(p[0],K.gnd(...p)+.14,p[1],3.7,3);
 SEATS[part].forEach(([x,z,u,v],i)=>{const[p]=C([[x,z]]),a=atan2(u-x,v-z);bench(K,...p,a);if(i%2===0)urn(K,p[0]+cos(a)*1.45,p[1]-sin(a)*1.45)})}
/** part of circle A that lies outside circle B, as a ring; and only its outer arc */
function lune(A,B,n=40){const dx=B[0]-A[0],dz=B[1]-A[1],d=hypot(dx,dz),t=atan2(dz,dx),a=acos((d*d+A[2]**2-B[2]**2)/(2*d*A[2])),b=acos((d*d+B[2]**2-A[2]**2)/(2*d*B[2])),arc=Array.from({length:n+1},(_,i)=>{const q=t+a+(2*PI-2*a)*i/n;return[A[0]+cos(q)*A[2],A[1]+sin(q)*A[2]]}),k=round(n*.4),back=Array.from({length:k-1},(_,i)=>{const q=t+PI+b-2*b*(k-1-i)/k;return[B[0]+cos(q)*B[2],B[1]+sin(q)*B[2]]});return{arc,P:[...arc,...back.reverse()]}}

export function bakpark(K){common(K,0,[0,1]);const[[x,z]]=K.w([SMALL]),r=SMALL[2],y=K.gnd(x,z)+.17,n=K.q?36:12;
 annulus(K,i=>i%6<1?GREY:RED,x,z,r-.2,6.5,.176,n);if(K.q)rim(K,EDGE,circle(x,z,6.6,36).reverse(),{w:-.14,h:.23});
 // a bowl of granite with a second ring in it, rain water on the bottom
 K.basin(STONE,circle(x,z,r,n),y,{h:.85,w:.42,water:.3,deep:.4});K.basin(STONE,circle(x,z,1.35,K.q?24:8),y,{h:1.1,w:.22,water:.75,deep:.4});if(!K.q)return;K.sweep(STONE,circle(x,z,r,n),[[0,y+.68],[.09,y+.73],[.09,y+.86],[-.42,y+.86]]);K.lathe(PIPE,x,z,[[.09,y],[.09,y+1.35],[.05,y+1.4],[0,y+1.4]],10)}

export function bakfount(K){common(K,1,[2,3]);const[[x,z]]=K.w([BIG]),r=BIG[2],n=K.q?72:20,g=(u,v)=>K.gnd(u,v),at=(a,q,h)=>{const u=x+cos(a)*q,v=z+sin(a)*q;return[u,g(u,v)+h,v]};
 annulus(K,i=>i%9<1?GREY:RED,x,z,15.4,RIM,.176,n);annulus(K,()=>GREY,x,z,r-.1,15.4,.176,n);drape(K,GRAVEL,circle(x,z,r-.3,K.q?48:16),.2,{cell:5});rim(K,RIMM,circle(x,z,r+.12,n),{w:.62,h:.42});
 if(K.q){for(const[a,b]of[[.42,1.38],[1.76,2.75],[3.35,4.42],[5.0,6.1]])rim(K,EDGE,Array.from({length:19},(_,i)=>{const t=a+(b-a)*i/18;return[x+cos(t)*(RIM+.12),z+sin(t)*(RIM+.12)]}),{w:.14,h:.24,closed:false});
  // the works of the fountain: a ring of thin pipe on stands with a comb of nozzles, spokes, a crown of pipes cut at a slant
  const R=7.7,N=54;for(let i=0;i<N;i++){const a=i*2*PI/N,b=(i+1)*2*PI/N;K.bar(PIPE,at(a,R,.55),at(b,R,.55),.055,6);for(const t of[a,(a+b)/2])K.bar(PIPE,at(t,R,.55),at(t,R,.76),.018,3);if(i%3===0)K.bar(PIPE,at(a,R,.15),at(a,R,.55),.03,4)}for(let i=0;i<4;i++)K.bar(PIPE,at(i*PI/2+.4,1.6,.4),at(i*PI/2+.4,R,.55),.045,5)}
 const y=g(x,z)+.18;K.lathe(BED,x,z,[[2.05,y],[2.05,y+.32],[1.75,y+.36],[0,y+.36]],K.q?28:8);for(let i=0;i<14;i++){const a=i*2*PI/14,u=x+cos(a)*1.25,v=z+sin(a)*1.25,h=y+1.75+(i%3)*.22;K.lathe(PIPE,u,v,[[.15,y+.3],[.15,h]],K.q?9:5);if(K.q){const c=circle(u,v,.15,9),e=(p,s)=>[p[0],h+((p[0]-u)*cos(a)+(p[1]-v)*sin(a))*-1.1*s+.16*s,p[1]];for(let j=0;j<9;j++){const p=c[j],q=c[(j+1)%9];K.quad(PIPE,e(q,0),e(p,0),e(p,1),e(q,1))}K.poly3(GRAVEL,c.map(p=>e(p,1)).reverse())}}
 // clipped hedges on both sides of the walk to the south; the lilacs behind them are bushes of the game (sites.js)
 if(K.q)for(const[a,b]of[[.55,1.3],[1.85,2.55]]){const P=Array.from({length:15},(_,i)=>{const t=a+(b-a)*i/14;return[x+cos(t)*19.8,z+sin(t)*19.8]});rim(K,GREEN,P,{w:.7,h:.85,closed:false});for(const[p,q,s]of[[P[0],P[1],1],[P[14],P[13],-1]]){const l=hypot(q[0]-p[0],q[1]-p[1]),dx=(q[0]-p[0])/l*s,dz=(q[1]-p[1])/l*s,i=[p[0]-dz*.7,p[1]+dx*.7],e=(o,h)=>[o[0],g(...o)+h,o[1]],F=[e(p,0),e(i,0),e(i,.85),e(p,.85)];K.poly3(GREEN,F);K.poly3(GREEN,F.reverse())}}
 // ---- the cascade: dry beds of concrete over the water of the map, a basin at each end
 for(const P of BEDS)drape(K,BED,K.w(P),-.5,{cell:5});for(const[a,b,q]of POOLS){const[[u,v]]=K.w([[a,b]]);drape(K,PALE,circle(u,v,q-.2,K.q?32:12),.2,{cell:4});rim(K,EDGE,circle(u,v,q,K.q?40:14),{w:.34,h:.42});if(K.q){const b0=g(u,v)+.2;K.lathe(PIPE,u,v,[[.3,b0],[.3,b0+.1],[.08,b0+.14],[.08,b0+.75],[0,b0+.75]],10)}}}

export function bakbowls(K){drape(K,SETTS,K.w(PLAZA),.168,{cell:6});common(K,2,[4]);const B=BOWLS.map(([a,b,r])=>[...K.w([[a,b]])[0],r]),n=K.q?48:16;
 B.forEach((b,i)=>{const c=B[i+1],L=c?lune(b,c,n):null,P=L?L.P:circle(b[0],b[1],b[2],n);drape(K,i<2?BED:PALE,ring(P),.21+i*.03,{cell:5});rim(K,RIMM,c?L.arc:circle(b[0],b[1],b[2]+.1,n),{w:.45,h:.45+i*.06,closed:!c});if(!K.q)return;const at=(a,q,h)=>{const u=b[0]+cos(a)*q,v=b[1]+sin(a)*q-(c?1.6:0);return[u,K.gnd(u,v)+h,v]};
  if(c){const p=Array.from({length:19},(_,k)=>at(PI+k*PI/18,4.4,.42));K.tube(PIPE,p,.05,5);K.bar(PIPE,p[0],p[18],.05,5);for(let k=0;k<19;k+=2)K.bar(PIPE,[p[k][0],p[k][1]-.25,p[k][2]],[p[k][0],p[k][1]+.2,p[k][2]],.025,4)}
  else{drape(K,DIRT,circle(b[0],b[1],4.2,24),.29,{cell:3});for(let k=0;k<26;k++){const a=k*2.39996,q=4*Math.sqrt((k+.5)/26),[u,h,v]=at(a,q,.27);K.at(u,h,v,a*3,()=>K.cb(k%3?STONE:GRAVEL,0,0,0,.35+(k*5%4)*.12,.16+(k*3%4)*.07,.3+(k*7%3)*.12))}}});
 K.w(THUJAS).forEach((p,i)=>thuja(K,...p,i%7===3))}
