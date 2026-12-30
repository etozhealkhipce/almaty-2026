// Where shop windows are lit at night: their feet as segments, for the map of light on the ground (glowOf in src/weather-fx.js).
// Taken from the finished panes, so a window that a zone has taken down gives no light. Windows of flats are not panes and never get here.
import {QS} from './soup.js';
/** six numbers a window: ax, az, bx, bz, and the direction out of the house nx, nz */
export const WIN=6;
/** panes of a tile (soup of src/city/houses.js), in metres of the tile. A shop on a terrace high over the pavement lights the terrace, not the street: left out */
export function shopLights(S,planes,hg,X,Z){const A=S.q.a,o=[];for(let i=0;i<S.q.n;i+=QS){const ax=A[i],az=A[i+2],bx=A[i+3],bz=A[i+5],nx=A[i+12],nz=A[i+14];if(Math.hypot(bx-ax,bz-az)<.5||Math.abs(nx)+Math.abs(nz)<.5)continue;
 const x=(ax+bx)/2,z=(az+bz)/2,e=planes[A[i+26]],y=A[i+1]+(e?e.a+e.gx*x+e.gz*z:0)-hg.y(x+nx*1.5+X,z+nz*1.5+Z);if(y<1.7)o.push(ax,az,bx,bz,nx,nz)}return new Float32Array(o)}
/** the same from the meshes of the centre: of every pane the triangle that stands on its lower edge */
export function centreLights(group){const o=[];group?.traverse(m=>{if(!m.isMesh||m.material.customProgramCacheKey?.()!=='shoplight')return;const g=m.geometry,p=g.attributes.position.array,n=g.attributes.normal.array,I=g.index.array;
 for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;if(Math.abs(p[a+1]-p[b+1])<.01&&p[c+1]-p[a+1]>.5&&Math.hypot(p[b]-p[a],p[b+2]-p[a+2])>.5)o.push(p[a],p[a+2],p[b],p[b+2],n[a],n[a+2])}});return new Float32Array(o)}
