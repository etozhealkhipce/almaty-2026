// The Ascension Cathedral from close by: every board, tooth and pane of the building after the last restoration (tools/models/cathedral, sizes from photographs, see
// its README). Loaded after the start and only when somebody is near; until then, far away and when a file is missing the model out of code (cathedral.js) stands there.
//   mid.bin   middle level of all parts, gold, panes, openwork and lamps in full as one mesh (trim); near.bin   full detail of the walls, drawn part by part within a few metres
//   sheets-c, sheets-n   five surfaces; house   occlusion, dirt and tone of every wall: format and material of the baked houses (landmarks/baked.js); lace   openwork
import {small,thin} from './small.js';import * as THREE from 'three';
import {print} from './print.js';
import {createBaked} from './landmarks/baked.js';
const BASE='./models/cathedral/',SHOW=230,LOAD=290,SEAM=22,MOST=150000;
const frame=()=>new Promise(f=>requestAnimationFrame(f)),bitmap={premultiplyAlpha:'none',colorSpaceConversion:'none'},aniso=[4,2,1];
// Allocate once, upload at most 1 MiB per frame and build the original mip chain only after the base level is complete.
async function upload(r,t){const image=t.image,{width:w,height:h,depth=1,data}=image,rows=Math.max(1,1048576/(w*4)|0),src=data?new THREE.DataTexture():new THREE.Texture(),at=new THREE.Vector3();
 t.source.dataReady=false;t.mipmapsAutoUpdate=false;t.needsUpdate=true;await frame();r.initTexture(t);
 const strip=async(y,z,n,width,mips=false)=>{const a=(z*h+y)*w*4;
  src.image=data?{width,height:n,data:data.subarray(a,a+width*n*4)}:await createImageBitmap(image,0,y,width,n,bitmap);
  try{await frame();t.mipmapsAutoUpdate=mips;r.copyTextureToTexture(src,t,null,at.set(0,y,z))}finally{if(!data)src.image.close()}
 };
 for(let z=0;z<depth;z++)for(let y=0;y<h;y+=rows)await strip(y,z,Math.min(rows,h-y),w);
 await strip(0,0,1,1,true);t.source.dataReady=true; // keep the original pixels for WebGL context restoration
}
// Three has no initGeometry: a zero-count draw makes it allocate both the vertex and index buffers.
async function uploadMeshes(r,meshes){const stage=new THREE.Scene(),cam=new THREE.OrthographicCamera(),target=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false}),mat=new THREE.MeshBasicMaterial(),probe=new THREE.Mesh(meshes[0].geometry,mat);probe.frustumCulled=false;stage.add(probe);
 try{await frame();let ready;const old=r.getRenderTarget();try{r.setRenderTarget(target);ready=r.compileAsync(stage,cam)}finally{r.setRenderTarget(old)}await ready;
  for(const m of meshes){await frame();const g=probe.geometry=m.geometry,{start,count}=g.drawRange,old=r.getRenderTarget();g.setDrawRange(0,0);
   try{r.setRenderTarget(target);r.render(stage,cam)}finally{g.setDrawRange(start,count);r.setRenderTarget(old)}}
 }finally{target.dispose();mat.dispose()}
}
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
 const add=(g,mat,name,shadow=true)=>{const m=new THREE.Mesh(g,mat);m.name='cathedral-'+name;m.castShadow=shadow;m.receiveShadow=true;m.matrixAutoUpdate=false;thin(m);top.add(m);return m};
 const t=new THREE.Texture(),trim=materials(),trimDepth=new THREE.MeshDepthMaterial({map:t,side:trim.side,alphaTest:.5}),wallDepth=new THREE.MeshDepthMaterial({side:THREE.BackSide});
 let renderer,warmMesh;st.prepare=(r,warm)=>{renderer=r;warmMesh=warm};
 function materials(){
   const base=kit.mat.onBeforeCompile;kit.mat.customProgramCacheKey=()=>'baked1-cathedral';kit.mat.onBeforeCompile=(s,r)=>{base(s,r);s.vertexShader=s.vertexShader.replace('varying vec2 bU,bM;','varying vec2 bU,bM;varying float bF;').replace('bL=aL.xy;','bL=aL.xy;bF=aL.z/255.;');s.fragmentShader=s.fragmentShader.replace(/if\(l<2\.5\)\{vec3 w=[^}]*\}/,'').replace('varying vec2 bU,bM;','varying vec2 bU,bM;varying float bF;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.84)*bF*bF*(.4+.6*bAO)*.42*uWx[1].y;')};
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
  const shadow=new THREE.Group();shadow.add(new THREE.Mesh(sample,trimDepth),new THREE.Mesh(sample,wallDepth));return shadow;
 };
 async function load(){st.state=1;let sheets;try{
   const[model,textures,lace]=await Promise.all([readModel(),kit.load(frame),new THREE.ImageBitmapLoader().setOptions({...bitmap,imageOrientation:'flipY'}).loadAsync(print(BASE+'lace.webp'))]);
   t.image=lace;if(!textures)throw new Error('no sheets');sheets=textures;
   scale=model.q;stand();let walls,metal;
   for(const g of model.parts){await frame();const isTrim=g.name==='trim',m=add(geometry(g,scale),isTrim?trim:kit.mat,g.name);m.customDepthMaterial=isTrim?trimDepth:wallDepth;if(isTrim)metal=m;else walls=m;if(!g.near)continue;const p={min:g.near.min,max:g.near.max,more:g.more,on:false},u=g.ranges,G=m.geometry,set=k=>G.setDrawRange(k[0],k[1]);set(u.mid);parts.push(p);
    p.m=m;m.onBeforeRender=()=>set(p.on?u.near:u.mid);m.onBeforeShadow=(r,o,c,s)=>set(p.on&&s.right<100?u.near:u.mid)}
   for(const m of [walls,metal]){await frame();await warmMesh(new THREE.Mesh(m.geometry,m.material));
    if(renderer.shadowMap.enabled){await frame();await warmMesh(new THREE.Mesh(m.geometry,m.customDepthMaterial),true)}}
   await uploadMeshes(renderer,top.children);
   for(const[i,sheet]of sheets.entries()){sheet.anisotropy=aniso[i];await upload(renderer,sheet);if(small.drop)sheet.image.data=null}await upload(renderer,t);
   st.tris=model.tris;st.state=2}catch(e){console.warn('cathedral: the simple model stays,',e.message);st.state=-1;for(const m of top.children)m.geometry.dispose();top.clear();parts=[];
    for(const sheet of sheets||[]){sheet.dispose();sheet.image.data=null}t.dispose();t.image?.close();t.image=null}}
 /** every picture: which level stands there */
 st.update=cam=>{if(st.state<0||!renderer)return;cam.getWorldPosition(eye);const d=Math.hypot(eye.x+4,eye.z-1.5);if(!st.state){if(d<LOAD){first||=performance.now();if(performance.now()-first>2500)load()}return}if(st.state<2)return;const on=d<(top.visible?SHOW+12:SHOW)&&Math.abs(eye.y)<260;if(on!==top.visible){top.visible=on;for(const o of old.children)if(o.userData.old)o.visible=!on}if(!on)return;
  eye.applyMatrix4(inv).multiplyScalar(scale);for(const p of parts)p.d=Math.hypot(Math.max(p.min[0]-eye.x,0,eye.x-p.max[0]),Math.max(p.min[1]-eye.y,0,eye.y-p.max[1]),Math.max(p.min[2]-eye.z,0,eye.z-p.max[2]))-(p.on?2:0);
  parts.sort((a,b)=>a.d-b.d);parts.forEach((p,i)=>p.m.renderOrder=-3+i*.01);/* nearest part first, for the same reason */let n=0,sum=st.tris;for(const p of parts){const near=p.d<SEAM&&sum+p.more<=MOST;if(near)sum+=p.more;p.on=near;n+=near}st.drawn=sum;st.near=n};
 st.group=top;return st}
