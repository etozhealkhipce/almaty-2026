// Kazybek bi, segment 3 of 17: Mukan Tulebaev street to the Old Square (x -396 to -751, 357 m), both sides. East of x -605 it is the hand-made centre (centreFix, src/city/centre.js), west of it the tiles (the fields below).
// Outlines, addresses, storeys: OpenStreetMap, December 2026. Kerbs, roofs, rows of parked cars: Esri World Imagery of 20 March 2026 (1.5 m off to the north, tall roofs lean south; the red tents of a fair on the square that day are left out).
// Looks, only looked at: KartaView 6211849 (October 2022, along the street up to Tulebaev), 4812393 (March 2022) and 6046249 (September 2022) across it on Nazarbaev; no drive goes along the segment itself.
// Houses: the bank, Nazarbaev 100A: a visitor's photograph on a city guide; Kazybek bi 48 / Nazarbaev 111 (2002, seven storeys): a catalogue of new houses, up to May 2023; Panfilov 98 (nine storeys): a catalogue of offices; Panfilov 100
// (House of the People's Commissariats, 1934): a walk with a guide, August 2023; school 28: a page on the old schools and the drives. Its front stands 4 m behind the line of the map (seen from above).
// On no picture: the front of the school between the trees, the wing of Panfilov 100 along the street, the walls of the low bar before number 65 (its roof and its red corner are seen), the yards.
import {stalin,modern,centreWall,centreKit,streetObjects,wallText,archWindow,archGable,archCanopy,framedWindow,curvedArm,signalArm,roadSign,column,planter,roundHole,lightPoster,awning,outer,bench,bin,streetLamp} from './street-kit.js';
import {walls} from './opera-kit.js';
import {C,tools} from './republic-parts.js';
import {laySquare} from '../../square/streets.js';

const L0=Math.hypot(355,34),U=[-355/L0,34/L0],r2=v=>Math.round(v*100)/100;
/** a = metres from Tulebaev to the west, b = metres across, south is plus */
export const at=(a,b)=>[r2(-396+a*U[0]+b*U[1]),r2(228+a*U[1]-b*U[0])];
const ab=(x,z)=>[(x+396)*U[0]+(z-228)*U[1],(x+396)*U[1]-(z-228)*U[0]],R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ================================================================ the hand-made centre, a 0 to 210
const BANK=34451,KAZ=34448,SCHOOL=68011,PART=86668,CORNER=86750,LONG=86749,BH=14.4,KH=23.2,FH=3.05;
/** the front of the bank runs a little askew */
const bb=a=>-27.3-(a-28.9)*.01254;
const mid=e=>ab(...e.mid);
const looks=new Map([
 [BANK,{kind:4,lv:4,h:BH,k:4,sd:.5,wall:'#d8cfbb',roof:'#b9654f',shape:0,blind:e=>{const[a,b]=mid(e);return b>-30||a>112}}],
 [KAZ,{kind:4,lv:7,h:23,k:12,sd:.4,wall:'#cfcdc6',roof:'#a9aca8',shape:0,blind:e=>mid(e)[0]<172}],
 [SCHOOL,stalin({kind:8,lv:2,h:9.4,wall:'#e2ca90',roof:'#4f8468',sd:.5})],
 [CORNER,modern({lv:7,h:KH,k:11,wall:'#94705a',roof:'#a3988b',sd:.5,shape:0,shops:0,balconies:false,blind:e=>mid(e)[1]<26.5})],
 [LONG,modern({lv:7,h:KH,k:11,wall:'#94705a',roof:'#8f8f88',sd:.5,shape:0,shops:0,balconies:false,blind:e=>mid(e)[1]<26.5})]]);
/** the round corner of the seven storeys, from Nazarbaev to Kazybek bi */
const ARC=[0,1,2,3,4].map(k=>{const t=k*Math.PI/8;return[171.6-4.7*Math.cos(t),25.9-4.7*Math.sin(t)]});
const SOUTH=[[176.6,21.2],[177,22.5],[185,22.5],[185.4,21.2],[192.2,21.2],[192.6,22.5],[198.2,22.5],[198.6,21.2],[205,21.2],[205.4,22.5],[209.2,22.5]];
const RINGS=new Map([
 [CORNER,[...ARC,...SOUTH.slice(0,2),[181.8,22.5],[181.8,35.8],[178.4,36],[178,47.6],[166.9,47.1]]],
 [LONG,[[181.8,22.5],...SOUTH.slice(2),[209.2,35.5],[181.8,35.8]]],
 // the map has the front wing twice and 4 m too near to the street: one of the two is kept out of sight inside the other
 [PART,[[60,37],[64,37],[64,41],[60,41]]]]);
const BAR={a0:195.2,a1:218,b0:-26.3,b1:-16.7,h:4};

// ---------------------------------------------------------------- the ground
/** both rows of parked cars stand in lanes of their own: 20 m from kerb to kerb, the map has 13 */
const kn=a=>-8.1-(a-162.7)*.0086;
const GROUND=[
 // north: trees in a narrow strip behind the kerb; west of Nazarbaev lawn at the corner, then paving from the shops to the kerb
 {k:'soft',P:R([[29,-12.45],[87.6,-12.45],[87.6,-11.19],[29,-11.19]])},{k:'soft',P:R([[92.5,-12.6],[131.4,-12.6],[131.4,-11.19],[92.5,-11.19]])},
 {k:'pave',P:R([[93,-28.6],[118.8,-28.9],[118.8,-15],[93,-15]])},{k:'pave',P:R([[70.3,-27.9],[76.4,-28],[76.4,-14.9],[70.3,-14.9]])},
 {k:'soft',P:R([[164,-12.4],[184.5,-12.4],[184.5,kn(184.5)-.14],[164,kn(164)-.14]])},
 {k:'pave',P:R([[184.5,-14.6],[210.6,-14.6],[210.6,kn(210.6)-.14],[184.5,kn(184.5)-.14]])},{k:'pave',P:R([[167,-26.2],[210.6,-26.6],[210.6,-14.4],[167,-14.4]])},
 // south: earth with the trees, one pavement behind it
 {k:'soft',P:box4(22,34.7,9.64,12.2)},{k:'pave',P:box4(22,34.7,12.2,15.3)},{k:'soft',P:box4(39.9,134,9.64,12.2)},{k:'pave',P:box4(39.9,134,12.2,15.3)},{k:'pave',P:R([[134,9.64],[140.4,9.64],[142.9,12.2],[142.9,15.3],[134,15.3]])},
 {k:'soft',P:box4(163.6,208.4,10.34,13.5)},
 // ground that the wing of the school leaves free
 {k:'soft',P:box4(46,119.3,25.9,30.2),open:true},{k:'pave',P:box4(74,77.2,15.2,29.9),open:true},{k:'pave',P:box4(119.4,133,35.2,39.6)},
 {k:'road',P:R([[28.8,-5.9],[135.8,-5.9],[135.8,-7.9],[132.5,-11.05],[31.3,-11.05],[28.8,-8.4]])},
 {k:'road',P:R([[16.9,5],[143.2,5],[143.2,9.5],[19.4,9.5],[16.9,7.3]])},{k:'road',P:R([[140.6,9.48],[143.2,9.48],[143.2,12.1]])},
 {k:'road',P:R([[156.58,4.9],[210.7,4.6],[210.7,10.2],[156.58,10.2]])},{k:'road',P:R([[156.55,10.18],[160,10.18],[156.55,13.6]])}];
