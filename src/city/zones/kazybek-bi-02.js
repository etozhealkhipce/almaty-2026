// Kazybek bi, segment 2 of 17: Shokan Valikhanov street to Mukan Tulebaev street (x -122 to -396, 275 m), both sides. All of it belongs to the hand-made centre (centreFix, src/city/centre.js); the pavement and the fence of the park are in src/square/streets-plan.js.
// Outlines and addresses: OpenStreetMap, December 2026. Places, roofs and rows of parked cars: Esri World Imagery (about 1.5 m off to the north, tall roofs lean south). Looks: KartaView drives 6052457 (September 2022) and 6211849 (October 2022), both to the west.
// Dormitories, Kazybek bi 34 (1939, two storeys, the map says three) and 32 (1988, five storeys): the report of the university; no photograph of either is found, trees hide them on the drives: plain houses of their years.
// Kunaev 78, the restaurant in an old merchant's house: only its corner is seen between the trees (ochre, tall white windows over a high grey foot). Not on any picture: its other walls, the yards.
import {five,stalin,modern,centreWall,centreKit,streetObjects,wallText,rollShutter,gableAwning,laneMast,roadSign,framedWindow,curvedArm,cashBooth,slatTrough,slatRoof} from './street-kit.js';
import {C,tools} from './republic-parts.js';
import {laySquare} from '../../square/streets.js';

const L0=Math.hypot(274,25),U=[-274/L0,25/L0],TURN=Math.atan2(25,274),r2=v=>Math.round(v*100)/100;
/** a = metres from Valikhanov to the west, b = metres across, south is plus */
export const at=(a,b)=>[r2(-122+a*U[0]+b*U[1]),r2(203+a*U[1]-b*U[0])];
const ab=(x,z)=>[(x+122)*U[0]+(z-203)*U[1],(x+122)*U[1]-(z-203)*U[0]],R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};

// ---------------------------------------------------------------- houses, by their number in the map
const SHOP=24570,INN=98965,TOWER=68057,SHOPH=4.45,INNH=5.4,TH=29.45;
const looks=new Map([
 // north: the long shop of one storey, Kunaev 83 behind it, the nine storeys of Kazybek bi 53
 [SHOP,{kind:4,lv:1,h:SHOPH,k:8,sd:.4,wall:'#bfb29b',roof:'#a05454',shape:0,blind:()=>true}],
 [68056,five('brick',{lv:4,h:13.7,wall:'#a3998b',roof:'#7b7a73',sd:.32,shape:0,shops:0})],
 [TOWER,modern({lv:9,h:TH,k:12,wall:'#b5b0a6',roof:'#7f7d76',sd:.35,shape:0,shops:0,balconies:false})],
 // south: Kazybek bi 40 and Tulebaev 96 in one row, Kunaev 85 behind the corner
 [68040,stalin({lv:4,h:14,wall:'#d0c4aa',roof:'#a2a29d',sd:.55})],
 [68033,stalin({lv:4,h:14,wall:'#c7b5a3',roof:'#9fa3a3',sd:.35})],
 [68044,stalin({lv:3,h:11,wall:'#d5c9ad',roof:'#a5a49d',sd:.7})],
 [68030,five('brick',{lv:5,h:16.85,wall:'#c0b295',roof:'#949494',sd:.3,shape:0,shops:0})],
 [98966,stalin({lv:2,h:8.2,wall:'#cdbd9b',roof:'#b0b2ae',sd:.45})],
 [98964,five('brick',{lv:5,h:17,wall:'#b8ab97',roof:'#b4b6b2',sd:.3,shape:1,shops:0})],
 [INN,{kind:4,lv:1,h:INNH,k:8,sd:.45,wall:'#c99a50',roof:'#53585b',shape:1,blind:()=>true}]]);
/** the old house ends 3 m behind the line that the map draws: a light veranda once stood there, now it is a front garden */
const INNRING=[[121.2,14.6],[107,14.6],[107,21.1],[106.9,32.6],[121.4,32.4]];

