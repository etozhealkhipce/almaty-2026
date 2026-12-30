// Zone kalkaman: the new part of Tole bi between Alty Alash and Baiken Ashimov, 285 m, both sides, with the old lane of the same name north of it. Written by a = metres west along the northern half from Alty Alash and
// b = metres north of its middle: at(a, b). The halves of the road lie round b = 0 and b = -30, the old lane runs from b = 21 in the east to b = 53 in the west. Format: README.md here.
// Sources, only looked at. Outlines, addresses, the road: OpenStreetMap (December 2026). Roofs, yards, soil, trees, the substation, the heating main, parked cars: Esri World Imagery of 20 March 2026 (it lies 2.5 m east of the map), when the
// road was still being built. The two towers: the developer's pictures of Tandau (Ashimov 1/5, six blocks of twelve storeys, finished in 2025) on kn.kz; the map gives them nine storeys. Two halves of 11 m, three rows each: the project of the road.
// On no street photograph at all: walls and fences of the private houses (only their roofs are known), everything along the road since it opened in the autumn of 2026: lamps, saplings, pavements, the grass between the halves. They are kept plain.
import {C,r2,tools} from './republic-parts.js';
import {door,fence,streetLamp,walls,streetObjects,heatPipe} from './street-kit.js';import {unhang} from './opera-kit.js';
const L0=Math.hypot(246.9,142.5),U=[-246.9/L0,142.5/L0],N=[-142.5/L0,-246.9/L0],A=[-11998.5,3492.9];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
/** a value read off the map at a few places, straight between them */
const lerp=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** the kerbs of the southern half, the southern edge of the old lane */
const SK=lerp([[40,-46.3],[60,-41.6],[80,-35.8],[100,-35.3]]),SM=lerp([[40,-35.8],[60,-30],[80,-24.8],[100,-24.8]]),LANE=lerp([[22,18.8],[123,36.8],[156,40.8],[204,48.8],[272,52]]);

// ---------------------------------------------------------------- the two towers, three blocks each: white ones with dark bands between the windows, sand-coloured ones between them
const WHITE='#d6d5cf',SAND='#b3a48d',block=(one,P,wall,o)=>({ring:flat(P),kind:3,lv:12,h:40.6,k:11,sd:.5,wall,shape:0,roof:'#6f706e',balconies:false,one:'tandau '+one,...o});
const W=[[223.7,81.2],[243.5,82.2],[242,114.4],[222.15,113.3],[240.4,146.7],[220.6,145.3]],E=[[172.7,68.7],[191.6,69.6],[190.47,100.3],[171.55,99.9],[189.3,132.1],[170.37,131.6],[202.4,132.6],[201.6,151.5],[169.7,150.2]];
const TOWERS=[
 block('w',[W[0],W[1],W[2],W[3]],SAND,{entrances:[at(223,97)],shops:2}),block('w',[W[3],W[2],W[4],W[5]],WHITE,{entrances:[at(221.4,130)],shops:2}),block('w',[[210.2,145.1],[238.9,146.2],[238.4,161.2],[209.6,160.1]],SAND,{entrances:[at(215.4,145.3)]}),
 block('e',[E[0],E[1],E[2],E[3]],WHITE,{entrances:[at(191.05,85)],shops:2}),block('e',[E[3],E[2],E[4],E[5]],SAND,{entrances:[at(189.9,116)]}),block('e',[E[5],E[6],E[7],E[8]],WHITE,{entrances:[at(196.4,132.4)]})];
export const fronts=[door(at(243.1,90.6),0),door(at(242.5,103.8),4),door(at(241.3,128),1),door(at(182,69.1),0)];

