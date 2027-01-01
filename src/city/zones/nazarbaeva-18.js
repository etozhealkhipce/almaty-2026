// Radishcheva / Zhansugurova: the painted splitter on the approach to the flyover.
// Its taper starts north of the two Radishcheva mouths and ends at the ramp nose.
const rim=[
  // z, west edge, east edge (satellite; the diagonal bars are visible in KartaView 6204857)
  [-2282,-1040.65,-1040.65],
  [-2272,-1037.48,-1036.88],
  [-2259,-1032.57,-1031.24],
  [-2217,-1015.75,-1014.23],
];

function stripe(ax,az,bx,bz,w){
  const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);
  return [(ax+bx)/2,(az+bz)/2,dx/l,dz/l,l,w];
}

export const marks=[];
for(let i=1;i<rim.length;i++){
  const [az,aw,ae]=rim[i-1],[bz,bw,be]=rim[i];
  const n=Math.ceil(Math.hypot(be-ae,bz-az)/2.5);
  for(const [a,b] of [[aw,bw],[ae,be]])for(let j=0;j<n;j++){
    const p=j/n,q=(j+1)/n;
    marks.push(stripe(a+(b-a)*p,az+(bz-az)*p,a+(b-a)*q,az+(bz-az)*q,.12));
  }
}
function edge(z,side){
  const i=rim.findIndex(row=>row[0]>=z),a=rim[i-1],b=rim[i];
  return a[side]+(b[side]-a[side])*(z-a[0])/(b[0]-a[0]);
}
for(let z=-2276;z<-2218;z+=2.35){
  const w=edge(z,2)-edge(z,1),end=z+w*.55;
  marks.push(stripe(edge(z,1)+.09,z,edge(end,2)-.09,end,.23));
}
