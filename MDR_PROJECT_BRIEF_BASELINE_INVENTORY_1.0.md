# MDR PROJECT BRIEF — BASELINE INVENTORY 1.0
**Repository:** denyp-hub/MDR_Project_Brief  
**Reviewed file:** index.html (101,949 characters; 525 lines in fetched source)  
**Review type:** static source inventory; no application code modified and no browser/runtime test performed.  
**Foundation:** ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ

## 1. Existing project structure

Root currently contains:
- index.html — single-page application, inline CSS and JavaScript.
- README.md — short project description.
- MDR_MASTER_SYSTEM_1.0.md — approved master system concept.
- MDR_INTELLIGENCE_ENGINE_1.0.md — canonical data and module architecture.
- assets/mdr-arh-lab-logo.webp — original logo asset present in repository.

The application is currently implemented primarily in one HTML file with inline styles, data, rendering and behavior. It is not yet separated into independent modules.

## 2. Existing interface sections

The current navigation contains 12 sections:
1. Auftraggeber & Lebensstil — Client & lifestyle.
2. Grundstück — Site.
3. Normen und Rechtsrahmen — Codes and regulations.
4. Architektur — Architecture.
5. Grundriss / Raumprogramm — Floor plan / rooms.
6. Innenraum — Interior.
7. Gebäudetechnik — Building services.
8. Brandschutz & Rettung — Fire safety & evacuation.
9. KNX.
10. Garten / Landschaft — Garden / landscape.
11. Budget.
12. Leistungen — Services.

All four interface locales are represented in the source: DE, EN, RO, RU.

## 3. Existing data and behavior confirmed in source

- Project state is assembled in a JavaScript state object.
- Local persistence uses browser localStorage under key mdrBrief.
- JSON export is implemented with a version field currently set to 1.4.
- Print action is present.
- Demo/test data loader is present.
- Navigation and section rendering are generated dynamically.
- Room programme includes KG, EG, OG and DG level toggles; the current initial room catalogue includes a fixed sample set of EG and OG rooms.
- Room areas are summed per level.
- Client/lifestyle panel collects profession/work, household, children/family plans, relatives, pets, hobbies, sports, creative activities, outdoor use, hosting, daily routine, privacy, acoustics, accessibility and priorities.
- Site section includes address/cadastral inputs, source/research panel, map panel, schematic site plan and planning-rule panel.
- Site plan stores plot dimensions, four setbacks, house dimensions and garage dimensions.
- Planning-rule panel includes GRZ, GFZ, Baugrenze, Baulinie, eaves/ridge height, roof form/pitch, full storeys and Ortsbild; source/date/status fields are present in its data structure.
- Standards panel contains country-specific reference lists.
- Safety panel exists.
- Architecture catalogue includes building type, storey choice, structural system, wall/facade/insulation/finish, roof, glazing, frames, shading and floor build-up options.
- TGA and KNX option catalogues exist.
- Budget panel uses DIN 276 cost groups.
- Services panel includes HOAI phases and deliverables.

These are source-level findings, not proof that every control works correctly in a browser.

## 4. Important implementation constraints and risks

1. **Single-file architecture:** all major UI, data and logic are concentrated in index.html. This increases regression risk and makes module-level testing difficult.
2. **Local-only persistence:** current save behavior writes to localStorage. No server-side project database or cross-device synchronization was identified in the inspected source.
3. **Export/import asymmetry:** JSON export exists; a corresponding import workflow was not identified in the inspected source.
4. **Schema versioning:** export labels data as version 1.4, but a formal migration framework was not identified.
5. **No formal dependency engine:** the source does not yet show a registry of modules, typed contracts, dependency graph or selective recalculation engine.
6. **Evidence model is partial:** planning fields contain source/date/status concepts, but a unified evidence entity and provenance model are not yet present.
7. **Regulatory automation is not implemented:** source notes explicitly state that official automatic legal verification is not performed. Source links/manual entries and preliminary checks must not be presented as confirmed compliance.
8. **Site analysis is preliminary:** the schematic plan uses manually entered dimensions; it is not an official cadastral Lageplan or a verified planning envelope.
9. **Fixed room catalogue:** the initial room list is a starter catalogue, not yet a complete configurable library for arbitrary building types and repeated floors.
10. **Demo data:** a demo loader populates sample address and project values. It must remain clearly separate from real project data.
11. **Logo and hero imagery:** the logo asset exists, but the exact runtime header reference and hero image should be verified in the rendered browser before changing visual assets.
12. **No automated test suite confirmed:** the inspected repository root did not show a test setup. Runtime behavior, mobile layout and browser storage compatibility still require explicit testing.

## 5. Safe integration plan

### Phase 0 — Baseline preservation
- Preserve the current deployed version and repository state.
- Capture the current browser appearance and verify all navigation sections.
- Export a real test project JSON and retain it as a migration fixture.
- Record current localStorage schema and sample data.

### Phase 1 — Data mapping (no UI redesign)
Map existing fields and state properties to the canonical entities in MDR_INTELLIGENCE_ENGINE_1.0.md:
- Project
- Client / Household
- Site
- Context
- Requirement
- Evidence
- Design Option / Decision
- Time / Lifecycle
- BIM Reference

For every current field, document: current key, intended canonical property, type, unit, locale behavior, validation, source and migration rule.

### Phase 2 — Compatibility layer
- Introduce an explicit schema version.
- Read existing v1.4 data without loss.
- Migrate old address-field layouts using tested migration functions.
- Preserve unknown fields until their mapping is resolved.
- Add validated JSON import only after migration tests exist.

### Phase 3 — Evidence and validation
- Normalize source, date, jurisdiction and status.
- Distinguish unknown, not applicable, no restriction and confirmed.
- Keep preliminary analysis separate from legal confirmation.

### Phase 4 — Dependency registry
- Define module input/output contracts.
- Add dependency invalidation and stale-result markers.
- Recalculate only affected derived values.
- Require architect approval before changing approved decisions.

### Phase 5 — Gradual integration
- Integrate one module at a time.
- Keep existing UI, design, logo and working functions unchanged unless a separately approved task requires a change.
- Run regression tests after every small change.

## 6. Required test cases before implementation

1. Load a valid existing v1.4 JSON fixture and compare all values before/after migration.
2. Verify German address mapping: country, Bundesland, postcode, city, municipality, street, house number, Gemarkung, Flurstück.
3. Verify DE/EN/RO/RU switching does not change stored values.
4. Verify room-level toggles and room-area totals.
5. Verify all existing client, site, planning, safety, TGA, KNX, budget and services fields persist after reload.
6. Verify JSON export and import preserve unknown fields and stable IDs.
7. Verify demo data cannot silently overwrite a real project.
8. Verify a changed site boundary marks dependent calculations stale without overwriting approved decisions.
9. Verify mobile navigation, form controls, map and site diagram at narrow viewport widths.
10. Verify print output and no JavaScript console errors.

## 7. Current conclusion

The repository already contains a meaningful functional prototype with 12 sections, four locales, local persistence, JSON export, print, client profile, site analysis, preliminary planning data, room areas, safety, building services, KNX, budget and services.

The next safe development task is **not** to rewrite the interface. It is to complete the field/state inventory and migration mapping, then implement the canonical data layer behind the existing interface with backward compatibility.

**No production code was changed during this inventory.**
