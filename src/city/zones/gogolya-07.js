// Zone almaly: Gogol street from Seifullin avenue west to Masanchi street, both sides, 297 m (segment 7 of 18).
// Outlines, storeys, doors and yards: OpenStreetMap (February 2027). Looks, only looked at: survey sheets 1-3 and the aerial above.jpg supplied with the task; sheets 2-3 and the aerial cover 70-320 m, the first 70 m is read from sheet 1.
// Counted on the sheets: 139 nine storeys with a full-height glazed bay (map says three), 511 four storeys cream plaster with a grey ground floor, 116 four storeys cream with a classical cornice, 114 two storeys yellow-cream, thujas at its foot, the bus shelter near 270, poplars and lindens along both kerbs.
// On no picture: the yard sides of every house, the walls of the school 133 behind its car park (red sheet-metal roof and U-plan from the aerial), the courtyard house 114 k8 (low, green roof from the aerial), the west wall of 23/137 (grey flat block, three-part plan from the aerial). They keep plain modest looks. Signs carry general words and plain colours only, no trade marks.
// a = metres west from the middle of Seifullin avenue, b = metres north of the chord to Masanchi. Format: README.md here.
import {C} from './republic-parts.js';
import {stalin,fence,streetLamp,walls,streetObjects,roadSign,roadPaint,wallText} from './street-kit.js';
const A=[-1702,-29],B=[-1998,-1],L0=Math.hypot(B[0]-A[0],B[1]-A[1]),U=[(B[0]-A[0])/L0,(B[1]-A[1])/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres west from Seifullin, b = metres north of the chord to Masanchi */
export const at=(a,b)=>[r2(A[0]+U[0]*a+N[0]*b),r2(A[1]+U[1]*a+N[1]*b)];
const ring=(...P)=>P.map(p=>at(...p)),flat=(...P)=>ring(...P).flat(),strip=(a0,a1,b0,b1)=>flat([a0,b0],[a1,b0],[a1,b1],[a0,b1]);

// ---------------------------------------------------------------- houses
/** 511: four storeys of cream-beige plaster, grey ground floor, white frames, recessed balconies with iron rails, flat roof with a grey metal edge (sheet 1-2) */
const H511=stalin({lv:4,h:13.8,wall:'#ddd4c0',plinth:'#7b7974',shape:0,roof:'#989995',sd:.47,shops:0,balconies:true,kind:3});
/** 139: about nine storeys of cream plaster, full-height glazed bay, grey-white ground-floor cladding, flat roof, no balconies; the map still has three storeys (sheet 3) */
const H139={kind:4,lv:9,h:29.5,k:12,sd:.3,wall:'#d9cfbb',plinth:C('#85837d'),shape:0,roof:'#8a8b88',shops:0,balconies:false,bare:true};
/** 23/137: detached grey flat-roof block, two storeys on the map, plain walls; only its three-part plan and grey flat roof are read from the aerial */
const H137={kind:4,lv:2,h:8.0,k:15,sd:.3,wall:'#b9b9b3',plinth:C('#7c7b77'),shape:0,roof:'#6f7273',shops:0,balconies:false,bare:true};
/** 116: four storeys of cream plaster, white frames, classical cornice, flat grey roof with a small parapet, no balconies or shops (sheet 3) */
const H116=stalin({lv:4,h:13.6,wall:'#e1d4b7',plinth:'#7c7466',shape:0,roof:'#7d7f7c',sd:.44,shops:0,balconies:false,bare:true,kind:4});
/** 133: school in a U-plan with wings running north, hidden behind its car park; pale walls and red sheet-metal roof from the aerial, walls are a plain guess */
const H133={kind:8,lv:3,h:10.8,k:15,sd:.3,wall:'#d6c7a6',plinth:C('#7b7365'),shape:2,roof:'#8a3a30',shops:0,balconies:false,bare:true};
/** 114: long two-storey block set behind the trees, yellow-cream plaster, flat roof; parts are read only through branches (sheets 2-3, aerial) */
const H114={kind:4,lv:2,h:8.1,k:15,sd:.32,wall:'#d9c891',plinth:C('#7a7466'),shape:0,roof:'#77797a',shops:0,balconies:false,bare:true};
/** 114 k8: low courtyard block behind 511, green roof from the aerial, walls and storeys plain (map says two) */
const H114K={kind:4,lv:2,h:7.4,k:15,sd:.34,wall:'#c6c2b5',plinth:C('#78756d'),shape:0,roof:'#5f7c60',shops:0,balconies:false,bare:true};
export const houses=[
 // 511, 139, 23/137, 116 sit at the positions the map gives them; the other three are first row only in the aerial
 [-1739.7,16.2,H511],[-1942.6,-36.8,H139],[-1869.7,-41.2,H137],[-1945.5,22.7,H116],
 [-1795.1,-73.0,H133],[-1848.0,37.8,H114],[-1765.9,34.2,H114K]
];

// ---------------------------------------------------------------- the ground
/** a single map tree stands inside the block 511 */
export const clear=[flat([11.5,-29],[17,-29],[17,-35],[11.5,-35])];
const soil=(...q)=>[0,strip(...q),null,true],pave=(...q)=>[2,strip(...q),null,true];
export const inlay=[
 // the map has no footway on the north side, so lay one with the earth verges behind it
 // (tree belt 10-42, forecourt of 23/137 and 139, corner at Masanchi)
 pave(12,286,4.0,7.2),
 soil(16,50,7.2,15),soil(153,187,7.2,15.5),soil(206,272,7.2,16.5),soil(272,290,7.2,14),
 // the map leaves the south side after 208 m as bare asphalt: footway, tree strip and a path to the door of 116
 pave(208,288,-10.3,-12.8),
 soil(212,286,-12.8,-19.8),pave(244.6,249.4,-12.8,-21.4)
];

// ---------------------------------------------------------------- planting
const T=[
 // south row: tall bare poplars and lindens, gaps of the map filled, the large trunk at the kerb near 123
 [123,-11.6,18,1],[131,-11.8,16.5,1],[141,-12.0,15,1],[150,-11.8,16,'street'],[183,-11.9,15,1],[214,-11.8,16,1],
 // conical thujas at the foot of 114
 [160,-36.5,4.2,3],[163.5,-36.7,4.6,3],[167,-36.6,4.0,3],[170.5,-36.9,4.4,3],[174,-36.7,3.8,3],
 // north kerb row: dense poplars and lindens 214-272, thinner towards Masanchi
 [227,5.7,13,'elm'],[248,5.6,14,'oak'],[284,5.6,17,1],[293,5.8,15,'elm']
];
export const trees=T.map(([a,b,h,k])=>[...at(a,b),h,k]);

// ---------------------------------------------------------------- lamps, fences, things, cars, wires
export const lamps=[
 // north: poles about 80 and 110, curved-arm poles through 214-290 with 25-30 m spacing
 ...[82,113,212,261,289].map(a=>streetLamp(at(a,4.2),1.5)),
 // south: the pole near 140 (map has 84, 114, 195, 270)
 streetLamp(at(137.5,-10.6),4.6)
];
export const fences=[
 // low grey plinth walls at the base of 511, 116 and 139, with gaps at the doors
 fence(ring([18,-19.6],[46,-20.3]),1,.55),fence(ring([52,-20.2],[81,-20.7]),1,.55),
 fence(ring([214,-20.0],[243,-20.2]),1,.6),fence(ring([251,-20.1],[280,-20.2]),1,.6),
 fence(ring([207,17.0],[235,17.6]),1,.55),fence(ring([243,17.2],[270,16.8]),1,.55)
];
/** bus stop of the map near 236 moved to the shelter seen near 270 (sheet 3) */
export const moveStops=[[...at(236,-11),...at(270,-11)]];
export const things=[
 // bench inside the shelter, not seen clearly; the bin beside it
 [...at(272.6,-13.0),348,'bench'],[...at(269.2,-13.8),348,'bin']
];
const car=a=>[...at(a,-8.95),+(-U[0]).toFixed(4),+(-U[1]).toFixed(4)];
export const cars=[72.4,78.1,83.8,89.6,95.2,101.0,106.8,112.5,118.2,
 137.5,143.2,149.0,154.8,160.5,166.2,172.0,177.8,183.5,189.2,195.0,
 217.4,223.1,228.8,234.6,240.3,246.0,251.8,257.5,279.5,285.2,290.8].map(car);
export const wires=[{P:[...at(2,-3.3),...at(297,-3.3)],w:9.6,trolley:true}];
const {patch,crack}=roadPaint(at);
export const marks=[
 ...[[36,1.2,4.4,1.3,.33],[74,-1.6,3.8,1.2,.36],[108,2.2,4.8,1.4,.34],[150,-2.2,3.2,1.5,.36],[188,0.8,5.0,1.2,.33],[232,-1.2,4.0,1.4,.35],[268,1.8,3.4,1.2,.34]].flatMap(p=>patch(...p)),
 ...[[[42,-1.2],[49,-.8],[56,-1.4]],[[112,2.4],[120,2.8],[128,2.3]],[[162,-2.0],[170,-1.6],[178,-2.2]],[[244,-.6],[252,-.2],[260,-.8]]].flatMap(crack)
];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={
 h511:on([42,-41],[15,-20.2],[83,-21.0]),
 h116:on([247,-29],[214,-22],[280,-21]),
 h139:on([239,30],[272,18],[205,20]),
 h137:on([166,28],[177,18],[156,17]),
 h133:on([89,53],[108,28],[53,27]),
 h114:on([152,-53],[101,-37],[204,-35])
};
export function draw(kit){
 const {S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 const w511=wall('h511');if(w511){w511.S=S;draw511(kit,w511)}
 const w116=wall('h116');if(w116){w116.S=S;draw116(kit,w116)}
 const w139=wall('h139');if(w139){w139.S=S;draw139(kit,w139)}
 const w137=wall('h137');if(w137){w137.S=S;draw137(kit,w137)}
 const w133=wall('h133');if(w133){w133.S=S;draw133(kit,w133)}
 const w114=wall('h114');if(w114){w114.S=S;draw114(kit,w114)}
 // crossing signs on the south side and the blue bus boards at the stop near 270 and at 288
 roadSign(place(131.8,-13.0),{h:2.65,w:.74,g:1});
 roadSign(place(165.0,-13.0),{h:2.65,w:.74,g:1});
 roadSign(place(168.3,-13.1),{kind:'other',h:2.6,w:.76,g:1});
 roadSign(place(273.2,-13.1),{kind:'stop',h:2.75,w:.82,g:1});
 roadSign(place(288.0,-13.0),{kind:'stop',h:2.75,w:.82,g:1});
}
/** 511: grey ground-floor band, grey metal roof edge, red ground-floor board and a plain blue-white billboard at first-floor level (sheet 1-2) */
function draw511(kit,W){
 const {S}=kit,grey=C('#898a87'),rail=C('#4c4f52'),red=C('#a82a24'),blue=C('#2a63a8');
 W.B(S.trim,W.L/2,1.82,.05,W.L,3.64,.11,grey);
 W.B(S.trim,W.L/2,3.68,.1,W.L+.05,.14,.2,C('#c9c4b6'));
 W.B(S.met,W.L/2,13.62,.14,W.L+.08,.34,.34,C('#9c9e9d'));
 for(let u=3;u<W.L-2;u+=6.4){W.B(S.met,u,11.4,.09,.08,3.4,.08,rail);W.B(S.met,u,10.0,.09,2.4,.06,.06,rail)}
 // red board over the grey ground floor around a 60-72
 W.B(S.trim,W.L*.72,3.02,.17,8.4,.84,.14,red);
 wallText({S},W,'ДҮКЕН',W.L*.72,3.02,.42,[.88,.86,.8],{offset:.26,w:.3});
 // blue-white billboard at first-floor level around a 66, plain bars only
 const bx=W.L*.78,by=6.0;
 W.B(S.trim,bx,by,.17,5.4,2.6,.12,blue);
 W.B(S.trim,bx-.9,by+.35,.24,2.6,.42,.04,[.86,.86,.82]);
 W.B(S.trim,bx+.7,by-.35,.24,3.3,.36,.04,[.86,.86,.82]);
 W.B(S.trim,bx-.3,by-1.0,.24,1.9,.28,.04,[.72,.8,.88]);
}
/** 116: cream cornice and parapet with a white band between floors (sheet 3) */
function draw116(kit,W){
 const {S}=kit;
 W.B(S.trim,W.L/2,12.95,.13,W.L+.1,.42,.26,C('#ece3cc'));
 W.B(S.trim,W.L/2,13.42,.18,W.L+.16,.18,.36,C('#8a8c8a'));
 W.B(S.trim,W.L/2,7.4,.09,W.L+.04,.16,.18,C('#efe8d6'));
 W.B(S.trim,W.L/2,.42,.07,W.L+.06,.85,.16,C('#7c7466'));
 for(let u=4;u<W.L-2;u+=8.2)W.B(S.trim,u,9.4,.1,.34,5.4,.18,C('#efe9d8'));
}
/** 139: grey-white ground-floor cladding and a full-height glazed bay under a flat roof (sheet 3) */
function draw139(kit,W){
 const {S}=kit,clad=C('#bcbab3'),light=C('#e2dfd7'),frame=C('#e7e5dd'),glass=[.065,.085,.1];
 W.B(S.trim,W.L/2,2.15,.06,W.L,4.3,.12,clad);
 W.B(S.trim,W.L/2,4.42,.11,W.L+.06,.18,.22,light);
 W.B(S.trim,W.L/2,29.3,.12,W.L+.08,.34,.26,C('#a5a49f'));
 const u=42,w=5.0,y0=.5,y1=28.0;
 // shallow glazed bay standing proud of the wall, pale mullions every floor
 W.B(S.trim,u,y0-0.25,.24,w+.5,.32,.5,light);
 W.B(S.gl,u,(y0+y1)/2,.2,w,y1-y0,.16,glass);
 for(const e of[-1,1])W.B(S.trim,u+e*(w/2+.09),(y0+y1)/2,.24,.18,y1-y0+.2,.3,frame);
 for(let y=y0+3.25;y<y1-1;y+=3.25)W.B(S.trim,u,y,.26,w+.22,.1,.26,frame);
 for(const e of[-1,0,1])W.B(S.trim,u+e*w*.28,(y0+y1)/2,.26,.07,y1-y0,.12,frame.map(v=>v*.94));
 // side returns of the bay, so it reads as curved from the street
 for(const e of[-1,1])W.B(S.trim,u+e*(w/2+.2),(y0+y1)/2,.1,.22,y1-y0,.4,clad);
 // a few plain shop openings in the cladding
 for(const uu of[10,22,58]){W.B(S.gl,uu,1.75,.13,3.1,2.7,.06,[.07,.09,.105]);W.B(S.trim,uu,3.2,.16,3.4,.2,.14,light)}
}
/** 23/137: grey flat-roof block, white cornice band and a plain plinth (aerial only) */
function draw137(kit,W){
 const {S}=kit;
 W.B(S.trim,W.L/2,7.62,.12,W.L+.06,.34,.24,C('#dedcd5'));
 W.B(S.trim,W.L/2,7.9,.1,W.L+.02,.18,.18,C('#8b8d8c'));
 W.B(S.trim,W.L/2,.34,.07,W.L+.04,.68,.14,C('#7c7b77'));
}
/** 133: pale school block, white band under a red sheet-metal roof, plain because no wall detail was read */
function draw133(kit,W){
 const {S}=kit;
 W.B(S.trim,W.L/2,10.1,.12,W.L+.08,.36,.26,C('#e7dfca'));
 W.B(S.trim,W.L/2,10.5,.16,W.L+.18,.32,.4,C('#7a332b'));
 W.B(S.trim,W.L/2,.36,.07,W.L+.04,.72,.14,C('#7b7365'));
}
/** 114: yellow-cream plaster, white cornice and grey plinth (parts seen only through branches) */
function draw114(kit,W){
 const {S}=kit;
 W.B(S.trim,W.L/2,7.78,.11,W.L+.06,.3,.22,C('#efe8d6'));
 W.B(S.trim,W.L/2,.4,.07,W.L+.04,.8,.14,C('#7a7466'));
 for(let u=6;u<W.L-3;u+=11.5)W.B(S.trim,u,4.1,.08,.3,6.8,.14,C('#e8dfc8'));
}
