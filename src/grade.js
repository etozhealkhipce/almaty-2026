// The camera of the whole game: contact shade, exposure, one tone curve and one grade for every place and hour. Replaces OutputPass, reads the finished
// picture and its depth, writes the canvas. What depends on the hour comes from setLight (light.js) through `look`; nothing here knows a place.
//
// Passes (w x h = pixels of the canvas):
//   eye     1 x 1          64 taps: how bright the picture is, slowly followed, as an eye or a phone does
//   shade   w/2 x h/2      12 taps (high 20): how much of the sky the things within a metre or two hide; blur: 16 taps. Not in 'low'
//   final   w x h          5 taps, with shade 10. It takes the glow (bloom) in as well, which saves the pass that blended it into the 4x MSAA picture.
//                          In the rain, on wet ground only: about 17 taps of depth and 9 of the picture for its reflection (not in 'low', there the painted sky stays)
import * as THREE from 'three';import {Pass,FullScreenQuad} from 'three/addons/postprocessing/Pass.js';import {look,wx,sunDir} from './light.js';
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
/** metres in front of the lens; uZ = two numbers of the projection matrix, taken together before the subtraction so that nothing is lost far away */
const DEPTH='uniform highp sampler2D tDepth;uniform vec4 uZ;float dist(float d){return uZ.x/(d-uZ.y);}\n';
const PACK='vec2 packZ(float z){float v=clamp(z/260.,0.,1.)*255.;return vec2(floor(v)/255.,fract(v));}float unpackZ(vec2 p){return(p.x*255.+p.y)/255.*260.;}\n';
const EYE=`uniform sampler2D tPic,tOld;uniform float uK;varying vec2 vU;void main(){float s=0.,n=0.;for(int j=0;j<8;j++)for(int i=0;i<8;i++){vec2 u=(vec2(i,j)+.5)/8.;
 float w=mix(1.,.45,smoothstep(.25,.62,length(u-vec2(.5,.45))))*(u.y>.86?.4:1.);s+=w*log2(clamp(dot(texture2D(tPic,u).rgb,vec3(.2126,.7152,.0722)),.0015,6.)+.002);n+=w;}
 float o=texelFetch(tOld,ivec2(0),0).r;s/=n;gl_FragColor=vec4(uK>=1.?s:mix(o,s,uK),0.,0.,1.);}`;
const SHADE=DEPTH+PACK+`uniform vec2 uTan,uRes;varying vec2 vU;
 vec3 at(ivec2 p){p=clamp(p,ivec2(0),ivec2(uRes)-1);float z=dist(texelFetch(tDepth,p,0).r);return vec3(((vec2(p)+.5)/uRes*2.-1.)*uTan*z,-z);}
 void main(){ivec2 p=ivec2(gl_FragCoord.xy)*2;vec3 P=at(p);float z=-P.z;if(z>=185.){gl_FragColor=vec4(1.,packZ(z),1.);return;}
  float R0=1.25+.022*z,p0=min(R0/(z*uTan.y)*.5*uRes.y,.17*uRes.y),o=0.;if(p0<=2.){gl_FragColor=vec4(1.,packZ(z),1.);return;}
  // the flatter of the two neighbours on each axis: no dark rims round things
  ivec2 e=ivec2(uRes)-2;vec3 a=at(p+ivec2(1,0))-P,b=P-at(p-ivec2(1,0)),c=at(p+ivec2(0,1))-P,d=P-at(p-ivec2(0,1));vec3 N=normalize(cross(p.x<1||p.x<e.x&&abs(a.z)<abs(b.z)?a:b,p.y<1||p.y<e.y&&abs(c.z)<abs(d.z)?c:d));
  // Rotate once per tap instead of evaluating a new sine and cosine; the spiral and its 16 phases stay the same.
  ivec2 q=ivec2(gl_FragCoord.xy)&3;float r=float((q.x*5+q.y*7+(q.x^q.y)*3)&15)/16.,t=r*6.2832;
  vec2 dir=vec2(cos(t),sin(t));const float C=cos(2.39996),S=sin(2.39996);const mat2 turn=mat2(C,S,-S,C);
  float keep=1.-smoothstep(80.,120.,z),weight=0.;
  for(int i=0;i<TAPS;i++){vec2 axis=dir;dir=turn*dir;float w=(i&2)==0?1.:keep;if(w<=0.)continue;
   float g=(i&1)==0?1.:.3,R=R0*g,k=(float(i)+r+.3)/float(TAPS);vec3 v=at(p+ivec2(axis*max(p0*g*k*sqrt(k),1.5+float(i)*.25)))-P;
   float l=dot(v,v),f=max(0.,1.-l/(R*R));o+=w*f*max(0.,dot(v,N)-.01-.0014*z)/(sqrt(l)+.02);weight+=w;}
  float s=clamp(1.-o*3.4/weight,0.,1.);s*=mix(s,1.,.35);gl_FragColor=vec4(mix(s,1.,smoothstep(70.,185.,z)),packZ(z),1.);}`;
