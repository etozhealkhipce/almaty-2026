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
import {C,r2,tools,WHITE as ivory} from './republic-parts.js';
import {STEEL,WHITE,DARK,shops} from './opera-kit.js';
import {NAMES} from '../../buildings.js';
import {letters} from '../../landmarks/parts.js';
import {frame,rect,vol,plain} from './tall-kit.js';import {bit,BIT} from '../../bits.js';
import {boxAt} from '../soup.js';import {rod} from '../plots-draw.js';import {hash,bays} from '../series.js';
import {walls} from './opera-kit.js';export {walls};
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

/** the lamps of a drawn traffic light, metres of the tile, y = the middle one, nx,nz = where it looks: live lenses of the game with the clock of the traffic (src/city/index.js) stand there */
export const lens=({T},[x,y,z],nx,nz)=>{(T.heads??=[]).push([x,z,Math.atan2(nx,nz),y])};
/** those of the hand-made centre, metres of the city over its ground plane */
export const centreHeads=[];
// u along the street, v left in map coordinates (-tz,tx), h above ground at the centre.
export function streetObjects(kit,at,U=[1,0]){
 const {S,X,Z,here,y,box,rod}=kit,{quad,post}=tools(kit),N=[-U[1],U[0]];
 return (t,c,yaw=0)=>{
  const [x,z]=at(t,c);if(!here(x,z))return null;
  const a=yaw*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),d=[U[0]*ca+N[0]*sa,U[1]*ca+N[1]*sa],n=[N[0]*ca-U[0]*sa,N[1]*ca-U[1]*sa],Y=y(x,z);
  const p=(u,v,h)=>[x-X+d[0]*u+n[0]*v,Y+h,z-Z+d[1]*u+n[1]*v],dir=(u,v,h=0)=>[d[0]*u+n[0]*v,h,d[1]*u+n[1]*v];
  return {S,p,dir,B:(m,u,v,h,l,hh,w,col,bottom=h>.6)=>box(m,...p(u,v,h),d[0],d[1],l,hh,w,col,bottom),
   Q:(m,P,k,col)=>quad(m,...P.map(q=>p(...q)),dir(...k),col),rod:(m,a,b,r,col)=>rod(m,p(...a),p(...b),r,col),
   post:(u,v,r)=>{const q=p(u,v,0);post(q[0],q[2],r)},lens:(u,v,h,g=-1)=>{const o=dir(g,0);lens(kit,p(u,v,h),o[0],o[2])}};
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
// ---- parts met first on Tole bi between Isaev and Aitiev. q = a place of streetObjects: u along the street, v to its left on the map, h up
/** a square road sign seen from u*g: 'cross' yellow frame, white triangle on blue; 'parking' white P on blue; 'bus' an arrow up over a bar (bus lane); 'stop' a bus on white, the tall blue board of a bus stop */
export function roadSign(q,{h=2.6,w=.7,g=-1,v=0,kind='cross',post=true}={}){
 if(!q)return;const S=q.S,blue=C('#1553a8'),white=[.72,.72,.7],e=g*.04,r=w/2,cross=kind==='cross',stop=kind==='stop';
 if(post){q.rod(S.met,[0,0,-.2],[0,0,h+r],.035,STEEL);q.post(0,0,.09)}
 q.B(S.met,e*.4,v,h,.05,stop?w*1.4:w,w,cross?C('#eab012'):blue,true);const k=r*(cross?.78:.9),f=(P,c,o)=>q.Q(S.met,P.map(([a,b])=>[e*(.4+o)+g*.026,v-a*g,h+b]),[g,0],c);
 if(cross){f([[-k,-k],[k,-k],[k,k],[-k,k]],blue,.2);f([[-k*.8,-k*.7],[k*.8,-k*.7],[0,k*.8],[0,k*.8]],white,.4);f([[-k*.16,-k*.5],[k*.2,-k*.5],[k*.1,k*.3],[-k*.06,k*.3]],DARK,.6)}
 else if(kind==='parking'){f([[-r*.4,-r*.65],[-r*.14,-r*.65],[-r*.14,r*.65],[-r*.4,r*.65]],white,.2);for(const[a,b]of[[r*.42,r*.65],[-r*.12,r*.12]])f([[-r*.2,b],[r*.3,b],[r*.3,a],[-r*.2,a]],white,.2);f([[r*.16,r*.05],[r*.4,r*.05],[r*.4,r*.58],[r*.16,r*.58]],white,.3)}
 else if(stop){const b=(x0,x1,y0,y1,c,o)=>f([[x0*r,y0*r],[x1*r,y0*r],[x1*r,y1*r],[x0*r,y1*r]],c,o);b(-.74,.74,-.42,.84,white,.2);b(-.6,.6,-.06,.52,DARK,.4);for(let i=0;i<4;i++)b(-.52+i*.27,-.31+i*.27,.18,.44,white,.6);for(const x of[-.34,.34])b(x-.11,x+.11,-.2,-.04,DARK,.4)}
 else{f([[-r*.12,-r*.1],[r*.12,-r*.1],[r*.12,r*.45],[-r*.12,r*.45]],white,.2);f([[-r*.4,r*.35],[r*.4,r*.35],[0,r*.8],[0,r*.8]],white,.3);f([[-r*.5,-r*.6],[r*.5,-r*.6],[r*.5,-r*.25],[-r*.5,-r*.25]],white,.2)}
}
/** a post with an arm over the lanes that carries a crossing sign; side = 1 when the road lies on the side of +v */
export function crossingArm(q,{side=-1,g=-1,reach=3.6}={}){
 if(!q)return;const S=q.S,K=[[0,4.6],[.7,5.4],[2,5.9],[reach,6.1]];q.rod(S.met,[0,0,-.2],[0,0,4.6],.075,STEEL);q.post(0,0,.14);
 for(let i=0;i<3;i++)q.rod(S.met,[0,K[i][0]*side,K[i][1]],[0,K[i+1][0]*side,K[i+1][1]],.05,STEEL);
 roadSign(q,{h:5.6,w:.95,g,v:reach*side,post:false});roadSign(q,{h:2.75,w:.75,g,post:false});
}
/** a wall of slices with round-headed openings, u0…u1 along u at depth v, w thick; top(u) = its height; openings [middle, foot, spring line, radius], rim closes the soffits */
export function arcadeWall(q,u0,u1,v,w,top,openings,color){
 if(!q)return;const m=q.S.trim,X=new Set([u0,u1]);for(const[a,,,r]of openings)for(let k=0;k<=6;k++)X.add(+(a-r*Math.cos(k*Math.PI/6)).toFixed(3));
 const U=[...X].filter(x=>x>=u0&&x<=u1).sort((a,b)=>a-b),soffit=color.map(c=>c*.6);
 for(let i=0;i+1<U.length;i++){const a=U[i],b=U[i+1],mid=(a+b)/2;if(b-a<.004)continue;const cut=openings.filter(o=>Math.abs(mid-o[0])<o[3]).sort((p,s)=>p[1]-s[1]);let lo=()=>-.3;const face=(f0,f1)=>{for(const s of[-1,1])q.Q(m,[[a,v+s*w/2,f0(a)],[b,v+s*w/2,f0(b)],[b,v+s*w/2,f1(b)],[a,v+s*w/2,f1(a)]],[0,s],color)};
  for(const[c,foot,spring,r]of cut){const arc=u=>spring+Math.sqrt(Math.max(0,r*r-(u-c)**2));if(foot>0){face(lo,()=>foot);q.Q(m,[[a,v-w/2,foot],[b,v-w/2,foot],[b,v+w/2,foot],[a,v+w/2,foot]],[0,0,1],color)}q.Q(m,[[a,v-w/2,arc(a)],[b,v-w/2,arc(b)],[b,v+w/2,arc(b)],[a,v+w/2,arc(a)]],[0,0,-1],soffit);lo=arc}
  face(lo,top);q.Q(m,[[a,v-w/2,top(a)],[b,v-w/2,top(b)],[b,v+w/2,top(b)],[a,v+w/2,top(a)]],[0,0,1],color)}
 for(const[a,foot,spring,r]of openings)for(const s of[-1,1])q.Q(m,[[a+s*r,v-w/2,Math.max(0,foot)],[a+s*r,v+w/2,Math.max(0,foot)],[a+s*r,v+w/2,spring],[a+s*r,v-w/2,spring]],[-s,0],soffit);
 for(const[u,s]of[[u0,-1],[u1,1]])q.Q(m,[[u,v-w/2,-.3],[u,v+w/2,-.3],[u,v+w/2,top(u)],[u,v-w/2,top(u)]],[s,0],color);
}
/** a bay of wooden pales on a low wall of stone, l long; no pale has the tone or the height of its neighbour */
export function pickets(q,l,{stone=C('#8d8981'),wood=C('#a98f68'),foot=.45,h=1.25,seed=0}={}){
 if(!q)return;const S=q.S,n=Math.round(l/.17),R=k=>{const s=Math.sin((k+seed*37)*12.9898)*43758.5453;return s-Math.floor(s)};
 q.B(S.trim,0,0,foot/2-.15,l,foot+.3,.3,stone,false);q.B(S.trim,0,0,foot+.03,l,.07,.36,stone.map(c=>c*1.15));for(const b of[foot+.22,h-.2])q.B(S.trim,0,0,b,l,.07,.04,wood.map(c=>c*.7));
 for(let i=0;i<n;i++){const t=h-foot-.1+R(i)*.05;q.B(S.trim,-l/2+(i+.5)*l/n,-.04,foot+.1+t/2,.115,t,.025,wood.map(c=>c*(.78+.4*R(i+91))),false)}
}
/** a trough of dark stone with earth, solid */
export function planter(q,l=1.8,w=.6,h=.6,color=C('#5a5654')){
 if(!q)return;const S=q.S;for(const s of[-1,1]){q.B(S.trim,0,s*(w/2-.05),h/2-.1,l,h+.2,.1,color,false);q.B(S.trim,s*(l/2-.05),0,h/2-.1,.1,h+.2,w-.2,color,false)}
 q.Q(S.trim,[[-l/2,-w/2+.05,h-.08],[l/2,-w/2+.05,h-.08],[l/2,w/2-.05,h-.08],[-l/2,w/2-.05,h-.08]],[0,0,1],C('#4b3b2c'));for(let u=-l/2+w/2;u<=l/2-w/2+.01;u+=w)q.post(u,0,w/2);
}
/** a fence of black bars l long between posts that carry pale globes */
export function globeFence(q,l,n=Math.max(1,Math.round(l/1.3))){
 if(!q)return;const S=q.S,black=[.02,.021,.023];for(let i=0;i<=n;i++){const u=-l/2+l*i/n;q.B(S.met,u,0,.8,.09,1.8,.09,black,false);for(const[r,h]of[[.1,1.75],[.15,1.83],[.1,1.91]])q.B(S.trim,u,0,h,r*1.7,.08,r*1.7,[.68,.67,.62],true)}
 for(const h of[.3,1.35])q.rod(S.met,[-l/2,0,h],[l/2,0,h],.022,black);for(let u=-l/2+.13;u<l/2;u+=.14)q.rod(S.met,[u,0,.12],[u,0,1.5],.011,black);
}
/** a lattice mast of a power line: four legs that lean in, crossed braces, three arms by turns left and right, strings of insulators. Returns the ends of the arms for the wires */
export function pylon(q,{h=23,base=2.7}={}){
 if(!q)return[];const m=q.S.met,c=[.075,.07,.062],half=t=>t<.5?base/2-(base/2-.5)*t/.5:.5-.32*(t-.5)/.5,L=[0,.13,.26,.38,.5,.6,.7,.79,.88,1];
 for(let i=0;i+1<L.length;i++){const a=half(L[i]),b=half(L[i+1]),y=L[i]*h-(i?0:.3),z=L[i+1]*h;for(const s of[-1,1])for(const t of[-1,1])q.rod(m,[s*a,t*a,y],[s*b,t*b,z],.065,c);
  for(const s of[-1,1]){q.rod(m,[-a,s*a,y],[b,s*b,z],.032,c);q.rod(m,[a,s*a,y],[-b,s*b,z],.032,c);q.rod(m,[s*a,-a,y],[s*b,b,z],.032,c);q.rod(m,[s*a,a,y],[s*b,-b,z],.032,c)}}
 for(const s of[-1,1])for(const t of[-1,1]){q.B(q.S.trim,s*base/2,t*base/2,.1,.5,.5,.5,[.36,.35,.33],true);q.post(s*base/2,t*base/2,.28)}
 return[[1,.62,3.1],[-1,.7,3.1],[1,.8,2.6]].map(([s,t,r])=>{const y=t*h,a=half(t);for(const e of[-1,1]){q.rod(m,[s*a,e*a,y],[s*r,0,y+.1],.04,c);q.rod(m,[s*a,e*a,y+1.1],[s*r,0,y+.15],.03,c)}q.rod(q.S.trim,[s*r,0,y],[s*r,0,y-1.1],.07,[.2,.12,.08]);return q.p(s*r,0,y-1.1)});
}
const TRADES=['books','clothes','cafe','food','pharmacy','bank','salon','showcase','clinic','bakery','flowers','office'];
/** a shop window with goods behind the glass, in panes with frames; trade: a name of TRADES, the cells of the display sheet of src/buildings.js. The wall behind is covered */
export function displayWindow({S},W,u,w,{trade='food',bottom=.5,top=2.95,frame=[.5,.5,.48],offset=.14}={}){
 const n=Math.max(1,Math.round(w/1.5)),d=w/n,h=top-bottom,m=Math.max(0,TRADES.indexOf(trade)),a=m%4/4,b=1-((m>>2)+1)/3,at=(x,y)=>(W.at??W.pt)(x,y,offset),N=W.n??[W.nx,0,W.nz];
 W.B(S.trim,u,(bottom+top)/2,offset/2-.01,w+.1,h+.1,offset,frame.map(v=>v*.35));
 for(let k=0;k<n;k++){const p=u-w/2+k*d,x0=a+.006+(k%2)*.119,x1=x0+.119;S.pane.quad(at(p,bottom),at(p+d,bottom),at(p+d,top),at(p,top),N,[x0,b+.006,x1,b+.006,x1,b+.31,x0,b+.31],[1,1,1])}
 for(let k=0;k<=n;k++)W.B(S.trim,u-w/2+k*d,(bottom+top)/2,offset+.02,.07,h+.08,.06,frame);for(const y of[bottom,top])W.B(S.trim,u,y,offset+.02,w+.08,.08,.08,frame);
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
    const worn=blue.map(v=>v*(.94+.08*((i+side+1)%3))+.013);
    B(T,u,2.29,.055,.56,1.98,.11,worn);
    // Two recessed fields with a sun-bleached bevel, front faces only.
    const panel=(y,w,h,d,c)=>{
     const p=(a,b)=>[e.A[0]+e.t[0]*(u+a*w)+e.N[0]*d,y+b*h,e.A[1]+e.t[1]*(u+a*w)+e.N[1]*d];
     T.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),[e.N[0],0,e.N[1]],[0,0,1,0,1,1,0,1],c);
    };
    for(const y of [1.88,2.7]){panel(y,.211,.35,.119,edge);panel(y-.013,.178,.31,.127,blue)}
    for(const y of [1.46,3.12])B(T,u,y,.125,.55,.09,.04,edge);
   }
   B(T,x,1.29,.09,1.54,.12,.19,edge);
   B(T,x,3.34,.08,1.6,.15,.17,blue);
   B(T,x,3.46,.06,1.12,.1,.13,edge);
  }
 };
}
// ---- parts met first on Tole bi at Sain
/** the railing of a bridge or a ramp: painted posts on the kerb and two pipes. a0…a1 along the street, line(a) = metres across, level(a) = height of the kerb over the sea of the game */
export function deckRail(kit,at,{a0,a1,line,level,post=C('#d99a16'),pipe=C('#8d7c69'),step=2.5}){
 const {S,X,Z,here,box,rod}=kit,p=(a,h)=>{const q=at(a,line(a));return[q[0]-X,level(a)+h,q[1]-Z]},n=Math.round((a1-a0)/step),d=(a1-a0)/n;
 for(let i=0;i<=n;i++){const a=a0+i*d;if(!here(...at(a,line(a))))continue;const q=p(a,.33),r=p(a+.1,.33),l=Math.hypot(r[0]-q[0],r[2]-q[2]);box(S.met,...q,(r[0]-q[0])/l,(r[2]-q[2])/l,.16,.74,.24,post);
  if(i%4===0&&i<n)for(const h of[.26,.58])rod(S.met,p(a,h),p(Math.min(a1,a+4*d),h),.055,pipe)}
}
/** one track of the old tram: two rails and, where bed(a) gives a colour, sleepers in dry earth. level(a) = height over the sea or null on the ground; gap = where the rails lie in asphalt */
export function raisedTrack(kit,at,{a0,a1,step=8,line,level=()=>null,gap=[0,0],rail=C('#6a4a38'),bed=()=>null}){
 const {S,X,Z,here,y,hash}=kit,{quad}=tools(kit),up=[0,1,0];
 for(let a=a0;a<a1;a+=step){const m=Math.min(a1,a+step);if(!here(...at(a,line(a))))continue;const flush=a+step/2>gap[0]&&a+step/2<gap[1],Y=(u,o)=>level(u)??y(...at(u,line(u)+o))-(flush?.13:0),p=(u,o,h)=>{const q=at(u,line(u)+o);return[q[0]-X,Y(u,o)+h,q[1]-Z]},c=flush?null:bed(a);
  if(c){quad(S.trim,p(a,-1.25,.03),p(m,-1.25,.03),p(m,1.25,.03),p(a,1.25,.03),up,c.map(v=>v*(.85+.3*hash(a,line(a)*9,93))));for(let u=a+.5;u<m;u+=1.6){const k=c.map(v=>v*(.55+.4*hash(u*3,a,94)));quad(S.trim,p(u,-1.1,.05),p(u+.24,-1.1,.05),p(u+.24,1.1,.05),p(u,1.1,.05),up,k)}}
  for(const o of[-.76,.76]){const h=flush?.025:.12;quad(S.met,p(a,o-.04,h),p(m,o-.04,h),p(m,o+.04,h),p(a,o+.04,h),up,rail);if(!flush)for(const g of[-1,1]){const q=at(a,line(a)+g),r=at(a,line(a));quad(S.met,p(a,o+g*.04,0),p(m,o+g*.04,0),p(m,o+g*.04,h),p(a,o+g*.04,h),[q[0]-r[0],0,q[1]-r[1]],rail.map(v=>v*.6))}}}
}
/** a flat roof on posts: l along u, w along v, h = height of its lower side, posts [u, v] stand on the ground and are solid. Returns q */
export function canopy(q,{l=12,w=7,h=4.8,edge=C('#b3211c'),deep=.9,posts=[]}={}){
 if(!q)return null;const S=q.S,pale=[.6,.6,.57];q.B(S.met,0,0,h+deep/2,l,deep,w,edge,true);q.B(S.met,0,0,h+.02,l-.4,.1,w-.4,pale,true);q.B(S.met,0,0,h+deep+.03,l-.3,.06,w-.3,pale.map(v=>v*.6));
 for(const[u,v]of posts){q.B(S.trim,u,v,h/2-.1,.5,h+.2,.5,pale,false);q.B(S.trim,u,v,.2,.62,.5,.62,C('#c9a02a'),false);q.post(u,v,.42)}return q;
}
/** a tall lamp on a bridge, where the lamps of the game cannot stand: a tapered post and curved arms to the sides given (1 = +b). level = height of its foot over the sea */
export function streetMast(kit,at,a,b,level,{h=10,arms=[1,-1],color=C('#c4c4bf')}={}){
 const {S,X,Z,rod}=kit,p=(o,y)=>{const q=at(a,b+o);return[q[0]-X,level+y,q[1]-Z]};rod(S.met,p(0,-.1),p(0,h*.45),.11,color);rod(S.met,p(0,h*.45),p(0,h-.9),.08,color);
 for(const g of arms){rod(S.met,p(0,h-.9),p(g*.9,h-.15),.05,color);rod(S.met,p(g*.9,h-.15),p(g*2.1,h+.05),.05,color);rod(S.trim,p(g*2,h+.05),p(g*2.75,h+.1),.13,[.5,.5,.47])}
}

// ---- parts met first on Tole bi between Otarskaya and Sain: the wide street with the tracks of the old tram on its median
/** paint and wear on the road by the at(along, across) of a street. line: one stripe; letter: the A of the bus lane, read by those who ride along g; patch: a mended place with tar round it; crack: tar along points */
export function roadPaint(at){
 const line=(a,b,w=.15,kind=0,v)=>{const p=at(...a),q=at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[+((p[0]+q[0])/2).toFixed(2),+((p[1]+q[1])/2).toFixed(2),(q[0]-p[0])/l,(q[1]-p[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
 return{line,letter:(a,c,g)=>[line([a,c],[a+3.4*g,c-.6],.22),line([a,c],[a+3.4*g,c+.6],.22),line([a+2.3*g,c-.4],[a+2.3*g,c+.4],.3)],
  patch:(a,c,l,w,v)=>[line([a-l/2,c],[a+l/2,c],w,4,v)],
  crack:P=>P.slice(1).map((p,i)=>line(P[i],p,.045,2,.7))};
}
/** a parapet of folded tin along the top of a wall, from h0 to h1, o0 metres before the wall at its foot and o1 at its top; step = width of a sheet, every sheet a little lighter or darker. It runs o metres past both ends, so two walls meet at the corner */
export function tinParapet(kit,W,{h0,h1,o0=.1,o1=.5,step=.55,color=[.42,.43,.42],cap=color}={}){
 if(!W)return;const{S}=kit,{quad}=tools(kit),n=Math.max(1,Math.round(W.L/step)),N=[W.nx,0,W.nz],u=(i,o)=>-o+(W.L+2*o)*i/n;
 for(let i=0;i<n;i++){const k=.86+.24*kit.hash(i*3.1+W.L,h0,71);quad(S.met,W.at(u(i,o0),h0,o0),W.at(u(i+1,o0),h0,o0),W.at(u(i+1,o1),h1,o1),W.at(u(i,o1),h1,o1),N,color.map(c=>c*(i%2?k*.9:k)))}
 quad(S.met,W.at(0,h0,-.05),W.at(W.L,h0,-.05),W.at(W.L+o0,h0,o0),W.at(-o0,h0,o0),[0,-1,0],color.map(c=>c*.5));
 quad(S.met,W.at(0,h1,-.3),W.at(W.L,h1,-.3),W.at(W.L+o1,h1,o1),W.at(-o1,h1,o1),[0,1,0],cap);
 quad(S.met,W.at(0,h0,-.3),W.at(W.L,h0,-.3),W.at(W.L,h1,-.3),W.at(0,h1,-.3),[-W.nx,0,-W.nz],color.map(c=>c*.7));
}
/** a heating main above the ground: P = [[x, z, height of its middle],…] in the city, r its radius, wrapped in tin with darker seams, on stands of concrete where legs is set */
export function heatPipe(kit,P,r=.4,{color=[.33,.345,.35],legs=6}={}){
 const{S,X,Z,here,y,box}=kit,{quad,post}=tools(kit),K=8;
 for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/4)),q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  for(let k=0;k<n;k++){const p0=q(k/n),p1=q((k+1)/n),m=q((k+.5)/n);if(!here(m[0],m[1]))continue;
   const A=[p0[0]-X,y(p0[0],p0[1])+p0[2],p0[1]-Z],B=[p1[0]-X,y(p1[0],p1[1])+p1[2],p1[1]-Z],d=[0,1,2].map(j=>B[j]-A[j]),l=Math.hypot(...d);d.forEach((v,j)=>d[j]=v/l);
   const up=Math.abs(d[1])>.9,s=up?[1,0,0]:[-d[2]/Math.hypot(d[0],d[2]),0,d[0]/Math.hypot(d[0],d[2])],t=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]],ring=(C,e,R,g)=>{const w=e*Math.PI*2/K,c=Math.cos(w)*R,h=Math.sin(w)*R;return C.map((v,j)=>v+s[j]*c+t[j]*h+d[j]*g)};
   for(let e=0;e<K;e++){const w=(e+.5)*Math.PI*2/K,N=s.map((v,j)=>v*Math.cos(w)+t[j]*Math.sin(w)),c=color.map(v=>v*(.88+.2*((k*7+i*3)%5)/4));
    quad(S.met,ring(A,e,r,-r*.35),ring(A,e+1,r,-r*.35),ring(B,e+1,r,r*.35),ring(B,e,r,r*.35),N,c);quad(S.met,ring(A,e,r*1.05,0),ring(A,e+1,r*1.05,0),ring(A,e+1,r*1.05,.12),ring(A,e,r*1.05,.12),N,color.map(v=>v*.55))}
   if(legs&&k%2===0&&m[2]>r+.2){const h=m[2]-r;box(S.trim,m[0]-X,y(m[0],m[1])+h/2-.1,m[1]-Z,...(up?[1,0]:[s[0],s[2]]),r*2.1,h+.2,.3,[.36,.35,.33],true);post(m[0]-X,m[1]-Z,r)}
  }
  if(legs)post(a[0]-X,a[1]-Z,r);
 }
}
/** rails of a tram that no longer runs, in the grass: at(along, across) of the street, from a0 to a1, off(a) = the middle of the track. Rusty rails that stand a hand out of the turf, sleepers where the turf has left them open */
export function deadTrack(kit,at,a0,a1,off,{gauge=1.524,rust=[.085,.048,.03],wood=[.15,.135,.115],top=.13}={}){
 const{S,X,Z,here,y,box,hash}=kit,{quad}=tools(kit),n=Math.max(1,Math.round((a1-a0)/6)),L=(a,c,h)=>{const p=at(a,c);return[p[0]-X,y(...p)+h,p[1]-Z]};
 for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,m=at((a+b)/2,off((a+b)/2));if(!here(...m))continue;const ca=off(a),cb=off(b),p=at(a,ca),q=at(b,cb),l=Math.hypot(q[0]-p[0],q[1]-p[1]),n0=[-(q[1]-p[1])/l,0,(q[0]-p[0])/l];
  for(const g of[-gauge/2,gauge/2]){const f=(k,e,h)=>L(k?b:a,(k?cb:ca)+g+e,h);quad(S.met,f(0,-.04,top),f(1,-.04,top),f(1,.04,top),f(0,.04,top),[0,1,0],rust.map(v=>v*1.7));for(const s of[-1,1]){const w=at(a,ca+s),v=[(w[0]-p[0]),0,(w[1]-p[1])];quad(S.met,f(0,s*.04,top),f(1,s*.04,top),f(1,s*.06,-.06),f(0,s*.06,-.06),v,rust)}}
  for(let k=0;k<8;k++){const t=(k+.5)/8,u=at(a+(b-a)*t,ca+(cb-ca)*t);if(hash(u[0],u[1],72)<.66)continue;box(S.trim,u[0]-X,y(...u)-.02+.05*hash(u[0],u[1],73),u[1]-Z,n0[0],n0[2],2.3,.1,.22,wood.map(v=>v*(.75+.5*hash(u[0],u[1],74))),false)}
 }
}
/** a thick white mast beside the road with an arm that carries a blue board of lanes; arrows 's' straight on, 'r' to the right. side as in crossingArm; cross = the sign of the crossing on the mast */
export function laneMast(q,{side=-1,g=-1,reach=6,lanes='ssr',h=5.6,cross=true}={}){
 if(!q)return;const S=q.S,pale=[.6,.61,.6],white=[.72,.72,.7],n=lanes.length,w=n*.95,mid=(reach-w/2)*side;
 q.B(S.met,0,0,3.7,.34,7.8,.34,pale,false);q.post(0,0,.3);for(const e of[0,.75])q.rod(S.met,[0,0,h+e],[0,reach*side,h+e],.05,pale);for(let k=0;k<5;k++)q.rod(S.met,[0,reach*side*k/5,h+(k%2?.75:0)],[0,reach*side*(k+1)/5,h+(k%2?0:.75)],.03,pale);
 q.B(S.met,g*.1,mid,h+.35,.06,1.35,w,C('#1f63c0'),true);q.B(S.met,g*.04,mid,h+.35,.07,1.36,w+.01,[.3,.31,.31],true);
 // the board looks to u = g; right for the reader is v = r
 const r=-g,f=(P,c)=>q.Q(S.met,P.map(([a,b])=>[g*.15,mid+a*r,h+.35+b]),[g,0],c);
 for(let i=0;i<n;i++){const x=-w/2+.95*(i+.5);
  if(lanes[i]==='r'){f([[x-.2,-.5],[x-.08,-.5],[x-.08,-.02],[x-.2,-.02]],white);f([[x-.2,-.02],[x-.08,-.07],[x+.12,.2],[x+.02,.28]],white);f([[x-.06,.34],[x+.2,.08],[x+.28,.45],[x+.28,.45]],white)}
  else{f([[x-.06,-.5],[x+.06,-.5],[x+.06,.2],[x-.06,.2]],white);f([[x-.19,.18],[x+.19,.18],[x,.5],[x,.5]],white)}
  if(i)for(const b of[-.45,-.1,.25])f([[x-.5,b],[x-.45,b],[x-.45,b+.2],[x-.5,b+.2]],white)}
 if(cross)roadSign(q,{h:2.9,w:.75,g,v:0,post:false});
}
/** a large white board on one post that shows a turn round and a way off to the right, no names */
export function schemeBoard(q,{w=2.4,h=2.5,foot=2.5,g=-1}={}){
 if(!q)return;const S=q.S,grey=[.13,.13,.135],r=-g;q.B(S.met,0,0,foot/2+.1,.2,foot+.6,.2,[.62,.63,.62],false);q.post(0,0,.2);q.B(S.met,0,0,foot+h/2,.08,h,w,[.68,.68,.66],true);
 const f=(P,c)=>q.Q(S.met,P.map(([a,b])=>[g*.055,a*r*w/2,foot+h/2+b*h/2]),[g,0],c),bar=(x0,y0,x1,y1,t=.07)=>{const l=Math.hypot(x1-x0,y1-y0),a=-(y1-y0)/l*t,b=(x1-x0)/l*t;f([[x0+a,y0+b],[x1+a,y1+b],[x1-a,y1-b],[x0-a,y0-b]],grey)};
 for(const[x0,y0,x1,y1]of[[-.96,-.96,.96,-.96],[-.96,.96,.96,.96],[-.96,-.96,-.96,.96],[.96,-.96,.96,.96]])bar(x0,y0,x1,y1,.012);
 bar(0,-.8,0,.62);f([[-.16,.6],[.16,.6],[0,.86],[0,.86]],grey);bar(0,.2,.62,.2);f([[.6,.04],[.6,.36],[.84,.2],[.84,.2]],grey);bar(0,.3,-.36,.05);bar(-.36,.05,-.36,-.4);f([[-.52,-.38],[-.2,-.38],[-.36,-.62],[-.36,-.62]],grey);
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
 return{S:{trim:wrap(c.trim),met:wrap(c.met),gl:wrap(c.gl)},X:0,Z:0,T:{heads:centreHeads},here,y:()=>.13,box:boxAt,rod,hash};
}
/** the light over the lanes as the city puts it up since 2020: a dark square post with a striped foot, an arm with the name plate, one head at the end and one on the post.
 *  q=place(along, across, turn): the arm goes to −v, the traffic comes from −u */
