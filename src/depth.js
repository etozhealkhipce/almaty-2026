// Materials for the shadow pass, one for each way of placing a mesh. three draws every caster with one and the same MeshDepthMaterial; when an instanced mesh follows a
// batched, a skinned or a plain one, that material needs another program each time, and three looks it up anew: about 15 times a picture, for nothing.
// The picture is the same. Not for materials that cut holes with a texture (map with alphaTest): those get a depth material of their own from three.
import {MeshDepthMaterial} from 'three';
const made={};
/** tint: the mesh has, or will get, a colour per instance */
export function castAs(mesh,tint=!!(mesh.instanceColor||mesh._colorsTexture)){const m=mesh.material;if(m.alphaMap||m.map&&m.alphaTest>0||m.alphaToCoverage)return mesh;
 const kind=mesh.isBatchedMesh?'batched':mesh.isInstancedMesh?'instanced':mesh.isSkinnedMesh?'skinned':'';if(kind)mesh.customDepthMaterial=made[kind+tint]??=new MeshDepthMaterial();return mesh}
