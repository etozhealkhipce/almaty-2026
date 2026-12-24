// What a falling man does: hands out before the ground comes, chin in when he goes backwards, balled up while he rolls, a hand after anything he can
// hold on to, limp for a moment, then he gathers himself for getting up. Knows nothing of an engine: it reads the points of the body and
// says how the joints should be; physics.js (Rapier) and jolt/world.js turn that into motors. No allocations after createBrace().
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), G = 9.81;
const dir = () => [0, -1, 0];
function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; a[0] /= l; a[1] /= l; a[2] /= l; return a; }
const put = (o, x, y, z) => { o[0] = x; o[1] = y; o[2] = z; return norm(o); };
const near = (o, x, y, z, k) => { o[0] += (x - o[0]) * k; o[1] += (y - o[1]) * k; o[2] += (z - o[2]) * k; return norm(o); };

/**
 * T (the same object every time), in the space of the trunk (x right, y towards the head, z towards the back):
 * bend, tilt, twist: of the back, rad, + forwards, to the left, to the left; nod, look: of the head the same way;
 * uL fL uR fR tL sL tR sR: directions of upper arm, forearm, thigh, shin; trunk, arm, armL, armR, leg: strength 0…1. what: for tests and drawings
 */
export function createBrace() {
  const T = { bend: 0, tilt: 0, twist: 0, nod: 0, look: 0, uL: dir(), fL: dir(), uR: dir(), fR: dir(), tL: dir(), sL: dir(), tR: dir(), sR: dir(), trunk: 0, armL: 0, armR: 0, leg: 0, what: 'fly', tti: 9, speed: 0, hold: null };
  const u = [0, 1, 0], r = [1, 0, 0], b = [0, 0, 1], v = [0, 0, 0], last = [0, 0, 0], u0 = [0, 1, 0], d = [0, 0, 0], grip = [0, 0, 0]; let whirl = 0, has = false, t = 0, ground = 0, gather = '', gatherT = 0, gripT = 0, gripSide = 0, phase = 0;
  const L = (x, y, z, o) => { o[0] = x * r[0] + y * r[1] + z * r[2]; o[1] = x * u[0] + y * u[1] + z * u[2]; o[2] = x * b[0] + y * b[1] + z * b[2]; return o; };
  const B = {
    T, get what() { return T.what; },
    /** he is about to get up: 'front' (face down) or 'back'. The joints go to where that motion begins */
    gather(k) { if (gather !== k) { gather = k; gatherT = 0; } }, get gathered() { return gather ? gatherT : 0; },
    /** a thing within reach to hold on to: a point on it (flat world), or null */
    offer(x, y, z, side) { if (t < 1.4 && gripT <= 0 && !gather) { grip[0] = x; grip[1] = y; grip[2] = z; gripSide = side; gripT = .55; } },
    get gripping() { return gripT > 0 && T.what !== 'rest' ? gripSide : 0; }, grip,
    /** P: points by name [x,y,z]; floor(x,z): height; h: seconds since the last call */
    step(P, floor, h) {
      t += h; const p = P.pelvis, n = P.neck, a = P.shoulderL, c = P.shoulderR;
      if (has) for (let i = 0; i < 3; i++) v[i] += (clamp(((p[i] + n[i]) / 2 - last[i]) / h, -40, 40) - v[i]) * .5; for (let i = 0; i < 3; i++) last[i] = (p[i] + n[i]) / 2; has = true;
      u[0] = n[0] - p[0]; u[1] = n[1] - p[1]; u[2] = n[2] - p[2]; norm(u); r[0] = c[0] - a[0]; r[1] = c[1] - a[1]; r[2] = c[2] - a[2]; const q = r[0] * u[0] + r[1] * u[1] + r[2] * u[2]; r[0] -= u[0] * q; r[1] -= u[1] * q; r[2] -= u[2] * q; norm(r);
      if (has) whirl += (Math.min(20, Math.hypot(u[0] - u0[0], u[1] - u0[1], u[2] - u0[2]) / h) - whirl) * .4; const tx = (u[0] - u0[0]) / h, tz = (u[2] - u0[2]) / h; u0[0] = u[0]; u0[1] = u[1]; u0[2] = u[2];
      b[0] = r[1] * u[2] - r[2] * u[1]; b[1] = r[2] * u[0] - r[0] * u[2]; b[2] = r[0] * u[1] - r[1] * u[0];
      const f0 = floor(n[0], n[2]), high = Math.min(n[1], p[1]) - floor(p[0], p[2]), hn = Math.max(0, n[1] - f0 - .22), flat = Math.hypot(v[0], v[2]), speed = Math.hypot(v[0], v[1], v[2]);
      T.speed = speed; T.tti = (v[1] + Math.sqrt(v[1] * v[1] + 2 * G * hn)) / G; if (high < .42) ground += h; else ground = Math.max(0, ground - h * 2); if (gripT > 0) gripT -= h; phase += h * (4 + flat * .5);
      const face = -b[1], k = 1 - Math.exp(-(T.what === 'fly' ? 12 : 16) * h);      // face: 1 = looks up, -1 = looks at the ground
      T.tilt = T.twist = T.look = 0;
      if (gather) { // hands under the shoulders and a toe on the ground, or knees up and elbows under him
        gatherT += h; T.what = 'gather'; const s = clamp(gatherT * 4, .2, 1); T.trunk = .55 * s; T.armL = T.armR = .8 * s; T.leg = .7 * s;
        if (gather === 'front') { T.bend += (-.05 - T.bend) * k; T.nod += (-.35 - T.nod) * k; for (const i of [0, 1]) { const x = i ? 1 : -1; near(i ? T.uR : T.uL, x * .75, .1, -.12, k); near(i ? T.fR : T.fL, -x * .25, .75, -.35, k); near(i ? T.tR : T.tL, x * .1, -1, -.05, k); near(i ? T.sR : T.sL, x * .02, -1, .12, k); } }
        else { T.bend += (.25 - T.bend) * k; T.nod += (.35 - T.nod) * k; for (const i of [0, 1]) { const x = i ? 1 : -1; near(i ? T.uR : T.uL, x * .45, -.85, .1, k); near(i ? T.fR : T.fL, x * .1, -.9, -.1, k); near(i ? T.tR : T.tL, x * .12, -.8, -.6, k); near(i ? T.sR : T.sL, x * .05, -.75, .55, k); } }
        return T;
      }
      if (ground > .12 && speed < 1.1 || t > 3.2) { // lies still: nothing holds him but a little tone
        T.what = 'rest'; const s = Math.exp(-6 * h); T.trunk *= s; T.armL *= s; T.armR *= s; T.leg *= s; return T;
      }
      if (ground > .1 && flat > 2.2 && !(T.what === 'back' && hn > .02)) { // sliding and rolling: small and round, arms round the head
        T.what = 'roll'; const s = clamp(flat / 6, .35, 1); T.trunk = .7 * s; T.armL = T.armR = .75 * s; T.leg = .6 * s; T.bend += (.75 - T.bend) * k; T.nod += (.55 - T.nod) * k;
        for (const i of [0, 1]) { const x = i ? 1 : -1; near(i ? T.uR : T.uL, x * .35, .1, -1, k); near(i ? T.fR : T.fL, -x * .45, .85, .15, k); near(i ? T.tR : T.tL, x * .15, -.55, -.85, k); near(i ? T.sR : T.sL, 0, -.75, .65, k); }
        return T;
      }
      if (whirl > 2.4 && high > .55 && T.tti > .16 && flat > 3.5) { // turning over in the air: he makes himself small and lets it turn, head in
        T.what = 'tuck'; T.trunk = .7; T.armL = T.armR = .7; T.leg = .4; T.bend += (.6 - T.bend) * k; T.nod += (.6 - T.nod) * k;
        for (const i of [0, 1]) { const x = i ? 1 : -1; near(i ? T.uR : T.uL, x * .4, -.1, -1, k); near(i ? T.fR : T.fL, -x * .3, .75, -.2, k); near(i ? T.tR : T.tL, x * .16, -1, .1 - .3 * i, k); near(i ? T.sR : T.sL, 0, -.9, .4, k); }
        return T;
      }
      if (T.tti > .62 && high > .7) { // a long flight: arms and legs row about
        T.what = 'fly'; T.trunk = .35; T.armL = T.armR = .45; T.leg = .35; T.bend += (.1 - T.bend) * k; T.nod += (.1 - T.nod) * k; const w = Math.sin(phase), w2 = Math.cos(phase);
        near(T.uL, -.8, .25 + .5 * w, -.4 + .5 * w2, k); near(T.fL, -.6, .5 + .3 * w, -.5, k); near(T.uR, .8, .25 - .5 * w, -.4 - .5 * w2, k); near(T.fR, .6, .5 - .3 * w, -.5, k);
        near(T.tL, -.15, -.85, -.35 + .35 * w, k); near(T.sL, -.05, -.85, .45, k); near(T.tR, .15, -.85, -.35 - .35 * w, k); near(T.sR, .05, -.85, .45, k); return T;
      }
      // the ground is coming: where will the shoulders meet it?
      const m = 1 / (Math.hypot(v[0] * .1, 1, v[2] * .1) || 1); L(v[0] * .1 * m, -m, v[2] * .1 * m, d);
      // > 0: he falls on his back. Still upright, it is the way he is going and tipping that tells; lying in the air, what is under him
      const up = clamp(u[1], 0, 1), fx = u[0] * 3 + v[0] * .5 + clamp(tx, -6, 6) * .4, fz = u[2] * 3 + v[2] * .5 + clamp(tz, -6, 6) * .4, back = d[2] * (1 - up) + up * (fx * b[0] + fz * b[2]) / (Math.hypot(fx, fz) + .3);
      if (back < .45) { // forwards or sideways: both hands to it, elbows soft, face away from it
        T.what = 'reach'; T.trunk = .55; T.armL = T.armR = 1; T.leg = .4; T.bend += ((d[2] < -.5 ? -.12 : .15) - T.bend) * k; T.nod += (-.45 - T.nod) * k; T.look = clamp(d[0] * -.6, -.5, .5);
        const cross = d[0], trail = -.32 + .6 * clamp((flat - 2.5) / 5, 0, 1);  // a dive: the legs stay behind;                                                            // to which side
        for (const i of [0, 1]) { const x = i ? 1 : -1, away = cross * x < -.5 ? .5 : 0; near(i ? T.uR : T.uL, d[0] * (1 - away) + x * .28, d[1] * .8 + .12, Math.min(d[2], -.1) * (1 - away * .3) - .1, k); near(i ? T.fR : T.fL, d[0] + x * .02, d[1] + .1, Math.min(d[2], -.1) - .28, k); near(i ? T.tR : T.tL, x * .14, -.9, trail, k); near(i ? T.sR : T.sL, x * .02, -.85, .5, k); }
      } else { // backwards: chin on the chest, back round, arms behind him and a little out, he sits into it
        T.what = 'back'; T.trunk = 1; T.armL = T.armR = 1; T.leg = .7; T.bend += (.6 - T.bend) * k; T.nod += (.75 - T.nod) * k;
        for (const i of [0, 1]) { const x = i ? 1 : -1; near(i ? T.uR : T.uL, d[0] * .5 + x * .5, d[1] * .9, Math.max(d[2], 0) * .9 + .35, k); near(i ? T.fR : T.fL, d[0] * .5 + x * .25, d[1], Math.max(d[2], 0) * .9 + .1, k); near(i ? T.tR : T.tL, x * .16, -.55, -.8, k); near(i ? T.sR : T.sL, x * .02, -.95, -.05, k); }
      }
      // something to hold on to: that arm goes there instead
      if (gripT > 0) { const i = gripSide > 0, s = i ? P.shoulderR : P.shoulderL; L(grip[0] - s[0], grip[1] - s[1], grip[2] - s[2], d); const l = Math.hypot(d[0], d[1], d[2]) || 1; near(i ? T.uR : T.uL, d[0] / l, d[1] / l - .15, d[2] / l, k * 1.5 > 1 ? 1 : k * 1.5); near(i ? T.fR : T.fL, d[0] / l, d[1] / l + .1, d[2] / l, k); T[i ? 'armR' : 'armL'] = 1; }
      return T;
    },
  };
  put(T.uL, -.4, -.9, 0); put(T.uR, .4, -.9, 0); put(T.fL, -.1, -.8, -.5); put(T.fR, .1, -.8, -.5); put(T.tL, -.1, -1, -.1); put(T.tR, .1, -1, -.1); put(T.sL, 0, -1, .1); put(T.sR, 0, -1, .1);
  return B;
}

