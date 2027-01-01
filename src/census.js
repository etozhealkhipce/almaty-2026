// What a frame costs, split by pass and by kind of thing: `__g.info(true)` in the console. Nothing is wrapped until it is asked for: it draws two
// frames of its own with the counters hung in, and takes them out again. Calls and triangles are the same on every machine; milliseconds are not.
const KIND={road:'ground',pave:'ground',soft:'ground',paint:'ground',aryk:'ground',conc:'ground',water:'ground',slab:'ground',spray:'bits',far:'ground',roadFar:'ground',concFar:'ground',paveFar:'ground',softFar:'ground',paintFar:'ground',arykFar:'ground',waterFar:'ground',slabFar:'ground',sprayFar:'bits',facade:'facades',roof:'roofs',sheet:'roofs',trim:'bits',trimFar:'bits',met:'bits',glass:'bits',bits:'bits',sign:'bits',pane:'bits',bars:'bits',crowns:'crowns',grass:'grass',kerbs:'ground',soil:'ground',relief:'ground','leaf patches':'ground',props:'props'};
/** roots: [[object, group]] everything below the object belongs to the group; mats: Map material -> group, for the meshes of the hand-made centre; shadow() = the shadow of the sun; draw() = one frame; busy(on) = both cascades are due */
export function createCensus({r,scene,cam,roots,mats,shadow,draw}){const at=new Map(roots);
 const kind=o=>{if(KIND[o.name])return KIND[o.name];for(let p=o;p;p=p.parent){const g=at.get(p);if(g)return g;const m=mats.get(p.material);if(m)return m}return'other'};
 return function census(){const info=r.info,up=info.update,direct=r.renderBufferDirect,S={},c0=info.render.calls,t0=info.render.triangles;let pass='post',group='other',frames=0;const seen={};
  r.renderBufferDirect=function(c,s,g,m,o,q){const C=shadow()?._cameras;pass=C&&c===C[0]?'shadow near':C&&c===C[1]?shadow().part==='still'?'shadow still':'shadow far':c===cam?'main':'post';group=pass==='post'?'post':kind(o);(seen[pass]??=new Set()).add(frames);return direct.call(this,c,s,g,m,o,q)};
  info.update=(n,mode,k)=>{const c=info.render.triangles;up(n,mode,k);const e=(S[pass]??={})[group]??=[0,0];e[0]++;e[1]+=info.render.triangles-c};
  const X=shadow();if(X)X.age=99;try{for(;frames<2;frames++)draw()}finally{r.renderBufferDirect=direct;info.update=up;info.render.calls=c0;info.render.triangles=t0}
  // a pass that is not drawn in every frame is shown as what it costs when it is drawn; `frame` is the average
  const out={},all={calls:0,tris:0};for(const p of['main','shadow near','shadow far','shadow still','post']){const n=seen[p]?.size;if(!n)continue;const every=p==='shadow still'?X.rest:p==='shadow far'&&X.farEvery?Math.min(X.farEvery,X.rest):2/n,row=out[p]={calls:0,tris:0,every,by:{}};for(const g in S[p]){const[a,b]=S[p][g];row.by[g]=[Math.round(a/n),Math.round(b/n)];row.calls+=a/n;row.tris+=b/n}all.calls+=row.calls/every;all.tris+=row.tris/every;row.calls=Math.round(row.calls);row.tris=Math.round(row.tris)}
  out.frame={calls:Math.round(all.calls),tris:Math.round(all.tris)};return out}}
/** the same as a table for the console: thousands of triangles / calls */
export function table(s){const T={},g=new Set();for(const p in s)for(const k in s[p].by||{})g.add(k);for(const k of g){T[k]={};for(const p in s)if(s[p].by?.[k]){const[c,t]=s[p].by[k];T[k][p]=(t/1000).toFixed(1)+'k / '+c}}T.TOTAL={};for(const p in s)T.TOTAL[p]=(s[p].tris/1000).toFixed(1)+'k / '+s[p].calls;return T}

/** What the graphics card needs for a picture, in milliseconds, with the culling and without it, by turns, so that heat and traffic are the same for both. Needs a browser that lets the card be timed (Chrome, Edge) */
export function createStopwatch(gl,cull){const X=gl.getExtension('EXT_disjoint_timer_query_webgl2');let job=null;
 const next=j=>{j.on=!j.on;j.k=0;cull(j.on)},median=a=>{a.sort((p,q)=>p-q);return a.length?+a[a.length>>1].toFixed(2):null};
 return{get busy(){return!!job},
  /** draws the frame, timed while somebody asks */
  run(draw){const j=job;if(!j)return draw();if(j.left<=0){for(let i=j.open.length;i--;){const o=j.open[i];if(!gl.getQueryParameter(o.q,gl.QUERY_RESULT_AVAILABLE)&&j.wait-->0)continue;if(gl.getQueryParameter(o.q,gl.QUERY_RESULT_AVAILABLE)&&!gl.getParameter(X.GPU_DISJOINT_EXT))(o.on?j.a:j.b).push(gl.getQueryParameter(o.q,gl.QUERY_RESULT)/1e6);gl.deleteQuery(o.q);j.open.splice(i,1)}
    if(!j.open.length){job=null;cull(true);const a=median(j.a),b=median(j.b);j.done({'culling on, ms':a,'culling off, ms':b,'saved, %':a&&b?Math.round((1-a/b)*100):null,frames:j.a.length+j.b.length})}return draw()}
   // the first frames after a change do not count
   if(j.k++<6)return draw();const q=gl.createQuery();gl.beginQuery(X.TIME_ELAPSED_EXT,q);try{draw()}finally{gl.endQuery(X.TIME_ELAPSED_EXT)}j.open.push({q,on:j.on});j.left--;if(j.k>=26)next(j)},
  start(frames=320){if(!X)return Promise.resolve('this browser does not let the graphics card be timed');if(job)return job.promise;const j={on:false,k:0,left:frames,wait:4000,open:[],a:[],b:[]};j.promise=new Promise(f=>j.done=f);job=j;next(j);return j.promise}}}
