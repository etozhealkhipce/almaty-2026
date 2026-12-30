// Zone mikro: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T29 from './tole-bi-29.js';
import * as T31 from './tole-bi-31.js';
import * as T32 from './tole-bi-32.js';
import * as A23 from './abaya-23.js';
const PARTS=[T29,T31,T32,A23],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),lawn=all('lawn'),asphalt=all('asphalt'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),noTrees=all('noTrees'),median=all('median'),lamps=all('lamps'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks');
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
