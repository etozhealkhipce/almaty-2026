// Zone ashimov: the new part of Tole bi between Baiken Ashimov and Aibergenov, 480 m, both sides, with the ends of the lanes that run up to it.
// Two frames follow the two halves of the road, which bend: N(a, b) along the northern one, S(a, b) along the southern one, a = metres west of Ashimov, b = metres north of the middle of that half (kerbs at 5.3).
// Houses are written by their middle as [west, south]: metres west of x = -12000 and south of z = 3000, W(...) turns such points into the city. Format: README.md here.
// Sources, only looked at. The road opened in 2026, the northern walk with its path to the footbridge, the bridges over the stream Tastybulak, the lanes, addresses: OpenStreetMap, up to 29 December 2026.
// Roofs, yards, walls, soil, trees: Esri World Imagery of 20 March 2026 (it lies 2.5 m east of the map); then only the bed of the northern half was laid and the ground round it was bare.
// Two halves of three rows: the project of the road. Banquet halls at Ashimov 13/1 and 13A: addresses in 2GIS.
// On no street photograph at all: walls, windows and gates of the houses, and along the road since it opened the lamps, saplings, railings and the walk on the southern side and over the bridge. They are kept plain.
import {C,r2} from './republic-parts.js';
import {door,fence,streetLamp,streetObjects,pylon} from './street-kit.js';
const NORTH=[[-12245.4,3635.4],[-12298.3,3664.8],[-12372.2,3710.8],[-12448.1,3747.9],[-12474.5,3757.8],[-12501,3767.1],[-12530.8,3773.4],[-12560.9,3777.8],[-12600.1,3780],[-12612.9,3779.8],[-12641.9,3778.1],[-12659.3,3775.8],[-12697.9,3767.5],[-12726,3761.9]],
 SOUTH=[[-12230,3661.4],[-12288,3695.3],[-12358.9,3736.8],[-12426.4,3772.2],[-12449.6,3782.1],[-12479,3791.4],[-12513.7,3800.9],[-12536.5,3804.8],[-12575.3,3807.7],[-12603.5,3808.3],[-12665.1,3802.3],[-12714,3793.2]],
 LANE=[[-12311.3,3648.8],[-12355.7,3667.5],[-12386.4,3676.6],[-12425,3691.3],[-12452.5,3702.5],[-12463.8,3701.7],[-12480.5,3700.1],[-12499.3,3706.6]],BANK=[[-12552.6,3527.2],[-12541,3553.4],[-12534.8,3560.4],[-12533.1,3562.9],[-12523,3584],[-12517,3596.8],[-12511,3609.5],[-12509.6,3643.5],[-12514.5,3681.2]];
/** a frame along a bent line, square to the nearest stretch of it; at a corner the two directions are mixed over 4 m, so strips have no notches */
const along=P=>{const L=[0];P.forEach((p,i)=>i&&L.push(L[i-1]+Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])));const dir=i=>{const p=P[i],q=P[i+1],l=L[i+1]-L[i];return[(q[0]-p[0])/l,(q[1]-p[1])/l]};
 const at=(a,b)=>{let i=0;while(i<P.length-2&&L[i+1]<a)i++;let d=dir(i);const x=P[i][0]+d[0]*(a-L[i]),z=P[i][1]+d[1]*(a-L[i]),near=Math.abs(a-L[i])<4&&i?i:Math.abs(a-L[i+1])<4&&i<P.length-2?i+1:0;
  if(near){const p=dir(near-1),q=dir(near),t=(a-L[near]+4)/8;d=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]}const l=Math.hypot(...d);return r2([x-d[1]/l*b,z+d[0]/l*b])};
 return Object.assign(at,{end:L.at(-1),turn:a=>{const p=at(a-.5,0),q=at(a+.5,0);return Math.atan2(q[1]-p[1],q[0]-p[0])}})};
