// Zone circus: Baitursynov street between Bogenbai batyr and the hotel Astana (z 750…2350), the first row.
// Outlines and storeys: OpenStreetMap (January 2027); where it gives no storeys (178, 59, 61, 75, the gate, 99, 58) they are counted on the photos.
// Looks, only looked at: KartaView sequence 7187977, Baitursynov street.
// Seen: the white clapboard house 178, the yellow houses 59 and 61, the beige block 65A, the teal and white house 56Б and the teal
// gate beside it, the white one-storey house 75 under a green roof, the block 79 with shops, the turquoise block 114, the
// cream house 89 under a yellow roof, the ochre house 58, the brown five-storey block 99, the cream blocks 74 and 118, the blue
// and white house 104, the light block 78 with a cafe, the cream block 78Б with shops, the white hotel Astana under a brown roof.
// Left as the map has them: everything hidden behind the trees. Not drawn: the ornament on the end wall of the hotel.
// Signs carry no words and no trade marks.
import {C} from './republic-parts.js';
import {modern,walls} from './street-kit.js';

const plain=(lv,h,wall,roof,o={})=>modern({lv,h,wall,roof,kind:3,shape:0,bare:true,balconies:false,shops:0,plinth:'#77736b',...o});
const hip={shape:1};
export const houses=[
 [-2258.53,805.88,plain(2,7.4,'#d8d6cf','#4d4743',hip)],
 [-2235.25,833.48,plain(3,11,'#d9ae52','#8a5a43',hip)],
 [-2230.56,877.11,plain(4,13.7,'#d9ae52','#8a5a43',hip)],
 [-2209.82,1094.86,plain(4,13.7,'#d6c9a8','#77736e')],
 [-2145.68,1110.94,plain(4,13.7,'#2f9c93','#6f7270')],
 [-2136.3,1135.26,plain(2,7,'#2f9c93','#5f8f88',hip)],
 [-2196.32,1187.7,plain(1,4.4,'#e2e0d8','#33574a',hip)],
 [-2194.04,1256.1,plain(3,11,'#cfc4a6','#6f6a62',hip)],
 [-2204.97,1398.3,plain(3,10.5,'#4fbdaa','#6f7270')],
 [-2168,1480,plain(3,10.5,'#e6dcc0','#c9962f',hip)],
 [-2113.94,1364.27,plain(3,10.5,'#c9953f','#3f5d4c',hip)],
 [-2088.04,1493.32,plain(5,16.9,'#6e5c50','#55504c')],
 [-2072.22,1630.08,plain(5,16.9,'#ded5bd','#77736e')],
 [-2163.7,1599.52,plain(4,13.7,'#e4d9ac','#6f7270',hip)],
 [-2184.73,1754.97,plain(4,13.7,'#dfe3e6','#2d5f9a')],
 [-2083.35,1752.29,plain(4,13.7,'#cfcdc6','#6f6a66')],
 [-2073.21,1864.09,plain(4,13.7,'#dccfae','#77736e')],
 [-2113.62,2326.55,plain(5,16.9,'#e5e1d6','#6b4535',hip)]
];

