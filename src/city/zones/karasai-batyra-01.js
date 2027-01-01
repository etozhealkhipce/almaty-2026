// Zone opera: Karasai Batyr street from Zenkov west to Shokan Valikhanov, both sides, 417 m. There is no carriageway here: a forecourt before the long office slab, Dostyk avenue, then a walk under trees.
// Outlines and addresses: OpenStreetMap. Looks, only looked at: the slab (Dostyk 38, 1972, rebuilt 2005) from broker's pictures of 2025 with a drone, nine storeys by its own page; the tower Dostyk 33 and number 25 from the same drone
// and KartaView 6211849 of October 2022; the corner house with the green drum from KartaView 6312889 of November 2022; the brick house Pushkin 64 (2005, eleven storeys) from the pages of a property site; number 34, the consistory of
// 1914, from Vlast of February 2025. No picture was found of Pushkin 62 and 83, Valikhanov 84, 86 and 94, Karasai Batyr 36: their walls are a modest guess, their roofs come from Esri World Imagery, like spruces, parked cars and paving.
// The walk was paved anew in 2025, no picture of that either: benches and lamps are ordinary ones. Format: README.md here.
import {five,frame,rect,vol,pen,walls,door,bench,bin,streetLamp,fence,streetObjects,raisedBoom,turned,towerFront,tinGable,mansard,archWindow,loggiaStack,awning,bentLoggias,guardBooth,pillarFence,wallStain} from './street-kit.js';
import {C} from './tall-kit.js';
const A0=[346,723],L=Math.hypot(415,39),U=[-415/L,39/L],N=[-U[1],U[0]],c2=v=>Math.round(v*100)/100;
/** a = metres west of Zenkov street, b = metres north of the middle of Karasai Batyr */
export const at=(a,b)=>[c2(A0[0]+U[0]*a+N[0]*b),c2(A0[1]+U[1]*a+N[1]*b)];
const R=P=>P.map(p=>at(...p)),flat=P=>P.flatMap(p=>at(...p)),box=(a0,a1,b0,b1)=>flat([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
const SOUTH=174.6,NORTH=354.6,DOWN=Math.atan2(-N[1],-N[0]);

// ---------------------------------------------------------------- the office slab: grey panels, columns of green glass two windows wide, a taller field of glass over the lobby
const SLAB=frame(at(52.7,63.4),at(52.7,-54.4),14.3),SA=SLAB.A,SB=SLAB.B,SH=30,FH=(SH-1)/9,PANEL='#bfbdb8',GLASS='#3f5751';
const COLS=[8,14.4,20.8,27.2,33.6,40,66.4,72.8,79.2,85.6,92,98.4,104.8].map(u=>u-SA);
// ---------------------------------------------------------------- the brick house of eleven storeys: travertine to the third floor, a white middle, two gables with bays of glass over the entrances
const BH=1+3.2*11,BRICK='#b39a70',TRAV='#d3c5a6',BODY=[[192.5,-13.6],[260.2,-13.6],[260.2,-38.8],[246.2,-38.8],[246.2,-30.1],[223.7,-30.1],[223.7,-36.1],[192.5,-36.1]],o=.16;
const FOOT=[[192.5-o,-13.6+o],[260.2+o,-13.6+o],[260.2+o,-38.8-o],[246.2-o,-38.8-o],[246.2-o,-30.1-o],[223.7+o,-30.1-o],[223.7+o,-36.1-o],[192.5-o,-36.1-o]];
const bv=(P,h,lv,k,wall,more)=>({ring:flat(P),kind:4,lv,h,k,sd:.2,wall,shape:0,one:'pushkin64',...more}),strip=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const DOORS=[204.6,217.4,230.5];
// ---------------------------------------------------------------- the corner house: blind walls of beige tiles, a green drum at the crossing
const TILES='#d2c193',GREEN='#1d6a52',DRUM=[156.3,-15.2,2.25],cv=(P,h,lv,k,wall,more)=>({ring:flat(P),kind:4,lv,h,k,sd:.4,wall,shape:0,one:'dostyk35',...more});
const cut=(P,m=4.8)=>P.flatMap((p,i)=>{const q=P[(i+1)%P.length],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/m);return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])});
const round=([a,b,r],n=16)=>Array.from({length:n},(_,k)=>[a+Math.cos(k*Math.PI*2/n)*r,b+Math.sin(k*Math.PI*2/n)*r]);
// the round café on the forecourt
const CAFE=[96.2,-50.4,6.4];

