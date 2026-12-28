// Zone republic: Satpaev street from Dostyk (x 330) west to Nazarbaev avenue and Republic Square (x -345). Outlines, addresses and storeys come from OpenStreetMap; looks from pictures that were only looked at: KartaView drive 6315993
// (November 2022, rides west, so the north side is close and the south side far) and a panorama of the crossing on Wikimedia Commons. Houses no picture shows are not listed.
// Written by x along the street and metres from the middle between its two carriageways, + = south, uphill. Format: README.md here, tools: republic-parts.js.
import {P,HALL} from './kit.js';import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,road,tools} from './republic-parts.js';
const R=road([[2146,-339],[2151.5,-231],[2167,-83],[2169,-64],[2175,0],[2178.5,41],[2188,132],[2194,189],[2199.5,222],[2202,255],[2207,286],[2216,328],[2222,355]]);
/** a point of the street: x along it, o metres to the south of its middle */
export const at=(x,o)=>{const[z,q]=R.at(-x,o);return[-q,z]};

// ---------------------------------------------------------------- houses
const PANEL='#c3c3be',BEIGE='#cdbb97';
export const houses=[
 // the north side: a dark modern hall below the street, the pink house behind the cafes, the institute with its screens of stone, the long house that turns the corner in a curve
 [169,2110,{lv:2,kind:4,k:4,sd:.5,wall:'#41464b',h:9.4,shape:0}],[25,2118,P(4,'#d3a594',.5,{h:14.4,shape:1,roof:'#a9adb0'})],[-101,2145,{lv:4,kind:8,k:8,sd:.5,wall:'#c9bda6',h:16,shape:1,roof:'#93a5b1'}],[-62,2131,{lv:3,kind:8,k:8,sd:.5,wall:'#c9bda6',h:11,shape:0,pass:true}],[-50,2100,{lv:4,kind:8,k:8,sd:.5,wall:'#c9bda6',h:14.4,shape:1,roof:'#93a5b1'}],
 [-250,2172,{lv:6,kind:4,k:0,sd:.8,wall:BEIGE,h:20.6,shape:0,shops:2}],
 // the south side: panel houses behind old trees
 [157,2203,{lv:5,kind:3,k:0,sd:.8,wall:PANEL,h:16.9,shape:0}],[51,2214,{lv:4,kind:3,k:0,sd:.8,wall:PANEL,h:13.8,shape:0}],[-83,2224,{lv:5,kind:3,k:0,sd:.8,wall:PANEL,h:16.9,shape:0,shops:2}]];
/** not on the map: two cafes under steep roofs before the pink house */
export const build=[[-19,3,2132.5,2139.5],[28,47,2131.5,2137.5]].map(([a,b,c,d],i)=>({ring:[a,c+1.6,a,d+1.6,b,d,b,c],kind:1,lv:1,h:3.1,k:15,sd:.2,wall:i?'#6b4636':'#8a6a4c',shape:i?1:2,roof:i?'#4b352c':'#5b4434'}));

