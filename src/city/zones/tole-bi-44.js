// Zone centre, Tole Bi, segment 44 of 48: Kaldayakov to Kairbekov (x 445 to 710), both sides. Outlines, addresses and storeys: OpenStreetMap, December 2026. Everything here belongs to the hand-made centre (centreFix, src/city/centre.js).
// Looks: KartaView drives 6142681 (September 2022, east), 6191753 and 6193321 (October 2022), 6312793 and 6350153 (November 2022), 7365849 (8 June 2023, west), 7383897 (11 June 2023), only looked at; the satellite picture of March 2026 (Esri, 0.3 m a pixel).
// School 33 (Tole Bi 10): repaired in 2025, ochre and cream boards with white window frames (picture of vapress.kz, 16 July 2025); the two flat blocks before its corners are on the satellite picture only.
// Not seen on any picture: the walls of Tole Bi 17 and 19 behind the trees, the new blocks of the school from the street, Tole Bi 13 after its rebuilding, the yards. They are kept plain. Left out on purpose: the wall painting at Kairbekov, names of firms.
import {stalin,centreWall,centreKit,streetObjects,showcase,wallText,pipeRail,roadSign,cameraPortal,fuelCanopy,lowWall,childrenBoard,childrenBanner,tinFence,lightPoster} from './street-kit.js';
import {SHOP} from './kit.js';
import {C,tools} from './republic-parts.js';
import {laySquare} from '../../square/streets.js';

const L0=Math.hypot(265,24),U=[265/L0,-24/L0],r2=v=>Math.round(v*100)/100;
/** a = metres from Kaldayakov to the east, b = metres north of the middle; the carriageway lies between -5…-6.8 and 8.6…6.8 */
export const at=(a,b)=>[r2(445+a*U[0]+b*U[1]),r2(338+a*U[1]-b*U[0])];
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]),TURN=Math.atan2(-U[1],U[0]);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const near=(e,a,b,d=2.5)=>{const p=at(a,b);return Math.hypot(e.mid[0]-p[0],e.mid[1]-p[1])<d};

// ---- the houses
const WHITE=C('#dcd8cc'),DARK=[.05,.052,.056],BLACK=[.032,.032,.036],GLASS=[.055,.07,.085],OCHRE=C('#c9975a'),BLUE=C('#4c8db8'),GREY=C('#8d8a83');
/** the school: ochre boards to the first ledge, joints, white sills and heads. Windows of facade style 8: 1.35 by 1.5 m, 0.85 over the floor */
const boards=(e,B,T,fh)=>{if(e.L<2)return;const m=e.L/2,o=.05,d=.1,lo=1.5,hi=3.12,top=.7+fh-.1;B(T,m,lo/2,o,e.L+.1,lo,d,OCHRE);B(T,m,(hi+top)/2,o,e.L+.1,top-hi,d,OCHRE);B(T,m,.3,.09,e.L+.18,.6,.18,GREY);B(T,m,top,.09,e.L+.18,.14,.18,WHITE);
 if(e.blind)B(T,m,(lo+hi)/2,o,e.L+.1,hi-lo,d,OCHRE);else for(let i=0;i<=e.n;i++){const a=i?.45+(i-.5)*e.bw+.72:0,b=i<e.n?.45+(i+.5)*e.bw-.72:e.L;B(T,(a+b)/2,(lo+hi)/2,o,b-a,hi-lo,d,OCHRE)}
 /* the frames only where somebody rides by, not in the yard */const p=[(e.mid[0]-445)*U[0]+(e.mid[1]-338)*U[1],(e.mid[0]-445)*U[1]-(e.mid[1]-338)*U[0]];if(!e.blind&&(p[1]>-30||p[0]<30||p[0]>88))for(let i=0;i<e.n;i++)for(let l=0;l<3;l++){const u=.45+(i+.5)*e.bw,y=.7+l*fh+.85;B(T,u,y-.06,.1,1.6,.1,.2,WHITE);B(T,u,y+1.56,.08,1.6,.12,.16,WHITE)}};
const clad=(height,o)=>({lv:3,h:height,kind:8,k:8,sd:.4,wall:'#e6d8b8',balconies:false,windowTrim:(e,B,T)=>boards(e,B,T,(height-1)/3),...o});
/** the old one-storey house: blue frames and open shutters on grey plaster, a heavy pale ledge. Windows of style 13: 1.2 by 1.45 m */
const shutters=(e,B,T)=>{if(e.L<3||e.blind)return;const y=.7+.62;for(let i=0;i<e.n;i++){const u=.45+(i+.5)*e.bw;B(T,u,y-.09,.09,1.6,.14,.18,BLUE);B(T,u,y+1.56,.1,1.7,.24,.2,BLUE);B(T,u,y+1.78,.08,.9,.2,.16,BLUE);for(const g of[-1,1]){B(T,u+g*.69,y+.72,.06,.18,1.5,.12,BLUE);B(T,u+g*1.05,y+.72,.04,.52,1.42,.08,BLUE.map(v=>v*.8))}}
 B(T,e.L/2,.32,.07,e.L+.14,.75,.14,C('#7d7a72'));B(T,e.L/2,3.86,.12,e.L+.24,.34,.24,C('#cfcabb'));for(const u of[.2,e.L-.2])B(T,u,2.2,.06,.4,3.2,.12,C('#c9c4b6'))};
