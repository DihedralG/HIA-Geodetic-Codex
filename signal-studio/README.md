# GeoSignal Mapping · Signal Studio v0.3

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

## Atlantic atlas and 60° update

- `Atlantic_12W_atlas.csv`: 21 archaeology / cultural records and 9 environment records (30 total), including historical comparisons and unlocated features. UTF-8 CSV opens in Excel; this is reconnaissance, not an exhaustive gazetteer. The existing 35°40′E XLSX and its records are unchanged except atlas IDs in the combined data. Coordinates are public source references, not precision transects. Offsets refer to each record's atlas, and distance is a spherical parallel approximation (not survey-grade).
- Four rows of 60° spacing at 20′ increments, generated in signed arcminutes from −7920, −7940, −7960, −7980. Each row has six points: add 3600′ per column. Row 3 includes 72°40′W and 107°20′E reported signals, with other row members predictions only. Mirrored 12°40′E and 72°40′E are separately registered. No new observation implied.
- Both atlases selectable; core ±0.5°, regional ±2.5°, extended ±5° per atlas. Geometry may be soloed/muted; lines are schematic, no width inferred. 107°E and other full geographic inventories remain planned.
- Sea-level scenario calculates current depth + assumed drop (400 ft = 121.92 m). Ampère survey https://pmc.ncbi.nlm.nih.gov/articles/PMC5790814/; regional sea-level source https://pmc.ncbi.nlm.nih.gov/articles/PMC11811164/; GEBCO https://www.gebco.net/data-products/gridded-bathymetry-data. No rasters downloaded or area measured. Ice cover, past elevation, local relative sea level and GIA remain distinct.
- Fixed pole: for geodetic latitude phi, WGS84 N=a/sqrt(1-e² sin²(phi)); local eastward displacement u gives delta longitude in radians ≈u/(N cos(phi)). For 20′, multiply N cos(phi) by pi/540. Pure vertical rebound does not imply longitude motion. At 64°20′N, 20′ corresponds to ~16.1 km. Actual GIA horizontal velocities vary in magnitude and direction (https://doi.org/10.1029/2017JB015257). Moving pole: for a small hypothetical axis tilt delta, maximum first-order longitude coordinate effect ≈delta tan(phi) for an appropriately oriented tilt; not fixed-axis motion or evidence of GIA. A 10′ tilt is a sensitivity scenario, not observed paleo-pole displacement. Use actual time-dependent ice model and displacement/rotation fields, uncertainties and matched controls before claiming a match. Astronomical obliquity, polar motion, plate motion and geomagnetic poles are distinct.
- Sources for the Atlantic records are row-level. Rekeiz, Nomoli, broad shelf features unlocated until verified; Yengema town and approximate Bizmoune points not suitable for narrow-corridor testing. Do not count historical or regional reference points as direct evidence for long-lived cultural connectivity. Debris/erosion, grid seams, resampling and independent DEM controls remain mandatory.

## v0.3 — planetary framework
GeoSignal Mapping is the umbrella methodology; Signal Studio is the research interface; the Geodetic Codex is the Earth-focused collection. Existing directory paths and original inventory files are retained. The visualizer is an exploratory research preview; not a validated terrain detector.

- Reference-independent longitude readout: subtract chosen reference in integer arcminutes modulo 21600, without altering stored WGS84 coordinates. 72°40′W maps to 0, 71°40′W to 60′, 35°40′E to 6500′, 47°20′E to 7200′. The exact GCD subdivisions 216 and 540 for the two western anchors vs 35°40′E are dimensionless counts, not physical width measurements.
- Evidence-type solo selector acts on enabled evidence layers; corridor solo/mute remains independent. Reset restores all evidence categories. 
- Obliquity scenario: latitude of ideal polar circles = 90° − obliquity; normalized spherical parallel spacing = sin(obliquity); WGS84 ratio additionally accounts for eccentricity of the ellipsoid. NASA describes 22.1–24.5° over the past million years (144′ total range), https://science.nasa.gov/science-research/earth-science/climate-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/. The spherical ratio range 0.38–0.40 corresponds to 22.333683–23.578178° (74.6697′ spread). 80′ is a comparison, not a verified orbit swing or crustal movement. 
- Reference frame extension for the Moon/Mars and other bodies remains planned. Require each body's body-fixed orientation, longitude sign convention, shape/radii and epoch, illumination/obliquity history, source DEM and independent controls. No other planetary data loaded yet. IAU cartographic conventions: https://doi.org/10.1007/s10569-017-9805-5.

## Reproducible metric ledger
See [Metric ledger](METRIC_LEDGER.md) for frozen arithmetic, candidate identifiers, and explicit boundaries between calculated metrics and untested terrain or orbital interpretations.
