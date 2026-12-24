// Lofted human figure: one mesh with bone ids, posed in the vertex shader (pedestrians) or on the CPU (statues).
import * as THREE from 'three';
export const PART={top:0,bottom:1,skin:2,hair:3,shoe:4,extra:5,dark:6,boot:7};
class Loft{constructor(){this.p=[];this.b=[];this.i=[]}
 // rings: [y,rx,rz,cx,cz,exp]; axis 'y' (default) or 'z' (first number runs along z, rx is x, rz is y)
 add(rings,n,bone,part,{axis='y',cap=true}={}){const o=this.p.length/3,i0=this.i.length;for(const[t,rx,rz,cx=0,cz=0,e=1]of rings)for(let k=0;k<n;k++){const a=k/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),f=v=>Math.sign(v)*Math.abs(v)**e,x=cx+rx*f(c),w=cz+rz*f(s);axis==='y'?this.p.push(x,t,w):this.p.push(x,w,t);this.b.push(bone,part)}
  const m=rings.length;for(let j=0;j<m-1;j++)for(let k=0;k<n;k++){const a=o+j*n+k,b=o+j*n+(k+1)%n,c=a+n,d=b+n;this.i.push(a,c,b,b,c,d)}
  if(cap)for(const j of[0,m-1]){const r=rings[j],q=this.p.length/3;axis==='y'?this.p.push(r[3]||0,r[0],r[4]||0):this.p.push(r[3]||0,r[4]||0,r[0]);this.b.push(bone,part);for(let k=0;k<n;k++){const a=o+j*n+k,b=o+j*n+(k+1)%n;j?this.i.push(a,q,b):this.i.push(b,q,a)}}
  // rings may run up or down: turn the surface outwards by its signed volume
  let vol=0;const p=this.p,ix=this.i,cx=rings[0][3]||0,cz=rings[0][4]||0,c0=axis==='y'?[cx,rings[0][0],cz]:[cx,cz,rings[0][0]];for(let k=i0;k<ix.length;k+=3){const[a,b,c]=[0,1,2].map(q=>[0,1,2].map(d=>p[ix[k+q]*3+d]-c0[d]));vol+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
  if(vol<0)for(let k=i0;k<ix.length;k+=3){const t=ix[k];ix[k]=ix[k+1];ix[k+1]=t}return this}
 /** head with a face: brow, eye sockets, nose, lips, chin; rows are dense at the front */
 head(n,m,bone,part){const o=this.p.length/3,T=[[1.503,.012,.016,-.064],[1.52,.04,.06,-.032],[1.55,.055,.08,-.016],[1.59,.0665,.09,-.007],[1.635,.073,.095,0],[1.68,.073,.095,.004],[1.715,.06,.08,.007],[1.738,.03,.04,.008]],g=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
  const tab=(y,k)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[Math.max(0,i-1)][k],b=T[i][k],c=T[i+1][k],d=T[Math.min(T.length-1,i+2)][k],t=(y-T[i][0])/(T[i+1][0]-T[i][0]);return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))};
  for(let j=0;j<=m;j++){const y=1.503+.235*(j/m);for(let k=0;k<n;k++){const u=k/n*2-1,t=Math.sign(u)*Math.PI*Math.abs(u)**1.45,rx=tab(y,1),rz=tab(y,2),cz=tab(y,3);let x=rx*Math.sin(t),z=cz-rz*Math.cos(t);const f=Math.max(0,Math.cos(t)),ax=Math.abs(x);
    if(f>.2){const nr=y>1.603?Math.max(0,1-(y-1.603)/.055):Math.max(0,1-(1.603-y)/.014);
     z-=f*(.021*nr**.8*g(x,0,.0085+.005*nr)+.004*g(y,1.657,.008)*g(ax,.028,.02)-.0075*g(ax,.031,.013)*g(y,1.637,.010)+.0045*g(x,0,.02)*(g(y,1.572,.005)+g(y,1.561,.005))+.006*g(x,0,.022)*g(y,1.522,.012)+.003*g(ax,.045,.016)*g(y,1.605,.016))}
    this.p.push(x,y,z);this.b.push(bone,part)}}
  for(let j=0;j<m;j++)for(let k=0;k<n;k++){const a=o+j*n+k,b=o+j*n+(k+1)%n;this.i.push(a,a+n,b,b,a+n,b+n)}const c=this.p.length/3;this.p.push(0,1.739,.008);this.b.push(bone,part);for(let k=0;k<n;k++)this.i.push(o+m*n+k,c,o+m*n+(k+1)%n);return this}
 geo(rough){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('aB',new THREE.Float32BufferAttribute(this.b,2));
  g.setIndex(this.i);g.computeVertexNormals();if(rough){roughen(g);g.computeVertexNormals()}return g}}
