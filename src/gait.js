// Human walk as data: one leg over one cycle, 0 = heel strike. Pure maths, shared by the shader (as a table) and the test.
// Lengths are for the unit figure in figure.js; x runs forward, angles in radians: hip + = thigh forward, knee + = flexed, foot + = toes up.
export const LEG={hip:.93,knee:.5,ankle:.08,heel:-.06,ball:.115,off:.61,hx:.088};
const L1=LEG.hip-LEG.knee,L2=LEG.knee-LEG.ankle,D=Math.PI/180,TAU=Math.PI*2,sat=x=>Math.max(0,Math.min(1,x)),ss=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
const herm=(a,b,ma,mb,h,t)=>{const t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*h*ma+(3*t2-2*t3)*b+(t3-t2)*h*mb};
/** cycles per second and stride (per unit of body height) at a walking speed */
export const cadence=v=>.53+.34*v;export const MAXS=1.45,strideAt=v=>Math.min(MAXS,v/cadence(v));
const amp=S=>sat(S/1.3),yaw=S=>.085*amp(S); // pelvis turns about 5 degrees each way
export const pelvisYaw=(f,S)=>yaw(S)*Math.cos(TAU*f); // + : this leg's hip is forward
const hipX=(f,S)=>LEG.hx*Math.sin(pelvisYaw(f,S)); // the hip joint moves with the pelvis
const pitch=(f,S)=>{const k=amp(S);return f<.09?21*D*k*(1-ss(0,.09,f)):f<.34?0:-60*D*k*Math.pow((f-.34)/(LEG.off-.34),1.75)};
export const TOE=25*D,TIP=.185; // the toes bend up to 25 degrees, then the foot tips over their end
/** where the ball of the foot is while the sole rolls: fixed until the toes are fully bent, then it swings over the toe tip */
const ball=p=>{const u=Math.max(0,-p-TOE),r=TIP-LEG.ball;return[TIP-r*Math.cos(u),r*Math.sin(u)]};
/** ankle position relative to the hip joint during stance: the sole rolls over heel, flat foot, ball, toes */
/** where the flat sole would lie, relative to the body: runs back exactly as fast as the body moves on */
export const footprint=(f,S)=>.226*S-S*f;
function ankle(f,S){const p=pitch(f,S),x0=footprint(f,S),c=Math.cos(p),s=Math.sin(p),[px,py]=p>0?[LEG.heel,0]:ball(p),dx=p>0?-LEG.heel:-LEG.ball,dy=LEG.ankle;return[x0+px+dx*c-dy*s-hipX(f,S),py+dx*s+dy*c]}
/** pelvis height: set by the knee of the leg that carries the weight (4 degrees at heel strike, 17 at loading, 7 at mid stance) */
const kneeT=(f,S)=>D*(4+amp(S)*(f<.12?14*ss(0,.12,f):14-10*ss(.12,.31,f)));
const over=(f,S)=>{const[x,y]=ankle(f,S),k=kneeT(f,S),d2=L1*L1+L2*L2+2*L1*L2*Math.cos(k);return y+Math.sqrt(Math.max(.01,d2-x*x))};
const pelvis=(f,S)=>{f=f%.5;const a=.33,e=.004;return f<a?over(f,S):herm(over(a,S),over(0,S),(over(a,S)-over(a-e,S))/e,(over(e,S)-over(0,S))/e,.5-a,(f-a)/(.5-a))};
function stance(f,S){const[x,y]=ankle(f,S),h=pelvis(f,S)-y,d=Math.min(Math.hypot(x,h),(L1+L2)*.99985),k=Math.PI-Math.acos(Math.max(-1,(L1*L1+L2*L2-d*d)/(2*L1*L2)));return{hip:Math.atan2(x,h)+Math.asin(L2*Math.sin(k)/d),knee:k,foot:pitch(f,S)}}
/** everything for one leg at phase f (0..1) and stride S */
export function leg(f,S){f-=Math.floor(f);const o=LEG.off;let r;if(f<=o)r=stance(f,S);else{const e=.004,a=stance(o,S),b=stance(o-e,S),c=stance(0,S),d=stance(e,S),k=amp(S),m=q=>(a[q]-b[q])/e,n=q=>(d[q]-c[q])/e,pk=.735,peak=60*D*Math.pow(k,.75);
  const knee=f<pk?herm(a.knee,peak,m('knee'),0,pk-o,(f-o)/(pk-o)):f<.965?herm(peak,c.knee*.6,0,0,.965-pk,(f-pk)/(.965-pk)):herm(c.knee*.6,c.knee,0,n('knee')*.3,.035,(f-.965)/.035);
  const hp=.88,hm=c.hip+3.5*D*k,hip=f<hp?herm(a.hip,hm,m('hip')*.8,0,hp-o,(f-o)/(hp-o)):herm(hm,c.hip,0,Math.max(-1.2,n('hip')*.5),1-hp,(f-hp)/(1-hp));
  const foot=f<.8?herm(a.foot,3*D*k,m('foot')*.35,0,.8-o,(f-o)/(.8-o)):herm(3*D*k,c.foot,0,0,.2,(f-.8)/.2);r={hip,knee,foot}}
 r.pelvis=pelvis(f,S)-LEG.hip;return r}
