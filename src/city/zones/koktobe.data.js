// Zone koktobe, street by street: every street has a file of its own, this one only puts them together. Format: README.md here.
import * as BE from './koktobe-begalin.js';
const S=[BE],all=k=>S.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),clear=all('clear'),ground=all('ground'),fences=all('fences'),trees=all('trees'),lamps=all('lamps'),cars=all('cars');
export const draw=kit=>{for(const s of S)s.draw(kit)};