const BLUR=PACK+`uniform sampler2D tShade;varying vec2 vU;void main(){ivec2 p=ivec2(gl_FragCoord.xy),m=textureSize(tShade,0)-1;vec4 c=texelFetch(tShade,p,0);float z=unpackZ(c.gb),s=0.,n=0.;
 for(int j=-2;j<2;j++)for(int i=-2;i<2;i++){vec4 t=texelFetch(tShade,clamp(p+ivec2(i,j),ivec2(0),m),0);float w=1./(1.+pow(abs(unpackZ(t.gb)-z)/(.05+.02*z),2.)*6.);s+=t.r*w;n+=w;}gl_FragColor=vec4(s/n,c.gb,1.);}`;
/** the curve: a straight middle, a soft shoulder (a pale sky keeps its blue) and a toe that keeps the depth of the leaves. After Uchimura's curve (2017) */
const CURVE=`uniform vec4 uC,uD;vec3 curve(vec3 x){const float L=.30;float M=uC.x,C=uC.y,l0=(1.-M)*L,S0=M+l0,C2=1./(1.-S0);vec3 w0=1.-smoothstep(0.,M,x),w2=step(S0,x);
 return M*pow(max(x,1e-6)/M,vec3(C))*w0+x*(1.-w0-w2)+(1.-(1.-S0)*exp(-C2*(x-S0)))*w2;}\n`;
