// Zone circus: Karasai batyr street from Muratbaev west over the Esentai to Mukanov, both sides, 311 m. Outlines and addresses: OpenStreetMap (December 2026). Looks from pictures that were only looked at: KartaView drives
// 7380169 and 7380217 of 10 June 2023 (along the street), 6510489 of 28 December 2022 (down Kozhamkulov), 528823 of August 2017 (Mukanov). Kerbs, roofs, cars, yards: Esri World Imagery of 20 March 2026.
// a = metres west of the middle of Muratbaev, c = metres north of the line to the middle of Mukanov: at(a, c). East of the river the kerbs run at 6.2 and -6.2 under two rows of parked cars, west of it at 5.4 and -5.7. Format: README.md here.
// The map has a house of nine storeys, 120A, at a 246-297: on the picture of March 2026 old low houses stand there behind a green fence, so do they here.
// On no picture: the walls of 204 and 202 to the yards, the west side of the hotel, the houses behind the fences (roofs only), the ground floor of 179 behind its thicket.
// The end of 202 carries a painting by artists: only plain grey-blue plaster stands in its place. The hotel and the shops go without their names.
import {C,r2} from './republic-parts.js';
import {dressed} from './opera-kit.js';
import {five,stalin,bench,bin,lamp,streetLamp,fence,walls,displayWindow,sign,awning,wallText,streetObjects,roadSign,signalPost,roadPaint,panelJoints,noticeBoard,castFence,tinFence,laneMast,archGable,limitSign} from './street-kit.js';
const A=[-2757,1016],U=[-.995653,.093142],N=[-.093142,-.995653],NORTH=355,SOUTH=175;
export const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]);
const ring=(...P)=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>ring([a0,c0],[a1,c0],[a1,c1],[a0,c1]),box=(...q)=>strip(...q).flat();

// ---------------------------------------------------------------- houses
const GONE={gone:true},STONE=C('#8b7763'),TIN='#8b999d';
/** the old low houses behind the fences: only their roofs are known; kind 3 keeps the invented fences away */
const old=(wall,roof,o)=>({kind:3,k:13,sd:.4,lv:1,h:4.2,shape:2,wall,roof,shops:0,balconies:false,...o});
const flats=o=>five('panel',{h:16.4,...o}),end=e=>e.L<14.5;
export const houses=[
 // 179 and 181 along the street, 202 and 204 with their ends to it
 [...at(51,29),flats({wall:'#b3ada0',shape:2,roof:'#a7afb0',plinth:'#77736b',sd:.72,blind:end,entrances:[25,43,61,78].map(a=>at(a,35))})],
 [...at(52,-18),flats({wall:'#96897a',shape:2,roof:'#7b5746',plinth:'#635b52',sd:.81,blind:end,entrances:[25,43,61,78].map(a=>at(a,-24.4))})],
 [...at(116,43),flats({wall:'#a9a497',shape:0,roof:'#7f827d',plinth:'#73706a',sd:.77,blind:end,entrances:[24,42,60].map(c=>at(109.4,c))})],
 [...at(115,-60),flats({wall:'#a3968a',shape:0,roof:'#868a87',plinth:'#6d665f',sd:.84,blind:end,entrances:[-26,-44,-62,-80,-98].map(c=>at(107.9,c))})],
 // the hotel at the river, six storeys
 [...at(202,-28),stalin({lv:6,h:22,kind:4,sd:.35,wall:'#e2ddd0',shape:0,roof:'#7c7f79',shops:0,balconies:false,plinth:'#7d6a58',entrances:[at(191.3,-28)]})],
 // north of the crossing: a hotel with a red roof, the hardware shop, a red shed, houses behind the fence
 [...at(211,40),stalin({lv:5,h:17.6,kind:4,sd:.55,wall:'#d9ccb0',shape:1,roof:'#a04f3c',shops:0,balconies:false,plinth:'#8b7a66'})],
 [...at(212.6,13.8),{kind:1,k:4,sd:.5,lv:1,h:4.9,shape:0,wall:'#d3c8ae',roof:'#cf9a35',shops:0,balconies:false,blind:()=>true,entrances:[at(204.6,12.5)]}],
 [...at(196.5,22.2),old('#c9bda2','#a24a41',{kind:1})],[...at(238.6,24),old('#b4a68f','#6b3f3a')],
 [...at(237.5,37.4),old('#c2bba9',TIN,{lv:2,h:6.6})],[...at(235.5,55.8),old('#bdb6a6',TIN,{lv:2,h:6.6})],
 [...at(255.4,29),old('#d3c6a8','#2e5550',{shape:1,h:5})],[...at(269.8,19.3),old('#a8a093','#6f6d66',{h:3.6})],[...at(288.6,26.4),old('#c8bfae','#6f8380')],
 [...at(260.3,41.7),old('#b9a78f','#4c4844',{lv:2,h:6.8})],[...at(285.7,43.5),old('#b8aa94','#5b4a42',{lv:2,h:6.4})],[...at(263.1,57.3),old('#b0a797','#56524c')],
 [...at(228.6,80.9),old('#bcb3a3',TIN)],
 // south: the church, the long low house beside the hotel; no tall 120A
 [...at(218.7,-59.3),{kind:9,k:8,sd:.4,lv:2,h:8.4,shape:2,wall:'#cbc2b0',roof:'#4f5d5a',shops:0,balconies:false}],
 [...at(189,-52),old('#b7ae9d','#555c5e',{h:3.8})],[...at(271.8,-25.4),GONE]];
