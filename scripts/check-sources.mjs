import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const registry = JSON.parse(await fs.readFile(path.join(root, 'data/source-registry.json'), 'utf8'));
const monitorPath = path.join(root, 'data/source-monitor.json');
let previous = { results: {} };
try { previous = JSON.parse(await fs.readFile(monitorPath, 'utf8')); } catch {}
const checkedAt = new Date().toISOString();
const results = {};
for (const source of registry.sources) {
  if (!source.url || source.monitor !== 'http-headers') {
    results[source.id] = { status: 'manual-review', checkedAt, note: 'No automated content check; expert review required.' };
    continue;
  }
  const old = previous.results?.[source.id] || {};
  let response;
  try {
    const headers = { 'user-agent': 'MDR-Source-Monitor/1.0 (public source freshness check)' };
    response = await fetch(source.url, { method: 'HEAD', redirect: 'follow', headers, signal: AbortSignal.timeout(20000) });
    if (response.status === 405 || response.status === 403 || response.status === 501) {
      response = await fetch(source.url, { method: 'GET', redirect: 'follow', headers: { ...headers, range: 'bytes=0-0' }, signal: AbortSignal.timeout(20000) });
      try { await response.body?.cancel(); } catch {}
    }
    const etag = response.headers.get('etag');
    const lastModified = response.headers.get('last-modified');
    const changed = Boolean((old.etag && etag && old.etag !== etag) || (old.lastModified && lastModified && old.lastModified !== lastModified));
    results[source.id] = {
      status: response.ok ? 'reachable' : 'http-warning',
      httpStatus: response.status,
      finalUrl: response.url,
      checkedAt,
      etag,
      lastModified,
      metadataChangedSincePreviousCheck: changed,
      reviewRequired: changed || !etag && !lastModified
    };
  } catch (error) {
    results[source.id] = { status: 'unavailable', checkedAt, error: String(error?.message || error), reviewRequired: true };
  }
}
const report = { schemaVersion: '1.0.0', checkedAt, policy: 'Header monitoring only. A changed header is a review signal, not proof of a legal or price change. A reachable URL is not proof that its content is current or applicable.', results };
await fs.writeFile(monitorPath, JSON.stringify(report, null, 2) + '\\n');
const changedCount = Object.values(results).filter(x => x.metadataChangedSincePreviousCheck).length;
const unavailableCount = Object.values(results).filter(x => x.status === 'unavailable' || x.status === 'http-warning').length;
console.log(`Checked ${Object.keys(results).length} sources at ${checkedAt}; ${changedCount} metadata changes; ${unavailableCount} availability warnings.`);
