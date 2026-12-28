// Nomad 2 from its kit of parts: walls with real holes, frames, sashes, sills, boxes of the air conditioners, belts and mouldings, laid out by nomad2-plan.js.
// Runs in the worker of the landmarks (no three). Surfaces come from the baked sheets (src/landmarks/baked.js); glass goes into the common mesh of the landmarks,
// so the rooms behind it are the same as everywhere. lod 0 near, 1 middle, 2 far (only the common material, nothing to download).
import {mat,ring,rnd} from '../kit.js';import {len} from './facade.js';import * as N from './nomad-data.js';
import {HB,Y0,SH,NF,BROWN,LED,YB,TOP,WY,WH,AY,AW,AH,AD,BAND,LOW,BOW,LAY,TRIM,PART,SIZE,LONG,SHORT,HOUSES,columns,pieces} from './nomad2-plan.js';
const{min,max,round,floor,abs,hypot}=Math;
/** colours of the parts that are tinted: the steel of the sheets is neutral */
const CREAM=[.86,.85,.74],BRONZE=[.33,.265,.17],GREY=[.31,.28,.22],ONE=[1,1,1];
/** the glazing of the photographs is dark: tinted panes that give back little of the sky (layer 4 of the glass in material.js) */
const PANES=['concrete','concrete'].map(y=>[['#343b43',.3],['#3a424a',.38],['#2e353c',.24],['#30363c',.2],['#434c55',.5],['#2b3036',.16],['#3b4248',.34],['#4a5054',.22]].map(([c,g])=>mat(y,c,'glass',g))),pane=(K,t=0)=>PANES[t][floor(K.R()*8)];
const FAR={cream:mat('plaster','#c8c5bb'),brown:mat('plaster','#8a795c'),stone:mat('concrete','#75716a'),dark:mat('metal','#33373c','solid',.2),boxC:mat('metal','#c3bfab'),boxB:mat('metal','#83735a')};
const PAR=.8,DROP=2.2;/* parapet over TOP; how far the walls go below the floor */
/** the house map: one picture for all walls, so many pixels a metre */
export const MAP={px:11.5,w:2048,h:2048};
class Buf{constructor(){this.n=0;this.q=[];}
 /** quad in world coordinates: points, uv in 0…1 of the sheet, sheet, tint, place on the house map (metres) or null */
 quad(P,U,l,t,H,n){this.q.push([P,U,l,t,H,n]);this.n+=4}
 pack(){const n=this.n,pos=new Float32Array(n*3),nor=new Int8Array(n*4),uv=new Float32Array(n*2),ax=new Uint8Array(n*4),tint=new Uint8Array(n*4),hm=new Uint16Array(n*2),index=n<65536?new Uint16Array(n/4*6):new Uint32Array(n/4*6);let i=0,k=0;const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  for(const[P,U,l,t,H,m]of this.q){for(let j=0;j<4;j++){const v=i+j;for(let c=0;c<3;c++){const e=P[j][c];pos[v*3+c]=e;nor[v*4+c]=round(m[c]*127);if(e<lo[c])lo[c]=e;if(e>hi[c])hi[c]=e;tint[v*4+c]=min(255,round(t[c]*128))}uv[v*2]=U[j][0];uv[v*2+1]=U[j][1];ax[v*4]=l;ax[v*4+1]=H?255:0;if(H){hm[v*2]=round(H[j][0]*MAP.px/MAP.w*65535);hm[v*2+1]=round(H[j][1]*MAP.px/MAP.h*65535)}}
   index[k++]=i;index[k++]=i+1;index[k++]=i+2;index[k++]=i;index[k++]=i+2;index[k++]=i+3;i+=4}
  const c=lo.map((v,j)=>(v+hi[j])/2);return{pos,nor,uv,ax,tint,hm,index,sphere:[...c,hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2]}}}