const KERBS=[[[135.8,-7.9],[132.5,-11.05],[92.3,-11.05]],[[87.9,-11.05],[31.3,-11.05],[28.8,-8.4],[28.8,-6.2]],[[16.9,7.3],[19.4,9.5],[35.1,9.5]],[[39.65,9.5],[140.6,9.5],[143.15,12.1]],[[156.55,13.6],[160,10.2],[208.75,10.2]]].map(flat);

// ---------------------------------------------------------------- what stands on it
const SIGNS=[[46.4,-11.75,'parking',-1],[99.2,10.3,'parking',1],[130.4,-11.8,'cross',-1],[23,10.4,'cross',1],[166.4,11.2,'cross',1]];
const LAMPS=[[38.5,-11.75],[102.2,-11.85],[70.5,10.35],[198.1,11.1]],THIN=[[18.6,-8.3],[20.8,10.5]],LIGHTS=[[134.3,-12.4,0,6.6],[161.6,13.2,180,6.6]],POSTER=[160.2,19.3];
const PORTICO=[31.9,35.3,36.2,39.4,40.3,43.7].map(b=>[121,b]),BOXES=[[198,-9.55],[200.5,-9.5],[203,-9.6],[208.6,-9.6]],MOUTHS=[[20,29.6,-1],[86.4,94,-1],[33.4,41.4,1],[132,144,0],[156,164.6,0]];

export function centreFix(W0){
 const W=laySquare(W0,GROUND,KERBS),area=P=>P.reduce((s,v,i)=>i%2?s:s+v*P[(i+3)%P.length]-P[(i+2)%P.length]*P[i+1],0);
 const dress=(b,l)=>({...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}}),way=(P,b)=>{const p=flat(P);if(area(p)*area(b.P)<0)return R([...P].reverse()).flat();return p};
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id),r=RINGS.get(b.id);if(!l&&!r)return b;const n=l?dress(b,l):{...b,lv:1,h:2,s:'flat',look:{kind:4,lv:1,k:4,sd:.5,wall:'#e2ca90',blind:()=>true}};if(r)n.P=way(r,b);
  if(b.id===SCHOOL)n.P=Array.from({length:b.P.length/2},(_,i)=>{const[p,q]=ab(b.P[2*i],b.P[2*i+1]);return at(p,q<30?30:q<37?37.5:q<42?41.5:q<46?48.4:q)}).flat();return n});
 // the low bar before number 65: only its roof is on the picture from above, the map has not got it
 const own=new Set([BANK,CORNER,LONG].map(id=>buildings.findIndex(b=>b.id===id))),kaz=buildings.find(b=>b.id===KAZ);
 if(kaz)buildings.push({...dress(kaz,{kind:1,lv:1,h:BAR.h,k:8,sd:.4,wall:'#7c2620',roof:'#b3b5b0',shape:0,blind:()=>true}),id:278065,H:[],k:'retail',P:way([[BAR.a0,BAR.b0],[BAR.a1,BAR.b0],[BAR.a1,BAR.b1],[BAR.a0,BAR.b1]],kaz)});
 // the rows of the map stand where the parked cars are: every tree of the kerb steps behind the new one, by no rule and never in a way
 const taken=[...LAMPS,...SIGNS,...THIN,...LIGHTS],trees=[],row=[];
 for(const t of W.trees){const[a,b]=ab(t[0],t[1]);if(a<16||a>211||b<-31||b>31){trees.push(t);continue}
  const N=b<0;if(b>-7&&b<5)continue;if(!(N?b>-12.9:b<13)){// the gardens: free ways, forecourts and walls
   if(a>93&&a<119.5&&b<-14.8||a>69.5&&a<77.2&&N||a>73&&a<78.2&&!N||a>166&&N||b>28&&a>45&&a<123||a>120&&b>30&&b<45||a>165.5&&b>19.8)continue;trees.push(t);continue}
  const A=a+(h(a,3)-.5)*2.6,B=a>163?(N?-10.7-h(a,4)*.7:11.5+h(a,4)*1.1):N?-11.85-h(a,4)*.2:10.55+h(a,4)*1;
  if(MOUTHS.some(([p,q,s])=>A>p&&A<q&&(!s||s<0===N))||a>210||h(a,6)<.06)continue;if(taken.some(p=>Math.hypot(p[0]-A,p[1]-B)<1.4)||row.some(p=>Math.hypot(p[0]-A,p[1]-B)<4.4))continue;
  row.push([A,B]);trees.push([...at(A,B),r2(t[2]*(.72+.42*h(a,5))),t[3]])}
 const lamps=W.lamps.filter(l=>{const[a,b]=ab(l[0],l[1]);return!(a>17&&a<210&&Math.abs(b)<9.6)});
 const shrubs=(W.shrubs||[]).filter(s=>{const[a,b]=ab(s[0],s[1]);return!(a>16&&a<211&&(b>-11.3&&b<10.4||a>92&&a<119.6&&b<-14.4&&b>-29||a>69.6&&a<77&&b<0&&b>-29||a>166&&b<-13&&b>-27||b>28&&b<49&&a>45&&a<120||a>73.4&&a<78&&b>14&&b<31||a>165&&b>19.8&&b<48))});
 for(let a=47.2;a<92;a+=1.15){if(a>69&&a<77.8)continue;for(const q of[-16.6,-19.2,-21.8,-24.4])if(h(a,q)>.42)shrubs.push([...at(a+h(a,q+1),q+(h(a,q+2)-.5)*1.6),r2(.9+h(a,q+3)*1.1),0])}
 const post=(p,r)=>[...at(p[0],p[1]),r],wall=(a,b,l,w)=>{const p=at(a,b);return{x:p[0],z:p[1],ry:Math.atan2(-U[1],U[0]),hl:l/2,hw:w/2}};
 return{...W,buildings,trees,shrubs,lamps:[...lamps,...LAMPS.map(([a,b])=>[...at(a,b),b<0?-1.48:1.67,1])],shops:W.shops.filter(s=>!own.has(s[5])),
  zebra:W.zebra.map(z=>{const[a,b]=ab(z[0],z[1]);return Math.abs(b)<3&&Math.abs(a-136)<2?[...at(136.2,.85),z[2],z[3],17.2]:Math.abs(b)<3&&Math.abs(a-162.7)<2?[...at(162.8,1.05),z[2],z[3],18]:z}),
  fences:[...W.fences,flat([[47,16.6],[73.6,16.6]]),flat([[77.6,16.6],[116,16.7]])],
  walls:[...(W.walls||[]),wall((BAR.a0+BAR.a1)/2,(BAR.b0+BAR.b1)/2,BAR.a1-BAR.a0,BAR.b1-BAR.b0),wall(82.6,39.2,73,18),wall(195.5,25.8,27.6,9),wall(175.4,23.7,12.6,4.8),...BOXES.map(p=>wall(...p,2,.6))],
  streetPosts:[...(W.streetPosts||[]),...SIGNS.map(p=>post(p,.09)),...THIN.map(p=>post(p,.12)),...LIGHTS.map(p=>post(p,.24)),post(POSTER,.35),...PORTICO.map(p=>post(p,.45)),...[69.1,74.3].map(a=>post([a,-24.9],.5))],
  extra:[...(W.extra||[]),chunk=>{for(const[a,here]of[[70,x=>x>-516],[185,x=>x<=-516]])centre(centreKit(chunk,...at(a,16),here))}]};
}

