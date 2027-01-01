// Dostyk, Armenian Street to Kazhymukan, 446 m. KartaView 5986601 (Aug 2022), 529065 (Aug 2017) and Esri imagery, reference only.
// Keep the mapped avenue, interchange, stop and pavement. Behind the trees, 95B, 99V and the eastern school wings have no confirmed street elevations.
import {P} from './kit.js';
import {C} from './republic-parts.js';
import {fuelCanopy, priceStele, streetObjects} from './street-kit.js';

// The raised building part was the roof, not a closed service building.
export const houses=[
 [537.3,3233.5,P(4,'#c6ba9f',.38,{h:13.6})], // 99B; only the lower frontage shows between the trees
 [596.8,3452.3,{gone:true,pass:true}],
];

// Only the station court, behind the public walk. Join the paved approaches in the map without adding a surface over the carriageway.
export const wide=[[[582,3435],[605,3431],[617,3439],[621,3454],[610,3460],[586,3464],[580,3452]]];
export const clear=wide;

const roof=[596.8,3449.8],stele=[625.1,3449.2];
const U=[30.4/Math.hypot(30.4,8.1),-8.1/Math.hypot(30.4,8.1)];
const pumps=[-6.2,0,6.2];
export function draw(kit){
 const fill=streetObjects(kit,()=>roof,U)(0,0);
 const edge=C('#a6a8a7');
 fuelCanopy(fill,{l:30.8,w:22.8,h:4.7,deep:.66,edge,line:edge,
  posts:[[-11.7,0],[-3.1,0],[3.1,0],[11.7,0]],pumps});
 // The shared canopy registers its columns. Keep wheels out of the three pump bodies too.
 for(const u of pumps)fill?.post(u,0,.62);
 const p=streetObjects(kit,()=>stele,[.269,.963])(0,0);
 priceStele(p,{h:7,w:1.55,rows:4,color:C('#395476')});
}
