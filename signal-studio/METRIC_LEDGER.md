# GeoSignal Mapping — baseline metric ledger

Research preview v0.3. Preserve exact angular definitions separately from empirical evidence. No newly measured terrain continuity, width, cultural connection, or causal geophysical relation is asserted.

## Candidate reference aliases (not confirmation)
| Alias | Longitude | Signed arcminutes | Status |
|---|---|---:|---|
| A | 72°40′W | -4360 | Reported Tier 1 |
| B | 71°40′W | -4300 | Reported Tier 1 |
| C | 35°40′E | 2140 | Reported Tier 1 |
| D | 132°20′W | -7940 | Reported Tier 2 |
| E | 107°20′E | 6440 | Provisional reported candidate |
| F | 132°00′W | -7920 | Unresolved narrow signal |
| G | 133°00′W | -7980 | Unresolved narrow signal |
| H | 73°00′W | -4380 | Unresolved narrow signal |

## Exact arithmetic
- A–C: 6500′ = 108°20′; gcd(21600, 6500) = 100′; 216 equal global segments.
- B–C: 6440′ = 107°20′; gcd(21600, 6440) = 40′; 540 equal global segments.
- 216/540 = 40/100 = 0.4. These are dependent arithmetic quantities, not independent evidence.
- Primary sixfold meridians starting at A: 72°40′W, 12°40′W, 47°20′E, 107°20′E, 167°20′E, 132°40′W.
- Four 20′-spaced rows of sixfold meridians in data.js; 132°40′W and other unobserved coordinates remain geometry-only.
- B–H = 80′, F–G = 60′; sum = 140′. This is the sum of two disjoint angular envelope widths, not a measured axial tilt range or displacement.
- Candidate width ratios 108:216:540 = 1:2:5 refer to nominal reported feet, not an independently measured distribution.

## Geometric sensitivity
WGS84 parallel distance = (a cos(phi)/sqrt(1-e² sin²(phi))) × angle in radians. 20′ longitude: 26.2823 km at 45°, 14.8975 km at 66.4°, 16.1160 km at 64°20′. Vertical rebound does not imply longitude movement.

On a sphere, polar-circle parallel spacing relative to equator = sin(obliquity). Ratio 0.38–0.40 gives 74.66975′ tilt span; 0.3762–0.4147 gives 144.11555′. 140′ is 4.11555′ smaller, but comparing independent angular measures does not establish a mechanism. The wider rounded range follows the approximate NASA past-million-year range; it is not an independently computed full Laskar dataset result. Full time-series analysis remains pending.

NASA: https://science.nasa.gov/science-research/earth-science/climate-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/

## Release boundary
Preserve inventory sources and dating caveats. Keep independent DEM, survey resolution and alignment controls, actual GIA fields, orbital series, and matched comparison analyses as future validation tasks. No further interpretive inference required to publish the research preview.
