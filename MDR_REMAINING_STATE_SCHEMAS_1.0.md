# MDR — Remaining State Schemas & Migration Contract 1.0

**Purpose:** complete the first-pass mapping for the custom state objects and define the safe migration boundary.  
**Source reviewed:** current `index.html`; no production code changed.  
**Principle:** ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ.

## 1. Actual persistence contract

Current runtime uses:
- `localStorage` key: `mdrBrief`
- one root JavaScript object named `state`
- JSON export: `{ version: '1.4', ...state }`
- initial state includes `lang`, `fields`, `address`, `rooms`, `step`
- optional objects are created lazily when their panels are opened or edited.

Observed root properties include:
`lang`, `fields`, `address`, `rooms`, `step`, `plan`, `rules`, `geo`, `client`, `safety`, `standardChecks`, `roomLevels`, `costs`, `hoai`.

Important: because some properties are lazy-created, absence means “not yet entered / not initialized”; it must not be interpreted as a negative answer.

## 2. Fire safety — exact current `state.safety` fields

### 2.1 Building profile
- `use`: building use (currently selected from a fixed list)
- `class`: building class / GK
- `floors`: number of storeys (text)
- `height`: building height (text; unit displayed as m)
- `occupants`: estimated number of people (text)
- `special`: special building condition (Nein / Ja / Zu prüfen)

### 2.2 Fire protection checks
Boolean keys:
`fireConcept`, `compartments`, `structure`, `garageSeparation`, `plantRoom`, `smokeControl`, `alarms`, `extinguishers`.

Additional text fields:
- `garageDoor`: garage-to-house door rating/specification
- `plantDoor`: plant/boiler room door
- `otherFireDoors`: other fire doors and hatches

### 2.3 Escape routes
Boolean keys:
`escapePrimary`, `escapeSecondary`, `stairs`, `rescueWindows`, `clearRoutes`, `emergencyLighting`.

### 2.4 Fire-service and emergency access
Boolean keys:
`fireAccess`, `fireRoute`, `fireSetup`, `hydrant`, `accessGate`, `addressVisible`.

### 2.5 Accessibility and assisted evacuation
Boolean keys:
`stepFree`, `accessibleExit`, `refuge`, `evacChair`, `visualAlarm`, `tactile`, `assembly`.

Additional text:
- `evacNotes`: occupant needs / evacuation scenarios.

### 2.6 Canonical destinations and interpretation

| Legacy field | Canonical destination | Migration treatment |
|---|---|---|
| use, class, floors, height, occupants, special | `context.building_profile` | Preserve raw strings; normalize only through reviewed catalog mapping |
| fireConcept | `building_services.fire_safety.strategy` | Boolean means user marked the topic for consideration, not that a strategy exists |
| compartments | `building_services.fire_safety.compartmentation` | Marked-for-review flag |
| structure | `design.structure.fire_resistance_requirement` | Requirement topic, not a rating |
| garageSeparation | `building_services.fire_safety.garage_separation` | Marked-for-review flag |
| plantRoom | `building_services.fire_safety.plant_room_review` | Marked-for-review flag |
| smokeControl | `building_services.fire_safety.smoke_control` | Marked-for-review flag |
| alarms | `building_services.fire_safety.detection_and_alarm` | Marked-for-review flag |
| extinguishers | `building_services.fire_safety.first_aid_firefighting` | Marked-for-review flag |
| garageDoor, plantDoor, otherFireDoors | `design.openings.fire_door_requirements[]` | Keep as unverified client/architect notes |
| escapePrimary, escapeSecondary, stairs, rescueWindows, clearRoutes, emergencyLighting | `building_services.fire_safety.escape_strategy` | User checklist flags; never treat as compliance evidence |
| fireAccess, fireRoute, fireSetup, hydrant, accessGate, addressVisible | `site.emergency_access` | User checklist flags; require site plan and source verification |
| stepFree, accessibleExit, refuge, evacChair, visualAlarm, tactile, assembly | `requirements[]` + `building_services.fire_safety.assisted_evacuation` | Separate daily accessibility from evacuation strategy |
| evacNotes | `requirements[]` category `assisted_evacuation` | Preserve free text; do not infer diagnoses or personal health attributes |

A checkbox currently means only “the user checked this topic”. It does not mean “provided”, “designed”, “approved”, “available” or “compliant”. In a future UI, use an explicit status vocabulary: `not_assessed`, `required`, `planned`, `designed`, `verified`, `not_applicable`.

## 3. Standards review — `state.standardChecks`

Current object: boolean values keyed by `<country>_<index>`, e.g. a country label and position in a hard-coded list.

Risk: array indexes are unstable when a list changes. The canonical model must use stable reference IDs:
- `context.regulatory_review.references[].reference_id`
- `jurisdiction`
- `checked`
- `review_status`
- `evidence_ids[]`
- `reviewed_at`
- `reviewer_role`

