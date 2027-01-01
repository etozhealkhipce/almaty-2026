// The Ascension Cathedral from close by: every board, tooth and pane of the building after the last restoration (tools/models/cathedral, sizes from photographs, see
// its README). Loaded after the start and only when somebody is near; until then, far away and when a file is missing the model out of code (cathedral.js) stands there.
//   mid.bin   middle level of all parts, gold, panes, openwork and lamps in full as one mesh (trim); near.bin   full detail of the walls, drawn part by part within a few metres
//   sheets-c, sheets-n   five surfaces; house   occlusion, dirt and tone of every wall: format and material of the baked houses (landmarks/baked.js); lace   openwork
import {small,thin} from './small.js';import * as THREE from 'three';
import {print} from './print.js';
import {createBaked} from './landmarks/baked.js';
const BASE='./models/cathedral/',TILE=[1.6,2.4,3.2,1,1.6],SHOW=230,LOAD=290,SEAM=22,MOST=150000,lin=v=>v<.04045?v/12.92:((v+.055)/1.055)**2.4;
const wait=()=>new Promise(f=>setTimeout(f)),aniso={};
async function unpack(name){const r=await fetch(print(BASE+name));if(!r.ok)throw new Error(name+' '+r.status);let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31&&b[1]===139)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const n=new DataView(b.buffer).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));let at=4+n;
 /** bytes of one weight lie side by side */const take=(T,k)=>{const w=T.BYTES_PER_ELEMENT,o=new Uint8Array(k*w);for(let j=0;j<w;j++)for(let i=0,s=at+j*k;i<k;i++)o[i*w+j]=b[s+i];at+=k*w;return new T(o.buffer)};
 for(const g of head.groups){g.len=take(Uint8Array,g.faces);g.mat=take(Uint8Array,g.faces);g.chart=take(Uint8Array,g.faces);g.ao=take(Uint8Array,g.faces);g.tone=take(Uint8Array,g.faces);g.pos=take(Int16Array,g.verts*3);g.nor=take(Int8Array,3*(g.vn?g.verts:g.faces));if(g.uvs)g.uv=take(Uint16Array,g.uvs*2)}return head}
