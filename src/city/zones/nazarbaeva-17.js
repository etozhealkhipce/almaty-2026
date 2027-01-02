// Nazarbaev, Nogaybaev to Radishchev. KartaView 5948025 and 6204857 (2022), OSM deck and house outlines.
import {O} from './kit.js';
import {C,tools} from './republic-parts.js';
import {streetMast,streetObjects,bendSign,noseSign,wBeam,fence} from './street-kit.js';

const L=Math.hypot(251,295),U=[-251/L,-295/L],KERB=.17;
const WEST=new Set([31009,31090]),EAST=new Set([31091,31226]);
const main=s=>WEST.has(s.edge)||EAST.has(s.edge);
const station=(x,z)=>(x+781)*U[0]+(z+1964)*U[1];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);

// The 2.6 m walks overlap the 10 m carriageways, putting the outside beams
// across the east landing. Keep the ground exits and join each upper landing
// to the same point as its walk. Offsets along the outward bridge normal.
const WALK=[
 [-781.5,1.08],[-808.2,.83],[-831.5,1.23],[-843.3,1.58],[-853.45,1.87],[-872.9,2.12],
 [-810.8,-.84],[-819.5,-.83],[-828.8,-1.06],[-838.65,-1.04],[-845.7,-1.03],
 [-853.75,-.98],[-861.45,-.93],[-869.8,-.64],[-879.9,-.58],[-887.6,-.31]
];
function walk(s,X,Z){
 if(X!==-1024||Z!==-2048||s.edge!==-1||s.w!==2.6)return s;
 const P=Array.from(s.P);let moved=false;
 for(let i=0;i<P.length;i+=3){
  const d=WALK.find(([x])=>Math.abs(P[i]+X-x)<.01)?.[1];
  if(!d)continue;
  const t=(P[i]+X+781)/-106,angle=.54+.19*t;
  P[i]+=d*Math.sin(angle);P[i+1]-=d*Math.cos(angle);moved=true;
 }
 if(!moved)return s;
 // The first short turn on the east descent is now part of the upper walk.
 if(!s.kind&&Math.abs(P[3]+X+871.5)<.01)for(let k=0;k<3;k++)P[3+k]=P[k]+(P[6+k]-P[k])*.35;
 return {...s,P};
}

// Keep the baked deck and its approaches. Split only the concrete cap at the section boundary.
export function ways(T,X,Z){
 T.strips=T.strips.flatMap(s=>{
  if(!main(s)||s.kind>1)return [walk(s,X,Z)];
  const P=Array.from({length:s.P.length/3},(_,i)=>Array.from(s.P.slice(i*3,i*3+3)));
  const A=P.map(([x,z])=>station(x+X,z+Z));
  if(A.every(a=>a<=0))return [s];
  if(A.every(a=>a>=0))return [{...s,rail:KERB}];
  const north=A[0]<0,k=A.findIndex(a=>north?a>=0:a<=0),f=A[k-1]/(A[k-1]-A[k]);
  const q=mix(P[k-1],P[k],f),lo=[...P.slice(0,k),q],hi=[q,...P.slice(k+(f===1?1:0))];
  const off=s.off+lo.slice(1).reduce((d,p,i)=>d+Math.hypot(p[0]-lo[i][0],p[1]-lo[i][1]),0);
  const cross=s.T?mix([s.T[k-1]||0],[s.T[k]||0],f)[0]:0;
  const half=(Q,index,n)=>({...s,P:Q.flat(),off:index?off:s.off,...(s.T?{T:index?[cross,...s.T.slice(k+(f===1?1:0))]:[...s.T.slice(0,k),cross]}:{}),...(n?{rail:KERB}:{})});
  return [half(lo,0,!north),half(hi,1,north)];
 });
}

// The ochre gable above the concrete fence at the Radishchev approach (October, frame near 392 m).
export const houses=[[-1041.6,-2223.9,O('#a88969',{kind:5,shape:2,roof:'#42494c',plinth:C('#554b43'),balconies:false,shops:0})]];

// Concrete yard panels in the same frame, behind the service-road shoulder. Leave the driveway open.
export const fences=[
 fence([[-1033.5,-2211],[-1034,-2214.3]],1,1.8),
 fence([[-1034.65,-2217.8],[-1034.9,-2219.2]],1,1.9)
];

