# MDR INTELLIGENCE ENGINE — FIELD & STATE MAPPING 1.0
**Source baseline:** `index.html`, current prototype data model  
**Related documents:** [MDR MASTER SYSTEM 1.0](./MDR_MASTER_SYSTEM_1.0.md), [MDR INTELLIGENCE ENGINE 1.0](./MDR_INTELLIGENCE_ENGINE_1.0.md), [BASELINE INVENTORY 1.0](./MDR_PROJECT_BRIEF_BASELINE_INVENTORY_1.0.md)  
**Status:** mapping specification only. No production code or stored user data changed.

## 1. Migration rule

The current prototype stores a single `state` object in browser `localStorage` under `mdrBrief`. JSON export currently labels the payload `version: '1.4'`.

The canonical model must be introduced as a compatibility layer:
- Keep the existing v1.4 reader.
- Preserve all original properties, including properties not yet mapped.
- Map values into canonical entities without deleting or renaming the original keys during the first migration.
- Add stable IDs and schema version in the new canonical envelope.
- Do not infer missing values or convert empty/unknown values to zero.
- Do not overwrite approved project decisions during migration.

Suggested envelope:
```json
{
  "schema_version": "1.0.0",
  "source_format": "mdrBrief-v1.4",
  "project": {},
  "client": {},
  "household": {},
  "site": {},
  "context": {},
  "requirements": [],
  "evidence": [],
  "decisions": [],
  "design": {},
  "raumprogramm": {},
  "building_services": {},
  "budget": {},
  "services": {},
  "legacy": { "mdrBrief": {} }
}
```
This is a target shape, not an implemented runtime schema.

## 2. Existing section fields → canonical entities

### 2.1 Client & lifestyle — `state.client`

All 19 fields are strings today.

| Existing key | Current meaning | Canonical destination |
|---|---|---|
| `name` | Preferred name/address | `client.display_name` |
| `profession` | Profession and role | `client.profession`, `client.role` (split only after explicit user confirmation) |
| `workplace` | Industry / company activity | `client.industry`, `client.organization_activity` |
| `workMode` | Typical workday | `client.work_pattern` |
| `workplaceAtHome` | Home workspace need | `requirements[]` category work_from_home |
| `household` | Household composition | `household.summary` |
| `childrenAges` | Children age groups / family plans | `household.children_context` (minimize sensitive detail) |
| `relatives` | Relatives living/visiting | `household.guest_and_relative_pattern` |
| `pets` | Pets | `household.pets` |
| `futureNeeds` | 5–15 year needs | `time.future_needs[]` |
| `hobbies` | Hobbies | `client.activities[]` |
| `sports` | Sports/activity | `client.activities[]` |
| `creative` | Creative work/music/workshop | `client.activities[]` |
| `outdoor` | Outdoor/garden use | `client.activities[]` |
| `hosting` | Hosting frequency | `household.hosting_pattern` |
| `dailyRoutine` | Weekday routine | `client.lifecycle_scenarios[]` |
| `privacy` | Privacy/shared-space preference | `requirements[]` category privacy_zoning |
| `quiet` | Acoustic comfort | `requirements[]` category acoustic_comfort |
| `accessibility` | Accessibility/comfort needs | `requirements[]` category accessibility |

Important: `name` is personal data and is not required for spatial analysis. Collect it only when needed for client correspondence. Do not convert free text into inferred psychological or medical profiles.

### 2.2 Site — `state.fields`, `state.address`, `state.geo`, `state.plan`

The current Grundstück form creates indexed keys:

| Existing key | Current label | Canonical destination |
|---|---|---|
| `site0` | Land / Country | `site.address.country` |
| `site1` | Bundesland / State | `site.address.region` |
| `site2` | Postleitzahl | `site.address.postal_code` |
| `site3` | Ort (Stadt) | `site.address.locality` |
| `site4` | Gemeinde / Municipality | `site.address.municipality` |
| `site5` | Straße | `site.address.street` |
| `site6` | Hausnummer | `site.address.house_number` |
| `site7` | Gemarkung | `site.cadastral.district` |
| `site8` | Flurstück | `site.cadastral.parcel_id` |
| `site9` | Fläche m² | `site.area.value` with unit m² |
| `site10` | Bebauungsplan | `site.planning_plan.reference` |
| `site11` | Abstandsflächen | `site.constraints.setbacks` (must retain source/status; do not treat free text as verified) |

Existing `state.address` properties include district, postcode, street, number, city, municipality, country and state. During migration, compare both representations and preserve conflicts for review; do not silently choose one.

Existing `state.geo`:
- `lat`, `lon` → `site.location.coordinates`
- Add CRS, source, timestamp and verification status in the canonical model. Existing coordinates alone do not establish CRS or survey accuracy.

Existing `state.plan`:
- `w`, `h` → plot width/depth (m)
- `n`, `s`, `e`, `l` → north/south/east/west setbacks (m)
- `hw`, `hh` → house width/depth (m)
- `gw`, `gh` → garage width/depth (m)

