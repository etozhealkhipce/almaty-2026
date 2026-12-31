// Kazybek bi, segment 15 of 17: Dostyk avenue east to Kaldayakov street (x 155 to 427, 273 m), both sides. All of it belongs to the hand-made centre (centreFix, src/city/centre.js); the pavement and the fence of the park (a 24 to 117, north) are in src/square/streets-plan.js.
// Outlines, storeys, walks, lawns: OpenStreetMap, December 2026. Places and roofs: Esri World Imagery. Looks: KartaView drives 6052457 (September 2022, the whole piece), 6198057 and 6211849 (October 2022, by the park), 6312793 (November 2022), 6543113 (January 2023, along Kaldayakov); all only looked at.
// Kazybek bi 41 (brick, 1998): pictures from the air on cremap.kz, 2026, the tower behind it is on the same ones. The tower on the corner: kursiv.media, 24 April 2026, and the owner's drawings. The nine storeys of Kazybek bi 24 / Dostyk 12: korter.kz, Commons "Алматы, Достык и смог сверху" (March 2023). Kazybek bi 20: archcode.kz, before its signs came down.
// The tower was not finished on the newest picture: its hoarding, the lift of the builders and an unclad strip stand here as they were seen, the crane is left out. The map draws its front 4 m further from the street than the satellite shows it.
// Not on any picture: the yard sides of 20 and 20A, the doors of 20A, the foot of the tower behind the hoarding, the low shop at a 132 from near by. They are kept plain. Signs carry no names of firms.
import {modern,centreWall,centreKit,streetObjects,column,loggiaStack,cladFront,mansard,dormer,tinFence,raisedBoom,guardBooth,slatTrough,roadSign} from './street-kit.js';
import {SHOP} from './kit.js';
import {C} from './republic-parts.js';
import {laySquare,layPath} from '../../square/streets.js';

const L0=Math.hypot(272,24),U=[272/L0,-24/L0],TURN=Math.atan2(-U[1],U[0]),r2=v=>Math.round(v*100)/100;
/** a = metres from Dostyk to the east, b = metres across, south is plus; the carriageway lies between -8.5…-10.1 and 4.9…3.3 */
export const at=(a,b)=>[r2(155+a*U[0]-b*U[1]),r2(178+a*U[1]+b*U[0])];
const ab=(x,z)=>[(x-155)*U[0]+(z-178)*U[1],(z-178)*U[0]-(x-155)*U[1]],R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const south=e=>e.N[1]>.9,east=e=>e.N[0]>.9,west=e=>e.N[0]<-.9;

// ---------------------------------------------------------------- houses, by their number in the map
const FORT=29.45,TOWER=54,BRICK='#b4623f',HALL=9.6,ARAI=13.7;
const fort=o=>modern({lv:9,h:FORT,wall:'#e3e0d7',roof:'#85867f',sd:.73,shops:0,balconies:false,shape:0,...o});
const brick=o=>({kind:4,lv:7,h:22,k:8,sd:.3,wall:BRICK,roof:'#8f8d86',shape:0,...o});
const looks=new Map([
 [48315,fort()],[48316,fort()],
 [41599,brick({blind:e=>south(e)||west(e)})],[41600,brick()],[41601,{kind:4,lv:7,h:21,k:5,sd:.4,wall:'#4d5a60',roof:'#5b6a70',shape:0}],
 [54498,{kind:4,lv:14,h:TOWER,k:5,sd:.35,wall:'#5c6864',roof:'#6f7270',shape:0,paved:true}],
 [48313,{kind:4,lv:4,h:ARAI,k:8,sd:.35,wall:'#bccad0',roof:'#a9a8a2',shape:0,blind:east}],
 [48312,{kind:4,lv:2,h:HALL,k:15,sd:.3,wall:'#6d7073',roof:'#8d8f8c',shape:0,blind:()=>true}],
 [21477,SHOP(1,'#d3cfc4',{h:4.25,shape:0,roof:'#c0c6c6'})]]);
const dress=(b,l)=>({...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}});
/** the tower as the satellite has it, the glass pavilion that joins the wings of 41 at the street */
const TOW=[222,251.5,-83,-17.2],PAV=[174.8,183.4,-27.4,-21];

