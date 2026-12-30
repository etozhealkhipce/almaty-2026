// Tricks of a street bicycle as physics: hop, bunny hop, wheelie, manual, 180, 360, fakie. Pure numbers, no three, no engine, no keys: src/drive.js says what he wants, the numbers of a kind are TRICKS in src/bikes.js.
//
// Up:     the legs push the middle of the mass up at `up` m/s; from then on it only falls. The wheels rise higher than that, because in the air he draws the bicycle up to himself (tuck). Before he lands he stretches again.
//         Measured on a skilled rider (Madigan & Barthels, ISBS): 4.60 m/s, .476 s in the air, over a box of 33 cm: .28 m of flight, the rest is tuck; the front wheel leaves first, both come down together.
// Round:  nobody can begin to turn in the air. While the tyres still hold, hips and shoulders throw themselves round (torque · time), a bend he comes out of helps (inertia · turning), and that spin L stays the same
//         until he lands: turning = L / I. Drawn together (I small) he turns faster, stretched out slower: so he meets the landing. What is missing or too much at the end is his mistake.
// On the back wheel:  he and the bicycle are a pendulum upside down over the rear tyre. In balance the middle of the mass is over it; hips, arms, pedals and the rear brake push it to and fro.
import { G } from './bikes.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ease = (k, h) => 1 - Math.exp(-k * h), PI = Math.PI, D = PI / 180;

/** he dares a half or a whole turn even if he will come down so many degrees short of it: that is his mistake to make */
export const DARE = [28, 52];
/** seconds from the end of the crouch to the take-off: a plain hop, one with a turn, a bunny hop */
export const PUSH = [.08, .15, .17];
/** degrees he turns on after landing, on the rear tyre, without anybody seeing a mistake */
export const FINISH = 16 * D;
/** he begins to stretch his legs for the ground so long before it, s; how much of the tuck is left when he touches it */
export const REACH = .17, LEFT = .25;

/** seconds until the wheels are down: y their height over the ground, tk what of it is tuck, vy upwards */
export const landIn = (y, tk, most, vy) => { const c = Math.max(0, y - tk + LEFT * most); return (vy + Math.sqrt(vy * vy + 2 * G * c)) / G; };

/** the torque that the tyres can take for a turn on the spot, N·m */
const hold = (K, mu) => .65 * mu * (K.m + K.rider) * G * K.wb;

/** he counts on no more turning from the bend than a real bicycle has at this pace, rad/s: the bends of the game are quicker, and he would dare a whole turn that he cannot land */
const BEND = 1.7;
/** what he makes up his mind to before he throws himself round: goal (rad, 0: it cannot be done, he leaves it), L he needs. yr: how fast he turns already in that direction, far: he wants the whole turn */
export function plan(K, Q, { push, up, tuck, yr, mu, far }) {
  yr = clamp(yr, 0, BEND); const T = landIn(tuck * LEFT, tuck * LEFT, tuck, up), torque = Math.min(Q.turn, hold(K, mu)), most = Q.I[0] * yr + torque * push, early = torque * push / Q.I[0] * push * .5 /* against his way, which goes round with the bend */, small = Q.I[1] + (Q.I[0] - Q.I[1]) * Math.min(1, .1 / T), reach = early + most / small * T + FINISH;
  const goal = far && reach > 2 * PI - DARE[1] * D ? 2 * PI : reach > PI - DARE[0] * D ? PI : 0, mid = Q.I[0] * .45 + Q.I[1] * .55;
  return { goal, T, reach, torque, most, mid, L: goal ? Math.min(most, (goal - FINISH * .5 + yr * push / 2) / (T / mid + push / 2 / Q.I[0])) : 0 };
}

/** in the air: s = {L, I, phi, goal, open}, phi = turned so far, T = seconds to the ground. Returns how fast he turns, rad/s. open: he has given up the turn and is stretched out */
export function whirl(s, h, Q, T) {
  const rest = s.goal - FINISH * .5 - s.phi, want = s.open ? Q.I[0] * 1.2 /* arms and knees out: our own estimate */ : rest <= 0 ? Q.I[0] : clamp(s.L * Math.max(T, .02) / rest, Q.I[1], Q.I[0]);
  s.I += (want - s.I) * ease(11, h); const w = s.L / s.I; s.phi += w * h; return w;
}

/** the front wheel up. w: angle of the frame, V: its speed. p = {to: where he wants it or null (he lets it down), grade, kick: he throws himself back or pulls the bars to his hips, pedal: rad/s² the pedals add beyond what he can hold,
 *  brake: 0…1 the rear brake}. Returns the new [w, V] */
export function balance(w, V, h, K, Q, p) {
  const up = K.com[1] - K.back[1], ahead = K.com[0] - K.back[0], over = Math.atan2(ahead, up) - Math.atan(p.grade), g = G / (1.3 * Math.hypot(up, ahead)), fall = g * Math.sin(w - over) * Math.min(1, w * 12 + (w > over ? 1 : 0));
  let u; if (p.to === null) u = clamp(-2.2 - V * 3, -7, 4);
  else { const hard = p.kick ? Q.pull * 2.2 : w < over * .75 ? Q.pull : Q.hips, k = p.kick ? 13 : 9; u = clamp(k * k * (p.to - w) - 1.7 * k * V - fall, -Q.hips - (w < over ? 6 : 0), hard); }
  if (p.pedal) u = Math.max(u, -fall * .55) + p.pedal; if (p.brake) u -= 11 * p.brake;
  V += (fall + u) * h; w += V * h; if (w <= 0) { w = 0; V = Math.max(0, V); } return [w, V];
}
/** the angle at which the middle of the mass is over the rear tyre, rad */
export const poise = K => Math.atan2(K.com[0] - K.back[0], K.com[1] - K.back[1]);

/** rolling backwards comes to an end by a swing on the rear tyre: SWING seconds for half a turn, share of the speed that is left. In the middle he is slowest, then half a turn of the pedals helps */
export const SWING = .62, KEEP = .72;
export const swing = u => { u = clamp(u, 0, 1); return [PI * u * u * (3 - 2 * u), 1 - (1 - KEEP) * u - .3 * Math.sin(PI * u) ** 2]; };
