/* Loudness curves of the living background: birds sing at dawn and fade after sunset, crickets start at dusk and thin out towards the small hours. Park: 1, street: 0. */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const day=h=>((h%24)+24)%24;
/** 0…1 by the hour: rise from 4:30, peak about 6:30, calm by noon, silent soon after 20:30 */
export const birdHour=h=>{h=day(h);return clamp(ss(4.3,6.3,h)*(.5+.5*(1-ss(7,11,h)))*(1-ss(18.3,20.6,h)))};
/** 0…1 by the hour: from 19:00, full by 21:00, half at 1:00, gone by 4:30 */
export const cricketHour=h=>{h=day(h);const e=h<12?h+24:h;return clamp(ss(19,21,e)*(1-.75*ss(24,26,e))*(1-ss(26,28.4,e)))};
/** quiet 0…1 from rain and wet ground */
export const hush=(rain=0,wet=0)=>clamp(1-Math.max(rain*3,wet*.7));
export const birdLevel=(h,rain,wet,park)=>.23*birdHour(h)*hush(rain,wet)*(park?1:0);
export const cricketLevel=(h,rain,wet,park)=>.2*cricketHour(h)*hush(rain,wet)*(park?1:.07);
