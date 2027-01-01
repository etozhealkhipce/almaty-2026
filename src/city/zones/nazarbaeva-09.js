// Nazarbaev from Snegina to the south side of the Al-Farabi interchange.
// Keep the mapped walks, service entries and the neighbouring museum forecourt.
import {O} from './kit.js';
import {five,modern,roadSign,signalPost,stalin,streetObjects} from './street-kit.js';

const office=(lv,h,wall,k=5)=>({lv,h,wall,k,kind:4,sd:.48,shape:0,bare:true});

export const houses=[
 // The two houses have two rows of windows, not the three levels in the tile.
 // Tengrinews and the district akimat (October 2026): restored ochre and old pink plaster.
 [-295.4,3157.6,O('#d1a342',{h:7.1,roof:'#585952'})],
 [-329.8,3158.8,O('#ac8070',{h:7.2,sd:.71,roof:'#605b54'})],
 [-331.8,3214,five('plaster',{h:16.9,sd:.45,wall:'#a89d8b',shape:1,roof:'#62615c'})],
 // No. 245 after the August 2026 replastering: two storeys, moulded window surrounds and a dark hip roof.
 [-280.5,3296,stalin({lv:2,h:7.3,sd:.55,wall:'#e5e0d4',plinth:'#686358',roof:'#485058',balconies:false})],
 // Retain the mapped entrances and ground-floor use of the long slab.
 [-230,3197,five('panel',{h:17,sd:.8,wall:'#c0b9a6',shape:1,roof:'#77756d'})],
 // Sand-coloured residential wings behind the offices, seen from Al-Farabi (2025/26).
 [-195.9,3270.9,modern({lv:17,h:54.6,wall:'#b9a591',sd:.54,shops:0})],
 [-170.3,3273.8,modern({lv:15,h:48.4,wall:'#c5b29a',sd:.47,shops:0})],
 // Lower curved volume and taller blue-glass office, owner photos and Vlast (January 2026).
 [-214,3321,office(4,13.7,'#608795',12)],
 [-180,3343,office(11,35.8,'#5e839b')],
 // Dark office on the other side of the bridge; retain its mapped footprint and height.
 [-202,3470,office(4,13.7,'#515961',7)],
];

// Two map trunks intersect building footprints. Small cuts leave the verge and nearby lamps alone.
const trunk=(x,z)=>[[x-.28,z-.28],[x+.28,z-.28],[x+.28,z+.28],[x-.28,z+.28]];
export const clear=[trunk(-240.45,3188.3),trunk(-211.45,3480)];

// The paving at 245 runs from the end wall to the kerb, not just along the narrow map path.
// Stop at the yard path in the south. The inlay clips against the existing carriageway.
export const inlay=[[2,[[-267.35,3288.7],[-259,3288.05],[-257.5,3304.1],[-266.15,3304.9]]]];

// Chainage and offset from the baked zebra. Keep both poles north of its lowered kerb.
const U=[.09191,.99577];
const at=(a,b)=>[-250.25+U[0]*a-U[1]*b,3295.05+U[1]*a+U[0]*b];
export function draw(kit){
 if(!kit.here(-260,3292))return;
 const place=streetObjects(kit,at,U);
 signalPost(place(-5,9.65),{arm:.34,h:6.3,foot:[.055,.06,.065]});
 roadSign(place(-3.2,9.5),{h:2.75,w:.84});
}