/** where the walls lie on the house map, the same for the game and for the bake: rows from left to right */
function shelf(){const S={x:0,y:0};return w=>{const W=MAP.w/MAP.px,H=TOP+PAR+DROP+.4;if(S.x+w+.4>W){S.x=0;S.y+=H}const r=[S.x+.2,S.y+.2];S.x+=w+.4;return r}}
/** draws into the frame of a wall (Kit.on): helpers that know sheets and the house map */
class Face{constructor(K,b,lod,org){this.K=K;this.b=b;this.lod=lod;this.o=org}
 h(x,y){return[this.o[0]+x,this.o[1]+y+DROP]}
 /** any quad: corners in the frame of the wall, counterclockwise from outside; U in 0…1 */
 q(l,P,U,t=ONE,wall=false){const K=this.K,Q=P.map(p=>K.pt(p)),a=Q[0],b=Q[1],c=Q[2],d=Q[3],e=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=[d[0]-b[0],d[1]-b[1],d[2]-b[2]],n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],k=hypot(...n);if(k<1e-7)return;this.b.quad(Q,U,l,t,wall?P.map(p=>this.h(p[0],p[1])):null,n.map(v=>v/k))}
 /** plain wall in the plane z, the sheet repeats in metres of the house, so joints run through */
 wall(s,x0,y0,x1,y1,z=0){if(x1-x0<.004||y1-y0<.004)return;const l=LAY[s],S=SIZE[l],o=s==='brown'?Y0:s==='stone'?HB:YB,u=x=>(x+this.o[0]*.37)/S,v=y=>(y-o)/S;this.q(l,[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],[[u(x0),v(y0)],[u(x1),v(y0)],[u(x1),v(y1)],[u(x0),v(y1)]],ONE,true)}
 /** the four sides of a hole, e deep */
 reveal(s,x,y,w,h,e){const l=LAY[s],S=SIZE[l],X=x+w,T=y+h,a=e/S,u=x/S,v=y/S,W=w/S,H=h/S,t=ONE;this.q(l,[[x,y,0],[x,y,-e],[x,T,-e],[x,T,0]],[[0,v],[a,v],[a,v+H],[0,v+H]],t,true);this.q(l,[[X,y,-e],[X,y,0],[X,T,0],[X,T,-e]],[[0,v],[a,v],[a,v+H],[0,v+H]],t,true);this.q(l,[[x,T,-e],[X,T,-e],[X,T,0],[x,T,0]],[[u,0],[u+W,0],[u+W,a],[u,a]],[.8,.8,.8],true);if(!this.lod)this.q(l,[[x,y,0],[X,y,0],[X,y,-e],[x,y,-e]],[[u,0],[u+W,0],[u+W,a],[u,a]],t,true)}
 /** a bar with the profile r of the trim sheet, level (a…b at height y, w wide) or upright; z = its back, d = how far it stands out */
 lev(r,a,b,y,w,z,d,t=ONE){const S=2,[r0,r1]=TRIM[r],l=LAY.trim,Z=z+d,o=(a*7.3+y)%2/S,U=[o,o+(b-a)/S];this.q(l,[[a,y,Z],[b,y,Z],[b,y+w,Z],[a,y+w,Z]],[[U[0],r0/S],[U[1],r0/S],[U[1],r1/S],[U[0],r1/S]],t);if(this.lod||d<.02)return;const c=(r0+r1)/2/S,k=c+.004;this.q(l,[[a,y+w,Z],[b,y+w,Z],[b,y+w,z],[a,y+w,z]],[[U[0],c],[U[1],c],[U[1],k],[U[0],k]],t);this.q(l,[[a,y,z],[b,y,z],[b,y,Z],[a,y,Z]],[[U[0],c],[U[1],c],[U[1],k],[U[0],k]],[t[0]*.7,t[1]*.7,t[2]*.7])}
 up(r,x,w,a,b,z,d,t=ONE){const S=2,[r0,r1]=TRIM[r],l=LAY.trim,Z=z+d,U=[0,(b-a)/S];this.q(l,[[x,a,Z],[x+w,a,Z],[x+w,b,Z],[x,b,Z]],[[U[0],r1/S],[U[0],r0/S],[U[1],r0/S],[U[1],r1/S]],t);if(this.lod||d<.02)return;const c=(r0+r1)/2/S,k=c+.004;this.q(l,[[x+w,a,Z],[x+w,a,z],[x+w,b,z],[x+w,b,Z]],[[0,c],[0,k],[U[1],k],[U[1],c]],t);this.q(l,[[x,a,z],[x,a,Z],[x,b,Z],[x,b,z]],[[0,c],[0,k],[U[1],k],[U[1],c]],t)}
 /** a part of the parts sheet on a quad */
 part(p,P,t=ONE){const[a,b,c,d]=PART[p].map(v=>v/2);this.q(LAY.parts,P,[[a,b],[c,b],[c,d],[a,d]],t)}
 glass(x,y,w,h,z,g,seed){const K=this.K;if(this.lod)return;K.seed=seed??floor(K.R()*255);K.stain(g,[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],[.3,.3,.78,.78],null,[[0,y%SH],[w,y%SH],[w,y%SH+h],[0,y%SH+h]]);K.seed=0}
 /** window: hole, frame, two sashes of which one opens, sill of sheet metal with a drip edge */
 window(s,x,y,w,h){const e=.2,z=-e,f=.065,n=this.K;this.reveal(s,x,y,w,h,e);const m=x+w/2;this.glass(x,y,w/2,h,z+.012,pane(n));this.glass(m,y,w/2,h,z+.012,pane(n));
  for(const u of[x,x+w-f])this.up('frame',u,f,y,y+h,z,.05);for(const v of[y,y+h-f])this.lev('frame',x+f,x+w-f,v,f,z,.05);this.up('frame',m-.04,.08,y+f,y+h-f,z,.055);
  if(!this.lod){const R=n.R()<.5,a=R?m+.04:x+f,b=R?x+w-f:m-.04;for(const u of[a,b-.05])this.up('sash',u,.05,y+f,y+h-f,z+.012,.05);for(const v of[y+f,y+h-f-.05])this.lev('sash',a+.05,b-.05,v,.05,z+.012,.05)}
  const l=LAY.trim,[r0,r1]=TRIM.sill,o=.055,U=[[x/2,(r1-.004)/2],[(x+w)/2,(r1-.004)/2]];this.q(l,[[x-.03,y-.012,o],[x+w+.03,y-.012,o],[x+w,y+.012,z+.05],[x,y+.012,z+.05]],[[x/2,r0/2],[(x+w)/2,r0/2],U[1],U[0]]);this.q(l,[[x-.03,y-.05,o],[x+w+.03,y-.05,o],[x+w+.03,y-.012,o],[x-.03,y-.012,o]],[[x/2,r0/2],[(x+w)/2,r0/2],[(x+w)/2,(r0+.03)/2],[x/2,(r0+.03)/2]])}
 /** one storey of a glazed strip w wide in c panes from x at height y, glass in the plane z */
 strip(x,y,w,c,z,{first=false,h=SH,sash=true}={}){const K=this.K,g=w/c,f=.065;const[s0,s1]=TRIM.span,S=2,b=first?0:BAND;if(!first)this.q(LAY.trim,[[x,y,z+.02],[x+w,y,z+.02],[x+w,y+BAND,z+.02],[x,y+BAND,z+.02]],[[x/S,s0/S],[(x+w)/S,s0/S],[(x+w)/S,s1/S],[x/S,s1/S]]);
  const lo=y+b,mi=lo+LOW,hi=y+h,op=floor(K.R()*c);let sd=0;for(let i=0;i<c;i++){const a=x+g*i;if(i%2===0)sd=floor(K.R()*255);const p=pane(K,1);this.glass(a,lo,g,LOW,z+.01,p,sd);this.glass(a,mi,g,hi-mi,z+.01,p,sd);
   if(!this.lod&&!first&&c>1&&(c<3||i%3===1)&&K.R()<.85){const r=min(.6,g-.2),u=i&&c<3?a+.08:a+g-.08-r;this.part('rad',[[u,lo+.09,z+.014],[u+r,lo+.09,z+.014],[u+r,lo+.36,z+.014],[u,lo+.36,z+.014]],[.27,.29,.31])}}
  this.lev('frame',x,x+w,lo-f/2,f,z,.06);this.lev('frame',x,x+w,mi-f/2,f,z,.06);this.lev('frame',x,x+w,hi-f/2-.01,f,z,.06);
  if(!this.lod&&sash){const a=x+g*op+.045,e=x+g*(op+1)-.045;for(const u of[a,e-.05])this.up('sash',u,.05,mi+.035,hi-.05,z+.02,.065);for(const v of[mi+.035,hi-.095])this.lev('sash',a+.05,e-.05,v,.05,z+.02,.065)}}
 /** uprights of a strip over its whole height */
 posts(x,w,c,y0,y1,z){for(let i=0;i<=c;i++){const u=x+w*i/c;this.up('frame',min(x+w-.065,max(x,u-.0325)),.065,y0,y1,z,.075)}}
 /** box of an air conditioner: cut plate in front, sides, foot of bars, lid */
 box(x,y,t){const X=x+AW,T=y+AH,D=AD,g=t.map(v=>v*.96);this.part('front',[[x,y,D],[X,y,D],[X,T,D],[x,T,D]],t);this.part('side',[[X,y,D],[X,y,0],[X,T,0],[X,T,D]],g);this.part('side',[[x,y,0],[x,y,D],[x,T,D],[x,T,0]],g);this.part('foot',[[x,y,0],[X,y,0],[X,y,D],[x,y,D]],t.map(v=>v*.75));this.part('top',[[x,T,D],[X,T,D],[X,T,0],[x,T,0]],t)}}