const looks=new Map([
 // south: the school, the block of nine storeys, the pavilion, the low hall behind it
 [48293,clad(12.4,{shape:1,roof:'#4d5862'})],
 [48780,{lv:9,kind:3,k:12,sd:.3,wall:'#a49c8d',h:29.4,shape:0,roof:'#8f8d86',balconies:false,blind:e=>near(e,204.2,-27.8,4)}],
 [99686,SHOP(1,'#6b5a4c',{h:4.3,shape:0,roof:'#a9aaa6',blind:()=>true})],
 [35750,{lv:1,kind:1,k:4,sd:.4,wall:'#b08a55',h:4.4,shape:0,roof:'#5d5a52'}],
 // north: the cafe on the round corner, the long low house, the old house with shutters, the rebuilt corner of Abdullin street, the low pale house, the shop of the filling station
 [80534,stalin({lv:3,h:11.8,wall:'#d6c9ae',roof:'#6e5b45',shape:0,sd:.5,balconies:false})],
 [48755,{lv:1,kind:4,k:8,sd:.4,wall:'#c4b696',h:4.5,shape:1,roof:'#6d4636'}],
 [48804,{lv:1,kind:4,k:13,sd:.4,wall:'#b7b2a5',h:4.4,shape:1,roof:'#6f7b83',windowTrim:shutters}],
 [30493,{lv:1,kind:4,k:8,sd:.5,wall:'#c8c2b4',h:4.6,shape:0,roof:'#4f5254'}],
 [99684,{lv:1,kind:4,k:8,sd:.3,wall:'#a8927a',h:3.8,shape:0,roof:'#8b7f70'}],
 [48800,{lv:1,kind:4,k:8,sd:.6,wall:'#d2bd8e',h:5,shape:0,roof:'#a39c8d'}],
 [30515,SHOP(1,'#b4c6cf',{h:4.7,shape:0,roof:'#7f8f96',blind:()=>true})],
 [30509,SHOP(1,'#c7cccb',{h:4.4,shape:0,roof:'#a5a6a1'})],
 [30513,SHOP(2,'#b9bab4',{h:7.4,shape:0,roof:'#8b9396',sd:.6})]
]);
const dress=(b,l)=>({...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}});
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
/** the map draws the canopy of the filling station as a house: only its west arm is one */
const SHOPARM=[[227.3,29.5],[234.2,29.4],[234.2,40.7],[227.4,40.8]];
/** not on the map: the new blocks before the corners of the school, the low annexe east of Tole Bi 13 with blue sheets where the sheds were */
const NEW=[[[[27.4,-26.4],[37.2,-26.4],[37.2,-23],[27.4,-23]],clad(13,{shape:0,roof:'#3d4447'})],[[[78.8,-26.8],[89.3,-26.8],[89.3,-23],[78.8,-23]],clad(13,{shape:0,roof:'#3d4447'})],
 [[[160.7,18.8],[172.2,18.8],[172.2,25.6],[160.7,25.6]],{lv:1,kind:5,k:4,sd:.4,wall:'#4f9aa3',h:3.3,shape:0,roof:'#4a4d4f'}]];

// ---- the ground
/** the forecourt of the filling station is all asphalt, on the map it is two loops in a lawn. The map draws two walks side by side before the houses of the north side: one is lawn. The wide walk along the school begins behind the trees */
const GROUND=[{k:'road',P:box4(227.3,249.9,16.8,46.3)},{k:'road',P:R([[235.7,46.3],[249.9,46.3],[249.9,50.8]])},/* under the canopy: a house on the map, and in the raster of the wheels */{k:'road',open:true,P:box4(234.5,244.9,24.9,47)},
 {k:'soft',P:R([[19,10.9],[76.5,10.5],[76.4,14.7],[19,15.4]])},{k:'soft',P:R([[82.2,10.4],[106.8,10.2],[106.8,14.2],[82.2,14.5]])},{k:'soft',P:R([[149,9.7],[172.6,9.5],[172.6,14],[149,14.1]])},{k:'soft',P:R([[178,9.4],[229,9],[229,13.3],[178,14]])},
 {k:'pave',P:R([[106.8,12.4],[126.6,12.2],[126.6,14.4],[106.8,14.4]])},{k:'pave',P:R([[135,12.4],[149,12.2],[149,14.3],[135,14.3]])},{k:'pave',P:R([[209.6,7.16],[219,7.04],[219,13.7],[209.6,13.8]])},
 {k:'soft',P:R([[20.6,-7.2],[69.5,-7.5],[69.5,-9.4],[20.6,-9.4]])},{k:'soft',P:R([[78,-7.6],[89.8,-7.8],[89.8,-9.4],[78,-9.4]])},{k:'pave',P:box4(20.6,41,-10.7,-9.7)},
 {k:'pave',P:R([[69.5,-5.06],[78,-5.12],[78,-8],[69.5,-8]])},{k:'pave',P:R([[206.7,-6.24],[210.8,-6.24],[210.8,-9.3],[206.7,-9.3]])},
 {k:'pave',P:R([[215,-6.32],[232,-6.58],[232,-12.4],[215,-12.1]])},{k:'pave',P:R([[232,-6.58],[241,-6.72],[250,-6.72],[250,-12.6],[232,-12.4]])},
 /* walks to the doors of 19 and 17 */{k:'pave',P:box4(27.6,31.2,17.3,26.2)},{k:'pave',P:box4(56,57.6,17.2,29.9)},{k:'pave',P:box4(18,37,24.6,26.3)},{k:'pave',P:box4(56.2,60.4,-28.4,-22.5)},
 /* the sports ground of the school under its coloured cover */{k:'pave',P:box4(92.5,109.6,-74,-24)},{k:'pave',P:R([[92.5,-24],[96.5,-20.6],[105.6,-20.6],[109.6,-24]])}];
