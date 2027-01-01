// Nazarbaev 07: Timiryazev to Gandhi. OSM footways and first-line outlines, Esri overhead;
// park opening photographs (2025), mall exterior in Commons (2009, before renovation).
import {HALL} from './kit.js';
import {bench,bin,fence,walls} from './street-kit.js';
import {curtain} from './opera-kit.js';
import {C} from './republic-parts.js';

// Follow the mapped footway, including its bend by Gandhi, rather than the avenue chord.
// First and last points meet the existing 2.6 m paving. Inlays keep the driveway and ditch layers.
const ribbon=(P)=>P.map(([x,z,l])=>[x-l,z]).concat(P.slice().reverse().map(([x,z,,r])=>[x+r,z]));
const west=ribbon([
 [-334.1,2560,1.3,1.3],[-333.2,2570,1.9,1.35],[-331.7,2586.4,1.9,1.35],
 [-328.8,2613.7,1.85,1.35],[-320.2,2695.3,1.85,1.35],[-315.9,2752.8,1.85,1.35],
 [-314.9,2762.6,1.8,1.35],[-315.4,2765.5,1.6,1.35],[-309.5,2843.5,1.6,1.35],[-306.4,2850.2,1.3,1.3],
]);
const east=ribbon([
 [-303.5,2642.1,1.3,1.3],[-302.7,2650.6,1.3,1.75],[-299.2,2688.1,1.3,1.75],
 [-297.7,2700.5,1.3,1.75],[-295,2729.2,1.3,1.75],[-293.8,2740.6,1.3,1.75],[-292.8,2751,1.3,1.3],
]);
export const inlay=[
 [2,west,[121,118,111,255]], [2,east],
 // Plaza approach from the loop footway to the rounded entrance. Leave the lawn and the fountain to the south.
 [2,[[-263.4,2806.8],[-254.2,2798.9],[-245.2,2805.5],[-233.1,2807.5],[-232.9,2813],[-245.8,2810],[-250.6,2807],[-259.5,2814.4]]],
];

const works=[[-332.3,2771.9],[-320,2770.4],[-312.1,2851.3],[-318.2,2854]];
// The current map places a separate, low construction footprint here, not a finished building.
export const build=[{ring:[-373.2,2791.4,-320.5,2786.2,-315.1,2840.1,-367.8,2845.3],
 ...HALL(3.8,'#92928d',{roof:'#858580',shape:0,bare:true})}];
export const fences=[fence(works,4,1.9)];

// Keep the mall's mapped shell, roof levels and outline. The solid wings are not an apartment frontage.
const wing=(h,wall,roof)=>HALL(h,wall,{lv:3,kind:4,roof,shape:0,bare:true});
export const houses=[
 [-206.6,2838,wing(9,'#a7a49a','#777874')],
 [-223,2810,wing(10,'#8e9190','#6c7274')],
 [-201,2812,wing(10,'#aca89c','#858480')],
 [-384,2741,HALL(2.9,'#929087',{roof:'#666661',shape:0,bare:true})],
];

// Mapped seats, off the through walks, facing the park or the forecourt.
export const things=[
 bench([-358.9,2582.1],174,'bench_cast'),bench([-344.8,2728.4],261,'bench_cast'),
 bench([-295.4,2572.8],247,'bench_cast'),bench([-303.6,2557.9],251,'bench_cast'),
 bin([-316.4,2764.8],0),bin([-313.4,2572.9],0),
];

const entrance=[[-227.3,2800.9],[-230.2,2803],[-232.3,2805.9],[-233.2,2809.4],[-232.9,2813],[-231.4,2816.3],[-228.9,2818.8],[-225.6,2820.4]];
const bays=Object.fromEntries(entrance.slice(0,-1).map((p,i)=>[i,[-223,2810,...p,...entrance[i+1]]]));
const metal=C('#505552'),glass=C('#46575d');
export function draw(kit){
 if(!kit.here(-223,2810))return;
 const {wall}=walls(kit,bays);
 for(let i=0;i<entrance.length-1;i++){
  const W=wall(i);if(!W)continue;
  curtain(kit,W,W.L/2,4.55,W.L-.17,7.85,2,2,glass,metal);
 }
}
