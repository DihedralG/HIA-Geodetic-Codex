# NPI / USMP data roadmap — Version 1
Status: proposed implementation contract, not an operational database.
## Charter
Non-Proprietary Intelligence (NPI) enables independently discoverable principles to be investigated through traceable evidence, reproducible mathematics and competing interpretations. Respect copyright, attribution, cultural sovereignty and restricted knowledge. No source or model gains automatic epistemic priority through institutional affiliation. No model may silently replace another's score.
## Data contracts
Use stable UUIDs, append-only assertions, schema/rubric versions and explicit null reasons. Separate original findspot from current custody and observed date from inferred event date.
| Entity | Minimum fields |
|---|---|
| source | id, URI/accession, title, creator, publication date, rights, retrieval timestamp, content hash, access tier |
| evidence segment | source id, page/region/timecode, exact locator, permitted excerpt or reference, extraction model/version |
| observation | id, source segment links, object/site identifier, geometry, CRS, location uncertainty, material, environment, observed epoch, custody, status |
| measurement | observation id, feature, units, value/distribution, method, error, transformation, code version |
| chronology | observation id, event type, date distribution, method, calibration, shared error group |
| coverage cell | equal-area grid/version, epoch, domain fractions, survey effort, detection limits, positive/negative/unknown state |
| interpretation | observation id, claim, source, cultural context, date range, alternate interpretations |
| score assertion | target id/type, metric, rubric version, input snapshot/hash, weights, value, uncertainty, coverage, actor/model/version, timestamp, signature reference |
| challenge | target assertion id, alternative assertion id, rationale, evidence links, status, response history |
| model run | model/version, configuration, code hash, dataset manifest, seed, execution trace, evaluation results |
## Metric scope
USI is motif/cohort level; EQI is record/measurement level; GCI is domain/epoch level; HARI is conditional representation by stratum; surprisal is morphology under specified baseline; PCNL is paired classification sensitivity, not a truth or motive score. Keep these separate; aggregation needs explicit calibration and denominators. Null is not zero. Record contradictory evidence, independent corroboration and source dependence. Avoid copying model assertions into raw observation fields.
PCNL: 100 × mean absolute difference between context-visible and blinded normalized scores for matched observations, with paired uncertainty and direction. Record source concentration and documented access/exclusion separately; contextual information can legitimately improve accuracy.
## Global coverage
Use equal-area geographic cells, versioned land/ocean/ice/paleoshoreline masks, epoch intervals and uncertainty. Store actual survey footprint and detection limits; unsurveyed is unknown. Celestial observations use sky coordinates, solid angle, epoch and instrument; cosmological observations have their own scale and projection. Do not aggregate sky coverage into terrestrial area. Retain multiple epoch-specific geometries rather than assuming present boundaries apply in deep time.
## Ingestion pipeline
1. Inventory sources and permissions. Begin with UNESCO, public museum APIs, open archaeological catalogs, public-domain maps, elevation datasets, published papers and community contributions. Record inaccessible sources and rights restrictions; no promise of universal access.
2. Retrieve allowed content, hash originals, segment by page/image/map feature. Deduplicate objects across catalogs and translations.
3. Extract candidates with AI, including exact source anchors, measurements, dates, alternate readings, uncertainty and explicit abstentions. Separate extraction from interpretation; do not treat generated content as evidence.
4. Georeference, normalize geometry, derive feature vectors and preserve raw orientation. Register aerial and LiDAR sources, test resolution and positional error.
5. Run reproducible metric code on validated inputs; queue unknown or ambiguous records. Independent models score the same frozen snapshot, with blinded passes where appropriate.
6. Publish permitted records and score assertions with provenance; retain restricted material only in authorized storage. Challenges append alternate assertions, never overwrite.
7. Evaluate on stratified held-out human-reviewed examples; measure extraction precision/recall, numeric error, calibration, duplication and inter-rater agreement. Audit sampling by region, epoch, material and source type. Track compute and licensing costs.
## ChiR-IPP integration contract
Attach source hash, evidence locator, transformation chain, model/rubric version, signature and challenge links to each assertion. Signatures attest origin/integrity, not correctness. Existing ChiR-IPP implementation must be inspected before selecting exact API or signature format. Users may choose a preferred model for a task while still viewing dissent and calibration results. Trust profiles are versioned preferences, not global authority.
## Pilot and release gates
A. Freeze rubric v0.1 and machine-readable schema; create synthetic fixtures and tests.
B. Curate 100–300 permitted records across distinct regions, motifs, time intervals and source types, including nonmatches and ambiguous cases. Use the existing PSP corpus only via read-only references. Establish a separately reviewed gold subset.
C. Build ingestion queue, source manifest, deduplication and measurement pipeline; test two independent scoring passes against frozen records. Publish error and coverage reports.
D. Add append-only score/challenge API and comparison UI; integrate ChiR-IPP after contract validation. Test authentication, access controls, provenance integrity, reproducibility and rollback.
E. Expand by cell, epoch and source inventory in batches; prioritize missing coverage and uncertain high-information cases. Release versioned snapshots, not claims of complete planetary coverage.
## Technical proposal
PostgreSQL/PostGIS for spatial/relational data; object storage for permitted source assets; job queue and reproducible workers for extraction and computation; immutable manifests and audit events; public read API and authenticated submissions. Start with staging and no production schema changes until tests pass. Large raster data remain external or in object storage, with references and hashes in database. No need to place bulk imagery in Git.
## Success criteria
Every published score traceable to an evidence snapshot and rubric; competing scores viewable side by side; deterministic metrics reproducible; uncertainty and missingness explicit; no silent overwrites; independently assessed extraction quality; survey coverage measurable; sensitive data protected. Planetary-scale completeness is an aspirational target rather than a claim of coverage.

