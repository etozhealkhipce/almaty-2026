// The ropeways: where the lines and their pylons stand (© OpenStreetMap contributors, ODbL), how high the rope hangs, what a cabin looks like. No three:
// the page (ropeway.js), the tiles (sites.js) and the small renderer (tools/places/scene.mjs) use the same functions.
//  P     points of the map: station, pylons …, station; ends: [height of the rope over the ground at x,z] of both stations (floor of the station model + its wheel)
//        a third number of a pylon = the rope so high over its foot, otherwise clr + 3
//  gap   distance between the rope up and the rope down, v = speed on the line, n = carriers on the whole loop, kinds = which one is which
import {mat} from './kit.js';
const{hypot,max,min,sin,cos,PI,atan2,ceil,round}=Math;
const ALL=[
 {id:'koktobe',gap:5.4,v:5.5,n:17,clr:12,kinds:['blue','green','white','red'],P:[[472.2,1819.4],[630.8,1925.8],[756.1,2009.8],[954.1,2142.6],[1365.6,2418.6],[1677.8,2628],[1794.3,2705.4,10.4],[1814.3,2718.7]],ends:[[472,1819,12.4],[1829,2724,4.7]]},
 {id:'medeu',gap:5.8,v:6,n:92,clr:12,kinds:['steel','steel','steel','blue'],P:[[7972,10615.7],[8015.9,10684.1],[8111.1,10832.5],[8189,10964.9],[8341.2,11207.6],[8474.5,11425.7],[8517.7,11496.2],[8633.9,11686.3],[8794.1,11952.2],[9130.7,12480.2],[9190.9,12583.5],[9371.1,12877.5],[9439.8,12988.7],[9577,13210.7],[9638.7,13310.5],[9812.8,13595.4],[9943.7,13808.2],[10063,14003.3],[10242.9,14295.2],[10288.4,14370.6],[10333.4,14432.4]],ends:[[8004,10640,9.4],[10341,14446,4.7]]},
 {id:'combi',gap:5.8,v:5,n:60,clr:7,kinds:['steel','chair','chair'],P:[[10373.5,14482.3],[10444.8,14530.4],[10507.2,14569.1],[10601.7,14628.4],[10758.5,14726.9],[10967.8,14855.4],[11091.3,14932.5],[11238,15023.9],[11401.4,15125.8],[11550.9,15216.3],[11692.4,15303.9],[11842.1,15399.7],[11904.2,15438.9]],ends:[[10366,14474,4.7],[11904.2,15438.9,5]]},
 {id:'kkd4',gap:5,v:2.6,n:80,clr:6,kinds:['chair'],P:[[10338.9,14523.4],[10451.6,14629.3],[10528.2,14701.3],[10592.3,14758.2],[10654.4,14813.3],[10730.9,14881],[10797.2,14939.7],[10858.2,14993.7],[10944.2,15069.8],[11063.8,15174.8],[11210.6,15303.6],[11342.7,15419.5],[11445.5,15509.7],[11518.1,15573.4]],ends:[[10338.9,14523.4,4.3],[11518.1,15573.4,4.3]]}];