const low=(R,wall,roof,h,o)=>({ring:R,...old(wall,roof),h,entrances:[],...o});
export const build=[
 low(box(284,291,-19,-12.6),'#8a4a3a','#6e5a50',4.8),low(box(276.4,283.4,-19.4,-13.4),'#a89a86','#6a625a',3.6),
 low(box(249.6,270.6,-29.4,-19.2),'#c4baa6',TIN,4.6),low(box(286.4,297,-39.4,-28.2),'#b6ab98','#b5aa95',3.7,{shape:0}),
 // the red-brown roof in the yard; the box of 120A on the horizon goes by `nofar` in circus.js
 low(box(271.4,279.6,-33,-24.4),'#a3917d','#7a4f42',4),
 low(box(234.4,249,-30.6,-22.4),'#a59d90',TIN,3.4),low(box(233.6,249,-41.8,-32),'#aba08f','#a0978a',3.2)];
export const fronts=[];

// ---------------------------------------------------------------- the ground
export const wide=[
 // north: the row of parked cars, then the way into the yard between 179 and 202
 ring([9.6,4.4],[12.4,6.2],[98.4,6.2],[98.6,24],[106,24],[106.2,6.2],[117.8,6.2],[120.6,4.4]),
 // south: the row of parked cars; west of the river a wider lane and the drive behind the hotel
 ring([12.6,-4.4],[15.4,-6.2],[90.4,-6.2],[93,-4.4]),
 ring([177.2,-4],[180,-5.7],[222,-5.7],[222.4,-45],[230.2,-45],[230.8,-5.7],[295.6,-5.7],[298.4,-4]),
 // the parking places beside Kozhamkulov: before the garden of the hotel and before the hotel with the red roof
 ring([174.4,-37.4],[184,-37.6],[184,-47],[174.4,-47]),ring([174.4,30],[189.6,30],[189.6,62],[174.4,62])];
