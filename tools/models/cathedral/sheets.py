"""The five surfaces of the cathedral: 0 painted wood, 1 painted sheet metal, 2 smooth plaster-like wall, 3 enamelled plates and capitals, 4 granite.
python3 sheets.py <scans> <out>      scans: Plaster002 (ambientCG), granite_tile_03 (Poly Haven), both CC0. Writes <name>_col/nor/rough.png, 1024 px, v upwards = picture upwards.
The colour of walls comes from the vertices, so the sheets 0, 1, 2 and 4 are near white with the traces of brush, rain and hands; the plates carry their own colour."""
import glob, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SC, OUT = sys.argv[1:3]; S = 1024; os.makedirs(OUT, exist_ok=True); R = np.random.default_rng(1907)
TILE = [1.6, 2.4, 3.2, 1, 1.6]  # metres


def load(pat, grey=True):
    f = sorted(glob.glob(os.path.join(SC, '**', pat), recursive=True)); im = Image.open(f[0]).convert('L' if grey else 'RGB').resize((S, S), Image.LANCZOS); return np.asarray(im, np.float32) / 255


def noise(n, seed=None):
    """tiling smooth noise with n waves a side, -1..1"""
    r = R if seed is None else np.random.default_rng(seed); nx, ny = (n, n) if np.isscalar(n) else n; g = r.normal(0, 1, (ny, nx)); g = np.pad(g, ((1, 2), (1, 2)), 'wrap')
    y, x = np.mgrid[0:S, 0:S] / S; x = x * nx; y = y * ny; i, j = x.astype(int), y.astype(int); a, b = x - i, y - j; w = lambda t: (((-.5 * t + 1) * t - .5) * t, ((1.5 * t - 2.5) * t) * t + 1, ((-1.5 * t + 2) * t + .5) * t, ((.5 * t - .5) * t) * t); A, B = w(a), w(b); o = 0
    for m in range(4):
        for k in range(4): o = o + g[j + m, i + k] * A[k] * B[m]
    return (o / 1.6).astype(np.float32)


def fbm(n, o=4): return sum(noise(tuple(int(v * 2 ** i) for v in (n if not np.isscalar(n) else (n, n)))) * .5 ** i for i in range(o)) / 1.6


def normal(h, metres):
    """h in metres, picture rows run downwards"""
    p = metres / S; dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / (2 * p); dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) / (2 * p); l = np.sqrt(dx ** 2 + dy ** 2 + 1); return np.stack([-dx / l, -dy / l, 1 / l], -1) * .5 + .5


def scratches(n, length, w, seed):
    im = Image.new('L', (S, S), 0); g = ImageDraw.Draw(im); r = np.random.default_rng(seed)
    for _ in range(n):
        x, y, a, l = r.uniform(0, S), r.uniform(0, S), r.normal(0, .5) + (math.pi / 2 if r.random() < .5 else 0), r.exponential(length)
        for ox in (-S, 0, S):
            for oy in (-S, 0, S): g.line((x + ox, y + oy, x + ox + l * math.cos(a), y + oy + l * math.sin(a)), int(r.uniform(90, 255)), w)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(.6)), np.float32) / 255


def save(name, col, h, rough, metres):
    if col.ndim == 2: col = np.stack([col] * 3, -1)
    for k, a in (('col', col), ('nor', normal(h, metres)), ('rough', np.stack([rough] * 3, -1))): Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, f'{name}_{k}.png'))
    print(name, 'mean', col.mean((0, 1)).round(3))


pl = load('Plaster002*Displacement*'); plc = load('Plaster002*Color*'); pl -= pl.mean(); plc = plc / plc.mean() - 1
# painted wood: strokes of the brush, grain that shows through, boards a little uneven, some knocks
st = noise((180, 5)); st2 = noise((90, 3)); sc = scratches(26, 40, 1, 3); h = st * .00010 + st2 * .00012 + fbm(5) * .0011 + pl * .0004 - sc * .0004
save('wood', .955 + st * .012 + st2 * .010 + fbm(6) * .022 - sc * .10, h, .52 + st * .05 + fbm(8) * .08 + sc * .2, TILE[0])
# painted sheet metal: slack between the seams, dents, scratches, dull spots of rain
sc = scratches(60, 60, 1, 5); d = np.zeros((S, S), np.float32); y, x = np.mgrid[0:S, 0:S]
for _ in range(16):
    cx, cy, r = R.uniform(0, S, 2).tolist() + [R.uniform(14, 60)]; dx, dy = np.abs(x - cx), np.abs(y - cy); q = (np.minimum(dx, S - dx) ** 2 + np.minimum(dy, S - dy) ** 2) / r ** 2; d -= np.exp(-q) * R.uniform(.0008, .0026)
