// Run with node tools/check-camera-wiring.mjs. createCamera defaults cars/canopy to () => false, so a missing
// export from solids.js would silently switch off the car-through-camera fix. Fail loudly instead.
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const solids = readFileSync(new URL('../src/solids.js', import.meta.url), 'utf8');
const call = main.match(/createCamera\(\{[^}]*\}\)/)?.[0] || '';
const ret = solids.match(/return\s*\{hit:[^\n]*/)?.[0] || '';
const bad = [];
for (const k of ['cars', 'canopy', 'view', 'itemsIn']) {
  if (!new RegExp(`\\b${k}:solids\\.${k}\\b`).test(call)) bad.push(`main.js does not pass ${k}: solids.${k} to createCamera`);
  if (!new RegExp(`[{,]\\s*${k}\\s*[,}]`).test(ret)) bad.push(`solids.js does not return ${k}`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('camera wiring ok: cars, canopy, view, itemsIn');
