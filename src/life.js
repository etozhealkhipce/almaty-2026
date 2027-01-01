import * as THREE from 'three';import {castAs} from './depth.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';import {rng,Geo} from './util.js';import {Lod} from './lod.js';import {createSim,GO,BUS} from './traffic.js';import {createPeople} from './people.js';import {createProps} from './vehicles.js';import {dentCars} from './car-damage.js';import {createFleet,pickLook} from './cars.js';
// paints: what is on the streets there, most of it white, silver, black; old small cars have the colours of their time
const PAL=[0xe4e5e4,0xe4e5e4,0xe4e5e4,0xb9bdc0,0x8b9094,0x6b7074,0x141518,0x141518,0x33383e,0x5d1417,0x1a2f52,0x2c4a42,0x9c9180],OLD=[0xd9d8d0,0xc9b98f,0x6e1a1a,0x3d5a78,0x2f4a35,0x8b9094,0x1c2c55],VAN=[0xe4e5e4,0xe4e5e4,0xe4e5e4,0x2c5a94,0xc9cdd0],EV=[0xe4e5e4,0x33383e,0xc85a1c,0x4a5a68,0x141518],TAXI=[0xe4e5e4,0xe4e5e4,0xe0a50c,0xe0a50c,0xb9bdc0];
const coat=(name,ty,r)=>{const l=name==='vaz'?OLD:name==='tesla'?EV:ty===4?VAN:BUS[ty]?[0xffffff]:PAL;return l[r*l.length|0]};
let clock=0;const signals=[];
/** lamps [red, amber, green, red man, green man] of the heads for one direction */
const lampsOf=(ew,T)=>{const p=T%36,t=ew?p:(p+18)%36;// t=0: green starts
 const g=t<GO,am=t>=GO&&t<GO+2.4,ra=t>=34.4,m=t<GO-3||(t<GO&&T*2%1<.5);return[!g&&!am?1:0,am||ra?1:0,g?1:0,t<GO?0:1,m?1:0]};
/** moving and parked cars, buses, pedestrians and bus stops. o: source, count = moving cars, people = passers-by, detail = the file with the full level of the cars, null = none */
export function createTraffic(W,cars,blocked,at,o={}){at??=(x,z)=>blocked(x,z)?0:1;const G=new THREE.Group(),R=rng(77),M=new THREE.Matrix4(),col=new THREE.Color(),sim=createSim(W,at,o),mv=sim.cars,pk=sim.parked;
 dentCars(THREE,cars.types);const all=[...mv,...pk],fleet=createFleet(cars,all.length,{slope:W.slope,seat:W.seat,gy:W.gy,detail:o.detail});G.add(fleet.group);
 /** another car has taken this place: which model it is, its colour, how dusty. c.kind = the model (src/cars.js) for whoever has to know its size */
 function dress(c){c.seen=c.id;const taxi=c.tp==='taxi'&&c.ty<3;let k=pickLook(cars,c.ty,R());/* a Santa Fe is never a taxi: the first model of the row instead */if(taxi&&cars.kinds[k].name==='santafe')k=pickLook(cars,c.ty,0);const K=cars.kinds[k];c.kind=K;c.look=K.name;fleet.look(c.i,k);
  c.livery=K.info?.livery||(taxi&&R()<.6?1:0);c.dirt=Math.min(15,2+R()*R()*13|0);const h=taxi?TAXI[R()*TAXI.length|0]:coat(K.name,c.ty,R());col.set(h);fleet.color(c.i,col);c.paint=h}
 /* signed, wrapped round: a car that packs nothing stands level */
 const q=(v,n)=>{const h=(n-1)>>1;return(Math.max(-h,Math.min(h,Math.round(v)))+n)%n};
 const set=c=>{if(c.seen!==c.id)dress(c);const own=c.P&&!c.ctl&&c.sig||0,on=(c.haz?clock:own?c.sigT:.5)*1.5%1<.5,left=on&&(c.haz||own<0),right=on&&(c.haz||own>0);c.turn=(left?1:0)+(right?2:0);M.makeRotationY(Math.atan2(-c.ux,-c.uz)).setPosition(c.x,c.y||0,c.z);fleet.set(c.i,M);fleet.extra(c.i,(c.wheel||0)+8*q(c.st/.01,121),(c.fade??1)+2*(c.dmgSlot||0),c.plate+(c.brake?128:0)+(c.P||c.ctl?256:0)+512*(q(c.pit/.0025,64)+64*q(c.rol/.0025,64)),c.livery+(left?8:0)+16*c.dirt+(right?256:0))};
 all.forEach((c,i)=>{c.i=i;c.plate=R()*128|0;c.seen=-1});for(const c of pk){c.wheel=R()*6;c.r=2.1;set(c)}
 const people=createPeople(W,at,sim,{solids:pk,count:o.people});G.add(people.group);
 const props=createProps(),sg=[];for(const p of sim.extra)for(let k=0;k<4;k++){const a=-.088+k*Math.PI/2+Math.PI/4;for(let d=5;d<22;d+=.7){const x=p[0]+Math.cos(a)*d,z=p[1]+Math.sin(a)*d,s=at(x,z);if(s!==1&&s!==4){sg.push([x,z,-.088+k*Math.PI/2]);break}}}
 const lights=sg.length?instanced(props.trafficLight,sg,W.slope,{seat:W.seat,gy:W.gy}):null;if(lights)G.add(lights.group);
 const stops=instanced(props.busStop,(W.busStops||[]).map(b=>[b[0],b[1],Math.atan2(-b[3],b[2])]),W.slope,{far:260,seat:W.seat,gy:W.gy});
 stops.k=W.busStops?.map(b=>b[4]);G.add(stops.group);
 return{group:G,sim,people,cars,fleet,moving:mv,parked:pk,phase:sim.phase,update(dt,me){sim.update(dt,me,people.list);people.update(dt,me);clock=sim.T;for(let i=0;i<mv.length;i++)set(mv[i]);for(const c of sim.rocking)set(c);for(let i=0;i<pk.length;i++){const c=pk[i];if(c.still){c.still=false;set(c)}}for(const s of signals)s.on.value.set(lampsOf(s.ew,clock))},cull(c){fleet.update(c);people.cull(c);stops.update(c);lights?.update(c)}}}
