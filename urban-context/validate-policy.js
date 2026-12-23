'use strict';

function validateUrbanContextPolicy(assessment) {
  const issues = [];
  if (!assessment || typeof assessment !== 'object') {
    return [{ code:'INVALID_ASSESSMENT', path:'$', message:'Assessment must be an object.' }];
  }

  const constraints = Array.isArray(assessment.constraints) ? assessment.constraints : [];
  constraints.forEach((claim, index) => {
    const path = 'constraints[' + index + ']';
    if (claim && claim.status === 'officially_verified') {
      const evidence = Array.isArray(claim.evidence) ? claim.evidence : [];
      if (evidence.length === 0) {
        issues.push({
          code:'VERIFIED_CLAIM_WITHOUT_EVIDENCE',
          path:path + '.evidence',
          message:'An officially verified claim must include at least one evidence record.'
        });
      }
      evidence.forEach((item, evidenceIndex) => {
        if (!item || !item.reference || !item.kind || !item.checked_at) {
          issues.push({
            code:'INCOMPLETE_EVIDENCE_RECORD',
            path:path + '.evidence[' + evidenceIndex + ']',
            message:'Evidence must include kind, reference and checked_at.'
          });
        }
      });
    }
  });

  return issues;
}

module.exports = { validateUrbanContextPolicy };
