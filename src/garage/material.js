// What the sporting bicycles, helmets and shoes are made of: one physical material with a table of surfaces (the numbers of tools/bikes/parts.mjs, MAT), paint under lacquer, carbon that shows its cloth.
// Colours are uniforms, so another paint is there at once: material.userData.paint(n). Bump comes from known slopes and the derivatives of the place, never from a computed height.
import * as THREE from 'three';
/** [colour, roughness, metal, lacquer] by number of the surface */
const SURF = [['#808080', .42, .25, 1], ['#15161a', .36, .35, .9], ['#17181a', .52, .15, .12], ['#141517', .36, .55, .25], ['#a9adb2', .3, 1, 0], ['#8f8c86', .3, .95, 0], ['#17171a', .9, 0, 0], ['#1b1a1b', .82, 0, 0], ['#17181a', .74, 0, 0], ['#16171a', .66, 0, 0], ['#141416', .6, 0, .08],
  ['#b9bfc4', .38, 0, .25], ['#808080', .4, 0, .2], ['#ff1a0a', .2, 0, .6], ['#fff2d2', .12, 0, .8], ['#8d8a84', .28, .95, 0], ['#8fa39a', .16, 0, .9], ['#17181a', .5, 0, .1], ['#b5b6b8', .26, 1, 0], ['#808080', .4, .1, .6], ['#0f1012', .5, .3, .15], ['#131417', .4, .3, .55], ['#0b0c0e', .08, .2, 1], ['#26282c', .85, 0, 0], ['#e9e8e2', .4, 0, .5], ['#808080', .34, .05, 1], ['#1b1c1f', .95, 0, 0], ['#1c1d20', .8, 0, 0], ['#17181b', .7, 0, 0], ['#808080', .36, 0, .75], ['#12161b', .05, .55, 1]];