const HIP=(wall,roof,more)=>five('brick',{wall,roof,shape:1,h:17,...more});
export const houses=[
 [...at(45.5,4),{gone:true}],[...at(58,8),{lv:1,kind:4,k:5,sd:.5,wall:'#59666a',h:5.2,shape:0,bare:true}],[...at(28,16),{lv:3,kind:4,k:12,sd:.4,wall:'#a3a19d',h:12.4,shape:0,bare:true}],
 [...at(177.5,35),{lv:12,kind:4,k:0,sd:.5,wall:'#bfae97',h:38.9,shape:0}],
 [...at(210,27),five('panel',{wall:'#b3a898',plinth:'#6d655c',h:16.9,shape:0})],
 [...at(170,59),five('panel',{wall:'#bdb4a4',h:16.9,shape:0})],
 [...at(226,-22),{gone:true}],[...at(166,-28),{gone:true}],[...at(96,-50),{gone:true}],
 // unseen: roofs from above, walls guessed
 [...at(252,50),HIP('#c0ab8c','#a8363a',{sd:.5})],[...at(303.5,80),HIP('#b5a596','#a9b6ba')],[...at(392.5,80),HIP('#c9bb9d','#a4b3b8',{sd:.5})],[...at(350,22),HIP('#ad957e','#b9bfc0')],
 [...at(370,-22),{lv:4,kind:4,k:1,sd:.4,wall:'#cbbfa6',h:14,shape:1,roof:'#69503f'}],[...at(390,-60),{lv:4,kind:8,k:1,sd:.3,wall:'#c6b594',h:14,shape:1,roof:'#69503f'}],
 // the consistory: two storeys of cream plaster in a timber frame painted grey; and its neighbour on Pushkin street, cream with a dark roof
 [...at(332,-34),{lv:2,kind:4,k:1,sd:.5,wall:'#d8c39c',h:9.4,shape:1,roof:'#bdbbb2',plinth:C('#b9ae9b'),bare:true}],[...at(304,-66),{lv:2,kind:4,k:8,sd:.5,wall:'#d8d3c4',h:8,shape:1,roof:'#4c4a47'}],
 // nine storeys of pale panels with white balconies, seen from the crossing over the forecourt
 [266.8,845.3,{lv:9,kind:3,k:2,sd:.7,wall:'#c6c3ba',h:29.4,shape:0}]];
export const build=[
 vol(SLAB,rect(-SA,SA,-SB,SB),SH,9,7,PANEL,{sd:.96,bare:true,far:{k:5,lv:9,h:SH,wall:'#8d9a95'}}),
 ...COLS.map(u=>vol(SLAB,rect(u,u+5.2,SB-1,SB+.16),1+FH*7,7,5,GLASS)),vol(SLAB,rect(49.2-SA,62.3-SA,SB-1,SB+.16),1+FH*8,8,5,GLASS),
 bv(BODY,BH,11,0,BRICK,{far:{k:0,lv:11,h:37,wall:BRICK}}),bv(FOOT,10.6,3,1,TRAV,{sd:.8,entrances:DOORS.map(a=>at(a,-13.4))}),
 bv(strip(213.6,224.8,-15,-13.28),BH+1,11,6,'#d9d7cf'),...[[198.7,210.5],[224.8,236.6]].flatMap(([p,q])=>[bv(strip(p,q,-15,-13.32),BH+.6,11,0,BRICK),bv(strip(p,q,-15,-13.24),10.6,3,0,TRAV,{sd:.5})]),
 bv(strip(195,222,-35,-37.4),1+3.2*10,10,12,'#d8d5cb'),bv(strip(225.5,244.5,-29,-31.4),1+3.2*10,10,12,'#d8d5cb'),
 cv(cut([[173.6,-12.9],[157,-12.9],[159.5,-20.6],[159.5,-39.7],[173,-39.7]]),19.5,5,4,TILES,{far:{k:12,lv:5,h:19.5,wall:TILES}}),
 cv(strip(159.34,162,-21,-39.6),17,5,12,'#c9bfae'),cv(strip(171,173.2,-22,-39.6),17,5,6,TILES),cv(round(DRUM),20.2,5,4,GREEN),
 {ring:flat(round(CAFE,20)),kind:4,lv:2,h:8,k:12,sd:.4,wall:'#c08a35',shape:0,one:'cafe40'},{ring:box(89.4,96,-56,-44.9),kind:4,lv:1,h:5.6,k:8,sd:.4,wall:'#cbb78c',shape:0,one:'cafe40'}];
