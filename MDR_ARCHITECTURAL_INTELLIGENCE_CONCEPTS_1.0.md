# MDR Architectural Intelligence — Concept Alternatives 1.0

**Status:** Design baseline  
**Output schema:** `schemas/mdr-architectural-concept-1.0.schema.json`

## Purpose
Translate the approved client brief and evidence-aware Urban Context assessment into 2–3 clearly differentiated architectural directions for professional review. The engine supports the architect; it does not autonomously select a final design or determine legal buildability.

## Inputs
- Client profile and household needs, work patterns, hobbies, daily routines, privacy and accessibility requirements, subject to data minimization.
- Site geometry, orientation, access, topography and verified parcel references.
- Urban morphology and planning constraints, with evidence and status retained.
- Project type, desired areas, budget range, construction preferences and delivery scope.

## Required design reasoning
Each alternative must explain:
- Design intent and relationship to the people who will use the building.
- Massing and placement logic in relation to site geometry and surrounding scale.
- Storey strategy and roof strategy, distinguishing context response from legal permission.
- Arrival, vehicle/pedestrian access, circulation and emergency-access questions for specialist review.
- Outdoor-space organization, orientation, privacy and daylight strategy.
- Material language in relation to local character, climate, maintenance and client preferences.
- Adaptability over time, including changing household needs and flexible rooms.
- Explicit advantages, disadvantages, unresolved questions and evidence basis.

## Alternatives and comparison
Generate 2–3 genuinely different directions, not cosmetic variations. Compare them against client priorities, site fit, contextual compatibility, spatial quality, adaptability, complexity and preliminary cost implications. Do not rank an option as legally feasible unless the relevant constraints have been verified by competent review.

## Decision workflow
1. Generate exploratory alternatives.
2. Show their context basis, client-need links and trade-offs.
3. Architect edits, accepts, rejects or requests revision.
4. Selected direction becomes an architect-reviewed concept input for MDR Arh-Lab.
5. Preserve rejected alternatives and decision rationale in project history.

## Safeguards
- No invented GRZ/GFZ, setbacks, height limits, storey limits, roof restrictions or fire-safety compliance.
- Keep official evidence, field observations, client statements and AI inferences distinguishable.
- Treat emergency access, escape routes, accessibility and fire strategy as coordinated requirements for competent review.
- No design alternative is an approval, permit or legal entitlement.
- Use client hobbies, profession and household data only where they materially inform space and lifestyle requirements.
- Every recommendation carries traceable client/context basis and explicit uncertainty.

## Release gates
- Schema validation passes.
- At least two distinct alternatives are present.
- Each alternative links to client needs and context evidence.
- Trade-offs and uncertainty are explicit.
- No alternative is represented as approved without architect review.
- Round-trip through MDR Data Exchange preserves the concept payload.