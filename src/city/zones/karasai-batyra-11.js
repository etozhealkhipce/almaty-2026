// Zone circus: Karasai batyr street from Baizakov west to Uraza Isaev, both sides, 279 m. Outlines, addresses, storeys: OpenStreetMap (November 2026).
// Looks only looked at: Esri World Imagery of 2026 (roofs, drives, parking, yards), KartaView drive 4730361 of 9 March 2022 (through the Baizakov corner),
// the photograph of music school 3 on muz-shkola3.kz (published 2022) and its 2025 gallery, Archcode's undated view of the same school,
// the project page of the ATS and directories for 155 and 157. No ground picture was found of the street fronts of 155, 134, 134A, the two-storey house behind 155
// or the houses in the yard; their walls and windows follow the series of their years. Roofs, kerbs, walks: Esri and the map; the map's ditches at the kerbs are absent from all pictures.
// a = metres west of the middle of Baizakov, c = metres north of the chord to Isaev: at(a, c). The map's Karasai (street 244) runs 10 m wide, one way west, three lanes; its walks lie at c 6..8 (north) and -15..-17 (south), a second kerb walk at -10..-12.
// On no picture: the north wall of 155 behind its trees, the full fronts of 134 and 134A, the yard side of the school, the west end of 134A, the one-storey house at the Isaev corner.
import {C,r2} from './republic-parts.js';
import {five,streetLamp,fence,walls,streetObjects,roadSign,signalPost,roadPaint,displayWindow,gatePost,tinFence,guardBooth} from './street-kit.js';
import {unhang} from './opera-kit.js';
const L=Math.hypot(278,27),A=[-3340,1072],U=[-278/L,27/L],N=[-U[1],U[0]];
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p));
const strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]);

// ---------------------------------------------------------------- houses
export const houses=[
 // 155 Baizakov / Karasai: five storeys of the ATS and offices, light wall with a close rhythm of piers, low red-brown hipped roof
 [...at(43.4,32.8),{lv:5,kind:4,k:7,sd:.44,wall:'#d7d0bf',h:16.6,shape:1,roof:'#8a493b',plinth:C('#6c665c'),balconies:false,shops:0}],
 // two storeys in the yard behind it, wide grey-green flat roof
 [...at(102.6,43),{lv:2,kind:4,k:4,sd:.56,wall:'#cfc8b7',h:8.1,shape:0,roof:'#7d9087',plinth:C('#716c62'),balconies:false,shops:0}],
 // 155/1: one storey of light plaster, brown gable, dark doorway
 [...at(130.6,18.9),{lv:1,kind:5,k:13,sd:.42,wall:'#d7cfbe',h:4.3,shape:2,roof:'#6f4b3b',plinth:C('#80786c'),balconies:false,shops:0}],
 // 157: the gymnasium, three storeys of light plaster under a long red gable, the link and the second block behind it
 [...at(200,42),{lv:3,kind:8,k:8,sd:.5,wall:'#d8cdba',h:11.1,shape:2,roof:'#903d30',plinth:C('#7e766a'),balconies:false,shops:0}],
 [...at(234.2,68.4),{lv:3,kind:8,k:8,sd:.58,wall:'#d2c7b4',h:10.7,shape:2,roof:'#943f33',plinth:C('#777064'),balconies:false,shops:0}],
 [...at(219.5,55.2),{lv:1,kind:4,k:8,sd:.5,wall:'#d6ccba',h:4.2,shape:1,roof:'#8d4437',plinth:C('#7f776b'),balconies:false,shops:0}],
 // the low private house at the Isaev corner
 [...at(272,38.1),{lv:1,kind:5,k:13,sd:.5,wall:'#ccc6b8',h:3.7,shape:1,roof:'#6f7776',plinth:C('#8a8478'),balconies:false,shops:0}],
 // Baizakov 223: the long five-storey block on the corner, light tile, dark high plinth, brown roof; its trade faces Baizakov
 [...at(24.5,-99),{lv:5,kind:3,k:0,sd:.33,wall:'#cac2b3',h:16.5,shape:1,roof:'#6b5243',plinth:C('#59554f'),balconies:true,shops:0}],
 // 134: five storeys, a pale ribbed metal roof, behind the trees
 [...at(95.3,-39.2),five('plaster',{wall:'#c9c1b1',h:16.2,sd:.44,shape:1,roof:'#9ea39c',plinth:'#7c756b',balconies:true,shops:0})],
 // 134A behind it, 1985: the same years, other plaster and roof
 [...at(101.8,-77.8),five('plaster',{wall:'#bdb7a9',h:16.1,sd:.67,shape:1,roof:'#989f9c',plinth:'#746e65',balconies:true,shops:0})],
 // music school 3, 140: the east block with large windows, the low central block with the portal, the west wing with a band of windows, the link and the rear block
 [...at(192,-55.8),{lv:3,kind:8,k:4,sd:.5,wall:'#dacdbf',h:10.5,shape:0,roof:'#7c8f88',plinth:C('#8b8378'),balconies:false,shops:0}],
 [...at(222.6,-69),{lv:2,kind:8,k:4,sd:.6,wall:'#dccfc2',h:8.4,shape:0,roof:'#985849',plinth:C('#847c72'),balconies:false,shops:0}],
 [...at(245.4,-52.8),{lv:2,kind:8,k:12,sd:.52,wall:'#d7cabc',h:8.6,shape:0,roof:'#878682',plinth:C('#7f786e'),balconies:false,shops:0}],
 [...at(234.3,-53.8),{lv:1,kind:4,k:8,sd:.5,wall:'#d4c9b7',h:4.3,shape:1,roof:'#8e5546',plinth:C('#81796d'),balconies:false,shops:0}],
 [...at(244.2,-88.1),{lv:2,kind:8,k:4,sd:.55,wall:'#cfc5b4',h:7.8,shape:0,roof:'#8a8d88',plinth:C('#80796f'),balconies:false,shops:0}]];

