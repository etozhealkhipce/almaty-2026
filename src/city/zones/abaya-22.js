// Abai from Utegen Batyr to the west end of Moskva station. a along the avenue, b towards microdistrict 5.
// KartaView 5970345 (Aug 2022), 6350041 (Nov 2022), 7083609 (Apr 2023); OSM footprints, Esri roofs.
// The seven storeys and four entrances of 41/6: kn.kz and Homsters, Moskva. Yard colours behind trees are approximate.
import {C,r2} from './republic-parts.js';
import {five,modern,door,bench,bin,board,fence,streetObjects,metroVault,castFence,tinFence,roadSign,walls,bayStripes} from './street-kit.js';

const L=Math.hypot(269,277),U=[-269/L,277/L],N=[-U[1],U[0]];
export const at=(a,b)=>r2([-6816+U[0]*a+N[0]*b,2987+U[1]*a+N[1]*b]);
const strip=(a,d,b,c)=>[at(a,b),at(d,b),at(d,c),at(a,c)];
const vaults=[[88.5,29.7,18.8,6.3,180],[88.1,-20.7,18.8,6.3,180],[255.5,31,18,6.5,0],[257,-28.3,18,6.5,0]];
const panel=(lv,wall,sd,shape=0)=>five('panel',{lv,h:.9+lv*3.1,wall,sd,shape,roof:'#969895',plinth:'#71685c'});
const low=(wall,sd,shape=0)=>({kind:1,k:0,lv:2,h:7.5,wall,sd,shape,roof:shape?'#865c49':'#888b89',plinth:C('#675e56'),balconies:false});
const block={lv:7,h:22.6};
export const houses=[
 ...vaults.map(([a,b])=>[...at(a,b),{pass:true,gone:true}]),
 // The cafes on the corner, then the parallel slabs and the three end walls beyond the exit.
 [...at(26,42),low('#cec6b6',.4)],
 [...at(58,41),modern({kind:4,lv:6,h:19.8,sd:.46,wall:'#b9babc',shape:0,roof:'#8e9596',shops:0,balconies:false})],
 [...at(104,50),panel(4,'#c7bca9',.65,1)],
 [...at(202,51),panel(5,'#bdb7aa',.49)],
 [...at(287,57),low('#b5aa99',.38)],
 [...at(330,56),panel(4,'#c4b8a2',.74)],
 [...at(371,56),panel(4,'#b4afa1',.58,1)],
 // 4B, 41/6 (41A/1 on the tile), small building at the west drive.
 [...at(100,-46),low('#bc997b',.37,1)],
 [...at(220,-47),modern({...block,wall:'#d3d6d4',sd:.73,roof:'#878c8e',shape:0,plinth:'#46494b',shops:0,balconies:false,
  entrances:[173,206,240,274].map(a=>at(a,-58.4+(a-158)*.0084))})],
 [...at(320,-43),low('#a59f94',.58)]
];
export const fronts=[door(at(106,44.2),8),door(at(199,45),18),
 ...[[165,1],[176,8],[187,3],[197,20],[209,0],[219,1],[232,8],[244,4],[256,2],[269,1],[281,3]].map(([a,k])=>door(at(a,-38.4+(a-157.6)*.01),k))];

// Cut the paths from the existing turf, leaving the through drives and the parking aisles at road level.
const pave=(...p)=>[2,strip(...p),null,true],grass=(...p)=>[0,strip(...p),null,true];
const median=strip(16,L,2,8.9);
export const inlay=[
 [0,median,null,true],grass(35,268,17.4,21),grass(268,L,18,23),
 pave(14,268,21,24),pave(14,36,17.6,22),pave(25,33,23,31.5),pave(46,74,24,33),
 pave(73,104,23.9,35),pave(101,110,24,44.7),pave(168,207,17.5,25),pave(195,203,24,45.5),
 pave(239,269,22,36),pave(266,L,31,34),pave(279,297,34,44.6),
 grass(48,335,-10,-4),pave(48,335,-14,-10),pave(69,107,-26,-13),pave(86,105,-41,-25),
 pave(149,211,-15,-4.5),pave(151,293,-39,-29),pave(152,221,-30,-14),pave(221,285,-33,-14),
 pave(309,328,-35,-13),grass(335,L,-10,-6),pave(335,L,-13.6,-10),
 ...[173,206,240,274].map(a=>pave(a-2,a+2,-65,-57))
];
export const clear=[median,strip(19,38,18.6,32),strip(46,74,21,33),strip(73,111,21,35),strip(101,110,34,45),
 strip(168,208,19,25),strip(195,203,24,45),strip(239,268,19,36),strip(268,L,23,34),strip(279,297,34,44),
 strip(69,108,-41,-9),strip(149,212,-39,-6),strip(212,293,-39,-10),strip(309,328,-35,-10),strip(348,L,-16,-9)];