/* moves the surface in and out: a ragged outline for hair, soft folds in cloth, most of them at the joints */
const hsh=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)},vn3=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),q=t=>t*t*(3-2*t),a=q(x-i),b=q(y-j),c=q(z-k),L=(u,v,t)=>u+(v-u)*t;
 return L(L(L(hsh(i,j,k),hsh(i+1,j,k),a),L(hsh(i,j+1,k),hsh(i+1,j+1,k),a),b),L(L(hsh(i,j,k+1),hsh(i+1,j,k+1),a),L(hsh(i,j+1,k+1),hsh(i+1,j+1,k+1),a),b),c)-.5};
function roughen(g){const p=g.attributes.position,n=g.attributes.normal,b=g.attributes.aB,bump=(y,c,w)=>Math.exp(-(((y-c)/w)**2));
 for(let i=0;i<p.count;i++){const part=b.getY(i),x=p.getX(i),y=p.getY(i),z=p.getZ(i);let d=0;
  if(part===PART.hair)d=.011*vn3(x*55,y*38,z*55)+.005*vn3(x*120,y*60,z*120);
  else if(part===PART.top||part===PART.bottom){const joint=bump(y,J.el,.07)+bump(y,J.knee,.08)+.8*bump(y,1.02,.09)+.7*bump(y,.14,.07)+.5*bump(y,1.31,.05)+.3;d=joint*(.0075*vn3(x*16,y*44,z*16))+.004*vn3(x*26,y*11,z*26)}
  else continue;
  p.setXYZ(i,x+n.getX(i)*d,y+n.getY(i)*d,z+n.getZ(i)*d)}}
