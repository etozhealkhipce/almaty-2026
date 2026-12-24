// On foot: walk, run, turn, slide along walls. No rendering, runs in node.
// He has weight: he cannot take on or lose more speed in a second than legs can give (PACE), and at a run the body turns with the way it goes.
import {PACE} from './motion.js';
export const WALK=2,RUN=6.2,RADIUS=.28;
const AROUND=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*RADIUS,Math.sin(i*Math.PI/4)*RADIUS]);
const ease=(k,h)=>1-Math.exp(-k*h),clamp=(v,a,b)=>v<a?a:v>b?b:v;
export function createFoot({hit,info={}}){
 const free=(x,z)=>{if(hit(x,z))return false;for(const[a,b]of AROUND)if(hit(x+a,z+b))return false;return true};
 const normal=(x,z)=>{let nx=0,nz=0;for(let i=0;i<16;i++){const t=i*Math.PI/8,c=Math.cos(t),s=Math.sin(t);for(const d of[RADIUS,.6])if(hit(x+c*d,z+s*d)){nx-=c;nz-=s}}const l=Math.hypot(nx,nz);return l<.3?null:[nx/l,nz/l]};
 const nearest=(x,z)=>{if(free(x,z))return{x,z};for(let r=.2;r<15;r+=.2){const n=Math.max(8,Math.round(r*8));for(let i=0;i<n;i++){const t=i/n*Math.PI*2,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;if(free(px,pz))return{x:px,z:pz}}}return{x,z}};
 let vx=0,vz=0,inside=0,last=null;
 /** p: {x,z,a,v} is changed in place. input: {mx,mz} wanted direction on the ground (length 0..1), run */
 function step(p,h,input){
  if(!last||Math.hypot(p.x-last[0],p.z-last[1])>.5){vx=vz=0}
  const mx=input.mx||0,mz=input.mz||0,m=Math.min(1,Math.hypot(mx,mz)),sp=(input.run?RUN:WALK)*m,l=Math.hypot(mx,mz)||1;
  const wx=mx/l*sp,wz=mz/l*sp,v0=Math.hypot(vx,vz),ex=wx-vx,ez=wz-vz,e=Math.hypot(ex,ez);p.wx=wx;p.wz=wz;
  if(e>1e-4){const most=vx*wx+vz*wz<v0*sp*.5&&m?PACE.turn:sp<v0?PACE.stop:PACE.start,q=Math.min(ease(PACE.k,h),most*h/e);vx+=ex*q;vz+=ez*q}if(!m&&Math.hypot(vx,vz)<.05)vx=vz=0;
  // the wish turns him when he is slow, the way he really goes when he is fast
  if(m){const s=Math.hypot(vx,vz),f=.6+.8*Math.max(0,1-s/3),tx=vx+wx*f,tz=vz+wz*f;if(tx*tx+tz*tz>.04){const want=Math.atan2(-tx,-tz),d=Math.atan2(Math.sin(want-p.a),Math.cos(want-p.a)),most=(13-.8*Math.min(s,6))*h;p.a+=clamp(d*ease(14,h),-most,most)}}
  if(!free(p.x,p.z)){// a car drove into him, or he was put inside something
   inside+=h;const n=normal(p.x,p.z),x=p.x+(n?n[0]:0)*2.5*h,z=p.z+(n?n[1]:0)*2.5*h;
   if(n&&inside<.4){p.x=x;p.z=z}else{const q=nearest(p.x,p.z);p.x=q.x;p.z=q.z;inside=0}
  }else{inside=0;const dx=vx*h,dz=vz*h;
   if(free(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz}else{
    const n=normal(p.x+dx,p.z+dz);let done=false;
    if(n){const vn=vx*n[0]+vz*n[1];if(vn<0){const tx=(vx-vn*n[0])*h+n[0]*.004,tz=(vz-vn*n[1])*h+n[1]*.004;if(free(p.x+tx,p.z+tz)){p.x+=tx;p.z+=tz;done=true}}}
    if(!done){if(free(p.x+dx,p.z))p.x+=dx;else if(free(p.x,p.z+dz))p.z+=dz;else vx=vz=0}}}
  last=[p.x,p.z];p.v=Math.hypot(vx,vz)}
 /** a fence, a bench or a bonnet within reach in the direction he wants to go, with room behind it → where a vault takes him, or null */
 const LOW=1.35;function over(p,input,reach){
  let dx=input.mx||0,dz=input.mz||0,l=Math.hypot(dx,dz);if(l<.3){dx=-Math.sin(p.a);dz=-Math.cos(p.a)}else{dx/=l;dz/=l}
  let from=0,top=0,what='';for(let d=RADIUS;d<3.4;d+=.12){const x=p.x+dx*d,z=p.z+dz*d;
   if(hit(x,z)){const t=info.top??99;if(t>LOW)return null;if(!from){if(d>reach+RADIUS)return null;from=d;what=info.what}top=Math.max(top,t)}
   else if(from&&d>from+.2&&free(x,z)){const v=Math.max(3.4,Math.min(RUN,Math.hypot(vx,vz)));return{x1:x,z1:z,h:Math.max(.35,top-.35),T:Math.max(.34,d/v),v,what}}
   else if(!from&&d>reach+RADIUS)return null}
  return null}
 return{step,free,normal,nearest,over}}
