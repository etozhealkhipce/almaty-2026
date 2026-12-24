// parts.mjs <find.py output> <x> <z> <filter regex> <out.js> <NAME>  outlines and heights of building parts (OpenStreetMap, ODbL) → a small module: [height, foot, roof (0 flat, 1 gabled, 2 hipped, 3 pyramid), [x,z,…]]
import fs from 'node:fs';
const[,,f,ox,oz,re,out,name]=process.argv,L=fs.readFileSync(f,'utf8').split('\n'),R=new RegExp(re),A=[];
for(let i=0;i<L.length;i++){if(!L[i].includes('|')||!R.test(L[i]))continue;const r=L[i+1]?.match(/\[\[.*\]\]/);if(!r)continue;const num=k=>{const m=L[i].match(new RegExp('(?:^| )'+k+'=([\\d.]+)'));return m?+m[1]:0},h=num('height');if(!h)continue;const shape=/roof:shape=(\w+)/.exec(L[i])?.[1]||'';
 const P=JSON.parse(r[0]).map(([x,z])=>[+(x-ox).toFixed(1),+(z-oz).toFixed(1)]);P.pop();A.push([h,num('min_height'),/roof:height=15/.test(L[i])?3:shape.startsWith('gab')?1:shape.startsWith('hip')?2:0,P.flat()])}
fs.writeFileSync(out,`// outlines and heights of the parts: © OpenStreetMap contributors, ODbL. Made by tools/places/parts.mjs\nexport const ${name}=${JSON.stringify(A)};\n`);console.log(A.length,fs.statSync(out).size);
