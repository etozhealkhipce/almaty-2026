// A small software renderer, so that people can be looked at without a browser or a graphics card:
//  const s = scene(w, h, {eye, to, fov}); s.mesh({pos, nor, uv, index, map, cut, tint}); await s.save('x.png')
import { sharp, THREE } from './glb.mjs';
const SUN = new THREE.Vector3(.5, .75, .6).normalize();
export function scene(W, H, { eye, to, fov = 20, bg = [150, 158, 168], floor = true, ss = 2, sun = SUN }) {
  const w = W * ss, h = H * ss, z = new Float32Array(w * h).fill(1e9), c = new Float32Array(w * h * 3); for (let i = 0; i < w * h; i++) c.set(bg.map(v => (v / 255) ** 2.2), i * 3);
  const cam = new THREE.PerspectiveCamera(fov, W / H, .05, 100); cam.position.set(...eye); cam.lookAt(...to); cam.updateMatrixWorld(); const VP = cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse), v = new THREE.Vector4();
  const lin = new Float32Array(256); for (let i = 0; i < 256; i++) lin[i] = (i / 255) ** 2.2;
  function mesh({ pos, nor, uv, index, map, cut, colour, alpha }) {
    const n = pos.length / 3, S = new Float32Array(n * 4); for (let i = 0; i < n; i++) { v.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], 1).applyMatrix4(VP); S.set([(v.x / v.w * .5 + .5) * w, (.5 - v.y / v.w * .5) * h, v.z / v.w, 1 / v.w], i * 4); }
    for (let t = 0; t < index.length; t += 3) { const a = index[t], b = index[t + 1], d = index[t + 2], ax = S[a * 4], ay = S[a * 4 + 1], bx = S[b * 4], by = S[b * 4 + 1], dx = S[d * 4], dy = S[d * 4 + 1], ar = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax); if (!ar || S[a * 4 + 3] < 0 || S[b * 4 + 3] < 0 || S[d * 4 + 3] < 0) continue;
      const x0 = Math.max(0, Math.floor(Math.min(ax, bx, dx))), x1 = Math.min(w - 1, Math.ceil(Math.max(ax, bx, dx))), y0 = Math.max(0, Math.floor(Math.min(ay, by, dy))), y1 = Math.min(h - 1, Math.ceil(Math.max(ay, by, dy)));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + .5, py = y + .5; let u1 = ((px - ax) * (dy - ay) - (py - ay) * (dx - ax)) / ar, u2 = ((bx - ax) * (py - ay) - (by - ay) * (px - ax)) / ar, u0 = 1 - u1 - u2; if (u0 < 0 || u1 < 0 || u2 < 0) continue;
        const k = y * w + x, zz = u0 * S[a * 4 + 2] + u1 * S[b * 4 + 2] + u2 * S[d * 4 + 2]; if (zz >= z[k]) continue; const q0 = u0 * S[a * 4 + 3], q1 = u1 * S[b * 4 + 3], q2 = u2 * S[d * 4 + 3], q = q0 + q1 + q2; u0 = q0 / q; u1 = q1 / q; u2 = q2 / q;
        let r = .5, g = .5, bl = .5; if (map) { let U = u0 * uv[a * 2] + u1 * uv[b * 2] + u2 * uv[d * 2], V = u0 * uv[a * 2 + 1] + u1 * uv[b * 2 + 1] + u2 * uv[d * 2 + 1]; U -= Math.floor(U); V -= Math.floor(V); const o = (Math.min(map.h - 1, V * map.h | 0) * map.w + Math.min(map.w - 1, U * map.w | 0)) * 4; if (cut && map.d[o + 3] < 128) continue; r = lin[map.d[o]]; g = lin[map.d[o + 1]]; bl = lin[map.d[o + 2]]; } if (colour) [r, g, bl] = colour(r, g, bl, a, b, d, u0, u1, u2);
        let nx = u0 * nor[a * 3] + u1 * nor[b * 3] + u2 * nor[d * 3], ny = u0 * nor[a * 3 + 1] + u1 * nor[b * 3 + 1] + u2 * nor[d * 3 + 1], nz = u0 * nor[a * 3 + 2] + u1 * nor[b * 3 + 2] + u2 * nor[d * 3 + 2]; const l = Math.hypot(nx, ny, nz) || 1; const e = 1.5 * Math.max(0, (nx * sun.x + ny * sun.y + nz * sun.z) / l) + .55 + .2 * ny / l;
        const o = alpha ? alpha(a) : 1; z[k] = zz; c[k * 3] += (r * e - c[k * 3]) * o; c[k * 3 + 1] += (g * e * .97 - c[k * 3 + 1]) * o; c[k * 3 + 2] += (bl * e * .95 - c[k * 3 + 2]) * o; } } }
  if (floor) { const s = 6, p = [], ix = []; for (let i = -s; i < s; i++) for (let j = -s; j < s; j++) { const o = p.length / 3; p.push(i, 0, j, i + 1, 0, j, i, 0, j + 1, i + 1, 0, j + 1); ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } mesh({ pos: p, nor: p.map((_, i) => i % 3 === 1 ? 1 : 0), index: ix, colour: (r, g, b, a) => ((a >> 2) + ((a >> 2) / 12 | 0)) & 1 ? [.2, .2, .2] : [.27, .27, .26] }); }
  const out = () => { const o = Buffer.alloc(w * h * 3); for (let i = 0; i < o.length; i++) o[i] = Math.min(255, Math.max(0, c[i]) ** (1 / 2.2) * 255); return sharp(o, { raw: { width: w, height: h, channels: 3 } }).resize(W, H, { kernel: 'cubic' }).png().toBuffer(); };
  return { mesh, out, save: async f => (await import('node:fs')).writeFileSync(f, await out()) };
}
/** pictures side by side: tiles = [{png, label}] */
export async function sheet(file, cols, w, h, tiles) { const cs = []; tiles.forEach((t, i) => { const left = i % cols * w, top = (i / cols | 0) * h; cs.push({ input: t.png, left, top }); if (t.label) cs.push({ input: Buffer.from(`<svg width="${w}" height="16"><text x="3" y="12" font-size="12" font-family="sans-serif" fill="#a00">${t.label}</text></svg>`), left, top }); });
  await sharp({ create: { width: cols * w, height: Math.ceil(tiles.length / cols) * h, channels: 3, background: '#777' } }).composite(cs).jpeg({ quality: 88 }).toFile(file); }
