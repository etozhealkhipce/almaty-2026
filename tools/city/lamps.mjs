// node tools/city/lamps.mjs: do the heads of the street lamps hang over the road? Counts, over tiles of the whole city, the surface 2 m along the arm. A few seconds, no browser.
import fs from 'node:fs';import zlib from 'node:zlib';import {decodeTile} from './decode.mjs';import {raster,TILE,N,RES} from '../../src/city/sim.js';import {applySites} from '../../src/landmarks/sites.js';
const D=new URL('../../public/city/',import.meta.url),rd=f=>new Uint8Array(zlib.gunzipSync(fs.readFileSync(new URL(f,D)))),index=JSON.parse(fs.readFileSync(new URL('index.json',D)));
let n=0,to=0,away=0;const tiles=index.tiles.filter((_,i)=>i%9===0);
for(const[i,j]of tiles){const T=applySites(decodeTile(rd(`t/${i}_${j}.bin`)),i,j),L=T.lamps.filter(l=>l[3]);if(!L.length)continue;const a=raster(T),at=(x,z)=>x<0||z<0||x>=TILE||z>=TILE?-1:a[(z/RES|0)*N+(x/RES|0)];
 for(const l of L){const c=Math.cos(l[2])*2.04,s=Math.sin(l[2])*2.04;n++;if(at(l[0]+c,l[1]+s)===1)to++;if(at(l[0]-c,l[1]-s)===1)away++}}
console.log(`${n} street lamps in ${tiles.length} tiles: head over the road ${(to/n*100).toFixed(1)}% along the angle, ${(away/n*100).toFixed(1)}% against it`);
process.exit(to>away?0:1);
