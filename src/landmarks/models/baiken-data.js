// Baiken mosque: outline and yard in the frame of the model (x east, z south, turned by RY round BK). From OpenStreetMap, way 51826333 (© OpenStreetMap contributors, ODbL), made symmetrical. Plain data: sites.js needs it too.
export const BK=[-4979.93,3478.54],RY=.267;
/** the cross, a quarter of it: north arm, shoulder, west arm */
export const ARMS=[[9.35,21.2],[14.35,15.1],[17.7,9.1]];
/** a stepped cross from its quarter, a ring with positive area; d = moved out by so much */
export const cross=(q,d=0)=>{const o=[];q.forEach(([x,z],i)=>{o.push([x+d,z+d]);if(q[i+1])o.push([x+d,q[i+1][1]+d])});const r=[...o].reverse(),f=(P,a,b)=>P.map(([x,z])=>[x*a,z*b]);return[...f(r,1,1),...f(o,-1,1),...f(r,-1,-1),...f(o,1,-1)]};
export const BODY=cross(ARMS),TERRACE=cross(ARMS,2.1),MINARETS=[[-16.75,-12],[16.75,-12],[16.75,12],[-16.75,12]];
/** stairs as the wheels meet them: north, two in the west (the southern one is shorter, the ground is higher there). In the south the ground reaches the terrace, no stairs */
export const STAIRS=[[[-7.6,-28.6],[7.6,-28.6],[7.6,-23],[-7.6,-23]],[[-23.6,-10.9],[-19.6,-10.9],[-19.6,-8.3],[-23.6,-8.3]],[[-22,8.3],[-19.6,8.3],[-19.6,10.9],[-22,10.9]]];
/** paving round the terrace with a way to the crossing; the clipped hedge along its north-western edge, on the yard's side of the pavement, as measured on the photograph */
export const APRON=[[-21.8,13.4],[-23.6,8],[-23.9,-11.6],[-21.6,-12.2],[-18.7,-17.8],[-12.2,-28.2],[-9.9,-30.4],[-9.8,-33],[-6.6,-36.6],[-4.8,-31.2],[9.6,-31],[13.4,-25.4],[18.4,-19.2],[21.8,-13.4],[21.8,13.4],[18.4,19.2],[13.4,25.4],[-13.4,25.4],[-18.4,19.2]],HEDGE=[[-10,-29.9],[-11.9,-28.1],[-18.4,-17.7],[-21.2,-12.4]];
/** its bushes, one every metre or so: the model draws them, sites.js makes them firm */
export const BUSHES=HEDGE.slice(1).flatMap((b,i)=>{const a=HEDGE[i],k=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.1);return Array.from({length:k},(_,j)=>[a[0]+(b[0]-a[0])*(j+.5)/k,a[1]+(b[1]-a[1])*(j+.5)/k])});
/** as on the photographs from the air: three trees before the north stairs ([x, z, height, kind]), none at the corner itself: the rings take the two baked ones away */
export const TREES=[[-2.7,-35.2,10,0],[-1.6,-40.6,12,0],[3.4,-43,11,0]],CORNERS=[[[-26,-41],[-20,-41],[-20,-34.5],[-26,-34.5]],[[-24,-16.5],[-20.4,-16.5],[-20.4,-12.8],[-24,-12.8]]];
