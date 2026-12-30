// Zone altynorda: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T41 from './tole-bi-41.js';
const PARTS=[T41],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),fences=all('fences'),things=all('things');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
