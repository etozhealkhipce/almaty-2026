// Decode and order the baked cathedral away from the render thread. Only finished buffers cross back.
const TILE=[1.6,2.4,3.2,1,1.6],lin=v=>v<.04045?v/12.92:((v+.055)/1.055)**2.4;
async function unpack(url){const r=await fetch(url);if(!r.ok)throw new Error(r.status+' '+url);let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31&&b[1]===139)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const n=new DataView(b.buffer).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));let at=4+n;
 /** bytes of one weight lie side by side */const take=(T,k)=>{const w=T.BYTES_PER_ELEMENT,o=new Uint8Array(k*w);for(let j=0;j<w;j++)for(let i=0,s=at+j*k;i<k;i++)o[i*w+j]=b[s+i];at+=k*w;return new T(o.buffer)};
 for(const g of head.groups){g.len=take(Uint8Array,g.faces);g.mat=take(Uint8Array,g.faces);g.chart=take(Uint8Array,g.faces);g.ao=take(Uint8Array,g.faces);g.tone=take(Uint8Array,g.faces);g.pos=take(Int16Array,g.verts*3);g.nor=take(Int8Array,3*(g.vn?g.verts:g.faces));if(g.uvs)g.uv=take(Uint16Array,g.uvs*2)}return head}
/** floodlights stand on the ledges and on the lawns: strongest right above them; walls bright, roofs, domes and the gable over the porch dark, no window lit (photographs of April and September 2024) */
const LEDGE=[[.2,9,.9],[6.9,11,1],[13.3,5,.8],[16.6,7,.6],[21.2,2.6,1],[23.9,2.2,1],[26.9,7,.75],[19.8,1.6,1],[24.3,3,.7],[30.6,3,.8],[34,5,.6]];
const flood=(x,y,z,nx,ny,g,m)=>{let f=0;if(m===1&&ny>.2||m===3&&ny>.12)return .06;if(m===4)return .12;if(g==='W'&&x<-35.5&&y>7.2)return .3;const cap=g==='W'&&x<-35.5&&y>1.5&&Math.abs(z)<3.1?.76:1;for(const[a,h,s]of LEDGE)if(y>=a-.1&&y<a+h)f=Math.max(f,s*(1-(y-a)/h));f*=ny>.6?.12:1;return Math.min(cap,f*(nx<-.5?1:.85)+.05)};
/** what glitters, by material layer -1 gold, -2 panes, -3 lamps, -4 openwork, -5 stamped doors: metal, roughness, share of the floodlight, own light */
const KIND=[0,[255,92,.8,0],[20,26,.12,0],[0,110,0,255],[0,150,.85,0],[60,120,.4,0]];
/** a group as geometry: places on the sheets from the plane of each face, colour from the table */
function geometry(g,H,plain){const V=g.verts,p=new Int16Array(V*4),n=new Int8Array(V*4),u=new Float32Array(V*2),L=new Uint8Array(V*4),T=new Uint8Array(V*4),K=plain&&new Uint8Array(V*4),h=new Uint16Array(V*2),I=new Uint32Array(g.tris*3),q=H.q/32767,C=H.rgb,key=new Float32Array(g.faces),from=new Uint32Array(g.faces);let v=0,i=0,uv=0,X=0,Y=0,Z=0;
 for(let f=0;f<g.faces;f++){const k=g.len[f],m=g.mat[f],l=H.mat[m][0],c=g.chart[f],ch=c&&H.charts[c-1],a=g.ao[f]/255,s=(plain?1:.45+.55*a)*g.tone[f]/128,own=l===3||l<0,w=l>=0?TILE[l]:1;let nx,ny,nz;if(!g.vn){nx=g.nor[f];ny=g.nor[g.faces+f];nz=g.nor[2*g.faces+f]}
  let fx,fy,fz;if(g.vn){fx=g.nor[v];fy=g.nor[V+v];fz=g.nor[2*V+v]}else{fx=nx;fy=ny;fz=nz}const up=Math.abs(fy)>91,d=Math.hypot(fx,fz)||1,tx=fz/d,tz=-fx/d;
  for(let j=0;j<k;j++,v++){X+=g.pos[v];Y+=g.pos[V+v];Z+=g.pos[2*V+v];if(g.vn){nx=g.nor[v];ny=g.nor[V+v];nz=g.nor[2*V+v]}p[v*4]=X;p[v*4+1]=Y;p[v*4+2]=Z;n[v*4]=nx;n[v*4+1]=ny;n[v*4+2]=nz;const x=X*q,y=Y*q,z=Z*q;
   if(own){u[v*2]=g.uv[uv]/65535;u[v*2+1]=g.uv[g.uvs+uv]/65535;uv++}else if(up){u[v*2]=x/w;u[v*2+1]=-z/w}else{u[v*2]=(x*tx+z*tz)/w;u[v*2+1]=y/w}
   if(plain){const k=KIND[-l];K[v*4]=k[0];K[v*4+1]=k[1];K[v*4+2]=255*flood(x,y,z,nx/127,ny/127,'',l)*k[2];K[v*4+3]=k[3]}L[v*4]=Math.max(0,l);L[v*4+1]=ch?2:0;L[v*4+2]=255*flood(x,y,z,nx/127,ny/127,g.name,l);for(let e=0;e<3;e++)T[v*4+e]=Math.min(255,C[m][e]*s*(plain?255:128));T[v*4+3]=255;
   if(ch){h[v*2]=Math.min(65535,Math.max(0,(x*ch[0]+y*ch[1]+z*ch[2]+ch[3])/H.size*65535));h[v*2+1]=Math.min(65535,Math.max(0,(x*ch[4]+y*ch[5]+z*ch[6]+ch[7])/H.size*65535))}}
  from[f]=v-k;{const a=v-k,e=(p[a*4]+p[a*4+8])/2*q-g.c[0],o=(p[a*4+1]+p[a*4+9])/2*q-g.c[1],w=(p[a*4+2]+p[a*4+10])/2*q-g.c[2];key[f]=-(e*fx+o*fy+w*fz)}}
 // outermost faces first: what they hide is thrown away before it is shaded, a pixel runs the shader 1.3 times instead of 2.3 (tools/models/cathedral/cost.py)
 const order=new Uint32Array(g.faces);for(let f=0;f<g.faces;f++)order[f]=f;order.sort((a,b)=>key[a]-key[b]);for(const f of order)for(let a=from[f],j=2;j<g.len[f];j++){I[i++]=a;I[i++]=a+j-1;I[i++]=a+j}
 const attributes={position:[p,4,true],normal:[n,4,true]};if(plain)Object.assign(attributes,{uv:[u,2],color:[T,4,true],aK:[K,4,true]});else Object.assign(attributes,{aUv:[u,2],aL:[L,4],aT:[T,4,true],aH:[h,2,true]});return {attributes,index:I}}
