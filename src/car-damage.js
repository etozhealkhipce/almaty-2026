// What is broken on a car: mirrors, windows, lamps, dents, a scratch along the side. Two halves:
//  createCarDamage()  the state, runs in node: strike / scratch / stomp a car, what it costs, which picture slot it has
//  dentCars(THREE,types)  patches the car materials once (life.js), so that the damage is drawn by the instancing that is there: no extra draw calls
// Up to 15 damaged cars are drawn at a time (the nearest); the record of a car stays with the car object (c.dmg) as long as it is the same car.
// Local coordinates of a car: x to its right, y up, z to the BACK (the meshes look along -z), metres, origin on the ground in the middle.
import {LEN,HW} from './traffic.js';
export const SLOTS=16,WIDE=8,DENTS=5;
/** one row per slot: 5 dents (x,y,z, axis*10+depth) · bits (mirrors, broken windows, cracked windows, lamps) · scratches (z0,z1 right, z0,z1 left) · windscreen hit (x,y) */
export const DATA=new Float32Array(SLOTS*WIDE*4),stamp={v:0};
/** ₸ for the owner; the names are for the hero's log and for the bill */
export const PARTS={mirror:['зеркало',4000],window:['стекло',3500],screen:['лобовое',5000],lamp:['фара',2500],door:['дверь',1500],wing:['крыло',1500],bonnet:['капот',2000],boot:['багажник',2000],roof:['крыша',3000],bumper:['бампер',1800],hubcap:['колпак',500],scratch:['царапина на весь бок',1000]};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,WHEEL=1.36;

/** where (x,z) is from the car: out.x right, out.z back, out.d metres to the bodywork, out.px, out.pz the nearest point of its outline (local) */
export function locate(c,x,z,out){const dx=x-c.x,dz=z-c.z,lx=-dx*c.uz+dz*c.ux,lz=-(dx*c.ux+dz*c.uz),hl=LEN[c.ty]/2,hw=HW[c.ty];out.x=lx;out.z=lz;let px=clamp(lx,-hw,hw),pz=clamp(lz,-hl,hl);out.d=Math.hypot(lx-px,lz-pz);
 if(!out.d){if(hw-Math.abs(lx)<hl-Math.abs(lz))px=hw*(lx<0?-1:1);else pz=hl*(lz<0?-1:1)}out.px=px;out.pz=pz;out.side=Math.abs(px)>=hw-1e-6?Math.sign(px):0;return out}
export const toWorld=(c,lx,lz,out)=>{out.x=c.x-c.uz*lx-c.ux*lz;out.z=c.z+c.ux*lx-c.uz*lz;return out};

