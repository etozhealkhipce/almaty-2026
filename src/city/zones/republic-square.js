// Zone republic: Republic Square as it is since the rebuilding of 2026 (LDA Design, High Garden Architects; opened 9 July 2026), Satpaev street from Nazarbaev (x -365) west to Zheltoksan (x -905).
// Outlines, the cycle track, the garden at the eastern end, canopies, dome and the building site: OpenStreetMap, edited October to December 2026. Looks, only looked at: Tengrinews (July and August 2026), the city's pictures (inalmaty.kz, inbusiness.kz, 9 July 2026),
// Kursiv (April and July 2026), covers of a walk on YouTube (2026); the two amphitheatres: a sphere on Wikimedia Commons (2 December 2022, CC BY-SA 4.0), unrolled and laid on the map.
// The beds and ponds north of the street are on no map: set by eye from the towers and the monument in the pictures, good to about ten metres. Monument, fountains, towers, white arcades and city hall: src/landmarks/models/square.js.
// Written by x along the northern kerb and metres beside it, + = south. Format: README.md here, tools: republic-parts.js.
import earcut from 'earcut';import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,road,tools} from './republic-parts.js';
const R=road([[2216.4,365],[2224.5,405],[2234,450],[2240.5,480],[2247,510],[2252.5,540],[2258,570],[2262.5,600],[2266,630],[2268,660],[2269,690],[2269.2,765],[2270.5,825],[2274,885],[2276.5,915]].map(([z,q])=>[z,q]));
/** a point of the square: x along the northern kerb, o metres to the south of it */
export const at=(x,o)=>{const[z,q]=R.at(-x,o);return[-q,z]};
const pairs=s=>s.split(' ').map(p=>p.split(',').map(Number)),TAU=Math.PI*2,sq=(v,k)=>Math.sign(v)*Math.abs(v)**k;
/** a bed with round ends that follows the kerb: from x0 to x1, from o0 to o1 */
const bed=(x0,x1,o0,o1,n=20)=>Array.from({length:n},(_,k)=>{const a=k*TAU/n;return r2(at((x0+x1)/2+(x1-x0)/2*sq(Math.cos(a),.45),(o0+o1)/2+(o1-o0)/2*sq(Math.sin(a),.7)))});
/** the same between two straight lines z(x): under the old trees */
const slab=(x0,x1,z0,z1,n=20)=>Array.from({length:n},(_,k)=>{const a=k*TAU/n,x=(x0+x1)/2+(x1-x0)/2*sq(Math.cos(a),.45),m=(z0(x)+z1(x))/2,h=(z1(x)-z0(x))/2-.5;return r2([x,m+h*sq(Math.sin(a),.6)])});
const band=(P,w)=>{const s=g=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return r2([p[0]-(b[1]-a[1])/l*w*g,p[1]+(b[0]-a[0])/l*w*g])});return[...s(1),...s(-1).reverse()]};

// ---------------------------------------------------------------- outlines
const W0=x=>2247.1-(x+902.6)*.0934,W1=x=>2261-(x+901.5)*.1028,E0=x=>2204.8-(x+463.2)*.0925,E1=x=>2225.1-(x+533.4)*.099;
/** clipped shrubs along the kerb; beds under the old trees before the arcades; two beds beside the monument */
const HEDGE=[[-893,-868],[-862,-836],[-830,-804],[-798,-776],[-770,-744],[-738,-724],[-531,-519],[-497,-473],[-467,-446],[-440,-420],[-414,-396]].map(([a,b])=>bed(a,b,-9,-5.4)),WOODW=[[-900,-874],[-869,-843],[-838,-812],[-807,-787]],WOODE=[[-532,-514],[-509,-497],[-461,-441],[-437,-413],[-409,-387]],
 WOOD=[...WOODW.map(([a,b])=>slab(a,b,W0,W1)),...WOODE.map(([a,b])=>slab(a,b,E0,E1))],MID=[bed(-716,-688,-27,-22),bed(-576,-558,-17.5,-11.5)];