/** the road lies on the right hand of these lines */
const KERBS=[[[232,16.8],[227.3,16.8],[227.3,46.3],[230.9,46.3]],[[244.8,16.8],[236.6,16.8]],[[78,-5.12],[69.5,-5.06]],[[210.8,-6.24],[206.7,-6.24]],[[250,-6.72],[241,-6.72],[232,-6.58],[215,-6.32]],[[209.6,7.16],[219,7.04]]].map(P=>R(P).flat());

// ---- what stands on the street
const PORTAL=[[159.2,7.95],[159.2,-7.75]],BOARDS=[[166.6,9.4,1,0],[60.6,-7.4,-1,0],[22.4,-7.3,-1,40]],POSTERS=[[106.4,11.2],[227.2,10.4]],SIGNS=[[110.4,-6.2,-1],[115.8,8.5,1],[139.2,-6.4,-1],[144.9,8.2,1]],HOARD=[147,-13],TOTEM=[252.6,17.4];
/** pipes in blue and yellow at the crossing before the school: middle, length, turn. Two of them are fences of the map */
const PIPES=[[140.5,11,4,90],[138.6,13.1,3.6,0],[148.2,9.3,6,0],[140.8,-7.4,3.2,90],[138.6,-9,4,0],[148,-8.1,6.4,0]];
const TIN=[186.4,226.6,17.4],WALL=[178.6,185.6,17.5],PORCH=[29.4,20.7],TERR=[[15.7,29.4],[38.7,24.5]];
/** the canopy of the filling station: middle, posts, pumps */
const FUEL=[239.5,36],POSTS=[[-8,-3.4],[-8,3.4],[0,-3.4],[0,3.4],[8,-3.4],[8,3.4]],PUMPS=[-4.6,4.6];
/** lamps by the pictures of the drives, 30 to 40 metres apart, not by the ruler */
const lamps=[[16.6,9.4,4.8],[98.4,8.6,4.8],[151.8,8,4.8],[186.7,7.75,4.8],[223.4,7.35,4.8],[44.6,-5.35,1.65],[118.6,-6.1,1.65],[151.2,-6.35,1.65],[184.3,-6.5,1.65],[237.6,-7.2,1.65]];
/** [along, across, height, kind]: the row at the school is of all ages, spruces behind its fence (picture of November 2022), old elms before the block */
const trees=[[34.2,-15.4,6.2,3],[43.8,-15.2,4.8,3],[52.6,-14.4,11.6,0],[66.2,-15.3,5.6,3],[84,-14.2,9.4,0],[200.6,-8.15,14.6,0],[252.6,-14.6,12.8,0],[192.6,12.7,11.2,0],[36.4,13.1,9.7,0],[70.6,12.9,12.4,0],[88.4,13,8.8,0],[159.2,12.6,8.2,0],[182.6,12.1,12.9,0]];

