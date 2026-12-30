// Plain zone records (world metres):
// five(material, options), stalin(options), nine(options), modern(options): looks for houses.
// door(point, trade): fronts entry, including glazing, steps, rails and a sign.
// bench, bin, lamp, kiosk, barrier(point, heading): existing models for things.
// streetLamp(point, radians), board(point, heading, picture, size), fence(points, kind, height): lamps, boards, fences.
// In draw(kit), on an opera-kit wall (metres from the left as seen from outside):
// shopSigns(kit, wall, strips): signboards and awnings; sign: one board with optional atlas text;
// showcase: divided glass; awning: one cloth or supported canopy.
// streetObjects(kit, at, tangent): local axes for gatePost, raisedBoom and gateway (drive-through portal).
// roadFrame(kit, left, right, options): two posts and a lattice truss, optionally with a no-entry sign.
import {B,L,P,F,M} from './kit.js';
import {C,tools,WHITE as ivory} from './republic-parts.js';
import {STEEL,WHITE,DARK,shops} from './opera-kit.js';
import {NAMES} from '../../buildings.js';
import {boxAt} from '../soup.js';import {rod} from '../plots-draw.js';import {hash} from '../series.js';
export {walls} from './opera-kit.js';
export {frame,rect,vol,pen} from './tall-kit.js';

// Keep the renderer's normal style seeds and floor rules. Entrance points are on the wall, not the pavement.
const look=(base,{plinth,...options})=>plinth?{...base,...options,plinth:C(plinth)}:{...base,...options};
export function five(material='panel',options={}){
 const make={brick:B,panel:L,plaster:P}[material];
 return look(make(5,material==='plaster'?'#dcdadc':undefined),options);
}
export function stalin(options={}){
 const lv=options.lv??4;
 return look({lv,kind:3,k:1,sd:.8,wall:'#e9c67e',h:1+3.3*lv,shape:1,roof:'#7d5848'},options);
}
export const nine=(options={})=>look(F(.7),options);
export const modern=(options={})=>look(M(12,'#dfe0dd',.5,{shops:1}),options);
export const door=(p,trade)=>[...p,trade];
const model=name=>(p,heading=0,variant=name)=>[...p,heading,variant];
export const bench=model('bench'),bin=model('bin'),lamp=model('lamp'),kiosk=model('kiosk'),barrier=model('x_barrier');
export const streetLamp=(p,angle,kind=1)=>[...p,angle,kind];
export const board=(p,heading,picture=0,size=1)=>[...p,heading,picture,size];
export const fence=(P,kind=0,h=1.5)=>({P,kind,h});

export const shopSigns=shops;
export const awning=(kit,W,u,w,h,depth,c)=>shops(kit,()=>W,[[0,u-w/2,u+w/2,h,depth,c]]);
export function showcase({S},W,u,w,{bottom=.45,top=2.95,depth=.16,color=[.05,.075,.105]}={}){
 W.B(S.gl,u,(bottom+top)/2,depth/2,w,top-bottom,depth,color);
}
// Same order and 4 x 16 layout as the painted shop atlas. No canvas or material per shop.
const words=[...new Set(Object.values(NAMES).flat())];
export function sign({S},W,u,w,h,{text,color=DARK,height=.9,offset=.16,depth=.24}={}){
 W.B(S.met,u,h,offset,w,height,depth,color);
 if(!text)return;
 const i=words.indexOf(text);if(i<0)throw new RangeError(`Unknown sign: ${text}`);
 const a=(i>>4)/4,b=1-(i%16+1)/16,p=(x,y)=>(W.at??W.pt)(u+x*w/2,h+y*height/2,offset+depth/2+.01);
 S.sign.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),W.n??[W.nx,0,W.nz],[a,b,a+.25,b,a+.25,b+.0625,a,b+.0625],null);
}

