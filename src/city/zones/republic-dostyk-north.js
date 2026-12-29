// Zone republic: Dostyk avenue from Abai (z 1800) up the slope to Beryozovaya (z 2460): 32 metres of height on 660. Outlines, addresses and most storeys come from OpenStreetMap; looks from pictures that were only looked at:
// KartaView drives 6315993 (November 2022, few leaves), 5986601 (August 2022), 7383977 (June 2023), and Wikimedia Commons for the Palace of Schoolchildren. Between Satpaev and Beryozovaya old trees hide the houses: what no picture shows keeps the general look.
// Written by z along the avenue and metres from its middle, + = east. Format: README.md here, tools: republic-parts.js.
import {M,P,HALL} from './kit.js';import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,road,tools} from './republic-parts.js';
const{at,strip,box4}=road([[303.4,1749.7],[305.6,1770.5],[309.5,1808.8],[316,1888],[325.4,1993.3],[330.1,2048],[336,2114.5],[339.1,2148.8],[340.7,2166.1],[353.1,2297.9],[356.1,2333.1],[361.9,2401.9],[366.7,2452.8],[371.2,2480.3]]);export{at};

// ---------------------------------------------------------------- houses
const GREY='#c3c4c1',SLAB={lv:9,kind:4,k:0,sd:.8,wall:'#b5a692',h:29.4,shape:0},H89={kind:4,k:0,sd:.8,wall:'#a9a497',shape:0},STONE='#c0ad97',WING={lv:4,kind:4,k:4,sd:.5,wall:STONE,h:19,shape:0},PINK='#cbbfb4';
export const houses=[
 // the west side: the white and grey house of the fifties with a turret on the corner, the cream one, the plaster one, the orange one, the hall under a white brow and the block of white pyramids
 [275,1820,{lv:5,kind:4,k:8,sd:.5,wall:GREY,h:17,shape:1,roof:'#978f8b'}],[208,1789,{lv:5,kind:4,k:8,sd:.5,wall:GREY,h:17,shape:1,roof:'#978f8b'}],[270.6,1786,{...HALL(22,GREY),pass:true,shape:0}],
 [280,1881,{lv:4,kind:4,k:8,sd:.5,wall:'#d5c6aa',h:16.4,shape:2,roof:'#8f9296'}],[285,1902,{lv:1,kind:1,k:3,sd:.4,wall:'#cdbd9e',h:4.6,shape:0}],[286,1935,{lv:3,kind:3,k:8,sd:.5,wall:'#cfc6b2',h:11.5,shape:1,roof:'#5f6266'}],
 [283,2005,{lv:4,kind:4,k:4,sd:.5,wall:'#d4552a',h:14.6,shape:0}],[290,2051,{...HALL(7.5,'#d9d3c2'),shape:0}],[296,2091,{...HALL(7.5,'#d9d3c2'),shape:0}],[278,2090,{...HALL(26,'#dcdcd8'),shape:0}],[250,2094,{lv:1,kind:4,k:4,sd:.5,wall:'#d2d1cb',h:5,shape:0}],
 // Dostyk 89: grey concrete, six storeys round the corner, arches over the shops and under the roof; the lower wings behind it
 [316,2214,{...H89,lv:6,h:20,shops:1}],[319,2257,{...H89,lv:6,h:20,pass:true}],[320,2270,{...H89,lv:6,h:20,shops:2}],[279,2190,{...H89,lv:5,h:16.9,wall:'#bdbdb9',shops:1}],[280,2233,{...H89,lv:5,h:16.9}],
 [303,2340,{lv:4,kind:4,k:4,sd:.5,wall:'#d9d9d6',h:13.7,shape:0}],[293,2441,SLAB],[272,2428,SLAB],
 // the east side: the white pavilion on its terrace, the red roof, 108 of plain plaster, the white shop, two slabs in one line on a base of brown stone
 [358,1860,{...HALL(8.4,'#e2e3e2'),shape:0}],[336,1865,{lv:1,kind:1,k:4,sd:.5,wall:'#dedfde',h:4,shape:0}],[359,1837,{...HALL(12,'#b9c6cc'),pass:true,shape:1,roof:'#8fa6b3'}],[348,1919,{lv:3,kind:4,k:8,sd:.5,wall:'#cdb9a3',h:10,shape:1,roof:'#85403a'}],[353,1893,{lv:1,kind:4,k:8,sd:.5,wall:'#cdb9a3',h:4.2,shape:0}],
 [353,1968,P(5,'#b9b2a4',.6,{h:16.9,shape:0,shops:1})],[358,2019,{lv:2,kind:1,k:8,sd:.5,wall:'#dbd9d3',h:7.4,shape:0}],[362,2062,{lv:8,kind:4,k:0,sd:.8,wall:PINK,h:27.4,shape:0}],[363,2100,{lv:10,kind:4,k:0,sd:.8,wall:PINK,h:33,shape:0}],[383,2110,{lv:8,kind:4,k:0,sd:.8,wall:PINK,h:27.4,shape:0}],
 // the Palace of Schoolchildren: two curved wings of stone, a round hall between them, the shaft of the observatory. The dome itself is drawn below
 [436,2363,WING],[480,2403,WING],[486,2262,WING],[455,2310,{lv:3,kind:4,k:8,sd:.5,wall:STONE,h:12.4,shape:0}],[459,2314,{gone:true,pass:true}],[473,2309,{...HALL(17,STONE),shape:0}],[492,2335,{...HALL(30,'#c6b8a6'),shape:0}],[493,2336,{gone:true,pass:true}],[393,2367,{...HALL(20,STONE),shape:0}]];
