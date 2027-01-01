// Zone republic: Dostyk avenue, piece 5 of 12: Satpaev street (z 2149) to Beryozovaya street (z 2446), 298 m.
// Both sides: the west side carries Dostyk 89, 89B, the low shops 89g / 2B / 2 and the slabs of 3; the east side is the fenced park of the Palace of Schoolchildren (124).
// Sources, looked at only: KartaView drives 6315993 (7 Nov 2022), 5986601 (26 Aug 2022), 7383977 (11 Jun 2023); OpenStreetMap 2026;
// Wikimedia Commons (Palace of Schoolchildren, 1 shot); 2GIS / Zoon / Tripadvisor pages for 89, 89g (BC Tanil, Denta-Service, Sapa), 2B (sports centre), 2 (Yard House, Tyubeteika).
// What no picture shows: upper floors and back yards behind the old elm canopy, the west facade of the slabs, the rear of 89B and 2B.
// Along the avenue data is written by z and metres from its middle, + = east; at() turns that into a place. Format: README.md here.
import {road,C,PALE,WHITE,STEEL,DARK,NIGHT,tools} from './republic-parts.js';
import {bench,bin,sign} from './street-kit.js';
const AX=[[339.1,2148.8],[340.7,2166.1],[353.1,2297.9],[356.1,2333.1],[361.9,2401.9],[366.7,2452.8],[371.2,2480.3]];
const{at}=road(AX);

// ---------------------------------------------------------------- houses
// The main house of 89 and the 5-storey block on Satpaev are described in republic-dostyk-north.js; the looks below are the measured ones for this piece.
export const houses=[
 [280,2233,{lv:4,kind:3,k:0,sd:.8,wall:'#b3ad9f',h:13.7,shape:0,roof:'#737373'}], // 89B, four storeys behind 89 (OSM; hidden by trees on the avenue)
 [326,2341,{lv:1,kind:4,k:15,sd:.3,wall:'#dedbd2',h:4.2,shape:0,roof:'#7b5a4a'}], // 89g, retail annex of BC Tanil: pale walls, dark red parapet (KartaView 2023)
 [305,2372,{lv:1,kind:4,k:15,sd:.35,wall:'#d7d3ca',h:4.2,shape:0,roof:'#747579'}], // rear low wing of BC Tanil
 [305,2400,{lv:1,kind:4,k:15,sd:.35,wall:'#d8d5cc',h:4.2,shape:0,roof:'#707174'}], // 2B, universal sports complex (OSM 1 floor, Tripadvisor)
 [272,2428,{lv:2,kind:4,k:4,sd:.5,wall:'#d8cdb6',h:7.4,shape:0,roof:'#6f7173'}], // 2, two-storey house of Yard House and Tubeteika (OSM; north file had it as a slab by mistake)
 [293,2441,{lv:9,kind:3,k:2,sd:.62,wall:'#c9baa0',h:29.4,shape:0,roof:'#7d7f80'}] // 3, cream nine-storey panel slab seen above the trees at the end (KartaView 2023, OSM)
];

// ---------------------------------------------------------------- the ground and what stands on it
/** yellow edge line along the west kerb, as on every summer frame; broken at the crossing and the parking mouth */
const edge=(z0,z1,o=-6.15,w=.13)=>{const a=at(z0,o),b=at(z1,o),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),+((b[0]-a[0])/l).toFixed(4),+((b[1]-a[1])/l).toFixed(4),+l.toFixed(2),w,1,0]};
export const marks=[edge(2172,2297.9),edge(2300,2328),edge(2338,2401.9),edge(2403,2443)];

/** benches and litter bins along the park path on the east side: places from OpenStreetMap, all looking at the path */
export const things=[
 bench([360.8,2192.3],86),bench([361.1,2195.3],94),bin([360.9,2193.8],0),
 bench([363.5,2233.2],88),bench([363.6,2236.0],92),bin([363.6,2234.5],0),
 bench([365.6,2261.0],85),bench([366.0,2264.4],95),bin([365.6,2262.9],0),
 bench([366.6,2280.8],87),bench([367.2,2286.3],93),bin([366.9,2283.6],0),
 bench([376.1,2366.8],90),bench([376.0,2372.8],90),bin([375.7,2368.9],0),
 bin([379.2,2410.6],0)
];

