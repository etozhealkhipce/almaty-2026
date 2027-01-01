// Zone republic: Dostyk avenue, piece 6 of 12, from Beryozovaya street (z 2446) to Zhuldasbekov street (z 2692), 254 m, both sides to the first line of houses.
// Outlines, addresses, storeys and wall colours: OpenStreetMap. Looks: KartaView drives 7383977 (June 2023) and 5986601 (August 2022), only looked at; pages about Dostyk 132 (Zhk Pioner, 2003, four sections of 7-10 storeys on a two-storey base), Le Dome (132b) and Qazmin Aqtobe (132/1).
// Both sides stand behind a dense belt of old elms and oaks, so the ground floors are hidden on every drive; plain on purpose. The base look of this stretch is written in republic-dostyk.js, this file corrects it. Format: README.md here.
import {C,road,tools} from './republic-parts.js';
import {M} from './kit.js';
import {streetObjects,lightPoster} from './street-kit.js';
const AXIS=[[361.9,2401.9],[366.7,2452.8],[371.2,2480.3],[380.9,2520],[404.6,2605],[424.6,2678.1],[430.5,2701.2]];
export const{at,strip,box4}=road(AXIS);
const SLAB=(wall,sd,o={})=>({lv:9,kind:4,k:0,sd,wall,h:29.4,shape:0,...o});
export const houses=[
 // west: nine-storey slabs of the seventies, cream with ochre loggias, each with its own tone and wear
 [317,2517,SLAB('#c9bda0',.71)],
 [334.1,2552,SLAB('#c2b69a',.38,{h:28.6})],
 [349.3,2571,SLAB('#c5b99c',.57,{h:29.8})],
 [354.1,2633,SLAB('#cbc0a4',.86)],
 // the low pavilion with shops at the street between them
 [345.9,2547,{lv:1,kind:1,k:4,sd:.5,wall:'#bfb099',h:4.2,shape:0}],
 // east: the round two-storey hall Le Dome behind the trees; its low terrace is drawn as a new volume (the map has it as a second house that hides the hall)
 [408.5,2470.1,{gone:true}],
 [407.5,2469.8,{lv:2,kind:4,k:8,sd:.35,wall:'#ddd29d',h:7.4,shape:0,roof:'#c0bfbf',balconies:false}],
 // the dark blue-grey office of Qazmin Aqtobe, three storeys
 [439.1,2474.1,{lv:3,kind:4,k:11,sd:.3,wall:'#48525b',h:11.4,shape:0,roof:'#5a5b68'}],
 // Zhk Pioner: four sections of 7-10 storeys, peach-beige plaster with white cornices and turquoise glazing, on a two-storey commercial base that projects forward
 [460.7,2507,{lv:2,kind:1,k:11,sd:.5,wall:'#b6a58d',h:7.2,shape:0,roof:'#76726e'}],
 [480,2459.5,M(7,'#d8c1a6',.55,{h:24})],
 [470,2497.5,M(8,'#dcc6aa',.55,{h:26.3})],
 [446,2529,M(9,'#e0cbad',.55,{h:29.4})],
 [437.6,2567,M(10,'#dcc5a8',.55,{h:32.5})],
 // 140: four storeys of blue-grey glass over a pale stone foot
 [448.4,2633,{lv:4,kind:1,k:5,sd:.4,wall:'#557d99',h:16.2,shape:0}]
];
/** the low summer terrace round Le Dome, pale yellow under a grey tin roof */
export const build=[{ring:[392.3,2477.8,396.1,2459.1,401.7,2455.3,409.2,2454.8,414.9,2457.9,418.6,2463.8,418.8,2470.8,416,2476.9,413.8,2488.1,405.5,2486.6,406.9,2480.5],kind:4,lv:1,k:8,sd:.4,wall:'#ccc5a0',h:3.4,shape:0,roof:'#c0bfbf',balconies:false}];
// the lit posters on the west pavement, between the trees: the black portrait light boxes of the drives
const POSTERS=[[2568,-14.1,'#343a4c'],[2646,-14.1,'#2e4d78']];
export const clear=POSTERS.map(([z,o])=>[at(z-1.3,o-1.1),at(z-1.3,o+1.1),at(z+1.3,o+1.1),at(z+1.3,o-1.1)].map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)]));
export function draw(kit){
 const {S}=kit,{wall}=tools(kit);
 // turquoise glazing columns on the street walls of the two Pioner sections that face the avenue, as on the drive
 const TEAL=[.04,.35,.33];
 for(const[hx,hz,segs]of[[446,2529,[[435,2527,431,2544],[439,2520,435,2527]]],[437.6,2567.9,[[431,2544,425,2567],[425,2567,431,2589]]]]){
  for(const[ax,az,bx,bz]of segs){const W=wall(hx,hz,ax,az,bx,bz);if(!W)continue;const n=Math.max(1,Math.round(W.L/6.2)),d=W.L/n;
   for(let i=0;i<n;i++){const u=(i+.5)*d;W.G(u-1.35,u+1.35,4.4,23.4,TEAL,.14);for(let h=7;h<24;h+=4)W.B(S.met,u,h,.16,2.7,.12,.05,[.14,.4,.37])}}
 }
 // the lit posters on the west pavement
 const place=streetObjects(kit,(z,o)=>at(z,o),[.24,.97]);
 for(const[z,o,c]of POSTERS)lightPoster(place(z,o),{color:C(c)});
}
