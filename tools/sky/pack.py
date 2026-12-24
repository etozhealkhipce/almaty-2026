"""Packs the photographed sky: python3 tools/sky/pack.py <sky.hdr, 2048 x 1024, see tools/fetch-assets.py> [public/tex]     needs numpy and Pillow 11.3 or newer
sky.bin   'ASKY', then 6 numbers of 16 bits: W, H of the whole picture, w, h of the small one, x, y, pw, ph of the piece round the sun (8 in all), then half floats, three to a pixel:
          the small picture (nothing in it brighter than CAP), then the piece round the sun as it was
sky.avif  the upper part of the big picture, as steps from the small one drawn large: 255 = four times brighter, 0 = a quarter. A smooth sky is one flat grey there, so eight bits show no bands.
          Under it a strip of known greys: a browser that hands out false pixels (protection against fingerprints) is found out by it, and the small picture has to do.
Reader: src/sky.js. The part below the horizon is never seen sharp, so it stays small."""
import os, sys
import numpy as np
from PIL import Image

CAP, w, h, TOP, STRIP, Q = 8, 128, 64, 560, 16, int(os.environ.get('Q', 90))


def read(p):
    b = open(p, 'rb').read()
    i = b.index(b'\n\n') + 2
    j = b.index(b'\n', i)
    _, H, _, W = b[i:j].split()
    H, W, k, out = int(H), int(W), j + 1, np.empty((int(H), 4, int(W)), np.uint8)
    for y in range(H):
        assert b[k] == 2 and b[k + 1] == 2
        k += 4
        for c in range(4):
            x = 0
            while x < W:
                n = b[k]
                if n > 128:
                    out[y, c, x:x + n - 128] = b[k + 1]
                    x, k = x + n - 128, k + 2
                else:
                    out[y, c, x:x + n] = np.frombuffer(b, np.uint8, n, k + 1)
                    x, k = x + n, k + 1 + n
    m = out.transpose(0, 2, 1).astype(np.float64)
    return m[..., :3] * np.exp2(m[..., 3:] - 136)


def large(s, W, H):
    """bilinear, round in x, held at the poles: the same sums as in src/sky.js"""
    u, v = (np.arange(W) + .5) * s.shape[1] / W - .5, (np.arange(H) + .5) * s.shape[0] / H - .5
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    f, g = (u - i)[None, :, None], (v - j)[:, None, None]
    n, m = s.shape[1], s.shape[0]
    a, b = s[np.clip(j, 0, m - 1)], s[np.clip(j + 1, 0, m - 1)]
    r = a * (1 - g) + b * g
    return r[:, i % n] * (1 - f) + r[:, (i + 1) % n] * f


src, out = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'public/tex'
c = np.maximum(read(src), 1e-4)
H, W = c.shape[:2]
small = np.minimum(c, CAP).reshape(h, H // h, w, W // w, 3).mean((1, 3)).astype(np.float16)
ys, xs = np.where(c.max(2) > CAP)
x, y = xs.min() - 2, ys.min() - 2
pw, ph = xs.max() + 3 - x, ys.max() + 3 - y
base = large(small.astype(np.float64), W, H)
step = np.clip(np.round(127.5 + 127.5 * np.log2(c / base) / 2), 0, 255).astype(np.uint8)[:TOP]
strip = np.repeat(np.repeat((np.arange(W // 128) * 255 // (W // 128 - 1)).astype(np.uint8), 128)[None, :, None], STRIP, 0).repeat(3, 2)
Image.fromarray(np.concatenate([step, strip])).save(os.path.join(out, 'sky.avif'), format='AVIF', quality=Q, subsampling='4:4:4', speed=3)
with open(os.path.join(out, 'sky.bin'), 'wb') as f:
    f.write(b'ASKY' + np.array([W, H, w, h, x, y, pw, ph], '<u2').tobytes() + small.astype('<f2').tobytes() + np.minimum(c[y:y + ph, x:x + pw], 65000).astype('<f2').tobytes())
d = np.asarray(Image.open(os.path.join(out, 'sky.avif')).convert('RGB')).astype(np.float64)[:TOP]
r = base.copy()
r[:TOP] *= np.exp2((d - 127.5) / 127.5 * 2)
r[y:y + ph, x:x + pw] = c[y:y + ph, x:x + pw]
e = np.abs(r / c - 1)[:TOP]
print('KB', [os.path.getsize(os.path.join(out, n)) // 1024 for n in ('sky.bin', 'sky.avif')], 'sun piece', x, y, pw, ph, 'error above the horizon: mean %.2f %%, 99 of 100 pixels under %.2f %%, worst %.0f %%' % (e.mean() * 100, np.percentile(e, 99) * 100, e.max() * 100))
