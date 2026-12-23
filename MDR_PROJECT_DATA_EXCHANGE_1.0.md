# MDR Project Data Exchange 1.0

**Status:** Contract specification — draft for implementation  
**Contract version:** 1.0.0  
**Canonical project schema:** schemas/mdr-project-1.0.schema.json

## Purpose
Provide one versioned, application-neutral package for moving a project between MDR Project Brief, MDR Intelligence Engine, MDR Arh-Lab and MDR Presentation. This contract is a transport boundary; it does not merge application codebases or make one application's internal state the source of truth for another.

## Package structure
A package contains a unique package ID, timestamp, producer and intended consumer identifiers/versions, a typed project payload, an explicit transfer policy, and an optional SHA-256 integrity digest over RFC 8785 canonicalized payload bytes. The JSON contract is schemas/mdr-data-exchange-1.0.schema.json.

## Transfer modes
- copy: deliver a complete canonical project snapshot. The source remains unchanged.
- reviewed_projection: deliver an explicitly selected subset of project domains. Excluded paths must be listed; omitted information must never be interpreted as non-existent.
An importing application must validate both schemas, preview changes, resolve ID collisions and require explicit user confirmation. No automatic overwrite or last-write-wins behavior.

## Domain responsibility
| Domain | Primary authoring responsibility | Typical consumers |
|---|---|---|
| Client, household, needs | Project Brief | Intelligence Engine, Arh-Lab |
| Site, cadastral references, evidence | Project Brief / verified sources | Intelligence Engine, Arh-Lab |
| Urban context and planning constraints | Intelligence Engine with cited evidence and human review | Project Brief, Arh-Lab |
| Architectural concept and decisions | Architect / Intelligence Engine as decision support | Arh-Lab, Presentation |
| Levels, rooms, areas | Project Brief, then architect-approved BIM model | Intelligence Engine, Arh-Lab, Presentation |
| Construction and envelope selections | Architect / Arh-Lab | Budget, Presentation |
| Building services and fire-safety requirements | Responsible specialist / architect | Arh-Lab |
| Budget and service scope | Project Brief / cost planner | Intelligence Engine, Arh-Lab |
| BIM element IDs and model state | Revit / MDR Arh-Lab | Presentation, coordination |

Ownership describes where information is authored, not an automatic right to overwrite another application's data.

## Data quality and provenance
- Preserve units explicitly and document units per field.
- Distinguish unknown, requires_review, manually_reviewed and officially_verified.
- Never convert an empty field into a negative answer or legal conclusion.
- Planning/regulatory assertions retain jurisdiction, source, retrieval/review date and evidence reference where available.
- Client statements, AI suggestions, architect-approved decisions and official evidence remain distinguishable.
- Surface conflicts; do not silently overwrite.

## Privacy and minimization
Client identity, household composition, profession, hobbies, routines and accessibility requirements may be personal data. Export only what the receiving workflow needs. A reviewed projection should omit direct identifiers unless necessary. Do not send personal details to Revit when a pseudonymous project/client reference is sufficient.
The contract itself does not provide encryption, authentication, authorization, consent management or secure transport. These are mandatory implementation concerns before production use.

## Versioning and compatibility
- exchange_version versions the package independently of schema_version inside the project.
- Reject unsupported major contract versions.
- Accept newer minor versions only under an explicit compatibility policy.
- Never silently discard unknown required data.
- Keep migration adapters separate from live UI and Revit-specific code.

## Import transaction
1. Read package into temporary staging.
2. Validate exchange schema and embedded project schema.
3. Verify digest when supplied.
4. Check producer/consumer compatibility.
5. Generate a human-readable preview of additions, changes, omissions and conflicts.
6. Require explicit confirmation.
7. Commit as a new project or reviewed update; retain rollback snapshot and audit event.

## Non-goals
This specification does not implement a network API, cloud synchronization, authentication, live bidirectional sync, Revit add-in or automatic regulatory approval.

## Release gates
- Schema tests pass in CI.
- A complete synthetic package validates.
- Import preview identifies additions, changes, omissions and conflicts.
- Round-trip preserves the canonical project payload.
- Privacy projection test confirms excluded personal fields are absent.
- No production connection until the MDR Arh-Lab consumer adapter is reviewed.