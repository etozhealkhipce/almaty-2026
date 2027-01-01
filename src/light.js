import * as THREE from 'three';import {SunLight} from 'three/addons/lights/SunLight.js';import {sunAt} from './weather.js';import {WIDEST} from './camera.js';
// Shadow lookup: five fixed taps instead of a per-pixel rotated disk (no noise dots, ten trigonometric calls less); foliage takes one.
// The normal offset follows the texel of each cascade (cascade.w), so fine cornices keep their shadow and far ground stays clean.
{const K='shadowmap_pars_fragment';let c=THREE.ShaderChunk[K];const cut=(a,b,n)=>{const i=c.indexOf(a),j=c.indexOf(b,i);if(i<0||j<0){console.warn('shadow chunk changed:',a);return}c=c.slice(0,i)+n+c.slice(j)};
 const p=c.indexOf('float getShadow( sampler2DShadow shadowMap');const head=c.slice(0,p);c=c.slice(p);
 c=c.replace('float shadowRadius, vec4 shadowCoord )','float shadowRadius, float outerWeight, vec4 shadowCoord )');
 cut('float phi = interleavedGradientNoise','#elif defined( SHADOWMAP_TYPE_VSM )',`
  #ifdef ONE_TAP_SHADOW
   shadow=texture(shadowMap,shadowCoord.xyz);
  #else
   float center=texture(shadowMap,shadowCoord.xyz);
   float axial=texture(shadowMap,vec3(shadowCoord.xy+vec2(.42,.9)*radius,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+vec2(-.42,-.9)*radius,shadowCoord.z));
   if(outerWeight>0.){
    float crossPair=texture(shadowMap,vec3(shadowCoord.xy+vec2(-.9,.42)*radius,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+vec2(.9,-.42)*radius,shadowCoord.z));
    shadow=.28*center+(.36-outerWeight)*axial+outerWeight*crossPair;
   }else shadow=.28*center+.36*axial;
  #endif
  }
  return mix(1.,shadow,shadowIntensity);
 }
 float getShadow(sampler2DShadow shadowMap,vec2 size,float intensity,float bias,float radius,vec4 coord){
  return getShadow(shadowMap,size,intensity,bias,radius,.18,coord);
 }
 `);c=head+c;
 cut('vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition','float viewDepth = vSunShadowWorldPosition.w','');
 c=c.replace('sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition','sunShadowMatrix[ cascadeOffset + i ] * vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * cascade.w * sunLightShadow.shadowNormalBias, 1.0 )');
 c=c.replace('sunLightShadow.shadowRadius,',`sunLightShadow.shadowRadius*wxSoft,
  #if defined( SHADOWMAP_TYPE_PCF )
   .18*(1.-smoothstep(70.,100.,viewDepth)),
  #endif
 `);THREE.ShaderChunk[K]=c}
// ---- the weather in every standard material: wet, puddles, ripples, snow, ice, lamp light, the headlight. One block of shader for all, so no
// module has to know about it. It costs one comparison while it is dry and light. The uniforms are shared by reference (a typed array, and a
// texture that hides its type): three copies vectors and textures for every material, and then nobody could change them all at once.
/** 0 wet, snow, puddles, rain · 1 time, lamps, gain of everything that glows, ice · 2 tint of the sky light, share of lit windows · 3 map x0, z0, 1/size, on ·
 *  8 what the air throws back towards the sun: colour, how bright the sky stands in mirrors (the painted sky is a clear one, a puddle under clouds must not shine like it) · 9 where the sun or the moon stands, 1/height in which the air thins out
 *  10 is there a mirror for wet ground (grade.js), and the look, 0 = off: how much of the sky matte and hidden places stop mirroring, how much deeper joints are, how much of the sky the shade does not see (setLook)
 *  11 light that ground and walls throw back where the sky is missing: colour, and how far the map of the sky counts (0 = off) · 12 the ground dries after a shower, the sun shines in under heavy clouds, how far the fog of a morning counts (0 = none), how thick it still is at the height of the eye · 13 the low haze of the evening: slope of the land in x and z, how thick (0 = none), 1 / its height
 *  4 headlight x y z, strength · 5 its direction, heat · 6 colour of the lamps, light that sunlit walls throw back into the shade (below 0: the glow of the sunset on what faces it) · 7 ground plane near the player: x slope, z slope, height at 0, autumn: 0 dusty summer green, 1 the yellow October of the first builds (setSeason) */
export const wx=new Float32Array(56);wx[6]=wx[8]=wx[9]=wx[10]=wx[35]=wx[51]=1;wx.set([1,.82,.58,0],24);
/** wind for the plants: x, z its direction (as the drops of weather-fx.js), strength 0..1 smoothed there */export const wind=new THREE.Vector4(.8716,.4902,.15,0);
/** round the player, filled by weather-fx.js: R how low (kerb, ditch), G lamp light, B road 1, pavement .5, soft ground 0, A how much of the sky the place sees (place.js) */
export const MAP=512,wxMap=new THREE.DataTexture(new Uint8Array(MAP*MAP*4),MAP,MAP);wxMap.minFilter=wxMap.magFilter=THREE.LinearFilter;wxMap.needsUpdate=true;
export const wxTex=Object.create(wxMap,{isTexture:{value:false}});
/** The look (setLook): light and material answer each other. Three things that a painted sky round everything gets wrong, put right without a texture or a pass:
 *  matte things (plaster, dusty asphalt, bark; by roughness, not by name) mirror next to nothing, because their pores shade each other: without this the sky lies on them as a grey film, on dark ones a third of what one sees ·
 *  a mirror sees the sky only where it is free: not under the surface itself (joints, reveals), not along the street, where houses and trees stand, less in the shade · the shade is there because something stands in the way, and that hides part of the sky too.
 *  Glass, metal, tiles, paint and polished stone (roughness under .5) keep their highlight. The shade is known already: it is what the sun has given so far */
