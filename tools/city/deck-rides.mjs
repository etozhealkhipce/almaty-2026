// node tools/city/deck-rides.mjs — revisit the nine original deck flags from kerbs.mjs.
// Compare a stationary query with riding the same lines in both directions. No traffic.
import fs from 'node:fs';
import { decodeTile, gunzip } from './decode.mjs';
import { realGround } from '../people/real-ground.mjs';
import { createPlayer } from '../../src/drive.js';
import { createRig } from '../../src/jolt/rig.js';

const sites = [[-13489,6139],[-7590,-498],[902,3303],[4539,-9756],[4670,-9674],[4684,-9797],[4693,-9780],[4703,-9838],[4716,-9811]];
const R = await realGround({start:{x:sites[0][0],z:sites[0][1]}}), {C,q} = R, rig = await createRig();
const {hit,info,ramps} = C.solids, cm = d => Math.round(d*100);
function sample(x,z) {
  const lay = R.lay(x,z), y = q.gy(x,z) + lay - C.hg.y(x,z);
  if (!Number.isFinite(y)) throw Error(`Missing support at ${x},${z}`);
  return {lay,y,block:hit(x,z) ? info.what : ''};
}
function scan(x,z,dx,dz,steps) {
  q.focus.y = null;
  let last = sample(x-dx,z-dz), support = 0, offset = 0, block = '';
  for (let k=1;k<=steps;k++) {
    const t = 2*k/steps-1, s = sample(x+t*dx,z+t*dz);
    offset = Math.max(offset,Math.abs(s.lay-last.lay));
    const d = Math.abs(s.y-last.y);
    if (d>support) { support=d; block=last.block || s.block; }
    last=s;
  }
  if (support>.05) process.exitCode=1;
  return `${cm(offset)}/${cm(support)}${block ? ':'+block : ''}`;
}
function ride(x,z,dx,dz) {
  q.focus.y = null;
  const n = Math.hypot(dx,dz), fx = dx/n, fz = dz/n;
  let crash, obstacle, peak = 0;
  const p = createPlayer({at:q.old,gy:q.gy,ramps,info,relief:R.bumps,bounds:q.bounds,hold:C.city.hold,
    weather:()=>1,rnd:()=>.5,hit(x,z){const r=hit(x,z); if(r) obstacle ||= info.what; return r;},
    bus:{emit(name,e){if(name==='crash') crash=e.what;}}});
  p.setKind('bike',{});
  obstacle = null; // setKind probes the default spawn before we place the bike here.
  p.place(x-dx,z-dz,Math.atan2(-fx,-fz)); p.setRig(rig,R.lay);
  let last = sample(p.x,p.z);
  for (let frame=0;frame<300;frame++) {
    const x0=p.x,z0=p.z;
    p.step(1/60,{throttle:1,steer:0,brake:0});
    // As in main.stream: keep the previous floor reference throughout the physics step.
    const m=Math.max(1,Math.ceil(Math.hypot(p.x-x0,p.z-z0)/.025));
    for(let i=1;i<=m;i++) {
      const s=sample(x0+(p.x-x0)*i/m,z0+(p.z-z0)*i/m);
      peak=Math.max(peak,Math.abs(s.y-last.y)); last=s;
    }
    q.focus.y=q.gy(p.x,p.z)+p.y;
    if(crash || p.base!=='ride') return 'crash:'+(crash || p.base);
    if(Math.abs((p.x-x)*fz-(p.z-z)*fx)>.55) return 'off:'+ (obstacle || 'line');
    if((p.x-x)*fx+(p.z-z)*fz>=n) {
      if (peak>.05) process.exitCode=1;
      return 'pass:'+cm(peak);
    }
  }
  return 'stop:'+(obstacle || 'timeout');
}
console.log('x z side | static lay/support cm | forward reverse (pass: peak support cm on rear track)');
for(const [X,Z] of sites) {
  const i=Math.floor(X/512),j=Math.floor(Z/512);
  const tile=decodeTile(await gunzip(fs.readFileSync(new URL(`../../public/city/t/${i}_${j}.bin`,import.meta.url))));
  const matches=tile.zebras.filter(([x,z])=>Math.round(x+i*512)===X && Math.round(z+j*512)===Z);
  if(matches.length!==1) throw Error(`Check zebra at ${X},${Z}`);
  const [[a,b,angle,w]]=matches, x=a+i*512,z=b+j*512,h=w/2+1.6,u=Math.cos(angle),v=Math.sin(angle);
  await R.go(x,z);
  for(const side of [0,-1,1]) {
    const dx=side*1.95*u-h*v,dz=side*1.95*v+h*u;
    const line=scan(x,z,dx,dz,Math.ceil(2*h/.025)), runs=[ride(x,z,dx,dz),ride(x,z,-dx,-dz)];
    console.log(X,Z,side,line,...runs);
    if (runs.some(r=>r.startsWith('crash:') || r.startsWith('stop:'))) process.exitCode=1;
  }
}
