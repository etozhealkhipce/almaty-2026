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
//        → {points, world, turns, p, asleep, age, speed, dead, push(x,y,z, at), remove()} or null when 6 are already busy (use the canned fall).
//        turns {bone: {x,y,z,w}} and p [x,y,z] are what hero.js puts on his bones (state.doll); joints.bones = the same turns, flat world, when they are known.
//        points has the names above as [x,y,z] flat; world is the same with gy added, ready for hero.ragdoll(world).
//        push: impulse in N·s, at = a joint name or a point [x,y,z]; the chest if left out.
//        The body is not limp: src/brace.js tells its joints what to do (hands out, chin in, balled up, holding on). limp: true turns that off.
//        gather(goal, roll) pulls it into the pose a get-up begins with; front: true when it lies on its face; what: what it is doing
//   physics.kinematic({shape, size})         for cars ('car', size = its type, origin on the ground) and the bike → {move(x,y,z, quat?), remove()}; quat {x,y,z,w}, or a number = heading
//   physics.ray([x,y,z], [dx,dy,dz], max)    → {toi,x,y,z,nx,ny,nz,kind:'static'|'prop'|'kinematic'|'ragdoll'} or null
//   physics.onHit(cb)                        cb({x,y,z, impulse (N·s), kind:'prop'|'ragdoll', body}) ; returns an unsubscribe function
import R from '@dimforge/rapier3d-simd-compat';
import {deck,level} from './solids.js';import {buildDoll,PARTS,NAMES as DOLL,REST,qmul,rot,slerp as turnBetween} from './doll.js';import {LEN,HW} from './traffic.js';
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

