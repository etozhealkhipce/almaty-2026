// Kazybek bi, segment 4 of 17: the Old Square to Zheltoksan street (x -751 to -1106, 357 m), both sides, crossing Abylai Khan avenue at a 206-223.
// Outlines, storeys, footways: OpenStreetMap, December 2026. Rows of cars, kerbs, trees, roofs, the stairs: Esri World Imagery of 20 March 2026 (1.5 m off to the north, tall roofs lean south).
// Looks, only looked at: KartaView 7741001 (12 September 2023) and 4904905 (24 March 2022) down Abylai Khan, 7764297 (16 September 2023) and 6198057 (7 October 2022) up Zheltoksan; no drive goes along the segment itself.
// Wikimedia Commons, 3 April 2024 (the glass shells over the underpass, the canopy of number 91). archcode.kz without dates: number 91 (1967, House of Soviets) and 93/95 with the hall (1965, House of Ministries) seen from Kazybek bi. planeta-imen.narod.ru: the north side of the Government House.
// On no picture: the yard sides, the east end of the hall behind the porch, words on the signs of today (plain ones stand here).
import {streetObjects,streetLamp,board,bench,bin,column,tinParapet,shellStairs,ribbonPiers,roadFrame,framePlate,hungSignal,roadSign,wallText,planter,steelPosts,outer} from './street-kit.js';
import {walls,curtain,tone} from './opera-kit.js';
import {C,r2,tools} from './republic-parts.js';

const L0=Math.hypot(355,34),U=[-355/L0,34/L0];
/** a = metres from (-751, 262) to the west, b = metres across, south is plus: the line of kazybek-bi-03.js goes on */
export const at=(a,b)=>r2([-751+a*U[0]+b*U[1],262+a*U[1]-b*U[0]]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]),ring=(...q)=>box4(...q).flat();
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const SALMON=C('#d9a88c'),STONE=C('#8f8a80'),OLIVE=C('#a39a78'),CREAM=C('#d2c6a6'),GRANITE=C('#94675a'),PINK=C('#a98577'),TEAL=C('#148a86'),BLUE=C('#26388a'),FIN=C('#b9bec0'),TERRA=C('#a3654c'),IRON=[.03,.032,.035],GLASS=[.05,.065,.08],GREY=[.42,.42,.4],RUST=C('#77402f'),TIN=[.34,.325,.29],WH=C('#dcd8cd');

// ================================================================ houses
const TOP=36,CUT=4.2,T0=239.5,T1=259.5,SOV={kind:4,shape:0,one:'kazybek-soviets',entrances:[]},MIN={kind:4,lv:5,h:17.6,k:12,sd:.5,shape:0,wall:'#8f8a80',roof:'#c3c6c4',balconies:false};
export const houses=[[...at(249,-34),{gone:true}],[...at(268,-35),{gone:true}],
 [...at(231.6,10.6),{gone:true,pass:true}],[...at(195.7,12),{gone:true,pass:true}],// flat roofs of the map over the underpass: the shells stand there
 [...at(308,-30),{kind:4,lv:5,h:17.4,k:12,sd:.4,shape:0,wall:'#d9a88c',roof:'#9c5a54',balconies:false,entrances:[]}],// Zheltoksan 112
 [...at(277,25),{...MIN,entrances:[at(245.7,26)]}],// Kazybek bi 54 / Abylai Khan 93/95
 [...at(330,33),{kind:4,lv:1,h:15.2,k:15,sd:.2,shape:0,wall:'#8d887f',roof:'#c3c6c4',entrances:[]}],// its hall, 112A
 [...at(286,-92),{kind:4,lv:2,h:7.4,k:4,sd:.4,shape:0,wall:'#cbbfa4',roof:'#8d9290'}],[...at(335,85),{kind:4,lv:3,h:11.2,k:1,sd:.4,shape:1,wall:'#d8bd86',roof:'#a9adab'}]];
export const build=[
 {...SOV,ring:ring(T0,T1,-51.4,-18.2),k:5,lv:10,h:TOP,min:CUT,sd:.4,wall:'#8f9aa3',roof:'#9da19e',far:{k:5,lv:11,h:TOP,wall:'#8f9aa3'}},
 {...SOV,ring:ring(242.2,257.2,-48.6,-20.9),k:5,lv:1,h:4.4,sd:.4,wall:'#6f7a80',roof:'#8d9290',entrances:[at(249.6,-20.9),at(242.2,-36)]},
 {...SOV,ring:ring(T1,276,-51.6,-19.4),k:12,lv:2,h:8,sd:.5,wall:'#d2c6a6',roof:'#8d9290'},
 {kind:1,lv:1,h:3.7,k:15,sd:.2,shape:0,wall:'#2b2a2b',roof:'#d8cfb6',entrances:[],one:'kazybek-cafe',ring:ring(276.8,291.6,-21.9,-14)},
 // the joint between the long wing and the hall, open on the map, closed on the picture
 {...MIN,entrances:[],ring:flat([[315.8,17.2],[320.7,17.05],[320.7,33],[315.8,33.4]])}];

