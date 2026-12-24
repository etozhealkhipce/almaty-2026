// Render scale that follows the frame rate both ways. Feed it frame times in ms; returns a new pixel ratio or null.
export function createQuality({min=.85,max=1.25,step=.1,low=46,high=56,window:W=1000}={}){
 let pr=max,t=0,n=0,bad=0,good=0,warm=3000,up=-1e9,now=0,wait=5;const zero=()=>{t=n=0};
 return{get ratio(){return pr},frame(ms,visible=true){
  if(!visible){zero();bad=good=0;warm=1500;return null}
  if(ms>180){zero();warm=Math.max(warm,600);return null}// a hitch says nothing about the GPU
  now+=ms;if(warm>0){warm-=ms;return null}t+=ms;n++;if(t<W)return null;const fps=n*1000/t;zero();
  if(fps<low){bad++;good=0}else if(fps>high){good++;bad=0}else bad=good=0;
  if(bad>=2&&pr>min+.001){bad=0;if(now-up<15000)wait=Math.min(180,wait*3);pr=Math.max(min,+(pr-step).toFixed(3));warm=400;return pr}// the last step up was too much: try again much later
  if(good>=wait&&pr<max-.001){good=0;up=now;pr=Math.min(max,+(pr+step).toFixed(3));warm=400;return pr}
  return null}}}
