// Zone koktobe: Tole bi between Baglanova and the Eastern bypass, 550 m, both sides: the way out of the tunnel, the side roads, the flyover on its walls of stone and its bend at the hill.
// Outlines, addresses, ways: OpenStreetMap (December 2026). Looks from street photographs that were only looked at: KartaView drives 7383913 (eastward, 11 June 2023), 6312793 (westward along the northern side road, 3 November 2022); roofs, widths and kerbs from Esri World Imagery (March 2026).
// Written in metres of the world: x east, z south. The halves of the road lie round z = 234 (westward) and z = 244 (eastward).
// Estimated: heights of the road and of the walls (from how they grow along the drives), where the piers stand west of the bypass. On no photograph: the south sides of the houses in the north, the walls of the houses at Baglanova street.
import {C,PALE,tools} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {deckForks,rims,spans} from '../deck-forks.js';
import {fence,bench,bin,walls,streetObjects,streetLamp,streetMast,deckRail,stoneWall,coveredWay,noiseFence,flowerBaskets,cameraMast,noseSign,noStopSign,schemeBoard,roadPaint,archWindow,pierRow,bendSign,laneBoards} from './street-kit.js';
const mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t},XZ=(x,z)=>[x,z],EAST=[1,0];

// ---------------------------------------------------------------- the road
// The map lets both ways climb 13 m in 150 m from the tunnel on, with the side roads hanging in the air. In life the road comes out level with the ground, the side roads leave it at x = 2084 and only from there a ramp rises between walls of stone; the open spans begin at x = 2250.
const MOUTH=1934.3,CUT=1952,RAMP=2084,OPEN=2250,HALF=5.2;
/** middle lines [x, z] of the two halves and their heights over the sea. East of 2296 all of it is the map's */
const CN=[[MOUTH,234.6],[2048,233.7],[2091.8,233.3],[2263.4,232.8],[2294.2,231.6],[2319.2,227.1],[2341.9,221.6],[2378.2,209.4],[2460.7,176.2]],CS=[[MOUTH,244.4],[2048,243.9],[2091.8,243.7],[2264.2,243.6],[2296,242.1],[2321.8,238.3],[2345.2,232.4],[2368.6,225.4],[2449.3,193],[2459.8,189.6]];
const GROUND=[[CUT,27.3],[1984,28.8],[2016,30.2],[2048,31.6],[2080,33.1],[2112,34.4]],RISE=[[RAMP,33.26],[2092,33.65],[2100,34.15],[2122,35.6],[2150,37.5],[2180,39.5],[2210,41.4],[2240,43.2],[2264,44.3],[2296,45.4]];
const HN=[...RISE,[2319.2,46],[2341.9,46.9],[2378.2,48.6],[2460.7,55.8]],HS=[...RISE,[2321.8,46.5],[2345.2,47.4],[2368.6,48.4],[2449.3,54.8],[2459.8,55.8]];
const mid=x=>(mix(CN,x)+mix(CS,x))/2,level=x=>x<RAMP?mix(GROUND,x):(mix(HN,x)+mix(HS,x))/2;
const NORTH=new Set([134140,134117,134180]),SOUTH=new Set([134115,134118,134141]),SIDE=new Set([134119,134146]),FAR={134242:1,134181:1},BEND={134192:1,134243:1},LOOP={134179:1,134186:1,134184:1};
/** what draw() needs of the raised ways of a tile: [points of the world, width, kind, open parts of the edges, part] */
const PATHS=new Map();
export function ways(T,X,Z){
 if(Z!==0||X!==1536&&X!==2048||!T.strips.some(s=>NORTH.has(s.edge)))return;
 const S=[],put=(s,P,o)=>S.push({...s,...o,P:P.flatMap(([x,z,y])=>[x-X,z-Z,y]),T:P.map(p=>p[3]||0)});
 const line=(s,P,off,w)=>T.lines.push({cls:s.cls,flags:s.flags,w,lanes:s.lanes,street:s.street,edge:s.edge,off:s.off+off,P:P.flatMap(([x,z])=>[x-X,z-Z])});
 for(const s of T.strips){const P=[];for(let i=0;i<s.P.length;i+=3)P.push([s.P[i]+X,s.P[i+1]+Z,s.P[i+2]]);
  if(SIDE.has(s.edge)){line(s,P,0,5.4);continue}
  if(FAR[s.edge]||BEND[s.edge]){// pieces short enough that the game puts no pillar of its own under them; towards the bend the way gets narrower by steps nobody falls over
   const Q=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/15);for(let k=1;k<=n;k++)Q.push(a.map((v,e)=>v+(b[e]-v)*k/n))}
   if(BEND[s.edge]){// back to the width of the map where the way comes down to the ground again
    const w=k=>Math.max(s.w,Math.min(8.6,8.6-((Q[k][1]+Q[k+1][1])/2-222)*.09));let run=[Q[0]],W=w(0);for(let k=0;k+1<Q.length;k++){if(Math.abs(w(k)-W)>.01){put(s,run,{w:W,rail:.25});run=[Q[k]];W=w(k)}run.push(Q[k+1])}put(s,run,{w:W,rail:.25});continue}
   // both ends of a far piece at x = 2460 taper over the last 12 m
   const west=Q[0][0]<Q.at(-1)[0],L=west?Q.slice():Q.slice().reverse(),e=L.at(-1),f=L.at(-2),l=Math.hypot(e[0]-f[0],e[1]-f[1]),m=t=>f.map((v,i)=>v+(e[i]-v)*t),g=[1-9/l,1-6/l,1-3/l,1],way=A=>west?A:A.slice().reverse();
   put(s,way([...L.slice(0,-1),m(g[0])]),{w:HALF*2,rail:.25});for(let k=0;k<3;k++)put(s,way([m(g[k]),m(g[k+1])]),{w:HALF*2-.5*(k+1),rail:.25});continue}
  if(LOOP[s.edge]){put(s,P,{rail:.25});continue}
  const n=NORTH.has(s.edge);if(!n&&!SOUTH.has(s.edge)){S.push(s);continue}
  const z=x=>mix(n?CN:CS,x),h=x=>x<CUT+1?mix(n?[[MOUTH,26.22],[CUT,27.3]]:[[MOUTH,26.78],[CUT,27.3]],x):mix(n?HN:HS,x),x0=P[0][0],up=P.at(-1)[0]>x0,a0=Math.min(x0,P.at(-1)[0]),a1=Math.max(x0,P.at(-1)[0]),way=A=>up?A:A.reverse(),off=(c,d)=>s.off+(up?c-x0:x0-d);
  // the open cutting behind the portal: its lanes widen from those of the tunnel by steps nobody falls over
  if(a0<CUT){const K=[MOUTH-.4,1935.4,1936.5,1937.6,1938.7,1939.8,CUT+.3];for(let k=0;k+1<K.length;k++){const i=1.15-Math.min(4,k)*.1,e=8.65+Math.min(5,k)*.28,c=u=>239.5-(u-MOUTH)*.0055+(n?-1:1)*(i+e)/2;put(s,way([K[k],K[k+1]].map(u=>[u,c(u),h(u)])),{kind:2,open:true,w:e-i,off:off(K[k],K[k+1])})}}
  {const c=Math.max(a0,CUT),d=Math.min(a1,RAMP);if(d-c>.2)line(s,way([c,...(d-c>40?[(c+d)/2]:[]),d].map(u=>[u,z(u)])),off(c,d)-s.off,9)}
  for(const[c0,d0,kind]of[[RAMP,OPEN,0],[OPEN,2400,1]]){const c=Math.max(a0,c0),d=Math.min(a1,d0);if(d-c<.2)continue;const K=new Set([c,d]),N=n?CN:CS,H=n?HN:HS;for(const[u]of[...N,...H])if(u>c+1&&u<d-1)K.add(u);let L=[...K].sort((p,q)=>p-q);L=L.flatMap((u,i)=>{const v=L[i+1];if(v===undefined)return[u];const m=Math.ceil((v-u)/15);return Array.from({length:m},(_,k)=>u+(v-u)*k/m)}).filter((u,i,A)=>!i||i===A.length-1||u-A[i-1]>1);
   put(s,way(L.map(u=>[u,z(u),h(u)])),{kind,w:HALF*2,rail:.25,off:off(c,d)})}}
 // the hill behind the southern wall: level ground up there, the grid of the relief knows only a slope
 for(const[c,d]of[[2017,2047.99],[2048,2147]])if(c>=X&&c<X+512){const K=[c,2032,2064,2080,2096,2112,2128,d].filter(u=>u>=c&&u<=d);S.push({kind:0,open:true,cls:7,flags:136,w:TOPZ[1]-TOPZ[0],lanes:1,street:0,edge:-1,off:0,P:K.flatMap(u=>[u-X,(TOPZ[0]+TOPZ[1])/2-Z,(topN(u)+topS(u))/2]),T:K.map(u=>(topS(u)-topN(u))/(TOPZ[1]-TOPZ[0]))})}
 // the last metres of the hill over the tunnel: the relief falls to the road behind it already
 if(X===1536)S.push({kind:0,open:true,cls:7,flags:136,w:26.4,lanes:1,street:0,edge:-1,off:0,/* across the road: no car takes it for its own way */P:ROOF.flatMap(z=>[1921.2-X,z,roof(1921,z)]),T:[0,0]});
 T.strips=S;
 // the steps of the map beside the ramps are plain walks on the ground now
 T.lines=T.lines.map(l=>{if(l.cls!==10)return l;for(let i=0;i<l.P.length;i+=2){const x=l.P[i]+X,z=l.P[i+1]+Z;if(x<1946||x>2068||z<214||z>262)return l}return{...l,cls:7}});
 const F=deckForks(S);PATHS.set(X,S.flatMap((s,i)=>{const part=NORTH.has(s.edge)||SOUTH.has(s.edge)?'main':FAR[s.edge]?'main':BEND[s.edge]?'bend':LOOP[s.edge]?'loop':null;return part&&s.kind<2?[{s,free:F[i],part}]:[]}))}

