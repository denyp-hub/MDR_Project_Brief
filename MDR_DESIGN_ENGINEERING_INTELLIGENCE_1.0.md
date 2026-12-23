# MDR Design & Engineering Intelligence 1.0

**Purpose:** Coordinate architectural assemblies and engineering disciplines from the approved brief, site analysis, concept and Raumprogramm into a traceable, reviewable technical design basis.

**Philosophy:** ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ

## 1. Scope and boundary
This module coordinates decisions; it does not replace structural calculations, geotechnical design, energy modelling, fire engineering, MEP design, manufacturer approvals or statutory review. It must not label a proposal code-compliant without appropriate evidence and competent professional sign-off.

## 2. Inputs — reuse, do not re-enter
- Project Brief: building use, client needs, budget priorities and location.
- Urban Context: verified planning constraints, climate/context observations, access and site geometry.
- Architectural Concept: massing, levels, envelope and design intent.
- Raumprogramm: rooms, level IDs, areas, adjacencies, accessibility and use scenarios.
- MDR Site Investigations: verified survey, geotechnical report, groundwater/hydrology, environmental screening, utility records and existing structures.\n- Do not approve foundation type, founding level, excavation/retaining strategy, drainage or final site grading while required investigation data remains missing or unreviewed.
All links use stable project/module/element IDs. Preserve provenance and revision history.

## 3. System catalogue
Each system is a separate, versioned record with selection status, components/layers, parameters, performance targets, evidence, responsible reviewer and unresolved issues:
- Foundation and ground conditions.
- Load-bearing structure, columns, beams, walls and connections.
- Ground-bearing floors, intermediate slabs and floor build-ups.
- External and internal walls and partitions.
- Façade systems, cladding, insulation, vapour/air/water control layers.
- Roof form interface, roof structure, covering, drainage and waterproofing.
- Windows, glazing, external/internal doors, gates and solar shading.
- Heating, cooling, ventilation, plumbing, drainage and electrical systems.
- Lighting, KNX/building automation, acoustic measures and site utilities.
- Fire protection and accessibility provisions.

## 4. Regional and technical selection
Catalogue options by country, region, climate, building use, supply availability and applicable standards. Clearly distinguish:
1. Common regional solution;
2. Technically plausible option;
3. Legally applicable only after jurisdiction-specific verification;
4. Selected architectural option;
5. Professionally verified design.
Never treat market prevalence as proof of regulatory acceptance. Manufacturer data is evidence for product characteristics, not proof that the complete assembly complies.

## 5. Assemblies and calculations
Store build-ups as ordered components with material, role, thickness, performance parameters, source and status. Separate preliminary layer proposals from calculated assemblies. Thicknesses, spans, fire ratings, U-values, acoustic ratings, fixings, reinforcement and structural capacities must not be invented. Where calculations are needed, record required inputs and responsible discipline; accept verified results with evidence and revision.

## 6. Interface coordination
Track critical interfaces explicitly: foundation/wall, wall/slab, façade/window reveal, roof/wall, waterproofing/drainage, thermal bridge, airtightness, fire compartment boundary, garage/house separation, wet-room floor/wall, MEP penetrations and KNX controls. Each interface has status, responsible role and notes. A system is not coordinated merely because each component exists separately.

## 7. Fire safety, emergency access and accessibility
Maintain separate site-level and building-level requirements. Record fire-service access, turning/standing areas, fire-water supply, access to building, compartmentation, resistance, escape routes, rescue openings, smoke control, detection and emergency lighting where applicable. Record accessible routes, entrances, vertical circulation, sanitary facilities and evacuation needs. Applicability and dimensions depend on building use, size, occupancy, jurisdiction and applicable rules; require competent fire/accessibility review. Questionnaire answers are not proof of compliance.

