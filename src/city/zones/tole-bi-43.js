// Zone centre, Tole Bi, segment 43 of 48: Dostyk to Kaldayakov (x 173 to 445), both sides. Outlines, addresses and storeys: OpenStreetMap, December 2026. Everything here belongs to the hand-made centre (centreFix, src/city/centre.js).
// Looks: KartaView drives 6350153 and 6350185 (November 2022, east and from Zenkov street), 6543113 (January 2023, west), 6193321 and 6198057 (October 2022), only looked at; the satellite picture of 20 March 2026 (Esri, 0.31 m a pixel).
// The Philharmonic (Tole Bi 21, 1933-1936): pictures of vlast.kz (2019) and iapn.kz, heights measured by its door. Tole Bi 25: its east gable after the repair of December 2026 (365info.kz) is plain, so it is plain here.
// Tole Bi 23A was being finished in 2026: the picture of its owner and the roof on the satellite picture. Left out on purpose: the figure of the singer before the fountain and the bust at the west lawn (works of living sculptors), names of firms.
// Not seen on any picture: the yards, the back walls, the lower floors of Tole Bi 20 and of the tower at Dostyk 30 behind the trees.
import {stalin,nine,centreWall,centreKit,streetObjects,sign,showcase,awning,wallText,signalArm,stoneRail,canopy,raisedBoom} from './street-kit.js';
import {S as SHELL,SHOP} from './kit.js';
import {C} from './republic-parts.js';
import {laySquare,layPath} from '../../square/streets.js';

const L0=Math.hypot(272,25),U=[272/L0,-25/L0],r2=v=>Math.round(v*100)/100;
/** a = metres from Dostyk to the east, b = metres north of the middle; the carriageway lies between -3.5 and 10 */
export const at=(a,b)=>[r2(173+a*U[0]+b*U[1]),r2(363+a*U[1]-b*U[0])];
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]),TURN=Math.atan2(-U[1],U[0]);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const near=(e,a,b,d=2.5)=>{const p=at(a,b);return Math.hypot(e.mid[0]-p[0],e.mid[1]-p[1])<d};

const STONE='#a89c86',IRON=C('#43474b');
/** grey metal between the windows of 23A: the walls of the game are never so dark. The narrow end has four wide windows on a floor, the long sides have narrow ones */
const iron=(e,B,T)=>{const n=Math.max(1,Math.floor((e.L-.9)/3.9)),bw=(e.L-.9)/n,fh=3.6,m=e.L/2,top=19;if(e.L<3)return;
 B(T,m,.4,.13,e.L+.26,1.3,.26,IRON);for(let l=0;l<5;l++)B(T,m,l<4?.7+(l+1)*fh-.15:top-.2,.12,e.L+.24,l<4?1:1.1,.24,IRON.map(v=>v*(.92+.1*(l&1))));
 for(let i=0;i<=n;i++)B(T,Math.max(.3,Math.min(e.L-.3,.45+i*bw)),top/2,.14,i&&i<n?.78:.95,top,.28,IRON);if(e.L>25)for(let i=0;i<n;i++)B(T,.45+(i+.5)*bw,top/2,.13,1.3,top,.26,IRON)};
const looks=new Map([
 // north: the white Stalin house with its blue roof, the dark office block behind the parking, the grey-brown block of three storeys
 [48296,stalin({lv:3,h:12.2,wall:'#e2ddd1',roof:'#2f55a8',sd:.5,blind:e=>near(e,70.6,34.4)})],
 [48318,SHOP(5,'#85878a',{h:19,shape:0,roof:'#a5a29a',sd:.4,windowTrim:iron})],
 [48297,stalin({lv:3,h:11.6,wall:'#9a9082',roof:'#8f9a94',shape:0,k:0,sd:.5,balconies:false})],
 // south: the panel tower, the terracotta house under its brown roof, the long house of shell stone with its lower corner on Kaldayakov
 [48298,nine({lv:12,h:37,wall:'#b3ab9c',roof:'#8b8d8c',shape:0})],
 [48299,stalin({lv:3,h:11.2,wall:'#c48a5e',roof:'#6b463d',sd:.4})],
 [48306,SHELL(5,'#b8a68e',{h:17.6,shape:0,roof:'#7b7a76'})],
 [48307,SHELL(5,'#b8a68e',{h:17.6,shape:0,roof:'#8b8a86'})],
 [48308,SHELL(6,'#b5a48f',{h:20.4,shape:0,roof:'#8b8a86'})],
 [30621,SHOP(1,'#dddcd6',{h:4,shape:0,roof:'#a3a4a0'})]
]);
/** the Philharmonic: the map draws one outline. West wing of two storeys, front block, hall. Blind walls of stone slabs: the windows are drawn below */
const MASON=(lv,height,o)=>({lv,h:height,k:10,sd:.7,wall:STONE,roof:'#7a776f',shape:0,balconies:false,...o});
const WING=[[147.4,81.2],[165.7,80.5],[165.5,75.3],[187.7,74.8],[187.5,66.1],[203.9,65.7],[203.9,50.2],[200.6,50.3],[200.6,52.9],[182.7,53.3],[182.6,49.2],[166.3,49.6],[166.4,52.7],[146.7,52.9],[147,68.8]],
 FRONT=[[203.9,48.1],[203.9,65.7],[245.8,65.7],[245.8,48.1]],
 HALL=[[202.4,65.7],[202.9,88.2],[200.4,88.3],[200.5,92.6],[196,92.8],[196.3,103.4],[203.3,103.2],[203.9,126.4],[247,125.3],[246.5,104.4],[251,104.3],[250.8,95.4],[254.8,95.4],[254.1,66.8],[251.1,66.9],[250.7,52.3],[245.8,52.4],[245.8,65.7]];
