// Zone aksai: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T27 from './tole-bi-27.js';
import * as T28 from './tole-bi-28.js';
const PARTS=[T27,T28],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),median=all('median'),lamps=all('lamps'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks');
export const ways=(...a)=>PARTS.forEach(p=>p.ways?.(...a)),draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
