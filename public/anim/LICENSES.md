# Animation sources

`clips.bin` is baked by `tools/bake-clips.mjs`: poses of our own man, computed from the recordings below (retargeted, cut, some mirrored).
No source file is shipped. The names the game has to show are in `src/credits.js`.

| in clips.bin | source | author | licence | checked at |
|---|---|---|---|---|
| all `mm:…` takes except `mm:stand` (walk, run, start, stop, turns); `lieUp1`, `lieUp2` | Open Motion Project, sets Male 1 and Male 2 (BVH) | Advanced Computing Center for the Arts and Design (ACCAD), The Ohio State University | CC BY 3.0 | https://accad.osu.edu/research/motion-lab/mocap-system-and-data (22 Dec 2026) |
| `mm:stand` | 100STYLE Dataset, `Neutral_ID.bvh` | Ian Mason, Sebastian Starke, Taku Komura | CC BY 4.0 | https://zenodo.org/records/8127870, DOI 10.1145/3522618 (22 Dec 2026) |
| idle, idleArms, walk, jog, getupBack | Universal Animation Library 1 and 2 (Standard) | Quaternius | CC0 1.0 | https://quaternius.itch.io/universal-animation-library, …-library-2 |

`body.bin` is baked by `tools/people/moves.mjs`: the turns of the bones as recorded, on the rider's skeleton (cut, smoothed way, some joined).

| in body.bin | source | author | licence | checked at |
|---|---|---|---|---|
| walk0…2, run0…2, start, stop, runStart, runStop, L…, R…, spot…, idle, look, look2, shift, the last part of upBelly and upBelly2 | Microsoft Rocketbox Avatar Library, `m_*` recordings | Copyright (c) 2020 Microsoft | MIT, the text is in `public/people/LICENSES.md` | https://github.com/microsoft/Microsoft-Rocketbox (29 Dec 2026) |
| upBelly, upBelly2 (from the ground), poses plank and prone of fall | Open Motion Project, Male 1 and Male 2 (BVH) | ACCAD, The Ohio State University | CC BY 3.0 | https://accad.osu.edu/research/motion-lab/mocap-system-and-data (29 Dec 2026) |
| upBack, poses dive, tuck, back, supine, flat of fall | Universal Animation Library 1 and 2 (Standard) | Quaternius | CC0 1.0 | https://quaternius.itch.io/universal-animation-library |

The words at the source:

> Open Motion Project by ACCAD/The Ohio State University is licensed under a Creative Commons Attribution 3.0 Unported License.
> https://creativecommons.org/licenses/by/3.0/

> 100STYLE Dataset (Zenodo record 8127870), license: cc-by-4.0, creators: Mason, Ian; Starke, Sebastian; Komura, Taku.
> https://creativecommons.org/licenses/by/4.0/

> License: CC0 1.0 Universal (CC0 1.0) Public Domain Dedication
> https://creativecommons.org/publicdomain/zero/1.0/
> Models by @Quaternius

Not used, on purpose: LaFAN1 (CC BY-NC-ND), the CMU database (its server did not answer, so its terms could not be read).
