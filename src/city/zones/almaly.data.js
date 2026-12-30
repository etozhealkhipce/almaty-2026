// Zone almaly: single houses, and Tole bi street by street. Format: README.md here.
import {bare} from './republic-parts.js';import * as KZ from './almaly-kozhamkulov.js';import * as MK from './almaly-makatayev.js';import * as T6 from './tole-bi-06.js';
const S=[KZ,MK,T6],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),clear=all('clear'),lawn=all('lawn'),roads=all('roads'),pave=all('pave'),inlay=all('inlay'),trees=all('trees'),lamps=all('lamps'),boards=all('boards'),masts=all('masts'),cars=all('cars'),fronts=all('fronts');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw(kit);bare(kit,g0)};