// ---------------------------------------------------------------- the ground
/** just behind the kerbs of the map */
const kn=a=>Math.min(-9.57,-9.57-(a-154.8)*.0065),ks=a=>a<128?5.05-(a-16.4)*.0063:4.16-(a-156.6)*.0067;
const run=(k,a0,a1,b0,b1)=>({k,P:R([[a0,typeof b0==='function'?b0(a0):b0],[a1,typeof b0==='function'?b0(a1):b0],[a1,b1],[a0,b1]])});
/** ways from the kerb through the strip of the trees before 24 */
const WAYS=[[18.5,21],[37.2,40.4],[72,75.2],[102.6,105.4],[124.4,127.6]];
const GROUND=[
 // south, 24: old trees in bare earth at the kerb, the walk of small slabs behind them
 ...WAYS.slice(1).map(([a],i)=>run('soft',WAYS[i][1],a,ks,6.95)),
 // 20A: one walk at the kerb, spruces in a wide bed, slabs before the house
 run('pave',156.7,254.5,ks,5.9),run('soft',156.7,173,5.9,12.2),run('soft',176.6,205.3,5.9,12.2),run('pave',173,176.6,5.9,12.2),run('pave',156.7,214,12.2,17.1),run('pave',205.3,211,5.9,12.2),
 // 20: a lawn, the forecourt where cars turn in, the lawn of the corner
 run('soft',211,220.5,5.9,12.2),run('pave',214,220.5,12.2,16),run('pave',220.5,239.5,5.9,16.2),run('soft',239.5,255,5.9,16.2),
 // north, 41: pale bays at the kerb, a strip of lawn, red pavers along the house, the court behind the fence
 run('pave',139.1,147.6,kn,-14.2),run('pave',147.6,210.4,kn,-14.2),run('soft',149.5,163,-14.2,-16.4),run('soft',166,176,-14.2,-16.4),run('soft',180.4,207.5,-14.2,-17.6),run('pave',147.6,149.5,-14.2,-20.6),run('pave',163,166,-14.2,-16.4),run('pave',149.5,180.4,-16.4,-20.6),run('pave',176,180.4,-14.2,-16.4),run('pave',180.4,207.5,-17.6,-34),run('pave',192.5,207.5,-34,-50),run('pave',207.5,210.4,-14.2,-88),
 // the building site behind its hoarding
 run('pave',210.4,260,kn,-88.4)];
const DOORS=[[43.2,14.4],[61,12.45],[80.4,13.05],[95.4,13.35],[104,13]],paths=DOORS.map(([a,b])=>box4(a-1.1,a+1.1,9.3,b-1.3));

// ---------------------------------------------------------------- what stands on it
/** the hoarding round the site: from, to, along the street or away from it */
const HOARD=[[[210.6,-11.1],[257.6,-11.1],2.4],[[257.6,-11.1],[259.7,-14.4],2],[[259.7,-14.4],[259.7,-88.2],4.8],[[210.6,-88.2],[210.6,-11.1],4.8],[[259.7,-88.2],[210.6,-88.2],4.8]];
/** along, across, height, kind (0 elm, 3 spruce). Places by the satellite and the drives; under the trees before 24 single places are not to be told apart, only their number and size */
const TREES=[[23.4,6,14.6,0],[27.1,5.8,17.2,0],[33.6,6.1,11.4,0],[43.1,5.9,18.1,0],[47.6,6.2,13.2,0],[55.9,5.8,16.6,0],[60.2,6.1,9.6,0],[68.3,5.9,17.4,0],[78.2,6,15.1,0],[82.4,6.2,18.4,0],[91.7,5.8,12.7,0],[97.3,6.1,16.2,0],[108.6,5.9,17.7,0],[113.1,6,10.8,0],[120.8,5.8,15.5,0],
 [160.9,8.6,12.6,3],[168.9,9.6,8.2,3],[180.8,8.3,14.4,3],[190.2,9.3,10.4,3],[199.6,8.4,15.6,3],
 [214.6,8.6,13.6,0],[241.9,7.6,16.8,0],[245.1,8.7,15.2,0],[251.2,11.4,9.4,0],[253.1,7.3,18.2,0],
 // the court of 41 and the lawn before its fence
 [180.2,-40.4,9.2,3],[182.6,-44.8,11.4,3],[186.4,-46.4,9.8,3],[190.3,-47.1,11.8,3],[185.9,-16,11.8,0],[203.4,-16.2,14.4,0]];
