// Zone alfarabi: Dostyk avenue, piece 10 of 12: Kamenistaya street (a 0) to Zhamal Omarova street (a 292), both sides to the first line of houses.
// Sources, looked at only: KartaView drive 5986601 (26 Aug 2022, both directions of the strip), OpenStreetMap 2026 (outlines, storeys, addresses, fronts),
// city directories (2GIS / Zoon / Kn.kz / Krisha) for 109 (5 floors, brick, 1976-79), 109B (5 floors, restaurants and shops below), 248 (5 floors, brick, 10 entrances),
// 250 (Zhk Etyud, 9 floors, 2007, brick frame, office premises on the first floor) and 103/17a (4 floors, renewed in 2021).
// Both sides stand behind two rows of old broadleaf trees, so upper walls are seen in fragments and the ground floors are hidden on every frame.
// What no picture shows: the rear yards, 103/17a walls beyond its renewed end, the upper facade of the round bay of 250, the inner side of 248.
// Along the avenue P(a, o) gives a point: a metres from Kamenistaya, o metres to the west (right while riding south), negative to the east. Format: README.md here.
import {M} from './kit.js';
import {five,stalin,board,streetObjects,roadSign} from './street-kit.js';
const AX=[[758,3860.2],[777.7,3946.8],[781.2,3964],[804.4,4080.1],[807.7,4096],[818.2,4146]];
const SEG=[];let LEN=0;
for(let i=0;i+1<AX.length;i++){const dx=AX[i+1][0]-AX[i][0],dz=AX[i+1][1]-AX[i][1],l=Math.hypot(dx,dz);SEG.push({p:AX[i],ux:dx/l,uz:dz/l,s:LEN,l});LEN+=l}
/** a metres along the avenue from Kamenistaya, o metres to the west (negative = east) */
export const P=(a,o=0)=>{const d=Math.max(0,Math.min(LEN,a));let s=SEG[SEG.length-1];for(const q of SEG)if(d<=q.s+q.l){s=q;break}const t=d-s.s;return[+(s.p[0]+s.ux*t-s.uz*o).toFixed(2),+(s.p[1]+s.uz*t+s.ux*o).toFixed(2)]};

// ---------------------------------------------------------------- houses
const BRICK='#cfc3a8',PLINTH='#898175',SLAVE='#7d7772';
/** the brick five-storey house of 248: three sections of one long block, one street wall with shops on the ground floor */
const H248=sd=>({...five('brick',{wall:BRICK,plinth:PLINTH,sd,shops:2}),shape:1,roof:SLAVE});
export const houses=[
 // west: 109 (1976-79, brick, three entrances, white-framed enclosed loggias, shops below), 109B (long house of restaurants and shops below), 103/17a at the corner
 [730.4,3920.7,{...five('brick',{wall:'#d6ceb3',plinth:'#8b8174',sd:.32,shops:2}),shape:1,roof:SLAVE}],
 [756.6,4047.7,{...five('brick',{wall:'#c6b6a2',plinth:'#7e7468',sd:.55,shops:2}),shape:0,roof:SLAVE}],
 [748.6,4131.7,{...stalin({lv:4,wall:'#d6ceb3',h:14,sd:.4,plinth:'#8a8070',roof:'#7e5b4a'})}],
 // east: the three brick sections of 248 with shops below, then Zhk Etyud (250, 2007, nine floors on a rounded bay of eleven with a dome)
 [800.3,3892.4,H248(.22)],[810.9,3941.6,H248(.36)],[824.8,4000.1,H248(.48)],
 [848.3,4095.2,M(9,'#d9d6cc',.42,{h:29.4,kind:3,shape:0,roof:'#7b7b7b'})],
 [843,4106.4,M(11,'#d9d6cc',.42,{h:35.8,kind:2,shape:3,roof:'#7b7b7b',pass:true,balconies:false})]
];

// ---------------------------------------------------------------- what stands on the pavements
/** white cafe umbrellas and tables of the restaurants before 109B, irregular along the terrace and in the trees */
const TERRACE=[[126.4,22.5,25],[144.8,22.7,210],[166.2,22.4,95],[185.4,22.6,300],[209.6,22.5,145]];
export const things=TERRACE.map(([a,o,h])=>[...P(a,o),h,'terrace']);
/** the young conifers and clipped bushes along the west pavement, a few at a time with gaps, as on the drive */
const CONIFER=[[73,2.8],[82,3.4],[91,2.6],[109,4.0],[121,3.1],[130,2.7],[145,3.7],[157,2.9],[172,3.9],[199,3.0],[217,3.5],[232,2.7]];
const BUSH=[[79,1.2],[100,1.0],[115,1.4],[148,1.1],[163,1.3],[178,1.0],[208,1.5],[226,1.2]];
export const trees=[...CONIFER.map(([a,h])=>[...P(a,14.2),h,3]),...BUSH.map(([a,h])=>[...P(a,14.2),h,4])];
/** the street lamps missing on the map: two on the west side and one on the east, set back from the kerb as the others */
export const lamps=[[...P(60,9.0),6.08,1],[...P(172,9.0),6.08,1],[...P(104,-8.4),2.94,1]];
/** the tall yellow lightbox at the west corner before Zhamal Omarova: no brand, a plain hoarding of the city sheet */
export const boards=[[...P(278,14.2),168,2,2]];

// ---------------------------------------------------------------- signs
export function draw(kit){
 const place=streetObjects(kit,(a,o)=>P(a,o),[0.204,0.979]);
 // the crossing over the avenue at Kamenistaya, and the one with lights in the middle of the strip
 roadSign(place(1.5,9.5),{kind:'cross',h:2.6,w:.7,g:-1});
 roadSign(place(5.5,-9.5),{kind:'cross',h:2.6,w:.7,g:1});
 roadSign(place(93.2,9.5),{kind:'cross',h:2.6,w:.7,g:-1});
 roadSign(place(98.6,-9.5),{kind:'cross',h:2.6,w:.7,g:1});
 // the parking sign beside the parked row on the west kerb
 roadSign(place(130,9.5),{kind:'parking',h:2.6,w:.7,g:-1});
}
