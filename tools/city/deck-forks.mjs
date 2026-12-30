// node tools/city/deck-forks.mjs: where raised ways meet, do the picture, the stone under the wheels and the collisions agree?
// Goes over every mouth of a fork (src/city/deck-forks.js) in the city: nothing may stand in it. And over the edges between: there the parapet is still a wall.
// ROOT=<another checkout> asks its code the same questions.
import fs from 'node:fs';
import earcut from 'earcut';
import { decodeTile, decodeHeight, gunzip } from './decode.mjs';
import { deckCells, spans, rims } from '../../src/city/deck-forks.js';
const root = process.env.ROOT ? `file://${process.env.ROOT}/` : new URL('../../', import.meta.url).href, use = f => import(root + 'src/' + f);
const [{ createQuery }, { createHeights }, { buildGround }, { packTile, look }, { level }, { zonesFor }, { N, NC }] = await Promise.all(
  ['city/query.js', 'city/height.js', 'city/ground.js', 'jolt/layers.js', 'city/zones/level.js', 'city/zones/index.js', 'city/sim.js'].map(use));
const at = f => new URL('../../public/city/' + f, import.meta.url), S = 512, index = JSON.parse(fs.readFileSync(at('index.json')));
const g = decodeHeight(await gunzip(fs.readFileSync(at('height.bin')))), hg = createHeights({ W: g.W, H: g.H, x0: g.x0, z0: g.z0, cell: g.cell, h: g.h });
const sum = { tiles: 0, mouths: 0, metres: 0, drawn: 0, stone: 0, wall: 0, closed: 0, lost: 0 }, show = [];
/** a level line p→q against the walls of the picture */
function crossed(tris, p, q) {
  for (const [a, b, c] of tris) {
    const u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const side = r => (r[0] - a[0]) * n[0] + (r[1] - a[1]) * n[1] + (r[2] - a[2]) * n[2], s = side(p), t = side(q); if (s * t >= 0) continue;
    const m = p.map((w, i) => w + (q[i] - w) * s / (s - t)), cr = (e, f) => { const x = f.map((w, i) => w - e[i]), y = m.map((w, i) => w - e[i]); return (x[1] * y[2] - x[2] * y[1]) * n[0] + (x[2] * y[0] - x[0] * y[2]) * n[1] + (x[0] * y[1] - x[1] * y[0]) * n[2]; };
    const k = [cr(a, b), cr(b, c), cr(c, a)]; if (k.every(w => w > 0) || k.every(w => w < 0)) return true;
  }
  return false;
}
for (const [i, j] of index.tiles) {
  if (!fs.existsSync(at(`t/${i}_${j}.bin`))) continue;
  const T = decodeTile(await gunzip(fs.readFileSync(at(`t/${i}_${j}.bin`)))), X = i * S, Z = j * S; if (!T.strips.length) continue;
  level(T, X, Z, await zonesFor(X, Z)); sum.tiles++;
  const q = createQuery({ hg, index }); q.add(i, j, { strips: T.strips, raster: new Uint8Array(N * N).fill(1), cells: new Uint32Array(NC * NC + 1), I: [], D: [], ntree: 0 });
  const conc = buildGround({ surfaces: [], noKerb: new Set(), lines: [], strips: T.strips, zebras: [], junctions: [] }, hg, X, Z).sheets.find(s => s.kind === 'conc');
  const bins = new Map(), bin = (x, z) => Math.floor(x / 8) * 4096 + Math.floor(z / 8), idx = conc ? conc.index.subarray(0, conc.count) : [];
  for (let k = 0; k < idx.length; k += 3) {
    const t = [0, 1, 2].map(m => Array.from(conc.a.pos.slice(idx[k + m] * 3, idx[k + m] * 3 + 3))), c = [0, 2].map(m => [Math.min(...t.map(r => r[m])) - .7, Math.max(...t.map(r => r[m])) + .7]);
    for (let x = Math.floor(c[0][0] / 8); x <= c[0][1] / 8; x++) for (let z = Math.floor(c[1][0] / 8); z <= c[1][1] / 8; z++) { const o = x * 4096 + z; bins.has(o) ? bins.get(o).push(t) : bins.set(o, [t]); }
  }
  const deck = packTile({ ...T, surfaces: [], rails: [] }, earcut).deck, F = deckCells(T.strips), seen = new Set();
  if (i === -15 && j === -1) {
    // Across the three low arms, including the approaches from the tiled pavement.
    const landing = T.strips.filter(s => s.landing != null);
    if (landing.length !== 3) throw Error('Missing footbridge landing');
    // Where the climbs lie over each other their decks are one surface.
    for (let x = 98; x < 120; x += .2) for (let z = 0; z < 18; z += .2) {
      const H = (F.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)) || []).flatMap(e => {
        const dx = x - e.ax, dz = z - e.az, a = dx * e.ux + dz * e.uz, b = dz * e.ux - dx * e.uz, w = a / e.L;
        return e.kind || a < 0 || w > 1 || Math.abs(b) > e.h ? [] : [{ n: e.n, y: e.ay + (e.by - e.ay) * w + b * (e.ta + (e.tb - e.ta) * w) }];
      });
      for (const a of H) for (const b of H) if (a.n < b.n && Math.abs(a.y - b.y) > .03) throw Error(`Step of ${Math.abs(a.y - b.y).toFixed(2)} m between decks at ${x + X},${z + Z}`);
    }
    for (const s of landing) for (const r of rims(s)) {
      const a = r[s.landing], b = r[s.landing + 1];
      for (const t of [.25, .5, .75]) {
        const [x, y, z] = a.map((v, k) => v + (b[k] - v) * t);
        q.focus.y = y;
        if (Math.abs(y + .02 - hg.y(x + X, z + Z) - .14) > .08 || q.still(x + X, z + Z) !== false ||
            crossed(bins.get(bin(x, z)) || [], [x - .1, y + .12, z - .07], [x + .1, y + .12, z + .07]) ||
            deck.stone[look(deck, x, z)] > 0) throw Error(`Blocked landing at ${x + X},${z + Z}`);
      }
    }
  }
  for (const l of F.values()) for (const e of l) {
    const s = T.strips[e.n]; if (seen.has(e) || s.kind > 1 || s.open) continue; seen.add(e);
    rims(s).forEach((r, side) => {
      const p = r[e.k], w = r[e.k + 1], L = Math.hypot(w[0] - p[0], w[2] - p[2]); if (L < .5) return;
      for (const [a, b, open] of spans(e.free?.[side])) {
        const M = p.map((v, k) => v + (w[k] - v) * (a + b) / 2), sg = side ? -1 : 1, nx = -e.uz * sg, nz = e.ux * sg, [x, y, z] = M;   // n: outwards
        if ((b - a) * L < .5 || x < 1 || z < 1 || x > S - 1 || z > S - 1 || y - hg.y(x + X, z + Z) < .5) continue;
        // other decks of this height: their own edges must be far, or their parapets are what we meet
        const others = (F.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)) || []).filter(f => f.n !== e.n).map(f => {
          const dx = x - f.ax, dz = z - f.az, u = dx * f.ux + dz * f.uz, v = dz * f.ux - dx * f.uz; return { in: Math.min(u, f.L - u) > .6 && Math.abs(v) < f.h - .8, near: Math.abs(v) < f.h + 1.2 && u > -1.2 && u < f.L + 1.2 }; });
        if (open ? !others.some(o => o.in) || others.some(o => o.near && !o.in) : others.some(o => o.near)) continue;
        // A mitred corner can project beyond the entire collision segment at a tile seam.
        // Probe the corresponding point on the square collision edge in that case.
        const u = (x - e.ax) * e.ux + (z - e.az) * e.uz;
        let px = x - nx * .15, pz = z - nz * .15;
        if (!open && (u < 0 || u > e.L)) {
          const d = e.L * (a + b) / 2;
          px = e.ax + d * e.ux + nx * (e.h - .15);
          pz = e.az + d * e.uz + nz * (e.h - .15);
        }
        q.focus.y = y; const wall = q.still(px + X, pz + Z) !== false && q.info.what === 'fence';
        // in a sharp bend the mitred edge comes nearer to the middle than half the width: the wall has always been further out there
        if (!open && Math.abs((z - e.az) * e.ux - (x - e.ax) * e.uz) < e.h - .15) continue;
        if (!open) { sum.closed++; if (!wall) { sum.lost++; console.log('Missing outer wall', i, j, e.n, e.k, side, x + X, z + Z, y, s); } continue; }
        sum.mouths++; sum.metres += (b - a) * L;
        const drawn = crossed(bins.get(bin(x, z)) || [], [x - nx * .4, y + .12, z - nz * .4], [x + nx * .4, y + .12, z + nz * .4]);
        const k = look(deck, x + nx * .15, z + nz * .15), stone = k === k && deck.stone[k] > 0;
        if (drawn) sum.drawn++; if (stone) sum.stone++; if (wall) sum.wall++;
        if ((drawn || stone || wall) && show.length < 8) show.push(`${(x + X).toFixed(1)},${(z + Z).toFixed(1)}${drawn ? ' drawn' : ''}${stone ? ' stone' : ''}${wall ? ' wall' : ''}`);
      }
    });
  }
}
sum.metres = Math.round(sum.metres); console.log(sum); for (const l of show) console.log(l);
if (sum.drawn || sum.stone || sum.wall || sum.lost) process.exitCode = 1;