/** the row at the kerb of the park: the map has a tree every eight metres to the hand's breadth, the drives show old elms of every size with gaps, some in pairs */
const PARK=[[26.2,-10.9,18.4],[31.6,-11.6,15.2],[34.3,-10.8,19.6],[46.7,-11.2,17.3],[50.1,-11.8,12.4],[61.9,-10.8,20.2],[67.4,-11.4,16.1],[75.6,-10.9,18.8],[88.3,-11.3,14.3],[92.6,-10.9,19.1],[103.8,-11.5,16.9],[107.2,-10.9,12.8],[115.4,-11.4,18.2]].map(p=>[...p,0]);
const LAMPS=[[22.2,-9.35,-1.48],[52.8,-9.35,-1.48],[83.6,-9.6,-1.48],[112.1,-9.75,-1.48]];
const shrubs=[];for(let a=157.6;a<205;a+=1.3)if((a<172.6||a>177)&&h(a,3)>.2)shrubs.push([...at(a,6.5+h(a,4)*.7),r2(.45+h(a,5)*.45),0]);
for(let a=150.4;a<175;a+=1.7)if((a<162||a>167)&&h(a,6)>.45)shrubs.push([...at(a,-15.4-h(a,7)*.6),r2(.5+h(a,8)*.5),0]);
for(let a=24;a<122;a+=1.5)if(h(a,9)>.4&&!DOORS.some(d=>Math.abs(d[0]-a)<2.4))shrubs.push([...at(a,10.4+h(a,10)*.9),r2(.5+h(a,11)*.6),0]);
const FENCE=[[183.6,-18.9],[204.6,-18.9]],PIER=[205.5,-18.9],PILLARS=[[192.2,-27.2],[194.7,-29.4],[197.2,-31.6]],POSTS=[[178.3,-13.6],[180.1,-16.9]],SIGNS=[[208.8,-10.5,'parking'],[122.6,-10.5,'parking']],CAFE=[156,162.2,168.4,174.2],TROUGHS=[159,162.2,165.4,168.6].map(a=>[a,-19.7]);
const CANOPY=[174.8,14.3],CANOPY2=[234.6,13],BOOM=[145.7,9.4],BOOTH=[148.8,10.2],WALL=[157.2,18.5,46],FLAGS=[[166.4,12.9],[168.6,12.9],[170.8,12.9]],BENCH=[[184.6,-25],[188.8,-25.4]];

export function centreFix(W0){
 let W=laySquare(W0,GROUND);for(const p of paths)W=layPath(W,p);
 const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
 /** a ring given anew, turned the way the map turns the old one */
 const ring=(b,[a0,a1,b0,b1])=>{let P=box4(a0,a1,b0,b1);const o=[];for(let i=0;i<b.P.length;i+=2)o.push([b.P[i],b.P[i+1]]);if(Math.sign(area(P))!==Math.sign(area(o)))P=P.reverse();return{P:P.flat(),H:[],a:r2(Math.abs(area(P)))}};
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);return l?dress(b.id===54498?{...b,...ring(b,TOW)}:b,l):b}),model=buildings.find(b=>b.id===41599);
 if(model)buildings.push({...dress(model,brick({lv:1,h:4.2,wall:'#c98a68',roof:'#77756f',blind:()=>true})),...ring(model,PAV),id:-15001});
 const n=id=>buildings.findIndex(b=>b.id===id),drawn=new Set([41599,48312].map(n)),F=n(48315);
 /** where nothing of the map may stay */
 const free=p=>{const[a,b]=ab(p[0],p[1]);return!(a>22&&a<120&&b>-12.4&&b<-10||a>17&&a<128&&b>4&&b<9||a>156&&a<256&&b>3&&b<16||a>147&&a<261&&b<-9&&b>-34||a>210&&a<261&&b<-9&&b>-90||Math.hypot(a-BOOTH[0],b-BOOTH[1])<2.4||/* a trunk round a lantern of the park */Math.hypot(a-69.54,b+18.49)<.9)};
 const wall=(a0,a1,b0,b1)=>{const p=at((a0+a1)/2,(b0+b1)/2);return{x:p[0],z:p[1],ry:TURN,hl:Math.abs(a1-a0)/2,hw:Math.abs(b1-b0)/2}};
 const line=([p,q])=>{const A=at(...p),B=at(...q);return{x:(A[0]+B[0])/2,z:(A[1]+B[1])/2,ry:-Math.atan2(B[1]-A[1],B[0]-A[0]),hl:Math.hypot(B[0]-A[0],B[1]-A[1])/2,hw:.12}};
 const site=f=>{const[a,b]=ab(f[0],f[1]);return a>207&&a<262&&b<-8&&b>-92};
 return{...W,buildings,trees:W.trees.filter(free).concat([...TREES,...PARK].map(([a,b,t,k])=>[...at(a,b),t,k])),shrubs:(W.shrubs||[]).filter(free).concat(shrubs),
  shops:W.shops.filter(s=>!drawn.has(s[5])).concat(F<0?[]:[['beauty',88.2,13.15],['cafe',112.4,14.65]].map(([t,a,b])=>[...at(a,b),r2(U[1]),r2(-U[0]),t,F])),
  lamps:W.lamps.concat(LAMPS.map(([a,b,t])=>[...at(a,b),t,1])),fences:W.fences.filter(f=>!site(f)).concat([R(FENCE).flat()]),benches:[...(W.benches||[]),...BENCH.map(p=>[...at(...p),TURN])],
  walls:[...(W.walls||[]),...HOARD.map(line),wall(PIER[0]-.55,PIER[0]+.55,PIER[1]-.5,PIER[1]+.5),wall(PAV[0],PAV[1],PAV[2],PAV[3]),wall(TOW[0],TOW[1],TOW[2],TOW[3]),wall(WALL[0]-.15,WALL[0]+.15,WALL[1],WALL[2]),wall(BOOTH[0]-1,BOOTH[0]+1,BOOTH[1]-1,BOOTH[1]+1),...DOORS.map(([a,b])=>wall(a-1.6,a+1.6,b-1.3,b)),...TROUGHS.map(([a,b])=>wall(a-1.1,a+1.1,b-.4,b+.4))],
  streetPosts:[...(W.streetPosts||[]),...PILLARS.map(p=>[...at(...p),.5]),...POSTS.map(p=>[...at(...p),.14]),...SIGNS.map(p=>[...at(p[0],p[1]),.09]),...FLAGS.map(p=>[...at(...p),.08]),[...at(...BOOM),.25],...CAFE.map(a=>[...at(a,-20.35),.42]),...[-3.4,3.4].map(d=>[...at(CANOPY[0]+d,CANOPY[1]-1.7),.25]),...[-4,0,4].map(d=>[...at(CANOPY2[0]+d,CANOPY2[1]-2.6),.1])],
  extra:[...(W.extra||[]),chunk=>{for(const[a,b,here]of[[70,14,x=>x<290],[180,-18,x=>x>=290&&x<372],[236,-20,x=>x>=372]])draw(centreKit(chunk,...at(a,b),here))}]};
}

