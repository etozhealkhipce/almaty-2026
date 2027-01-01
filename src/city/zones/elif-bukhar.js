// Bukhar Zhyrau boulevard from Manas to Zharokov (part of zone "elif", task #746).
// Sources: OpenStreetMap (footprints, floors, carriageways), KartaView sequence 6046249 of 2022-09-06 driving east,
// Esri imagery for the roofs (looked at only). s = metres west of x -3584 (about 50 m west of Manas) between the two
// carriageways, d = metres to the north. Seen on the pictures: the walls of 60, the red brick pavilion at 60Б, ochre 64
// with its shop boards and beige balconies
// (which bays have them is by eye; none are drawn on its yard side), the clipped hedge on the middle strip.
// Not found: pictures of 59А, 61А, 62, 64А, 65А, the facades of the north side (behind the trees) and everything west
// of s 330: those get the floors of the map, roofs partly from the imagery and plaster colours chosen to be quiet.
import {C} from './republic-parts.js';
import {walls,unhang} from './opera-kit.js';
import {sign,displayWindow,balconyColumns} from './street-kit.js';
import {axisOf} from './elif-serkebaev.js';

const{A}=axisOf([[0,-3584,3067],[87.4,-3671,3075],[168.7,-3752,3082],[297.4,-3880,3095],[418.8,-4001,3105],[514.3,-4096,3115],[682.1,-4263,3131]]);
const SLATE='#86847e',LIGHT='#a7a59d',RED='#8b5346';
const house=(lv,wall,roof,o)=>({lv,kind:3,k:0,sd:.45,wall,h:1.6+lv*3,shape:1,roof,shops:0,...o});

export const houses=[
 // north side, slate hip roofs
 [-3610,3040.7,house(2,'#b7ab97',SLATE,{sd:.21})],[-3650.9,3044.6,house(2,'#b5a58c',SLATE,{sd:.34})],[-3704.6,3049.6,house(3,'#b9ae9b',SLATE,{sd:.52})],
 [-3759.8,3054.8,house(2,'#b2a793',SLATE,{sd:.63})],[-3808.7,3059.6,house(2,'#b7a890',SLATE,{sd:.71})],[-3631.5,3019.2,house(2,'#aea89c',SLATE,{kind:4,sd:.18})],
 [-3665,3001.8,house(3,'#b3a996',SLATE,{kind:4,sd:.27,shape:0})],[-3753.2,3010.3,house(2,'#b4a892',SLATE,{sd:.83})],
 [-4030.1,3058.4,house(9,'#c4beb2','#8a8984',{h:29,shape:0,sd:.38})],[-4149.8,3087.9,house(5,'#b9b1a1',LIGHT,{sd:.57})],
 // south side: 60 with pale cream walls under a red roof, the brick pavilion, ochre 64
 [-3605.1,3098.2,house(4,'#c3b9a2',RED,{sd:.44})],
 [-3660.2,3103.5,house(1,'#8b5a4b','#b0ada5',{kind:1,h:4,shape:0})],
 [-3785,3115.7,house(4,'#b0965f',SLATE,{sd:.66,balconies:false})],
 [-3697.9,3129.8,house(4,'#b8ad99',SLATE,{sd:.29})],[-3792.2,3158.8,house(4,'#b6ab97',SLATE,{sd:.48})],
 [-3964.1,3133.3,house(4,'#bab2a2',LIGHT,{sd:.24})],[-4036.3,3140.7,house(4,'#b6ae9e',LIGHT,{sd:.61})],[-4144.9,3155.9,house(5,'#b9b2a4',LIGHT,{sd:.76})],
];

// the front walls: a point in the house, then the left and the right corner as one looks at the wall
const WALL={pavilion:[-3660,3103,-3652.2,3095.3,-3669.5,3097],back:[-3660,3103,-3668.1,3111.8,-3650.8,3110.2],ochre:[-3785,3115.7,-3763.1,3106,-3808.3,3110.3]};
const GREEN=[.03,.09,.06],BOARD='#17181a';

export const draw=kit=>{const{wall}=walls(kit,WALL),S=kit.S;
 const front=(n,f)=>{const W=wall(n);if(!W)return;unhang(kit,W,[[W.L/2,1.9,W.L,3.8]]);f(W)};
 front('back',()=>{});
 front('pavilion',W=>{const step=W.L/5;for(let i=0;i<5;i++)if(i!==2)displayWindow(kit,W,step*(i+.5),2.6,{trade:'food',bottom:.8,top:2.8,frame:GREEN});
  W.B(S.trim,W.L/2,1.2,.08,1.3,2.4,.12,C('#2c3a32'));
  W.B(S.trim,W.L/2,3.55,.12,W.L,.3,.26,C('#b5b2aa'))});
 front('ochre',W=>{balconyColumns(kit,W,[1,4,7,10,13],{lv:4,h:13.6,colors:['#c9b896','#b9a47c','#d4ccba']});
  const n=Math.floor(W.L/7.4),step=W.L/n;for(let i=0;i<n;i++){const u=step*(i+.5);
  displayWindow(kit,W,u,step-1.4,{trade:'clothes',bottom:.45,top:2.55});
  sign(kit,W,u,step-.8,3.15,{text:i%2?'АЯҚ КИІМ • ОБУВЬ':'КИІМ • ОДЕЖДА',color:C(BOARD),height:.62})}});
};

// the clipped hedge inside both kerbs of the middle strip (the carriageways are 7.5 m wide and not quite parallel
// to the axis), open at the side streets and left out where the strip is too narrow for two rows
const NORTH=[[-3584,3060],[-3671,3068],[-3880,3089],[-4096,3109],[-4270,3125]],SOUTH=[[-3584,3073],[-3752,3089],[-3892,3102],[-4001,3112],[-4096,3122],[-4269,3138]];
const zAt=(P,x)=>{let i=0;while(i<P.length-2&&x<P[i+1][0])i++;const[a,b]=[P[i],P[i+1]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};
const HEDGE=[[8,80],[94,292],[334,492],[508,672]];
export const fences=HEDGE.flatMap(([a,b])=>{const out=[];for(let s=a;s<b;s+=8){const x=[A(s,0)[0],A(Math.min(b,s+8),0)[0]];
 if(x.some(v=>zAt(SOUTH,v)-zAt(NORTH,v)<9.9))continue;
 for(const[P,k]of[[NORTH,4.5],[SOUTH,-4.5]])out.push({kind:2,h:.7,P:x.map(v=>[v,zAt(P,v)+k])})}return out});