// ---------------------------------------------------------------- colours and small parts
const WH=C('#dcd8cd'),CREAM=C('#d8ccb0'),IRON=[.03,.032,.035],GLASS=[.05,.065,.08],BLUE=[.09,.125,.19],VIOLET=C('#352a55'),RED=C('#7d4537'),RUST=C('#8f5b48'),STONE=C('#8b8479'),BLACK=C('#26282a'),DUSK=C('#3f3a35'),GREY=[.42,.42,.4],PALE=C('#c9c6bd'),BROWN=C('#4a2c20');
/** a window in a thin frame: three boxes, for fronts with many of them */
const win=(S,W,u,y0,y1,w,frame=IRON,bars=1,glass=GLASS)=>{const y=(y0+y1)/2,q=y1-y0;W.B(S.met,u,y,.03,w+.16,q+.16,.06,frame);W.B(S.gl,u,y,.05,w,q,.08,glass);for(let i=1;i<=bars;i++)W.B(S.met,u-w/2+w*i/(bars+1),y,.105,.06,q,.03,frame)};
const box=(S,W,u,y,k)=>W.B(S.met,u,y,.22,.82,.56,.36,GREY.map(v=>v*(.85+.3*h(u,k))));

/** what stands out of the walls of the centre */
function centre(kit){
 const place=streetObjects(kit,at,U),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 bank(kit,place,wall);school(kit,place,wall);offices(kit,place,wall);seven(kit,place,wall);
 curvedArm(place(...THIN[0]));curvedArm(place(...THIN[1]),{side:1});for(const[a,b,t,arm]of LIGHTS)signalArm(place(a,b,t),arm);for(const[a,b,kind,g]of SIGNS)roadSign(place(a,b),{kind,g,h:kind==='cross'?2.7:2.4,w:kind==='cross'?.8:.6});
 lightPoster(place(...POSTER,90),{color:C('#7a3b34'),word:'КОНЦЕРТ'});
}

