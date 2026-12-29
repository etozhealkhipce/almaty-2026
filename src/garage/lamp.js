// The light of the menu 'Велосипед и форма': two soft boxes that travel with the lens and fall on him and his bicycle only, so that colours can be judged at night. Part of their materials and not a lamp of the
// scene: another lamp would make every shader of the city new. Off: one comparison per pixel. lamp.value.x: strength, 0 = off
import * as THREE from 'three';
export const lamp = { value: new THREE.Vector4(0, 0, 0, 0) };
/** put into onBeforeCompile of a standard or physical material, last */
export function lit(sh) {
  sh.uniforms.uLamp = lamp;
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uLamp;').replace('#include <opaque_fragment>', `if(uLamp.x>0.){ vec3 N=normalize(normal),E=normalize(vViewPosition),K=normalize(vec3(-.55,.62,.56)),S=normalize(vec3(.85,.25,.30)),U=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),R=reflect(-E,N);
 float r=max(.06,roughnessFactor),a=clamp(dot(N,K)*.62+.38,0.,1.),b=clamp(dot(N,S)*.6+.4,0.,1.),h=.5+.5*dot(N,U),w=mix(.05,.55,r),f=.04+.96*pow(1.-clamp(dot(N,E),0.,1.),5.)*(1.-r);
 vec3 base=mix(vec3(f),diffuseColor.rgb,metalnessFactor); float g=(smoothstep(.90-w,.90+w*.35,dot(R,K))*1.6+smoothstep(.93-w,.93+w*.3,dot(R,S))*.8+.18*h)*mix(1.,.35,r);
 outgoingLight+=uLamp.x*(diffuseColor.rgb*(1.-.75*metalnessFactor)*(.72*a*a+.26*b*b+.24*h)+base*g); }
#include <opaque_fragment>`);
}
