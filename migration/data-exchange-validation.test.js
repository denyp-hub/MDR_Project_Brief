'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020');
const projectSchema = require('../schemas/mdr-project-1.0.schema.json');
const exchangeSchema = require('../schemas/mdr-data-exchange-1.0.schema.json');
const urbanSchema = require('../schemas/mdr-urban-context-1.0.schema.json');
const conceptSchema = require('../schemas/mdr-architectural-concept-1.0.schema.json');
const raumprogrammSchema = require('../schemas/mdr-raumprogramm-1.0.schema.json');
const engineeringSchema = require('../schemas/mdr-design-engineering-1.0.schema.json');
const investigationsSchema = require('../schemas/mdr-site-investigations-1.0.schema.json');
const moistureHealthSchema = require('../schemas/mdr-moisture-health-1.0.schema.json');
const budgetLifecycleSchema = require('../schemas/mdr-budget-lifecycle-1.0.schema.json');
const projectLifecycleSchema = require('../schemas/mdr-project-lifecycle-1.0.schema.json');
const projectManagerSchema = require('../schemas/mdr-project-manager-1.0.schema.json');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','v1.4-synthetic-project.json'),'utf8'));
const { migrateV14 } = require('./mdr-v14-to-v1');
function validator(){ const ajv=new Ajv2020({allErrors:true,strict:false,validateFormats:false}); ajv.addSchema(projectSchema); ajv.addSchema(urbanSchema); ajv.addSchema(conceptSchema); ajv.addSchema(raumprogrammSchema); ajv.addSchema(engineeringSchema); ajv.addSchema(investigationsSchema); ajv.addSchema(moistureHealthSchema); ajv.addSchema(budgetLifecycleSchema); ajv.addSchema(projectLifecycleSchema); ajv.addSchema(projectManagerSchema); return ajv.compile(exchangeSchema); }
function packageFor(project){ return {exchange_version:'1.0.0',package_id:'mdr-pkg-synthetic-0001',created_at:'2026-12-23T12:00:00Z',producer:{id:'mdr-project-brief',version:'1.4.0'},consumer:{id:'mdr-intelligence-engine',version:'1.0.0'},payload:{media_type:'application/vnd.mdr.project+json',schema_uri:'https://denyp-hub.github.io/MDR_Project_Brief/schemas/mdr-project-1.0.schema.json',project},transfer_policy:{mode:'copy',source_is_immutable:true,requires_recipient_validation:true,contains_legacy_snapshot:true,excluded_paths:[],notes:['Synthetic CI fixture only']}}; }
test('Data Exchange 1.0 envelope accepts a migrated canonical project',()=>{ const project=migrateV14(fixture); const validate=validator(); const pack=packageFor(project); assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2)); });
test('Data Exchange rejects unsupported major versions and mutable source policy',()=>{ const project=migrateV14(fixture); const validate=validator(); const badVersion=packageFor(project); badVersion.exchange_version='2.0.0'; assert.equal(validate(badVersion),false); const mutable=packageFor(project); mutable.transfer_policy.source_is_immutable=false; assert.equal(validate(mutable),false); });
test('reviewed projection must explicitly identify excluded fields',()=>{ const project=migrateV14(fixture); const validate=validator(); const pack=packageFor(project); pack.transfer_policy.mode='reviewed_projection'; pack.transfer_policy.excluded_paths=['client.display_name','household']; assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2)); });
test('exchange validation never mutates canonical project payload',()=>{ const project=migrateV14(fixture); const before=JSON.stringify(project); validator()(packageFor(project)); assert.equal(JSON.stringify(project),before); });
test('Data Exchange can carry a separately validated Urban Context assessment',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.urban_context={
  analysis_version:'1.0.0',project_ref:'SYNTH-001',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
  site_ref:'PARCEL-SYNTH-01',status:'requires_review',
  context:{character:'suburban',observations:[]},
  constraints:[{topic:'GRZ',statement:'No verified value available.',status:'unknown',jurisdiction_level:'municipal',evidence:[]}],
  design_implications:[{design_topic:'Massing',implication:'Study alternatives after survey.',basis:['site dimensions pending'],certainty:'exploratory'}],
  open_questions:['Obtain current planning documents.']
 };
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
});

test('Data Exchange carries an evidence-aware Urban Context assessment',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.urban_context={
  analysis_version:'1.0.0',project_ref:'SYNTH-001',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
  site_ref:'PARCEL-SYNTH-01',status:'requires_review',
  context:{character:'suburban',observations:[{topic:'Street character',description:'Synthetic fixture; verify on site.',source_type:'user_input',confidence:'not_assessed',evidence:[]}]},
  constraints:[{topic:'GRZ',statement:'No verified value available.',status:'unknown',jurisdiction_level:'municipal',evidence:[]}],
  design_implications:[{design_topic:'Massing',implication:'Study alternatives after survey.',basis:['parcel dimensions pending'],certainty:'exploratory'}],
  open_questions:['Obtain official planning documents.']
 };
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
});