/** `wait`: the stations of this line are not built yet */
export const ROPES=ALL.filter(R=>!R.wait);
for(const R of ROPES){const X=R.P.map(p=>p[0]),Z=R.P.map(p=>p[1]);R.box=[min(...X),min(...Z),max(...X),max(...Z)]}
const segd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
/** no trees under a rope */
export const underRope=(x,z,d=7)=>ROPES.some(R=>x>R.box[0]-d&&x<R.box[2]+d&&z>R.box[1]-d&&z<R.box[3]+d&&R.P.some((p,i)=>i&&segd(x,z,R.P[i-1],p)<d));
/** does a line come through this rectangle */
export const ropeIn=(x0,z0,x1,z1)=>ROPES.some(R=>R.P.some((p,i)=>{if(!i)return false;const a=R.P[i-1],L=hypot(p[0]-a[0],p[1]-a[1]),n=ceil(L/40);for(let k=0;k<=n;k++){const x=a[0]+(p[0]-a[0])*k/n,z=a[1]+(p[1]-a[1])*k/n;if(x>x0-25&&x<x1+25&&z>z0-25&&z<z1+25)return true}return false}));
/** feet of the pylons inside a rectangle: [x, z, radius] */
export const ropePosts=(x0,z0,x1,z1)=>ROPES.flatMap(R=>R.box[0]<x1&&R.box[2]>x0&&R.box[1]<z1&&R.box[3]>z0?R.P.slice(1,-1).filter(p=>p[0]>=x0&&p[0]<x1&&p[1]>=z0&&p[1]<z1).map(p=>[p[0],p[1],1.1]):[]);
const sag=l=>l*.016*(1+l/900);
/** the line in space: T = [{x,z,y (ground),r (height of the rope),ry (turn of the cross arm)}], loop = [x,y,z,…] once round, S = metres and C = seconds at its points, time = seconds of a round */
export function ropePath(R,gy){const n=R.P.length,T=R.P.map(([x,z,h],i)=>{const e=i===0?R.ends[0]:i===n-1?R.ends[1]:null,a=R.P[max(0,i-1)],b=R.P[min(n-1,i+1)];return{x,z,y:gy(x,z),r:e?gy(e[0],e[1])+.14+e[2]:gy(x,z)+(h||R.clr+3),ry:atan2(b[0]-a[0],b[1]-a[1]),end:!!e}});
 const len=T.slice(1).map((b,i)=>hypot(b.x-T[i].x,b.z-T[i].z));
 for(let k=0;k<60;k++){let w=0;for(let i=0;i+1<n;i++){const a=T[i],b=T[i+1],L=len[i],s=sag(L);let d=0,u=.5;for(let q=1;q<24;q++){const t=q/24,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t,near=min(hypot(x-T[0].x,z-T[0].z),hypot(x-T[n-1].x,z-T[n-1].z)),c=R.clr*min(1,max(.25,near/70)),v=gy(x,z)+c-(a.r+(b.r-a.r)*t-4*s*t*(1-t));if(v>d){d=v;u=t}}if(d<.05)continue;w=max(w,d);if(a.end)b.r+=d/max(.3,u);else if(b.end)a.r+=d/max(.3,1-u);else{const m=(1-u)*(1-u)+u*u;a.r+=d*(1-u)/m;b.r+=d*u/m}}if(w<.05)break}
 const loop=[],slow=[],side=(i,s)=>{const t=T[i],g=R.gap/2*s;return[t.x+cos(t.ry)*g,t.r,t.z-sin(t.ry)*g]},go=(i,j,s)=>{const a=side(i,s),b=side(j,s),L=len[min(i,j)],m=max(2,ceil(L/12)),h=sag(L);for(let q=0;q<m;q++){const t=q/m;loop.push(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-4*h*t*(1-t),a[2]+(b[2]-a[2])*t)}},
  turn=(i,s)=>{const t=T[i],o=i?1:-1,g=R.gap/2;for(let q=0;q<8;q++){const a=PI*q/8,u=cos(a)*g*s,v=sin(a)*g*o;loop.push(t.x+cos(t.ry)*u+sin(t.ry)*v,t.r,t.z-sin(t.ry)*u+cos(t.ry)*v)}};
 for(let i=0;i+1<n;i++)go(i,i+1,1);turn(n-1,1);for(let i=n-1;i>0;i--)go(i,i-1,-1);turn(0,-1);loop.push(loop[0],loop[1],loop[2]);
 const S=[0],C=[0],E=[T[0],T[n-1]];for(let i=3;i<loop.length;i+=3){const d=hypot(loop[i]-loop[i-3],loop[i+1]-loop[i-2],loop[i+2]-loop[i-1]),x=(loop[i]+loop[i-3])/2,z=(loop[i+2]+loop[i-1])/2,e=min(...E.map(t=>hypot(t.x-x,t.z-z))),v=e<6?.55:e<20?.55+(R.v-.55)*(e-6)/14:R.v;S.push(S.at(-1)+d);C.push(C.at(-1)+d/v)}void slow;return{R,T,loop:Float64Array.from(loop),S,C,time:C.at(-1)}}
