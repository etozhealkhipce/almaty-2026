// WHERE THE STREET LIFE STANDS: roads and pavements round a point, for the traffic, the people.
// Nothing in src/traffic.js, src/people.js or src/street/* reads the map any other way than through this object (and `at`),
// so the streamed city only has to write a second implementation. createWorldSource(W, at) below is the first one: the
// hand-made centre from world.json, all of it in memory at once. No three.js here, it runs in node.
//
// source = {
//  at(x,z)              surface code: 0 grass, 1 road, 2 pavement, 3 ditch, 4 house, 9 not loaded / outside. Must answer at once.
//  lanes(x,z,r,out)     fills and returns `out` with every lane that comes within r metres of (x,z). Called about once a second.
//  pavement(x,z)        the walking grid round (x,z), see below. Called every frame: return the SAME object while it still fits.
//  parked               array of parked cars {x,z,ux,uz,ty 0..2,...}, always the same array and the same objects. To stream them, move
//                       a slot (x=1e6 hides it) and set slot.still=true: life.js redraws it (solids.js copies them once, at the start)
//  busStops             [[x,z,ux,uz]…], the kerb point and the way the bus faces
//  lit(x,z)             is there a traffic light within 32 m
//  signals(x,z,r)       → [{x,z,half}] junctions with lights, widest first
// }
//
// LANE, one driving line of one street in one direction:
//  {id, w (street width, m), lw (lane width), l (0 = next to the middle), outer (next to the kerb), one (one-way street),
//   left, right         the neighbour lane in the same direction or null: cars change lanes along these
//   pts: [[x,z,ux,uz,v]…] one point per metre; (ux,uz) unit direction of travel, v = speed limit there (99 = none). Right = (-uz,ux)
//   box: [x0,z0,x1,z1], from, to   true when that end simply runs on past the edge of the map (cars fade out there)
//   J: [{d, x, z, half, lit, ew, right, left}] junctions along it, by d: d = index of the crossing point in pts, half = half the
//       width of the crossing street, lit = has lights, ew = which half of the light cycle it obeys (sim.go(ew)),
//       right / left = {lane,k} where a car that turns joins the other street (k = index in lane.pts of the crossing), or null}
//   next: {lane,k} the lane goes on in another piece (a tile border, a street cut at a junction), or undefined
//  Lanes may appear and vanish between two calls. A car keeps the points it already has (they are shared, never edited), and a
//  lane that ends without a J to turn at and without next is the end of the loaded world: load further than the ring of the traffic (RING below).
//
// PAVEMENT WINDOW: a grid of 1 m cells, {x0,z0,w,h, cost,open,yard: Uint8Array(w*h), zeb: Uint16Array(w*h), zebras}
//  cost  0 closed, 1 pavement, 2 crossing, 3 edge of the pavement, 4 yard drive     open  1 = one can stand there (stepping aside)
//  yard  1 = a yard drive, walkable everywhere          zeb  0 or 1 + index into zebras: [{x,z,ew,lit,w}] (ew = the way ACROSS the road)
//  The city: build the next window (about 400 m wide, player in the middle) in slices of a millisecond, and hand it over only when it
//  is finished; people.js moves everybody's route over to it. `rasterPavement` below makes one from polylines, circles and `at`.
//
// How far things reach, metres from the player: cars live in a ring of RING.car, people in RING.man.
import {rng} from '../util.js';
export const RING={car:[110,235,290],man:[55,125,150]};// not nearer than, not farther than, given up beyond
/** by ty: 0 saloon, 1 crossover, 2 small car, 3 small bus, 4 van or minibus, 5 city bus of 12 m. What a car looks like inside its kind is c.look (life.js) */
export const LEN=[4.7,4.7,4.2,7.75,6.05,11.9],HW=[.92,.95,.89,1.2,1.06,1.25],BUS=[0,0,0,1,0,1];

