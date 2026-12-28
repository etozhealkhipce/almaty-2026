"""The mountains on the horizon: Terrain Tiles -> public/mountains.bin (read by src/mountains.js).

    python tools/mountains.py          # numpy and Pillow; about 400 tiles go to $CITY_CACHE/ridge, a minute

A fan of heights round the cathedral: columns by the angle (STEP degrees towards the mountains, two degrees over the steppe), rings by the
distance out to 52 km, so that Talgar (35 km) and what stands behind it is there. Prints how far the outline of the ridge is from the full elevation
data as seen from Republic Square, Al-Farabi and Dostyk. Elevation: Terrain Tiles, AWS open data, see tools/city/README.md."""
import gzip, math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

LA, LO = 43.2588, 76.9532; KX = 111320 * math.cos(math.radians(LA)); KZ = 110574; BASE = 804.0751569407972; EARTH = 2 * 6371000 * 1.15
CACHE = os.path.join(os.environ.get('CITY_CACHE', 'data'), 'ridge')
Z12 = (12, 2914, 2931, 1499, 1511); Z11 = (11, 1455, 1467, 745, 757)
STEP = .15625  # 16 pieces of 80 columns, see src/mountains.js
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'mountains.bin')

def mosaic(z, x0, x1, y0, y1):
    os.makedirs(CACHE, exist_ok=True); jobs = [(z, x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]; name = lambda t: f'{CACHE}/{t[0]}_{t[1]}_{t[2]}.png'
    def get(t):
        if not os.path.exists(name(t)): urllib.request.urlretrieve('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png' % t, name(t))
    with ThreadPoolExecutor(8) as ex: list(ex.map(get, jobs))
    a = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    for t in jobs:
        p = np.asarray(Image.open(name(t)).convert('RGB')).astype(np.float32); j, i = (t[2] - y0) * 256, (t[1] - x0) * 256
        a[j:j + 256, i:i + 256] = p[..., 0] * 256 + p[..., 1] + p[..., 2] / 256 - 32768
    # single wrong samples stand hundreds of metres out of their neighbours
    n = (np.roll(a, 2, 0) + np.roll(a, -2, 0) + np.roll(a, 2, 1) + np.roll(a, -2, 1)) / 4; bad = np.abs(a - n) > 500; a[bad] = n[bad]
    return z, x0, y0, a

def sample(m, lat, lon):
    z, x0, y0, a = m; n = 2 ** z
    u = ((lon + 180) / 360 * n - x0) * 256 - .5; v = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - y0) * 256 - .5
    ok = (u >= 0) & (v >= 0) & (u < a.shape[1] - 1) & (v < a.shape[0] - 1); u = np.clip(u, 0, a.shape[1] - 1.01); v = np.clip(v, 0, a.shape[0] - 1.01)
    i, j = u.astype(int), v.astype(int); f, g = u - i, v - j
    return np.where(ok, (a[j, i] * (1 - f) + a[j, i + 1] * f) * (1 - g) + (a[j + 1, i] * (1 - f) + a[j + 1, i + 1] * f) * g, np.nan)

def outline(h, lat, lon, eye, az, ground):
    """elevation angle of the skyline; h(x,z) = metres above the city, the bend of the earth round the cathedral taken off; ground: the same for the place itself"""
    X, Zs = (lon - LO) * KX, (LA - lat) * KZ; r = np.arange(2000, 60000, 30.); e = float(ground(np.array([X]), np.array([Zs]))[0]) + eye; o = []
    for a in np.radians(az):
        q = np.degrees(np.arctan2(h(X + np.sin(a) * r, Zs - np.cos(a) * r) - e, r)); o.append(np.nanmax(q))
    return np.array(o)

