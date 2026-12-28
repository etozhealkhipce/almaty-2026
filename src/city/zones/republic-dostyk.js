// Zone republic: Dostyk avenue from Beryozovaya (z 2460) up to z 3800, 1.4 km uphill to the south, 58 metres of height. Outlines and addresses come from OpenStreetMap, storeys too unless the photographs show
// another number; looks come from street photographs that were only looked at: KartaView drives 5986601 (August 2022) and 529065 (August 2017). Both look south: east is on their left, west on the right.
// Along the avenue everything is written by z and by the distance from its middle, + = east; at() turns that into a place. Houses no picture shows are not listed and keep the general look. Format: README.md here.
import {M,SHOP,P} from './kit.js';
const AXIS=[[361.9,2401.9],[366.7,2452.8],[371.2,2480.3],[380.9,2520],[404.6,2605],[424.6,2678.1],[430.5,2701.2],[473.5,2851.7],[503.8,2958.3],[518.4,3007.8],[536.9,3072],[577.6,3214.8],[610.1,3330.9],[624.9,3384.1],[669,3541.8],[679.5,3579.5],[722.3,3732.3],[758,3860.2]];
/** a point of the avenue: z along its middle, o metres to the east of it */
export const at=(z,o)=>{let i=0;while(i<AXIS.length-2&&AXIS[i+1][1]<z)i++;const[a,b]=AXIS[i],[c,d]=AXIS[i+1],l=Math.hypot(c-a,d-b),t=(z-b)/(d-b);return[a+(c-a)*t+(d-b)/l*o,z-(c-a)/l*o]};
const C=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2),r2=p=>p.map(v=>+v.toFixed(2)),strip=(z0,z1,o0,o1)=>{const Z=[z0,...AXIS.map(p=>p[1]).filter(z=>z>z0+1&&z<z1-1),z1];return[...Z.map(z=>r2(at(z,o1))),...Z.reverse().map(z=>r2(at(z,o0)))]},box4=(z0,z1,o0,o1)=>[at(z0,o0),at(z0,o1),at(z1,o1),at(z1,o0)].flatMap(r2);

// ---------------------------------------------------------------- houses
const SLAB={lv:9,kind:4,k:0,sd:.8,wall:'#b5a692',h:29.4,shape:0},ROSE='#dcc3ab',TOWER=(lv,h)=>M(lv,'#c9b299',.55,{h}),CREAM=(lv,h,o)=>({lv,kind:4,k:11,sd:.55,wall:'#ddceb0',h,shape:0,...o});
export const houses=[
 // ---- the west side: slabs of nine storeys with ochre loggias under arches, the mall in three parts, the long house with shops
 [310.1,2454,SLAB],[313,2471,{...SLAB,pass:true}],[317,2517,SLAB],[334,2552,SLAB],[352,2571,SLAB],[356,2592,{...SLAB,pass:true}],[358,2633,SLAB],[346,2547,SHOP(1,'#b9ab98',{h:4.2})],
 [401,2751,{lv:3,kind:1,k:4,sd:.5,wall:'#77726d',h:14.4,shape:0}],[412,2790,{lv:3,kind:1,k:4,sd:.5,wall:'#77726d',h:14.4,shape:0}],[412,2790,{gone:true,pass:true}],[398,2844.5,{lv:4,kind:1,k:4,sd:.5,wall:'#cfae80',h:14.8,shape:0}],
 [452,2937,{lv:5,kind:3,k:0,sd:.8,wall:'#a89a84',h:17,shape:0,shops:2}],[470.4,2998.8,M(9,'#c6c8ca',.55,{h:31})],[519.4,3192,M(17,'#cbb89f',.55,{h:54.6})],[478.4,3201,M(14,'#cbb89f',.55,{h:45.2})],
 [596.8,3452.3,{lv:1,kind:0,k:15,sd:.6,wall:'#8f9296',h:5.2,shape:0,pass:true}],[637.6,3622.5,{lv:3,kind:1,k:12,sd:.6,wall:'#7d675b',h:11.4,shape:0}],[622,3675,{lv:10,kind:4,k:0,sd:.8,wall:'#8d7567',h:31,shape:0}],[640,3697.5,{gone:true,pass:true}],[704,3799,{lv:5,kind:3,k:0,sd:.8,wall:'#a68f7b',h:17,shape:0,shops:1}],
 // ---- the east side: a rosy ensemble behind the round pavilion, blue glass, three pairs of towers with turquoise corners
 [480,2459.5,M(7,ROSE,.55,{h:24})],[470,2497.5,M(8,ROSE,.55,{h:26.3})],[446,2529,M(9,ROSE,.55,{h:29.4})],[437.6,2567,M(9,ROSE,.55,{h:29.4})],[448.4,2633,{lv:5,kind:4,k:5,sd:.4,wall:'#5f93b8',h:19,shape:0}],
 [480,2698.9,TOWER(20,64.1)],[485.1,2725,TOWER(20,64.1)],[485.4,2746,TOWER(20,64.1)],[490.4,2772,TOWER(20,64.1)],[540.5,2696.9,TOWER(20,64.1)],[545.5,2722.5,TOWER(20,64.1)],[533,2759.5,TOWER(20,64.1)],[538.3,2784,TOWER(20,64.1)],[577.6,2711.5,TOWER(20,64.1)],[582.7,2737.5,TOWER(20,64.1)],
 [483.6,2736,{lv:3,kind:1,k:12,sd:.4,wall:'#c9b299',h:10.5,shape:0}],
 // blue glass with a drum, the white house of round balconies, the brick flower of glass drums, cream stone under a red attic, a small white house
 [520,2862,{lv:12,kind:4,k:5,sd:.4,wall:'#6f97a8',h:38.4,shape:0}],[535,2930,M(13,'#ddd5c8',.55,{h:41.7,kind:4})],[557,2975,{lv:10,kind:4,k:0,sd:.2,wall:'#b5795a',h:34,shape:0}],[557,3007,{lv:7,kind:4,k:11,sd:.55,wall:'#dfcda6',h:26,shape:0}],[568,3061,{lv:2,kind:4,k:8,sd:.5,wall:'#dcccab',h:7.4,shape:1,roof:'#7d3a34'}],
 // the cream towers above the terraces, storeys as on the map
 [614.6,3151.7,CREAM(12,38.9)],[614,3147.8,CREAM(13,42,{pass:true})],[618.1,3165,CREAM(9,29.4)],[624,3190,CREAM(14,45.2)],[609.5,3185,CREAM(17,54.6,{pass:true})],[629.6,3203.2,CREAM(9,29.4)],[635.1,3220,CREAM(12,38.9)],[636,3220,CREAM(13,42,{pass:true})],
 // the white office with a glass drum (the map says two storeys, the photographs seven), the yellow gable and the cafe behind the crossing
 [670,3400.7,{lv:7,kind:4,k:4,sd:.5,wall:'#e4e3de',h:26.5,shape:0}],[678,3428.6,{lv:3,kind:4,k:8,sd:.5,wall:'#dccfaa',h:10.4,shape:2,roof:'#5d5e62'}],[683,3452.4,{lv:2,kind:1,k:8,sd:.5,wall:'#dcbf92',h:8,shape:1,roof:'#5d5e62'}],
 // the school of shell stone, white ribbons (three storeys on the map, five on the photographs), the beige end wall behind the spruces
 [703,3566,{lv:2,kind:8,k:10,sd:.3,wall:'#b39c88',h:8.6,shape:1,roof:'#6b4a3e'}],[785,3744,{lv:5,kind:4,k:12,sd:.3,wall:'#e6e7e6',h:19.8,shape:0}],[786,3812,P(5,'#cfbf9f',.5,{h:17,shape:1,roof:'#7d5a4c'})]];
