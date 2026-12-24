// The zones of the city, one owner and one file each (docs/PLAN.md). <id>.js is small and always loaded: box, areas, corrections of the ground.
// <id>.data.js holds everything else and is fetched by the tile worker when a tile of the zone is built. Format and rules: README.md here. Nothing has to be added to this file to work on a zone.
import centre from './centre.js';
import opera from './opera.js';
import republic from './republic.js';
import koktobe from './koktobe.js';
import station from './station.js';
import almaly from './almaly.js';
import circus from './circus.js';
import timiryazev from './timiryazev.js';
import alfarabi from './alfarabi.js';
import nomad from './nomad.js';
import elif_ from './elif.js';
import sayran from './sayran.js';
import mikro from './mikro.js';
import president from './president.js';
import barakholka from './barakholka.js';
import airport from './airport.js';
import medeu from './medeu.js';
import shymbulak from './shymbulak.js';
import gorge from './gorge.js';
export const ZONES=[centre,opera,republic,koktobe,station,almaly,circus,timiryazev,alfarabi,nomad,elif_,sayran,mikro,president,barakholka,airport,medeu,shymbulak,gorge];
const AREAS=ZONES.flatMap(z=>z.areas||[]),TILE=512,EDGE=100;// data may reach so far out of the box of its zone, metres
/** inside an area whose streets are finished in detail; m = metres round it */
export const inQuarter=(x,z,m=0)=>AREAS.some(q=>(x-q[0])**2+(z-q[1])**2<(q[2]+m)**2);
/** does the tile with the corner X,Z touch such an area */
export const nearArea=(X,Z)=>AREAS.some(q=>{const dx=Math.max(X-q[0],0,q[0]-X-TILE),dz=Math.max(Z-q[1],0,q[1]-Z-TILE);return dx*dx+dz*dz<q[2]*q[2]});
const got=new Map(),get=z=>{let p=got.get(z.id);if(!p)got.set(z.id,p=z.load().catch(e=>{got.delete(z.id);console.warn('zone '+z.id+' did not load, the tile gets the general look',e);return null}));return p};
/** the data of the zones that reach into a tile */
export const zonesFor=async(X,Z)=>(await Promise.all(ZONES.filter(({load,box:b})=>load&&b[0]-EDGE<X+TILE&&b[2]+EDGE>X&&b[1]-EDGE<Z+TILE&&b[3]+EDGE>Z).map(get))).filter(Boolean);