// ================================================================ the ground
const UP=[-U[1],U[0]].map(v=>+v.toFixed(5)),SHELLS=[shellStairs(at(231.9,12),UP,9,6.4),shellStairs(at(195.8,12.6),UP,9,6.4)];
/** west: one yard of asphalt with a row of cars on either side of the lanes; east: the forecourt between the wings of the Government House, asphalt from wall to wall */
export const wide=[R([[339.6,-8.4],[277.5,-8.4],[272,-7.7],[243.6,-7.7],[243.6,11],[339.6,11]]),
 R([[45.4,-4.4],[45.4,1.4],[20,1.4],[20,11.6],[36.6,11.6],[36.6,12.1],[44.2,12.1],[44.2,22.4],[46.6,22.7],[47.8,29.6],[54,36.2],[62,37.4],[62,30.2],[83.2,30.2],[83.2,37.4],[90.5,35.6],[97.4,28.4],[99,21.6],[108.4,21.6],[108.4,11.6],[126.4,11.6],[131.5,9.4],[131.5,1.4],[100.4,1.4],[100.4,-4.4]])];
/** paving laid over that asphalt: the forecourt of number 91 down to the lanes, and the broad steps */
export const pave=[R([[243.4,-7.9],[272.1,-7.9],[277.4,-8.6],[272.6,-3.5],[243.4,-3.5]]),box4(46,99.8,-4.5,6.5)];
const PITS=[[228.7,-13.9],[229.1,-7.4],[228.4,20.6],[229.2,27.1],[228.6,35.8],[239.8,24.4],[240.4,33.1]],soil=(...q)=>[0,box4(...q),null,true],stone=(...q)=>[2,box4(...q),null,true];
const BEDS=[[47.4,53],[93,98.4]],BLOCKS=[63.8,82.8].flatMap(a=>[[a-1.4,a+1.4,-3.9,-1.5],[a-1.4,a+1.4,2.4,5.2]]);
export const inlay=[
 // before the tower and round the underpass, up to the pavement of Abylai Khan; the island of trees between the tower and the cafe
 [2,R([[226.7,-18],[236.6,-18],[236.6,-52],[259.4,-52],[259.4,-7.9],[243.4,-7.9],[243.4,17.4],[245.5,17.5],[245.5,46],[226.7,46]]),null,true],soil(259.4,276.2,-19.3,-7.9),stone(261.4,264.6,-19.4,-7.8),
 ...PITS.map(([a,b])=>[0,box4(a-.8,a+.8,b-.8,b+.8)]),
 // north side to Zheltoksan: paving from the wall to the kerb, a lawn before the western half
 [2,R([[276,-22.4],[276.4,-8.5],[341.7,-8.5],[341.7,-21.4]]),null,true],[0,box4(315,336.6,-15.8,-12)],
 // south side: a strip of earth with the trees, the pavement along the wall, ways to the doors
 soil(247,341.7,11.1,13.5),[2,R([[245.5,13.5],[341.7,13.5],[341.7,16.5],[320.6,16.9],[316,17.2],[245.5,17.5]]),null,true],[2,box4(311.6,319.6,11.1,13.5)],[2,box4(328,331.4,11.1,13.5)],[2,box4(279,281.6,11.1,13.5)],
 // before the shops in the west wall of the hall
 [2,R([[339.9,16.6],[343.4,16.6],[343.6,49.2],[340.3,49]]),null,true],
 [2,box4(191.4,200.4,5.7,8.2),null,true],...SHELLS.map(s=>[null,s.pit])];
export const shut=[box4(311.8,319.3,13.4,17.1),/* the steps of the porch */...SHELLS.map(s=>s.pit),...BEDS.map(([p,q])=>box4(p-.2,q+.2,-1.2,6.2)),...BLOCKS.map(q=>box4(...q))];
export const clear=[R([[226.9,-17.6],[259,-17.6],[276,-19],[276,-21.8],[340.8,-20.9],[340.8,16.4],[245,16.4],[245,45.6],[226.9,45.6]]),box4(46,100,-4.6,30),...SHELLS.map(s=>s.apron)];
export const fences=[...SHELLS.map(s=>s.rim),...[[249.5,278.6],[282,311],[320.2,327.6],[331.8,339.4]].map(([p,q])=>({kind:0,h:.75,P:box4(p,q,11.45,11.45).slice(0,2)}))];

