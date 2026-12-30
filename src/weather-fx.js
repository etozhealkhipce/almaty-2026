// What the weather looks like: rain and snow round the lens, splashes, spray, drops on the glass, lamps and headlights at night with their streaks on the wet road,
// a bolt, water in the ditches, umbrellas. At most 10 draw calls, and only in bad weather or at night; fixed pools, no allocations per frame. Real world heights (gy added).
// Wet ground, puddles, snow, ice and lamp light are not here: they are in every material through light.js. This module fills its uniforms (wx) and its map (wxMap).
import * as THREE from 'three';import {wx,wxMap,wxTex,MAP,WX_PARS,setLight,setSeason,AIR} from './light.js';import {LEN,HW} from './traffic.js';import {createPlace} from './place.js';import {moves} from './still.js';import {centreLights,WIN} from './city/shoplight.js';
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const DROPS=3400,SPLASH=420,SPRAY=240,FLARE=460,DECAL=460,LAMPS=220,BROLLY=36,SIZE=384;
const COMMON=WX_PARS+'uniform float uT;uniform vec3 uCol;',OUT='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
/** adds light and leaves alpha alone: there the wet ground has written how well it mirrors (light.js, grade.js) */
const ADD={blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor};
const quad=(n,attrs)=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);for(const[k,s,a]of attrs)g.setAttribute(k,a||new THREE.InstancedBufferAttribute(new Float32Array(n*s),s).setUsage(THREE.DynamicDrawUsage));g.instanceCount=n;return g};

