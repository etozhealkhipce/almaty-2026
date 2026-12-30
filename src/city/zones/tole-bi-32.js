// Kargalinskaya to Anet baba. Distances along the survey chord, then towards
// the north verge. The two carriageways run obliquely to that chord.
import {fence,roadSign,streetObjects} from './street-kit.js';
import {HALL} from './kit.js';
const length=Math.hypot(372,246),u=-372/length,v=246/length;
const at=(a,b)=>[-10853+u*a-v*b,2585+v*a+u*b];
const ring=P=>P.map(([a,b])=>at(a,b));
const strip=(P,lo,hi)=>ring([...P.map(([a,b])=>[a,b+lo]),...P.slice().reverse().map(([a,b])=>[a,b+hi])]);

// September 2026 Commons 1037991629270083: red cycle surface beside grey
// paving. Follow the baked footways; leave the crosswalk and drains intact.
const south=[[0,60.35],[10.2,59.1],[36.6,54.2],[68.2,49.6],[84.8,48.3],[236.8,28.8]];
const north=[[0,112],[69.2,104.4],[113.4,95.6],[163.7,85.9],[193.2,89.3],[248,82.1],[386.5,63.2]];
// The 7 m bus access bends at the walk. Keep the cycle surface off the
// asphalt; the crossing on this arm isn't in the tile's zebra list, so it is painted here right across the whole 7.5 m: white and yellow by turns, as the tile zebras do.
export const marks=Array.from({length:7},(_,i)=>[
 ...at(8+i,59.15),-v,u,4,.5,i%2
]);
export function draw(kit){
 const place=streetObjects(kit,at,[-v,u]);
 roadSign(place(5.6,63.4),{g:1});
 roadSign(place(16.1,55.8));
}
const red=[108,60,48,255];
export const inlay=[
 [8,strip([south[0],[6.6,59.54]],1.15,3.05),red],
 [8,strip([[14.5,58.3],...south.slice(2)],1.15,3.05),red],
 [8,strip(north,1.25,3.15),red],
 // The mapped southern walk ends at the zebra. Continue in the narrow
 // space between the service lane and the drain, up to the merge.
 [2,strip([[237.5,28.6],[261,24.4],[272,23.5],[321,15.9],[372,8],[398,4.2],[406,3.4]],-1.18,1.18)],
 // Forecourt behind the line of sheds east of Aimusin.
 [2,ring([[181,13],[219,8],[223,16],[216,19],[183,24]])]
];

// OSM footprints and storeys. Roof tones from the aerial view; plaster
// and window variation are estimates, not identified shop fronts.
const home=(a,b,lv,wall,roof,sd,shape=2)=>[...at(a,b),{kind:5,k:13,lv,wall,roof,sd,shape}];
export const houses=[
 [...at(-4,28),{kind:4,k:8,lv:3,wall:'#d9c498',roof:'#625952',shape:1,sd:.35}],
 home(28,-18,2,'#c7bfaa','#50665a',.28), // Kargalinskaya 166A
 home(50,-43,2,'#c7b295','#69665b',.62),
 home(248,-8,1,'#c3b9a3','#95958b',.48,1), // Aimusin 3d
 home(252,-40,1,'#b9aa93','#797e76',.17),
 home(284,-7,2,'#d0b894','#905e4c',.66), // 1D
 home(287,-24,2,'#baab94','#826257',.39,1),
 home(293,-47,2,'#c3b398','#737d69',.8),
 home(306,-4,1,'#c9bfa9','#a29d91',.22,1), // 1/2
 home(316,-43,2,'#b7ac97','#747975',.54)
];

// Low metal-roofed rows behind the compound fence, visible from above.
const shed=(a,b,w,d,h,wall,roof)=>({...HALL(h,wall,{shape:1,roof}),
 ring:ring([[a,b],[a+w,b-1],[a+w+2,b-d-1],[a+2,b-d]]).flat()});
export const build=[
 shed(111,21,12,16,3.8,'#aaa59a','#8e8d85'),
 shed(131,18,11,21,4.1,'#b4ab96','#716c66'),
 shed(150,16,10,19,3.6,'#a5a095','#888d8c'),
 shed(164,14,10,18,3.9,'#b2a898','#875f51')
];
export const clear=[strip(south,.95,3.28),strip([[109,1],[176,-8]],-2,22)];

// Breaks face the yard drives, not the fast lanes.
const boundary=(P,h,kind=4)=>fence(ring(P),kind,h);
export const fences=[
 boundary([[110,4],[107,25],[144,20],[176,16]],2.05),
 boundary([[181,18],[181,25],[213,21]],1.8,0),
 boundary([[223,19],[238,17],[239,5]],1.9),
 boundary([[241,6],[255,5],[256,-1]],1.7,1),
 boundary([[274,-5],[274,7],[291,5]],1.8),
 boundary([[297,5.5],[312,5],[314,-5]],1.65,1)
];
export const cars=[[185,20],[188.3,19.5],[195,18.6],[199,18],[208.5,16.9],[212,16.4]].map(([a,b],i)=>[...at(a,b),...(i===1||i===4?[v,-u]:[-v,u])]);
export const trees=[[236,12,6.8],[251,9,5.1],[276,3,7.6],[296,-3,6.2],[337,-9,8.5],[342,-13,5.7],[365,-7,7.9],[391,-14,6.4]].map(([a,b,h])=>[...at(a,b),h,'elm']);