export function centreFix(W0){
 const W=laySquare(W0,GROUND,KERBS),ab=(x,z)=>[(x-445)*U[0]+(z-338)*U[1],(x-445)*U[1]-(z-338)*U[0]],is=(p,a,b,d=.7)=>Math.hypot(p[0]-a,p[1]-b)<d;
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);return l?dress(b,l):b}),ring=(b,P,l,id)=>{let r=R(P);const s=Math.sign(area(b.P.reduce((o,v,i)=>(i&1?o.at(-1).push(v):o.push([v]),o),[])));if(Math.sign(area(r))!==s)r=r.reverse();return{...dress({...b,P:r.flat(),H:[],a:Math.abs(area(r))},l),id}};
 const arm=buildings.findIndex(b=>b.id===30509);if(arm>=0)buildings[arm]=ring(buildings[arm],SHOPARM,looks.get(30509),30509);
 const model=buildings.find(b=>b.id===48293);if(model)NEW.forEach(([P,l],i)=>buildings.push(ring(model,P,l,-44001-i)));
 /** where nothing of the map may stay: forecourt, stops, the paving before the pavilion, the porch of 19, the sports ground, the annexe */
 const busy=(a,b)=>a>226.5&&a<251&&b>16&&b<51||a>206&&a<211.5&&b<-6&&b>-9.4||a>214.5&&a<250.4&&b<-6&&b>-12.6||a>26.8&&a<32&&b>14&&b<26||a>91.5&&a<110.6&&b<-20&&b>-75||a>160&&a<173&&b>18&&b<26.4||a>209&&a<219.4&&b>7&&b<14||a>26&&a<91&&b<-22&&b>-27.5||a>12.6&&a<42.4&&b>18.4&&b<36.6;
 const keep=t=>!busy(...ab(t[0],t[1])),wall=(a,b,l,w,t=0)=>{const p=at(a,b);return{x:p[0],z:p[1],ry:t?TURN+Math.PI/2:TURN,hl:l/2,hw:w/2}},stand=([a,b],r)=>[...at(a,b),r];
 const lost=(f,a,b)=>is(ab(f[0],f[1]),a,b);
 return{...W,buildings,trees:W.trees.filter(keep).concat(trees.map(([a,b,t,k])=>[...at(a,b),t,k])),shrubs:(W.shrubs||[]).filter(keep),
  lamps:W.lamps.filter(l=>!lost(l,208,-6.7)).concat(lamps.map(([a,b,f])=>[...at(a,b),f,1])),
  /* the pavilion and the shop of the filling station have fronts of their own below */shops:W.shops.filter(s=>!is(ab(s[0],s[1]),234.5,-12.4,1.5)&&!is(ab(s[0],s[1]),244.4,28.7,1.5)),
  /* the stop at Kairbekov, south side, OpenStreetMap node of 2025 */busStops:[...W.busStops,[...at(208.8,-7.65),...U]],
  fences:W.fences.filter(f=>!lost(f,140.9,-5.5)&&!lost(f,140.3,8.9)),
  walls:[...(W.walls||[]),/* the raster of the wheels does not know the new houses */...NEW.map(([P])=>wall((P[0][0]+P[1][0])/2,(P[0][1]+P[2][1])/2,P[1][0]-P[0][0],Math.abs(P[2][1]-P[0][1]))),...PIPES.map(([a,b,l,t])=>wall(a,b,l,.12,t)),wall((TIN[0]+TIN[1])/2,TIN[2],TIN[1]-TIN[0],.2),wall((WALL[0]+WALL[1])/2,WALL[2],WALL[1]-WALL[0],.34),...PUMPS.map(v=>wall(FUEL[0],FUEL[1]+v,3.6,1.2,1)),wall(...TOTEM,1.7,.6),...POSTERS.map(p=>wall(...p,.3,1.4))],
  streetPosts:[...(W.streetPosts||[]),...PORTAL.map(p=>stand(p,.24)),...BOARDS.flatMap(([a,b])=>[-1,1].map(s=>stand([a,b+s*.41],.1))),...SIGNS.map(p=>stand(p,.09)),...[-1.3,1.3].map(d=>stand([HOARD[0],HOARD[1]+d],.16)),...POSTS.map(([u,v])=>stand([FUEL[0]+v,FUEL[1]+u],.3)),
   ...[-1.6,1.6].map(d=>stand([PORCH[0]+d,PORCH[1]-2.7],.12)),...TERR.flatMap(([a,b])=>[[-1.6,-5.4],[1.6,-5.4],[-1.6,5.4],[1.6,5.4]].map(([u,v])=>stand([a+u,b+v],.14)))],
  extra:[...(W.extra||[]),chunk=>{for(const[x,z,here]of[[540,330,x=>x<660],[690,316,x=>x>=660]])draw(centreKit(chunk,x,z,here))}]};
}

function draw(kit){
 const q0=streetObjects(kit,at,U),place=(a,b,yaw)=>q0(a,b,yaw),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 school(kit,place,wall);block(kit,place,wall);pavilion(kit,place,wall);north(kit,place,wall);station(kit,place,wall);street(kit,place);
}