const FL=[[147.4,68.8,3],[156.5,52.8,3],[174.4,49.4,3],[191.6,53.1,3],[202.2,50.2,2]],PARTS=[
 [WING,MASON(2,9,{roof:'#80503a',shape:0,blind:e=>FL.some(p=>near(e,...p))})],
 [FRONT,MASON(2,12.2,{blind:()=>true})],
 [HALL,MASON(3,11.2)]];
const dress=(b,l)=>({...b,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}});
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;

// ---- the square before the Philharmonic: paved from the pavement to the walls, where the map still has a drive and lawns
const SQUARE=[{k:'pave',P:box4(168.3,252.9,14.6,53.4)},{k:'pave',P:box4(165.6,168.4,47.6,52.8)},
 {k:'soft',P:R([[169.3,36.7],[169.2,41],[170.7,44.2],[173.4,46.2],[176.4,46.8],[179.4,46.2],[182,44.2],[183.4,41],[183.3,36.7]])},{k:'soft',P:box4(168.9,172.5,15.3,29.4)},{k:'soft',P:box4(178.3,182.6,15.3,29.4)},
 {k:'soft',P:R([[191.2,32.2],[188.2,35],[187.2,39],[188.4,43],[191.4,45.3],[196.2,45.3],[199.3,43],[200.6,39],[199.6,35],[196.6,32.2]])},{k:'soft',P:box4(186.7,211,15.3,29.5)},
 {k:'soft',P:box4(240.4,249.7,23.2,34.6)},{k:'soft',P:box4(238.8,249.7,15.3,20)},{k:'soft',P:box4(187,197.8,47.8,49.6)},
 /* pits of three old trees */...[[196.6,30.6],[201.6,33.3],[207.7,35.9]].map(([a,b])=>({k:'soft',P:box4(a-.9,a+.9,b-.9,b+.9)}))];
/** the end of the drive that stays: the road lies west of this line */
const KERBS=[R([[165.6,50.9],[165.6,47.6],[168.3,47.6],[168.3,40.2]]).flat()];
/** to the door of 23, to the bar on the corner of Zenkov street */
const paths=[box4(134.2,139.4,24.3,26.1),box4(155,157,-39,-20.4)];

// ---- what stands on the street
const FOUNT=[225.3,29.2],LED=[186.6,-6.6],POSTER=[146.2,-6.5],BLUE=[79.2,-6.2],DECK=[150.4,163.2,-20.2,-12.2],KIOSK=[124.4,25.2],ARM=[17.6,11.5],BOOM=[161.5,15.7];
/** the strings of lights of the terrace hang between these poles */
const POLES=[[148.2,-11.4],[156.4,-11.2],[165.6,-11.6],[173.4,-13.4],[165.4,-22.6],[149.4,-22.4]];
/** low wall of rough stone with a railing before the raised yard of number 12; the grey wall before the white pavilion */
const RAILS=[[188.4,204.8],[209.6,229.6]],RB=-27.8,GREY=[[232.4,-28.2],[247.8,-28.2]];
const PLAY=[229.2,-15.9];
/** lamps that the map leaves out, by the pictures of both drives: one every 32 to 38 metres, not a row by the ruler */
const lamps=[[29.6,11.05,4.8],[108.2,10.9,4.8],[134.6,10.8,4.8],[191,10.15,4.8],[56.8,-3.02,1.65],[144.4,-4.3,1.65],[229.9,-4.5,1.65],[250.9,-4.55,1.65]];
/** [x along, across, height, kind]: thujas round the west lawn, two blue spruces at the fountain; pines of the north row */
const trees=[[171,42.6,3.4],[172.4,45.2,4.1],[179,45.4,3.7],[181.4,43.1,4.4],[169.9,40,3.1],[182.3,39.9,3.6],[242.9,32.9,9.4],[246.4,28.7,7.8]];
const PINES=[[209.1,9.7],[215.1,9.8],[194.8,16.4]];
/** trees of the map that stood where the terrace is: moved to its edge */
const MOVED=[[152.2,-16.9,150.2,-24.6],[155.7,-17.6,153.6,-26.4],[160.6,-18.8,164.4,-20.6]];
/** benches: along, across, where they look (0 north, clockwise) */
const benches=[[221.4,20.3,0],[229.2,20.1,0],[237.7,25.6,270],[237.8,32,270],[213.2,30.4,90],[213.1,24.6,90],[175.4,31.2,180]];