// ================================================================ what stands on it
export const trees=[
 [228.7,-13.9,18.4,'street'],[229.1,-7.4,15.2,'elm'],[228.4,20.6,17.1,'street'],[229.2,27.1,12.6,'elm'],[228.6,35.8,19.2,'street'],[239.8,24.4,10.4,3],[240.4,33.1,13.1,3],
 [266.7,-13.6,14.6,'elm'],[272.6,-15.2,9.2,'elm'],[268.4,-9.6,12.1,'street'],[273.9,-10.3,7.4,'birch'],[260.5,-10.8,8.1,'elm'],
 [316.9,-14.1,9.4,'birch'],[322.6,-13.2,13.7,'elm'],[329.8,-14.6,11.2,'street'],[335.1,-13.4,6.1,'elm'],
 [250.9,12.5,11.8,'elm'],[256.4,12.2,15.7,'street'],[264.9,12.7,9.1,'birch'],[271.2,12.2,16.6,'street'],[285.6,12.6,13.2,'elm'],[290.3,12.1,17.4,'street'],[297.7,12.7,10.6,'birch'],[304.4,12.3,14.8,'elm'],[309.4,12.6,8.4,'birch'],[322.3,12.3,12.4,'birch'],[325.4,12.6,9.7,'birch'],[334.2,12.2,15.1,'elm'],[338.6,12.6,7.6,'elm'],
 // dark spruces beside the steps
 [50.3,3.6,9.8,3],[95.9,2.7,7.2,3],[103.6,-1.6,11.4,3],[109.8,-.9,8.6,3],[41.2,-1.4,8.9,3]].map(([a,b,q,k])=>[...at(a,b),q,k]);
export const lamps=[[262.2,12.3],[300.9,12.4]].map(p=>streetLamp(at(...p),-1.65)).concat([[295.2,-9.4],[338.2,-9.5]].map(p=>streetLamp(at(...p),1.49)),[[9.6,-5.3],[57.6,-5.2],[89.2,-5.3],[139.4,-5.4],[181.8,-5.3]].map(p=>streetLamp(at(...p),1.49,0)));
export const boards=[board(at(203.3,-28.4),5,3,2)];
export const things=[bench(at(236.2,-4.6),95),bench(at(243.2,29.8),275),bench(at(309.2,-12.6),5),bin(at(235.8,-6.6),95),bin(at(326.9,14),0),bin(at(300.2,-11.9),5),bin(at(60.4,-5.6),0)];
const up=r2([-U[1],U[0]]).map((v,i)=>+[-U[1],U[0]][i].toFixed(3)),row=(P,b,k)=>P.map((a,i)=>{const t=(h(a,k)-.5)*.07,g=h(a,k+1)<.24?-1:1,x=up[0]*g,z=up[1]*g;return[...at(a+(h(a,k+2)-.5)*.2,b+(h(a,k+3)-.5)*.5),+(x-z*t).toFixed(3),+(z+x*t).toFixed(3)]});
/** places read from the picture of 20 March 2026, most of them taken */
export const cars=[...row([3.4,6,8.7,14,16.7,22.1,24.8,30.3,35.6,38.2,41,46.4,49,52.4,60.6,63.3,66,68.7,78.3,81,83.8,96.4,101.8,104.5,109.9,112.6,118,123.4,128.8,131.5,136.9,142.3,145,150.6,155.8,158.5,163.9,169.4,172,177.5,182.8,185.5],-21.9,1),
 ...row([4.8,10.2,12.9,20.8,26.3,33.4,36.1,47.8,50.5,63.8,66.5,69.2,77.3,80,82.7,96.2,103.6,106.3,114.7,122.8,133.6,143.2,148.8,151.5,157,162.4,170.6,173.3,178.7,184.1],-10.1,5),
 ...row([279.7,282.4,287.6,290.3,293.2,297.2,300,303.1,312.6,315.4,318.1,323.4,326.1,328.9,334.1,336.8],-5.8,9),...row([245.9,248.7,253.6,262,264.7,277.8,284.9,294.6,297.3,299.9,304.2,308.4,315.1,317.8,320.5,323.3,326.4,333.5],8.25,13)];
export const marks=[[288,1.9,7,3.2,.55],[318,-2.2,4.2,2.6,.45],[259,2.4,5.5,2,.4],[90,-16,8,3,.4],[34,-14.6,5,2.6,.5],[152,-17.2,9,2.2,.45]].map(([a,b,l,w,k])=>[...at(a,b),U[0],U[1],l,w,2,k]);

