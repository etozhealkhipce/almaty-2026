// Which half of the light cycle a direction obeys at a crossing. Two streets meet there: the one nearer to east-west has the first half, the one across it the second.
// It is decided once for a crossing, from the street graph, so that posts, lanes, zebras and the lights the zones draw all agree, also where the streets run slantwise.
const R=40,SAME=Math.PI/12,ACROSS=Math.PI/5;
/** angle between two lines, 0 to a right angle */
export const between=(a,b)=>{const d=Math.abs(a-b)%Math.PI;return Math.min(d,Math.PI-d)};
/** city = {graph} (the graph may come later), nodes() → the crossings with lights [[x,z]…].
 *  axes(x,z) → [angle of the street with the first half, angle of the other one], radians as atan2(z,x), for the crossing at x,z
 *  first(x,z,ux,uz,r) → does somebody at x,z who moves or looks along ux,uz obey the first half; the crossing is the nearest one within r metres */
export function createPhase(city,nodes){const known=new Map();
 /** every piece of street within r metres of x,z: [its angle, its length there times its width] */
 const pieces=(x,z,r)=>{const L=[],G=city.graph;for(const i of G.around(Math.floor((x-r)/64),Math.floor((x+r)/64),Math.floor((z-r)/64),Math.floor((z+r)/64))){const e=G.edges[i],P=e.P;if(e.cls>4||e.flags&(4|64|128))continue;
   for(let k=0;k+3<P.length;k+=2){const dx=P[k+2]-P[k],dz=P[k+3]-P[k+1],l=Math.hypot(dx,dz);if(l<.01)continue;const m=((x-P[k])*dx+(z-P[k+1])*dz)/l,h=r*r-(P[k]+dx*m/l-x)**2-(P[k+1]+dz*m/l-z)**2;if(h<=0)continue;const s=Math.sqrt(h),w=Math.min(l,m+s)-Math.max(0,m-s);if(w>0)L.push([Math.atan2(dz,dx),w*e.w])}}return L};
 function axes(x,z){const key=Math.round(x)*65536+Math.round(z);let r=known.get(key);if(r||!city.graph)return r||[0,Math.PI/2];const L=pieces(x,z,R);
  const main=Q=>{let b=null,bs=0;for(const[a]of Q){let s=0,c=0,n=0;for(const[o,w]of Q)if(between(a,o)<SAME){s+=w*Math.sin(2*o);c+=w*Math.cos(2*o);n+=w}if(n>bs){bs=n;b=Math.atan2(s,c)/2}}return b};
  const a=main(L)??0,b=main(L.filter(q=>between(q[0],a)>ACROSS))??a+Math.PI/2;
  known.set(key,r=Math.abs(Math.cos(a))>Math.abs(Math.cos(b))-.05/* at 45 degrees the main street goes first */?[a,b]:[b,a]);return r}
 return{axes,/** does a street that passes within r metres of x,z run along the angle a */along:(x,z,a,r=14)=>!!city.graph&&pieces(x,z,r).some(q=>between(q[0],a)<Math.PI/9),first(x,z,ux,uz,r=32){let n=null,b=r;for(const j of nodes()){const d=Math.hypot(j[0]-x,j[1]-z);if(d<b){b=d;n=j}}if(!n)return Math.abs(ux)>Math.abs(uz);const[p,q]=axes(n[0],n[1]),a=Math.atan2(uz,ux);return between(a,p)<=between(a,q)}}}
