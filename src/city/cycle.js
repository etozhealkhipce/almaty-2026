// Cycle lanes in the last row beside the kerb: the posts between them and the cars, their marks, and where both break off. Which street has one says `cycle` in the small file of its zone
// (zones/README.md); street.js leaves the row to the bicycles. Everything is counted in metres along the lane from its first point, so the tiles agree with each other without asking.
import {CYCLE} from './zones/index.js';import {TILE} from './sim.js';
const STEP=7;// metres between the posts
/** all rows of a street of this width, the rule of scheme() in street.js */
const rows=l=>l.flags&1?Math.max(1,Math.round(l.w/3.35)):2*Math.max(1,Math.round(l.w/6.7));
/** adds T.cycle = {posts:[[x,z]], marks:[arguments of mark() in ground.js]} or null, and the posts to the things one runs into */
export function cycle(T,X,Z){if(T.cycle!==undefined)return;T.cycle=null;const posts=[],marks=[];
 for(const C of CYCLE){const to=(a,b)=>{const p=a+X-C.x,q=b+Z-C.z;return[p*C.ux+q*C.uz,q*C.ux-p*C.uz]},own=T.lines.filter(l=>l.cls<4&&C.has(l.P,X,Z));if(!own.length)continue;const wide=Math.max(...own.map(l=>l.w))/2,cut=[],stops=[],bars=[];
  // ---- the breaks: whatever comes over the kerb on this side (a street, a drive, a path), the zebras, the platforms of the stops
  // a cycle way of the map (class 8) that runs along the street is this lane once more and breaks nothing; one that crosses does
  const same=(l,p,q)=>l.cls===8&&Math.abs(q[1]-p[1])<Math.abs(q[0]-p[0])/2;
  for(const l of T.lines){if(own.includes(l))continue;let p=null;for(let i=0;i<l.P.length;i+=2){const q=to(l.P[i],l.P[i+1]);if(p&&!same(l,p,q)&&Math.min(p[1],q[1])<8.4&&Math.max(p[1],q[1])>wide*2/3){const at=o=>q[1]===p[1]?q[0]:p[0]+(q[0]-p[0])*Math.max(0,Math.min(1,(o-p[1])/(q[1]-p[1]))),a=at(wide*2/3-.5),b=at(wide+.5),h=l.cls>5?3:l.w/2+(l.cls<5?4:2);cut.push([Math.min(a,b)-h,Math.max(a,b)+h,l.cls<6])}p=q}}
  for(const v of T.zebras){const p=to(v[0],v[1]);if(Math.abs(p[1])<5){cut.push([p[0]-3,p[0]+3,false]);bars.push(p[0])}}for(const v of T.stops){const p=to(v[0],v[1]);if(p[1]>wide*2/3&&p[1]<wide+6){cut.push([p[0]-2,p[0]+2,false]);stops.push(p[0])}}
  cut.sort((a,b)=>a[0]-b[0]);const open=s=>s<3||s>C.L-3||cut.some(c=>s>c[0]&&s<c[1]);
  // a car that has just come out of a street or a drive still stands askew: no posts in the first metres after it
  const askew=s=>cut.some(c=>c[2]&&s>=c[1]&&s<c[1]+10);
  // green patches a metre and a half before and behind the streets and drives, where nothing else interrupts the lane
  const signs=cut.filter(c=>c[2]).flatMap(c=>[c[0]-2.8,c[1]+2.8]).filter(s=>![-1.3,0,1.3].some(d=>open(s+d)));
  for(const l of own){l.lanes=rows(l);/* the marks of the cars follow the cars */const edge=l.w/2-l.w/l.lanes,post=edge+.2,mid=(post+.22+l.w/2)/2,P=l.P;
   for(let i=0;i+3<P.length;i+=2){const a=to(P[i],P[i+1]),b=to(P[i+2],P[i+3]),lo=Math.min(a[0],b[0]),hi=Math.max(a[0],b[0]);if(hi-lo<.05)continue;const g=b[0]>a[0]?1:-1,d=Math.hypot(P[i+2]-P[i],P[i+3]-P[i+1]),ux=(P[i+2]-P[i])/d*g,uz=(P[i+3]-P[i+1])/d*g;
    /* s metres along the lane, o to the right of the middle of the street */const at=(s,o)=>{const t=(s-a[0])/(b[0]-a[0]);return[P[i]+(P[i+2]-P[i])*t-uz*o,P[i+1]+(P[i+3]-P[i+1])*t+ux*o]},put=(s,o,l,w,c=0)=>marks.push([...at(s,o),ux,uz,l,w,c]);
    for(let k=Math.ceil(lo/STEP);k*STEP<hi;k++){if(open(k*STEP)||askew(k*STEP))continue;const p=at(k*STEP,post);if(p[0]>=0&&p[1]>=0&&p[0]<TILE&&p[1]<TILE)posts.push(p)}
    // two solid lines with the posts between them, a dashed one in the middle; over the breaks two rows of squares, none on a zebra
    for(let k=Math.ceil(lo-.5);k+.5<hi;k++){const s=k+.5,br=open(s);for(const o of[post-.22,post+.22])if(!br)put(s,o,1.02,.1);else if(k%2===0&&!bars.some(b=>Math.abs(b-s)<2.6))put(s,o,.55,.3);if(!br&&k%5<2)put(s,mid,1.02,.1)}
    for(const s of stops)if(s>=lo&&s<hi)for(let o=post+.5,k=0;o<l.w/2-.1;o+=.5)put(s,o,2,.4,k++%2);
    for(const s of signs)if(s>=lo&&s<hi)for(const v of[1,-1])sign(marks,at(s,mid+v*(l.w/2-mid)*.5),ux*v,uz*v)}}}
 if(posts.length||marks.length)T.cycle={posts,marks};if(posts.length)(T.posts??=[]).push(...posts.map(p=>({x:p[0],z:p[1],r:.12,k:'post'})))}
