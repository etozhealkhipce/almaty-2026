// Local host for frame-cost. No network, rasterization, image decoding, audio or DOM layout.
import fs from 'node:fs';
import { Worker, workerData, parentPort } from 'node:worker_threads';
import { registerHooks } from 'node:module';
import { resolveObjectURL } from 'node:buffer';

const base = new URL('../../public/', import.meta.url), noop = () => {};
export const files = new Map(), jobs = [], programs = [];
function read(url) {
  const u = new URL(url, base); u.search = '';
  if (!u.href.startsWith(base.href)) throw Error('Not in public/: ' + url);
  const b = fs.readFileSync(u), file = u.href.slice(base.href.length);
  if (!files.has(file)) { files.set(file, b.length); parentPort?.postMessage({ file, size: b.length }); }
  return b;
}
globalThis.fetch = async url => new Response(url === globalThis.location?.href ? '' : read(url));
if (parentPort) {
  Object.assign(globalThis, { self: globalThis, onmessage: null, postMessage: (v, t) => parentPort.postMessage(v, t) });
  await import(workerData);
  parentPort.on('message', data => onmessage({ data }));
}
class LocalWorker extends Worker {
  constructor(url) {
    super(new URL(import.meta.url), { workerData: url.href });
    const city = url.pathname.endsWith('/city/worker.js');
    this.on('message', data => {
      if (data.file) { files.set(data.file, data.size); return; }
      const start = performance.now(); this.onmessage({ data });
      if (city && data.r) jobs.push({ worker: data.ms, receive: performance.now() - start });
    });
  }
}

// Like tools/models/cathedral/shaders.mjs: Three builds render lists and GLSL but GL does no work.
const w = 1280, h = 720, multi = { multiDrawArraysWEBGL: noop, multiDrawElementsWEBGL: noop };
let id = 100000;
export const gl = new Proxy({
  TRIANGLES: 4, LINES: 1, POINTS: 0, UNSIGNED_INT: 5125, UNSIGNED_SHORT: 5123, NO_ERROR: 0,
  drawingBufferWidth: w, drawingBufferHeight: h, drawingBufferColorSpace: 'srgb',
  getContextAttributes: () => ({ depth: true, antialias: false }), isContextLost: () => false,
  getSupportedExtensions: () => ['WEBGL_multi_draw', 'EXT_color_buffer_float', 'KHR_parallel_shader_compile'],
  getExtension: n => n === 'WEBGL_multi_draw' ? multi : n === 'KHR_parallel_shader_compile' ? { COMPLETION_STATUS_KHR: 37297 } : n === 'EXT_color_buffer_float' ? {} : null,
  getParameter: p => p === gl.VERSION ? 'WebGL 2.0' : p === gl.SHADING_LANGUAGE_VERSION ? 'WebGL GLSL ES 3.00' :
    p === gl.VIEWPORT || p === gl.SCISSOR_BOX ? [0, 0, w, h] : p === gl.MAX_SAMPLES ? 4 :
    [gl.MAX_VERTEX_ATTRIBS, gl.MAX_TEXTURE_IMAGE_UNITS, gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS].includes(p) ? 16 : 8192,
  getShaderPrecisionFormat: () => ({ precision: 23, rangeMin: 127, rangeMax: 127 }),
  createShader: type => ({ type }), shaderSource: (s, code) => { s.code = code; },
  createProgram() { const p = {}; programs.push(p); return p; },
  attachShader(p, s) { p[s.type === gl.VERTEX_SHADER ? 'vs' : 'fs'] = s.code; },
  getProgramParameter: (p, k) => k === gl.ACTIVE_ATTRIBUTES || k === gl.ACTIVE_UNIFORMS ? 0 : true,
  getShaderParameter: () => true, getProgramInfoLog: () => '', getShaderInfoLog: () => '', getError: () => 0,
  checkFramebufferStatus: () => gl.FRAMEBUFFER_COMPLETE, getUniformLocation: () => null, getAttribLocation: () => -1,
}, { get(t, k) { return t[k] ??= /^[A-Z0-9_]+$/.test(k) ? id++ : /^create/.test(k) ? () => ({}) : noop; } });