export function centreFix(W0){
 let W=laySquare(W0,SQUARE,KERBS);for(const p of paths)W=layPath(W,p);
 const ab=(x,z)=>[(x-173)*U[0]+(z-363)*U[1],(x-173)*U[1]-(z-363)*U[0]],is=(p,q,d=.6)=>Math.hypot(p[0]-q[0],p[1]-q[1])<d;
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);return l?dress(b,l):b}),pi=buildings.findIndex(b=>b.id===48311);
 if(pi>=0){const b=buildings[pi],s=Math.sign(area(b.P.reduce((o,v,i)=>(i&1?o.at(-1).push(v):o.push([v]),o),[])));
  PARTS.forEach(([P,l],i)=>{let r=R(P);const A=area(r);if(Math.sign(A)!==s)r=r.reverse();const n=dress({...b,P:r.flat(),H:[],a:Math.abs(A)},l);if(i)buildings.push({...n,id:-43000-i});else buildings[pi]=n})}
 const inTerrace=(a,b)=>a>149&&a<164.4&&b>-21.4&&b<-11,square=(a,b)=>a>212&&a<238&&b>16&&b<48||a>172.6&&a<178.2&&b>16&&b<36||a>251&&a<252.9&&b>34&&b<39||a>204.9&&a<206&&b>29.6&&b<31;
 const T=W.trees.map(t=>{const p=ab(t[0],t[1]);if(p[0]<140||p[0]>255)return t;if(PINES.some(q=>is(p,q)))return[t[0],t[1],Math.min(t[2],16),2];const m=MOVED.find(q=>is(p,q));return m?[...at(m[2],m[3]),...t.slice(2)]:t}).filter(t=>{const p=ab(t[0],t[1]);return!inTerrace(...p)&&!square(...p)});
 const shrubs=(W.shrubs||[]).filter(s=>{const p=ab(s[0],s[1]);return!inTerrace(...p)&&!square(...p)});
 const wall=(a,b,l,w)=>{const p=at(a,b);return{x:p[0],z:p[1],ry:TURN,hl:l/2,hw:w/2}},mid=(s,e)=>(s+e)/2;
 const walls=[...RAILS.map(([a0,a1])=>wall(mid(a0,a1),RB,a1-a0,.5)),wall(mid(GREY[0][0],GREY[1][0]),GREY[0][1],GREY[1][0]-GREY[0][0],.4),wall(...FOUNT,11.2,4.6),wall(...FOUNT,4.6,11.4),wall(...FOUNT,8.2,8.2),wall(...LED,.6,1.5),wall(...POSTER,.4,1.4),wall(...KIOSK,3.2,1.8),
  wall(mid(DECK[0],DECK[1]),DECK[3],DECK[1]-DECK[0],.2),wall(DECK[0],mid(DECK[2],DECK[3]),.2,DECK[3]-DECK[2]),wall(PLAY[0],PLAY[1],4.6,1.5)];
 const posts=[[...at(...ARM),.24],[...at(...BLUE),.3],[...at(...BOOM),.25],...POLES.map(p=>[...at(...p),.12])];
 return{...W,buildings,trees:T.concat(trees.map(([a,b,t])=>[...at(a,b),t,3])),shrubs,lamps:W.lamps.concat(lamps.map(([a,b,f])=>[...at(a,b),f,1])),
  /* the shop of 23 has its own black front below */shops:W.shops.filter(s=>!is(ab(s[0],s[1]),[136.4,26.1],1.5)),
  benches:[...(W.benches||[]),...benches.map(([a,b,d])=>[...at(a,b),TURN-d*Math.PI/180])],walls:[...(W.walls||[]),...walls],streetPosts:[...(W.streetPosts||[]),...posts],
  extra:[...(W.extra||[]),chunk=>{for(const[x,z,here]of[[300,350,x=>x<330],[380,345,x=>x>=330]])draw(centreKit(chunk,x,z,here))}]};
}

