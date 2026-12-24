# What the runtime (city-run) would like from the bake (city-data). FORMAT.md wins if it already says something else
1. ONE height grid for the whole city, loaded at start (Int16, .1 m or better .05 m, 32 m cells), not heights per tile: no seams, gy() never waits.
   Inside the centre bounds (x -660..790, z -660..630) its values must be exactly the plane W.slope[0]*x + W.slope[1]*z (blend over ~400 m outside).
2. Square tiles, 256 m or 512 m, coordinates local to the tile corner. A tile needs nothing from its neighbours:
   areas and lines are cut at the border; a house belongs to one tile only (its centroid), a tree/lamp/shop too.
3. Per tile: surfaces as polygons already triangulated OR as road centrelines + width + class (I can rasterise/triangulate in a worker);
   a surface raster (codes as in world.json: 0 grass 1 road 2 pavement 3 ditch 4 house 9 outside) at .5 m, or enough vectors to make it.
4. Houses: footprint, height, levels, kind, roof shape, wall colour, entrances (doors), shops (kind, wall point, normal), house number + street id.
5. Road graph for the whole city in one file: nodes (x,z), edges (a,b,length,class,width,oneway,street id, bikeable), polyline points only in tiles or a 2nd file.
6. Address index in one file: door x,z,normal,street id,number, component flag "rideable".  Fronts (shops) likewise.
7. Overview for the map: main streets, rivers, parks simplified to ~10 m, one file <= 500 kB.
8. The centre (x -600..730, z -600..570 + 210 m margin) is drawn from world.json: tiles there may be empty but the graph must run through it.
9. (after reading drive-boston) Please bake the UNION of street surfaces per tile (junctions compiled, kerb outline rings with rounded corners), not separate strips: overlapping strips flicker and leave kerbs across junctions.
10. A far file for the whole city: every house >= 3 levels or > 250 m2 as one box [x,z,length,width,angle,height,colour index], about 10 bytes each, sorted by tile with an offset table. Drawn as instances beyond the detailed tiles.
11. Heights: smooth the DEM hard (it is noisy by metres between houses), level streets across their width, keep kinks between neighbouring cells under about 1.5 %. The runtime uses the two flat triangles of each cell (diagonal as in FORMAT.md), so the picture and gy() agree exactly.
13. (whole bake, seen by the runtime) places where a house stands on a street of the graph, so routes run into a wall: (-1146,-2225) 26 m, (-1232,-5019), (-5750,3973). Shelters of bus stops on cycle paths: (-902,-111). Please cut the house or move the edge.
14. Private districts: residential lanes get 7 m, the houses there stand 5 m apart or closer, so porches and walls are on the asphalt (-5920,3906 looking 160 deg). Where houses stand nearer, narrow the lane to what fits (down to 3.5 m), kerb and grass follow.
12. Bridges and tunnels: one level only (at(x,z) is flat): draw overpasses at ground level as crossings, leave tunnels out.
