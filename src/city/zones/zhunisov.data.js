// Zone zhunisov: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T39 from './tole-bi-39.js';
const PARTS=[T39],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),fences=all('fences'),cars=all('cars');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