const ST=C('#aea18a'),PALE=C('#b9ad96'),SHADE=C('#7f7564'),WHITE=C('#dcd8cc'),GLASS=[.055,.07,.085],FRAME=[.27,.24,.2],BLACK=[.032,.032,.036],GRANITE=C('#b08b78'),BASIN=C('#3d93a0'),WOOD=C('#b8822f'),DARK=[.05,.052,.056];
/** a deep window in a stone wall: dark frame, a cross of bars, a sill */
const pane=({S},W,u,y,w,hh,bars=2)=>{W.B(S.trim,u,y,.04,w+.24,hh+.24,.08,SHADE);W.B(S.gl,u,y,.05,w,hh,.1,GLASS);for(let i=1;i<=bars;i++)W.B(S.met,u-w/2+w*i/(bars+1),y,.12,.06,hh,.05,FRAME);W.B(S.met,u,y+hh*.18,.12,w,.06,.05,FRAME);W.B(S.trim,u,y-hh/2-.14,.11,w+.36,.12,.22,PALE)};

function draw(kit){
 const{S,here}=kit,q0=streetObjects(kit,(a,b)=>at(a,b),U),place=(a,b,yaw)=>q0(a,b,yaw),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 philharmonic(kit,place,wall);
 // ---- Tole Bi 25: attics over the corner of Dostyk, a black board over the shops, joints and a ledge on the blind gable, the red upright sign at its corner
 for(const[p,q,a,l]of[[[21.7,28.3],[70.5,27.5],6.4,12.8],[[22.2,56.9],[21.7,28.3],22.4,12.4]]){const W=wall(p,q);if(!W)continue;W.B(S.trim,a,13,-.1,l,1.7,.6,WHITE);W.B(S.met,a,13.95,.05,l+.7,.16,1.3,DARK)}
 {const W=wall([21.7,28.3],[70.5,27.5]);if(W){sign(kit,W,30.8,8,3.72,{color:BLACK,height:.72});wallText(kit,W,'РЕСТОРАН',30.8,3.72,.42,WHITE,{offset:.3});
  W.B(S.met,47,1.45,.12,1.5,2.4,.1,[.1,.1,.105]);W.B(S.gl,47,1.6,.16,1.1,1.8,.08,GLASS);W.B(S.trim,47,.1,.55,2.2,.22,1.1,[.2,.19,.18]);
  W.B(S.met,47,3.35,.62,3.4,.12,1.25,[.42,.05,.03]);W.B(S.met,47,3.05,1.22,3.4,.56,.06,[.42,.05,.03])}}
 {const W=wall([70.5,27.5],[70.7,41.3]);if(W){W.B(S.trim,W.L/2,2.35,.05,W.L-.1,4.1,.1,C('#cfc3aa'));for(let k=0;k<7;k++)W.B(S.trim,W.L/2,.95+k*.56,.1,W.L-.1,.03,.02,C('#93886f'));W.B(S.trim,W.L/2,4.5,.13,W.L,.2,.26,WHITE);for(const u of[.35,W.L-.35])W.B(S.trim,u,7.9,.05,.5,6.6,.1,WHITE);
  awning(kit,W,W.L-3,3.6,2.9,1.5,[.05,.2,.09])}}
 for(const[p,q]of[[[70.95,25.7],[70.95,26.9]],[[70.75,26.9],[70.75,25.7]]]){const W=wall(p,q);if(!W)continue;W.B(S.met,W.L/2,6.4,-.05,1.05,5.6,.1,[.42,.035,.025]);[...'СПОРТ'].forEach((c,i)=>wallText(kit,W,c,W.L/2,8.4-i*1,.66,WHITE,{offset:.02}))}
 // ---- Tole Bi 23: black granite over the ground floor, a door under a crimson board, a heavy cornice
 {const W=wall([128.3,26.2],[145.3,26]);if(W){const m=W.L/2;W.B(S.trim,m,1.95,.07,W.L+.1,3.7,.14,BLACK);for(let k=1;k<9;k++)W.B(S.trim,W.L*k/9,1.95,.145,.025,3.7,.01,[.09,.09,.095]);for(const u of[4.3,W.L-4.3]){showcase(kit,W,u,2.1,{bottom:.95,top:2.95,depth:.2});for(const g of[-1.05,0,1.05])W.B(S.met,u+g,1.95,.22,.07,2.05,.05,WHITE);for(const y of[.95,2.95])W.B(S.met,u,y,.22,2.17,.07,.05,WHITE)}
  W.B(S.met,m,1.45,.16,1.8,2.3,.08,[.1,.1,.105]);W.B(S.gl,m,1.6,.18,1.4,1.7,.08,GLASS);W.B(S.met,m,1.45,.24,.07,2.3,.04,[.3,.3,.3]);W.B(S.trim,m,.12,.6,3,.26,1.2,[.2,.19,.18]);
  sign(kit,W,m,4.4,3.45,{color:[.46,.018,.13],height:1.05,offset:.3,depth:.4});wallText(kit,W,'КРАСОТА',m,3.45,.56,WHITE,{offset:.51});W.B(S.trim,m,3.92,.1,W.L+.1,.1,.2,C('#c9c2b4'));W.B(S.trim,m,11.5,.45,W.L+.9,.26,.9,C('#6f665b'));
  for(const u of[2.2,W.L-2.2])W.B(S.met,u,6.3,.17,.78,.54,.3,[.6,.6,.57])}}
 {const q=place(...KIOSK);if(q){q.B(S.trim,0,0,1.3,3.1,2.5,1.7,[.62,.4,.025]);q.B(S.met,0,0,2.62,3.4,.14,2,[.05,.2,.07]);q.B(S.met,0,.88,1.65,1.9,.95,.06,[.05,.2,.07]);q.Q(S.gl,[[-.85,.92,1.25],[.85,.92,1.25],[.85,.92,2.05],[-.85,.92,2.05]],[0,1,0],GLASS);q.B(S.met,0,1,1.14,2,.05,.28,[.5,.5,.48]);q.B(S.trim,0,0,.1,3.2,.3,1.8,[.2,.19,.18])}}
 // ---- Tole Bi 20: a grey plinth and a pale ledge under the first windows
 for(const[p,q]of[[[121.4,-28.9],[77.1,-28.6]],[[77.1,-28.6],[77,-42.2]],[[121,-72.5],[121.4,-28.9]]]){const W=wall(p,q);if(W)W.B(S.trim,W.L/2,.5,.07,W.L+.14,1.1,.14,C('#8b9089'))}
 // ---- Tole Bi 12: the bar on the corner of Zenkov street behind dark glass, a slab over it
 {const W=wall([162.7,-39.1],[153.1,-39]);if(W){W.B(S.trim,W.L/2,1.95,.08,W.L,3.7,.16,BLACK);for(const u of[1.7,4.8,7.9]){showcase(kit,W,u,2.7,{bottom:.35,top:3.1,depth:.24});for(const g of[-1.35,-.45,.45,1.35])W.B(S.met,u+g,1.72,.27,.06,2.8,.05,[.12,.12,.125])}W.B(S.met,W.L/2,3.5,.45,W.L+.2,.5,.9,DARK);wallText(kit,W,'БАР',W.L/2,3.5,.34,[.85,.6,.25],{offset:.91})}}
 for(const[a0,a1]of RAILS)stoneRail(place((a0+a1)/2,RB),a1-a0,{stone:C('#8d877c'),foot:.95,h:1.9});
 {const q=place((GREY[0][0]+GREY[1][0])/2,GREY[0][1]);if(q){const l=GREY[1][0]-GREY[0][0],n=6,c=C('#9b9b96');for(let i=0;i<n;i++)q.B(S.trim,-l/2+l*(i+.5)/n,0,.95,l/n-.05,2.1,.12,c.map(v=>v*(.86+.24*h(i,3))),false);for(let i=0;i<=n;i++)q.B(S.trim,-l/2+l*i/n,0,1,.2,2.2,.22,c.map(v=>v*.8),false)}}
 {const W=wall([252.7,-32.1],[240,-32]);if(W)W.B(S.met,W.L/2,3.85,.12,W.L+.3,.5,.24,[.36,.05,.035])}
 terrace(kit,place);street(kit,place);
}

