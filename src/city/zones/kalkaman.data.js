// Zone kalkaman: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T33 from './tole-bi-33.js';
const PARTS=[T33],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),inlay=all('inlay'),clear=all('clear'),lamps=all('lamps'),marks=all('marks'),fences=all('fences'),trees=all('trees');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