export const N=along(NORTH),S=along(SOUTH);const L=along(LANE),K=along(BANK);
const W=P=>P.map(([x,z])=>[-12000-x,3000+z]);
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const val=(v,a)=>typeof v==='function'?v(a):v;
/** a band along a frame; its sides are numbers or functions of a */
const side=(f,a0,a1,b,step=10)=>{const n=Math.max(1,Math.ceil((a1-a0)/step));return Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return f(a,val(b,a))})};
const strip=(f,a0,a1,b0,b1,step)=>[...side(f,a0,a1,b0,step),...side(f,a0,a1,b1,step).reverse()];

// ---------------------------------------------------------------- houses
/** an oblong: middle, length along the lanes across the slope, depth, turn in degrees */
const oblong=(x,z,l,w,turn=22)=>{const c=Math.cos(turn*Math.PI/180),s=Math.sin(turn*Math.PI/180);return[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([p,q])=>r2([-12000-x+p*l/2*c+q*w/2*s,3000+z-p*l/2*s+q*w/2*c]))};
/** shape 1 = hipped, 2 = gabled */
const home=(x,z,l,w,lv,wall,roof,shape=1,turn)=>({ring:oblong(x,z,l,w,turn),kind:5,lv,h:lv>1?6.8:3.8,k:13,sd:.2+.6*h(x,1),wall,roof,shape}),
 shed=(x,z,l,w,height,wall,roof,turn,shape=0)=>({ring:oblong(x,z,l,w,turn),kind:0,lv:1,h:height,k:4,sd:.3,wall,roof,shape}),
 hall=(ring,o)=>({ring:ring.flat().map(v=>+v.toFixed(2)),kind:1,lv:2,h:7.4,k:4,sd:.4,shape:1,...o});
