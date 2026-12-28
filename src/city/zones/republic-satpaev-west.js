// Zone republic: Satpaev street from Zheltoksan (x -940) west to the edge of the zone (x -1700). Seven houses that a usable picture proves; the old trees hide the rest.
// Outlines and storeys: OpenStreetMap, edited January to December 2026. Looks, only looked at: KartaView 6046249 (6 September 2022, eastwards); Turan university also from the air (edu-kz.com, no date given); the blue porch of 22v: bes.media (17 February 2025).
// Left as they are: 5a, 9, 16, 18v, 20a and Zheltoksan 177a are on the renewal list of 2026 and no dated picture of the finished walls was found; 3a, 3b, 7a, 9a, 11, 22, 22/2 and Seifullin 546 are hidden by trees or shown too small.
// The street itself was under works in 2026: pavements, lamps and rows of trees stay as the map has them. No lettering, no emblem. Format: README.md here, tools: republic-parts.js.
import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,tools} from './republic-parts.js';import {P} from './kit.js';
const BLIND=(lv,h,wall,o={})=>({lv,h,kind:4,k:15,sd:.2,wall,shape:0,bare:true,...o}),MINT='#c3cfc2',SAND='#c4a878',CONC='#b9bab7',CREAM='#d3c29c',BEIGE='#ddd3b8',TOWER='#c9c8c3';
export const houses=[
 [-1165,2333,BLIND(2,7.6,MINT,{shape:1,roof:'#6d5f55'})],[-1112,2329,BLIND(2,7.4,SAND,{shape:1,roof:'#2e3a37'})],[-1044,2360,BLIND(6,20,CONC,{kind:8})],
 [-1610,2378,P(3,CREAM,.5,{kind:4,h:10.5,shape:1,roof:'#7b7f82'})],[-1525,2370,P(3,CREAM,.4,{kind:4,h:10.5,shape:1,roof:'#75604f'})],
 [-1565,2314,BLIND(2,7.8,BEIGE,{bare:false})],[-1610,2310,{lv:12,h:38.9,kind:3,k:11,sd:.4,wall:TOWER,shape:0}]];

// ---------------------------------------------------------------- the low wall of terracotta with flowers and globes before Turan, on the lawn behind the pavement: x from, x to
const edge=x=>2317.2-(x+1084)*.0878,WALL=[[-1084,-1066],[-1053,-1021]],GLOBE=[-1083,-1077.5,-1072,-1066.8,-1052.4,-1047,-1041.5,-1036,-1030.5,-1025,-1021.6];
export const fences=WALL.map(([a,b])=>({kind:5,h:.6,P:[[a,edge(a)+1.3],[b,edge(b)+1.3]].map(r2)}));
export const trees=WALL.flatMap(([a,b],k)=>Array.from({length:Math.floor((b-a)/1.6)},(_,i)=>{const x=a+1+i*1.6;return[...r2([x,edge(x)+2.3]),+(.7+.14*Math.sin(i*2.3+k)).toFixed(2),4]}));
export const clear=[],build=[],ground=[],lamps=[],cars=[],boards=[],masts=[],inlay=[],lawn=[];

