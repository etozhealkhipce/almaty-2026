// A phone has little memory and the system closes a page that takes too much, without a word. Here is what keeps it small; a weak laptop takes the letting go of arrays and the smaller far sheets, but keeps the pictures near by (`small.drop`). On a computer of the usual kind `small.on` and `small.drop` are false and nothing of this happens.
// step 0: a phone. 1 and 2: lighter still, chosen when the page was closed by the system during the last start (a mark in localStorage).
import {Texture,DataTexture,BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute,StaticDrawUsage,SRGBColorSpace,RepeatWrapping} from 'three';
const KEY='almaty2026-start',KEEP=3*864e5;
/** most = pixels a side of any picture, tex = of a surface, flat = of its normals and gloss, reach = metres [load, drop] of the tiles, cars and people = how many, figures = ready-made people with pictures */
const STEPS=[{most:512,tex:512,flat:256,sheet:256,den:2,sky:2,leaf:.5,sign:.25,pic:256,reach:{detail:[200,320],base:[700,880]},cars:20,people:24,figures:5},
 {most:512,tex:256,flat:128,sheet:128,den:4,sky:4,leaf:.25,sign:.125,pic:128,reach:{detail:[130,230],base:[480,640]},cars:12,people:12,figures:0},
 {most:256,tex:128,flat:64,sheet:64,den:4,sky:8,leaf:.25,sign:.125,pic:64,reach:{detail:[60,150],base:[300,440]},cars:6,people:6,figures:0}];
/** what the other modules ask; 1 = nothing is made smaller */
export const small={on:false,drop:false,step:0,leaf:1,sign:1,sheet:0,baked:0,pic:0};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch{return{}}},write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
/** which step this start takes: one more than the last time, if that start never came to its end; after three days it tries the better picture again */
export function lighter(q){const own=q.get('step');if(own!==null)return Math.max(0,Math.min(2,+own||0));const m=read(),step=m.at>Date.now()-KEEP?m.step|0:0;return Math.min(2,step+(m.open&&m.at>Date.now()-KEEP?1:0))}
/** the mark: set now, taken away after a minute of riding or when the page is left or put aside in the usual way (a page in the background may be closed for other reasons) */
export function begin(step){let done=false;const mark=open=>{if(!done)write({step,open,at:Date.now()})};mark(true);
 addEventListener('pagehide',()=>mark(false));addEventListener('pageshow',e=>{if(e.persisted)mark(true)});document.addEventListener('visibilitychange',()=>mark(!document.hidden));
 return()=>{mark(false);done=true}}
export function shrink(step){Object.assign(small,STEPS[step],{on:true,drop:true,step});letGo()}
/** a weak laptop: the same letting go of arrays and smaller sheets of the far and baked houses, but the pictures near by stay as they are */
export function loosen(){small.drop=true;small.pic=256;small.baked=512;letGo()}
/** heavy work one after the other, so that only one unpacked file lies there at a time */
let line=Promise.resolve();export const turn=f=>{if(!small.on)return f();const p=line.then(f);line=p.catch(()=>{});return p};

// ---- pictures: what the card has got the page need not keep
const todo=new Set();
/** pixels of a DataTexture that is written once: gone as soon as they are on the card */
export const once=t=>{if(small.drop){t.onUpdate=()=>{t.image.data=null;todo.delete(t)};todo.add(t)}return t};
/** pictures that are ready go to the card now and let go of their pixels; called while anything waits */
export function upload(r){if(!todo.size)return;for(const t of todo)if(t.image?.data){todo.delete(t);r.initTexture(t)}}
/** every canvas and bitmap that went to the card is let go: three asks for it again only when somebody sets needsUpdate, and nobody does so for these */
function letGo(){Object.defineProperty(Texture.prototype,'onUpdate',{configurable:true,get(){return this._told||free},set(v){this._told=v}})}
function free(t){const i=t.source?.data;if(!i||t.isDataTexture||t.isDataArrayTexture||t.isRenderTargetTexture)return;const canvas=typeof HTMLCanvasElement!=='undefined'&&i instanceof HTMLCanvasElement,bitmap=typeof ImageBitmap!=='undefined'&&i instanceof ImageBitmap;
 if(!canvas&&!bitmap&&!(typeof HTMLImageElement!=='undefined'&&i instanceof HTMLImageElement))return;t.source.data={width:i.width,height:i.height};if(canvas)i.width=i.height=0;else if(bitmap)i.close();else i.removeAttribute('src')}
