// Zone circus: single houses so far, the streets are still to be described. Format: README.md here.
import {bare} from './republic-parts.js';import * as AB from './circus-abai.js';import * as TB from './circus-tole-bi.js';import * as T10 from './tole-bi-10.js';import * as T11 from './tole-bi-11.js';import * as T12 from './tole-bi-12.js';
import * as T13 from './tole-bi-13.js';import * as K06 from './karasai-batyra-06.js';import * as K07 from './karasai-batyra-07.js';import * as K08 from './karasai-batyra-08.js';import * as K09 from './karasai-batyra-09.js';import * as K10 from './karasai-batyra-10.js';import * as K11 from './karasai-batyra-11.js';
import * as A07 from './abaya-07.js';import * as A08 from './abaya-08.js';import * as A09 from './abaya-09.js';import * as A10 from './abaya-10.js';import * as BZ from './circus-baizakov.js';import * as BT from './circus-baitursynov.js';import * as SV from './circus-shevchenko.js';import * as ZH from './circus-zhambyl.js';
const S=[AB,TB,T10,T11,T12,T13,K06,K07,K08,K09,K10,K11,A07,A08,A09,A10,BZ,BT,SV,ZH],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),wide=all('wide'),inlay=all('inlay'),clear=all('clear'),lamps=all('lamps'),trees=all('trees'),fences=all('fences'),boards=all('boards'),wires=all('wires'),cars=all('cars'),marks=all('marks'),moveStops=all('moveStops'),masts=all('masts'),ground=all('ground'),lawn=all('lawn');
export const fronts=all('fronts'),things=all('things');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw(kit);bare(kit,g0)};
