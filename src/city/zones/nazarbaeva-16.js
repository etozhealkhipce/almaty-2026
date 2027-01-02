// Nazarbayev flyover at the Almaty-2 rail throat. Tile alignments and footprints;
// steel edges, lamps and blue office glazing from KartaView 5948025, 6002969, 6046249 and 6204857 (2022).
import {deckForks,rims,spans} from '../deck-forks.js';
import {beamRail,bendSign,streetMast,streetObjects} from './street-kit.js';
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
export function ways(T){T.strips=T.strips.map(s=>bridge(s)?{...s,rail:KERB}:s)}

const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const unit=(x,z)=>{const l=Math.hypot(x,z);return[x/l,z/l]};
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