const ROOF=[226.6,252.4],roof=(x,z=239.5)=>mix([[1908,33.47],[1921,33.55],[1934.4,33.55]],x)+(z-239.5)*.019;
// ---------------------------------------------------------------- the hill in the south: a wall of brown stone from x = 2017 to 2147, a railing and young firs on it
const TOPZ=[263.2,286],topN=x=>mix([[2017,37.1],[2040,37.6],[2080,38.2],[2104,38],[2126,37.5],[2147,36.85]],x),topS=x=>mix([[2017,36.75],[2048,37.35],[2080,37.95],[2112,38.55],[2147,38.92]],x);

// ---------------------------------------------------------------- houses
const V=(x,z,lv,wall,roof,o)=>[x,z,{lv,kind:5,k:13,sd:.4,wall,shape:1,roof,...o}];
export const houses=[
 // the new house on the hill: seven storeys in grey slabs; the hotel: pale stone, five storeys, a glazed bay to the road
 [2078,299,{lv:7,kind:3,k:11,sd:.55,wall:'#80868a',h:24.6,shape:0,plinth:C('#54585b')}],[2276,286,{lv:5,kind:4,k:10,sd:.3,wall:'#b7a78f',h:19.8,shape:0,plinth:C('#74695a')}],
 // north, from the west: a workshop with a pale roof, the long store under red sheets, a pale shed, brick and plaster of the private houses
 [2031,191,{lv:2,kind:7,k:15,sd:.3,wall:'#b9b7ad',h:5.6,shape:2,roof:'#c6cac8'}],V(2041,149,1,'#bda98d','#7c4b40',{h:4.6}),[2080,183,{lv:3,kind:4,k:15,sd:.5,wall:'#b0a392',h:9.2,shape:2,roof:'#8f4236'}],[2110,176,{lv:2,kind:4,k:8,sd:.6,wall:'#c4c2b8',h:6.4,shape:2,roof:'#c3cbce'}],
 V(2122.5,204.6,2,'#cdb48c','#5d4c41',{h:6.9,plinth:C('#83705a')}),V(2151.5,205,2,'#a9977f','#474a4d',{h:6.2}),V(2155.7,192,2,'#b98a70','#7d4437',{h:6.6}),V(2175,202.7,2,'#d3c3a3','#9d4f35',{h:7.4,plinth:C('#8d7d69')}),
 V(2235,198.6,2,'#c9beaa','#cbc9ad',{h:7}),V(2253,193.3,1,'#a98f75','#4a3f39',{h:4.7}),V(2281,191,2,'#c0b39c','#45484d',{h:7.2}),V(2248.7,154.6,2,'#b7a992','#3f454c',{h:7.2}),V(2220,156.7,2,'#bfb7a0','#5f7a52',{h:6.6}),V(2285.6,154,2,'#c7bba4','#6b4d42',{h:6.8}),V(2168,164.6,2,'#bca68b','#8a5243',{h:6.6}),V(2159.5,140.6,2,'#c8bca5','#58646a',{h:6.8}),
 // south, at Nurmagambetov street
 V(2248,268.5,1,'#b9aa92','#4a3832',{h:4.8,plinth:C('#776b5b')}),V(2260.7,271.8,1,'#b2a48e','#51403a',{h:4.6}),V(2254.6,293.8,2,'#a7957e','#3f3f43',{h:7.2}),V(2296.5,291,2,'#c2b7a3','#4b4e52',{h:7}),V(2220.4,299.4,1,'#b7a68c','#8b4c3e',{h:4.4}),V(2204,296.4,1,'#c0b59f','#85898a',{h:4.6}),V(2258.6,320,2,'#beae94','#6a5348',{h:6.8}),V(2210.7,325,2,'#c9bca2','#5d6468',{h:6.6}),V(2179.6,336,2,'#c4b79c','#7e4a3d',{h:6.9}),V(2157.6,318.6,1,'#b1a38c','#848c8e',{h:4.5}),
 [2338,321,{lv:3,kind:4,k:12,sd:.6,wall:'#8fa9a6',h:11.2,shape:0}],V(2300.6,313.4,2,'#bba98f','#a5533f',{h:6.6}),
 // at Baglanova street
 V(1960,314,1,'#c2b299','#6f7a7c',{h:4.5}),V(1958,295.5,1,'#b7a48a','#8c4a3e',{h:4.7}),V(1910,167,1,'#bfae95','#8a8e8b',{h:4.4}),V(1912.6,145.6,1,'#b3a28a','#7b4a3c',{h:4.6}),V(1884,160,1,'#c6b79d','#5f686b',{h:4.5})];
