// One tall house described by itself, wherever it stands: what such a description needs on top of kit.js. Used by the files <zone>-<street>.js that hold single towers; how to add one: README.md here, "Одна высотка".
// The idea: the house of the map goes (`gone`), and a few plain volumes stand in its place, one inside the other or side by side, each with a wall colour and a facade style of its own. They are ordinary houses for the game,
// so shape, colours and rows of windows are the same near by and in the middle distance, and the horizon takes its colour from them (tools/city/farlook.mjs). What stands out of the walls is drawn only near by, with pen().
import {C,PANE,tools,r2} from './republic-parts.js';
export {C,r2};
/** a house by the left and the right corner of its front as seen from outside, and its depth. at(a, b): metres along the front from its middle, to the right; metres out of the middle of the house, to the front */
export const frame=(L,R,d)=>{const w=Math.hypot(R[0]-L[0],R[1]-L[1]),t=[(R[0]-L[0])/w,(R[1]-L[1])/w],n=[-t[1],t[0]],c=[(L[0]+R[0])/2-n[0]*d/2,(L[1]+R[1])/2-n[1]*d/2];return{c,t,n,w,d,A:w/2,B:d/2,at:(a,b)=>[c[0]+a*t[0]+b*n[0],c[1]+a*t[1]+b*n[1]]}};
export const rect=(a0,a1,b0,b1)=>[[a0,b1],[a1,b1],[a1,b0],[a0,b0]];
/** a rectangle whose sides are cut into pieces of at most m metres: style 4 (plain, no windows) puts garage doors on pieces over 5 m */
export const plain=(a0,a1,b0,b1,m=4.8)=>{const P=rect(a0,a1,b0,b1);return P.flatMap((p,i)=>{const q=P[(i+1)%4],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/m);return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])})};
/** how far a volume must stand out of a taller one: src/buildings.js leaves out a wall that has a taller house 12 cm behind it */
export const OUT=.16;
/** a volume: outline in metres of the frame, height, storeys, facade style (src/city/series.js), wall. A storey is (h - 1) / lv high and the first floor lies at .7: volumes that share windows need the same quotient. kind 4: the rules hang no balconies on it */
export const vol=(w,P,h,lv,k,wall,o)=>({ring:P.flatMap(p=>r2(w.at(...p))),kind:4,lv,h,k,sd:.5,wall,shape:0,one:r2(w.c).join(),...o});
/** what stands out of the walls; null when the house belongs to another tile */
export function pen(kit,w){const{S,X,Z,here,hash,bars}=kit;if(!here(...w.c))return null;const{quad,house}=tools(kit),H=house(...w.c);if(!H)return null;
 const p=(a,b,h)=>{const q=w.at(a,b),x=q[0]-X,z=q[1]-Z;return[x,H.y(x,z,h),z]},dir=(a,b,y=0)=>{const l=Math.hypot(a,b,y)||1;return[(a*w.t[0]+b*w.n[0])/l,y/l,(a*w.t[1]+b*w.n[1])/l]},Q=(m,A,n,c)=>quad(m,p(...A[0]),p(...A[1]),p(...A[2]),p(...A[3]),n,c);
 /** side 0 front, 1 right, 2 back, 3 left; d = metres from the middle of the house to the wall. u runs to the right as seen from outside, o = metres before the wall */
 const side=(i,d)=>{const f=[(u,h,o=0)=>[u,d+o,h],(u,h,o=0)=>[d+o,-u,h],(u,h,o=0)=>[-u,-d-o,h],(u,h,o=0)=>[-d-o,u,h]][i],n=dir(...[[0,1],[1,0],[0,-1],[-1,0]][i]),r=dir(...[[1,0],[0,-1],[-1,0],[0,1]][i]),l=r.map(v=>-v);
  const R=(m,u0,u1,h0,h1,o,c)=>Q(m,[f(u0,h0,o),f(u1,h0,o),f(u1,h1,o),f(u0,h1,o)],n,c);
  return{R,/** a shelf, a slab, a pier: front, two ends, the underside, and the top when somebody can look down on it */
   B(m,u0,u1,h0,h1,o,c,top=h1<12,ends=true){R(m,u0,u1,h0,h1,o,c);if(ends)for(const[u,k]of[[u0,l],[u1,r]])Q(m,[f(u,h0),f(u,h0,o),f(u,h1,o),f(u,h1)],k,c);if(h0>.1)Q(m,[f(u0,h0),f(u1,h0),f(u1,h0,o),f(u0,h0,o)],[0,-1,0],c.map(v=>v*.62));if(top)Q(m,[f(u0,h1),f(u1,h1),f(u1,h1,o),f(u0,h1,o)],[0,1,0],c.map(v=>v*1.1))},
   /** one pane with its frame, a little darker or lighter by its place. dim 0…1 = how much the panes differ */
   G(u0,u1,h0,h1,o,c,frame=true,dim=.5){const q=1-dim/2+dim*hash((u0+i*9)*7+w.c[0],h0*3+w.c[1],97);S.gl.quad(p(...f(u0,h0,o)),p(...f(u1,h0,o)),p(...f(u1,h1,o)),p(...f(u0,h1,o)),n,frame?[0,0,1,0,1,1,0,1]:PANE,c.map(v=>v*q))},
   /** iron railing round a balcony that stands o metres out: front and, with ends, both sides */
   rail(u0,u1,h,o,c,ends=true,H=1.05){const L=u1-u0;bars.quad(p(...f(u0,h,o)),p(...f(u1,h,o)),p(...f(u1,h+H,o)),p(...f(u0,h+H,o)),n,[0,0,L,0,L,1,0,1],c);R(S.met,u0,u1,h+H-.03,h+H+.03,o,c);if(ends)for(const[u,k]of[[u0,l],[u1,r]])bars.quad(p(...f(u,h)),p(...f(u,h,o)),p(...f(u,h+H,o)),p(...f(u,h+H)),k,[0,0,o,0,o,1,0,1],c)}}};
 return{S,H,p,dir,Q,quad,side,hash,/** a box on a roof or in a yard: middle, size, from h0 to h1 */
  box(m,a,b,W,D,h0,h1,c){const q=p(a,b,(h0+h1)/2);kit.box(m,q[0],q[1],q[2],w.t[0],w.t[1],W,h1-h0,D,c,true)}}}