const ANSWER=`
#if defined( STANDARD ) && defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
if(uWx[10].y+uWx[10].w+uWx[11].w>.001){
 vec3 aA=material.diffuseContribution+.01,aR=reflect(-geometryViewDir,normal);
 float sunny=smoothstep(.0,.30,dot(reflectedLight.directDiffuse/aA,vec3(.3333))),matte=smoothstep(.45,.85,material.roughness)*(1.-material.metalness),bent=1.-clamp(dot(normal,nonPerturbedNormal),0.,1.);
 float upR=dot(aR,viewMatrix[1].xyz),joint=1.-uWx[10].z*smoothstep(.015,.30,bent),hz=clamp(1.+1.6*dot(aR,nonPerturbedNormal),0.,1.),aK=uWx[11].w*wxPl.z,open=mix(.30,1.,smoothstep(-.10,.50,upR))*mix(mix(.62,1.,sunny),mix(.30,1.,wxPl.x),aK);
 float sp=mix(1.,hz*hz*joint*open*(1.-.9*matte),uWx[10].y*(1.-wxOn));if(uWx[12].y>.01&&matte<.97){float as=max(0.,dot((vec4(aR,0.)*viewMatrix).xyz,uWx[9].xyz));as*=as;as*=as;vec3 wm=uWx[8].rgb*(uWx[12].y*as*as*1.3*(1.-matte)*smoothstep(-.03,.04,upR)*smoothstep(.45,.12,upR));radiance+=wm;
  #ifdef USE_CLEARCOAT
   clearcoatRadiance+=wm;
  #endif
 }
 radiance*=sp;
 #ifdef USE_CLEARCOAT
  clearcoatRadiance*=mix(1.,open,uWx[10].y);
 #endif
 reflectedLight.directSpecular*=1.-.55*matte*uWx[10].y*(1.-wxOn);
 // what is missing of the sky comes back a little from the ground and the walls: the shade is darker, and no bluer than the street
 float hid=uWx[10].w*(1.-sunny)*(1.-.8*aK),miss=aK*(1.-wxPl.x);
 // where the map knows the place: less sky, and instead of it what the sun and the sky leave on ground and walls, green over a lawn, so that a yard is dark but never black
 irradiance*=joint*(1.-hid*vec3(.94,1.,1.06))*(1.-miss*vec3(.94,1.,1.05));irradiance+=miss*joint*uWx[11].rgb*mix(vec3(.92,1.,.74),vec3(1.),wxPl.y);}
#endif
`;
/** colour of the light that comes back from walls in a low sun */
const BOUNCE=[1,.61,.34];
const UNI='\nuniform vec4 uWx[14];float wxSoft=1.;vec4 wxPl=vec4(0.);\n';
/** leaves by the date: what the tint calls turned (more red than green) stays green until the tree's own day comes; k 0..1 = how late this tree is */
const SEASON=`vec3 wxSeason(vec3 c,float k){float y=smoothstep(.66,.86,c.r/max(c.g,1e-3)),on=smoothstep(k*.7,k*.7+.3,uWx[7].w),l=dot(c,vec3(.3,.6,.1));vec3 g=mix(vec3(.105,.15,.06),vec3(.19,.225,.1),fract(k*7.3));
 vec3 s=mix(c,g*clamp(l/.2,.55,1.15),y);s=mix(s,vec3(dot(s,vec3(.3,.6,.1)))*vec3(1.04,1.,.84),.2);return mix(s,c,on);}
`;
export const WX_PARS=`uniform vec4 uWx[14];`+PARS();
function PARS(){return`uniform sampler2D tWx;float wxOn=0.,wxMir=0.,wxFilm=0.;
vec2 wxH2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float wxN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxH2(i).x,wxH2(i+vec2(1,0)).x,f.x),mix(wxH2(i+vec2(0,1)).x,wxH2(i+vec2(1,1)).x,f.x),f.y);}
/** rings of drops: slope of the water in xz */
vec2 wxRip(vec2 p,float t){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?3.1:4.3)+float(k)*7.7,i=floor(q);float o=wxH2(i+float(k)*31.).x,c=t*1.5+o;vec2 h=wxH2(i+floor(c)*17.3),d=q-i-.3-.4*h;float a=fract(c),l=length(d)+1e-4,w=(l-a*.55)*26.;
 s+=d/l*sin(w)*exp(-w*w*.09)*(1.-a)*smoothstep(.5,.36,l);}return s;}
vec3 wxMapAt(vec2 p){vec2 u=(p-uWx[3].xy)*uWx[3].z,e=abs(u-.5);return textureLod(tWx,u,0.).rgb*uWx[3].w*smoothstep(.5,.44,max(e.x,e.y));}`}
// ---- the air, one rule for everything that has fog: thicker with the way through it, thinner with the height (the city lies in its haze, the foothills stand
// out of it), and bright and warm where one looks towards the sun. Plain exp(-x) at first, so that far houses pale one after another instead of ending in a white
// wall; bad weather closes faster. No pass and no texture: it replaces the fog lines that every material had, and costs one varying of three numbers instead of one.
export const AIR_GLSL=`vec3 airCol(vec3 c,vec3 d){float s=dot(d,uWx[9].xyz),q;c*=1.-.47*max(0.,uWx[6].w)*smoothstep(.45,-.35,s);/* a low sun behind the eye: haze throws little of it back, far walls keep their warm colour */s=max(0.,s);q=s*s;q*=q;return c+uWx[8].rgb*(.22*s*s+.33*q+.45*q*q*q);}
float airK(float dens,vec3 v){float h=clamp(v.y*uWx[9].w,-3.,6.),x=dens*length(v)*(abs(h)<.01?1.:(1.-exp(-h))/h);float bad=x*(.2+mix(.2,1.,smoothstep(.0015,.006,dens))*x);/* clear air: a house at 3 km keeps its own colour, as in photographs; the hills behind it are no hazier than that */float k=mix(x*.27/(1.+.25*x),bad,smoothstep(.0008,.0016,dens));
 /* a foggy morning: plain exp(-x) with a long tail, trees and houses pale one row after the other instead of standing dark in front of a white wall. It lies on the slope of the land and thins out upwards, to half in 100 m, no further: a house beyond must not float dark over the white */
 if(uWx[12].z>0.){float g=clamp((v.y-dot(uWx[13].xy,v.xz))*.0143,-2.,1.5);k=mix(k,.88*dens*length(v)*uWx[12].w/(1.+g*(.5+g*.0833)),uWx[12].z);}
 /* evening haze lies on the ground, a house high: one row of trees after the other pales in it, their crowns less than their feet. It follows the slope of the land, not its bumps */
 if(uWx[13].z>0.){float g=clamp((v.y-dot(uWx[13].xy,v.xz))*uWx[13].w,-2.,8.);k+=uWx[13].z*max(0.,length(v)-9.)/(1.+g*(.5+g*.0833));/* near enough to (1-exp(-g))/g */}return 1.-exp(-k);}`;
{const S=THREE.ShaderChunk;S.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vAir;\n#endif\n';S.fog_vertex='#ifdef USE_FOG\nvAir=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif\n';
 S.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogDensity;varying vec3 vAir;\n'+AIR_GLSL+'\n#endif\n';S.fog_fragment='#ifdef USE_FOG\ngl_FragColor.rgb=mix(gl_FragColor.rgb,airCol(fogColor,normalize(vAir)),airK(fogDensity,vAir));\n#endif\n'}
const BODY=`
#ifdef STANDARD
 #ifdef USE_FOG
  #define WXV vAir
 #else
  #define WXV (-(vec4(vViewPosition,0.)*viewMatrix).xyz)
 #endif
 vec3 wP,wN;bool wxAny=uWx[0].x+uWx[0].y+uWx[1].y+uWx[1].w+uWx[4].w+uWx[5].w>.002,wxAt=uWx[11].w+uWx[12].x>.001;if(wxAny||wxAt){wP=cameraPosition+WXV;wN=(vec4(nonPerturbedNormal,0.)*viewMatrix).xyz;}
 if(wxAt){vec3 p=wP,n=wN;/* a wall sees what the place in front of it sees */vec2 u=(p.xz+n.xz*2.4-uWx[3].xy)*uWx[3].z,e=abs(u-.5);
  vec4 t=textureLod(tWx,u,0.);float hg=p.y-uWx[7].z-dot(uWx[7].xy,p.xz);wxPl=vec4(mix(t.a,1.,.85*smoothstep(2.,20.,hg)),t.b,uWx[3].w*smoothstep(.5,.44,max(e.x,e.y)),t.a);
  /* the sun is half a degree wide: the shadow of a crown eight metres up has no sharp edge */wxSoft=1.+1.5*min(1.,uWx[11].w)*wxPl.z*smoothstep(.62,.25,t.a)*step(.8,n.y);}
 totalEmissiveRadiance*=uWx[1].z;
 if(wxAny){
  vec3 mp=wxMapAt(wP.xz);
  float up=smoothstep(.3,.85,wN.y),dc=length(vViewPosition),hg=wP.y-uWx[7].z-dot(uWx[7].xy,wP.xz),onG=step(.95,wN.y)*step(abs(hg-.02),.3+.012*dc);
  float wet=uWx[0].x*mix(.4,1.,up),n1=0.,n2=0.,pud=0.,sn=0.,ic=0.;if(uWx[0].x+uWx[0].y+uWx[1].w>.002){n1=wxN(wP.xz*.33);n2=wxN(wP.xz*1.9+7.);}
  if(uWx[0].x>.002){
   if(uWx[12].x>.01)wet*=1.-uWx[12].x*onG*wxPl.z*smoothstep(.56,.34,wxPl.w+.22*(n2-.5)+.12*(n1-.5));
   #ifdef WX_RELIEF
    wet*=1.-uWx[12].x*.55*onG*smoothstep(.004,.022,rH);
    #define HOLLOW clamp(-rH*7.,-.22,.26)
   #else
    #define HOLLOW 0.
   #endif
   pud=uWx[0].z*onG*step(.2,mp.b)*smoothstep(0.,.13,(n1*.8+n2*.2)*.62+mp.r*.62+HOLLOW-mix(.95,.36,uWx[0].z))*smoothstep(.05,.35,wet);
   float por=smoothstep(.2,.7,material.roughness),dk=mix(1.,mix(.64,.5,step(.7,mp.b)*onG),wet*por)*mix(1.,.55,pud);material.diffuseColor*=dk;material.diffuseContribution*=dk;
   float film=wet*up*por;wxFilm=onG*step(.2,mp.b)*max(film,pud);material.roughness=mix(material.roughness,mix(.42+.16*n2,.24,film),film);material.roughness=mix(material.roughness,.05,pud);
   vec3 f0=mix(material.specularColorBlended,vec3(.028),film*.8);material.specularColorBlended=f0;material.specularColor=mix(material.specularColor,vec3(.028),film*.8);material.specularF90=mix(material.specularF90,1.,max(pud,film*.8));
   // the water on road and pavement: how much of it mirrors goes to grade.js in the alpha of the picture, what it mirrors comes from there; the painted sky would lie on it as a white film
   if(uWx[10].x>.5&&onG*step(.2,mp.b)>.5){vec3 wW=(vec4(normal,0.)*viewMatrix).xyz;if(uWx[0].w>.03&&dc<26.)wW.xz+=wxRip(wP.xz,uWx[1].x)*uWx[0].w*.35*smoothstep(26.,8.,dc)*pud;wW=normalize(mix(wW,vec3(0.,1.,0.),.7));
    float f=1.-clamp(dot(wW,normalize(cameraPosition-wP)),0.,1.),g=f*f;wxOn=max(pud,film*.8);wxMir=wxOn*(.02+.98*g*g*f)*mix(.62+.3*n2,1.,pud);}
   vec3 q=(vec4(normal,0.)*viewMatrix).xyz;q=mix(q,vec3(0.,1.,0.),pud*.96);
   if(uWx[0].w>.03&&onG>.5&&dc<26.)q.xz+=wxRip(wP.xz,uWx[1].x)*uWx[0].w*(.05+.12*pud)*smoothstep(22.,6.,dc);
   normal=normalize((viewMatrix*vec4(q,0.)).xyz);}
  if(uWx[1].w>.002){ic=uWx[1].w*up*step(.2,mp.b)*onG*smoothstep(.34,.56,n1*.7+n2*.3+mp.r*.2);material.roughness=mix(material.roughness,.09,ic*.92);vec3 c=mix(material.diffuseContribution*.8,vec3(.2,.23,.26),.32);material.diffuseContribution=mix(material.diffuseContribution,c,ic);material.diffuseColor=mix(material.diffuseColor,c,ic);material.specularF90=mix(material.specularF90,1.,ic);normal=normalize(mix(normal,nonPerturbedNormal,ic*.9));}
  if(uWx[0].y>.002){
   // the wheels keep the road half clean: slush, darker in the tracks
   float rd=smoothstep(.7,.95,mp.b)*onG,cv=uWx[0].y*(1.-.45*rd);sn=smoothstep(1.-cv,1.25-cv*.95,n1*.45+n2*.3+wxN(wP.xz*7.)*.25)*smoothstep(.42,.72,wN.y+(n2-.5)*.25);
   vec3 c=mix(vec3(.74,.78,.84),vec3(.40,.39,.38),rd*(.55+.4*n2));material.diffuseContribution=mix(material.diffuseContribution,c,sn);material.diffuseColor=mix(material.diffuseColor,c,sn);material.roughness=mix(material.roughness,.93,sn);normal=normalize(mix(normal,nonPerturbedNormal,sn*.7));}
  // hot asphalt: far off and seen flat it mirrors the sky, and the mirror trembles
  if(uWx[5].w>.01&&onG>.5&&mp.b>.7){vec3 V=normalize(cameraPosition-wP);float mi=uWx[5].w*smoothstep(.052,.02,V.y+.012*(wxN(vec2(wP.x+wP.z,uWx[1].x*5.)*vec2(.35,1.))-.5))*smoothstep(28.,60.,dc);
   material.roughness=mix(material.roughness,.05,mi);material.specularF90=mix(material.specularF90,1.,mi);material.diffuseColor*=1.-.6*mi;material.diffuseContribution*=1.-.6*mi;float tr=(wxN(vec2(wP.x*.8-wP.z*.6,uWx[1].x*7.))-.5)*.05;normal=normalize((viewMatrix*vec4(mix((vec4(normal,0.)*viewMatrix).xyz,vec3(tr,1.,-tr),mi),0.)).xyz);}
  // lamps: a map of their light on the ground, thinner with the height; walls catch part of it
  wxOn*=1.-sn;wxMir*=1.-sn;float la=mp.g*uWx[1].y*smoothstep(10.5,6.5,hg)*mix(.55*smoothstep(8.5,-.5,hg),1.,up);/* walls and trunks: less the higher */vec3 add=uWx[6].rgb*la*(1.-.62*uWx[12].x*wxFilm);/* light that falls into water does not come back from the asphalt */
  if(uWx[4].w>.002){vec3 d=wP-uWx[4].xyz;float l=length(d)+.01;d/=l;add+=vec3(1.,.93,.8)*uWx[4].w*smoothstep(.8,.975,dot(d,uWx[5].xyz))*max(.4,-dot(d,wN))/(1.+l*l*.012)*smoothstep(55.,25.,l);}
  totalEmissiveRadiance+=material.diffuseContribution*add;}
#endif
`;
{const S=THREE.ShaderChunk;S.common+=UNI+`\n#define BOUNCE vec3(${BOUNCE})\n`+SEASON; const sunLit=S.lights_fragment_begin.replace('directLight.visible && receiveShadow ) ? getSunShadow',`directLight.visible && receiveShadow
 #if defined( STANDARD ) && ! defined( USE_CLEARCOAT )
  && dot(geometryNormal,directLight.direction)>0.
 #endif
 ) ? getSunShadow`);
 S.lights_physical_pars_fragment=PARS()+S.lights_physical_pars_fragment;S.lights_fragment_begin=BODY+sunLit;
 S.lights_fragment_maps+=`\n#if defined( STANDARD ) && defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\nirradiance*=uWx[2].rgb;if(abs(uWx[6].w)>.001){vec3 bN=inverseTransformDirection(normal,viewMatrix);float bS=dot(bN,uWx[9].xyz);irradiance+=abs(uWx[6].w)*BOUNCE*(uWx[6].w>0.?.62-.38*bS:.5+.5*bS)*(1.-.5*max(0.,bN.y));}radiance*=uWx[2].rgb*uWx[8].w*(1.-wxOn);\n#endif\n${ANSWER}`;
 // alpha of the picture: 1 and less = as ever, below 0 = wet ground that mirrors so much (grade.js). Only solid materials, so nothing is blended with it
 S.opaque_fragment+=`
#if defined( STANDARD ) && defined( OPAQUE )
if(wxMir>.003)gl_FragColor.a=-wxMir;
#endif
`;
 for(const n of['standard','physical','lambert']){const U=THREE.ShaderLib[n].uniforms;U.uWx={value:wx};U.tWx={value:wxTex}}}
/** date: 0 = 16 August, 1 = 20 September. The first yellow comes about 10 September; at 2.4 it would be the full October. Leaves on trees, bushes, lawns and road follow this one number */
export function setSeason(date){return wx[31]=Math.min(1,Math.max(0,(date-.7)/1.7))}
/** Cascade view depths: [begin, end, fade start]. */
export const CASCADES=[[0,36,30],[30,160,144]];
/** 'low': only the near shadows are drawn, what lies beyond CASCADES[0] throws none */
let oneMap=false;export const setNearShadows=v=>{oneMap=v};
// Tightest stable sphere around each slice of the view; the stock fit wastes half of the near map
/** Refit the static far shadow when the view changes. In between, leave the atlas tile intact except for periodic refreshes of its moving casters. */
// three asks for the count twice: in the shadow pass (right after reading autoUpdate) and when it uploads the matrices, which always needs both
const lensOf=v=>Math.tan((v.fov>50&&v.fov<WIDEST?WIDEST:v.fov)*Math.PI/360)*Math.hypot(1,v.aspect);
function countCascades(){const S=this,K=S.store;if(!S.pass)return 2;S.pass=false;S.fresh=true;if(oneMap){S.nearOnly=false;return 1}
 if(S.view&&S.map){const e=S.view.matrixWorld.elements,s=S.seen,turn=Math.abs(e[8]-s[8])+Math.abs(e[9]-s[9])+Math.abs(e[10]-s[10]),move=Math.abs(e[12]-s[12])+Math.abs(e[13]-s[13])+Math.abs(e[14]-s[14]),l=lensOf(S.view)/S.lens;
  S.age++;S.fresh=K?turn>=.04||move>=3||S.age>=40||K.width!==S.mapSize.x||l>1.02||l<.6||fitCascades.grid[1].dir.distanceToSquared(sunDir)>1e-7:turn>=.03||move>=1.2||S.nearOnly}
 S.nearOnly=!S.fresh&&(K?S.age%S.farEvery!==0:!S.nearOnly);return S.nearOnly?1:K&&S.fresh?3:2}
const hidden=[],hide=o=>{if(o.visible){o.visible=false;hidden.push(o)}},show=()=>{for(const o of hidden)o.visible=true;hidden.length=0};
/** true: something d metres from the eye and `top` metres high throws no shadow into the far cascade, wherever he looks */
export const farMisses=(d,top)=>oneMap||d+top*1.3*Math.hypot(sunDir.x,sunDir.z)/sunDir.y+4<CASCADES[1][0];
/** the still half goes to the store or comes back from it; after that the pass goes on in the far tile */
const tile=new THREE.Box2(),spot=new THREE.Vector2(),port=new THREE.Vector4();
function swap(S){const K=S.store,r=S.r,w=S.mapSize.x,h=S.mapSize.y,v=S._viewports[1];if(K.width!==w||K.height!==h)K.setSize(w,h);r.initRenderTarget(K);
 // The near-only clear leaves a left-half scissor. It would also clip the depth blit into the right half.
 r.state.setScissorTest(false);
 if(S.fresh){tile.min.set(w,0);tile.max.set(2*w,h);r.copyTextureToTexture(S.map.depthTexture,K.depthTexture,tile,spot.set(0,0))}else{tile.min.set(0,0);tile.max.set(w,h);r.copyTextureToTexture(K.depthTexture,S.map.depthTexture,tile,spot.set(w,0))}
 S.map.scissorTest=false;r.setRenderTarget(S.map);r.state.viewport(port.set(w*v.x,h*v.y,w*v.z,h*v.w))}
// Layer 1 is for off-screen casters; 2 and 3 never reach the main camera.
export const CASCADE_LAYER=[2,3];
/** faces of the pass: 0 near, 1 far (what stands still), last = far, what moves */
function face(i){const S=this;S.camera.layers.disable(CASCADE_LAYER[i?0:1]);S.camera.layers.enable(CASCADE_LAYER[i?1:0]);S.part='';if(i&&S.store){const all=S.r_.children;if(i===1&&S.fresh){S.part='still';S.ask?.(1);for(const o of all)if(!o.userData.still)hide(o);for(const o of S.flit)hide(o)}
  else{show();swap(S);for(const o of all)if(o.userData.still)hide(o);const e=S.view.matrixWorld.elements;for(const o of S.close.of)if(farMisses(Math.hypot(o.position.x-e[12],o.position.y-e[13],o.position.z-e[14])+1.5,2.2+Math.max(0,S.close.up())))hide(o)}}else S.ask?.(i);return S._frustums[Math.min(i,1)]}
/** r draws, close = {of: the rider and his bike, up(): metres over the ground}, flit = small things that move inside a still root: the far cascade leaves them out */
export function keepStill(scene,r,close,flit=[]){const S=sunShadow.s,K=new THREE.WebGLRenderTarget(1,1,{format:THREE.RedFormat});K.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType);Object.assign(S,{store:K,r,r_:scene,close,flit,farEvery:4})}
function fitCascades(light,view){const S=this,ix=3/S.mapSize.x,D=fitCascades,e=(S.view=view).matrixWorld.elements,ty=Math.tan((view.fov>50&&view.fov<WIDEST?WIDEST:view.fov)*Math.PI/360)/* one layout for every speed: the picture opens and closes, the shadows stay as they are */,k2=ty*ty*(1+view.aspect*view.aspect);
 D.dir.setFromMatrixPosition(light.matrixWorld).normalize();D.rot.lookAt(D.dir,D.o.set(0,0,0),D.up.set(0,1,0));D.inv.copy(D.rot).transpose();
 if(S.map){S.map.scissorTest=!S.fresh;S.map.scissor.set(0,0,S.mapSize.x,S.mapSize.y)}if(S.fresh){S.seen.set(e);if(S.age<99)S.rest+=(Math.max(1,S.age)-S.rest)*.1;S.age=0;S.lens=lensOf(view)}
 if(oneMap)S._cascadeData[1].set(1e9,1e9,1e9,1);/* the shader always walks both maps: no point lies in the second */
 for(let i=0;i<(S.fresh&&!oneMap?2:1);i++){const[n,f,fade]=CASCADES[i],c=Math.min(f,(n+f)/2*(1+k2)),need=Math.sqrt(Math.max((f-c)**2+f*f*k2,(c-n)**2+n*n*k2))*1.004,G=D.grid[i],R=need>G.R||need<G.R*.68?need*(view.fov>WIDEST?1.18:1.001):G.R,tx=2*R/(S.mapSize.x*(1-2*ix)),up=R+190;
  // the texels keep their place: the size changes only with the window or a lens outside the range of the ride, and when the sun has moved the grid turns about the rider
  if(R!==G.R||tx!==G.tx||!G.dir.equals(D.dir)){D.q.set(e[12],e[13],e[14]);if(G.tx){D.a.copy(D.q).applyMatrix4(G.inv);D.p.copy(G.at).applyMatrix4(G.inv);const u=(D.a.x-D.p.x)/G.tx+G.u,v=(D.a.y-D.p.y)/G.tx+G.v;G.u=u-Math.floor(u);G.v=v-Math.floor(v)}G.at.copy(D.q);G.R=R;G.tx=tx;G.dir.copy(D.dir);G.inv.copy(D.inv)}
  D.a.copy(G.at).applyMatrix4(D.inv);const gx=D.a.x-G.u*tx,gy=D.a.y-G.v*tx;
  S._viewports[i].set(i+ix,ix,1-2*ix,1-2*ix);S._cascadeData[i].set(i?n:-1e10,f,fade,tx);
  const p=D.p.set(e[12]-e[8]*c,e[13]-e[9]*c,e[14]-e[10]*c).applyMatrix4(D.inv);p.x=gx+Math.round((p.x-gx)/tx)*tx;p.y=gy+Math.round((p.y-gy)/tx)*tx;p.z=Math.round(p.z)+up;p.applyMatrix4(D.rot);
  const C=S._cameras[i];C.position.copy(p);C.quaternion.setFromRotationMatrix(D.rot);C.left=C.bottom=-R;C.right=C.top=R;C.near=S.camera.near;C.far=up+R+4;C.coordinateSystem=S.camera.coordinateSystem;C._reversedDepth=S.camera.reversedDepth;C.updateProjectionMatrix();C.updateMatrixWorld();S._updateMatrix(C,S._matrices[i],S._frustums[i],S._viewports[i])}}