// ---------------------------------------------------------------- the ground and what stands on it
/** the front of the long house: a point u metres west of its eastern corner, o metres before the wall */
const front=(u,o)=>{const l=Math.hypot(109.3,9.9),c=109.3/l,s=9.9/l;return[-196-c*u+s*o,2169.2+s*u+c*o]};
/** garden walls before it: from, to, height, look: 0 grey stone, 1 white brick with piers */
const WALLS=[[4,20,1,0],[25,33,.9,1],[36,50,.9,1]];
/** the round corner: middle of the curve, its garden fence */
const BEND=[-308,2146.5],CURVE=k=>[BEND[0]+Math.cos(k)*36.8,BEND[1]+Math.sin(k)*36.8],K0=1.86,K1=2.86;
const HEDGE=[[-52,-88],[-96,-150]];
export const fences=[...WALLS.map(([a,b,h])=>({kind:5,h,P:[r2(front(a,5)),r2(front(b,5))]})),{kind:5,h:1.2,P:Array.from({length:8},(_,i)=>r2(CURVE(K0+(K1-K0)*i/7)))},...HEDGE.map(([a,b])=>({kind:2,h:.95,P:[r2(at(a,-20.2)),r2(at((a+b)/2,-20.2)),r2(at(b,-20.2))]}))];
/** the middle is painted asphalt in life, nothing grows there */
export const clear=[Array.from({length:25},(_,i)=>316-i*23).flatMap(x=>[r2(at(x,-4.4))]).concat(Array.from({length:25},(_,i)=>-236+i*23).map(x=>r2(at(x,4.4))))],ground=[],cars=[],lamps=[];
export const asphalt=clear;
/** the hatching between the carriageways, by the drive and the satellite picture: a stripe every 2.2 m leaning back to the south, a solid line on both sides; it stops at the two crossings */
export const marks=[[-198,51],[84,306]].flatMap(([x0,x1])=>{const M=[],c=x=>x>240?(240-x)*.026:0,line=(a,b,w)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);M.push([+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),(b[0]-a[0])/l,(b[1]-a[1])/l,l,w])};
 for(let x=x0+1;x<x1-1;x+=2.2)line(at(x-.8,c(x)-1.5),at(x+.8,c(x)+1.5),.4);const n=Math.round((x1-x0)/6),q=(x1-x0)/n;for(let i=0;i<n;i++)for(const o of[-1.6,1.6]){const x=x0+i*q;line(at(x,c(x)+o),at(x+q,c(x+q)+o),.14)}return M});
/** planted by the pictures and tried on the ground of the tiles: x, z, height, kind */
const e='elm',o='oak',s='street',w='birch';
export const trees=[
 [-202.8,2172.2,8,3],[-206.7,2172.8,7,3],[-211.2,2173,8.5,3],[-217.7,2173.8,6.5,3],[-236.6,2175.5,6,3],[-240.6,2175.6,6.5,3],[242.7,2132.9,14.3,e],[243,2127.3,14.3,s],[253.1,2125.6,11.8,e],[262.8,2126.2,12.6,e],[282.9,2122.6,12,e],[312,2122,11.7,e],[110.3,2146.3,12.4,o],[126.1,2144.6,9.7,o],
 [165.4,2140.1,11.9,3],[173.8,2139.4,13.7,o],[181.7,2138.5,12.7,o],[190.2,2137.9,13.1,o],[198.4,2137.2,12.6,3],[216.8,2135.4,11.7,o],[224.5,2134.4,12.5,3],[111.3,2138.5,8.4,w],[118.7,2138.6,8.4,w],[130.9,2137.5,9,w],[142.4,2136.6,7.9,o],[152.8,2135.2,7.3,o],[163.8,2134,10.3,o],[175.6,2133.2,9.8,o],
 [186,2131.8,7.5,w],[197.9,2131,7.4,o],[208,2129.5,9.5,w],[219.9,2128.7,7.9,o],[233.2,2127.8,8,o],[-27.5,2153.6,11.8,e],[-16.2,2152.9,11.8,e],[-8.3,2151.5,12.6,e],[1.7,2150.7,13,e],[11.6,2149.7,10.1,e],[22.2,2149.1,13.9,e],[31.1,2147.6,13.7,e],[42.2,2147.2,13,e],[-173.1,2167.1,16.3,s],
 [-103.9,2161.7,14.5,s],[-87,2159.9,16,e],[-62.6,2156.8,14.8,s],[251.5,2164.1,15.9,e],[263.1,2163.3,16.4,s],[316.3,2162.7,14.6,e],[157.8,2181.9,14,e],[191,2178.5,11.8,e],[201.2,2177,11.1,e],[224,2175,12.2,e],[233.7,2174,12.4,e],[-11.8,2190.4,15.7,e],[-117.7,2207.7,10.2,o],[-104.6,2205.1,13.6,e],
 [-96.1,2205.2,9.9,e],[-74.2,2202.9,11,o],[-63,2201.8,13.5,e],[-51.4,2200.9,10.9,e],[-41.9,2199.5,10.7,o],[-30.7,2198.4,13.7,e],[-20.9,2197.3,9,o],[-9.9,2196.4,11,o],[3.2,2194.7,13.5,o],[15.8,2193.3,13.9,o],[35.5,2191.3,11.8,e],[-326.1,2231.3,10.8,w],[-306.9,2226.8,10.5,w],[-295.9,2224.6,9.6,o],
 [-285.6,2222.5,13.8,o],[-276.9,2221.1,13.9,w],[-257.9,2218.7,13.3,w],[-229.3,2214.9,11.3,e],[-217,2214.1,9.7,w]];
