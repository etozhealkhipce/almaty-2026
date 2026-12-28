// The one who sits behind the wheel, for driven cars only (label flag -1, src/cars.js hides him in a parked one).
import * as THREE from 'three'; import { LABELS } from './finish.mjs';
const V = (x, y, z) => new THREE.Vector3(x, y, z), names = Object.keys(LABELS), lathe = (p, n) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), n);
const rod = (a, b, r, seg = 6) => { const A = V(...a), d = V(...b).sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); return g.translate(...A.addScaledVector(d, .5).toArray()); };
/** x to the right of the middle (the wheel is on the left: negative), z of his back, y0 = the seat, k = how big */
export function driver(x, y0, z, k = .95) { const P = [], N = [], G = [], put = (g, l) => { g = g.scale(k, k, k).translate(x, y0, z).toNonIndexed(); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count / 3; i++) G.push(names.indexOf(l)); };
  put(lathe([[.0001, -.1], [.17, -.08], [.195, .06], [.2, .16], [.165, .24], [.07, .285], [.052, .33], [.0001, .33]], 14).scale(1, 1, .62), 'cloth'); put(new THREE.SphereGeometry(.098, 12, 10).scale(.82, 1.14, 1).translate(0, .42, -.02), 'skin'); put(new THREE.SphereGeometry(.104, 12, 8, 0, Math.PI * 2, 0, 1.7).scale(.86, 1.1, 1).rotateX(.35).translate(0, .435, 0), 'hair');
  for (const s of [-1, 1]) { put(rod([.18 * s, .17, 0], [.2 * s, -.06, -.2], .045), 'cloth'); put(rod([.2 * s, -.06, -.2], [.12 * s, .02, -.42], .035), 'cloth'); put(new THREE.SphereGeometry(.04, 6, 5).translate(.12 * s, .03, -.44), 'skin'); }
  return { P: Float32Array.from(P), N: Float32Array.from(N), G: Uint8Array.from(G) }; }
