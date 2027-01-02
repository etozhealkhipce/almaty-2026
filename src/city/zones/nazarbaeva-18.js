import {streetObjects,crashNose} from './street-kit.js';

// Radishcheva / Zhansugurova: two painted splitters on the flyover approach.
// z, west edge, east edge, traced from satellite and checked against KartaView.
const west=[
  [-2282,-1040.65,-1040.65],
  [-2272,-1037.48,-1036.88],
  [-2259,-1032.57,-1031.24],
  [-2215.7,-1013.93,-1012.39],
];
// The shorter taper divides the ramp from the east-side service road.
const east=[
  [-2243.5,-1014.62,-1014.62],
  [-2237,-1013.46,-1012.48],
  [-2230,-1011.58,-1009.61],
  [-2220.5,-1006.02,-1003.92],
];
// The baked service road separates early. Close only the gap below the hatching.
export const wide=[[[-1011.5,-2230],[-1009.2,-2230],[-1002.95,-2219.5],[-1005.85,-2219.5]]];

export function draw(kit){
  const place=streetObjects(kit,(x,z)=>[x,z],[.4,Math.sqrt(.84)]);
  // Existing median fence endpoint, then the gap between the ramp and side road.
  crashNose(place(-1012.85,-2215.05),{w:.94});
  crashNose(place(-1004.46,-2219.5,-5),{fork:true});
}

function stripe(ax,az,bx,bz,w){
  const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);
  return [(ax+bx)/2,(az+bz)/2,dx/l,dz/l,l,w];
}

export const marks=[];
function outline(rim){
  for(let i=1;i<rim.length;i++){
    const [az,aw,ae]=rim[i-1],[bz,bw,be]=rim[i];
    const n=Math.ceil(Math.hypot(be-ae,bz-az)/2.5);
    for(const [a,b] of [[aw,bw],[ae,be]])for(let j=0;j<n;j++){
      const p=j/n,q=(j+1)/n;
      marks.push(stripe(a+(b-a)*p,az+(bz-az)*p,a+(b-a)*q,az+(bz-az)*q,.12));
    }
  }
}
function edge(rim,z,side){
  const i=rim.findIndex(row=>row[0]>=z),a=rim[i-1],b=rim[i];
  return a[side]+(b[side]-a[side])*(z-a[0])/(b[0]-a[0]);
}
outline(west);
for(let z=-2276;z<-2218;z+=2.35){
  const w=edge(west,z,2)-edge(west,z,1),end=z+w*.55;
  marks.push(stripe(edge(west,z,1)+.09,z,edge(west,end,2)-.09,end,.23));
}
outline(east);
for(let z=-2240;z<-2221.4;z+=2.25){
  const l=edge(east,z,1),r=edge(east,z,2),end=z+(r-l)*.4,mid=(l+r)/2;
  marks.push(stripe(edge(east,end,1)+.09,end,mid,z,.19),
    stripe(mid,z,edge(east,end,2)-.09,end,.19));
}
