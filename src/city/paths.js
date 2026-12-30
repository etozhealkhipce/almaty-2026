// Where people walk in a tile: paths trodden over the lawns, slabs and steel gratings over the ditches (aryks), ramps of asphalt up the kerb at crossings, paved platforms at the bus stops. No three, runs in the worker and in node.
//   dry(T)          trees and lamps that the map puts into a ditch stand beside it
//   foot(T, a)      a = raster of the tile (sim.js). → T.foot = {covers:[{ring,y,pad,grate,from}], holes, wear: Uint8Array 512 x 512}; the covers are written into the raster as pavement
// The paths are not drawn by hand: every entrance of a block of flats walks to the nearest stop or crossing and to the nearest shop, pavement costs 1 a metre, lawn 1.3,
// a big street 5. So corners are cut exactly where the way round is a third longer, and the lines run together before the stops.
import {fill,stroke,N,RES,TILE} from './sim.js';import {hash} from './series.js';import {boxAt} from './soup.js';
import {under,lowered} from './crossings.js';
import {kerbPlan,paveCuts} from './kerb-plan.js';
const S=TILE,DITCH=3,grass=c=>c===0||c===10||c===11||c===12,box=r=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=Math.min(a,r[i]);c=Math.max(c,r[i]);b=Math.min(b,r[i+1]);d=Math.max(d,r[i+1])}return[a,b,c,d]};
const pip=(x,z,r)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
const ditches=T=>T.ditch??=T.surfaces.filter(l=>l.code===DITCH).flatMap(l=>l.polys.map(p=>({p,b:box(p[0])})));
const within=(D,x,z)=>D.find(d=>x>d.b[0]&&z>d.b[1]&&x<d.b[2]&&z<d.b[3]&&pip(x,z,d.p[0])&&!d.p.some((h,i)=>i&&pip(x,z,h)));
/** nearest edge of a ditch: [distance, x, z on it, ux, uz along it] */
const edge=(d,x,z)=>{let b=[1e9];for(const r of d.p)for(let i=0;i<r.length;i+=2){const ax=r[i],az=r[i+1],dx=r[(i+2)%r.length]-ax,dz=r[(i+3)%r.length]-az,l=Math.hypot(dx,dz);if(l<.8)continue;const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l/l)),px=ax+dx*t,pz=az+dz*t,q=Math.hypot(px-x,pz-z);if(q<b[0])b=[q,px,pz,dx/l,dz/l]}return b};
export function dry(T){const D=ditches(T);if(!D.length)return;const out=(L,m)=>L.map(t=>{const d=within(D,t[0],t[1]);if(!d)return t;const e=edge(d,t[0],t[1]);if(e[0]>3)return t;const k=(e[0]+m)/(e[0]||1e-3),q=t.slice();q[0]=t[0]+(e[1]-t[0])*k;q[1]=t[1]+(e[2]-t[1])*k;if(e[0]<1e-3){q[0]-=e[4]*m;q[1]+=e[3]*m}return within(D,q[0],q[1])||q[0]<0||q[1]<0||q[0]>=S||q[1]>=S?t:q});T.trees=out(T.trees,.75);T.lamps=out(T.lamps,.45)}

