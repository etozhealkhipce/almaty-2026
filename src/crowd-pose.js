// How the people close by move: recorded motion on 28 bones, blended, turned to where he looks, his soles held to the ground. Pure maths, no three: runs in node too.
//  const clips = readClips(buffer);  const w = createWalker(clips);  w.pose(p, look, dt, t, out, at)
// p = somebody of the simulation in people.js (x, z, a, ph, S, vs, tn, hl, style, chat …), look = his entry of crowd-cast.js.
// out gets 28 x 8 numbers from `at` on: a turn (quaternion) and a shift for every bone, to be put on the mesh as it stands at rest. Model space: x right, y up, -z ahead.
// The soles: a foot that carries weight is nailed to its place in the world, the leg is bent to reach it. The step length is that of the simulation, so there is little to correct.
export const NB = 28;
const B = {}; ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LClavicle', 'LUpperArm', 'LForearm', 'LHand', 'LFinger0', 'LFinger2', 'LFinger21', 'LThigh', 'LCalf', 'LFoot', 'LToe0', 'RClavicle', 'RUpperArm', 'RForearm', 'RHand', 'RFinger0', 'RFinger2', 'RFinger21', 'RThigh', 'RCalf', 'RFoot', 'RToe0'].forEach((n, i) => B[n] = i);
const STEP = .34, LEG = [[B.LThigh, B.LCalf, B.LFoot, B.LToe0], [B.RThigh, B.RCalf, B.RFoot, B.RToe0]], ARM = [B.RClavicle, B.RUpperArm, B.RForearm, B.RHand, B.RFinger0, B.RFinger2, B.RFinger21];
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (x, a, b) => x < a ? a : x > b ? b : x;

export function readClips(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), data = new Int16Array(buf, 4 + n), W = 3 + NB * 4, by = {}; let at = 0;
  for (const c of head.clips) { by[c.name] = { ...c, at, dur: c.fps ? c.n / c.fps : 0 }; at += c.n * W; }
  const sex = {};
  for (const s of ['f', 'm']) { const P = new Float64Array(NB * 3), Q = new Float64Array(NB * 4), O = new Float64Array(NB * 3), v = [0, 0, 0]; head.rest[s].forEach((r, i) => { P.set(r.slice(0, 3), i * 3); Q.set(r.slice(3), i * 4); });
    for (let i = 1; i < NB; i++) { const u = head.up[i]; for (let c = 0; c < 3; c++) v[c] = P[i * 3 + c] - P[u * 3 + c]; turn(O, i * 3, -Q[u * 4], -Q[u * 4 + 1], -Q[u * 4 + 2], Q[u * 4 + 3], v[0], v[1], v[2]); }
    sex[s] = { P, Q, O, thigh: Math.hypot(O[B.LCalf * 3], O[B.LCalf * 3 + 1], O[B.LCalf * 3 + 2]), shin: Math.hypot(O[B.LFoot * 3], O[B.LFoot * 3 + 1], O[B.LFoot * 3 + 2]), upper: Math.hypot(O[B.RForearm * 3], O[B.RForearm * 3 + 1], O[B.RForearm * 3 + 2]), fore: Math.hypot(O[B.RHand * 3], O[B.RHand * 3 + 1], O[B.RHand * 3 + 2]) }; }
  return { by, data, up: head.up, sex, W };
}
/** out[o…] = v turned by the quaternion */
function turn(out, o, x, y, z, w, vx, vy, vz) { const tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx); out[o] = vx + w * tx + y * tz - z * ty; out[o + 1] = vy + w * ty + z * tx - x * tz; out[o + 2] = vz + w * tz + x * ty - y * tx; }
function mul(out, o, ax, ay, az, aw, bx, by, bz, bw) { out[o] = aw * bx + ax * bw + ay * bz - az * by; out[o + 1] = aw * by - ax * bz + ay * bw + az * bx; out[o + 2] = aw * bz + ax * by - ay * bx + az * bw; out[o + 3] = aw * bw - ax * bx - ay * by - az * bz; }