/** paints: a, b, c = the three colours of the pattern, metal of a, tape, wall of the tyre, bottle; carbon where b is null */
export const PAINTS = {
  road: [
    { name: 'Еловый и медь', a: '#0f4a42', metal: .55, b: null, c: '#d0713a', tape: '#16181a', wall: '#1b1a1b', bottle: '#d9dcdc' },
    { name: 'Белый и янтарь', a: '#e8e6df', metal: .05, b: null, c: '#e79a1f', tape: '#ecebe6', wall: '#a87f55', bottle: '#cfd4d8' },
    { name: 'Карбон и вишня', a: null, metal: .3, b: '#7c1024', c: '#e9e7e2', tape: '#16181a', wall: '#1b1a1b', bottle: '#c4c9ce' },
  ],
};
let letters = null;
/** our own word, white on nothing: read as a mask */
function word() { if (letters) return letters; const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 128); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 italic 116px Arial Black, Arial, sans-serif'; const w = g.measureText('АЛМАТЫ').width || 600; g.save(); g.translate(512, 68); g.scale(980 / w, 1); g.fillText('АЛМАТЫ', 0, 0); g.restore(); letters = new THREE.CanvasTexture(c); letters.anisotropy = 8; return letters; }
const PARS = `
flat varying float vMat; varying vec3 vObj; varying vec2 vU; varying vec3 vON; uniform vec4 uS[31]; uniform vec4 uT[31]; uniform vec4 uGlow; uniform vec4 uDirt; uniform vec4 uInk[4]; uniform vec4 uKind; uniform sampler2D uWord;
float sR,sM,sC; vec3 sE; vec2 sD; // sD: how the surface rises to the right and upwards on the screen
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(o) fract(sin(dot(i+o,vec3(127.1,311.7,74.7)))*43758.5453)
 return mix(mix(mix(H(vec3(0,0,0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1,1,1)),f.x),f.y),f.z);}
float edge(float d){float w=fwidth(d)*.75+1e-6;return smoothstep(-w,w,d);}
/** cloth of carbon, 2 over 2, threads 1.6 mm wide: which way the thread lies that is on top, and how round it is */
vec3 twill(vec2 p){p/=.0016;vec2 i=floor(p),f=fract(p)-.5;float up=step(mod(i.x-i.y,4.),1.5);float far=clamp(length(fwidth(p))*1.4-.35,0.,1.);float r=up>.5?f.x:f.y;return vec3(up,r,1.-far);}
vec3 inkOf(int k,inout float m,inout float carbon){vec4 q=uInk[k];carbon=step(q.a,-.5);m=max(q.a,0.);return q.rgb;}
void carbonOf(vec2 p,inout vec3 c){vec3 t=twill(p);c=mix(vec3(.019,.020,.022),(t.x>.5?vec3(.030,.031,.034):vec3(.010,.0105,.012))*(1.15-1.2*t.y*t.y),t.z);vec2 g=(t.x>.5?vec2(1.,0.):vec2(0.,1.))*t.y*.55*t.z;sD+=g.x*vec2(dFdx(p.x),dFdy(p.x))+g.y*vec2(dFdx(p.y),dFdy(p.y));sR=.34;sM=.45;sC=1.;}
`;
const BODY = `
{ int K=int(vMat+.5); vec3 p=vObj; vec3 c=uS[K].rgb; sR=uS[K].a; sM=uT[K].x; sC=uT[K].y; sE=vec3(0.); sD=vec2(0.); float wear=uDirt.x, side=vON.x<0.?-1.:1.;
 vec3 aN=abs(vON); vec2 flat_=aN.x>.6?p.zy:aN.y>aN.z?p.xz:p.xy;
 if(K==0){ // paint: colour in front, a slanted edge, two thin lines, the cloth of the frame behind
  float d=uKind.x*p.z+uKind.y*p.y+uKind.z, m=0., cb=0., w=.0035; vec3 a=inkOf(0,m,cb); float mA=m,cA=cb; vec3 b=inkOf(1,m,cb); float mB=m,cB=cb; vec3 l=inkOf(2,m,cb);
  float k=edge(d), line=edge(d+.016)-edge(d+.016-w)+edge(d+.026)-edge(d+.026-w*3.);
  vec3 q=vec3(.02); vec2 keep=sD; carbonOf(flat_,q); vec2 dc=sD; sD=keep; float isC=mix(cA,cB,k);
  c=mix(mix(a,q,cA),mix(b,q,cB),k); sM=mix(mix(mA,.45,cA),mix(mB,.45,cB),k); sR=.36; sD=dc*isC;
  // the word on the down tube, readable from both sides
  vec2 u=vec2(dot(p.zy-vec2(-.602,.500),vec2(-.663,.749)),dot(p.zy-vec2(-.602,.500),vec2(.749,.663))); if(aN.x>.55&&abs(u.x)<.165&&abs(u.y)<.0215&&uKind.w>.5){float t=texture2D(uWord,vec2((side>0.?u.x:-u.x)/.33+.5,(side>0.?u.y:u.y)/.043+.5)).r; float s=smoothstep(.45,.55,t); c=mix(c,l,s); sM=mix(sM,0.,s); sD*=1.-s;}
  c=mix(c,l,clamp(line,0.,1.)); sD*=1.-clamp(line,0.,1.); sC=1.; float fl=nz(p*1900.); c*=1.+(fl-.5)*.35*sM*(1.-isC)*(1.-clamp(length(fwidth(p))*900.,0.,1.)); }
 else if(K==1){ carbonOf(flat_,c); sC=.9; }
 else if(K==21){ carbonOf(flat_,c); sC=.75; float r=length(p.yz), a=atan(p.z*side,p.y); float t=0.; if(aN.x>.5){ float q=mod(a+3.1416,2.0944)-1.0472; vec2 u=vec2(-q*r/.17+.5,(r-.2905)/.024+.5); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)t=smoothstep(.45,.55,texture2D(uWord,u).r); } vec3 l=uInk[2].rgb; c=mix(c,l*.8,t*.9); sD*=1.-t; }
 else if(K==6){ float a=atan(p.z,p.y)*uKind.w*0.+atan(p.z,p.y); float f=1.-clamp(fwidth(vU.y*60.)*1.2,0.,1.); vec2 g=vec2(vU.x*96.*9.,vU.y*60.); float h=step(.45,fract(g.x+abs(vU.y-.5)*22.))*step(.18,abs(vU.y-.5)); c*=1.-.35*h*f; c*=.9+.25*nz(p*420.); sR=.88; }
 else if(K==7){ c=uInk[3].rgb*(.88+.2*nz(p*700.)); sR=.8; }
 else if(K==8){ float t=vU.x*5.2+vU.y, q=fract(t), n=1.-clamp(fwidth(t)*1.6-.2,0.,1.); c*=mix(.93,.62+.42*smoothstep(0.,.16,q),n); float gr=(q<.12?9.:-1.1)*n*.0016; sD+=gr*(vec2(dFdx(vU.x),dFdy(vU.x))*5.2+vec2(dFdx(vU.y),dFdy(vU.y))); c*=.88+.24*nz(p*900.); }
 else if(K==9){ float f=1.-clamp(length(fwidth(p))*700.-.2,0.,1.); vec2 g=p.zy/.0042; g.x+=.5*mod(floor(g.y),2.); vec2 q=fract(g)-.5; float dt=1.-smoothstep(.2,.34,length(q)); c*=1.+.35*dt*f*step(.5,aN.x); sD-=f*step(.5,aN.x)*dt*q.x*.0012*vec2(dFdx(g.x),dFdy(g.x)); }
 else if(K==10){ float x=vU.x*.1, a=abs(x), ch=smoothstep(.0105,.0075,a)*smoothstep(.12,.2,vU.y)*smoothstep(.93,.85,vU.y); c=mix(c,vec3(.006),ch*.8); float sm=abs(a-mix(.012,.046,smoothstep(.3,.9,vU.y))); c*=1.-.55*(1.-smoothstep(.0005,.0012,sm)); sR=mix(.55,.72,nz(p*1600.)); }
 else if(K==11){ c=uInk[3].a<.0?c:c; float b=smoothstep(.30,.305,vU.y)*(1.-smoothstep(.52,.525,vU.y)); c=mix(c,uInk[2].rgb,b*.92); float s=smoothstep(.335,.34,vU.y)*(1.-smoothstep(.345,.35,vU.y)); c=mix(c,vec3(.9),s); sE=c*.03; }
 else if(K==12||K==19){ c=uInk[2].rgb; }
 else if(K==25){ float m=0.,cb=0.,d=(p.z-.030)*.86+(p.y-1.70)*.55; vec3 a=inkOf(0,m,cb),b=inkOf(1,m,cb),l=inkOf(2,m,cb); c=mix(a,b,edge(d)); c=mix(c,l,edge(d+.009)-edge(d+.0055)+edge(d+.020)-edge(d+.013)); }
 else if(K==29){ float m=0.,cb=0.; c=inkOf(0,m,cb); vec3 b=inkOf(1,m,cb); float d=vU.x*.1-.19; float heel=edge(d*.9+(vU.y*.1-.06)*.5-.022); c=mix(c,b,heel); vec2 q=vec2(vU.x*.1,vU.y*.1)/.0055; q.x+=.5*mod(floor(q.y),2.); float h=1.-smoothstep(.16,.24,length(fract(q)-.5)); float f=1.-clamp(length(fwidth(q))*1.3-.2,0.,1.); c*=1.-.75*h*f*step(.055,vU.y*.1)*step(vU.x*.1,.12)*step(.05,vU.x*.1); sR=.33; }
 else if(K==13){ sE=c*uGlow.y; c*=.35; float g=fract(p.y/.0042); c*=.7+.5*g; }
 else if(K==14){ sE=c*uGlow.x; }
 else if(K==16){ vec2 u=vU; float n=step(.62,u.y)*step(.18,u.x)*step(u.x,.82)*step(u.y,.9)*step(.35,fract(u.x*6.25)); float r=step(abs(fract(u.y*5.)-.5),.03)*step(u.y,.6); float t=step(u.y,.55)*step(.25,fract(u.y*5.))*step(fract(u.y*5.),.7)*step(.55,fract(u.x*9.+floor(u.y*5.)*.3))*step(.08,u.x)*step(u.x,.92); c=mix(c*.8,vec3(.02,.03,.03),clamp(n+r*.5+t*.8,0.,1.)); float rim=step(.04,u.x)*step(u.x,.96)*step(.03,u.y)*step(u.y,.97); c*=rim; sE=c*uGlow.z*.25; }
 else if(K==15){ float u=mod(vU.x+uDirt.z*2.,2.), v=vU.y, k=abs(cos(3.14159*u)); float near=1.-clamp(fwidth(vU.x)*2.5-.3,0.,1.)*1.; near*=1.-uDirt.w; if(v<2.){ float o=u<1.?1.:0., h=mix(.6,1.,pow(k,1.6))*(o>.5?1.:.88); if(abs(v)>mix(.8,h,near))discard; float d=length(vec2((u-floor(u+.5))*12.7,v*4.4)); c*=mix(.55,o>.5?.95:.5,near); c=mix(c,vec3(.75),near*(1.-smoothstep(1.5,1.8,d))*step(d,1.8)); c*=1.-.5*near*smoothstep(1.8,2.,d)*(1.-smoothstep(2.,2.3,d)); } else { float g=abs(fract(u+.5)-.5)*2.; if(near>.5&&g>.62&&g<.86)discard; c*=.35+.4*(1.-g); } sR=.34; }
 else if(K==18){ float r=length(p.yz); c*=.9+.12*nz(vec3(r*5200.,0.,1.)); }
 else if(K==5){ c*=.82+.3*nz(p*vec3(900.,300.,300.)); }
 if(K!=13&&K!=14&&K!=16&&uKind.w>.0){ float n=nz(p*43.)*.6+nz(p*170.)*.4; float low=smoothstep(.6,.05,p.y+uGlow.w*0.); float du=low*wear*.35*smoothstep(.35,.8,n); c=mix(c,vec3(.17,.14,.10),du); sR=mix(sR,.9,du); sC*=1.-du*.8;
  if(uDirt.y>.01){ float th=1.-uDirt.y*(.12+.5*low), md=smoothstep(th,th+.08,n); c=mix(c,vec3(.085,.062,.04)*(.7+.6*nz(p*300.)),md*.92); sR=mix(sR,.95,md); sM*=1.-md; sC*=1.-md; sD*=1.-md; } }
 diffuseColor.rgb=c; }`;