test('Data Exchange carries architect-reviewable concept alternatives without modifying the source project',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.architectural_concept={
  concept_version:'1.0.0',project_ref:'SYNTH-001',context_analysis_ref:'CTX-SYNTH-001',client_brief_ref:'BRIEF-SYNTH-001',status:'exploratory',
  alternatives:[
   {id:'A',title:'Garden-oriented compact house',design_intent:'Respond to family routines and site character.',massing:'Compact volume with stepped garden relationship.',storey_strategy:'Study one and two-storey arrangements; verify applicable limits.',roof_strategy:'Compare roof forms subject to local rules.',access_and_movement:'Separate pedestrian arrival and vehicle access; verify emergency access.',outdoor_space:'Create a sheltered private garden zone.',privacy_daylight:'Balance daylight and overlooking.',material_language:'Use durable materials informed by local context.',adaptability:'Provide a flexible room for future household change.',client_need_links:['family daily routines'],context_basis:['site orientation to be verified'],tradeoffs:['Compact footprint may increase building depth.'],certainty:'needs_architect_review'},
   {id:'B',title:'Courtyard house',design_intent:'Create protected outdoor space.',massing:'Perimeter arrangement around courtyard.',storey_strategy:'Study one and two-storey arrangements; verify applicable limits.',roof_strategy:'Compare roof forms subject to local rules.',access_and_movement:'Clarify arrival and emergency access.',outdoor_space:'Create an enclosed courtyard.',privacy_daylight:'Balance courtyard privacy with daylight.',material_language:'Use durable materials informed by local context.',adaptability:'Allow flexible room use.',client_need_links:['family daily routines'],context_basis:['site geometry to be verified'],tradeoffs:['Courtyard may increase envelope area.'],certainty:'needs_architect_review'}
  ],
  comparison:[{criterion:'Privacy',alternative_values:{A:'Private garden edge',B:'Protected courtyard'}}],
  architect_review:{required_before_design_freeze:true,decision:'not_reviewed'},
  limitations:['Synthetic fixture only; no planning compliance determination.']
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries multi-level Raumprogramm with stable room and level references',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.raumprogramm={
  raumprogramm_version:'1.0.0',project_ref:'SYNTH-001',client_brief_ref:'BRIEF-SYNTH-001',concept_ref:'CONCEPT-SYNTH-001',status:'generated',building_use:'single_family_residential',
  levels:[{id:'L1',code:'GROUND',name:'Erdgeschoss',sequence:1,enabled:true},{id:'L2',code:'UPPER',name:'Obergeschoss',sequence:2,enabled:true}],
  rooms:[{id:'R1',level_id:'L1',room_type:'living_dining',name:'Wohnen / Essen',function:'Shared family area.',quantity:1,area_status:'unspecified',requirement_links:['REQ-SHARED'],source:'derived_from_lifestyle',review_status:'proposed'}],
  relationships:[],area_summary:{unit:'m2',status:'not_calculated',by_level:[{level_id:'L1',planned_area:0}]},open_questions:['Confirm room area target.'],architect_review:{required_before_design_freeze:true,decision:'not_reviewed'},
  limitations:['Synthetic fixture only; no code compliance determination.']
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries Design and Engineering coordination with source project immutable',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.design_engineering={
  engineering_version:'1.0.0',project_ref:'SYNTH-001',concept_ref:'CONCEPT-SYNTH-001',raumprogramm_ref:'ROOMS-SYNTH-001',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},status:'requires_review',
  design_basis:{building_use:'single_family_residential',structural_strategy:'masonry',climate_data_status:'unknown',source_refs:[],assumptions:['Synthetic test only']},
  systems:[{id:'SYS-WALL-01',category:'external_wall',selection_status:'selected_for_study',system_name:'Masonry wall concept',components:[{name:'Masonry unit',role:'load-bearing layer'}],parameters:[{name:'Overall thickness',status:'unknown',evidence:[]}],performance_targets:[],review_status:'not_reviewed',source_refs:[],notes:[]}],
  interfaces:[],safety_accessibility:[{topic:'fire_service_access',scope:'site',status:'requires_specialist_review',responsible_review:'Fire safety planner',evidence:[],notes:[]}],
  energy_lifecycle:{status:'unknown',topics:['thermal_envelope'],notes:[]},open_questions:['Obtain geotechnical report.'],
  professional_review:{required_before_construction_documentation:true,decision:'not_reviewed',reviewer_roles:['Architect','Structural engineer']},
  limitations:['Synthetic fixture only; no engineering compliance determination.']
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries geodetic and geotechnical investigation records without mutating source project',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.site_investigations={
  investigation_version:'1.0.0',project_ref:'SYNTH-001',site_ref:'SITE-SYNTH-01',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},status:'review_required',
  survey:{status:'report_received',coordinate_reference_status:'official_reference_confirmed',units:'m',boundary_status:'boundary_surveyed',deliverables:[{type:'topographic_survey',status:'received',reference:'SYNTH-SURVEY'}],features:['property_boundaries','topographic_levels'],measurements:[]},
  ground_conditions:{status:'report_pending',investigation_methods:['boreholes'],findings:[],topics:['soil_layers'],foundation_recommendations:[],limitations:['Await report review.']},
  water_conditions:{status:'not_assessed',findings:[],topics:[]},
  environmental_conditions:{status:'not_assessed',findings:[],topics:[]},
  utilities_and_existing_assets:{status:'records_requested',assets:[]},
  design_inputs:[{topic:'foundation_type_and_level',value_status:'unknown',design_consequence:'Do not select foundation before geotechnical review.'}],
  open_questions:['Obtain geotechnical report.'],
  professional_review:{required_before_foundation_design:true,required_before_construction_documentation:true,decision:'incomplete',reviewer_roles:['Surveyor','Geotechnical engineer']},
  limitations:['Synthetic fixture only; not a design basis.'],
  request_packages:[{id:'REQ-GEO-EXCHANGE-001',discipline:'geodetic_survey',status:'ready_for_issue',purpose:'Prepare the survey basis for synthetic concept studies.',scope_items:['Survey parcel features and terrain levels.'],site_information_status:'partial',technical_basis_status:'jurisdiction_review_required',technical_basis_refs:[],deliverables:['Topographic survey plan with coordinate and height references.'],provider_requirements:['Qualified surveyor'],provider_questions:['Confirm suitable survey control and accuracy.'],exclusions:['No legal boundary determination unless commissioned.'],commercial_status:'not_requested'}]
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries Building Health and Moisture assessment with provenance and review gates',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.building_health_moisture={
  module_version:'1.0.0',project_ref:'SYNTH-001',building_ref:'BUILDING-SYNTH-01',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
  building_status:'new_build',assessment_status:'screening',
  site_inputs:{site_investigation_ref:'SITE-SYNTH-01',ground_moisture_status:'unknown',groundwater_status:'unknown',capillary_rise_potential:'unknown',evidence:[]},
  moisture_sources:[{mechanism:'capillary_rising_damp',status:'not_assessed',locations:['foundation-wall interface'],evidence:[]}],
  envelope_review:{status:'preliminary_review',assemblies:[],interfaces:[{interface_type:'plinth_facade',status:'detail_required',risk_note:'Synthetic review item.'}],airtightness_strategy:'not_defined',ventilation_concept:'requires_design',ventilation_evidence:[]},
  indoor_environment:{status:'not_measured',observations:[]},
  findings:[],risk_assessments:[{risk_type:'mould_growth',status:'requires_investigation',basis:['No calculation available.'],evidence:[],review_status:'specialist_review_required'}],
  design_measures:[],client_summary:{plain_language_status:'potential_risk_needs_checking',what_is_known:['Synthetic test only.'],what_needs_checking:['Moisture concept.'],why_it_matters:['Avoid moisture damage.'],next_steps:['Obtain professional review.']},
  open_questions:['Confirm moisture concept.'],
  professional_review:{required_before_final_moisture_design:true,required_before_remediation_specification:true,decision:'incomplete',reviewer_roles:['Building physicist']},
  limitations:['Synthetic fixture only; no real building assessment.']
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries Budget and Lifecycle Intelligence with transparent estimate maturity',()=>{
 const project=migrateV14(fixture);
 const pack=packageFor(project);
 pack.payload.budget_lifecycle={
  module_version:'1.0.0',project_ref:'SYNTH-001',currency:'EUR',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
  status:'preliminary_estimate',
  cost_basis:{estimate_stage:'early_concept',price_date:'2026-12-23',area_basis_m2:180,area_basis_status:'client_provided',tax_treatment:'not_assessed',source_refs:[],assumptions:['Synthetic fixture only']},
  capital_costs:[{category:'foundations',description:'Illustrative only',status:'allowance',evidence:[],assumptions:['Geotechnical data pending']}],
  operational_costs:[{category:'heating',period:'annual',status:'unknown',evidence:[]}],
  replacement_cycles:[{element:'Roof covering',status:'unknown',evidence:[]}],
  scenarios:[{scenario_id:'A',title:'Baseline',description:'No verified totals.',status:'illustrative',assumptions:['Synthetic only']}],
  lifecycle_summary:{analysis_period_years:30,discount_rate_status:'not_set',inflation_basis:'not_modelled',status:'not_calculated',included_categories:['initial_construction','energy','maintenance']},
  client_summary:{estimate_reliability:'illustrative_only',what_is_included:['Concept allowances'],what_is_excluded:['Financing'],key_cost_drivers:['Structure'],next_steps:['Obtain quantities and dated quotes']},
  open_questions:['Confirm cost scope.'],
  professional_review:{required_before_budget_commitment:true,decision:'not_reviewed',reviewer_roles:['Cost consultant']},
  limitations:['Synthetic fixture only; not a quote.']
 };
 const before=JSON.stringify(project);
 const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));
 assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries the full project lifecycle with permit, tender, construction and handover controls',()=>{
 const project=migrateV14(fixture);const pack=packageFor(project);
 pack.payload.project_lifecycle={
  module_version:'1.0.0',project_ref:'SYNTH-001',
  jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
  project_stage:'permit_design',
  phases:[{phase_id:'permit_design_submission',title:'Genehmigungsplanung',status:'in_progress',tasks:[{task_id:'BA-01',title:'Prepare permit package',status:'in_progress'}],deliverables:[{document_type:'permit_set',title:'Synthetic permit package',status:'draft'}]}],
  permit_register:[{permit_type:'building_permit_bauantrag',authority:'Competent local authority',status:'preparation',evidence:[]}],
  tender_packages:[{package_id:'LOT-01',title:'Shell construction',procurement_status:'planned',scope:['Synthetic scope'],bids:[]}],
  construction_records:[],
  handover:{status:'not_started',acceptance_records:[],defect_register:[],required_documents:[]},
  operation:{status:'not_started',asset_register:[],maintenance_plan:[]},
  client_summary:{current_stage:'Permit preparation',completed:[],next_decisions:['Confirm documents'],open_items:['Authority checklist']},
  professional_controls:{responsible_professional_required:true,statutory_submissions_by_authorized_party:true,contract_award_requires_human_approval:true,acceptance_requires_human_signoff:true},
  limitations:['Synthetic fixture only; not a legal submission or construction certification.']
 };
 const before=JSON.stringify(project);const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));assert.equal(JSON.stringify(project),before);
});