export function foot(T,a,X=0,Z=0){if(T.foot)return T.foot;const D=ditches(T),covers=[],holes=[],F=T.foot={covers,holes,wear:null},code=(x,z)=>x<0||z<0||x>=S||z>=S?9:a[(z/RES|0)*N+(x/RES|0)];
 const flats=T.doors.filter(d=>{const h=T.houses[d.house];return h&&!h.gone&&h.lv>2&&(h.kind===2||h.kind===3||h.look)});
 // ---- slabs
 const slab=(x,z,W)=>{const d=within(D,x,z);if(!d)return;const e=edge(d,x,z);if(e[0]>3)return;const ux=e[3],uz=e[4];
  for(const s of[0,1.6,-1.6,3,-3]){const px=x+ux*s,pz=z+uz*s;if(px<2||pz<2||px>S-2||pz>S-2||s&&within(D,px,pz)!==d)continue;let lo=-1e9,hi=1e9;for(const r of d.p)for(let i=0;i<r.length;i+=2){const ax=r[i]-px,az=r[i+1]-pz,bx=r[(i+2)%r.length]-px,bz=r[(i+3)%r.length]-pz,A=ax*ux+az*uz,B=bx*ux+bz*uz;if((A>0)===(B>0))continue;const k=A/(A-B),t=-(ax+(bx-ax)*k)*uz+(az+(bz-az)*k)*ux;if(t<0)lo=Math.max(lo,t);else hi=Math.min(hi,t)}
   if(hi-lo>3.2||hi-lo<.2)continue;const m=(lo+hi)/2,h=(hi-lo)/2+.3,cx=px-uz*m,cz=pz+ux*m;if(covers.some(c=>Math.hypot(c.x-cx,c.z-cz)<c.r+W/2+2.5))return;
   // Keep both landings clear, including lamp bases just outside the ditch.
   const blocks=t=>{const p=(t[0]-cx)*ux+(t[1]-cz)*uz,q=(t[1]-cz)*ux-(t[0]-cx)*uz;return Math.abs(p)<W/2+.35&&Math.abs(q)<h+.35};
   if(T.trees.some(blocks)||T.lamps.some(blocks))continue;
   if([-1,1].some(g=>{const c=code(cx-uz*(h+.35)*g,cz+ux*(h+.35)*g);return c===4||c===9||c===5}))continue;cover(cx,cz,ux,uz,W/2,-h,h,.19,false);/* a narrow one is often a grating of steel bars */if(W<2.5&&hash(cx+X,cz+Z,71)<.4)covers.at(-1).grate=true;return}};
 const cover=(x,z,ux,uz,l,lo,hi,y,pad)=>covers.push({x,z,r:l,lo,hi,y,pad,ux,uz,ring:[[-l,lo],[l,lo],[l,hi],[-l,hi]].flatMap(([p,q])=>[x+ux*p-uz*q,z+uz*p+ux*q])});
 // ---- platforms: from the kerb to the pavement, over lawn and ditch
 for(const s of T.stops){const c=Math.cos(s[2]),q=Math.sin(s[2]),reach=(p,g)=>{for(let o=0;o<5;o+=.25){const k=code(s[0]+c*p-q*o*g,s[1]+q*p+c*o*g);if(k===1)return o-.05;if(k===2)return o+.2;if(k!==DITCH&&!grass(k)&&k!==8)return-1}return-1};
  for(const l of[5.5,4,2.4]){const A=[-l,0,l].map(p=>reach(p,-1)),B=[-l,0,l].map(p=>reach(p,1));if(Math.min(...A,...B)<0||Math.max(...A)-Math.min(...A)>.8||Math.max(...B)-Math.min(...B)>.8)continue;const lo=-Math.min(...A),hi=Math.min(...B);if(hi-lo<.8)break;let x=s[0],z=s[1];if(x-l<1||z-l<1||x+l>S-1||z+l>S-1)break;cover(x,z,c,q,l,lo,hi,.18,true);break}}
 // ---- crossings: cut down the stone and paving together, bridge the actual ditch polygons
 kerbPlan(T,X,Z);
 // ---- potholes: in lanes and yards every hundred metres or so, on the big streets hardly any; [x, z, radius along, radius across, angle, depth]
 for(const s of T.lines){if(s.cls>6||s.flags&(4|64)||s.w<3)continue;const P=s.P,odds=s.cls<3?.0014:s.cls===3?.004:.011;for(let i=0;i+3<P.length;i+=2){const dx=P[i+2]-P[i],dz=P[i+3]-P[i+1],L=Math.hypot(dx,dz);if(L<1)continue;const ux=dx/L,uz=dz/L;
  for(let d=.5;d<L;d++){const cx=P[i]+ux*d,cz=P[i+1]+uz*d,wx=Math.round(cx+X),wz=Math.round(cz+Z);if(hash(wx,wz,81)>odds)continue;const o=(hash(wx,wz,82)-.5)*(s.w-1.6),x=cx-uz*o,z=cz+ux*o,ra=.28+.42*hash(wx,wz,83),rb=ra*(.55+.35*hash(wx,wz,84));
   let ok=x>1&&z>1&&x<S-1&&z<S-1&&!T.zebras.some(v=>Math.hypot(v[0]-x,v[1]-z)<v[3]/2+3);for(let k=0;ok&&k<8;k++)ok=code(x+Math.cos(k*.785)*(ra+.5),z+Math.sin(k*.785)*(ra+.5))===1;if(ok)holes.push([x,z,ra,rb,Math.atan2(uz,ux)+(hash(wx,wz,85)-.5),.03+.045*hash(wx,wz,86)])}}}
 // ---- doors: straight out to the street
 for(const d of[...T.doors,...T.fronts]){if(!(d.addr>=0||d.front>=0||d.deco))continue;const nx=Math.cos(d.a),nz=Math.sin(d.a);for(let o=1;o<24;o+=.3){const x=d.x+nx*o,z=d.z+nz*o,k=code(x,z);if(k===DITCH){slab(x,z,d.kind===undefined?1.8:2.4);break}if(k===4||k===1||k===9)break}}
 // ---- the trodden paths
 if(flats.length){const C=new Uint8Array(S*S),K=new Uint8Array(S*S),COST=[13,14,10,34,0,0,12,20,12,0,15,16,17];for(let j=0;j<S;j++)for(let i=0;i<S;i++){let k=0;for(let q=0;q<4;q++){const v=a[(j*2+(q>>1))*N+i*2+(q&1)];if(v===4||v===5||v===9){k=v;break}if(v===2||v===DITCH||!q)k=v===2&&k===DITCH?k:v}K[j*S+i]=k;C[j*S+i]=COST[k]??0}
  for(const l of T.lines)if(l.cls<4&&!(l.flags&2))stroke(C,S,1,l.P,l.w+1,52);for(const v of T.zebras){const ux=-Math.sin(v[2])*(v[3]/2+1.5),uz=Math.cos(v[2])*(v[3]/2+1.5);stroke(C,S,1,[v[0]-ux,v[1]-uz,v[0]+ux,v[1]+uz],3.4,10)}
  for(const f of T.fences||[])stroke(C,S,1,f.P,1.45,0);for(const b of T.boxes||[])stroke(C,S,1,[b.x-b.ux*b.hl,b.z-b.uz*b.hl,b.x+b.ux*b.hl,b.z+b.uz*b.hl],1.45,0);for(const p of T.court?.play||[])stroke(C,S,1,[p[0]-6,p[1],p[0]+6,p[1]],12,40);/* round the playground, not through it */for(const g of T.gates||[])if(g.open)stroke(C,S,1,[g.x-Math.sin(g.a)*1.6,g.z+Math.cos(g.a)*1.6,g.x+Math.sin(g.a)*1.6,g.z-Math.cos(g.a)*1.6],g.w,11);
  for(const t of T.trees){const k=(t[1]|0)*S+(t[0]|0);if(C[k]&&C[k]<34)C[k]=34}for(const c of covers)fill(C,S,1,[c.ring],10);
  const use=new Uint8Array(S*S),segs=[],to=(L,from)=>{const cost=new Int32Array(S*S).fill(1e9),par=new Int32Array(S*S).fill(-1),Q=Array.from({length:128},()=>[]);let left=0;for(const[x,z]of L){const k=(z|0)*S+(x|0);if(x<1||z<1||x>=S-1||z>=S-1||!C[k]||!cost[k])continue;cost[k]=0;Q[0].push(k);left++}
   for(let v=0;left>0&&v<2600;v++){const q=Q[v&127];for(let n=0;n<q.length;n++){const k=q[n];left--;if(cost[k]!==v)continue;const i=k%S,j=k/S|0;if(!i||!j||i===S-1||j===S-1)continue;for(let e=0;e<8;e++){const di=e<4?[1,-1,0,0][e]:e&1?1:-1,dj=e<4?[0,0,1,-1][e]:e&2?1:-1,m=k+di+dj*S,c=C[m];if(!c||e>3&&(!C[k+di]||!C[k+dj*S]))continue;const w=v+(e<4?c:c*1.414|0);if(w<cost[m]){cost[m]=w;par[m]=k;Q[w&127].push(m);left++}}}q.length=0}
   const seen=new Uint8Array(S*S),soft=k=>grass(K[k])||K[k]===DITCH,clear=(p,q)=>{const x0=p%S,z0=p/S|0,dx=q%S-x0,dz=(q/S|0)-z0,n=Math.ceil(Math.hypot(dx,dz)*2);for(let i=1;i<n;i++){const k=Math.round(z0+dz*i/n)*S+Math.round(x0+dx*i/n);if(!soft(k)||!C[k]||C[k]>=34&&K[k]!==DITCH)return false}return true};
   // two lines side by side to the same place: the later one bends over to the older one
   const join=(p,q,m)=>{const px=p%S,pz=p/S|0,dx=q%S-px,dz=(q/S|0)-pz,l=Math.hypot(dx,dz);if(l>8)for(const s of segs){const ax=s[0]%S,az=s[0]/S|0,ex=s[1]%S-ax,ez=(s[1]/S|0)-az,L=Math.hypot(ex,ez);if(L<8||(dx*ex+dz*ez)/l/L<.9)continue;const t=((px-ax)*ex+(pz-az)*ez)/L,o=Math.abs((px-ax)*ez-(pz-az)*ex)/L,u=t+o*1.6+1;if(o>16||u<2||u>L-3)continue;const n=Math.round(az+ez*u/L)*S+Math.round(ax+ex*u/L);if(!clear(p,n))continue;s[3]=(s[3]||0)+1;if(o>1.5)segs.push([p,n,m]);return}segs.push([p,q,m])};
   for(const d of from){let k=((d.z+Math.sin(d.a)*1.6)|0)*S+((d.x+Math.cos(d.a)*1.6)|0);if(!(cost[k]<1e9))continue;let run=[];const end=()=>{if(run.length>2)for(let i=0;i<run.length-1;){let j=run.length-1;while(j>i+1&&!clear(run[i],run[j]))j--;join(run[i],run[j],run[(i+j)>>1]);i=j}run=[]};let old=false;
    for(let n=0;k>=0&&n<900;n++){use[k]=Math.min(250,use[k]+1);if(!old){if(soft(k)){if(!run.length&&n&&prev>=0)run.push(prev);run.push(k);if(seen[k]){end();old=true}}else{if(run.length)run.push(k);end();if(seen[k])old=true}seen[k]=1}var prev=k;k=par[k]}if(!old)end()}};
  to([...T.stops.map(s=>[s[0],s[1]]),...T.zebras.flatMap(v=>[-1,1].map(g=>[v[0]-Math.sin(v[2])*(v[3]/2+2)*g,v[1]+Math.cos(v[2])*(v[3]/2+2)*g]))],flats);to(T.fronts.map(f=>[f.x+Math.cos(f.a)*1.6,f.z+Math.sin(f.a)*1.6]),flats);
  const wear=F.wear=new Uint8Array(S*S),lay=(ax,az,bx,bz,h,v)=>{const x0=Math.max(0,Math.min(ax,bx)-3|0),x1=Math.min(S-1,Math.max(ax,bx)+3|0),z0=Math.max(0,Math.min(az,bz)-3|0),z1=Math.min(S-1,Math.max(az,bz)+3|0),dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const x=i+.5-ax,z=j+.5-az,t=Math.max(0,Math.min(1,(x*dx+z*dz)/l)),q=Math.hypot(x-dx*t,z-dz*t),w=v*Math.max(0,Math.min(1,1-(q-h)/.95));const k=j*S+i;if(w>wear[k])wear[k]=w}};
  for(const[p,q,m,more=0]of segs){const n=Math.max(use[m],1)+more,ax=p%S+.5,az=(p/S|0)+.5,bx=q%S+.5,bz=(q/S|0)+.5,L=Math.hypot(bx-ax,bz-az),h=.1+.12*Math.min(5,n),v=150+21*Math.min(5,n);if(L<1.5)continue;
   // nobody walks along a ruler
   const o=L>7?(hash(ax,az,61)-.5)*Math.min(2,L*.09):0,P=[[ax,az]];for(let i=1;i<5;i++){const t=i/5,k=Math.sin(t*3.1416)*o;P.push([ax+(bx-ax)*t-(bz-az)/L*k,az+(bz-az)*t+(bx-ax)/L*k])}P.push([bx,bz]);for(let i=0;i+1<P.length;i++)lay(...P[i],...P[i+1],h,v);
   for(let i=0;i<=L;i+=.4){const x=ax+(bx-ax)*i/L,z=az+(bz-az)*i/L;if(code(x,z)===DITCH){slab(x,z,1.5);i+=3}}}
  // round the stops, kiosks and doors the ground is worn as well
  const spot=(x,z,r,v)=>{for(let j=Math.max(0,z-r|0);j<=Math.min(S-1,z+r);j++)for(let i=Math.max(0,x-r|0);i<=Math.min(S-1,x+r);i++){const w=v*Math.max(0,1-Math.hypot(i+.5-x,j+.5-z)/r)**.7,k=j*S+i;if(w>wear[k])wear[k]=w}};
  for(const s of T.stops)for(const e of[-3,0,3])spot(s[0]+Math.cos(s[2])*e,s[1]+Math.sin(s[2])*e,4,190);for(const k of T.furniture?.kiosks||[])spot(k.x,k.z,4,190);for(const d of flats)spot(d.x+Math.cos(d.a)*1.4,d.z+Math.sin(d.a)*1.4,2.6,170)}
 for(const c of covers){
  const L=under(T.cuts,c.ring);if(L&&c.grate&&lowered(L,c.x,c.z,c.y)<c.y)c.grate=false;
  if(c.from===undefined)fill(a,N,RES,[c.ring],2);
 }if(T.court)covers.push(...T.court.covers.filter(c=>!c.ramp));/* drives and walks of the yards, already in the raster */paveCuts(T,a);return F}
/** the bars of the gratings; the frame is the cover itself */
export function grates(T,hg,X,Z,met){for(const c of T.foot?.covers||[]){if(!c.grate)continue;const n=Math.round(c.r*2/.085),y=(x,z)=>hg.y(x+X,z+Z);for(let i=1;i<n;i++){const u=-c.r+i*2*c.r/n,m=(c.lo+c.hi)/2,x=c.x+c.ux*u-c.uz*m,z=c.z+c.uz*u+c.ux*m;boxAt(met,x,y(x,z)+c.y-.02,z,-c.uz,c.ux,c.hi-c.lo-.1,.02,.014,[.062,.045,.034])}for(const m of[c.lo+.05,c.hi-.05])boxAt(met,c.x-c.uz*m,y(c.x,c.z)+c.y-.02,c.z+c.ux*m,c.ux,c.uz,c.r*2,.07,.045,[.062,.045,.034])}}