export const moveStops=[[...at(32.8,19.3),...at(32.8,20.2)],[...at(180.2,-7.2),...at(180.2,-8.3)],[...at(190.9,19.4),...at(190.9,20.1)]];
export const lamps=[[62,6.6,3.91],[95,5.3,.77],[126,6.7,3.91],[189,6.8,3.91],[253,6.9,3.91],[294,4.8,.77],[317,7.1,3.91],[367,3.6,.77],[381,7.4,3.91],
 [156,-6.5,3.91],[331,20,.77],[374,20,.77]].map(([a,b,g])=>[...at(a,b),g,1]);
const conifers=[[25,6.8,4.7],[42,6.7,3.6],[57,6,5.6],[66,5.7,3.6],[72,6.2,4.1],[81,5.6,3.3],[88,6,5.4],[99,6.1,3.7],[108,5.6,4.6],[114,6.1,3.5],[121,5.8,3.9],[132,6.4,4.3],[139,6,3.2],[148,6,4.8],[154,6.3,3.6],[160,5.9,4.1],[172,6.2,5.1],[179,6,3.8],[185,6.3,3.2],[197,6,4.3],[204,6.5,3.6],[214,6.2,4.8],[220,6,3.4],[228,6.4,3.7],[235,6.3,4.6],[244,6,3.2],[250,6.1,4],[258,6.6,4.8],[265,6.3,4],[271,5.7,3.6],[281,6.3,4.2],[288,5.8,5.2],[300,6.1,4],[306,5.3,3.9],[313,5.9,4.5],[324,6.3,4.2],[332,5,3.5],[341,6.1,4],[347,5.3,4.6],[354,6.7,3.8],[362,5,3.4],[371,6.3,4],[379,5.5,3.3]];
export const trees=[...conifers.map(([a,b,h])=>[...at(a,b),h,h>5?2:3]),
 ...[[98,20,12],[162,25.7,11],[210,26,13],[232,25,10],[260,20.1,8],[290,21,12],[318,20.6,9],[342,21,13],[367,21.5,10]].map(([a,b,h])=>[...at(a,b),h,'elm']),
 ...[[353,4.2],[359,5.3],[368,4.7],[375,5.6],[383,4]].map(([a,h])=>[...at(a,-8.6),h,2])];

// The narrow east tip starts after the crossing. Match both rails on piece 23.
const rails=[[at(55,4.8),at(250,5.3),at(350,3.1),at(L,3.15)],[at(55,7),at(250,7.35),at(L,7.85)]];
export const fences=[...rails.map(P=>fence(P,5,1.05)),fence([at(349,-15),at(L,-15)],5,2.7),
 ...vaults.map(([a,b,l,w,yaw])=>{const P=strip(a-l/2,a+l/2,b-w/2,b+w/2);return fence(yaw?[P[2],P[3],P[0],P[1]]:P,5,2)}),
 fence([at(102,-8.7),at(129,-8.7)],2,1.1),fence([at(126,25),at(136,25)],2,1.2)];
export const boards=[board(at(47,19.8),44,3,2),board(at(122,20),44,7,2),board(at(268,20.3),44,4,2),board(at(355,20.4),44,1,2),
 board(at(119,-7.3),224,5,2),board(at(240,-7.7),224,3,2),board(at(307,-8),224,0,2)];
export const things=[bench(at(153,-12.9),316,'bench_iron'),bin(at(155,-12.9),316),bench(at(161,-13),316,'bench_iron'),bin(at(186,-9),316),bin(at(196,20),136)];
export const cars=[...[158,161,167,174,177,180,189,193,201,204,211].map((a,i)=>[...at(a,-27-(i%3)*.28),...N.map(x=>i%4?x:-x)]),
 ...[281,288,295,307,314,322,333,341,350,371,379].map((a,i)=>[...at(a,27.5+i*.15),...U])];

const facade={front:[...at(220,-47),-6898.3,3126.8,-6990.85,3220.3]};
export function draw(kit){
 const place=streetObjects(kit,at,U),{wall}=walls(kit,facade);
 const charcoal=C('#414951');
 bayStripes(kit,wall('front'),[0,1,10,11,12,22,23,32,33,34,43,44].map(i=>[i,1,7,charcoal]),{...block,low:1,foot:C('#373e44')});
 for(const [a,b,l,w,yaw] of vaults)metroVault(place(a,b,yaw),{l,w,tin:C('#86777d'),stone:C('#986955')});
 for(const P of rails)for(let i=1;i<P.length;i++)castFence(kit,P[i-1],P[i],{h:1.05,step:2.61,color:[.028,.03,.034],cap:[.12,.09,.04]});
 tinFence(place,349,L,-15,{h:2.75,color:C('#477ca7'),side:1});
 roadSign(place(276,21.6),{kind:'parking'});
}
