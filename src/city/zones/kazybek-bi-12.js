// Mukanov to Bayzakov via Zhumaliev. KartaView 4904953, 4730345, 6030169, 6198809 (2022), OSM and Esri World Imagery.
import {O} from './kit.js';
import {C,r2} from './republic-parts.js';
import {five,modern,nine,fence,walls,streetObjects,roadSign,signalPost,sign,roadPaint} from './street-kit.js';

const A=[-3121,483],L=Math.hypot(276,27),U=[-276/L,27/L],N=[-U[1],U[0]];
const at=(a,c)=>r2([A[0]+a*U[0]+c*N[0],A[1]+a*U[1]+c*N[1]]);
const points=P=>P.map(p=>at(...p)),strip=(a,b,c,d)=>points([[a,c],[b,c],[b,d],[a,d]]);

export const houses=[
 // Low houses behind the gates at Mukanov. The roofs are visible, their yard fronts are not.
 [...at(22.1,23.4),O('#afa394',{kind:5,lv:1,h:3.55,k:13,shape:2,roof:'#6f6a61',plinth:C('#81766c')})],
 [...at(33.3,24.5),O('#a99d87',{kind:5,lv:1,h:3.8,k:13,sd:.65,shape:1,roof:'#827870',plinth:C('#786e64')})],
 // The old brick offices and the long, perpendicular block behind the blue wing at 167/80.
 [...at(77.4,22.3),five('brick',{kind:4,h:15.9,wall:'#85786d',sd:.57,shape:0,roof:'#6c6d69',plinth:'#645b54',balconies:false})],
 [...at(118.2,57.6),five('plaster',{kind:4,h:15.6,wall:'#a7a69f',sd:.8,shape:1,roof:'#718083',plinth:'#767672',balconies:false})],
 // School 136, where the long south wing is seen beyond the fence and trees.
 [...at(211,46),O('#a39b88',{lv:3,kind:8,k:4,h:10.1,sd:.51,shape:1,roof:'#596462',plinth:C('#777467')})],
 // South block: mixed brick, panels and closed-in loggias. Keep the low commercial address on Mukanov distinct.
 [...at(28.8,-29.9),O('#b9aaa0',{kind:4,k:3,h:7.1,shape:0,roof:'#80817d',plinth:C('#706561')})],
 [...at(31.6,-55.9),modern({lv:9,h:28.1,wall:'#a99685',sd:.63,shape:0,roof:'#797976',shops:0,plinth:'#6d6157'})],
 [...at(46.4,-24.7),five('brick',{h:16.5,wall:'#9f9087',sd:.42,shape:0,roof:'#777570',plinth:'#635951'})],
 [...at(72.2,-28),five('panel',{lv:6,h:18.8,wall:'#aba39a',sd:.69,shape:0,roof:'#7b7b76',plinth:'#6b645c'})],
 [...at(92.9,-27.1),five('panel',{lv:6,h:19.1,wall:'#a2988c',sd:.86,shape:0,roof:'#747674',plinth:'#695f56'})],
 [...at(113.8,-45),nine({h:28.5,wall:'#a38f81',sd:.82,shape:0,roof:'#767674',plinth:'#665c54'})],
 // 156 is one continuous six-storey house, not a row of two-storey offices.
 [...at(208.8,-25.8),five('panel',{lv:6,h:18.9,wall:'#8e857b',sd:.68,shape:0,roof:'#737875',plinth:'#625a52'})],
 [...at(248.8,-68.2),five('panel',{h:16,wall:'#a59f92',sd:.51,shape:0,roof:'#7a7c77'})]
];

// The low blue street wing is visible in the drive and has its own flat roof on the aerial.
const blue=points([[102.7,14.4],[124.9,15.1],[124.7,34.4],[112,34.4],[112.2,26.2],[102.3,25.9]]);
export const build=[{ring:blue.flat(),kind:4,k:3,lv:2,h:7.35,sd:.58,wall:'#376386',shape:0,roof:'#5b676b',plinth:C('#5c6366'),entrances:[at(116.7,14.84)]}];

