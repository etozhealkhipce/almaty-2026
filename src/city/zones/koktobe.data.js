// Zone koktobe, street by street: every street has a file of its own, this one only puts them together. Format: README.md here.
import * as BE from './koktobe-begalin.js';import * as T45 from './tole-bi-45.js';import * as T46 from './tole-bi-46.js';import * as T47 from './tole-bi-47.js';import * as T48 from './tole-bi-48.js';
const S=[BE,T45,T46,T47,T48],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),clear=all('clear'),ground=all('ground'),fences=all('fences'),trees=all('trees'),lamps=all('lamps'),cars=all('cars');
export const wide=all('wide'),inlay=all('inlay'),moveStops=all('moveStops'),median=all('median'),marks=all('marks'),things=all('things'),shut=all('shut'),fronts=all('fronts');
export const ways=(...a)=>S.forEach(s=>s.ways?.(...a)),draw=kit=>S.forEach(s=>s.draw(kit));
