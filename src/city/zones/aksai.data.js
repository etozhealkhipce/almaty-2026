// Zone aksai: collects the pieces of its streets, one file each. Fetched when a tile of the zone is built.
import * as T28 from './tole-bi-28.js';
const PARTS = [T28], all = k => PARTS.flatMap(p => p[k] || []);
export const houses = all('houses'), build = all('build'), fronts = all('fronts'), inlay = all('inlay'), clear = all('clear'), fences = all('fences'), trees = all('trees'), median = all('median'), boards = all('boards'), things = all('things'), cars = all('cars'), lamps = all('lamps');
export const ways = (...a) => PARTS.forEach(p => p.ways?.(...a));
export function draw(kit){ for (const p of PARTS) p.draw?.(kit); }