// ---------------------------------------------------------------- the ground
// Parking pockets between the kerb trees of the north side; the pauses round the trunks stay grass with their trees
const BAYS=[[20.0,25.3,5.85],[29.9,36.5,5.85],[55.5,61.2,5.85],[63.2,70.4,5.85],[72.4,79.1,5.85],[89.8,96.7,5.85],[107.8,113.7,5.85],[133.6,138.8,4.85],
 [181.0,196.5,4.85],[198.5,205.9,4.85],[207.9,214.4,5.85],[216.4,222.8,5.85],[224.8,232.2,5.85],[241.9,248.2,5.85],[250.2,256.0,5.85]];
export const wide=BAYS.map(([a0,a1,c1])=>strip(a0,a1,2.4,c1));
const GRASS=[[20.0,116.0,2.6,5.9],[116.0,139.0,2.6,4.9],[170.0,205.0,2.6,4.9],[205.0,258.0,2.6,5.9],[256.0,263.0,2.6,4.9],
 [18.0,38.0,-9.8,-7.1],[44.0,140.0,-9.8,-7.1],[168.0,198.0,-9.8,-7.1],[228.0,262.0,-9.8,-7.1]];
export const inlay=[
 // the map's ditches along both kerbs gave way to grass (no open channel on any picture)
 ...GRASS.map(([a0,a1,c0,c1])=>[0,strip(a0,a1,c0,c1),null,true]),
 // paths to the doors of 155, the yard house, 155/1 and the gymnasium, and from the gates of music school 3
 [2,strip(48.2,50.8,7.8,18.2),null,true],
 [2,strip(101.0,103.6,7.8,24.6),null,true],
 [2,strip(129.45,130.85,6.8,11.6),null,true],
 [2,strip(161.4,164.2,40.4,43.4),null,true],
 [2,strip(220.8,223.4,-41.9,-17.8),null,true],
 [2,strip(254.7,256.5,-34.6,-17.8),null,true]];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // the school yard of 140 between the wall and the walk: elms and oaks of uneven height, kept clear of the two paths
 [158.0,-21.5,11.0,'elm'],[165.5,-22.7,13.8,'street'],[173.0,-23.4,9.0,'elm'],[181.0,-29.2,12.2,'oak'],[188.0,-21.8,14.8,'street'],
 [195.0,-27.8,10.2,'elm'],[204.0,-21.6,12.8,'street'],[211.0,-29.6,8.6,'elm'],[228.5,-24.6,13.0,'street'],[236.8,-27.2,10.4,'elm'],
 [247.6,-22.2,14.0,'elm'],[250.4,-29.4,9.8,'elm'],[261.4,-22.0,11.6,'elm']];
