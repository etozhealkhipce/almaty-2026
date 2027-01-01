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
import kalkaman from './kalkaman.js';
import targap from './targap.js';
import zhunisov from './zhunisov.js';
import shymbulak from './shymbulak.js';
import gorge from './gorge.js';
import aksai from './aksai.js';
import ashimov from './ashimov.js';
import altyalash from './altyalash.js';
import yassaui from './yassaui.js';
import shugyla from './shugyla.js';
import ordawest from './ordawest.js';
import altynorda from './altynorda.js';
export const ZONES=[centre,opera,republic,koktobe,station,almaly,circus,timiryazev,alfarabi,nomad,elif_,sayran,mikro,president,barakholka,airport,medeu,shymbulak,gorge,aksai,altyalash,yassaui,kalkaman,targap,shugyla,altynorda,ordawest,ashimov,zhunisov];
const AREAS=ZONES.flatMap(z=>z.areas||[]),TILE=512,EDGE=100;// data may reach so far out of the box of its zone, metres
/** inside an area whose streets are finished in detail; m = metres round it */
export const inQuarter=(x,z,m=0)=>AREAS.some(q=>(x-q[0])**2+(z-q[1])**2<(q[2]+m)**2);
const BARE=ZONES.flatMap(z=>z.nopark||[]);
/** a street that has an end of one of its pieces in such a circle has no parked cars along the kerb */
export const noPark=(x,z)=>BARE.some(q=>(x-q[0])**2+(z-q[1])**2<q[2]*q[2]);
const ROWS=ZONES.flatMap(z=>z.kerbcars||[]);
/** a street with an end of one of its pieces in such a circle has parked cars along both kerbs, close together inside the circle */
export const kerbCars=(x,z)=>ROWS.some(q=>(x-q[0])**2+(z-q[1])**2<q[2]*q[2]);
const EMPTY=ZONES.flatMap(z=>z.noslots||[]);
/** a part of a street without parked cars along the kerb, the rest of the street keeps its row */
export const noSlot=(x,z)=>EMPTY.some(q=>x>q[0]&&z>q[1]&&x<q[2]&&z<q[3]);
/** a tall house of the map that does not stand any more: its box on the horizon goes too */
const LOST=ZONES.flatMap(z=>z.nofar||[]);
export const noFar=(x,z)=>LOST.some(q=>(x-q[0])**2+(z-q[1])**2<q[2]*q[2]);
const SHUT=ZONES.flatMap(z=>z.nocars||[]);
/** a street with an end in such a circle has no cars at all: it runs out in a walk */
export const noDrive=(x,z)=>SHUT.some(q=>(x-q[0])**2+(z-q[1])**2<q[2]*q[2]);
/** does the tile with the corner X,Z touch such an area */
export const nearArea=(X,Z)=>AREAS.some(q=>{const dx=Math.max(X-q[0],0,q[0]-X-TILE),dz=Math.max(Z-q[1],0,q[1]-Z-TILE);return dx*dx+dz*dz<q[2]*q[2]});
/** streets whose last row on one side is a cycle lane: a straight line, the lane lies on the right of the way from its first point to its second */
export const CYCLE=ZONES.flatMap(z=>z.cycle||[]).map(([x,z,x1,z1,near=9,park=0])=>{const L=Math.hypot(x1-x,z1-z),ux=(x1-x)/L,uz=(z1-z)/L,C={x,z,L,ux,uz,park,on:(a,b)=>{const p=a-x,q=b-z,s=p*ux+q*uz;return s>-2&&s<L+2&&Math.abs(q*ux-p*uz)<near}};C.has=(P,X,Z)=>C.on((P[0]+P.at(-2))/2+X,(P[1]+P.at(-1))/2+Z)&&Math.abs((P.at(-2)-P[0])*uz-(P.at(-1)-P[1])*ux)<.2*Math.hypot(P.at(-2)-P[0],P.at(-1)-P[1]);return C});
/** all rows of a street w metres wide, both ways together: the one rule for the cars (street.js), the lane (cycle.js) and its marks */
export const rows=(w,one)=>one?Math.max(1,Math.round(w/3.35)):2*Math.max(1,Math.round(w/6.7));
/** 1 = cycle lane on the right of the way (ux,uz) at (x,z), -1 on the left, 0 none */
export const cycleAt=(x,z,ux,uz)=>{for(const C of CYCLE){const d=C.ux*ux+C.uz*uz;if(Math.abs(d)>.96&&C.on(x,z))return Math.sign(d)}return 0};
/** the cars parked at the other kerb of such a street stay */
export const cyclePark=(x,z)=>CYCLE.some(C=>C.park&&C.on(x,z));
/** streets paved with grey pavers in three tones with a pale band in the middle (src/ground.js draws them): o = a point, u = direction, a, b = metres along and across, band = the pale part of b */
export const PAVING=ZONES.flatMap(z=>z.paving||[]);
const got=new Map(),get=z=>{let p=got.get(z.id);if(!p)got.set(z.id,p=z.load().catch(e=>{got.delete(z.id);console.warn('zone '+z.id+' did not load, the tile gets the general look',e);return null}));return p};
/** the data of the zones that reach into a tile */
export const zonesFor=async(X,Z)=>(await Promise.all(ZONES.filter(({load,box:b})=>load&&b[0]-EDGE<X+TILE&&b[2]+EDGE>X&&b[1]-EDGE<Z+TILE&&b[3]+EDGE>Z).map(get))).filter(Boolean);
