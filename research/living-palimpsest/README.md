# Living Palimpsest — research charter and implementation roadmap

Status: proposed pilot, December 2026. This document does not establish new historical findings.

## Purpose
A spatial and temporal learning and research environment linking the geodetic foundation, environmental history, archaeological sites, population movement, cultural exchange, political entities and institutional continuity. No civilization is the default center. The initial comparative pilot spans 300–750 CE, with independent regional narratives and synchronized map, timeline and relationship graph.

## Research integrity
Distinguish observed measurements, documented construction, earlier occupation, later reuse and inferred relationships. A modern star fort may occupy a much older strategic landscape; this does not establish that the fort itself is ancient. Test competing explanations: documented military construction, earlier occupation or infrastructure, convergent geography, sampling bias and chance. Use independently dated archaeological evidence, matched non-fort controls, terrain and waterways, historical maps, explicit inclusion criteria, spatially appropriate null models and sensitivity analysis. Preserve negative evidence and avoid assigning unknown sites to a predetermined ancient class. Restrict sensitive archaeological coordinates when disclosure could cause harm.

## Data contract
Entities, places, events, periods, relationships, sources, claims and hypotheses each have stable IDs. Record time ranges (including uncertainty and open endpoints), geometry with source and precision, provenance, license, review state and revision history. A relationship has its own evidence and dates. Distinguish political sovereignty from cultural influence and institutional continuity. Represent human evolution as branching and reconnecting populations, not a ladder. No genetic ancestry inference from cultural labels.

## Pilot
Compare Roman and Sasanian transformations, China (including Sui and Tang), South and Central Asia, Aksum and other African societies, Mesoamerica, Andes, Scandinavia, Southeast Asia and Pacific populations. Environmental anchors include the 536 and 540 volcanic events, cooling reconstructions and plague from 541. Dates and attribution must be verified against primary or scholarly sources before publication. Include independent regional narratives and counterexamples to universal collapse. Roman political history, the Holy See and Vatican City are separate entities.

## Architecture and access
Keep this public repository as the home of reproducible methods, research charter, appropriately licensed public datasets and published evidence. Proposed separately deployed private research application on a branded Codex subdomain, with free registration, saved workspaces, contribution and review tools. Future optional paid compute, exports, collaboration and institutional services; no payment required for basic accounts. Do not move existing public research behind a paywall. Prefer a dedicated private repository and isolated database/authentication boundary; reuse GRP implementation patterns only after reviewing licenses and security. Never expose GRP property data, credentials or sessions. No production changes authorized by this charter.

## Milestones
1. Inventory existing site, datasets and licenses; define dated evidence schema and API.
2. Build a read-only map/timeline/graph pilot with cited records, region filters and accessible UI.
3. Import star-fort records with deduplication, provenance, geometry precision and separate site/structure/occupation dates.
4. Add controlled contributions, expert review, version history, abuse protection and privacy controls.
5. Introduce isolated registered workspaces; assess optional paid services only after user testing.
6. Extend environmental reconstruction and deep human history with explicit temporal and spatial uncertainty.

## Acceptance criteria
A date selection synchronizes all three views; an entity selection exposes its sources and dated relationships; uncertain dates and boundaries are visible; competing hypotheses remain separate from facts; the public site and GRP production remain unchanged until reviewed deployment. No invented historical geometry or claims.