// ---------------------------------------------------------------- what stands out of the walls
const WH=C('#dcd9d0'),RED=C('#8f3b2b'),GRAN=C('#6b6a6c'),STEP=C('#8d8a86'),GLASS=[.05,.065,.08],DEEP=[.03,.045,.06],BR=C(BRICK),CREAM=C('#d6cba9'),DARK=C('#2b2624'),STEEL=C('#8f979c'),PALE=C('#bccad0'),SLATE=C('#3c4146'),SHEET=C('#a4b3bd'),TILE=C('#6c4b3e'),PANEL=C('#75787b'),RUBBLE=C('#8a8277');
function draw(kit){
 const place=streetObjects(kit,at,U),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 fortress(kit,place,wall);offices(kit,place,wall);tower(kit,place,wall);arai(kit,place,wall);cinema(kit,place,wall);street(kit,place);
}

/** Kazybek bi 24: white tiles, columns of blue glass between red bands, wide balconies under the roof with narrower ones below them, grey granite steps to every door */
function fortress(kit,place,wall){
 const{S}=kit,fh=(FORT-1)/9,y=l=>.75+l*fh,red=(W,u,w,l0,l1,depth,seed)=>W&&loggiaStack(kit,W,u,w,{h0:y(l0),floors:l1-l0,fh,depth,color:RED,cell:1.35,seed,roof:RED});
 const D=wall([46.3,14.5],[31,14.1]);
 // the walls of the street look north: from the east end to the west one
 const A=wall([122.6,12.7],[117.3,12.7]),N=wall([115.2,14.8],[108.3,14.5]),B=wall([106.9,12.9],[100.5,13]),E=wall([98.6,13.4],[85.3,13.1]),G=wall([83.4,13.1],[69.4,12.8]),H=wall([66.6,12.6],[55.2,12.3]),J=wall([52.4,12.3],[46.3,12.3]);
 red(N,3.45,3.4,1,8,.8,3);red(G,3.3,5.6,1,8,.55,5);
 for(const[W,u,k]of[[E,6.65,7],[H,5.7,9]]){if(!W)continue;red(W,u,W.L-1.2,7,9,1.15,k);red(W,u,6.2,1,7,1.05,k+1)}
 red(D,3.6,3.2,1,9,.6,11);
 // the glass corners at both ends
 red(wall([125.5,15.9],[122.6,12.7]),2.15,4,1,9,.5,13);red(wall([125.8,20.8],[125.5,15.9]),2.45,4.4,1,9,.5,15);red(wall([31,14.1],[28.5,16.5]),1.7,3.2,1,9,.5,17);red(wall([28.5,16.5],[28.7,21]),2.2,4.2,1,9,.5,19);
 // Dostyk and the yard
 red(wall([24.1,40.6],[23.9,53.5]),6.4,6.4,1,9,1,21);for(const[p,q,k]of[[[69.3,30.3],[82.8,30.7],23],[[107.8,32.2],[116.2,32.1],25],[[56.4,31.2],[64.6,31.2],27]]){const W=wall(p,q);if(W)red(W,W.L/2,W.L-1.6,1,9,1.1,k)}
 // foot of granite, red between the shops, a thin grey eave
 for(const[i,W]of[A,N,B,E,G,H,J,D].entries()){if(!W)continue;W.B(S.trim,W.L/2,.32,.05,W.L,.66,.1,GRAN);W.B(S.met,W.L/2,3.62,.3,W.L-.1,.14,.6,STEEL);if(i%2)for(const u of[.4,W.L-.4])W.B(S.trim,u,2.1,.06,.7,2.9,.12,RED);W.B(S.met,W.L/2,FORT+.62,.02,W.L+.1,.1,.36,C('#b3b1a9'))}
 for(const[a,b]of DOORS){const W=a<46?D:a<67?H:a<84?G:a<99?E:B;if(!W)continue;const ends=a<46?46.3:a<67?66.6:a<84?83.4:a<99?98.6:106.9,u=ends-a;
  W.B(S.trim,u,1.9,.09,2.9,3,.18,WH);W.B(S.met,u,1.85,.17,1.9,2.4,.06,[.3,.3,.29]);for(const g of[-.46,.46])W.B(S.gl,u+g,1.85,.215,.78,2.15,.04,GLASS);W.B(S.met,u,3.36,.75,3.2,.14,1.5,STEEL);
  for(let i=0;i<4;i++)W.B(S.trim,u,(.64-i*.16)/2-.04,.5+(i*.28)/2,2.2,.64-i*.16+.08,.7+i*.28,STEP.map(v=>v*(.94+.03*i)));for(const g of[-1,1])W.B(S.trim,u+g*1.32,.42,.6,.42,1.05,1.2,GRAN)}
 // the machine rooms on the roof
 for(const[a,b,l,w]of[[41,29.6,8.4,6.6],[62,29,8,6],[94,28.6,8,6.4],[114,28.2,8,6.4],[36.4,48,7,7.6]]){const q=place(a,b);if(q)q.B(S.trim,0,0,FORT+1.3,l,2.9,w,WH.map(v=>v*.94),false)}
}

