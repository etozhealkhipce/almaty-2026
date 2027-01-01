import * as THREE from 'three';
import {CASCADE_LAYER,sunShadow} from '../light.js';

// The affine matrix's last row is constant. Carry the original tint and wind seed
// there instead of fetching a second texture. Restore it before Three uses it.
function material(source){
 const m=source.clone();if(source.defines)m.defines={...source.defines};
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'-city-batch';
 m.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  s.vertexShader=s.vertexShader.replace('attribute vec4 iTint;', 'vec4 iTint;').replace('#include <batching_vertex>', `#include <batching_vertex>
   iTint = vec4(batchingMatrix[0].w, batchingMatrix[1].w, batchingMatrix[2].w, batchingMatrix[3].w);
   batchingMatrix[0].w = 0.0; batchingMatrix[1].w = 0.0; batchingMatrix[2].w = 0.0; batchingMatrix[3].w = 1.0;
   #define CITY_TREE_BATCH
   #define instanceMatrix batchingMatrix
  `);
 };
 return m;
}

// Keep the order and uniforms of each level. Broad trees and poplars have
// identical leaf uniforms; in the depth pass only wood vs leaf matters.
export function treeBatches(group,protos,forms){
 const parts=new Map(),batches=[];
 function collect(set,f){
  set.batch=[];
  for(const m of set.src){
   const key=set.ns?m.customDepthMaterial:m.geometry.attributes.aLeaf?`${m.renderOrder}:${f.thin}:${f.turn}`:m.material;
   if(!parts.has(key))parts.set(key,[]);
   parts.get(key).push({set,m});
  }
 }
 for(const p of protos)if(p.near){
  for(const {A} of p.sets)collect(A,forms[p.id]);
  collect(p.near,forms[p.id]);
 }
 for(const list of parts.values()){
  const {m,set}=list[0],shadow=!!set.ns;
  const B=new THREE.BatchedMesh(64,list.reduce((a,{m})=>a+m.geometry.attributes.position.count,0),list.reduce((a,{m})=>a+m.geometry.index.count,0),material(m.material));
  B.sortObjects=B.perObjectFrustumCulled=B.frustumCulled=B.matrixAutoUpdate=false;
  // Culling is already done. Do not derive a sort centre from packed matrices.
  B.boundingSphere=new THREE.Sphere(new THREE.Vector3(),Infinity);
  B.castShadow=shadow;B.receiveShadow=!shadow;B.renderOrder=m.renderOrder;
  if(shadow){
   B.layers.set(CASCADE_LAYER[0]);B.customDepthMaterial=material(m.customDepthMaterial);
   // Three caches the draw count across frames. Park it outside the near pass.
   const before=B.onBeforeShadow;let count=0;
   B.onBeforeShadow=function(r,o,c,sc,g,d){if(sc!==sunShadow.s?._cameras[0])return;this._multiDrawCount=count;before.call(this,r,o,c,sc,g,d);count=this._multiDrawCount};
   B.onAfterShadow=function(){this._multiDrawCount=0};B.onBeforeRender=()=>{};
  }
  const b={B,n:0,last:0};batches.push(b);group.add(B);
  for(const {set,m} of list){
   const g=new THREE.BufferGeometry();g.index=m.geometry.index;
   for(const [name,a] of Object.entries(m.geometry.attributes))if(name!=='iTint')g.setAttribute(name,a);
   set.batch.push({b,id:B.addGeometry(g)});
  }
 }
 function put(set,o,i){
  for(const {b,id} of set.batch){
   const B=b.B,k=b.n++;
   if(k===B.maxInstanceCount)B.setInstanceCount(k*2);
   if(k===B.instanceCount)B.addInstance(id);
   else{B.setGeometryIdAt(k,id);if(k>=b.last)B.setVisibleAt(k,true)}
   // Pack straight into Three's buffer and flag the upload once per batch.
   const a=B._matricesTexture.image.data,d=k*16,s=i*16,c=i*4;
   for(let j=0;j<16;j++)a[d+j]=o.m[s+j];
   for(let j=0;j<4;j++)a[d+4*j+3]=o.c[c+j];
  }
 }
 function send(){for(const b of batches){
  if(b.n)b.B._matricesTexture.needsUpdate=true;
  for(let i=b.n;i<b.last;i++)b.B.setVisibleAt(i,false);
  b.B.visible=b.n>0;b.last=b.n;b.n=0;
 }}
 return{put,send};
}