These values are user-entered preliminary geometry, not surveyed parcel boundaries. Store as `site.geometry.inputs` with origin=user_input and status=preliminary until verified. Do not label the resulting diagram an official cadastral Lageplan.

### 2.3 Planning rules — `state.rules`

Current object is keyed by German parameter name. Each entry has `value`, `source`, `date`, `status`.

| Current key | Canonical destination |
|---|---|
| GRZ | `context.planning.indicators.grz` |
| GFZ | `context.planning.indicators.gfz` |
| Baugrenze | `context.planning.building_limit` |
| Baulinie | `context.planning.building_line` |
| Traufhöhe (m) | `context.planning.height_limits.eaves` |
| Firsthöhe (m) | `context.planning.height_limits.ridge` |
| Dachform | `context.planning.roof_constraints.form` |
| Dachneigung (°) | `context.planning.roof_constraints.pitch` |
| Vollgeschosse | `context.planning.max_full_storeys` |
| Ortsbild | `context.urban_character.reference` |

Legacy status values currently include `unknown`, `pending`, `reviewed`. Map them explicitly:
- unknown → unknown
- pending → requires_review
- reviewed → manually_reviewed (not verified_official)

The source/date fields are retained as evidence references, not proof by themselves. Add evidence IDs in the canonical model.

### 2.4 Architecture — `state.fields.house0…house20`

| Key | Current label | Canonical destination |
|---|---|---|
| house0 | Building type | `design.building_use.type` |
| house1 | Geschossanzahl | `design.massings.storey_configuration` |
| house2 | Structural system | `design.structure.system` |
| house3 | Load-bearing walls | `design.envelope.load_bearing_wall_material` |
| house4 | Internal walls/partitions | `design.envelope.internal_wall_material` |
| house5 | Facade system | `design.envelope.facade_system` |
| house6 | Insulation | `design.envelope.insulation_system` |
| house7 | Facade finish | `design.envelope.facade_finish` |
| house8 | Interior finish | `design.envelope.base_interior_finish` |
| house9 | Roof shape | `design.roof.form` |
| house10 | Roof structure | `design.roof.structure` |
| house11 | Roof pitch | `design.roof.pitch_degrees` |
| house12 | Roof covering | `design.roof.covering` |
| house13 | Roof insulation | `design.roof.insulation` |
| house14 | Roof drainage | `design.roof.drainage` |
| house15 | Glazing | `design.openings.glazing` |
| house16 | Window frame | `design.openings.frame_material` |
| house17 | Solar shading | `design.openings.solar_shading` |
| house18 | Floor build-up | `design.floor_buildups.default_system` |
| house19 | Basement | `design.building_use.basement` |
| house20 | Garage | `design.building_use.garage` |

The current architecture option catalogues are primarily German-language strings. Their values must be normalized to stable catalogue IDs while retaining the original display value and language. Do not equate catalogue selection with a verified technical design.

### 2.5 Room programme — `state.rooms`, `state.roomLevels`

Current room rows are arrays `[level_code, localized_name, area_m2]`.
- Level codes: KG, EG, OG, DG.
- `state.roomLevels` controls whether a level is shown.
- Each room currently has no stable ID and no room type/function ID.
- Current seed catalogue has 10 EG and 7 OG rooms; it is a starter set, not a limit.

Canonical target: `raumprogramm.levels[]` and `rooms[]` with stable room ID, level ID, room type, localized display name, area value/unit, function, adjacency requirements and provenance. Migration generates stable IDs once and preserves the original array under legacy data. Do not generate IDs anew on each page render.

### 2.6 Interior — `state.fields.interior0…`

Current labels:
- interior0: Style
- interior1: Floor finish
- interior2: Lighting
- interior3: Color temperature K
- interior4: Furniture

Canonical target: `design.interior.preferences.*`. Color temperature is numeric with unit kelvin; other values are preferences, not specifications.

### 2.7 Building services — `state.fields.tga0…tga9`

| Key | Current label | Canonical destination |
|---|---|---|
| tga0 | Heat source | `building_services.heating.source` |
| tga1 | Heat distribution | `building_services.heating.distribution` |
| tga2 | Domestic hot water | `building_services.dhw.system` |
| tga3 | Water supply | `building_services.water.supply` |
| tga4 | Drainage | `building_services.water.drainage` |
| tga5 | Electrical installation | `building_services.electrical.distribution` |
| tga6 | Ventilation | `building_services.ventilation.system` |
| tga7 | Cooling | `building_services.cooling.system` |
| tga8 | Fire protection systems | `building_services.fire_protection.preferences` |
| tga9 | Energy systems | `building_services.energy.systems[]` |

Selections are client brief preferences. They do not prove compliance, capacity or engineering suitability.

### 2.8 KNX — `state.fields.knx0…knx5`

