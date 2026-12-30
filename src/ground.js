import {PAVING} from './city/zones/index.js';
import {dipped,centreBar,centreBars} from './city/centre-cuts.js';
import {barMaterial,BAR,GARDEN} from './kerb.js';import {centreSeams} from './edges-centre.js';import {cutting,CUTOUT} from './relief-cut.js';import * as THREE from 'three';import {tex,Geo,NOISE,rng,CRACK,LAWN} from './util.js';import {shrubs} from './trees.js';
// noise baked once: R = four octaves, G = one octave, 64 units to the tile. One lookup instead of sixteen hashes, and it fades to its mean far away
function noiseTile(){const S=1024,P=64,R=rng(23),L=[1,2,4,9].map(f=>{const n=P*f,a=new Float32Array(n*n);for(let i=0;i<a.length;i++)a[i]=R();return{f,n,a}}),d=new Uint16Array(S*S*2),h=THREE.DataUtils.toHalfFloat,W=[.5,.27,.15,.08];
 const smp=(l,x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const n=l.n,i1=(i+1)%n,j1=(j+1)%n*n,j0=j*n,a=l.a;return(a[j0+i]*(1-u)+a[j0+i1]*u)*(1-v)+(a[j1+i]*(1-u)+a[j1+i1]*u)*v};
 for(let y=0,o=0;y<S;y++)for(let x=0;x<S;x++){let s=0,g=0;for(let k=0;k<4;k++){const l=L[k],v=smp(l,x/S*l.n,y/S*l.n);if(!k)g=v;s+=v*W[k]}d[o++]=h(s);d[o++]=h(g)}
 const t=new THREE.DataTexture(d,S,S,THREE.RGFormat,THREE.HalfFloatType);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
/** the noise picture of the ground, for whoever has to match it */
/** the scanned leaves strewn over a tile of 2 m, and the threshold of each: also for the edges (edges-view.js) */
export const GROUND_LEAF={value:null},GROUND_LEAFM={value:null};
export const GROUND_NOISE={value:null},GROUND_DEN={tex:null,box:null};
const G1=v=>Number(v).toFixed(5);
/** the paving of single streets, from the zones: grey pavers in groups of 40 x 20 cm of three tones, plain beside a pale band in the middle */
const PAVED=PAVING.map(({o,u,a,b,band})=>`{
  // street frame: s.x along the street, s.y across it, from origin o and direction u
  vec2 d=vG-vec2(${G1(o[0])},${G1(o[1])}),
       s=vec2(dot(d,vec2(${G1(u[0])},${G1(u[1])})),dot(d,vec2(${G1(-u[1])},${G1(u[0])})));
  if(s.x>${G1(a[0])}&&s.x<${G1(a[1])}&&s.y>${G1(b[0])}&&s.y<${G1(b[1])}){
    // e<0 inside the pale middle band, k fades the stone relief in from the band edge
    float e=max(${G1(band[0])}-s.y,s.y-${G1(band[1])}),k=smoothstep(.5,2.6,e);
    vec2 g0=max(l0,1.),g1=max(l0+1.,1.);
    // bilinear blend of the stone tone of four neighbouring cells
    float r=mix(mix(pav(q+7.,g0),pav(q+7.,vec2(g1.x,g0.y)),lt.x),
                mix(pav(q+7.,vec2(g0.x,g1.y)),pav(q+7.,g1),lt.x),lt.y),
          m=1.-smoothstep(.25,1.1,max(wq.x,wq.y*.6));
    c=e<0.?vec3(.40,.385,.36)
          :vec3(.235,.228,.22)*(1.+k*(m*(.5*smoothstep(.62,.7,r)-.42*smoothstep(.36,.28,r))+.03));
  }
}`).join('');
export const TNOISE=`uniform sampler2D tNo;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* numbers of stones run into ten thousands far from the centre, and there the hash gives stripes: they are wrapped first */
#define HWRAP(v) mod(v,vec2(289.,283.))
/** pavers of 20 x 10 cm in half bond: a number for the stone at q, or for the group of 2^l.x by 2^l.y stones it belongs to */float pav(vec2 q,vec2 l){vec2 e=exp2(l);float r=floor(q.y/(.1*e.y));return h21(HWRAP(vec2(floor(q.x/(.2*e.x)+.5*mod(r,2.)),r))*.37+l*7.3);}
// how worn the asphalt is, from the floor under the oil in G of the ground picture (city/ground.js): yard 1, small street .65, avenue .3
float wornBy(float g){return mix(mix(1.,.65,smoothstep(.02,.07,g)),.3,smoothstep(.29,.38,g));}
float vn(vec2 p){return texture2D(tNo,p*.015625).g;}float fbm(vec2 p){return texture2D(tNo,p*.015625).r;}${CRACK}${LAWN}`;
function flat(m,y,mat){const g=new THREE.BufferGeometry(),n=m.v.length/2,p=new Float32Array(n*3),nn=new Float32Array(n*3),u=new Float32Array(n*2);for(let i=0;i<n;i++){p[3*i]=m.v[2*i];p[3*i+1]=m.y?m.y[i]:y;p[3*i+2]=m.v[2*i+1];nn[3*i+1]=1;u[2*i]=m.v[2*i];u[2*i+1]=-m.v[2*i+1]}
 if(m.n)nn.set(m.n);/* the square of the cathedral has relief: src/square */const ix=new Uint32Array(m.i.length);for(let k=0;k<ix.length;k+=3){const[a,b,c]=[m.i[k],m.i[k+1],m.i[k+2]];const s=(m.v[2*b]-m.v[2*a])*(m.v[2*c+1]-m.v[2*a+1])-(m.v[2*c]-m.v[2*a])*(m.v[2*b+1]-m.v[2*a+1]);ix[k]=a;ix[k+1]=s>0?c:b;ix[k+2]=s>0?b:c}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));g.setIndex(new THREE.BufferAttribute(ix,1));const o=new THREE.Mesh(g,mat);o.receiveShadow=true;return o}