/** six square pillars before a deep porch, two blind towers with stepped attics, the wing with tall windows between piers, the fountain */
function philharmonic(kit,place,wall){
 const{S,rod}=kit,F=wall([203.9,48.1],[245.8,48.1]);
 if(F){for(let k=0;k<5;k++){const u=10.86+k*4.72;pane(kit,F,u,7.1,2.1,3.1);if(k===2){F.B(S.trim,u,1.75,.1,3,3.5,.2,PALE);F.B(S.met,u,1.5,.2,2,2.9,.1,[.1,.07,.05]);for(const g of[-.5,.5])F.B(S.gl,u+g,1.75,.24,.76,2,.08,GLASS)}else pane(kit,F,u,2.4,2.1,2.9)}
  F.B(S.trim,F.L/2,4.85,.09,24.4,.26,.18,PALE);F.B(S.trim,F.L-6.1,2.3,.05,1.1,1.5,.1,[.2,.075,.05])}
 // the cornice goes round the block, the attics stand on it
 for(const[p,q]of[[[203.9,48.1],[245.8,48.1]],[[203.9,65.7],[203.9,48.1]],[[245.8,48.1],[245.8,65.7]]]){const W=wall(p,q);if(!W)continue;const s=W.L<20?W.L-4.4:W.L,u=W.L<20&&p[0]>240?s/2:W.L-s/2;W.B(S.trim,u,11.45,.2,s+.4,.3,.4,PALE);W.B(S.trim,u,11.85,.4,s+.8,.35,.8,ST);W.B(S.trim,u,12.15,.55,s+1.1,.16,1.1,SHADE);W.B(S.trim,W.L/2,.35,.12,W.L+.24,1.1,.24,SHADE)}
 for(const a of[208.5,241.2]){const q=place(a,55.6);if(q){q.B(S.trim,0,0,13.2,7.8,1.9,12.6,ST,false);q.B(S.trim,0,0,14.15,8.3,.24,13.1,PALE,true);q.B(S.trim,0,0,14.4,8.8,.22,13.6,SHADE,true)}}
 {const m=224.2;for(let i=0;i<6;i++){const q=place(m-11.8+i*4.72,44.1);if(!q)continue;q.B(S.trim,0,0,4.9,1.24,9.9,1.24,ST,false);q.B(S.trim,0,0,.35,1.44,.7,1.44,SHADE,false);q.B(S.trim,0,0,9.55,1.42,.3,1.42,PALE,true);q.B(S.trim,0,0,9.2,1.32,.1,1.32,PALE,true);for(let k=1;k<8;k++)q.B(S.trim,0,0,.7+k*1.1,1.26,.025,1.26,SHADE,true)}
  const q=place(m,45.65);if(q){q.B(S.trim,0,0,11.05,25.4,2.5,5.1,ST,true);q.B(S.trim,0,.1,12.42,26.4,.3,5.6,PALE,true);q.B(S.trim,0,.2,12.72,27.2,.34,6,ST,true);q.B(S.trim,0,.2,12.94,27.4,.1,6.2,SHADE,true);q.B(S.trim,0,-.2,.12,27,.24,5.2,C('#8f887b'),false);q.B(S.trim,0,2.7,.05,27.8,.14,.9,C('#8f887b'),false);
   for(let k=1;k<9;k++)q.B(S.trim,-12.7+k*2.82,2.555,11.05,.025,2.5,.01,SHADE,false);
   q.rod(S.met,[0,-1.2,12.9],[0,-1.2,20],.05,[.6,.6,.58]);const P=[[.05,-1.2,18.5],[1.75,-1.05,18.35],[1.75,-1.05,19.35],[.05,-1.2,19.5]];q.Q(S.trim,P,[0,1,0],[.01,.3,.36]);q.Q(S.trim,[...P].reverse(),[0,-1,0],[.01,.3,.36])}
  const T=wall([m-12.7,43.1],[m+12.7,43.1]);if(T)wallText(kit,T,'ЖАМБЫЛ АТЫНДАҒЫ ҚАЗАҚ МЕМЛЕКЕТТІК ФИЛАРМОНИЯСЫ',T.L/2,11.1,.5,C('#d8c48c'),{offset:.03,w:.29})}
 // ---- the wing: piers, tall windows above, low ones below, the door behind four pillars under its own attic
 for(const[p,q]of[[[146.7,52.9],[166.4,52.7]],[[182.7,53.3],[200.6,52.9]]]){const W=wall(p,q);if(!W)continue;const n=Math.round(W.L/3.9),w=W.L/n;
  for(let i=0;i<n;i++){const u=(i+.5)*w;pane(kit,W,u,5.75,2.3,2.9);pane(kit,W,u,2,2.3,1.5);if(h(i+p[0],7)<.4)W.B(S.met,u+.5,3.45,.3,.78,.54,.3,[.55,.55,.52])}
  for(let i=0;i<=n;i++)W.B(S.trim,Math.max(.4,Math.min(W.L-.4,i*w)),4.2,.17,.86,7.7,.34,ST);W.B(S.trim,W.L/2,.35,.12,W.L,1.1,.24,SHADE);W.B(S.trim,W.L/2,8.4,.22,W.L,.8,.44,ST);W.B(S.trim,W.L/2,8.95,.36,W.L,.24,.72,PALE)}
 {const W=wall([166.3,49.6],[182.6,49.2]);if(W){const m=W.L/2;for(const u of[2.3,5.1,W.L-5.1,W.L-2.3])pane(kit,W,u,5.75,1.5,2.9,1);for(const u of[2.3,W.L-2.3])pane(kit,W,u,2,1.5,1.5,1);pane(kit,W,m,6,2.6,2.6);
   W.B(S.met,m,1.65,.12,2.5,2.9,.1,[.1,.07,.05]);for(const g of[-.62,.62])W.B(S.gl,m+g,1.85,.16,.95,2.1,.08,GLASS);W.B(S.trim,m,.14,.9,5,.28,1.8,C('#8f887b'));
   for(const u of[.5,3.7,m-2.3,m+2.3,W.L-3.7,W.L-.5])W.B(S.trim,u,4.3,.3,.9,8.6,.6,ST);W.B(S.trim,m,.35,.13,W.L,1.1,.26,SHADE);W.B(S.trim,m,9.05,.4,W.L+.3,1.5,.8,ST);W.B(S.trim,m,9.9,.5,W.L+.9,.26,1.1,PALE);W.B(S.trim,m,3.3,.75,4,.2,1.5,PALE)}}
 // ---- the fountain: an eight-cornered basin with a broad rim of pink granite, blue inside, a ring of pipe over still water
 {const q=place(...FOUNT);if(q){const k8=(r,s=1)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return[Math.cos(t)*r,Math.sin(t)*r*s]}),A=k8(6),B=k8(5.95),D=k8(5.05),n=k=>{const t=(k+1)*Math.PI/4;return[Math.cos(t),Math.sin(t),0]};
   for(let k=0;k<8;k++){const j=(k+1)%8,N=n(k);q.Q(S.trim,[[...A[k],-.2],[...A[j],-.2],[...B[j],.5],[...B[k],.5]],N,GRANITE.map(v=>v*(.86+.05*(k%3))));q.Q(S.trim,[[...B[k],.5],[...B[j],.5],[...D[j],.5],[...D[k],.5]],[0,0,1],GRANITE.map(v=>v*(1.08-.05*(k%2))));q.Q(S.trim,[[...D[j],-.1],[...D[k],-.1],[...D[k],.5],[...D[j],.5]],N.map(v=>-v),BASIN);
    q.Q(S.gl,[[...D[k],.3],[...D[j],.3],[0,0,.3],[0,0,.3]],[0,0,1],[.05,.2,.23])}
   for(let k=0;k<14;k++){const p=t=>[Math.cos(t*Math.PI/7)*2,Math.sin(t*Math.PI/7)*2,.42];q.rod(S.met,p(k),p(k+1),.045,BASIN)}q.B(S.trim,2.9,-1.4,.36,1.1,.36,.8,C('#8a8f8c'),false)}}
}

