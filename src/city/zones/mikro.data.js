// Zone mikro: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T29 from './tole-bi-29.js';
import * as T31 from './tole-bi-31.js';
import * as T32 from './tole-bi-32.js';
import * as A18 from './abaya-18.js';
import * as A23 from './abaya-23.js';
import * as A24 from './abaya-24.js';
import * as A25 from './abaya-25.js';
import * as A26 from './abaya-26.js';
import * as A27 from './abaya-27.js';
import * as A28 from './abaya-28.js';
import * as A29 from './abaya-29.js';
import * as A30 from './abaya-30.js';
import * as A31 from './abaya-31.js';
import * as A32 from './abaya-32.js';
const PARTS=[T29,T31,T32,A18,A23,A24,A25,A26,A27,A28,A29,A30,A31,A32],all=k=>PARTS.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),ground=all('ground'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),median=all('median'),lamps=all('lamps'),boards=all('boards'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks'),moveStops=all('moveStops'),noPaint=all('noPaint');
export const ways=(...a)=>PARTS.forEach(p=>p.ways?.(...a));
export const draw=kit=>PARTS.forEach(p=>p.draw?.(kit));
