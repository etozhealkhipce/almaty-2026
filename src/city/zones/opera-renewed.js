// Zone opera: three houses at the corner of Zhambyl, Panfilov and Nazarbayev after the renewal of their fronts, the first of the programme. Outlines and addresses come from OpenStreetMap, looks from the pictures "before and after"
// of the city's press office (zakon.kz, 21 April 2026), one pair for each address, that were only looked at. The streets round them are not described yet. Format: README.md here.
import {DARK,walls,shops,renewed} from './opera-kit.js';
/** pale travertine with pediments over the windows; the roof is seen only as a dark edge */
const STONE=(lv,h)=>({lv,kind:3,k:1,sd:.5,wall:'#d8d2be',h,shape:1,roof:'#6a625c'});
export const houses=[
 // Panfilov 126, Zhambyl 48, Nazarbayev 149: the last has three storeys over a high foot, the map says four
 [-545,1210,STONE(4,14)],[-505,1204,STONE(4,14)],[-473,1231,STONE(3,12.6)]];
/** a point in the house, then the wall from left to right as seen from the street */
const WALL={panfilov:[-545,1210,-574.9,1212.1,-573.1,1231.5],zhambylW:[-545,1210,-526.6,1199.8,-563.3,1203],zhambylE:[-505,1204,-482.1,1195.9,-522.3,1199.4],gate:[-505,1204,-520.9,1199.3,-527.9,1199.9],nazarbayev:[-473,1231,-464.4,1256,-469,1201.8],end:[-473,1231,-477.7,1257.2,-464.4,1256]};
const GREY=[.25,.245,.235],TRIM=[.64,.6,.49],OCHRE=[.5,.29,.07];
const fronts=[['panfilov',14,.7,GREY,4.05,TRIM,3.7,4.7],['zhambylW',14,.7,GREY,4.05,TRIM,3,4.7],['zhambylE',14,.7,GREY,4.05,TRIM,3,4.7],['nazarbayev',12.6,1,GREY,4.65,TRIM,3.1,5.3],['end',12.6,1,GREY,4.65,TRIM,4.1,5.3]];
const strips=[['zhambylW',6,9.6,3.5,1.1,DARK],['zhambylE',31,37,3.5,0,DARK,DARK]];
export function draw(kit){const{S,rod}=kit,{wall}=walls(kit,WALL);renewed(kit,wall,fronts);shops(kit,wall,strips);
 // the gateway between the two houses on Zhambyl, two storeys high, ochre inside
 {const W=wall('gate');if(W){W.B(S.trim,W.L/2,2.9,.14,5,6.6,.28,TRIM);W.B(S.trim,W.L/2,2.75,.2,4.5,6.2,.2,OCHRE);W.B(S.trim,W.L/2,2.1,.24,2.9,4.9,.16,[.14,.11,.075])}}
 // balconies with dark railings on the two upper floors of the end wall to the south
 {const W=wall('end'),u=5.13;if(W)for(const h of[4.8,8.67]){W.B(S.trim,u,h,.55,3.4,.2,1.1,TRIM);for(const y of[1,.6,.2])rod(S.met,W.at(u-1.65,h+y,1.05),W.at(u+1.65,h+y,1.05),.03,DARK);for(let i=0;i<=8;i++)rod(S.met,W.at(u-1.65+i*.4125,h+.1,1.05),W.at(u-1.65+i*.4125,h+1,1.05),.025,DARK);for(const g of[-1.65,1.65])rod(S.met,W.at(u+g,h+1,.05),W.at(u+g,h+1,1.05),.03,DARK)}}}
