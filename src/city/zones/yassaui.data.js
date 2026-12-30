// Zone yassaui: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T30 from './tole-bi-30.js';
const PARTS=[T30],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),median=all('median'),masts=all('masts'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