// ================================================================ drawn near by
const W3=(p,a,b)=>[...at(...p),...at(...a),...at(...b)],IT=[249.5,-30],I4=[280,25],IH=[330,33],IO=[308,-30],IK=[284,-18],IL=[268,-30];
const FACE={ts:W3(IT,[T1,-18.2],[T0,-18.2]),te:W3(IT,[T0,-18.2],[T0,-51.4]),tw:W3(IT,[T1,-51.4],[T1,-18.2]),tn:W3(IT,[T0,-51.4],[T1,-51.4]),
 ls:W3(IL,[276,-19.4],[T1,-19.4]),os:W3(IO,[340.6,-21.5],[275.7,-22.5]),ow:W3(IO,[340.9,-38.1],[340.6,-21.5]),
 kn:W3(I4,[245.6,17.5],[320.6,17.15]),ke:W3(I4,[245.9,101.2],[245.6,17.5]),hn:W3(IH,[320.5,16.9],[339.4,16.6]),hw:W3(IH,[339.4,16.6],[340,48.7]),
 cs:W3(IK,[291.6,-14],[276.8,-14]),cw:W3(IK,[291.6,-21.9],[291.6,-14]),ce:W3(IK,[276.8,-14],[276.8,-21.9])};
const pane=(S,W,u,y0,y1,w,bars=1,frame=IRON,glass=GLASS)=>{const y=(y0+y1)/2,q=y1-y0;W.B(S.met,u,y,.09,w+.14,q+.14,.12,frame);W.B(S.gl,u,y,.11,w,q,.12,glass);for(let i=1;i<=bars;i++)W.B(S.met,u-w/2+w*i/(bars+1),y,.185,.05,q,.03,frame)};
/** steps from the floor of a house down to the ground before its door: as many as the slope asks for, none hang */
const stoop=(kit,W,u,w=2.4,d=1.1)=>{const q=W.at(u,0,d+.5),g=q[1]-kit.y(q[0]+kit.X,q[2]+kit.Z)-.13;if(g<0)return-g;const n=Math.max(1,Math.min(9,Math.ceil(g/.17)));for(let i=0;i<n;i++){const top=.02-i*.17,l=d+i*.3;W.B(kit.S.trim,u,top-.5,l/2,w+i*.12,1,l,PINK.map(v=>v*(1-.05*(i%3))))}return 0};
const cooler=(S,W,u,y)=>W.B(S.met,u,y,.24,.82,.56,.38,GREY.map(v=>v*(.85+.3*h(u,y))));

/** number 91: eleven storeys, the first drawn back behind round pillars under a wide teal canopy; blue panels under the windows, metal fins east and west, sun shades on the south, a strip of yellowish glass before the stairs in the west */
function tower(kit,wall,place){
 const{S}=kit,fh=(TOP-CUT)/10,y=j=>CUT+j*fh;
 for(const n of['ts','te','tw','tn']){const W=wall(n);if(!W)continue;const L=W.L,m=n==='te'?2.6:n==='ts'?2:.7;
  W.B(S.trim,L/2,CUT+.35,m/2,L+(n==='ts'||n==='tn'?2*.7:0),1.15,m,TEAL);W.B(S.trim,L/2,CUT+.95,m/2,L,.08,m-.1,n==='ts'||n==='te'?TERRA:GREY);
  for(let j=1;j<10;j++)W.B(S.met,L/2,y(j)+.42,.2,L-.1,.86,.4,BLUE.map(v=>v*(.9+.2*h(j,L))));
  W.B(S.trim,L/2,TOP-.2,.3,L+.5,.5,.6,GREY);
  if(n==='ts')for(let j=2;j<=10;j++){W.B(S.met,L/2,y(j)-.32,.75,L,.06,1.1,FIN.map(v=>v*.8));for(let i=0;i<=5;i++)W.B(S.met,.2+(L-.4)*i/5,y(j)-.42,.6,.06,.1,1.2,GREY)}
  if(n==='te'||n==='tw')for(let i=0,k=Math.round(L/1.55);i<=k;i++){const u=L*i/k;if(n==='tw'&&u>17&&u<25.5)continue;W.B(S.met,Math.max(.1,Math.min(L-.1,u)),(y(1)+TOP)/2,.55,.09,TOP-y(1)-.8,.62,FIN.map(v=>v*(.88+.24*h(i,3))))}
  if(n==='tw'){W.B(S.met,21,(y(1)+TOP)/2,.27,3.6,TOP-y(1)-1,.3,GREY);W.B(S.gl,21,(y(1)+TOP)/2,.32,3.3,TOP-y(1)-1.2,.26,[.24,.225,.13]);for(let j=1;j<=10;j++)W.B(S.met,21,y(j),.475,3.4,.12,.05,GREY)}
  if(n==='te')wallText(kit,W,'БАНК',L*.62,CUT+.36,.78,WH,{offset:m+.02});
  // pillars under the edge, deep enough for the slope
  if(n==='te'||n==='ts')for(let i=0,k=n==='te'?7:4;i<=k;i++){const u=.6+(L-1.2)*i/k;W.B(S.trim,u,1.3,m-.6,.5,5,.5,FIN)}}
 for(const[a,b]of[...Array.from({length:8},(_,i)=>[T0-2,-18.8-(32*i/7)]),...Array.from({length:5},(_,i)=>[T1-.6-18.8*i/4,-16.8])])place(a,b)?.post(0,0,.32);
}