export const trees=TREES.map(([a,c,h,k])=>[...at(a,c),h,k]);
export const lamps=[
 ...[[88.0,3.5,1.5],[207.4,3.2,1.5],[48.0,-8.2,4.62],[236.2,-8.4,4.62]].map(([a,c,g])=>streetLamp(at(a,c),g))];
/** the low dark fence of music school 3 behind the far walk, open at the main gate and the side wicket */
export const fences=[
 fence(ring([155.0,-18.35],[220.8,-18.35]),0,1.15),
 fence(ring([223.4,-18.35],[254.7,-18.35]),0,1.15),
 fence(ring([256.5,-18.35],[263.8,-18.35]),0,1.15)];
/** cars in the pockets between the kerb trees, facing west with the one-way road */
const car=(a,c,t=0)=>[...at(a,c),...U.map((u,i)=>+(u+N[i]*t).toFixed(4))];
export const cars=[[22.65,4.15],[33.2,4.15],[58.3,4.15],[66.8,4.15],[75.8,4.15],[93.2,4.15],[110.8,4.15],[136.2,3.65],
 [183.6,3.65],[188.9,3.65],[194.0,3.65],[202.2,3.65],[211.1,4.15],[219.6,4.15],[228.5,4.15],[245.0,4.15],[253.1,4.15]].map(([a,c],i)=>car(a,c,.03*Math.sin(i*1.7)));
const {patch,crack}=roadPaint(at);
export const marks=[
 ...[[27,-1.4,5.2,1.6,.33],[57,1.2,4.4,1.3,.35],[75,-3.0,3.6,1.8,.3],[98,-2.2,5.8,1.4,.34],[126,1.0,4.0,1.6,.32],[166,-2.8,4.6,1.3,.35],[193,-1.0,5.4,1.7,.31],[217,-3.4,3.2,1.5,.36],[241,-1.2,5.0,1.4,.33]].flatMap(p=>patch(...p)),
 ...[[[34,1.8],[34.5,-.6],[34,-3.2],[34.6,-5.6]],[[72,-2.0],[77.4,-1.4],[82,-2.2]],[[120,1.4],[120.6,-1.2],[119.8,-4.8]],[[176,-1.6],[181.4,-1.0],[186,-1.8]],[[232,-3.2],[237.4,-2.6],[242,-3.4]]].flatMap(crack)];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={
 // 155 Baizakov north wall? not drawn; S0 Baizakov 223 north and east walls
 s0n:on([24.5,-100],[17.4,-22.5],[31.6,-22.5]),
 s0e:on([24.5,-100],[17.4,-175.8],[17.4,-22.5]),
 // music school 3, the north wall of the central block with the portal
 s3:on([222,-70],[215.6,-46.2],[228.2,-46.1])};