export function signalArm(q,arm=6.5,h=5.7){
 if(!q)return;const {S}=q,G=C('#33373a'),Y=C('#e0a81c'),K=[.02,.022,.024];
 q.B(S.met,0,0,.12,.5,.24,.5,G);q.B(S.met,0,0,(h+.5)/2,.26,h+.5,.3,G);
 for(let k=0;k<4;k++)q.B(S.met,0,0,.75+k*.22,.28,.1,.32,Y,false);
 q.B(S.met,0,-arm/2,h+.2,.2,.34,arm,G,true);
 for(const g of[-1,1]){q.B(S.met,g*.12,-arm*.38,h+.2,.03,.3,1.9,DARK,true);q.B(S.met,g*.14,-arm*.38,h+.2,.02,.05,1.5,WHITE,true)}
 for(const [v,y] of[[-arm-.2,h+.1],[-.3,2.75]]){q.B(S.met,-.05,v,y,.24,.98,.36,K,true);q.lens(-.19,v,y)}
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
/** letters on a wall, h high, middle at u and up; for words the shop atlas has not. No trade marks */
export function wallText({S},W,text,u,up,h,color=WHITE,{offset=.2,w=h*.62}={}){
 const n=[W.nx,0,W.nz],m=S.met;
 return letters({q:1,quad:(_,...P)=>{if(P.every(p=>p[2]===P[0][2]&&p[2]>0))m.quad(...P.map(p=>W.at(p[0],p[1],offset+p[2])),n,null,color)}},m,text,u,up-h/2,h,{align:.5,d:.02,w});
}
/** flat paint on a wall that leaves the windows free. polygons: [colour, [[u,h],…]] convex; free: rectangles [u0,u1,h0,h1] of plain wall */
export function wallPaint({S},W,polygons,free){
 const N=[W.nx,0,W.nz],cut=(P,k,v,s)=>{const o=[];P.forEach((b,i)=>{const a=P.at(i-1),p=(a[k]-v)*s,q=(b[k]-v)*s;if(p*q<0){const t=p/(p-q);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}if(q>=0)o.push(b)});return o};
 for(const[c,Q]of polygons){let A=0;Q.forEach((b,i)=>{const a=Q.at(i-1);A+=a[0]*b[1]-b[0]*a[1]});const P0=A<0?[...Q].reverse():Q;
  for(const[u0,u1,h0,h1]of free){let P=P0;for(const[k,v,s]of[[0,u0,1],[0,u1,-1],[1,h0,1],[1,h1,-1]]){P=cut(P,k,v,s);if(P.length<3)break}
   if(P.length<3)continue;const p=i=>W.at(...P[i],.045);for(let i=1;i+1<P.length;i+=2)S.trim.quad(p(0),p(i),p(i+1),p(Math.min(i+2,P.length-1)),N,null,c)}}
}
/** a thing from the lathe: profile [[radius, height],…] from the ground up, round the place q */
export function turned(q,profile,color,n=10,material=q?.S.trim){
 if(!q)return;const p=(k,[r,h])=>{const a=(k+.5)*Math.PI*2/n;return[Math.cos(a)*r,Math.sin(a)*r,h]};
 for(let i=0;i+1<profile.length;i++){const A=profile[i],B=profile[i+1],dr=B[0]-A[0],dh=B[1]-A[1],l=Math.hypot(dr,dh)||1;
  for(let k=0;k<n;k++){const a=(k+1)*Math.PI*2/n;q.Q(material,[p(k,A),p(k+1,A),p(k+1,B),p(k,B)],[Math.cos(a)*dh/l,Math.sin(a)*dh/l,-dr/l],color)}}
}
/** the two rails of a tram line that is no longer used, let into the ground: P = points of its middle in the world */
export function tramTrack({S,X,Z,here,y},P,{gauge=1.52,color=[.105,.075,.055]}={}){
 for(let i=0;i+1<P.length;i++){const[a,b]=[P[i],P[i+1]];if(!here(...a))continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];
  for(const s of[-1,1])for(const[w,h,c]of[[.17,.022,color.map(v=>v*1.7)],[.07,.045,color]]){const p=(q,o)=>{const x=q[0]+n[0]*(s*gauge/2+o),z=q[1]+n[1]*(s*gauge/2+o);return[x-X,y(x,z)+h,z-Z]};
   S.met.quad(p(b,-w/2),p(a,-w/2),p(a,w/2),p(b,w/2),[0,1,0],null,c)}}
}
/** pipes painted in two colours by turns along the kerb, l long */
export function pipeRail(q,l,colors=[C('#2f7fb5'),C('#d9b53a')],h=1){
 if(!q)return;const n=Math.max(1,Math.round(l/1.9)),d=l/n;for(let i=0;i<=n;i++){const u=-l/2+i*d;q.rod(q.S.met,[u,0,-.2],[u,0,h],.032,colors[i%2]);q.post(u,0,.08)}
 for(let i=0;i<n;i++)for(const y of[.35,.68,h])q.rod(q.S.met,[-l/2+i*d,0,y],[-l/2+(i+1)*d,0,y],.026,colors[(i+(y>.5?1:0))%2]);
}
/** a railing of dark bars on a low wall of rough stone, l long */
export function stoneRail(q,l,{stone=C('#4c4a47'),foot=.55,h=1.9}={}){
 if(!q)return;const S=q.S,black=[.022,.023,.025],n=Math.max(1,Math.round(l/2.4));
 for(let u=-l/2,i=0;u<l/2-.05;i++){const w=Math.min(l/2-u,.55+((i*7)%5)*.13);q.B(S.trim,u+w/2,(i%3-1)*.015,foot/2-.15,w-.02,foot+.3,.42,stone.map(v=>v*(.72+((i*5)%7)*.09)),false);u+=w}
 q.B(S.trim,0,0,foot+.03,l,.08,.5,stone.map(v=>v*1.25));for(let i=0;i<=n;i++)q.B(S.met,-l/2+l*i/n,0,(foot+h)/2,.07,h-foot+.1,.07,black,false);
 for(const y of[foot+.16,h-.12])q.rod(S.met,[-l/2,0,y],[l/2,0,y],.02,black);for(let u=-l/2+.14;u<l/2;u+=.15)q.rod(S.met,[u,0,foot+.06],[u,0,h],.011,black);
}

/** Yellow school approach board, children above a 40 limit. Turn the street frame for opposing traffic. */
export function school40(q,{h=2.7,w=1.05}={}){
 if(!q)return;
 const m=q.S.met,red=C('#ba3024'),paper=C('#e4dfce'),ink=C('#272627');
 q.rod(m,[0,0,-.2],[0,0,h],.044,STEEL);q.post(0,0,.1);
 q.B(m,-.06,0,h,.07,1.9*w,w,C('#e7a623'));
 const face=(d,...P)=>q.Q(m,P.map(([x,y])=>[-.1-d*.006,x*w,h+y*w]),[-1,0],d===1?red:d===2?paper:ink);
 for(const d of [1,2]){
  const r=d===1?.4:.31;
  face(d,[-r,.38-r*.57],[r,.38-r*.57],[0,.38+r],[0,.38+r]);
  const pt=i=>[r*.86*Math.cos(i*Math.PI/8),-.4+r*.86*Math.sin(i*Math.PI/8)];
  for(let i=0;i<16;i+=2)face(d,[0,-.4],pt(i),pt(i+1),pt(i+2));
 }
 const stroke=(x,y,u,v)=>{const a=.019/Math.hypot(u-x,v-y),b=(v-y)*a,c=(x-u)*a;face(3,[x+b,y+c],[u+b,v+c],[u-b,v-c],[x-b,y-c])};
 for(const x of [-.085,.065]){
  stroke(x,.48,x,.45);stroke(x,.42,x+.035,.33);stroke(x-.06,.35,x+.08,.39);
  stroke(x+.035,.33,x-.04,.25);stroke(x+.035,.33,x+.1,.25);
 }
 for(const P of [[[-.09,-.28],[-.19,-.43],[-.04,-.43]],[[-.08,-.28],[-.08,-.53]],[[.05,-.3],[.17,-.3],[.17,-.51],[.05,-.51],[.05,-.3]]])for(let i=1;i<P.length;i++)stroke(...P[i-1],...P[i]);
}

/** Filling station, as on Zhandosov: a level canopy, two pump islands and four supports. */
export function fillingStation(q,{length=22,width=9,color=C('#2968a3')}={}){
 if(!q)return;const m=q.S.met,light=[.56,.57,.55],steel=[.25,.25,.24];
 q.B(m,0,0,5.08,length,.36,width,light);q.B(m,0,0,5.53,length+.08,.62,width+.08,color);
 for(const u of[-length*.31,length*.31]){
  for(const v of[-width*.3,width*.3]){q.B(m,u,v,2.25,.48,5.4,.48,light,false);q.post(u,v,.32)}
  q.B(m,u,0,-.05,2.6,.68,1.2,steel,false);q.B(m,u,0,1.04,1.2,1.55,.55,light);q.B(m,u,0,1.42,1.26,.5,.61,color);
  for(const d of[-.83,0,.83])q.post(u+d,0,.59);
 }
}

/** Twin pitched sheets over a shop, with a folded edge and a shaded underside. */
export function gableAwning(kit,W,u,width,h,depth,rise,color){
 const {quad}=tools(kit),half=width/2,l=Math.hypot(half,rise),shade=color.map(v=>v*.48);
 for(const g of[-1,1]){
  const p=(t,o,y=0)=>W.at(u+g*half*t,h+rise*(1-t)+y,o),n=[g*W.nz*rise/l,half/l,-g*W.nx*rise/l];
  const face=(a,b,c,d,k,col)=>quad(kit.S.met,p(...a),p(...b),p(...c),p(...d),k,col);
  for(const y of[0,-.17])face([0,-.06,y],[1,-.06,y],[1,depth,y],[0,depth,y],y?n.map(v=>-v):n,y?shade:color);
  face([0,depth],[1,depth],[1,depth,-.17],[0,depth,-.17],[W.nx,0,W.nz],color);
  face([1,depth],[1,-.06],[1,-.06,-.17],[1,depth,-.17],[g*W.nz,0,-g*W.nx],shade);
 }
}

// ---- parts met first on Tole bi between Momyshuly and Yassaui
/** the canopy of a fuel station: l along u, w along v, h = height of its lower side; a pale edge with a coloured line, lamps below, posts [u,v] and pumps [u,…] on an island in the middle. Returns q */
export function fuelCanopy(q,{l=13,w=9,h=4.6,deep=1,edge=[.62,.62,.58],line=C('#4f9a2e'),posts=[],pumps=[]}={}){
 if(!q)return null;const S=q.S,grey=[.2,.2,.195],kerb=[.33,.32,.3];q.B(S.met,0,0,h+deep/2,l,deep,w,edge,true);q.B(S.met,0,0,h+deep*.42,l+.06,.16,w+.06,line,true);q.B(S.met,0,0,h+deep+.03,l-.3,.06,w-.3,edge.map(v=>v*.6));
 for(let i=0;i<3;i++)for(const v of[-w/4,w/4])q.B(S.met,(i-1)*l*.3,v,h-.03,.9,.06,.5,[.72,.72,.68],true);
 for(const[u,v]of posts){q.B(S.met,u,v,h/2-.1,.34,h+.2,.34,grey,false);q.post(u,v,.28)}
 if(pumps.length){const a=Math.min(...pumps)-1.4,b=Math.max(...pumps)+1.4;q.B(S.trim,(a+b)/2,0,.05,b-a,.3,1.2,kerb)}
 for(const u of pumps){q.B(S.met,u,0,1.05,.9,1.75,.5,edge);q.B(S.met,u,0,1.5,.7,.4,.54,[.04,.05,.06]);q.B(S.met,u,0,.42,.92,.3,.52,line);for(const e of[-1,1])q.rod(S.met,[u+.5,e*.14,1.7],[u+.54,e*.2,.4],.025,[.03,.03,.03])}
 return q;
}
/** a lying tank for gas, l long, r its radius, on two stands */
export function gasTank(q,l=5,r=.95,color=[.66,.66,.62]){
 if(!q)return;const S=q.S,n=14,y=r+.45,p=(k,u,g=r)=>{const a=k*Math.PI*2/n;return[u,Math.cos(a)*g,y+Math.sin(a)*g]},e=l/2;
 for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,c=Math.cos(a),s=Math.sin(a);q.Q(S.met,[p(k,-e),p(k+1,-e),p(k+1,e),p(k,e)],[0,c,s],color);
  for(const g of[-1,1]){q.Q(S.met,[p(k,g*e),p(k+1,g*e),p(k+1,g*(e+.3),r*.62),p(k,g*(e+.3),r*.62)],[g*.7,c*.7,s*.7],color);q.Q(S.met,[p(k,g*(e+.3),r*.62),p(k+1,g*(e+.3),r*.62),p(k+1,g*(e+.36),0),p(k,g*(e+.36),0)],[g,0,0],color)}}
 for(const u of[-l*.32,l*.32])q.B(S.trim,u,0,.35,.4,1,r*1.5,[.3,.3,.29],false);q.B(S.met,0,0,y+r+.08,.6,.3,.5,[.3,.31,.32]);
}
/** a beam with cameras over the lanes between the posts a and b, points of the city. side = 1: it looks to the left of the way from a to b. cams, bus, light = places along it, 0…1: cameras, the blue sign of the bus lane, the lights */
export function cameraPortal(kit,a,b,{side=1,h=6.6,cams=[],bus,light,posts=[STEEL,STEEL],beam=STEEL}={}){
 const {S,X,Z,here,y,box,rod}=kit,{post}=tools(kit),l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,nx=-tz*side,nz=tx*side,K=[.02,.022,.024];
 [a,b].forEach((p,i)=>{if(!here(...p))return;const x=p[0]-X,z=p[1]-Z,Y=y(...p);rod(S.met,[x,Y-.2,z],[x,Y+h+.7,z],.16,posts[i]);box(S.met,x+nx*.24,Y+1.7,z+nz*.24,tx,tz,.5,.8,.3,[.4,.41,.4],true);post(x,z,.24)});
 if(!here(...a))return;
 const Y=Math.max(y(...a),y(...b))+h,p=(t,v,o)=>[a[0]-X+tx*l*t+nx*o,Y+v,a[1]-Z+tz*l*t+nz*o],B=(t,v,o,w,hh,d,c)=>box(S.met,...p(t,v,o),tx,tz,w,hh,d,c,true);
 rod(S.met,p(0,0,0),p(1,0,0),.09,beam);
 for(const t of cams){rod(S.met,p(t,0,0),p(t,.3,.1),.03,K);B(t,.36,.24,.22,.2,.5,K)}
 if(bus!==undefined){const f=(P,o)=>{const Q=P.map(([u,v])=>p(bus+u*side/l,v-.55,o));tools(kit).quad(S.met,...Q,[nx,0,nz],[.7,.7,.68])};B(bus,-.55,.1,.8,.8,.05,C('#1553a8'));f([[-.05,-.02],[.05,-.02],[.05,.16],[-.05,.16]],.14);f([[-.16,.14],[.16,.14],[0,.32],[0,.32]],.14);f([[-.22,-.28],[.22,-.28],[.22,-.1],[-.22,-.1]],.14)}
 if(light!==undefined){B(light,-.5,.26,.36,1,.26,K);lens(kit,p(light,-.5,.4),nx,nz)}
}
/** a blue sign at a gap of the median: 'back' = turn round (square), 'ahead' = straight on (round). Seen from u*g */
export function turnSign(q,{kind='back',h=2.5,g=-1}={}){
 if(!q)return;const S=q.S,white=[.72,.72,.7],blue=C('#1553a8'),e=g*.05,f=(P,c,o=0)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,h+b]),[g,0],c);
 q.rod(S.met,[0,0,-.2],[0,0,h+.3],.035,STEEL);q.post(0,0,.09);
 if(kind==='ahead')for(let k=0;k<12;k++){const t=k*Math.PI/6,v=t+Math.PI/6,P=[[0,0],[Math.cos(t)*.36,Math.sin(t)*.36],[Math.cos(v)*.36,Math.sin(v)*.36]];f([...P,P[2]],blue);q.Q(S.met,[...P,P[2]].map(([a,b])=>[g*.03,-a*g,h+b]),[-g,0],STEEL)}
 else q.B(S.met,g*.025,0,h,.045,.72,.72,blue,true);
 if(kind==='ahead'){f([[-.05,-.24],[.05,-.24],[.05,.08],[-.05,.08]],white,.01);f([[-.15,.06],[.15,.06],[0,.27],[0,.27]],white,.01);return}
 f([[.09,-.25],[.18,-.25],[.18,.2],[.09,.2]],white,.01);f([[-.18,.13],[.18,.13],[.18,.22],[-.18,.22]],white,.01);f([[-.18,-.06],[-.09,-.06],[-.09,.2],[-.18,.2]],white,.01);f([[-.24,-.05],[-.03,-.05],[-.135,-.24],[-.135,-.24]],white,.01);
}
// ---- parts met first on Tole bi west of Yassaui
/** the round sign that forbids stopping, red ring and cross on blue, with the yellow plate of the tow truck below. Seen from u*g */
export function noStopSign(q,{h=2.7,g=-1,plate=true}={}){
 if(!q)return;const S=q.S,red=C('#b3201f'),disc=(r,c,o)=>{for(let k=0;k<12;k++){const p=e=>[g*o,-Math.cos(e*Math.PI/6)*r*g,h+Math.sin(e*Math.PI/6)*r],P=[[g*o,0,h],p(k),p(k+1),p(k+1)];q.Q(S.met,P,[g,0],c);if(o<.05)q.Q(S.met,P.map(([,v,y])=>[g*.03,v,y]),[-g,0],STEEL)}};
 q.rod(S.met,[0,0,-.2],[0,0,h+.36],.035,STEEL);q.post(0,0,.09);disc(.35,red,.045);disc(.28,C('#1553a8'),.055);
 for(const s of[-1,1]){const a=.2,t=.035;q.Q(S.met,[[g*.065,-a-t,h-s*(a-t)],[g*.065,-a+t,h-s*(a+t)],[g*.065,a+t,h+s*(a-t)],[g*.065,a-t,h+s*(a+t)]],[g,0],red)}
 if(plate){q.B(S.met,g*.03,0,h-.55,.04,.3,.66,C('#e0a81c'),true);q.B(S.met,g*.055,.06,h-.57,.02,.08,.36,DARK,true);q.B(S.met,g*.055,-.16,h-.53,.02,.14,.12,DARK,true)}
}
/** a low frame of bent pipe, yellow with black bands, that keeps cars off a walk: l wide across the way u */
export function barFrame(q,l=2.2,h=.95){
 if(!q)return;const S=q.S,Y=C('#d9a51c'),K=[.025,.026,.028],n=Math.round(l/.35);
 for(const s of[-1,1]){for(const[a,b,c]of[[-.2,.35,Y],[.35,.6,K],[.6,h,Y]])q.rod(S.met,[0,s*l/2,a],[0,s*l/2,b],.045,c);q.post(0,s*l/2,.1)}
 for(let i=0;i<n;i++)q.rod(S.met,[0,-l/2+l*i/n,h],[0,-l/2+l*(i+1)/n,h],.045,i%2?K:Y);
}
/** low granite blocks along a kerb, A = [[along, across], …] from place(along, across); each a little different in size and tone, no two of one mould */
export function kerbBlocks(place,A,{w=.58,h=.45,color=[.27,.205,.185],seed=0}={}){
 for(let i=0;i<A.length;i++){const[a,c,s=1]=A[i],q=place(a,c);if(!q)continue;
  const k=.86+.24*(.5+.5*Math.sin(a*1.37+seed)),size=w*s,hh=h*s;
  q.B(q.S.trim,0,0,hh/2-.01,size*.98,hh+.02,size*.98,color.map(v=>Math.min(1,v*k)));
  q.B(q.S.trim,0,0,hh+.02,size*.78,.07,size*.78,color.map(v=>Math.min(1,v*k*1.08)));
 }
}
/** the frame of a wall moved out by o metres: for what stands before it */
export const outer=(W,o)=>({...W,at:(u,h,d)=>W.at(u,h,d+o),B:(m,u,h,d,...r)=>W.B(m,u,h,d+o,...r)});
/** a window with a round head on a wall: u its middle, foot and spring over the floor, r half its width; a band of stone round it, dark panes, bars */
export function archWindow({S},W,u,foot,spring,r,{glass=[.06,.075,.085],stone=C('#e2d3b2'),band=.28,bars=2,sill=true}={}){
 const N=[W.nx,0,W.nz],n=8,p=(t,k,o)=>W.at(u-Math.cos(t*Math.PI/n)*k,spring+Math.sin(t*Math.PI/n)*k,o),pane=[.3,.25,.7,.25,.7,.75,.3,.75];
 for(let i=0;i<bars;i++){const a=u-r+2*r*i/bars,b=a+2*r/bars;S.gl.quad(W.at(a,foot,.05),W.at(b,foot,.05),W.at(b,spring,.05),W.at(a,spring,.05),N,pane,glass.map(v=>v*(i%2?1.12:.94)))}
 for(let t=0;t<n;t++){const a=p(t,r,.05),b=p(t+1,r,.05),x=u-Math.cos(t*Math.PI/n)*r,y=u-Math.cos((t+1)*Math.PI/n)*r;S.gl.quad(W.at(x,spring,.05),W.at(y,spring,.05),b,a,N,pane,glass);S.trim.quad(p(t,r,.12),p(t+1,r,.12),p(t+1,r+band,.12),p(t,r+band,.12),N,null,stone)}
 for(const g of[-1,1])W.B(S.trim,u+g*(r+band/2),(foot+spring)/2,.06,band,spring-foot,.12,stone);W.B(S.trim,u,spring+r+band*.7,.1,.34,.5,.2,stone);
 for(let i=1;i<bars;i++){const x=-r+2*r*i/bars;W.B(S.met,u+x,(foot+spring+Math.sqrt(r*r-x*x))/2,.07,.07,spring+Math.sqrt(r*r-x*x)-foot,.05,DARK)}W.B(S.met,u,spring,.07,2*r,.08,.05,DARK);if(r>2)W.B(S.met,u,(foot+spring)/2,.07,2*r,.08,.05,DARK);
 if(sill)W.B(S.trim,u,foot-.1,.12,2*r+band*2.4,.18,.24,stone);
}
/** a gable with a round back that stands on a wall: from height h, w wide, rise high in the middle, o before the wall, d thick; a rim in stone; posts = [distance from the middle, height] of the two pedestals with spikes */
export function archGable({S},W,u,h,w,rise,{o=.1,d=.5,color,stone=C('#e2d3b2'),posts=null,rim=.32}={}){
 const N=[W.nx,0,W.nz],n=10,x=i=>u-w/2+w*i/n,y=i=>h+rise*Math.sqrt(Math.max(0,1-(2*i/n-1)**2));
 for(let i=0;i<n;i++){const a=x(i),b=x(i+1),p=y(i),q=y(i+1),l=Math.hypot(b-a,q-p),T=[W.nz*(p-q)/l,(b-a)/l,-W.nx*(p-q)/l];
  S.trim.quad(W.at(a,h,o),W.at(b,h,o),W.at(b,q,o),W.at(a,p,o),N,null,color);S.trim.quad(W.at(b,h,o-d),W.at(a,h,o-d),W.at(a,p,o-d),W.at(b,q,o-d),[-W.nx,0,-W.nz],null,color.map(v=>v*.8));
  S.trim.quad(W.at(a,p,o+.22),W.at(b,q,o+.22),W.at(b,q,o-d-.1),W.at(a,p,o-d-.1),T,null,stone);S.trim.quad(W.at(a,Math.max(h,p-rim),o+.22),W.at(b,Math.max(h,q-rim),o+.22),W.at(b,q,o+.22),W.at(a,p,o+.22),N,null,stone)}
 if(posts)for(const g of[-1,1]){const v=u+g*posts[0],t=h+posts[1];W.B(S.trim,v,(h+t)/2,o-.3,.95,posts[1],.95,color);W.B(S.trim,v,t+.08,o-.3,1.25,.18,1.25,stone);for(const[k,z]of[[.7,.35],[.46,.85],[.24,1.35]])W.B(S.trim,v,t+z,o-.3,k,.5,k,stone)}
}
/** the steep roof of a mansard over a house with a flat top: P = its corners [[x,z],…] in the city, counted so that walls(…) sees them from left to right; eave and top over the floor, out = overhang, run = how far the slope goes in */
export function mansard({S},W,{eave,top,out=.55,run=2.6,color,ends=[1,1]}={}){
 const L=W.L,a=ends[0],b=ends[1],k=Math.hypot(top-eave,run+out),ny=(run+out)/k,nh=(top-eave)/k;
 S.trim.quad(W.at(-out*a,eave,out),W.at(L+out*b,eave,out),W.at(L-run*b,top,-run),W.at(run*a,top,-run),[W.nx*nh,ny,W.nz*nh],null,color);
 W.B(S.trim,L/2,eave-.12,out/2,L+out*(a+b),.24,out,C('#d9d4c6'));
}
/** a dormer on that slope, u along the wall, h the middle of its window */
export const dormer=({S},W,u,h,{w=1.4,o=0,color}={})=>{W.B(S.trim,u,h,o-.75,w,1.35,1.5,color);W.B(S.trim,u,h+.72,o-.65,w+.3,.12,1.8,color.map(v=>v*.7));W.B(S.gl,u,h,o+.02,w-.3,1.05,.05,[.06,.075,.09])};
/** laths of wood before a wall, one over the other */
export const laths=({S},W,u,w,{bottom=.3,top=3.1,step=.17,o=.1,color=C('#a8733f')}={})=>{W.B(S.trim,u,(bottom+top)/2,o/2-.02,w,top-bottom,o,color.map(v=>v*.25));for(let h=bottom+.06,i=0;h<top;h+=step,i++)W.B(S.trim,u,h,o+.03,w,.1,.06,color.map(v=>v*(.85+.07*(i*5%4))))};
/** kerb stones round a strip between two carriageways: P = its outline [[along, across],…], stones about 6 m long with a joint */
export function kerbRing(place,P,color=C('#8d8b85')){
 for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/6)),t=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
  for(let k=0;k<n;k++){const f=(k+.5)/n,m=place(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,t);if(m)m.B(m.S.trim,0,0,-.06,l/n-.02,.2,.18,color.map(v=>v*(.88+.06*((k*3+i)%4))),true)}}
}
/** the sign on the nose of such a strip, seen from u*g: a striped plate under a blue disc with an arrow down to the right */
export function passSign(q,g=-1){
 if(!q)return;const S=q.S,f=(P,o,c)=>q.Q(S.met,P.map(([u,h])=>[g*o,u*g,1.95+h]),[g,0],c);q.post(0,0,.15);q.rod(S.met,[0,0,-.1],[0,0,2.3],.035,STEEL);
 for(let k=0;k<4;k++)q.B(S.met,g*.05,0,.55+k*.22,.03,.22,.42,k%2?DARK:C('#d99a12'),true);
 for(const r of[0,.7854])f([0,1,2,3].map(k=>[.36*Math.cos(r+k*Math.PI/2),.36*Math.sin(r+k*Math.PI/2)]),.06+r*.01,C('#1553a8'));f([[-.2,.13],[-.13,.2],[.2,-.13],[.13,-.2]],.09,ivory);
}
// ---- parts met first on Tole bi between Begalin and Ormanov: the flyover with covered walks along it
/** a wall of rough stone slabs, no two of one size or tone. p(u, v, o) = the point u metres along, v up and o out of the wall, top(u) its height, n where it looks, on(u) = is this tile in charge there */
export function stoneWall(kit,u0,u1,p,top,n,{on=()=>true,colors=[C('#75685b'),C('#978775')],joint=C('#4b433b'),w=1.25,h=.95}={}){
 const {S,hash}=kit,{quad}=tools(kit),m=Math.max(1,Math.round((u1-u0)/w)),d=(u1-u0)/m,V=(i,j)=>[i===0||i===m?u0+i*d:u0+(i+(hash(i*3+u0,j*5,91)-.5)*.66)*d,j===0?0:(j+(hash(i*7,j*3+u0,92)-.5)*.66)*h];
 for(let i=0;i<m;i++){const a=u0+i*d,b=a+d;if(!on(a+d/2))continue;quad(S.trim,p(a,0,0),p(b,0,0),p(b,top(b),0),p(a,top(a),0),n,joint);
  for(let j=0;j*h<Math.max(top(a),top(b))+.3;j++){const Q=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)].map(([u,v])=>[u,Math.min(v,top(u)-.01)]);if(Math.max(Q[2][1]-Q[1][1],Q[3][1]-Q[0][1])<.05)continue;
   const cu=Q.reduce((t,q)=>t+q[0]/4,0),cv=Q.reduce((t,q)=>t+q[1]/4,0),t=hash(i*5+u0,j*11,93),k=.8+.36*hash(i*11,j*7+u0,94);quad(S.trim,...Q.map(([u,v])=>p(cu+(u-cu)*.97,cv+(v-cv)*.965,.02)),n,colors[0].map((c,e)=>(c+(colors[1][e]-c)*t)*k))}}
}
/** a railing on both sides of a raised walk and, with roof, a cover of pale plastic on thin posts. P = [[x, z, height over the sea], …] along its middle; arch = how much the roof bulges; sides = [-1, 1] or one of them */
export function coveredWay(kit,P,{w=2.6,h=2.5,bay=3,arch=0,roof=C('#d3ccb0'),post=C('#c9cac6'),rail=C('#c9cac6'),sides=[-1,1],out=.14}={}){
 const {S,X,Z,here,box,rod,bars}=kit,{quad}=tools(kit);
 for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/bay)),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],e=w/2+out,D=L/n;
  const p=(t,o,v)=>[a[0]+u[0]*L*t-u[1]*o-X,a[2]+(b[2]-a[2])*t+v,a[1]+u[1]*L*t+u[0]*o-Z];
  for(let k=0;k<n;k++){const s=k/n,t=(k+1)/n;if(!here(a[0]+u[0]*L*(s+t)/2,a[1]+u[1]*L*(s+t)/2))continue;
   for(const g of sides){bars.quad(p(s,g*e,.14),p(t,g*e,.14),p(t,g*e,1.02),p(s,g*e,1.02),[-u[1]*g,0,u[0]*g],[0,0,D,0,D,1,0,1],rail);for(const v of[.14,1.05])rod(S.met,p(s,g*e,v),p(t,g*e,v),.03,rail);const H=roof?h:1.1;box(S.met,...p(s,g*e,H/2),u[0],u[1],.09,H,.09,post)}
   if(!roof)continue;const m=arch?4:1,W=e+.3,c=roof.map(v=>v*(.93+.1*((k*7)%3)/2));
   for(let j=0;j<m;j++){const o=-W+2*W*j/m,q=-W+2*W*(j+1)/m,y=v=>h+arch*(1-(v/W)**2),f=(z,v)=>[p(s,o,y(o)+z),p(t,o,y(o)+z),p(t,q,y(q)+z),p(s,q,y(q)+z)];quad(S.met,...f(.05),[0,1,0],c);quad(S.met,...f(0),[0,-1,0],c.map(v=>v*.72))}
   for(const g of[-1,1])quad(S.met,p(s,g*W,h-.06),p(t,g*W,h-.06),p(t,g*W,h+.07),p(s,g*W,h+.07),[-u[1]*g,0,u[0]*g],post);
   rod(S.met,p(s,-e,h),p(s,e,h),.035,post)}}
}
/** a fence against the noise of the road: ribbed sheets between posts with a band of dark glass, every tenth bay without it. P = points of the world; solid only with a fence of kind 5 beside it */
export function noiseFence(kit,P,{h=3,bay=3,color=C('#a5a79f'),glass=[.07,.09,.09]}={}){
 const {S,X,Z,here,y,box,hash}=kit,{quad}=tools(kit);
 for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/bay)),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];
  for(let k=0;k<n;k++){const q=[k/n,(k+1)/n].map(t=>[a[0]+u[0]*L*t,a[1]+u[1]*L*t]),mx=(q[0][0]+q[1][0])/2,mz=(q[0][1]+q[1][1])/2;if(!here(mx,mz))continue;const Y=q.map(v=>y(...v)),tone=.9+.16*hash(mx,mz,71),open=hash(mx*3,mz,72)>.1;
   box(S.met,q[0][0]-X,Y[0]+h/2,q[0][1]-Z,u[0],u[1],.14,h+.1,.16,color.map(v=>v*.8));
   for(const g of[-1,1]){const f=(v0,v1,c)=>quad(S.met,...[[0,v0],[1,v0],[1,v1],[0,v1]].map(([e,v])=>[q[e][0]-u[1]*g*.04-X,Y[e]+v,q[e][1]+u[0]*g*.04-Z]),[-u[1]*g,0,u[0]*g],c);
    for(let j=0;j<8;j++){const v=j*h/8;if(open&&(j===3||j===4)){if(j===3)f(v,v+h/4,glass);continue}f(v-(j?0:.15),v+h/8-.05,color.map(c=>c*tone));f(v+h/8-.05,v+h/8,color.map(c=>c*tone*.55))}}}}
}
/** a round pillar with a flared head under a raised walk, h = the underside of the walk over the ground; l = length of the head across */
export function flaredPillar(q,h,{r=.42,l=2.2,color=C('#b9b8b1'),foot=C('#8a8984')}={}){
 if(!q)return;turned(q,[[r*1.08,-.3],[r*1.08,.5]],foot,10);turned(q,[[r,.5],[r,h-.7]],color,10);
 for(const g of[-1,1]){q.Q(q.S.trim,[[-r,g*r,h-.75],[r,g*r,h-.75],[r,g*l/2,h-.3],[-r,g*l/2,h-.3]],[0,g*.7,-.7],color);q.Q(q.S.trim,[[g*r,-r,h-.75],[g*r,r,h-.75],[g*r,l/2,h-.3],[g*r,-l/2,h-.3]],[g,0],color)}
 q.B(q.S.trim,0,0,h-.15,r*2,.32,l,color,true);q.post(0,0,r);
}
/** the post at the nose where a side road leaves a ramp: a round blue sign over a yellow board with black arrows, seen from -u */
export function noseSign(q,{h=2.45}={}){
 if(!q)return;const S=q.S,blue=C('#1d57a8'),yellow=C('#dfa21a'),white=[.7,.7,.68];q.rod(S.met,[0,0,-.1],[0,0,h],.04,STEEL);q.B(S.met,-.04,0,1.2,.05,1.5,.5,yellow,true);q.post(0,0,.12);
 for(let k=0;k<4;k++){const v=.6+k*.36;for(const g of[-1,1])q.Q(S.met,[[-.075,g*.23,v],[-.075,0,v+.16],[-.075,0,v+.3],[-.075,g*.23,v+.14]],[-1,0],DARK)}
 for(let k=0;k<12;k++){const p=(e,x)=>[x,Math.cos(e*Math.PI/6)*.36,h+Math.sin(e*Math.PI/6)*.36];for(const f of[-1,1])q.Q(S.met,[[f*.03-.03,0,h],p(k,f*.03-.03),p(k+1,f*.03-.03),p(k+1,f*.03-.03)],[f,0],f<0?blue:STEEL)}
 for(const g of[-1,1])q.Q(S.met,[[-.075,g*.03,h-.2],[-.075,g*.1,h-.2],[-.075,g*.24,h+.18],[-.075,g*.15,h+.2]],[-1,0],white);
}
// ---- parts met first on Tole bi between Aimanov and Radostovets
/** a traffic light on a round post: arm metres long towards side*v, 6 m up when it reaches over the lanes, else beside the post. Seen from u*g */
export function signalPost(q,{arm=.9,side=-1,g=-1,h=6.6,foot=C('#b4b6b5')}={}){
 if(!q)return;const S=q.S,K=[.02,.022,.024],y=arm>2?5.9:3.5,v=side*arm;q.rod(S.met,[0,0,-.2],[0,0,h],.13,foot);q.post(0,0,.18);
 q.rod(S.met,[0,0,y+(arm>2?.3:.2)],[0,v,y+(arm>2?.3:.2)],arm>2?.06:.035,K);q.B(S.met,g*.04,v,y-.1,.24,1,.36,K,true);q.lens(g*.18,v,y-.1,g);
}
/** cameras on a beam that one post carries, reach metres long towards side*v; cams and bus (the sign of the bus lane) = metres from the post. They look to u*g */
export function cameraArm(q,{reach=8,h=6.6,cams=[],bus,side=-1,g=-1,color=[.5,.51,.51]}={}){
 if(!q)return;const S=q.S,K=[.05,.055,.06];q.rod(S.met,[0,0,-.2],[0,0,h+1],.15,color);q.B(S.met,g*.24,0,1.7,.3,.8,.5,[.4,.41,.4],true);q.post(0,0,.24);
 q.rod(S.met,[0,0,h],[0,side*reach,h+.12],.08,color);q.rod(S.met,[0,0,h+.9],[0,side*reach*.45,h+.1],.02,color);
 for(const c of cams){q.rod(S.met,[0,side*c,h],[0,side*c,h+.36],.03,K);q.B(S.met,g*.2,side*c,h+.4,.5,.2,.22,K,true)}
 if(bus!==undefined)roadSign(q,{kind:'bus',h:h-.5,w:.8,g,v:side*bus,post:false});
}
/** a low wall of concrete blocks along c = line from a0 to a1, for ground that is held back behind a walk; no two blocks of one tone */
export function lowWall(place,a0,a1,c,{h=.55,w=.32,step=3,color=C('#b9b5aa')}={}){
 const n=Math.max(1,Math.round((a1-a0)/step)),l=(a1-a0)/n;
 for(let i=0;i<n;i++){const q=place(a0+(i+.5)*l,c);if(!q)continue;const k=.84+.2*(.5+.5*Math.sin(i*2.7+a0));q.B(q.S.trim,0,0,h/2-.1,l-.015,h+.2,w,color.map(v=>v*k));q.B(q.S.trim,0,0,.03,l,.2,w+.02,color.map(v=>v*k*.66))}
}
/** a new panel house of one stair: painted upright strips, the middle steps forward, columns of loggias, blind dark ends, the stair tower with the door on the yard side goes over the roof (Alma City, Tole bi 39). L, R = the corners of its front
 *  as seen from outside, d = depth without the steps; ends = [left, right]: 1 where no other house adjoins. Gives the volumes for `build` and draw(kit): loggias and the yellow gas pipe */
