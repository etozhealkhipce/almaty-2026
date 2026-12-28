// hmr is off on purpose: several people edit at once, reload the page by hand
import fs from 'node:fs';import {createHash} from 'node:crypto';
// the tiles of the city keep their names when they are baked again: every request carries the print of the index, so that a browser never mixes two bakes
const bake=(()=>{try{return createHash('sha1').update(fs.readFileSync(new URL('./public/city/index.json',import.meta.url))).update(fs.readFileSync(new URL('./public/city/graph.bin',import.meta.url))).digest('hex').slice(0,10)}catch{return''}})();
// the same for the other files of public/ (src/print.js): one print for each folder or file
const files=Object.fromEntries(['cars','anim','people','places','props','world.json','surface.bin','mountains.bin','models'].map(n=>{const h=createHash('sha1'),walk=u=>{if(fs.statSync(u).isDirectory())for(const f of fs.readdirSync(u).sort())walk(new URL(f,u.href+'/'));else h.update(fs.readFileSync(u))};try{walk(new URL('./public/'+n,import.meta.url));return[n,h.digest('hex').slice(0,10)]}catch{return[n,'']}}));
export default { base:'./', define:{__CITY__:JSON.stringify(bake),__FILES__:JSON.stringify(files)}, cacheDir:'.vite', server:{port:5299,strictPort:true,hmr:false}, worker:{format:'es'}/* the tile worker fetches the zones when it needs them */, build:{target:'es2022',chunkSizeWarningLimit:3300} };