// ---------------------------------------------------------------- the picture
const GREEN=C('#1f5b3a'),REDROOF=C('#7b5a4a'),SHUTTER=C('#cfcdc5'),SHUTTER_DARK=C('#9b9a95'),PLINTH=C('#a8a59d'),CHOCOLATE=[.032,.028,.026];
export function draw(kit){
 const{S,X,Z,here,y,box:B,rod}=kit,{wall,faces,post,loc,quad}=tools(kit);
 // ---- 89g: a low retail annex in front of the four-storey business centre: pale closed shutters in bays, deep green fascia, dark red parapet
 if(here(326,2341))for(const W of faces(326,2341,8,(x,z,N)=>N[0]>-.2)){
  const n=Math.max(1,Math.round(W.L/3.7)),b=W.L/n;
  W.B(S.trim,W.L/2,.14,.04,W.L,.28,.08,PLINTH);
  for(let i=0;i<n;i++){const u=(i+.5)*b;
   W.B(S.met,u,1.42,.06,b-.36,2.45,.07,SHUTTER);
   W.B(S.met,u,2.69,.10,b-.30,.07,.10,SHUTTER_DARK);
   for(let k=1;k<4;k++)W.B(S.met,u,.15+k*.62,.105,b-.40,.022,.03,C('#aaa8a1'));
  }
  W.B(S.met,W.L/2,3.34,.14,W.L,.72,.16,GREEN);
  W.B(S.trim,W.L/2,3.75,.12,W.L,.10,.20,C('#dedbd2'));
  W.B(S.trim,W.L/2,4.02,.10,W.L+.16,.30,.34,REDROOF);
  if(W.n[0]>.8)sign({S},W,W.L*.56,4.8,3.34,{text:'СТОМАТОЛОГИЯ',color:C('#1f5b3a'),height:.44,offset:.23,depth:.07});
 }
 // ---- 2B: the single-storey sports hall behind the trees: pale wall, dark plinth, a high ribbon of windows, pale cornice
 if(here(305,2400))for(const W of faces(305,2400,8,(x,z,N)=>N[0]>.8)){
  W.B(S.trim,W.L/2,.35,.06,W.L,.55,.12,PLINTH);
  const n=Math.max(2,Math.round(W.L/3.6)),b=W.L/n;
  for(let i=0;i<n;i++){const u=(i+.5)*b;W.G(u-b*.33,u+b*.33,2.05,3.28,NIGHT,.06,S.met);W.B(S.met,u,1.92,.14,b*.6,.10,.18,C('#c9c6bd'))}
  W.B(S.trim,W.L/2,3.74,.10,W.L+.1,.22,.3,C('#d2cfc6'));
 }
 // ---- the white vaults over the cars at 2409-2421: the road end is a white arch with the blue plaque of the car park
 for(const z of[2412.2,2418]){const p=at(z,-22.4);if(!here(...p))continue;const q=at(z+1,-22.4),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),n=8,P=(k,e)=>{const a=Math.PI*(.06+.88*k/n),u=-Math.cos(a)*2.9;return[p[0]-X+tx*u+tz*2.92,Y+1.5+Math.sin(a)*2.3+e,p[1]-Z+tz*u-tx*2.92]};
  for(let k=0;k<n;k++){const a=P(k,.1),b=P(k+1,.1);quad(S.trim,[a[0],Y,a[2]],[b[0],Y,b[2]],b,a,[tz,0,-tx],WHITE)}
  const c=P(n/2,.15);
  B(S.met,c[0],Y+2.35,c[2],tx,tz,1.35,1.25,.09,[.03,.17,.45],true);
 }
}
