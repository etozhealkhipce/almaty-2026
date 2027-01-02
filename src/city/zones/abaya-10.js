// Zone circus: Abai avenue between Adi Sharipov and Baizakov, segment 10 of 34, part 2 of 2, 339 m, both sides, first row of houses.
// Outlines, addresses and storeys: OpenStreetMap (January 2027).
// Looks, only looked at: KartaView street sheets 2 and 3, an aerial sheet, Esri World Imagery.
// Written by a = metres west along the chord (-2714, 2018) – (-3053, 2038), b = metres north of it.
// Seen: the white two-storey drama theatre with vertical fins and a lawn before it (b 77-188), the pale grey high-rise with glazed
// stair towers and stacked balconies behind it (b 255-300), the blue-teal hoarding along the north footway, the cream block with deep
// fins and a dark glazed foyer on the south side, the teal glass office with a white colonnade at the west end, asphalt walks with
// kerbs, hedges, iron and mesh fences, rows of trees, lamps, a billboard stele, parking bays and a small amusement park.
// What no photograph shows plainly (upper floors of the distant blocks, ground-floor uses, exact notice text, yard backs, stops and
// benches) gets a plain modest look; no shopfronts or brand names are invented. Signs carry no trade marks.
import {C,r2} from './republic-parts.js';
import {five,nine,modern,bench,bin,kiosk,board,fence,streetLamp,walls,streetObjects,lightPoster,column,canopy,guardBooth,roadSign,steelPosts,screenPillar} from './street-kit.js';