export const build=[
 // ---- corner of Ashimov: the banquet halls round one yard
 hall([[-12313.4,3601.2],[-12290.4,3589.7],[-12278,3615.5],[-12301,3627]],{wall:'#cdbf9f',roof:'#2d5b47',k:13,h:8}),
 hall([[-12317,3622.3],[-12306.2,3616.9],[-12302.2,3624.9],[-12313.1,3630.3]],{wall:'#cdbf9f',roof:'#2d5b47',shape:2,h:6,k:13}),
 hall([[-12340.8,3631],[-12318.1,3621.5],[-12314.3,3631],[-12337,3640.5]],{wall:'#d8cdb4',roof:'#b3504c',shape:2,h:6.6,k:13}),
 hall([[-12346.6,3626],[-12323,3614.2],[-12320.4,3619.2],[-12343.8,3629.6]],{wall:'#a9a79f',roof:'#33506a',shape:0,h:4.8,lv:1}),
 hall([[-12322.3,3613.4],[-12311.4,3608.2],[-12308.8,3613.4],[-12319.8,3618.4]],{wall:'#aeaba1',roof:'#6f8894',shape:0,h:4.6,lv:1}),
 shed(272.8,615,4.6,7.4,3,'#b9a690','#a3353a',27,2),
 // ---- between the old lane and the houses north of it, from Ashimov westwards
 home(350,642,11,14,1,'#c9b59c','#9c3b3d',2,-70),shed(371,652.6,13,9,3.4,'#b9ae9b','#cbbfa9'),home(373.5,638.4,13,15,2,'#cbbd9f','#5b4a43'),shed(386.6,640,7,24,3.8,'#b1a48e','#4b3a32',18,2),shed(373.5,611,17,8,3.2,'#aca492','#9a9c98'),
 shed(403.6,662.4,11,8,3,'#c2baa8','#cfc9ba'),home(414.4,645,19,19,2,'#d1c8b3','#2f4442'),shed(424,667.4,7,9,3,'#aea38f','#b7ad9c'),home(428,650,7.6,16,1,'#bdb19a','#bfb49e',2),shed(442.8,660,5,18,3,'#b1a792','#b9ae98'),
 home(447.6,676,11,12,1,'#c6bca7','#b5ab9a'),home(458,658.6,10,16,1,'#c0a88b','#85503f',2),home(463.4,679.4,12,17,2,'#c9b89c','#5a4238',2),shed(464.6,639.6,8,12,3.4,'#a7a89f','#a9b9bb',22,2),home(480.6,641,18,16,2,'#c4c0b2','#3f4a4d',2),home(484,679,16,18,2,'#d3c4a6','#54423a'),shed(498.6,686.4,6,13,3.2,'#a9a18f','#2f7d5b'),
 // the long white shed between the lane and the road, the yard beside the path to the footbridge
 {...shed(426.5,708.4,46.5,7.2,4.4,'#c9c6bc','#d5dadb',24.4,2),kind:7,k:15,sd:.2},shed(497.6,718.6,12.6,6.6,3.6,'#c3b9a4','#c3b9a4',21,2),shed(488.4,728.6,37,6.6,3,'#8f887a','#55524b',19),shed(478.6,711.4,8,9,3.2,'#aaa391','#a7a49a',19),
 // ---- on the other bank of the stream, along the wall of the green plot
 home(533.6,593.4,14.6,13,1,'#cfc4aa','#3d6a55',1,14),home(522,614,9,9,1,'#b9b6aa','#93a9ad',2,5),shed(528.4,646,9,7,3,'#a7a89f','#4f86a8',8),shed(519.4,642.4,6.6,6,2.8,'#a7a89f','#5b7d92',8),shed(528,657.6,8.6,12,3.2,'#b9b1a0','#c8c2b4',8),home(525.6,678,13,19,2,'#d2c8b2','#1f5a49',1,6),shed(523.4,699.6,9.4,6,3,'#c2bbab','#d0cabb',6),
 // inside the plot: the hall under a blue roof with its porch, the white hut
 {ring:oblong(564.8,591.2,12.6,34,2),kind:1,lv:2,h:6.4,k:4,sd:.4,wall:'#cfcdc4',roof:'#2450a6',shape:2},shed(554.8,579.2,5.4,10,4.2,'#cfcdc4','#2450a6',2),shed(604.6,717.6,6,9,3.4,'#d6d3c9','#cfc8b8',4),
 // ---- west: the yards between the lanes of Aitbaev and Aibergenov
 home(647,697,25,13,2,'#a9a79e','#4b555b',2,10),home(640.6,710.8,12,8,1,'#c3b8a2','#c4bba8',2,10),shed(640.2,718.8,7,5.6,3,'#a9a696','#3f8465',10),home(650.2,722.8,10.6,8.4,1,'#bcb8aa','#8fa9b3',2,14),
 home(695.4,710.2,16,8,1,'#c8c4b8','#b7c6cc',2,18),shed(684,702.6,6,15,3.2,'#b9ae9b','#c1b8a6',16),home(688,721,12,11,1,'#cbbd9f','#b5aa98',1,18),shed(689.8,732.2,19,5.8,3,'#a9aba5','#9fb3b0',18),shed(675.6,722.4,6.6,12,3.2,'#b5ab98','#c1b8a6',18),
 // ---- south of the road: Moldabekov
 home(234,769,18,13,2,'#c9beaa','#7f989c',2),home(276.4,729.8,10,8.6,2,'#cbc3b0','#7d979e',2),home(273.8,740,9.6,7,1,'#c1b299','#a5483c',2),shed(293.8,761,5,13,2.8,'#c0bbaf','#d6d6d2'),
 // Begaliev
 shed(321,767,6,7,2.8,'#b7b1a2','#d6d6d2'),shed(315.6,775.4,8,7,2.8,'#a7a89f','#90a0a6'),shed(300,794,19.5,5.4,3.8,'#c3c2ba','#dcdfdf',22,2),shed(297,806.4,26.6,9,4.2,'#aaa89e','#99a0a0',22,2),shed(291.5,820,24,7.6,3.4,'#b9ae9b','#bfb39f',22),
 shed(395.6,817,5.4,5,2.7,'#a08d7c','#a3403c'),home(400,834,16.6,16.6,2,'#d4cfc2','#9db0b2'),
 // Kydyrbekov
 home(423.6,852,20.6,15,2,'#cdbf9f','#474a4a'),home(471.6,849.6,9.6,9.6,1,'#bfa88b','#a04c3c',2),shed(481.4,852.2,6,6.4,2.8,'#b5b1a4','#cfcdc4'),home(493.6,856.8,13,11.6,2,'#c9b99c','#6b5a52'),home(503.4,874.6,11.6,13,1,'#bdb19a','#3e4c48'),shed(480.4,868.6,5,18,3.2,'#ab9e88','#5b3f36',14,2),
 home(549.2,842.6,12,16,2,'#d3cbb8','#3c4d3c',2,16),shed(531.2,858,5.6,23,3,'#bdb39f','#c9c1ae',16),shed(626,865.6,7,10,3,'#b5b1a4','#a9b5b5',22)];