const pave=(...P)=>[2,ring(...P),null,true],lane=(a0,a1,c0,c1)=>[2,strip(a0,a1,c0,c1),null,true],soil=(...P)=>[0,ring(...P),null,true];
export const inlay=[
 // north, east of the river: the walk lies at the kerb, the thicket behind it
 pave([8.4,5.6],[12.4,6.25],[98.3,6.25],[98.3,9.1],[8.4,9.1]),pave([106.3,6.25],[117.8,6.25],[121,5.8],[126,5.9],[126,9.1],[106.3,9.1]),soil([8.4,9.1],[98.3,9.1],[98.3,11.2],[8.4,11.2]),
 // the light terrace beside 202
 lane(122.8,128.6,10.9,29),
 // south, east of the river: a strip of grass with young maples, then the walk
 soil([13.4,-5.4],[15.4,-6.25],[90.4,-6.25],[93,-5.4],[93,-7.5],[13.4,-7.5]),soil([103.4,-5.4],[122,-5.4],[122,-7.4],[103.4,-7.4]),
 lane(59.8,64.4,-11.9,-10),
 // the bridge and the walk to Mukanov, no ditch between it and the kerb
 lane(144,167.4,-9.7,-4.95),pave([177.4,-4.6],[180,-5.75],[221.9,-5.75],[221.9,-9.7],[177.4,-9.7]),pave([230.9,-5.75],[295.6,-5.75],[299,-4.9],[299,-9.7],[230.9,-9.7]),
 lane(178,299,5.15,6.8),
 // to the door of the hardware shop
 lane(201.4,204.6,10.2,13.9),
 // before the hotel: the paved loop under the porch, a path along its wall
 pave([184.6,-21.5],[191.1,-21.5],[191.1,-34.5],[184.6,-34.5])];
export const clear=[strip(6.4,125,-10.6,11.2),strip(8,97,9,21),strip(144,300,-10,10.8),strip(176,215,-41,-9),strip(231.5,298.4,-46,-9),strip(222,232,-46,-9),strip(178,232,10,31),strip(174.4,190,30,62)];