/** the storey under the roof of 41: a cream wall with dark windows drawn back between piers of brick, a brick band over it */
function attic(S,W){
 if(!W)return;const n=Math.max(2,Math.round(W.L/4.3)),d=W.L/n;W.B(S.trim,W.L/2,19.75,.05,W.L-.2,2.1,.1,CREAM);W.B(S.trim,W.L/2,18.62,.16,W.L+.3,.2,.32,BR.map(v=>v*.82));W.B(S.trim,W.L/2,21.55,.2,W.L+.4,1.6,.4,BR);W.B(S.met,W.L/2,22.42,.16,W.L+.46,.1,.5,[.36,.35,.33]);
 for(let i=0;i<=n;i++)W.B(S.trim,Math.max(.4,Math.min(W.L-.4,i*d)),19.75,.17,.7,2.1,.34,BR.map(v=>v*.93));
 for(let i=0;i<n;i++)for(const g of[-1,1])W.B(S.gl,(i+.5)*d+g*.85,19.65,.11,1.3,1.6,.04,DEEP);
}
/** dark glass in thin bars, laid on a wall from u0 to u1 */
function curtain(S,W,u0,u1,y0,y1,o=.3){
 const m=(u0+u1)/2,w=u1-u0,n=Math.max(1,Math.round(w/1.5)),k=Math.max(1,Math.round((y1-y0)/1.55));W.B(S.met,m,(y0+y1)/2,o/2,w+.12,y1-y0+.12,o,[.05,.055,.065]);W.B(S.gl,m,(y0+y1)/2,o,w,y1-y0,.05,DEEP);
 for(let i=0;i<=n;i++)W.B(S.met,u0+w*i/n,(y0+y1)/2,o+.05,.06,y1-y0,.06,[.1,.105,.11]);for(let i=1;i<k;i++)W.B(S.met,m,y0+(y1-y0)*i/k,o+.05,w,.06,.06,[.1,.105,.11]);
}
/** Kazybek bi 41: two wings of red brick with a court between them that opens to the street, a cafe behind round columns on the ground floor */
function offices(kit,place,wall){
 const{S}=kit,F=wall([149.5,-20.7],[174.7,-20.7]),V=wall([149.4,-73.5],[149.5,-20.7]);
 if(F){cladFront(kit,F,{lv:7,h:22,bay:4.2,win:[1.55,1.6],sill:.95,color:BR,frame:[.07,.072,.075],glass:[.07,.085,.095],foot:BR.map(v=>v*.7),skip:(i,l)=>l===0||l===6||i===0&&l<4,seed:4});
  curtain(S,F,.3,4.1,.35,12.9,.42);F.B(S.met,15.2,1.95,.1,19.6,3.2,.08,[.035,.036,.04]);for(let i=0;i<8;i++)F.B(S.gl,6.8+i*2.4,1.75,.16,2.1,2.6,.05,GLASS);F.B(S.trim,15.2,3.7,.4,20.4,.5,.8,BR.map(v=>v*.9))}
 if(V){W41(S,V)}
 for(const W of[F,V,wall([174.7,-20.7],[174.6,-48.3]),wall([178.2,-52.3],[205.9,-52.4]),wall([205.9,-52.4],[205.8,-77.7]),wall([205.8,-77.7],[151.6,-77.5])])attic(S,W);
 for(const a of CAFE)column(place(a,-20.35),3.5,.36,BR);TROUGHS.forEach(([a,b],i)=>slatTrough(place(a,b),2.2,{h:.72,w:.62,wood:C('#5b3a2c'),seed:i}));
 // the pavilion of the entrance
 {const W=wall([PAV[0],PAV[3]],[PAV[1],PAV[3]]);if(W){W.B(S.trim,W.L/2,3.75,.12,W.L+.2,.9,.24,BR);for(const u of[.35,4.4,W.L-.35])W.B(S.trim,u,1.7,.1,.7,3.4,.2,BR);W.B(S.met,2.4,1.65,.05,3.3,3,.08,[.05,.052,.056]);for(const g of[-.75,.75])W.B(S.gl,2.4+g,1.65,.11,1.35,2.7,.05,GLASS);W.B(S.gl,6.3,1.9,.08,2.9,2.1,.06,GLASS);W.B(S.met,W.L/2,4.25,.1,W.L+.4,.1,.6,STEEL)}
  const E=wall([PAV[1],PAV[3]],[PAV[1],PAV[2]]);if(E){E.B(S.trim,E.L/2,2.1,.05,E.L,4.2,.1,BR);E.B(S.gl,E.L/2,1.8,.1,3.4,2.2,.06,GLASS)}}
 // the court: three black pillars, the foot of the fence and its gate post
 for(const p of PILLARS){const q=place(...p,40);if(q){q.B(S.trim,0,0,2.7,.8,5.6,.8,[.022,.023,.025],false);q.B(S.trim,-2.2,0,.6,3.6,.35,.8,[.03,.031,.033],true)}}
 {const m=(FENCE[0][0]+FENCE[1][0])/2,q=place(m,FENCE[0][1]);if(q)for(let i=0;i<7;i++)q.B(S.trim,-9+i*3,0,.16,3.01,.52,.34,BR.map(v=>v*(.86+.1*h(i,31))),false)}
 {const q=place(...PIER);if(q){q.B(S.trim,0,0,1.3,1.1,2.8,1,BR,false);q.B(S.trim,0,0,2.78,1.35,.16,1.25,CREAM,true)}}
 for(const p of POSTS){const q=place(...p);if(q)for(let i=0;i<4;i++)q.B(S.met,0,0,.12+i*.24,.2,.24,.2,i%2?[.7,.7,.68]:[.03,.03,.03],false)}
 // boxes and dishes on the roof
 for(const[a,b,l,w,t]of[[161,-40,10,14,2.2],[188,-66,12,8,2.4],[176,-62,5,4,3]]){const q=place(a,b);if(q)q.B(S.trim,0,0,22+t/2,l,t,w,C('#d2d0c8'),false)}
 for(const[a,b,r]of[[158.6,-30,1.7],[170.4,-34,1.2],[184.2,-57.6,1.5]]){const q=place(a,b,25);if(!q)continue;q.rod(S.met,[0,0,22],[0,0,23.6+r],.09,STEEL);for(let k=0;k<10;k++){const p=(j,g)=>{const t=j*Math.PI/5;return[Math.cos(t)*g,g>.1?.55:0,23.6+r+Math.sin(t)*g]};q.Q(S.trim,[p(k,r),p(k+1,r),p(k,0),p(k,0)],[0,1,0],C('#dcdad2'));q.Q(S.trim,[p(k+1,r),p(k,r),p(k,0),p(k,0)],[0,-1,0],C('#b9b7af'))}}
}
/** the long side of 41 to Zenkov street: three storeys of dark glass under rows of single windows, two black pipes up to the roof */
function W41(S,V){
 cladFront({S},V,{lv:7,h:22,bay:4.05,win:[1.5,1.6],color:BR,frame:[.07,.072,.075],glass:[.07,.085,.095],foot:BR.map(v=>v*.7),skip:(i,l,n)=>l===6||l<4&&i>1,seed:9});
 curtain(S,V,8.6,V.L-.3,.9,12.7,.3);for(const u of[24.4,32.6])V.B(S.met,u,11.6,.6,.45,22.4,.45,[.045,.035,.033]);
}

