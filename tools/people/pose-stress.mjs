// The pose at the edges of an arcade ride: high speed, strong lean, long hops, wheelies, hard stops, everything one after the other.   KIND=tt node tools/people/pose-stress.mjs
// Hands and feet off their places, elbow against knee, thighs against the trunk's own bars, jumps of a joint, NaN.
import { THREE } from './glb.mjs'; import { hero, ride, KIND } from './rider.mjs'; const { RIG } = await import('../../src/hero.js'), rig = new THREE.Group(); rig.rotation.order = 'YXZ'; rig.add(ride.group, hero.group);
const v = new THREE.Vector3(), H = 1 / 60, ease = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t)), hop = (t, h, T) => { const u = t / T; return u > 0 && u < 1 ? { air: 4 * h * u * (1 - u), airT: t, vy: 4 * h / T * (1 - 2 * u) } : { air: 0, airT: 0, vy: 0 }; };
const CASES = {
  'cruise 48': { v: 13.3 }, 'cruise 55': { v: 15.3 }, 'sprint 65': { v: 18, boost: true }, 'sprint 80': { v: 22, boost: true }, 'lean 40': { v: 13, lean: .70 }, 'lean 55': { v: 15, lean: .96 }, 'S bends 50': { v: 13, sway: .87 }, 'lean 50 sprint': { v: 16, lean: .87, boost: true },
  'hop .5 m': { v: 11, hop: [.5, .65] }, 'hop 1.5 m': { v: 14, hop: [1.5, 1.1] }, 'hop 3 m leaning': { v: 16, hop: [3, 1.6], lean: .5 }, 'wheelie': { v: 8, wheelie: .8 }, 'stop from 60': { v: 16, stop: true }, 'nose stand': { v: 7, stoppie: .5, brake: 1 }, 'slide': { v: 11, lean: .7, drift: .8, slip: .5 }, 'long hill': { v: 20, coast: true, grade: -.1 },
};
console.log('bicycle:', KIND); let worst = 0;
for (const [name, C] of Object.entries(CASES)) {
  hero.stop(); let hand = 0, handAt = 0, foot = 0, jump = 0, who = '', bad = 0, near = 9, low = 9, last = null, a = 0; const n = 240; for (let i = -120; i < n; i++) {
    const t = Math.max(0, i * H), k = ease(0, 1, t / .35), lean = C.sway ? C.sway * Math.sin(t * 3.4) : (C.lean || 0) * k, sp = C.stop ? Math.max(0, C.v - 8 * t) : C.v, J = C.hop ? hop((t - .5), ...C.hop) : { air: 0, airT: 0, vy: 0 }, boost = !!C.boost && i >= 0; if (!C.coast) a += Math.min(1.9, .3 + sp * .17) * Math.PI * 2 * H * (J.airT ? .1 : 1);
    const st = { mode: 'ride', ride, speed: sp, lean, steer: lean * .25, wish: C.lean || C.sway ? Math.sign(lean) * Math.min(1, Math.abs(lean) * 2) : 0, boost, throttle: C.coast || C.stop ? 0 : 1, brake: C.stop && t > 0 && sp > 0 ? 1 : (C.brake || 0) * k, crank: a, bump: 0, wheelie: (C.wheelie || 0) * k, stoppie: (C.stoppie || 0) * k, drift: (C.drift || 0) * k, slip: (C.slip || 0) * k, grade: C.grade || 0, pitch: C.grade || 0, ...J };
    rig.position.set(0, J.air, 0); rig.rotation.set((C.wheelie || 0) * k - (C.stoppie || 0) * k, 0, lean); ride.update(H, { speed: sp, steer: lean * .25, brake: st.brake, crank: a }); rig.updateMatrixWorld(true); hero.update(H, st); rig.updateMatrixWorld(true); if (i < 0) continue;
    let h = 0; const inv = ride.group.matrixWorld.clone().invert(), j = hero.joints(), P = {}; for (const q in j) { P[q] = j[q].clone().applyMatrix4(inv); if (!Number.isFinite(P[q].x + P[q].y + P[q].z)) bad++; if (last) { const d = P[q].distanceTo(last[q]); if (d > jump) { jump = d; who = q; } } } last = P;
    for (const [s, x] of [['L', -1], ['R', 1]]) { let m = 9; for (const g of ['bar', 'low']) if (ride.grips[g + s]) m = Math.min(m, hero.hand(s).distanceTo(v.fromArray(ride.grips[g + s]).applyMatrix4(ride.group.matrixWorld))); h = Math.max(h, m); const ball = new THREE.Vector3(0, -.077, -.105).applyMatrix4(hero.bones[RIG.B['foot' + s]].matrixWorld); foot = Math.max(foot, ball.distanceTo(v.fromArray(ride.grips['peg' + s]).applyMatrix4(ride.group.matrixWorld)) * (sp > .5 ? 1 : 0)); near = Math.min(near, P['knee' + s].distanceTo(P['elbow' + s])); low = Math.min(low, x * P['knee' + s].x); }
    if (h > .012) handAt++; hand = Math.max(hand, h);
  }
  worst = Math.max(worst, bad); console.log(name.padEnd(16), 'hand', (hand * 100).toFixed(1).padStart(5), 'cm,', String(handAt).padStart(3), 'of', n, 'frames off | foot', (foot * 100).toFixed(1).padStart(5), '| knee to elbow at least', (near * 100).toFixed(0), 'cm, knee beside the frame', (low * 100).toFixed(0), 'cm | fastest', who, (jump * 100).toFixed(1), 'cm a frame | NaN', bad);
}
process.exit(worst ? 1 : 0);
