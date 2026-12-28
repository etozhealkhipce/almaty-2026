// Zone opera, street by street, house by house. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs that were only looked at. Every street has its own file, this one puts them together. Format: README.md here.
import * as AB from './opera-abylai.js';
export const houses=AB.houses,clear=AB.clear,ground=AB.ground,trees=AB.trees,lamps=AB.lamps,fences=AB.fences,boards=AB.boards,masts=AB.masts;
export const draw=kit=>{AB.draw(kit)};
