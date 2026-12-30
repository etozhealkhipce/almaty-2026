/** Refreshes per second. The quick callbacks count, the slow ones waited for the game. */
export const hertz=a=>{if(a.length<30)return null;const s=a.slice().sort((p,q)=>p-q),v=1000/s[Math.floor(s.length*.1)];return[50,60,75,90,100,120,144,165,180,200,240,280,300,360,500].find(k=>Math.abs(k-v)<k*.035)??Math.round(v)};

// One picture every whole number of refreshes. CPU and GPU can work in parallel;
// missed presents also catch pressure when the browser hides GPU timings.
export function createPace(gl){
 const X=gl.getExtension('EXT_disjoint_timer_query_webgl2'),beats=[],cpu=[],gpu=[];
 let hz=0,skip=1,prev=0,start=0,late=0,bad=0,good=0,wait=4,trial=0;
 let query=null,count=0;
 function reset(n){start=n;beats.length=cpu.length=gpu.length=late=0}
 function review(n){
  const rate=hertz(beats);
  if(rate&&Math.abs(rate-hz)>.06*hz){hz=rate;skip=1;good=bad=trial=0;wait=4;return}
  // Never pace below 50: quality.js must still see real drops below 46 fps.
  const limit=Math.floor(hz/50);
  if(limit<2||cpu.length<20)return;
  const tick=1000/hz,work=Math.max(percentile(cpu,.75),percentile(gpu,.5));
  const slow=work>skip*tick||late>cpu.length*.12;
  const spare=work<(skip-1)*tick*.85&&late<cpu.length*.04;
  bad=slow?bad+1:0;good=spare?good+1:0;
  if(bad>=2&&skip<limit){
   if(trial&&n-trial<6000)wait=Math.min(wait*3,120);
   skip++;bad=good=trial=0;
  }else if(good>=wait&&skip>1){skip--;good=0;trial=n}
 }
 return {
  frame(n,elapsed){
   const delta=n-prev;prev=n;
   if(delta>180||delta<=0){reset(n);bad=good=0;return true}
   beats.push(delta);
   if(n-start>=1000){review(n);reset(n)}
   if(skip>1&&elapsed<(skip-.5)*1000/hz)return false;
   if(hz&&elapsed>(skip+.5)*1000/hz)late++;
   return true;
  },
  cost(ms){if(hz>=100)cpu.push(ms)},
  // At most one asynchronous timer, never nested with the culling stopwatch.
  draw(render){
   if(!X||hz<100||++count%12)return render();
   if(query){
    if(!gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE))return render();
    if(!gl.getParameter(X.GPU_DISJOINT_EXT))gpu.push(gl.getQueryParameter(query,gl.QUERY_RESULT)/1e6);
    gl.deleteQuery(query);
   }
   query=gl.createQuery();if(!query)return render();
   gl.beginQuery(X.TIME_ELAPSED_EXT,query);
   try{render()}finally{gl.endQuery(X.TIME_ELAPSED_EXT)}
  }
 };
}
function percentile(a,p){return a.length?a.sort((x,y)=>x-y)[Math.floor(a.length*p)]:0}