export const fronts=[door([-12325.6,3635.8],2),door([-12307.6,3627.6],2)];
const ROOF=(x,z,lv,roof,wall='#c5baa4',shape=1)=>[-12000-x,3000+z,{lv,kind:5,k:13,sd:.2+.6*h(x,1),wall,roof,shape,h:lv>1?6.8:3.8}];
export const houses=[
 // houses of the map that stand elsewhere now, or not at all
 ...[[303,618],[432,712],[649,696],[645,715],[692,725],[276,737],[230,744],[475,852],[499,863],[436,856],[563,869],[710,830],[395,623]].map(([x,z])=>[-12000-x,3000+z,{gone:true}]),
 // their roofs as the picture shows them
 [-12317,3587,{lv:2,kind:1,k:4,sd:.4,h:7,wall:'#bfb6a4',roof:'#93a3a6',shape:0}],
 ROOF(244,723,1,'#8f918c','#aba697',2),ROOF(272,762,2,'#4a4f50','#cfc3a9'),ROOF(267,787,1,'#b3a894'),ROOF(267,825,2,'#37514a','#cdc2ab'),ROOF(247,834,1,'#b0a591'),
 ROOF(332,774,1,'#8f9190','#c1b7a4'),ROOF(321,805,1,'#9a988f','#b9ac95'),ROOF(314,825,1,'#a39c90','#c9bfa9',2),ROOF(309,840,1,'#b5aa97'),ROOF(301,857,2,'#2f7a5c','#d2c6ad'),ROOF(364,793,1,'#6b4b3f','#bda98c',2),ROOF(354,816,1,'#b5ab9a','#c9b99c'),ROOF(344,833,1,'#9fb0b0'),ROOF(336,853,2,'#3d4142','#cbbfa8'),ROOF(342,869,1,'#a9b5b5'),
 ROOF(444,837,2,'#41655d','#cfc7b4'),ROOF(424,878,1,'#93a2a5'),ROOF(605,859,1,'#7c4f41','#c0ab8d',2),ROOF(630,884,2,'#46504f','#cdc1a8'),ROOF(690,856,2,'#5f605b','#c9bda6'),ROOF(676,881,1,'#b9c2c0','#c3bcae',2),ROOF(668,899,2,'#b8463f','#d0c4ab'),
 ROOF(666,639,1,'#c2b6a2','#bfb39c',2),ROOF(666,617,2,'#8da5a5','#cfc5b0'),ROOF(722,652,1,'#b7ad9b'),ROOF(733,629,1,'#b9b9b4','#c5b79c')];