// litter tile, 2 x 2 m: single leaves, each with its own threshold, so a density decides which whole leaves lie there
async function bakeLitter(tc,tm){const load=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});const[c,o]=await Promise.all([load('./tex/LeafSet004_Color.avif'),load('./tex/LeafSet004_Opacity.avif')]);
 const RC=[[108,36,246,465],[378,38,262,472],[656,56,276,430],[124,536,242,448],[420,548,228,436],[686,556,242,424]],R=rng(41),S=1024;
 const COL=[[206,160,58],[188,138,52],[168,112,50],[142,96,54],[116,84,52],[196,176,84],[176,98,44],[150,140,70]];
 const spr=COL.map((k,ci)=>{const[x,y,w,h]=RC[ci%6],cv=document.createElement('canvas');cv.width=w>>2;cv.height=h>>2;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(o,x,y,w,h,0,0,cv.width,cv.height);const m=g.getImageData(0,0,cv.width,cv.height).data;g.drawImage(c,x,y,w,h,0,0,cv.width,cv.height);const im=g.getImageData(0,0,cv.width,cv.height),d=im.data;for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]*1.4)/190;for(let j=0;j<3;j++)d[i+j]=Math.min(255,k[j]*(.45+.6*l));d[i+3]=m[i]>110?255:0}g.putImageData(im,0,0);return cv});
 const mk=f=>{const v=document.createElement('canvas');v.width=v.height=S;const g=v.getContext('2d');g.fillStyle=f;g.fillRect(0,0,S,S);return[v,g]},[vc,gc]=mk('#8f6f3a'),[vm,gm]=mk('#000');
 const sil=spr.map(cv=>{const v=document.createElement('canvas');v.width=cv.width;v.height=cv.height;return v});const N=620;
 for(let i=0;i<N;i++){const q=R()*spr.length|0,im=spr[q],t=Math.round(40+215*i/N),x=R()*S,y=R()*S,a=R()*6.283,k=.36+R()*.26,sq=.55+R()*.45;const s=sil[q].getContext('2d');s.globalCompositeOperation='source-over';s.clearRect(0,0,300,300);s.drawImage(im,0,0);s.globalCompositeOperation='source-in';s.fillStyle=`rgb(${t},${t},${t})`;s.fillRect(0,0,300,300);
  for(const ox of[-S,0,S])for(const oy of[-S,0,S]){if(x+ox<-70||x+ox>S+70||y+oy<-70||y+oy>S+70)continue;for(const[g,p]of[[gc,im],[gm,sil[q]]]){g.save();g.translate(x+ox,y+oy);g.rotate(a);g.scale(k*sq,k);if(g===gc){g.shadowColor='rgba(20,14,6,.55)';g.shadowBlur=3;g.shadowOffsetX=2;g.shadowOffsetY=2}g.drawImage(p,-im.width/2,-im.height/2);g.restore()}}}
 tc.image=vc;tm.image=vm;tc.needsUpdate=tm.needsUpdate=true}
// density map over the whole area, 2 px per metre: R leaves, G bare soil, B raised ground (road = 0)
function densityMap(W){const{x0,x1,z0,z1}=W.bounds,m=W.margin||60,k=1.5,w=(x1-x0+2*m)*k,h=(z1-z0+2*m)*k,cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');const X=x=>(x-x0+m)*k,Z=z=>(z-z0+m)*k;g.fillStyle='rgb(18,0,255)';g.fillRect(0,0,w,h);
 g.globalCompositeOperation='lighter';const blob=(r,g0)=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),e=q.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,`rgba(${r},${g0},0,1)`);e.addColorStop(.45,`rgba(${r*.6|0},${g0*.25|0},0,1)`);e.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=e;q.fillRect(0,0,64,64);return c};const B=[blob(92,120),blob(70,110),blob(16,150),blob(8,170)];
 for(const t of W.trees){const r=(t[3]===0?t[2]*.5:t[2]*.24)*k;g.drawImage(B[t[3]],X(t[0]+.8)-r,Z(t[1]-.6)-r,2*r,2*r)}
 const path=rs=>{g.beginPath();for(const r of rs){for(let i=0;i<r.length;i+=2)g[i?'lineTo':'moveTo'](X(r[i]),Z(r[i+1]));g.closePath()}};
 // carriageway: wheels keep it clean, leaves gather at the kerb
 g.globalCompositeOperation='multiply';g.fillStyle='rgb(60,0,0)';path(W.roadEdge);g.fill('evenodd');g.globalCompositeOperation='lighter';g.lineJoin='round';for(const[lw,v]of[[5,14],[3,26],[1.6,46]]){g.lineWidth=lw*k/2;g.strokeStyle=`rgb(${v},0,0)`;path(W.roadEdge);g.stroke()}
 // what kind of street it is, on it the oil in the middle of its lanes (both G), and dust at the kerb (255 less A): on the asphalt only, the same numbers as on the tiles (city/ground.js)
 g.save();path(W.roadEdge);g.clip('evenodd');g.globalCompositeOperation='lighten';for(const s of W.streets||[]){g.beginPath();for(let i=0;i<s.P.length;i+=2)g[i?'lineTo':'moveTo'](X(s.P[i]),Z(s.P[i+1]));g.lineWidth=s.w*k;g.strokeStyle=`rgb(0,${s.w>11?100:20},0)`;g.stroke()}
 // still the maximum, never a sum: where two small streets cross, a sum would read as an avenue
 for(const s of W.streets||[]){const n=Math.max(1,Math.round(s.w/3.35)),P=s.P,[f,u]=s.w>11?[100,155]:[20,50];g.beginPath();for(let l=0;l<n;l++){const o=((l+.5)/n-.5)*s.w;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],L=Math.hypot(dx,dz)||1,a=-dz/L*o,b=dx/L*o;g.moveTo(X(P[i]+a),Z(P[i+1]+b));g.lineTo(X(P[i+2]+a),Z(P[i+3]+b))}}for(const[w,v]of[[1.5,.4],[.8,1]]){g.lineWidth=w*k;g.strokeStyle=`rgb(0,${f+u*v|0},0)`;g.stroke()}}
 g.globalCompositeOperation='destination-out';for(const[w,v]of[[4,.17],[2,.25]]){g.lineWidth=w*k;g.strokeStyle=`rgba(0,0,0,${v})`;path(W.roadEdge);g.stroke()}g.restore();
 g.globalCompositeOperation='source-over';
 const t=new THREE.CanvasTexture(cv);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.anisotropy=2;return{tex:t,box:new THREE.Vector4(x0-m,z0-m,1/(x1-x0+2*m),1/(z1-z0+2*m))}}