def main():
    M = mosaic(*Z12), mosaic(*Z11)
    def real(x, z):
        lat, lon = LA - z / KZ, LO + x / KX; a = sample(M[0], lat, lon); return np.where(np.isnan(a), sample(M[1], lat, lon), a) - BASE - (x * x + z * z) / EARTH
    # angle 0 = south, positive = east, as x = sin, z = cos
    south = np.arange(-640, 641) * STEP; north = np.arange(1, 80) * 2. + 100; ang = np.radians(np.concatenate([south, north])); NA = len(ang)
    ring = np.concatenate([np.geomspace(900, 6000, 25)[:-1], np.arange(6000, 26000, 125.), np.arange(26000, 52001, 260.)]); NR = len(ring)
    if NR % 2 == 0: ring = ring[:-1]; NR -= 1
    dr = np.gradient(ring); da = np.where(np.arange(NA) < len(south), math.radians(STEP), math.radians(2)); s = []
    for u in (-1 / 3, 0, 1 / 3):
        for v in (-1 / 3, 0, 1 / 3):
            R, A = np.meshgrid(ring + dr * u, ang + da * v, indexing='ij'); s.append(real(np.sin(A) * R, np.cos(A) * R))
    s = np.stack(s); H = s.mean(0); H += (s.max(0) - H) * np.clip((ring[:, None] - 6000) / 6000, 0, 1) * .55  # a crest between two samples keeps its height
    H[:, len(south):] = np.minimum(H[:, len(south):], np.nanmedian(H[:, len(south):], 1, keepdims=True) + 150)  # the steppe: noise of the data out
    q = np.round(H / 2).astype(np.int32)
    # prediction from three neighbours, low and high bytes apart: gzip likes it
    p = np.zeros_like(q); p[1:, 1:] = q[1:, :-1] + q[:-1, 1:] - q[:-1, :-1]; p[0, 1:] = q[0, :-1]; p[1:, 0] = q[:-1, 0]; d = (q - p).astype(np.int16); d = ((d << 1) ^ (d >> 15)).astype(np.uint16)
    raw = np.array([0x4d54, NA, NR, 2], np.int32).tobytes() + ang.astype(np.float32).tobytes() + ring.astype(np.float32).tobytes() + (d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes()
    b = gzip.compress(raw, 9, mtime=0); open(OUT, 'wb').write(b); print(f'{NA} x {NR}, highest {H.max():.0f} m above the city, {len(b)} bytes')
    # the outline of what the game draws: every second ring, crests moved to it (the same rule as in src/mountains.js)
    h = q * 2.; m = h[::2].copy(); up = h[1::2]; crest = (up > h[:-1:2]) & (up > h[2::2]); m[:-1] = np.where(crest & (up > m[:-1]), up, m[:-1]); rr = ring[::2]
    def game(x, z):
        r = np.hypot(x, z); t = np.degrees(np.arctan2(x, z)); i = np.clip((t + 100) / STEP, 0, len(south) - 1.01); j = np.clip(np.interp(r, rr, np.arange(len(rr))), 0, len(rr) - 1.01)
        i0, j0 = i.astype(int), j.astype(int); f, g = i - i0, j - j0; y = (m[j0, i0] * (1 - f) + m[j0, i0 + 1] * f) * (1 - g) + (m[j0 + 1, i0] * (1 - f) + m[j0 + 1, i0 + 1] * f) * g
        return np.where((np.abs(t) < 100) & (r < rr[-1]), y, np.nan)
    az = np.arange(120, 235, .1); worst = 0
    for n, la, lo in (('Republic Square', 43.23856, 76.94510), ('Al-Farabi', 43.2199, 76.9296), ('Dostyk', 43.2250, 76.9620), ('north of the city', 43.32018, 76.92180)):
        e = outline(game, la, lo, 5, az, real) - outline(real, la, lo, 5, az, real); worst = max(worst, float((e ** 2).mean() ** .5)); print(f'{n}: outline off by {(e ** 2).mean() ** .5:.3f} degrees rms, {e.min():.2f} .. {e.max():.2f}')
    sys.exit(0 if worst < .12 else 1)
main()
