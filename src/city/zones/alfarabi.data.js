// Zone alfarabi, street by street: every street has a file of its own, this one only puts them together. Format: README.md here.
import * as D10 from './dostyk-10.js';
const S=[D10],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),fronts=all('fronts'),ground=all('ground'),trees=all('trees'),lamps=all('lamps'),boards=all('boards'),things=all('things'),clear=all('clear'),fences=all('fences'),marks=all('marks');
export const draw=kit=>S.forEach(s=>s.draw?.(kit));