/** not on the map: the wooden hut of the car park guard */
export const build=[{ring:box4(2405.6,2408,-19.4,-17),kind:4,lv:1,h:2.7,k:15,sd:.2,wall:'#5a3d2c',shape:1,roof:'#4a3a32'}];

// ---------------------------------------------------------------- the ground and what stands on it
/** the white stair up to the terrace of the pavilion: from, to, its two sides, its height */
const STAIR=[1824.5,1845,12.4,16,3.9];
const line=(z0,z1,o0,o1,h)=>({kind:5,h,P:[r2(at(z0,o0)),r2(at(z1,o1))]});
/** the steps of the palace: middle of the upper step, the way down */
const PORCH=[470.6,2341.6,-.93,-.37];
export const fences=[line(STAIR[0],STAIR[1],STAIR[2],STAIR[2],3),line(STAIR[0],STAIR[1],STAIR[3],STAIR[3],3),line(STAIR[1],STAIR[1],STAIR[2],STAIR[3],3)];
/** the firs of the map hide the corner of Dostyk 89, on the pictures it stands free */
export const clear=[strip(2161,2179,-36,-11.5)];export const ground=[];
/** planted by the pictures and tried on the ground of the tiles: x, z, height, kind */
const e='elm',o='oak',s='street',w='birch';
export const trees=[
 [302.5,1966,11.7,3],[303.3,1973.3,9.2,3],[303.7,1980,11.4,3],[304.6,1988,10.7,3],[306.6,2001.8,13.9,e],[307.2,2011.4,12.4,o],[308.5,2022.1,12.7,o],[310.4,2042.3,15.6,e],[312.2,2062.3,15.8,o],[329.7,2184,15.6,s],[330.1,2191.6,18.6,o],[331.4,2201,16,o],[332.6,2215.9,15.6,s],[333,2223.4,15.8,s],
 [334.3,2232.2,16.1,s],[335.4,2241.2,17.8,s],[335.3,2247.5,16.4,s],[338.2,2273.8,15.6,s],[339.7,2289.8,15.2,s],[340.9,2305.3,16.2,s],[341.8,2313.7,15.4,s],[331.4,2263.9,13.8,e],[332.4,2280.3,12.8,o],[334.1,2291.8,14.8,o],[344.2,2341.7,17.1,o],[346,2365.2,15.1,s],[346.9,2375.4,15.2,o],[338.7,2342.8,11.5,w],
 [349.9,2411.3,14.9,s],[350.7,2419.4,14.1,o],[352.1,2435.2,16,o],[347.9,2453.2,12.4,e],[360.2,2233.2,15.2,o],[360.4,2240.4,15,s],[361.9,2249.4,15.1,o],[362.3,2257,16.5,o],[362.6,2264.3,16,s],[363.6,2272.7,16.7,s],[364.7,2281.2,15.2,s],[365.6,2289.3,16.2,o],[366.4,2297.5,15,s],[370.5,2257.8,14.4,3],
 [371.5,2264.4,9.9,e],[372.4,2276.1,13.1,3],[373.4,2282.6,10.2,3],[373.7,2293.5,9.6,3],[375,2310.7,10,3],[370.3,2343.5,16.4,o],[370.9,2351.5,16.2,s],[370.9,2358.5,14.7,s],[373,2375.5,15,s],[373,2382.6,15.8,o],[381.6,2377.9,11.6,3],[381.9,2388.9,9.4,o],[382.4,2396.9,11.3,e],[383.1,2405.5,11.7,o]];