/** the door of the school between its new blocks, the yellow gas pipe over the drive, the coloured sports ground */
function school(kit,place,wall){
 const{S}=kit;
 {const W=wall([78.6,-28.5],[38,-28.5]);if(W){const m=W.L/2;W.B(S.trim,m,1.75,.13,3.6,3.4,.26,WHITE);W.B(S.met,m,1.5,.27,2.7,2.7,.06,[.2,.21,.21]);for(const g of[-.66,.66])W.B(S.gl,m+g,1.65,.31,1.1,2.1,.06,GLASS);W.B(S.trim,m,3.55,.95,4.4,.22,1.9,WHITE);W.B(S.trim,m,.12,.95,4.4,.24,1.9,GREY);wallText(kit,W,'МЕКТЕП',m,4.02,.42,C('#35526e'),{offset:.16});
  for(const g of[-2,2])W.B(S.met,m+g,1.85,1.75,.1,3.3,.1,[.3,.31,.31])}}
 for(const[a0,a1]of[[37.2,27.4],[89.3,78.8]]){const W=wall([a0,-23],[a1,-23]);if(W)W.B(S.met,W.L/2,13.62,.1,W.L+.3,.12,.5,[.3,.32,.33])}
 // red track, green field with white lines
 const q=place(101,-47);if(q){const RED=C('#8a4a3c'),GREEN=C('#2f6a50'),up=[0,0,1],sheet=(u0,u1,v0,v1,y,c)=>{for(let v=v0;v<v1-.1;v+=9){const e=Math.min(v1,v+9);q.Q(S.met,[[u0,v,y],[u1,v,y],[u1,e,y],[u0,e,y]],up,c.map(k=>k*(.9+.16*h(v,u0))))}};
  sheet(-8.4,8.4,-23,27,.03,RED);q.Q(S.met,[[-8.4,-23,.03],[-4.6,-26.2,.03],[4.6,-26.2,.03],[8.4,-23,.03]],up,RED);sheet(-6.6,6.6,-22.4,-3.5,.07,GREEN);sheet(-6.6,6.6,-2.9,26,.07,C('#7d4a40'));
  for(const u of[-6.5,6.5])q.Q(S.met,[[u-.05,-22.4,.1],[u+.05,-22.4,.1],[u+.05,26,.1],[u-.05,26,.1]],up,WHITE);for(const v of[-22.3,-13,-3.6,11,25.9])q.Q(S.met,[[-6.5,v-.05,.1],[6.5,v-.05,.1],[6.5,v+.05,.1],[-6.5,v+.05,.1]],up,WHITE);
  for(const v of[-22,-3.9]){for(const u of[-1.5,1.5])q.rod(S.met,[u,v,0],[u,v,2],.05,WHITE);q.rod(S.met,[-1.5,v,2],[1.5,v,2],.05,WHITE)}}
 {const Y=[.62,.4,.05];for(const a of[16.4,21.6]){const p=place(a,-16.4);if(p)p.rod(S.met,[0,0,-.1],[0,0,3.6],.06,Y)}const p=place(16.4,-16.4);if(p)p.rod(S.met,[0,0,3.6],[5.2,0,3.6],.06,Y)}
}

/** Tole Bi 4: three stairs behind upright dark glass, two bands of loggias between them on every floor, a round corner at Kairbekov, shops below */
function block(kit,place,wall){
 const{S}=kit,W=wall([204.2,-21.1],[145.3,-20.6]);
 const pale=C('#a9a192'),stair=[7.2,27.2,47.2],lv=9,fh=28.4/9,top=29.4;
 if(W){for(const u of stair){W.B(S.met,u,16.4,.14,2.5,25.4,.28,[.035,.038,.045]);for(let l=1;l<9;l++){W.B(S.met,u,.7+l*fh,.3,2.5,.16,.06,[.12,.125,.13]);W.B(S.gl,u-.55,2+l*fh,.3,.95,1.9,.05,[.05,.06,.075])}for(const g of[-1,1])W.B(S.trim,u+g*1.55,16.6,.26,.6,25.8,.52,pale);W.B(S.trim,u,30.2,-1.1,3.8,1.9,2.6,pale)}
  for(const[a,b]of[[8.9,25.5],[28.9,45.5],[48.9,58.7]]){const n=b-a>12?2:1;for(let i=n>1?1:0;i<n;i++)W.B(S.trim,n>1?(a+b)/2:b-.5,16.4,.14,n>1?1.3:.9,25.4,.28,pale);for(let l=1;l<lv;l++)for(let k=0;k<3;k++){const u=a+1.4+(b-a-2.6)*h(l*7+k,a);if(h(u,l)<.6)W.B(S.met,u,.95+l*fh,.34,.8,.55,.3,[.58,.58,.55])}}
  // the round corner: parapet, ribbon of white windows and slab of every floor
  const K=tools(kit),LINE=[[0,0],[.2,.6],[.75,1.04],[1.5,1.2],[4.6,1.2],[4.6,0]],f0=.7+fh-.2,f1=.7+lv*fh-.15,p=(k,y)=>W.at(LINE[k][0],y,LINE[k][1]);
  for(let k=0;k+1<LINE.length;k++){const du=LINE[k+1][0]-LINE[k][0],dv=LINE[k+1][1]-LINE[k][1],s=Math.hypot(du,dv),N=[(W.nz*-dv+W.nx*du)/s,0,(W.nx*dv+W.nz*du)/s],Q=(m,y0,y1,c)=>K.quad(m,p(k,y0),p(k+1,y0),p(k+1,y1),p(k,y1),N,c),side=k===LINE.length-2;
   if(side){Q(S.trim,f0,f1,pale);continue}
   for(let l=1;l<lv;l++){const y=.7+l*fh;Q(S.trim,y-.2,y+.95,pale.map(v=>v*1.08));Q(S.gl,y+.95,y+2.45,GLASS.map(v=>v*(.8+.6*h(l,k))));Q(S.trim,y+2.45,y+fh-.2,pale)}
   for(const[y,n]of[[f0,-1],[f1,1]])K.quad(S.trim,p(k,y),p(k+1,y),W.at(LINE[k+1][0],y,0),W.at(LINE[k][0],y,0),[0,n,0],n<0?pale.map(v=>v*.5):pale)}
  for(let l=1;l<lv;l++)for(const u of[1.5,2.5,3.5,4.55])W.B(S.trim,u,.7+l*fh+1.7,1.21,.07,1.5,.05,WHITE);
  // the shops: grey slabs, glass, boards. No firm has its name here
  W.B(S.trim,W.L/2,1.85,.12,W.L+.1,3.6,.24,C('#8b877f'));W.B(S.trim,W.L/2,.3,.15,W.L+.2,.65,.3,C('#5f5c57'));W.B(S.trim,W.L/2,3.78,.35,W.L+.2,.2,.7,C('#77736b'));
  const RED=[.36,.03,.035],TEAL=[.02,.2,.22],SHOPS=[[4,4.2,C('#c9c5ba'),'',0],[12,5.2,C('#d8d5cc'),'АПТЕКА',C('#1d7a44')],[19.6,4.6,DARK,'КОФЕ',C('#e0a24a')],[27.2,3,C('#5f5c57'),'',0],[34.4,5.4,C('#cfcac0'),'СТОМАТОЛОГИЯ',C('#2f6f9f')],[41.2,4.2,C('#4d4a47'),'АТЕЛЬЕ',WHITE],[47.6,3,TEAL,'ОПТИКА',WHITE],[54,7.4,RED,'САҚТАНДЫРУ',WHITE]];
  for(const[u,w,c,t,k]of SHOPS){const d=t?1:0;showcase(kit,W,u-(d?.7:0),w-(d?1.6:.4),{bottom:.75,top:2.75,depth:.32});for(let i=0;i<=3;i++)W.B(S.met,u-(d?.7:0)+(w-(d?1.6:.4))*(i/3-.5),1.75,.35,.07,2.05,.06,WHITE);
   if(d){W.B(S.met,u+w/2-.65,1.45,.29,1.05,2.3,.14,[.11,.11,.115]);W.B(S.gl,u+w/2-.65,1.6,.38,.75,1.8,.05,GLASS);W.B(S.trim,u+w/2-.65,.12,.8,1.7,.24,1.6,C('#8d8a83'));W.B(S.met,u,3.22,.3,w,.72,.24,c);wallText(kit,W,t,u,3.22,Math.min(.4,w*1.1/t.length),k,{offset:.43})}}
  W.B(S.trim,57.95,1.9,.2,.4,3.2,.2,RED)}
}

