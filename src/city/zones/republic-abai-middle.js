// Zone republic: the middle of Abai avenue between Zheltoksan and Dostyk, and the lamps and trolley wires of its south kerb. The north kerb is described in opera-abai.js, the houses of the south side in republic-abai.js.
// Looks, only looked at: KartaView 6312985 (4 November 2022) and 6315993 (7 November 2022). Rows of trees on the median: OpenStreetMap, surveyed May 2025; the map's tile makes old elms of them, the pictures show young ones. Pictures of the works of 2026 show the pavements only.
// s = metres south of the line z = 1838-(x+800)*.0895. Posts: the map's own lamps, between them new ones by eye. Names on the pale boards are left out. Format: README.md here, tools: republic-parts.js.
import {r2,PALE,STEEL,DARK,WHITE,tools} from './republic-parts.js';import {trolley} from './opera-kit.js';
const at=(x,s)=>r2([x,1838-(x+800)*.0895+s]);
/** the three pieces of the median: x, northern and southern kerb in s, 0.3 m inside */
const WEST=[[-949,4.6,6.7],[-828,4.3,6.2]],MID=[[-808,4.3,6.2],[-690,3.7,5.1],[-590,3.2,4.6],[-500,2.7,4],[-404,1.6,3.5]],EAST=[[-386,1.2,3.5],[-300,.9,3.2],[-205,.5,2.8],[-186,.2,4.3],[-8,-1.2,3.7],[100,-.9,4.1],[232,.1,4.8],[252,.1,3.4],[292,.5,3.5]];
const ring=(L,d=0)=>[...L.map(([x,a])=>at(x,a+d)),...L.slice().reverse().map(([x,,b])=>at(x,b-d))],mid=(L,x)=>{const i=Math.max(0,L.findIndex((q,k)=>k+1<L.length&&x<=L[k+1][0])),a=L[i],b=L[i+1],t=(x-a[0])/(b[0]-a[0]);return[(a[1]+(b[1]-a[1])*t+a[2]+(b[2]-a[2])*t)/2,b[2]+(a[2]-b[2])*(1-t)-a[1]-(b[1]-a[1])*t]};
export const lawn=[WEST,MID,EAST].map(L=>ring(L,-.6)),clear=[WEST,MID,EAST].map(L=>ring(L,-.6));
/** east of Nazarbaev the ground was turned soil with low shrubs, west of it lawn */
export const inlay=[[11,ring(EAST,.12)]];

// ---------------------------------------------------------------- the two gantries at Nazarbaev: x, side their boards look to (1 = west), half of the street with the boards from the post on the median to the kerb, the other half
const GANTRY=[[-417.4,1,15.6,15.5,2.6],[-374,-1,15.1,15.9,2.2]],TW=[[-788,5.1],[-837,5.3],[-417.4,2.6],[-374,2.2]];
/** posts of the south kerb, they carry the wires: x, z, side, metres from the line between the wires' lanes, 1 = new, the others are lamps of the map */
const POSTS=[[-785,1856.8,1,6.6],[-753.2,1854.9,1,7.8,1],[-721.3,1850.7,1,7],[-686.3,1848.4,1,7.8,1],[-653.3,1844.2,1,7],[-618.2,1841.9,1,7.8,1],[-583,1837.4,1,6.7],[-551.2,1835.4,1,7.8,1],[-519.3,1831.2,1,7],[-488.2,1829.5,1,7.8,1],[-459.1,1825.5,1,6.8],[-425.1,1823.4,1,7.8,1],[-402.2,1820.3,1,7.1,1],[-361.7,1816.3,1,6.7],[-329.4,1814.5,1,7.8,1],[-298,1810.4,1,6.7],[-264.6,1808.5,1,7.8,1],[-234.3,1804.5,1,6.8],[-195.6,1800.9,1,6.8],
 [-176.3,1797.4,1,6.7],[-140.8,1794.2,1,7.1,1],[-112.6,1791.3,1,6.7],[-79.8,1789.4,1,7.8,1],[-48.9,1785.5,1,6.8],[-22.3,1783.2,1,7.1,1],[3.3,1780.6,1,7],[43.1,1777.1,1,7],[77.5,1775.5,1,7.8,1],[106.9,1771.9,1,6.8],[138.8,1770.5,1,7.8,1],[170.7,1766.7,1,7],[202.6,1764.3,1,7.1,1],[234.5,1761.5,1,6.8],[255.8,1761.2,1,7.1]];
export const lamps=[...POSTS.filter(p=>p[4]).map(p=>[p[0],p[1],-Math.PI/2-.09,1]),...TW.flatMap(([x,s])=>[1,-1].map(g=>[...at(x,s),g*Math.PI/2-.09,1]))];

