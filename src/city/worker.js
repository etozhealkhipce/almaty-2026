// The thread that builds the tiles. Only the door: the work is work.js, asked for as a module of its own, so that no other module imports the file a thread was started with (not every browser takes it for the same one).
let work=null;const early=[];onmessage=e=>work?work(e.data):early.push(e.data);
import('./work.js').then(m=>{work=m.start((d,t)=>postMessage(d,t||[]));postMessage({at:'up'});for(const d of early)work(d)},e=>postMessage({dead:String(e?.message||e)}));
