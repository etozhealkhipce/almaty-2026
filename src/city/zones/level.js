// Lawns and ditches of the map that are asphalt in life (`asphalt` in README.md here). Shared by the picture (apply.js) and by the ground under the wheels (src/jolt/layers-worker.js), so that nobody rides over a kerb that is not drawn.
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
/** every piece of the tile that lies wholly inside one of the rings (city metres) becomes road, level with the rest and without a kerb round it */
export function level(T,X,Z,rings){
 if(!rings.length)return;const inn=(x,z)=>rings.some(r=>pip(x+X,z+Z,r)),road=[],S=T.surfaces.map(l=>l.code===1?l:{...l,polys:l.polys.filter(([r])=>{for(let i=0;i<r.length;i+=2)if(!inn(r[i],r[i+1]))return true;road.push([r]);return false})});if(!road.length)return;
 // the edges of the asphalt are numbered through all its polygons, as src/city/ground.js counts them
 const K=new Set(T.noKerb);let k=0;for(const l of S)if(l.code===1)for(const p of l.polys)for(const r of p)for(let i=0,n=r.length;i<n;i+=2,k++)if(inn((r[i]+r[(i+2)%n])/2,(r[i+1]+r[(i+3)%n])/2))K.add(k);for(const[r]of road)for(let i=0;i<r.length;i+=2)K.add(k++);T.surfaces=[...S,{code:1,polys:road}];T.noKerb=K}
