// Zone republic: Seifullin avenue from Satpaev (z 2340) south to Al-Farabi (z 3440). The road runs between concrete walls to the bridge of Timiryazev street and climbs out of them again.
// Outlines and storeys: OpenStreetMap, edited up to December 2026. Looks, only looked at: Wikimedia Commons, 19 June 2026 (the view north from the bridge: walls, railing, no trees, Forum grey) and 3 April 2024 (Keremet, 7/1, the towers);
// KartaView 6211417 (12 October 2022); aluform.kz (Element Tower, May 2025); bc-forum.kz (609, May 2025); krisha.kz (Metropole, no date given); kn.kz (Keremet, no date given).
// The road lies in a cutting under Timiryazev street: republic-cut.js. No lettering, no emblem; the pattern of the railing is left out. Format: README.md here, tools: republic-parts.js.
// Satpaev 20a is on the renewal list of 2026 and stays as it is.
// Satpaev 20a is on the renewal list of 2026 and stays as it is. No lettering, no emblem; the pattern of the railing is left out. Format: README.md here, tools: republic-parts.js.
import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,tools} from './republic-parts.js';import {P} from './kit.js';import {CUT,around,beside,drawCut,marks as over} from './republic-cut.js';
const BLIND=(lv,h,wall,o={})=>({lv,h,kind:4,k:15,sd:.2,wall,shape:0,bare:true,...o}),HOME=(lv,wall,o={})=>({lv,h:1.4+lv*3.1,kind:3,k:11,sd:.4,wall,shape:0,...o}),SANDY='#d8be88',STONE='#d6cfbd',METRO='#dcdcd7';
/** the houses of Keremet that stand at the avenue; behind them the same walls without the bays */
const KER=[[-1338,2549,13],[-1341,2568,10],[-1333,2592,13],[-1320,2634,10],[-1318,2653,10],[-1313,2674,10],[-1308,2697,10],[-1301,2724,10]],ROUND=[[-1274,2774,[[-1284.6,2764.8],[-1263.3,2763],[-1261.7,2783.6],[-1282.6,2785.1]]],[-1248,2762,[[-1259.2,2752.5],[-1237.9,2750.8],[-1236.4,2771.3],[-1257.2,2772.9]]]],CREAM=[[-1213,3137,22],[-1204,3186,22],[-1189,3237,13]],WHITES=[[-1308,3403,15],[-1279,3410,19],[-1260,3434,17]];
export const houses=[[-1490,2430,P(5,'#d9cfba',.4,{kind:8,h:17.5,shape:0})],[-1480,2465,BLIND(4,13.7,'#d9d9d8',{kind:3,shape:1,roof:'#8b8f92'})],[-1440,2520,BLIND(10,36,'#8c9196')],[-1430,2580,BLIND(11,42,'#3b5a60')],[-1450,2775,BLIND(5,28,'#6f7375',{kind:1})],[-1340,2495,BLIND(20,64.1,'#8b979d')],
 ...KER.map(([x,z,n])=>[x,z,HOME(n,SANDY)]),...[[-1314,2542,10],[-1314,2598,10],[-1298,2631,10],[-1281,2726,10],[-1268,2641,16]].map(([x,z,n])=>[x,z,HOME(n,SANDY)]),...ROUND.map(([x,z])=>[x,z,HOME(15,SANDY)]),...CREAM.map(([x,z,n])=>[x,z,HOME(n,STONE)]),...WHITES.map(([x,z,n])=>[x,z,HOME(n,METRO)])];

