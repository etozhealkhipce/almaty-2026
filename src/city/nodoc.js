// A document for code that paints on a canvas while it lays out geometry (src/buildings.js), in a worker or in node: every call does nothing.
// Must be imported before tools/solids.mjs, whose own stand-in (a Proxy) is fifty times slower.
const no=()=>{},grad={addColorStop:no},text={width:100},c2d={canvas:null,measureText:()=>text,createLinearGradient:()=>grad,createRadialGradient:()=>grad,getImageData:()=>({data:[]})};
for(const k of['fillRect','strokeRect','clearRect','fillText','strokeText','beginPath','closePath','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','arc','ellipse','rect','clip','fill','stroke','save','restore','translate','rotate','scale','drawImage','putImageData','setTransform'])c2d[k]=no;
const el=()=>({width:1,height:1,style:{},getContext:()=>c2d,addEventListener:no,removeEventListener:no,setAttribute:no});
if(typeof document==='undefined')globalThis.document={createElement:el,createElementNS:el};
export {};
