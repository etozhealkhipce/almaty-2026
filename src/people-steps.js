// How a passer-by carries his body. A start, a stop or a turn on the spot runs along a recording (src/crowd-moves.js): the recording says how far and how far round he is at every moment,
// src/crowd-pose.js shows the same moment of it. Between them he walks where he faces, picks up and loses speed like somebody with weight, and bends his way instead of turning on a point.
// No three, no map: people.js gives the way and move(p, dx, dz) → 0 when there is no ground to step on, 2 or 3 when only the part along x or z was possible.
import {MOVES} from './crowd-moves.js';import {strideAt} from './gait.js';
const N=14,clamp=(x,a,b)=>x<a?a:x>b?b:x,ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/** a curve of 15 values at u = 0…1, smooth through all of them */
function curve(a,u){const x=clamp(u,0,1)*N,i=Math.min(N-1,x|0),t=x-i,b=a[i],c=a[i+1],p=i?a[i-1]:2*b-c,q=i<N-1?a[i+2]:2*c-b;return b+.5*t*(c-p+t*(2*p-5*b+4*c-q+t*(3*(b-c)+q-p)))}
const first=c=>c.f[1]*N/c.T,last=c=>(c.f[N]-c.f[N-1])*N/c.T;// metres a second at its beginning and at its end
/** which skeleton moves him; people.js sets p.sex when his figure is chosen */
export const sexOf=p=>p.sex||(p.i%4<2?'f':'m');
/** p.mv = {n name, c curves, u 0…1 how far it has run, T seconds, s share of its turn he makes, add turn beside it, k length of the way against the recording} · p.mn counts them */
function play(p,n,turn,k,rate){const c=MOVES[sexOf(p)][n],Y=c.y[N];p.mv={n,c,u:0,T:c.T/rate*Math.max(1,Y?turn/Y:1),s:Y?turn/Y:1,add:Y?0:turn,k,to:p.a+turn,S:p.S||0};p.mn=(p.mn||0)+1;p.w=0}
const which=(d,w)=>(d>0?'L':'R')+(Math.abs(d)<1.4?60:Math.abs(d)<2.45?120:180)+w;
/** he sets off towards `dir` (as p.a), turning into it with his first steps */
export function start(p,dir,sp){const d=wrap(dir-p.a),n=Math.abs(d)<.55?'start':which(d,'w'),v=last(MOVES[sexOf(p)][n]),rate=clamp(sp/v,.8,1.1)*(p.style===2?.92:1);play(p,n,d,clamp(sp/v/rate,.7,1.1),rate)}
/** he wants to stand `ds` metres from here: begins the stop when it fits his step. True once it runs */
export function halt(p,ds,now=false){const M=MOVES[sexOf(p)],v=Math.max(.2,p.v),h=q=>{const c=M[q],a=first(c),rate=clamp(v/a,.78,1.15);return[c,rate,v/a/rate]},[c,rate,k]=h('stopR'),D=c.f[N]*k;if(!now&&ds>D+.55*v)return false;
 const r=(p.ph-M.stopR.in+1)%1,l=(p.ph-M.stopL.in+1)%1;if(!now&&ds>D*.6&&Math.min(r,l)>.035)return false;play(p,Math.min(r,1-r)<Math.min(l,1-l)?'stopR':'stopL',0,clamp(Math.min(k,Math.max(ds,.2)/c.f[N]),.3,1.3),rate);return true}
/** metres he still goes with the stop that runs */
export const togo=p=>p.mv?Math.max(0,p.mv.c.f[N]-curve(p.mv.c.f,p.mv.u))*p.mv.k:0;
/** standing, he turns to face `dir`: a large turn by steps, a small one slowly while the feet follow */
export function face(p,dir,dt){if(p.mv)return;const d=wrap(dir-p.a);if(Math.abs(d)>.7&&p.v<.2)play(p,which(d,''),d,1,p.style===2?.8:1);else if(Math.abs(d)>.08)p.a+=clamp(d*1.6,-.55,.55)*dt}
/** one step of time along the recording */
export function carry(p,dt,move){const m=p.mv,c=m.c,u=m.u,w=m.u=Math.min(1,u+dt/m.T),dy=(curve(c.y,w)-curve(c.y,u))*m.s+m.add*(ease(w*1.15)-ease(u*1.15)),f=Math.max((curve(c.f,w)-curve(c.f,u))*m.k,c.in===undefined?-9:(p.v-3.2*dt)*dt)/* nobody stops dead, however short the way */,s=(curve(c.s,w)-curve(c.s,u))*m.k,a=p.a+dy/2,n=Math.sin(a),o=Math.cos(a);
 p.a+=dy;p.v=Math.max(0,f/dt);p.w=dy/dt;if(!move(p,-n*f+o*s,-o*f-n*s))p.st=(p.st||0)+dt;
 // for the figure drawn far away: phase and length of the step that lead into the walk, or out of it
 const h=p.ht||1;if(c.out!==undefined){p.S=strideAt(last(c)*m.k*c.T/m.T/h)*ease((w-.3)/.7);p.ph=(c.out-(1-w)*m.T*.9+4)%1}else{p.S=c.in!==undefined?m.S*(1-ease(w*1.7)):.24*Math.sin(Math.PI*w);p.ph=(p.ph+dt*(w<.6?.85:0))%1}
 if(w<1)return;p.mv=null;p.w=0;if(c.out!==undefined){p.v=p.vs=last(c)*m.k*c.T/m.T;p.S=strideAt(p.v/h);p.ph=c.out}else{p.v=p.vs=0;p.S=0}}
/** walking: towards `dir` at up to `want` m/s. up, down = how fast he may gain and lose speed */
export function walk(p,dir,want,dt,move,up=.9,down=1.7){const d=wrap(dir-p.a),q=Math.abs(d);want*=1-.55*ease((q-.25)/1.2);p.w=(p.w||0)+(clamp(d*3.4,-1.9,1.9)-(p.w||0))*(1-Math.exp(-dt*7));p.a+=p.w*dt;p.v+=clamp(want-p.v,-down*dt,up*dt);if(p.v<.002)return 1;const x=-Math.sin(p.a)*p.v*dt,z=-Math.cos(p.a)*p.v*dt,r=move(p,x,z);
 // along an edge: he bends into its line and is only as fast as he really gets on
 if(r>1){const e=wrap((r===2?x<0?Math.PI/2:-Math.PI/2:z<0?0:Math.PI)-p.a);p.a+=clamp(e*5,-2,2)*dt;p.v=Math.max(Math.abs(r===2?x:z)/dt,p.v-3*dt)}return r}