/** the tower on the corner: grey-green glass from foot to roof, dark piers, columns of dark balconies let into the glass; the lift of the builders and the strip it keeps open on the west side */
function tower(kit,place,wall){
 const{S}=kit,[a0,a1,b0,b1]=TOW,fh=(TOWER-1)/14,y=l=>.7+l*fh;
 const slot=(W,u,w,seed)=>{if(!W)return;W.B(S.met,u,TOWER/2+3,.05,w,TOWER-6.6,.1,DARK);for(const g of[-1,1])W.B(S.met,u+g*w/2,TOWER/2+3,.2,.3,TOWER-6.4,.4,DARK.map(v=>v*.8));for(let l=2;l<14;l++){W.B(S.met,u,y(l),.7,w,.26,1.4,DARK.map(v=>v*(1.5+.5*h(l,seed))));W.B(S.gl,u,y(l)+.68,1.34,w-.1,1,.05,[.08,.1,.1]);W.B(S.gl,u,y(l)+1.7,.13,w-1.2,2.4,.05,GLASS)}},
  pier=(W,u,w)=>W&&W.B(S.met,u,TOWER/2+.4,.14,w,TOWER+.4,.28,DARK),belt=W=>{if(!W)return;W.B(S.met,W.L/2,y(2)-.3,.2,W.L+.3,.7,.4,DARK);W.B(S.met,W.L/2,TOWER+.7,.1,W.L+.24,.5,.36,DARK);for(let l=3;l<14;l++)W.B(S.met,W.L/2,y(l),.04,W.L,.09,.08,[.16,.18,.175])};
 const F=wall([a0,b1],[a1,b1]),E=wall([a1,b1],[a1,b0]),V=wall([a0,b0],[a0,b1]),N=wall([a1,b0],[a0,b0]);
 for(const W of[F,E,V,N])belt(W);slot(F,12.9,5,1);slot(E,57,8,2);slot(V,3.2,4.4,3);slot(V,54,7,4);slot(N,25.6,4.6,5);pier(V,41,6.4);pier(E,49.4,1.4);pier(F,8.6,1.2);pier(N,12,3);
 if(V){for(let l=0;l<14;l++)V.B(S.trim,21.6,y(l)+fh/2,.12,4.6,fh-.3,.24,C('#cfd2d2').map(v=>v*(.86+.2*h(l,41))));V.B(S.met,25.6,TOWER/2,.45,3.2,TOWER,.5,[.05,.045,.045]);for(const g of[-1.4,1.4])V.B(S.met,25.6+g,TOWER/2+.5,1.1,.16,TOWER+1,.16,C('#a33a2c'));for(let k=0;k<27;k++)V.B(S.met,25.6,1+k*2,1.1,2.9,.1,.12,C('#a33a2c'));V.B(S.met,25.6,15.2,1.5,2.7,2.7,1.2,C('#c9cbca'))}
 const q=place(236.4,-54);if(q)q.B(S.met,0,0,TOWER+2,13,4,20,[.17,.19,.185],false);
}

