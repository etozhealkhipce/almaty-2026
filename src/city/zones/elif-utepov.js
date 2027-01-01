// Utepova Street between Rozybakiyeva and Serkebaeva, what can be seen from the street.
// Sources: KartaView sequence 7552105, frames 113-137 (July 2023, driving east), and OpenStreetMap.
// The houses are hidden by trees on every frame, so none of them is modelled here.
import {roadSign} from './street-kit.js';
import {axisOf,dress} from './elif-serkebaev.js';

// [s, x, z]: s = metres west of the east end (Zharokova side)
const AX=[[0,-4014,4387],[132.8,-4146,4401],[239.9,-4252,4386],[330.2,-4342,4393],[528.9,-4540,4410],[733.8,-4744,4429],[931.1,-4941,4441]];
export const{leg,A}=axisOf(AX);
const EAST=84.8;
/** parked car at [s,d] nose east, the way the south side drives; slant = metres the kerb shifts north per metre east */
const NOSE=(s,d,slant)=>{const a=A(s,d),b=A(s-1,d+slant),L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[...a,+((b[0]-a[0])/L).toFixed(3),+((b[1]-a[1])/L).toFixed(3)]};

export const houses=[],clear=[];
/** compass direction a shelter front looks to: south, at the road from the north side */
const SOUTH=174.8;
/** the shelter on the north side that the map does not have (frame 117) and the urn by the southern stop (frame 115);
 *  the southern shelter itself is in the map and the common rule draws it */
export const things=[[...A(805,6.5),SOUTH,'stop'],[...A(853,-20),EAST,'bin']];
/** cars standing at the south kerb by the stop (frame 115). Those further east (frames 123, 125) stood in the right lane:
 *  the traffic here drives that lane and does not go round parked cars, so they are left out */
export const cars=[[828,-12.7],[820,-10.4],[812,-8.6]].map(([s,d])=>NOSE(s,d,.26));
/** the wires across the road with a lamp hung in the middle (frames 115-132) */
export const wires=[{w:8.2,P:[545,640,733.8,768].flatMap(s=>A(s,0))},{w:10,P:[800,845,875].flatMap((s,i)=>A(s,[-3.5,-9,-9.5][i]))}];
export function draw(kit){const{place}=dress(kit,{W:{},FACE:{},UNDER:new Set(),leg,A});
 roadSign(place(855.5,-18.8),{kind:'stop',g:1});}
