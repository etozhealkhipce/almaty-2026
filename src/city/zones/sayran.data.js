// Zone sayran: Tole bi west of lake Sayran, street by street in files of their own. Format: README.md here.
import {bare} from './republic-parts.js';import * as T26 from './tole-bi-26.js';
const PIECES=[T26],all=k=>PIECES.flatMap(p=>p[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),wide=all('wide'),lawn=all('lawn'),inlay=all('inlay'),clear=all('clear'),trees=all('trees'),lamps=all('lamps'),median=all('median'),moveStops=all('moveStops'),things=all('things'),fences=all('fences'),cars=all('cars'),marks=all('marks'),boards=all('boards'),masts=all('masts'),wires=all('wires');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const p of PIECES)p.draw?.(kit);bare(kit,g0)};
