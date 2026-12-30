// Zone targap: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T38 from './tole-bi-38.js';
const PIECES=[T38],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=more('houses'),build=more('build'),inlay=more('inlay'),clear=more('clear'),lamps=more('lamps'),fences=more('fences'),trees=more('trees'),cars=more('cars');
export const draw=kit=>PIECES.forEach(p=>p.draw?.(kit));
