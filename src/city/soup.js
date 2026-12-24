// Growing typed buffers, and a stand-in for the Geo class of util.js: src/buildings.js runs unchanged in the worker,
// but what it draws lands here as flat records with the number of the house that owns them.
import {Geo} from '../util.js';
export class Buf{constructor(C,n=4096){this.C=C;this.a=new C(n);this.n=0}
 need(k){if(this.n+k>this.a.length){const b=new this.C(Math.max(this.a.length*2,this.n+k));b.set(this.a.subarray(0,this.n));this.a=b}return this.n}
 get out(){return this.a.subarray(0,this.n)}}
/** quads: 12 position, 3 normal, 3 colour, 8 uv, 1 owner = 27 floats; triangles: 9 position, 3 normal, 3 colour, 1 owner = 16 */
export const QS=27,TS=16;export const owner={i:-1};
export class Soup{constructor(){this.q=new Buf(Float32Array,QS*64);this.t=new Buf(Float32Array,TS*32)}
 quad(a,b,c,d,n,uv,col){const Q=this.q,o=Q.need(QS),A=Q.a;A[o]=a[0];A[o+1]=a[1];A[o+2]=a[2];A[o+3]=b[0];A[o+4]=b[1];A[o+5]=b[2];A[o+6]=c[0];A[o+7]=c[1];A[o+8]=c[2];A[o+9]=d[0];A[o+10]=d[1];A[o+11]=d[2];A[o+12]=n[0];A[o+13]=n[1];A[o+14]=n[2];
  if(col){A[o+15]=col[0];A[o+16]=col[1];A[o+17]=col[2]}else A[o+15]=A[o+16]=A[o+17]=1;for(let k=0;k<8;k++)A[o+18+k]=uv?uv[k]:0;A[o+26]=owner.i;Q.n+=QS}
 tri(a,b,c,col){const T=this.t,o=T.need(TS),A=T.a;let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(ny<0){nx=-nx;ny=-ny;nz=-nz;const s=b;b=c;c=s}
  A[o]=a[0];A[o+1]=a[1];A[o+2]=a[2];A[o+3]=b[0];A[o+4]=b[1];A[o+5]=b[2];A[o+6]=c[0];A[o+7]=c[1];A[o+8]=c[2];A[o+9]=nx;A[o+10]=ny;A[o+11]=nz;if(col){A[o+12]=col[0];A[o+13]=col[1];A[o+14]=col[2]}else A[o+12]=A[o+13]=A[o+14]=1;A[o+15]=owner.i;T.n+=TS}}
let on=false;
export function tapGeo(){if(on)return;if(typeof window!=='undefined')throw new Error('houses.js belongs in the worker');on=true;const P=Geo.prototype;
 P.quad=function(a,b,c,d,n,uv,col){(this.s??=new Soup()).quad(a,b,c,d,n,uv,col);if(!this.i.length)this.i.push(0)};
 P.tri=function(a,b,c,col){(this.s??=new Soup()).tri(a,b,c,col);if(!this.i.length)this.i.push(0)};
 P.build=function(){return{soup:this.s,index:{count:this.s?1:0},morphAttributes:{},attributes:{}}}}
/** box with a free direction t in the ground plane; flat uv; faces without the bottom unless asked */
export function boxAt(S,x,y,z,tx,tz,l,h,d,col,bottom=false){const ax=tx*l/2,az=tz*l/2,bx=-tz*d/2,bz=tx*d/2,y0=y-h/2,y1=y+h/2,U=[0,0,l,0,l,h,0,h],
 p=(i,j,k)=>[x+ax*i+bx*k,j?y1:y0,z+az*i+bz*k],f=[-tz,0,tx],b=[tz,0,-tx],r=[tx,0,tz],e=[-tx,0,-tz];
 S.quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),f,U,col);S.quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),b,U,col);S.quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),r,U,col);S.quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),e,U,col);
 S.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),[0,1,0],U,col);if(bottom)S.quad(p(-1,0,-1),p(1,0,-1),p(1,0,1),p(-1,0,1),[0,-1,0],U,col)}
