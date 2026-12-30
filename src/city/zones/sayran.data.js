// Zone sayran: Tole bi west of Turgut Ozal, piece by piece, each in a file of its own. Outlines come from OpenStreetMap, looks from street photographs that were only looked at. Format: README.md here.
import * as T20 from './tole-bi-20.js';
/** pieces of streets */
const PIECES=[T20],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=more('houses'),build=more('build'),fronts=more('fronts'),wide=more('wide'),lawn=more('lawn'),inlay=more('inlay'),clear=more('clear'),things=more('things'),lamps=more('lamps'),
 fences=more('fences'),trees=more('trees'),cars=more('cars'),boards=more('boards'),masts=more('masts'),marks=more('marks');
export function draw(kit){for(const p of PIECES)p.draw?.(kit)}
