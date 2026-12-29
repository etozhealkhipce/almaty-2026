// One Rapier world for everybody. No rendering here; runs in node too.
// ALL coordinates are the flat UNSHEARED world of the sim (x east, z south, y up, road 0, pavement .14). Add gy(x,z) only when drawing.
//
//   const physics = await createPhysics({W, at, gy, solids, parked});
//   physics.focus(x,z)                       where the player is: static colliders are streamed around this point
//   physics.step(dt)                         fixed 1/60 s, at most 3 substeps; poses are read interpolated
//   physics.prop({shape, size, mass, x,y,z, quat, vel, spin, friction, bounce, ttl})   keep: never taken by the pool
//        shape/size: 'box' [width,height,depth] | 'cyl' [radius,height] | 'capsule' [radius,total height] | 'ball' radius;  x,y,z = the CENTRE
//        → {pos:{x,y,z}, quat:{x,y,z,w}, vel:{x,y,z}, asleep, dead, push(x,y,z, at?), remove()}
//   physics.ragdoll(kind, joints, vel, {spin})
//        joints = {name:[x,y,z] | {x,y,z}} flat: head, neck, pelvis, shoulderL/R, elbowL/R, handL/R, hipL/R, kneeL/R, footL/R
//                 (elbows, knees, neck, pelvis or hips may be left out);  vel [x,y,z] m/s;  spin [x,y,z] rad/s about the hips
//        → {points, world, asleep, age, speed, dead, push(x,y,z, at), remove()} or null when 6 are already busy (use the canned fall).
//        points has the names above as [x,y,z] flat; world is the same with gy added, ready for hero.ragdoll(world).
//        push: impulse in N·s, at = a joint name or a point [x,y,z]; the chest if left out.
//        The body is not limp: src/brace.js tells its joints what to do (hands out, chin in, balled up, holding on). limp: true turns that off.
//        gather('front'|'back') pulls it into the pose a get-up begins with; front: true when it lies on its face; what: what it is doing
//   physics.kinematic({shape, size})         for cars ('car', size = its type, origin on the ground) and the bike → {move(x,y,z, quat?), remove()}; quat {x,y,z,w}, or a number = heading
//   physics.ray([x,y,z], [dx,dy,dz], max)    → {toi,x,y,z,nx,ny,nz,kind:'static'|'prop'|'kinematic'|'ragdoll'} or null
//   physics.onHit(cb)                        cb({x,y,z, impulse (N·s), kind:'prop'|'ragdoll', body}) ; returns an unsubscribe function
import R from '@dimforge/rapier3d-simd-compat';
import {deck,level} from './solids.js';import {createBrace,limbQuat,fold} from './brace.js';import {LEN,HW} from './traffic.js';
export const H=1/60,MAX_PROPS=80,MAX_DOLLS=6,JOINTS=['head','neck','pelvis','shoulderL','shoulderR','elbowL','elbowR','handL','handR','hipL','hipR','kneeL','kneeR','footL','footR'];
let ready=null;
// collision groups: 0 static, 1 props, 2 kinematic, 3…8 one bit per ragdoll (a body does not collide with itself)
const STATIC=1,PROP=2,KIN=4,BIKE=512,ALL=0xffff,groups=(member,mask)=>((member<<16)|mask)>>>0;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V=(x=0,y=0,z=0)=>({x,y,z});
const vec=p=>Array.isArray(p)?V(p[0],p[1],p[2]):V(p?.x||0,p?.y||0,p?.z||0);
const add=(a,b)=>V(a.x+b.x,a.y+b.y,a.z+b.z),sub=(a,b)=>V(a.x-b.x,a.y-b.y,a.z-b.z),mul=(a,k)=>V(a.x*k,a.y*k,a.z*k),dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const cross=(a,b)=>V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x),len=a=>Math.hypot(a.x,a.y,a.z),norm=(a,d=V(0,1,0))=>{const l=len(a);return l<1e-6?d:mul(a,1/l)},mid=(a,b)=>mul(add(a,b),.5);
/** quaternion of the frame with these axes (orthonormal, right-handed) */
function basis(X,Y,Z){const m00=X.x,m10=X.y,m20=X.z,m01=Y.x,m11=Y.y,m21=Y.z,m02=Z.x,m12=Z.y,m22=Z.z,t=m00+m11+m22;let s;
 if(t>0){s=Math.sqrt(t+1)*2;return{x:(m21-m12)/s,y:(m02-m20)/s,z:(m10-m01)/s,w:s/4}}
 if(m00>m11&&m00>m22){s=Math.sqrt(1+m00-m11-m22)*2;return{x:s/4,y:(m01+m10)/s,z:(m02+m20)/s,w:(m21-m12)/s}}
 if(m11>m22){s=Math.sqrt(1+m11-m00-m22)*2;return{x:(m01+m10)/s,y:s/4,z:(m12+m21)/s,w:(m02-m20)/s}}
 s=Math.sqrt(1+m22-m00-m11)*2;return{x:(m02+m20)/s,y:(m12+m21)/s,z:s/4,w:(m10-m01)/s}}