export const fronts=[door(at(200.4,-13.4),5),door(at(260.3,-21.5),11),door(at(211.4,21),4),door(at(194.6,21),31),door(at(159.4,-30),5),door(at(92.6,-44.9),2)];

// ---------------------------------------------------------------- ground: the paving before the shops of number 25
export const inlay=[[2,R([[190.4,15],[231.8,15],[231.8,21.1],[190.4,21.1]])]];

// ---------------------------------------------------------------- planting: blue spruces in the beds of the forecourt and before the brick house, old trees on the lawn of the walk
const e='elm',k='oak',s='street';
export const trees=[
 [98.6,-16.2,10.4,3],[94.7,-16.9,12.1,3],[90.4,-16.1,11.2,3],[86.9,-17.2,9.3,3],[82.3,-16.4,12.6,3],[78.2,-16.9,10.8,3],[74.4,-16.2,8.4,3],
 [96.8,-35.4,9.6,3],[92.1,-34.6,11.8,3],[88.2,-35.7,8.9,3],[83.4,-34.9,12.3,3],[78.7,-35.5,10.2,3],[75,-36.4,7.6,3],
 [100.6,11.4,8.2,3],[96.2,12.4,11,3],[79.4,11.3,9.8,3],[75.6,12.2,11.7,3],[96.6,3.7,9.1,3],[79.8,3.9,10.6,3],[74.9,4.2,8,3],
 [195.4,9.6,8.2,3],[189.2,10.8,6.9,3],[200.3,-6.9,9.2,3],[213.4,-6.1,7.4,3],[222.7,-7.2,10.3,3],[238.8,-6.3,11.2,3],[242.9,-7.4,8.1,3],[254,-6.2,9.7,3],
 [212.2,8.3,9.4,e],[221.8,9.9,12.2,s],[232.6,10.6,13.4,k],[245.1,8.6,11.6,e],[252.2,10.7,14.1,k],[219.4,12.6,1.6,4],[226,12.4,1.3,4]].map(([a,b,h,t])=>[...at(a,b),h,t]);

// ---------------------------------------------------------------- lamps, benches, railings
export const lamps=[...[[200.4,5.7],[226.8,5.6],[254.6,5.8]].map(p=>streetLamp(at(...p),DOWN,1)),
 ...[[104.2,-13.2],[104.4,2.8],[91,9.9],[70.4,10],[297.6,5.1],[316.2,-3.4],[334.6,5.2],[355.4,-3.5],[375.2,5.1],[395.6,-3.4]].map(p=>streetLamp(at(...p),DOWN,0))];
