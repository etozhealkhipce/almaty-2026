// Zone republic, street by street: every street has a file of its own, this one only puts them together. Format: README.md here.
import {bare} from './republic-parts.js';import * as DO from './republic-dostyk.js';import * as D6 from './dostyk-06.js';import * as D7 from './dostyk-07.js';import * as DN from './republic-dostyk-north.js';import * as SA from './republic-satpaev.js';import * as AF from './republic-alfarabi.js';import * as SQ from './republic-square.js';import * as BA from './republic-baiseitova.js';import * as NZ from './republic-nazarbaev.js';import * as AB from './republic-abai.js';import * as AM from './republic-abai-middle.js';import * as SW from './republic-satpaev-west.js';import * as SF from './republic-seifullin.js';import * as NB from './republic-nauryzbai.js';import * as A3 from './abaya-03.js';import * as A4 from './abaya-04.js';import * as A5 from './abaya-05.js';import * as A6 from './abaya-06.js';import * as ZH from './zheltoksan-09.js';import * as Z8 from './zheltoksan-08.js';
import * as N5 from './nazarbaeva-05.js';import * as N6 from './nazarbaeva-06.js';import * as N7 from './nazarbaeva-07.js';import * as A1 from './abaya-01.js';import * as A2 from './abaya-02.js';
import * as D5 from './dostyk-05.js';import * as D8 from './dostyk-08.js';import * as D9 from './dostyk-09.js';
import * as N8 from './nazarbaeva-08.js';
import * as S5 from './seifullina-05.js';
import * as N10 from './nazarbaeva-10.js';
const S=[DO,D5,D6,D7,D9,DN,SA,AF,SQ,BA,NZ,N5,N6,N7,N8,AB,AM,SW,SF,NB,A3,A4,A5,A6,ZH,Z8,A1,A2,D8,N10,S5],all=k=>S.flatMap(s=>s[k]||[]);
export const {wide}=D8;
export const houses=all('houses'),build=all('build'),clear=all('clear'),ground=all('ground'),fences=all('fences'),trees=all('trees'),lamps=all('lamps'),cars=all('cars'),boards=all('boards'),masts=all('masts'),median=all('median'),asphalt=all('asphalt'),lawn=all('lawn'),nudge=all('nudge'),inlay=all('inlay'),slabs=all('slabs'),shut=all('shut'),marks=all('marks'),cuts=all('cuts'),fronts=all('fronts'),things=all('things'),noRails=all('noRails'),moveStops=all('moveStops');
export const draw=kit=>{const g0=kit.S.gl.q.n;for(const s of S)s.draw?.(kit);bare(kit,g0)};