/** the bank: a portal between two giant arches of glass, red granite below and at the top, scrolls on the parapet; a plain tiled wing towards Tulebaev, a cream gable and a row of tall columns at Nazarbaev */
function bank(kit,place,wall){
 const{S}=kit,F=wall([96,bb(96)],[47.6,bb(47.6)]);
 if(F){const L=F.L,m=24.5,T=(u,y,o,w,q,d,c)=>F.B(S.trim,u,y,o,w,q,d,c);
  T(L/2,1.65,.07,L,3.3,.14,RED);T(L/2,.35,.11,L+.06,.6,.22,RED.map(v=>v*.6));T(L/2,3.42,.12,L+.06,.24,.24,CREAM);for(const[a,b]of[[0,11.2],[18,31],[37.8,L]]){T((a+b)/2,12.35,.05,b-a,2.7,.1,RED);T((a+b)/2,10.98,.14,b-a,.3,.28,CREAM)}T(L/2,13.95,.3,L+.4,.42,.6,CREAM);T(L/2,14.75,.02,L,1.1,.3,CREAM);
  // bays of glass with violet bands between the floors
  const bay=(u,w,y0=3.7,y1=10.7,n=2)=>{F.B(S.met,u,(y0+y1)/2,.14,w+.2,y1-y0,.28,IRON);F.B(S.gl,u,(y0+y1)/2,.17,w,y1-y0,.28,BLUE);for(const y of[y0+.45,y0+3.5])F.B(S.met,u,y,.2,w,.95,.28,VIOLET);for(let i=1;i<n;i++)F.B(S.met,u-w/2+w*i/n,(y0+y1)/2,.33,.07,y1-y0,.05,IRON);for(const y of[y0+2,y0+5.1])F.B(S.met,u,y,.33,w,.06,.05,IRON)};
  for(const[u,w,n]of[[-5.5,1.6,2],[-3.3,1.6,2],[0,3.7,4],[3.3,1.6,2],[5.5,1.6,2]])bay(m+u,w,3.7,10.7,n);
  win(S,F,m,11.6,13.2,3.8,CREAM,3,BLUE);for(const g of[-1,1]){win(S,F,m+g*3.1,11.6,12.9,1.5,CREAM,1,BLUE);win(S,F,m+g*5.6,11.6,13.1,1.2,CREAM,1,BLUE)}
  for(const c of[m-9.9,m+9.9]){archWindow(kit,F,c,3.7,9.9,2.1,{glass:BLUE,stone:CREAM,band:.5,bars:4});for(const y of[4.3,7.4])F.B(S.met,c,y,.09,4.1,.9,.06,VIOLET);for(const g of[-1,1]){const u=c+g*3.05;T(u,7.1,.24,.8,13.9,.48,CREAM);T(u,15.4,.16,.95,1.5,.7,CREAM);T(u,16.25,.2,1.15,.24,.9,WH);T(u,15.5,.55,.5,.7,.12,CREAM.map(v=>v*.8))}}
  for(const g of[-1,1])T(m+g*4.4,15.5,.1,.9,1.7,.7,CREAM);archGable(kit,F,m,15.1,9.4,2,{o:.12,d:.5,color:CREAM,stone:WH,rim:.3});F.B(S.trim,m,16.1,.2,1.5,1.1,.2,WH);F.B(S.gl,m,16.1,.27,1,.7,.1,GLASS);
  for(const u of[2.1,5.4,8.7,38.9,42.2,45.5].filter(u=>u<L-1)){for(const[y0,y1]of[[4.1,6.2],[7.4,9.7],[11.6,13.2]])framedWindow(kit,F,u,y0,y1,1.5,{frame:CREAM,glass:BLUE});win(S,F,u,1.1,2.7,1.3,CREAM)}
  F.B(S.trim,m,10.9,.7,7.6,.7,1.4,CREAM);wallText(kit,F,'БАНК',m,10.92,.72,C('#a02a24'),{offset:1.44});
  F.B(S.gl,m,1.6,.18,4.6,2.7,.1,GLASS);for(const u of[-2.3,-1.1,0,1.1,2.3])F.B(S.met,m+u,1.6,.26,.09,2.7,.06,IRON)}
 archCanopy(place(71.7,-25.9),{w:8,d:3.6,h:3.35,rise:1.05,face:RUST,roof:C('#8d8072')});
 {const q=place(71.7,-25.7);if(q){q.B(S.trim,0,.2,.12,8.4,.24,3.6,RUST,false);for(const g of[-1,1])q.B(S.trim,g*3.9,-1.9,.45,.7,.9,.5,RED,true)}}
 // the wing towards Tulebaev: pale tiles, windows by twos over a red foot
 const wing=(W,n)=>{if(!W)return;W.B(S.trim,W.L/2,.75,.08,W.L+.08,1.4,.16,RUST);W.B(S.trim,W.L/2,BH-.15,.12,W.L+.2,.4,.3,PALE);for(let y=3.7;y<14;y+=3.4)W.B(S.trim,W.L/2,y,.012,W.L,.03,.02,PALE.map(v=>v*.7));const bw=W.L/n;for(let i=0;i<n;i++)for(const g of[-.95,.95])for(const y of[1.9,5.1,8.3,11.4])win(S,W,bw*(i+.5)+g,y,y+1.85,1.05,DUSK)};
 wing(wall([47.6,bb(47.6)],[28.95,bb(28.95)]),4);
 // the cream part at Nazarbaev
 {const W=wall([116.6,bb(116.6)],[96,bb(96)]);if(W){W.B(S.trim,W.L/2,.6,.07,W.L+.06,1.1,.14,RUST);W.B(S.trim,W.L/2,BH-.3,.35,W.L+.5,.55,.7,DUSK);W.B(S.trim,W.L/2,BH-1.05,.1,W.L,.5,.2,WH);
   for(let i=0;i<=6;i++)W.B(S.trim,.45+(W.L-.9)*i/6,7.1,.1,.7,12.2,.2,WH);for(let i=0;i<6;i++){const u=.45+(W.L-.9)*(i+.5)/6;for(const[y0,y1]of[[4.7,8.4],[9.3,12.2]])win(S,W,u,y0,y1,1.6,IRON);if(i<2||i>3)win(S,W,u,1.5,3.6,1.6,IRON)}
   const u=W.L/2;W.B(S.gl,u,1.65,.1,4.2,2.6,.1,GLASS);for(const e of[-2,-.7,.7,2])W.B(S.met,u+e,1.65,.18,.09,2.6,.06,IRON);W.B(S.met,u,3.35,1.1,7,.3,2.2,WH);for(const g of[-3.2,3.2])W.B(S.met,u+g,1.65,2,.14,3.3,.14,GREY)}
  const N=wall([113.5,-77.5],[113.5,-44]);if(N){N.B(S.trim,N.L/2,.55,.1,N.L,1,.2,RUST);N.B(S.trim,N.L/2,BH-.4,.5,N.L+.3,.8,1,DUSK);N.B(S.trim,N.L/2,12.9,.3,N.L,.8,.6,WH);const n=9;for(let i=0;i<n;i++){const u=N.L*(i+.5)/n;for(let k=0;k<3;k++){const w=[.95,.8,.5][k];N.B(S.trim,u,6.8,.2+k*.13,w,11.2,.4,WH)}N.B(S.trim,u,12.2,.42,1.25,.5,.9,WH);if(i<n-1){const v=u+N.L/n/2;N.B(S.gl,v,5.2,.05,1.9,7.6,.08,DUSK);N.B(S.met,v,5.2,.11,.08,7.6,.04,IRON);win(S,N,v,10.2,11.8,1.5,DUSK)}}}
  const E=wall([116.5,-44],[116.6,-28.5]);if(E){E.B(S.trim,E.L/2,.55,.08,E.L,1.1,.16,RUST);E.B(S.trim,E.L/2,BH-.3,.35,E.L+.4,.55,.7,DUSK);for(let i=0;i<4;i++)for(const[y0,y1]of[[1.6,3.7],[4.9,8.3],[9.3,12.2]])win(S,E,E.L*(i+.5)/4,y0,y1,1.6,IRON)}}
}

/** the school of 1934-37: yellow plaster between white piers under a green roof, a portico of six columns on the side of Nazarbaev */
function school(kit,place,wall){
 const{S}=kit,H=9.4;
 for(const[p,q]of[[[46,30],[119.2,30]],[[119.2,37.5],[119.3,77]]]){const W=wall(p,q);if(!W)continue;const n=Math.floor((W.L-.9)/3),bw=(W.L-.9)/n;
  W.B(S.trim,W.L/2,.45,.06,W.L+.08,.9,.12,STONE);W.B(S.trim,W.L/2,H-.3,.26,W.L+.4,.4,.52,WH);W.B(S.trim,W.L/2,H-.85,.09,W.L+.1,.3,.18,WH);
  for(let i=0;i<=n;i++){const u=.45+i*bw;W.B(S.trim,u,4.65,.1,.52,7.5,.2,WH);W.B(S.trim,u,8.3,.14,.7,.24,.28,WH)}
  if(p[1]===30){const u=29.6;W.B(S.met,u,1.45,.1,1.5,2.5,.14,BROWN);W.B(S.trim,u,3,.6,2.4,.16,1.2,WH);W.B(S.trim,u,.12,.7,2.4,.3,1.4,STONE)}}
 PORTICO.forEach(p=>column(place(...p),7.7,.36,WH));
 {const q=place(120.3,37.8);if(q){q.B(S.trim,0,0,8.15,2.1,.9,13.2,WH,true);q.B(S.trim,.1,0,8.7,2.5,.24,13.7,WH,true);q.B(S.trim,.4,0,.14,3.2,.32,13.4,STONE,false);q.B(S.met,-1.02,0,1.75,.1,2.7,1.8,BROWN,false)}}
}