/** Kazybek bi 20A: pale blue boards, small windows, a dark mansard with dormers, black glass round the north-west corner, a deep canopy on two columns */
function arai(kit,place,wall){
 const{S}=kit,e=10.45,F=wall([214.1,17.9],[162.6,17.2]),V=wall([162.6,17.2],[162.2,46.8]),E=wall([213.8,47.4],[214.1,17.9]);
 for(const[W,ends]of[[F,[0,1]],[V,[1,0]]])if(W){mansard(kit,W,{eave:e,top:ARAI+.65,out:.75,run:-.3,color:SLATE,ends});W.B(S.met,W.L/2,ARAI+.68,.12,W.L+.3,.1,.55,STEEL)}
 if(F){for(let i=0;i<9;i++)dormer(kit,F,3.2+i*5.6,12.1,{w:1.7,o:.75,color:PALE.map(v=>v*.8)});curtain(S,F,F.L-10.6,F.L-.1,.5,e-.25,.24);F.B(S.trim,F.L/2,.3,.06,F.L,.7,.12,C('#6f7478'));for(let l=1;l<3;l++)F.B(S.trim,F.L/2-5.4,.7+l*3.2,.03,F.L-11,.08,.06,PALE.map(v=>v*.7));
  const u=214.1-CANOPY[0];F.B(S.met,u,1.75,.1,4.4,3,.14,[.06,.062,.066]);for(const g of[-1.05,1.05])F.B(S.gl,u+g,1.7,.19,1.9,2.6,.05,GLASS)}
 if(V)curtain(S,V,.1,8.8,.5,e-.25,.24);
 if(E)E.B(S.trim,E.L/2,ARAI/2+.3,.04,E.L,ARAI+.4,.08,C('#d6d7d2'));
 const q=place(...CANOPY);if(q){q.B(S.trim,0,0,4.15,8.6,.55,5.6,C('#d9dad6'),true);q.B(S.met,0,-2.72,4.15,8.7,.3,.2,SLATE,true);for(const d of[-3.4,3.4])q.B(S.met,d,-1.7,2,.36,4,.36,STEEL,false);q.B(S.trim,0,1.9,.12,4.8,.3,2,STEP,false)}
 for(const[i,p]of FLAGS.entries()){const f=place(...p);if(!f)continue;f.rod(S.met,[0,0,-.1],[0,0,8.4-i*.2],.045,[.6,.61,.62])}
 for(const[a,b,l,w,t]of[[171,31,7,14,2.4],[186,29,9,6,2],[192,38,6,5,2.6]]){const r=place(a,b);if(r)r.B(S.trim,0,0,ARAI+t/2,l,t,w,C('#d2d2cd'),false)}
}

