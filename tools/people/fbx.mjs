// Reads a recording of the set (FBX) and gives the bones in metres at any time: open(file) → {dur, at(t)} with at(t).p(name), .q(name); y up, the front is -z.
import fs from 'node:fs'; import * as THREE from 'three';
globalThis.window ??= globalThis; globalThis.document ??= { createElementNS: () => ({}) };
const { FBXLoader } = await import('three/addons/loaders/FBXLoader.js');
import { short } from './glb.mjs';
const half = new THREE.Quaternion(0, 1, 0, 0);
export function open(file) {
  const b = fs.readFileSync(file), warn = console.warn; console.warn = () => {}; const g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''); console.warn = warn;
  const a = g.animations.reduce((x, y) => y.tracks.length > x.tracks.length ? y : x), mix = new THREE.AnimationMixer(g), act = mix.clipAction(a); act.setLoop(THREE.LoopOnce); act.clampWhenFinished = true; act.play();
  const by = {}; g.traverse(o => { if (o.isBone || o.name === 'Bip01') by[short(o.name.replace(/_/g, ' '))] = o; });
  const P = {}, Q = {}; let now = -1;
  const at = t => { if (t !== now) { now = t; act.reset().play(); mix.setTime(Math.min(a.duration - 1e-4, Math.max(0, t))); g.updateMatrixWorld(true); for (const k in by) { P[k] = new THREE.Vector3().setFromMatrixPosition(by[k].matrixWorld).multiplyScalar(.01).applyQuaternion(half); Q[k] = by[k].getWorldQuaternion(new THREE.Quaternion()).premultiply(half); } } return { p: n => P[n].clone(), q: n => Q[n].clone() }; };
  return { dur: a.duration, at, names: Object.keys(by), rate: a.tracks[5].times.length / a.duration };
}