// ---------------------------------------------------------------- the ground
const EARTH=[128,112,86,215],DUST=[142,126,100,235],SLAB=[142,138,130,255],soil=(P,tint=EARTH)=>[0,P,tint,true];
/** ragged edge: the ground was torn up by machines, not by a ruler */
const rag=(b,k,d)=>a=>b+(h(Math.round(a),k)-.5)*d;
export const inlay=[
 // dry open ground beside the road, bare where the machines have driven
 [10,strip(N,82,133,11.2,a=>14+(a-82)*.13),null,true],[10,[...side(N,152,286,11.2),...side(L,86,196,-3.6).reverse()],null,true],[10,strip(N,340,398,11,15.6),null,true],
 [10,strip(S,66,138,-11,a=>-16-h(Math.round(a),3)*5),null,true],[10,strip(S,160,353,-11,rag(-21,4,7),11),null,true],[10,strip(S,374,470,-11,rag(-21,4,7),11),null,true],
 soil(strip(S,172,236,-11.4,rag(-17,5,5),9)),soil(strip(S,262,342,-11.4,rag(-18,6,6),9)),soil(strip(S,380,462,-11.4,rag(-17,7,6),10)),soil(strip(S,72,128,-11.2,rag(-14.4,8,3),8)),soil(strip(N,160,206,11.4,rag(15.4,9,4),8)),soil(strip(N,236,282,11.4,rag(15,10,3),8)),
 // the old lane and the lane on the bank have no kerbs, walks or ditches: dust to the walls
 [0,strip(L,2,92,-9.4,-3),DUST,true],[0,strip(L,2,92,3,9.4),DUST,true],[0,strip(L,92,196,-3.4,rag(-4.8,11,1.6),9),DUST,true],[0,strip(L,92,196,rag(5,12,1.8),3.4,9),DUST,true],
 [0,strip(K,12,K.end,-5.6,-3),DUST,true],[0,strip(K,12,K.end,-9.4,-5.6),DUST],[0,strip(K,12,K.end,3,9.4),DUST,true],[0,W([[504,680],[523,680],[523,692],[518,694.6],[506,693]]),DUST,true],
 // kerb strips and the lawn between the halves: plain ground, the map had ditches and two more walks there
 [0,strip(N,13,55,5.7,7.9),null,true],[0,strip(N,68,134,5.7,7.9),null,true],[0,strip(N,149,408,5.7,8),null,true],
 [0,strip(S,14,48,-8,-5.7),null,true],[0,strip(S,68,142,-8,-5.7),null,true],[0,strip(S,157,464,-8,-5.7),null,true],
 [0,[...side(N,14.5,322,-5.7),...side(S,17,331,5.7).reverse()],null,true],[0,[...side(N,400,508,-5.7),...side(S,408,527,5.7).reverse()],null,true],
 // the walks: the northern one runs over the bridge to the lane of Aitbaev, the southern one to Aibergenov; both ended before the stream
 [2,[...side(N,296,403,10.6),[-12619.4,3764.4],[-12619.4,3767.4],...side(N,296,403,8).reverse()],SLAB,true],[2,W([[626.4,764],[626.4,761.2],[638.2,756.8],[637.2,759.4]]),SLAB,true],
 [2,strip(S,316,478,-10.5,-8),SLAB,true],
 // the path of the map from the northern walk down the bank to the footbridge, its branch to the old lane
 [2,W([[525.3,763],[525.4,743],[524.4,740],[521.5,735.6],[515.4,726.6],[510.4,718.8],[508.9,714.4],[505.9,704],[504.9,697.4],[505.2,692.8],[507,692.8],[506.8,697],[507.7,703],[510.8,713.6],[512.2,717.6],[517.2,725.4],[523.3,734.4],[526.3,739.2],[527.4,743],[527.3,763]]),SLAB,true],
 [2,W([[507.8,702.4],[499.6,705.6],[499.6,707.6],[508.4,704.4]]),SLAB,true],[2,W([[505.4,692.7],[506.9,694.9],[513.4,693.2],[513.4,690.4]]),SLAB,true],
 // the end of Aitbaev lane: gravel down to the new road
 [6,W([[619.8,751.6],[626.5,751.6],[626.4,767],[619.4,769.6]]),null,true],
 // the yard before the banquet halls
 [2,W([[336.4,645.6],[336,642.8],[314.4,633.6],[300,628.2],[285.5,634.6],[288,641],[301,643.6],[318,648.6],[334,655.6]]),SLAB],
 // inside the green plot: the yard of the hall, the straight path to the gate and across to the road
 [2,W([[558,543.6],[595.8,585],[596.8,600],[592.2,600],[580,598],[572.6,597],[572.6,570.6],[558,566.4],[548.4,570],[546.4,567],[558.6,560]]),SLAB,true],[2,W([[596.8,600],[592.2,600],[591.6,751.6],[592.4,771],[596.2,771],[596.2,751.6]]),SLAB,true],
 [2,W([[591.8,695.6],[582,694.4],[581.8,700],[591.8,701]]),SLAB,true],[2,W([[591.8,724.6],[580.6,722.6],[580.4,728.6],[591.8,730.4]]),SLAB,true],[2,W([[596.2,707.6],[613.2,708],[613.4,711.4],[596.2,711]]),SLAB,true]];
