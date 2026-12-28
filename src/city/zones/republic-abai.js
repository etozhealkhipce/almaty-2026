// Zone republic: the south side of Abai avenue from Dostyk to Zheltoksan. Houses described elsewhere: number 2 (republic-dostyk-north.js), 8a and 10a (republic-nazarbaev.js), 12 (republic-baiseitova.js).
// Outlines and storeys: OpenStreetMap, edited December 2025 to September 2026. Looks, only looked at: KartaView 6315993 (7 November 2022) and 6312985 (4 November 2022); the agrarian university: silkadv.com (file of November 2026) and Wikimedia Commons (summer 2015);
// the library: Wikimedia Commons (15 June 2017) and 4traveler.me (August 2025); its ramp after kazakhstan-tour.com (3 December 2026, words only: width and length are set by eye on the middle path of the map). Middle of the avenue and its north kerb belong to zone opera: nothing of them here.
// Not shown: the group of figures and the coat of arms over the university, ornaments, lettering. Heights of `slabs` are absolute, like the terrain; the picture lies 14 cm above. Format: README.md here, tools: republic-parts.js.
import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,tools} from './republic-parts.js';import {P} from './kit.js';
const BLIND=(lv,h,wall,o={})=>({lv,h,kind:4,k:15,sd:.2,wall,shape:0,bare:true,...o}),OCHRE='#cbb487',GREYD='#565b61',GREYL='#aeb3b6',LOAM='#d6c7a6';
export const houses=[
 [-820,1893.5,{lv:3,h:14,kind:4,k:12,sd:.4,wall:'#b9ae97',shape:0,bare:true}],
 [-540,1850,BLIND(3,10.5,LOAM,{shape:1,roof:'#7f868a',bare:false})],
 [-108,1865,P(3,OCHRE,.5,{kind:8,h:16,shape:0})],[-126,1867,P(3,OCHRE,.5,{kind:8,h:12})],[-88,1864,P(3,OCHRE,.5,{kind:8,h:12})],[-150,1872,P(2,OCHRE,.5,{kind:8,h:10})],[-50,1860,P(3,OCHRE,.5,{kind:8,h:10})],
 [60,1820,BLIND(5,15,GREYD)],[127,1791,BLIND(3,12,GREYL)],[55,1789,{gone:true}],[43,1804,BLIND(3,10.5,GREYD)],[45,1822,BLIND(3,10.5,GREYL)],[46,1840,BLIND(3,10.5,GREYL)]];

/** KIMEP's glazed base with the outline of the map: in the map it lies over the bays, and a point can only hit one of them */
export const build=[{ring:[42.7,1845.5,37.1,1790.1,37.8,1789.8,38.2,1789,38.1,1788.9,61.9,1786.5,62.3,1789.7,46,1791.3,51.2,1844.7],...BLIND(1,3,GREYD)}];

