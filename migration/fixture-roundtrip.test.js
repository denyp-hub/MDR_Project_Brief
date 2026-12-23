'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { migrateV14 } = require('./mdr-v14-to-v1');

const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','v1.4-synthetic-project.json'),'utf8'));

test('synthetic project fixture migrates representative project data', () => {
  const out = migrateV14(fixture);
  assert.equal(out.site.address.street,'Karl-Böhm-Straße');
  assert.equal(out.site.address.postal_code,'85598');
  assert.equal(out.site.area.value,856);
  assert.equal(out.site.geometry.inputs.plot_width_m,23);
  assert.equal(out.client.profession,'Ingenieur');
  assert.equal(out.raumprogramm.rooms.length,4);
  assert.equal(out.building_services.automation.protocol,'KNX');
  assert.equal(out.building_services.fire_safety.legacy_checklist.fireConcept,true);
  assert.equal(out.budget.target_amount,'650000');
  assert.deepEqual(out.services.requested_scope,['1','2','LPH 1','LPH 2']);
});

test('legacy export round-trip snapshot is byte-for-byte JSON equivalent', () => {
  const out = migrateV14(fixture);
  const restored = out.legacy.mdrBrief;
  assert.deepEqual(restored,fixture);
  assert.equal(JSON.stringify(restored),JSON.stringify(fixture));
});

test('migration remains deterministic for same source fixture', () => {
  const first = migrateV14(fixture);
  const second = migrateV14(fixture);
  assert.deepEqual(first,second);
});

test('source fixture is never mutated', () => {
  const before = JSON.stringify(fixture);
  migrateV14(fixture);
  assert.equal(JSON.stringify(fixture),before);
});
