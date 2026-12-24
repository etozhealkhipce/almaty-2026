// Ground height of the whole city: one grid, two flat triangles per cell (see FORMAT.md, height.bin).
// The very same function runs on the main thread, in the workers and in node, so what is drawn and what is ridden on agree.
import {applyPads} from './pads.js';
/** g = {W,H,x0,z0,cell,h:Float32Array}. y(x,z) terrain height, slope(x,z,out) = smoothed gradient [dy/dx, dy/dz]. */
export function createHeights(g){if(g.cell===32)applyPads(g);
 const{W,H,x0,z0,cell,h}=g,inv=1/cell,U1=W-1.001,V1=H-1.001;
 const y=(x,z)=>{let u=(x-x0)*inv,v=(z-z0)*inv;u=u<0?0:u>U1?U1:u;v=v<0?0:v>V1?V1:v;const i=u|0,j=v|0,f=u-i,q=v-j,k=j*W+i,a=h[k],d=h[k+W+1];
  if(f>=q){const b=h[k+1];return a+(b-a)*f+(d-b)*q}const c=h[k+W];return a+(d-c)*f+(c-a)*q};
 // over 12 m: a rider feels a hill, not the edges between the triangles
 const slope=(x,z,o=[0,0])=>{o[0]=(y(x+6,z)-y(x-6,z))/12;o[1]=(y(x,z+6)-y(x,z-6))/12;return o};
 return{...g,y,slope,inside:(x,z)=>x>=x0&&z>=z0&&x<=x0+(W-1)*cell&&z<=z0+(H-1)*cell}}
/** a plane as a grid, for tests and for a missing file */
export function planeGrid(slope,half=16384,cell=512){const n=2*half/cell+1,h=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)h[j*n+i]=slope[0]*(i*cell-half)+slope[1]*(j*cell-half);return{W:n,H:n,x0:-half,z0:-half,cell,h}}
/** Tangent plane at (x,z) as a shear for something small that stands there: matrix elements e (column major) are changed in place
 *  from "flat world, y above the road" to world space. */
const G=[0,0];
export function seat(hg,e,k=1,o=0){const x=e[o+12],z=e[o+14],y=(hg.gy||hg.y)(x,z);hg.slope(x,z,G);const a=G[0]*k,b=G[1]*k;e[o+1]+=a*e[o]+b*e[o+2];e[o+5]+=a*e[o+4]+b*e[o+6];e[o+9]+=a*e[o+8]+b*e[o+10];e[o+13]+=y;return e}
