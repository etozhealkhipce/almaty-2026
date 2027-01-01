// node tools/city/minus.mjs [auto|low|phone] : numbers put into GLSL that give two signs in a row (x--1.0 is refused by every browser). Reads the finished text of the shaders, no browser.
import {install,programs} from '../speed/host.mjs';const gfx=['auto','low'].includes(process.argv[2])?process.argv[2]:'phone';install(`?gfx=${gfx}&lang=ru`);document.documentElement.lang='ru';await import('../../src/main.js');
let n=0;const seen=new Set();for(const p of programs)for(const k of['vs','fs'])for(const l of(p[k]||'').split('\n')){const c=l.replace(/\/\/.*/,'');if(/(--|\+\+)\s*[\d.]/.test(c)&&!seen.has(c)){seen.add(c);n++;console.log('FAIL two signs in a row:',c.trim().slice(0,200))}}
console.log(`${programs.length} shaders, ${n} bad lines`);process.exit(n?1:0);
