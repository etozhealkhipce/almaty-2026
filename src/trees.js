// Деревья: генератор ветвления, карточки листвы, 3 уровня детализации.
import * as THREE from 'three';
import { small, surface, once } from './small.js'; import { picture } from './ask.js';
import { sunDir, sunShadow, ambient, AMBIENT, CASCADES, wind } from './light.js';

/** Bushes and hedges to be drawn with the trees: {x, z, h, kind: 'shrub', tone, seed}. Filled by the ground before createTrees runs. */
export const shrubs = [];

/* ---------- random ---------- */
function rng(seed) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const GOLD = 2.39996;

/* ---------- foliage atlas: 2x2 tiles ---------- */
const LEAF_RECTS = [ // LeafSet004, px at 1024
  [108, 36, 246, 465], [378, 38, 262, 472], [656, 56, 276, 430],
  [124, 536, 242, 448], [420, 548, 228, 436], [686, 556, 242, 424],
];

/** every leaf in SHADES steps of brightness from .56 to 1.06, made once: a canvas filter for each leaf drawn took most of the time of this picture */
const SHADES = 12;
async function leafSprites(base) {
  const [c, o] = await Promise.all([picture(base + 'LeafSet004_Color.avif'), picture(base + 'LeafSet004_Opacity.avif')]);
  return LEAF_RECTS.map(([x, y, w, h]) => {
    const cv = document.createElement('canvas'); cv.width = w >> 1; cv.height = h >> 1;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(o, x, y, w, h, 0, 0, cv.width, cv.height);
    const op = g.getImageData(0, 0, cv.width, cv.height).data;
    g.drawImage(c, x, y, w, h, 0, 0, cv.width, cv.height);
    const im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
    let s = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) if (op[i] > 200) { s += d[i] * .35 + d[i + 1] * .6 + d[i + 2] * .05; n++; }
    const k = 196 / (s / n);
    for (let i = 0; i < d.length; i += 4) { // neutral leaf: veins and shading survive, colour comes from the tint
      const l = (d[i] * .35 + d[i + 1] * .6 + d[i + 2] * .05) * k;
      d[i] = Math.min(255, l * 1.02); d[i + 1] = Math.min(255, l); d[i + 2] = Math.min(255, l * .9);
      d[i + 3] = op[i];
    }
    return Array.from({ length: SHADES }, (_, q) => {
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
      const to = c.getContext('2d', { willReadFrequently: true }), m = to.createImageData(cv.width, cv.height), e = m.data, b = .56 + .5 * q / (SHADES - 1);
      for (let i = 0; i < d.length; i += 4) { e[i] = d[i] * b; e[i + 1] = d[i + 1] * b; e[i + 2] = d[i + 2] * b; e[i + 3] = d[i + 3]; }
      to.putImageData(m, 0, 0); return c;
    });
  });
}