/** number 65, seven storeys of offices with ribbons of glass; before its western half a low bar in dark red */
function offices(kit,place,wall){
 const{S}=kit,F=wall([220,-26.8],[170.5,-26.3]),E=wall([170.45,-26.4],[170.4,-42.8]);
 if(F){const L=F.L;F.B(S.met,L/2,23.4,-.5,L+.1,1.5,.5,C('#6d7f8c'));for(let u=1;u<L;u+=2.4)F.B(S.met,u,23.4,-.22,.08,1.5,.08,GREY);
  // the ground floor of the open half: a pale band with blue letters over dark glass
  const G=outer(F,.2),u0=25.4;G.B(S.trim,(u0+L)/2,1.75,.06,L-u0,3.5,.12,PALE);G.B(S.trim,(u0+L)/2,.3,.1,L-u0+.1,.6,.2,STONE);G.B(S.trim,(u0+L)/2,3.7,.4,L-u0,1,.8,WH);wallText(kit,G,'БИЗНЕС-ЦЕНТР',35,3.72,.66,C('#2358a5'),{offset:.83});
  for(let u=27.4;u<L-1.4;u+=3.05)win(S,G,u,.75,2.95,2.4,IRON,u>37&&u<40?1:2);G.B(S.trim,39.6,.1,.9,3.4,.3,1.6,STONE)}
 if(E){E.B(S.trim,E.L/2,.5,.08,E.L+.06,1,.16,STONE);for(let j=1;j<7;j++){const y=.7+j*3.18;if(j===6){for(let i=0;i<7;i++)win(S,E,1.5+i*2.2,y+.9,y+2.1,.7,IRON,0);continue}if(j>1&&j<5){W2(S,E,E.L-4.7,y);continue}for(const u of[9.6,12.6])win(S,E,u,y+.9,y+2.3,1.5)}E.B(S.met,E.L-4,1.7,.08,6,2.4,.1,DUSK);for(let i=0;i<=4;i++)E.B(S.met,E.L-7+i*1.5,1.7,.16,.08,2.4,.06,GREY)}
 const W=wall([BAR.a1,BAR.b1],[BAR.a0,BAR.b1]),Q=wall([BAR.a0,BAR.b1],[BAR.a0,BAR.b0]),V=wall([BAR.a1,BAR.b0],[BAR.a1,BAR.b1]),D=C('#6e1f1a');
 for(const[w,n]of[[W,7],[Q,3],[V,3]]){if(!w)continue;w.B(S.met,w.L/2,3.62,.55,w.L+.9,.42,1.3,BLACK);w.B(S.trim,w.L/2,.3,.06,w.L+.06,.6,.12,D.map(v=>v*.5));const bw=w.L/n;
  for(let i=0;i<n;i++){const u=bw*(i+.5);if(w===W&&i===3){w.B(S.met,u,1.35,.08,1.7,2.4,.1,BLACK);w.B(S.gl,u,1.45,.12,1.4,2,.08,GLASS);w.B(S.met,u,1.45,.18,.07,2,.04,BLACK);continue}win(S,w,u,.75,2.9,bw-.8,BLACK,2)}}
 if(W)wallText(kit,W,'БАР',W.L/2,3.63,.34,C('#d8b25a'),{offset:1.22});
 BOXES.forEach(([a,b],i)=>flowers(place(a,b,(h(a,1)-.5)*3),i));
}
const W2=(S,E,u,y)=>{E.B(S.met,u,y+1.55,.05,8.4,1.9,.1,IRON);E.B(S.gl,u,y+1.55,.08,8.2,1.7,.1,BLUE);for(let i=1;i<6;i++)E.B(S.met,u-4.1+i*1.37,y+1.55,.15,.06,1.7,.04,PALE);E.B(S.trim,u,y+.3,.07,8.6,.5,.14,PALE)};
/** a red flower box before the terrace */
function flowers(q,i){if(!q)return;planter(q,2,.55,.6,C('#7c2f25'));for(let u=-.8;u<=.8;u+=.32)q.B(q.S.trim,u,(h(u,i)-.5)*.16,.68,.26,.3+.14*h(u,i+3),.3,C(h(u,i+5)<.3?'#a8424a':'#46662f'),true)}

