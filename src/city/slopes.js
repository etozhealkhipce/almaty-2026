// Houses, porches and stairs on a slope. The ground is one smooth grid (32 m), so everything that is level in life is decided here, by rule, the same for the whole city:
// the floor of a house is level and lies at its entrances; what is missing down to the ground is a plinth (packFacade draws it, .drop), a porch with steps or, before a private house, a small terrace.
// Worker only. No three.
import {SHRINK} from '../kerb.js';
import {boxAt} from './soup.js';import {rod} from './plots-draw.js';import {RES,N} from './sim.js';
/** a floor stays level up to so much difference of the ground under the house; longer ones lean by the rest (in life they are built in steps, the map has them in one piece) */
const LEVEL=2.6;
/** so deep a house may sit in the ground on its upper side when its entrances are on the lower one */
const DUG=.9;
const CONC=[.42,.41,.385],OLD=[.33,.32,.3],STEEL=[.2,.21,.21],RISE=.16,TREAD=.32;
/** plane {a,gx,gz,drop} for houses that make one building: L = outlines [x,z,…], E = points before their entrances */
export function floorPlane(L,E,hg,X,Z){let lo=1e9,hi=-1e9,cx=0,cz=0,n=0,r=6;const y=(x,z)=>hg.y(x+X,z+Z);for(const P of L)for(let i=0;i<P.length;i+=2){const v=y(P[i],P[i+1]);lo=Math.min(lo,v);hi=Math.max(hi,v);cx+=P[i];cz+=P[i+1];n++}cx/=n;cz/=n;let gx=0,gz=0;
 if(hi-lo>LEVEL){for(const P of L)for(let i=0;i<P.length;i+=2)r=Math.max(r,Math.hypot(P[i]-cx,P[i+1]-cz));gx=(y(cx+r,cz)-y(cx-r,cz))/2/r;gz=(y(cx,cz+r)-y(cx,cz-r))/2/r;const g=Math.hypot(gx,gz),k=Math.min(1-LEVEL/(hi-lo),g?.05/g:0);gx*=k;gz*=k;
  lo=1e9;hi=-1e9;for(const P of L)for(let i=0;i<P.length;i+=2){const v=y(P[i],P[i+1])-gx*(P[i]-cx)-gz*(P[i+1]-cz);lo=Math.min(lo,v);hi=Math.max(hi,v)}}
 // no entrance lies under the ground
 let a=E.length?hi-DUG:lo+(hi-lo)*.6;for(const e of E)a=Math.max(a,y(e[0],e[1])-gx*(e[0]-cx)-gz*(e[1]-cz));a=Math.max(a,hi-DUG);return{a:a-gx*cx-gz*cz,gx,gz,drop:Math.max(0,a-lo)+.35}}