/** the cafe in the low pavilion: a dark board with white letters and a string of lamps over blue-grey frames, a fence of dark boards with a blue door at its west end; the ochre side wall under a brown edge at Kairbekov */
function pavilion(kit,place,wall){
 const{S}=kit,BROWN=C('#33241e'),FR=C('#79a9b8'),bulb=[1,.84,.5],W=wall([250.1,-12.6],[215,-12.2]);
 if(W){W.B(S.met,12.4,3.75,.3,25,1.05,.5,BROWN);W.B(S.met,30,3.95,.2,10.2,.6,.4,BROWN);wallText(kit,W,'ХИНКАЛИ',9.4,3.78,.6,WHITE,{offset:.57});
  for(let k=0;k<34;k++){const p=W.at(.5+k*.73,3.14-.07*(k&1),.6);kit.box(S.trim,p[0],p[1],p[2],1,0,.09,.11,.09,bulb,true)}
  W.B(S.trim,12.4,.45,.12,24.8,.9,.24,FR);showcase(kit,W,13.4,21.4,{bottom:.9,top:3.15,depth:.16});for(let i=0;i<=8;i++)W.B(S.trim,2.7+i*2.675,2,.2,.16,2.4,.16,FR);W.B(S.trim,13.4,2.55,.2,21.4,.08,.1,FR);W.B(S.trim,1.3,1.95,.12,2.5,2.4,.24,C('#cdc8b8'));
  W.B(S.met,16.07,1.45,.24,1.5,2.5,.12,FR.map(v=>v*.6));W.B(S.gl,16.07,1.65,.32,1.1,1.8,.05,GLASS);W.B(S.trim,16.07,.1,.7,2.2,.2,1.4,GREY);
  for(let i=0;i<20;i++)W.B(S.trim,25.3+i*.47,1.85,.09+.02*(i&1),.44,3.3,.1,C('#4a3428').map(v=>v*(.75+.5*h(i,4))));W.B(S.trim,28.4,1.6,.2,1.3,2.5,.1,C('#2f86a8'));W.B(S.trim,28.4,.1,.6,1.8,.2,1.1,GREY)}
 {const F=wall([250,-18.7],[250.1,-12.6]);if(F){F.B(S.met,F.L/2,3.75,.2,F.L+.5,1.05,.4,BROWN);F.B(S.trim,F.L/2,1.9,.05,F.L-.2,2.6,.1,C('#cdc8b8'))}}
 {const F=wall([249.6,-35.9],[249.8,-20.2]);if(F){F.B(S.met,F.L/2,4.1,.2,F.L+.2,.9,.4,BROWN);F.B(S.trim,F.L/2,.3,.06,F.L,.7,.12,C('#6a6258'));for(let i=0;i<4;i++)F.B(S.trim,1.6+i*4.1,2.1,.08,.4,3.3,.16,C('#8c6a3e'))}}
}