/** a green patch with a bicycle and an arrow, for the riders who go the way (ux,uz) */
function sign(M,[x,z],ux,uz){const line=(a,b,c,d,w)=>{const l=Math.hypot(c-a,d-b),p=(a+c)/2,q=(b+d)/2,e=(c-a)/l,f=(d-b)/l;M.push([x+ux*p-uz*q,z+uz*p+ux*q,ux*e-uz*f,uz*e+ux*f,l,w,0])};/* a, c forward, b, d to the right */M.push([x,z,ux,uz,2.6,1,-1]);
 line(.35,0,1.1,0,.09);line(1.13,0,.83,.24,.09);line(1.13,0,.83,-.24,.09);
 for(const o of[-.24,.24])for(let k=0;k<6;k++){const p=a=>[-.62+Math.cos(a)*.17,o+Math.sin(a)*.17],a=p(k*Math.PI/3),b=p((k+1)*Math.PI/3);line(...a,...b,.04)}
 for(const[a,b,c,d]of[[-.62,-.24,-.62,-.02],[-.62,-.02,-.34,.14],[-.34,.14,-.34,-.12],[-.34,-.12,-.62,-.24],[-.34,-.12,-.62,-.02],[-.62,.24,-.24,.13]])line(a,b,c,d,.04)}
/* red and white of plastic that has stood in the sun and the dust of a street, by the rule of dusty() in zones/apply.js */const RED=[.385,.065,.057],WHITE=[.67,.67,.655],BAND=[[-.05,.3,RED],[.3,.42,WHITE],[.42,.53,RED],[.53,.65,WHITE],[.65,.75,RED]],N=6,R=.1,RIM=Array.from({length:N+1},(_,i)=>[Math.cos(i*Math.PI*2/N),Math.sin(i*Math.PI*2/N)]);
/** the posts: red with two white bands, 75 cm high, into a soup of the tile */
export function drawPosts(T,hg,X,Z,S){for(const[x,z]of T.cycle?.posts||[]){const y=hg.y(x+X,z+Z),v=(d,h)=>[x+d[0]*R,y+h,z+d[1]*R];for(let i=0;i<N;i++){const p=RIM[i],q=RIM[i+1],n=[(p[0]+q[0])/2,0,(p[1]+q[1])/2];for(const[a,b,c]of BAND)S.quad(v(q,a),v(p,a),v(p,b),v(q,b),n,null,c)}
  for(const k of[0,3])S.quad(...[k+3,k+2,k+1,k].map(i=>v(RIM[i%N],.75)),[0,1,0],null,RED)}}