const crate=(x,z,l,w,wall)=>({ring:[x,z,x+l,z,x+l,z+w,x,z+w],kind:6,lv:1,h:2.7,k:15,sd:.2,wall,shape:0,roof:wall});
/** the freight containers in the yard above the northern side road */
export const build=[crate(2024.6,210.4,6.1,2.5,'#a13c33'),crate(2032.4,209.6,12.1,2.5,'#8f9aa3'),crate(2046.2,210.6,6.1,2.5,'#3f6a96'),crate(2041.4,204.4,12.1,2.5,'#b9bdb9')];

// ---------------------------------------------------------------- the ground
const G=(code,P)=>[code,P,null,true];
export const wide=[
 // both halves and the lanes that part from them, one asphalt between the kerbs; then the side roads along the foot of the walls, the car park under the spans
 [[CUT,238.6],[2048,238.1],[2084.6,237.8],[2084.6,228],[2212,227.7],[2212,220.9],[2075,220.7],[2059,220],[2048,223.6],[2036,227.6],[2010,228.1],[CUT,228.1]],
 [[CUT,240.3],[2048,239.6],[2084.6,239.3],[2084.6,249.2],[2216,249.2],[2216,256.8],[2060,256.8],[2040,255],[2022,251.8],[2010,249.9],[CUT,249.9]],
 [[2250.6,225],[2300,222.5],[2316,221],[2322,228],[2322,243],[2310,247],[2296,250],[2285,251.6],[2250.6,251.4]]];
const PIT=[[MOUTH,227.2],[CUT,227.2],[CUT,251.7],[MOUTH,251.7]];
export const inlay=[
 G(2,[[CUT,238.6],[CUT,240.3],[2048,239.6],[2084.6,239.3],[2084.6,237.8],[2048,238.1]]),
 G(0,[[CUT,250],[2010,250],[2022,252],[2040,255.2],[2060,257],[2213,257],[2213,262.9],[2017,262.9],[2005,262],[CUT,256]]),
 G(2,[[CUT,250.1],[2010,250.1],[2022,252],[2040,255.2],[2060,257],[2200,257],[2213,258.9],[2213,261.8],[2200,260],[2060,260],[2040,258.2],[2022,255],[2010,252.9],[CUT,252.9]]),
 G(0,[[CUT,227.9],[2010,227.9],[2036,227.4],[2048,223.4],[2059,219.8],[2075,220.5],[2204,220.7],[2204,215.8],[2058,215.6],[2046,217],[2030,221.5],[CUT,221.5]]),
 G(2,[[CUT,227.9],[2010,227.9],[2036,227.4],[2048,223.4],[2059,219.8],[2075,220.5],[2204,220.7],[2204,217.4],[2076,217.4],[2058,217],[2046,220.6],[2030,225],[2008,225.3],[CUT,225.3]]),
 [null,PIT]];
export const shut=[PIT];
export const clear=[
 [[1933,221],[2036,221],[2050,214.6],[2212,214.6],[2212,263.6],[1933,256]],[[2010,256],[2150,256],[2150,287],[2010,287]],
 [[2212,221],[2300,220],[2320,219],[2352,211],[2352,232],[2322,248],[2300,252],[2212,257]],[[2424,196],[2424,190],[2432,190],[2432,196]],[[2486,186],[2496,186],[2496,194],[2486,194]],[[2499,178],[2507,178],[2507,186],[2499,186]]];