/** lamps(x0,z0,x1,z1,put): calls put(x,z,angle,tall) for the street lamps in the box; the default takes the list of the centre */
export function createWeatherFx(ctx,weather,{lamps=null}={}){
 const{scene,world,cam,W}=ctx,S=weather.state,G=new THREE.Group();G.name='weather';scene.add(G);let q=12345;const R=()=>(q=q*16807%2147483647)/2147483647;
 lamps??=(x0,z0,x1,z1,put)=>{for(const l of W?.lamps||[])if(l[0]>x0&&l[0]<x1&&l[1]>z0&&l[1]<z1)put(l[0],l[1],l[2]||0,!!l[3])};
 const rand=n=>{const a=new Float32Array(n*4);for(let i=0;i<a.length;i++)a[i]=R();return new THREE.InstancedBufferAttribute(a,4)};
 const uT={value:0},uCol={value:new THREE.Color()},base={uWx:{value:wx},tWx:{value:wxTex},uT,uCol};let T=0,cost=0;
 const add=(geo,order,uniforms,vs,fs,o={})=>{const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...base,...uniforms},vertexShader:COMMON+vs,fragmentShader:COMMON+fs,...o}));m.frustumCulled=false;m.renderOrder=order;m.visible=false;m.matrixAutoUpdate=false;G.add(m);return m};
 // ---------------------------------------------------------------- rain and snow: a box of drops that stand in the world, the shader wraps them round the eye
 const uR={uO:{value:new THREE.Vector3()},uV:{value:new THREE.Vector3(0,-9,0)},uC:{value:new THREE.Vector3()},uF:{value:new THREE.Vector3()},uSnow:{value:0},uPx:{value:.002},uA:{value:.4}};
 const rain=add(quad(DROPS,[['aR',4,rand(DROPS)]]),20,uR,`attribute vec4 aR;uniform vec3 uO,uV,uC,uF;uniform float uSnow,uPx,uA;varying vec2 vU;varying vec4 vC;
 void main(){const vec3 B=vec3(26.,15.,26.);float k=.85+.3*aR.w;vec3 c=cameraPosition+uF*7.,p=mod(aR.xyz*B+uO*k-c,B)-B*.5+c;if(uSnow>.5)p+=vec3(sin(uT*1.1+aR.x*40.),0.,cos(uT*.9+aR.y*50.))*.35;
 vec3 v=uV*k-uC,e=p-cameraPosition;float d=length(e),w,L;vec3 dir,side;
 if(uSnow>.5){dir=normalize(v*.12+vec3(0.,-1.,0.));w=max((.014+.018*aR.w)*(uSnow>1.5?.55:1.),d*uPx*(uSnow>1.5?.7:1.1));L=w+min(length(uC)*.006,.12);dir=normalize(mix(vec3(0.,-1.,0.),normalize(v),min(1.,length(uC)*.12)));}else{L=clamp(length(v)*.024,.14,.85);dir=normalize(v);w=max(.0042+.003*aR.w,d*uPx*.62);}
 side=normalize(cross(dir,e));vec3 q=p+side*position.x*w*2.+dir*(position.y-.5)*L;vU=vec2(position.x*2.,position.y*2.-1.);
 // the lamps and his own light pick the drops out of the dark
 float la=textureLod(tWx,(p.xz-uWx[3].xy)*uWx[3].z,0.).g*uWx[3].w*uWx[1].y;vec3 l=uCol+uWx[6].rgb*la*.5;if(uWx[4].w>.002){vec3 h=p-uWx[4].xyz;float r=length(h);l+=vec3(1.,.93,.8)*uWx[4].w*.4*smoothstep(.82,.97,dot(h/r,uWx[5].xyz))*smoothstep(16.,2.,r);}
 if(uSnow>1.5)l*=mix(vec3(.35,.24,.13),vec3(.95,.8,.6),aR.x);vC=vec4(l,uA*smoothstep(.35,1.4,d)*smoothstep(14.,8.,d));gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
 `uniform float uSnow;varying vec2 vU;varying vec4 vC;void main(){float a=uSnow>.5?smoothstep(1.,.25,length(vU)):(1.-abs(vU.x))*(1.-vU.y*vU.y);gl_FragColor=vec4(vC.rgb,vC.a*a);if(gl_FragColor.a<.004)discard;${OUT}}`,{side:2});
 // ---------------------------------------------------------------- splashes: every drop of the pool lands somewhere else each time
 const splash=add(quad(SPLASH,[['aR',4,rand(SPLASH)]]),12,{uF:uR.uF},`attribute vec4 aR;uniform vec3 uF;varying vec3 vU;varying vec3 vC;
 void main(){float t=uT*3.1+aR.z*7.;vec2 h=wxH2(aR.xy*913.+floor(t)*3.7),f=cameraPosition.xz+uF.xz*8.;const float B=20.;vec2 p=f+mod(h*B-f,B)-B*.5;float a=fract(t);vec2 u=(p-uWx[3].xy)*uWx[3].z;vec3 m=textureLod(tWx,u,0.).rgb*uWx[3].w;
 float y=uWx[7].z+dot(uWx[7].xy,p)+(m.b>.75?.01:.15),s=(.045+.05*aR.w)*(.5+a);vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=vec3(p.x,y,p.y)+r*position.x*s*1.7+vec3(0.,position.y*s,0.);vU=vec3(position.x*2.,position.y,a);
 vC=uCol*1.25+uWx[6].rgb*m.g*uWx[1].y*.8;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
 `varying vec3 vU;varying vec3 vC;void main(){float a=vU.z,x=vU.x,y=vU.y;float ring=smoothstep(.16,.02,abs(length(vec2(x,y*3.4-.35))-(.25+.65*a)));float cr=smoothstep(.13,.02,abs(y-(.15+1.6*a*(1.-a)*(1.1-abs(x)))))*step(abs(x),.2+.8*a)*(.5+.5*sin(x*16.));float k=max(ring*.7,cr)*(1.-a);if(k<.03)discard;gl_FragColor=vec4(vC,k*.62);${OUT}}`);
 // ---------------------------------------------------------------- spray behind the wheels: a ring of puffs, the shader moves them
 const sg=quad(SPRAY,[['aA',4],['aB',4]]),sA=sg.attributes.aA,sB=sg.attributes.aB;sA.array.fill(-99);let sn=0,sLast=-9,sDirty=false;
 const spray=add(sg,13,{},`attribute vec4 aA,aB;varying vec3 vU;varying vec3 vC;void main(){float t=uT-aA.w,l=.42+aB.w*.5,k=t/l;vec3 p=aA.xyz+aB.xyz*t*(1.-.35*k)-vec3(0.,2.6*t*t,0.);float s=aB.w*(.35+1.1*k);if(k<0.||k>1.)s=0.;
 vec4 e=viewMatrix*vec4(p,1.);e.xy+=(position.xy-vec2(0.,.5))*s*2.;vU=vec3(position.x*2.,position.y*2.-1.,k);vC=uCol+uWx[6].rgb*textureLod(tWx,(p.xz-uWx[3].xy)*uWx[3].z,0.).g*uWx[3].w*uWx[1].y*.4;gl_Position=projectionMatrix*e;}`,
 `varying vec3 vU;varying vec3 vC;void main(){float r=length(vU.xy),n=wxN(vU.xy*3.5+vU.z*2.);float a=smoothstep(1.,.1,r)*(1.-vU.z)*(.25+.75*n)*.24;if(a<.006)discard;gl_FragColor=vec4(vC,a);${OUT}}`);
 function puff(x,y,z,vx,vy,vz,s){const a=sA.array,b=sB.array,i=sn*4;sn=(sn+1)%SPRAY;a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=T;b[i]=vx;b[i+1]=vy;b[i+2]=vz;b[i+3]=s;sLast=T;sDirty=true}
 let wetK=0;function throw_(x,z,ux,uz,v,k,s){const n=v*wetK*k*(1+2.2*lowAt(x,z)*S.pool);if(n<R())return;const y=ctx.gy(x,z)+.08,b=.12+R()*.25;puff(x-ux*.12,y,z-uz*.12,ux*v*b+(R()-.5)*(.6+v*.07),.7+v*(.07+R()*.09),uz*v*b+(R()-.5)*(.6+v*.07),s*(.7+R()*.6))}
 function wheels(dt){const p=ctx.player,wet=Math.max(S.wet*(1-.5*S.snow),S.snow*.6);if(wet<.18)return;wetK=wet*dt;
  if(p&&p.mode!=='foot'&&p.mode!=='ragdoll'&&!(p.air>.02)&&Math.abs(p.v)>3&&p.surface!=='grass'){const fx=-Math.sin(p.a),fz=-Math.cos(p.a),v=Math.abs(p.v);throw_(p.x,p.z,fx,fz,v,2.4,.22);throw_(p.x,p.z,fx,fz,v,1.6,.16);throw_(p.x+fx*1.1,p.z+fz*1.1,fx,fz,v,1,.14)}
  const L=ctx.tr?.sim?.cars;if(L)for(let i=0;i<L.length;i++){const c=L[i];if(!c.live||c.v<4)continue;const dx=c.x-cam.position.x,dz=c.z-cam.position.z;if(dx*dx+dz*dz>2200)continue;const h=LEN[c.ty]*.32,w=HW[c.ty]*.85,g=R()<.5?1:-1;throw_(c.x-c.ux*h-c.uz*w*g,c.z-c.uz*h+c.ux*w*g,c.ux,c.uz,c.v,3.2,.42)}}
 // ---------------------------------------------------------------- a few drops on the glass
 const lens=add(quad(8,[['aR',4,rand(8)]]),1000,{uAsp:{value:1.7},uK:{value:0}},`attribute vec4 aR;uniform float uAsp,uK;varying vec3 vU;void main(){float t=uT/(5.+7.*aR.z)+aR.w,f=fract(t);vec2 h=wxH2(aR.xy*311.+floor(t)*5.1);float s=(.010+.018*aR.x)*uK;vec2 p=h*2.-1.;p.y-=f*f*f*.25;vec2 q=(position.xy-vec2(0.,.5))*2.;q.y*=1.15+.5*f;vU=vec3((position.xy-vec2(0.,.5))*2.,smoothstep(0.,.03,f)*smoothstep(1.,.75,f));gl_Position=vec4(p+q*s*vec2(1./uAsp,1.),-1.,1.);}`,
 `varying vec3 vU;void main(){float r=length(vU.xy);if(r>1.)discard;float rim=smoothstep(.55,1.,r),hi=smoothstep(.3,.05,length(vU.xy-vec2(-.3,.42)));vec3 c=uCol*mix(1.25,.45,smoothstep(-.5,.6,vU.y));gl_FragColor=vec4(c,(.05+.13*rim*smoothstep(1.,.7,r)+.16*hi)*vU.z);${OUT}}`,{depthTest:false});
 // ---------------------------------------------------------------- lights: glows in the air and what lies on the road (beams of cars, streaks of every light on the wet)
 const fg=quad(FLARE,[['aP',4],['aC',3]]),fP=fg.attributes.aP,fC=fg.attributes.aC,dg=quad(DECAL,[['aP',4],['aQ',4],['aC',3]]),dP=dg.attributes.aP,dQ=dg.attributes.aQ,dC=dg.attributes.aC,uM={value:0};let nf=0,nd=0;
 const flares=add(fg,14,{uM},`attribute vec4 aP;attribute vec3 aC;uniform float uM;varying vec2 vU;varying vec3 vC;void main(){vec4 e=viewMatrix*vec4(aP.xyz,1.);float d=-e.z;e.xyz*=1.-min(.4,.5/max(d,.6));float s=aP.w*(1.+uM*1.6)+d*.0022;e.xy+=(position.xy-vec2(0.,.5))*2.*s;vU=(position.xy-vec2(0.,.5))*2.;vC=aC*exp(-d*uM*.012);gl_Position=projectionMatrix*e;}`,
 `uniform float uM;varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);if(r>1.)discard;float a=exp(-r*r*46.)*2.4+pow(1.-r,3.)*(.16+.22*uM);gl_FragColor=vec4(vC*a,1.);${OUT}}`,ADD);
 const decals=add(dg,11,{},`attribute vec4 aP,aQ;attribute vec3 aC;varying vec3 vU;varying vec3 vC;varying vec2 vP;void main(){float a=(position.y*2.-1.)*aQ.z,b=position.x*2.*aQ.w*(aP.w<.5?.45+.55*position.y:1.);vec2 o=aQ.xy*a+vec2(-aQ.y,aQ.x)*b;vec3 p=vec3(aP.x+o.x,aP.y+dot(uWx[7].xy,o),aP.z+o.y);vU=vec3(position.x*2.,position.y,aP.w);vP=p.xz;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 `varying vec3 vU;varying vec3 vC;varying vec2 vP;void main(){float a,x=1.-abs(vU.x);if(vU.z<.5)a=smoothstep(0.,.75,x)*smoothstep(0.,.12,vU.y)*pow(max(0.,1.-vU.y),1.4)/* at the rim of the strip vU.y runs a hair over 1 */;else{float n=wxN(vP*vec2(3.1,3.7))*.6+wxN(vP*11.)*.4,y=vU.y*2.-1.;a=x*x*exp(-y*y*3.2)*smoothstep(1.,.8,abs(y))*(.3+1.1*n);}if(a<.004)discard;gl_FragColor=vec4(vC*a,1.);${OUT}}`,{...ADD,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,side:2});
 function flare(x,y,z,s,r,g,b){if(nf>=FLARE)return;const i=nf*4,j=nf++*3,P=fP.array,C=fC.array;P[i]=x;P[i+1]=y;P[i+2]=z;P[i+3]=s;C[j]=r*.55;C[j+1]=g*.55;C[j+2]=b*.55}/* the camera opens wider at night (grade.js), so the lights themselves are weaker */
 function decal(kind,x,y,z,ux,uz,len,wid,r,g,b){if(nd>=DECAL)return;const i=nd*4,j=nd++*3,P=dP.array,Q=dQ.array,C=dC.array;P[i]=x;P[i+1]=y;P[i+2]=z;P[i+3]=kind;Q[i]=ux;Q[i+1]=uz;Q[i+2]=len;Q[i+3]=wid;C[j]=r*.38;C[j+1]=g*.38;C[j+2]=b*.38}
 /** the mirror image of a light on the wet road: where the eye would see it, drawn out towards the eye */
 function streak(x,y,z,g,k,r,gr,b){const ex=cam.position.x,ez=cam.position.z,dx=x-ex,dz=z-ez,D=Math.hypot(dx,dz);if(D<2||D>140)return;const h=Math.max(.3,cam.position.y-g),H=Math.max(.2,y-g),f=h/(H+h),px=ex+dx*f,pz=ez+dz*f,i=k*(1-D/140)*Math.min(1,D*f/7)*(wx[40]?.4:1);/* one that lies at his feet is seen from above, and water mirrors little there; most of it is a true reflection now (grade.js) */const l=1+1.1*wx[48],o=i*(1+1.6*wx[48]);
  // At grazing angles a rough surface stretches the image. Keep the near end away from the eye.
  const reach=D*f,base=(1+reach*.16+H*.12)*l,night=S.night;
  const len=base+night*(Math.min(.52*reach,1.3+reach*.24+H*.16)-base);
  const gain=o*(1+night*((wx[40]?1.6*(1-ss(4,14,reach)):0)-.22))/(1+night*wx[48]);
  decal(1,px,ctx.gy(px,pz)+.02,pz,dx/D,dz/D,len,.14+D*.005,r*gain,gr*gain,b*gain)}
 // the lamps near him, taken over when the map is made
 const lp=new Float32Array(LAMPS*4),lb=new Float32Array(LAMPS*4),raw=new Float32Array(LAMPS*6);let ln=0,lm=0;
 function lights(el){nf=nd=0;const dusk=S.gap*(1-ss(3,10,el)),on=lampsOn,car=Math.max(S.night,.8*dusk,.45*S.rain,.8*S.fog,.5*S.haze*(S.haze>.5?1:0),.6*S.snowfall),wet=S.wet*(1-.75*S.snow)*(Math.max(S.night,.7*dusk)*.85+.15);
  if(on>.02)for(let i=0;i<ln;i++){const o=i*4,x=lp[o],y=lp[o+1],z=lp[o+2],k=on*(lp[o+3]?1:.6);flare(x,y,z,lp[o+3]?1.6:.8,(lp[o+3]?2.1:1.15)*k,(lp[o+3]?1.58:.85)*k,(lp[o+3]?.96:.49)*k);if(wet>.05)streak(x,y,z,y-(lp[o+3]?9.2:3.4),wet*k*.36,1.5,1.12,.68)}
  const L=ctx.tr?.sim?.cars;if(car>.05&&L)for(let i=0;i<L.length;i++){const c=L[i];if(!c.live||c.fade<.4)continue;const dx=cam.position.x-c.x,dz=cam.position.z-c.z,d=dx*dx+dz*dz;if(d>26000)continue;
   const f=dx*c.ux+dz*c.uz>0?1:-1,K=f>0?c.kind?.lamp:c.kind?.tail,l=K?Math.abs(K[2])+.02:LEN[c.ty]/2+.05,w=K?K[0]:HW[c.ty]-.24,g=ctx.gy(c.x,c.z),y=g+(K?K[1]:c.ty===3||c.ty===5?.85:.7),k=car*c.fade,face=.25+.75*Math.abs(dx*c.ux+dz*c.uz)/Math.sqrt(d+.01);
   for(let s=-1;s<2;s+=2){const x=c.x+c.ux*l*f-c.uz*w*s,z=c.z+c.uz*l*f+c.ux*w*s;if(f>0){flare(x,y,z,.95,1.7*k*face,1.5*k*face,1.15*k*face);if(wet>.05)streak(x,y,z,g,wet*k*.7,1.3,1.12,.85)}else{const b=c.brake?2.3:1;flare(x,K?y:y+.12,z,.5,.95*k*b*face,.05*k*b,.03*k*b);if(wet>.05)streak(x,y,z,g,wet*k*.6*b,1.1,.05,.03)}}
   if(f<0&&d<9000&&wx[40]>0){const b=(c.brake?1.9:1)*k*(.10*dusk+.75*wet)*(1-S.night)*(1-d/9000),m=l+1.15;if(b>.02)decal(1,c.x-c.ux*m,g+.025-(wx[28]*c.ux+wx[29]*c.uz)*m,c.z-c.uz*m,c.ux,c.uz,2.5,w+.5,1.45*b,.055*b,.03*b)}/* the red of its lamps spread over the asphalt */
   if(S.night>.15&&d<12000)decal(0,c.x+c.ux*(l+6.5),g+.03+(wx[28]*c.ux+wx[29]*c.uz)*(l+6.5),c.z+c.uz*(l+6.5),c.ux,c.uz,6.6,2.7,.30*k,.265*k,.20*k)}
  flares.visible=nf>0;decals.visible=nd>0;fg.instanceCount=nf;dg.instanceCount=nd;if(nf)fP.needsUpdate=fC.needsUpdate=true;if(nd)dP.needsUpdate=dQ.needsUpdate=dC.needsUpdate=true}
 // ---------------------------------------------------------------- a few leaves in the air, only where crowns are near (the map of the sky knows it)
 const LEAF=110,uLe={uL:{value:new THREE.Vector3()},uF:uR.uF},leaf=add(quad(LEAF,[['aR',4,rand(LEAF)]]),12,uLe,`attribute vec4 aR;uniform vec3 uL,uF;varying vec2 vU;varying vec4 vC;
 void main(){const vec3 B=vec3(26.,6.5,26.);vec3 c=cameraPosition+uF*9.+vec3(0.,1.5,0.),p=mod(aR.xyz*B+uL*(.7+.6*aR.w)-c,B)-B*.5+c;float ph=uT*(1.6+2.2*aR.w)+aR.x*60.,yaw=aR.z*40.+uT*(.4+aR.y),tl=1.1*sin(ph);p+=vec3(sin(ph*.7+aR.y*9.),.35*sin(ph*1.3),cos(ph*.6))*.28;
 vec3 u=vec3(cos(yaw),0.,sin(yaw)),v=vec3(-u.z*cos(tl),sin(tl),u.x*cos(tl)),e=p-cameraPosition;float d=length(e),s=.020+.018*aR.y,k=uWx[3].w*smoothstep(.86,.60,textureLod(tWx,(p.xz-uWx[3].xy)*uWx[3].z,0.).a);
 vec3 a=mix(vec3(.30,.30,.09),mix(vec3(.46,.33,.10),vec3(.25,.14,.06),fract(aR.w*7.)),step(.35,aR.w)),n=cross(u,v);float th=pow(max(0.,dot(e/d,uWx[9].xyz)),3.);
 vC=vec4(a*(uCol*(.75+.45*abs(n.y))+uWx[8].rgb*(.5*abs(dot(n,uWx[9].xyz))+3.2*th)+uWx[6].rgb*textureLod(tWx,(p.xz-uWx[3].xy)*uWx[3].z,0.).g*uWx[1].y*.5),k*smoothstep(1.,2.2,d)*smoothstep(15.,10.,d));
 vU=vec2(position.x*2.,position.y*2.-1.);gl_Position=k<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p+u*position.x*2.*s+v*(position.y*2.-1.)*s*1.5,1.);}`,
 `varying vec2 vU;varying vec4 vC;void main(){float w=1.-vU.y*vU.y;if(abs(vU.x)>w*.9)discard;gl_FragColor=vec4(vC.rgb*(.8+.2*smoothstep(.0,.14,abs(vU.x))),vC.a);${OUT}}`,{side:2,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
 // ---------------------------------------------------------------- a bolt
 const BN=34,bg=new THREE.BufferGeometry(),bA=new THREE.BufferAttribute(new Float32Array(BN*6),3).setUsage(THREE.DynamicDrawUsage),bi=[];for(let i=0;i<BN-1;i++)if(i!==23)bi.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);bg.setAttribute('position',bA);bg.setIndex(bi);
 const uB={value:0},bolt=add(bg,10,{uB},'void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',`uniform float uB;void main(){gl_FragColor=vec4(vec3(2.6,2.9,4.)*uB,1.);${OUT}}`,{blending:THREE.AdditiveBlending,side:2});
 ctx.bus?.on('weather:flash',e=>{const d=Math.max(350,e.d),a=Math.atan2(e.z-cam.position.z,e.x-cam.position.x),nx=-Math.sin(a),nz=Math.cos(a),x0=cam.position.x+Math.cos(a)*d,z0=cam.position.z+Math.sin(a)*d,y0=ctx.gy(cam.position.x,cam.position.z),P=bA.array;let o=0;
  const put=(i,o,y,w)=>{const x=x0+nx*o,z=z0+nz*o;P.set([x-nx*w,y,z-nz*w,x+nx*w,y,z+nz*w],i*6)};let fork=0,fy=0;for(let i=0;i<24;i++){const f=i/23;o+=(R()-.5)*d*.055;const y=y0+(1-f)*d*.62-20*f;put(i,o,y,d*.0016*(1.1-f*.6));if(i===9){fork=o;fy=y}}const g=R()<.5?1:-1;for(let i=24;i<BN;i++){fork+=(g*.03+(R()-.5)*.035)*d;put(i,fork,fy-(i-24)*d*.022,d*.0007*(1-(i-24)/11))}bA.needsUpdate=true});
 // ---------------------------------------------------------------- water in the ditches of the centre
 let water=null;if(W?.aryk){const v=W.aryk.v,n=v.length/2,p=new Float32Array(n*3),N=new Float32Array(n*3),I=W.aryk.i,ix=new Uint32Array(I.length);for(let i=0;i<n;i++){p[i*3]=v[i*2];p[i*3+2]=v[i*2+1];N[i*3+1]=1}
  for(let k=0;k<I.length;k+=3){const a=I[k],b=I[k+1],c=I[k+2],s=(v[2*b]-v[2*a])*(v[2*c+1]-v[2*a+1])-(v[2*c]-v[2*a])*(v[2*b+1]-v[2*a+1]);ix[k]=a;ix[k+1]=s>0?c:b;ix[k+2]=s>0?b:c}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setIndex(new THREE.BufferAttribute(ix,1));
  const m=new THREE.MeshStandardMaterial({color:0x3d3423,roughness:.08});m.customProgramCacheKey=()=>'weather-ditch';m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {vec3 w=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;vec2 q=w.xz*2.3+vec2(uT*.2,-uT*1.7);vec2 g=vec2(wxN(q+vec2(.3,0.))-wxN(q-vec2(.3,0.)),wxN(q+vec2(0.,.3))-wxN(q-vec2(0.,.3)))+.5*vec2(wxN(q*3.+.4)-wxN(q*3.-.4));normal=normalize((viewMatrix*vec4(g.x*.5,1.,g.y*.5,0.)).xyz);}`)};
  water=moves(new THREE.Mesh(g,m));water.receiveShadow=true;water.visible=false;(ctx.centre||world).add(water)}/* the ditches of the centre stand in its own sheared group */
 // ---------------------------------------------------------------- umbrellas
 const um=(()=>{const p=[],n=[],c=[],ix=[],K=9,rim=.52,h=.2,v=(x,y,z,nx,ny,nz,s)=>{p.push(x,y,z);n.push(nx,ny,nz);c.push(s,s,s)};v(0,h,0,0,1,0,1);for(let i=0;i<=K*2;i++){const a=i/K/2*Math.PI*2,r=i%2?rim*.94:rim;v(Math.cos(a)*r*.62,h*.68,Math.sin(a)*r*.62,Math.cos(a)*.35,.93,Math.sin(a)*.35,i%2?.86:1);v(Math.cos(a)*r,0,Math.sin(a)*r,Math.cos(a)*.7,.7,Math.sin(a)*.7,i%2?.8:1)}
  for(let i=0;i<K*2;i++){const a=1+i*2;ix.push(0,a+2,a,a,a+2,a+1,a+1,a+2,a+3)}const o=p.length/3;for(let i=0;i<4;i++){const a=i*Math.PI/2;v(Math.cos(a)*.011,h,Math.sin(a)*.011,Math.cos(a),0,Math.sin(a),.25);v(Math.cos(a)*.011,-.78,Math.sin(a)*.011,Math.cos(a),0,Math.sin(a),.25)}for(let i=0;i<4;i++){const a=o+i*2,b=o+(i+1)%4*2;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);
  const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,side:2}),BROLLY);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(BROLLY*3),3);m.instanceColor.setUsage(THREE.DynamicDrawUsage);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;m.visible=false;G.add(m);return m})();
 const UC=[[.02,.022,.03],[.02,.022,.03],[.03,.05,.13],[.32,.03,.035],[.03,.14,.1],[.42,.3,.05],[.35,.1,.2],[.3,.31,.33]],M=um.instanceMatrix.array,MC=um.instanceColor.array;
 function umbrellas(){const k=weather.mods.umbrella;let n=0;const L=ctx.tr?.people?.list;if(k>.03&&L)for(let i=0;i<L.length&&n<BROLLY;i++){const p=L[i];if(!p.live||p.down||p.ko||p.fade<.3||!hasUmbrella(p,k))continue;const dx=p.x-cam.position.x,dz=p.z-cam.position.z;if(dx*dx+dz*dz>5600)continue;
   // tipped forward into the rain, the handle where the right hand of the people is (grip in people.js)
   const c=Math.cos(p.a),s=Math.sin(p.a),t=.06+Math.min(.12,(p.v||0)*.05),ct=Math.cos(t),st=Math.sin(t),o=n*16,code=ctx.at(p.x,p.z),y=ctx.gy(p.x,p.z)+(code===1?0:.14)+1.86;
   M[o]=c;M[o+1]=0;M[o+2]=-s;M[o+3]=0;M[o+4]=-s*st;M[o+5]=ct;M[o+6]=-c*st;M[o+7]=0;M[o+8]=s*ct;M[o+9]=st;M[o+10]=c*ct;M[o+11]=0;M[o+12]=p.x-s*(.2+.66*st)+c*.17;M[o+13]=y;M[o+14]=p.z-c*(.2+.66*st)-s*.17;M[o+15]=1;const u=UC[(p.id??p.i??i)*7%8];MC[n*3]=u[0];MC[n*3+1]=u[1];MC[n*3+2]=u[2];n++}
  um.count=n;um.visible=n>0;if(n)um.instanceMatrix.needsUpdate=um.instanceColor.needsUpdate=true}
 // ---------------------------------------------------------------- the map round him: made a few rows a frame in a spare buffer, then swapped
 const city=ctx.city,sky=city?.view?.horizon&&createPlace({houses:()=>city.view.horizon.sets.values(),tiles:city.loaded,centre:W?.trees||[],gy:ctx.gy,at:ctx.at,size:SIZE});let seenV=-1,again=0,has=false;/* light by place: again when tiles have come, not on 'low' */
 let back=new Uint8Array(MAP*MAP*4);const code=new Uint8Array(MAP*MAP),CELL=SIZE/MAP,job={on:false,row:0,x0:0,z0:0,ph:0};let mx=1e9,mz=1e9;
 const lowAt=(x,z)=>{const i=Math.floor((x-wx[12])/CELL),j=Math.floor((z-wx[13])/CELL);return i<0||j<0||i>=MAP||j>=MAP||!wx[15]?0:wxMap.image.data[(j*MAP+i)*4]/255};
 function take(x,z,a,tall){if(lm>=LAMPS*2)return;const o=lm++*3;raw[o]=tall?x+2.04*Math.cos(a):x;raw[o+1]=tall?z-2.04*Math.sin(a):z;raw[o+2]=tall?1:0}
 function glowOf(n){const lx=raw[n*3],lz=raw[n*3+1],tall=raw[n*3+2]>0,r=(tall?21:13)/CELL,cx=(lx-job.x0)/CELL,cz=(lz-job.z0)/CELL,k=tall?205:170,r2=tall?12:13;/* (reach / height of the head)²: bright under it, a quarter of that between two of them */
  for(let j=Math.max(0,Math.floor(cz-r));j<=Math.min(MAP-1,cz+r);j++)for(let i=Math.max(0,Math.floor(cx-r));i<=Math.min(MAP-1,cx+r);i++){const d=((i+.5-cx)**2+(j+.5-cz)**2)/(r*r);if(d<1){const o=(j*MAP+i)*4+1;back[o]=Math.min(255,back[o]+k*(1-d)*(1+d*r2)**-1.5)}}
  if(n<LAMPS){const o=n*4;lb[o]=lx;lb[o+1]=ctx.gy(lx,lz)+.13+(tall?9.12:3.4);lb[o+2]=lz;lb[o+3]=tall?1:0}}
 /** a lit shop window: a segment along the glass that shines outwards, soft towards the ends and gone after SHOP metres; on the wall itself there is little */
 const SHOP=6.6,wins=[];let winC=null;
 function windows(){wins.length=0;winC??=centreLights(ctx.centre);const put=(L,X,Z)=>{for(let o=0;o<L.length;o+=WIN){const x=(L[o]+L[o+2])/2+X-job.x0,z=(L[o+1]+L[o+3])/2+Z-job.z0;if(x>-9&&z>-9&&x<SIZE+9&&z<SIZE+9)wins.push([x,z,Math.hypot(L[o+2]-L[o],L[o+3]-L[o+1])/2,L[o+4],L[o+5]])}};
  put(winC,0,0);for(const t of ctx.city?.near?.(job.x0+SIZE/2,job.z0+SIZE/2,300)||[])if(t.glow)put(t.glow,t.X,t.Z)}
 function shopOf([x,z,w,nx,nz]){const R=SHOP+w,i1=Math.min(MAP-1,(x+R)/CELL),j1=Math.min(MAP-1,(z+R)/CELL);
  for(let j=Math.max(0,Math.floor((z-R)/CELL));j<=j1;j++)for(let i=Math.max(0,Math.floor((x-R)/CELL));i<=i1;i++){const u=(i+.5)*CELL-x,v=(j+.5)*CELL-z,d=u*nx+v*nz;if(d<0)continue;const e=Math.max(0,Math.abs(v*nx-u*nz)-w*.8),q=1-(d*d+e*e)/(SHOP*SHOP);if(q>0){const o=(j*MAP+i)*4+1;back[o]=Math.min(255,back[o]+170*q*q*(.3+.7*ss(0,1.6,d))*(d+.5)/Math.hypot(d+.5,e))}}}
 function mapWork(rows){
  if(job.ph===0){const e=Math.min(MAP,job.row+rows);for(let j=job.row;j<e;j++){const z=job.z0+(j+.5)*CELL;for(let i=0,o=j*MAP;i<MAP;i++,o++)code[o]=ctx.at(job.x0+(i+.5)*CELL,z)}job.row=e;if(e===MAP){job.ph=1;job.row=0}}
  else if(job.ph===1){const e=Math.min(MAP,job.row+Math.ceil(rows*1.2));for(let j=job.row;j<e;j++)for(let i=0;i<MAP;i++){const o=j*MAP+i,c=code[o];let l=0;if(c===1||c===2){// how much of what is round it is higher (road) or a ditch (pavement)
      for(let k=1;k<4;k++){const a=i+k<MAP?code[o+k]:c,b=i>=k?code[o-k]:c,d=j+k<MAP?code[o+k*MAP]:c,f=j>=k?code[o-k*MAP]:c,w=k===1?.5:k===2?.28:.14;if(c===1)l+=w*((a!==1)+(b!==1)+(d!==1)+(f!==1));else l+=w*.7*((a===3)+(b===3)+(d===3)+(f===3))}}
     back[o*4]=Math.min(255,l*270);back[o*4+1]=0;back[o*4+2]=c===1?255:c===2?128:c===3?64:0;back[o*4+3]=255}job.row=e;if(e===MAP)job.ph=2}
  else if(job.ph===2){lm=0;lamps(job.x0-22,job.z0-22,job.x0+SIZE+22,job.z0+SIZE+22,take);windows();job.ph=3;job.row=0}
  else if(job.ph===3){const n=lm+wins.length,e=Math.min(n,job.row+(rows>=MAP?1e9:9));for(let i=job.row;i<e;i++)i<lm?glowOf(i):shopOf(wins[i-lm]);job.row=e;if(e===n){job.ph=sky&&wx[40]>0?4:6;job.row=0;if(job.ph===4)sky.begin(job.x0,job.z0)}}
  else if(job.ph===4){if(sky.work(rows>=MAP?MAP:7)){job.ph=5;job.row=0}}
  else if(job.ph===5){const e=Math.min(MAP,job.row+rows*2);for(let j=job.row;j<e;j++)sky.row(j,MAP,back,j*MAP*4+3);job.row=e;if(e===MAP)job.ph=6}
  else{const d=wxMap.image.data;wxMap.image.data=back;back=d;wxMap.needsUpdate=true;wx[12]=job.x0;wx[13]=job.z0;wx[14]=1/SIZE;wx[15]=1;lp.set(lb);ln=Math.min(lm,LAMPS);has=!!sky&&wx[40]>0;job.on=false}}
 function map(x,z,all=false){if(sky&&!job.on&&wx[47]>0&&(!has||city.version()!==seenV)&&T>again)mx=1e9;if(!job.on&&(Math.abs(x-mx)>64||Math.abs(z-mz)>64)){seenV=city?.version?.();again=T+3;if(sky&&wx[47]>0&&!has)all=true;/* the first one at once */mx=x;mz=z;job.on=true;job.ph=job.row=0;job.x0=Math.round((x-SIZE/2)/6)*6;job.z0=Math.round((z-SIZE/2)/6)*6;/* whole cells of the sky map (2 m) and of the texture (.75 m): a new map lies exactly on the old one and nothing jumps */if(!wx[15]||Math.abs(x-wx[12]-SIZE/2)>200||Math.abs(z-wx[13]-SIZE/2)>200)all=true}
  if(job.on)do mapWork(all?MAP:20);while(all&&job.on)}
 // ---------------------------------------------------------------- frame
 const old=new THREE.Vector3(1e9,0,0),dir=new THREE.Vector3();let lampsOn=0,date=-1;const lay={x:1e9,z:1e9};
 function update(dt){const t0=performance.now();T+=dt;uT.value=T;const s=S,p=ctx.player,e=cam.position,gy=ctx.gy,l=setLight(s);if(!l)return;/* the haze of the city lies low: up in the mountains the air is clear */{const x=p.x,z=p.z,sx=(gy(x+260,z)-gy(x-260,z))/520,sz=(gy(x,z+260)-gy(x,z-260))/520,k=Math.hypot(x-lay.x,z-lay.z)>150?1:1-Math.exp(-dt*.4);lay.x=x;lay.z=z;if(Number.isFinite(sx+sz)){wx[52]+=(sx-wx[52])*k;wx[53]+=(sz-wx[53])*k}wx[55]=1/20;wx[54]=wx[40]*(l.layer||0)*Math.exp(-Math.max(0,e.y-gy(e.x,e.z)-3)/20)}scene.fog.density-=(AIR-.00034)*l.day*ss(350,950,e.y);if(s.date!==date)weather.onSeason?.(setSeason(date=s.date));map(p.x,p.z);
  // the ground near him as a plane
  const d=6,gx=(gy(p.x+d,p.z)-gy(p.x-d,p.z))/(2*d),gz=(gy(p.x,p.z+d)-gy(p.x,p.z-d))/(2*d);wx[28]=gx;wx[29]=gz;wx[30]=gy(p.x,p.z)-gx*p.x-gz*p.z;
  const dark=Math.max(ss(.25,.7,s.night),s.fog>.7&&s.night>.05?.6:0);lampsOn=dark*s.power;
  wx[0]=s.wet;wx[1]=s.snow;wx[2]=s.pool*(1-.8*s.snow);wx[3]=s.rain;wx[4]=T%600;wx[5]=lampsOn*2.1;wx[6]=1+.75*s.night*s.power;wx[7]=s.ice;wx[23]=s.heat;{const h=(s.hour+12)%24;/* 0 at noon */wx[11]=s.night*s.power*(.46-.24*ss(10,12.3,h)*(1-ss(17.2,18.4,h)))}
  if(p.mode!=='foot'&&p.mode!=='ragdoll'){const fx=-Math.sin(p.a),fz=-Math.cos(p.a),has=!!p.upgrades?.lights;wx[16]=p.x+fx*1.25;wx[17]=gy(p.x,p.z)+(p.y||0)+(p.air||0)+.95;wx[18]=p.z+fz*1.25;wx[19]=Math.max(s.night,.3*s.storm)*(has?3.2:1.6);const g=gx*fx+gz*fz-(has?.12:.17),n=1/Math.hypot(1,g);wx[20]=fx*n;wx[21]=g*n;wx[22]=fz*n}else wx[19]=0;
  // the colour of everything made of water in the air: a bit lighter than the haze behind it
  const f=scene.fog.color;uCol.value.setRGB(f.r*1.35+.02,f.g*1.35+.022,f.b*1.35+.026);
  const vx=(e.x-old.x)/dt,vy=(e.y-old.y)/dt,vz=(e.z-old.z)/dt;old.copy(e);const C=uR.uC.value;if(vx*vx+vy*vy+vz*vz<3600){const k=1-Math.exp(-dt*14);C.x+=(vx-C.x)*k;C.y+=(vy-C.y)*k;C.z+=(vz-C.z)*k}else C.set(0,0,0);
  const dust=s.dust>s.rain&&s.dust>s.snowfall,snow=dust||s.snowfall>s.rain,a=dust?s.dust*.8:snow?s.snowfall:s.rain,V=uR.uV.value,w=s.wind*(dust?11:snow?4.5:5.5)*(1+.35*Math.sin(T*.7)*Math.sin(T*.31+1));V.set(w*.8,dust?-.25+.5*Math.sin(T*.9):snow?-1.5:-8.5-2*s.storm,w*.45);uR.uO.value.addScaledVector(V,dt);uR.uSnow.value=dust?2:snow?1:0;
  cam.getWorldDirection(dir);dir.y=0;uR.uF.value.copy(dir);uR.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/Math.max(300,(ctx.renderer?.domElement.height||innerHeight||700));uR.uA.value=dust?.5*s.dust:snow?.95:.40+.18*a;
  const drip=a>.03||snow||!(wx[40]>0)?0:Math.round(34*ss(.25,.8,s.wet));rain.visible=a>.03||drip>0;rain.geometry.instanceCount=drip||Math.round(DROPS*(snow?.5+.5*a:.18+.82*a));splash.visible=s.rain>.05;splash.geometry.instanceCount=Math.round(SPLASH*Math.min(1,s.rain*1.1));
  {const n=wx[47]>0&&s.rain<.3&&!snow?Math.round(LEAF*ss(.05,.42,s.wind)*(.7+.5*(s.date||0))):0,g=.6+.4*Math.sin(T*.5)*Math.sin(T*.23+2);leaf.visible=n>0;leaf.geometry.instanceCount=n;uLe.uL.value.x+=dt*s.wind*6.4*g;uLe.uL.value.z+=dt*s.wind*3.6*g;uLe.uL.value.y-=dt*(.45+.3*g)}
  wheels(dt);if(sDirty){sA.needsUpdate=sB.needsUpdate=true;sDirty=false}spray.visible=T-sLast<1.2;
  lens.visible=s.rain>.35;lens.material.uniforms.uAsp.value=cam.aspect;lens.material.uniforms.uK.value=ss(.35,.8,s.rain);
  const damp=s.wet*(1-ss(0,.3,s.rain));/* after a shower: the air stays moist round the lamps, crowns have kept the ground dry */wx[48]=damp*(1-s.snow);uM.value=clamp(s.fog+s.haze*.6+s.dust*.4+s.rain*.35+s.snowfall*.4+.12*damp);lights(l.el??31);
  bolt.visible=s.flash>.28&&s.storm>.2;uB.value=s.flash*(.6+.4*Math.sin(T*70));
  if(water){water.visible=s.ditch>.05;water.position.y=-.41+.36*s.ditch}umbrellas();cost+=(performance.now()-t0-cost)*.05}
 return{group:G,update,map,lowAt,get cost(){return cost},get calls(){let n=water?.visible?1:0;for(const o of G.children)if(o.visible)n++;return n},counts:()=>({lamps:ln,windows:wins.length,flares:nf,decals:nd,umbrellas:um.count})}}
/** the same people always carry one; k = share of them */
export const hasUmbrella=(p,k)=>((p.id??p.i??0)*37%100)/100<k;
