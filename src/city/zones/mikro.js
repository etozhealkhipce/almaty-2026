// Zone mikro: the micro-districts of Auezov district. How to fill it: README.md here.
// The box reaches north over Tole bi: Aksai-1 and Aksai-2 lie on its two sides.
export default {id:'mikro',box:[-11500,1700,-5600,7600],
 // Tole bi between the middle of Aksai and Momyshuly: dark grey pavements without a pale band (it lies beyond the rectangle), no row of parked cars on the lanes
 paving:[{o:[-9642,2071],u:[-.95335,.30185],a:[-2,398],b:[-60,60],band:[98,99]},
  /* west of Yassaui: old grey asphalt */{o:[-10481,2339],u:[-.95616,.29286],a:[14,440],b:[-60,60],band:[98,99]},
  /* Abai avenue between Yassaui and Taitory batyr: grey asphalt */{o:[-9770,4814],u:[-.9674,.25323],a:[14,505],b:[-60,60],band:[98,99]},
  /* Abai avenue between Taitory batyr and Aitei batyr: grey asphalt */{o:[-10259,4942],u:[-.93269,.36069],a:[0,274],b:[-60,60],band:[98,99]},
  /* Abai avenue west of Yantarnaya: the red-brown slabs of the square over the metro, elsewhere old grey asphalt */{o:[-7672,3867],u:[-.80484,.5935],a:[-20,99.5],b:[4,64],band:[-99,99],pale:[.225,.15,.118]},{o:[-7672,3867],u:[-.80484,.5935],a:[99.5,347],b:[-60,60],band:[-99,99],pale:[.2,.193,.18]},{o:[-7672,3867],u:[-.80484,.5935],a:[2,99.5],b:[-60,4],band:[-99,99],pale:[.215,.207,.192]},{o:[-7672,3867],u:[-.80484,.5935],a:[347,692],b:[-60,60],band:[-99,99],pale:[.2,.193,.18]},
  /* Abai avenue, Turkebaev to Prokofiev: old grey asphalt; the square before the northern metro entrance keeps its three greys */{o:[-5867,2343],u:[-.93577,.35261],a:[-2,374],b:[-46,8],band:[-99,99],pale:[.2,.193,.18]},{o:[-5867,2343],u:[-.93577,.35261],a:[-2,204],b:[8,42],band:[-99,99],pale:[.2,.193,.18]},
  /* Abai avenue, 397 m from Prokofiev westwards: old grey asphalt */{o:[-6212,2473],u:[-.76157,.64809],a:[4,397],b:[-14,66],band:[-99,99],pale:[.2,.193,.18]},
  /* Abai avenue, the next 397 m westwards to Utegen Batyr: old grey asphalt */{o:[-6514,2730],u:[-.76157,.64809],a:[0,398],b:[-30,66],band:[-99,99],pale:[.2,.193,.18]},
  /* the last piece, west of Aitei batyr: smooth pale grey walks */{o:[-10515,5041],u:[-.90557,.42419],a:[-1,151],b:[-60,82],band:[-99,99],pale:[.3,.29,.268]}],
 nopark:[[-9736,2077,9],[-9735,2102,9],[-9803,2110,14],[-9812,2125,5],[-10000,2172,13],[-10564,2340,5],[-10580,2345,5],[-10741,2395,5],[-10777,2408,5]],
 // Abai avenue between Altynsarin and Yantarnaya: its cars stand in the bays that abaya-24.js describes, none on the lanes
  // Abai avenue, Utegen Batyr to Altynsarin: its cars stand in the bays that abaya-23.js describes, none on the lanes
  noslots:[[-6215,2310,-5862,2480],/* abaya-20.js */[-6535,2425,-6190,2745],/* abaya-21.js */[-6830,2688,-6495,2998],[-7680,3530,-7340,3890],/* between Sain and the first drive of Zhetysu 2 (abaya-27.js) */[-8562,4255,-8230,4445],[-8225,4040,-7950,4290],[-7380,3240,-7070,3570],[-10275,4775,-9790,5010],[-10530,4930,-10262,5075],/* the last piece, abaya-34.js: only the cars it names */[-10660,5000,-10500,5140]],
 // the same piece of Abai avenue is wider than on the map: four lanes each way, three beside the footbridge (abaya-32.js draws the asphalt)
 redraw:[{w:15,lanes:4,street:1,L:[[[-9804.9,4807.1],[-9838.7,4816.0],[-9911.1,4835.6],[-9945.8,4845.1],[-9981.4,4855.6]],[[-10097.0,4887.7],[-10144.3,4900.3],[-10164.3,4907.1]],[[-10199.4,4938.9],[-10153.3,4925.2],[-10133.2,4919.0],[-10095.1,4906.9]],[[-9877.4,4845.9],[-9831.0,4833.7],[-9798.4,4823.9],[-9779.4,4817.5]]]},
 {w:11.6,lanes:3,street:1,L:[[[-9981.4,4855.6],[-10008.2,4863.5],[-10097.0,4887.7]],[[-10164.3,4907.1],[-10171.8,4910.1],[-10193.5,4918.0]],[[-10095.1,4906.9],[-10001.0,4879.3],[-9877.4,4845.9]]]}],
 load:()=>import('./mikro.data.js')};
