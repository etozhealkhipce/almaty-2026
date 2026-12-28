// What the near ground (relief-view.js) shares with the materials of the flat lawns (ground.js, city/view.js): where a sheet has to leave room for it.
export const CUT = 384, FIELD = 128;                                                   // cells of 25 cm in the two maps (96 m, 32 m)
const V = (...v) => ({ x: v[0], y: v[1], z: v[2] });
/** uniforms. tCut: 255 where the sheet is left out; tField: height, distance to the edge, bare earth, relief; uEye: the eye; uAhead: where it looks */
export const cutting = { tCut: { value: null }, tField: { value: null }, uEye: { value: V(1e6, 0, 1e6) }, uAhead: { value: V(0, 0) } };
export const CUTOUT = `if(max(abs(vG.x-uEye.x),abs(vG.y-uEye.z))<${(CUT / 8 - 3).toFixed(1)}&&texelFetch(tCut,ivec2(mod(floor(vG*4.),${CUT}.)),0).r>.5)discard;`;
