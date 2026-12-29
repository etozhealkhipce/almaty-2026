// Reads a recording in BVH (ACCAD Open Motion Project) for tools/people/moves.mjs: open(file) → {n, dt, dur, at(frame) → {p(name), q(name)}} in metres, y up, as recorded.
import fs from 'node:fs'; import * as THREE from 'three';
const AX = { X: new THREE.Vector3(1, 0, 0), Y: new THREE.Vector3(0, 1, 0), Z: new THREE.Vector3(0, 0, 1) }, q1 = new THREE.Quaternion();
export function openBVH(file) {
  const [head, motion] = fs.readFileSync(file, 'utf8').split('MOTION'), T = head.split(/\s+/), J = [], stack = [];
  for (let i = 0; i < T.length; i++) {
    if (T[i] === 'ROOT' || T[i] === 'JOINT') J.push({ name: T[i + 1], up: stack.at(-1) ?? -1, off: new THREE.Vector3(), ch: [] });
    else if (T[i] === 'End') J.push({ name: J.at(-1).name + 'End', up: stack.at(-1), off: new THREE.Vector3(), ch: [] });
    else if (T[i] === '{') stack.push(J.length - 1); else if (T[i] === '}') stack.pop();
    else if (T[i] === 'OFFSET') J.at(-1).off.set(+T[i + 1], +T[i + 2], +T[i + 3]).multiplyScalar(.01);
    else if (T[i] === 'CHANNELS') J.at(-1).ch = T.slice(i + 2, i + 2 + +T[i + 1]);
  }
  const lines = motion.trim().split(/\r?\n/), n = +lines[0].split(/\s+/)[1], dt = +lines[1].split(/\s+/)[2], F = lines.slice(2, 2 + n).map(l => l.trim().split(/\s+/).map(Number)), id = Object.fromEntries(J.map((j, i) => [j.name, i]));
  const at = f => {
    const d = F[Math.max(0, Math.min(n - 1, f))], P = [], Q = []; let c = 0;
    J.forEach((j, i) => { const p = j.off.clone(), q = new THREE.Quaternion(); if (j.up < 0) p.set(0, 0, 0);
      for (const h of j.ch) { const v = d[c++]; if (h[1] === 'p') p[h[0].toLowerCase()] = v * .01; else q.multiply(q1.setFromAxisAngle(AX[h[0]], v * Math.PI / 180)); }
      if (j.up < 0) { P[i] = p; Q[i] = q; } else { P[i] = p.applyQuaternion(Q[j.up]).add(P[j.up]); Q[i] = Q[j.up].clone().multiply(q); } });
    return { p: b => P[id[b]].clone(), q: b => Q[id[b]].clone() };
  };
  return { n, dt, dur: (n - 1) * dt, at, names: J.map(j => j.name) };
}
