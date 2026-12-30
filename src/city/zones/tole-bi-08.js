// Zone almaly: Tole bi from Masanchi west to Baitursynova, both sides, 284 m. Outlines, storeys and addresses: OpenStreetMap.
// Looks: KartaView drives 6349993 of 14 November 2022 and 6312825 of 3 November 2022 (frames every ~20 m), 7187977 of 1 May 2023 at Baitursynova;
// IRM clinic gallery (Tole bi 99/40, 2024-2026) shows the rebuilt five-storey glass block; Esri World Imagery for roofs, hedges and parking.
// Not on any photograph: the yard behind hospital 93, the south side under the tree belt, back walls of buildings 44, 96 and 100.
// Format: README.md here. Signs carry no names of firms; facade lettering of the clinic is left out.
import {walls,streetLamp,board,fence} from './street-kit.js';
const AX=-1944,AZ=559,BX=-2227,BZ=587,L=Math.hypot(BX-AX,BZ-AZ);
const U=[(BX-AX)/L,(BZ-AZ)/L],N=[-U[1],U[0]];
const r2=v=>Math.round(v*100)/100;
/** a = metres west from Masanchi, b = metres north of the middle of Tole bi */
export const at=(a,b)=>[r2(AX+U[0]*a+N[0]*b),r2(AZ+U[1]*a+N[1]*b)];
const R=q=>q.map(p=>at(...p));

const WALL={clinic99:[-2146,537,-2183,547,-2108,542]};

// ---------------------------------------------------------------- houses
export const houses=[
 // 99: the rebuilt Institute of Reproductive Medicine, five storeys, flat roof, dark glass with stone piers and bronze base (2024+)
 [-2146,537,{lv:5,kind:4,h:17.6,k:5,sd:.4,wall:'#56616a',shape:0,bare:true}],
 // 40A: the long two-storey wing along Baitursynova behind the clinic, cream walls, brown iron roof
 [-2192,510,{lv:2,kind:4,h:7.8,k:8,sd:.42,wall:'#d2c5ae',shape:1,roof:'#8a5142'}],
 // 44: three-storey university wing in the campus garden, grey-beige plaster, brown hipped roof
 [-2188,660,{lv:3,kind:4,h:10.6,k:1,sd:.45,wall:'#b6ad9d',shape:1,roof:'#6e5446'}],
 // 96: KazNU military department and medical faculty, three storeys, cream plaster, rust-brown pitched roof
 [-2064,653,{lv:3,kind:8,h:11.2,k:1,sd:.35,wall:'#d6c7a9',shape:1,roof:'#8c4a36'}],
 // 100: ATU main tower, twelve storeys of white ribs and turquoise ribbon glazing
 [-2156,692,{lv:12,kind:8,h:38.9,k:12,sd:.35,wall:'#d7d9d5',shape:0}],
 // public toilet pavilion in the campus trees near Masanchi
 [-2006,593,{lv:1,kind:4,h:3.4,k:4,sd:.3,wall:'#d3cbb8',shape:1,roof:'#7b5a48'}]
];

// ---------------------------------------------------------------- ground
// Paved forecourt before the clinic; a grass strip with trees stays along the pavement, with a path to the entrance
const PAVE99=R([[158,16],[158,32],[161.5,33],[236.6,35.4],[239,16]]);
const PATH99=R([[221,13],[221,16.4],[230,16.4],[230,13]]);
export const inlay=[[2,PAVE99],[2,PATH99]];
// the median of the map between the carriageways from the clinic to Baitursynova is paved over as asphalt, as in the drives
export const wide=[R([[204,-1.2],[204,1.6],[278,1.6],[278,-1.2]])];
// a stray lamp of the map stands in the middle of the carriageway
export const clear=[R([[228,-1.6],[232,-1.6],[232,2.4],[228,2.4]])];

// ---------------------------------------------------------------- fences and hedges
const hedge=(a0,a1,b,kind,h)=>fence(R([[a0,b],[a1,b]]),kind,h);
export const fences=[
 // clipped hedge behind the north pavement in front of hospital 93
 hedge(22,138,13.9,2,1.25),
 // the clinic forecourt stays open to the street
 // hedge behind the south pavement, broken at the two campus drives
 hedge(24,70,-12.1,2,1.25),
 hedge(77,178,-12.1,2,1.25),
 hedge(190,255,-12.1,2,1.25)
];

// ---------------------------------------------------------------- planting
const hh=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const ROWA=[21,29,38,47,55,64,81,98,107,115,125,139,162,172,181,188,206,213,220,229,237,246,254],
 FORMS=['elm','street','oak','elm','street','oak','elm'];
export const trees=[
 // the missing north row of tall elms and oaks between the kerb and the pavement; gaps at the driveways and the junction
 ...ROWA.map((a,i)=>[...at(a,8.45+.35*Math.sin(a*.61+1.2)),r2(12.5+5.5*hh(a,3)),FORMS[(i*3+((a*7)%5))%7]]),
 // trees inside the hospital garden behind the hedge
 ...[32,58,88,110].map((a,i)=>[...at(a,20.5+hh(a,9)*2.6),r2(13.5+hh(a,11)*4),['oak','elm','street','elm'][i]]),
 // two young trees on the grass strip before the clinic
 [...at(166,15),8.2,'oak'],[...at(235,15),7.5,'elm']
];