## Version 1 representational extensions
- Evidence asset: stable asset ID, site/observation links, original and derivative hashes, source/creator/rights/access, represented epoch, acquisition timestamp, footprint/CRS, resolution, processing chain and measurement readiness. Keep original permitted files separate from optimized web derivatives; link optical imagery and LiDAR products by acquisition and location. No bulk raster storage in Git.
- Morphological layer: separate artifact, structure and landscape geometry; record offset, overlap, orientation, bastion/corner topology, partial boundaries and construction phases independently. Do not force concentricity or fivefold symmetry.
- Hydromorphological persistence: record epoch-specific shoreline distance and uncertainty, elevation, bank identity, confluence distance, visibility, sediment history and independent habitation evidence. Evaluate paired-bank and former-shoreline hypotheses using matched controls and survey effort. Maintain the USMP–PSP bridge through read-only references to existing PSP records.
- Rotational/paired-state representation: record angular phase, cyclic or dihedral comparison group, handedness, reflection behavior, optional paired binary state and provenance. Qualitative semantic categories remain separate from measured periodic variables. Wave diagrams are conceptual until calibrated with observations.
- Public Version 1 supersedes earlier working-draft labels; Git history remains intact for audit and reproduction.

### Nested phase-state implementation refinement
Store optional phase vector Φ(t) = [θ(t), χ(t), s₁(t), s₂(t), ψ(t)] with explicit angular reference, chirality, binary state definitions, contextual metric rubric and time/phase reference. The public conceptual example maps state IDs 2,4,1,3 to binary pairs 10,01,00,11 and example contextual values 2,4,0,3 respectively. IDs are labels, not magnitudes. Retain open/closed eye icons as a human interface, not an inferred property of an artifact. Store missing phase data as unknown; avoid imposing periodicity on categorical or undated observations. Distinguish C₄ rotations from D₄ rotations and reflections; track reflection-induced chirality changes. Independent modular cycles of periods 2,3,4 on a shared discrete clock recur jointly after 12 steps; empirical cycles require separately established periods and uncertainty.
