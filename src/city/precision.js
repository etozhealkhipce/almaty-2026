// Far from the origin a 32-bit float is a millimetre or two wide, and a vertex shader that multiplies big numbers loses more: things tremble.
// Plain meshes are safe (three multiplies model and view in doubles). Instances are not: their positions go through the view matrix in the shader.
// This changes the shared chunk once, before any material is compiled: first subtract the camera, then turn. Import it before the first render.
import {ShaderChunk} from 'three';
const OLD='mvPosition = modelViewMatrix * mvPosition;';
if(!ShaderChunk.project_vertex.includes('cityRel')){
 if(!ShaderChunk.project_vertex.includes(OLD))console.warn('project_vertex changed: instances may tremble far from the centre');
 ShaderChunk.project_vertex=ShaderChunk.project_vertex.replace(OLD,`
#if ( defined( USE_INSTANCING ) && ! defined( USE_BATCHING ) ) || defined( CITY_TREE_BATCH )
	{ vec3 cityRel = ( modelMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 ) ).xyz - cameraPosition;
	mvPosition = vec4( mat3( viewMatrix ) * ( mat3( modelMatrix ) * ( mat3( instanceMatrix ) * transformed ) + cityRel ), 1.0 ); }
#else
	${OLD}
#endif`)}
export {};
