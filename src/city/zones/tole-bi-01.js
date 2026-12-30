// Zone centre, Tole Bi street, segment 1: Dostyk avenue to Shokan Valikhanov street (x 173 to -104, 278 m), both sides.
// Outlines, addresses, storeys and the crossing places: OpenStreetMap. Looks: KartaView drives 6198057 (October 2022), 6312809 and 6349993 (November 2022), 6543113 (January 2023), 6350153 and 6019513 (September and November 2022), frames face west so the north side is on the right.
// Seen from above and head-on: Wikimedia Commons, four aerial pictures of March 2023 (consulate, institute from both sides, Tole Bi) and the library in 2008; the library's entrance on the site of the city libraries, 2023.
// Tole Bi 27 (children's library): a two-storey block with its gable to the street, door and double flight of steps, and a single-storey wing up to Dostyk; weathered cream plaster, round-arched windows in pairs, brown-red iron roof, clipped hedge along the walk (tole-bi-01-library.js). Tole Bi 29 (consulate): single storey, cream, faded red hip roof, dark slate-grey sheet fence on the walk; behind it a two-storey pale house under a dull red roof. Tole Bi 31 (institute): two storeys, pale blue-white, round windows only upstairs in the middle, grey hip roof. Tole Bi 24V/24v: pale plaster fronts over shops, flat roofs; Tole Bi 26/28/30: four-storey beige blocks under flat grey roofs (the map's blue and brown hip roofs are not on the pictures). Tole Bi 40: five-storey grey-beige panel block behind a dark metal fence on a low plinth. Shops are named by kind, never by firm. Not seen on any frame: the backs of the houses and the yards behind them.
import { layPath, stopPad } from '../../square/streets.js';
export const houses=[
 // south side, east to west: 26, 28, 30 (four storeys, beige plaster, flat grey roof, plaster panels)
 [153.9,409.5,{kind:3,lv:4,h:14,k:0,sd:.7,wall:'#bebaa2',shape:0,roof:'#797878'}],
 [109.3,413.7,{kind:3,lv:4,h:14,k:0,sd:.7,wall:'#bebaa2',shape:0,roof:'#767573'}],
 [63.8,416.2,{kind:3,lv:4,h:14,k:0,sd:.7,wall:'#bebaa2',shape:0,roof:'#7a7c7c'}],
 // 24 and 24V/24v: two-storey grey-roofed retail, three-storey pale plaster with tall narrow windows, six-storey pale block over shops
 [129.4,385.2,{kind:1,lv:2,h:7.4,k:3,sd:.35,wall:'#d5c3a1',shape:1,roof:'#a3a3a1'}],
 [86.3,390.5,{kind:1,lv:3,h:10.55,k:1,sd:.45,wall:'#c9c8c2',shape:0,roof:'#6c6e6f'}],
 [64.4,390.2,{kind:3,lv:6,h:20,k:0,sd:.7,wall:'#c9c6dc',shape:0,roof:'#bfbfbf',use:'flat'}],
 // 30 fitness pavilion and 40: low beige pavilion, then the long five-storey grey-beige block behind its fence
 [19.7,406.6,{kind:4,lv:1,h:4.25,k:8,sd:.3,wall:'#d6c7ab',shape:1,roof:'#6d7278'}],
 [-27.8,412.5,{kind:3,lv:5,h:16.85,k:0,sd:.5,wall:'#b3b198',shape:0,roof:'#878787'}],
 // north side, west to east: 31 institute (two storeys, pale blue-white, grey hip roof), 29 consulate, 27 library
 [-44.5,340.6,{kind:4,lv:2,h:8.4,k:1,sd:.98,wall:'#ccd4d8',shape:1,roof:'#9a9ea1'}],
 [40.7,349.6,{kind:4,lv:1,h:4.6,k:1,sd:.96,wall:'#d2c5aa',shape:1,roof:'#6a4744'}],
 // the low house in the yard behind 29: no photograph shows it, so plain pale plaster like its neighbours
 [5.5,315,{kind:4,lv:1,h:4.25,k:1,sd:.96,wall:'#cbc3b0',shape:1,roof:'#a9abab'}],
 [132,300,{kind:4,lv:1,h:6.5,k:1,sd:.99,wall:'#cdc3b0',shape:1,roof:'#4f4240',deco:'wing'}],
 // the yard behind the consulate, from the air: a two-storey pale house under a dull red roof, a long low hall under a brown roof, low yellowish houses (their storeys are the map's)
 [35,303,{kind:4,lv:2,h:7.4,k:1,sd:.96,wall:'#d6cfc1',shape:1,roof:'#604442'}],
 [-19,285,{kind:4,lv:1,h:4.25,k:8,sd:.35,wall:'#cfc8b8',shape:1,roof:'#5a4a42'}],
 [-3,256,{kind:4,lv:1,h:4.25,k:8,sd:.35,wall:'#cbbd97',shape:1,roof:'#5e3f3f'}],
 [15,250,{kind:4,lv:1,h:4.25,k:8,sd:.4,wall:'#c8b88c',shape:1,roof:'#5e3f3f'}],
 // the small exchange pavilion at Dostyk, kept
 [153.5,382.2,{kind:4,lv:1,h:4.25,k:8,sd:.35,wall:'#d6c3a4',shape:1,roof:'#5f6b62'}]
];
/** The map draws the library as one house. Its west part is the block with the gable: [the ring of the wing without it], [the block: x, z of the corners, height of eaves and ridge] */
const WING=[130.6,299.08,151.64,297.22,154.38,327.7,155.87,344.31,108.07,348.55,107.28,339.8,107.21,332.48,133.39,330.16],BLOCK={P:[107.28,339.8,84.23,341.85,82.26,319.95,105.6,317.87],H:[],h:9.9,top:14.8,m:0,lv:2,s:'gabled',k:'office',a:507,id:-14101,deco:'gable'};
/** the paved way from the walk to the steps: middle of the front, along it and away from it */
const C0=[95.755,340.825],AX=[.9961,-.0886],AN=[.0886,.9961],pt=(a,d)=>[C0[0]+AX[0]*a+AN[0]*d,C0[1]+AX[1]*a+AN[1]*d],ring=(a,b,c,d)=>[pt(a,c),pt(b,c),pt(b,d),pt(a,d)];
const PATHS=[ring(-6.3,6.3,.05,4.6),ring(-2.4,2.4,4.6,14.8)];
/** the wide way to the door of the institute, between the lawns (seen from the air) */
const I0=[-37.63,350.16],IP=(a,d)=>[I0[0]+.9973*a+.0728*d,I0[1]-.0728*a+.9973*d];PATHS.push([IP(-2.7,.6),IP(2.7,.6),IP(2.7,18.4),IP(-2.7,18.4)]);
/** the bus stop's sign on a concrete pole at the kerb: x, z, angle of the street */
const SIGN=[128.2,356.3,.0886];
/** closed fence of dark slate-grey ribbed sheet on a stone plinth before the consulate (gaps at the drive and at the wicket), open bars and before Tole Bi 40 (gap at the drive) */
export const fences=[
 {kind:0,h:2.4,sheet:true,P:[[5,362.4],[12,361.9],[19.5,361.2]]},
 {kind:0,h:2.4,sheet:true,P:[[25.3,360.5],[36,359.4],[42.4,358.9]]},
 {kind:0,h:2.4,sheet:true,P:[[46.4,358.6],[56.6,357.6]]},
 {kind:0,h:1.7,P:[[-82,396.5],[-70,395.5],[-55,393.5],[-40,392.5],[-36,392.2]]},
 {kind:0,h:1.7,P:[[-20,390.5],[-10,389.5],[0,388.5],[16,387.5]]}
];
/** old street trees the map leaves out: the north row in the strip between ditch and kerb, never on the paving, and gaps of the south row */
export const trees=[
 [-75.2,375.27,17.9,'street'],[-68.6,374.67,15.6,'street'],[-58.7,373.72,18.3,'street'],[-40.6,372.02,16.4,'elm'],[-34.1,371.42,18.4,'street'],[-26.3,370.7,15.8,'street'],[-15.6,369.67,18.5,'street'],[-7.9,368.97,16.9,'elm'],[-0.4,368.27,18.2,'street'],[10.2,367.27,15.9,'street'],[16.8,366.67,18.5,'street'],[27.6,365.65,17.1,'elm'],[51.1,363.45,18.2,'street'],[67.4,361.92,18,'street'],[77.3,361.02,16.6,'elm'],[86.9,360.12,17.8,'street'],[93.4,359.52,15.7,'street'],[101.2,358.82,17.5,'street'],[111.9,357.82,16.2,'elm'],[119.6,357.12,17.3,'street'],[135.6,355.62,16.8,'street'],
 [17.8,380.83,15.8,'street'],[23.5,380.28,14.7,'elm']
];
/** hedge along the walk before the library: x, z, height, tone */
export const hedges=[];for(let x=84,i=0;x<=156;x+=1.55,i++)if(x<93.6||x>100.4)/* the way to the library's steps */hedges.push([+x.toFixed(2),+(355.6-.11*(x-84)).toFixed(2),+(.95+.14*(.5+.5*Math.sin(i*1.7))).toFixed(2),0]);
/** lamps the map puts into a trunk: from x, z to x, z, along the same strip into the gap between two trees */
const lampMoves=[[-52.04,387.43,-48.55,387.12]];
/** shop fronts of Tole Bi 24v (x, z, along x, along z, kind); kinds only, no names */
export const shops=[[68.6,386.44,-.08,-1,'convenience'],[64.3,386.79,-.08,-1,'cafe'],[60,387.14,-.08,-1,'pharmacy']];
const inRing=(x,z,P)=>{let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)if((P[i+1]>z)!==(P[j+1]>z)&&x<(P[j]-P[i])*(z-P[i+1])/(P[j+1]-P[i+1])+P[i])c=!c;return c};
const segD=(x,z,P)=>{let b=1e9;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const ax=P[j],az=P[j+1],dx=P[i]-ax,dz=P[i+1]-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));b=Math.min(b,Math.hypot(x-ax-dx*t,z-az-dz*t))}return b};
const SH=['flat','hipped','gabled','dome','pyramid'];
/** The hand-made centre (src/city/centre.js) has no tiles: put the street's looks, fences, plants and shop fronts straight onto world.json before it is built. */
export function centreFix(W){
 const B=W.buildings.slice();
 for(const[x,z,L]of houses){const i=B.findIndex(b=>inRing(x,z,b.P));if(i<0)continue;const b={...B[i]};delete b.st;
  b.sr={k:L.k,wall:L.wall,roof:L.roof||null,sd:L.sd,known:true};
  if(L.lv!==undefined)b.lv=L.lv;if(L.h!==undefined)b.h=L.h;if(L.wall)b.c=L.wall;if(L.roof)b.r=L.roof;
  if(L.deco)b.deco=L.deco;if(L.shape!==undefined)b.s=SH[L.shape]||b.s;if(L.use)b.k=L.use;
  B[i]=b}
 const li=B.findIndex(b=>b.deco==='wing');if(li>=0){const w=B[li];B[li]={...w,P:WING};B.push({...BLOCK,c:w.c,r:w.r,sr:w.sr})}/* at the end: the numbers of the houses are keys elsewhere */
 const F=W.fences.slice();for(const f of fences)F.push(f.P.flat());
 const T=W.trees.slice();for(const[x,z,h]of trees)if(!T.some(t=>Math.hypot(t[0]-x,t[1]-z)<1))T.push([x,z,h,0]);
 const S=(W.shrubs||[]).filter(s=>!(s[0]>=83&&s[0]<=157&&s[1]>=343&&s[1]<=357)).concat(hedges.map(h=>h.slice()));
 const P=W.shops.slice();for(const s of shops){let bi=-1,bd=5;for(let i=0;i<B.length;i++){const d=segD(s[0],s[1],B[i].P);if(d<bd){bd=d;bi=i}}if(bi>=0&&!P.some(q=>Math.hypot(q[0]-s[0],q[1]-s[1])<2))P.push([s[0],s[1],s[2],s[3],s[4],bi])}
 const LA=(W.lamps||[]).map(l=>{const m=lampMoves.find(m=>Math.hypot(l[0]-m[0],l[1]-m[1])<.5);return m?[m[2],m[3],...l.slice(2)]:l});
 W=stopPad(W,124.37,124.7,355.05,1.55,3.05);
 if(li>=0)for(const r of PATHS)W=layPath(W,r);
 const near=(l,r)=>(l||[]).filter(p=>!(Math.abs((p[0]-C0[0])*AX[0]+(p[1]-C0[1])*AX[1])<6.6&&Math.abs((p[0]-C0[0])*AN[0]+(p[1]-C0[1])*AN[1]-2)<r));
 return{...W,busSigns:[SIGN],streetPosts:(W.streetPosts||[]).concat([[SIGN[0],SIGN[1],.18]]),walls:(W.walls||[]).concat([{x:pt(0,1.15)[0],z:pt(0,1.15)[1],ry:.0886,hl:5.9,hw:1.25}]),buildings:B,fences:F,trees:near(T,3),shrubs:near(S,3),shops:P,lamps:LA,sheets:fences.filter(f=>f.sheet).map(f=>f.P.flat())};
}
