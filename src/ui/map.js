// The big map and the minimap. The city may be 20 km wide, so nothing is drawn as a whole: the picture is made of small tiles
// at a few scales, a tile is painted when it is first seen (a few milliseconds a frame at most) and the oldest ones are thrown away.
// A tile = the vector overview (parks, water, streets of the whole city) with the half-metre raster of ctx.at over it where that is known.
// Sources: ctx.at, ctx.W and, as soon as ctx.city exists, public/city/overview.bin (overview.js).
import {clamp} from './dom.js';
import {loadOverview} from './overview.js';
import {PATHS} from './icons.js';
import {streetName,say3,t} from '../i18n.js';
// raster codes: 0 grass, 1 road, 2 pavement, 3 ditch, 4 building; of the city: 5 water, 6 unpaved, 7 ballast, 8 sports ground, 10 field, 11 wood, 12 rock
const NAME=['grass','road','pave','water','house','water','dirt','ballast','sport',,'field','wood','rock'];
// the colours come from tokens.css (--map-*, --mark-*), read once
const css=getComputedStyle(document.documentElement),tok=(n,d)=>css.getPropertyValue(n).trim()||d,rgb=h=>(h.length<7&&(h='#'+[...h.slice(1)].map(c=>c+c).join('')),[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
const COL=NAME.map(n=>rgb(tok('--map-'+n,'#888888'))),PAPER=tok('--map-bg','#c4bba4'),PARK=tok('--map-park','#79905a'),WATER=tok('--map-water','#6c8ca0'),BUILT=tok('--map-built','#b9ae95'),ROAD=tok('--map-road','#faf5e8'),EDGE=tok('--map-edge','#a59b84'),LABEL=tok('--map-label','#3d392f'),HALO=tok('--map-halo','#fdfaf0'),ROUTE=tok('--map-route','#e4602a'),ROUTE_E=tok('--map-route-edge','#1b1a17'),INK=tok('--ink','#14181b'),RED=tok('--map-place','#8a3324'),LINE=rgb(tok('--map-line','#161514')),WALL=rgb(tok('--map-wall','#b98a00'));
const TILE=256,BASE=.8,LEVELS=7,KEEP=document.documentElement.classList.contains('is-phone')?28:110;// tile level k: BASE*2^k metres in a pixel
const MARK=Object.fromEntries('place flag'.split(' ').map(k=>[k,tok('--mark-'+k,'#444')]));
const G2={},glyph=t=>G2[t]||(G2[t]=new Path2D((PATHS[t]||PATHS.pin)));
const FONT='Science,Golos,sans-serif';if(document.fonts?.load)for(const w of[700,800])document.fonts.load(w+' 20px Science','Гқ1').catch(()=>{});// a canvas does not ask for a font by itself
export function createMap(ctx){
 const tiles=new Map(),kinds=new Uint8Array(TILE*TILE);let ov=null,asked=false,tick=0;
 // ---- the vector overview, brought to {streets:[{n,w,P,b}], parks:[{P,b}], water:[{P,b,w}], box}
 const box=P=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<P.length;i+=2){a=Math.min(a,P[i]);c=Math.max(c,P[i]);b=Math.min(b,P[i+1]);d=Math.max(d,P[i+1])}return[a,b,c,d]};
 const flat=p=>Array.isArray(p?.[0])?p.flat():Array.isArray(p)?p:p?.P||p?.p||p?.pts||[];
 /** o = {streets:[{n,w,P}], parks, water, built:[{P,rings?,w?}], labels:[{name,x,z}], rails, bounds} */
 function norm(o){const area=l=>(l||[]).map(q=>{const P=flat(q.P||q.p||q.pts||q.ring||q);return{P,b:box(P),w:q.w||0,rings:q.rings,area:q.area}}).filter(q=>q.P.length>3);
  const st=(o.streets||o.roads||[]).map(s=>{const P=flat(s.P||s.p||s.pts||s);return{n:s.n||s.name||(o.names&&s.s!==undefined?o.names[s.s]:'')||'',w:s.w||s.width||[16,12,9,7,5][s.c??s.cls??2]||7,P,b:box(P)}}).filter(s=>s.P.length>3);
  const r={streets:st.sort((a,b)=>a.w-b.w),parks:area(o.parks||o.green),water:area(o.water||o.rivers),built:area(o.built),rails:area(o.rails),labels:o.labels||[]};
  const B=o.bounds||o.box;r.box=B?(Array.isArray(B)?B:[B.x0,B.z0,B.x1,B.z1]):st.reduce((m,s)=>[Math.min(m[0],s.b[0]),Math.min(m[1],s.b[1]),Math.max(m[2],s.b[2]),Math.max(m[3],s.b[3])],[1e9,1e9,-1e9,-1e9]);return r}
 function local(){const W=ctx.W||{};return norm({streets:W.streets||[],parks:W.park?[W.park]:[],bounds:W.rast?{x0:W.rast.x,z0:W.rast.z,x1:W.rast.x+W.rast.w*W.rast.R,z1:W.rast.z+W.rast.h*W.rast.R}:null})}
 function overview(){if(!ov)ov=local();if(ctx.city&&!asked){asked=true;loadOverview(ctx.city.base).then(v=>{ov=norm(v);tiles.clear();sheet.clear();prepare()}).catch(e=>console.warn('map: '+e.message))}return ov}
 // Keep the city sheet outside the detail LRU. A cold map can finish a visible square immediately.
 const SHEET=4,step=TILE*BASE*2**SHEET,sheet=new Map();
 function squares(x0,z0,x1,z1,L,x=(x0+x1)/2,z=(z0+z1)/2){const list=[];
  for(let j=Math.floor(z0/L);j*L<z1;j++)for(let i=Math.floor(x0/L);i*L<x1;i++)list.push({i,j,d:(i+.5-x/L)**2+(j+.5-z/L)**2});
  return list.sort((a,b)=>a.d-b.d)}
 function prepare(){const p=ctx.player,queue=squares(...ov.box,step,p?.x,p?.z);let job=null;
  function frame(){const end=performance.now()+1;
   while(queue.length){const {i,j}=queue[0],id=key(SHEET,i,j);
    if(sheet.has(id)){job=null;queue.shift();continue}
    job??=paint(SHEET,i,j,end);const part=job.next(end);
    if(part.done){sheet.set(id,part.value);job=null;queue.shift()}break}
   if(queue.length)requestAnimationFrame(frame)}
  requestAnimationFrame(frame)}
 const hits=(b,x0,z0,x1,z1)=>b[2]>=x0&&b[0]<=x1&&b[3]>=z0&&b[1]<=z1;
 const path=(g,P)=>{g.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)g.lineTo(P[i],P[i+1])};
 // a drawn line where a road or a house ends; round roads only in the finest tiles, in coarse ones it would eat a narrow street
 function outline(d,fine){for(let y=0;y<TILE;y++)for(let x=0;x<TILE;x++){const i=y*TILE+x,s=kinds[i];if(s!==1&&s!==4)continue;if(x&&kinds[i-1]!==s||y&&kinds[i-TILE]!==s||x<TILE-1&&kinds[i+1]!==s||y<TILE-1&&kinds[i+TILE]!==s){if(s===1&&!fine)continue;const c=s===1?LINE:WALL,q=i*4;d[q]=c[0];d[q+1]=c[1];d[q+2]=c[2]}}}
 // ---- one tile
 const img=typeof ImageData==='undefined'?null:new ImageData(TILE,TILE);
 let over=null;
 // Only background jobs have a deadline; foreground tiles complete in one next().
 function* paint(k,i,j,end){let checks=0;const pause=()=>end&&performance.now()>=end;
  const o=overview(),mpp=BASE*2**k,L=TILE*mpp,x0=i*L,z0=j*L,c=document.createElement('canvas');c.width=c.height=TILE;const g=c.getContext('2d');g.fillStyle=PAPER;g.fillRect(0,0,TILE,TILE);
  g.setTransform(1/mpp,0,0,1/mpp,-x0/mpp,-z0/mpp);g.lineJoin=g.lineCap='round';const m=20*mpp;
  for(const [list,color] of [[o.built,BUILT],[o.parks,PARK]]){g.fillStyle=color;
   for(const q of list)if(hits(q.b,x0,z0,x0+L,z0+L)){if(pause())end=yield;g.beginPath();for(const R of q.rings||[q.P])path(g,R);g.fill('evenodd')}}
  for(const q of o.water)if(hits(q.b,x0-m,z0-m,x0+L+m,z0+L+m)){if(pause())end=yield;g.beginPath();path(g,q.P);const line=!q.area&&(q.w||Math.hypot(q.P[0]-q.P.at(-2),q.P[1]-q.P.at(-1))>1);if(line){g.strokeStyle=WATER;g.lineWidth=Math.max(q.w||6,2*mpp);g.stroke()}else{g.fillStyle=WATER;g.fill()}}
  // small streets vanish first when the scale grows
  const least=mpp>20?13:mpp>9?9.5:mpp>5?7:0;
  for(const pass of[0,1])for(const s of o.streets){
   if(end&&!(++checks%128)&&pause())end=yield;
   if(s.w<least||!hits(s.b,x0-m,z0-m,x0+L+m,z0+L+m))continue;
   if(pause())end=yield;g.beginPath();path(g,s.P);const w=Math.max(s.w,(s.w>12?2.6:s.w>9?1.8:1.2)*mpp);g.strokeStyle=pass?ROAD:EDGE;g.lineWidth=pass?w:w+1.6*mpp;g.stroke()}
  if(o.rails.length){g.strokeStyle='#5b564b';g.lineWidth=1.4*mpp;g.setLineDash([5*mpp,3*mpp]);for(const q of o.rails)if(hits(q.b,x0-m,z0-m,x0+L+m,z0+L+m)){if(pause())end=yield;g.beginPath();path(g,q.P);g.stroke()}g.setLineDash([])}
  // the raster, where it exists
  let hole=0;const R=ctx.W?.rast;if(ctx.at&&img&&mpp<=3.3&&(ctx.city||(R&&x0<R.x+R.w*R.R&&x0+L>R.x&&z0<R.z+R.h*R.R&&z0+L>R.z))){const d=img.data,at=ctx.city?.code||ctx.at;/* the city knows water, gravel, woods and fields too */let n=0;
   for(let y=0;y<TILE;y++){const wz=z0+(y+.5)*mpp;for(let x=0;x<TILE;x++){const s=at(x0+(x+.5)*mpp,wz),v=COL[s],q=(y*TILE+x)*4;kinds[q>>2]=v?s:255;if(v){d[q]=v[0];d[q+1]=v[1];d[q+2]=v[2];d[q+3]=255;n++}else d[q+3]=0}}
   hole=1-n/(TILE*TILE);if(n){outline(d,mpp<1);over||(over=document.createElement('canvas'),over.width=over.height=TILE);over.getContext('2d').putImageData(img,0,0);g.setTransform(1,0,0,1,0,0);g.drawImage(over,0,0)}}
  return{c,hole,at:performance.now(),used:tick}}
 let left=0;
 const key=(k,i,j)=>k+'/'+i+'/'+j;
 function tile(k,i,j){const q=key(k,i,j);let t=tiles.get(q);const stale=t&&t.hole>.02&&ctx.city&&performance.now()-t.at>7000;
  if((!t||stale)&&left>0){const t0=performance.now();t=paint(k,i,j).next().value;left-=performance.now()-t0+.2;tiles.set(q,t);if(tiles.size>KEEP){let old=null,ok='';for(const[a,b]of tiles)if(!old||b.used<old.used){old=b;ok=a}tiles.delete(ok)}}
  if(t)t.used=tick;return t}
 // g is in metres already
 function ground(g,x0,z0,x1,z1,mpp,budget,full=false){tick++;left=budget;const k=clamp(Math.floor(Math.log2(mpp/BASE)+.55),0,LEVELS),L=TILE*BASE*2**k;g.imageSmoothingEnabled=true;const bleed=mpp*.6;
  let visible;
  if(full){
   // Paint centre first, but composite in grid order so the seam overlap stays consistent.
   visible=squares(x0,z0,x1,z1,L);let missing=k===SHEET;
   if(k!==SHEET)for(const v of visible){v.t=tile(k,v.i,v.j);if(!v.t)missing=true}
   if(missing){const [a,b,c,d]=overview().box;
    for(const {i,j} of squares(Math.max(a,x0),Math.max(b,z0),Math.min(c,x1),Math.min(d,z1),step)){
     const id=key(SHEET,i,j);let t=sheet.get(id);
     if(!t){t=paint(SHEET,i,j).next().value;sheet.set(id,t)}
     g.drawImage(t.c,i*step,j*step,step+bleed,step+bleed)}}
   if(k===SHEET)return;
   visible.sort((a,b)=>a.j-b.j||a.i-b.i)}
  let index=0;
  for(let j=Math.floor(z0/L);j*L<z1;j++)for(let i=Math.floor(x0/L);i*L<x1;i++){const t=full?visible[index++].t:tile(k,i,j);if(t){g.drawImage(t.c,i*L,j*L,L+bleed,L+bleed);continue}
   if(full&&k>=SHEET)continue;
   // not painted yet: the part of a coarser tile, if there is one
   const limit=full?SHEET-1:Math.min(k+3,LEVELS);
   for(let u=1;k+u<=limit;u++){const n=2**u,pi=Math.floor(i/n),pj=Math.floor(j/n),q=tiles.get(key(k+u,pi,pj));if(q){const s=TILE/n;g.drawImage(q.c,(i-pi*n)*s,(j-pj*n)*s,s,s,i*L,j*L,L+bleed,L+bleed);break}}}}
 function route(g,pts,w){if(!pts||pts.length<4)return;g.lineJoin=g.lineCap='round';g.beginPath();path(g,pts);g.strokeStyle=ROUTE_E;g.lineWidth=w*1.75;g.stroke();g.strokeStyle=ROUTE;g.lineWidth=w;g.stroke()}
 /** one sign: a circle with its picture */
 function mark(g,x,y,m,r){g.save();g.translate(x,y);g.fillStyle=MARK[m.type]||'#444';g.strokeStyle='#fff';g.lineWidth=r*.22;g.lineJoin='round';g.beginPath();
  g.arc(0,0,r,0,7);
  g.fill();g.stroke();const k=r*1.25/24;g.scale(k,k);g.translate(-12,-12);g.lineWidth=2.5;g.lineCap='round';g.stroke(glyph(m.type));g.restore()}
 /** the name over the target, a tilted sticker */
 function plate(g,x,y,m,W,card){const t=short(m.text||'').slice(0,34).toUpperCase();if(!t)return;if(card&&y-90<card.y)W=card.x;g.save();g.font='800 27px '+FONT;const w=g.measureText(t).width+30;g.translate(clamp(x,w/2+12,W-w/2-12),y+(y<92?58:-58));g.rotate(-.04);g.fillStyle=MARK[m.type]||INK;g.strokeStyle='#fff';g.lineWidth=10;g.lineJoin='round';g.beginPath();g.roundRect(-w/2,-21,w,42,7);g.shadowColor='#0007';g.shadowBlur=8;g.shadowOffsetY=3;g.stroke();g.shadowColor='#0000';g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,2);g.restore()}
 const arrow=(g,x,y,a,r)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=INK;g.strokeStyle='#fff';g.lineWidth=r*.42;g.lineJoin='round';g.beginPath();g.moveTo(0,-r*1.3);g.lineTo(r,r);g.lineTo(0,r*.45);g.lineTo(-r,r);g.closePath();g.stroke();g.fill();g.restore()};
 const plain=g=>g.setTransform(1,0,0,1,0,0);
 /** the ground around him, painted before the ride: called every frame of the start screen, `ms` at most each time. true = all there */
 function warm(p,ms=8,span=190){tick++;left=ms;let ok=true;for(const k of[2,0,1]){const L=TILE*BASE*2**k,R=k===2?span*2.2:span;for(let j=Math.floor((p.z-R)/L);j*L<p.z+R;j++)for(let i=Math.floor((p.x-R)/L);i*L<p.x+R;i++){if(!tile(k,i,j))ok=false;if(left<=0)return false}}return ok}
 /** round heading-up minimap. `span` metres from the centre to the edge, he stands below the middle */
 function mini(g,size,p,markers,pts,span){const half=size/2,s=half/span,cy=half*1.3,c=Math.cos(p.a),n=Math.sin(p.a),R=span*1.85,rim=half-34;plain(g);g.fillStyle=PAPER;g.fillRect(0,0,size,size);
  g.setTransform(s*c,s*n,-s*n,s*c,half-(p.x*c-p.z*n)*s,cy-(p.x*n+p.z*c)*s);ground(g,p.x-R,p.z-R,p.x+R,p.z+R,1/s,tiles.size<14?12:3);route(g,pts,9/s);plain(g);
  // out of sight: onto the rim, along the line from him
  const put=(x,z,r)=>{const dx=(x-p.x)*s,dz=(z-p.z)*s,sx=dx*c-dz*n,sy=dx*n+dz*c,oy=cy-half,B=sx*0+sy*oy,A=sx*sx+sy*sy,C=oy*oy-r*r;if(sx*sx+(sy+oy)**2<=r*r)return[half+sx,cy+sy,false];const k=(-B+Math.sqrt(Math.max(0,B*B-A*C)))/(A||1);return[half+sx*k,cy+sy*k,true]};
  for(let pass=0;pass<2;pass++)for(const m of markers){if(!!m.active!==!!pass)continue;const[x,y,out]=put(m.x,m.z,rim);if(out&&!m.active)continue;mark(g,x,y,m,m.active?25:18)}
  arrow(g,half,cy,0,21);
  // north
  {const x=half+Math.sin(p.a)*(half-24),y=half-Math.cos(p.a)*(half-24);g.fillStyle=INK;g.beginPath();g.arc(x,y,20,0,7);g.fill();g.fillStyle='#fff';g.font='800 31px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(say3('С','С','N'),x,y+1)}}
 // The kind precedes a Russian name but follows a Kazakh or English one.
 const abbr=key=>part=>part.startsWith(' ')?' '+t(key):t(key)+' ',avenue=abbr('пр.'),district=abbr('мкр.');
 const short=n=>streetName(n).replace(/ көшесі$| Street$|^улица /,'').replace(/^проспект | даңғылы$| Avenue$/,avenue).replace(/^микрорайон | ықшамауданы$| District$/,district);
 function labels(g,w,h,view,s){const o=overview(),x0=view.x-w/2/s,x1=view.x+w/2/s,z0=view.z-h/2/s,z1=view.z+h/2/s,least=view.span>5000?13:view.span>2200?10.5:view.span>900?8:0,put=[],size=17;let n=0;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const seen=new Set();
  if(view.span>1100){g.font='700 19px '+FONT;for(const l_ of o.labels){const l={x:l_.x,z:l_.z,name:streetName(l_.name)},px=(l.x-view.x)*s+w/2,py=(l.z-view.z)*s+h/2,ex=g.measureText(l.name).width/2+8;if(px-ex<0||px+ex>w||py<20||py>h-50||put.some(a=>Math.abs(a[0]-px)<a[2]+ex&&Math.abs(a[1]-py)<30))continue;put.push([px,py,ex,14]);g.strokeStyle=HALO;g.lineWidth=6;g.strokeText(l.name,px,py);g.fillStyle=RED;g.fillText(l.name,px,py)}}
  g.font=`700 ${size}px ${FONT}`;
  for(let q=o.streets.length;q--&&n<26;){const st=o.streets[q];if(!st.n||st.w<least||seen.has(st.n)||!hits(st.b,x0,z0,x1,z1))continue;const P=st.P;
   // the stretch nearest to the middle of the picture, long enough to look straight
   let bd=1e18,bx=0,bz=0,ba=0;const step=Math.max(2,2*Math.ceil(P.length/80));for(let i=0;i+step<P.length;i+=step){const ax=P[i],az=P[i+1],dx=P[i+step]-ax,dz=P[i+step+1]-az;const cx=ax+dx/2,cz=az+dz/2;if(cx<x0||cx>x1||cz<z0||cz>z1)continue;const d=(cx-view.x)**2+(cz-view.z)**2;if(d<bd){bd=d;bx=cx;bz=cz;ba=Math.atan2(dz,dx)}}
   if(bd===1e18)continue;if(ba>Math.PI/2)ba-=Math.PI;if(ba<-Math.PI/2)ba+=Math.PI;const name=short(st.n),tw=g.measureText(name).width,px=(bx-view.x)*s+w/2,py=(bz-view.z)*s+h/2,ex=Math.abs(Math.cos(ba))*tw/2+9,ey=Math.abs(Math.sin(ba))*tw/2+9;
   if(px-ex<0||px+ex>w||py-ey<0||py+ey>h||put.some(a=>Math.abs(a[0]-px)<a[2]+ex&&Math.abs(a[1]-py)<a[3]+ey))continue;put.push([px,py,ex,ey]);seen.add(st.n);n++;
   g.save();g.translate(px,py);g.rotate(ba);g.strokeStyle=HALO;g.lineWidth=4.5;g.strokeText(name,0,0);g.fillStyle=LABEL;g.fillText(name,0,0);g.restore()}}
 /** north-up map over the whole screen: view = {x,z,span}, span = half the width in metres */
 function full(g,w,h,view,p,markers,pts){const s=w/(view.span*2);plain(g);g.fillStyle=PAPER;g.fillRect(0,0,w,h);g.setTransform(s,0,0,s,w/2-view.x*s,h/2-view.z*s);
  ground(g,view.x-w/2/s,view.z-h/2/s,view.x+w/2/s,view.z+h/2/s,1/s,14,true);route(g,pts,8/s);plain(g);labels(g,w,h,view,s);
  const X=x=>(x-view.x)*s+w/2,Z=z=>(z-view.z)*s+h/2;for(let pass=0;pass<2;pass++)for(const m of markers){if(!!m.active!==!!pass||(!m.active&&view.span>1600&&m.type!=='place'))continue;const x=X(m.x),y=Z(m.z);if(x>-20&&x<w+20&&y>-20&&y<h+20)mark(g,x,y,m,m.active?23:15);if(m.active)plate(g,x,y,m,w,view.card)}
  arrow(g,X(p.x),Z(p.z),-p.a,25);
  // the scale
  const nice=[20,50,100,200,500,1000,2000,5000].find(q=>q*s>70)||5000,L=nice*s,X0=w-L-w*.075;g.fillStyle=HALO;g.beginPath();g.roundRect(X0-14,h-w*.02-46,L+28,46,6);g.fill();h-=w*.02;g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(X0,h-18);g.lineTo(X0,h-9);g.lineTo(X0+L,h-9);g.lineTo(X0+L,h-18);g.stroke();g.fillStyle=INK;g.font='800 20px '+FONT;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(nice>=1000?nice/1000+say3(' км',' км',' km'):nice+say3(' м',' м',' m'),X0+L/2,h-21)}
 /** how far the big map may go out and move */
 const limits=()=>{const b=overview().box;return{x0:b[0],z0:b[1],x1:b[2],z1:b[3],span:Math.max(500,Math.max(b[2]-b[0],b[3]-b[1])*.56)}};
 /** the street under him, from the overview; '' when he is in the yards */
 function street(x,z,r=17){let n='',bd=1e9;for(const s of overview().streets){if(!s.n||!hits(s.b,x-r,z-r,x+r,z+r))continue;const P=s.P;for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],dx=P[i+2]-ax,dz=P[i+3]-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)),d=Math.hypot(x-ax-dx*t,z-az-dz*t);if(d<s.w/2+7&&d<bd){bd=d;n=s.n}}}return n}
 return{mini,full,warm,limits,street,get tiles(){return tiles.size}}}