// ---------------------------------------------------------------- the road: kerbs and median as the map has them, z and x
const line=L=>z=>{let i=0;while(i<L.length-2&&L[i+1][0]<z)i++;const[a,b]=L[i],[c,d]=L[i+1];return b+(d-b)*(z-a)/(c-a)};
const EK=line([[2560,-1368.9],[2580,-1364.4],[2600,-1359.4],[2620,-1354.4],[2640,-1349.3],[2660,-1345.3],[2680,-1341.5],[2700,-1337.8],[2720,-1333.9],[2740,-1330.4],[2760,-1326.3],[2780,-1322.3],[2800,-1318.9],[2820,-1315],[2850,-1309.3],[2854,-1308.6],[2861,-1300],[2889,-1293.6],[2902,-1294.4],[2908,-1298],[2912,-1298],[2920,-1296.6],[2950,-1291.9],[2980,-1287],[3010,-1281.8],[3040,-1277.2],[3070,-1272.3],[3100,-1267.9]]);
const WK=line([[2712,-1358.7],[2730,-1355.4],[2760,-1349.8],[2790,-1344.4],[2820,-1339],[2850,-1333.3],[2856,-1332.6],[2862,-1336.6],[2877,-1336.2],[2903,-1331.6],[2908,-1328.2],[2914,-1323.6],[2920,-1320.9],[2950,-1315.4],[2980,-1310.5],[3010,-1305.3],[3040,-1299.9],[3070,-1294.8],[3092,-1291.2]]);
/** west and east edge of the green median of the map; in the city it is paint on the asphalt */
const MW=line([[2510,-1398.4],[2530,-1392],[2550,-1386.5],[2580,-1377.5],[2600,-1371.9],[2620,-1366.4],[2640,-1362.3],[2660,-1357.8],[2680,-1354.5],[2700,-1350.3],[2730,-1344.9],[2760,-1339.3],[2800,-1332.4],[2850,-1322.8],[2862,-1320.5],[2908,-1312.6],[2950,-1305.4],[3000,-1297],[3050,-1288.3],[3100,-1280.4],[3150,-1273.8],[3200,-1266.8],[3290,-1255.5],[3323,-1251],[3349,-1245],[3390,-1233]]),ME=line([[2510,-1394.4],[2530,-1388],[2550,-1382.5],[2580,-1374.5],[2600,-1369.4],[2640,-1359.3],[2680,-1352],[2720,-1344.4],[2760,-1336.8],[2800,-1328.9],[2850,-1319.8],[2862,-1317.4],[2908,-1309],[2950,-1302.4],[3000,-1294],[3050,-1285.8],[3100,-1277.9],[3150,-1270.8],[3200,-1263.8],[3290,-1252.5],[3323,-1247],[3349,-1241],[3390,-1229]]);
const steps=(a,b,d)=>Array.from({length:Math.round((b-a)/d)+1},(_,i)=>a+(b-a)*i/Math.round((b-a)/d)),band=(a,b,f,g,d=20)=>[...steps(a,b,d).map(z=>r2([f(z),z])),...steps(a,b,d).reverse().map(z=>r2([g(z),z]))],ISLE=[[2526,2856],[2912,3288]];
/** both rings reach over the carriageways: only what lies wholly inside is turned, and roads never are. To the south the piece of the map ends at z 3385 */
export const asphalt=[band(2518,2864,z=>ME(z)+3.5,z=>MW(z)-3.5),band(2902,3390,z=>ME(z)+(z>3290?8:3.5),z=>MW(z)-(z>3290?8:3.5))];
/** no ditch where the walls stand */
export const lawn=[band(2557,3076,z=>EK(z)+(z>2848&&z<2866?7:2.9),z=>EK(z)-6,3),band(2709,2866,z=>WK(z)+7,z=>WK(z)-2.8,3),band(2908,3098,z=>WK(z)+5,z=>WK(z)-2.8,3)];
export const clear=[around,band(2524,2860,z=>ME(z)+.8,z=>MW(z)-.8),band(2904,3380,z=>ME(z)+.8,z=>MW(z)-.8),band(2560,2862,z=>EK(z)+3.6,z=>EK(z)-1.5),band(2888,3066,z=>EK(z)+3.2,z=>EK(z)-1.5),band(2712,2876,z=>WK(z)+1.5,z=>WK(z)-3.4),band(2904,3090,z=>WK(z)+1.5,z=>WK(z)-3.4)];
/** two lines and slanting strokes between them */
export const marks=[...over,...ISLE.flatMap(([a,b])=>[...[MW,ME].flatMap((f,k)=>steps(a,b,10).slice(1).map((z1,i,A)=>{const z0=i?A[i-1]:a,x0=f(z0)+(k?.1:-.1),x1=f(z1)+(k?.1:-.1),l=Math.hypot(x1-x0,z1-z0);return[+((x0+x1)/2).toFixed(2),+((z0+z1)/2).toFixed(2),+((x1-x0)/l).toFixed(4),+((z1-z0)/l).toFixed(4),+l.toFixed(2),.15]})),...steps(a+2,b-2,3.2).map(z=>{const w=ME(z)-MW(z),l=Math.hypot(w-.3,1.1);return[+((ME(z)+MW(z))/2).toFixed(2),+z.toFixed(2),+((w-.3)/l).toFixed(4),+(1.1/l).toFixed(4),+l.toFixed(2),.35]})])];