/** the cafe of number 19 with its red awning over the walk and two summer terraces, the door of 17 and of 15, the wall and the tin fence */
function north(kit,place,wall){
 const{S}=kit,WINE=C('#8c2f28'),WOOD=C('#6b4a35');
 {const W=wall([25.2,26.4],[36.9,26.4]);if(W){const u=4.2;W.B(S.trim,u,1.75,.1,2.9,3.4,.2,WHITE);W.B(S.met,u,1.5,.22,2.1,2.8,.08,[.12,.07,.045]);for(const g of[-.5,.5])W.B(S.gl,u+g,1.7,.28,.8,2,.05,GLASS);W.B(S.trim,u,.12,.9,3.6,.24,1.8,GREY);W.B(S.trim,u,3.5,1,4.4,.24,2,WHITE);wallText(kit,W,'РЕСТОРАН',W.L/2,4.32,.5,C('#5a3a28'),{offset:.16})}}
 {const q=place(...PORCH);if(q){for(const s of[-1,1])q.Q(S.met,[[0,-3,3.15],[0,3,3.15],[s*1.75,3,2.6],[s*1.75,-3,2.6]],[s*.3,0,.95],WINE);for(const s of[-1,1])q.Q(S.met,[[0,-3,3.13],[0,3,3.13],[s*1.75,3,2.58],[s*1.75,-3,2.58]],[-s*.3,0,-.95],WINE.map(v=>v*.5));for(const s of[-1.6,1.6])for(const v of[-2.7,2.7])q.rod(S.met,[s,v,-.1],[s,v,2.65],.045,[.12,.12,.12]);q.B(S.met,0,3.02,2.6,3.5,.28,.05,WINE,true);q.Q(S.met,[[-.9,-3,.03],[.9,-3,.03],[.9,3,.03],[-.9,3,.03]],[0,0,1],WINE.map(v=>v*.8))}}
 for(const[a,b]of TERR){const q=place(a,b);if(!q)continue;q.B(S.trim,0,0,.05,3.7,.18,11.4,WOOD,false);q.B(S.met,0,0,2.75,3.9,.14,11.8,C('#6d4c3b'),true);for(const u of[-1.6,1.6])for(const v of[-5.4,-1.8,1.8,5.4])q.B(S.trim,u,v,1.4,.14,2.7,.14,WOOD,false);for(const u of[-1.6,1.6])q.B(S.trim,u,0,.75,.08,.6,10.8,WOOD.map(v=>v*1.2),true);
  for(const v of[-3.6,0,3.6]){q.B(S.trim,0,v,.86,1,.06,.8,C('#8a6238'),true);q.B(S.trim,0,v,.45,.12,.75,.12,DARK,false);for(const e of[-.8,.8])q.B(S.trim,0,v+e,.5,1,.08,.4,C('#8a6238'),true)}}
 {const W=wall([39.9,30.6],[73.2,29.5]);if(W){const u=17;W.B(S.trim,u,1.45,.1,1.7,2.7,.2,WHITE);W.B(S.met,u,1.35,.22,1.2,2.3,.06,[.16,.09,.05]);W.B(S.met,u,2.95,.7,2.2,.1,1.4,C('#6d4636'));W.B(S.trim,u,.12,.7,2,.24,1.3,GREY);W.B(S.trim,W.L/2,.32,.07,W.L,.75,.14,C('#7f786a'))}}
 {const W=wall([113.1,18],[113.3,32.4]);if(W){const u=W.L-1.6;W.B(S.trim,u,1.4,.12,1.5,2.5,.12,BLUE);W.B(S.met,u,1.3,.2,1.05,2.15,.06,[.13,.08,.05]);W.B(S.trim,u,.12,.6,1.7,.24,1.1,GREY)}}
 // Tole Bi 13: a white edge round the dark roof; its annexe in blue sheets
 for(const[p,q]of[[[142.1,20.8],[160.3,20.4]],[[142.4,34],[142.1,20.8]]]){const W=wall(p,q);if(W){W.B(S.trim,W.L/2,4.85,.05,W.L+.2,.5,.3,C('#c9c8c2'));W.B(S.trim,W.L/2,.3,.06,W.L+.1,.7,.12,C('#77736a'))}}
 {const W=wall([160.7,18.8],[172.2,18.8]);if(W){const T=C('#4f9aa3');for(let u=.3,i=0;u<W.L-.1;u+=.42,i++)W.B(S.trim,u,1.65,.03,.2,3.2,.06,T.map(v=>v*(.85+.35*h(i,8))));W.B(S.met,W.L/2,3.36,.2,W.L+.3,.12,.7,C('#6d5a4a'));W.B(S.met,8.6,1.2,.08,2.6,2.3,.06,T.map(v=>v*.6))}}
 lowWall(place,WALL[0],WALL[1],WALL[2],{h:1.9,step:2.3,color:C('#94897b')});tinFence(place,TIN[0],TIN[1],TIN[2]);
}

