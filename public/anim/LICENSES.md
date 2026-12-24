# Animation sources

`clips.bin` is baked by `tools/bake-clips.mjs`: poses of our own man, computed from the recordings below (retargeted, cut, some mirrored).
No source file is shipped. The names the game has to show are in `src/credits.js`.

| in clips.bin | source | author | licence | checked at |
|---|---|---|---|---|
| all `mm:…` takes except `mm:stand` (walk, run, start, stop, turns); `lieUp1`, `lieUp2` | Open Motion Project, sets Male 1 and Male 2 (BVH) | Advanced Computing Center for the Arts and Design (ACCAD), The Ohio State University | CC BY 3.0 | https://accad.osu.edu/research/motion-lab/mocap-system-and-data (22 Dec 2026) |
| `mm:stand` | 100STYLE Dataset, `Neutral_ID.bvh` | Ian Mason, Sebastian Starke, Taku Komura | CC BY 4.0 | https://zenodo.org/records/8127870, DOI 10.1145/3522618 (22 Dec 2026) |
| idle, idleArms, walk, jog, getupBack | Universal Animation Library 1 and 2 (Standard) | Quaternius | CC0 1.0 | https://quaternius.itch.io/universal-animation-library, …-library-2 |

The words at the source:

> Open Motion Project by ACCAD/The Ohio State University is licensed under a Creative Commons Attribution 3.0 Unported License.
> https://creativecommons.org/licenses/by/3.0/

> 100STYLE Dataset (Zenodo record 8127870), license: cc-by-4.0, creators: Mason, Ian; Starke, Sebastian; Komura, Taku.
> https://creativecommons.org/licenses/by/4.0/

> License: CC0 1.0 Universal (CC0 1.0) Public Domain Dedication
> https://creativecommons.org/publicdomain/zero/1.0/
> Models by @Quaternius

Not used, on purpose: LaFAN1 (CC BY-NC-ND), the CMU database (its server did not answer, so its terms could not be read).
