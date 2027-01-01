// Zone circus: Abai: the circus, the Auezov theatre, Almaty Towers. How to fill it: README.md here.
export default {id:'circus',box:[-3600,620,-1700,3000],
 // Tole bi, Sharipov to Muratbaev: three lanes each way with the bus lane at the kerb, the map had two. The way to the west, then the way to the east
 redraw:[{w:9,lanes:3,street:59,L:[[[-2507.76,609.05],[-2522.39,610.49],[-2765.4,633.51],[-2779.87,635.63],[-2794.91,636.96]],
  [[-2794.15,644.92],[-2779.11,643.6],[-2764.55,642.47],[-2521.54,619.45],[-2506.86,617.5]]]},
  // Karasai batyr, Masanchi to Baitursynov: two rows to the west and the cycle lane, 10 m; the bays for parked cars lie south of it
  {w:10,lanes:3,street:244,L:[[[-1907.4,941.04],[-1920.72,944.82],[-2175.73,967.27],[-2189.68,969.6]]]},
  // Karasai batyr, Baitursynov to Sharipov: one way to the west between two rows of parked cars, whose places are in karasai-batyra-07.js
  {w:8.3,lanes:2,street:244,L:[[[-2189.68,969.6],[-2202.13,970.71],[-2215.66,970.91],[-2250.57,973.53],[-2316.54,979.02],[-2350.23,981.72],[-2439.96,988.73],[-2470.19,990.93]]]},
  // the same between Sharipov and Shagabutdinov: karasai-batyra-08.js
  {w:7.8,lanes:2,street:244,L:[[[-2470.19,990.93],[-2486.83,993.69],[-2590.44,1002.64],[-2608.7,1003.25]]]}],
 noslots:[[-2462,955,-2203,1000],[-2750,984,-2482,1032],[-3056,1008,-2764,1054],[-3336,1044,-3074,1076]],
 // 120A Karasai batyr, nine storeys on the map, is not there on the picture of March 2026
 nofar:[[-3025,1066,12]],
 // posts and lane at the north kerb on pictures of June 2023, still on the map in November 2026
 cycle:[[-1909.76,943.85,-2186.69,968.23,5]],
 // Abai, Baitursynov to Adi Sharipov (abaya-08.js): pavers with a pale band along the south footway and the inner north path
 paving:[{o:[-2094,1972],u:[-.99575,.09214],a:[10,284],b:[-26,-9],band:[-18.2,-15.2]},
  {o:[-2094,1972],u:[-.99575,.09214],a:[13,280],b:[22.8,30.2],band:[27.1,29.7]}],
 load:()=>import('./circus.data.js')};