const STONE=C('#d8cbbd'),STONE_D=C('#c2b6a6'),IRON=C('#2a2c2e'),GLASS=[.055,.08,.115];
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- Baizakov 223: dark high plinth, dark frames and glazing of the shops along Baizakov
 {const W=wall('s0n');if(W)W.B(S.trim,W.L/2,.85,.06,W.L,1.7,.14,C('#5f5a53'))}
 {const W=wall('s0e');if(W){unhang(kit,W,[[W.L-18,1.8,36,3.6]]);W.B(S.trim,W.L/2,.8,.06,W.L,1.6,.14,C('#625d56'));
  const trades=['food','showcase','salon','office','food','showcase'];for(let i=0;i<6;i++)displayWindow(kit,W,W.L-4-i*6,3.55,{trade:trades[i],frame:C('#3c3630')})}}
 // ---- 155/1: the tin fence along the street, its panels and the gaps of the map
 const segs=[[111.9,115.4],[116.9,120.1],[121.4,124.9],[126.4,129.4],[130.9,134.1]];
 segs.forEach(([a0,a1],i)=>tinFence(place,a0,a1,8.65,{h:1.9,color:C('#8d938e'),side:-1,seed:i*3+2}));
 // ---- the gate and wicket posts of music school 3, the guard booth to the right of the main gate
 for(const[a,c]of[[220.8,-18.35],[223.4,-18.35],[254.7,-18.35],[256.5,-18.35]])gatePost(place(a,c),C('#3d423e'),.32,1.45);
 {const q=place(226.8,-20.0);if(q)guardBooth(q,{size:1.9,h:2.45,wall:C('#c7c0b0'),roof:C('#6a5145')})}
 // ---- music school 3, the street portal of the central block: pale stone frame, dark glazing in a metal grid,
 // a broad slab on piers with slatted soffit, a raised platform, stairs with stone parapets and iron handrails
 const W=wall('s3');
 if(W){
  const u0=6.4;
  unhang(kit,W,[[u0,3.4,9.4,6.8]]);
  W.B(S.trim,u0,3.3,.05,8.6,6.6,.12,STONE);
  W.B(S.gl,u0,3.70,.12,6.2,4.95,.08,GLASS);
  for(const du of[-2.07,-1.035,0,1.035,2.07])W.B(S.met,u0+du,3.70,.19,.09,4.95,.10,IRON);
  for(const dh of[1.35,2.9,4.4,5.9])W.B(S.met,u0,dh,.19,6.2,.09,.10,IRON);
  for(const s of[-1,1])W.B(S.met,u0+s*1.05,1.85,.2,.07,2.1,.11,C('#3a3633'));
  for(const du of[-4.0,4.0])W.B(S.trim,u0+du,3.4,.45,.72,6.8,.9,STONE);
  W.B(S.trim,u0,6.55,1.05,8.4,.5,2.3,STONE);
  for(let i=0;i<=12;i++)W.B(S.trim,u0-3.9+i*.65,6.22,1.02,.09,.10,1.9,C('#9b9082'));
 }
 const q=place(222,-46.15);
 if(q){const top=1.12;
  q.B(S.trim,0,.95,top/2,7.8,top,1.5,STONE_D,false);
  const d=2.3/7;
  for(let i=0;i<7;i++){const h=top*(6-i)/7,v=1.7+(i+.5)*d;q.B(S.trim,0,v,h/2,7.6,h,d+.02,STONE_D,false)}
  for(const u of[-3.9,3.9]){
   q.B(S.trim,u,.95,(top+.92)/2,.34,top+.92,1.7,STONE_D,false);
   for(let i=0;i<7;i++){const h=top*(6-i)/7,v=1.7+(i+.5)*d;q.B(S.trim,u,v,(h+.92)/2,.34,h+.92,d+.02,STONE_D,false)}
   q.rod(S.met,[u,.88,top+1.0],[u,4.05,.95],.035,C('#3a3633'));
  }}
 // ---- signs: crossing at Chokina and Isaev, traffic lights on the two west corners of Baizakov
 for(const[a,c,g]of[[155.6,3.2,1],[155.8,-9.4,-1],[268.6,4.4,1],[268.6,-7.5,-1]])roadSign(place(a,c),{h:2.6,w:.72,g});
 signalPost(place(14.2,4.9),{side:-1,foot:C('#d9a51c')});
 signalPost(place(13.6,-7.2),{side:1,foot:C('#d9a51c')});
}