/** Kazybek bi 48 / Nazarbaev 111: brown plaster, columns of glazed loggias on three rounded parts and the round corner; shops in granite, black and red */
function seven(kit,place,wall){
 const{S}=kit,FR=C('#4a4440'),SLAB=C('#8a6852'),LOG=[.1,.13,.16],y=j=>3.95+j*FH;
 const top=W=>{W.B(S.trim,W.L/2,KH-.15,.08,W.L+.06,.35,.2,SLAB.map(v=>v*.85))},
  one=(W,u,j,w=1.45)=>win(S,W,u,y(j)+.85,y(j)+2.35,w,FR,1),
  loggia=(W,u,w)=>{for(let j=0;j<6;j++){W.B(S.trim,u,y(j)+.02,.24,w+.12,.3,.48,SLAB);W.B(S.gl,u,y(j)+FH/2+.13,.2,w,FH-.3,.4,LOG.map(v=>v*(.8+.5*h(u,j+9))));for(let i=0;i<=3;i++)W.B(S.met,u-w/2+w*i/3,y(j)+FH/2+.13,.42,.07,FH-.3,.05,FR);W.B(S.met,u,y(j)+1.2,.42,w,.07,.05,FR)}W.B(S.trim,u,y(6)+.05,.24,w+.12,.35,.48,SLAB)};
 for(let i=0;i<4;i++){const W=wall(ARC[i],ARC[i+1]);if(!W)continue;top(W);const L=W.L;for(let j=0;j<6;j++){W.B(S.gl,L/2,y(j)+1.65,.05,L-(i===1||i===2?.1:.5),1.9,.08,BLUE);W.B(S.met,L/2,y(j)+1.05,.1,L-.1,.07,.05,FR);for(const u of[.1,L/2,L-.1])W.B(S.met,u,y(j)+1.65,.1,.09,1.9,.05,FR);W.B(S.met,L/2,y(j)+.68,.09,L,.08,.12,FR)}
  W.B(S.trim,L/2,1.9,.07,L+.05,3.8,.14,RUST);W.B(S.gl,L/2,1.75,.12,L-.55,2.7,.1,GLASS);W.B(S.met,L/2,2.6,.19,L-.5,.08,.05,FR);W.B(S.met,L/2,3.95,.75,L+.75,.05,1.3,C('#7f9296'));for(const u of[.2,L-.2])W.B(S.met,u,4.05,.75,.09,.16,1.5,GREY)}
 // [from, to, windows along, column of loggias [place, width], ground floor]
 for(const[p,q,wins,log,k]of[[[171.6,21.2],[176.6,21.2],[],[3.1,3],0],[[177,22.5],[185,22.5],[1.7,5.7],null,1],[[185.4,21.2],[192.2,21.2],[1.15],[4.5,3.2],2],[[192.6,22.5],[198.2,22.5],[2.9],null,2],[[198.6,21.2],[205,21.2],[5.35],[2.2,3.4],3],[[205.4,22.5],[209.2,22.5],[1.9],null,4]]){
  const W=wall(p,q);if(!W)continue;const L=W.L;top(W);if(log)loggia(W,...log);for(const u of wins)for(let j=0;j<6;j++){one(W,u,j);if(h(u+p[0],j+40)<.55)box(S,W,u+(h(u,j)<.5?-1.12:1.12),y(j)+.75,j)}
  const c=[RUST,RUST,BLACK,C('#8c2a22'),DUSK][k];W.B(S.trim,L/2,1.9,.07,L+.04,3.8,.14,k===4?C('#6d5646'):c);
  if(k===4){W.B(S.met,L/2,1.75,.09,2.7,3.5,.12,[.03,.03,.032]);continue}// the way into the yard, seen as a dark gate
  const n=Math.max(1,Math.round(L/2.7)),bw=L/n;for(let i=0;i<n;i++){if(k===2&&p[0]>190&&i===0){W.B(S.met,bw/2,1.4,.13,1.4,2.5,.1,GREY);W.B(S.gl,bw/2,1.5,.18,1.15,2.1,.08,GLASS);continue}W.B(S.met,bw*(i+.5),1.65,.13,bw-.6,2.5,.08,k===3?C('#c9a03c'):FR);W.B(S.gl,bw*(i+.5),1.65,.16,bw-.78,2.3,.08,GLASS);W.B(S.met,bw*(i+.5),1.65,.215,.06,2.3,.04,FR)}
  if(k===0)wallText(kit,W,'БУТИК',L/2,3.42,.42,WH,{offset:.17});
  if(k===2){W.B(S.met,L/2,3.4,.2,L+.1,.75,.24,BLACK);if(p[0]<190)wallText(kit,W,'ВЕЛОСИПЕДЫ',L/2,3.4,.42,WH,{offset:.34})}
  if(k===3){W.B(S.met,L/2,3.45,.24,L+.1,.8,.32,C('#a8322a'));wallText(kit,W,'ЛАГМАН И ПЛОВ',L/2,3.45,.42,WH,{offset:.42})}}
 {const W=wall([185.4,21.2],[192.2,21.2]);if(W)roundHole(kit,W,1.15,KH-1.1,.32)}
 {const W=wall([166.9,47],[166.9,26]);if(W){top(W);W.B(S.trim,W.L/2,1.9,.07,W.L,3.8,.14,RUST);for(let i=0;i<7;i++){W.B(S.met,1.6+i*2.95,1.75,.14,2.1,2.7,.08,FR);W.B(S.gl,1.6+i*2.95,1.75,.17,1.9,2.5,.08,GLASS);W.B(S.met,1.6+i*2.95,1.75,.225,.06,2.5,.04,FR)}W.B(S.met,5,3.45,.2,8,.6,.2,C('#a8322a'));wallText(kit,W,'КЛИНИКА',5,3.45,.4,WH,{offset:.32})}}
}

// ================================================================ the tiles, a 210 to 357
const oct=([x,z],r)=>Array.from({length:8},(_,k)=>[r2(x+Math.cos(k*Math.PI/4)*r),r2(z+Math.sin(k*Math.PI/4)*r)]);
/** Panfilov 98: glass, a corner cut away under a jutting top, two eight-sided towers with pointed roofs, an older-looking stone wing down Panfilov street */
const TOWERS=[at(233.2,-21.6),at(266.6,-49.5)],TR=4.6,TOP=31,TH=27.6,CUT=17.5,OLD={kind:4,sd:.5,shape:0,roof:'#8c9290',one:'panfilov-98'},PIE={sd:.5,roof:'#8a4a48',one:'panfilov-100',wall:'#e3dac4'};
const CORN=[0,1,2,3,4].map(k=>{const t=k*Math.PI/8;return[265.4+5.6*Math.sin(t),24.1-5.6*Math.cos(t)]});
const MAIN=[[243.8,-55],[243.7,-45.4],[246.7,-43.6],[239.8,-37.9],[229.7,-37.3],[228.5,-34.2],[228.7,-21.1],[253,-21.6],[266.3,-34.5],[266.4,-55]];
export const houses=[[...at(255,-45),{gone:true}],[...at(240,30),{gone:true}],
 [...at(264,65),stalin({lv:3,h:11.2,wall:'#dfd2b6',roof:'#87514c',sd:.4})],[...at(219,62),stalin({lv:3,h:11,wall:'#d9c9a4',roof:'#7f5a52',sd:.6})],[...at(224.5,-75),{kind:4,lv:2,h:7.6,k:12,sd:.4,wall:'#c6c2b7',roof:'#9a9c98',shape:0}]];
export const build=[
 {...OLD,ring:flat(MAIN),k:5,lv:9,h:TOP,wall:'#9fb0b8',far:{k:5,lv:9,h:TOP,wall:'#9fb0b8'}},
 {...OLD,ring:flat([[273.3,-97.1],[245.3,-97.1],[245.3,-87.6],[244.2,-85.9],[243.8,-55],[266.4,-55],[266.5,-72.4]]),k:1,lv:9,h:TOP-1,wall:'#b3a184'},
 ...TOWERS.map(c=>({...OLD,ring:oct(c,TR).flat(),k:5,lv:8,h:TH,wall:'#b4bdb6'})),
 {...OLD,ring:flat([[253,-21.6],[257.3,-21.5],[266.3,-30],[266.3,-34.5]]),k:5,lv:4,h:TOP,min:CUT,wall:'#9fb0b8',entrances:[]},
 {...OLD,ring:flat([[252.6,-21.8],[257.6,-16.4],[270,-26.4],[266.4,-34]]),k:15,lv:1,h:6.9,min:5.1,sd:.2,wall:'#d6d3c9'},
 // Panfilov 100 of 1934: the round corner a little higher, the wing along Kazybek bi, its eastern block
 {...PIE,...stalin({lv:3,h:12.9,sd:.35,shape:0,balconies:false}),...PIE,ring:flat([[256.3,18.6],...CORN,[271.6,47.5],[256.6,47.7]])},
 {...stalin({lv:3,h:11.3,sd:.6,balconies:false}),...PIE,ring:flat([[227.8,21.9],[256.3,21.4],[256.3,37.4],[227.8,39]])},
 {...stalin({lv:3,h:12.1,sd:.5,balconies:false}),...PIE,wall:'#dccfa9',ring:flat([[213.4,20],[227.8,19.9],[227.8,39.8],[213.4,39.8]])}];