/** not on the map: the brick pavilions over the stairs of the underpass, the glass shop before the long house, the dark red shop at the crossing */
const PAV=[[3677,3692,-16.9,-12.7],[3677,3692,12.7,16.9]];
export const build=[...PAV.map(q=>({ring:box4(...q),kind:1,lv:1,h:3.5,k:4,sd:.5,wall:'#9c6450',shape:0})),{...SHOP(1,'#4a3a34'),k:3,h:4,ring:box4(3713,3724,-27,-20.5),shape:0},{...SHOP(1,'#7c3f35'),k:8,h:4.4,ring:box4(3428,3436,17,23),shape:2,roof:'#5d5e62'}];

// ---------------------------------------------------------------- the ground and what stands on it
/** z of the lower end, z of the upper end, distance there and here, height there and here: walls that hold the ground or the view */
const STONE=[[3602,3630,-13.4,-13.3,1.8,1.65],[3630,3658,-13.3,-13.3,1.65,1.1]],RAMP=[[3396.5,3412.5,-14.4,-14.2,2.4,1.1],[3396.5,3396.6,-17.2,-14.4,2.4,2.4]];
/** the painted hoarding under a slanted tin roof: corner points, then along the avenue */
const HOARD=[[549,3488],[584,3476.5],[619,3465],at(3480,-16.4),at(3505,-16.4),at(3530,-16.6)].map(r2);
/** terraces of brown stone before the cream towers: blocks between flights of steps, three walls each, [distance, height over the ground at the kerb end] */
const BLOCKS=[[3147.5,3160.5],[3167,3181],[3184.5,3198],[3201.5,3214.5]],STEP=[[15.6,.95],[19.2,1.8],[22.8,2.6]],SIDE=25;
const line=(z0,z1,o0,o1,h)=>({kind:5,h,P:[r2(at(z0,o0)),r2(at(z1,o1))]});
export const fences=[...STONE.map(([a,b,c,d,h])=>line(a,b,c,d,h)),...RAMP.map(([a,b,c,d,h])=>line(a,b,c,d,h)),{kind:5,h:3,P:HOARD},...BLOCKS.flatMap(([a,b])=>[line(a,b,15.6,15.6,1),{kind:5,h:1.5,P:[r2(at(a,15.6)),r2(at(a,SIDE))]},{kind:5,h:1.5,P:[r2(at(b,15.6)),r2(at(b,SIDE))]}]),
 // the parapets of the underpass
 ...[[-1,3664.5,3677],[1,3664.5,3677],[-1,3692,3704]].flatMap(([g,a,b])=>[line(a,b,12.9*g,12.9*g,1),line(a,b,16.7*g,16.7*g,1)])];
export const clear=[strip(2706,2800,-32,-7.6),strip(2801,2873,-36,-7.6),strip(2856,2946,7.6,13),strip(3080,3250,7.6,25.5),strip(3252,3400,7.6,11),strip(3264,3300,-11.5,-7.6),strip(3396,3436,-24,-7.6),strip(3462,3532,-18.4,-14.6),strip(3598,3658,-15,-12),strip(3662,3706,-18.4,-11.6),strip(3662,3706,11.6,18.4),strip(3710,3726,-28.5,-19),strip(3734,3784,-28.5,-22.5),strip(3426,3438,15,24.5),strip(3568,3600,10.5,15)];
/** the forecourt of the mall is paved up to the kerb, so is the parking before the brick flower */
export const ground=[[2,strip(2716,2812,-22,-9.6)],[2,strip(2862,2944,14.4,25)]];

/** planted by the pictures and tried on the ground of the tiles: x, z, height, kind */
const e='elm',o='oak',s='street',w='birch';
export const trees=[
 [360.4,2496.2,17.2,s],[361.2,2501.5,17.6,s],[364.3,2512.2,16.2,e],[366.2,2520.2,15.5,s],[368.1,2528.3,17.2,s],[370.4,2536.3,17.4,o],[388.2,2597.2,14.9,s],[402,2648.9,15.2,s],[406.4,2664.9,16.6,o],[407.3,2670.1,15,s],[354.8,2490.9,13.8,s],[356.3,2499.4,16.1,e],[361.1,2519.9,12.2,e],[368.1,2542.4,15.8,s],
 [372.6,2560.8,15.6,s],[381.5,2591.4,13.7,e],[386.9,2614.2,13.2,e],[388.9,2623.5,15.4,s],[400,2660.6,16.2,e],[345,2471.6,13.9,s],[346.2,2481.3,11.1,e],[348.6,2493.7,12.9,e],[351.8,2505.3,11.5,o],[354.1,2515.8,15.1,s],[356.8,2527.5,14.7,e],[360.4,2538.9,14,e],[362,2548,13.5,o],[366.1,2560.6,13.9,e],
 [369.3,2571.6,13.6,s],[385.7,2628.3,11.3,e],[388,2638,11.6,s],[393.2,2659.1,13.7,o],[396.7,2670.7,11.2,o],[466.9,2876,12.1,s],[467.8,2882,16.8,s],[471.7,2892.7,16.6,s],[473.4,2899.6,12.6,s],[475.3,2907.2,14.6,s],[491.4,2966.6,15,s],[493.4,2974.2,15.3,s],[501,2998.7,15.7,e],[503.1,3006.5,12.4,s],
 [506.8,3017.9,12.7,o],[514.1,3042.3,14.2,s],[516.2,3052.1,12.1,e],[526.2,3083.3,14.2,s],[530.2,3098.2,14,s],[535.3,3115.3,16.6,s],[537.4,3123.1,13.7,s],[542.1,3139.3,12.8,o],[543.4,3145.7,15.9,e],[478.5,2938.2,16,e],[481,2947.3,12.5,s],[484,2957.4,13.9,e],[493.5,2986.7,14.4,e],[508.1,3036.6,15.3,s],
 [510.9,3046.5,14,e],[523,3089.2,13.7,s],[534.4,3127.2,13.6,s],[550.1,3170.7,14.1,e],[552.2,3175.5,15.7,s],[555,3188.4,12.8,e],[556.3,3194.6,15.4,e],[602.3,3351.3,17.5,s],[605.8,3367.2,17.3,s],[610.8,3384.8,16.7,s],[613.2,3394.1,17.3,s],[600.1,3374.4,19.1,s],[603.9,3382.9,17.3,s],[598.7,3395.7,17.1,s],
 [382,2463.4,14.7,e],[383.9,2472.1,16.4,o],[385.3,2479.2,14.5,o],[386.3,2486.2,16.7,o],[388.9,2495,15.8,s],[390.2,2501.8,16.1,s],[392.2,2510.2,13.8,s],[394.8,2521.7,13.2,s],[398.4,2533.2,17.9,s],[400.4,2541,13.9,s],[404.2,2556.3,13.7,o],[407.7,2569.2,15.4,o],[409.7,2577,14.7,o],[412.4,2585.4,15.2,e],
 [388.3,2464.4,10.8,s],[389.3,2474,11.7,e],[391.3,2484.1,14.1,e],[394.4,2496.3,11.1,s],[397.6,2509.2,13.7,s],[400.5,2520.5,12.7,e],[403.8,2531.9,10.7,e],[407.9,2545.2,10.8,s],[410.6,2556.6,11,e],[414.2,2568.9,10.1,e],[418.1,2581.4,10.6,s],[421.5,2593.4,13.4,s],[444.4,2677.7,14.7,e],[464.2,2773.2,15.8,e],
 [468.5,2788.9,14.9,s],[472.4,2800.6,13.8,e],[525.2,2969.7,15.5,o],[532.7,3005.4,13.6,o],[536.1,3018.1,14.2,s],[551.6,3070.5,16.6,o],[676.4,3512.2,17.8,e],[681.2,3528.5,16.9,1],[646.9,3390.1,13.4,e],[650.3,3401.3,11.6,e],[653.8,3412.7,11.7,s],[660.3,3435.2,13,e],[662.8,3445.5,13.3,e],[664.7,3454.8,12.8,e],
 [669.4,3468,13.5,s],[672.3,3478.8,13.8,e],[678.1,3500.5,14.7,s],[681.8,3512.6,13.7,e],[696.5,3585.7,13.4,e],[698.6,3593.5,16.9,e],[701.3,3604.2,16.9,s],[703.2,3609.7,15,o],[705,3618.9,16.9,o],[704.6,3595.1,17.9,e],[709.3,3612.2,17.5,s],[724.6,3664.8,14.6,o],[727.1,3673.8,17,e],[730.2,3683.4,13.8,o],
 [732.2,3694,15.3,e],[733.8,3701.6,16.9,e],[736.5,3710.8,17.4,o],[749.9,3765.5,11.8,3],[754.3,3784.6,11.9,3]];
