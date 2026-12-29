// Sculpts the bicycles that are loaded only when they are chosen and packs them into public/bikes/<kind>.bin:  node tools/bikes/bake.mjs [road tt]   (half a minute each)
import fs from 'node:fs'; import { save } from './sculpt.mjs';
const OUT = new URL('../../public/bikes/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
for (const kind of process.argv.slice(2).length ? process.argv.slice(2) : ['road']) { const t = Date.now(), { build, SPEC } = await import(`./${kind}.mjs`), r = save(OUT + kind + '.bin', build(), SPEC); console.log(kind, r.tris, 'triangles', r.verts, 'vertices', r.kb.toFixed(0), 'KB', JSON.stringify(r.parts), ((Date.now() - t) / 1000).toFixed(0) + ' s'); }