// ---------------------------------------------------------------- private houses that the map lacks: outline and roof from above, walls as such houses have them
/** from a0 to a1, b0 to b1; shape 1 = hipped, 2 = gabled */
const home=(a0,a1,b0,b1,lv,wall,roof,shape=2,o)=>({ring:flat(box4(a0+.8,a1+.8,b0,b1)),kind:5,lv,h:lv>1?6.8:3.7,k:13,sd:.2+.6*h(a0,1),wall,roof,shape,...o}),shed=(a0,a1,b0,b1,height,wall,roof,shape=0)=>({ring:flat(box4(a0+.8,a1+.8,b0,b1)),kind:0,lv:1,h:height,k:4,sd:.3,wall,roof,shape});
export const build=[...TOWERS,
 // along the old lane, from Alty Alash westwards
 home(-16.8,-4.3,25.6,50,2,'#b9ae9b','#34473f',2,{kind:0}),shed(-2.1,3.9,25.4,43,3.1,'#a7a294','#93a6a8'),home(12.4,26.6,27.4,45,2,'#c9b08d','#a34f46',1),shed(28.2,34.8,29,38.6,2.8,'#8d857a','#55493f'),home(29.4,42.8,39.6,47,1,'#c5bba7','#6e5a4d'),
 home(46.2,59.4,30.6,47.6,2,'#d4cdbd','#8fa5a4'),shed(60.4,63.4,33.4,50.4,2.7,'#b0a797','#a89c8b'),shed(45.4,53,53.2,61.8,3,'#a69e8f','#a59a88'),
 shed(85.7,94.9,40.6,58.8,3.6,'#b3b0a6','#8b9f9e'),shed(84.8,113.4,59.2,67.6,3.8,'#b3b0a6','#8b9f9e'),shed(104.4,116,45.4,48.6,2.6,'#c9c8c2','#d2d1cb'),
 // behind them, up to the next lane
 home(-3.8,4.2,55,81.6,1,'#c1b7a4','#b3a692'),home(10.4,24.4,62.8,83.4,2,'#cfc6b4','#aea390'),home(27.4,42.8,65.4,82.6,2,'#d2cab9','#94aaa9',1),shed(29.4,38.8,57.4,62.8,2.8,'#b6a998','#8c5450'),home(45,57.6,64.4,77.4,1,'#bfb49f','#30453f'),
 home(61.4,82.2,59,79,2,'#c8a98a','#9a4a40',1),home(104.8,111.6,75.4,87.4,1,'#b5a792','#6b5145'),home(119.8,129.8,69.4,88,1,'#c0b6a3','#38504a'),home(136.2,147.2,61.6,77.4,1,'#cabfab','#aa9f8c'),
 // south of the road, on the lane of Er Zhanibek: the house with the green roof, its shed, the double house beside the heating main, a house behind the trees
 home(-12.6,-1.2,-96.6,-78,2,'#cdc2aa','#3f8a63',1),shed(-16.4,-8,-106.6,-97.2,3,'#b1a999','#a3a19a'),home(72.4,83.6,-91.6,-78,2,'#c4bcae','#9aa9a6'),home(83.7,94,-91.6,-78,2,'#c4bcae','#3b4f4b'),home(53,60.8,-124,-110.4,1,'#bdb29d','#a99e8c')];
export const houses=[...[[233,120],[224,152],[180,90],[264,-66],[4,-93]].map(p=>[...at(...p),{gone:true}]),
 // the dark green hall at the end of the lane, the transformer hut in the corner of the car park
 [...at(136,54),{lv:1,kind:1,k:4,sd:.3,wall:'#b4ab9b',h:5.2,shape:2,roof:'#3a504a'}],[...at(160,60),{lv:1,kind:0,k:4,sd:.3,wall:'#c9c5b9',h:3.3,shape:0,roof:'#86a2ad'}]];