// ---------------------------------------------------------------- the ground
/** kerbs of the map: north and south */
const line=(...P)=>a=>{let i=0;while(i<P.length-2&&P[i+1][0]<a)i++;const[p,q]=[P[i],P[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const north=line([11.59,-7.113],[131.06,-6.676],[152.04,-6.713],[242.53,-6.293],[273.56,-6.182]),south=line([11.55,6.287],[131.01,6.724],[152.04,6.693],[242.48,7.107],[273.61,7.219]);
/** the row of parked cars at the north kerb stands in a lane of its own, 2 m wider than the map: seen from above and on both drives */
const bay=(a0,a1,t,b)=>({P:R([[a0,north(a0)+.3],[a1,north(a1)+.3],[a1,north(a1)],[a1-t,b],[a0+t,b],[a0,north(a0)]]),kerb:R([[a1+.13,north(a1)],[a1,north(a1)],[a1-t,b],[a0+t,b],[a0,north(a0)],[a0-.13,north(a0)]]).flat()});
const BAYS=[bay(15.5,127.6,4,-9),bay(177,264.4,6,-8.3)];
/** 14 cm behind the edge: the stones of the kerb stay */
const earth=(a0,a1,b)=>({k:'soft',P:R([[a0,south(a0)+.14],[a1,south(a1)+.14],[a1,b],[a0,b]])});
/** the south kerb of the map jumps by a hand at a 242: one straight line instead */
const EVEN={P:R([[153,6.5],[242.6,6.7],[242.6,south(242.6)],[153,south(153)]]),kerb:R([[152.87,south(153)],[242.73,south(242.6)]]).flat()};
const GROUND=[
 // north, Kunaev to Tulebaev: earth with the trees along the kerb, behind it one wide pavement up to the shops; no ditch is seen
 {k:'soft',P:R([[156,north(156)-.14],[268,north(268)-.14],[268,-10.6],[156,-10.6]])},{k:'pave',P:box4(155.5,268,-18.25,-10.6)},
 // south: trees in bare earth behind the kerb, as in segment 1. Neither drive shows the ditch that was here
 earth(15,46,8.6),earth(45,125,9.1),earth(157,268,8.6),
 // ways to the doors
 {k:'pave',P:box4(184.6,190.4,13,16.3)},{k:'pave',P:box4(204,211.6,13,18.2)},{k:'pave',P:box4(226.8,229.2,13,16)},{k:'pave',P:box4(121.3,129,23.6,26.4)},
 ...[...BAYS,EVEN].map(b=>({k:'road',P:b.P}))];

// ---------------------------------------------------------------- what stands on it
const TER={a:215,b:-15.1,l:17,w:5.4},HEDGE=[223.6,-9.75,10.4],ATM=[250,-11.9],CAFE=[163.35,22.3,7.5,11.4],MAST=[122,-9.85],ARMS=[[271.2,-7.9],[268.6,8.3]];
/** tables on pallets: along, across, turn */
const TABLES=[[207.6,-13.9],[211.4,-13.7],[216.2,-14.1],[220.4,-13.8],[203.2,-10.4],[210.4,-10.2]];
const SIGNS=[[118.4,8.35,'parking',1],[104.6,-9.6,'parking',-1],[160.6,-7.7,'parking',-1],[266.8,8.1,'cross',-1]];
/** lamps of the north side by the angle on the drives; the one of the map between them and the one inside the new lane go */
const LAMPS=[[18.6,-9.55],[47.2,-9.6],[82,-9.55],[118.6,-9.6],[185.7,-8.75],[249.6,-8.8]];

export function centreFix(W0){
 const W=laySquare(W0,GROUND,[...BAYS,EVEN].map(b=>b.kerb));
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);if(!l)return b;const n={...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:['flat','hipped','gabled'][l.shape??0],look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}};if(b.id===INN)n.P=R(INNRING).flat();return n});
 const own=new Set([SHOP,INN,TOWER].map(id=>buildings.findIndex(b=>b.id===id)));
 /** the rows along the kerb: the map has a tree every 8 m to the centimetre. Those of the north step behind the new kerb, none stands before the tall house */
 const trees=[];for(const t of W.trees){const[a,b]=ab(t[0],t[1]),row=Math.abs(b)>7&&Math.abs(b)<9.3;
  if(a<12||a>270||!row||a>127&&a<157){if(!(a>155&&a<268&&b<-10&&b>-18.5||Math.abs(a-CAFE[0])<4.6&&b>15&&b<29||a>106&&a<122&&b>13&&b<33))trees.push(t);continue}
  if(b<0&&(a>217||h(a,1)<.1)||b>0&&h(a,2)<.07)continue;const s=(h(a,3)-.5)*3.6,bb=b>0?b+(h(a,4)-.5)*.5:a<140?-9.95-h(a,4)*.35:a>176?-9.35-h(a,4)*.4:b-h(a,4)*.7,A=a+s;
  if([...LAMPS,...SIGNS,MAST,...W.lamps.map(l=>ab(l[0],l[1]))].some(p=>Math.hypot(p[0]-A,p[1]-bb)<1.3))continue;trees.push([...at(A,bb),r2(t[2]*(.74+.4*h(a,5))),t[3]])}
 const lamps=W.lamps.filter(l=>{const[a,b]=ab(l[0],l[1]);return!(b<0&&b>-8&&a>12&&a<268)});
 const wall=(a,b,l,w)=>{const p=at(a,b);return{x:p[0],z:p[1],ry:TURN,hl:l/2,hw:w/2}};
 return{...W,buildings,trees,lamps:lamps.concat(LAMPS.map(([a,b])=>[...at(a,b),-1.48,1])),shops:W.shops.filter(s=>!own.has(s[5])),shrubs:(W.shrubs||[]).filter(s=>{const[a,b]=ab(s[0],s[1]);return!(a>155&&a<268&&b<-10.6&&b>-18.3)}),
  walls:[...(W.walls||[]),wall(...HEDGE,.8),wall(...ATM,2,1.7),wall(CAFE[0],CAFE[1],CAFE[2],CAFE[3]),wall(241.2,-17.2,5.6,1.6),wall(122.2,25,1.6,2.3)],
  streetPosts:[...(W.streetPosts||[]),...POSTS.map(([u,v])=>[...at(TER.a+u,TER.b-v),.12]),...TABLES.map(p=>[...at(...p),.55]),...SIGNS.map(p=>[...at(p[0],p[1]),.09]),[...at(...MAST),.3],...ARMS.map(p=>[...at(...p),.12]),...[184.9,190.1].map(a=>[...at(a,13.7),.14])],
  extra:[...(W.extra||[]),chunk=>{for(const[a,here]of[[60,x=>x>-262],[210,x=>x<=-262]])draw(centreKit(chunk,...at(a,16),here))}]};
}
const POSTS=[-8.2,-2.8,2.7,8.2].map(u=>[u,-2.55]);