/** where the carrier is that left the lower station c seconds ago → [x,y,z,ry], y = the rope */
export function onRope(L,c,o=[0,0,0,0]){c%=L.time;if(c<0)c+=L.time;let a=0,b=L.C.length-1;while(b-a>1){const m=a+b>>1;if(L.C[m]<=c)a=m;else b=m}const t=(c-L.C[a])/(L.C[b]-L.C[a]||1),p=L.loop,i=a*3,j=b*3;o[0]=p[i]+(p[j]-p[i])*t;o[1]=p[i+1]+(p[j+1]-p[i+1])*t;o[2]=p[i+2]+(p[j+2]-p[i+2])*t;o[3]=atan2(p[j]-p[i],p[j+2]-p[i+2]);return o}
export const carriers=(L,t)=>Array.from({length:L.R.n},(_,i)=>({kind:L.R.kinds[i%L.R.kinds.length],at:onRope(L,t+i*L.time/L.R.n)}));

const TUBE=mat('metal','#a3a8a9','solid',.35),DARK=mat('metal','#4b5052','solid',.3),RUB=mat('bitumen','#2b2d2f'),CON=mat('concrete','#b0aca2'),GLS=mat('plaster','#1b242b','glass'),WHT=mat('metal','#d9dbd9','solid',.5);
/** one pylon in its own frame: foot at the origin, the line runs along z, the rope at height h, g = half the gap */
export function pylon(K,h,g){const y=h-.35;K.lathe(CON,0,0,[[1.3,-2.5],[1.3,.7],[0,.75]],10);const r0=.42+h*.006;K.lathe(TUBE,0,0,[[r0,.7],[r0*.72,y]],12);K.lathe(TUBE,0,0,[[r0+.16,.75],[r0+.16,.85],[r0,.9]],12);
 K.box(TUBE,-g-.5,y-.45,-.26,g+.5,y+.05,.26,'');/* the frame on top for lifting the wheels */for(const s of[-1,1]){K.box(DARK,s*g-.09,y+.05,-.1,s*g+.09,y+1.7,.1,'b');K.box(DARK,s*g*.5-.05,y+.05,-.05,s*g*.5+.05,y+1.7,.05,'b')}K.box(DARK,-g-.6,y+1.6,-.12,g+.6,y+1.8,.12,'');
 for(const s of[-1,1]){const x=s*g;K.box(DARK,x-.07,y+.02,-2.3,x+.07,y+.2,2.3,'');for(let i=0;i<8;i++){const z=-2.05+i*.586;K.at(x,h-.24,z,PI/2,()=>K.rot('x',PI/2,()=>K.lathe(RUB,0,0,[[0,-.06],[.22,-.06],[.22,.06],[0,.06]],9)))}/* catwalk with a rail */K.box(DARK,x+s*.35-.28,y-.1,-2.4,x+s*.35+.28,y-.05,2.4,'');for(const z of[-2.4,0,2.4])K.bar(DARK,[x+s*.62,y-.1,z],[x+s*.62,y+.95,z],.025,4);K.bar(DARK,[x+s*.62,y+.95,-2.4],[x+s*.62,y+.95,2.4],.025,4)}
 for(const x of[-.2,.2])K.bar(DARK,[x,1,r0+.18],[x,y-.4,r0*.72+.2],.022,4);for(let v=1.3;v<y-.5;v+=.6)K.bar(DARK,[-.2,v,r0+.18-r0*.28*v/y],[.2,v,r0+.18-r0*.28*v/y],.014,3)}