const seats=[[208.6,3.7],[223.4,3.7],[247.6,3.7],[293.4,-2.1],[301.8,3.7],[311.2,3.7],[323.6,-2.1],[330,3.7],[343.8,3.7],[362.4,-2.1],[368.6,3.7],[387.2,3.7],[391,-2.1]];
export const things=[...seats.map(([a,b],i)=>bench(at(a,b),b>0?SOUTH:NORTH,i%5===2?'bench_cast':'bench')),...[1,4,7,9,11].map(i=>bin(at(seats[i][0]+1.7,seats[i][1]),SOUTH))];
/** pillars of stone with iron between them before the garden of the brick house, open at the two paths */
const PILLARS=[[195.4,202.6],[206.6,228.4],[232.4,261.4]];
export const fences=[...PILLARS.map(([p,q])=>fence(R([[p,-3.4],[q,-3.4]]),5,1.4)),
 fence(R([[206.8,4.9],[237.4,4.9]]),0,.6),fence(R([[241.4,4.9],[262.2,4.9]]),0,.6),fence(R([[17.4,1.6],[17.4,-55.2],[38,-55.2]]),0,1.3),
 // solid only, drawn below: the two boxes of the guards
 fence(R([[185.9,-14.4],[187.9,-14.4]]),5,2.4),fence(R([[99.7,-12],[101.3,-12]]),5,2.4)];

// ---------------------------------------------------------------- parked cars in the bays and the lines between them
const row=(a0,b,free)=>free.map(i=>[...at(a0+i*2.6,b),...(i%4===1?N.map(v=>-v):N)]);
export const cars=[...row(75.6,-21.6,[0,1,3,4,5,7,8]),...row(75.6,-29.6,[1,2,5,6,8]),...row(165.4,7.8,[0,1,2,4,5,6]),...[-46,-48.8,-54.2].map(b=>[...at(62.4,b),...U])];
const bays=(a0,b,n)=>Array.from({length:n+1},(_,i)=>[...at(a0+(i-.5)*2.6,b),...N,5,.1]);
export const marks=[...bays(75.6,-21.6,9),...bays(75.6,-29.6,9),...bays(165.4,7.8,7)];

// ---------------------------------------------------------------- what stands out of the walls
const W0=(h,l,r)=>[...at(...h),...at(...l),...at(...r)],B0=[226,-22],T0=[177.5,35],K0=[332,-34];
const WALL={five:W0([210,27],[232.8,21],[188.7,21]),long:W0([350,22],[399.1,15.3],[297.2,15.3]),east:W0(T0,[166.8,27],[166.8,32.4]),
 n1:W0(B0,[192.5,-13.6],[198.7,-13.6]),n2:W0(B0,[236.6,-13.6],[260.2,-13.6]),front:W0(B0,[192.34,-13.44],[260.36,-13.44]),brown:W0(B0,[198.7,-13.32],[210.5,-13.32]),white:W0(B0,[213.6,-13.28],[224.8,-13.28]),blue:W0(B0,[224.8,-13.32],[236.6,-13.32]),brown0:W0(B0,[198.7,-13.24],[210.5,-13.24]),blue0:W0(B0,[224.8,-13.24],[236.6,-13.24]),
 west:W0(B0,[260.2,-13.6],[260.2,-38.8]),end:W0(B0,[192.5,-36.1],[192.5,-13.6]),s1:W0(B0,[260.2,-38.8],[246.2,-38.8]),s2:W0(B0,[246.2,-30.1],[223.7,-30.1]),s3:W0(B0,[223.7,-36.1],[192.5,-36.1]),
 tiles:W0([166,-28],[157,-12.9],[173.6,-12.9]),kn:W0(K0,[318.9,-25.8],[345.8,-25.8]),ke:W0(K0,[318.9,-42.8],[318.9,-25.8]),kw:W0(K0,[345.8,-25.8],[345.8,-42.8]),ks:W0(K0,[345.8,-42.8],[318.9,-42.8])};
