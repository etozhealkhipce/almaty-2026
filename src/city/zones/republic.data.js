// Zone republic, street by street: every street has a file of its own, this one only puts them together. Format: README.md here.
import * as DO from './republic-dostyk.js';import * as DN from './republic-dostyk-north.js';import * as SA from './republic-satpaev.js';import * as AF from './republic-alfarabi.js';import * as SQ from './republic-square.js';import * as BA from './republic-baiseitova.js';import * as NZ from './republic-nazarbaev.js';import * as AB from './republic-abai.js';
const S=[DO,DN,SA,AF,SQ,BA,NZ,AB],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),clear=all('clear'),ground=all('ground'),fences=all('fences'),trees=all('trees'),lamps=all('lamps'),cars=all('cars'),boards=all('boards'),masts=all('masts'),median=all('median'),asphalt=all('asphalt'),lawn=all('lawn'),nudge=all('nudge'),inlay=all('inlay'),slabs=all('slabs'),shut=all('shut'),marks=all('marks');
export const draw=kit=>{for(const s of S)s.draw(kit)};
