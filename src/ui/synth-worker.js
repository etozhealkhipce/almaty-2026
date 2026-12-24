// Computes the sounds away from the picture: one Float32Array per message, in the order asked for.
import {render} from './synth.js';
onmessage=e=>{const{names,sr}=e.data;for(const n of names){try{const a=render(n,sr);postMessage({n,a},[a.buffer])}catch(x){postMessage({n,error:String(x)})}}};
