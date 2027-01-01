# PSP handoff — star-fort / polyhedral comparison protocol

Status: preregistration outline, not a finding. GeoSignal Mapping retains public historical architecture and reported geometry independently; PSP is the future detailed morphology workflow. No changes to earlier V1/V2 models or PSP repository.

## Provenance / controls
- AM036: Citadelle of Québec. User-supplied screenshot pin 46°48′29.45″N 71°12′25.85″W; 35.07 km east of 71°40′W along latitude. Parks Canada documents irregular star-shaped fortification and 1819–1831 construction of the principal complex (https://www.pc.gc.ca/apps/dfhd/page_fhbro_eng.aspx?i=41276&id=4628). Original image retained by user, not published. No georeferenced imagery or direction inferred.
- ML005: Fort Pulaski, public NPS park navigation point, 19th-century fortification control. Not a surveyed bastion centre. Other documented fortified cities are distinct architectural types, not automatically star forts.
- PC004: Solovetsky Island UNESCO reference (65°05′N, 35°40′E). In the older combined V2/V3 KML (`data/v2-and-v3-codex.kml`), a path endpoint (65.156268°N, 35.608260°E) occurs in a Radial Compass–V1 folder, ~8.6 km from that property reference. Preserve as historical model context, not a verified V2 vertex or equilateral triangle. Retain earlier models and errors as-is.
- Compare dated historical plans and public heritage records, including fort construction, rebuilds, known military design schools, topography, coast/river approaches and survey grid constraints. Avoid reproducing user screenshots externally. A modern fort can be a test/control without implying an ancient predecessor.

## Measurement plan
1. Freeze the candidate segment network before inspecting orientations; version its vertices, edges and great-circle definition. Distinguish vertex proximity, cross-track distance to finite segment, and orientation. Store coordinate uncertainty, geometry epoch and source.
2. Use georeferenced, north-referenced historical plans and mapped public historic-period wall outlines, not screenshots alone. Record phase, true north and projection. For each public historical plan measure bastion apex and wall-axis bearings, retaining multiple plausible axes; note missing or reconstructed elements. Keep polyhedral segment target bearings separate from measured fort geometry.
3. For each point/axis, calculate shortest spherical angular separation and WGS84 proximity, endpoint bearing and tangent direction where defined. Use directed 0–360° or undirected 0–180° appropriately; decide in advance. Evaluate circular residuals; do not select the nearest axis/target after seeing a hit without accounting for all comparisons.
4. Register tolerances from mapping uncertainty, not observed fits. Test against rotated plans and geographically matched controls (same period, design tradition, landscape, defensive geometry and catalog availability), report null results and multiple-comparison corrections. Test holdout regions.
5. Report three independent outcomes: location proximity, orientation residual, and historical explanation. None establishes shared ancient engineering, chronology, or causation without other evidence.

No orientation, PSP model fitting, or independent terrain test has been performed here. The new atlas is an inventory and explicitly labelled geometry-only crossing ledger.
