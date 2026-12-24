import {V} from '../city/bake.js';
// public/city/overview.bin (format: src/city/FORMAT.md, magic ACO1) -> what map.js draws. One small file for the whole city.
const WIDTH=[18,15.5,12,9.5,7.5,5,5,3.5,3.5,3,3,3.5];
async function gunzip(r){let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31&&b[1]===139)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());return b}
export function decode(b,names=[]){let o=4;const v=()=>{let r=0,k=1,c;do{c=b[o++];r+=(c&127)*k;k*=128}while(c&128);return r},s=()=>{const n=v();return n%2?-(n+1)/2:n/2},u8=()=>b[o++],text=new TextDecoder();
 let px=0,pz=0;const run=()=>{const n=v(),P=new Array(n*2);for(let i=0;i<n;i++){px+=s();pz+=s();P[i*2]=px;P[i*2+1]=pz}return P};
 const out={streets:[],parks:[],water:[],built:[],labels:[],rails:[]};if(String.fromCharCode(...b.subarray(0,4))!=='ACO1')throw new Error('overview.bin: '+b.subarray(0,4));
 while(o<b.length){const id=u8(),len=b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]*16777216;o+=4;const end=o+len;px=pz=0;
  if(id===1)for(let n=v();n--;){const c=u8(),st=v(),P=run();out.streets.push({n:names[st]||'',w:WIDTH[c]??5,P})}
  else if(id===2)for(let n=v();n--;){const k=u8(),R=[];for(let r=v();r--;)R.push(run());(k===1?out.water:k===3?out.built:out.parks).push({P:R[0],rings:R,area:true})}
  else if(id===3)for(let n=v();n--;){const w=v(),P=run();out.water.push({w,P})}
  else if(id===4)for(let n=v();n--;){const l=u8(),name=text.decode(b.subarray(o,o+l));o+=l;const x=s(),z=s();out.labels.push({name,x,z});for(let r=v();r--;)run()}
  else if(id===5)for(let n=v();n--;)out.rails.push({P:run()});
  o=end}
 return out}
export async function loadOverview(base='./city/'){const[a,n,i]=await Promise.all([fetch(base+'overview.bin'+V),fetch(base+'streets.json'+V),fetch(base+'index.json'+V)]);if(!a.ok||!/octet|bin|^$/.test(a.headers.get('content-type')||''))throw new Error('no overview');
 const o=decode(await gunzip(a),n.ok?await n.json():[]);if(i.ok)o.bounds=(await i.json()).bounds;return o}
