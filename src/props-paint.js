// The colour of the things made by hand (tools/props/close), the same rule from one metre (props-near.js) and from afar (props.js), so that nothing changes its colour on the way.
// A vertex carries the number of its colour: 4 x row + column, +64 = just this one, +128 = the same all along a street; else the place of the thing picks one of the four in the row.
import * as THREE from 'three';
export const pal = { value: Array.from({ length: 64 }, () => new THREE.Vector3(.2, .2, .2)) };
/** metres round the eye where pieces of props-near.js stand in the place of the flat fences of src/bits.js; 0 until they are there */
export const uNear = { value: 0 };
export const setColours = L => L?.forEach((c, i) => pal.value[i]?.set(...c));
/** pH, pN: hash and noise; pCol(code, hash of the thing, its place) */
export const PAINT = `uniform vec3 uPal[64];float pH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float pN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pH(i),pH(i+vec2(1,0)),f.x),mix(pH(i+vec2(0,1)),pH(i+vec2(1,1)),f.x),f.y);}
vec3 pCol(float c,float a,vec2 at){c=floor(c+.5);bool st=c>127.5;if(st)c-=128.;bool one=c>63.5;if(one)c-=64.;float r=floor(c*.25+.01),k=one?c-4.*r:floor(3.999*(st?pH(floor(at/90.)+.5):fract(a*13.1)));return uPal[int(r*4.+k+.5)];}
/* bleached, stained, dusty at the foot, a little differently at every place: a row does not look cast from one mould. pD = dust */
vec3 pAge(vec3 c,float a,vec3 ob,out float pD){float n=.6*pN(vec2(ob.x+ob.z,ob.y)*5.+a*40.)+.4*pN(vec2(ob.x-ob.z,ob.y)*17.);c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),.22*a)*(.84+.24*fract(a*7.3))*(.86+.28*n);pD=clamp(smoothstep(.45,0.,ob.y)*(.25+.75*n),0.,1.)*.55;return mix(c,vec3(.23,.195,.145),pD);}
`;