// ---------------------------------------------------------------- what stands on it
/** old elms and a thicket of self-sown maples with gaps, young maples in the grass; blue spruces and thujas round the hotel */
const TREES=[
 // north: the thicket before 179
 [10.6,10.6,12.6,'elm'],[15.2,13.4,9.4,'elm'],[19.8,10.4,14.8,'street'],[24.6,14.8,8.2,'elm'],[28.8,10.9,11.2,'elm'],[34.6,12.6,13.6,'oak'],[39.4,10.3,9.8,'elm'],[43.6,15.6,12.4,'elm'],[50.2,11,15.4,'street'],[55.4,13.8,8.8,'elm'],
 [59.2,10.4,11.8,'elm'],[66.4,12.2,14.2,'elm'],[71.8,10.7,9.2,'elm'],[77.6,14.6,13,'oak'],[82.2,10.5,16,'street'],[88.8,12.4,10.6,'elm'],[94.6,10.8,12.2,'elm'],
 [17.4,9.9,2,4],[31.6,10,2.4,4],[47,9.9,1.8,4],[62.6,10.1,2.6,4],[74.6,9.9,2.1,4],[85.4,10.2,2.4,4],
 // before the end of 202, the elms at the river
 [108.8,10.8,6.4,'elm'],[113.4,11.6,7.2,'elm'],[119.6,10.9,9.6,'elm'],
 // south: young maples at the kerb, the leaning elms before 181, the dark trees before 204
 [22.8,-7,11.6,'elm'],[28.4,-6.9,4.2,'elm'],[52.6,-6.8,3.8,'elm'],[57.4,-6.9,3.2,'elm'],[68.8,-6.9,4.4,'elm'],[76.4,-6.8,3.4,'elm'],
 [35.8,-10.9,13.8,'street'],[42.4,-11,10.4,'elm'],[70.4,-10.8,16.8,'street'],[79.6,-11,14.4,'elm'],[85.2,-11.1,17.4,'oak'],[91.4,-12.8,15.2,'elm'],
 [105.4,-11,14.6,'elm'],[110.4,-6.6,12.8,'elm'],[113.8,-11.6,16.2,'street'],[120.6,-10.9,13.4,'elm'],[122.6,-15,15.6,'elm'],
 // the hotel: thujas at the corner, then the blue spruces along its wall
 [186.6,-11.6,3.6,4],[188.2,-12.8,4.4,3],[189.8,-11.8,5.2,3],[192.6,-12.2,7.6,3],[196.2,-11.7,9.4,3],[200.6,-12.3,8.2,3],[205,-11.8,9.8,3],[209.2,-12.4,7.2,3],[212.8,-11.6,8.6,3],
 [182.6,-19.6,4.2,3],[181.8,-31.6,3.8,3],[190.2,-39.8,3.4,4],[189.9,-20.4,1.2,4],[189.9,-35.8,1.2,4],
 [217.4,-11.4,15.4,'street'],[219.4,-18.6,11.2,'elm'],[218.6,-28,8.4,'elm'],
 // behind the green fence
 [235.8,-11.6,13.2,'elm'],[240.6,-13.8,15.8,'street'],[246.2,-11.4,11.4,'elm'],[252.4,-13.2,14.6,'elm'],[259.8,-11.8,12.2,'elm'],[265.4,-14.2,10.2,'elm'],[272.4,-11.6,14,'oak'],[280.2,-11.3,11.6,'elm'],
 [274.6,-21.9,9.6,'elm'],[282.6,-30.2,11.8,'elm'],[292.2,-23.4,12.8,'elm'],[294.4,-12.6,13.6,'elm'],[297.6,-16.8,15.2,'street'],
 // north, west of the crossing: elms before the shop, the gardens behind the fences
 [182.9,12.7,13.4,'elm'],[186.8,14.2,15.6,'street'],[192.4,12,12.2,'elm'],[198.8,13.8,11.4,'elm'],
 [225.2,13.2,12.8,'elm'],[231.4,14.8,10.8,'elm'],[251.6,12.4,14.8,'street'],[257.8,14.2,11.8,'elm'],[266.4,12.2,13,'elm'],[275,12.8,10.4,'elm'],[282.6,13.6,14.2,'elm'],[290.4,12.2,12.4,'elm'],[297.2,12.8,15.4,'street']];
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
export const lamps=[[38,-7],[87.4,-7],[126.9,-10.9]].map(p=>streetLamp(at(...p),4.62)).concat([[176.4,8.8],[220.8,6.2],[246.4,6.2],[284.6,6.2]].map(p=>streetLamp(at(...p),1.48)));
export const things=[bin(at(60.6,-7.9),NORTH),bin(at(64,8.6),SOUTH),bin(at(288.6,-9.1),NORTH),bin(at(293.8,9),SOUTH),bench(at(66.2,-11.2),NORTH),
 // lanterns round the loop before the hotel
 lamp(at(183.8,-21)),lamp(at(181.6,-34.4)),lamp(at(188.4,-18.4)),lamp(at(188.4,-38))];
export const fences=[
 fence(ring([138,-9.55],[167.2,-9.55]),5,1.15),fence(ring([140.4,7.8],[168,7.8]),5,1.15),fence(ring([166.2,-10.2],[166.4,-58]),5,1.1),
 fence(ring([233.2,-22],[233.2,-9.75],[284,-9.75]),5,2.2),fence(ring([297.8,-20],[297.8,-41]),5,2.2),fence(ring([221.6,9.9],[297,9.9]),5,2.1)];
/** a parked car: turned by g degrees from the direction north */
const car=(a,c,g)=>{const k=g*Math.PI/180,s=Math.sin(k),d=Math.cos(k);return[...at(a,c),+(N[0]*d+U[0]*s).toFixed(4),+(N[1]*d+U[1]*s).toFixed(4)]};
export const cars=[
 ...[24.4,30.2,39.4,46,57.2,62.8,71.8,89.6,108,114.4].map(a=>car(a,5.12+.07*Math.sin(a*3),90)),...[22.8,28.6,35.2,47.4,53.8,83.2].map(a=>car(a,-5.14+.07*Math.sin(a*2),90)),
 car(101.4,17.6,8),car(103.8,12.2,4),
 // noses to the hotel, a row along the shops
 ...[[-39.8,92],[-43,88],[-45.9,94]].map(([c,g])=>car(181.6,c,g)),...[[34.2,92],[37.4,88],[43.4,91],[52.8,86],[58.6,93]].map(([c,g])=>car(184.4,c,g)),...[238.6,256,262.4,268.2].map(a=>car(a,4.4,90))];
