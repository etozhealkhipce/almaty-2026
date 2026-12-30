// Kazybek bi, segment 1 of 17: Dostyk avenue to Shokan Valikhanov street (x 155 to -122, 278 m), both sides. All of it belongs to the hand-made centre (centreFix, src/city/centre.js); the pavement and the fence of the park are in src/square/streets-plan.js.
// Outlines, paths, benches, number of storeys: OpenStreetMap, December 2026. Places and roofs: Esri World Imagery (about 1.5 m off to the north here). Looks: KartaView drives 6052457 (September 2022), 6198057 and 6211849 (October 2022), 6315961 (November 2022), all along the street.
// Kazybek bi 28, the gymnasium of 1895: Wikimedia Commons, ALAKazybekbi28.JPG, taken from the opposite pavement; its heights are measured by the guard who stands on the steps. Kazybek bi 30 (1975): the drives and an aerial picture of Commons from the south. Dostyk 13: Commons, Abay University.jpg.
// Kazybek bi 43, the banquet hall at the edge of the park: only from the drives, half hidden by trees. Not on any picture: its back, the doors of 30, the yards, lamps on the south side (none is seen, so none is set).
import {stalin,modern,centreWall,centreKit,streetObjects,column,archWindow,planter} from './street-kit.js';
import {C,tools} from './republic-parts.js';
import {laySquare,layPath} from '../../square/streets.js';

const L0=Math.hypot(277,25),U=[-277/L0,25/L0],TURN=Math.atan2(25,277),r2=v=>Math.round(v*100)/100;
/** a = metres from Dostyk to the west, b = metres across, south is plus; the carriageway lies between -8 and 5.3 */
export const at=(a,b)=>[r2(155+a*U[0]+b*U[1]),r2(178+a*U[1]-b*U[0])];
const ab=(x,z)=>[(x-155)*U[0]+(z-178)*U[1],(x-155)*U[1]-(z-178)*U[0]],R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const near=(e,a,b,d=1.5)=>{const p=at(a,b);return Math.hypot(e.mid[0]-p[0],e.mid[1]-p[1])<d},north=e=>e.N[1]<-.9;

// ---------------------------------------------------------------- houses, by their number in the map
const GYM=(lv,height,o)=>stalin({kind:4,lv,h:height,wall:'#d9b763',roof:'#7d3436',sd:.5,balconies:false,blind:north,...o}),HALL=5.9;
const looks=new Map([
 [31627,GYM(2,9.9,{shape:2})],[31626,GYM(1,6.6,{shape:2})],[31625,GYM(1,6.6,{shape:2})],
 [60821,{kind:4,lv:7,h:23.6,k:12,sd:.4,wall:'#cf9c95',roof:'#7b7b79',shape:0,blind:e=>near(e,209.75,19.6)||near(e,227.15,19.8)}],
 [46240,{kind:4,lv:1,h:HALL,k:8,sd:.35,wall:'#cbb48e',roof:'#6b5a50',shape:0,blind:e=>e.N[1]>.9||near(e,179.7,-26.5)||near(e,204,-25.7)||near(e,217.6,-29.1)}],
 // seen between the trees and through the gaps: the main house of the university, the nine storeys on the other corner of Dostyk, the low houses of the yard
 [31587,{kind:4,lv:6,h:22.5,k:7,sd:.5,wall:'#d5c8a6',roof:'#8b8a84',shape:0}],
 [48316,modern({lv:9,h:29.45,wall:'#d2d3d2',roof:'#8a8a8a',sd:.2,shops:0})],
 [98952,stalin({kind:4,lv:2,h:8,wall:'#d9c3ae',roof:'#8f3a38',sd:.6})],
 [31628,{kind:4,lv:1,h:4.25,k:8,sd:.4,wall:'#cfc3ae',roof:'#a9acad',shape:1}]
]);
/** the hall reaches further to the street than the map draws it: its middle to the arcade, its west part by four metres */
const HALLRING=[[184.1,-70.1],[184,-62.2],[170.7,-62.3],[170.3,-28.6],[179.7,-28.5],[179.7,-24.5],[204,-24.4],[204,-27],[217.6,-27],[217.6,-31.2],[224.4,-31.2],[224.8,-69.7]];

