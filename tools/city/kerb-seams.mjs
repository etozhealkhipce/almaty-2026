// The point belongs to one tile only. Give its neighbours the same crossing, not a second set of stripes.
// node tools/city/kerb-seams.mjs after baking public/city. Coordinates and angles in the units of ACT1.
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
const text = JSON.stringify(data) + '\n', out = new URL('../../src/city/kerb-seams.json', import.meta.url);
if (process.argv.includes('--check')) { if (text !== fs.readFileSync(out, 'utf8')) throw Error('Run node tools/city/kerb-seams.mjs'); }
else fs.writeFileSync(out, text);
console.log('Neighbour crossings:', Object.values(data).reduce((n, a) => n + a.length / 4, 0), 'centre:', (data.centre?.length || 0) / 4);