/** number 112, salmon plaster: ribbons of dark glass between plain piers, three rods of shade over each, a grey ledge over the ground floor, a cafe in the cut corner to Zheltoksan */
function orange(kit,wall){
 const{S}=kit,H=17.4,fh=(H-1)/5,W=wall('os'),Q=wall('ow'),D=[.09,.08,.075];
 if(W){const L=W.L,n=11,bw=L/n;ribbonPiers(kit,W,n,{w:.75,h0:.7+fh,h1:H-.1,color:SALMON});W.B(S.trim,L/2,2,.05,L,4.2,.1,SALMON);W.B(S.trim,L/2,.2,.09,L+.04,1,.18,GRANITE.map(v=>v*.8));
  for(let j=1;j<5;j++)for(let i=0;i<n;i++)for(let k=0;k<3;k++)W.B(S.met,bw*(i+.5),.7+j*fh+2.72+k*.13,.42+k*.02,bw-.5,.045,.05,D);
  for(let j=1;j<5;j++)for(let i=0;i<=n;i++)W.B(S.met,Math.max(.2,Math.min(L-.2,bw*i)),.7+j*fh+2.86,.24,.05,.05,.46,D);
  W.B(S.trim,L/2,4.15,.55,L,.32,1.1,C('#8f908c'));W.B(S.trim,L/2,H-.1,.2,L+.3,.5,.5,C('#8d9290'));
  for(let i=0;i<n;i++){const u=bw*(i+.5);if(u>L-17.5)continue;/* the cafe stands before these */if(i===0){pane(S,W,u,.3,2.9,4,3);continue}if(i===5){const e=stoop(kit,W,u,3,1.3);W.B(S.met,u,1.35+e,.1,1.8,2.6,.12,IRON);W.B(S.gl,u,1.45+e,.13,1.5,2.2,.1,GLASS);W.B(S.trim,u,3+e,.7,3,.16,1.4,WH);continue}for(const g of[-1.5,1.5])pane(S,W,u+g,1.3,2.8,1.25,1,WH)}
  W.B(S.trim,2.6,3.55,.75,5.2,.9,1.5,WH);wallText(kit,W,'КОФЕЙНЯ',2.6,3.55,.42,IRON,{offset:1.52});for(const a of[1.5,3.6])for(let j=2;j<5;j++)if(h(a,j)<.6)cooler(S,W,bw*(a+3)+.2,.7+j*fh+.45)}
 if(Q){const L=Q.L;Q.B(S.trim,L/2,H/2-.1,.06,L,H-.2,.12,SALMON);for(let j=1;j<5;j++)pane(S,Q,L*.62,.7+j*fh+.8,.7+j*fh+2.5,1.2,1,D);Q.B(S.trim,L/2,.2,.1,L+.04,1,.2,GRANITE.map(v=>v*.8));Q.B(S.trim,L/2,H-.1,.2,L+.3,.5,.5,C('#8d9290'));
  Q.B(S.trim,L-4.4,3.55,.75,8.8,.9,1.5,WH);wallText(kit,Q,'КОФЕЙНЯ',L-4.4,3.55,.46,IRON,{offset:1.52});for(const u of[L-7.4,L-2.2])pane(S,Q,u,.4,2.9,2.8,2);Q.B(S.met,L-4.7,1.35,.16,1.5,2.5,.1,IRON);Q.B(S.gl,L-4.7,1.45,.2,1.2,2.1,.08,GLASS);stoop(kit,Q,L-4.7,3,1.2);cooler(S,Q,L*.62+1.4,8.6);cooler(S,Q,L*.62-1.5,12)}
 // two storeys of cream plaster with narrow panes between the tower and the salmon house
 const K=wall('ls');if(K){const L=K.L;K.B(S.trim,L/2,1.9,.05,L,3.6,.1,CREAM);K.B(S.trim,L/2,7.9,.25,L,.4,.5,WH);for(let u=.8;u<L;u+=.86)K.B(S.trim,u,5.3,.1,.14,2.2,.16,WH);for(const u of[2.2,5.6])pane(S,K,u,.9,2.9,2.6,3,WH);const d=L-4.4;K.B(S.met,d,1.4,.1,3.6,2.8,.12,GREY);K.B(S.gl,d,1.4,.14,3.4,2.6,.1,GLASS);for(const g of[-.85,0,.85])K.B(S.met,d+g,1.4,.22,.07,2.6,.05,WH);K.B(S.trim,d,3.35,1.2,5.4,.5,2.4,WH);stoop(kit,K,d,4.6,1.8)}
 // the cafe: black slats, a red board
 for(const n of['cs','cw','ce']){const V=wall(n);if(!V)continue;const L=V.L,k=Math.floor(L/.42);for(let i=0;i<k;i++)if(n!=='cs'||i%9>6||i<2||i>k-3)V.B(S.trim,L*(i+.5)/k,1.7,.06,.2,3.2,.1,IRON.map(v=>v*(1+.9*h(i,5))));V.B(S.met,L/2,3.35,.1,L+.2,.8,.24,C('#23211f'));if(n!=='cs')continue;
  for(let i=0;i<4;i++)pane(S,V,1.9+i*3.05,.8,2.8,2.5,2,IRON,[.075,.07,.06]);V.B(S.met,L-4,3.35,.18,7.4,.62,.2,C('#a3221e'));{const e=stoop(kit,V,L-1.4,1.6,.8);V.B(S.met,L-1.4,1.25+e,.14,1.2,2.3,.12,C('#4a3a2a'));V.B(S.gl,L-1.4,1.35+e,.18,.9,1.9,.1,GLASS)}wallText(kit,V,'КАФЕ',L-4,3.35,.44,WH,{offset:.3})}
}

