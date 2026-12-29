// What speed, height and trouble look like: tyre smoke and dust, sparks, streaks of wind, tyre marks.
// Three draw calls (points, lines, marks), fixed pools, no allocations after the start. Everything is in real world heights (gy added).
import * as THREE from 'three';
const DUST=260,LINES=170,MARKS=700;

/** Tyre marks: a ring of quads, one ribbon per wheel, the oldest quad is written over.
 *  Adapted from Kinema, src/juice/TyreMarkRibbon.ts, https://github.com/2600th/Kinema, MIT, Copyright (c) 2026 Pranshul Chandhok (THIRD_PARTY.md). */
function createMarks(n=MARKS){
 const pos=new Float32Array(n*12),mark=new Float32Array(n*12),idx=new Uint16Array(n*6);for(let q=0;q<n;q++){const v=q*4;idx.set([v,v+2,v+1,v+1,v+2,v+3],q*6)}
 const g=new THREE.BufferGeometry(),P=new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage),M=new THREE.BufferAttribute(mark,3).setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',P);g.setAttribute('mark',M);g.setIndex(new THREE.BufferAttribute(idx,1));
 const trail=()=>({on:false,edge:false,x:0,y:0,z:0,l:new Float32Array(3),r:new Float32Array(3),k:0,last:-1}),T=[trail(),trail()];let cur=0,dirty=false;
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{now:{value:0}},
  vertexShader:'attribute vec3 mark;varying vec3 m;void main(){m=mark;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float now;varying vec3 m;void main(){float a=m.x*(1.-smoothstep(10.,24.,now-m.y))*(1.-smoothstep(.55,1.,abs(m.z)));if(a<.01)discard;gl_FragColor=vec4(vec3(.018),a*.72);}'});
 const mesh=new THREE.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=2;
 /** wheel i is at (x,y,z) and leaves a mark of strength k; k 0 ends the ribbon */
 function lay(i,x,y,z,k,half,now){const t=T[i];mat.uniforms.now.value=now;
  if(!k){if(t.on){t.on=false;if(t.last>=0){mark[t.last*12+6]=mark[t.last*12+9]=0;dirty=true}}return}
  if(!t.on){t.on=true;t.edge=false;t.x=x;t.y=y;t.z=z;t.k=0;t.last=-1;return}
  const dx=x-t.x,dz=z-t.z,L=Math.hypot(dx,dz);if(L<.14)return;if(L>3){t.on=false;return}
  const sx=dz/L*half,sz=-dx/L*half;if(!t.edge){t.l[0]=t.x-sx;t.l[1]=t.y;t.l[2]=t.z-sz;t.r[0]=t.x+sx;t.r[1]=t.y;t.r[2]=t.z+sz}
  const q=cur;cur=(cur+1)%n;for(const o of T)if(o.last===q)o.last=-1;const p=q*12;
  pos.set(t.l,p);pos.set(t.r,p+3);t.l[0]=x-sx;t.l[1]=y;t.l[2]=z-sz;t.r[0]=x+sx;t.r[1]=y;t.r[2]=z+sz;pos.set(t.l,p+6);pos.set(t.r,p+9);
  for(let j=0;j<4;j++){mark[p+j*3]=j<2?t.k:k;mark[p+j*3+1]=now;mark[p+j*3+2]=j%2?1:-1}
  t.x=x;t.y=y;t.z=z;t.k=k;t.edge=true;t.last=q;dirty=true}
 return{mesh,lay,flush(){if(dirty){dirty=false;P.needsUpdate=M.needsUpdate=true}}}}

