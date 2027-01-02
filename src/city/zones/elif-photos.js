// Zone elif: single houses on the side streets, each seen on a Wikimedia Commons street picture of 2026 that was only looked at
// (issue #818). Outlines: OpenStreetMap. Colours and storeys are by eye from one viewpoint; where the picture disagrees with the
// storeys of the map, the picture wins. What no picture shows keeps the general look.
import {P,L,M,O,SHOP,HALL} from './kit.js';

export const houses=[
 // Egizbaev: the tall cream house with orange bands, dark shop fronts below
 [-5453,3123,M(12,'#d9ceb4',.1,{plinth:'#4a4642'})],
 // 20th line: the row of tall new houses of beige and brown along the western side
 [-5317,3914,M(9,'#c2a585',.3,{balconies:false})],[-5311,3949,M(9,'#b69a7c',.35,{balconies:false})],[-5359,3940,M(9,'#c2a585',.4,{balconies:false})],[-5307,3994,M(9,'#b69a7c',.45,{balconies:false})],
 // Baikadamov: the cream restaurant house with white mouldings; across the street a frame under construction
 [-4777,4940,{lv:3,kind:4,k:1,sd:.5,wall:'#e3d6b8',h:11.5,shape:0,roof:'#6d6258',shops:1,balconies:false}],
 [-4802,4992,{lv:8,h:26,kind:3,k:16,wall:'#9b978f',sd:.4,shape:0,balconies:false}],[-4834,4993,{lv:8,h:26,kind:3,k:16,wall:'#9b978f',sd:.6,shape:0,balconies:false}],
 // Radostovets: the five-storey panel house on the east, the four-storey one on the west
 [-4678,4466,L(5,'#b3aa98',.4)],[-4789,4476,P(4,'#c4a795',.6)],
 // Solodovnikov: the grey office house of two storeys and an attic at the corner
 [-4748,2835,SHOP(2,'#9aa09c',{h:7.5,shape:2,roof:'#6f7f74',balconies:false})],
 // Zhandosov at Aimanov: the trade house of light tiles
 [-4495,2991,SHOP(3,'#c9c3b6',{h:12.5,plinth:'#4a4642',balconies:false})],
 // Ivanov-Sokolsky: the new dark grey house, a blind wall to the street
 [-4171,4534,HALL(8.5,'#565b63',{lv:2,shops:0,balconies:false})],
 // Zhandarbekov: two five-storey panel houses, the stone house of three storeys with curved cornices
 [-4321,3453,L(5,'#bfa996',.3)],[-4302,3490,L(5,'#bfa996',.7)],[-4361,3450,O('#a8909a',{lv:3,h:11,shape:0})]];