/** Kazybek bi 54, the House of Ministries: grey stone in long bands under a parapet of old corrugated tin, a porch of red granite; and its hall, a blank box with one great window that hangs over the ground floor */
function ministry(kit,wall,place){
 const{S}=kit,H=17.6,fh=(H-1)/5,N=wall('kn'),E=wall('ke');
 if(E){tone(kit,at(245.9,101.2),at(245.6,17.5),OLIVE);ribbonPiers(kit,E,14,{w:.7,h0:.5,h1:H-.1,color:OLIVE});tinParapet(kit,E,{h0:H-1.3,h1:H+.9,o0:.12,o1:.3,step:1.1,color:TIN.map(v=>v*1.1)})}
 if(N){const L=N.L;ribbonPiers(kit,N,13,{w:.85,h0:.5,h1:H-.1,color:STONE});for(let j=1;j<5;j++)N.B(S.trim,L/2,.7+j*fh+.02,.05,L,.05,.12,STONE.map(v=>v*.6));N.B(S.trim,L/2,.1,.08,L,1.2,.16,STONE.map(v=>v*.55));tinParapet(kit,N,{h0:H-1.3,h1:H+.9,o0:.12,o1:.3,step:1.1,color:TIN});
  const u=70;/* the porch */N.B(S.trim,u,3.95,1.45,8.2,1.15,2.9,RUST);N.B(S.trim,u,4.62,1.5,8.5,.2,3.05,RUST.map(v=>v*1.3));for(const e of[-3.6,-1.3,1.3,3.6])N.B(S.trim,u+e,.7,2.45,.5,5.6,.5,RUST.map(v=>v*.9));N.B(S.met,u,1.75,.1,5.6,2.9,.14,IRON);N.B(S.gl,u,1.75,.14,5.4,2.7,.12,GLASS);for(const e of[-1.4,0,1.4])N.B(S.met,u+e,1.75,.23,.08,2.7,.05,GREY);
  stoop(kit,N,u,7.6,1.9);wallText(kit,N,'САЛЫҚ • НАЛОГИ',u,3.95,.42,C('#c8a55c'),{offset:2.92,w:.3});
  N.B(S.met,34.6,1.35,.1,1.5,2.5,.14,IRON);N.B(S.trim,34.6,2.85,.55,2.4,.14,1.1,GREY);stoop(kit,N,34.6,2.2,.7);for(const[q,j]of[[8.6,1],[14.2,3],[21.4,2],[27.7,4],[43.3,1],[48.9,3],[55.2,2],[60.1,4]])cooler(S,N,q,.7+j*fh+.4)}
 const V=wall('hn'),Q=wall('hw'),HH=15.2,PALEB=C('#8fb0c4');
 if(V){const L=V.L;V.B(S.trim,L/2,.2,.08,L+.04,1.1,.16,STONE.map(v=>v*.55));V.B(S.trim,L/2,8.9,.45,L,9.6,.9,STONE);curtain(kit,outer(V,.86),L/2,8.95,L-1.1,8.5,12,2,[.12,.15,.16],GREY);
  for(const[u,w,n]of[[4.6,7.6,5],[13.8,9,5]])pane(S,V,u,3,3.75,w,n,WH,PALEB);pane(S,V,13.8,.75,2.8,9,4,WH,PALEB.map(v=>v*.75));V.B(S.met,6.2,1.3,.12,2,2.5,.14,WH);V.B(S.gl,6.2,1.4,.17,1.6,2.1,.1,GLASS);V.B(S.met,6.2,1.4,.24,.08,2.1,.04,WH);stoop(kit,V,6.2,2.6,1.1);for(const u of[2,3.2,8.4])cooler(S,V,u,3.4);
  tinParapet(kit,outer(V,.8),{h0:13.6,h1:HH+.9,o0:.12,o1:.3,step:1.1,color:TIN})}
 if(Q){const L=Q.L;for(let j=0;j<9;j++)Q.B(S.trim,L/2,4.3+j*1.2,.01,L,.03,.03,STONE.map(v=>v*.62));Q.B(S.trim,L/2,.2,.08,L+.04,1.1,.16,STONE.map(v=>v*.55));for(let i=0;i<8;i++){const u=2.2+i*4;pane(S,Q,u,3,3.7,3.3,2,WH,PALEB);if(i%3!==2)pane(S,Q,u,.8,2.8,2.9,2,WH,PALEB.map(v=>v*.7));else{Q.B(S.met,u,1.35,.1,1.5,2.5,.12,WH);Q.B(S.gl,u,1.4,.14,1.2,2.1,.1,GLASS);stoop(kit,Q,u,2.2,.9)}}
  wallText(kit,Q,'МАГАЗИН',8.4,4.55,.62,C('#a3221e'),{offset:.12});wallText(kit,Q,'ОПТИКА',18.6,4.5,.56,BLUE,{offset:.12});for(const[u,y]of[[3.1,6.4],[5.2,8],[8.8,7.1],[12.4,9.3],[15.9,6.6],[22.3,8.2]])cooler(S,Q,u,y);Q.B(S.met,L/2,HH-.6,.1,L,1.3,.16,TIN.map(v=>v*.8))}
}