// Asphalt at the kerb where people park; the travel strip, route lanes and side streets keep their baked axes.
const apron=(a,b,k,p,q=p)=>points([[a,k],[a+3,p],[b-4,q],[b,k]]);
export const wide=[
 apron(54,128,5.55,9.3,11.55),
 apron(15,55,-6.2,-10.9),apron(61,131,-6.3,-10.9,-11.65),
 apron(171,261,4.9,11.9,10.45),apron(149,263,-6.2,-12.1,-13.1)
];

// Paths use the same inset and kerbs as the rest of the city. Crossing mouths are left to the map.
const path=(P)=>[2,points(P),null,true];
export const inlay=[
 path([[10,6.6],[48,5.8],[48,9.85],[12,10.85],[10,10.85]]),
 path([[53,6.8],[59,9.28],[128,11.45],[131.65,8.35],[131.65,15.4],[124,14.45],[59,12.25],[53,10.7]]),
 path([[53.8,5.75],[60,5.7],[60,10.05],[54,9.85]]),
 path([[100.95,12.5],[124,13.55],[124,15.12],[100.95,14.95]]),
 path([[126.5,5.88],[131.65,5.92],[131.65,9.25],[126.5,11]]),
 path([[10,-6.7],[19,-10.9],[53,-10.9],[57,-8.6],[57,-11.9],[53,-13.65],[19,-13.65],[10,-10.6]]),
 path([[53.9,-6.1],[58,-6.35],[58,-11.65],[54,-12.1]]),
 path([[60.8,-9.6],[67,-10.88],[126.9,-11.6],[131.8,-8.05],[131.8,-12],[126,-14.4],[67,-13.75],[60.8,-12.8]]),
 path([[145.9,6.25],[161.8,5.95],[162.85,5.9],[162.85,10.95],[145.9,10.5]]),
 path([[168.1,6.2],[171,6.1],[177,11.86],[255,10.5],[261,7.8],[266,5.25],[266,10.15],[261,10.75],[255,13.45],[177,14.8],[168.1,10.7]]),
 path([[145.8,-6.55],[149,-6.5],[155,-12.1],[256,-13.05],[263,-10.3],[266.3,-8.8],[266.3,-12.1],[257,-15.65],[155,-14.9],[145.8,-10.6]]),
 path([[254,10.4],[258,5.2],[266,5.15],[266,9.95],[260,9.1]]),
 path([[256,-12.95],[262,-8.55],[266.3,-7.55],[266.3,-12.1],[261,-12.2]]),
 // The open-looking seams on the baked surface are not water; a grass verge borders the school drive.
 [0,strip(168.25,172,6.15,10.5),null,true]
];

// Clear the map's evenly spaced kerb props only where a walk or a parking apron replaces them.
export const clear=[strip(11.25,127.6,5.75,10),strip(17,130.3,-11.1,-7.2),
 strip(145.5,162.4,5.85,10.85),strip(167.9,260.9,5.3,12.15),strip(150,262.5,-13.2,-7.55),
 strip(10.85,39.7,11.9,14),strip(102.2,125,14,27.7)];

export const fences=[
 fence(points([[11,13.5],[21,13.25]]),4,1.72),
 fence(points([[21,13.25],[25.5,13.13]]),4,1.68),
 fence(points([[26,12.75],[39.7,12.32],[43.9,11.94]]),0,1.83),
 // Green railing around the school grounds, interrupted at its driveway.
 fence(points([[147.9,14.35],[147.9,30.5]]),5,1.55),
 fence(points([[147.9,14.35],[161.8,14.4]]),5,1.55),
 fence(points([[168.8,14.55],[199.2,15.8],[227.9,15.4],[260.7,15.25],[266.5,16.9],[266.7,29.3]]),5,1.55)
];

