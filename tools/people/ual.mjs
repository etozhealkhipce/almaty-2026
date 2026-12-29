// Reads the GLB of the Universal Animation Library (Quaternius, CC0) for tools/people/moves.mjs: openUAL(file) → {anims: {name: {dur}}, pose(name, t) → bone → {p, q}, stand() → the same at rest}; metres, turned to face -z
import fs from 'node:fs'; import * as THREE from 'three';
export function openUAL(file) {
  const b = fs.readFileSync(file), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n), up = [], id = Object.fromEntries(j.nodes.map((d, i) => [d.name, i])), half = new THREE.Quaternion(0, 1, 0, 0), memo = {};
  j.nodes.forEach((d, i) => (d.children || []).forEach(c => { up[c] = i; }));
  const acc = i => memo[i] ??= (() => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], w = { SCALAR: 1, VEC3: 3, VEC4: 4 }[a.type], o = new Float32Array(a.count * w), s = v.byteStride || w * 4, at = (v.byteOffset || 0) + (a.byteOffset || 0); if (a.componentType !== 5126) throw new Error('only float tracks'); for (let k = 0; k < a.count; k++) for (let c = 0; c < w; c++) o[k * w + c] = bin.readFloatLE(at + k * s + c * 4); return o; })();
  const anims = Object.fromEntries(j.animations.map(a => [a.name, { a, dur: Math.max(...a.samplers.map(s => j.accessors[s.input].max[0])) }]));
  function pose(name, t) {
    const L = j.nodes.map(d => ({ p: new THREE.Vector3(...(d.translation || [0, 0, 0])), q: new THREE.Quaternion(...(d.rotation || [0, 0, 0, 1])) })), an = name && anims[name].a, P = [], Q = [];
    for (const c of an?.channels || []) { if (c.target.path === 'scale') continue; const s = an.samplers[c.sampler], T = acc(s.input), X = acc(s.output); let k = 0; while (k < T.length - 2 && T[k + 1] < t) k++; const k1 = Math.min(T.length - 1, k + 1), u = k1 > k ? Math.min(1, Math.max(0, (t - T[k]) / (T[k1] - T[k]))) : 0, l = L[c.target.node];
      if (c.target.path === 'rotation') l.q.fromArray(X, k * 4).slerp(new THREE.Quaternion().fromArray(X, k1 * 4), u); else l.p.fromArray(X, k * 3).lerp(new THREE.Vector3().fromArray(X, k1 * 3), u); }
    const solve = i => { if (P[i]) return; if (up[i] === undefined) { P[i] = L[i].p.clone(); Q[i] = L[i].q.clone(); return; } solve(up[i]); Q[i] = Q[up[i]].clone().multiply(L[i].q); P[i] = L[i].p.clone().applyQuaternion(Q[up[i]]).add(P[up[i]]); };
    return b => { const i = id[b]; solve(i); return { p: P[i].clone().applyQuaternion(half), q: half.clone().multiply(Q[i]) }; };
  }
  return { anims, pose, stand: () => pose(null, 0) };
}
