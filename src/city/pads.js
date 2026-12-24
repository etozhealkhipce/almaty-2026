// Corrections of the height grid (32 m, from satellite data) under places that are level or have a sharp edge in life. createHeights applies them once,
// so the page, the workers and the tests see the same ground. ring [x,z] in city coordinates; y = the nodes inside get this height, min = they are raised to at least this, max = cut down to it.
export const PADS=[
 // the rink of the high mountain stadium: a level floor cut into the slope
 {y:903.4,ring:[[8490.7,11190.1],[8581.5,11114.8],[8662.5,11190.6],[8689.6,11220.1],[8693.0,11258.8],[8681.4,11291.8],[8655.3,11313.5],[8618.9,11322.9],[8584.8,11306.9]]},
 // the top of the dam: a level road, the edge of the slope at z = 11936
 {min:1070.4,ring:[[8690,11930],[9100,11930],[9100,11975],[8690,11975]]},
 // and the slope under it: steep, so that one looks down on the rink
 {max:1058.5,ring:[[8740,11898],[8960,11898],[8960,11910],[8740,11910]]}];
const inside=(x,z,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
export function applyPads({W,H,x0,z0,cell,h}){for(const p of PADS){const X=p.ring.map(q=>q[0]),Z=p.ring.map(q=>q[1]),i0=Math.max(0,Math.ceil((Math.min(...X)-x0)/cell)),i1=Math.min(W-1,Math.floor((Math.max(...X)-x0)/cell)),j0=Math.max(0,Math.ceil((Math.min(...Z)-z0)/cell)),j1=Math.min(H-1,Math.floor((Math.max(...Z)-z0)/cell));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(inside(x0+i*cell,z0+j*cell,p.ring)){const k=j*W+i;h[k]=p.y??Math.max(Math.min(h[k],p.max??1e9),p.min??-1e9)}}}
