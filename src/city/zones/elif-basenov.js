// Zone elif: Basenov street from Zharokov west towards Umbetbaev, the northern side. Outlines: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 7550953 (19 July 2023), which covers this street from Zharokov to Umbetbaev only.
// Written by s = metres west of Zharokov along the street and d = metres to the north of its middle.
// On no picture: everything west of Umbetbaev, the yards, the houses behind the fences. They keep the general look.
// Left out: names of firms and the paintings on the pavilions; the words on the boards are general words. Format: README.md here.
import {C} from './republic-parts.js';import {walls,unhang} from './opera-kit.js';import {sign,displayWindow,streetObjects,tinFence} from './street-kit.js';
import {axisOf} from './elif-serkebaev.js';

const{A}=axisOf([[0,-4182,4032],[94,-4275,4042],[196,-4377,4051],[284,-4465,4060]]);
const shop=(wall,h,o)=>({lv:1,kind:1,k:8,sd:.4,wall,h,shape:0,roof:'#77736d',shops:0,entrances:[],...o});

export const houses=[
 // one-storey pavilions in orange and grey with shop boards (the map has two storeys for the first)
 [-4390,4034,shop('#c98f33',3.6)],[-4402,4037,shop('#b9b6ad',4.2)],
 // the yellow house with the stair beside it, the yellow house with brick behind the stone wall
 [-4414,4039,shop('#d2ab4e',9,{lv:3,kind:4})],[-4431,4032,shop('#d8b65c',7,{lv:2,kind:5,shape:1,roof:'#7d4a3c'})],
 // the shop of red brick with dark bars
 [-4452,4047,shop('#9a5642',3.9)]];

/** the front walls towards the street: [a point in the house, the left (western) corner, the right corner] */
const WALL={pav:[-4390,4034,-4396,4039.6,-4383,4038.5],grey:[-4402,4037,-4405,4044.5,-4398,4044.2],
 stair:[-4414,4039,-4420,4046.6,-4414,4046],brick:[-4452,4047,-4461,4051.2,-4442,4049.5]};

const TEAL=C('#4f8f86'),GREY=C('#8d9092'),STONE=C('#55524f'),PILLAR=C('#7d5a4a');
/** what stands along the pavement: grey sheets, teal sheds, the tall brown frame, the dark stone wall */
const SHEETS=[[136,149.5,12,2.4,GREY],[150,170,12.5,2.8,TEAL]],FRAME=[175,190.5,12],STONES=[238,259,13];

export const draw=kit=>{
 const{wall}=walls(kit,WALL),S=kit.S,place=streetObjects(kit,A,[-1,.1]);
 const front=(n,f)=>{const W=wall(n);if(!W)return;unhang(kit,W,[[W.L/2,2.2,W.L,4.4]]);f(W)};
 front('pav',W=>{displayWindow(kit,W,W.L*.3,W.L*.45,{trade:'food',bottom:.6,top:2.5});displayWindow(kit,W,W.L*.75,W.L*.35,{trade:'showcase',bottom:.6,top:2.5});
  sign(kit,W,W.L/2,W.L-.4,3.1,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:C('#a8342a'),height:.8})});
 front('grey',W=>{displayWindow(kit,W,W.L/2,W.L-1,{trade:'clothes',bottom:.4,top:2.8});
  sign(kit,W,W.L/2,W.L-.3,3.45,{text:'КИІМ • ОДЕЖДА',color:C('#1f7f8c'),height:.85})});
 front('stair',W=>{displayWindow(kit,W,W.L/2,W.L-1.4,{trade:'flowers',bottom:.4,top:2.7});sign(kit,W,W.L/2,W.L-.6,3.3,{text:'ГҮЛДЕР • ЦВЕТЫ',color:C('#26262a'),height:.7})});
 front('brick',W=>{displayWindow(kit,W,W.L*.25,W.L*.35,{trade:'food',bottom:.6,top:2.5});
  // the barred half: dark field and upright bars
  W.B(S.trim,W.L*.72,1.5,.04,W.L*.48,2.8,.06,[.012,.012,.012]);for(let u=W.L*.48;u<=W.L*.96;u+=.22)W.B(S.met,u,1.5,.12,.04,2.8,.04,[.04,.04,.045]);
  W.B(S.trim,W.L/2,3.15,.55,W.L+.2,.16,1.1,C('#c9c6bd'));sign(kit,W,W.L*.3,W.L*.5,3.65,{text:'ДҮКЕН • МАГАЗИН',color:C('#b3201f'),height:.75})});
 for(const[a,b,d,h,color]of SHEETS)tinFence(place,a,b,d,{h,color,side:-1,seed:a});
 // the rusty frame: dark sheets set back in the openings, posts and a deep ribbed beam in front of them
 const[fa,fb,fd]=FRAME,m=Math.round((fb-fa)/4.2),w=(fb-fa)/m,RUSTY=C('#6a473a'),DARK=C('#3d3f40');
 for(let i=0;i<m;i++){const q=place(fa+(i+.5)*w,fd);q?.B(S.trim,0,.12,1.8,w-.34,3.6,.06,DARK,false);q?.B(S.trim,0,0,4.5,w,1.8,.4,RUSTY,false);for(let u=-w/2+.35;u<w/2;u+=.5)q?.B(S.trim,u,-.23,4.5,.12,1.8,.08,C('#543a31'),false);q?.B(S.trim,0,-.15,.25,w,.5,.35,RUSTY,false)}
 for(let i=0;i<=m;i++)place(fa+i*w,fd)?.B(S.trim,0,-.15,1.85,.3,3.7,.35,RUSTY,false);
 const[a,b,d]=STONES,n=Math.round((b-a)/3),l=(b-a)/n;
 for(let i=0;i<n;i++){const q=place(a+(i+.5)*l,d),p=place(a+i*l,d);q?.B(S.trim,0,0,1.3,l,2.8,.3,STONE,false);p?.B(S.trim,0,0,1.45,.45,3.1,.45,PILLAR,false)}
};
/** solid cores of what is drawn: kind 5, nothing to see */
export const fences=[...SHEETS,[...FRAME,5.4],[...STONES,3]].map(([a,b,d,h])=>({kind:5,h:Math.min(h,3),P:[A(a,d),A(b,d)]}));