const X = [0, 0, 0], Yv = [0, 0, 0];
/** rotation of a limb whose far end lies towards d, its bending axis as given by the next link e (or the right side), written into q [x,y,z,w].
 *  sign: +1 elbow, -1 knee (which way the joint folds) */
export function limbQuat(d, e, sign, q, axis = null) {
  Yv[0] = -d[0]; Yv[1] = -d[1]; Yv[2] = -d[2];
  if (axis) { X[0] = axis[0]; X[1] = axis[1]; X[2] = axis[2]; } else {
    X[0] = (d[1] * e[2] - d[2] * e[1]) * sign; X[1] = (d[2] * e[0] - d[0] * e[2]) * sign; X[2] = (d[0] * e[1] - d[1] * e[0]) * sign;
    const l = Math.hypot(X[0], X[1], X[2]); if (l > .12) { X[0] /= l; X[1] /= l; X[2] /= l; } else { X[0] = 1; X[1] = X[2] = 0; }
    if (X[0] < 0 && sign < 0) { X[0] = 1; X[1] = X[2] = 0; }                           // a knee never folds forwards
  }
  const k = X[0] * Yv[0] + X[1] * Yv[1] + X[2] * Yv[2]; X[0] -= Yv[0] * k; X[1] -= Yv[1] * k; X[2] -= Yv[2] * k; const l = Math.hypot(X[0], X[1], X[2]);
  if (l < .05) { X[0] = 0; X[1] = 0; X[2] = 1; const m = Yv[2]; X[0] -= Yv[0] * m; X[1] -= Yv[1] * m; X[2] -= Yv[2] * m; norm(X); } else { X[0] /= l; X[1] /= l; X[2] /= l; }
  const zx = X[1] * Yv[2] - X[2] * Yv[1], zy = X[2] * Yv[0] - X[0] * Yv[2], zz = X[0] * Yv[1] - X[1] * Yv[0], tr = X[0] + Yv[1] + zz; let s;
  if (tr > 0) { s = Math.sqrt(tr + 1) * 2; q[0] = (Yv[2] - zy) / s; q[1] = (zx - X[2]) / s; q[2] = (X[1] - Yv[0]) / s; q[3] = s / 4; }
  else if (X[0] > Yv[1] && X[0] > zz) { s = Math.sqrt(1 + X[0] - Yv[1] - zz) * 2; q[0] = s / 4; q[1] = (Yv[0] + X[1]) / s; q[2] = (zx + X[2]) / s; q[3] = (Yv[2] - zy) / s; }
  else if (Yv[1] > zz) { s = Math.sqrt(1 + Yv[1] - X[0] - zz) * 2; q[0] = (Yv[0] + X[1]) / s; q[1] = s / 4; q[2] = (zy + Yv[2]) / s; q[3] = (zx - X[2]) / s; }
  else { s = Math.sqrt(1 + zz - X[0] - Yv[1]) * 2; q[0] = (zx + X[2]) / s; q[1] = (zy + Yv[2]) / s; q[2] = s / 4; q[3] = (X[1] - Yv[0]) / s; }
  return q;
}
/** how far the joint between two links is folded, rad */
export const fold = (d, e) => Math.acos(clamp(d[0] * e[0] + d[1] * e[1] + d[2] * e[2], -1, 1));