// ---------------------------------------------------------------- what stands out of the walls
const WH=C('#d9d6cc'),STONE=C('#c0b49e'),SEAM=C('#8d8371'),BAND=C('#8e8b83'),BLACK=C('#2c2e30'),BLUE=C('#2746c4'),GLASS=[.045,.06,.07],IRON=[.03,.032,.035],WOOD=C('#a77f4e'),CREAM=C('#cfc5aa'),SHUT=C('#b5b1a7'),GREEN=C('#2b4a3b'),SLATE=C('#56616a'),GREY=C('#8f8f8a');
function draw(kit){
 const K=tools(kit),place=streetObjects(kit,at,U),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 shop(kit,K,place,wall);tower(kit,K,place,wall);corner(kit,place,wall);row(kit,K,place,wall);
 laneMast(place(...MAST),{reach:8.6,lanes:'sr',cross:false});curvedArm(place(...ARMS[0]));curvedArm(place(...ARMS[1]),{side:1});
 for(const[a,b,kind,g]of SIGNS)roadSign(place(a,b),{kind,g,h:kind==='cross'?2.7:2.4,w:kind==='cross'?.8:.6});
}

/** the shop: slabs of pale stone, tall dark windows, a grey band with blue letters; its west end is a cafe under a black band with a terrace before it */
function shop(kit,K,place,wall){
 const{S}=kit,F=wall([229.6,-18],[154.4,-18.2]),E=wall([154.4,-18.2],[154,-42.5]);
 const skin=(W,c)=>{W.B(S.trim,W.L/2,1.75,.04,W.L,3.4,.08,STONE);W.B(S.trim,W.L/2,.3,.07,W.L+.06,.5,.14,SEAM);for(let y=.95;y<3.3;y+=.6)W.B(S.trim,W.L/2,y,.082,W.L,.018,.01,SEAM)},
  glass=(W,u0,u1,h0=.55,h1=3.05)=>{const u=(u0+u1)/2,w=u1-u0;W.B(S.met,u,(h0+h1)/2,.1,w+.14,h1-h0+.14,.06,IRON);W.B(S.gl,u,(h0+h1)/2,.13,w,h1-h0,.06,GLASS);if(w>1.8)for(let i=1,n=Math.round(w/1.3);i<n;i++)W.B(S.met,u0+w*i/n,(h0+h1)/2,.175,.06,h1-h0,.03,IRON)},
  door=(W,u,w=1)=>{W.B(S.met,u,1.3,.1,w+.2,2.4,.08,IRON);W.B(S.gl,u,1.35,.15,w-.1,2.1,.04,GLASS);W.B(S.met,u+w*.32,1.2,.2,.04,.5,.05,GREY)},
  band=(W,u0,u1,c,y=3.88,t=1.14,o=.36)=>W.B(S.met,(u0+u1)/2,y,o/2,u1-u0,t,o,c);
 if(F){const u=a=>229.6-a;skin(F);
  band(F,u(191),F.L+.02,BAND);band(F,u(201),u(191),BAND.map(v=>v*1.12),3.88,1.14,.33);band(F,-.02,u(201),BLACK,3.9,1.2,.42);
  for(let i=0;i<=28;i++)F.B(S.met,.2+i,3.9,.43,.035,1.18,.03,BLACK.map(v=>v*.5));for(const a of[159,163.6,168.4,173.5,178.7,184,191])F.B(S.met,u(a),3.88,.365,.03,1.1,.02,BAND.map(v=>v*.6));
  for(const[a0,a1]of[[159.4,161.1],[162,163.3],[163.8,167.1],[167.6,170.1],[171,173.1],[180.4,182.2],[184.3,186.1],[201.3,202.7],[203.1,205.1],[205.6,208.1],[208.6,211.1],[211.8,215.1],[222,223.3],[225.4,227.2]])glass(F,u(a1),u(a0));
  for(const a of[177.4,188.9,196,220.4])door(F,u(a),a>219?1.3:1);
  for(const a of[202.9,205.35,208.35,211.45])F.B(S.trim,u(a),1.75,.12,.36,3.3,.2,STONE.map(v=>v*.92));
  F.B(S.met,u(216.8),1.75,.1,2.3,3.2,.1,C('#1f5a30'));for(const y of[1,1.9,2.8])F.B(S.met,u(216.8),y,.16,2.3,.03,.02,C('#123a1e'));
  F.B(S.trim,u(157.6),2.2,.16,.42,4.3,.32,WH);band(F,u(157.2),u(154.6),BLACK,3.88,.8,.4);door(F,u(156),1.3);
  wallText(kit,F,'СПОРТИВНЫЕ ТОВАРЫ',u(168.4),3.9,.62,BLUE,{offset:.37});wallText(kit,F,'СПОРТ',u(184.6),3.9,.6,BLUE,{offset:.37});wallText(kit,F,'КАФЕ',u(207.6),3.92,.5,C('#d8d4c6'),{offset:.44});
  for(const[a,w]of[[194.2,.7],[198.4,.9]])F.B(S.met,u(a),1.9,.1,w,1.1,.03,C('#c9cdd0'));F.B(S.met,u(174.6),.75,.32,.9,.9,.5,[.4,.41,.4])}
 if(E){skin(E);band(E,-.02,E.L,BAND);E.B(S.trim,.3,2.2,.14,.5,4.3,.28,WH);for(const[x,y]of[[2,4.4],[5,8.4],[9,11.4],[15,16.6],[18.4,20]])glass(E,x,y);door(E,13.1,1.3);wallText(kit,E,'СПОРТ ТАУАРЛАРЫ',7.6,3.9,.66,BLUE,{offset:.37})}
 // the terrace: slats on iron posts, tables and seats of pallets, a trough of laths towards the parked cars
 slatRoof(place(TER.a,TER.b),{l:TER.l,w:TER.w,posts:POSTS});slatTrough(place(HEDGE[0],HEDGE[1]),HEDGE[2],{seed:5});
 TABLES.forEach(([a,b],i)=>{const q=place(a,b,(h(a,8)-.5)*16);if(!q)return;const c=WOOD.map(v=>v*(.75+.4*h(a,9)));q.B(S.trim,0,0,.36,.5,.72,.5,c.map(v=>v*.5),false);q.B(S.trim,0,0,.75,1.05,.07,.8,c,true);
  for(const g of i%3===1?[-1]:[-1,1]){q.B(S.trim,g*1.05,0,.2,.62,.42,.95,c.map(v=>v*.8),false);q.B(S.trim,g*1.38,0,.52,.1,1.04,.95,c.map(v=>v*(.9+.2*h(a,10+g))),false);for(const y of[.62,.84])q.B(S.trim,g*1.32,0,y,.03,.03,.97,c.map(v=>v*.3),true)}});
 // Kunaev 83 over the roof of the shop: a thin eave of tin
 const T=wall([228.2,-29.3],[158.8,-29.4]);if(T)T.B(S.trim,T.L/2,13.62,.22,T.L+.5,.16,.5,GREY.map(v=>v*.7));
}