// ---------------------------------------------------------------- the picture
const GREEN=C('#3f5a4c'),BASE=C('#6a3f3a'),RUST=C('#97694d'),TILE=C('#946452'),TERRA=C('#8c6450'),TRIM=C('#a98a63'),GLASS=[.03,.034,.036],BLUE=C('#23508f'),STONE=C('#8d8478'),DIM=C('#85807a'),PIER=C('#8a6c50');
export function draw(kit){const{S,X,Z,here,y,box:B,rod}=kit,{post,quad,wall,drum,faces,ring}=tools(kit);
 // ---- 18b: pale green, tall frames of dark green with a pointed head over the windows of both storeys, a dark red foot, a gabled porch of rust-coloured panels with a leaning window
 for(const w of faces(-1165,2333,8,()=>true)){const front=w.n[2]<-.8,m=Math.round((w.L-2)/3.6),d=(w.L-2)/m;w.B(S.trim,w.L/2,0,.05,w.L,1.5,.12,BASE);w.B(S.trim,w.L/2,7.35,.3,w.L+.6,.25,.7,WHITE);
  for(let i=0;i<m;i++){const u=1+d*(i+.5);if(front&&Math.abs(u-23.5)<4.6)continue;for(const h of[1.3,4.4]){w.G(u-.62,u+.62,h,h+1.7,NIGHT,.1);w.B(S.trim,u,h+.85,.14,.06,1.7,.05,WHITE)}if(!front)continue;
   for(const g of[-1,1]){w.B(S.trim,u+g*.98,3.7,.1,.26,5.9,.2,GREEN);const p=(a,h,o)=>w.pt(u+a,h,o);quad(S.trim,p(g*1.11,6.5,.2),p(g*.8,6.5,.2),p(0,7,.2),p(0,7.28,.2),w.n,GREEN)}w.B(S.trim,u,3.72,.09,1.7,.5,.16,GREEN)}
  if(front){const c=23.5,a=3.6,D=2.4,p=(u,h,o)=>w.pt(c+u,h,o),side=[w.n[2],0,-w.n[0]];for(const g of[-1,1]){quad(S.trim,p(g*a,-.6,0),p(g*a,-.6,D),p(g*a,6.6,D),p(g*a,6.6,0),side.map(v=>v*-g),RUST);w.B(S.trim,c+g*(a-.45),1.35,D-.1,.9,3.9,.2,RUST);quad(S.trim,p(g*(a+.3),6.5,D+.3),p(0,8.9,D+.3),p(0,8.9,-1.5),p(g*(a+.3),6.5,-1.5),[side[0]*-g*.55,.83,side[2]*-g*.55],TILE)}
   w.B(S.trim,c,4.95,D-.1,2*a,3.3,.2,RUST);quad(S.trim,p(-a,6.6,D),p(a,6.6,D),p(0,8.75,D),p(0,8.75,D),w.n,RUST);w.G(c-a+.9,c+a-.9,-.3,3.2,NIGHT,D-.7);for(let k=0;k<3;k++)for(let j=0;j<3;j++)w.G(c-1.5+k*1.02,c-.56+k*1.02,3.9+j*1.22,5.02+j*1.22,GLASS,D+.05);for(const g of[-1,1]){const q=w.pt(c+g*(a-.45),0,D-.1);post(q[0],q[2],.5)}}}

 // ---- 18a: sandy plaster under a dark hipped roof of sheet, windows in brownish frames; over the entrance a drum of dark glass on columns
 for(const w of faces(-1112,2329,8,()=>true)){const front=w.n[2]<-.8,c=17.7,m=Math.round((w.L-1.6)/3.5),d=(w.L-1.6)/m;w.B(S.trim,w.L/2,7.2,.35,w.L+.7,.3,.8,C('#2e3a37'));w.B(S.trim,w.L/2,0,.05,w.L,1.1,.12,STONE);
  for(let i=0;i<m;i++){const u=.8+d*(i+.5);if(front&&Math.abs(u-c)<4.4)continue;for(const h of[1.25,4.45]){w.B(S.trim,u,h+.8,.06,1.62,1.95,.1,TRIM);w.G(u-.62,u+.62,h,h+1.6,NIGHT,.13);w.B(S.met,u,h+.8,.16,.05,1.6,.04,DARK)}}
  if(front){const q=w.pt(c,0,.6),x=q[0]+X,z=q[2]+Z;drum(w.H,x,z,S.met,3.5,3.3,3.5,4.1,DARK,20);drum(w.H,x,z,S.gl,3.4,4.1,3.4,5.6,GLASS,20);drum(w.H,x,z,S.gl,3.4,5.7,3.4,7.2,GLASS,20);for(const[h0,h1]of[[5.6,5.7],[7.2,7.75]])drum(w.H,x,z,S.met,3.46,h0,3.46,h1,DARK,20);drum(w.H,x,z,S.met,3.46,7.75,.05,7.95,DARK,20);drum(w.H,x,z,S.met,0,3.3,3.5,3.3,DARK,20);
   for(let k=0;k<20;k++){const a=k*Math.PI/10,v=[x-X+Math.cos(a)*3.44,z-Z+Math.sin(a)*3.44];rod(S.met,[v[0],w.H.y(v[0],v[1],4.1),v[1]],[v[0],w.H.y(v[0],v[1],7.2),v[1]],.04,DARK)}for(const u of[-2.3,2.3]){const v=w.pt(c+u,0,2.6);rod(S.trim,[v[0],v[1]-.6,v[2]],w.pt(c+u,3.3,2.6),.24,STONE);post(v[0],v[2],.34)}w.G(c-2.4,c+2.4,0,2.9,NIGHT,.1)}}

 // ---- Turan: a slab of pale concrete, five rows of narrow deep windows, a dark foot, set-back glass under the edge of the roof, brownish pylons at both ends; a canopy at the entrance
 {const w=wall(-1044,2360,-1000.6,2351.9,-1091,2358.2);if(w){const a=3.4,n=44,d=(w.L-2*a)/n;w.B(S.trim,w.L/2,-.3,.12,w.L,6,.26,DIM);for(let i=0;i<22;i++)w.G(a+(i+.12)*(w.L-2*a)/22,a+(i+.88)*(w.L-2*a)/22,.5,2.5,NIGHT,.28);
   for(let f=0;f<4;f++){const h=3.5+f*3.35;w.G(a,w.L-a,h,h+1.9,NIGHT,.1);w.B(S.trim,w.L/2,h+2.6,.2,w.L-2*a,1.45,.44,PALE)}for(let i=0;i<=n;i++)w.B(S.trim,a+i*d,9.6,.28,.62,13.2,.6,PALE);
   w.G(a,w.L-a,17.2,18.8,[.06,.075,.08],.08);w.B(S.trim,w.L/2,19.5,.7,w.L,1.1,1.5,C(CONC));for(const u of[a/2,w.L-a/2])w.B(S.trim,u,8.9,.75,a,22,1.5,C('#8f8478'));
   w.B(S.trim,w.L/2,3.1,2,9,.35,4,PALE);for(const u of[-3.8,3.8]){const q=w.pt(w.L/2+u,0,3.6);rod(S.trim,[q[0],y(q[0]+X,q[2]+Z)-.3,q[2]],w.pt(w.L/2+u,3,3.6),.2,PALE);post(q[0],q[2],.3)}}}
 for(const w of faces(-1044,2360,8,(x,z,N)=>Math.abs(N[1])<.8||N[1]>.8&&z<2380)){const m=Math.round((w.L-2)/3.3),d=(w.L-2)/m;for(let f=0;f<6;f++)for(let i=0;i<m;i++)w.G(1+d*(i+.2),1+d*(i+.8),1+f*3.2,2.8+f*3.2,NIGHT,.1)}
 // the wall with its bed and globes on three thin pipes
 for(const[a,b]of WALL)for(let x=a;x<b;x+=3){const x1=Math.min(b,x+3),m=(x+x1)/2;if(!here(m,edge(m)))continue;const l=Math.hypot(x1-x,edge(x1)-edge(x)),tx=(x1-x)/l,tz=(edge(x1)-edge(x))/l,Y=Math.max(y(x,edge(x)),y(x1,edge(x1)));B(S.trim,m-X,Y+.05,edge(m)+1.3-Z,tx,tz,l+.02,1,.45,TERRA);B(S.trim,m-X,Y+.6,edge(m)+1.3-Z,tx,tz,l+.02,.1,.6,C('#b7a48f'))}
 for(const x of GLOBE){const z=edge(x)+1.3;if(!here(x,z))continue;const Y=y(x,z)+.55,q=[x-X,Y,z-Z];for(const k of[0,1,2]){const a=k*2.094;rod(S.met,[q[0]+Math.cos(a)*.16,Y,q[2]+Math.sin(a)*.16],[q[0]+Math.cos(a)*.16,Y+1.7,q[2]+Math.sin(a)*.16],.035,STEEL)}for(const[h,w]of[[1.78,.26],[1.9,.36],[2.02,.26]])B(S.trim,q[0],Y+h,q[2],1,0,w,.13,w,WHITE);post(q[0],q[2],.28)}

 // ---- 22v: a canopy in a flat curve, blue, on columns of blue tiles over the entrance
 {const w=wall(-1610,2378,-1601.1,2369.6,-1643,2373.4);if(w){w.B(S.trim,w.L/2,-.2,.06,w.L,1.4,.14,STONE);w.B(S.trim,w.L/2,10.15,.25,w.L+.4,.35,.6,WHITE);const c=29,n=8,o=t=>1.5+1.5*Math.sin(t*Math.PI);for(let k=0;k<n;k++){const s=k/n,t=(k+1)/n,p=(e,h,q)=>w.pt(c-3.2+6.4*e,h,q);quad(S.met,p(s,2.9,o(s)),p(t,2.9,o(t)),p(t,3.9,o(t)),p(s,3.9,o(s)),w.n,BLUE);quad(S.met,p(s,3.9,o(s)),p(t,3.9,o(t)),p(t,4.05,.05),p(s,4.05,.05),[0,1,0],DARK);quad(S.trim,p(s,2.9,o(s)),p(t,2.9,o(t)),p(t,2.9,.05),p(s,2.9,.05),[0,-1,0],PALE)}
  for(const u of[-2.6,-.95,.95,2.6]){const e=(u+3.2)/6.4,q=w.pt(c+u,0,o(e)-.25);B(S.met,q[0],q[1]+1.3,q[2],1,0,.36,3.4,.36,BLUE);post(q[0],q[2],.3)}for(const g of[-1,1])w.B(S.met,c+g*3.15,3.4,.75,.08,1,1.5,BLUE);w.G(c-.9,c+.9,0,2.4,NIGHT,.12)}}
 // ---- 22a: a foot of dull red, bands round the windows are the plaster's own
 {const w=wall(-1525,2370,-1503.5,2360.5,-1545.5,2364.4);if(w){w.B(S.trim,w.L/2,-.4,.06,w.L,1.9,.14,BASE);w.B(S.trim,w.L/2,3.75,.08,w.L,.18,.16,WHITE);w.B(S.trim,w.L/2,10.15,.28,w.L+.4,.4,.65,WHITE)}}

 // ---- number 7: two storeys of pale cream stone, groups of three windows between brown piers and narrow single ones by turns, a flat edge
 for(const w of faces(-1565,2314,8,()=>true)){const m=Math.max(1,Math.round((w.L-3)/6.6)),d=(w.L-3)/m;w.B(S.trim,w.L/2,7.55,.12,w.L+.2,.5,.3,PALE);w.B(S.trim,w.L/2,.1,.06,w.L,1.1,.14,STONE);for(let i=0;i<m;i++)for(const h of[1.3,4.6]){if(i%2){const u=1.5+d*(i+.5);w.G(u-.45,u+.45,h,h+1.9,NIGHT,.1);continue}for(let k=0;k<3;k++){const u=1.5+d*(i+.5)+(k-1)*1.6;w.G(u-.66,u+.66,h,h+1.8,NIGHT,.1);if(k<2)w.B(S.trim,u+.8,h+.9,.12,.26,1.9,.2,PIER)}}}

 // ---- the tower at Masanchi street: a blank wall to Satpaev on a grey foot, a round bay of blue glass from bottom to top beside it
 {const w=wall(-1610,2310,-1618,2333.1,-1598.5,2331.3);if(w){w.B(S.trim,w.L/2,18.9,.1,w.L,40,.24,C(TOWER));w.B(S.trim,w.L/2,3,.16,w.L+.1,9,.34,DIM)}
  const v=wall(-1610,2310,-1622.5,2285.1,-1618,2333.1);if(v){const q=v.pt(33,0,.3),x=q[0]+X,z=q[2]+Z;for(let f=0;f<12;f++){drum(v.H,x,z,S.gl,2,1+f*3.1,2,3.5+f*3.1,[.04,.08,.13],14);drum(v.H,x,z,S.trim,2.05,.4+f*3.1,2.05,1+f*3.1,WHITE,14)}drum(v.H,x,z,S.trim,2.05,37.6,2.05,38.6,WHITE,14);drum(v.H,x,z,S.trim,2.05,38.6,.05,38.7,DIM,14)}}
}