// ---------------------------------------------------------------- the ground of the tiles
export const wide=[R([[212,3.4],[212,10.2],[235,9.9],[251.5,9.4],[256,6.5],[270.5,6.4],[275.4,2.95]])];
/** paving from the shops to the kerb, round the glass house and along the drive to its yard; grass where the map had a second pavement and a ditch */
export const inlay=[[2,R([[210,-14.6],[250,-14.8],[250,-9.75],[210,-8.7]]),undefined,true],[2,box4(220.6,227.4,-40,-14.4)],[2,box4(228.4,268.4,-38,-14.6)],
 [0,R([[214.5,10.05],[235,10.05],[252,9.55],[256.2,6.65],[270,6.6],[270,13.4],[214.5,13.6]]),null,true],[0,R([[250.4,-11.6],[272.8,-11.6],[272.8,-10.1],[250.4,-9.9]]),null,true]];
export const clear=[box4(211,277,2.6,10.4),box4(218,250,-14.4,-8.8),box4(220,228,-40,-14.4),box4(226,276,-37,-14)];
export const trees=[[215.9,12.1,14.2,'street'],[222.8,11.6,16.4,'elm'],[230.7,12.2,12.1,'street'],[236.2,11.4,15.8,'elm'],[244.4,12,13.4,'oak'],[250.9,11.7,16.9,'street'],[259.1,9.6,11.6,'elm'],[265.6,10.2,15.1,'street'],[271.4,9.5,8.2,'birch'],[241.6,-11.9,9.8,'elm'],
 [272.6,-22.8,6.6,3],[273.6,-26.6,8.1,3],[271.6,-29.6,5.4,3],[269.9,-18.6,4.6,3]].map(([a,b,q,k])=>[...at(a,b),q,k]);
export const lamps=[streetLamp(at(219.4,10.9),-1.65),streetLamp(at(262.4,7.4),-1.65),streetLamp(at(270.6,-13.6),1.49,0),streetLamp(at(274.2,14.6),1.67,0)];
const W4=[U[0],U[1]],E4=[-U[0],-U[1]],up=[U[1],-U[0]];
export const cars=[...[[231.2,-8.05],[236.9,-8.1],[243.4,-8.2],[256,-8.3],[269,-8.4]].map(p=>[...at(...p),...W4]),...[[218.8,8.8],[226.6,8.7],[232.4,8.6],[238.6,8.5],[247.1,8.2],[261.9,5.2],[267.8,5.1]].map(p=>[...at(...p),...E4]),
 // the parking before the park, two rows across
 ...[307.4,310.2,312.8,318.1,320.8,326.2,328.8,334.2,339.6,342.2,347.7,353.1,355.8].map((a,i)=>[...at(a,-22.4),...(i%3?up:up.map(v=>-v))]),...[322.6,325.3,330.7,333.4,338.8,344.3,349.6,352.3].map((a,i)=>[...at(a,-10.4),...(i%4?up:up.map(v=>-v))])];
export const things=[bin(at(231.6,-14.2),180),bin(at(230.4,14.4),0),bench(at(276.4,17.2),90),bench(at(276.2,30),90),bench(at(284,-23),270)];

const TW=(p,a,b)=>[...at(...p),...at(...a),...at(...b)],IN=[250,-40],INW=[256,-75],INC=[263,34];
const FACE={s:TW(IN,[253,-21.6],[228.7,-21.1]),d:TW(IN,[266.3,-34.5],[253,-21.6]),w:TW(IN,[266.4,-55],[266.3,-34.5]),t:TW(IN,[266.3,-30],[257.3,-21.5]),c:TW(IN,[270,-26.4],[257.6,-16.4]),
 n:TW(INW,[273.3,-97.1],[266.5,-72.4]),o:TW(INW,[266.5,-72.4],[266.4,-55]),
 p0:TW(INC,[256.3,18.6],CORN[0]),...Object.fromEntries([0,1,2,3].map(k=>['p'+(k+1),TW(INC,CORN[k],CORN[k+1])])),p5:TW(INC,CORN[4],[271.6,47.5]),y:TW([240,30],[227.8,21.9],[256.3,21.4]),z:TW([220,30],[213.4,20],[227.8,19.9])};
const SAND=C('#c4ad8f'),BASE=C('#b9a88c'),MIRROR=[.035,.045,.055],LEAD=C('#77858c');

