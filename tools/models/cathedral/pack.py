"""Files of the game from the bake: python3 pack.py <sheets> <bake folder> <lace.png> <public/models/cathedral>      Pillow 11.3 or newer
Three AVIF pictures as landmarks/baked.js wants them (rows from the bottom), the openwork as WebP with its holes, the two mesh files."""
import os, shutil, sys
from PIL import Image, ImageChops
src, bake, lace, out = sys.argv[1:5]; S = 1024; N5 = ['wood', 'metal', 'wall', 'plates', 'granite']; os.makedirs(out, exist_ok=True); up = Image.Transpose.FLIP_TOP_BOTTOM
g = lambda n, k: Image.open(os.path.join(src, f'{n}_{k}.png')).convert('RGB'); C, N = Image.new('RGB', (S, S * 5)), Image.new('RGB', (S, S * 5))
for i, n in enumerate(N5):
    nx, ny, _ = g(n, 'nor').split(); C.paste(g(n, 'col').transpose(up), (0, S * i)); N.paste(Image.merge('RGB', (nx, ny, g(n, 'rough').split()[0])).transpose(up), (0, S * i))
H = Image.open(os.path.join(bake, 'house.png')).convert('RGB').transpose(up)
for name, im, q in (('sheets-c', C, 66), ('sheets-n', N, 66), ('house', H, 60)): p = os.path.join(out, name + '.avif'); im.save(p, format='AVIF', quality=q, subsampling='4:4:4', speed=4); print(os.path.getsize(p) // 1024, 'KB', p)
p = os.path.join(out, 'lace.webp'); Image.open(lace).save(p, format='WEBP', quality=80, alpha_quality=90, method=6, exact=True); print(os.path.getsize(p) // 1024, 'KB', p)
for n in ('near.bin', 'mid.bin'): shutil.copyfile(os.path.join(bake, n), os.path.join(out, n)); print(os.path.getsize(os.path.join(out, n)) // 1024, 'KB', n)