export function createWorldSource(W,at,{seed=31,yards=110,window=0}={}){
 const R=rng(seed),B=W.bounds,inB=(x,z,m)=>x>B.x0-m&&x<B.x1+m&&z>B.z0-m&&z<B.z1+m;
 // ---- streets: the centreline every metre, smoothed heading, the longest stretch on the map
 const st=W.streets.map(s=>{const P=[];for(let i=0;i<s.P.length;i+=2)P.push([s.P[i],s.P[i+1]]);
  const C=[];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<L;d++)C.push([a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L])}C.push(P.at(-1));
  let best=[0,0],a=-1;for(let i=0;i<=C.length;i++){const ok=i<C.length&&inB(C[i][0],C[i][1],50);if(ok&&a<0)a=i;if(!ok&&a>=0){if(i-a>best[1]-best[0])best=[a,i];a=-1}}
  const Q=C.slice(...best),n=Q.length;const c=Q.map((p,i)=>{const u=Q[Math.max(0,i-6)],v=Q[Math.min(n-1,i+6)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[p[0],p[1],(v[0]-u[0])/l,(v[1]-u[1])/l]});
  const f=Q[0],l=Q[n-1];return{n:s.n,w:s.w,one:s.one,c,L:n,ew:n>1&&Math.abs(l[0]-f[0])>Math.abs(l[1]-f[1]),ends:n>1?[!inB(f[0],f[1],0),!inB(l[0],l[1],0)]:[0,0],J:[],lanes:[],park:false}}).filter(s=>s.L>120);
 for(const s of st)for(const t of st)if(s!==t&&s.ew!==t.ew){let b=1e9,bi=0,bj=0;for(let i=0;i<s.L;i+=3)for(let j=0;j<t.L;j+=6){const d=Math.hypot(s.c[i][0]-t.c[j][0],s.c[i][1]-t.c[j][1]);if(d<b){b=d;bi=i;bj=j}}
  b=1e9;const i0=bi,j0=bj;for(let i=Math.max(0,i0-5);i<Math.min(s.L,i0+6);i++)for(let j=Math.max(0,j0-8);j<Math.min(t.L,j0+9);j++){const d=Math.hypot(s.c[i][0]-t.c[j][0],s.c[i][1]-t.c[j][1]);if(d<b){b=d;bi=i;bj=j}}if(b<2.5)s.J.push({d:bi,t,dt:bj,x:s.c[bi][0],z:s.c[bi][1]})}
 let ids=0;
 for(const s of st){s.J.sort((a,b)=>a.d-b.d);const two=!s.one,tot=Math.max(1,Math.round(s.w/3.35/(two?2:1)));s.lw=s.w/(tot*(two?2:1));s.nl=tot;
  // cars either park along a street or drive its outer lane, never both
  s.park=s.w<9?!(s.ends[0]&&s.ends[1]&&s.L>500):R()<.4;
  for(const dir of two?[1,-1]:[1])for(let l=0;l<tot;l++){if(s.park&&(s.w<9||l===tot-1))continue;const o=two?(l+.5)*s.lw:(l+.5-tot/2)*s.lw;
   const pts=[];for(let k=0;k<s.L;k++){const i=dir>0?k:s.L-1-k,c=s.c[i],ux=c[2]*dir,uz=c[3]*dir;pts.push([c[0]-uz*o,c[1]+ux*o,ux,uz,99])}
   let bad=0;for(const p of pts)for(const q of[-1,1])if(at(p[0]-p[3]*q,p[1]+p[2]*q)!==1)bad++;
   const lane={id:ids++,s,w:s.w,lw:s.lw,one:!!s.one,dir,l,o,pts,bad:bad/pts.length/2,outer:l===tot-1,left:null,right:null,from:s.ends[dir>0?0:1],to:s.ends[dir>0?1:0],J:[],box:null};
   {let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}lane.box=[a,b,c,d]}
   if(lane.bad<.04)s.lanes.push(lane)}
  for(const a of s.lanes)for(const b of s.lanes)if(a.dir===b.dir&&b.l===a.l+1){a.right=b;b.left=a}}
 // lights: where the map has them, and where two driven streets meet; elsewhere cars simply keep going
 const extra=[],near=(x,z)=>W.signals.some(p=>Math.hypot(p[0]-x,p[1]-z)<20);
 for(const s of st)for(const j of s.J){const node=near(j.x,j.z);j.lit=node||(s.lanes.length>0&&j.t.lanes.length>0);if(j.lit&&!node&&s.ew&&inB(j.x,j.z,0))extra.push([j.x,j.z])}
 const turn=(p,j,left)=>{let best=null,bs=-1e9;for(const L of j.t.lanes){const k=L.dir>0?j.dt:j.t.L-1-j.dt,m=L.pts[k],cr=p[2]*m[3]-p[3]*m[2];if(left?cr>-.5:cr<.5)continue;if(L.pts.length-k<40)continue;const sc=(L.outer?1:0)*(left?-1:1);if(sc>bs){bs=sc;best={lane:L,k}}}return best};
 for(const s of st)for(const L of s.lanes)L.J=s.J.map(j=>{const d=L.dir>0?j.d:s.L-1-j.d,p=L.pts[Math.min(L.pts.length-1,Math.max(0,d))];return{d,x:j.x,z:j.z,half:j.t.w/2,lit:j.lit,ew:s.ew,right:turn(p,j,false),left:turn(p,j,true)}}).sort((a,b)=>a.d-b.d);
 const all=st.flatMap(s=>s.lanes);

 // ---- parked cars: clear of junctions, crossings and bus stops
 const pick=()=>{const q=R();return q<.46?0:q<.72?1:q<.93?2:0};
 const parked=[],park=(x,z,ux,uz,ty,more)=>parked.push({x,z,ux,uz,ty,pit:0,pv:0,rol:0,rv:0,st:0,v:0,...more});
 for(const s of st)if(s.park)for(const g of s.one?[1]:[1,-1])for(let d=10;d<s.L-10;d+=6.3+R()*1.2){if(R()<.42)continue;const c=s.c[d|0],o=g*(s.w/2-1.08),x=c[0]-c[3]*o,z=c[1]+c[2]*o,ux=c[2]*g,uz=c[3]*g;
  if(W.inter.some(p=>Math.hypot(p[0]-x,p[1]-z)<s.w/2+13)||W.zebra.some(p=>Math.hypot(p[0]-x,p[1]-z)<Math.hypot(p[4]/2,8.2))||(W.busStops||[]).some(p=>Math.hypot(p[0]-x,p[1]-z)<13))continue;
  let ok=inB(x,z,30);for(const a of[-2.4,-1.2,0,1.2,2.4])for(const b of[-.95,.95])if(at(x+ux*a-uz*b,z+uz*a+ux*b)!==1)ok=false;
  // a drive leaves the kerb line here
  for(const a of[-3.4,0,3.4])if(at(x+ux*a-uz*1.75,z+uz*a+ux*1.75)===1)ok=false;if(ok&&!parked.some(p=>Math.hypot(p.x-x,p.z-z)<5.6))park(x,z,ux,uz,pick())}
 // yards: cars stand on the verge along the drives, never in the park or by the big streets
 {const Pk=W.park,inPark=(x,z)=>{let c=false;for(let i=0,j=Pk.length-2;i<Pk.length;j=i,i+=2)if((Pk[i+1]>z)!==(Pk[j+1]>z)&&x<(Pk[j]-Pk[i])*(z-Pk[i+1])/(Pk[j+1]-Pk[i+1])+Pk[i])c=!c;return c},far=(x,z)=>st.every(s=>s.c.every((c,i)=>i%6||Math.hypot(c[0]-x,c[1]-z)>s.w/2+9)),Y=rng(seed+9),tg=new Map();for(const t of W.trees){const k=(t[0]>>3)+','+(t[1]>>3);tg.has(k)||tg.set(k,[]);tg.get(k).push(t)}const tree=(x,z)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const t of tg.get(((x>>3)+i)+','+((z>>3)+j))||[])if(Math.hypot(t[0]-x,t[1]-z)<1.5)return true;return false};
  const fence=(x,z)=>(W.fences||[]).some(f=>{for(let i=0;i+3<f.length;i+=2){const dx=f[i+2]-f[i],dz=f[i+3]-f[i+1],l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-f[i])*dx+(z-f[i+1])*dz)/l));if(Math.hypot(x-f[i]-dx*t,z-f[i+1]-dz*t)<3)return true}return false});
  let n=0;for(let k=0;k<60000&&n<yards;k++){const x=B.x0+20+Y()*(B.x1-B.x0-40),z=B.z0+20+Y()*(B.z1-B.z0-40);if(at(x,z)!==0)continue;const a0=Y()*Math.PI;let best=null;for(let q=0;q<12&&!best;q++){const a=a0+q*Math.PI/12,ux=Math.cos(a),uz=Math.sin(a);let ok=true;for(const e of[-2.5,-1.25,0,1.25,2.5]){for(const f of[-1.05,0,1.05])if(at(x+ux*e-uz*f,z+uz*e+ux*f)!==0){ok=false;break}if(!ok)break}if(!ok)continue;for(const g of[1,-1])if([-2,0,2].every(e=>at(x+ux*e-uz*1.75*g,z+uz*e+ux*1.75*g)===1))best={ux:ux*g,uz:uz*g}}
   if(!best||inPark(x,z)||tree(x,z)||tree(x+best.ux*1.7,z+best.uz*1.7)||tree(x-best.ux*1.7,z-best.uz*1.7)||parked.some(p=>Math.hypot(p.x-x,p.z-z)<5.6)||W.lamps.some(l=>Math.hypot(l[0]-x,l[1]-z)<3)||fence(x,z)||!far(x,z))continue;park(x,z,best.ux,best.uz,Y()*3|0,{y:.14,yard:true});n++}}

 const lit=(x,z,r=32)=>W.signals.some(p=>Math.hypot(p[0]-x,p[1]-z)<r)||st.some(s=>s.J.some(j=>j.lit&&Math.hypot(j.x-x,j.z-z)<r));
 const signals=(x,z,r,out=[])=>{out.length=0;for(const s of st)for(const j of s.J)if(j.lit&&Math.hypot(j.x-x,j.z-z)<r&&!out.some(o=>Math.hypot(o.x-j.x,o.z-j.z)<30))out.push({x:j.x,z:j.z,half:Math.max(s.w,j.t.w)/2,w:s.w+j.t.w});return out.sort((a,b)=>b.w-a.w||Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))};
 const lanes=(x,z,r,out=[])=>{out.length=0;for(const L of all){const b=L.box;if(x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)out.push(L)}return out};

 // ---- pavement: one window over the whole map, or (window = its width in metres) a moving one, the way the city will do it
 const g=W.glory,data={majors:W.majors||[],streets:W.streets,zebra:W.zebra,lit,posts:[...W.trees.map(t=>[t[0],t[1],.85]),...W.lamps.map(l=>[l[0],l[1],.75]),...(W.posts||[]).map(l=>[l[0],l[1],.6]),...(W.busStops||[]).flatMap(s=>[-1.6,-.5,.5,1.6].map(o=>[s[0]+s[2]*o,s[1]+s[3]*o,1.2])),...parked.flatMap(p=>[-1.7,0,1.7].map(o=>[p.x+p.ux*o,p.z+p.uz*o,1.4])),[W.flame[0],W.flame[1],2]],
  closed:[[W.flame[0],W.flame[1],7,7],[(g[0]+g[4])/2,(g[1]+g[5])/2,4,11]]};
 let win=null;const X0=B.x0+4,Z0=B.z0+4,WW=Math.floor(B.x1-B.x0-8),HH=Math.floor(B.z1-B.z0-8);
 const pavement=(x,z)=>{if(!window)return win??=rasterPavement(data,at,X0,Z0,WW,HH);
  if(win&&Math.abs(x-win.x0-win.w/2)<window/4&&Math.abs(z-win.z0-win.h/2)<window/4)return win;
  return win=rasterPavement(data,at,Math.floor(x-window/2),Math.floor(z-window/2),window,window)};
 return{at,lanes,pavement,parked,busStops:W.busStops||[],lit,signals,st,all,extra,bounds:B}}