/** list of what drips on a wall, for the bake: [x0, x1, y] in metres of the house map */
export const DRIPS=[];
/** one wall between two corners (A right, B left for somebody outside); f = level of the floor over the origin */
function wall(K,b,lod,org,A,B,cols,f,{door=null,blank=false,kind=''}={}){const l=len(A,B),gx=x=>K.gnd(B[0]+(A[0]-B[0])*x/l,B[1]+(A[1]-B[1])*x/l)-f,down=max(-DROP+.05,min(gx(0),gx(l))-.6),top=TOP+PAR,F=new Face(K,b,lod,org),drip=(a,c,y)=>{if(!lod)DRIPS.push([...F.h(a,y),c-a])};
 const zones=[['stone',down,HB],['brown',Y0,YB],['cream',YB,top]],free=(x,w)=>door===null||x>door+1.75||x+w<door-1.75;
 K.on(A,B,f,()=>{
  // a run of wall with holes one above the other [y, h]; between the holes plain wall in the colour of its zone
  const dg=door===null?null:gx(door)+.17,put=(s,x0,y0,x1,y1)=>{if(s==='stone'&&dg!==null&&x1>door-1.6&&x0<door+1.6&&y0<dg+2.75&&y1>dg){const a=door-1.6,b=door+1.6,T=dg+2.75;F.wall(s,x0,y0,min(a,x1),y1);F.wall(s,max(b,x0),y0,x1,y1);const p=max(a,x0),q=min(b,x1);F.wall(s,p,y0,q,min(dg,y1));F.wall(s,p,max(T,y0),q,y1)}else F.wall(s,x0,y0,x1,y1)},col=(x,w,H)=>{for(const[s,y0,y1]of zones){let y=y0;for(const[a,h]of H)if(a+h>y0+.001&&a<y1-.001){put(s,x,y,x+w,max(y,a));y=max(y,min(y1,a+h))}put(s,x,y,x+w,y1)}},zone=y=>y<HB?'stone':y<YB-.01?'brown':'cream';
  // holes that cross two zones get their sides in pieces
  const sides=(x,w,y0,y1,e)=>{for(const[s,a,c]of[...zones,['cream',HB,Y0]]){const p=max(y0,a),q=min(y1,c);if(q-p<.01)continue;const L=LAY[s],S=SIZE[L],v=p/S,V=q/S,k=e/S,t=a===HB?[.25,.26,.28]:ONE;F.q(L,[[x,p,0],[x,p,-e],[x,q,-e],[x,q,0]],[[0,v],[k,v],[k,V],[0,V]],t,true);F.q(L,[[x+w,p,-e],[x+w,p,0],[x+w,q,0],[x+w,q,-e]],[[0,v],[k,v],[k,V],[0,V]],t,true)}const L=LAY.cream,S=SIZE[L];F.q(L,[[x,y1,-e],[x+w,y1,-e],[x+w,y1,0],[x,y1,0]],[[0,0],[w/S,0],[w/S,e/S],[0,e/S]],[.7,.7,.7],true)};
  const bottom=(x,w)=>max(gx(x),gx(x+w))+.32,TG=Y0+NF*SH-.12,skip=[];
  for(const[t,x,w]of cols){if(t==='P'){col(x,w,[]);continue}
   if(t==='B'){col(x,w,[]);for(let i=0;i<=NF;i++){const y=i?Y0+(i-1)*SH+AY:AY+.1;if(!i&&!free(x,w))continue;F.box(x+(w-AW)/2,y,i>BROWN?CREAM:i?BRONZE:GREY);drip(x+(w-AW)/2,x+(w+AW)/2,y)}continue}
   if(t==='W'){const H=[];if(free(x,w))H.push([1.02,WH]);for(let i=0;i<NF;i++)H.push([Y0+i*SH+WY,WH]);col(x,w,H);for(const[y,h]of H){F.window(zone(y),x,y,w,h);drip(x,x+w,y-.05)}continue}
   if(t==='G'){const g=free(x,w)?bottom(x,w):Y0,c=max(2,round(w/.9)),e=.1;col(x,w,[[g,TG-g]]);sides(x,w,g,TG,e);if(g<HB)F.strip(x,g,w,c,-e,{first:true,h:Y0-g});for(let i=0;i<NF;i++)F.strip(x,Y0+i*SH,w,c,-e,i===NF-1?{h:TG-Y0-i*SH}:{});F.posts(x,w,c,g,TG,-e);continue}
   if(t==='D'){// the middle: above the ledge two wide strips, below it four narrow ones between pilasters on a bow
    const yl=Y0+LED*SH,m=.72,ww=(w-m)/2,e=.14;F.wall('cream',x+ww,yl,x+ww+m,top);for(const u of[x,x+ww+m]){F.wall('cream',u,TG,u+ww,top);sides(u,ww,yl,TG,e);for(let i=LED;i<NF;i++)F.strip(u,Y0+i*SH,ww,5,-e,i===NF-1?{h:TG-Y0-i*SH}:{});F.posts(u,ww,5,yl,TG,-e)}
    const n=4,v=.5,p=.74,s=(w-v*2-p*(n-1))/n,X=[0];for(let i=0;i<n;i++){const a=i?X.at(-1)+p:v;X.push(a,a+s)}X.push(w);const Z=u=>BOW*(1-(2*u/w-1)**2);const O=K.M;
    for(let i=0;i+1<X.length;i++){const a=X[i],c=X[i+1],L=hypot(c-a,Z(c)-Z(a)),ry=Math.atan2(Z(c)-Z(a),c-a);K.at(x+a,0,Z(a),-ry,()=>{const g=new Face(K,b,lod,[org[0]+x+a,org[1]]);if(i%2===0){for(const[q,y0,y1]of[['stone',down,HB],['brown',Y0,YB],['cream',YB,yl]])g.wall(q,0,y0,L,y1);g.lev('belt',0,L,HB,Y0-HB,0,.05)}else{const g0=free(x+a,s)?bottom(x+a,s):Y0;g.wall('stone',0,down,L,g0);if(g0<HB)g.strip(0,g0,L,2,-.06,{first:true,h:Y0-g0});for(let j=0;j<LED;j++)g.strip(0,Y0+j*SH,L,2,-.06);g.posts(0,L,2,g0,yl,-.06);if(!lod){for(const[r,k]of[[0,1],[L,-1]]){for(const[q,y0,y1]of[['stone',g0,HB],['brown',Y0,YB],['cream',YB,yl]]){const la=LAY[q],S=SIZE[la],P=[[r,y0,0],[r,y0,-.06],[r,y1,-.06],[r,y1,0]];if(y1-y0>.05)g.q(la,k>0?P:[P[1],P[0],P[3],P[2]],[[0,y0/S],[.02,y0/S],[.02,y1/S],[0,y1/S]])}}}}
      /* the ledge that follows the bow, sheet metal on it */g.lev('mould',-.03,L+.03,yl-.12,.22,0,.12);g.q(LAY.trim,[[-.03,yl+.1,.12],[L+.03,yl+.1,.12],[L+.03,yl+.12,-Z((a+c)/2)-.1],[-.03,yl+.12,-Z((a+c)/2)-.1]],[[0,.82],[L/2,.82],[L/2,.905],[0,.905]],[.8,.8,.8])})}
    K.M=O;skip.push([x,x+w]);continue}}
  // belt over the stone, moulding over the brown, a thin one at the ledge; cap of the parapet
  const runs=(z,r,y,h,d,S)=>{let a=-z;for(const[p,q]of[...S,[l+z,l+z]]){if(p-a>.02){F.lev(r,a,p,y,h,0,d)}a=q}},gl=cols.filter(c=>c[0]==='G'),span=L=>L.map(c=>[c[1],c[1]+c[2]]).concat(skip).sort((p,q)=>p[0]-q[0]),open=span(gl);
  runs(.05,'belt',HB,Y0-HB,.05,span(gl.filter(c=>free(c[1],c[2]))));runs(.1,'mould',YB-.12,.22,.12,open);runs(.05,'white',Y0+LED*SH-.05,.1,.045,open);drip(0,l,YB-.12);
  F.lev('cope',-.05,l+.05,top-.03,.09,-.02,.09);if(kind==='mid')for(const x of[0,l-3.1]){/* raised piece of the parapet at both ends of the middle */F.wall('cream',x,top+.05,x+3.1,top+.95);F.lev('cope',x-.05,x+3.15,top+.92,.09,-.02,.09)}
  if(blank){/* cover strip of the expansion joint */F.up('white',l*.36,.09,YB+.1,top-.05,0,.03,[.93,.93,.93]);F.up('white',l*.36,.09,Y0,YB-.12,0,.03,[.6,.52,.4])}});}