Object.assign(fitCascades,{grid:[0,1].map(()=>({R:0,tx:0,u:0,v:0,at:new THREE.Vector3(),dir:new THREE.Vector3(),inv:new THREE.Matrix4()})),q:new THREE.Vector3(),a:new THREE.Vector3(),dir:new THREE.Vector3(),o:new THREE.Vector3(),up:new THREE.Vector3(),p:new THREE.Vector3(),rot:new THREE.Matrix4(),inv:new THREE.Matrix4()});
/** Sky light as mean radiance plus a slope along the world axes: enough for leaves, at no texture cost. */
export const ambient={uAmb:{value:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]}};
export const AMBIENT=`
uniform vec3 uAmb[4];vec3 skyLight(vec3 n){return PI*max(vec3(0.),uAmb[0]+uAmb[1]*n.x+uAmb[2]*n.y+uAmb[3]*n.z);}`;
/** clear August day: the sky high up and over the horizon (linear, before tone mapping), density of the air (1/m), how much more the sky lights than in the first builds */
export const SKY_ZEN=[.27,.44,.90],SKY_LOW=[.90,1.06,1.24],AIR=.0007,LIFT=1.22,SHADE=.5/* so much of the blue is missing in the light of the sky: houses and dust throw their own colour back */;
export const sunDir=new THREE.Vector3(0,1,0),sunShadow={s:null};
export function createLight(scene,hdr,W,q){
 const d=hdr.image.data,w=hdr.image.width,h=hdr.image.height,half=hdr.type===THREE.HalfFloatType,ch=d.length/(w*h),rd=half?THREE.DataUtils.fromHalfFloat:v=>v;
 // find the sun in the HDRI; the sky is turned so that it stands in the south-west
 let m=-1,mi=0;for(let i=0;i<w*h;i++){const v=rd(d[i*ch])+rd(d[i*ch+1]);if(v>m){m=v;mi=i}}W.sunUV=[(mi%w+.5)/w,(Math.floor(mi/w)+.5)/h];
 // the pale sky of an Almaty August over the photographed one, numbers from street photographs: e = sine of the height, p = how much
 const pale=(c,e,p)=>{const f=Math.exp(-Math.max(0,e)*4),m=p*(.72+.23*f);for(let k=0;k<3;k++)c[k]+=(SKY_ZEN[k]+(SKY_LOW[k]-SKY_ZEN[k])*f-c[k])*m};let raw=0;
 // light probe: the photographed sky without its sun (the SunLight does that, with shadows) and with a lit ground below the horizon
 const K=Math.max(1,w>>9),ew=w/K|0,eh=h/K|0,E=new Float32Array(ew*eh*4),avg=[0,0,0];let n=0;
 for(let y=0;y<eh;y++)for(let x=0;x<ew;x++){const c=[0,0,0];for(let j=0;j<K;j++)for(let i=0;i<K;i++){const o=((y*K+j)*w+x*K+i)*ch;for(let k=0;k<3;k++)c[k]+=Math.min(3.2,rd(d[o+k]))}const o=(y*ew+x)*4,s=Math.sin((y+.5)/eh*Math.PI),up=y<eh*.49;for(let k=0;k<3;k++)c[k]/=K*K;if(up)raw+=(c[0]+c[1]+c[2])/3*s;if(y<eh*.53){pale(c,Math.cos((y+.5)/eh*Math.PI),1);if(y<eh*.44){const l=(c[0]+c[1]+c[2])/3;for(let k=0;k<3;k++)c[k]+=(l-c[k])*SHADE}}for(let k=0;k<3;k++)E[o+k]=c[k];E[o+3]=1;if(up){n+=s;for(let k=0;k<3;k++)avg[k]+=E[o+k]*s}}
 for(let k=0;k<3;k++)avg[k]/=n;const L0=(avg[0]+avg[1]+avg[2])/3,gr=[L0*.56,L0*.51,L0*.42];light.even=raw/n/L0;/* the paler sky is brighter: at night and under clouds the light stays what it was */
 for(let y=Math.floor(eh*.49);y<eh;y++){const t=THREE.MathUtils.smoothstep(y/eh,.49,.53);for(let x=0;x<ew;x++){const o=(y*ew+x)*4;for(let k=0;k<3;k++)E[o+k]=E[o+k]*(1-t)+gr[k]*t}}
 const env=new THREE.DataTexture(E,ew,eh,THREE.RGBAFormat,THREE.FloatType);env.flipY=hdr.flipY;env.colorSpace=hdr.colorSpace;env.minFilter=env.magFilter=THREE.LinearFilter;env.mapping=THREE.EquirectangularReflectionMapping;env.needsUpdate=true;
 // colour of the sky just above the horizon, by azimuth: distant haze melts into it
 const HN=64,hz=new Float32Array(HN*4),y0=Math.floor(eh*.462),y1=Math.floor(eh*.488);for(let i=0;i<HN;i++){const c=[0,0,0];let s=0;for(let y=y0;y<y1;y++)for(let x=-10;x<=10;x++){const o=(y*ew+((Math.floor((i+.5)/HN*ew)+x+ew)%ew))*4;for(let k=0;k<3;k++)c[k]+=E[o+k];s++}for(let k=0;k<3;k++)hz[i*4+k]=c[k]/s;hz[i*4+3]=1}
 const hTex=new THREE.DataTexture(hz,HN,1,THREE.RGBAFormat,THREE.FloatType);hTex.wrapS=THREE.RepeatWrapping;hTex.minFilter=hTex.magFilter=THREE.LinearFilter;hTex.needsUpdate=true;
 hdr.mapping=THREE.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=+(q.get('env')||1.15)*light.even;
 const az=THREE.MathUtils.degToRad(+(q.get('az')||238)),el=THREE.MathUtils.degToRad(+(q.get('el')||31)),sun=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el));
 sunDir.copy(sun);
 const p=(W.sunUV[0]-.5)*2*Math.PI,ro=Math.atan2(sun.x,sun.z)-Math.atan2(Math.cos(p),Math.sin(p));scene.environmentRotation.y=ro;
 // the sky light for leaves, summed in the frame of the photograph; turned and dimmed in setLight
 const A0=[0,1,2,3].map(()=>new THREE.Vector3());{let sw=0;for(let y=0;y<eh;y+=2){const el=(.5-(y+.5)/eh)*Math.PI,w=Math.cos(el);for(let x=0;x<ew;x+=2){const u=((x+.5)/ew-.5)*2*Math.PI,a=Math.atan2(Math.cos(u),Math.sin(u)),d=[1,Math.sin(a)*w,Math.sin(el),Math.cos(a)*w],o=(y*ew+x)*4;sw+=w;for(let k=0;k<4;k++){const q=w*d[k]*(k?2:1);A0[k].x+=E[o]*q;A0[k].y+=E[o+1]*q;A0[k].z+=E[o+2]*q}}}for(const v of A0)v.multiplyScalar(1/sw)}
 W.haze={tex:hTex,u0:W.sunUV[0]-Math.atan2(sun.z,sun.x)/(2*Math.PI),k:.8,w:hazeW};
 const L=new SunLight(0xffd3a0,+(q.get('sun')||6));L.position.copy(sun);L.castShadow=true;L.shadow.mapSize.set(2048,2048);L.shadow.bias=-.00012;L.shadow.normalBias=1.5;L.shadow.radius=1.6;L.shadow.camera.near=.5;L.shadow.camera.far=CASCADES[1][1];L.shadow.updateMatrices=fitCascades;L.shadow.getViewportCount=countCascades;L.shadow.seen=new Float32Array(16);L.shadow.nearOnly=false;{let au=true;Object.defineProperty(L.shadow,'autoUpdate',{get(){this.pass=true;return au},set(v){au=v}})}L.shadow.view=null;L.shadow.camera.layers.enable(1);/* 1 = behind the houses, but its shadow may be seen (visible.js) */Object.assign(L.shadow,{fresh:true,age:0,rest:20/* pictures between two fillings, on average */,lens:1,store:null,part:'',getFrustum:face,getCamera(i=0){return this._cameras[Math.min(i,1)]},getViewport(i=0){return this._viewports[Math.min(i,1)]}});{let nu=false;Object.defineProperty(L.shadow,'needsUpdate',{get:()=>nu,set(v){nu=v;show()}})}/* three clears it when the pass is over */scene.add(L);sunShadow.s=L.shadow;
 scene.fog=new THREE.FogExp2(0xb4bdc6,AIR);const sky=createSky(hdr);scene.add(sky);
 Object.assign(light,{scene,L,sun,sky,A0,env0:scene.environmentIntensity,sun0:L.intensity,sunCol:L.color.clone(),ro0:ro,az0:az,fixed:q.has('az')||q.has('el')});setLight(null);
 return sun}

