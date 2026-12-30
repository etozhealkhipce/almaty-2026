// Zone kalkaman: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T33 from './tole-bi-33.js';
import * as T35 from './tole-bi-35.js';
import * as T37 from './tole-bi-37.js';
const PARTS=[T33,T35,T37],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),marks=all('marks'),fences=all('fences'),cars=all('cars');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
