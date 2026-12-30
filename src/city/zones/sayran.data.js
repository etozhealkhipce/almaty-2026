// Zone sayran: Tole bi west of Turgut Ozal, piece by piece, each in a file of its own. Outlines come from OpenStreetMap, looks from street photographs that were only looked at. Format: README.md here.
import {bare} from './republic-parts.js';
import * as T20 from './tole-bi-20.js';
import * as T26 from './tole-bi-26.js';
/** pieces of streets */
const PIECES=[T20,T26],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=more('houses'),build=more('build'),fronts=more('fronts'),wide=more('wide'),lawn=more('lawn'),inlay=more('inlay'),clear=more('clear'),things=more('things'),lamps=more('lamps'),
 fences=more('fences'),trees=more('trees'),cars=more('cars'),boards=more('boards'),masts=more('masts'),marks=more('marks'),median=more('median'),moveStops=more('moveStops'),wires=more('wires');
/** no air conditioners on the glass that piece 26 draws */
export function draw(kit){T20.draw(kit);const g0=kit.S.gl.q.n;T26.draw(kit);bare(kit,g0)}