/** the summer terrace before number 12: a slatted roof on wooden posts, a railing, tables, strings of lights on high poles, a dark board */
function terrace(kit,place){
 const{S}=kit,[a0,a1,b0,b1]=DECK,l=a1-a0,d=b1-b0,q=place((a0+a1)/2,(b0+b1)/2),bulb=[1,.84,.5];
 if(q){q.B(S.trim,0,0,.02,l,.16,d,C('#7d5f42'),false);canopy(q,{l:l-.6,w:d-1.2,h:2.85,edge:C('#5a3d28'),deep:.22,posts:[[-l/2+.6,-d/2+.9],[0,-d/2+.9],[l/2-.6,-d/2+.9],[-l/2+.6,d/2-.9],[0,d/2-.9],[l/2-.6,d/2-.9]]});
  for(const[u0,v0,u1,v1]of[[-l/2,-d/2,l/2,-d/2],[-l/2,-d/2,-l/2,d/2]]){const L=Math.hypot(u1-u0,v1-v0),n=Math.round(L/1.6);for(const y of[.45,.75,1.05])q.rod(S.trim,[u0,v0,y],[u1,v1,y],.045,WOOD);for(let i=0;i<=n;i++)q.B(S.trim,u0+(u1-u0)*i/n,v0+(v1-v0)*i/n,.6,.1,1.1,.1,WOOD,false)}
  for(const[u,v]of[[-4.2,-1.7],[-1,-1.6],[2.4,-1.8],[-3.8,1.6],[.2,1.7],[4,1.5]]){q.B(S.trim,u,v,.84,1.2,.07,.75,C('#8a6238'),true);q.B(S.trim,u,v,.45,.12,.75,.4,DARK,false);for(const g of[-1,1]){q.B(S.trim,u,v+g*.72,.52,1.2,.06,.34,C('#8a6238'),true);for(const s of[-.5,.5])q.B(S.trim,u+s,v+g*.72,.3,.06,.42,.3,DARK,false)}}}
 for(const p of POLES){const s=place(...p);if(s)s.B(S.trim,0,0,2.3,.14,4.7,.14,WOOD,false)}
 for(let i=0;i<POLES.length;i++){const p=POLES[i],r=POLES[(i+1)%POLES.length],s=place(...p);if(!s)continue;const u=r[0]-p[0],v=p[1]-r[1],L=Math.hypot(u,v),n=Math.round(L/.62),P=t=>[u*t,v*t,4.5-Math.sin(t*Math.PI)*L*.075];
  for(let k=0;k<n;k+=3)s.rod(S.met,P(k/n),P(Math.min(1,(k+3)/n)),.012,DARK);for(let k=1;k<n;k++){const[x,y,z]=P(k/n);s.B(S.trim,x,y,z-.07,.08,.1,.08,bulb,true)}}
 {const s=place(168.8,-11.3);if(s){s.B(S.met,0,0,1,2.4,1.1,.08,BLACK,true);for(const u of[-1.1,1.1])s.B(S.trim,u,0,.5,.1,1.1,.1,WOOD,false)}}
}