const FINAL=DEPTH+PACK+CURVE+`uniform sampler2D tPic,tShade,tGlow;uniform float uGlow,uShade,uTick;uniform vec3 uLow,uHigh,uSky;uniform vec4 uL,uUp;uniform vec2 uTan;varying vec2 vU;flat varying float vE;
 void main(){vec4 pic=texture2D(tPic,vU);vec3 c=max(pic.rgb,0.);
  #ifdef PHONE
   // a phone: its noise filter wipes the faintest detail (asphalt, far leaves), then it draws the edges that are left a little too sharp
   {vec2 q=vec2(textureSize(tPic,0)),o=max(1.,q.y/1100.)/q;
    vec3 a=(max(texture2D(tPic,vU+o*vec2(1.,.4)).rgb,0.)+max(texture2D(tPic,vU-o*vec2(1.,.4)).rgb,0.)+max(texture2D(tPic,vU+o*vec2(-.4,1.)).rgb,0.)+max(texture2D(tPic,vU-o*vec2(-.4,1.)).rgb,0.))*.25;
    vec3 b=(max(texture2D(tPic,vU+o*vec2(2.6,1.)).rgb,0.)+max(texture2D(tPic,vU-o*vec2(2.6,1.)).rgb,0.)+max(texture2D(tPic,vU+o*vec2(-1.,2.6)).rgb,0.)+max(texture2D(tPic,vU-o*vec2(-1.,2.6)).rgb,0.))*.25;
    const vec3 Y=vec3(.2126,.7152,.0722);float la=dot(a,Y),lb=dot(b,Y),d=abs(dot(c,Y)-lb)/(lb+.02);c=mix(a,c,mix(.45,.8,smoothstep(.05,.30,d)));
    float e=(dot(c,Y)*.5+la*.5-lb)/(lb+.05);c*=1.+clamp(e*.38,-.10,.16);}
  #else
  if(uD.x>0.)c=mix(c,min(max(texture2D(tPic,vU+.5/vec2(textureSize(tPic,0))).rgb,0.),c*2.+.05),uD.x);/* half a pixel of softness, never over a wet or a glowing edge */
  #endif
 
  #ifdef SHADE
   float z=dist(texture2D(tDepth,vU).r);if(z<188.){ivec2 m=textureSize(tShade,0)-1;vec2 f=vU*vec2(m+1)-.5;ivec2 i=ivec2(floor(f));f=fract(f);float s=0.,n=0.;
    for(int k=0;k<4;k++){ivec2 o=ivec2(k&1,k>>1);vec4 t=texelFetch(tShade,clamp(i+o,ivec2(0),m),0);float w=(o.x==1?f.x:1.-f.x)*(o.y==1?f.y:1.-f.y)+.02;w/=1.+pow(abs(unpackZ(t.gb)-z)/(.05+.02*z),2.)*6.;s+=t.r*w;n+=w;}
    // what the sun hits or what glows keeps most of its light, the light of the sky is what is missing in a corner; brown rather than black, the ground throws some back
    if(uShade>1.5){gl_FragColor=vec4(vec3(s/n),1.);return;}/* __g.grade.show=true: the contact shade alone */
    float l=dot(c,vec3(.2126,.7152,.0722))*vE,q=(1.-s/n)*uShade*mix(1.,.35,smoothstep(.25,1.1,l));c*=1.-q*vec3(.94,.97,1.);}
  #endif
  #ifdef SHADE
   // wet ground: what stands behind it in this very picture, turned upside down. The ray goes in 16 growing steps over the depth and stops at the first thing; colours smeared upwards, as a rough wet road does
   if(uUp.w>.01){float m=min(1.,-pic.a);if(m>.003){vec3 P=vec3((vU*2.-1.)*uTan*z,-z),R=reflect(normalize(P),uUp.xyz);float t=.36,t0=0.,known=1.;vec2 g=vU;
    for(int i=0;i<16;i++){vec3 q=P+R*t;vec2 n=q.xy/(max(.1,-q.z)*uTan)*.5+.5;if(q.z>-.1||n.x<0.||n.x>1.||n.y>1.){known=0.;break;}g=n;float b=-q.z-dist(texture2D(tDepth,n).r);
     if(b>.02+.01*t&&b<.5+.5*t){float lo=t0,hi=t;for(int k=0;k<3;k++){float h=(lo+hi)*.5;q=P+R*h;n=q.xy/(-q.z*uTan)*.5+.5;if(-q.z>dist(texture2D(tDepth,n).r))hi=h;else lo=h;}q=P+R*hi;g=q.xy/(-q.z*uTan)*.5+.5;t=hi;break;}t0=t;t*=1.47;}
    // Over the edge only the sky fallback contributes; do not read nine colours just to multiply them by zero.
    float e=known*smoothstep(0.,.05,g.x)*smoothstep(1.,.95,g.x)*smoothstep(1.,.88,g.y);vec3 sky=uSky*.5;
    if(e>0.){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=.003+.012*min(1.,t/z);vec3 s=vec3(0.);
     for(int k=0;k<9;k++)s+=min(texture2D(tPic,vec2(g.x,min(.998,g.y+(float(k)-4.+(j-.5)*.6)*w))).rgb,vec3(4.))*(5.-abs(float(k)-4.));s/=25.;
     // Limit saturated stop lights in the reflection only, not amber lamps or the signal itself.
     s.r-=uD.w*max(0.,s.r-2.*max(s.g,s.b)-.10);sky=mix(sky,s,e);}c=mix(c,sky,m);}}
  #endif
  #ifdef GLOW
   c+=texture2D(tGlow,vU).rgb*uGlow;
  #endif
  c=curve(c*vE);{float nt=uD.w;/* night tone: a soft shoulder squeezes white peaks and keeps the hue, a gentle contrast keeps the deepest shade anchored and opens the dark middle; the curve toe in uC.y lifts the shadows */if(nt>0.){float q=dot(c,vec3(.2126,.7152,.0722));c/=1.+nt*.26*smoothstep(.32,.92,q);q=dot(c,vec3(.2126,.7152,.0722));c*=1.+nt*.10*(smoothstep(.015,.32,q)-.5);}}c+=uD.z*vec3(1.42,.90,.80)*max(0.,1.-6.*dot(c,vec3(.3333)));float l=dot(c,vec3(.2126,.7152,.0722));{float hi=max(c.r,max(c.g,c.b)),pure=hi>0.?1.-min(c.r,min(c.g,c.b))/hi:0.;c=mix(vec3(l),c,uL.y*mix(uC.z,uC.w,smoothstep(.45,.80,pure)));}c*=mix(uLow,uHigh,smoothstep(.02,.62,l));
  #ifdef PHONE
   // several exposures in one: what is dark is opened, the bright is held back, the middle gets its contrast again; then strong clean colours, most of all sky and leaves, a little warmth, and fine noise where it is dark
   {c=max(c,0.);float m=dot(c,vec3(.2126,.7152,.0722)),p=pow(min(m,1.),.4545),t=p+.16*p*(1.-p)*(1.-p)*(1.-.5*uD.w)*2.9-.05*smoothstep(.70,1.,p)*p;t=mix(t,t*t*(3.-2.*t),.20);t+=.012*(1.-t);c*=pow(t,2.2)/max(m,1e-4);
    float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),s=hi>0.?(hi-lo)/hi:0.,cool=clamp((max(c.g,c.b)-c.r)/max(hi,1e-4)*2.5,0.,1.);m=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(m),c,1.+(.10+.13*cool)*(1.-.6*s)),0.)*vec3(1.025,1.,.972);
    vec2 g=floor(gl_FragCoord.xy/1.5);float n=fract(sin(dot(mod(g+uTick,512.),vec2(12.9898,78.233)))*43758.5453)-.5;c=max(c+n*(.10*sqrt(c)+.004)*(.10+.34*uD.w)*(1.-smoothstep(.05,.55,m)),0.);}
  #endif
  vec2 e=vU-.5;c*=1.-uL.z*dot(e,e)*dot(e,e)*4.;c=clamp(c,0.,1.);c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031308)));
  // half a step of noise: no bands in the sky and in the haze
  gl_FragColor=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*uD.y/255.,1.);}`;
