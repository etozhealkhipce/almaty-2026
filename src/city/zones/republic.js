// Zone republic: Republic Square, the museum, Nurly Tau, Dostyk avenue up to Al-Farabi and on to z 3800. How to fill it: README.md here.
export default {id:'republic',box:[-1700,1800,900,3800],
 // the circles end before the crossings with lights: inside them the rules would put railings there, and the photographs show none
 areas:[[376,2500,60],[397,2580,74],[414,2640,46],[446,2755,58],[486,2895,70],[526,3033,56],[563,3165,64],[585,3240,74],[597,3285,40],[635,3420,34],[649,3472,74],[664,3525,32],[695,3635,68],[716,3710,74],[733,3770,60]],
 load:()=>import('./republic.data.js')};
