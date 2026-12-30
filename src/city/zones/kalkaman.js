// Zone kalkaman: Kalkaman on both sides of the new Tole bi, from Anet baba to Targap. How to fill it: README.md here.
export default {id:'kalkaman',box:[-13052,2740,-11200,3850],
 // plain grey pavers along Tole bi, no pale band (it lies beyond the rectangle)
 paving:[{o:[-11225,2831],u:[-.81345,.58163],a:[-2,484],b:[-170,170],band:[300,301]},
  {o:[-12698,3760],u:[-1,0],a:[0,354],b:[-60,55],band:[98,99]}],
 // no row of parked cars on the lanes of the new road: metres west and north along the chord of piece 33
 nopark:[[30.8,24],[120.3,8.7],[176.3,-5.2],[226,-20.9],[334.2,-57.3],[355.7,-64.8],[382,-71.4],[50.2,-3.2],[113.9,-14.8],[144.4,-23],[183.5,-34],[216.7,-44.2],[267.5,-61.7],[296.7,-83.5],[368.1,-110.9]].map(([a,b])=>[-11225-.81345*a-.58163*b,2831+.58163*a-.81345*b,3]),
 load:()=>import('./kalkaman.data.js')};
