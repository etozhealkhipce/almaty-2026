// Zone centre, Tole Bi, segment 3 of 48: Tulebaev to Panfilov (x -378 to -672), both sides. Outlines and addresses: OpenStreetMap; storeys and looks: KartaView drives 6312985, 6312809, 6349993 (November 2022), 6543113 (January 2023),
// 6046249 (September 2022), 4812393 (March 2022), only looked at. Tole Bi 55 with its tower: Wikimedia Commons, P1180222, and the description of the monument in the Wikipedia (1957, six-storey tower with a spire).
// West of x -605 the houses are those of the tiles (fields below), east of it those of the hand-made centre (centreFix); what stands out of the walls is drawn for both in draw().
import {stalin,streetLamp,board,walls,centreWall,centreKit,showcase,wallText,shopSigns,streetObjects,gatePost,globe,column,signalArm} from './street-kit.js';
import {C,tools} from './republic-parts.js';
import {WHITE,PALE,STEEL,DARK,unhang} from './opera-kit.js';
import {layPath} from '../../square/streets.js';

const L0=Math.hypot(294,27),U=[-294/L0,27/L0],r2=v=>Math.round(v*100)/100;
/** a = metres from Tulebaev to the west, c = metres across, south is plus; the carriageway lies between -14 and 4 */
export const at=(a,c)=>[r2(-378+a*U[0]+c*U[1]),r2(413+a*U[1]-c*U[0])];
const R=q=>q.map(p=>at(...p)),box4=(a0,a1,c0,c1)=>R([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);

// ---- Tole Bi 55: an L of three storeys (the map's outline without its corner) and the tower that stands back in that corner
const P0=[-654.2,407.4],unit=(x,z)=>{const l=Math.hypot(x,z);return[x/l,z/l]},E=unit(107.2,-6.15),W=unit(-4.1,-50.9),
 /** metres to the east along the front from the corner, metres into the house */
 loc=(e,d)=>[P0[0]+E[0]*e+E[1]*d,P0[1]+E[1]*e-E[0]*d],T0=loc(5.5,5.5),PH=Math.atan2(E[1],E[0])+Math.PI/8,CUT=7.4,
 oct=r=>Array.from({length:8},(_,k)=>[T0[0]+Math.cos(PH+k*Math.PI/4)*r,T0[1]+Math.sin(PH+k*Math.PI/4)*r]),ring=P=>P.flatMap(p=>p.map(r2)),
 WCUT=[P0[0]+W[0]*CUT,P0[1]+W[1]*CUT],SW=[T0[0]-(E[0]+E[1])*Math.SQRT1_2*4.5,T0[1]-(E[1]-E[0])*Math.SQRT1_2*4.5];
const FH=3.95,WING=1+3*FH,TOWER=1+4*FH,TIER=1+5*FH,LANTERN=TIER+2.7,SPIRE=33.4,R1=4.87,R2=3.75,R3=1.55;
const KTP={kind:4,k:1,sd:.97/* aged plaster, round windows below: src/facade.js */,wall:'#d8b976',shape:0,one:'tole-bi-55'};
export const build=[
 {...KTP,ring:ring([loc(CUT,0),loc(CUT,5.5),loc(5.5,CUT),WCUT,[-655,390.25],[-658.3,356.5],[-642.35,353.15],[-639.45,389.05],[-620.9,387.6],[-623.95,350],[-605.15,348.5],[-602.1,386.15],[-567,383.4],[-570.2,343.4],[-551.75,341.95],[-547,401.25]]),lv:3,h:WING,entrances:[loc(53.6,0)]},
 {...KTP,ring:ring(oct(R1)),lv:4,h:TOWER,entrances:[SW]},
 {...KTP,ring:ring(oct(R2)),lv:5,h:TIER},
 {...KTP,ring:ring(oct(R3)),k:4,lv:1,h:LANTERN},
 // the spire from afar; near by it is inside the cone that draw() makes
 {...KTP,ring:ring(oct(.3)),k:4,lv:1,h:28,wall:'#2f7a58'}
];
export const houses=[[...loc(50,8),{gone:true}],
 // number 64 on Panfilov's side: three storeys and an attic with round windows between white piers
 [-628,472,stalin({kind:3,lv:4,h:14.2,wall:'#e9d199',roof:'#5f5852',sd:.5})]];
/** the tile of Panfilov reaches under the hand-made centre and took it for open ground: it had put a playground on the carriageway */
export const noTrees=[[-605,-620,740,575]];

// ---- the houses of the hand-made centre
const look=new Map([
 // north: number 45 of 1938, ochre (the map's height was one metre), the pink house with the cafe, the white block with the glass bay
 [68014,stalin({lv:3,h:11.6,wall:'#c4ab78',roof:'#5d544c',sd:.5})],
 [68013,stalin({lv:3,h:11.6,wall:'#c9a49c',roof:'#5b5350',sd:.4})],
 [86751,stalin({lv:4,h:14.4,wall:'#dedcd4',roof:'#8d8f90',shape:0,k:12,sd:.5})],
 // south: one long cream house with a portico on its round corner, then Nazarbaev 62 and its neighbour, both yellow
 [17118,stalin({lv:3,h:12.4,wall:'#d9cdb0',roof:'#6f6a64',sd:.5})],
 [98859,stalin({lv:3,h:12.4,wall:'#d9cdb0',roof:'#6f6a64',sd:.5})],
 [36084,stalin({lv:3,h:12.2,wall:'#dac48f',roof:'#554c47',sd:.8})],
 [36085,stalin({lv:3,h:11.8,wall:'#dfca94',roof:'#6d6862',sd:.5})]
]);
/** doors of shops: point on the wall, trade, house */
const doors=[[at(109.4,-32.9),'cafe',68013],[at(101,-32.95),'hairdresser',68013],[at(92.5,-32.95),'bakery',68013],[at(169,21.6),'supermarket',36084],[at(226,20.9),'restaurant',36085],[at(203,20.8),'cafe',36085]];
/** the map draws two pavements with a hand of lawn between them before the cafe: one wide one. Forecourt between the pavement and the shops at the corner of Nazarbaev, and the way along the pink house */
const paths=[box4(103,123,-28.4,-19),R([[86,-32.7],[123,-32.7],[123,-28.4],[86,-28.4]]),box4(187.4,224.6,15.3,20.6),box4(218,224,-29.2,-18),box4(187.2,229.5,6.9,9.6),[[-536.9,434.3],[-535.6,434.3],[-533,465],[-534.3,465]],box4(201.4,205.2,12.4,15.6),box4(166.4,171.6,12.4,21.8),R([[117,27.2],[121.8,29.4],[126.4,26],[121.4,19.6]])];
const gate={a:[115.2,122.6],c:13.2};
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
/** the creeper on the fence before the long house, a clump of thujas at the gate, low shrubs before 45 */
const FENCE=[[36,14.2],[60,14],[88,13.7],[113.6,13.3]],fenceC=a=>{let i=0;while(i<FENCE.length-2&&FENCE[i+1][0]<a)i++;const[p,q]=[FENCE[i],FENCE[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
const shrubs=[];for(let a=37;a<112.6;a+=1.35)if(h(a,3)>.12)shrubs.push([...at(a,fenceC(a)+.45),r2(1.25+h(a,1)*.75),0]);
for(const[a,c]of[[124.2,14.2],[125.4,13.4],[125.6,15],[126.7,14.2]])shrubs.push([...at(a,c),r2(2.1+h(a,2)*.5),0]);
for(let a=27;a<66;a+=2.3)if(h(a,5)>.3)shrubs.push([...at(a,-22.6-h(a,6)*2.2),r2(.9+h(a,7)*.8),0]);

/** paint of the crossing of Nazarbaev, in the strokes of the centre (one metre each): the drives of the header show stop lines, arrows on every lane and dashes that lead over the open middle */
const strokes=(()=>{const o=[],line=(a0,c0,a1,c1,gap=1)=>{const l=Math.hypot(a1-a0,c1-c0),n=Math.max(1,Math.round(l/gap)),p=at(a0,c0),q=at(a1,c1),L=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let i=0;i<n;i++){const t=(i+.5)/n;o.push(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,(q[0]-p[0])/L,(q[1]-p[1])/L)}};
 /** g = 1 to the west, -1 to the east; way: s ahead, l left, r right */
 const arrow=(a,c,g,way)=>{const x=u=>a+u*g,head=(u,v,du,dv)=>{for(const s of[-1,1])for(const k of[0,.17]){const bu=u-du*(.9+k)-dv*s*(.42-k),bv=v-dv*(.9+k)+du*s*(.42-k);line(x(u-du*k),c+(v-dv*k)*g,x(bu),c+bv*g,2)}};
  for(const d of[-.06,.06])line(x(-2.5),c+d,x(way.includes('s')?1.6:.5),c+d);if(way.includes('s'))head(2.5,0,1,0);
  for(const[w,s]of[['l',1],['r',-1]])if(way.includes(w)){for(const d of[-.06,.06])line(x(-.5+d),c,x(.4+d),c+s*.85*g);head(.75,s*1.5,.35,s*.94)}};
 for(const d of[0,.12]){line(130.9+d,-14.4,130.9+d,-5.2);line(165.1+d,-4,165.1+d,1.8)}
 arrow(124.5,-6.6,1,'ls');arrow(124.5,-9.95,1,'s');arrow(124.5,-13.1,1,'sr');arrow(171.5,-2.6,-1,'ls');arrow(171.5,.7,-1,'sr');
 line(138.4,-8.25,157.4,-7.7,3);line(138.4,-4.95,157.4,-4.35,3);line(138.4,-1.6,157.4,-1,3);
 // the two turns to the left
 const turn=(a0,c0,da,dc)=>{let p=[a0,c0];for(let i=1;i<=12;i++){const t=i*Math.PI/24,q=[a0+da*Math.sin(t),c0+dc*(1-Math.cos(t))];if(i%2)line(...p,...q,9);p=q}};turn(138.6,-6.6,12.2,15.6);turn(157.2,-2.6,-11.2,-15.4);
 return o})();
/** the rows of the street: trees of every age, old elms with a bare trunk along the kerb so that the fronts show under the crowns, gaps, and next to nothing before the ochre and the pink house */
const dress=t=>{const x=t[0]+378,z=t[1]-413,a=x*U[0]+z*U[1],c=x*U[1]-z*U[0];if(t[3]!==0||a<8||a>228||c<-33||c>24)return[t];
 const k=h(a,11),front=c<-17&&a>24&&a<113.5;
 if(Math.abs(a-99.9)<.6&&Math.abs(c-7.3)<.6)return[[...at(100.6,11.9),13.6,0,undefined,.62]];// stood on the edge of the walk, now in the middle of the lawn
 if(front&&(c<-27.4||h(a,12)<.6))return[];
 const kerb=c>4&&c<8.6||c<-10&&c>-17;if(kerb&&k<.13)return[];
 const old=c<-10&&a>24&&a<113.5||h(a,14)<.62;return[[t[0],t[1],r2(k<.32?6.6+k*9:k>.86?18.5+(k-.86)*14:old?14.2+k*3.4:11+k*5),0,undefined,k<.32?.12:old?.62:.37]]};

export function centreFix(W0){
 let Q=W0;for(const p of paths)Q=layPath(Q,p);
 const buildings=Q.buildings.map(b=>{const l=look.get(b.id);return l?{...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}}:b});
 const ids=new Set(look.keys()),taken=Q.shops.filter(s=>!ids.has(Q.buildings[s[5]]?.id)),n=[Math.sin(.0918),Math.cos(.0918)];
 for(const[p,trade,id]of doors){const i=buildings.findIndex(b=>b.id===id),g=p[1]<415?1:-1;if(i>=0)taken.push([...p,n[0]*g,n[1]*g,trade,i])}
 // no shelter stands before the cafe on any picture, and the map had it on the ditch
 const busStops=Q.busStops.filter(b=>b[0]!==-588.75);
 const posts=[...gate.a.map(a=>[...at(a,gate.c),.42]),...ARMS.filter(p=>at(p[0],p[1])[0]>-605).map(p=>[...at(p[0],p[1]),.24]),...COLUMNS.map(p=>[...p,.42])];
 const free=p=>{const x=p[0]+378,z=p[1]-413,a=x*U[0]+z*U[1],c=x*U[1]-z*U[0];return!(a>165.6&&a<172.4&&c>12&&c<22||a>200.6&&a<206&&c>12&&c<16||a>217.4&&a<224.6&&c>-29.5&&c<-17.6)};
 const wall=(a0,a1,c0,c1)=>{const p=at((a0+a1)/2,(c0+c1)/2);return{x:p[0],z:p[1],ry:Math.atan2(-U[1],U[0]),hl:(a1-a0)/2,hw:(c1-c0)/2}};
 return{...Q,buildings,extra:[...(Q.extra||[]),chunk=>{const kit=centreKit(chunk,-450,440,x=>x>=-512);old(kit,streetObjects(kit,at,U),tools(kit))}],benches:[...(Q.benches||[]),[...at(118.4,-22.4),1.66],[...at(118.4,-26.2),1.66]],shops:taken,busStops,marks:Q.marks.concat(strokes),trees:Q.trees.flatMap(dress),fences:[...Q.fences,FENCE.flatMap(p=>at(...p))],shrubs:[...(Q.shrubs||[]).filter(free),...shrubs],
  streetPosts:[...(Q.streetPosts||[]),...posts],walls:[...(Q.walls||[]),...TERRACE.map(([a0,a1])=>wall(a0,a1,15.6,15.8)),wall(106.2,109.2,15.4,18.2)]};
}

/** lights over the lanes: along, across, turned */
const ARMS=[[126.6,-16.6,0,6.6],[163.4,7.2,180,6.6],[267.6,-15.2,0,6.6],[291,7,180,6.6]];
const TERRACE=[[188.6,200.6],[206,223.4]];
/** six columns of the portico, before the round corner of the house */
const ARC=[[125.4,36],[124.6,32.7],[122.4,29.7],[119.2,27.7],[115.6,26.8],[111.8,26.3]],COLUMNS=ARC.map(p=>at(...p));
export const boards=[board(at(213.5,-17.4),85,2,2),board(at(170,-17.6),85,6,2),board(at(127.5,10.2),265,4,2),board(at(279,11.4),265,1,2)];
export const things=[191,194.6,198.2,208.4,212,215.8,219.6].map(a=>[...at(a,18),175,'terrace']);
export const trees=[[...at(238.6,15.6),9.6,3],[...at(160.5,-20.2),17.5,'elm']];

const BRICK=[.17,.095,.065],YEL=C('#cfb077'),WH=[.61,.59,.53],GREEN=[.03,.19,.12],BROWN=[.1,.042,.03],STONE=[.3,.265,.2],OCHRE=[.29,.24,.17],FOOT=[.115,.105,.09],GLASS=[.05,.065,.09],BLUE=[.02,.075,.24],CREAM=C('#e8dcc2');
const TW=(p,a,b)=>[...p,...a,...b],KT={s:TW(loc(50,8),loc(CUT,0),[-547,401.25]),w1:TW(loc(50,8),[-655,390.25],WCUT),w2:TW(loc(50,8),[-658.3,356.5],[-655,390.25]),e:TW(loc(50,8),[-547,401.25],[-551.75,341.95]),
 n:TW([-628,472],[-622.05,456.8],[-637.7,458.4]),ne:TW([-628,472],[-620.7,470],[-622.05,456.8])};
const bays=W=>{const n=Math.max(1,Math.floor((W.L-.9)/3));return[n,(W.L-.9)/n]};

export function draw(kit){
 const{S,X,Z,here}=kit,{wall}=walls(kit,KT),K=tools(kit),place=streetObjects(kit,at,U);
 /** a pointed window: the glass over the round head of the wall's own window, and a pale frame that comes to a point */
 const pointed=(W,u,w,h0,hs,c,f=.2)=>{const n=4,p=(k,r,g,o)=>{const t=k*Math.PI/3/n;return W.at(u+g*(Math.cos(t)*r-w/2),hs+Math.sin(t)*r,o)},N=[W.nx,0,W.nz];
  for(const g of[-1,1]){W.B(S.trim,u+g*(w+f)/2,(h0+hs)/2,.09,f,hs-h0,.18,c);
   for(let k=0;k<n;k++){const q0=p(k,w,g,.06),q1=p(k+1,w,g,.06),y0=hs+Math.sin(k*Math.PI/3/n)*w,y1=hs+Math.sin((k+1)*Math.PI/3/n)*w;K.quad(S.gl,W.at(u,y0,.06),q0,q1,W.at(u,y1,.06),N,GLASS);K.quad(S.trim,p(k,w,g,.18),p(k,w+f,g,.18),p(k+1,w+f,g,.18),p(k+1,w,g,.18),N,c);const t=(k+.5)*Math.PI/3/n,q=[W.nz*g*Math.cos(t),Math.sin(t),-W.nx*g*Math.cos(t)];K.quad(S.trim,p(k,w+f,g,.18),p(k,w+f,g,0),p(k+1,w+f,g,0),p(k+1,w+f,g,.18),q,c)}}
  W.B(S.trim,u,hs+w*.42,.08,.05,w*.84,.06,WH);W.B(S.trim,u,hs,.08,w,.06,.06,WH);W.B(S.trim,u,h0-.06,.12,w+2*f+.1,.12,.24,c)};
 /** dirt that ran down a plain face: two strips one in the other, wide at the top */
 const run=(W,u,top,l,w,o,c)=>{const N=[W.nx,0,W.nz];for(const[k,q,d]of[[1,.86,0],[.55,.72,.004]])K.quad(S.trim,W.at(u-w*k*.18,top-l*(.6+.4*k),o+d),W.at(u+w*k*.18,top-l*(.6+.4*k),o+d),W.at(u+w*k/2,top,o+d),W.at(u-w*k/2,top,o+d),N,c.map((v,i)=>v*q*(1-.05*i)))};
 // ---- Tole Bi 55, its three street sides: white piers through two storeys, frames that join the windows of both, pointed windows below, a heavy cornice, posts and bars on the edge of the roof
 /** the porch: posts of blocks on stepped feet with moulded heads, a beam with a ledge, and in it a wooden door of the fifties */
 const porch=(W,m)=>{const dim=(c,v)=>c.map(q=>q*v),SEAM=dim(OCHRE,.42);
  for(const q of[-2.5,-1.5,1.5,2.5]){const u=m+q,e=.93+.14*h(q,31);W.B(S.trim,u,-.02,2.1,.66,.56,.66,dim(STONE,.7));W.B(S.trim,u,.33,2.1,.58,.14,.58,STONE);W.B(S.trim,u,.45,2.1,.5,.1,.5,dim(STONE,1.15));
   for(let i=0;i<5;i++){W.B(S.trim,u,.79+i*.56,2.1,.42,.54,.42,dim(OCHRE,e*(.9+.2*h(q*3+i,32))));W.B(S.trim,u,1.07+i*.56,2.1,.395,.03,.395,SEAM)}
   W.B(S.trim,u,3.36,2.1,.42,.1,.42,OCHRE);W.B(S.trim,u,3.44,2.1,.5,.06,.5,WH);W.B(S.trim,u,3.54,2.1,.44,.14,.44,dim(WH,.92));W.B(S.trim,u,3.65,2.1,.56,.08,.56,WH);W.B(S.trim,u,3.745,2.1,.66,.11,.66,WH);
   run(W,u+(h(q,33)-.5)*.16,3.3,.9+1.3*h(q,34),.2,2.315,OCHRE);run(W,u,.38,.3,.42,2.395,STONE);run(W,u,1.05,.5,.36,2.315,dim(OCHRE,.95))}
  W.B(S.trim,m,4.05,1.25,5.9,.5,2.5,OCHRE);W.B(S.trim,m,3.86,1.25,6,.1,2.6,WH);W.B(S.trim,m,4.36,1.25,6.2,.14,2.7,WH);W.B(S.met,m,4.45,1.25,6.3,.04,2.8,[.16,.17,.16]);
  for(let i=0;i<7;i++)run(W,m-2.7+i*.9+.3*h(i,35),4.29,.2+.17*h(i,36),.35,2.505,OCHRE);
  // the common glass door and its thin cover go, the steps stay
  unhang(kit,W,[[m,2.1,1.6,2.2]]);const WOOD=[.105,.052,.026],EDGE=dim(WOOD,.6),BRASS=[.45,.33,.13];
  W.B(S.trim,m,1.84,.05,2.3,3,.1,dim(WH,.95));for(const g of[-1,1]){W.B(S.trim,m+g*1.02,1.8,.14,.3,2.95,.28,WH);W.B(S.trim,m+g*1.02,.55,.17,.36,.5,.34,STONE)}W.B(S.trim,m,3.38,.17,2.5,.3,.34,WH);W.B(S.trim,m,3.58,.24,2.76,.1,.48,WH);
  W.B(S.trim,m,1.8,.11,1.76,2.9,.06,EDGE);W.B(S.gl,m,2.92,.14,1.6,.46,.06,GLASS);for(const g of[-.4,0,.4])W.B(S.trim,m+g,2.92,.18,.05,.46,.05,WOOD);W.B(S.trim,m,2.63,.18,1.74,.1,.1,WOOD);
  for(const g of[-1,1]){const u=m+g*.43;W.B(S.trim,u,1.47,.165,.8,2.2,.07,WOOD);W.B(S.gl,u,1.98,.2,.5,.88,.03,GLASS);W.B(S.trim,u,1.98,.22,.04,.88,.03,WOOD);W.B(S.trim,u,1.98,.22,.5,.04,.03,WOOD);
   for(const[y,l]of[[1.22,.36],[.72,.4]]){W.B(S.trim,u,y,.2,.52,l,.03,EDGE);W.B(S.trim,u,y,.215,.4,l-.12,.04,dim(WOOD,1.25))}
   W.B(S.met,m+g*.1,1.42,.29,.045,.5,.045,BRASS);for(const y of[1.22,1.62])W.B(S.met,m+g*.1,y,.24,.04,.04,.1,BRASS)}
  // the plate with the address and a paper frame with the hours beside it, a lamp over the door
  W.B(S.met,m+1.62,2.02,.05,.74,.5,.1,BRASS);W.B(S.met,m+1.62,2.02,.07,.68,.44,.1,[.16,.018,.016]);wallText(kit,W,'ТӨЛЕ БИ',m+1.62,2.11,.12,[.62,.5,.24],{offset:.125,w:.062});wallText(kit,W,'55',m+1.62,1.92,.15,[.62,.5,.24],{offset:.125});
  W.B(S.met,m-1.6,1.9,.05,.36,.5,.06,DARK);W.B(S.trim,m-1.6,1.9,.075,.3,.43,.02,[.6,.59,.54]);W.B(S.met,m,3.76,.42,.36,.09,.24,DARK);W.B(S.trim,m,3.7,.42,.3,.03,.18,[.95,.85,.62])};
 for(const n of['s','w1','w2','e']){const W=wall(n);if(!W)continue;const[k,bw]=bays(W),f1=.7+FH,top=WING-.95;
  W.B(S.trim,W.L/2,.35,.07,W.L,2.1,.14,FOOT);W.B(S.trim,W.L/2,-.35,.085,W.L,1,.17,FOOT.map(v=>v*.62));W.B(S.trim,W.L/2,f1+.02,.11,W.L+.1,.3,.22,WH);W.B(S.trim,W.L/2,WING-.45,.32,W.L+.5,.5,.64,WH);W.B(S.trim,W.L/2,top+.05,.12,W.L,.34,.24,WH);
  for(let i=0;i<=k;i++){const u=Math.max(.32,Math.min(W.L-.32,.45+i*bw));W.B(S.trim,u,(f1+top)/2,.12,.56,top-f1,.24,WH);W.B(S.trim,u,top-.22,.17,.8,.4,.34,WH);W.B(S.trim,u,f1+.42,.15,.72,.5,.3,WH);
   W.B(S.trim,u,WING+1.05,-.12,.62,.8,.5,WH);W.B(S.trim,u,WING+1.5,-.12,.74,.12,.62,WH);
   const s=h(u+W.nx*7,21),q=h(u+W.nz*5,22);run(W,u+(s-.5)*.22,top-.42,1.2+3*s,.2+.16*q,.245,WH);if(q>.35)run(W,u+(q-.6)*.5,f1+.17,.34,.3,.305,WH);if(s>.4)run(W,u+(q-.5)*.3,f1+1.6*s+.7,1.6*s,.34,.245,WH);if(q<.5)run(W,u+.1,WING-.21,.46,.5,.645,WH);
   // rain pipes beside every fifth pier: funnel under the cornice, clamps, a bent foot
   if(i%5===2&&i<k){const p=u+.44,c=i%2?[.2,.21,.2]:[.27,.255,.22];W.B(S.met,p,6.1,.3,.12,11.6,.12,c);W.B(S.met,p,WING-.86,.3,.3,.32,.26,c);W.B(S.met,p,.24,.42,.13,.13,.36,c);for(let y=1.6;y<11.5;y+=2.4)W.B(S.met,p,y,.2,.2,.05,.28,c.map(v=>v*.6));run(W,p,1.36,1,.4,.145,FOOT)}}
  for(let i=0;i<k;i++){const u=.45+(i+.5)*bw,y=f1+.62;if(!(n==='s'&&Math.abs(u-(53.6-CUT))<bw*.6))pointed(W,u,1.34,1.4,2.62,WH);
   for(const g of[-1,1])W.B(S.trim,u+g*.76,y+(FH+1.95)/2,.06,.2,FH+2.1,.12,WH);W.B(S.trim,u,y+FH+2.08,.09,1.86,.2,.18,WH);W.B(S.trim,u,y-.1,.1,1.86,.16,.2,WH);W.B(S.trim,u,y+(1.95+FH)/2,.045,1.32,FH-2.35,.09,YEL);
   // under the sills: water; between the windows of the two storeys now and then a box of an air conditioner with its rusty track
   const s=h(u+W.nz*9,23),t=u+(s-.5)*.5;run(W,t,y+FH-.02,.8+.6*s,.5,.095,YEL);if(s>.55)run(W,u-.6+s*.4,y-.18,.3,.5,.115,YEL);if(s<.17){const b=y+2.82;W.B(S.met,t,b,.27,.86,.58,.32,[.47,.465,.44]);W.B(S.met,t-.14,b,.435,.46,.46,.02,[.09,.092,.09]);W.B(S.met,t+.3,b,.435,.1,.4,.02,[.3,.3,.29]);for(const g of[-1,1])W.B(S.met,t+g*.3,b-.33,.25,.05,.06,.42,DARK);run(W,t+.2,b-.36,.3,.14,.1,[.3,.17,.08])}}
  const a=W.at(.3,WING+.95,-.12),b=W.at(W.L-.3,WING+.95,-.12),c=W.at(W.L-.3,WING+1.45,-.12),d=W.at(.3,WING+1.45,-.12);kit.bars.quad(a,b,c,d,[W.nx,0,W.nz],[0,0,W.L,0,W.L,1,0,1],GREEN.map(v=>v*.5));
  if(n==='s'){ // the gable with its curls over the paired windows at Nazarbaev, and the porch in the middle
   const u=W.L-6.4;W.B(S.trim,u,WING+1.25,.02,6.4,.8,.5,WH);W.B(S.trim,u,WING+1.9,.02,4.2,.6,.46,WH);W.B(S.trim,u,WING+2.4,.02,2.2,.5,.42,WH);for(const g of[-1,1]){W.B(S.trim,u+g*3,WING+1.85,.02,.5,.5,.5,WH);W.B(S.trim,u+g*1.9,WING+2.35,.02,.4,.4,.46,WH)}
   const m=.45+(Math.floor((53.6-CUT-.45)/bw)+.5)*bw/* where the rule puts the door */;porch(W,m);for(const q of[-2,2]){const p=W.at(m+q,0,2.1);K.post(p[0],p[2],.55)}}}
 // ---- the tower
 if(here(...T0)){const H=K.house(...T0);if(H){const x0=T0[0]-X,z0=T0[1]-Z,v=(k,r,y)=>{const a=PH+k*Math.PI/4,x=x0+Math.cos(a)*r,z=z0+Math.sin(a)*r;return[x,H.y(x0,z0,y),z]},nor=k=>{const a=PH+(k+.5)*Math.PI/4;return[Math.cos(a),0,Math.sin(a)]},
  drum=(m,ra,y0,rb,y1,c)=>{for(let k=0;k<8;k++){const n=nor(k),l=Math.hypot(rb-ra,y1-y0)||1,s=(y1-y0)/l;K.quad(m,v(k,ra,y0),v(k+1,ra,y0),v(k+1,rb,y1),v(k,rb,y1),y1===y0?[0,rb<ra?1:-1,0]:[n[0]*s,(ra-rb)/l,n[2]*s],c)}},
  belt=(r,out,y0,y1,c)=>{drum(S.trim,r-.05,y0,r+out,y0,c.map(q=>q*.6));drum(S.trim,r+out,y0,r+out,y1,c);drum(S.trim,r+out,y1,r-.05,y1,c)},
  /** a face of the drum as a wall */
  face=(k,r)=>{const a=v(k+1,r,0),b=v(k,r,0),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=nor(k),t=[(b[0]-a[0])/L,(b[2]-a[2])/L],p=(u,y,o)=>[a[0]+t[0]*u+n[0]*o,a[1]+y,a[2]+t[1]*u+n[2]*o];return{L,nx:n[0],nz:n[2],at:p,B:(m,u,y,o,l,hh,d,c)=>kit.box(m,...p(u,y,o),t[0],t[1],l,hh,d,c,true)}},
  rail=(r,y)=>{belt(r,.12,y,y+.18,WH);belt(r,.14,y+.92,y+1.08,WH);for(let k=0;k<8;k++){const F=face(k,r),n=Math.max(3,Math.round(F.L/.42));F.B(S.trim,0,y+.6,0,.46,1.2,.46,WH);for(let i=1;i<n;i++)F.B(S.trim,F.L*i/n,y+.55,.03,.15,.76,.15,WH)}};
  belt(R1,.12,-1.2,1.05,FOOT);belt(R1,.18,.7+FH-.12,.7+FH+.2,WH);
  for(let k=0;k<8;k++){const F=face(k,R1),m=F.L/2;for(const g of[-1,1])F.B(S.trim,m+g*1.02,.7+FH*2.5+.2,.07,.24,FH*3-1.1,.14,WH);for(const j of[1,2])F.B(S.trim,m,.7+FH*(j+1)-.5,.06,1.8,.95,.12,WH),F.B(S.trim,m,.7+FH*(j+1)-.5,.13,1.3,.55,.03,YEL);pointed(F,m,1.34,1.32+FH*3,1.32+FH*3+1.3,WH,.16);if(k!==KDOOR)pointed(F,m,1.34,1.4,2.62,WH,.24);
   const G=face(k,R2);pointed(G,G.L/2,1.2,1.32+FH*4,1.32+FH*4+1.3,WH,.16);
   // rain from the cornices and the sills
   for(let i=0;i<4;i++){const s=h(k*5+i,41);run(F,.35+(F.L-.7)*(i+s*.6)/4,TOWER-1.02,.5+1.5*s,.28,.012,YEL)}for(const j of[1,2])run(F,m+(h(k,j+42)-.5)*.6,.7+FH*(j+1)-.98,.5,.5,.012,YEL);for(const g of[-1,1])run(F,m+g*1.02,TOWER-1.3,1+2*h(k,g+45),.18,.145,WH);run(G,G.L*(.25+.5*h(k,47)),TIER-.82,.9,.4,.012,YEL)}
  belt(R1,.3,TOWER-1,TOWER-.6,WH);belt(R1,.62,TOWER-.6,TOWER-.2,WH);belt(R1,.85,TOWER-.2,TOWER+.06,WH);drum(S.trim,R1+.85,TOWER+.06,R2-.1,TOWER+.07,[.3,.3,.29]);rail(R1+.45,TOWER+.06);
  belt(R2,.2,TIER-.8,TIER-.5,WH);belt(R2,.5,TIER-.5,TIER-.1,WH);drum(S.trim,R2+.5,TIER-.1,R3-.1,TIER-.09,[.3,.3,.29]);rail(R2+.22,TIER-.1);
  for(let k=0;k<8;k++){const p=v(k,R2+.3,TIER+1.05),n=6,q=(j,r,y)=>[p[0]+Math.cos(j*Math.PI/3)*r,p[1]+y,p[2]+Math.sin(j*Math.PI/3)*r];for(let j=0;j<n;j++){const a=(j+.5)*Math.PI/3;K.quad(S.met,q(j,.17,0),q(j+1,.17,0),q(j+1,.04,1.35),q(j,.04,1.35),[Math.cos(a),.1,Math.sin(a)],GREEN)}
   const F=face(k,R3);F.B(S.met,F.L/2,TIER+1.35,.02,.5,1.4,.06,[.06,.07,.08])}
  belt(R3,.16,LANTERN-.5,LANTERN-.2,WH);belt(R3,.4,LANTERN-.2,LANTERN+.04,WH);drum(S.trim,R3+.4,LANTERN+.04,.2,LANTERN+.05,GREEN);
  for(let k=0;k<8;k++){const F=face(k,R3+.3);kit.bars.quad(F.at(0,LANTERN+.05,0),F.at(F.L,LANTERN+.05,0),F.at(F.L,LANTERN+.95,0),F.at(0,LANTERN+.95,0),[F.nx,0,F.nz],[0,0,F.L,0,F.L,1,0,1],GREEN);F.B(S.met,F.L/2,LANTERN+.95,0,F.L,.07,.07,GREEN)}
  drum(S.met,.98,LANTERN+.05,.72,LANTERN+1.3,GREEN);drum(S.met,.72,LANTERN+1.3,.05,SPIRE,GREEN);drum(S.met,.05,SPIRE-.1,.17,SPIRE+.1,GREEN);drum(S.met,.17,SPIRE+.1,.04,SPIRE+.35,GREEN)}}
 // ---- the attic of the last yellow house: white piers between round windows, a pale belt under them
 for(const n of['n','ne']){const W=wall(n);if(!W)continue;const[k,bw]=bays(W),y=.7+3*3.3;W.B(S.trim,W.L/2,y-.05,.1,W.L+.1,.28,.2,WH);W.B(S.trim,W.L/2,13.9,.22,W.L+.4,.4,.44,WH);
  for(let i=0;i<=k;i++)W.B(S.trim,Math.max(.4,Math.min(W.L-.4,.45+i*bw)),y+1.75,.09,.6,3.2,.18,WH);
  if(n==='n')for(const u of[.45+bw*1.5,.45+bw*(k-1.5)])for(const f of[1,2])balcony(S,W,u,.7+f*3.3)}
 old(kit,place,K);
}
/** the face of the tower that looks at the crossing */
const KDOOR=(()=>{const a=Math.atan2(SW[1]-T0[1],SW[0]-T0[0]);return((Math.floor((a-PH)/(Math.PI/4))%8)+8)%8})();
function balcony(S,W,u,y,w=2.5){W.B(S.trim,u,y+.02,.5,w,.16,1,WH);W.B(S.trim,u,y+1.02,.94,w,.1,.12,WH);for(let k=0;k<=8;k++)W.B(S.trim,u-w/2+.06+(w-.12)*k/8,y+.55,.94,.09,.86,.09,WH);for(const g of[-1,1])W.B(S.trim,u+g*(w/2-.05),y+.6,.5,.08,.9,.9,WH)}

/** what stands out of the walls of the hand-made centre */
function old(kit,place,K){
 for(const[a,c,yaw,arm]of ARMS)signalArm(place(a,c,yaw),arm);
 const{S,X,Z,here,y,rod}=kit,wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 // ---- the white block at Nazarbaev: a bay of blue glass three storeys high between white piers, brick and shop glass under it
 {const W=wall([119.9,-32.8],[113.6,-32.9]);if(W){const m=W.L/2,c=2.75,s=1.35,Rr=(c*c+s*s)/(2*s),A=Math.asin(c/Rr),n=8,p=(k,h,g=0)=>{const t=-A+2*A*k/n;return W.at(m+Math.sin(t)*(Rr+g),h,Math.cos(t)*(Rr+g)-Rr+s+.12)},N=k=>{const t=-A+2*A*(k+.5)/n;return[W.nx*Math.cos(t)+W.nz*Math.sin(t),0,W.nz*Math.cos(t)-W.nx*Math.sin(t)]};
  for(let k=0;k<n;k++){for(let j=0;j<8;j++){const h0=4.15+j*1.18,q=.75+.5*kit.hash(k*5+3,j*7+1,31);K.quad(S.gl,p(k,h0),p(k+1,h0),p(k+1,h0+1.18),p(k,h0+1.18),N(k),BLUE.map(v=>v*q));K.quad(S.met,p(k,h0,.03),p(k+1,h0,.03),p(k+1,h0+.07,.03),p(k,h0+.07,.03),N(k),[.32,.34,.36])}
   for(const[h0,h1,g]of[[3.7,4.15,.12],[13.55,14.75,.16]]){K.quad(S.trim,p(k,h0,g),p(k+1,h0,g),p(k+1,h1,g),p(k,h1,g),N(k),WH);const a=p(k,h0,g),b=p(k+1,h0,g),e=W.at(m,h0,0);K.quad(S.trim,a,b,e,e,[0,-1,0],WH.map(v=>v*.6));const f=p(k,h1,g),d=p(k+1,h1,g),i=W.at(m,h1,0);K.quad(S.trim,f,d,i,i,[0,1,0],WH)}
   rod(S.met,p(k,4.15,.02),p(k,13.55,.02),.035,[.32,.34,.36])}
  W.B(S.trim,W.L/2,1.75,.07,W.L+.14,3.9,.14,BRICK);showcase(kit,W,m,3.4,{bottom:.35,top:3,depth:.3});for(const u of[-1.7,-.57,.57,1.7])W.B(S.met,m+u,1.68,.32,.07,2.7,.06,[.5,.5,.48]);W.B(S.met,m,3.32,.3,4.6,.4,.3,DARK)}}
 {const W=centreWall(kit,[-501.94,375.28],[-500.35,391.27]);if(W){W.B(S.trim,W.L/2,1.75,.07,W.L,3.9,.14,BRICK);for(const u of[3.2,7.9,12.6]){showcase(kit,W,u,3,{bottom:.7,top:3,depth:.24});for(const e of[-1.5,-.5,.5,1.5])W.B(S.met,u+e,1.85,.26,.07,2.4,.06,[.5,.5,.48]);W.B(S.met,u,2.45,.26,3,.06,.06,[.5,.5,.48])}W.B(S.trim,W.L/2,3.85,.12,W.L,.3,.24,WH)}}
 // ---- the pink house: black boards over the shops of its west end, an awning over the cafe
 {const W=wall([113.6,-32.9],[76.3,-33]);if(W){W.B(S.met,10.6,3.72,.14,19.6,.86,.2,DARK);W.B(S.trim,W.L/2,10.9,.2,W.L+.3,.4,.4,WHITE);
  for(const u of[1,W.L-1])W.B(S.trim,u,7.6,.09,1.5,6.2,.18,WHITE)}}
 {const W=wall([65.5,-34],[25.6,-34.1]);if(W){W.B(S.trim,W.L/2,10.9,.2,W.L+.3,.4,.4,PALE);for(const u of[9.6,30.4])for(const f of[1,2])balcony(S,W,u,.7+f*3.53)}}
 // ---- the portico on the round corner
 for(const p of ARC)column(place(...p),10.9,.42,WH);
 for(let i=0;i+1<ARC.length;i++){const a=at(...ARC[i]),b=at(...ARC[i+1]);if(!here(...a))continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,o=[t[1],-t[0]],H=y(mx,mz),B=(h,hh,d,off,e,c)=>kit.box(S.trim,mx-X+o[0]*off,H+h,mz-Z+o[1]*off,t[0],t[1],l+e,hh,d,c,true);
  B(11.35,.9,1,0,.5,WH);B(12,.36,1.5,0,.8,WH);B(12.3,.5,2.6,-.7,.5,WH);B(11.45,.5,1.7,-1.1,.4,WH.map(v=>v*.9));B(.12,.5,2.6,-.4,.5,[.3,.29,.27])}
 {const W=wall([117.1,27.8],[120.2,29.2]);if(W){const m=W.L/2;W.B(S.trim,m,1.85,.1,2.7,3.5,.2,WH);W.B(S.met,m,1.7,.16,2.1,3,.14,[.13,.07,.04]);W.B(S.gl,m,1.85,.2,1.7,2.2,.1,GLASS);W.B(S.met,m,1.8,.28,.12,3,.06,[.13,.07,.04]);W.B(S.trim,m,.1,.75,3.2,.4,1.5,[.36,.35,.33])}}
 // ---- Nazarbaev 62: stone round the arched windows of the ground floor, a brown band of boards on both streets, the white corner
 for(const[p,q,n]of[[[165.4,21.6],[181.4,21.6],0],[[165.4,80.4],[165.4,21.6],1]]){const W=wall(p,q);if(!W)continue;const[k,bw]=bays(W),f=.7+11.2/3;
  {for(let i=0;i<=k;i++){const e=i===0||i===k,l=e?bw/2-.42:bw-1.62,u=i===0?l/2:i===k?W.L-l/2:.45+i*bw;W.B(S.trim,u,2,.06,l,3.9,.12,STONE);for(let j=0;j<4;j++)W.B(S.trim,u,1.35+j*.62,.115,l,.035,.02,STONE.map(v=>v*.5))}W.B(S.trim,W.L/2,.35,.1,W.L,1.1,.2,STONE.map(v=>v*.6))}
  W.B(S.met,W.L/2,f-.1,.2,W.L+.2,1,.32,BROWN);{const say=(t,u,q)=>wallText(kit,W,t,u,f-.1,q,CREAM,{offset:.365});
   if(!n){say('СУПЕРМАРКЕТ',5,.72);say('ПРОДУКТЫ 24',12.6,.46);W.B(S.met,4.98,3.3,.38,3,.68,.06,BROWN);wallText(kit,W,'КІРУ - ВХОД',4.98,3.3,.26,CREAM,{offset:.415})}else say('СУПЕРМАРКЕТ',W.L-5.2,.72)}
  const c=n?W.L-1.7:1.7;W.B(S.trim,c,8.1,.08,3.2,6.2,.16,WHITE);W.B(S.trim,W.L/2,11.7,.25,W.L+.4,.4,.5,WHITE)}
 // ---- its long neighbour: open balconies, chimneys on the ridge, the summer cafe under a flat cover with a row of lamps
 {const W=wall([187,20.7],[241.6,21]);if(W){for(const u of[10,18.6,31,43.6])for(const f of[1,2])balcony(S,W,u,.7+f*3.6);W.B(S.trim,W.L/2,11.3,.25,W.L+.4,.4,.5,WHITE);
  for(const u of[6,17,27,38,48]){const p=W.at(u,0,-6.4);kit.box(S.trim,p[0],p[1]+14.1,p[2],1,0,1.3,2.6,.8,[.33,.32,.3],true)}
  for(const[a0,a1]of TERRACE){const u0=a0-187,u1=a1-187,m=(u0+u1)/2,l=u1-u0;shopSigns(kit,()=>W,[[0,u0,u1,3.05,-4.7,[.12,.05,.04],[.12,.05,.04]]]);W.B(S.met,m,3.05,4.82,l,.42,.1,[.15,.05,.035]);
   W.B(S.trim,m,.5,5,l,1,.1,[.09,.055,.035]);for(let k=0;k<=l/1.5;k++)W.B(S.trim,u0+k*1.5,.55,5,.1,1.15,.16,[.05,.03,.02]);for(let k=0;k<l/.9;k++)W.B(S.trim,u0+.4+k*.9,2.74,4.9,.075,.09,.075,[1,.86,.55])}}}
 // ---- the gate before the long house: two posts in bands of stone with white balls, the guard's hut under a red roof, four flag poles
 for(const a of gate.a){const q=place(a,gate.c);gatePost(q,STONE,.62,2.15);if(q){for(const h0 of[.5,1.1,1.7])q.B(q.S.trim,0,0,h0,.68,.1,.68,STONE.map(v=>v*.55));globe(q,2.5)}}
 for(const[a,c,w,d,col]of[[107.7,16.8,2.7,2.5,[.15,.08,.05]],[31.6,15.6,2.6,2.3,[.16,.075,.05]]]){const q=place(a,c);if(!q)continue;q.B(S.trim,0,0,1.25,w,2.9,d,col);q.B(S.trim,0,0,.05,w+.2,.5,d+.2,[.25,.24,.22]);for(const g of[-1,1]){q.B(S.met,-.1,g*(d/2+.02),1.65,1.3,.95,.05,[.55,.54,.5]);q.Q(S.gl,[[-.65,g*(d/2+.06),1.24],[.45,g*(d/2+.06),1.24],[.45,g*(d/2+.06),2.05],[-.65,g*(d/2+.06),2.05]],[0,g,0],GLASS)}q.B(S.met,-w/2-.02,.2,1.15,.05,2,.85,[.12,.07,.05]);
  const P=[[-w/2-.35,-d/2-.35],[w/2+.35,-d/2-.35],[w/2+.35,d/2+.35],[-w/2-.35,d/2+.35]];for(let k=0;k<4;k++){const a0=P[k],b0=P[(k+1)%4];q.Q(S.trim,[[...a0,2.62],[...b0,2.62],[0,0,3.6],[0,0,3.6]],[(a0[0]+b0[0])/3.2,(a0[1]+b0[1])/3.2,.8],[.19,.06,.04])}q.Q(S.trim,P.map(p=>[...p,2.62]),[0,0,-1],[.12,.08,.06])}
 for(const a of[110.4,112.4,114.4,116.4]){const q=place(a,22.6);if(q)q.rod(S.met,[0,0,-.1],[0,0,9.5],.05,[.62,.62,.6])}
}