function image(b) {
  const i = b.indexOf('ispe'), l = b.indexOf('VP8L'), x = b.indexOf('VP8X'), v = b.indexOf('VP8 ');
  if (i > 0) return { width: b.readUInt32BE(i + 8), height: b.readUInt32BE(i + 12) };
  if (x > 0) return { width: b.readUIntLE(x + 12, 3) + 1, height: b.readUIntLE(x + 15, 3) + 1 };
  if (l > 0) { const n = b.readUInt32LE(l + 9); return { width: (n & 16383) + 1, height: (n >> 14 & 16383) + 1 }; }
  if (v > 0) return { width: b.readUInt16LE(v + 14), height: b.readUInt16LE(v + 16) };
  throw Error('Unknown image format');
}
class Image extends EventTarget {
  set src(url) {
    const done = b => { Object.assign(this, image(b)); queueMicrotask(() => { this.onload?.(); this.dispatchEvent(new Event('load')); }); };
    if (url.startsWith('blob:')) resolveObjectURL(url).arrayBuffer().then(b => done(Buffer.from(b))); else done(read(url));
  }
}
// Opaque placeholder: the foliage hull needs nonempty rows. No pixel values are measured.
const pixels = (width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4).fill(255) });
const ctx = new Proxy({ measureText: s => ({ width: s.length * 10 }), getImageData: (x, y, w, h) => pixels(w, h),
  createImageData: pixels, createLinearGradient: () => ctx, createRadialGradient: () => ctx }, { get: (t, k) => t[k] ?? noop });
class Element extends EventTarget {
  constructor(width = 0, height = 0) {
    super(); this.width = width; this.height = height; this.style = { setProperty: noop }; this.dataset = {};
    const c = new Set(); this.classList = { add: n => c.add(n), remove: n => c.delete(n), contains: n => c.has(n), toggle: (n, v) => v ? c.add(n) : c.delete(n) };
  }
  append() {} prepend() {} remove() {} setAttribute() {} blur() {} focus() {} replaceChildren() {}
  getContext(kind) { if (kind === '2d') return ctx; gl.canvas = this; return gl; }
}
export let frame;
export function install(search) {
  registerHooks({ load: (url, context, next) => url.endsWith('.css') ? { shortCircuit: true, format: 'module', source: '' } : next(url, context) });
  const node = tag => tag === 'img' ? new Image() : new Element(), events = new EventTarget();
  Object.assign(globalThis, { window: globalThis, self: globalThis, Worker: LocalWorker, location: { search, href: 'http://x/' + search },
    innerWidth: w, innerHeight: h, devicePixelRatio: 1, Image, OffscreenCanvas: Element, Path2D: class {},
    createImageBitmap: async (blob, x, y, width, height) => ({ ...(width===undefined ? image(Buffer.from(await blob.arrayBuffer())) : { width, height }), close: noop }),
    document: Object.assign(new EventTarget(), { baseURI: base.href, body: node(), documentElement: node(),
      getElementById: () => null, createElement: node, createElementNS: (_, tag) => node(tag), hasFocus: () => true }),
    getComputedStyle: () => ({ getPropertyValue: () => '' }), localStorage: { getItem: () => null, setItem: noop }, sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    addEventListener: events.addEventListener.bind(events), dispatchEvent: events.dispatchEvent.bind(events),
    requestAnimationFrame(fn) { if (fn.name === 'frame' && fn.length) frame = fn; /* the game loop takes the time, the map's painter takes nothing */ else setImmediate(fn); },
  });
  // the watch over the start stands in the page itself
  (0, eval)(/<script>(\/\* The watch over the start[\s\S]*?)<\/script>/.exec(fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'))[1]);
}
