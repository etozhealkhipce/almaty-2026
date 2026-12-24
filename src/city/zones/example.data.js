// One of every kind of correction, for copying. Not loaded by the game: no zone points here. The numbers belong to a real tile (-3,4) so that the file can be tried: see README.md.
import {B,P} from './kit.js';
export const houses=[[-1488,2145,P(4,'#d9c7a0',.45,{shape:1,roof:'#7a3f30',shops:2})],[-1450,2145,B(5)],[-1400,2200,{gone:true}]];
export const build=[{ring:[[-1300,2300],[-1280,2300],[-1280,2330],[-1300,2330]].flat(),kind:3,lv:5,h:17,k:0,wall:'#cbb79a',sd:.3}];
export const clear=[[[-1330,2290],[-1270,2290],[-1270,2340],[-1330,2340]]];
export const ground=[[2,[[-1330,2335],[-1270,2335],[-1270,2340],[-1330,2340]]]];
export const fences=[{kind:0,h:1.1,P:[[-1330,2342],[-1270,2342]]}];
export const lamps=[[-1310,2344,Math.PI/2,0]];
export const trees=[[-1320,2346,9,'elm'],[-1290,2346,14,1]];
export const noTrees=[[-1330,2290,-1270,2340]];
export const young=[[-1500,2100,-1400,2110]];
export const cars=[[-1275,2320,0,1]];
export const boards=[[-1262,2344,85,0,1]];
export const masts=[[-1256,2350,265,9]];
export const median=[{x0:-1250,x1:-1200,a:1.665,at:[[-1225,2360]]}];
export const wires=[{P:[-1330,2352,-1180,2352],w:9,trolley:true}];
/** a bench: S.trim painted and stone things, S.met metal, S.gl glass, S.bits, S.sign; box(S, middle x y z in the tile, direction of the length, length, height, depth, colour 0…1 linear, with a bottom) */
export function draw({S,box,rod,y,here,X,Z}){const x=-1300,z=2338;if(!here(x,z))return;const Y=y(x,z);box(S.trim,x-X,Y+.45,z-Z,1,0,1.8,.06,.45,[.3,.18,.09],true);for(const e of[-.7,.7])rod(S.met,[x+e-X,Y,z-Z],[x+e-X,Y+.43,z-Z],.03,[.1,.1,.1])}