/** middle and full level of a part in ONE geometry: a draw range picks the level, so the shadow of the wide cascade can take the light one while the picture shows the full one */
function both(a,b){const n=a.attributes.position[0].length/4;for(const k in a.attributes){const p=a.attributes[k][0],q=b.attributes[k][0],t=new p.constructor(p.length+q.length);t.set(p);t.set(q,p.length);a.attributes[k][0]=t}
 const i=a.index,j=b.index,t=new Uint32Array(i.length+j.length);t.set(i);for(let k=0;k<j.length;k++)t[i.length+k]=j[k]+n;a.index=t;a.ranges={mid:[0,i.length],near:[i.length,j.length]}}
const bounds=({c,r,min,max})=>({c,r,min,max});
self.onmessage=async({data:[midURL,nearURL]})=>{try{
 const [mid,near]=await Promise.all([unpack(midURL),unpack(nearURL)]);mid.rgb=mid.mat.map(m=>[1,3,5].map(i=>lin(parseInt(m[1].slice(i,i+2),16)/255)));Object.assign(near,{rgb:mid.rgb,mat:mid.mat,charts:mid.charts,size:mid.size});
 const by=Object.fromEntries(near.groups.map(g=>[g.name,g])),parts=[],transfer=[];let tris=0;
 for(const g of mid.groups){const d=by[g.name],mesh=geometry(g,mid,g.name==='trim');if(d)both(mesh,geometry(d,near,false));parts.push({name:g.name,...mesh,mid:bounds(g),near:d&&bounds(d),more:d&&d.tris-g.tris});tris+=g.tris;transfer.push(mesh.index.buffer,...Object.values(mesh.attributes).map(([a])=>a.buffer))}
 self.postMessage({q:mid.q,tris,parts},transfer);
}catch(e){self.postMessage({error:e.message})}};
