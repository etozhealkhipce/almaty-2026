"""The sixteen surfaces of the landmarks (src/landmarks/material.js), from ambientCG, CC0 1.0. Needs Pillow and numpy.
  python tools/places/textures.py <cache folder for the zips>
Writes public/places/surf-c.webp (colour, divided by its own mean, so that the colour of a wall comes from the model) and
public/places/surf-n.webp (red, green: normal; blue: roughness). Layers stand one under the other, 512 px each."""
import io, os, sys, zipfile, urllib.request
import numpy as np
from PIL import Image
LAYERS = ['PaintedPlaster017', 'PaintedPlaster006', 'Bricks101', 'Concrete034', 'Concrete030', 'Travertine009', 'Granite002A', 'Marble012',
          'Concrete016', 'CorrugatedSteel007A', 'Asphalt014', 'RoofingTiles006', 'WoodSiding008', 'PavingStones128', 'Rust004', 'Bricks076A']
S = 512
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/places/')


def fetch(a, d):
    f = os.path.join(d, a + '.zip')
    if not os.path.exists(f):
        r = urllib.request.Request('https://ambientcg.com/get?file=%s_1K-JPG.zip' % a, headers={'User-Agent': 'almaty-2026-assets/1.0'})
        open(f, 'wb').write(urllib.request.urlopen(r, timeout=120).read())
    return zipfile.ZipFile(f)


def pic(z, key):
    n = [x for x in z.namelist() if x.endswith(key + '.jpg')]
    return np.asarray(Image.open(io.BytesIO(z.read(n[0]))).convert('RGB').resize((S, S), Image.LANCZOS), float) / 255 if n else None


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(sys.argv[1], exist_ok=True)
    C, N = [], []
    for a in LAYERS:
        z = fetch(a, sys.argv[1])
        c, n, r = pic(z, '_Color'), pic(z, '_NormalGL'), pic(z, '_Roughness')
        lin = c ** 2.2
        m = lin.reshape(-1, 3).mean(0)
        k = lin / m
        # half of the colour differences stay, the light and dark ones all: the tint of the model decides the colour
        g = k.mean(2, keepdims=True)
        k = g + (k - g) * .6
        C.append(np.clip(k * .5, 0, 1) ** (1 / 2.2))
        N.append(np.dstack([n[..., 0], n[..., 1], r[..., 0] if r is not None else np.full((S, S), .8)]))
        print(a, 'mean', np.round(m, 3), 'rough', round(float(N[-1][..., 2].mean()), 2), 'contrast', round(float(g.std()), 3))
    for f, L, q in (('surf-c.webp', C, 70), ('surf-n.webp', N, 70)):
        Image.fromarray((np.concatenate(L) * 255 + .5).astype(np.uint8)).save(OUT + f, quality=q, method=6)
        print(f, os.path.getsize(OUT + f))
