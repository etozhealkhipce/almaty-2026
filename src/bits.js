// What hangs on the houses and stands in the yards: balconies, air conditioners, doors, garages, stalls. A box of three to five quads each, the rest is drawn by the shader,
// so a glazed balcony costs 10 triangles instead of 60 and no two are alike.
// uv: x = 256 x (2 x kind + side) + 250 x part of the width, y = 8 x (32 x width in 20 cm + seed 0…31) + metres up. Colour = parapet, door or case.
import * as THREE from 'three';import {NOISE} from './util.js';
export const BIT={glazed:0,open:1,ac:2,door:3,garage:4,loggia:5,long:6,modern:7,baluster:8,stall:9,board:10,sheet:11,brick:12,wood:13,panel:14,slate:15,gate:16,vine:17,shed:18,veranda:19};
/** e: wall as in buildings.js (A start, t along, N out). x = middle along the wall, y = bottom, D = how far it stands out; faces: 1 top, 2 bottom */
export function bit(G,e,x,y,w,h,D,col,kind,seed=0,faces=2,z0=0){const P=(i,j,k)=>[e.A[0]+e.t[0]*(x+i*w/2)+e.N[0]*(z0+k*D),y+j*h,e.A[1]+e.t[1]*(x+i*w/2)+e.N[1]*(z0+k*D)],N=[e.N[0],0,e.N[1]],T=[e.t[0],0,e.t[1]],s=Math.floor(seed*31.99);
 const uv=(side,w)=>{const q=Math.max(1,Math.min(250,Math.round(w*5))),u=256*(2*kind+side),v=8*(32*q+s);return[u,v,u+250,v,u+250,v+h,u,v+h]};
 G.quad(P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1),N,uv(0,w),col);if(D>.06){const f=uv(1,D);G.quad(P(1,0,1),P(1,0,0),P(1,1,0),P(1,1,1),T,f,col);G.quad(P(-1,0,0),P(-1,0,1),P(-1,1,1),P(-1,1,0),T.map(v=>-v),f,col);
  const flat=[0,0,0,0,0,0,0,0].map((_,i)=>i%2?8*(32+s)+.05:256*(2*kind+1)+125);if(faces&1)G.quad(P(-1,1,1),P(1,1,1),P(1,1,0),P(-1,1,0),[0,1,0],flat,col);if(faces&2)G.quad(P(-1,0,0),P(1,0,0),P(1,0,1),P(-1,0,1),[0,-1,0],flat,col)}}
