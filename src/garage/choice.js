// The choice of bicycle, kit and helmet: remembers it (S.set.look), fetches what it needs, gets it ready for the graphics card and changes everything in one frame; and the camera that goes round him in the menu.
//   const g = createGarage({ ctx, r, scene, cam, target, use, hero, bones, view, redraw })   g.look, g.pick({ bike: 'road' }) → promise, g.busy, g.eye { on, side } , g.turn(dx, dy), g.zoom(k), g.camera()
import * as THREE from 'three'; import { BASE, BIKES, KITS, sane } from './catalog.js'; import { lamp } from './lamp.js'; import { look as air, wx } from '../light.js';
const wait = () => new Promise(f => { let done = false; const go = () => { if (!done) { done = true; f(); } }; requestAnimationFrame(() => setTimeout(go)); setTimeout(go, 60); });
/** use(kind, upgrades, pack): shows a bicycle and tells the player · target(): what the picture is drawn into, the shaders depend on it · view(x, z): something tall stands there, solid(x, z): anything at all, a post, a hedge, a bench */
export function createGarage({ ctx, r, scene, cam, target, use, bones, view, solid = () => false }) {
  const set = ctx.app.state.set, same = (a, b) => JSON.stringify(a) === JSON.stringify(b), eye = { on: false, side: 0, yaw: 2.1, pitch: .12, dist: 3.4, want: 3.4 }; let look = set.look = sane(set.look), shown = sane(BASE), n = 0, busy = 0, failed = false; const ready = new WeakSet();
  /** Shaders, pictures and shapes before the first frame that needs them, while the old bicycle is still seen: first the programs, where the driver can do it beside the game; then one new thing a frame is really
   *  drawn, one triangle of it, so that no frame has to take all of them. things: [mesh, holder] */
  async function warm(things, stop) {
    const g = new THREE.Group(), geos = things.map(m => m.geometry), old = r.getRenderTarget(); for (const m of things) g.add(m); r.setRenderTarget(target()); let p; try { p = r.compileAsync(g, cam, scene); } finally { r.setRenderTarget(old); } await p;
    for (const m of things) { for (const k of ['map', 'normalMap']) { const t = m.material[k]; if (t && !ready.has(t)) { ready.add(t); await wait(); r.initTexture(t); } } for (const t of m.material.userData.extra || []) if (!ready.has(t)) { ready.add(t); await wait(); r.initTexture(t); } }
    try { for (const m of things) { if (stop()) return; m.geometry.setDrawRange(0, 3); m.frustumCulled = false; ctx.hero.group.add(m); if (m.isSkinnedMesh) { m.updateMatrixWorld(true); m.bind(ctx.hero.mesh.skeleton, ctx.hero.mesh.bindMatrix); } await wait(); m.removeFromParent(); } } finally { for (const m of things) m.removeFromParent(); for (const q of geos) q.setDrawRange(0, Infinity); }
  }
  async function apply() {
    const me = ++n, l = { ...look }; if (same(l, shown)) return true; busy++; failed = false;
    try {
      const plain = l.kit === 'own' && l.helmet === 'own', [pack, wear] = await Promise.all([l.bike === 'bike' ? null : import('./index.js').then(m => m.loadBike(l.bike)), plain ? null : import('./wardrobe.js').then(m => m.clothes(l, bones))]); if (me !== n) return false;
      const fit = [], add = (m, key) => { if (ready.has(key)) return; m.castShadow = m.receiveShadow = true; m.userData.key = key; fit.push(m); };
      for (const q of wear?.parts || []) add(new THREE.SkinnedMesh(q.geo, q.material), q.geo); if (pack) { pack.kit ??= pack.make(); pack.make = () => pack.kit; for (const k in pack.geo) add(new THREE.Mesh(pack.geo[k], pack.kit.material), pack.geo[k]); }
      if (fit.length) { await warm(fit, () => me !== n); if (me !== n) return false; for (const m of fit) ready.add(m.userData.key); } await wait(); if (me !== n) return false;
      use(l.bike, l.bike === 'bike' ? {} : { paint: l.paint }, pack); if (wear) wear.on(ctx.hero); else ctx.hero.wear?.({}); shown = l; return true;
    } catch (e) { console.error('garage', e); if (me === n) { failed = true; look = set.look = { ...shown }; ctx.bus.emit('app:note', { text: 'Не загрузилось. Повторить' }); } return false; } finally { busy--; ctx.bus.emit('garage', {}); }
  }
  /** change = part of a look. A bicycle proposes its kit; a paint takes the colour of the kit along while the two belong together */
  function pick(change) {
    const was = look; look = { ...look, ...change };
    if (change.bike && change.bike !== was.bike) { const B = BIKES[change.bike]; Object.assign(look, { paint: 0, kit: B.kit, colour: change.paint || 0, helmet: B.helmet }, change); }
    else if (change.paint !== undefined && look.kit === BIKES[look.bike].kit && was.colour === was.paint) look.colour = look.paint;
    if (change.kit && change.kit !== was.kit && change.colour === undefined) look.colour = KITS[change.kit].colours && BIKES[look.bike].kit === change.kit ? look.paint : 0;
    look = set.look = sane(look); ctx.app.save(); return apply();
  }
  const to = new THREE.Vector3(), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  /** he stands where he stopped; the lens goes round him, nearer where a wall is in the way. eye.side: share of the picture that the panel covers on the left */
  function camera(dt) {
    // his own light: full where the street is dark, a little by day; it comes and goes softly
    const day = Math.min(1, Math.max(0, (wx[45] * air.exposure - .25) / 1.2)), full = eye.on ? (1 - .85 * day) * .62 / air.exposure : 0; lamp.value.x += (full - lamp.value.x) * (1 - Math.exp(-7 * dt)); if (!eye.on && lamp.value.x < .004) lamp.value.x = 0; if (!eye.on) return;
    const { b, x, z } = middle(), a = b.a + eye.yaw; eye.dist += (eye.want - eye.dist) * (1 - Math.exp(-9 * dt)); const far = eye.dist * room();
    const sx = Math.sin(a), sz = Math.cos(a), c = Math.cos(eye.pitch); let d = far; for (let k = .8; k <= d; k += .15) if (view(x + sx * c * k, z + sz * c * k)) { d = Math.max(.9, k - .3); break; }
    const near = clamp((3 - d) / 2, 0, 1), y0 = ctx.gy(x, z) + (b.y || 0) + .86 + .2 * near, off = TAN * d * cam.aspect * eye.side, ox = -sz * off * -1, oz = sx * off * -1;
    to.set(x - ox, y0, z - oz); const px = to.x + sx * c * d, pz = to.z + sz * c * d, g = ctx.gy(px, pz), py = Math.max(g + .16, y0 + Math.sin(eye.pitch) * d);
    cam.up.set(0, 1, 0); cam.position.set(px, py, pz); cam.lookAt(to);
    // what stands between the lens and him is cut away, as far as the street at the lower edge of the picture allows
    const down = Math.max(.05, eye.pitch + ANG), cut = clamp(Math.min(d - .95 * Math.abs(Math.cos(eye.yaw)) - .5, .72 * (py - g) / Math.sin(down) * Math.cos(ANG)), .05, 4); if (cam.fov !== 34 || Math.abs(cam.near - cut) > .01) { cam.fov = 34; cam.near = cut; cam.updateProjectionMatrix(); }
  }
  const ANG = 17 / 57.2958, TAN = Math.tan(ANG);
  /** the bicycle he sits on, or that stands beside him, and its middle */
  function middle() { const p = ctx.player, b = p.base === 'ride' ? p : p.base === 'foot' ? { x: p.x, z: p.z, a: p.a, y: p.y } : p.bike, f = p.base === 'ride' ? .5 : 0; return { b, x: b.x - Math.sin(b.a) * f, z: b.z - Math.cos(b.a) * f }; }
  /** a narrow window: further away, so that both wheels stay in the part beside the panel */
  const room = () => Math.max(1, 1.12 / (TAN * cam.aspect * (1 - eye.side)) / 3.6);
  /** opened: the side from which nothing hides him, the usual one first */
  function face() {
    const { b, x, z } = middle(), ux = -Math.sin(b.a), uz = -Math.cos(b.a), D = eye.want * room(); let best = 1e9, yaw = 2.1;
    [2.1, -2.1, 1.65, -1.65, 1.3, -1.3, .95, -.95, 2.5, -2.5, .6, -.6].forEach((q, i) => { const sx = Math.sin(b.a + q), sz = Math.cos(b.a + q); let bad = i * .6; for (const o of [-1, -.5, 0, .5, 1]) for (let k = 1.1; k <= D + .3; k += .12) { const X = x + ux * o + (sx * D - ux * o) * k / D, Z = z + uz * o + (sz * D - uz * o) * k / D; if (view(X, Z)) { bad += 6; break; } if (solid(X, Z)) { bad += 4; break; } } if (bad < best) { best = bad; yaw = q; } });
    eye.yaw = yaw;
  }
  return { eye, lamp, face, pick, apply, camera, get look() { return look; }, get shown() { return shown; }, get busy() { return busy > 0; }, get failed() { return failed; }, turn(dx, dy) { eye.yaw -= dx * .008; eye.pitch = clamp(eye.pitch + dy * .005, -.12, 1.1); }, zoom(k) { eye.want = clamp(eye.want * k, 1.1, 4.4); } };
}