const box=(x0,x1,z0,z1)=>W([[x0,z0],[x0,z1],[x1,z1],[x1,z0]]);
/** trees, walls and lamps of the map go where the road was dug and where the yards are described from the picture */
export const clear=[strip(N,9,408,5.6,11.2),[...side(N,8,408,-5.6),...side(S,8,412,5.6).reverse()],strip(S,9,480,-22,-5.6),
 box(268,300,706,752),box(222,248,755,778),box(279,352,584,656),box(342,512,602,682),box(395,512,682,742),box(512,630,560,753),box(630,712,686,742),box(286,330,758,826),box(388,512,800,882),box(524,572,828,880)];

// ---------------------------------------------------------------- what stands on it
const face=(f,a,b,at)=>{const t=f.turn(a);return[...at,+(t+(b>0?-1:1)*Math.PI/2).toFixed(3)]};
const LAMPS=[...[24,52.6,86.4,119.2,156.4,188,221.6,253.4,287,319.4,352.6,384].map(a=>[N,a,6.7]),...[19.4,50,82.8,115.6,163,195.2,228.4,260,293.6,325,358.8,391.4,423,455.2].map(a=>[S,a,-6.8])];
export const lamps=LAMPS.map(([f,a,b])=>{const p=f(a,b),q=f(a,0);return streetLamp(p,+Math.atan2(q[1]-p[1],q[0]-p[0]).toFixed(3))});
const T=[],put=(p,height,kind)=>{if(!lamps.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<2))T.push([...p,+height.toFixed(1),kind])};
// saplings of the first autumn: gaps, no two of a height; none on the bridge
const bridged=(a,m)=>Math.abs(a-m)<11;
for(let a=29;a<400;a+=6.2+h(a,11)*5.8){if(a>50&&a<76||a>130&&a<153||h(a,12)<.18||bridged(a,333))continue;put(N(a,6.8+h(a,13)*.3),2.6+h(a,14)*1.8,h(a,15)>.7?'oak':'elm')}
for(let a=25;a<458;a+=6.6+h(a,16)*6){if(a>43&&a<72||a>139&&a<160||h(a,17)<.2||bridged(a,363))continue;put(S(a,-6.9),2.6+h(a,18)*1.8,h(a,19)>.75?'oak':'elm')}
for(let a=26;a<400;a+=8.6+h(a,20)*9){if(a>50&&a<74||a>322&&a<356||h(a,21)<.16)continue;const p=N(a,-12+(h(a,22)-.5)*5);put(p,2.4+h(a,23)*2,h(a,24)>.55?3:'elm')}
// thickets seen from above, by corners: west, east, north, south, step, height from, to, share of bushes
for(const[x0,x1,z0,z1,s,h0,h1,k]of[[603,582,836,890,6,5,10.5,.25],[524,506,836,850,5,4,8,.3],[466,450,862,884,5.6,4,7.6,.3],[392,364,808,836,6,3,6,.4],[318,298,752,782,5.4,3.4,7,.35],[262,242,704,717,5,3.4,7,.5],[420,398,790,800,5,3,6.4,.4],[618,602,628,700,6.2,1.8,4.6,.6],[588,560,628,664,7,1.6,4.2,.6],[404,392,622,634,5,2.6,5.6,.3]])
 for(let x=x1;x<x0;x+=s)for(let z=z0;z<z1;z+=s){const p=x+h(x+z*3.1,25)*s,q=z+h(x*1.7+z,26)*s;if(p>x0||q>z1||h(x*2.3+z*.7,27)<.26)continue;const bush=h(x+z*1.3,28)<k;put([-12000-p,3000+q],bush?1.2+h(x-z,29)*1.4:h0+(h1-h0)*h(x+z,30),bush?4:h(x*.9-z,31)>.9?1:'elm')}