// ---------------------------------------------------------------- the ground
/** just behind the kerb of the south side, and the near edge of its pavement */
const kerb=a=>5.09+(a-10.26)*.004535,EDGE=[[30,7.55],[60,7.75],[80,8.1],[140,8.2],[170,8.5],[266,8.8]],walk=a=>{let i=0;while(i<EDGE.length-2&&EDGE[i+1][0]<a)i++;const[p,q]=[EDGE[i],EDGE[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
/** the map had a second narrow pavement and a ditch here: on every picture it is earth with the old trees in it, cut only by the ways to the doors */
const SOIL=[[29.6,60],[60,80],[80,101.4],[105.2,140],[140,155],[157.4,170],[170,217.2],[219.4,267]].map(([a,c])=>({k:'soft',P:R([[a,kerb(a)],[c,kerb(c)],[c,walk(c)],[a,walk(a)]])}));
const GROUND=[...SOIL,
 // the promenade to the university, and the light terrace beside it
 {k:'pave',P:box4(12,20.4,5.2,8)},{k:'pave',P:box4(20.2,29.2,5.25,72)},{k:'pave',P:R([[42.2,16.5],[52,16.5],[52,43],[46.5,43.5],[44.6,38]])},
 // before the arcade of the hall and its drive
 {k:'pave',P:R([[178.5,-17.4],[206,-15],[206,-24.6],[178.5,-24.6]])},{k:'pave',P:R([[204,-15.2],[226,-14.5],[226,-31.4],[204,-27.2]])}];
const paths=[box4(95,111,10.4,16.5)];

// ---------------------------------------------------------------- what stands on it
const fences=[[[34,10.35],[62,10.4],[94.6,10.95]],[[111.4,11.4],[153.4,11.75]]];
const benches=[[81,10.25],[92.2,10.45],[134,11.05]];
/** lamps of the north side that the map leaves out, by the angle on the drives: [along, across] */
const lamps=[[26.4,-8.75],[43,-8.65],[115.6,-8.35],[147,-8.15],[168.6,-8],[228.6,-7.75]];
/** along, across, height, kind (3 spruce): the thicket before the gymnasium, the lawn before the pink house */
const trees=[[36.2,14.4,14.2,0],[42.6,12.9,16.8,0],[53.4,13,12.6,0],[61.2,12.4,15.4,0],[73.2,13.1,11.8,0],[79.8,12.7,16.1,0],[90.4,12.9,2.7,3],[93.6,13.4,3.6,3],[113.2,13.2,3.2,3],[116.4,12.9,14.8,0],[128.6,12.9,16.6,0],[136.2,12.5,12.2,0],[149.6,12.8,15.7,0],
 [162.8,18.6,13.4,0],[168.8,12.9,17.6,0],[174.6,19.2,15.2,0],[187.6,18.4,12.7,0],[195.2,17.6,16.9,0],[205.6,12.8,14.3,0],[232.4,13.1,15.8,0],[237.6,19.4,13.1,0],[244.2,12.7,17.4,0],[251.4,18.6,14.6,0],[256.2,13.2,12.4,0]];
const shrubs=[];for(let a=36;a<94;a+=1.7)if(h(a,3)>.34)shrubs.push([...at(a,14.1-h(a,4)*1.5),r2(.8+h(a,5)*.8),0]);for(let a=113;a<151;a+=1.9)if(h(a,3)>.42)shrubs.push([...at(a,13.7-h(a,4)*1.1),r2(.7+h(a,5)*.7),0]);
const TUBS=[[193,-9.05],[201.6,-9]],BOOTH=[263.4,-16.4];
const PORT={a:103,b:16.3,cols:[96.2,100.7,105.3,109.8]},ARCADE=[180.5,185.1,189.7,194.3,198.9,203.5],AB=-21;

export function centreFix(W0){
 let W=laySquare(W0,GROUND);for(const p of paths)W=layPath(W,p);
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);if(!l)return b;const n={...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:['flat','hipped','gabled'][l.shape??0],look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}};if(b.id===46240)n.P=R(HALLRING).flat();/* one front instead of two halves: the door of the game comes to its middle */if(b.id===60821)n.P=b.P.filter((_,i)=>i>>1!==3);return n});
 const hall=buildings.findIndex(b=>b.id===46240);
 /** places that must be free: before the hall and under it, the platform of the portico, the promenade, the terrace, the booth */
 const free=p=>{const[a,b]=ab(p[0],p[1]);return!(a>177&&a<226&&b>-31.5&&b<-14.6||a>94&&a<112&&b>9.8&&b<16.6||a>19.8&&a<29.6&&b>10.2&&b<72||a>41.5&&a<52.5&&b>16&&b<43.6||Math.abs(a-BOOTH[0])<2.2&&Math.abs(b-BOOTH[1])<2.1)};
 const wall=(a0,a1,b0,b1)=>{const p=at((a0+a1)/2,(b0+b1)/2);return{x:p[0],z:p[1],ry:TURN,hl:(a1-a0)/2,hw:Math.abs(b1-b0)/2}};
 const T=W.trees.filter(free),mine=trees.map(([a,b,t,k])=>[...at(a,b),t,k]).filter(p=>!T.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<2.4));
 return{...W,buildings,trees:T.concat(mine),shrubs:(W.shrubs||[]).filter(free).concat(shrubs),shops:W.shops.filter(s=>s[5]!==hall),lamps:W.lamps.concat(lamps.map(([a,b])=>[...at(a,b),4.78,1])),
  fences:W.fences.concat(fences.map(f=>R(f).flat())),benches:[...(W.benches||[]),...benches.map(p=>[...at(...p),TURN])],
  walls:[...(W.walls||[]),wall(95.1,110.9,10.8,16.4),wall(196.5,204,-31.4,-24.4),wall(204,217.6,-31.2,-27),wall(BOOTH[0]-1.3,BOOTH[0]+1.3,BOOTH[1]-1.1,BOOTH[1]+1.1)],
  streetPosts:[...(W.streetPosts||[]),...ARCADE.map(a=>[...at(a,AB),.42]),...TUBS.flatMap(([a,b])=>[-.55,0,.55].map(d=>[...at(a+d,b),.32]))],
  extra:[...(W.extra||[]),chunk=>{for(const[a,here]of[[103,x=>x>0],[215,x=>x<=0]])draw(centreKit(chunk,...at(a,16),here))}]};
}