/** bones: 0 torso, 1/2 left thigh/shin, 3/4 right, 5/6 left upper/lower arm, 7/8 right, 9 head */
export const J={hip:.93,knee:.5,hx:.088,sh:1.365,sx:.18,el:1.13,neck:1.5};
export function figure({q=12,coat=0,hair='short',cap=0,pack=0,bag=0,soldier=0,wide=1,fem=0,summer=0,skirt=0}={}){const L=new Loft(),h=Math.max(6,q-3),P=PART,w=wide;
 // near figures get rings in between (room for folds), ragged hair and separate fingers; statues keep their smooth cast
 const near=q>8&&!soldier,qt=near?q+8:q,qh=near?h+5:h,mid=rings=>near?rings.flatMap((r,i)=>{const b=rings[i+1];return b?[r,[0,1,2,3,4,5].map(k=>((r[k]??(k===5?1:0))+(b[k]??(k===5?1:0)))/2)]:[r]}):rings;
 const lo=coat?[[.60,.198*w,.17,0,0,.8],[.68,.195*w,.163,0,0,.8],[.77,.19*w,.155,0,0,.8],[.86,.184*w,.143,0,0,.82]]:[[.825,.178*w,.134,0,0,.8],[.87,.18*w,.136,0,0,.8],[.92,.176*w,.13,0,0,.85]];if(summer)lo.splice(0,9,...(skirt?[[.5,.232*w,.2,0,0,.95],[.56,.226*w,.194,0,0,.94],[.66,.215*w,.18,0,0,.92],[.77,.2*w,.162,0,0,.9],[.86,.187*w,.146,0,0,.88],[.93,.174*w,.132,0,0,.88]]:[[.845,.177*w,.133,0,0,.82],[.88,.178*w,.133,0,0,.82],[.93,.172*w,.127,0,0,.86]]));if(soldier)lo.unshift([.44,.225,.2,0,0,.8],[.52,.212,.185,0,0,.8]);
 const fill=r=>near&&r[0]>1.2&&r[0]<1.43?[r[0],r[1]*(1+.13*Math.min(1,(r[0]-1.2)/.14)),...r.slice(2)]:r;
 L.add(mid([...lo,[1.04,(coat==2||skirt?.135:.155)*w,skirt?.102:.11],[1.17,.166*w,.116,0,-.006],[1.28,.18*w,.119,0,-.006],[1.34,.178*w,.112,0,-.003,.95],[1.385,.162*w,.098,0,.003],[1.415,.132*w,.086,0,.008],...(summer?[[1.434,.102,.077,0,.012],[1.446,.08,.07,0,.013],[1.45,.066,.062,0,.013]]:[[1.44,.1,.078,0,.012],[1.458,.08,.075,0,.012],[1.5,.075,.071,0,.007],[1.504,.06,.058,0,.006]])].map(fill)),qt,0,P.top);
 if(summer===2)L.add([[1.428,.088,.076,0,.012],[1.452,.079,.075,0,.008],[1.484,.074,.074,0,.004],[1.478,.066,.066,0,.006]],qt,0,P.top,{cap:false});
 L.add([[1.43,.056,.058,0,.012],[1.58,.053,.056,0,.004]],h,9,P.skin,{cap:false});
 for(const s of[-1,1]){const x=J.hx*s,[t,k]=s<0?[1,2]:[3,4],[u,f]=s<0?[5,6]:[7,8];
  // the whole leg is one surface with rings close together at the knee and ankle; the joints bend by height, see bendLeg
  const up=[[.95,.06,.07,x*.8],[.89,.078,.09,x*.93],[.8,.084,.096,x],[.7,.076,.086,x],[.62,.069,.077,x,-.001],[.57,.065,.072,x,-.004],[.535,.063,.07,x,-.006],[.5,.061,.068,x,-.006],[.465,.059,.066,x,-.002],[.43,.058,.066,x,.004]],boot=coat===2||soldier;
  L.add(mid(boot?[...up,[.36,.052,.058,x,.01]]:[...up,[.37,.057,.066,x,.011],[.27,.053,.062,x,.008],[.17,.05,.058,x,.003],[.12,.051,.06,x,.001],[.07,.055,.066,x,0]]),qh,t,P.bottom);
  if(boot)L.add([[.415,.063,.071,x,.006],[.4,.064,.073,x,.009],[.31,.059,.068,x,.013],[.2,.046,.054,x,.009],[.14,.043,.051,x,.004],[.09,.044,.053,x,.004],[.06,.042,.052,x,.004]],h,k,P.boot);
  L.add([[.078,.02,.022,x,.032],[.066,.036,.034,x,.037],[.02,.042,.044,x,.047],[-.05,.045,.042,x,.045],[-.095,.05,.036,x,.038],[-.115,.051,.032,x,.034],[-.14,.05,.028,x,.03],[-.175,.041,.023,x,.026],[-.197,.02,.013,x,.021]],h,k,boot?P.boot:P.shoe,{axis:'z'});
  // the sleeve is one surface too, sloping from the neck; the elbow bends by height like the knee
  const a=J.sx*w*s;L.add(mid([[1.41,.016,.024,a*.78],[1.402,.034,.042,a*.84],[1.38,near?.042:.048,.054,a*.92],[1.335,near?.05:.053,.058,a],[1.26,.05,.055,a+.01*s],[1.19,.0465,.051,a+.018*s],[1.16,.0455,.05,a+.021*s],[1.13,.045,.05,a+.024*s],[1.1,.0445,.049,a+.026*s],[1.06,.043,.047,a+.028*s],[.96,.039,.043,a+.032*s],[.89,.035,.039,a+.034*s],[.872,.03,.034,a+.034*s]]),qh,u,P.top);
  if(!near)L.add([[.89,.024,.028,a+.034*s],[.85,.022,.04,a+.034*s,-.004],[.8,.02,.042,a+.032*s,-.008],[.745,.015,.03,a+.026*s,-.012],[.725,.008,.016,a+.024*s,-.012]],h,f,P.skin);
  else{L.add([[.89,.023,.027,a+.034*s],[.85,.019,.038,a+.033*s,-.004],[.81,.016,.042,a+.03*s,-.008],[.79,.012,.038,a+.028*s,-.008]],10,f,P.skin);
   // four fingers, a little apart and curled towards the thigh
   for(const[z,len,c]of[[-.036,.066,1],[-.015,.078,1.15],[.006,.074,1.3],[.026,.058,1.5]]){const y0=.8,x0=a+.029*s;L.add([[y0,.0095,.01,x0,z],[y0-len*.45,.0085,.009,x0-.004*s*c,z*1.04-.001],[y0-len*.8,.0075,.008,x0-.012*s*c,z*1.08-.002],[y0-len,.005,.0055,x0-.019*s*c,z*1.1-.002]],6,f,P.skin)}}
  if(q>8)L.add([[.86,.012,.012,a+.022*s,-.034],[.81,.011,.012,a+.016*s,-.05],[.785,.006,.007,a+.016*s,-.054]],6,f,P.skin)}
 if(q>8){L.head(q>13?34:22,q>13?26:16,9,fem?2.25:P.skin);for(const s of[-1,1])L.add([[1.668,.005,.012,.074*s,.014],[1.655,.009,.02,.0775*s,.014],[1.63,.009,.018,.078*s,.011],[1.605,.006,.01,.073*s,.006]],8,9,P.skin)}
 else L.add([[1.505,.02,.026,0,-.062],[1.52,.042,.062,0,-.03],[1.55,.056,.08,0,-.016],[1.59,.068,.09,0,-.008],[1.635,.074,.096,0,0],[1.68,.073,.095,0,.004],[1.715,.06,.08,0,.007],[1.735,.034,.046,0,.008]],q+2,9,fem?2.25:P.skin);
 if(soldier)L.add([[1.645,.128,.152,0,.004],[1.662,.112,.134,0,.004],[1.70,.106,.126,0,.004],[1.755,.085,.1,0,.005],[1.785,.045,.055,0,.005]],q,9,P.hair);
 else if(cap){L.add([[1.645,.081,.103,0,.006],[1.70,.083,.103,0,.006],[1.745,.066,.082,0,.008],[1.768,.03,.04,0,.008]],q,9,P.extra);if(cap===2)L.add([[-.08,.06,.012,0,1.668],[-.14,.052,.008,0,1.66],[-.165,.03,.005,0,1.655]],h,9,P.extra,{axis:'z'})}
 if(!soldier&&hair==='short')L.add(mid([[1.565,.05,.03,0,.066],[1.60,.07,.06,0,.045],[1.64,.08,.075,0,.034],[1.68,.082,.09,0,.022],[1.72,.074,.094,0,.008],[1.75,.052,.07,0,.004],[1.765,.02,.03,0,.004]].slice(0,cap?3:7)),qt,9,P.hair);// under a cap only the nape shows
 if(!soldier&&hair==='long')L.add(mid([[1.36,.085,.035,0,.115],[1.42,.1,.045,0,.1],[1.5,.096,.058,0,.07],[1.58,.09,.066,0,.045],[1.65,.09,.082,0,.032],[1.70,.086,.097,0,.014],[1.745,.064,.082,0,.004],[1.77,.026,.036,0,.004]]),qt,9,P.hair);
 if(!soldier&&hair==='bun'){L.add([[1.58,.06,.05,0,.05],[1.64,.08,.078,0,.03],[1.70,.081,.097,0,.012],[1.745,.06,.08,0,.004],[1.765,.024,.034,0,.004]],q,9,P.hair);L.add([[1.66,.02,.02,0,.12],[1.69,.045,.042,0,.125],[1.73,.042,.04,0,.125],[1.755,.015,.015,0,.12]],h,9,P.hair)}
 if(pack){L.add([[.98,.115,.05,0,.165,.6],[1.02,.135,.072,0,.175,.6],[1.2,.135,.078,0,.175,.6],[1.36,.12,.06,0,.16,.6],[1.41,.08,.03,0,.14,.6]],q,0,P.extra);for(const s of[-1,1])L.add([[1.12,.018,.012,.115*s,-.118],[1.3,.018,.012,.105*s,-.13],[1.42,.018,.03,.1*s,-.075],[1.455,.018,.05,.1*s,.03]],6,0,P.extra)}
 if(bag){L.add([[.80,.045,.11,.245,.03,.6],[.84,.055,.125,.248,.03,.6],[.98,.045,.11,.245,.03,.6],[1.0,.02,.09,.245,.03,.6]],h,0,P.extra);for(const z of[-.06,.07])L.add([[1,.008,.008,.245,z+.02],[1.43,.008,.008,.17,z*.4]],5,0,P.extra)}
 for(let i=0;i<L.b.length/2;i++)if(L.b[i*2]===9&&L.p[i*3+1]>1.44)L.p[i*3+1]-=.028; // shorter neck
 return L.geo(near)}
