// Zone elif: single houses on the side streets, each seen on a Wikimedia Commons street picture of 2026 that was only looked at
// (issue #818). Outlines: OpenStreetMap. Colours and storeys are by eye from one viewpoint; where the picture disagrees with the
// storeys of the map, the picture wins. What no picture shows keeps the general look.
import {P,L,M,O,SHOP} from './kit.js';

export const houses=[
 // Egizbaev: the tall cream house with orange bands, dark shop fronts below
 [-5453,3123,M(12,'#d9ceb4',.6,{shops:2})],
 // 20th line: the row of tall new houses of beige and brown along the western side
 [-5317,3914,M(9,'#c2a585',.3)],[-5311,3949,M(9,'#b69a7c',.5)],[-5359,3940,M(9,'#c2a585',.7)],[-5307,3994,M(9,'#b69a7c',.2)],
 // Baikadamov: the cream restaurant house with white mouldings; across the street a frame under construction
 [-4777,4940,{lv:3,kind:4,k:12,sd:.5,wall:'#e3d6b8',h:11.5,shape:0,roof:'#6d6258',shops:1,balconies:false}],
 [-4802,4992,L(5,'#9b978f',.4,{balconies:false})],[-4834,4993,L(5,'#9b978f',.6,{balconies:false})],
 // Radostovets: the five-storey panel house on the east, the four-storey one on the west
 [-4678,4466,L(5,'#b3aa98',.4)],[-4789,4476,P(4,'#c4a795',.6)],
 // Solodovnikov: the grey three-storey office house with a porch at the corner
 [-4748,2835,SHOP(3,'#9aa09c',{h:10,balconies:false})],
 // Zhandosov at Aimanov: the trade house of light tiles
 [-4495,2991,SHOP(3,'#c9c3b6',{h:12.5,balconies:false})],
 // Ivanov-Sokolsky: the new dark grey house with white posts
 [-4171,4534,SHOP(2,'#565b63',{h:8.5,balconies:false})],
 // Zhandarbekov: two five-storey panel houses, the stone house of three storeys with curved cornices
 [-4321,3453,L(5,'#b7ad9a',.3)],[-4302,3490,L(5,'#b7ad9a',.7)],[-4361,3450,O('#c9bda3',{lv:3,h:11})]];