/** the garden at the corner of Nazarbaev, straight from the map: islands with plants, lawns between two alleys */
const ISLES=['-416.2,2279 -447.5,2270.4 -451.6,2270.6 -455.2,2272.1 -458.7,2275.8 -459.7,2278.5 -459.8,2280.4 -458.9,2282.1 -457.2,2282.5','-460.4,2269.7 -461.8,2269.6 -463.4,2270.2 -464.7,2271.7 -464.7,2272.8 -463.6,2273.4 -461.9,2273 -460.1,2270.9','-481.9,2276.4 -482.6,2274.4 -484.8,2274 -486.3,2275.7 -485.5,2277.8 -483.2,2278.1','-468.1,2280.1 -468.9,2278.2 -470.4,2278.5 -470.9,2279.8 -469.3,2281','-486.1,2283.6 -487,2281.7 -488.9,2282.5 -488,2284.4','-451.2,2266.7 -450.5,2267.5 -437.3,2270.6 -436.8,2268.8 -435.5,2267.4 -432.3,2266.8 -431.4,2265.1 -432.6,2264.2 -439.1,2265.3 -441,2267.5 -448.9,2266.2','-423.7,2269.6 -431,2268.3 -434,2269.3 -434,2271.3 -421.3,2273.6 -419.6,2271.6','-419.8,2267.4 -422.5,2266 -422.8,2263.6 -421.2,2262.6 -409.5,2260.7 -407.7,2263.2 -410.2,2265.7','-403.4,2261.2 -404.3,2263.4 -399.4,2265.5 -395.9,2265.4 -391.7,2262.6 -386.4,2261.5 -386.8,2260.4 -394.6,2260.5 -397.5,2262.7 -401.9,2262.3','-375.3,2255.5 -380.4,2259.5 -381,2261.1 -377.2,2263.6 -372.7,2263.1 -372,2256.5','-377.2,2270.9 -381.6,2268 -383.9,2268.8 -380.4,2275.4 -372.3,2274.2 -372.9,2271.7'].map(pairs),
 GRASS=['-380.5,2249.1 -384.8,2252.4 -387.4,2253.6 -451.6,2263.5 -460.7,2266 -471,2270.5 -480.9,2270.3 -481.2,2268.1 -433.4,2258.5 -396.7,2251.5','-493.9,2288.6 -496.5,2289.3 -497.9,2292.5 -481,2290.9 -481.4,2287.1','-478.7,2286.9 -478.3,2290.6 -459.2,2288.9 -459.6,2285.2','-456.6,2284.9 -456.3,2288.6 -437.4,2286.9 -437.6,2283.3','-434.8,2283 -434.4,2286.5 -415.4,2284.8 -415.8,2281.4','-412.4,2281.1 -412.1,2284.5 -393.6,2282.8 -393.8,2279.4','-391,2279.2 -390.6,2282.6 -368.9,2280.7 -369.3,2277.8'].map(pairs);
/** the red cycle track along the southern side */
const TRACK=pairs('-370.5,2245.3 -400.2,2250.4 -417.2,2254.3 -493.2,2269.5 -501.1,2270.7 -533.2,2276 -610,2284.6 -655.9,2290.2 -712.5,2290.7 -753.3,2291.1 -806.5,2294.7 -839.9,2297 -895.4,2299');
/** sunken theatres: middle, radius, where the seats begin and end (radians, x to z); eight steps go down to a round stage */
const PIT=[[-672.4,2242.3,9.8,1.75,6.37],[-588.4,2230.6,10.8,2.88,7.33]],STAGE=4.2,DEEP=3.05,arc=(x,z,r,a,b,n)=>Array.from({length:n+1},(_,i)=>r2([x+Math.cos(a+(b-a)*i/n)*r,z+Math.sin(a+(b-a)*i/n)*r])),pit=([x,z,r,a,b])=>[...arc(x,z,r,a,b,30),...arc(x,z,STAGE,b,a+TAU,10)];
const RUBBER=[bed(-771,-744,-33.5,-22)];
export const inlay=[...[...HEDGE,...WOOD,...MID,...ISLES].map(r=>[11,r]),...GRASS.map(r=>[0,r]),[8,band(TRACK,1.25),[78,34,25,255]],...RUBBER.map(r=>[8,r,[96,74,58,255]]),...PIT.map(p=>[null,pit(p)])];

// ---------------------------------------------------------------- water: middle, half length, half width, turn; `path`: two basins with a winding path of amber gravel between them
const POND=[{c:[-478,2222.6],a:13,b:6.6,t:-.13,path:true},{c:at(-757,-14.6),a:8.5,b:3.5,t:0},{c:at(-549.5,-24.5),a:7.5,b:3.3,t:-.06}],turn=(p,u,v)=>[p.c[0]+Math.cos(p.t)*u-Math.sin(p.t)*v,p.c[1]+Math.sin(p.t)*u+Math.cos(p.t)*v],wind=u=>1.5*Math.sin(u*2.7);
/** rings of the basins, a kidney when there is no path */
const basins=p=>{if(!p.path)return[Array.from({length:28},(_,k)=>{const a=k*TAU/28,u=Math.cos(a),v=Math.sin(a);return turn(p,u*p.a,v*p.b+(1-u*u)*p.b*.35-(v<0?0:.45*p.b*Math.exp(-u*u*9)))})];
 return[-1,1].map(g=>{const L=[],M=[];for(let i=0;i<=16;i++){const u=-.93+1.86*i/16,e=p.b*Math.sqrt(1-u**4),s=wind(u)+g*1;L.push(turn(p,u*p.a,g*Math.max(e,g*s+1.4)));M.push(turn(p,u*p.a,s))}return[...L,...M.reverse()]})};
