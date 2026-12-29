// node tools/sound-check.mjs — measure the same mono buffers the worker sends to Web Audio.
import {SOUNDS,render} from '../src/ui/synth.js';

const sr=32000,db=x=>(20*Math.log10(x)).toFixed(1),errors=[];
// Adjacent samples of a seamless noise loop need not be equal. Compare the wrap
// step and both changes of slope to their neighbourhood (20 ms on each side).
function seam(a){
 const n=a.length,w=Math.min(n>>1,Math.round(sr*.02)),d=i=>a[(n+i)%n]-a[(n+i-1)%n];
 let first=0,second=0;
 for(let i=1;i<w;i++)for(const j of [i,-i-1]){first+=d(j)**2;second+=(d(j+1)-d(j))**2}
 const scale=x=>Math.max(.0001,Math.sqrt(x/(2*w-2)));
 return Math.max(Math.abs(d(0))/scale(first),Math.abs(d(0)-d(-1))/scale(second),Math.abs(d(1)-d(0))/scale(second))
}
console.log('sound            type   seconds    peak  RMS dBFS  seam (σ)');
for(const [name,[kind]] of Object.entries(SOUNDS)){
 const a=render(name,sr);let peak=0,sum=0;
 for(const x of a){peak=Math.max(peak,Math.abs(x));sum+=x*x}
 const rms=Math.sqrt(sum/a.length),wrap=kind==='loop'?seam(a):null;
 console.log(name.padEnd(16),kind,(a.length/sr).toFixed(3).padStart(8),peak.toFixed(4).padStart(8),db(rms).padStart(8),wrap===null?'':wrap.toFixed(2).padStart(8));
 if(!Number.isFinite(rms)||!a.length||!rms)errors.push(name+': non-finite, empty or silent');
 if(peak>=1)errors.push(name+': clipping');
 if(wrap!==null&&!(wrap<5))errors.push(name+': discontinuity at loop boundary');
}
if(errors.length)throw Error(errors.join('\n'));
console.log(`${Object.keys(SOUNDS).length} sounds at ${sr} Hz: OK`);