// ---------------------------------------------------------------- street furniture
export const lamps=[
 streetLamp(at(128,8.5),1.47,1),
 streetLamp(at(232,8.3),1.47,1)
];
// two campaign-sized boards at the back of the north pavement, as in the 2022 drives; pictures are the invented ones of the game
export const boards=[
 board(at(74,13.2),264,0,1),
 board(at(204,13.2),264,5,1)
];
export const cars=[
 ...[170,179,188,197,206].map(a=>[...at(a,25),...N])
];

// ---------------------------------------------------------------- what only the eye sees
export function draw(kit){
 const {S,rod,y}=kit,{wall}=walls(kit,WALL),W=wall('clinic99');if(!W)return;
 const L=W.L,brown=[.16,.1,.065],stone=[.54,.53,.49],band=[.42,.41,.37],dk=[.04,.045,.05],step=[.27,.24,.2],pink=[.72,.07,.34],white=[.88,.88,.84];
 const q0=W.at(0,0,0),q1=W.at(L,0,0);
 const grL=y(q0[0]+kit.X,q0[2]+kit.Z)-q0[1],grR=y(q1[0]+kit.X,q1[2]+kit.Z)-q1[1];
 const bot=Math.min(grL,grR)-.35,top=17.35;
 // ground floor: bronze stone bands and piers over the glass
 W.B(S.trim,L/2,bot+.18,.06,L+.3,.36,.26,brown.map(v=>v*.72));
 W.B(S.trim,L/2,4.62,.06,L+.2,.46,.26,brown);
 for(let u=1.1;u<L-.6;u+=6.2)W.B(S.trim,u,(bot+4.4)/2,.07,.92,4.4-bot,.28,brown);
 // upper stone piers at the corners and between the bays
 for(const u of[.55,L-.55])W.B(S.trim,u,(bot+top)/2,.03,1.05,top-bot,.5,stone);
 for(const u of[L*.26,L*.52,L*.78])W.B(S.trim,u,(4.85+top)/2,.1,.82,top-4.85,.32,stone);
 // thin pale floor bands
 for(let i=1;i<5;i++){const h=4.85+i*(top-4.85)/5;W.B(S.trim,L/2,h,.12,L+.15,.24,.2,band)}
 // dark brise-soleil fins over the glass part, rising above the roof
 for(let u=14;u<46;u+=.52)W.B(S.met,u,(5+18.3)/2,.56,.1,13.3,.42,dk);
 W.B(S.trim,L/2,top+.15,.03,L+.5,.34,1.05,stone);
 W.B(S.trim,L/2,top+.42,.18,L+.35,.16,.72,stone.map(v=>v*1.08));
 // pink round emblem high on the right wing, a pale dot in its middle
 const disc=(u,h,r,o,c)=>{const p=(k,q)=>W.at(u+Math.cos(k)*q,h+Math.sin(k)*q,o);for(let j=0;j<12;j++){const a=j*Math.PI/6,b=(j+1)*Math.PI/6;S.trim.quad(p(a,0),p(a,r),p(b,r),p(b,0),[W.nx,0,W.nz],null,c)}};
 disc(64,13.4,1.52,.21,pink);disc(64,13.4,.5,.225,white);
 // steps from the forecourt to the door; the site climbs from east to west
 const steps=(u0,w,gr,c)=>{if(!(gr<-.12))return;const n=Math.max(1,Math.ceil(-gr/.155)),rise=-gr/n,tread=.34;
  for(let j=0;j<n;j++){const t=gr+(j+1)*rise,d=(n-j)*tread,b=gr-.3;W.B(S.trim,u0,(t+b)/2,d/2,w,t-b,d,c.map(v=>v*(j%2?1:.93)))} };
 const gd=(u)=>{const q=W.at(u,0,0);return y(q[0]+kit.X,q[2]+kit.Z)-q[1]};
 const uDoor=10;steps(uDoor,8.8,gd(uDoor),step);
 // recessed glazed entrance with bronze frame and a glass canopy on steel ties
 W.B(S.met,uDoor,1.55,.14,3.05,2.9,.18,[.028,.04,.05]);
 for(const e of[-1.72,1.72])W.B(S.trim,uDoor+e,1.72,.24,.22,3.35,.3,brown.map(v=>v*1.12));
 W.B(S.trim,uDoor,3.42,.25,3.9,.22,.34,brown);
 W.B(S.trim,uDoor,.06,.5,3.4,.12,1,step.map(v=>v*1.35));
 W.B(S.gl,uDoor,4.17,1.35,9.4,.09,2.7,[.18,.22,.24]);
 for(const e of[-4.3,4.3])rod(S.met,W.at(uDoor+e,4.22,2.55),W.at(uDoor+e,5.85,.08),.03,[.16,.17,.18]);
 // secondary entrance near the east end, narrower steps and two rails
 const uSide=L-9;steps(uSide,3.2,gd(uSide),step);
 W.B(S.met,uSide,1.45,.12,1.6,2.7,.16,[.025,.035,.045]);
 W.B(S.trim,uSide,2.88,.18,1.95,.16,.28,brown);
 for(const e of[-1.78,1.78]){const s0=gd(uSide);rod(S.met,W.at(uSide+e,Math.max(s0,0)+.95,1.5),W.at(uSide+e,1.05,0),.035,[.25,.26,.27]);rod(S.met,W.at(uSide+e,Math.max(s0,0)+.55,1.5),W.at(uSide+e,Math.max(s0+.02,0)+.55,0),.025,[.25,.26,.27])}
}
