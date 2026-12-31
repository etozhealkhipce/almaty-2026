// Zone sayran: Tole bi west of Turgut Ozal, piece by piece, each in a file of its own. Outlines come from OpenStreetMap, looks from street photographs that were only looked at. Format: README.md here.
import {bare} from './republic-parts.js';
import * as T19 from './tole-bi-19.js';
import * as T20 from './tole-bi-20.js';
import * as T21 from './tole-bi-21.js';
import * as T22 from './tole-bi-22.js';
import * as T23 from './tole-bi-23.js';
import * as T24 from './tole-bi-24.js';
import * as T25 from './tole-bi-25.js';
import * as T26 from './tole-bi-26.js';
/** pieces of streets */
const PIECES=[T19,T20,T21,T22,T23,T24,T25,T26],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=more('houses'),build=more('build'),fronts=more('fronts'),wide=more('wide'),lawn=more('lawn'),inlay=more('inlay'),clear=more('clear'),things=more('things'),lamps=more('lamps'),
 fences=more('fences'),trees=more('trees'),cars=more('cars'),boards=more('boards'),masts=more('masts'),marks=more('marks'),median=more('median'),moveStops=more('moveStops'),wires=more('wires');
/** Keep air conditioners off the curtain glass. */
export function draw(kit){T19.draw(kit);T20.draw(kit);const g0=kit.S.gl.q.n;T21.draw(kit);T22.draw(kit);T23.draw(kit);T24.draw(kit);T25.draw(kit);T26.draw(kit);bare(kit,g0)}