const L=(z,d,k=1)=>[...r2(at(z,d)),d>0?Math.PI:0,k];
/** white masts of the forecourt; the rest of the lamps follows the rule of the areas */
export const lamps=[2726,2752,2778,2804].map(z=>L(z,-9.9));
export const cars=[...Array.from({length:19},(_,i)=>2737+i*2.85).filter(z=>z<2790).map(z=>[z,-12.6,-1]),...Array.from({length:22},(_,i)=>2866+i*3).filter(z=>z<2926).map(z=>[z,17.6,1])].map(([z,d,g])=>{const a=at(z,d),b=at(z,d+1);return[...r2(a),+((b[0]-a[0])*g).toFixed(3),+((b[1]-a[1])*g).toFixed(3)]});
export const boards=[[2546,-10.2,0,2],[2600,-10.2,3,2],[2986,-10.2,6,2],[3032,-10.2,1,2],[3196,-10.2,4,2],[3266,-12.6,7,2],[3332,-13,2,2],[3403,-12.9,5,2],[3468,-12.4,0,2],[3607,-14.5,3,2],[3710,-13.2,6,2],[2676,12.8,1,2],[2512,-10.4,4,1]].map(([z,d,q,k])=>[...r2(at(z,d)),165,q,k]);
export const masts=[[2816,-9.8,165,5],[3090,-9.6,165,5],[3204,-9.6,165,6],[3348,13,345,8],[3860,-9.6,165,5]].map(([z,d,a,l])=>[...r2(at(z,d)),a,l]);