// ---------------------------------------------------------------- frames on a facade: u metres to the east, o metres out to the avenue
const frame=(x,z,ex,ez)=>{const l=Math.hypot(ex,ez),E=[ex/l,ez/l],N=[E[1],-E[0]],at=(u,o)=>[x+E[0]*u+N[0]*o,z+E[1]*u+N[1]*o];return{E,N,at,ring:(u0,u1,o0,o1)=>[at(u0,o0),at(u1,o0),at(u1,o1),at(u0,o1)].map(r2),slab:(u0,u1,o0,o1,y,far=y)=>[...r2(at((u0+u1)/2,0)),+E[0].toFixed(5),+E[1].toFixed(5),(u1-u0)/2,-o1,-o0,far,y]}};
const AG=frame(-108.55,1846.15,30.9,-2.7),CO=frame(-547,1842.6,88.1,-7.2),R=.15,T=.34;
/** university: the portico stands 1.3 m over the ground at the wall, four risers down to a landing, ten more to the forecourt [from, to in metres out, height, half width] */
const PY=69.7,HP=14.6,HS=9.2,UP=[1,2,3].map(k=>[4.2+(k-1)*T,4.2+k*T,PY-k*R]),LAND=[5.22,8.2,PY-4*R],LOW=Array.from({length:9},(_,i)=>[8.2+i*T,8.2+(i+1)*T,PY-(5+i)*R]),FLIGHT=[...UP,LAND,...LOW];
/** college: a platform under the canopy, five steps down at its eastern end */
const CY=59.85,HC=9,OC=3.1,DOWN=[1,2,3,4,5].map(k=>[HC+(k-1)*T,HC+k*T,CY-k*R]);
/** library: the ramp to the main entrance, on the middle path of the forecourt */
const LB=frame(-816.1,1892,105.5,-8.7),LY=55.4,LF=52.8,LW=2.6,LL=7,L0=3,L1=22.5;
export const slabs=[LB.slab(-LL,LL,0,L0+.01,LY),LB.slab(-LW,LW,L0,L1,LY,LF),AG.slab(-HP,HP,0,4.21,PY),...FLIGHT.map(([a,b,y])=>AG.slab(-HS,HS,a-.01,b,y)),CO.slab(-HC,HC,0,OC,CY),...DOWN.map(([a,b,y])=>CO.slab(a-.01,b,.6,OC,y))];
export const inlay=[[2,AG.ring(-HP-.2,HP+.2,-.1,4.4)],[2,AG.ring(-HS-.6,HS+.6,4.4,11.4)],[2,CO.ring(-HC-.2,HC+2.2,-.1,OC+.2)],[2,LB.ring(-LL-.2,LL+.2,-.1,L0+.2)],[2,LB.ring(-LW-.2,LW+.2,L0+.2,L1+.3)]];
const line=(F,p,q,h)=>({kind:5,h,P:[F.at(...p),F.at(...q)].map(r2)});
export const fences=[...[-1,1].flatMap(g=>[line(AG,[g*HS,4.1],[g*HP,4.1],2.4),line(AG,[g*HP,0],[g*HP,4.1],2.4),line(AG,[g*(HS+.25),4.3],[g*(HS+.25),11.2],1.5)]),line(CO,[-HC,OC],[HC,OC],2),line(CO,[-HC,0],[-HC,OC],2),...[-1,1].flatMap(g=>[line(LB,[g*LW,L0],[g*LW,15],3),line(LB,[g*LW,L0],[g*LL,L0],3),line(LB,[g*LL,0],[g*LL,L0],3)])];

// ---------------------------------------------------------------- the clipped hedge between ditch and pavement before Valikhanov street; the rows of old trees and spruces are the map's own
export const trees=Array.from({length:17},(_,i)=>{const x=-45+i*1.32;return[...r2([x,1786.52-(x+45)*.08]),+(1.7+.2*Math.sin(i*2.1)).toFixed(2),4]});
export const clear=[AG.ring(-HP-2,HP+2,-.5,12.5),CO.ring(-HC-1,HC+3,-.5,OC+1),LB.ring(-LL-1,LL+1,0,L0+1),LB.ring(-LW-1.2,LW+1.2,L0,L1+1)],ground=[],lamps=[],cars=[],boards=[],masts=[],lawn=[];

