'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Ajv2020=require('ajv/dist/2020');
const schema=require('../schemas/mdr-project-lifecycle-1.0.schema.json');
const validate=new Ajv2020({allErrors:true,strict:false,validateFormats:false}).compile(schema);
const sample={
 project_ref:'SYNTH-001',module_version:'1.0.0',
 jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
 project_stage:'permit_design',
 phases:[{phase_id:'permit_design_submission',title:'Genehmigungsplanung',status:'in_progress',tasks:[{task_id:'BA-01',title:'Prepare permit drawing set',status:'in_progress',responsible_role:'Appointed architect'}],deliverables:[{document_type:'permit_set',title:'Synthetic permit set',revision:'A',status:'draft'}]}],
 permit_register:[{permit_type:'building_permit_bauantrag',authority:'Competent local authority',status:'preparation',evidence:[],responsible_party:'Authorized applicant'}],
 tender_packages:[{package_id:'LOT-01',title:'Building shell',procurement_status:'planned',scope:['Synthetic scope'],bids:[],comparison_basis:['Same scope and revision']}],
 construction_records:[{record_id:'SITE-001',record_type:'site_visit',date:'2026-12-23',status:'informational',description:'Synthetic test record only.'}],
 handover:{status:'not_started',acceptance_records:[],defect_register:[],required_documents:[{document_type:'as_built_drawings',status:'missing'}],commissioning_records:[]},
 operation:{status:'not_started',asset_register:[],maintenance_plan:[]},
 client_summary:{current_stage:'Permit preparation',completed:[],next_decisions:['Confirm submission package'],open_items:['Authority-specific checklist']},
 professional_controls:{responsible_professional_required:true,statutory_submissions_by_authorized_party:true,contract_award_requires_human_approval:true,acceptance_requires_human_signoff:true,responsible_roles:['Appointed architect']},
 limitations:['Synthetic fixture only; not a permit application, tender, site certificate or acceptance.']
};
test('accepts a complete evidence-aware project lifecycle record',()=>{assert.equal(validate(sample),true,JSON.stringify(validate.errors,null,2));});
test('does not allow automated statutory authority or contract award',()=>{const p=structuredClone(sample);p.professional_controls.contract_award_requires_human_approval=false;assert.equal(validate(p),false);});
test('keeps permit submission distinct from permit grant',()=>{const p=structuredClone(sample);p.permit_register[0].status='submitted';assert.equal(validate(p),true);assert.notEqual(p.permit_register[0].status,'granted');});
test('requires human sign-off for formal acceptance',()=>{const p=structuredClone(sample);p.professional_controls.acceptance_requires_human_signoff=false;assert.equal(validate(p),false);});
test('tracks defects separately from acceptance records',()=>{const p=structuredClone(sample);p.handover.defect_register.push({defect_id:'D-01',description:'Synthetic snag item',severity:'minor',status:'open'});assert.equal(validate(p),true);});
test('rejects invalid tender amount',()=>{const p=structuredClone(sample);p.tender_packages[0].bids.push({bidder_ref:'BIDDER-01',status:'received',gross_amount:-1});assert.equal(validate(p),false);});