// ---------------------------------------------------------------- the picture
const PALE=[.62,.61,.57],WHITE=[.72,.71,.68],STEEL=[.3,.31,.32],DARK=[.05,.052,.056],BROWN=C('#8a6455'),CAP=C('#a98672'),ROCK=C('#6d564f'),BRICK=C('#9c6450'),TEAL=[.025,.34,.3],GRASS=[.13,.17,.05],NIGHT=[.03,.036,.042];
/** gantries with signs and lights over the whole avenue; the first two hang on a rope between concrete posts */
const GANTRY=[[2672,1],[2707,1],[3541.5,0],[3582,0]];
/** yellow warnings on two legs, screens on a dark foot: z, distance; the last number is the height */
const WARN=[2752,2788,2890,2926,3788,3818].map(z=>[z,-9.9]),SCREEN=[[2717,-11.4,7.4,[.55,.09,.02],[.03,.03,.04]],[3599.3,-13.5,7.6,[.02,.12,.42],[.03,.3,.07]],[3429,-12.9,8.4,[.6,.61,.63],[.04,.05,.1]]];
/** marigolds in the islands of the crossing */
const BEDS=[[3277,3285,-21,-13],[3302,3307,-19,-15.6],[3331,3342,-19.6,-14.6]];
export function draw(kit){const{S,X,Z,T,here,y,box:B,rod,hash}=kit,post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'}),loc=(p,h=0)=>[p[0]-X,y(p[0],p[1])+h,p[1]-Z],up=(p,v)=>[p[0],p[1]+v,p[2]];
 /** four points and the side they look to, wound the right way whatever the order */
 const quad=(m,a,b,c,d,n,col)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),g=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];g<0?m.quad(d,c,b,a,n,null,col):m.quad(a,b,c,d,n,null,col)};
 /** the house under a point: its floor, and its outline with a normal at every corner */
 const house=(hx,hz)=>{const x=hx-X,z=hz-Z;for(const b of S.bs||[]){if(b.gone||b.part)continue;const Q=b.P;let c=false;for(let i=0,j=Q.length-2;i<Q.length;j=i,i+=2)if((Q[i+1]>z)!==(Q[j+1]>z)&&x<(Q[j]-Q[i])*(z-Q[i+1])/(Q[j+1]-Q[i+1])+Q[i])c=!c;if(!c)continue;
   const E=S.planes[b.ix],n=Q.length/2,V=Array.from({length:n},(_,i)=>[Q[i*2],Q[i*2+1]]),N=V.map((v,i)=>{const q=V[(i+1)%n],dx=q[0]-v[0],dz=q[1]-v[1],l=Math.hypot(dx,dz)||1;return[dz/l,-dx/l,l]}),K=V.map((v,i)=>{const a=N[(i+n-1)%n],k=N[i],q=[a[0]+k[0],a[1]+k[1]],l=Math.hypot(...q)||1,m=Math.min(1.6,1/Math.max(.4,(q[0]*k[0]+q[1]*k[1])/l));return[q[0]/l*m,q[1]/l*m,a[0]*k[1]-a[1]*k[0]]});
   return{V,N,K,y:(u,v,h)=>E.a+E.gx*u+E.gz*v+h}}return null};
 /** a band round a house from h0 to h1, `out` metres before the wall, on the edges that `pick` takes; top and bottom closed when `lid` */
 const ring=(H,m,h0,h1,out,col,pick=()=>true,lid=true,out1=out)=>{const n=H.V.length,p=(i,o,h)=>{const v=H.V[i],k=H.K[i],a=v[0]+k[0]*o,b=v[1]+k[1]*o;return[a,H.y(a,b,h),b]};for(let i=0;i<n;i++){const j=(i+1)%n,N=H.N[i];if(N[2]<.05||!pick(H.V[i][0]+X,H.V[i][1]+Z,N,H.K[i][2],H.K[j][2]))continue;quad(m,p(i,out,h0),p(j,out,h0),p(j,out1,h1),p(i,out1,h1),[N[0],0,N[1]],col);if(lid){quad(m,p(i,out1,h1),p(j,out1,h1),p(j,-.1,h1),p(i,-.1,h1),[0,1,0],col);quad(m,p(i,out,h0),p(j,out,h0),p(j,-.1,h0),p(i,-.1,h0),[0,-1,0],col)}}};
 /** a wall from left to right as seen from outside: at(along, up, out), boxes and panes on it */
 const wall=(hx,hz,ax,az,bx,bz)=>{const H=house(hx,hz);if(!H)return null;const l=Math.hypot(bx-ax,bz-az),tx=(bx-ax)/l,tz=(bz-az)/l,nx=-tz,nz=tx,pt=(u,h,o)=>{const x=ax-X+tx*u+nx*o,z=az-Z+tz*u+nz*o;return[x,H.y(x,z,h),z]};return{L:l,H,pt,n:[nx,0,nz],B:(m,u,h,o,w,hh,d,c)=>B(m,...pt(u,h,o),tx,tz,w,hh,d,c,true),G:(u0,u1,h0,h1,c,o=.12,m=S.gl)=>quad(m,pt(u0,h0,o),pt(u1,h0,o),pt(u1,h1,o),pt(u0,h1,o),[nx,0,nz],c)}};
 /** a drum or a cone round a point on the floor of a house */
 const drum=(H,cx,cz,m,r0,h0,r1,h1,c,n=24)=>{const x=cx-X,z=cz-Z,p=(k,r,h)=>{const a=k*Math.PI*2/n;return[x+Math.cos(a)*r,H.y(x,z,h),z+Math.sin(a)*r]};for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,l=Math.hypot(r1-r0,h1-h0)||1,N=[Math.cos(a)*(h1-h0)/l,(r0-r1)/l,Math.sin(a)*(h1-h0)/l];quad(m,p(k,r0,h0),p(k+1,r0,h0),p(k+1,r1,h1),p(k,r1,h1),h1===h0?[0,r1<r0?1:-1,0]:N,c)}};

 // ---- slabs of nine storeys: columns of loggias with ochre fronts, the uppermost under an arch
 for(const[hx,hz,...q]of[[317,2517,326.4,2537.2,319.6,2473.2],[358,2633,367.4,2659.8,361.1,2594.1],[352,2571,360.6,2589.2,357.9,2561.9]]){const W=wall(hx,hz,...q);if(!W)continue;const n=Math.round(W.L/6.4),b=W.L/n;for(let i=0;i<n;i++){const u=(i+.5)*b;for(let f=1;f<9;f++){const h=1.4+f*3.1;W.G(u-1.5,u+1.5,h+.9,h+2.5,NIGHT,.07,S.met);W.B(S.trim,u,h+.4,.3,3.1,1.05,.6,C(hash(i*7,f*3,hx)<.3?'#8f8a80':'#9c8748'));for(const g of[-1,1])W.B(S.trim,u+g*1.6,h+1.2,.22,.18,3.1,.44,C('#b5a692'))}
   const p=(a,r)=>W.pt(u+Math.cos(a)*r,28.4+Math.sin(a)*r*.75,.24);for(let k=0;k<6;k++){const a=k*Math.PI/6,c=a+Math.PI/6;quad(S.trim,p(a,1.45),p(a,1.75),p(c,1.75),p(c,1.45),W.n,C('#c4b6a2'));quad(S.met,W.pt(u,28.35,.2),p(a,1.45),p(c,1.45),W.pt(u,28.35,.2),W.n,NIGHT)}}}

 // ---- the mall: a long wall of grey panels over a glass ground floor; towards the crossing its lower edge sweeps up to a point and leaves a prow of glass
 {const W=wall(412,2790,430.7,2820.3,408.9,2743.8);if(W){const top=16,LINE=[.42,.44,.46],low=u=>{const v=Math.max(0,1-(W.L-u)/20);return 4.6+10.5*v**2.2},n=40,d=W.L/n;for(let i=0;i<n;i++){const u=i*d,v=u+d,a=low(u),b=low(v),t=.92+.16*hash(i,3,91),col=[.2*t,.185*t,.18*t];
    quad(S.trim,W.pt(u,a,.45),W.pt(v,b,.45),W.pt(v,top,.45),W.pt(u,top,.45),W.n,col);quad(S.gl,W.pt(u,-.6,.1),W.pt(v,-.6,.1),W.pt(v,b,.1),W.pt(u,a,.1),W.n,v>W.L-22?[.1,.19,.27]:NIGHT);quad(S.met,W.pt(u,a-.5,.75),W.pt(v,b-.5,.75),W.pt(v,b+.25,.75),W.pt(u,a+.25,.75),W.n,LINE);quad(S.met,W.pt(u,a-.5,.1),W.pt(v,b-.5,.1),W.pt(v,b-.5,.75),W.pt(u,a-.5,.75),[0,-1,0],LINE);
    if(!(i%2))W.B(S.met,u,Math.min(a,b)/2,.16,.09,Math.min(a,b),.1,[.2,.21,.22])}
   for(const h of[7.6,10.4,13.2])for(let i=0;i<14;i++){const a=i*W.L/14,b=Math.min(W.L,a+W.L/14);if(low(b)<h-.3)W.B(S.trim,(a+b)/2,h,.47,b-a,.07,.05,[.1,.095,.09])}W.B(S.met,W.L/2,top+.15,.2,W.L+.8,.55,1.2,LINE);
   // the forecourt: a dark flat cover over the tables of the cafes
   W.B(S.met,30,3.35,2.2,50,.16,3.6,DARK);for(let u=6;u<56;u+=6){const p=W.pt(u,0,3.8);rod(S.met,[p[0],y(p[0]+X,p[2]+Z)-.1,p[2]],W.pt(u,3.35,3.8),.05,STEEL);post(p[0],p[2],.14)}}
  const V=[[408.9,2743.8],[398.7,2750.3],[396.5,2752.3],[395.2,2754.4],[394.6,2756],[394.6,2760.8]];for(let i=0;i<V.length-1;i++){const G=wall(401,2751,...V[i],...V[i+1]);if(!G)continue;const t0=16-i*i*.13,t1=16-(i+1)*(i+1)*.13;G.G(0,G.L,-.6,8.4,[.09,.18,.27],.15);quad(S.gl,G.pt(0,8.4,.15),G.pt(G.L,8.4,.15),G.pt(G.L,t1,.15),G.pt(0,t0,.15),G.n,[.3,.37,.41]);
   quad(S.met,G.pt(0,t0-1.1,.8),G.pt(G.L,t1-1.1,.8),G.pt(G.L,t1+.4,.8),G.pt(0,t0+.4,.8),G.n,[.42,.44,.46]);quad(S.met,G.pt(0,t0-1.1,.1),G.pt(G.L,t1-1.1,.1),G.pt(G.L,t1-1.1,.8),G.pt(0,t0-1.1,.8),[0,-1,0],[.36,.38,.4]);quad(S.met,G.pt(0,t0+.4,-1),G.pt(G.L,t1+.4,-1),G.pt(G.L,t1+.4,.8),G.pt(0,t0+.4,.8),[0,1,0],[.42,.44,.46]);G.B(S.met,G.L/2,8.4,.2,G.L,.14,.12,[.2,.21,.22]);for(let u=0;u<G.L;u+=1.7)G.B(S.met,u,7.4,.2,.07,15.4,.12,[.2,.21,.22])}}
 // its southern part: a wall of yellow stone that rises to a round white shoulder, a ribbon of blue glass, a fan of rays
 {const W=wall(398,2844.5,438.6,2848.2,430.7,2820.3);if(W){const t=u=>15.2+3.6*(u/W.L)**1.3-(u>W.L-3?(u-W.L+3)**2*.16:0),n=16,c=C('#cfae80');for(let i=0;i<n;i++){const u=i*W.L/n,v=(i+1)*W.L/n;quad(S.trim,W.pt(u,3.4,.3),W.pt(v,3.4,.3),W.pt(v,t(v),.3),W.pt(u,t(u),.3),W.n,c);quad(S.trim,W.pt(u,14,-.1),W.pt(v,14,-.1),W.pt(v,t(v),-.1),W.pt(u,t(u),-.1),W.n.map(q=>-q),c);quad(S.trim,W.pt(u,t(u),-.4),W.pt(v,t(v),-.4),W.pt(v,t(v),.55),W.pt(u,t(u),.55),[0,1,0],WHITE);quad(S.trim,W.pt(u,t(u)-.45,.55),W.pt(v,t(v)-.45,.55),W.pt(v,t(v),.55),W.pt(u,t(u),.55),W.n,WHITE)}
   W.G(0,W.L,-.6,3.3,NIGHT,.2);W.B(S.trim,W.L/2,3.45,.5,W.L,.35,1,PALE);W.G(1.5,14.5,7.4,9.8,[.07,.13,.2],.36);for(let k=0;k<5;k++)W.B(S.met,1.5+k*3.25,8.6,.4,.1,2.4,.08,STEEL);for(let k=-3;k<4;k++){const a=k*.42;rod(S.met,W.pt(21,12.4,.45),W.pt(21+Math.sin(a)*1.9,12.4+Math.cos(a)*1.9,.45),.09,[.12,.08,.04])}W.B(S.met,21,11.8,.4,4,.5,.08,[.12,.08,.04])}}
 // ---- the long house: the end wall of pale slabs with a hoarding over four storeys, blue boards over the shops
 {const W=wall(452,2937,445.8,2882.4,429.4,2887.1);if(W){W.B(S.trim,W.L/2,9,.06,W.L,15.8,.12,C('#c5b69e'));W.B(S.met,7.6,10.6,.18,10.5,11,.12,[.07,.022,.04]);W.B(S.met,W.L/2,3.5,.3,W.L-1,.8,.3,[.03,.1,.3])}const E=wall(452,2937,467.2,2956.3,445.8,2882.4);if(E)for(let k=0;k<9;k++)E.B(S.met,5+k*8,3.5,.26,6.2,.75,.26,[[.03,.1,.3],[.45,.44,.42],[.05,.06,.07]][k%3])}
 // ---- the pale house of 91/2: white arches on the roof, white piers
 {for(const q of[[475.3,2981.4,457.4,2986.8],[483.6,3010.8,475.3,2981.4]]){const W=wall(470.4,2998.8,...q);if(!W)continue;const m=W.L/2,n=Math.round(W.L/4.4);for(let i=0;i<=n;i++)W.B(S.trim,Math.min(W.L-.3,Math.max(.3,i*W.L/n)),16,.2,.5,30,.4,WHITE);W.B(S.trim,m,31.2,.2,W.L+.6,.7,.8,WHITE);for(let k=0;k<10;k++){const p=a=>W.pt(m+Math.cos(a)*5.2,31.2+Math.sin(a)*4,0),a=k*Math.PI/10;rod(S.trim,p(a),p(a+Math.PI/10),.32,WHITE)}W.G(m-4.4,m+4.4,31.5,33.6,[.16,.2,.23],-.1)}}
 // ---- the tower at Snegin street: bands of stone round every floor, grey glass on the round corner
 {const H=house(519.4,3192);if(H)for(let f=1;f<17;f++)ring(H,S.trim,1.2+f*3.15,1.75+f*3.15,.32,C('#d6c6ad'))}

 // ---- towers with turquoise glass on the corners
 for(const[dx,dz]of[[0,0],[5.3,46.9],[60.4,-2.3],[53.2,59.2],[97.5,12.4]]){const w1=(hx,hz,a,b,c,d,...U)=>{const W=wall(hx+dx,hz+dz,a+dx,b+dz,c+dx,d+dz);if(W)for(const[u0,u1]of U){W.G(u0,Math.min(u1,W.L),4,62,TEAL,.16);for(let h=6.5;h<62;h+=9.3)W.B(S.met,(u0+Math.min(u1,W.L))/2,h,.17,Math.min(u1,W.L)-u0,.16,.06,[.16,.42,.38])}};
  w1(480,2698.9,492.3,2695.1,465.5,2702.15,[0,2],[17.4,20],[25.6,28]);w1(480,2698.9,465.5,2702.15,468,2711,[0,1.9],[7,9.3]);w1(485.1,2725,470.6,2720.55,473,2729.05,[0,1.9],[6.8,9]);w1(485.1,2725,473,2729.05,499.75,2721.95,[0,2],[7.6,10.2],[25.6,28])}
 // ---- the rosy ensemble: pale cornices round every other floor
 for(const[a,b,l]of[[480,2459.5,7],[470,2497.5,8],[446,2529,9],[437.6,2567,9]]){const H=house(a,b);if(H){for(let f=2;f<l;f+=2)ring(H,S.trim,1.1+f*3.15,1.6+f*3.15,.28,C('#eadccb'));ring(H,S.trim,1.4+l*3.1-.6,1.4+l*3.1+.5,.55,C('#eadccb'))}}
 // ---- blue glass: the drum with its silver crown
 {const H=house(520,2862);if(H){drum(H,512.6,2861.6,S.gl,6.9,-.5,6.9,38.6,[.055,.15,.2]);for(let h=4;h<38;h+=3.2)drum(H,512.6,2861.6,S.met,6.95,h,6.95,h+.18,[.13,.2,.23]);drum(H,512.6,2861.6,S.met,7.2,38.4,7.2,41,[.5,.53,.55]);drum(H,512.6,2861.6,S.met,7.2,41,.01,41.1,[.4,.42,.43])}}
 // ---- white balconies round every floor over blue glass
 {const H=house(535,2930);if(H){const f=(x,z,N)=>N[0]<.75;ring(H,S.gl,3.4,40.6,.06,[.05,.12,.2],f,false);for(let k=1;k<13;k++)ring(H,S.trim,.9+k*3.12,2+k*3.12,1.05,C('#ddd5c8'),f);ring(H,S.met,40.8,41.6,1.5,[.09,.1,.12],f)}}
 // ---- the brick flower: glass on the round petals, two storeys of pale stone below, a white crown
 {const H=house(557,2975);if(H){const f=(x,z,N,a,b)=>a>0&&b>0&&N[2]<2.6;ring(H,S.gl,7.4,29.6,.16,[.3,.35,.36],f,false);for(let h=7.4;h<30;h+=3.15)ring(H,S.trim,h,h+.22,.26,WHITE,f);ring(H,S.trim,.3,6.6,.14,C('#cdb8a4'),f,false);ring(H,S.trim,6.6,7.4,.4,C('#a8623f'),f);ring(H,S.trim,29.6,33,.2,C('#d8c4b2'),f);ring(H,S.trim,33,33.6,.9,PALE,f)}}
 // ---- cream stone: dark glass towards the crossing, three glazed bays on the avenue, a red attic
 {const c=C('#e2d2ae'),N=wall(557,3007,567.6,2995.6,545.5,3002.5);if(N){N.G(9,21.5,3.6,19,[.05,.08,.09],.5);N.B(S.trim,15.2,19.4,.4,13.6,.8,1.1,c);N.B(S.trim,15.2,3.2,.4,13.6,.8,1.1,c);for(let u=9;u<22;u+=1.56)N.B(S.met,u,11.3,.55,.08,15.2,.08,[.2,.2,.17]);N.B(S.trim,15.2,22.6,.3,14.4,.6,1.4,c);ring(N.H,S.trim,25.2,26.2,.7,c);ring(N.H,S.trim,26.2,29,.25,C('#6b2622'),undefined,true,-1.3)}
  const W=wall(557,3007,545.5,3002.5,547.5,3012.6);if(W)for(const u of[1,4.2,7.4]){W.G(u,u+2.2,3.6,22.6,[.13,.25,.32],.45);for(let h=3.6;h<23;h+=3.8)W.B(S.trim,u+1.1,h,.4,2.6,.3,.9,c)}}

 // ---- the cream towers: two storeys of brown stone, tall dark glass, a column of loggias, a cornice
 {const c=C('#ddceb0'),blue=[.045,.06,.12],cut=[[614.6,3151.7,38.9,584.15,3142.5,591.55,3167.2,[[5,9.5],[14.5,17]],21.5],[614.6,3151.7,38.9,635.4,3127.3,584.15,3142.5,[[8,11],[20,25],[34,39],[44,46.5]],49.5],[624,3190,45.2,604.55,3173.75,613.3,3202.95,[[4,6.5],[10,20],[24,26.5]],0],[635.1,3220,38.9,606.05,3214.85,613.25,3239.75,[[9,17],[21,23]],3.6],[635.1,3220,38.9,656.95,3200.35,606.05,3214.85,[[6,9],[18,23],[32,37]],47.5],[635.1,3220,38.9,613.25,3239.75,664.1,3225.2,[[8,11],[20,25],[34,39]],3.4]];
  for(const[hx,hz,h,a,b,q,d,U,u]of cut){const W=wall(hx,hz,a,b,q,d);if(!W)continue;W.B(S.trim,W.L/2,4,.1,W.L+.1,.5,.4,CAP);W.B(S.trim,W.L/2,7.2,.2,W.L+.3,.7,.7,c);const n=Math.round(W.L/3.4);for(let i=0;i<n;i++)W.B(S.trim,i*W.L/n+.35,5.6,.12,1.15,2.8,.24,BROWN);for(const[u0,u1]of U){W.G(u0,u1,8.4,h-3,blue,.16);for(let k=0;k<=(u1-u0)/1.25;k++)W.B(S.met,u0+k*1.25,h/2+2.7,.2,.09,h-11.4,.07,[.25,.24,.21]);W.B(S.trim,(u0+u1)/2,h-2.7,.2,u1-u0+.8,.6,.5,c)}
   if(u)for(let k=9.4;k<h-4;k+=3.15){W.G(u-1.5,u+1.5,k,k+1.9,NIGHT,.14,S.met);W.B(S.trim,u,k+.25,.3,3,.85,.5,WHITE)}W.B(S.trim,W.L/2,h-.4,.4,W.L+.9,.9,.9,c)}}
 // the terraces: walls of brown stone with posts, each level is as high as the next one down is wide; the avenue climbs along them, so every block stands higher than the last
 for(const[a,b]of BLOCKS){if(!here(...at((a+b)/2,19)))continue;const zc=(a+b)/2,Y=(z,o)=>y(...at(z,o)),base=Y(b,15.6),pt=(z,o,h)=>{const p=at(z,o);return[p[0]-X,h,p[1]-Z]};
  STEP.forEach(([o0,h],i)=>{const o1=i<2?STEP[i+1][0]:SIDE,top=base+h-.35,lo=Y(a,o0)-.4,below=i?base+STEP[i-1][1]-.5:lo;quad(S.trim,pt(a,o0,top),pt(b,o0,top),pt(b,o1,top),pt(a,o1,top),[0,1,0],i===1?C('#8d7466'):GRASS);
   const p0=at(a,o0),p1=at(b,o0),l=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),tx=(p1[0]-p0[0])/l,tz=(p1[1]-p0[1])/l,mid=at(zc,o0);B(S.trim,mid[0]-X,(top+.3+below)/2,mid[1]-Z,tx,tz,l,top+.3-below,.4,BROWN);B(S.trim,mid[0]-X,top+.36,mid[1]-Z,tx,tz,l+.2,.12,.6,CAP);
   for(let k=0;k<=3;k++){const q=at(a+(b-a)*k/3,o0);B(S.trim,q[0]-X,(top+.75+below)/2,q[1]-Z,tx,tz,.75,top+.75-below,.75,BROWN);B(S.trim,q[0]-X,top+.8,q[1]-Z,tx,tz,.95,.14,.95,CAP)}
   for(const z of[a,b]){const q=at(z,(o0+o1)/2);B(S.trim,q[0]-X,(top+.3+lo)/2,q[1]-Z,-tz,tx,o1-o0+.4,top+.3-lo,.4,BROWN)}
   // clipped thujas and junipers in the beds
   if(i!==1)for(let z=a+1.6;z<b-1;z+=2.5){const q=at(z,(o0+o1)/2),r=hash(q[0],q[1],93),v=.9+r*1.5;B(S.trim,q[0]-X,top+v/2,q[1]-Z,.8,.6,.85,v,.85,[.035+.03*r,.075+.05*r,.025]);B(S.trim,q[0]-X,top+v*.55,q[1]-Z,.6,-.8,1.15,v*.8,1.15,[.03+.03*r,.07+.04*r,.022])}})}
 // steps between the blocks climb from the pavement to the level of the door
 BLOCKS.slice(0,-1).forEach(([,a],i)=>{const b=BLOCKS[i+1][0],z=(a+b)/2;if(!here(...at(z,19)))return;const y0=y(...at(z,15.4)),q=at(z,16),v=at(z+1,16),l=Math.hypot(v[0]-q[0],v[1]-q[1]);for(let k=0;k<13;k++){const p=at(z,15.7+k*.72),h=(k+1)*.155;B(S.trim,p[0]-X,y0+h/2-.2,p[1]-Z,(v[0]-q[0])/l,(v[1]-q[1])/l,b-a-.3,h+.4,.74,k%2?C('#a08a7c'):C('#8f7a6d'))}});

 // ---- the white office: a curtain of dark glass, a row of windows above, on the corner a glass drum that widens to a yellow ring
 {const N=wall(670,3400.7,684.5,3387.5,664,3393.2);if(N){N.G(.6,13.6,.8,18.6,[.04,.07,.085],.2);for(let u=.6;u<14;u+=1.3)N.B(S.met,u,9.7,.26,.07,17.8,.08,[.12,.15,.16]);for(let h=3.6;h<18;h+=3)N.B(S.met,7.1,h,.26,13,.07,.08,[.12,.15,.16]);for(let k=0;k<6;k++)N.G(1+k*2.15,2.7+k*2.15,20.6,23.2,[.06,.09,.11],.14);for(let f=0;f<6;f++)N.G(15.6,17.3,2.4+f*3.7,4.2+f*3.7,[.06,.09,.11],.14);
   const H=N.H,cx=665.8,cz=3402;drum(H,cx,cz,S.trim,8.45,-.5,8.45,12.6,C('#e4e3de'));for(let h=2;h<12;h+=3.7)drum(H,cx,cz,S.gl,8.5,h,8.5,h+2.3,[.12,.24,.33]);drum(H,cx,cz,S.gl,8.45,12.6,10.4,27.2,[.028,.036,.045]);for(let k=0;k<8;k++){const h=12.8+k*1.9,r=8.5+(h-12.6)*1.95/14.6;drum(H,cx,cz,S.met,r+.03,h,r+.06,h+.12,[.16,.17,.18])}for(let k=0;k<24;k++){const a=k*Math.PI/12,p=(r,h)=>{const x=cx-X+Math.cos(a)*r,z=cz-Z+Math.sin(a)*r;return[x,H.y(cx-X,cz-Z,h),z]};rod(S.met,p(8.5,12.6),p(10.45,27.2),.05,[.16,.17,.18])}
   drum(H,cx,cz,S.met,10.7,27,10.7,28.3,[.5,.34,.03]);drum(H,cx,cz,S.met,10.4,27.05,10.7,27,[.3,.2,.03]);drum(H,cx,cz,S.trim,10.7,28.3,.01,28.35,[.35,.35,.33])}
  const E=wall(670,3400.7,689.6,3403.3,684.5,3387.5),W=wall(670,3400.7,665.4,3410.6,689.6,3403.3);for(const q of[E,W])if(q)for(let f=0;f<7;f++)for(let u=2;u<q.L-1.6;u+=3.2)q.G(u,u+1.8,1.5+f*3.6,3.4+f*3.6,[.06,.09,.11],.12)}
 // the porch of the cafe: two pairs of columns and a pediment
 {const p=at(3452,20.6),q=at(3453,20.6);if(here(...p)){const Y=y(...p),l=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,c=C('#e0c89c'),b=(u,v,h,w,hh,d,k)=>B(S.trim,p[0]-X+tx*u+tz*v,Y+h,p[1]-Z+tz*u-tx*v,tx,tz,w,hh,d,k,true);for(const u of[-2.4,-1.7,1.7,2.4]){b(u,-1.2,1.5,.36,3.2,.36,c);post(p[0]-X+tx*u-tz*1.2,p[1]-Z+tz*u+tx*1.2,.25)}b(0,.1,3.3,5.8,.5,3.1,c);b(0,.1,3.75,4.6,.45,3,C('#5d5e62'));b(0,.1,4.15,2.6,.4,3,C('#5d5e62'))}}

 // ---- walls that hold the ground: concrete before the petrol station, brown stone with a balustrade below the hotel. Level pieces, each a step higher than the last
 const pieces=(P,step,f)=>{const L=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),n=Math.max(1,Math.round(L/step)),tx=(P[1][0]-P[0][0])/L,tz=(P[1][1]-P[0][1])/L;for(let i=0;i<n;i++){const t=(i+.5)/n,x=P[0][0]+(P[1][0]-P[0][0])*t,z=P[0][1]+(P[1][1]-P[0][1])*t;if(here(x,z))f(x,z,tx,tz,L/n,t,i,n)}};
 for(const[a,b,c,d,h0,h1]of STONE)pieces([at(a,c),at(b,d)],2.6,(x,z,tx,tz,l,t)=>{const Y=y(x,z),h=h0+(h1-h0)*t,r=hash(x,z,95),k=.85+.3*r;B(S.trim,x-X,Y+h/2-.3,z-Z,tx,tz,l+.03,h+.6,.5,ROCK.map(v=>v*k));for(const e of[-.3,.02,.31])B(S.trim,x-X+tx*e*l-tz*.02,Y+.3+(h-.6)*((r*7+e*3)%1+1)%1,z-Z+tz*e*l+tx*.02,tx,tz,l*.27,.34,.54,ROCK.map(v=>v*(1.25-.5*((r*13+e)%1))));B(S.trim,x-X,Y+h+.05,z-Z,tx,tz,l+.05,.14,.66,C('#8a7a70'));for(let k=-1;k<2;k++)B(S.trim,x-X+tx*k*l*.33,Y+h+.36,z-Z+tz*k*l*.33,tx,tz,.16,.5,.16,C('#7b6a62'));B(S.trim,x-X,Y+h+.68,z-Z,tx,tz,l+.05,.14,.24,C('#7b6a62'))});
 for(const[a,b,c,d,h0,h1]of RAMP){pieces([at(a,c),at(b,d)],1.5,(x,z,tx,tz,l,t)=>{const Y=y(x,z),h=h0+(h1-h0)*t;B(S.trim,x-X,Y+h/2-.25,z-Z,tx,tz,l+.02,h+.5,.36,C('#8b857b').map(v=>v*(.94+.12*hash(x,z,96))))})}

 // ---- the painted hoarding: abstract green, snowy mountains, deep blue, crimson, by turns; a tin roof leans out over the pavement on steel brackets
 {const INK=['#5d9a8a','#7f9fb8','#2d4470','#72a593','#8d9aa3','#99506a','#7fa3ba','#38507c'].map(C);let k=0;for(let i=0;i+1<HOARD.length;i++)pieces([HOARD[i],HOARD[i+1]],4,(x,z,tx,tz,l,t,j)=>{const Y=y(x,z),nx=-tz*-1,nz=-tx,c=INK[(i*3+(j>>1))%8],H=3.1,P=(u,h,o)=>[x-X+tx*u+nx*o,Y+h,z-Z+tz*u+nz*o],n=[nx,0,nz];k++;B(S.trim,x-X,Y+H/2-.2,z-Z,tx,tz,l+.02,H+.4,.1,c,true);B(S.trim,x-X,Y+.12,z-Z,tx,tz,l+.02,.7,.2,[.4,.4,.38]);
   // peaks or facets, drawn from the place only
   for(let q=0;q<4;q++){const r=hash(x+q*3,z,97),u=(q-1.5)*l/4,h=.9+r*1.7,m=(i*3+(j>>1))%8,v=m===1||m===4||m===6?[.6,.66,.72]:c.map(p=>p*(.6+.9*r)+.03);quad(S.trim,P(u-l*.17,.5,.07),P(u+l*.17,.5,.07),P(u+(r-.5)*l*.12,.5+h,.07),P(u+(r-.5)*l*.12,.5+h,.07),n,v)}
   quad(S.met,P(-l/2,H,-.25),P(l/2,H,-.25),P(l/2,H+.75,1.35),P(-l/2,H+.75,1.35),[-nx*.42,.9,-nz*.42],[.2,.2,.19]);quad(S.met,P(-l/2,H-.03,-.25),P(l/2,H-.03,-.25),P(l/2,H+.72,1.35),P(-l/2,H+.72,1.35),[nx*.42,-.9,nz*.42],[.12,.12,.115]);rod(S.met,P(0,H-.7,.06),P(0,H+.6,1.2),.035,STEEL)})}

 // ---- the hotel: cream balconies round every floor; before it the brown house on white columns
 {const H=house(622,3675);if(H)for(let f=1;f<10;f++)ring(H,S.trim,.7+f*3.05,1.75+f*3.05,1.35,C('#d2c2a8'),(x,z,N)=>N[2]>1.2)}
 for(const q of[[657,3638.3,645.8,3598.9],[645.8,3598.9,618.2,3606.6]]){const W=wall(637.6,3622.5,...q);if(!W)continue;W.G(0,W.L,-.4,3.2,NIGHT,.1);W.B(S.trim,W.L/2,3.6,1.2,W.L+2,.6,2.6,C('#4c3f39'));for(let u=.6;u<W.L;u+=3.6){const p=W.pt(u,0,2);W.B(S.trim,u,1.4,2,.42,4.2,.42,WHITE);post(p[0],p[2],.3)}}

 // ---- the underpass: brick parapets, dark steps going down, a bent roof on white struts; between the stairs a pavilion of brick with a ribbon of glass
 for(const[g,a,b,k]of[[-1,3664.5,3677,1],[1,3664.5,3677,1],[-1,3692,3704,-1]]){const m=at((a+b)/2,14.8*g);if(!here(...m))continue;const p=at(a,14.8*g),q=at(b,14.8*g),l=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,Y0=y(...p),Y1=y(...q),P=(u,h,v)=>[p[0]-X+tx*u-tz*v,Y0+(Y1-Y0)*u/l+h,p[1]-Z+tz*u+tx*v];
  for(const v of[-1.9,1.9])for(let i=0;i<4;i++){const c=P((i+.5)*l/4,.35,v);B(S.trim,c[0],c[1],c[2],tx,tz,l/4+.02,1.3,.36,BRICK);B(S.trim,c[0],c[1]+.7,c[2],tx,tz,l/4+.02,.12,.5,PALE)}{const c=P(k>0?.2:l-.2,.35,0);for(const v of[-1.6,1.6]){const u=P(k>0?.2:l-.2,.35,v);B(S.trim,u[0],u[1],u[2],-tz,tx,.8,1.3,.36,BRICK)}}
  for(let i=0;i<8;i++){const c=P((i+.5)*l/8,.17,0),d=.2-.022*(k>0?i:7-i);B(S.trim,c[0],c[1],c[2],tx,tz,l/8+.01,.05,3.4,[d,d*.96,d*.9])}
  const n=6,top=u=>2.55+1.1*Math.sin(Math.PI*(.18+.62*(k>0?u/l:1-u/l)));for(let i=0;i<n;i++){const u=-.6+(l+1.2)*i/n,v=-.6+(l+1.2)*(i+1)/n,Q=[P(u,top(u),-2.5),P(v,top(v),-2.5),P(v,top(v),2.5),P(u,top(u),2.5)];quad(S.gl,...Q,[0,1,0],[.4,.44,.42]);quad(S.trim,...Q,[0,-1,0],[.3,.33,.31]);rod(S.met,P(u,top(u)+.03,-2.5),P(u,top(u)+.03,2.5),.05,PALE);for(const w of[-2.5,0,2.5])rod(S.met,P(u,top(u)+.03,w),P(v,top(v)+.03,w),.05,PALE)}
  for(const v of[-1.9,1.9])for(let i=0;i<3;i++){const u=(i+.5)*l/3;for(const d of[-1.3,-.45,.45,1.3])rod(S.met,P(u+d*.25,.95,v),P(u+d,top(u+d),v*1.2),.045,WHITE)}}
 for(const[a,b,c,d]of PAV){const g=Math.sign(c),o=g<0?d:c,p=at(a,o),q=at(b,o);if(!here(...at((a+b)/2,(c+d)/2)))continue;const l=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,Y=(y(...p)+y(...q))/2,nx=g<0?tz:-tz,nz=g<0?-tx:tx,b1=(m,u,h,v,w,hh,dd,k)=>B(m,p[0]-X+tx*u+nx*v,Y+h,p[1]-Z+tz*u+nz*v,tx,tz,w,hh,dd,k,true);b1(S.gl,l/2,2.1,.08,l-2.4,1.5,.08,NIGHT);for(let u=1.4;u<l-1;u+=1.5)b1(S.met,u,2.1,.13,.07,1.5,.06,DARK);
  // a flat vault of tin
  for(let i=0;i<4;i++){const f=j=>3.55+.8*Math.sin(Math.PI*j/4),w=j=>.9-(6)*j/4,e=j=>[[-.4,f(j),w(j)],[l+.4,f(j),w(j)]].map(([u,h,v])=>[p[0]-X+tx*u+nx*v,Y+h,p[1]-Z+tz*u+nz*v]),[A,E]=e(i),[D,F]=e(i+1);quad(S.met,A,E,F,D,[0,1,0],[.13,.135,.13]);quad(S.met,A,E,F,D,[0,-1,0],[.08,.08,.08])}}

 // ---- shops of the long brown house: a terrace a step above the pavement, red posts under a dark cover, blue barrels of glass over the doors, a flight of steps along the wall
 {const W=wall(704,3799,726,3854.6,693.6,3735);if(W){const u0=W.L-46,l=45,G=(u,o)=>{const p=W.pt(u,0,o);return y(p[0]+X,p[2]+Z)-p[1]};for(let k=0;k<10;k++){const u=u0+(k+.5)*l/10,g=G(u,2.2);W.B(S.trim,u,(g-.3+Math.max(g+.12,.1))/2,2.3,l/10+.01,Math.max(g+.12,.1)-g+.3,4.2,C('#8b7d72'))}W.B(S.met,u0+l/2,4.35,2.4,l,.22,4.8,[.045,.035,.03]);for(let u=u0+.6;u<u0+l;u+=4.4){const g=G(u,4.2),p=W.pt(u,0,4.2);W.B(S.trim,u,(4.3+g-.2)/2,4.2,.34,4.5-g,.34,C('#b4462c'));post(p[0],p[2],.26);rod(S.met,W.pt(u,g+1,4.2),W.pt(Math.min(u+4.4,u0+l),G(Math.min(u+4.4,u0+l),4.2)+1,4.2),.03,DARK)}
   for(const u of[u0+6,u0+17,u0+28,u0+39])for(let k=0;k<6;k++){const p=(a,o)=>W.pt(u-Math.cos(a)*1.9,4.45+Math.sin(a)*1.3,o),a=k*Math.PI/6,b=a+Math.PI/6,n=[W.n[0]*0,Math.sin(a+.26),0];quad(S.gl,p(a,.1),p(b,.1),p(b,4.7),p(a,4.7),[0,1,0],[.05,.16,.32]);quad(S.trim,p(a,.1),p(b,.1),p(b,4.7),p(a,4.7),[0,-1,0],[.1,.2,.32])}}}
 // ---- the rounded end of the white house of ribbons, a dark cap on its corner
 {const W=wall(785,3744,756.2,3729.1,768.8,3772.2);if(W){W.B(S.trim,9,20.4,-2.5,17,1.6,6,C('#dcdddc'));W.B(S.met,17,21.1,.5,6,.3,3,DARK);W.B(S.met,9.5,16.9,.16,6,.9,.1,[.05,.07,.12])}}

 // ---- gantries over the avenue, screens, warnings
 for(const[z,rope]of GANTRY){const m=at(z,0);if(!here(...m))continue;const a=at(z,-9.7),b=at(z,9.7),l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,Y=Math.max(y(...a),y(...b)),p=(u,h,v=0)=>[a[0]-X+tx*u-tz*v,Y+h,a[1]-Z+tz*u+tx*v];for(const q of[a,b]){const g=loc(q,-.2);rod(S.trim,g,[g[0],Y+(rope?8.2:7.4),g[2]],rope?.2:.15,rope?C('#a8a69f'):PALE);post(g[0],g[2],.26);if(!rope){const v=[g[0]-tz*1.1,g[1],g[2]+tx*1.1];rod(S.trim,v,[g[0],Y+6.8,g[2]],.1,PALE);post(v[0],v[2],.2)}}
  if(rope)rod(S.met,p(0,7.1),p(l,7.1),.07,PALE);else for(const v of[-.4,.4]){for(const h of[6.3,7.2])rod(S.met,p(0,h,v),p(l,h,v),.06,PALE);for(let k=0;k<13;k++)rod(S.met,p(k*l/13,k%2?6.3:7.2,v),p((k+1)*l/13,k%2?7.2:6.3,v),.03,PALE)}
  /* from the right of those who ride up: names of streets, blue lanes, a yellow rhomb, the light, more names; grey backs for the others */for(const[u,w,c]of[[2.2,2.8,WHITE],[5.1,2.4,[.02,.12,.4]],[7.1,1.1,[.55,.4,.03]],[8.4,.4,DARK],[10.2,2.4,WHITE],[13,2.6,WHITE]].slice(0,rope?4:6)){const q=p(u,6.5,-.55);B(S.met,q[0],q[1],q[2],tx,tz,w,1.15,.1,c,true);const v=p(u,6.5,-.47);B(S.met,v[0],v[1],v[2],tx,tz,w,1.15,.06,[.3,.31,.31],true)}for(const k of[-.6,0,.6]){const q=p(5.1+k,6.45,-.62);B(S.met,q[0],q[1],q[2],tx,tz,.12,.75,.04,WHITE,true)}}
 for(const[z,d,h,c0,c1]of SCREEN){const p=at(z,d);if(!here(...p))continue;const q=at(z,d+1),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),b=(v,u,hh,w,dd,c)=>B(S.met,p[0]-X-tz*v,Y+u,p[1]-Z+tx*v,tx,tz,w,hh,dd,c,true);b(0,h/2,h+.2,2.3,.5,DARK);for(const v of[-.27,.27]){b(v,h*.72,h*.44,2.05,.05,c0);b(v,h*.33,h*.3,2.05,.05,c1);b(v*1.06,h*.8,.5,1.2,.05,WHITE)}post(p[0]-X,p[1]-Z,.7)}
 for(const[z,d]of WARN){const p=at(z,d);if(!here(...p))continue;const q=at(z,d+1),tx=q[0]-p[0],tz=q[1]-p[1],Y=y(...p),b=(v,u,hh,w,dd,c,e=0)=>B(S.met,p[0]-X-tz*v+tx*e,Y+u,p[1]-Z+tx*v+tz*e,tx,tz,w,hh,dd,c,true);for(const e of[-.35,.35])b(0,1,2.3,.07,.07,STEEL,e);b(0,3.4,2.6,1.35,.1,[.62,.36,.01]);b(-.07,3.85,.8,.75,.04,WHITE);b(-.07,2.95,.7,.7,.04,WHITE);post(p[0]-X,p[1]-Z,.4)}
 // ---- marigolds: tufts of orange over green
 for(const[a,b,c,d]of BEDS)for(let z=a;z<b;z+=.95)for(let u=c;u<d;u+=.95){const p=at(z+hash(z,u,98)*.4,u+hash(u,z,99)*.4);if(!here(...p))continue;const r=hash(p[0],p[1],90),Y=y(...p);B(S.trim,p[0]-X,Y+.09,p[1]-Z,.8,.6,.8,.24,.8,[.05,.1,.02]);B(S.trim,p[0]-X,Y+.25,p[1]-Z,.6,.8,.55,.14,.55,r<.75?[.62,.17,.01]:[.6,.34,.02])}}