const LV=(e,x,z)=>e.a+e.gx*x+e.gz*z;
/** writes a step down for the near stones (src/kerb.js): middle, along its edge, to its front, half length, half depth, height, slope of the floor under it */
const note=(S,e,x,z,ux,uz,fx,fz,hu,hv,y,h,g=CONC[1])=>(S.steps??=[]).push(x,z,ux,uz,fx,fz,hu,hv,y+(e?LV(e,x,z):0),e?e.gx*ux+e.gz*uz:0,e?e.gx*fx+e.gz*fz:0,h,0,.65,g,0);
/** a porch in the air gets its foundation and steps down to the ground. A = point of the wall, t along it, n out of it; w wide, d deep, top = height of the porch over the floor; a = raster. Returns the number of steps. shop = {door:(x,z)=>true where another door has to stay free}: the steps keep off the pavement when they can, and more than three run along the wall, unless shop.out asks for straight ones */
export function porch({trim,met},e,hg,X,Z,a,A,t,n,w,d,top,small,shop=null){
 const g=(x,z)=>hg.y(x+X,z+Z)+.14-LV(e,x,z),P=(u,v)=>[A[0]+t[0]*u+n[0]*v,A[1]+t[1]*u+n[1]*v],G=(u,v)=>g(...P(u,v)),B=(S,u,y,v,l,h,q,c)=>{const p=P(u,v);boxAt(S,p[0],y,p[1],t[0],t[1],l,h,q,c)};
 if(top-G(0,d)<.2&&top-G(w/2,d)<.2&&top-G(-w/2,d)<.2)return 0;
 const code=(u,v)=>{const p=P(u,v),i=p[0]/RES|0,j=p[1]/RES|0;return p[0]<0||p[1]<0||i>=N||j>=N?0:a[j*N+i]},bad=c=>c===1||c===3||c===4||c===9;
 // before a private house on a slope the porch is a small terrace
 if(small&&top-G(0,d)>.45){let ok=true;for(let u=-2;u<=2;u+=.5)for(let v=.6;v<=2.8;v+=.5)if(bad(code(u,v)))ok=false;if(ok){w=4;d=2.2}}
 const col=small?OLD:CONC,low=Math.min(G(-w/2,d),G(w/2,d),G(-w/2,0),G(w/2,0));B(trim,0,(top+low-.3)/2-.004-SHRINK/2,d/2,w,top-low+.3-SHRINK,d,col);{const p=P(0,d/2);note(trim,e,p[0],p[1],t[0],t[1],n[0],n[1],w/2,d/2,top-.004-SHRINK,Math.min(top-low+.3,.4),col[1])}
 /** steps from the edge of the porch: along = +-1 beside the wall, 0 straight out */
 const run=side=>{const o=[];let y=top,s=0;for(;o.length<18;){const u=side?side*(w/2+s+TREAD/2):0,v=side?Math.min(d,1.5)/2+.1:d+s+TREAD/2,q=G(u,v);if(y-q<.2)break;y-=RISE;s+=TREAD;if(y-q<.03)y=q+.03;o.push([u,v,y,q,code(u,v),code(side?u:-w/2+.1,side?.4:v),code(side?u:w/2-.1,side?1.3:v)])}return o};
 let best=null,side=0,cost=1e9;for(const s of shop?.out?[0]:[0,1,-1]){const o=run(s);if(!o.every(q=>!bad(q[4])&&!bad(q[5])&&!bad(q[6])))continue;const c=shop?(o.some(q=>shop.door(...P(q[0],q[1])))?50:0)+o.filter(q=>q[4]===2).length+(s?.5:o.length>3?1:0):0;if(c<cost){cost=c;best=o;side=s}}
 if(!best){best=run(0);const k=best.findIndex(q=>bad(q[4]));if(k>=0)best.length=k}
 const sw=side?Math.min(d,1.5)-.2:Math.min(w,small?1.6:2.2);
 for(const[u,v,y,q]of best){const p=P(u,v),h=y-q+.35-SHRINK,c=(y+q-.35-SHRINK)/2;if(side){B(trim,u,c,v,TREAD,h,sw,col);note(trim,e,p[0],p[1],n[0],n[1],t[0]*side,t[1]*side,sw/2,TREAD/2,y-SHRINK,Math.min(h,.4),col[1])}else{B(trim,u,c,v,sw,h,TREAD,col);note(trim,e,p[0],p[1],t[0],t[1],n[0],n[1],sw/2,TREAD/2,y-SHRINK,Math.min(h,.4),col[1])}}
 // a railing from half a metre up: round the porch and down the steps
 if(top-G(0,d)>.5){const R=.92,p=(u,y,v)=>{const q=P(u,v);return[q[0],y,q[1]]},bar=(a,b)=>rod(met,a,b,.022,STEEL),post=(u,y,v)=>rod(met,p(u,y-.05,v),p(u,y+R,v),.02,STEEL),rail=(U)=>{for(let i=0;i<U.length;i++){post(...U[i]);if(i){for(const h of[R,R*.5]){const a=U[i-1],b=U[i];bar(p(a[0],a[1]+h,a[2]),p(b[0],b[1]+h,b[2]))}}}};
  const L=best.at(-1),h=w/2-.04,f=d-.04,k=sw/2-.04;
  if(!side){for(const s of[-1,1]){rail([[s*h,top,.1],[s*h,top,f]]);if(h-k>.3)rail([[s*h,top,f],[s*k,top,f]]);if(L)rail([[s*k,top,f],[s*k,L[2],L[1]]])}}
  else{rail([[-side*h,top,.1],[-side*h,top,f],[side*h,top,f]]);if(L)rail([[side*h,top,L[1]+k],[L[0],L[2],L[1]+k]])}}
 return best.length}
