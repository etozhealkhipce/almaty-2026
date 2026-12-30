// Zone altyalash: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T34 from './tole-bi-34.js';
const PIECES=[T34],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=more('houses'),build=more('build'),inlay=more('inlay'),clear=more('clear'),fences=more('fences'),trees=more('trees'),cars=more('cars'),marks=more('marks');
export const draw=kit=>PIECES.forEach(p=>p.draw?.(kit));