/** floodlights stand on the ledges and on the lawns: strongest right above them; walls bright, roofs, domes and the gable over the porch dark, no window lit (photographs of April and September 2024) */
const LEDGE=[[.2,9,.9],[6.9,11,1],[13.3,5,.8],[16.6,7,.6],[21.2,2.6,1],[23.9,2.2,1],[26.9,7,.75],[19.8,1.6,1],[24.3,3,.7],[30.6,3,.8],[34,5,.6]];
const flood=(x,y,z,nx,ny,g,m)=>{let f=0;if(m===1&&ny>.2||m===3&&ny>.12)return .06;if(m===4)return .12;if(g==='W'&&x<-35.5&&y>7.2)return .3;const cap=g==='W'&&x<-35.5&&y>1.5&&Math.abs(z)<3.1?.76:1;for(const[a,h,s]of LEDGE)if(y>=a-.1&&y<a+h)f=Math.max(f,s*(1-(y-a)/h));f*=ny>.6?.12:1;return Math.min(cap,f*(nx<-.5?1:.85)+.05)};
/** what glitters, by material layer -1 gold, -2 panes, -3 lamps, -4 openwork, -5 stamped doors: metal, roughness, share of the floodlight, own light */
const KIND=[0,[255,92,.8,0],[20,26,.12,0],[0,110,0,255],[0,150,.85,0],[60,120,.4,0]];
/** a group as geometry: places on the sheets from the plane of each face, colour from the table */
function geometry(g,H,plain){const V=g.verts,p=new Int16Array(V*4),n=new Int8Array(V*4),u=new Float32Array(V*2),L=new Uint8Array(V*4),T=new Uint8Array(V*4),K=plain&&new Uint8Array(V*4),h=new Uint16Array(V*2),I=new Uint32Array(g.tris*3),q=H.q/32767,C=H.rgb,key=new Float32Array(g.faces),from=new Uint32Array(g.faces);let v=0,i=0,uv=0,X=0,Y=0,Z=0;
 for(let f=0;f<g.faces;f++){const k=g.len[f],m=g.mat[f],l=H.mat[m][0],c=g.chart[f],ch=c&&H.charts[c-1],a=g.ao[f]/255,s=(plain?1:.45+.55*a)*g.tone[f]/128,own=l===3||l<0,w=l>=0?TILE[l]:1;let nx,ny,nz;if(!g.vn){nx=g.nor[f];ny=g.nor[g.faces+f];nz=g.nor[2*g.faces+f]}
  let fx,fy,fz;if(g.vn){fx=g.nor[v];fy=g.nor[V+v];fz=g.nor[2*V+v]}else{fx=nx;fy=ny;fz=nz}const up=Math.abs(fy)>91,d=Math.hypot(fx,fz)||1,tx=fz/d,tz=-fx/d;
  for(let j=0;j<k;j++,v++){X+=g.pos[v];Y+=g.pos[V+v];Z+=g.pos[2*V+v];if(g.vn){nx=g.nor[v];ny=g.nor[V+v];nz=g.nor[2*V+v]}p[v*4]=X;p[v*4+1]=Y;p[v*4+2]=Z;n[v*4]=nx;n[v*4+1]=ny;n[v*4+2]=nz;const x=X*q,y=Y*q,z=Z*q;
   if(own){u[v*2]=g.uv[uv]/65535;u[v*2+1]=g.uv[g.uvs+uv]/65535;uv++}else if(up){u[v*2]=x/w;u[v*2+1]=-z/w}else{u[v*2]=(x*tx+z*tz)/w;u[v*2+1]=y/w}
   if(plain){const k=KIND[-l];K[v*4]=k[0];K[v*4+1]=k[1];K[v*4+2]=255*flood(x,y,z,nx/127,ny/127,'',l)*k[2];K[v*4+3]=k[3]}L[v*4]=Math.max(0,l);L[v*4+1]=ch?2:0;L[v*4+2]=255*flood(x,y,z,nx/127,ny/127,g.name,l);for(let e=0;e<3;e++)T[v*4+e]=Math.min(255,C[m][e]*s*(plain?255:128));T[v*4+3]=255;
   if(ch){h[v*2]=Math.min(65535,Math.max(0,(x*ch[0]+y*ch[1]+z*ch[2]+ch[3])/H.size*65535));h[v*2+1]=Math.min(65535,Math.max(0,(x*ch[4]+y*ch[5]+z*ch[6]+ch[7])/H.size*65535))}}
  from[f]=v-k;{const a=v-k,e=(p[a*4]+p[a*4+8])/2*q-g.c[0],o=(p[a*4+1]+p[a*4+9])/2*q-g.c[1],w=(p[a*4+2]+p[a*4+10])/2*q-g.c[2];key[f]=-(e*fx+o*fy+w*fz)}}
 // outermost faces first: what they hide is thrown away before it is shaded, a pixel runs the shader 1.3 times instead of 2.3 (tools/models/cathedral/cost.py)
 const order=new Uint32Array(g.faces);for(let f=0;f<g.faces;f++)order[f]=f;order.sort((a,b)=>key[a]-key[b]);for(const f of order)for(let a=from[f],j=2;j<g.len[f];j++){I[i++]=a;I[i++]=a+j-1;I[i++]=a+j}
 const G=new THREE.BufferGeometry(),A=(a,b,k,o)=>G.setAttribute(a,new THREE.BufferAttribute(b,k,o));A('position',p,4,true);A('normal',n,4,true);if(plain){A('uv',u,2);A('color',T,4,true);A('aK',K,4,true)}else{A('aUv',u,2);A('aL',L,4);A('aT',T,4,true);A('aH',h,2,true)}G.setIndex(new THREE.BufferAttribute(I,1));G.boundingSphere=new THREE.Sphere(new THREE.Vector3(...g.c).divideScalar(H.q),g.r/H.q);G.boundingBox=new THREE.Box3(new THREE.Vector3(...g.min).divideScalar(H.q),new THREE.Vector3(...g.max).divideScalar(H.q));return G}
/** middle and full level of a part in ONE geometry: a draw range picks the level, so the shadow of the wide cascade can take the light one while the picture shows the full one */
function both(a,b){const G=new THREE.BufferGeometry(),n=a.attributes.position.count;for(const k in a.attributes){const p=a.attributes[k],q=b.attributes[k],t=new p.array.constructor(p.array.length+q.array.length);t.set(p.array);t.set(q.array,p.array.length);G.setAttribute(k,new THREE.BufferAttribute(t,p.itemSize,p.normalized))}
 const i=a.index.array,j=b.index.array,t=new Uint32Array(i.length+j.length);t.set(i);for(let k=0;k<j.length;k++)t[i.length+k]=j[k]+n;G.setIndex(new THREE.BufferAttribute(t,1));G.boundingSphere=a.boundingSphere.clone().union(b.boundingSphere);G.boundingBox=a.boundingBox.clone().union(b.boundingBox);G.userData={mid:[0,i.length],near:[i.length,j.length]};return G}
