/**
 * Adds one extra section from the SEO check to the report's data, next to the weekly file.
 *
 *   npm run seo:section -- brandSearch <path to brand_public.json>
 *   npm run seo:section -- serviceDemand <path to services_public.json>
 *   npm run seo:section -- priorityPlan <path to plan_public.json>
 *
 * Some sections arrive in their own file (Dec 15: brand search for “Meraki”). This script checks the
 * section's shape, adds it to the local file under its key, and writes the public copy the same way
 * `npm run seo:report` does (scripts/seo-report-public.mjs). A later `npm run seo:report` keeps the
 * section unless the weekly file brings its own copy. Nothing is edited by hand.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { INTERNAL_NAME, leaks, localPath, publicPath, scrubNamesDeep, toPublic } from './seo-report-public.mjs';

const root = path.resolve(import.meta.dirname, '..');
const [key, source] = process.argv.slice(2);

/** Each section: the checks its file must pass. Shares, rates and positions only, never counts. */
const SECTIONS = {
  brandSearch(b, need) {
    const n = (v) => typeof v === 'number';
    const nOrNull = (v) => v === null || n(v);
    need(typeof b.title === 'string' && typeof b.question === 'string' && typeof b.headline === 'string', 'title, question, headline');
    need(/^\d{4}-\d{2}-\d{2}$/.test(b.asOf ?? ''), 'asOf (YYYY-MM-DD)');
    need(b.window && typeof b.window.searchConsole === 'string', 'window.searchConsole');
    need(n(b.brandVsNonBrand?.brandShareOfClicks) && n(b.brandVsNonBrand?.nonBrandShareOfClicks), 'brandVsNonBrand shares');
    (b.groups ?? []).forEach((g, i) =>
      need(
        typeof g.label === 'string' &&
          [
            'shareOfAllSearchClicks',
            'clickThroughRate',
            'averagePosition',
            'mobileShareOfImpressions',
            'positionBefore',
            'positionAfter',
            'clickThroughRateBefore',
            'clickThroughRateAfter',
          ].every((k) => nOrNull(g[k])),
        `groups[${i}]`,
      ),
    );
    (b.topQueries ?? []).forEach((q, i) => need(typeof q.query === 'string' && n(q.clickThroughRate) && n(q.averagePosition) && n(q.shareOfBrandClicks), `topQueries[${i}]`));
    (b.salonOwnsItsName ?? []).forEach((s, i) =>
      need(
        typeof s.salon === 'string' &&
          ['on track', 'needs work', 'measuring', 'not started'].includes(s.verdict) &&
          Array.isArray(s.landingBefore) &&
          Array.isArray(s.landingAfter),
        `salonOwnsItsName[${i}]`,
      ),
    );
    (b.googleProfiles?.salons ?? []).forEach((s, i) => need(n(s.brandShare) && n(s.discoveryShare) && n(s.otherSalonNamesShare), `googleProfiles.salons[${i}]`));
    for (const k of ['findings', 'next', 'caveats']) need(Array.isArray(b[k]), `${k} (a list)`);
    noCounts(b, key, need);
  },
  serviceDemand(b, need) {
    const n = (v) => typeof v === 'number';
    const nOrNull = (v) => v === null || n(v);
    need(typeof b.title === 'string' && typeof b.question === 'string' && typeof b.howToRead === 'string', 'title, question, howToRead');
    need(/^\d{4}-\d{2}-\d{2}$/.test(b.asOf ?? ''), 'asOf (YYYY-MM-DD)');
    need(b.window && typeof b.window.searchConsole === 'string', 'window.searchConsole');
    need(Array.isArray(b.services) && b.services.length > 0, 'services (a list)');
    (b.services ?? []).forEach((s, i) => {
      need(typeof s.service === 'string' && nOrNull(s.demandMA) && ['none', 'weak', 'some', 'strong'].includes(s.visibility), `services[${i}] service, demandMA, visibility`);
      need(s.searchConsole && nOrNull(s.searchConsole.averagePosition) && Array.isArray(s.searchConsole.pages), `services[${i}].searchConsole`);
    });
    (b.doTheseFirst ?? []).forEach((d, i) => need(n(d.rank) && ['services', 'why', 'fix', 'owner', 'checkIn'].every((k) => typeof d[k] === 'string'), `doTheseFirst[${i}]`));
    need(n(b.bookAndCallByPage?.hubSharePct), 'bookAndCallByPage.hubSharePct');
    for (const k of ['next', 'caveats']) need(Array.isArray(b[k]), `${k} (a list)`);
    // Search Console impressions and clicks are public, and search volumes are too; any other count stops the import.
    noCounts(b, key, need, /\.searchConsole\.(impressions|clicks)$/);
  },
  priorityPlan(b, need) {
    const n = (v) => typeof v === 'number';
    const nOrNull = (v) => v === null || n(v);
    const solution = (x, at) =>
      need(
        ['Content', 'On-site', 'Google profile', 'Reviews and photos'].includes(x.type) && ['what', 'effort', 'approval', 'timing', 'who'].every((k) => typeof x[k] === 'string'),
        at,
      );
    need(typeof b.title === 'string' && typeof b.question === 'string' && typeof b.status === 'string', 'title, question, status');
    need(/^\d{4}-\d{2}-\d{2}$/.test(b.asOf ?? ''), 'asOf (YYYY-MM-DD)');
    need(typeof b.howScored?.plain === 'string' && Array.isArray(b.howScored?.factors), 'howScored.plain, howScored.factors');
    need(b.approvals && b.timing, 'approvals, timing');
    need(Array.isArray(b.rows) && b.rows.length > 0, 'rows (a list)');
    (b.rows ?? []).forEach((r, i) => {
      need(
        typeof r.theme === 'string' && nOrNull(r.rank) && nOrNull(r.demandMA) && nOrNull(r.score) && ['S', 'M', 'L'].includes(r.effort),
        `rows[${i}] theme, rank, demandMA, score, effort`,
      );
      need(r.whereWeStand && ['none', 'weak', 'some', 'strong'].includes(r.whereWeStand.visibility), `rows[${i}].whereWeStand.visibility`);
      (r.solutions ?? []).forEach((x, j) => solution(x, `rows[${i}].solutions[${j}]`));
    });
    (b.siteWide ?? []).forEach((x, j) => solution(x, `siteWide[${j}]`));
    for (const k of ['top5', 'caveats']) need(Array.isArray(b[k]), `${k} (a list)`);
    // Scores and search volumes rank the work; they are not counts of visits, taps or calls.
    noCounts(b, key, need);
  },
};