export function createCarDamage({player=null}={}){
 const own=new Array(SLOTS).fill(null),keyOf=c=>c.id??-1;
 /** the record of this car as it is now; a slot of the traffic that got a new car begins clean */
 const get=c=>c.dmg&&c.dmg.id===keyOf(c)?c.dmg:null;
 function rec(c){let d=get(c);if(!d){if(c.dmgSlot)own[c.dmgSlot]=null;c.dmgSlot=0;d=c.dmg={id:keyOf(c),dents:[],mirror:0,win:0,crack:0,lamp:0,sc:[0,0,0,0],hit:[0,0],caps:0,cost:0,n:0}}return d}
 function slot(c){if(c.dmgSlot&&own[c.dmgSlot]===c)return c.dmgSlot;let s=0;for(let i=1;i<SLOTS&&!s;i++)if(!own[i])s=i;
  if(!s){let far=-1;for(let i=1;i<SLOTS;i++){const o=own[i],d=player?Math.hypot(o.x-player.x,o.z-player.z):i;if(d>far){far=d;s=i}}own[s].dmgSlot=0;own[s].still=true}
  own[s]=c;c.dmgSlot=s;return s}
 function show(c){const d=c.dmg,o=slot(c)*WIDE*4;DATA.fill(0,o,o+WIDE*4);d.dents.forEach((q,i)=>{DATA[o+i*4]=q.x;DATA[o+i*4+1]=q.y;DATA[o+i*4+2]=q.z;DATA[o+i*4+3]=q.axis*10+q.depth});
  DATA[o+20]=d.mirror;DATA[o+21]=d.win;DATA[o+22]=d.crack;DATA[o+23]=d.lamp;DATA.set(d.sc,o+24);DATA[o+28]=d.hit[0];DATA[o+29]=d.hit[1];stamp.v++;c.still=true}
 /** a dent beside an old one makes that one deeper; the sixth takes the place of the shallowest */
 function dent(d,x,y,z,axis,depth){let b=null;for(const q of d.dents)if(q.axis===axis&&Math.hypot(q.x-x,q.y-y,q.z-z)<.34)b=q;if(b){const was=b.depth;b.depth=Math.min(.17,b.depth+depth*.6);return b.depth>was+.004}
  if(d.dents.length>=DENTS){d.dents.sort((a,b)=>b.depth-a.depth);d.dents.length=DENTS-1}d.dents.push({x,y,z,axis,depth:Math.min(.17,depth)});return true}
 const done=(c,d,part,x,y,z,fresh=true)=>{d.n++;const cost=fresh?PARTS[part][1]:0;d.cost+=cost;show(c);return{part,name:PARTS[part][0],cost,fresh,x,y,z,total:d.cost}};
 const at={x:0,z:0,d:0,px:0,pz:0,side:0};
 /** a blow against the bodywork from where (x,z) stands. how: 'fist' | 'kick' | 'tool'; force 1 light, 2 heavy; mirror: try for the mirror first.
  *  → {part, name, cost, fresh (something new broke), x,y,z local, total} or null (a fist on a door does nothing) */
 function strike(c,x,z,how='kick',force=1,mirror=true){locate(c,x,z,at);const{px,pz,side}=at,bus=c.ty>2,tool=how==='tool';if(bus&&how==='fist')return null;const d=rec(c),hl=LEN[c.ty]/2,hw=HW[c.ty],deep=(tool?.07:.055)*(.7+force*.45);
  if(side){const bit=side>0?2:1;
   if(mirror&&!bus&&!(d.mirror&bit)&&Math.abs(pz+.62)<.75){d.mirror|=bit;c.broken=(c.broken||0)|(side>0?1:2);return done(c,d,'mirror',side*(hw+.08),1.06,-.62)}
   if(!bus&&(tool||how==='fist'&&force>1)&&pz>-.95&&pz<1.35){const w=(pz<.34?1:4)*(side>0?2:1);if(!(d.win&w)){if(tool&&force>1||d.crack&w){d.win|=w;d.crack&=~w;return done(c,d,'window',side*hw*.86,1.2,pz)}d.crack|=w;return done(c,d,'window',side*hw*.86,1.2,pz,false)}}
   if(how==='fist')return null;
   const near=Math.abs(Math.abs(pz)-WHEEL)<.3;if(near&&how==='kick'&&!bus){const w=(pz<0?1:4)*(side>0?2:1);if(!(d.caps&w)){d.caps|=w;return done(c,d,'hubcap',side*hw,.32,pz<0?-WHEEL:WHEEL)}}
   const part=pz>-.9&&pz<1.05?'door':'wing',f=dent(d,side*hw,tool?.78:.62,clamp(pz,-hl+.35,hl-.35),0,deep);return done(c,d,part,side*hw,.65,pz,f)}
  const front=pz<0,e=front?-1:1;
  if(!bus&&Math.abs(px)>.42&&how!=='fist'){const w=(front?1:4)*(px>0?2:1);if(!(d.lamp&w)){d.lamp|=w;return done(c,d,'lamp',px,.72,pz)}}
  if(tool&&!bus){if(front&&!(d.win&16)){const was=d.crack&16;if(was)d.win|=16;d.crack|=16;d.hit=[clamp(px*.7,-.45,.45),1.2];return done(c,d,'screen',px,1.2,-.6,!was)}
   if(!front&&!(d.win&32)){const was=d.crack&32||force>1;if(was){d.win|=32;d.crack&=~32}else d.crack|=32;return done(c,d,'window',px,1.2,1.4,!!was)}}
  if(how==='fist'||force>1&&!bus){const f=dent(d,clamp(px,-.6,.6),front?.95:1.05,e*(hl-.75),1,deep);return done(c,d,front?'bonnet':'boot',px,.95,e*(hl-.75),f)}
  const f=dent(d,clamp(px,-.65,.65),.52,e*hl,2,deep);return done(c,d,'bumper',px,.5,pz,f)}
 /** both feet on top of it, at the local point (x,z); the windscreen goes when somebody jumps close to it */
 function stomp(c,x,z,force=1){const d=rec(c),roof=Math.abs(z)<LEN[c.ty]*.27,bus=c.ty>2;const f=dent(d,clamp(x,-.6,.6),bus?(c.ty===3?2.95:2.1):c.kind?c.kind.topY(z)-.02:roof?1.42:.98,z,1,.07+.035*force);
  if(!bus&&!roof&&z<0&&z>-1.45&&!(d.crack&16)){d.crack|=16;d.hit=[clamp(x,-.4,.4),1.15];return done(c,d,'screen',x,1.15,-.7)}return done(c,d,roof?'roof':z<0?'bonnet':'boot',x,roof?1.46:.97,z,f)}
 /** something hard drawn along the side while he moves: grows from where it began. → the result once, when it has become long enough to hurt */
 function scratch(c,x,z){locate(c,x,z,at);if(!at.side||at.d>1.1||c.ty>2)return null;const d=rec(c),o=at.side>0?0:2,s=d.sc,z0=clamp(at.pz,-LEN[c.ty]/2+.15,LEN[c.ty]/2-.15),was=s[o+1]-s[o];
  if(!s[o]&&!s[o+1]){s[o]=z0-.01;s[o+1]=z0+.01}else{if(z0<s[o])s[o]=z0;if(z0>s[o+1])s[o+1]=z0}const now=s[o+1]-s[o];if(now-was<.02)return null;
  if(was<.5&&now>=.5)return done(c,d,'scratch',at.px,.74,z0);show(c);return null}
 /** a mirror that the ride has already torn off (drive.js: bit 1 right, 2 left) */
 function lost(c,bit){const d=rec(c),b=bit===1?2:1;if(d.mirror&b)return null;d.mirror|=b;return done(c,d,'mirror',b===2?HW[c.ty]:-HW[c.ty],1.06,-.62)}
 /** cars that drove away give their slot back */
 function update(){for(let i=1;i<SLOTS;i++){const c=own[i];if(!c)continue;if(c.live===false||c.dmg.id!==keyOf(c)){c.dmgSlot=0;own[i]=null}}}
 return{strike,stomp,scratch,lost,get,update,own}}

