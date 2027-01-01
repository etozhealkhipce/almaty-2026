// Zone republic: Nazarbaev avenue, piece 5 of 18, from Kurmangazy street (z 1889) to Satpaev street (z 2222), 335 m, both sides to the first line of houses and their yard drives.
// Outlines, addresses and storeys: OpenStreetMap (2026). Looks, only looked at: KartaView drive 6315993 (7 November 2022; it crosses the avenue at Abai and at Satpaev, frames at the Satpaev corner show 220),
// 2GIS building cards (2026: 193 is a seven-storey brick block with six entrances and a one-storey row of shops built onto its street side; 220/3 is a six-storey brick house of 1975 with twelve entrances),
// city press on the 2026 facade renewal (Tengrinews 30 May 2026, Informburo 27 August 2026, 365info October 2026: 174a, 176 and 220 are on the renewal list; 174a and 176 were still covered at the end of August, 220 under repair;
// no dated photograph of the finished walls was found, so the walls keep the colours of the map and the finishes of the 1970s-80s).
// No ground photograph of 174a, 174b, 176 or 193 was found; their walls, windows, balconies and shop doors follow the series and the shop list of OpenStreetMap, the signs are general words.
// The ornate fence and the curved corner of 220, its shop row and the wooden cafe belong to republic-satpaev.js and are not repeated here.
// Format: README.md here, tools: street-kit.js, republic-parts.js.
import {door,bench,bin,streetLamp} from './street-kit.js';

const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];

// ---------------------------------------------------------------- houses
export const houses=[
 // 174a: four storeys of yellow plaster under a grey hipped roof, a small entry on the courtyard side and four shops of the ground floor on the narrow end towards the avenue
 [-349,1910,{lv:4,kind:3,k:1,sd:.43,wall:'#d2c183',h:14,shape:1,roof:'#989a9c',plinth:'#9a9384'}],
 // 174b: three storeys of pale plaster with a grey hipped roof, clinics, a computer club and a hostel inside
 [-345,1957,{lv:3,kind:1,k:0,sd:.41,wall:'#d5cab8',h:11,shape:1,roof:'#8b8d90',plinth:'#8d8476',balconies:false}],
 // 176: five storeys of pale plaster under a grey hipped roof, three entrances and a showroom in the first floor
 [-336,2029,{lv:5,kind:3,k:0,sd:.52,wall:'#dbd0b3',h:16.9,shape:1,roof:'#6b6b6b',plinth:'#8b8172'}],
 // 193: a seven-storey brick block of the seventies, six entrances, plain rows of windows and balconies
 [-404,2103,{lv:7,kind:3,k:0,sd:.31,wall:'#d2bea2',h:23.2,shape:0,roof:'#77756f',plinth:'#8c7f6e'}],
 // 193: the one-storey row of shops built onto its street side, a flat roof in front of the first-floor windows
 [-391,2100,{lv:1,kind:1,k:3,sd:.38,wall:'#cbb9a3',h:4.2,shape:0,roof:'#77756f',plinth:'#8a7e6d',balconies:false}],
 // 193: the old two-storey parts of the aerial map are one clean wing on the north end instead of three stacked boxes
 [-404,2042,{gone:true}],[-407,2031,{gone:true}],[-405,2037,{gone:true,pass:true}],
 // 8e: the long one-storey yard block behind 174a and 174b, plain plaster and a flat roof
 [-305,1945,{lv:1,kind:4,k:8,sd:.5,wall:'#d4cdbd',h:4.2,shape:0,roof:'#77756f'}],
];
export const build=[{
 ring:[-410.8,2045.3,-398.7,2044.1,-399.3,2037.1,-400.2,2027.5,-412.4,2028.6,-411.5,2037.8,-411.3,2040.8],
 kind:3,k:0,sd:.31,lv:2,h:7.4,wall:'#c1b3a0',shape:0,roof:'#77756f',plinth:'#8c7f6e',balconies:false,
}];

// ---------------------------------------------------------------- shop doors
/** the west end wall of 174a, the east wall of 193's shop row and the east wall of the two-storey wing */
const w174a=z=>-366.0+(z-1900.4)/13.5;
const w193=z=>-393.5+(z-2043.8)*11.1/111.8;
const wAnnex=z=>-400.2+(z-2027.5)*1.5/16.6;
/** trade numbers of index.json: 0 convenience, 1 cafe, 2 restaurant, 3 fast_food, 8 clothes, 11 beauty, 12 florist, 13 hairdresser, 15 bar, 28 shoes, 30 bakery */
const A=[[1902.42,0],[1905.57,3],[1908.73,8],[1911.88,11]];
const G=[[2050.2,2],[2062.1,1],[2073.95,0],[2085.85,30],[2097.7,2],[2105.65,13],[2113.55,15],[2117.5,8],[2125.45,11],[2133.35,28],[2145.25,1]];
const AN=[[2030.1,0],[2040.6,15]];
export const fronts=[
 ...A.map(([z,t])=>door([w174a(z),z],t)),
 ...G.map(([z,t])=>door([w193(z),z],t)),
 ...AN.map(([z,t])=>door([wAnnex(z),z],t)),
];

// ---------------------------------------------------------------- paths from doors across the lawns to the walks
export const inlay=[
 ...A.map(([z])=>[2,rect(w174a(z)-3.5,w174a(z)+.1,z-1.2,z+1.2)]),
 ...G.map(([z])=>[2,rect(w193(z)-.05,w193(z)+5.2,z-1.2,z+1.2)]),
 ...AN.map(([z])=>[2,rect(wAnnex(z)-.05,-388.4,z-1.2,z+1.2)]),
 // the entrance of 174a on the courtyard side: a path along the north wall to the inner walk
 [2,rect(-370.0,-350.2,1897.2,1898.8)],[2,rect(-350.3,-348.8,1897.2,1899.4)],
 // 174b, its one door on the avenue
 [2,rect(-365.2,-360.0,1960.6,1962.4)],
 // 176, the three entrance doors across the lawn strip
 [2,rect(-358.2,-352.7,2009.1,2010.9)],[2,rect(-357.3,-351.0,2029.1,2030.9)],[2,rect(-356.2,-349.4,2049.2,2051.0)],
 // 193, the shop door on the north end of the one-storey row
 [2,rect(-396.9,-395.3,2040.5,2044.2)],[2,rect(-395.3,-387.2,2040.4,2042.2)],
];

// ---------------------------------------------------------------- what stands on the walks and in the yard
// five benches and a bin of OpenStreetMap; three benches in the little garden south of 174a, two along 175/193
export const things=[
 bench([-391.2,1992.3],90,'bench_cast'),bench([-391.0,1996.0],90,'bench_cast'),
 bench([-341.1,1915.9],90,'bench'),bench([-344.8,1919.3],80,'bench'),bench([-342.0,1919.0],90,'bench'),
 bin([-350.2,2113.9],270,'bin'),
];

// ---------------------------------------------------------------- street lamps of the east side, filling the registered gaps on the map (7 of 10 were on the west kerb)
export const lamps=[
 streetLamp([-377.5,1903],3.05),streetLamp([-372.6,1939],3.05),streetLamp([-366.2,2007],3.05),streetLamp([-364.5,2043],3.05),
 streetLamp([-361.1,2079],3.05),streetLamp([-354.7,2147],3.05),streetLamp([-349.7,2182],3.05),
];

export function draw(){}
