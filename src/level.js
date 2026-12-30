// Which picture the game starts with: 'phone' (no shadows, no post, no physics engines, no pictures of far trees), 'low', 'auto' or 'high'. Chosen once at the start,
// because the trees, the crowd and the cars are built for it. The menu changes light, shadows and the size of the picture at once, the rest comes with the next start.
/** A machine that cannot carry 'auto': the processor draws the picture, or it has 4 GB of memory and less, or an old built-in chip next to four threads and fewer.
 *  A built-in chip or few threads alone say nothing: good laptops have the first, good desktops may have the second. In doubt it is not weak.
 *  memory and threads are undefined where the browser does not tell */
export const weak=({gpu='',memory,threads}={})=>/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu)||memory<=4||threads<=4&&/Intel(?!.*\b(Xe|Arc)\b).*\b(HD|UHD(?= Graphics \d)|GMA|Iris)\b|Radeon(?!.*\b(RX|Pro)\b).*(Vega|Graphics)/i.test(gpu);
/** q = the address, saved = the settings of the last ride {gfx, guess}. guess: true = the level was chosen here, false = by him in the menu. → {gfx, guess} */
export function startLevel({q,phone=false,saved=null,machine=()=>({})}){
 const known=v=>v==='low'||v==='auto'||v==='high',had=saved||{},want=q.get('gfx')||q.get('bench');
 if(want==='phone'||known(want))return{gfx:want,guess:true};
 if(phone)return{gfx:'phone',guess:true};
 if(known(had.gfx)&&had.guess!==true&&(had.gfx!=='auto'||had.guess===false))return{gfx:had.gfx,guess:had.guess};
 // the tools for pictures and numbers draw without a graphics card and want the whole city all the same
 if(['shot','bench','lite','cam'].some(k=>q.has(k)))return{gfx:'auto'};
 return weak(machine())?{gfx:'low',guess:true}:{gfx:'auto'}}
/** what the browser tells about the machine; gl = the context of the picture */
export function machine(gl){const n=globalThis.navigator||{},e=gl.getExtension('WEBGL_debug_renderer_info');return{memory:n.deviceMemory,threads:n.hardwareConcurrency,gpu:e?String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)):''}}