// ---------------------------------------------------------------- the picture
const HEAD='uniform highp sampler2D tDmg;varying vec3 vDO;varying float vDS;\n#define DMG(i) texelFetch(tDmg,ivec2(i,int(vDS+.5)),0)\n';
const DENT=`vec3 dmgDir(vec4 d,float ax){return ax<.5?vec3(-sign(d.x),0.,0.):ax<1.5?vec3(0.,-1.,0.):vec3(0.,0.,-sign(d.z));}
float dmgAt(vec3 p,vec4 d){vec3 q=p-d.xyz;float k=max(0.,1.-dot(q,q)/.2);return k*k;}\n`;
let texture=null,shown=-1;
/** once a frame, before drawing */
export const dentTick=()=>{if(texture&&shown!==stamp.v){shown=stamp.v;texture.needsUpdate=true}};
/** types = loadCars().types; parts 0 paint, 1 glass, 2 lamps and trim. The slot travels in aX.y: fade + 2 * slot (see life.js) */
export function dentCars(THREE,types){
 texture=new THREE.DataTexture(DATA,WIDE,SLOTS,THREE.RGBAFormat,THREE.FloatType);texture.needsUpdate=true;const seen=new Set();
 for(const t of types)t.parts.slice(0,3).forEach((p,k)=>{const m=p.material;if(seen.has(m))return;seen.add(m);const prev=m.onBeforeCompile;
  m.onBeforeCompile=(s,r)=>{prev?.call(m,s,r);s.uniforms.tDmg={value:texture};
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HEAD+DENT+(k===1?'varying vec3 vDN;':'')).replace('vFd=aX.y;',`vFd=mod(aX.y,2.);vDS=floor(aX.y*.5);vDO=position;${k===1?'vDN=normal;':''}
if(vDS>.5){for(int i=0;i<${DENTS};i++){vec4 d=DMG(i);if(d.w==0.)continue;float ax=floor(d.w*.1);transformed+=dmgDir(d,ax)*(d.w-ax*10.)*dmgAt(position,d);}
${k!==1?'int mb=int(DMG(5).x+.5);if(aW.x<-5.5&&aW.x>-6.5&&(position.x<0.?(mb&1)>0:(mb&2)>0))transformed=vec3(0.,.5,0.);':''}}`);
   let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD+DENT+(k===1?'varying vec3 vDN;':''));
   if(k===0)f=f.replace('#include <color_fragment>',`#include <color_fragment>
if(vDS>.5){vec4 sc=DMG(6);vec2 zz=vDO.x>0.?sc.xy:sc.zw;float w=fwidth(vDO.y)+.0005,y=.74+.012*sin(vDO.z*3.1)+.003*sin(vDO.z*29.),l=max((1.-smoothstep(.002,.002+w,abs(vDO.y-y)))*min(1.,.007/w),.6*(1.-smoothstep(.001,.001+w,abs(vDO.y-y+.017+.004*sin(vDO.z*7.))))*min(1.,.004/w));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.61,.62),l*step(zz.x,vDO.z)*step(vDO.z,zz.y)*step(.55,abs(vDO.x)));
 for(int i=0;i<${DENTS};i++){vec4 d=DMG(i);if(d.w==0.)continue;float k=dmgAt(vDO,d),g=fract(sin(dot(floor(vDO*95.),vec3(12.9,78.2,37.7)))*43758.5);diffuseColor.rgb*=1.-.35*k;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.29,.28),step(.94,g)*smoothstep(.6,.9,k)*.7);}}`)
    .replace('#include <clearcoat_normal_fragment_maps>',`#include <clearcoat_normal_fragment_maps>
if(vDS>.5){vec3 G=vec3(0.);const float e=.012;const vec2 E=vec2(e,0.);
 // the slope comes from the form of the dent, not from the neighbouring pixels: those gave a grid
 for(int i=0;i<${DENTS};i++){vec4 d=DMG(i);if(d.w==0.)continue;vec3 g=vec3(dmgAt(vDO+E.xyy,d)-dmgAt(vDO-E.xyy,d),dmgAt(vDO+E.yxy,d)-dmgAt(vDO-E.yxy,d),dmgAt(vDO+E.yyx,d)-dmgAt(vDO-E.yyx,d))/(2.*e);
  vec3 q=vDO-d.xyz;float k=dmgAt(vDO,d),D=mod(d.w,10.),f=q.x*13.+q.y*11.+q.z*15.;G-=D*(g*(.92+.08*sin(f))+k*.08*cos(f)*vec3(13.,11.,15.));}
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dd=dot(sx,r1);normal=normalize(abs(dd)*normal-sign(dd)*(dot(G,dFdx(vDO))*r1+dot(G,dFdy(vDO))*r2));
 #ifdef USE_CLEARCOAT
 clearcoatNormal=normal;
 #endif
}`);
   if(k===1)f=f.replace('#include <color_fragment>',`#include <color_fragment>
if(vDS>.5){vec4 b=DMG(5);int win=int(b.y+.5),cr=int(b.z+.5),id;vec2 q;if(abs(vDN.x)>.55){bool fr=vDO.z<.34;id=(fr?1:4)*(vDO.x>0.?2:1);q=(vDO.zy-vec2(fr?-.12:.82,1.2))/vec2(.46,.2);}else{id=vDO.z<.3?16:32;vec2 h=DMG(7).xy;q=(vDO.xy-(id==16?h:vec2(0.,1.2)))/vec2(.6,.26);}
 float r=length(q),a=atan(q.y,q.x),n=fract(sin(floor(a*4.)*91.7)*437.5);
 if((win&id)>0&&id!=16&&r<.72+.5*n)discard;
 if(((cr|win)&id)>0){float s=floor(a*1.75+.5),ja=(s+.32*sin(s*7.3))/1.75+.05*sin(r*9.+s),len=.55+.6*fract(sin(s*41.3)*97.),dr=abs(sin(a-ja))*r+step(cos(a-ja),0.)*9.,px=fwidth(r)+.0004;float c=(1.-smoothstep(.006,.006+px,dr))*step(r,len)*min(1.,.016/px);float ar=.2+.14*fract(sin(s*17.7)*53.),q2=abs(r-ar);c=max(c,.8*(1.-smoothstep(.004,.004+px,q2))*step(.4,fract(s*.37))*min(1.,.012/px));c=max(c,.55*(1.-smoothstep(.03,.09,r)));diffuseColor=mix(diffuseColor,vec4(.72,.78,.78,.85),c*.8);}}`);
   if(k===2)f=f.replace('#include <opaque_fragment>',`if(vDS>.5&&(vLm<-1.5&&vLm>-3.5||vLm<-4.5&&vLm>-5.5||vLm<-7.5&&vLm>-9.5)){int lb=int(DMG(5).w+.5),id=(vDO.z<0.?1:4)*(vDO.x>0.?2:1);if((lb&id)>0)outgoingLight=outgoingLight*.05+.012*step(.6,fract(sin(dot(floor(vDO.xy*60.),vec2(12.9,78.2)))*437.5));}
#include <opaque_fragment>`);
   s.fragmentShader=f};
  const key=m.customProgramCacheKey?.()??'';m.customProgramCacheKey=()=>key+'-dmg'+k})
 // plate and contact shadow only have to read the fade without the slot
 for(const t of types)for(const p of t.parts.slice(3)){const m=p.material;if(seen.has(m)||!m.onBeforeCompile)continue;seen.add(m);const prev=m.onBeforeCompile,key=m.customProgramCacheKey?.()??'';m.onBeforeCompile=(s,r)=>{prev.call(m,s,r);s.vertexShader=s.vertexShader.replace('vFd=aX.y;','vFd=mod(aX.y,2.);')};m.customProgramCacheKey=()=>key+'-dmgf'}}