// u along the street, v left in map coordinates (-tz,tx), h above ground at the centre.
export function streetObjects(kit,at,U=[1,0]){
 const {S,X,Z,here,y,box,rod}=kit,{quad,post}=tools(kit),N=[-U[1],U[0]];
 return (t,c,yaw=0)=>{
  const [x,z]=at(t,c);if(!here(x,z))return null;
  const a=yaw*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),d=[U[0]*ca+N[0]*sa,U[1]*ca+N[1]*sa],n=[N[0]*ca-U[0]*sa,N[1]*ca-U[1]*sa],Y=y(x,z);
  const p=(u,v,h)=>[x-X+d[0]*u+n[0]*v,Y+h,z-Z+d[1]*u+n[1]*v],dir=(u,v,h=0)=>[d[0]*u+n[0]*v,h,d[1]*u+n[1]*v];
  return {S,p,dir,B:(m,u,v,h,l,hh,w,col,bottom=h>.6)=>box(m,...p(u,v,h),d[0],d[1],l,hh,w,col,bottom),
   Q:(m,P,k,col)=>quad(m,...P.map(q=>p(...q)),dir(...k),col),rod:(m,a,b,r,col)=>rod(m,p(...a),p(...b),r,col),
   post:(u,v,r)=>{const q=p(u,v,0);post(q[0],q[2],r)}};
 };
}
export function gatePost(q,color,width=.6,height=2.1){
 if(!q)return;
 q.B(q.S.trim,0,0,height/2,width,height,width,color);
 q.B(q.S.trim,0,0,height+.06,width+.12,.12,width+.12,color);q.post(0,0,width/2+.1);
}
// The lifted, striped arm at the tower gate, distinct from the ordinary x_barrier prop.
export function raisedBoom(q,base=C('#f0a81a'),stripe=C('#b3261e'),side=-1){
 if(!q)return;
 q.B(q.S.met,0,0,.55,.3,1.1,.3,base);
 for(let k=0;k<5;k++)q.rod(q.S.met,[side*(.1+k*.24),0,1+k*.85],[side*(.34+k*.24),0,1.85+k*.85],.045,k%2?stripe:ivory);
 q.post(0,0,.25);
}
export function gateway(q,color,span=3.8,plate=[.55,.03,.015]){
 if(!q)return;
 for(const u of[-span/2,span/2]){
  q.B(q.S.trim,u,0,1.65,.75,3.3,.75,color,false);
  for(const h of[.2,3.1])q.B(q.S.trim,u,0,h,.92,.3,.92,color);q.post(u,0,.5);
 }
 q.B(q.S.trim,0,0,3.55,span+1.2,.55,1,color);
 if(plate)q.B(q.S.met,0,.52,3.55,span-.6,.32,.05,plate);
}
export function roadFrame(kit,a,b,{legs=[.03,.17,.42],foot=[.62,.4,.04],bays=14,noEntry=false}={}){
 const {S,X,Z,here,y,box,rod}=kit,{post}=tools(kit),l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l;
 for(const p of[a,b])if(here(...p)){
  const Y=y(...p),x=p[0]-X,z=p[1]-Z;
  box(S.met,x,Y+1.15,z,tx,tz,.62,2.7,.62,foot);box(S.met,x,Y+4.8,z,tx,tz,.6,4.7,.6,legs);post(x,z,.45);
 }
 if(!here(...a))return;
 const Y=Math.max(y(...a),y(...b))+7.1,q=(u,h,o)=>[a[0]-X+tx*u-tz*o,Y+h,a[1]-Z+tz*u+tx*o];
 for(const h of[0,.9])for(const o of[-.35,.35])rod(S.met,q(0,h,o),q(l,h,o),.05,STEEL);
 for(let i=0;i<bays;i++)for(const o of[-.35,.35])rod(S.met,q(i*l/bays,i%2?.9:0,o),q((i+1)*l/bays,i%2?0:.9,o),.03,STEEL);
 if(noEntry)for(const o of[-.45,.45]){
  box(S.met,...q(l*.42,.45,o),tx,tz,1,1,.06,[.5,.02,.02],true);
  box(S.met,...q(l*.42,.45,o*1.12),tx,tz,.7,.2,.05,WHITE,true);
 }
}

// Open painted shutters on old plaster houses. Match the first-floor bays of facade style 1.
export function shutters(color){
 const blue=C(color),edge=blue.map(v=>v*.64);
 return (e,B,T)=>{
  if(e.blind||e.bw<2.6)return;
  B(T,e.L/2,4.12,.34,e.L,.16,.12,edge);
  for(let i=0;i<e.n;i++){
   if(e.used.has(i))continue;
   const x=.45+(i+.5)*e.bw;
   for(const side of [-1,1]){
    const u=x+side*.96;
    B(T,u,2.29,.055,.56,1.98,.11,blue);
    for(const y of [1.46,3.12])B(T,u,y,.125,.55,.09,.04,edge);
   }
   B(T,x,1.29,.09,1.54,.12,.19,edge);
   B(T,x,3.34,.08,1.6,.15,.17,blue);
   B(T,x,3.46,.06,1.12,.1,.13,edge);
  }
 };
}