export function loggiaBlock(L,R,{d=13.3,lv=10,h=31,main='#b5654c',pale='#a3a29e',dark='#5c5e61',roof='#77766f',far='#ad7a68',ends=[0,0]}={}){
 const w=frame(L,R,d),W=w.w,{A,B:D}=w,build=[],bays=[],fh=(h-1)/lv,put=(u0,u1,b0,b1,wall,top=h,o)=>build.push(vol(w,rect(u0-A,u1-A,b0,b1),top,lv,11,wall,{kind:3,sd:.8,balconies:false,shops:0,entrances:[],roof,...o})),
  blind=(u0,u1,b0,b1,wall,top)=>build.push(vol(w,plain(u0-A,u1-A,b0,b1),top,lv,4,wall,{kind:3,balconies:false,shops:0,entrances:[],roof})),
  /* a pale strip a hand before the wall with loggias on it; side 1 front, -1 yard */strip=(side,u0,u1,out,n=1)=>{const b=side*(D+out);put(u0,u1,Math.min(b-side*.6,b+side*.17),Math.max(b-side*.6,b+side*.17),pale,h-.5);const l=(u1-u0)/n;for(let i=0;i<n;i++)bays.push([side,u0+(i+.5)*l,l-.24,out+.17])};
 put(0,W,-D,D,main,h,{far:{k:11,lv,h,wall:far}});put(10.8,W-10.7,D,D+2.5,main,h-.05);put(7.4,W-6.8,-D-1.1,-D,main,h-.05);
 put(7.1,10.8,D,D+1.25,dark,h-.3);put(W-10.7,W-7,D,D+1.25,dark,h-.3);
 put(16.2,19.9,-D-2.8,-D-1.1,pale,h-.1,{entrances:[r2(w.at(18.05-A,-D-2.8))]});blind(16.4,19.7,-D-2.6,-D+2.4,pale,h+2.2);
 strip(1,W/2-3.7,W/2+3.7,2.5,2);strip(-1,9.2,13.8,1.1);strip(-1,W-13.2,W-8.8,1.1);
 ends.forEach((on,i)=>{if(!on)return;const s=u=>i?W-u:u,o=(a,b)=>[Math.min(s(a),s(b)),Math.max(s(a),s(b))];blind(...o(-.2,1.2),-D+.05,D-.05,dark,h-.35);for(const side of[1,-1])strip(side,...o(-.1,3.3),0)});
 return{build,w,draw(kit){const{S,X,Z,here,hash,rod}=kit;if(!here(...w.c))return;const H=tools(kit).house(...w.c);if(!H)return;const at=(a,b,y)=>{const q=w.at(a,b),x=q[0]-X,z=q[1]-Z;return[x,H.y(x,z,y),z]};
  for(const[s,u,l,o]of bays)for(let f=1;f<lv;f++){const p=at(u-A,s*(D+o),.7+f*fh-.17),r=hash(w.c[0]+u*3+f*7,w.c[1]+s*5+f,61),q=hash(w.c[0]+u+f*3,w.c[1]-f*5,62),e={A:[p[0],p[2]],t:w.t.map(v=>v*s),N:w.n.map(v=>v*s)},c=q<.55?[.5,.5,.48]:q<.8?[.33,.33,.325]:[.075,.08,.085];
   r<.6?bit(S.bits,e,0,p[1],l,fh-.14,.95,c,BIT.glazed,q,3):bit(S.bits,e,0,p[1],l,1.12,.95,c,BIT.open,q)}
  ends.forEach((on,i)=>{if(!on)return;const a=(i?1:-1)*(A+.28),Y=[.62,.4,.05];rod(S.met,at(a,-D+.4,3.6),at(a,D-.4,3.6),.04,Y);rod(S.met,at(a,D-1,3.6),at(a,D-1,-.4),.04,Y)})}};
}

// ---- parts met first on Tole bi between Ormanov and Baglanova: the lamps of the flyover
/** two round baskets of flowers on curved arms at a lamp in the middle of a road. place = streetObjects(…), a, b = where the lamp stands, base = height of its foot over the ground there, h = height of the arms */
export function flowerBaskets(place,a,b,base=0,{h=2.7,out=1,r=.42}={}){
 const m=place(a,b);if(!m)return;const y=base+h;
 for(const g of[-1,1]){m.rod(m.S.met,[0,0,y-.75],[0,g*out*.7,y-.35],.028,STEEL);m.rod(m.S.met,[0,g*out*.7,y-.35],[0,g*out,y-.02],.028,STEEL);m.rod(m.S.met,[0,0,y-.05],[0,g*out,y-.05],.022,STEEL);
  const q=place(a,b+g*out);if(!q)continue;turned(q,[[r*.35,y],[r*.9,y+.28]],[.09,.075,.055],8);turned(q,[[r*.9,y+.28],[r*1.2,y+.4],[r*.8,y+.62],[.02,y+.72]],[.07,.13,.035],8);
  for(let k=0;k<7;k++){const t=k*.9+g,e=r*(k%2?.95:.6);q.B(q.S.trim,Math.cos(t)*e,Math.sin(t)*e,y+(k%2?.5:.66),.13,.1,.13,k%3?[.5,.035,.05]:[.6,.2,.3],true)}}
}
/** a mast with a straight beam over both ways and pairs of cameras at its ends. base = height of its foot over the ground */
export function cameraMast(q,{base=0,h=8.2,reach=4.4}={}){
 if(!q)return;const S=q.S,Y=base+h;q.rod(S.met,[0,0,base-.1],[0,0,Y+.35],.12,STEEL);q.rod(S.met,[0,-reach,Y],[0,reach,Y],.07,STEEL);
 for(const g of[-1,1])for(const v of[reach-.2,reach-1.5]){q.rod(S.met,[0,g*v,Y],[0,g*v,Y+.4],.03,STEEL);q.B(S.met,0,g*v,Y+.5,.62,.26,.3,[.33,.34,.34],true);q.B(S.met,g*.33,g*v,Y+.5,.04,.2,.24,DARK,true)}
}