const {line:paint,patch,crack}=roadPaint(at),dashes=(a0,a1,c)=>{const o=[];for(let a=a0;a<a1-.3;a+=2.9)o.push(paint([a,c],[Math.min(a1,a+1.5),c],.12));return o};
/** arrows on the lanes before Mukanov: straight on, and to one side */
const ahead=(a,c)=>[paint([a,c],[a+3,c],.18),paint([a+2.5,c-.42],[a+3.7,c],.2),paint([a+2.5,c+.42],[a+3.7,c],.2)],turn=(a,c,s)=>[paint([a,c],[a+2.4,c],.18),paint([a+2.4,c],[a+3,c+s*.8],.18),paint([a+2.1,c+s*.75],[a+3.2,c+s*1.05],.2)];
export const marks=[...[[31,1.2,4.4,1.6,.33],[52,-2.2,3,1.9,.36],[74,2.8,6,1.2,.31],[94,-.8,3.4,1.5,.37],[118,1.6,2.6,1.8,.3],[176,-1.6,5,2.2,.36],[198,2.2,3.6,1.4,.32],[227,-2.6,4.8,1.7,.35],[249,.6,3,1.3,.33],[271,2.4,5.4,1.1,.31]].flatMap(p=>patch(...p)),
 ...[[[41,3.4],[41.8,.4],[41.2,-3]],[[62,-.9],[67,-.4],[71.6,-1.2]],[[167.6,3.8],[167.9,.2],[167.6,-3.9]],[[139.2,3.8],[139.4,-.4],[139.1,-4]],[[208,.8],[213.4,1.2],[219,.4]],[[262,-3.8],[262.8,-1],[262.2,2.6]]].flatMap(crack),
 ...dashes(18,97,4.05),...dashes(19,89,-4.1),...turn(279.6,-3.2,-1),...ahead(280.2,.2),...ahead(279.4,3.4)];

// ---------------------------------------------------------------- the picture
const on=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={s202:on([116,43],[122.3,14.9],[109.2,14.9]),n204:on([115,-60],[108,-14],[122,-14]),n181:on([52,-18],[17.4,-11.9],[87.3,-12.1]),e181:on([52,-18],[17.4,-24.3],[17.4,-11.9]),s179:on([51,29],[86.4,23.4],[16.4,22.1]),
 he:on([202,-28],[191.3,-40.8],[191.2,-15.2]),hn:on([202,-28],[191.2,-15.2],[212.5,-15]),hw:on([202,-28],[212.5,-15],[213.6,-40.2]),hs:on([202,-28],[213.6,-40.2],[191.3,-40.8]),
 red:on([211,40],[223.1,32.7],[198.7,32]),shop:on([212.6,13.8],[220.7,8.8],[204.7,8.5]),shopE:on([212.6,13.8],[204.7,8.5],[204.5,18.7])};
