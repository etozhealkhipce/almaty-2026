// Abylai Khan at Makataev, no. 53. Outline, storeys and paths: OpenStreetMap. Street elevations and the staggered fins: Renco, Abylai Khan Plaza; entrance: Commons, Mercure Almaty City Center.jpg.
import {C,tools} from './republic-parts.js';
const X=-1080,Z=-585,H=34,BRASS=C('#ba935a'),LIGHT=C('#ddc597'),DARK=C('#343d49'),SILL=C('#cdd3dc'),GLASS=[.022,.035,.048];
export const houses=[[X,Z,{kind:4,lv:11,h:H,k:5,sd:.4,shape:0,wall:'#53616b'}]];
// The two walks meet in a paved fan in front of the glass corner, inside the rows of trees.
export const inlay=[[2,[[-1090,-552],[-1082,-558],[-1068,-574],[-1062,-574],[-1058.6,-552.5],[-1065,-545.6],[-1088,-544.5]]]];
const P=[[-1166.8,-543.45],[-1083.6,-551.5],[-1077.3,-554.7],[-1071.95,-559.4],[-1067.45,-570.85],[-1065.45,-571.05],[-1071.25,-629.05]];
export function draw(kit){const{S,here}=kit;if(!here(X,Z))return;
 const{wall,quad}=tools(kit),side=i=>wall(X,Z,...P[i],...P[i+1]);
 // Follow the floor plane even along the uphill wing. A projecting band has a soffit and a lid, but no hidden back.
 function band(W,a,b,y,h,d,c){const p=(u,v,o)=>W.pt(u,v,o),f=y+h;
  W.G(a,b,y,f,c,d,S.trim);
  for(const v of [y,f])quad(S.trim,p(a,v,0),p(b,v,0),p(b,v,d),p(a,v,d),[0,v===y?-1:1,0],c)}
 for(const i of [0,5]){const W=side(i);if(!W)continue;const L=W.L,n=i?8:12,w=L/n,m=w*(i?5:6),a=i?w:0,b=i?L:L-w;
  band(W,-.4,L+.4,34.35,.42,2.4,BRASS);band(W,0,L,3.8,.4,2.6,DARK);
  W.B(S.trim,i?.25:L-.25,17.2,.42,1.05,35,1.32,BRASS);
  // Seven white ledges interrupted by a narrow bronze ladder. The top two floors sit behind tall fins.
  for(let j=0;j<7;j++)for(const [l,r] of [[a,m-1.42],[m+1.42,b]])band(W,l,r,8+j*3.25,.48,.68,SILL);
  for(const u of [m-1.42,m+1.42])W.B(S.met,u,16,.47,.22,24,.82,BRASS);
  for(let j=0;j<22;j++)W.G(m-1.42,m+1.42,5+j,5.1+j,LIGHT,.7,S.met);
  for(let j=1;j<n;j++)W.B(S.met,j*w,30.95,.49,.19,7.05,.89,BRASS);
 }
 // Three chords of the glazed corner. Short alternating lengths of pale and bronze metal over dark glazing.
 for(let i=1;i<=3;i++){const W=side(i);if(!W)continue;const L=W.L,n=i===3?4:2;
  W.G(-.08,L+.08,-.4,H+.4,GLASS,.2);band(W,-.5,L+.5,3.8,.48,1.7,DARK);band(W,-.3,L+.3,34.3,.46,1.1,BRASS);
  for(let j=0;j<n;j++){const u=j*L/n;W.B(S.met,u,17,.24,.14,34.6,.24,DARK);
   for(let k=0;k<32;k++){const y=6.2+k*.8,t=(i+j+k)%3;W.G(j?u:-.12,u+L/n+(j===n-1?.12:0),y,y+(t?.13:.24),t===0?LIGHT:t===1?BRASS:DARK,.43,S.met)}}
  if(i===2)for(const u of [1,L-1])W.B(S.trim,u,1.7,.3,.58,4.2,.62,SILL);
 }
}
