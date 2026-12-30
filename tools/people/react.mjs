// How the passers-by answer a bicycle: the bell, a hard brake, somebody crossing its way or about to set off.  node tools/people/react.mjs     ROOT=<another checkout> measures that one
// Small staged scenes on an open square, each many times with other people and other places; the simulation and the poses are those of the game. No picture.
import fs from 'node:fs';
const ROOT = process.env.ROOT ? new URL('file://' + process.env.ROOT.replace(/\/?$/, '/')) : new URL('../../', import.meta.url), of = f => import(new URL(f, ROOT));
const { createPeopleSim } = await of('src/people.js'), { readClips, createWalker, NB } = await of('src/crowd-pose.js'), { CAST } = await of('src/crowd-cast.js');
const b = fs.readFileSync(new URL('public/people/clips.bin', ROOT)), W = createWalker(readClips(b.buffer.slice(b.byteOffset, b.byteOffset + b.length))), names = Object.keys(CAST), H = 1 / 60, out = new Float32Array(NB * 8);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), mid = (a, f = .5) => a.length ? a.sort((x, y) => x - y)[Math.min(a.length - 1, a.length * f | 0)].toFixed(2) : '-', n = 160;
const win = { x0: -n / 2, z0: -n / 2, w: n, h: n, cost: new Uint8Array(n * n).fill(1), open: new Uint8Array(n * n).fill(1), yard: new Uint8Array(n * n), zeb: new Uint8Array(n * n), zebras: [] };
/** the bicycle rides along -z at x = 0. s = {n, what, at: [x, z, facing], to: where he goes or null = he stands, v, from: z of the bicycle, bell: seconds, brake: seconds, secs} */
function scene(s) {
  const R = { look: [], room: [], front: [], acc: [], jerk: [], stop: 0, hit: 0, n: 0, back: [], lift: [] };
  for (let k = 0; k < 40; k++) {
    const sim = createPeopleSim(null, () => 2, { source: { pavement: () => win, start: { x: 0, z: 0 } }, cars: [], phase: () => 0 }, { count: 44, seed: 5 + k }), p = sim.list[14 + k % 28], far = { x: 1e6, z: 1e6, a: 0, v: 0 }, me = { x: 0, z: s.from, a: 0, v: s.v, skid: 0 };
    for (const o of sim.list) if (o !== p) { o.live = false; o.x = o.z = 1e6; o.act = 1; }
    const x = s.at[0] + ((k * 7) % 10 - 4.5) * .06, c = CAST[names[k % names.length]];
    Object.assign(p, { live: true, id: 500 + k, x, z: s.at[1], a: s.at[2], sex: c.sex, fade: 1, style: 0, idle: s.to ? 0 : 99, mv: null, v: s.to && !s.wait ? p.sp : 0, P: s.to ? [sim.cell(x, s.at[1]), sim.cell(...s.to)] : [], k: s.to ? 1 : 0, off: 0, plan: 1, long: 1 }); p.vs = p.v; p.S = p.v ? 1 : 0;
    let look = 0, room = 9, ahead = 9, acc = 0, jerk = 0, stood = false, met = false, px = p.x, pz = p.z, V = [], ov = null, J = null; const hist = [];
    let glanced = false, baseline = 0, lift = 0;
    for (let f = 0; f < s.secs * 60; f++) { const t = f * H; if (s.bell !== undefined && f === Math.round(s.bell * 60)) sim.ring?.(); if (s.brake !== undefined && t > s.brake) { me.v = Math.max(0, me.v - 6.5 * H); me.skid = me.v > .5 && s.loud ? .7 : 0; } me.z -= me.v * H; sim.update(H, s.from > 900 ? far : me);
      const dz = me.z - p.z, dx = p.x - me.x, d = Math.hypot(dx, dz), al = dz; W.pose(p, c, H, t, out, 0);
      const to = wrap(Math.atan2(p.x - me.x, p.z - me.z) - p.a); if (!look && t > (s.bell ?? s.brake ?? 0) && (Math.abs(wrap(to - p.hl)) < .9 || Math.abs(p.hl) > .8 && p.hl * to > 0)) look = t - (s.bell ?? s.brake ?? 0) || H;
      // Count only turns while the rider is still behind, not eye contact after overtaking.
      if (!glanced && s.at[2] === away && t > (s.bell ?? 0) && dz > 0 && Math.abs(to) > Math.PI / 2 && Math.abs(p.hl) >= Math.PI / 4 && Math.abs(wrap(to - p.hl)) < Math.abs(to)) {
        glanced = true; R.back.push(t - (s.bell ?? 0));
      }
      if (s.brake !== undefined) {
        const hand = W.P[W.B.LHand * 3 + 1];
        if (t <= s.brake) baseline = hand;
        else if (t <= s.brake + 1 && p.fl > 0) lift = Math.max(lift, (hand - baseline) * 100);
      }
      if (Math.abs(al - .6) < .95) { met = true; room = Math.min(room, Math.abs(dx)); } if (al > 4 && al < 6) ahead = Math.min(ahead, Math.abs(dx)); if (p.v < .1 && d < 14 && al > 0) stood = true;
      V.push([p.x - px, p.z - pz]); px = p.x; pz = p.z; if (V.length > 10) V.shift(); if (V.length === 10) { let vx = 0, vz = 0; for (const e of V) { vx += e[0] * 6; vz += e[1] * 6; } if (ov) acc = Math.max(acc, Math.hypot(vx - ov[0], vz - ov[1]) / H); ov = [vx, vz]; }
      const q = [W.B.LHand, W.B.RHand, W.B.Head].map(i => [W.P[i * 3], W.P[i * 3 + 1], W.P[i * 3 + 2]]); hist.push(q); if (hist.length > 3) hist.shift(); if (f > 20 && hist.length === 3) for (let i = 0; i < 3; i++) jerk = Math.max(jerk, Math.hypot(...[0, 1, 2].map(a => hist[2][i][a] - 2 * hist[1][i][a] + hist[0][i][a])) * 100); }
    if (s.brake !== undefined) R.lift.push(lift);
    R.n++; if (look) R.look.push(look); if (met) R.room.push(room); if (met && room < .45) R.hit++; if (ahead < 9) R.front.push(ahead); R.acc.push(acc); R.jerk.push(jerk); if (stood) R.stop++;
  }
  console.log(s.n.padEnd(44), 'looked', String(R.look.length).padStart(2) + '/' + R.n, 'after', mid(R.look), 's | aside when it is 5 m away', mid(R.front), 'm, as it passes', mid(R.room, .1), mid(R.room), 'm, touched', R.hit, '| stood', R.stop, '| hardest change of speed', mid(R.acc), mid(R.acc, .9), 'm/s² | jerk of hands and head', mid(R.jerk), mid(R.jerk, .95), 'cm');
  if (s.at[2] === away) console.log(`  Shoulder glance >=45° before passing: ${R.back.length}/${R.n}, median ${mid(R.back)} s from ${s.bell === undefined ? 'start' : 'bell'}`);
  if (R.lift.length) console.log(`  Flinch with left hand rising >=10 cm within 1 s of braking: ${R.lift.filter(h => h >= 10).length}/${R.n}, median peak rise across all trials ${mid(R.lift)} cm`);
}
const away = 0, towards = Math.PI, right = -Math.PI / 2;
scene({ n: 'walks ahead, back to the bicycle, no bell', at: [0, 0, away], to: [.5, -60], v: 5.5, from: 22, secs: 8 });
scene({ n: 'the same, the bell 18 m behind him', at: [0, 0, away], to: [.5, -60], v: 5.5, from: 22, bell: .8, secs: 8 });
scene({ n: 'comes towards the bicycle', at: [0, -12, towards], to: [.5, 60], v: 5.5, from: 22, secs: 8 });
scene({ n: 'stands in the way, back to it, the bell', at: [0, 0, away], v: 5.5, from: 22, bell: .8, secs: 8 });
scene({ n: 'stands before a bicycle that creeps, the bell', at: [0, 0, away], v: .3, from: 3.2, bell: .5, secs: 5 });
scene({ n: 'crosses its way', at: [-4.2, 0, right], to: [40, .5], v: 5.5, from: 19, secs: 7 });
scene({ n: 'about to set off across its way', at: [-1.6, 0, right], to: [40, .5], wait: true, v: 5.5, from: 12, secs: 6 });
scene({ n: 'stands beside, the tyre screams 5 m away', at: [1.3, 0, right], v: 7, from: 9, brake: .5, loud: true, secs: 5 });
scene({ n: 'walks beside, a hard brake 4 m away', at: [1.3, 0, towards], to: [1.4, 60], v: 6, from: 9, brake: .3, secs: 5 });
process.exit(0);
