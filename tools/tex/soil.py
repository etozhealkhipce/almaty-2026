"""The dry soil beside kerbs and slabs (src/edges-view.js): Brown Mud Dry of Poly Haven, by Rob Tuytel, CC0 1.0. Needs Pillow with AVIF and numpy.
  python tools/tex/soil.py <cache folder> [file=public/tex/BrownMudDry.avif] [px=256] [quality=45]
Writes public/tex/BrownMudDry.avif, 1.3 m wide: red the brightness (mean .5), green the height; the shader takes its bumps from the height, its colour from the place."""
import json, os, sys, urllib.request
import numpy as np
from PIL import Image
OUT, S, Q = (sys.argv[2:] + [None] * 3)[:3]
S, Q, OUT, UA = int(S or 256), int(Q or 45), OUT or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/tex/BrownMudDry.avif'), {'User-Agent': 'almaty-2026-assets/1.0'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
def pic(d, key):
    f = os.path.join(d, 'brown_mud_dry_' + key + '.png')
    if not os.path.exists(f):
        k = json.loads(get('https://api.polyhaven.com/files/brown_mud_dry'))[key]['1k']; open(f, 'wb').write(get(k['jpg' if 'jpg' in k else 'png']['url']))
    a = np.asarray(Image.open(f), float); a = a if a.ndim == 2 else a[..., :3] @ [.3, .6, .1]
    a = (a - a.min()) / (a.max() - a.min()); return np.asarray(Image.fromarray(a.astype('f4')).resize((S, S), Image.LANCZOS), float)
def flat(a, spread):
    """without its large swells, or the same clod would be seen again every 1.3 m"""
    f = np.fft.fft2(a); k = np.hypot(*np.meshgrid(np.fft.fftfreq(S, 1 / S), np.fft.fftfreq(S, 1 / S))); f[k < 3] *= .35; a = np.fft.ifft2(f).real; return np.clip(.5 + (a - a.mean()) / a.std() * spread, 0, 1)
if __name__ == '__main__':
    os.makedirs(sys.argv[1], exist_ok=True)
    c, h = flat(pic(sys.argv[1], 'Diffuse'), .16), flat(pic(sys.argv[1], 'Displacement'), .18)
    Image.fromarray((np.dstack([c, h, c]) * 255 + .5).astype('u1')).save(OUT, **({'quality': Q, 'subsampling': '4:4:4'} if OUT.endswith('avif') else {})); print(os.path.getsize(OUT))
