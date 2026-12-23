# MDR Raumprogramm Intelligence 1.0

**Purpose:** Turn the client's brief, household scenarios, site/context analysis and architect-reviewed concept into a structured functional space programme.

**Philosophy:** ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ

## 1. Core rule
The system does not impose a fixed room list or fixed number of bedrooms, children's rooms or other spaces. It proposes a starting programme from the client's actual activities and needs; the client and architect can add, remove, rename, duplicate and relocate rooms freely.

## 2. Inputs — no duplicate entry
- Client and household profile: household composition by relevant age/life stage, profession, work pattern, home business, hobbies, routines, guests, storage, pets and future scenarios.
- Site and Urban Context: usable building envelope, orientation, access, topography, noise, views, daylight and verified constraints.
- Architectural Concept: selected or compared design direction, levels, circulation logic, massing and outdoor-space strategy.
- Project requirements: building type, scope, area/budget targets and applicable jurisdiction.
Reuse canonical IDs and references. Do not copy data into a second editable source of truth.

## 3. Level model
Support any number of levels, not a hard-coded two-storey house:
- Basement (Keller)
- Ground floor (Erdgeschoss)
- Upper floors (Obergeschoss), including repeatable typical-floor templates
- Attic (Dachgeschoss)
- Mezzanine and custom levels where applicable
Levels can be enabled/disabled, reordered, renamed and assigned elevations. Repeated floors are templates/instances with independent room IDs.

## 4. Room lifecycle
Every room has a stable ID, level, type, editable name, function, quantity, optional target/planned area, requirement links and review status.
Client-facing mode shows simple names, purpose, optional count and indicative area. Professional mode reveals room data, area method, adjacency, privacy, accessibility/fire-safety considerations and requirement provenance.
Users can add/remove rooms, change quantities, rename, duplicate, move between levels, group into zones and mark a room optional. Never force a preset count.

## 5. Catalogue logic
Room catalogues are filtered by building use and relevant activity, not by assumptions about family structure. For a detached house, suggestions may include shared living/dining/kitchen, bedrooms, flexible rooms, home office, hobby/workshop, storage, laundry, technical spaces, garage, guest accommodation and outdoor-connected spaces. These are suggestions only; not every project needs them.
Commercial, public, hospitality, workshop and industrial building types must use separate catalogues and functional requirements. Do not show residential catalogues for unrelated uses.

## 6. Spatial relationships
Represent room relationships explicitly: adjacent, near, separated, visual connection, direct access, same zone or vertical connection. Each relation records priority and origin (client preference, derived suggestion or architect-reviewed). Generate adjacency matrices/diagrams only from saved relationships; do not infer a mandatory layout from room order.

## 7. Area accounting
Distinguish:
- client target area;
- indicative area suggested by the system;
- planned area entered by designer;
- calculated sum of room areas;
- architect-reviewed area.
Never silently substitute one for another. Show the unit and calculation basis. Level totals and project totals are derived from rooms with valid numeric areas; avoid double counting repeated-floor templates and instances. The schema allows a target total but does not invent a project target.

## 8. Four foundations
- ЧЕЛОВЕК: spaces arise from real household, work, hobby and daily-life scenarios.
- ПРОСТРАНСТВО: room dimensions, adjacency, circulation, zoning and relationship to outdoor areas.
- СРЕДА: daylight, orientation, noise, views, climate, access and site limitations.
- ВРЕМЯ: flexible rooms, changing household composition, ageing-in-place, future work patterns and adaptability.

## 9. Safety and accessibility
Record project-specific accessibility needs, barrier-free routes, turning/clearance questions, evacuation and fire-safety considerations as requirements for competent review. Do not claim compliance based on room labels or questionnaire answers. Coordinate stairs, escape routes, fire compartments, garage/technical-room separation, rescue access and accessible evacuation with applicable local rules and responsible specialists.

## 10. Review workflow
1. Generate a proposed programme from approved source data.
2. Explain why each suggested room exists and link it to client requirements or context.
3. Allow the client to adjust high-level choices in plain language.
4. Allow the architect to edit technical details and spatial relationships.
5. Compare the programme against concept area, buildable envelope and budget.
6. Architect accepts, revises or rejects before design freeze.
7. Export through MDR Data Exchange; preserve IDs, provenance, revisions and review state.

## 11. Release gates
- Schema validates arbitrary level counts and custom levels.
- No fixed room-count assumptions.
- Room additions, deletions, renames, moves and quantities preserve stable IDs where appropriate.
- Room relationships reference existing room IDs (policy test).
- Area totals are reproducible and distinguish target from calculated values.
- No invented code compliance or area requirements.
- Import/export round-trip preserves room and level identities.
- Existing Project Brief functions and data remain unchanged.