// ---- parts met first on Tole bi beside lake Sayran
/** a cast iron fence between two points of the world: turned posts with a cap, bars between two rails, a hanging arc in every bay. The solid is a field `fences` of kind 5 along the same line */
export function castFence(kit,a,b,{h=1.15,step=2.5,color=[.2,.21,.22],cap=color,arc=true}={}){
 const {S,X,Z,here,y,box,rod,bars}=kit,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/step)),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,d=L/n;
 for(let i=0;i<=n;i++){const x=a[0]+tx*d*i,z=a[1]+tz*d*i;if(!here(x,z))continue;const Y=y(x,z),p=(u,v)=>[x-X+tx*u,Y+v,z-Z+tz*u];
  box(S.met,...p(0,h/2),tx,tz,.11,h+.1,.11,color);box(S.met,...p(0,.12),tx,tz,.24,.3,.24,color);box(S.met,...p(0,h+.12),tx,tz,.2,.13,.2,cap,true);
  if(i===n)continue;const e=y(x+tx*d,z+tz*d)-Y,r=(u,v)=>{const q=p(u,v);q[1]+=e*u/d;return q};
  bars.quad(r(0,.2),r(d,.2),r(d,h-.06),r(0,h-.06),[-tz,0,tx],[0,0,d,0,d,1,0,1],color);for(const v of[.2,h-.08])rod(S.met,r(0,v),r(d,v),.03,color);
  if(arc)for(let k=0;k<4;k++){const f=t=>r(d*(.08+.84*t),h-.1-.62*(1-(2*t-1)**2));rod(S.met,f(k/4),f((k+1)/4),.035,color)}}
}
/** three stakes with laths round the trunk of a young tree; the tree itself is a line of `trees` */
export function treeStakes(q,{r=.42,h=1.25,wood=C('#9a6236')}={}){
 if(!q)return;const P=[0,1,2].map(k=>[Math.cos(k*2.094+.5)*r,Math.sin(k*2.094+.5)*r]);
 P.forEach((p,k)=>{const n=P[(k+1)%3];q.rod(q.S.trim,[...p,-.1],[...p,h],.045,wood);q.rod(q.S.trim,[...p,h-.06],[...n,h-.06],.04,wood)});
}
/** the front of a modern tower on an opera-kit wall: round-looking bays of glass from foot to roof and columns of balconies. bays [middle, width], balconies [middle, width], from = storey where they begin, lv and h as in the look of the house (give it balconies:false) */
export function towerFront(kit,W,{lv,h,from=1,bays=[],balconies=[],glass=[.06,.17,.33],band=[.5,.47,.4],tone=[.5,.46,.38]}){
 if(!W)return;const {S}=kit,f=(h-1)/lv,at0=W.at(0,0,0),e={A:[at0[0],at0[2]],t:[W.nz,-W.nx],N:[W.nx,W.nz]},foot=.7+from*f;
 for(const[u,w]of bays){W.B(S.gl,u,(foot+h-.6)/2,.45,w*.62,h-.6-foot,.9,glass);for(const g of[-1,1])W.B(S.gl,u+g*w*.4,(foot+h-.6)/2,.25,w*.2,h-.6-foot,.5,glass.map(v=>v*.8));
  for(let k=from;k<=lv;k++){const y=.7+k*f-.1;W.B(S.trim,u,y,.48,w*.66,.2,.96,band);for(const g of[-1,1])W.B(S.trim,u+g*w*.42,y,.29,w*.2,.2,.58,band)}}
 balconies.forEach(([u,w],i)=>{for(let k=from;k<lv;k++){const y=W.at(u,.7+k*f-.15,0)[1],r=kit.hash(at0[0]+kit.X+u*3+k*7,at0[2]+kit.Z+i*5+k,61),s=kit.hash(at0[0]+kit.X+u+k*3,at0[2]+kit.Z-k*5,62),c=tone.map(v=>v*(.92+.14*s));
  r<.62?bit(S.bits,e,u,y,w,f-.12,1.15,c,BIT.glazed,s,3):bit(S.bits,e,u,y,w,1.12,1.15,c,BIT.open,s)}});
}
// ---- parts met first on Tole bi between Radostovets and Anosov
/** a tin roof of two slopes whose gable stands over the wall W, with a stone rim: eave and top over the floor, depth = how far it goes back, face = colour of the gable, back = the gable behind as well */
export function tinGable({S},W,{depth,eave,top,over=.5,color,face,rim=C('#d8cdb4'),back=true}={}){
 const L=W.L,m=L/2,n=Math.max(1,Math.round(depth/4)),d=(top-eave)/(m+over),q=1/Math.hypot(1,d),N=g=>[W.nz*g*d*q,q,-W.nx*g*d*q];
 for(let i=0;i<n;i++){const a=over-(depth+2*over)*i/n,b=over-(depth+2*over)*(i+1)/n,k=.9+.05*((i*7)%4),c=color.map(v=>v*k);
  S.met.quad(W.at(L+over,eave,a),W.at(L+over,eave,b),W.at(m,top,b),W.at(m,top,a),N(1),null,c);S.met.quad(W.at(-over,eave,b),W.at(-over,eave,a),W.at(m,top,a),W.at(m,top,b),N(-1),null,c.map(v=>v*.93))}
 for(const f of back?[1,-1]:[1]){const o=f>0?.03:-depth-.03,P=[[0,eave-.1],[L,eave-.1],[m,top-.15]].map(([u,h])=>W.at(f>0?u:L-u,h,o));S.trim.quad(...P,P[2],[W.nx*f,0,W.nz*f],null,face);
  for(const g of[-1,1]){const e=f>0?over:-depth-over,A=[W.at(m+g*(m+over),eave-.32,e),W.at(m,top-.32,e),W.at(m,top+.02,e),W.at(m+g*(m+over),eave+.02,e)];S.trim.quad(...(g*f>0?[A[1],A[0],A[3],A[2]]:A),[W.nx*f,0,W.nz*f],null,rim)}}
 for(const g of[-1,1])W.B(S.trim,g>0?L+over-.06:.06-over,eave-.16,-depth/2,.12,.32,depth+2*over,rim);
}
/** a traffic light that hangs under a beam or truss: h = its middle. Seen from u*g */
export function hungSignal(q,h=6.1,g=-1){
 if(!q)return;const S=q.S,K=[.02,.022,.024];q.rod(S.met,[0,0,h+.4],[0,0,h+1.1],.03,K);q.B(S.met,0,0,h,.24,1,.36,K,true);q.lens(g*.14,0,h,g);
}
// ---- parts met first on Tole bi between Baglanova and the Eastern bypass: the flyover with its bend
/** a row of round pillars under a beam across a bridge. P = [[x, z, height of the underside over the sea], …] in one line, r = radius, out = how far the beam goes past the last pillars */
export function pierRow(kit,P,{r=.7,out=1.1,color=C('#c2bfb6'),foot=C('#4d5052')}={}){
 const {S,X,Z,y}=kit,{quad}=tools(kit),a=P[0],b=P.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],place=streetObjects(kit,(x,z)=>[x,z],u);if(!kit.here((a[0]+b[0])/2,(a[1]+b[1])/2))return;
 for(const p of P){const q=place(p[0],p[1]);if(!q)continue;const h=p[2]-y(p[0],p[1]);turned(q,[[r+.08,-.4],[r+.08,.8]],foot,12);turned(q,[[r,.8],[r,h-.9]],color,12);q.post(0,0,r+.02)}
 const Q=[[a[0]-u[0]*out,a[1]-u[1]*out,a[2]],...P.slice(1,-1),[b[0]+u[0]*out,b[1]+u[1]*out,b[2]]],f=(p,o,d)=>[p[0]+n[0]*o-X,p[2]-d,p[1]+n[1]*o-Z];
 for(let i=0;i+1<Q.length;i++){const p=Q[i],q=Q[i+1];for(const g of[-1,1])quad(S.trim,f(p,g*.8,0),f(q,g*.8,0),f(q,g*.8,1),f(p,g*.8,1),[n[0]*g,0,n[1]*g],color);quad(S.trim,f(p,-.8,1),f(q,-.8,1),f(q,.8,1),f(p,.8,1),[0,-1,0],color.map(v=>v*.7))}
 for(const[p,g]of[[Q[0],-1],[Q.at(-1),1]])quad(S.trim,f(p,-.8,0),f(p,.8,0),f(p,.8,1),f(p,-.8,1),[u[0]*g,0,u[1]*g],color);
}
/** a yellow board with a black arrow on a short post at the outside of a bend, read by those who ride along +u; side 1 = the road turns to +v. base = height of the edge of the road over the ground there */
export function bendSign(q,{base=0,h=1.55,w=.72,side=1}={}){
 if(!q)return;const S=q.S;q.rod(S.met,[0,0,Math.min(-.1,base-.3)],[0,0,base+h],.035,STEEL);q.B(S.met,0,0,base+h,.04,w,w,C('#dfa21a'),true);
 for(const g of[-1,1])q.Q(S.met,[[-.03,-side*w*.28,base+h+g*w*.36],[-.03,-side*w*.02,base+h+g*w*.36],[-.03,side*w*.3,base+h],[-.03,side*w*.04,base+h]],[-1,0],DARK);
}
/** a mast at the nose where a side road leaves: a beam on two stays with a white board over each way, arrows and dark bars instead of names. Seen by those who ride along +u */
export function laneBoards(q,{h=7,reach=4.6,w=3.4}={}){
 if(!q)return;const S=q.S,post=[.6,.61,.6],white=[.7,.7,.68];q.B(S.met,0,0,h/2,.3,h+.2,.3,post,false);q.post(0,0,.24);q.rod(S.met,[0,-reach,h-.5],[0,reach,h-.5],.06,post);for(const g of[-1,1])q.rod(S.met,[0,0,h+.05],[0,g*reach*.75,h-.5],.02,post);
 for(const g of[-1,1]){const m=g*(reach-w/2),f=(P,c)=>q.Q(S.met,P.map(([a,b])=>[-.16,m+a,h-1.25+b]),[-1,0],c);q.B(S.met,-.08,m,h-1.25,.1,1.35,w,post,true);f([[-w/2+.04,-.63],[w/2-.04,-.63],[w/2-.04,.63],[-w/2+.04,.63]],white);
  const k=(P,c)=>q.Q(S.met,P.map(([a,b])=>[-.18,m+a,h-1.25+b]),[-1,0],c);
  for(const b of[-.33,.3]){const l=b>0?1.7:2.1,x=g<0?.2:-.35;k([[x-l/2,b-.1],[x+l/2,b-.1],[x+l/2,b+.1],[x-l/2,b+.1]],DARK);const e=g<0?-w/2+.35:w/2-.4;
   if(g<0){k([[e-.05,b-.2],[e+.05,b-.2],[e+.05,b+.05],[e-.05,b+.05]],DARK);k([[e-.15,b+.02],[e+.15,b+.02],[e,b+.23],[e,b+.23]],DARK)}else{k([[e-.2,b-.2],[e-.1,b-.24],[e+.12,b+.02],[e+.02,b+.08]],DARK);k([[e-.06,b+.17],[e+.17,b-.06],[e+.21,b+.22],[e+.21,b+.22]],DARK)}}}
}
// ---- parts met first on Tole bi between Sharipov and Muratbaev: the long five-storey slabs of shell stone of about 1970, screens of concrete honeycomb and piles of glazed loggias by turns
/** a screen of concrete honeycomb on a wall of walls(): u = its middle, from h0 to h1, w wide, r = size of a cell. holes = [[u from the middle, height, width, height]] where people cut windows into it; slats = height up to which its right half is upright slats; deep = false: flat, for walls behind trees */
export function honeyScreen({S},W,u,h0,h1,{w=6.4,r=.5,depth=.3,color=C('#b5a88e'),holes=[],slats=0,deep=true}={}){
 const N=[W.nx,0,W.nz],D=[0,-1,0],t=.05,dx=r*Math.sqrt(3),dy=r*1.5,cols=Math.floor(w/dx),rows=Math.floor((h1-h0-r*.5)/dy),x0=u-cols*dx/2,dark=color.map(v=>v*.55);
 const cut=(x,y)=>x<x0-.01||x>x0+cols*dx+.01||holes.some(o=>Math.abs(x-u-o[0])<o[2]/2+.1&&Math.abs(y-o[1])<o[3]/2+.1)||slats&&x>u&&y<slats;
 const edge=(ax,ay,bx,by)=>{if(cut((ax+bx)/2,(ay+by)/2))return;const l=Math.hypot(bx-ax,by-ay),p=-(by-ay)/l*t,q=(bx-ax)/l*t;
  S.trim.quad(W.at(ax-p,ay-q,depth),W.at(bx-p,by-q,depth),W.at(bx+p,by+q,depth),W.at(ax+p,ay+q,depth),N,null,color);
  if(deep)S.trim.quad(W.at(ax-p,ay-q,.02),W.at(bx-p,by-q,.02),W.at(bx-p,by-q,depth),W.at(ax-p,ay-q,depth),D,null,dark)};
 for(let j=0;j<rows;j++)for(let i=0;i<=cols;i++){const x=x0+(i+.5+(j%2?.5:0))*dx,y=h0+r+j*dy,p=k=>[x+Math.cos((k*60-90)*Math.PI/180)*r,y+Math.sin((k*60-90)*Math.PI/180)*r];
  /* from left to right, so that the face below looks down */edge(...p(5),...p(0));edge(...p(0),...p(1));edge(...p(1),...p(2))}
 if(slats)for(let k=1;k<=5;k++)W.B(S.trim,u+k*w/11,(h0+slats)/2,depth/2,.1,slats-h0,depth,color);
 for(const e of[-1,1])W.B(S.trim,u+e*(cols*dx/2+.06),(h0+h1)/2,depth/2,.1,h1-h0,depth,color);
 for(const[,y,,H]of holes)if(H>1.9)W.B(S.trim,u,y-H/2-.1,depth/2,cols*dx,.1,depth,color);
}
/** loggias one over the other, w wide, u = their middle: a parapet of stone slabs to every floor, above it what the tenants built, windows in white frames, boards of siding, a box of cold air here and there; a sheet of dark tin over the last. h0 = the lowest slab, fh = height of a floor */
export function loggiaStack(kit,W,u,w,{h0=4,floors=4,fh=3.1,depth=1.2,rail=1.05,color=C('#c4b699'),cell=1.55,seed=0,roof=C('#4d4a47')}={}){
 const {S}=kit,N=[W.nx,0,W.nz],T=[W.nz,0,-W.nx],F=[0,0,1,0,1,1,0,1],h=(i,j)=>hash(seed+i*3.5+u,j*7.5+w,71),SIDE=['#b9ab90','#a4967d','#cfc8b8','#8d7a62'].map(C),n=Math.max(1,Math.round((w-.2)/cell)),d=(w-.2)/n;
 for(let j=0;j<floors;j++){const y=h0+j*fh,a=y+rail,b=y+fh-.16,tone=.88+.2*h(j,1);
  W.B(S.trim,u,y+rail/2-.08,depth/2,w,rail+.16,depth,color.map(v=>v*tone));W.B(S.trim,u,(a+b)/2,(depth-.1)/2,w-.08,b-a+.16,depth-.1,SIDE[h(j,2)*4|0]);
  W.B(S.trim,u,y-.12,depth/2,w+.06,.12,depth+.05,color.map(v=>v*.6));
  for(let i=0;i<n;i++){const x=u-w/2+.1+i*d,q=h(i+9,j+3);if(q>.8)continue;const g=.75+.5*h(i,j+20),c=[.085*g,.105*g,.125*g];S.gl.quad(W.at(x+.05,a+.06,depth-.07),W.at(x+d-.05,a+.06,depth-.07),W.at(x+d-.05,b,depth-.07),W.at(x+.05,b,depth-.07),N,F,c)}
  for(const e of[-1,1]){if(h(e+5,j+30)>.7)continue;const x=u+e*(w/2-.01),[p,q]=e>0?[depth-.15,.2]:[.2,depth-.15];S.gl.quad(W.at(x,a+.06,p),W.at(x,a+.06,q),W.at(x,b,q),W.at(x,b,p),T.map(v=>v*e),F,[.08,.1,.12])}
  if(h(j,40)<.6){const x=u+(h(j,41)-.5)*(w-1.4);W.B(S.met,x,y+rail-.42,depth+.17,.82,.56,.3,[.5,.5,.48])}}
 W.B(S.met,u,h0+floors*fh+.02,depth/2+.1,w+.36,.1,depth+.4,roof);
}
/** the way down to an underpass: slabs of cream metal, a leaning portal at the open end, a flat roof over the stairs. q = its middle, g = 1 when the stairs go down towards +u. Solid only with a fence of kind 5 round it */
export function underpassHall(q,{l=7,w=3.4,h=2.8,g=1,color=C('#cfc4a6'),seam=C('#8f8468')}={}){
 if(!q)return;const S=q.S,u=v=>v*g;
 for(const e of[-1,1]){q.B(S.trim,0,e*w/2,h/2-.1,l,h+.2,.2,color,false);for(let k=1;k<5;k++)q.B(S.trim,0,e*(w/2+.105),k*h/5,l-.06,.03,.02,seam);
  const v=e*(w/2+.16),f=y=>[-l/2-1.3+y*.42,-l/2+.3+y*.3];for(let i=0;i<8;i++){const a=i*(h+.5)/8,b=a+(h+.5)/8-.03,[p,r]=f(a),[s,t]=f(b);for(const o of[1,-1])q.Q(S.trim,[[u(p),v+o*.05,a],[u(r),v+o*.05,a],[u(t),v+o*.05,b],[u(s),v+o*.05,b]],[0,o],color)}
  const[p]=f(0),[s]=f(h+.5);q.Q(S.trim,[[u(p),v-.05,0],[u(p),v+.05,0],[u(s),v+.05,h+.5],[u(s),v-.05,h+.5]],[-g,0],seam)}
 q.B(S.trim,0,0,h+.25,l+.7,.5,w+.6,color);q.B(S.trim,u(l/2-.1),0,h/2,.2,h,w,color,false);
 q.Q(S.met,[[u(-l/2+.2),-w/2+.1,.03],[u(l/2-.2),-w/2+.1,.03],[u(l/2-.2),w/2-.1,.03],[u(-l/2+.2),w/2-.1,.03]],[0,0,1],[.03,.036,.042]);
 for(let k=0;k<5;k++)q.B(S.trim,u(-l/2+.4+k*.34),0,.05-k*.006,.3,.03,w-.24,C('#a5a49e').map(v=>v*(1-k*.17)),false);
 q.rod(S.met,[u(-l/2-.3),0,.95],[u(l/2-1),0,.35],.03,STEEL);q.rod(S.met,[u(-l/2-.3),0,-.1],[u(-l/2-.3),0,.95],.03,STEEL);q.post(u(-l/2-.3),0,.08);
}
// ---- parts met first on Tole bi between Kaldayakov and Kairbekov: before a school
/** what is painted on a board that stands across the street at q and looks to u*g: f(points [to the right for the reader, up], colour, layer), text(words, middle, height of the middle, size, colour, layer) */
function boardFace(q,g,front=.04){
 const m=q.S.met,f=(P,c,o=0)=>{const K=P.length<4?[...P,P.at(-1)]:P;q.Q(m,K.map(([a,h])=>[g*(front+.012*o),-a*g,h]),[g,0],c)};
 const text=(s,x,h,size,c,o=2)=>letters({q:1,quad:(_,...P)=>{if(P.every(p=>p[2]===P[0][2]&&p[2]>0))f(P.map(p=>[p[0],p[1]]),c,o)}},m,s.replaceAll('0','О')/* the letters have no nought */,x,h-size/2,size,{align:.5,d:.02,w:size*.6});
 /** a child that runs, s high, its feet at (x, h) */
 const child=(x,h,s,c,o=2)=>{const p=(a,b)=>[x+a*s,h+b*s];f([p(-.02,.8),p(.18,.8),p(.18,1),p(-.02,1)],c,o);f([p(-.16,.4),p(.06,.36),p(.14,.76),p(-.06,.78)],c,o);f([p(.04,.66),p(.34,.5),p(.36,.58),p(.1,.76)],c,o);f([p(-.04,.62),p(-.3,.6),p(-.3,.68),p(-.04,.74)],c,o);f([p(-.06,.38),p(.06,.36),p(.3,.16),p(.22,.1)],c,o);f([p(-.16,.42),p(-.04,.38),p(-.26,0),p(-.36,.04)],c,o)};
 return{f,text,child};
}
/** the tall yellow board before a school on two legs: children in a red triangle, 100 m, two languages; limit: a round 40 below instead of the distance. Seen from u*g */
export function childrenBoard(q,{g=-1,limit=0,foot=2.15}={}){
 if(!q)return;const S=q.S,Y=C('#e8ad12'),red=C('#b3201f'),w=1.15,h=1.95,t=foot+h/2,{f,text,child}=boardFace(q,g);
 for(const s of[-1,1]){q.rod(S.met,[-g*.02,s*w*.36,-.2],[-g*.02,s*w*.36,t],.035,STEEL);q.post(0,s*w*.36,.08)}
 q.B(S.met,0,0,t,.07,h,w,Y,true);q.B(S.met,-g*.03,0,t,.04,h-.04,w-.04,[.36,.37,.37],true);
 text('БАЛАЛАР',0,foot+h-.16,.15,DARK);const b=foot+h-1.05;f([[-.42,b],[.42,b],[0,b+.74]],red,1);f([[-.3,b+.07],[.3,b+.07],[0,b+.6]],WHITE,2);child(-.09,b+.1,.27,DARK,3);child(.12,b+.1,.25,DARK,3);
 if(limit){for(const[r,c,o]of[[.3,red,1],[.23,WHITE,2]])for(let k=0;k<10;k++){const p=a=>[Math.cos(a*Math.PI/5)*r,foot+.46+Math.sin(a*Math.PI/5)*r];f([[0,foot+.46],p(k),p(k+1)],c,o)}text(String(limit),0,foot+.46,.22,DARK,3)}
 else{f([[-.32,foot+.46],[.32,foot+.46],[.32,foot+.74],[-.32,foot+.74]],WHITE,1);text('100 М',0,foot+.6,.15,DARK)}
 if(!limit)text('ДЕТИ',0,foot+.24,.18,DARK);
}
/** the pale light box that hangs over the lanes before a school: q = its middle on the ground, h = its lower side, w = its width across the street; the beam is a cameraPortal. The same on both faces */
export function childrenBanner(q,{h=5.55,w=3.7}={}){
 if(!q)return;const S=q.S;q.B(S.met,0,0,h+.5,.2,1,w,[.42,.43,.43],true);for(const s of[-1,1])q.rod(S.met,[0,s*w*.32,h+.95],[0,s*w*.32,h+1.35],.03,STEEL);
 for(const g of[-1,1]){const{f,text,child}=boardFace(q,g,.105),e=w/2-.08;f([[-e,h+.07],[e,h+.07],[e,h+.93],[-e,h+.93]],WHITE);for(const x of[-.85,0,.85])child(x,h+.27,.48,C('#c02420'));text('БАЛАЛАР',0,h+.83,.11,DARK);text('ДЕТИ',0,h+.17,.11,DARK);for(const x of[-1.5,1.5])text('!',x,h+.5,.42,C('#c02420'))}
}
/** a fence of profiled sheets along b from a0 to a1, h high: no two sheets of one tone, some a hand lower. place = streetObjects(…); ribs: lying ribs on the side of the street (side = 1 when the street lies on the side of +v) */
export function tinFence(place,a0,a1,b,{h=2.1,color=C('#a9aba8'),side=1,sheet=2.4,seed=0}={}){
 const n=Math.max(1,Math.round((a1-a0)/sheet)),l=(a1-a0)/n;
 for(let i=0;i<n;i++){const q=place(a0+(i+.5)*l,b);if(!q)continue;const r=k=>{const s=Math.sin((i+seed*17)*12.99+k*78.2)*43758.5;return s-Math.floor(s)},c=color.map(v=>v*(.8+.32*r(1))),t=h-(r(2)<.25?.18:0);
  q.B(q.S.trim,0,0,t/2-.1,l+.01,t+.2,.05,c,false);for(let k=0;k<4;k++)q.B(q.S.trim,0,side*.035,.3+k*(t-.45)/3,l,.13,.04,c.map(v=>v*1.16),true);q.B(q.S.met,-l/2,-side*.06,t/2,.07,t+.1,.07,c.map(v=>v*.5),false)}
}
/** a lit poster in a dark frame on one leg, two faces along the street: 1.3 by 1.9 m */
export function lightPoster(q,{color=C('#7c4aa0'),pale=C('#d8d3c6'),word='КОНЦЕРТ'}={}){
 if(!q)return;const S=q.S,K=[.035,.037,.04];q.B(S.met,0,0,.4,.14,1,.4,K,false);q.B(S.met,0,0,1.8,.2,2.1,1.4,K,true);q.post(0,0,.3);
 for(const g of[-1,1]){const{f,text}=boardFace(q,g,.105);f([[-.6,.87],[.6,.87],[.6,2.73],[-.6,2.73]],pale);f([[-.46,1.2],[.46,1.2],[.46,2.2],[-.46,2.2]],color,1);f([[-.2,1.2],[.24,1.2],[.12,1.95],[-.06,1.95]],color.map(v=>v*.35),2);text(word,0,2.46,.15,DARK);text('2026',0,1.03,.12,DARK)}
}
// ---- parts met first on Tole bi between Surikov lane and Utegen Batyr street
/** the column of prices of a filling station: lines of dark figures panels on a coloured slab, both faces along u, w wide across the street. No trade mark */
export function priceStele(q,{h=7.4,w=1.7,color=C('#23479a'),rows=6}={}){
 if(!q)return;const S=q.S,pale=[.6,.61,.6];q.B(S.trim,0,0,.1,.9,.5,w+.5,[.33,.32,.3]);q.B(S.met,0,0,h/2+.2,.42,h,w,color);q.post(0,0,w/2);
 for(const g of[-1,1]){q.B(S.met,g*.22,0,h-.75,.03,.9,w-.2,pale,true);for(let i=0;i<rows;i++){const y=h-1.75-i*.62;q.B(S.met,g*.22,0,y,.03,.5,w-.16,color.map(v=>v*1.7),true);q.B(S.met,g*.24,-g*w*.2,y,.03,.34,w*.42,DARK,true)}q.B(S.met,g*.22,0,1.1,.03,.7,w*.6,pale,true)}
}
// ---- parts met first on Tole bi between Anosov and Turgut Ozal
/** the long front of a nine-storey slab of about 1985: columns of loggias under round heads in white panels, brick-red and pale parapets by turns. step = metres from column to column, w = width of a loggia. Give the house `balconies:false` */
export function archSlab(kit,W,{lv=9,h=29.4,step=6.7,w=2.9,from=1,white=C('#cfcabd'),red=C('#8f4a3c'),pale=C('#b9b2a4')}={}){
 if(!W)return;const {S}=kit,n=Math.floor((W.L-1.2)/step),x=i=>(W.L-(n-1)*step)/2+i*step,N=[W.nx,0,W.nz],top=h-.35,y=top-1.35,r=w/2;
 for(const[k,tone]of[[0,red],[1,pale]])towerFront(kit,W,{lv,h,from,tone,balconies:Array.from({length:n},(_,i)=>i).filter(i=>i%2===k).map(i=>[x(i),w])});
 for(let i=0;i<n;i++){const u=x(i);for(const g of[-1,1])W.B(S.trim,u+g*(r+.22),h/2,.62,.4,h-.5,1.24,white);W.B(S.trim,u,top+.1,.62,w+.86,.42,1.26,white);
  for(let k=0;k<6;k++){const p=t=>[u-Math.cos(t*Math.PI/6)*r,y+Math.sin(t*Math.PI/6)*1.2],[a,b]=[p(k),p(k+1)];S.trim.quad(W.at(a[0],a[1],1.2),W.at(b[0],b[1],1.2),W.at(b[0],top,1.2),W.at(a[0],top,1.2),N,null,white)}}
}
/** a roller shutter pulled down before a door or a window: u its middle, w wide, from the ground to h */
export function rollShutter({S},W,u,w,h=2.7,color=[.42,.43,.42],o=.1){
 W.B(S.met,u,h/2,o/2,w,h,o,color);W.B(S.met,u,h+.12,.12,w+.14,.3,.24,color.map(v=>v*.8));for(let y=.25;y<h;y+=.27)W.B(S.met,u,y,o+.008,w-.06,.03,.016,color.map(v=>v*.55));
}

// ---- parts met first on Abai avenue between Nazarbaev and Abylai Khan
/** the stairs down to an underpass under a flat cover of milky panels, as at the crossings of Abylai Khan avenue. p = its middle, U = the way from the closed low end to the open high end, l by w the hole in metres.
 *  Put `pit` into inlay as [null, pit] and into shut, `rim` into fences (parapets on three sides), `apron` into clear, and call draw(kit) */
export function stairCover(p,U,l=9,w=4,{deep=2.7,stone=C('#7d5a4c'),tile=C('#a39c90')}={}){
 const at=(u,v)=>r2([p[0]+U[0]*u-U[1]*v,p[1]+U[1]*u+U[0]*v]),box=(d,e=d)=>[at(-l/2-d,-w/2-d),at(l/2+e,-w/2-d),at(l/2+e,w/2+d),at(-l/2-d,w/2+d)],pit=box(0);
 return{pit,apron:box(1.1,2.5),rim:{kind:5,h:1.1,P:[at(l/2,-w/2-.2),at(-l/2-.2,-w/2-.2),at(-l/2-.2,w/2+.2),at(l/2,w/2+.2)]},draw(kit){
  if(!kit.here(...p))return;const{S,X,Z,y,rod}=kit,{quad}=tools(kit),Y=y(...p),W=(u,v,h)=>{const q=at(u,v);return[q[0]-X,Y+h,q[1]-Z]},g=(u,v)=>y(...at(u,v))-Y,D=(u,v,h=0)=>[U[0]*u-U[1]*v,h,U[1]*u+U[0]*v],face=(m,P,n,c)=>quad(m,...P.map(q=>W(...q)),D(...n),c),a=l/2,b=w/2,k=v=>c=>c.map(q=>q*v);
  // the hole: steps of 16 cm down from the open end, a floor, walls of tiles, the dark way under the road
  const n=Math.round(deep/.16),run=.32,rise=deep/n,top=g(a,0);for(let i=0;i<n;i++){const u=a-i*run,h=top-i*rise,s=.95-.5*i/n;face(S.trim,[[u,-b,h],[u,b,h],[u,b,h-rise],[u,-b,h-rise]],[-1,0],k(s*.8)(tile));face(S.trim,[[u,-b,h-rise],[u,b,h-rise],[u-run,b,h-rise],[u-run,-b,h-rise]],[0,0,1],k(s)(tile))}
  const e=a-n*run;face(S.trim,[[e,-b,top-deep],[e,b,top-deep],[-a,b,top-deep],[-a,-b,top-deep]],[0,0,1],k(.4)(tile));
  for(const s of[-1,1])for(let i=0;i<4;i++){const u0=a-l*i/4,u1=a-l*(i+1)/4;for(const[h0,h1,c]of[[-1.2,0,.75],[-deep-.1,-1.2,.45]])face(S.trim,[[u0,s*b,h0?top+h0:0],[u1,s*b,h0?top+h0:0],[u1,s*b,h1?top+h1:g(u1,s*b)+.02],[u0,s*b,h1?top+h1:g(u0,s*b)+.02]],[0,-s],k(c)(tile))}
  face(S.trim,[[-a,-b,top-deep],[-a,b,top-deep],[-a,b,g(-a,b)+.02],[-a,-b,g(-a,-b)+.02]],[1,0],k(.5)(tile));face(S.trim,[[-a+.03,-b+.35,top-deep],[-a+.03,b-.35,top-deep],[-a+.03,b-.35,top-.45],[-a+.03,-b+.35,top-.45]],[1,0],DARK);
  // parapets of brown stone with a pale coping and a steel rail, each piece on its own ground
  const wall=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),m=Math.max(1,Math.round(L/2.4)),t=D((u1-u0)/L,(v1-v0)/L);for(let i=0;i<m;i++){const f=(i+.5)/m,u=u0+(u1-u0)*f,v=v0+(v1-v0)*f,h=g(u,v),s=.92+.16*kit.hash(u*3+p[0],v*3,97);boxAt(S.trim,...W(u,v,h+.35),t[0],t[2],L/m-.015,1.1,.3,stone.map(c=>c*s),true);boxAt(S.trim,...W(u,v,h+.94),t[0],t[2],L/m,.08,.38,[.33,.3,.27],true);rod(S.met,W(u,v,h+.95),W(u,v,h+1.3),.022,STEEL)}
   rod(S.met,W(u0,v0,g(u0,v0)+1.3),W(u1,v1,g(u1,v1)+1.3),.032,[.5,.51,.52])};
  for(const s of[-1,1])wall(a,s*(b+.17),-a-.32,s*(b+.17));wall(-a-.17,-b-.32,-a-.17,b+.32);
  // the cover: low at the closed end, high at the open one; steel ribs, white struts like a V
  const A=a+.5,B=b+.55,H=u=>2.5+(u+A)/(2*A)*1.6,R=[[-A,-B],[A,-B],[A,B],[-A,B]].map(([u,v])=>[u,v,H(u)]),milk=[.47,.5,.49];face(S.trim,R,[-.18,0,1],milk);face(S.trim,R.map(([u,v,h])=>[u,v,h-.2]),[.18,0,-1],milk.map(c=>c*.6));
  R.forEach(([u,v,h],i)=>{const[u1,v1,h1]=R[(i+1)%4];face(S.met,[[u,v,h-.2],[u1,v1,h1-.2],[u1,v1,h1],[u,v,h]],[(u+u1)/(2*A),(v+v1)/(2*B)],[.55,.55,.53])});
  for(let i=0;i<=6;i++){const u=-A+2*A*i/6;rod(S.met,W(u,-B,H(u)+.03),W(u,B,H(u)+.03),.04,[.55,.55,.53])}
  for(const s of[-1,1])for(let i=0;i<3;i++){const u=(i-1)*l*.33,h=g(u,s*b)+.95;for(const o of[-1,1]){const q=u+o*l*.14;rod(S.met,W(u,s*(b+.17),h),W(q,s*(b+.3),H(q)-.18),.045,WHITE)}}}};
}