/** the pixels of a canvas as a texture that keeps its size whatever `most` says: signs have to be read */
export function whole(c){const w=c.width,h=c.height,t=new DataTexture(new Uint8Array(c.getContext('2d').getImageData(0,0,w,h).data.buffer),w,h);t.flipY=true;t.generateMipmaps=true;t.minFilter=1008/* linear, mipmaps linear */;t.magFilter=1006;t.needsUpdate=true;c.width=c.height=0;return once(t)}
/** a bitmap of at most max pixels a side; the big one is closed */
export async function fit(b,max=small.tex){const k=max/Math.max(b.width,b.height);if(!small.on||k>=1)return b;const s=await createImageBitmap(b,{resizeWidth:Math.max(1,Math.round(b.width*k)),resizeHeight:Math.max(1,Math.round(b.height*k)),resizeQuality:'medium',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>null);if(!s)return b;/* a browser that cannot: the whole picture */b.close();return s}
const pictures=new Map();
/** a repeated surface out of a file, small, one copy on the card for all who ask for it with the same settings */
export function surface(url,srgb,ready=()=>{}){const t=new Texture();t.wrapS=t.wrapT=RepeatWrapping;if(srgb)t.colorSpace=SRGBColorSpace;const key=url+srgb,o=pictures.get(key);
 if(o){t.source=o.source;t.anisotropy=o.anisotropy;if(o.there)t.version++;else o.all.push(t);return t}
 t.anisotropy=4;const p={source:t.source,anisotropy:4,all:[t],there:false};pictures.set(key,p);
 turn(async()=>{const i=new Image();i.src=url;await i.decode();const m=Math.min(1,(srgb?small.tex:small.flat)/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*m);c.height=Math.round(i.naturalHeight*m);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);i.removeAttribute('src');
  p.source.data=c;p.source.needsUpdate=true;p.there=true;for(const q of p.all)q.version++;p.all=null;ready(t)}).catch(e=>console.warn('picture',url,e?.message||e));return t}

// ---- meshes
const NIL={};for(const C of[Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array])NIL[C.name]=new C(0);
const packed=new WeakMap();function gone(){this.array=NIL[this.array.constructor.name]}
/** normals and colours in bytes instead of floats */
function pack(name,a){const A=a.array;if(!(A instanceof Float32Array))return a;let lo=0,hi=0;const k=a.itemSize;
 if(name==='normal'&&k===3||name==='color'&&k===3){for(const v of A){if(v<lo)lo=v;else if(v>hi)hi=v}const sign=name==='normal';if(lo<(sign?-1.001:0)||hi>1.001)return a;const n=a.count,B=sign?new Int8Array(n*4):new Uint8Array(n*4),m=sign?127:255;for(let i=0;i<n;i++)for(let c=0;c<3;c++)B[i*4+c]=Math.round(A[i*3+c]*m);/* four bytes a corner for the card, three for the shader: with four it would take the colour for one with alpha */return new InterleavedBufferAttribute(new InterleavedBuffer(B,4),3,0,true)}
 if(name==='aD'&&k===4){for(const v of A)if(v!==Math.round(v)||v<-128||v>127)return a;return new BufferAttribute(Int8Array.from(A),4)}
 return a}
/** everything under `root` that stands still and is never read again: packed, and out of the page once it is on the card */
export function thin(root){if(!small.drop||!root)return;root.traverse(o=>{const g=o.geometry;if(!g||g.isInstancedBufferGeometry||g.userData.thin||o.isBatchedMesh&&o.userData.later)return;g.userData.thin=true;if(!g.boundingSphere&&!o.isBatchedMesh&&g.attributes.position)g.computeBoundingSphere();
 for(const k in g.attributes){const a=g.attributes[k];if(!a.isBufferAttribute||a.isInstancedBufferAttribute||a.usage!==StaticDrawUsage)continue;let b=packed.get(a);if(!b){b=pack(k,a);packed.set(a,b);packed.set(b,b);(b.data||b).onUpload(gone)}if(b!==a)g.setAttribute(k,b)}
 if(g.index?.usage===StaticDrawUsage&&!packed.has(g.index)){packed.set(g.index,g.index);g.index.onUpload(gone)}})}
/** Map of number → list of whole numbers, for good: one array instead of tens of thousands */
export function dense(m){if(!small.drop)return m;let n=0;for(const l of m.values())n+=l.length;const A=new Uint32Array(n),at=new Map();n=0;for(const[k,l]of m){A.set(l,n);at.set(k,n*1024+l.length);n+=l.length;if(l.length>1023)return m}return{get(k){const v=at.get(k);return v===undefined?undefined:A.subarray(Math.floor(v/1024),Math.floor(v/1024)+v%1024)}}}
/** a list of numbers that grows in place: a plain array takes twice as much and leaves its old copies behind. Only push and length, for the houses of the centre while they are built */
export class Floats{constructor(C=Float32Array){this.a=new C(192);this.length=0}
 push(...v){const n=this.length+v.length;if(n>this.a.length){const b=new this.a.constructor(Math.max(n,this.a.length*1.5|0));b.set(this.a);this.a=b}this.a.set(v,this.length);return this.length=n}
 take(){return this.a.slice(0,this.length)}}
/** lists for a mesh that is being built, as many as asked for; the last one holds the numbers of the corners */
export const list=()=>small.drop?new Floats():[],corners=()=>small.drop?new Floats(Uint32Array):[];
