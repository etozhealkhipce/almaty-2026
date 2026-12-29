# City data format, version 1
> **Note from city-run (after reading drive-boston, ideas only, it has no licence):** v1 needs NO format change. Merged street surfaces, far boxes, decks with their own y: all there already.
> Two points for the bake, not the format: (a) heights: smooth the DEM hard and level streets across their width; kinks between neighbouring 32 m cells on streets under about 1.5 %, or the bike hops at speed. (b) decks: neighbouring strips must share end heights, ramps no steeper than about 6 %.
> The diagonal in this file is right and is what the runtime uses.
Owner: city-data (tools/city, public/city). Runtime: city-run (src/city/*.js).
**Change log** (newest first; the reader must check `index.json.version`)
- v1, third bake: **new class 12 `trail`** (steep path or track, over 23 % and up to 100 %) in lines and graph; graph.bin has two more sections, 3 (slope of the trails) and 4 (what lies behind them). Old readers skip the sections, but **tables indexed by class need a 13th entry** (`FEEL` in atlas.js: without it a trail costs 1.2, less than a path, and routes would go over the mountain). Lanes between private houses are only as wide as the houses let them be (3.5 m at least). Edge and address numbers are new again.
- v1, second bake (layout unchanged, but edge and address numbers are new: never mix files of two bakes): walls keep 1.7 m (streets), 1.4 m (drives), 1.1 m (paths) away from the middle of every graph way; no bus shelter on a path one rides on; the graph ends where the tiles end; ramps that start under a bridge go down to the street below, foot ramps steeper than 23 % and other ramps steeper than 28 % are not in the graph.
- v1, notes added after the first bake (nothing in the layout changed): tiles that lie wholly in the centre have no file; the centre rectangle is now -605…740 × -620…575 (read it from the index); a closed gate stands in an uncut fence and blocks its whole width; addresses inside the centre are not in addr.bin.
- v1: first version. Working decoder: `tools/city/decode.mjs` (no dependencies, runs in node, page and worker; import it or copy it).

Data © OpenStreetMap contributors, ODbL 1.0. Elevation: Terrain Tiles (Mapzen/Tilezen, AWS open data; SRTM, GMTED2010 and others). The start or about screen has to show «© участники OpenStreetMap».

## Coordinates
Same as build-world.mjs: x east, z SOUTH, metres, origin lat 43.2588 lon 76.9532, `x=(lon-LO)*111320*cos(LA)`, `z=-(lat-LA)*110574`. y is metres above the plane origin of the centre (absolute height = y + `index.base`, base = W.base = 804.08 m).
Tiles are 512 m squares: tile (i,j) covers x 512i…512(i+1), z 512j…512(j+1); i, j may be negative. Tile file: `public/city/t/<i>_<j>.bin`. Tile coordinates count from the corner (512i, 512j) in units of **U = 0.05 m** (0…10240 inside; houses may stick out, then below 0 or above 10240).
Angles: integer 0…1023, `a = v/1024*2π`, direction = `(cos a, sin a)` in (x, z). A normal points OUT of the wall.

## Files
| file | what |
|---|---|
| `index.json` | version, base, bounds, list of tiles, tables (classes, kinds, palettes), centre rectangle, sizes |
| `streets.json` | array of street names (Russian); street id = index. 0 = `""`, no name |
| `height.bin` | ONE height grid for the whole city, 32 m cells |
| `t/<i>_<j>.bin` | tiles. No file = nothing but bare terrain (mountains, steppe): draw the height grid only |
| `graph.bin` | road graph for long routes, main component only |
| `addr.bin` | doors and shop fronts proved reachable by bike; made by the bake for its own check, not shipped with the game |
| `overview.bin` | simplified map |
| `far.bin` | boxes of houses for the horizon |

All `.bin` files are **gzip** (`new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()`, node `zlib.gunzipSync`). The server must NOT add `Content-Encoding: gzip` for them. Inside: 4 bytes magic, then sections: `u8 id, u32le byte length, data`. **Skip unknown ids.** A missing section = empty list.
Numbers in the data: `v` = unsigned LEB128 varint, `s` = zigzag varint, `u8`. A *list* = `v count` then the items. A *run of points* = `v n` then n times `s dx, s dz`, each the difference to the previous point; the first one is the difference to the **pen**. The pen starts at (0,0) in each section and is kept from item to item (all points in the section, rings and single ones alike).

## The centre
The hand-made centre keeps the rectangle `index.centre = {x0,x1,z0,z1}`. Tiles hold NOTHING inside it: surfaces, lines and fences are cut at the rectangle, houses are left out when their centre (mean of the outline points) lies in it, the same for trees, lamps and so on.
So the runtime crops world.json to that rectangle: triangles and rings cut at it; houses, trees, lamps, shops, stops with the point (for houses the mean of `P`) outside dropped. What world.json has beyond (the invented band up to `margin`, `outRoads`) must not be drawn. The same buffers and widths are used on both sides, so street edges meet at the line.
Inside the rectangle the height grid is exactly `W.slope[0]*x + W.slope[1]*z`; outside it goes over to the real terrain in about 500 m.

## height.bin, magic `ACH1`
Section 1: `v W, v H, s X0, s Z0, v CELL` (metres; node (i,j) is at X0+i*CELL, Z0+j*CELL), then W*H times `s d`, row by row, unit 0.02 m: `h[i,j] = d + h[i-1,j] + h[i,j-1] - h[i-1,j-1]` (missing neighbours = 0).
**The surface is made of triangles, not bilinear**: a cell is cut by the diagonal (i,j)–(i+1,j+1). With f,g = fractions in x,z: `f>=g ? h00+(h10-h00)*f+(h11-h10)*g : h00+(h11-h01)*f+(h01-h00)*g`. If every ground mesh is cut along the lines x=k·32, z=k·32 and x−z=k·32, all layers lie exactly on it and nothing flickers. X0 and Z0 are multiples of 512, so tile borders are grid lines.

## Tiles, magic `ACT1`
| id | section | item |
|---|---|---|
| 1 | surfaces | list of layers: `u8 code`, list of polygons: `v rings`, then per ring a run of points. First ring = outside, the rest = holes; not closed (last ≠ first) |
| 2 | no kerb | list of `v`: differences between numbers of those edges of the layers with code 1 that have NO kerb (joint with an unpaved road, strip, centre, tile border). Edge k starts at the k-th point of code 1, counted through all its polygons and rings, and runs to the next point of the ring |
| 3 | lines | road centrelines, cut at the tile border: `u8 class, u8 flags, v width dm, u8 lanes, v street, v edge+1 (graph edge, 0 = not in the graph), v offset dm (distance along the edge of the first point)`, run of points |
| 4 | strips | roads off the ground: `u8 kind, u8 class, u8 flags, v width dm, u8 lanes, v street, v edge+1, v offset dm`, `v n`, n times `s dx, s dz, s dy` (y absolute in the city frame, unit U; the pen has y too) |
| 5 | houses | see below |
| 6 | foreign houses | list of polygons like in 1: the parts of houses of neighbour tiles, or of the centre, that stick into this one (only for the raster, code 4) |
| 7 | fences | `u8 kind, u8 height dm`, run of points. Openings are already cut out: what is in the list is closed |
| 8 | gates | `s dx, s dz, v angle (along the opening), u8 kind, u8 width dm, u8 open (1 = a bike gets through)` |
| 9 | trees | `s dx, s dz, u8 height (0.1 m), u8 kind` 0 broad, 1 poplar, 2 pine, 3 spruce (as world.json) |
| 10 | lamps | `s dx, s dz, v angle (towards the road), u8 kind` 1 street, 0 park |
| 11 | zebras | `s dx, s dz, v angle (along the road), v road width dm` |
| 12 | junctions | `s dx, s dz, u8 radius dm/2, u8 signals` crossings of named or major streets: no lane marks within the radius |
| 13 | bus stops | `s dx, s dz, v angle (direction of travel)`: place of the shelter between kerb and pavement |
| 14 | doors | `v house (index in 5), s dx, s dz (point on the wall), v angle (normal), v address+1 (index in addr.bin, 0 = only for looks)` |
| 15 | shop fronts | `v house, s dx, s dz, v angle, u8 kind (index.shops), v front+1 (index in addr.bin, 0 = not reachable)` |
| 16 | rails | `u8 kind` 0 railway, 1 tram, 2 cable way, 3 metro on the surface; run of points |

**Surface codes** (1–4 and 9 as in world.json): 0 grass and soil · 1 asphalt road · 2 pavement, footway, square · 3 ditch (aryk) · 4 house (only 5 and 6, never a layer) · 5 water · 6 unpaved road · 7 railway ballast · 8 sports ground or playground · 9 nothing · 10 field, steppe · 11 wood · 12 bare rock, scree, sand.
The layers of a tile do not overlap and leave no gaps, except under open strips (kind 2) and in the centre. Houses stand ON the layers and do not cut them. To get a raster: fill all layers, then trenches (kind 2) with 9 or an own code, then houses with 4. Heights over the terrain as in the centre: road 0, unpaved 0, pavement .14, grass and all soft ground .13, ditch bottom −.42, water about −.5…−1.
**Flags** of lines, strips and graph edges: 1 one-way (in the direction of the points) · 2 link/ramp · 4 unpaved · 8 bridge · 16 tunnel · 32 has street lamps · 64 private or closed (not in the graph) · 128 bikes and people only.
**Classes** `index.classes`: 0 trunk, 1 primary, 2 secondary, 3 tertiary, 4 residential, 5 service or yard drive, 6 pedestrian, 7 footway, 8 cycleway, 9 path, 10 steps, 11 track, 12 trail (a path or track with a stretch of 20 m steeper than 23 %).
Lane marks are not stored: derive them from the lines as build-world.mjs does (class ≤ 4, not unpaved, outside junction radii).

**Strips.** Only where a street leaves the ground. kind 0 ramp on an embankment (draw side walls down to the terrain), 1 bridge deck (free underneath, needs parapets and pillars), 2 open cutting (draw side walls up to the terrain; the ground layers have a hole there), 3 covered tunnel (the ground above it stays closed). Under kinds 0 and 1 the ground layers are complete. Neighbouring strips share end points with the same y. Bridges over rivers are NOT strips: there the road is simply on the ground and the water has a gap. A street under a bridge is an ordinary line, so (x,z) can have two floors: choose the one nearest to the rider's y.

**Houses** (5): list of `u8 flags, u8 kind, u8 levels, v height dm, u8 roof shape, u8 wall colour, u8 roof colour, v street, u8 length + utf-8 house number`, if flags&1 then `v min height dm`, `v rings`, rings as runs of points (outside first, counted like `P` in world.json: area by the formula in build-world.mjs positive).
flags: 1 has min height, 2 is a building part standing on another house (no collision when min height > 2.5 m), 4 old low plaster house, 8 glass. kind `index.houseKinds`: 0 plain, 1 retail, 2 tower, 3 flat, 4 office, 5 private (one-family house), 6 garage, 7 industrial, 8 school, 9 religious; for materials of buildings.js map 5→office, 6→plain, 7→plain, 8→office, 9→office. roof: 0 flat, 1 hipped, 2 gabled, 3 dome, 4 pyramid. Colours index `index.wall` and `index.roof`.
Fence kinds: 0 mesh or bars, 1 solid wall, 2 hedge, 3 guard rail, 4 profiled sheet (private houses). Gate kinds: 0 gate, 1 lift gate (barrier), 2 bollards, 3 wicket.

## graph.bin, magic `ACG1`
Bikes only, one connected component, no steps, no closed yards. Unit U, global coordinates (may be negative), one pen per section.
Section 1, nodes: `v n`, n times `s dx, s dz`. Section 2, edges: `v n`, then `s da (difference to a of the previous edge), s b-a, u8 class, u8 flags, v width dm, u8 lanes, v street, v length dm, v inner points`, and these as `s dx, s dz` starting from node a (own pen per edge). A one-way flag is meant for cars: a bicycle may ride against it, at a price.
Section 3, trails: list of `v difference to the previous edge number, u8 steepest 20 m in %, u8 mean slope in %` (decoder: `e.steep`, `e.slope`, as rise / run, without a direction: ask the height grid). Section 4: list of `v difference`: edges that are no trails themselves but can only be reached over one (decoder: `e.remote`).
Without the trails the rest that is not `remote` is still one component, and every address hangs on it: **routes should leave out class 12**, nothing gets lost.
## addr.bin, magic `ACA1`
Section 1, doors: `v n`, n times `s dx, s dz (point on the wall), v angle (normal), v street, u8 length + number, v edge, v offset dm, v path dm`. Section 2, fronts: the same with `u8 kind` after the angle. Sorted by tile; **address id = position in the list**.
`edge` + `offset` = the access point on the graph; `path` = length of the free way from there to the door, checked on a 1 m raster against houses, water, fences and closed yards. Every entry is reachable by construction; whatever failed is not in the file.
## overview.bin, magic `ACO1`
Unit 1 m, global coordinates, one pen per section. Section 1, roads: list of `u8 class, v street`, run of points. 2, areas: list of `u8 kind (0 park, 1 water, 2 wood, 3 built-up)`, `v rings`, runs of points. 3, rivers: list of `v width m`, run of points. 4, districts: list of `u8 length + name`, `s x, s z` (label, absolute), `v rings`, runs of points. 5, railways: list of runs of points.
## far.bin, magic `ACF1`
Unit 1 m, one pen. Section 1: list of `s dx, s dz, v half length, v half width, v angle (long side), v height m, u8 wall colour`: a box for every house of 9 m and more or 600 m² and more. The centre is left out.

Section 2, added by `node tools/city/farlook.mjs` after every bake and after changes of `series.js` or of the zones: list of up to 256 colours (3 x u8, square root of the linear value), then for every box of section 1 `u8 colour, u8 style, u8 storeys`, as the near house has them. Without it the boxes take the wall colour of section 1.

Section 3, by the same tool: one `u8` for every box of style 11 with 12 storeys and more, in the order of section 1 and without a count: `tallByte` of `series.js` (0 = described in a zone, else variant and colour of the two highest storeys, + 128 without a machine floor).

Section 4, by the same tool: list of `v index of the box, v height`: houses whose zone gives them another height than the map (`far` of a `build` volume).

## index.json
`{version, tile:512, U:.05, base, slope, bounds:{x0,x1,z0,z1}, centre:{x0,x1,z0,z1}, tiles:[[i,j,bytes,houses],…], classes, houseKinds, shops:[kind,…], wall:['#…'], roof:['#…'], roofs, counts, date, attribution}`

## Example
```js
import {decodeTile, gunzip} from '../../tools/city/decode.mjs';
const T = decodeTile(await gunzip(await (await fetch(`./city/t/${i}_${j}.bin`)).arrayBuffer()));
// T.surfaces [{code, polys:[[ring,…],…]}], ring = [x0,z0,x1,z1,…] in metres from the tile corner
// T.noKerb Set of edge numbers · T.lines [{cls,flags,w,lanes,street,edge,off,P}] · T.strips [{kind,…,P:[x,z,y,…]}]
// T.houses [{flags,kind,lv,h,roof,wall,roofc,street,num,min,rings}] · T.trees [[x,z,h,kind]] …
```