// ---------------------------------------------------------------- what stands out of the walls
const WH=C('#dfddd6'),YEL=C('#d9b763'),BRICK=C('#7c4032'),TIN=C('#a03a2d'),TIN2=C('#7d3436'),GLASS=[.05,.065,.08],STEP=C('#8d8a84'),SAND=C('#cfb891'),PALE=C('#ddcaa6'),SHADE=C('#8f7b5e'),PINK=C('#c9887f'),CLAY=C('#8c5d53'),CHALK=C('#d8d4cd'),GREY=C('#8f979c');
/** a tall window: white surround with a ledge and a sill, panes in a white frame */
function pane({S},W,u,y0,y1,w,{bars=2,cross=.62,ledge=true}={}){
 const m=(y0+y1)/2,hh=y1-y0;W.B(S.trim,u,m,.05,w+.5,hh+.4,.1,WH);W.B(S.gl,u,m,.07,w,hh,.1,GLASS);
 for(let i=1;i<=bars;i++)W.B(S.met,u-w/2+w*i/(bars+1),m,.14,.08,hh,.05,WH);W.B(S.met,u,y0+hh*cross,.14,w,.08,.05,WH);
 W.B(S.trim,u,y0-.2,.14,w+.7,.16,.28,WH);if(ledge)W.B(S.trim,u,y1+.3,.16,w+.8,.18,.32,WH);
}
function draw(kit){
 const K=tools(kit),place=streetObjects(kit,at,U),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 gymnasium(kit,K,place,wall);institute(kit,K,wall);banquet(kit,place,wall);
 for(const p of TUBS)planter(place(...p),1.7,.62,.62);
 const q=place(...BOOTH),{S}=kit;if(q){q.B(S.met,0,0,1.2,2.6,2.5,2.2,GREY);q.B(S.met,0,0,2.5,2.8,.12,2.4,[.45,.46,.46]);q.B(S.met,-.35,-1.12,1.62,1.36,1.06,.06,[.6,.6,.58]);q.Q(S.gl,[[-.95,-1.16,1.16],[.25,-1.16,1.16],[.25,-1.16,2.08],[-.95,-1.16,2.08]],[0,-1,0],GLASS);q.B(S.met,.85,-1.12,1.08,.72,2,.05,GREY.map(v=>v*.7))}
}