/** nine storeys of grey panels with ribbons of windows; below them a wide cream band over drawn shutters, a lit entrance with steps, a dark green foot */
function tower(kit,K,place,wall){
 const{S}=kit,F=wall([263.8,-18],[229.6,-18]);
 if(F){const u=a=>263.8-a,L=F.L,fh=(TH-1)/9;
  F.B(S.trim,L/2,1.7,.05,L,3.2,.1,SHUT.map(v=>v*.86));F.B(S.trim,L/2,4.08,.4,L+.3,1.7,.8,CREAM);F.B(S.trim,L/2,4.97,.42,L+.4,.1,.88,GREY);F.B(S.trim,L/2,3.2,.36,L+.1,.08,.72,CREAM.map(v=>v*.6));F.B(S.trim,L/2,.35,.1,L+.1,.6,.2,GREEN);
  for(const x of[.3,5.4,10.6,15.8,18.2,25.5,29.6,L-.3])F.B(S.trim,x,1.75,.16,.45,3.1,.3,CREAM.map(v=>v*.92));
  for(const[x,w]of[[2.85,4.5],[8,4.6],[13.2,4.6],[17,1.9],[27.5,3.5],[31.8,3.6]])rollShutter(kit,F,x,w,2.85,SHUT,.14);
  const m=u(241.5);F.B(S.met,m,1.85,.13,4.6,2.6,.1,C('#8b7f5e'));for(let i=0;i<4;i++){F.B(S.gl,m-1.68+i*1.12,1.6,.19,1,2,.04,[.16,.15,.1]);F.B(S.gl,m-1.68+i*1.12,2.85,.19,1,.4,.04,[.16,.15,.1])}
  wallText(kit,F,'БАНК',u(249.6),4.1,.72,C('#1f8a4c'),{offset:.82});
  // boxes of cold air under the ribbons, by no rule
  for(let j=1;j<9;j++)for(let i=0;i<7;i++)if(h(i*3.7+j,21)<.3)F.B(S.met,2.6+i*4.9+(h(i,j+30)-.5)*2.4,.7+j*fh+.42,.2,.84,.58,.36,[.42,.42,.4].map(v=>v*(.85+.25*h(j,i+40))));
  K.quad(S.met,F.at(u(250.8)-.06,.4,.24),F.at(u(250.8)+.06,.4,.24),F.at(u(250.8)+.06,3.2,.24),F.at(u(250.8)-.06,3.2,.24),[F.nx,0,F.nz],WH)}
 const q=place(241.2,-17.2);if(q){const c=C('#99958c');q.B(S.trim,0,0,.2,5.6,.4,1.6,c,false);q.B(S.trim,0,-.95,.1,5.6,.24,.34,c.map(v=>v*.9),false);for(const e of[-1,1]){for(const v of[-.7,.7])q.rod(S.met,[e*2.7,v,.3],[e*2.7,v,1.3],.025,[.5,.51,.5]);q.rod(S.met,[e*2.7,-.7,1.3],[e*2.7,.7,1.3],.03,[.5,.51,.5]);q.rod(S.met,[e*2.7,-.7,.85],[e*2.7,.7,.85],.02,[.5,.51,.5])}}
 cashBooth(place(...ATM));const B=wall([ATM[0]+1,ATM[1]+1.05],[ATM[0]-1,ATM[1]+1.05]);if(B)wallText(kit,B,'БАНКОМАТ',1,2.76,.17,WH,{offset:.04});
}