function drawBroad(g, S, leaves, r, count, leafLen, spread) {
  // a sprig: stem from bottom centre, side twigs, leaves along them
  const twigs = [];
  g.strokeStyle = '#6b5c4c'; g.lineCap = 'round';
  const line = (x0, y0, x1, y1, w) => {
    const mx = (x0 + x1) / 2 + (r() - .5) * 40, my = (y0 + y1) / 2 + (r() - .5) * 20;
    g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke();
    for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t; twigs.push([u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1, Math.atan2(y1 - y0, x1 - x0), t]); }
  };
  line(S / 2, S * .99, S * (.5 + (r() - .5) * .1), S * .2, 9);
  const n = 11;
  for (let i = 0; i < n; i++) {
    const t = .1 + .85 * i / n, side = i % 2 ? 1 : -1, y = S * (.95 - .78 * t);
    const L = S * spread * (.65 + .5 * r()) * Math.sin(Math.PI * (.22 + .66 * t));
    const a = -Math.PI / 2 + side * (.65 + .5 * r());
    line(S * .5, y, S * .5 + Math.cos(a) * L, y + Math.sin(a) * L * .8, 5);
  }
  for (let i = 0; i < count; i++) {
    const tw = twigs[Math.floor(Math.pow(r(), .75) * twigs.length)];
    const L = leafLen * (.65 + .6 * r()), im = leaves[Math.floor(r() * leaves.length)];
    const a = tw[2] + (r() - .5) * 2.6 + Math.PI / 2, squash = .45 + .55 * r();
    g.save(); g.translate(tw[0] + (r() - .5) * 26, tw[1] + (r() - .5) * 26); g.rotate(a); g.scale(squash, 1);
    const b = .62 + .38 * (i / count) + (r() - .5) * .12;
    g.drawImage(im[Math.min(SHADES - 1, Math.max(0, Math.round((b - .56) / .5 * (SHADES - 1))))], -L * .29, -L, L * .58, L); g.restore();
  }
}
function needle(g, x, y, a, L, w, l) {
  g.strokeStyle = `rgb(${l},${l},${l * .9 | 0})`; g.lineWidth = w;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke();
}
function drawPine(g, S, r) {
  // a forked twig; every shoot ends in a loose brush of long thin needles
  g.lineCap = 'round';
  const shoots = [[S * .5, S * .52, -Math.PI / 2 + .1, S * .2]];
  for (let i = 0; i < 8; i++) {
    const s = i % 2 ? 1 : -1, t = i / 8;
    shoots.push([S * .5, S * (.93 - .5 * t), -Math.PI / 2 + s * (1.05 - .45 * t + r() * .3), S * (.2 + .12 * r())]);
  }
  g.strokeStyle = '#7d6552'; g.lineWidth = 9; g.beginPath(); g.moveTo(S * .5, S); g.lineTo(S * .5, S * .5); g.stroke();
  for (const [x, y, a, L] of shoots) { g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  for (const [x, y, a, L] of shoots) for (let i = 0; i < 60; i++) {
    const t = .35 + .67 * i / 60, s = i % 2 ? 1 : -1, open = s * (.12 + 1.15 * r()) * (1.15 - .35 * t);
    needle(g, x + Math.cos(a) * L * t, y + Math.sin(a) * L * t, a + open, S * (.11 + .1 * r()), 3.4, 95 + 150 * r() * (.45 + .55 * t) | 0);
  }
}
function drawSpruce(g, S, r) {
  // flat frond: axis upward, side shoots, short dense needles
  g.lineCap = 'round';
  const seg = [[S * .5, S * .99, -Math.PI / 2, S * .95]];
  for (let i = 0; i < 17; i++) {
    const t = i / 17, s = i % 2 ? 1 : -1;
    seg.push([S * .5, S * (.94 - .84 * t), -Math.PI / 2 + s * (.75 + .3 * r()), S * .44 * Math.pow(1 - t, .7) * (.55 + .6 * r())]);
  }
  for (const [x, y, a, L] of seg) { g.strokeStyle = '#6a5645'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  for (const [x, y, a, L] of seg) {
    const n = L / 4 | 0;
    for (let i = 0; i < n; i++) {
      const t = i / n, s = i % 2 ? 1 : -1;
      needle(g, x + Math.cos(a) * L * t, y + Math.sin(a) * L * t, a + s * (.4 + .6 * r()), S * (.026 + .018 * r()), 3.2, 85 + 130 * r() + 40 * t | 0);
    }
  }
}

async function makeAtlas(base) {
  const leaves = await leafSprites(base), r = rng(77), k = small.leaf; let S = 1024;
  const cv = document.createElement('canvas'); cv.width = cv.height = S * 2 * k;
  const g = cv.getContext('2d', { willReadFrequently: true }); g.scale(k, k); // drawn in the same numbers whatever the size
  const tile = (i, fn) => { g.save(); g.beginPath(); g.rect((i % 2) * S, (i >> 1) * S, S, S); g.clip(); g.translate((i % 2) * S, (i >> 1) * S); fn(); g.restore(); };
  // full sprigs: the leaves on the picture cost nothing, more cards would
  tile(0, () => drawBroad(g, S, leaves, r, 230, 94, .56));
  tile(1, () => drawBroad(g, S, leaves, r, 165, 102, .54));
  tile(2, () => drawPine(g, S, r));
  tile(3, () => drawSpruce(g, S, r)); S *= k;
  const a = g.getImageData(0, 0, S * 2, S * 2).data;
  // colour bleeds under transparent pixels so mips have no dark halo
  const bg = document.createElement('canvas'); bg.width = bg.height = S * 2;
  const b = bg.getContext('2d', { willReadFrequently: true });
  b.fillStyle = '#a5a496'; b.fillRect(0, 0, S * 2, S * 2); b.drawImage(cv, 0, 0);
  const im = b.getImageData(0, 0, S * 2, S * 2).data;
  for (let i = 3; i < im.length; i += 4) im[i] = a[i];
  const tex = new THREE.DataTexture(new Uint8Array(im.buffer), S * 2, S * 2, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.anisotropy = 4;
  tex.needsUpdate = true; once(tex); if (small.on) cv.width = bg.width = 0;
  // outline of every tile, so that cards carry as little empty area as possible: half widths at the foot, the middle and the top
  for (let i = 0; i < 4; i++) {
    const ox = (i % 2) * S, oy = (i >> 1) * S;
    for (let y = 0; y < S; y += 4) {
      let l = -1, h = -1; for (let x = 0; x < S; x += 2) if (a[((oy + y) * S * 2 + ox + x) * 4 + 3] > 90) { if (l < 0) l = x; h = x; }
      if (l >= 0) HULL[i].pts.push([l / S, 1 - y / S], [h / S, 1 - y / S]);
    }
    const V1 = HULL[i].pts.map(p => p[1]); HULL[i].fit(Math.min(...V1), Math.max(...V1));
  }
  return tex;
}
// a card outline of three rows (foot, widest, top) that encloses the picture on the tile
class Hull {
  constructor() { this.pts = []; this.rows = [[0, 0, 1], [.5, 0, 1], [1, 0, 1]]; }
  fit(y0, y1) {
    let best = 9; const e = .012;
    for (let m = .2; m < .85; m += .05) {
      const ym = y0 + (y1 - y0) * m, side = s => { // smallest foot and top reach for a given middle reach
        const X = this.pts.map(p => [s > 0 ? p[0] : 1 - p[0], p[1]]); let b = null;
        const M0 = Math.max(...X.filter(p => Math.abs(p[1] - ym) < .02).map(p => p[0]), .5);
        for (let M = M0; M <= Math.min(1.25, M0 + .3); M += .02) {
          let F = .5, T = .5;
          for (const [x, y] of X) { if (y < ym) { const k = (y - y0) / (ym - y0); F = Math.max(F, (x - M * k) / Math.max(.08, 1 - k)); } else { const k = (y - ym) / (y1 - ym); T = Math.max(T, (x - M * (1 - k)) / Math.max(.08, k)); } }
          const A = (F + M) * (ym - y0) + (M + T) * (y1 - ym); if (F < 1.3 && T < 1.3 && (!b || A < b[0])) b = [A, F, M, T];
        }
        return b;
      };
      const r = side(1), l = side(-1); if (!r || !l) continue;
      if (r[0] + l[0] < best) { best = r[0] + l[0]; this.rows = [[y0, 1 - l[1] - e, r[1] + e], [ym, 1 - l[2] - e, r[2] + e], [y1, 1 - l[3] - e, r[3] + e]]; }
    }
    // the same with two rows, for everything that is not close
    const trap = s => { const X = this.pts.map(p => [s > 0 ? p[0] : 1 - p[0], (p[1] - y0) / (y1 - y0)]); let b = [9, 1, 1]; for (let F = .5; F < 1.2; F += .02) { let T = .5; for (const [x, k] of X) T = Math.max(T, (x - F * (1 - k)) / Math.max(.03, k)); if (F + T < b[0]) b = [F + T, F, T]; } return b; };
    const r = trap(1), l = trap(-1); this.low = [[y0, 1 - l[1] - e, r[1] + e], [y1, 1 - l[2] - e, r[2] + e]];
    this.pts = [];
  }
}
const HULL = [0, 1, 2, 3].map(() => new Hull());
// DataTexture rows run top-down: v=0 is the tile's top
const TILE = i => { const u = (i % 2) * .5, v = (i >> 1) * .5, e = .002; return [u + e, v + e, u + .5 - e, v + .5 - e]; };

/* ---------- skeleton ---------- */
class Tree {
  constructor(seed) { this.r = rng(seed); this.branches = []; this.cards = []; }
  branch(p, d, len, r0, r1, level, { segs = 6, wob = .15, trop = 0 } = {}) {
    const pts = [p.clone()], rad = [r0], dir = d.clone().normalize(), q = p.clone();
    for (let i = 1; i <= segs; i++) {
      dir.x += (this.r() - .5) * wob * 2; dir.z += (this.r() - .5) * wob * 2; dir.y += (this.r() - .5) * wob + trop;
      dir.normalize(); q.addScaledVector(dir, len / segs);
      pts.push(q.clone()); rad.push(r0 + (r1 - r0) * Math.pow(i / segs, .85));
    }
    const b = { pts, rad, len, level }; this.branches.push(b); return b;
  }
  at(b, t) {
    const f = Math.min(.9999, t) * (b.pts.length - 1), i = Math.floor(f);
    return { p: b.pts[i].clone().lerp(b.pts[i + 1], f - i), d: b.pts[i + 1].clone().sub(b.pts[i]).normalize(), r: b.rad[i] + (b.rad[i + 1] - b.rad[i]) * (f - i) };
  }
  // direction leaving d by angle a, at azimuth phi around it
  off(d, a, phi) {
    const s = V().crossVectors(d, Math.abs(d.y) > .95 ? V(1, 0, 0) : UP).normalize(), t = V().crossVectors(s, d);
    return d.clone().multiplyScalar(Math.cos(a)).addScaledVector(s, Math.sin(a) * Math.cos(phi)).addScaledVector(t, Math.sin(a) * Math.sin(phi));
  }
  card(p, up, size, tile, { aspect = 1, flat = 0, layer = 0 } = {}) {
    const r = this.r, u = up.clone().normalize();
    let n = V(r() - .5, r() - .5, r() - .5).multiplyScalar(1 - flat).addScaledVector(UP, flat);
    let right = V().crossVectors(u, n); if (right.lengthSq() < 1e-4) right = V().crossVectors(u, V(1, .1, 0));
    this.cards.push({ p, up: u, right: right.normalize(), w: size * aspect, h: size, tile, rnd: r(), layer });
  }
}

// The four broad-leaved trees of Almaty, all built at 15 m: 11 elm (karagach: a vase, long bare limbs, the crown in clumps with sky between), 23 oak (short trunk, wide and
// dense), 37 old street elm (pruned high, leaning, lopsided), 58 birch (white, slender, hanging twigs). FORM in src/city/treelist.js counts on this order.
// All are pruned high: the leaves start over a third of the height up, at the third storey of a grown street tree, so that the ground floors and the shops stay in sight under them.
//   clear = bare trunk, r0 = its radius, limbs = how many, up = their angle from the vertical, len, bare = share of a limb without leaves, gap = share of the boughs left out, sub = boughs per limb, k = twigs per bough
const BROAD = {
  11: { clear: 4.9, r0: .27, limbs: [5, 2], up: [.4, .3], len: [.5, .1], trop: -.016, bare: .3, gap: .1, sub: 8, bough: 3, k: 5, leader: 0, size: 1.1 },
  23: { clear: 4.4, r0: .31, limbs: [6, 2], up: [.66, .46], len: [.4, .1], trop: .03, bare: .26, gap: .05, sub: 6, bough: 3.1, k: 5, leader: .54, size: 1.16 },
  37: { clear: 5.3, r0: .25, limbs: [5, 2], up: [.46, .42], len: [.42, .16], trop: .012, bare: .3, gap: .12, sub: 7, bough: 2.9, k: 5, leader: .48, size: 1.1, lean: .14 },
  58: { clear: 4.4, r0: .15, limbs: [12, 3], up: [.5, .22], len: [.24, .08], trop: -.03, bare: .2, gap: .08, sub: 4, bough: 1.7, k: 4, leader: .68, size: .86, droop: -.2, white: 1 },
};
function broad(seed) {
  const t = new Tree(seed), r = t.r, H = 15, B = BROAD[seed] || BROAD[23], clear = B.clear + r() * .8, lean = B.lean || .05;
  const trunk = t.branch(V(), V((r() - .5) * .1 + lean, 1, (r() - .5) * .1), clear + 1.2, B.r0, B.r0 * .72, 0, { segs: 7, wob: B.white ? .03 : .07 });
  const limbs = [], n = B.limbs[0] + (r() * B.limbs[1] | 0), ph = r() * 6.28, leader = t.at(trunk, .999);
  let stem = trunk;
  if (B.leader) { stem = t.branch(leader.p.clone().addScaledVector(leader.d, -.12), t.off(leader.d, B.white ? .03 : .1 + r() * .14, r() * 6.28), H * B.leader, B.r0 * .7, .02, B.white ? 0 : 1, { segs: 8, wob: B.white ? .05 : .2, trop: .02 }); limbs.push(stem); }
  for (let i = 0; i < n; i++) {
    const a = B.white ? t.at(stem, .02 + .8 * i / n) : t.at(trunk, .8 + .19 * i / n), k = B.white ? 1.15 - .75 * i / n : 1;
    limbs.push(t.branch(a.p, t.off(UP, B.up[0] + r() * B.up[1], ph + i * GOLD), H * (B.len[0] + B.len[1] * r()) * k, B.white ? .035 : B.r0 * (.4 + r() * .16), .016, 1, { segs: 8, wob: B.white ? .12 : .22, trop: B.trop }));
  }
  limbs.forEach((L, li) => {
    const m = B.sub + (r() * 3 | 0), hole = B.bare + (1 - B.bare) * r(); // a hole in the leaves of every limb: that is where the sky and the house behind show through
    for (let i = 0; i < m; i++) {
      const f = B.bare + (.98 - B.bare) * (i + r() * .5) / m, a = t.at(L, f), empty = r() < B.gap || Math.abs(f - hole) < B.gap * .3;
      if (empty && r() < .5) continue;
      const bd = t.off(a.d, .6 + r() * .55, i * GOLD + r() + li); if (!B.droop) bd.y = Math.max(bd.y, .12); bd.normalize(); const b = t.branch(a.p, bd, B.bough * (1.12 - .5 * f) * (.7 + r() * .55), a.r * .5 + .004, .01, 2, { segs: 5, wob: .22, trop: B.droop ? B.droop * .4 : .01 });
      for (let j = 0; j < (empty ? 1 : B.k); j++) {
        const c = t.at(b, .3 + .7 * (j + r() * .6) / B.k);
        const td = t.off(c.d, .5 + r() * .6, j * GOLD + r()); if (!B.droop) td.y = Math.max(td.y, .06); td.normalize();
        const tw = t.branch(c.p, td, .6 + r() * .7, .011, .005, j % 2 ? 4/* no wood of its own: its leaves hide it */ : 3, { segs: 2, wob: .25, trop: B.droop || -.04 });
        for (let q = 0; q < 4; q++) { const e = t.at(tw, .1 + q * .29); t.card(e.p, t.off(e.d, .3 + r() * .9, r() * 6.28).addScaledVector(UP, B.droop ? -.75 : -.14), (.8 + r() * .5) * B.size, r() < .5 ? 0 : 1); }
      }
      if (!empty) { const e = t.at(b, .97); t.card(e.p, e.d, 1.05 * B.size, 1); }
    }
  });
  t.white = B.white; return finish(t, 'broad');
}
function poplar(seed) {
  const t = new Tree(seed), r = t.r, H = 22;
  const trunk = t.branch(V(), UP, H * .95, .3, .025, 0, { segs: 12, wob: .025, trop: .02 });
  const n = 84;
  for (let i = 0; i < n; i++) {
    const f = .07 + .92 * i / n, a = t.at(trunk, f);
    const len = (4.2 * Math.pow(Math.sin(Math.PI * Math.min(1, .16 + f * .84)), .8) * .86 + .22) * (.75 + r() * .45);
    const b = t.branch(a.p, t.off(UP, .3 + r() * .2 + .1 * f, i * GOLD + r() * .6), len, a.r * .32 + .008, .008, i % 3 ? 2 : 1, { segs: 4, wob: .1, trop: .07 });
    for (let j = 0; j < 9; j++) { const e = t.at(b, .18 + .82 * (j + r() * .6) / 9); t.card(e.p, t.off(e.d, .2 + r() * .75, r() * 6.28), (.75 + r() * .45) * (1.08 - .6 * f * f), r() < .5 ? 0 : 1); }
  }
  return finish(t, 'poplar');
}
function pine(seed) {
  const t = new Tree(seed), r = t.r, H = 18, bare = .42 + r() * .16;
  const trunk = t.branch(V(), V((r() - .5) * .04, 1, (r() - .5) * .04), H * .96, .25, .035, 0, { segs: 12, wob: .022, trop: .015 });
  for (let i = 0; i < 9; i++) { const a = t.at(trunk, .16 + (bare - .16) * r()); t.branch(a.p, t.off(UP, 1.4 + r() * .4, r() * 6.28), .3 + r() * 1, .022, .006, 2, { segs: 2, wob: .3 }); }
  const n = 34;
  for (let i = 0; i < n; i++) {
    const f = bare + (.99 - bare) * i / n, a = t.at(trunk, f), g = (f - bare) / (1 - bare);
    if (r() < .1) continue;
    const len = (3.7 * Math.pow(1 - g, .55) * (.45 + .55 * Math.min(1, g * 4 + .35)) + .5) * (.6 + r() * .6);
    const b = t.branch(a.p, t.off(UP, 1.42 - .75 * g + (r() - .5) * .35, i * GOLD + r()), len, a.r * .36, .012, 1, { segs: 5, wob: .2, trop: .05 });
    const m = 3 + Math.round(len * 2.1);
    for (let j = 0; j < m; j++) {
      const c = t.at(b, .32 + .68 * (j + r() * .5) / m);
      const tw = t.branch(c.p, t.off(c.d, .55 + r() * .6, j * GOLD + r()), .5 + r() * .6, .014, .006, 3, { segs: 2, wob: .2, trop: .15 });
      for (let q = 0; q < 3; q++) { const e = t.at(tw, .3 + q * .33); t.card(e.p, t.off(e.d, .25 + r() * .8, r() * 6.28).addScaledVector(UP, .3), .6 + r() * .3, 2); }
    }
  }
  return finish(t, 'pine');
}
function spruce(seed) {
  const t = new Tree(seed), r = t.r, H = 17;
  const trunk = t.branch(V(), UP, H, .23, .012, 0, { segs: 10, wob: .008, trop: .02 });
  const whorls = 40;
  for (let i = 0; i < whorls; i++) {
    const f = .045 + .935 * Math.pow(i / whorls, .96), a = t.at(trunk, f), k = f > .9 ? 4 : 7, L0 = 2.35 * Math.pow(1 - f, .78) + .18;
    for (let j = 0; j < k; j++) {
      const len = L0 * (.62 + r() * .62), droop = 1.6 + .42 * (1 - f) - .85 * f * f + (r() - .5) * .34;
      const b = t.branch(a.p.clone().addScaledVector(UP, (r() - .5) * .3), t.off(UP, droop, j / k * 6.283 + i * 1.1 + r() * .5), len, .028 * (1 - f) + .006, .005, 1, { segs: 3, wob: .06, trop: .07 });
      const s = Math.min(len * .72, 1.5), m = len > 1.2 ? 3 : 2;
      for (let q = 0; q < m; q++) {
        const e = t.at(b, m === 1 ? .1 : .04 + (1 - s / len * .8) * q / (m - 1));
        t.card(e.p, e.d.clone().add(V((r() - .5) * .35, -.06, (r() - .5) * .35)), s * (.95 + r() * .25), 3, { aspect: .85, flat: q % 2 ? .25 : .8 });
      }
    }
  }
  t.card(V(0, H * .95, 0), UP, 1, 3, { aspect: .4 });
  return finish(t, 'spruce');
}

// Bushes: a few uneven clumps that grow into each other, with young shoots standing out of them; one smooth dome looks like a ball of moss. 4 low and dense, 9 loose, 13 tall (lilac, from TALL in
// src/city/treelist.js on) with leaves of their own size instead of a low bush blown up.
//   wide = half the width, foot = how high the outer clumps may begin, n = sprigs, size = length of one, rise = how steeply they stand, shoots = share of those that stand out, stems = bare ones at the foot
const BUSH = {
  4: { clumps: 5, wide: .6, foot: 0, n: 190, size: .34, rise: .5, shoots: .12, stems: 0 },
  9: { clumps: 4, wide: .56, foot: .05, n: 150, size: .38, rise: 1, shoots: .3, stems: 0 },
  13: { clumps: 9, wide: .44, foot: .34, n: 330, size: .2, rise: .8, shoots: .2, stems: 7 },
};
function shrub(seed) {
  const t = new Tree(seed), r = t.r, B = BUSH[seed] || BUSH[4], C = [];
  for (let i = 0; i < B.clumps; i++) { // the first one is the top of the bush, the others stand round it
    const a = i * GOLD + r(), far = B.wide * (i ? .38 + .24 * r() : .08), top = i ? .58 + .34 * r() : .95, foot = i ? B.foot * r() : 0;
    C.push({ c: V(Math.cos(a) * far, (top + foot) / 2 - .03, Math.sin(a) * far), s: V(B.wide * (i ? .38 + .2 * r() : .56), (top - foot) / 2 + .03, 0) }); C[i].s.z = C[i].s.x;
  }
  const inside = (p, own) => C.some(q => q !== own && V().subVectors(p, q.c).divide(q.s).length() < .82);
  for (let i = 0, k = 0; i < B.n && k < B.n * 9; k++) {
    const q = C[k % C.length], y = 1 - 1.75 * ((k * .7548777 + .13) % 1), a = k * .5698403 % 1 * 6.28319 + r() * .3, m = Math.sqrt(Math.max(0, 1 - y * y)), d = V(Math.cos(a) * m, y, Math.sin(a) * m);
    const deep = i % 5 === 4, shoot = !deep && y > -.1 && r() < B.shoots, p = d.clone().multiply(q.s).multiplyScalar(deep ? .35 : shoot ? .92 : .66 + r() * .2).add(q.c);
    if (p.y < .01 || !deep && inside(p, q)) continue; i++;
    const n = d.clone().divide(q.s).normalize(), up = n.clone().add(V(r() - .5, r() * .5 + (shoot ? B.rise + .5 : B.rise), r() - .5)).normalize(), right = V().crossVectors(up, V(r() - .5, r() - .5, r() - .5).addScaledVector(n, deep ? 0 : .55));
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0); const h = B.size * (.78 + r() * .44) * (shoot ? 1.12 : 1), low = Math.min(1, Math.max(0, p.y / .55));
    t.cards.push({ p, up, right: right.normalize(), w: h, h, tile: r() < .5 ? 0 : 1, rnd: r(), layer: 0, out: V(n.x + p.x * .8, n.y * .9 + .35, n.z + p.z * .8).normalize(), ao: deep ? .28 + .2 * low : Math.min(1, .44 + .4 * low + .2 * Math.max(0, n.y)) });
  }
  for (let i = 0; i < B.stems; i++) { const a = i * GOLD; t.branch(V(Math.cos(a) * .05, 0, Math.sin(a) * .05), t.off(UP, .12 + .3 * r(), a), .55, .012, .005, 3, { segs: 3, wob: .16, trop: .04 }); }
  return finish(t, 'shrub');
}

function finish(t, kind) {
  // crown metrics: soft normals and inner shading come from the position in the crown
  const box = new THREE.Box3(); for (const c of t.cards) box.expandByPoint(c.p);
  const lo = box.min.y, hi = box.max.y, bins = 10, rad = new Array(bins).fill(.3);
  const bin = y => Math.min(bins - 1, Math.max(0, Math.floor((y - lo) / (hi - lo) * bins)));
  const axis = V((box.min.x + box.max.x) / 2, (lo * .6 + hi * .4), (box.min.z + box.max.z) / 2);
  for (const c of t.cards) { const k = bin(c.p.y); rad[k] = Math.max(rad[k], Math.hypot(c.p.x - axis.x, c.p.z - axis.z)); }
  if (kind !== 'shrub') for (const c of t.cards) {
    const mid = c.p.clone().addScaledVector(c.up, c.h * .5), k = bin(c.p.y);
    const out = V(mid.x - axis.x, 0, mid.z - axis.z), q = Math.min(1, out.length() / (rad[k] + .4));
    const top = (mid.y - lo) / (hi - lo);
    c.out = kind === 'spruce' || kind === 'poplar'
      ? out.normalize().multiplyScalar(.9).addScaledVector(UP, .25 + .5 * top)
      : V((mid.x - axis.x), (mid.y - axis.y) * 1.1 + .6, (mid.z - axis.z));
    c.out.normalize();
    c.ao = Math.min(1, .34 + .5 * q * q + .34 * top * top + .1 * q);
  }
  // stable shuffle: a coarse level is a prefix of the fine one
  for (let i = t.cards.length - 1; i > 0; i--) { const j = t.r() * (i + 1) | 0; [t.cards[i], t.cards[j]] = [t.cards[j], t.cards[i]]; }
  t.H = Math.max(hi + .5, 1); t.kind = kind; return t;
}

/* ---------- geometry ---------- */
function foliage(t, count, grow, fine) {
  const n = Math.min(count, t.cards.length), pos = [], nor = [], uv = [], col = [], idx = [];
  const P = V(), N = V(), F = V();
  for (let i = 0; i < n; i++) {
    const c = t.cards[i], [u0, v0, u1, v1] = TILE(c.tile), w = c.w * grow, h = c.h * grow, base = pos.length / 3;
    F.crossVectors(c.right, c.up).normalize();
    // enlarged cards step back along the stem so the outline stays put
    const o = c.p.clone().addScaledVector(c.up, -(grow - 1) * c.h * .5), flip = c.rnd > .5, rows = fine ? HULL[c.tile].rows : HULL[c.tile].low;
    for (const [y, xl, xr] of rows) for (const e of [0, 1]) {
      const X = xl + (xr - xl) * e, x = flip ? 1 - X : X;
      P.copy(o).addScaledVector(c.right, (x - .5) * w).addScaledVector(c.up, y * h);
      if (fine) P.addScaledVector(F, (y > .1 && y < .9 ? .07 : -.05) * w - y * y * .1 * h);
      pos.push(P.x, P.y, P.z);
      N.copy(c.out).addScaledVector(c.right, (x - .5) * .7).addScaledVector(c.up, (y - .4) * .45).addScaledVector(F, (c.rnd - .5) * .5).normalize();
      nor.push(N.x, N.y, N.z);
      uv.push(u0 + (u1 - u0) * Math.min(1, Math.max(0, X)), v1 + (v0 - v1) * y);
      col.push(c.ao * (.84 + .16 * y), c.rnd, y); // shade, random, flutter weight
    }
    for (let r = 0; r < rows.length - 1; r++) { const A = base + r * 2; idx.push(A, A + 1, A + 3, A, A + 3, A + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aLeaf', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); return g;
}
function wood(t, sides, step, maxLevel) {
  const pos = [], nor = [], uv = [], col = [], idx = [], Q = V(), A = V(), B = V();
  for (const b of t.branches) {
    if (b.level > maxLevel) continue;
    const s = sides[b.level], st = step[b.level], rows = [];
    for (let i = 0; i < b.pts.length - 1; i += st) rows.push(i); rows.push(b.pts.length - 1);
    const base = pos.length / 3, wraps = Math.max(1, Math.round(b.rad[0] * 6.28 / .9)); let v = 0;
    rows.forEach((i, k) => {
      const p = b.pts[i], d = b.pts[Math.min(i + 1, b.pts.length - 1)].clone().sub(b.pts[Math.max(i - 1, 0)]).normalize();
      A.crossVectors(d, Math.abs(d.y) > .9 ? V(1, 0, 0) : UP).normalize(); B.crossVectors(d, A);
      if (k) v += p.distanceTo(b.pts[rows[k - 1]]) / 1.8;
      for (let j = 0; j <= s; j++) {
        const a = j / s * 6.2832; Q.copy(A).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
        let R = b.rad[i];
        if (!b.level && i === 0) R *= 1.45 + .2 * Math.sin(a * 5); // root flare
        else if (!b.level && p.y < 1.3) R *= 1.1;
        pos.push(p.x + Q.x * R, p.y + Q.y * R - (!b.level && !i ? .15 : 0), p.z + Q.z * R); nor.push(Q.x, Q.y, Q.z);
        uv.push(j / s * wraps, v);
        const h = p.y / t.H;
        if (t.kind === 'spruce') col.push(.2, .165, .135);
        else if (t.kind === 'pine') { const o = THREE.MathUtils.smoothstep(h, .55, .9); col.push(.34 + .2 * o, .31 + .005 * o, .28 - .1 * o); }
        else if (t.white && !b.level) { const l = 1.5 * (.55 + .45 * Math.abs(Math.sin(p.y * 2.3 + j * 1.7))) * (p.y < .7 ? .4 : 1); col.push(l, l * .985, l * .94); }
        else { const l = (b.level > 1 ? .3 : b.level ? .4 : .5) * (h > .4 ? .85 : 1); col.push(l, l * .94, l * .86); }
      }
      if (k) for (let j = 0; j < s; j++) { const x = base + (k - 1) * (s + 1) + j, y = x + s + 1; idx.push(x, x + 1, y, x + 1, y + 1, y); }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); return g;
}

/* ---------- materials ---------- */
const WIND = /* glsl */`
  uniform float uTime; uniform vec4 uWind; attribute vec4 iTint;
  vec2 treePos = vec2(0.0), treeDir = vec2(0.0);
  vec3 treeWind(vec3 p, float flutter, float rnd) {
    float ph = iTint.w * 6.283, k = p.y * p.y * 0.00085;
    vec2 dir = treeDir, perp = vec2(-dir.y, dir.x);
    float s = uWind.z, amp = 0.25 + 36.0 * s * s;
    // gusts run downwind across the city: trees along a lane lean over in turn, never against it
    float gust = 0.65 + 0.35 * sin(dot(treePos, uWind.xy) * 0.13 - uTime * 1.55 + ph * 0.25);
    p.xz += k * amp * (dir * (0.75 * gust + 0.28 * sin(uTime * 1.1 + ph))
      + perp * 0.22 * sin(uTime * 0.82 + ph * 1.7));
    float f = uTime * 3.1 + rnd * 40.0 + p.x * 1.3;
    p += flutter * 0.035 * (0.35 + 0.16 * amp) * vec3(sin(f), sin(f * 1.31), cos(f * 0.87));
    return p;
  }`;
const TREE_POS = /* glsl */`
  #ifdef USE_INSTANCING
    treePos = instanceMatrix[3].xz;
    treeDir = normalize(vec2(dot(uWind.xy, instanceMatrix[0].xz), dot(uWind.xy, instanceMatrix[2].xz)));
  #endif
  #ifdef USE_BATCHING
    treePos = batchingMatrix[3].xz;
    treeDir = normalize(vec2(dot(uWind.xy, batchingMatrix[0].xz), dot(uWind.xy, batchingMatrix[2].xz)));
  #endif`;
const FADE_V = /* glsl */`
  uniform vec2 uEye; varying float vDist;`;
const FADE_F = /* glsl */`
  uniform vec4 uBand; varying float vDist;
  // the next level is complete before the previous one starts to leave
  float lodFade() {
    float i = uBand.y > 0.0 ? smoothstep(uBand.x, mix(uBand.x, uBand.y, 0.5), vDist) : 1.0;
    return i * (1.0 - smoothstep(mix(uBand.z, uBand.w, 0.5), uBand.w, vDist));
  }`;
const DIST = `vDist = distance((modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz, uEye);`;

// far trunks and all leaves: plain diffuse with the sky as four constants; looks the same and costs a fraction of the standard material
const cheapSky = f => f.replace('#include <lights_fragment_maps>', 'irradiance += skyLight(inverseTransformDirection(normal, viewMatrix)) * (1.0 - 0.7 * uWx[10].w);').replace('#include <envmap_fragment>', '');
/** wash: trunks along the streets of Almaty are whitewashed up to the chest */
function barkMaterial(tex, uniforms, band, far, wash) {
  const m = far ? new THREE.MeshLambertMaterial({ map: tex.map, vertexColors: true, alphaToCoverage: true })
    : new THREE.MeshStandardMaterial({ map: tex.map, normalMap: small.on ? null : tex.normal, roughness: .95, vertexColors: true, alphaToCoverage: true });
  if (far) m.defines = { ONE_TAP_SHADOW: 1 };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms, { uBand: { value: band } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + WIND + FADE_V + (wash ? 'varying float vWash;' : ''))
      .replace('#include <begin_vertex>', `${TREE_POS}\nvec3 transformed = treeWind(position, 0.0, 0.0); ${DIST}${wash ? 'vWash = position.y * instanceMatrix[1].y + (step(0.4, fract(iTint.w * 13.7)) * step(instanceMatrix[3].y, 260.0) - 1.0) * -9.0;' : ''}`);
    if (far) { Object.assign(s.uniforms, ambient); s.fragmentShader = cheapSky(s.fragmentShader); }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + FADE_F + (far ? AMBIENT : '') + (wash ? 'varying float vWash;' : ''))
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a = lodFade(); if (diffuseColor.a < 0.02) discard;' + (wash ? 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.62, 0.59) * mix(1.0, 0.6, uWx[2].w) * (0.6 + 1.6 * dot(diffuseColor.rgb, vec3(0.33))), smoothstep(1.14, 1.06, vWash) * 0.85);' : ''));
  };
  m.customProgramCacheKey = () => 'tree-bark' + !!far + !!wash;
  return m;
}
function leafMaterial(map, uniforms, band) {
  const m = new THREE.MeshLambertMaterial({ map, alphaTest: .42, alphaToCoverage: true, side: THREE.DoubleSide });
  m.defines = { ONE_TAP_SHADOW: 1, SCATTER: '1.0' };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, ambient); s.fragmentShader = cheapSky(s.fragmentShader);
    Object.assign(s.uniforms, uniforms, { uBand: { value: band } });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>' + WIND + FADE_V + 'attribute vec3 aLeaf; varying vec3 vTint; varying float vShade, vLamp; uniform sampler2D tWx;')
      .replace('#include <begin_vertex>', /* glsl */`${TREE_POS}
        vec3 transformed = treeWind(position, aLeaf.z, aLeaf.y); ${DIST}
        vShade = aLeaf.x;
        // the street lamps, from the map of their light (weather-fx.js): one lookup a corner and only after dark
        vLamp = 0.0; if (uWx[1].y > 0.002) { vec3 w = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; float hg = w.y - uWx[7].z - dot(uWx[7].xy, w.xz);
          vec2 u = (w.xz - uWx[3].xy) * uWx[3].z, e = abs(u - 0.5); vLamp = textureLod(tWx, u, 0.0).g * uWx[3].w * smoothstep(0.5, 0.44, max(e.x, e.y)) * uWx[1].y * smoothstep(11.5, 5.0, hg) * (0.25 + 0.75 * aLeaf.x); }
        // clusters differ: some turned earlier than others
        float turn = smoothstep(0.62, 1.0, aLeaf.y) * uTurn;
        vTint = mix(wxSeason(iTint.rgb, fract(iTint.w * 3.7)), vec3(0.80, 0.56, 0.10), turn * 0.55 * uWx[7].w) * (0.82 + 0.36 * fract(aLeaf.y * 7.31));`)
      .replace('uniform float uTime;', 'uniform float uTime; uniform float uTurn;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>' + AMBIENT + FADE_F + `varying vec3 vTint; varying float vShade, vLamp;
        float comb(vec2 p) { vec2 c = floor(p / vec2(1.3, 6.0)); return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }`)
      .replace('#include <map_fragment>', /* glsl */`float fade = lodFade();
        #include <map_fragment>
        vec2 px = vMapUv * vec2(textureSize(map, 0));
        float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
        diffuseColor.a *= 1.0 + min(lod, 5.0) * 0.13; // keep crowns full in the distance
        if (uThin < 0.3) { // needles vanish in small mips: comb the clump again at pixel scale, slanted off the shoot
          float side = fract(vMapUv.x * 2.0) < 0.5 ? -0.7 : 0.7, l0 = floor(lod), k = smoothstep(0.6, 2.0, lod);
          vec2 q = vec2(px.x + px.y * side, px.y);
          float n = mix(comb(q / exp2(l0)), comb(q / exp2(l0 + 1.0)), lod - l0);
          diffuseColor.a += (n - 0.62) * 0.95 * k; diffuseColor.rgb *= mix(1.0, 0.62 + 0.85 * n, k);
        }
        diffuseColor.a *= fade;
        diffuseColor.rgb *= vTint * mix(0.74, 1.06, vShade); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15))), 0.24); // the dust of a dry August`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uWx[6].rgb * vLamp * 0.8;')
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''))
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= (0.95 + 0.5 * vShade) * vec3(1.04, 1.06, 0.84); // light that has come through other leaves
        #if NUM_SUN_LIGHTS > 0
          reflectedLight.indirectDiffuse += material.diffuseColor * sunLights[0].color * vec3(0.9, 1.0, 0.8) * (RECIPROCAL_PI * (uBand.y > 0.0 ? 0.10 : 0.17) * SCATTER * vShade * (0.3 + 0.7 * uThin)); // sun that has gone from leaf to leaf: the shade inside a full crown is green, not black
        #endif
        { float dark = 1.0 - 0.5 * smoothstep(0.0, 0.2, uWx[2].w); reflectedLight.indirectDiffuse *= dark; reflectedLight.directDiffuse *= dark; } // crowns are the darkest thing at night, not the palest`)
      .replace('#include <lights_lambert_pars_fragment>', /* glsl */`#include <lights_lambert_pars_fragment>
        void RE_Direct_Leaf(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight) {
          // the low warm sun would paint green leaves yellow, most of all against the light: in summer they keep their green
          IncidentLight sunL = directLight; sunL.color *= mix(vec3(0.86, 1.02, 1.0), vec3(1.0), uWx[7].w);
          RE_Direct_Lambert(sunL, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          float nl = dot(geometryNormal, directLight.direction);
          float wrap = saturate((nl + 0.55) / 1.55) - saturate(nl) * 0.65;
          float through = pow(saturate(dot(-directLight.direction, geometryViewDir)), 4.0);
          vec3 thin = pow(material.diffuseColor, vec3(0.8)) * mix(vec3(0.80, 0.94, 0.50), vec3(1.12, 1.05, 0.55), uWx[7].w);
          reflectedLight.directDiffuse += sunL.color * RECIPROCAL_PI * (material.diffuseColor * max(wrap, 0.0) * 0.55 + thin * uThin * (0.36 + 1.3 * through));
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Leaf`)
      .replace('uniform vec4 uBand;', 'uniform vec4 uBand; uniform float uThin;');
  };
  m.customProgramCacheKey = () => 'tree-leaf';
  return m;
}
function depthMaterial(map, uniforms) {
  const m = new THREE.MeshDepthMaterial({ map, alphaTest: map ? .42 : 0, side: map ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + WIND + (map ? 'attribute vec3 aLeaf;' : ''))
      .replace('#include <begin_vertex>', `${TREE_POS}\nvec3 transformed = treeWind(position, ${map ? 'aLeaf.z * smoothstep(.009, .02, projectionMatrix[0][0]) * .6, aLeaf.y' : '0.0, 0.0'});`); // leaves tremble by less than a texel of the far cascade: there it is only noise
  };
  if (map) { const o = m.onBeforeCompile; m.onBeforeCompile = s => { o(s); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        vec2 px = vMapUv * vec2(textureSize(map, 0));
        float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
        diffuseColor.a *= 1.0 + min(lod, 7.0) * 0.17; // small mips fall under alphaTest and crowns would lose their shadow`); }; }
  m.customProgramCacheKey = () => 'tree-depth' + !!map;
  return m;
}

/** the same leaves in a BatchedMesh (src/plants.js): place and random number come from its matrix, the distances of a level from the corner (aBand), aStone.x = 1 is a boulder: no light comes through it; aStone.y = 1 has flowers: what is not green there keeps its colour, without dust and without the green of the light in the leaves */
function batched(m) {
  const on = m.onBeforeCompile; m.onBeforeCompile = s => {
    on(s); s.vertexShader = s.vertexShader.replace('attribute vec4 iTint;', 'vec4 iTint; attribute vec4 aBand; attribute vec2 aStone; flat varying vec4 vBand; flat varying float vStone, vBloom;').replace('vec3 transformed = treeWind(', 'iTint = vec4(1.0, 1.0, 1.0, fract(dot(batchingMatrix[3].xz, vec2(0.37, 0.73)))); vBand = aBand; vStone = aStone.x; vBloom = aStone.y;\nvec3 transformed = treeWind(')
      .replace('wxSeason(iTint.rgb, fract(iTint.w * 3.7))', 'iTint.rgb').replaceAll('instanceMatrix', 'batchingMatrix');
    s.fragmentShader = s.fragmentShader.replace('uniform vec4 uBand;', 'flat varying vec4 vBand; flat varying float vStone, vBloom; float petal = 0.0;\n#define uBand vBand\n').replace('uniform float uThin;', 'uniform float uLeaf;\n#define uThin (uLeaf * (1.0 - vStone))\n').replace('if (uThin < 0.3)', 'if (false)').replace('max(wrap, 0.0) * 0.55', 'max(wrap, 0.0) * 0.55 * (1.0 - vStone)')
      .replace('diffuseColor.a *= fade;', 'diffuseColor.a *= fade; petal = vBloom * smoothstep(0.0, 0.03, max(diffuseColor.r, diffuseColor.b) - diffuseColor.g * 1.1);').replace('vec3(0.3, 0.55, 0.15))), 0.24)', 'vec3(0.3, 0.55, 0.15))), 0.24 * (1.0 - petal))')
      .replace('vec3(1.0), uWx[7].w)', 'vec3(1.0), max(uWx[7].w, petal))').replace('mix(vec3(0.80, 0.94, 0.50), vec3(1.12, 1.05, 0.55), uWx[7].w)', 'mix(mix(vec3(0.80, 0.94, 0.50), vec3(1.12, 1.05, 0.55), uWx[7].w), vec3(1.0, 0.9, 0.7), petal)');
    s.uniforms.uLeaf = s.uniforms.uThin;
  };
  m.customProgramCacheKey = () => 'tree-leaf-batch'; return m;
}

/* ---------- colour of one tree (linear albedo over a ~0.55 neutral leaf) ---------- */
function tint(kind, r, out, tone) {
  const mix = (a, b, t) => out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  const k = r(), t = r();
  if (kind === 'pine') return mix([.17, .235, .085], [.24, .285, .11], t);
  if (kind === 'spruce') return mix([.075, .14, .075], [.12, .185, .135], t);
  if (kind === 'shrub') return tone === 2 ? mix([.42, .1, .05], [.55, .2, .05], t) : tone === 1 ? mix([.42, .4, .07], [.6, .46, .07], t) : mix([.165, .255, .065], [.255, .35, .09], t);
  if (kind === 'poplar') return k < .5 ? mix([.24, .32, .06], [.42, .42, .07], t) : mix([.5, .43, .06], [.78, .55, .07], t);
  if (k < .5) return mix([.15, .235, .05], [.27, .33, .065], t);
  if (k < .78) return mix([.34, .36, .06], [.56, .46, .065], t);
  if (k < .94) return mix([.66, .47, .055], [.82, .53, .07], t);
  return mix([.7, .33, .05], [.62, .22, .045], t);
}

/* ---------- public ---------- */
const KINDS = {
  broad: { make: broad, seeds: [11, 23, 37, 58], bark: 0, turn: 1, thin: 1, lod: [[1e9, 1, 1], [400, 1.6, 0], [92, 2.95, 0], [32, 4.7, 0]] },
  poplar: { make: poplar, seeds: [5, 17], bark: 0, turn: 1, thin: 1, lod: [[1e9, 1, 1], [250, 1.6, 0], [66, 2.9, 0], [26, 4.4, 0]] },
  pine: { make: pine, seeds: [3, 14, 29], bark: 1, turn: 0, thin: .25, lod: [[1e9, 1, 1], [260, 1.6, 0], [66, 2.8, 0], [24, 4.4, 0]] },
  spruce: { make: spruce, seeds: [8, 21], bark: 1, turn: 0, thin: .15, lod: [[1e9, 1, 1], [300, 1.45, 0], [90, 2.3, 0], [36, 3.5, 0]] },
  shrub: { make: shrub, seeds: [4, 9, 13], bark: 0, turn: 0, thin: .8, lod: [[1e9, 1, 1], [84, 1.45, 0], [24, 2.3, 0], [10, 3.2, 0]], bands: [0, 0, 16, 22, 48, 60, 95, 110, 150, 175] },
};
const WOOD = [
  [{ 0: 11, 1: 6, 2: 3, 3: 3 }, { 0: 1, 1: 1, 2: 2, 3: 2 }, 3],
  [{ 0: 7, 1: 4, 2: 3 }, { 0: 2, 1: 3, 2: 5 }, 2],
  [{ 0: 4, 1: 3 }, { 0: 6, 1: 8 }, 1],
  [{ 0: 3 }, { 0: 12 }, 0],
];

/**
 * list: [{x, z, h, kind, seed}] in local metres.
 * opts: {base='./tex/', near=42, mid=150, band=14, shadowFar=260}
 * update(camera, time) — call every frame before rendering.
 */
export async function createTrees(list, opts = {}) {
  const { base = './tex/', near = 42, mid = 150, far = 290, band = 14, sun = sunDir } = opts;
  const shadowFar = CASCADES[1][1] + 45; // past the shadow range of the light, so nothing pops
  const load = async (n, srgb) => { if (small.on) return surface(base + n + '.avif', !!srgb); const t = new THREE.Texture(await picture(base + n + '.avif')); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const [atlas, m1, n1, m7, n7] = await Promise.all([makeAtlas(base), load('Bark001_Color', 1), small.on ? null : load('Bark001_NormalGL'), load('Bark007_Color', 1), small.on ? null : load('Bark007_NormalGL')]);
  const barks = [{ map: m1, normal: n1 }, { map: m7, normal: n7 }];
  const B0 = [0, 0, near, near + band, mid, mid + band * 2, far, far + band * 4, 1e6, 2e6];
  const vec = B => [0, 1, 2, 3].map(i => new THREE.Vector4(B[2 * i], B[2 * i + 1], B[2 * i + 2], B[2 * i + 3])), bands = vec(B0);
  const uTime = { value: 0 }, uEye = { value: new THREE.Vector2() }, uWind = { value: wind };
  const group = new THREE.Group(); group.name = 'trees';
  const barkMats = (b, bands, wash) => bands.map((v, i) => barkMaterial(barks[b], { uTime, uEye, uWind }, v, i > 1, wash));
  const barkStd = [barkMats(0, bands, true), barkMats(1, bands)];
  const depthLeaf = depthMaterial(atlas, { uTime, uWind }), depthWood = depthMaterial(null, { uTime, uWind });
  const stats = {}, protos = [], byKind = {};

  for (const [kind, K] of Object.entries(KINDS)) {
    const u = { uTime, uEye, uWind, uTurn: { value: K.turn }, uThin: { value: K.thin } };
    const kb = K.bands ? vec(K.bands) : bands, leafMats = kb.map(v => leafMaterial(atlas, u, v)), bm = K.bands ? barkMats(K.bark, kb) : barkStd[K.bark];
    byKind[kind] = K.seeds.map(seed => {
      const t = K.make(seed);
      const lods = K.lod.map(([n, grow, bend], i) => ({ leaf: foliage(t, n, grow, bend), bark: wood(t, WOOD[i][0], kind === 'spruce' ? { 0: 2 + i * 3, 1: 3 } : WOOD[i][1], kind === 'spruce' && i ? 0 : WOOD[i][2]) }));
      (stats[kind] ??= []).push(lods.map(l => (l.leaf.index.count + l.bark.index.count) / 3));
      const p = { H: t.H, lods, items: [], leafMats, barkMats: bm, bands: kb, kind };
      protos.push(p); return p;
    });
  }

  const col = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(), P = V(), E = new THREE.Euler();
  for (const d of [...list, ...shrubs]) {
    const r = rng((d.seed ?? (d.x * 73 + d.z * 179)) + 1), set = byKind[d.kind] || byKind.broad, p = set[r() * set.length | 0];
    const s = d.h / p.H, w = s * (.9 + r() * .22);
    E.set((r() - .5) * .05, r() * 6.283, (r() - .5) * .05);
    M.compose(P.set(d.x, 0, d.z), Q.setFromEuler(E), S.set(w, s, w));
    tint(d.kind, r, col, d.tone);
    p.items.push({ x: d.x, z: d.z, h: d.h, m: M.toArray(), c: [col.x, col.y, col.z, r()] });
  }

  const levels = [];
  for (const p of protos) {
    const cap = p.items.length; if (!cap) continue;
    p.sets = p.lods.map((g, L) => {
      const mat = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16), tin = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
      mat.setUsage(THREE.DynamicDrawUsage); tin.setUsage(THREE.DynamicDrawUsage);
      const set = { mat, tin, n: 0, meshes: [] };
      const add = (geo, material, depth) => {
        const gg = new THREE.BufferGeometry(); gg.index = geo.index; Object.assign(gg.attributes, geo.attributes); gg.setAttribute('iTint', tin);
        const mesh = new THREE.InstancedMesh(gg, material, 0); mesh.instanceMatrix = mat; mesh.frustumCulled = false; mesh.customDepthMaterial = depth;
        mesh.receiveShadow = true; mesh.castShadow = L > 0; group.add(mesh); set.meshes.push(mesh); return mesh;
      };
      const main = add(g.leaf, p.leafMats[L], depthLeaf); if (g.bark.index.count) add(g.bark, p.barkMats[L], depthWood);
      // nearest first: whatever a crown hides is never shaded
      main.renderOrder = -4 + L; if (set.meshes[1]) set.meshes[1].renderOrder = -5;
      // casters are always coarser than what is seen: level 1 in the near cascade, level 2 in the far one
      const small = p.kind === 'shrub', roles = [[], [[1, 0], [2, 1]], [[1, 0], [2, 1]], [[2, 0], [2, 1]]][Math.min(3, L + 1)];
      for (const m of set.meshes) m.castShadow = false;
      if (L < 3) for (const [k, cascade] of roles) {
        if (small && cascade) continue;
        for (const [geo, depth, mm] of [[p.lods[k].leaf, depthLeaf, p.leafMats[k]], [p.lods[k].bark, depthWood, p.barkMats[k]]]) {
          if (!geo.index.count) continue;
          const mesh = add(geo, mm, depth); set.meshes.pop(); mesh.castShadow = true; mesh.receiveShadow = false; mesh.renderOrder = 9;
          mesh.onBeforeShadow = (r, o, c, sc) => { mesh.count = (sc === sunShadow.s?._cameras[0]) === !cascade ? set.ns[cascade] : 0; };
          mesh.onAfterShadow = () => { mesh.count = 0; };
          (set.shadowOnly ??= []).push(mesh);
        }
      }
      return set;
    });
    levels.push(p);
  }

  for (const p of levels) for (const set of p.sets) { set.n = 0; set.ns = [0, 0]; }
  let tick = 0, half = 0; const lastE = new Float32Array(16);
  const inv = new THREE.Matrix4(), PV = new THREE.Matrix4(), fr = new THREE.Frustum(), sph = new THREE.Sphere(), eye = V();
  // where the shadow of a crown falls, per metre of height
  const sx = sun ? -sun.x / sun.y : 0, sz = sun ? -sun.z / sun.y : 0;
  function update(camera, time) {
    uTime.value = time;
    camera.updateMatrixWorld(); group.updateWorldMatrix(true, false);
    eye.setFromMatrixPosition(camera.matrixWorld); uEye.value.set(eye.x, eye.z);
    PV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(group.matrixWorld);
    fr.setFromProjectionMatrix(PV); inv.copy(group.matrixWorld).invert(); eye.applyMatrix4(inv);
    // selection runs on every other frame with some slack at the edges; a jump of the camera runs it at once
    const E = camera.matrixWorld.elements; let turn = 0; for (const i of [8, 9, 10]) turn += Math.abs(E[i] - lastE[i]);
    if (half++ % 2 && turn < .03 && Math.abs(E[12] - lastE[12]) + Math.abs(E[13] - lastE[13]) + Math.abs(E[14] - lastE[14]) < .8) return;
    half = 1; lastE.set(E);
    // reach of the near cascade: its far corner plus the longest shadow
    const tv = Math.tan(camera.fov * Math.PI / 360), nearCast = CASCADES[0][1] * Math.hypot(1, tv, tv * camera.aspect) + 40;
    tick++;
    levels.forEach((p, pi) => {
      const B = p.bands, last = B[3].w < 1e6 ? B[3].w : 1e9, reach = Math.min(last, shadowFar);
      for (const s of p.sets) { s.n = 0; s.ns[0] = s.ns[1] = 0; }
      const put = (s, it) => { const o = s.n * 16, m = it.m, A = s.mat.array; for (let i = 0; i < 16; i++) A[o + i] = m[i]; const q = s.n * 4, c = it.c, T = s.tin.array; T[q] = c[0]; T[q + 1] = c[1]; T[q + 2] = c[2]; T[q + 3] = c[3]; s.n++; };
      const items = p.items; for (let i = 0; i < items.length; i++) { const it = items[i], dx = it.x - eye.x, dz = it.z - eye.z; it.d = Math.sqrt(dx * dx + dz * dz); }
      // near to far: early depth rejection, and the casters of each cascade form a prefix
      if (tick < 3 || (tick + pi) % 4 === 0) p.items.sort((a, b) => a.d - b.d);
      for (let i = 0; i < items.length; i++) {
        const it = items[i], d = it.d, h = it.h; if (d > last) { if (d > last + 6) break; continue; } const slack = .4 + d * .03;
        sph.center.set(it.x, h * .55, it.z); sph.radius = h * .62 + slack;
        const seen = d < 12 || fr.intersectsSphere(sph); let c = 2;
        if (d < reach) { // the crown's shadow may lie in view while the tree does not
          if (!seen) { sph.center.set(it.x + sx * h * .62, 0, it.z + sz * h * .62); sph.radius = h * .72 + (d < nearCast ? slack : 3 + d * .045); if (!fr.intersectsSphere(sph)) continue; }
          c = d < nearCast ? 0 : 1;
        } else if (!seen) continue;
        for (let L = 0; L < 4; L++) if (d > B[L].x - 1 && d < B[L].w + 1) { const s = p.sets[L]; put(s, it); if (c < 2) { s.ns[1] = s.n; if (!c) s.ns[0] = s.n; } }
      }
      for (const s of p.sets) {
        for (const a of [s.mat, s.tin]) { a.clearUpdateRanges(); if (s.n) { a.addUpdateRange(0, s.n * a.itemSize); a.needsUpdate = true; } }
        for (const m of s.meshes) { m.count = s.n; m.visible = s.n > 0; }
        if (s.shadowOnly) for (const m of s.shadowOnly) { m.count = 0; m.visible = s.ns[1] > 0; }
      }
    });
  }
  /** leaves out of another picture in the light and the wind of these trees, for a BatchedMesh (src/plants.js) */
  const leaves = (map, kind) => ({ batch: batched(leafMaterial(map, { uTime, uEye, uWind, uTurn: { value: 0 }, uThin: { value: KINDS[kind].thin } }, null)) });
  /** what src/tree-pictures.js photographs: every shape except the bushes, all its leaves and the wood of level 1, and the material the pictures are lit with */
  const pictures = () => ({ atlas, uTime, light: leafMaterial(null, { uTime, uEye, uWind, uTurn: { value: 0 }, uThin: { value: 0 } }, new THREE.Vector4(mid, mid + band * 2, 1e6, 2e6)),
    forms: protos.filter(p => p.kind !== 'shrub').map(p => { const K = KINDS[p.kind]; return { leaf: p.lods[0].leaf, bark: p.lods[1].bark, map: barks[K.bark].map, thin: K.thin, turn: K.turn, wash: K.bark ? 0 : 1 }; }) });
  return { group, update, stats, atlas, leaves, pictures };
}