// Interpolate the actual two curves, not the chord between the intersections.
function axis(kit,s,raised){
 const {X,Z,y}=kit,k=raised?3:2;
 const P=Array.from({length:s.P.length/k},(_,i)=>{
  const x=s.P[i*k],z=s.P[i*k+1];
  return {a:station(x+X,z+Z),x,z,h:raised?s.P[i*k+2]+.02:y(x+X,z+Z)-.11,c:raised?s.T?.[i]||0:0};
 });
 if(P[0].a>P.at(-1).a){P.reverse();for(const p of P)p.c=-p.c;}
 const A=P.map(({a,x,z,h,c},i)=>{
  const p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+1)],dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz);
  // Use one tangent at each tile seam and at the joint with the ground approach.
  const seam=z+Z===-2048,dir=seam?[WEST.has(s.edge)?-.697:-.719,WEST.has(s.edge)?-.717:-.695]:[dx/l,dz/l];
  return [a,x,h,z,...dir,c];
 });
 const at=(a,o=0,h=0)=>{
  let i=1;while(i<A.length-1&&A[i][0]<a)i++;
  const p=A[i-1],q=A[i],t=(a-p[0])/(q[0]-p[0]);
  const [,x,yy,z,ux,uz,c]=mix(p,q,t);
  return [x-uz*o,yy+h+c*o,z+ux*o,ux,uz];
 };
 return {at,first:A[0][0],last:A.at(-1)[0],knots:A.map(p=>p[0])};
}

const LAMPS=[[12,47,83,115,153,187,223,258,292,327],[29,65,99,134,170,205,240,274,308,343]];
const CHEVRONS=[92,144,177,208,239,271,303,324];
export function draw(kit){
 const {T,X,Z,S,here,y}=kit,{quad}=tools(kit),white=[.47,.47,.44];
 for(const [ways,raised] of [[T.strips,true],[T.lines,false]])for(const s of ways){
  if(!main(s)||raised&&s.rail!==KERB)continue;
  const {at,first,last,knots}=axis(kit,s,raised),from=Math.max(0,first),to=Math.min(387,last);
  if(to-from<.01)continue;
  const west=WEST.has(s.edge),outer=west?-1:1,half=s.w/2;
  const slice=(a,b)=>[a,...knots.filter(k=>k>a&&k<b),b];
  const inside=a=>a>=from&&a<to;
  // Stop before the baked ground carriageways (and the west frontage road) overlap.
  const endFor=g=>west?(g===outer?332:328):(g===outer?357:317);
  for(const g of [-1,1]){
   const end=endFor(g),b=Math.min(to,end);
   if(b<=from)continue;
   const postFoot=a=>at(a,g*(half+.13),raised?KERB:.13);
   const beam=a=>{const p=postFoot(a);p[1]-=.35*Math.max(0,1-(end-a)/2);return p;};
   const samples=slice(from,b);
   if(b===end&&end-2>from)samples.splice(samples.findIndex(a=>a>end-2),0,end-2);
   const posts=[];
   for(let a=Math.ceil((from-.7)/3.3)*3.3+.7;a<b-.001;a+=3.3){const p=postFoot(a);if(a<end-2)posts.push(p);}
   wBeam(kit,samples.map(beam),posts,{side:g,reflectors:west&&g!==outer});
  }
  const world=(a,o)=>{const [x,,z]=at(a,o);return [x+X,z+Z];};
  for(const a of LAMPS[west?0:1])if(inside(a)){
   const b=outer*(half+.22),p=at(a,b,raised?KERB:.13);
   if(here(p[0]+X,p[2]+Z))streetMast(kit,world,a,b,p[1],{h:9.2,arms:west&&a===327?[-outer,outer]:[-outer],color:[.27,.28,.28]});
  }
  const sign=(a,g,fn)=>{
   const o=g*(half+.22),[x,h,z,ux,uz]=at(a,o,raised?KERB:.13),p=[x+X,z+Z];
   fn(streetObjects(kit,()=>p,[-ux,-uz])(0,0),h-y(...p));
  };
  if(west)for(const a of CHEVRONS)if(inside(a))sign(a,outer,(q,base)=>bendSign(q,{base,side:1,h:1.35}));
  if(west)for(const g of [-1,1]){const a=endFor(g)+.35;if(inside(a))sign(a,g,q=>noseSign(q,{h:1.73}));}
  if(!raised)continue;
  const paint=(a,b,o,w)=>{
   const P=slice(a,b),p=(a,b)=>at(a,o+b,.012).slice(0,3);
   for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];quad(S.trim,p(a,-w),p(b,-w),p(b,w),p(a,w),[0,1,0],white);}
  };
  for(const g of [-1,1])paint(from,to,g*(half-.55),.065);
  for(let a=Math.floor(from/10)*10;a<to;a+=10){const b=Math.min(a+3,to),c=Math.max(a,from);if(b>c)paint(c,b,0,.065);}
 }
}