save('metal', .95 + fbm((14, 3)) * .035 + fbm(5) * .03 - sc * .09, fbm(3, 3) * .0065 + d - sc * .0003, .42 + fbm(9) * .12 + sc * .25, TILE[1])
# wall: plaster smooth from afar, wavy in slanting light, float marks, stains
save('wall', .955 + plc * .10 + fbm(3) * .03 + fbm((9, 2)) * .018, fbm(4, 3) * .0062 + fbm(17, 3) * .0011 + pl * .0016, .80 + fbm(9) * .06, TILE[2])
# granite: flamed slabs, polished by feet
gr = load('granite_tile_03/Diffuse*', False); g = gr - np.asarray(Image.fromarray((gr * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(60)), np.float32) / 255; gm = g.mean(-1); sp = R.random((S, S)); sp = np.asarray(Image.fromarray((sp * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255 - .5
c = .90 + np.clip(gm, -.2, .2) * .5 + sp * .55 + fbm(3) * .05; jt = np.zeros((S, S), np.float32); jt[:3] = 1; jt[:, :3] = 1; jt[S // 2:S // 2 + 3, :] = 1; jt = np.asarray(Image.fromarray((jt * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)), np.float32) / 255
save('granite', c * (1 - .28 * jt), sp * .0009 + fbm(6) * .0012 - jt * .0025, .72 + fbm(7) * .1 + sp * .2, TILE[4])

# plates: cells as in build.py (white 0 0 .5 .5, blue .5 0, green 0 .5, red .5 .5 a quarter, capital .75 .5)
k = 2; A = Image.new('RGB', (S * k, S * k), (190, 150, 90)); hi = Image.new('L', (S * k, S * k), 128); da, dh = ImageDraw.Draw(A), ImageDraw.Draw(hi); GOLD, RIM = (196, 146, 70), (183, 134, 66)


def cell(u, v, w, fill, orn=False):
    X = lambda a, b: ((u + a * w) * S * k, (1 - v - b * w) * S * k); da.rectangle([*X(0, 1), *X(1, 0)], RIM); dh.rectangle([*X(0, 1), *X(1, 0)], 200); e = .052; dia = [X(.5, e), X(1 - e, .5), X(.5, 1 - e), X(e, .5)]; da.polygon(dia, fill); dh.polygon(dia, 128)
    e2 = .066; da.line([X(.5, e2), X(1 - e2, .5), X(.5, 1 - e2), X(e2, .5), X(.5, e2)], tuple(int(c * .82) for c in fill), int(2 * k * w * 2))
    if not orn: return
    lw = int(3.1 * k); P = lambda a, r, da_=0: X(.5 + r * math.cos(a + da_), .5 + r * math.sin(a + da_))
    def ring(c, r, wd=lw): da.ellipse((c[0] - r * w * S * k, c[1] - r * w * S * k, c[0] + r * w * S * k, c[1] + r * w * S * k), outline=GOLD, width=wd)
    c0 = X(.5, .5); ring(c0, .045); ring(c0, .018)
    for i in range(8):
        a = math.pi / 4 * i; L = .20 if i % 2 == 0 else .145; da.line([P(a, .045), P(a, L)], GOLD, lw)
        for s in (-1, 1): da.line([P(a, .06, s * .25), P(a, L * .62, s * .42), P(a, L * .86, s * .20), P(a, L)], GOLD, lw, 'curve')
        q = P(a, L + .012); da.ellipse((q[0] - 4 * k, q[1] - 4 * k, q[0] + 4 * k, q[1] + 4 * k), GOLD)
        if i % 2 == 0: [ring(P(a, .175, s * .30), .017) for s in (-1, 1)]


cell(0, 0, .5, (231, 228, 220), True); cell(.5, 0, .5, (40, 124, 188)); cell(0, .5, .5, (62, 152, 138)); cell(.5, .5, .25, (196, 42, 46)); da.rectangle((S * k * .5, 0, S * k * .75, S * k * .25), RIM)
# capital of a window pilaster: two ochre leaves with curled ends on white (43, 45)
x0, x1, y0, y1 = .75 * S * k, S * k, 0, .5 * S * k; da.rectangle((x0, y0, x1, y1), (238, 238, 236)); dh.rectangle((x0, y0, x1, y1), 110); C = lambda a, b: (x0 + a * (x1 - x0), y1 - b * (y1 - y0)); OC = (205, 150, 48)
for s in (0, 1):
    f = lambda a: a if s == 0 else 1 - a; L = [(.03, .90), (.10, .99), (.25, .98), (.33, .84), (.28, .66), (.33, .55), (.41, .62), (.43, .78), (.485, .70), (.485, .20), (.42, .08), (.27, .02), (.10, .08), (.03, .22), (.03, .48), (.12, .66), (.08, .78)]
    for _ in range(3): L = [(p[0] * (1 - t) + q[0] * t, p[1] * (1 - t) + q[1] * t) for p, q in zip(L, L[1:] + L[:1]) for t in (.25, .75)]
    for d, col, z in ((da, OC, 0), (dh, 205, 0)): d.polygon([C(f(a), b) for a, b in L], col)
    for a, b, rr in ((.17, .82, .055), (.28, .44, .07), (.17, .28, .045)):
        c = C(f(a), b); q = rr * (x1 - x0)
        for d, col in ((da, (238, 238, 236)), (dh, 110)): d.ellipse((c[0] - q, c[1] - q * 1.5, c[0] + q, c[1] + q * 1.5), col)
    for d, col in ((da, OC), (dh, 205)): d.ellipse((*[v - 10 * k for v in C(f(.17), .82)], *[v + 10 * k for v in C(f(.17), .82)]), col)
a = np.asarray(A.resize((S, S), Image.LANCZOS), np.float32) / 255; z = np.asarray(hi.filter(ImageFilter.GaussianBlur(1.5 * k)).resize((S, S), Image.LANCZOS), np.float32) / 255; sc = scratches(40, 30, 1, 9); sv = fbm(9) * .02 + fbm((40, 6)) * .012
save('plates', a * (1 + sv[..., None]) - sc[..., None] * .05, (z - .5) * .022 + fbm(8, 3) * .0012, .30 + np.clip(z - .5, 0, 1) * .5 + fbm(12) * .06 + sc * .2, 2.0)
