// Zone almaly: single houses, and Tole bi street by street. Format: README.md here.
import {bare} from './republic-parts.js';import * as KZ from './almaly-kozhamkulov.js';import * as MK from './almaly-makatayev.js';import * as T6 from './tole-bi-06.js';
import * as T7 from './tole-bi-07.js';import * as C7 from './tole-bi-07-corners.js';import * as T8 from './tole-bi-08.js';import * as T9 from './tole-bi-09.js';
import * as K5 from './kazybek-bi-05.js';import * as K6 from './kazybek-bi-06.js';import * as K7 from './kazybek-bi-07.js';
import * as K8 from './kazybek-bi-08.js';
import * as K9 from './kazybek-bi-09.js';
import * as K10 from './kazybek-bi-10.js';
import * as K11 from './kazybek-bi-11.js';
import * as K12 from './kazybek-bi-12.js';import * as K13 from './kazybek-bi-13.js';import * as G06 from './gogolya-06.js';import * as G07 from './gogolya-07.js';
const S=[KZ,MK,T6,T7,C7,T8,T9,K5,K6,K7,K8,K9,K10,K11,K12,K13,G06,G07],all=k=>S.flatMap(s=>s[k]||[]);
export const moveStops=all('moveStops'),houses=all('houses'),build=all('build'),fences=all('fences'),clear=all('clear'),lawn=all('lawn'),wide=all('wide'),pave=all('pave'),inlay=all('inlay'),trees=all('trees'),lamps=all('lamps'),boards=all('boards'),masts=all('masts'),cars=all('cars'),fronts=all('fronts'),things=all('things'),shut=all('shut'),marks=all('marks'),wires=all('wires'),noTrees=all('noTrees'),noPaint=all('noPaint');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw(kit);bare(kit,g0)};
