// Zone circus: Baizakov street between Abai avenue and Bukhar Zhyrau (z 2030…3000), the first row.
// Outlines and storeys: OpenStreetMap (January 2027). Looks, only looked at: KartaView, Baizakov street, 2022-09-06.
// Seen: the six-storey white office 52В with vertical piers and a cantilevered canopy at its south end, the brown two-storey
// trade house 2Б with dark sign boards and a red peaked portal, the cream four-storey block 300/2 with piers and dark glass,
// long light and dark fences further south. 52Г next to the office is barely visible and is given the same white look.
// Left as the map has them: the houses hidden behind the trees. Not drawn: the Satpaev flyover over the street (part of
// Satpaev), the underpass under Abai with its stone walls and railings (the ground of the game is flat).
// Fences stop short of the footways and drives. Signs carry no words and no trade marks.
import {C} from './republic-parts.js';
import {modern,walls,streetObjects,fence,roadSign} from './street-kit.js';

const plain=(lv,h,wall,roof,o={})=>modern({lv,h,wall,roof,kind:3,shape:0,bare:true,balconies:false,shops:0,plinth:'#77736b',...o});
export const houses=[
 [-3180,2250,plain(6,21,'#d9d7cf','#6f7270')],
 [-3214,2314,plain(6,20,'#d9d7cf','#6f7270')],
 [-3105,2270,plain(2,13,'#8d6c5c','#5f5a57',{plinth:'#57504c'})],
 [-3085,2740,plain(4,14.5,'#ddd3bd','#77736e')]
];

// fences on the west side of the street, cut where footways and drives of the map cross them
const LIGHT=[[-3193,2526],[-3164,2600]],DARK_A=[[-3113.5,2919],[-3113,2938]],DARK_B=[[-3110,2955.5],[-3109,2986]];
export const fences=[fence(LIGHT,1,2.4),fence(DARK_A,0,1.8),fence(DARK_B,0,1.8)];

// walls as seen from the street, left end first, after a point inside the house
const WALL={
 office:[-3180,2250,-3188.55,2303.2,-3146.35,2199],
 tradeNorth:[-3105,2270,-3087.2,2223.1,-3123.05,2230.6],
 tradeWest:[-3105,2300,-3142.54,2291,-3136.3,2320.65],
 cream:[-3085,2740,-3093.15,2722.85,-3090.65,2749]
};
export function draw(kit){
 const{S,y,here,X,Z,rod}=kit,{wall}=walls(kit,WALL),at=(a,b)=>[a,b],place=streetObjects(kit,at);
 const WHITE=C('#e6e4dd'),GLASS=[.045,.075,.095],BOARD=[.045,.04,.045],RED=C('#b52b28'),STONE=C('#b9b5aa');
 let W=wall('office');
 if(W){const L=W.L;
  W.B(S.gl,L/2,1.9,.1,L-2,3,.14,GLASS);
  for(let u=1.2;u<L-.5;u+=3.1)W.B(S.trim,u,12.4,.32,.5,16.4,.64,WHITE);
  W.B(S.trim,L/2,4.1,.3,L+.4,.45,.6,STONE,true);
  W.B(S.trim,L/2,20.9,.34,L+.6,.55,.7,WHITE,true);
  // the cantilevered canopy at the south end, short of the trees and the road
  W.B(S.trim,11,4.6,2.2,22,1.1,4.4,WHITE,true);
 }
 W=wall('tradeNorth');
 if(W){const L=W.L;
  W.B(S.met,L*.5,9.2,.14,14,3,.18,BOARD);
  W.B(S.trim,L/2,12.7,.18,L+.3,.5,.4,C('#6d5348'),true);
  W.B(S.gl,L/2,1.8,.1,L-6,2.6,.14,GLASS);
 }
 W=wall('tradeWest');
 if(W){const L=W.L;
  W.B(S.met,L/2,8.6,.14,L*.6,2.6,.18,BOARD);
  W.B(S.gl,L/2,1.8,.1,L-3,2.6,.14,GLASS);
  W.B(S.met,L/2,3.5,.8,L-1,.22,1.6,C('#2d4f86'),true);
 }
 W=wall('cream');
 if(W){const L=W.L;
  for(let u=.5;u<L;u+=3.2)W.B(S.trim,u,7.6,.3,.55,13.4,.6,WHITE);
  W.B(S.trim,L/2,14.4,.32,L+.4,.5,.66,WHITE,true);
 }
 // the red peaked portal before the trade house, two slanting legs with white edges
 for(const[z,dz]of[[2257,5.5],[2268,-5.5]]){const x=-3142.2;if(!here(x,z))continue;const y0=y(x,z),p=(o,h,s=0)=>[x-X+s,y0+h,z-Z+o];
  rod(S.met,p(0,-.2),p(dz,11.5),.55,RED);rod(S.met,p(0,-.2,-.55),p(dz,11.5,-.55),.12,WHITE);(kit.T.posts??=[]).push({x:x-X,z:z-Z,r:.6,k:'post'});}
 // the parking sign seen on the west side
 roadSign(place(-3108,2898),{kind:'parking',g:-1});
}
