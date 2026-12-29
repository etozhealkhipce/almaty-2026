// The soil beside kerbs, slabs and gravel near the eye, the crumbled rim of yard asphalt, dust and leaves in the joint, and the grass that leans out over all of it (edges.js): one mesh, one draw,
// made cell by cell as the kerb stones are (kerb-view.js). The strips cover less and less towards their rims: noise in the world decides which grains are left, so no edge of a strip is ever seen.
import * as THREE from 'three'; import { TNOISE, GROUND_NOISE } from './ground.js'; import { tex } from './util.js'; import { soilIn } from './edges.js';
const FADE = [7.5, 12.5], U = { value: { x: 0, y: 0, z: 0 } };                        // metres from the eye; x, z of the eye and how far the cells are there
export const SOIL = { name: 'soil', make: soilIn, size: { pos: 3, nor: 4, tint: 4 }, names: { pos: 'position', nor: 'normal', tint: 'aV' }, type: { pos: Float32Array, nor: Int8Array, tint: Uint8Array }, U, near: 13.5 };
export function soilMaterial() {
  const m = new THREE.MeshStandardMaterial({ roughness: .96, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.customProgramCacheKey = () => 'edge-soil';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { tNo: GROUND_NOISE, tDirt: { value: tex('Ground037_Color') }, uSoil: U });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aV;varying vec4 vV;varying vec2 vG;varying float vK;uniform vec3 uSoil;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvG=position.xz+modelMatrix[3].xz;vV=vec4(aV.x*2.008,aV.y*2.008,aV.z,aV.w);{float d=distance(vG,uSoil.xy);vK=(1.-smoothstep(${FADE.map(v => v.toFixed(1)).join()},d))*step(d,uSoil.z);if(aV.w>.05)transformed.y-=(1.-vK)*.3*aV.z;}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vV;varying vec2 vG;varying float vK;uniform sampler2D tDirt;' + TNOISE)
      .replace('#include <map_fragment>', `bool blade=vV.w>.05;float px=max(length(dFdx(vG)),length(dFdy(vG))),fi=1.-smoothstep(.006,.03,px);
 if(blade){if(vK<.02)discard;/* green, dry and straw side by side; the tip is lighter */float t=clamp((vV.w-.1)/.9,0.,1.),z=clamp(vV.z,0.,1.);vec3 g=dryLawn(mix(vec3(.13,.15,.05),vec3(.20,.19,.085),fract(t*7.)),vG);g=mix(g,vec3(.36,.29,.15),step(.72,t)*.8);diffuseColor.rgb=g*mix(.62,1.35,z);}
 else{float n1=vn(vG*2.6+7.),n2=vn(vG*9.1),n3=vn(vG*31.),n4=vn(vG*83.),c=vV.x-(1.-vK)*1.6+(n1-.5)*.62+(n2-.5)*.52+(n3-.5)*.34*fi;
  // loose leaves and stalks that the wind has left along the stone
  vec2 lc=vG*19.,li=floor(lc);float lh=h21(li*.37+3.1);vec2 lq=fract(lc)-.5-(vec2(fract(lh*37.),fract(lh*91.))-.5)*.35;float la=lh*41.,lo=cos(la),lz=sin(la);lq=mat2(lo,lz,-lz,lo)*lq;float leaf=step(.90-.07*clamp(vV.y,0.,1.),lh)*(1.-smoothstep(.30,.36,length(lq*vec2(1.,2.1+lh))))*fi*step(.12,vV.x)*step(.5,vK);
  if(c<.5&&leaf<.5)discard;vec3 d=texture2D(tDirt,vG/.9).rgb;float l=dot(d,vec3(.33));d=mix(vec3(l),d,.45)*vec3(.62,.52,.40);float dry=clamp(vV.y,0.,1.);d=mix(d,vec3(.17,.138,.10),.55);/* August: the soil is dry on top */
  vec3 q=mix(d*mix(.75,1.05,n1),mix(d*1.25,vec3(.33,.28,.205),.6)*(.8+.4*n2),dry);q*=1.+fi*(.42*(n3-.5)+.30*(n4-.5));
  // clods and little stones
  {vec2 sg=vG*31.,si=floor(sg);float sh=h21(mod(si,289.)+3.);vec2 so=sg-si-.5-(vec2(fract(sh*37.),fract(sh*91.))-.5)*.4;q=mix(q,vec3(.31,.285,.245)*(.6+.6*fract(sh*53.)),fi*step(.86,sh)*(1.-smoothstep(.15,.30,length(so*vec2(1.,1.+.8*fract(sh*13.))))));}
  // crumbs of old asphalt where the sheet has broken away
  float as=smoothstep(1.15,1.75,vV.y+.7*(n2-.5));q=mix(q,vec3(.155,.148,.138)*(.55+.9*n3)*(1.+.5*step(.72,n4)*fi),as);
  // moss and thin turf in the soil
  q=mix(q,dryLawn(vec3(.12,.14,.05),vG),(1.-as)*.55*smoothstep(.52,.70,vn(vG*6.3+20.)*.6+n1*.4)*(1.-.6*dry));
  q*=mix(.72,1.,smoothstep(.45,.75,c));/* the rim of the clods lies in shade */
  if(leaf>.5){float h=fract(lh*53.);q=(h<.4?vec3(.36,.24,.08):h<.7?vec3(.25,.15,.06):h<.86?vec3(.17,.10,.05):vec3(.30,.27,.10))*(.8+.4*n3);}
  diffuseColor.rgb=q;}`)
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nif(!blade&&fi>.01){float e=.004+px;vec2 g=vec2(vn((vG+vec2(e,0.))*31.)-n3_(vG),vn((vG+vec2(0.,e))*31.)-n3_(vG))/e*.010+vec2(vn((vG+vec2(e,0.))*9.1)-n2_(vG),vn((vG+vec2(0.,e))*9.1)-n2_(vG))/e*.022;g*=fi/max(1.,length(g)/.7);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}`)
      .replace('void main() {', 'float n2_(vec2 p){return vn(p*9.1);}float n3_(vec2 p){return vn(p*31.);}\nvoid main() {')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.3;material.specularColorBlended*=.3;material.specularF90=.1;'); };
  return m; }
