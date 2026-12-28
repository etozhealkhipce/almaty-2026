// Street furniture of a tile as a list of places: T.things = [[x, z, turn, kind]], tile coordinates, front to −z before the turn. src/city/index.js draws it (src/props.js: ready-made models),
// solidsOf (sim.js) makes it solid by the footprints of the models (src/props-feet.json, written by tools/props/add.mjs). Benches, bins, containers and bicycle stands are those of OpenStreetMap
// (T.osm, public/props/places.bin); by rule there are a bin beside most shelters and cabinets at the walls of blocks of flats. The yards add theirs in yards.js. Runs in every job, before the solids. No three.
import {RES,N,TILE} from './sim.js';import {hash} from './series.js';import FEET from '../props-feet.json' with {type:'json'};
export {FEET};
/** public/props/places.bin, unpacked → Map 'i_j' → [[what, heading or −1, x, z]] */
export function readPlaces(b){const d=new DataView(b.buffer,b.byteOffset,b.byteLength),M=new Map();if(d.getUint32(0)!==0x504c4331)throw new Error('places.bin');for(let o=4;o+6<=b.length;){const k=d.getInt16(o,true)+'_'+d.getInt16(o+2,true),n=d.getUint16(o+4,true),l=[];o+=6;for(let i=0;i<n;i++,o+=6)l.push([b[o],b[o+1]?(b[o+1]-1)/254*Math.PI*2:-1,d.getUint16(o+2,true)/10,d.getUint16(o+4,true)/10]);M.set(k,l)}return M}
/** the footprint of a thing in the tile: [x, z, ux, uz, half length, half width] each */
export const feet=(x,z,ry,kind)=>{const c=Math.cos(ry),s=Math.sin(ry);return FEET[kind].b.map(([u,v,l,w])=>[x+u*c+v*s,z-u*s+v*c,c,-s,l,w])};
/** may it stand here? ok(code of the ground), door = metres it stays away from doors */
export function fits(T,a,x,z,ry,kind,{ok=c=>c===0||c===2||c===8||c===10||c===11,door=2.6,gap=.25,own=null}={}){const F=FEET[kind],r=F.r,keep=T.court?.keep;if(x<r+.6||z<r+.6||x>TILE-r-.6||z>TILE-r-.6)return false;
 for(const[bx,bz,ux,uz,l,w]of feet(x,z,ry,kind)){const L=l+.3,W=w+.3,n=Math.ceil(L/.4),m=Math.ceil(W/.4);for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){const p=bx+ux*L*i/n-uz*W*j/m,q=bz+uz*L*i/n+ux*W*j/m;const k=(q/RES|0)*N+(p/RES|0);if(!ok(a[k])||keep&&keep[k])return false}
  const near=(px,pz,g)=>{const dx=px-bx,dz=pz-bz;return Math.hypot(Math.max(0,Math.abs(dx*ux+dz*uz)-l),Math.max(0,Math.abs(dz*ux-dx*uz)-w))<g},R=l+w,by=(px,pz,g)=>Math.abs(px-bx)<R+g&&Math.abs(pz-bz)<R+g&&near(px,pz,g);
  for(const t of T.trees)if(by(t[0],t[1],.55))return false;for(const t of T.lamps)if(by(t[0],t[1],.5))return false;for(const t of T.posts||[])if(by(t.x,t.z,t.r+.3))return false;for(const L of[T.doors,T.fronts||[]])for(const d of L)if(Math.abs(d.x-bx)<R+door+1&&Math.abs(d.z-bz)<R+door+1&&near(d.x+Math.cos(d.a)*1.2,d.z+Math.sin(d.a)*1.2,door-1))return false;
  for(const g of T.gates||[])if(by(g.x,g.z,g.w/2+1.6))return false;for(const b of T.boxes||[])if(by(b.x,b.z,Math.hypot(b.hl,b.hw)+.2))return false;
  for(const f of T.fences||[]){const P=f.P;for(let i=0;i+3<P.length;i+=2){const e=R+.3;if(P[i]<bx-e&&P[i+2]<bx-e||P[i]>bx+e&&P[i+2]>bx+e||P[i+1]<bz-e&&P[i+3]<bz-e||P[i+1]>bz+e&&P[i+3]>bz+e)continue;const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((bx-P[i])*dx+(bz-P[i+1])*dz)/(dx*dx+dz*dz||1)));if(near(P[i]+dx*t,P[i+1]+dz*t,.2))return false}}
  if(kind!=='stop')for(const s of T.stops||[])if(by(s[0],s[1],2.15))return false;for(const v of T.zebras||[])if(by(v[0],v[1],v[3]/2+1.4))return false}
 for(const o of T.things||[])if(o!==own&&Math.hypot(o[0]-x,o[1]-z)<r+FEET[o[3]].r+gap-(r>1&&FEET[o[3]].r>1?0:.35))return false;return true}
