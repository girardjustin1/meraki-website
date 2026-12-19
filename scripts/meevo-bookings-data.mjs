/**
 * Copies the Meevo online-booking counts (report AQ226) into the library, for the
 * "Bookings and calls: before vs after the redesign" page.
 *
 *   npm run seo:meevo -- <path to meevo_aq226_before_after.json>
 *
 * The source has one entry per salon, year and window (lyn_/nbpt_, 2026_/2025_, before/after); each
 * measure is [all, new clients, returning clients]. The public copy keeps only what Justin cleared on
 * Dec 19, 2026: online appointments and new clients as counts, and revenue as a percent change.
 * No dollar amount is written. The windows match the page: before Nov 14 – Dec 9 (26 days), after
 * Dec 11 – 18 (8 days), the same dates in 2025 beside them. Nothing is edited by hand.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { leaks } from './seo-report-public.mjs';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'src/data/meevo-bookings.public.json');
const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run seo:meevo -- <path to meevo_aq226_before_after.json>');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(source, 'utf8'));
const problems = [];
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const salons = { lyn: 'lynnfield', nbpt: 'newburyport' };
const years = ['2026', '2025'];
for (const s of Object.keys(salons))
  for (const y of years)
    for (const w of ['before', 'after']) {
      const e = raw[`${s}_${y}_${w}`];
      for (const m of ['appts', 'rev']) if (!Array.isArray(e?.[m]) || !e[m].slice(0, 2).every(isNum)) problems.push(`${s}_${y}_${w}.${m} (a list of numbers)`);
    }
if (problems.length) {
  console.error(`The file is missing or has the wrong shape for:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

const windows = {
  before: { start: '2026-11-14', end: '2026-12-09', days: 26 },
  after: { start: '2026-12-11', end: '2026-12-18', days: 8 },
  launchDay: '2026-12-10',
};
const round = (n, places = 3) => Math.round(n * 10 ** places) / 10 ** places;
const pick = (keys, y, w) => {
  const sum = (m, i) => keys.reduce((t, k) => t + raw[`${k}_${y}_${w}`][m][i], 0);
  return { appointments: sum('appts', 0), newClients: sum('appts', 1), revenue: sum('rev', 0) };
};
const year = (keys, y) => {
  const before = pick(keys, y, 'before');
  const after = pick(keys, y, 'after');
  const perDay = (n, w) => n / windows[w].days;
  return {
    before: { appointments: before.appointments, newClients: before.newClients },
    after: { appointments: after.appointments, newClients: after.newClients },
    // Per-day change, so the 26- and 8-day windows compare. Revenue is kept only as this change.
    appointmentsChange: round(perDay(after.appointments, 'after') / perDay(before.appointments, 'before') - 1),
    newClientsChange: round(perDay(after.newClients, 'after') / perDay(before.newClients, 'before') - 1),
    revenueChange: round(perDay(after.revenue, 'after') / perDay(before.revenue, 'before') - 1),
  };
};
const block = (keys) => ({ thisYear: year(keys, '2026'), lastYear: year(keys, '2025') });

const pub = {
  pulled: '2026-12-19',
  source: 'Meevo, online booking report',
  windows,
  salons: { lynnfield: block(['lyn']), newburyport: block(['nbpt']), both: block(['lyn', 'nbpt']) },
  notes: [
    'The report counts every online booking, from the website, the Google profiles, Instagram or a saved link. It does not say where a booking came from.',
    'The same dates in 2025 show the usual holiday rise, so the change this year is read against last year’s.',
    'New-client counts are small, so a change in them is a signal to watch, not proof.',
  ],
};

const { found } = leaks(pub);
if (/\$|rev"\s*:|"revenue"\s*:/.test(JSON.stringify(pub))) found.push('a dollar amount');
if (found.length) {
  console.error(`Not written. The public copy would carry:\n- ${found.join('\n- ')}`);
  process.exit(1);
}
writeFileSync(out, `${JSON.stringify(pub, null, 2)}\n`);
const b = pub.salons.both.thisYear;
console.log(
  `Wrote ${path.relative(root, out)}: both salons ${b.before.appointments} → ${b.after.appointments} online appointments (${Math.round(b.appointmentsChange * 100)}% a day).`,
);
