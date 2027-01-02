// What belongs to the action camera (camera.js, key B) besides the lens: the rider as it sees him, and the marks a recording carries.
import * as THREE from 'three';
const SEEN=/^(fore|hand|thumb|index|rest|ring|pink|tw|thigh|shin|foot|toe)/,cuts=new WeakMap();
/** the same skin without trunk, head and upper arms: the lens hangs inside of them. The shadow on the ground is a mesh of its own and stays whole */
function cut(mesh){
 const G=mesh.geometry;if(G.userData.full)return;let g=cuts.get(G);
 if(!g){const si=G.attributes.skinIndex,sw=G.attributes.skinWeight,I=G.index,seen=mesh.skeleton.bones.map(b=>SEEN.test(b.name)),out=[],ok=new Uint8Array(si.count);
  for(let i=0;i<si.count;i++){let s=0;for(let k=0;k<4;k++)if(seen[si.getComponent(i,k)])s+=sw.getComponent(i,k);ok[i]=s>.12?1:0}
  for(let i=0;i<I.count;i+=3){const a=I.getX(i),b=I.getX(i+1),c=I.getX(i+2);if(ok[a]&&ok[b]&&ok[c])out.push(a,b,c)}
  g=new THREE.BufferGeometry();for(const k in G.attributes)g.setAttribute(k,G.attributes[k]);g.morphAttributes=G.morphAttributes;g.morphTargetsRelative=G.morphTargetsRelative;g.boundingSphere=G.boundingSphere;g.setIndex(out);g.userData.full=G;cuts.set(G,g)}
 mesh.geometry=g}
/** his elbows go wherever he works, but a cut arm must not be seen: for the picture each forearm turns about its hand until it leaves over the lower edge. Only the skin is turned, his bones stay as they are */
const H=new THREE.Vector3(),F=new THREE.Vector3(),W=new THREE.Vector3(),Q=new THREE.Quaternion(),X=new THREE.Matrix4(),Y=new THREE.Matrix4();
function bendArms(sk,cam,seen){
 const own=sk.update,by=n=>sk.bones.find(b=>b.name===n),arms=['L','R'].map((k,i)=>({hand:by('hand'+k),fore:by('fore'+k),side:i?1:-1,all:['fore','tw','arm'].map(n=>by(n+k)).filter(Boolean)})),kept=[];
 sk.update=function(){if(seen()!==1)return own.call(this);kept.length=0;
  for(const a of arms){if(!a.hand||!a.fore)continue;H.setFromMatrixPosition(a.hand.matrixWorld);F.setFromMatrixPosition(a.fore.matrixWorld).sub(H).normalize();W.set(a.side*.34,-.52,-.20).applyMatrix4(cam.matrixWorld).sub(H).normalize();
   X.makeTranslation(H.x,H.y,H.z).multiply(Y.makeRotationFromQuaternion(Q.setFromUnitVectors(F,W))).multiply(Y.makeTranslation(-H.x,-H.y,-H.z));
   for(const b of a.all){kept.push(b,b.matrixWorld.clone());b.matrixWorld.premultiply(X)}}
  own.call(this);for(let i=0;i<kept.length;i+=2)kept[i].matrixWorld.copy(kept[i+1])}}
const two=n=>String(Math.floor(n)).padStart(2,'0');
export function createFilm({player,clock,cam}){
 let on=false,now=0,bent=null,box=null,time,data,T=0,said='';
 return{
  /** live: 0 the usual camera, 1 the action camera, 2 the same looking back at him */
  update(hero,live,dt){
   now=live;if(live===1&&hero&&bent!==hero.mesh.skeleton)bendArms(bent=hero.mesh.skeleton,cam,()=>now);
   if(hero&&(live||on))for(const m of hero.group.children)if(m.isSkinnedMesh&&m.name!=='hero-shadow'){if(live===1)cut(m);else{const G=m.geometry.userData.full;if(G)m.geometry=G}}
   if(!!live!==on){on=!!live;document.body.classList.toggle('filming',on);if(on)T=0;if(!box){box=document.createElement('div');box.className='film';box.setAttribute('aria-hidden','true');const r=document.createElement('div');r.append(document.createElement('i'),'REC ',time=document.createElement('b'));data=document.createElement('div');box.append(r,data);document.body.append(box)}}
   if(!on)return;T+=dt;const a=`${two(T/3600)}:${two(T/60%60)}:${two(T%60)}`;if(a===said)return;said=a;time.textContent=a;
   const d=new Date(),m=clock();data.textContent=`${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}  ${two(m/60%24)}:${two(m%60)}  ${Math.round(Math.abs(player.v)*3.6)} km/h`}}}
