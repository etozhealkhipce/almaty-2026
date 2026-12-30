// Real trees near the player, out of the tiles that are loaded. Shapes, materials and levels of detail are those of src/trees.js: a small
// createTrees() is built once and its meshes are taken apart; here only the choice of who is drawn where is made anew every other frame.
import * as THREE from 'three';import {createTrees,shrubs} from '../trees.js';import {CASCADES,sunDir,sunShadow} from '../light.js';import {rng} from '../util.js';import {TREE} from './treelist.js';import {HAND} from './view.js';
const KINDS=['broad','poplar','pine','spruce','shrub'],SEEDS=[4,2,3,2,2];
const NEAR=34,MID=115,FARL=290,BAND=14,B0=[0,0,NEAR,NEAR+BAND,MID,MID+BAND*2,FARL,FARL+BAND*4,1e6,2e6],B1=[0,0,16,22,48,60,95,110,150,175],bands=B=>[0,1,2,3].map(i=>[B[2*i],B[2*i+3]]);
export async function createCityTrees({base='./tex/',cap=900}={}){
 const mine=shrubs.splice(0),list=[];// the centre's shrubs are kept for the centre's own list, not for this sample
 for(const kind of KINDS)for(let i=0;i<60;i++)list.push({x:i*3,z:0,h:10,kind,seed:i*7+1});
 const src=await createTrees(list,{base,near:NEAR,mid:MID});shrubs.push(...mine);
 // meshes come proto by proto, level by level; those of one level share their matrices
 const sets=[];{let last=null;for(const m of src.group.children){if(m.instanceMatrix!==last){last=m.instanceMatrix;sets.push([])}sets.at(-1).push(m)}}
 const want=SEEDS.reduce((a,b)=>a+b)*4;if(sets.length!==want)throw new Error('city trees: '+sets.length+' levels, expected '+want);
 const group=new THREE.Group();group.name='city-trees';const protos=[];let q=0;
 KINDS.forEach((kind,k)=>{for(let s=0;s<SEEDS[k];s++){const p={kind:k,B:bands(k===4?B1:B0),last:k===4?175:HAND[1]+12,sets:[],H:1};
  for(let L=0;L<4;L++){const src=sets[q++],small=k===4,set={A:{n:0,cap:0,mat:null,tin:null,src:src.filter(m=>m.renderOrder!==9),out:[]},/* what casts has a list of its own: a tree behind a house is not drawn, its shadow may be */S:{n:0,ns:[0,0],cap:0,mat:null,tin:null,src:src.filter(m=>m.renderOrder===9),out:[],small}};for(const c of[set.A,set.S])if(c.src.length)grow(c,k===4?256:L<2?64:256);p.sets.push(set)}
  const g=p.sets[0].A.out[0].geometry;g.computeBoundingBox();p.H=g.boundingBox.max.y;protos.push(p)}});
 const of=KINDS.map((_,k)=>protos.filter(p=>p.kind===k));
 function grow(set,cap){const mat=new THREE.InstancedBufferAttribute(new Float32Array(cap*16),16).setUsage(THREE.DynamicDrawUsage),tin=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(THREE.DynamicDrawUsage);if(set.mat){mat.array.set(set.mat.array);tin.array.set(set.tin.array)}
  const old=set.out;set.out=[];set.src.forEach((m,i)=>{const g=new THREE.BufferGeometry();g.index=m.geometry.index;for(const n in m.geometry.attributes)g.attributes[n]=m.geometry.attributes[n];g.setAttribute('iTint',tin);
   const o=new THREE.InstancedMesh(g,m.material,0);o.instanceMatrix=mat;o.frustumCulled=o.matrixAutoUpdate=false;o.customDepthMaterial=m.customDepthMaterial;o.renderOrder=m.renderOrder;o.castShadow=m.castShadow;o.receiveShadow=m.receiveShadow;
   if(set.ns){const cascade=set.out.length>=roles(set)?1:0;o.onBeforeShadow=(r,_,c,sc)=>{o.count=(sc===sunShadow.s?._cameras[0])===!cascade?set.ns[cascade]:0};o.onAfterShadow=()=>{o.count=0}}set.out.push(o);group.add(o)});
  for(const o of old){group.remove(o);o.instanceMatrix=new THREE.InstancedBufferAttribute(new Float32Array(16),16);o.dispose()}set.mat=mat;set.tin=tin;set.cap=cap}
 // casters of the near cascade come first, then the same number (leaf, wood) of the far one; bushes have the near one only
 function roles(set){const n=set.src.length;return set.small?n:Math.ceil(n/2)}
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),P=new THREE.Vector3(),E=new THREE.Euler();
 /** trees of a tile as jobs.treesOf makes them → what update() reads. X,Z = where the tile starts */
 function prepare(t,X,Z){const n=t.length/TREE,o={n,X,Z,m:new Float32Array(n*16),c:new Float32Array(n*4),h:new Float32Array(n),p:new Uint8Array(n),x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,y0:1e9,y1:-1e9,off:false};
  for(let i=0;i<n;i++){const k=i*TREE,R=rng((t[k]*73+t[k+2]*179|0)+3),L=of[t[k+4]|0]||of[0],p=L[Math.min(L.length-1,t[k+9]*L.length|0)],h=t[k+3],s=h/p.H,w=s*(.9+R()*.22);R();E.set((R()-.5)*.05,R()*6.283,(R()-.5)*.05);
   const x=t[k]+X,z=t[k+2]+Z;M.compose(P.set(x,t[k+1],z),Q.setFromEuler(E),S.set(w,s,w));o.m.set(M.elements,i*16);o.c[i*4]=t[k+5];o.c[i*4+1]=t[k+6];o.c[i*4+2]=t[k+7];o.c[i*4+3]=t[k+8];o.h[i]=h;o.p[i]=protos.indexOf(p);o.y0=Math.min(o.y0,t[k+1]);o.y1=Math.max(o.y1,t[k+1]+h);o.x0=Math.min(o.x0,x);o.x1=Math.max(o.x1,x);o.z0=Math.min(o.z0,z);o.z1=Math.max(o.z1,z)}return o}
 const tiles=new Set(),PV=new THREE.Matrix4(),fr=new THREE.Frustum(),sph=new THREE.Sphere(),box=new THREE.Box3(),eye=new THREE.Vector3(),lastE=new Float32Array(16);let half=0,changed=true;const stat={drawn:0,ms:0},late=[],seenBy=[[],[],[]];
 const put=(s,o,i)=>{if(s.n>=s.cap)grow(s,Math.ceil(s.cap*1.6));const a=s.n*16,m=o.m,A=s.mat.array,k=i*16;for(let j=0;j<16;j++)A[a+j]=m[k+j];const b=s.n*4,T=s.tin.array,c=i*4;T[b]=o.c[c];T[b+1]=o.c[c+1];T[b+2]=o.c[c+2];T[b+3]=o.c[c+3];s.n++};
 /** V = horizon of the houses (src/visible.js) or null */
 function update(camera,time,V=null){src.update(camera,time);eye.setFromMatrixPosition(camera.matrixWorld);const e=camera.matrixWorld.elements;let turn=0;for(let i=8;i<11;i++)turn+=Math.abs(e[i]-lastE[i]);
  const move=Math.abs(e[12]-lastE[12])+Math.abs(e[13]-lastE[13])+Math.abs(e[14]-lastE[14]);if(!changed&&(turn<1e-5&&move<1e-3||half++%2&&turn<.03&&move<(V?.004:.8)/* what comes out behind a corner is there in the same picture */))return;half=1;changed=false;lastE.set(e);const t0=performance.now();
  PV.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);fr.setFromProjectionMatrix(PV);const tv=Math.tan(camera.fov*Math.PI/360),nearCast=CASCADES[0][1]*Math.hypot(1,tv,tv*camera.aspect)+40,shadowFar=CASCADES[1][1]+45,sx=-sunDir.x/sunDir.y,sz=-sunDir.z/sunDir.y;
  for(const p of protos)for(const s of p.sets){s.A.n=s.S.n=0;s.S.ns[0]=s.S.ns[1]=0}let drawn=0;const R=HAND[1]+12,fx=-e[8],fy=-e[9],fz=-e[10];
  // three lists, near to far, so that the casters of each cascade form a prefix and near crowns hide far ones
  // a whole tile out of sight, with room for the shadows that fall into the picture
  for(const o of tiles){const g=45;box.min.set(o.x0-g,o.y0-g,o.z0-g);box.max.set(o.x1+g,o.y1+g,o.z1+g);o.off=!fr.intersectsBox(box)}
  for(const o of tiles){if(o.off)continue;const dx=Math.max(o.x0-eye.x,0,eye.x-o.x1),dz=Math.max(o.z0-eye.z,0,eye.z-o.z1);if(dx*dx+dz*dz>R*R)continue;const m=o.m;
   for(let i=0;i<o.n;i++){const k=i*16,ex=m[k+12]-eye.x,ez=m[k+14]-eye.z,dd=ex*ex+ez*ez;if(dd>R*R)continue;const d=Math.sqrt(dd),p=protos[o.p[i]];if(d>p.last)continue;const ring=d<nearCast?0:d<shadowFar?1:2;
    const h=o.h[i],slack=.4+d*.03,x=m[k+12],y=m[k+13],z=m[k+14];let r=ring;sph.center.set(x,y+h*.55,z);sph.radius=h*.62+slack;let seen=d<12||fr.intersectsSphere(sph);
    if(!seen){if(r===2)continue;sph.center.set(x+sx*h*.62,y,z+sz*h*.62);sph.radius=h*.72+(ring?3+d*.045:slack);/* the far shadows are kept for a while */if(!fr.intersectsSphere(sph))continue}else if(V&&V.behind(x,z,h*.5+.5,y+h*1.08+.3)){if(r===2)continue;seen=false}if(seen)drawn++;
    // the near cascade is asked only up to its end: deeper in the picture nothing looks at it
    if(!r&&Math.min((x-eye.x)*fx+(y+h*.5-eye.y)*fy+(z-eye.z)*fz,(x+sx*h-eye.x)*fx+(y-eye.y)*fy+(z+sz*h-eye.z)*fz)-h*.72-slack>CASCADES[0][1]+2)r=1;
    for(let L=0;L<4;L++)if(d>p.B[L][0]-1&&d<p.B[L][1]+1){const s=p.sets[L];if(seen)seenBy[ring].push(s.A,o,i);if(r<2&&s.S.src.length)late.push(r,s.S,o,i)}}}
  for(const l of seenBy){for(let q=0;q<l.length;q+=3)put(l[q],l[q+1],l[q+2]);l.length=0}
  for(let c=0;c<2;c++)for(let q=0;q<late.length;q+=4)if(late[q]===c){const s=late[q+1];put(s,late[q+2],late[q+3]);s.ns[1]=s.n;if(!c)s.ns[0]=s.n}late.length=0;
  for(const p of protos)for(const c of p.sets)for(const s of[c.A,c.S]){if(!s.mat)continue;for(const a of[s.mat,s.tin]){a.clearUpdateRanges();if(s.n){a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}for(const m of s.out){m.count=s.ns?0:s.n;m.visible=s.n>0}}
  stat.drawn=drawn;stat.ms=performance.now()-t0}
 /** other bushes (src/plants.js): forms = [[geometry of each level] for each of the two], height 1. Places, distances and shadows stay; the twigs are in the picture, so their meshes go */
 function dress(forms,map){const{mats,depth}=src.leaves(map,'shrub');of[4].forEach((p,i)=>{const F=forms[i%forms.length].map(g=>g.scale(p.H,p.H,p.H));p.sets.forEach((s,L)=>{const m=(g,k,more)=>({geometry:F[k],material:mats[k],customDepthMaterial:depth,...more});s.A.src=[m(0,L,{renderOrder:-4+L,castShadow:false,receiveShadow:true})];if(s.S.src.length)s.S.src=[m(0,Math.max(1,L),{renderOrder:9,castShadow:true,receiveShadow:false})];for(const c of[s.A,s.S])if(c.src.length)grow(c,c.cap)})});changed=true}
 return{group,update,prepare,dress,leaves:src.leaves,redo(){changed=true},add:o=>{tiles.add(o);changed=true},remove:o=>{tiles.delete(o);changed=true},stat,protos,shrubs:mine}}
