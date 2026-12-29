// Wear and relief of the walls near the eye, for src/facade.js: a height in metres over the plane of the wall gives the slope (normal), the distance to the nearest
// higher edge gives the shadow of the sun in what lies deeper. Both slopes are screen derivatives, so everything is worked out once a pixel: no pass, no texture.
// Gone at 3.4 cm a pixel (some 25 m), on new walls and on the setting 'low' (`relief` in facade.js).
//  fallen plaster with a broken lip, old render below, brick in the large ones · chipped corners, alike on both walls of a corner · joints of panels as grooves,
//  some seams repaired · mortar of brick · patches of new plaster · dents and scratches at the height of hands and bumpers · a cable pipe · uneven render
/** how worn a style is, 0…1: the blocks of flats of the fifties to seventies and private houses most, new ones hardly (styles: src/city/series.js) */
const WORN=[.75,.85,.6,.08,.3,0,.4,.25,.75,.3,.45,.05,.22,.7];
export const WEAR=`
const float WO[${WORN.length}]=float[${WORN.length}](${WORN.map(v=>v.toFixed(2)).join()});
float wW=0.,wH0=0.,rSun=1.,rT=0.,wGl=0.,tl=-1.,shd=0.;/* wGl = gloss of glazed tiles, tl = the number of the tile *//* shd = 1 on a wall the sun does not reach: there hollows and creases show by the sky they do not see */vec2 rTilt=vec2(0.),wSh=vec2(0.);vec3 rSide=vec3(0.),wE=vec3(-1.,0.,9.);
/* a smooth wandering value, -1…1: no lattice, so an outline made of it has no steps */
float wav(vec2 p){return .55*sin(p.x*1.9+1.7*sin(p.y*1.3+.7))+.45*sin(p.y*4.3-p.x*1.1+1.9*sin(p.x*2.7));}
vec2 brk(vec2 p){vec2 q=p/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);return q;}
/* how deep inside fallen plaster, in metres along the wall, and how much brick shows; below 0 = the coat is still there. One large patch in 15 m of wall at most, the others small and mostly low */
vec2 wFall(vec2 p,float hp,float s,vec2 cq,float row,float r){if(p.y>3.2)return vec2(-1.,0.);float f=-1.,big=0.,a=.3;
 if(row>-.5&&r<wW*(row<.5?.36:.13)){float t=fract(r*913.);vec2 q=cq-vec2(1.28*fract(r*377.)-.64,.38*fract(r*571.)-.21);a=.07+.17*t*t;f=a-length(q*vec2(.55+.5*fract(t*7.),1.1));}
 float I=floor(p.x/15.+s),b=p.y<hp+1.7?h21(vec2(I,s*31.)):1.;if(b<.8*wW){vec2 q=p-vec2((I-s+.2+.6*fract(b*71.))*15.,hp+.2+.75*fract(b*47.));float n=.3+.24*fract(b*29.),g=n-length(q*vec2(.55,1.));if(g>f){f=g;a=n;big=1.;}}
 if(f>-.6*a-.02)f+=.34*a*wav(p*min(1.7/a,9.)+s*40.)+.014*abs(sin(p.x*21.+p.y*8.+s*9.))-.012*abs(sin(p.y*33.-p.x*12.));
 return vec2(f,big*smoothstep(.17,.19,f+.03*wav(p*5.)));}
`;
/** runs after the wall has its colours and before the windows are laid in; uses the names of FACADE */
export const WEAR_MAIN=`
 if(uRel>.5&&k<14&&k!=5){vec2 p=vF.xy;
 vec3 sN=normalize(vec3(vWN.x,0.,vWN.z)+1e-6),sU=vec3(uWx[9].x,max(uWx[9].y,.087),uWx[9].z);float sz=dot(sU,sN);bool lit=sz>.02;if(lit)wSh=vec2(sU.x*sN.z-sU.z*sN.x,sU.y)/max(sz,.14);else shd=1.;
 float old=fract(sd*43.7);wW=WO[k]*(.3+.7*old)*(rule?1.:.5);
 float nr=wW>.07?smoothstep(.034,.014,aa):0.,edge=k==1||k==8||k==13?.11:.05;
 /* nothing falls out of a window, its frame or its sill */if(ok>0.&&p.y>hp)nr*=smoothstep(edge,edge+.03,opn)*(1.-sl);
 int wM=k==0?(sd<.34?1:sd<.67?0:2):k==1&&st0>2.5?4:k==2?2:k==10?3:k==13&&sd<.3?1:0;
 if(nr>0.){
  /* one cell and one number for what happened to the plaster here: fallen (small numbers), made new (large ones), nothing */
  vec2 ck=vec2(2.9,1.05),cn=floor((p-vec2(sd*29.,hp-.15))/ck),cq=p-vec2(sd*29.,hp-.15)-(cn+.5)*ck;float cr=p.y<3.2&&wM!=1&&wM!=3?h21(cn+sd*83.):.5;
  float h=.007*sin(p.x*2.1+sd*90.+1.8*sin(p.y*2.3+p.x*.4)),fell=0.;
  if(rule&&old>.25&&(wM==0||wM==4)&&(k==0||k==1||k==8||k==13)){vec2 F=wFall(p,hp,sd,cq,cn.y,cr);float e=min(p.x,L-p.x);
   /* the corner: only height and the number of the corner decide, so the chip goes round it */
   if(e<.16){float s=p.x<L*.5?vC.x:vC.y;F.x=max(F.x,wW*.13*smoothstep(.45,.95,wav(vec2(p.y*.9,s*57.)))*smoothstep(3.4,1.6,p.y)+.006*wW*(1.+sin(p.y*41.+s*9.))-e);}
   if(F.x>-.004){float f=F.x;fell=smoothstep(0.,.007,f);
    /* old render, flat, with a few deeper spots; the plinth is concrete below */vec2 g=floor(p/.31);float t=h21(g+sd*11.),sp=t<.2?smoothstep(.055,.02,length(p-(g+.5+.25*vec2(sin(t*99.),cos(t*77.)))*.31)*(1.+.3*sin(p.x*40.+p.y*23.))):0.;
    h-=.011*fell+.005*sp*fell+.008*F.y;wE=vec3(f,.011,9.);vec3 un=mix(vec3(.34,.315,.275),base*.75,.35)*(.93+.07*sin(p.x*5.+2.*sin(p.y*4.)))*(1.-.22*sp);if(p.y<hp)un=vec3(.27,.255,.235);
    if(F.y>0.&&p.y>hp){vec2 q=brk(p),a=(.5-abs(fract(q)-.5))*vec2(.26,.077);float m=smoothstep(.003,.011,min(a.x,a.y));un=mix(un,mix(vec3(.4,.375,.34),vec3(.31,.135,.085)*(.75+.5*h21(floor(q))),m),F.y);h-=.004*(1.-m)*F.y;}
    wall=mix(wall,un,fell*nr);/* the broken lip: fresh, paler, a finger wide here and a hair there */wall=mix(wall,base*.9+.13,nr*.75*smoothstep(-.003,.001,f)*smoothstep(.006+.007*(1.+sin(p.x*19.+p.y*27.)),.002,f));}}
  if(p.y>hp){
   if(wM==1){/* bare brick: mortar lies back, here and there the face of a brick has burst */vec2 q=brk(p),a=(.5-abs(fract(q)-.5))*vec2(.26,.077);float b=smoothstep(.003,.012,min(a.x,a.y)),t=h21(floor(q)+sd*3.);h-=(k==13?.0018:.0038)*(1.-b)+.012*step(1.-.03*wW*smoothstep(3.,.4,p.y),t)*b-.002*(fract(t*7.)-.5)*b;}
   else if(wM==4){/* the dressed ground floor of the fifties: grooves between its blocks */if(p.y<.7+fh&&fell<.5){float cy=p.y/.46;vec2 a=vec2(abs(fract(p.x/.95+.5*mod(floor(cy),2.)+.48)-.5)*.95,abs(fract(cy+.46)-.5)*.46);float d=.021-min(a.x,a.y),dp=.013*smoothstep(.013,.006,a.x<a.y?px.x:px.y);h-=dp*smoothstep(0.,.011,d);if(d>0.)wE=vec3(d,dp,.042);}}
   else if(wM>1){vec2 s=wM==2?vec2(bw,fh):vec2(.92,.6),q=wM==2?p-vec2(.47,.72):p;if(wM==3&&sd>.5)q.x+=.46*mod(floor(q.y/.6),2.);vec2 u=q/s+.5,sg=(fract(u)-.5)*s,a=abs(sg);bool up=a.x<a.y;float d=min(a.x,a.y);
    if(d<.16){/* one number a seam: open groove, or closed again with a band of cement or tar as wide as a hand */float t=wM==2?h21((up?vec2(floor(u.x),floor(u.y-.5)+.37):vec2(floor(u.x-.5)+.71,floor(u.y)))+sd*5.):1.,g=up?p.y:p.x,ap=up?px.x:px.y;/* the pixel across the seam */if(!up&&p.y<hp+.3)t*=.25;/* the seam over the plinth is always closed */
     if(t<(up?.42:.25)){/* flat, with a soft edge that is never thinner than a pixel, broken off in places */float w=(up?.045:.03)+.02*fract(t*17.)+.006*sin(g*2.3+t*50.),m=smoothstep(w+.008+ap,w-.012-ap,d)*smoothstep(-.75,-.45,sin(g*1.7+t*90.)+.3*sin(g*4.1));wall=mix(wall,fract(t*29.)<.5?vec3(.2,.195,.185):vec3(.47,.455,.425),m*nr*.72);}
     else{float w=wM==2?.021:.013,x=up?sg.x:sg.y;
      if(wM==2&&d<.085){/* an edge broken off here and there, on one side of the joint only: alike on both sides and with a steady ripple it hangs there like drops */float v=g/1.3+t*7.,r=h21(vec2(floor(v),t*53.+step(0.,x)));if(r<.3*wW){float z=(fract(v)-.25-.5*fract(r*71.))*1.3/(.05+.12*fract(r*37.));w+=(.012+.03*fract(r*19.))*sqrt(max(0.,1.-z*z))*(.8+.2*sin(g*31.+r*90.)*sin(g*13.));}
       /* mastic that has run in the heat, on one joint in four */if(up&&fract(t*61.)<.25){float n=g/2.3+t*11.,r2=h21(vec2(floor(n),t*17.)),y=(.3+.65*fract(r2*13.)-fract(n))*2.3,l=.25+.7*fract(r2*29.);if(r2<.55&&y>0.&&y<l){float ww=.012*(1.-y/l)+.003,m=smoothstep(ww+.006+ap,ww-.006-ap,abs(x-.02*(fract(r2*7.)-.5)-.004*sin(g*5.+r2*30.)));wall=mix(wall,vec3(.12,.115,.108),m*nr*smoothstep(0.,.06,y)*(.6-.4*y/l));}}}
      float e=w-d,dp=(wM==2?.03:.012)*smoothstep(.6,.25,ap/w);/* a groove of a pixel or two is a soft dark line: its slope would come out as beads */h-=dp*smoothstep(0.,.012,e);if(e>0.)wE=vec3(e,dp,2.*w);wall*=1.-(wM==2?.45:.2)*nr*smoothstep(-ap,.02,e);}}
    /* every slab hangs a little askew and takes the light in its own way */if(wM==2){float t=h21(floor(u-.5)+sd*3.);rTilt=(vec2(t,fract(t*37.))-.5)*.045*nr;
     if(tl>=0.){float tf=smoothstep(.022,.009,aa)*(1.-sl);rTilt+=(vec2(fract(tl*91.),fract(tl*37.))-.5)*.03*tf;/* a few tiles are gone, in some places several together, a few are new and of another batch */if(tl>.9){float mi=1.-.004-.09*wW*smoothstep(.45,.85,wav(p*.8+sd*20.));if(tl>mi){vec2 f2=fract(p/.052);wall=mix(wall,vec3(.27,.255,.23)*(1.-.45*smoothstep(.7,.95,f2.y)),tf*.9);wGl*=1.-tf;}else if(tl<.9035)wall=mix(wall,wall*(tl<.9018?1.28:.7),tf);}}}}
  }
  if(p.y<3.2&&fell<.5){/* new plaster on old, a tone apart */if(cr>1.-.2*wW){float r=fract(cr*331.),d=max(abs(cq.x+(r-.5)*.8)-.22-.45*fract(r*9.),abs(cq.y)-.15-.24*fract(r*23.))+.022*wav(p*3.7),m=1.-smoothstep(0.,.018,d);h=mix(h,.002,m);if(m>.5)wE.x=-1.;wall=mix(wall,p.y<hp?wall*(r<.65?.8:1.17):r<.65?mix(wall,base*.9,.7)*(.8+.14*r):base*.97+.02,m*nr*.93);}
   /* hands, bumpers, handlebars */
   if(p.y<1.7){vec2 g=vec2(1.1,.42),j=floor(p/g);float t=h21(j+sd*41.);if(t<.55*wW){float a=fract(t*197.),b=fract(t*431.);vec2 u=p-(j+vec2(.3+.4*a,.5))*g;
     float sc=(1.-smoothstep(.002,.0045,abs(u.y-u.x*(b-.5)*.5-.02*sin(u.x*9.+a*6.))))*step(abs(u.x),.06+.22*b)*smoothstep(-.2,.3,sin(u.x*61.)*sin(u.x*23.+a*9.));h-=.003*sc;wall=mix(wall,wall*1.16+.025,sc*.6*nr);
     h-=.007*wW*step(.5,a)*smoothstep(.045,.0,length(u*vec2(1.,1.3)-vec2(.12*b,.05)));}}}
  if(vC.z>.4&&L>6.&&p.y<2.9&&(k<3||k==8||k==10||k==13)){float z=abs(p.x-.45-bw*floor(1.+(nb-1.)*fract(vC.z*9.)));if(z<.0244){h+=sqrt(.0006-z*z);wall=mix(wall,fract(sd*19.)<.5?vec3(.09,.09,.095):base*.8,nr);}}
  wH0=h*nr;/* hollows are darker */wall*=1.-(.35+.3*shd)*nr*smoothstep(-.002,-.026,h);
 }
 if(wW>.07&&k!=11&&p.y<hp+.3+.76*wW&&aa<.2){/* the line the damp has climbed to, with a rim of salt */float dy=p.y-hp-.12-.38*wW*(1.+sin(p.x*.8+sd*50.+1.5*sin(p.x*2.3)));if(dy<.12){wall*=1.-.3*wW*smoothstep(.12,-.1,dy)*fade;if(dy>-.06)wall=mix(wall,wall*1.12+.05,wW*.45*smoothstep(.09,.0,abs(dy-.03))*fade*vn(p*9.));}}
 /* a plinth that lies back under the coat of the wall */
 if(rec&&p.y<hp){float y=hp-p.y;if(lit)rSun*=smoothstep(-.012,.012+aa,y-wSh.y*.055);wall*=1.-(.4+.18*shd)*smoothstep(.12,0.,y);}
 if(shd>.5&&p.y<hp+.1)wall*=1.-.24*smoothstep(.22,0.,p.y)-.16*smoothstep(.1,0.,p.y-hp)*step(hp,p.y);
 if(ok>0.&&k!=12&&fade>0.){
  if(win>0.){/* the reveal: which of its four sides one sees, whether the sun reaches it, and what of the pane lies in its shadow */vec2 a=abs(ci)-hs;
   if(max(a.x,a.y)>0.){vec2 v=max(abs(par),vec2(1e-4));bool sx=a.x/v.x>a.y/v.y;float t=rT=clamp(sx?(hs.x-abs(c.x))/v.x:(hs.y-abs(c.y))/v.y,0.,1.);rSide=sx?vec3(-sign(ci.x),0.,0.):vec3(0.,-sign(ci.y),0.);if(lit)rSun=mix(rSun,1.-smoothstep(-.004,.012+aa,BX(c+(par+wSh*.17)*t,hs+.002)),win);}
   else if(lit)rSun=mix(rSun,1.-smoothstep(-.006-aa,.012+aa,BX(ci+wSh*.17,hs)),win*fade);}
  else{float y=-(c.y+hs.y+.09),x=abs(c.x)-hs.x;
   /* under the sill: its shadow, and dirt that runs from its ends */
   if(y>-.1&&y<1.1&&x<.2&&k!=11&&k!=3){if(lit)rSun*=1.-smoothstep(aa+.012,-aa,BX(c+wSh*.055+vec2(0.,hs.y+.05),vec2(hs.x+.09,.045)))*(1.-sl)*fade;
    if(y>0.)wall*=1.-(.08+.24*shd)*smoothstep(.2,0.,y)*step(x,.09)*fade;
    if(y>0.&&x>-.12)wall*=1.-.3*wW*smoothstep(.09,.0,abs(x-.035+.015*sin(p.y*6.+p.x*3.)))*smoothstep(1.1,0.,y)*fade;}
   /* cracks run from the corners of the windows */
   if(x>0.&&x<.75&&wW>.07&&aa<.03){float qy=abs(c.y)-hs.y;if(qy>0.&&qy<.85){float s=h21(id*3.7+vec2(sign(c.x),sign(c.y))*.31+sd*57.);if(s>1.-.45*wW){float ln=.25+.6*fract(s*77.),g=sin(qy*17.+s*90.)+.6*sin(qy*41.+s*50.)+.35*sin(qy*97.);wall*=1.-.6*(1.-smoothstep(.0012,.0035+aa*.7,abs(x-qy*(.35+.7*fract(s*131.))-.014*g)))*smoothstep(ln,ln*.6,length(vec2(x,qy)))*smoothstep(.03,.012,aa);}}}}
 }}
`;
/** after the normal map: the slope of the height, and the shadow: walk towards the sun by the depth; whoever is past the edge before that lies in the shade */
export const WEAR_NORMAL=`
{if(uRel>.5){vec3 wN=nonPerturbedNormal,wY=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,wT=cross(wY,wN);vec2 ux=dFdx(vF.xy),uy=dFdy(vF.xy),hd=vec2(dFdx(wH0),dFdy(wH0)),ed=vec2(dFdx(wE.x),dFdy(wE.x));float dt=ux.x*uy.y-ux.y*uy.x;dt=abs(dt)>1e-14?1./dt:0.;
vec2 gr=vec2(hd.x*uy.y-hd.y*ux.y,hd.y*ux.x-hd.x*uy.x)*dt;gr*=min(1.,1.3/(length(gr)+1e-4))*(1.+.8*shd);
if(wE.x>0.){vec2 g=vec2(ed.x*uy.y-ed.y*ux.y,ed.y*ux.x-ed.x*uy.x)*dt;float tr=-dot(g/max(length(g),1.),wSh)*wE.y;rSun*=1.-smoothstep(-.003,.003,abs(tr)-(tr>0.?wE.x:wE.z-wE.x))*step(1e-5,abs(tr));}
normal=normalize(normal+wT*(rTilt.x-gr.x)+wY*(rTilt.y-gr.y));if(dot(rSide,rSide)>.5)normal=normalize(wT*rSide.x+wY*rSide.y+wN*.12);}normal=normalize(mix(normal,nonPerturbedNormal,vGlass));}`;