/** a kerb between two points of the street where paving lies over asphalt: flush with the paving */
function kerb(kit,[p,q]){const{S,X,Z,y,here,box}=kit,A=at(...p),B=at(...q),L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(L/2)),t=[(B[0]-A[0])/L,(B[1]-A[1])/L];for(let i=0;i<n;i++){const x=A[0]+(B[0]-A[0])*(i+.5)/n,z=A[1]+(B[1]-A[1])*(i+.5)/n;if(here(x,z))box(S.trim,x-X,y(x,z)+.045,z-Z,t[0],t[1],L/n-.012,.2,.18,GREY.map(v=>v*(.92+.16*h(x,z))),true)}}
/** the way up to the Government House from the street: broad low steps of red granite between two beds with dark walls, four blocks on them, and the portico with four columns before the hall behind */
function steps(kit,place){
 const{S,X,Z,y,here}=kit;if(!here(...at(72,0)))return;const{quad}=tools(kit),n=8,b0=-4.3,b1=6.45,d=(b1-b0)/n,P=(a,b,hb,o)=>{const p=at(a,b),q=at(a,hb);return[p[0]-X,y(...q)+o,p[1]-Z]};
 for(let i=0;i<n;i++)for(let k=0;k<9;k++){const p=53.2+k*39.6/9,q=p+39.6/9,b=b0+i*d,c=(i%3===2?PINK:GRANITE).map(v=>v*(.9+.2*h(k,i))),o=.145;
  quad(S.trim,P(p,b,b+d,o),P(q,b,b+d,o),P(q,b+d,b+d,o),P(p,b+d,b+d,o),[0,1,0],c);quad(S.trim,P(p,b,b,.05),P(q,b,b,.05),P(q,b,b+d,o),P(p,b,b+d,o),[-U[1],0,U[0]],c.map(v=>v*.55))}
 const block=(a0,a1,b0,b1,t,c)=>{const q=place((a0+a1)/2,(b0+b1)/2);if(!q)return;q.B(S.trim,0,0,t/2-.2,a1-a0,t+.4,b1-b0,c,false);q.B(S.trim,0,0,t+.04,a1-a0+.16,.12,b1-b0+.16,c.map(v=>v*1.25),true)};
 for(const[p,q,r,s]of BLOCKS)block(p,q,r,s,.95,GRANITE);for(const[p,q]of BEDS){block(p-.2,q+.2,-1.2,-.8,.85,GRANITE);block(p-.2,q+.2,5.8,6.2,.75,GRANITE);for(const e of[p,q])block(e-.2,e+.2,-.8,5.8,.8,GRANITE);block(p+.2,q-.2,-.8,5.8,.55,C('#5a4a38'));const m=place((p+q)/2,2.5);if(m)for(let i=0;i<34;i++)m.B(S.trim,(h(i,p)-.5)*(q-p-1),(h(i,q)-.5)*5.6,.68,.4+.3*h(i,3),.26+.3*h(i,4),.4+.25*h(i,5),C(h(i,6)<.2?'#b04a52':h(i,6)<.3?'#d3b04a':'#48682f'),true)}
 kerb(kit,[[46,6.5],[99.8,6.5]]);kerb(kit,[[46,1.5],[46,6.5]]);kerb(kit,[[99.8,1.5],[99.8,6.5]]);
 // the floor of the house is that of its front on Tole bi, higher than the ground here
 const F=y(-810,402)-y(...at(72.4,27.8)),SH=C('#c2ab8b'),PL=C('#d9d2c2'),q=place(72.4,27.8);if(!q)return;const T=F+17.6;
 q.B(S.trim,0,0,.35,21.4,1.5,4.6,GRANITE,false);for(let i=0;i<3;i++)q.B(S.trim,0,2.5+i*.4,.75-i*.3,20.6,.3,.5,PINK,true);for(const a of[-8.6,-2.9,2.9,8.6])column(place(72.4-a,27),T,.82,PL);
 q.B(S.trim,0,-.1,T+1,21.2,2,4.4,SH,true);q.B(S.trim,0,.1,T+2.2,22.2,.45,5.2,SH.map(v=>v*.9),true);q.B(S.trim,0,-.2,T+3.1,20.8,1.5,4.2,SH,false);q.B(S.trim,0,-.2,T+3.95,21.6,.25,4.8,SH.map(v=>v*.9),true);
 for(const a of[-5.7,0,5.7]){q.B(S.met,a,-2.18,2.6,2.5,3.4,.16,C('#4b3324'));q.B(S.gl,a,-2.1,2.7,2.1,3,.12,GLASS);q.B(S.met,a,-2,2.7,.1,3,.06,C('#4b3324'))}
}

