// Zone republic: Nazarbaev avenue between Abai (z 1815) and Satpaev (z 2190), only what a usable picture proves: six houses and the green beside the pavements.
// Outlines and storeys: OpenStreetMap, edited December 2025 to August 2026. Looks, only looked at: the hotel's own site (view from the avenue, file of February 2026; view from the air, file of August 2026), KartaView 6315993 (7 November 2022, the university),
// cremap.kz (file of February 2024, the business centre 187b).
// Left as they are: 174a, 176, 193 and 220 are on the renewal list of 2026 and no dated picture of the finished walls was found; 174b, 189/1, 189/2 and Satpaev 13 have no usable picture or are on the list. The metal tower before 187a is an artwork and is not shown.
// Format: README.md here, tools: republic-parts.js.
import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,tools} from './republic-parts.js';import {P} from './kit.js';
const BLIND=(lv,h,wall,o={})=>({lv,h,kind:4,k:15,sd:.2,wall,shape:0,...o});
export const houses=[
 [-428,1858,BLIND(12,38.9,'#bfc4c8')],[-319,1836,P(3,'#2f7d63',.5,{kind:8,h:11,shape:1,roof:'#4b4e52'})],
 [-449,1933,BLIND(4,13.7,'#b8392f',{roof:'#5f7f5c'})],[-432,1923,BLIND(3,10.5,'#d3cdbf')],[-418,1990,{lv:4,h:13.7,kind:1,k:12,sd:.5,wall:'#ddc4a2',shape:0,roof:'#7a4238'}],
 [-497,2000,BLIND(6,20,'#a2988a')],[-478,2012,BLIND(1,4.2,'#8d857a')],[-460,2009,BLIND(3,10.5,'#3c4246')]];
/** the grey block between the hotel and 187a, new since 2025 */
export const build=[{ring:[-459.7,1892.4,-461.4,1870.4,-431.2,1867.6,-429.9,1890.3,-445.5,1891.4],...BLIND(2,10,'#8f9396')}];

// ---------------------------------------------------------------- young trees in wooden frames before the hotel, the clipped hedge along the eastern kerb
const YOUNG=[[-407.7,1872.6],[-407.3,1876.4],[-406.9,1880.2],[-406.5,1883.8]],HEDGE=[[-365.2,2002.1],[-360.3,2060.2]],hx=z=>HEDGE[0][0]+(HEDGE[1][0]-HEDGE[0][0])*(z-HEDGE[0][1])/(HEDGE[1][1]-HEDGE[0][1]);
export const inlay=[[11,[[hx(2003)-.8,2003],[hx(2003)+.8,2003],[hx(2059)+.8,2059],[hx(2059)-.8,2059]].map(r2)]];
export const trees=[...YOUNG.map((p,i)=>[...p,+(5+.6*Math.sin(i*2.3)).toFixed(1),'birch']),...Array.from({length:44},(_,i)=>{const z=2004+i*1.25;return[...r2([hx(z),z]),+(.95+.15*Math.sin(i*1.9)).toFixed(2),4]})];
export const clear=[],ground=[],fences=[],lamps=[],cars=[],boards=[],masts=[];