// ---------------------------------------------------------------- trees
const up=(x,z)=>[x,z],hill=(x,z,h,k)=>[x,z,h,k,[Math.max(0,topN(x)+(topS(x)-topN(x))*(z-TOPZ[0])/(TOPZ[1]-TOPZ[0])-under(x,z)),...up(x,z)]];
/** height of the relief behind the wall: its nodes at z = 256 and 288 */
const under=(x,z)=>{const a=mix([[2016,30.2],[2048,31.6],[2080,33.1],[2112,34.5],[2144,35.8],[2176,37.1]],x),b=mix([[2016,36.8],[2048,37.4],[2080,38],[2112,38.5],[2144,38.8],[2176,39]],x);return a+(b-a)*(z-256)/32};
export const trees=[
 // young firs, maples and shrubs behind the railing of the wall
 ...[[2020.6,266.4,3.1,3],[2024.2,271.8,6.2,0],[2027.4,265.9,1.5,4],[2031,268.8,4.4,3],[2034.6,276.2,7.4,0],[2038,266,3.4,3],[2043.2,270.6,5.6,0],[2047.4,265.8,1.7,4],[2051,267.6,4.8,3],[2056.8,274.8,6.8,0],[2059.4,266,1.4,4],[2064,267.2,3.8,3],[2068.6,266.6,5.2,3],[2073.8,272.6,6.4,0],[2079.4,266.2,3.2,3],[2084.8,268.6,4.6,3],[2088,265.8,1.6,4],[2093.6,271.4,5.8,0],[2098.2,266.4,4.2,3],[2103.8,267.4,5.4,3],[2109,274,7,0],[2113.6,266.2,3.6,3],[2118.4,267.8,4.4,3],[2125,270.4,5.6,0],[2129.8,266,2.8,3],[2136.2,268.4,4,3],[2141.4,273.2,6.2,0]].map(p=>hill(...p)),
 // a row of small firs over the portal
 ...[[228.4,2.6],[232.2,3.3],[235.6,2.9],[240.4,3.6],[243.2,2.7],[247.6,3.4],[250.2,3]].map(([z,h],i)=>[1922.4+(i%3)*1.1,z,h,3,[.75,1922.4+(i%3)*1.1,z]]),
 // the slope between the portal and the wall
 [1957.4,262.8,5.4,'elm'],[1963,268.6,8.6,'elm'],[1968.4,260.6,3.4,'elm'],[1981.8,262.2,6.8,'elm'],[1987,269.6,9.4,'elm'],[1992.2,259.8,4.6,'elm'],[1998.6,265.4,8,'elm'],[2004.4,271.2,10.6,'elm'],[2009.8,263.4,5.8,'elm'],[2011.6,274.2,9.2,'elm'],[2001.8,279.8,11.8,'elm'],[1986.4,280.4,10,'elm'],[2007,259.4,1.5,4],[1975.6,257.4,1.2,4],
 // north: shrubs and maples on the bank, old elms at the yards
 [1958.6,219.6,3,'elm'],[1966.2,217.4,5.8,'elm'],[1975.4,220.2,4.2,'elm'],[1983,216,7.6,'elm'],[2015.4,218.8,4.4,'elm'],[2023.8,216.4,6.6,'elm'],[2033.6,213.8,8.2,'elm'],[2061.4,212.2,7,'elm'],[2069.4,211.8,5.4,'elm'],[2096.2,212.8,9.8,'elm'],[2105.6,213.2,12.4,'elm'],[2110.8,211.6,8.4,'elm'],[2137.4,212.6,9.2,3],[2140.8,209.4,7.4,3],[2163.6,213.4,6.6,3],
 [2246.4,212.4,11.4,'birch'],[2252,214,9.6,'birch'],[2257.6,210.8,8.2,3],[2269.4,212,10.4,3],[2275,214.4,7,'elm'],
 // the lawn between the loops, firs along it; the wood on the hill at the bend
 [2302.4,252.4,4.4,'elm'],[2309.8,255.6,6.2,'elm'],[2317.6,251.8,5,'elm'],
 [2470.6,164.4,7.8,'elm'],[2478.2,162.2,9.6,'elm'],[2487.4,164.6,6.4,'elm'],[2496.6,168.4,9,'elm'],[2505.4,173.6,7.2,'elm'],[2512.2,180.2,10.2,'elm'],[2519.4,192.6,8.4,'elm'],[2522.6,203.8,9.8,'elm'],[2521.2,214.6,7,'elm'],[2527,222,8.8,'elm']];

// ---------------------------------------------------------------- lamps, railings, fences
const LAMPS=[1953.6,1986.8,2019.4,2052.8,2085.8,2118.6,2151.4,2184.6,2217,2250.4,2283,2316,2349.2,2389,2421,2447];
export const lamps=[...[2044.6,2076.8,2109,2141.4,2173.8,2205].map((x,i)=>streetLamp([x,x<2050?259:260.7+(i%2)*.1],-Math.PI/2)),...[2094.6,2127.4,2159.8,2203.4].map(x=>streetLamp([x,217],Math.PI/2))];
const RAIL_N=[[1953,227.7],[2010,227.7],[2036,227.2],[2048,223.2],[2059,219.6],[2075,220.3],[2200,220.5]],SOUND=[[2164,216.6],[2184,216.5],[2199.6,216.2]],BANK=[[2030.4,215.2],[2066.4,214.6]];
/** the wall that holds the hill at the bend: [x, z, height of its top] */
const BENDWALL=[[2449,174.5,56.6],[2456,172,58.8],[2466,170,60.8],[2475,169,61.2],[2483,169.6,61.4],[2491,172.6,61.6],[2497,176.6,61.7],[2503,181.2,61.7],[2508,186.6,61.5],[2512.4,194.6,61.1],[2515.3,204,60.4],[2515.6,213,59.6],[2514.6,223,58.6]];
export const fences=[
 // steel guard rails before the walks as far as the side roads, black railings along the kerb of the southern one, blue-grey ones in the north
 fence([[1953,250.2],[1984,250.2],[2010.4,250.2]],3,.8),fence([[1953,252.7],[1990,252.7],[2010,252.7]],0,1.2),fence([[2022,252.3],[2040,255.5],[2060,257.3],[2100,257.3],[2150,257.3],[2197,257.3]],0,1.1),
 fence(RAIL_N.slice(0,2),3,.8),fence(RAIL_N.slice(1),0,1.15),
 // solid only, drawn below or by the game: the kerb between the halves, the noise fence, the stone of the bank, the end of the hill, the wall at the bend
 fence([[CUT,239.45],[2048,238.85],[2084,238.55]],5,1),fence(SOUND,5,3.4),fence(BANK,5,1.8),fence([[2016.7,263],[2016.7,285]],5,2),fence([[1918,226.4],[1934.3,226.4]],5,2),fence([[1918,252.6],[1934.3,252.6]],5,2),fence(BENDWALL.map(p=>p.slice(0,2)),5,3),fence([[2018,263.6],[2047,263.6],[2100,263.6],[2146,263.6]],5,1),
 fence([[2098,215.9],[2116.4,215.8]],0,1.6),fence([[2116.6,215.7],[2133,215.6],[2164,216.4]],4,2.7),fence([[2217.6,215.6],[2240,215.4]],4,2.2),fence([[2263.6,213.4],[2291,213]],4,2.1)];
