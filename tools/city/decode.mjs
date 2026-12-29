// Reader for public/city/*.bin, see src/city/FORMAT.md. No dependencies: node, page, worker.
export const U=.05,TILE=512;
const TD=new TextDecoder();
export async function gunzip(buf){return new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
function reader(b,p=0,end=b.length){
 const r={get p(){return p},get end(){return p>=end},x:0,z:0,y:0,
  u8:()=>b[p++],
  v:()=>{let a=0,m=1,c;do{c=b[p++];a+=(c&127)*m;m*=128}while(c&128);return a},
  s:()=>{const a=r.v();return a%2?-(a+1)/2:a/2},
  str:()=>{const n=b[p++],t=TD.decode(b.subarray(p,p+n));p+=n;return t},
  pt:k=>{r.x+=r.s();r.z+=r.s();return[r.x*k,r.z*k]},
  run:k=>{const n=r.v(),o=new Array(n*2);for(let i=0;i<n;i++){r.x+=r.s();r.z+=r.s();o[2*i]=r.x*k;o[2*i+1]=r.z*k}return o},
  list:f=>{const n=r.v(),o=new Array(n);for(let i=0;i<n;i++)o[i]=f(i);return o},
  rings:k=>{const n=r.v(),o=[];for(let i=0;i<n;i++)o.push(r.run(k));return o}};
 return r}
/** {id: reader} */
export function sections(b,magic){if(TD.decode(b.subarray(0,4))!==magic)throw new Error('bad magic, wanted '+magic);const o={},d=new DataView(b.buffer,b.byteOffset,b.byteLength);let p=4;while(p<b.length){const id=b[p],n=d.getUint32(p+1,true);p+=5;o[id]=reader(b,p,p+n);p+=n}if(p!==b.length)throw new Error('truncated');return o}
const ang=r=>r.v()/1024*Math.PI*2;
export function decodeTile(b){const S=sections(b,'ACT1'),L=(id,f)=>{const r=S[id];return r?r.list(i=>f(r,i)):[]};
 const T={};
 T.surfaces=L(1,r=>({code:r.u8(),polys:r.list(()=>r.rings(U))}));
 {let k=0;T.noKerb=new Set(L(2,r=>k+=r.v()))}
 T.lines=L(3,r=>({cls:r.u8(),flags:r.u8(),w:r.v()/10,lanes:r.u8(),street:r.v(),edge:r.v()-1,off:r.v()/10,P:r.run(U)}));
 T.strips=L(4,r=>({kind:r.u8(),cls:r.u8(),flags:r.u8(),w:r.v()/10,lanes:r.u8(),street:r.v(),edge:r.v()-1,off:r.v()/10,P:(()=>{const n=r.v(),o=[];for(let i=0;i<n;i++){r.x+=r.s();r.z+=r.s();r.y+=r.s();o.push(r.x*U,r.z*U,r.y*U)}return o})()}));
 T.houses=L(5,r=>{const h={flags:r.u8(),kind:r.u8(),lv:r.u8(),h:r.v()/10,roof:r.u8(),wall:r.u8(),roofc:r.u8(),street:r.v(),num:r.str(),min:0};if(h.flags&1)h.min=r.v()/10;h.rings=r.rings(U);return h});
 T.foreign=L(6,r=>r.rings(U));
 T.fences=L(7,r=>({kind:r.u8(),h:r.u8()/10,P:r.run(U)}));
 T.gates=L(8,r=>{const p=r.pt(U);return{x:p[0],z:p[1],a:ang(r),kind:r.u8(),w:r.u8()/10,open:!!r.u8()}});
 T.trees=L(9,r=>[...r.pt(U),r.u8()/10,r.u8()]);
 T.lamps=L(10,r=>[...r.pt(U),ang(r),r.u8()]);
 T.zebras=L(11,r=>[...r.pt(U),ang(r),r.v()/10]);
 T.junctions=L(12,r=>[...r.pt(U),r.u8()/5,r.u8()]);
 T.stops=L(13,r=>[...r.pt(U),ang(r)]);
 T.doors=L(14,r=>{const house=r.v(),p=r.pt(U);return{house,x:p[0],z:p[1],a:ang(r),addr:r.v()-1}});
 T.fronts=L(15,r=>{const house=r.v(),p=r.pt(U);return{house,x:p[0],z:p[1],a:ang(r),kind:r.u8(),front:r.v()-1}});
 T.rails=L(16,r=>({kind:r.u8(),P:r.run(U)}));
 return T}
/** {W,H,x0,z0,cell,h:Float32Array,at(x,z)} */
export function decodeHeight(b){const r=sections(b,'ACH1')[1],W=r.v(),H=r.v(),x0=r.s(),z0=r.s(),cell=r.v(),q=new Int32Array(W*H),h=new Float32Array(W*H);
 for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k++){q[k]=r.s()+(i?q[k-1]:0)+(j?q[k-W]:0)-(i&&j?q[k-W-1]:0);h[k]=q[k]*.02}
 const at=(x,z)=>{const u=Math.max(0,Math.min(W-1.001,(x-x0)/cell)),v=Math.max(0,Math.min(H-1.001,(z-z0)/cell)),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,k=j*W+i,a=h[k],b=h[k+1],c=h[k+W],d=h[k+W+1];return f>=g?a+(b-a)*f+(d-b)*g:a+(d-c)*f+(c-a)*g};
 return{W,H,x0,z0,cell,h,at}}
