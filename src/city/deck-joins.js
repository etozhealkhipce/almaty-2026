// Short asphalt aprons where the mapped footway and roadway are separate
// embankments. Sections in the crossing frame: t (m), heights above terrain
// at s = -2 and +2 (cm). Keep the higher deck, fill up to its edge from below.
const sections = {
  '-13489,6139': [[-5.5,0,0],[-5,13,5],[-3,14,9],[0,9,8],[2.5,46,13],[5,52,17],[6.5,58,21],[9.5,0,0]],
  '-7590,-498': [[-9,0,0],[-6,70,69],[-3,73,71],[-2,72,67],[1,15,14],[4,15,15],[6,0,0]],
  '902,3303': [[-8,0,0],[-6,37,71],[-4.5,34,68],[-2,19,29],[0,10,10],[2,8,8],[4,0,0]],
  '4539,-9756': [[-6,0,0],[-4,21,34],[0,18,31],[4,14,27],[6,0,0]],
  '4670,-9674': [[-7,0,0],[-4,26,39],[-2,29,36],[0,20,33],[4,13,28],[6,0,0]],
  '4684,-9797': [[-6,0,0],[-4,19,19],[0,24,24],[4,27,27],[6,0,0]],
  '4693,-9780': [[-7,0,0],[-5,26,19],[-4.5,26,19],[-2,0,0]],
  '4703,-9838': [[-7,0,0],[-5,24,24],[-3,11,11],[0,7,7],[3,9,22],[5,12,37],[7,0,0]],
  '4716,-9811': [[-7,0,0],[-5,24,24],[-3,11,11],[0,8,8],[3,9,24],[5,12,35],[7,0,0]]
};
export const joinAt = (x,z) => sections[Math.round(x)+','+Math.round(z)];

// A metre and a half of shoulder beyond each end of the paint.
export function joinHeight(rows,s,t) {
  if (!rows || Math.abs(s)>=3.5 || t<rows[0][0]) return 0;
  for (let i=1;i<rows.length;i++) {
    const b=rows[i]; if (t>b[0]) continue;
    const a=rows[i-1], f=(t-a[0])/(b[0]-a[0]), l=a[1]+f*(b[1]-a[1]), r=a[2]+f*(b[2]-a[2]);
    return .01*(s < -2 ? l*(s+3.5)/1.5 : s > 2 ? r*(3.5-s)/1.5 : l+(r-l)*(s+2)/4);
  }
  return 0;
}
export function apron(cuts,x,z) {
  const list=cuts?.get(Math.floor(x/16)*4096+Math.floor(z/16));
  if (list) for (const q of list) if (q.join) {
    const a=x-q.x,b=z-q.z,h=joinHeight(q.join,a*q.u+b*q.v,b*q.u-a*q.v);
    if (h) return h;
  }
  return 0;
}
export function drawJoins(Q,y,emit) {
  // Neighbouring tiles need the support too, but only the owner emits the mesh.
  for (const q of Q || []) if (q.join && q.x>=0 && q.z>=0 && q.x<512 && q.z<512) {
    const at=(s,t)=>{
      const x=q.x+q.u*s-q.v*t,z=q.z+q.v*s+q.u*t;
      // Tuck the unpainted rim into the terrain instead of leaving a coplanar seam.
      const h=joinHeight(q.join,s,t);
      return [x,y(x,z)+(h || -.035),z];
    };
    for (let i=1;i<q.join.length;i++) {
      const a=q.join[i-1][0],b=q.join[i][0],n=Math.ceil(b-a);
      for (let j=0;j<n;j++) {
        const t=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n;
        for (const [l,r] of [[-3.5,-2],[-2,0],[0,2],[2,3.5]]) emit(at(l,t),at(l,u),at(r,u),at(r,t));
      }
    }
  }
}
