// The park of the 28 guardsmen: the Memorial of Glory (1975). The square of the cathedral is in src/square, the cathedral itself is src/cathedral.js.
// Outlines of walls, lawns and paths: © OpenStreetMap contributors, ODbL. Everything else after photographs. No gags here.
import {mat,ring,grow,rnd} from '../kit.js';import {sculpt,man,horse,move} from '../sculpt.js';import {letters,LEAF,SPR,tub} from '../parts.js';
const{PI,sin,cos,hypot,atan2,max,min,round,floor}=Math;
const RED=mat('granite','#8a4a38','solid',.45),RED2=mat('granite','#74392c','solid',.45),BR=mat('metal','#5a544c','bronze',.62),LET=mat('metal','#a8905e','bronze',.85),BLK=mat('granite','#1f2022','solid',.75),PV=mat('paving','#98938a'),PV2=mat('paving','#8d6a5c'),ST=mat('granite','#8f8b84','solid',.2),FLR=mat('plaster','#b3202a','leaf'),FLW=mat('plaster','#d9d6cc','leaf'),SOIL=mat('worn','#5a4636'),IRON=mat('metal','#26282a','solid',.3),BENCH=mat('wood','#2f8a80'),GOLD=mat('metal','#c9a24a','bronze',.9);
/** a slab of wall from A to B (outward normal (dz,-dx)), foot at y */
const slab=(K,m,A,B,y,h,t)=>K.on(A,B,y,l=>K.box(m,0,0,-t,l,h,0,''));
/** a bed: low flowers in rows between two points */
function bed(K,A,B,w,m,y,h=.32){const l=hypot(B[0]-A[0],B[1]-A[1]),n=max(1,round(l/(K.q?.42:4))),R=K.R,k=K.q?max(1,round(w/.42)):1,ux=(B[0]-A[0])/l,uz=(B[1]-A[1])/l;for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(i+.5)*l/n,b=((j+.5)/k-.5)*w,x=A[0]+ux*a-uz*b+(R()-.5)*.12,z=A[1]+uz*a+ux*b+(R()-.5)*.12,s=K.q?.2+R()*.1:2;K.ball(m,x,y(x,z)+h*.45,z,s,5,K.q?h/s*.7:.12)}}
const bench=(K,x,y,z,ry,m=BENCH)=>K.at(x,y,z,ry,()=>{for(const s of[-.75,.75]){K.box(IRON,s-.03,0,-.25,s+.03,.42,.22,'');K.box(IRON,s-.03,.42,-.3,s+.03,.92,-.24,'')}for(let i=0;i<4;i++)K.box(m,-.95,.42,-.22+i*.12,.95,.46,-.13+i*.12,'');for(let i=0;i<3;i++)K.box(m,-.95,.54+i*.13,-.25,.95,.63+i*.13,-.21,'')});
/** a helmet on a head of a soldier made by man(): scale u, place of the head */
const helmet=(x,y,z,u)=>[['e',x,y+.075*u,z,.135*u,.1*u,.155*u,.02*u],['e',x,y+.045*u,z+.02*u,.165*u,.03*u,.19*u,.02*u]];
/** a soldier as shapes: arms as in man(), turned by a, scale k, at x y z */
function soldier(o,x,y,z,k,a=0,lean=.1){const S=man(1.8,{robe:false,lean,wide:1.18,...o}).slice(o.legs?0:6).concat(helmet(0,1.72,lean+.02,1)),c=cos(a),s=sin(a),R=S.map(p=>{const q=[...p],n=p[0]==='c'?2:1;for(let i=0;i<n;i++){const X=q[1+i*3],Z=q[3+i*3];q[1+i*3]=X*c+Z*s;q[3+i*3]=Z*c-X*s}return q});return move(R,x,y,z,k)}
export function glory(K,site){const q=K.q,g=(x,z)=>K.gnd(x,z),W=P=>K.w([P])[0],R=rnd(9);
 // ---- the square: stone slabs from the wall to the eastern steps, following the ground
 const sq=K.w([[166,-22.6],[168.4,-2.6],[234.3,-8.2],[232.6,-29]]),lay=(m,P,u)=>K.flat(m,ring(P),0,{dy:(x,z)=>g(x,z)+u});lay(PV,sq,.17);
 // ---- the group: plinth, soldiers that break out of the rock, the battlements of the Kremlin wall behind
 K.at(0,0,0,1.677,()=>{const y0=g(0,0)-.4,PH=2.9;K.box(RED,-5.3,y0,-2.2,5.3,PH,2.6,'');K.box(RED2,-5.5,y0,-2.4,5.5,.25,2.8,'');
  letters(K,LET,'ВЕЛИКА РОССИЯ, А ОТСТУПАТЬ НЕКУДА,',0,1.95,.42,{w:.2,gap:.075,t:.05,d:.05,z:2.6,align:.5});letters(K,LET,'ПОЗАДИ МОСКВА!',0,1.25,.42,{w:.2,gap:.075,t:.05,d:.05,z:2.6,align:.5});
  for(let i=-2;i<=2;i++){const w=.98,x=i*2.35,z0=-4.4,z1=-2.7,Y=9.6+(i%2?0:.35);K.box(RED,x-w,y0,z0,x+w,Y,z1,'t');/* two horns with a hollow between them */const n=q?14:4,f=t=>{const d=1-2*Math.abs(t-.5);return Y+.5-.8*(1-Math.sqrt(max(0,1-d*d)))};for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,xa=x-w+a*2*w,xb=x-w+b*2*w,ya=f(a),yb=f(b);K.quad(RED,[xa,ya,z1],[xb,yb,z1],[xb,yb,z0],[xa,ya,z0]);K.quad(RED,[xa,Y-.3,z1],[xb,Y-.3,z1],[xb,yb,z1],[xa,ya,z1]);K.quad(RED,[xb,Y-.3,z0],[xa,Y-.3,z0],[xa,ya,z0],[xb,yb,z0])}for(const s of[-1,1])K.quad(RED,...(s>0?[[x+w,Y-.3,z1],[x+w,Y-.3,z0],[x+w,f(1),z0],[x+w,f(1),z1]]:[[x-w,Y-.3,z0],[x-w,Y-.3,z1],[x-w,f(0),z1],[x-w,f(0),z0]]))}
  // the rock: a narrow foot, two wings that hang free, folds that run out of the middle
  const B=PH,rock=[['c',-.6,B,-.6,.6,B+2.6,-.8,1.5,1.7,.6],['c',1.3,B,-.6,.8,B+2.4,-.9,1.2,1.5,.6],['c',-1.6,B,-.4,-1,B+2,-.7,1.1,1.4,.6]];
  for(const s of[-1,1]){rock.push(['c',s*.8,B+2.5,-.9,s*4.6,B+4.1,-.8,1.5,1.35,.5],['c',s*2.5,B+3.6,-1,s*5.5,B+4.7,-.7,1.2,.95,.4],['c',s*4.8,B+3.4,-.6,s*5.9,B+4.2,-.5,.7,.6,.3],['c',s*1.4,B+4.4,-1.1,s*4.6,B+5.2,-1,.9,.75,.4])}
  for(let i=0;i<16;i++){const s=i%2?1:-1,x=s*(1.2+R()*3.7);rock.push(['b',x,B+2.5+Math.abs(x)*.36+(R()-.5)*1.1,.35+R()*.4,.4+R()*.5,.3+R()*.35,.35+R()*.3,.06,.06])}
  for(let i=0;i<64;i++){const s=i%2?1:-1,t=.15+R()*.85,x0=s*R()*1.5,x1=s*(1+t*5),y1=B+1.9+t*2.6+(R()-.45)*2,k=.13+R()*.2;rock.push(['c',x0,B+.4+R()*2.2,.3+R()*.6,x1,y1,.15+R()*.55,k*1.4,k*.6,.12])}
  sculpt(K,BR,rock,.25);
  const E=(l,r)=>({armL:l,armR:r}),dn=E([[-.3,1.18,.12],[-.12,1.12,.4]],[[.3,1.2,.1],[.12,1.2,.42]]),up=E([[-.34,1.62,.05],[-.3,1.95,.12]],[[.3,1.16,.1],[.16,1.1,.38]]),gun=(x,y,z,a,k)=>[['c',x-sin(a)*.2*k,y,z-.2*k,x+sin(a)*.75*k,y+.12*k,z+.75*k,.045*k,.03*k,.02],['b',x,y-.05*k,z,.05*k,.09*k,.16*k,.02*k,.02]];
  for(const[x,y,z,k,a,o]of[[-4.95,B+1.35,.25,2.35,-.3,dn],[-3.35,B+1.35,.75,2.6,-.12,dn],[-1.95,B+2.7,.15,2.35,-.05,up],[-5.6,B+2.2,-.35,1.9,-.45,dn],[2.55,B+2.1,.35,2.3,.35,dn],[3.95,B+1.5,.6,2.45,.4,dn],[5.35,B+2.05,.1,2.1,.5,dn],[3.3,B+3.1,-.45,2,.2,up]]){sculpt(K,BR,soldier(o,x,y,z,k,a,.16).concat(gun(x+.1,y+1.12*k,z+.33*k,a,k*.8)),.125)}
  // the one in front: a long step, both arms thrown wide, a grenade in the right fist
  const u=3.35,S=[],c=(a,b,ra,rb,k=.07)=>S.push(['c',...a,...b,ra,rb,k]);c([.1,.88,.0],[.3,.66,.42],.175,.14);c([.3,.66,.42],[.34,.12,.34],.135,.09);c([.36,.05,.36],[.38,.05,.56],.06,.055,.03);c([-.1,.88,0],[-.42,.56,.06],.18,.13);c([-.42,.56,.06],[-.62,.16,-.2],.125,.08);c([-.5,.08,-.44],[-.54,.05,-.26],.055,.05,.03);
  c([0,.95,0],[.0,1.33,.12],.22,.29,.1);c([-.25,1.4,.1],[.25,1.42,.1],.14,.14,.1);c([0,1.05,.1],[0,1.0,.1],.24,.24,.05);c([0,1.42,.1],[.02,1.58,.14],.075,.07,.04);S.push(['e',.02,1.69,.17,.088,.12,.105,.02],...helmet(.02,1.75,.15,1.05));c([.02,1.68,.27],[.02,1.65,.285],.014,.02,.015);
  c([.24,1.43,.1],[.54,1.52,.18],.135,.105);c([.54,1.52,.18],[.86,1.68,.26],.105,.062);for(let i=0;i<4;i++)c([.88,1.69,.27],[1.0+(i%2)*.02,1.66+i*.05,.26+i*.02],.026,.018,.02);S.push(['e',.89,1.69,.27,.065,.055,.03,.02]);
  c([-.24,1.42,.1],[-.52,1.5,.06],.135,.115);c([-.52,1.5,.06],[-.56,1.76,.14],.105,.075);S.push(['e',-.56,1.8,.15,.085,.06,.06,.03]);c([-.56,1.82,.15],[-.56,2.02,.16],.035,.03,.01);S.push(['b',-.56,1.99,.16,.08,.1,.08,.015,.01]);
  c([-.14,1.15,.18],[.16,1.13,.2],.05,.05,.04);c([-.2,.98,-.1],[-.62,.55,-.3],.12,.03,.1);c([-.1,.95,-.12],[-.3,.4,-.35],.12,.04,.1);sculpt(K,BR,move(S,-.1,B+.05,.95,u),.1)});
 // ---- the long low walls on both sides, on short feet, with letters on the inside
 const long=(A,B)=>{const a=W(A),b=W(B);K.on(a,b,0,l=>{const n=floor(l/8);const y=x=>g(b[0]+(a[0]-b[0])*x/l,b[1]+(a[1]-b[1])*x/l);for(let i=0;i<n;i++){const x0=l*i/n,x1=l*(i+1)/n,yy=max(y(x0),y(x1))+.5;K.box(i%2?RED:RED2,x0,yy,-.55,x1,yy+1.75,0,'');K.box(RED,x0,yy+1.75,-.6,x1,yy+1.85,.05,'');for(const f of[.18,.82])K.box(BLK,x0+(x1-x0)*f-.35,yy-1.2,-.5,x0+(x1-x0)*f+.35,yy,-.08,'t');/* the inscription in two lines: raised strokes, not to be read */if(q&&i>1&&i<6)for(const v of[.95,.35]){let u=x0+.5;while(u<x1-.6){const n=3+floor(R()*7);for(let j=0;j<n&&u<x1-.4;j++,u+=.27){K.box(LET,u,yy+v,-.01,u+.05,yy+v+.36,.05,'k');K.box(LET,u+.05,yy+v+(j%3)*.155,-.01,u+.18,yy+v+(j%3)*.155+.05,.05,'k')}u+=.3}}}})};
 long([168.4,-1.2],[233.4,-7]);long([231.6,-30.3],[167,-24.2]);
 // ---- the wings across the axis: 1941-1945 with the trumpeter in the north, the riders in the south
 const cast=(A,B,f)=>{const a=W(A),b=W(B),y=g((a[0]+b[0])/2,(a[1]+b[1])/2);K.on(a,b,y,l=>{for(let i=0;i<2;i++)K.box(i?RED2:RED,0,-.6+i*1.15,-.7,l,i?3.3:.55,0,'');f(l)});const n=hypot(b[0]-a[0],b[1]-a[1]),ux=(b[1]-a[1])/n,uz=-(b[0]-a[0])/n,p=(d,t)=>[a[0]+(b[0]-a[0])*t+ux*d,a[1]+(b[1]-a[1])*t+uz*d];bed(K,p(1.6,.02),p(1.6,.98),.9,FLR,g);bed(K,p(2.5,.02),p(2.5,.98),.45,FLW,g,.2)};
 cast([230.8,-45.6],[232.2,-30.6],l=>{letters(K,LET,'1941-1945',.7,1.6,1.15,{w:.58,gap:.17,t:.17,d:.16});
  for(const[x0,x1,h]of[[7.7,10,1.1],[10,12.3,1.5],[12.6,14.8,1.2]])K.box(RED,x0,-.5,0,x1,h,1.5,'');
  const S=[],c=(a,b,ra,rb,k=.12)=>S.push(['c',...a,...b,ra,rb,k]),head=(x,y,z,r,cap,a=0)=>{S.push(['e',x,y,z,r*.74,r,r*.86,.06]);c([x+sin(a)*r*.75,y+r*.15,z+cos(a)*r*.8],[x+sin(a)*r*.95,y-r*.12,z+cos(a)*r*1.0],r*.1,r*.17,.05);c([x-r*.42+sin(a)*r*.4,y+r*.26,z+r*.68*cos(a)],[x+r*.42+sin(a)*r*.4,y+r*.26,z+r*.68*cos(a)],r*.14,r*.14,.05);S.push(['b',x+sin(a)*r*.4,y-r*.62,z+r*.35,r*.36,r*.26,r*.42,.08,.08]);if(cap){S.push(['e',x,y+r*.72,z-.02,r*.86,r*.55,r*.95,.04],['e',x+sin(a)*r*.3,y+r*.45,z+r*.2,r*1.02,r*.12,r*1.05,.03])}};
  S.push(['b',11.3,1.6,.3,2.6,1.3,.5,.3,.3]);c([8.4,1.6,.4],[10.6,2.9,.3],.55,.6);c([12.4,1.5,.4],[14.4,2.5,.2],.6,.45);c([13.4,2.6,.1],[14.6,3.1,.1],.3,.12);c([13.2,2.9,.1],[14.2,3.6,.1],.25,.08);
  head(9.15,1.75,.95,.56,true,-.3);head(10.35,2.15,1,.6,true,.1);head(11.3,1.95,1.15,.58,true,0);head(12.15,4.35,.55,.66,true,-1.1);c([12.2,2.6,.4],[12.2,3.6,.5],.85,.42);c([12.6,3,.7],[12.9,2.1,1.1],.4,.3);c([12.9,2.1,1.1],[11.9,1.9,1.35],.3,.22);
  c([11.75,4.1,.85],[9.6,4.35,.95],.1,.17,.03);c([9.6,4.35,.95],[9.1,4.45,.95],.18,.56,.03);c([11.9,3.2,.6],[10.9,3.55,.95],.4,.3);c([10.9,3.55,.95],[10.5,4.05,.98],.27,.24);for(let i=0;i<6;i++)c([11.4,4.6+i*.12,.3],[8.2+i*.35,5.2+i*.05+(i%2)*.25,.3],.2,.07,.1);sculpt(K,BR,S,.1)});
 cast([234.6,-7],[235.9,8.2],l=>{for(const[x0,x1,h]of[[.9,3.4,1.2],[3.4,6.2,1.5],[6.2,8.2,1.1]])K.box(RED,x0,-.5,0,x1,h,1.5,'');
  for(let i=0;i<3;i++){const k=1.75,t=PI/2-.25-.1*i,cs=cos(t),sn=sin(t),tr=(L,x,y,z)=>move(L.map(p=>{const q=[...p],n=p[0]==='c'?2:1;for(let j=0;j<n;j++){const X=q[1+j*3],Z=q[3+j*3];q[1+j*3]=X*cs+Z*sn;q[3+j*3]=(Z*cs-X*sn)}return q}),x,y,z,k);
   const x=2.6+i*1.75,y=1.1+i*.28,z=.35-i*.05;sculpt(K,BR,tr(horse(1.45,{step:.9,head:.6}),x,y,z).concat(tr(man(1.75,{robe:false,hat:'fur',lean:.12,wide:1.1,armR:i===1?[[.36,1.6,.1],[.42,1.98,.22]]:[[.3,1.15,.12],[.18,1.1,.4]]}),x-.1,y+.55*k,z)),.09)}
  const F=[];for(let i=0;i<9;i++)F.push(['c',.9,2.2+i*.22,.1,3.4+i*.6,2.6+i*.28,.2,.16,.4,.2]);sculpt(K,BR,F,.13)});
 // ---- the flame: three low steps of black stone with a star (the fire itself is drawn by src/life.js), cubes with earth from the hero towns
 {const[x,z]=W(site.flame),y=g(x,z);K.at(x,0,z,1.677,()=>{for(const[r,h]of[[6.3,.3],[5.3,.45],[4.3,.6]])K.box(BLK,-r,y-.5,-r*.82,r,y+h,r*.82,'b');K.box(RED2,-2.4,y+.6,-2.1,2.4,y+.68,2.1,'b');const S=Array.from({length:10},(_,i)=>{const a=i*PI/5,r=i%2?.62:1.6;return[sin(a)*r,cos(a)*r]});K.prism(GOLD,ring(S),y+.68,y+.8)});
  const c=(X,Z)=>{const[p,s]=W([X,Z]),h=g(p,s);K.at(p,h,s,1.677,()=>{K.cb(BLK,0,-.2,0,1.05,1.15,.62);K.box(GOLD,-.09,.62,.31,.09,.8,.33,'k');K.box(GOLD,-.36,.42,.31,.36,.48,.33,'k')})};for(let i=0;i<9;i++)c(236+i*2.6,-28.8-i*.24);
  // the lawns in front of the wings and the steps down to the park road
  }
 // ---- junipers by the plinth, tubs
 if(q)for(const[x,z,r]of[[168.6,-21.3,1.1],[169.2,-3.8,1.2],[167.2,-23,.9],[167.6,-2.4,.9]]){const[a,b]=W([x,z]);K.ball(SPR,a,g(a,b)+r*.75,b,r,9,.95)}for(const[x,z]of[[172,-21.6],[173.2,-4.6]]){const[a,b]=W([x,z]);tub(K,a,g(a,b)+.17,b,.75,'#d9d6cc')}void LEAF}
