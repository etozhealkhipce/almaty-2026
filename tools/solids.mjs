// Collision comes from the very same code that draws the scene: the buildings and the cathedral are built here in node
// and everything between ankle and handlebar height is stamped into the surface raster.
export const LOW=.16, HIGH=2; // anything lower than LOW above the road is paving a wheel can roll over
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>1:k==='width'?1:any,set:()=>true,apply:()=>any});
globalThis.document??={createElement:()=>any,createElementNS:()=>any};
export const pip=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
/** Convex pieces [[x,z],...] of every triangle between LOW and HIGH. */
export function pieces(group){const out=[];group.updateMatrixWorld(true);
 group.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position.array,ix=m.geometry.index?.array,n=ix?ix.length:p.length/3,e=m.matrixWorld.elements;
  for(let i=0;i<n;i+=3){let q=[];for(let k=0;k<3;k++){const j=(ix?ix[i+k]:i+k)*3,x=p[j],y=p[j+1],z=p[j+2];q.push([e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]])}
   for(const[s,h]of[[1,LOW],[-1,HIGH]]){const r=[];for(let k=0;k<q.length;k++){const a=q[k],b=q[(k+1)%q.length],u=s*(a[1]-h),v=s*(b[1]-h);if(u>0)r.push(a);if(u*v<0){const t=u/(u-v);r.push(a.map((c,d)=>c+(b[d]-c)*t))}}q=r}
   if(q.length>1)out.push(q.map(v=>[v[0],v[2]]))}});return out}
/** Every raster cell touched by a piece becomes solid. Returns the number of cells changed, by previous value. */
export function stamp(list,{R,w,h,a,x:X,z:Z}){const was={};
 for(const q of list){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of q){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
  const ax=[];for(let i=0;i<q.length;i++){const b=q[(i+1)%q.length],nx=b[1]-q[i][1],nz=q[i][0]-b[0],l=Math.hypot(nx,nz);if(l<1e-5)continue;let lo=1e9,hi=-1e9;for(const[x,z]of q){const d=(x*nx+z*nz)/l;lo=Math.min(lo,d);hi=Math.max(hi,d)}ax.push([nx/l,nz/l,lo,hi,(Math.abs(nx)+Math.abs(nz))/l*R/2])}
  for(let j=Math.max(0,Math.floor((z0-Z)/R));j<=Math.min(h-1,Math.floor((z1-Z)/R));j++)for(let i=Math.max(0,Math.floor((x0-X)/R));i<=Math.min(w-1,Math.floor((x1-X)/R));i++){const k=j*w+i;if(a[k]===4)continue;const cx=X+(i+.5)*R,cz=Z+(j+.5)*R;
   if(ax.every(([nx,nz,lo,hi,r])=>{const d=cx*nx+cz*nz;return d+r>=lo&&d-r<=hi})){was[a[k]]=(was[a[k]]||0)+1;a[k]=4}}}
 return was}
