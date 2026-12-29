// Zone almaly: single houses so far, the streets are still to be described. Format: README.md here.
import {bare} from './republic-parts.js';import * as KZ from './almaly-kozhamkulov.js';
const S=[KZ],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw(kit);bare(kit,g0)};
