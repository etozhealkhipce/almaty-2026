// Corrections of the ground of the map: `nudge`, `asphalt`, `lawn` (README.md here). Shared by the picture (apply.js) and by the ground under the wheels (src/jolt/layers-worker.js), so that nobody rides over a kerb that is not drawn.
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
/** D: the data of the zones that reach into the tile with the corner X,Z. All rings and points in city metres */
export function level(T,X,Z,D){const all=k=>D.flatMap(d=>d[k]||[]),N=all('nudge').filter(n=>n[0]>X-9&&n[1]>Z-9&&n[0]<X+521&&n[1]<Z+521);
 if(N.length)T.surfaces=T.surfaces.map(l=>({...l,polys:l.polys.map(p=>p.map(r=>{let o=r;for(let i=0;i<r.length;i+=2)for(const[x,z,dx,dz,d]of N)if(Math.hypot(r[i]+X-x,r[i+1]+Z-z)<d){if(o===r)o=Array.from(r);o[i]+=dx;o[i+1]+=dz;break}return o}))}));
 turn(T,X,Z,all('lawn'),0);turn(T,X,Z,all('asphalt'),1)}
/** every piece of the tile that is no road and lies wholly inside one of the rings gets the code: 1 road, level with the rest and without a kerb round it, 0 lawn */
function turn(T,X,Z,rings,code){
 if(!rings.length)return;const inn=(x,z)=>rings.some(r=>pip(x+X,z+Z,r)),got=[],S=T.surfaces.map(l=>l.code===1||l.code===code?l:{...l,polys:l.polys.filter(([r])=>{for(let i=0;i<r.length;i+=2)if(!inn(r[i],r[i+1]))return true;got.push([r]);return false})});
 if(!got.length)return;T.surfaces=[...S,{code,polys:got}];if(code!==1)return;
 // the edges of the asphalt are numbered through all its polygons, as src/city/ground.js counts them
 const K=new Set(T.noKerb);let k=0;for(const l of S)if(l.code===1)for(const p of l.polys)for(const r of p)for(let i=0,n=r.length;i<n;i+=2,k++)if(inn((r[i]+r[(i+2)%n])/2,(r[i+1]+r[(i+3)%n])/2))K.add(k);for(const[r]of got)for(let i=0;i<r.length;i+=2)K.add(k++);T.noKerb=K}
