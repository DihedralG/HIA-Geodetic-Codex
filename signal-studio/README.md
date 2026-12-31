# Signal Studio · v0.1

A static, self-contained Geodetic Codex research interface. Open `index.html` in a browser (no server or network needed for the map, data, and controls), or serve this directory with any static HTTP server. Sources open external references. The repository's existing homepage links to this extension.

## Scope and data

- `Geodetic_Codex_35E_Atlas.xlsx`: unchanged first-edition baseline, 58 archaeological records (50 survey, 8 comparisons) and 22 paleoenvironmental/geological records. The two regional features without coordinates remain in the inventory, not plotted. One shelf sample is an analyst-selected seed, not a discovered feature.
- `data.js`: complete data snapshot of the two workbook sheets and candidate registry. JSON export is available in the interface. A subsequent Egypt/Sudan extension should add individually sourced pyramid fields (Giza, Saqqara, Dahshur, etc.); do not silently recode the baseline.
- `land.js`: simplified Natural Earth 1:10m Admin 0-derived country geometry distributed with QGIS (`world_map.gpkg`, WGS84; QGIS source README specifies Natural Earth v4.1.0), additional 0.22° simplification and 0.001° rounding. Natural Earth data are public domain, https://www.naturalearthdata.com/about/terms-of-use/. For cartographic context only; not a DEM or precision shoreline.
- Architecture and paleontology layers are provisional site-type subsets, not independent inventories. They do not double count archaeology. Comparison sites are separate. All chronology and coordinates retain the baseline source caveats.

## Candidate registry

Signed arcminutes are the canonical centerline unit, with W/S negative and E/N positive. Tier 1: 72°40′W, 71°40′W, 35°40′E, 32°40′/33°40′/34°40′N, 32°20′/33°20′/34°20′S, 64°20′N, 64°40′S. Nominal reported widths 216/540 ft, not measured independently. Tier 2: 132°20′W (~108 ft), 107°20′E (width unmeasured; tentative tier). Tier 3: 132°W, 133°W and 73°W (unresolved narrow signals). 107°40′E is a geometric comparison, not a claimed observed corridor. No tier has validated continuity. The 64° parallels are not the astronomical polar circles.

Adjacent latitude candidates within each hemisphere are exactly 1° apart in this registry; the absolute latitude difference between a matching north/south pair is 20′, not 0.999°. Longitude offsets and bands reference 35°40′E, not the nearest candidate line. A full angular centerline is not a claim of continuous terrain, and pixel line width is schematic, not ground width.

## Next research stages

1. Extend 35°40′E inventory (Egypt and Sudan pyramids, then other corridors); preserve explicit reference-point scope, dating confidence, source links, provenance and observed/interpretive fields.
2. Add native-resolution independent DEM and bathymetry grids with a manifest (product, version, acquisition, horizontal/vertical datum, cell size, resampling, tile origin, checksum). No DEM has been processed by this prototype.
3. Compare raster derivatives from 8-neighbor stencils and hex-grid 6-neighbor algorithms with recorded alignment, resolution, interpolation, grid seams, known negatives, and rotated/shifted controls. The six-neighbor grid is a processing choice, not evidence of base-60 design.
4. Pre-register physical widths and uncertainty, perpendicular transects at stated spacing, statistical models, held-out controls, continuity/gaps and corrections for multiple tests. Use ellipsoidal geodesic offsets rather than screen distances. Do not infer human construction or climate/ocean-current effects from geometry alone.
5. Expand the archaeological, paleontological, architectural and paleoenvironmental data layers with documented reference points and consent/sensitivity rules. Never publish non-public sensitive locations. For site-density testing require a matched sampling denominator and separate land/ocean exposure, survey effort and preservation.

This interface is intentionally non-destructive: it does not alter existing Codex hypotheses or publish statistical claims. The research catalog is distinct from established observations.