/** the light over the lanes at Dostyk, the screen pillar at the drive, a lit poster, a parking meter, the playground in the trees */
function street(kit,place){
 const{S}=kit;signalArm(place(...ARM,180),6.6);raisedBoom(place(...BOOM));
 {const q=place(...LED);if(q){q.B(S.met,0,0,.35,.36,.9,1.1,DARK,false);q.B(S.met,0,0,3.4,.4,5.5,1.34,BLACK,true)}
  const W0=[[.16,.02,.12],[.3,.03,.05],[.42,.1,.02],[.12,.02,.16],[.05,.03,.2]];
  for(const g of[1,-1]){const W=centreWall(kit,at(LED[0]+g*.2,LED[1]-g*.6),at(LED[0]+g*.2,LED[1]+g*.6));if(!W)continue;const m=W.L/2;W0.forEach((v,i)=>W.B(S.met,m,1.3+i*1.04,.02,1.12,1.04,.04,v));
   W.B(S.met,m,3.1,.05,1.12,.42,.05,[.8,.5,.03]);wallText(kit,W,'ЖАРНАМА',m,3.1,.2,BLACK,{offset:.08,w:.1});W.B(S.met,m,2.45,.05,.8,.2,.05,[.8,.5,.03])}}
 for(const g of[1,-1]){const W=centreWall(kit,at(POSTER[0]+g*.01,POSTER[1]-g*.7),at(POSTER[0]+g*.01,POSTER[1]+g*.7));if(!W)continue;const m=W.L/2;W.B(S.met,m,1.6,.06,1.4,2.3,.12,DARK);W.B(S.trim,m,1.6,.125,1.16,1.95,.02,[.035,.04,.055]);W.B(S.trim,m,1.4,.14,.62,.8,.02,[.4,.13,.03]);W.B(S.trim,m,1.35,.155,.3,.5,.02,[.1,.03,.02]);wallText(kit,W,'КОНЦЕРТ',m,2.25,.17,[.7,.68,.62],{offset:.14,w:.1});W.B(S.met,m,.22,.05,.5,.6,.1,DARK)}
 {const q=place(...BLUE);if(q){q.B(S.met,0,0,.85,.42,1.8,.4,[.015,.09,.36],false);q.B(S.met,0,-.21,1.35,.3,.4,.03,[.5,.52,.52],false);q.B(S.met,0,0,1.82,.5,.12,.48,[.5,.52,.52],true)}}
 {const q=place(...PLAY),Y=[.6,.38,.03],G=[.04,.26,.09],E=[.42,.04,.03],B=[.03,.12,.4];if(q){for(const u of[-2.2,-.9])for(const v of[-.6,.6])q.B(S.trim,u,v,1.35,.1,2.8,.1,Y,false);q.B(S.trim,-1.55,0,1.15,1.4,.08,1.3,WOOD,true);
   for(const v of[-.6,.6]){q.B(S.trim,-1.55,v,1.6,1.3,.5,.05,v<0?G:B,true)}q.Q(S.trim,[[-2.4,-.8,2.7],[-1.55,-.8,3.35],[-1.55,.8,3.35],[-2.4,.8,2.7]],[-.6,0,.8],E);q.Q(S.trim,[[-1.55,-.8,3.35],[-.7,-.8,2.7],[-.7,.8,2.7],[-1.55,.8,3.35]],[.6,0,.8],E);
   q.Q(S.trim,[[-.85,-.32,1.2],[1.9,-.32,.28],[1.9,.32,.28],[-.85,.32,1.2]],[.3,0,.95],E);for(const v of[-.35,.35])q.rod(S.trim,[-.85,v,1.4],[1.9,v,.46],.06,G);for(const u of[1.7])q.B(S.trim,u,0,.14,.08,.3,.6,Y,false);for(let k=0;k<4;k++)q.B(S.trim,-2.35-k*.14,0,.95-k*.27,.12,.05,1,Y,true)}}
}
