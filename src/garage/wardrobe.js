// What he wears: kits, shoes and helmets that come as files when they are chosen (public/people, public/bikes). const c = await clothes(look, bones); c.on(hero) puts everything on at once.
import { fetchKit } from '../hero-body.js'; import { read, makeMaterial } from './index.js'; import { KITS } from './catalog.js';
const files = new Map(), gear = f => { if (!files.has(f)) { const p = read(`./bikes/${f}.bin`, true).then(r => { const m = makeMaterial('gear', [0, 0, 0, 0]); return { geo: r.parts.all, material: m.material, paint: m.paint }; }); p.catch(() => files.delete(f)); files.set(f, p); } return files.get(f); };
const ink = c => ({ a: c[0], b: c[1], c: c[2] });
/** kit 'own' and helmet 'own' = his everyday things. Everything is there before anything is changed */
export async function clothes({ kit, colour, helmet }, bones) {
  const K = KITS[kit].colours && KITS[kit], c = (K || KITS.roadkit).colours[colour]?.c || KITS.roadkit.colours[0].c, [body, shoes, hat] = await Promise.all([K ? fetchKit(kit, bones) : null, K ? gear('shoes-' + K.shoes) : null, helmet !== 'own' ? gear('helmet-' + helmet) : null]);
  return { parts: [body, shoes, hat].filter(Boolean), on(hero) { body?.dye(c); shoes?.paint(0, ink(K.shoes === 'road' ? ['#e9e7e0', '#23262b', c[2]] : c)); hat?.paint(0, ink(c)); hero.wear({ body, hat, shoes }); } };
}
