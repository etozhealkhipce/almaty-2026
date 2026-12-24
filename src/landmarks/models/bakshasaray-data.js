// Bakshasaray, the palace for receptions behind the garden of Atakent. Outlines © OpenStreetMap contributors, ODbL (way 208913543 and its parts)
/** middle of the front in city coordinates and its turn. Everything below is in the frame of the front: u to the east along it, v to the south, away from the garden */
export const BK=[-3803.3,3846.4],TURN=.0947;
/** heights over the ground in front of the door: terrace, foot of the entablature and top of the cornice of the front block, the same of the hall */
export const T=3.8,E0=14.6,E1=17.9,H0=12,H1=13.9;
/** the front block with its bow, the hall behind it, the low annexes [u0,v0,u1,v1,height of the roof, glass] */
export const FRONT=[[-20.09,0],[-7.65,0],[-2.6,-4],[2.6,-4],[7.65,0],[20.09,0],[20.09,15.67],[-20.09,15.67]],HALL=[[-13.6,15],[14,15],[14,84.3],[-13.6,84.3]],
 LOW=[[-13.6,84.3,14,88.2,6.7,0],[14,47,25.4,88,6.4,0],[14,15.7,20,31,5.6,1],[14,31,20,42,5.4,0]];
/** the terrace: round the front, with a balcony over the door, and on along the west side of the hall. In the east it ends in a rounded balcony, seen on the satellite picture only */
export const DECK=[[-23.7,-2.4],[-5.3,-2.4],[-5.3,-7],[-2.2,-7.6],[0,-7.75],[2.2,-7.6],[5.3,-7],[5.3,-2.4],[23.7,-2.4],[23.7,10.6],[23.2,12.7],[21.9,14.1],[20.4,14.5],[-12,14.5],[-12,84],[-19.8,84],[-19.8,56],[-21.9,56],[-23.15,55.65],[-24.05,54.75],[-24.4,53.5],[-24.05,52.25],[-23.15,51.35],[-21.9,51],[-19.8,51],[-19.8,20.5],[-20.4,18.6],[-21.7,17.3],[-23.7,16.6]];
/** the two stairs of the front, one the mirror of the other: a flight along the front, a landing, a flight to the north */
export const LAND=[[-15.9,-10.9],[-13.4,-10.9],[-9.71,-7.1],[-9.71,-4.5],[-15.9,-4.5]],UP={n:16,d:.294},DOWN={n:9,d:.3};
/** rings that stop a wheel: the terrace, the stairs, the hall, the annexes */
export const WALLS=[DECK,...[1,-1].map(s=>{const P=[[-15.9,-13.4],[-13.4,-13.4],[-13.4,-10.9],[-10,-7.1],[-5.3,-7],[-5.3,-2.4],[-15.9,-2.4]].map(p=>[p[0]*s,p[1]]);return s>0?P:P.reverse()}),[[-22.2,45.6],[-19.8,45.6],[-19.8,61.4],[-22.2,61.4]],HALL,[[-13.6,84],[25.4,84],[25.4,88.2],[-13.6,88.2]],[[13,47],[25.4,47],[25.4,86],[13,86]],[[13,14],[20,14],[20,42],[13,42]]];
/** all that the map of the game has here */
export const ROOM=[[-26,-14],[26,-14],[26,16],[26.6,44],[26.6,89.4],[-15,89.4],[-20.6,85],[-25.6,62],[-25.6,17]];
/** the ground between the garden and the palace, asphalt without a tree: ring in city coordinates; pavers in front of the door and two small lawns beside the stairs, in the frame of the front. PROM = the promenade west of the garden, where the random trees of the tile go as well */
const C=Math.cos(TURN),S=Math.sin(TURN),out=P=>P.map(([u,v])=>[BK[0]+u*C+v*S,BK[1]-u*S+v*C]);
export const LAWNS=[[[-23.6,-8.6],[-16.4,-8.6],[-16.4,-2.5],[-23.6,-2.5]],[[16.4,-8.6],[23.6,-8.6],[23.6,-2.5],[16.4,-2.5]]],DOOR=[[-12.6,-13.8],[12.6,-13.8],[12.6,-7.4],[5.2,-7.2],[-5.2,-7.2],[-12.6,-7.4]];
export const FORE=[[-3842.5,3838],[-3841,3826],[-3831.5,3826],[-3829,3829.8],[-3809,3834.2],[-3794,3831.2],[-3780.5,3825.5],[-3776,3828],[-3777,3838],...out([[24.6,-8.6],[16.4,-8.6],[16.4,-2.6],[-16.4,-2.6],[-16.4,-8.6],[-24.4,-8.6],[-24.4,2]]),[-3833,3849]],PROM=[[-3843,3790],[-3834.6,3790],[-3830.6,3829.5],[-3826,3834],[-3843.4,3839]];
