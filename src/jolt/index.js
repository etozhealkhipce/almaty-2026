// Brings the riding on Jolt into the game. Everything is fetched behind the start screen, nobody waits for it: until the engine and the ground under him are here
// (or if they never come) the simple springs of drive.js carry him, and it changes over between two steps. ?drive=arcade: the riding before the real physics, for comparisons.
//   const riding = startRiding({ player, W, city });  riding.update() once a step
import { V } from '../city/bake.js';
import { createLayers } from './layers.js';

export function startRiding({ player, W, city }) {
  const state = { ready: false, failed: null, layers: null, ms: 0, update() {} };
  const arcade = new URLSearchParams(location.search).get('drive') === 'arcade';
  const w = new Worker(new URL('./layers-worker.js', import.meta.url), { type: 'module' }), wait = new Map(); let n = 0, rig = null, left = 0;
  const drop = e => { for (const [, no] of wait.values()) no(e); wait.clear(); };
  w.onmessage = e => { const { id, p, err } = e.data, j = wait.get(id); wait.delete(id); if (j) err ? j[1](new Error(err)) : j[0](p); }; w.onerror = e => drop(new Error('layers worker: ' + (e.message || 'gone')));
  const ask = m => new Promise((yes, no) => { const id = ++n; wait.set(id, [yes, no]); w.postMessage({ id, ...m }); });
  // the same address as the city's own worker, so the tile comes out of the browser's cache; where the index has no tile the whole square is lawn
  const have = new Set(city.index.tiles.map(t => t[0] + '_' + t[1])), base = new URL(city.base, document.baseURI).href;
  const layers = state.layers = createLayers({ W, own: W.square?.h, at: city.at, q: city.q, ground: city.hg.y, relief: city.bumps, kerb: city.kerbLift, load: (i, j) => have.has(i + '_' + j) ? ask({ url: `${base}t/${i}_${j}.bin${V}`, i, j }) : Promise.resolve(null) });
  const pick = o => o && { v: o.v, i: o.i }, centre = ask({ W: { road: pick(W.road), pave: pick(W.pave), grass: pick(W.grass), aryk: pick(W.aryk), roadEdge: W.roadEdge, arykEdge: W.arykEdge, centre: W.centre, bounds: W.bounds } }).then(p => { layers.centre = p; });
  const near = Promise.resolve(layers.focus(player.x, player.z));
  Promise.all([(arcade ? import('./rig-arcade.js') : import('./rig.js')).then(m => m.createRig()), centre, near]).then(([r]) => { rig = r; }).catch(e => { state.failed = e; console.error('riding: goes on without the engine', e); });
  state.update = () => {
    if (--left < 0) { left = 20; layers.focus(player.x, player.z); }
    // not in the middle of a jump, a trick or a tow
    if (rig && !state.ready && (player.base !== 'ride' || player.air <= 0 && !player.wheelie && !player.stoppie && !player.drift)) { player.setRig(rig, layers.lay); state.ready = true; }
  };
  return state;
}
