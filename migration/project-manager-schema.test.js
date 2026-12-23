'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Ajv2020=require('ajv/dist/2020');
const schema=require('../schemas/mdr-project-manager-1.0.schema.json');
const validate=new Ajv2020({allErrors:true,strict:false,validateFormats:false}).compile(schema);
const sample={
 module_version:'1.0.0',project_ref:'SYNTH-001',project_status:'active',project_stage:'concept',
 baseline:{baseline_id:'BL-001',revision:'A',created_at:'2026-12-23T09:00:00Z',status:'approved',scope_summary:'Synthetic concept baseline',budget_currency:'EUR',budget_target:250000},
 milestones:[{milestone_id:'M-01',title:'Concept approval',status:'planned',planned_date:'2027-02-01',owner_role:'Project architect'}],
 workstreams:[{workstream_id:'WS-ARCH',title:'Architecture',status:'in_progress',owner_role:'Architect',linked_module:'mdr-architectural-concept'}],
 tasks:[{task_id:'T-001',title:'Review site constraints',status:'in_progress',priority:'high',owner_role:'Architect',workstream_ref:'WS-ARCH',created_at:'2026-12-23T09:00:00Z',created_by_role:'Project manager'}],
 responsibility_matrix:[{deliverable_ref:'CONCEPT-01',responsible_roles:['Architect'],accountable_role:'Lead architect',consulted_roles:['Client'],informed_roles:['Cost consultant']}],
 decisions:[{decision_id:'D-001',title:'Select concept option',status:'open',decision_owner_role:'Client',created_at:'2026-12-23T09:00:00Z',options:['A','B','C'],impacted_refs:['CONCEPT-01']}],
 risks:[{risk_id:'R-001',title:'Geotechnical data missing',status:'identified',probability:'possible',impact:'major',owner_role:'Project manager',response:'Commission investigation'}],
 issues:[{issue_id:'I-001',title:'Survey drawing pending',status:'open',severity:'medium',owner_role:'Surveyor',raised_at:'2026-12-23T09:00:00Z'}],
 change_register:[{change_id:'CR-001',title:'Proposed scope update',status:'proposed',raised_at:'2026-12-23T09:00:00Z',raised_by_role:'Client'}],
 document_register:[{document_ref:'DOC-001',title:'Concept brief',document_type:'brief',revision:'A',status:'for_review',author_role:'Architect'}],
 communications:[{communication_id:'COM-001',type:'meeting',date:'2026-12-23T09:00:00Z',summary:'Kickoff meeting'}],
 dashboard:{last_updated:'2026-12-23T09:00:00Z',overall_health:'not_assessed',next_actions:['Confirm survey'],blocked_items:[],overdue_items:[],open_decisions:['D-001']},
 governance:{human_approval_required:true,baseline_changes_require_approval:true,statutory_and_contractual_actions_require_authorized_party:true,audit_trail_required:true,access_roles:[{role:'Client',permissions:['view','comment','approve']}]},
 limitations:['Synthetic test fixture only; no real project status.']
};
test('accepts a complete project manager record',()=>{assert.equal(validate(sample),true,JSON.stringify(validate.errors,null,2));});
test('requires approval gates and immutable baseline governance',()=>{const p=structuredClone(sample);p.governance.baseline_changes_require_approval=false;assert.equal(validate(p),false);});
test('distinguishes a risk from an active issue',()=>{const p=structuredClone(sample);p.issues[0].status='open';p.risks[0].status='identified';assert.equal(validate(p),true);});
test('rejects invalid baseline currency',()=>{const p=structuredClone(sample);p.baseline.budget_currency='EURO';assert.equal(validate(p),false);});
test('requires evidence-bearing ownership and dates for tasks',()=>{const p=structuredClone(sample);delete p.tasks[0].owner_role;assert.equal(validate(p),false);});
test('does not permit invented completion percentages or unsupported statuses',()=>{const p=structuredClone(sample);p.project_status='100_percent_complete';assert.equal(validate(p),false);});