// ---- parts met first on Karasai Batyr between Zenkov and Valikhanov
/** loggias that go round a corner of a tower: P = points of the wall in the city from left to right as seen from outside, h = a point inside the house. A pale parapet, glass over it and a slab to each of the floors, `out` metres before the wall; h0 = the lowest slab */
export function bentLoggias(kit,h,P,{floors=11,h0=3.9,fh=3.16,out=.85,rail=1.05,color=C('#d6d3cb'),glass=[.085,.1,.115]}={}){
 const {S,X,Z}=kit,E=walls(kit,{}).floor(h[0]-X,h[1]-Z);if(!E)return;
 const n=P.length,D=P.slice(1).map((p,i)=>{const x=p[0]-P[i][0],z=p[1]-P[i][1],l=Math.hypot(x,z)||1;return[-z/l,x/l,l]});
 const O=P.map((p,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(n-2,i)],x=a[0]+b[0],z=a[1]+b[1],l=Math.hypot(x,z)||1,k=out/Math.max(.6,l/2);return[p[0]+x/l*k,p[1]+z/l*k]});
 const at=(p,y)=>{const x=p[0]-X,z=p[1]-Z;return[x,E.a+E.gx*x+E.gz*z+y,z]},face=(m,a,b,y0,y1,N,uv,c)=>m.quad(at(a,y0),at(b,y0),at(b,y1),at(a,y1),N,uv,c);
 const side=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z)||1;return[-z/l,0,x/l]},runs=[[P[0],O[0]],...O.slice(1).map((q,i)=>[O[i],q]),[O[n-1],P[n-1]]];
 for(let j=0;j<floors;j++){const y=h0+j*fh,t=.9+.16*hash(j*3+P[0][0],P[0][1],71),c=color.map(v=>v*t);
  runs.forEach(([a,b],i)=>{const N=side(a,b),g=.75+.5*hash(i*5+P[0][0],j*7+P[0][1],72);face(S.trim,a,b,y-.2,y+rail,N,null,c);face(S.gl,a,b,y+rail,y+fh-.2,N,[0,0,1,0,1,1,0,1],glass.map(v=>v*g))});
  if(j===floors-1)runs.forEach(([a,b])=>face(S.trim,a,b,y+fh-.2,y+fh+.12,side(a,b),null,c));
  for(let i=0;i+1<n;i++){S.trim.quad(at(P[i],y-.2),at(P[i+1],y-.2),at(O[i+1],y-.2),at(O[i],y-.2),[0,-1,0],null,c.map(v=>v*.6));if(j===floors-1)S.trim.quad(at(O[i],y+fh+.12),at(O[i+1],y+fh+.12),at(P[i+1],y+fh+.12),at(P[i],y+fh+.12),[0,1,0],null,c)}}
}
/** a soft run of dirt or damp on a wall, on the slab sheet: u centre, heights h0..h1, w wide, c wall colour (linear), dirt 0..255 at the top and at the foot; uv stay in one slab, so there are no joints */
export function wallStain({S},W,u,h0,h1,w,c,dTop=20,dBot=120,o=.012){
 if(!S.slab)return;
 const k=c.map(v=>v*255),P=[W.at(u-w/2,h0,o),W.at(u+w/2,h0,o),W.at(u+w/2,h1,o),W.at(u-w/2,h1,o)];
 S.slab.face(P,[W.nx,0,W.nz],[[...k,dBot],[...k,dBot],[...k,dTop],[...k,dTop]],[[.3,.1],[.3,.1],[.3,.1],[.3,.1]]);
}
/** the box of a guard beside a barrier: walls, a window to every side, a roof of four slopes. Solid only with a fence of kind 5 */
export function guardBooth(q,{size=2,h=2.45,wall=C('#94645a'),roof=C('#9a4030')}={}){
 if(!q)return;const S=q.S,r=size/2,e=r+.38,t=h+size*.42,s=1/Math.hypot(e,t-h),W=typeof wall==='string'?C(wall):wall,Rf=typeof roof==='string'?C(roof):roof;
 const pl=W.map(v=>v*.5+.02);q.B(S.trim,0,0,.18,size+.06,.44,size+.06,pl,false);
 // the walls are slabs: seams, speck and dirt come with the material; the fourth colour is the dirt, heavier at the foot
 if(S.slab)for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=(k,o,y)=>[u*o-v*k,v*o+u*k,y],at=(k,o,y)=>{const a=p(k,o,y);return q.p(a[0],a[1],a[2])},g=.9+.16*hash(u*3+size,v*5+h,81),c=W.map(x=>Math.round(Math.min(1,x*g)*255));
  S.slab.face([at(-r,r,.05),at(r,r,.05),at(r,r,h),at(-r,r,h)],q.dir(u,v),[[...c,150],[...c,150],[...c,30],[...c,30]],[[r*2*v+1,.02],[r*2*v+1+r*2,.02],[r*2*v+1+r*2,.02+h],[r*2*v+1,.02+h]])}
 else q.B(S.trim,0,0,h/2+.02,size,h+.04,size,W,false);
 q.B(S.trim,0,0,h+.02,e*2,.14,e*2,Rf.map(v=>v*.6),true);
 for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const w=r*.62,p=(k,o,y)=>[u*o-v*k,v*o+u*k,y];
  q.Q(S.met,[p(-w-.07,r+.012,1),p(w+.07,r+.012,1),p(w+.07,r+.012,2.05),p(-w-.07,r+.012,2.05)],[u,v],WHITE);q.Q(S.gl,[p(-w,r+.024,1.07),p(w,r+.024,1.07),p(w,r+.024,1.98),p(-w,r+.024,1.98)],[u,v],[.05,.065,.07]);
  q.Q(S.trim,[p(-e,e,h+.08),p(e,e,h+.08),p(0,0,t),p(0,0,t)],[u*(t-h)*s,v*(t-h)*s,e*s],Rf.map(c=>c*(u?1:.9)))}
}
/** a fence of stone pillars with iron bars between them on a low foot, from a to b in the city; every second pillar carries a white ball of light. Solid only with a fence of kind 5 on the same line */
export function pillarFence(kit,a,b,{step=3.3,h=1.7,w=.52,foot=.35,iron=1.25,stone=C('#c2b390'),base=C('#94645a'),balls=true}={}){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),U=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=Math.max(1,Math.round(L/step)),d=L/n,place=streetObjects(kit,t=>[a[0]+U[0]*t,a[1]+U[1]*t],U),K=[.025,.027,.03],bc=Array.isArray(base)?base:C(base),S=kit.S,hw=.17;
 for(let i=0;i<=n;i++){const q=place(i*d,0);if(!q)continue;const m=q.S.trim,t=stone.map(v=>v*(.9+.2*hash(i,a[0],73)));q.B(m,0,0,h/2-.1,w,h+.2,w,t,false);q.B(m,0,0,h+.05,w+.14,.1,w+.14,stone,true);if(balls&&i%2)globe(q,h+.32,.2);
  if(i===n)continue;
  // the foot is a low stone kerb: slabs with joints and dirt instead of a flat red board
  const u0=w/2,u1=d-w/2,uu=a[0]+i*d;
  if(S.slab){for(const g of[1,-1]){const s0=g>0?u0:u1,s1=g>0?u1:u0,cf=bc.map((v,j)=>Math.round(v*255*(.92+.14*hash(i*d,a[j],78)))),bD=125+Math.round(40*hash(i*d,a[0],76)),tD=30+Math.round(20*hash(i*d,a[1],77));
   S.slab.face([q.p(s0,g*hw,-.05),q.p(s1,g*hw,-.05),q.p(s1,g*hw,foot),q.p(s0,g*hw,foot)],q.dir(0,g),[[...cf,bD],[...cf,bD],[...cf,tD],[...cf,tD]],[[uu+g*4,.12],[uu+g*4+s1-s0,.12],[uu+g*4+s1-s0,.12+foot],[uu+g*4,.12+foot]])}
   const ct=bc.map((v,j)=>Math.round(v*255*(1+.06*hash(i,a[j],79))));S.slab.face([q.p(u0,hw,foot),q.p(u1,hw,foot),q.p(u1,-hw,foot),q.p(u0,-hw,foot)],[0,1,0],[[...ct,55],[...ct,55],[...ct,55],[...ct,55]],[[uu,0],[uu+u1-u0,0],[uu+u1-u0,.34],[uu,.34]])}
  else q.B(m,d/2,0,foot/2-.1,d-w,foot+.2,.34,base,false);
  const g=q.S.met;for(const y of[foot+.1,iron-.06])q.rod(g,[w/2,0,y],[d-w/2,0,y],.022,K);
  kit.bars.quad(q.p(w/2,0,foot+.1),q.p(d-w/2,0,foot+.1),q.p(d-w/2,0,iron-.06),q.p(w/2,0,iron-.06),q.dir(0,1),[0,0,d-w,0,d-w,1,0,1],K)}
}
/** joints between the panels of an old block of flats, mended by hand: no two of one width, some missing, drips under them. They lie where the shader has its floors and the piers between the windows.
 *  lv, h = storeys and height of the house, c = colour, some 0..1 = how many of them, k = seed */
export function panelJoints({S},W,lv,h,c,some=.8,k=0){
 const [n,bw]=bays(0,W.L),fh=(h-1)/lv,top=.7+lv*fh,R=(i,q)=>{const s=Math.sin(i*12.9898+q*78.233)*43758.5453;return s-Math.floor(s)};
 const band=(u0,u1,h0,h1,g)=>S.trim.quad(W.at(u0,h0,.025),W.at(u1,h0,.025),W.at(u1,h1,.025),W.at(u0,h1,.025),[W.nx,0,W.nz],null,c.map(v=>v*g));
 for(let l=0;l<lv;l++){const y=.7+l*fh;
  for(let i=0;i<n;i++){const q=R(i+l*41,k+7),w=.035+q*.05;if(R(i+l*41,k)<some)band(.45+i*bw,.45+(i+1)*bw,y-w,y+w,.82+.3*q)}
  for(let i=0;i<=n;i++){const q=R(i+l*41,k+17),w=.03+q*.05,u=Math.max(.1,Math.min(W.L-.1,.45+i*bw));if(R(i+l*41,k+13)>=some)continue;
   band(u-w,u+w,y+w,Math.min(top,y+fh*(q>.8?.55:1)),.8+.3*q);const d=Math.min(W.L-.06-u,.16+.2*R(i,k+l));if(q>.45&&l&&d>.1)band(u+d,u+d+.05,y-.35-q*.6,y-.09,.8+.3*q)}}
}
/** a round hole in a wall, such as the vents of the loft under a gable: eight corners in three flat pieces */
export const roundHole=({S},W,u,h,r,c=[.035,.036,.04])=>{const p=k=>W.at(u+Math.cos((k+.5)*Math.PI/4)*r,h+Math.sin((k+.5)*Math.PI/4)*r,.03);for(const q of[[4,7,0,3],[4,5,6,7],[3,0,1,2]])S.trim.quad(...q.map(p),[W.nx,0,W.nz],null,c)};
// ---- parts met first on Abai avenue between Altynsarin and Yantarnaya
/** the railing in the middle of Abai avenue: black posts and rails, a gilded lyre in every third of a metre, from a to b in the city. Solid only with a fence of kind 5 on the same line */
export function goldFence(kit,a,b,{h=1.05,step=2.5,iron=[.022,.023,.025],gold=C('#c9a04e')}={}){
 const{S,X,Z,here,y,box}=kit,{quad}=tools(kit),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/step)),d=L/n,tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,K=[-tz,0,tx],J=[tz,0,-tx];
 for(let i=0;i<=n;i++){const x=a[0]+tx*d*i,z=a[1]+tz*d*i;if(!here(x,z))continue;const Y=y(x,z),e=(y(x+tx*d,z+tz*d)-Y)/d,p=(u,v)=>[x-X+tx*u,Y+v+e*u,z-Z+tz*u];
  box(S.met,...p(0,h/2),tx,tz,.09,h+.22,.09,iron);if(i===n)continue;
  // rails and lyres are flat strips with two faces: four sides of a bar as thin as a finger nobody sees
  const strip=(u0,v0,u1,v1,w,up,c)=>{const o=up?[w,0]:[0,w],P=[p(u0,v0),p(u0+o[0],v0+o[1]),p(u1+o[0],v1+o[1]),p(u1,v1)];quad(S.met,...P,K,c);quad(S.met,...P,J,c)};
  for(const v of[.12,h-.24,h-.05])strip(0,v,d,v,.045,false,iron);
  for(let k=0,m=Math.round(d/.36);k<m;k++){const u=(k+.5)*d/m-.03,c=gold.map(v=>v*(.75+.45*kit.hash(i*7+a[0],k,72)));strip(u-.1,.16,u+.08,.5,.06,true,c);strip(u+.08,.5,u-.07,h-.24,.06,true,c)}}
}
/** a way down to the metro of 2022 under a wedge of green glass, l long and w wide: its high end looks to u*g between two orange pillars, its low end lies near the ground. q = its middle. Solid only with fences of kind 5 */
export function metroPavilion(q,{l=17,w=7.6,high=5,low=2.3,g=-1,orange=C('#d98a1c')}={}){
 if(!q)return;const S=q.S,GL=[.045,.24,.27],ROOF=[.12,.3,.33],BEAM=[.1,.105,.11],p=(t,v,h)=>[t*g,v,h];// t runs from the low end -l/2 to the high end l/2
 const T=t=>low+(high-low)*(t+l/2)/l,n=Math.round(l/2.8);
 for(const s of[-1,1]){q.B(S.trim,0,s*w/2,.28,l,.6,.34,C('#8f8b83'));
  for(let i=0;i<n;i++){const a=-l/2+l*i/n,b=a+l/n,m=.9+.2*(i%2);for(const k of[1,-1])q.Q(S.gl,[p(a,s*w/2,.58),p(b,s*w/2,.58),p(b,s*w/2,T(b)),p(a,s*w/2,T(a))],[0,s*k,0],GL.map(v=>v*m*(k<0?.6:1)));q.rod(S.met,p(a,s*(w/2-.12),.5),p(a,s*(w/2-.12),T(a)),.05,BEAM)}
  q.rod(S.met,p(-l/2,s*w/2,T(-l/2)-.12),p(l/2+1.4,s*w/2,T(l/2+1.4)-.12),.08,BEAM)}
 // the roof of overlapping panes runs out over the entrance
 const m=n+1,R=l+2.1;for(let i=0;i<m;i++){const a=-l/2-.5+R*i/m,b=a+R/m+.12,o=.04*(i%2);for(const k of[1,-1])q.Q(S.gl,[p(a,-w/2-.5,T(a)+o),p(b,-w/2-.5,T(b)+o),p(b,w/2+.5,T(b)+o),p(a,w/2+.5,T(a)+o)],[0,0,k],ROOF.map(v=>v*(k<0?.5:.9+.2*(i%2))));q.rod(S.met,p(a+.3,-w/2-.3,T(a+.3)-.1),p(a+.3,w/2+.3,T(a+.3)-.1),.06,BEAM)}
 q.Q(S.gl,[p(-l/2,-w/2,.5),p(-l/2,w/2,.5),p(-l/2,w/2,low),p(-l/2,-w/2,low)],[-g,0,0],GL);
 // the front: pillars in orange plates, a grey lintel, glass doors, glass up to the roof
 const f=(l/2-.5)*g;for(const s of[-1,1]){q.B(S.met,f,s*(w/2-.45),1.75,1.3,3.5,1.15,orange);for(const h of[.95,1.8,2.65])q.B(S.met,f,s*(w/2-.45),h,1.32,.03,1.17,orange.map(v=>v*.45));q.B(S.trim,f,s*(w/2-.45),.12,1.4,.26,1.25,[.12,.1,.09])}
 const i=w-2;q.B(S.met,f,0,2.85,.5,.5,i,C('#9a9c9b'));q.Q(S.gl,[[f,-i/2,3.1],[f,i/2,3.1],[f,i/2,high-.25],[f,-i/2,high-.25]],[g,0,0],GL);
 for(let k=0;k<4;k++){const a=-i/2+i*k/4;q.Q(S.gl,[[f,a+.06,.1],[f,a+i/4-.06,.1],[f,a+i/4-.06,2.55],[f,a+.06,2.55]],[g,0,0],[.05,.1,.11]);q.B(S.met,f+g*.02,a,1.3,.08,2.6,.09,[.5,.51,.5])}q.B(S.met,f+g*.02,i/2,1.3,.08,2.6,.09,[.5,.51,.5]);
}
/** plates that hang in a roadFrame: a blue one with an arrow for every lane ('l', 's', 'r'), or with lanes = '' the yellow rhomb of the main road. h = their middle, seen from u*g */
export function framePlate(q,lanes='ss',{g=1,h=7.55}={}){
 if(!q)return;const S=q.S,r=-g,n=lanes.length,f=(P,c,o=.52)=>q.Q(S.met,P.map(([a,b])=>[g*o,a*r,h+b]),[g,0,0],c),W=[.68,.67,.63];
 if(!n){q.B(S.met,g*.46,0,h,.07,1.1,1.1,[.5,.5,.48],true);for(const[e,o,c]of[[.5,.52,W],[.38,.54,C('#e0a81c')]])f([[-e,0],[0,-e],[e,0],[0,e]],c,o);return}
 q.B(S.met,g*.46,0,h,.07,1.25,n*.95+.1,C('#1f63c0'),true);
 [...lanes].forEach((k,i)=>{const x=(i-(n-1)/2)*.95,s=k==='l'?-1:k==='r'?1:0;if(!s){f([[x-.06,-.45],[x+.06,-.45],[x+.06,.18],[x-.06,.18]],W);f([[x-.2,.16],[x+.2,.16],[x,.48],[x,.48]],W)}
  else{f([[x-.06-s*.12,-.45],[x+.06-s*.12,-.45],[x+.06-s*.12,.2],[x-.06-s*.12,.2]],W);f([[x-s*.18,.08],[x+s*.12,.08],[x+s*.12,.2],[x-s*.18,.2]],W);f([[x+s*.1,-.06],[x+s*.36,.14],[x+s*.36,.14],[x+s*.1,.34]],W)}});
}

/** balconies one over the other on the bays `at` (numbers of window bays from the left) of a panel house whose look says `balconies:false`: colors = paint of the parapets, one after the other by chance, some = how many are glazed.
 *  lv, h = storeys and height of the house, k = its facade style */
export function balconyColumns({S},W,at,{lv=5,h=16.9,k=0,colors=['#3f5c3a'],some=.75,from=1,seed=0}={}){
 const [n,bw]=bays(k,W.L),fh=(h-1)/lv,P=W.at(0,0,0),e={A:[P[0],P[2]],t:[W.nz,-W.nx],N:[W.nx,W.nz]},K=colors.map(C),T=C('#5a5753');
 for(const i of at){if(i<0||i>=n)continue;const x=.45+(i+.5)*bw,w=Math.min(2.95,bw-.12);
  for(let l=from;l<lv;l++){const y=W.at(x,.7+l*fh-.17,0)[1],q=hash(P[0]*2+i*3+seed,l*7+i,81),c=K[hash(i*5+seed,P[2]*2+l*3,82)*K.length|0];if(q<some)bit(S.bits,e,x,y,w,fh-.14,1.02,c,BIT.glazed,q,3);else bit(S.bits,e,x,y,w,1.12,1.02,c,BIT.open,q)}
  W.B(S.met,x,.7+lv*fh-.02,.62,w+.2,.07,1.35,T)}
}

/** the fence of black iron with gilded scrolls that runs along the lawn in the middle of Abai avenue, from a to b in the city; gold null = plain. Solid with a fence of kind 5 on the same line */
export function scrollFence(kit,a,b,{h=1.1,step=2.45,iron=[.022,.024,.028],gold=[.36,.25,.075]}={}){
 const {S,X,Z,here,y,box,rod,bars}=kit,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/step)),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,d=L/n;
 for(let i=0;i<=n;i++){const x=a[0]+tx*d*i,z=a[1]+tz*d*i;if(!here(x,z))continue;const Y=y(x,z);box(S.met,x-X,Y+h/2-.05,z-Z,tx,tz,.09,h+.18,.09,iron);if(i===n)continue;
  const e=y(x+tx*d,z+tz*d)-Y,p=(u,v,o=0)=>[x-X+tx*u-tz*o,Y+v+e*u/d,z-Z+tz*u+tx*o];
  bars.quad(p(0,.1),p(d,.1),p(d,h-.03),p(0,h-.03),[-tz,0,tx],[0,0,d*.55,0,d*.55,1,0,1],iron);for(const v of[.1,h*.74,h-.03])rod(S.met,p(0,v),p(d,v),.018,iron);
  if(gold)for(const g of[-1,1])bars.quad(p(.05,.16,g*.02),p(d-.05,.16,g*.02),p(d-.05,h*.7,g*.02),p(.05,h*.7,g*.02),[-tz*g,0,tx*g],g>0?[0,0,d*.8,0,d*.8+.45,1,.45,1]:[.45,0,d*.8+.45,0,d*.8,1,0,1],gold)}
}

/** a stand of hired bicycles: the tall teal plate with a pale screen and n white docks beside it, along u */
export function bikeDock(q,{n=6,color=C('#1c9c99')}={}){
 if(!q)return;const S=q.S,W=[.62,.63,.61];q.B(S.met,0,0,.95,.72,2.1,.26,color,false);q.B(S.met,0,.14,1.45,.44,.6,.03,W,true);q.B(S.met,0,-.14,1.3,.5,1,.03,W,true);q.post(0,0,.4);
 for(let i=0;i<n;i++){const u=1.35+i*.72;q.B(S.met,u,0,.03,.34,.1,.9,W,false);q.rod(S.met,[u,-.12,0],[u,-.26,.82],.055,i%3===1?color:W);q.B(S.met,u,-.27,.84,.16,.1,.2,color,true);q.post(u,-.2,.12)}
}

