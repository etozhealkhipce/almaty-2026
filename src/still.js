// Things that stand where they were built: their matrices are made once, not at every picture. three.js multiplies the matrices of ALL children as soon as one parent
// has matrixAutoUpdate, and the scene and every Group have it, so a thousand houses, trees and lamps were multiplied anew sixty times a second.
//   settle(group)         the group, all it holds and all that is added later; put a thing at its place BEFORE you add it
//   settle(scene, false)  only the scene itself: what is added to it goes on moving
//   moves(mesh)           this one moves inside a settled group (call it before the mesh is added)
// Who still wants to move a settled thing: o.updateMatrix() after the change; who writes o.matrix by hand: o.matrixWorldNeedsUpdate = true.
const free = new WeakSet();
const deep = e => { settle(e.child); }, own = e => { e.child.matrixWorldNeedsUpdate = true; }; // a new child has never met the matrix of its parent

export function moves(o) { free.add(o); return o; }
export function settle(o, all = true) {
  o.matrixWorldNeedsUpdate = true; if (free.has(o)) return o;
  if (o.matrixAutoUpdate) { o.updateMatrix(); o.matrixAutoUpdate = false; }
  o.addEventListener('childadded', all ? deep : own); // the same listener twice counts once
  if (all) for (const c of o.children) settle(c);
  return o;
}

// Only for finished subtrees with no moving or newly attached descendants.
// A forced update from the parent (including first placement) still reaches every child.
export function pruneSettled(o) {
 const update = o.updateMatrixWorld;
 o.updateMatrixWorld = function(force) {
  if (force || this.matrixWorldNeedsUpdate) update.call(this, force);
 };
}
