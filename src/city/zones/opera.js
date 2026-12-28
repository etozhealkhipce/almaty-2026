// Zone opera: Old Square, Abylai Khan, the opera, hotel Kazakhstan. How to fill it: README.md here.
export default {id:'opera',box:[-1700,620,900,1800],
 areas:[[-925,695,74],[-917,785,74],[-908,875,74],[-901,965,74],[-894,1055,74],[-886,1145,74],[-879,1235,74],[-871,1325,74],[-863,1415,74],[-855,1505,74],[-845,1595,74],[-836,1685,74],[-828,1762,70],
  [-800,1020,62],[-720,1013,62],[-640,1005,62],[-565,997,62],[-505,991,58],[-440,985,55],[-370,978,58],[-290,970,58],[-225,964,52],[-140,955,60],[-60,947,60],[20,940,60],[100,934,60],[170,927,58]],
 // Shevchenko: a lane for both ways at the south kerb, the cars go one way to the west. It runs on through the zones in the west to Zharokov street, here it is given whole: a row of cars that knew only a part of it would drive in the lane
 cycle:[[-4402.8,1739.5,-157.6,1335.6]],
 load:()=>import('./opera.data.js')};
