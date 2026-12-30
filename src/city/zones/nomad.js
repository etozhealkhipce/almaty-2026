// Zone nomad: Nomad, Tole bi, Gagarin. How to fill it: README.md here.
export default {id:'nomad',box:[-5600,-600,-3600,2000],
 areas:[[-4472,617,470],[-4480,1190,300],[-3790,552,240]],
 // Tole bi, Aitiev to Zharokov: the two ways leave room for the painted strip east of Auezov and for the raised one, 7 m wide, west of it. From node to node
 paving:[{o:[-3660,731],u:[-.99519,.0977],a:[281,741],b:[-22,46],band:[13,13]}],
 redraw:[{w:8.4,lanes:3,street:59,L:[[[-3935.92,746.33],[-3999.95,751.11],[-4016.19,752.5],[-4096.11,760.35]]]},
  {w:8.6,lanes:3,street:59,L:[[[-4136.61,764.33],[-4159.0,765.52],[-4229.47,772.34],[-4356.86,784.84],[-4476.77,796.71],[-4497.0,799.4]],[[-4495.79,811.74],[-4475.41,811.55],[-4386.57,803.53],[-4245.35,789.67],[-4219.2,786.9],[-4207.08,784.51]]]},
  {w:11.4,lanes:4,street:59,L:[[[-4207.08,784.51],[-4143.4,778.05],[-4135.57,776.98]]]}],
 load:()=>import('./nomad.data.js')};
