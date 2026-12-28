// Zone opera, street by street, house by house. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs that were only looked at. Every street has its own file, this one puts them together. Format: README.md here.
import * as AB from './opera-abylai.js';import * as KA from './opera-kabanbai.js';import * as KE from './opera-kabanbai-east.js';import * as KD from './opera-kabanbai-dostyk.js';import * as RN from './opera-renewed.js';import * as KW from './opera-kabanbai-west.js';import * as SH from './opera-shevchenko.js';import * as KN from './opera-kunaev.js';import * as AI from './opera-abai.js';
const STREETS=[AB,KA,KE,KD,RN,KW,SH,KN,AI],all=k=>STREETS.flatMap(s=>s[k]||[]);
export const houses=all('houses'),build=all('build'),clear=all('clear'),ground=all('ground'),trees=all('trees'),lamps=all('lamps'),fences=all('fences'),boards=all('boards'),masts=all('masts');
export const draw=kit=>{for(const s of STREETS)s.draw(kit)};
