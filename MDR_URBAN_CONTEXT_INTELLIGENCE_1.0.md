# MDR Urban Context & Architectural Intelligence 1.0

**Status:** Design baseline  
**Output schema:** `schemas/mdr-urban-context-1.0.schema.json`

## Purpose
Determine what building types and architectural directions may be appropriate on a specific parcel, for its people, within its built/natural environment and verified planning framework.

This is architect decision support, not an official cadastral Lageplan, legal opinion, building-permit decision or specialist compliance certificate.

## Philosophy
**ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ**

- **Человек:** household, work, routines, accessibility, privacy, hobbies and future needs, using only relevant client-approved data.
- **Пространство:** parcel geometry, orientation, access, topography, dimensions and spatial capacity.
- **Среда:** surrounding morphology, landscape, street character, heritage and planning constraints.
- **Время:** evidence dates, source currency, changing plans, project phases and adaptability.

## Analysis sequence
1. Resolve jurisdiction: country → state/region → municipality → district → parcel. An address alone does not establish parcel identity.
2. Establish site evidence: cadastral boundary, parcel ID, area, orientation, access and survey status.
3. Read surrounding context: street pattern, building types, heights, roof forms, setbacks, frontage, density, materials, vegetation and public realm.
4. Retrieve applicable planning instruments: land-use designation, Bebauungsplan or applicable statutory framework, GRZ/GFZ where relevant, Baugrenzen/Baulinien, building method, storeys, height, roof and local design requirements.
5. Record each constraint with jurisdiction, status, evidence, publisher and check date. Missing information remains unknown—not permission and not absence of restrictions.
6. Identify emergency access, fire-service access, escape and accessibility requirements for competent review; never claim compliance from an intake questionnaire.
7. Relate site/context to client needs. Generate 2–3 plausible design directions with reasons, trade-offs and unresolved questions.
8. Produce an architect-reviewable conclusion and pass the structured result through MDR Project Data Exchange.

## Evidence states
- `officially_verified`: current authoritative source for the correct jurisdiction and parcel.
- `manually_reviewed`: checked by a responsible reviewer, but not an official determination.
- `requires_review`: incomplete, ambiguous, outdated or secondary evidence.
- `unknown`: no reliable evidence currently available.

Observations, interpretations, legal constraints and design recommendations remain separate.

## Architectural outcome
Deliver a context narrative, schematic context/site plan, constraint register, morphology summary, client-needs relationship matrix and 2–3 design directions. Each direction covers massing, storeys, roof character, access, outdoor space, privacy/daylight, material language and adaptability. Recommendations cite their basis.

## Safeguards
- Architect may accept, edit, reject or defer every generated implication.
- Never invent GRZ/GFZ, setbacks, heights, storeys or fire-safety values.
- Never present a recommendation as legal entitlement or approval.
- Keep conflicting evidence visible.
- Minimize personal data and export only what the receiving workflow needs.
- Preserve source, date, jurisdiction and review status through exports to MDR Arh-Lab.

## Release gates
- Schema validation passes.
- Unknown/unverified constraints remain visibly unknown/unverified.
- Every officially verified claim has at least one evidence record.
- Design implications retain basis and certainty.
- Privacy-minimization and no-fabricated-regulation tests pass.
- Architect review is required before design decisions are approved.