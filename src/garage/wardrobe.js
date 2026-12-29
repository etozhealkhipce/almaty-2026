// What he wears: kits and helmets that come as files when they are chosen (public/people, public/bikes). await dress(hero, {kit, colour, helmet}, bones) puts everything on at once.
import { fetchKit } from '../hero-body.js'; import { read, makeMaterial } from './index.js';
/** colours of a kit: first, second, accent; the first ones go with the paints of the bicycle of the same kind */
export const KITS = {
  roadkit: { name: 'Шоссейная', colours: [{ name: 'Еловый и медь', c: ['#12594f', '#e4dfd2', '#d0713a'] }, { name: 'Белый и янтарь', c: ['#e9e7e0', '#23262b', '#e79a1f'] }, { name: 'Вишня и карбон', c: ['#8a1329', '#1c1e23', '#e9e7e2'] }] },
};
export const HELMETS = { road: { name: 'Шоссейный' } };
const files = new Map(), gear = f => { if (!files.has(f)) { const p = read(`./bikes/${f}.bin`, true).then(r => { const m = makeMaterial('gear', [0, 0, 0, 0]); return { geo: r.parts.all, material: m.material, paint: m.paint }; }); p.catch(() => files.delete(f)); files.set(f, p); } return files.get(f); };
const ink = c => ({ a: c[0], b: c[1], c: c[2] });
/** loads what is missing first, so that nothing half dressed is ever seen; kit 'own' and helmet 'own' = his everyday things */
export async function dress(hero, { kit = 'own', colour = 0, helmet = 'own' }, bones, still = () => true) {
  const K = KITS[kit], c = (K?.colours[colour] || K?.colours[0] || KITS.roadkit.colours[0]).c, [body, shoes, hat] = await Promise.all([K ? fetchKit(kit, bones) : null, K ? gear('shoes-road').catch(() => null) : null, HELMETS[helmet] ? gear('helmet-' + helmet) : null]);
  if (!still()) return false; if (body) body.dye(c); if (shoes) shoes.paint(0, ink(kit === 'roadkit' ? ['#e9e7e0', '#23262b', c[2]] : c)); if (hat) hat.paint(0, ink(c)); hero.wear({ body, hat, shoes }); return { body, shoes, hat };
}
