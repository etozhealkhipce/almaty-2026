// Baiken mosque: outline and yard in the frame of the model (x east, z south, turned by RY round BK). From OpenStreetMap, way 51826333 (© OpenStreetMap contributors, ODbL), made symmetrical. Plain data: sites.js needs it too.
export const BK=[-4979.93,3478.54],RY=.267;
/** the cross, a quarter of it: north arm, shoulder, west arm */
export const ARMS=[[9.35,21.2],[14.35,15.1],[17.7,9.1]];
/** a stepped cross from its quarter, a ring with positive area; d = moved out by so much */
export const cross=(q,d=0)=>{const o=[];q.forEach(([x,z],i)=>{o.push([x+d,z+d]);if(q[i+1])o.push([x+d,q[i+1][1]+d])});const r=[...o].reverse(),f=(P,a,b)=>P.map(([x,z])=>[x*a,z*b]);return[...f(r,1,1),...f(o,-1,1),...f(r,-1,-1),...f(o,1,-1)]};
export const BODY=cross(ARMS),TERRACE=cross(ARMS,2.1),MINARETS=[[-16.75,-12],[16.75,-12],[16.75,12],[-16.75,12]];
/** stairs as the wheels meet them: north, south, two in the west */
export const STAIRS=[[[-7.6,-28.6],[7.6,-28.6],[7.6,-23],[-7.6,-23]],[[-23.6,-10.9],[-19.6,-10.9],[-19.6,-8.3],[-23.6,-8.3]],[[-23.6,8.3],[-19.6,8.3],[-19.6,10.9],[-23.6,10.9]]];
/** paving from the terrace to the pavement of the crossing; the clipped hedge along its edge */
export const APRON=[[-21.8,13.4],[-23.6,8],[-23.9,-12.8],[-22.7,-17.2],[-19.4,-21.9],[-14.4,-27.3],[-10.4,-31.2],[-9.8,-33],[-6.6,-36.6],[-4.8,-31.2],[9.6,-31],[13.4,-25.4],[18.4,-19.2],[21.8,-13.4],[21.8,13.4],[18.4,19.2],[13.4,25.4],[-13.4,25.4],[-18.4,19.2]],HEDGE=[[-10.8,-31.5],[-14.7,-27.6],[-19.7,-22.2],[-23.1,-17.4],[-24.3,-12.8]];
/** as on the photographs from the air: three trees before the north stairs, none at the corner itself ([x, z, height, kind]; the ring takes the baked one away) */
export const TREES=[[-2.7,-35.2,10,0],[-1.6,-40.6,12,0],[3.4,-43,11,0]],CORNER=[[-26,-41],[-20,-41],[-20,-34.5],[-26,-34.5]];