/** Kazybek bi 20, the cinema of 1975: to the west a blind box in brown relief tiles, to the east grey boards hanging over a drawn-back ground floor with a ribbon of windows, rough granite at the foot */
function cinema(kit,place,wall){
 const{S}=kit,F=wall([255.4,16.5],[215,16]),E=wall([255,47.9],[255.4,16.5]),W=wall([215,16],[214.6,47.4]);
 const hang=(w,u0,u1,o=.9)=>{const m=(u0+u1)/2,l=u1-u0;w.B(S.trim,m,6.75,o/2,l,6.3,o,PANEL);w.B(S.trim,m,1.9,.06,l,3.4,.12,PANEL.map(v=>v*.55));w.B(S.met,m,HALL+.36,o/2,l+.1,.14,o+.2,[.12,.12,.125]);for(let i=1,n=Math.round(l/3);i<n;i++)w.B(S.trim,u0+l*i/n,6.75,o,.05,6.2,.03,PANEL.map(v=>v*.45));for(const v of[4.5,7.3])w.B(S.trim,m,v,o,l,.06,.03,PANEL.map(k=>k*.45))},
  foot=(w,u0,u1)=>{for(let i=0,n=Math.round((u1-u0)/2.2);i<n;i++)for(let j=0;j<2;j++)w.B(S.trim,u0+(u1-u0)*(i+.5)/n,.22+j*.46,.16,(u1-u0)/n-.05,.44,.3,RUBBLE.map(v=>v*(.7+.55*h(i+w.L,j+51))))};
 if(F){// the hall, on the right hand
  F.B(S.trim,32.2,HALL/2,.05,16.4,HALL,.1,TILE);for(let i=0;i<=13;i++)F.B(S.trim,24.1+i*1.24,HALL/2+.4,.11,.12,HALL-1,.05,TILE.map(v=>v*(i%2?.62:1.3)));for(let j=0;j<7;j++)F.B(S.trim,32.2,1.6+j*1.22,.115,16.3,.09,.05,TILE.map(v=>v*.6));foot(F,24,40.4);
  // the entrance between the two boxes: dark ribs up to the roof, doors under a canopy
  F.B(S.met,20.8,HALL/2,.12,6.4,HALL+.3,.24,[.05,.042,.042]);for(let i=0;i<8;i++)F.B(S.met,18+i*.8,6.4,.3,.16,6.3,.2,[.1,.075,.07]);for(let i=0;i<4;i++)F.B(S.gl,18.8+i*1.35,1.6,.28,1.2,2.5,.05,GLASS);F.B(S.trim,20.8,.14,.7,6.3,.3,1.4,STEP);
  hang(F,-.9,17.6);foot(F,0,17.6)}
 if(E){hang(E,0,E.L);foot(E,0,E.L);E.B(S.met,15.4,5.9,.91,24,2.7,.06,[.04,.042,.045]);E.B(S.gl,16.6,5.9,.95,21.4,2.4,.05,GLASS);for(let i=0;i<=14;i++)E.B(S.met,5.9+i*1.53,5.9,.99,.09,2.5,.06,[.08,.08,.085]);E.B(S.met,4.6,5.9,.95,2.4,2.5,.05,C('#24523a'));for(const u of[6,12,18,24])E.B(S.trim,u,2.1,.5,.5,3,.5,PANEL.map(v=>v*.8))}
 if(W)W.B(S.trim,W.L/2,HALL/2,.05,W.L,HALL,.1,TILE.map(v=>v*.92));
 const q=place(...CANOPY2);if(q){q.B(S.met,0,0,3.5,10,.16,6.2,[.62,.63,.62],true);q.B(S.met,0,-3.1,3.42,10.1,.4,.1,[.5,.51,.51],true);for(const d of[-4,0,4])q.rod(S.met,[d,-2.6,0],[d,-2.6,3.45],.06,STEEL)}
}

/** the hoarding, the signs, the barrier and the white wall of the car park beside 20A */
function street(kit,place){
 const{S}=kit;
 HOARD.forEach(([p,q,sheet],i)=>{const A=at(...p),B=at(...q),l=Math.hypot(B[0]-A[0],B[1]-A[1]),d=[(B[0]-A[0])/l,(B[1]-A[1])/l],along=streetObjects(kit,(t,c)=>[A[0]+d[0]*t-d[1]*c,A[1]+d[1]*t+d[0]*c],d);tinFence(along,0,l,0,{h:2.9,color:SHEET,sheet,seed:i})});
 for(const[a,b,kind]of SIGNS)roadSign(place(a,b),{kind,h:2.3,w:.62,g:1});
 raisedBoom(place(...BOOM),C('#d8d6cf'),C('#b3261e'));guardBooth(place(...BOOTH),{wall:C('#d9d7d0'),roof:C('#9a3528')});
 for(let b=WALL[1];b<WALL[2]-.1;b+=5.5){const q=place(WALL[0],b+2.75);if(!q)continue;const c=C('#cfccc1').map(v=>v*(.88+.18*h(b,61)));q.B(S.trim,0,0,.95,.22,2.1,5.5,c,false);q.B(S.trim,0,-2.75,1.05,.34,2.3,.34,c.map(v=>v*.9),false);q.B(S.trim,0,0,2.03,.34,.1,5.5,c.map(v=>v*.7),true)}
}
