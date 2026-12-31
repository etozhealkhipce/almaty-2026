// Zone nomad: Nomad, Tole bi, Gagarin. How to fill it: README.md here.
export default {id:'nomad',box:[-5600,-600,-3600,2000],
 areas:[[-4472,617,470],[-4480,1190,300],[-3790,552,240]],
 // Tole bi, Aitiev to Aimanov: the two ways leave room for the painted strip east of Auezov and for the raised one, 7 m wide, west of it. From node to node
 paving:[{o:[-3660,731],u:[-.99519,.0977],a:[281,1866],b:[-22,46],band:[13,13]},
  /* Kazybek bi west of Isaev: walks of asphalt */{o:[-3678,537],u:[-.99497,.1002],a:[2,131.6],b:[-12.6,8.8],band:[-13,9],pale:[.215,.208,.196]},
  /* Gogol street, Isaev to Auezov: asphalt too */{o:[-3712,175],u:[-.99072,.13591],a:[-1,456],b:[-22,21.4],band:[-22,22],pale:[.215,.208,.196]}],
 redraw:[{w:8.4,lanes:3,street:59,L:[[[-3935.92,746.33],[-3999.95,751.11],[-4016.19,752.5],[-4096.11,760.35]]]},
  {w:8.6,lanes:3,street:59,L:[[[-4136.61,764.33],[-4159.0,765.52],[-4229.47,772.34],[-4356.86,784.84],[-4476.77,796.71],[-4497.0,799.4]],[[-4495.79,811.74],[-4475.41,811.55],[-4386.57,803.53],[-4245.35,789.67],[-4219.2,786.9],[-4207.08,784.51]],[[-5481.24,906.58],[-5466.68,907.7],[-5451.34,906.86],[-5069.21,869.14],[-4915.93,854.3],[-4854.18,848.74],[-4665.07,830.37],[-4515.9,815.73],[-4495.79,811.74]]]},
  {w:11.2,lanes:3,street:59,L:[[[-5133.54,860.65],[-5149.41,861.14],[-5467.86,892.3],[-5521.3,897.2]]]},
  {w:11.4,lanes:4,street:59,L:[[[-4207.08,784.51],[-4143.4,778.05],[-4135.57,776.98]]]}],
 /* Gogol: a wing the map makes 36 m high has 15 */nofar:[[-3816.6,159.9,6]],
 /* Karasai batyr west of Auezov: its row of cars is written by hand */noslots:[[-4182,1128,-4104,1164],/* Gogol, Isaev to Aitiev */[-3991,160,-3711,232],/* Gogol, Aitiev to Auezov */[-4170,195,-3991,255]],
 load:()=>import('./nomad.data.js')};
