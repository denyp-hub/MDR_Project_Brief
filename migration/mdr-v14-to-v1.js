'use strict';

/**
 * MDR v1.4 -> canonical v1.0 migration.
 * Pure and non-destructive: never writes localStorage, never mutates input.
 * CommonJS export so it can be tested with Node's built-in test runner.
 */
function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}
function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function hasValue(value) {
  return value !== undefined && value !== null && value !== '';
}
function numericValue(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return null;
  const normalized = value.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}
function stableId(prefix, index) {
  return prefix + '-' + String(index + 1).padStart(4, '0');
}
function pick(obj, key) {
  return isObject(obj) && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined;
}
function asRecord(value) {
  return isObject(value) ? clone(value) : {};
}
function addRequirement(list, id, category, value, sourceKey) {
  if (!hasValue(value)) return;
  list.push({ id, type: 'client_preference', category, value: clone(value), status: 'stated_by_client', source_key: sourceKey });
}
function mapStatus(status) {
  return ({ unknown: 'unknown', pending: 'requires_review', reviewed: 'manually_reviewed' })[status] || 'unknown';
}
function migrateV14(input, options = {}) {
  if (!isObject(input)) throw new TypeError('Expected an MDR v1.4 JSON object.');
  const raw = clone(input);
  const wrapped = isObject(raw.state) && (raw.version !== undefined || raw.schema_version !== undefined);
  const old = wrapped ? raw.state : raw;
  const fields = asRecord(old.fields);
  const address = asRecord(old.address);
  // Mirror the legacy loader's two known historical Grundstück layouts.
  // Keep the original raw payload untouched under legacy.mdrBrief.
  const legacySite4 = String(fields.site4 || '').toLowerCase();
  if (legacySite4.includes('straße') || legacySite4.includes('str.')) {
    fields.site0 = fields.site0 || 'Deutschland';
    fields.site1 = fields.site1 || 'Bayern';
    fields.site2 = fields.site2 || address.postcode || '';
    fields.site3 = fields.site3 || address.city || '';
    fields.site4 = fields.site3 || address.city || '';
    fields.site5 = fields.site4 === fields.site3 ? String(old.fields.site4 || '') : String(old.fields.site4 || '');
    fields.site6 = old.fields.site5 || '';
    fields.site7 = old.fields.site6 || '';
    fields.site8 = old.fields.site7 || '';
    fields.site9 = old.fields.site8 || '';
    fields.site10 = old.fields.site9 || '';
    fields.site11 = old.fields.site10 || '';
  } else if (fields.site0 === 'Bayern' || String(fields.site1 || '').toLowerCase().includes('straße')) {
    const original = asRecord(old.fields);
    fields.site0 = 'Deutschland';
    fields.site1 = 'Bayern';
    fields.site2 = original.site9 || address.postcode || '';
    fields.site3 = original.site3 || address.city || '';
    fields.site4 = fields.site3;
    fields.site5 = address.street || '';
    fields.site6 = address.number || '';
    fields.site9 = original.site6 || '';
    fields.site10 = '';
  }
  const clientOld = asRecord(old.client);
  const requirements = [];
  const conflicts = [];
  const evidence = [];
  const decisions = [];
  const warnings = [];

  const fieldAddress = {
    country: pick(fields, 'site0'), region: pick(fields, 'site1'), postal_code: pick(fields, 'site2'),
    locality: pick(fields, 'site3'), municipality: pick(fields, 'site4'), street: pick(fields, 'site5'),
    house_number: pick(fields, 'site6')
  };
  const addressMap = {
    country: address.country, region: address.state, postal_code: address.postcode,
    locality: address.city, municipality: address.municipality, street: address.street,
    house_number: address.number
  };
  const canonicalAddress = {};
  for (const key of Object.keys(fieldAddress)) {
    const fromFields = fieldAddress[key], fromAddress = addressMap[key];
    if (hasValue(fromFields)) canonicalAddress[key] = clone(fromFields);
    else if (hasValue(fromAddress)) canonicalAddress[key] = clone(fromAddress);
    if (hasValue(fromFields) && hasValue(fromAddress) && String(fromFields).trim() !== String(fromAddress).trim()) {
      conflicts.push({
        id: 'address-' + key, path: 'site.address.' + key,
        preferred_source: 'state.fields', preferred_value: clone(fromFields),
        alternate_source: 'state.address', alternate_value: clone(fromAddress),
        status: 'requires_manual_review'
      });
    }
  }

  const site = {
    address: canonicalAddress,
    cadastral: {},
    area: {},
    planning_plan: {},
    constraints: {},
    geometry: { inputs: {}, origin: 'user_input', status: 'preliminary' },
    location: {}
  };
  for (const [legacy, target] of [['site7','district'],['site8','parcel_id']]) {
    if (hasValue(fields[legacy])) site.cadastral[target] = clone(fields[legacy]);
  }
  if (hasValue(fields.site9)) {
    const areaValue = numericValue(fields.site9);
    if (areaValue !== null && areaValue >= 0) site.area = { value: areaValue, unit: 'm2', status: 'user_entered', evidence_ids: [] };
    else warnings.push({ path:'site.area.value', legacy_value:clone(fields.site9), reason:'Could not safely parse as a non-negative number; retained in legacy snapshot.' });
  }
  if (hasValue(fields.site10)) site.planning_plan.reference = clone(fields.site10);
  if (hasValue(fields.site11)) site.constraints.setbacks = { value: clone(fields.site11), status: 'requires_review' };

  const geo = asRecord(old.geo);
  const latitude = numericValue(geo.lat), longitude = numericValue(geo.lon);
  if (latitude !== null && latitude >= -90 && latitude <= 90) site.location.latitude = latitude;
  else if (hasValue(geo.lat)) warnings.push({ path:'site.location.latitude', legacy_value:clone(geo.lat), reason:'Invalid latitude; retained in legacy snapshot.' });
  if (longitude !== null && longitude >= -180 && longitude <= 180) site.location.longitude = longitude;
  else if (hasValue(geo.lon)) warnings.push({ path:'site.location.longitude', legacy_value:clone(geo.lon), reason:'Invalid longitude; retained in legacy snapshot.' });
  if (site.location.latitude !== undefined || site.location.longitude !== undefined) {
    site.location.status = 'geocoded_unverified';
    site.location.origin = 'legacy_user_or_geocoder_input';
  }
  const plan = asRecord(old.plan);
  for (const [key, name] of Object.entries({
    w:'plot_width_m', h:'plot_depth_m', n:'setback_north_m', s:'setback_south_m',
    e:'setback_east_m', l:'setback_west_m', hw:'house_width_m', hh:'house_depth_m',
    gw:'garage_width_m', gh:'garage_depth_m'
  })) if (hasValue(plan[key])) {
    const value = numericValue(plan[key]);
    if (value !== null && value >= 0) site.geometry.inputs[name] = value;
    else warnings.push({ path:'site.geometry.inputs.'+name, legacy_value:clone(plan[key]), reason:'Could not safely parse as a non-negative number; retained in legacy snapshot.' });
  }

  const rules = asRecord(old.rules);
  const planning = {};
  const ruleMap = {
    'GRZ':'grz', 'GFZ':'gfz', 'Baugrenze':'building_limit', 'Baulinie':'building_line',
    'Traufhöhe (m)':'eaves_height', 'Firsthöhe (m)':'ridge_height',
    'Dachform':'roof_form', 'Dachneigung (°)':'roof_pitch', 'Vollgeschosse':'max_full_storeys',
    'Ortsbild':'urban_character_reference'
  };
  for (const [legacyKey, canonicalKey] of Object.entries(ruleMap)) {
    if (!isObject(rules[legacyKey])) continue;
    const r = rules[legacyKey];
    planning[canonicalKey] = {
      value: hasValue(r.value) ? clone(r.value) : '',
      source: r.source || '',
      reviewed_at: r.date || '',
      status: mapStatus(r.status)
    };
  }

  const design = { building_use: {}, massings: {}, structure: {}, envelope: {}, roof: {}, openings: {}, floor_buildups: {}, interior: { preferences: {} } };
  const houseMap = {
    house0:[design.building_use,'type'], house1:[design.massings,'storey_configuration'],
    house2:[design.structure,'system'], house3:[design.envelope,'load_bearing_wall_material'],
    house4:[design.envelope,'internal_wall_material'], house5:[design.envelope,'facade_system'],
    house6:[design.envelope,'insulation_system'], house7:[design.envelope,'facade_finish'],
    house8:[design.envelope,'base_interior_finish'], house9:[design.roof,'form'],
    house10:[design.roof,'structure'], house11:[design.roof,'pitch_degrees'],
    house12:[design.roof,'covering'], house13:[design.roof,'insulation'],
    house14:[design.roof,'drainage'], house15:[design.openings,'glazing'],
    house16:[design.openings,'frame_material'], house17:[design.openings,'solar_shading'],
    house18:[design.floor_buildups,'default_system'], house19:[design.building_use,'basement'],
    house20:[design.building_use,'garage']
  };
  for (const [key, pair] of Object.entries(houseMap)) if (hasValue(fields[key])) pair[0][pair[1]] = clone(fields[key]);
  for (const [key, target] of Object.entries({interior0:'style',interior1:'floor_finish',interior2:'lighting',interior3:'color_temperature',interior4:'furniture'})) {
    if (hasValue(fields[key])) design.interior.preferences[target] = clone(fields[key]);
  }

  const building_services = {
    heating:{}, dhw:{}, water:{}, electrical:{}, ventilation:{}, cooling:{},
    fire_protection:{}, energy:{}, automation:{}, fire_safety:{}
  };
  const serviceMap = {
    tga0:[building_services.heating,'source'], tga1:[building_services.heating,'distribution'],
    tga2:[building_services.dhw,'system'], tga3:[building_services.water,'supply'],
    tga4:[building_services.water,'drainage'], tga5:[building_services.electrical,'distribution'],
    tga6:[building_services.ventilation,'system'], tga7:[building_services.cooling,'system'],
    tga8:[building_services.fire_protection,'preferences'], tga9:[building_services.energy,'systems'],
    knx0:[building_services.automation,'protocol'], knx1:[building_services.automation,'lighting'],
    knx2:[building_services.automation,'shading'], knx3:[building_services.automation,'hvac'],
    knx4:[building_services.automation,'security'], knx5:[building_services.automation,'interfaces']
  };
  for (const [key, pair] of Object.entries(serviceMap)) if (hasValue(fields[key])) pair[0][pair[1]] = clone(fields[key]);

  const activityKeys = ['hobbies','sports','creative','outdoor'];
  const activities = activityKeys.filter(k => hasValue(clientOld[k])).map(k => String(clientOld[k]));
  const client = {
    id:'client-legacy-v14',
    display_name: clientOld.name || '',
    profession: clientOld.profession || '',
    industry: clientOld.workplace || '',
    organization_activity: clientOld.workplace || '',
    work_pattern: clientOld.workMode || '',
    activities
  };
  addRequirement(requirements,'req-workspace','work_from_home',clientOld.workplaceAtHome,'client.workplaceAtHome');
  addRequirement(requirements,'req-privacy','privacy_zoning',clientOld.privacy,'client.privacy');
  addRequirement(requirements,'req-acoustics','acoustic_comfort',clientOld.quiet,'client.quiet');
  addRequirement(requirements,'req-accessibility','accessibility',clientOld.accessibility,'client.accessibility');
  const household = {};
  for (const [k,v] of Object.entries({
    summary:clientOld.household, children_context:clientOld.childrenAges,
    guest_and_relative_pattern:clientOld.relatives, pets:clientOld.pets,
    hosting_pattern:clientOld.hosting
  })) if (hasValue(v)) household[k] = clone(v);
  if (hasValue(clientOld.futureNeeds)) addRequirement(requirements,'req-future-needs','future_needs',clientOld.futureNeeds,'client.futureNeeds');
  if (hasValue(clientOld.dailyRoutine)) addRequirement(requirements,'req-daily-routine','lifecycle_scenarios',clientOld.dailyRoutine,'client.dailyRoutine');
  if (hasValue(clientOld.priorities)) addRequirement(requirements,'req-priorities','project_priorities',clientOld.priorities,'client.priorities');

  const levelsEnabled = asRecord(old.roomLevels);
  const levelNames = { KG:'Basement', EG:'Ground floor', OG:'Upper floor', DG:'Attic floor' };
  const levels = Object.keys(levelNames).map((code,i)=>({id:'level-'+code.toLowerCase(),code,name:levelNames[code],sequence:i,enabled:typeof levelsEnabled[code]==='boolean'?levelsEnabled[code]:(code==='EG'||code==='OG')}));
  const rooms = Array.isArray(old.rooms) ? old.rooms.map((row,i)=>{
    const r = Array.isArray(row) ? row : [];
    const room = { id:stableId('room',i), level_id:'level-'+String(r[0]||'EG').toLowerCase(), source:'legacy_room_row' };
    if (hasValue(r[1])) room.name = String(r[1]);
    if (hasValue(r[2])) {
      const area = numericValue(r[2]);
      if (area !== null && area >= 0) { room.area = area; room.area_unit = 'm2'; }
      else warnings.push({ path:'raumprogramm.rooms['+i+'].area', legacy_value:clone(r[2]), reason:'Invalid room area retained in legacy snapshot.' });
    }
    return room;
  }) : [];

  const safety = asRecord(old.safety);
  const safetyFlags = {};
  for (const [k,v] of Object.entries(safety)) {
    if (typeof v === 'boolean') safetyFlags[k] = v;
    else if (hasValue(v)) safetyFlags[k] = clone(v);
  }
  if (Object.keys(safetyFlags).length) building_services.fire_safety.legacy_checklist = safetyFlags;

  const standardChecks = asRecord(old.standardChecks);
  const standardReview = Object.entries(standardChecks).map(([legacyKey,checked])=>({
    legacy_key:legacyKey, checked:!!checked, reference_id:null,
    review_status:'requires_catalogue_reconciliation'
  }));
  const costs = asRecord(old.costs);
  const costGroups = Object.entries(costs).map(([group,value])=>({group_code:group,value:clone(value),currency:'EUR',status:'legacy_user_entered'}));
  const hoai = asRecord(old.hoai);
  const phases = Object.entries(hoai).filter(([,v])=>!!v).map(([k])=>String(k));
  const services = { requested_scope: phases, deliverables: [], bim_scope: [], visualization: [], project_support: [] };
  for (let i=0;i<5;i++) {
    const v=fields['services'+i];
    if (!hasValue(v)) continue;
    const target=[services.requested_scope,services.deliverables,services.bim_scope,services.visualization,services.project_support][i];
    if (Array.isArray(v)) target.push(...clone(v)); else target.push(clone(v));
  }

  const budget = {
    target_amount: hasValue(fields.budget0) ? fields.budget0 : null,
    currency:'EUR',
    reserve_percent: hasValue(fields.budget1) ? fields.budget1 : null,
    cost_groups:costGroups
  };
  const landscape = {};
  for (const [key,target] of Object.entries({garden0:'design_intent',garden1:'terrace_area_m2',garden2:'planting_preferences',garden3:'irrigation',garden4:'lighting'})) {
    if (hasValue(fields[key])) landscape[target]=clone(fields[key]);
  }
  if (Object.keys(landscape).length) site.landscape=landscape;

  const result = {
    schema_version:'1.0.0',
    source_format: String(wrapped ? raw.version || 'mdrBrief-v1.4' : 'mdrBrief-v1.4'),
    project:{id:'project-legacy-v14',status:'migrated_not_reviewed'},
    client, household, site,
    context:{planning, regulatory_review:{references:standardReview}},
    requirements, evidence, decisions,
    design, raumprogramm:{levels,rooms}, building_services,
    budget, services,
    time:{},
    migration_report:{
      migrated_at: options.migratedAt || null,
      status:'needs_review',
      address_conflicts:conflicts,
      warnings,
      notes:[
        'Migration is a structural conversion, not a design or legal compliance review.',
        'Legacy values are retained exactly in legacy.mdrBrief.',
        'Unknown and unchecked values are not interpreted as negative answers.',
        'Planning and fire-safety checklist marks are not proof of compliance.'
      ]
    },
    legacy:{mdrBrief:raw}
  };
  // Explicitly retain unknown top-level properties as part of the immutable legacy snapshot.
  // Return independent copies so caller mutation cannot change the input.
  return result;
}

module.exports = { migrateV14 };