// ---- what the streets of the old centre share. Its houses belong to no tile, so a wall there is given by its two ends, left to right as seen from the street.
/** the same wall as walls() gives (at, B, L, normal), standing on the ground plane of the hand-made centre. null in another tile */
export function centreWall(kit,[ax,az],[bx,bz]){
 const {S,X,Z,here,y,hash}=kit;if(!here((ax+bx)/2,(az+bz)/2))return null;
 const L=Math.hypot(bx-ax,bz-az),tx=(bx-ax)/L,tz=(bz-az)/L,nx=-tz,nz=tx,pane=[.3,.25,.7,.25,.7,.75,.3,.75];
 const at=(u,h,o)=>{const x=ax+tx*u+nx*o,z=az+tz*u+nz*o;return[x-X,y(x,z)-.13+h,z-Z]};
 const glass=(u,h,o,l,hh,d,c)=>{const n=Math.max(1,Math.round(l/2.6));for(let i=0;i<n;i++){const p=u-l/2+l*i/n,q=p+l/n,k=.7+.6*hash(ax+tx*p,az+tz*p,90);
  S.gl.quad(at(p,h-hh/2,o+d/2),at(q,h-hh/2,o+d/2),at(q,h+hh/2,o+d/2),at(p,h+hh/2,o+d/2),[nx,0,nz],pane,c.map(v=>v*k))}};
 // the whole centre leans with the hill, floors and all: a long board has to lean with its wall, so the boxes are made of points of the wall
 const N=[[tx,0,tz],[0,1,0],[nx,0,nz]];
 const lean=(m,u,h,o,l,hh,d,c)=>{const p=(i,j,k)=>at(u+i*l/2,h+j*hh/2,o+k*d/2);
  for(const g of[-1,1]){m.quad(p(-g,-1,g),p(g,-1,g),p(g,1,g),p(-g,1,g),N[2].map(v=>v*g),[0,0,l,0,l,hh,0,hh],c);m.quad(p(g,-1,g),p(g,-1,-g),p(g,1,-g),p(g,1,g),N[0].map(v=>v*g),[0,0,d,0,d,hh,0,hh],c);m.quad(p(-1,g,g),p(1,g,g),p(1,g,-g),p(-1,g,-g),[0,g,0],[0,0,l,0,l,d,0,d],c)}};
 return{L,nx,nz,at,B:(m,u,h,o,l,hh,d,c)=>m===S.gl?glass(u,h,o,l,hh,d,c):lean(m,u,h,o,l,hh,d,c)};
}
/** the kit of draw() for the part of the centre where no tile is: chunk of src/buildings.js, a place in it, here(x,z). Only trim, met and gl; what it draws is solid only if centreFix says so (streetPosts, walls) */
export function centreKit(chunk,x,z,here){
 const c=chunk(x,z),wrap=g=>({quad:(a,b,d,e,n,uv,col)=>g.quad(a,b,d,e,n,uv||[0,0,0,0,0,0,0,0],col),tri:(...v)=>g.tri(...v)});
 return{S:{trim:wrap(c.trim),met:wrap(c.met),gl:wrap(c.gl)},X:0,Z:0,T:{},here,y:()=>.13,box:boxAt,rod,hash};
}
/** the light over the lanes as the city puts it up since 2020: a dark square post with a striped foot, an arm with the name plate, one head at the end and one on the post.
 *  q=place(along, across, turn): the arm goes to −v, the traffic comes from −u */
export function signalArm(q,arm=6.5,h=5.7){
 if(!q)return;const {S}=q,G=C('#33373a'),Y=C('#e0a81c'),K=[.02,.022,.024];
 q.B(S.met,0,0,.12,.5,.24,.5,G);q.B(S.met,0,0,(h+.5)/2,.26,h+.5,.3,G);
 for(let k=0;k<4;k++)q.B(S.met,0,0,.75+k*.22,.28,.1,.32,Y,false);
 q.B(S.met,0,-arm/2,h+.2,.2,.34,arm,G,true);
 for(const g of[-1,1]){q.B(S.met,g*.12,-arm*.38,h+.2,.03,.3,1.9,DARK,true);q.B(S.met,g*.14,-arm*.38,h+.2,.02,.05,1.5,WHITE,true)}
 for(const [v,y] of[[-arm-.2,h+.1],[-.3,2.75]]){q.B(S.met,-.05,v,y,.24,.98,.36,K,true);
  for(let k=0;k<3;k++)q.B(S.met,-.19,v,y+.3-k*.3,.05,.2,.2,k===2?[.02,.5,.2]:k?[.09,.06,.01]:[.1,.015,.01],true)}
 q.post(0,0,.24);
}
/** a round lamp or ball on a gate post; h = its middle over the ground */
export function globe(q,h,r=.24,color=[.72,.72,.68]){
 if(!q)return;const n=8,p=(k,j)=>{const a=k*Math.PI*2/n,b=-Math.PI/2+j*Math.PI/4;return[Math.cos(a)*Math.cos(b)*r,Math.sin(a)*Math.cos(b)*r,h+Math.sin(b)*r]};
 for(let j=0;j<4;j++)for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,b=-Math.PI/2+(j+.5)*Math.PI/4;q.Q(q.S.trim,[p(k,j),p(k+1,j),p(k+1,j+1),p(k,j+1)],[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)],color)}
}
/** a round column on a square foot with a square head, for porticoes: q=place(along, across), from the ground to h */
export function column(q,h,r=.4,color=ivory){
 if(!q)return;const n=10,p=(k,g,y)=>{const a=k*Math.PI*2/n;return[Math.cos(a)*g,Math.sin(a)*g,y]};
 q.B(q.S.trim,0,0,.3,r*2.7,.6,r*2.7,color);q.B(q.S.trim,0,0,h-.2,r*2.6,.4,r*2.6,color,true);
 for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n;q.Q(q.S.trim,[p(k,r,.6),p(k+1,r,.6),p(k+1,r*.86,h-.4),p(k,r*.86,h-.4)],[Math.cos(a),Math.sin(a),0],color)}
 q.post(0,0,r);
}
