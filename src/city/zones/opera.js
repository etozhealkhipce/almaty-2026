// Zone opera: Old Square, Abylai Khan, the opera, hotel Kazakhstan. How to fill it: README.md here.
export default {id:'opera',box:[-1700,620,900,1800],
 areas:[/* Shevchenko */[-1520,1465,60],[-1434,1457,60],[-1348,1449,60],[-1262,1442,60],[-1176,1434,60],[-1090,1426,60],[-1004,1418,60],[-918,1410,60],
  [-925,695,74],[-917,785,74],[-908,875,74],[-901,965,74],[-894,1055,74],[-886,1145,74],[-879,1235,74],[-871,1325,74],[-863,1415,74],[-855,1505,74],[-845,1595,74],[-836,1685,74],[-828,1762,70],
  [-800,1020,62],[-720,1013,62],[-640,1005,62],[-565,997,62],[-505,991,58],[-440,985,55],[-370,978,58],[-290,970,58],[-225,964,52],[-140,955,60],[-60,947,60],[20,940,60],[100,934,60],[170,927,58],
  [-1545,1098,60],[-1463,1090,60],[-1381,1081,60],[-1299,1073,60],[-1217,1064,60],[-1135,1055,60],[-1053,1047,60],[-971,1038,60]],
 // Shevchenko: a lane for both ways at the south kerb, the cars go one way to the west. It runs on through the zones in the west to Zharokov street, here it is given whole: a row of cars that knew only a part of it would drive in the lane
 cycle:[[-4402.8,1739.5,-157.6,1335.6]],
 load:()=>import('./opera.data.js')};
