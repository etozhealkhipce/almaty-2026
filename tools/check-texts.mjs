// Run with node tools/check-texts.mjs. Check the dictionaries, not t(): it falls back to Russian.
import { readFileSync, readdirSync } from 'node:fs';
import { parseSync, Visitor } from 'vite';
import { KK, EN } from '../src/i18n.js';
import { CREDITS } from '../src/credits.js';
import { GROUPS, PLACES } from '../src/places-list.js';

let checked = 0, missing = 0;
function check(where, ru, kk, en) {
  if (typeof ru !== 'string' || !/[а-яё]/i.test(ru)) return;
  checked++;
  const absent = [];
  if (typeof kk !== 'string' || !kk.trim()) absent.push('kk');
  if (typeof en !== 'string' || !en.trim()) absent.push('en');
  if (!absent.length) return;
  console.error(`${where}: нет ${absent.join(', ')}: ${JSON.stringify(ru)}`);
  missing++;
}

// Names and licence details stay in the original language. Both descriptions need their own translations.
for (const q of CREDITS) {
  check(`src/credits.js (${q.title}, what)`, q.what, q.kk?.[0], q.en?.[0]);
  check(`src/credits.js (${q.title}, changes)`, q.changes, q.kk?.[1], q.en?.[1]);
}
for (const p of PLACES) {
  check(`src/places-list.js (${p.id}, name)`, p.name, p.kk?.[0], p.en?.[0]);
  check(`src/places-list.js (${p.id}, note)`, p.note, p.kk?.[1], p.en?.[1]);
}
for (const key of GROUPS) check('src/places-list.js (GROUPS)', key, KK[key], EN[key]);

// Parse JS so comments, regexes and quotes inside a string cannot turn into keys.
// Keys also occur outside t(), e.g. in control lists, weather choices and bus messages.
function text(node) {
  if (node?.type === 'Literal') return node.value;
  if (node?.type === 'TemplateLiteral') return node.quasis.map(q => q.value.cooked).join('${…}');
}
function scan(file) {
  const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  const { program, errors } = parseSync(file, source);
  if (errors.length) throw new Error(`${file}: ${errors[0].message}`);
  const where = node => `${file}:${source.slice(0, node.start).split('\n').length}`;
  const inline = new WeakSet();
  function key(node) {
    const ru = text(node);
    if (!inline.has(node) && typeof ru === 'string' && /[а-яё]/i.test(ru)) check(where(node), ru, KK[ru], EN[ru]);
  }
  new Visitor({
    CallExpression({ callee, arguments: args }) {
      if (callee.name === 'say3') {
        args.forEach(a => inline.add(a));
        check(where(callee), ...args.map(text));
      }
      // Font coverage samples and console diagnostics are never displayed.
      if (callee.object?.name === 'console' || (callee.object?.property?.name === 'fonts' && callee.property?.name === 'load')) {
        args.forEach(a => inline.add(a));
      }
    },
    Literal: key,
    TemplateLiteral: key,
  }).visit(program);
}
for (const file of ['main.js', 'app.js', 'place.js', 'garage/catalog.js']) scan('src/' + file);
for (const file of readdirSync(new URL('../src/ui/', import.meta.url), { recursive: true }).sort()) {
  if (/\.m?js$/.test(file)) scan('src/ui/' + file);
}
console.log(`Проверено строк: ${checked}. Без перевода: ${missing}.`);
if (missing) process.exitCode = 1;
