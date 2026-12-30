/* node tools/places/blackshot.test.cjs: retry logic plus the dark measure on real pixels (needs playwright-core, NODE_PATH to it) */
const assert = require('assert');
const { shootWithRetry, darkShare } = require('./blackshot.cjs');

const run = async seq => {
  const logs = []; let calls = 0, waits = 0;
  const res = await shootWithRetry('t', async () => (calls++, seq[Math.min(calls - 1, seq.length - 1)]), async () => { waits++; }, (...a) => logs.push(a.join(' ')));
  return { res, calls, waits, logs };
};

(async () => {
  let r = await run([0.1]);
  assert.deepStrictEqual([r.res, r.calls, r.waits, r.logs.length], ['ok', 1, 0, 0]);
  r = await run([1, 0.2]);
  assert.deepStrictEqual([r.res, r.calls, r.waits], ['retried', 2, 1]);
  assert.match(r.logs[0], /shooting again/);
  r = await run([1, 0.99]);
  assert.deepStrictEqual([r.res, r.calls], ['black', 2]);
  assert.match(r.logs[1], /STILL BLACK/);
  console.log('retry logic ok');

  const { launch } = require('../browser.cjs');
  const b = await launch(); const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  try {
    await p.setContent('<body style="margin:0;background:#000">');
    const black = await darkShare(p, await p.screenshot());
    await p.setContent('<body style="margin:0;background:#8cf">');
    const lit = await darkShare(p, await p.screenshot());
    assert(black > 0.98 && lit < 0.02, `black=${black} lit=${lit}`);
    console.log('pixel measure ok', black, lit);
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exit(1); });