const L=(z,d,k=1)=>[...r2(at(z,d)),d>0?Math.PI:0,k];
/** white balls along the garden before the hall */
export const lamps=[1974,2030,2044,2058,2072,2086].map(z=>L(z,-22.4,0));
export const cars=[];
/** the back of a board shows picture q+3: at Satpaev no picture comes twice, whichever side one sees */
export const boards=[[1988,-11,175,0,1],[2171.5,-11.2,175,6,1],[2171.5,12.4,175,3,1],[2122.5,-18,265,5,1],[2137,15.5,265,4,1],[2262,-11.6,175,7,1]].map(([z,d,a,q,k])=>[...r2(at(z,d)),a,q,k]);
export const masts=[[2322,-9.6,175,5]].map(([z,d,a,l])=>[...r2(at(z,d)),a,l]);

// ---------------------------------------------------------------- the picture
const GOLD=[.5,.34,.07],TEAL=C('#4f8a78'),BASE=C('#97786a'),CREAM=C('#d9d3c2'),SHAFT=C('#c6b8a6'),FIN=[.5,.5,.49],BRONZE=[.17,.145,.11];
const GANTRY=[[2104,10.6],[2174,9.7]],BINS=[[2022,-11.2],[2066,-11.2],[2352,-12.8],[2230,-12.8]];
/** posters behind glass by the kerb */
const POSTER=[[1793,-11.4,0],[2184,-11.4,1],[2409,-11.6,2]];
/** stone posts that keep cars off the corners at Satpaev */
const POSTS=[[2128,-11],[2126,-12.6],[2124,-14],[2166.5,-11.6],[2166.5,-13.4],[2166.5,-15.2],[2134,17.8],[2128,13],[2130,14.6],[2132,16.2]];
export function draw(kit){const{S,X,Z,here,y,box:B,rod}=kit,{post,loc,quad,house,ring,wall,drum,faces,arch,gantry}=tools(kit),west=(x,z,N)=>N[0]<-.8,east=(x,z,N)=>N[0]>.8;
 // ---- the house of the fifties: a green foot, pale piers, arches over the uppermost windows, small stone boxes along the eaves; near the corner the piers are half columns on grey
 for(const W of faces(275,1820,20,(x,z,N)=>N[0]>.8||N[2]>20&&z<1780&&N[1]<-.8)){const n=Math.round(W.L/4.4),b=W.L/n;W.B(S.trim,W.L/2,.35,.06,W.L,1.5,.14,TEAL);W.B(S.trim,W.L/2,4.7,.15,W.L,.35,.3,WHITE);W.B(S.trim,W.L/2,17,.35,W.L+.6,.6,.9,WHITE);
  for(let i=0;i<n;i++){const u=(i+.5)*b;W.G(i*b+.45,(i+1)*b-.45,5.1,13.1,C('#a9adae'),.05,S.trim);for(const h of[5.8,8.6,11.2])W.G(u-.75,u+.75,h,h+1.7,NIGHT,.09,S.met);arch(W,u,13.7,1.5,1.1,NIGHT,WHITE,.09);W.B(S.trim,i*b+.05,9.1,.12,.7,8.2,.26,WHITE);W.B(S.trim,i*b+.05,17.75,.1,.75,1,.75,WHITE)}}
 {const H=house(275,1820);if(H){const c=[270.6,1786];drum(H,...c,S.trim,3.3,21.9,3.3,22.4,WHITE,4);drum(H,...c,S.trim,1.5,22.4,1.5,24.6,WHITE,10);drum(H,...c,S.trim,2,24.6,2,24.9,WHITE,10);drum(H,...c,S.trim,2,24.9,.01,25.1,PALE,10)}}
 // ---- the cream house: courses of stone below, a red blind; before it a light roof on white leaning posts
 {const W=faces(280,1881,20,east)[0];if(W){for(let h=.6;h<4.2;h+=.72)W.B(S.trim,W.L/2,h,.05,W.L,.56,.1,C('#d9cbb0'));W.B(S.trim,W.L/2,4.5,.15,W.L,.3,.35,C('#e0d4bb'));W.B(S.met,8,3.9,.5,12,.35,1,[.35,.05,.05])}
  const p=at(1889.5,-11.7);if(here(...p)){const q=at(1890.5,-11.7),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),P=(u,h,v)=>[p[0]-X+tx*u-tz*v,Y+h,p[1]-Z+tz*u+tx*v];for(const u of[-4.6,0,4.6])for(const v of[-1.3,1.3]){rod(S.trim,P(u,-.2,v),P(u+.5,2.7,v),.07,WHITE);post(...[0,2].map(i=>P(u,0,v)[i]),.15)}quad(S.trim,P(-5.4,2.7,-1.8),P(5.6,2.7,-1.8),P(5.6,3.3,0),P(-5.4,3.3,0),[0,1,0],CREAM);quad(S.trim,P(-5.4,2.7,1.8),P(5.6,2.7,1.8),P(5.6,3.3,0),P(-5.4,3.3,0),[0,1,0],CREAM);quad(S.trim,P(-5.4,2.68,-1.8),P(5.6,2.68,-1.8),P(5.6,2.68,1.8),P(-5.4,2.68,1.8),[0,-1,0],[.3,.28,.24])}}
 // the shop before the plaster house: a green board over rusticated stone
 for(const W of faces(285,1902,3.5,(x,z,N)=>x>293&&N[0]>.8||x>293&&N[1]<-.8)){W.B(S.met,W.L/2,4.2,.2,W.L+.3,1.1,.3,[.02,.11,.06]);W.B(S.met,W.L/2,4.75,.24,W.L+.4,.1,.36,CREAM)}
 for(const W of faces(286,1935,30,east))for(const u of[W.L*.45,W.L*.72])for(const h of[4.6,7.7]){W.B(S.trim,u,h+.1,.5,3,.16,1.1,PALE);W.B(S.met,u,h+.65,1,3,.9,.06,[.2,.21,.22])}
 // ---- the orange house: white corners and piers that end as chimneys, a white course; steps with dark rails up to its door
 for(const W of faces(283,2005,15,(x,z,N)=>N[0]>.8||N[1]<-.8)){const n=Math.round(W.L/5);for(let i=0;i<=n;i++)W.B(S.trim,Math.min(W.L-.45,Math.max(.45,i*W.L/n)),i%n?7.4:8,.1,.9,i%n?15:16.4,.3,WHITE);W.B(S.trim,W.L/2,4,.12,W.L,.4,.3,WHITE);W.B(S.trim,W.L/2,14.3,.12,W.L,.7,.4,WHITE)}
 {const W=faces(283,2005,20,east)[0];if(W){for(let k=0;k<7;k++)W.B(S.trim,W.L-8,.15*(7-k)/2-.4,.6+k*.42,6,.15*(7-k)+.8,.44,k%2?PALE:[.5,.49,.46]);for(const u of[W.L-11,W.L-5])W.B(S.trim,u,.75,2,.3,2.2,3.4,DARK);W.G(W.L-9.2,W.L-6.8,1.05,3.6,[.3,.2,.08],.2);W.B(S.met,W.L-8,3.9,1.2,5,.2,2.6,DARK)}}
 // ---- the hall: a white brow two and a half metres high leans out over dark glass and piers
 for(const[a,b]of[[290,2051],[296,2091]])for(const W of faces(a,b,5,(x,z,N)=>N[0]>.8||N[1]>.8&&x>295)){W.B(S.trim,W.L/2,6.2,.9,W.L+(W.L>25?0:1.8),2.6,2,CREAM);W.G(0,W.L,.4,4.9,NIGHT,.12);for(let u=2;u<W.L;u+=4.2)W.B(S.trim,u,2.3,.35,.5,5.2,.5,C('#a59c8c'))}
 // ---- the block without windows: white pyramids, three metres each
 for(const W of faces(278,2090,15,()=>true)){const n=Math.round(W.L/2.7),b=W.L/n,m=7,q=18/m;for(let i=0;i<n;i++)for(let k=0;k<m;k++){const u=i*b,h=7.8+k*q,A=W.pt(u,h,.06),E=W.pt(u+b,h,.06),D=W.pt(u+b,h+q,.06),F=W.pt(u,h+q,.06),O=W.pt(u+b/2,h+q/2,.75),t=W.n;for(const[p,r,g,v]of[[A,E,-.75,0],[D,F,.75,0],[E,D,0,1],[F,A,0,-1]]){const s=[W.pt(1,0,0),W.pt(0,0,0)],ax=(s[0][0]-s[1][0]),az=(s[0][2]-s[1][2]),N=[t[0]*.8+ax*v*.6,g*.8,t[2]*.8+az*v*.6],l=Math.hypot(...N);quad(S.trim,p,r,O,O,N.map(e=>e/l),[.69,.69,.67])}}W.B(S.trim,W.L/2,26,.2,W.L+.4,.5,.6,WHITE)}

 // ---- Dostyk 89: bays of loggias between concrete piers, arches over the shops and under the roof
 {const K=C('#b7b1a3'),V=[[316,2214,20],[279,2190,12]];for(const[a,b,min]of V)for(const W of faces(a,b,min,(x,z,N)=>a>300?N[0]>.8:N[1]<-.8)){const n=Math.round(W.L/6.2),q=W.L/n;for(let i=0;i<n;i++){const u=(i+.5)*q;if(a>300){arch(W,u,4.5,4,1,NIGHT,K,.16);for(const g of[-1.2,1.2])arch(W,u+g,16.4,1.9,1.1,NIGHT,K,.16);W.B(S.trim,i*q+.3,11.6,.3,.6,14.6,.75,K)}for(let f=0;f<(a>300?3:4);f++){const h=7.6+f*3.05-(a>300?0:3);W.G(u-1.6,u+1.6,h+.9,h+2.4,NIGHT,.12,S.met);W.B(S.trim,u,h+.35,.5,3.6,1.05,.85,f%2?K:C('#c6c1b5'))}}
   W.B(S.trim,W.L/2,3.95,.8,W.L,.3,1.8,DARK);if(a>300){W.B(S.met,W.L-11,3.5,1.55,20,.7,.12,[.42,.05,.035]);W.B(S.met,W.L-36,3.5,1.55,22,.7,.12,[.05,.05,.055])}else W.B(S.met,W.L/2,3.5,1.55,W.L-4,.7,.12,[.05,.055,.07]);W.B(S.trim,W.L/2,19.9-(a>300?0:3),.3,W.L+.4,.8,.7,K)}
  // the blind end towards Satpaev: two tall fins, a wall with a beam between them above the roof
  const E=faces(316,2214,9,(x,z,N)=>N[1]<-.8)[0];if(E){E.B(S.trim,E.L/2,12.4,.06,E.L,15.6,.2,C('#aca797'));for(const u of[.5,E.L-.5,E.L*.55])E.B(S.trim,u,11.6,.45,.9,20.4,1.3,K);E.B(S.trim,E.L/2,21,.2,E.L+.6,1.7,1.8,K);E.B(S.trim,E.L/2,3.95,.9,E.L,.3,2,DARK);E.B(S.met,E.L/2,3.5,1.8,E.L,.7,.12,[.42,.05,.035]);E.G(1,E.L-1,.3,3,[.5,.36,.12],.16)}
  // the round corner: every floor is a belt
  const H=house(320,2270),f=(x,z,N)=>N[0]>.1&&x>299;if(H){for(let k=0;k<5;k++)ring(H,S.trim,4.3+k*3.05,5.5+k*3.05,.7,k%2?K:C('#c6c1b5'),f);ring(H,S.trim,19.4,20.4,.5,K,f)}}
 // ---- the white house behind the garden: a slanted front of glass, before it a low roof with a board of green and white
 {const W=faces(303,2340,10,east)[0];if(W){for(let i=0;i<5;i++)for(let k=0;k<4;k++){const u=.8+i*2.1,h=4.8+k*2.1,o0=1.9-k*.42,o1=1.9-(k+1)*.42;quad(S.gl,W.pt(u,h,o0),W.pt(u+1.95,h,o0),W.pt(u+1.95,h+1.95,o1),W.pt(u,h+1.95,o1),[W.n[0]*.97,.2,W.n[2]*.97],[.3,.37,.4])}W.B(S.trim,W.L/2,4.3,1.6,W.L+1,.5,3.4,DARK);W.G(.5,W.L-.5,.3,3.9,NIGHT,.3);W.B(S.met,W.L-3,4.9,3.4,6,.8,.12,WHITE);W.B(S.met,W.L-3,4.35,3.4,6,.4,.14,[.02,.2,.08])}}
 // ---- white vaults over the parked cars
 for(const[z,d]of[[2412.2,-22.4],[2418,-22.4]]){const p=at(z,d);if(!here(...p))continue;const q=at(z+1,d),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),n=8,P=(k,v,e)=>{const a=Math.PI*(.06+.88*k/n),u=-Math.cos(a)*2.9;return[p[0]-X+tx*u-tz*v,Y+1.5+Math.sin(a)*2.3+e,p[1]-Z+tz*u+tx*v]};for(let k=0;k<n;k++)for(const[v0,v1,e0,e1]of[[-3,0,.5,-.1],[0,3,-.1,.5]]){const Q=[P(k,v0,e0),P(k+1,v0,e0),P(k+1,v1,e1),P(k,v1,e1)],a=Math.PI*(k+.5)/n,m=[-tx*Math.cos(a),Math.sin(a)+.05,-tz*Math.cos(a)];quad(S.trim,...Q,m,WHITE);quad(S.trim,...Q,m.map(v=>-v),[.5,.5,.48])}for(const k of[0,n])for(const v of[-3,3]){const t=P(k,v,.4),x=t[0]+X,g=t[2]+Z;rod(S.trim,[t[0],y(x,g)-.1,t[2]],t,.08,WHITE);post(t[0],t[2],.16)}}

 // ---- the white pavilion: a bare wall with a blue edge; its terrace with a white rail, and the stair with solid sides that climbs to it along the pavement
 for(const W of faces(358,1860,14,(x,z,N)=>N[0]<-.8||N[1]<-.8)){W.B(S.trim,W.L/2,4.1,.05,W.L,8.3,.12,WHITE);W.B(S.met,W.L/2,8.3,.12,W.L+.2,.35,.3,[.05,.12,.3]);for(let u=4;u<W.L;u+=9)W.B(S.trim,u,5.6,.08,.35,5.2,.2,WHITE)}
 for(const W of faces(336,1865,8,west)){W.B(S.trim,W.L/2,4.05,.1,W.L,.4,.5,WHITE);W.G(1,W.L-1,.8,3.2,[.1,.13,.15],.1);for(let u=1;u<W.L;u+=2.4)W.B(S.met,u,4.75,.1,.07,1.1,.07,WHITE);for(const h of[4.6,4.95,5.3])W.B(S.met,W.L/2,h,.1,W.L,.06,.06,WHITE);for(let u=3;u<W.L;u+=4.8)W.B(S.trim,u,2,.14,.5,4,.2,WHITE)}
 {const[z0,z1,o0,o1,h]=STAIR,p=at(z0,(o0+o1)/2);if(here(...p)){const q=at(z1,(o0+o1)/2),l=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,Y0=y(...p),Y1=y(...q)+h,run=l-3,n=26,m=(o1-o0)/2,P=(u,v,g)=>[p[0]-X+tx*u-tz*v,g,p[1]-Z+tz*u+tx*v],top=u=>Y0+(Y1-Y0)*Math.min(1,Math.max(0,u/run)),low=u=>y(...[0,2].map((i,k)=>P(u,0,0)[i]+(k?Z:X)))-.3;
   for(let k=0;k<n;k++){const u=(k+.5)*run/n,g=Y0+(Y1-Y0)*(k+1)/n,c=P(u,0,(g+low(u))/2);B(S.trim,...c,tx,tz,run/n+.02,g-low(u),m*2,k%2?PALE:[.55,.54,.51])}{const u=run+1.5,c=P(u,0,(Y1+low(u))/2);B(S.trim,...c,tx,tz,3,Y1-low(u),m*2,PALE)}
   for(const v of[-m,m])for(let k=0;k<9;k++){const a=k*l/9,b=(k+1)*l/9;for(const e of[-.12,.12]){const s=Math.sign(e);quad(S.trim,P(a,v+e,low(a)),P(b,v+e,low(b)),P(b,v+e,top(b)+1),P(a,v+e,top(a)+1),[-tz*s,0,tx*s],WHITE)}quad(S.trim,P(a,v-.12,top(a)+1),P(b,v-.12,top(b)+1),P(b,v+.12,top(b)+1),P(a,v+.12,top(a)+1),[0,1,0],WHITE)}
   quad(S.trim,P(l,-m,low(l)),P(l,m,low(l)),P(l,m,Y1+1),P(l,-m,Y1+1),[tx,0,tz],WHITE)}}
 // ---- 108 and the white shop: a pale ground floor with a course, a lit board
 for(const W of faces(353,1968,30,west)){W.B(S.trim,W.L/2,3.9,.15,W.L,.4,.4,WHITE);W.B(S.trim,W.L/2,16.7,.3,W.L+.4,.6,.8,PALE)}
 for(const W of faces(358,2019,20,west)){W.B(S.trim,W.L/2,7.2,.3,W.L+.4,.7,.8,WHITE);W.B(S.met,W.L-6,3.6,1.1,8,.25,2.4,DARK);W.B(S.met,W.L-6,4.1,1.2,7,.7,.2,[.75,.42,.08]);for(let u=2;u<W.L;u+=5)W.B(S.trim,u,1.9,.12,.6,3.8,.3,WHITE)}
 // ---- the two slabs: brown stone below, a blind end to the north, a dark attic with a blue sign that is seen from Abai
 for(const[a,b,h]of[[362,2062,27.4],[363,2100,33],[383,2110,27.4]])for(const W of faces(a,b,10,(x,z,N)=>N[0]<-.8||N[1]>.8)){W.B(S.trim,W.L/2,.6,.3,W.L,1.9,.7,BASE);W.G(0,W.L,1.5,6.4,NIGHT,.12);for(let u=.5;u<W.L;u+=4.3)W.B(S.trim,Math.min(u,W.L-.4),3.4,.25,1.1,6.2,.5,BASE);W.B(S.trim,W.L/2,6.6,.5,W.L,.6,1.1,BASE);W.B(S.trim,W.L/2,h-.2,.2,W.L+.3,.6,.6,PALE)}
 for(const W of faces(362,2062,15,(x,z,N)=>N[1]<-.8))W.B(S.trim,W.L/2,16.8,.08,W.L,21,.16,C('#d5cbc1'));
 {const W=faces(362,2062,8,west)[0];if(W)W.B(S.met,W.L/2,5.2,.75,5,.8,.3,[.02,.45,.12]);const V=faces(363,2100,20,west)[0];if(V){V.B(S.trim,V.L/2,34,-4,V.L-2,2.2,7,[.07,.065,.065]);V.B(S.met,9,35,.1,12,2.6,.3,[.02,.09,.5]);V.B(S.met,9,35,.28,9,.9,.08,WHITE)}}

 // ---- the Palace of Schoolchildren: 20 golden folds under a dark rim, a belt of white fins round the hall, a stone shaft with the dome of the observatory
 {const D=house(473,2309),cx=472.9,cz=2309;if(D){const n=40,R=[[12.3,17],[12.25,18.6],[12,20.2],[11.6,21.8],[11.05,23.4],[10.35,25],[9.5,26.6],[8.55,28.2],[7.9,29.4]],x=cx-X,z=cz-Z,p=(k,i)=>{const a=k*Math.PI*2/n,q=R[i][0]+(k%2?.28:-.28);return[x+Math.cos(a)*q,D.y(x,z,R[i][1]),z+Math.sin(a)*q]};
   for(let i=0;i+1<R.length;i++)for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,t=(R[i][0]-R[i+1][0])/1.6,l=Math.hypot(1,t),g=(k%2?1.08:.86)*(.92+.16*kit.hash(k*3,i*7,71));quad(S.met,p(k,i),p(k+1,i),p(k+1,i+1),p(k,i+1),[Math.cos(a)/l,t/l,Math.sin(a)/l],GOLD.map(v=>v*g))}
   drum(D,cx,cz,S.trim,12.7,16.4,12.7,17.1,DARK,40);drum(D,cx,cz,S.met,8.3,29.3,8.3,30,DARK,40);drum(D,cx,cz,S.met,8.3,30,7.2,30.9,BRONZE,40);drum(D,cx,cz,S.trim,7.2,30.9,.9,32.3,C('#8c8170'),40);const m=[x,D.y(x,z,32),z];rod(S.met,m,[x,m[1]+4.6,z],.06,PALE);for(const g of[-1,1])quad(S.met,[x,m[1]+3.5,z],[x+1.7,m[1]+3.7,z+.5],[x+1.7,m[1]+4.6,z+.5],[x,m[1]+4.5,z],[-.3*g,0,.95*g],[.03,.4,.5])}
  const E=house(455,2310);if(E){const f=()=>true;ring(E,S.trim,12,12.7,1.5,FIN,f);ring(E,S.trim,16.4,17,1.5,FIN,f);ring(E,S.trim,12.6,16.5,.9,[.09,.085,.08],f,false);for(const W of faces(455,2310,1.2,f))for(let u=.35;u<W.L;u+=.72)W.B(S.trim,u,14.6,1.35,.2,4,.34,FIN)}
  for(const[a,b]of[[436,2363],[480,2403],[486,2262]]){const Q=house(a,b);if(!Q)continue;for(const[h0,h1,o]of[[4.1,5,.35],[12.4,14.2,.55],[16.8,19.4,.75]])ring(Q,S.trim,h0,h1,o,C(STONE));for(const W of faces(a,b,4.4,()=>true)){const n=Math.floor(W.L/4.4);for(let i=0;i<n;i++)arch(W,(i+.5)*W.L/n,14.7,2.9,.55,NIGHT,null,.12)}}
  const O=house(492,2335);if(O){const c=[492.3,2335];for(const[r0,h0,r1,h1,m,k]of[[3.7,29.4,4.6,30.2,S.trim,SHAFT],[4.6,30.2,4.6,31.6,S.trim,SHAFT],[4.6,31.6,3.5,31.65,S.trim,PALE],[3.4,31.6,3.4,33.4,S.met,BRONZE],[3.65,33.4,3.6,34.6,S.met,BRONZE],[3.6,34.6,2.9,36.4,S.met,BRONZE],[2.9,36.4,1.6,37.8,S.met,BRONZE],[1.6,37.8,.01,38.3,S.met,BRONZE]])drum(O,...c,m,r0,h0,r1,h1,k,20);const x=c[0]-X,z=c[1]-Z;B(S.trim,x+4,O.y(x,z,30.9),z+1.6,.93,.37,7,1.5,6.4,SHAFT,true);B(S.trim,x+3,O.y(x,z,27.4),z+1.2,.93,.37,3.4,2.6,3,SHAFT,true);for(let k=0;k<5;k++)B(S.met,x-3.5,O.y(x,z,9+k*4.4),z,0,1,.45,1.5,.2,NIGHT,true);rod(S.met,[x+1.2,O.y(x,z,37),z],[x+1.2,O.y(x,z,39.6),z],.05,DARK)}
  // the porch: a gilded board over three doors, steps of reddish stone between broad sides
  const[px,pz,dx,dz]=PORCH;if(here(px,pz)){const tx=-dz,tz=dx,ST=C('#a98378'),g=y(px+dx*7,pz+dz*7),P=(u,v,h)=>[px-X+tx*u+dx*v,g+h,pz-Z+tz*u+dz*v],b=(m,u,v,h,w,hh,d,c)=>B(m,...P(u,v,h),tx,tz,w,hh,d,c,true);for(let k=0;k<10;k++)b(S.trim,0,2.4+k*.42,(.16*(10-k)-.5)/2,8.4,.16*(10-k)+.5,.44,k%2?ST:ST.map(v=>v*.88));b(S.trim,0,.6,.55,8.4,2.1,3.4,ST);for(const u of[-4.9,4.9]){b(S.trim,u,2.6,1,1.4,3,3.4,ST);b(S.trim,u,5.4,.45,1.4,1.9,2.2,ST);post(P(u,3.4,0)[0],P(u,3.4,0)[2],.9)}for(const u of[-2.4,0,2.4])b(S.met,u,-.5,3,1.7,2.7,.3,[.42,.24,.05]);for(const u of[-3.6,-1.2,1.2,3.6])b(S.trim,u,-.3,3.1,.5,3,.6,C(STONE));b(S.trim,0,.1,5.4,9.4,1.6,1.2,C('#c9a56a'))}}

 // ---- gantries before and behind the crossing, bins of brown laths, stone posts on the corners, the green box of the park keepers
 for(const[z,w]of GANTRY)if(here(...at(z,0)))gantry(at,z,0,w);
 for(const[z,d]of BINS){const p=at(z,d);if(!here(...p))continue;const g=loc(p);B(S.trim,g[0],g[1]+.45,g[2],1,0,.46,.95,.46,C('#5a3b2c'));B(S.trim,g[0],g[1]+.94,g[2],1,0,.5,.06,.5,C('#6d4a38'));post(g[0],g[2],.3)}
 for(const[z,d,c]of POSTER){const p=at(z,d);if(!here(...p))continue;const q=at(z,d+1),tx=q[0]-p[0],tz=q[1]-p[1],g=loc(p),b=(v,h,w,hh,t,k)=>B(S.met,g[0]-tz*v,g[1]+h,g[2]+tx*v,tx,tz,w,hh,t,k,true);b(0,1.45,1.4,2.3,.2,DARK);b(0,.2,1.1,.6,.16,STEEL);for(const v of[-.12,.12])b(v,1.5,1.2,1.95,.03,[[.3,.5,.45],[.12,.3,.5],[.62,.48,.05]][c]);post(g[0],g[2],.6)}
 for(const[z,d]of POSTS){const p=at(z,d);if(!here(...p))continue;const g=loc(p,-.1);rod(S.trim,g,[g[0],g[1]+.85,g[2]],.17,C('#a59a86'));post(g[0],g[2],.2)}
 {const p=at(1803,-17.4);if(here(...p)){const g=loc(p);B(S.met,g[0],g[1]+1.15,g[2],1,0,2,2.4,2.2,C('#2f7a68'));B(S.met,g[0],g[1]+2.4,g[2],1,0,2.3,.14,2.5,C('#27665a'));post(g[0],g[2],1.2)}}}
