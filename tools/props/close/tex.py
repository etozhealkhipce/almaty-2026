# python3 tools/props/close/tex.py   the materials seen from one metre: ten squares, 512 x 512 each, half a metre wide but for brick (1,9 m) and slate (1,8 m), one below the other, in two pictures.
#   public/props/near-c-<print>.avif  colour; in the first square not a colour but three masks of worn paint: where it chips first, scratches, runs of dirt
#   public/props/near-d-<print>.avif  slope x, slope y (OpenGL), roughness
# Rust, scratched paint, wood and bare steel are scans of ambientCG (CC0 1.0), concrete and soil the ones the game has already; film and creased paper are worked out here; brick and slate are scans of Poly Haven (CC0 1.0). Needs Pillow with AVIF and numpy.
import io, os, sys, hashlib, zipfile, urllib.request
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); CACHE = os.path.join(ROOT, '.cache-props/tex'); OUT = os.path.join(ROOT, 'public/props'); N = 512
os.makedirs(CACHE, exist_ok=True)

def scan(name, what):
    d = os.path.join(CACHE, name)
    if not os.path.isdir(d):
        b = urllib.request.urlopen(urllib.request.Request(f'https://ambientcg.com/get?file={name}_1K-JPG.zip', headers={'User-Agent': 'almaty-2026'}), timeout=120).read()
        zipfile.ZipFile(io.BytesIO(b)).extractall(d)
    return Image.open(os.path.join(d, f'{name}_1K-JPG_{what}.jpg'))
def own(name): return Image.open(os.path.join(ROOT, 'public/tex', name + '.avif'))
def arr(im, crop=None):
    im = im.convert('RGB')
    if crop: im = im.crop(crop)
    return np.asarray(im.resize((N, N), Image.LANCZOS), np.float32) / 255
def blur(a, s):                                      # wraps round, so the square still tiles
    f = np.fft.fft2(a); k = np.fft.fftfreq(N)[:, None] ** 2 + np.fft.fftfreq(N)[None] ** 2
    return np.real(np.fft.ifft2(f * np.exp(-2 * np.pi ** 2 * s * s * k)))
def noise(seed, beta, stretch=1.):                   # tiling noise with a falling spectrum, 0…1
    r = np.random.default_rng(seed); y, x = np.fft.fftfreq(N)[:, None] * N * stretch, np.fft.fftfreq(N)[None] * N
    k = np.hypot(x, y); k[0, 0] = 1; a = np.real(np.fft.ifft2(np.fft.fft2(r.standard_normal((N, N))) * k ** -beta)); return rank(a)
def rank(a): o = np.empty(a.size, np.float32); o[np.argsort(a, None)] = np.linspace(0, 1, a.size); return o.reshape(a.shape)
def slope(h, k):                                     # height in pixels → normal as a picture
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5 * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5 * k; l = np.sqrt(gx * gx + gy * gy + 1)
    return -gx / l * .5 + .5, gy / l * .5 + .5
def level(c, mean, keep=.55):                        # a scan without its large stains, brought to the tone wanted
    lin = c ** 2.2; big = np.stack([blur(lin[..., i], 60) for i in range(3)], -1); m = lin.mean((0, 1)); lin = lin / (big / m) ** .7
    return np.clip(np.array(mean) * (1 - keep + keep * lin / m), 0, 1) ** (1 / 2.2)
def nr(n, r): return np.stack([n[..., 0], n[..., 1], r], -1)

C, D = [], []
# 0 paint on sheet steel
c = arr(scan('PaintedMetal010', 'Color')); lin = c ** 2.2; rust = np.clip((.62 - lin[..., 2] / (lin[..., 0] + .02)) * 3, 0, 1) + np.clip((.25 - lin[..., 1]) * 4, 0, 1); rust = np.clip(rust, 0, 1)
chip = rank(sum(blur(rust, s) for s in (1.2, 4, 11, 26)) + .22 * noise(1, 1.1) + .05 * noise(2, .4))
s4 = arr(scan('PaintedMetal004', 'Roughness'))[..., 0]; scr = np.clip((s4 - blur(s4, 6)) * 5, 0, 1); run = noise(3, 1.7, .16)
C.append(np.stack([chip, np.clip(scr + .25 * noise(4, 1.5), 0, 1), run], -1)); n = arr(scan('PaintedMetal004', 'NormalGL')); D.append(nr(n, np.clip(.42 + .3 * (s4 - s4.mean()) * 2 + .1 * noise(5, 1.4), 0, 1)))
# 1 rust · 2 concrete · 3 wood (its colour comes from the thing, here only the grain) · 4 bare steel with zinc · 6 trodden soil
def put(c, n, r): C.append(c); D.append(nr(n, r))
put(level(arr(scan('Rust007', 'Color')), (.165, .064, .026), .9), arr(scan('Rust007', 'NormalGL')), arr(scan('Rust007', 'Roughness'))[..., 0])
put(level(arr(own('Concrete034_Color')), (.36, .35, .325), .8), arr(own('Concrete034_NormalGL')), np.full((N, N), .88, np.float32))
w = arr(scan('PaintedWood008C', 'Color')); g = (w ** 2.2) @ np.array([.3, .59, .11]); g = np.clip(g / blur(g, 40) * .5, 0, 1); put(np.repeat(g[..., None], 3, -1), arr(scan('PaintedWood008C', 'NormalGL')), np.clip(arr(scan('PaintedWood008C', 'Roughness'))[..., 0] * .6 + .3, 0, 1))
put(level(arr(scan('Metal041B', 'Color')), (.4, .41, .41), .6), arr(scan('Metal041B', 'NormalGL')), np.clip(arr(scan('Metal041B', 'Roughness'))[..., 0], .3, 1))
# 5 black film: long creases that run together, glossy
def crease(seed, m, sharp):
    r = np.random.default_rng(seed); y, x = np.mgrid[0:N, 0:N] / N; h = np.zeros((N, N)); wob = (noise(seed + 50, 1.9) - .5) * .5
    for _ in range(m):
        a, b = r.integers(-5, 6, 2); p = r.random()
        if a == b == 0: continue
        t = (a * x + b * y + p + wob * r.uniform(.4, 1.6)) % 1; h += (np.abs(t - .5) * 2) ** sharp / np.hypot(a, b) * r.uniform(.4, 1)
    return h
