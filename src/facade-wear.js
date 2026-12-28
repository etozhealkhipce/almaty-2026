// Wear and relief of the walls near the eye: one height in metres over the plane of the wall, for src/facade.js. From it come the slope (normal) and the shadow
// that the sun throws into what lies deeper, both inside the one shader: no pass, no texture. Beyond some 25 m it is gone, long before it could shimmer.
//  fallen plaster in two steps, brick below · chipped corners, alike on both walls of a corner · joints of panels as grooves, some filled with mastic ·
//  mortar of brick · patches of new plaster · dents and scratches at the height of hands and bumpers · a cable pipe · uneven render
/** how worn a style is, 0…1: the blocks of flats of the fifties to seventies and private houses most, new ones hardly (styles: src/city/series.js) */
const WORN=[.75,.85,.6,.08,.3,0,.4,.25,.75,.3,.45,.05,.22,.7];
export const WEAR=`
const float WO[${WORN.length}]=float[${WORN.length}](${WORN.map(v=>v.toFixed(2)).join()});
float wSd=0.,wW=0.,wT=9.,wHp=0.,wL=0.,wB=3.,wF=3.,wPipe=-9.,wIn=0.,wBr=0.,wPa=0.,wSc=0.,wMo=.0026,wH0=0.,rSun=1.;int wM=0;vec2 wC=vec2(0.),rTilt=vec2(0.);vec3 rSide=vec3(0.);
/* how deep inside fallen plaster, in metres along the wall; below 0 = the coat is still there */
float wFall(vec2 p){bool l=p.x<wL*.5;float e=l?p.x:wL-p.x,s=l?wC.x:wC.y,o=-1.;
 if(wT<2.){/* the slow field first: where it is low the rest cannot reach the threshold */float v=vn(p*vec2(.62,.85)+wSd*83.)*.76+.17*smoothstep(2.3,.1,p.y-wHp)+.1*smoothstep(1.,0.,e)*s;if(v+.21>wT)o=(v+vn(p*vec2(2.7,3.3)+wSd*31.)*.17+vn(p*11.+wSd*7.)*.05+vn(p*37.)*.02-wT)*.9;}
 /* the corner: only height and corner decide, so the chip goes round it */
 if(e>.18)return o;float c=wW*.15*smoothstep(.52,.85,vn(vec2(p.y*1.7,s*571.)))*smoothstep(3.4,1.6,p.y)+.012*wW*vn(vec2(p.y*17.,s*91.));return max(o,(c-e)*step(.001,c));}
float wBrick(vec2 p){vec2 q=p/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);vec2 a=abs(fract(q)-.5)*vec2(.26,.077),d=vec2(.13,.0385)-a;return smoothstep(.003,.012,min(d.x,d.y));}
float wHigh(vec2 p){float f=wFall(p),h=.010*vn(p*1.6+wSd*19.);wIn=f;
 float in1=smoothstep(0.,.012,f),in2=smoothstep(.05,.075,f);wBr=in2;h-=in1*(.009+.003*vn(p*17.))+in2*.009;
 if(wM==1&&p.y>wHp){/* bare brick: mortar lies back, here and there the face of a brick has burst */float b=wBrick(p);vec2 q=p/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);h-=wMo*(1.+vn(p*2.3+wSd*5.))*(1.-b)+.012*step(1.-.03*wW*smoothstep(3.,.4,p.y),h21(floor(q)+wSd*3.))*b-.0016*(h21(floor(q)+wSd*9.)-.5)*b;}
 else if(in2>0.)h-=.004*(1.-wBrick(p))*in2;
 /* the dressed ground floor of the fifties: real grooves between its blocks */
 if(wM==4&&p.y>wHp&&p.y<.7+wF){float cy=p.y/.46,row=floor(cy);vec2 a=vec2(abs(fract(p.x/.95+.5*mod(row,2.)+.48)-.5)*.95,abs(fract(cy+.46)-.5)*.46);h-=.013*(1.-smoothstep(.010,.024,min(a.x,a.y)))*(1.-in1);}
 if((wM==2||wM==3)&&p.y>wHp){vec2 c=wM==2?vec2(wB,wF):vec2(.92,.6),q=wM==2?p-vec2(.47,.72):p;if(wM==3&&wSd>.5)q.x+=.46*mod(floor(q.y/.6),2.);vec2 a=abs(fract(q/c+.5)-.5)*c;float d=min(a.x,a.y),m=wM==2?step(.35,h21(floor((p-vec2(.45,.7))/c)*1.3+wSd*5.)):0.;
  /* edges of the slabs are broken off in places */float w=.013+.05*wW*smoothstep(.72,.92,vn(p*5.3+wSd*11.));h+=mix(-.018*(1.-smoothstep(w,w+.01,d)),.005*(1.-smoothstep(.055,.075,d)),m);}
 /* new plaster on old: patches a hand higher or lower than their neighbours */
 vec2 k=vec2(2.7,1.5),i=floor(p/k),r=vec2(h21(i+wSd*61.),h21(i.yx+wSd*17.)),q=p-(i+.5)*k;float d=max(abs(q.x+(r.x-.5)*.7)-.25-.5*r.y,abs(q.y)-.18-.3*fract(r.x*9.))+.1*vn(p*4.7);
 wPa=(1.-smoothstep(0.,.02,d))*step(1.-.5*wW,fract(r.x*5.3+r.y))*step(p.y,3.2)*(1.-in1);h+=.004*wPa;
 /* hands, bumpers, handlebars */
 if(p.y<1.75){vec2 g=vec2(1.1,.42),j=floor(p/g);float a=h21(j+wSd*41.),b=h21(j.yx+wSd*23.);vec2 u=p-(j+vec2(.3+.4*a,.5))*g;
  wSc=step(1.-.55*wW,fract(a*7.+b))*(1.-smoothstep(.0025,.005,abs(u.y-u.x*(b-.5)*.5-.02*sin(u.x*9.+a*6.))))*step(abs(u.x),.08+.28*b)*smoothstep(.3,.45,vn(p*vec2(23.,60.)));h-=.003*wSc;
  float t=length(u*vec2(1.,1.3)-vec2(.12*b,.05));h-=.007*wW*step(.72,fract(b*13.))*smoothstep(.045,.0,t);}
 float z=abs(p.x-wPipe);if(p.y<2.9)h+=sqrt(max(0.,.0006-z*z));
 return h;}
`;
/** runs after the wall has its colours and before the windows are laid in; uses the names of FACADE */
export const WEAR_MAIN=`
 vec3 sN=normalize(vec3(vWN.x,0.,vWN.z)+1e-6),sU=vec3(uWx[9].x,max(uWx[9].y,.087),uWx[9].z),sV=vec3(sU.x*sN.z-sU.z*sN.x,sU.y,dot(sU,sN));bool lit=sV.z>.02;vec2 sh=lit?sV.xy/max(sV.z,.14):vec2(0.);
 float nr=smoothstep(.034,.014,aa);wSd=sd;wL=L;wB=bw;wF=fh;wC=vC;wHp=hp;
 if(k<14)wW=WO[k]*(.3+.7*fract(sd*43.7))*(rule?1.:.5);
 wM=k==0?(sd<.34?1:sd<.67?0:2):k==1&&st0>2.5?4:k==2?2:k==10?3:k==13&&sd<.3?1:0;
 if(rule&&(k==0||k==1||k==8||k==13)&&fract(sd*43.7)>.25)wT=wM==0||wM==4?1.03-.27*wW:9.;
 if(k==13)wMo=.0014;
 if(k<3||k==8||k==10||k==13){float pr=h21(vec2(floor(L*7.),sd*91.));if(pr>.4&&L>6.)wPipe=.45+bw*floor(1.+(nb-1.)*fract(pr*9.));}
 if(nr>0.&&k<14&&k!=5){vec2 p=vF.xy;float h=wHigh(p),in1=smoothstep(0.,.008,wIn)*nr,br=wBr*nr,pa=wPa*nr,sc=wSc*nr;wH0=h*nr;
  float su0=ok>0.&&p.y>hp?smoothstep(k==1||k==8||k==13?.2:.1,.0,opn):0.;if(sl>.01||su0>.45){in1=br=pa=sc=0.;wH0=0.;}
  /* under the coat: grey old render, deeper the brick or the concrete of the plinth */
  vec3 un=mix(vec3(.33,.31,.275),base*.7,.35)*(.8+.4*vn(p*21.)),bk=mix(vec3(.4,.375,.34),vec3(.31,.135,.085)*(.75+.5*h21(floor(p/vec2(.26,.077)+vec2(.5*mod(floor(p.y/.077),2.),0.)))),wBrick(p));if(p.y<hp)bk=vec3(.27,.255,.235)*(.6+.8*vn(p*37.));
  wall=mix(wall,mix(un,bk,br),in1*.9);wall*=1.-.22*in1*(1.-smoothstep(.0,.03,wIn));
  wall=mix(wall,mix(wall*(.86+.3*h21(floor(p/vec2(2.7,1.5))+sd)),vec3(.36,.35,.33),.3),pa);wall=mix(wall,wall*1.18+.03,sc*.7);
  float z=abs(p.x-wPipe);if(p.y<2.9&&z<.0245)wall=mix(wall,fract(sd*19.)<.5?vec3(.09,.09,.095):base*.8,nr);
  /* what stands higher towards the sun throws its shadow here */
  wall*=1.-.45*nr*smoothstep(.002,-.03,h);
  if(lit){float a=wHigh(p+sh*.016);rSun*=1.-nr*smoothstep(.004,.011,a-h-.007);}
 }
 /* the line the damp has climbed to, with a rim of salt */
 if(k<14&&k!=5&&k!=3&&k!=11){float dy=vF.y-hp-.12-.75*wW*vn(vec2(vF.x*.55+sd*13.,sd*7.))-.12*vn(vF.xy*3.7);wall*=1.-.3*wW*smoothstep(.12,-.1,dy);wall=mix(wall,wall*1.12+.05,wW*.6*smoothstep(.09,.0,abs(dy-.03))*fade*vn(vF.xy*9.));}
 /* a plinth that lies back under the coat of the wall */
 if(rec&&vF.y<hp){float y=hp-vF.y;if(lit)rSun*=smoothstep(-.012,.012+aa,y-sh.y*.055);wall*=1.-.4*smoothstep(.12,0.,y);}
 /* cracks run from the corners of the windows, the sill throws its shadow, dirt runs from its ends */
 if(ok>0.&&k!=5&&k!=12){vec2 q=vec2(abs(c.x)-hs.x,c.y>0.?c.y-hs.y:-c.y-hs.y);float s=h21(id*3.7+vec2(sign(c.x),sign(c.y))*.31+sd*57.),ln=.25+.6*fract(s*7.);
  float cr=(1.-smoothstep(.0012,.0035+aa*.7,abs(q.x-q.y*(.35+.7*fract(s*13.))-.09*(vn(q*vec2(7.)+s*50.)-.5)-.02*(vn(q*31.)-.5))))*step(0.,min(q.x,q.y))*smoothstep(ln,ln*.6,length(q))*step(1.-.45*wW,s)*smoothstep(.03,.012,aa);wall*=1.-.6*cr;
  if(k!=11&&k!=3){if(lit)rSun*=1.-smoothstep(aa+.012,-aa,BX(c+sh*.055+vec2(0.,hs.y+.05),vec2(hs.x+.09,.045)))*(1.-win)*(1.-sl)*fade;
   float ru=smoothstep(.09,.0,abs(abs(c.x)-hs.x-.05+.03*vn(vF.xy*vec2(5.,2.))))*smoothstep(1.1,0.,-(c.y+hs.y+.09))*step(c.y+hs.y+.09,0.);wall*=1.-.3*wW*ru*fade;}
  /* the reveal: which of its four sides one sees, whether the sun reaches it, and what of the pane lies in its shadow */
  float D=k==9?.17:.17;if(win>0.){vec2 a=abs(ci)-hs;if(max(a.x,a.y)>0.){bool sx=a.x/max(abs(par.x),1e-4)>a.y/max(abs(par.y),1e-4);float t=sx?(hs.x-abs(c.x))/max(abs(par.x),1e-4):(hs.y-abs(c.y))/max(abs(par.y),1e-4);t=clamp(t,0.,1.);rSide=sx?vec3(-sign(ci.x),0.,0.):vec3(0.,-sign(ci.y),0.);
    vec2 o=c+(par+sh*D)*t;if(lit)rSun=mix(rSun,1.-smoothstep(-.004,.012+aa,BX(o,hs+.002)),win);}
   else if(lit)rSun=mix(rSun,1.-smoothstep(-.006-aa,.012+aa,BX(ci+sh*D,hs)),win*fade);}}
 /* every slab hangs a little askew and takes the light in its own way */
 if(wM==2&&k<14&&vF.y>hp)rTilt+=(vec2(h21(id+sd*3.),h21(id.yx+sd*9.))-.5)*.035*fade;
`;