export function createWalker(clips) {
  const { by, data, up, sex, W } = clips, L = new Float64Array(NB * 4), P0 = new Float64Array(3), P = new Float64Array(NB * 3), Q = new Float64Array(NB * 4), T = new Float64Array(4), D = new Float64Array(4), V = new Float64Array(3), A = new Float64Array(3), K = new Float64Array(3), mask = new Float64Array(NB);
  /** adds the frame at place f (fractions of a frame, wrapped) of a clip with weight w; only = one weight per bone instead */
  function add(c, f, w, only) {
    f = (f % c.n + c.n) % c.n; const i = f | 0, u = f - i, a = c.at + i * W, b = c.at + (i + 1) % c.n * W;
    if (!only) for (let k = 0; k < 3; k++) P0[k] += (data[a + k] * (1 - u) + data[b + k] * u) / 16000 * w;
    for (let j = 0, q = 0; j < NB; j++, q += 4) { let m = w; if (only) { m = only[j]; if (!m) continue; }
      const p = a + 3 + q, r = b + 3 + q, s = (data[p] * data[r] + data[p + 1] * data[r + 1] + data[p + 2] * data[r + 2] + data[p + 3] * data[r + 3] < 0 ? -u : u) / 32767, t = (1 - u) / 32767;
      let x = data[p] * t + data[r] * s, y = data[p + 1] * t + data[r + 1] * s, z = data[p + 2] * t + data[r + 2] * s, v = data[p + 3] * t + data[r + 3] * s;
      if (only) { L[q] *= 1 - m; L[q + 1] *= 1 - m; L[q + 2] *= 1 - m; L[q + 3] *= 1 - m; }
      if (L[q] * x + L[q + 1] * y + L[q + 2] * z + L[q + 3] * v < 0) m = -m; L[q] += x * m; L[q + 1] += y * m; L[q + 2] += z * m; L[q + 3] += v * m; }
  }
  const norm = () => { for (let q = 0; q < NB * 4; q += 4) { const l = 1 / Math.sqrt(L[q] * L[q] + L[q + 1] * L[q + 1] + L[q + 2] * L[q + 2] + L[q + 3] * L[q + 3]); L[q] *= l; L[q + 1] *= l; L[q + 2] *= l; L[q + 3] *= l; } };
  const chain = (S, i) => { const u = up[i], q = i * 4, r = u * 4, p = i * 3; mul(Q, q, Q[r], Q[r + 1], Q[r + 2], Q[r + 3], L[q], L[q + 1], L[q + 2], L[q + 3]); turn(P, p, Q[r], Q[r + 1], Q[r + 2], Q[r + 3], S.O[p], S.O[p + 1], S.O[p + 2]); P[p] += P[u * 3]; P[p + 1] += P[u * 3 + 1]; P[p + 2] += P[u * 3 + 2]; };
  /** a turn about a world axis put before the world turn of a bone */
  const pre = (i, x, y, z, w) => { const q = i * 4; mul(Q, q, x, y, z, w, Q[q], Q[q + 1], Q[q + 2], Q[q + 3]); };
  /** the shortest turn that brings direction a to b, into D */
  const arc = (ax, ay, az, bx, by_, bz) => { const la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by_ * by_ + bz * bz), w = la * lb + ax * bx + ay * by_ + az * bz, x = ay * bz - az * by_, y = az * bx - ax * bz, z = ax * by_ - ay * bx, l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); D[0] = x * l; D[1] = y * l; D[2] = z * l; D[3] = w * l; };
  /** two bones i, j and the end e: the end goes to (x,y,z), the joint stays on its side; (hx,hy,hz) = where the joint points when the limb is straight */
  function reach(i, j, e, l1, l2, x, y, z, hx, hy, hz) {
    const a = i * 3, b = j * 3, c = e * 3; let dx = x - P[a], dy = y - P[a + 1], dz = z - P[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz); const m = Math.min(d, (l1 + l2) * .9995); dx /= d; dy /= d; dz /= d; d = m;
    let kx = P[b] - P[a], ky = P[b + 1] - P[a + 1], kz = P[b + 2] - P[a + 2]; const ox = P[c] - P[a], oy = P[c + 1] - P[a + 1], oz = P[c + 2] - P[a + 2], ol = Math.sqrt(ox * ox + oy * oy + oz * oz), s = (kx * ox + ky * oy + kz * oz) / ol / ol;
    // the side of the joint, kept from the recording, with a little of the fixed one so that a straight limb does not flip
    let px = kx - ox * s + hx * .02, py = ky - oy * s + hy * .02, pz = kz - oz * s + hz * .02; const t = px * dx + py * dy + pz * dz; px -= t * dx; py -= t * dy; pz -= t * dz; const pl = Math.sqrt(px * px + py * py + pz * pz) || 1;
    const al = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - al * al)) / pl; K[0] = P[a] + dx * al + px * h; K[1] = P[a + 1] + dy * al + py * h; K[2] = P[a + 2] + dz * al + pz * h;
    arc(kx, ky, kz, K[0] - P[a], K[1] - P[a + 1], K[2] - P[a + 2]); pre(i, D[0], D[1], D[2], D[3]);
    const ex = P[a] + dx * d, ey = P[a + 1] + dy * d, ez = P[a + 2] + dz * d; arc(P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2], ex - K[0], ey - K[1], ez - K[2]); pre(j, D[0], D[1], D[2], D[3]);
    P[b] = K[0]; P[b + 1] = K[1]; P[b + 2] = K[2]; P[c] = ex; P[c + 1] = ey; P[c + 2] = ez;
  }
  /** what he does when he stands: the name of the recording */
  const deed = (p, c, t) => { if (p.chat) return ((t / 7 + (p.id ?? 0) * .37 | 0) + (p.mate ? 1 : 0)) % 2 ? 'talk' : 'listen'; if (p.style === 1) return (p.id ?? 0) % 3 ? 'text' : 'call'; return c.look ? 'look' : 'idle'; };
  const legs = new Float64Array(8);
  /** grip = [right, up, ahead] in metres from his feet when he holds something up; gy(x,z) = height of the ground, or null */
  function pose(p, k, dt, t, out, at, grip = null, gy = null) {
    const s = k.sex, S = sex[s], h = p.ht || 1, scale = k.scale = 1.74 * h / k.h, c = p.cr && p.cr.id === p.id && p.cr.s === s ? p.cr : p.cr = { id: p.id, s, t: p.i * 3.7 % 11, was: null, now: null, mix: 1, look: false, o: [0, 0, 0, 0], L: [0, 0, 0, 0], y: [0, 0], oy: [0, 0], on: [0, 0], ref: [0, 0], go: [0, 0], phone: 0 };
    // ---- standing: one of the recordings, with a soft change to the next
    c.t += dt; let now = deed(p, c, t); const C0 = by[s + ':' + (c.now || now)]; if ((now === 'idle' || now === 'look') && c.t > C0.dur && c.now === now) { c.look = !c.look && (p.id * 7 + (t | 0)) % 3 === 0; c.t %= C0.dur; now = c.look ? 'look' : 'idle'; }
    if (now !== c.now) { c.was = c.now; c.wt = c.t; c.now = now; c.mix = c.was ? 0 : 1; if (c.was) c.t = 0; } c.mix = Math.min(1, c.mix + dt * 2.4); c.wt += dt;
    // ---- walking: three speeds of one manner, blended by the speed; running when he hurries out of the way
    const sp = Math.max(0, p.vs || 0) / scale, step = p.S || 0, w = ss(.2, .55, step), set = p.style === 2 || p.style === 3 || (p.id ?? 0) % 5 < 2 ? 1 : 0, g = s + ':walk' + set, G0 = by[g + 0], G1 = by[g + 1], G2 = by[g + 2], R = by[s + ':run'];
    L.fill(0); P0.fill(0); let stride = 1.4, offL = .62, offR = .12, run = 0;
    if (w > .001) { let a = 0, b = 0, d = 0; if (sp < G1.v) { b = clamp((sp - G0.v) / (G1.v - G0.v), 0, 1); a = 1 - b; } else { d = clamp((sp - G1.v) / (G2.v - G1.v), 0, 1); b = 1 - d; } run = ss(2, 2.5, sp); const q = 1 - run, f = p.ph * 32;
      if (a) add(G0, f, a * q * w); if (b) add(G1, f, b * q * w); if (d) add(G2, f, d * q * w); if (run) add(R, f, run * w); const mix = n => (G0[n] * a + G1[n] * b + G2[n] * d) * q + R[n] * run; stride = mix('stride'); offL = (G0.off[0] * a + G1.off[0] * b + G2.off[0] * d) * q + R.off[0] * run; const r1 = x => x > .5 ? x - 1 : x; offR = (r1(G0.off[1]) * a + r1(G1.off[1]) * b + r1(G2.off[1]) * d) * q + r1(R.off[1]) * run; }
    if (w < .999) { const m = c.mix * c.mix * (3 - 2 * c.mix), N = by[s + ':' + c.now]; add(N, c.t * N.fps, (1 - w) * m); if (m < 1) { const O = by[s + ':' + c.was]; add(O, c.wt * O.fps, (1 - w) * (1 - m)); } }
    norm();
    // ---- a phone or an umbrella in the right hand while the legs walk on
    const holds = grip ? 1 : (p.style === 1 && !p.chat) ? 1 : 0; c.hold = (c.hold ?? holds) + (holds - (c.hold ?? holds)) * (1 - Math.exp(-dt * 6)); c.phone = !grip && holds && c.hold > .6 ? 1 : 0;
    if (c.hold > .01) { const n = by[s + ':' + (grip || (p.id ?? 0) % 3 ? 'text' : 'call')], m = grip ? c.hold : c.hold * w; mask.fill(0); for (const b of ARM) mask[b] = m; if (!grip) { mask[B.Neck] = m * .8; mask[B.Head] = m * .8; } add(n, (grip ? 2 : c.t) * n.fps, 0, mask); norm(); }
    // ---- bones in place
    Q[0] = L[0]; Q[1] = L[1]; Q[2] = L[2]; Q[3] = L[3]; P[0] = P0[0]; P[1] = P0[1]; P[2] = P0[2];
    for (let i = 1; i < NB; i++) { chain(S, i);
      if (i === B.Spine1 || i === B.Spine2) { const l = -(.5 * (k.old ? .13 : 0) + .02 * (p.post || 0)); pre(i, Math.sin(l / 2), 0, 0, Math.cos(l / 2)); } // bent with age
      else if (i === B.Neck || i === B.Head) { const y = (p.hl || 0) * (i === B.Neck ? .45 : .5), e = k.old ? .05 : 0; pre(i, 0, Math.sin(y / 2), 0, Math.cos(y / 2)); if (e) pre(i, Math.sin(e / 2), 0, 0, Math.cos(e / 2)); } }
    // ---- the soles. Where the recording has them, with the length of his own step
    const long = w > .02 ? clamp(step * h / scale / (stride * w), .1, 1.5) : 1, ca = Math.cos(p.a), sa = Math.sin(p.a), y0 = gy ? gy(p.x, p.z) : 0; let drop = 0;
    for (let f = 0; f < 2; f++) { const [th, , fo, to] = LEG[f], q = (p.ph + f * .5) % 1, off = f ? offR + .5 : offL, still = w < .15, plant = c.go[f] <= 0 && (still || q < off), ref = q < .07 && !still ? 1 : 2, sl = 1 + (long - 1) * w;
      let ax = P[fo * 3], ay = P[fo * 3 + 1], az = P[fo * 3 + 2] * sl; const sh = az - P[fo * 3 + 2], rx = ref === 1 ? ax : P[to * 3], rz = ref === 1 ? az : P[to * 3 + 2] + sh;
      const wx = p.x + (rx * ca + rz * sa) * scale, wz = p.z + (-rx * sa + rz * ca) * scale, i = f * 2, far = Math.abs(wx - c.L[i]) + Math.abs(wz - c.L[i + 1]) > 1.2;
      if (plant && c.on[f] && !far) { if (c.ref[f] !== ref) { c.L[i] = wx + c.o[i]; c.L[i + 1] = wz + c.o[i + 1]; c.ref[f] = ref; }
        let ox = c.L[i] - wx, oz = c.L[i + 1] - wz; const m = Math.sqrt(ox * ox + oz * oz), max = .32; if (m > max) { ox *= max / m; oz *= max / m; c.L[i] = wx + ox; c.L[i + 1] = wz + oz; } c.o[i] = ox; c.o[i + 1] = oz;
        let o = wrap(c.y[f] - p.a); if (Math.abs(o) > .7) { o = Math.sign(o) * .7; c.y[f] = p.a + o; } c.oy[f] = o; }
      else { if (far && plant) c.o[i] = c.o[i + 1] = c.oy[f] = 0; const e = Math.exp(-dt * (still ? 16 : 11)); if (!plant) { c.o[i] *= e; c.o[i + 1] *= e; c.oy[f] *= e; } c.on[f] = plant ? 1 : 0; c.ref[f] = ref; c.L[i] = wx + c.o[i]; c.L[i + 1] = wz + c.o[i + 1]; c.y[f] = p.a + c.oy[f]; }
      // back to his own space: the sole turns about the point it stands on
      const o = c.oy[f], co = Math.cos(o), si = Math.sin(o), dx = (c.o[i] * ca - c.o[i + 1] * sa) / scale, dz = (c.o[i] * sa + c.o[i + 1] * ca) / scale, bx = ax - rx, bz = az - rz; ax = rx + dx + bx * co + bz * si; az = rz + dz - bx * si + bz * co;
      // standing, but the ground has moved on under him or he has turned: one small step sets the foot right, one foot after the other
      if (c.go[f] > 0) { c.go[f] -= dt; ay += .055 * Math.sin(Math.PI * clamp(c.go[f] / STEP, 0, 1)); } else if (c.go[1 - f] <= 0 && c.on[f] && (c.o[i] * c.o[i] + c.o[i + 1] * c.o[i + 1] > (still ? .0081 : .09) || Math.abs(c.oy[f]) > (still ? .42 : .68))) c.go[f] = STEP;
      if (gy) ay += clamp(gy(wx + c.o[i], wz + c.o[i + 1]) - y0, -.16, .16) / scale;
      legs[f * 4] = ax; legs[f * 4 + 1] = ay; legs[f * 4 + 2] = az; legs[f * 4 + 3] = o;
      const hd = Math.sqrt((ax - P[th * 3]) ** 2 + (az - P[th * 3 + 2]) ** 2), len = (S.thigh + S.shin) * .9985; drop = Math.max(drop, P[th * 3 + 1] - ay - Math.sqrt(Math.max(.01, len * len - hd * hd))); }
    drop = Math.min(drop, .16); if (drop > 0) for (let i = 1; i < NB * 3; i += 3) P[i] -= drop;
    for (let f = 0; f < 2; f++) { const [th, ca_, fo, to] = LEG[f], o = legs[f * 4 + 3], q = fo * 4; reach(th, ca_, fo, S.thigh, S.shin, legs[f * 4], legs[f * 4 + 1], legs[f * 4 + 2], -Math.sin(o * .5), 0, -Math.cos(o * .5)); if (o) pre(fo, 0, Math.sin(o / 2), 0, Math.cos(o / 2)); chain(S, to); }
    // ---- the hand goes to the handle
    if (grip && c.hold > .5) { reach(B.RUpperArm, B.RForearm, B.RHand, S.upper, S.fore, grip[0] / scale, grip[1] / scale - .03, -grip[2] / scale + .07, .5, -.8, .3); for (const i of [B.RFinger0, B.RFinger2, B.RFinger21]) chain(S, i); }
    // ---- as changes of the mesh at rest
    for (let i = 0; i < NB; i++) { const q = i * 4, b = i * 3, o = at + i * 8; mul(T, 0, Q[q], Q[q + 1], Q[q + 2], Q[q + 3], -S.Q[q], -S.Q[q + 1], -S.Q[q + 2], S.Q[q + 3]); turn(V, 0, T[0], T[1], T[2], T[3], S.P[b], S.P[b + 1], S.P[b + 2]); out[o] = T[0]; out[o + 1] = T[1]; out[o + 2] = T[2]; out[o + 3] = T[3]; out[o + 4] = P[b] - V[0]; out[o + 5] = P[b + 1] - V[1]; out[o + 6] = P[b + 2] - V[2]; out[o + 7] = 0; }
    return c;
  }
  return { pose, P, B };
}
