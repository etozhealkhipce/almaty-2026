// Materials for the shadow pass, one for each way of placing a mesh. three draws every caster with one and the same MeshDepthMaterial; when an instanced mesh follows a
// batched, a skinned or a plain one, that material needs another program each time, and three looks it up anew: about 15 times a picture, for nothing.
// The picture is the same. Not for materials that cut holes with a texture (map with alphaTest): those get a depth material of their own from three.
import {MeshDepthMaterial,Box3,Sphere} from 'three';import {sunShadow,sunDir,CASCADES,farMisses} from './light.js';
const made={};
/** tint: the mesh has, or will get, a colour per instance */
export function castAs(mesh,tint=!!(mesh.instanceColor||mesh._colorsTexture)){const m=mesh.material;if(m.alphaMap||m.map&&m.alphaTest>0||m.alphaToCoverage)return mesh;
 const kind=mesh.isBatchedMesh?'batched':mesh.isInstancedMesh?'instanced':mesh.isSkinnedMesh?'skinned':'';if(kind)mesh.customDepthMaterial=made[kind+tint]??=new MeshDepthMaterial();return mesh}

const box=new Box3(),ball=new Sphere(),isNear=c=>c===sunShadow.s?._cameras[0];
/** Of a batch each cascade gets only the instances whose shadow can fall into it: the near one nothing from the far end of the street, the far one nothing from beside the rider.
 *  The others stay in the list of the multi-draw with no triangles, so nothing is uploaded. The batch lies in the world without a turn and is not sorted.
 *  coarse(id) = the plainer shape of a geometry for the far cascade, where a texel is as wide as a hand */
export function castPart(B,coarse=null){const was=new Int32Array(B.maxInstanceCount),from=new Int32Array(B.maxInstanceCount),before=B.onBeforeShadow;let n=0;
 B.onBeforeShadow=function(r,o,cam,sc,...a){before.call(this,r,o,cam,sc,...a);const near=isNear(sc),C=this._multiDrawCounts,A=this._multiDrawStarts,bytes=this.geometry.index.array.BYTES_PER_ELEMENT,I=this._instanceInfo,P=this._matricesTexture.image.data,e=cam.matrixWorld.elements,sx=-sunDir.x/sunDir.y*1.15,sz=-sunDir.z/sunDir.y*1.15,end=CASCADES[0][1]+1,farEnd=CASCADES[1][1]+1;n=0;
  for(let i=0;i<I.length;i++){const q=I[i];if(!q.visible||!q.active)continue;const k=i*16,g=q.geometryIndex,top=this.getBoundingBoxAt(g,box).max.y,R=this.getBoundingSphereAt(g,ball).radius+Math.hypot(ball.center.x,ball.center.z),x=P[k+12]-e[12],y=P[k+13]-e[13],z=P[k+14]-e[14];was[n]=C[n];from[n]=A[n];const u=-(x*e[8]+y*e[9]+z*e[10]),uS=u-top*(sx*e[8]+sz*e[10]),near0=Math.min(u,uS)-R-top*.3;
   if(near){if(near0>end)C[n]=0}else if(farMisses(Math.hypot(x,y,z)+R,top)||near0>farEnd)C[n]=0;else if(coarse){const s=this._geometryInfo[coarse(g)];A[n]=s.start*bytes;C[n]=s.count}n++}};
 B.onAfterShadow=function(){const C=this._multiDrawCounts,A=this._multiDrawStarts;for(let i=0;i<n;i++){C[i]=was[i];A[i]=from[i]}};return B}
/** a mesh of figures that never stand farther than d metres from a lens of the usual width: not for the far cascade while their shadows are short */
export function castClose(m,d,top=2.2){let n=0;m.onBeforeShadow=(r,o,cam,sc)=>{n=m.count;if(!isNear(sc)&&farMisses(d*.5543/Math.min(.5543,Math.tan(cam.fov*Math.PI/360)),top))m.count=0};m.onAfterShadow=()=>{m.count=n};return m}
/** an instanced mesh whose first m.userData.close instances are all that the near cascade can need */
export function castFirst(m){let n=0;m.onBeforeShadow=(r,o,cam,sc)=>{n=m.count;if(isNear(sc))m.count=Math.min(n,m.userData.close??n)};m.onAfterShadow=()=>{m.count=n};return m}
/** how far from the eye something so high still throws a shadow into the near cascade */
export function nearReach(cam,top){const t=Math.tan(cam.fov*Math.PI/360);return CASCADES[0][1]*Math.hypot(1,t,t*cam.aspect)+top*1.3*Math.hypot(sunDir.x,sunDir.z)/sunDir.y+4}
