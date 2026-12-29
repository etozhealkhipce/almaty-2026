// Building kit of the landmarks: plain functions that fill typed arrays. No three, runs in a worker and in node (tools/places/view.mjs).
// Units are metres, y up, x east, z south, as in the city. A site has its own origin; an edge A → B belongs to a ring with positive area (as in world.json),
// its outward normal is (dz, -dx). In the frame of a wall (on, wall, text) x runs from B to A: from LEFT to RIGHT for somebody who looks at it from outside.
import earcut from 'earcut';
export const L={plaster:0,worn:1,brick:2,panel:3,concrete:4,travertine:5,granite:6,marble:7,metal:8,corrugated:9,bitumen:10,tiles:11,wood:12,paving:13,rust:14,stone:15};
/** kinds of surface: how material.js lights them */
export const KIND={solid:0,glass:1,bronze:2,water:3,lamp:4,leaf:5,screen:6};
const hex=h=>{const v=parseInt(h.slice(1),16);return[v>>16&255,v>>8&255,v&255]};
/** a material: layer of the texture arrays, colour '#rrggbb' (what the wall looks like on average), kind, gloss 0…1 (0 = as in the texture), rep = size of the texture, 1 = as it is */
/** mark s of a solid (material.js): 1 slabs 60 x 30 cm, 2 asphalt, 3 light falls on it, 4 plate with a cut pattern, 5 plaster with light grooves every metre, 6 facade panels 1.2 x 1.57 m, 8 small pavers 20 x 10 cm (uv in metres, along the rows); of a leaf: 7 dry lawn */
export const mat=(layer,color='#cccccc',kind='solid',gloss=0,rep=1,s=0)=>({s,l:L[layer]??0,c:hex(color),k:KIND[kind]??0,g:Math.round(gloss*255),rep});
export const rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const{PI,sin,cos,hypot,max,min,abs,floor,round}=Math;

class Buf{constructor(){this.d=0;this.n=0;this.cap=4096;this.p=new Float32Array(this.cap*3);this.nn=new Int8Array(this.cap*4);this.c=new Uint8Array(this.cap*4);this.u=new Float32Array(this.cap*2);this.a=new Uint8Array(this.cap*4);this.i=new Uint32Array(8192);this.ni=0}
 v(x,y,z,nx,ny,nz,m,u,w,seed){if(this.n===this.cap){this.cap*=2;for(const k of['p','nn','c','u','a']){const o=this[k],b=new o.constructor(o.length*2);b.set(o);this[k]=b}}const n=this.n,q=n*4;this.p[n*3]=x;this.p[n*3+1]=y;this.p[n*3+2]=z;this.nn[q]=round(nx*127);this.nn[q+1]=round(ny*127);this.nn[q+2]=round(nz*127);
  this.c[q]=m.c[0];this.c[q+1]=m.c[1];this.c[q+2]=m.c[2];this.c[q+3]=255-this.d;this.u[n*2]=u;this.u[n*2+1]=w;this.a[q]=m.l;this.a[q+1]=m.k;this.a[q+2]=seed;this.a[q+3]=m.g;return this.n++}
 t(a,b,c){if(this.ni+3>this.i.length){const b2=new Uint32Array(this.i.length*2);b2.set(this.i);this.i=b2}this.i[this.ni++]=a;this.i[this.ni++]=b;this.i[this.ni++]=c}
 pack(){const n=this.n;if(!this.ni)return null;let r=0;const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<n;i++)for(let j=0;j<3;j++){const v=this.p[i*3+j];if(v<lo[j])lo[j]=v;if(v>hi[j])hi[j]=v}const c=lo.map((v,j)=>(v+hi[j])/2);r=hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2;
  return{pos:this.p.slice(0,n*3),nor:this.nn.slice(0,n*4),col:this.c.slice(0,n*4),uv:this.u.slice(0,n*2),ax:this.a.slice(0,n*4),index:n<65536?new Uint16Array(this.i.subarray(0,this.ni)):this.i.slice(0,this.ni),sphere:[...c,r]}}}

export const area=P=>{let a=0;for(let i=0,j=P.length-1;i<P.length;j=i++)a+=P[j][0]*P[i][1]-P[i][0]*P[j][1];return a/2};
/** ring with positive area (outside on the right when walking) */
export const ring=P=>{const Q=P.slice();const a=Q[0],b=Q[Q.length-1];if(hypot(a[0]-b[0],a[1]-b[1])<.02)Q.pop();return area(Q)<0?Q.reverse():Q};
/** ring moved out by d (mitred) */
export const grow=(P,d)=>{const n=P.length;return P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],e=[p[0]-a[0],p[1]-a[1]],f=[c[0]-p[0],c[1]-p[1]],l=hypot(...e)||1,m=hypot(...f)||1,u=[e[1]/l,-e[0]/l],v=[f[1]/m,-f[0]/m],k=d/max(.25,1+u[0]*v[0]+u[1]*v[1]);return[p[0]+(u[0]+v[0])*k,p[1]+(u[1]+v[1])*k]})};
export const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
export const circle=(x,z,r,n=48,a0=0)=>Array.from({length:n},(_,i)=>{const a=a0+i*2*PI/n;return[x+cos(a)*r,z+sin(a)*r]});
const I=[1,0,0,0, 0,1,0,0, 0,0,1,0];// 3 x 4, rows
const mul=(A,B)=>{const o=new Array(12);for(let r=0;r<3;r++)for(let c=0;c<4;c++)o[r*4+c]=A[r*4]*B[c]+A[r*4+1]*B[4+c]+A[r*4+2]*B[8+c]+(c===3?A[r*4+3]:0);return o};

