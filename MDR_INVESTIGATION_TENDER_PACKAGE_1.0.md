# MDR Investigation Tender & Source Package 1.0
## Standardized provider brief, tender comparison and controlled handover

**Parent module:** MDR Site Investigations Intelligence 1.0  
**Principle:** one verified project dataset; discipline-specific request packages; no repeated manual re-entry.

## 1. Package types
MDR creates separate but linked request packages for:
- Vermessung — boundary/topographic survey and existing-asset survey.
- Baugrunduntersuchung / Baugrundgutachten — geotechnical investigation and report.
- Hydrologie — groundwater, runoff, infiltration and discharge assessment.
- Umwelt / Altlasten — environmental screening and detailed assessment where required.
- Leitungsauskunft / Leitungserkundung — utility records and on-site detection.
A combined package may be prepared only where scopes, competencies, deliverables and responsibilities remain explicit.

## 2. Standard package structure
Each provider receives a generated brief containing:
1. Cover: project ID, site ID, package ID, discipline, issue date, revision and contact role.
2. Project context: project type, intended use, approximate scale/massing only where available, project stage and intended decisions supported by the investigation.
3. Site identity: country, region, municipality, address, parcel identifiers and map reference. Clearly mark unverified identifiers.
4. Site base: available cadastral extracts, existing plans, topographic data, photographs, prior reports and utility records, each with source/date/status.
5. Purpose and decisions: what the investigation must inform (site levels, access, foundation design, excavation, drainage, environmental handling, utility coordination).
6. Scope: required topics and requested services; distinguish mandatory client requirements from questions for the provider's proposed methodology.
7. Deliverables: signed report/plan, raw and processed data where agreed, coordinate/height references, file formats, accuracy/limitations, logs, test results and recommendations appropriate to the discipline.
8. Site access: known access constraints, contact arrangements, working-hour constraints and known hazards. Do not invent access permissions.
9. Provider response: proposed methodology, locations/depths or sampling plan where relevant, assumptions, exclusions, qualifications, programme, price breakdown, validity and additional options.
10. Acceptance checklist: completeness, source references, formats, limitations, professional review and outstanding questions.

## 3. Source and privacy controls
- Include only information necessary for the requested professional service.
- Do not disclose household member names, personal hobbies, private contact details or unrelated client-profile answers to survey/geotechnical providers.
- Use project/site IDs and a designated professional contact wherever possible.
- Exact address, parcel identifiers, site photos and access details are included only when necessary for the commissioned scope and authorized for disclosure.
- Each attachment has a source, date, revision, verification state and permission/disclosure status.
- Never silently upgrade indicative maps, client sketches or archive utility plans into verified survey data.
- Keep an immutable record of what was issued, to whom, when, under which revision and what was later superseded.

## 4. Request workflow
Draft → completeness check → architect/client review → authorized issue → provider clarification → offer received → comparison → selection/approval → commissioned → fieldwork → deliverables received → technical review → accepted / additional work required.
MDR may prepare and compare; it must not autonomously appoint a provider, accept contractual terms, grant site access or certify professional competence.

## 5. Comparable offer matrix
Compare each offer by:
- Scope coverage against requested items.
- Proposed methods, investigation locations and extent.
- Deliverables, file formats, coordinate/height references and stated precision.
- Applicable professional qualifications, insurance and responsible signatory (where relevant).
- Programme, site visit and report turnaround.
- Price breakdown, taxes, optional services and exclusions.
- Assumptions, limitations, dependencies and additional-work rates.
- Data ownership, reuse and delivery of raw data.
Do not rank by price alone. Missing information is shown as “not stated”; it is never assumed included.

## 6. Discipline-specific checks
### Vermessung
Boundary/legal scope explicitly stated; coordinate reference system, vertical datum, survey control, feature coverage, scale/accuracy and CAD/GIS/point-cloud deliverables clarified by provider.

### Baugrund
Provider proposes investigation programme and justifies locations/depths/methods. Report must identify methods, logs, groundwater observations, tests, interpretation, design recommendations, limitations and need for further work. MDR does not prescribe universal borehole counts/depths or geotechnical parameters.

### Hydrologie
Separate observed groundwater from seasonal interpretation; state monitoring duration, rainfall/flood data sources, infiltration tests and discharge-permission dependencies.

### Umwelt / Altlasten
Distinguish desk-based screening from intrusive sampling and laboratory assessment; define sampling, chain of custody, waste/soil classification and regulatory coordination as applicable.

### Leitungen
Separate record requests from physical detection/verification; identify operator records, confidence, depth/level, marking method and limitations. Absence of records is not proof of absence.

## 7. Outputs
- Human-readable PDF/DOCX request brief per discipline.
- Machine-readable JSON package conforming to `mdr-site-investigations-1.0.schema.json`.
- Attachment register and issue manifest.
- Offer-comparison matrix.
- Receipt/review checklist and unresolved-items report.
The PDF/DOCX is a presentation of the canonical package, not a second source of truth. Any edits must be reconciled into the canonical record with revision history.

## 8. Release gates
A package cannot be marked `ready_for_issue` unless purpose, scope, deliverables, site-information status, technical-basis status, provider questions and exclusions have been reviewed. Any unresolved critical field is surfaced. “Ready” means ready for authorized human issue, not legally approved or technically certified.