export function draw(kit){
 const{S,X}=kit;if(X!==-1024)return;const{wall}=walls(kit,FACE),K=tools(kit),place=streetObjects(kit,at,U);
 // ---- Panfilov 98: the band of stone under the roof, the stone foot, the funnel of mirrors over the entrance with two piers and a dark screen
 for(const n of['s','w','t']){const W=wall(n);if(!W)continue;const L=W.L;W.B(S.trim,L/2,TOP-1.7,.12,L+.24,2.6,.24,SAND);W.B(S.trim,L/2,TOP-3.1,.16,L+.32,.2,.32,SAND.map(v=>v*.55));W.B(S.trim,L/2,TOP+.02,.16,L+.4,.3,.5,SAND.map(v=>v*.7));if(n==='t')for(const u of[-1.4,0,1.4])W.B(S.met,L/2+u,TOP-1.5,.25,.7,.6,.04,IRON);
  if(n!=='t'){W.B(S.trim,L/2,3.3,.1,L,6.6,.2,BASE);W.B(S.trim,L/2,6.7,.16,L+.1,.3,.32,SAND);const k=Math.floor(L/3.1);for(let i=0;i<k;i++){const u=L*(i+.5)/k;archWindow(kit,W,u,1,2.2,.72,{glass:GLASS,stone:SAND,band:.16,bars:2,sill:false});win(S,W,u,4.3,5.9,1.4,SAND)}}}
 {const W=wall('d'),T=wall('t');if(W&&T){const L=W.L,N=[W.nx*.6,-.8,W.nz*.6],a=T.at(0,CUT,0),b=T.at(T.L,CUT,0),c=W.at(L,12.4,.06),d=W.at(0,12.4,.06);
   K.quad(S.gl,a,b,c,d,N,MIRROR.map(v=>v*1.6));K.quad(S.trim,W.at(0,CUT,0),a,d,d,[-W.nz,-.5,W.nx],SAND.map(v=>v*.6));K.quad(S.trim,W.at(L,CUT,0),b,c,c,[W.nz,-.5,-W.nx],SAND.map(v=>v*.6));
   for(let i=1;i<6;i++){const t=i/6,p=a.map((v,j)=>v+(b[j]-v)*t),q=d.map((v,j)=>v+(c[j]-v)*t);kit.rod(S.met,p,q,.05,LEAD)}
   for(const g of[-1,1])W.B(S.trim,L/2+g*5,12,1.5,1.9,10.6,3,SAND.map(v=>v*1.25));
   W.B(S.met,L/2,11,3.1,8.6,4.8,.3,IRON);W.B(S.met,L/2,11,3.27,8.2,4.4,.05,DUSK);for(let i=1;i<4;i++)W.B(S.met,L/2-4.1+i*2.05,11,3.3,.03,4.4,.02,IRON);W.B(S.met,L/2,11,3.3,8.2,.03,.02,IRON);
   W.B(S.gl,L/2,2.6,.07,L-.6,4.9,.12,GLASS);for(let i=0;i<=9;i++)W.B(S.met,.4+(L-.8)*i/9,2.6,.16,.09,4.9,.07,LEAD);W.B(S.met,L/2,3,.16,L-.6,.1,.07,LEAD);W.B(S.trim,L/2,.1,1.3,L-4,.26,2.4,STONE)}}
 {const W=wall('c');if(W){W.B(S.trim,W.L/2,6.95,-.1,W.L+.2,.2,.5,WH);W.B(S.trim,W.L/2,5.15,.02,W.L+.1,.14,.2,SAND);wallText(kit,W,'БАНК',W.L/2,6,1.05,C('#1f7a4c'),{offset:.05})}}
 for(const p of[[267.9,-26.8],[258,-18.8]])column(place(...p),5.1,.3,SAND);
 for(const c of TOWERS){const H=K.house(...c);if(!H)continue;const D=(m,r0,h0,r1,h1,k)=>K.drum(H,c[0],c[1],m,r0,h0,r1,h1,k,8),V=oct(c,TR+.14);
  D(S.trim,TR+.14,-1,TR+.14,6.6,BASE);D(S.trim,TR+.14,6.6,TR-.1,6.6,BASE);D(S.trim,TR+.2,6.5,TR+.2,6.9,SAND);for(let j=2;j<8;j++)D(S.trim,TR+.07,.7+j*3.36,TR+.07,1.5+j*3.36,C('#a89f80'));
  D(S.met,TR+.2,TH-.3,TR+.2,TH+.15,SAND);D(S.met,TR+.2,TH+.15,.04,TH+3.6,LEAD);
  for(let k=0;k<8;k++){const a=V[(k+1)%8],b=V[k],F=K.wall(...c,...a,...b);if(!F)continue;K.arch(F,F.L/2,1,1.4,1.2,GLASS,SAND,.06);K.arch(F,F.L/2,4.1,1.3,1,GLASS,SAND,.06)}
  const t=[c[0]-X,0,c[1]-kit.Z],q=v=>[t[0],H.y(t[0],t[2],v),t[2]];kit.rod(S.met,q(TH+3.4),q(TH+4.9),.05,GREY)}
 for(const n of['n','o']){const W=wall(n);if(!W)continue;const L=W.L;W.B(S.trim,L/2,3.4,.08,L,6.8,.16,BASE.map(v=>v*.92));for(const v of[6.9,TOP-5.2,TOP-1.4])W.B(S.trim,L/2,v,.3,L+.3,.34,.6,SAND);const k=Math.floor(L/3.2);for(let i=0;i<k;i++)win(S,W,L*(i+.5)/k,1.2,3.4,1.7,SAND,1)}
 // a flat glass roof over the side door beside the eastern tower
 {const W=wall('s');if(W)awning(kit,W,11,9.4,3.1,-3,LEAD)}
 // ---- Panfilov 100: a brown board round the corner, dark glass under it, a balcony that goes round with the wall
 for(let k=0;k<6;k++){const W=wall('p'+k);if(!W)continue;const L=W.L,l=k===5?7:L,u=l/2;W.B(S.trim,u,1.7,.05,l,3.4,.1,STONE);W.B(S.gl,u,1.65,.08,l-.6,2.5,.12,GLASS);for(let i=0,n=Math.max(1,Math.round(l/2.2));i<=n;i++)W.B(S.trim,l*i/n,1.6,.12,.4,3.2,.24,PALE.map(v=>v*.7));
  W.B(S.trim,u,3.75,.3,l+.24,1.3,.6,BROWN);for(let i=1;i<l/.5;i++)W.B(S.trim,i*.5,3.75,.605,.02,1.3,.01,BROWN.map(v=>v*.5));W.B(S.trim,L/2,.35,.08,L,.6,.16,STONE.map(v=>v*.7));
  W.B(S.trim,L/2,12.1,.14,L+.12,.3,.28,WH);W.B(S.trim,L/2,12.95,.12,L+.16,.18,.5,STONE);if(k&&k<5){W.B(S.trim,L/2,8.35,.55,L+.42,.32,1.1,WH);W.B(S.met,L/2,9.3,1.02,L+.4,.05,.05,IRON);for(const e of[.1,L/2,L-.1])W.B(S.met,e,8.9,1.02,.04,.8,.04,IRON)}
  if(k===0)wallText(kit,W,'РЕСТОРАН',L/2,3.78,.72,WH,{offset:.62});if(k===5)wallText(kit,W,'КАФЕ',3.5,3.78,.66,WH,{offset:.62})}
 {const W=wall('y');if(W){W.B(S.trim,W.L/2,.45,.06,W.L,.9,.12,STONE);W.B(S.trim,W.L/2,10.7,.2,W.L+.2,.36,.4,WH);for(const[u,c,t]of[[7.4,C('#27364e'),'КОФЕЙНЯ'],[21.4,C('#6b2a26'),'ДОНЕР']]){W.B(S.met,u,1.75,.1,5.4,2.7,.12,IRON);W.B(S.gl,u,1.75,.13,5.1,2.4,.12,GLASS);for(const e of[-1.2,1.2])W.B(S.met,u+e,1.75,.21,.08,2.4,.05,PALE);awning(kit,W,u,6,3.3,1.5,c);wallText(kit,W,t,u,3.75,.5,c,{offset:.05})}}}
 {const W=wall('z');if(W){W.B(S.trim,W.L/2,.45,.06,W.L,.9,.12,STONE);W.B(S.trim,W.L/2,11.5,.2,W.L+.2,.36,.4,WH);W.B(S.met,W.L/2,1.35,.09,1.4,2.4,.14,BROWN);W.B(S.trim,W.L/2,2.85,.6,2.6,.16,1.2,WH);W.B(S.trim,W.L/2,.1,.7,2.4,.28,1.4,STONE)}}
 // ---- the street: the light at Panfilov street, flower boxes on the rest of the terrace
 signalArm(place(275.6,-11.6),6.4);for(const[a,i]of[[211.1,4],[213.6,5],[216.4,6]])flowers(place(a,-9.9,(h(a,1)-.5)*3),i);roadSign(place(273.3,8.3),{kind:'cross',g:1,h:2.7,w:.8});roadSign(place(253.2,-10.9),{kind:'parking',g:-1,h:2.4,w:.6});
}