export class Grade extends Pass{
 constructor(cam,bloom){super();this.needsSwap=false;/* so the composer keeps to one of its two 4x MSAA pictures */this.cam=cam;this.bloom=bloom;this.taps=12;this.at=0;this.fresh=true;
  const u=this.u={tPic:{value:null},tOld:{value:null},tEye:{value:null},tDepth:{value:null},tShade:{value:null},tGlow:{value:null},uK:{value:1},uZ:{value:new THREE.Vector4()},uTan:{value:new THREE.Vector2()},uRes:{value:new THREE.Vector2()},uGlow:{value:1},uTick:{value:0},uShade:{value:.85},uLow:{value:new THREE.Vector3(1,1,1)},uHigh:{value:new THREE.Vector3(1,1,1)},uL:{value:new THREE.Vector4(1.5,1,.35,.3)},uC:{value:new THREE.Vector4(.24,1.5,1,1)},uD:{value:new THREE.Vector4(0,1,0,0)},uSky:{value:new THREE.Vector3()},uUp:{value:new THREE.Vector4(0,1,0,0)}};this.up=new THREE.Vector3();
  const mat=(fragmentShader,vertexShader=VS,defines={})=>new THREE.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,defines,depthTest:false,depthWrite:false,toneMapped:false});
  this.m={eye:mat(EYE),shade:mat(SHADE,VS,{TAPS:12}),blur:mat(BLUR),final:mat(FINAL,`uniform sampler2D tEye;uniform vec4 uL;varying vec2 vU;flat varying float vE;void main(){vU=uv;vE=uL.x*clamp(pow(.13/exp2(texelFetch(tEye,ivec2(0),0).r),uL.w),.55,2.4);gl_Position=vec4(position.xy,0.,1.);}`,{SHADE:'',GLOW:''})};
  const rt=(w,type,format=THREE.RGBAFormat)=>new THREE.WebGLRenderTarget(w,w,{type,format,depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false});
  this.eyes=[rt(1,THREE.HalfFloatType),rt(1,THREE.HalfFloatType)];this.half=[rt(4,THREE.UnsignedByteType),rt(4,THREE.UnsignedByteType)];this.quad=new FullScreenQuad();
  // the glow is added in the final pass: its own last step would touch all four samples of the picture and resolve them a second time
  const q=bloom?._fsQuad,draw=q?.render;this.own=!!(q&&bloom.blendMaterial&&bloom.renderTargetsHorizontal);if(this.own)q.render=function(r){if(this.material!==bloom.blendMaterial)draw.call(this,r)}}
 /** the filter of the menu: the picture as an ordinary phone of today takes it */
 set film(v){const d=this.m.final.defines;if(!!v==='PHONE'in d)return;if(v)d.PHONE='';else delete d.PHONE;this.m.final.needsUpdate=true}
 /** 0 no contact shade, else the taps for a pixel of it */
 set shade(n){if(n===this.taps)return;this.taps=n;const f=this.m.final;if(!n)delete f.defines.SHADE;else{f.defines.SHADE='';this.m.shade.defines.TAPS=n;this.m.shade.needsUpdate=true}f.needsUpdate=true}
 setSize(w,h){for(const t of this.half)t.setSize(Math.max(1,w>>1),Math.max(1,h>>1))}
 draw(r,m,to){this.quad.material=m;r.setRenderTarget(to);this.quad.render(r)}
 render(r,_,pic){const u=this.u,L=look,e=this.cam.projectionMatrix.elements,now=performance.now(),dt=Math.min(5,(now-this.at)/1000),auto=r.autoClear;this.at=now;r.autoClear=false;
  u.tPic.value=pic.texture;u.tDepth.value=pic.depthTexture;u.uZ.value.set(e[14]/2,(1-e[10])/2,0,0);u.uTan.value.set(1/e[0],1/e[5]);u.uRes.value.set(pic.width,pic.height);
  // to a brighter place in half a second, into the dark in one and a half; a jump over the map or a new hour of a picture tool: at once
  u.uK.value=this.fresh?1:1-Math.exp(-dt*1.4);this.fresh=false;const[a,b]=this.eyes;u.tOld.value=a.texture;this.draw(r,this.m.eye,b);this.eyes.reverse();u.tEye.value=b.texture;
  if(this.taps){this.draw(r,this.m.shade,this.half[0]);u.tShade.value=this.half[0].texture;this.draw(r,this.m.blur,this.half[1]);u.tShade.value=this.half[1].texture}
  const glow=this.own&&this.bloom.enabled,f=this.m.final;if(glow!=='GLOW'in f.defines){if(glow)f.defines.GLOW='';else delete f.defines.GLOW;f.needsUpdate=true}if(glow)u.tGlow.value=this.bloom.renderTargetsHorizontal[0].texture;
  u.uTick.value=(u.uTick.value+37.7)%311;
  u.uLow.value.fromArray(L.low);u.uHigh.value.fromArray(L.high);u.uL.value.set(L.exposure,L.sat,.35,.3);u.uShade.value=this.show?2:L.shade;const n0=Math.max(0,(wx[6]-1)/.75),d=Math.min(1,Math.max(0,(sunDir.y-.03)/.11)),nt=Math.min(1,Math.max(n0,.8*(1-d*d*(3-2*d))));/* night tone, also at a low sun in the evening: a gentler toe opens the lower part of the curve without touching the exposure or the day */u.uC.value.set(L.mid,L.toe*(1-.14*nt),L.quiet,L.clean);u.uD.value.set(this.taps?L.soft:0,L.grain,L.lift||0,nt);
  // the plane of the street as the lens sees it, and whether it is wet at all: dry, the mirror costs one comparison
  {const p=this.up.set(-wx[28],1,-wx[29]).normalize().transformDirection(this.cam.matrixWorldInverse);u.uUp.value.set(p.x,p.y,p.z,wx[40]*wx[0]);u.uSky.value.fromArray(L.sky)}
  this.draw(r,f,this.renderToScreen?null:pic);r.autoClear=auto;if(this.bloom){this.bloom.threshold=3.3/L.exposure;this.bloom.strength=L.glow}}
 dispose(){for(const t of[...this.eyes,...this.half])t.dispose();for(const k in this.m)this.m[k].dispose();this.quad.dispose()}}