// ---------------------------------------------------------------- the ground
const EARTH=[128,112,86,215],DUST=[142,126,100,235],soil=(P,tint=EARTH,over=true)=>[0,R(P),tint,over];
const along=(a0,a1,step,f,g)=>{const K=[];for(let a=a0;a<a1;a+=step)K.push(a);K.push(a1);return[...K.map(a=>[a,f(a)]),...K.reverse().map(a=>[a,g(a)])]};
/** the pavement of the northern side: the map has it only west of the service road; it now runs on to Alty Alash and round the corner to the one there */
const WALK=[[164.2,5.4],[164.2,7.9],[14,7.9],[7.6,8.9],[-5.4,18.7],[-15.8,22.2],[-24.4,23.4],[-24.4,21.4],[-16.7,19.8],[-7,16.3],[6,6.4],[13.4,5.4]];
export const inlay=[
 // dry open ground north of the road, bare soil where the machines have driven, the dusty edges of the old lane
 [10,R([[10,8],[163.6,8],[163.6,41.6],[156,40.6],[123,36.6],[22,18.4],[6,17]]),null,true],[10,R([[172.6,8.6],[268,9.8],[270,51.4],[204,48.4],[172.6,43]]),null,true],
 soil([[184,12],[236,10.6],[264,12.4],[266,44],[240,45.6],[212,43.8],[188,38],[179,26]]),soil([[96,9.4],[128,9],[121,17],[104,21.4],[84,18],[70,22.6],[63,19],[78,13]]),
 soil(along(24,163.6,14,a=>LANE(a)-3.6-h(a,3)*2.2,a=>LANE(a)+.4),DUST),soil(along(172.6,268,12,a=>LANE(a)-2.4-h(a,3)*2,a=>LANE(a)+.4),DUST),soil([[24.6,24.4],[8,23],[-6,20.6],[-12,17],[6,12],[25,15.4]],DUST),
 // the strip between the kerb and the northern pavement, the lawn between the halves, where the map draws paths and ditches of its own
 [0,R([[168.8,3],[274.6,4.2],[274.6,6.8],[168.8,5.7]]),null,true],[0,R([[.6,-5.8],[170,-7.2],[272.4,-6],[272.4,-25],...[100,80,70,60,50,40,.6].map(a=>[a,SM(a)-.4])]),null,true],[0,R([[275.4,-23.6],[278.2,-23.6],[278.2,-7.2],[275.4,-7.2]]),null,true],
 [2,R(WALK),null,true],
 // the yard between the towers: pavements along the doors, one across, the red ball court beside the car park, a round playground
 ...[[[223.6,79.4],[219.4,79.4],[217.6,145.2],[221.4,145.2]],[[190.2,79.4],[195,79.4],[192.8,132.2],[188.6,132.2]],box4(211.6,219,142.2,145.6),box4(191,202,129.4,132.6),[[219.4,107],[219.2,109.4],[193,108],[193,105.6]],box4(171,197.6,64.6,69.6)].map(P=>[2,R(P),null,true]),
 [8,R(box4(200.6,213.4,82,90)),[112,54,44,255],true],[8,R(Array.from({length:12},(_,i)=>[205.6+5.4*Math.cos(i*Math.PI/6),119+6.6*Math.sin(i*Math.PI/6)])),[96,78,62,255],true],
 // south: what was dug up for the road
 [10,R([[208,-41],[276,-41],[276,-90],[214,-90],[206,-62]]),null,true],soil([[240,-42.4],[274,-42.4],[274,-84],[256,-88],[236,-80],[230,-56]]),soil(along(84,204,15,a=>SK(a)-10-h(a,4)*3,()=>-41)),soil(along(14,76,10,a=>SK(a)-10-h(a,4)*2.4,a=>SK(a)-5.6))];

