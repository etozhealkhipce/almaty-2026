# People of the street

Sixteen adults and their recorded motion from the **Microsoft Rocketbox Avatar Library**, Copyright (c) 2020 Microsoft, MIT License
(read at https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md on 28 Dec 2026; the text is below and has to stay with the files).
Paper: Gonzalez-Franco et al., "The Rocketbox library and the utility of freely available rigged avatars", Frontiers in Virtual Reality 2020, doi:10.3389/frvir.2020.561558.

| here | avatar of the library |
|---|---|
| aigul, dana, asel, olga, nina, saule, madina | Female_Adult_03, Sports_Female_02, Female_Adult_08, 17, 02, 05, Female_Party_02 |
| timur, ivan, boris, viktor, arman, daniyar, denis, sergey, alikhan | Male_Adult_09, 01, 14, Business_Male_07, Male_Adult_10, Business_Male_02, Male_Adult_16, 11, 08 |
| clips.bin | 60 pieces of the recordings in `Assets/Animations`, for women (f_) and men (m_): walk (slow, stroll, neutral, fast), walk_start, walk_stop (also mirrored), turn_left and turn_right 60, 120, 180 and the same _to_walk, run_slow, idle_neutral, idle_look_around, idle_waiting (women), gestic_talk, gestic_listen, cell_phone_textmessage, cell_phone_talk. The way of the body in the starts, stops and turns is in `src/crowd-moves.js` |
| hero.bin, hero.avif, hero-n.avif | the rider: clothes and hands of Male_Adult_06, head of Sports_Male_04. Made by `tools/people/hero.mjs`: bent on to the skeleton of `src/hero.js`, shirt recoloured, gloves painted on; helmet and glasses are ours |
| roadkit.\*, ttkit.\* (.bin, .avif, -n.avif, -m.avif) | the rider in cycling kit: body of Sports_Male_01, head of Sports_Male_04. Made by `tools/people/kit.mjs`: finer, bent on to the same skeleton; hands, cloth, hems, pockets, collar and all drawing on it are ours |

The avatars were read from the GLB copy by CodePawl, https://huggingface.co/datasets/codepawl/rocketbox-avatars-glb (MIT too), the recordings from the original repository.
The names are ours. Changed by `tools/people/bake.mjs`: 28 of 80 bones, three levels of detail, one picture instead of three, a map of what cloth may be dyed, a phone added to the hand, recordings cut, looped and turned.

MIT License

Copyright (c) 2020 Microsoft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
