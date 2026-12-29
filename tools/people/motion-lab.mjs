// The rider, the player (drive.js, foot.js) and the bicycle together on an empty flat stage, as main.js puts them together, without a browser:
//  node tools/people/motion-lab.mjs measure [scenes]                       numbers: speed curves, first answer to a key, feet that slide, jumps of the pose, NaN, milliseconds
//  node tools/people/motion-lab.mjs sheet out.jpg <scene> [n cols view from to]   pictures at even times
//  node tools/people/motion-lab.mjs film folder <scene,scene> [view fps]   numbered pictures for ffmpeg
// FPS=30: the same at another frame rate
// view: side | left | front | back | three | game (where the camera of the game is)
import fs from 'node:fs'; import { THREE, sharp } from './glb.mjs'; import { scene, sheet } from './draw.mjs'; import { hero as rider, ride, draw, KIND } from './rider.mjs';
const { createPlayer, SPEC } = await import('../../src/drive.js'), { createBus } = await import('../../src/bus.js'), { createCamera } = await import('../../src/camera.js'), { createRig } = await import('../../src/jolt/rig.js'), { createHeroAsync } = await import('../../src/hero.js');
const H = 1 / (+process.env.FPS || 60), engine = await createRig(); let seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
let hero = rider;
/** another rider who has done nothing yet, so that two runs of a scene are the same to the last digit */
export async function fresh() { hero.group.removeFromParent(); seed = 7; hero = await createHeroAsync(); hero.set({ outfit: 'jersey', helmet: 'bike' }); }