// ---- parts met first on Abai avenue between Zharokov and Gagarin: long slabs with ribbons of loggias, the exits of the underground, the round canopies of a trading house
/** the front of a long slab of the seventies whose loggias run through from end to end: a parapet to every floor, glass over most of it, open dark places here and there. from = first floor with loggias, cell = metres of one loggia, open = share of open ones. The house wants `balconies:false` */
export function ribbonFront(kit,W,{lv=7,h=23.2,from=1,out=.95,cell=6.2,open=.16,seed=0,parapet=C('#75685c'),side=C('#94806a'),glass=[.12,.135,.15],top=1}={}){
 if(!W)return;const {S}=kit,f=(h-1)/lv,n=Math.max(1,Math.round((W.L-.5)/cell)),d=(W.L-.5)/n,N=[W.nx,0,W.nz],F=[0,0,1,0,1,1,0,1],R=(i,j)=>hash(seed+i*3.5,j*7.5+seed,71);
 for(let j=from;j<lv;j++){const y=.7+j*f,a=y+1.02,b=y+f-.2;
  for(let i=0;i<n;i++){const u=.25+(i+.5)*d,k=.86+.26*R(i,j),shut=R(i+40,j)>=open,m=Math.max(1,Math.round((d-.3)/1.5)),c=(d-.26)/m;
   W.B(S.trim,u,y+.42,out/2,d-.03,1.2,out,parapet.map(v=>v*k));W.B(S.trim,u-d/2+.06,(a+b)/2,out/2-.06,.12,b-a+.1,out-.12,side.map(v=>v*k));
   if(shut)for(let e=0;e<m;e++){const x=u-d/2+.13+e*c,g=.6+.8*R(i*5+e,j+20);S.gl.quad(W.at(x,a,out-.1),W.at(x+c,a,out-.1),W.at(x+c,b,out-.1),W.at(x,b,out-.1),N,F,glass.map(v=>v*g))}
   if(R(i+80,j)<.24)W.B(S.met,u+(R(i,j+50)-.5)*(d-1.4),y+.5,out+.16,.82,.56,.3,[.42,.42,.4])}}
 W.B(S.trim,W.L/2,.7+lv*f+.12*top,out/2,W.L,.5,out+.1,side);for(const u of[.12,W.L-.12])W.B(S.trim,u,(.7+from*f+h)/2,out/2,.24,h-.7-from*f,out+.06,side);
}
/** the way down to an underground station: granite walls, half a dome of glass on green ribs, open at −u and falling to the ground at +u. l and w = length and width, base = height of the walls. Solid only with fences of kind 5 */
export function metroShell(q,{l=14,w=8.4,base=1.5,rise=3.4,tail=2.6,stone=C('#8d6a55'),rib=C('#4f9a62'),glass=[.13,.19,.17]}={}){
 if(!q)return;const S=q.S,n=10,m=6,r=w/2-.2,p=(i,j,o=0)=>{const t=Math.min(.985,j/m),s=Math.sqrt(1-t*t),a=i*Math.PI/n;return[t*l,Math.cos(a)*(r+o)*s,base+.05+Math.sin(a)*(rise+o)*s]};
 for(const e of[-1,1]){q.B(S.trim,(l+tail)/2,e*(w/2-.2),base/2-.15,l+tail,base+.3,.4,stone,false);q.B(S.trim,(l+tail)/2,e*(w/2-.2),base+.04,l+tail+.1,.1,.54,stone.map(v=>v*1.35),true);q.B(S.trim,-.1,e*(w/2+.1),base/2,.9,base+.5,1,stone.map(v=>v*1.12),false);q.post(-.1,e*(w/2+.1),.5)}
 q.B(S.trim,l+tail-.2,0,base/2-.15,.4,base+.3,w,stone,false);q.B(S.trim,l+tail-.2,0,base+.04,.54,.1,w+.1,stone.map(v=>v*1.35),true);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const P=[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],a=(i+.5)*Math.PI/n,k=[.35+j*.09,Math.cos(a),Math.sin(a)],g=.8+.4*hash(i*3+j,j*5,71);q.Q(S.gl,P,k,glass.map(v=>v*g));q.Q(S.gl,P.map(([x,y,z])=>[x,y*.995,z-.03]),k.map(v=>-v),glass.map(v=>v*g*1.25))}
 for(let j=0;j<=m;j++)for(let i=0;i<n;i++)q.rod(S.met,p(i,j,.03),p(i+1,j,.03),j?.045:.15,j?rib:rib.map(v=>v*1.25));
 for(let i=1;i<n;i++)for(let j=0;j<m;j++)q.rod(S.met,p(i,j,.03),p(i,j+1,.03),.04,rib);
 // the stairs sink into the dark behind a low lintel
 q.Q(S.met,[[1.7,-w/2+.4,0],[1.7,w/2-.4,0],[1.7,w/2-.4,base+.4],[1.7,-w/2+.4,base+.4]],[-1,0,0],[.02,.022,.025]);q.B(S.trim,1.6,0,base+.35,.5,.5,w-.7,stone.map(v=>v*1.1),true);
 for(let k=0;k<5;k++)q.B(S.trim,.15+k*.32,0,.05-k*.006,.3,.03,w-.9,C('#a5a49e').map(v=>v*(1-k*.18)),false);q.rod(S.met,[-.3,0,.95],[1.6,0,.5],.03,STEEL);
 q.Q(S.trim,[[1.7,-w/2+.4,.2],[l+tail-.4,-w/2+.4,.2],[l+tail-.4,w/2-.4,.2],[1.7,w/2-.4,.2]],[0,0,1],stone.map(v=>v*.8));
}
/** a flat vault of clouded glass over stairs that go down along u: low walls, open and dark at −u, shut at +u */
export function glassVault(q,{l=14,w=8,base=.95,rise=1.7,stone=C('#b7b0a0'),glass=[.2,.225,.205],rib=[.42,.42,.4]}={}){
 if(!q)return;const S=q.S,n=8,m=Math.max(2,Math.round(l/2.4)),A=1.15,R=w/2/Math.sin(A),p=(i,u,o=0)=>{const a=-A+2*A*i/n;return[u,Math.sin(a)*(R+o),base+(Math.cos(a)-Math.cos(A))/(1-Math.cos(A))*(rise+o)]};
 for(const e of[-1,1]){q.B(S.trim,0,e*(w/2-.15),base/2-.15,l,base+.3,.34,stone,false);q.B(S.trim,0,e*(w/2-.15),base+.03,l+.1,.08,.46,stone.map(v=>v*1.2),true)}
 for(let i=0;i<n;i++){const a=-A+2*A*(i+.5)/n;for(let j=0;j<m;j++){const u=-l/2+j*l/m,g=.8+.4*hash(i*3,j*5+l,71);q.Q(S.gl,[p(i,u),p(i+1,u),p(i+1,u+l/m),p(i,u+l/m)],[0,Math.sin(a),Math.cos(a)],glass.map(v=>v*g))}
  for(let j=0;j<=m;j++){const u=-l/2+j*l/m;q.rod(S.met,p(i,u,.02),p(i+1,u,.02),j&&j<m?.035:.09,rib)}
  for(const[u,k]of[[-l/2+1.2,-1],[l/2-.04,1]]){const a=p(i,u,-.05),b=p(i+1,u,-.05);q.Q(S.met,[[u,a[1],0],[u,b[1],0],b,a],[k,0,0],k<0?[.02,.022,.025]:stone.map(v=>v*.7))}}
 for(let k=0;k<4;k++)q.B(S.trim,-l/2+.15+k*.3,0,.05-k*.006,.28,.03,w-.7,C('#a5a49e').map(v=>v*(1-k*.2)),false);
}
/** a round canopy on two columns before the door of a trading house: w wide, d deep, h to the springing. It looks to −v, the wall is at +v; word is written on the arch */
export function archCanopy(q,{w=10,d=4.6,h=4.5,rise=1.5,face=C('#a98352'),roof=C('#a79c88'),word,ink=C('#a3271f')}={}){
 if(!q)return;const S=q.S,n=8,p=(i,v)=>{const t=-1+2*i/n;return[t*w/2,v,h+.45+rise*(1-t*t)]};
 for(let i=0;i<n;i++){const a=p(i,-d/2),b=p(i+1,-d/2),k=[(i+.5)/n*2-1,0,2],A=p(i,d/2),B=p(i+1,d/2);q.Q(S.trim,[[a[0],-d/2,h],[b[0],-d/2,h],b,a],[0,-1,0],face);q.Q(S.met,[a,b,B,A],k,roof);q.rod(S.met,p(i,-d/2-.04),p(i+1,-d/2-.04),.1,face.map(v=>v*.6))}
 q.Q(S.trim,[[-w/2,-d/2,h],[w/2,-d/2,h],[w/2,d/2,h],[-w/2,d/2,h]],[0,0,-1],face.map(v=>v*.5));for(const g of[-1,1]){q.B(S.trim,g*(w/2-.05),0,h+.22,.1,.46,d,face,true);const u=g*w*.32;turned({...q,Q:(m,P,k,c)=>q.Q(m,P.map(([x,y,z])=>[x+u,y-d/2+.9,z]),k,c)},[[.5,-.2],[.5,.3],[.38,.34],[.34,h-.3],[.52,h]],C('#b9ab90'),10);q.post(u,-d/2+.9,.45)}
 if(word)letters({q:1,quad:(_,...P)=>{if(P.every(c=>c[2]===P[0][2]&&c[2]>0))q.Q(S.met,P.map(c=>[-c[0],-d/2-c[2],c[1]]),[0,-1,0],ink)}},S.met,word,0,h+.42,.7,{align:.5,d:.05,w:.48});
}
/** the priority road sign over the turn of a slip lane: a yellow diamond in a white rim, a blue disc with a white arrow to the right below it, and a white plate with a bent black arrow; seen from u*g */
export function prioritySign(q,{h=3.5,g=-1,w=.62,plate=true}={}){
 if(!q)return;const S=q.S,ivory=[.72,.72,.7],blue=C('#1553a8'),yel=C('#e8b21c'),e=g*.05;
 q.rod(S.met,[0,0,-.2],[0,0,h+w*.75],.04,STEEL);q.post(0,0,.1);
 const f=(P,c,o=0)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,h+b]),[g,0],c),d=r=>[[0,r],[r,0],[0,-r],[-r,0]];
 f(d(w*.75),ivory,.02);f(d(w*.62),yel,.03);
 const y0=h-w*1.25,r=w*.5;
 for(let k=0;k<12;k++){const p=t=>[e+g*.04,-Math.cos(t*Math.PI/6)*r*g,y0+Math.sin(t*Math.PI/6)*r],P=[[e+g*.04,0,y0],p(k),p(k+1),p(k+1)];q.Q(S.met,P,[g,0],blue)}
 const f2=(P,c,o=.055)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,y0+b]),[g,0],c);
 f2([[-.045,-r*.6],[.045,-r*.6],[.045,r*.12],[-.045,r*.12]],ivory);f2([[-.04,-.02],[r*.34,-.02],[r*.34,.1],[-.04,.1]],ivory);f2([[r*.2,-.2],[r*.5,.04],[r*.2,.28],[r*.2,.28]],ivory);
 if(plate){const yp=y0-w*1.35,pl=(P,c,o=.05)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,yp+b]),[g,0],c);
  pl([[-w*.42,-.24],[w*.42,-.24],[w*.42,.24],[-w*.42,.24]],ivory);
  const b=(P,c,o=.06)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,yp+b]),[g,0],c);
  b([[-.03,-.16],[.03,-.16],[.03,.04],[-.03,.04]],DARK);b([[0,0],[.17,0],[.17,.07],[0,.07]],DARK);b([[.14,-.1],[.24,.03],[.14,.16],[.14,.16]],DARK)}
}
/** a long blue board over the lanes before a crossing: two white arrows, one bending left and one right, a broken line between them, on two grey legs; seen from u*g */
export function laneBoard(q,{w=2.8,h=1.7,h0=2,g=-1,legs=.9,through=false}={}){
 if(!q)return;const S=q.S,blue=C('#1553a8'),ivory=[.72,.72,.7],yc=h0+h/2,e=g*.05;
 for(const s of[-1,1]){q.rod(S.met,[0,s*legs,-.1],[0,s*legs,yc+h*.4],.05,STEEL);q.post(0,s*legs,.1)}
 q.B(S.met,e*.5,0,yc,.05,h,w,[.32,.33,.34],true);
 const f=(P,c,o=.03)=>q.Q(S.met,P.map(([a,b])=>[e+g*o,-a*g,yc+b]),[g,0],c);
 f([[-w/2+.08,h/2-.08],[w/2-.08,h/2-.08],[w/2-.08,-h/2+.08],[-w/2+.08,-h/2+.08]],blue,.015);
 const arrow=(a0,d)=>{f([[a0-.055,-.46],[a0+.055,-.46],[a0+.055,.06],[a0-.055,.06]],ivory);f([[a0-.055,.04],[a0+.055,.04],[a0+.055+d*.19,.3],[a0-.055+d*.19,.3]],ivory);f([[a0+d*.19-.1,.24],[a0+d*.19+.1,.24],[a0+d*.19,.42],[a0+d*.19,.42]],ivory)};
 /* through: straight on or to the side from either lane */const both=(a0,d)=>{f([[a0-.055,-.5],[a0+.055,-.5],[a0+.055,.3],[a0-.055,.3]],ivory);f([[a0-.15,.28],[a0+.15,.28],[a0,.56],[a0,.56]],ivory);f([[a0,-.16],[a0+d*.24,-.16],[a0+d*.24,-.05],[a0,-.05]],ivory);f([[a0+d*.22,-.24],[a0+d*.48,-.105],[a0+d*.48,-.105],[a0+d*.22,.03]],ivory)};
 for(const d of[-1,1])(through?both:arrow)(d*w*.24,d);
 for(let k=0;k<4;k++)f([[-.035,-.48+k*.26],[.035,-.48+k*.26],[.035,-.36+k*.26],[-.035,-.36+k*.26]],ivory);
}
// ---- parts met first on Karasai batyr west of Baitursynov
/** the white board before a crossing with the names of the next streets, on two legs: rows of [arrow, name], arrow '↑' ahead, '→' to the right, '←' to the left or '↔' to both sides, names in capitals. Seen from u*g */
export function namesBoard(q,rows,{g=-1,w=3.1,foot=2.1,row=.62}={}){
 if(!q)return;const S=q.S,h=rows.length*row+.16,{f,text}=boardFace(q,g),K=[.03,.032,.036];
 for(const s of[-1,1]){q.rod(S.met,[-g*.02,s*w*.2,-.2],[-g*.02,s*w*.2,foot+h*.6],.045,STEEL);q.post(0,s*w*.2,.1)}
 q.B(S.met,0,0,foot+h/2,.07,h,w,WHITE,true);q.B(S.met,-g*.03,0,foot+h/2,.04,h-.04,w-.04,[.33,.34,.34],true);
 const tip=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a),p=(e,v)=>[x+e*c-v*s,y+e*s+v*c];f([p(0,-.1),p(.17,0),p(0,.1)],K,2)},bar=(x0,x1,y0,y1)=>f([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],K,2);
 rows.forEach(([arrow,name],i)=>{const y=foot+h-.08-(i+.5)*row,e=w/2-.3;
  if(arrow==='↑'){bar(-e-.03,-e+.03,y-.2,y+.04);tip(-e,y+.03,Math.PI/2);text(name,.22,y,Math.min(.27,(w-.9)/(name.length*.86)),K)}
  else{for(const s of arrow==='→'?[1]:arrow==='←'?[-1]:[-1,1]){bar(Math.min(s*(e-.14),s*(e+.02)),Math.max(s*(e-.14),s*(e+.02)),y-.03,y+.03);tip(s*(e+.01),y,s>0?0:Math.PI)}text(name,0,y,Math.min(.27,(w-1.3)/(name.length*.86)),K)}
  if(i)bar(-w/2+.05,w/2-.05,y+row/2-.012,y+row/2+.012)});
}
// ---- parts met first on Abai between Chaikovsky and Seifullin: what the renewal of 2026 hangs on an old front
/** an open balcony with a black rail and the glazed door behind it: u = its middle, h = floor of the storey over the floor of the house, l wide, d deep */
export function railBalcony(kit,W,u,h,{l=2.6,d=.95,slab=C('#ddd6c3'),iron=[.022,.023,.025],glass=[.075,.1,.125]}={}){
 const {S,bars}=kit,p=(x,y,o)=>W.at(u+x,h+y,o),n=[W.nx,0,W.nz],t=[-W.nz,0,W.nx],e=l/2-.05,o=d-.05;
 W.B(S.gl,u,h+1.2,.05,1.15,2.3,.1,glass);for(const g of[-1,1])W.B(S.trim,u+g*.67,h+1.2,.08,.18,2.4,.16,slab);W.B(S.trim,u,h+2.45,.09,1.7,.16,.18,slab);
 W.B(S.trim,u,h-.05,d/2,l,.16,d,slab);for(const g of[-1,1])W.B(S.trim,u+g*(l/2-.25),h-.25,.3,.2,.26,.6,slab);
 const net=(a,b,k,q)=>bars.quad(p(a[0],.08,a[1]),p(b[0],.08,b[1]),p(b[0],.98,b[1]),p(a[0],.98,a[1]),q,[0,0,k,0,k,1,0,1],iron);
 net([-e,o],[e,o],l,n);for(const g of[-1,1])net([g*e,.02],[g*e,o],d,t.map(v=>v*g));
 W.B(S.met,u,h+1,o,l,.05,.05,iron);for(const g of[-1,1])W.B(S.met,u+g*e,h+1,d/2,.05,.05,d,iron);
}
export const conditioner=(S,W,u,h)=>{W.B(S.met,u,h,.24,.86,.58,.34,[.6,.6,.57]);W.B(S.met,u-.12,h,.42,.44,.44,.02,[.2,.2,.2])};
/** the black basket that hides an air conditioner */
export function airBasket({S},W,u,h,{iron=[.022,.023,.025]}={}){
 W.B(S.met,u,h,.3,.95,.68,.48,[.16,.16,.155]);for(let i=0;i<5;i++)W.B(S.met,u,h-.28+i*.14,.56,1,.035,.03,iron);
}
// ---- parts met first on Abai avenue between Yassaui and Taitory batyr: the footbridge over a wide street
/** the steel of a footbridge over its deck (the deck itself is a strip of the map): two trusses with leaning struts, a railing of bars inside, plates along the edge, cross beams below, globes on the upper chord.
 *  a, b = the ends of the middle line [x, z, height of the deck over the sea of the game], w = width of the deck */
export function trussWalk(kit,a,b,{w=3.3,h=1.35,step=2.5,deep=1.1,color=C('#8d989c'),globes=12}={}){
 const {S,X,Z,here,rod,bars}=kit,{quad}=tools(kit);if(!here((a[0]+b[0])/2,(a[1]+b[1])/2))return;
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],N=2*Math.round(L/step/2),d=L/N,dark=color.map(v=>v*.62),place=streetObjects(kit,(x,z)=>[x,z],u);
 const p=(t,v,e)=>[a[0]+u[0]*t+n[0]*v-X,a[2]+(b[2]-a[2])*t/L+e,a[1]+u[1]*t+n[1]*v-Z];
 for(const s of[-1,1]){const v=s*w/2;rod(S.met,p(0,v,.1),p(L,v,.1),.08,color);rod(S.met,p(0,v,h),p(L,v,h),.08,color);
  for(let i=0;i<N;i++){rod(S.met,p(i*d,v,i%2?h:.1),p((i+1)*d,v,i%2?.1:h),.05,color);if(i%6===0)rod(S.met,p(i*d,v,.1),p(i*d,v,h),.06,color)}
  const o=v+s*.02,A=p(0,o,-deep-.03),B=p(L,o,-deep-.03),D=p(0,o,.12),E=p(L,o,.12);quad(S.met,...(s>0?[A,B,E,D]:[B,A,D,E]),[n[0]*s,0,n[1]*s],color.map(c=>c*.86));
  const r=v-s*.16;bars.quad(p(0,r,.05),p(L,r,.05),p(L,r,1.12),p(0,r,1.12),[n[0]*s,0,n[1]*s],[0,0,L,0,L,1,0,1],dark)}
 for(let i=0;i<=N;i+=2)rod(S.met,p(i*d,-w/2,-deep-.08),p(i*d,w/2,-deep-.08),.07,dark);
 for(let t=globes/2,i=0;t<L;t+=globes,i++){const v=(i%2?1:-1)*w/2,c=p(t,v,h);rod(S.met,c,p(t,v,h+1),.03,dark);const x=c[0]+X,z=c[2]+Z,q=place(x,z);if(q)globe(q,c[1]-kit.y(x,z)+1.15,.2)}
}
/** a stair or landing under an arched roof of pale sheets: a = upper end, b = lower end of the middle line [x, z, height over the sea], w = width, wall = where the arch starts over the steps, rise = its height. steps draws treads over a sloping strip */
export function barrelCover(kit,a,b,{w=3.4,wall=1.1,rise=1.5,step=2.4,color=C('#c3c8c8'),iron=C('#8d989c'),steps=true}={}){
 const {S,X,Z,here,rod,box,bars}=kit,{quad}=tools(kit);if(!here((a[0]+b[0])/2,(a[1]+b[1])/2))return;
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],k=Math.max(1,Math.round(L/step)),M=6;
 const p=(t,v,e)=>[a[0]+u[0]*t+n[0]*v-X,a[2]+(b[2]-a[2])*t/L+e,a[1]+u[1]*t+n[1]*v-Z],arc=(t,j)=>{const f=Math.PI*j/M;return p(t,-Math.cos(f)*w/2,wall+Math.sin(f)*rise)};
 for(let i=0;i<k;i++){const t0=L*i/k,t1=L*(i+1)/k,c=color.map(v=>v*(.9+.2*(i*5%3)/2));for(let j=0;j<M;j++){const f=Math.PI*(j+.5)/M,m=[-n[0]*Math.cos(f)*rise,Math.sin(f)*w/2,-n[1]*Math.cos(f)*rise],l=Math.hypot(...m),q=m.map(v=>v/l),P=[arc(t0,j),arc(t1,j),arc(t1,j+1),arc(t0,j+1)];quad(S.met,...P,q,c);quad(S.met,...[...P].reverse(),q.map(v=>-v),c.map(v=>v*.7))}}
 for(let i=0;i<=k;i++){const t=L*i/k;for(let j=0;j<M;j++)rod(S.met,arc(t,j),arc(t,j+1),.035,iron);for(const s of[-1,1])rod(S.met,p(t,s*w/2,0),p(t,s*w/2,wall),.04,iron)}
 for(const s of[-1,1]){rod(S.met,p(0,s*w/2,wall),p(L,s*w/2,wall),.04,iron);bars.quad(p(0,s*w/2,.05),p(L,s*w/2,.05),p(L,s*w/2,1),p(0,s*w/2,1),[n[0]*s,0,n[1]*s],[0,0,L,0,L,1,0,1],iron.map(v=>v*.7))}
 if(steps){const m=Math.round(L/.6);for(let i=0;i<m;i++){const c=p((i+.5)*L/m,0,.03);box(S.trim,...c,u[0],u[1],.06,.07,w-.7,C('#7c7d7a'))}}
}
/** the support of a footbridge at the kerb: two round legs that lean apart along u under a cross head, on one block. h = underside of the deck over the ground */
export function legPair(q,h,{spread=1,foot=1.35,r=.36,color=C('#a2a5a3')}={}){
 if(!q)return;const S=q.S;q.B(S.trim,0,0,.12,foot*2+1.4,.6,1.5,C('#b4b2ab'),false);
 for(const g of[-1,1]){q.rod(S.trim,[g*foot,0,.3],[g*spread,0,h-.5],r,color);q.post(g*foot,0,r+.1)}
 q.B(S.met,0,0,h-.28,spread*2+1.5,.5,.7,C('#8d989c'),true);
}
/** a blue board with the name of a river, on two leaning legs. Seen from u*g */
export function riverSign(q,lines,{w=3.1,h=1.35,foot=1.9,g=-1}={}){
 if(!q)return;const S=q.S,t=foot+h/2,{f,text}=boardFace(q,g);for(const s of[-1,1]){q.rod(S.met,[-g*.7,s*w*.3,-.2],[-g*.05,s*w*.3,t],.045,STEEL);q.rod(S.met,[-g*.05,s*w*.3,-.2],[-g*.05,s*w*.3,t],.045,STEEL);q.post(0,s*w*.3,.1)}
 q.B(S.met,0,0,t,.07,h,w,C('#1553a8'),true);const x=w/2-.06,y=h/2-.06;for(const P of[[[-x,y-.04],[x,y-.04],[x,y],[-x,y]],[[-x,-y],[x,-y],[x,-y+.04],[-x,-y+.04]]])f(P.map(([a,b])=>[a,t+b]),WHITE,1);
 lines.forEach((s,i)=>text(s,0,t+(i?-.27:.27),.3,WHITE));
}
/** a tall yellow notice to drivers on two slanting legs: short lines in capitals, a white plate with two dark dots (blind people walk here) in the middle; seen from u*g */
export function noticeBoard(q,lines,{w=1.35,h=2.3,foot=2.2,g=-1,color=C('#e6c51d')}={}){
 if(!q)return;const S=q.S,{f,text}=boardFace(q,g),half=lines.length>>1,row=(h-.62)/lines.length;
 for(const s of[-1,1]){q.rod(S.met,[-g*.04,s*w*.2,-.2],[-g*.04,s*w*.42,foot+h*.8],.045,WHITE);q.post(0,s*w*.2,.1)}
 q.B(S.met,0,0,foot+h/2,.07,h,w,color,true);const m=foot+h-.08-half*row-.23;
 lines.forEach((s,i)=>text(s,0,i<half?foot+h-.08-(i+.5)*row:m-.23-(i-half+.5)*row,Math.min(row*.52,(w-.16)/(s.length*.84)),DARK));
 f([[-.28,m-.15],[.28,m-.15],[.28,m+.15],[-.28,m+.15]],WHITE,1);for(const s of[-1,1])f([[s*.12-.05,m-.05],[s*.12+.05,m-.05],[s*.12+.05,m+.05],[s*.12-.05,m+.05]],DARK,2);
}
/** a hall of bent sheets on its long low walls: L, R = the corners of one long side, d = depth, wall = height of the straight part, rise = height of the arch */
export function archHall(kit,L,R,d,{wall=1.2,rise=4.6,color=C('#a9b0b1'),step=3}={}){
 const {S,X,Z,here,y}=kit,{quad}=tools(kit),w=frame(L,R,d);if(!here(...w.c))return;const M=10,k=Math.max(1,Math.round(w.w/step)),Y=y(...w.c);
 const pt=(i,j)=>{const f=Math.PI*j/M,q=w.at(-w.A+w.w*i/k,Math.cos(f)*w.B);return[q[0]-X,Y+wall+Math.sin(f)*rise,q[1]-Z]},low=(i,j)=>{const q=pt(i,j);return[q[0],Y+wall-.1,q[2]]};
 for(let i=0;i<k;i++)for(let j=0;j<M;j++){const f=Math.PI*(j+.5)/M,m=[w.n[0]*Math.cos(f)*rise,Math.sin(f)*w.B,w.n[1]*Math.cos(f)*rise],l=Math.hypot(...m);quad(S.met,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),m.map(v=>v/l),color.map(v=>v*(.86+.22*((i*7+j*3)%5)/4)))}
 for(const[i,g]of[[0,-1],[k,1]])for(let j=0;j<M;j++){const P=[low(i,j),low(i,j+1),pt(i,j+1),pt(i,j)];quad(S.met,...(g>0?P:[...P].reverse()),[w.t[0]*g,0,w.t[1]*g],color.map(v=>v*.72))}
}
// ---- part met first on Abai avenue at Turgut Ozala
/** a tall lit screen on a dark foot at a corner, both faces along the street: h high, w wide; fields = colours from the top down, word = the notice in the upper field. No trade marks */
export function screenPillar(q,{h=6.6,w=1.9,word='ЖАРНАМА',fields=[C('#23282d'),C('#b5611c'),C('#c98a2b'),C('#7d2f1c')],frame=C('#c4551d')}={}){
 if(!q)return;const S=q.S,K=[.03,.032,.036],n=fields.length,b=.85,f=(h-.15-b)/n;
 q.B(S.met,0,0,.4,.5,.8,w*.7,K,false);q.B(S.met,0,0,(h+.75)/2,.42,h-.75,w,K,true);q.post(0,-w*.3,.3);q.post(0,w*.3,.3);
 for(const g of[-1,1]){const F=boardFace(q,g,.225);
  fields.forEach((c,i)=>F.f([[-w/2+.1,h-.12-f*(i+1)],[w/2-.1,h-.12-f*(i+1)],[w/2-.1,h-.12-f*i],[-w/2+.1,h-.12-f*i]],c));
  F.f([[-.42,b+.35],[.42,b+.35],[.42,b+f*2.1],[-.42,b+f*2.1]],[.55,.52,.44],1);F.f([[-.3,b+.7],[.3,b+.7],[.3,b+f*1.7],[-.3,b+f*1.7]],frame,2);F.text(word,0,h-.12-f*.5,.2,[.8,.78,.7])}
}
// ---- parts met first on Kazybek bi between Valikhanov and Tulebaev: an old house with tall windows, a summer terrace of slats, a cash machine
/** a window in a pale frame with a sill and a ledge, on a wall of centreWall or walls(): u = its middle, y0…y1 over the ground, w wide, bars upright, a cross bar at `cross` of its height */
export function framedWindow({S},W,u,y0,y1,w,{frame=WHITE,glass=[.05,.065,.08],bars=2,cross=.7}={}){
 const h=y1-y0,m=(y0+y1)/2;W.B(S.trim,u,m,.05,w+.34,h+.3,.1,frame);W.B(S.gl,u,m,.075,w,h,.09,glass);
 for(let i=1;i<=bars;i++)W.B(S.met,u-w/2+w*i/(bars+1),m,.135,.07,h,.04,frame);W.B(S.met,u,y0+h*cross,.135,w,.07,.04,frame);
 W.B(S.trim,u,y0-.17,.13,w+.5,.12,.26,frame);W.B(S.trim,u,y1+.2,.13,w+.5,.14,.26,frame);
}
/** a thin mast with an arm that bends over the lanes, nothing on it: side*v is where the arm goes */
export function curvedArm(q,{side=-1,reach=5.6,h=5.2,color=[.5,.52,.52]}={}){
 if(!q)return;const S=q.S,K=[[-.5,h-.45],[0,h-.15],[reach*.3,h+.5],[reach*.65,h+.95],[reach,h+1.1]];q.rod(S.met,[0,0,-.2],[0,0,h+.25],.09,color);
 for(let i=0;i+1<K.length;i++)q.rod(S.met,[0,K[i][0]*side,K[i][1]],[0,K[i+1][0]*side,K[i+1][1]],.05,color);
}
/** a cash machine in its booth, l along u and w along v, open to v*face: walls and a roof in one colour, the machine in another, a lit screen. Solid only if the piece says so */
export function cashBooth(q,{l=2,w=1.7,h=2.6,color=C('#1f7a4c'),machine=C('#d99a1c'),face=-1}={}){
 if(!q)return;const S=q.S,dark=color.map(v=>v*.45),f=face;
 q.B(S.met,0,-f*(w/2-.05),h/2,l,h,.1,color,false);for(const e of[-1,1])q.B(S.met,e*(l/2-.05),0,h/2,.1,h,w,color,false);q.B(S.met,0,f*.06,h+.14,l+.2,.34,w+.25,color,true);
 q.B(S.met,0,-f*.15,.8,l-.2,1.6,w*.55,dark,false);q.B(S.met,.2*l,f*w*.14,1.15,.75,1.5,.12,machine,true);q.B(S.met,.2*l,f*(w*.14+.07),1.5,.46,.34,.03,[.1,.3,.42],true);q.B(S.met,.2*l,f*(w*.14+.07),1.08,.46,.14,.03,[.05,.055,.06],true);
}
/** a long trough of lying laths with a clipped hedge, l along u */
export function slatTrough(q,l,{w=.75,h=.95,wood=C('#a48a5c'),green=C('#3f6b2c'),seed=0}={}){
 if(!q)return;const S=q.S,n=Math.max(2,Math.round((h-.12)/.17));q.B(S.trim,0,0,h/2,l-.06,h,w-.08,wood.map(v=>v*.22),false);
 for(let i=0;i<n;i++)q.B(S.trim,0,0,.13+i*(h-.12)/n,l,.115,w,wood.map(v=>v*(.82+.36*hash(seed+i*3.5,l,73))),true);
 const m=Math.max(1,Math.round(l/1.1));for(let i=0;i<m;i++){const t=.16+.16*hash(seed+i,w*9,74);q.B(S.trim,-l/2+l*(i+.5)/m,0,h+t/2-.02,l/m+.01,t+.06,w-.14,green.map(v=>v*(.75+.5*hash(i,seed+3,75))),false)}
}
/** a flat roof of slats over a summer terrace: l along u, w along v, h = its lower side; posts [u, v] of dark iron, a string of small lamps along the edge v*g */
export function slatRoof(q,{l=14,w=5,h=2.9,wood=C('#8a4b2e'),iron=[.03,.032,.035],posts=[],g=-1}={}){
 if(!q)return;const S=q.S,n=Math.max(2,Math.round(l/.55));
 for(const e of[-1,1])q.B(S.met,0,e*(w/2-.06),h+.09,l,.18,.12,iron,true);for(const e of[-1,0,1])q.B(S.met,e*(l/2-.06),0,h+.09,.12,.16,w,iron,true);
 for(let i=0;i<n;i++)q.B(S.trim,-l/2+l*(i+.5)/n,0,h+.23,l/n*.72,.07,w+.1,wood.map(v=>v*(.8+.4*hash(i,l,76))),true);
 for(const[u,v]of posts){q.B(S.met,u,v,h/2,.12,h+.05,.12,iron,false);q.post(u,v,.12)}
 for(let i=0;i<l/1.3;i++)q.B(S.trim,-l/2+.6+i*1.3,g*(w/2+.02),h-.07-.05*(i%2),.09,.11,.09,[.8,.68,.42],true);
}

