import * as THREE from 'three';
const tl=new THREE.TextureLoader();
export function tex(name,srgb=true,rep=1){const t=tl.load('./tex/'+name+'.avif');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(rep,rep);return t}
export const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
export class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.a=[];this.i=[]}
 quad(a,b,c,d,n,uv,col,ex){const o=this.p.length/3;for(const q of[a,b,c,d])this.p.push(...q);for(let k=0;k<4;k++){this.n.push(...n);if(col)this.c.push(...col);if(ex)this.a.push(...ex)}this.u.push(...uv);this.i.push(o,o+1,o+2,o,o+2,o+3)}
 tri(a,b,c,col,uvs){const o=this.p.length/3;const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);if(n[1]<0){n=n.map(x=>-x);[b,c]=[c,b]}for(const q of[a,b,c]){this.p.push(...q);this.n.push(...n);if(col)this.c.push(...col);this.u.push(q[0],q[2])}this.i.push(o,o+1,o+2)}
 box(cx,cy,cz,sx,sy,sz,ry=0,col){const c=Math.cos(ry),s=Math.sin(ry),P=(x,y,z)=>[cx+x*c+z*s,cy+y,cz-x*s+z*c],N=(x,y,z)=>[x*c+z*s,y,-x*s+z*c];const x=sx/2,y=sy/2,z=sz/2;const f=[[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z],[0,0,1],sx,sy],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z],[0,0,-1],sx,sy],[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z],[1,0,0],sz,sy],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z],[-1,0,0],sz,sy],[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z],[0,1,0],sx,sz],[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z],[0,-1,0],sx,sz]];for(const q of f)this.quad(P(...q[0]),P(...q[1]),P(...q[2]),P(...q[3]),N(...q[4]),[0,0,q[5],0,q[5],q[6],0,q[6]],col)}
 build(ex){const g=new THREE.BufferGeometry();const f=(n,a,k)=>a.length&&g.setAttribute(n,new THREE.Float32BufferAttribute(a,k));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);if(ex)f(ex,this.a,4);g.setIndex(this.i);return g}}
export const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*9.1)*.08;}`;
