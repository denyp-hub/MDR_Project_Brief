'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020');
const projectSchema = require('../schemas/mdr-project-1.0.schema.json');
const exchangeSchema = require('../schemas/mdr-data-exchange-1.0.schema.json');
const urbanSchema = require('../schemas/mdr-urban-context-1.0.schema.json');
const urbanSchema = require('../schemas/mdr-urban-context-1.0.schema.json');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','v1.4-synthetic-project.json'),'utf8'));
const { migrateV14 } = require('./mdr-v14-to-v1');
function validator(){ const ajv=new Ajv2020({allErrors:true,strict:false,validateFormats:false}); ajv.addSchema(projectSchema); ajv.addSchema(urbanSchema); return ajv.compile(exchangeSchema); }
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