// ---------------------------------------------------------------- what stands on it
/** the kerb strips of the road: the map had rows of grown trees here, but on 20 March 2026 this was bare ground */
export const clear=[R([[6,2],[276,2.8],[275,10],[6,9]]),R([[.6,-4.6],[277,-4.6],[277,-26],...[80,60,40,.6].map(a=>[a,SM(a)-1.6])]),R([[12,SK(12)+1.4],...[40,60,80].map(a=>[a,SK(a)+1.4]),[276,-34],[276,-41],...[80,60,40,12].map(a=>[a,SK(a)-6])]),R(box4(205,276,-90,-41)),R(box4(-18,2,-108,-76)),R(box4(71,96,-93,-76)),R(box4(-19,117,24,90)),R(box4(118,149,60,90))];
const LAMPS=[[21,4.1,-1],[55.4,3.9,-1],[88,4,-1],[121.6,4,-1],[153.2,4.2,-1],[186,4.3,-1],[219,4.6,-1],[251.8,5,-1],...[[17.6],[50.8],[84.4],[117],[150.2],[182.6],[216.4],[249]].map(([a])=>[a,SK(a)-1.7,1])];
const SOUTH=Math.atan2(-N[1],-N[0]),NORTH=Math.atan2(N[1],N[0]);
export const lamps=LAMPS.map(([a,b,g])=>streetLamp(at(a,b),g<0?SOUTH:NORTH));
const T=[],PIPE=[[144,-64.7],[115,-54],[98,-50],[98,-102.4],[93,-102.4],[93,-112],[97.6,-112],[97.6,-126]];
// saplings of the first autumn: gaps, no two of a height
for(let a=17;a<268;a+=6.2+h(a,11)*5.6){if(a>160&&a<174||h(a,12)<.16)continue;T.push([a,4.5+h(a,13)*.4,2.7+h(a,14)*1.7,h(a,15)>.7?'oak':'elm'])}
for(let a=19;a<272;a+=6.6+h(a,16)*6){if(h(a,17)<.2)continue;T.push([a,SK(a)-1.8,2.6+h(a,18)*1.8,h(a,19)>.75?'oak':'elm'])}
for(let a=12;a<266;a+=8.4+h(a,20)*9){if(h(a,21)<.15)continue;T.push([a,(SM(a)-7.2)/2+(h(a,22)-.5)*7,2.4+h(a,23)*2,h(a,24)>.55?3:'elm'])}
// thickets seen from above: [from, to, b from, b to, step, height from, height to, share of bushes]
for(const[a0,a1,b0,b1,s,h0,h1,k]of[[176,206,-59,-44,4.6,5,9.5,.3],[206,224,-88,-60,5.4,6,11,.2],[14,56,-60,-52.6,6,3.4,7,.5],[14,68,-105,-76,6.2,5.5,11,.2],[244,252,-88,-46,8,4.6,8.5,.3],[112,160,11,33,6.4,1.6,3.4,.9],[28,92,10.4,19,8.6,1.4,3,.95],[176,184,12,40,7,1.8,4,.7],[263,270,64,82,5.2,2,4.6,.6],[263,270,90,158,5.6,2.2,6.5,.5]])
 for(let a=a0;a<a1;a+=s)for(let b=b0;b<b1;b+=s){const p=a+h(a+b*3.1,25)*s,q=b+h(a*1.7+b,26)*s;if(p>a1||q>b1||h(a*2.3+b*.7,27)<.24)continue;const bush=h(a+b*1.3,28)<k;T.push([p,q,bush?1.2+h(a-b,29)*1.4:h0+(h1-h0)*h(a+b,30),bush?4:h(a*.9-b,31)>.9?1:'elm'])}
// the yards of the private houses: fruit trees and an old elm here and there
T.push([8,31.6,4.6,'elm'],[7.4,40.8,5.4,'elm'],[37.6,32.8,4,'elm'],[74.6,42.4,6.2,'elm'],[78.4,49.8,5,'elm'],[70.2,54.4,4.4,'elm'],[98.8,74.2,6.8,'elm'],[92.4,71.6,5.2,'elm'],[-9.6,66.8,7.4,'elm'],[-14.2,57.8,5.6,'elm'],[17.6,55.4,5,'elm'],[114.8,72.4,7.8,'elm'],[133,82.6,6,'elm'],[-3.4,-72.2,6.4,'elm'],[14.6,-86.2,7,'elm']);
const free=([a,b])=>!LAMPS.some(l=>Math.hypot(l[0]-a,l[1]-b)<2)&&!PIPE.some((p,i)=>i&&a>Math.min(p[0],PIPE[i-1][0])-2&&a<Math.max(p[0],PIPE[i-1][0])+2&&b>Math.min(p[1],PIPE[i-1][1])-2&&b<Math.max(p[1],PIPE[i-1][1])+2)&&!(b<-64.4&&b>-74.4&&a<78)&&!(a>201&&a<212&&b<-64&&b>-92);
export const trees=T.filter(free).map(([a,b,...o])=>[...at(a,b),+o[0].toFixed(1),o[1]]);

/** the open transformer house of the substation: middle, half length and half width, height; its turn against the street */
const HALL={a:173.9,b:-73.3,l:12.25,w:5.5,h:7.6,yaw:Math.atan2(10.3,22.2)},hall=(u,v)=>[HALL.a+Math.cos(HALL.yaw)*u-Math.sin(HALL.yaw)*v,HALL.b+Math.sin(HALL.yaw)*u+Math.cos(HALL.yaw)*v];
export const fences=[
 // the substation behind its concrete wall, the gate stands to the road from Ashimov
 fence(R([[199.6,-82.6],[207.6,-98],[174,-118.6],[149,-74.4],[182.4,-55.4],[196.6,-76.4]]),1,2.4),
 {kind:5,h:HALL.h,P:R([hall(-12.25,-5.5),hall(12.25,-5.5),hall(12.25,5.5),hall(-12.25,5.5),hall(-12.25,-5.5)])},
 // tin round the first yard: its long house stands with its narrow end to the lane
 fence(R([[4.9,25.8],[12.9,27.2]]),4,2),fence(R([[-16.2,25.8],[-16.6,52]]),4,2),
 // low walls round the empty plot at Ashimov, the wall between the road and the lane of Er Zhanibek
 fence(R([[208,46],[243,47.8]]),1,1),fence(R([[250.6,48],[268.4,48.8],[268.8,14]]),1,1),fence(R([[14,-62.6],[40,-62.3],[67,-61.6]]),1,1.7)];
