// ?drive=arcade: the motorcycle layer before src/bike.js. Kept only to compare with src/drive-arcade.js.
// The machine under him on the ground: a motorcycle of Jolt Physics (jrouwe/JoltPhysics.js 1.1.2, MIT, src/jolt/vendor) with an arcade layer on top.
// Jolt does what a model on paper does badly: weight on two sprung wheels, tyres that let go little by little, a lean that has to be ridden into.
// The layer does what a real motorcycle does not: more grip, slides that hold, brakes without a somersault. How hard it pulls and brakes is told by drive.js.
//
// There is no city in this world. Each wheel has a plate of its own that is put exactly where the ground is under it (src/jolt/wheels.js), anew in every step:
// nothing to stream, nothing to fall through, no seams, no edges to get stuck on. Walls, cars and posts are the business of drive.js, bodies that fly the one of
// src/physics.js. He himself never leaves the origin of this world, only the ground moves: no rounding errors twelve kilometres from the centre.
//   const rig = await createRig();  rig.kind(name)
//   rig.start(s, sup, drop)      he comes onto the wheels: s {a, v, vl, lean, yr}, drop = m/s downwards
//   rig.step(h, s, sup, c)       changes s.a, s.v, s.vl (speed of the rear tyre along and to the left); after it rig.lean, rig.pitch, rig.vy, rig.contacts, rig.gap (metres over the plates), rig.axle (heights)
import { WHEEL } from './wheels.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), G = 9.81;
/** m: machine and rider, kg; travel and frequency (Hz) of fork and back; z: damping; mu: grip of the tyre across; lean: spring and damping of his balance;
 *  bars: how far they turn; slip: [how far the tail goes out by itself, how much more with the bars], rad; turn: how eagerly the nose follows; low: height of the weight */
export const BIKES = {
  bike: { m: 14 + 72, travel: [.03, .03], freq: [4.2, 4.4], z: .6, mu: 1.75, lean: [34, 5.1], bars: 38, slip: [.3, .3], turn: 2.1 },
};
/** how fast he goes from one side to the other, rad/s, and how fast that begins, rad/s². Without it the balance of the machine throws him over in two frames when the front wheel comes down
 *  after a change of direction, and the bicycle jumps off the road */
const ROLL = 3.1, ROLLUP = 60;
const FIXED = 0, BIKE = 1, HY = .28, COM = HY * .75, PLATE = .3;

