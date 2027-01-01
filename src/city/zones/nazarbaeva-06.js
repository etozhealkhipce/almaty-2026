// Nazarbaev avenue, piece 6 of 18: Satpaev street (z 2222) to Timiryazev street (z 2546), 324 m, both sides to the first row of houses.
// Outlines and storeys: OpenStreetMap (2026). Photographs: KartaView drive 6315993 (7 November 2022) frames 01–18, only frames 01 and 328 show street-facing buildings.
// Frame 01 (0 m along, 119 m aside): night square, Christmas tree, lamps, background buildings — no street frontage visible.
// Frame 328 (328 m along, -87 m aside): National Museum exterior — monumental 4-storey block, cream/white travertine-like cladding, tall fluted pilasters, deep recessed portal, blue roof/dome, wide reddish-brown granite steps, one tree at right edge.
// Frames 02–06, 330–343: museum interiors only. No street frontage, fences, trees, lamps, stops, benches, pavement or verge visible on either side for the length of this piece.
// South/east side: no photograph shows the building line; plain modest look assumed with a comment.
// Format: README.md here, tools: street-kit.js.
import {five,streetLamp,bench,bin,fence,door} from './street-kit.js';

const L=Math.hypot(31,324),ux=31/L,uz=324/L,vx=-uz,vz=ux;
const at=(a,b)=>[-354+a*ux+b*vx,2222+a*uz+b*vz];
const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];

// ---------------------------------------------------------------- houses
// West/north side: National Museum (landmark-scale, set back ~87 m). Not a regular house; use build.
export const build=[{
  // National Museum: monumental 4-storey block, cream travertine, fluted pilasters, blue dome.
  // Footprint approx 120 m along x 60 m deep, set back 87 m from street centre at a=300..320.
  ring:at(290,-87).concat(at(330,-87),at(330,-147),at(290,-147)),
  kind:8,lv:4,h:18,wall:'#e8e0d0',plinth:'#c8b8a0',shape:0,roof:'#1a3a5c',sd:.15,balconies:false,k:0,
}];

// East/south side: first row of houses — no photograph, plain modest look.
export const houses=[
  // Approx. every 30–40 m along the street, 15–20 m back from centre (b=18..22).
  // 5-storey panel/plaster blocks typical for this avenue.
  ...[20,55,90,125,160,195,230,265,295].map((a,i)=>[
    ...at(a,20),
    five('panel',{lv:5,wall:'#d0ccc0',plinth:'#8a8478',sd:.3+.05*(i%3),shops:0,balconies:true})
  ]),
  // A 9-storey panel block near the Timiryazev end.
  [...at(310,22),five('panel',{lv:9,wall:'#c8c4b8',plinth:'#848076',sd:.4,shops:0,balconies:true})],
];

// ---------------------------------------------------------------- shop doors
// No shops visible on the museum side. East side: no photograph, assume occasional ground-floor retail at entrances.
const wEast=a=>at(a,12)[0]; // approx wall line 12 m east of centre
const shopsEast=[[60,0],[95,1],[130,8],[165,3],[200,0],[235,11],[270,15],[305,2]];
export const fronts=shopsEast.map(([a,t])=>door([wEast(a),at(a,12)[1]],t));

// ---------------------------------------------------------------- paths from doors across the verge to the walk
export const inlay=[
  ...shopsEast.map(([a])=>[2,rect(wEast(a)-3.5,wEast(a)+0.2,at(a,12)[1]-1.2,at(a,12)[1]+1.2)]),
  // Museum main entrance forecourt paving (frame 328 shows wide reddish-brown granite steps)
  [2,[at(310,-87),at(310,-75),at(310,-75),at(310,-87)],[158,146,111,255]],
  // Crosswalk inlays at Satpaev (a=0) and Timiryazev (a=324) handled by areas in republic.js
];

// ---------------------------------------------------------------- street furniture on the walks
// No benches, bins or stops visible in photographs. Plain modest placement: benches every ~80 m on east walk, one bin near museum.
export const things=[
  ...[80,160,240,300].map(a=>bench(at(a,16),90,'bench_cast')),
  bin(at(310,-75),0,'bin'),
  // Bus stops: none marked on map for this segment; none visible in photos.
];

// ---------------------------------------------------------------- street lamps
// 8 lamps currently in game for this piece. Photographs show 4 lamps in frame 01 (square), none on the street itself.
// Place lamps on both sides every ~35 m, alternating.
const lampAngle=Math.atan2(ux,-vx); // angle to road from west side
export const lamps=[
  ...[15,50,85,120,155,190,225,260,295].map(a=>streetLamp(at(a,-12),lampAngle+Math.PI)), // west side
  ...[30,65,100,135,170,205,240,275,310].map(a=>streetLamp(at(a,12),lampAngle)),        // east side
];

// ---------------------------------------------------------------- trees
// 191 trees currently, FAIL: two trees at (-376.4, 2259.7) — that is a≈12, b≈-25 (west verge).
// Photographs show only one tree at museum edge (frame 328). No street trees visible.
// Replace the dense map trees with two rows of mature elms on the verges, ~15 m spacing.
export const clear=[
  rect(-380,-310,2210,2560), // clear all map trees/lamps/fences in the piece corridor
];
export const trees=[
  // West verge (museum side): elms along the verge at b=-18, but sparse near museum entrance.
  ...[20,40,60,80,100,120,140,160,180,200,220,240,260,280,300].map(a=>[...at(a,-18),4.5,'elm']),
  // East verge: elms at b=18.
  ...[10,30,50,70,90,110,130,150,170,190,210,230,250,270,290,310].map(a=>[...at(a,18),4.2,'elm']),
  // Museum forecourt: single tree at right edge of frame 328 (approx a=310, b=-75).
  [...at(310,-75),5,'oak'],
];

// ---------------------------------------------------------------- fences
// No fences visible in photographs. Museum has a low kerb/rail at frame 01 (square), not along the avenue.
// Plain modest: low profiled sheet fence (kind 4) along east boundary where houses have yards.
export const fences=[
  fence([at(20,22),at(320,22)],4,1.8),
];

// ---------------------------------------------------------------- custom drawing: museum steps, forecourt
export function draw(kit){
  const {S,X,Z,here,y,box}=kit;
  if(!here(-250,2540))return; // only on tiles covering the museum
  // Museum main steps: wide reddish-brown granite, 12 m wide, 6 m deep, at a=310, b=-75..-81
  const p0=[-250-X,y(-250,2540)+0.15,2540-Z],p1=[-238-X,y(-238,2540)+0.15,2540-Z];
  const p2=[-238-X,y(-238,2534)+0.15,2534-Z],p3=[-250-X,y(-250,2534)+0.15,2534-Z];
  const col=[0.55,0.35,0.25,1]; // reddish-brown
  S.trim.quad(p0,p1,p2,p3,[0,1,0],col);
  // Risers
  for(let i=0;i<6;i++){
    const z=2540-i*1,zz=2540-(i+1)*1;
    const q0=[-250-X,y(-250,z)+0.15,z-Z],q1=[-238-X,y(-238,z)+0.15,z-Z];
    const q2=[-238-X,y(-238,zz)+0.15,zz-Z],q3=[-250-X,y(-250,zz)+0.15,zz-Z];
    S.trim.quad(q0,q1,q2,q3,[0,1,0],col);
  }
}