const WATER=POND.flatMap(p=>basins(p)),DOME=[-622.5,2319.7,9.7];

// ---------------------------------------------------------------- the library with a hotel, a frame of steel in the summer of 2026: two wings, storeys
const FRAME=[['-298.8,2423.3 -309,2320.1 -302.9,2319.5 -303.8,2310.4 -301.9,2310.2 -304.8,2281.3 -300.5,2280.9 -301.3,2272.5 -233.1,2266 -234.2,2295.2 -255.5,2296.9 -254.3,2305.3 -269.9,2307.9 -265.2,2359.8 -289.2,2367.2 -288.1,2379.1 -272.4,2377.6 -268.2,2420.4',3],['-259.2,2396.6 -264.6,2344.6 -259.8,2344.1 -263.4,2309.8 -243.4,2307.7 -244.2,2300.1 -225.6,2298.2 -230.9,2247.4 -217.9,2246.1 -212.8,2295.2 -197.1,2293.6 -193.9,2323.9 -187.7,2323.3 -185.5,2344.4 -242.8,2350.3 -238.2,2394.4',2]].map(([s,n])=>[pairs(s),n]);
const HOARD=[[-219,2223.3],[-288.8,2230],[-309.8,2246.1],[-319.2,2270.3],[-325.4,2289.1]];

export const houses=[],build=[],lamps=[],cars=[],ground=[],boards=[],masts=[];
const close=r=>[...r,r[0]],edge=PIT.map(p=>close(pit(p)));
export const fences=[...edge.map(P=>({kind:5,h:.45,P})),...WATER.map(P=>({kind:5,h:.45,P:close(P.map(r2))})),{kind:5,h:2.6,P:HOARD},{kind:5,h:1.2,P:arc(DOME[0],DOME[1],DOME[2]+.3,0,TAU,20)}];
/** nobody gets into the water or over the rim of the theatres */
export const shut=[...PIT.map(pit),...WATER.map(P=>P.map(r2))];
export const clear=[...PIT.map(([x,z,r])=>arc(x,z,r+1.5,0,TAU,16)),arc(DOME[0],DOME[1],DOME[2]+1,0,TAU,16),...FRAME.map(f=>f[0]),band(HOARD,1.5),band(TRACK,1.7)];
/** three driveways to the city hall cross the track: x from, to */
const DRIVE=[[-845,-836],[-811,-802],[-503.5,-498.5]];
/** white edges of the track and its broken middle line */
export const marks=TRACK.slice(1).flatMap((b,i)=>{const a=TRACK[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=Math.max(1,Math.round(l/4)),M=[];for(let k=0;k<n;k++){const x=a[0]+u[0]*l*(k+.5)/n,z=a[1]+u[1]*l*(k+.5)/n;if(DRIVE.some(([p,q])=>x>p-2.2&&x<q+2.2))continue;for(const g of[-1.12,1.12])M.push([+(x-u[1]*g).toFixed(2),+(z+u[0]*g).toFixed(2),u[0],u[1],l/n,.12,0,.135]);M.push([+x.toFixed(2),+z.toFixed(2),u[0],u[1],2,.1,0,.135])}return M});

// ---------------------------------------------------------------- what grows: old round trees in two rows before the arcades, young ones tied to frames, pines, blue spruces behind the theatres
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c},rnd=(x,z,k)=>{const v=Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return v-Math.floor(v)};
export const inside=(r,step,k,pad=.55)=>{const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),o=[];for(let x=Math.min(...xs);x<Math.max(...xs);x+=step)for(let z=Math.min(...zs);z<Math.max(...zs);z+=step){const p=r2([x+(rnd(x,z,k)-.5)*step*.8,z+(rnd(z,x,k)-.5)*step*.8]);if([[pad,0],[-pad,0],[0,pad],[0,-pad]].every(d=>pip(p[0]+d[0],p[1]+d[1],r)))o.push(p)}return o};
const OLD=[...WOODW.flatMap(([a,b])=>[a+5,(a+b)/2,b-5].flatMap(x=>[.3,.74].map(t=>[x+t*3,W0(x)+(W1(x)-W0(x))*t]))),...WOODE.flatMap(([a,b])=>(b-a<14?[(a+b)/2]:[a+4.5,(a+b)/2,b-4.5]).map((x,i)=>[x,E0(x)+(E1(x)-E0(x))*(i%2?.36:.66)]))].map(r2);
const YOUNG=[...HEDGE.flatMap(r=>{const x=r.map(p=>p[0]),a=Math.min(...x),b=Math.max(...x);return b-a<16?[at((a+b)/2,-7.2)]:[at(a+5,-7.2),at((a+b)/2,-7.2),at(b-5,-7.2)]}),...ISLES.filter((_,i)=>[0,5,6,7,9,10].includes(i)).map(r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]),[-440,2276],[-398,2255],[-425,2259.4],[-450,2264.3],...[-489,-470,-448,-426,-404,-380].map(x=>[x,2288.6+(x+489)*-.074])].map(r2).filter((p,i,L)=>!L.slice(0,i).some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<4));
const PINE=[at(-571,-14.5),at(-564,-14),at(-572,-28),at(-709,-24.5),at(-697,-24.5)].map(r2),SPRUCE=[-615,-606,-597,-588,-579,-570,-562].map(x=>[x,2213.4-(x+622.5)*.093]).concat([-703,-694,-685,-676,-667,-658].map(x=>[x,2221.2-(x+707.7)*.093])).map(r2);
export const trees=[...OLD.map(p=>[...p,+(8+rnd(...p,1)*2.5).toFixed(1),'oak']),...YOUNG.map(p=>[...p,+(5.8+rnd(...p,2)*1.6).toFixed(1),'birch']),...PINE.map(p=>[...p,+(6.5+rnd(...p,3)).toFixed(1),2]),...SPRUCE.map(p=>[...p,+(5.5+rnd(...p,4)*2).toFixed(1),3]),
 ...[...HEDGE.map(r=>[r,1.75,.9]),...WOOD.map(r=>[r,2.7,.8]),...MID.map(r=>[r,1.9,.8]),...ISLES.map(r=>[r,2,.8])].flatMap(([r,step,h],k)=>inside(r,step,k).map(p=>[...p,+(h+rnd(...p,5)*.5).toFixed(2),4])),
 // two shrubs in every tub on the steps, counted from the ground in the middle of the theatre
 ...PIT.flatMap(([x,z,r,a,b])=>Array.from({length:34*7},(_,q)=>[q%34,q/34|0]).filter(([k,i])=>i<7&&(k*5+i*3)%23===0).flatMap(([k,i])=>{const m=a+(b-a)*(k+.5)/34,d=(r-STAGE)/8,R=r-(i+.5)*d;return[-.38,.38].map(e=>[...r2([x+Math.cos(m)*R-Math.sin(m)*e,z+Math.sin(m)*R+Math.cos(m)*e]),+(.62+.16*Math.sin(k*2+i+e)).toFixed(2),4,[+(.7-(i+1)*DEEP/8).toFixed(2),x,z]])}))];

