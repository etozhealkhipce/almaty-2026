// The photographed sky from two small files, put together again as the float picture light.js wants. Format and why: tools/sky/pack.py.
import * as THREE from 'three';
const STRIP=16,{fromHalfFloat:from,toHalfFloat:to}=THREE.DataUtils;
/** the steps as bytes, or null when the browser cannot or will not hand out true pixels: then the sky is only softer */
async function steps(url,W){try{const r=await fetch(url);if(!r.ok)return null;const b=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),H=b.height-STRIP,c=typeof OffscreenCanvas==='function'?new OffscreenCanvas(W,b.height):Object.assign(document.createElement('canvas'),{width:W,height:b.height}),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(b,0,0);const d=g.getImageData(0,0,W,b.height).data,n=W/128;for(let k=0;k<n;k++){const o=((H+STRIP/2)*W+k*128+64)*4,v=k*255/(n-1);for(let e=0;e<3;e++)if(Math.abs(d[o+e]-v)>5)return null}return{d,H}}catch(e){console.warn('sky',e);return null}}
/** get(url) → Promise of a Blob, so that the page can count what is loaded */
export async function loadSky(base,get){const[bin,big]=await Promise.all([get(base+'sky.bin').then(b=>b.arrayBuffer()),steps(base+'sky.avif',2048)]);
 if(new TextDecoder().decode(new Uint8Array(bin,0,4))!=='ASKY')throw new Error('sky.bin');const[W,H,w,h,px,py,pw,ph]=new Uint16Array(bin,4,8),raw=new Uint16Array(bin,20),S=new Float32Array(w*h*3);for(let i=0;i<S.length;i++)S[i]=from(raw[i]);
 const out=new Uint16Array(W*H*4),one=to(1),E=new Float32Array(256);for(let i=0;i<256;i++)E[i]=2**((i-127.5)/63.75);const row=new Float32Array((w+1)*3),kx=w/W,ky=h/H;
 for(let y=0,o=0;y<H;y++){const v=(y+.5)*ky-.5,j=Math.floor(v),g=v-j,a=Math.max(0,j)*w*3,b=Math.min(h-1,j+1)*w*3;for(let i=0;i<=w;i++)for(let k=0;k<3;k++){const q=i%w*3+k;row[i*3+k]=S[a+q]*(1-g)+S[b+q]*g}const D=big&&y<big.H?big.d:null;
  for(let x=0;x<W;x++,o+=4){const u=(x+.5)*kx-.5,i=Math.floor(u),f=u-i,p=(i+w)%w*3;for(let k=0;k<3;k++){const c=row[p+k]*(1-f)+row[p+3+k]*f;out[o+k]=to(D?c*E[D[o+k]]:c)}out[o+3]=one}}
 for(let y=0,i=w*h*3;y<ph;y++)for(let x=0;x<pw;x++){const o=((py+y)*W+px+x)*4;for(let k=0;k<3;k++)out[o+k]=raw[i++]}
 const t=new THREE.DataTexture(out,W,H,THREE.RGBAFormat,THREE.HalfFloatType);t.colorSpace=THREE.LinearSRGBColorSpace;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true;t.needsUpdate=true;return t}