export async function createRig({ init } = {}) {
  const J = await (init || (await import('./vendor/jolt-physics.wasm-compat.js')).default)();
  const set = new J.JoltSettings(), pair = new J.ObjectLayerPairFilterTable(2); pair.EnableCollision(FIXED, BIKE); const L0 = new J.BroadPhaseLayer(0), L1 = new J.BroadPhaseLayer(1), bp = new J.BroadPhaseLayerInterfaceTable(2, 2); bp.MapObjectToBroadPhaseLayer(FIXED, L0); bp.MapObjectToBroadPhaseLayer(BIKE, L1);
  set.mMaxBodies = 32; set.mMaxBodyPairs = 64; set.mMaxContactConstraints = 64; set.mObjectLayerPairFilter = pair; set.mBroadPhaseLayerInterface = bp; set.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(bp, 2, pair, 2);
  const jolt = new J.JoltInterface(set); J.destroy(set); const sys = jolt.GetPhysicsSystem(), bi = sys.GetBodyInterface(), v3 = new J.Vec3(), rv = new J.RVec3(), qt = new J.Quat(0, 0, 0, 1); v3.Set(0, -G, 0); sys.SetGravity(v3);
  const turn = (q, x, y, z, o) => { const a = 2 * (q.y * z - q.z * y), b = 2 * (q.z * x - q.x * z), c = 2 * (q.x * y - q.y * x); o.x = x + q.w * a + q.y * c - q.z * b; o.y = y + q.w * b + q.z * a - q.x * c; o.z = z + q.w * c + q.x * b - q.y * a; return o; };
  const plates = [0, 1].map(() => { v3.Set(2.5, PLATE, .45); const s = new J.BodyCreationSettings(new J.BoxShape(v3, .01), rv, qt, J.EMotionType_Static, FIXED); s.mFriction = 1; const b = bi.CreateBody(s); J.destroy(s); bi.AddBody(b.GetID(), J.EActivation_DontActivate); return b; });

  // ---------- one machine of each kind, made when it is first ridden ----------
  const made = new Map();
  function make(kind, wb) {
    const B = BIKES[kind] || BIKES.bike, W = WHEEL[kind] || WHEEL.bike, R = W.R + W.k; v3.Set(.13, HY, .42); const inner = new J.BoxShape(v3, .02); v3.Set(0, -COM, 0); const shape = new J.OffsetCenterOfMassShape(inner, v3); rv.Set(0, 50, 0); qt.Set(0, 0, 0, 1);
    const bs = new J.BodyCreationSettings(shape, rv, qt, J.EMotionType_Dynamic, BIKE), k = B.m / 123, I = J.Mat44.prototype.sIdentity(); [22, 12, 14].forEach((d, i) => { const c = new J.Vec4(i === 0 ? d * k : 0, i === 1 ? d * k : 0, i === 2 ? d * k : 0, 0); I.SetColumn4(i, c); J.destroy(c); });
    bs.mOverrideMassProperties = J.EOverrideMassProperties_MassAndInertiaProvided; bs.mMassPropertiesOverride.mMass = B.m; bs.mMassPropertiesOverride.mInertia = I; bs.mFriction = 0; bs.mLinearDamping = 0; bs.mAngularDamping = .05; bs.mAllowSleeping = false; const body = bi.CreateBody(bs); J.destroy(bs);
    const vs = new J.VehicleConstraintSettings(); vs.mMaxPitchRollAngle = Math.PI; vs.mForward = new J.Vec3(0, 0, -1); vs.mUp = new J.Vec3(0, 1, 0); vs.mWheels.clear(); let back = null; const tn = Math.tan(.42);
    for (let i = 0; i < 2; i++) { const w = new J.WheelSettingsWV(), t = B.travel[i], c = i ? 0 : tn, len = .26; w.mPosition = new J.Vec3(0, .05 - HY, (i ? 1 : -1) * wb / 2 + (i ? 0 : c * len)); w.mSuspensionDirection = new J.Vec3(0, -1, -c).Normalized(); w.mSteeringAxis = new J.Vec3(0, 1, c).Normalized(); w.mWheelForward = new J.Vec3(0, 0, -1); w.mWheelUp = new J.Vec3(0, 1, 0);
      const l = len * Math.hypot(1, c); w.mMaxSteerAngle = i ? 0 : B.bars * Math.PI / 180; w.mRadius = R; w.mWidth = .09; w.mSuspensionMinLength = l - t * .6; w.mSuspensionMaxLength = l + t * .4; w.mSuspensionSpring.mFrequency = B.freq[i]; w.mSuspensionSpring.mDamping = B.z; w.mInertia = .04; w.mAngularDamping = 0; w.mMaxBrakeTorque = 0; w.mMaxHandBrakeTorque = 0;
      const lo = w.mLongitudinalFriction, la = w.mLateralFriction; lo.Clear(); lo.AddPoint(0, 0); lo.AddPoint(.06, 1.7); lo.AddPoint(1, 1.2); la.Clear(); la.AddPoint(0, 0); la.AddPoint(3, B.mu); la.AddPoint(14, B.mu * .9); la.AddPoint(45, B.mu * .62); vs.mWheels.push_back(w); if (i) back = w; }
    const cs = new J.MotorcycleControllerSettings(); cs.mMaxLeanAngle = 54 * Math.PI / 180; cs.mLeanSpringConstant = B.lean[0] * B.m; cs.mLeanSpringDamping = B.lean[1] * B.m; cs.mLeanSmoothingFactor = .83; /* per step: .7 at 60 steps a second, as on the page he chose */ cs.mTransmission.mMode = J.ETransmissionMode_Manual; cs.mDifferentials.clear(); { const d = new J.VehicleDifferentialSettings(); d.mLeftWheel = -1; d.mRightWheel = 1; cs.mDifferentials.push_back(d); J.destroy(d); } vs.mController = cs;
    const con = new J.VehicleConstraint(body, vs); con.AddRef(); /* taken out when he changes the machine, and Jolt frees what nobody holds */ const tester = new J.VehicleCollisionTesterCastCylinder(BIKE, .5); con.SetVehicleCollisionTester(tester); const listener = new J.VehicleConstraintStepListener(con), wv = J.castObject(con.GetController(), J.WheeledVehicleController); wv.GetTransmission().Set(0, 1);   // the clutch is out for good: what pulls is the force that drive.js asks for
    return { kind, B, R, wb, body, con, listener, wv, back, id: body.GetID(), w: [con.GetWheel(1), con.GetWheel(0)], loose: false, tn, rest: .55 };
  }
  let M = null; const q = { x: 0, y: 0, z: 0, w: 1 }, vel = { x: 0, y: 0, z: 0 }, om = { x: 0, y: 0, z: 0 }, f = { x: 0, y: 0, z: 0 }, r = { x: 0, y: 0, z: 0 }, u = { x: 0, y: 0, z: 0 }, p = { x: 0, y: 0, z: 0 }, ax = { x: 0, y: 0, z: 0 };
  let Y = 0, A = 0, y = 0, rollV = 0; const axes = () => { turn(q, 0, 0, -1, f); turn(q, 1, 0, 0, r); turn(q, 0, 1, 0, u); }, head = () => Math.atan2(-f.x, -f.z);
  /** height of the body over the axle of the rear wheel along its own upright, now */
  const stem = i => HY - .05 + (i ? M.w[1].GetSuspensionLength() * Math.cos(.42) : M.w[0].GetSuspensionLength());
  /** the rear tyre's patch, seen from the middle of the mass, turned as he is */
  const patch = () => turn(q, 0, COM - stem(0) - M.R, M.wb / 2, p);
  function plate(i, s, base) {
    const b = plates[i], z = (i ? -1 : 1) * M.wb / 2; turn(q, 0, -stem(i), z, ax); const F = f, l = Math.hypot(F.x, F.z) || 1, fx = F.x / l, fz = F.z / l, k = fx * s.nx + fz * s.nz;
    // axes of the plate: its up is the slope, its long side goes along with him
    let bx = -(fx - s.nx * k), by = s.ny * k, bz = -(fz - s.nz * k); const m = 1 / Math.hypot(bx, by, bz); bx *= m; by *= m; bz *= m; const rx = s.ny * bz - s.nz * by, ry = s.nz * bx - s.nx * bz, rz = s.nx * by - s.ny * bx, t = rx + s.ny + bz; let X, Yq, Z, w;
    if (t > -.9) { const h = Math.sqrt(t + 1) * 2; X = (s.nz - by) / h; Yq = (bx - rz) / h; Z = (ry - s.nx) / h; w = h / 4; } else if (rx > s.ny && rx > bz) { const h = Math.sqrt(1 + rx - s.ny - bz) * 2; X = h / 4; Yq = (s.nx + ry) / h; Z = (bx + rz) / h; w = (s.nz - by) / h; } else if (s.ny > bz) { const h = Math.sqrt(1 + s.ny - rx - bz) * 2; X = (s.nx + ry) / h; Yq = h / 4; Z = (by + s.nz) / h; w = (bx - rz) / h; } else { const h = Math.sqrt(1 + bz - rx - s.ny) * 2; X = (bx + rz) / h; Yq = (by + s.nz) / h; Z = h / 4; w = (ry - s.nx) / h; }
    const d = M.R + PLATE; rv.Set(ax.x - s.nx * d, s.y - base - s.ny * d, ax.z - s.nz * d); qt.Set(X, Yq, Z, w); bi.SetPositionAndRotation(b.GetID(), rv, qt, J.EActivation_DontActivate);
  }
  const push = (x, yy, z) => { v3.Set(x, yy, z); bi.AddForce(M.id, v3, J.EActivation_Activate); }, twist = (x, yy, z) => { v3.Set(x, yy, z); bi.AddTorque(M.id, v3, J.EActivation_Activate); };
  const LEVEL = { y: 0, nx: 0, ny: 1, nz: 0, F: 0, E: 0 };
  function read() { const b = M.body, P = b.GetPosition(); y = P.GetY(); const Q = b.GetRotation(); q.x = Q.GetX(); q.y = Q.GetY(); q.z = Q.GetZ(); q.w = Q.GetW(); const V = b.GetLinearVelocity(); vel.x = V.GetX(); vel.y = V.GetY(); vel.z = V.GetZ(); const O = b.GetAngularVelocity(); om.x = O.GetX(); om.y = O.GetY(); om.z = O.GetZ(); axes(); }
  const rig = {
    J, lean: 0, leanV: 0, pitch: 0, vy: 0, yr: 0, contacts: 0, gap: [0, 0], axle: [0, 0], sus: [0, 0], on: false, get kindName() { return M?.kind; }, weight: 0,
    kind(kind, wb) {
      if (M?.kind === kind) return; if (M) { sys.RemoveConstraint(M.con); sys.RemoveStepListener(M.listener); bi.RemoveBody(M.id); } rig.on = false; M = made.get(kind); const first = !M; if (first) made.set(kind, M = make(kind, wb));
      bi.AddBody(M.id, J.EActivation_Activate); sys.AddConstraint(M.con); sys.AddStepListener(M.listener);
      if (first) { const s = { a: 0, v: 0, vl: 0, lean: 0, yr: 0 }; rig.start(s, [LEVEL, LEVEL], 0); for (let i = 0; i < 150; i++) { rig.step(1 / 120, s, [LEVEL, LEVEL], IDLE); s.v = s.vl = s.a = 0; } M.rest = Y; M.len = M.w.map(w => w.GetSuspensionLength()); rig.on = false; }
    },
    /** he was put somewhere: what Jolt still knows of the last lean and the last wheels has to go, and it has no word for that */
    calm() { if (!M) return; const s = { a: 0, v: 0, vl: 0, lean: 0, yr: 0 }; rig.start(s, [LEVEL, LEVEL], 0); for (let i = 0; i < 24; i++) { rig.step(1 / 120, s, [LEVEL, LEVEL], IDLE); s.v = s.vl = 0; } rig.on = false; },
    start(s, sup, drop = 0) {
      const th = Math.atan2(sup[1].y - sup[0].y, M.wb) || 0, a = s.a / 2, c = Math.cos(a), d = Math.sin(a), cp = Math.cos(th / 2), sp = Math.sin(th / 2), l = clamp(s.lean || 0, -.9, .9) / 2, cl = Math.cos(l), sl = Math.sin(l); // yaw, pitch, lean
      q.x = c * sp * cl + d * cp * sl; q.y = d * cp * cl - c * sp * sl; q.z = c * cp * sl - d * sp * cl; q.w = c * cp * cl + d * sp * sl; axes(); A = head(); om.x = 0; om.y = s.yr || 0; om.z = 0;
      Y = sup[0].y + (sup[1].y - sup[0].y) / 2 + M.rest * Math.cos(2 * l) + (drop > .3 ? .02 : 0); vel.x = f.x * s.v; vel.z = f.z * s.v; vel.y = f.y * s.v - drop; fresh = true; rollV = 0; rig.on = true; rig.lean = s.lean || 0; rig.pitch = th; rig.contacts = 3; rig.gap[0] = rig.gap[1] = 0;
    },
    /** c: {acc: pull along his nose, m/s²; steer: -1…1; hand: the slide is on; mu: grip of the ground; lat: side grip m/s²; wmax: fastest turn rad/s} */
    step(h, s, sup, c) {
      const base = sup[0].y, d = wrap(s.a - A); if (Math.abs(d) > 1e-9) { const sn = Math.sin(d / 2), cs = Math.cos(d / 2), { x, y: yy, z, w } = q; q.x = cs * x + sn * z; q.y = cs * yy + sn * w; q.z = cs * z - sn * x; q.w = cs * w - sn * yy; const ox = om.x, k = Math.cos(d), t = Math.sin(d); om.x = ox * k + om.z * t; om.z = om.z * k - ox * t; axes(); A = head(); fresh = true; } /* turned from outside (a wall, the end of the map): once, not again in every step */
      if (c.yr !== undefined && Math.abs(c.yr - om.y) > 1e-6) { om.y = c.yr; fresh = true; } // a blow has slowed his turning
      // the speed that counts is the one of the rear tyre on the road: from there to the middle of the mass
      const sa = Math.sin(s.a), ca = Math.cos(s.a), gx = -sa * s.v - ca * s.vl, gz = -ca * s.v + sa * s.vl; patch(); vel.x = gx - (om.y * p.z - om.z * p.y); vel.z = gz - (om.x * p.y - om.y * p.x);
      rv.Set(0, Y - base, 0); qt.Set(q.x, q.y, q.z, q.w); bi.SetPositionAndRotation(M.id, rv, qt, J.EActivation_Activate); v3.Set(vel.x, vel.y, vel.z); if (fresh) { bi.SetLinearVelocity(M.id, v3); v3.Set(om.x, om.y, om.z); bi.SetAngularVelocity(M.id, v3); fresh = false; } else bi.SetLinearVelocity(M.id, v3);
      plate(0, sup[0], base); plate(1, sup[1], base); const fr = c.mu * c.mu; if (Math.abs(fr - rig.fr) > .01 || rig.fr === undefined) { rig.fr = fr; for (const b of plates) b.SetFriction(fr); }
      const on = (M.w[0].HasContact() ? 1 : 0) + (M.w[1].HasContact() ? 2 : 0) || (rig.contacts ? rig.contacts : 0), m = M.B.m, v = vel.x * f.x + vel.y * f.y + vel.z * f.z, lx = -Math.cos(A), lz = Math.sin(A), vl = vel.x * lx + vel.z * lz, S = Math.hypot(v, vl), slip = S > 1 ? wrap(-Math.atan2(vl, v)) : 0, hand = c.hand && S > 2;
      if (hand !== M.loose) { M.loose = hand; const k = hand ? .3 : 1, mu = M.B.mu, la = M.back.mLateralFriction; la.Clear(); la.AddPoint(0, 0); la.AddPoint(3, mu * k); la.AddPoint(14, mu * .9 * k); la.AddPoint(45, mu * .62 * (hand ? .5 : 1)); }
      // what he turns at: what the bars ask for, and a part of what he leans at, so that he comes out of a bend as he comes up instead of rocking over to the other side.
      // Full lock means the tightest bend of this speed: left to itself the machine takes a third of its bars for all it can lean
      const need = 1.24 * clamp(c.steer * c.wmax * .78 + (c.wall ? 0 : .34) * Math.min(1, S / 6) * G * Math.tan(clamp(Math.atan2(r.y, u.y), -.9, .9)) / Math.max(S, 3), -c.wmax, c.wmax);
      M.wv.SetDriverInput(0, -(hand ? c.steer * .55 : clamp(Math.atan(need * M.wb / Math.max(S, .8)) / (M.B.bars * Math.PI / 180), -1, 1)), 0, 0);
      if (on) {
        // what he asks for, and the hill taken back: drive.js has its own opinion of hills
        const k = (c.acc + G * f.y) * m; push(f.x * k, f.y * k, f.z * k);
        // side grip beyond what a lean of 54 degrees can hold: the bend is drawn tighter
        if (!hand && S > .6) { const g = Math.min(1, S / 4); twist(0, clamp((need - om.y) * 6, -2, 2) * m * M.B.turn * g * Math.min(1, .3 + .7 * c.mu), 0); const e = clamp(vl * 7, -c.lat, c.lat) * m; push(-lx * e, 0, -lz * e); }
        // the slide: the tail goes out by a torque about the upright axis, held at the angle the bars ask for
        else if (hand) { const st = c.side * (M.B.slip[0] + M.B.slip[1] * clamp(c.steer * c.side, -.6, 1)), t = c.side ? clamp((st - slip) * 34 - (om.y - c.side * .9) * 7, -26, 26) : 0; twist(0, t * m * .22, 0); const e = c.lat * c.bend * clamp(slip / .7, -1.15, 1.15) * m; push(lx * e, 0, lz * e); }
      }
      // he never tips over by himself: beyond the controller of the machine (which lets go when a wheel is in the air) a hand on its back
      if (on !== 3 || c.wall) { const roll = om.x * f.x + om.y * f.y + om.z * f.z, ln = Math.atan2(r.y, u.y), t = clamp(ln * 70 - roll * 14, -60, 60) * m * .12; twist(f.x * t, f.y * t, f.z * t); if (on !== 3) { const px = om.x * r.x + om.z * r.z, want = Math.asin(clamp((sup[1].y - sup[0].y) / M.wb, -.6, .6)), z = clamp((want - Math.asin(clamp(f.y, -1, 1))) * 40 - px * 9, -30, 30); twist(r.x * z * m * .16, 0, r.z * z * m * .16); } }
      jolt.Step(h, 1); read(); if (!Number.isFinite(y + vel.x + q.w)) { rig.on = false; rig.broken = (rig.broken || 0) + 1; return; }
      if (c.wall) rollV = om.x * f.x + om.y * f.y + om.z * f.z; else { const ro = om.x * f.x + om.y * f.y + om.z * f.z, to = clamp(clamp(ro, rollV - ROLLUP * h, rollV + ROLLUP * h), -ROLL, ROLL), d = to - ro; rollV = to; if (Math.abs(d) > 1e-4) { om.x += f.x * d; om.y += f.y * d; om.z += f.z * d; fresh = true; } }
      // a kerb may lift him by a hand, not by a storey
      const climb = s.v * (sup[0].F + sup[1].F) / 2, most = Math.max(climb, 0) + c.lift; if ((sup[0].kerb || sup[1].kerb || rig.bumpT > 0) && vel.y > most) { vel.y = most; v3.Set(vel.x, vel.y, vel.z); bi.SetLinearVelocity(M.id, v3); } rig.bumpT = sup[0].kerb || sup[1].kerb ? .12 : Math.max(0, (rig.bumpT || 0) - h);
      Y = base + y; const n = head(), da = wrap(n - A); A = n; s.a += da; patch(); const wx = vel.x + om.y * p.z - om.z * p.y, wz = vel.z + om.x * p.y - om.y * p.x, s2 = Math.sin(s.a), c2 = Math.cos(s.a); s.v = -s2 * wx - c2 * wz; s.vl = -c2 * wx + s2 * wz;
      rig.lean = Math.atan2(r.y, u.y); rig.leanV = -(om.x * f.x + om.y * f.y + om.z * f.z); rig.pitch = Math.asin(clamp(f.y, -1, 1)); rig.yr = om.y; rig.slip = slip; rig.vy = vel.y + om.z * p.x - om.x * p.z; rig.contacts = (M.w[0].HasContact() ? 1 : 0) + (M.w[1].HasContact() ? 2 : 0);
      for (let i = 0; i < 2; i++) { turn(q, 0, -stem(i), (i ? -1 : 1) * M.wb / 2, ax); rig.axle[i] = Y + ax.y + (M.R - .045) * (1 - Math.cos(rig.lean)); rig.gap[i] = M.w[i].HasContact() ? 0 : Math.max(0, rig.axle[i] - sup[i].y); rig.sus[i] = M.len ? M.len[i] - M.w[i].GetSuspensionLength() : 0; }
    },
  };
  let fresh = true; const IDLE = { acc: 0, steer: 0, hand: false, mu: 1, lat: 10, wmax: 1, lift: 1.5, side: 0, bend: 1 };
  return rig;
}