// ---------------------------------------------------------------- the picture
const GOLD=C('#b08a2e'),WOODC=C('#a8743c'),CONCR=[.31,.3,.275],RIM=C('#8f8d8a'),BRICK=C('#a5785f'),AMBER=C('#86683f'),IRON=[.028,.03,.034],SLATE=[.2,.196,.184],SLATE2=[.25,.243,.226],RUST=C('#7c3b2a'),DOMEG=[.1,.145,.165];
/** lamps of black cast iron with two scrolls: along both kerbs, round the monument, in the garden */
const LAMP=[-890,-864,-833,-801,-773,-741,-727,-516,-500,-470,-443,-417,-392].map(x=>[x,-3.4]).concat([-860,-782,-748,-690,-655,-620,-585,-548].map(x=>[x,19.2])).map(([x,o])=>[...at(x,o),...at(x,o+1)]).concat([[-650,2263.6],[-612,2260.5],[-700,2257],[-556,2242.5],[-466,2284.2],[-429,2281],[-386,2278.6]].map(p=>[...p,p[0],p[1]+1]));
const BENCH=pairs('-447.9,2282.4 -446.4,2288.5 -467.7,2284.4 -404.2,2279.3 -403.8,2284.6 -425.4,2280.3 -468.4,2276.3 -475,2272.4 -467.5,2290.6 -381.3,2282.3 -382.2,2276.8 -489.1,2286.1 -424.8,2286 -539.3,2287.6 -564.9,2289.7').concat([[-783,-11.5],[-740,-15],[-812,-11.8],[-850,-11.8],[-497,-13],[-458,-13],[-561,-20]].map(([x,o])=>at(x,o)));
const ARCH=[-452,-446,-440].map(x=>at(x,-11.6));
/** tubs with shrubs on the steps of the theatres: which piece of the ring, which step */
const tub=(k,i)=>i<7&&(k*5+i*3)%23===0;
export function draw(kit){const{S,X,Z,here,y,box:B,rod,hash}=kit,{post,loc,quad}=tools(kit);
 const mid=(P,f,step=99)=>{for(let k=0;k+1<P.length;k++){const[a,b]=[P[k],P[k+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue;const n=Math.max(1,Math.round(L/step));for(let i=0;i<n;i++){const x=a[0]+(b[0]-a[0])*(i+.5)/n,z=a[1]+(b[1]-a[1])*(i+.5)/n;if(here(x,z))f(x,z,(b[0]-a[0])/L,(b[1]-a[1])/L,L/n)}}};
 // ---- every bed has an edge of dark steel
 for(const r of[...HEDGE,...WOOD,...MID,...ISLES])mid(close(r),(x,z,tx,tz,l)=>{const g=loc([x,z]);B(S.met,g[0],g[1]+.12,g[2],tx,tz,l+.03,.24,.05,[.05,.04,.036])},4);
 // ---- frames of round wood round the young trees
 for(const p of YOUNG){if(!here(...p))continue;const g=loc(p,.1),c=[0,1,2].map(k=>[g[0]+Math.cos(k*TAU/3+p[0])*.75,g[1],g[2]+Math.sin(k*TAU/3+p[0])*.75]);c.forEach((q,k)=>{const n=c[(k+1)%3];rod(S.trim,q,[q[0],q[1]+1.55,q[2]],.05,WOODC);rod(S.trim,[q[0],q[1]+1.5,q[2]],[n[0],n[1]+1.5,n[2]],.045,WOODC)})}

 // ---- the sunken theatres: rings of grey stone that go down to the stage, walls beside the way to the underpass, a dark door
 for(const[x,z,r,a,b]of PIT){if(!here(x,z))continue;const Y=y(x,z)+.12,N=8,d=(r-STAGE)/N,n=34,p=(t,q,h)=>[x-X+Math.cos(t)*q,Y+h,z-Z+Math.sin(t)*q],top=(t,q)=>y(x+Math.cos(t)*q,z+Math.sin(t)*q)+.14-Y;
  for(let k=0;k<n;k++){const s=a+(b-a)*k/n,t=a+(b-a)*(k+1)/n,m=(s+t)/2,In=[-Math.cos(m),0,-Math.sin(m)];
   for(let i=0;i<N;i++){const R1=r-i*d,h=-(i+1)*DEEP/N,up=i?-i*DEEP/N:null,c=v=>[...SLATE2.map(q=>q*255),v],e=v=>[...SLATE.map(q=>q*204),v];S.slab.face([p(s,R1,h),p(t,R1,h),p(t,R1,up??top(t,R1)),p(s,R1,up??top(s,R1))],In,[e(150),e(150),e(40),e(40)],[[s*R1,i*1.2+.62],[t*R1,i*1.2+.62],[t*R1,i*1.2+.98],[s*R1,i*1.2+.98]]);S.slab.face([p(s,R1,h),p(t,R1,h),p(t,R1-d,h),p(s,R1-d,h)],[0,1,0],[c(170),c(170),c(25),c(25)],[[s*R1,i*1.2],[t*R1,i*1.2],[t*R1,i*1.2+.6],[s*R1,i*1.2+.6]]);if(tub(k,i))B(S.trim,...p(m,R1-d*.5,h+.25),-Math.sin(m),Math.cos(m),1.6,.5,.7,CONCR),B(S.trim,...p(m,R1-d*.5,h+.48),-Math.sin(m),Math.cos(m),1.4,.06,.5,[.05,.04,.03])}
   quad(S.trim,p(s,r+.55,top(s,r+.55)+.02),p(t,r+.55,top(t,r+.55)+.02),p(t,r-.02,top(t,r)+.02),p(s,r-.02,top(s,r)+.02),[0,1,0],[.2,.21,.215])}
  for(let k=0;k<24;k++){const u=k*TAU/24,v=u+TAU/24,c=[...SLATE2.map(q=>q*255),130],xy=t=>[Math.cos(t)*STAGE+20,Math.sin(t)*STAGE+20];S.slab.face([p(u,STAGE,-DEEP),p(v,STAGE,-DEEP),p(0,0,-DEEP)],[0,1,0],[c,c,[c[0],c[1],c[2],10]],[xy(u),xy(v),[20,20]])}
  for(let k=0;k<12;k++){const s=b+(a+TAU-b)*k/12,t=b+(a+TAU-b)*(k+1)/12,m=(s+t)/2,In=[-Math.cos(m),0,-Math.sin(m)],door=k>3&&k<8,hh=top(m,STAGE)+.95;quad(S.trim,p(s,STAGE,door?-.55:-DEEP),p(t,STAGE,door?-.55:-DEEP),p(t,STAGE,hh),p(s,STAGE,hh),In,CONCR);if(door)quad(S.trim,p(s,STAGE,-DEEP),p(t,STAGE,-DEEP),p(t,STAGE,-.55),p(s,STAGE,-.55),In,[.012,.013,.015]);quad(S.trim,p(s,STAGE+.3,0),p(t,STAGE+.3,0),p(t,STAGE+.3,hh),p(s,STAGE+.3,hh),In.map(v=>-v),CONCR);quad(S.trim,p(s,STAGE,hh),p(t,STAGE,hh),p(t,STAGE+.3,hh),p(s,STAGE+.3,hh),[0,1,0],SLATE2)}
  for(const t of[a,b]){const o=t===a?-1:1,n3=[Math.sin(t)*o,0,-Math.cos(t)*o];for(const[w,g]of[[0,1],[.3,-1]]){const q=(R1,h)=>{const v=p(t,R1,h);return[v[0]-n3[0]*w,v[1],v[2]-n3[2]*w]};quad(S.trim,q(STAGE,-DEEP),q(r,-DEEP),q(r,top(t,r)+.95),q(STAGE,top(t,STAGE)+.95),n3.map(v=>v*g),CONCR)}const u=p(t,(r+STAGE)/2,top(t,r)+.95);B(S.trim,u[0]-n3[0]*.15,u[1],u[2]-n3[2]*.15,Math.cos(t),Math.sin(t),r-STAGE,.08,.36,SLATE2)}}

 // ---- ponds: a low wall of warm brick with a grey cap, river stones along the inside, steel spouts and thin arcs of water
 WATER.forEach((r,w)=>{const m=[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length];if(!here(...m))return;const Y=y(...m)+.13,v=r.flatMap(p=>[p[0]-X,p[1]-Z]),t=earcut(v),q=i=>[v[i*2],Y+.27,v[i*2+1]];for(let i=0;i<t.length;i+=3)S.pool.face([q(t[i]),q(t[i+1]),q(t[i+2])],[0,1,0]);
  const R0=close(r);for(let k=0;k+1<R0.length;k++){const[a,b]=[R0[k],R0[k+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue;const tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,x=(a[0]+b[0])/2-X,z=(a[1]+b[1])/2-Z;B(S.trim,x,Y+.12,z,tx,tz,L+.12,.62,.34,BRICK);B(S.trim,x,Y+.46,z,tx,tz,L+.16,.1,.5,RIM);
   const n=Math.round(L/.42),s=pip(x+X-tz*.6,z+Z+tx*.6,r)?1:-1;for(let i=0;i<n;i++){const u=(i+.5)/n*L-L/2,o=(.42+hash(i,k+w*40,72)*.5)*s,c=.16+.3*hash(k,i+w*50,73),e=.16+.2*hash(i,k+w*31,74);B(S.trim,x+tx*u-tz*o,Y+.27,z+tz*u+tx*o,tx,tz,e*1.3,e*.8,e,[c,c*.93,c*.86])}}});
 for(const p of POND){if(!here(...p.c))continue;const Y=y(...p.c)+.13,P=(u,v,h)=>{const q=turn(p,u,v);return[q[0]-X,Y+h,q[1]-Z]};if(!p.path)continue;
  for(let i=0;i<20;i++){const u=-1+i/10,w=u+.1,q=(t,g)=>P(t*p.a,wind(Math.max(-.93,Math.min(.93,t)))+g*.86,.4);quad(S.trim,q(u,-1),q(w,-1),q(w,1),q(u,1),[0,1,0],AMBER.map(c=>c*(.9+.2*hash(i,3,75))))}
  for(const g of[-1,1])for(const[k,h]of[[1.02,.26],[1.055,.13]]){const q=P(g*p.a*k,wind(.93)*g,h-.1);B(S.trim,...q,Math.sin(p.t),-Math.cos(p.t),2.6,.2,.5,PALE)}
  for(let i=0;i<10;i++){const u=-.72+.16*i,g=i%2?1:-1,a=P(u*p.a,wind(u)+g*1.75,.2),b=P((u+.12)*p.a,wind(u)-g*2.6,.3);rod(S.met,a,[a[0],a[1]+.42,a[2]],.2,[.5,.51,.52]);for(let k=0;k<9;k++){const f=t=>[a[0]+(b[0]-a[0])*t,a[1]+.42+(b[1]-a[1]-.42)*t+2.5*4*t*(1-t),a[2]+(b[2]-a[2])*t];rod(S.gl,f(k/9),f((k+1)/9),.022,[.7,.76,.8])}}}

 // ---- lamps, benches, white tubs on the kerb, gates cut like mountains
 for(const[x,z,x1,z1]of LAMP){if(!here(x,z))continue;const g=loc([x,z],.1),l=Math.hypot(x1-x,z1-z),t=[(x1-x)/l,(z1-z)/l],H=6.6;rod(S.met,g,[g[0],g[1]+1,g[2]],.17,IRON);rod(S.met,[g[0],g[1]+1,g[2]],[g[0],g[1]+H,g[2]],.075,IRON);for(const h of[.25,1.02,1.5])rod(S.met,[g[0],g[1]+h,g[2]],[g[0],g[1]+h+.09,g[2]],h<1?.21:.13,GOLD);post(g[0],g[2],.2);
  for(const s of[-1,1]){let q=[g[0],g[1]+H-.5,g[2]];for(const[u,h]of[[.35,.1],[.62,.42],[.95,.5],[1.15,.25],[1.15,.02]]){const n=[g[0]+t[0]*u*s,g[1]+H-.5+h,g[2]+t[1]*u*s];rod(S.met,q,n,.035,IRON);q=n}B(S.met,q[0],q[1]-.12,q[2],1,0,.44,.16,.44,IRON);B(S.gl,q[0],q[1]-.34,q[2],1,0,.27,.3,.27,[.8,.74,.6])}}
 for(const p of BENCH){if(!here(...p))continue;const g=loc(p,.13);B(S.trim,g[0],g[1]+.2,g[2],.995,-.095,2,.4,.62,CONCR);B(S.trim,g[0],g[1]+.44,g[2],.995,-.095,1.9,.07,.56,WOODC);B(S.trim,g[0]+.03,g[1]+.72,g[2]+.3,.995,-.095,1.9,.34,.06,WOODC);for(const u of[-.6,0,.6])post(g[0]+u,g[2]-u*.095,.32)}
 for(let x=-832;x<-776;x+=3.4){const p=at(x,-1.3);if(!here(...p))continue;const g=loc(p,.13);B(S.trim,g[0],g[1]+.24,g[2],1,0,.42,.48,.42,PALE);post(g[0],g[2],.3)}
 ARCH.forEach((p,i)=>{if(!here(...p))return;const g=loc(p,.1),k=1.12-i*.1,Q=[[-2,0],[-2,2.6],[-1.25,3.1],[-.85,2.75],[0,3.7],[.7,2.7],[1.3,3.1],[2,2.6],[2,0]].map(([u,h])=>[g[0]-.2*u*k*.1,g[1]+h*k,g[2]+u*k*.75]);for(let j=0;j+1<Q.length;j++)rod(S.met,Q[j],Q[j+1],.1,GOLD);for(const q of[Q[0],Q[8]])post(q[0],q[2],.2)});

 // ---- the playground under the trees: two huts of round wood with pointed roofs, a black tube to slide in, a swing
 {const c=at(-762,-27.5);if(here(...c)){for(const[u,o,h]of[[-765,-29,3.1],[-759.5,-26.5,3.7]]){const g=loc(at(u,o),.1);for(const a of[-1,1])for(const b of[-1,1]){rod(S.trim,[g[0]+a*1.15,g[1],g[2]+b*1.15],[g[0]+a*1.05,g[1]+h,g[2]+b*1.05],.09,WOODC);post(g[0]+a*1.15,g[2]+b*1.15,.2);quad(S.trim,[g[0]-1.4*a,g[1]+h,g[2]+1.4*a],[g[0]+1.4*a,g[1]+h,g[2]+1.4*a],[g[0],g[1]+h+1.7,g[2]],[g[0],g[1]+h+1.7,g[2]],[0,.6,.8*a],WOODC);quad(S.trim,[g[0]+1.4*a,g[1]+h,g[2]-1.4],[g[0]+1.4*a,g[1]+h,g[2]+1.4],[g[0],g[1]+h+1.7,g[2]],[g[0],g[1]+h+1.7,g[2]],[.8*a,.6,0],WOODC)}B(S.trim,g[0],g[1]+1.5,g[2],1,0,2.3,.1,2.3,WOODC);B(S.trim,g[0],g[1]+1.9,g[2]-1.1,1,0,2.2,.7,.06,WOODC)}
   const a=loc(at(-758.3,-26.5),1.75),b=loc(at(-753.5,-25.5),.45);rod(S.met,a,b,.42,DARK);const q=[-751.5,-746].map(u=>at(u,-29).map((v,i)=>v-[X,Z][i])),h=y(at(-749,-29)[0],at(-749,-29)[1])+.1;for(const[u,v]of q)for(const s of[-1,1]){rod(S.trim,[u,h+2.5,v],[u,h,v+s*1.2],.09,WOODC);post(u,v+s*1.2,.2)}rod(S.trim,[q[0][0],h+2.5,q[0][1]],[q[1][0],h+2.5,q[1][1]],.09,WOODC);for(const t of[.3,.7]){const u=q[0][0]+(q[1][0]-q[0][0])*t,v=q[0][1]+(q[1][1]-q[0][1])*t;for(const e of[-.4,.4])rod(S.met,[u+e,h+2.5,v],[u+e,h+.55,v],.018,DARK);B(S.met,u,h+.52,v,1,0,.95,.08,.95,DARK)}}}

 // ---- the glass dome over the underground arcade
 if(here(DOME[0],DOME[1])){const[x,z,r]=DOME,Y=y(x,z)+.15,H=5,n=24,m=6,rr=(r*r+H*H)/(2*H),A=Math.asin(r/rr),p=(k,j)=>{const f=A*(1-j/m),t=k*TAU/n;return[x-X+Math.cos(t)*rr*Math.sin(f),Y+.6+rr*Math.cos(f)-(rr-H),z-Z+Math.sin(t)*rr*Math.sin(f)]};
  for(let k=0;k<n;k++){const t=(k+.5)*TAU/n;quad(S.trim,[x-X+Math.cos(k*TAU/n)*r,Y-.2,z-Z+Math.sin(k*TAU/n)*r],[x-X+Math.cos((k+1)*TAU/n)*r,Y-.2,z-Z+Math.sin((k+1)*TAU/n)*r],p(k+1,0),p(k,0),[Math.cos(t),0,Math.sin(t)],WHITE);for(let j=0;j<m;j++){const f=A*(1-(j+.5)/m);quad(S.met,p(k,j),p(k+1,j),p(k+1,j+1),p(k,j+1),[Math.cos(t)*Math.sin(f),Math.cos(f),Math.sin(t)*Math.sin(f)],DOMEG);if(j<m-1||k%2)rod(S.met,p(k,j),p(k,j+1),.05,PALE);rod(S.met,p(k,j),p(k+1,j),.05,PALE)}}}

 // ---- the building site at the corner of Nazarbaev: frames of rust-red steel with bare floors, a yellow crane, boards in blue and white round it
 FRAME.forEach(([P,floors],w)=>{const n0=P.reduce((a,p)=>p[1]<a[1]?p:a);if(!here(...n0))return;const Y=y(...n0),FH=4.6,v=P.flatMap(p=>[p[0]-X,p[1]-Z]),t=earcut(v);
  for(let f=1;f<=floors;f++){const h=Y+f*FH;for(const[e,g,c]of[[0,1,[.42,.41,.39]],[-.3,-1,[.2,.19,.18]]])for(let i=0;i<t.length;i+=3)quad(S.trim,...[0,1,2,2].map(k=>[v[t[i+k]*2],h+e,v[t[i+k]*2+1]]),[0,g,0],c)}
  P.forEach((a,i)=>{const b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,n=Math.max(1,Math.round(L/7));for(let f=1;f<=floors;f++)B(S.met,(a[0]+b[0])/2-X,Y+f*FH-.3,(a[1]+b[1])/2-Z,tx,tz,L,.55,.3,RUST,true);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n,g=Math.min(Y,y(x,z))-.2;B(S.met,x-X,(g+Y+floors*FH+1)/2,z-Z,tx,tz,.34,Y+floors*FH+1-g,.34,RUST);post(x-X,z-Z,.35)}})});
 {const c=[-238,2259];if(here(...c)){const g=loc(c),H=34,Q=[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]],YE=C('#d29a1e'),b=[g[0]+15,g[1]+H+22,g[2]+13];Q.forEach(([a,e],k)=>{const[a1,e1]=Q[(k+1)%4];rod(S.met,[g[0]+a,g[1],g[2]+e],[g[0]+a,g[1]+H,g[2]+e],.1,YE);for(let h=0;h<H;h+=2.4)rod(S.met,[g[0]+a,g[1]+h,g[2]+e],[g[0]+a1,g[1]+h+2.4,g[2]+e1],.05,YE)});for(const e of[-.6,.6])rod(S.met,[g[0]+e,g[1]+H,g[2]-e],[b[0],b[1],b[2]],.12,YE);rod(S.met,[g[0],g[1]+H,g[2]],[g[0]-6,g[1]+H+1,g[2]-5],.3,YE);rod(S.met,[g[0]-4,g[1]+H+7,g[2]-3.4],b,.04,DARK);rod(S.met,[g[0],g[1]+H,g[2]],[g[0]-4,g[1]+H+7,g[2]-3.4],.09,YE);B(S.met,g[0]-6,g[1]+H,g[2]-5,.77,.64,2.4,2,1.6,CONCR);rod(S.met,b,[b[0],b[1]-14,b[2]],.03,DARK);post(g[0],g[2],1.3)}}
 {let j=0;mid(HOARD,(x,z,tx,tz,l)=>{const g=loc([x-tz*.3,z+tx*.3]),k=j++;/* in front of the railing of the map */B(S.met,g[0],g[1]+1.25,g[2],tx,tz,l-.04,2.7,.1,hash(k,5,76)<.35?PALE:hash(k,6,76)<.6?[.03,.13,.27]:[.05,.25,.33],true);if(k%2)for(const s of[-1,1])B(S.met,g[0]-tz*.07*s,g[1]+1.55,g[2]+tx*.07*s,tx,tz,l*.6,.9,.03,hash(k,7,76)<.5?WHITE:[.32,.4,.45],true)},3)}
}