/** the filling station at Kairbekov: a long blue canopy with a yellow line, a pale blue shop, the tall blue board at the way in */
function station(kit,place,wall){
 const{S}=kit,B0=C('#1f5fa8'),Y=C('#e5b01c');
 const q=place(...FUEL,90);if(q){fuelCanopy(q,{l:21.6,w:10.3,h:4.7,deep:.95,edge:B0,line:Y,posts:POSTS.map(([u,v])=>[-u,v])});q.B(S.met,0,0,5.7,21,.05,9.7,C('#a9aaa6'));
  for(const u of PUMPS){q.B(S.trim,u,0,.06,3.6,.3,1.2,[.33,.32,.3]);for(const e of[-.9,.9]){q.B(S.met,u+e,0,1.1,.9,1.8,.5,[.62,.63,.62]);q.B(S.met,u+e,0,1.55,.7,.4,.54,[.04,.05,.06]);q.B(S.met,u+e,0,1.92,.94,.2,.56,B0)}}}
 {const W=wall([217.6,29.2],[226.8,28.9]);if(W){W.B(S.met,W.L/2,4.25,.12,W.L+.3,.9,.24,B0);W.B(S.met,W.L/2,3.78,.14,W.L+.3,.12,.26,Y);showcase(kit,W,3,3.6,{bottom:.7,top:2.8,depth:.16});W.B(S.met,6.6,1.4,.1,1.3,2.4,.14,[.12,.13,.14]);W.B(S.gl,6.6,1.55,.2,.95,1.9,.05,GLASS);W.B(S.trim,6.6,.1,.6,1.9,.2,1.2,GREY);for(let k=1;k<4;k++)W.B(S.trim,W.L/2,.6+k*.8,.01,W.L,.03,.03,C('#8fa3ad'))}}
 {const p=place(...TOTEM);if(p){p.B(S.trim,0,0,.15,1.9,.5,.8,[.36,.35,.33]);p.B(S.met,0,0,3.5,1.6,6.6,.42,B0);for(let k=0;k<5;k++){p.B(S.met,0,0,1.5+k*.72,1.36,.52,.46,k%2?C('#173f73'):[.05,.055,.065],true)}p.B(S.met,0,0,5.6,1.62,.12,.46,Y,true);p.B(S.met,0,0,6.2,.9,.7,.46,Y,true)}}
}

/** the light box over the lanes, boards, signs, pipes, posters, the hoarding, yellow bars of the two crossings before the school */
function street(kit,place){
 const{S}=kit;cameraPortal(kit,at(...PORTAL[0]),at(...PORTAL[1]),{h:6.9});childrenBanner(place(159.2,.1));
 for(const[a,b,g,limit]of BOARDS)childrenBoard(place(a,b),{g,limit});for(const[a,b,g]of SIGNS)roadSign(place(a,b),{g,h:2.7,w:.8});
 PIPES.forEach(([a,b,l,t])=>pipeRail(place(a,b,t),l));POSTERS.forEach((p,i)=>lightPoster(place(...p),i?{color:C('#6a3f98')}:{color:C('#2e6fa3'),word:'ТЕАТР'}));
 for(const g of[1,-1]){const q=place(...HOARD);if(!q)break;const W=centreWall(kit,at(HOARD[0]+g*.12,HOARD[1]-g*2),at(HOARD[0]+g*.12,HOARD[1]+g*2));if(g>0){for(const v of[-1.3,1.3])q.B(S.met,0,v,2.2,.16,4.6,.16,DARK,false);q.B(S.met,0,0,3.55,.2,2.7,4.2,DARK,true)}
  if(W){const m=W.L/2;W.B(S.met,m,3.68,.01,3.9,2.4,.03,C('#8fa0a8'));W.B(S.met,m,3.02,.03,3.9,1.05,.03,C('#55707c'));W.B(S.met,m,2.68,.045,3.9,.36,.03,C('#d8d2c2'));wallText(kit,W,'ЖАРНАМА',m,4.1,.42,WHITE,{offset:.05})}}
 // every second bar of these crossings is yellow; the white ones are those of the map
 for(const[a,b]of[[113.2,1.3],[142,1]]){const q=place(a,b);if(!q)continue;for(let k=0;k<12;k++){const v=-5.7+k*1.0,c=C('#c99a22').map(e=>e*(.75+.3*h(k,a)));q.Q(S.met,[[-2,v-.24,-.108],[2,v-.24,-.108],[2,v+.24,-.108],[-2,v+.24,-.108]],[0,0,1],c)}}
}
