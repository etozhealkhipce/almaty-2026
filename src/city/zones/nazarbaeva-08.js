// Nazarbayev 08: Gandhi to Snegina, both frontages. Footprints, drives and walks: OSM (2026).
// Alprof (undated): Zheruyik; Informburo (2017): 226; Korter (undated): Samal-2 67;
// Tengrinews (Oct 2026): 235 and 237; Time.kz (Nov 2026): alley between 229 and 235.
import {archWindow,bench,bin,five,modern,stalin,streetLamp,towerFront,walls} from './street-kit.js';
import {tone} from './opera-kit.js';
import {C} from './republic-parts.js';

const podium={kind:4,lv:3,h:9,k:12,sd:.48,wall:'#c0a57b',roof:'#777570',shape:0,balconies:false,
 blind:e=>e.N[0]>.9&&e.L<23};
const mall=(h,wall)=>({kind:4,lv:3,h,k:12,sd:.67,wall,roof:'#646768',shape:0,balconies:false});
const zheruyik=(lv,h,wall,sd)=>modern({lv,h,wall,sd,shape:0,roof:'#777570',plinth:'#716456',shops:0});

export const houses=[
 [-333,2886,podium],
 [-328,2914,zheruyik(15,45,'#c7b294',.38)], // 223 block 4b
 [-326,2948,zheruyik(13,39,'#c9b698',.55)], // 223 block 3b
 [-237,2857,mall(10,'#767e82')], // 226: avenue-side strip; the adjoining shell and entrance belong to piece 07
 [-246,2893,mall(10,'#747b7c')], // attached south wing
 [-250,2979,{kind:1,lv:4,h:13.7,k:12,sd:.46,wall:'#dbdbdb',roof:'#b0b0b0',shape:0,balconies:false}], // 69A: mapped palette, no added fronts
 [-313,3030,five('panel',{wall:'#d8b98a',plinth:'#877967',roof:'#7a7a7a',shape:1,h:16.9,sd:.73})], // 229: keep the mapped fronts
 [-240,3064,modern({kind:3,lv:6,h:20,k:12,wall:'#bec1c2',roof:'#777c7d',sd:.58,shops:0,balconies:false,shape:0,plinth:'#886b55'})], // Samal-2 67
 [-325,3125,five('plaster',{wall:'#9f9686',plinth:'#70675b',roof:'#405779',shape:1,h:16.9,sd:.32,blind:e=>e.N[0]>.9})], // 235
 [-296,3153,stalin({lv:3,h:10.5,wall:'#c79b42',plinth:'#696156',roof:'#616369',sd:.48})], // 237
];

const box=(x,z,r)=>[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]];
// dry() sends these baked points to the wrong edge of the ditch. Keep this cut off the nearby drive and fence.
export const clear=[box(-271.51,3013.39,.65),box(-288.32,3004.33,.55)];
export const lamps=[streetLamp([-263.8,3013.7],3.03)];

// A seating bay off the existing park approach; do not pave over the ditch or the driveway to 229.
export const inlay=[[2,[[-292.7,3061.6],[-283.4,3061.35],[-283.1,3064.15],[-292.2,3064.6]]]];
export const things=[bench([-291.45,3063.12],94),bin([-289.85,3061.95],25)];

const P235=[[-296.2,3129.25],[-297.7,3114.45]];
const fronts={
 podium:[-333,2886,-322.2,2895.05,-324.05,2874],
 triumph:[-240,3064,-251.75,3028.1,-241.45,3107.15],
 gable:[-325,3125,...P235[0],...P235[1]],
};
const stone=C('#cbb898'),glass=C('#40565a'),silver=C('#a6abad'),blue=C('#426379'),chalk=C('#d8d1bd');

export function draw(kit){
 const {S,here}=kit;
 if(!here(-333,2886)&&!here(-325,3125))return;
 const {wall}=walls(kit,fronts);
 const podiumWall=wall('podium');
 if(podiumWall){const W=podiumWall,step=W.L/4;
  for(let i=0;i<4;i++)archWindow(kit,W,(i+.5)*step,.65,6,step*.41,{stone,glass,band:.2,bars:3,sill:false});
  W.B(S.trim,W.L/2,8.75,.12,W.L,.28,.28,stone);
 }
 const triumphWall=wall('triumph');
 if(triumphWall){const W=triumphWall;
  towerFront(kit,W,{lv:6,h:20,glass:blue,band:silver,tone:silver,
   bays:[.09,.29,.50,.70,.90].map(t=>[t*W.L,2.4]),balconies:[.19,.40,.60,.80].map(t=>[t*W.L,3.8])});
 }
 // The avenue end alone was repainted; the long walls still show the old plaster.
 const gable=wall('gable');
 if(gable){const W=gable;
  tone(kit,...P235,C('#bc903b'));
  W.B(S.trim,W.L/2,10.4,.035,W.L,.13,.09,chalk);
  for(const u of[.31,W.L-.31])for(let f=0;f<10;f++){
   const w=f%2?.46:.62;
   W.B(S.trim,u,.98+f*1.6,.035,w,.19,.09,chalk);
  }
 }
}