/** old: group of the model out of code; mats: its gold and glass */
export function createNear(old,mats){const top=new THREE.Group(),kit=createBaked(BASE),st={state:small.on?-1:0/* 100 MB: not on a phone */,near:0};top.matrixAutoUpdate=false;top.visible=false;top.name='cathedral-near';let H=null,parts=[],first=0;const eye=new THREE.Vector3(),inv=new THREE.Matrix4();
 // the ground of the centre is one sheared plane; walls stand upright in it, on the height of the west plinth
 const stand=()=>{const e=(old.parent?old.parent.matrixWorld:new THREE.Matrix4()).elements,sx=e[1],sz=e[9];old.updateMatrix();const local=old.matrix.clone(),un=new THREE.Matrix4().set(1,0,0,0,-sx,1,-sz,.031,0,0,1,0,0,0,0,1);top.matrix.copy(local.clone().invert().multiply(un).multiply(local)).multiply(new THREE.Matrix4().makeScale(H.q,H.q,H.q));top.matrixWorldNeedsUpdate=true;top.updateMatrixWorld(true);inv.copy(top.matrixWorld).invert()};
 const add=(g,mat,name,shadow=true)=>{const m=new THREE.Mesh(g,mat);m.name='cathedral-'+name;m.castShadow=shadow;m.receiveShadow=true;m.matrixAutoUpdate=false;thin(m);top.add(m);return m};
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
 async function load(){st.state=1;try{kit.load();const[mid,near,lace]=await Promise.all([unpack('mid.bin'),unpack('near.bin'),new THREE.ImageBitmapLoader().setOptions({premultiplyAlpha:'none',colorSpaceConversion:'none',imageOrientation:'flipY'}).loadAsync(print(BASE+'lace.webp'))]);while(kit.state===1)await new Promise(f=>setTimeout(f,60));if(kit.state<0)throw new Error('no sheets');
   H=mid;H.rgb=H.mat.map(m=>[1,3,5].map(i=>lin(parseInt(m[1].slice(i,i+2),16)/255)));near.rgb=H.rgb;near.mat=H.mat;near.charts=H.charts;near.size=H.size;
   t.image=lace;t.needsUpdate=true;
   stand();const by=Object.fromEntries(near.groups.map(g=>[g.name,g]));let tris=0;for(const g of mid.groups){const own=g.name==='trim';await wait();const d=by[g.name];let G=geometry(g,H,own);tris+=g.tris;if(d){await wait();G=both(G,geometry(d,near,false))}const m=add(G,own?trim:kit.mat,g.name);if(!d)continue;const p={min:d.min,max:d.max,more:d.tris-g.tris,on:false},u=G.userData,set=k=>G.setDrawRange(k[0],k[1]);set(u.mid);parts.push(p);
    p.m=m;m.onBeforeRender=()=>set(p.on?u.near:u.mid);m.onBeforeShadow=(r,o,c,s)=>set(p.on&&s.right<100?u.near:u.mid)}
   for(const g of mid.groups.concat(near.groups))for(const k of['len','mat','chart','ao','tone','pos','nor','uv'])delete g[k];st.tris=tris;st.state=2}catch(e){console.warn('cathedral: the simple model stays,',e.message);st.state=-1;top.clear();parts=[]}}
 /** every picture: which level stands there */
 st.update=cam=>{if(st.state<0)return;cam.getWorldPosition(eye);const d=Math.hypot(eye.x+4,eye.z-1.5);if(!st.state){if(d<LOAD){first||=performance.now();if(performance.now()-first>2500)load()}return}if(st.state<2)return;const on=d<(top.visible?SHOW+12:SHOW)&&Math.abs(eye.y)<260;if(on!==top.visible){top.visible=on;for(const o of old.children)if(o.userData.old)o.visible=!on}if(!on)return;
  eye.applyMatrix4(inv).multiplyScalar(H.q);for(const p of parts)p.d=Math.hypot(Math.max(p.min[0]-eye.x,0,eye.x-p.max[0]),Math.max(p.min[1]-eye.y,0,eye.y-p.max[1]),Math.max(p.min[2]-eye.z,0,eye.z-p.max[2]))-(p.on?2:0);
  parts.sort((a,b)=>a.d-b.d);parts.forEach((p,i)=>p.m.renderOrder=-3+i*.01);/* nearest part first, for the same reason */let n=0,sum=st.tris;for(const p of parts){const near=p.d<SEAM&&sum+p.more<=MOST;if(near)sum+=p.more;p.on=near;n+=near}st.drawn=sum;st.near=n};
 st.group=top;return st}
