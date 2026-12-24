# Baking the city (public/city)
Format: src/city/FORMAT.md. Raw data and everything in between lives in `$CITY_CACHE` (default /root/.hermes/cache/scratch/city), never in git.

```sh
export CITY_CACHE=/some/scratch/city; mkdir -p $CITY_CACHE; cd $CITY_CACHE
curl -LO https://download.geofabrik.de/asia/kazakhstan-latest.osm.pbf        # 230 MB, daily
python3 -m venv venv && venv/bin/pip install osmium numpy scipy shapely pillow matplotlib
cd <repo>/tools/city; PY=$CITY_CACHE/venv/bin/python
$PY extract.py          # box of Almaty -> osm.pkl
$PY terrain.py          # Terrain Tiles z13 -> height.npy, streets made rideable
$PY prepare.py          # houses, streets, levels, graph, fences -> prep.pkl
$PY tiles.py procs=2    # -> raw/<i>_<j>.pkl; `tiles.py -3 2 -3 2` bakes only tiles i -3…2, j -3…2
rm -f $CITY_CACHE/stuck*.json
$PY pack.py             # -> public/city
node check.mjs all      # everything FORMAT.md promises; rides to every address (5 minutes), the few it cannot reach go to stuck.json
$PY pack.py; node check.mjs     # leaves those out; now all must be good
$PY plot.py city out.png; $PY plot.py -3,-1,-3,-1 out.png     # pictures
```
`CITY_TRAIL_MAX` (1 = 100 %) is the steepest 20 m a trail may have. `CITY_OUT`, `CITY_RAW`, `CITY_CENTRE=x0,x1,z0,z1` send a trial bake elsewhere. After a change of terrain.py run prepare, tiles and pack again: bridges keep absolute heights. Needs about 2.5 GB at the peak (prepare.py).

What is guessed when OSM says nothing: levels and heights of houses (by type and area), roofs and colours, doors (wall next to the nearest yard drive or path), pavements and ditches along streets with houses of three levels and more, street trees, yard trees, lamps, fence heights. Everything random hangs on OSM ids and tile numbers, so a new bake of the same data gives the same city.

Data © OpenStreetMap contributors, ODbL 1.0 (https://www.openstreetmap.org/copyright). Elevation: Terrain Tiles, AWS open data (https://registry.opendata.aws/terrain-tiles/), made by Mapzen/Tilezen from SRTM, GMTED2010 and others.