/** static props; a list is split between variants of the prop: street light or park lamp, signal heads by direction */
export function instanced(parts,list,slope,o){
 if(parts.signal){const s=[0,1].map(k=>{signals.push({ew:k===1,on:parts.signal[k][1].material.userData.on});return instanced(Object.assign([...parts.signal[k]]),list.filter(p=>(Math.abs(Math.sin(p[2]))>.7)===(k===1)),slope,{near:40,far:300,ratio:.3,...o})});return pair(s)}
 if(parts.tall&&list.some(p=>p[3]))return pair([instanced([...parts],list.filter(p=>!p[3]),slope,o),instanced(parts.tall,list.filter(p=>p[3]),slope,{near:45,far:420,ratio:.4,radius:8,...o})]);
 const l=new Lod(parts,list.length,{near:22,far:230,ratio:.12,radius:3,slope,...o}),M=new THREE.Matrix4();list.forEach((p,i)=>{M.makeRotationY(p[2]||0).setPosition(p[0],.13,p[1]);l.set(i,M)});return l}
const pair=a=>{const group=new THREE.Group();group.add(...a.map(l=>l.group));return{group,update:c=>{for(const l of a)l.update(c)}}};
/** is the middle of this piece of fence on one of the lines W.sheets? Those are closed with ribbed sheet on a stone plinth, bars only on top */
const sheeted=(W,ax,az,bx,bz)=>(W.sheets||[]).some(f=>{const x=(ax+bx)/2,z=(az+bz)/2;for(let i=0;i+3<f.length;i+=2){const dx=f[i+2]-f[i],dz=f[i+3]-f[i+1],t=Math.max(0,Math.min(1,((x-f[i])*dx+(z-f[i+1])*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(x-f[i]-dx*t,z-f[i+1]-dz*t)<.2)return true}return false});
function sheetFence(g,ax,az,bx,bz,L){const tx=(bx-ax)/L,tz=(bz-az)/L,nx=-tz,nz=tx,ry=Math.atan2(-tz,tx),mx=(ax+bx)/2,mz=(az+bz)/2,c=[.032,.04,.05],q=Math.max(2,2*Math.round(L/.2)),l=Math.hypot(1,.3);
 g.box(mx,.22,mz,L,.5,.28,ry,[.21,.2,.175]);for(const y of[2.02,2.36])g.box(mx,y,mz,L,.05,.05,ry,c);
 for(let k=0;k<q;k++){const e=k&1?1:-1,P=(j,y)=>{const o=((j&1)?-1:1)*.015,s=L*j/q;return[ax+tx*s+nx*o,y,az+tz*s+nz*o]},a=P(k,.47),b=P(k+1,.47),d=P(k+1,2),h=P(k,2),n=[(nx-e*.3*tx)/l,0,(nz-e*.3*tz)/l];g.quad(a,b,d,h,n,[0,0,1,0,1,1,0,1],c);g.quad(b,a,h,d,n.map(v=>-v),[0,0,1,0,1,1,0,1],c)}
 const n=Math.max(1,Math.round(L/2.5));for(let k=0;k<=n;k++)g.box(ax+(bx-ax)*k/n,1.42,az+(bz-az)*k/n,.09,2,.09,ry,c)}
/** the sign of a bus stop on an old concrete pole: blue, a white field with a bus; it looks along the street, against the traffic */
function busSign(g,x,z,ry){const C=Math.cos(ry),S=Math.sin(ry),B=(o,y,w,sx,sy,sz,c)=>g.box(x+o*C+w*S,y,z-o*S+w*C,sx,sy,sz,ry,c),blue=[.012,.07,.3],white=[.72,.72,.7],ink=[.015,.015,.018];
 for(let k=0;k<4;k++)B(0,1.1+k*2.2,0,.27-k*.03,2.2,.27-k*.03,[.3,.29,.27]);for(const y of[2.95,3.4])B(0,y,0,.31,.05,.31,[.12,.12,.12]);
 B(.17,3.2,.12,.03,.92,.66,blue);B(.19,3.24,.12,.012,.5,.54,white);B(.2,3.27,.12,.012,.2,.42,ink);B(.2,3.15,.12,.012,.06,.44,ink);for(let k=0;k<4;k++)B(.208,3.31,-.03+k*.1,.01,.08,.075,white);for(const w of[-.01,.25])B(.206,3.12,w,.014,.09,.09,ink)}
export function createFences(W){const g=new Geo(),sf=new Geo(),R=[];
 const simple=(ax,az,bx,bz,L,sheet)=>{const ry=Math.atan2(-(bz-az),bx-ax),mx=(ax+bx)/2,mz=(az+bz)/2;if(sheet){sf.box(mx,1.48,mz,L,2.06,.08,ry,[.032,.04,.05]);return}const c=[.06,.09,.075];for(const y of[.35,1.5])sf.box(mx,y,mz,L,.05,.04,ry,c)};
 for(const f of W.fences){for(let i=0;i+3<f.length;i+=2){const ax=f[i],az=f[i+1],bx=f[i+2],bz=f[i+3],L=Math.hypot(bx-ax,bz-az);if(L<.3)continue;const s0=g.i.length,f0=sf.i.length,sheet=sheeted(W,ax,az,bx,bz);
   if(sheet)sheetFence(g,ax,az,bx,bz,L);else{const ry=Math.atan2(-(bz-az),bx-ax),mx=(ax+bx)/2,mz=(az+bz)/2,c=[.06,.09,.075];for(const y of[.35,1.5])g.box(mx,y,mz,L,.05,.04,ry,c);const n=Math.max(1,Math.round(L/2.4));for(let k=0;k<=n;k++)g.box(ax+(bx-ax)*k/n,.95,az+(bz-az)*k/n,.07,1.7,.07,ry,c)}
   simple(ax,az,bx,bz,L,sheet);R.push({s0,s1:g.i.length,f0,f1:sf.i.length,ax,az,bx,bz})}}
 const b0=g.i.length;for(const[x,z,a]of W.busSigns||[])busSign(g,x,z,a);const b1=g.i.length;
 const G=new THREE.Group(),mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.4}),gd=g.build(),gf=sf.build();
 const dAll=Uint32Array.from(gd.index.array),fAll=Uint32Array.from(gf.index.array),di=new Uint32Array(dAll.length),fi=new Uint32Array(fAll.length),dA=new THREE.BufferAttribute(di,1).setUsage(THREE.DynamicDrawUsage),fA=new THREE.BufferAttribute(fi,1).setUsage(THREE.DynamicDrawUsage);
 di.set(dAll);gd.setIndex(dA);gf.setIndex(fA);gf.setDrawRange(0,0);
 const m=new THREE.Mesh(gd,mat),fm=new THREE.Mesh(gf,mat);m.castShadow=true;fm.castShadow=false;G.add(m,fm);
 const near=new Uint8Array(R.length);let lx=1e9,lz=1e9,ready=false;
 const apply=()=>{let nd=0,nf=0;for(let i=0;i<R.length;i++){const r=R[i];if(near[i]){di.set(dAll.subarray(r.s0,r.s1),nd);nd+=r.s1-r.s0}else{fi.set(fAll.subarray(r.f0,r.f1),nf);nf+=r.f1-r.f0}}
  if(b1>b0){di.set(dAll.subarray(b0,b1),nd);nd+=b1-b0}gd.setDrawRange(0,nd);gf.setDrawRange(0,nf);if(nd){dA.clearUpdateRanges();dA.addUpdateRange(0,nd);dA.needsUpdate=true}if(nf){fA.clearUpdateRanges();fA.addUpdateRange(0,nf);fA.needsUpdate=true}};
 const update=eye=>{const ex=eye.x,ez=eye.z;if(ready&&Math.abs(ex-lx)+Math.abs(ez-lz)<1.5)return;lx=ex;lz=ez;let ch=!ready;ready=true;
  for(let i=0;i<R.length;i++){const r=R[i],dx=r.bx-r.ax,dz=r.bz-r.az,L2=dx*dx+dz*dz,t=L2?Math.max(0,Math.min(1,((ex-r.ax)*dx+(ez-r.az)*dz)/L2)):0,px=ex-r.ax-dx*t,pz=ez-r.az-dz*t,n=px*px+pz*pz<=3600?1:0;if(near[i]!==n){near[i]=n;ch=true}}
  if(ch)apply()};
 m.onBeforeRender=(r,s,cam)=>{if(cam.isPerspectiveCamera)update(cam.position)};fm.onBeforeRender=m.onBeforeRender;
 const b=new Geo();for(const f of W.fences)for(let i=0;i+3<f.length;i+=2){const ax=f[i],az=f[i+1],bx=f[i+2],bz=f[i+3],L=Math.hypot(bx-ax,bz-az);if(L<.3)continue;const n=[-(bz-az)/L,0,(bx-ax)/L];const[lo,hi]=sheeted(W,ax,az,bx,bz)?[2.02,2.5]:[.33,1.62];b.quad([ax,lo,az],[bx,lo,bz],[bx,hi,bz],[ax,hi,az],n,[0,0,L,0,L,1,0,1])}
 const bm=new THREE.MeshStandardMaterial({color:0x101813,roughness:.6,side:2,transparent:true,depthWrite:false,forceSinglePass:true/* flat */});bm.onBeforeCompile=s=>{bm.defines={...bm.defines};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=uv;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vB;').replace('#include <map_fragment>','{float x=vB.x/.13,a=fwidth(x);float d=abs(fract(x)-.5);diffuseColor.a*=mix(1.-smoothstep(.09-a*.5,.09+a*.5,d),.18,smoothstep(.3,.9,a));}')};G.add(new THREE.Mesh(b.build(),bm));return G}
// the eternal flame; stones, walls and figures of the memorial are a landmark (src/landmarks/models/park.js)
export function createMemorial(W){const G=new THREE.Group(),[fx,fz]=W.flame;
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.7).translate(0,.75,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;vec4 c=modelViewMatrix*vec4(0,0,0,1);vec4 up=viewMatrix*vec4(0,position.y,0,0);c.xyz+=up.xyz+vec3(position.x,0,0);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float t;varying vec2 u;${'float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'}void main(){vec2 p=u;float w=(n(vec2(p.x*3.,p.y*2.6-t*2.8))-.5)*p.y*.9;float x=abs(p.x-.5+w*.5);float r=.27*(1.-p.y)*smoothstep(0.,.12,p.y)+.02;float a=smoothstep(r,r*.15,x)*smoothstep(1.,.45,p.y+.3*n(p*vec2(5.,4.)-vec2(0,t*4.)));gl_FragColor=vec4(mix(vec3(2.6,.55,.06),vec3(3.2,1.7,.5),a)*a,a);}`}));fl.position.set(fx,.9,fz);G.add(fl);
 return{group:G,update:t=>{fl.material.uniforms.t.value=t}}}
/* ---------- pigeons: body, head and wings are separate instanced parts ---------- */
const tint=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)a.set(f(p.getX(i),p.getY(i),p.getZ(i)),i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g.index?g.toNonIndexed():g};
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
function pigeonParts(){const lathe=(p,n)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n).rotateX(-Math.PI/2); // profile runs along -z (forward)
 const grey=[.30,.315,.35],dark=[.085,.09,.105];
 const body=tint(lathe([[.001,-.125],[.022,-.115],[.04,-.08],[.056,-.03],[.062,.02],[.056,.065],[.038,.098],[.016,.118],[.001,.124]],14).scale(1,.92,1).rotateX(.22),(x,y,z)=>{const n=smooth(-.05,-.1,z);return[.29-.19*n,.305-.14*n,.34-.17*n]});
 const tail=new THREE.CylinderGeometry(.052,.024,.12,8,1,false).scale(1,1,.13).rotateX(Math.PI/2).rotateX(.16).translate(0,-.028,.165);
 const folded=[-1,1].map(s=>{const g=new THREE.SphereGeometry(1,12,8).scale(.013,.036,.115).rotateY(-.1*s).rotateX(.2).translate(.053*s,.004,.045);return tint(g,(x,y,z)=>{const b=(z>.055&&z<.075)||(z>.095&&z<.115)?1:0;return z>.13||b?dark:grey})});
 const legs=[-1,1].flatMap(s=>[tint(new THREE.CylinderGeometry(.0045,.005,.075,5).translate(.024*s,-.085,.012),()=>[.42,.10,.085]),...[-.5,0,.5].map(a=>tint(new THREE.CylinderGeometry(.002,.004,.036,4).rotateX(-Math.PI/2).translate(0,0,-.018).rotateY(a).translate(.024*s,-.119,.012),()=>[.42,.10,.085]))]);
 const flyB=mergeGeometries([body,tint(tail,(x,y,z)=>z>.195?dark:grey)]),groundB=mergeGeometries([body,tint(tail.clone(),(x,y,z)=>z>.195?dark:grey),...folded,...legs]);
 // neck and head; origin at the base of the neck
 const neck=tint(lathe([[.036,-.012],[.034,.02],[.024,.05],[.0215,.066]],10).rotateX(.95),(x,y)=>y>.028?[.075,.15,.12]:[.17,.10,.18]);
 const head=tint(new THREE.SphereGeometry(.026,12,9).scale(.88,.95,1.16).translate(0,.066,-.05),()=>[.17,.185,.215]);
 const beak=tint(new THREE.ConeGeometry(.0065,.026,6).rotateX(-Math.PI/2-.18).translate(0,.06,-.09),()=>[.10,.095,.10]),cere=tint(new THREE.SphereGeometry(.006,6,5).translate(0,.066,-.079),()=>[.72,.70,.68]);
 const eyes=[-1,1].map(s=>tint(new THREE.SphereGeometry(.0052,6,5).translate(.0205*s,.071,-.061),()=>[.75,.20,.04]));
 const hd=mergeGeometries([neck,head,beak,cere,...eyes]);
 // spread wing: pointed outline, two bars, pale base; root at x=0
 const w=new THREE.PlaneGeometry(1,1,10,4).rotateX(-Math.PI/2),p=w.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getZ(i)+.5,le=-.055-.05*Math.sin(Math.min(1,u*1.9)*1.57)+.16*u**3,te=.075-.02*u-.02*u*u+.035*u**6;p.setXYZ(i,u*.33,.012*Math.sin(v*3.14)*(1-u*.7),le+(Math.max(te,le+.004)-le)*v)}w.computeVertexNormals();
 return{groundB,flyB,hd,wing:tint(w,(x,y,z)=>x>.25?dark:(z>.035&&z<.052)?dark:[.33,.345,.38])}}
export function createPigeons(cx,cz,n=74){const R=rng(12),G=new THREE.Group(),P=pigeonParts(),mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7}),wm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,side:THREE.DoubleSide});
 const mk=(g,m,k)=>{const i=new THREE.InstancedMesh(g,m,k);i.castShadow=true;i.receiveShadow=true;i.frustumCulled=false;i.instanceMatrix.setUsage(THREE.DynamicDrawUsage);i.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(k*3).fill(1),3);G.add(i);return castAs(i)};const gb=mk(P.groundB,mat,n),fb=mk(P.flyB,mat,n),hd=mk(P.hd,mat,n),wg=mk(P.wing,wm,n*2);
 const fl=(p,k)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),k).rotateX(-Math.PI/2),farGeo=mergeGeometries([
  tint(fl([[.001,-.12],[.05,-.065],[.062,.02],[.038,.095],[.001,.12]],5).scale(1,.92,1).rotateX(.22),(x,y,z)=>z>.07?[.09,.1,.12]:[.31,.33,.36]),
  tint(new THREE.SphereGeometry(.03,5,3).scale(.9,1.1,1.2).translate(0,.06,-.06),()=>[.17,.19,.22]),
  tint(new THREE.PlaneGeometry(.46,.14).rotateX(-Math.PI/2).translate(0,.035,-.01),()=>[.31,.33,.37])]);
 const fm=new THREE.InstancedMesh(farGeo,wm,n);fm.castShadow=false;fm.receiveShadow=true;fm.frustumCulled=false;fm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);fm.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);fm.count=0;fm.visible=false;G.add(fm);
 const TI=[[1,1,1],[1,1,1],[.8,.8,.82],[.45,.45,.48],[1.3,1.3,1.28],[1.25,1,.82],[2.3,2.25,2.2]];
 const B=Array.from({length:n},(_,i)=>{const a=R()*6.283,r=Math.sqrt(R())*7.5;return{hx:cx+Math.cos(a)*r,hz:cz+Math.sin(a)*r,x:cx+Math.cos(a)*r,y:0,z:cz+Math.sin(a)*r,a:R()*6.283,ta:0,st:'idle',t:R()*3,ph:R()*6,pk:0,v:0,vy:0,roll:0,orb:9+R()*9,hy:7+R()*6,dir:R()<.86?1:-1,fl:0,c:TI[R()*TI.length|0],s:.94+R()*.14}});
 const M=new THREE.Matrix4(),X=new THREE.Matrix4(),L=new THREE.Matrix4(),E=new THREE.Euler(0,0,0,'YXZ'),flip=new THREE.Matrix4().makeScale(-1,1,1),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));let T=0;
 const size=new THREE.Vector3(),put=(m,i,Q,c)=>{const A=m.instanceMatrix.array,C=m.instanceColor.array,e=Q.elements,o=i*16;for(let k=0;k<16;k++)A[o+k]=e[k];C[i*3]=c[0];C[i*3+1]=c[1];C[i*3+2]=c[2]},show=(m,k)=>{m.count=k;m.visible=k>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true};
 const go=b=>{b.st='fly';b.t=6+R()*6;b.vy=2.6+R();b.v=2.5};
 return{group:G,birds:B,update(dt,me,eye){T+=dt;const ex=eye?.position?.x??me.x,ez=eye?.position?.z??me.z;let ng=0,nf=0,nh=0,nw=0,nfar=0;const mv=Math.abs(me.v||0),rad=3+Math.min(4,mv*.7);
  for(const b of B){const dx=b.x-me.x,dz=b.z-me.z,d=Math.hypot(dx,dz);b.t-=dt;
   if(b.st!=='fly'&&b.st!=='land'&&d<rad){if(mv>.6||d<1.3){go(b);b.a=Math.atan2(-dx,-dz)+(R()-.5)}else if(b.st!=='walk'||b.t<.2){b.st='walk';b.ta=Math.atan2(-dx,-dz);b.t=1.2}}
   // one bird that takes off startles its neighbours
   if(b.st==='fly'&&!b.sc){b.sc=1;for(const o of B)if(o.st!=='fly'&&o.st!=='land'&&Math.hypot(o.x-b.x,o.z-b.z)<2.2&&R()<.75){o.st='scare';o.t=.08+R()*.3}}
   if(b.st==='scare'&&b.t<=0){go(b);b.a+=(R()-.5)*1.5}
   if(b.st==='idle'||b.st==='peck'){if(b.t<=0){const q=R();if(q<.45){b.st='peck';b.t=.9+R()*2.2}else if(q<.85){b.st='walk';b.t=.8+R()*2.4;const far=Math.hypot(b.x-cx,b.z-cz)>7.5;b.ta=far?Math.atan2(-(cx-b.x),-(cz-b.z))+(R()-.5):b.a+(R()-.5)*2.6}else{b.st='idle';b.t=.5+R()*2}}}
   if(b.st==='walk'){b.a+=wrap(b.ta-b.a)*(1-Math.exp(-dt*7));const s=.34;b.x-=Math.sin(b.a)*s*dt;b.z-=Math.cos(b.a)*s*dt;b.ph+=dt*s*2*Math.PI/.13;if(b.t<=0){b.st='peck';b.t=.8+R()*2}}
   if(b.st==='fly'||b.st==='land'){const land=b.st==='land';let tx,tz,ty,sp;if(land){tx=b.hx;tz=b.hz;const r=Math.hypot(tx-b.x,tz-b.z);ty=Math.max(0,(r-.6)*.55);sp=Math.min(8,1.1+r*1.1);if(b.y<.05&&r<1){b.st='idle';b.y=0;b.t=.3+R();b.sc=0;b.fl=0;b.roll=0;b.v=0}}
     else{const a=Math.atan2(b.z-cz,b.x-cx)+.6*b.dir;tx=cx+Math.cos(a)*b.orb;tz=cz+Math.sin(a)*b.orb;ty=b.hy;sp=8.5;if(b.t<=0){const q=R()*6.283,r=Math.sqrt(R())*7;b.hx=cx+Math.cos(q)*r;b.hz=cz+Math.sin(q)*r;if(Math.hypot(b.hx-me.x,b.hz-me.z)>8)b.st='land';else b.t=2}}
     if(b.st!=='idle'){const w=Math.max(-3.4,Math.min(3.4,wrap(Math.atan2(-(tx-b.x),-(tz-b.z))-b.a)*(land?4.5:2.6)));b.a+=w*dt;b.roll+=(w*.28-b.roll)*(1-Math.exp(-dt*5));b.v+=(sp-b.v)*(1-Math.exp(-dt*2));b.vy+=(Math.max(-2.6,Math.min(4,(ty-b.y)*(land?2.4:1.1)))-b.vy)*(1-Math.exp(-dt*4));b.x-=Math.sin(b.a)*b.v*dt;b.z-=Math.cos(b.a)*b.v*dt;b.y=Math.max(0,b.y+b.vy*dt);
      const eff=Math.max(.25,Math.min(1,.45+b.vy*.25+(land&&b.y<1.5?.6:0)));b.fl+=dt*(30+20*eff);b.am=eff}}
   const air=b.st==='fly'||b.st==='land';let bob=0,pitch=0;if(air)pitch=Math.max(-.2,Math.min(.75,b.vy*.12+(b.st==='land'&&b.y<1.2?.45:0)));
   if(b.st==='walk'){// the head stays still in space while the body moves on, then jumps forward
    const f=b.ph/6.283%1;bob=f<.65?.017-f/.65*.034:-.017+(f-.65)/.35*.034}
   if(b.st==='peck'){const f=(T*1.55+b.s*40)%1,k=smooth(0,.22,f)*(1-smooth(.5,.8,f));b.pk+=(k-b.pk)*(1-Math.exp(-dt*28))}else b.pk*=Math.exp(-dt*9);
   E.set(pitch-b.pk*.62,b.a,b.roll);M.makeRotationFromEuler(E).scale(size.set(b.s,b.s,b.s)).setPosition(b.x,b.y+.14+.121*b.s,b.z);
   const dist=Math.hypot(b.x-ex,b.z-ez);if(dist>220)continue;if(dist>60){put(fm,nfar++,M,b.c);continue}
   put(air?fb:gb,air?nf++:ng++,M,b.c);const look=b.st==='idle'?Math.sin(T*.9+b.s*90)*.8:0;E.set(air?-.75:-b.pk*1.25,look,0);L.makeRotationFromEuler(E).setPosition(0,.028,-.082-bob);X.multiplyMatrices(M,L);put(hd,nh++,X,b.c);
   if(air){const an=.18+Math.sin(b.fl)*1.02*b.am;for(let s=0;s<2;s++){L.makeRotationZ(an).setPosition(.035,.03,.0);if(s)L.premultiply(flip);X.multiplyMatrices(M,L);put(wg,nw++,X,b.c)}}}
  show(fm,nfar);show(gb,ng);show(fb,nf);show(hd,nh);show(wg,nw)}}}