// ---- parts met first on Abai avenue between Turkebaev and Prokofiev: the entrances of the metro of 2015, towers in three colours
/** a way down to the metro of 2015 under a vault of grey tin that falls from its glass front to the ground: l long, w wide, h = height of the front. The front looks to -u, the vault comes down at +u; brown granite at the foot, dark glass in silver bars at the sides, a flat canopy over the doors. q = its middle. Solid only with fences of kind 5 */
export function metroVault(q,{l=18,w=7.6,h=4.5,word='МЕТРО',tin=C('#9298a0'),silver=C('#aeb2b4'),stone=C('#6d4c40'),glass=[.075,.095,.11]}={}){
 if(!q)return;const S=q.S,n=12,o=w/2+.35,X=i=>-l/2+l*i/n,H=x=>{const t=Math.max(0,Math.min(1,(x+l/2)/l));return .55+(h-.55)*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),.72)},p=(x,v,d=0)=>[x,v,H(x)+d];
 // the vault: tin above, dark below, and its deep silver edge
 for(let i=0;i<n;i++){const a=X(i),b=X(i+1),k=[H(a)-H(b),0,b-a],c=tin.map(v=>v*(.93+.1*(i%2)));q.Q(S.met,[p(a,-o),p(b,-o),p(b,o),p(a,o)],k,c);q.Q(S.met,[p(a,-o,-.12),p(b,-o,-.12),p(b,o,-.12),p(a,o,-.12)],k.map(v=>-v),tin.map(v=>v*.4));
  for(const g of[-1,1])q.Q(S.met,[p(a,g*o,-.34),p(b,g*o,-.34),p(b,g*o,.02),p(a,g*o,.02)],[0,g,0],silver)}
 // the sides
 for(const g of[-1,1]){const v=g*w/2;q.B(S.trim,0,v,.25,l,.9,.36,stone,false);
  for(let i=0;i<n;i++){const a=X(i),b=X(i+1),A=H(a)-.12,B=H(b)-.12;if(A<.8)continue;q.Q(S.gl,[[a,v,.7],[b,v,.7],[b,v,Math.max(.71,B)],[a,v,A]],[0,g,0],glass.map(k=>k*(.8+.45*hash(i*3+w,g*5+2,77))));q.rod(S.met,[a,v+g*.04,.7],[a,v+g*.04,A],.045,silver)}
  let e=0;while(e<n&&H(X(e+1))>2.5)e++;q.rod(S.met,[X(0),v+g*.05,2.35],[X(e),v+g*.05,2.35],.035,silver)}
 q.B(S.trim,l/2,0,.25,.36,.9,w+.36,stone,false);
 // the front: piers, five panes with two doors, a band of silver, a row of panes under the canopy
 const f=-l/2,c=(w-.9)/5;q.Q(S.gl,[[f,-w/2+.4,.05],[f,w/2-.4,.05],[f,w/2-.4,2.5],[f,-w/2+.4,2.5]],[-1,0,0],glass.map(v=>v*1.25));q.Q(S.gl,[[f,-w/2+.2,3.05],[f,w/2-.2,3.05],[f,w/2-.2,h-.12],[f,-w/2+.2,h-.12]],[-1,0,0],glass);
 for(let i=0;i<=5;i++)q.B(S.met,f-.03,-w/2+.45+i*c,1.27,.12,2.5,.13,silver,false);q.B(S.met,f-.04,0,2.78,.16,.56,w,silver,true);for(let i=1;i<5;i++)q.B(S.met,f-.03,-w/2+i*w/5,3.72,.08,1.36,.08,silver,false);
 for(const g of[-1,1]){q.B(S.trim,f,g*(w/2-.12),1.05,.6,2.5,.5,stone,false);q.B(S.met,f,g*(w/2-.12),h/2+1.15,.4,h-2.3,.36,silver,false);for(const e of[.5,1.5])q.rod(S.met,[f-.1,g*(e*c+.34*(e>1?-1:1)),.9],[f-.1,g*(e*c+.34*(e>1?-1:1)),1.4],.02,[.7,.7,.68]);q.post(f,g*(w/2-.1),.35)}
 q.B(S.met,f-.55,0,h+.28,3,.13,w+1.7,silver,true);q.B(S.met,f-.45,0,h+.12,2.4,.22,w+.7,tin.map(v=>v*.6),true);for(const v of[-w/2+.6,0,w/2-.6])q.rod(S.met,[f-.02,v,2.95],[f-1.7,v,h+.2],.04,silver);
 q.B(S.trim,f-1.1,0,.06,2.1,.16,w+.4,C('#9a968c'),false);
 if(word)letters({q:1,quad:(_,...P)=>{if(P.every(k=>k[2]===P[0][2]&&k[2]>0))q.Q(S.met,P.map(k=>[f-.08-k[2],k[0],k[1]]),[-1,0,0],C('#24282b'))}},S.met,word,0,2.64,.3,{align:.5,d:.05});
}
/** a column of open loggias on side f of a pen(): dark red niche from u0 to u1, a slab and a railing on each of the floors a…b (fh = height of a storey, o = where the wall stands before the frame) */
export function loggiaColumn(K,f,u0,u1,{a=1,b=19,fh=3,o=0,out=.85,niche=C('#5c2a22'),slab=C('#c9b7a8'),iron=[.3,.31,.32]}={}){
 const{S,hash}=K;f.R(S.trim,u0,u1,.7+a*fh,.7+(b+1)*fh-.1,o+.05,niche);
 for(let l=a;l<=b;l++){const y=.7+l*fh;f.B(S.trim,u0-.1,u1+.1,y-.16,y+.08,o+out,slab,true);f.rail(u0,u1,y+.08,o+out-.05,iron,true,1);if(hash(u0*3+l,u1+l*5,78)<.8)f.G(u0+.35,u1-.35,y+.15,y+2.35,o+.09,[.09,.105,.12])}
}
/** a concrete tray for water in a lawn, two pale edges and a dark damp bottom, laid flat, so that wheels cross it: place = streetObjects(…), from a0 to a1 along b, w wide. A square mouth closes each end that is asked for */
export function concreteTray(place,a0,a1,b,{w=.62,ends=[1,1],color=C('#a9a698'),step=3.2}={}){
 const n=Math.max(1,Math.round((a1-a0)/step)),l=(a1-a0)/n;
 for(let i=0;i<n;i++){const q=place(a0+(i+.5)*l,b);if(!q)continue;const c=color.map(v=>v*(.82+.24*hash(i,a0+b,81)));for(const s of[-1,1])q.B(q.S.trim,0,s*w/2,-.02,l-.03,.3,.13,c);q.B(q.S.trim,0,0,-.1,l,.24,w,color.map(v=>v*.33))}
 [a0,a1].forEach((a,i)=>{const q=ends[i]&&place(a,b);if(q){q.B(q.S.trim,0,0,-.02,.5,.36,w+.5,color.map(v=>v*.9));q.B(q.S.trim,0,0,.17,.3,.03,w*.6,color.map(v=>v*.3),false)}});
}
/** a sea container as a shed: l long along the street, ribbed sheets, corner posts, the doors at its +u end; plate = false: no pale plate. Solid with a ring of fence kind 5 round it */
export function shippingContainer(q,{l=12.2,w=2.44,h=2.6,color=C('#2456a0'),plate=true}={}){
 if(!q)return;const S=q.S,dark=color.map(v=>v*.62);
 q.B(S.met,0,0,h/2+.02,l-.1,h-.14,w-.12,color.map(v=>v*.86));
 const n=Math.round(l/.46);for(let i=0;i<n;i++)for(const s of[-1,1])q.B(S.met,-l/2+l*(i+.5)/n,s*(w/2-.045),h/2,.2,h-.3,.05,color.map(v=>v*(.92+.16*hash(i,s,82))),false);
 for(const u of[-1,1])for(const v of[-1,1])q.B(S.met,u*(l/2-.08),v*(w/2-.08),h/2-.04,.17,h+.12,.17,dark);
 for(const v of[-1,1])for(const y of[.06,h-.06])q.B(S.met,0,v*(w/2-.05),y,l,.13,.12,dark,true);
 for(const u of[-1,1])for(const y of[.06,h-.06])q.B(S.met,u*(l/2-.05),0,y,.12,.13,w,dark,true);
 for(const v of[-.62,-.2,.2,.62])q.rod(S.met,[l/2+.02,v,.15],[l/2+.02,v,h-.15],.025,[.42,.43,.42]);
 if(plate)q.B(S.met,l/2-1,-(w/2+.01),h*.62,.5,.95,.03,[.62,.6,.55],true);
}
/** the yellow cabinet of a gas regulator on its slab behind a low railing, l along the street */
export function gasCabinet(q,{l=4.6,w=3.4,color=C('#d9a92a')}={}){
 if(!q)return;const S=q.S;q.B(S.trim,0,0,.02,l,.3,w,C('#a7a396'));q.B(S.met,0,0,1.15,2.3,1.95,1.15,color);q.B(S.met,0,0,2.17,2.5,.1,1.35,color.map(v=>v*.7),true);
 for(const u of[-.57,.57])for(const s of[-1,1]){q.B(S.met,u,s*.59,1.15,1.04,1.7,.03,color.map(v=>v*.88));q.B(S.met,u,s*.61,1.75,.5,.3,.03,color.map(v=>v*.4))}
 const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[u*(l/2-.1),v*(w/2-.1)]);P.forEach((p,i)=>{const e=P[(i+1)%4],n=Math.round(Math.hypot(e[0]-p[0],e[1]-p[1])/1.1);for(const h of[.55,1.2])q.rod(S.met,[...p,h],[...e,h],.03,color);for(let k=0;k<n;k++){const u=p[0]+(e[0]-p[0])*k/n,v=p[1]+(e[1]-p[1])*k/n;q.rod(S.met,[u,v,.1],[u,v,1.2],.03,color)}q.post(...p,.1)});
}
// ---- parts met first on Karasai batyr between Aitiev and Nurly zhol: walls that got a new skin
/** a wall dressed anew in sheets or paint, windows of its own: the wall of the house below is covered from the ground to h. lv storeys, bay = metres of one window, win = [width, height], sill = its foot over the floor of the storey,
 *  frame = its frame, panes in a window, field(i, storey, n) = colour of the cell round window i from the left (nothing = color), skip(i, storey, n) = no window here, foot = colour of the plinth, joint = metres between the seams of the sheets (0 = plaster) */
export function cladFront({S},W,{lv=2,h=8.2,bay=3,win=[1.8,1.9],sill=.95,panes=2,color=C('#d5d6d2'),frame=[.05,.055,.06],glass=[.075,.09,.1],field=()=>null,skip=()=>false,foot=C('#6f6d68'),joint=0,seed=0}={}){
 if(!W)return;const n=Math.max(1,Math.round((W.L-.3)/bay)),d=W.L/n,f=(h-.9)/lv,N=[W.nx,0,W.nz],R=(i,j)=>hash(seed+i*3.5+W.L,j*7.5+seed,83),flat=(m,u0,u1,y0,y1,o,c,uv=null)=>m.quad(W.at(u0,y0,o),W.at(u1,y0,o),W.at(u1,y1,o),W.at(u0,y1,o),N,uv,c);
 for(let l=0;l<lv;l++)for(let i=0;i<n;i++){const u=(i+.5)*d,y=.5+l*f,c=field(i,l,n)||color,k=.95+.09*R(i,l);flat(S.trim,i*d,(i+1)*d,y,y+f+(l===lv-1?h-.5-lv*f:0),.05,c.map(v=>v*k));
  if(skip(i,l,n))continue;const w=win[0],a=y+sill,b=a+win[1],g=(w-.08*(panes+1))/panes;W.B(S.trim,u,(a+b)/2,.06,w,win[1],.08,frame);W.B(S.met,u,a-.05,.12,w+.12,.05,.2,frame.map(v=>v*.8+.1));
  for(let p=0;p<panes;p++){const x=u-w/2+.08+p*(g+.08);flat(S.gl,x,x+g,a+.08,b-.08,.108,glass.map(v=>v*(.75+.5*R(i*5+p,l+20))),[.3,.25,.7,.25,.7,.75,.3,.75])}}
 W.B(S.trim,W.L/2,.1,.06,W.L+.1,.9,.12,foot);W.B(S.met,W.L/2,h+.02,.08,W.L+.2,.14,.26,color.map(v=>v*.7));
 if(joint)for(let y=.5+joint;y<h-.1;y+=joint)flat(S.trim,0,W.L,y-.012,y+.012,.056,color.map(v=>v*.62));
}
// ---- parts met first on Abai avenue between Taitory batyr and Aitei batyr: a new quarter in stripes of colour
/** stripes of colour over whole bays of a wall in style 11, cut out round its windows: S = [[bay from the left, from storey, to storey, colour], …]. The house needs sd:.73 (every third window wide, from either end, white insets) and lv, h as here.
 *  low, foot = the lowest storeys of all other bays in one dark colour; open = bays with a column of open balconies, slab their colour */
export function bayStripes(kit,W,S,{lv=9,h=28,low=0,foot=[.03,.028,.027],open=[],slab=foot,out=.045}={}){
 if(!W)return;const {S:M}=kit,n=Math.max(1,Math.floor((W.L-.9)/2.9)),d=(W.L-.9)/n,f=(h-1)/lv,N=[W.nx,0,W.nz],{quad}=tools(kit),o0=W.at(0,0,0),e={A:[o0[0],o0[2]],t:[W.nz,-W.nx],N:[W.nx,W.nz]};
 const R=(u0,u1,h0,h1,c)=>quad(M.trim,W.at(u0,h0,out),W.at(u1,h0,out),W.at(u1,h1,out),W.at(u0,h1,out),N,c);
 const bay=(i,a,b,c)=>{const x=.45+i*d-(i?0:.45),y=.45+(i+1)*d+(i===n-1?.45:0),m=.45+(i+.5)*d,k=(i%3===1?1.1:.85)+.05,lo=a?.7+a*f:0,hi=b>=lv?h-.05:.7+b*f;R(x,m-k,lo,hi,c);R(m+k,y,lo,hi,c);
  for(let j=a;j<=b;j++){const p=j===a?lo:.7+(j-1)*f+2.5,q=j===b?hi:.7+j*f+.45;if(q>p+.02)R(m-k,m+k,p,q,c)}};
 const busy=new Set();for(const[i,a,b,c]of S)if(i<n){bay(i,a,Math.min(b,lv),c);if(!a)busy.add(i);else if(low&&a<low)busy.add(i),bay(i,0,a,foot)}
 if(low)for(let i=0;i<n;i++)if(!busy.has(i))bay(i,0,low,foot);
 for(const i of open)for(let j=1;j<lv;j++){const u=.45+(i+.5)*d,y=W.at(u,.7+j*f-.15,0)[1];bit(M.bits,e,u,y,2.5,1.12,1.05,j<low?foot:slab,BIT.open,.5)}
}
/** the yellow board that warns of blind walkers: a white plate with dark glasses and three dots on two legs. Seen from u*g */
export function blindBoard(q,{g=-1,foot=2.1,w=1.1,h=1.9}={}){
 if(!q)return;const S=q.S,t=foot+h/2,{f}=boardFace(q,g),dot=(x,y,r,o)=>{for(let k=0;k<8;k+=2){const p=a=>[x+Math.cos(a*Math.PI/4)*r,y+Math.sin(a*Math.PI/4)*r];f([[x,y],p(k),p(k+1),p(k+2)],DARK,o)}};
 for(const s of[-1,1]){q.rod(S.met,[-g*.03,s*w*.34,-.2],[-g*.03,s*w*.34,t],.035,STEEL);q.post(0,s*w*.34,.08)}
 q.B(S.met,0,0,t,.06,h,w,C('#e39a12'),true);const y=foot+h*.36;f([[-w*.42,y-.3],[w*.42,y-.3],[w*.42,y+.3],[-w*.42,y+.3]],WHITE,1);
 for(const s of[-1,1])dot(s*.2,y,.13,2);f([[-.1,y+.02],[.1,y+.02],[.1,y+.07],[-.1,y+.07]],DARK,2);for(let k=0;k<4;k++){const v=foot+h-.24-k*.21,l=w*(k%2?.3:.38);f([[-l,v-.055],[l,v-.055],[l,v+.055],[-l,v+.055]],DARK,1)}
}
/** a railing of black steel between two points, a leaning cross in every bay: platforms of stops and kerbs of the wide avenues in the west. Solid only with a fence of kind 5 beside it */
export function crossRail(kit,a,b,{h=1.1,step=1.5,color=[.022,.023,.025]}={}){
 const {S,X,Z,here,y,rod}=kit,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/step)),p=(i,v)=>{const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;return[x-X,y(x,z)+v,z-Z]};
 if(!here((a[0]+b[0])/2,(a[1]+b[1])/2))return;for(let i=0;i<=n;i++){rod(S.met,p(i,-.05),p(i,h),.035,color);if(i===n)break;for(const v of[.12,h-.03])rod(S.met,p(i,v),p(i+1,v),.03,color);rod(S.met,p(i,.12),p(i+1,h-.03),.022,color);rod(S.met,p(i,h-.03),p(i+1,.12),.022,color)}
}
/** where a side street may only turn: a red and white triangle "give way", a blue disc with a bent white arrow, a white plate with a camera and a dark foot; seen from u*g. turn: 1 right, -1 left, 0 without the disc */
export function yieldSign(q,{h=3.1,g=1,w=.9,turn=1,plate=true}={}){
 if(!q)return;const S=q.S,ivory=[.72,.72,.7],blue=C('#1553a8'),red=C('#c22a24'),e=g*.05,r=w*.42;
 q.rod(S.met,[0,0,-.2],[0,0,h+w*.42],.035,STEEL);q.post(0,0,.09);
 const f=(P,y,c,o)=>{const T=P.map(([a,b])=>[e+g*o,-a*g,y+b]);q.Q(S.met,T,[g,0],c)},tri=(k,y,c,o)=>f([[-k,k*.58],[0,-k*1.15],[k,k*.58],[k,k*.58]],y,c,o);
 q.B(S.met,0,0,h,.03,.12,w*.5,STEEL,true);tri(w*.5,h,red,.02);tri(w*.34,h,ivory,.03);
 const back=(P,y)=>q.Q(S.met,P.map(([a,b])=>[e-g*.01,-a*g,y+b]),[-g,0],STEEL);back([[-w*.5,w*.29],[0,-w*.575],[w*.5,w*.29],[w*.5,w*.29]],h);
 let y=h-w*.62-r;
 if(turn){for(const[R,c,o]of[[r,ivory,.02],[r*.93,blue,.03]])for(let k=0;k<12;k++){const t=k*Math.PI/6,u=t+Math.PI/6;f([[0,0],[Math.cos(t)*R,Math.sin(t)*R],[Math.cos(u)*R,Math.sin(u)*R],[Math.cos(u)*R,Math.sin(u)*R]],y,c,o)}
  back([[-r*.7,-r*.7],[r*.7,-r*.7],[r*.7,r*.7],[-r*.7,r*.7]],y);
  const m=P=>f(P.map(([a,b])=>[a*r*turn,b*r]),y,ivory,.04);m([[-.5,-.6],[-.28,-.6],[-.28,.2],[-.5,.2]]);m([[-.5,.02],[.2,.02],[.2,.24],[-.5,.24]]);m([[.2,-.16],[.62,.13],[.2,.42],[.2,.42]]);y-=r+.45}
 if(plate){q.B(S.met,g*.03,0,y,.03,.8,.52,ivory,true);f([[-.24,-.38],[.24,-.38],[.24,-.24],[-.24,-.24]],y,DARK,.01);f([[-.12,-.14],[.12,-.14],[.12,.03],[-.12,.03]],y,DARK,.01);f([[-.17,.12],[.17,.12],[.12,.28],[-.12,.28]],y,C('#3f8a55'),.01)}
}
/** grey steel posts that keep cars off a pavement: place = streetObjects(…), P = [[along, across],…] */
export function steelPosts(place,P,{h=.95,r=.07,color=[.36,.38,.39]}={}){
 for(const[a,b]of P){const q=place(a,b);if(!q)continue;q.rod(q.S.met,[0,0,-.15],[0,0,h],r,color);q.B(q.S.met,0,0,h+.01,r*2.3,.05,r*2.3,color.map(v=>v*1.25),true);q.post(0,0,r+.03)}
}
/** a column of half-round loggias of a panel house of the 1980s: W = the wall, u = its middle, r = radius, out = straight part before the curve, h0 = floor of the lowest one */
export function roundLoggias({S},W,u,{h0=.95,floors=6,fh=2.82,r=1.5,out=.3,rail=1.15,color=C('#cdc7ba'),glass=[.085,.105,.12],seed=0,n=6}={}){
 const T=[W.nz,-W.nx],F=[0,0,1,0,1,1,0,1],P=[[u-r,0],...Array.from({length:n+1},(_,i)=>{const t=i*Math.PI/n;return[u-r*Math.cos(t),out+r*Math.sin(t)]}),[u+r,0]],m=P.length-1;
 const face=(M,i,y0,y1,uv,c)=>{const[a,p]=P[i],[b,q]=P[i+1],l=Math.hypot(b-a,q-p)||1,s=-(q-p)/l,o=(b-a)/l;M.quad(W.at(a,y0,p),W.at(b,y0,q),W.at(b,y1,q),W.at(a,y1,p),[T[0]*s+W.nx*o,0,T[1]*s+W.nz*o],uv,c)};
 const lid=(y,up,c)=>{for(let i=1;i<m-1;i++){const A=W.at(P[i][0],y,0),B=W.at(P[i+1][0],y,0),D=W.at(P[i+1][0],y,P[i+1][1]),E=W.at(P[i][0],y,P[i][1]);up?S.trim.quad(E,D,B,A,[0,1,0],null,c):S.trim.quad(A,B,D,E,[0,-1,0],null,c)}};
 for(let j=0;j<floors;j++){const y=h0+j*fh,t=.88+.2*hash(seed*3+j,u*2,71),c=color.map(v=>v*t),open=hash(seed+j*5,u*3,72)>.86;
  for(let i=0;i<m;i++){const g=.7+.6*hash(i*3+seed,j*7+u,73);face(S.trim,i,y-.2,y+rail,null,c);face(S.gl,i,y+rail,y+fh-.2,F,(open?[.03,.032,.035]:glass).map(v=>v*g))}
  if(hash(seed+j*2,u*5,74)<.35)W.B(S.met,u+r+.42,y+.7,.2,.78,.56,.34,[.5,.5,.48])}
 lid(h0-.2,false,color.map(v=>v*.5));const top=h0+floors*fh-.2;for(let i=0;i<m;i++)face(S.trim,i,top,top+.24,null,color);lid(top+.24,true,color.map(v=>v*.8));
}
/** a red triangle with a walking man over a round limit on one post, as before the crossings of side streets. Seen from u*g */
export function limitSign(q,{n=40,g=-1,h=2.3}={}){
 if(!q)return;const S=q.S,{f,text}=boardFace(q,g),red=C('#b3201f'),disc=(r,c,o)=>{for(let k=0;k<12;k++){const p=t=>[Math.cos(t*Math.PI/6)*r,h+Math.sin(t*Math.PI/6)*r];f([[0,h],p(k),p(k+1)],c,o)}};
 q.rod(S.met,[0,0,-.2],[0,0,h+.95],.035,STEEL);q.post(0,0,.09);q.B(S.met,0,0,h,.05,.44,.44,STEEL,true);q.B(S.met,0,0,h+.56,.05,.3,.5,STEEL,true);
 disc(.34,red,0);disc(.26,WHITE,1);text(String(n),0,h,.24,DARK,3);
 const y=h+.4;f([[-.45,y],[.45,y],[0,y+.78]],red,0);f([[-.3,y+.09],[.3,y+.09],[0,y+.6]],WHITE,1);f([[-.03,y+.24],[.05,y+.24],[.04,y+.42],[-.04,y+.42]],DARK,2);f([[-.13,y+.12],[-.07,y+.12],[.02,y+.26],[-.03,y+.26]],DARK,2);f([[.08,y+.12],[.14,y+.12],[.05,y+.26],[0,y+.26]],DARK,2);
}
// ---- parts met first on Kazybek bi between the Old Square and Zheltoksan
/** the stairs down to an underpass under a shell of clouded sheets on a white steel lattice: it rises in a curve from the closed end to the high open one. p, U, l, w and the use of pit, rim, apron as in stairCover */
export function shellStairs(p,U,l=9,w=6.4,{deep=2.7,high=3.5,stone=C('#a59d90'),tile=C('#a39c90'),glass=[.3,.33,.33],iron=[.6,.61,.6]}={}){
 const at=(u,v)=>r2([p[0]+U[0]*u-U[1]*v,p[1]+U[1]*u+U[0]*v]),box=(d,e=d)=>[at(-l/2-d,-w/2-d),at(l/2+e,-w/2-d),at(l/2+e,w/2+d),at(-l/2-d,w/2+d)],a=l/2,b=w/2;
 return{pit:box(0),apron:box(1.3,2.5),rim:{kind:5,h:.95,P:[at(a,-b-.2),at(-a-.2,-b-.2),at(-a-.2,b+.2),at(a,b+.2)]},draw(kit){
  if(!kit.here(...p))return;const{S,X,Z,y,rod}=kit,{quad}=tools(kit),Y=y(...p),W=(u,v,h)=>{const q=at(u,v);return[q[0]-X,Y+h,q[1]-Z]},g=(u,v)=>y(...at(u,v))-Y,D=(u,v,h=0)=>[U[0]*u-U[1]*v,h,U[1]*u+U[0]*v],face=(m,P,n,c)=>quad(m,...P.map(q=>W(...q)),D(...n),c),k=(v,c=tile)=>c.map(q=>q*v);
  // the hole, as in stairCover: steps of 16 cm, a floor, tiled walls, the dark way under the road
  const n=Math.round(deep/.16),run=.32,rise=deep/n,top=g(a,0),e=a-n*run,low=top-deep;
  for(let i=0;i<n;i++){const u=a-i*run,h=top-i*rise,s=.95-.5*i/n;face(S.trim,[[u,-b,h],[u,b,h],[u,b,h-rise],[u,-b,h-rise]],[-1,0],k(s*.8));face(S.trim,[[u,-b,h-rise],[u,b,h-rise],[u-run,b,h-rise],[u-run,-b,h-rise]],[0,0,1],k(s))}
  face(S.trim,[[e,-b,low],[e,b,low],[-a,b,low],[-a,-b,low]],[0,0,1],k(.4));
  for(const s of[-1,1])for(let i=0;i<4;i++){const u0=a-l*i/4,u1=a-l*(i+1)/4,q=(u,h)=>[u,s*b,h];face(S.trim,[q(u0,top-1.2),q(u1,top-1.2),q(u1,g(u1,s*b)+.02),q(u0,g(u0,s*b)+.02)],[0,-s],k(.75));face(S.trim,[q(u0,low-.1),q(u1,low-.1),q(u1,top-1.2),q(u0,top-1.2)],[0,-s],k(.45))}
  face(S.trim,[[-a,-b,low],[-a,b,low],[-a,b,g(-a,b)+.02],[-a,-b,g(-a,-b)+.02]],[1,0],k(.5));face(S.trim,[[-a+.03,-b+.35,low],[-a+.03,b-.35,low],[-a+.03,b-.35,top-.45],[-a+.03,-b+.35,top-.45]],[1,0],DARK);
  // low walls on three sides, each piece on its own ground
  const wall=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),m=Math.max(1,Math.round(L/2.4)),t=D((u1-u0)/L,(v1-v0)/L);for(let i=0;i<m;i++){const f=(i+.5)/m,u=u0+(u1-u0)*f,v=v0+(v1-v0)*f,h=g(u,v);boxAt(S.trim,...W(u,v,h+.3),t[0],t[2],L/m-.015,1,.3,k(.9+.16*kit.hash(u*3+p[0],v*3,97),stone),true);boxAt(S.trim,...W(u,v,h+.84),t[0],t[2],L/m,.08,.4,k(1.15,stone),true)}};
  for(const s of[-1,1])wall(a,s*(b+.17),-a-.32,s*(b+.17));wall(-a-.17,-b-.32,-a-.17,b+.32);
  // the shell: sheets seen from both sides, long and cross bars, a diagonal in every other cell, struts from the walls
  const A=a+.7,B=b+.75,N=8,M=6,H=u=>.95+(high-.95)*Math.sin(Math.PI/2*Math.min(1,(u+A)/(2*A))),x=i=>-A+2*A*i/N,z=j=>-B+2*B*j/M,q=(i,j,o=0)=>[x(i),z(j),H(x(i))+o];
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const P=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)],c=k(.78+.44*kit.hash(i*3+p[0],j*5+p[1],71),glass);face(S.gl,P,[-.3,0,1],c);face(S.gl,P.map(([u,v,h])=>[u,v,h-.03]),[.3,0,-1],k(.75,c));if((i+j)%2)rod(S.met,W(...q(i,j,.04)),W(...q(i+1,j+1,.04)),.022,iron)}
  for(let i=0;i<=N;i++)rod(S.met,W(...q(i,0,.03)),W(...q(i,M,.03)),i===N||!i?.06:.035,iron);for(let j=0;j<=M;j++)for(let i=0;i<N;i++)rod(S.met,W(...q(i,j,.03)),W(...q(i+1,j,.03)),j%M?.03:.06,iron);
  for(const s of[-1,1])for(let i=2;i<=N;i+=2){const u=Math.min(a-.1,x(i)),h=g(u,s*b)+.85;rod(S.met,W(u,s*(b+.17),h),W(u,s*(b+.4),H(u)),.05,iron);if(i<N)rod(S.met,W(u,s*(b+.17),h),W(x(i+1),s*(b+.4),H(x(i+1))),.03,iron)}}};
}
/** plain piers over the ribbon of glass that style 12 (modernist bands) draws round a house: n bays along the wall, piers w wide from h0 to h1, in the colour of the wall */
export function ribbonPiers({S},W,n,{w=.8,h0=0,h1,color,out=.06}){
 if(!W)return;for(let i=0;i<=n;i++){const u=Math.max(w/2,Math.min(W.L-w/2,W.L*i/n));W.B(S.trim,u,(h0+h1)/2,out,w,h1-h0,out*2,color)}
}
/** a lowered boom over a way into a parking: a tumba with its lamp at the place, the striped bar l metres long to side*v and the fork that holds its end. The bar is only a picture, wheels pass; the posts are solid */
export function loweredBoom(q,l=4.6,{side=1,base=C('#e58a12'),stripe=C('#b3261e'),h=.98}={}){
 if(!q)return;const S=q.S,n=Math.max(4,Math.round(l/.55)),d=l/n;
 q.B(S.met,0,0,.52,.34,1.08,.34,base);q.B(S.met,0,0,1.09,.38,.07,.38,DARK,true);q.post(0,0,.25);
 for(let k=0;k<n;k++)q.B(S.met,.2,side*(k+.5)*d,h,.05,.09,d,k%2?stripe:WHITE,true);
 q.B(S.met,.2,side*l,h/2-.05,.07,h,.07,STEEL);q.post(.2,side*l,.08);
}
// ---- parts met first on Abai avenue between Prokofiev and Utegen Batyr
/** the long front of a panel slab of about 1980 with loggias behind lattices: cols = the columns from left to right, W a window, X a loggia behind two crossed pairs of bars, d a narrow pale panel with a dark lozenge. top = height of the strip of vent slots under the roof, door(column) = an entrance stands there on the ground: that field stays open. Clads the whole wall: the house needs `balconies:false` */
export function diamondFront({S},W,{lv=8,h=27,top=2.5,cols='WXdXWWXdXW',panel=C('#8f8a80'),pale=C('#b9b59f'),strip=C('#8e8a63'),bars=C('#cfcab4'),glass=[.085,.1,.11],door=()=>false,seed=0}={}){
 if(!W)return;const N=[W.nx,0,W.nz],F=[0,0,1,0,1,1,0,1],size={W:3.3,X:3.6,d:2},list=[...cols],k=W.L/list.reduce((s,c)=>s+size[c],0),f=(h-top-.7)/lv,R=(i,j)=>hash(seed+i*3.5+W.L,j*7.5+seed,84),dark=[.045,.045,.043];
 const flat=(m,u0,u1,y0,y1,o,c,uv=null)=>m.quad(W.at(u0,y0,o),W.at(u1,y0,o),W.at(u1,y1,o),W.at(u0,y1,o),N,uv,c);
 const slat=(a,b,c,d,o,w=.075)=>{const l=Math.hypot(c-a,d-b),s=-(d-b)/l*w,t=(c-a)/l*w;S.trim.quad(W.at(a-s,b-t,o),W.at(c-s,d-t,o),W.at(c+s,d+t,o),W.at(a+s,b+t,o),N,null,bars)};
 const open=[];let u=0;list.forEach((c,i)=>{const w=size[c]*k,m=u+w/2,base=(c==='W'?panel:pale).map(v=>v*(.92+.16*R(i,60))),gap=door(i);if(gap)open.push([u,u+w]);flat(S.trim,u,u+w,gap?.7+f-.1:.4,h-top,.05,base);flat(S.trim,u-.03,u+.03,.4,h-top,.056,base.map(v=>v*.55));
  for(let l=0;l<lv;l++){const y=.7+l*f,r=R(i,l);
   if(c==='W'){const g=.7+.7*R(i+9,l);flat(S.gl,m-.9,m+.9,y+.95,y+2.4,.075,glass.map(v=>v*g),F);W.B(S.met,m,y+.9,.12,1.95,.05,.16,[.4,.4,.38]);if(r<.3)conditioner(S,W,m+(r<.15?-1:1)*Math.min(1.15,w/2-.45),y+.62)}
   else if(c==='d'){if(l||!gap)S.trim.quad(W.at(m,y+.4,.07),W.at(m+w*.3,y+f/2,.07),W.at(m,y+f-.3,.07),W.at(m-w*.3,y+f/2,.07),N,null,dark)}
   else{const a=u+.24,b=u+w-.24,y0=y+.08,y1=y+f-.1;flat(S.trim,a,b,y0,y1,.065,r<.2?pale.map(v=>v*.8):dark);if(r>.32)flat(S.gl,a+.1,b-.1,y+1,y1-.1,.08,glass.map(v=>v*(.7+r*.6)),F);
    for(const[p,q]of[[a,m],[m,b]]){slat(p,y0,q,y1,.17);slat(q,y0,p,y1,.17)}W.B(S.trim,m,y,.1,w-.3,.16,.2,bars.map(v=>v*.9))}}
  u+=w});
 for(let l=1;l<lv;l++)flat(S.trim,0,W.L,.7+l*f-.03,.7+l*f+.03,.058,panel.map(v=>v*.6));
 flat(S.trim,0,W.L,h-top,h-.02,.07,strip);W.B(S.trim,W.L/2,h-top,.08,W.L,.14,.16,strip.map(v=>v*.7));W.B(S.met,W.L/2,h+.02,.08,W.L+.2,.14,.26,strip.map(v=>v*.55));
 for(let i=0,n=Math.round(W.L/1.35);i<n;i++)if(i%4!==3){const x=(i+.5)*W.L/n;flat(S.trim,x-.08,x+.08,h-1.35,h-.8,.078,dark)}
 // streaks under the roof and the dark foot down to the ground
 for(let i=0;i<7;i++){const x=(i+.2+.6*R(i,70))*W.L/7;flat(S.trim,x-.2,x+.25,h-top-1.2-2*R(i,71),h-top,.06,panel.map(v=>v*.72))}
 for(let i=0,p=0;i<=open.length;i++){const q=open[i]?.[0]??W.L;if(q-p>.2)W.B(S.trim,(p+q)/2,-.2,.06,q-p,1.4,.12,panel.map(v=>v*.62));p=open[i]?.[1]}
}
// ---- parts met first on Karasai batyr between Mukanov and Baizakov
/** a round limit on a yellow plate over the blue board with the lanes of the street (l = turn left, s = straight on, r = turn right), on one post; seen from u*g */
export function laneLimit(q,{n=40,lanes='ls',g=-1,h=2.1}={}){
 if(!q)return;const S=q.S,{f,text}=boardFace(q,g),w=lanes.length*.42,y=h+1.02,disc=(r,c,o)=>{for(let k=0;k<12;k++){const p=t=>[Math.cos(t*Math.PI/6)*r,y+Math.sin(t*Math.PI/6)*r];f([[0,y],p(k),p(k+1)],c,o)}};
 q.rod(S.met,[0,0,-.2],[0,0,h+1.3],.035,STEEL);q.post(0,0,.09);q.B(S.met,0,0,h+.32,.05,.66,w,C('#1553a8'),true);q.B(S.met,0,0,y,.05,.68,.68,C('#e0a915'),true);
 disc(.31,C('#b3201f'),1);disc(.235,WHITE,2);text(String(n),0,y,.22,DARK,4);
 for(let i=0;i<lanes.length;i++){const x=-w/2+.42*(i+.5),d=lanes[i]==='l'?-1:lanes[i]==='r'?1:0,b=h+.06;
  f([[x-.03,b],[x+.03,b],[x+.03,b+.3],[x-.03,b+.3]],WHITE,1);
  if(d){f([[x-.03,b+.24],[x+d*.12,b+.28],[x+d*.12,b+.34],[x-.03,b+.3]],WHITE,2);f([[x+d*.11,b+.21],[x+d*.19,b+.31],[x+d*.11,b+.41]],WHITE,2)}else f([[x-.09,b+.28],[x+.09,b+.28],[x,b+.46]],WHITE,2)}
}
// ---- parts met first on Karasai batyr between Zenkov and Kaldayakov: the yard of a kindergarten
/** a six-sided hut for shade in the yard of a kindergarten: a tin roof with a yellow knob on posts, a low railing with one side left open; r = its radius, open = number of the open side */
export function shadeHut(q,{r=2.3,h=2.3,roof=C('#a33b34'),posts=C('#c9a64a'),open=0}={}){
 if(!q)return;const S=q.S,p=(k,s)=>[Math.cos(k*Math.PI/3)*s,Math.sin(k*Math.PI/3)*s],top=h+r*.5,e=r+.3;
 for(let k=0;k<6;k++){const a=p(k,e),b=p(k+1,e),m=p(k+.5,1),t=1+.09*(k%3-1),c=p(k,r),d=p(k+1,r);
  q.Q(S.met,[[...a,h-.05],[...b,h-.05],[0,0,top],[0,0,top]],[m[0],m[1],1.6],roof.map(v=>v*t));q.Q(S.met,[[...a,h-.06],[...b,h-.06],[0,0,top-.05],[0,0,top-.05]],[0,0,-1],roof.map(v=>v*.55));
  q.rod(S.met,[...c,-.2],[...c,h],.05,posts);q.post(...c,.1);if(k!==open)for(const y of[.35,.85])q.rod(S.met,[...c,y],[...d,y],.03,posts)}
 q.B(S.met,0,0,top+.08,.22,.26,.22,C('#e0b52c'),true);
}
// ---- parts met first on Kazybek bi between Kaldayakov and Kairbekov: garages along the street
/** the front of a row of old garages: cells = [[width, colour of the doors, {door: height, null = plain wall, wall, band: colours, awn: metres of a tin awning, rise}],…] from the left, stretched to the length of W.
 *  Two steel leaves each with a hasp and rust, sheets of tin above them, no two roofs of one height. The house below should have style 4 (garages) */
