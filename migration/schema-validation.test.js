'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Ajv2020 = require('ajv/dist/2020');
const schema = require('../schemas/mdr-project-1.0.schema.json');
const { migrateV14 } = require('./mdr-v14-to-v1');

test('migration output validates against canonical JSON Schema 1.0.0', () => {
  const ajv = new Ajv2020({ allErrors: true, strict: false, validateFormats: false });
  const validate = ajv.compile(schema);
  const migrated = migrateV14({
    version:'1.4',
    state:{
      fields:{site0:'Deutschland',site1:'Bayern',site2:'80331',site3:'München',site4:'München',site9:'420',house0:'Einfamilienhaus',hobbies:'Radfahren'},
      rooms:[['EG','Wohnen','32,5']],
      roomLevels:{EG:true,OG:false,KG:false,DG:false}
    }
  });
  const valid = validate(migrated);
  assert.equal(valid, true, JSON.stringify(validate.errors, null, 2));
});