// ---------------------------------------------------------------- young trees, a dozen steps apart, and the low shrubs on the soil
const row=(L,x0,x1,step,k)=>Array.from({length:Math.floor((x1-x0)/step)+1},(_,i)=>x0+i*step+1.6*Math.sin(i*2.4+k)).filter(x=>!TW.some(q=>Math.abs(q[0]-x)<4)&&Math.abs(x+653)>6),young=(L,x0,x1,step,k)=>row(L,x0,x1,step,k).map((x,i)=>[...at(x,mid(L,x)[0]+.25*Math.sin(i*1.7+k)),+(3.7+.7*Math.sin(i*2.9+k)).toFixed(1),'birch']);
const YT=[...young(MID,-778,-424,10,2),...young(EAST,-360,286,15,3)];
export const trees=[...YT,
 ...[[EAST,-366,289]].flatMap(([L,x0,x1])=>Array.from({length:Math.floor((x1-x0)/2.6)},(_,i)=>{const x=x0+i*2.6+.7*Math.sin(i*1.3),[m,w]=mid(L,x);return[...at(x,m+Math.sin(i*2.1)*(w/2-.75)),+(.62+.22*Math.sin(i*3.7)).toFixed(2),4]}).filter(p=>!TW.some(q=>Math.abs(q[0]-p[0])<1.2)&&!YT.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1.0)))];
export const houses=[],build=[],ground=[],fences=[],cars=[],boards=[],masts=[];

// ---------------------------------------------------------------- the picture
const BLUE=[.015,.09,.36],BLUE2=[.02,.16,.42],BACK=[.36,.37,.37],SIGN=[.55,.56,.55],RED=[.45,.03,.03];
export function draw(kit){const{S,X,Z,here,y,box:B,rod}=kit,{post,quad}=tools(kit);
 trolley(kit,POSTS,-.0891,-.996);
 for(const[x0,g,own,far,s0]of GANTRY){const c=at(x0,s0);if(!here(...c))continue;const R=[.0891*g,.996*g],N=[-.996*g,.0891*g],Y=Math.max(...[0,own,-far].map(u=>y(c[0]+R[0]*u,c[1]+R[1]*u))),p=(u,h,o=0)=>[c[0]-X+R[0]*u+N[0]*o,Y+h,c[1]-Z+R[1]*u+N[1]*o],n=[N[0],0,N[1]];
  for(const[u,r]of[[0,.2],[own,.15],[-far,.15]]){const q=p(u,0);rod(S.met,[q[0],Y-.8,q[2]],p(u,7.6),r,STEEL);rod(S.met,[q[0],Y-.8,q[2]],[q[0],Y+.35,q[2]],r+.1,STEEL);post(q[0],q[2],r+.12)}
  for(const o of[-.3,.3])for(const h of[6.75,7.55])rod(S.met,p(-far,h,o),p(own,h,o),.05,PALE);const m=Math.round((own+far)/1.3);for(let k=0;k<m;k++){const a=-far+(own+far)*k/m,b=-far+(own+far)*(k+1)/m;for(const o of[-.3,.3])rod(S.met,p(a,k%2?6.75:7.55,o),p(b,k%2?7.55:6.75,o),.025,PALE);rod(S.met,p(a,7.55,-.3),p(a,7.55,.3),.025,PALE)}
  /* a board: its middle in metres from the post on the median, width, height, colour; f = 1 for those who come to the crossing, -1 for those behind it */
  const plate=(u,w,hh,col,f=1)=>{B(S.met,...p(u,7.15,f*.38),R[0],R[1],w,hh,.05,BACK,true);B(S.met,...p(u,7.15,f*.43),R[0],R[1],w,hh,.05,col,true)},on=(u,a,h,f=1)=>p(u+a,7.15+h,f*.47),tri=(u,P,col)=>quad(S.met,on(u,...P[0]),on(u,...P[1]),on(u,...P[2]),on(u,...P[2]),n,col),bar=(u,a0,a1,h0,h1,col=WHITE)=>quad(S.met,on(u,a0,h0),on(u,a1,h0),on(u,a1,h1),on(u,a0,h1),n,col);
  const light=(u,f)=>plate(u,.85,1.25,DARK,f),lane=(u,a,k)=>{const v=a+(k==='left'?.14:k==='both'?-.12:0);if(k==='left'){bar(u,v-.065,v+.065,-.5,.29);bar(u,a-.12,v,.16,.29);tri(u,[[a-.1,.42],[a-.1,.03],[a-.36,.225]],WHITE);return}bar(u,v-.065,v+.065,-.5,.2);tri(u,[[v-.18,.17],[v+.18,.17],[v,.5]],WHITE);if(k==='both'){bar(u,v,a+.13,-.1,.03);tri(u,[[a+.11,.16],[a+.11,-.23],[a+.36,-.035]],WHITE)}},lanes=(u,col,l,r)=>{plate(u,1.68,1.25,col);lane(u,-.42,l);lane(u,.42,r);for(const h of[-.45,-.2,.05])bar(u,-.025,.025,h,h+.14)};
  for(const u of g>0?[14]:[2.4,5.1])plate(u,2.4,1.25,SIGN);light(7.2,1);light(-6.6,-1);
  plate(8.45,1.2,1.2,SIGN);tri(8.45,[[-.46,.4],[.46,.4],[0,-.42]],RED);{const q=(a,h)=>p(8.45+a,7.15+h,.485);quad(S.met,q(-.31,.31),q(.31,.31),q(0,-.25),q(0,-.25),n,SIGN)}
  lanes(10,BLUE,'left','up');lanes(11.85,BLUE2,'up','both')}
}