const LIT=`uniform sampler2D tDirt,tLit,tLitM,tDen;uniform vec4 uDen;
 vec3 litter(vec3 base,vec2 p,float gain){vec3 dn=texture2D(tDen,(p-uDen.xy)*uDen.zw).rgb;float n=fbm(p*.33+9.);float D=clamp(dn.r*gain*mix(.10,1.,uWx[7].w)*(.35+2.3*n)-.03*mix(.2,1.,uWx[7].w),0.,.93);// few leaves lie there in summer
  float px=max(length(dFdx(p)),length(dFdy(p)));float far=smoothstep(.006,.03,px);vec2 a=p/2.,b=mat2(.8,.6,-.6,.8)*p/1.83+.37;
  vec3 c=base;float cov=0.;for(int i=0;i<2;i++){vec2 q=i==0?a:b;float t=texture2D(tLitM,q).r;float on=smoothstep(1.-D,1.-D+.02,t);vec3 lc=texture2D(tLit,q).rgb;c=mix(c,lc,on*(1.-far));cov=1.-(1.-cov)*(1.-D*.42);}
  // from afar: broken-up yellow-brown instead of a flat stain
  float g=vn(p*2.7)*.5+vn(p*6.1+4.)*.5;float f=clamp(cov*(.35+1.9*g*smoothstep(.25,.7,g))*1.25,0.,.8);vec3 fc=mix(vec3(.27,.17,.055),vec3(.40,.29,.085),vn(p*1.3+2.));return mix(c,mix(base,fc,f),far);}`;