// ---------------------------------------------------------------- the walls: side (1 = east), from z to z, height above the road
const WALL=[[1,2640,2721,EK,[[2640,.5],[2700,.6],[2721,.6]]]].map(([g,a,b,K,H])=>{const h=line(H);return{g,h,P:steps(a,b,5).map(z=>[K(z)+g*.6,z,h(z)])}});
export const fences=WALL.map(({P})=>({kind:5,h:1.2,P:P.map(p=>r2([p[0],p[1]]))}));
/** in the cutting the lamps stand on the ground behind the wall */
export const lamps=[...steps(2658,2712,27).map(z=>[...r2([EK(z)+.42,z]),Math.PI,1]),...[[-1,2748,2856],[-1,2904,3030],[1,2764,2868],[1,2912,3020]].flatMap(([g,a,b])=>steps(a,b,34).map(z=>[...beside(z,g,.6),g<0?Math.PI:0,1]))];
export const cuts=[CUT];
export const trees=[],build=[],cars=[],boards=[],masts=[],inlay=[];

// ---------------------------------------------------------------- the picture
const CONCRETE=[.36,.34,.31],RIBS=[.17,.155,.142],JOINT=[.27,.255,.235],BLUED=[.012,.05,.1],PANEG=[.035,.045,.055],PALEG=[.16,.17,.18],FRAME=[.5,.51,.52],ORANGE=C('#b9703f'),BLUEG=[.02,.05,.09],TEAL=[.02,.085,.1],SMOKE=[.035,.05,.065],FACE=C('#c9bfa9'),GREY=C('#63676a'),GREYD=C('#4c5053'),LILAC=C('#8a7bab'),COBALT=C('#41639f'),GOLD=C('#9a7436'),GREEN=C('#54706a'),BAND=C('#c9b27f');
/** a retaining wall as Almaty has them: ribbed grey-brown concrete, a pale joint sunk in every 8 m, dark water runs under the cover, patches, a chipped edge; on top a cover of pale concrete and a black railing.
 * L: [x, z, foot, top] with heights above the ground there, face = 1: the road lies to the left of the way, -1 to the right. It is laid on the slab sheet (src/city/slab.js), whose grain and dirt run down the wall because they are counted by x and z */
