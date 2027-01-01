import * as THREE from 'three';import {small,surface,list,corners,Floats} from './small.js';import {picture} from './ask.js';
const kept=new Map();
export function tex(name,srgb=true,rep=1){if(small.on){const t=surface('./tex/'+name+'.avif',srgb);t.repeat.set(rep,rep);return t}if(name==='Grass004_Color'){/* also asked for by the landmarks and the zones: one copy on the card; only the ground asks for a repeat, the others count in metres themselves */const o=kept.get(name);if(o){if(rep!==1)o.repeat.set(rep,rep);return o}}const t=new THREE.Texture();if(typeof Image==='function')/* the thread of the tiles has no pictures */picture('./tex/'+name+'.avif').then(i=>{t.image=i;t.needsUpdate=true}).catch(e=>console.warn('picture',name,e));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(rep,rep);kept.set(name,t);return t}
export const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
/** a list → attribute, the numbers of the corners → what setIndex takes */
export const floats=(a,k)=>a instanceof Floats?new THREE.BufferAttribute(a.take(),k):new THREE.Float32BufferAttribute(a,k);
export const numbers=a=>a instanceof Floats?new THREE.BufferAttribute(a.take(),1):a;
export class Geo{constructor(){this.p=list();this.n=list();this.u=list();this.c=list();this.a=list();this.i=corners()}
 quad(a,b,c,d,n,uv,col,ex){const o=this.p.length/3;for(const q of[a,b,c,d])this.p.push(...q);for(let k=0;k<4;k++){this.n.push(...n);if(col)this.c.push(...col);if(ex)this.a.push(...ex)}this.u.push(...uv);this.i.push(o,o+1,o+2,o,o+2,o+3)}
 tri(a,b,c,col,uvs){const o=this.p.length/3;const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);if(n[1]<0){n=n.map(x=>-x);[b,c]=[c,b]}for(const q of[a,b,c]){this.p.push(...q);this.n.push(...n);if(col)this.c.push(...col);this.u.push(q[0],q[2])}this.i.push(o,o+1,o+2)}
 box(cx,cy,cz,sx,sy,sz,ry=0,col){const c=Math.cos(ry),s=Math.sin(ry),P=(x,y,z)=>[cx+x*c+z*s,cy+y,cz-x*s+z*c],N=(x,y,z)=>[x*c+z*s,y,-x*s+z*c];const x=sx/2,y=sy/2,z=sz/2;const f=[[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z],[0,0,1],sx,sy],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z],[0,0,-1],sx,sy],[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z],[1,0,0],sz,sy],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z],[-1,0,0],sz,sy],[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z],[0,1,0],sx,sz],[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z],[0,-1,0],sx,sz]];for(const q of f)this.quad(P(...q[0]),P(...q[1]),P(...q[2]),P(...q[3]),N(...q[4]),[0,0,q[5],0,q[5],q[6],0,q[6]],col)}
 build(ex){const g=new THREE.BufferGeometry();const f=(n,a,k)=>a.length&&g.setAttribute(n,floats(a,k));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);if(ex)f(ex,this.a,4);g.setIndex(numbers(this.i));return g}
 /** the lists are not needed after build(): a material that remembers its house by a closure kept 180 MB of them */
 empty(){for(const k of'pnucai')this[k]=[]}}