// ---------------------------------------------------------------- the hour and the weather in the light
/** for the mountains: 0 light r g b, how much the haze hides · 1 lights of the city at night, clouds on the tops, turn of the horizon colours, - */
export const hazeW=new Float32Array([1,1,1,0, 0,0,0,0]);
const light={},C=(r,g,b)=>new THREE.Color(r,g,b),FOG0=C(.62,.74,.90)/* the air between the houses: darker than the sky behind them, or the city ends in a white wall */,RAD=Math.PI/180,ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
/** the camera, for grade.js: exposure, colour (saturation, tint of the shade, tint of the light), strength of the contact shade and of the glow. By the hour and the weather only, never by the place */
export const look={exposure:1.5,sat:1,low:[1,1,1],high:[1,1,1],shade:.85,glow:.045,sky:[0,0,0],toe:1.5,mid:.24,quiet:1,clean:1,soft:0,grain:1,answer:[0,0,0],place:0,lift:0};
const LOOKS={/* tint of the shade, of the light */day:[.965,1,1.05,1.02,1,.965],low:[1.015,1,.985,1.075,.995,.875],night:[.93,.985,1.11,1.03,1,.95],grey:[.98,1,1.02,1,1,.99]};
/** 0 as ever · 1 restrained · 2 clear · 3 strongest. spec: matte and hidden places mirror less · joint: joints and reveals deeper · hid: part of the sky the shade does not see, where no map tells it · place: how far the map of the sky counts (place.js) · cool: the shade is lit by the sky and stays neutral to cool as in photographs (red to blue 1.1 to 1.3, not 2), only the sun is warm · toe, mid: how steep the curve is in the shade, and up to where · sat: of the quiet colours, clean: of the pure ones · key: exposure by day, eve: at dusk and at night · ao: contact shade · soft, grain: half a pixel of softness, noise of a film in 1/255 · dim: how much darker the picture is when a heavy evening comes · lift: what is left in its deepest shade, warm: never black */
export const LOOK=[{spec:0,joint:0,hid:0,place:0,cool:0,toe:1.5,mid:.24,sat:1,clean:1,key:1,eve:1,ao:.85,soft:0,grain:1,dim:0,lift:0},
 {spec:.7,joint:.25,hid:.18,place:.55,cool:.6,toe:1.7,mid:.25,sat:.97,clean:1.02,key:1.02,eve:.98,ao:.95,soft:.2,grain:1.4,dim:.16,lift:.004},
 {spec:1,joint:.4,hid:.32,place:.85,cool:1,toe:1.95,mid:.26,sat:.92,clean:1.05,key:1.05,eve:.96,ao:1.05,soft:.3,grain:1.9,dim:.28,lift:.0062},
 {spec:1,joint:.55,hid:.46,place:1,cool:1,toe:2.25,mid:.27,sat:.86,clean:1.08,key:1.08,eve:.93,ao:1.15,soft:.4,grain:2.4,dim:.36,lift:.005}];