// ---------------------------------------------------------------- the picture
const YEL=C(OCHRE),YELD=YEL.map(v=>v*.86),BROWN=C('#7a4a3c'),STONE=[.17,.155,.14],GRAN=[.235,.215,.19],GREEN=C('#2f6146'),DOOR=C('#4a2f22'),TURQ=[.035,.085,.08],LIGHT=C('#c9c4b4'),MINT=[.27,.36,.32],BLUE=C('#33466f'),PLINTH=C('#6f7274'),SEAM=[.055,.06,.066];
export function draw(kit){const{S,X,Z,here,box:Bx,rod}=kit,{post,quad,house,ring,wall,faces}=tools(kit),W=.145,up=[0,1,0];
 /** boxes, panes, granite in a frame, heights absolute */
 const work=F=>{const p=(u,h,o)=>{const q=F.at(u,o);return[q[0]-X,h+W,q[1]-Z]},n=[F.N[0],0,F.N[1]],e=[F.E[0],0,F.E[1]],w=e.map(v=>-v);return{p,n,B:(m,u,h,o,l,hh,d,c)=>Bx(m,...p(u,h,o),F.E[0],F.E[1],l,hh,d,c,true),
  V:(m,u0,u1,h0,h1,o,c)=>quad(m,p(u0,h0,o),p(u1,h0,o),p(u1,h1,o),p(u0,h1,o),n,c),
  top:(u0,u1,o0,o1,y,c,d=30)=>{const k=Math.max(1,Math.round((u1-u0)/3));for(let i=0;i<k;i++){const a=u0+(u1-u0)*i/k,b=u0+(u1-u0)*(i+1)/k,q=[...c.map(v=>v*255),d];S.slab.face([p(a,y,o0),p(b,y,o0),p(b,y,o1),p(a,y,o1)],up,[q,q,q,q],[[a+40,o0],[b+40,o0],[b+40,o1],[a+40,o1]])}},
  rise:(u0,u1,o,y0,y1,c)=>{const q=[...c.map(v=>v*255),60];S.slab.face([p(u0,y0,o),p(u1,y0,o),p(u1,y1,o),p(u0,y1,o)],n,[q,q,q,q],[[u0+40,.1],[u1+40,.1],[u1+40,.1+y1-y0],[u0+40,.1+y1-y0]])},
  end:(g,u,o0,o1,y0,y1,c)=>{const q=[...c.map(v=>v*255),60];S.slab.face([p(u,y0,o0),p(u,y0,o1),p(u,y1,o1),p(u,y1,o0)],g>0?e:w,[q,q,q,q],[[o0+40,.1],[o1+40,.1],[o1+40,.1+y1-y0],[o0+40,.1+y1-y0]])}}};

 // ---- the agrarian university: two flights of stone steps, a portico of five arches on pairs of white columns, behind it doors in green frames and tall windows
 if(here(-108.55,1846.15)){const G=work(AG),{B,V,p,n}=G,PITCH=5.3,r=2.15,SP=7.7,AX=[-2,-1,0,1,2].map(k=>k*PITCH),O1=3.5,O0=2.6;
  G.top(-HP,HP,0,4.2,PY,GRAN);G.rise(-HP,HP,4.2,PY-R,PY,GRAN.map(v=>v*.8));for(const g of[-1,1]){V(S.trim,...(g<0?[-HP,-HS]:[HS,HP]),PY-3,PY-.02,4.22,STONE);G.end(g,g*HP,0,4.2,PY-3,PY,STONE)}
  for(const[a,b,y]of FLIGHT){G.top(-HS,HS,a,b,y,GRAN,b-a>1?40:90);G.rise(-HS,HS,b,y-R-.02,y,GRAN.map(v=>v*.78))}
  // cheeks of granite beside the steps, falling with them; a balustrade on the edge of the portico
  for(const g of[-1,1]){const u=g*(HS+.3);for(const[a,b,ya,yb]of[[4.2,5.4,PY+.25,PY-.35],[5.4,8.2,PY-.35,PY-.35],[8.2,11.4,PY-.35,PY-1.75]]){const q=(du,o,h)=>p(u+du,h,o);quad(S.trim,q(-.3,a,ya),q(.3,a,ya),q(.3,b,yb),q(-.3,b,yb),up,BROWN);for(const e of[-1,1])quad(S.trim,q(e*.3,a,ya),q(e*.3,b,yb),q(e*.3,b,PY-3),q(e*.3,a,PY-3),[AG.E[0]*e,0,AG.E[1]*e],BROWN.map(v=>v*.85));quad(S.trim,q(-.3,b,yb),q(.3,b,yb),q(.3,b,PY-3),q(-.3,b,PY-3),n,BROWN.map(v=>v*.8))}
   const m=g*(HS+HP)/2,l=HP-HS;B(S.trim,m,PY+.1,4,l,.2,.3,LIGHT);B(S.trim,m,PY+.95,4,l,.16,.34,LIGHT);for(let k=0;k<13;k++)rod(S.trim,p(m-l/2+(k+.5)*l/13,PY+.2,4),p(m-l/2+(k+.5)*l/13,PY+.9,4),.08,LIGHT)}
  // the wall behind the arches
  {const f=[.86,.95,1,.98,.9];for(let i=0;i<5;i++)for(let k=0;k<11;k++)V(S.trim,-HP+HP*2*k/11,-HP+HP*2*(k+1)/11,PY+10.6*i/5,PY+10.6*(i+1)/5,.14,YELD.map(v=>v*f[i]*(.975+.05*kit.hash(k,i,95))))}/* worn: darker at the foot and under the ceiling */V(S.trim,-HP,HP,PY,PY+.9,.17,BROWN);
  for(const u of AX){if(Math.abs(u)<PITCH*1.5){B(S.trim,u,PY+2.1,.2,2.9,4.2,.12,LIGHT);B(S.trim,u,PY+2.05,.24,2.6,4.1,.1,GREEN);B(S.trim,u,PY+1.55,.28,1.75,3.1,.1,LIGHT);B(S.trim,u,PY+1.2,.33,1.45,2.4,.06,DOOR);V(S.gl,u-.72,u+.72,PY+2.42,PY+2.98,.37,TURQ)}
   B(S.trim,u,PY+4.95,.24,3.1,.18,.3,LIGHT);for(const[a,b]of[[-1.25,-.72],[-.5,.5],[.72,1.25]])V(S.gl,u+a,u+b,PY+5.1,PY+7.5,.2,NIGHT);for(const e of[-1.38,-.61,.61,1.38])B(S.trim,u+e,PY+6.3,.24,.2,2.5,.18,LIGHT);B(S.trim,u,PY+7.62,.24,3.1,.2,.24,LIGHT);
   for(let k=0;k<6;k++){const a=k*Math.PI/6,b=a+Math.PI/6,q=(t,s,o)=>p(u+Math.cos(t)*s,PY+7.72+Math.sin(t)*s,o);quad(S.met,q(a,0,.2),q(a,1.2,.2),q(b,1.2,.2),q(b,0,.2),n,[.03,.03,.03]);quad(S.trim,q(a,1.2,.24),q(a,1.5,.24),q(b,1.5,.24),q(b,1.2,.24),n,LIGHT)}}
  // columns, capitals, arches with a white rim, the mass above them
  for(let k=0;k<6;k++){const u=(k-2.5)*PITCH;B(S.trim,u,PY+.45,(O0+O1)/2,2,.9,1.05,BROWN);for(const e of[-.5,.5]){const q=h=>p(u+e,PY+h,(O0+O1)/2);rod(S.trim,q(.9),q(7.05),.36,LIGHT);post(q(0)[0],q(0)[2],.5)}B(S.trim,u,PY+1.05,(O0+O1)/2,1.8,.3,.85,LIGHT);B(S.trim,u,PY+7.2,(O0+O1)/2,1.7,.5,.85,GREEN);B(S.trim,u,PY+7.57,(O0+O1)/2,1.95,.26,1.05,LIGHT)}
  for(const g of[-1,1]){B(S.trim,g*(HP-.18),PY+5.3,O1/2,.36,10.6,O1,YEL)}
  for(const u of AX)for(let k=0;k<10;k++){const a=k*Math.PI/10,b=a+Math.PI/10,x=t=>u+Math.cos(t)*r,h=t=>PY+SP+Math.sin(t)*r*1.12;quad(S.trim,p(x(a),h(a),O1),p(x(a),PY+10.7,O1),p(x(b),PY+10.7,O1),p(x(b),h(b),O1),n,YEL);const m=(a+b)/2;quad(S.trim,p(x(a),h(a),O1),p(x(a),h(a),O0),p(x(b),h(b),O0),p(x(b),h(b),O1),[-Math.cos(m)*AG.E[0],-Math.sin(m),-Math.cos(m)*AG.E[1]],LIGHT);
   const R1=1.17,v=t=>[u+Math.cos(t)*r*R1,PY+SP+Math.sin(t)*r*1.12*R1];quad(S.trim,p(x(a),h(a),O1+.05),p(...v(a),O1+.05),p(...v(b),O1+.05),p(x(b),h(b),O1+.05),n,LIGHT)}
  for(let k=0;k<6;k++){const u=(k-2.5)*PITCH,a=k?u-PITCH/2+r:-HP,b=k<5?u+PITCH/2-r:HP;V(S.trim,a,b,PY+SP,PY+10.7,O1,YEL)}
  B(S.trim,0,PY+11.85,O1/2,HP*2,2.5,O1,YEL);B(S.trim,0,PY+13.35,O1/2+.2,HP*2+.7,.55,O1+.6,LIGHT);for(let k=0;k<48;k++)B(S.trim,-HP+(k+.5)*HP*2/48,PY+12.9,O1+.12,.3,.36,.24,LIGHT);
  B(S.trim,0,PY+14.35,O1-.5,HP*2-7,1.5,.5,YEL);B(S.trim,0,PY+15.35,O1-.5,9.5,.8,.55,YEL);for(const g of[-1,1]){B(S.trim,g*(HP-1.8),PY+14.75,O1-.5,3.3,.16,.36,LIGHT);for(let k=0;k<8;k++)rod(S.trim,p(g*(HP-1.8)-1.45+k*.41,PY+13.6,O1-.5),p(g*(HP-1.8)-1.45+k*.41,PY+14.7,O1-.5),.08,LIGHT)}}
 // the wings: a pale cornice, no more is seen between the trees
 for(const[x,z,h]of[[-150,1872,10],[-126,1867,12],[-88,1864,12],[-50,1860,10]]){const H=house(x,z);if(H)ring(H,S.trim,h-.55,h-.1,.4,LIGHT)}

 // ---- the college: cream storeys with pale panels between the windows on a grey plinth with cellar windows; a long canopy on white columns, a dark box at the eastern shop
 for(const w of faces(-540,1850,8,()=>true)){const m=Math.max(1,Math.round((w.L-1)/3.35)),d=(w.L-1)/m,front=w.n[2]<-.8;w.B(S.trim,w.L/2,-.65,.07,w.L,1.5,.14,PLINTH);w.B(S.trim,w.L/2,10.2,.3,w.L+.5,.35,.7,LIGHT);
  for(let i=0;i<m;i++){const u=.5+d*(i+.5);for(let f=0;f<3;f++){const h=.85+f*3.3,own=front&&f===0&&(Math.abs(u-52.9)<HC+.4||Math.abs(u-15.7)<4.6);if(own)continue;w.B(S.trim,u,h+.95,.05,2.02,2.06,.1,LIGHT);w.G(u-.92,u+.92,h,h+1.9,NIGHT,.13);w.B(S.trim,u,h+.95,.15,.07,1.9,.05,LIGHT);w.B(S.trim,u,h+1.3,.15,1.84,.06,.05,LIGHT)}
   if(front){w.B(S.trim,u+d/2,6,.05,d-2.05,6.3,.08,LIGHT);if(!(Math.abs(u-52.9)<HC+.4))w.G(u-.7,u+.7,-1,-.35,NIGHT,.16)}}}
 if(here(-547,1842.6)){const G=work(CO),{B,V,p}=G,FL=60.24;G.top(-HC,HC,0,OC,CY,GRAN);G.rise(-HC,HC,OC,CY-1.6,CY,GRAN);G.end(-1,-HC,0,OC,CY-1.6,CY,GRAN);for(const[a,b,y]of DOWN){G.top(a,b,.6,OC,y,GRAN,80);G.end(1,b,.6,OC,y-R-.02,y,GRAN.map(v=>v*.8));G.rise(a,b,OC,y-1,y,GRAN)}G.end(1,HC,0,OC,CY-R-.02,CY,GRAN);
  V(S.trim,-HC,HC,CY,FL+3.7,.1,PLINTH);for(let k=0;k<6;k++){const a=-HC+.5+k*3.1;for(const e of[0,1.4])V(S.gl,a+e,a+e+1.3,CY+.15,FL+2.8,.16,NIGHT);for(const e of[-.05,1.35,2.75])B(S.trim,a+e,(CY+FL+2.9)/2,.2,.1,FL+2.8-CY,.1,LIGHT)}
  B(S.trim,0,FL+3.55,1.9,HC*2+.8,.42,3.9,LIGHT);B(S.trim,0,FL+3.8,1.9,HC*2+1,.1,4.1,PLINTH);B(S.trim,-1.5,FL+2.95,2.95,11,.8,.12,BLUE);
  for(const u of[-8.4,-2.8,2.8,8.4]){const q=p(u,0,2.7);rod(S.trim,p(u,CY,2.7),p(u,FL+3.4,2.7),.2,LIGHT);post(q[0],q[2],.3)}
  for(const h of[.5,1]){rod(S.met,p(-HC,CY+h,OC-.08),p(HC,CY+h,OC-.08),.03,WHITE);rod(S.met,p(-HC,CY+h,.1),p(-HC,CY+h,OC-.08),.03,WHITE)}for(let k=0;k<=10;k++){const u=-HC+k*HC/5;rod(S.met,p(u,CY,OC-.08),p(u,CY+1,OC-.08),.03,WHITE)}
  for(const o of[.65,OC-.08])rod(S.met,p(HC,CY+1,o),p(HC+5*T,CY-5*R+1,o),.03,STEEL);
  // the dark box of the shop: a shed of black boards with a strip that glowed yellow, without words
  const u=37.2;B(S.trim,u,FL+1.1,1.4,8,4.6,2.8,DARK);B(S.met,u,FL+2.7,2.85,5.6,.5,.08,C('#c79a2a'));B(S.met,u-1.8,FL+.35,2.84,1.5,2.5,.06,NIGHT);for(const e of[-3,-1,1,3]){const q=p(u+e,0,1.6);post(q[0],q[2],1.1)}}

 // ---- the library: a dark ground floor behind columns, two storeys of glass with greenish bands, a broad band of stone under the flat roof
 {const w=wall(-820,1893.5,-769.8,1888.2,-875.3,1896.9);if(w){const n=36,d=w.L/n;w.G(.2,w.L-.2,.1,3.3,NIGHT,.08);w.B(S.trim,w.L/2,3.55,.5,w.L+.6,.55,1.1,LIGHT);for(let i=0;i<=18;i++)w.B(S.trim,Math.min(w.L-.3,Math.max(.3,i*w.L/18)),1.6,.4,.5,3.4,.5,LIGHT.map(v=>v*.85));
   for(const h of[3.85,7.65]){w.B(S.met,w.L/2,h+.35,.12,w.L,.7,.2,MINT);w.G(0,w.L,h+.7,h+2.55,[.05,.065,.065],.16);w.G(0,w.L,h+2.55,h+3.75,[.13,.18,.17],.16);w.B(S.met,w.L/2,h+2.55,.22,w.L,.08,.08,STEEL)}
   for(let i=0;i<=n;i++)w.B(S.met,i*d,7.6,.24,.09,7.6,.12,STEEL);w.B(S.trim,w.L/2,12.75,.3,w.L+.6,2.6,.6,C('#b9ae97'));w.B(S.trim,w.L/2,14.1,.3,w.L+.8,.14,.8,LIGHT)}}

 if(here(-816.1,1892)){const G=work(LB),{p}=G,hy=o=>o<L0?LY:LY+(LF-LY)*(o-L0)/(L1-L0);G.top(-LL,LL,0,L0,LY,GRAN);for(const g of[-1,1]){G.end(g,g*LL,0,L0,LY-2.6,LY,GRAN);G.rise(...(g<0?[-LL,-LW]:[LW,LL]),L0,LY-2.6,LY,GRAN)}
  for(let k=0;k<13;k++){const a=L0+k*1.5,b=a+1.5,q=[...GRAN.map(v=>v*255),40];S.slab.face([p(-LW,hy(a),a),p(LW,hy(a),a),p(LW,hy(b),b),p(-LW,hy(b),b)],up,[q,q,q,q],[[40-LW,a],[40+LW,a],[40+LW,b],[40-LW,b]]);for(const g of[-1,1]){const u=g*LW;quad(S.trim,p(u,hy(a),a),p(u,hy(b),b),p(u,hy(b)-1.6-1*(b<14),b),p(u,hy(a)-1.6-1*(b<14),a),[LB.E[0]*g,0,LB.E[1]*g],STONE)}}
  for(const g of[-1,1]){const P=[[g*LL,.1],[g*LL,L0-.08],[g*(LW-.08),L0-.08],[g*(LW-.08),15]];for(const h of[.55,1])for(let i=0;i<3;i++)rod(S.met,p(P[i][0],hy(P[i][1])+h,P[i][1]),p(P[i+1][0],hy(P[i+1][1])+h,P[i+1][1]),.03,STEEL);for(let o=L0;o<=15;o+=2)rod(S.met,p(g*(LW-.08),hy(o),o),p(g*(LW-.08),hy(o)+1,o),.03,STEEL)}}

 // ---- KIMEP, number 4: a dark mass at the corner of Valikhanov street over a glazed ground floor, pale panels with small square windows along the avenue, bays with strips of windows
 for(const w of faces(127,1791,8,()=>true)){const m=Math.max(1,Math.round(w.L/3.3)),d=w.L/m;w.B(S.trim,w.L/2,1.6,.06,w.L,3.4,.12,C(GREYD));for(let i=0;i<m;i++){const u=d*(i+.5);w.G(u-1.1,u+1.1,.7,2.7,NIGHT,.16);for(let f=1;f<4;f++){w.G(u-.65,u+.65,.9+f*2.85,2.2+f*2.85,NIGHT,.08)}}for(let f=1;f<5;f++)w.B(S.trim,w.L/2,.35+f*2.85,.02,w.L,.05,.06,SEAM)}
 for(const w of faces(60,1820,8,()=>true)){for(let h=3;h<15;h+=3)w.B(S.trim,w.L/2,h,.02,w.L,.05,.06,SEAM);for(let u=3.1;u<w.L-1;u+=3.1)w.B(S.trim,u,7.5,.02,.05,15,.06,SEAM);if(w.n[0]>.8||w.n[2]>.8)for(let f=0;f<5;f++)for(let u=1.9;u<w.L-1.5;u+=3.1)w.G(u-.75,u+.75,.9+f*3,2.4+f*3,NIGHT,.1)}
 for(const w of faces(55,1789,8,(x,z,N)=>N[0]<-.8||N[1]<-.8)){w.G(.5,w.L-.5,-2.1,.9,[.16,.14,.09],.1);w.B(S.trim,w.L/2,1.95,.1,w.L,2.1,.2,C(GREYD));for(let u=.5;u<w.L;u+=4.2)w.B(S.trim,u,-.6,.14,.5,3.4,.28,C(GREYD))}
 for(const[x,z]of[[45,1822],[46,1840]])for(const w of faces(x,z,6,(x,z,N)=>N[0]<.5))for(const h of[4.1,7.2])w.G(.7,w.L-.7,h,h+1.7,NIGHT,.1);
}
