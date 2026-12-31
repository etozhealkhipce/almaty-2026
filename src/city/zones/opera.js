// Zone opera: Old Square, Abylai Khan, the opera, hotel Kazakhstan. How to fill it: README.md here.
export default {id:'opera',box:[-1700,620,900,1800],
 areas:[/* Bogenbai: */[-1690,727,58],[-1608,719,58],[-1526,712,58],[-1444,704,58],[-1362,696,58],[-1280,689,58],[-1198,681,58],[-1116,673,58],[-1034,666,58],[-952,658,58],
  /* Shevchenko to Dostyk: */[-800,1399,58],[-716,1390,58],[-632,1382,58],[-548,1374,58],[-464,1366,58],[-380,1357,58],[-296,1349,58],[-212,1341,58],[170,1304,58],[225,1298,58],
  /* Abai: the north side */[-905,1818,36],[-760,1804,36],[-710,1799,36],[-600,1789,36],[-540,1783,36],[-480,1777,36],
  /* Kunaev: */[-187,1010,60],[-180,1096,60],[-172,1182,60],[-164,1268,60],[-156,1354,60],[-147,1440,60],[-139,1526,60],[-130,1612,60],[-123,1698,60],
  /* Shevchenko */[-1520,1465,60],[-1434,1457,60],[-1348,1449,60],[-1262,1442,60],[-1176,1434,60],[-1090,1426,60],[-1004,1418,60],[-918,1410,60],
  [-925,695,74],[-917,785,74],[-908,875,74],[-901,965,74],[-894,1055,74],[-886,1145,74],[-879,1235,74],[-871,1325,74],[-863,1415,74],[-855,1505,74],[-845,1595,74],[-836,1685,74],[-828,1762,70],
  [-800,1020,62],[-720,1013,62],[-640,1005,62],[-565,997,62],[-505,991,58],[-440,985,55],[-370,978,58],[-290,970,58],[-225,964,52],[-140,955,60],[-60,947,60],[20,940,60],[100,934,60],[170,927,58],
  [-1545,1098,60],[-1463,1090,60],[-1381,1081,60],[-1299,1073,60],[-1217,1064,60],[-1135,1055,60],[-1053,1047,60],[-971,1038,60]],
 // Shevchenko: a lane for both ways at the south kerb, the cars go one way to the west. It runs on through the zones in the west to Zharokov street, here it is given whole: a row of cars that knew only a part of it would drive in the lane
 cycle:[/* Bogenbai: posts from Masanchi to Zheltoksan on pictures of June 2023, along the Old Square on one of 2026; between crossings */[-1926.5,750.1,-656,630.3],/* Shevchenko: 5 = only the carriageway within five metres of the line, the map has a second one beside it east of Baizakov */[-4402.8,1739.5,-157.6,1335.6,5]],
 // the alley of Karasai Batyr: pale pavers on the main lane, dark ones beside it, pinkish ones behind Nauryzbai
 paving:[{o:[-963,850],u:[-.995285,.096998],a:[-26,62],b:[-18.5,8],band:[-7.2,-1],pale:[.3,.29,.268]},{o:[-963,850],u:[-.995285,.096998],a:[102.6,357],b:[-20,8],band:[-3.5,8],pale:[.3,.29,.268]},{o:[-963,850],u:[-.995285,.096998],a:[383,500],b:[-19,14.5],band:[-19,14.5],pale:[.335,.282,.24]}],
 // Karasai Batyr between Zenkov and Kaldayakov: from above cars stand at the north side only
 noslots:Array.from({length:14},(_,i)=>[344+i*10,722.7-i*1.2,354+i*10,727.2-i*1.2]),
 load:()=>import('./opera.data.js')};