function worn({S,X,Z,here,y,hash},L,face,rail=true){const T=S.slab,W=.34,DK=[.05,.046,.042];let run=0;
 for(let i=0;i+1<L.length;i++){const[a,b]=[L[i],L[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r0=run;run+=l;if(l<.05||!here((a[0]+b[0])/2,(a[1]+b[1])/2))continue;const t=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-t[1]*face,t[0]*face],lo=[y(a[0],a[1])+a[2],y(b[0],b[1])+b[2]],hi=[y(a[0],a[1])+a[3],y(b[0],b[1])+b[3]],
   F=s=>lo[0]+(lo[1]-lo[0])*s/l,H=s=>hi[0]+(hi[1]-hi[0])*s/l,p=(s,h,o)=>[a[0]-X+t[0]*s+n[0]*o,h,a[1]-Z+t[1]*s+n[1]*o],N=[n[0],0,n[1]],M=[-n[0],0,-n[1]],U=[0,1,0],c8=(c,k,d)=>[c[0]*k*255,c[1]*k*255,c[2]*k*255,d],uv=(s,h)=>[.08+.07*h,(r0+s)*2];
  // a piece of the face between s and e along, from h0 to h1 of the height 0…1; dirt at its top and foot
  const piece=(s,e,h0,h1,o,c,k,d1,d0,N1=N)=>{const at=(q,h)=>F(q)+(H(q)-F(q))*h,D=[at(s,h0),at(e,h0),at(e,h1),at(s,h1)];T.face([p(s,D[0],o),p(e,D[1],o),p(e,D[2],o),p(s,D[3],o)],N1,[c8(c,k,d0),c8(c,k,d0),c8(c,k,d1),c8(c,k,d1)],[uv(s,h0*4),uv(e,h0*4),uv(e,h1*4),uv(s,h1*4)])};
  const m=Math.max(1,Math.round(l/2.5));for(let k=0;k<m;k++){const s=l*k/m,e=l*(k+1)/m,q=.9+.2*hash(a[0]+s,a[1],96);piece(s,e,.72,1,W/2,RIBS,q,165,70);piece(s,e,.14,.72,W/2,RIBS,q,70,60);piece(s,e,0,.14,W/2,RIBS,q*.92,60,190);piece(s,e,0,1,-W/2,JOINT,.9*q,90,120,M);
   const tall=H(s)-F(s);for(let w=0;w<3;w++){const r=hash(a[0]+s,a[1]+w*7,97);if(r<.62){const u=s+(e-s)*((r*13)%1)*.8,g=.07+.3*((r*29)%1),d=.3+.65*((r*41)%1);piece(u,Math.min(e,u+g),1-d,1,W/2+.008,RIBS,q*.8,255,70)}}
   const r=hash(a[0]+s,a[1],98);if(r<.2&&tall>1){const u=s+.3+(r*37)%1,v=u+.5+(r*61)%1*.9,h=.12+.5*((r*17)%1);if(v<e)piece(u,v,h,Math.min(.95,h+.9/tall),W/2+.012,JOINT,.95+.2*((r*53)%1),30,30)}
   for(let w=0;w<2;w++){const c=hash(a[0]+s,a[1]+w*5,99);if(c>.6)continue;const u=s+(e-s)*((c*19)%1),z=.05+.12*((c*31)%1),Y=H(u)+.16;T.face([p(u-z,Y+.002,W/2+.071),p(u+z*.8,Y+.002,W/2+.071),p(u+z*.15,Y-.03-z*.5,W/2+.071)],N,[c8(DK,2,120),c8(DK,2,120),c8(DK,1.4,120)],[uv(u,0),uv(u+.02,0),uv(u,.1)]);T.face([p(u-z,Y+.003,W/2+.071),p(u+z*.8,Y+.003,W/2+.071),p(u,Y+.003,W/2+.02-z*.5)],U,[c8(DK,2.4,120),c8(DK,2.4,120),c8(DK,3,90)],[uv(u,0),uv(u+.02,0),uv(u,.1)])}}
  for(let j=Math.ceil(r0/8)*8;j<r0+l;j+=8){const s=j-r0;if(s<.12||s>l-.12)continue;piece(s-.1,s+.1,0,1,W/2+.004,JOINT,1.05,110,130);for(const g of[-1,1])piece(s+g*.1-.012,s+g*.1+.012,0,1,W/2+.006,DK,1,200,200)}
  // the cover, 14 cm high, 7 cm over the face, with its own joints
  const cv=(s,e)=>{const v=[0,1].map(g=>g?W/2+.07:-W/2-.05),q=.92+.16*hash(a[0]+s,a[1],95),C=(d)=>c8(CONCRETE,q,d),x=[[.1,.1],[e-s,.1],[e-s,.4],[.1,.4]].map(z=>[r0+s+z[0],z[1]]);T.face([p(s,H(s)+.02,v[1]),p(e,H(e)+.02,v[1]),p(e,H(e)+.16,v[1]),p(s,H(s)+.16,v[1])],N,[C(200),C(200),C(60),C(60)],x);T.face([p(s,H(s)+.02,v[0]),p(e,H(e)+.02,v[0]),p(e,H(e)+.16,v[0]),p(s,H(s)+.16,v[0])],M,[C(150),C(150),C(60),C(60)],x);T.face([p(s,H(s)+.16,v[0]),p(e,H(e)+.16,v[0]),p(e,H(e)+.16,v[1]),p(s,H(s)+.16,v[1])],U,[C(80),C(80),C(110),C(110)],x);T.face([p(s,H(s)+.02,W/2),p(e,H(e)+.02,W/2),p(e,H(e)+.02,v[1]),p(s,H(s)+.02,v[1])],[0,-1,0],[C(220),C(220),C(220),C(220)],x)};for(let k=0;k<m;k++)cv(l*k/m,l*(k+1)/m);
  if(!rail)continue;const bar=(s,e,h0,h1,o)=>{for(const g of[-1,1]){const O=o*g;S.met.quad(p(s,H(s)+h0,O),p(e,H(e)+h0,O),p(e,H(e)+h1,O),p(s,H(s)+h1,O),[N[0]*g,0,N[2]*g],null,DARK)}};bar(0,l,.26,.31,.02);bar(0,l,1.14,1.19,.02);const B=Math.round(l/.36);for(let k=0;k<B;k++)bar(k*l/B,k*l/B+(k%7?.02:.06),.16,k%7?1.14:1.26,.015)}}
export function draw(kit){const{S,X,Z,here,y,box:B,rod,hash}=kit,{post,quad,wall,drum,faces}=tools(kit);
 // ---- the concrete walls
 for(const{g,P}of WALL)worn(kit,P.map(p=>[p[0],p[1],0,p[2]]),g);
 drawCut(kit,{quad},worn);

 // ---- 22/5: five storeys of pale panels, at the corner towards Satpaev a stack of blue glass
 {const w=wall(-1490,2430,-1479.6,2429.3,-1482.2,2401.2);if(w)for(let f=0;f<5;f++){w.G(w.L-7,w.L-1.2,1.1+f*3.35,3.3+f*3.35,BLUEG,.14);w.B(S.trim,w.L-4.1,3.65+f*3.35,.12,6.2,.35,.16,WHITE)}}
 // ---- the dormitory: white, beside the windows panels of lilac and blue by turns
 for(const w of faces(-1480,2465,8,()=>true)){const m=Math.round((w.L-1.6)/3.3),d=(w.L-1.6)/m;w.B(S.trim,w.L/2,.1,.05,w.L,1.1,.12,C('#85888a'));for(let i=0;i<m;i++)for(let f=0;f<4;f++){const u=.8+d*(i+.5),h=1.2+f*3.15;w.G(u-.95,u+.45,h,h+1.7,NIGHT,.1);w.B(S.trim,u+.9,h+.85,.05,.75,2.3,.1,(i+f)%2?LILAC:COBALT)}}
 // ---- 609: ten storeys of dark glass, two pale pylons over the roof, a black canopy between them
 for(const w of faces(-1440,2520,2.5,()=>true)){w.G(.15,w.L-.15,.2,35.6,SMOKE,.1);for(let f=1;f<10;f++)w.B(S.met,w.L/2,f*3.55,.12,w.L,.16,.1,STEEL)}
 {const w=wall(-1440,2520,-1427,2523.5,-1427,2517.1);if(w){for(const u of[-.2,w.L+.2])w.B(S.trim,u,18.4,.5,1.5,38.8,1.7,C('#a9acae'));for(let f=1;f<9;f++)for(const u of[2,4.4])w.B(S.trim,u,1.9+f*3.55,.16,.9,1.9,.12,C('#a9acae'));w.B(S.met,w.L/2,4.3,1.9,w.L+3,.5,3.8,DARK)}}
 // ---- Element Tower: greenish blue glass in white frames of three storeys, a slanting brace in every one
 for(const w of faces(-1430,2580,5,()=>true)){w.G(.2,w.L-.2,.2,41.6,TEAL,.1);const m=Math.max(1,Math.round(w.L/15)),d=w.L/m;for(let f=1;f<11;f++)w.B(S.met,w.L/2,f*3.8,.1,w.L,.1,.08,DARK);for(let i=0;i<m;i++)for(let j=0;j<4;j++){const h0=.3+j*10.35,h1=h0+10.1,u0=i*d+.35,u1=(i+1)*d-.35,q=(u,h)=>w.pt(u,h,.35),o=(i+j)%2;for(const u of[u0,u1])rod(S.trim,q(u,h0),q(u,h1),.28,WHITE);for(const h of[h0,h1])rod(S.trim,q(u0,h),q(u1,h),.28,WHITE);rod(S.trim,q(o?u0:u1,h0),q(o?u1:u0,h1),.17,WHITE)}}
 // ---- Forum: a round glass front in the north, a long block of pale stone between piers, in the south plain grey boxes, as in June 2026
 for(const w of faces(-1450,2775,3,(x,z,N)=>x>-1440&&N[0]>-.75)){const c=w.pt(w.L/2,0,0),z=c[2]+Z;if(z<2689){w.G(0,w.L,.3,9,[.05,.09,.08],.1);w.G(0,w.L,9,26,[.12,.075,.1],.1);for(let f=1;f<7;f++)w.B(S.met,w.L/2,f*4,.12,w.L,.12,.08,STEEL)}
  else if(z<2742){w.B(S.trim,w.L/2,12.6,.1,w.L,25.6,.24,FACE);const m=Math.max(1,Math.round(w.L/5.6)),d=w.L/m;for(let i=0;i<=m;i++)w.B(S.trim,Math.min(w.L-.6,Math.max(.6,i*d)),13,.5,1.2,26.4,1,FACE);for(let i=0;i<m;i++)w.G(i*d+.8,(i+1)*d-.8,18.5,24.6,NIGHT,.26);w.G(.8,w.L-.8,.3,3.4,NIGHT,.26)}
  else{for(let h=4;h<28;h+=4)w.B(S.trim,w.L/2,h,.03,w.L,.09,.08,GREYD);w.B(S.trim,w.L/2,2.6,.1,w.L,5.4,.24,C('#8d8f8e'))}}
 for(const[a,b,h,o]of[[[-1375.3,2755.2],[-1379,2742.2],24.5,1.1],[[-1372.9,2779.4],[-1375.3,2755.2],30.5,1.9]]){const w=wall(-1450,2775,...a,...b);if(!w)continue;w.B(S.trim,w.L/2,(h+6)/2,o/2,w.L-.4,h-6,o,GREY);for(let k=10;k<h;k+=4)w.B(S.trim,w.L/2,k,o+.02,w.L-.4,.08,.05,GREYD);for(const u of[w.L/3,w.L*2/3])w.B(S.trim,u,(h+6)/2,o+.02,.08,h-6,.05,GREYD);for(const k of[12,16.5,21])w.G(w.L*.72,w.L*.72+1,k,k+1.1,NIGHT,o+.05)}

 // ---- 7/1: twenty storeys of grey-blue glass with pale lines at the floors
 for(const w of faces(-1340,2495,5,()=>true)){w.G(.3,w.L-.3,4.4,63.4,[.075,.1,.125],.1);w.G(.3,w.L-.3,.3,4,NIGHT,.1);for(let f=0;f<19;f++)w.B(S.met,w.L/2,4.3+f*3.2,.12,w.L,.2,.12,C('#aab2b6'));for(const u of[.25,w.L-.25])w.B(S.trim,u,32,.1,.6,64,.3,C('#99a3a8'))}

 // ---- Keremet at the avenue: sandy plaster, a strip of brick colour, a round bay of blue glass under a small gable, dark shop windows below
 /* a round bay: by floors a band of deep blue glass and above it panes with light frames, a post at every bend; nx, nz: where the street is, the back is left out */
 const bay=(H,x,z,r,h0,h1,nx=0,nz=0,n=14)=>{const p=(k,q,h)=>{const a=k*Math.PI*2/n,u=x-X,v=z-Z;return[u+Math.cos(a)*q,H.y(u,v,h),v+Math.sin(a)*q]};for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,N=[Math.cos(a),0,Math.sin(a)];if((nx||nz)&&N[0]*nx+N[2]*nz<-.35)continue;const face=(m,q,e,f,c)=>quad(m,p(k,q,e),p(k+1,q,e),p(k+1,q,f),p(k,q,f),N,c);
   for(let h=h0,f=0;h<h1-1;h+=3.1,f++){const t=.7+.6*hash(k*3.1+x,f*2.3+z,98),b=.8+.4*hash(f+x,k+z,99);face(S.gl,r+.02,h,h+.95,BLUED.map(v=>v*b));face(S.gl,r,h+1,h+3.05,(hash(k+z,f+x,97)<.22?PALEG:PANEG).map(v=>v*t));face(S.trim,r+.05,h+.93,h+1.02,FRAME);face(S.trim,r+.05,h+3.02,h+3.11,FRAME)}
   const q=p(k,r+.02,h0),w=p(k,r+.02,h1);rod(S.trim,q,w,.035,FRAME)}drum(H,x,z,S.trim,r+.1,h1,r+.1,h1+1.1,BAND,n);drum(H,x,z,S.trim,r+.1,h1+1.1,.05,h1+1.5,ORANGE,n)};
 for(const[x,z,n]of KER)for(const w of faces(x,z,12,(a,b,N)=>N[0]<-.8)){const H=1.4+n*3.1,u=w.L*.3,v=w.L*.7;w.G(.6,w.L-.6,.4,3.5,NIGHT,.14);w.B(S.trim,w.L/2,3.95,.16,w.L,.7,.34,DARK);w.B(S.trim,u,(H+4.4)/2,.06,3.4,H-4.4,.14,ORANGE);w.B(S.trim,v,(H+5.6)/2,.05,6.2,H-3.2,.12,ORANGE);for(let f=1;f<n;f++)w.G(u-.75,u+.75,2.1+f*3.1,3.7+f*3.1,NIGHT,.18);
  const q=w.pt(v,0,.5);bay(w.H,q[0]+X,q[2]+Z,1.9,4.4,H-.2,w.n[0],w.n[2]);const p=(e,h,o)=>w.pt(v+e,h,o);for(const o of[-3,.3])quad(S.trim,p(-3.3,H,o),p(3.3,H,o),p(0,H+2.3,o),p(0,H+2.3,o),w.n.map(k=>k*(o>0?1:-1)),ORANGE);for(const g of[-1,1])quad(S.trim,p(g*3.3,H,-3),p(g*3.3,H,.3),p(0,H+2.3,.3),p(0,H+2.3,-3),[w.n[2]*g*-.57,.82,w.n[0]*g*.57],C('#8d5a3c'))}
 // ---- the two round towers behind: bays of blue glass at the four corners
 for(const[x,z,Q]of ROUND){const w=faces(x,z,3,()=>true)[0];if(w)for(const q of Q)bay(w.H,...q,2.5,7,47.6,0,0,16)}

 // ---- 574, 574/1: pale stone, golden bays in the middle of the walls, a smaller top storey
 for(const[x,z,n]of CREAM){const H=1.4+n*3.1;let one=null;for(const w of faces(x,z,7,()=>true)){one=w;w.B(S.trim,w.L/2,H-.4,.25,w.L,.7,.6,C('#c4bca6'));w.B(S.trim,w.L/2,4.1,.12,w.L,.5,.34,C('#b9b09a'));for(let f=2;f<n-2;f+=5)w.B(S.met,w.L/2,2+(f+1.9)*3.1,.4,1.9,3.1*3.4,.8,GOLD);for(let f=2;f<n-2;f+=5)for(let k=0;k<3;k++)w.G(w.L/2-.7,w.L/2+.7,2.4+(f+k*1.1+.4)*3.1,4.2+(f+k*1.1+.4)*3.1,NIGHT,.83)}
  if(one&&n>20)for(const[s,h]of[[15,3.2],[9,6]])B(S.trim,x-X,one.H.y(x-X,z-Z,H+h/2),z-Z,.707,.707,s,h,s*.8,C(STONE),true)}
 // ---- Metropole: white walls, balconies like drawers, pushed out here and there; the last house has a tall strip of green glass at the corner
 for(const[x,z,n]of WHITES)for(const w of faces(x,z,9,()=>true)){for(let f=2;f<n;f++){const r=hash(w.L*7+f*3,x+f,97);if(r<.42)w.B(S.trim,2.6+(w.L-5.2)*((r*17)%1),1.6+f*3.1,.65,3.6,1.05,1.3,WHITE)}w.G(.5,w.L-.5,.4,3.6,NIGHT,.12);if(n===17){w.B(S.trim,2.2,28,.12,4,50,.24,GREEN);for(const u of[1.3,3.1])w.G(u-.6,u+.6,4.5,52,[.03,.07,.065],.27)}}
}
