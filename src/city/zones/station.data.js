// Zone station: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built. Format: README.md here.
import * as Z11 from './zheltoksan-11.js';
import * as N15 from './nazarbaeva-15.js';
import * as N17 from './nazarbaeva-17.js';
const PARTS=[Z11,N15,N17],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const ways=(T,X,Z)=>PARTS.forEach(p=>p.ways?.(T,X,Z));
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),lawn=all('lawn'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks'),moveStops=all('moveStops');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
