/**
 * Copies the "Bookings and calls: before vs after the redesign" data into the library.
 *
 *   npm run seo:funnel -- <path to booking_funnel_before_after.json>
 *
 * The SEO progress page of the same name reads src/data/booking-funnel.public.json, which is committed and public
 * (Justin cleared all counts for public display on Dec 16, 2026). The source file is refreshed each week with the same
 * shape. This script checks that shape, stops if anything is missing, swaps the pull notes for plain tool names (no
 * session names, property names or IDs), runs the same leak test as the SEO report, and writes the file.
 * Nothing is edited by hand.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { cleanText, leaks } from './seo-report-public.mjs';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'src/data/booking-funnel.public.json');
const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run seo:funnel -- <path to booking_funnel_before_after.json>');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(source, 'utf8'));
const problems = [];
const need = (cond, what) => cond || problems.push(what);
const iso = /^\d{4}-\d{2}-\d{2}$/;
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

need(iso.test(raw.pulled ?? ''), 'pulled (YYYY-MM-DD)');
for (const w of ['before', 'after']) {
  const win = raw.windows?.[w];
  need(win && iso.test(win.start ?? '') && iso.test(win.end ?? '') && isNum(win.days), `windows.${w} (start, end, days)`);
}
need(iso.test(raw.windows?.launchDay?.date ?? ''), 'windows.launchDay.date');
need(isNum(raw.siteTraffic?.sessions?.perDayBefore) && isNum(raw.siteTraffic?.sessions?.perDayAfter), 'siteTraffic.sessions per day');
need(raw.siteTraffic?.byChannel && typeof raw.siteTraffic.byChannel === 'object', 'siteTraffic.byChannel');
need(Array.isArray(raw.siteTraffic?.topLandingBefore) && Array.isArray(raw.siteTraffic?.topLandingAfter), 'siteTraffic.topLandingBefore / topLandingAfter (lists)');
for (const k of ['clicks', 'impressions']) need(isNum(raw.googleSearch?.[k]?.perDayBefore) && isNum(raw.googleSearch?.[k]?.perDayAfter), `googleSearch.${k} per day`);
for (const k of ['before', 'after', 'afterSameMethodAsBefore'])
  need(isNum(raw.bookingIntent?.[k]?.perDay) && isNum(raw.bookingIntent?.[k]?.shareOfSessions), `bookingIntent.${k} (perDay, shareOfSessions)`);
need(isNum(raw.phoneTaps?.after?.sessions) && isNum(raw.phoneTaps?.after?.taps), 'phoneTaps.after (sessions, taps)');
for (const salon of ['newburyport', 'lynnfield']) {
  const s = raw.afterBySalon?.[salon];
  for (const k of [
    'locationPageSessions',
    'handoffScreenShown',
    'handoffContinue',
    'handoffAutoAfter8s',
    'handoffStayed',
    'bookClickSessions',
    'bookClickTaps',
    'phoneClickSessions',
    'phoneClickTaps',
  ])
    need(isNum(s?.[k]), `afterBySalon.${salon}.${k}`);
  need(s?.bookClickTapsByPage && typeof s.bookClickTapsByPage === 'object', `afterBySalon.${salon}.bookClickTapsByPage`);
}
need(isNum(raw.afterFunnel?.bookPageSessions) && isNum(raw.afterFunnel?.bookPageToMeevoSessions), 'afterFunnel /book/ sessions');
need(raw.afterFunnel?.landingToBookRate && typeof raw.afterFunnel.landingToBookRate === 'object', 'afterFunnel.landingToBookRate');
need(Array.isArray(raw.caveats), 'caveats (a list)');
if (problems.length) {
  console.error(`The file is missing or has the wrong shape for:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

// Pull notes name the session that pulled the data and the analytics property: plain tool names instead.
const { pulledBy: _pulledBy, sources: _sources, ...rest } = raw;
const cleanDeep = (x) =>
  typeof x === 'string'
    ? cleanText(x)
    : Array.isArray(x)
      ? x.map(cleanDeep)
      : x && typeof x === 'object'
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, cleanDeep(v)]))
        : x;
const pub = { ...cleanDeep(rest), sources: ['Google Analytics', 'Search Console'] };

const { found } = leaks(pub);
const text = JSON.stringify(pub);
if (/orchestrator|meraki-ce|merakispainc-wix|\bproperty\b|this session/i.test(text)) found.push('a session or property name');
if (found.length) {
  console.error(`Not written. The public copy would carry:\n- ${found.join('\n- ')}`);
  process.exit(1);
}
writeFileSync(out, `${JSON.stringify(pub, null, 2)}\n`);
console.log(`Wrote ${path.relative(root, out)}: before ${pub.windows.before.start} to ${pub.windows.before.end}, after ${pub.windows.after.start} to ${pub.windows.after.end}.`);