const O0=[-2714,2018],LEN=Math.hypot(339,20),U=[-339/LEN,20/LEN],N=[-U[1],U[0]];
/** a = metres west along the chord, b = metres north of it */
export const at=(a,b)=>r2([O0[0]+U[0]*a+N[0]*b,O0[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box=(a,c,b,d)=>flat([[a,b],[c,b],[c,d],[a,d]]);
const HEAD=(x,z)=>(Math.atan2(x,-z)*180/Math.PI+360)%360;
const WEST=HEAD(...U),EAST=HEAD(-U[0],-U[1]),NORTH=HEAD(...N),SOUTH=HEAD(-N[0],-N[1]);
const TO_N=Math.atan2(N[1],N[0]),TO_S=Math.atan2(-N[1],-N[0]);
const WEST_ANG=Math.atan2(U[1],U[0]);
const ASPHALT=[116,118,116,255],STONE=C('#d8d3c5'),CREAM=C('#e4dfd2'),TEAL=C('#2b7f96'),WHITE=C('#e6e5df');

// ---------------------------------------------------------------- looks of the houses of the map
const plain=(lv,h,wall,roof,o={})=>({lv,h,kind:4,k:4,sd:.4,wall,roof,shape:0,bare:true,balconies:false,shops:0,plinth:C('#807b72'),...o});
const tower=nine({lv:9,h:29.4,wall:'#cfcbc0',plinth:'#8d877b',roof:'#6f7170',shape:0,balconies:true,shops:0,bare:true});
const glassTower=modern({lv:18,h:57,wall:'#9db4bb',plinth:'#8a8b88',roof:'#6e7375',shape:0,balconies:false,shops:0,bare:true,kind:4});
export const houses=[
 // the drama theatre 103: two storeys of light stone with vertical fins, a flat dark roof, entrances on its south front at b 78
 [...at(141.4,147.2),{lv:2,h:8.6,kind:8,k:4,sd:.45,wall:'#e3e0d6',roof:'#464a4d',shape:0,
  plinth:C('#a8a398'),balconies:false,shops:0,bare:true,entrances:[at(136,78),at(150,78)]}],
 // the block behind the theatre and the distant blocks: upper floors and ground uses are not readable on any picture
 [...at(139.4,142.0),{...tower,wall:'#d5cbb8'}],
 [...at(193.4,277.5),modern({lv:18,h:57,wall:'#d8d2c2',plinth:'#8e887b',roof:'#6b6d6b',shape:0,balconies:true,shops:0,bare:true,kind:3})],
 // the narrow glass stair cores of the high-rise
 ...[[151.8,264.4],[234.1,262.6],[194.1,275.7],[194.1,277.3]].map(([a,b])=>[...at(a,b),glassTower]),
 [...at(95.8,277.1),five('plaster',{lv:5,h:16,wall:'#d2c9b6',plinth:'#8b8274',shape:0,roof:'#71736f',sd:.4,balconies:false,shops:0,bare:true})],
 [...at(100.6,288.2),five('plaster',{lv:5,h:16,wall:'#cfc5b1',plinth:'#8b8274',shape:0,roof:'#71736f',sd:.46,balconies:false,shops:0,bare:true})],
 [...at(323.6,200.1),tower],[...at(345.0,128.2),{...tower,wall:'#d6d0c2'}],
 // small utility blocks of the map: plain modest looks, none of their fronts is readable on the pictures
 [...at(171.5,22.5),plain(1,4.6,'#c9c5bc','#6f7170')],[...at(50.7,-66.1),plain(1,4.2,'#b9b4a9','#6d6b66')],
  ...[[185.2,-43.5],[235.1,-44.3],[314.1,-53.5],[325.2,-73.2],[339.2,-44.5]].map(([a,b],i)=>
   [...at(a,b),plain(1,4.6,['#c7c2b8','#c3beb4','#bdb8ad','#c9c4ba','#c0bbb1'][i],'#706d68')])
];

// ---------------------------------------------------------------- houses described on the pictures but absent from the map
const block=(a0,a1,b0,b1,o)=>({ring:box(a0,a1,b0,b1),...o});
export const build=[
 // north: the white flat-roofed block 55-80 m and the beige-pink building round a square courtyard 87-121 m
 block(28,52,34,54,plain(2,7.6,'#e6e4dd','#707270',{kind:3})),
 block(65,95,48,58,plain(2,7.4,'#d5b9a8','#757370',{kind:3})),
 block(65,75,58,78,plain(2,7.4,'#d5b9a8','#757370',{kind:3})),
 block(85,95,58,78,plain(2,7.4,'#d5b9a8','#757370',{kind:3})),
 // north: the long light-grey block 162-212 m with a lower beige annex, and two dark sheds in the walled yard 217-262 m
 block(180,228,42,60,plain(3,10.6,'#cfd1cd','#747674',{kind:4})),
 block(180,198,60,70,plain(1,4.4,'#c5b9a4','#77716a')),
 block(232,244,36,47,plain(1,3.6,'#707274','#4e5052')),
 block(250,262,36,47,plain(1,3.6,'#6c6e70','#4b4d4f')),
 // north: lower wing of the high-rise, and the low blue wing behind the shaded courtyard of sheet 2
 block(240,280,245,272,plain(6,19.4,'#cfcabd','#73716d',{kind:3})),
 block(274,320,188,206,plain(2,7.2,'#4a6c87','#3d4e5c',{kind:4,sd:.35})),
 // north: teal-blue glass office with a white colonnade at the west end; no trade mark is copied
 block(336,382,78,106,{lv:5,h:18.4,kind:4,k:12,sd:.3,wall:'#2f7f96',roof:'#5b6468',shape:0,
  plinth:C('#8d9494'),balconies:false,shops:0,bare:true}),
 // south: the cream theatre with deep vertical fins, a dark glazed foyer and steps
 block(258,310,-86,-58,{lv:3,h:12.4,kind:8,k:4,sd:.4,wall:'#e4dfd2',roof:'#787673',shape:0,
  plinth:C('#a49c8d'),balconies:false,shops:0,bare:true,entrances:[at(280,-58),at(292,-58)]}),
 // south: the small white one-storey block at the east end, and the round pavilion of the amusement park
 block(6,26,-52,-32,plain(1,4.2,'#e2e0d9','#74736e',{kind:4}))
];

// ---------------------------------------------------------------- ground, inlays of paving, asphalt walks and grass
const bN=a=>a<45?1.1-(a-10)*1.1/35:a<148?-(a-45)*4.6/103:a<251?-4.6-(a-148)*1.6/103:-6.2+(a-251)*9.7/91;
const bS=a=>a<153?-12.1-(a-35)*3.7/118:a<211?-15.8-(a-153)*1.8/58:-17.6-(a-211)*3.4/149;
const band=(a0,a1,f,shift,width)=>{const A=[],B=[];for(let a=a0;a<=a1;a+=34){A.push([a,f(a)+shift]);B.push([a,f(a)+shift+width])}
 return [...A,...B.reverse()]};
export const ground=[[1,box(25,55,15,30)],[1,box(110,150,30,48)]];
export const inlay=[
 // ~2-2.5 m asphalt footways with kerbs, dark tinted paving so the kerb and level of the game stay
 [2,R(band(0,339,bN,6.9,2.5)),ASPHALT],
 [2,R(band(0,339,bS,-7.6,2.6)),ASPHALT],
 // north: paved forecourt of the theatre, the courtyard of the beige block, the forecourt of the light-grey block
 [2,box(105,176,50,78),[184,178,162,255]],[2,box(65,95,58,78),[176,168,150,255]],
 [2,box(110,150,30,48)],[2,box(178,230,30,42),[172,168,158,255]],
 [2,box(232,264,28,36)],[2,box(270,320,178,188),[164,152,132,255]],
 [2,box(258,312,-58,-46),[174,170,160,255]],
 // south: paved walk before the park-square and the theatre, asphalt bay at 155-175 m
 [2,box(155,270,-42,-32),[172,168,158,255]],[2,box(155,178,-42,-56),ASPHALT],
 // grass: lawn before the drama theatre, park-square lawns, grass islands by the junction
 [0,box(95,180,32,70)],[0,box(160,270,-100,-42)],[0,box(55,160,-140,-45)],
 [0,box(290,339,12,34)],[0,box(222,270,-40,-32)],
 // bare soil and sand of the shaded courtyard, as in sheet 3
 [12,box(274,320,160,188)]
];
export const clear=[box(-4,344,10,30),box(-4,344,-32,-10),box(100,180,69,82),box(255,315,-60,-42),box(65,100,44,80),box(176,232,38,62)];

// ---------------------------------------------------------------- fences and hedges
const hoard=(a,c)=>fence(R([[a,19.4],[c,19.6]]),4,2.0);
export const fences=[
 // continuous blue-teal hoarding along the north footway 83-219 m, with gaps at the two drives
 hoard(25,56),hoard(64,102),hoard(110,156),hoard(164,219),
 // grey boundary wall 2 m along the light-grey block and the walled yard, with a gate gap
 fence(R([[162,33],[212,33.4]]),1,2.0),fence(R([[217,32],[236,32.4]]),1,2.0),fence(R([[246,32],[262,32.2]]),1,2.0),
 // trimmed hedge ~1 m and low black metal fence ~1 m on the south side
 fence(R([[68,-33],[142,-34.5]]),2,1.0),fence(R([[68,-34.4],[142,-35.9]]),0,1.0),
 // blue panel fence and chain-link mesh in the north courtyard, and the low concrete wall by the office
 fence(R([[270,182],[320,182.6]]),4,2.0),fence(R([[270,158],[320,158.4]]),0,1.8),
 fence(R([[320,32],[360,34]]),1,1.8),fence(R([[300,-28],[355,-26]]),1,1.2),
 // fence of the small amusement park, and guardrails at the junction
 fence(R([[55,-45],[160,-45]]),0,1.6),fence(R([[55,-45],[55,-140],[160,-140],[160,-45]]),0,1.6),
 fence(R([[300,12],[339,14]]),3,.75),fence(R([[300,-28],[339,-26]]),3,.75)
];

// ---------------------------------------------------------------- trees and lamps
const T=(a,b,h,k)=>[...at(a,b),h,k];
export const trees=[
 // lawn of the drama theatre: trees 5-10 m and shrubs, with gaps on the axis of the front
 ...[104,112,120,128,146,154,162,170].map((a,i)=>T(a,a===112?34.4:a===170?32.4:34+(i%3)*2.4,5.4+(i*7%4),i%3===1?'birch':'elm')),
 ...[108,117,126,152,161,170].map((a,i)=>T(a,a===108?58:56+(i%2)*3,7+(i%3),i%2?'oak':'elm')),
 ...[106,114,122,130,156,164,172].map((a,i)=>T(a,68,1.8+(i%3)*.4,4)),
 // tall trees along the north footway, 6-8 m apart, with the blue hoarding behind them
 ...[32,35,42,49,60,68,76,84,92,100,108,116,124,132,140,148,156,164,172,180,188,196,204,212].map((a,i)=>
  T(a,a===84?8:a>84&&a<=132?27.6-(a-84)*.04:23+(i%3)*.6,11.6+(i*5%4),i%4===1?'birch':'street')),
 // mature trees of the shaded north courtyards
 ...[222,232,242,252,256,277,282,292,302,312].map((a,i)=>T(a,174+(i%2)*10,11+(i*3%4),i%3?'elm':'oak')),
 ...[242,256,274,284,298,312].map((a,i)=>T(a,a===274?211:215+(i%2)*8,12+(i%2)*2,'elm')),
 // south: trees 8-12 m green and yellowing, ~8-10 m apart, behind the hedge
 ...[70,80,90,100,110,120,130,140].map((a,i)=>T(a,-38-(i%2)*2,8.4+(i*3%4),i%3?'elm':'oak')),
 // park-square trees roughly in rows, and young bare trees and shrubs before the cream theatre
 ...[164,178,192,206,220,234,248,264].map((a,i)=>T(a,-58,9+(i*5%5),i%2?'oak':'elm')),
 ...[166,182,198,214,230,246,262].map((a,i)=>T(a,-84,10+(i*3%5),'elm')),
 ...[264,272,280,288,296,304].map((a,i)=>T(a,-49,3.8+(i%2)*.8,'birch')),
 ...[268,276,284,292,300,308].map((a,i)=>T(a,-53,1.4+(i%3)*.3,4)),
 // conifers and deciduous trees behind the teal glass office
 ...[337,348,356,364,372].map((a,i)=>T(a,109+(i%2)*4,7+(i%3),3)),
 // dense trees of the amusement park and scattered trees by the junction
 ...[62,74,86,98,110,122,134,139].map((a,i)=>T(a,-72-(i%2)*14,9.5+(i*3%4),'elm')),
 ...[296,306,316,326].map((a,i)=>T(a,24+(i%2)*5,8+(i%3),'oak'))
];
export const lamps=[
 ...[16,52,90,128,166,204,242,280,318].map(a=>streetLamp(at(a,bN(a)+8.3+(a===280?3:0)),TO_S)),
 ...[20,58,96,134,172,210,248,286,324].map(a=>streetLamp(at(a,bS(a)-7.8-(a===286?5:0)),TO_N)),
 ...[122,158,194,230,269,302].map(a=>streetLamp(at(a,26),TO_S,0))
];
export const masts=[[...at(188,bS(188)-8.2),EAST,9],[...at(304,bN(304)+8.6),WEST,8]];

// ---------------------------------------------------------------- parked cars, boards, benches, bins, stops
const car=(a,b,dir=1)=>[...at(a,b),dir*U[0],dir*U[1]];
export const cars=[
 // ~10 cars on the north asphalt parking 25-55 m
 ...[28,32,36,40,44,48,52].map((a,i)=>car(a,20+(i%2)*5,i%3===1?-1:1)),
 // parked cars at the north kerb and by the high-rise
 ...[62,70,78,86,94].map((a,i)=>car(a,bN(a)+8,i%2?1:-1)),
 ...[215,221,227,233,239].map((a,i)=>car(a,214+(i%2)*6,i%2?-1:1)),
 // parking bay ~15 cars at 155-175 m on the south side
 ...[156,159,162,165,168,171,174].flatMap(a=>[car(a,-47,1),car(a,-53,-1)])
];
export const boards=[
 board(at(206,-31),SOUTH,2,2),board(at(228,212),SOUTH,4,2),board(at(248,212),SOUTH,5,2),
 board(at(296,36),SOUTH,1,2),board(at(330,-32),NORTH,3,2)
];
export const things=[
 // benches and bins on the walks; stops are not confirmed on the photographs and keep the plain standard model
 bench(at(112,46),SOUTH),bench(at(122,46),SOUTH),bin(at(117,46),SOUTH),
 bench(at(282,-48),NORTH),bench(at(294,-48),NORTH),bin(at(288,-48),NORTH),
 bench(at(188,-38),NORTH),bin(at(202,-38),NORTH),
 bin(at(70,26),SOUTH),bin(at(158,26),SOUTH),
 [...at(96,bN(96)+8.5),EAST,'stop'],[...at(234,bS(234)-8.5),WEST,'stop']
];

// ---------------------------------------------------------------- wires and road paint
export const wires=[{P:[...at(280,30),...at(280,-40)],w:6,trolley:false}];
const mark=(a,b,ux,uz,l,w,color=0)=>[+at(a,b)[0].toFixed(2),+at(a,b)[1].toFixed(2),ux,uz,l,w,color];
export const marks=[
 // zebra across the south half near 230 m, and a dashed lane line along the avenue
 ...[0,1,2,3,4,5,6].map(i=>mark(228+i*1.4,-15,U[0],U[1],5.2,.55,0)),
 ...Array.from({length:24},(_,i)=>mark(20+i*13,bN(20+i*13),U[0],U[1],4.2,.14,1)),
 // red-white striped median near the junction
 ...Array.from({length:12},(_,i)=>mark(242+i*7.5,(bN(242+i*7.5)+bS(242+i*7.5))/2,U[0],U[1],3.4,1.1,i%2?1:0))
];

// ---------------------------------------------------------------- drawn details
const BLACK=[.02,.022,.024],GLASS=[.055,.1,.13],IRON=C('#5d6160');
const WALL={
 // drama theatre, south front seen from Abay (left = west)
 theatre:[...at(141,147),...at(174,77.5),...at(107,78)],
 // cream theatre, north front seen from Abay (left = east)
 hall:[...at(284,-72),...at(258,-58),...at(310,-58)],
 // teal glass office, south front (left = west)
 office:[...at(360,92),...at(382,78),...at(336,78)],
 // light-grey block, south front
 grey:[...at(204,51),...at(228,42),...at(180,42)]
};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // blue-teal profiled hoarding on the north footway, matching the solid fences above
 const HOARD=C('#2b7c8a');
 for(const[a,c]of[[25,56],[64,102],[110,156],[164,219]]){
  const n=Math.round((c-a)/3),d=(c-a)/n;
  for(let i=0;i<n;i++){const q=place(a+(i+.5)*d,19.5);if(!q)continue;
   q.B(S.trim,0,0,1,d+.01,.06,2.05,HOARD.map(v=>v*(.92+.12*((i*7)%4)/3)),false);
   q.B(S.met,-d/2,0,1,.07,2.1,.08,IRON,false)}
 }
 // drama theatre: pale stone with deep vertical fins, a dark plinth and a glazed entrance in the middle
 let W=wall('theatre');
 if(W){const L=W.L,m=L/2;
  W.B(S.trim,L/2,.35,.12,L+.4,.7,.24,C('#9a9589'));
  W.B(S.gl,m,2.85,.1,13,4.6,.16,GLASS);
  for(let u=1.2;u<L-1;u+=2.45)W.B(S.trim,u,4.4,.34,.36,8.5,.68,STONE);
  W.B(S.met,L/2,8.5,.4,L+.8,.42,1,C('#4b4e51'),true);
  for(const u of[m-6.5,m+6.5])W.B(S.trim,u,1.05,.4,2.6,.2,1.1,STONE);
 }
 // cream theatre: deep vertical fins, dark glazed foyer, low plinth and entrance steps
 W=wall('hall');
 if(W){const L=W.L,m=L/2;
  W.B(S.trim,L/2,.28,.12,L+.3,.56,.24,C('#9e9688'));
  W.B(S.gl,m,2.75,.12,16,4.9,.18,GLASS);
  for(let u=1.1;u<L-1;u+=2.2)W.B(S.trim,u,6.4,.38,.34,11.7,.76,CREAM);
  for(let k=0;k<3;k++)W.B(S.trim,m,0.06+k*.12,.9+k*.35,14,.12,.35,C('#a9a294'));
  W.B(S.met,L/2,12.35,.38,L+.4,.3,.8,C('#777674'),true);
 }
 // teal glass office: bands of curtain wall and a white colonnade portico in front
 W=wall('office');
 if(W){const L=W.L;
  for(let h=2.5;h<18;h+=3.1)W.B(S.met,L/2,h,.1,L,2.9,.15,[.08,.24,.29]);
  for(let u=.6;u<L;u+=2.4)W.B(S.met,u,9.2,.18,.12,17.4,.22,WHITE.map(v=>v*.75));
 }
 for(const a of[344,352,360,368,376]){const q=place(a,74,0);if(q)column(q,5.2,.32,WHITE)}
 const port=place(360,74,0);if(port)port.B(S.trim,0,0,5.4,36,.45,7.4,WHITE,true);
 // light-grey block: jointed pale panels and a dark parapet
 W=wall('grey');
 if(W){const L=W.L;for(let h=3.5;h<10.5;h+=3.4)W.B(S.met,L/2,h,.04,L,.05,.06,[.56,.57,.56]);
  W.B(S.met,L/2,10.75,.14,L+.2,.3,.32,C('#5a5c5c'),true)}
 // dark vertical billboard stele on the lawn before the theatre, and the small teal-roofed square shelter near 175 m
 screenPillar(place(118,48),{h:5.8,w:1.6,word:''});
 const shelter=place(175,24);if(shelter)guardBooth(shelter,{size:2.4,h:2.5,wall:C('#d5d4cd'),roof:C('#2b8e91')});
 lightPoster(place(92,28),{color:C('#284b7a'),word:'АФИША'});
 lightPoster(place(268,-42),{color:C('#8a2f2b'),word:'АФИША'});
 // two long green-roofed open pavilions of the park-square
 for(const a of[182.5,232.5]){const q=place(a,-50,0);
  if(q){canopy(q,{l:22,w:6,h:3.2,deep:.35,edge:C('#2f6f4e'),posts:[]});
   for(const u of[-10.5,10.5])for(const v of[-2.6,2.6]){const p=place(a+u,-50+v,0);if(p)column(p,3.2,.18,WHITE)}}}
 // amusement park: a red steel roller-coaster track on posts and a round pavilion with a pale conical roof
 const RED=C('#a9332d'),coaster=place(108,-92,0);
 if(coaster){
  const n=28,track=t=>{const u=-28+56*t;return[u,2.4+3.2*Math.abs(Math.sin(t*Math.PI*2.4))+2.6*Math.sin(t*Math.PI),0]};
  for(let i=0;i<n;i++){const a=track(i/n),b=track((i+1)/n);
   for(const v of[-1.1,1.1])coaster.rod(S.met,[a[0],v,a[1]],[b[0],v,b[1]],.055,RED);
   if(i%3===0)for(const v of[-1.1,1.1])coaster.rod(S.met,[a[0],v,-.1],[a[0],v,a[1]],.06,IRON)}
 }
 const pav=place(88,-68,0);
 if(pav){const N=12,r=5.2,h=3.2,top=9.4,pt=(i,g,y)=>[Math.cos(i*Math.PI*2/N)*g,Math.sin(i*Math.PI*2/N)*g,y];
  for(let i=0;i<N;i++){const a=pt(i,r,h),b=pt(i+1,r,h);pav.rod(S.trim,[...a,-.1],[...a,h],.08,WHITE);
   pav.Q(S.trim,[a,b,pt(i+1,.2,top),pt(i,.2,top)],[Math.cos((i+.5)*Math.PI*2/N)*.7,Math.sin((i+.5)*Math.PI*2/N)*.7,1],C('#d8d4c6'))}
 }
 for(const[a,b]of[[66,-62],[74,-62],[142,-62],[150,-62]]){const q=place(a,b);if(q)guardBooth(q,{size:2.4,h:2.4,wall:C('#ded8c8'),roof:RED})}
 // three round cast-iron manhole covers in the courtyard of sheet 3
 for(const[a,b]of[[292,183],[302,187],[314,191]]){const q=place(a,b);if(q){for(let k=0;k<10;k+=2){const P=t=>[Math.cos(t*Math.PI/5)*.44,Math.sin(t*Math.PI/5)*.44,.03];q.Q(S.met,[[0,0,.03],P(k),P(k+1)], [0,0,1],IRON)}}}
 roadSign(place(232,bS(232)-8),{kind:'parking',g:1});
 steelPosts(place,[[164,20.6],[166,20.6],[168,20.6],[170,20.6]]);
}