/** ways near a point: [distance, foot x, foot z, half width, class] of the nearest, among those that match */
function way(L,x,z,want){let b=null,bd=1e9;for(const[P,i,w,c]of L){if(!want(c))continue;const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((x-P[i])*dx+(z-P[i+1])*dz)/(dx*dx+dz*dz||1))),qx=P[i]+dx*t,qz=P[i+1]+dz*t,d=Math.hypot(x-qx,z-qz);if(d<bd){bd=d;b=[d,qx,qz,w,c,dx,dz]}}return b}
export function furnish(T,X,Z,a){if(T.things)return;const out=T.things=[];if(!T.lines)return;const put=(x,z,ry,kind)=>out.push([x,z,ry,kind]);
 const seg=[];for(const l of T.lines)for(let i=0;i+3<l.P.length;i+=2)seg.push([l.P,i,l.w/2,l.cls]);const about=(x,z,r)=>seg.filter(([P,i])=>Math.min(P[i],P[i+2])<x+r&&Math.max(P[i],P[i+2])>x-r&&Math.min(P[i+1],P[i+3])<z+r&&Math.max(P[i+1],P[i+3])>z-r);
 // ---- kiosks of the zones: the place is found in zones/apply.js, solid as a box there
 for(const k of T.furniture?.kiosks||[])out.push([k.x,k.z,Math.atan2(k.q*k.g,-k.c*k.g),'kiosk']);
 // ---- what the map knows. A point of the map is good to a metre or two and often lies on the path itself: the thing goes to the edge of the way and looks at it
 const place=(x0,z0,kind,side,turn=0,face=-1)=>{const L=about(x0,z0,16),w=way(L,x0,z0,c=>c>4)||way(L,x0,z0,()=>true),dep=FEET[kind].b[0][3];let nx=0,nz=-1;const far=!w||w[0]>9;if(!far){nx=w[1]-x0;nz=w[2]-z0;let l=Math.hypot(nx,nz);if(l<.05){nx=-w[6];nz=w[5];l=Math.hypot(nx,nz)||1;if(hash(x0+X,z0+Z,71)<.5){nx=-nx;nz=-nz}}nx/=l;nz/=l}else if(face<0){const h=hash(x0+X,z0+Z,72)*4|0;nx=[0,1,0,-1][h];nz=[1,0,-1,0][h]}
  if(face>=0){nx=Math.sin(face);nz=-Math.cos(face)}const ry=Math.atan2(-nx,-nz)+turn,clear=(x,z)=>{for(const[P,i,h,c]of L){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],t=Math.max(0,Math.min(1,((x-P[i])*dx+(z-P[i+1])*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(x-P[i]-dx*t,z-P[i+1]-dz*t)<Math.min(h,1.1)+dep+.15)return false}return true};
  for(const u of[0,1.2,-1.2,2.4,-2.4])for(let d=0;d<=side;d+=.3)for(const m of d?[1,-1]:[1]){const x=x0-nx*d*m-nz*u,z=z0-nz*d*m+nx*u;if(clear(x,z)&&fits(T,a,x,z,ry,kind)){put(x,z,ry,kind);return[x,z,ry]}}return null};
 // the big parks have their own benches, the streets and yards the heavy ones with concrete feet
 const soft=(x,z)=>{let n=0;for(let k=0;k<16;k++){const p=x+Math.cos(k*.3927)*(k%2?14:7),q=z+Math.sin(k*.3927)*(k%2?14:7),c=p<0||q<0||p>=TILE||q>=TILE?0:a[(q/RES|0)*N+(p/RES|0)];if(c===1)n-=2;else if(c===4)n-=3;else n++}return n>11};
 const P=T.osm||[];for(const[what,face,x,z]of P){if(what<3){const cell=hash(Math.floor((x+X)/80)*80,Math.floor((z+Z)/80)*80,73);place(x,z,what===2?'bench_slab':soft(x,z)?cell<.5?'bench_iron':'bench_cast':cell<.7?'bench':'bench_cast',2.7,0,face)}}
 // ---- at the doors of the blocks of flats, where the map has none (courts.js)
 for(const[x,z,ry,kind]of T.court?.bench||[])if(!out.some(o=>o[3].startsWith('bench')&&Math.hypot(o[0]-x,o[1]-z)<3)&&fits(T,a,x,z,ry,kind,{door:2.4,ok:c=>c===0||c===10||c===11}))put(x,z,ry,kind);
 for(const[what,,x,z]of P)if(what===3)place(x,z,hash(Math.floor((x+X)/80)*80,Math.floor((z+Z)/80)*80,74)<.6?'bin':'bin_stone',2.7);
 for(const[what,,x,z]of P)if(what===4){const kind=hash(x+X,z+Z,75)<.6?'container':'container_dark',p=place(x,z,kind,5);if(p)for(const m of[1,-1]){const q=[p[0]+Math.cos(p[2])*1.75*m,p[1]-Math.sin(p[2])*1.75*m];if(fits(T,a,...q,p[2],kind))put(...q,p[2],kind)}}
 for(const[what,,x,z]of P)if(what===5)place(x,z,'rack',3);
 // ---- a bin beside the shelter
 for(const s of T.stops||[]){if(hash(s[0]+X,s[1]+Z,76)>.75||out.some(o=>o[3].startsWith('bin')&&Math.hypot(o[0]-s[0],o[1]-s[1])<9))continue;const c=Math.cos(s[2]),q=Math.sin(s[2]);for(const u of[2.75,-2.75,3.4,-3.4]){const x=s[0]+c*u,z=s[1]+q*u;if(fits(T,a,x,z,-s[2],'bin')){put(x,z,-s[2],'bin');break}}}
 // ---- cabinets of the power grid and the telephone at the blind ends of the blocks of flats
 for(const h of T.houses){if(h.gone||h.kind!==3||h.lv<3||h.flags&3)continue;const r=h.rings[0];if(hash(r[0]+X,r[1]+Z,77)>.42)continue;let A=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)A+=r[j]*r[i+1]-r[i]*r[j+1];const g=A>0?1:-1;let best=null,bl=1e9;for(let i=0;i<r.length;i+=2){const ax=r[i],az=r[i+1],bx=r[(i+2)%r.length],bz=r[(i+3)%r.length],l=Math.hypot(bx-ax,bz-az);if(l>7&&l<bl){bl=l;best=[ax,az,(bx-ax)/l,(bz-az)/l,l]}}
  if(!best)continue;const[ax,az,ux,uz,l]=best,nx=uz*g,nz=-ux*g,kind=hash(r[0]+X,r[1]+Z,78)<.5?'cabinet':'cabinet_wide',code=c=>c===0||c===2;for(const k of[.25,.75,.4,.6]){const x=ax+ux*l*k+nx*.95,z=az+uz*l*k+nz*.95,ry=Math.atan2(-nx,-nz);if(fits(T,a,x,z,ry,kind,{ok:code})){put(x,z,ry,kind);break}}}}
