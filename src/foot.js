// On foot: walk, run, turn, slide along walls. No rendering, runs in node.
// He has weight: a start, a stop and a turn on the spot are carried by a recording (stride.js), between them speed and heading follow the wish by pace() in motion.js.
import {pace,PACE} from './motion.js';import {carry as along} from './stride.js';
export const WALK=1.45,RUN=5,RADIUS=.28;
const AROUND=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*RADIUS,Math.sin(i*Math.PI/4)*RADIUS]);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
export function createFoot({hit,info={}}){
 const free=(x,z)=>{if(hit(x,z))return false;for(const[a,b]of AROUND)if(hit(x+a,z+b))return false;return true};
 const normal=(x,z)=>{let nx=0,nz=0;for(let i=0;i<16;i++){const t=i*Math.PI/8,c=Math.cos(t),s=Math.sin(t);for(const d of[RADIUS,.6])if(hit(x+c*d,z+s*d)){nx-=c;nz-=s}}const l=Math.hypot(nx,nz);return l<.3?null:[nx/l,nz/l]};
 const nearest=(x,z)=>{if(free(x,z))return{x,z};for(let r=.2;r<15;r+=.2){const n=Math.max(8,Math.round(r*8));for(let i=0;i<n;i++){const t=i/n*Math.PI*2,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;if(free(px,pz))return{x:px,z:pz}}}return{x,z}};
 let inside=0,last=null,went=0;const s={vx:0,vz:0,ax:0,az:0,a:0,w:0,k:0,face:null,aim:null,mv:null,ph:0,go:false,id:0,wait:0};
 /** p: {x,z,a,v} is changed in place. input: {mx,mz} wanted direction on the ground (length 0..1), run, brisk: times the walking speed, face: heading while he goes another way.
  *  p.footfall: seconds until the foot in the air comes down, told by the hero. p.pace: the inner state, for his picture */
 function step(p,h,input){
  p.pace=s;if(!last||Math.hypot(p.x-last[0],p.z-last[1])>.5){s.vx=s.vz=s.ax=s.az=s.w=0;s.aim=s.mv=null;s.go=false;s.id++}s.a=p.a;
  const mx=input.mx||0,mz=input.mz||0,l=Math.hypot(mx,mz)||1,m=Math.min(1,Math.hypot(mx,mz)),sp=(input.run?RUN:WALK*(input.brisk||1))*m,v=Math.hypot(s.vx,s.vz);p.wx=mx/l*sp;p.wz=mz/l*sp;s.face=input.face??null;
  // he comes to a stand over the foot in front: when one is in the air he goes on until it is down, else he stops on the one he has
  if(m)s.k=0;else if(went)s.k=v>2.4?PACE.halt:clamp(2*v/(.27+clamp(p.footfall??.2,0,.5)*v*.6),5,9.5);went=m;
  if(s.wait>0)s.wait-=h;const auto=input.brisk!==undefined;if(!along(s,s.wait>0?0:p.wx,s.wait>0?0:p.wz,h,auto||s.wait>0))pace(s,p.wx,p.wz,h);p.a=s.a;
  if(!free(p.x,p.z)){// a car drove into him, or he was put inside something
   inside+=h;const n=normal(p.x,p.z),x=p.x+(n?n[0]:0)*2.5*h,z=p.z+(n?n[1]:0)*2.5*h;
   if(n&&inside<.4){p.x=x;p.z=z}else{const q=nearest(p.x,p.z);p.x=q.x;p.z=q.z;inside=0}
  }else{inside=0;let vx=s.vx,vz=s.vz;const dx=vx*h,dz=vz*h;
   if(free(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz}else{
    const n=normal(p.x+dx,p.z+dz);let done=false;
    if(n){const vn=vx*n[0]+vz*n[1];if(vn<0){const tx=(vx-vn*n[0])*h+n[0]*.004,tz=(vz-vn*n[1])*h+n[1]*.004;if(free(p.x+tx,p.z+tz)){p.x+=tx;p.z+=tz;s.vx=tx/h;s.vz=tz/h;done=true}}}
    if(!done){if(free(p.x+dx,p.z))p.x+=dx;else if(free(p.x,p.z+dz))p.z+=dz;else{s.vx=s.vz=s.ax=s.az=0;if(m)s.wait=.4;/* a wall: no new start against it */if(s.mv){s.mv=null;s.id++}}}}}
  last=[p.x,p.z];p.v=Math.hypot(s.vx,s.vz)}
 /** a fence, a bench or a bonnet within reach in the direction he wants to go, with room behind it → where a vault takes him, or null */
 const LOW=1.35;function over(p,input,reach){
  let dx=input.mx||0,dz=input.mz||0,l=Math.hypot(dx,dz);if(l<.3){dx=-Math.sin(p.a);dz=-Math.cos(p.a)}else{dx/=l;dz/=l}
  let from=0,top=0,what='';for(let d=RADIUS;d<3.4;d+=.12){const x=p.x+dx*d,z=p.z+dz*d;
   if(hit(x,z)){const t=info.top??99;if(t>LOW)return null;if(!from){if(d>reach+RADIUS)return null;from=d;what=info.what}top=Math.max(top,t)}
   else if(from&&d>from+.2&&free(x,z)){const v=Math.max(3.4,Math.min(RUN,Math.hypot(s.vx,s.vz)));return{x1:x,z1:z,h:Math.max(.35,top-.35),T:Math.max(.34,d/v),v,what}}
   else if(!from&&d>reach+RADIUS)return null}
  return null}
 /** he comes out of a jump with this speed */
 const carry=(p,vx,vz)=>{s.vx=vx;s.vz=vz;s.ax=s.az=0;last=[p.x,p.z];s.mv=null;s.go=Math.hypot(vx,vz)>.3;s.id++};
 return{step,free,normal,nearest,over,carry,state:s}}
