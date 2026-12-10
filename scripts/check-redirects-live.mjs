/**
 * Proves that campaign tags and the Google Ads click ID survive every redirect
 * on a live deployment (Dec 9, 2026). Run it against the first Vercel
 * deployment, and again on launch day against the real domain:
 *
 *   npm run check:redirects -- https://<deployment>.vercel.app
 *   npm run check:redirects -- https://www.merakispainc.com --apex https://merakispainc.com
 *
 * For each redirect in vercel.json, plus the trailing-slash redirect, it asks
 * for the old address with ?utm_source=test&utm_medium=test&utm_campaign=test&gclid=TEST,
 * follows the redirects, and fails unless it lands on the rule's own page, with
 * a 200, still carrying all four. Each rewrite to /api/gone (the old forum and
 * member pages) must answer 410 with an x-robots-tag noindex (Dec 10, 2026).
 * A Vercel deployment protected by Vercel Authentication needs a share link
 * (or protection bypass) first.
 */
import { readFileSync } from 'node:fs';

const [origin, ...rest] = process.argv.slice(2);
if (!origin) {
  console.error('Usage: npm run check:redirects -- <origin> [--apex <apex origin>]');
  process.exit(2);
}
const apex = rest[rest.indexOf('--apex') + 1] && rest.includes('--apex') ? rest[rest.indexOf('--apex') + 1] : null;
const TAGS = { utm_source: 'test', utm_medium: 'test', utm_campaign: 'test', gclid: 'TEST' };
const query = new URLSearchParams(TAGS).toString();
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

/** A real path for a rule's source: path parameters get a sample value. */
const samplePath = (source) =>
  source
    .replace(/:file\([^)]*\)/, 'old-menu.pdf')
    .replace(/:path\*/, 'old-post')
    .replace(/:[a-z]+\*?/gi, 'x');

const redirectCases = vercel.redirects
  // Off-site destinations (Google's review form) are left out: GA4 never sees them.
  .filter((r) => !r.has && !/^https?:/.test(r.destination))
  .map((r) => ({ label: r.source, url: `${origin}${samplePath(r.source)}`, expect: r.destination }));

// Old Wix pages that should leave Google for good (/forum, /profile, /account): a 410 with noindex, after the slash redirect.
const goneCases = (vercel.rewrites ?? [])
  .filter((r) => r.destination === '/api/gone')
  .map((r) => ({ label: `${r.source} (410)`, url: `${origin}${samplePath(r.source)}`, gone: true }));

const cases = [
  ...redirectCases,
  { label: 'trailing slash', url: `${origin}/locations`, expect: '/locations/' },
  ...(apex ? [{ label: 'apex to www', url: `${apex}/about/`, expect: '/about/' }] : []),
];

let failures = 0;
for (const c of [...cases, ...goneCases]) {
  const start = `${c.url}${c.url.includes('?') ? '&' : '?'}${query}`;
  let res;
  try {
    res = await fetch(start, { redirect: 'follow' });
  } catch (e) {
    console.log(`✗ ${c.label}: ${e.message}`);
    failures++;
    continue;
  }
  const final = new URL(res.url);
  if (c.gone) {
    const noindex = /noindex/i.test(res.headers.get('x-robots-tag') ?? '');
    const ok = res.status === 410 && noindex;
    if (!ok) failures++;
    console.log(`${ok ? '✓' : '✗'} ${c.label}: ${final.pathname} answers ${res.status}${noindex ? ', noindex' : ', no noindex header'}${ok ? '' : ' (expected 410 with noindex)'}`);
    continue;
  }
  const problems = [];
  const missing = Object.entries(TAGS).filter(([k, v]) => final.searchParams.get(k) !== v).map(([k]) => k);
  if (!res.redirected) problems.push('no redirect happened');
  if (c.expect && final.pathname !== c.expect) problems.push(`ended on ${final.pathname}, expected ${c.expect}`);
  if (!res.ok) problems.push(`status ${res.status}`);
  if (missing.length) problems.push(`lost ${missing.join(', ')}`);
  if (problems.length) {
    failures++;
    console.log(`✗ ${c.label}: ${problems.join('; ')}`);
  } else console.log(`✓ ${c.label} → ${final.pathname} (status ${res.status}), all four tags kept`);
}
const total = cases.length + goneCases.length;
console.log(
  failures
    ? `\n✗ ${failures} of ${total} checks failed`
    : `\n✓ ${cases.length} redirects land on their page and keep utm_source, utm_medium, utm_campaign and gclid; ${goneCases.length} removed paths answer 410 with noindex`,
);
process.exit(failures ? 1 : 0);