/** kind: which paints and pattern; skinned things (helmet, shoes) take pattern none. ink: [a, b, c, tape colour …] can be given by hand for them */
export function makeMaterial(kind, pattern = [.80, .60, -.020, 1]) {
  const lin = h => new THREE.Color(h), S = SURF.map(s => { const c = lin(s[0]); return new THREE.Vector4(c.r, c.g, c.b, s[1]); }), T = SURF.map(s => new THREE.Vector4(s[2], s[3], 0, 0)), ink = [0, 1, 2, 3].map(() => new THREE.Vector4(.2, .2, .2, 0));
  const glow = { value: new THREE.Vector4(0, .2, 1, 0) }, dirt = { value: new THREE.Vector4(.1, 0, 0, 0) }, m = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: .045 }), uKind = { value: new THREE.Vector4(...pattern) };
  m.customProgramCacheKey = () => 'sport'; m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uS: { value: S }, uT: { value: T }, uGlow: glow, uDirt: dirt, uInk: { value: ink }, uKind, uWord: { value: word() } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aMat; attribute vec2 aUv; flat varying float vMat; varying vec3 vObj; varying vec2 vU; varying vec3 vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat; vObj=position; vU=aUv; vON=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + PARS).replace('#include <color_fragment>', '#include <color_fragment>\n' + BODY).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=sR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=sM;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=sE;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 q=-vViewPosition,sx=dFdx(q),sy=dFdy(q),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1)*faceDirection;normal=normalize(abs(det)*normal-sign(det)*(sD.x*r1+sD.y*r2));}')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=sC;');
  };
  const put = (v, h, a) => { const c = lin(h || '#111214'); v.set(c.r, c.g, c.b, h ? a : -1); };
  function paint(n = 0, P = PAINTS[kind]?.[n] || PAINTS[kind]?.[0]) { if (!P) return; put(ink[0], P.a, P.metal || 0); put(ink[1], P.b, P.metalB || 0); put(ink[2], P.c, 0); put(ink[3], P.wall || '#1b1a1b', 0); const t = lin(P.tape || '#17181a'); S[8].set(t.r, t.g, t.b, S[8].w); const b = lin(P.bottle || '#b9bfc4'); S[11].set(b.r, b.g, b.b, S[11].w); }
  paint(0); return { material: m, glow, dirt, paint };
}
