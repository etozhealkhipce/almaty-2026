// The baked motion capture (tools/bake-clips.mjs, public/anim/clips.bin): sampled straight into the hero's pose numbers,
// so clips blend with the written poses and go through the same IK.
export const CLIPS = { ready: false, by: { __proto__: null }, list: [] };
import { print } from './print.js';
let loading = null;
export function loadClips(F, url = './anim/clips.bin') {
  return loading ??= (async () => {
    try {
      const res = await fetch(print(url)); if (!res.ok) throw new Error(url + ' ' + res.status);
      const buf = await res.arrayBuffer(), n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
      const data = new Int16Array(buf, 4 + n); let at = 0;
      const map = []; for (const [field, w] of head.fields) for (let c = 0; c < w; c++) map.push(F[field] + c);
      for (const h of head.clips) { const c = { ...h, at, dur: (h.loop ? h.n : h.n - 1) / head.fps }; CLIPS.list.push(c); CLIPS.by[c.name] ??= c; at += c.n * head.width; }
      Object.assign(CLIPS, { data, map: Int16Array.from(map), width: head.width, k: 1 / head.scale, rootK: 1 / (head.root || 1), fields: head.fields, fps: head.fps, ready: true });
    } catch (e) { console.warn('clips', e.message); }                  // the written poses stay in use
  })();
}
/** writes the clip at time t (seconds, wrapped or clamped) into pose p; returns the feet on the ground as bits 1 = left, 2 = right. No allocations. */
export function sample(name, t, p) {
  const c = CLIPS.by[name], { data, map, width, k } = CLIPS;
  let f = t * CLIPS.fps;
  if (c.loop) { f %= c.n; if (f < 0) f += c.n; } else f = f < 0 ? 0 : f > c.n - 1 ? c.n - 1 : f;
  const i = f | 0, u = f - i, a = c.at + i * width, b = c.at + (c.loop ? (i + 1) % c.n : Math.min(c.n - 1, i + 1)) * width;
  for (let q = 0; q < map.length; q++) p[map[q]] = (data[a + q] + (data[b + q] - data[a + q]) * u) * k;
  return data[(u < .5 ? a : b) + width - 1];
}