export class Kit{
 /** q 1 = near, 0 = far (simple); ground(x,z) = height of the terrain over the origin of the site; origin in city coordinates */
 constructor({q=1,ground=()=>0,origin=[0,0],glyphs=null}={}){this.q=q;this.gnd=ground;this.o=origin;this.B={main:new Buf(),spray:new Buf()};this.b=this.B.main;this.M=I;this.R=rnd(77);this.seed=0;this.glyphs=glyphs}
 /** city coordinates → coordinates of the site */
 w(P){return P.map(p=>[p[0]-this.o[0],p[1]-this.o[1]])}
 // ---- transforms
 tf(m,f){const o=this.M;this.M=mul(o,m);f();this.M=o}
 at(x,y,z,ry,f){const c=cos(ry||0),s=sin(ry||0);this.tf([c,0,s,x, 0,1,0,y, -s,0,c,z],f)}
 rot(ax,a,f){const c=cos(a),s=sin(a);this.tf(ax==='x'?[1,0,0,0,0,c,-s,0,0,s,c,0]:ax==='z'?[c,-s,0,0,s,c,0,0,0,0,1,0]:[c,0,s,0,0,1,0,0,-s,0,c,0],f)}
 scale(x,y,z,f){this.tf([x,0,0,0,0,y,0,0,0,0,z,0],f)}
 /** a frame on a wall: x from left to right seen from outside (B → A), y up, z outwards */
 on(A,B,y,f){const dx=A[0]-B[0],dz=A[1]-B[1],l=hypot(dx,dz)||1,tx=dx/l,tz=dz/l;this.tf([tx,0,-tz,B[0], 0,1,0,y, tz,0,tx,B[1]],()=>f(l))}
 pt(p){const m=this.M;return[m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+m[3],m[4]*p[0]+m[5]*p[1]+m[6]*p[2]+m[7],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]+m[11]]}
 dir(p){const m=this.M,x=m[0]*p[0]+m[1]*p[1]+m[2]*p[2],y=m[4]*p[0]+m[5]*p[1]+m[6]*p[2],z=m[8]*p[0]+m[9]*p[1]+m[10]*p[2],l=hypot(x,y,z)||1;return[x/l,y/l,z/l]}
 // ---- faces. Corners counterclockwise seen from outside
 vert(p,n,m,uv){let u,w;if(uv){u=uv[0];w=uv[1]}else if(abs(n[1])>.72){u=p[0];w=-p[2]}else{const l=hypot(n[0],n[2])||1;u=(p[0]*n[2]-p[2]*n[0])/l;w=p[1]}return this.b.v(p[0],p[1],p[2],n[0],n[1],n[2],m,u/m.rep,w/m.rep,m.k===1||m.k===3?this.seed:m.s||0)}
 poly3(m,P,uv){const Q=P.map(p=>this.pt(p)),a=Q[0];let nx=0,ny=0,nz=0;for(let i=1;i+1<Q.length;i++){const b=Q[i],c=Q[i+1],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];nx+=uy*vz-uz*vy;ny+=uz*vx-ux*vz;nz+=ux*vy-uy*vx}const l=hypot(nx,ny,nz);if(l<1e-9)return;const n=[nx/l,ny/l,nz/l],v=Q.map((q,i)=>this.vert(q,n,m,uv&&uv[i]));for(let i=1;i+1<v.length;i++)this.b.t(v[0],v[i],v[i+1])}
 quad(m,a,b,c,d,uv){this.poly3(m,[a,b,c,d],uv)}
 /** the same with dirt (or light, mark 3) at every corner, 0…1: laid a few millimetres over the surface it belongs to, in the same material, it has no edge. S: shade at every corner (under a ledge, in a corner), 0…1. On glass D is the shade */
 stain(m,P,D,S=null,uv=null){const Q=P.map(p=>this.pt(p)),e=(i,j)=>Q[i].map((v,k)=>v-Q[j][k]),a=e(1,0),b=e(P.length-1,0),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=hypot(...n);if(l<1e-9)return;const v=Q.map((q,i)=>{this.b.d=round(D[i]*255);return this.vert(q,n.map(c=>c/l),S&&S[i]?{...m,c:m.c.map(c=>round(c*(1-S[i]*.6)))}:m,uv&&uv[i])});this.b.d=0;for(let i=1;i+1<v.length;i++)this.b.t(v[0],v[i],v[i+1])}
 /** quad with a normal at every corner */
 sq(m,P,N,uv){const v=P.map((p,i)=>this.vert(this.pt(p),this.dir(N[i]),m,uv&&uv[i]));this.b.t(v[0],v[1],v[2]);this.b.t(v[0],v[2],v[3])}
 box(m,x0,y0,z0,x1,y1,z1,skip=''){const s=c=>!skip.includes(c);if(s('f'))this.quad(m,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);if(s('k'))this.quad(m,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);if(s('r'))this.quad(m,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);if(s('l'))this.quad(m,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);if(s('t'))this.quad(m,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);if(s('b'))this.quad(m,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1])}
 /** box by the middle of its foot */
 cb(m,x,y,z,w,h,d,skip='b'){this.box(m,x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,skip)}
 /** flat polygon with holes at a height */
 flat(m,P,y,{holes=[],up=true,dy=null}={}){const v=[],h=[];for(const[i,r]of[P,...holes].entries()){if(i)h.push(v.length/2);for(const q of r)v.push(q[0],q[1])}const t=earcut(v,h),n=this.dir([0,up?1:-1,0]),ix=[];for(let i=0;i<v.length;i+=2)ix.push(this.vert(this.pt([v[i],dy?dy(v[i],v[i+1]):y,v[i+1]]),n,m));
  for(let i=0;i<t.length;i+=3){const a=t[i]*2,b=t[i+1]*2,c=t[i+2]*2,s=(v[b]-v[a])*(v[c+1]-v[a+1])-(v[c]-v[a])*(v[b+1]-v[a+1]);(s<0)===up?this.b.t(ix[t[i]],ix[t[i+1]],ix[t[i+2]]):this.b.t(ix[t[i]],ix[t[i+2]],ix[t[i+1]])}}
 /** walls of a ring from y0 to y1, and a lid */
 prism(m,P,y0,y1,{top=m,bottom=null,holes=[]}={}){for(const[r,f]of[[P,0],...holes.map(h=>[h,1])]){const Q=f?ring(r).reverse():r;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];this.quad(m,[b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]])}}if(top)this.flat(top,P,y1,{holes});if(bottom)this.flat(bottom,P,y0,{holes,up:false})}
 /** a profile [[out,y],…] from bottom to top, led round a ring (or an open line) with mitred corners */
 sweep(m,P,prof,{closed=true,ends=true}={}){const n=P.length,off=(d)=>closed?grow(P,d):P.map((p,i)=>{const a=P[max(0,i-1)],c=P[min(n-1,i+1)],b=P[i];let e=[b[0]-a[0],b[1]-a[1]],f=[c[0]-b[0],c[1]-b[1]];if(!i)e=f;if(i===n-1)f=e;const l=hypot(...e)||1,k=hypot(...f)||1,u=[e[1]/l,-e[0]/l],v=[f[1]/k,-f[0]/k],q=d/max(.25,1+u[0]*v[0]+u[1]*v[1]);return[p[0]+(u[0]+v[0])*q,p[1]+(u[1]+v[1])*q]});
  const R=prof.map(q=>off(q[0]));for(let k=0;k+1<prof.length;k++)for(let i=0;i<(closed?n:n-1);i++){const j=(i+1)%n,a=R[k][i],b=R[k][j],c=R[k+1][j],d=R[k+1][i],y=prof[k][1],z=prof[k+1][1];this.quad(m,[b[0],y,b[1]],[a[0],y,a[1]],[d[0],z,d[1]],[c[0],z,c[1]])}
  if(!closed&&ends)for(const[i,s]of[[0,1],[n-1,-1]]){const F=R.map((r,k)=>[r[i][0],prof[k][1],r[i][1]]);for(let k=0;k+1<F.length;k++){const a=[P[i][0],F[k][1],P[i][1]],b=[P[i][0],F[k+1][1],P[i][1]],q=[a,F[k],F[k+1],b];this.poly3(m,s>0?q.reverse():q)}}}
 /** turned body: profile [[r,y],…] from bottom to top. sm = smooth along the profile too */
 lathe(m,x,z,prof,n=16,{a0=0,a1=2*PI,sm=false}={}){if(!this.q)n=max(6,round(n/2.5));const N=prof.map((p,i)=>{const a=prof[max(0,i-1)],b=prof[min(prof.length-1,i+1)],dr=b[0]-a[0],dy=b[1]-a[1],l=hypot(dr,dy)||1;return[dy/l,-dr/l]});
  for(let k=0;k+1<prof.length;k++){const[r0,y0]=prof[k],[r1,y1]=prof[k+1],dr=r1-r0,dy=y1-y0,l=hypot(dr,dy);if(l<1e-6)continue;const f=[dy/l,-dr/l],na=sm?N[k]:f,nb=sm?N[k+1]:f;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),R=max(r0,r1);
   this.sq(m,[[x+cb*r0,y0,z+sb*r0],[x+ca*r0,y0,z+sa*r0],[x+ca*r1,y1,z+sa*r1],[x+cb*r1,y1,z+sb*r1]],[[cb*na[0],na[1],sb*na[0]],[ca*na[0],na[1],sa*na[0]],[ca*nb[0],nb[1],sa*nb[0]],[cb*nb[0],nb[1],sb*nb[0]]],[[-b*R,y0],[-a*R,y0],[-a*R,y1],[-b*R,y1]])}}}
 cyl(m,x,y,z,r,h,n=12,r1=r){this.lathe(m,x,z,[[r,y],[r1,y+h],...(r1>.001?[[0,y+h]]:[])],n)}
 /** round (n>4) or square bar from point to point */
 bar(m,a,b,r,n=6,r1=r){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d);if(l<1e-4)return;const z=d.map(v=>v/l),h=abs(z[1])>.95?[1,0,0]:[0,1,0];let x=[h[1]*z[2]-h[2]*z[1],h[2]*z[0]-h[0]*z[2],h[0]*z[1]-h[1]*z[0]];const k=hypot(...x);x=x.map(v=>v/k);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];if(!this.q)n=min(n,4);
  for(let i=0;i<n;i++){const p=(i-.5)*2*PI/n,q=(i+.5)*2*PI/n,P=(o,t,R)=>o.map((v,j)=>v+(x[j]*cos(t)+y[j]*sin(t))*R),D=t=>x.map((v,j)=>v*cos(t)+y[j]*sin(t)),nn=n>4?[D(p),D(q),D(q),D(p)]:Array(4).fill(D((p+q)/2));this.sq(m,[P(a,p,r),P(a,q,r),P(b,q,r1),P(b,p,r1)],nn,[[p*r,0],[q*r,0],[q*r,l],[p*r,l]])}}
 tube(m,P,r,n=6,closed=false){for(let i=0;i+1<P.length+(closed?1:0);i++)this.bar(m,P[i],P[(i+1)%P.length],r,n)}
 ball(m,x,y,z,r,n=12,ky=1){const p=[];const k=this.q?max(4,n>>1):4;for(let i=0;i<=k;i++){const a=-PI/2+PI*i/k;p.push([cos(a)*r,y+sin(a)*r*ky])}this.lathe(m,x,z,p,n,{sm:true})}
 // ---- parts of buildings
 /** column with base and capital; cap: 'doric' 'corinth' 'plain'; flutes: number of grooves */
 column(m,x,y,z,r,h,{cap='doric',flutes=0,base=true,n=20,taper=.84,mc=m}={}){if(!this.q){this.cb(m,x,y,z,r*2,h,r*2);return}const s=base?r*.55:0,c=cap==='plain'?0:cap==='corinth'?r*2.1:r*.9,R=r*taper;if(base){this.cb(m,x,y,z,r*2.7,s*.45,r*2.7);this.lathe(m,x,z,[[r*1.32,y+s*.45],[r*1.36,y+s*.62],[r*1.2,y+s*.8],[r*1.08,y+s*.9],[r,y+s]],n,{sm:true})}
  if(flutes){const y0=y+s,y1=y+h-c,F=[],k=5;for(let f=0;f<flutes;f++)for(let j=0;j<k;j++){const a=(f+j/k)*2*PI/flutes;F.push([a,j===0?1:1-.085*sin(PI*j/k)])}for(let i=0;i<F.length;i++){const[a,p]=F[i],[b,q]=F[(i+1)%F.length],e=i===F.length-1?2*PI:0;const da=(p-q)*3.2,na=(a+b+e)/2+da,nn=[cos(na),0,sin(na)];this.sq(m,[[x+cos(b)*r*q,y0,z+sin(b)*r*q],[x+cos(a)*r*p,y0,z+sin(a)*r*p],[x+cos(a)*R*p,y1,z+sin(a)*R*p],[x+cos(b)*R*q,y1,z+sin(b)*R*q]],[nn,nn,nn,nn])}}
  else this.lathe(m,x,z,[[r,y+s],[r*.985,y+s+(h-s-c)*.35],[R,y+h-c]],n,{sm:true});
  if(cap==='doric'){this.lathe(mc,x,z,[[R,y+h-c],[R*1.06,y+h-c+c*.1],[R*1.02,y+h-c+c*.25],[R*1.3,y+h-c+c*.6]],n,{sm:true});this.cb(mc,x,y+h-c*.4,z,r*2.5,c*.4,r*2.5,'')}
  else if(cap==='corinth'){const y0=y+h-c;this.lathe(mc,x,z,[[R*1.02,y0],[R*1.12,y0+c*.05],[R*1.0,y0+c*.1],[R*1.05,y0+c*.5],[R*1.35,y0+c*.88]],n,{sm:true});for(const[row,k,hh,o]of[[0,8,.42,0],[1,8,.68,.5]])for(let i=0;i<k;i++){const a=(i+o)*2*PI/k,t=[-sin(a),0,cos(a)],P=(rr,yy,w)=>[[x+cos(a)*rr+t[0]*w,y0+yy*c,z+sin(a)*rr+t[2]*w],[x+cos(a)*rr-t[0]*w,y0+yy*c,z+sin(a)*rr-t[2]*w]];const w=R*.36,A=P(R*1.04,.08,w),B=P(R*1.16,hh*.7,w*1.1),C=P(R*1.5,hh,w*.7),D=P(R*1.52,hh-.09,w*.4);this.quad(mc,A[0],A[1],B[1],B[0]);this.quad(mc,B[0],B[1],C[1],C[0]);this.quad(mc,C[0],C[1],D[1],D[0])}
   for(let i=0;i<4;i++){const a=PI/4+i*PI/2;this.ball(mc,x+cos(a)*r*1.42,y0+c*.8,z+sin(a)*r*1.42,r*.24,8)}this.cb(mc,x,y+h-c*.13,z,r*2.65,c*.13,r*2.65,'')}}
 /** square pillar that grows thinner upwards */
 frustum(m,x,y,z,w,h,w1,d=w,d1=w1,top=true){const a=w/2,b=w1/2,c=d/2,e=d1/2,Y=y+h;this.quad(m,[x-a,y,z+c],[x+a,y,z+c],[x+b,Y,z+e],[x-b,Y,z+e]);this.quad(m,[x+a,y,z-c],[x-a,y,z-c],[x-b,Y,z-e],[x+b,Y,z-e]);this.quad(m,[x+a,y,z+c],[x+a,y,z-c],[x+b,Y,z-e],[x+b,Y,z+e]);this.quad(m,[x-a,y,z-c],[x-a,y,z+c],[x-b,Y,z+e],[x-b,Y,z-e]);if(top)this.quad(m,[x-b,Y,z+e],[x+b,Y,z+e],[x+b,Y,z-e],[x-b,Y,z-e])}
 /** steps in front of an edge A→B: n steps of depth d going out, top at y, cheeks at both ends */
 steps(m,A,B,y,n,h=.15,d=.32,{mc=m,cheek=.35}={}){this.on(A,B,y,l=>{for(let i=0;i<n;i++){this.quad(m,[0,-h*(i+1),(i+1)*d],[l,-h*(i+1),(i+1)*d],[l,-h*i,(i+1)*d],[0,-h*i,(i+1)*d]);this.quad(m,[0,-h*i,(i+1)*d],[l,-h*i,(i+1)*d],[l,-h*i,i*d],[0,-h*i,i*d])}if(cheek)for(const x of[-cheek,l])this.box(mc,x,-h*n-.6,0,x+cheek,.12,n*d+.1,'kb')})}
 /** steps that run round a ring or along an open line, going out and down from y */
 stairs(m,P,y,n,h=.15,d=.32,o={}){const q=[[n*d,y-n*h-.5]];for(let i=n;i>0;i--)q.push([i*d,y-i*h+h],[(i-1)*d,y-i*h+h]);this.sweep(m,P,q,o)}
 /** balusters and rail along a line of points at height y */
 balustrade(m,P,y,{h=1,gap=.32,r=.085,post=3.2,closed=false,turned=true,w=.24}={}){const n=P.length;for(let i=0;i<(closed?n:n-1);i++)this.on(P[i],P[(i+1)%n],y,l=>{this.box(m,0,0,-w/2,l,.14,w/2,'lrb');this.box(m,0,h-.14,-w*.6,l,h,w*.6,'lr');const k=max(1,round(l/post));for(let j=0;j<=k;j++)this.cb(m,l*j/k,0,0,w*1.6,h+.06,w*1.6);if(!this.q)return;for(let j=0;j<k;j++){const a=l*j/k+w,b=l*(j+1)/k-w,c=max(1,round((b-a)/gap));for(let q=0;q<c;q++){const x=a+(b-a)*(q+.5)/c;if(turned)this.lathe(m,x,0,[[r*.8,.14],[r*1.25,.14+(h-.28)*.28],[r*.55,.14+(h-.28)*.75],[r*.9,h-.14]],6,{sm:true});else this.cb(m,x,.14,0,r*1.5,h-.28,r*1.5)}}})}
 /** thin metal railing */
 railing(m,P,y,{h=1,gap=.13,r=.012,rail=.03,closed=false}={}){const n=P.length;for(let i=0;i<(closed?n:n-1);i++)this.on(P[i],P[(i+1)%n],y,l=>{this.box(m,0,h-rail,-rail,l,h,rail,'lr');this.box(m,0,.08,-rail/2,l,.08+rail,rail/2,'lr');if(!this.q)return;const c=max(1,round(l/gap));for(let q=0;q<=c;q++)this.box(m,l*q/c-r,.08,-r,l*q/c+r,h-rail,r,'tb')})}

 // ---- walls with openings
 /** glass and frame of one opening in the frame of a wall: x0,y0,w,h at depth -d. st: {m frame, g glass, cols, rows (list of shares) or number, fw frame width, arch, door} */
 sash(x,y,w,h,d,st){const g=st.g,m=st.m,f=st.fw??.06,z=-d;this.seed=floor(this.R()*255);
  if(st.arch){const r=w/2,cy=y+h-r,N=this.q?14:6,P=[[x,y,z],[x+w,y,z]];for(let i=0;i<=N;i++){const a=PI*i/N;P.push([x+r+cos(a)*r,cy+sin(a)*r,z])}this.poly3(g,P,P.map(p=>[p[0]-x,p[1]-y]))}else{const sh=st.sh??min(.6,d*2.6),P=[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],U=[[0,0],[w,0],[w,h],[0,h]];this.q&&g.k===1&&g.g>5&&sh>.05?this.stain(g,P,[sh*.15,sh*.15,sh,sh],null,U):this.quad(g,...P,U)}
  if(!this.q||!m){this.seed=0;return}const fz=st.fd??.05,H=st.arch?h-w/2:h;this.box(m,x,y,z,x+f,y+H,z+fz,'lkb');this.box(m,x+w-f,y,z,x+w,y+H,z+fz,'rkb');this.box(m,x,y,z,x+w,y+f,z+fz,'kblr');if(!st.arch)this.box(m,x,y+h-f,z,x+w,y+h,z+fz,'ktlr');
  else{const r=w/2,cx=x+r,cy=y+h-r,N=12;for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,p=(t,q,k)=>[cx+cos(t)*q,cy+sin(t)*q,k];this.quad(m,p(a,r-f,z+fz),p(a,r,z+fz),p(b,r,z+fz),p(b,r-f,z+fz));this.quad(m,p(b,r-f,z),p(a,r-f,z),p(a,r-f,z+fz),p(b,r-f,z+fz))}if(st.fan)for(let i=1;i<st.fan;i++){const a=PI*i/st.fan;this.bar(m,[cx,cy,z+fz/2],[cx+cos(a)*r,cy+sin(a)*r,z+fz/2],f*.35,4)}this.box(m,x,cy-f/2,z,x+w,cy+f/2,z+fz,'kblr')}
  const C=typeof st.cols==='number'?Array.from({length:st.cols-1},(_,i)=>(i+1)/st.cols):st.cols||[],Rw=typeof st.rows==='number'?Array.from({length:st.rows-1},(_,i)=>(i+1)/st.rows):st.rows||[],t=(st.mw??f*.8)/2;
  for(const c of C)this.box(m,x+w*c-t,y+f,z,x+w*c+t,y+H-f,z+fz*.9,'ktb');for(const r of Rw)this.box(m,x+f,y+H*r-t,z,x+w-f,y+H*r+t,z+fz*.8,'klr');
  if(st.door){const p=st.panel||m;for(let i=0;i<=C.length;i++){const a=x+w*(i?C[i-1]:0)+f,b=x+w*(C[i]??1)-f;this.box(p,a+.05,y+.05,z,b-.05,y+H*.34,z+fz*.7,'k');this.box(st.handle||m,(i%2?a+.08:b-.12),y+.95,z+fz,(i%2?a+.12:b-.08),y+1.25,z+fz+.05)}}this.seed=0}
 /** wall from A to B between y0 and y1 with openings [{x,y,w,h,arch,d,st,trim}] (x along the wall, y over y0). d = depth of the reveal.
  *  Far away the openings are only flat glass on the wall. Returns nothing; decorations are drawn by whoever knows the style */
 wall(m,A,B,y0,y1,ops=[],{d=.22,mr=m,top=false}={}){this.on(A,B,y0,l=>{const H=y1-y0,O=ops.filter(o=>o.x>-.01&&o.x+o.w<l+.01&&o.y+o.h<H+.01);
  if(!this.q){this.quad(m,[0,0,0],[l,0,0],[l,H,0],[0,H,0]);for(const o of O)if(o.st)this.sash(o.x,o.y,o.w,o.h,-.04,{...o.st,arch:o.arch});return}
  const Y=[...new Set([0,H,...O.flatMap(o=>[o.y,o.y+o.h])].map(v=>round(v*1000)/1000))].sort((a,b)=>a-b);
  for(let k=0;k+1<Y.length;k++){const a=Y[k],b=Y[k+1],mid=(a+b)/2,S=O.filter(o=>o.y<mid&&o.y+o.h>mid).sort((p,q)=>p.x-q.x);let x=0;for(const o of S){if(o.x>x+.001)this.quad(m,[x,a,0],[o.x,a,0],[o.x,b,0],[x,b,0]);x=max(x,o.x+o.w)}if(x<l-.001)this.quad(m,[x,a,0],[l,a,0],[l,b,0],[x,b,0])}
  for(const o of O){const e=o.d??d,{x,y,w,h}=o,X=x+w,T=y+h;if(o.arch){const r=w/2,cx=x+r,cy=T-r,N=14;for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,pa=[cx+cos(a)*r,cy+sin(a)*r],pb=[cx+cos(b)*r,cy+sin(b)*r];/* corner between arch and rectangle */const corner=[a<PI/2?X:x,T];if(i<N/2)this.poly3(m,[[pa[0],pa[1],0],[corner[0],corner[1],0],[pb[0],pb[1],0]]);else this.poly3(m,[[pa[0],pa[1],0],[corner[0],corner[1],0],[pb[0],pb[1],0]]);
     this.sq(mr,[[pa[0],pa[1],-e],[pa[0],pa[1],0],[pb[0],pb[1],0],[pb[0],pb[1],-e]],[a,a,b,b].map(t=>[-cos(t),-sin(t),0]))}
    this.quad(mr,[x,y,0],[x,y,-e],[x,cy,-e],[x,cy,0]);this.quad(mr,[X,y,-e],[X,y,0],[X,cy,0],[X,cy,-e])}
   else{this.quad(mr,[x,y,0],[x,y,-e],[x,T,-e],[x,T,0]);this.quad(mr,[X,y,-e],[X,y,0],[X,T,0],[X,T,-e]);this.quad(mr,[x,T,-e],[X,T,-e],[X,T,0],[x,T,0])}
   if(y>.001||o.sill)this.quad(mr,[x,y,0],[X,y,0],[X,y,-e],[x,y,-e]);if(o.st)this.sash(x,y,w,h,e,{...o.st,arch:o.arch})}})}
 /** evenly spaced openings: n bays between a and b, or bays of about `bay` metres. f(i,n) → opening without x, or null */
 bays(a,b,bay,f){const n=max(1,round((b-a)/bay)),s=(b-a)/n,o=[];for(let i=0;i<n;i++){const e=f(i,n);if(e)for(const q of Array.isArray(e)?e:[e])o.push({...q,x:a+s*(i+.5)-q.w/2+(q.dx||0)})}return o}
 /** frame of plaster round an opening, in the frame of a wall */
 trim(m,o,t=.16,d=.07,{sill=true,key=false,ped=0}={}){if(!this.q)return;const{x,y,w,h}=o,H=o.arch?h-w/2:h;this.box(m,x-t,y,0,x,y+H,d,'kb');this.box(m,x+w,y,0,x+w+t,y+H,d,'kb');
  if(o.arch){const r=w/2,cx=x+r,cy=y+H,N=14;for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,p=(q,k,z)=>[cx+cos(q)*k,cy+sin(q)*k,z];this.quad(m,p(a,r,d),p(a,r+t,d),p(b,r+t,d),p(b,r,d));this.quad(m,p(a,r+t,0),p(b,r+t,0),p(b,r+t,d),p(a,r+t,d));this.quad(m,p(b,r,0),p(a,r,0),p(a,r,d),p(b,r,d))}}else this.box(m,x-t,y+h,0,x+w+t,y+h+t,d,'k');
  if(sill)this.box(m,x-t*1.3,y-.12,0,x+w+t*1.3,y,d+.1,'k');if(key)this.box(m,x+w/2-.12,y+h-.02,0,x+w/2+.12,y+h+t+.14,d+.07,'k');
  if(ped===1)this.box(m,x-t*1.6,y+h+t+.12,0,x+w+t*1.6,y+h+t+.26,d+.22,'k');if(ped===2){const y1=y+h+t+.06,a=x-t*1.8,b=x+w+t*1.8,c=(a+b)/2,z=d+.2,k=(b-a)*.2;this.box(m,a,y1,0,b,y1+.1,z,'k');for(const[p,q]of[[[a,y1+.1],[c,y1+.1+k]],[[c,y1+.1+k],[b,y1+.1]]]){const u=[p[0],p[1]+.12],v=[q[0],q[1]+.12];this.quad(m,[p[0],p[1],z],[q[0],q[1],z],[v[0],v[1],z],[u[0],u[1],z]);this.quad(m,[u[0],u[1],z],[v[0],v[1],z],[v[0],v[1],0],[u[0],u[1],0]);this.quad(m,[q[0],q[1],0],[q[0],q[1],z],[p[0],p[1],z],[p[0],p[1],0])}this.poly3(m,[[a,y1+.1,d*.6],[b,y1+.1,d*.6],[c,y1+.1+k,d*.6]])}}
 /** row of small blocks under a cornice, along a wall */
 dentils(m,A,B,y,{w=.18,h=.2,d=.16,gap=.36,z=0}={}){if(!this.q)return;this.on(A,B,y,l=>{const n=max(1,round(l/gap));for(let i=0;i<n;i++)this.cb(m,l*(i+.5)/n,0,z+d/2,w,h,d,'kt')})}
 /** an air conditioner on a wall */
 cond(x,y,z=0){if(!this.q)return;const m=mat('metal','#d9d8d2');this.box(m,x,y,z+.08,x+.8,y+.55,z+.38,'k');const g=mat('metal','#5b5d5e');this.lathe2(g,x+.3,y+.275,z+.385,.2);this.box(g,x+.1,y-.05,z,x+.14,y,z+.36,'k');this.box(g,x+.66,y-.05,z,x+.7,y,z+.36,'k')}
 /** disc on a wall */
 lathe2(m,x,y,z,r,n=14){const P=[];for(let i=0;i<n;i++){const a=i*2*PI/n;P.push([x+cos(a)*r,y+sin(a)*r,z])}this.poly3(m,P)}
 /** downpipe with a funnel */
 pipe(m,x,y0,y1,z=.12,r=.055){this.bar(m,[x,y0+.25,z],[x,y1,z],r,6);this.bar(m,[x,y0+.25,z],[x,y0+.08,z+.2],r,6);if(this.q)this.box(m,x-.12,y1-.05,z-.12,x+.12,y1+.2,z+.1,'')}
 // ---- roofs
 /** hipped or gabled roof over a rectangle x0..x1, z0..z1 (ridge along x), eaves out by e */
 hip(m,x0,z0,x1,z1,y,h,{e=.5,gable=false,mg=m,inset=null}={}){const a=x0-e,b=x1+e,c=z0-e,d=z1+e,zm=(c+d)/2,k=gable?0:(inset??(d-c)/2),p=a+k,q=b-k;this.quad(m,[a,y,d],[b,y,d],[q,y+h,zm],[p,y+h,zm]);this.quad(m,[b,y,c],[a,y,c],[p,y+h,zm],[q,y+h,zm]);if(gable){this.poly3(mg,[[b-e,y,d],[b-e,y,c],[b-e,y+h,zm]]);this.poly3(mg,[[a+e,y,c],[a+e,y,d],[a+e,y+h,zm]])}else{this.poly3(m,[[b,y,d],[b,y,c],[q,y+h,zm]]);this.poly3(m,[[a,y,c],[a,y,d],[p,y+h,zm]])}this.quad(m,[a,y,c],[b,y,c],[b,y,d],[a,y,d])}
 // ---- letters: outlines of glyphs.json, put out of the wall. In the frame of a wall
 text(m,s,x,y,h,{d=.12,z=0,align=0,gap=0}={}){const F=this.glyphs;if(!F)return;let w=0;for(const c of s)w+=((F.g[c]||F.g[' ']||[.3])[0])*h+gap;let u=x-w*align;for(const c of s){const G=F.g[c];if(G&&G[1])for(const[o,...H]of G[1]){const q=r=>{const P=[];for(let i=0;i<r.length;i+=2)P.push([u+r[i]*h,y+r[i+1]*h]);return P},O=q(o),Q=H.map(q);const v=[],hh=[];[O,...Q].forEach((r,i)=>{if(i)hh.push(v.length/2);for(const p of r)v.push(p[0],p[1])});const t=earcut(v,hh);for(let i=0;i<t.length;i+=3){const P=[t[i],t[i+1],t[i+2]].map(k=>[v[k*2],v[k*2+1],z+d]);const s2=(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]);this.poly3(m,s2>0?P:[P[0],P[2],P[1]])}
    if(this.q)for(const r of[O,...Q]){const ccw=area(r)>0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],[p,q2]=(r===O)===ccw?[a,b]:[b,a];this.quad(m,[p[0],p[1],z],[q2[0],q2[1],z],[q2[0],q2[1],z+d],[p[0],p[1],z+d])}}}u+=((G||F.g[' ']||[.3])[0])*h+gap}return w}
 /** carved surface in the frame of a wall: f(u,v) 0…1 → height (below 0: a hole), u and v in metres; cells of `cell` metres */
 relief(m,x,y,w,h,z,deep,f,cell=.12){if(!this.q){this.quad(m,[x,y,z+deep*.5],[x+w,y,z+deep*.5],[x+w,y+h,z+deep*.5],[x,y+h,z+deep*.5]);return}const nx=max(2,round(w/cell)),ny=max(2,round(h/cell)),H=(i,j)=>i<=0||j<=0||i>=nx||j>=ny?0:max(0,f(i/nx*w,j/ny*h)),V=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const dx=(H(i+1,j)-H(i-1,j))*deep/(2*w/nx),dy=(H(i,j+1)-H(i,j-1))*deep/(2*h/ny),n=this.dir([-dx,-dy,1]);V.push(this.vert(this.pt([x+i/nx*w,y+j/ny*h,z+H(i,j)*deep]),n,m))}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(f((i+.5)/nx*w,(j+.5)/ny*h)<0)continue;const a=j*(nx+1)+i;this.b.t(V[a],V[a+1],V[a+nx+2]);this.b.t(V[a],V[a+nx+2],V[a+nx+1])}}
 /** қошқар мүйіз, the ram's horn: a pair of spirals on a stem, w wide, in the frame of a wall */
 horn(m,x,y,w,h,z=0,r=.03){if(!this.q)return;for(const s of[-1,1]){const P=[[x,y,z]],N=11;for(let i=0;i<=N;i++){const t=i/N,a=PI*(1-t*1.85),k=w*.25*(1-t*.62);P.push([x+s*(w*.25+cos(a)*k),y+h*.55+sin(a)*k*h/w*1.6,z])}this.tube(m,P,r,4)}this.bar(m,[x,y,z],[x,y+h*.95,z],r,4)}
 // ---- things of a square
 flag(x,y,z,h,color='#1aa6c4',{pole='#c9ccd0',a=.4}={}){const p=mat('metal',pole,'solid',.6),f=mat('plaster',color);this.bar(p,[x,y,z],[x,y+h,z],h*.008+.02,8,h*.004+.015);this.ball(p,x,y+h,z,h*.012+.03,8);const w=h*.22,H=w*.5,N=this.q?8:3;for(let i=0;i<N;i++){const F=t=>[x+cos(a)*w*t,z+sin(a)*w*t+sin(t*7)*w*.06],[p0,p1]=[F(i/N),F((i+1)/N)],y1=y+h-.1,s=i/N*w*.08,s1=(i+1)/N*w*.08,Q=[[p0[0],y1-H-s,p0[1]],[p1[0],y1-H-s1,p1[1]],[p1[0],y1-s1,p1[1]],[p0[0],y1-s,p0[1]]];this.poly3(f,Q);this.poly3(f,[...Q].reverse())}}
 /** a jet of water: upright and falling spray, drawn with the transparent part. h = height, r = spread */
 jet(x,y,z,h,r=.5,n=3){const o=this.b;this.b=this.B.spray;const m=mat('plaster','#ffffff');for(let i=0;i<n;i++){const a=i*PI/n,c=cos(a)*r,s=sin(a)*r;this.quad(m,[x-c,y,z-s],[x+c,y,z+s],[x+c,y+h,z+s],[x-c,y+h,z-s],[[-1,0],[1,0],[1,1],[-1,1]])}this.b=o}
 /** thrown in an arc from a to b */
 arc(a,b,h,w=.12){const o=this.b;this.b=this.B.spray;const m=mat('plaster','#ffffff'),N=10,P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+4*h*t*(1-t),a[2]+(b[2]-a[2])*t];const l=hypot(b[0]-a[0],b[2]-a[2])||1,s=[-(b[2]-a[2])/l,(b[0]-a[0])/l];for(let i=0;i<N;i++){const p=P(i/N),q=P((i+1)/N),u=w*(.4+i/N),v=w*(.4+(i+1)/N);this.quad(m,[p[0]-s[0]*u,p[1],p[2]-s[1]*u],[p[0]+s[0]*u,p[1],p[2]+s[1]*u],[q[0]+s[0]*v,q[1],q[2]+s[1]*v],[q[0]-s[0]*v,q[1],q[2]-s[1]*v],[[-1,.25],[1,.25],[1,.35],[-1,.35]]);this.quad(m,[p[0],p[1]-u,p[2]],[q[0],q[1]-v,q[2]],[q[0],q[1]+v,q[2]],[p[0],p[1]+u,p[2]],[[-1,.25],[-1,.35],[1,.35],[1,.25]])}this.b=o}
 /** basin of a fountain: kerb of stone round a ring, water in it */
 basin(m,P,y,{h=.55,w=.4,water=.32,deep=.3}={}){const R=ring(P),inn=grow(R,-w);this.prism(m,R,y-deep,y+h,{top:null});this.flat(m,R,y+h,{holes:[inn]});for(let i=0;i<inn.length;i++){const a=inn[i],b=inn[(i+1)%inn.length];this.quad(m,[a[0],y-deep,a[1]],[b[0],y-deep,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]])}this.flat(mat('granite','#5d8f98','water'),inn,y+water)}
 /** lamp post with one or more globes */
 globe(x,y,z,h=4,n=3,color='#2b2d2f'){const m=mat('metal',color,'solid',.4),g=mat('plaster','#f4efe2','lamp');this.lathe(m,x,z,[[.16,y],[.16,y+.35],[.09,y+.5],[.07,y+h*.6],[.05,y+h-.3]],8);if(n===1){this.ball(g,x,y+h,z,.24,10);return}for(let i=0;i<n;i++){const a=i*2*PI/n,u=x+cos(a)*.55,v=z+sin(a)*.55;this.bar(m,[x,y+h-.55,z],[u,y+h-.45,v],.025,5);this.ball(g,u,y+h-.2,v,.2,9)}this.ball(g,x,y+h+.15,z,.22,9)}
 out(){return{main:this.B.main.pack(),spray:this.B.spray.pack(),tris:this.B.main.ni/3}}}
