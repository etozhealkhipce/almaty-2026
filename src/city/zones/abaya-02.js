// Abai avenue from Valikhanov to Nazarbaev, 423 m. KartaView 6312985, 6315961, 6315993 (2022),
// Esri World Imagery and the 27 November 2011 entrance photos at almaty-metro.narod.ru/abay.html.
import {r2} from './republic-parts.js';
import {door,five,stalin,metroStair} from './street-kit.js';

const L=Math.hypot(421,39),U=[-421/L,39/L],N=[-U[1],U[0]];
const at=(a,b)=>r2([27+U[0]*a+N[0]*b,1776+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];

export const houses=[
 // The two adjoining five-storey blocks step towards Abai at the join; different roofs in the aerial view.
 [...at(41,63),five('brick',{sd:.28,h:16.9,wall:'#b5a28c',plinth:'#71685c',shape:1,roof:'#a4a49a'})],
 [...at(94,59),five('brick',{sd:.72,h:16.9,wall:'#b7ab96',plinth:'#766b60',shape:1,roof:'#985b4e'})],
 // The 1958 building behind the metro shelters has a darker base and a row of shops under its balconies.
 [...at(210,59),stalin({sd:.57,h:14,wall:'#b3a28b',plinth:'#796d62',roof:'#929890'})],
 [...at(352,59),stalin({sd:.68,h:14,wall:'#c3b397',plinth:'#817568',roof:'#5c829a'})],
 // The map's three raised boxes are the metro covers, replaced below on the same outlines.
 ...[[186.8,36.1],[216.5,36.5],[174.4,-24.7]].map(p=>[...at(...p),{gone:true,pass:true}])
];

const stairs=[
 metroStair(at(186.8,36.1),U.map(v=>-v),17.3,6.1),
 metroStair(at(216.5,36.5),U,17.3,6.1),
 metroStair(at(174.4,-24.7),N,17.3,6.1,{high:3.85})
];
// Abai 23 has a cafe at the Kunaev end. Keep the existing mapped doors on 21 and 27.
export const fronts=[door(at(116.8,52.4),3)];

// Keep the through pavements, the main aryk and the junction kerbs. Fill only the approaches.
export const inlay=[
 [2,strip(115.5,118.1,47.5,52.7)],
 [2,strip(175.5,228.2,32.1,39.9)],
 [2,strip(170.5,178.3,-34.2,-11.2)],
 [2,strip(218.8,224.4,-12,-8.7)],
 ...stairs.map(s=>[null,s.pit,null,true])
];
export const shut=stairs.map(s=>s.pit);
export const clear=[...stairs.map(s=>s.apron),
 // The hedge is added separately by republic-abai; remove the coincident baked tree.
 [[-41.7,1785.9],[-40.95,1785.9],[-40.95,1786.55],[-41.7,1786.55]],
 // Match the trunk after ditch clearance has pushed it onto the kerb.
 [[-365.03,1786.14],[-364.53,1786.14],[-364.53,1786.64],[-365.03,1786.64]]
];
// Keep the mature oak on the grass between the ditch and the north footway.
export const trees=[[-364.78,1784.4,13.8,'oak']];
export const fences=stairs.map(s=>s.rim);

// The westbound shelter is already in the tile. The eastbound glass shelter is visible in 6315961.
export const things=[[...at(221.6,-10.7),354.7,'stop']];

export function draw(kit){for(const s of stairs)s.draw(kit)}
