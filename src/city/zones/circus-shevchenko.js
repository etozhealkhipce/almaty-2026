// Zone circus: Shevchenko street between Baitursynov and Muratbaev street and on to the west (x -3600…-1700), the first row.
// Outlines: OpenStreetMap (January 2027); storeys from OpenStreetMap or counted on the photos.
// Looks, only looked at: KartaView sequences 6204841, 6129209 and 6142089, Shevchenko street.
// Seen: the grey five-storey block 112, the cream
// house 140 with a green shop sign, the beige house 131 with a maroon cornice, the house in grey metal
// panels, the cream two-storey town houses 147 under dark roofs, the beige five-storey block 162/7.
// Left as the map has them: everything hidden behind the trees. Signs carry no words and no trade marks.
import {C} from './republic-parts.js';
import {modern,walls} from './street-kit.js';

const plain=(lv,h,wall,roof,o={})=>modern({lv,h,wall,roof,kind:3,shape:0,bare:true,balconies:false,shops:0,plinth:'#77736b',...o});
const hip={shape:1};
const town=p=>[p[0],p[1],plain(2,7.4,'#ddd3b4','#3f3a38',hip)];
export const houses=[
 [-2060.62,1545.98,plain(5,16.9,'#b9b6ad','#6f6c66')],
 [-2598.33,1598.36,plain(3,10.5,'#ddd9c8','#77736e')],
 [-3114.95,1587.58,plain(2,7.4,'#d9c9a4','#7a7570',hip)],
 [-3288.28,1594.89,plain(3,10.5,'#a8a7a2','#6f6c68')],
 town([-3341.64,1618.07]),
 town([-3388.53,1621.59]),
 town([-3423.04,1623.37]),
 town([-3459,1626.22]),
 town([-3496.13,1629.66]),
 town([-3537.57,1635.28]),
 town([-3582.82,1638.55]),
 [-3538.33,1696.97,plain(5,16.9,'#cbc3b0','#77736e')]
];

// walls as seen from the street, left end first, after a point inside the house
const WALL={
 shops140:[-2598.33,1598.36,-2571.7,1586.7,-2640.35,1592.65],
 maroon131:[-3114.95,1587.58,-3124.75,1597.65,-3098.35,1595.5],
 metal:[-3288.28,1594.89,-3299.2,1613.7,-3268.8,1611.65],
 beige162:[-3538.33,1696.97,-3491.55,1684.1,-3633.3,1699.25]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL);
 const WHITE=C('#e6e4dd'),MAROON=C('#7c3a42'),GREEN=C('#2c7a52'),METAL=C('#8f8e89'),GLASS=[.045,.075,.095];
 let W=wall('shops140');
 if(W){const L=W.L;W.B(S.gl,L/2,1.7,.1,L-3,2.4,.14,GLASS);for(let u=1.5;u<=L-1.5;u+=3)W.B(S.trim,u,1.7,.16,.18,2.5,.2,WHITE);W.B(S.met,L*.25,3.3,.2,12,.7,.22,GREEN);W.B(S.trim,L/2,10.4,.22,L+.3,.35,.44,WHITE,true);}
 W=wall('maroon131');
 if(W){const L=W.L;W.B(S.met,L/2,6.9,.3,L+.4,.7,.6,MAROON,true);for(let u=1;u<L;u+=2.2)W.B(S.trim,u,6.35,.16,.5,.4,.3,MAROON);}
 W=wall('metal');
 // the blank metal panels above the one row of windows, and the porch hood
 if(W){const L=W.L;for(let h=7.4;h<10.4;h+=.95)W.B(S.met,L/2,h+.45,.1,L-.1,.88,.14,METAL);for(let u=1.6;u<L;u+=1.6)W.B(S.trim,u,8.9,.19,.05,3,.04,C('#777670'));W.B(S.met,L*.35,3,.7,4,.4,1.4,METAL,true);}
 W=wall('beige162');
 if(W){const L=W.L;for(let u=4;u<L-2;u+=7.2)W.B(S.trim,u,9.9,.2,.9,13,.4,C('#d9d3c3'),true);W.B(S.trim,L/2,16.7,.25,L+.3,.7,.5,C('#9a978e'),true);}
}
