// Zone circus, Abai avenue at Baitursynov street: a tower of blue-green glass on a base of three storeys. Outlines, 13 and 3 storeys: OpenStreetMap; the storeys could not be counted down to the ground, trees stand before them. Looks from KartaView of 6 September and 12 November 2022 and 1 May 2023
// (drives 6046249/483-491, 6330713/32-34, 7187977/137-143) and a picture of 15 April 2026 on Wikimedia Commons (Baitursynov street), only looked at. Seen: north, west and east side; the south side stands on no picture and is plain glass. Tools: tall-kit.js.
import {C,frame,rect,vol,pen,OUT} from './tall-kit.js';
const W=frame([-2024.9,1992.3],[-2049.65,1994.55],25.7),TEAL='#6d9dab',METAL='#8b9099',H=42,{A,B}=W;
export const houses=[[-2036.1,2006.2,{gone:true}],[-2036.1,2006.2,{gone:true}]];
export const build=[vol(W,rect(-A,A,-B,B),H,13,12,TEAL,{sd:.3,far:{k:12,lv:13,h:H,wall:TEAL}}),vol(W,rect(-A-OUT,-A+1,-1.7,1.7),H-1.4,12,4,'#565b61'),vol(W,rect(-A+.2,-A+9,-5,5),H+3.4,14,4,METAL),
 // the base goes round three sides, with a round corner to the crossing
 {ring:[-2024.8,1991.9,-2017,1991.6,-2018,1979.95,-2053,1982.95,-2057.3,1984.1,-2060.2,1987.4,-2060.6,1991.5,-2056.8,2029.45,-2021.85,2026.5,-2022.4,2018.1],kind:4,lv:3,h:11.4,k:12,sd:.3,wall:METAL,shape:0,one:W.c.map(v=>+v.toFixed(2)).join()}];
const GLASS=[.1,.245,.295],LIGHT=[.17,.335,.38],TIN=C(METAL),DEEP=[.055,.06,.066],BAR=[.17,.21,.225];
export function draw(kit){const K=pen(kit,W);if(!K)return;const{S,Q,dir}=K,fh=(H-1)/13;
 // glass over the whole wall, one storey high; two paler strips on every side as on the pictures; thin bars between the panes instead of the white frames of plastic windows
 for(let i=0;i<4;i++){const d=i%2?A:B,L=i%2?B:A,F=K.side(i,d),n=9,m=i<2?3:0,x=u=>-L+.05+(2*L-.1)*u/n,y=l=>.35+l*fh,notch=k=>i===3&&k===4;for(let l=m;l<13;l++)for(let k=0;k<n;k++)if(!notch(k))F.G(x(k),x(k+1),y(l),y(l+1),.26,k===2||k===6?LIGHT:GLASS,false,.16);
  for(let k=0;k<n*2;k++)if(!notch(k>>1))F.R(S.met,x(k/2)-.035,x(k/2)+.035,y(m),H-.9,.29,BAR);for(let l=m;l<13;l++)for(const e of[0,.45]){const h=y(l)+e*fh;if(i===3){F.R(S.met,-L,x(4),h-.03,h+.03,.285,BAR);F.R(S.met,x(5),L,h-.03,h+.03,.285,BAR)}else F.R(S.met,-L,L,h-.03,h+.03,.285,BAR)}
  F.B(S.met,-L-.3,L+.3,H-.9,H+1.1,.42,TIN,false)}
 // the notch in the east side with its open floors, the fin like a sail over the south corner
 const E=K.side(3,A);E.R(S.met,-1.43,1.43,1,H-.9,.27,DEEP);for(let l=1;l<13;l++)E.B(S.met,-1.43,1.43,.7+l*fh-.3,.7+l*fh+.8,.36,[.33,.345,.36],false);
 const sail=t=>H+1+4.6*(1-t)**1.6;for(let k=0;k<5;k++){const b0=-B+9*k/5,b1=-B+9*(k+1)/5,f=o=>[[-A-o,b0,H+.9],[-A-o,b1,H+.9],[-A-o,b1,sail((k+1)/5)],[-A-o,b0,sail(k/5)]];Q(S.met,f(.4),dir(-1,0),TIN);Q(S.met,f(.1),dir(1,0),TIN.map(v=>v*.8));Q(S.met,[[-A-.4,b0,sail(k/5)],[-A-.4,b1,sail((k+1)/5)],[-A-.1,b1,sail((k+1)/5)],[-A-.1,b0,sail(k/5)]],dir(0,.3,1),TIN)}
 // the base: glass in the two upper storeys between the metal bands, on the sides to the streets
 const R=build.at(-1).ring,g=(11.4-1)/3;for(let e=3;e<8;e++){const a=[R[e*2-2],R[e*2-1]],b=[R[e*2],R[e*2+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l,o=(a[0]+b[0])/2,z=(a[1]+b[1])/2,s=(o+nx-W.c[0])**2+(z+nz-W.c[1])**2>(o-W.c[0])**2+(z-W.c[1])**2?1:-1,N=[nx*s,0,nz*s],n=Math.max(1,Math.round(l/3)),v=(t,h)=>{const q=[a[0]+(b[0]-a[0])*t+N[0]*.24-kit.X,a[1]+(b[1]-a[1])*t+N[2]*.24-kit.Z];return[q[0],K.H.y(q[0],q[1],h),q[1]]};
  for(let k=0;k<n;k++)for(const f of[1,2]){const h=.7+f*g+.35,c=GLASS.map(q=>q*(.6+.25*K.hash(a[0]+k*7,a[1]+f,95)));K.quad(S.gl,v(k/n,h),v((k+1)/n,h),v((k+1)/n,h+2.3),v(k/n,h+2.3),N,c)}}}
