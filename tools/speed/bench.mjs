// node tools/speed/bench.mjs [--save]
// The ride of ?bench without a browser: the same places, the same way, 60 pictures a second. Draw calls and triangles are those of a real card, milliseconds are only
// good for comparing two versions on one machine; the graphics card is not measured. Fails when a place draws noticeably more than tools/speed/base.json says.
// A heavier picture on purpose: --save, and say so in the PR. Needs Node >= 22.15. About five minutes.
import fs from 'node:fs';
import { install, frame, gl } from './host.mjs';

const SAVE = process.argv.includes('--save'), BASE = new URL('base.json', import.meta.url), ROOM = .15;
install('?bench=high&lang=ru'); document.documentElement.lang = 'ru';
let seed = 41; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// a card that can be timed and always says 5 ms: the timer of the page runs, its number means nothing here
const ext = gl.getExtension, par = gl.getParameter, TIMER = { TIME_ELAPSED_EXT: 35007, GPU_DISJOINT_EXT: 36795 };
gl.getExtension = n => n === 'EXT_disjoint_timer_query_webgl2' ? TIMER : ext(n); gl.getParameter = p => p !== TIMER.GPU_DISJOINT_EXT && par(p);
gl.getQueryParameter = (q, k) => k === gl.QUERY_RESULT_AVAILABLE || 5e6;
const errors = new Set(), report = console.error; console.error = (...a) => { errors.add(a.map(String).join(' ').slice(0, 300)); };
await import('../../src/main.js');
const { LEGS } = await import('../../src/bench.js'), { copy } = await import('../../src/bench-text.js');
const g = globalThis.__g, b = g.bench, p = g.player, way = LEGS.map(() => 0); let time = performance.now() + 20, x = p.x, z = p.z, n = 0;
for (; !b.result && n < 40000; n++) {
  frame(time += 1000 / 60); await new Promise(f => setTimeout(f, b.state === 'settle' ? 4 : 0));
  const d = Math.hypot(p.x - x, p.z - z); if (b.state === 'ride' && d < 2) way[b.leg] += d; x = p.x; z = p.z;
}
console.error = report; for (const e of errors) console.error(e);
if (!b.result) throw Error(`The ride did not end: place ${b.leg}, ${b.state}`);
const R = b.result, now = Object.fromEntries(R.legs.map(l => [l.id, { calls: Math.round(l.calls), tris: Math.round(l.tris) }]));
console.log(copy(R).text); console.log('\nmetres ridden:', way.map(Math.round).join(' '), '| put back on the way:', R.legs.map(l => l.saves).join(' '));
let bad = errors.size; way.forEach((m, i) => { if (m < 45) { bad++; console.error(`${LEGS[i].id}: only ${Math.round(m)} m`); } });
if (SAVE) { fs.writeFileSync(BASE, JSON.stringify(now, null, 1) + '\n'); console.log('saved'); }
else if (fs.existsSync(BASE)) { const was = JSON.parse(fs.readFileSync(BASE)); for (const id in was) for (const k of ['calls', 'tris']) { const a = was[id][k], v = now[id]?.[k]; if (!(v <= a * (1 + ROOM))) { bad++; console.error(`${id}: ${k} ${a} -> ${v}`); } } }
process.exit(bad ? 1 : 0);
