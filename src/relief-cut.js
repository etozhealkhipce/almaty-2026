// What the near ground (relief-view.js) shares with the materials of the flat lawns (ground.js, city/view.js): where a sheet has to leave room for it.
import { FADE } from './relief.js';
export const CUT = 384, FIELD = 128;                                                   // cells of 25 cm in the two maps (96 m, 32 m)
const V = (...v) => ({ x: v[0], y: v[1], z: v[2] });
/** uniforms. tCut: 255 where the sheet is left out; tField: height, distance to the edge, bare earth, relief; uEye: the eye; uAhead: where it looks */
export const cutting = { tCut: { value: null }, tField: { value: null }, uEye: { value: V(1e6, 0, 1e6) }, uAhead: { value: V(0, 0) } };
/** In the material of the sheet. Farther than FADE both lie at one level and look alike, there the sheet stays. Nearer it goes only where all four corners of the pixel are cut:
 *  at a flat angle a pixel is wider than a cell, and at the rim of the near ground a part of it would be left with nothing */
export const CUTOUT = `
#define CUTAT(p) texelFetch(tCut,ivec2(mod(floor((p)*4.),${CUT}.)),0).r
{vec2 ca=dFdx(vG)*.5,cb=dFdy(vG)*.5;if(distance(vG,uEye.xz)<${FADE[1].toFixed(1)}&&min(min(CUTAT(vG+ca+cb),CUTAT(vG+ca-cb)),min(CUTAT(vG-ca+cb),CUTAT(vG-ca-cb)))>.5)discard;}
`;