h = crease(7, 16, .55) + .35 * crease(8, 14, .8); h = blur(h / h.std(), .7); a, b = slope(h * 5, 1.); C.append(np.repeat((.5 + .1 * (rank(h) - .5))[..., None], 3, -1)); D.append(np.stack([a, b, .24 + .16 * noise(9, 1.4)], -1))
put(level(arr(own('Ground037_Color')), (.17, .135, .095), .9), np.stack([*slope(blur(noise(10, 1.1), 1) * 16, 1.), np.ones((N, N))], -1), np.full((N, N), .95, np.float32))
# 7 paper and cardboard that got wet and dried: flat pieces between folds
h = crease(21, 9, 1.0); h = blur(h / h.std(), .8); a, b = slope(h * 4, 1.); C.append(np.repeat(np.clip(.5 + .16 * (noise(22, 1.2) - .5) + .1 * (rank(h) - .5), 0, 1)[..., None], 3, -1)); D.append(np.stack([a, b, np.full((N, N), .85)], -1))
def haven(name, what, gray=False):
    f = os.path.join(CACHE, f'{name}_{what}.' + ('png' if what == 'Displacement' else 'jpg'))
    if not os.path.isfile(f):
        import json; ask = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'almaty-2026'}), timeout=120).read()
        q = json.loads(ask('https://api.polyhaven.com/files/' + name))[what]['1k']; open(f, 'wb').write(ask(q['png' if what == 'Displacement' else 'jpg']['url']))
    if not gray: return arr(Image.open(f))
    a = np.asarray(Image.open(f), np.float32); a = a[..., 0] if a.ndim > 2 else a; a = (a - a.min()) / (a.max() - a.min()); return np.asarray(Image.fromarray(a).resize((N, N), Image.LANCZOS))
# 8 brick, 22 courses: how light each brick is, where the mortar lies, dirt. Its colour comes from the plot
c = haven('brick_wall_10', 'Diffuse') ** 2.2 @ np.array([.3, .59, .11]); h = haven('brick_wall_10', 'Displacement', True); low = np.clip((blur(h, 14) - h) / h.std() * .9 - .25, 0, 1); br = blur(c, 1.2) / (blur(c, 40) + .01)
put(np.stack([np.clip(.5 * br / np.median(br), 0, 1), np.clip(blur(low, .5) * 1.25, 0, 1), rank(blur(c, 9))], -1), haven('brick_wall_10', 'nor_gl'), np.clip(haven('brick_wall_10', 'Rough')[..., 0], .6, 1))
# 9 slate: weathered cement without its waves, those are in the shape
c = haven('asbestos_sheet_02', 'Diffuse'); lin = c ** 2.2; lin = lin / (lin.mean((0, 2), keepdims=True) / lin.mean()); n = haven('asbestos_sheet_02', 'nor_gl'); n[..., 0] = np.clip(n[..., 0] - n[..., 0].mean(0, keepdims=True) + .5, 0, 1)
put(level(np.clip(lin, 0, 1) ** (1 / 2.2), (.33, .33, .32), .9), n, np.full((N, N), .93, np.float32))
import re
for f in os.listdir(OUT):
    if re.match(r'near-[cd]-', f): os.unlink(os.path.join(OUT, f))
names = []
for tag, L, q in (('c', C, 52), ('d', D, 50)):
    im = Image.fromarray((np.clip(np.concatenate(L), 0, 1) * 255 + .5).astype(np.uint8)); b = io.BytesIO(); im.save(b, 'AVIF', quality=q, subsampling='4:4:4' if tag == 'd' else '4:2:0' if q < 40 else '4:4:4', speed=3); b = b.getvalue()
    n = f'near-{tag}-{hashlib.sha1(b).hexdigest()[:8]}.avif'; open(os.path.join(OUT, n), 'wb').write(b); names.append(n); print(n, im.size, len(b) // 1024, 'KB')
    if os.environ.get('PNG'): im.save(os.path.join(os.environ['PNG'], tag + '.png'))
open(os.path.join(ROOT, 'tools/props/close/pictures.json'), 'w').write('["%s", "%s"]\n' % tuple(names))