export const things=[[2262.6,216.9,180,'stop'],bench([2257.4,216.8],180),bin([2266.4,217],180),bin([2208.4,216.4],180)];
/** under the spans, square to the road */
export const cars=[[2254.4,231.6,1],[2257.2,231.9,1],[2262.6,231.5,-1],[2268.2,231.8,1],[2276.4,231.4,1],[2292.4,230.8,-1],[2298,230.4,1],[2255.8,245.4,-1],[2261.2,245.8,-1],[2266.6,245.3,1],[2277.4,245.6,-1],[2293.4,244.8,1]].map(([x,z,g])=>[x,z,0,g]);
const {line,patch,crack}=roadPaint(XZ),long=(z,x0,x1,c=1,w=.13)=>{const n=Math.round((x1-x0)/11);return Array.from({length:n},(_,i)=>{const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n;return line([a,z(a)],[b,z(b)],w,c)})};
const field=(p,q,r,s,n,g)=>[line(p,q,.16,1),line(r,s,.16,1),...Array.from({length:n},(_,i)=>{const t=(i+.9)/(n+.3),e=(u,v,k)=>[u[0]+(v[0]-u[0])*k,u[1]+(v[1]-u[1])*k],a=e(p,q,t),b=e(r,s,t);return line(e(a,b,.14),e([a[0]+g,a[1]],[b[0]+g,b[1]],.86),.42)})];
export const marks=[
 ...patch(1972,246.4,6.4,1.8,.36),...patch(2031,243,7,3.2,.38),...patch(2061,232.6,5,1.6,.34),...patch(2132,223.8,6,1.4,.36),...patch(2176,253.4,4.6,1.7,.32),...patch(2236,223.4,3.8,1.5,.36),...crack([[1994,232],[1998.4,231.4],[2003,232.2],[2008,231.6]]),...crack([[2140,253],[2146,253.8],[2151,253.2]]),
 // yellow along the kerbs, white beside the lanes that part
 ...long(x=>mid(x)-1.25,1953,2083),...long(x=>mid(x)+1.25,1953,2083),...long(()=>248.8,1953,2016),...long(()=>229.2,1953,2034),
 ...long(()=>256.3,2062,2196),...long(()=>250,2100,2212),...long(()=>221.4,2078,2196),...long(()=>227,2100,2208),
 ...Array.from({length:9},(_,i)=>line([2017+i*4.6,248.9],[2018.6+i*4.6,248.9],.26)),...Array.from({length:7},(_,i)=>line([2036+i*4.4,228.9],[2037.5+i*4.4,228.9],.26)),
 ...field([2062,248.8],[2084,249],[2062,249.1],[2084,251],5,-1.4),...field([2068,228.6],[2084,228.4],[2068,228.3],[2084,226.6],4,1.4),
 // the triangle and the teeth where one gives way on coming from the northern side road; arrows of the lane that leaves
 line([2091.5,222.4],[2091.5,225.6],.3),line([2091.5,222.4],[2086,224],.3),line([2091.5,225.6],[2086,224],.3),...Array.from({length:6},(_,i)=>line([2069.6,221.6+i*1.05],[2070.4,221.6+i*1.05],.5)),
 line([2026,250.4],[2029.4,250.9],.2),line([2028.2,250.2],[2029.4,250.9],.24),line([2028,251.4],[2029.4,250.9],.24)];