test('Data Exchange carries MDR Project Manager control records without duplicating source modules',()=>{
 const project=migrateV14(fixture);const pack=packageFor(project);
 pack.payload.project_manager={
  module_version:'1.0.0',project_ref:'SYNTH-001',project_status:'active',project_stage:'concept',
  baseline:{baseline_id:'BL-001',revision:'A',created_at:'2026-12-23T09:00:00Z',status:'approved',scope_summary:'Synthetic baseline'},
  milestones:[{milestone_id:'M-01',title:'Concept approval',status:'planned',planned_date:'2027-02-01'}],
  workstreams:[{workstream_id:'WS-01',title:'Architecture',status:'in_progress',owner_role:'Architect',linked_module:'mdr-architectural-concept',linked_refs:['CONCEPT-01']}],
  tasks:[{task_id:'T-01',title:'Review site constraints',status:'open',priority:'high',owner_role:'Architect',created_at:'2026-12-23T09:00:00Z'}],
  responsibility_matrix:[{deliverable_ref:'CONCEPT-01',responsible_roles:['Architect']}],
  decisions:[{decision_id:'D-01',title:'Select concept',status:'open',decision_owner_role:'Client',created_at:'2026-12-23T09:00:00Z'}],
  risks:[{risk_id:'R-01',title:'Survey pending',status:'identified',probability:'possible',impact:'major',owner_role:'Project manager',response:'Obtain survey'}],
  issues:[],change_register:[],document_register:[],communications:[],
  dashboard:{last_updated:'2026-12-23T09:00:00Z',overall_health:'not_assessed',next_actions:['Confirm survey'],blocked_items:[],overdue_items:[],open_decisions:['D-01']},
  governance:{human_approval_required:true,baseline_changes_require_approval:true,statutory_and_contractual_actions_require_authorized_party:true,audit_trail_required:true},
  limitations:['Synthetic fixture only.']
 };
 const before=JSON.stringify(project);const validate=validator();
 assert.equal(validate(pack),true,JSON.stringify(validate.errors,null,2));assert.equal(JSON.stringify(project),before);
});
