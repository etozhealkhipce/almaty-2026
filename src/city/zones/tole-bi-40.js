// Tole bi, west to Alatau. a: metres along the chord, b: north of it.
// OSM outlines; Esri World Imagery 2026-03-20 for roofs, paths, screens and parking.
// Series colours from the project views on kn.kz (Alma City, Alatau Plus), not street photos.
import {modern,fence,streetLamp} from './street-kit.js';
import {r2} from './republic-parts.js';
const L=Math.hypot(327,89),u=-327/L,v=89/L;
const at=(a,b)=>r2([-13629+a*u-b*v,3929+a*v+b*u]);
const points=P=>P.map(p=>at(...p)),box=(a,c,b,d)=>points([[a,b],[c,b],[c,d],[a,d]]);

// Keep the low links separate from the apartment slabs. The two southern blocks
// by the avenue have nine storeys in the project (alatau-plus.kz), five on the map.
const block=(a,b,lv,wall,sd,doors,light=false)=>[...at(a,b),modern({lv,wall,sd,shops:0,
 shape:0,roof:light?'#555b60':'#636461',plinth:light?'#605e5c':'#915c4c',
 balconies:!light&&lv>3,kind:lv>3?3:4,entrances:points(doors)})];
export const houses=[
 // Zhunisov 4/1–4/4
 block(7,74,2,'#b59a86',.32,[[6,65.7]]),
 block(36,78,10,'#dcab94',.33,[[36,71]]),
 block(74,77,10,'#d7b8a2',.47,[[73,71.5]]),
 block(98,76,2,'#bb8d7b',.17,[[98,67]]),
 block(123,77,10,'#d4a08c',.41,[[122,72]]),
 block(161,79,10,'#d9b59f',.36,[[160,72.6]]),
 // Zhunisov 14/8, 14/15 and 14/16; the last entrance is on the court side.
 block(22,-42,10,'#d8aa91',.57,[[21,-33.1]]),
 block(55,-34,3,'#c7aa98',.23,[[56,-23.2]]),
 block(84,-44,10,'#d3a38e',.38,[[85,-36]]),
 block(120,-51,10,'#dabba4',.51,[[120,-57]]),
 block(122,-33,2,'#b48e7b',.3,[[123,-25]]),
 // The two corners at Alatau
 block(216,78,2,'#a8a39b',.6,[[216,70]],true),
 block(258,77,10,'#aaa7a2',.8,[[239,69.8],[275,69.2]],true),
 block(300,75,2,'#b3b0a7',.65,[[300,68.6]],true),
 block(219,-36,9,'#c8c6bf',.72,[[202,-26.2],[235,-30.7],[180,-56],[211,-94.5]],true),
 block(276,-45,9,'#b2b1ad',.86,[[283,-47],[278,-82]],true)
];

// Replace the four continuous rows of mature trees with open verges. Leave the
// avenue and the street north of the building line to the map.
export const clear=[box(0,183,-34,70),box(183,255,-26,54),box(255,326,-23,48),box(208,308,63,69)];
const north=Math.atan2(u,-v);
export const lamps=[
 ...[[16,10.8],[47,11.3],[81,11.6],[116,12],[150,12.2],[203,11.8],[233,12],[276,12.2],[309,9.7],
 [28,39.7],[59,40.4],[94,41],[131,41.5],[166,42],[214,42]].map(p=>streetLamp(at(...p),north+Math.PI)),
 ...[[23,-13.1],[56,-12.7],[89,-12.2],[120,-11.8],[154,-11.4],[200,-10.8],[231,-2],[269,-3.6],[301,-6],
 [17,25.9],[51,26.4],[87,27],[119,27.5],[151,27.9],[185,28.2],[216,28.5]].map(p=>streetLamp(at(...p),north))
];
export const trees=[[14,62,3.8],[29,62.6,4.6],[44,63,3.2],[69,62,4.1],[81,62,3.5],[129,63,4.6],[143,62,3.4],[174,63,4.2],
 [36,-24,3.4],[41,-25,4.3],[70,-26,3.9],[91,-28,3.1],[246,-23,4.5],[223,-18,3.7]].map(([a,b,h])=>[...at(a,b),h,'elm']);

// The four crossings at a=104..107, their kerbs and the side roads are baked.
// Keep the two stopping platforms on the centre strip, behind the through lanes.
export const inlay=[
 [0,points([[0,15],[101,16.3],[101,23],[0,21.5]]),[158,146,111,255]],
 [0,points([[110,16.4],[185,17.4],[223,16.3],[226,24.8],[110,23.1]]),[158,146,111,255]],
 [2,box(71,92,21,30),null,true],[2,box(173,197,9,18),null,true],
 [2,points([[149,13],[152,13],[148,26],[145,26]])],
 [2,box(1,181,64,73)],[2,box(184,197,51,70)],[2,box(208,307,64,71)],
 ...[6,36,73,98,122,160].map(a=>[2,box(a-1.6,a+1.6,53,65),null,true]),
 [2,points([[2,-15],[39,-15],[40,-39],[3,-33]])],[2,box(41,67,-27,-14)],
 [2,box(68,103,-39,-14)],[2,box(104,141,-31,-14)],
 [2,box(141,166,-52,-12),null,true],[2,box(113,131,-64,-54)],
 [2,points([[181,-13],[211,-13],[252,-24],[252,-35],[185,-26]])],
 [2,points([[175,-56],[181,-57],[182,-54],[175,-53]])],[2,box(207,215,-96,-91)],
 [2,points([[275,-88],[288,-89],[294,-30],[283,-31]])],
 [2,box(287,324,-24,-8),null,true],
 [0,points([[260,19],[322,14],[322,49],[247,49],[255,32]]),[156,138,109,255]],
 [2,points([[295,15],[319,13],[320,23],[296,25]])]
];
export const things=[...[77,81.4,85.8].map(a=>[...at(a,24),345,'stop']),
 ...[182,186.4,190.8].map(a=>[...at(a,15),165,'stop'])];
export const fences=[...[ [10,33],[39,70],[76,86],[110,119],[125,157],[163,181] ].map(([a,c])=>fence(points([[a,56],[c,56.6]]),4,1.9)),
 ...[[4,18],[24,38],[43,53],[60,68],[75,82],[89,101],[111,120],[134,140]].map(([a,c])=>fence(points([[a,-20.8],[c,-20.8]]),4,1.8))];
// Perpendicular bays, not the rows of moving traffic on the service roads.
const bay=(a,b,t)=>[...at(a,b),Math.cos(t),Math.sin(t),.13];
export const cars=[bay(145,-34,.1),bay(145,-38,.09),bay(145,-45,3.24),bay(156,-35,.13),bay(155,-41,3.26),
 bay(294,-12,1.26),bay(298,-12,1.31),bay(305,-12,4.44),bay(316,-12,1.29),bay(320,-12,4.47),
 bay(300,20,1.24),bay(304,20,4.46),bay(315,18,1.25)];
