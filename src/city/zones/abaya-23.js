// Zone mikro: Abai avenue, piece 23 of 34, part 2: Utegen Batyr street to Altynsarin avenue, both sides, 386 m.
// a = metres west-southwest along the chord from (-7085, 3264); b = metres to the north-west (minus: the south-east side, 8th microdistrict and the MOSKVA mall).
// Sources: OpenStreetMap (outlines, addresses, shops, stops, crossings, December 2026); KartaView 7083609 (8 April 2023, south-east half, 21 frames),
// 5970345 (23 August 2022, north-west half, 9 frames) and 7681945 (25 August 2023, the crossing); 2GIS (4-storey panel houses of the 5th microdistrict, 5 entrances each).
// No picture newer than April 2023 was found of the mall: its front follows those frames, the east pavilion and the inside of the yards are a modest guess.
// Format: README.md here.
import {C,r2,tools} from './republic-parts.js';
import {five,door,bench,bin,kiosk,board,roadSign,roadPaint,castFence,streetObjects,wallText} from './street-kit.js';

const A0=[-7085,3264],LEN=385.53,U=[-269/LEN,276/LEN],N=[-U[1],U[0]];
/** a along the street, b to the north-west */
export const at=(a,b)=>r2([A0[0]+U[0]*a+N[0]*b,A0[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];

// ---------------------------------------------------------------- houses
const P4=(wall,sd,o={})=>five('panel',{lv:4,h:13.7,wall,sd,shape:0,roof:'#8d9290',plinth:'#68625a',...o});
const P5=(wall,sd,o={})=>five('panel',{lv:5,h:16.5,wall,sd,shape:0,roof:'#8b908e',plinth:'#655f58',...o});
const LOW=(lv,wall,sd,h,kind=4,o={})=>({lv,kind,k:0,sd,wall,h,shape:0,roof:'#878c8a',plinth:'#69645c',...o});
const CAFE={lv:2,kind:1,k:0,sd:.5,wall:'#d0c5ae',h:7.6,shape:0,roof:'#8a8c88',plinth:'#6d655b',shops:1};
export const houses=[
 // ---- the 5th microdistrict: four-storey panel slabs of the sixties with five entrances, flat roofs
 [...at(150,50),P4('#b6ac98',.36)],
 [...at(150,95),P4('#b0a692',.42)],
 [...at(150,143),P4('#b9af9c',.47)],
 [...at(262,51),P4('#b2a898',.44,{shops:2})],
 // low buildings around them and behind
 [...at(245,94),LOW(2,'#c8c1ae',.5,7.4)],
 [...at(224,116),LOW(2,'#bdb5a2',.52,7.2)],
 [...at(67,98),LOW(2,'#b6bfbc',.4,8.2,4)],
 [...at(262,137),LOW(3,'#cbc4b1',.46,10.4)],
 [...at(236,140),{lv:2,kind:5,k:0,sd:.5,wall:'#c0b39b',h:7.2,shape:1,roof:'#7b5b4a',plinth:'#6a6157'}],
 [...at(309,105),LOW(3,'#c3c1b5',.43,10.3)],
 [...at(308,205),P4('#b7ac99',.5)],
 [...at(359,142),{lv:2,kind:1,k:0,sd:.5,wall:'#c1ad8e',h:7.6,shape:0,roof:'#858885',plinth:'#6b6357',shops:1}],
 [...at(21,69),LOW(2,'#c9c4b8',.45,7.4,1,{shops:1})],
 [...at(70,52),CAFE],[...at(62,52),CAFE],
 [...at(10,155),P5('#b4a996',.5)],
 // six small five-storey blocks (13 x 13 m) by Altynsarin street, shops on the ground floor
 ...[ [352.5,204,'#b6a58e',.31],[352.5,184.5,'#aea391',.37],[352.6,163.9,'#bfb29c',.44],[353,93.1,'#b0a28c',.52],[353.4,74.5,'#bcb099',.29],[354.3,55.8,'#a99d8a',.58] ].map(([a,b,wall,sd])=>[...at(a,b),five('brick',{lv:5,h:15.6,wall,sd,shape:0,roof:'#868b89',plinth:'#645e56',shops:1})]),
 // ---- the south-east side: the MOSKVA mall is rebuilt below; the blocks round it and behind keep a plain, modest look
 [...at(240,-40),{gone:true}],
 [...at(25,-86),LOW(4,'#d5cdb9',.45,13.3,4)],
 [...at(148,-87),{lv:4,kind:3,k:0,sd:.53,wall:'#cec7b3',h:13.3,shape:0,roof:'#888d8a',plinth:'#6c665d'}],
 [...at(30,-145),LOW(3,'#cfc7b5',.48,10.3,4)],
 [...at(145,-152),LOW(2,'#c9c2b1',.5,7.6,4)],
 [...at(145,-208),LOW(2,'#cbc4b3',.51,7.6,4)],
 [...at(142,-262),LOW(3,'#c6c0b0',.49,10.3,4)],
 [...at(272,-86),LOW(2,'#c7c2b4',.47,7.6,4)],
 [...at(283,-153),P5('#b9b09d',.44)],
 [...at(354,-129),LOW(3,'#c7c2b4',.42,10.3,4)]
];

// ---------------------------------------------------------------- the mall: volumes of plain blind walls, the front is drawn by hand
const V=(a0,a1,b0,b1,h,wall,kind=4)=>({ring:strip(a0,a1,b0,b1).flat(),kind,lv:Math.max(1,Math.round((h-1)/3.2)),h,k:15,sd:.2,wall,shape:0,roof:'#7c807f',plinth:'#5d6060'});
export const build=[
 V(89.2,126,-28.1,-44.0,6.3,'#e2e2de',1),      // east one-storey pavilion
 V(126,147.6,-28.3,-44.0,14.8,'#e4e5e1',1),    // LC block, east half in the lower tile
 V(147.6,198,-28.3,-44.0,14.8,'#e4e5e1',1),    // LC block, west half
 V(198,296,-28.3,-44.0,13.4,'#bfc5c2',1),      // cyan and lime middle
 V(296,326,-28.3,-44.0,17.0,'#2f90ae',4),      // blue tower
 V(326,367.4,-28.3,-44.0,13.4,'#e4e5e1',1),    // west block
 V(348.2,367.1,-28.65,-40.0,18.2,'#dfe1df',4), // white corner block above the west block
 V(338.9,367.4,-44.05,-81.5,12.8,'#bcc1bf',4)  // deep south-west wing
];

// ---------------------------------------------------------------- shop doors: the mall row, the shops of 17 and of 19B
const MALL=[[131,8],[142,33],[154,28],[166,8],[177,65],[190,3],[202,1],[214,66],[226,30],[238,20],[250,65],[262,48],[268,66],[292,48],[304,33],[316,8],[330,3],[338,7],[363,30]];
export const fronts=[...MALL.map(([a,trade])=>door(at(a,-27.4),trade)),
 door(at(251,44.2),18),door(at(270,44.6),24),door(at(302,45.6),19),
 door(at(75.9,90),4),door(at(75.9,112),0)];

// ---------------------------------------------------------------- the ground: the median is a green strip, not a walk
// its edges follow the kerbs of the map: b of the south-east and of the north-west kerb at a metres
const EDGE_SE=[[0,2.7],[10,2.6],[20,2.6],[30,2.6],[40,2.5],[50,2.5],[60,2.5],[70,2.5],[80,2.4],[90,2.4],[100,2.4],[110,2.4],[120,2.4],[130,2.4],[140,2.4],[150,2.4],[160,2.4],[170,2.4],[180,2.4],[190,2.4],[200,2.4],[210,2.4],[220,2.4],[224,2.3],[228,2.3],[230,2.3],[232,2.3],[234,3.4],[236,3.9],[238,4.0],[240,3.9],[242,3.9],[246,3.9],[248,3.9],[250,3.9],[252,3.9],[254,3.8],[260,3.8],[270,3.7],[280,3.7],[290,3.6],[300,3.5],[310,3.5],[320,3.4],[330,3.3],[340,3.3],[350,3.2],[360,3.1],[366,3.1],[370,3.1],[375,3.2]];
const EDGE_NW=[[0,8.4],[10,8.4],[20,8.4],[30,8.4],[40,8.4],[50,8.4],[60,8.4],[70,8.4],[80,8.5],[90,8.7],[100,8.8],[110,8.9],[120,9.0],[130,9.2],[140,9.4],[150,9.5],[160,9.7],[170,9.9],[180,9.9],[190,9.8],[200,9.6],[210,9.6],[220,9.7],[224,9.7],[228,9.8],[230,9.8],[232,9.8],[234,9.8],[236,9.8],[238,9.9],[240,9.9],[242,10.0],[246,10.0],[248,10.1],[250,10.1],[252,10.2],[254,10.2],[260,10.4],[270,10.6],[280,10.8],[290,11.0],[300,11.3],[310,11.5],[320,11.7],[330,11.9],[340,12.1],[350,12.4],[360,12.6],[366,12.7],[370,12.75],[375,12.7]];
const interp=(P,a)=>{let i=0;while(i<P.length-2&&P[i+1][0]<a)i++;const [x0,y0]=P[i],[x1,y1]=P[i+1];return y0+(y1-y0)*(a-x0)/(x1-x0)};
const EDGE_A=EDGE_SE.map(v=>v[0]);
const edgePts=(E,off,A=EDGE_A)=>A.map(a=>at(a,interp(E,a)+off));
export const inlay=[[0,[...edgePts(EDGE_SE,-.3),...edgePts(EDGE_NW,.3).reverse()],null,true]];

// ---------------------------------------------------------------- what stands on it
// lamps of the median the clear ring takes away, put back where the map had them
const LAMPS=[[45,2.9,.77],[64.8,8,3.91],[111.1,2.8,.77],[128.9,8.8,3.93],[175,2.8,.77],[192.7,9.3,3.90],[253.2,4.2,.77],[286,10.6,3.93],[317.2,3.8,.77],[350,12.0,3.93]];
export const lamps=LAMPS.map(([a,b,g])=>[...at(a,b),g,1]);
export const clear=[[...edgePts(EDGE_SE,-.6),...edgePts(EDGE_NW,1.2).reverse()]];

const SPRUCE=[[7.4,6.1,3.2],[18.5,7.6,3.1],[24.6,7.3,3.8],[31.8,5.7,4.6],[36.4,7.7,4.4],[52.2,6.4,4.2],[58.6,7.5,3.8],[67.2,6.3,4.5],[73,6.8,3.6],[83.6,7.1,4],[91.1,6.6,4.2],[95.5,6.9,3.2],[102.3,6.3,3.7],[107.1,5.6,3],[115,6.1,2.9],[118.2,6.5,3.3],[124.2,5.3,2.9],[135.6,5.7,4.2],[141.5,6.3,3.8],[148.9,7.7,3.5],[162.9,6,3.6],[167.6,6.3,3.1],[187.9,7.7,3],[196.8,7.5,2.9],[203.4,6.4,4.2],[208.5,7.1,2.7],[212.5,6.7,2.9],[221.8,7.5,2.8],[225.5,6.4,3.8],[230.9,5.8,3.2],[240.4,7,3.4],[249.7,6.9,3.3],[255.5,6,3.4],[261.6,6.5,3.7],[266.6,5.6,3],[270.4,5.6,2.8],[277.6,6,3.1],[282.2,5.6,3.8],[290,7.2,3],[293.4,6.6,4],[299.8,6.3,3],[321.2,5.8,3.5],[332.3,5.7,3.2],[336.7,5.7,2.9],[343.5,5.5,3.4],[352.9,7.2,3.6]];
const BUSH=[[42.6,7.6,1.6],[53.9,6.2,1.5],[68.2,5.9,1.4],[74.6,7.1,1.2],[84.9,6.9,1.4],[108.4,6.4,1.8],[179.2,7.7,1.5],[183.3,7.6,1.8],[213.6,6.3,1.3],[223.2,5.6,1.5],[232.5,7.2,1.2],[251.5,7.3,1.2],[271.5,5.3,1.7],[315.2,5.9,1.7],[333.1,5.2,1.2]];
const PINES=[[48,6.6,7.8],[132,7.3,7.2],[218,6.3,9.6],[306,5.8,8.7],[341,6.8,8.2],[360,7,9.8]];
const BIG=[[22,5.6,11.8],[88,5.4,12.3],[160,6.8,11.1],[236,5.3,10.6],[274,5.5,11.2],[330,5.4,12.6]];
export const trees=[
 ...SPRUCE.map(([a,b,h])=>[...at(a,b),h,3]),
 ...BUSH.map(([a,b,h])=>[...at(a,b),h,4]),
 ...PINES.map(([a,b,h])=>[...at(a,b),h,2]),
 ...BIG.map(([a,b,h])=>[...at(a,b),h,'elm']),
 // two elms by the stop of the south-east side (the map trees there stood on the new platform)
 [...at(314.5,-11.8),12.8,'elm'],[...at(332,-12.5),14.5,'elm']
];

// the black cast-iron fence of the median with gilded caps; kind 5 is solid, drawn below
// it breaks at the side street that crosses the avenue at a 242..248
const GAP=[240.4,248.4];
const edgeLine=(E,off,a0,a1)=>{const A=[a0,...EDGE_A.filter(a=>a>a0&&a<a1),a1];return edgePts(E,off,A)};
const MF1a=edgeLine(EDGE_SE,.45,0,GAP[0]),MF1b=edgeLine(EDGE_SE,.45,GAP[1],375),MF2a=edgeLine(EDGE_NW,-.55,0,GAP[0]),MF2b=edgeLine(EDGE_NW,-.55,GAP[1],375);
const MFS=[MF1a,MF1b,MF2a,MF2b];
export const fences=[...MFS.map(P=>({kind:5,h:1.05,P})),{kind:5,h:2.7,P:[at(0,-15.0),at(87.5,-15.0)]}];

export const things=[
 bench(at(168.5,33.4),134,'bench_iron'),bench(at(176,33.6),134,'bench_iron'),bin(at(172,33.5),134),
 bin(at(96,-11.3),224),bin(at(296,-13.2),224),bin(at(334,-12.8),224),bin(at(66,21.6),44),
 bench(at(292,-14.6),134,'bench_iron'),bench(at(336,-14.6),134,'bench_iron'),
 kiosk(at(300,-21.8),135)
];

export const boards=[board(at(52,34.4),44,4,2),board(at(118,34.4),44,2,1),board(at(367,33.5),44,5,2),
 board(at(188,-10.0),224,3,1),board(at(206,-10.0),224,0,1),board(at(229,-10.0),224,6,1),board(at(255,-17.6),224,2,1)];

// cars in the parking bay of the north-west side and along the mall front (the rows at the kerbs come from the street graph)
const NWC=[[14,-1],[21,1],[27,1],[34,-1],[41,-1],[58,1],[66,-1],[73,1],[81,1],[88,-1],[103,1],[110,-1],[117,1],[124,-1],[132,1],[141,-1],[149,1]];
const SEC=[[136,-1],[144,1],[151,-1],[163,1],[176,-1],[183,1],[197,-1],[206,1],[224,-1],[232,1],[241,-1],[266,1],[290,-1],[300,1],[336,-1],[346,1]];
export const cars=[
 ...NWC.map(([a,g],i)=>[...at(a,26.9+(i%3-1)*.25),g*U[0],g*U[1]]),
 ...SEC.map(([a,g],i)=>[...at(a+1.2,-25+(i%3-1)*.3),g*U[0],g*U[1]])
];

// patches and cracks on the asphalt (a, b, length, width, how dark)
const {patch,crack}=roadPaint(at);
export const marks=[
 ...[[40,-2.5,5.2,1.9,.4],[96,15.2,6,2.1,.38],[168,-2.8,4.2,1.7,.45],[212,15.6,7.2,1.9,.4],[268,-2.2,5,2.2,.36],[322,15.4,4.6,1.8,.42],[350,-3,6.4,2,.4]].flatMap(q=>patch(...q)),
 ...[[[62,-2.2],[67,-1.8],[71.5,-2.3],[76,-1.9]],[[118,15.4],[123.5,15.9],[128,15.2]],[[182,-2.6],[182.6,0],[181.9,2.1]],[[236,15.6],[242,16.2],[247.5,15.4],[253,15.9]],[[284,-2.4],[288.8,-1.9],[293.4,-2.5]],[[332,15.2],[332.7,12.5],[332.1,10.8]]].flatMap(crack)
];

// ---------------------------------------------------------------- the picture
const LIME=C('#98c43a'),TURQ=C('#2b9db8'),SKY=C('#2f8fbb'),ORNG=C('#dd7a22'),MAG=C('#c2177c'),RED=C('#c3202a'),PALE=[.72,.72,.69],WHITE=[.74,.74,.71],YEL=C('#e0bc2c'),BLUEGLASS=[.055,.095,.125];
const FW=6.2; /* width of a shop window with its surround, metres along the front */
export function draw(kit){
 const {S,X,Z,y,box,here,hash}=kit,{quad}=tools(kit),TR=S.trim,GL=S.gl;
 const BS=-28.0;
 // this tile's stretch of the mall front (a metres), cut exactly at the tile border
 let tA0=-1e9,tA1=1e9;
 for(const [c,u,lo,hi] of [[A0[0]+N[0]*BS,U[0],X,X+512],[A0[1]+N[1]*BS,U[1],Z,Z+512]]){
  if(Math.abs(u)<1e-9){if(c<lo||c>hi){tA0=1;tA1=0}continue}
  let u0=(lo-c)/u,u1=(hi-c)/u;if(u0>u1)[u0,u1]=[u1,u0];
  tA0=Math.max(tA0,u0);tA1=Math.min(tA1,u1);
 }
 const clipA=(a0,a1)=>{const u=Math.max(a0,tA0),v=Math.min(a1,tA1);return v-u>.08?[u,v]:null};
 const pt=(a,b,Y)=>{const [x,z]=at(a,b);return [x-X,Y,z-Z]};
 const slab=(a0,a1,y0,y1,col,off=0,th=.12)=>{const c=clipA(a0,a1);if(!c)return;const [x,z]=at((c[0]+c[1])/2,BS+off-th/2);box(TR,x-X,(y0+y1)/2,z-Z,U[0],U[1],c[1]-c[0],y1-y0,th,col,true)};
 const fq=(a0,a1,y0,y1,off,col,m=TR)=>{const c=clipA(a0,a1);if(!c)return;quad(m,pt(c[0],BS+off,y0),pt(c[1],BS+off,y0),pt(c[1],BS+off,y1),pt(c[0],BS+off,y1),[N[0],0,N[1]],col)};
 const glass=(a0,a1,y0,y1,off,col)=>{const c=clipA(a0,a1);if(!c)return;quad(GL,pt(c[0],BS+off,y0),pt(c[1],BS+off,y0),pt(c[1],BS+off,y1),pt(c[0],BS+off,y1),[N[0],0,N[1]],col)};
 const panes=(a0,a1,y0,y1,off,col,cw=2.7,rh=3.3)=>{const n=Math.max(1,Math.round((a1-a0)/cw)),m=Math.max(1,Math.round((y1-y0)/rh));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,Y0=y0+(y1-y0)*j/m,Y1=y0+(y1-y0)*(j+1)/m,c=clipA(A,B);if(!c)continue;const k=.86+.28*hash(A*3+7,Y0*5,91+j);glass(c[0],c[1],Y0,Y1,off,col.map(v=>v*k))}};
 const mkWall=(a0,a1,fl,bs=BS)=>{const L=a1-a0;return{L,nx:N[0],nz:N[1],n:[N[0],0,N[1]],at:(u,h,o)=>{const [x,z]=at(a0+u,bs+o);return [x-X,fl+h,z-Z]},B:(m,u,h,o,w,hh,d,c)=>{const q=this.at(u,h,o);box(m,q[0],q[1],q[2],U[0],U[1],w,hh,d,c,true)}}};
 const text=(a0,a1,fl,ac,up,h,str,col,bs=BS,off=.22)=>{if(!(ac-h*3.4>tA0&&ac+h*3.4<tA1))return;wallText(kit,mkWall(a0,a1,fl,bs),str,ac-a0,up,h,col,{offset:off})};
 const slant=(a0,w,lean,y0,y1,off,col)=>{if(!clipA(a0,a0+w))return;quad(TR,pt(a0,BS+off,y0),pt(a0+lean,BS+off,y1),pt(a0+lean+w,BS+off,y1),pt(a0+w,BS+off,y0),[N[0],0,N[1]],col)};
 const flOf=(a0,a1,b0=-44.0,b1=-28.3)=>{let lo=1e9,hi=-1e9;for(const [a,b] of [[a0,b0],[a1,b0],[a1,b1],[a0,b1]]){const [x,z]=at(a,b);const v=y(x,z);lo=Math.min(lo,v);hi=Math.max(hi,v)}return Math.max(lo+.6*(hi-lo),hi-.9)};
 const FL0=flOf(89.2,126,-44,-28.1),FL1=flOf(126,198),FL2=flOf(198,296),FL3=flOf(296,326),FL4=flOf(326,367.4);
 const T1=FL1+14.8,T2=FL2+13.4,T3=FL3+17.0,T4=FL4+13.4;
 // the wall of a section between its shop windows: a dark plinth, a dark glass band with mullions, a wall panel and a pier at either end
 const gaps=(a0,a1)=>{const f=MALL.map(v=>v[0]).filter(a=>a>a0-1&&a<a1+1).sort((p,q)=>p-q),out=[];let p=a0;for(const a of f){const lo=Math.max(a0,a-FW/2),hi=Math.min(a1,a+FW/2);if(lo-p>1)out.push([p,lo]);p=Math.max(p,hi)}if(a1-p>1)out.push([p,a1]);return out};
 const groundFloor=(a0,a1,fl,wall,pier,dark)=>{const up=fl+4.55;
  for(const [g0,g1] of gaps(a0,a1)){
   slab(g0,g1,fl-1.9,up,wall,0,.16);
   slab(g0,g1,fl-1.9,fl+.5,dark[0],.05,.08);
   slab(g0,g1,fl+.55,fl+4.05,dark[1],.05,.08);
   fq(g0+.4,g1-.4,fl+2.35,fl+3.85,.075,dark[2]);
   const n=Math.max(1,Math.round((g1-g0-.8)/2.8));for(let i=1;i<n;i++){const a=g0+.4+(g1-g0-.8)*i/n;slab(a-.055,a+.055,fl+.75,fl+3.9,dark[0],.14,.05)}
   for(const e of [g0-.3,g1+.3])slab(e-.3,e+.3,fl-1.9,up,pier,.14,.34);
  }
  slab(a0,a1,up,up+.22,wall,.1,.2);
 };

 // ---- the one-storey east pavilion a 89..126: white, a big white sign, dark shop windows
 slab(89.2,126,FL0-1.8,FL0+6.2,WHITE,.15,.22);
 slab(89.2,126,FL0+6.2,FL0+6.42,[.42,.44,.44],.17,.55);
 slab(89.2,126,FL0-1.8,FL0+.5,[.12,.13,.14],.17,.08);
 slab(92,124.2,FL0+.55,FL0+2.55,[.04,.05,.06],.17,.06);
 for(let a=95;a<124;a+=3.6)slab(a-.06,a+.06,FL0+.55,FL0+2.55,[.12,.13,.14],.23,.05);
 slab(95.5,118.5,FL0+2.75,FL0+5.55,[.76,.76,.74],.19,.1);
 slab(95.5,118.5,FL0+5.0,FL0+5.5,RED,.22,.03);
 text(89.2,126,FL0,107,3.86,1.05,'МАГАЗИН',[.05,.15,.42],BS+.15,.12);

 // ---- LC block a 126..198: white frame, blue curtain wall, blue letters on the fascia, orange fins
 slab(126.1,197.9,FL1+4.55,T1,WHITE,0,.16);
 groundFloor(126.1,197.9,FL1,WHITE,WHITE,[[.17,.18,.19],[.045,.06,.075],[.075,.1,.12]]);
 panes(128.5,195.5,FL1+5.1,FL1+12.3,.03,BLUEGLASS,2.75,3.6);
 slab(126.1,197.9,FL1+8.45,FL1+8.9,[.72,.72,.69],.09,.14);
 slab(126.1,197.9,FL1+12.3,T1,WHITE,.06,.16);
 slab(126.1,197.9,T1,T1+.22,[.44,.46,.46],.05,.6);
 text(126,198,FL1,162,13.55,1.35,'ОДЕЖДА',[.07,.18,.46],BS,.22);
 for(const a of [133.6,147.2,160.8,174.4,188])slab(a-.45,a+.45,FL1+5.0,FL1+9.4,ORNG,.22,.42);

 // ---- cyan block a 198..247: turquoise panels, lime parapet and pier, orange letters, teal awnings
 slab(198,247,FL2+4.55,T2,TURQ,0,.16);
 groundFloor(198,247,FL2,TURQ,[.10,.42,.5],[[.12,.15,.16],[.045,.06,.075],[.075,.1,.12]]);
 slab(198,247,T2-1.55,T2,LIME,.06,.16);
 slab(231.2,235.4,FL2+4.75,FL2+11.85,LIME,.1,.14);
 text(198,247,FL2,214,9.9,1.35,'СКИДКИ',ORNG,BS,.22);
 slab(208,214,T2-1.25,T2-.4,[.76,.76,.74],.13,.06);
 for(const a of [203.5,210.5,217.5,226,233,240])slab(a-2.4,a+2.4,FL2+4.28,FL2+4.42,[.05,.24,.21],.56,.78);
 for(const a of [206,220,234,242.5])slab(a-.35,a+.35,FL2+4.9,FL2+9.3,ORNG,.26,.3);

 // ---- green block a 247..296: big magenta MOSKVA, dark portal in a pale frame
 slab(247,295.9,FL2+4.55,T2,LIME,0,.16);
 groundFloor(247,295.9,FL2,LIME,[.14,.34,.13],[[.15,.18,.16],[.045,.06,.075],[.075,.1,.12]]);
 slab(247,295.9,T2-.28,T2+.12,[.25,.3,.24],.08,.5);
 text(247,296,FL2,266,11.15,2.45,'МОСКВА',MAG,BS,.22);
 text(247,296,FL2,266,9.5,.5,'МАГАЗИН',[.06,.07,.08],BS,.2);
 slab(274.4,286.4,FL2+.35,FL2+8.4,[.07,.075,.08],.06,.14);
 fq(274.9,285.9,FL2+.7,FL2+3.95,.1,[.04,.055,.065]);
 fq(274.9,285.9,FL2+2.5,FL2+3.8,.105,[.07,.09,.11]);
 for(const a of [277.5,280.4,283.2])slab(a-.07,a+.07,FL2+.7,FL2+3.95,[.03,.035,.04],.15,.06);
 slant(271.3,1.15,2.6,FL2+.3,FL2+9.2,.16,PALE);
 slant(287.4,1.15,-2.6,FL2+.3,FL2+9.2,.16,PALE);
 slab(274.2,286.6,FL2+9.0,FL2+9.75,PALE,.16,.14);

 // ---- blue tower a 296..326: sky-blue walls, a grid of small pale-framed windows, white emblem
 slab(296.1,326,FL3+4.55,T3,SKY,0,.16);
 groundFloor(296,326,FL3,SKY,[.12,.44,.6],[[.09,.22,.3],[.045,.06,.075],[.075,.1,.12]]);
 panes(297.7,324.6,FL3+6.0,FL3+14.6,.03,[.045,.06,.075],2.25,2.9);
 slab(296.1,326,T3,T3+.22,[.4,.42,.43],.06,.6);
 for(const g of [-1,0,1]){const a0=311+g*1.05;quad(TR,pt(a0-.22,BS+.14,FL3+15.2),pt(a0+.22,BS+.14,FL3+15.2),pt(a0+g*.62,BS+.14,FL3+16.55),pt(a0+g*.62-.1,BS+.14,FL3+16.55),[N[0],0,N[1]],null,[.76,.76,.74])}

 // ---- west block a 326..347.9: lime front, red fast-food band, turquoise sign tower
 slab(326,347.9,FL4+4.55,T4,LIME,0,.16);
 groundFloor(326,347.9,FL4,LIME,[.14,.34,.13],[[.12,.2,.12],[.045,.06,.075],[.075,.1,.12]]);
 slab(327.5,340,FL4+4.6,FL4+5.5,RED,.16,.16);
 text(326,348,FL4,333.75,5.05,.62,'БУРГЕРЫ',[.76,.76,.74],BS,.26);
 slab(342.3,347.8,FL4-.2,FL4+12.8,TURQ,.5,.75);
 slab(342.5,347.6,FL4+11.3,FL4+12.5,RED,.62,.06);
 slab(342.5,347.6,FL4+9.6,FL4+10.9,YEL,.62,.06);
 slab(342.5,347.6,FL4+7.9,FL4+9.2,[.74,.74,.71],.62,.06);
 slab(342.5,347.6,FL4+6.2,FL4+7.5,[.05,.05,.06],.62,.06);
 slab(342.3,347.8,FL4+12.8,FL4+13.0,[.4,.42,.43],.55,.9);

 // ---- white corner block a 347.6..367.35, 18.2 m: glass grid, SPAR-like entrance with a pale sloping canopy, big letters
 slab(347.6,367.35,FL4+4.55,FL4+18.2,WHITE,.03,.3);
 groundFloor(347.6,367.35,FL4,WHITE,WHITE,[[.16,.17,.18],[.045,.06,.075],[.075,.1,.12]]);
 slab(348.7,358.5,FL4+.55,FL4+4.2,[.04,.05,.06],.2,.1);
 fq(349.1,358.1,FL4+.75,FL4+3.6,.27,[.05,.07,.085]);
 fq(349.1,358.1,FL4+2.3,FL4+3.5,.275,[.08,.1,.12]);
 for(const a of [351.4,353.6,355.8])slab(a-.06,a+.06,FL4+.75,FL4+3.6,[.03,.035,.04],.3,.05);
 slab(348.7,358.5,FL4+3.75,FL4+4.45,RED,.22,.12);
 quad(TR,pt(348.5,BS+.6,FL4+4.6),pt(350.5,BS+.6,FL4+9.3),pt(357,BS+.6,FL4+9.3),pt(355,BS+.6,FL4+4.6),[N[0],0,N[1]],null,PALE);
 text(347.6,367.35,FL4,353.5,10.35,.9,'ПРОДУКТЫ',[.05,.32,.16],BS,.2);
 panes(350,366,FL4+5.4,FL4+13.4,.09,[.05,.08,.105],2.7,4.0);
 slab(347.6,367.35,FL4+18.2,FL4+18.45,[.44,.46,.46],.06,.8);
 text(347.6,367.35,FL4,357.2,15.85,1.8,'МОСКВА',MAG,BS,.22);
 text(347.6,367.35,FL4,357.2,13.95,.55,'ТОРГОВЫЙ ЦЕНТР',[.06,.07,.08],BS,.2);

 // ---- the west ends on Altynsarin avenue, drawn only by the tile that holds them
 const east=(a,b0,b1,y0,y1,col)=>{const [x,z]=at(a,(b0+b1)/2);if(!here(x,z))return;box(TR,x-X,(y0+y1)/2,z-Z,N[0],N[1],Math.abs(b1-b0),y1-y0,.26,col,true)};
 east(367.5,-28.55,-48.1,FL4-1.9,FL4+18.2,WHITE);
 east(367.62,-47.9,-59.5,FL4-1.9,FL4+13.4,LIME);

 // ---- the blue hoarding of the building site on the south-east side, a 0..87.5: mountains printed on blue sheet
 {const HB=-15.0,H=2.75,BLU=C('#1a4694'),LT=C('#4f7fb8'),WTL=[.72,.76,.8];
  const hp=(a,h)=>{const [x,z]=at(a,HB);return [x-X,y(x,z)+h,z-Z]};
  for(let a0=0;a0<87.4;a0+=2.44){
   const a1=Math.min(a0+2.44,87.4),am=(a0+a1)/2,[cx,cz]=at(am,HB);if(!here(cx,cz))continue;
   const p=(a,h)=>hp(a,h),n=[N[0],0,N[1]];
   quad(TR,p(a0,-.15),p(a1,-.15),p(a1,H),p(a0,H),n,null,BLU);
   // a low ridge, then snow peaks
   const r=hash(am*3.1,7,41);
   quad(TR,p(a0,.2),p(a1,.2),p(a1,1.0+r*.3),p(a0,1.0+r*.3),n,null,LT);
   const t=[[.1,.55],[.45,.95],[.83,.7],[.95,.35]][Math.floor(r*4)];
   quad(TR,p(a0+t[0]*2.44-t[1]*.8,1.0),p(a0+t[0]*2.44+t[1]*.8,1.0),p(a0+t[0]*2.44,2.15+r*.3),p(a0+t[0]*2.44,2.15+r*.3),n,null,WTL);
   quad(TR,p(a0+1.2,1.0),p(a0+2.2,1.0),p(a0+1.75,1.75),p(a0+1.75,1.75),n,null,LT);
   quad(TR,p(a0,H),p(a1,H),p(a1,H+.12),p(a0,H+.12),n,null,[.62,.68,.74]);
  }
  for(let a=0;a<=87.4;a+=4.88){const [x,z]=at(a,HB-.08);if(here(x,z))box(TR,x-X,y(x,z)+H/2,z-Z,N[0],N[1],.16,H+.2,.16,[.2,.27,.4],true)}
  for(let a=0;a<=87.4;a+=12.2){const [x,z]=at(a,HB-.14);if(here(x,z)){box(TR,x-X,y(x,z)+H/2,z-Z,N[0],N[1],.14,H+.25,.14,[.16,.22,.34],true);box(TR,x-X,y(x,z)+H+.16,z-Z,N[0],N[1],.3,.16,.3,[.55,.6,.66],true)}}
 }

 // ---- cast-iron fence of the median, both edges, black with gilded caps
 for(const L of MFS)for(let i=0;i+1<L.length;i++){
  const p0=L[i],p1=L[i+1];if(here(p0[0],p0[1])||here(p1[0],p1[1])||here((p0[0]+p1[0])/2,(p0[1]+p1[1])/2))
   castFence(kit,p0,p1,{h:1.05,step:2.61,color:[.028,.03,.034],cap:[.12,.09,.04],arc:true});
 }

 // ---- parking signs
 const place=streetObjects(kit,at,U);
 roadSign(place(9,21.6,0),{kind:'parking',g:-1});
 roadSign(place(157,21.6,0),{kind:'parking',g:-1});
 roadSign(place(252,-15.0,0),{kind:'parking',g:1});
}
