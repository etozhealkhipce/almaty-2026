// Zone yassaui: Tole bi between Momyshuly and Yassaui, north of the zone mikro. How to fill it: README.md here.
export default {id:'yassaui',box:[-10500,2090,-9990,2440],
 // plain dark grey pavements along Tole bi, no pale band (its place lies beyond the rectangle)
 paving:[{o:[-10021,2191],u:[-.95195,.30628],a:[8,478],b:[-40,60],band:[98,99]}],load:()=>import('./yassaui.data.js')};