let lookN=0;export const setLook=n=>{lookN=Math.max(0,Math.min(3,n|0));return lookN},lookNow=()=>LOOK[lookN];
const T={sunLow:C(1,.44,.17),sunHigh:C(1,.89,.76),moon:C(.62,.75,1),dusk:C(1.08,.97,.80),night:C(.60,.72,1),grey:C(1.13,1,.87),brown:C(1,.92,.78),tint:C(1,1,1),sky:C(1,1,1),fog:C(),f2:C(),dir:new THREE.Vector3(),Y:new THREE.Vector3(0,1,0),fogDay:C(.56,.59,.62),rainDay:C(.33,.37,.41),smogDay:C(.47,.42,.345),dustDay:C(.50,.385,.25),snowDay:C(.6,.63,.68),fogNight:C(.013,.016,.024),glow:C(.040,.028,.017)};
/** s: state of the weather (weather.js) or null for the painted afternoon. Changes numbers only: no program is built again, nothing is allocated */
export function setLight(s){const{scene,L,sun,sky,A0}=light;if(!scene)return;const U=sky.material.uniforms;let el=31,az=light.az0/RAD,cloud=0,fog=0,smog=0,dust=0,rain=0,snow=0,storm=0,flash=0,power=1;
 if(s&&!light.fixed){const p=sunAt(s.hour,s.day);el=p.el;az=p.az}else if(light.fixed)el=Math.asin(light.sun.y)/RAD;if(s){cloud=s.cloud;fog=s.fog;dust=s.dust;smog=Math.max(s.haze??s.smog,dust*.7);rain=s.rain;snow=s.snowfall;storm=s.storm*s.rain;flash=s.flash>0?s.flash*(.7+.3*Math.sin(s.flash*61)):0;power=s.power}
 const lit=ss(-9,17,el),day=lit**.8,night=1-ss(-8,4,el),low=ss(-9,1,el)*(1-ss(7,24,el)),thick=Math.min(1,cloud*.92+fog),glow=night*power*(.35+.65*Math.min(1,cloud*.6+smog+fog)),rift=(s?.gap??0)*ss(-8,-1,el)*(1-ss(9,20,el)),thin=thick*(1-.9*rift),KL=LOOK[lookN],co=KL.cool,grey=thick*(1-rift);/* rift: the sun stands in the strip under the clouds */
 // ---- the sun, and after it the moon. The direction moves in steps of a twentieth of a degree, less than a texel at the foot of a tree: larger ones are seen as a jerk of all shadows
 const moon=el<-5,E=(moon?47:Math.max(5,el))*RAD,B=(moon?205:az)*RAD;T.dir.set(Math.sin(B)*Math.cos(E),Math.sin(E),-Math.cos(B)*Math.cos(E));
 if(!light.fixed&&T.dir.dot(sunDir)<.9999997){sunDir.copy(T.dir);sun.copy(T.dir);L.position.copy(T.dir)}
 if(moon){L.color.copy(T.moon);L.intensity=.42*ss(-5,-11,el)*(1-.9*thick)*(1-.6*smog)}
 else{L.color.copy(light.sunCol);if(el<31)L.color.lerp(T.sunLow,(1-ss(1,27,el))*.85);else L.color.lerp(T.sunHigh,ss(31,46,el)*.6);L.intensity=light.sun0*(1-.12*low)*(ss(-2.5,11,el)+.42*rift*ss(-3,2,el))*(1-.96*thin)**(1+.6*co)*(1-.6*Math.min(1,smog))*(1+.35*rift)}
 // ---- the light of the sky: how much, and its colour
 let k=.105+.895*day*day;k*=1+.22*cloud-.1*rain-.28*storm-.12*Math.min(1,smog);k*=1+(LIFT-1)*day*(1-.75*thick);k+=.085*glow;const t=T.tint.setRGB(1,1,1).lerp(T.dusk,low*.8*(1-cloud*.6)*(1-.8*rift)).lerp(T.night,night*.9);{const g=cloud*(1-.6*night)*(1-rift);t.r*=1+(T.grey.r-1)*g;t.b*=1+(T.grey.b-1)*g}t.lerp(T.brown,Math.min(1,smog)*.75*day);
 k*=1-.16*rift;t.r*=1-.14*rift;t.b*=1+.14*rift;/* one warm source, everything else is lit by the cool clouds */if(flash){k+=flash*.75;t.lerp(T.moon,flash*.5)}
 const st=T.sky.copy(t);
 // what lights the shade: with the looks the sky's own neutral light, the warm of the evening and the brown of a grey day stay in the sky and in the sun
 if(co>0){const e=low*.8*(1-cloud*.6)*(1-.8*rift)*(1-night*.9)*co*.92,g=cloud*(1-.6*night)*(1-rift)*co*.9;t.r*=(1-(1-1/T.dusk.r)*e)*(1-(1-1/T.grey.r)*g)*(1-.05*co*day);t.g*=1+(1/T.dusk.g-1)*e;t.b*=(1+(1/T.dusk.b-1)*e)*(1+(1/T.grey.b-1)*g)*(1+.09*co*day);k*=1+.10*grey*day*co}
 // After sunset the dome of the sky fades much later than the sun and holds the shade. A sun on the horizon still paints what it reaches: that contrast of warm and cool, not a brighter shade, gives the evening its depth
 const fine=(1-thick)*(1-.7*Math.min(1,smog)),twilight=ss(12,-3,el)*ss(-13,0,el)*fine;k+=.5*twilight;t.r*=1-.09*twilight;t.b*=1+.1*twilight;if(!moon)L.intensity+=2.7*ss(-4,0,el)*(1-ss(1,10,el))*fine;
 scene.environmentIntensity=light.env0*k;wx[8]=t.r;wx[9]=t.g;wx[10]=t.b;
 const ro=light.ro0-(az-light.az0/RAD)*RAD*(s&&!light.fixed?1:0),c=Math.cos(ro),n=Math.sin(ro),A=ambient.uAmb.value,a=light.env0*k;scene.environmentRotation.y=ro;
 // turned by ro about y: x' = x c + z s, z' = z c - x s
 A[0].copy(A0[0]).multiplyScalar(a);A[2].copy(A0[2]).multiplyScalar(a);A[1].copy(A0[1]).multiplyScalar(c*a).addScaledVector(A0[3],n*a);A[3].copy(A0[3]).multiplyScalar(c*a).addScaledVector(A0[1],-n*a);for(let i=0;i<4;i++){const v=A[i];v.x*=t.r;v.y*=t.g;v.z*=t.b}
 // ---- a low sun rakes over the upper floors of one side of the street, and they light the other side and the road: against the sun more than towards it
 {const b=.75*(1-.5*co)*ss(-4,5,el)*(1-ss(9,25,el))*(1-thick)*(1-.5*Math.min(1,smog))*(moon?0:1),v=b-ss(3,-1,el)*ss(-11,-1,el)*fine/* below 0: the glow over the sunset itself lights what faces it, the rest keeps the cool sky */,q=1.5*Math.abs(v)/Math.PI/* leaves let it through as well */,d=T.dir,o=v>0?.62:.5,x=v>0?-.38*d.x:.5*Math.sin(az*RAD),z=v>0?-.38*d.z:-.5*Math.cos(az*RAD);wx[27]=v;for(const[i,s]of[[0,o],[1,x],[3,z]]){A[i].x+=BOUNCE[0]*q*s;A[i].y+=BOUNCE[1]*q*s;A[i].z+=BOUNCE[2]*q*s}}
 // Keep the solar bearing after the key light switches to the moon at -5 degrees.
 const fair=1-ss(0,.35,Math.max(fog,rain,snow,dust)),blue=ss(1,-4,el)*ss(-12,-5,el)*fair,after=blue*(1-.65*cloud);
 const tw=U.uTw.value.set(Math.sin(az*RAD),-Math.cos(az*RAD),after,night+(ss(-6,-12,el)-night)*fair);
 // ---- the air
 const f=T.fog.copy(FOG0),bad=Math.max(rain,cloud*.55);f.lerp(T.rainDay,bad*.8).lerp(T.snowDay,snow*.8).lerp(T.smogDay,Math.min(1,smog*.95)).lerp(T.dustDay,dust*.8).lerp(T.fogDay,fog);const dim=day**1.35;/* the sky stays bright longer than the ground does: a street at sunset lies dark under a pale sky */f.multiplyScalar(.02+.98*dim);f.r*=1+(st.r-1)*low;f.g*=1+(st.g-1)*low;f.b*=1+(st.b-1)*low;
 f.r+=T.fogNight.r*night+T.glow.r*glow;f.g+=T.fogNight.g*night+T.glow.g*glow;f.b+=T.fogNight.b*night+T.glow.b*glow;if(flash){f.r+=.2*flash;f.g+=.24*flash;f.b+=.34*flash}
{const q=1-.57*rift;f.r*=q*(1-.06*rift);f.g*=q;f.b*=q*(1+.06*rift)}
 f.r+=.032*after;f.g+=.038*after;f.b+=.055*after;
 scene.fog.color.copy(f);look.sky[0]=f.r;look.sky[1]=f.g;look.sky[2]=f.b;scene.fog.density=.00042+.0015*rift+.0005*(s?.wet??0)*(1-rain)+(AIR-.00042)*day+.0115*fog*fog+.0060*(s?.haze??0)+.0042*dust+.0014*rain+.0016*storm+.0042*snow*(.5+.5*(s?.wind??0));
 wx[50]=ss(.2,.8,fog)*(1-night);
 // ---- the sky and the mountains
 const w=hazeW,K=.018+.982*dim;w[0]=K*st.r*(1-.35*cloud);w[1]=K*st.g*(1-.33*cloud);w[2]=K*st.b*(1-.3*cloud);w[3]=Math.min(1,fog*1.4+smog*1.15+rain*.75+snow*1.1+storm*.3);w[4]=night*power;w[5]=cloud;w[6]=(ro-light.ro0)/(2*Math.PI);
 U.uRo.value.set(c,n);{const v=.95*(1+.3*low*(1-thick));U.uTint.value.setRGB(w[0]/(1-.35*cloud)*v,w[1]/(1-.33*cloud)*v,w[2]/(1-.3*cloud)*v)}U.uSun.value.copy(T.dir);U.uK.value.set(cloud,night,low*(1-.8*cloud*(1-rift)),s?1-ss(9,17,Math.abs(el-31)):1);
 U.uF.value.set(Math.min(1,fog*1.3+smog*1.05+rain*.5+snow*.8+cloud*.15),fog*.2>smog*.7?.5:fog>.3?.7:smog>.3?1.15:3.6,flash,glow);U.uT.value=(s?.hour??0)*60;U.uG.value=(s?.gap??0)*(.35+.65*(1-ss(12,30,el)));U.uB.value.set(moon?1:0,ss(-3,2,el),storm,.1+.9*day);
 U.uGrey.value.setRGB(.40,.44,.49).lerp(T.snowDay,snow*.5).multiplyScalar((.012+.988*day*day)*(1-.5*storm));if(night>0){U.uGrey.value.r+=.05*glow;U.uGrey.value.g+=.036*glow;U.uGrey.value.b+=.024*glow}
 // ---- the air towards the sun, and the camera
 const hazy=ss(-6,5,el)*(1-ss(18,46,el)),clear=(1-.92*thin)*(1-.5*Math.min(1,smog))*(1-dust*.5);scene.fog.density+=.00042*hazy*(1-thin);
 {const a=clear*(moon?.012:.16+.55*hazy)*(moon?1:ss(-7,5,el)),o=L.color,u=.2-.19*rift;wx[32]=o.r*a;wx[33]=(o.g*.8+u*o.r)*a;wx[34]=(o.b*.8+u*o.r)*a;wx[35]=1-.74*thick}
 {const e=Math.max(moon?47:-2,el)*RAD,b=(moon?205:az)*RAD;wx[36]=Math.sin(b)*Math.cos(e);wx[37]=Math.sin(e);wx[38]=-Math.cos(b)*Math.cos(e);wx[39]=1/260}
 if(blue>0){ // the same amber strip in the haze on distant buildings
  wx[32]+=(.21*(1-.65*cloud)-wx[32])*blue;wx[33]+=(.063*(1-.65*cloud)-wx[33])*blue;wx[34]+=(.018*(1-.65*cloud)-wx[34])*blue;
  wx[36]+=(tw.x-wx[36])*blue;wx[37]*=1-blue;wx[38]+=(tw.y-wx[38])*blue}
 {const G=LOOKS,g=thick*(1-night),v=i=>{const a=G.day[i]+(G.low[i]-G.day[i])*hazy,b=a+(G.night[i]-a)*night;return b+(G.grey[i]-b)*g};for(let i=0;i<3;i++){look.low[i]=v(i);look.high[i]=v(i+3)}
  look.exposure=1.5*(1+.38*ss(-9,1,el)*(1-ss(5,24,el)))*(1+.12*night);look.sat=1.04-.1*g-.06*night;look.glow=.05+.06*night;const K=LOOK[lookN];look.shade=K.ao;look.exposure*=K.key+(K.eve-K.key)*(1-ss(4,16,el));{const E=1-ss(3,13,el),d=Math.max(s?.gap??0,.35*cloud);look.exposure*=(1+.09*grey*day*co)*(1-K.dim*(E*d+.35*rift+.55*(1-ss(5,24,el))*(1-night**3)*(1-d)*(1-rift)));look.lift=K.lift*(E*(.45+.55*d));look.sat*=(1-.10*rift*Math.sign(K.dim))*(1-.16*co*grey)*(1-.05*co*low*(1-rift))}look.toe=1.5+(K.toe-1.5)*(1-.7*Math.max(night,rift,.9*grey*day));/* at night the lamps make the contrast, what lies beside them has to stay readable */look.mid=K.mid;look.quiet=K.sat;look.clean=K.clean;look.soft=K.soft;look.grain=K.grain;look.answer=[K.spec*(1-.3*grey),K.joint,K.hid*(1-.75*night)*(1-.85*grey)];look.place=K.place*(1-.35*night);
 // what comes back from ground and walls, as strong as they are lit: about a quarter of what falls on them, in the colour of dust and plaster
 {const e=Math.max(0,T.dir.y),q=L.intensity*(.10*e+.05*Math.sqrt(1-e*e))*(moon?.5:1),v=ambient.uAmb.value[0];const r=1.06*(q*L.color.r+.62*v.x),g=q*L.color.g+.62*v.y,b=.90*(q*L.color.b+.62*v.z),m=.3*r+.6*g+.1*b,u=1-.72*co;wx[44]=m+(r-m)*u;wx[45]=m+(g-m)*u;wx[46]=m+(b-m)*u}}
 wx[49]=rift*(1-night*.6);light.el=el;light.layer=.0034*rift*(1-.55*night)+.0011*(s?.wet??0)*(1-rain)*(s?.gap??0)+co*(1-rift)*(1-night)*(.0009*ss(-4,3,el)*(1-ss(14,30,el))+.0004*grey);w[7]=rift*(1-.7*night);light.night=night;light.day=day;return light}
