/* global __CITY__ */
// '?v=…' of this bake of the city (vite.config.js), nothing in node
export const V=typeof __CITY__==='string'&&__CITY__?'?v='+__CITY__:'';
