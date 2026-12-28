// Yards of the blocks of flats, the part that everything else has to know about: the drive along the entrances, walks from the doors to it, bays with parked cars, rows and groups of trees,
// a place for the playground, benches at the doors. OpenStreetMap has many of the drives and few of the trees; what it has stays, this only fills what is empty.
//   court(T, X, Z, a, hg)   a = raster of the tile, right after zones/apply.js and in every job, so that the trees and the drives are the same from near and from afar.
//   adds trees to T.trees, writes drives and walks into the raster as pavement (2: people walk there, no traffic) and leaves T.court = {covers, cars, bench, play, keep}
//     covers  like those of paths.js, which passes them on: ground.js draws them, src/jolt/layers.js rides on them
//     keep    Uint8 N x N: 1 a walk, a bay or a car, 2 the playground, 3 a drive (the lorry for the bins comes here). Nothing else is put there
// Three ages by the number of floors: up to 5 the khrushchevkas (old elms, cars half on the lawn, concrete walks), up to 12 the panel blocks (bays, younger trees), above the new closed yards (paving, saplings).
// Houses, rings and cars that a zone describes and the ground of the landmarks are left alone. No three.
import { RES, N, TILE, fill, stroke } from './sim.js'; import { rng } from '../util.js'; import { hash } from './series.js'; import { FORM } from './treelist.js'; import { SITES } from '../landmarks/sites.js'; import { inQuarter } from './zones/index.js';
const OVER = .16, soft = c => c === 0 || c === 10 || c === 11 || c === 12;
export const AGE = lv => lv < 6 ? 0 : lv < 13 ? 1 : 2;
const LOOK = [
  { w: 3.4, off: [5.4, 6.4, 7.6, 9], paved: false, bay: 0, full: .55, row: 7.5, tall: [10, 17], form: ['street', 'elm', 'oak', 'elm'], groups: 3, bench: ['bench', 'bench_cast'] },
  { w: 3.6, off: [6.2, 7.4, 8.8, 10.4], paved: false, bay: 5, full: .7, row: 8, tall: [7, 13], form: ['elm', 'birch', 'oak', 'birch'], groups: 2, bench: ['bench', 'bench_cast'] },
  { w: 4.2, off: [6.4, 7.8, 9.4, 11], paved: true, bay: 5, full: .6, row: 8.5, tall: [4, 6.5], form: ['birch', 'oak'], groups: 1, bench: ['bench_iron'] }];

