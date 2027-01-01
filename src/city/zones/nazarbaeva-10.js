// Nazarbayev Avenue, south of the museum to Kazhymukan; existing OSM footprints and kerbs.
import {five,modern,stalin} from './street-kit.js';
import {O} from './kit.js';

// The 2026 renovation report identifies these three slabs, but not their finished
// façades. Keep the same five floors, pitched profiles and existing entrances.
const slab=(wall,roof,sd,h)=>five('panel',{wall,roof,sd,h,shape:1,plinth:'#80786e',shops:0});
// Roofs and setbacks of the low west-side buildings are visible from above.
const office=(lv,h,wall,sd)=>modern({kind:4,lv,h,wall,sd,k:12,shape:0,roof:'#777872',shops:0,balconies:false});

export const houses=[
  [-109.7,3583.7,slab('#bcb3a6','#797a76',.58,17)], // 244, separate slab
  [-25,3644,slab('#c5bdb0','#777974',.72,16.9)], // 246A, long wing
  [19.9,3707,slab('#c0b7a8','#777974',.68,16.9)], // 246, joined return
  [17,3753,modern({kind:4,lv:7,h:23.2,wall:'#b9b2a5',sd:.46,shape:0,roof:'#858580',shops:0,balconies:false})], // 244A
  [-198,3601.4,office(4,13.7,'#b3b0a7',.38)], // 269A
  [-154.4,3640,office(3,10.5,'#aaa59a',.61)], // 273
  [-127.2,3639.2,O('#bfb4a2',{kind:5,h:7.4,roof:'#72736e',balconies:false})], // 273b
  // 275E: the clinic photo shows two ordinary floors under a dark attic roof,
  // not a third full-height floor. Preserve mapped entries; the porch's side is unconfirmed.
  [-62.7,3725.9,stalin({kind:8,lv:2,h:7.8,sd:.65,wall:'#e4d7b8',plinth:'#777872',roof:'#424b50',balconies:false,shops:0})],
  [-46.6,3808.3,O('#bfb6a5',{kind:5,h:7.4,roof:'#696b65',balconies:false})], // Panfilov 284
  [-20.6,3830,O('#c3b9ab',{kind:5,h:7.4,roof:'#898d88',balconies:false})], // low house before the junction
];