/** r: the renderer (for the height of the picture), floor(x,z) → world height of the ground, spec: SPEC of drive.js */
export function createFx({r,scene,cam,player,bus,floor,spec}){
 const group=new THREE.Group();group.name='fx';scene.add(group);let T=0;
 // ---- puffs: smoke, dust, glow
 const dp=new Float32Array(DUST*3),dc=new Float32Array(DUST*4),ds=new Float32Array(DUST),D=Array.from({length:DUST},()=>({t:0,T:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s0:0,s1:0,a:0,drag:0,g:0}));let dn=0;
 const dg=new THREE.BufferGeometry(),dA=[new THREE.BufferAttribute(dp,3),new THREE.BufferAttribute(dc,4),new THREE.BufferAttribute(ds,1)];dA.forEach((a,i)=>dg.setAttribute(['position','tint','size'][i],a.setUsage(THREE.DynamicDrawUsage)));
 const dm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:400}},
  vertexShader:'attribute vec4 tint;attribute float size;uniform float h;varying vec4 c;void main(){c=tint;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(size*h*projectionMatrix[1][1]/max(.3,-p.z),h*.7);c.a*=smoothstep(.5,1.6,-p.z);}',
  fragmentShader:'varying vec4 c;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q),a=c.a*pow(max(0.,1.-d),1.6);if(a<.004)discard;gl_FragColor=vec4(c.rgb,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const dots=new THREE.Points(dg,dm);dots.frustumCulled=false;dots.renderOrder=3;group.add(dots);
 function puff(x,y,z,vx,vy,vz,s0,s1,life,cr,cg,cb,a,drag=2,g=-.3){const i=dn;dn=(dn+1)%DUST;const p=D[i];p.t=0;p.T=life;p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.s0=s0;p.s1=s1;p.a=a;p.drag=drag;p.g=g;dc[i*4]=cr;dc[i*4+1]=cg;dc[i*4+2]=cb}
 // ---- lines: sparks (they fall), wind (it stands still while he passes), arcs
 const lp=new Float32Array(LINES*6),lc=new Float32Array(LINES*6),L=Array.from({length:LINES},()=>({t:0,T:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,len:0,k:0,r:0,g:0,b:0}));let ln=0;
 const lg=new THREE.BufferGeometry(),lA=[new THREE.BufferAttribute(lp,3).setUsage(THREE.DynamicDrawUsage),new THREE.BufferAttribute(lc,3).setUsage(THREE.DynamicDrawUsage)];lg.setAttribute('position',lA[0]);lg.setAttribute('color',lA[1]);
 const lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));lines.frustumCulled=false;lines.renderOrder=4;group.add(lines);
 /** k: 0 falls like a spark, 1 stands in the air. len: seconds of its own way (spark) or metres (wind) */
 function line(x,y,z,vx,vy,vz,len,life,cr,cg,cb,k=0){const p=L[ln];ln=(ln+1)%LINES;p.t=0;p.T=life;p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.len=len;p.k=k;p.r=cr;p.g=cg;p.b=cb}
 const marks=createMarks();group.add(marks.mesh);
 const R=(a=1)=>(Math.random()-.5)*2*a;

 // ---- what happens
 const COL={road:[.3,.29,.28],paving:[.34,.32,.29],grass:[.27,.21,.13],ditch:[.2,.17,.12],leaves:[.36,.2,.06]};
 const burst=(x,y,z,n,v,s,k=1)=>{if(player.surface==='road'||player.surface==='paving')return;/* a cloud needs earth, sand or leaves */const c=COL[player.surface]||COL.road;for(let i=0;i<n;i++){const a=i/n*6.283+R(.3);puff(x+Math.cos(a)*.15,y+.08,z+Math.sin(a)*.15,Math.cos(a)*v*(.4+Math.random()),.4+Math.random()*v*.35,Math.sin(a)*v*(.4+Math.random()),s*.5,s*(1.6+Math.random()*1.4),.45+Math.random()*.6,c[0]*(.8+Math.random()*.4),c[1]*(.8+Math.random()*.4),c[2]*(.8+Math.random()*.4),.26*k,2.6)}};
 const sparks=(x,y,z,n,vx,vz,v=3)=>{for(let i=0;i<n;i++)line(x,y,z,vx*(.4+Math.random()*.6)+R(v),1+Math.random()*v,vz*(.4+Math.random()*.6)+R(v),.03,.25+Math.random()*.4,2.6,1.35+Math.random()*.5,.4)};
 const at=(x,z,h=0)=>floor(x,z)+h;
 bus.on('drive:land',e=>{if(e.speed>2.6)burst(e.x,at(e.x,e.z),e.z,Math.min(18,4+e.speed*1.6|0),1+e.speed*.28,.4)});
 bus.on('drive:scrape',e=>{if(e.what!=='tree'&&e.what!=='bench')sparks(e.x,at(e.x,e.z,.55+player.air),e.z,7,-Math.sin(player.a)*player.v*.5,-Math.cos(player.a)*player.v*.5,1.8)});
 bus.on('drive:bounce',e=>sparks(e.x,at(e.x,e.z,1),e.z,12,0,0,2.5));
 bus.on('hitCar',e=>{const x=e.x??player.x-Math.sin(player.a)*1.2,z=e.z??player.z-Math.cos(player.a)*1.2;sparks(x,at(x,z,.8),z,Math.min(26,6+e.speed*2|0),-Math.sin(player.a)*player.v*.3,-Math.cos(player.a)*player.v*.3,3)});
 bus.on('crash',e=>{if(e.speed>5&&e.what!=='car')sparks(e.x-Math.sin(player.a)*1.3,at(e.x,e.z,.6),e.z-Math.cos(player.a)*1.3,14,0,0,3)});
 bus.on('thrown',e=>burst(e.x,at(e.x,e.z),e.z,16,2.4,.6));
 bus.on('drive:thud',e=>{if(e.speed>2.5)burst(e.x,at(e.x,e.z),e.z,5,1.2,.35,.7)});
 bus.on('mount',e=>{if(e.quick)burst(e.x,at(e.x,e.z),e.z,12,1.6,.5)});

 // ---- what goes on
 let smokeT=0,windT=0;
 function trail(dt){
  const p=player,ride=p.base==='ride',S=Math.hypot(p.v,p.vl),a=p.a,fx=-Math.sin(a),fz=-Math.cos(a),wb=spec[p.kind]?.wb||1.1,ground=ride&&!(p.air>0),fxx=p.x+fx*wb,fzz=p.z+fz*wb,hard=p.surface==='road'||p.surface==='paving';
  // marks: the back wheel in a slide or on the handbrake, the front one on its nose
  marks.lay(0,p.x,at(p.x,p.z,.012),p.z,ground&&hard&&p.skid>.34&&S>1.5&&p.stoppie<.2?Math.min(1,p.skid):0,.026,T);
  marks.lay(1,fxx,at(fxx,fzz,.012),fzz,ground&&hard&&p.stoppie>.25&&S>1.5?.9:0,.05,T);marks.flush();
  if(!ride)return;const c=COL[p.surface]||COL.road,vx=fx*p.v-Math.cos(a)*p.vl,vz=fz*p.v+Math.sin(a)*p.vl;
  // dirt off the grass, leaves; on asphalt nothing: a bicycle tyre does not smoke
  const rate=ground?(!hard&&p.skid>.3&&S>2?10+p.skid*34:0)+(p.surface==='grass'&&S>5?S*.9:0):0;smokeT+=dt*rate;
  while(smokeT>1){smokeT--;const loose=!hard;puff(p.x+R(.08),at(p.x,p.z,.1),p.z+R(.08),vx*.22+R(.5),.35+Math.random()*(loose?1.6:.7),vz*.22+R(.5),.16,.55+S*.05+Math.random()*.4,.55+Math.random()*.7,c[0]*(1.1+Math.random()*.5),c[1]*(1.1+Math.random()*.5),c[2]*(1.1+Math.random()*.5),loose?.46:.3+p.skid*.24,1.6,loose?1.2:-.35)}
  // wind: from about 40 km/h, denser with speed and the wake of a car. In front of the camera, never through the middle of the picture
  const k=Math.max(0,S-10.5)*.9+0+p.draft*10+(p.air>1?6:0);if(k>0&&S>5){windT+=dt*Math.min(46,k);
   while(windT>1){windT--;const q=Math.random()*6.283,rr=1.7+Math.random()*2.6,al=7+Math.random()*9,sx=Math.cos(q)*rr,sy=Math.abs(Math.sin(q))*rr*.75+.25,ux=vx/S,uz=vz/S,x=p.x+ux*al-uz*sx,z=p.z+uz*al+ux*sx,b=.08+Math.min(.2,S*.006);line(x,at(p.x,p.z,sy)+p.air*.8,z,ux,0,uz,.5+S*.05,.42,b,b,b*1.05,2)}}
  else windT=0}

 function update(dt){
  if(!(dt>0))return;T+=dt;dm.uniforms.h.value=r.domElement.height*.5;trail(dt);
  let any=0;for(let i=0;i<DUST;i++){const p=D[i];if(!p.T)continue;p.t+=dt;if(p.t>=p.T){p.T=0;ds[i]=0;dc[i*4+3]=0;any=1;continue}any=1;const k=p.t/p.T,dr=Math.exp(-p.drag*dt);p.vx*=dr;p.vy=p.vy*dr-p.g*dt;p.vz*=dr;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;dp[i*3]=p.x;dp[i*3+1]=p.y;dp[i*3+2]=p.z;ds[i]=p.s0+(p.s1-p.s0)*Math.sqrt(k);dc[i*4+3]=p.a*(1-k)*(1-k)*Math.min(1,k*12+.2)}
  dots.visible=!!any;if(any)for(const a of dA)a.needsUpdate=true;
  let live=0;for(let i=0;i<LINES;i++){const p=L[i],o=i*6;if(!p.T){continue}p.t+=dt;live=1;if(p.t>=p.T){p.T=0;lp.fill(0,o,o+6);continue}const k=1-p.t/p.T;let ex,ey,ez;
   if(p.k===2){ex=p.x+p.vx*p.len;ey=p.y;ez=p.z+p.vz*p.len}
   else{if(!p.k)p.vy-=11*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(!p.k){const g=at(p.x,p.z,.015);if(p.y<g){p.y=g;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}ex=p.x-p.vx*p.len;ey=p.y-p.vy*p.len;ez=p.z-p.vz*p.len}
   lp[o]=p.x;lp[o+1]=p.y;lp[o+2]=p.z;lp[o+3]=ex;lp[o+4]=ey;lp[o+5]=ez;const f=p.k===2?Math.sin(Math.PI*k):k;for(let j=0;j<2;j++){const h=p.k===2?1:j?.25:1;lc[o+j*3]=p.r*f*h;lc[o+j*3+1]=p.g*f*h;lc[o+j*3+2]=p.b*f*h}}
  lines.visible=!!live;if(live)for(const a of lA)a.needsUpdate=true}
 return{update,group,puff,sparks,burst}}
