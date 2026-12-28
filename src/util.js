import * as THREE from 'three';
const tl=new THREE.TextureLoader();
export function tex(name,srgb=true,rep=1){const t=tl.load('./tex/'+name+'.avif');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(rep,rep);return t}
export const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
export class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.a=[];this.i=[]}
 quad(a,b,c,d,n,uv,col,ex){const o=this.p.length/3;for(const q of[a,b,c,d])this.p.push(...q);for(let k=0;k<4;k++){this.n.push(...n);if(col)this.c.push(...col);if(ex)this.a.push(...ex)}this.u.push(...uv);this.i.push(o,o+1,o+2,o,o+2,o+3)}
 tri(a,b,c,col,uvs){const o=this.p.length/3;const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);if(n[1]<0){n=n.map(x=>-x);[b,c]=[c,b]}for(const q of[a,b,c]){this.p.push(...q);this.n.push(...n);if(col)this.c.push(...col);this.u.push(q[0],q[2])}this.i.push(o,o+1,o+2)}
 box(cx,cy,cz,sx,sy,sz,ry=0,col){const c=Math.cos(ry),s=Math.sin(ry),P=(x,y,z)=>[cx+x*c+z*s,cy+y,cz-x*s+z*c],N=(x,y,z)=>[x*c+z*s,y,-x*s+z*c];const x=sx/2,y=sy/2,z=sz/2;const f=[[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z],[0,0,1],sx,sy],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z],[0,0,-1],sx,sy],[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z],[1,0,0],sz,sy],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z],[-1,0,0],sz,sy],[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z],[0,1,0],sx,sz],[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z],[0,-1,0],sx,sz]];for(const q of f)this.quad(P(...q[0]),P(...q[1]),P(...q[2]),P(...q[3]),N(...q[4]),[0,0,q[5],0,q[5],q[6],0,q[6]],col)}
 build(ex){const g=new THREE.BufferGeometry();const f=(n,a,k)=>a.length&&g.setAttribute(n,new THREE.Float32BufferAttribute(a,k));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);if(ex)f(ex,this.a,4);g.setIndex(this.i);return g}}
/** cracks in asphalt, for the streets (ground.js) and the yards of the landmarks (landmarks/material.js); needs h21. Never draw them as abs(noise-.5): those are contour lines and curl */
export const CRACK=`
// metres to the nearest crack: straight pieces from one random point to the next along p.y, one row of them every s.x metres, each row beginning elsewhere. gap = share of missing pieces; 0 = none missing and no branches. Two hashes
float crack(vec2 p,vec2 s,float amp,float sd,float gap){vec2 c=p/s;c.y+=fract(floor(c.x)*.618);vec2 k=floor(c);float a=h21(mod(k,289.)+sd),b=h21(mod(k+vec2(0.,1.),289.)+sd),x=(c.x-k.x-.5-(a-.5)*amp)*s.x,y=(c.y-k.y)*s.y,l=(b-a)*amp*s.x/s.y,d=fract(a*31.7+b*17.3)>=gap?abs(x-l*y)/sqrt(1.+l*l):9.;
 if(gap>0.&&fract(a*29.3)>.6){vec2 g=vec2(fract(a*13.1)>.5?.62:-.62,.785),q=vec2(x,y);d=min(d,length(q-g*clamp(dot(q,g),0.,s.y*.6)));}return d;}
// small bends every third of a metre
vec2 kink(vec2 p){vec2 z=mod(floor(p.yx/vec2(.34,2.9)),289.);p.x+=.1*(mix(h21(z),h21(z+vec2(1.,0.)),fract(p.y/.34))-.5);return p;}
// where the ground gave way: a net of blocks of no two sizes
float crackNet(vec2 p){return min(crack(p,vec2(.37,.29),.85,5.,0.),crack(p.yx,vec2(.33,.41),.85,9.,0.));}
// metres outside a line of tar over a closed crack, straight, along the street or across it; share = how many of the places have one
float tarLine(vec2 p,float share){vec2 c=p/vec2(6.1,19.),k=floor(c);float h=h21(mod(k,289.)+41.);if(fract(h*61.)>=share)return 9.;vec2 q=(c-k-.5-vec2(fract(h*7.)-.5,fract(h*17.)-.5)*.5)*vec2(6.1,19.);bool w=fract(h*5.)>.62;if(w)q=q.yx;q.x+=q.y*(fract(h*19.)-.5)*.08;return max(abs(q.x),abs(q.y)-(w?1.6:2.5+4.*fract(h*29.))+.02);}
`;
export const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*9.1)*.08;}
// fine noise far from the origin: h21 has no digits left for cells beyond a few thousand and turns into stripes, so the cells are counted mod 289
float grain(vec2 p){vec2 i=floor(p),f=p-i,a=mod(i,289.),b=mod(i+1.,289.);f=f*f*(3.-2.*f);return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y);}`;