/** two storeys of yellow plaster over a brick foot, four white columns under a red tin attic, a low wing on either side with its lantern on the roof */
function gymnasium(kit,K,place,wall){
 const{S}=kit,M=wall([86.4,16.6],[122.1,16.1]);
 if(M){const u=a=>a-86.4;M.B(S.trim,M.L/2,.45,.08,M.L,1.5,.16,BRICK);M.B(S.trim,M.L/2,9.2,.1,M.L+.1,.6,.2,WH);
  M.B(S.trim,u(PORT.a),3.55,.03,14.6,4.7,.06,WH);M.B(S.trim,u(PORT.a),5.98,.12,14.6,.2,.24,WH);
  for(const a of[88.9,92.7,113.3,116.6,119.9]){pane(kit,M,u(a),2.5,5,1.7);pane(kit,M,u(a),6.75,8.75,1.9,{ledge:false})}
  for(const a of[98.45,107.55]){pane(kit,M,u(a),2.6,5,2.3);pane(kit,M,u(a),6.75,8.85,2.5,{ledge:false})}
  const d=u(PORT.a);pane(kit,M,d,6.95,8.85,2.5,{ledge:false});M.B(S.trim,d,3.4,.1,3.4,4.4,.2,WH);M.B(S.met,d,2.7,.2,2.5,3.1,.08,[.09,.07,.06]);for(const g of[-1,1])M.B(S.gl,d+g*.6,2.95,.24,1,2.3,.06,GLASS);M.B(S.gl,d,4.85,.18,2.5,.8,.1,GLASS);M.B(S.met,d,2.7,.29,.08,3.1,.05,[.3,.28,.25]);
  // the small gable over the door
  M.B(S.trim,d,5.55,.28,3.9,.22,.56,WH);const n=[M.nx,0,M.nz];K.quad(S.trim,M.at(d-1.95,5.66,.4),M.at(d+1.95,5.66,.4),M.at(d,6.5,.4),M.at(d,6.5,.4),n,WH);for(const g of[-1,1])K.quad(S.trim,M.at(d+g*1.95,5.66,.4),M.at(d,6.5,.4),M.at(d,6.5,0),M.at(d+g*1.95,5.66,0),[M.nz*g*.4,.9,-M.nx*g*.4],WH)}
 const q=place(PORT.a,14.2);
 if(q){q.B(S.trim,0,0,.45,15.8,1.5,4.4,BRICK,false);q.B(S.trim,0,0,1.21,15.9,.06,4.5,STEP,false);
  for(let i=0;i<5;i++){const t=.2*(i+1),b0=10.8+i*.25;q.B(S.trim,0,14.2-(b0+12.1)/2,t/2-.1,11.4,t+.2,12.1-b0,STEP.map(v=>v*(.94+.12*h(i,7))),false)}
  // the beam over the columns with its teeth, the ledge, the attic that runs back into the big roof
  q.B(S.trim,0,-.1,10.35,15.4,1.7,4.1,WH,true);q.B(S.trim,0,.1,11.28,16.3,.2,4.9,WH,true);for(let i=0;i<24;i++)q.B(S.trim,-7.7+i*15.4/23,2.05,10.98,.3,.24,.3,WH,true);
  q.B(S.trim,0,-2.5,11.98,15.1,1.24,8.6,TIN,false);q.B(S.met,0,1.75,12.64,15.4,.1,.36,TIN2,false)}
 for(const a of PORT.cols){const c=place(a,12.9);if(!c)continue;column(c,9.5,.43,WH);c.B(S.trim,0,0,.62,1.5,1.32,1.5,BRICK,false);c.B(S.trim,0,0,9,1.16,.3,1.16,BRICK,true)}
 for(const[p,r]of[[[56.6,17.1],[86.4,16.6]],[[122.1,16.1],[151.9,15.6]]]){const W=wall(p,r);if(!W)continue;W.B(S.trim,W.L/2,.45,.08,W.L+.1,1.5,.16,BRICK);W.B(S.trim,W.L/2,5.85,.08,W.L+.1,.36,.16,WH);
  for(let i=0;i<8;i++)pane(kit,W,W.L*(i+.5)/8,2.2,4.95,1.45,{bars:1});for(let i=0;i<=8;i++)W.B(S.trim,Math.max(.3,Math.min(W.L-.3,W.L*i/8)),3.4,.05,.5,4.6,.1,WH)}
 for(const[a,b]of[[71.6,27.8],[137.2,26.7]]){const c=place(a,b);if(!c)continue;c.B(S.trim,0,0,12.6,9,2.8,5,YEL,false);
  for(const g of[-1,1])for(let i=-1;i<=1;i++)c.Q(S.gl,[[i*2.7-.9,g*2.54,12.6],[i*2.7+.9,g*2.54,12.6],[i*2.7+.9,g*2.54,13.7],[i*2.7-.9,g*2.54,13.7]],[0,g,0],GLASS);
  const P=[[-5,-3],[5,-3],[5,3],[-5,3]],T=[[-2,0],[2,0],[2,0],[-2,0]];for(let k=0;k<4;k++){const j=(k+1)%4;c.Q(S.trim,[[...P[k],14],[...P[j],14],[...T[j],15.4],[...T[k],15.4]],k&1?[k===1?1:-1,0,2]:[0,k?1:-1,2],TIN2)}c.Q(S.trim,P.map(p=>[...p,14]),[0,0,-1],WH)}
}