const PARK=[];
for(let b=88;b<152;b+=2.75)if(h(b,41)>.3)PARK.push([248.4+(h(b,42)-.5)*.5-(b-88)*.03,b,h(b,43)>.25?-1:1,0]);
for(let a=200;a<240;a+=2.7){if(h(a,44)>.35)PARK.push([a,75.8+(h(a,45)-.5)*.5,0,h(a,46)>.3?1:-1]);if(a>204&&h(a,47)>.45)PARK.push([a,67.8+(h(a,48)-.5)*.5,0,h(a,49)>.3?-1:1])}
export const cars=PARK.map(([a,b,p,q])=>[...at(a,b),+(U[0]*p+N[0]*q).toFixed(3),+(U[1]*p+N[1]*q).toFixed(3)]);

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],wm=[232,100],wn=[231,130],em=[181,84],ek=[180,116],en=[186,141];
/** from left to right as seen from outside */
const WALL={w3w:onWall(wm,W[2],W[1]),w3s:onWall(wm,W[1],W[0]),w3e:onWall(wm,W[0],W[3]),w2w:onWall(wn,W[4],W[2]),w2e:onWall(wn,W[3],W[5]),e3w:onWall(em,E[2],E[1]),e3s:onWall(em,E[1],E[0]),e3e:onWall(em,E[0],E[3]),e2w:onWall(ek,E[4],E[2]),e2e:onWall(ek,E[3],E[5]),e1w:onWall(en,E[7],E[6]),e1e:onWall(en,E[5],E[8]),e1n:onWall(en,E[8],E[7])};
const LIGHT=['w2w','w2e','e3w','e3s','e3e','e1w','e1e','e1n'],BAND=C('#5d6164'),GRANITE=C('#7b7975'),PARAPET=C('#8a8883'),PANEL=C('#8f867a'),PLATE=C('#c4bbab'),CONCRETE=C('#a9a497'),GREY=C('#8d9290'),BROWN=C('#5e3a2c');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),{quad}=tools(kit),place=streetObjects(kit,at,U);
 // ---- the towers: the bays of facade style 11 (src/facade.js): 2.9 m, storeys of 3.3 m from .7, windows from .5 to 2.45 over the floor
 for(const n in WALL){const w=wall(n);if(!w)continue;const m=[w.nx,0,w.nz],rect=(u0,u1,h0,h1,o,c)=>quad(S.trim,w.at(u0,h0,o),w.at(u1,h0,o),w.at(u1,h1,o),w.at(u0,h1,o),m,c),k=Math.max(1,Math.floor((w.L-.9)/2.9)),d=(w.L-.9)/k;
  w.B(S.trim,w.L/2,40.85,-.1,w.L,.9,.26,PARAPET);
  if(n==='w3s'){// the blind end to the south: grey boards with paler plates, no window
   unhang(kit,w,[[w.L/2,20,w.L,42]]);rect(0,w.L,0,40.5,.05,PANEL);rect(0,w.L,0,7.2,.06,GRANITE);
   for(let i=0;i<8;i++)for(let j=0;j<5;j++)if(h(i*3+j*7,51)>.42){const u=1+i*(w.L-2)/8,y=7.6+j*6.5+(i%2)*2.1;rect(u+.08,u+(w.L-2)/8-.08,y,Math.min(40,y+5.4),.07,PLATE.map(v=>v*(.9+.14*h(i+j*5,52))))}
   continue}
  // two storeys of grey granite, open where the windows are
  for(const[y0,y1]of[[0,1.15],[3.2,4.45],[6.5,7.3]])rect(0,w.L,y0,y1,.03,GRANITE);
  for(let i=0;i<=k;i++){const u=.45+i*d;rect(Math.max(0,u-d/2+1.12),Math.min(w.L,u+d/2-1.12),1.15,6.5,.03,GRANITE.map(v=>v*(.94+.1*h(i,53))))}
  // dark plates between the windows of the white blocks make upright bands of them
  if(LIGHT.includes(n))for(let i=0;i<k;i++)for(let f=2;f<11;f++){const u=.45+(i+.5)*d,y=.7+3.3*f+2.47;rect(u-.86,u+.86,y,y+1.31,.03,BAND)}
 }
 // stair heads and shafts on the roofs
 for(const[n,u,o]of[['w3w',8,-10],['w3w',22,-11.4],['w2w',9,-10.6],['w2w',23,-11.6],['e3w',9,-9.4],['e3w',22,-10.6],['e2w',12,-9.8],['e1n',9,-9],['e1n',22,-8.4]]){const w=wall(n);if(!w)continue;w.B(S.trim,u,41.8,o,6.2,2.5,4.6,PARAPET);w.B(S.trim,u+5.4,41.2,o-1,1.6,1.4,1.6,GREY)}
 // ---- the substation: a house of concrete without a roof, two bays with a transformer in each, and the switchgear behind it
 {const q=place(HALL.a,HALL.b,HALL.yaw*180/Math.PI),{l,w,h:H}=HALL;if(q){
  for(const s of[-1,1]){q.B(S.trim,0,s*(w-.15),H/2-.2,2*l,H+.4,.3,CONCRETE,false);q.B(S.trim,s*(l-.15),0,H/2-.2,.3,H+.4,2*w-.6,CONCRETE,false);for(let k=0;k<=6;k++)q.B(S.trim,-l+.2+k*(2*l-.4)/6,s*(w+.06),H/2,.42,H,.16,CONCRETE.map(v=>v*.86),false);q.B(S.trim,0,s*(w-.15),H+.1,2*l+.3,.22,.6,CONCRETE.map(v=>v*1.1),true)}
  q.B(S.trim,0,0,H/2,.3,H,2*w-.6,CONCRETE,false);
  for(const s of[-1,1]){q.B(S.met,s*l/2,-w-.03,2.1,3.6,4.2,.1,GREY.map(v=>v*.7),false);q.B(S.met,s*l/2,-w-.09,2.1,.06,4.2,.04,GREY.map(v=>v*.35),false);
   q.B(S.met,s*l/2,0,2,5,3.4,2.6,GREY,false);for(const u of[-1.4,0,1.4])q.rod(S.trim,[s*l/2+u,0,3.7],[s*l/2+u,0,5.4],.12,BROWN)}
 }
 for(const v of[-15,-24]){const g=place(HALL.a+(v+20)*-.35,HALL.b+v,HALL.yaw*180/Math.PI);if(!g)continue;
  for(const u of[-10,0,10]){g.rod(S.met,[u,-.8,-.2],[u,0,7.6],.07,GREY);g.rod(S.met,[u,.8,-.2],[u,0,7.6],.07,GREY);g.post(u,0,.3)}g.rod(S.met,[-10,0,7.5],[10,0,7.5],.09,GREY);g.rod(S.met,[-10,0,7],[10,0,7],.05,GREY);
  for(let u=-8.4;u<9;u+=2.8){g.rod(S.trim,[u,0,7],[u,0,5.9],.07,BROWN);g.B(S.met,u,2.6,.9,.5,1.8,.5,GREY.map(k=>k*.8),false);g.rod(S.trim,[u,2.6,1.8],[u,2.6,3.1],.1,BROWN);g.rod(S.met,[u,0,5.9],[u,2.6,3.1],.015,GREY)}}}
 // ---- the heating main: two pipes side by side with a loop that takes up the stretch; both dive into the ground at the ends
 for(const e of[-.45,.45]){const P=PIPE.map(([a,b],i)=>{const n=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[-(q[1]-p[1])/l,(q[0]-p[0])/l]},u=n(PIPE[Math.max(0,i-1)],PIPE[Math.max(1,i)]),v=n(PIPE[Math.min(i,PIPE.length-2)],PIPE[Math.min(i+1,PIPE.length-1)]),k=1+u[0]*v[0]+u[1]*v[1];return[a+(u[0]+v[0])/k*e,b+(u[1]+v[1])/k*e]}),Q=P.map(p=>[...at(...p),.95]);
  heatPipe(kit,[[Q[0][0],Q[0][1],-.4],...Q,[Q.at(-1)[0],Q.at(-1)[1],-.4]],.3,{color:[.42,.43,.42]})}
}