/** o: {slope [dy/dx, dy/dz], at(x, z), hit(x, z)} */
/** what he does by himself in the saddle now: side, back, hand, stretch, thigh or '' */
export const small = () => hero.small;
/** how far hands are from the bars and the balls of the feet from the pedals, cm; the bicycle as it is drawn */
export function held(s) { const g = s.ride?.group || ride.group, G = ride.grips, v = new THREE.Vector3(), o = {}; for (const [n, bar, peg] of [['L', 'barL', 'pegL'], ['R', 'barR', 'pegR']]) { o['hand' + n] = 100 * Math.min(...[bar, bar.replace('bar', 'low')].map(b => (G[b] ? hero.hand(n).distanceTo(v.fromArray(G[b]).applyMatrix4(g.matrixWorld)) : 9))); const b = hero.bones[hero.bones.findIndex(q => q.name === 'foot' + n)]; o['foot' + n] = b ? 100 * b.getWorldPosition(new THREE.Vector3()).distanceTo(v.fromArray(G[peg]).applyMatrix4(g.matrixWorld)) : NaN; } return o; }
/** where his joints are now, world space, m */
export const joints = () => { const J = hero.joints(), c = {}; for (const k in J) c[k] = J[k].toArray(); return c; };
export function stage(o = {}) {
  seed = 7; const sl = o.slope || [0, 0], at = o.at || (() => 1), gy = (x, z) => sl[0] * x + sl[1] * z, floor = (x, z) => gy(x, z) + (at(x, z) === 1 ? 0 : .14), bus = createBus(), rig = new THREE.Group(), man = new THREE.Group(); rig.rotation.order = man.rotation.order = 'YXZ';
  const p = createPlayer({ drive: process.env.DRIVE || 'real', at, hit: o.hit || (() => false), gy, bus }), world = new THREE.Group(); world.add(rig, man); p.setKind(KIND, {}); p.place(0, 0, 0); p.setRig(engine, (x, z) => (at(x, z) === 1 ? 0 : .14)); rig.add(ride.group); ride.park(false); hero.stop(); rig.add(hero.group); hero.group.position.set(0, 0, 0); hero.group.rotation.set(0, 0, 0);
  const lens = new THREE.PerspectiveCamera(60, 16 / 9, .08, 500), cam = createCamera({ cam: lens, view: () => false, gy, player: p, bus }); cam.reset();
  bus.on('mount', e => { if (!e.quick) hero.play('mount', e); }); bus.on('dismount', e => hero.play('dismount', e)); bus.on('drive:push', e => hero.play('push', e));
  const st = { ride, ground: floor, move: null }, move = [0, 0], rs = {}; let T = 0;
  const s = { p, bus, rig, man, st, floor, cam, lens, ms: 0, frames: 0, get T() { return T; },
    step(inp = {}) {
      T += H; const y = cam.yaw, fx = -Math.sin(y), fz = -Math.cos(y), t = inp.throttle || 0, k = inp.steer || 0; p.step(H, { ...inp, mx: inp.mx ?? 0, mz: inp.mz ?? 0 });
      const base = p.base, on = base === 'ride', b = p.bike;
      if (on) { rig.position.set(p.x, gy(p.x, p.z) + p.y + p.air, p.z); rig.rotation.set(p.pitch, p.a, p.lean); if (p.pose) rig.position.copy(p.pose); if (hero.group.parent !== rig) rig.add(hero.group); }
      else { rig.position.set(b.x, gy(b.x, b.z) + b.y, b.z); rig.rotation.set(Math.atan(-Math.sin(b.a) * sl[0] - Math.cos(b.a) * sl[1]), b.a, b.lean || 0); const q = b.lean && Math.abs(b.lean) > .8 && !b.lift ? null : p.poseOf?.(b); if (q) { rig.position.copy(q); rig.rotation.x = q.pitch; } if (hero.group.parent !== man) man.add(hero.group); man.position.set(p.x, gy(p.x, p.z) + p.y + p.air, p.z); man.rotation.set(0, p.a, 0); }
      Object.assign(rs, { speed: on ? p.v : 0, steer: p.steer, brake: p.brake, crank: p.crank }); ride.update(H, rs);
      Object.assign(st, { mode: p.mode, speed: p.v, steer: p.steer, lean: p.lean - (p.rock || 0), wish: p.wish, boost: p.boost, rough: p.rough, ahead: p.ahead, calm: p.calm, surge: p.surge, tired: p.tired, breath: p.breath, upset: p.upset, crouch: p.crouch, trick: p.trick, lift: on ? null : b.lift, brake: p.brake, air: p.air, airT: p.airT, vy: p.vy, wheelie: p.wheelie, stoppie: p.stoppie, drift: p.drift, slip: p.slip, bump: p.wish === undefined ? Math.max(p.bump, p.boost && p.v > 2.5 ? .62 : 0) : p.bump, vault: p.vault, rise: p.rise, pitch: p.pitch, pace: p.pace, view: cam.yaw, throttle: p.throttle, settle: p.settle, thr: p.throttle });
      if (base === 'foot') { move[0] = p.wx || 0; move[1] = p.wz || 0; st.move = move; } else st.move = null;
      const t0 = performance.now(); hero.update(H, st); p.footfall = hero.footfall; s.ms += performance.now() - t0; s.frames++; cam.update(H); world.updateMatrixWorld(true); return s;
    },
    run(sec, inp, each) { for (let i = 0; i < Math.round(sec / H); i++) { s.step(typeof inp === 'function' ? inp(i * H, p, s) : inp); each?.(i * H, s); } return s; } };
  return s;
}
const go = (x, z, run) => ({ mx: x, mz: z, run: !!run }), F = [0, -1], gas = { throttle: 1 }, once = f => { let n = 0; return (t, p) => { if (!n++) f(p); return {}; }; };
const onFoot = s => { s.p.dismount(); s.run(3, {}); s.p.x = 6; s.p.z = 0; s.p.a = 0; s.run(2.5, {}); };
/** key: the moment of the way whose answer is measured */
export const SCENES = {
  start: { foot: 1, way: [[2.2, go(...F)]] }, stop: { foot: 1, pre: [[3, go(...F)]], way: [[2, {}]] }, stop2: { foot: 1, pre: [[3.27, go(...F)]], way: [[2, {}]] }, walk: { foot: 1, pre: [[2, go(...F)]], way: [[6, go(...F)]] },
  runstart: { foot: 1, way: [[2.2, go(...F, 1)]] }, runstop: { foot: 1, pre: [[3, go(...F, 1)]], way: [[2.2, {}]] }, run: { foot: 1, pre: [[2, go(...F, 1)]], way: [[4, go(...F, 1)]] },
  turn90: { foot: 1, pre: [[2.5, go(...F)]], way: [[2.2, go(1, 0)]] }, turn180: { foot: 1, pre: [[2.5, go(...F)]], way: [[2.6, go(0, 1)]] }, spot90: { foot: 1, way: [[2.4, go(1, 0)]] }, spot180: { foot: 1, way: [[2.6, go(0, 1)]] }, tap: { foot: 1, way: [[.12, go(-1, 0)], [2, {}]] }, runturn: { foot: 1, pre: [[2.4, go(...F, 1)]], way: [[2.4, go(1, 0, 1)]] },
  curve: { foot: 1, pre: [[1, go(...F)]], way: [[6, t => go(Math.sin(t), -Math.cos(t))]] }, stand: { foot: 1, way: [[14, {}]] }, slope: { foot: 1, o: { slope: [0, -.1] }, way: [[3, go(...F)], [2.5, go(1, 0)], [1.5, {}]] }, stairs: { foot: 1, o: { at: (x, z) => (((-z - 1.5) % 3 + 3) % 3 < 1.5 && z < -1.5 ? 2 : 1) }, way: [[5, go(...F)], [1.2, {}]] },
  mount: { foot: 1, near: [-1.6, 1.1], way: [[4.4, once(p => p.mount())]] }, mountR: { foot: 1, near: [1.5, .4], way: [[4.4, once(p => p.mount())]] }, off: { pre: [[1.5, {}]], way: [[2.6, once(p => p.dismount())]] }, offroll: { pre: [[.75, gas]], way: [[3.4, once(p => p.dismount())]] },
  push: { pre: [[1.5, {}]], way: [[4, gas]] }, brake: { pre: [[5, gas]], way: [[1.05, { brake: 1 }], [2, {}]] }, back: { pre: [[1, {}]], way: [[2.5, { brake: 1 }], [1.5, {}]] }, roll: { pre: [[2.5, gas]], way: [[9, {}]] }, ride: { pre: [[4, gas]], way: [[5, gas]] }, hop: { pre: [[3, gas]], way: [[.05, { throttle: 1, space: true }], [1.6, gas]] }, climb: { o: { slope: [0, -.09] }, pre: [[3, gas]], way: [[6, gas]] }, bend: { pre: [[4, gas]], way: [[1.6, { throttle: 1, steer: 1 }], [1.6, { throttle: 1, steer: -1 }], [1.2, gas]] },
  bend45: { pre: [[14, { throttle: 1, boost: true }]], way: [[1.2, { throttle: 1, boost: true, steer: 1 }]] }, spent: { pre: [[27, { throttle: 1, boost: true }]], way: [[5, { throttle: 1, boost: true }]] }, sprint: { pre: [[1, {}]], way: [[5, { throttle: 1, boost: true }]] },
  tour: { pre: [[1, {}]], way: [[3.2, gas], [1.5, { throttle: 1, steer: 1 }], [1.7, { throttle: 1, steer: -1 }], [.9, gas], [2.2, { throttle: 1, boost: true }], [1.6, {}], [2.4, { brake: 1 }], [.6, {}]] },
  pickup: { foot: 1, near: [-2.6, 1.4], lie: 1.45, way: [[6.4, once(p => p.mount())]] }, pickupR: { foot: 1, near: [1.9, 1.2], lie: 1.45, way: [[7.4, once(p => p.mount())]] }, pickupL: { foot: 1, near: [1.8, -.6], lie: -1.4, way: [[6.4, once(p => p.mount())]] },
  almost: { pre: [[2.2, gas]], way: [[1.1, { brake: .35 }], [1.6, {}], [1.4, gas]] }, quietride: { pre: [[8, gas]], way: [[60, gas]] }, waiting: { pre: [[2, {}]], way: [[60, {}]] },
  fallback: { foot: 1, near: [-2.6, 1.4], lie: 1.45, way: [[.8, {}], [6, once(p => p.mount())], [7, gas], [1.4, { throttle: 1, steer: 1 }], [1.4, gas], [1.6, { brake: .5 }], [7, {}]] },
  // tricks (#182), seen from a camera that does not turn with him
  thop: { fix: 1, pre: [[1, {}]], way: [[.1, { space: true }], [1.1, {}]] }, tbunny: { fix: 1, pre: [[1.6, gas]], way: [[.12, { throttle: 1, wheelie: true }], [.1, { wheelie: true, space: true }], [1.1, {}]] }, tmanual: { fix: 1, pre: [[1.6, gas]], way: [[2.6, { wheelie: true }], [.1, { wheelie: true, space: true }], [1.2, {}]] }, twheelie: { fix: 1, pre: [[1.2, gas]], way: [[3.4, { throttle: 1, wheelie: true }], [.8, gas]] },
  t180: { fix: 1, pre: [[1.2, gas]], way: [[.1, { space: true, steer: 1 }], [.62, { steer: 1 }], [.7, {}]] }, tfakie: { fix: 1, pre: [[1.3, gas]], way: [[.1, { space: true, steer: 1 }], [.62, { steer: 1 }], [.75, {}], [.8, { steer: 1 }], [.7, gas]] }, tcab: { fix: 1, pre: [[1.3, gas]], way: [[.1, { space: true, steer: 1 }], [.62, { steer: 1 }], [.5, {}], [.1, { space: true, steer: 1 }], [.7, { steer: 1 }], [.7, gas]] },
  t360: { fix: 1, pre: [[1.9, gas]], way: [[.35, { throttle: 1, steer: 1 }], [.12, { wheelie: true, throttle: 1, steer: 1 }], [.1, { wheelie: true, steer: 1, space: true }], [.8, { steer: 1 }], [.6, gas]] }, tloop: { fix: 1, pre: [[1.2, gas]], way: [[.6, { throttle: 1, wheelie: true }], [2.4, { throttle: 1, wheelie: true, boost: true }]] },
  wheelie: { pre: [[2, gas]], way: [[7, { throttle: 1, wheelie: true }], [1.5, gas]] }, gamebend: { pre: [[4, gas]], way: [[1.2, { throttle: 1, steer: 1 }], [1.2, { throttle: 1, steer: -1 }], [1, gas]] }, gamehop: { pre: [[3, gas]], way: [[.5, { throttle: 1, space: true }], [1.8, gas]] }, gameskid: { pre: [[4, gas]], way: [[.6, { throttle: 1, steer: 1, space: true }], [1.4, gas]] }, gameedge: { pre: [[3, gas]], pave: -25, way: [[4, gas]] },
  gametour: { pre: [[1, {}]], way: [[2.6, gas], [1, { throttle: 1, steer: 1 }], [1, { throttle: 1, steer: -1 }], [.8, gas], [.5, { throttle: 1, boost: true, space: true }], [2.6, { throttle: 1, boost: true }], [.55, { throttle: 1, steer: 1, space: true }], [1.4, gas], [2, { throttle: 1, wheelie: true }], [1, gas], [1.4, { brake: 1 }], [.8, {}]] },
  mountslope: { foot: 1, near: [-1.6, 1.1], o: { slope: [.12, 0] }, way: [[4.4, once(p => p.mount())]] },
  whole: { foot: 1, near: [-3.2, 3.4], way: [[1.6, {}], [2.2, go(.35, -.94)], [1.4, {}], [3, once(p => p.mount())], [5, gas], [2.4, { brake: 1 }], [2.4, once(p => p.dismount())], [2.4, go(-1, .2)], [1.4, {}]] },
};
export function play(name, each, quiet) {
  const S = SCENES[name], s = stage(S.o); if (S.foot) { onFoot(s); if (S.near) { const b = s.p.bike; s.p.x = b.x + S.near[0]; s.p.z = b.z + S.near[1]; if (S.lie) { b.lean = S.lie; b.down = true; } s.run(1.5, {}); } } for (const [t, i] of S.pre || []) s.run(t, i);
  let t0 = 0; if (quiet) { s.run(quiet, S.pre ? S.pre.at(-1)[1] : {}, k => each(k, s)); return s; } for (const [t, i] of S.way) { s.run(t, i, k => each?.(t0 + k, s)); t0 += t; } return s;
}
/** feet on the ground that slide, sudden changes of a joint, the first movement a player can see */
export function meter(still) {
  const B = Object.fromEntries(hero.bones.map(b => [b.name, b])), was = [null, null], run = [0, 0], steps = [], all = [], curve = [], v = new THREE.Vector3(); let J = null, a = null, b = null, n = 0, first = null, who = '', big = { d: 0 }, bad = 0, far = 0, x0 = null, a0 = 0, vm = 0, ca = null, cb = null, cam = 0;
  return { frame(t, s) {
    J = hero.joints(J || undefined); const c = {}, p = s.p; for (const k in J) { c[k] = J[k].toArray(); if (!Number.isFinite(c[k][0] + c[k][1] + c[k][2])) bad++; }
    if (!x0) { x0 = [p.x, p.z]; a0 = p.a; } const z = still?.[n++]; if (z && first === null) for (const k in c) if (Math.hypot(...c[k].map((q, i) => q - z[k][i])) > .01) { first = t + H; who = k; break; }
    for (let i = 0; i < 2; i++) { v.set(0, -.075, -.125).applyMatrix4(B[i ? 'footR' : 'footL'].matrixWorld); const w = was[i], down = v.y - s.floor(v.x, v.z) < .03; if (down && w) run[i] += Math.hypot(v.x - w[0], v.z - w[1]) * 100; else if (!down && w) { steps.push(run[i]); run[i] = 0; } was[i] = down ? [v.x, v.z] : null; }
    if (a) { let m = 0, wm = ''; for (const k in c) { const d = Math.hypot(...[0, 1, 2].map(q => c[k][q] - 2 * b[k][q] + a[k][q])) * 100; if (d > m) { m = d; wm = k; } } all.push(m); if (m > big.d) big = { d: m, t, k: wm }; }
    { const q = s.lens.position.toArray(); if (ca) cam = Math.max(cam, Math.hypot(...q.map((v, i) => v - 2 * cb[i] + ca[i])) * 100); ca = cb; cb = q; }
    a = b; b = c; vm = Math.max(vm, p.v); curve.push([t, p.v, p.a - a0, c.pelvis, c.head]); far = Math.hypot(p.x - x0[0], p.z - x0[1]);
  }, result() {
    for (const r of run) if (r) steps.push(r); steps.sort((x, y) => x - y); all.sort((x, y) => x - y); const q = (l, k) => l.length ? l[Math.min(l.length - 1, l.length * k | 0)] : 0, v1 = curve.at(-1)[1], v0 = curve[0][1], top = v1 > v0 ? v1 : v0, to = f => { const c = curve.find(x => f(x[1])); return c ? c[0].toFixed(2) : '-'; };
    return { curve: Array.from({ length: 12 }, (_, i) => curve[Math.round(i * .1 / H)]?.[1].toFixed(2)).join(' '), t90: v1 > v0 ? to(x => x > .9 * v1) : to(x => x < .1 * v0), far: far.toFixed(2), first: first?.toFixed(3), who, steps: steps.length, slide: (steps.reduce((x, y) => x + y, 0) / (steps.length || 1)).toFixed(1), slideMax: q(steps, 1).toFixed(1), jump: big, p99: q(all, .99).toFixed(2), p50: q(all, .5).toFixed(2), cam: cam.toFixed(2), bad, turn: curve.at(-1)[2], curveAll: curve }; } };
}
/** what he would have done without the key: the joints of each frame */
const still = async n => { const l = []; let J; await fresh(); play(n, () => { J = hero.joints(J); const c = {}; for (const k in J) c[k] = J[k].toArray(); l.push(c); }, .6); await fresh(); return l; };
const VIEW = { side: [3.7, 1.2, 0], left: [-3.7, 1.2, 0], front: [.5, 1.3, -4.2], back: [.6, 1.6, 4.2], three: [2.5, 1.5, -3], threeL: [-2.6, 1.5, -3], top: [.1, 5.5, .6], /* two metres off, the hands large */ hands: [2, 1.05, -.25], handsBack: [.25, 1.1, 2] };
async function shot(s, w, h, view, ss) {
  const c = hero.bones[1].getWorldPosition(new THREE.Vector3()), y = s.floor(c.x, c.z), g = s.p.base === 'ride' && !SCENES[s.name]?.fix ? s.p.a : 0, e = VIEW[view] || VIEW.side, k = SCENES[s.name]?.near ? 1.25 : SCENES[s.name]?.fix ? 1.5 : 1; let eye = [c.x + e[0] * k, y + e[1] * k, c.z + e[2] * k], to = [c.x, y + (SCENES[s.name]?.fix ? 1.05 : .85), c.z], fov = 30; if (view.startsWith('hands')) { eye = [c.x + e[0], y + e[1], c.z + e[2]]; to[1] = y + .92; fov = process.env.BIG > 1 ? 13 : 25; to[1] = y + .87; } if (view === 'game') { eye = s.lens.position.toArray(); const d = new THREE.Vector3(); s.lens.getWorldDirection(d); to = [eye[0] + d.x, eye[1] + d.y, eye[2] + d.z]; fov = s.lens.fov; }
  const q = scene(w, h, { eye, to, fov, floor: false, ss, sun: new THREE.Vector3(.5, .8, -.45).normalize() }), P = [], I = [], C = [], r = view === 'game' ? 14 : 4, x0 = Math.floor(c.x - r), z0 = Math.floor(c.z - r);
  for (let i = x0; i < c.x + r; i++) for (let j = z0; j < c.z + r; j++) { const o = P.length / 3; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P.push(i + a, s.floor(i + .5, j + .5) + (s.floor(i + a, j + b) - s.floor(i + .5, j + .5)) * (Math.abs(s.floor(i + a, j + b) - s.floor(i + .5, j + .5)) < .12 ? 1 : 0), j + b); I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); C.push(i + j & 1 ? .2 : .27); }
  q.mesh({ pos: P, nor: P.map((_, i) => i % 3 === 1 ? 1 : 0), index: I, colour: (r, g, b, a) => { const k = C[a >> 2]; return [k, k, k * .96]; } }); draw(q, {}, hero); return q.out();
}
const label = (s, t) => `${t.toFixed(2)} s  ${s.p.v.toFixed(1)} m/s`;
if (process.argv[1].endsWith('motion-lab.mjs')) {
  const [, , cmd = 'measure', a, b, ...r] = process.argv;
  if (cmd === 'measure') for (const n of (a ? a.split(',') : Object.keys(SCENES).filter(k => k !== 'whole'))) { const m = meter(await still(n)), s = play(n, m.frame), q = m.result(); console.log(`${n.padEnd(9)} first ${q.first} s (${q.who}) · t90 ${q.t90} s · way ${q.far} m · slide cm mean ${q.slide} max ${q.slideMax} (${q.steps}) · jump cm/frame² max ${q.jump.d.toFixed(1)} (${q.jump.k} ${q.jump.t?.toFixed(2)}) p99 ${q.p99} p50 ${q.p50} · lens ${q.cam} · turn ${(q.turn * 57.3).toFixed(0)}° · NaN ${q.bad} · ${(s.ms / s.frames).toFixed(2)} ms\n          v each .1 s: ${q.curve}`); }
  else if (cmd === 'sheet') { const [n = 16, cols = 8, view = 'side', from = 0, to] = r, S = SCENES[b], end = to ? +to : S.way.reduce((x, w) => x + w[0], 0), at = Array.from({ length: +n }, (_, i) => +from + (end - from) * i / (n - 1 || 1)), jobs = []; let k = 0; const z = +(process.env.BIG || 1), w = 210 * z, h = 290 * z; const frames = [];
    play(b, (t, s) => { s.name = b; if (k < at.length && t >= at[k] - 1e-6) { k++; frames.push(label(s, t)); jobs.push(shot(s, w, h, view, 2)); } }); await sheet(a, +cols, w, h, (await Promise.all(jobs)).map((png, i) => ({ png, label: frames[i] }))); }
  else if (cmd === 'film') { const [view = 'three', fps = 30] = r, W = 640, Hh = 400; fs.mkdirSync(a, { recursive: true }); let f = 0; for (const n of b.split(',')) { let k = 0; const jobs = []; play(n, (t, s) => { s.name = n; if (k++ % Math.round(1 / H / fps) === 0) jobs.push(shot(s, W, Hh, view, 1).then((i => png => fs.writeFileSync(`${a}/${String(i).padStart(5, '0')}.png`, png))(f++))); }); await Promise.all(jobs); console.log(n, f); } }
  process.exit(0);
}
