"""Bakes and test pictures of the Nomad 2 kit on a rented graphics card (modal.com, CUDA/OptiX). One short job, nothing stays deployed.
timeout 900 modal run bake_modal.py --job sheets --plan plan.json --scans <CC0 folder> --out <folder> [--px 2048] [--only cream,stone]
timeout 900 modal run bake_modal.py --job house --plan house.json --scans <folder with the baked sheets, for pictures> --out <folder>"""
import io, pathlib, subprocess, tarfile, time
import modal

HERE = pathlib.Path(__file__).parent
image = (modal.Image.debian_slim(python_version='3.11')
         .apt_install('curl', 'xz-utils', 'libxi6', 'libxxf86vm1', 'libxfixes3', 'libxrender1', 'libgl1', 'libegl1', 'libxkbcommon0', 'libsm6', 'libice6', 'libgomp1')
         .run_commands('mkdir -p /opt/b && curl -fsSL https://download.blender.org/release/Blender4.5/blender-4.5.3-linux-x64.tar.xz | tar -xJ -C /opt/b --strip-components=1'))
app = modal.App('nomad2-kit', image=image)


@app.function(gpu=['L4', 'A10G', 'T4'], cpu=4, memory=16384, timeout=420, retries=0, scaledown_window=2, max_containers=5)
def blender(tar: bytes, script: str, args: list):
    t = time.time(); tarfile.open(fileobj=io.BytesIO(tar)).extractall('/w'); pathlib.Path('/w/out').mkdir(exist_ok=True)
    r = subprocess.run(['/opt/b/blender', '-b', '-P', '/w/' + script, '--'] + args, cwd='/w', capture_output=True, text=True, timeout=800)
    log = '\n'.join(x for x in (r.stdout + r.stderr).splitlines() if not x.startswith(('Fra:', 'Read', 'Info', 'Saved')))
    return {'log': log[-5000:], 'secs': round(time.time() - t), 'files': {p.name: p.read_bytes() for p in pathlib.Path('/w/out').iterdir()}}


@app.local_entrypoint()
def main(job: str, plan: str, out: str, scans: str = '', px: int = 2048, samples: int = 64, only: str = 'cream,brown,stone,trim,parts', split: int = 5):
    names = only.split(','); t = time.time(); b = io.BytesIO(); script = job + '.py'
    with tarfile.open(fileobj=b, mode='w') as f:
        f.add(HERE / script, script); f.add(plan, 'plan.json')
        if job == 'house' and scans:  # here: the folder with the baked sheets, for the test pictures
            for p in pathlib.Path(scans).glob('*_*.png'): f.add(p, 'sheets/' + p.name)
        elif scans:
            for d in ('Plaster002', 'Plaster003', 'plaster_grey_04', 'beige_wall_002', 'sandstone_blocks_08', 'granite_tile_03'):
                for p in pathlib.Path(scans, d).glob('*.jpg'):
                    if any(k in p.name for k in ('Color', 'NormalGL', 'Roughness', 'Diffuse', 'nor_gl', 'Rough')): f.add(p, f'scans/{d}/{p.name}')
    jobs = [names[i::split] for i in range(split)] if job == 'sheets' else [names]
    A = [(b.getvalue(), script, ['plan.json', 'scans', 'out', str(px), str(samples), ','.join(j)] if job == 'sheets' else ['plan.json', 'out', str(px), str(samples)]) for j in jobs]
    pathlib.Path(out).mkdir(parents=True, exist_ok=True)
    for r in blender.starmap(A, return_exceptions=True):
        if isinstance(r, Exception): print('FAILED', repr(r)[:800]); continue
        print(f"--- {r['secs']} s on the card\n{r['log']}")
        for n, d in r['files'].items(): (pathlib.Path(out) / n).write_bytes(d)
    print(f'all {time.time() - t:.0f} s')