/** forward kinematics of a point of the foot (forward, up from the sole at the ankle) relative to the body origin */
export function footPoint(f,S,x,y,read=leg){const q=read(f,S),c=Math.cos,s=Math.sin,sh=q.hip-q.knee,ax=hipX(f,S)+L1*s(q.hip)+L2*s(sh),ay=LEG.hip+q.pelvis-L1*c(q.hip)-L2*c(sh);y-=LEG.ankle;return[ax+x*c(q.foot)-y*s(q.foot),ay+x*s(q.foot)+y*c(q.foot)]}
export const TABLE={w:256,h:64,s:1.5};
/** rows: stride 0..s, columns: phase; rgba = hip, knee, foot pitch, pelvis offset */
export function table(){const{w,h,s}=TABLE,a=new Float32Array(w*h*4);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=leg(i/w,j/(h-1)*s);a.set([q.hip,q.knee,q.foot,q.pelvis],(j*w+i)*4)}return a}
/** turns of the cranks per second at v m/s: he changes gear so that the legs stay between a slow push and a quick spin; uphill they go slower */
export const spinAt=(v,grade=0)=>Math.min(v/1.9,.35+1.15*(1-Math.exp(-v/4.5)))*(1-.3*ss(.03,.1,grade));
/** The cranks: s = {a: angle, 0 = the left foot on top; w: rad/s; still: he does not pedal}, after h seconds at v m/s. They start and stop with weight.
 *  Coasting they come to rest level, one foot ahead, one behind. In a bend they stop too, whatever he asks for (at 25 degrees of lean the inner pedal would soon touch the road), with the
 *  inner foot up; lean: positive = to the left. Standing with the left foot on the ground, the right one brings its pedal back up to where the next push begins */
const READY=4,NEAR=6;
export function turnCranks(s,v,h,push,grade=0,lean=0,legs=1/* below 1: tired, he turns them slower */){
 const bank=Math.abs(lean),was=s.still;if(s.back&&v<0){s.still=false;s.w+=(-spinAt(-v,0)*.8*TAU-s.w)*(1-Math.exp(-9*h));s.a+=s.w*h;return s.a}// fakie: the wheel takes the pedals along, backwards
 s.still=!push||v<=0||bank>(was?.3:.42);let y=7,to;
 if(!s.still){s.w+=(spinAt(v,grade)*legs*TAU-s.w)*(1-Math.exp(-10*h));s.a+=s.w*h;return s.a}
 if(v<.6){if(Math.abs(v)>.05){s.w*=Math.exp(-NEAR*h);s.a+=s.w*h;return s.a}to=READY;y=5}
 else{const inner=lean>0?0:Math.PI,k=.8*ss(.14,.42,bank),p=s.a+s.w/y-inner,d=Math.atan2(Math.sin(p),Math.cos(p));to=inner+(d<0?-1:1)*Math.PI/2*(1-k)}
 // the nearest such place from where they would run out by themselves
 const run=s.a+s.w/y;to+=TAU*Math.round((run-to)/TAU);const x=s.a-to,j=s.w+x*y,e=Math.exp(-y*h);s.a=to+e*(x+j*h);s.w=Math.max(-7,Math.min(12,e*(s.w-j*y*h)));return s.a}
/** the ankle of a rider at angle a of his crank, 0 = on top: toes up a little on the way down, heel up through the bottom and behind */
export const ankleAt=a=>-.13+.15*Math.sin(a+.35);
