# MDR v1.4 migration prototype

This folder contains a **non-destructive, pure migration prototype**. It does not import into the live app, write to localStorage, contact external services, or overwrite source data.

## Run tests

Requires Node.js 18+:

\`\`\`bash
node --test migration/mdr-v14-to-v1.test.js
\`\`\`

## Use

\`\`\`js
const { migrateV14 } = require('./migration/mdr-v14-to-v1');
const canonical = migrateV14(JSON.parse(exportedJson));
\`\`\`

Input may be either a raw legacy state object or the export wrapper \`{ version: '1.4', state: {...} }\`.

## Safety properties

- Input is deep-cloned and never mutated.
- Original input is retained under \`legacy.mdrBrief\`.
- Conflicting duplicate address values are surfaced in \`migration_report.address_conflicts\`.
- Existing manual “reviewed” status maps to \`manually_reviewed\`, not official verification.
- Existing checkbox values are retained as checklist flags, not interpreted as proof of compliance.
- No localStorage writes or application integration occur.
- This is a first migration slice. Full schema validation and anonymized real-export round-trip are still release gates.