/** all that stands still of a line, origin of the kit = ox, oy, oz */
export function ropeModel(K,L,ox=0,oy=0,oz=0,far=false){for(const t of L.T){if(t.end)continue;K.at(t.x-ox,t.y-oy,t.z-oz,t.ry,()=>{if(far){K.box(TUBE,-.4,0,-.4,.4,t.r-t.y,.4,'b');K.box(TUBE,-L.R.gap/2-.6,t.r-t.y-.6,-.4,L.R.gap/2+.6,t.r-t.y,.4,'')}else pylon(K,t.r-t.y,L.R.gap/2)})}}
const SKIN={steel:['#9da3a6','#6f767a'],blue:['#2466b8','#1c4f93'],green:['#2f8f45','#22703a'],white:['#d8d9d4','#b9bbb6'],red:['#b52a2c','#8a1f22'],black:['#33373b','#26292c']};
/** a carrier: the rope at the origin, travelling along +z */
export function carrier(K,kind,arm=true){if(arm){K.box(DARK,-.07,-.12,-.32,.07,.1,.32,'');K.bar(DARK,[0,0,0],[.34,-.35,0],.045,6);K.bar(DARK,[.34,-.35,0],[.34,-1.5,0],.045,6);K.bar(DARK,[.34,-1.5,0],[0,-1.75,0],.045,6)}
 if(kind==='chair'){const m=mat('metal','#3b4044','solid',.3),s=mat('plaster','#24445f');K.bar(m,[0,-1.75,0],[0,-2.3,-.35],.04,5);K.bar(m,[-1.15,-2.3,-.35],[1.15,-2.3,-.35],.04,5);for(const x of[-1.15,1.15]){K.tube(m,[[x,-2.3,-.35],[x,-3.1,-.32],[x,-3.12,.22]],.03,4);K.bar(m,[x,-2.85,-.3],[x,-2.85,.25],.025,4)}for(let i=0;i<4;i++){const x=-1.12+i*.56;K.box(s,x+.02,-3.16,-.3,x+.54,-3.05,.2,'');K.box(s,x+.02,-3.05,-.4,x+.54,-2.5,-.32,'')}K.bar(m,[-1.15,-2.85,.25],[1.15,-2.85,.25],.025,4);return}
 const[a,b]=SKIN[kind],A=mat('metal',a,'solid',.55),B=mat('metal',b,'solid',.5);/* a rounded glass box with a coloured belly; rings of a super-ellipse from below upwards */
 const N=16,ringAt=(w,d)=>Array.from({length:N},(_,i)=>{const t=(i+.5)*2*PI/N,e=.55;return[Math.sign(cos(t))*Math.abs(cos(t))**e*w,Math.sign(sin(t))*Math.abs(sin(t))**e*d]}),F=[[-4.05,.7,.72,B],[-3.95,.92,.95,A],[-3.3,1.03,1.07,A],[-3.24,1.03,1.07,GLS],[-2.1,.93,.97,A],[-1.86,.66,.7,A]].map(q=>[q[0],ringAt(q[1],q[2]),q[3]]);
 const lp=(m,P,Q,y0,y1)=>{for(let i=0;i<N;i++){const j=(i+1)%N;K.quad(m,[P[j][0],y0,P[j][1]],[P[i][0],y0,P[i][1]],[Q[i][0],y1,Q[i][1]],[Q[j][0],y1,Q[j][1]])}};for(let k=0;k+1<F.length;k++)lp(F[k][2],F[k][1],F[k+1][1],F[k][0],F[k+1][0]);K.poly3(A,F.at(-1)[1].map(p=>[p[0],-1.86,p[1]]).reverse());K.poly3(B,F[0][1].map(p=>[p[0],-4.05,p[1]]));
 for(const s of[-1,1]){for(const z of[-.62,0,.62])K.bar(DARK,[s*1.035,-3.3,z],[s*.94,-2.08,z],.03,4);K.box(DARK,s*1.05-.03,-3.72,-.55,s*1.05+.03,-3.45,-.05,'')}K.box(WHT,-.16,-1.9,-.3,.16,-1.72,.3,'')}
void round;
