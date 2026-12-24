// Sorts the ground of the centre, or of a tile of the city (which the browser has in its cache already), for src/jolt/layers.js. In: {id, url} or {id, W}; out: {id, p} or {id, err}.
import earcut from 'earcut'; import { decodeTile, gunzip } from '../../tools/city/decode.mjs'; import { packTile, packCentre } from './layers.js';
onmessage = async e => {
  const { id, url, W } = e.data;
  try { let p; if (W) p = packCentre(W); else { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); p = packTile(decodeTile(await gunzip(await r.arrayBuffer())), earcut); }
    postMessage({ id, p }, [p, p.deck].flatMap(o => o ? [o.t, o.y, o.cells, o.idx, o.v, o.stone].filter(Boolean).map(a => a.buffer) : [])); }
  catch (x) { postMessage({ id, err: String(x?.stack || x) }); }
};
