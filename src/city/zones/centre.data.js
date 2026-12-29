// Zone centre: single houses so far, the streets are still to be described. The hand-made old centre inside index.centre does not read this. Format: README.md here.
import {bare} from './republic-parts.js';import * as BS from './centre-baishev.js';
const S=[BS],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw(kit);bare(kit,g0)};
