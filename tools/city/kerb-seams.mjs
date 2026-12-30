// The point belongs to one tile only. Give its neighbours the same crossing, not a second set of stripes.
// node tools/city/kerb-seams.mjs after baking public/city, and after a zone moved a kerb at the border of a tile. Coordinates and angles in the units of ACT1.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { sections } from './decode.mjs';
const file = p => fs.readFileSync(new URL('../../public/city/' + p, import.meta.url));
const { tiles, centre: R } = JSON.parse(file('index.json')), data = {};
for (const [i, j] of tiles) {
  const s = sections(gunzipSync(file(`t/${i}_${j}.bin`)), 'ACT1')[11];
  if (!s) continue;
  for (const [x, z, a, w] of s.list(() => [...s.pt(1), s.v(), s.v()])) {
    const u = Math.abs(Math.cos(a * Math.PI / 512)), v = Math.abs(Math.sin(a * Math.PI / 512)), r = w + 160;
    const X = i * 10240 + x, Z = j * 10240 + z, dx = u * 68 + v * r, dz = v * 68 + u * r;
    const add = k => (data[k] ??= []).push(X, Z, a, w);
    for (let b = Math.floor((X - dx) / 10240); b <= (X + dx) / 10240; b++) for (let c = Math.floor((Z - dz) / 10240); c <= (Z + dz) / 10240; c++) if (i !== b || j !== c) add(b * 256 + c);
    if (X + dx >= R.x0 * 20 && X - dx <= R.x1 * 20 && Z + dz >= R.z0 * 20 && Z - dz <= R.z1 * 20) add('centre');
  }
}
// Some of the centre's own stripes run out of its rectangle into the ACT1 ground.
for (const [x,z,u,v,w] of JSON.parse(file('../world.json')).zebra) {
  if(x<R.x0||x>R.x1||z<R.z0||z>R.z1)continue;
  const dx=Math.abs(u)*3.4+Math.abs(v)*(w/2+8), dz=Math.abs(v)*3.4+Math.abs(u)*(w/2+8);
  if(x-dx>R.x0&&x+dx<R.x1&&z-dz>R.z0&&z+dz<R.z1)continue;
  const a=Math.round(Math.atan2(v,u)*512/Math.PI);
  for(let i=Math.floor((x-dx)/512);i<=(x+dx)/512;i++)for(let j=Math.floor((z-dz)/512);j<=(z+dz)/512;j++)
    (data[i*256+j]??=[]).push(Math.round(x*20),Math.round(z*20),a,Math.round(w*10));
}
const {centre, ...other} = data;
// The kerbs of both sides together give such a crossing its ends and its two tactile strips. Zones and landmarks move kerbs, so the tiles are taken as the game has them.
const seams = await import('../../src/city/kerb-seams.js'), { decodeTile } = await import('./decode.mjs'), { loadCityWorld } = await import('../city-world.mjs');
const { applySites } = await import('../../src/landmarks/sites.js'), { zonesFor } = await import('../../src/city/zones/index.js'), { apply } = await import('../../src/city/zones/apply.js'), { sim } = await import('../../src/city/jobs.js');
const { kerbPlan } = await import('../../src/city/kerb-plan.js'), { centreCuts, pavedIn } = await import('../../src/city/centre-cuts.js'), { kerbs, strip, endKey, pavedOn } = await import('../../src/city/crossings.js');
for (const o of [seams.ends, seams.default, seams.drives]) for (const k in o) delete o[k];
Object.assign(seams.default, other); seams.centre.length = 0; seams.centre.push(...centre || []);
const { W, city } = await loadCityWorld(), wanted = new Set(), found = new Map(), ground = new Map(), ends = {}, drives = {};
for (const a of Object.values(data)) for (let k = 0; k < a.length; k += 4) wanted.add(a[k] + '_' + a[k + 1]);
const note = (Q, X, Z) => { for (const q of Q) { const k = endKey(q, X, Z); if (wanted.has(k)) { if (!found.has(k)) found.set(k, []); found.get(k).push({ q, X, Z }); } } };
centreCuts(W); note(W.crossings, 0, 0); const dry = pavedIn(W);
const load = async (i, j) => { const T = applySites(decodeTile(gunzipSync(file(`t/${i}_${j}.bin`))), i, j); T.zones = await zonesFor(i * 512, j * 512); return T; };
const planned = async f => { for (const [i, j] of tiles) { const T = apply(await load(i, j), i * 512, j * 512); T.cuts = undefined; kerbPlan(T, i * 512, j * 512); f(T.crossings, i * 512, j * 512, i, j); } };
// first the service drives that cross a walk close to a border, then everything with its neighbours known
await planned((Q, X, Z, i, j) => { for (const q of Q) if (!q.zebra) {
  const a = Math.round(Math.atan2(q.v, q.u) * 512 / Math.PI), u = Math.abs(q.u), v = Math.abs(q.v), r = q.r + 1.3, l = q.h + 5, dx = u * r + v * l, dz = v * r + u * l, x = q.x + X, z = q.z + Z;
  for (let b = Math.floor((x - dx) / 512); b <= Math.floor((x + dx) / 512); b++) for (let c = Math.floor((z - dz) / 512); c <= Math.floor((z + dz) / 512); c++) if (b !== i || c !== j) { (drives[b * 256 + c] ??= []).push(Math.round(x * 20), Math.round(z * 20), a, Math.round(q.h * 20), Math.round(q.r * 100)); wanted.add(endKey(q, X, Z)); }
} });
Object.assign(seams.drives, drives);
await planned(note);
const have = new Set(tiles.map(([i, j]) => i + '_' + j));
const raster = async (i, j) => { const k = i + '_' + j; if (ground.has(k)) return; if (!have.has(k)) { ground.set(k, () => false); return; } const T = await load(i, j), a = sim(T, { hg: city.hg, tab: city.index }, i * 512, j * 512).raster; ground.set(k, pavedOn(a, T.turf)); };
const inside = (x, z) => x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1;
for (const [k, L] of [...found].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
  const own = L.find(o => !o.q.guest); if (!own || L.length < 2) continue;
  const cm = v => Math.round(v * 100), e = ends[k] = [cm(Math.min(...L.map(o => o.q.lo))), cm(Math.max(...L.map(o => o.q.hi)))]; if (!own.q.main) continue;
  const q = { ...own.q, x: own.q.x + own.X, z: own.q.z + own.Z }; kerbs.set(q, L.flatMap(o => (kerbs.get(o.q) || []).map(([x, z, a, b]) => [x + o.X, z + o.Z, a + o.X, b + o.Z])));
  for (let i = Math.floor((q.x - 25) / 512); i <= Math.floor((q.x + 25) / 512); i++) for (let j = Math.floor((q.z - 25) / 512); j <= Math.floor((q.z + 25) / 512); j++) await raster(i, j);
  const paved = (x, z) => { if (inside(x, z)) return dry(x, z); const i = Math.floor(x / 512), j = Math.floor(z / 512); return ground.get(i + '_' + j)(x - i * 512, z - j * 512); };
  for (const g of [-1, 1]) { const s = L.some(o => g < 0 ? o.q.left : o.q.right) && strip(q, g, paved); e.push(s ? s.map(cm) : 0); }
}
const text = `// Generated by tools/city/kerb-seams.mjs\nexport const centre = ${JSON.stringify(centre||[])};\n// a crossing on a border: its kerbs on the left and right, cm; of a big one also its strips\nexport const ends = ${JSON.stringify(ends)};\n// service drives over a border: x, z, angle, width, half the width of the walk, cm\nexport const drives = ${JSON.stringify(drives)};\nexport default ${JSON.stringify(other)};\n`, out = new URL('../../src/city/kerb-seams.js', import.meta.url);
if (process.argv.includes('--check')) { if (text !== fs.readFileSync(out, 'utf8')) throw Error('Run node tools/city/kerb-seams.mjs'); }
else fs.writeFileSync(out, text);
console.log('Neighbour crossings:', Object.values(data).reduce((n, a) => n + a.length / 4, 0), 'centre:', (data.centre?.length || 0) / 4);