/** one facet of the round corner: glass from the foot to under the cap, one pane wide */
function drum(K,b,lod,org,A,B,f,k,i){const l=len(A,B),F=new Face(K,b,lod,org),g=max(K.gnd(...A),K.gnd(...B))-f+.35,TG=Y0+NF*SH-.12;K.on(A,B,f,()=>{F.wall('stone',0,-DROP+.05,l,g);F.strip(0,g,l,1,0,{first:true,h:Y0-g,sash:false});for(let j=0;j<NF;j++)F.strip(0,Y0+j*SH,l,1,0,{sash:(i*5+j*3)%7===0,h:j===NF-1?TG-Y0-j*SH:SH});F.up('frame',-.0325,.065,g,TG,0,.075);F.wall('cream',0,TG,l,TOP+PAR,.06);F.lev('mould',-.02,l+.02,TG-.08,.22,0,.14);F.lev('cope',-.02,l+.02,TOP+PAR-.03,.09,.04,.09)});void k}
/** far away: flat strips in the common material */
function plain(K,A,B,cols,f){const l=len(A,B);K.on(A,B,f,()=>{K.quad(FAR.stone,[0,-DROP,0],[l,-DROP,0],[l,HB,0],[0,HB,0]);K.quad(FAR.dark,[0,HB,0],[l,HB,0],[l,Y0,0],[0,Y0,0]);K.quad(FAR.brown,[0,Y0,0],[l,Y0,0],[l,YB,0],[0,YB,0]);K.quad(FAR.cream,[0,YB,0],[l,YB,0],[l,TOP+PAR,0],[0,TOP+PAR,0]);
  const g=(x,w,y,h,z=.05)=>{K.seed=floor(K.R()*255);K.quad(pane(K,1),[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[[0,0],[w,0],[w,h],[0,h]]);K.seed=0},st=(x,w,a,b)=>{K.quad(FAR.dark,[x,a,.03],[x+w,a,.03],[x+w,b,.03],[x,b,.03]);for(let y=a;y<b-.5;y+=SH)g(x+.08,w-.16,y+BAND,SH-BAND-.08)};
  for(const[t,x,w]of cols)if(t==='W')for(let i=0;i<NF;i++)g(x,w,Y0+i*SH+WY,WH);else if(t==='G')st(x,w,Y0,Y0+NF*SH);else if(t==='D'){const yl=Y0+LED*SH,ww=(w-.72)/2,s=(w-1-.74*3)/4;st(x,ww,yl,Y0+NF*SH);st(x+ww+.72,ww,yl,Y0+NF*SH);for(let i=0;i<4;i++)st(x+.5+i*(s+.74),s,Y0,yl)}else if(t==='B')for(let i=1;i<=NF;i++)K.box(i>BROWN?FAR.boxC:FAR.boxB,x,Y0+(i-1)*SH+AY,0,x+w,Y0+(i-1)*SH+AY+AH,AD,'k')})}
/** walls of a house of the plan: [{A, B, cols, org, blank}], the outline with its steps, in coordinates of the site */
export function walls(h,o,place){const R=h.ring.map(p=>[p[0]-o[0],p[1]-o[1]]),out=[],P=[];R.forEach((A,i)=>{const B=R[(i+1)%R.length],e=h.edges[i],L=LONG[e];if(L){const q=pieces(A,B,L);for(const w of q)out.push({...w,org:place(w.l)});for(const w of q.slice().reverse())P.push(w.A)}else if(e==='hid')P.push(A);else if(e==='drum'){const l=len(A,B);out.push({A,B,l,cols:[['G',0,l]],org:place(l),drum:i+1});P.push(A)}else{const l=len(A,B);out.push({A,B,l,cols:columns(SHORT[e],l),org:place(l),blank:e==='blank'});P.push(A)}});return{list:out,P}}
/** all houses of the plan; returns {i: {f, P, lod: [buffer, buffer]}} */
export function houses(K){const place=shelf(),res={};DRIPS.length=0;for(const h of HOUSES){const{list,P}=walls(h,K.o,place),f=max(...ring(P).map(p=>K.gnd(...p)))+.22,D=[h.door[0]-K.o[0],h.door[1]-K.o[1]];let best=1e9,di=null,dx=0;list.forEach(w=>{if(w.blank||w.drum)return;const l=w.l,t=((D[0]-w.B[0])*(w.A[0]-w.B[0])+(D[1]-w.B[1])*(w.A[1]-w.B[1]))/l/l,d=hypot(w.B[0]+(w.A[0]-w.B[0])*t-D[0],w.B[1]+(w.A[1]-w.B[1])*t-D[1]);if(t>0&&t<1&&l>3&&d<best){best=d;di=w;dx=t*l}});
  const r={f,P,lod:[],mids:list.filter(w=>w.kind==='mid'),door:di&&{A:di.A,B:di.B,x:dx}};if(!K.q||!K.sheets)for(const w of list)plain(K,w.A,w.B,w.cols,f);else for(const lod of[0,1]){const b=new Buf(),R0=K.R;K.R=rnd(91+h.i*7);for(const w of list)if(w.drum)drum(K,b,lod,w.org,w.A,w.B,f,0,w.drum);else wall(K,b,lod,w.org,w.A,w.B,w.cols,f,{door:w===di?dx:null,blank:w.blank,kind:w.kind});K.R=R0;r.lod.push(b)}
  res[h.i]=r}return res}
export const outline=N;void abs;
