// Zone centre: the Arbat (centre-arbat*.js) and single houses, the other streets are still to be described. The hand-made old centre inside index.centre does not read this. Format: README.md here.
import {bare} from './republic-parts.js';import * as BS from './centre-baishev.js';import * as AR from './centre-arbat.js';import * as AH from './centre-arbat-houses.js';
import * as AB from './centre-abylai.js';
import * as TB from './tole-bi-01.js';
import * as T3 from './tole-bi-03.js';
import * as T4 from './tole-bi-04.js';
import * as T5 from './tole-bi-05.js';
import * as KB3 from './kazybek-bi-03.js';
import * as KB4 from './kazybek-bi-04.js';
import * as KB17 from './kazybek-bi-17.js';
import * as G1 from './gogolya-01.js';
import * as G2 from './gogolya-02.js';
import * as G3 from './gogolya-03.js';
import * as G4 from './gogolya-04.js';
const S=[BS,AR,AH,AB,TB,T3,T4,T5,KB3,KB4,KB17,G1,G2,G3,G4],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),pave=all('pave'),inlay=all('inlay'),fences=all('fences'),shut=all('shut'),clear=all('clear'),trees=all('trees'),things=all('things'),boards=all('boards'),noTrees=all('noTrees'),lamps=all('lamps'),masts=all('masts'),cars=all('cars'),wide=all('wide'),marks=all('marks');
export const fronts=all('fronts');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw?.(kit);bare(kit,g0)};
