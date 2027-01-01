// The walls of the ordinary houses: one quad a wall, everything on it (windows, joints, bricks, slabs, ornaments, bars) is drawn by this shader. Styles: src/city/series.js.
// Relief, wear and the shadow in the reveals of the windows: facade-wear.js. Plinths that stand out are quads of their own (city/walls.js, key 1024 in aK.x; 2048 = the plinth lies back)
// aF = metres along the wall, metres up, length, height · aK = style (+ 32 x style whose window bays are used, when it is another one), storeys (negative = no windows), seed, storey height · aD = bays with an entrance
import * as THREE from 'three';import {tex,NOISE,ROWS} from './util.js';import {BAY} from './city/series.js';import {WEAR,WEAR_MAIN,WEAR_NORMAL} from './facade-wear.js';
const FACADE=`
 int kk=int(vK.x+.5);bool rec=kk>=2048;kk%=1024;int k=kk%32,bk=kk/32-1;if(bk<0)bk=k;float sd=floor(vK.z*4096.+.5)/4096.,fh=vK.w<.5?3.:vK.w/* a wall of one metre has no storey: 0 gave no number, a black band */,H=vF.w,L=floor(vF.z*1024.+.5)/1024.,st0=abs(vK.y)+.001;bool blind=vK.y<0.;
 float nb=max(1.,floor((L-.9)/BT[bk])),bw=(L-.9)/nb;
 vec2 g=vec2((vF.x-.45)/bw,(vF.y-.7)/fh);float ix=floor(g.x);
 /* over an entrance of a block of flats: the windows of the staircase, half a storey off */bool stair=(k==0||k==2||k==10)&&st0>2.5&&(abs(ix-vD.x)<.5||abs(ix-vD.y)<.5||abs(ix-vD.z)<.5||abs(ix-vD.w)<.5);
 if(stair)g.y-=.5;
 vec2 id=floor(g),f=vec2(fract(g.x)*bw,fract(g.y)*fh);
 float ok=step(0.,g.x)*step(g.x,nb)*step(0.,g.y)*step(id.y,st0-(stair?2.:1.))*step(1.8,L)*((blind||k==4||k>13)?0.:1.);
 if(!stair&&id.y<.5&&(abs(id.x-vD.x)<.5||abs(id.x-vD.y)<.5||abs(id.x-vD.z)<.5||abs(id.x-vD.w)<.5))ok=0.;
 /* a seed that is no round hundredth was drawn by the rules: only such houses get the habits counted in docs/HOUSES-COLOURS.md, those described in the zones keep what was seen there */bool rule=abs(fract(sd*100.+.5)-.5)>.06;float h1s=fract(sd*37.+.13),h2s=fract(sd*61.+.37);
 float alt=mod(id.x+floor(sd*7.),3.),rs=h21(id+sd*31.7),rw=h21(id.yx*1.7+sd*11.3);
 float ww=1.5,wh=1.5,sill=.85;
 if(k==0){ww=alt<.5?1.95:1.35;}else if(k==1){ww=1.3;wh=min(1.95,fh-1.15);sill=.62;}else if(k==2){ww=alt<1.5?1.9:1.3;}else if(k==3){ww=bw-.7;wh=fh-1.;sill=.35;}
 else if(k==5){ww=bw-.02;wh=fh-.85;sill=.55;}else if(k==6){ww=.95;wh=1.55;sill=.45;}else if(k==7){ww=bw-.42;wh=1.7;sill=.8;}else if(k==8){ww=1.35;}else if(k==9){ww=bw-1.1;wh=fh-1.3;sill=.3;}
 else if(k==10){ww=alt<1.5?2.05:1.45;wh=1.55;}else if(k==11){ww=alt<.5?2.2:1.7;wh=min(1.95,fh-1.);sill=.5;if(rule&&h1s<.65){ww-=.25;wh=1.5;sill=.85;}}else if(k==12){ww=bw+.02;wh=min(1.75,fh-1.3);sill=.9;}else if(k==13){ww=1.2;wh=min(1.45,fh-1.1);sill=.62;}
 if(stair){ww=1.25;wh=1.15;sill=.95;}
 ww=min(ww,k==12?bw+.02:bw-.3);
 /* described by hand, seeds .96 to .99: old plaster with stains; .97 round windows only on the ground floor, .98 only upstairs and in the middle, .99 in pairs (Tole Bi 27, src/city/zones/tole-bi-01-library.js) */bool aged=k==1&&!rule&&sd>.955,pr=aged&&sd>.985,mid=pr&&st0>1.5&&id.y>.5&&L>20.&&L<30.&&abs(ix-(nb-1.)*.5)<.25;
 if(pr){ww=mid?1.7:.84;if(st0>1.5){wh=id.y<.5?2.1:2.5;sill=id.y<.5?1.5:.9;}else{wh=min(2.7,fh-2.3);sill=1.95;}}
 bool low=aged&&sd>.965&&sd<.975;bool arch=(k==1&&(aged&&!low&&st0>1.5?id.y>.5&&(pr||abs(ix-(nb-1.)*.5)<3.6):id.y<.5)&&sd>.62&&(!aged||low||sd>.975))||k==9;
 vec2 px=fwidth(vF.xy)+1e-4;float aa=max(px.x,px.y),fade=smoothstep(1.,.28,aa);
 vec2 c=vec2(f.x-bw*.5,f.y-sill-wh*.5);if(pr&&!mid)c.x=abs(c.x)-.6;vec2 hs=vec2(ww,wh)*.5;
 vec2 par=clamp(vVT.xy/max(.25,vVT.z),-1.6,1.6)*(k==5?.03:k==12?.24:.17);
 #define BX(p,s) (max(abs((p).x)-(s).x,abs((p).y)-(s).y))
 float opn=BX(c,hs);
 if(arch){float r=length(vec2(c.x,max(0.,c.y-hs.y+hs.x)))-hs.x;opn=max(abs(c.x)-hs.x,max(-c.y-hs.y,c.y>hs.y-hs.x?r:-1.));}
 float win=ok*(1.-smoothstep(-aa,aa,opn));
 vec2 ci=c+par;if(k==12)ci.x=c.x;float inner=1.-smoothstep(-aa,aa,BX(ci,hs));
 bool oldw=(k==0||k==2||k==10||k==1||k==8||k==13)&&rw>(k==2?.95:k==0||k==10?.86:k==1||k==8?.55:.7);/* the old wooden window is still in, the rest are white plastic: counted by series */
 float fw=k==5?.03:k==9?.05:oldw?.075:.06,fr=1.-smoothstep(-aa,aa,-(BX(ci,hs-fw))),m1,m2;
 if(k==3||k==7||k==9){float p=k==9?.72:ww/floor(ww/1.05+.5);m1=abs(fract(ci.x/p+.5)-.5)*p-.028;m2=k==9?abs(fract(ci.y/.9+.5)-.5)*.9-.028:abs(ci.y-hs.y*.45)-.028;}
 else if(k==5){m1=1.;m2=1.;}
 else if(k==12){float p=bw/3.;m1=abs(fract((f.x)/p+.5)-.5)*p-.03;m2=abs(ci.y+hs.y*.35)-.025;}
 else if(k==11){m1=min(abs(ci.x+hs.x*.36),ww>2.?abs(ci.x-hs.x*.36):9.)-.03;m2=max(abs(ci.y+hs.y*.42)-.025,ci.x+hs.x*.36);}
 else if(k==6||k==13){m1=abs(ci.x)-.025;m2=min(abs(ci.y-.2),k==6?abs(ci.y+.3):9.)-.018;}
 else{m1=abs(ci.x+(alt<.5?hs.x*.33:0.))-.032;m2=k==1||oldw?abs(ci.y-hs.y*.4)-.028:9.;if(!oldw&&alt<.5&&k!=1)m1=min(m1,abs(ci.x-hs.x*.33)-.03);}
 fr=max(fr,1.-smoothstep(-aa,aa,min(m1,m2)));
 vec3 wall=diffuseColor.rgb,base=wall,pale=min(base*1.25+.09,vec3(.8));
 float st=fbm(vec2(vF.x*.5+sd*50.,vF.y*.13));wall*=.82+.32*st;
 wall*=1.-.13*smoothstep(1.6,0.,H-vF.y)*fbm(vec2(vF.x*2.7,vF.y*.3+sd*9.))*2.;
 float under=ok*smoothstep(.7,0.,-(c.y+hs.y+.08))*step(c.y+hs.y+.08,0.)*step(abs(c.x),hs.x+.06);wall*=1.-(k==12?0.:.24)*under*vn(vF.xy*vec2(9.,.7));
 #define LN(d) (1.-smoothstep(-aa,aa,(d)))
 float sl=ok*LN(BX(c+vec2(0.,hs.y+.05),vec2(hs.x+.09,.045)));
 if(k==0||k==2){
  int sub=k==2?3:sd<.34?0:sd<.67?1:2;/* brick, plaster, panel, big panel with gravel */
  if(sub==0){vec2 q=vF.xy/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);vec2 w2=fract(q);float mo=max(step(w2.x,.05),step(w2.y,.15)),b2=smoothstep(.06,.012,aa);wall*=1.-.2*h21(floor(q))*b2;wall=mix(wall,wall*.78+.04,mo*.5*b2);
   /* rows of bricks laid the other way at the floors */float bd=LN(abs(vF.y-.7-fh*floor((vF.y-.7)/fh+.5))-.12);wall*=1.-.14*bd*step(1.,g.y);if(rule&&k==0)wall*=.76;/* bare brick is darker than asphalt in the sun is light */}
  else if(sub==1){float grain=vn(vF.xy*23.);wall*=.95+.1*grain*fade;/* a flat insulated or painted by its owner */float own=step(.94,h21(id*3.1+sd))*step(1.,id.y)*ok;wall=mix(wall,wall*mix(vec3(1.18,1.1,.95),vec3(.84,.9,.93),step(.5,rs)),own);}
  else{float jx=abs(f.x-.02),jy=abs(f.y-.02);if(k==2&&blind&&rule)wall*=1.+.34*(vn(vF.xy*41.)-.5)*smoothstep(.03,.01,aa);/* bare gravel */
   else if(k==2){/* small tiles with joints, each fired a little differently; a joint thinner than a pixel is as much paler, and all of it runs into the even tone before a tile is two pixels wide */vec2 q=vF.xy/.052,a=.5-abs(fract(q)-.5),ap=max(px/.104,vec2(.02)),jt=clamp((.04+ap-a)/(2.*ap),0.,1.)*min(vec2(1.),.04/ap);float jo=max(jt.x,jt.y),ff=smoothstep(.022,.009,aa);tl=h21(floor(q)+sd*7.);
    wall*=mix(1.,(.9+.3*fract(tl*57.))*(1.-.34*jo),ff);wGl=mix(.2,(.1+.3*fract(tl*23.))*(1.-jo),ff)*(1.-win)*step(.62,vF.y);}
   else wall*=.93+.14*vn(vF.xy*31.)*fade;
   float smear=max(LN(jy-.075),LN(jx-.075))*step(rule&&blind&&k==2?0.:.35,h21(id*1.3+sd*5.)),j=max(LN(jy-.018),LN(jx-.018));/* joints smeared again with mastic */
   if(k==2)wall=mix(wall,wall*.6+.22,smear*.55*fade);else wall=mix(wall,wall*.72,smear*.6*fade);wall*=1.-.5*j*fade;wall*=1.+.12*(h21(id+sd)-.5);}
  if(k==0&&rule&&h2s<.3){/* the ground floor has a coat of its own */float gf=.7+fh;vec3 gc=h1s<.4?vec3(.075,.08,.095):h1s<.75?vec3(.15,.135,.12):vec3(.2,.2,.19);wall=mix(wall,gc*(.8+.35*st),step(vF.y,gf)*.92);wall*=1.-.3*LN(abs(vF.y-gf)-.03);}
  if(k==2&&blind&&rule&&h1s>.1){/* most end walls are bare gravel; some have a strip of light relief with rhombs */if(h1s<.3&&L>8.){vec2 q=vec2(vF.x-L*.5,vF.y-.7);float sw=L*.19,on=LN(abs(q.x)-sw)*step(0.,q.y)*step(vF.y,H-.3);float d=abs(abs(fract(q.x/sw)-.5)*sw+abs(fract(q.y/fh)-.5)*fh*.5-sw*.5);vec3 rl=vec3(.36,.355,.35)*(.85+.3*st);rl*=1.-.42*LN(d-.07)*fade;wall=mix(wall,rl,on);}}
  else if(k==2&&blind&&L>8.){vec3 ac=sd<.45?vec3(.13,.22,.07):sd<.7?vec3(.1,.22,.3):sd<.85?vec3(.4,.12,.06):vec3(.62,.6,.54);float on=step(3.6,vF.y)*step(vF.y,H-1.);
   if(sd<.55){/* mosaic zigzags over the whole end wall */vec2 q=vF.xy-vec2(L*.5,0.);float s=q.x/L,z1=abs(fract(q.x/2.4)-.5)*2.4,b1=step(.05,s)*step(s,.42),lo=q.y+z1*1.15;float o=b1*step(.52,fract(lo/2.6));
    float d2=q.y*.75-q.x,b2=step(-.44,s)*step(s,-.02);o=max(o,b2*step(.5,fract(d2/3.4))*step(.25,fract((q.y+q.x*.2)/7.)));float w1=LN(abs(fract(lo/2.6)-.52)*2.6-.1)*b1;wall=mix(wall,ac*(.75+.5*h21(floor(vF.xy*30.))),o*on*.92);wall=mix(wall,vec3(.62,.6,.53),w1*on*.8*fade);}
   else{vec2 q=vec2(vF.x-L*.5,mod(vF.y-3.,4.4)-2.2);float d=abs(q.x)+abs(q.y);float o=max(LN(abs(d-1.7)-.13),max(LN(d-.55),LN(abs(d-1.05)-.07)));vec2 h=vec2(abs(q.x)-1.75,abs(q.y));o=max(o,LN(abs(length(h-vec2(.3,.52))-.36)-.075)*step(abs(q.x),2.7));o=max(o,LN(abs(abs(q.x)-2.95)-.09));wall=mix(wall,ac*(.8+.3*st),o*on*.85);}}
 }else if(k==1){
  float gr=step(vF.y,.7+fh);float cy=vF.y/.46,row=floor(cy),jx=abs(fract(vF.x/.95+.5*mod(row,2.))-.02)*.95-.018,jy=abs(fract(cy)-.04)*.46-.02;float j=max(LN(jy),LN(jx))*step(2.5,st0);
  wall*=1.-gr*.34*j*fade;wall*=1.-gr*.05;if(rule&&h2s<.5&&st0>2.5)wall=mix(wall,vec3(.45,.27,.165)*(.85+.3*st)*(1.-.3*j*fade),gr*.85);/* terracotta under the belt */
  float up=step(.5,id.y);float su=ok*LN(BX(c-vec2(0.,.02),hs+vec2(.16,.18)));wall=mix(wall,pale*(.86+.2*st),su*.85*max(up,step(st0,2.5)));
  float ty=c.y-hs.y-.24;float ped=mod(id.x+id.y,2.)<.5?(.36*(1.-abs(c.x)/(hs.x+.32))):.13;float sa=ok*up*step(1.5,st0-id.y)*LN(max(max(-ty,ty-ped),abs(c.x)-hs.x-.3))*step(sd,.7);wall=mix(wall,pale,sa);wall*=1.-.35*ok*up*step(sd,.7)*LN(max(abs(ty+.035)-.04,abs(c.x)-hs.x-.28));
  float ks=ok*(1.-up)*LN(max(abs(c.x)-.13-.05*(c.y-hs.y),abs(c.y-hs.y-.14)-.2));wall=mix(wall,pale,ks);
  float dn=step(abs(H-vF.y-.78),.1)*step(fract(vF.x/.34),.55)*step(2.5,st0);wall=mix(wall,pale,dn*fade);wall*=1.-.25*step(abs(H-vF.y-.64),.04)*fade;
 }else if(k==5){float wl=dot(base,vec3(.3,.6,.1));wall=base*clamp(.145/max(wl,.02),.25,2.2)*(.9+.2*st);sl=0.;}
 else if(k==6){
  float p=vF.y/.17;wall*=1.-.42*LN(abs(fract(p)-.05)*.17-.012)*fade;wall*=.9+.2*h21(vec2(floor(p),sd*9.))*fade;
  vec3 wt=vec3(.74,.73,.68)*(.85+.25*st);float n0=ok*LN(BX(c-vec2(0.,.03),hs+vec2(.15,.17)));
  float sh=ok*LN(BX(vec2(abs(c.x)-hs.x-.36,c.y),vec2(.2,hs.y)))*step(.45,sd);vec3 sc=sd<.72?vec3(.05,.16,.22):vec3(.06,.2,.12);wall=mix(wall,sc*(1.-.35*step(.8,fract(c.y/.09))*fade),sh);
  wall=mix(wall,wt,n0);float ty=c.y-hs.y-.2;float sa=ok*LN(max(max(-ty,ty-.34*(1.-abs(c.x)/(hs.x+.3))),abs(c.x)-hs.x-.28));float cut=LN(length(vec2(c.x,ty-.12))-.06);wall=mix(wall,wt*(1.-.6*cut*fade),sa);
  wall=mix(wall,wt,step(vF.x,.17)+step(L-.17,vF.x));float fz=step(H-vF.y,.55)*step(.14,H-vF.y);wall=mix(wall,wt*(1.-.5*LN(abs(abs(fract(vF.x/.3)-.5)*.3-(H-vF.y-.14)*.35)-.02)*fade),fz);
 }else if(k==7){float sp=1.-step(abs(c.y),hs.y);wall=mix(wall,base*.72*(.85+.3*st),sp*ok*step(abs(c.x),hs.x));}
 else if(k==8){float su=ok*LN(BX(c-vec2(0.,.02),hs+vec2(.12,.13)));wall=mix(wall,pale*(.86+.2*st),su*.8);wall=mix(wall,pale,step(L-.35,vF.x)+step(vF.x,.35));}
 else if(k==9){float r=length(vec2(c.x,max(0.,c.y-hs.y+hs.x)));float su=ok*step(c.y,hs.y+.3)*LN(abs((c.y>hs.y-hs.x?r:abs(c.x))-hs.x-.14)-.14);wall=mix(wall,pale,su);float bd=step(abs(H-vF.y-.75),.32);vec2 q=vec2(abs(fract(vF.x/1.1)-.5)*1.1,H-vF.y-.75);wall=mix(wall,pale,bd*max(LN(abs(q.x+abs(q.y)-.27)-.045),LN(q.x+abs(q.y)-.1))*fade);}
 else if(k==10){/* slabs of shell limestone, each of another tone, with holes of shells and rusty runs */vec2 q=vec2(vF.x/.92,vF.y/.6),e=floor(q),w2=fract(q);q.x+=.5*step(.5,sd)*mod(e.y,2.);e=floor(q);w2=fract(q);float t=h21(e+sd*7.);
  wall*=.88+.2*t;wall=mix(wall,wall*vec3(1.05,.95,.9),step(.6,fract(t*7.)));float po=vn(vF.xy*vec2(38.,60.))*vn(vF.xy*vec2(9.,21.)+3.);wall*=1.-.3*smoothstep(.46,.68,po)*fade;
  wall*=1.-.42*max(LN(abs(w2.x-.5)*-1.+.488),LN(abs(w2.y-.5)*-1.+.482))*fade;float su=ok*LN(BX(c,hs+vec2(.1)));wall=mix(wall,pale*.95,su*.5);
  if(vF.y<fh+.6)wall=mix(wall,wall*.8,.7);}
 else if(k==11){/* fibre cement and clinker panels in runs of colour */float run=floor(id.x/2.+floor(sd*3.)*.5),h1=h21(vec2(run,floor(id.y/3.)+floor(sd*90.)));vec3 ac=sd<.25?vec3(.66,.42,.05):sd<.5?vec3(.2,.12,.09):sd<.75?vec3(.68,.66,.61):vec3(.1,.105,.115);if(rule)ac=h1s<.2?vec3(.62,.22,.035):h1s<.4?vec3(.17,.075,.055):h1s<.6?vec3(.17,.165,.155):h1s<.75?vec3(.19,.03,.045):vec3(.62,.6,.56);
  wall=mix(wall,ac*(.9+.2*st),(rule&&h2s>.5?0.:step(.68,h1))*step(.5,id.y)*step(0.,g.x)*step(g.x,nb)*.92);vec2 q=vec2(vF.x/1.2,(vF.y-.7)/(fh*.25));bool clk=sd>.6;if(clk)q=vec2(vF.x/.29+.5*mod(floor(vF.y/.075),2.),vF.y/.075);vec2 w2=fract(q);
  float b2=clk?smoothstep(.06,.012,aa):fade;wall*=1.-(clk?.2:.06)*h21(floor(q))*b2;wall*=1.-.34*b2*(clk?max(step(w2.x,.05),step(w2.y,.16)):max(LN((.5-abs(w2.x-.5))*1.2-.008),LN((.5-abs(w2.y-.5))*.7-.008)));
  if(vF.y<fh+.7)wall=mix(wall,vec3(.11,.105,.1)*(.8+.5*h21(floor(vF.xy/vec2(.9,.45)))),.88);
  /* a tall house of the rules (series.js, tall: a fraction of the storeys): foot of stone slabs under a belt, the two highest storeys in the colour of the insets, a cornice */int tv=int(fract(abs(vK.y))*8.+.5);if(tv>0){
   if(tv<4){float ft=.7+fh*(st0>18.?3.:2.),tp=.7+fh*(floor(st0)-2.);vec2 q3=vF.xy/vec2(1.2,.6);q3.x+=.5*mod(floor(q3.y),2.);vec2 w3=abs(fract(q3)-.5);float jo=max(LN((.5-w3.x)*1.2-.007),LN((.5-w3.y)*.6-.007));vec3 so=tv==1?vec3(.13,.127,.122):tv==2?vec3(.44,.395,.32):vec3(.21,.135,.1);
    wall=mix(wall,so*(.9+.2*mix(.5,h21(floor(q3)+3.7),fade))*(.9+.2*st)*(1.-.4*jo*fade),LN(vF.y-ft));wall=mix(wall,pale*.9,LN(abs(vF.y-ft-.13)-.13));wall*=1.-.3*smoothstep(ft-.45,ft,vF.y)*step(vF.y,ft);
    wall=mix(wall,ac*(.9+.2*st)*(1.-(clk?.2:.06)*h21(floor(q))*b2),LN(tp-vF.y));wall*=1.-.22*LN(abs(vF.y-tp)-.05);}
   wall=mix(wall,vec3(.42,.41,.385),LN(abs(vF.y-H+.12)-.1));wall*=1.-.38*smoothstep(H-.85,H-.22,vF.y)*step(vF.y,H-.22);}
  /* baskets for the air conditioners under the windows */float bk1=ok*step(.5,id.y)*step(.42,rw)*LN(BX(vec2(c.x-hs.x*.3,c.y+hs.y+.3),vec2(.45,.24)));wall=mix(wall,vec3(.3,.3,.29)*(.55+.6*step(.4,fract(vF.y/.075))),bk1);sl*=1.-bk1;}
 else if(k==12){/* light bands with joints between the ribbons of windows */float j=LN(abs(f.x-.01)-.014);wall*=1.-.35*j*fade;wall*=.95+.1*h21(vec2(id.x,floor(g.y+.5))+sd);float bot=smoothstep(.5,0.,f.y-sill-wh)*step(0.,f.y-sill-wh);wall*=1.-.3*bot*0.;if(sd>.5){float rb=abs(fract(vF.x/.3)-.5);wall*=.88+.2*smoothstep(.05,.3,rb)*fade+.1*(1.-fade);}}
 else if(k==13){if(sd<.3){vec2 q=vF.xy/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);vec2 w2=fract(q);float mo=max(step(w2.x,.05),step(w2.y,.15)),b2=smoothstep(.06,.012,aa);wall*=1.-.2*h21(floor(q))*b2;wall=mix(wall,wall*.8+.04,mo*.5*b2);}else wall*=.95+.1*vn(vF.xy*19.)*fade;
  vec3 wt=vec3(.74,.73,.68)*(.85+.25*st);float n0=ok*LN(BX(c-vec2(0.,.03),hs+vec2(.12,.13)));float sh=ok*LN(BX(vec2(abs(c.x)-hs.x-.36,c.y),vec2(.24,hs.y)))*step(.35,fract(sd*7.));vec3 sc=fract(sd*3.)<.45?vec3(.05,.2,.36):fract(sd*3.)<.7?vec3(.07,.26,.16):vec3(.5,.48,.42);
  wall=mix(wall,sc*(1.-.4*LN(abs(BX(vec2(abs(c.x)-hs.x-.36,abs(c.y)-hs.y*.5),vec2(.16,hs.y*.38)))-.012)*fade),sh);wall=mix(wall,wt,n0);wall=mix(wall,wt,(step(vF.x,.28)+step(L-.28,vF.x))*step(.3,sd)*.8);}
 else if(k==4){wall*=.93+.12*step(.5,fract(vF.x/3.));}
 else if(k==14&&L>30.&&vF.x>L*(1.-sd)){/* white panels hung before the old wall */vec2 q=vF.xy/vec2(3.6,.62),e=floor(q),w2=fract(q);wall=vec3(.66,.665,.66)*(.93+.1*h21(e))*(.9+.16*st);wall*=1.-.35*max(LN(abs(w2.y-.02)*.62-.014),LN(abs(w2.x-.01)*3.6-.012))*fade;if(vF.y<3.4&&vF.y>.4){float pn=fract(vF.x/2.1);gx=step(.05,pn)*step(.5,h21(vec2(floor(vF.x/16.8),3.)));wall=mix(wall,vec3(.07,.08,.085),gx);}}
 else if(k==14){/* the old carpet factory: a colonnade of tall arches, a cornice, dressed stone below */float nb2=max(1.,floor(L/7.6+.5)),b2=L/nb2,u=vF.x/b2,ib=floor(u),ax=(fract(u)-.5)*b2;bool big=mod(ib,4.)>2.5;float R=big?2.9:2.15,sp=min(H-1.9-R,big?7.4:7.9),y=vF.y;
  float ar=y>sp?length(vec2(ax,y-sp))-R:abs(ax)-R;float in0=LN(ar)*step(.55,y);vec3 pal=vec3(.6,.5,.35)*(.86+.24*st),br=vec3(.27,.185,.115)*(.8+.4*st);
  wall=mix(pal,br,LN(max(abs(ax)-b2*.5+.75,-y+1.2))*step(y,H-1.7)*.75);wall=mix(wall,pal*1.12,LN(abs(ar-.24)-.2)*step(1.2,y));wall=mix(wall,pal*1.05,LN(abs(b2*.5-abs(ax))-.42));wall*=1.-.35*LN(abs(b2*.5-abs(ax)-.44)-.03)*fade;
  wall=mix(wall,pal*1.1,step(H-1.65,y));wall*=1.-.45*LN(abs(y-H+1.62)-.05);float dn=step(abs(H-y-1.2),.17)*step(fract(vF.x/.5),.55);wall*=1.-.4*step(abs(H-y-1.2),.17)*(1.-dn)*fade;wall=mix(wall,vec3(.14,.115,.09)*(.8+.4*st),step(y,1.)*.85);
  float mx2=abs(fract(ax/1.05+.5)-.5)*1.05-.035,my=min(abs(y-3.5)-.07,min(abs(y-6.6)-.04,abs(y-sp)-.05));float mu=max(LN(mx2),LN(my));vec3 gc=vec3(.05,.055,.06)+vec3(.12,.09,.05)*step(y,3.4)*vn(vF.xy*vec2(.9,.6)+ib*7.);float sill2=step(3.6,y)*step(y,4.6);gc=mix(gc,vec3(.09,.08,.07),mu);gc=mix(gc,br*1.2,sill2);
  wall=mix(wall,gc,in0);gx=in0*(1.-mu)*(1.-sill2);wall*=1.-.45*in0*smoothstep(.4,0.,-ar)*fade;}
 else if(k==15){/* halls of the old factories: concrete panels, piers and a strip of windows under the roof, or bare sheet */if(sd<.5){float pp=abs(fract(vF.x/6.)-.5)*6.;wall*=1.+.1*LN(2.72-pp);wall*=1.-.35*LN(abs(pp-2.7)-.025)*fade;wall*=1.-.3*LN(abs(fract(vF.y/1.2)-.02)*1.2-.012)*fade;float wy=H-2.1,in0=LN(max(abs(vF.y-wy)-.75,pp-2.55))*step(4.,H);vec2 w2=vec2(vF.x/.95,(vF.y-wy)/.75);float mu=max(LN(abs(fract(w2.x)-.5)*-.95+.445),LN(abs(fract(w2.y)-.5)*-.75+.345));float br=h21(floor(w2)+sd);vec3 gc=mix(vec3(.07,.08,.085),vec3(.3,.3,.27),step(.72,br));wall=mix(wall,mix(gc,vec3(.2,.19,.17),mu*fade),in0);gx=in0*(1.-mu)*step(br,.72);wall=mix(wall,wall*vec3(.72,.62,.52),smoothstep(.52,.75,fbm(vec2(vF.x*.3,vF.y*.15)+sd*70.))*.6);}
  else{float r=fract(vF.x/.25);wall*=.86+.2*smoothstep(.1,.35,r)*fade;wall*=1.-.25*LN(abs(fract(vF.y/3.)-.01)*3.-.02);}}
 else if(k==16){/* five towers in their concrete: slabs, columns, dark floors, blocks laid in where the masons have been */float fy=(vF.y-.7)/fh,fl2=floor(fy),yy=fract(fy)*fh;vec2 ci2=vec2(floor(vF.x/3.6),fl2);float cx2=abs(fract(vF.x/3.6)-.5)*3.6,sl2=max(LN(yy-.24),LN(1.62-cx2));vec3 co=vec3(.4,.39,.365)*(.75+.45*st);float hh=h21(ci2+sd*9.),up=vF.y/H;vec2 bq=vec2(vF.x/.6,vF.y/.2);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);vec3 bl=(hh>.45?vec3(.42,.41,.39):vec3(.4,.2,.12))*(.85+.25*h21(floor(bq)));bl*=1.-.3*max(step(bf.x,.05),step(bf.y,.1))*fade;
  bool laid=hh>up*1.15-.1;float wi=LN(max(cx2-1.05,abs(yy-1.75)-.75));vec3 in1=vec3(.028,.027,.026)*(1.+1.5*vn(vF.xy*.7));in1=mix(in1,vec3(.1,.095,.085),LN(yy-.95)*.0);wall=mix(laid?mix(bl,in1,wi):in1,co,sl2);wall*=1.-.25*smoothstep(.5,.24,yy)*step(.24,yy);if(!laid)wall=mix(wall,vec3(.5,.28,.06),LN(abs(abs(yy-.85)-.25)-.025)*step(.3,h21(ci2+2.)));}
 if(k<14&&k!=11&&k!=12)wall=mix(wall,pale*.9,sl);wall*=1.-.35*ok*LN(BX(c+vec2(0.,hs.y+.125),vec2(hs.x+.07,.03)))*step(.5,sl+float(k!=5&&k!=12));
 float hp=k==9?.35:.62;vec3 pc=k==6?vec3(.2,.17,.15):k==13?mix(vec3(.2,.2,.2),vec3(.12,.2,.26),step(.6,sd)):k==1?mix(vec3(.23,.22,.21),base*.5,.4):vec3(.23,.22,.21);
 if(k<14)wall=mix(wall,pc*(.72+.5*fbm(vF.xy*vec2(1.3,2.)+sd*20.)),LN(vF.y-hp));wall*=1.+.25*LN(abs(vF.y-hp+.03)-.03)*fade;wall*=1.-.32*smoothstep(.22,0.,abs(vF.y-hp-.02))*step(hp,vF.y)*.6;
 /* runs of dirt from the roof, dust of the yard on the foot of the wall */wall*=1.-.17*smoothstep(.5,.78,vn(vec2(vF.x*1.7+sd*70.,vF.y*.06)))*smoothstep(0.,H,vF.y+H*.25);if(vF.y<1.7)wall=mix(wall,vec3(.33,.285,.225)*(.8+.4*st),.45*smoothstep(1.7,0.,vF.y)*(.3+.7*vn(vec2(vF.x*.8+sd*31.,vF.y*.9))));
 wall*=1.-.3*smoothstep(.5,0.,vF.y);
 if(k==3&&st0<1.5)wall*=1.-.16*smoothstep(.57,.81,vn(vec2(vF.x*5.,vF.y*.32)))*smoothstep(1.6,H,vF.y);
 if(aged||(!rule&&sd>.955&&(k==6||k==7||k==13))){/* rain from the eaves, damp from the ground, patches of newer plaster */float ru=smoothstep(.42,.8,vn(vec2(vF.x*1.1+sd*40.,vF.y*.16)))*smoothstep(.2,.9,vn(vec2(vF.x*6.3,vF.y*.4+7.)));wall*=1.-.3*ru*(1.-.5*smoothstep(0.,H,H-vF.y));wall=mix(wall,wall*vec3(1.12,1.1,1.07),.6*smoothstep(.6,.64,vn(vF.xy*vec2(.33,.55)+sd*13.)));float dp=smoothstep(1.9,.2,vF.y+.9*(vn(vec2(vF.x*.9,3.))-.5));wall=mix(wall,wall*vec3(.56,.53,.48),dp*.75);}
${WEAR_MAIN}
 /* the small openings of the cellar */if(k<3||k==10){float vt=LN(BX(vec2(f.x-bw*.5,vF.y-.36),vec2(.28,.12)))*step(.35,h21(vec2(id.x,sd*77.)))*step(0.,g.x)*step(g.x,nb)*(blind?0.:1.);wall=mix(wall,vec3(.02),vt*fade);}
 bool cu=k!=3&&k!=5&&k!=9&&k<14;
 float curt=cu?step(.42,rs)*step(ci.x*sign(rs-.7),hs.x*(.1+.8*fract(rs*9.))):0.;
 vec3 room=mix(vec3(.02,.023,.027),vec3(.3,.275,.24)*(.55+.6*fract(rs*17.))*(.8+.2*sin(ci.x*42.)),curt*.7);
 if(k==5)room=vec3(.022,.035,.045)*(.8+.6*rs);
 if(k==3||k==9)room=mix(vec3(.05,.045,.04),vec3(.22,.18,.13),vn(ci*vec2(2.3,1.4)+id*7.)*.7);
 vec3 frame=vec3(.72,.72,.7);if(oldw)frame=rs>.6?vec3(.21,.13,.08):rs>.3?vec3(.42,.44,.42):vec3(.12,.22,.28);if(k==1&&sd<.25)frame=vec3(.17,.1,.06);if(k==5)frame=vec3(.2,.21,.22);if(k==3||k==7||k==11)frame=vec3(.12,.12,.125);if(k==12)frame=sd<.4?vec3(.36,.37,.37):vec3(.13,.12,.11);if(k==9)frame=vec3(.5,.52,.5);
 if(k==1&&st0>2.5&&id.y<.5)room=mix(room,vec3(.065,.086,.099),.52);
 if(pr&&arch){/* white fanlight, three spokes and a small concentric arch */
  vec2 p=vec2(c.x,c.y-hs.y+hs.x);
  float rim=max(length(vec2(p.x,max(p.y,0.)))-hs.x,-c.y-hs.y);
  float bars=min(abs(p.x)-.043,abs(p.y)-.048);
  if(p.y>0.)bars=min(bars,min(abs(abs(p.x)-p.y)*.707,abs(length(p)-hs.x*.46))-.027);
  fr=LN(min(-rim-.075,bars));inner=1.;frame=vec3(.82,.81,.76);room=vec3(.113,.125,.134)*(.86+.26*rs);
 }
 float gl0=inner*(1.-fr);
 /* bars on the ground floor: a fan from the corner, or a plain grid */if((k<3||k==8||k==10||k==13)&&id.y<.5&&!stair&&!pr&&rw>.3&&rw<.95){vec2 u=c+hs;float b;if(rs<.55){float an=atan(u.y,u.x)*8./1.5708,ra=length(u);b=min(abs(fract(an+.5)-.5)*ra*.196,min(abs(ra-ww*.33),abs(ra-ww*.72)))-.012;}else{b=min(abs(fract(u.x/.14)-.5)*.14,abs(fract(u.y/.5)-.5)*.5)-.01;}
  float bb=win*LN(b);bb=mix(.22*win,bb,fade);frame=mix(frame,rs<.3?vec3(.55):vec3(.05),bb);fr=max(fr,bb);inner=max(inner,bb);}
 vec3 wcol=mix(wall*(uRel>.5?.76-(.08+.26*shd)*rT:.5),mix(room,frame,fr),inner);if(k!=5)wcol*=1.-inner*((uRel>.5?.3+.15*shd:.45)*smoothstep(.35,0.,hs.y-ci.y)+.2*shd*smoothstep(.14,0.,hs.x-abs(ci.x)));
 vec3 avg=mix(wall,vec3(.085,.095,.105),clamp(ok*rowOf(g.x,min(1.,(k==0?1.55:k==2?1.7:k==10?1.85:k==11?1.8:pr&&!mid?ww*2.:ww)/bw),px.x/bw)*rowOf(g.y+.5-(sill+wh*.5)/fh,wh/fh,px.y/fh),0.,1.));diffuseColor.rgb=mix(avg,mix(wall,wcol,win),fade);
 vGlass=win*inner*(1.-fr)*fade;vLit=step(1.-max(.018,uWx[2].w),fract(rs*23.))*vGlass;
 if(uWx[2].w>0.){vLit*=mix(.72,.30+.75*fract(rs*57.),fade);vTone=mix(.5,fract(rs*71.),fade);}
 float far1=(1.-fade)*ok*uWx[2].w;if(far1>.002)vLit=max(vLit,far1*farLit(g,px/vec2(bw,fh),sd,uWx[2].w)/max(uWx[2].w,.05)*min(1.,uWx[2].w*2.));if(k>13){vGlass=gx*fade;vLit=gx*uWx[2].w*(k==14?.8:.12)*step(.25,h21(floor(vF.xy/vec2(2.1,3.3))));}
`;
/** relief and wear of the walls: 1 = on, 0 = off (setting 'low') */
export const relief={value:1};
export function facadeMat(){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,normalMap:tex('Plaster001_NormalGL',false,.4)});m.normalScale.set(.35,.35);/* view.js finds the material by the beginning of this name */m.customProgramCacheKey=()=>'facade2x';
 m.onBeforeCompile=s=>{s.uniforms.uRel=relief;s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 attribute vec4 aF;attribute vec4 aK;attribute vec4 aD;varying vec4 vF;flat varying vec4 vK,vD;varying vec3 vVT,vWN;flat varying vec3 vC;
 float cor(vec2 p){p=floor(p*2.+.31);return fract(sin(dot(p,vec2(12.9898,78.233)))*4375.85);}`).replace('#include <project_vertex>',`#include <project_vertex>
 vF=aF;vK=aK;vD=aD;{vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;vec3 V=cameraPosition-wp;vec3 N=normal;vec3 TT=vec3(N.z,0.,-N.x);vVT=vec3(-dot(V,TT),-V.y,dot(V,N));vWN=N;/* the two corners of the wall, the same number on both walls that meet there */vec2 tt=normalize(vec2(N.z,-N.x)+1e-6);vC=vec3(cor(position.xz-tt*aF.x),cor(position.xz+tt*(aF.z-aF.x)),fract(sin(floor(aF.z*7.)*3.7+aK.z*91.)*437.5));}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec4 vF;flat varying vec4 vK,vD;varying vec3 vVT,vWN;flat varying vec3 vC;uniform float uRel;float vTone=.5;float vGlass=0.,vLit=0.,gx=0.;const float BT[${BAY.length}]=float[${BAY.length}](${BAY.map(v=>v.toFixed(3)).join()});`+NOISE+ROWS+WEAR).replace('#include <color_fragment>','#include <color_fragment>\n{'+FACADE+'}')
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness-wGl,.06,vGlass);').replace('#include <metalnessmap_fragment>','float metalnessFactor=0.;')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+WEAR_NORMAL)
 .replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace('getSunLightInfo( sunLight, directLight );','getSunLightInfo( sunLight, directLight );directLight.color*=rSun;'))
 .replace('#include <emissivemap_fragment>',`{
  vec3 bulb=uWx[2].w>0.?(vTone<.26?vec3(1.,.55,.22):vTone<.72?vec3(1.,.70,.40):vec3(.95,.85,.68))
   :mix(vec3(1.,.62,.28),vec3(.95,.86,.7),step(.7,fract(vK.z*41.+floor(vF.y/3.)*.37)));
  totalEmissiveRadiance+=bulb*vLit*mix(.3,.34,uWx[2].w);}`)
 .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(.16),vGlass);')};return m}