export function draw(kit){
 const{S,X,Z,here}=kit;if(Z!==0||X!==-1024&&X!==-1536)return;const{wall}=walls(kit,FACE),place=streetObjects(kit,at,U);
 tower(kit,wall,place);orange(kit,wall);ministry(kit,wall,place);steps(kit,place);for(const s of SHELLS)s.draw(kit);
 // troughs before the cafe and the tower, white posts along the edge of the square
 for(const[a,b]of[[279,-12.4],[283.6,-12.3],[289.4,-12.5],[247.8,-14.4],[253.9,-14.2]]){const q=place(a,b);if(!q)continue;planter(q,1.8,.6,.55,C('#6a655e'));for(let u=-.65;u<=.65;u+=.32)q.B(S.trim,u,0,.66,.28,.26+.16*h(a+u,2),.34,C(h(a+u,5)<.25?'#a8424a':'#46662f'),true)}
 kerb(kit,[[243.5,-3.5],[272.6,-3.5]]);kerb(kit,[[272.6,-3.5],[277.3,-8.5]]);
 steelPosts(place,[245,247.6,250.4,253.1,255.7,258.2].map(a=>[a,-4.1]),{h:.8,r:.09,color:[.66,.66,.63]});
 roadSign(place(276.6,-9.1),{kind:'parking',g:-1,h:2.5,w:.6});roadSign(place(205,-9.6),{kind:'parking',g:1,h:2.5,w:.6});roadSign(place(340.7,12),{kind:'cross',g:1,h:2.7,w:.7});
 // the frame over Zheltoksan before the crossing, for those who come from the south
 roadFrame(kit,at(346.5,21.6),at(367.4,21.6),{bays:16});framePlate(place(352.6,21.6,90),'ssr',{g:-1});framePlate(place(355,21.6,90),'',{g:-1});framePlate(place(358.9,21.6,90),'ls',{g:-1});hungSignal(place(356.6,21.6,90),6.1,-1);
}