export function garageRow({S},W,cells,{top=3.05,seed=0,roof=C('#5b4a3e'),wall=C('#8d877b'),band=C('#6f4a37')}={}){
 if(!W)return;const k=W.L/cells.reduce((s,c)=>s+c[0],0),R=(i,j)=>hash(seed+i*3.7,j*7.3+W.L,85);let a=0;
 cells.forEach(([w0,c,o={}],i)=>{const w=w0*k,u=a+w/2,t=top+(o.rise||0)+R(i,1)*.32,d=o.door===undefined?2.25+R(i,2)*.2:o.door,base=(o.wall||wall).map(v=>v*(.85+.3*R(i,3)));a+=w;
  W.B(S.trim,u,t/2,.045,w,t,.09,base);
  if(d){const g=w-.5,l=g/2-.03;W.B(S.met,u,d/2+.06,.11,g+.2,d+.14,.05,c.map(v=>v*.42));
   for(const e of[-1,1]){const x=u+e*g/4,n=c.map(v=>v*(.84+.3*R(i,4+e)));W.B(S.met,x,d/2+.05,.15,l,d-.06,.05,n);for(const y of[.32,d-.3])W.B(S.met,x,y,.185,l-.06,.07,.03,n.map(v=>v*.72));
    W.B(S.met,x+(R(i,7+e)-.5)*l*.6,.3+R(i,9)*.3,.178,.1+R(i,10+e)*.25,.5+R(i,9)*.6,.008,[.13,.06,.035])}
   W.B(S.met,u+.12,1.1,.2,.2,.13,.05,[.05,.05,.05])}
  const y=(d||t-.9)+.18,b=(o.band||band).map(v=>v*(.7+.55*R(i,12)));if(t-y>.15){W.B(S.met,u,(y+t)/2,.12,w-.03,t-y,.07,b);for(let h=y+.12;h<t-.05;h+=.2)W.B(S.met,u,h,.165,w-.03,.04,.03,b.map(v=>v*.68))}
  W.B(S.met,u,t+.04,.16,w+.05,.07,.55,roof.map(v=>v*(.75+.5*R(i,13))));
  if(o.awn){const z=o.awn,m=(A,n)=>S.met.quad(...A,n,null,[.36,.41,.46]),p=(x,h,f)=>W.at(u+x*w/2,h,f),h0=t-.05,h1=t-.55;m([p(-1,h1,z),p(1,h1,z),p(1,h0,.2),p(-1,h0,.2)],[0,1,0]);m([p(-1,h0-.04,.2),p(1,h0-.04,.2),p(1,h1-.04,z),p(-1,h1-.04,z)],[0,-1,0]);for(const e of[-1,1])W.B(S.met,u+e*(w/2-.06),(h1-.13)/2,z-.06,.06,h1+.13,.06,[.4,.41,.4])}
 });
}
/** a red eight-sided stop sign on a post, seen from u*g */
export function stopSign(q,{h=2.5,g=-1,r=.4}={}){
 if(!q)return;const S=q.S,red=C('#b81d1d'),white=[.72,.72,.7],p=(k,e,o)=>{const a=(k+.5)*Math.PI/4;return[g*(.05+o),-g*Math.cos(a)*e,h+Math.sin(a)*e]};
 q.rod(S.met,[0,0,-.2],[0,0,h+r],.035,STEEL);q.post(0,0,.09);
 const oct=(e,o,c,n=g)=>{for(const P of[[4,7,0,3],[4,5,6,7],[3,0,1,2]])q.Q(S.met,P.map(k=>p(k,e,o)),[n,0],c)};oct(r,0,white);oct(r*.93,.012,red);oct(r,-.03,[.3,.31,.31],-g);
 const f=(x,y,w,t)=>q.Q(S.met,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[g*.075,-g*(x+a*w/2),h+y+b*t/2]),[g,0],white),t=.035,L=(x,l)=>{for(const[a,b,c,d]of l)f(x+a,b,c,d)};
 L(-.225,[[0,.085,.11,t],[0,0,.11,t],[0,-.085,.11,t],[-.04,.043,t,.08],[.04,-.043,t,.08]]);L(-.075,[[0,.085,.12,t],[0,0,t,.2]]);L(.075,[[0,.085,.11,t],[0,-.085,.11,t],[-.04,0,t,.2],[.04,0,t,.2]]);L(.225,[[-.04,0,t,.2],[0,.085,.11,t],[0,0,.11,t],[.04,.043,t,.08]]);
}
/** a railing of pale bars between square posts on a low wall of dark stone, l long: fences of old corner houses. Solid only if the piece says so */
export function plinthRail(q,l,{foot=.5,h=1.3,stone=C('#59554f'),iron=C('#b9bab5'),step=2.6}={}){
 if(!q)return;const S=q.S,n=Math.max(1,Math.round(l/step));q.B(S.trim,0,0,foot/2-.15,l,foot+.3,.36,stone,false);q.B(S.trim,0,0,foot+.03,l+.04,.07,.44,stone.map(v=>v*1.3));
 for(let i=0;i<=n;i++)q.B(S.met,-l/2+l*i/n,0,(foot+h)/2+.04,.09,h-foot+.08,.09,iron,true);for(const y of[foot+.17,h-.05])q.B(S.met,0,0,y,l,.05,.05,iron,true);
 for(let u=-l/2+.16;u<l/2-.05;u+=.17)q.B(S.met,u,0,(foot+h)/2+.05,.025,h-foot-.2,.025,iron.map(v=>v*.92),false);
}
/** a market umbrella: a square cloth of four slopes on one leg, w wide */
export function marketTent(q,{w=3.4,h=2.35,rise=.75,cloth=C('#c9b48c')}={}){
 if(!q)return;const S=q.S,r=w/2,P=[[-r,-r],[r,-r],[r,r],[-r,r]];q.rod(S.met,[0,0,0],[0,0,h+rise],.04,[.3,.29,.27]);q.B(S.trim,0,0,.06,.6,.12,.6,[.3,.3,.29]);q.post(0,0,.2);
 P.forEach((a,i)=>{const b=P[(i+1)%4],n=[(a[0]+b[0])/w,(a[1]+b[1])/w],c=cloth.map(v=>v*[.86,1,.94,1.05][i]);q.Q(S.trim,[[...a,h],[...b,h],[0,0,h+rise],[0,0,h+rise]],[n[0]*.4,n[1]*.4,.9],c);q.Q(S.trim,[[...b,h-.01],[...a,h-.01],[0,0,h+rise-.02],[0,0,h+rise-.02]],[0,0,-1],c.map(v=>v*.55));q.Q(S.trim,[[...a,h-.22],[...b,h-.22],[...b,h],[...a,h]],n,c)});
}

/** A metro stair under a pitched glass plane on steel triangles. U points to the open, high end. */
export function metroStair(p,U,l,w,{low=1.65,high=4.2,stone=C('#956b51'),glass=C('#7aa59b')}={}){
 const a=l/2,b=w/2,at=(u,v)=>r2([p[0]+U[0]*u-U[1]*v,p[1]+U[1]*u+U[0]*v]);
 const rect=(du,dv)=>[at(-a-du,-b-dv),at(a+du,-b-dv),at(a+du,b+dv),at(-a-du,b+dv)];
 const pit=rect(0,0),apron=rect(.65,.65),rim=fence([at(a,-b-.14),at(-a-.14,-b-.14),at(-a-.14,b+.14),at(a,b+.14)],5,.85);
 return{pit,apron,rim,draw(kit){
  const q=streetObjects(kit,at,U)(0,0);if(!q)return;
  const {S}=q,Y=kit.y(...p),ground=(u,v)=>kit.y(...at(u,v))-Y+.01;
  const slope=(high-low)/l,H=u=>ground(u,0)+low+(u+a)*slope;
  const top=ground(a,0),cross=(ground(a,b)-ground(a,-b))/w,step=(h,v)=>h+v*cross;
  const n=17,run=Math.min(.34,(l-.8)/n),rise=.16,end=a-n*run,foot=top-n*rise;
  const tread=C('#a29682'),rail=C('#525d5b'),cap=stone.map(c=>c*1.22);
  for(let i=0;i<n;i++){
   const u=a-i*run,h=top-i*rise,k=i%2?.83:.91;
   q.Q(S.trim,[[u,-b,step(h,-b)],[u,b,step(h,b)],[u,b,step(h-rise,b)],[u,-b,step(h-rise,-b)]],[1,0,0],tread.map(c=>c*k*.75));
   q.Q(S.trim,[[u,-b,step(h-rise,-b)],[u-run,-b,step(h-rise,-b)],[u-run,b,step(h-rise,b)],[u,b,step(h-rise,b)]],[0,-cross,1],tread.map(c=>c*k));
  }
  q.Q(S.trim,[[end,-b,step(foot,-b)],[-a,-b,step(foot,-b)],[-a,b,step(foot,b)],[end,b,step(foot,b)]],[0,-cross,1],tread.map(c=>c*.6));
  for(const s of[-1,1]){
   const v=s*b,edge=s*(b+.27),head=u=>ground(u,v)+.75;
   // Both faces and the coping follow the terrain, with the inner face extending to the floor.
   for(const [x,k] of [[v,-s],[edge,s]])q.Q(S.trim,[[-a,x,k===s?ground(-a,x)-.16:foot-.25],[a,x,k===s?ground(a,x)-.16:foot-.25],[a,x,head(a)],[-a,x,head(-a)]],[0,k,0],stone);
   q.Q(S.trim,[[-a,v,head(-a)],[a,v,head(a)],[a,edge,head(a)],[-a,edge,head(-a)]],[0,0,1],cap);
   q.Q(S.trim,[[a,v,ground(a,v)-.16],[a,edge,ground(a,edge)-.16],[a,edge,head(a)],[a,v,head(a)]],[1,0,0],stone);
   for(const t of[-1,1])q.rod(S.met,[t*a*.58,edge,head(t*a*.58)],[t*a,edge,H(t*a)],.065,rail);
   q.rod(S.met,[-a,edge,H(-a)],[a,edge,H(a)],.065,rail);
  }
  const back=ground(-a,0);
  q.Q(S.trim,[[-a,-b-.27,foot],[-a,b+.27,foot],[-a,b+.27,back+.75],[-a,-b-.27,back+.75]],[1,0,0],stone.map(c=>c*.67));
  q.Q(S.trim,[[-a-.27,-b-.27,back-.28],[-a-.27,b+.27,back-.28],[-a-.27,b+.27,back+.75],[-a-.27,-b-.27,back+.75]],[-1,0,0],stone);
  q.Q(S.trim,[[-a-.27,-b-.27,back+.75],[-a,-b-.27,back+.75],[-a,b+.27,back+.75],[-a-.27,b+.27,back+.75]],[0,0,1],cap);
  for(const s of[-1,1])q.Q(S.trim,[[-a,s*(b+.27),back-.28],[-a-.27,s*(b+.27),back-.28],[-a-.27,s*(b+.27),back+.75],[-a,s*(b+.27),back+.75]],[0,s,0],stone);
  const m=Math.ceil(l/2.3),edge=b+.27,N=[-slope,0,1],P=(u,v,d=0)=>[u,v,H(u)+d];
  for(let i=0;i<m;i++){
   const x=-a+i*l/m,y=-a+(i+1)*l/m;
   for(const [v,z] of [[-edge,0],[0,edge]]){
    const shade=glass.map(c=>c*(i%2?.84:.91));
    q.Q(S.gl,[P(x,v),P(y,v),P(y,z),P(x,z)],N,shade);
    q.Q(S.gl,[P(x,v,-.035),P(y,v,-.035),P(y,z,-.035),P(x,z,-.035)],N.map(c=>-c),shade.map(c=>c*.75));
   }
   q.rod(S.met,P(x,-edge,.025),P(x,edge,.025),.035,rail);
   q.rod(S.met,P(x,(i%2?1:-1)*edge,-.08),P(y,(i%2?-1:1)*edge,-.08),.035,rail);
  }
  q.rod(S.met,P(a,-edge,.025),P(a,edge,.025),.05,rail);
  q.rod(S.met,P(-a,0,.025),P(a,0,.025),.032,rail);
 }};
}

/** Corrugated steel traffic barrier. Nodes [x,y,z,ux,uz] are tile-local, with y at the foot of the posts. */
export function wBeam(kit,nodes,posts,{side=1,reflectors=false}={}){
 const {S,box}=kit,{quad}=tools(kit),steel=C('#a6aeb0'),dark=C('#858f94');
 const profile=[[0,.38],[-.074,.44],[0,.51],[-.074,.59],[0,.67]];
 const p=([x,y,z,ux,uz],o,h)=>[x-uz*side*o,y+h,z+ux*side*o];
 for(let i=1;i<nodes.length;i++){
  const a=nodes[i-1],b=nodes[i];
  for(let k=1;k<profile.length;k++){
   const f=profile[k-1],g=profile[k],dh=g[1]-f[1],d=g[0]-f[0],l=Math.hypot(dh,d);
   const n=[a[4]*side*dh/l,d/l,-a[3]*side*dh/l];
   const A=p(a,...f),B=p(b,...f),C=p(b,...g),D=p(a,...g);
   quad(S.met,A,B,C,D,n,k%2?steel:dark);
   quad(S.met,A,B,C,D,n.map(v=>-v),dark);
  }
 }
 for(const a of posts){
  const [x,y,z,ux,uz]=a;
  box(S.met,x-uz*.065*side,y+.27,z+ux*.065*side,ux,uz,.085,.58,.13,dark);
  if(reflectors){
   const q=(d,h)=>p([x+ux*d,y,z+uz*d,ux,uz],-.078,h);
   quad(S.met,q(-.04,.55),q(.04,.55),q(.04,.60),q(-.04,.60),[uz*side,0,-ux*side],[.38,.032,.021]);
  }
 }
}

/** Rounded striped end cap on a median or a fork, approached along +u. */
export function crashNose(q,{fork=false,w=1.1}={}){
 if(!q)return;
 const m=q.S.met,yellow=C('#dfa823'),r=w/2;
 if(fork){
  // The fork arrows point down and apart, not towards the post.
  const h=2.34;
  noseSign({...q,Q:(s,P,n,c)=>q.Q(s,P.map(([u,v,y])=>[u,v,y>h-.3&&u<-.07?2*h-y:y]),n,c)},{h});
  for(const g of [-1,1])q.Q(m,[[-.08,g*.08,h-.18],[-.08,g*.24,h-.21],[-.08,g*.24,h-.05],[-.08,g*.08,h-.18]],[-1,0],ivory);
 }else {
  // In streetObjects positive v is the rider's right. Mirror the disc artwork only.
  passSign({...q,Q:(s,P,n,c)=>{
   const face=P.map(([u,v,h])=>[u,-v,h]);
   q.Q(s,face,n,c);
   q.Q(s,face.map(([u,v,h])=>[u+.02,v,h]),[1,0],STEEL);
  }});
  q.Q(m,[[-.095,.06,1.77],[-.095,.2,1.75],[-.095,.18,1.89],[-.095,.06,1.77]],[-1,0],ivory);
 }
 // Extrude a low arch, with a continuous diagonal or paired chevrons across the face.
 const rim=[[-r,-.15],[r,-.15]];
 for(let i=0;i<=8;i++)rim.push([r*Math.cos(i*Math.PI/8),.54+.5*Math.sin(i*Math.PI/8)]);
 for(let i=0;i<rim.length;i++){
  const [v,h]=rim[i],[b,t]=rim[(i+1)%rim.length],l=Math.hypot(b-v,t-h);
  q.Q(m,[[-.56,v,h],[.24,v,h],[.24,b,t],[-.56,b,t]],[0,(t-h)/l,(v-b)/l],yellow);
  for(const u of [-.56,.24])q.Q(m,[[u,0,.42],[u,v,h],[u,b,t],[u,0,.42]],[Math.sign(u),0],yellow);
 }
 for(const g of [-1,1])for(let i=0;i<3;i++){
  const h=(fork?.29:.18)+i*.21,t=h-(fork?1:g)*.18;
  const v=g*r*(fork?.87:.7);
  q.Q(m,[[-.57,0,h],[-.57,v,t],[-.57,v,t+.09],[-.57,0,h+.09]],[-1,0],DARK);
 }
}

/** Galvanized W-beam on a bridge kerb. Points are tile-local [x, y, z] at kerb top;
 *  the two inward normals keep adjacent runs mitred at bends. */
export function beamRail(kit,a,b,inA,inB){
 const {S,box}=kit,{quad}=tools(kit),dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz);
 if(L<.01)return;
 const base=[.43,.46,.48],profile=[[0,.38],[.045,.44],[0,.51],[.045,.58],[0,.65]],N=[inA[0]+inB[0],0,inA[1]+inB[1]],l=Math.hypot(N[0],N[2]);
 N[0]/=l;N[2]/=l;
 const pt=(p,n,d,h)=>[p[0]+n[0]*(d-.15),p[1]+h,p[2]+n[1]*(d-.15)];
 for(let i=1;i<profile.length;i++){
  const lo=profile[i-1],hi=profile[i],p=pt(a,inA,...lo),q=pt(b,inB,...lo),r=pt(b,inB,...hi),s=pt(a,inA,...hi),slope=(lo[0]-hi[0])/(hi[1]-lo[1]),m=1/Math.hypot(1,slope),n=[N[0]*m,slope*m,N[2]*m];
  quad(S.met,p,q,r,s,n,base);
 }
 const [lo,hi]=[profile[0],profile.at(-1)];
 quad(S.met,pt(a,inA,...lo),pt(b,inB,...lo),pt(b,inB,...hi),pt(a,inA,...hi),N.map(v=>-v),base.map(v=>v*.82));
 const n=Math.max(1,Math.ceil(L/4));
 for(let i=0;i<n;i++)if(L>=.6){
  const t=(i+.5)/n,u=pt(a,inA,-.025,.28),v=pt(b,inB,-.025,.28),p=u.map((q,k)=>q+(v[k]-q)*t);
  box(S.met,...p,dx/L,dz/L,.09,.58,.105,base);
 }
}