/** the stairs of the map (class steps), where the ground is steep enough to tell */
export function stairs(T,hg,X,Z,trim,met){let n=0;const y=(x,z)=>hg.y(x+X,z+Z)+.14;for(const l of T.lines){if(l.cls!==10||l.flags&(8|16))continue;const P=l.P;for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],dx=P[i+2]-ax,dz=P[i+3]-az,L=Math.hypot(dx,dz);if(L<.7)continue;const ux=dx/L,uz=dz/L,rise=y(ax+dx,az+dz)-y(ax,az),s=Math.abs(rise)/L;if(s<.05)continue;
  const m=Math.max(1,Math.min(Math.floor(L/.3),Math.round(Math.abs(rise)/.15))),q=L/m,w=Math.max(1.4,l.w);for(let k=0;k<m;k++){const o=(k+.5)*q,x=ax+ux*o,z=az+uz*o,top=Math.max(y(ax+ux*k*q,az+uz*k*q),y(ax+ux*(k+1)*q,az+uz*(k+1)*q))+.01;boxAt(trim,x,top-.2-SHRINK/2,z,ux,uz,q,.4-SHRINK,w,CONC);{const g=rise>0?-1:1;note(trim,null,x,z,-uz,ux,ux*g,uz*g,w/2,q/2,top-SHRINK,.38)}n++}
  if(Math.abs(rise)>1)for(const g of[-1,1]){const c=(o,h)=>{const x=ax+ux*o-uz*g*(w/2-.08),z=az+uz*o+ux*g*(w/2-.08);return[x,y(x,z)+h,z]};for(const h of[.95,.5])rod(met,c(0,h),c(L,h),.024,STEEL);for(let o=0,v=Math.max(1,Math.round(L/2.2)),k=0;k<=v;k++,o=L*k/v)rod(met,c(o,-.1),c(o,.95),.022,STEEL)}}}return n}
/** the concrete strip at the foot of the walls, laid on the ground. L = [[point of the wall, along, out, length], …] */
export function feet(L,hg,X,Z,trim){const C=[.27,.26,.245],W=.8,key=(x,z)=>Math.round(x*20)+','+Math.round(z*20),from=new Map(L.map(q=>[key(q[0][0],q[0][1]),q]));
 // where two strips meet at an outer corner, the piece between them
 for(const[A,t,n,l]of L){const x=A[0]+t[0]*l,z=A[1]+t[1]*l,q=from.get(key(x,z));if(!q||q[1][0]*n[0]+q[1][1]*n[1]>-.25)continue;const m=q[2],k=W/Math.max(.5,1+n[0]*m[0]+n[1]*m[1]),P=[[x,z],[x+n[0]*W,z+n[1]*W],[x+(n[0]+m[0])*k,z+(n[1]+m[1])*k],[x+m[0]*W,z+m[1]*W]],p=(i,o)=>[P[i][0],hg.y(P[i][0]+X,P[i][1]+Z)+o,P[i][1]],up=(n[0]*m[1]-n[1]*m[0])<0;
  trim.quad(...(up?[0,1,2,3]:[3,2,1,0]).map(i=>p(i,.155)),[0,1,0],null,C);for(const[i,j,g]of[[1,2,n],[2,3,m]])trim.quad(...(up?[[i,0],[j,0],[j,.155],[i,.155]]:[[j,0],[i,0],[i,.155],[j,.155]]).map(e=>p(...e)),[g[0],0,g[1]],null,C)}
 for(const[A,t,n,l]of L){const m=Math.max(1,Math.ceil(l/4)),p=(u,v,o)=>{const x=A[0]+t[0]*u+n[0]*v,z=A[1]+t[1]*u+n[1]*v;return[x,hg.y(x+X,z+Z)+o,z]};for(let i=0;i<m;i++){const a=l*i/m,b=l*(i+1)/m;trim.quad(p(a,W,.155),p(b,W,.155),p(b,0,.155),p(a,0,.155),[0,1,0],null,C);trim.quad(p(a,W,0),p(b,W,0),p(b,W,.155),p(a,W,.155),[n[0],0,n[1]],null,C)}}}
