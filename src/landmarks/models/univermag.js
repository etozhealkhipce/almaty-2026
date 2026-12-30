// The department store on the Arbat: the stone house of 1961 to the west (four rows of windows, medallions, a heavy cornice) and the new block along the pedestrian street, dark glass, light panels and brown slats.
import {mat,rect,grow} from '../kit.js';import {GL,PVC,DARKF,CONC,vents} from '../parts.js';
const{round,max}=Math;
const ST=mat('travertine','#77725c'),ST2=mat('travertine','#69644f'),PAN=mat('panel','#d8d9d6'),SL=mat('metal','#7a5236','solid',.2),DK=mat('metal','#2b2e31','solid',.35),LV=mat('metal','#b4bab8','solid',.45),TL=mat('metal','#5f9a98','solid',.4),DG=mat('plaster','#1d2a33','glass'),SH=mat('plaster','#5b4a3a','glass'),RD=mat('metal','#b5312b','solid',.25),ROOF=mat('bitumen','#7d7b76'),GR=mat('granite','#5d5a56'),SCR=mat('plaster','#e9e4d8');
// letters of strokes on a field 4 by 6
const ABC={У:[[0,6,2,2.6],[4,6,1,0],[1,0,0,0]],Н:[[0,0,0,6],[4,0,4,6],[0,3,4,3]],И:[[0,6,0,0],[0,0,4,6],[4,6,4,0]],В:[[0,0,0,6],[0,6,3.2,5.4],[3.2,5.4,3.2,3.6],[3.2,3.6,0,3.1],[3.2,3.6,4,2.4],[4,2.4,3.6,.4],[3.6,.4,0,0]],Е:[[0,0,0,6],[0,6,4,6],[0,3,3.2,3],[0,0,4,0]],Р:[[0,0,0,6],[0,6,3.6,5.6],[3.6,5.6,3.6,3.2],[3.6,3.2,0,2.8]],М:[[0,0,0,6],[0,6,2,2],[2,2,4,6],[4,6,4,0]],А:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],Г:[[0,0,0,6],[0,6,4,6]]};
const word=(K,m,t,x,y,h,z,r)=>{const u=h/6;for(const c of t){for(const s of ABC[c]||[])K.bar(m,[x+s[0]*u,y+s[1]*u,z],[x+s[2]*u,y+s[3]*u,z],r,4);x+=u*5.6}};
export function univermag(K){K.at(0,0,0,.1027,()=>{const X=48.3,Z=37.1,Xi=-29,Zi=23.6,H=19.4,T=24.6;
 // ================= the stone house
 const B=rect(-X,-Z,Xi,Zi);K.prism(GR,grow(B,.18),-4,.7);K.flat(ROOF,B,H-.2);
 const front=(A,C,bays,end)=>K.on(A,C,0,l=>{const w=(l-end*2)/bays;
  for(let i=0;i<=bays;i++){const x=end+i*w;K.box(ST,max(.02,x-.62),.7,0,Math.min(l-.02,x+.62),15.2,.28,'k')}
  if(K.q)for(let i=0;i<bays;i++)for(const s of[.24,.76]){const x=end+(i+s)*w;K.cb(ST2,x,10.75,.05,1.3,1,.12);K.at(x,11.25,.12,0,()=>{for(const r of[.42,.3])for(let k=0;k<12;k++){const a=k*Math.PI/6,b=a+Math.PI/6;K.bar(ST2,[Math.cos(a)*r,Math.sin(a)*r,0],[Math.cos(b)*r,Math.sin(b)*r,0],.045,4)}for(const e of[-1,1])K.ball(ST2,e*.68,0,0,.16,6)})}
  // belts, the cornice in three steps, a railing on the roof
  K.box(ST2,0,4.6,0,l,5.1,.12,'k');K.box(ST2,0,15.2,0,l,15.45,.35,'k');K.box(ST,0,15.45,0,l,15.75,.22,'k');K.box(ST2,0,18.5,0,l,18.8,.35,'k');K.box(ST,0,18.8,0,l,19.1,.8,'k');K.box(DK,-.9,19.1,-.4,l+.9,19.4,1.05,'k');
  if(K.q){for(let x=0;x<l;x+=1.6)K.bar(DK,[x,19.4,.3],[x,20.3,.3],.02,3);for(const y of[19.85,20.3])K.bar(DK,[0,y,.3],[l,y,.3],.02,3)}});
 const holesFor=(l,bays,end)=>{const holes=[],w=(l-end*2)/bays;for(let i=0;i<bays;i++){const x0=end+i*w+.95,ww=w-1.9,g=.95,p=(ww-g)/2;for(const k of[0,1]){const x=x0+k*(p+g);holes.push({x,y:3.75,w:p,h:3.5,d:.45,st:{m:DARKF,g:SH,cols:2,rows:[.8]}},{x,y:8.9,w:p,h:4.4,d:.45,st:{m:DARKF,g:GL,cols:2,rows:[.78]}})}const q=(ww-1.65)/4;for(let k=0;k<4;k++){const x=x0+k*(q+.55);holes.push({x,y:15,w:q,h:2.9,d:.4,st:{m:DARKF,g:SH,cols:1}},{x:x+q*.09,y:19.05,w:q*.82,h:1.75,d:.3,st:{m:PVC,g:GL,cols:1}})}}return holes};
 const face=(A,C,bays,end)=>{const l=Math.hypot(A[0]-C[0],A[1]-C[1]);K.wall(ST,A,C,-3,H,holesFor(l,bays,end));front(A,C,bays,end)};
 face([-X,Zi],[-X,-Z],6,2.6);face([-X,-Z],[Xi,-Z],2,.9);K.wall(ST,[Xi,Zi],[-X,Zi],-3,H,[]);
 // the sign on a frame over the cornice
 K.at(-X+1.2,0,-16,-Math.PI/2,()=>{for(let x=-7;x<=7;x+=2)K.bar(DK,[x,H,-1.6],[x,H+3.6,0],.05,4);K.box(RD,-8,H+1,-.12,8,H+4.2,0,'');word(K,SCR,'УНИВЕРМАГ',-7.1,H+1.55,1.75,.08,.13)});
 // ================= the new block: the body, then each front
 const M=rect(Xi,-Z,X,Z-1.2);K.prism(PAN,M,-3,T,{top:ROOF});K.prism(PAN,rect(-X+.6,Zi,Xi,Z-1.2),-3,T,{top:ROOF});K.prism(PAN,rect(X,-24,63.3,Z-1.2),-3,16.5,{top:ROOF});
 /** the crown of the block: a dark line, light panels and brown slats by turns */
 const crown=(l,y0,y1,z,o=0)=>{let x=0,i=o;while(x<l-.1){const e=Math.min(l,x+[13.5,5.2,17,6.4,11,8.2][i%6]);if(i%2){K.box(DK,x,y0,z-.3,e,y1,z-.05,'k');if(K.q)for(let y=y0+.08;y<y1;y+=.26)K.box(SL,x,y,z-.05,e,y+.15,z+.09,'k')}else{K.box(PAN,x,y0,z-.3,e,y1,z,'k');if(K.q)for(let u=x+1.35;u<e-.3;u+=1.35)K.box(DK,u-.015,y0,z,u+.015,y1,z+.004,'kblr')}x=e;i++}K.box(DK,0,y1,z-.5,l,y1+.3,z+.25,'');K.box(DK,0,y0-.3,z-.5,l,y0,z+.3,'')};
 // Keep the curtain wall above the glass shader's tint threshold; the roof lantern stays dark.
 const pane=mat('plaster','#506572','glass');
 const glass=(x0,x1,y0,y1,z)=>{K.quad(pane,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);if(K.q){const n=max(1,round((x1-x0)/1.5));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;K.box(DK,x-.04,y0,z,x+.04,y1,z+.12,'k')}for(let y=y0;y<=y1+.01;y+=(y1-y0)/max(1,round((y1-y0)/2.1)))K.box(DK,x0,y-.04,z,x1,y+.04,z+.09,'k')}};
 const slats=(m,x0,x1,y0,y1,z)=>{K.quad(DK,[x0,y0,z-.1],[x1,y0,z-.1],[x1,y1,z-.1],[x0,y1,z-.1]);for(let y=y0;y<y1-.1;y+=K.q?.42:1.6)K.box(m,x0,y,z-.1,x1,y+(K.q?.27:1.2),z+.14,'k')};
 K.on([X+15,Z],[-X+.6,Z],0,l=>{const L=l-15;// the pedestrian street: a deep ground floor under a dark band, doors, awnings
  glass(0,l,.1,4.3,-1.1);K.box(DK,0,4.3,-1.3,l,5.5,.35,'');for(let x=6;x<l;x+=8.4)K.box(DK,x-.3,-.5,-1.1,x+.3,4.3,-.2,'k');for(const x of[17,46,79,100]){K.box(DK,x-2.6,3.3,-.2,x+2.6,3.5,2.2,'');K.sash(x-2,.1,4,3.1,-.95,{m:LV,g:GL,cols:4,door:true,fw:.07})}
  // floors 2 to 4: glass at the corner, a blank picture field in a dark frame on light slats, blue-green slats, a dark lattice, slats again
  glass(0,14,5.5,18.6,0);slats(LV,14,49,5.5,18.6,0);K.box(DK,17,7,0,45,17.4,.5,'k');K.box(SCR,17.7,7.7,.4,44.3,16.7,.53,'k');word(K,RD,'УНИВЕРМАГ',19.25,11.6,2.8,.6,.12);for(const y of[7.7,16.5])K.box(RD,17.7,y,.4,44.3,y+.2,.58,'k');slats(TL,49,60,5.5,18.6,0);
  K.box(DK,60,5.5,-1,76,18.6,-.6,'k');glass(60.5,75.5,6,18.2,-.55);if(K.q)for(let i=0;i<9;i++){K.box(DK,60+i*2-.09,5.5,-.6,60+i*2+.09,18.6,.32,'k');K.box(SL,60,6+i*1.45,-.1,76,6.14+i*1.45,.3,'k')}
  slats(TL,76,82,5.5,18.6,0);glass(82,L,5.5,18.6,0);crown(L,18.9,T,.12);
  // the lower house at the eastern end
  glass(L+.6,l,5.5,12.4,0);K.box(PAN,L,12.4,-1.2,l,16.5,.1,'k');slats(SL,L+1.5,l-1.5,13,15.8,.12);
  K.at(L-22,0,-.4,0,()=>{for(let x=0;x<=15;x+=2.5)K.bar(DK,[x,T,-.8],[x,T+2.6,0],.05,4);word(K,RD,'УНИВЕРМАГ',0,T+.7,2,.05,.17)})});
 K.on([-X+.6,Z],[-X+.6,Zi],0,l=>{glass(0,l,0,18.6,.05);crown(l,18.9,T,.15,2)});
 K.on([X,-24],[X,-Z],0,l=>{slats(LV,0,l,5.5,18.6,.05);crown(l,18.9,T,.15,1)});K.on([X,Z],[X,-24],0,l=>crown(l,18.9,T,.05,1));
 K.on([63.3,Z-1.2],[63.3,-24],0,l=>{glass(2,l-2,.1,4.2,.03);slats(LV,0,l,5,16.4,.05)});
 K.on([Xi,-Z],[X,-Z],0,l=>{for(let k=0;k<4;k++)for(let x=3;x<l-3;x+=6.2)K.sash(x,2+k*4.6,3.6,1.7,.02,{m:DK,g:GL,cols:3,fw:.06});K.box(DK,0,T,-.4,l,T+.3,.2,'');for(const x of[14,38,60]){K.box(DK,x,0,0,x+4,3.6,.1,'k')}});
 // the glass roof lantern and the machines
 K.prism(DG,rect(-6,-8,26,10),T,T+3.2,{top:DG});if(K.q){for(let x=-6;x<=26;x+=2)for(const z of[-8,10])K.box(LV,x-.05,T,z-.08,x+.05,T+3.3,z+.08,'b');vents(K,-24,-32,42,-14,T,12);vents(K,-46,-34,-32,18,H-.2,7)}
 void CONC})}
