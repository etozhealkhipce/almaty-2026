/* Screenshot with one retry when the frame is black (lost context, bad tile join). */
const LIMIT = 0.98;

/* share of near-black pixels in a PNG buffer, measured inside the page */
const darkShare = (p, buf) => p.evaluate(async b => {
  const im = await createImageBitmap(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: 'image/png' }));
  const w = Math.min(im.width, 160), h = Math.min(im.height, 90);
  const c = new OffscreenCanvas(w, h), x = c.getContext('2d');
  x.drawImage(im, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 12) n++;
  return n / (w * h);
}, buf.toString('base64')).catch(() => 0);

/* returns 'ok' | 'retried' | 'black'; shoot() takes the screenshot and returns its dark share */
async function shootWithRetry(name, shoot, wait, log = console.log) {
  if (await shoot() <= LIMIT) return 'ok';
  log(name, 'black frame, shooting again');
  await wait(1500);
  if (await shoot() <= LIMIT) return 'retried';
  log(name, 'STILL BLACK');
  return 'black';
}

module.exports = { darkShare, shootWithRetry, LIMIT };