const GREEN=C('#2c7f68'),MOSS=C('#24594a'),GREY=C('#76838c'),IRON=[.03,.031,.034],BROWN=[.075,.05,.04],CREAM=C('#e4dfd2'),RED=C('#a8262c'),BRICK=C('#7e3a2b'),WHITE=[.62,.62,.59],CONCRETE=C('#a7a297'),BLUEGREY=C('#8496a3');
export function draw(kit){
 const{S,hash}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),across=(c,a)=>place(a,c,90);
 // ---- the old flats: seams of the slabs on the ends, the plain grey-blue end of 202, the corner shops of 181
 {const W=wall('n204');if(W)panelJoints(kit,W,5,16.4,C('#857a6f'),.95,5)}
 {const W=wall('e181');if(W)panelJoints(kit,W,5,16.4,C('#7d7265'),.9,2)}
 {const W=wall('s202');if(W){W.B(S.trim,W.L/2,8.1,.03,W.L-.2,15.8,.06,BLUEGREY);W.B(S.trim,W.L/2,.1,.05,W.L-.1,1.3,.1,C('#77746d'));for(let k=0;k<9;k++){const u=.9+k*1.42+.5*hash(k,3,51),l=1+2.4*hash(k,5,52);S.trim.quad(W.at(u-.1,15.8-l,.07),W.at(u+.12,15.8-l,.07),W.at(u+.24,15.8,.07),W.at(u-.22,15.8,.07),[W.nx,0,W.nz],null,BLUEGREY.map(v=>v*.84))}}}
 {const W=wall('n181');if(W){
  // dark and red cladding of the shops at the corner, a stone arch over the steps of the beauty shop
  W.B(S.trim,14.6,1.5,.05,4.4,3.2,.1,C('#6e2229'));for(const u of[13.4,15.6])W.B(S.gl,u,1.75,.08,1.3,1.5,.08,[.06,.075,.085]);W.B(S.met,14.6,3.5,.3,4.6,.75,.6,C('#c9c7c0'));
  const u=44.6;W.B(S.trim,u,1.4,.12,6.4,3.4,.24,C('#cdbb98'));W.B(S.gl,u,1.15,.2,3.6,2.5,.14,[.045,.05,.055]);for(const x of[-1.8,-.6,.6,1.8])W.B(S.met,u+x,1.15,.29,.07,2.5,.06,WHITE);sign(kit,W,u,6,3.35,{text:'СҰЛУЛЫҚ • КРАСОТА',color:C('#5a1f2a'),height:.75,offset:.32,depth:.2});
  for(let k=0;k<3;k++)W.B(S.trim,u,-.16-k*.16,.8+k*.18,4.2+k*.3,.5,1.6+k*.36,CONCRETE.map(v=>v*(1-.05*k)));
  for(let x=2;x<W.L;x+=17.3)W.B(S.met,x,8,.1,.12,16,.12,[.36,.35,.32])}}
 {const W=wall('s179');if(W)for(let x=6.4;x<W.L;x+=15.6)W.B(S.met,x,8,.1,.12,16,.12,[.42,.42,.39])}
 // ---- the hotel: brown stone below, cornices, a tall bay of brown glass over a porch with a terrace
 dressed(kit,wall,[['he',STONE],['hn',STONE],['hs',STONE],['hw',STONE],['red',C('#9c8a70')]]);
 for(const n of['he','hn','hs','hw']){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,21.75,.12,W.L+.5,1.1,.5,CREAM);W.B(S.trim,W.L/2,22.3,.24,W.L+.9,.2,.8,CREAM.map(v=>v*1.05));W.B(S.trim,W.L/2,21.1,.2,W.L+.7,.22,.6,CREAM.map(v=>v*.86));W.B(S.trim,W.L/2,4.9,.14,W.L+.4,.3,.4,CREAM.map(v=>v*.92))}
 {const W=wall('he');if(W){const m=W.L/2;
  W.B(S.trim,m,12.9,.3,9.6,16.4,.5,CREAM);W.B(S.gl,m,12.4,.5,8,14.6,.2,BROWN);for(let i=0;i<=6;i++)W.B(S.met,m-4+i*8/6,12.4,.62,.07,14.6,.06,[.1,.07,.06]);for(let k=0;k<=9;k++)W.B(S.met,m,5.1+k*1.622,.62,8,.07,.06,[.1,.07,.06]);
  archGable(kit,W,m,21.2,10.4,2.4,{o:.3,d:.5,color:CREAM,stone:CREAM.map(v=>v*.88),rim:.3});wallText(kit,W,'ОТЕЛЬ',m,22.1,.85,[.11,.085,.07],{offset:.72});
  // the porch: a slab on square pillars, its terrace with an iron rail between stone posts under a dark awning
  W.B(S.trim,m,4.75,2.7,13,1.1,5.4,STONE.map(v=>v*1.12));W.B(S.trim,m,5.32,2.75,13.4,.14,5.6,STONE.map(v=>v*1.3));W.B(S.trim,m,4.16,2.6,12.4,.08,5,CREAM.map(v=>v*.7));
  for(const g of[-5.7,-2.2,2.2,5.7]){W.B(S.trim,m+g,2,4.7,.85,4.6,.85,STONE);W.B(S.trim,m+g,.15,4.7,1.05,.7,1.05,STONE.map(v=>v*.85))}
  for(const g of[-6.3,-3.15,0,3.15,6.3])W.B(S.trim,m+g,5.95,5.2,.4,1.25,.4,STONE.map(v=>v*1.2));for(const h of[5.62,6.4])W.B(S.met,m,h,5.2,12.6,.06,.06,IRON);for(let u=-6;u<=6;u+=.3)W.B(S.met,m+u,6,5.2,.03,.8,.03,IRON);
  for(const g of[-1,1]){for(const h of[5.62,6.4])W.B(S.met,m+g*6.3,h,2.8,.06,.06,4.8,IRON);for(let o=.7;o<5;o+=.3)W.B(S.met,m+g*6.3,6,o,.03,.8,.03,IRON);for(const o of[.7,4.8])W.B(S.met,m+g*5.9,7.1,o,.1,3,.1,IRON)}
  W.B(S.met,m,8.65,2.7,12.4,.16,5,C('#4c443e'));W.B(S.gl,m,2,.2,7,3.6,.16,[.045,.04,.036]);for(const x of[-3.5,-1.2,1.2,3.5])W.B(S.met,m+x,2,.31,.12,3.6,.08,C('#a58a55'))}}
 for(const g of[-5.7,-2.2,2.2,5.7]){const q=place(186.55,-28+g);if(q)q.post(0,0,.5)}
 // ---- the hotel with the red roof: a glazed axis under an arch
 {const W=wall('red');if(W){const m=W.L/2;W.B(S.trim,m,17.3,.2,W.L+.5,.4,.6,C('#e2d8c0'));W.B(S.trim,m,10.8,.25,5.4,13,.5,C('#e2d8c0'));W.B(S.gl,m,10.6,.46,3.6,11.6,.16,[.055,.08,.075]);for(let k=0;k<=5;k++)W.B(S.met,m,4.8+k*2.32,.56,3.6,.12,.08,WHITE);archGable(kit,W,m,17.4,5.8,2.2,{o:.2,d:.6,color:C('#e2d8c0'),stone:C('#b9a98c'),rim:.26})}}
 // ---- the hardware shop: a foot of brick, windows pasted over with leaves, a pale board with red words
 {const W=wall('shop');if(W){W.B(S.trim,W.L/2,.25,.06,W.L+.1,1.5,.16,BRICK);W.B(S.trim,W.L/2,4.1,.22,W.L+.5,1.55,.5,C('#d6ccb4'));W.B(S.met,W.L/2,4.93,.26,W.L+.7,.12,.66,C('#4a3e39'));W.B(S.met,W.L/2,3.3,.24,W.L+.5,.09,.54,C('#4a3e39'));
  const n=10,d=(W.L-.7)/n;for(let i=0;i<n;i++){const u=.35+(i+.5)*d;W.B(S.met,u,2.13,.05,d-.04,2.24,.1,IRON);W.B(S.trim,u,2.13,.1,d-.2,2.06,.06,C('#cfd3c4'));
   for(let k=0;k<9;k++){const r=.08+.13*hash(i*7,k*5,53),x=u+(hash(i*5,k*9,54)-.5)*(d-.7),y=1.35+1.56*(k+.5)/9,c=C(['#7da843','#c3b83a','#5d8f3c'][hash(i*3,k*7,55)*3|0]),p=t=>W.at(x+Math.cos(t)*r,y+Math.sin(t)*r,.14);for(const t of[0,Math.PI/2])S.trim.quad(p(t+.39),p(t+1.96),p(t+3.53),p(t+5.1),[W.nx,0,W.nz],null,c)}}
  wallText(kit,W,'ШАРУАШЫЛЫҚ',3.7,4.1,.5,RED,{offset:.5});wallText(kit,W,'ХОЗТОВАРЫ',12,4.1,.56,RED,{offset:.5});W.B(S.met,7.75,4.1,.5,.6,.7,.06,C('#2f7a50'))}}
 {const W=wall('shopE');if(W){W.B(S.trim,W.L/2,.25,.06,W.L,1.5,.14,BRICK);W.B(S.trim,W.L/2,4.1,.12,W.L,1.55,.24,C('#d6ccb4'));wallText(kit,W,'ХОЗТОВАРЫ',5.2,4.1,.5,RED,{offset:.27})}}
 // ---- fences: green sheets in the south and the north, grey gates, a pale wall beside the shop
 tinFence(place,233.4,279.6,-9.75,{h:2.2,color:GREEN,seed:3});tinFence(place,279.6,284,-9.75,{h:2.1,color:MOSS,seed:5});tinFence(across,-22,-9.75,233.2,{h:2.3,color:GREEN,seed:7,sheet:3});tinFence(across,-41,-20,297.8,{h:2.1,color:MOSS,seed:9,side:-1});
 tinFence(place,250,284,9.9,{h:2,color:GREEN,side:-1,seed:11});tinFence(place,227.6,249.8,9.9,{h:2.4,color:GREY,side:-1,sheet:3.2,seed:13});tinFence(place,284,297,9.9,{h:1.6,color:C('#a39d90'),side:-1,seed:15});
 for(const a of[222.4,224.1,225.8]){const q=place(a+.4,9.9);if(q)q.B(S.trim,0,0,1.05,1.8,2.3,.25,C('#c7bb9d'),false)}
 // two blocks of concrete beside the drive
 for(const c of[-10.6,-12.2]){const q=place(231.9,c,90);if(q){q.B(S.trim,0,0,.3,1.3,.7,.5,CONCRETE,false);q.post(0,0,.4)}}
 // ---- the river: iron with arches on the bridge, plain bars along the bank
 for(const[p,q,o]of[[[138,-9.55],[167.2,-9.55],{}],[[140.4,7.8],[168,7.8],{}],[[166.2,-10.2],[166.4,-58],{arc:false,h:1}]])castFence(kit,at(...p),at(...q),{color:IRON,...o});
 // ---- signs, lights, posts with wires
 for(const p of[[121.4,6.7],[123.6,-6.6],[169.4,-6],[168.8,6.4],[291.6,6.2],[290.2,-6.4]])roadSign(place(...p),{h:2.6,w:.8});roadSign(place(9.4,-6.4),{h:2.6,w:.8,g:1});roadSign(place(188.4,6.1),{kind:'parking',h:2.6});
 limitSign(place(120.2,-6.9),{n:40});noticeBoard(place(277.6,9.1),['ВОДИТЕЛЬ','ВНИМАНИЕ','СЛЕПЫЕ','ПЕШЕХОДЫ'],{color:C('#d8791c'),h:2,w:1.6});
 laneMast(place(297,6.7),{side:-1,g:-1,reach:9.4,lanes:'ssr',h:5.7,cross:false});signalPost(place(299.4,-6.4),{side:1,foot:C('#d9a51c')});signalPost(place(299.6,6.6),{side:-1,foot:C('#d9a51c')});
 {const P=[[221.2,-9.2],[262.4,-9.35],[295,-9.3]],Q=[[236.6,9.45],[266,9.45],[296.2,9.4]];for(const L of[P,Q]){let b=null;for(const[a,c]of L){const q=place(a,c);if(q){q.rod(S.trim,[0,0,-.3],[0,0,8.8],.14,CONCRETE);q.B(S.met,0,0,8.3,.1,.1,1.5,[.3,.3,.28],true);q.post(0,0,.2);if(b)for(const v of[-.6,0,.6])kit.wire(b.p(0,v,8.4),q.p(0,v,8.4),.5,.1,.13,4)}b=q}}}
}