/** The walking grid of a window. data: {majors:[{w,P:[x,z,…]}] closed except at crossings, streets: same, zebra:[[x,z,ux,uz,width]…] (u = along
 *  the road), lit(x,z), posts:[[x,z,r]…] trees, poles, parked cars, closed:[[x,z,half x,half z]…]} */
export function rasterPavement(data,at,x0,z0,w,h){
 const N=w*h,cost=new Uint8Array(N),open=new Uint8Array(N),yard=new Uint8Array(N),zeb=new Uint16Array(N);
 const X=c=>x0+c%w+.5,Z=c=>z0+Math.floor(c/w)+.5,cell=(x,z)=>{const i=Math.floor(x-x0),j=Math.floor(z-z0);return i<0||j<0||i>=w||j>=h?-1:j*w+i};
 for(let c=0;c<N;c++){const x=X(c),z=Z(c),a=at(x,z);open[c]=a<=2?1:0;const wall=at(x+.5,z)===4||at(x-.5,z)===4||at(x,z+.5)===4||at(x,z-.5)===4;if(wall)open[c]=0;if(a===2&&!wall)cost[c]=at(x-.25,z-.25)===2&&at(x+.25,z-.25)===2&&at(x-.25,z+.25)===2&&at(x+.25,z+.25)===2?1:3;else if(a===1&&!wall)cost[c]=4}
 const along=(f,r,L0)=>{for(const m of L0){const P=m.P;for(let i=0;i+3<P.length;i+=2){const L=Math.hypot(P[i+2]-P[i],P[i+3]-P[i+1]);for(let d=0;d<=L;d+=1){const x=P[i]+(P[i+2]-P[i])*d/(L||1),z=P[i+1]+(P[i+3]-P[i+1])*d/(L||1),q=Math.ceil(m.w/2+r);if(x<x0-q||z<z0-q||x>x0+w+q||z>z0+h+q)continue;for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)if(a*a+b*b<=(m.w/2+r)**2){const c=cell(x+a,z+b);if(c>=0)f(c)}}}}};
 for(let c=0;c<N;c++)if(cost[c]===4)yard[c]=1;along(c=>{yard[c]=0},2,data.streets);
 along(c=>{if(cost[c]===4)cost[c]=open[c]=yard[c]=0},.6,data.majors);
 const zebras=data.zebra.map(q=>({x:q[0],z:q[1],ew:Math.abs(q[2])>Math.abs(q[3]),lit:data.lit(q[0],q[1]),w:q[4]}));
 data.zebra.forEach(([x,z,ux,uz,wd],k)=>{for(let o=-wd/2-1.6;o<=wd/2+1.6;o+=.5)for(let a=-1.5;a<=1.5;a+=.5){const px=x-uz*o+ux*a,pz=z+ux*o+uz*a,c=cell(px,pz);if(c<0)continue;const s=at(px,pz);if(s===4)continue;if(Math.abs(o)<wd/2+.3){cost[c]=2;zeb[c]=k+1}else if(s===1||s===3)cost[c]=2}});
 for(const[x,z,r]of data.posts)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const c=cell(x+a,z+b);if(c>=0&&Math.hypot(X(c)-x,Z(c)-z)<r)cost[c]=open[c]=0}
 for(const[x,z,p,q]of data.closed)for(let a=-p;a<=p;a++)for(let b=-q;b<=q;b++){const c=cell(x+a,z+b);if(c>=0)cost[c]=open[c]=0}
 return{x0,z0,w,h,cost,open,yard,zeb,zebras}}
