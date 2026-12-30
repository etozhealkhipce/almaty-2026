// Zone mikro: the micro-districts of Auezov district. How to fill it: README.md here.
// The box reaches north over Tole bi: Aksai-1 and Aksai-2 lie on its two sides.
export default {id:'mikro',box:[-11500,1700,-5600,7600],
 // Tole bi between the middle of Aksai and Momyshuly: dark grey pavements without a pale band (it lies beyond the rectangle), no row of parked cars on the lanes
 paving:[{o:[-9642,2071],u:[-.95335,.30185],a:[-2,398],b:[-60,60],band:[98,99]},
  /* west of Yassaui: old grey asphalt */{o:[-10481,2339],u:[-.95616,.29286],a:[14,440],b:[-60,60],band:[98,99]},
  /* Abai avenue west of Yantarnaya: the red-brown slabs of the square over the metro, elsewhere old grey asphalt */{o:[-7672,3867],u:[-.80484,.5935],a:[-20,99.5],b:[4,64],band:[-99,99],pale:[.225,.15,.118]},{o:[-7672,3867],u:[-.80484,.5935],a:[99.5,347],b:[-60,60],band:[-99,99],pale:[.2,.193,.18]},{o:[-7672,3867],u:[-.80484,.5935],a:[2,99.5],b:[-60,4],band:[-99,99],pale:[.215,.207,.192]},{o:[-7672,3867],u:[-.80484,.5935],a:[347,692],b:[-60,60],band:[-99,99],pale:[.2,.193,.18]},
  /* Abai avenue, Turkebaev to Prokofiev: old grey asphalt; the square before the northern metro entrance keeps its three greys */{o:[-5867,2343],u:[-.93577,.35261],a:[-2,374],b:[-46,8],band:[-99,99],pale:[.2,.193,.18]},{o:[-5867,2343],u:[-.93577,.35261],a:[-2,204],b:[8,42],band:[-99,99],pale:[.2,.193,.18]}],
 nopark:[[-9736,2077,9],[-9735,2102,9],[-9803,2110,14],[-9812,2125,5],[-10000,2172,13],[-10564,2340,5],[-10580,2345,5],[-10741,2395,5],[-10777,2408,5]],
 // Abai avenue between Altynsarin and Yantarnaya: its cars stand in the bays that abaya-24.js describes, none on the lanes
  // Abai avenue, Utegen Batyr to Altynsarin: its cars stand in the bays that abaya-23.js describes, none on the lanes
  noslots:[[-6215,2310,-5862,2480],[-7680,3530,-7340,3890],[-8225,4040,-7950,4290],[-7380,3240,-7070,3570]],
 load:()=>import('./mikro.data.js')};
