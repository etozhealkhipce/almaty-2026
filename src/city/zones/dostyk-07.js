// Dostyk 07, Zholdasbekova to Armyanskaya. Street views: KartaView 5986601, 529065, 7383977.
import {at,strip} from './republic-dostyk.js';
import {C} from './republic-parts.js';
import {childrenBoard,five,loggiaStack,modern,streetObjects,walls} from './street-kit.js';

// Follow the existing road and service mouths. Inlay replaces the soft ground under
// the entrance court instead of stacking a second pavement on top of it.
const court=[[2708,-27],[2738,-31.9],[2820,-32],[2842,-30],[2846,-24]];
export const inlay=[
 [2,[...court.map(([z,o])=>at(z,o)),at(2846,-9.6),at(2708,-9.6)],null,true],
 [2,strip(2862,2944,14.4,25)]
];

const middle=modern({lv:20,h:64.1,wall:'#b8a897',sd:.55,shops:0});
const upper=modern({lv:22,h:70.4,wall:'#b8a897',sd:.55,shops:0,balconies:false});
const crown={lv:23,h:73.5,kind:4,k:15,wall:'#a39d92',sd:.35,shape:0,pass:true};
export const houses=[
 // The two street-facing towers have one outline per shoulder, middle, high core and crown.
 [471,2716.5,middle],[476.5,2764,middle],
 [482.8,2712.3,upper],[488,2759.1,upper],
 [482.9,2712.3,crown],[488,2759.1,crown],
 [452,2937,five('panel',{wall:'#b0a698',plinth:'#77726b',h:17,shape:0,shops:2,balconies:false})]
];

const axis0=at(2890,0),axis1=at(2926,0),dx=axis1[0]-axis0[0],dz=axis1[1]-axis0[1],length=Math.hypot(dx,dz);
const front=[452,2937],loggiaColor=C('#a49a8b'); // Wall anchors use the decoded outline, not the kerb.
export function draw(kit){
 const {wall}=walls(kit,{
  north:[...front,467.18,2956.34,445.8,2882.45],
  south:[...front,472.28,2975.46,467.18,2956.34]
 });
 // Four rows of enclosed balconies above the shops; the recesses between the
 // groups still show the original windows. These are parts of the tiled facade.
 for(const [key,spans] of [['north',[[5,7.1],[15.4,7.8],[26,7.4],[36.1,7.5],[46.9,7.9],[57.5,7.6],[68.5,9.3]]],
                           ['south',[[5.9,8.7],[15,6.3]]]]){
  const W=wall(key);if(!W)continue;
  for(const [u,w] of spans)loggiaStack(kit,W,u,w,{h0:3.75,fh:3.12,depth:.91,rail:.85,cell:1.55,color:loggiaColor,seed:key==='north'?91:92});
 }
 const place=streetObjects(kit,at,[dx/length,dz/length]);
 for(const z of [2752,2890])childrenBoard(place(z,-9.9),{limit:40,foot:1.52});
 for(const z of [2788,2926])childrenBoard(place(z,-9.9),{foot:1.6});
}
