"""Baked sheets and the house map → the three AVIF files of the game. python3 pack.py <sheets folder> <house.png> <public/models/nomad2>     needs Pillow 11.3 or newer
The rows are written from the bottom, as the texture arrays of the game count them. No colour profile: Chrome turns such pictures otherwise."""
import os, sys
from PIL import Image, ImageChops
src, house, out = sys.argv[1:4]; S = 1024; NAMES = ['cream', 'brown', 'stone', 'trim', 'parts']; os.makedirs(out, exist_ok=True)
C, N = Image.new('RGB', (S, S * 5)), Image.new('RGB', (S, S * 5)); up = Image.Transpose.FLIP_TOP_BOTTOM
g = lambda n, k: Image.open(os.path.join(src, f'{n}_{k}.png')).convert('RGB').resize((S, S), Image.Resampling.BOX)
for i, n in enumerate(NAMES):
    c = ImageChops.multiply(g(n, 'col'), g(n, 'ao').point([int(255 * (v / 255) ** .6) for v in range(256)] * 3)); nx, ny, _ = g(n, 'nor').split(); r = g(n, 'rough').split()[0]
    C.paste(c.transpose(up), (0, S * i)); N.paste(Image.merge('RGB', (nx, ny, r)).transpose(up), (0, S * i))
H = Image.open(house).convert('RGB').transpose(up)
for name, im, q in (('sheets-c', C, 62), ('sheets-n', N, 58), ('house', H, 55)):
    p = os.path.join(out, name + '.avif'); im.save(p, format='AVIF', quality=q, subsampling='4:4:4', speed=4); print(os.path.getsize(p) // 1024, 'KB', p)
