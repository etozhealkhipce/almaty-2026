/* global __FILES__ */
// Files of public/ keep their names when they are made again, and a browser may keep them for a week: with the print of what is inside
// in the address (vite.config.js) new code never gets an old file. Every fetch of a .bin or a picture outside city/ and tex/ goes through here.
const P=typeof __FILES__==='object'?__FILES__:{};
/** './cars/cars.bin' → './cars/cars.bin?v=…'; nothing is added in node or for a folder that has no print */
export const print=u=>{const m=/^\.\/([^/?]+)/.exec(u),v=m&&P[m[1]];return v&&!u.includes('?')?u+'?v='+v:u};