export const boards=[[-3,-14.6,265,5,1],[-57,-13.6,265,2,1],[214,-15.6,265,6,1]].map(([x,d,a,q,k])=>[...r2(at(x,d)),a,q,k]);
export const masts=[[54,-14,265,6],[-311,-10.8,257,6]].map(([x,d,a,l])=>[...r2(at(x,d)),a,l]);

// ---------------------------------------------------------------- the picture
const BELT=C('#d2c29f'),TERRA=C('#a8705a'),GREY=C('#8f8d88'),SCREEN=C('#c4bba9'),BLUE=C('#7f9fb8'),RED=[.55,.02,.02],LIGHT=[.95,.62,.2];
export function draw(kit){const{S,X,Z,here,y,box:B,rod}=kit,{post,loc,quad,house,ring,wall,faces}=tools(kit),south=(x,z,N)=>N[1]>.8;
 // ---- the dark hall: panels of two greys, a band of glass, a white box on the roof; before it a white parapet, steps from the pavement down to the door, red tulips
 {const F=faces(169,2110,8,(x,z,N)=>N[1]>.8&&z>2100||N[0]>.8&&x>200);for(const W of F){const n=Math.round(W.L/5.4),b=W.L/n;for(let i=0;i<n;i++)for(const[h,hh]of[[5.1,2.2],[7.4,2.3]]){const r=kit.hash(i,h*9,81);W.B(S.met,(i+.5)*b,h+1.1,.06,b-.06,hh-.06,.12,r<.3?[.1,.11,.12]:r<.7?[.045,.05,.055]:[.06,.066,.072])}W.G(.5,W.L-.5,.5,4.4,[.07,.09,.11],.12);for(let u=1;u<W.L;u+=2.7)W.B(S.met,u,2.4,.18,.08,4.1,.1,DARK);W.B(S.met,W.L/2,4.75,.5,W.L,.5,1,[.05,.054,.06])}
  const H=house(169,2110);if(H){const c=[186,2092],p=[c[0]-X,H.y(c[0]-X,c[1]-Z,11.1),c[1]-Z];B(S.trim,...p,.995,-.09,22,3.4,12,WHITE,true)}
  for(let x=110;x<212;x+=6){if(x>168&&x<182)continue;const p=at(x+3,-41.2),q=at(x+4,-41.2);if(here(...p)){const g=loc(p),tx=q[0]-p[0],tz=q[1]-p[1];B(S.trim,g[0],g[1]+.25,g[2],tx,tz,6.02,.9,.35,WHITE);B(S.trim,g[0],g[1]+.55,g[2],tx,tz,.6,1.3,.5,WHITE)}}
  for(let k=0;k<14;k++){const p=at(175,-33-k*.55),q=at(176,-33-k*.55);if(here(...p)){const g=loc(p);B(S.trim,g[0],g[1]+.04,g[2],q[0]-p[0],q[1]-p[1],9,.22,.5,k%2?PALE:[.52,.51,.48])}}
  for(const d of[-4.6,4.6]){const a=at(175+d,-32.8),b=at(175+d,-40.4);if(here(...a)){const g=loc(a,.95),v=loc(b,.95);rod(S.met,g,v,.035,STEEL);for(const t of[g,v]){rod(S.met,[t[0],t[1]-1,t[2]],t,.035,STEEL);post(t[0],t[2],.1)}}}
  for(const[x,d]of[[190,-36.5],[193.5,-38],[197,-36.2],[186.5,-38.4]]){const p=at(x,d);if(!here(...p))continue;const g=loc(p,-.1),h=1.9+kit.hash(x,d,82)*.8;rod(S.met,g,[g[0],g[1]+h,g[2]],.06,[.05,.12,.04]);post(g[0],g[2],.2);for(let k=0;k<8;k++){const a=k*Math.PI/4,b=a+Math.PI/4,P=(t,r,u)=>[g[0]+Math.cos(t)*r,g[1]+h+u,g[2]+Math.sin(t)*r],n=[Math.cos(a+.39),0,Math.sin(a+.39)];quad(S.met,P(a,.08,0),P(b,.08,0),P(b,.55,.5),P(a,.55,.5),n,RED);quad(S.met,P(a,.55,.5),P(b,.55,.5),P((a+b)/2,.42,1.25),P((a+b)/2,.42,1.25),n,RED)}}}
 // ---- strings of lamps along the roof of the cafe
 {const a=[-19,2141.3],b=[3,2139.7],m=[-8,2140.5];if(here(...m)){const Y=y(...m);const p=(q,h)=>[q[0]-X,Y+h,q[1]-Z+.35];for(const[u,h,v,g]of[[a,3.2,m,5.1],[m,5.1,b,3.2]])for(let k=0;k<12;k++){const t=k/12,q=p([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],h+(g-h)*t);B(S.met,...q,1,0,.14,.14,.14,LIGHT,true)}quad(S.trim,p(a,3),p(b,3),p(m,5),p(m,5),[.07,0,.99],C('#b08a5c'));for(let k=0;k<7;k++){const f=(e,h)=>{const u=-8.5+17*(k+e)/7;return[m[0]-X+.997*u,Y+h,m[1]-Z+.25-.073*u]};quad(S.gl,f(0,.85),f(1,.85),f(1,2.55),f(0,2.55),[.073,0,.997],[.5,.36,.14])}}}

 // ---- the institute: a foot of red stone with a balustrade, pale screens cut in ovals over dark glass, blue piers at the eastern end
 for(const W of faces(-101,2145,5,(x,z,N)=>N[1]>.8&&z>2144)){const n=Math.max(1,Math.round(W.L/3.5)),b=W.L/n;W.B(S.trim,W.L/2,1.9,.1,W.L,3.8,.3,C('#8b5b4c'));W.B(S.trim,W.L/2,3.95,.25,W.L,.3,.6,PALE);
  for(let i=0;i<n;i++){const u=(i+.5)*b,p=W.pt(u,0,0)[0]+X;W.G(u-.8,u+.8,1.3,3.1,NIGHT,.28,S.met);if(p>-92){W.G(u-1.2,u+1.2,4.6,14.6,NIGHT,.1);for(let f=0;f<4;f++)W.B(S.trim,u,4.5+f*3.1,.14,b-.5,1,.2,C('#d6cdb8'));W.B(S.trim,i*b+.12,9.6,.25,.5,11.6,.5,BLUE);continue}
   W.G(u-b/2+.2,u+b/2-.2,4.3,15,[.05,.05,.052],.08,S.met);W.B(S.trim,i*b+.05,9.6,.35,.34,11.2,.6,SCREEN);
   for(let f=0;f<5;f++){const c=5.35+f*2.15;for(const g of[-1,1]){const v=u+g*b*.23,N=8,p=(k,r)=>{const a=k*Math.PI*2/N;return W.pt(v+Math.cos(a)*b*.225*r,c+Math.sin(a)*1.06*r,.36)};for(let k=0;k<N;k++)quad(S.trim,p(k,1),p(k+1,1),p(k+1,.68),p(k,.68),W.n,SCREEN)}W.B(S.trim,u,c+1.06,.34,b-.3,.16,.12,SCREEN)}}
  W.B(S.trim,W.L/2,15.6,.35,W.L+.4,.8,.9,C('#d6cdb8'))}
 for(const W of faces(-101,2145,12,(x,z,N)=>N[0]>.8))for(const u of[.4,W.L/3,W.L*2/3,W.L-.4])W.B(S.trim,u,8,.15,.6,15.6,.4,BLUE);

 // ---- the long house: belts of beige under every row of windows, bays that step out, terracotta between them; the belts run on round the corner
 {const H=house(-250,2172),out=(x,z,N)=>N[1]>.75||N[0]<-.6&&x<-325||N[1]>.2&&N[0]<-.2&&x<-305;
  if(H){for(let f=0;f<5;f++)ring(H,S.trim,4.6+f*3.1,5.75+f*3.1,.5,BELT,out);ring(H,S.trim,20.1,21,.75,BELT,out);ring(H,S.trim,18.9,19.2,.6,C('#b7a684'),out);ring(H,S.met,4.1,4.5,.35,DARK,out);for(let f=0;f<5;f++)ring(H,S.gl,5.75+f*3.1,7.7+f*3.1,.1,f%2?[.2,.24,.26]:[.13,.16,.18],(x,z,N)=>N[2]<8&&out(x,z,N),false)}
  const G=(W,a,b)=>{const n=Math.round((b-a)/18.2),q=(b-a)/n;for(let i=0;i<n;i++){const u=a+(i+.5)*q;for(let f=0;f<5;f++){const h=5.8+f*3.1;W.B(S.trim,u,h+.95,.12,4.6,1.95,.14,TERRA);W.G(u-1.5,u-.2,h+.25,h+1.75,NIGHT,.22,S.met);W.G(u+.4,u+1.5,h+.25,h+1.75,NIGHT,.22,S.met);for(const g of[-1,1]){const v=u+g*5.4;if(f<4){W.B(S.trim,v,h-.45,.95,4.6,1.15,1.1,BELT);W.G(v-2.2,v+2.2,h+.2,h+1.95,[.2,.24,.26],1.4,S.gl);for(const s of[-2.25,-.75,.75,2.25])W.B(S.trim,v+s,h+1.05,1.42,.1,1.9,.1,PALE)}}}}};
  const W=wall(-250,2172,-305.3,2179.1,-196,2169.2),V=wall(-250,2172,-349.3,2077.1,-341.6,2150.3);if(W){G(W,1,W.L-1);
   // stone piers of the shops, a long sign, frames of advertising on the roof
   for(let u=2;u<W.L;u+=3.7)W.B(S.trim,u,2.1,.2,.7,4.4,.4,C('#cbbfa6'));for(const[a,b,c]of[[W.L-48,W.L-30,[.03,.05,.12]],[W.L-88,W.L-66,[.5,.03,.02]]])for(let u=a;u<b;u+=2.1)W.B(S.met,u,5.15,.6,1.1,.85,.1,c);
   W.B(S.met,W.L-46,22,-.4,16,1.7,.16,[.02,.13,.1]);W.B(S.met,7,22.8,-.6,8,3.4,.2,[.02,.2,.12]);for(const u of[3.5,7,10.5]){rod(S.met,W.pt(u,20.8,-2.4),W.pt(u,24,-.8),.05,STEEL)}}
  if(V)G(V,1,V.L-1);
  // the blind end wall: an ornament of horns in terracotta
  const E=wall(-250,2172,-196,2169.2,-196.8,2158.4);if(E){const m=E.L/2+1.4;E.B(S.trim,E.L/2,10.4,.05,E.L,20.2,.12,C('#d6c8a8'));for(let k=0;k<6;k++){const h=2.6+k*2.9,b=(u,v,w,hh)=>E.B(S.trim,m+u,h+v,.14,w,hh,.08,TERRA);b(0,0,3.6,.42);b(0,1.45,1.2,.42);for(const g of[-1,1]){b(g*1.6,.7,.42,1.4);b(g*.95,1.4,1.4,.42);b(g*.45,.8,.42,1.1)}}}
  // garden walls, a cafe on leaning posts of light wood
  for(const[a,b,h,k]of WALLS){const n=Math.round((b-a)/2.4);for(let i=0;i<n;i++){const u=a+(i+.5)*(b-a)/n,p=front(u,5);if(!here(...p))continue;const g=loc(p),tx=-.9959,tz=.0902;B(S.trim,g[0],g[1]+h*.42,g[2],tx,tz,(b-a)/n,h*.84+.2,.25,k?WHITE:GREY);B(S.trim,g[0],g[1]+h*.86,g[2],tx,tz,(b-a)/n,.1,.36,k?WHITE:C('#6f6e6b'));const q=loc(front(a+i*(b-a)/n,5));B(S.trim,q[0],q[1]+h*.55,q[2],tx,tz,.42,h*1.25,.42,k?WHITE:GREY)}}
  {const N=9;for(let i=0;i<N;i++){const u=55+i*3.9,p=front(u+1.95,3);if(!here(...p))continue;const Y=y(...p),q=(d,o,h)=>{const v=front(u+d,o);return[v[0]-X,Y+h,v[1]-Z]};rod(S.trim,q(0,4.9,-.1),q(.9,4.9,3.3),.13,C('#c9b48c'));post(q(0,4.9,0)[0],q(0,4.9,0)[2],.25);quad(S.trim,q(0,.5,3.5),q(3.9,.5,3.5),q(3.9,5.2,3.2),q(0,5.2,3.2),[0,1,0],[.12,.09,.07]);quad(S.trim,q(0,.5,3.48),q(3.9,.5,3.48),q(3.9,5.2,3.18),q(0,5.2,3.18),[0,-1,0],[.42,.29,.14]);quad(S.trim,q(0,5,-.15),q(3.9,5,-.15),q(3.9,5,.75),q(0,5,.75),[.09,0,.99],C('#8a5a44'));for(let k=0;k<8;k++){const v=q(k*.49,5.25,3.22);B(S.met,...v,1,0,.1,.1,.1,LIGHT,true)}}}
  // the fence of the curve: a foot of brown stone, posts of beige stone with balls, two beams
  {const n=14,p=i=>CURVE(K0+(K1-K0)*i/n);for(let i=0;i<=n;i++){const a=p(i);if(!here(...a))continue;const g=loc(a);B(S.trim,g[0],g[1]+1.35,g[2],1,0,.34,2.9,.34,C('#c9b99b'));B(S.trim,g[0],g[1]+2.9,g[2],1,0,.5,.16,.5,C('#c9b99b'));B(S.trim,g[0],g[1]+3.12,g[2],.7,.7,.26,.26,.26,C('#c9b99b'));if(i===n)continue;const b=p(i+1),v=loc(b),l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l;B(S.trim,(g[0]+v[0])/2,(g[1]+v[1])/2+.4,(g[2]+v[2])/2,tx,tz,l,1.2,.3,C('#9c7158'));for(const h of[2.45,2.7])rod(S.trim,[g[0],g[1]+h,g[2]],[v[0],v[1]+h,v[2]],.06,C('#c9b99b'))}}}
 // ---- a tall screen on the verge
 {const p=at(-96,-14.8);if(here(...p)){const q=at(-97,-14.8),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),b=(v,u,hh,ww,dd,c)=>B(S.met,p[0]-X-tz*0+tx*v,Y+u,p[1]-Z+tz*v,-tz,tx,ww,hh,dd,c,true);b(0,3.4,7,2.3,.5,DARK);for(const v of[-.27,.27]){b(v,5.4,2.6,2.05,.05,[.02,.04,.25]);b(v,2.5,2.9,2.05,.05,[.62,.63,.65]);b(v*1.06,2,.9,2.05,.05,[.02,.35,.42])}post(p[0]-X,p[1]-Z,.7)}}}