/** Kunaev 78, a merchant's house: ochre plaster on a high foot of grey brick, tall windows in white, a porch on the side of Kunaev */
function corner(kit,place,wall){
 const{S}=kit,FOOT=C('#7d756b'),N=wall([107,14.6],[121.2,14.6]);
 for(const[p,q,n,skip]of[[[107,14.6],[121.2,14.6],5,-1],[[121.2,14.6],[121.4,32.4],6,3],[[121.4,32.4],[106.9,32.6],5,-1],[[107,21.1],[107,14.6],2,-1]]){const W=wall(p,q);if(!W)continue;
  W.B(S.trim,W.L/2,.88,.07,W.L+.12,1.6,.14,FOOT);W.B(S.trim,W.L/2,1.72,.09,W.L+.16,.12,.2,WH);W.B(S.trim,W.L/2,INNH-.32,.14,W.L+.24,.36,.28,WH);W.B(S.trim,W.L/2,INNH-.62,.07,W.L+.1,.14,.14,WH);
  for(const e of[.32,W.L-.32])W.B(S.trim,e,3.2,.05,.5,2.95,.1,WH);
  for(let i=0;i<n;i++){const u=W.L*(i+.5)/n;if(i!==skip){framedWindow(kit,W,u,2.2,4.25,1.45,{frame:WH});continue}
   W.B(S.trim,u,2.35,.06,1.6,2.75,.12,WH);W.B(S.met,u,2.2,.12,1.2,2.3,.1,C('#4a2f22'));W.B(S.gl,u,3.1,.18,.8,.4,.02,GLASS);W.B(S.trim,u,.55,.75,2.3,1.02,1.5,FOOT);for(let k=0;k<4;k++)W.B(S.trim,u,.44-k*.12,1.65+k*.3,2.3,.88-k*.24,.32,FOOT.map(v=>v*1.15));
   W.B(S.met,u,3.75,.8,2.5,.1,1.7,C('#53585b'));for(const g of[-1.05,1.05]){W.B(S.met,u+g,2.4,1.45,.07,2.7,.07,IRON);W.B(S.met,u+g,1.95,.75,.04,.05,1.4,IRON)}}}
}