/** weights of the leg joints by height; the same numbers are in the shader */
export const KNEE=[.43,.57],ANKLE=[.08,.15],ELBOW=[1.07,1.19];
/** bakes a pose; angles in radians, positive swings forward (-z). arm: [forward, sideways, twist, elbow] */
export function pose(g,{lean=0,legL=[0,0],legR=[0,0],armL=[0,0,0,0],armR=[0,0,0,0],head=0,turn=0}){const X=(a,x,y,z=0,rz=0,ry=0)=>new THREE.Matrix4().makeTranslation(x,y,z).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(a,ry,rz,'YZX'))).multiply(new THREE.Matrix4().makeTranslation(-x,-y,-z));
 const up=X(-lean,0,J.hip),m=[up,0,0,0,0,0,0,0,0,0];for(const[s,l,t]of[[-1,legL,1],[1,legR,3]]){m[t]=X(l[0],J.hx*s,J.hip);m[t+1]=m[t]}
 for(const[s,a,t]of[[-1,armL,5],[1,armR,7]]){m[t]=up.clone().multiply(X(a[0],J.sx*s,J.sh,0,a[1]*s,a[2]*s));m[t+1]=m[t]}m[9]=up.clone().multiply(X(-head,0,J.neck,0,0,turn));
 g=g.clone();const p=g.attributes.position,b=g.attributes.aB,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=b.getX(i);
  if(k===0&&v.y<J.hip){// skirts of the coat follow the legs
   const a=v.x<0?legL[0]:legR[0],o=v.x<0?legR[0]:legL[0],q=.5+.5*THREE.MathUtils.smoothstep(Math.abs(v.x),0,.1),c=a*q+o*(1-q),t=J.hip-v.y;v.z-=v.z<0?Math.tan(Math.max(c,-.05))*t:Math.tan(Math.min(c,.05))*t}
  else{if(k>0&&k<5){const w=1-THREE.MathUtils.smoothstep(v.y,...KNEE);v.applyMatrix4(X(-(k<3?legL:legR)[1]*w,J.hx*(k<3?-1:1),J.knee))}if(k>4&&k<9){const w=1-THREE.MathUtils.smoothstep(v.y,...ELBOW);v.applyMatrix4(X((k<7?armL:armR)[3]*w,(J.sx+.024)*(k<7?-1:1),J.el))}v.applyMatrix4(m[k])}p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
