// The turns of a route, found once when the route arrives. src/app.js picks the next one ahead of him, the interface says it.
const ARM=12,BEND=35*Math.PI/180,BACK=140*Math.PI/180,FIRST=12,DOOR=22;
const between=(a,b)=>Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]);
/** pts: [x,z,…] → [{side:'left'|'right'|'around', s: metres from the start, x,z: 15 m past the corner, bx,bz: 15 m before it}] */
export function turnsOf(pts){
 const n=pts.length>>1,S=new Float64Array(n);for(let i=1;i<n;i++)S[i]=S[i-1]+Math.hypot(pts[i*2]-pts[i*2-2],pts[i*2+1]-pts[i*2-1]);
 const L=S[n-1]||0,out=[];
 // the point s metres from the start; i = a corner near it, from which the search walks
 const at=(s,i)=>{s=Math.max(0,Math.min(L,s));while(i>0&&S[i]>s)i--;while(i<n-2&&S[i+1]<s)i++;const t=(s-S[i])/(S[i+1]-S[i]||1);return[pts[i*2]+(pts[i*2+2]-pts[i*2])*t,pts[i*2+1]+(pts[i*2+3]-pts[i*2+1])*t]};
 const bend=(s,i,near,far)=>{const a=at(s-far,i),b=at(s-near,i),c=at(s+near,i),d=at(s+far,i);return between([b[0]-a[0],b[1]-a[1]],[d[0]-c[0],d[1]-c[1]])};
 let g=null;const close=()=>{if(!g)return;const{s,i,a}=g,b=at(s-15,i),c=at(s+15,i);out.push({side:Math.abs(g.net)>BACK?'around':a>0?'right':'left',s,x:c[0],z:c[1],bx:b[0],bz:b[1]});g=null};
 for(let i=1;i<n-1;i++){const s=S[i];if(s<FIRST||s>L-DOOR)continue;const a=bend(s,i,0,ARM);if(Math.abs(a)<BEND)continue;
  // a step aside, round a kerb or a parked row, comes back to its old heading a few metres on: no turn
  const net=bend(s,i,ARM/2,ARM*1.5);if(Math.abs(net)<BEND)continue;
  // a rounded corner is many small bends: one turn, where it is sharpest. Next to a full about-turn the sign means nothing
  if(g&&s-g.end<ARM&&(a*g.a>0||Math.abs(net)>BACK||Math.abs(g.net)>BACK)){g.end=s;if(Math.abs(net)>Math.abs(g.net))g.net=net;if(Math.abs(a)>Math.abs(g.a)+.02){g.a=a;g.s=s;g.i=i}}else{close();g={s,i,a,net,end:s}}}
 close();return out}
