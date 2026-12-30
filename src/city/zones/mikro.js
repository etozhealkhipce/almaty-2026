// Zone mikro: the micro-districts of Auezov district. How to fill it: README.md here.
// The box reaches north over Tole bi: Aksai-1 and Aksai-2 lie on its two sides.
export default {id:'mikro',box:[-11500,1700,-5600,7600],
 // Tole bi between the middle of Aksai and Momyshuly: dark grey pavements without a pale band (it lies beyond the rectangle), no row of parked cars on the lanes
 paving:[{o:[-9642,2071],u:[-.95335,.30185],a:[-2,398],b:[-60,60],band:[98,99]}],
 nopark:[[-9736,2077,9],[-9735,2102,9],[-9803,2110,14],[-9812,2125,5],[-10000,2172,13]],
 load:()=>import('./mikro.data.js')};