// Tall narrow poplars in the south block, and groups of broad mature trees behind the walks.
export const trees=[
 [16.4,12.32,12.5,'elm'],[37,14.15,15.1,'street'],[52.5,14.5,11.7,'elm'],[68.3,13.6,16.8,'street'],
 [86.4,14.45,12.4,'elm'],[126.7,19.5,14.7,'oak'],
 [24.5,-14.3,15.4,'street'],[33.9,-15.3,12.6,'elm'],[49.1,-14.8,17.1,'street'],[64.2,-18.4,11.2,3],
 [69.1,-18.95,9.8,3],[75.8,-16.25,19.6,1],[83,-17.5,16.4,1],[98.2,-16.2,12.9,'elm'],[119.2,-15.8,16.6,'street'],
 [151.8,12.7,16.6,'street'],[158.8,13.6,11.3,'elm'],[174.1,17.1,17.7,'street'],[179.8,16.12,12.9,'elm'],
 [188.3,18.3,15.1,'oak'],[192.7,22.5,12.4,'elm'],[204.1,17.8,18.2,'street'],[211.5,19.1,12.9,'elm'],
 [220.5,16.4,15.7,'street'],[225.9,20.3,12.2,'oak'],[237.1,19.1,16.8,'street'],[243.4,16.4,14.1,'elm'],[258.5,18.8,15.8,'street'],
 [158.2,-16.3,15.8,'elm'],[174.2,-16.4,16.7,'street'],[183.8,-17.7,13.3,'elm'],[195.2,-16.6,15.6,'street'],
 [216.2,-17.25,17.2,'street'],[231.4,-16.85,12.9,'elm'],[252.2,-16.85,16.4,'oak']
].map(([a,c,...o])=>[...at(a,c),...o]);

// Backed-in cars are outside the travel lanes, irregularly spaced as in the two-sided west block.
const car=(a,c,d)=>[...at(a,c),...d];
export const cars=[
 ...[59,66.1,79.8,88.6].map(a=>car(a,7.85,U)),
 ...[23.3,31.8,44.7,71.9,81.1,96.2,107.4,116.3].map(a=>car(a,-8.85,U)),
 ...[180.5,184,197.7,200.8,216.9,220.3,234.7,245.4,249].map(a=>car(a,9.12,N)),
 ...[156.4,162.9,177.7,181.6,190.4,200.2,213.2,229.9,238.8,248.3,253.4].map(a=>car(a,-9.68,[-N[0],-N[1]]))
];

const blueWall=[...at(115,20),...blue[1],...blue[0]],blueEnd=[...at(115,20),...blue[2],...blue[1]];
export function draw(kit){
 // Common sign-band part, scaled down to the plain pale seam under the blue panels.
 const {wall}=walls(kit,{blueWall,blueEnd});
 for(const n of ['blueWall','blueEnd']){const W=wall(n);if(W)sign(kit,W,W.L/2,W.L,3.8,{color:C('#b9bdb9'),height:.18,offset:.006,depth:.016});}
 const place=streetObjects(kit,at,U);
 // The two in-segment corners of Zhumaliev. Mukanov and Bayzakov use the map's crossing layout.
 for(const [a,c,g] of [[130.45,8.15,1],[145.9,8.1,-1],[131.45,-8.98,1],[146.2,-8.3,-1]]){
  signalPost(place(a,c),{arm:.62,side:Math.sign(c),g,h:4.15,foot:C('#b89957')});
  roadSign(place(a-.27,c+Math.sign(c)*.56),{w:.68,h:2.55,g});
 }
}

// Patches in the travelled asphalt; plain all along the block apart from the map's crossing marks.
const paint=roadPaint(at);
export const marks=[...paint.patch(63,-1.25,6.5,.15,.52),...paint.patch(184,.74,9.2,.23,.45),...paint.patch(230,-2.05,5.8,.14,.55)];
