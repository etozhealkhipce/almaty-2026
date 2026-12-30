// node tools/city/kerbs.mjs [baseline directory] [--quick] [--part=1/3].
// Everything in one go takes over ten minutes. In parallel: --quick --part=1/3, 2/3, 3/3 (every crossing), --yards (the other tiles), <baseline> --sample (99 tiles against the old code).
// Route samples are grouped by tile, not clipped at tile boundaries. Measure the actual lay callback including relief and decks.
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import earcut from 'earcut';
import { decodeTile, sections } from './decode.mjs'; import { loadCityWorld } from '../city-world.mjs';
import { applySites } from '../../src/landmarks/sites.js'; import { zonesFor } from '../../src/city/zones/index.js';
import { level } from '../../src/city/zones/level.js'; import { readPlaces } from '../../src/city/furniture.js';
import { packTile } from '../../src/jolt/layers.js'; import { KINDS } from '../../src/city/sim.js';
import { createQuery } from '../../src/city/query.js';
import { beside, nearCuts, lowered } from '../../src/city/crossings.js'; import { placeProps } from '../../src/solids.js'; import * as jobs from '../../src/city/jobs.js';
const dir = process.argv[2], quick = process.argv.includes('--quick'), sampleOnly = process.argv.includes('--sample'), old = dir && !dir.startsWith('-') && new URL('../../' + dir + '/src/', import.meta.url);
if(sampleOnly&&!old)throw Error('Pass the baseline directory before --sample');
const before = old && await import(new URL('city/jobs.js', old)), { W, W0, at0, city, hg } = await loadCityWorld(), index = city.index, env = { hg, tab: index };
const file = s => gunzipSync(fs.readFileSync(new URL('../../public/' + s, import.meta.url))), places = readPlaces(file('props/places.bin'));
const key = (i,j) => i+'_'+j, read = k => file('city/t/'+k+'.bin'), step = .025, tasks = new Map(), routes = [], tiles = [], bad = [], obstacles = [];
function route(x,z,u,v,w) {
  const n = Math.hypot(u,v), h = w/2 + 1.6, m = Math.ceil(2*h/step), lines = [];
  for (const side of [0,-1,1]) {
    const line = new Float64Array(m+1).fill(NaN), at = k => { const p = 2*k/m-1; return [x+p*(side*1.95*u-h*v)/n,z+p*(side*1.95*v+h*u)/n]; };
    lines.push({line,at,side});
    let last, part;
    for (let k=0;k<=m;k++) {
      const [a,b] = at(k), id = city.q.inCentre(a,b)?'centre':key(Math.floor(a/512),Math.floor(b/512));
      if (id!==last) { if (!tasks.has(id)) tasks.set(id,[]); tasks.get(id).push(part={line,at,start:k}); last=id; }
      part.end=k;
    }
  }
  routes.push({x,z,lines});
}
const all = W.zebra.map(p=>[...p]), [part,parts] = (process.argv.find(a=>a.startsWith('--part='))?.slice(7)||'1/1').split('/').map(Number);
if(!(part>=1&&part<=parts))throw Error('--part=1/3');
for (const [i,j] of index.tiles) {
  const id = key(i,j), r = sections(read(id),'ACT1'), s = r[11];
  if (s) for (const [x,z,a,w] of s.list(()=>[...s.pt(.05),s.v()*Math.PI/512,s.v()/10])) all.push([x+i*512,z+j*512,Math.cos(a),Math.sin(a),w]);
  tiles.push([i,j]);
}
if (all.length!==index.counts.zebras+W.zebra.length) throw Error('missing zebras');
all.sort((a,b)=>a[0]-b[0]).slice(Math.floor(all.length*(part-1)/parts),Math.floor(all.length*part/parts)).forEach(p=>route(...p));
async function world(B, baseline=false) {
  const {createLayers,packCentre}=await import(baseline?new URL('jolt/layers.js',old):'../../src/jolt/layers.js');
  const {createRelief}=await import(baseline?new URL('relief.js',old):'../../src/relief.js');
  const {createCentre}=await import(baseline?new URL('relief-centre.js',old):'../../src/relief-centre.js');
  const {liftAt}=await import(baseline?new URL('kerb.js',old):'../../src/kerb.js');
  const q = createQuery({hg,index,centre:{rect:index.centre,at:at0}}), centre = createCentre(B,at0), relief = createRelief(q,centre);
  const kerb = (x,z) => {const f=q.inCentre(x,z)?centre.kerb:q.get(x,z)?.kerb;return f?liftAt(f,x-f.X,z-f.Z):0;};
  const layers = createLayers({W:B,centre:packCentre(B),own:B.square.h,at:q.old,q,ground:hg.y,relief:relief.at,kerb});
  return { q, ...layers };
}
const now = await world(W), was = old && await world((await import(new URL('city/centre.js',old))).cropCentre(W0,index.centre),true);
const inside = (C,x,z) => lowered(nearCuts(C,x,z),x,z,.14)<.14;
function scan(id) {
  if(sampleOnly)return;
  for(const {line,at,start,end} of tasks.get(id)||[]) for(let k=start;k<=end;k++) {
    const [x,z]=at(k);
    // Wheel support is gy + lay. Subtract the terrain slope, not the change of floor at a deck edge.
    line[k]=now.lay(x,z)+(now.q.gy(x,z)-hg.y(x,z));
  }
}
let seed=173, samples=0, changed=0, drives=0, total=0;
const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
function compare(X,Z,A,B,C) {
  for(let n=0;n<200;) {
    const x=rnd()*A,z=rnd()*B, a=X+x,b=Z+z;
    if (C!==W.cuts && city.q.inCentre(a,b)) continue;
    // Include a four-metre margin for the lawn's distance field.
    const u=C===W.cuts?a:x,v=C===W.cuts?b:z;
    if (beside(C,u-4,v-4,u+4,v+4)?.some(q=>Math.abs((u-q.x)*q.u+(v-q.z)*q.v)<q.r+5 && Math.abs((v-q.z)*q.u-(u-q.x)*q.v)<q.l+4)) continue;
    n++;samples++; const y=now.lay(a,b), y0=was.lay(a,b);
    if (y!==y0) { changed++; console.log('changed',a,b,y0,y); }
  }
}
const R=index.centre, mode=process.argv.includes('--yards');
if (was) compare(R.x0,R.z0,R.x1-R.x0,R.z1-R.z0,W.cuts);
if(!mode)scan('centre');
for(const [kind,L] of [['tree',W.trees],['lamp',W.lamps],['bench',placeProps(W,at0).bench]]) for(const [x,z] of L) if(inside(W.cuts,x,z)) obstacles.push({x,z,kind});
const sample = new Set(tiles.filter(([i,j])=>tasks.has(key(i,j))).map(([i,j])=>[key(i,j),rnd()]).sort((a,b)=>a[1]-b[1]).slice(0,99).map(t=>t[0]));
const perf = [{ms:0,tris:0,parts:0},{ms:0,tris:0,parts:0}];
console.error('Tiles containing samples:',tasks.size-1,'of',tiles.length);
for(const [i,j] of tiles) {
  const id=key(i,j), X=i*512,Z=j*512, bench=was&&sample.has(id);
  if(sampleOnly&&!bench||quick&&!tasks.has(id)||mode&&tasks.has(id)) continue;
  const bytes=read(id), zones=await zonesFor(X,Z), osm=places.get(id), raw=decodeTile(bytes);
  const auditOnly=!tasks.has(id);
  if(auditOnly&&!(raw.lines.some(l=>l.cls===5)&&raw.lines.some(l=>l.cls>=6&&l.cls<=8))&&!raw.doors.length) continue;
  if(!auditOnly) level(raw,X,Z,zones); const p=auditOnly?null:packTile(raw,earcut);
  function run(J,A,b) {
    const T={...applySites(decodeTile(bytes),i,j),zones,osm,models:true};
    const start=performance.now(), d=auditOnly?{sim:J.sim(T,env,X,Z)}:J.detail(T,env,X,Z), ms=performance.now()-start;
    if(bench) { const g=perf[b]; g.ms+=ms; g.parts+=d.parts.length; for(const s of d.parts) g.tris+=s.quads?2*s.quads:s.count/3;
      if(process.argv.includes('--verbose')) console.error(id,b,Math.round(ms),JSON.stringify(d.parts.reduce((out,s)=>{out[s.kind]=(out[s.kind]||0)+(s.quads?2*s.quads:s.count/3);return out},{})));
    }
    const t=A.q.add(i,j,{...d.sim,relief:d.relief,kerb:d.kerb}); A.tiles.set(i*4096+j,{p});
    if(!b) return;
    total++; drives+=T.crossings.filter(q=>!q.zebra).length;
    const D=t.D;
    if(t.cuts) for(let k=0;k<t.ns*8;k+=8){const kind=KINDS[D[k+7]]; if((kind==='tree'||kind==='lamp'||kind==='bench')&&inside(t.cuts,D[k],D[k+1]))obstacles.push({kind,x:D[k]+X,z:D[k+1]+Z});}
    scan(id);
  }
  if(bench&&total%2) run(before,was,0); run(jobs,now,1); if(bench&&(total-1)%2===0) run(before,was,0);
  if(bench) compare(X,Z,512,512,now.q.tile(i,j).cuts);
  for(const A of bench?[now,was]:[now]) { A.q.remove(i,j); A.tiles.clear(); }
  if(total%100===0) console.error(total,'tiles');
}
if(!sampleOnly&&!mode)for(const {x,z,lines} of routes) {
  let worst=0, reason;
  for(const {line,at,side} of lines) for(let k=1;k<line.length;k++) {
    const a=line[k-1], b=line[k], d=Math.abs(a-b);
    if(d<=.03||d<=worst)continue;
    const [u,v]=at(k); worst=d; reason={x,z,side,at:[+u.toFixed(2),+v.toFixed(2)],cm:[Math.round(a*100),Math.round(b*100)],why:!Number.isFinite(d)?'no tile':Math.min(a,b)<-.3?'ditch or water':Math.max(a,b)>.2?'deck or rail':Math.min(a,b)<0?'pothole or relief':'edge'};
  }
  if(reason) bad.push(reason);
}
for(const l of [...bad,...obstacles]) console.log(JSON.stringify(l));
if(was)console.log({perf,delta: Object.fromEntries(Object.keys(perf[0]).map(k=>[k,(perf[1][k]/perf[0][k]-1)*100]))});
console.log({tiles:total,drives,crossings:sampleOnly||mode?0:routes.length,lines:sampleOnly||mode?0:routes.length*3,failed:bad.length,obstacles:obstacles.length,samples,changed});
if(bad.length>routes.length*.03||obstacles.length||changed||was&&samples!==20000)process.exitCode=1;
