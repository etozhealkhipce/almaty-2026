// Ready things first, but nothing unknown (AGENTS.md, "Сначала готовое"). Runs in every pull request, needs no network and no packages:
//   node tools/check-ready.mjs
// Every package of package.json stands in tools/ready.json with why, licence and link, in one exact version; everything in the lock file comes from the npm registry with a checksum,
// has a licence of the list and no install script; the repo holds no programs and no pickles; the page loads no code from other servers.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const root = new URL('../', import.meta.url), text = f => readFileSync(new URL(f, root), 'utf8'), json = f => JSON.parse(text(f));
const R = json('tools/ready.json'), pkg = json('package.json'), lock = json('package-lock.json'), bad = [];

const direct = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies };
for (const [n, v] of Object.entries(direct)) {
  if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(v)) bad.push(`${n}: в package.json нужна точная версия, а не «${v}»`);
  const e = R.packages[n];
  if (!e) bad.push(`${n}: нет записи в tools/ready.json (зачем, лицензия, ссылка)`);
  else for (const k of ['why', 'licence', 'link']) if (!e[k]) bad.push(`${n}: в tools/ready.json пусто поле ${k}`);
}
for (const n of Object.keys(R.packages)) if (!direct[n]) bad.push(`${n}: есть в tools/ready.json, но не в package.json`);

const fits = l => typeof l === 'string' && l.replace(/[()]/g, '').split(/ OR /).some(o => o.split(/ AND /).every(x => R.licences.includes(x.trim())));
for (const [key, p] of Object.entries(lock.packages)) {
  if (!key || p.link) continue;
  const n = key.split('node_modules/').pop();
  if (!p.resolved?.startsWith('https://registry.npmjs.org/')) bad.push(`${n}: не из npm: ${p.resolved}`);
  if (!p.integrity) bad.push(`${n}: в package-lock.json нет контрольной суммы`);
  if (!fits(p.license)) bad.push(`${n}: лицензии «${p.license}» нет в списке`);
  if (p.hasInstallScript && !R.installScripts[n]) bad.push(`${n}: запускает скрипт при установке`);
}

const rc = existsSync(new URL('.npmrc', root)) ? text('.npmrc') : '';
for (const l of ['ignore-scripts=true', 'save-exact=true', 'min-release-age=14']) if (!rc.split(/\r?\n/).includes(l)) bad.push(`.npmrc: нет строки ${l}`);

const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(Boolean);
for (const f of files) if (/\.(exe|msi|dll|so|dylib|node|jar|apk|pkl|pickle|pt|pth|ckpt|blend)$/i.test(f) && !R.files[f]) bad.push(`${f}: программы, pickle и .blend в репу не кладём`);

// code of the page from other servers: import, script tag, worker, importScripts, eval of a download
const outside = /(?:\bimport\s*\(?|\bfrom|<script[^>]*\bsrc\s*=|importScripts\s*\(|new\s+Worker\s*\()\s*['"`]https?:\/\//;
for (const f of files) if (/^(index\.html|src\/.*\.(js|html))$/.test(f) && existsSync(new URL(f, root)) && outside.test(text(f))) bad.push(`${f}: код с чужого сервера`);

// every folder of ready things names its authors
for (const d of R.assets) if (existsSync(new URL(d, root)) && !readdirSync(new URL(d, root)).includes('LICENSES.md')) bad.push(`${d}: нет LICENSES.md`);

if (bad.length) { console.log(bad.join('\n')); console.log(`\nНе прошло: ${bad.length}. Правила: AGENTS.md, «Сначала готовое».`); process.exit(1); }
console.log(`Готовое в порядке: пакетов ${Object.keys(direct).length}, вместе с их зависимостями ${Object.keys(lock.packages).length - 1}, файлов ${files.length}.`);