/** the houses south of the street, west of Kunaev: a low cafe in the corner between two of them, a canopy on white posts, a shop, a green gable over a door */
function row(kit,K,place,wall){
 const{S}=kit;
 {const q=place(CAFE[0],CAFE[1]);if(q){const l=CAFE[2],w=CAFE[3],B=C('#9b7d60'),D=C('#3b2c24');q.B(S.trim,0,0,1.6,l-.1,3.2,w-.1,D,false);q.B(S.trim,0,0,.55,l,1.1,w,B,false);q.B(S.met,0,0,3.24,l+.4,.16,w+.4,D.map(v=>v*.7),true);
   for(let u=-l/2+.5;u<l/2;u+=1.25)q.B(S.trim,u,w/2-.03,2.1,.09,2,.07,D.map(v=>v*1.7),true);for(let v=-w/2+.5;v<w/2;v+=1.25)q.B(S.trim,-l/2+.03,v,2.1,.07,2,.09,D.map(v=>v*1.7),true)}
  const N=wall([159.6,16.55],[167.1,16.55]);if(N)for(const u of[1.7,5.6])framedWindow(kit,N,u,1.35,2.75,2.1,{frame:D2,bars:2,cross:.99});
  const E=wall([159.6,28],[159.6,16.6]);if(E){for(const u of[2,8.6])framedWindow(kit,E,u,1.35,2.75,2.1,{frame:D2,bars:2,cross:.99})}}
 {const W=wall([167.4,16.4],[203.4,16]);if(W){const u=a=>a-167.4;W.B(S.trim,W.L/2,.4,.05,W.L,.75,.1,C('#8b8479'));W.B(S.trim,W.L/2,13.72,.24,W.L+.4,.3,.48,C('#ddd3bd'));
   W.B(S.met,u(187.5),1.3,.09,1.3,2.4,.12,C('#4b3a30'));for(const g of[-1.9,1.9]){W.B(S.met,u(187.5)+g,1.6,.08,1.7,2.1,.1,WH);W.B(S.gl,u(187.5)+g,1.6,.14,1.5,1.9,.04,GLASS)}
   const p=(x,y,o)=>W.at(u(x),y,o),n=[W.nx*.18,.98,W.nz*.18];K.quad(S.met,p(184.4,3.35,.05),p(190.6,3.35,.05),p(190.6,2.85,2.9),p(184.4,2.85,2.9),n,SLATE);K.quad(S.met,p(184.4,3.25,.05),p(190.6,3.25,.05),p(190.6,2.75,2.9),p(184.4,2.75,2.9),n.map(v=>-v),SLATE.map(v=>v*.5));W.B(S.met,u(187.5),2.8,2.9,6.2,.14,.06,WH);
   for(const e of[184.4,190.6])K.quad(S.met,p(e,3.25,.05),p(e,3.35,.05),p(e,2.85,2.9),p(e,2.75,2.9),[(e<187?-1:1)*W.nz,0,(e<187?1:-1)*W.nx],SLATE)}
  for(const a of[184.9,190.1]){const q=place(a,13.7);if(q)q.B(S.trim,0,0,1.4,.2,2.8,.2,WH,false)}}
 {const W=wall([203.4,18.3],[223.3,18]);if(W){W.B(S.trim,W.L/2,.4,.05,W.L,.75,.1,C('#857b70'));W.B(S.trim,4.2,1.75,.08,8,3.3,.16,C('#cdc9bf'));W.B(S.met,4.2,3.75,.2,8.2,.8,.4,C('#3a3d42'));for(const x of[1.3,3.4,7.2]){W.B(S.met,x,1.75,.17,1.6,2.3,.04,IRON);W.B(S.gl,x,1.75,.2,1.45,2.15,.04,GLASS)}W.B(S.met,5.3,1.35,.18,1.1,2.4,.06,IRON);W.B(S.gl,5.3,1.5,.23,.85,1.9,.03,GLASS);wallText(kit,W,'ДҮКЕН',4.2,3.75,.46,WH,{offset:.42})}}
 {const W=wall([223.3,16],[266.8,15.5]);if(W){W.B(S.trim,W.L/2,.4,.05,W.L,.75,.1,C('#857b70'));W.B(S.trim,W.L/2,13.72,.24,W.L+.4,.3,.48,C('#d3c4b4'));const u=228-223.3;W.B(S.met,u,1.3,.09,1.1,2.3,.12,C('#3d322b'));gableAwning(kit,W,u,2.4,2.65,1.25,.75,C('#2d4a3d'))}}
}
const D2=C('#5b4334');
