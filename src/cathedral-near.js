// The Ascension Cathedral from close by: every board, tooth and pane of the building after the last restoration (tools/models/cathedral, sizes from photographs, see
// its README). Loaded after the start and only when somebody is near; until then, far away and when a file is missing the model out of code (cathedral.js) stands there.
//   mid.bin   middle level of all parts, gold, panes, openwork and lamps in full as one mesh (trim); near.bin   full detail of the walls, drawn part by part within a few metres
//   sheets-c, sheets-n   five surfaces; house   occlusion, dirt and tone of every wall: format and material of the baked houses (landmarks/baked.js); lace   openwork
import {small} from './small.js';import * as THREE from 'three';
import {print} from './print.js';
import {createBaked} from './landmarks/baked.js';
const BASE='./models/cathedral/',SHOW=230,LOAD=290,SEAM=22,MOST=150000;
const wait=()=>new Promise(f=>setTimeout(f)),aniso={};
function readModel(){const urls=['mid.bin','near.bin'].map(name=>new URL(print(BASE+name),document.baseURI).href);return new Promise((resolve,reject)=>{
 const w=new Worker(new URL('./cathedral-worker.js',import.meta.url),{type:'module'});
 const fail=error=>{w.terminate();reject(error)};
 w.onmessage=({data})=>{w.terminate();if(data.error)reject(new Error(data.error));else resolve(data)};
 w.onerror=e=>fail(new Error(e.message||'cathedral worker'));w.onmessageerror=()=>fail(new Error('cathedral worker data'));
 w.postMessage(urls);
})}
function geometry({attributes,index,mid,near},q){const G=new THREE.BufferGeometry(),point=p=>new THREE.Vector3(...p).divideScalar(q),sphere=g=>new THREE.Sphere(point(g.c),g.r/q),box=g=>new THREE.Box3(point(g.min),point(g.max));
 for(const k in attributes)G.setAttribute(k,new THREE.BufferAttribute(...attributes[k]));
 G.setIndex(new THREE.BufferAttribute(index,1));G.boundingSphere=sphere(mid);G.boundingBox=box(mid);if(near){G.boundingSphere.union(sphere(near));G.boundingBox.union(box(near))}return G}