/** Any key that names a count (visits, taps, calls, clicks…) stops the import, unless its path is allowed. */
function noCounts(section, root, need, allowed = /$^/) {
  const countKey =
    /^(clicks|impressions|sessions|visits|calls|taps|searches|users)$|Count$|(?<!share|Share|Rate|rate)Of(Clicks|Impressions)$|^(daily|total)?(Clicks|Impressions|Sessions|Visits|Calls|Taps|Users)$/i;
  const isShare = (k) => /share|rate|position|pct|percent/i.test(k);
  const walk = (x, p) => {
    if (Array.isArray(x)) x.forEach((v, i) => walk(v, `${p}[${i}]`));
    else if (x && typeof x === 'object')
      Object.entries(x).forEach(([k, v]) => {
        const at = `${p}.${k}`;
        need(!(countKey.test(k) && !isShare(k) && !allowed.test(at) && typeof v === 'number'), `${at} looks like a count`);
        walk(v, at);
      });
  };
  walk(section, root);
}

if (!SECTIONS[key] || !source) {
  console.error(`Usage: npm run seo:section -- <${Object.keys(SECTIONS).join(' | ')}> <path to the section's JSON>`);
  process.exit(1);
}
if (!existsSync(localPath)) {
  console.error(`No ${path.relative(root, localPath)} yet. Run npm run seo:report first.`);
  process.exit(1);
}

const section = scrubNamesDeep(JSON.parse(readFileSync(source, 'utf8')));
const problems = [];
SECTIONS[key](section, (cond, what) => cond || problems.push(what));
const text = JSON.stringify(section);
if (/\b781[-. )]*502[-. ]*6250\b/.test(text)) problems.push('no private phone number');
if (/\bG-[A-Z0-9]{8,}\b|property\s*\d{6,}/i.test(text)) problems.push('no analytics property ID');
if (INTERNAL_NAME.test(text)) problems.push('no internal names (owner, task cards, note tools, session names)');
if (/(?<=\w)'(?=\w)/.test(text)) problems.push('curly apostrophes only (found a straight one)');
if (problems.length) {
  console.error(`Not written. The ${key} file is missing or has the wrong shape for:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}

const local = JSON.parse(readFileSync(localPath, 'utf8'));
local[key] = section;
const pub = toPublic(local);
const { found, warnings } = leaks(pub, local);
if (found.length) {
  console.error(`Nothing written. Private data would be in the public copy:\n  - ${found.join('\n  - ')}`);
  process.exit(1);
}
writeFileSync(localPath, JSON.stringify(local, null, 2) + '\n');
writeFileSync(publicPath, JSON.stringify(pub, null, 2) + '\n');
console.log(`Added ${key} (as of ${section.asOf}) to ${path.relative(root, localPath)} and ${path.relative(root, publicPath)}.`);
if (warnings.length) console.log(`Check by eye: numbers that match a private count:\n  - ${warnings.join('\n  - ')}`);
