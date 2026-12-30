// What can be chosen in the menu: small and always there; models, cloth and materials come only with a choice (index.js, wardrobe.js). Names are keys of src/i18n.js.
/** kinds of the menu; kit, helmet: what the bicycle proposes. A kind needs a row in src/bikes.js and src/fit.js and, but for the classic one, a file made by tools/bikes */
export const BIKES = { bike: { name: 'Классический', kit: 'own', helmet: 'own' }, road: { name: 'Шоссейный', kit: 'roadkit', helmet: 'road' }, tt: { name: 'Разделочный', kit: 'ttkit', helmet: 'tt' } };
/** a, b, c = the three colours of the pattern (null: bare carbon), metal of a, tape, wall of the tyre, bottle */
export const PAINTS = {
  road: [
    { name: 'Еловый и медь', a: '#0f4a42', metal: .55, b: null, c: '#d0713a', tape: '#16181a', wall: '#1b1a1b', bottle: '#d9dcdc' },
    { name: 'Белый и янтарь', a: '#e8e6df', metal: .05, b: null, c: '#e79a1f', tape: '#ecebe6', wall: '#a87f55', bottle: '#cfd4d8' },
    { name: 'Карбон и вишня', a: null, metal: .3, b: '#7c1024', c: '#e9e7e2', tape: '#16181a', wall: '#1b1a1b', bottle: '#c4c9ce' },
  ],
  tt: [
    { name: 'Синий и коралл', a: '#17337c', metal: .55, b: null, c: '#ff7350', wall: '#1b1a1b', bottle: '#17337c' },
    { name: 'Жемчуг и бирюза', a: '#e6e5e1', metal: .12, b: '#0d6d75', metalB: .5, c: '#17191d', wall: '#1b1a1b', bottle: '#e6e5e1' },
    { name: 'Карбон и лайм', a: null, metal: .3, b: '#1a1d21', metalB: .4, c: '#c3dc3c', wall: '#1b1a1b', bottle: '#1a1d21' },
  ],
};
/** colours of a kit: first, second, accent; in the order of the paints of its bicycle */
export const KITS = {
  own: { name: 'Обычная' },
  roadkit: { name: 'Шоссейная', shoes: 'road', colours: [{ name: 'Еловый и медь', c: ['#12594f', '#e4dfd2', '#d0713a'] }, { name: 'Белый и янтарь', c: ['#e9e7e0', '#23262b', '#e79a1f'] }, { name: 'Карбон и вишня', c: ['#8a1329', '#1c1e23', '#e9e7e2'] }] },
  ttkit: { name: 'Комбинезон', shoes: 'tt', colours: [{ name: 'Синий и коралл', c: ['#1b3b8c', '#141a2c', '#ff7350'] }, { name: 'Жемчуг и бирюза', c: ['#e6e5e1', '#0f7680', '#17191d'] }, { name: 'Карбон и лайм', c: ['#1f2227', '#2c3036', '#c3dc3c'] }] },
};
export const HELMETS = { own: { name: 'Городской' }, road: { name: 'С очками' }, tt: { name: 'С визором' } };
/** what the hero is built with, before any file has come */
export const BASE = { bike: 'bike', paint: 0, kit: 'own', colour: 0, helmet: 'own', v: 2 };
/** what a new player gets: the white road bicycle and its white kit */
export const FIRST = { bike: 'road', paint: 1, kit: 'roadkit', colour: 1, helmet: 'road', v: 2 };
/** a saved choice, with anything unknown put right. Without `v` it is older than the white first choice: the old first one was nobody's choice and gives way */
export function sane(o) { const s = o && typeof o === 'object' ? o : null, l = !s || !s.v && Object.keys(BASE).every(k => k === 'v' || (s[k] ?? BASE[k]) === BASE[k]) ? { ...FIRST } : { ...BASE, ...s }, has = (t, k) => typeof k === 'string' && Object.hasOwn(t, k), at = (a, i) => (a && Number.isInteger(i) && i >= 0 && i < a.length ? i : 0); if (!has(BIKES, l.bike)) l.bike = 'bike'; if (!has(KITS, l.kit)) l.kit = 'own'; if (!has(HELMETS, l.helmet)) l.helmet = 'own'; return { bike: l.bike, paint: at(PAINTS[l.bike], l.paint), kit: l.kit, colour: at(KITS[l.kit].colours, l.colour), helmet: l.helmet, v: 2 }; }