/** the pink house of 1975: a white ground floor behind glass and a sloping hood of pink tiles all round over it */
function institute(kit,K,wall){
 const{S}=kit,H0=3.35,H1=5.2,OUT=1.9;
 const hood=(W,l,r)=>{const n=[W.nx*.7,.72,W.nz*.7],k=Math.max(2,Math.round(W.L/5)),x=(t,o)=>-l*o+(W.L+(l+r)*o)*t;
  for(let j=0;j<3;j++){const o0=OUT-(OUT-.05)*j/3,o1=OUT-(OUT-.05)*(j+1)/3,y0=H0+.2+(H1-H0-.2)*j/3,y1=H0+.2+(H1-H0-.2)*(j+1)/3;for(let i=0;i<k;i++)K.quad(S.trim,W.at(x(i/k,o0),y0,o0),W.at(x((i+1)/k,o0),y0,o0),W.at(x((i+1)/k,o1),y1,o1),W.at(x(i/k,o1),y1,o1),n,PINK.map(v=>v*(.88+.2*h(i+W.L,j+11))))}
  const a=x(0,OUT),b=x(1,OUT);W.B(S.trim,(a+b)/2,H0+.1,OUT-.08,b-a,.22,.16,CHALK);K.quad(S.trim,W.at(a,H0,OUT),W.at(b,H0,OUT),W.at(W.L,H0,0),W.at(0,H0,0),[0,-1,0],CHALK.map(v=>v*.7));
  for(const[e,c]of[[l,0],[r,1]])if(!e){const u=c?W.L:0;K.quad(S.trim,W.at(u,H0,OUT),W.at(u,H0,0),W.at(u,H1,0),W.at(u,H0+.2,OUT),[W.nz*(c?1:-1),0,-W.nx*(c?1:-1)],PINK)}};
 for(const[p,q,l,r,low]of[[[160.1,24.1],[209.7,24.4],0,0,CHALK],[[227.1,24.7],[257.9,24.9],0,0,CHALK],[[209.7,24.4],[209.8,14.7],0,1,CLAY],[[209.8,14.7],[227.2,14.9],1,1,CLAY],[[227.2,14.9],[227.1,24.7],1,0,CLAY]]){
  const W=wall(p,q);if(!W)continue;const front=W.L>12&&W.L<20;W.B(S.trim,W.L/2,1.7,.05,W.L,3.5,.1,low);W.B(S.trim,W.L/2,.25,.08,W.L+.1,.9,.16,C('#77706a'));
  if(low===CHALK){const n=Math.round(W.L/4.6);for(let i=0;i<n;i++){const u=W.L*(i+.5)/n;W.B(S.gl,u,2.35,.08,3.1,1.4,.1,GLASS);for(const g of[-.52,.52])W.B(S.met,u+g,2.35,.15,.08,1.4,.05,WH);W.B(S.met,u,2.65,.15,3.1,.07,.05,WH)}}
  if(front){const m=W.L/2;W.B(S.gl,m,1.75,.2,6.4,2.6,.12,GLASS);for(let i=0;i<=5;i++)W.B(S.met,m-3.2+i*1.28,1.75,.29,.09,2.6,.07,[.5,.5,.48]);W.B(S.met,m,2.5,.29,6.4,.08,.07,[.5,.5,.48])}
  hood(W,l,r)}
}

