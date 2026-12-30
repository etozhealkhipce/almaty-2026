// Zone mikro: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T29 from './tole-bi-29.js';
const PARTS=[T29],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),median=all('median'),lamps=all('lamps'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