export async function createPhysics({W=null,at=null,gy=()=>0,solids=null,parked=[],relief=()=>0,/** (x, z) → what a body rubs on there against dry asphalt: 1, grass more, wet less */rub=null}={}){
 await(ready??=R.init());
 const world=new R.World(V(0,-9.81,0));world.timestep=H;world.mapNewSoftBodies=()=>{};/* after every step it lists all bodies and colliders again in case a soft body was torn: there are none here, and it cost up to 0.4 MB of garbage a frame */
 const events=new R.EventQueue(true),listeners=new Set(),owner=new Map();// collider handle → record
 const ramps=solids?.ramps||null;
 const flat=(x,z)=>{if(!at)return 0;const s=at(x,z);if(s===4||s===9)return 0;const y=level(s);return y>.1?y+relief(x,z):y},ground=(x,z)=>flat(x,z)+(ramps?ramps.h(x,z):0);
 const fixed=d=>world.createCollider(d.setCollisionGroups(groups(STATIC,ALL)).setFriction(.8));
 // ---------- the ground and the walls ----------
 // the level ground goes along with the rider: the city is far larger than any one slab, and where there is none a body is only held up (guard) and glides on without end
 const SLAB=400,slab=fixed(R.ColliderDesc.cuboid(SLAB,2,SLAB).setTranslation(0,-2,0)),under={x:0,z:0},carry=(x,z)=>{if(Math.abs(x-under.x)<SLAB/2&&Math.abs(z-under.z)<SLAB/2)return;under.x=Math.round(x/100)*100;under.z=Math.round(z/100)*100;slab.setTranslation(V(under.x,-2,under.z))};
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
 const me_={/** recorded poses of falling men for the muscles (src/doll.js), told by the hero when his motion is there */poses:null},props=[],dolls=[],kins=new Set();let clock=0,acc=0;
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
 let slots=0;
 /** the turns of the bones out of the points of a body, when nobody can tell them (tests, or he is not on screen) */
 function bonesOf(J){
  const right=norm(sub(J.shoulderR,J.shoulderL),V(1,0,0)),up=norm(sub(J.neck,J.pelvis)),q={},T=frame(up,norm(sub(J.hipR,J.hipL),right)).q;q.hips=T;q.mid=q.chest=frame(up,right).q;q.head=frame(sub(J.head,J.neck),right).q;
  for(const n of'LR'){const X=n==='L'?-1:1,un={x:0,y:0,z:-X*Math.sin(Math.PI/12),w:Math.cos(Math.PI/12)};for(const[b,a,m,e,arm]of[['arm','shoulder','elbow','hand',1],['fore','elbow','hand','shoulder',1],['thigh','hip','knee','foot',0],['shin','knee','foot','hip',0]]){
    const A=J[a+n],B=J[m+n],d=norm(sub(A,B)),bend=cross(sub(J[(arm?'elbow':'knee')+n],J[(arm?'shoulder':'hip')+n]),sub(J[(arm?'hand':'foot')+n],J[(arm?'elbow':'knee')+n])),axis=mul(bend,arm?1:-1),F=frame(d,len(bend)>.012&&dot(axis,right)>0?norm(axis):right).q;q[b+n]=arm?qmul(F,un):F}q['foot'+n]=q['shin'+n]}
  return q}
 function ragdoll(kind='hero',joints={},velocity=[0,0,0],{spin=null,ghost=0,limp=false}={}){
  if(dolls.length>=MAX_DOLLS){const old=dolls.find(d=>d.asleep&&d.kind!=='hero')||(kind==='hero'?dolls.find(d=>d.kind!=='hero')||dolls[0]:null);if(!old)return null;old.remove()}
  let slot=0;while(slots&(1<<slot))slot++;slots|=1<<slot;
  const J={};for(const n of JOINTS)if(joints[n])J[n]=vec(joints[n]);
  J.pelvis??=mid(J.hipL,J.hipR);J.neck??=mid(J.shoulderL,J.shoulderR);
  const right=norm(sub(J.shoulderR,J.shoulderL),V(1,0,0)),up=norm(sub(J.neck,J.pelvis));
  J.hipL??=add(J.pelvis,mul(right,-.1));J.hipR??=add(J.pelvis,mul(right,.1));
  J.head??=add(J.neck,mul(up,.16));
  for(const[m,a,b]of[['elbowL','shoulderL','handL'],['elbowR','shoulderR','handR'],['kneeL','hipL','footL'],['kneeR','hipR','footR']])J[m]??=mid(J[a],J[b]);
  ensure(J.pelvis.x,J.pelvis.z,3);
  const v=vec(velocity),mask=ALL&~(8<<slot),d={kind,ghost,mask,slot,feel:0,rub:1,points:{},world:{},asleep:false,dead:false,age:0,speed:len(v),rest:0,calm:0,hitAt:-9,mass:80,/** how the bones are turned, world space, on the slope he lies on; p = where the hips are */turns:{},p:[0,0,0]};
  const B=buildDoll({R,world,bones:joints.bones||bonesOf(J),hips:J.pelvis,vel:v,spin:spin?vec(spin):V(),bit:8<<slot,mask:ghost?mask&~BIKE:mask,poses:me_.poses,limp,record:(body,col,r)=>part(body,col,d,r)});
  // lift the pose out of the ground
  let lift=0;for(const n of DOLL){const X=B.X[n];for(const q of PARTS[n].s)for(const e of q.slice(0,-1)){const c=PARTS[n].c,o=rot(B.W[n],V(e.x-c.x,e.y-c.y,e.z-c.z)),x=X.x+o.x,z=X.z+o.z;lift=Math.max(lift,ground(x,z)+q.at(-1)+.005-X.y-o.y)}}if(lift)B.place(lift);
  B.build();for(const c of B.list.cols)owner.set(c.handle,d);Object.assign(d,{parts:B.list,bodies:B.by,cols:B.list.cols,joints:B.joints,brain:limp?null:B,doll:B});
  for(const n of JOINTS){d.points[n]=[0,0,0];d.world[n]=[0,0,0]}for(const n in REST)d.turns[n]={x:0,y:0,z:0,w:1};
  // where the named points sit on the solids
  const marks=[['head','head','head'],['neck','chest','neck'],['pelvis','hips','hips'],...['L','R'].flatMap(n=>[['shoulder'+n,'chest','arm'+n],['elbow'+n,'fore'+n,'fore'+n],['hand'+n,'fore'+n,'hand'+n],['hip'+n,'hips','thigh'+n],['knee'+n,'shin'+n,'shin'+n],['foot'+n,'foot'+n,'foot'+n]])].map(([n,p,b])=>{const c=PARTS[p].c,r=REST[b];return[n,B.by[p],r[0]-c.x,r[1]-c.y,r[2]-c.z]}),tmp=V(),lie={x:0,y:0,z:0,w:1},T=d.turns;
  d.read=()=>{for(const[n,p,x0,y0,z0]of marks){rotate(p.quat,x0,y0,z0,tmp);const o=d.points[n],x=tmp.x+p.pos.x,z=tmp.z+p.pos.z,y=tmp.y+p.pos.y;o[0]=x;o[1]=y;o[2]=z;const k=d.world[n];k[0]=x;k[1]=y+gy(x,z);k[2]=z}
   // the engine's world is level, the street is not: near the ground he is turned with it
   const h=d.points.pelvis,x=h[0],z=h[2],e=.45,k=clamp(1.3-(h[1]-ground(x,z)),0,1),sx=(gy(x+e,z)-gy(x-e,z))/(2*e)*k,sz=(gy(x,z+e)-gy(x,z-e))/(2*e)*k;lie.x=-sz/2;lie.y=0;lie.z=sx/2;lie.w=1;const l=1/Math.hypot(lie.x,lie.z,1);lie.x*=l;lie.z*=l;lie.w=l;d.p[0]=x;d.p[1]=h[1]+gy(x,z);d.p[2]=z;
   for(const n of DOLL)qmul(lie,B.by[n].quat,T[PARTS[n].bone]);turnBetween(T.hips,T.mid,.5,T.spine);turnBetween(T.chest,T.head,.45,T.neck);for(const n of'LR'){Object.assign(T['hand'+n],T['fore'+n]);Object.assign(T['toe'+n],T['foot'+n])}};
  d.push=(ix,iy,iz,where='neck')=>{if(d.dead)return;d.kinAt=clock;const pt=typeof where==='string'?vec(d.points[where]||d.points.neck):vec(where);let best=B.by.chest,bd=1e9;for(const p of B.list){const k=Math.hypot(p.p1.x-pt.x,p.p1.y-pt.y,p.p1.z-pt.z);if(k<bd){bd=k;best=p}}best.body.applyImpulseAtPoint(V(ix,iy,iz),pt,true);d.asleep=false;d.rest=d.calm=0};
  d.remove=()=>{if(d.dead)return;d.dead=true;slots&=~(1<<slot);for(const c of B.list.cols)owner.delete(c.handle);for(const p of B.list)world.removeRigidBody(p.body);const i=dolls.indexOf(d);if(i>=0)dolls.splice(i,1)};
  d.what='limp';d.brace=h=>{d.what=B.think(d.points,ground,h)};
  Object.defineProperty(d,'front',{get(){const a=d.points.shoulderL,b=d.points.shoulderR,n=d.points.neck,p=d.points.pelvis;return(b[2]-a[2])*(n[0]-p[0])-(b[0]-a[0])*(n[2]-p[2])>0}});// back = right × up: its height says which side is up
  /** he brings himself into this pose, {solid: turn against the one it hangs on}, before he gets up; roll: how fast the trunk is helped round its own length, rad/s */
  d.gather=(goal,roll=0)=>{if(!d.brain)return;if(!B.goal){d.ghost=0;for(const c of d.cols)c.setCollisionGroups((c.collisionGroups()&~BIKE)>>>0)}/* he draws his legs out of the frame */for(const p of B.list)if(p.body.isSleeping()){p.body.wakeUp();p.body.setLinvel(V(0,.02,0),true)}d.asleep=false;B.goal=goal;B.far=Math.abs(roll)/3.4;d.roll=roll};
  d.read();dolls.push(d);return d}

 /** a body that has all but stopped is held a little more with every moment and put to sleep before it could tremble. In the air and while it slides nothing brakes it but the ground */
 function settle(d){
  d.age+=H;let v=0,w=0,sleeping=true;const busy=!!d.doll.goal;
  // thrown off the bike: he starts inside it, so they meet only a moment later
  if(d.ghost&&d.age>=d.ghost){d.ghost=0;for(const c of d.cols){const g=c.collisionGroups();c.setCollisionGroups((g|BIKE)>>>0)}}
  for(const p of d.parts){if(!p.body.isSleeping())sleeping=false;p.body.linvel(vel_);v=Math.max(v,Math.hypot(vel_.x,vel_.y,vel_.z));p.body.angvel(vel_);w=Math.max(w,Math.hypot(vel_.x,vel_.y,vel_.z))}
  d.speed=v;
  if(busy){const a=d.points.neck,b=d.points.pelvis,l=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])||1;for(const p of d.parts){p.body.setLinearDamping(1);p.body.setAngularDamping(3)}
   if(d.roll)for(const n of['hips','belly','chest']){const q=d.bodies[n].body,k=1-Math.exp(-9*H);q.angvel(vel_);const s=d.roll-(vel_.x*(a[0]-b[0])+vel_.y*(a[1]-b[1])+vel_.z*(a[2]-b[2]))/l;q.setAngvel(V(vel_.x+(a[0]-b[0])/l*s*k,vel_.y+(a[1]-b[1])/l*s*k,vel_.z+(a[2]-b[2])/l*s*k),true)}return}
  if(sleeping){d.asleep=true;return}
  if(d.asleep){d.asleep=false;d.rest=d.calm=0}
  if(rub&&--d.feel<0){d.feel=12;const k=clamp(rub(d.points.pelvis[0],d.points.pelvis[2])||1,.35,1.6);if(Math.abs(k-d.rub)>.02){d.rub=k;for(const c of d.cols)c.setFriction(Math.max(.03,(c.dry??=c.friction())*k+.8*(k-1)))}}/* the engine takes the middle of both, the ground has .8 */
  const low=d.points.pelvis[1]-ground(d.points.pelvis[0],d.points.pelvis[2])<.6;d.calm=clamp(d.calm+(v<1.1&&(low||d.age>2.5)?H/.45:-H/.2),0,1);const c=d.calm*d.calm;
  for(const p of d.parts){p.body.setLinearDamping(.02+3*c);p.body.setAngularDamping(.6+(d.doll.high?0:2.5)*c)}
  d.held=d.doll.high&&low&&v<1.1?(d.held||0)+H:0;/* a limb still up: no sleep yet, unless something holds it there */d.rest=v<.16&&w<.5&&(!d.doll.high||d.held>1.6)?d.rest+H:0;
  if(d.rest>.15||d.age>6&&v<.8){for(const p of d.parts){p.body.setLinvel(V(),false);p.body.setAngvel(V(),false);p.body.sleep()}d.asleep=true}}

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
   for(const h of[a,b]){if(h?.doll)h.doll.hurt=Math.min(1,h.doll.hurt+e.totalForceMagnitude()*H/420);if(!h||h.kind==='kinematic'||clock-h.hitAt<.18)continue;const impulse=e.totalForceMagnitude()*H;h.hitAt=clock;
    const p=h.parts?h.bodies.chest:h.part,out={x:p.p1.x,y:p.p1.y,z:p.p1.z,impulse,kind:h.parts?'ragdoll':'prop',body:h};for(const cb of listeners)cb(out)}});
  for(const d of dolls)if(!d.asleep&&d.brain)tame(d);
  for(const d of dolls)if(!d.asleep||d.parts.some(p=>!p.body.isSleeping())){let up=0;for(const p of d.parts){load(p);const g=ground(p.p1.x,p.p1.z);if(p.p1.y<g-.03)up=Math.max(up,g+p.r-p.p1.y);p.body.linvel(vel_);const hs=Math.hypot(vel_.x,vel_.z);if(vel_.y>8.5||hs>30){vel_.y=Math.min(vel_.y,8.5);if(hs>30){vel_.x*=30/hs;vel_.z*=30/hs}p.body.setLinvel(vel_,true)}}
   if(up)for(const p of d.parts){p.p1.y+=up;p.body.setTranslation(p.p1,true)}/* out of the ground as a whole */settle(d)}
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

 return Object.assign(me_,{step,prop,ragdoll,kinematic,ray,ensure,ground,world,dolls,props,
  focus(x,z){if(!centre.set){ensure(x,z,8)}centre.x=x;centre.z=z;centre.set=true;carry(x,z)},
  onHit(cb){listeners.add(cb);return()=>listeners.delete(cb)},
  stats:()=>({props:props.length,dolls:dolls.length,kinematic:kins.size,chunks:chunks.size,colliders:world.colliders.len()}),
  clear(){for(const d of[...dolls])d.remove();for(const h of[...props])h.remove()}})}