/** the banquet hall: sandstone, an arcade on square pillars, dark glass in round arches, a balustrade along the edge of the roof */
function banquet(kit,place,wall){
 const{S}=kit;
 const rail=(W,o,y)=>{W.B(S.trim,W.L/2,y+.08,o,W.L,.16,.34,PALE);W.B(S.trim,W.L/2,y+.98,o,W.L,.14,.34,PALE);const n=Math.max(1,Math.round(W.L/4.6));for(let i=0;i<=n;i++)W.B(S.trim,W.L*i/n,y+.52,o,.44,1.06,.42,SAND);const m=Math.round(W.L/.52);for(let i=1;i<m;i++)W.B(S.trim,W.L*i/m,y+.53,o,.15,.76,.15,PALE)};
 const pier=(W,u,top,w=.62)=>{W.B(S.trim,u,top/2,.16,w,top,.32,SAND);W.B(S.trim,u,.3,.2,w+.16,.7,.4,SHADE);W.B(S.trim,u,top-.16,.22,w+.2,.3,.44,PALE)},ledge=(W)=>{W.B(S.trim,W.L/2,HALL-.62,.12,W.L,.5,.24,SAND);W.B(S.trim,W.L/2,HALL-.14,.32,W.L+.5,.26,.64,PALE);W.B(S.trim,W.L/2,HALL+.05,.24,W.L+.3,.12,.9,PALE)};
 const A=wall([204,-24.4],[179.7,-24.5]);
 if(A){const u=a=>204-a;for(let i=0;i<5;i++)archWindow(kit,A,u((ARCADE[i]+ARCADE[i+1])/2),.15,3.05,1.15,{stone:PALE,band:.3,sill:false});for(const a of ARCADE)for(const g of[-.42,.42])pier(A,Math.max(.35,Math.min(A.L-.35,u(a)+g)),4.9,.44)}
 const q=place(192,-22.45);
 if(q){q.B(S.trim,0,0,-.03,25,.18,4.4,C('#a79d8c'),false);q.B(S.trim,0,0,5.45,24.6,1,4,SAND,true);q.B(S.trim,0,-.1,6.05,25.5,.24,4.8,PALE,true);q.B(S.trim,0,-1.95,5.02,24.8,.16,.5,PALE,true)}
 for(const a of ARCADE){const c=place(a,AB);if(!c)continue;c.B(S.trim,0,0,2.5,.66,5,.66,SAND,false);c.B(S.trim,0,0,.35,.86,.7,.86,SHADE,false);c.B(S.trim,0,0,4.8,.9,.32,.9,PALE,true)}
 {const F=wall([204.3,-20.7],[179.7,-20.8]);if(F)rail(F,0,6.15);const E=wall([179.9,-20.8],[179.9,-24.4]);if(E)rail(E,0,6.15);const G=wall([204.1,-24.4],[204.1,-20.7]);if(G)rail(G,0,6.15)}
 {const W=wall([217.6,-27],[204,-27]);if(W){for(const u of[2.6,6.8,11])archWindow(kit,W,u,.6,2.95,1.05,{stone:PALE,band:.28});for(const u of[.4,4.7,8.9,W.L-.4])pier(W,u,5);ledge(W);rail(W,-.1,HALL+.1)}}
 {const W=wall([179.7,-28.5],[170.3,-28.6]);if(W){archWindow(kit,W,2.5,.6,2.95,1.05,{stone:PALE,band:.28});W.B(S.trim,6.9,2.3,.05,1.7,2,.1,PALE);W.B(S.gl,6.9,2.3,.07,1.3,1.6,.1,GLASS);for(const u of[.4,4.7,W.L-.4])pier(W,u,5);ledge(W);rail(W,-.1,HALL+.1)}}
 {const W=wall([170.3,-28.6],[170.4,-40]);if(W)ledge(W)}
}
