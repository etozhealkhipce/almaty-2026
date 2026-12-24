// Two things of the old map that come with the tiles now: home-made ramps and patches of wet leaves. Without three, runs in node.
//   stuff = createStuff({city, solids, hand: leaves of the centre, keep:(x,z)=>false})      stuff.update(x,z) once a frame, a little work at a time
//   stuff.on(x,z)  leaves lie here (for drive.js)    stuff.share(k)  0…1 how many by the season    stuff.patches  [x,z,r,turn] near him, stuff.ver changes with them
import {placeRamps} from '../solids.js';
export function createStuff({city,solids,hand=null,W=null}){
 const q=city.q,tiles=new Map(),none=[1e7,1e7,1e7,1e7,1e7,1e7],still=solids.still;let job=null,ver=0,rampVer=0,max=1e9,scan=0;const out=[];let px=1e9,pz=1e9,shown=-1;
 function*make(t){const o={leaves:[],grid:new Map(),ramps:[]},A=t.trees,at=q.old;
  // under every third broad tree beside a road or a pavement, as createLeaves (src/drive.js) does it for the centre
  for(let i=0,n=A?A.length/10:0;i<n&&o.leaves.length<150;i++){if(i%30===29)yield;const x0=A[i*10]+t.X,z0=A[i*10+2]+t.Z,kind=A[i*10+4]|0;if(kind>1||q.inCentre(x0,z0))continue;const h=Math.sin(x0*12.9898+z0*78.233)*43758.5453,f=h-Math.floor(h);if(f>.3)continue;
   for(let k=0;k<8;k++){const a=k*Math.PI/4+f*19,d=1.6+f*3,x=x0+Math.cos(a)*d,z=z0+Math.sin(a)*d,s=at(x,z);if(s!==1&&s!==2)continue;const r=.9+f*2.4;if(at(x+r*.6,z)!==s||at(x-r*.6,z)!==s)continue;const p=[x,z,r,f*40,s];o.leaves.push(p);for(let a=Math.floor((x-r)/4);a<=Math.floor((x+r)/4);a++)for(let b=Math.floor((z-r)/4);b<=Math.floor((z+r)/4);b++){const c=a*65536+b;let l=o.grid.get(c);l||o.grid.set(c,l=[]);l.push(p)}break}}yield;
  // two or three ramps, on open ground off the streets
  const G=city.graph,near=[...G.around(Math.floor(t.X/64)-1,Math.floor((t.X+512)/64)+1,Math.floor(t.Z/64)-1,Math.floor((t.Z+512)/64)+1)].map(i=>G.edges[i]).filter(e=>e.cls<=5&&!(e.flags&4)),box={x0:t.X-40,x1:t.X+552,z0:t.Z-40,z1:t.Z+552},w={bounds:box,streets:near,flame:W?.flame||none,glory:W?.glory||none};
  for(let k=0;k<260&&o.ramps.length<3;k++){for(const r of placeRamps(w,at,still,{max:1,seed:1+Math.abs(t.i*7919+t.j*104729+k*331)%2147483,tries:2}))if(!q.inCentre(r.x,r.z)&&Math.hypot(r.x-px,r.z-pz)>45&&!o.ramps.some(b=>Math.hypot(b.x-r.x,b.z-r.z)<70)&&Math.abs(q.slope(r.x,r.z)[0])+Math.abs(q.slope(r.x,r.z)[1])<.09)o.ramps.push(r);yield}return o}
 const drop=t=>{const o=tiles.get(t);tiles.delete(t);if(o){if(o.ramps.length){solids.ramps.remove(o.ramps);rampVer++}ver++}};
 function update(x,z){px=x;pz=z;if(++scan%15===0)for(const t of tiles.keys())if(q.tile(t.i,t.j)!==t)drop(t);
  if(!job){let b=null,bd=330;for(const t of city.near(x,z,330)){if(tiles.has(t)||!t.trees)continue;const d=Math.hypot(t.X+256-x,t.Z+256-z);if(!b||d<bd){b=t;bd=d}}if(b){tiles.set(b,null);job={t:b,g:make(b)}}}
  else if(q.tile(job.t.i,job.t.j)!==job.t){tiles.delete(job.t);job=null}
  else{const r=job.g.next();if(r.done){tiles.set(job.t,r.value);if(r.value.ramps.length){solids.ramps.add(r.value.ramps);rampVer++}job=null;ver++}}}
 const on=(x,z)=>{if(q.inCentre(x,z))return hand?hand.on(x,z):false;const t=q.get(x,z),o=t&&tiles.get(t);if(!o)return false;const l=o.grid.get(Math.floor(x/4)*65536+Math.floor(z/4));if(l)for(const p of l){if(p[3]>=max)continue;const dx=x-p[0],dz=z-p[1],r=p[2]*.8;if(dx*dx+dz*dz<r*r)return true}return false};
 return{update,on,tiles,share(k){max=k>=1?1e9:12*Math.max(0,k);ver++;return hand?hand.share(k):0},get rampVer(){return rampVer},get ver(){return ver},
  /** the patches within r metres; the same array every time */
  patches(x,z,r=190,cap=500){out.length=0;for(const o of tiles.values())if(o)for(const p of o.leaves)if(p[3]<max&&(p[0]-x)**2+(p[1]-z)**2<r*r&&out.length<cap)out.push(p);return out}}}