## 8. Energy, comfort and lifecycle
Coordinate thermal envelope, airtightness, thermal bridges, summer comfort, daylight, ventilation, heating/cooling, renewables, water, embodied carbon, durability, maintenance, adaptability and end-of-life. Distinguish client goals, preliminary estimates, modelled results and verified performance.

## 9. Design review workflow
1. Import and validate upstream references.
2. Generate relevant system catalogue options for the actual building type and jurisdiction.
3. Architect selects options for study; no automatic final selection.
4. Engineers/specialists provide calculations and discipline-specific decisions.
5. Resolve interfaces and conflicts; retain open issues.
6. Review fire, access, energy and constructability.
7. Freeze only reviewed decisions; record reviewer, date, evidence and revision.
8. Export approved coordination data through MDR Data Exchange to MDR Arh-Lab/Revit.

## 10. Client and professional modes
Client mode asks comprehensible preference questions and shows meaningful alternatives. Professional mode exposes assembly layers, parameters, standards, calculations, source documents, interfaces and review status. Do not expose speculative technical values as facts in client mode.

## 11. Release gates
- Schema validates all system categories and evidence states.
- Unknown values remain unknown; no invented dimensions or performance.
- Every professional verification has a traceable evidence/reviewer record (policy validation).
- Interface endpoints refer to existing system IDs (policy validation).
- Fire/accessibility records require a responsible review role.
- Import/export preserves IDs and does not mutate the source project.
- Existing Brief, Urban Context, Concept and Raumprogramm workflows remain intact.


## 12. Capillary moisture and damp-proofing coordination

Treat capillary moisture transport as a distinct design topic, not as a synonym for groundwater pressure or general waterproofing. Coordinate the geotechnical/site evidence with the full moisture-control strategy:
- capillary break beneath ground-bearing slabs and at foundation/wall interfaces;
- continuity of horizontal damp-proof course and vertical waterproofing;
- plinth/base-of-wall detail and transitions around penetrations;
- compatibility of masonry, insulation, render and finishes with moisture exposure;
- salts and moisture transport in existing buildings before remedial specification.
A drainage layer does not automatically replace waterproofing or a capillary break. Do not prescribe a universal granular layer, membrane, product or thickness. Select the assembly from site evidence, exposure conditions, building use, manufacturer data and competent design review. Record the source, continuity detail, interface owner and verification status.


## 13. Mould prevention and moisture-safe building design

Mould prevention is a design and building-physics requirement, not merely a cleaning or occupant-instruction issue. Coordinate:
- moisture protection from ground, capillary rise, rain and plumbing leaks;
- continuous damp-proofing and waterproofing at slab, foundation, wall and opening interfaces;
- thermal-bridge reduction and adequate internal surface temperatures;
- airtightness together with a suitable, usable ventilation concept;
- construction moisture management, drying times and moisture-safe sequencing;
- hygrothermal compatibility of insulation, masonry, render, coatings and interior finishes;
- inspection and maintenance access at vulnerable junctions.
For existing buildings, require cause-led diagnosis before remediation: map visible damage, investigate leaks and rising damp, assess surface condensation/thermal bridges, and review ventilation and indoor moisture loads. Do not automatically attribute mould to occupant behaviour or prescribe ventilation alone where a building defect may be present. Mould removal without moisture-source correction is not a complete remediation strategy. Specialist assessment is required where extent, hidden growth, contaminated materials or occupant exposure makes it appropriate.


## 14. Moisture-safe assemblies and mould prevention
Coordinate with MDR Building Health & Moisture Intelligence. Every relevant ground-contact, façade, roof, opening and wet-room assembly must expose its moisture-control layers and critical junctions. Review capillary breaks, damp-proof courses, waterproofing continuity, rain control, airtightness, vapour control, thermal bridges, ventilation strategy and construction drying as one system. Keep symptom, suspected cause and confirmed cause distinct for existing-building diagnosis. Do not prescribe a universal build-up or treat drainage/ventilation as a substitute for appropriate moisture protection. Require building-physics review and suitable calculations before freezing critical assemblies.
