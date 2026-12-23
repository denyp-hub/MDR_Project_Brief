'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { migrateV14 } = require('./mdr-v14-to-v1');

test('maps address, site geometry and preserves source object exactly', () => {
  const input = {
    version:'1.4',
    fields:{site0:'Deutschland',site1:'Bayern',site2:'85598',site3:'Vaterstetten',site4:'Vaterstetten',site5:'Hauptstraße',site6:'12',site7:'Gemarkung A',site8:'Flurstück 42',site9:'800',site10:'B-Plan X',site11:'3 m',house0:'Einfamilienhaus',tga0:'Wärmepumpe'},
    address:{country:'Deutschland',state:'Bayern',postcode:'85598',city:'Vaterstetten',municipality:'Vaterstetten',street:'Hauptstraße',number:'12'},
    plan:{w:20,h:40,n:3,s:4,e:5,l:6,hw:10,hh:12,gw:6,gh:7},
    geo:{lat:48.1,lon:11.7},
    rooms:[['EG','Wohnen',35],['OG','Schlafen',18]],
    roomLevels:{KG:false,EG:true,OG:true,DG:false},
    unknownFutureField:{keep:true}
  };
  const before = JSON.stringify(input);
  const out = migrateV14(input);
  assert.equal(out.site.address.postal_code,'85598');
  assert.equal(out.site.cadastral.parcel_id,'Flurstück 42');
  assert.equal(out.site.geometry.inputs.plot_width_m,20);
  assert.equal(out.site.location.status,'geocoded_unverified');
  assert.equal(out.raumprogramm.rooms.length,2);
  assert.equal(out.legacy.mdrBrief.unknownFutureField.keep,true);
  assert.equal(JSON.stringify(input),before,'input must not be mutated');
});

test('records address conflicts instead of silently losing either value', () => {
  const out = migrateV14({fields:{site5:'Neue Straße'},address:{street:'Alte Straße'}});
  assert.equal(out.site.address.street,'Neue Straße');
  assert.equal(out.migration_report.address_conflicts.length,1);
  assert.equal(out.migration_report.address_conflicts[0].alternate_value,'Alte Straße');
});

test('maps reviewed planning status to manual review, never official verification', () => {
  const out = migrateV14({rules:{GRZ:{value:'0.4',source:'B-Plan',date:'2026-01-01',status:'reviewed'}}});
  assert.equal(out.context.planning.grz.status,'manually_reviewed');
});

test('maps client, fire checklist, standards, budget and HOAI without claiming compliance', () => {
  const out = migrateV14({
    client:{name:'Test',profession:'Architect',hobbies:'Music',workplaceAtHome:'Ja',household:'2 adults'},
    safety:{fireConcept:true,escapePrimary:false,evacNotes:'Note'},
    standardChecks:{Deutschland_0:true},
    costs:{300:120000},
    hoai:{1:true,2:false},
    fields:{budget0:'500000',budget1:'10',services1:['Grundrisse']}
  });
  assert.equal(out.client.profession,'Architect');
  assert.equal(out.client.activities[0],'Music');
  assert.equal(out.requirements.find(x=>x.category==='work_from_home').value,'Ja');
  assert.equal(out.building_services.fire_safety.legacy_checklist.fireConcept,true);
  assert.equal(out.context.regulatory_review.references[0].reference_id,null);
  assert.equal(out.budget.cost_groups[0].currency,'EUR');
  assert.deepEqual(out.services.requested_scope,['1']);
  assert.deepEqual(out.services.deliverables,['Grundrisse']);
});

test('rejects invalid input and accepts export wrapper', () => {
  assert.throws(()=>migrateV14(null),TypeError);
  const out=migrateV14({version:'1.4',state:{fields:{site2:'12345'}}});
  assert.equal(out.site.address.postal_code,'12345');
  assert.equal(out.source_format,'1.4');
});


test('normalizes numeric strings and decimal commas without changing legacy snapshot', () => {
  const input = {
    fields:{site9:'800,5'},
    plan:{w:'20,25',h:'40',n:'3.5'},
    rooms:[['EG','Living', '24,75']]
  };
  const out = migrateV14(input);
  assert.equal(out.site.area.value,800.5);
  assert.equal(out.site.geometry.inputs.plot_width_m,20.25);
  assert.equal(out.site.geometry.inputs.plot_depth_m,40);
  assert.equal(out.raumprogramm.rooms[0].area,24.75);
  assert.equal(out.legacy.mdrBrief.fields.site9,'800,5');
});

test('does not turn malformed or negative numeric values into zero', () => {
  const out = migrateV14({
    fields:{site9:'unknown'},
    plan:{w:'not a number',n:'-2'},
    rooms:[['EG','Living','NaN']]
  });
  assert.equal(out.site.area.value,undefined);
  assert.equal(out.site.geometry.inputs.plot_width_m,undefined);
  assert.equal(out.site.geometry.inputs.setback_north_m,undefined);
  assert.equal(out.raumprogramm.rooms[0].area,undefined);
  assert.equal(out.migration_report.warnings.length,4);
  assert.equal(out.legacy.mdrBrief.fields.site9,'unknown');
});

test('activities are emitted in the canonical string-array format', () => {
  const out=migrateV14({client:{hobbies:'Cycling',sports:'Swimming'}});
  assert.deepEqual(out.client.activities,['Cycling','Swimming']);
});


test('normalizes historical Grundstück field layouts like the live v1.4 loader', () => {
  const out = migrateV14({
    fields:{
      site0:'Deutschland',site1:'Bayern',site2:'85598',site3:'Vaterstetten',
      site4:'Karl-Böhm-Straße',site5:'164',site6:'Gemarkung X',
      site7:'Flurstück 18',site8:'856',site9:'B-Plan geprüft',site10:'3 m'
    },
    address:{country:'Deutschland',state:'Bayern',postcode:'85598',city:'Vaterstetten',street:'Karl-Böhm-Straße',number:'164'}
  });
  assert.equal(out.site.address.locality,'Vaterstetten');
  assert.equal(out.site.address.street,'Karl-Böhm-Straße');
  assert.equal(out.site.address.house_number,'164');
  assert.equal(out.site.cadastral.district,'Gemarkung X');
  assert.equal(out.site.cadastral.parcel_id,'Flurstück 18');
  assert.equal(out.site.area.value,856);
  assert.equal(out.legacy.mdrBrief.fields.site4,'Karl-Böhm-Straße');
});