// ---------------------------------------------------------------- the picture
const YELLOW=C('#d59a16'),PIPE=C('#8c8f8f'),CAP=C('#776a5e'),KERB=C('#8b877e'),PLINTH=C('#8b887f'),PAVE=C('#97938a'),CONC=C('#a5a6a2'),IRON=C('#2d2f31'),WHITE=[.72,.72,.7],BLACK=[.03,.03,.032],AMBER=C('#c8952a'),GAS=[.62,.4,.05];
/** middles of the piers and how many pillars each has; none stands on a way below */
const PIERS=[[2274,[-8,-4,0,4,8]],[2304,[-8,-4,0,4,8]],[2323,[-8,-4,0,4,8]],[2349,[-8,-4,0,4,8]],[2375,[-8,-4,0,4,8]],[2399,[-9,-4.5,0,4.5]],[2426,[-9,-4.5,0,4.5]],[2448,[-9,-4.5,0,4.5,9]]];
const HOTEL={west:[2276,286,2268.1,272.3,2267.9,300.2],north:[2276,286,2283.7,272.3,2268.1,272.3]};
export function draw(kit){
 const{S,X,Z,here,y,box,rod}=kit,{quad}=tools(kit),place=streetObjects(kit,XZ,EAST),lid=[0,1,0],land=(x,z)=>y(x,z)-.13,pt=(x,z,h)=>[x-X,h,z-Z];
 const flat=(x0,z0,x1,z1,h,c)=>quad(S.trim,pt(x0,z0,h),pt(x1,z0,h),pt(x1,z1,h),pt(x0,z1,h),lid,c);
 // ---- the raised ways: stone under a dark band where they stand on earth, pipes on yellow posts, paint
 for(const{s,free,part}of PATHS.get(X)||[]){const E=rims(s,.02),n=s.P.length/3,main=part==='main',wall=part!=='loop'&&s.kind===0;
  const inner=(p,q)=>main&&Math.abs((p[2]+q[2])/2+Z-mid((p[0]+q[0])/2+X))<2.4;
  for(let k=0;k+1<n;k++)for(const e of[0,1])for(const[t0,t1,open]of spans(free[k]?.[e])){if(open)continue;const on=t=>E[e][k].map((v,i)=>v+(E[e][k+1][i]-v)*t),p=on(t0),q=on(t1),L=Math.hypot(q[0]-p[0],q[2]-p[2]);if(L<1.6)continue;
   const u=[(q[0]-p[0])/L,(q[2]-p[2])/L],g=e?-1:1,N=[-u[1]*g,u[0]*g],nn=[N[0],0,N[1]],into=inner(p,q),at=(a,b)=>[p[0]+X+u[0]*a+N[0]*b,p[2]+Z+u[1]*a+N[1]*b],h=a=>p[1]+(q[1]-p[1])*a/L,P=(a,b,v)=>{const w=at(a,b);return[w[0]-X,v,w[1]-Z]};
   deckRail(kit,at,{a0:0,a1:L,line:()=>into?-.42:.15,level:a=>h(a)+.25,post:YELLOW,pipe:PIPE,step:3});
   if(!wall||into)continue;const low=a=>land(...at(a,.45))-.25,hi=Math.max(h(0)-low(0),h(L)-low(L));
   if(hi>.9)stoneWall(kit,0,L,(a,v,o)=>P(a,.4+o,low(a)+v),a=>Math.max(.1,h(a)-.5-low(a)),nn);
   quad(S.trim,P(0,.52,h(0)-.52),P(L,.52,h(L)-.52),P(L,.52,h(L)+.26),P(0,.52,h(0)+.26),nn,CAP);quad(S.trim,P(0,.1,h(0)+.26),P(L,.1,h(L)+.26),P(L,.52,h(L)+.26),P(0,.52,h(0)+.26),lid,CAP);
   if(hi>1.2&&main){quad(S.trim,P(0,.4,low(0)+.5),P(L,.4,low(L)+.5),P(L,.95,low(L)+.5),P(0,.95,low(0)+.5),lid,KERB);quad(S.trim,P(0,.95,low(0)),P(L,.95,low(L)),P(L,.95,low(L)+.5),P(0,.95,low(0)+.5),nn,KERB)}}
  if(part==='loop')continue;
  for(let k=0;k+1<n;k++){const A=E[0][k],B=E[0][k+1],D=E[1][k],F=E[1][k+1],L=Math.hypot(B[0]-A[0],B[2]-A[2]),f=(t,o)=>[0,1,2].map(i=>{const l=A[i]+(B[i]-A[i])*t,r=D[i]+(F[i]-D[i])*t;return l+(r-l)*o+(i===1?.014:0)}),bar=(t0,t1,o,w,c)=>quad(S.trim,f(t0,o-w),f(t1,o-w),f(t1,o+w),f(t0,o+w),lid,c);
   for(const o of[.085,.9])bar(0,1,o,.007,AMBER);const m=Math.max(1,Math.round(L/8));if(s.w>9||part==='bend')for(let i=0;i<m;i++)bar(i/m,part==='bend'?(i+1)/m:(i+.4)/m,.49,.006,PALE)}}
 // ---- the kerb between the halves: on the ground, then over the seam of the two decks
 for(let x=MOUTH;x<2456;x+=6){const m=Math.min(2456,x+6),c=(x+m)/2;if(!here(c,mid(c)))continue;const half=u=>u<RAMP?.62:Math.max(.68,(mix(CS,u)-mix(CN,u))/2-HALF*1.03+.55),H=(u,g)=>u<CUT?26.7+(u-MOUTH)*.0452:u<RAMP?level(u)+.2:mix(g<0?HN:HS,u)+.29,p=(u,g,h)=>pt(u,mid(u)+g*half(u),h);
  quad(S.trim,p(x,-1,H(x,-1)),p(m,-1,H(m,-1)),p(m,1,H(m,1)),p(x,1,H(x,1)),lid,KERB);for(const g of[-1,1])quad(S.trim,p(x,g,H(x,g)-.6),p(m,g,H(m,g)-.6),p(m,g,H(m,g)),p(x,g,H(x,g)),[0,0,g],KERB)}
 for(const g of[-1,1])for(const[a0,a1]of[[MOUTH+.6,2047],[2048.1,RAMP-1]])deckRail(kit,XZ,{a0,a1,line:x=>mid(x)+g*.42,level:x=>(x<CUT?26.5+(x-MOUTH)*.0452:level(x))+.2,post:YELLOW,pipe:PIPE,step:4.2});
 // ---- tall lamps in the middle, baskets of flowers, the wire
 const foot=x=>x<CUT?27.3:level(x)+.2;
 LAMPS.forEach((x,i)=>{if(here(x,mid(x))){streetMast(kit,XZ,x,mid(x),foot(x),{h:10,arms:[1,-1]});if(x<2340&&i!==3)flowerBaskets(place,x,mid(x),foot(x)-land(x,mid(x))-.13)}
  const q=LAMPS[i+1];if(q)for(let k=0;k<4;k++){const w=t=>{const u=x+(q-x)*t;return pt(u,mid(u),foot(x)+(foot(q)-foot(x))*t+9.1-3.6*t*(1-t))},c=x+(q-x)*(k+.5)/4;if(here(c,mid(c)))rod(S.met,w(k/4),w((k+1)/4),.014,BLACK)}});
 for(const[x,z,h]of[[2482,182.2,57.2],[2502.6,199.4,57.5],[2501.6,232,55.8]])if(here(x,z))streetMast(kit,XZ,x,z,land(x,z),{h:h-land(x,z)+10,arms:[1,-1]});
 {const x=2069;if(here(x,mid(x)))cameraMast(place(x,mid(x)),{base:.1})}
 // ---- out of the tunnel: a walk on each side behind its rail, wings of brown stone that sink with the slope
 if(here(1940,240)){const road=x=>26.5+(x-MOUTH)*.0452,side=(x,g)=>road(x)+g*.28*(1-(x-MOUTH)/(CUT-MOUTH)),top=x=>mix([[MOUTH,33.4],[1949.6,28.2],[CUT,27.75]],x);
  for(const g of[-1,1]){const c=x=>239.5-(x-MOUTH)*.0055,n=[0,0,-g],a=MOUTH+.05,p=(x,o,h)=>pt(x,c(x)+g*o,h),low=x=>side(x,g);
   for(const[u,v]of[[a,1940],[1940,1946],[1946,CUT]]){const e=x=>Math.min(10.05,8.7+(x-MOUTH)*.246);quad(S.trim,p(u,e(u)+.3,low(u)+.13),p(v,e(v)+.3,low(v)+.13),p(v,12.2,low(v)+.13),p(u,12.2,low(u)+.13),lid,PAVE);quad(S.trim,p(u,e(u),low(u)+.24),p(v,e(v),low(v)+.24),p(v,e(v)+.32,low(v)+.24),p(u,e(u)+.32,low(u)+.24),lid,PLINTH);quad(S.trim,p(u,e(u),low(u)-.1),p(v,e(v),low(v)-.1),p(v,e(v),low(v)+.24),p(u,e(u),low(u)+.24),n,PLINTH)}
   deckRail(kit,XZ,{a0:MOUTH+.8,a1:CUT-.6,line:x=>c(x)+g*(Math.min(10.05,8.7+(x-MOUTH)*.246)+.16),level:x=>low(x)+.22,post:YELLOW,pipe:PIPE,step:3});
   stoneWall(kit,a,CUT,(x,v,o)=>p(x,12.2-o,low(x)-.2+v),x=>top(x)-low(x)+.2,n);
   for(let i=0;i<6;i++){const u=a+(CUT-a)*i/6,v=a+(CUT-a)*(i+1)/6;quad(S.trim,p(u,12.08,top(u)+.02),p(v,12.08,top(v)+.02),p(v,12.72,top(v)+.02),p(u,12.72,top(u)+.02),lid,CONC);quad(S.trim,p(u,12.7,land(u,c(u)+g*12.7)-.4),p(v,12.7,land(v,c(v)+g*12.7)-.4),p(v,12.7,top(v)+.02),p(u,12.7,top(u)+.02),[0,0,g],PLINTH)}
   quad(S.trim,p(CUT,12.12,low(CUT)-.2),p(CUT,12.7,low(CUT)-.2),p(CUT,12.7,top(CUT)+.02),p(CUT,12.12,top(CUT)+.02),[1,0,0],CONC);
   // the hill over the lanes: stone below its edge, turf, the pale panels of the portal
   {const z=g<0?ROOF[0]:ROOF[1],b=x=>land(x,z+g*.2)-.3;stoneWall(kit,1916,MOUTH+.1,(x,v,o)=>pt(x,z+g*o,b(x)+v),x=>Math.max(.1,roof(x,z)-b(x)),[0,0,g])}
   for(let k=0;k<5;k++){const u=.05+k*2.52,t=.93+((k*3)%4)*.04,q=(o,h)=>p(MOUTH+.14,o,h);quad(S.trim,q(u+.03,road(MOUTH)+5.05),q(u+2.49,road(MOUTH)+5.05),q(u+2.49,33.95),q(u+.03,33.95),[1,0,0],C('#a9adb0').map(v=>v*t))}
   {const q=(d,o,h)=>p(MOUTH+d,o,h);quad(S.trim,q(.13,0,road(MOUTH)+5.05),q(.13,12.9,road(MOUTH)+5.05),q(.13,12.9,33.95),q(.13,0,33.95),[1,0,0],PLINTH);quad(S.trim,q(.14,0,33.95),q(.14,12.9,33.95),q(-.4,12.9,33.95),q(-.4,0,33.95),lid,CONC);quad(S.trim,q(-.4,0,33.2),q(-.4,12.9,33.2),q(-.4,12.9,33.95),q(-.4,0,33.95),[-1,0,0],CONC);quad(S.trim,q(-.4,12.9,31),q(.14,12.9,31),q(.14,12.9,33.95),q(-.4,12.9,33.95),[0,0,g],CONC)}}
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){const u=1908+i*5.22,v=u+5.22,a=ROOF[0]+j*5.16,b=a+5.16;quad(S.trim,pt(u,a,roof(u,a)+.07),pt(v,a,roof(v,a)+.07),pt(v,b,roof(v,b)+.07),pt(u,b,roof(u,b)+.07),lid,[[.13,.15,.055],[.11,.135,.05],[.145,.15,.065]][(i*2+j)%3])}
 }
 // ---- the wall of the hill, its coping, the grass behind it, the railing, the long painted boards
 {const w0=2017,w1=2147,zf=TOPZ[0]-.05,base=x=>land(x,zf)-.3;
  stoneWall(kit,w0,w1,(x,v,o)=>pt(x,zf-o,base(x)+v),x=>Math.max(.1,topN(x)-base(x)),[0,0,-1],{on:x=>here(x,zf)});
  stoneWall(kit,zf,TOPZ[1],(z,v,o)=>pt(w0-o,z,land(w0,z)-.3+v),z=>topN(w0)+(topS(w0)-topN(w0))*(z-zf)/(TOPZ[1]-zf)-land(w0,z)+.3,[-1,0,0],{on:z=>here(w0,z)});
  const TURF=[[.13,.15,.055],[.11,.135,.05],[.145,.15,.065],[.12,.14,.048]],R=[];
  for(let i=0;i<26;i++){const u=w0+i*5,v=u+5;if(!here(u+2.5,zf))continue;const a=topN(u),b=topN(v);quad(S.trim,pt(u,zf-.16,a+.2),pt(v,zf-.16,b+.2),pt(v,zf+.34,b+.2),pt(u,zf+.34,a+.2),lid,CONC);quad(S.trim,pt(u,zf-.16,a-.04),pt(v,zf-.16,b-.04),pt(v,zf-.16,b+.2),pt(u,zf-.16,a+.2),[0,0,-1],CONC);
   for(let j=0;j<4;j++){const z=t=>zf+.2+(TOPZ[1]+.3-zf-.2)*t/4,h=(x,t)=>topN(x)+(topS(x)-topN(x))*t/4+.07;quad(S.trim,pt(u,z(j),h(u,j)),pt(v,z(j),h(v,j)),pt(v,z(j+1),h(v,j+1)),pt(u,z(j+1),h(u,j+1)),lid,TURF[(i*7+j*5)%4])}}
  for(let x=w0+.2;x<w1;x+=6.5)R.push([x,zf+.1,topN(x)+.16]);R.push([w1-.2,zf+.1,topN(w1)+.16]);coveredWay(kit,R,{w:0,out:0,roof:null,sides:[1],rail:IRON,post:IRON});coveredWay(kit,[[w0+.15,zf+.1,topN(w0)+.16],[w0+.15,TOPZ[1]-.4,topS(w0)+.16]],{w:0,out:0,roof:null,sides:[1],rail:IRON,post:IRON});
  // boards: hills, houses and stripes of colour, no words
  const zb=zf-.14;for(const[u,v,h0,h1,sky,far,near]of[[2040,2056.4,1.2,4.3,'#2f8a63','#3f9d74','#276f50'],[2058,2079,1,4,'#a7b4bd','#6f8791','#46565e'],[2080.4,2103,.9,3.7,'#46535c','#5f717b','#2c363d'],[2104.4,2121,.8,3.1,'#cfd2cf','#a9bfc6','#6d99a4']]){const b=x=>land(x,zf),n=8,l=(v-u)/n,q=(x0,x1,a,c,o,col)=>quad(S.trim,pt(x0,zb-o,b(x0)+a),pt(x1,zb-o,b(x1)+a),pt(x1,zb-o,b(x1)+c),pt(x0,zb-o,b(x0)+c),[0,0,-1],C(col));if(!here((u+v)/2,zf))continue;
   q(u,v,h0,h1,0,sky);for(let k=0;k<n;k++){const r=((k*37+u)%11)/11,s=((k*53+v)%7)/7;q(u+k*l,u+(k+1)*l-.05,h0+.05,h0+(h1-h0)*(.28+.16*s),.04,far);if(k%3!==1)q(u+k*l+.3,u+k*l+.9+l*.3*r+.4,h0+.05,h0+(h1-h0)*(.4+.45*r),.08,near)}
   for(const c of[h0,h1])q(u,v,c-.05,c+.05,.1,'#c4c6c3')}}
 // ---- where the southern side road leaves: the sign, the yellow block, the mast with two boards; the scheme of the junction, no stopping
 noseSign(place(2087.4,250.05));{const q=place(2085.4,250.05);if(q){q.B(S.met,0,0,.58,1,1.05,1.5,YELLOW,false);q.B(S.met,-.52,0,.6,.03,.3,1.3,BLACK,true);q.post(0,0,.75)}}
 laneBoards(place(2090.4,250.05));schemeBoard(place(2012.6,254.2),{w:5.2,h:3,foot:2.7});noStopSign(place(2002.6,253.3));noStopSign(place(2064.6,260.4));noStopSign(place(2197,217.1,180));
 // ---- piers under the open spans, the end of the fill
 for(const[x,O]of PIERS){const d=.5,s=(mid(x+d)-mid(x-d))/(2*d),l=Math.hypot(1,s),N=[-s/l,1/l];pierRow(kit,O.map(o=>[x+N[0]*o,mid(x)+N[1]*o,(o<0?mix(HN,x):mix(HS,x))-1.1]))}
 {const z0=mid(OPEN)-HALF*2-.4,z1=mid(OPEN)+HALF*2+.4;stoneWall(kit,z0,z1,(z,v,o)=>pt(OPEN+.03+o,z,land(OPEN+.4,z)-.2+v),z=>level(OPEN)-.9-land(OPEN+.4,z),[1,0,0],{on:z=>here(OPEN,z)})}
 // ---- the bend: a wall of stone that holds the hill, its railing, yellow boards with arrows
 {const on=here(2500,190),Y=(p,q,t)=>p+(q-p)*t;if(on){for(let i=0;i+1<BENDWALL.length;i++){const p=BENDWALL[i],q=BENDWALL[i+1],L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],P=(a,o,h)=>pt(p[0]+u[0]*a+n[0]*o,p[1]+u[1]*a+n[1]*o,h),top=a=>Y(p[2],q[2],a/L),low=(a,o)=>land(p[0]+u[0]*a+n[0]*o,p[1]+u[1]*a+n[1]*o)-.4;
   stoneWall(kit,0,L,(a,v,o)=>P(a,.25+o,low(a,.3)+v),a=>top(a)-low(a,.3),[n[0],0,n[1]]);
   quad(S.trim,P(0,-.25,low(0,-.3)),P(L,-.25,low(L,-.3)),P(L,-.25,top(L)),P(0,-.25,top(0)),[-n[0],0,-n[1]],PLINTH);quad(S.trim,P(0,-.32,top(0)+.02),P(L,-.32,top(L)+.02),P(L,.32,top(L)+.02),P(0,.32,top(0)+.02),lid,CONC)}
   coveredWay(kit,BENDWALL,{w:0,out:0,roof:null,sides:[1],rail:IRON,post:IRON})}
  for(const[x,z,a,h]of[[2470.6,169.9,10,56.5],[2481.4,170.8,24,57.1],[2491.6,175.2,38,57.4],[2499.8,181.2,52,57.9],[2506.2,188.4,66,58.4],[2511.8,197.4,80,58]])bendSign(place(x,z,a),{base:h-land(x,z)-.13})}
 // ---- north: the stone foot of the bank, the noise fence and its leaning top, the yellow gas pipe
 stoneWall(kit,BANK[0][0],BANK[1][0],(x,v,o)=>pt(x,mix(BANK,x)+o,land(x,mix(BANK,x)+.3)-.3+v),x=>2.1+.3*Math.sin(x*.21),[0,0,1],{on:x=>here(x,215)});for(let i=0;i<6;i++){const u=BANK[0][0]+i*6,v=u+6,h=x=>land(x,mix(BANK,x)+.3)+1.8+.3*Math.sin(x*.21);if(here(u+3,215)){quad(S.trim,pt(u,mix(BANK,u)-.45,h(u)),pt(v,mix(BANK,v)-.45,h(v)),pt(v,mix(BANK,v)+.06,h(v)),pt(u,mix(BANK,u)+.06,h(u)),lid,CONC);quad(S.trim,pt(u,mix(BANK,u)-.45,land(u,214)-.4),pt(v,mix(BANK,v)-.45,land(v,214)-.4),pt(v,mix(BANK,v)-.45,h(v)),pt(u,mix(BANK,u)-.45,h(u)),[0,0,-1],PLINTH)}}
 noiseFence(kit,SOUND,{h:3.4});for(let x=SOUND[0][0];x<2199;x+=2.95){const v=Math.min(2199.6,x+2.95),z=u=>mix(SOUND,u);if(!here(x,216))continue;for(const g of[1,-1])quad(S.met,pt(x+.05,z(x)+g*.01,y(x,z(x))+3.4),pt(v-.05,z(v)+g*.01,y(v,z(v))+3.4),pt(v-.05,z(v)+.85+g*.01,y(v,z(v))+4.5),pt(x+.05,z(x)+.85+g*.01,y(x,z(x))+4.5),[0,-.6*g,.8*g],[.4,.44,.45]);rod(S.met,pt(x,z(x),y(x,z(x))+3.3),pt(x,z(x)+.87,y(x,z(x))+4.55),.035,[.5,.5,.48])}
 for(let i=0;i<13;i++){const u=2098+i*5.1,v=u+5.1,z=214.9;if(!here(u,z))continue;rod(S.met,pt(u,z,y(u,z)-.2),pt(u,z,y(u,z)+2.35),.045,GAS);if(i<12)rod(S.met,pt(u,z,y(u,z)+2.35),pt(v,z,y(v,z)+2.35),.07,GAS)}
 // ---- the hotel: belts of stone, windows with round heads under the roof, the glazed bay
 const {wall}=walls(kit,HOTEL),STONE=C('#cdbfa6'),BODY=C('#b7a78f'),W=wall('west'),N=wall('north');
 if(W){W.B(S.trim,W.L/2,17.3,.06,W.L,4.9,.12,BODY);for(const h of[4.3,14.8,19.6])W.B(S.trim,W.L/2,h,.2,W.L+.5,h>19?.5:.3,.4,STONE);W.B(S.trim,7.4,20.9,-2.8,11,2.4,5.8,BODY);W.B(S.trim,7.4,22.1,-2.8,11.5,.2,6.3,STONE);for(const u of[4,9.4,14,17.4,20.8,25.4])archWindow(kit,W,u,15.4,17,.62);for(const u of[.5,27.4])W.B(S.trim,u,10,.1,.9,19.4,.2,STONE)}
 if(N){N.B(S.trim,N.L/2,17.3,.06,N.L,4.9,.12,BODY);curtain(kit,N,6.4,10.2,9.6,13.4,8,4,[.075,.11,.135],IRON,STONE);for(const h of[3.3,17.2,19.6])N.B(S.trim,N.L/2,h,.25,N.L+.5,.4,.5,STONE);archWindow(kit,N,13.6,15.4,17,.62)}
}
