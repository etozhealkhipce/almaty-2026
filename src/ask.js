// The files the start waits for are asked for here, so that one silent answer does not keep the game on the loading screen for ever.
const rest=ms=>new Promise(f=>setTimeout(f,ms));
/** url → Promise of a Blob. Silent for `quiet` seconds while nothing else comes either (on a slow line a file only waits for its turn): asked for once more. A broken line or an answer 5xx: twice more, after a pause. A file that is not there (4xx) is an error at once. on(bytes, all of them or 0): how much has come */
export async function ask(url,{on,quiet=20}={}){
 for(let left=3,pause=1500;;pause*=2){const stop=new AbortController();let still=0,mute=false;
  // ticks and not the clock: a page that was busy for half a minute has not waited for the network
  const t=setInterval(()=>{if(++still>=quiet&&(globalThis.boot?.still??still)>=quiet){mute=true;stop.abort()}},1000);
  try{const r=await fetch(url,{signal:stop.signal});if(!r.ok)throw Object.assign(new Error(url+' '+r.status),{gone:r.status<500});
   const all=r.headers.get('content-encoding')?0:+r.headers.get('content-length')||0,rd=r.body.getReader(),c=[];let n=0;
   for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;still=0;globalThis.boot?.alive();on?.(n,all)}
   on?.(n,n);return new Blob(c,{type:r.headers.get('content-type')||''})}
  catch(e){left-=mute?2:1;if(e.gone||left<=0)throw mute?new Error(url+': no answer'):e;console.warn('asked for again:',url,mute?'no answer':e.message)}
  finally{clearInterval(t)}
  await rest(pause)}}
/** a picture the same way → Promise of an <img> */
export async function picture(url){const u=URL.createObjectURL(await ask(url));try{return await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error(url+': not a picture'));i.src=u})}finally{URL.revokeObjectURL(u)}}
