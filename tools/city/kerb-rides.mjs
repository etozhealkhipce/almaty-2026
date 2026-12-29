// Real steering, tyres, suspension and pedestrians, without the renderer. Pass views.json to replay KeyW shots.
import fs from 'node:fs';
import { realGround } from '../people/real-ground.mjs';
import { createPlayer } from '../../src/drive.js';
import { createRig } from '../../src/jolt/rig.js';
import { createPeopleSim } from '../../src/people.js';
import { createSim } from '../../src/traffic.js';
import { lowered, nearCuts } from '../../src/city/crossings.js';
const cases = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2])).filter(v=>v.act) : [
  [-905.43725,1013.70532,-1.47875748,4.15], [380.82348,-445.71985,1.6605545,4.1], [-284.93182,39.70568,-1.47112767,4.1]
].map(([x,z,a,t])=>({cam:[x,0,z],a,act:[['KeyW',t]]}));
const R=await realGround({start:{x:-891,z:1090}}), {C,q}=R, rig=await createRig(), dt=1/60;
const idle=[];
for(const {cam:[x,,z],a,act} of cases) {
  await R.go(x,z);
  const events=[], p=createPlayer({at:q.old,gy:q.gy,hit:C.solids.hit,info:C.solids.info,ramps:C.solids.ramps,relief:R.bumps,bounds:q.bounds,hold:C.city.hold,weather:()=>1,rnd:()=>.5,bus:{emit(n,e){if(['thrown','crash','drive:kerb'].includes(n)) events.push([n,e.what,Math.round(p.v*3.6),p.x,p.z]);}}});
  p.setKind('bike',{});p.place(x,z,a);p.setRig(rig,R.lay);
  for(const [keys,sec] of act){if(keys!=='KeyW')throw Error('Only straight rides');for(let i=0;i<Math.round(sec/dt);i++) p.step(dt,{throttle:1,steer:0,brake:0});}
  const distance=Math.hypot(p.x-x,p.z-z);
  console.log({x,z,distance,end:[p.x,p.z],events});
  if(events.length||!(distance>17)||p.base!=='ride')process.exitCode=1;
  C.source.start={x,z}; for(let k=0;k<900;k++) C.source.update(x,z);
  const tr=createSim(C.W,q.old,{source:C.source}), sim=createPeopleSim(C.W,q.old,tr,{extra:72}), me={x,z,a,v:0}, time=new Map();
  for(let k=0;k<60*60;k++) {
    if(!(k%60))C.source.update(x,z);
    tr.update(dt,me,sim.list);sim.update(dt,me);
    for(const man of sim.list) {
      if(!man.live||man.v>.05){time.delete(man);continue;}
      const t=q.inCentre(man.x,man.z)?null:q.get(man.x,man.z), u=man.x-(t?.X||0),v=man.z-(t?.Z||0);
      // The rectangle includes the whole road. Only the lowered parts of the surface are ramps.
      const owner=t||C.W, cuts=owner.cuts;
      if(lowered(nearCuts(cuts,u,v),u,v,.17)>=.17){time.delete(man);continue;}
      const y=R.lay(man.x,man.z);let before;
      try { owner.cuts=null;before=R.lay(man.x,man.z); } finally { owner.cuts=cuts; }
      if(!(before>y+.0001)){time.delete(man);continue;}
      const n=(time.get(man)||0)+1;time.set(man,n);
      if(n===60)idle.push({x:man.x,z:man.z,reason:man.shut?'light':man.idle>0?'idle':man.mate?'mate':man.wait?'traffic':'stopped'});
    }
  }
}
console.log('rides',cases.length,'pedestrians standing on ramps for at least 1 s',idle.length);
for(const p of idle)console.log(JSON.stringify(p));
if(idle.length)process.exitCode=1;
