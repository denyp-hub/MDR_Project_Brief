'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Ajv2020=require('ajv/dist/2020');
const schema=require('../schemas/mdr-moisture-health-1.0.schema.json');
const validate=new Ajv2020({allErrors:true,strict:false,validateFormats:false}).compile(schema);
const sample={
 module_version:'1.0.0',project_ref:'SYNTH-001',building_ref:'BUILDING-SYNTH-01',
 jurisdiction:{country:'Deutschland',region:'Bayern',municipality:'Beispielstadt'},
 building_status:'new_build',assessment_status:'screening',
 site_inputs:{site_investigation_ref:'SITE-SYNTH-01',ground_moisture_status:'unknown',groundwater_status:'unknown',capillary_rise_potential:'unknown',evidence:[]},
 moisture_sources:[{mechanism:'capillary_rising_damp',status:'not_assessed',locations:['foundation-wall interface'],evidence:[]},{mechanism:'surface_condensation',status:'not_assessed',locations:['north-facing room corner'],evidence:[]}],
 envelope_review:{status:'preliminary_review',assemblies:[{assembly_ref:'WALL-SYNTH-01',type:'external_wall',status:'concept_only',layers:[{role:'insulation',material_status:'proposed',thickness_mm:120,capillary_control_role:'not yet assessed'}],evidence:[]}],interfaces:[{interface_type:'plinth_facade',status:'detail_required',risk_note:'Check continuity of moisture protection.',responsible_role:'Building physicist'}],airtightness_strategy:'concept_defined',ventilation_concept:'requires_design',ventilation_evidence:[]},
 indoor_environment:{status:'not_measured',observations:[],ventilation_information:[],occupancy_and_moisture_load_notes:[]},
 findings:[{topic:'synthetic screening example',statement:'No real site conclusion; evidence required.',status:'requires_diagnostics',evidence:[]}],
 risk_assessments:[{risk_type:'mould_growth',status:'requires_investigation',basis:['No hygrothermal assessment yet.'],evidence:[],review_status:'specialist_review_required'}],
 design_measures:[{measure_type:'capillary_break',status:'considered',design_intent:'Coordinate continuous capillary protection at ground-contact interfaces.',review_status:'requires_specialist_review',evidence:[]}],
 client_summary:{plain_language_status:'potential_risk_needs_checking',what_is_known:['Project data is incomplete.'],what_needs_checking:['Ground moisture and critical wall junctions.'],why_it_matters:['Prevent moisture damage and mould.'],next_steps:['Obtain site evidence and building-physics review.'],cost_and_timing_note:'No verified quotation or programme available.'},
 open_questions:['Confirm site investigation results.'],
 professional_review:{required_before_final_moisture_design:true,required_before_remediation_specification:true,decision:'incomplete',reviewer_roles:['Building physicist']},
 limitations:['Synthetic fixture only; not a diagnosis or design recommendation.']
};
test('accepts evidence-aware moisture and mould assessment',()=>{assert.equal(validate(sample),true,JSON.stringify(validate.errors,null,2));});
test('distinguishes capillary rising damp from surface condensation',()=>{const p=structuredClone(sample);assert.notEqual(p.moisture_sources[0].mechanism,p.moisture_sources[1].mechanism);assert.equal(validate(p),true);});
test('rejects unsupported indoor relative humidity values',()=>{const p=structuredClone(sample);p.indoor_environment.observations.push({location_ref:'ROOM-01',period_status:'single_observation',relative_humidity_percent:140,evidence:[]});assert.equal(validate(p),false);});
test('requires cause confidence and evidence states rather than a binary mould checkbox',()=>{const p=structuredClone(sample);p.findings[0].status='cause_confirmed';assert.equal(validate(p),true);p.findings[0].evidence=[{kind:'visual_inspection',reference:'photo-01',status:'unverified'}];assert.equal(validate(p),true);});
test('requires professional review before final design and remediation',()=>{const p=structuredClone(sample);p.professional_review.required_before_final_moisture_design=false;assert.equal(validate(p),false);});
test('rejects unknown moisture mechanism labels',()=>{const p=structuredClone(sample);p.moisture_sources[0].mechanism='bad_assumption';assert.equal(validate(p),false);});