// Relief that is too small for geometry: the material collects a height in metres (rH); reliefN tilts the normal by it, and edges throw the short shadow a real step would.
// toSun: how far the shadow of 1 m of height reaches over level ground, never longer than 7 m
const RELIEF=`
#define WX_RELIEF
float rH=0.,rS=1.;
 vec2 toSun(){return uWx[9].xz/max(.14,uWx[9].y);}
 float boxD(vec2 q,vec2 h){q=abs(q)-h;return max(q.x,q.y);}
 /* a sheet with a straight edge: h metres over (or under) what lies round it; d: distance to its edge here, e: the same a shadow's length towards the sun */
 void sheet(float d,float e,float h,float w){rH+=h*(1.-smoothstep(-w,w,d));float a=smoothstep(-w,w,d),b=smoothstep(-w,w,e);rS*=1.-.5*(h>0.?a*(1.-b):(1.-a)*b)*step(.02,uWx[9].y);float lo=h>0.?d:-d;rS*=1.-clamp(abs(h)*22.,0.,.42)*step(0.,lo)*exp(-max(lo,0.)*28.);}
 vec3 reliefN(vec3 n,vec2 p,float near){vec2 a=dFdx(p),b=dFdy(p);float t=a.x*b.y-a.y*b.x,u=dFdx(rH),v=dFdy(rH);if(near<.01||abs(t)<1e-12)return n;vec2 g=vec2(u*b.y-v*a.y,v*a.x-u*b.x)/t;g*=near/max(1.,length(g)/.8);return normalize(n-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
`;
function surf(name,rep,{tint=0xffffff,rough=1,ns=1,frag='',extra=null,norm='',dull=0}={}){const m=new THREE.MeshStandardMaterial({color:tint,map:tex(name+'_Color',true,1/rep),normalMap:tex(name+'_NormalGL',false,1/rep),roughnessMap:tex(name+'_Roughness',false,1/rep),roughness:rough});m.normalScale.set(ns,ns);
 m.customProgramCacheKey=()=>'surf-'+name;m.onBeforeCompile=s=>{Object.assign(s.uniforms,extra);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;'+(name==='PavingStones042'?'\n#define PVR mat2(.9954,.0958,-.0958,.9954)\n':'')+TNOISE+LIT+RELIEF+(name==='Grass004'?'uniform sampler2D tCut;uniform vec3 uEye;':'')).replace('#include <map_fragment>','#include <map_fragment>\n'+frag).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>'+(dull?`\nroughnessFactor=mix(${dull.toFixed(2)},1.,roughnessFactor);`:'')).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+norm).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.35;material.specularColorBlended*=.35;/* the sun uses this one, the sky the other */material.specularF90=.15;')};return m}
// loose leaves standing up from the ground, only within a few metres of the eye
function looseLeaves(den){const n=5200,R=rng(8),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,.25,0, 0,0,-1, 0,.08,1, .5,.25,0],3));g.setIndex([0,2,1,1,2,3]);const a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=R();g.setAttribute('aL',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;
 const m=new THREE.MeshStandardMaterial({roughness:.8,side:2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDen:{value:den.tex},uDen:{value:den.box},tNo:den.noise});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aL;uniform sampler2D tDen;uniform vec4 uDen;varying vec3 vL;'+TNOISE).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(aL.w-.5,1.6,aL.z-.5));').replace('#include <begin_vertex>',`const float T=22.;vec2 q=mod(aL.xy*T-cameraPosition.xz,T)-T*.5;vec2 w=q+cameraPosition.xz;vec3 dn=texture2D(tDen,(w-uDen.xy)*uDen.zw).rgb;float D=dn.r*(.35+2.*fbm(w*.33+9.))*1.6*mix(.08,1.,uWx[7].w);float ok=step(fract(aL.z*7.7+aL.w*3.1),D)*smoothstep(T*.5,T*.38,length(q))*step(.08,abs(dn.b-.5)-.4);
 float an=aL.z*6.283,ti=(aL.w-.5)*1.1;vec3 v=position*vec3(1.,.8+aL.w,1.)*(.026+.02*fract(aL.w*5.3));v.y+=v.z*ti*.6;v.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*v.xz;vec3 transformed=vec3(w.x,step(.5,dn.b)*.135+.012,w.y)+v*ok;
 float h=fract(aL.z*13.7);vL=h<.4?vec3(.52,.34,.07):h<.7?vec3(.36,.2,.06):h<.88?vec3(.21,.12,.05):vec3(.44,.38,.12);`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <map_fragment>','diffuseColor.rgb=vL;')};const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;return o}
// big sheets are cut into tiles so that what lies behind the rider is not drawn
function tiles(m,T=480){const g=m.geometry,p=g.attributes.position.array,ix=g.index.array,B=new Map(),O=new THREE.Group();for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,k=Math.floor((p[a]+p[b]+p[c])/3/T)+','+Math.floor((p[a+2]+p[b+2]+p[c+2])/3/T);let l=B.get(k);if(!l)B.set(k,l=[]);l.push(ix[i],ix[i+1],ix[i+2])}
 for(const l of B.values()){const q=new THREE.BufferGeometry(),map=new Map(),ni=l.map(v=>{let n=map.get(v);if(n===undefined)map.set(v,n=map.size);return n}),src=[...map.keys()];for(const n in g.attributes){const A=g.attributes[n],s=A.itemSize,d=new Float32Array(src.length*s);src.forEach((v,i)=>{for(let c=0;c<s;c++)d[i*s+c]=A.array[v*s+c]});q.setAttribute(n,new THREE.BufferAttribute(d,s))}q.setIndex(ni);const o=new THREE.Mesh(q,m.material);o.receiveShadow=m.receiveShadow;o.renderOrder=m.renderOrder;O.add(o)}return O}