/** cracks in asphalt, for the streets (ground.js) and the yards of the landmarks (landmarks/material.js); needs h21. Never draw them as abs(noise-.5): those are contour lines and curl */
export const CRACK=`
// metres to the nearest crack: straight pieces from one random point to the next along p.y, one row of them every s.x metres, each row beginning elsewhere. gap = share of missing pieces; 0 = none missing and no branches. Two hashes
float crack(vec2 p,vec2 s,float amp,float sd,float gap){vec2 c=p/s;c.y+=fract(floor(c.x)*.618);vec2 k=floor(c);float a=h21(mod(k,289.)+sd),b=h21(mod(k+vec2(0.,1.),289.)+sd),x=(c.x-k.x-.5-(a-.5)*amp)*s.x,y=(c.y-k.y)*s.y,l=(b-a)*amp*s.x/s.y,d=fract(a*31.7+b*17.3)>=gap?abs(x-l*y)/sqrt(1.+l*l):9.;
 if(gap>0.&&fract(a*29.3)>.6){vec2 g=vec2(fract(a*13.1)>.5?.62:-.62,.785),q=vec2(x,y);d=min(d,length(q-g*clamp(dot(q,g),0.,s.y*.6)));}return d;}
// small bends every third of a metre
vec2 kink(vec2 p){vec2 z=mod(floor(p.yx/vec2(.34,2.9)),289.);p.x+=.1*(mix(h21(z),h21(z+vec2(1.,0.)),fract(p.y/.34))-.5);return p;}
// where the ground gave way: metres to the edge between the two nearest of four scattered points, so the blocks have three to six straight sides and no row or column. Four hashes, as before
float crackNet(vec2 p){p/=.27;vec2 i=floor(p-.5),A=vec2(0.),B=vec2(0.);float a=9.,b=9.;for(int k=0;k<4;k++){vec2 c=i+vec2(k&1,k>>1);float h=h21(mod(c,289.)+5.);vec2 q=c+.5+(vec2(fract(h*37.),fract(h*91.))-.5)*.85-p;float d=dot(q,q);if(d<a){b=a;B=A;a=d;A=q;}else if(d<b){b=d;B=q;}}return(b-a)*.5/max(length(B-A),.05)*.27;}
// metres outside a line of tar over a closed crack, straight, along the street or across it; share = how many of the places have one
float tarLine(vec2 p,float share){vec2 c=p/vec2(6.1,19.),k=floor(c);float h=h21(mod(k,289.)+41.);if(fract(h*61.)>=share)return 9.;vec2 q=(c-k-.5-vec2(fract(h*7.)-.5,fract(h*17.)-.5)*.5)*vec2(6.1,19.);bool w=fract(h*5.)>.62;if(w)q=q.yx;q.x+=q.y*(fract(h*19.)-.5)*.08;return max(abs(q.x),abs(q.y)-(w?1.6:2.5+4.*fract(h*29.))+.02);}
`;
/** the lawn of late August out of the picture Grass004 (gr) at a place g in metres; needs vn and fbm. The same everywhere: src/ground.js, landmarks/material.js, painted lawns of the zones (buildings.js) */
export const LAWN=`
vec3 dryLawn(vec3 gr,vec2 g){float lum=dot(gr,vec3(.3,.6,.1));gr=mix(vec3(lum),gr,.46)*mix(vec3(.84,.92,.58),vec3(1.14,1.06,.66),fbm(g*.05+4.))*(.78+.44*vn(g*.83));
 // August without rain: straw in wide patches, green only where somebody waters
 return mix(gr,vec3(lum)*vec3(1.42,1.23,.74),.74*smoothstep(.40,.64,fbm(g*.085+30.)+.22*(vn(g*1.3)-.5)));}
`;
/** share of a pixel that a row of windows covers: x in window bays, d = width of the window in bays, w = width of the pixel in bays. Exact, so it needs no hash and does not shimmer; smaller than a bay it goes over into the mean */
export const ROWS='\nfloat rowOf(float x,float d,float w){w=max(w*1.5,.01);vec2 a=vec2(x+.5*w,x-.5*w)-.5+.5*d;a=floor(a)*d+min(fract(a),vec2(d));return mix(clamp((a.x-a.y)/w,0.,1.),d,smoothstep(.75,1.25,w));}\n// lit windows too small to be seen one by one: a light here and there, in cells of 1, 2, 4 … windows so that none is smaller than a pixel. g = bay and storey, px = the pixel in them, sd = the house, w = how many are lit; needs h21\nfloat farLit(vec2 g,vec2 px,float sd,float w){vec2 c=exp2(ceil(log2(max(px*1.4,vec2(1.)))));float k=max(c.x,c.y);return step(1.-w*.32,h21(floor(g/c)+sd*97.+k*7.))*.42;}\n';
export const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*9.1)*.08;}
// fine noise far from the origin: h21 has no digits left for cells beyond a few thousand and turns into stripes, so the cells are counted mod 289
float grain(vec2 p){vec2 i=floor(p),f=p-i,a=mod(i,289.),b=mod(i+1.,289.);f=f*f*(3.-2.*f);return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y);}`;