/** frame with Y as given and X as close to `right` as possible */
function frame(Y,right){Y=norm(Y);let X=sub(right,mul(Y,dot(right,Y)));if(len(X)<.15){const a=Math.abs(Y.y)<.9?V(0,1,0):V(0,0,1);X=cross(Y,a)}X=norm(X);const Z=cross(X,Y);return{q:basis(X,Y,Z),X,Y,Z}}
/** v rotated by q, into out */
export function rotate(q,x,y,z,out){const tx=2*(q.y*z-q.z*y),ty=2*(q.z*x-q.x*z),tz=2*(q.x*y-q.y*x);out.x=x+q.w*tx+q.y*tz-q.z*ty;out.y=y+q.w*ty+q.z*tx-q.x*tz;out.z=z+q.w*tz+q.x*ty-q.y*tx;return out}
/** a car as a body that somebody can roll over: [half width, half height, half length, height of the middle] of the lower part and of the cabin */
const carParts=ty=>ty>2?[ty===3||ty===5?[HW[ty],1.45,LEN[ty]/2,1.5]:[HW[ty],1.05,LEN[ty]/2,1.3]]:[[HW[ty],.4,LEN[ty]/2,.55],[HW[ty]*.8,.27,LEN[ty]*.24,1.18]];
const yawQ=a=>({x:0,y:Math.sin(a/2),z:0,w:Math.cos(a/2)});
function nlerp(a,b,t,o){const s=a.x*b.x+a.y*b.y+a.z*b.z+a.w*b.w<0?-1:1;o.x=a.x+(b.x*s-a.x)*t;o.y=a.y+(b.y*s-a.y)*t;o.z=a.z+(b.z*s-a.z)*t;o.w=a.w+(b.w*s-a.w)*t;const l=Math.hypot(o.x,o.y,o.z,o.w)||1;o.x/=l;o.y/=l;o.z/=l;o.w/=l}