const WHITE=C('#d6d3ca'),STONE=C('#cdbf9f'),RED=C('#9a4030'),BROWN=C('#5a3c2a'),TIMBER=C('#6b4a33'),METAL=C('#8e9191'),IRON=[.025,.027,.03],GREENC=C(GREEN);
export function draw(kit){
 const{S,X,Z,here,y,rod,hash}=kit,{wall,floor}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the slab: pale piers between the glass, a blind band on top, the grey roof over the lobby
 {const K=pen(kit,SLAB);if(K){const F=K.side(0,SB),pale=C('#c9c7c1'),glass=C(GLASS).map(v=>v*.6);
  // the site falls four metres to the north, the floor does not: piers and glass go on down to the ground there. low(b) = the ground before the wall over the floor
  const low=(b,a=53)=>{const p=at(a,b),q=[p[0]-X,p[1]-Z];return y(...p)-K.H.y(q[0],q[1],0)};
  for(const u of COLS){const h=Math.min(-.1,low(63.4-SA-u-2.6));F.B(S.trim,u-1.1,u-.1,h-.5,1+FH*7,.34,pale,false);
   if(h<-.9){const n=Math.max(1,Math.round((-h-.3)/1.6)),s=(-h-.3)/n;for(let i=0;i<2;i++)for(let j=0;j<n;j++)F.G(u+i*2.6,u+i*2.6+2.6,h+.3+j*s,h+.3+(j+1)*s,.18,glass,false)}}
  for(const u of[45.4,62.5,110.2])F.B(S.trim,u-SA,u-SA+(u>100?.9:3.6),Math.min(0,low(63.4-u))-.5,SH-1.6,.3,pale,false);
  for(const[i,d,l]of[[0,SB,SA],[1,SA,SB],[2,SB,SA],[3,SA,SB]])K.side(i,d).B(S.trim,-l-.12,l+.12,SH-1.6,SH+.5,.14,pale,true,false);
  // the lobby has a floor of its own, lower than that of the slab
  const q=at(58,8),E=floor(q[0]-X,q[1]-Z);if(E){const x=q[0]-X,z=q[1]-Z,h=E.a+E.gx*x+E.gz*z+5.1-K.H.y(x,z,0),f=K.side(0,SB+10.9),m=55.9-SA;f.B(S.met,m-21,m+21,h,h+1,2.6,METAL);
   for(let i=0;i<8;i++){const u=m-19.6+i*5.6;f.B(S.met,u-.2,u+.2,low(63.4-SA-u,64)-.3,h,.24,METAL,false)}}}}
 // ---- the tower: white rounded loggias on its corners, hollow ones in the east wall
 for(const P of[[[176,22.7],[170.8,22.7],[170.4,24.6],[169.7,26],[168.5,26.7]],[[187,26.6],[185.6,26],[185,24.6],[184.7,22.9],[179.7,22.7]],[[168.1,43.6],[169.5,44.5],[170.4,47.4],[176.1,47.5]],[[179.4,47.4],[184.8,47.6],[185.1,46.1],[185.7,45],[187,44]]])bentLoggias(kit,at(...T0),R(P),{floors:11,h0:3.86,fh:37.9/12});
 {const W=wall('east');if(W)for(let i=1;i<12;i++){const h=.7+i*37.9/12;W.B(S.trim,2.7,h+1.45,.02,2.7,2.5,.05,[.05,.045,.04]);W.B(S.trim,2.7,h+.45,.09,2.8,1.05,.18,C('#c5b49c'))}}
 // ---- glazed loggias of number 25 over its shops, balconies the tenants built on to Valikhanov 86
 {const W=wall('five');if(W)[[6.2,5.8],[17,3.2],[27.4,6.1],[38,5.4]].forEach(([u,w],i)=>loggiaStack(kit,W,u,w,{h0:3.9,floors:4,fh:3.18,depth:1.15,seed:i*3+1,color:C(['#bdb3a2','#a99a86','#c4bbab','#b2a591'][i])}))}
 {const W=wall('long');if(W)[[383,3.8,5],[361,3.6,2],[342.4,3.4,5],[332,4.6,3],[315,4,5],[304.4,2.8,1]].forEach(([a,w,n],i)=>loggiaStack(kit,W,399.1-a,w,{h0:.75,floors:n,fh:3.2,depth:1.35,seed:i*5+2,color:C(['#b7a78f','#cfcabd','#a5917a','#c0b49f','#d0c8b6','#8fa0a6'][i])}))}
 // ---- the brick house
 {const W=wall('front');if(W){const O=192.34,part=(a,b,h,d,o,H,c)=>W.B(S.trim,(a+b)/2-O,h,o,b-a,H,d,c);
   for(const[a,b]of[[192.2,213.5],[224.9,260.5]])part(a,b,10.6,.3,.17,.36,WHITE);for(const[a,b]of[[192.3,198.6],[202.4,202.5],[206.7,215.3],[219.5,228.4],[232.6,260.4]])part(a,b,-.3,.2,.12,1.7,C('#94645a'));
   for(const a of[196.1,240.6,243.8,250.2,253.3,259.7])W.B(S.trim,a-192.34,(10.8+BH-2)/2,-.06,.5,BH-12.8,.26,WHITE);
   // a frame of stone round every entrance
   for(const a of DOORS){const u=a-192.34;for(const g of[-1,1])W.B(S.trim,u+g*1.95,1.1,.4,.8,4.8,.8,STONE);W.B(S.trim,u,3.95,.45,5,.95,.95,STONE);W.B(S.trim,u,4.5,.5,5.4,.2,1.15,WHITE)}}
  for(const[n,glass]of[['blue',[.07,.105,.165]],['brown',[.13,.085,.06]]]){const V=wall(n);if(!V)continue;towerFront(kit,V,{lv:11,h:BH,from:3,bays:[[V.L/2,3.6]],glass,band:n==='blue'?C('#4f5d6b'):BROWN});
   for(const u of[.5,V.L-.5])V.B(S.trim,u,(10.8+BH)/2,.06,.42,BH-10.8,.16,WHITE);{const Q=wall(n+'0');Q.B(S.trim,Q.L/2,7.1,0,4.6,5.2,.06,STONE);archWindow(kit,Q,Q.L/2,5.5,7,1.6,{glass:[.07,.055,.05],stone:STONE})}
   tinGable(kit,V,{depth:4,eave:BH+.55,top:BH+3.6,over:.35,color:RED,face:C(BRICK).map(v=>v*.92),rim:WHITE})}
  {const V=wall('white');if(V){V.B(S.trim,V.L/2,8.6,0,5.6,8.9,.06,STONE);archWindow(kit,V,V.L/2,5.4,9.2,2.1,{glass:[.075,.055,.045],stone:STONE,bars:3});V.B(S.met,V.L/2,(13.4+BH-1)/2,.12,.62,BH-14.4,.26,BROWN);
   tinGable(kit,V,{depth:4,eave:BH+.95,top:BH+4,over:.2,color:C('#4a5f7d'),face:C('#53688a'),rim:WHITE})}}
  for(const n of['n1','n2','west','end','s1','s2','s3']){const V=wall(n);if(V)mansard(kit,V,{eave:BH-.4,top:BH+2.6,color:RED,ends:n==='n1'?[1,0]:n==='n2'?[0,1]:[1,1]})}
  {const V=wall('west');if(V)towerFront(kit,V,{lv:11,h:BH,from:3,bays:[[V.L*.42,3.4]],glass:[.07,.10,.155],band:C('#4f5d6b')})}}
 // ---- the corner house: a thick green pipe for a cornice, strips of glass, four boxes of cold air, the green porch beside the drum
 {const W=wall('tiles');if(W){const g=[.03,.06,.055];W.B(S.gl,2.6,10.6,.08,1.1,14,.16,g);W.B(S.gl,11,10.4,.08,1.3,15,.16,g);for(const u of[6,8.2])for(const h of[7.3,8.5]){W.B(S.met,u,h,.4,1.9,.95,.6,[.5,.5,.47]);for(const q of[-.46,.46])W.B(S.met,u+q,h,.72,.66,.66,.04,IRON)}
   W.B(S.trim,3.4,4,1.2,3.8,1.15,2.4,GREENC);W.B(S.gl,3.2,1.2,.1,2.6,4.4,.2,[.04,.05,.05]);for(let h=1.4;h<19;h+=1.2)W.B(S.trim,W.L/2+3,h,.012,W.L-6.4,.035,.03,C('#a89a74'));
   const E=floor(at(166,-28)[0]-X,at(166,-28)[1]-Z),p=(a,b,h)=>{const[x,z]=at(a,b);return[x-X,E.a+E.gx*(x-X)+E.gz*(z-Z)+h,z-Z]};
   for(const[a,b]of[[[156.3,-12.9],[173.8,-12.9]],[[157.6,-17.6],[159.6,-39.9]]])rod(S.trim,p(...a,19.5),p(...b,19.5),.62,GREENC);
   const q=round([DRUM[0],DRUM[1],DRUM[2]+.25],14);q.forEach((v,i)=>rod(S.trim,p(...v,19.6),p(...q[(i+1)%14],19.6),.55,GREENC))}}
 // ---- the consistory: posts, two rails with short studs between the storeys, a frame round every window, wide eaves, two small roofs over the doors of the yard
 const STAIN=C('#c6b89d');
 for(const n of['kn','ke','kw','ks']){const W=wall(n);if(!W)continue;const m=Math.floor((W.L-.9)/3),bw=(W.L-.9)/m,x=i=>.45+i*bw,
  put=(u,h,w,t,d=.1)=>{const r=hash(u*3.1+n.charCodeAt(0),h*2.3,91),c=TIMBER.map(v=>v*(.84+.3*r));W.B(S.trim,u,h,.03,w,t,d,c);
   const o=d/2+.036,vert=t>w;if(vert){const g=hash(u,h,92);W.B(S.trim,u+g*w*.2,h,o,w*.16,t*.87,.012,c.map(v=>v*.68))}else{const g=hash(u,h,92);W.B(S.trim,u,h-g*t*.16,o,w*.97,t*.2,.012,c.map(v=>v*.68))}};
  for(let i=0;i<=m;i++)if(i===0||i===m||i%2===0)put(i===0?.17:i===m?W.L-.17:x(i),4.75,.34,8.7,.16);
  for(const h of[4.1,5.05])put(W.L/2,h,W.L,.24,.13);for(let i=0;i<m;i++){put(x(i)+bw*.5,4.58,.2,.8);
   for(const f of[0,1]){if(n==='ke'&&i===2&&!f)continue;const c=x(i)+bw/2,h=2.295+f*4.2;for(const g of[-1,1])put(c+g*.76,h,.2,2.34);for(const g of[-1,1])put(c,h+g*1.08,1.72,.2)}}
  // rain and damp streaks of an old plaster wall, soft brown on the cream
  for(const[u,w,h1] of [[W.L*.18,.9,7.6],[W.L*.62,.65,8.1],[W.L*.84,.8,6.8]])wallStain(kit,W,u,h1*.35,h1,w,STAIN,95,18,.018);
  for(const[u,w] of [[W.L*.3,1.4],[W.L*.72,1.1]])wallStain(kit,W,u,.1,1.5,w,STAIN,18,105,.016);
  W.B(S.trim,W.L/2,9.2,.5,W.L+2,.2,1.1,C('#cfc6ae'));if(n==='ke')for(const u of[2.1,8.6])awning(kit,W,u,2.4,3.2,1.3,BROWN)}
 // ---- the band of the café, the garden of the brick house, the guards' boxes
 for(const[p,q]of PILLARS)pillarFence(kit,at(p,-3.4),at(q,-3.4));
 for(const[a,b]of[[247.4,-6.6],[208.8,-6.9]])turned(place(a,b),[[1.75,0],[1.75,.42],[1.42,.42],[1.42,.05]],C('#a97b6d'),14);
 guardBooth(place(186.9,-14.4));raisedBoom(place(185.1,-12.6),C('#c9501e'));guardBooth(place(100.5,-12),{wall:C('#d3d1c9'),roof:C('#a9b4b0'),size:1.7});raisedBoom(place(100.2,-9.6,90),undefined,undefined,1);
}
