# MDR Project Manager 1.0
## Project control tower · one project record · traceable decisions

**Foundation:** ЧЕЛОВЕК · ПРОСТРАНСТВО · СРЕДА · ВРЕМЯ

## 1. Purpose and boundary
MDR Project Manager is the coordination layer across all MDR modules and the complete project lifecycle. It is not a second project database: it references canonical records from Project Brief, Site Investigations, Urban Context, Architectural Concept, Raumprogramm, Design & Engineering, Building Health & Moisture, Budget & Lifecycle, Project Lifecycle, Revit/Arh-Lab and Presentation. It consolidates status, tasks, milestones, dependencies, responsibility, decisions, risks, issues, changes, documents and approvals.

## 2. One project identity and controlled baselines
Every project has a stable project_ref. Each approved scope/schedule/budget baseline has a unique ID and revision. Draft updates are compared against the approved baseline; the system shows impacts on scope, cost, programme, compliance, design and downstream documents. No baseline is silently overwritten. A baseline change requires a recorded human approval and preserves the prior version.

## 3. Project dashboard
Show at a glance:
- current lifecycle stage and stage completion evidence;
- overall health: not assessed / on track / at risk / off track / blocked;
- next actions and upcoming milestones;
- overdue and blocked tasks;
- decisions awaiting client/architect/engineer/authority;
- budget and programme variance against the approved baseline;
- high and critical risks;
- latest issued documents and revision conflicts.
Do not calculate a misleading percentage complete by simply counting checked boxes. Completion must consider deliverables, dependencies and approval gates.

## 4. Work breakdown and tasks
Tasks may be generated from stage templates, permit checklists, tender packages, design deliverables, site records and handover requirements. Each task has a stable ID, title, status, priority, responsible role/person reference, due date, dependencies, linked module records, evidence and audit timestamps. Support workstreams by discipline, trade, authority and project phase. Prevent circular dependencies and flag tasks blocked by missing predecessor evidence.

## 5. Milestones and programme
Support planned, forecast and actual dates, dependencies, critical milestones and approved programme baselines. Distinguish client target dates, authority statutory deadlines, contractual dates and internal forecasts. Never invent a statutory deadline; record source and the date from the official notice. Schedule variance is computed only from dated, versioned baseline and current forecast data.

## 6. Roles and responsibility matrix
Support client, project architect/manager, specialist designers, structural engineer, building-services engineers, fire consultant, surveyor, geotechnical engineer, cost consultant, contractor, subcontractors and authority contacts. Provide configurable RACI-style mapping (Responsible, Accountable, Consulted, Informed). An appointment/contract reference must support the assigned responsibility. Do not infer legal responsibility from a role label or automatically grant professional authority.

## 7. Decisions and approvals
Record decision ID, question, options, decision owner, date, evidence, impacted elements, status and approval reference. Route decisions to the correct appointed person. Client decisions (brief, budget, concept, procurement, variations) remain explicit. Technical approvals and statutory declarations require the authorized professional. Preserve rejected/deferred options and the reason; never silently replace a previously approved design.

## 8. Risks, issues and dependencies
Maintain separate registers:
- Risk: uncertain future event, probability, impact, owner, response and mitigation tasks.
- Issue: event/problem already present, severity, owner, due date and resolution.
- Dependency: predecessor/successor link, blocked state and evidence gate.
Escalate high/critical items and overdue actions. Do not conflate an unverified assumption with a confirmed defect or regulatory non-compliance.

## 9. Change control
All changes to approved scope, geometry, material, system, budget, programme or issued document enter a change request. MDR prepares impact assessment and lists affected BIM elements, specifications, permits, quantities, tenders, contracts, cost and schedule. The client/authorized party approves or rejects. Only after approval does the system create an implementation task and new revision. Preserve a link from request → decision → implementation → verification.

## 10. Document and communication register
Index all project documents by stable reference, title, type, discipline, author/issuer, revision, status, issue date, file reference and related objects. Keep issued/submitted/accepted snapshots immutable. Record meetings, authority correspondence, RFIs, site instructions and decisions with action references. Detect stale revisions in tender, construction and handover packages.

## 11. Integration contracts
- Project Brief supplies client needs, project metadata and initial scope.
- Site Investigations and Urban Context supply verified inputs, restrictions, provenance and open checks.
- Architectural Concept and Raumprogramm supply approved options and spatial scope.
- Design & Engineering and Building Health supply coordinated technical decisions, review gates and risks.
- Budget & Lifecycle supplies cost plan, assumptions, quotes, forecast and actuals.
- Complete Project Lifecycle supplies permits, tender lots, construction records, commissioning, acceptance, handover and operations.
- MDR Arh-Lab/Revit supplies model revisions, element IDs, issue status and change impact.
- MDR Presentation publishes only the approved client-facing snapshot.
Project Manager stores references and status projections, not duplicated mutable copies of module payloads.

## 12. Permissions, audit and data protection
Role-based permissions: view, comment, edit assigned items, approve, administer. Apply least privilege. Keep append-only audit events for creation, edits, assignment, approval, status change, issue, submission and closure. Store actor, role, timestamp, previous/new revision and reason. Protect client/family personal data; do not expose lifestyle details to contractors or tenderers. Share only necessary project/site information with explicit access and recipient controls.

## 13. Quality gates and automation boundaries
Automate reminders, completeness checks, stale-revision detection, dependency validation, dashboard aggregation, risk escalation and cross-module impact lists. Require human approval for baseline changes, design decisions, tender award, contractual changes, statutory submission/signature, payment certification and formal acceptance. No automatic legal compliance certification, authority decision, contractor appointment or professional sign-off.

## 14. Client vs professional interface
Client view: current stage, key milestones, decisions requested, budget band/status, next steps and plain-language risks.
Professional view: WBS, RACI, registers, dependency graph, revisions, evidence, cost/schedule variance, approval history and audit trail.
Keep UI language DE/EN/RO/RU; localized labels must not alter canonical IDs or status enums.

## 15. Outputs
Project dashboard; task and milestone plan; RACI matrix; decision log; risk and issue registers; change-impact report; document register; communication/action log; approved baseline history; stage-gate checklist; project closeout and handover status.
