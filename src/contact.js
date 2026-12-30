// Soft dark patches under cars and people, one draw call: where the sun does not reach them (a street in the shade, an evening, rain) nothing else ties them
// to the ground, and they seem to float. The shade of corners is grade.js; this one also works on the setting 'low'. No textures, no allocations per frame.
import * as THREE from 'three';import {wx} from './light.js';import {LEN,HW} from './traffic.js';import {SPEC} from './drive.js';
const N=512,FAR=70;
/** ground(x,z): height of what one stands on there, pavement and ramps included */
export function createContact(ctx,ground){
 const g=new THREE.InstancedBufferGeometry(),A=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4).setUsage(THREE.DynamicDrawUsage),B=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4).setUsage(THREE.DynamicDrawUsage),D=new THREE.InstancedBufferAttribute(new Float32Array(N),1).setUsage(THREE.DynamicDrawUsage);
 g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));g.setIndex([0,2,1,0,3,2]);g.setAttribute('aP',A);g.setAttribute('aQ',B);g.setAttribute('aR',D);g.instanceCount=0;
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{uWx:{value:wx}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,
  // aP = middle, strength · aQ = direction, half length, half width · aR = pull of the mark towards the eye, so the blades of grass take it too;
  // the patch lies on the slope of the street
  vertexShader:'attribute vec4 aP,aQ;attribute float aR;uniform vec4 uWx[14];varying vec2 vU,vS;varying float vK;void main(){vec2 h=aQ.zw+.34*min(1.,aQ.z),p=position.xz*h;vU=p;vS=aQ.zw;vec2 o=aQ.xy*p.x+vec2(-aQ.y,aQ.x)*p.y;vec3 w=vec3(aP.x+o.x,aP.y+.012+dot(uWx[7].xy,o),aP.z+o.y);vK=aP.w;vec4 v=viewMatrix*vec4(w,1.);v.xyz*=max(.35,1.-aR/max(length(v.xyz),.2));gl_Position=projectionMatrix*v;}',
  // distance to a rounded box as large as the thing: full under it, gone a hand's breadth outside
  fragmentShader:'varying vec2 vU,vS;varying float vK;void main(){float r=min(vS.x,vS.y)*.6,s=.34*min(1.,vS.x);vec2 q=abs(vU)-vS+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r,a=vK*smoothstep(s,-s*1.1,d);gl_FragColor=vec4(vec3(1.-a*vec3(.95,.97,1.)),1.);}'}));
 m.name='contact';m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=10;ctx.scene.add(m);let n=0;
 // h = height of the thing above the ground: the higher it is, the fainter its mark
 const put=(x,z,ux,uz,l,w,k,h=0)=>{if(n>=N)return;const e=ctx.cam.position,dx=x-e.x,dz=z-e.z,d=dx*dx+dz*dz;if(d>FAR*FAR)return;const s=ctx.at?ctx.at(x,z):1;k*=Math.min(1,(FAR-Math.sqrt(d))/20)*(h>0?Math.max(0,1-h/.32):1);if(s===1)k=Math.min(1,k*1.15);else if(s===2)k=Math.min(1,k*1.06);if(k<.02)return;const i=n++*4,a=A.array,b=B.array;a[i]=x;a[i+1]=ground(x,z);a[i+2]=z;a[i+3]=k;b[i]=ux;b[i+1]=uz;b[i+2]=l;b[i+3]=w;D.array[i>>2]=s===1||s===2||s===3||s===6||s===7||s===8||s===12?.015:.36};
 const player=()=>{const me=ctx.player;if(!me)return;const air=me.air||0;
  if(me.base==='ride'&&air<.45){const a=me.a,ux=-Math.sin(a),uz=-Math.cos(a),wb=SPEC[me.kind]?.wb||1.08,wl=Math.max(0,Math.sin(me.wheelie||0))*wb,sl=Math.max(0,Math.sin(me.stoppie||0))*wb;
   put(me.x,me.z,ux,uz,.24,.12,.95,air+sl);put(me.x+ux*wb,me.z+uz*wb,ux,uz,.24,.12,.95,air+wl)}
  else if(me.base==='foot'&&air<=.05){const feet=ctx.hero?.feet;let drew=0;
   if(feet)for(let j=0;j<2;j++){const f=feet[j];if(!f||!f.has||!f.lock||f.up>.025)continue;put(f.at.x,f.at.z,-Math.sin(f.yaw),-Math.cos(f.yaw),.16,.1,.9,f.up);drew++}
   if(!drew)put(me.x,me.z,-Math.sin(me.a),-Math.cos(me.a),.18,.08,.7,0)}};
 const cars=L=>{if(L)for(let i=0;i<L.length;i++){const c=L[i];if(c.live===false||c.ux===undefined)continue;put(c.x,c.z,c.ux,c.uz,LEN[c.ty]/2-.12,HW[c.ty]-.1,.62*(c.fade??1))}};
 return{mesh:m,get count(){return n},update(){n=0;player();/* his own marks first: they always fit */const t=ctx.tr;cars(t.moving);cars(t.parked);
  const P=t.people?.list;if(P)for(let i=0;i<P.length;i++){const p=P[i];if(!p.live||p.down||p.fade<=.3)continue;const ux=-Math.sin(p.a),uz=-Math.cos(p.a),k=.72*p.fade,h=Math.max(0,p.fl||0),lk=p.lk;let feet=0;
  if(lk)for(let j=0;j<2;j++){const L=lk[j];if(L&&L.id===p.id){put(L.x,L.z,ux,uz,.15,.08,k,h);feet++}}
  if(!feet)put(p.x,p.z,ux,uz,.18,.08,.58*p.fade,h)}
  ctx.city?.contact?.(put);/* boulders, src/plants.js */
  g.instanceCount=n;m.visible=n>0;if(n){A.needsUpdate=B.needsUpdate=D.needsUpdate=true}}}}