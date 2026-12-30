// node tools/city/start.mjs [ok|gone|mute] : does the start of a phone come to its end, without a browser. gone: the file of the tile worker is missing (the site was updated meanwhile); mute: the first one never answers. gone has to open the page anew, the others have to start.
import { install } from '../speed/host.mjs';
const how = process.argv[2] || 'ok'; install('?gfx=phone&lang=ru'); document.documentElement.lang = 'ru';
if (how !== 'ok') { const Real = globalThis.Worker;
  let n = 0; globalThis.Worker = function (url, o) { if (!url.pathname.endsWith('/city/worker.js') || how === 'mute' && n++) return new Real(url, o);
    return { postMessage() {}, terminate() {}, set onerror(f) { if (how === 'gone') setTimeout(() => f({ message: '404' }), 50); } }; }; }
addEventListener('city:gone', e => console.error('gone:', e.detail)); globalThis.location.reload = () => { console.log(how + ': the page opens anew'); process.exit(how === 'gone' ? 0 : 1); };
const t = performance.now(); let last = 0; addEventListener('load:progress', e => { last = e.detail; });
setTimeout(() => { console.error(`${how}: stuck at ${Math.round(last * 100)}%`); process.exit(1); }, 170e3);
await import('../../src/main.js'); if (!globalThis.__g) throw Error('no game');
console.log(`${how}: started, ${Math.round(last * 100)}%, ${((performance.now() - t) / 1000).toFixed(1)} s`); process.exit(0);