- knx0: KNX system / medium → `building_services.automation.protocol`
- knx1: lighting scenes → `building_services.automation.lighting`
- knx2: shading → `building_services.automation.shading`
- knx3: heating → `building_services.automation.hvac`
- knx4: security → `building_services.automation.security`
- knx5: interfaces → `building_services.automation.interfaces[]`

### 2.9 Garden — `state.fields.garden0…garden4`

- garden0: style → `site.landscape.design_intent`
- garden1: terrace area → `site.landscape.terrace_area_m2`
- garden2: planting → `site.landscape.planting_preferences`
- garden3: irrigation → `site.landscape.irrigation`
- garden4: outdoor lighting → `site.landscape.lighting`

### 2.10 Budget — `state.costs` and `state.fields.budget0…budget1`

- `state.costs` contains DIN 276 cost group amounts keyed by 100, 200, 300, 400, 500, 600, 700, 800.
- `budget0`: total/target budget (EUR).
- `budget1`: reserve percentage.

Canonical target: `budget.target_amount`, `budget.currency`, `budget.reserve_percent`, `budget.cost_groups[]`. Store numeric values as numbers, explicitly EUR. Do not infer whether VAT, land, financing or external costs are included unless separately stated.

### 2.11 Services — `state.hoai` and `state.fields.services0…services4`

- `state.hoai[1…9]`: selected HOAI service phases.
- services0: Leistungsphasen.
- services1: drawing/document package.
- services2: BIM services.
- services3: visualization.
- services4: project support.

Canonical target: `services.scope`, `services.deliverables[]`, `services.bim_scope[]`, `services.visualization[]`, `services.project_support[]`. HOAI selections describe requested scope, not a fee quote or contractual appointment.

## 3. Custom panel state requiring dedicated mapping

| Existing state property | Current use | Canonical destination |
|---|---|---|
| `state.safety` | Fire safety and evacuation questionnaire | `requirements[]` + `building_services.fire_safety` + evidence |
| `state.standardChecks` | Checked country-specific code reference list | `context.regulatory_review.references[]` |
| `state.rules` | Planning-rule values, source, date, status | `context.planning.*` + Evidence |
| `state.address` | Duplicate/structured address values | `site.address` |
| `state.geo` | Latitude/longitude | `site.location.coordinates` |
| `state.plan` | Manual site diagram dimensions | `site.geometry.inputs` |
| `state.costs` | DIN 276 amounts | `budget.cost_groups[]` |
| `state.hoai` | Selected service phases | `services.scope.phases[]` |
| `state.rooms` | Room rows | `raumprogramm.rooms[]` |
| `state.roomLevels` | Enabled floors | `raumprogramm.levels[]` |

These custom objects must be inspected field-by-field in implementation before writing a migration. This document does not claim that their complete internal schemas have already been exhaustively audited.

## 4. Data ownership and dependency proposal

| Canonical owner | Owns | Downstream consumers |
|---|---|---|
| Client & Household | Activities, household scenarios, stated preferences | Raumprogramm, concept, interior, TGA, budget |
| Site | Address, cadastral IDs, geometry, survey evidence | Urban Context, site plan, massing, access, budget |
| Context | Urban character, planning rules, climate, hazards, fire access | Concept, massing, safety, landscape |
| Requirements | Client wishes, constraints, code obligations | All design modules |
| Evidence | Source records and verification status | Every analysis and compliance-related result |
| Design & Decisions | Options and architect-approved decisions | BIM Bridge, documentation, budget |
| Raumprogramm | Levels, rooms, areas, functions | Concept, interior, TGA, budget |
| Building Services | Systems and performance requirements | Budget, BIM Bridge, documentation |
| Budget & Lifecycle | Cost assumptions, cost groups, time horizon | Concept comparison, client report |
| BIM Bridge | Mapping to model elements and revisions | Revit/IFC, schedules, presentation |

## 5. Migration safeguards

1. Take a repository and user-data backup before any migration code is deployed.
2. Never run migration against the only copy of a real browser project.
3. Build fixtures from synthetic examples and one explicitly approved anonymized export.
4. Round-trip test: v1.4 → canonical → export → reload, with value-by-value comparison.
5. Preserve unknown properties under `legacy`; do not discard them.
6. If two legacy locations disagree, record a conflict requiring review.
7. Do not silently map free-text legal/planning entries to verified facts.
8. Keep display labels and language independent of stable catalogue IDs.
9. Preserve the existing UI and all four languages during the first data-layer release.
10. No UI redesign, logo change, or feature removal is included in this migration task.

## 6. Next implementation task

Before code changes, complete the remaining custom object schemas for `state.safety`, `state.costs`, `state.hoai`, `state.rules`, and the site-plan rendering/calculation. Then define JSON Schema (or equivalent runtime validators) for the canonical envelope and migration functions with automated fixtures.

**Acceptance gate:** no implementation PR is accepted until old v1.4 test data can be loaded and round-tripped without loss, and all unknown/conflicting values remain visible for review.