export async function createPhysics({W=null,at=null,gy=()=>0,solids=null,parked=[],relief=()=>0}={}){
 await(ready??=R.init());
 const world=new R.World(V(0,-9.81,0));world.timestep=H;
 const events=new R.EventQueue(true),listeners=new Set(),owner=new Map();// collider handle → record
 const ramps=solids?.ramps||null;
 const flat=(x,z)=>{if(!at)return 0;const s=at(x,z);if(s===4||s===9)return 0;const y=level(s);return y>.1?y+relief(x,z):y},ground=(x,z)=>flat(x,z)+(ramps?ramps.h(x,z):0);
 const bounds=W?.bounds||{x0:-2000,x1:2000,z0:-2000,z1:2000};
 const fixed=d=>world.createCollider(d.setCollisionGroups(groups(STATIC,ALL)).setFriction(.8));
 // ---------- the ground and the walls ----------
 fixed(R.ColliderDesc.cuboid((bounds.x1-bounds.x0)/2+100,2,(bounds.z1-bounds.z0)/2+100).setTranslation((bounds.x0+bounds.x1)/2,-2,(bounds.z0+bounds.z1)/2));
 const C=8,CELL=.5,N=C/CELL,chunks=new Map(),key=(i,j)=>i*65536+j,cls=new Uint8Array(N*N),used=new Uint8Array(N*N);
 let index=null,indexed=-1,extra=0;
 const objects=()=>solids?.items||parked.map(c=>({x:c.x,z:c.z,ux:c.ux,uz:c.uz,hl:2.2,hw:.95,k:'car'}));
 function reindex(){const list=objects();if(list.length===indexed)return;indexed=list.length;index=new Map();extra++;for(const o of list){const k=key(Math.floor(o.x/C),Math.floor(o.z/C));let a=index.get(k);a||index.set(k,a=[]);a.push(o)}}
 // height and thickness of the standing things
 const POLE={tree:[.36,3],lamp:[.17,3],post:[.11,1.5],bin:[.27,.45]},TALL={fence:.55,bench:.28,car:.72,stop:1.2,memorial:.3,place:1.3};
 function build(i,j){
  if(solids?.ready&&!solids.ready((i+.5)*C,(j+.5)*C))return;// a tile of the city that is still on its way
  const list=[],x0=i*C,z0=j*C;
  if(at){
   for(let v=0;v<N;v++)for(let u=0;u<N;u++){const s=at(x0+(u+.5)*CELL,z0+(v+.5)*CELL);cls[v*N+u]=s===1?0:s===4||s===9?3:s===3?2:1}
   used.fill(0);
   for(let v=0;v<N;v++)for(let u=0;u<N;u++){const k=cls[v*N+u];if(!k||used[v*N+u])continue;let w=1,h=1;while(u+w<N&&!used[v*N+u+w]&&cls[v*N+u+w]===k)w++;
    grow:while(v+h<N){for(let q=0;q<w;q++)if(used[(v+h)*N+u+q]||cls[(v+h)*N+u+q]!==k)break grow;h++}
    for(let a=0;a<h;a++)for(let b=0;b<w;b++)used[(v+a)*N+u+b]=1;
    const top=k===3?4:k===2?.05:.14,bot=-.5;list.push(fixed(R.ColliderDesc.cuboid(w*CELL/2,(top-bot)/2,h*CELL/2).setTranslation(x0+(u+w/2)*CELL,(top+bot)/2,z0+(v+h/2)*CELL)))}}
  // ramps: three wedges follow the curve of the deck
  if(ramps)for(const r of ramps.list){if(Math.floor(r.x/C)!==i||Math.floor(r.z/C)!==j)continue;const y=flat(r.x,r.z);
   for(let k=0;k<3;k++){const p=[];for(const u of[k/3,(k+1)/3])for(const v of[-.5,.5])for(const h of[-.1,deck(r,u*r.len)])p.push(r.x+r.fx*u*r.len+r.fz*v*r.w,y+h,r.z+r.fz*u*r.len-r.fx*v*r.w);const d=R.ColliderDesc.convexHull(new Float32Array(p));if(d)list.push(fixed(d))}}
  if(!solids?.itemsIn)reindex();
  for(const o of solids?.itemsIn?solids.itemsIn(x0,z0,x0+C,z0+C):index?.get(key(i,j))||[]){const g=flat(o.x,o.z);
   if(o.k==='car'){for(const[a,b,c,y]of carParts(o.obj?.ty??0))list.push(fixed(R.ColliderDesc.cuboid(c,b,a).setTranslation(o.x,g+y,o.z).setRotation(yawQ(Math.atan2(-o.uz,o.ux)))));continue}
   if(o.r){const[r,h]=POLE[o.k]||[o.r,1];list.push(fixed(R.ColliderDesc.cylinder(h,r).setTranslation(o.x,g+h,o.z)))}
   else{const h=TALL[o.k]||.6,a=Math.atan2(-o.uz,o.ux);list.push(fixed(R.ColliderDesc.cuboid(o.hl,h,o.hw).setTranslation(o.x,g+h,o.z).setRotation(yawQ(a))))}}
  chunks.set(key(i,j),{i,j,list,v:extra})}
 const drop=(k,c)=>{for(const col of c.list)world.removeCollider(col,false);chunks.delete(k)};
 /** colliders under and around a point, at once: a new body must not fall through */
 function ensure(x,z,r=2){for(let i=Math.floor((x-r)/C);i<=Math.floor((x+r)/C);i++)for(let j=Math.floor((z-r)/C);j<=Math.floor((z+r)/C);j++)if(!chunks.has(key(i,j)))build(i,j)}
 const RINGS=[];{const n=Math.ceil(40/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)*C<=40+C)RINGS.push([i,j]);RINGS.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))}
 const centre={x:0,z:0,set:false};let sweep=0;
 function stream(){
  if(!centre.set)return;let built=0;const ci=Math.floor(centre.x/C),cj=Math.floor(centre.z/C);
  if(++sweep%30===0){if(!solids?.itemsIn)reindex();for(const[k,c]of chunks)if(Math.hypot((c.i+.5)*C-centre.x,(c.j+.5)*C-centre.z)>60)drop(k,c)}
  for(const[di,dj]of RINGS){const k=key(ci+di,cj+dj);if(chunks.has(k))continue;build(ci+di,cj+dj);if(++built>=3)return}}// by count, not by the clock: the same ride gives the same world

 // ---------- bodies ----------
 const props=[],dolls=[],kins=new Set();let clock=0,acc=0;
 function part(body,col,rec,r){const p={body,col,r,p0:V(),p1:V(),q0:{x:0,y:0,z:0,w:1},q1:{x:0,y:0,z:0,w:1},pos:V(),quat:{x:0,y:0,z:0,w:1}};body.translation(p.p1);body.rotation(p.q1);Object.assign(p.p0,p.p1);Object.assign(p.q0,p.q1);Object.assign(p.pos,p.p1);Object.assign(p.quat,p.q1);if(col)owner.set(col.handle,rec);return p}
 const save=p=>{Object.assign(p.p0,p.p1);Object.assign(p.q0,p.q1)},load=p=>{p.body.translation(p.p1);p.body.rotation(p.q1)};
 const lerp=(p,t)=>{p.pos.x=p.p0.x+(p.p1.x-p.p0.x)*t;p.pos.y=p.p0.y+(p.p1.y-p.p0.y)*t;p.pos.z=p.p0.z+(p.p1.z-p.p0.z)*t;nlerp(p.q0,p.q1,t,p.quat)};
 /** nothing may end up under the ground */
 const vel_=V();
 function guard(p){
  p.body.linvel(vel_);const hs=Math.hypot(vel_.x,vel_.z);if(vel_.y>8.5||hs>30){vel_.y=Math.min(vel_.y,8.5);if(hs>30){vel_.x*=30/hs;vel_.z*=30/hs}p.body.setLinvel(vel_,true)}/* no launches out of an overlap or off a car's bumper */
  const g=ground(p.p1.x,p.p1.z);if(p.p1.y<g-.03){p.p1.y=g+p.r;p.body.setTranslation(p.p1,true);p.body.linvel(vel_);if(vel_.y<0){vel_.y=0;p.body.setLinvel(vel_,true)}}}

 function shapeDesc(shape,size){const s=Array.isArray(size)?size:[size??.2];
  if(shape==='ball')return{d:R.ColliderDesc.ball(s[0]),r:s[0]};
  if(shape==='cyl')return{d:R.ColliderDesc.cylinder(s[1]/2,s[0]),r:Math.min(s[0],s[1]/2)};
  if(shape==='capsule')return{d:R.ColliderDesc.capsule(Math.max(0,s[1]/2-s[0]),s[0]),r:s[0]};
  const[w,h=w,d=w]=s;return{d:R.ColliderDesc.cuboid(w/2,h/2,d/2),r:Math.min(w,h,d)/2}}
 // a two-wheeler: wheels, frame and bars, the origin half a metre up between the axles; it can only lie on a side
 const bikeParts=wb=>[[0,-.19,-wb/2,.05,.29,.29],[0,-.19,wb/2,.05,.29,.29],[0,0,0,.07,.14,wb/2-.1],[0,.48,-wb/2+.12,.33,.04,.05],[0,.26,wb*.2,.11,.05,.2]];
 function prop(o={}){
  if(props.length>=MAX_PROPS){let i=props.findIndex(p=>p.asleep&&!p.keep);if(i<0)i=props.findIndex(p=>!p.keep);props[i<0?0:i].remove()}
  const x=o.x||0,z=o.z||0,bike=o.shape==='bike',{d,r}=bike?{d:null,r:.06}:shapeDesc(o.shape,o.size);
  ensure(x,z,2.5);
  const bd=R.RigidBodyDesc.dynamic().setTranslation(x,o.y??ground(x,z)+r,z).setLinearDamping(.05).setAngularDamping(bike?.6:.25);
  if(o.quat)bd.setRotation(Array.isArray(o.quat)?{x:o.quat[0],y:o.quat[1],z:o.quat[2],w:o.quat[3]}:o.quat);
  if(o.vel){const v=vec(o.vel);bd.setLinvel(v.x,v.y,v.z);if(len(v)>6)bd.setCcdEnabled(true)}
  if(o.spin)bd.setAngvel(vec(o.spin));
  const body=world.createRigidBody(bd),mass=o.mass||1;
  const h={pos:null,quat:null,vel:V(),asleep:false,dead:false,age:0,ttl:o.ttl||0,keep:!!o.keep,mass,hitAt:-9,part:null,body,
   push(ix,iy,iz,atp){if(h.dead)return;atp?body.applyImpulseAtPoint(V(ix,iy,iz),vec(atp),true):body.applyImpulse(V(ix,iy,iz),true);h.asleep=false},
   remove(){if(h.dead)return;h.dead=true;for(let i=0;i<body.numColliders();i++)owner.delete(body.collider(i).handle);world.removeRigidBody(body);const i=props.indexOf(h);if(i>=0)props.splice(i,1)}};
  const dress=c=>c.setCollisionGroups(groups(o.ghost?BIKE:PROP,ALL)).setFriction(o.friction??.6).setRestitution(o.bounce??.15).setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(mass*9.81*5);
  let col;
  if(bike){const parts=bikeParts(o.wb||1.1);for(const[px,py,pz,a,b,c]of parts){col=world.createCollider(dress(R.ColliderDesc.cuboid(a,b,c).setTranslation(px,py,pz).setMass(mass/parts.length)),body);owner.set(col.handle,h)}}
  else col=world.createCollider(dress(d.setMass(mass)),body);
  h.part=part(body,col,h,r);h.pos=h.part.pos;h.quat=h.part.quat;props.push(h);return h}

 function kinematic({shape='box',size=[1,1,1]}={}){
  const body=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(0,-50,0)),parts=shape==='bike'?bikeParts(1.1).map(p=>R.ColliderDesc.cuboid(p[3],p[4],p[5]).setTranslation(p[0],p[1],p[2])):shape==='car'?carParts(size).map(p=>R.ColliderDesc.cuboid(p[0],p[1],p[2]).setTranslation(0,p[3],0)):[shapeDesc(shape,size).d];
  for(const d of parts){const c=world.createCollider(d.setCollisionGroups(groups(KIN,PROP|BIKE|0x1f8)).setFriction(.4),body);owner.set(c.handle,{kind:'kinematic'})}
  let fresh=true,dead=false;const t=V();
  const k={body,
   move(x,y,z,quat){if(dead)return;t.x=x;t.y=y;t.z=z;const q=typeof quat==='number'?yawQ(quat):quat;
    // after a jump (first call, a car reused elsewhere) it must not sweep everything on the way
    body.translation(vel_);if(fresh||Math.hypot(x-vel_.x,y-vel_.y,z-vel_.z)>3){body.setTranslation(t,false);if(q)body.setRotation(q,false);fresh=false}
    body.setNextKinematicTranslation(t);if(q)body.setNextKinematicRotation(q)},
   remove(){if(dead)return;dead=true;for(let i=0;i<body.numColliders();i++)owner.delete(body.collider(i).handle);world.removeRigidBody(body);kins.delete(k)}};
  kins.add(k);return k}

 const ray_=new R.Ray(V(),V(0,-1,0));
 // ---------- ragdoll ----------
 // limits of the joints, radians, in the frame of the upper part: x = bending (positive: the far end goes forward), y = twist, z = sideways
 const LIMITS={spine:[[-.6,.3],[-.35,.35],[-.25,.25]],neck:[[-.55,.45],[-.5,.5],[-.35,.35]],
  shoulderL:[[-.8,2.4],[-.7,.7],[-1.6,.25]],shoulderR:[[-.8,2.4],[-.7,.7],[-.25,1.6]],
  hipL:[[-.35,1.7],[-.35,.35],[-.6,.2]],hipR:[[-.35,1.7],[-.35,.35],[-.2,.6]],
  elbow:[.02,2.3],knee:[-2.3,-.02]};
 let slots=0;
 function ragdoll(kind='hero',joints={},velocity=[0,0,0],{spin=null,ghost=0,limp=false}={}){
  if(dolls.length>=MAX_DOLLS){const old=dolls.find(d=>d.asleep&&d.kind!=='hero')||(kind==='hero'?dolls.find(d=>d.kind!=='hero')||dolls[0]:null);if(!old)return null;old.remove()}
  let slot=0;while(slots&(1<<slot))slot++;slots|=1<<slot;
  const J={};for(const n of JOINTS)if(joints[n])J[n]=vec(joints[n]);
  J.pelvis??=mid(J.hipL,J.hipR);J.neck??=mid(J.shoulderL,J.shoulderR);
  const right=norm(sub(J.shoulderR,J.shoulderL),V(1,0,0)),up=norm(sub(J.neck,J.pelvis));
  J.hipL??=add(J.pelvis,mul(right,-.1));J.hipR??=add(J.pelvis,mul(right,.1));
  J.head??=add(J.neck,mul(up,.16));
  for(const[m,a,b]of[['elbowL','shoulderL','handL'],['elbowR','shoulderR','handR'],['kneeL','hipL','footL'],['kneeR','hipR','footR']])J[m]??=mid(J[a],J[b]);
  // lift the pose out of the ground
  let lift=0;for(const n in J)lift=Math.max(lift,ground(J[n].x,J[n].z)+(n==='head'?.13:.07)-J[n].y);
  if(lift)for(const n in J)J[n].y+=lift;
  ensure(J.pelvis.x,J.pelvis.z,3);
  const v=vec(velocity),w=spin?vec(spin):V(),mask=ALL&~(8<<slot),g=groups(8<<slot,ghost?mask&~BIKE:mask),bodies={},list=[],joints_=[];
  const d={kind,ghost,mask,slot,points:{},world:{},asleep:false,dead:false,age:0,speed:len(v),rest:0,hitAt:-9,bodies,parts:list,joints:joints_,mass:70};
  for(const n of JOINTS){d.points[n]=[J[n].x,J[n].y,J[n].z];d.world[n]=[J[n].x,J[n].y+gy(J[n].x,J[n].z),J[n].z]}
  function seg(name,a,b,F,radius,mass){// capsule from a to b, its axis along the local Y
   const c=mid(a,b),L=len(sub(b,a)),r=sub(c,J.pelvis),lv=add(v,cross(w,r));
   const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(c.x,c.y,c.z).setRotation(F.q).setLinvel(lv.x,lv.y,lv.z).setAngvel(w)
    .setLinearDamping(.05).setAngularDamping(1).setCcdEnabled(true).setAdditionalSolverIterations(12).setCanSleep(true));
   const col=world.createCollider(R.ColliderDesc.capsule(Math.max(.01,L/2-radius*.8),radius).setMass(mass).setCollisionGroups(g).setFriction(.75).setRestitution(.05)
    .setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(700),body);
   const p=part(body,col,d,radius);p.F=F;p.c=c;p.name=name;bodies[name]=p;list.push(p);return p}
  const local=(p,pt)=>{const r=sub(pt,p.c);return V(dot(r,p.F.X),dot(r,p.F.Y),dot(r,p.F.Z))};
  const chestR=right,hipsR=norm(sub(J.hipR,J.hipL),right),spineAt=add(J.pelvis,mul(sub(J.neck,J.pelvis),.36));
  const pelvis=seg('pelvis',add(J.pelvis,mul(up,-.07)),spineAt,frame(up,hipsR),.13,12.4),chest=seg('chest',spineAt,J.neck,frame(up,chestR),.145,21),
   head=seg('head',J.neck,add(J.head,mul(norm(sub(J.head,J.neck)),.08)),frame(sub(J.head,J.neck),chestR),.11,5);
  // the engine holds limits well around the reference pose and badly far from it, so a shoulder or a hip is referred to the middle of its range
  function ball(a,b,pt,lim0){const mx=(lim0[0][0]+lim0[0][1])/2,mz=(lim0[2][0]+lim0[2][1])/2,sx=Math.sin(mx/2),cx=Math.cos(mx/2),sz=Math.sin(mz/2),cz=Math.cos(mz/2),ref={x:cz*sx,y:sz*sx,z:sz*cx,w:cz*cx},
    lim=[[lim0[0][0]-mx,lim0[0][1]-mx],lim0[1],[lim0[2][0]-mz,lim0[2][1]-mz]];
   const j=world.createImpulseJoint(R.JointData.spherical(local(a,pt),local(b,pt)),a.body,b.body,true);j.setContactsEnabled(false);j.setLocalFrame1(local(a,pt),ref);
   const AX=[R.JointAxis.AngX,R.JointAxis.AngY,R.JointAxis.AngZ];
   for(let k=0;k<3;k++){j.rawSet.jointSetLimits(j.handle,AX[k],lim[k][0],lim[k][1]);j.rawSet.jointConfigureMotorModel(j.handle,AX[k],R.MotorModel.AccelerationBased);j.rawSet.jointConfigureMotorVelocity(j.handle,AX[k],0,4)}
   const rec={a,b,j,lim,ref,type:'ball'};joints_.push(rec);return rec}
  function hinge(a,b,pt,lim){const j=world.createImpulseJoint(R.JointData.revolute(local(a,pt),local(b,pt),V(1,0,0)),a.body,b.body,true);j.setContactsEnabled(false);
   j.setLimits(lim[0],lim[1]);j.configureMotorModel(R.MotorModel.AccelerationBased);j.configureMotorVelocity(0,3);const rec={a,b,j,lim,type:'hinge'};joints_.push(rec);return rec}
  const M={spine:ball(pelvis,chest,spineAt,LIMITS.spine),neck:ball(chest,head,J.neck,LIMITS.neck)};
  for(const[side,sh,el,ha,hip,kn,ft]of[['L','shoulderL','elbowL','handL','hipL','kneeL','footL'],['R','shoulderR','elbowR','handR','hipR','kneeR','footR']]){
   for(const[top,m,end,parent,joint,dir,rad,m1,m2,n1,n2]of[[sh,el,ha,chest,'shoulder'+side,1,.052,2,1.6,'uarm','farm'],[hip,kn,ft,pelvis,'hip'+side,-1,.075,7.8,4.4,'thigh','shin']]){
    // the hinge axis comes from how the limb is bent now; a limb bent the wrong way is taken as straight
    const d1=norm(sub(J[m],J[top])),d2=norm(sub(J[end],J[m])),n=mul(cross(d1,d2),dir),ref=parent.F.X;
    const axis=len(n)>.2&&dot(n,ref)>0?norm(n):ref;
    const u=seg(n1+side,J[top],J[m],frame(mul(d1,-1),axis),rad,m1),F2=frame(mul(len(n)>.2&&dot(n,ref)<=0?d1:d2,-1),u.F.X),
     end2=len(n)>.2&&dot(n,ref)<=0?add(J[m],mul(d1,len(sub(J[end],J[m])))):J[end],l=seg(n2+side,J[m],end2,F2,rad*.82,m2);
    M[n1+side]=ball(parent,u,J[top],LIMITS[joint]);M[n2+side]=hinge(u,l,J[m],LIMITS[dir>0?'elbow':'knee'])}}
  // where the named points sit on the bodies
  const at_={};const mark=(n,p,pt)=>at_[n]=[p,local(p,pt)];
  mark('head',head,J.head);mark('neck',chest,J.neck);mark('pelvis',pelvis,J.pelvis);
  for(const s of'LR'){mark('shoulder'+s,chest,J['shoulder'+s]);mark('elbow'+s,bodies['uarm'+s],J['elbow'+s]);mark('hand'+s,bodies['farm'+s],J['hand'+s]);
   mark('hip'+s,pelvis,J['hip'+s]);mark('knee'+s,bodies['thigh'+s],J['knee'+s]);mark('foot'+s,bodies['shin'+s],J['foot'+s])}
  const tmp=V(),ends=[];
  for(const s of'LR')for(const[m,end,u,l,lim]of[['elbow'+s,'hand'+s,'uarm'+s,'farm'+s,LIMITS.elbow],['knee'+s,'foot'+s,'thigh'+s,'shin'+s,LIMITS.knee]]){
   const a=at_[m][1],b=at_[end][1],lp=local(bodies[l],J[m]);ends.push({m,end,u:bodies[u],l:bodies[l],lim,v:V(b.x-lp.x,b.y-lp.y,b.z-lp.z)})}
  // in the instant of a hard blow the solver lets a joint give: what is drawn never bends a knee or an elbow the wrong way
  function unbend(){for(const e of ends){const p=e.u.quat,q=e.l.quat,x=p.w*q.x-p.x*q.w-p.y*q.z+p.z*q.y,w=p.w*q.w+p.x*q.x+p.y*q.y+p.z*q.z,k=w<0?-1:1,a=2*Math.atan2(x*k,w*k),c=clamp(a,e.lim[0]-.03,e.lim[1]+.03);
    const cs=Math.cos(c),sn=Math.sin(c),v=e.v;rotate(p,v.x,v.y*cs-v.z*sn,v.y*sn+v.z*cs,tmp);const j=d.points[e.m],o=d.points[e.end],X=j[0]+tmp.x,Z=j[2]+tmp.z;let Y=j[1]+tmp.y;
    // the floor holds the hand or foot up: the joint goes up with it, or the limb would fold the wrong way
    const under=ground(X,Z)+.02-Y;if(under>0){Y+=under;j[1]+=under;d.world[e.m][1]+=under}
    o[0]=X;o[1]=Y;o[2]=Z;const g=d.world[e.end];g[0]=X;g[1]=Y+gy(X,Z);g[2]=Z}}
  d.read=()=>{for(const n of JOINTS){const[p,l]=at_[n];rotate(p.quat,l.x,l.y,l.z,tmp);const o=d.points[n],x=tmp.x+p.pos.x,z=tmp.z+p.pos.z,y=Math.max(ground(x,z)+.02,tmp.y+p.pos.y);o[0]=x;o[1]=y;o[2]=z;const k=d.world[n];k[0]=x;k[1]=y+gy(x,z);k[2]=z}unbend()};
  d.push=(ix,iy,iz,where='neck')=>{if(d.dead)return;d.kinAt=clock;const pt=typeof where==='string'?vec(d.points[where]||d.points.neck):vec(where);let best=chest,bd=1e9;for(const p of list){const k=Math.hypot(p.p1.x-pt.x,p.p1.y-pt.y,p.p1.z-pt.z);if(k<bd){bd=k;best=p}}best.body.applyImpulseAtPoint(V(ix,iy,iz),pt,true);d.asleep=false;d.rest=0};
  d.remove=()=>{if(d.dead)return;d.dead=true;slots&=~(1<<slot);for(const p of list){owner.delete(p.col.handle);world.removeRigidBody(p.body)}const i=dolls.indexOf(d);if(i>=0)dolls.splice(i,1)};
  // ---- the muscles: every joint is a motor that pulls towards what brace.js wants, as strongly as it says
  const AXS=[R.JointAxis.AngX,R.JointAxis.AngY,R.JointAxis.AngZ],E=[0,0,0,1];
  function pull(m,q,k,w,z=1){const r=m.ref;let x=r.w*q[0]-r.x*q[3]-r.y*q[2]+r.z*q[1],y=r.w*q[1]+r.x*q[2]-r.y*q[3]-r.z*q[0],Z=r.w*q[2]-r.x*q[1]+r.y*q[0]-r.z*q[3];const W=r.w*q[3]+r.x*q[0]+r.y*q[1]+r.z*q[2],s=W<0?-2:2;
   const st=w*w*k,da=4+(2*z*w-4)*Math.sqrt(k),rs=m.j.rawSet,h=m.j.handle;for(let i=0;i<3;i++){const a=s*Math.asin(clamp(i===0?x:i===1?y:Z,-1,1));rs.jointConfigureMotorPosition(h,AXS[i],clamp(a,m.lim[i][0],m.lim[i][1]),st,da)}}
  function bendTo(m,a,k,w){m.j.configureMotorPosition(clamp(a,m.lim[0],m.lim[1]),w*w*k,3+(2*w-3)*Math.sqrt(k))}
  // no joint is stronger than a man's (N·m): without this a leg caught under him throws him metres into the air
  const MUSCLE={spine:220,neck:45,uarm:75,farm:50,thigh:190,shin:140};for(const n in M){const m=M[n],t=MUSCLE[n.replace(/[LR]$/,'')];for(const a of m.type==='ball'?AXS:[R.JointAxis.AngX])m.j.rawSet.jointSetMotorMaxForce(m.j.handle,a,t)}
  const small=(x,y,z)=>{const a=Math.sin(x/2),b=Math.cos(x/2),c=Math.sin(y/2),e=Math.cos(y/2),f=Math.sin(z/2),g=Math.cos(z/2);E[0]=a*e*g+b*c*f;E[1]=b*c*g-a*e*f;E[2]=b*e*f+a*c*g;E[3]=b*e*g-a*c*f;return E};
  const brain=limp?null:createBrace();d.brain=brain;d.what='limp';let look_=0;
  d.brace=h=>{const T=brain.step(d.points,ground,h);d.what=T.what;
   pull(M.spine,small(-T.bend,T.twist,T.tilt),T.trunk,20);pull(M.neck,small(-T.nod,T.look,0),T.trunk,22);
   pull(M.uarmL,limbQuat(T.uL,T.fL,1,E),T.armL,24);bendTo(M.farmL,fold(T.uL,T.fL),T.armL,26);pull(M.uarmR,limbQuat(T.uR,T.fR,1,E),T.armR,24);bendTo(M.farmR,fold(T.uR,T.fR),T.armR,26);
   pull(M.thighL,limbQuat(T.tL,T.sL,-1,E),T.leg,18);bendTo(M.shinL,-fold(T.tL,T.sL),T.leg,20);pull(M.thighR,limbQuat(T.tR,T.sR,-1,E),T.leg,18);bendTo(M.shinR,-fold(T.tR,T.sR),T.leg,20);
   // something solid within reach of a hand while he goes down slowly enough: he tries to hold on to it
   if(d.age<1.2&&T.speed<7&&T.speed>1&&--look_<0){look_=5;for(let i=0;i<2;i++){const sh=d.points[i?'shoulderR':'shoulderL'],o=d.points[i?'shoulderL':'shoulderR'];ray_.origin.x=sh[0];ray_.origin.y=sh[1];ray_.origin.z=sh[2];const x=sh[0]-o[0],z=sh[2]-o[2],l=Math.hypot(x,z)||1;ray_.dir.x=x/l;ray_.dir.y=-.1;ray_.dir.z=z/l;
     const hit=world.castRay(ray_,.72,true,undefined,groups(ALL,STATIC|KIN));if(hit&&hit.timeOfImpact>.06){const t=hit.timeOfImpact;brain.offer(sh[0]+ray_.dir.x*t,sh[1]+ray_.dir.y*t,sh[2]+ray_.dir.z*t,i?1:-1);break}}}
   const g=brain.gripping;if(g){const hnd=d.points[g>0?'handR':'handL'],dx=brain.grip[0]-hnd[0],dy=brain.grip[1]-hnd[1],dz=brain.grip[2]-hnd[2],l=Math.hypot(dx,dy,dz);if(l<.24){const p=bodies[g>0?'farmR':'farmL'],q=bodies.chest;q.body.linvel(vel_);const f=Math.min(1,30*h);tmp.x=-vel_.x*21*f*.5+dx*60*h;tmp.y=Math.max(0,-vel_.y)*21*f*.5;tmp.z=-vel_.z*21*f*.5+dz*60*h;const n=Math.hypot(tmp.x,tmp.y,tmp.z),most=620*h;if(n>most){tmp.x*=most/n;tmp.y*=most/n;tmp.z*=most/n}q.body.applyImpulse(tmp,true);d.held=(d.held||0)+h}}};
  Object.defineProperty(d,'front',{get(){const a=d.points.shoulderL,b=d.points.shoulderR,n=d.points.neck,p=d.points.pelvis;return(b[2]-a[2])*(n[0]-p[0])-(b[0]-a[0])*(n[2]-p[2])>0}});// back = right × up: its height says which side is up
  d.gather=k=>{if(!brain)return;if(!brain.gathered)for(const p of list)p.body.wakeUp();d.asleep=false;brain.gather(k)};
  d.read();dolls.push(d);return d}

 /** calm a ragdoll down: more drag as time goes by, then put it to sleep before it starts to tremble */
 function settle(d){
  d.age+=H;let v=0,w=0,sleeping=true;const busy=d.brain?.gathered>0;
  // thrown off the bike: he starts inside it, so they meet only a moment later
  if(d.ghost&&d.age>=d.ghost){d.ghost=0;for(const p of d.parts)p.col.setCollisionGroups(groups(8<<d.slot,d.mask))}
  for(const p of d.parts){if(!p.body.isSleeping())sleeping=false;p.body.linvel(vel_);v=Math.max(v,Math.hypot(vel_.x,vel_.y,vel_.z));p.body.angvel(vel_);w=Math.max(w,Math.hypot(vel_.x,vel_.y,vel_.z))}
  d.speed=v;
  if(busy){for(const p of d.parts){p.body.setLinearDamping(1.2);p.body.setAngularDamping(3)}return}
  if(sleeping){d.asleep=true;return}
  if(d.asleep){d.asleep=false;d.rest=0;d.woken=d.age-1.2}// nudged again: it calms quickly
  const t=d.age-(d.woken||0),drag=clamp((t-.9)/1.6,0,1);
  for(const p of d.parts){p.body.setLinearDamping(.05+drag*drag*2.5);p.body.setAngularDamping(1+drag*6)}
  d.rest=v<.3&&w<1.6?d.rest+H:0;
  if(d.rest>.35||t>3.4&&v<1.2||t>3.7&&v<2.5){for(const p of d.parts){p.body.setLinvel(V(),false);p.body.setAngvel(V(),false);p.body.sleep()}d.asleep=true}}

 /** the ground gives back a third at most: a stiff body whose leg is caught under it must not be shot into the air. Cars and shoves may */
 function tame(d){
  let m=0,y=0;for(const p of d.parts){const k=p.body.mass();p.body.linvel(vel_);m+=k;y+=k*vel_.y}y/=m||1;
  const was=d.vy??y,most=Math.max(was,-was*.34,.9);if(y>most&&clock-(d.kinAt??-9)>.2){const cut=y-most;for(const p of d.parts){p.body.linvel(vel_);vel_.y-=cut;p.body.setLinvel(vel_,true)}y=most}d.vy=y}

 // ---------- the step ----------
 function substep(){
  clock+=H;
  for(const d of dolls)for(const p of d.parts)save(p);for(const h of props)save(h.part);
  world.step(events);
  events.drainContactForceEvents(e=>{const a=owner.get(e.collider1()),b=owner.get(e.collider2());
   if(a?.kind==='kinematic'&&b)b.kinAt=clock;else if(b?.kind==='kinematic'&&a)a.kinAt=clock;
   for(const h of[a,b]){if(!h||h.kind==='kinematic'||clock-h.hitAt<.18)continue;const impulse=e.totalForceMagnitude()*H;h.hitAt=clock;
    const p=h.parts?h.parts[1]:h.part,out={x:p.p1.x,y:p.p1.y,z:p.p1.z,impulse,kind:h.parts?'ragdoll':'prop',body:h};for(const cb of listeners)cb(out)}});
  for(const d of dolls)if(!d.asleep&&d.brain)tame(d);
  for(const d of dolls)if(!d.asleep||d.parts.some(p=>!p.body.isSleeping())){for(const p of d.parts){load(p);guard(p)}settle(d)}
  for(let i=props.length-1;i>=0;i--){const h=props[i];h.age+=H;if(h.ttl&&h.age>h.ttl){h.remove();continue}
   const s=h.body.isSleeping();if(!s){load(h.part);guard(h.part);h.body.linvel(h.vel)}else if(!h.asleep){load(h.part);h.vel.x=h.vel.y=h.vel.z=0}h.asleep=s}}
 function step(dt){
  if(!(dt>0))return;acc=Math.min(acc+dt,3*H);stream();for(const d of dolls)if(d.brain&&!d.asleep&&!d.dead)d.brace(dt);
  while(acc>=H-1e-6){substep();acc-=H}
  if(acc<0)acc=0;const t=acc/H;
  for(const d of dolls){for(const p of d.parts)lerp(p,t);d.read()}
  for(const h of props)lerp(h.part,t)}

 function ray(from,dir,max=50){const o=vec(from),u=norm(vec(dir),V(0,-1,0));Object.assign(ray_.origin,o);Object.assign(ray_.dir,u);
  const h=world.castRayAndGetNormal(ray_,max,true);if(!h)return null;const rec=owner.get(h.collider.handle),t=h.timeOfImpact;
  return{toi:t,x:o.x+u.x*t,y:o.y+u.y*t,z:o.z+u.z*t,nx:h.normal.x,ny:h.normal.y,nz:h.normal.z,kind:!rec?'static':rec.kind==='kinematic'?'kinematic':rec.parts?'ragdoll':'prop'}}

 return{step,prop,ragdoll,kinematic,ray,ensure,ground,world,dolls,props,
  focus(x,z){if(!centre.set){ensure(x,z,8)}centre.x=x;centre.z=z;centre.set=true},
  onHit(cb){listeners.add(cb);return()=>listeners.delete(cb)},
  stats:()=>({props:props.length,dolls:dolls.length,kinematic:kins.size,chunks:chunks.size,colliders:world.colliders.len()}),
  clear(){for(const d of[...dolls])d.remove();for(const h of[...props])h.remove()}}}