// ---------------------------------------------------------------- the picture
const BLUE=[.035,.085,.2],SKY=[.09,.15,.19],PIER=C('#d3d6d6'),TILE=C('#aeb4b8'),SLOT=[.05,.055,.06],TURQ=C('#6fb7ab'),CREAM=C('#d8d2c2'),GOLD=C('#a8873a'),WOOD=C('#b98a52'),BAND=C('#b9b1a4'),BROWN=C('#857a6b'),ROOF=C('#3f4246');
export function draw(kit){const{S,here,rod}=kit,{post,loc,quad,wall,arch}=tools(kit);
 // ---- the hotel: ten strips of blue glass between pale piers on both long sides, grey tiles and one narrow slit on the gables, a plain dark board over the glass
 for(const[a,b]of[[[-419.9,1848.4],[-458.1,1852]],[[-456.4,1869.3],[-418.3,1865.8]]]){const w=wall(-428,1858,...a,...b);if(!w)continue;const n=10,d=(w.L-2.4)/n;
  for(let i=0;i<n;i++){const u=1.2+d*(i+.5);w.G(u-d*.3,u+d*.3,4,34.2,BLUE,.1);for(let k=0;k<12;k++)w.B(S.met,u,4+k*2.72,.13,d*.6,.12,.06,STEEL);w.B(S.met,u,19.1,.14,.08,30.2,.06,STEEL)}
  for(let i=0;i<=n;i++)w.B(S.trim,1.2+d*i,19,.22,d*.36,31.4,.44,PIER);w.B(S.met,w.L*.55,36.6,.2,w.L*.42,1.4,.2,DARK);w.G(1.2,w.L-1.2,.3,3.6,NIGHT,.1)}
 for(const[a,b,u]of[[[-418.3,1865.8],[-419.9,1848.4],.42],[[-458.1,1852],[-456.4,1869.3],.5]]){const w=wall(-428,1858,...a,...b);if(!w)continue;for(let h=3;h<38;h+=2.9)w.B(S.trim,w.L/2,h,.02,w.L,.07,.06,TILE);w.G(w.L*u-.45,w.L*u+.45,4,33,SLOT,.1,S.met)}

 // ---- the university: a grey ground floor, white strips of windows on the side of the avenue, a pale cornice and white dormers on the dark roof
 {const A=[[-345.3,1829.2],[-374.3,1826.8]],B=[[-374.3,1826.8],[-371.3,1862.3]],N=[[-245.3,1820.8],[-345.7,1829.2]];
  for(const[a,b,step]of[[...N,8.4],[[-357.4,1825.5],A[1],5.6],[...B,6.6]]){const w=wall(-319,1836,...a,...b);if(!w)continue;w.B(S.trim,w.L/2,1.75,.06,w.L,3.5,.12,[.13,.135,.14]);w.B(S.trim,w.L/2,3.6,.1,w.L,.2,.22,PALE);w.B(S.trim,w.L/2,10.75,.3,w.L,.5,.7,WHITE);
   for(let u=step/2;u<w.L-1;u+=step){w.B(S.trim,u,12.05,-.5,1.7,2,1.7,WHITE);w.G(u-.45,u+.45,11.4,12.7,NIGHT,.37);w.B(S.trim,u,13.2,-.5,2.1,.3,2.1,ROOF)}}
  const w=wall(-319,1836,...B[0],...B[1]);if(w)for(let u=3.3;u<w.L-2;u+=6.6){w.B(S.trim,u,7,.1,2.1,6,.14,WHITE);w.G(u-.85,u+.85,4.3,9.7,NIGHT,.19);w.B(S.trim,u,7,.21,.1,5.5,.05,WHITE);w.G(u-.8,u+.8,.8,2.9,NIGHT,.14)}}

 // ---- 187a: red with tall round-headed bays framed in turquoise on the yard side, a pale front with two arches of glass on the avenue
 {const w=wall(-449,1933,-459.9,1893,-454.1,1950);if(w){const n=5,d=w.L/n;for(let i=0;i<n;i++){const u=d*(i+.5);arch(w,u,1,5.4,9.2,C('#a5302a'),TURQ,.1);for(const h of[2.2,5.2,8.2])for(const e of[-1.35,1.35])w.G(u+e-.65,u+e+.65,h,h+1.6,NIGHT,.18)}}
  const f=wall(-432,1923,-418.6,1954.5,-424.8,1890.5);if(f){for(const[u,r]of[[15,8.4],[38,6.6]]){arch(f,u,0,r,5.2,SKY,CREAM,.14);for(let k=-2;k<=2;k++)f.B(S.met,u+k*r/5,2.7,.2,.09,5.4,.07,k%2?GOLD:STEEL);for(const h of[1.8,3.6,5.2])f.B(S.met,u,h,.2,r,.09,.07,STEEL)}f.B(S.trim,f.L/2,10.4,.2,f.L,.5,.5,CREAM);for(let u=46;u<f.L-2;u+=3.4)f.G(u,u+2.6,.4,3.2,NIGHT,.1)}}

 // ---- 187: at the northern end of the front a stair of sheet steel goes up from both sides to a landing
 if(here(-398,1968)){const w=wall(-418,1990,-394.1,2027,-399.9,1963.3);if(w){const c=w.L-6,h=1.5,PL=[.42,.43,.44];w.B(S.met,c,h/2,1.1,2.6,h,2.2,PL);for(const g of[-1,1])for(let k=0;k<8;k++)w.B(S.met,c+g*(1.45+k*.32),(h-(k+1)*.17)/2,1.1,.32,h-(k+1)*.17,2.2,PL);
   for(const g of[-1,1]){rod(S.met,w.pt(c+g*1.3,h+.95,2.15),w.pt(c+g*3.9,1.05,2.15),.035,STEEL);rod(S.met,w.pt(c+g*3.9,0,2.15),w.pt(c+g*3.9,1.05,2.15),.03,STEEL)}rod(S.met,w.pt(c-1.3,h+.95,2.15),w.pt(c+1.3,h+.95,2.15),.035,STEEL);w.G(c-1.1,c+1.1,h,h+2.3,NIGHT,.12);
   for(const u of[-3,-1.8,-.6,.6,1.8,3]){const q=w.pt(c+u,0,1.1);post(q[0],q[2],.7)}}}

 // ---- 187b: six storeys of long windows between pale piers and brown panels, a cube of mirror glass before it, the way in between them
 for(const[a,b]of[[[-485.5,2005.8],[-488.4,1974.1]],[[-507.4,1975.8],[-512.6,1989.4]],[[-505.9,1992.2],[-502.3,2031.3]]]){const w=wall(-497,2000,...a,...b);if(!w)continue;const n=Math.max(2,Math.round(w.L/5.6)),d=w.L/n;for(let f=0;f<6;f++){w.G(.3,w.L-.3,1.1+f*3.1,2.7+f*3.1,SKY,.08);w.B(S.trim,w.L/2,3.4+f*3.1,.1,w.L,1.4,.16,f===5?BAND:BROWN)}w.B(S.trim,w.L/2,18.9,.2,w.L,2.1,.4,BAND);for(let i=0;i<=n;i++)w.B(S.trim,d*i,10,.3,.7,20,.6,BAND)}
 for(const[a,b]of[[[-446.4,2019.5],[-448.6,1996.5]],[[-448.6,1996.5],[-472.8,1998.7]],[[-470.6,2021.7],[-446.4,2019.5]]]){const w=wall(-460,2009,...a,...b);if(!w)continue;w.G(.05,w.L-.05,1,10.5,SKY,.1);const n=Math.round(w.L/2.3);for(let i=0;i<=n;i++)w.B(S.met,w.L*i/n,5.75,.12,.06,9.5,.05,DARK);for(const h of[1,2.9,4.8,6.7,8.6,10.5])w.B(S.met,w.L/2,h,.12,w.L,.06,.05,DARK)}
 // ---- frames of wood round the young trees
 for(const q of YOUNG){if(!here(...q))continue;const g=loc(q,.1),c=[0,1,2].map(k=>[g[0]+Math.cos(k*2.094+q[1])*.7,g[1],g[2]+Math.sin(k*2.094+q[1])*.7]);c.forEach((a,k)=>{const n=c[(k+1)%3];rod(S.trim,a,[a[0],a[1]+1.5,a[2]],.05,WOOD);rod(S.trim,[a[0],a[1]+1.45,a[2]],[n[0],n[1]+1.45,n[2]],.045,WOOD)})}
}
