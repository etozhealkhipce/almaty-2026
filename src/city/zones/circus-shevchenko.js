// Zone circus: Shevchenko street between Baitursynov and Muratbaev street and on to the west (x -3600…-1700), the first row.
// Outlines: OpenStreetMap (January 2027); storeys from OpenStreetMap or counted on the photos.
// Looks, only looked at: KartaView sequences 6204841, 6129209 and 6142089, Shevchenko street.
// Seen: the grey-brown five-storey block 112 with balconies, the cream house 140 with a green porch,
// the plain cream house 131 under a hip roof, the cream house 133b with a maroon cornice, the house in grey
// metal panels, the cream two-storey town houses 147 under dark roofs, the five-storey block 162/7 with a
// blank top band and a glazed part. Sizes of porches, windows and the glazed part are judged by eye.
// Not drawn: the stone wall, the gatehouse and its canopy on the south side before 162/7.
// Left as the map has them: everything hidden behind the trees. Signs carry no words and no trade marks.
import {C} from './republic-parts.js';
import {five,modern,walls} from './street-kit.js';

const plain=(lv,h,wall,roof,o={})=>modern({lv,h,wall,roof,kind:3,shape:0,bare:true,balconies:false,shops:0,plinth:'#77736b',...o});
const hip={shape:1};
const town=p=>[p[0],p[1],plain(2,7.4,'#ddd3b4','#3f3a38',hip)];
export const houses=[
 [-2060.62,1545.98,plain(5,16.9,'#a59d91','#6f6c66',{balconies:true})],
 [-2598.33,1598.36,plain(3,10.5,'#ddd9c8','#77736e')],
 [-3114.95,1587.58,plain(2,7.4,'#d9c9a4','#7a7570',hip)],
 [-3163.46,1592.19,plain(2,8.5,'#d9c9a4','#7a7570')],
 [-3288.28,1594.89,plain(3,10.5,'#a8a7a2','#6f6c68')],
 town([-3341.64,1618.07]),
 town([-3388.53,1621.59]),
 town([-3423.04,1623.37]),
 town([-3459,1626.22]),
 town([-3496.13,1629.66]),
 town([-3537.57,1635.28]),
 town([-3582.82,1638.55]),
 [-3538.33,1696.97,five('plaster',{wall:'#b9b2a0',roof:'#77736e',h:16.9,balconies:false,shops:0,bare:true,plinth:'#77736b'})]
];

// walls as seen from the street, left end first, after a point inside the house
const WALL={
 shops140:[-2598.33,1598.36,-2571.7,1586.7,-2640.35,1592.65],
 maroon133:[-3163.46,1592.19,-3174.55,1600.35,-3145.15,1597.7],
 metal:[-3288.28,1594.89,-3299.2,1613.7,-3268.8,1611.65],
 metalEast:[-3288.28,1594.89,-3268.8,1611.65,-3271,1582],
 metalWest:[-3288.28,1594.89,-3301,1584,-3299.2,1613.7],
 beige162:[-3538.33,1696.97,-3491.55,1684.1,-3633.3,1699.25]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL);
 const SEAM=C('#777670'),BAND=C('#b7b2a6'),WHITE=C('#e6e4dd'),MAROON=C('#7c3a42'),GREEN=C('#2c7a52'),METAL=C('#8f8e89'),GLASS=[.045,.075,.095];
 let W=wall('shops140');
 // one porch near the east end: door, green hood, white board without words
 if(W){const L=W.L;W.B(S.gl,5,1.25,.12,1.5,2.5,.16,GLASS);W.B(S.met,5,2.95,.7,4,.5,1.4,GREEN,true);W.B(S.trim,5,3.5,.25,3,.5,.14,WHITE);W.B(S.trim,L/2,10.4,.22,L+.3,.35,.44,WHITE,true);}
 W=wall('maroon133');
 if(W){const L=W.L;W.B(S.met,L/2,7.9,.3,L+.4,.7,.6,MAROON,true);for(let u=1;u<L;u+=2.2)W.B(S.trim,u,7.3,.16,.5,.5,.3,MAROON);}
 // metal panels from the ground to the parapet on three sides
 const clad=W=>{const L=W.L;W.B(S.met,L/2,5.25,.16,L,10.5,.2,METAL);for(let h=1.05;h<10;h+=1.05)W.B(S.trim,L/2,h,.27,L,.05,.03,SEAM);for(let u=1.6;u<L;u+=1.6)W.B(S.trim,u,5.25,.275,.05,10.5,.03,SEAM);};
 for(const n of['metalEast','metalWest']){W=wall(n);if(W)clad(W);}
 W=wall('metal');
 // one row of tall windows, an almost blank ground floor with a door under a slab
 if(W){const L=W.L;clad(W);for(let i=0;i<9;i++)W.B(S.gl,L*.12+i*L*.087,5.4,.29,1.05,2.1,.04,GLASS);W.B(S.gl,L*.42,1.2,.29,1.2,2.4,.04,GLASS);for(const u of[.28,.34])W.B(S.gl,L*u,2,.29,.8,.9,.04,GLASS);W.B(S.met,L*.42,3,.8,4,.35,1.2,METAL,true);}
 W=wall('beige162');
 // a blank top band with small vents, a glazed part towards the west end
 if(W){const L=W.L;W.B(S.trim,L/2,15.4,.35,L+.3,3.4,.7,BAND,true);for(let u=7;u<L-4;u+=12)for(let k=0;k<4;k++)W.B(S.gl,u+k*.6,15.8,.72,.3,.4,.04,GLASS);W.B(S.gl,100,8.8,.25,16,9.4,.3,GLASS);for(let u=92;u<=108.1;u+=2)W.B(S.trim,u,8.8,.43,.1,9.4,.06,WHITE);for(let h=4.1;h<13.6;h+=3.15)W.B(S.trim,100,h,.43,16,.1,.06,WHITE);}if(W){const L=W.L;W.B(S.trim,L/2,16.7,.25,L+.3,.7,.5,C('#9a978e'),true);}
}