export function court(T, X, Z, a, hg) {
  if (T.court) { for (const c of T.court.covers) if (!c.ramp) fill(a, N, RES, [c.ring], 2); return; }
  const C = T.court = { covers: [], cars: [], bench: [], play: [], keep: null }, H = [], by = new Map(), sl = [0, 0];
  for (const d of T.doors) { const h = T.houses[d.house]; if (!h || h.gone || h.look || h.kind !== 3 && h.kind !== 2 || h.lv < 3 || h.flags & 3) continue; let l = by.get(d.house); l || by.set(d.house, l = []); l.push(d); }
  if (!by.size) return;
  const K = C.keep = new Uint8Array(N * N), M = new Uint8Array(N * N), disc = (A, x, z, r, v) => { for (let j = Math.max(0, Math.ceil((z - r) / RES - .5)); j <= Math.min(N - 1, (z + r) / RES - .5); j++) for (let i = Math.max(0, Math.ceil((x - r) / RES - .5)); i <= Math.min(N - 1, (x + r) / RES - .5); i++) if ((i * RES + .25 - x) ** 2 + (j * RES + .25 - z) ** 2 <= r * r) A[j * N + i] = v; };
  // ---- M: 1 = nothing of ours, 2 = a way of the map, a drive may cross it but nothing may stand there
  for (const l of T.lines) if (!(l.flags & 16)) stroke(M, N, RES, l.P, l.w + 1, 2);
  for (const s of T.strips || []) stroke(M, N, RES, s.P, s.w + 6, 1, 3);
  for (const f of T.fences || []) stroke(M, N, RES, f.P, 1.2, 1);
  for (const t of T.trees) disc(M, t[0], t[1], .8, 1); for (const l of T.lamps) disc(M, l[0], l[1], .7, 1); for (const s of T.stops) disc(M, s[0], s[1], 5, 1); for (const s of T.zebras) disc(M, s[0], s[1], s[3] / 2 + 3, 1); for (const g of T.gates || []) disc(M, g.x, g.z, g.w / 2 + 1.5, 1);
  for (const p of T.posts || []) disc(M, p.x, p.z, p.r + .6, 1); for (const b of T.boxes || []) disc(M, b.x, b.z, Math.hypot(b.hl, b.hw) + .5, 1); for (const k of T.furniture?.kiosks || []) disc(M, k.x, k.z, 3, 1); for (const f of T.fronts) disc(M, f.x + Math.cos(f.a) * 2, f.z + Math.sin(f.a) * 2, 3, 1);
  for (const s of SITES) if (s.x + s.r > X && s.x - s.r < X + TILE && s.z + s.r > Z && s.z - s.r < Z + TILE) disc(M, s.x - X, s.z - Z, s.r, 1);
  const local = r => r.flatMap(p => [p[0] - X, p[1] - Z]);
  for (const d of T.zones || []) { for (const r of [...d.clear || [], ...d.asphalt || [], ...(d.ground || []).map(g => g[1])]) { const q = local(r); fill(M, N, RES, [q], 1); stroke(M, N, RES, [...q, q[0], q[1]], 4, 1); } for (const c of d.cars || []) disc(M, c[0] - X, c[1] - Z, 3.4, 1); for (const b of [...d.boards || [], ...d.masts || []]) disc(M, b[0] - X, b[1] - Z, 3, 1); for (const r of [...d.noTrees || [], ...d.young || []]) fill(M, N, RES, [[r[0] - X, r[1] - Z, r[2] - X, r[1] - Z, r[2] - X, r[3] - Z, r[0] - X, r[3] - Z]], 1); }
  // round a described house and along the described streets stands what the zone draws itself
  for (const h of T.houses) if (h.look && !h.gone) { const r = h.rings[0]; stroke(M, N, RES, [...r, r[0], r[1]], 9, 1); }
  if (T.quarter) for (const l of T.lines) if (l.cls < 5 && !(l.flags & 2) && inQuarter((l.P[0] + l.P.at(-2)) / 2 + X, (l.P[1] + l.P.at(-1)) / 2 + Z, 40)) stroke(M, N, RES, l.P, l.w + 22, 1);
  const cell = (x, z) => x < 0 || z < 0 || x >= TILE || z >= TILE ? -1 : (z / RES | 0) * N + (x / RES | 0), code = (x, z) => { const k = cell(x, z); return k < 0 ? 9 : a[k]; };
  const pits = T.surfaces.filter(l => l.code === 8).flatMap(l => l.polys.map(p => p[0])).filter(r => r.length > 5).map(r => { let x = 0, z = 0; for (let i = 0; i < r.length; i += 2) { x += r[i] * 2 / r.length; z += r[i + 1] * 2 / r.length; } return [x, z]; });
  const near = new Map(), key = (x, z) => (x / 8 | 0) * 999 + (z / 8 | 0), note = t => { const k = key(t[0], t[1]); near.has(k) || near.set(k, []); near.get(k).push(t); }, crowd = (x, z, r) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const t of near.get(key(x + i * 8, z + j * 8)) || []) if ((t[0] - x) ** 2 + (t[1] - z) ** 2 < r * r) return true; return false; }; T.trees.forEach(note);
  let left = 130;
  for (const [ix, D0] of by) {
    // the side with most of the entrances
    const h = T.houses[ix], side = new Map(); for (const d of D0) { const k = Math.round(d.a / .35); side.set(k, [...side.get(k) || [], d]); } const D = [...side.values()].sort((p, q) => q.length - p.length)[0], d0 = D[0], nx = Math.cos(d0.a), nz = Math.sin(d0.a), tx = -nz, tz = nx, L = LOOK[AGE(h.lv)], R = rng(1 + (hash(d0.x + X, d0.z + Z, 91) * 1e6 | 0));
    const at = (u, v) => [d0.x + tx * u + nx * v, d0.z + tz * u + nz * v], U = p => (p.x - d0.x) * tx + (p.z - d0.z) * tz, V = p => (p.x - d0.x) * nx + (p.z - d0.z) * nz, us = D.map(U).sort((p, q) => p - q), v0 = Math.max(...D.map(V)); if (v0 - Math.min(...D.map(V)) > 4) continue;
    let h0 = 1e9, h1 = -1e9, back = 0; { const r = h.rings[0]; for (let i = 0; i < r.length; i += 2) { const u = (r[i] - d0.x) * tx + (r[i + 1] - d0.z) * tz; h0 = Math.min(h0, u); h1 = Math.max(h1, u); back = Math.min(back, (r[i] - d0.x) * nx + (r[i + 1] - d0.z) * nz); } }
    /** is the strip u0…u1, v0…v1 empty; across = it may cross pavements and ways, wall = metres kept from houses */
    const free = (u0, u1, p0, p1, across, wall = 0) => { const m = Math.max(1, Math.ceil((u1 - u0 + 2 * wall) / .5)), n = Math.max(1, Math.ceil((p1 - p0 + 2 * wall) / .5)); for (let i = 0; i <= m; i++) { const u = u0 - wall + (u1 - u0 + 2 * wall) * i / m, inn = u >= u0 && u <= u1; for (let j = 0; j <= n; j++) { const v = p0 - wall + (p1 - p0 + 2 * wall) * j / n, q = at(u, v), k = cell(q[0], q[1]); if (k < 0) return false; const c = a[k]; if (c === 4) return false; if (inn && v >= p0 && v <= p1 && (K[k] || M[k] === 1 || !soft(c) && !(across && c === 2) || !across && M[k])) return false; } } return true; };
    const mark = (u0, u1, p0, p1, v) => { const r = [at(u0, p0), at(u1, p0), at(u1, p1), at(u0, p1)].flat(); fill(K, N, RES, [r], v); return r; };
    /** a sheet of asphalt, paving or concrete over the lawn: along the house (dir 0) or away from it (dir 1). Asphalt goes in pieces, because each of them is one flat quad on a ground that bends */
    const lay = (u0, u1, p0, p1, dir, how, v) => { const l0 = dir ? p0 : u0, l1 = dir ? p1 : u1, m = dir ? (u0 + u1) / 2 : (p0 + p1) / 2, half = (dir ? u1 - u0 : p1 - p0) / 2, n = how === 'road' ? Math.max(1, Math.ceil((l1 - l0) / 3)) : 1, ax = dir ? tx : -nx, az = dir ? tz : -nz; if (l1 - l0 < .3) return;
      for (let i = 0; i < n; i++) { const s0 = l0 + (l1 - l0) * i / n, len = (l1 - l0) / n, o = dir ? at(m, s0) : at(s0, m); sheet(o, ax, az, half, 0, len, how); } fill(a, N, RES, [mark(u0, u1, p0, p1, v)], 2); };
    const sheet = ([x, z], ux, uz, r, lo, hi, how, low) => { const c = { x, z, r, lo, hi, y: how === 'road' ? OVER : how === 'pave' ? .155 : .15, pad: how === 'pave', ux, uz, court: true, ring: [[-r, lo], [r, lo], [r, hi], [-r, hi]].flatMap(([p, q]) => [x + ux * p - uz * q, z + uz * p + ux * q]) }; if (low !== undefined) { c.from = low; c.ramp = true; } else if (how === 'road') c.from = OVER - .004; C.covers.push(c); };
    // ---- the drive. Many houses have theirs on the map
    const out = d => { const u = U(d), v = V(d); for (let q = 2.4; q < 12; q += .4) { const p = at(u, v + q), c = code(p[0], p[1]); if (c === 1) return q; if (c === 4 || c === 9) return 0; const k = cell(p[0], p[1]); if (K[k] === 3) return q; } return 0; };
    const had = D.map(out), served = had.filter(Boolean).length * 2 >= D.length; let o = 0, u0 = Math.max(h0 - 1, us[0] - 7), u1 = Math.min(h1 + 1, us.at(-1) + 7), w = L.w, made = false;
    const how = L.paved ? 'pave' : 'road';
    if (served) o = v0 + had.filter(Boolean).sort((p, q) => p - q)[had.filter(Boolean).length >> 1] + w / 2;
    else for (const off of L.off) {
      const m = v0 + off; let s0 = Math.min(us[0] - 1.5, u0), s1 = Math.max(us.at(-1) + 1.5, u1); while (s0 < us[0] - 1.5 && !free(s0, s0 + 1, m - w / 2, m + w / 2, true, 1)) s0++; while (s1 > us.at(-1) + 1.5 && !free(s1 - 1, s1, m - w / 2, m + w / 2, true, 1)) s1--; if (s1 - s0 < 5 || !free(s0, s1, m - w / 2, m + w / 2, true, 1)) continue;
      // to the nearest street or drive: on along the house or away from it at one of the ends
      const ways = [], reach = (dir, u, v, g) => { for (let q = .25; q < 48; q += .25) { const e = [-w / 2 + .3, 0, w / 2 - .3].map(s => { const p = dir ? at(u + s, v + q * g) : at(u + q * g, v + s), k = cell(p[0], p[1]); return k < 0 ? 0 : a[k] === 1 || K[k] === 3 ? 1 : 2; }); if (e.includes(0)) return 0; if (e[1] === 1 && e.filter(s => s === 1).length > 1) return q; } return 0; };
      for (const [dir, u, v, g] of [[0, s1, m, 1], [0, s0, m, -1], [1, s1 - w / 2, m + w / 2, 1], [1, s0 + w / 2, m + w / 2, 1]]) { const q = reach(dir, u, v, g); if (!q) continue; const e = q - .25, box = dir ? [u - w / 2, u + w / 2, v, v + e] : g > 0 ? [u, u + e, v - w / 2, v + w / 2] : [u - e, u, v - w / 2, v + w / 2]; if (e > .4 && !free(...box, true, .6)) continue; ways.push({ dir, u, v, g, q, box }); }
      if (!ways.length) continue; ways.sort((p, q) => p.q - q.q); lay(s0, s1, m - w / 2, m + w / 2, 0, how, 3); const second = ways[1] && ways[1].q < 26 && R() < .4 ? ways.find((p, i) => i && (p.dir !== ways[0].dir || p.g !== ways[0].g) && p.u !== ways[0].u) : null;
      for (const y of [ways[0], second]) { if (!y) continue; const [b0, b1, b2, b3] = y.box; const p = y.dir ? at(y.u, y.v + y.q) : at(y.u + y.q * y.g, y.v), road = code(p[0], p[1]) === 1; if (y.dir) lay(b0, b1, b2, b3 + .3, 1, how, 3); else lay(y.g > 0 ? b0 : b0 - .3, y.g > 0 ? b1 + .3 : b1, b2, b3, 0, how, 3); /* and down to the street over its kerb */ if (road) { const e = y.q + .05, q = y.dir ? at(y.u, y.v + e) : at(y.u + e * y.g, y.v); sheet(q, y.dir ? tx : -nx * y.g, y.dir ? tz : -nz * y.g, w / 2, 0, .85, 'road', 0); } }
      o = m; u0 = s0; u1 = s1; made = true; break; }
    // ---- walks from the doors: concrete at the old houses, paving at the new ones
    for (const d of D) { const u = U(d), v = V(d); let e = 0; for (let q = 1; q < 11; q += .25) { const p = at(u, v + q), k = cell(p[0], p[1]); if (k < 0) break; if (a[k] === 1 || K[k] === 3) { e = q; break; } if (a[k] === 4 || a[k] === 3 || M[k] === 1) break; } if (e > 1.6 && e < 11 && free(u - .8, u + .8, v + 1, v + e - .3, false)) lay(u - .8, u + .8, v + 1, v + e, 1, L.paved ? 'pave' : 'slab', 1); }
    // ---- cars on the far side of our own drive; those along the drives of the map come from street.js
    const far = o ? o + w / 2 : v0 + 4; let deep = far;
    if (made) { const car = (u, v, along, y) => { const g = R() < .5 ? 1 : -1, p = at(u, v); C.cars.push([p[0] + X, p[1] + Z, (along ? tx : nx) * g, (along ? tz : nz) * g, y]); };
      if (!L.bay) for (let u = u0 + 3 + R() * 3; u < u1 - 2.6; u += 5.7 + R() * 2.4) { if (R() > L.full || !free(u - 2.6, u + 2.6, far + .1, far + 1.8, false, .3)) continue; car(u, far + .75, true, .145); mark(u - 2.6, u + 2.6, far - .2, far + 1.8, 1); deep = far + 1.8; }
      else for (let u = u0 + 1 + R() * 3; u < u1 - 5;) { const n = Math.min(3 + (R() * 4 | 0), (u1 - u) / 2.55 | 0); if (n < 2) break; if (!free(u, u + n * 2.55, far, far + L.bay, false, .5)) { u += 2.5; continue; } lay(u, u + n * 2.55, far, far + L.bay, 1, how, 1); for (let i = 0; i < n; i++) if (R() < L.full) car(u + (i + .5) * 2.55, far + 2.55 + R() * .3, false, OVER); deep = far + L.bay; u += n * 2.55 + 3.4 + R() * 3; } }
    H.push({ D, L, R, at, U, V, free, us, u0, u1, v0, o, w, far, deep, made, h, h0, h1, back });
  }
  // ---- a playground for every second house or so, in the middle of the open ground, where the map has none near
  for (const q of H) { if (left < 0) break; const { R, at, free, u0, u1, deep, back } = q; let best = null, bs = -1e9; for (let k = 0; k < 22; k++) { const u = u0 + (u1 - u0) * R(), e = 7 + R() * 22, v = k % 2 ? back - e - 3 : deep + e, p = at(u, v), s = -Math.abs(e - 13) * .4 - (k % 2) * 2 - Math.abs(u - (u0 + u1) / 2) * .2; if (s <= bs || pits.some(e => Math.hypot(e[0] - p[0], e[1] - p[1]) < 55) || C.play.some(e => Math.hypot(e[0] - p[0], e[1] - p[1]) < 52)) continue; hg.slope(p[0] + X, p[1] + Z, sl); if (Math.hypot(sl[0], sl[1]) > .09 || !free(u - 5.4, u + 5.4, v - 5.4, v + 5.4, false, 1.5)) continue; best = [p[0], p[1], Math.atan2(q.at(1, 0)[1] - q.at(0, 0)[1], q.at(1, 0)[0] - q.at(0, 0)[0]), AGE(q.h.lv)]; bs = s; } if (best) { C.play.push(best); disc(K, best[0], best[1], 6.6, 2); } }
  // ---- trees
  const tree = (x, z, h, f, gap, kind = 0, tone) => { const k = cell(x, z); if (left <= 0 || k < 0 || x < 3 || z < 3 || x > TILE - 3 || z > TILE - 3 || !soft(a[k]) || M[k] || K[k] || crowd(x, z, gap)) return false; const r = kind === 4 ? 1 : h > 7 ? 3.6 : 2.2; for (let i = 0; i < 12; i++) { const c = Math.cos(i * .5236), s = Math.sin(i * .5236); if (code(x + c * r, z + s * r) === 4 || code(x + c * r * .5, z + s * r * .5) === 4) return false; const e = cell(x + c * .8, z + s * .8); if (e < 0 || K[e] || !soft(a[e])) return false; } if (T.doors.some(d => (d.x - x) ** 2 + (d.z - z) ** 2 < 11)) return false; const t = [x, z, h, kind, tone, f]; T.trees.push(t); note(t); left--; return true; };
  for (const { L, R, at, us, u0, u1, v0, o, w, deep, h0, h1, back } of H) { const pick = () => FORM[L.form[R() * L.form.length | 0]], tall = () => L.tall[0] + (L.tall[1] - L.tall[0]) * R();
    // a row behind the cars, not planted with a ruler and with gaps where one has died
    for (let u = u0 + 1 + R() * 4; u < u1; u += L.row * (.85 + .3 * R())) if (R() < .82) tree(...at(u, deep + 1.5 + R() * .9), tall(), pick(), 4.6);
    // the garden under the windows: bushes and a fruit tree
    if (o - w / 2 - v0 > 3.2) for (let u = u0 + 1 + R() * 3; u < u1; u += 4.6 + R() * 4) if (us.every(e => Math.abs(e - u) > 3)) R() < .72 ? tree(...at(u, v0 + 2 + R() * .5), 1.1 + R() * .7, undefined, 2, 4, 0) : tree(...at(u, v0 + 2.5), 3.6 + R() * 1.6, FORM.birch, 3.4);
    // along the blind side of the house
    for (let u = h0 + 2 + R() * 4; u < h1; u += L.row * (.9 + .5 * R())) if (R() < .7) tree(...at(u, back - 4.6 - R() * 1.6), tall() * .85, pick(), 4.8);
    // old ones in groups on the lawn, before the house and behind it
    for (let g = 0; g < L.groups * 2; g++) { const u = u0 + (u1 - u0) * R(), e = 8 + R() * 22, v = g % 2 ? back - e - 2 : deep + e, n = 2 + (R() * 3 | 0); for (let i = 0; i < n; i++) { const an = i * 2.1 + R(), d = i ? 4.6 + R() * 2.4 : 0; tree(...at(u + Math.cos(an) * d, v + Math.sin(an) * d), tall(), pick(), 4.4); } } }
  // ---- benches at the doors: two that face each other across the walk at old houses, one beside it at the others
  for (const { D, L, R, at, U, V, o, w } of H) { const kind = L.bench[R() * L.bench.length | 0]; for (const d of D) { hg.slope(d.x + X, d.z + Z, sl); if (Math.hypot(sl[0], sl[1]) > .06 || o && o - w / 2 - V(d) < 3.6 || R() > .78) continue; const g = R() < .5 ? 1 : -1; for (const m of L.bay || R() < .4 ? [g] : [g, -g]) { const p = at(U(d) + m * 2.1, V(d) + 2.75), q = at(U(d), V(d) + 2.75), fx = q[0] - p[0], fz = q[1] - p[1]; C.bench.push([p[0], p[1], Math.atan2(-fx, -fz), kind]); } } }
}
