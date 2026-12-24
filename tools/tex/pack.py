"""Packs the photographed surfaces of public/tex: AVIF, full colour resolution (normal maps need it), only the maps some shader reads.
python3 tools/tex/pack.py <folder with the original <name>_1K-JPG files or .zip of ambientcg.com, see tools/fetch-assets.py> [public/tex]     needs Pillow 11.3 or newer
The number is the quality: high where the surface is seen from half a metre, lower where the material turns the map down (paving .12, plaster .35) or where it is only roughness."""
import io, os, sys, zipfile
from PIL import Image

MAPS = {
    'Asphalt031': dict(Color=70, NormalGL=65, Roughness=60), 'Grass004': dict(Color=70, NormalGL=65, Roughness=60),
    'PavingStones042': dict(Color=70, NormalGL=50, Roughness=60), 'Concrete034': dict(Color=70, NormalGL=60), 'Ground037': dict(Color=70),
    'Bark001': dict(Color=70, NormalGL=65), 'Bark007': dict(Color=70, NormalGL=65), 'Plaster001': dict(NormalGL=50), 'LeafSet004': dict(Color=70, Opacity=70)}


def original(src, name, kind):
    z = os.path.join(src, name + '.zip')
    if os.path.exists(z):
        with zipfile.ZipFile(z) as f:
            return Image.open(io.BytesIO(f.read(next(n for n in f.namelist() if n.endswith(f'_{kind}.jpg')))))
    return Image.open(next(p for p in (os.path.join(src, f'{name}{s}_{kind}.jpg') for s in ('', '_1K-JPG')) if os.path.exists(p)))


src, out, total = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'public/tex', 0
for name, kinds in MAPS.items():
    for kind, q in kinds.items():
        p = os.path.join(out, f'{name}_{kind}.avif')
        im = original(src, name, kind).convert('RGB')
        im.info.clear()  # the grey maps carry a grey colour profile, and Chrome does not open an AVIF with one
        im.save(p, format='AVIF', quality=q, subsampling='4:4:4', speed=4)
        total += os.path.getsize(p)
        print(f'{os.path.getsize(p) // 1024:5d} KB  {p}')
print(f'{total // 1024:5d} KB  together')
