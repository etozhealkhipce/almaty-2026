// After npm run build: node tools/speed/warm.cjs (browser setup in tools/browser.cjs).
// Count actual links, not the net size of Three's cache: programs can be evicted.
const {launch}=require('../browser.cjs');
const assert=require('node:assert/strict');

async function check(browser){
 const {preview}=await import('vite');
 const server=await preview({preview:{host:'127.0.0.1',port:0},open:false});
 try{
  const page=await browser.newPage({viewport:{width:480,height:300}}),errors=[];
  page.setDefaultTimeout(480000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))});
  await page.addInitScript(()=>{
   Document.prototype.hasFocus=()=>false;
   const gl=WebGL2RenderingContext.prototype,link=gl.linkProgram,use=gl.useProgram;
   const links=window.links=[],programs=new WeakMap();
   gl.linkProgram=function(p){
    const source=this.getAttachedShaders(p).map(s=>this.getShaderSource(s)).join('\n');
    const name=source.includes('varying float bF;')?'walls':source.includes('varying vec4 bK;')?'trim':source.match(/#define SHADER_TYPE (\w+)/)?.[1]||'other';
    const item={name,ready:document.body.classList.contains('ready'),used:false};
    programs.set(p,item);links.push(item);return link.call(this,p);
   };
   gl.useProgram=function(p){const item=programs.get(p);if(item)item.used=true;return use.call(this,p)};
  });
  // No lite: it skips compileAsync. Keep the same view as the detailed model streams in.
  await page.goto(server.resolvedUrls.local[0]+'?x=-74&z=1&h=90&ride&nolock&cam=-74,2,1,90,14',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.__g,null,{polling:500});
  console.log('before ready',await page.evaluate(()=>links.filter(l=>!l.ready).length));
  await page.waitForFunction(()=>__g.ctx.scene.getObjectByName('cathedral-near')?.visible,null,{polling:500});
  await page.evaluate(async()=>{
   await __g.ctx.city.ready(-74,1,{all:true});
  });
  // Streaming assets have their own asynchronous compilation. Give them a daytime control.
  let dayLinks;
  for(const hour of [15,15,15,15,19,19.5,20,21]){
   const result=await page.evaluate(async hour=>{
    const g=__g,c=g.ctx;g.pause=true;c.app.state.clock=hour*60;
    for(let i=0;i<60;i++)g.step(1/60);
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
    const {calls,tris}=g.info();
    return {hour:c.weather.state.hour,calls,tris,linked:links.length,used:links.filter(l=>l.used).length};
   },hour);
   console.log(JSON.stringify(result));
   assert(Math.abs(result.hour-hour)<.1 && result.calls>0);
   if(hour===15)dayLinks=result.linked;
  }
  const links=await page.evaluate(()=>window.links);
  assert.deepEqual(errors,[]);
  for(const name of ['walls','trim']){
   assert(links.some(l=>l.name===name&&!l.ready&&l.used),name+' not warmed and drawn');
   assert(!links.some(l=>l.name===name&&l.ready),name+' recompiled');
  }
  assert.deepEqual(links.slice(dayLinks),[],'new links at dusk');
 }finally{await server.close()}
}
launch().then(async browser=>{try{await check(browser)}finally{await browser.close()}}).catch(e=>{console.error(e);process.exitCode=1});
