// A small server for looking at the sources without a build: node tools/serve.mjs <port> [root]
// Bare imports go through an import map, a style sheet imported by a module becomes a <link>. Not for players.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const port=+process.argv[2]||5372,root=path.resolve(process.argv[3]||'.');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.avif':'image/avif','.woff2':'font/woff2','.wasm':'application/wasm','.glb':'model/gltf-binary'};
const deps=Object.keys(JSON.parse(fs.readFileSync(path.join(root,'package.json'))).dependencies).filter(d=>d!=='vite'),imports={};
for(const d of deps){const p=JSON.parse(fs.readFileSync(path.join(root,'node_modules',d,'package.json')));let e=p.exports?.['.']??p.module??p.main;while(e&&typeof e==='object')e=e.import??e.browser??e.default??Object.values(e)[0];imports[d]='/node_modules/'+d+'/'+String(e||p.module||p.main).replace(/^\.\//,'')}
imports['three/addons/']='/node_modules/three/examples/jsm/';imports['three/examples/']='/node_modules/three/examples/';
const map=`<script type="importmap">${JSON.stringify({imports})}</script>`;
http.createServer((q,s)=>{const u=new URL(q.url,'http://x');let f=decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';
 const file=[path.join(root,f),path.join(root,'public',f)].find(p=>p.startsWith(root)&&fs.existsSync(p)&&fs.statSync(p).isFile());
 if(!file){s.writeHead(404);s.end();return}const ext=path.extname(file),head={'content-type':T[ext]||'application/octet-stream','cache-control':'no-store'};
 if(ext==='.css'&&q.headers['sec-fetch-dest']==='script'){s.writeHead(200,{...head,'content-type':T['.js']});s.end(`const l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(f)};const p=new Promise(r=>l.onload=l.onerror=r);document.head.append(l);await p`);return}
 if(ext==='.html'){s.writeHead(200,head);s.end(fs.readFileSync(file,'utf8').replace(/<head>/i,'<head>'+map));return}
 s.writeHead(200,head);fs.createReadStream(file).pipe(s)}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
