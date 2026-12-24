// Corrections of the height grid (32 m, from satellite data) under places that are level or have a sharp edge in life. createHeights applies them once,
// so the page, the workers and the tests see the same ground. They live in the small files of the zones (src/city/zones/<id>.js, `pads`), which are always loaded.
// {ring:[[x,z],…]} in city coordinates; y = the nodes inside get this height, min = they are raised to at least this, max = cut down to it.
import {ZONES} from './zones/index.js';
const PADS=ZONES.flatMap(z=>z.pads||[]);
const inside=(x,z,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
export function applyPads({W,H,x0,z0,cell,h}){for(const p of PADS){const X=p.ring.map(q=>q[0]),Z=p.ring.map(q=>q[1]),i0=Math.max(0,Math.ceil((Math.min(...X)-x0)/cell)),i1=Math.min(W-1,Math.floor((Math.max(...X)-x0)/cell)),j0=Math.max(0,Math.ceil((Math.min(...Z)-z0)/cell)),j1=Math.min(H-1,Math.floor((Math.max(...Z)-z0)/cell));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(inside(x0+i*cell,z0+j*cell,p.ring)){const k=j*W+i;h[k]=p.y??Math.max(Math.min(h[k],p.max??1e9),p.min??-1e9)}}}
