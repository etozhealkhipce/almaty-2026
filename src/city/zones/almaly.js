// Zone almaly: from Tole bi to Abai, west of Abylai Khan. How to fill it: README.md here.
export default {id:'almaly',box:[-3600,-1100,-1150,620],
 areas:[/* Tole bi, Nauryzbai to Seifullin */[-1476,515.4,57],[-1555.8,521.6,45]],nopark:[[-1497.4,519.4,12]],
 // Tole bi, Nauryzbai to Seifullin: three lanes each way with the bus lane at the kerb, 20 m; the map had two. The way to the west, then the way to the east, from node to node
 redraw:[{w:10,lanes:3,street:59,L:[ // Seifullin to Masanchi, same six lanes; keep the junction nodes
  [[-1648.7,526.2],[-1666,525.3],[-1795,539],[-1928.5,553.3],[-1945.05,555.2]],
  [[-1944.3,562.45],[-1927.55,563.25],[-1794,549],[-1665,535.25],[-1648.4,531.9]]]},
 {w:10,lanes:3,street:59,L:[[[-1370.1,506.1],[-1383.9,504.5],[-1388.6,504.8],[-1444.5,508.4],[-1481.4,510.9],[-1511.4,512.8],[-1586.2,517.9],[-1633.2,521.1],[-1635.7,521.4],[-1648.7,526.2]],
  [[-1648.4,531.9],[-1634.9,530.7],[-1632.3,530.4],[-1610.3,529.0],[-1585.4,527.6],[-1510.5,522.5],[-1480.6,520.7],[-1443.7,518.1],[-1387.8,514.5],[-1383.1,514.2],[-1369.6,511.3]]]}],
 load:()=>import('./almaly.data.js')};