// walls as seen from the street, left end first, after a point inside the house
const WALL={
 clap:[-2258.53,805.88,-2238.3,811.6,-2239.25,799.25],
 yellow59:[-2235.25,833.48,-2225.8,852.4,-2227.4,820.2],
 yellow61:[-2230.56,877.11,-2220.7,896.25,-2224.05,863.05],
 beige65:[-2209.82,1094.86,-2198.4,1136.4,-2206.05,1065.95],
 teal56:[-2145.68,1110.94,-2154.4,1102.05,-2152.05,1123.3],
 gate:[-2136.3,1135.26,-2152.2,1134.65,-2151.5,1141.1],
 shops79:[-2194.04,1256.1,-2183.5,1284.75,-2190.2,1211.35],
 cream89:[-2168,1480,-2160.55,1507.95,-2166.35,1456.05],
 brown99:[-2088.04,1493.32,-2122.3,1491.25,-2121.05,1507.55],
 cafe78:[-2083.35,1752.29,-2090.3,1732.6,-2085.15,1783.1],
 blue104:[-2184.73,1754.97,-2143.05,1760.5,-2144.4,1745.2],
 shops78:[-2073.21,1864.09,-2080.5,1844.55,-2077.35,1894.35],
 astana:[-2113.62,2326.55,-2106.75,2326.15,-2110.25,2285.35]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL);
 const WHITE=C('#e6e4dd'),CREAM=C('#d8ccae'),TEAL=C('#25857d'),BROWN=C('#4a332a'),RED=C('#a92a2c'),GREEN=C('#2c7a52'),YELLOW=C('#d6a823'),GLASS=[.045,.075,.095],DARK=[.05,.04,.035];
 // a run of shop windows with a blank sign board above
 const shop=(W,u0,u1,board)=>{W.B(S.gl,(u0+u1)/2,1.7,.1,u1-u0,2.4,.14,GLASS);const n=Math.max(1,Math.round((u1-u0)/3));for(let i=0;i<=n;i++)W.B(S.trim,u0+(u1-u0)*i/n,1.7,.16,.18,2.5,.2,WHITE);W.B(S.met,(u0+u1)/2,3.3,.2,u1-u0+.3,.6,.22,board);};
 let W=wall('clap');
 if(W){const L=W.L;for(let h=.6;h<6.6;h+=.55)W.B(S.trim,L/2,h,.05,L,.06,.08,C('#a9a79f'));W.B(S.met,L*.5,3.6,.16,L*.55,.55,.18,RED);W.B(S.met,L*.35,1.2,.14,1.5,2.4,.18,BROWN);}
 W=wall('yellow59');
 if(W){const L=W.L;W.B(S.trim,L/2,10.9,.22,L+.3,.35,.44,CREAM,true);}
 W=wall('yellow61');
 if(W){const L=W.L;for(let h=4.6;h<12;h+=3.1)W.B(S.trim,L-4,h,.5,3.4,1.1,1,WHITE,true);W.B(S.trim,L/2,13.6,.22,L+.3,.35,.44,CREAM,true);shop(W,L-11,L-1,GREEN);W.B(S.met,L-6,3.75,.22,10,.3,.24,RED);}
 W=wall('beige65');
 if(W){const L=W.L;W.B(S.trim,L/2,1.8,.08,L,3.6,.14,BROWN);shop(W,2,L-2,DARK);}
 W=wall('teal56');
 if(W){const L=W.L;W.B(S.gl,L/2,5.6,.1,L-1.6,7.6,.14,GLASS);for(let u=.8;u<L;u+=2.4)W.B(S.trim,u,5.6,.18,.16,7.6,.2,WHITE);for(const h of[3.5,7,10.6])W.B(S.trim,L/2,h,.34,L+.4,.6,.68,h===7?TEAL:WHITE,true);}
 W=wall('gate');
 if(W){const L=W.L;W.B(S.met,L/2,1.9,.12,L*.4,3.8,.16,BROWN);W.B(S.trim,L/2,4.2,.22,L*.55,.6,.44,WHITE,true);for(const u of[L*.24,L*.76])W.B(S.trim,u,2.6,.2,.5,5.2,.4,WHITE);}
 W=wall('shops79');
 if(W){const L=W.L;shop(W,1.5,L-1.5,WHITE);W.B(S.met,L/2,3.3,.32,L-4,.3,.06,RED);}
 W=wall('cream89');
 if(W){const L=W.L;W.B(S.trim,L/2,3.7,.2,L+.3,.4,.4,CREAM,true);W.B(S.trim,L/2,3.4,1,7,.45,2,CREAM,true);for(const u of[L/2-3.2,L/2+3.2])W.B(S.trim,u,1.6,1.8,.4,3.2,.4,CREAM);W.B(S.met,L/2,1.4,.12,2.2,2.8,.16,BROWN);}
 W=wall('brown99');
 if(W){const L=W.L;shop(W,.8,L-.8,WHITE);}
 W=wall('cafe78');
 if(W){const L=W.L;shop(W,2,L-2,DARK);W.B(S.met,12,2.85,.9,16,.18,1.8,DARK,true);W.B(S.met,12,3.75,.24,8,.7,.2,RED);for(let h=5.2;h<12;h+=3.2)for(let u=6;u<L-4;u+=11)W.B(S.trim,u,h,.5,3.6,1.1,1,C('#6f5a4e'),true);}
 W=wall('blue104');
 if(W){const L=W.L;for(const h of[3.5,13.5])W.B(S.trim,L/2,h,.2,L+.2,.4,.4,C('#2d5f9a'),true);}
 W=wall('shops78');
 if(W){const L=W.L;shop(W,1,L/2-.5,RED);shop(W,L/2+.5,L-1,YELLOW);}
 W=wall('astana');
 if(W){const L=W.L;W.B(S.trim,L/2,16.4,.34,L+.6,1.2,.7,C('#6b4535'),true);W.B(S.trim,L/2,3.6,1.2,10,.4,2.4,WHITE,true);shop(W,3,L-3,C('#2d4f86'));}
}