/** old: group of the model out of code; mats: its gold and glass */
export function createNear(old,mats){const top=new THREE.Group(),kit=createBaked(BASE),st={state:small.on?-1:0/* 100 MB: not on a phone */,near:0};top.matrixAutoUpdate=false;top.visible=false;top.name='cathedral-near';let scale=1,parts=[],first=0;const eye=new THREE.Vector3(),inv=new THREE.Matrix4();
 // the ground of the centre is one sheared plane; walls stand upright in it, on the height of the west plinth
 const stand=()=>{const e=(old.parent?old.parent.matrixWorld:new THREE.Matrix4()).elements,sx=e[1],sz=e[9];old.updateMatrix();const local=old.matrix.clone(),un=new THREE.Matrix4().set(1,0,0,0,-sx,1,-sz,.031,0,0,1,0,0,0,0,1);top.matrix.copy(local.clone().invert().multiply(un).multiply(local)).multiply(new THREE.Matrix4().makeScale(scale,scale,scale));top.matrixWorldNeedsUpdate=true;top.updateMatrixWorld(true);inv.copy(top.matrixWorld).invert()};
 const add=(g,mat,name,shadow=true)=>{const m=new THREE.Mesh(g,mat);m.name='cathedral-'+name;m.castShadow=shadow;m.receiveShadow=true;m.matrixAutoUpdate=false;top.add(m);return m};
 const t=new THREE.Texture(),trim=materials();
 function materials(){
   const base=kit.mat.onBeforeCompile;kit.mat.customProgramCacheKey=()=>'baked1-cathedral';for(const[k,a]of[['bC',4],['bN',2],['bH',1]])aniso[k]=a;kit.mat.onBeforeCompile=(s,r)=>{base(s,r);for(const k in aniso){const t=s.uniforms[k].value;if(t.anisotropy!==aniso[k]){t.anisotropy=aniso[k];t.needsUpdate=true}}s.vertexShader=s.vertexShader.replace('varying vec2 bU,bM;','varying vec2 bU,bM;varying float bF;').replace('bL=aL.xy;','bL=aL.xy;bF=aL.z/255.;');s.fragmentShader=s.fragmentShader.replace(/if\(l<2\.5\)\{vec3 w=[^}]*\}/,'').replace('varying vec2 bU,bM;','varying vec2 bU,bM;varying float bF;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.84)*bF*bF*(.4+.6*bAO)*.42*uWx[1].y;')};
   t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.flipY=false;
   // one mesh for everything that glitters or has holes: crosses and chains, gold, panes with a dim sky or a curtain in them, crestings, lamps
   const trim=new THREE.MeshStandardMaterial({map:t,alphaTest:.4,alphaToCoverage:true,side:THREE.DoubleSide,vertexColors:true,metalness:1,roughness:1});trim.customProgramCacheKey=()=>'cathedral-trim';
   trim.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aK;varying vec4 bK;').replace('#include <begin_vertex>','#include <begin_vertex>\nbK=aK;');
    const f=(a,b)=>{s.fragmentShader=s.fragmentShader.replace(a,a+'\n'+b)};f('#include <common>','varying vec4 bK;');
    // thin lines keep their strength in the small pictures of the texture, so that crosses and chains neither vanish nor flicker from afar
    f('#include <map_fragment>','{vec2 px=vMapUv*vec2(textureSize(map,0));vec2 a=dFdx(px),b=dFdy(px);diffuseColor.a*=1.+.55*max(0.,.5*log2(max(dot(a,a),dot(b,b))));}');
    f('#include <roughnessmap_fragment>','roughnessFactor=bK.y;');f('#include <metalnessmap_fragment>','metalnessFactor=bK.x;');
    f('#include <emissivemap_fragment>','totalEmissiveRadiance+=(diffuseColor.rgb*vec3(1.,.95,.84)*bK.z*bK.z*.42+vec3(1.,.93,.78)*1.6*bK.w)*uWx[1].y;');
    // gold shines, but stays below the threshold of the glow (grade.js: 3.3 / exposure)
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','if(bK.w<.5){float m=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(m>.8)outgoingLight*=(.8+(m-.8)/(1.+(m-.8)*1.5))/m;}\n#include <opaque_fragment>')};
   return trim;
 }
 // Compile the actual materials without requesting the detailed model or its textures.
 st.warm=(group,{x,z},sample)=>{
  if(st.state<0||Math.hypot(x+4,z-1.5)>=LOAD)return;
  group.add(new THREE.Mesh(sample,kit.mat),new THREE.Mesh(sample,trim));
  // WebGLShadowMap uses a fixed cutoff for alpha-to-coverage.
  return new THREE.Mesh(sample,new THREE.MeshDepthMaterial({map:t,side:trim.side,alphaTest:.5}));
 };
 async function load(){st.state=1;try{kit.load();const[model,lace]=await Promise.all([readModel(),new THREE.ImageBitmapLoader().setOptions({premultiplyAlpha:'none',colorSpaceConversion:'none',imageOrientation:'flipY'}).loadAsync(print(BASE+'lace.webp'))]);while(kit.state===1)await new Promise(f=>setTimeout(f,60));if(kit.state<0)throw new Error('no sheets');
   scale=model.q;t.image=lace;t.needsUpdate=true;
   stand();for(const g of model.parts){await wait();const m=add(geometry(g,scale),g.name==='trim'?trim:kit.mat,g.name);if(!g.near)continue;const p={min:g.near.min,max:g.near.max,more:g.more,on:false},u=g.ranges,G=m.geometry,set=k=>G.setDrawRange(k[0],k[1]);set(u.mid);parts.push(p);
    p.m=m;m.onBeforeRender=()=>set(p.on?u.near:u.mid);m.onBeforeShadow=(r,o,c,s)=>set(p.on&&s.right<100?u.near:u.mid)}
   st.tris=model.tris;st.state=2}catch(e){console.warn('cathedral: the simple model stays,',e.message);st.state=-1;top.clear();parts=[]}}
 /** every picture: which level stands there */
 st.update=cam=>{if(st.state<0)return;cam.getWorldPosition(eye);const d=Math.hypot(eye.x+4,eye.z-1.5);if(!st.state){if(d<LOAD){first||=performance.now();if(performance.now()-first>2500)load()}return}if(st.state<2)return;const on=d<(top.visible?SHOW+12:SHOW)&&Math.abs(eye.y)<260;if(on!==top.visible){top.visible=on;for(const o of old.children)if(o.userData.old)o.visible=!on}if(!on)return;
  eye.applyMatrix4(inv).multiplyScalar(scale);for(const p of parts)p.d=Math.hypot(Math.max(p.min[0]-eye.x,0,eye.x-p.max[0]),Math.max(p.min[1]-eye.y,0,eye.y-p.max[1]),Math.max(p.min[2]-eye.z,0,eye.z-p.max[2]))-(p.on?2:0);
  parts.sort((a,b)=>a.d-b.d);parts.forEach((p,i)=>p.m.renderOrder=-3+i*.01);/* nearest part first, for the same reason */let n=0,sum=st.tris;for(const p of parts){const near=p.d<SEAM&&sum+p.more<=MOST;if(near)sum+=p.more;p.on=near;n+=near}st.drawn=sum;st.near=n};
 st.group=top;return st}