// ---------------------------------------------------------------- the sky: the photograph, clouds, sunset, stars, moon, haze. One call, drawn last among the solid things, so only where the sky is seen
function createSky(hdr){const V=(...a)=>({value:new THREE.Vector4(...a)});
 const m=new THREE.ShaderMaterial({fog:true,depthWrite:false,side:THREE.BackSide,uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),tSky:{value:hdr},uRo:{value:new THREE.Vector2(1,0)},uTint:{value:C(.95,.95,.95)},uGrey:{value:C()},uSun:{value:new THREE.Vector3(0,1,0)},uK:V(),uF:V(),uB:V(),uTw:V(),uT:{value:0},uG:{value:0},uWx:{value:wx}},
 vertexShader:`varying vec3 vD;varying float vFogDepth;void main(){vD=position;vFogDepth=0.;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,
 fragmentShader:`const vec3 ZEN=vec3(${SKY_ZEN}),LOW=vec3(${SKY_LOW});uniform vec4 uWx[14];uniform sampler2D tSky;uniform vec2 uRo;uniform vec3 uTint,uGrey,uSun,fogColor;uniform vec4 uK,uF,uB,uTw;uniform float uT,uG;varying vec3 vD;
 ${AIR_GLSL}
 float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){return vn(p)*.5+vn(p*2.1+3.)*.26+vn(p*4.3+9.)*.15+vn(p*8.7+1.)*.09;}
 // heavy clouds: dark blue-grey banks with a torn lower edge, a clear strip under them where the sun is. The sun stands in the strip and lights the banks from below and from the side; away from it all stays cool
 vec3 heavy(vec3 d,float e,float side,float sd){float h=max(e,0.),near=side*side*side*side;vec2 p=d.xz/(h+.17)*.40,sh=normalize(uSun.xz+1e-5);p+=vec2(uT*.004,uT*.0013);
  vec2 q=p+.75*vec2(vn(p*1.1+4.),vn(p*1.1+11.));vec2 qs=q+sh*.12;float b0=.31*vn(q)+.16*vn(q*2.1+3.)+.38*vn(q*.55+2.),b=b0+.093*vn(q*4.3+9.)+.056*vn(q*8.7+1.),bs=b-b0+.31*vn(qs)+.16*vn(qs*2.1+3.)+.38*vn(qs*.55+2.),w=vn(q*9.)*.6+vn(q*21.)*.4-.5,t=smoothstep(.35,.63,b+.17*w),rel=clamp((b-bs)*9.+.22*w,-1.,1.);
  // overhead they are heaviest; near the strip their undersides carry its colour
  vec3 g=uGrey*vec3(.80,.90,1.16)*(.085+.50*t)*(1.+.55*rel)*mix(1.10,.52,smoothstep(.10,.75,h))*mix(vec3(1.),vec3(1.40,1.0,.82),uK.z*near*exp(-h*2.2));g+=uK.z*mix(vec3(.70,.20,.075),vec3(1.05,.36,.085),near)*(max(0.,rel)*.62+.10*t)*(.25*side*side+near)*exp(-h*4.6)*.56;
  float top=mix(.035,.165,near)+.42*(b-.46)*mix(.35,1.,near),open=1.-smoothstep(top-.012,top+.045+.05*t,e+.05*w*(.4+near));
  vec3 s=uGrey*vec3(.85,.93,1.10)*1.15;s=mix(s,mix(vec3(.52,.135,.040),vec3(1.12,.40,.085),smoothstep(.80,1.,side)*exp(-h*9.)),uK.z*smoothstep(.45,.93,side))*(.72+.28*exp(-h*7.))*(1.+.22*w);
  if(uB.x<.5)s+=uB.y*(vec3(1.,.60,.24)*.55*pow(sd,70.)+vec3(1.,.72,.40)*9.*smoothstep(.99985,.99994,sd));return mix(g,s,open);}
 void main(){vec3 d=normalize(vD);float e=d.y;vec3 o=vec3(d.x*uRo.x-d.z*uRo.y,e,d.z*uRo.x+d.x*uRo.y);
 vec3 c=texture2D(tSky,vec2(atan(o.z,o.x)*.15915494+.5,asin(clamp(e,-1.,1.))*.31830989+.5)).rgb;
 // away from the painted hour the photographed sun is taken out and a drawn one stands where the light comes from
 {float f=exp(-max(e,0.)*4.);c=mix(c,mix(ZEN,LOW,f),uB.w*(.72+.23*f));}
 if(uK.w<1.)c=min(c,mix(vec3(1.5),vec3(200.),uK.w*uK.w*uK.w));c*=uTint;float sd=max(0.,dot(d,uSun)),clear=1.-uK.x;
 vec2 dh=normalize(d.xz+1e-5),sh=normalize(uSun.xz+1e-5);float side=clamp(.5+.5*dot(dh,sh),0.,1.);/* a hair below 0 opposite the sun would be no number in pow() */
 if(uTw.z>0.){
  float west=clamp(.5+.5*dot(dh,uTw.xy),0.,1.),h=max(e,0.);side=mix(side,west,smoothstep(0.,.25,uTw.z));west*=west;
  vec3 band=mix(vec3(.014,.036,.105),vec3(.025,.19,.25),1.-smoothstep(.10,.48,h));
  band=mix(band,vec3(.82,.22,.038),1.-smoothstep(.025,.19,h));
  c+=uTw.z*mix(vec3(.008,.018,.052),band,west*west);
 }
 c+=uK.z*(1.-uTw.z)*mix(vec3(.12,.10,.08),vec3(1.05,.44,.13),side*side*side)*exp(-abs(e)*mix(7.,4.,side))*(.35+.65*side);
 if(uB.x<.5)c+=(1.-uK.w)*uB.y*clear*(vec3(1.,.62,.3)*.5*pow(sd,60.)+vec3(1.,.8,.55)*14.*smoothstep(.99985,.99994,sd));
 if(uTw.w>0.){vec3 a=abs(d);vec2 q=a.y>a.x&&a.y>a.z?d.xz/a.y:a.x>a.z?d.zy/a.x+7.:d.xy/a.z+13.;q*=130.;vec2 i=floor(q),f=fract(q)-.5;float r=h2(i);
  float bright=fract(r*337.); // faint stars emerge last
  c+=uTw.w*clear*(1.-uF.w*.45)*smoothstep(.0,.3,e)*step(.965,r)*smoothstep(.2,.02,length(f-(vec2(h2(i+3.),h2(i+9.))-.5)*.5))*(.12+.7*bright)*smoothstep(.7,1.,bright+(1.-uK.y)+uTw.w)*vec3(.85,.92,1.);}
 if(uB.x>.5){float md=dot(d,uSun);c+=uK.y*clear*(vec3(.85,.88,.9)*(.75+.35*vn(d.xy*90.))*smoothstep(.99990,.99993,md)+vec3(.12,.15,.2)*pow(max(0.,md),220.));}
 if(uK.x>.01&&uG<.99){vec2 p=d.xz/(max(e,0.)+.16);float n=fb(p*.9+uT*.012),m=fb(p*2.3-uT*.02+n);float cv=smoothstep(1.02-uK.x*1.05,1.3-uK.x*.75,n+.35*uK.x);vec3 g=uGrey*(.38+1.2*m*(.5+n))*(1.+.25*smoothstep(.0,.5,e));g+=uTint*vec3(.9,.5,.28)*uK.z*side*.6*(1.-uG);
  g+=uF.z*vec3(.55,.65,.95)*(.25+1.5*m*m);c=mix(c,g,clamp(cv,0.,1.));}
 c+=uF.w*vec3(.085,.060,.040)*exp(-max(e,0.)*4.);
 if(uG>.01)c=mix(c,heavy(d,e,side,sd),uG);
 // over the roofs the sky goes over into the air of the streets, the same rule as on the houses
 vec3 air=airCol(fogColor,d);c=mix(c,max(air,c*.72),.62*exp(-max(e,0.)*mix(13.,24.,uG)));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,air,clamp(uF.x*(1.-.85*uG)*1.12*exp(-max(e,0.)*uF.y),0.,1.));
 // well under the horizon there is ground everywhere; where two pieces of it do not meet to the millimetre, or a renderer rounds a long edge in two ways at the border of the picture, something as dark as grass shows through and not a row of pale dots. From a hill the edge of the world lies lower
 {float lo=.022+max(0.,cameraPosition.y)/9000.;gl_FragColor.rgb*=mix(vec3(1.),vec3(.155,.15,.075),smoothstep(lo,lo+.008,-e));}}`});
 const o=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),m);o.name='sky';o.frustumCulled=false;o.renderOrder=900;return o}