// the hedge of young trees between the wall and the lane in the north-west: two loose rows
for(let i=0;i<34;i++){const t=i/34,p=704-t*60+h(i,33)*2.2;if(h(i,34)>.2)put([-12000-p,3000+691.4-t*19-(i%2)*2.6+h(i,35)*1.2],2.6+h(i,36)*2.6,h(i,37)<.3?4:'elm')}
// one by one: the plot, the bank, the yards, the round bushes before the halls, the fir that was left between the halves
for(const[x,z,height,kind]of[[554.4,716,7.6,'elm'],[552.6,722.8,6.4,'elm'],[584,612,5.6,'elm'],[590,688,5.8,3],[589.6,693.4,4.6,3],[588.4,704.6,6.6,3],[589,711.4,5.4,3],[587.6,717.6,6.2,3],[598.8,722.6,4.8,3],[599.2,735,5.2,3],[600,650.6,4.4,3],[599.4,641.2,3.8,3],[614.6,704.2,3.6,3],[554,551.6,5.8,3],[552,558,6.6,3],[550.4,561.4,5.4,3],[586,569.4,3.2,3],[578.6,560.4,3.6,3],
 [511.6,727.4,5.4,'elm'],[509.6,734.6,4.6,'elm'],[491.4,658,7.2,'elm'],[487.6,660.4,5.8,'elm'],[469.4,654.8,5.2,'elm'],[475.6,622,4.8,'elm'],[435.6,642,5,'elm'],[361,663.2,3.4,'elm'],[356,661.6,4.2,'elm'],[344.8,657.6,3.6,4],[359.6,627.6,5.6,'elm'],
 [333.4,640.5,1.9,4],[329.6,638.9,2.1,4],[321,635.3,2.2,4],[317,633.6,2,4],[311.4,631,1.7,4],[296.6,627.6,6.2,'elm'],[277.4,628,7,'elm'],[275.4,634.4,8.2,'elm'],[279.6,637,6.6,'elm'],[282.6,601,2.4,4],[282.4,596.4,2.2,4],
 [340.4,708.6,5.6,3],[704.4,715.6,6.8,3],[703,722,5.6,'elm'],[652.8,732.4,5.4,'elm'],[668,703,4.6,'elm'],[664.4,713,5,'elm'],[671.6,695.8,4.2,'elm'],[287,739.6,3.6,'elm'],[299,738,4.8,'elm']])put([-12000-x,3000+z],height,kind);
export const trees=T;

