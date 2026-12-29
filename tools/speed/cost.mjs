// node tools/speed/cost.mjs [square abai yard zhandosov park] [--json]
// One fresh game per column. Requires Node >=22.15 (registerHooks), cpp for shader counts.
// This is not a GPU benchmark. Keep the same Node, frame count and options on both sides.
import { fork, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { getHeapStatistics } from 'node:v8';
import { createHash } from 'node:crypto';
import { install, frame, files, jobs, gl, programs } from './host.mjs';

// Road centre lines from the tiles, paths and yard from tools/people/ride-city.mjs.
const places = { square: [-52, 2, 90], abai: [-1511.5, 1917.55, 84], yard: [-1479.1, 898.4, 90],
  zhandosov: [-4931, 3366.15, 48], park: [83.1, -74.6, 90] };
const now = () => performance.now(), total = a => a.reduce((s, n) => s + n, 0), N = 120;
const round = n => +n.toFixed(3);
function quant(a, p) { return round(a.slice().sort((x, y) => x - y)[Math.ceil(a.length * p) - 1]); }

// Time synchronous work only. Charge nested calls to the innermost category, e.g. poses not people.
function timers(g, renderer) {
  const { player, tr, city, source, hero, ui } = g.ctx, { people, fleet } = tr;
  const sums = {}; let parent;
  function hook(obj, key, label) {
    const fn = obj[key]; if (typeof fn !== 'function') throw Error('Missing ' + label + '.' + key);
    sums[label] = 0;
    obj[key] = function () {
      const outer = parent, t = now(); parent = label;
      try { return fn.apply(this, arguments); }
      finally { const ms = now() - t; parent = outer; sums[label] += ms; if (outer) sums[outer] -= ms; }
    };
  }
  hook(player, 'step', 'ride'); hook(g.riding, 'update', 'ride'); hook(hero, 'update', 'hero');
  hook(tr, 'update', 'cars'); hook(fleet, 'update', 'cars');
  hook(people, 'update', 'people'); hook(people, 'cull', 'people'); hook(people.crowd.walker, 'pose', 'poses');
  hook(city, 'update', 'stream'); hook(source, 'update', 'stream'); hook(city.landmarks, 'update', 'stream');
  hook(city.trees, 'update', 'trees'); hook(city.view, 'look', 'cull'); hook(city.view.cull, 'cascade', 'cull');
  hook(ui, 'update', 'ui'); hook(renderer, 'render', 'Three');
  return sums;
}

// GLSL as passed to shaderSource. Remove inactive #if branches before counting static sample sites.
// A loop body counts once, as does each arm of a dynamic branch. Not fetches per pixel.
function reads(src) {
  const input = src.replace(/^\s*#(?:version|extension).*$/gm, '');
  const p = spawnSync('cpp', ['-P', '-undef', '-nostdinc', '-DGL_ES=1', '-D__VERSION__=300', '-'], { input, encoding: 'utf8' });
  if (p.error?.code === 'ENOENT') return '?'; // no preprocessor on this machine: everything else is still measured
  if (p.status !== 0) throw p.error || Error(p.stderr);
  return (p.stdout.match(/\b(?:texture(?!Size|Query)\w*|texelFetch\w*)\s*\(/g) || []).length;
}
function census(g, r, shadow) {
  const direct = r.renderBufferDirect, log = console.table, used = new Map(), targets = new Map();
  const { cam, tr, city, hero } = g.ctx;
  const roots = new Map([[tr.fleet.group, 'cars'], [tr.people.group, 'people'], [city.trees.group, 'trees'],
    [city.far.group, 'far'], [city.landmarks.group, 'places'], [hero.group, 'hero'], [city.group, 'city']]);
  const grade = new Map(Object.entries(g.grade.m).map(([k, v]) => [v, k]));
  r.renderBufferDirect = function (c, scene, geo, mat, o, group) {
    const before = r.info.render.calls;
    direct.call(this, c, scene, geo, mat, o, group);
    if (r.info.render.calls === before) return;
    const rt = r.getRenderTarget(), cascade = shadow._cameras.indexOf(c);
    const pass = cascade >= 0 ? 'shadow' + cascade : c === cam ? 'main' : grade.get(mat) || 'bloom';
    const res = cascade >= 0 ? shadow.mapSize.x + 'x' + shadow.mapSize.y : rt ? rt.width + 'x' + rt.height + (rt.samples ? ' MSAA' + rt.samples : '') : innerWidth + 'x' + innerHeight;
    const key = pass + ' ' + res;
    if (c !== cam && cascade < 0) targets.set(key, (targets.get(key) || 0) + 1); else targets.set(key, 2);
    const p = r.properties.get(mat).currentProgram.program;
    let label = grade.get(mat) || mat.name || o.name;
    for (let a = o; !label && a; a = a.parent) label = roots.get(a);
    (used.get(p) || used.set(p, new Set()).get(p)).add(label || mat.type);
  };
  console.table = () => {};
  let counts;
  try { counts = g.info(true); } finally { console.table = log; r.renderBufferDirect = direct; }
  const shaders = {};
  for (const [{ vs, fs }, names] of used) {
    const id = createHash('sha256').update(vs).update(fs).digest('hex').slice(0, 8);
    shaders[id] = { names: [...names].sort(), bytes: [Buffer.byteLength(vs), Buffer.byteLength(fs)], sites: [reads(vs), reads(fs)] };
  }
  return { counts, passes: Object.fromEntries([...targets].map(([k, v]) => [k, v / 2])), shaders };
}

async function run(name) {
  const [x, z, h] = places[name]; install(`?ride&nolock&x=${x}&z=${z}&h=${h}&hour=15&weather=clear`);
  let seed = 41; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const errors = [], report = console.error;
  console.error = (msg, ...rest) => { if (!errors.includes(msg)) report(msg, ...rest); errors.push(msg); };
  const start = now(); await import('../../src/main.js');
  const load = { ms: Math.round(now() - start), bytes: total([...files.values()]), files: files.size, programs: programs.length };
  const g = globalThis.__g, { city, tr, scene, input } = g.ctx, crowd = tr.people.crowd;
  const { sunShadow, CASCADES } = await import('../../src/light.js'), { NAMES } = await import('../../src/crowd.js');
  const { near } = await import('../../src/props-near.js');
  let r, time = now() + 20;
  const on = scene.onBeforeRender;
  scene.onBeforeRender = function (renderer, ...args) { r = renderer; return on.call(this, renderer, ...args); };
  const tick = () => frame(time += 1000 / 60);
  // Observe the stream with the usual frame budget. Include stalls BETWEEN frames separately.
  const tiles = [], arrivals = [], gaps = []; jobs.length = 0;
  for (let i = 0; i < 180; i++) {
    const n = crowd.ready, fine = near.on, t = now(); tick(); const end = now();
    if (city.stat.steps) tiles.push(end - t);
    await sleep(5);
    if (crowd.ready !== n || near.on !== fine) { gaps.push(now() - end - 5); arrivals.push(i); }
  }
  scene.onBeforeRender = on;
  await city.ready(x, z, { all: true });
  for (let i = 0; i < 300 && crowd.ready < NAMES.length; i++) await sleep(50);
  if (!g.riding.ready || !r || crowd.ready !== NAMES.length || errors.length) throw Error('Incomplete game: ' + [g.info().riding, crowd.ready, ...new Set(errors)]);
  const sums = timers(g, r);
  for (let i = 0; i < 30; i++) tick();
  for (const k in sums) sums[k] = 0;
  let uploads = 0, personBytes = 0;
  const attrs = new WeakSet();
  tr.people.group.traverse(o => { if (o.instanceMatrix) { attrs.add(o.instanceMatrix.array); for (const a of Object.values(o.geometry.attributes)) attrs.add(a.array); } });
  gl.bufferSubData = (type, offset, a, from, count) => {
    const size = count === undefined ? a.byteLength : count * a.BYTES_PER_ELEMENT;
    uploads += size; if (attrs.has(a)) personBytes += size;
  };
  input.press('KeyW');
  const times = [], first = getHeapStatistics(), late = programs.length;
  for (let i = 0; i < N; i++) { const t = now(); tick(); times.push(now() - t); }
  const last = getHeapStatistics(); input.release('KeyW');
  const cpu = Object.fromEntries(Object.entries(sums).map(([k, ms]) => [k, round(ms / N)]));
  cpu.other = round((total(times) - total(Object.values(sums))) / N);
  const result = { load, cpu, p50: quant(times, .5), p95: quant(times, .95), max: quant(times, 1),
    allocated: first.total_allocated_bytes == null ? null : Math.round((last.total_allocated_bytes - first.total_allocated_bytes) / N),
    bufferBytes: Math.round(uploads / N), peopleBytes: Math.round(personBytes / N),
    workerMax: jobs.length ? round(Math.max(...jobs.map(j => j.worker))) : null,
    receiveMax: jobs.length ? round(Math.max(...jobs.map(j => j.receive))) : null,
    tileFrameMax: tiles.length ? quant(tiles, 1) : null, arrivals: arrivals.length, gapMax: gaps.length ? quant(gaps, 1) : null,
    latePrograms: late - load.programs, ridePrograms: programs.length - late, crowd: crowd.ready, propsNear: near.on,
    moved: round(Math.hypot(g.player.x - x, g.player.z - z)), cascades: CASCADES,
    ...census(g, r, sunShadow.s) };
  if (errors.length || !result.counts.main || !result.counts.post) throw Error('Invalid frame');
  return result;
}

function table(data) {
  const rows = {}, shaders = {};
  for (const [k, d] of Object.entries(data)) {
    const put = (label, v) => { (rows[label] ??= {})[k] = v ?? '-'; };
    put('load ms / public bytes', d.load.ms + ' / ' + d.load.bytes);
    put('programs load + warm + W', [d.load.programs, d.latePrograms, d.ridePrograms].join('+'));
    put('crowd / near props / moved m', [d.crowd, d.propsNear, d.moved].join(' / '));
    for (const [key, v] of Object.entries(d.cpu)) put('ms ' + key, v);
    put('frame p50 / p95 / max ms', [d.p50, d.p95, d.max].join(' / '));
    put('V8 allocated B/frame', d.allocated); put('buffer B/frame (people)', `${d.bufferBytes} (${d.peopleBytes})`);
    put('tile worker / receive max ms', [d.workerMax, d.receiveMax].join(' / ')); put('tile frame max ms', d.tileFrameMax);
    put('model arrivals / gap max ms', d.arrivals + ' / ' + (d.gapMax ?? '-'));
    for (const [p, v] of Object.entries(d.passes)) put(p, v);
    for (const [p, row] of Object.entries(d.counts)) {
      put(p + ' calls / tris' + (row.every ? ' @1/' + row.every : ''), row.calls + ' / ' + row.tris);
      for (const [group, a] of Object.entries(row.by || {})) put('  ' + p + ' ' + group, a.join(' / '));
    }
    for (const [id, s] of Object.entries(d.shaders)) {
      const entry = shaders[id] ??= { ...s, names: new Set(), places: {} };
      for (const n of s.names) entry.names.add(n); entry.places[k] = 'yes';
    }
  }
  for (const [id, s] of Object.entries(shaders).sort()) rows[`${id} ${s.bytes.join('/')}B ${s.sites.join('/')}tex ${[...s.names].sort().join(',')}`] = s.places;
  const names = Object.keys(data), width = Math.max(...Object.keys(rows).map(k => k.length));
  console.log('Node, no GPU | ms = synchronous wall time, 120 frames with W | VS/FS bytes, static sample sites');
  for (const [k, row] of [['metric', Object.fromEntries(names.map(n => [n, n]))], ...Object.entries(rows)])
    console.log(k.padEnd(width), ...names.map(n => String(row[n] ?? '-').padStart(26)));
}

if (process.send) {
  const data = await run(process.argv[2]); process.send(data, () => process.exit(0));
} else {
  const args = process.argv.slice(2).filter(a => a !== '--json'), data = {};
  for (const name of args.length ? args : Object.keys(places)) {
    if (!Object.hasOwn(places, name)) throw Error('Choose: ' + Object.keys(places));
    const child = fork(new URL(import.meta.url), [name], { silent: false });
    child.on('message', value => { data[name] = value; });
    await new Promise((ok, no) => child.on('exit', code => code || !data[name] ? no(Error(name + ' failed')) : ok()));
    console.error(name, data[name].p50, 'ms');
  }
  if (process.argv.includes('--json')) console.log(JSON.stringify(data)); else table(data);
}
