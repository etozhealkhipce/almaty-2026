// Nazarbayev flyover at the Almaty-2 rail throat. Tile alignments and footprints;
// steel edges, lamps and blue office glazing from KartaView 5948025, 6002969, 6046249 and 6204857 (2022).
import {deckForks,rims,spans} from '../deck-forks.js';
import {beamRail,bendSign,roadPaint,streetMast,streetObjects} from './street-kit.js';
import {B,HALL} from './kit.js';

// Keep the roofs read from above modest where no street view shows the walls.
const store=(x,z,wall,roof,shape=2)=>[x,z,B(2,wall,.38,{kind:4,k:4,h:7.4,roof,shape,balconies:false})];
export const houses=[
 store(-769.5,-1565.9,'#a49d8a','#707f7f'),
 store(-782.4,-1644,'#aaa398','#7c847f'),
 store(-779.3,-1703.3,'#b4aea0','#8c938f'),
 store(-723,-1752,'#9b998d','#5f6b6b'),
 store(-767,-1857.5,'#ada79a','#71827e'),
 store(-825,-1941,'#b2aea0','#8d9190',0),
 [-813,-1930,HALL(4.2,'#a19f90',{roof:'#7b8583',shape:2})],
 [-602,-1779,B(1,'#c7c3b5',.29,{kind:4,k:4,h:4.2,roof:'#6e7473',shape:1})],
 [-578,-1742,{lv:5,kind:4,k:5,sd:.42,h:16.9,wall:'#506f8d',roof:'#777872',shape:0,balconies:false,bare:true}],
];

// Only the two continuous bridge spans, never the loop, ramps or grade-level roads.
// Keep their alignment, walking strips and physics. `rail` changes the concrete cap only.
const SOUTH=31090,NORTH=31226,KERB=.17;
const bridge=s=>s.kind===1&&(s.edge===NORTH||s.edge===SOUTH);
const SERVICE_EDGES=new Set([33562,31252,31249,31231,31227,33548,31242,31238,31236,31222]);
export function ways(T){
 T.strips=T.strips.map(s=>bridge(s)?{...s,rail:KERB}:s);
 // Neither lower road has centre dashes in the 2022 drives.
 T.lines=T.lines.map(l=>SERVICE_EDGES.has(l.edge)?{...l,own:1}:l);
}

// Grade-level approach, not the parallel deck. Axis from the tile; kerb paint from KartaView
// 6002969 and 6046249. Stations here are northings (-z), not distances along the chord.
const SERVICE=[[-679.6,1555.7],[-673.8,1579.7],[-668.8,1596.4],[-649.6,1657.8],
 [-640,1688.1],[-636,1701.9],[-634.6,1707],[-632.1,1716.7],[-629.3,1728.1],
 [-627.8,1734.5],[-626.7,1740.4],[-625.5,1748.1],[-625.1,1751.7],[-624.4,1757.3],
 [-623.5,1771.8],[-623.3,1784.5],[-623.2,1803.2]];
const serviceAt=(a,o)=>{
 const i=SERVICE.findIndex(([,s])=>s>=a),[x,s]=SERVICE[i-1],[u,v]=SERVICE[i];
 return [x+(u-x)*(a-s)/(v-s)+o,-a];
};
const stations=(a,b)=>[a,...SERVICE.map(p=>p[1]).filter(s=>s>a&&s<b),b];
const stripe=roadPaint(serviceAt);
function edgePaint(o,runs){
 return runs.flatMap(([a,b])=>{
  const P=stations(a,b);
  return P.slice(1).flatMap((q,i)=>{
   const p=P[i],n=Math.ceil((q-p)/3);
   return Array.from({length:n},(_,j)=>stripe.line([p+(q-p)*j/n,o],[p+(q-p)*(j+1)/n,o],.14,1));
  });
 });
}
// The narrow return loop doubles back beside the wider southbound road. Keep separate
// offsets even at the two halves of the crossing (5948025 north, 4926377 south).
const WEST=[[-702.8,-1564],[-705.6,-1581],[-708.1,-1592.3],[-711.3,-1602.7],
 [-712.1,-1605],[-714.7,-1612.4],[-722.9,-1633.3],[-726.3,-1642.8],[-728.5,-1651.1],
 [-730,-1659.3],[-731.1,-1668.3],[-731.7,-1675.5],[-731.8,-1685.3],[-731,-1692.9],
 [-728.8,-1702.7],[-726.2,-1711.2],[-722.9,-1719.4],[-720.4,-1725.1],[-715.7,-1735.2],
 [-710.4,-1745],[-704.6,-1754.5],[-690.5,-1776]];
const LOOP=[[-691.4,-1651.8],[-694.3,-1651],[-697.8,-1651],[-701.6,-1651.6],
 [-705.2,-1653.2],[-708.3,-1655.7],[-710.3,-1658.5],[-712.3,-1662.3],[-714.4,-1668.4],
 [-715.2,-1673.3],[-716.7,-1683.7],[-717.4,-1691.1],[-717.3,-1697.5],[-716.6,-1703.5],
 [-715.3,-1708.2],[-713.7,-1712],[-711,-1717.7],[-710.4,-1718.9],[-707.2,-1724.3],
 [-705.9,-1726.1],[-703,-1729.4],[-696.1,-1734.8],[-669,-1755]];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const unit=(x,z)=>{const l=Math.hypot(x,z);return[x/l,z/l]};