const wall=(P,high=2)=>fence(W(P),1,high),tin=(P,high=1.9)=>fence(W(P),4,high),pales=(P,high=1)=>fence(P,0,high);
export const fences=[
 // the long concrete wall of the green plot, open where the path leaves it
 wall([[556,541.6],[624.6,569],[624,590],[620.4,689],[615.6,748.6],[613.8,751.2],[596.8,751.4]],2.3),wall([[591,751.4],[560,749.8],[554.6,746.6],[531.2,722],[533.8,690]],2.3),wall([[533.8,690],[533.8,667],[538.4,641],[543.6,590],[546.2,558]],2.3),
 // yards west of it
 wall([[711,702],[699.8,739.6],[678.8,733.8]],2.1),tin([[678.8,733.8],[656,727.8]],2),wall([[656,727.8],[650,740],[630.6,735]],2),tin([[711,702],[689,694],[664,684.8],[662,688.6]],1.9),
 // north of the lane
 tin([[395,673.8],[379,668.8],[371.6,666]],2),wall([[367,664.4],[340,654.6],[339,646]],2),tin([[437,692],[426,687.6]],1.9),tin([[418,684.6],[399,676.8]],2),wall([[469,695.6],[455,695.4],[443,691.2]],1.9),tin([[495,697.6],[480,694]],2.1),
 // round the yard beside the path
 tin([[506.4,714.6],[510.4,739.4]],1.9),
 // south
 wall([[284,721],[307,727.2],[299.8,753.6]],2),tin([[342.4,768.6],[325,761.6],[316,758.2]],1.9),wall([[394,798.6],[373,787.2],[353,776.6]],2),tin([[420,808.6],[396.4,796.2]],1.8),wall([[459,828],[441,820.8]],2.1),wall([[430,813.8],[412,805.2]],2.1),tin([[467,836.8],[482,842.6]],1.9),wall([[540,828],[534.6,843]],2),
 wall([[648.4,854.6],[626.2,848.8],[616.4,880]],2),wall([[725.6,846.4],[700,838.4],[679.6,830.4]],2.1),
 // the stream passes under both halves: railings over its mouths
 pales(side(N,326,341,11,5)),pales(side(N,337,352,-6.3,5)),pales(side(S,356,370,6.3,5)),pales(side(S,359,373,-11,5)),
 pales(W([[510.4,692.3],[507.8,693.2]])),pales(W([[512.2,694.2],[508.6,695.3]]))];
const CAR=(x,z,turn)=>{const t=turn*Math.PI/180;return[-12000-x,3000+z,+Math.cos(t).toFixed(3),+Math.sin(t).toFixed(3)]};
export const cars=[CAR(304.6,641.2,-104),CAR(299.8,640.4,-110),CAR(291.6,636.8,64),CAR(520.6,706.4,-32),CAR(525,709,-20),CAR(467,696.6,34)];
/** the crossing with lights over the western arm of Ashimov: the stripes of both halves */
const bars=(f,a)=>Array.from({length:10},(_,i)=>{const b=-4.7+i*1.045,p=f(a,b),t=f.turn(a);return[...p,+Math.cos(t).toFixed(3),+Math.sin(t).toFixed(3),4,.45,0]});
export const marks=[...bars(N,11.5),...bars(S,11)];

// ---------------------------------------------------------------- the picture
const CONCRETE=C('#a39e92'),MAST=[[-12238,3565.4],[-12606.5,3659.6]];
export function draw(kit){
 const{X,Z,y,wire,S:soup}=kit,line=along([MAST[0],MAST[1]]),t=line.turn(9),place=streetObjects(kit,line,[Math.cos(t),Math.sin(t)]),l=Math.hypot(MAST[1][0]-MAST[0][0],MAST[1][1]-MAST[0][1]);
 // ---- two masts of the line of 220 kV and its wires over the road's northern houses
 MAST.forEach((m,i)=>{const ends=pylon(place(i*l,0,90),{h:36,base:4.2});if(i||!ends.length)return;const n=MAST[1],d=[n[0]-m[0],n[1]-m[1]],e=y(...n)-y(...m);for(const p of ends)wire(p,[p[0]+d[0],p[1]+e,p[2]+d[1]],7,.06,.13,22)});
 // ---- concrete heads where the stream goes under the road
 for(const[f,a,b,w]of[[N,333.5,11,15],[N,344.5,-6.3,15],[S,363,6.3,14],[S,366,-11,14]]){const u=f.turn(a),q=streetObjects(kit,f,[Math.cos(u),Math.sin(u)])(a,b);if(q)q.B(soup.trim,0,0,-.36,w,1.12,.32,CONCRETE,false)}
}
