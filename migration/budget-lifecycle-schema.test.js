'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Ajv2020=require('ajv/dist/2020');
const schema=require('../schemas/mdr-budget-lifecycle-1.0.schema.json');
const validate=new Ajv2020({allErrors:true,strict:false,validateFormats:false}).compile(schema);
const sample={
 module_version:'1.0.0',project_ref:'SYNTH-001',currency:'EUR',
 jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
 status:'preliminary_estimate',
 cost_basis:{estimate_stage:'early_concept',price_date:'2026-12-23',area_basis_m2:180,area_basis_status:'client_provided',cost_region:'Synthetic test region',tax_treatment:'not_assessed',source_refs:[],assumptions:['Synthetic fixture only'],exclusions:['Land purchase excluded']},
 capital_costs:[{category:'foundations',description:'Illustrative allowance only',status:'allowance',evidence:[],assumptions:['No geotechnical report yet']},{category:'surveys_and_investigations',description:'Survey and geotechnical investigations',status:'unknown',evidence:[],assumptions:[]}],
 operational_costs:[{category:'heating',period:'annual',status:'unknown',evidence:[]}],
 replacement_cycles:[{element:'Roof covering',status:'unknown',evidence:[]}],
 scenarios:[{scenario_id:'A',title:'Baseline',description:'No verified cost totals.',status:'illustrative',assumptions:['Synthetic only'],advantages:[],tradeoffs:['Needs quantities and quotes']}],
 lifecycle_summary:{analysis_period_years:30,discount_rate_status:'not_set',inflation_basis:'not_modelled',status:'not_calculated',included_categories:['initial_construction','energy','maintenance','replacement']},
 client_summary:{estimate_reliability:'illustrative_only',what_is_included:['Concept allowances only'],what_is_excluded:['Financing and land'],key_cost_drivers:['Structure and envelope'],next_steps:['Obtain quantities and dated regional quotes'],disclaimer:'Not a quotation or guaranteed project cost.'},
 open_questions:['Confirm scope and area basis.'],
 professional_review:{required_before_budget_commitment:true,decision:'not_reviewed',reviewer_roles:['Cost consultant']},
 limitations:['Synthetic fixture; no real cost data.']
};
test('accepts a transparent staged budget and lifecycle record',()=>{assert.equal(validate(sample),true,JSON.stringify(validate.errors,null,2));});
test('keeps unknown rates distinct from zero-cost items',()=>{const p=structuredClone(sample);assert.equal(p.capital_costs[1].status,'unknown');assert.equal(p.capital_costs[1].amount,undefined);assert.equal(validate(p),true);});
test('rejects invalid currency codes',()=>{const p=structuredClone(sample);p.currency='EURO';assert.equal(validate(p),false);});
test('rejects negative cost amounts',()=>{const p=structuredClone(sample);p.capital_costs[0].amount=-1;assert.equal(validate(p),false);});
test('requires a declared whole-life analysis basis',()=>{const p=structuredClone(sample);delete p.lifecycle_summary.analysis_period_years;assert.equal(validate(p),false);});
test('requires professional review before budget commitment',()=>{const p=structuredClone(sample);p.professional_review.required_before_budget_commitment=false;assert.equal(validate(p),false);});