export function createGround(W){shrubs.length=0;(W.shrubs||[]).forEach((b,i)=>shrubs.push({x:b[0],z:b[1],h:b[2],tone:b[3],kind:'shrub',seed:50000+i}));
 const G=new THREE.Group(),den=densityMap(W);
 const tc=new THREE.Texture(),tm=new THREE.Texture();for(const t of[tc,tm]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8}tc.colorSpace=THREE.SRGBColorSpace;bakeLitter(tc,tm);
 GROUND_DEN.tex=den.tex;GROUND_DEN.box=den.box;den.noise=GROUND_NOISE;den.noise.value??=noiseTile();GROUND_LEAF.value=tc;GROUND_LEAFM.value=tm;const leaf={tNo:den.noise,tDirt:{value:tex('Ground037_Color')},tLit:{value:tc},tLitM:{value:tm},tDen:{value:den.tex},uDen:{value:den.box}};
 G.add(flat(W.road,0,surf('Asphalt031',3.1,{tint:0xb9b7b4,rough:.95,dull:.62,/* the picture is half glossy: towards the sun the road went white */extra:leaf,frag:`{float a=fbm(vG*.08),b=fbm(vG*.9),px=max(length(dFdx(vG)),length(dFdy(vG))),fi=1.-smoothstep(.012,.08,px);float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(1.05,1.02,.90),.88)*1.2;/* old asphalt bleached by the sun: grey, a little warm */diffuseColor.rgb*=.74+.4*a+.12*b;vec4 lane=texture2D(tDen,(vG-uDen.xy)*uDen.zw);float dust=1.-lane.a,worn=wornBy(lane.g),oil=max(0.,mix((lane.g-.078)*3.,(lane.g-.392)*1.64,smoothstep(.29,.38,lane.g)));
  // light grit in dark tar, dusty where nobody drives
  float g1=vn(vG*83.),g2=vn(vG*37.+9.);diffuseColor.rgb*=1.+fi*(.5*step(.74,g1)-.16*step(g2,.3));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.2,.16),.3*smoothstep(.5,.8,fbm(vG*.31+20.)));
  // cuttings filled again: rectangles of younger asphalt with a seam of tar round them
  float ne=1.-smoothstep(.012,.035,px),ew=max(.006,px*1.2);vec2 su=toSun();rH=.055*(b-.5)*(.4+.6*worn)+.10*(a-.5)-.018*smoothstep(.1,.9,oil)*worn;{float rs=rH-.10*(a-.5),lw=smoothstep(.0,-.020,rs)*(.35+.65*worn)*(1.-smoothstep(.05,.2,px));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.265,.21),.22*lw*(.6+.8*b));diffuseColor.rgb*=1.-1.6*clamp(rs*5.,-.03,.10)*(1.-smoothstep(.05,.2,px));/* in August dust lies in the dips, the high places are rubbed dark by tyres */}
  /* the top layer has come off in irregular flakes, one finger deep: 3 % of the asphalt of an old yard, 1 % of a small street, next to nothing on an avenue. Inside lies the coarser layer: dark binder with single stones, on the whole as bright as the road */
  {vec2 fp=vG+vec2(4.,1.7);float fw=.16*(worn-1.)+.22*(a-.5),fl=.70*vn(fp*1.7)+.30*vn(fp*6.3)+.16*(vn(fp*19.)-.5)+fw,fk=smoothstep(.795,.82,fl);if(fk>0.){float st=smoothstep(.50,.62,vn(vG*58.)),nr=1.-smoothstep(.006,.02,px);rH-=.007*fk*ne;rH+=.0035*st*fk*nr*ne;
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*.97,mix(diffuseColor.rgb*.60,vec3(.20,.19,.175)*(.65+.9*vn(vG*31.)),st),nr),.9*fk);vec2 fq=fp+su*.012;float fo=smoothstep(.795,.82,.70*vn(fq*1.7)+.30*vn(fq*6.3)+.16*(vn(fq*19.)-.5)+fw);rS*=1.-.45*fk*(1.-fo)*ne*step(.02,uWx[9].y);}}/* it has sunk and swollen; wheels have pressed it down */
  vec2 pc=vG/vec2(11.3,7.7),pi=floor(pc);float ph=h21(pi);if(ph>.58&&ph>.96-.38*wornBy(textureLod(tDen,((pi+.5)*vec2(11.3,7.7)-uDen.xy)*uDen.zw,0.).g)){vec2 q=(fract(pc)-.5)*vec2(11.3,7.7),hs=vec2(1.1+3.4*fract(ph*37.),.5+1.9*fract(ph*91.));float an=-.0958+(fract(ph*13.)-.5)*.07;/* along the streets */mat2 rm=mat2(cos(an),-sin(an),sin(an),cos(an));q=rm*q;float d=/* sawn, so the edge is straight */boxD(q,hs),hp=mix(-.028,.018,step(.42,fract(ph*53.)));if(ne>0.)sheet(d,boxD(q+rm*su*abs(hp),hs),hp*ne,ew);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(.66,1.22,step(.55,fract(ph*7.))),1.-smoothstep(-.02,.03+px,d));diffuseColor.rgb*=1.-.45*(1.-smoothstep(.006,.02+px*.7,abs(d)))*(1.-smoothstep(.1,.5,px));}
  // trenches of pipes and cables, filled again: long strips along the street and right across it
  {vec2 g=mat2(.9954,.0958,-.0958,.9954)*vG,s=vec2(17.,53.),pj=g/s,pk=floor(pj);float r=h21(pk+5.3);if(r>.45){vec2 q=(fract(pj)-.5-(vec2(fract(r*51.),fract(r*77.))-.5)*.4)*s,hs=r>.8?vec2(6.2,.5):vec2(.45,8.+9.*fract(r*23.));float d=boxD(q,hs),hp=-.008-.026*fract(r*61.)*worn;/* a trench settles */if(ne>0.)sheet(d,boxD(q+mat2(.9954,.0958,-.0958,.9954)*su*-hp,hs),hp*ne,ew);
   diffuseColor.rgb*=mix(1.,mix(.72,1.13,step(.5,fract(r*9.))),1.-smoothstep(-.02,.03+px,d));diffuseColor.rgb*=1.-.4*(1.-smoothstep(.005,.018+px*.7,abs(d)))*(1.-smoothstep(.1,.5,px));}}
  // what drips between the wheels, darkest where cars stand; dust that nobody drives away from the kerb (both from the picture of the ground, city/ground.js)
  diffuseColor.rgb*=1.-.36*oil*(.35+.9*fbm(vG*.45+33.))-.2*oil*smoothstep(.66,.74,vn(vG*2.9))*fi;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.26,.205),clamp(1.5*dust*(.35+.9*fbm(vG*.7+11.)),0.,.7));
  // cracks: thin and angular, along the street and across it; where the ground gave way a net of small blocks. Yards have the most, avenues little
  float zone=smoothstep(.50,.62,fbm(vG*.06+40.)+(worn-.55)*.24);vec2 cg=mat2(.9954,.0958,-.0958,.9954)*vG;float tar=tarLine(cg,worn*.8);cg=kink(cg);
  float cr=min(crack(cg,vec2(2.9,1.3),.38,3.,.16),crack(cg.yx,vec2(8.3,1.1),.1,17.,.2));diffuseColor.rgb*=1.-.5*zone*(1.-smoothstep(.003,.007+px*.7,cr))*min(1.,.2+.012/max(px,.001))*(1.-smoothstep(.06,.3,px));rH-=.016*zone*ne*(1.-smoothstep(.002,.022+px,cr));rS*=1.-.22*zone*ne*(1.-smoothstep(.003,.045+px,cr));/* the edges of a crack are worn round */
  float net=crackNet(cg);diffuseColor.rgb*=1.-.42*step(.5,worn)*smoothstep(.69,.74,fbm(vG*.23+70.)+(worn-1.)*.1)*(1.-smoothstep(.002,.006+px*.6,net))*fi;rH-=.007*step(.5,worn)*smoothstep(.69,.74,fbm(vG*.23+70.)+(worn-1.)*.1)*ne*(1.-smoothstep(.002,.012+px,net));
  // cracks closed with hot tar: straight lines, along or across
  diffuseColor.rgb*=1.-.5*(1.-smoothstep(.018,.03+px*.7,tar))*min(1.,.25+.04/max(px,.001))*(1.-smoothstep(.08,.4,px));
  // a manhole now and then
  vec2 mc=vG/29.,mi=floor(mc);if(h21(mi+3.7)>.55){vec2 q=(fract(mc)-.5-(vec2(h21(mi),h21(mi+9.))-.5)*.7)*29.;float r=length(q);float in0=1.-smoothstep(.31,.32+px,r);if(r<1.6&&ne>0.){float k=.012+.03*h21(mi+21.);/* the lid lies lower than the road, the asphalt round it has gone down with it */rH-=k*.5*ne*(1.-smoothstep(.36,.95,r));sheet(r-.33,length(q+su*k*.6)-.33,-k*.6*ne,ew);}vec2 w=abs(fract(q/.07)-.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.085,.075)*(.75+.5*step(.28,max(w.x,w.y))*fi),in0);diffuseColor.rgb*=1.-.5*(1.-smoothstep(.0,.03+px,abs(r-.34)));diffuseColor.rgb*=1.-.22*(1.-smoothstep(.36,.62,r))*step(.35,r);}
  diffuseColor.rgb*=mix(1.,rS,ne);diffuseColor.rgb=litter(diffuseColor.rgb,vG,1.25);}`,norm:'normal=reliefN(normal,vG,1.);'})));
 G.add(flat(dipped(W,W.pave),.13,surf('PavingStones042',2.2,{tint:0xd2ccc4,rough:1,ns:.12,extra:leaf,frag:`{// concrete pavers of 20 x 10 cm, grey with rows of red or yellow, some sunk, sand in the joints
  float px=max(length(dFdx(vG)),length(dFdy(vG))),fi=1.-smoothstep(.012,.05,px);vec2 q=PVR*vG,p=q/vec2(.2,.1);float row=floor(p.y);p.x+=.5*mod(row,2.);vec2 id=vec2(floor(p.x),row),f=fract(p)*vec2(.2,.1);float jo=min(min(f.x,.2-f.x),min(f.y,.1-f.y));
  vec2 wq=max(vec2(length(vec2(dFdx(q.x),dFdy(q.x))),length(vec2(dFdx(q.y),dFdy(q.y)))),1e-4),lv2=clamp(log2(wq/vec2(.13,.065)),0.,6.),l0=floor(lv2),lt=lv2-l0;float amp=pow(2.,-.33*(lv2.x+lv2.y));
  float tn=mix(mix(pav(q,l0),pav(q,l0+vec2(1.,0.)),lt.x),mix(pav(q,l0+vec2(0.,1.)),pav(q,l0+1.),lt.x),lt.y),reg=vn(floor(vec2(id.x+.5-.5*mod(row,2.),row+.5)*vec2(.2,.1)/56.)*3.1);/* one kind of stone for a whole block of houses: every 14 m a new one met in a straight line across the pavement */vec3 c=reg>.62?vec3(.34,.2,.15):reg>.34?vec3(.335,.325,.31):vec3(.35,.31,.245);/* a band is three whole courses, never a line through the stones; smaller than a pixel it goes over into its mean */float bw=max(wq.y*10.,.02),by=fract(q.y/2.4)*24.,band=mix(clamp((by-21.)/bw+.5,0.,1.)*clamp((24.-by)/bw+.5,0.,1.),.125,smoothstep(1.2,2.4,wq.y));c=mix(c,reg>.62?vec3(.33,.32,.3):vec3(.29,.16,.12),band*.8);${PAVED}
  c*=(1.+.32*(tn-.5)*amp)*(1.+.28*(vn(vG*41.)-.5)*fi);float old=smoothstep(.40,.58,fbm(vG*.09+60.)),sand=smoothstep(.42,.66,vn(vG*1.7+30.));vec2 su=PVR*toSun();float ne=1.-smoothstep(.012,.04,px);
  {float vx=(1.-smoothstep(.05,.14,wq.x))*(1.-smoothstep(.04,.11,wq.y)),vy=1.-smoothstep(.035,.09,wq.y),jx=(1.-smoothstep(.002,.006+wq.x*.6,min(f.x,.2-f.x)))*min(1.,.014/wq.x),jy=(1.-smoothstep(.002,.006+wq.y*.6,min(f.y,.1-f.y)))*min(1.,.014/wq.y);
   c=mix(c,mix(c*.45,vec3(.36,.31,.23),sand*(.4+.6*old)),max(jx*vx,jy*vy)+.04*(1.-vx)+.08*(1.-vy));/* what is no longer drawn is still there in the mean */}
  if(ne>0.){float gone=step(.9965-.006*old,h21(HWRAP(id)+31.)),lv=(tn-.5)*.03*(.3+old)-.035*gone;vec2 o=q+su*.012,po=o/vec2(.2,.1);float ro=floor(po.y);po.x+=.5*mod(ro,2.);vec2 io=vec2(floor(po.x),ro);float lo=(h21(HWRAP(io)*.37)-.5)*.03*(.3+old)-.035*step(.9965-.006*old,h21(HWRAP(io)+31.));/* the neighbour towards the sun: higher, so its shadow lies here */
   c=mix(c,vec3(.30,.255,.18)*(.8+.4*vn(vG*60.)),gone*ne);c*=1.-.55*ne*smoothstep(.0015,.006,lo-lv)*step(.02,uWx[9].y);
   float br=h21(HWRAP(id)+77.);if(br>.985-.05*old){float x=f.x-.1+(br-.96)*1.5+(f.y-.05)*(fract(br*71.)-.5)*1.6;c*=1.-.55*ne*(1.-smoothstep(.001,.003+px*.6,abs(x)));}
   float ch=min(f.x,.2-f.x)+min(f.y,.1-f.y);c*=1.-.35*ne*step(.72,h21(HWRAP(id)+floor(f/vec2(.1,.05))*3.+51.))*(1.-smoothstep(.012,.016+px,ch));/* corners knocked off */}
  c*=1.+(.3+old)*.34*(tn-.5)*amp;rH=.24*(fbm(vG*.42+15.)-.5)*(.2+old);{float lw=smoothstep(.0,-.016,rH);c=mix(c,vec3(.31,.27,.205),.4*lw*(1.-smoothstep(.08,.3,px)));c*=1.+clamp(rH*6.,-.14,.14)*(1.-smoothstep(.08,.3,px));}c*=.72+.5*fbm(vG*.17);c=mix(c,vec3(.27,.23,.18),.35*smoothstep(.5,.78,fbm(vG*.45+12.)));/* worn and stained where people stand */float wr=1.-texture2D(tDen,(vG-uDen.xy)*uDen.zw).a;if(wr>.02){c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.98,.93,.86),wr*.55)*(1.-.22*wr);float sp=vn(vG*3.7+8.);c*=1.-.3*wr*smoothstep(.72,.78,sp);}diffuseColor.rgb=litter(c,vG,.75);}`,
  norm:`{float px=max(length(dFdx(vG)),length(dFdy(vG)));if(px<.12){vec2 q=PVR*vG,p=q/vec2(.2,.1);float row=floor(p.y);p.x+=.5*mod(row,2.);vec2 id=vec2(floor(p.x),row),f=fract(p)*vec2(.2,.1),e=vec2(1.-smoothstep(0.,.012,f.x),1.-smoothstep(0.,.012,f.y))-vec2(1.-smoothstep(0.,.012,.2-f.x),1.-smoothstep(0.,.012,.1-f.y));vec2 ti=(vec2(h21(HWRAP(id)),h21(HWRAP(id)+7.))-.5)*(.10+.26*smoothstep(.40,.58,fbm(vG*.09+60.)));vec2 g=(-e*.55+ti)*(1.-smoothstep(.01,.03,px));normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);normal=reliefN(normal,vG,1.-smoothstep(.03,.12,px));}}`})));
 G.add(flat(dipped(W,W.grass),.13,surf('Grass004',2.4,{tint:0xffffff,ns:.8,dull:.74,/* the scan is of wet grass: dry it glittered like snow against the sun */extra:{...leaf,tCut:cutting.tCut,uEye:cutting.uEye},frag:CUTOUT+`{vec3 gr=diffuseColor.rgb;float lum=dot(gr,vec3(.3,.6,.1));gr=dryLawn(gr,vG);
  vec3 dr=texture2D(tDirt,vG/2.3).rgb;float dl=dot(dr,vec3(.33));dr=mix(vec3(dl),dr,.45)*vec3(.62,.52,.40);float so=texture2D(tDen,(vG-uDen.xy)*uDen.zw).g;
  // soil shows through where the turf is thin: the blades themselves shape the edge
  float th=fbm(vG*.13)*.85+so*.42+vn(vG*2.6)*.16+vn(vG*7.)*.1;float d=smoothstep(.57,.73,th+(.09-lum)*1.3);diffuseColor.rgb=mix(gr,dr,d*.9);
  // trodden paths: pale hard earth, the grass eats into the edges
  float wr=1.-texture2D(tDen,(vG-uDen.xy)*uDen.zw).a;if(wr>.02){float tp=smoothstep(.3,.5,wr+.3*(fbm(vG*.8+50.)-.5)+.2*(vn(vG*5.)-.5)+(.09-lum)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dr,vec3(.33,.27,.2),.55)*(1.05+.3*vn(vG*3.1)-.12*step(.8,vn(vG*23.))),tp*.96);}
  {float px=max(length(dFdx(vG)),length(dFdy(vG))),ne=1.-smoothstep(.008,.03,px),ea=max(d,smoothstep(.25,.5,wr))*ne;if(ea>.02){float c1=vn(vG*11.),c2=vn(vG*29.+3.),c3=smoothstep(.72,.8,vn(vG*17.+40.));rH=ea*(.016*c1+.007*c2+.010*c3);diffuseColor.rgb*=1.+ea*(.34*(c1-.5)+.3*(c2-.5)+.22*c3);}}
  /*LOW*/
  // the blades of the scan throw a short shadow away from the sun, near the eye: the brighter ones are the higher ones
  float gp=max(length(dFdx(vG)),length(dFdy(vG)));if(gp<.02){vec2 to=uWx[9].xz/max(.25,uWx[9].y);to*=min(1.,2.2/max(length(to),.01));float hi=dot(texture2D(map,vMapUv+vec2(to.x,-to.y)*.0028).rgb,vec3(.3,.6,.1));diffuseColor.rgb*=1.-clamp((hi-lum)*1.1,-.06,.2)*(1.-smoothstep(.006,.02,gp));}
  diffuseColor.rgb=litter(diffuseColor.rgb,vG,1.45);}`,norm:'normal=reliefN(normal,vG,1.);'})));
 G.add(looseLeaves(den));
 const conc=new THREE.MeshStandardMaterial({map:tex('Concrete034_Color',true,.5),normalMap:tex('Concrete034_NormalGL',false,.5),color:0xc4c0b8,roughness:.95,side:2});conc.onBeforeCompile=barMaterial;
 const ar=flat(W.aryk,-.42,new THREE.MeshStandardMaterial({color:0x4a4436,roughness:.35,map:tex('Ground037_Color',true,.5)}));G.add(ar);
 const e=new Geo(),strip=(r,y0,y1,w,up)=>{const n=r.length/2;let s=0;for(let i=0;i<n-1;i++){const ax=r[2*i],az=r[2*i+1],bx=r[2*i+2],bz=r[2*i+3],L=Math.hypot(bx-ax,bz-az);if(L<.01)continue;const nx=-(bz-az)/L,nz=(bx-ax)/L,ya=y1+(up?up(ax,az):0),yb=y1+(up?up(bx,bz):0);if(!up&&centreBar(W.cuts,e,ax,az,bx,bz,nx,nz,y0,y1,w,s)){s+=L;continue}e.quad([ax,y0,az],[bx,y0,bz],[bx,yb,bz],[ax,ya,az],[nx*BAR,0,nz*BAR],[s,0,s+L,0,s+L,y1-y0,s,y1-y0]);if(w)for(const g of[1]){const ox=-nx*w*g,oz=-nz*w*g;e.quad([ax,ya,az],[bx,yb,bz],[bx+ox,yb,bz+oz],[ax+ox,ya,az+oz],[0,BAR,0],[s,0,s+L,0,s+L,w,s,w])}s+=L}};
 for(const r of W.roadEdge)strip(r,0,.165,.17);for(const r of W.arykEdge)strip(r,-.42,.17,-.13);for(const r of W.square?.kerbs||[])strip(r,0,.165,.17,W.square.up);/* src/square/ground.js */
 if(W.at)for(const r of centreSeams(W,W.at).kerb)strip(r,GARDEN.foot,GARDEN.top,GARDEN.w);
 const mk=new Geo();centreBars(W,e,mk);
 const em=new THREE.Mesh(e.build(),conc);em.receiveShadow=true;G.add(em);
 // markings
 const paint=new THREE.MeshStandardMaterial({color:0xd9d7cf,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,transparent:true,depthWrite:false,forceSinglePass:true/* flat */});
 const Q=(x,z,ux,uz,l,w)=>{const a=ux*l/2,b=uz*l/2,c=-uz*w/2,d=ux*w/2,y=.012;mk.quad([x-a+c,y,z-b+d],[x+a+c,y,z+b+d],[x+a-c,y,z+b-d],[x-a-c,y,z-b-d],[0,1,0],[x-a+c,z-b+d,x+a+c,z+b+d,x+a-c,z+b-d,x-a-c,z-b-d])};
 for(let i=0;i<W.marks.length;i+=4)Q(W.marks[i],W.marks[i+1],W.marks[i+2],W.marks[i+3],1.02,.13);
 for(const[x,z,ux,uz,w]of W.zebra)for(let o=-w/2+.5;o<w/2-.2;o+=1)Q(x-uz*o,z+ux*o,ux,uz,4,.5);
 paint.customProgramCacheKey=()=>'paint';paint.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <beginnormal_vertex>','vYe=step(.3,normal.x)-step(.3,-normal.x)+step(.9,normal.x);vTa=vec2(step(.9,-normal.x),normal.z);vec3 objectNormal=vec3(0.,1.,0.);').replace('varying vec2 vG;','varying vec2 vG;varying float vYe;varying vec2 vTa;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;varying float vYe;varying vec2 vTa;'+NOISE).replace('#include <map_fragment>','{float gr=vn(vG*31.)*.5+vn(vG*67.)*.5;if(vTa.x>.5){/* a patch, a tarred seam, the track of wheels: the road shows through, vTa.y says how little */diffuseColor.rgb=vec3(.036,.035,.034)*(.8+.4*gr);diffuseColor.a*=vTa.y*(.72+.5*fbm(vG*1.7));}else{diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(.62,.38,.05),max(vYe,0.)),vec3(.05,.19,.1),max(-vYe,0.))*(.72+.36*gr);if(vYe>1.5){vec2 p=fract(vG*20.)-.5;float r=length(p);diffuseColor.rgb=vec3(.85,.51,.035)*(.91+.15*gr+(.16-p.y)*(1.-smoothstep(.20,.29,r))*(1.-smoothstep(.01,.04,length(fwidth(vG))))); }else diffuseColor.a*=.93*smoothstep(.2,.5,fbm(vG*2.3)+.25*vn(vG*.2)+.22*(gr-.5));}}')};
 const mm=new THREE.Mesh(mk.build(),paint);mm.material.side=2;mm.receiveShadow=true;G.add(mm);
 for(const m of[...G.children])if(m.isMesh&&m.geometry.index&&m.geometry.index.count>9000&&!m.geometry.isInstancedBufferGeometry){G.remove(m);G.add(tiles(m))}
 return G}
