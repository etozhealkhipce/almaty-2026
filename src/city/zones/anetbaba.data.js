// Zone anetbaba: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import {bare} from './republic-parts.js';
import * as T31 from './tole-bi-31.js';
const PARTS=[T31],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),median=all('median'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks');
/** no air conditioners on the glass that the pieces draw */
export const draw=kit=>{const g0=kit.S.gl.q.n;PARTS.forEach(p=>p.draw?.(kit));bare(kit,g0)};
