// Granite slabs of 1.2 x 0.6 m in half bond, for stairs and squares that a zone lays itself (S.slab in draw(kit), a Sheet of ground.js).
// uv = metres along and across the course, colour of the corner = tone of the stone (linear), its fourth number = dirt 0…1. The joints fade out before they flicker.
import * as THREE from 'three';import {NOISE} from '../util.js';
export function slabMaterial(){const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.86,metalness:0});m.customProgramCacheKey=()=>'city-slab';
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aS;varying vec4 vS;varying vec2 vG,vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xz+modelMatrix[3].xz;vS=aS;vT=uv;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vS;varying vec2 vG,vT;'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>
{vec2 q=vT/vec2(1.2,.6);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=(q-id)*vec2(1.2,.6),e=min(f,vec2(1.2,.6)-f);float w=length(fwidth(vT)),near=1.-smoothstep(.05,.35,w);
 float joint=(1.-smoothstep(.004,.007+w,min(e.x,e.y)))*near,tone=.86+.26*h21(mod(id,289.)+3.7),speck=mix(1.,.82+.36*grain(vT*70.),1.-smoothstep(.006,.03,w)),stain=.86+.28*fbm(vG*.45);
 float dirt=clamp(vS.a*(.45+1.1*fbm(vG*2.3))+.12*smoothstep(.55,.75,fbm(vG*.8+11.)),0.,.85);
 vec3 c=vS.rgb*tone*speck*stain;c=mix(c,vec3(.085,.07,.052),dirt*.75);diffuseColor.rgb=c*(1.-.62*joint);}`)};return m}
