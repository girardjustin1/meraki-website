/**
 * Copies the "Searches to pages" data into the library: which Google searches bring clicks to which pages.
 *
 *   npm run seo:searches -- <path to keyword_to_page_flow.json>
 *
 * The SEO progress page of the same name reads src/data/search-pages.public.json, which is committed and public
 * (Justin cleared all counts for public display on Dec 16, 2026). This script checks that every link adds up to its
 * search, its page and the totals, runs the same leak test as the SEO report, and writes the file.
 * Nothing is edited by hand.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { cleanText, leaks } from './seo-report-public.mjs';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'src/data/search-pages.public.json');
const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run seo:searches -- <path to keyword_to_page_flow.json>');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(source, 'utf8'));
const problems = [];
const need = (cond, what) => cond || problems.push(what);
const iso = /^\d{4}-\d{2}-\d{2}$/;
const count = (v) => Number.isInteger(v) && v >= 0;
const types = ['general', 'brand', 'hidden'];
const sum = (list, k = 'clicks') => list.reduce((t, x) => t + x[k], 0);

need(iso.test(raw.pulled ?? ''), 'pulled (YYYY-MM-DD)');
need(iso.test(raw.window?.from ?? '') && iso.test(raw.window?.to ?? '') && count(raw.window?.days), 'window (from, to, days)');
for (const k of ['siteClicks', 'clicksCountedByPage', 'searchShown', 'searchHidden', 'brand', 'general']) need(count(raw.totals?.[k]), `totals.${k}`);
for (const k of ['searches', 'pages', 'links']) need(Array.isArray(raw[k]) && raw[k].length && raw[k].every((x) => count(x.clicks)), `${k} (a list with clicks)`);
const taps = raw.bookTaps ?? {};
const tapDates = String(taps.source ?? '').match(/\d{4}-\d{2}-\d{2}/g) ?? [];
need(tapDates.length === 2, 'bookTaps.source (with its first and last date)');
need(
  Array.isArray(taps.rows) && taps.rows.every((r) => typeof r.page === 'string' && count(r.visits) && count(r.visitsWithBookTap) && r.visitsWithBookTap <= r.visits),
  'bookTaps.rows',
);
/* Optional: how many of a page's visits came straight from Google. All rows have it, or none. */
const straight = taps.rows?.some((r) => 'straightFromGoogle' in r);
if (straight)
  need(
    taps.rows.every((r) => count(r.straightFromGoogle) && r.straightFromGoogle <= r.visits),
    'bookTaps.rows: straightFromGoogle (on every row, and no more than its visits)',
  );
/* Optional: how many of a page's clicks came through the tagged Website link of its Google profile. */
const profile = raw.profileClicks?.rows;
if (raw.profileClicks) {
  need(
    Array.isArray(profile) && profile.length && profile.every((r) => count(r.clicks) && r.clicks <= (raw.pages?.find((p) => p.name === r.page)?.clicks ?? -1)),
    'profileClicks.rows (a known page, and no more clicks than the page has)',
  );
  const dates = String(raw.profileClicks.source ?? '').match(/\d{4}-\d{2}-\d{2}/g) ?? [];
  need(dates[0] === raw.window?.from && dates[1] === raw.window?.to, 'profileClicks.source (the same dates as the window)');
}

if (!problems.length) {
  const t = raw.totals;
  need((Date.parse(raw.window.to) - Date.parse(raw.window.from)) / 864e5 + 1 === raw.window.days, 'window.days (doesn’t match its dates)');
  for (const s of raw.searches) {
    need(types.includes(s.type), `searches “${s.name}”: type`);
    need(sum(raw.links.filter((l) => l.from === s.name)) === s.clicks, `searches “${s.name}”: its links don’t add up to ${s.clicks}`);
  }
  for (const p of raw.pages) need(sum(raw.links.filter((l) => l.to === p.name)) === p.clicks, `pages “${p.name}”: its links don’t add up to ${p.clicks}`);
  for (const l of raw.links) need(raw.searches.some((s) => s.name === l.from) && raw.pages.some((p) => p.name === l.to), `links “${l.from}” to “${l.to}”: unknown search or page`);
  need(new Set(raw.links.map((l) => `${l.from}\n${l.to}`)).size === raw.links.length, 'links (the same link twice)');
  const of = (type) => sum(raw.searches.filter((s) => s.type === type));
  need(sum(raw.links) === t.clicksCountedByPage, 'totals.clicksCountedByPage');
  need(of('brand') === t.brand && of('general') === t.general && of('hidden') === t.searchHidden, 'totals by type');
  need(t.brand + t.general === t.searchShown && t.searchShown + t.searchHidden === t.clicksCountedByPage, 'totals.searchShown');
}
if (problems.length) {
  console.error(`Not written. The file is missing, or doesn’t add up, for:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

const pub = {
  pulled: raw.pulled,
  window: { from: raw.window.from, to: raw.window.to, days: raw.window.days },
  sources: ['Search Console', 'Google Analytics'],
  totals: raw.totals,
  searches: raw.searches.map(({ name, clicks, type }) => ({ name: cleanText(name), clicks, type })),
  pages: raw.pages.map(({ name, clicks }) => ({ name: cleanText(name), clicks })),
  links: raw.links.map(({ from, to, clicks }) => ({ from: cleanText(from), to: cleanText(to), clicks })),
  ...(profile && { profileClicks: profile.map(({ page, clicks }) => ({ page: cleanText(page), clicks })) }),
  bookTaps: {
    window: { from: tapDates[0], to: tapDates[1] },
    rows: taps.rows.map(({ page, visits, visitsWithBookTap, straightFromGoogle }) => ({
      page: cleanText(page),
      visits,
      visitsWithBookTap,
      ...(straight && { straightFromGoogle }),
    })),
  },
};
const { found } = leaks(pub);
if (found.length) {
  console.error(`Not written. The public copy would carry:\n- ${found.join('\n- ')}`);
  process.exit(1);
}
writeFileSync(out, `${JSON.stringify(pub, null, 2)}\n`);
console.log(`Wrote ${path.relative(root, out)}: ${pub.window.from} to ${pub.window.to}, ${pub.links.length} links, ${pub.totals.clicksCountedByPage} clicks.`);
