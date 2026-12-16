/**
 * Copies the SEO check's weekly data into the report's local file.
 *
 *   npm run seo:report -- <path to storybook_seo_report.json>
 *
 * The report pages in Storybook (SEO progress) read src/data/seo-report.local.json.
 * Git ignores that file, so the full numbers stay on this computer. This script
 * checks the shape the pages expect, stops if anything is missing, and writes the
 * file. Then it writes the public copy, src/data/seo-report.public.json
 * (scripts/seo-report-public.mjs: private counts as an index, private sentences
 * left out), which is committed for the GitHub Pages library. Nothing is edited by hand.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { INTERNAL_NAME, leaks, publicPath, scrubNamesDeep, toPublic } from './seo-report-public.mjs';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'src/data/seo-report.local.json');
const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run seo:report -- <path to storybook_seo_report.json>');
  process.exit(1);
}

// Source notes name the analytics property by its number ("GA4 property 123456789 (ga4-meraki)"). The
// number never reaches a page, so it becomes plain "Google Analytics" before anything is checked.
// Names scrubbed on the way in (the owner, task cards, note tools, session names), so the pages never carry them.
const data = scrubNamesDeep(JSON.parse(readFileSync(source, 'utf8').replace(/GA4 property \d{6,}(?: \(ga4-meraki\))?/g, 'Google Analytics')));
const problems = [];
const need = (cond, what) => cond || problems.push(what);
const iso = /^\d{4}-\d{2}-\d{2}$/;
const isoRange = /^\d{4}-\d{2}-\d{2}(\/\d{4}-\d{2}-\d{2})?$/;
const numOrNull = (v) => v === null || typeof v === 'number';

need(iso.test(data.asOf ?? ''), 'asOf (YYYY-MM-DD)');
need(typeof data.sources === 'string' || (Array.isArray(data.sources) && data.sources.every((t) => typeof t.tool === 'string' && Array.isArray(t.feeds))), 'sources (a sentence, or a list of tools with tool and feeds)');
need(data.baseline && iso.test(data.baseline.date ?? ''), 'baseline.date');
for (const key of ['beforeAfter', 'weekly', 'monthly', 'keywords', 'mapRanks', 'closeToPage1', 'milestones', 'next', 'caveats']) need(Array.isArray(data[key]), `${key} (a list)`);
if (!problems.length) {
  data.beforeAfter.forEach((b, i) => {
    need(typeof b.metric === 'string' && numOrNull(b.before) && numOrNull(b.after), `beforeAfter[${i}] metric, before, after`);
    need(['higher', 'lower'].includes(b.betterWhen), `beforeAfter[${i}].betterWhen`);
    need(isoRange.test(b.beforeDate ?? '') && isoRange.test(b.afterDate ?? ''), `beforeAfter[${i}] dates`);
    need(typeof b.private === 'boolean', `beforeAfter[${i}].private`);
  });
  data.weekly.forEach((w, i) => {
    need(iso.test(w.weekStart ?? '') && iso.test(w.weekEnd ?? ''), `weekly[${i}] weekStart, weekEnd`);
    need(
      ['clicks', 'impressions', 'sessions', 'bookClicks'].every((k) => numOrNull(w[k])),
      `weekly[${i}] numbers`,
    );
    need(Array.isArray(w.private_fields), `weekly[${i}].private_fields`);
  });
  data.monthly.forEach((m, i) => {
    need(/^\d{4}-\d{2}$/.test(m.month ?? '') && typeof m.days === 'number', `monthly[${i}] month, days`);
    need(
      ['clicksPerDay', 'sessionsPerDay', 'bookClicksPerDay'].every((k) => numOrNull(m[k])),
      `monthly[${i}] per-day numbers`,
    );
    need(Array.isArray(m.private_fields), `monthly[${i}].private_fields`);
  });
  data.keywords.forEach((k, i) => need(typeof k.keyword === 'string' && numOrNull(k.positionBefore) && numOrNull(k.positionNow), `keywords[${i}]`));
  data.mapRanks.forEach((m, i) => need(Array.isArray(m.points) && m.points.every((p) => iso.test(p.date ?? '')), `mapRanks[${i}].points`));
  data.milestones.forEach((m, i) => need(iso.test(m.date ?? '') && typeof m.label === 'string', `milestones[${i}]`));
  // The Dec 14 layout (optional, but checked when present).
  const statuses = ['on track', 'measuring', 'needs work', 'not started'];
  (data.channels ?? []).forEach((c, i) => {
    need(typeof c.id === 'string' && typeof c.name === 'string' && typeof c.what === 'string', `channels[${i}] id, name, what`);
    need(statuses.includes(c.status), `channels[${i}].status (${statuses.join(' / ')})`);
    need(Array.isArray(c.metrics) && Array.isArray(c.doneSoFar) && Array.isArray(c.next), `channels[${i}] metrics, doneSoFar, next`);
    // A private figure must arrive without its count: empty, or a word such as "pending (Jan 8)".
    const noCount = (v) => v === null || (typeof v === 'string' && /^[a-z ]+( \([A-Z][a-z]{2} \d{1,2}\))?$/i.test(v));
    [...c.metrics, ...(c.perSalon ?? []).flatMap((p) => p.metrics)].forEach((m) =>
      need(!m.private || (noCount(m.before) && noCount(m.now)), `channels[${i}] "${m.name}": private, so before and now must be empty or a word`),
    );
  });
  (data.mapGrids ?? []).forEach((g, i) => {
    need(typeof g.keyword === 'string' && g.center && typeof g.center.lat === 'number', `mapGrids[${i}] keyword, center`);
    need(g.before && Array.isArray(g.before.points), `mapGrids[${i}].before.points`);
  });
}

// Things that must never reach a page, even a local one.
const text = JSON.stringify(data);
need(!/\b781[-. )]*502[-. ]*6250\b/.test(text), 'no private phone number');
need(!/\bG-[A-Z0-9]{8,}\b|property\s*\d{6,}/i.test(text), 'no analytics property ID');
need(!INTERNAL_NAME.test(text), 'no internal names (owner, task cards, note tools, session names)');

if (problems.length) {
  console.error(`Not written. The data file is missing or has the wrong shape for:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}

// Sections that arrive in their own file (npm run seo:section) stay unless this file brings its own copy.
const SECTION_KEYS = ['brandSearch', 'serviceDemand', 'priorityPlan'];
if (existsSync(out)) {
  const before = JSON.parse(readFileSync(out, 'utf8'));
  for (const k of SECTION_KEYS)
    if (data[k] === undefined && before[k] !== undefined) {
      data[k] = before[k];
      console.log(`Kept ${k} from the last npm run seo:section (as of ${before[k].asOf ?? 'unknown'}).`);
    }
}

writeFileSync(out, JSON.stringify(data, null, 2) + '\n');
console.log(
  `Wrote ${path.relative(root, out)}: data as of ${data.asOf}, ${data.weekly.length} weeks, ${data.monthly.length} months, ${data.keywords.length} searches, ${data.channels?.length ?? 0} channels, ${data.mapGrids?.length ?? 0} map grids.`,
);
console.log('This file is git-ignored: it stays on this computer. Restart Storybook if it was running without it.');

// The public copy for the GitHub Pages library: private counts as an index, private sentences left out.
const pub = toPublic(data);
const { found, warnings } = leaks(pub, data);
if (found.length) {
  console.error(`Public copy NOT updated. Private data would still be in it:\n  - ${found.join('\n  - ')}`);
  process.exit(1);
}
writeFileSync(publicPath, JSON.stringify(pub, null, 2) + '\n');
console.log(`Wrote ${path.relative(root, publicPath)}: the public copy. Commit it to update the online library.`);
if (warnings.length) console.log(`Check by eye: numbers that match a private count:\n  - ${warnings.join('\n  - ')}`);