Migration must map a checked legacy item to a stable ID using the exact old country and exact old catalogue order from the source version. If the matching catalogue version is unknown, preserve the original key/value in `legacy` and flag it for manual reconciliation. Never guess a legal reference from its array index alone.

## 4. Planning rules — `state.rules`

Each current rule record has:
- `value` (string)
- `source` (string)
- `date` (string, date input)
- `status` (unknown / pending / reviewed)

Target rule record:
- `id`, `parameter_id`, `value`, `unit`
- `jurisdiction`, `applicability`
- `status`: unknown / requires_review / manually_reviewed / officially_verified / not_applicable
- `evidence_ids[]`, `reviewed_at`, `reviewed_by`
- `validity_period` where known

Legacy `reviewed` maps to `manually_reviewed`, not officially_verified. Empty value and empty source remain unknown.

The current simplified GRZ/GFZ calculation multiplies manually entered values by entered plot area. It is an indicative arithmetic helper only, not a BauNVO assessment and not a verified buildable area.

## 5. Budget — `state.costs` and fields

- Cost group keys currently used: 100, 200, 300, 400, 500, 600, 700, 800.
- Values are numeric amounts entered in EUR.
- `budget0`: total/target budget in EUR.
- `budget1`: reserve percentage.
- Cost-group display labels are hard-coded; no quantity takeoff or price database is established by these fields.

Canonical budget must additionally record:
- cost basis/date and price region
- gross/net and VAT assumptions
- inclusions/exclusions (land, fees, financing, external works, fit-out)
- source/estimate method and confidence
- cost group value, currency and status
- link to area/quantity assumptions where available

Do not calculate a “reliable project budget” from a target amount alone.

## 6. HOAI and services

- `state.hoai`: boolean flags keyed 1–9.
- `services0…services4`: current selected catalogue values for phases, drawing package, BIM, visualization and project support.
- These describe a requested service scope. They do not prove a contract, fee, appointment, deliverable completion or HOAI fee calculation.

Canonical services record should include requested scope, agreed scope, contract status, responsible party, deliverable IDs, due dates and approval status as separate properties.

## 7. Site research and geometry provenance

### Research links
The current research panel constructs links to OpenStreetMap, Geoportal.de, searches for local Bebauungsplan and municipal statutes, Landesbauordnung and BayernAtlas for Bavaria. It does not fetch or verify the official documents automatically.

Represent each link/opened source separately:
- search link is a discovery route, not evidence that a rule exists
- downloaded/official document requires source title, issuer, URL, publication/effective date, retrieval date and jurisdiction
- each extracted value must cite one or more evidence IDs and carry its own review status.

### Coordinates
The current map accepts latitude/longitude and can query OpenStreetMap Nominatim after user confirmation. Search results and map tiles are not cadastral surveys. Store:
- coordinates, CRS if known
- provider and retrieval time
- geocoding result label
- precision/accuracy if provided
- status `geocoded_unverified` unless separately surveyed.

### Site plan
The current plan inputs are manually entered numbers:
`w`, `h`, `n`, `s`, `e`, `l`, `hw`, `hh`, `gw`, `gh`.
The site diagram is schematic. The source code must be inspected for the exact geometry and calculation algorithm before it can be certified. Treat all these as user inputs and mark derived layout values as preliminary.

## 8. Legacy loader observations

The current loader merges saved fields into defaults and contains special-case address corrections for older layouts. It also synchronizes selected address values from `fields` into `address`.

Migration implementation must first freeze these legacy behaviors as regression fixtures. In particular:
- do not assume `site4` has always meant municipality (old versions may have stored a street there)
- preserve original `fields` and `address` snapshots
- detect conflicting values and expose them for review
- never auto-resolve a conflict by overwriting the user's more recent value without a deterministic, documented rule.

The demo loader is a separate action and should not run automatically during migration.

## 9. Canonical schema artifact

A draft JSON Schema is provided at `schemas/mdr-project-1.0.schema.json`. It validates the top-level envelope and core identity/site/room/evidence structures. Some domain sub-objects deliberately allow additional properties in this first draft; they must be tightened after catalogues and field contracts are agreed.

## 10. Implementation gate

Before code integration:
1. Add synthetic v1.4 fixtures for normal, partial, older-address-layout and conflicting-address cases.
2. Implement pure migration functions without UI changes.
3. Validate output against the schema.
4. Compare every legacy key/value before and after round trip.
5. Keep original legacy snapshot in the migrated envelope.
6. Verify DE/EN/RO/RU UI continues to read the same old state during transition.
7. Do not write migrated data back over the original localStorage key until explicit export/backup and tests pass.

**No production application code or live user data has been changed in this phase.**