/** nodes Float64Array [x,z,…], edges [{a,b,cls,flags,w,lanes,street,len,P}] with P including both ends; trails (cls 12) also steep and slope (rise / run); remote = only reached over a trail */
export function decodeGraph(b){const S=sections(b,'ACG1'),r=S[1],n=r.v(),N=new Float64Array(n*2);for(let i=0;i<n;i++){r.x+=r.s();r.z+=r.s();N[2*i]=r.x*U;N[2*i+1]=r.z*U}
 let a=0;const e=S[2],E=e.list(()=>{a+=e.s();const o={a,b:a+e.s(),cls:e.u8(),flags:e.u8(),w:e.v()/10,lanes:e.u8(),street:e.v(),len:e.v()/10,P:null},m=e.v(),P=[N[2*o.a],N[2*o.a+1]];let x=Math.round(P[0]/U),z=Math.round(P[1]/U);for(let i=0;i<m;i++){x+=e.s();z+=e.s();P.push(x*U,z*U)}P.push(N[2*o.b],N[2*o.b+1]);o.P=P;return o});
 if(S[3]){let k=0;S[3].list(()=>{const o=E[k+=S[3].v()];o.steep=S[3].u8()/100;o.slope=S[3].u8()/100})}if(S[4]){let k=0;S[4].list(()=>{E[k+=S[4].v()].remote=true})}
 return{nodes:N,edges:E}}
export function decodeAddr(b){const S=sections(b,'ACA1'),f=(r,k)=>r?r.list(()=>{const p=r.pt(U),o={x:p[0],z:p[1],a:ang(r)};if(k)o.kind=r.u8();o.street=r.v();o.num=r.str();o.edge=r.v();o.off=r.v()/10;o.path=r.v()/10;return o}):[];return{doors:f(S[1],0),fronts:f(S[2],1)}}
export function decodeOverview(b){const S=sections(b,'ACO1'),L=(id,f)=>S[id]?S[id].list(()=>f(S[id])):[];return{
 roads:L(1,r=>({cls:r.u8(),street:r.v(),P:r.run(1)})),areas:L(2,r=>({kind:r.u8(),rings:r.rings(1)})),rivers:L(3,r=>({w:r.v(),P:r.run(1)})),
 districts:L(4,r=>({name:r.str(),x:r.s(),z:r.s(),rings:r.rings(1)})),rails:L(5,r=>r.run(1))}}
/** baked: without the heights corrected by zones, for the tool that writes them */
export function decodeFar(b,baked=false){const S=sections(b,'ACF1'),r=S[1],L=r.list(()=>[...r.pt(1),r.v(),r.v(),ang(r),r.v(),r.u8()]),q=S[2];if(!q)return L;
 // the looks of the near houses (tools/city/farlook.mjs): box[7] = colour, linear, box[8] = style, box[9] = storeys
 const P=q.list(()=>[q.u8()/255,q.u8()/255,q.u8()/255].map(v=>v*v));for(const o of L){o.push(P[q.u8()],q.u8(),q.u8())}
 // box[10]: foot, top and machine floor of the tall houses (tallByte in src/city/series.js)
 const t=S[3];if(t)for(const o of L)if(o[8]===11&&o[9]>=12)o.push(t.u8());
 // heights corrected by a zone (`far` in src/city/zones/README.md)
 const f=!baked&&S[4];if(f)for(const[n,h]of f.list(()=>[f.v(),f.v()]))L[n][5]=h;return L}
