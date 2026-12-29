// The ground of the game in node: what the page gets from its workers (src/city/jobs.js), with lawns that have bumps, sunken and broken kerb stones, slabs over ditches, gratings, potholes and the
// square of the cathedral. tools/city-world.mjs alone knows only level ground with kerbs of one height.
//   const R = await realGround({ start });  await R.go(x, z);  R.lay(x, z) as src/jolt/layers.js has it, R.C = the city world
import fs from 'node:fs'; import earcut from 'earcut'; import { loadCityWorld } from '../city-world.mjs'; import { decodeTile, gunzip } from '../city/decode.mjs';
import * as J from '../../src/city/jobs.js'; import { applySites } from '../../src/landmarks/sites.js'; import { zonesFor } from '../../src/city/zones/index.js'; import { level } from '../../src/city/zones/level.js';
import { createRelief } from '../../src/relief.js'; import { createCentre } from '../../src/relief-centre.js'; import { liftAt } from '../../src/kerb.js'; import { createLayers, packTile, packCentre } from '../../src/jolt/layers.js';
const P = f => new URL('../../public/city/' + f, import.meta.url), S = 512;
export async function realGround({ start, moving = [] }) {
  const C = await loadCityWorld({ start, moving }), { W, city, q, hg } = C, have = new Set(city.index.tiles.map(t => t[0] + '_' + t[1])), made = new Map(), env = { hg, tab: city.index };
  const read = async (i, j) => decodeTile(await gunzip(fs.readFileSync(P(`t/${i}_${j}.bin`))));
  // the detail of a tile before the city asks for it
  async function detail(i, j) { const k = i + '_' + j; if (made.has(k) || !have.has(k)) return; const zones = await zonesFor(i * S, j * S), r = J.detail({ ...applySites(await read(i, j), i, j), zones, models: true }, env, i * S, j * S); made.set(k, { relief: r.relief, kerb: r.kerb, ...r.sim }); if (made.size > 30) made.delete(made.keys().next().value); }
  const add = q.add; q.add = (i, j, s) => add(i, j, { ...s, ...made.get(i + '_' + j) });
  const near = async (x, z, r = 120) => { const wait = []; for (let i = Math.floor((x - r) / S); i <= (x + r) / S; i++) for (let j = Math.floor((z - r) / S); j <= (z + r) / S; j++) if (have.has(i + '_' + j) && !made.has(i + '_' + j)) wait.push([i, j]); for (const [i, j] of wait) { await detail(i, j); if (q.tile(i, j)) { q.remove(i, j); q.add(i, j, city.loaded().find(t => t.i === i && t.j === j) || {}); } } };
  const old = createCentre(W, C.at0), relief = createRelief(q, old), field = (x, z) => (q.inCentre(x, z) ? old.kerb : q.get(x, z)?.kerb || null);
  const bumps = (x, z) => { const h = q.inCentre(x, z) ? W.square.h(x, z) : NaN; return h === h ? h - .14 : relief.at(x, z); }, kerbLift = (x, z) => { const f = field(x, z); return f ? liftAt(f, x - f.X, z - f.Z) : 0; };
  const opts = { W, own: W.square.h, at: q.old, q, ground: hg.y, relief: bumps, kerb: kerbLift, load: async (i, j) => { if (!have.has(i + '_' + j)) return null; const T = await read(i, j); level(T, i * S, j * S, await zonesFor(i * S, j * S)); return packTile(T, earcut); } }, layers = createLayers(opts); layers.centre = packCentre(W);
  const go = async (x, z) => { await near(x, z); await C.go(x, z); await near(x, z); await layers.focus(x, z); }; await go(start.x, start.z);
  return { C, W, q, go, near, bumps, opts, layers, lay: layers.lay, follow: async (x, z) => { await near(x, z); await C.follow(x, z); C.source.update(x, z); await layers.focus(x, z); } };
}
