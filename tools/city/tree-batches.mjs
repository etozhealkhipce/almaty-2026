// Exercise Three's real WebGL batch callbacks without creating a GL context.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {treeBatches} from '../../src/city/tree-batches.js';
import {sunShadow} from '../../src/light.js';

const group = new THREE.Group(), camera = new THREE.PerspectiveCamera();
const close = new THREE.OrthographicCamera(), far = new THREE.OrthographicCamera();
sunShadow.s = {_cameras: [close, far]};
const mesh = new THREE.Mesh(new THREE.PlaneGeometry(), new THREE.MeshBasicMaterial());
mesh.customDepthMaterial = new THREE.MeshDepthMaterial();
const A = {src: [mesh]}, near = {src: [mesh], ns: [0, 0]};
const batch = treeBatches(group, [{id: 0, sets: [{A}], near}], [{}]);
const trees = group.children.find(b => b.receiveShadow);
const shadows = group.children.find(b => b.castShadow);
const data = {
  m: [...new THREE.Matrix4().elements, ...new THREE.Matrix4().makeTranslation(7, 8, 9).elements],
  c: [1, 1, 1, 0, 0.25, 0.5, 0.75, 12]
};
const renderer = {isWebGLRenderer: true};
function passes(n) {
  trees.onBeforeRender(renderer, group, camera, trees.geometry, trees.material);
  assert.equal(trees._multiDrawCount, n, 'visible trees');
  for (const sc of [close, far]) {
    const args = [renderer, shadows, camera, sc, shadows.geometry, shadows.customDepthMaterial];
    shadows.onBeforeShadow(...args);
    assert.equal(shadows._multiDrawCount, sc === close ? n : 0, 'near cascade only');
    shadows.onAfterShadow(...args);
    assert.equal(shadows._multiDrawCount, 0, 'shadow draws parked between passes');
  }
}

// Cross the initial capacity, then reuse the first slot with different data.
for (const n of [65, 1]) {
  for (let i = 0; i < n; i++) {
    batch.put(A, data, +(i === n - 1));
    batch.put(near, data, +(i === n - 1));
  }
  const versions = group.children.map(b => b._matricesTexture.version);
  batch.send();
  group.children.forEach((b, i) => {
    assert.equal(b._matricesTexture.version, versions[i] + 1, 'one matrix upload per send');
    const matrix = new THREE.Matrix4();
    b.getMatrixAt(n - 1, matrix);
    assert.deepEqual(matrix.elements, [1,0,0,0.25, 0,1,0,0.5, 0,0,1,0.75, 7,8,9,12], 'transform, tint and wind');
  });
  passes(n);
  passes(n); // Unchanged visibility: Three reuses the cached draw count.
}
console.log(`Tree batches OK (Three r${THREE.REVISION})`);
