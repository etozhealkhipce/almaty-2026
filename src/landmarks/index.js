// The landmarks in the picture: a simple model of each one for the horizon (built in idle time after the start), the full one when he comes near.
// Nothing is downloaded but the code (its own chunk) and two pictures of surfaces (1.1 MB, when the first landmark is asked for).
//   const L = createLandmarks({gy, renderer}); scene.add(L.group); every frame: L.update(cam, dt)
// L.level: 1 as designed, .6 cheaper (nearer switch, no shadow of the full models)
import * as THREE from 'three';import {SITES,floorOf} from './sites.js';import {materials} from './material.js';import {createRopeways} from './ropeway.js';
export function createLandmarks({gy,renderer=null,scene=null,cam=null,base='./places/',level=1,far=9000}){const group=new THREE.Group();group.name='landmarks';const M=materials(base),w=new Worker(new URL('./worker.js',import.meta.url),{type:'module'}),L=new Map(),stat={tris:0,worst:0,ms:{}};let busy=0,T=0,warm=false;
 const ground=s=>{const N=s.gn||24,r=s.r+30,step=2*r/(N-1),y0=floorOf(s,gy),h=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)h[j*N+i]=gy(s.x-r+i*step,s.z-r+j*step)-y0;return{y0,grid:{x0:-r,z0:-r,step,n:N,h}}};
 for(const s of SITES)L.set(s.id,{s,q:[null,null],ask:[0,0],y0:0,grid:null,h:20});
 function geom(p){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(p.nor,4,true));g.setAttribute('aCol',new THREE.BufferAttribute(p.col,4,true));g.setAttribute('aUv',new THREE.BufferAttribute(p.uv,2));g.setAttribute('aX',new THREE.BufferAttribute(p.ax,4));g.setIndex(new THREE.BufferAttribute(p.index,1));const c=p.sphere;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(c[0],c[1],c[2]),c[3]);return g}
 function mesh(p,mat,o,near){const g=geom(p);
  // the seed and the kinds go in as plain numbers, the gloss as 0…1
  const m=new THREE.Mesh(g,mat);m.position.set(o.s.x,o.y0,o.s.z);m.updateMatrix();m.matrixAutoUpdate=false;m.receiveShadow=true;m.castShadow=near;m.name='landmark-'+o.s.id;return m}
 w.onmessage=e=>{const m=e.data,o=L.get(m.id);busy--;if(m.err){console.error('landmark',m.id,m.err);return}stat.ms[m.id+m.q]=Math.round(m.ms);const g=new THREE.Group();if(m.main){g.add(mesh(m.main,M.main,o,!!m.q));o.h=m.main.sphere[1]+m.main.sphere[3]}if(m.spray){const p=mesh(m.spray,M.spray,o,false);p.receiveShadow=false;p.renderOrder=5;g.add(p)}g.visible=false;g.userData.tris=m.tris;const put=()=>{o.q[m.q]=g;group.add(g)};
  /* the first one waits until its shader is ready, so that nothing stops */if(!warm&&renderer?.compileAsync){warm=true;g.visible=true;renderer.compileAsync(g,cam,scene).catch(()=>{}).then(()=>{g.visible=false;put()})}else put()};w.onerror=e=>console.error('landmarks worker',e.message);
 const want=(o,q)=>{if(o.ask[q]||busy>1)return;o.ask[q]=1;busy++;if(!o.grid)Object.assign(o,ground(o.s));w.postMessage({id:o.s.id,q,origin:[o.s.x,o.s.z],grid:o.grid})};
 const drop=o=>{const g=o.q[1];if(!g)return;group.remove(g);for(const m of g.children)m.geometry.dispose();o.q[1]=null;o.ask[1]=0};
 const ways=createRopeways({gy,mat:M.main,mesh:geom});group.add(ways.group);
 const api={group,stat,ways,M,sites:SITES,level,get busy(){return busy>0},
  update(cam,dt=0){T+=dt;M.uT.value=T%1000;ways.update(cam,T);const x=cam.position.x,z=cam.position.z;let far1=null,fd=1e9;stat.tris=0;for(const o of L.values()){const d=Math.max(0,Math.hypot(o.s.x-x,o.s.z-z)-o.s.r),n=o.s.near*api.level;if(d<n)want(o,1);else if(d>n*1.25+60)drop(o);if(!o.ask[0]&&d<fd){fd=d;far1=o}const near=o.q[1]&&d<n*1.25+60;if(o.q[1])o.q[1].visible=!!near;if(o.q[0])o.q[0].visible=!near&&d<(o.s.far||far);stat.tris+=near?o.q[1].userData.tris:o.q[0]?.visible?o.q[0].userData.tris:0;
    if(near){const c=d<230&&api.level>.7;for(const m of o.q[1].children)if(m.material===M.main)m.castShadow=c}}
   if(far1)want(far1,0)},
  /** all that belongs near a point is there (tests, start) */
  async ready(x,z){for(;;){let ok=true;for(const o of L.values()){const d=Math.hypot(o.s.x-x,o.s.z-z)-o.s.r;if(d<o.s.near*api.level){want(o,1);if(!o.q[1])ok=false}}if(ok)break;await new Promise(f=>setTimeout(f,20))}await M.ready}};
 return api}