const BITS=`
 float q0=vQ.x;int k=int(q0*.5+.01);bool side=mod(q0,2.)>.5;float s=(vB.x-q0*256.)/250.,z0=vQ.y,y=vB.y-z0*8.,sd=fract(z0/32.),w=floor(z0/32.)*.2,x=s*w;
 vec3 col=diffuseColor.rgb;float cs=vQ.z;vec2 px=vec2(fwidth(vB.x)*w/250.,fwidth(vB.y))+1e-4;px=min(px,vec2(1.));float aa=max(px.x,px.y),fade=smoothstep(.9,.2,aa);
 vec2 par=side?vec2(0.):clamp(vVB.xy/max(.25,vVB.z),-1.5,1.5);
 #define LB(d) (1.-smoothstep(-aa,aa,(d)))
 float e=min(x,w-x),st=vn(vec2(x*.7+sd*50.,y*.4))*.6+.4*vn(vec2(x*5.,y*.7+sd*9.));vec3 conc=vec3(.4,.39,.36)*(.8+.35*st);
 if(k==0||k==1||k==6||k==5||k==7){
  float r=h21(vec2(z0*.137+.3,cs)),ph=k==7?.32:1.08,sx=x,sw=w,sec=0.;
  if(k==6){float n=max(1.,floor(w/3.1+.5));sw=w/n;sec=floor(x/sw);sx=x-sec*sw;r=h21(vec2(z0*.137+sec*3.3,cs));}
  float r2=fract(r*13.7),r3=fract(r*57.1),se=min(sx,sw-sx);bool open=k==1||((k==6||k==5)&&r<.3);
  /* back wall with a door and a window, seen through an open balcony */
  vec2 b=vec2(sx,y)+par*(side?.0:1.05);vec3 back=vec3(.42,.39,.33)*(.55+.2*st);float dr=max(abs(b.x-sw*.3)-.42,b.y-2.2),wi=max(abs(b.x-sw*.3-1.05)-.6,abs(b.y-1.55)-.68);back=mix(back,vec3(.6),LB(min(dr,wi)-.06));back=mix(back,vec3(.03,.035,.04),LB(min(dr,wi)));if(b.y>2.62)back=conc*.35;
  /* washing on a line, a carpet, a cupboard */float cl=step(.45,r3)*step(abs(b.y-1.95),.34)*step(.25,h21(vec2(floor(b.x/.42),r)));vec3 cc=.12+.6*vec3(h21(vec2(floor(b.x/.42),r*3.)),h21(vec2(floor(b.x/.42),r*5.)),h21(vec2(floor(b.x/.42),r*7.)));back=mix(back,cc,cl*step(.06,fract(b.x/.42))*(side?0.:1.));back*=.75;
  if(side)back=vec3(.1,.1,.095);
  /* glazing */
  float pw=k==7?.95:mix(.5,.85,r2);pw=sw/max(1.,floor(sw/pw+.5));bool wood=r2>.8&&k!=7;vec3 fc=k==7?vec3(.09,.09,.095):r2<.8?vec3(.72,.72,.7):r2<.92?vec3(.24,.14,.08):vec3(.3,.36,.38);
  float fr=min(abs(fract(sx/pw+.5)-.5)*pw,se)-(wood?.045:.035);float y1=y-ph;fr=min(fr,min(abs(y1-.02),wood?abs(y1-.95):abs(y1-1.7))-.035);
  float cu=step(.45,h21(vec2(floor(sx/pw),r*31.)));vec3 gla=mix(vec3(.025,.03,.035),vec3(.3,.28,.24)*(.6+.5*fract(r*7.))*(.85+.15*sin(sx*37.)),cu*.55);gla=mix(gla,vec3(.12,.09,.07)*(.6+.8*vn(b*vec2(3.,2.))),step(y1,.6)*.6);
  vec3 up=open?back:mix(gla,fc,LB(fr));float gg=open?0.:(1.-LB(fr))*fade;
  if(open){float pole=LB(se-.03);up=mix(up,vec3(.2),pole);/* a grille */if(k==6&&r3<.4){vec2 u=vec2(sx+y,sx-y)/.22;up=mix(up,vec3(.5),LB(min(abs(fract(u.x)-.5),abs(fract(u.y)-.5))*.16-.008)*.9);}}
  /* parapet */
  vec3 pc=col*(.82+.3*st);float t=floor(r*37.-floor(r*37./5.)*5.);
  if(k==6){/* row of rounded ribs of concrete */float u=fract(x/.27)-.5;float rib=sqrt(max(0.,1.-4.*u*u));pc=vec3(.5,.49,.46)*(.62+.42*mix(.785,rib,fade))*(.8+.3*st);pc*=1.-.5*step(.44,abs(u))*fade;pc=mix(pc,conc*1.25,LB(abs(abs(y-.62)-.46)-.05));}
  else if(k==5){/* earthquake country: white screens with triangles on mosaic */vec2 u=vec2(abs(x-w*.5)/(w*.5),(y-.1)/1.3);bool grn=col.g>col.r;vec3 mos=(grn?col:vec3(.5,.48,.43))*mix(1.,.7+.6*h21(floor(vec2(x,y)*26.)),smoothstep(.04,.012,aa))/* tesserae smaller than a pixel only sparkle */;float tri=u.x-u.y*1.02;pc=mix(mos,vec3(.58,.57,.525)*(.85+.2*st),LB(tri*w*.45));float t2=abs(u.x-(u.y-.3)*1.05)*w*.45-.03;pc=mix(pc,vec3(.33,.32,.3),LB(t2)*step(.32,u.y)*fade*.8);
   pc=mix(pc,vec3(.33,.32,.3),LB(max(u.x-.45,abs(u.y-.9)-.04))*fade);ph=1.4;}
  else if(k==7){pc=vec3(.1,.1,.105);}
  else if(t<1.5){/* profiled sheet */float u=fract(x/.13);pc*=.72+.45*smoothstep(.1,.3,u)*smoothstep(.95,.7,u)*fade+.2*(1.-fade);}
  else if(t<2.5){float u=fract(y/.11);pc=mix(pc,vec3(.62,.6,.55),.55)*(1.-.4*step(.86,u)*fade);}
  else if(t<3.5){float u=fract(x/.1);pc=vec3(.27,.17,.1)*(.7+.5*h21(vec2(floor(x/.1),r)))*(1.-.5*step(.9,u)*fade);}
  else if(open){/* bars */float u=abs(fract(x/.11)-.5)*.11;pc=mix(back*.8,vec3(.12,.16,.15),max(LB(u-.012)*fade,.25*(1.-fade)));pc=mix(pc,vec3(.12,.16,.15),LB(abs(y-1.03)-.03));}
  else pc=mix(pc,pc*.6,LB(abs(max(abs(sx-sw*.5)-sw*.5+.14,abs(y-.62)-.33))-.015)*fade);
  col=mix(pc,up,step(ph,y));gg*=step(ph,y);col=mix(col,conc*1.15,LB(abs(y-ph)-.03));
  if(k!=7)col=mix(col,conc,step(y,.17));else col=mix(col,vec3(.5,.49,.46)*(.85+.2*st),step(y,.3));
  if(k==6)col=mix(col,conc,LB(se-.05)*step(ph,y));
  /* rust and dirt under the slab */col*=1.-.3*smoothstep(.35,.0,y-.17)*step(.17,y)*vn(vec2(x*7.,sd*9.));
  bGl=gg;bLit=gg*step(1.-uWx[2].w,fract(r*23.))*.8;
 }else if(k==2){/* air conditioner */vec2 u=vec2(x-w*.36,y-.26);float d=length(u);col*=.9+.15*st;if(!side){float fan=LB(d-.2);col=mix(col,vec3(.05),fan*.85);col=mix(col,vec3(.35),fan*max(LB(abs(fract(d/.045)-.5)*.045-.006),LB(min(abs(u.x+u.y),abs(u.x-u.y))-.012))*fade);col*=1.-.5*LB(abs(x-w*.78)-.008);}col*=1.-.25*step(y,.05);}
 else if(k==3){/* steel door */float i=max(abs(x-w*.5)-w*.5+.14,abs(y-1.15)-.85);col*=.85+.25*st;col*=1.-.4*LB(abs(i)-.012)*fade;col=mix(col,vec3(.04),LB(max(abs(x-w*.5)-.16,abs(y-1.62)-.14))*step(.5,fract(sd*7.)));col=mix(col,vec3(.5,.49,.45),LB(max(abs(x-w*.86)-.035,abs(y-1.05)-.13)));vec2 u=vec2(x-w*.32,y-1.35);col=mix(col,vec3(.55,.55,.5)*(.8+.4*h21(floor(u*30.))),LB(max(abs(u.x)-.1,abs(u.y)-.14))*step(.3,sd));}
 else if(k==4){/* garage doors: two leaves, ribs, rust, a number */float m=abs(x-w*.5);col*=.7+.45*st;col=mix(col,vec3(.17,.08,.04),smoothstep(.62,.8,vn(vec2(x*2.3,y*1.7)+cs))*.8);col*=1.-.6*LB(m-.015);col*=1.-.35*LB(abs(max(abs(m-w*.25)-w*.25+.13,abs(y-1.12)-.92))-.016)*fade;col*=1.-.3*LB(min(abs(y-.78),abs(y-1.5))-.02)*fade;col=mix(col,vec3(.6),LB(max(abs(x-w*.32)-.14,abs(y-1.72)-.09))*.6);}
 else if(k==8){/* balusters with the shade behind them */float p=.2,u=abs(fract(x/p)-.5)*p,v=(y-.18)/.72;float bl=.045+.03*sin(clamp(v,0.,1.)*6.28-1.2);vec3 sh=vec3(.1,.095,.085);col=mix(sh,col*(.8+.25*st),max(LB(u-bl),max(step(y,.17),step(.9,y))));col=mix(col,diffuseColor.rgb*(.8+.25*st),LB(e-.07));col*=1.-.35*LB(abs(y-.9)-.015);}
 else if(k==9){/* shutter of a container stall */col*=.75+.3*st;float u=fract(y/.09);col*=1.-.3*step(.75,u)*fade;col*=1.-.5*LB(e-.04);}
 else if(k==10){/* board with papers */col*=.8+.3*st;vec2 u=vec2(x/.24,y/.32),i=floor(u),f=fract(u);float pa=step(.3,h21(i+cs))*step(.08,f.x)*step(.08,f.y);col=mix(col,vec3(.62,.6,.5)*(.75+.3*step(.4,fract(f.y*7.)))*mix(vec3(1.),vec3(1.05,.9,.55),step(.7,h21(i+3.))),pa*step(.12,e)*step(.14,y));}
 else if(k>10&&k!=17){y-=.25;/* fences and sheds have a hand of their height in the ground */float dirt=smoothstep(.55,.0,y)*(.5+.5*vn(vec2(x*2.1,sd*31.)));
  if(k==11){/* profiled sheet: painted, zinc, sometimes laid flat, with screws, dents and rust */bool lay=fract(sd*9.7)>.88;float p=fract(sd*5.3)<.6?.2:.11,u=fract((lay?y:x)/p),tn=h21(vec2(floor((lay?y/.9:x/1.12)),cs+z0));vec3 c2=col*(.86+.24*tn);
   float ri=smoothstep(.02,.14,u)*(1.-smoothstep(.5,.62,u));c2*=mix(.93,.66+.5*ri,fade*smoothstep(p*.6,p*.12,aa));float sm=lay?abs(fract(y/.9)-.5)*.9:abs(fract(x/1.12)-.5)*1.12;c2*=1.-.35*(1.-LB(.46-sm))*0.;
   c2*=.8+.35*fbm(vec2(x*.6+sd*40.,y*.8));float ru=smoothstep(.56,.75,fbm(vec2(x*1.7+sd*90.,y*1.1)))*step(.35,fract(sd*3.1));c2=mix(c2,vec3(.2,.095,.045)*(.7+.6*st),ru*.75);
   if(!gl_FrontFacing){/* the yard side shows the frame */c2*=.7;c2=mix(c2,vec3(.13,.12,.11),max(max(LB(abs(y-.5)-.03),LB(abs(y-1.5)-.03)),LB(abs(fract(x/2.5)-.5)*2.5-.035)));}col=c2;}
  else if(k==12){/* brick with piers, or plastered between the piers */float pr=abs(mod(x+1.6,3.2)-1.6),pier=LB(pr-.21);bool pl=fract(sd*7.7)>.62;vec2 q=vec2(x,y)/vec2(.26,.077);q.x+=.5*mod(floor(q.y),2.);vec2 f2=fract(q);float mo=max(step(f2.x,.05),step(f2.y,.15)),b2=smoothstep(.06,.012,aa);
   vec3 br=(pl?vec3(.36,.15,.09):col)*(.84+.3*st);br*=1.-.25*h21(floor(q))*b2;br=mix(br,vec3(.42,.39,.35),mo*.55*b2);vec3 pa=mix(vec3(.6,.57,.5),col,.25)*(.8+.35*st);pa*=1.-.35*smoothstep(.52,.7,fbm(vec2(x*.9+sd*70.,y*1.6)));
   col=pl?mix(pa,br,pier):br;/* a row of bricks on end, shadow beside the piers */if(!pl)col*=1.-.18*LB(abs(y-1.42)-.07)*(1.-pier);col*=1.-.4*smoothstep(.12,.0,pr-.21)*step(.21,pr)*fade;col*=1.+.1*pier;}
  else if(k==13){/* boards, each weathered in its own way */float bw=.11+.05*fract(sd*3.3),i=floor(x/bw),u=fract(x/bw),t=h21(vec2(i,cs+z0));col*=.72+.5*t;col=mix(col,vec3(.23,.2,.17),step(.6,fract(t*7.))*.55);col*=.85+.25*vn(vec2(x*33.,y*1.7+t*9.));col*=1.-.75*step(.86,u)*fade;
   if(y>1.38+.1*fract(t*3.)-.7*step(.965,t)&&fade>.2)discard;if(!gl_FrontFacing)col=mix(col*.8,vec3(.16,.12,.08),max(LB(abs(y-.4)-.05),LB(abs(y-1.2)-.05)));}
  else if(k==14){/* the concrete fence of every depot: slabs with rows of pyramids; or bare cinder block */vec2 q=vec2(mod(x,2.5)-1.25,y);vec3 c2=mix(vec3(.4,.385,.35),col,.6)*(.75+.4*st);if(fract(sd*3.7)<.6){vec2 u=fract(vec2(q.x/.42,(q.y-.2)/.42)+.5)-.5;float in1=LB(abs(q.x)-1.05)*LB(abs(q.y-1.)-.72);float top=u.y>abs(u.x)?1.28:u.y<-abs(u.x)?.62:u.x>0.?.86:1.08;c2*=mix(1.,mix(1.,top,fade),in1);c2*=1.-.35*LB(abs(abs(q.x)-1.12)-.03)*fade;c2*=1.-.7*LB(1.235-abs(q.x))*fade;}
   else{vec2 b=vec2(x/.4,y/.2);b.x+=.5*mod(floor(b.y),2.);vec2 f2=fract(b);c2*=.85+.25*h21(floor(b));c2=mix(c2,vec3(.5,.48,.44)*(.7+.4*st),max(step(f2.x,.07),step(f2.y,.13))*.7*fade);}
   c2=mix(c2,vec3(.2,.18,.15),smoothstep(.6,.8,fbm(vec2(x*2.2,y*.5+sd*60.)))*.5);col=c2;}
  else if(k==15){/* waves of grey slate, overlapping, a corner broken off */float i=floor(x/1.05),u=x-i*1.05,t=h21(vec2(i,z0));col*=.75+.45*t;col*=mix(.9,.72+.4*(.5+.5*cos(u/.15*6.283)),fade*smoothstep(.1,.025,aa));col*=1.-.45*LB(u-.02)*fade;col=mix(col,vec3(.17,.18,.11),smoothstep(.5,.72,fbm(vec2(x*1.4,y*1.9)+sd*30.))*.6);if(y>1.36+.3*t&&fade>.2)discard;if(t>.78&&u+(1.75-y)<.55)discard;}
  else if(k==16){/* gates: two leaves with a frame, ribs or a forged pattern, a plate with the number */float lf=w>2.4?w*.5:w,u=mod(x,lf),ed=min(u,lf-u),tp=1.9;float fr=max(LB(ed-.045),max(LB(abs(y-.16)-.04),LB(abs(y-1.86)-.04)));vec3 c2=col*(.85+.25*st);float ty=fract(sd*6.1);
   if(ty<.45){float r=fract(x/.1);c2*=mix(.95,.8+.35*smoothstep(.1,.4,r)*(1.-smoothstep(.6,.9,r)),fade);}else if(ty<.8){float cr=abs((y-1.01)/.8-(u/lf*2.-1.)*sign(.5-step(lf,x)))*.6;c2*=1.+.35*LB(cr-.03)*fade;c2*=1.-.3*LB(cr-.05)*(1.-LB(cr-.03))*fade;}
   else{vec2 q=vec2(u-lf*.5,y-1.05);float r=length(q);float o=min(min(abs(r-.42),abs(r-.2)),abs(length(vec2(abs(q.x)-.55,abs(q.y)-.48))-.13))-.013;c2=mix(c2,vec3(.42,.33,.12),LB(o)*fade);}
   c2*=1.+.3*fr*fade;c2*=1.-.75*LB(ed-.012);c2=mix(c2,vec3(.2,.1,.05),smoothstep(.55,.75,fbm(vec2(x*1.9,y*1.3)+sd*50.))*.55);c2=mix(c2,vec3(.03),step(y,.07));if(w>2.4){c2=mix(c2,vec3(.05),LB(max(abs(x-w*.5-.12)-.025,abs(y-1.02)-.09)));vec2 q=vec2(x-w*.5+.5,y-1.6);c2=mix(c2,vec3(.03,.09,.3),LB(max(abs(q.x)-.13,abs(q.y)-.085)));c2=mix(c2,vec3(.7),LB(max(abs(abs(q.x)-.04)-.018,abs(q.y)-.045))*fade);}col=c2;}
  else if(k==18){/* shed, summer kitchen: plaster, brick, boards or sheet; a small window and a door */vec3 c2=col*(.8+.35*st);if(cs>24.){c2*=.93+.14*vn(vec2(x,y)*17.);c2*=1.-.3*smoothstep(.5,.7,fbm(vec2(x,y)*1.1+sd*20.));}else{float u=fract(x/.13),t=h21(vec2(floor(x/.13),cs));c2*=.78+.4*t;c2*=1.-.6*step(.9,u)*fade;}
   if(sd<.9&&w>2.1){vec2 d=vec2(x-.75,y-1.);float dr=max(abs(d.x)-.4,abs(d.y)-.98);c2=mix(c2,vec3(.55,.54,.5),LB(dr-.07));c2=mix(c2,(sd<.45?vec3(.07,.17,.24):vec3(.2,.13,.08))*(.8+.3*st),LB(dr));vec2 e2=vec2(x-w+.85,y-1.35);float wi=max(abs(e2.x)-.42,abs(e2.y)-.36);c2=mix(c2,vec3(.6,.6,.57),LB(wi-.06));c2=mix(c2,vec3(.03,.035,.04),LB(wi)*(1.-LB(abs(e2.x)-.02)));}col=c2;}
  else if(k==19){/* veranda: small panes over a boarded parapet */float n=max(1.,floor(w/.62+.5)),pw=w/n,u=abs(fract(x/pw+.5)-.5)*pw;vec3 fc=fract(sd*7.)<.5?vec3(.66,.66,.63):vec3(.08,.2,.3);float g=max(max(LB(u-.03),LB(abs(y-.8)-.05)),max(LB(abs(y-1.5)-.02),step(2.05,y)));vec3 gl2=mix(vec3(.03,.035,.04),vec3(.3,.27,.2)*(.6+.5*h21(vec2(floor(x/pw+.5),z0))),.45*step(.4,h21(vec2(floor(x/pw),cs+z0))));vec3 pp=fc*(.85-.25*step(.9,fract(x/.12))*fade);
   col=mix(mix(gl2,fc,g),pp,step(y,.78))*(.9+.2*st);bGl=(1.-g)*step(.82,y)*step(y,2.05)*fade;bLit=bGl*step(1.-uWx[2].w,h21(vec2(z0,cs)))*.7;if(w>2.6){float dr=max(abs(x-w*.5)-.42,abs(y-.98)-.98);col=mix(col,vec3(.16,.1,.06)*(.8+.4*st),LB(dr)*step(.5,fract(sd*3.)));}}
  if(k!=16&&k!=19)col*=1.-.42*dirt;else col*=1.-.25*dirt;}
 else if(k==17){/* leaves of a vine */vec2 q=vec2(x,y)*5.2;float l=vn(q)*.5+vn(q*2.3+4.)*.35+vn(q*5.+sd*9.)*.25;float edge=y>3.9?.52-.1*vn(vec2(x,y)):.36+.5*smoothstep(.25,.0,y)+.55*smoothstep(.75,1.1,y)+.3*smoothstep(.3,.0,e);if(l<edge)discard;float t=vn(q*2.9+11.);col*=.45+1.5*t;col=mix(col,vec3(.2,.2,.03),step(.78,h21(floor(q*2.)))*.4);if(vn(q*1.3+30.)>.86)col=mix(col,vec3(.05,.02,.07),.8);}
 diffuseColor.rgb=col;
`;
export function bitsMat(){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:2});m.customProgramCacheKey=()=>'bits';
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vB;varying vec3 vVB;flat varying vec3 vQ;').replace('#include <project_vertex>',`#include <project_vertex>
 vB=uv;vQ=vec3(floor(uv.x/256.+1e-3),floor(uv.y/8.+1e-4),floor(dot(color,vec3(61.,37.,17.))*4.));{vec3 V=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz,N=normal,T=vec3(N.z,0.,-N.x);vVB=vec3(-dot(V,T),-V.y,dot(V,N));}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vB;varying vec3 vVB;flat varying vec3 vQ;float bGl=0.,bLit=0.;'+NOISE).replace('#include <color_fragment>','#include <color_fragment>\n{'+BITS+'}')
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.06,bGl);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vec3(1.,.66,.34)*bLit*.3;')
 .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(.16),bGl);')};return m}
