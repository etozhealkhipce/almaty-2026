// Run with node tools/check-quality.mjs. Feeds made-up frame times to createQuality and prints its steps.
import { createQuality } from '../src/quality.js';

const rep = (ms, count) => Array.from({ length: count }, () => ms);
const run = (name, frames, opts = {}) => {
  const q = createQuality({ max: 1.25, min: .85, step: .1, ...opts });
  const steps = [];
  let t = 0;
  for (const ms of frames) {
    const p = q.frame(ms);
    t += ms;
    if (p !== null) steps.push({ t: +(t / 1000).toFixed(1), ratio: p });
  }
  console.log(`${name}: ${steps.length ? steps.map(s => `${s.t}s→${s.ratio}`).join(' ') : 'no steps'}`);
  return { steps, ratio: q.ratio };
};
const fail = [];
const expect = (ok, msg) => { if (!ok) fail.push(msg); };

// steady 60 Hz: never slow
let r = run('steady 60 Hz', rep(1000 / 60, 1200));
expect(r.steps.length === 0, '60 Hz must not step');

// 60 Hz with a few frames just over 18 ms: still a full screen (mean 59.9)
const jitter = [];
for (let i = 0; i < 1200; i++) jitter.push(i % 25 === 0 ? 19 : (1670 - 4 * 19) / 96);
r = run('60 Hz with jitter (59.9)', jitter);
expect(r.steps.length === 0, '59.9 must not step');

// steady 50 Hz: step down once per two bad windows to the floor
r = run('steady 50 Hz', rep(20, 750));
expect(r.steps.length === 4 && r.ratio === .85, '50 Hz must step down to min');

// phone keeps its own (26, 32) and its 30 fps
r = run('phone steady 30 Hz', rep(1000 / 30, 600), { max: .85, min: .55, low: 26, high: 32 });
expect(r.steps.length === 0, 'phone 30 Hz must not step');

// 100 Hz with loading hitches: hitches say nothing
const hitches = [];
for (let i = 0; i < 1200; i++) hitches.push(i % 200 === 199 ? 250 : 10);
r = run('100 Hz + hitches', hitches);
expect(r.steps.length === 0, 'hitches must not step');

// steady 180 Hz
r = run('steady 180 Hz', rep(1000 / 180, 2700));
expect(r.steps.length === 0, '180 Hz must not step');

// mean 95 fps but 5 frames of 100 over 18 ms: long frames must step down
const spiky = [];
for (let i = 0; i < 100; i++) spiky.push(i % 20 === 0 ? 20 : 10);
r = run('mean 95 + long frames', Array(200).fill(spiky).flat());
expect(r.steps.length > 0 && r.steps.every(s => s.ratio < 1.25), 'long frames must step down');

// 50 Hz then 180 Hz: climbs back only after clear room
r = run('recover 50→180 Hz', [...rep(20, 400), ...rep(1000 / 180, 3000)]);
expect(r.steps.some(s => s.ratio > 1.25 - .1) && r.ratio >= 1.15, 'recovery must step up');

// an up step followed soon by a down step makes the next climb wait much longer
const swing = [...rep(20, 400), ...rep(1000 / 180, 1200), ...rep(20, 150), ...rep(1000 / 180, 12000)];
r = run('swing 50→180→50→180 Hz', swing);
expect(r.steps.some(s => s.ratio < 1.15) && r.ratio > 1.15, 'swing must climb back eventually');

if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
console.log('quality check ok');