function margin(P,o){
 const U=P.slice(1).map(([x,z],i)=>unit(x-P[i][0],z-P[i][1]));
 return P.map(([x,z],i)=>{
  const [u,v]=U[i-1]||U[i],[a,b]=U[i]||U[i-1],r=o/(1+u*a+v*b);
  return [x-r*(v+b),z+r*(u+a)];
 });
}
const yellow=roadPaint((x,z)=>[x,z]);
function rimPaint(P,o,gaps){
 const E=margin(P,o);
 return E.slice(1).flatMap((q,i)=>{
  if(gaps.includes(i))return [];
  const p=E[i],n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/3);
  return Array.from({length:n},(_,j)=>yellow.line(mix(p,q,j/n),mix(p,q,(j+1)/n),.14,1));
 });
}
// Skip the fork, warehouse drives, crossings and the service lane alongside the channel.
export const marks=[
 ...rimPaint(WEST,-4.43,[4,10,16,17,19,20]),...rimPaint(WEST,4.43,[0,16]),
 ...rimPaint(LOOP,-1.7,[17]),...rimPaint(LOOP,1.7,[17]),
 ...edgePaint(-3.02,[[1580,1704.6],[1709.5,1783],[1797,1800]]),
 ...edgePaint(3.02,[[1580,1654],[1662,1704.6],[1709.5,1735],[1749,1750],[1756,1767],[1774,1800]]),
];
// Replace the grass at the wall-side kerb with a narrow walk. Inlay clips to the existing
// carriageway and meets the mapped stair approach without a second kerb or raised layer.
const WALK=[1580,1596.4,1688.1,1707];
// Join the mapped outer pavement to the kerb, stopping at each yard mouth.
const apron=(a,b)=>[2,[...margin(WEST,-4.9).slice(a,b),...margin(WEST,-7).slice(a,b).reverse()]];
export const inlay=[apron(1,5),apron(5,11),apron(11,17),
 [2,[...WALK.map(a=>serviceAt(a,-3.22)),...WALK.slice().reverse().map(a=>serviceAt(a,-4.88))]]];

// Positions run along the deck's real curves; z is only a station locator on the monotone spans.
function atZ(P,z){
 for(let i=0;i+1<P.length;i++){
  const a=P[i],b=P[i+1];if(a[2]===b[2]||(z-a[2])*(z-b[2])>0)continue;
  return [i,(z-a[2])/(b[2]-a[2]),unit(b[0]-a[0],b[2]-a[2])];
 }
 return null;
}
const CHEVRONS=[-1959,-1934,-1908,-1882,-1858,-1834,-1810,-1785];
const WEST_LAMPS=[-1770,-1806,-1840,-1875,-1907,-1938,-1969];
const EAST_LAMPS=[-1759,-1793,-1827,-1861,-1895,-1929,-1962];

export function draw(kit){
 const {T,X,Z,here}=kit;if(!T.strips.some(bridge))return;
 const outer=margin(LOOP,-3.05);
 for(const i of [2,5,8]){
  const [x,z]=LOOP[i-1],[u,v]=LOOP[i];
  bendSign(streetObjects(kit,()=>outer[i],unit(u-x,v-z))(0,0));
 }
 const free=deckForks(T.strips),world=p=>[p[0]+X,p[2]+Z];
 for(const [j,s] of T.strips.entries()){
  if(bridge(s)){
   const E=rims(s,.02+KERB);
   for(const e of [0,1]){
    const P=E[e],N=P.map((p,i)=>unit(E[1-e][i][0]-p[0],E[1-e][i][2]-p[2]));
    for(let i=0;i+1<P.length;i++)for(const [a,b,open] of spans(free[j][i]?.[e])){
     if(open)continue;
     const p=mix(P[i],P[i+1],a),q=mix(P[i],P[i+1],b);
     beamRail(kit,p,q,mix(N[i],N[i+1],a),mix(N[i],N[i+1],b));
    }
   }
   if(s.edge!==SOUTH)continue;
   // Southbound curve: chevrons face approaching traffic from the median, outside both lanes.
   const e=1,P=E[e];
   for(const z of CHEVRONS){
    const station=atZ(P,z-Z);if(!station)continue;
    const [i,t,U]=station,closed=spans(free[j][i]?.[e]).some(([a,b,open])=>!open&&t>a+.002&&t<b-.002);
    if(!closed)continue;
    const p=mix(P[i],P[i+1],t),m=mix(E[1-e][i],E[1-e][i+1],t),N=unit(p[0]-m[0],p[2]-m[2]);
    const q=[p[0]+X+.16*N[0],p[2]+Z+.16*N[1]];
    bendSign(streetObjects({...kit,y:()=>p[1]},()=>q,U)(0,0),{h:1.55,side:1});
   }
   continue;
  }
  // The mapped raised walks start at the stairheads. Lamps stand on their outer caps, not in the walks.
  const x=s.P[0]+X,z=s.P[1]+Z;
  if(s.kind!==1||s.cls!==7||s.edge!==-1||z>-1753||z<-1756||x<-657||x>-632)continue;
  const west=x<-645,e=west?1:0,E=rims(s,.02+.85),P=E[e];
  for(const z of west?WEST_LAMPS:EAST_LAMPS){
   const station=atZ(P,z-Z);if(!station)continue;
   const [i,t]=station;if(!spans(free[j][i]?.[e]).some(([a,b,open])=>!open&&t>=a&&t<=b))continue;
   const p=mix(P[i],P[i+1],t),m=mix(E[1-e][i],E[1-e][i+1],t),[dx,dz]=unit(m[0]-p[0],m[2]-p[2]);
   const [x,z0]=world(p),lx=x-.14*dx,lz=z0-.14*dz;if(!here(lx,lz))continue;
   streetMast(kit,(_,v)=>[lx+v*dx,lz+v*dz],0,0,p[1],{h:9.5,arms:[1]});
  }
 }
}
