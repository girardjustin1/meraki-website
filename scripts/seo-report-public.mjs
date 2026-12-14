/**
 * The public copy of the SEO report's data (Dec 14, 2026: Justin asked for the
 * report on the public Storybook).
 *
 *   node scripts/seo-report-public.mjs     src/data/seo-report.local.json → src/data/seo-report.public.json
 *
 * `npm run seo:report` runs this after writing the local file, so the weekly
 * refresh updates both. The local file stays git-ignored; the public copy is
 * committed and is what the GitHub Pages Storybook shows.
 *
 * What changes on the way out (raw business counts stay private until Justin
 * clears them, PRIVATE_COUNTS_CLEARED in src/docs/seo-report/data.ts):
 *   - Private numbers (site visits, book and phone taps, profile calls) become an
 *     index: each series is scaled so its first value is 100. Changes and shares
 *     read the same; the counts themselves are gone.
 *   - Private per-day figures that only explain a method are dropped.
 *   - Sentences that state a private count are dropped, and counts in brackets
 *     (“93 vs 31”, “16 taps …”) are removed, as the pages already do.
 *   - The owner is “the owner”; no task-card numbers or note-tool names.
 *   - Share links and IDs for the map-scan tools (tokens, report keys, grid IDs) are dropped.
 *   - No speed comparison with named competitors (Justin, Dec 14): the speed table keeps our own
 *     pages, rivals’ speed lines and the side-by-side speed row are dropped, and speed is said
 *     about our site only. The local copy keeps the full comparison.
 * The script stops, writing nothing, if a private count would still be in the output.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
export const localPath = path.join(root, 'src/data/seo-report.local.json');
export const publicPath = path.join(root, 'src/data/seo-report.public.json');

/** A count of something private, as the pages' scrub() reads it (Search Console clicks are public, so not “clicks”). */
const PRIVATE_COUNT =
  /(?<!per\s|in\s|of\s)\b\d[\d,.]*(\s*[–-]\s*\d[\d,.]*)?\s+(calls|phone taps|book taps|taps|visits|visitors|users|bookings|sessions? (a|per) (day|week))\b/i;

const round = (n) => Math.round(n * 10) / 10;

export function cleanText(text) {
  if (typeof text !== 'string') return text;
  let t = text
    .replace(/\bKrysteen['’]s\b/g, 'the owner’s')
    .replace(/\bKrysteen\b/g, 'the owner')
    .replace(/,?\s*card\s*\d+/gi, '')
    .replace(/\bTrello cards?\b/g, 'task cards')
    .replace(/\b(Trello|Granola)\b/g, 'our notes')
    // Internal working-session names: the team, the SEO check.
    .replace(/\b(the )?meraki-ce( session)?(['’]s)?/g, (_m, _the, _s, poss) => `the team${poss ?? ''}`)
    .replace(/\bSEO Connectors session\b/g, 'SEO check')
    // File paths and script names from the SEO check's own folders (mirrors its sanitize_public.py).
    .replace(/\s*\((?:raw|research)\/[^)]*\)/g, '')
    .replace(/\bre-?run \w+\.py\b/gi, 're-run the report build')
    .replace(/\b(?:meraki-website )?src\/data\/services\.generated\.ts\b/g, 'the website’s service list')
    .replace(/\bthis session\b/g, 'the SEO check')
    // Map-scan report keys listed in a sentence: “(594e0760d38c240, 0d85b2a6a764ab7)”.
    .replace(/\s*\((?:[0-9a-f]{10,}(?:,\s*)?)+\)/g, '')
    // Counts in brackets: “(93 vs 31)”, “(Newburyport 193 vs 172, …)”, “(16 taps Dec 10–14)”. Not ratings like 4.8 vs 4.7.
    .replace(/\s*\([^)]*\b\d{2,}[\d,]*\s*vs\.?\s*\d{2,}[^)]*\)/g, '')
    .replace(/\s*\(\d[\d,]*\s+(taps?|calls?|visits?)\b[^)]*\)/gi, '')
    .replace(/\b\d[\d,]* of its \d[\d,]*\b/gi, 'most')
    .replace(/;?\s*about \d+(\s*[–-]\s*\d+)? a day( now)?/gi, '');
  // Whole sentences that still state a private count.
  const sentences = t.split(/(?<=[.!?])\s+(?=[A-Z“"])/);
  const kept = sentences.filter((s) => !PRIVATE_COUNT.test(s));
  t = kept.join(' ').trim();
  return t.replace(/^the owner/, 'The owner');
}

const walkText = (x) => {
  if (typeof x === 'string') return cleanText(x);
  if (Array.isArray(x)) return x.map(walkText);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, walkText(v)]));
  return x;
};

/** Scale every private field of a list of rows by one factor, so the first value of `anchor` is 100. */
function indexRows(rows, anchorOrder) {
  if (!Array.isArray(rows) || !rows.length) return rows;
  const fields = [...new Set(rows.flatMap((r) => r.private_fields ?? []))];
  let base = null;
  for (const f of [...anchorOrder, ...fields]) {
    const first = rows.find((r) => typeof r[f] === 'number' && r[f] > 0);
    if (first) {
      base = first[f];
      break;
    }
  }
  return rows.map((r) => {
    const out = { ...r };
    for (const f of r.private_fields ?? []) {
      if (typeof out[f] === 'number') out[f] = base ? round((out[f] / base) * 100) : null;
    }
    if (out.private_fields?.length) out.indexed = 'Private fields are an index (first value = 100), not counts.';
    return out;
  });
}

/** Speed words, for the rule below. “load” is left out: “loads a booking widget” isn’t about speed. */
const SPEED = /\b(slow(er|est)?|fast(er|est)?|speed|Largest Contentful Paint|LCP|Lighthouse|performance \d|PageSpeed)\b/i;
const OURS = /meraki/i;

/** Public copy: speed is a fact about our own site, never a comparison with a named competitor. */
function ownSpeedOnly(d) {
  const au = d.competitorSiteAudit;
  if (au) {
    if (au.speed?.rows) au.speed.rows = au.speed.rows.filter((r) => OURS.test(r.site));
    if (au.comparison) au.comparison = au.comparison.filter((r) => !SPEED.test(r.check));
    for (const c of au.competitors ?? []) {
      for (const k of ['doesWell', 'doesBadly']) if (Array.isArray(c[k])) c[k] = c[k].filter((x) => !SPEED.test(x));
    }
    if (Array.isArray(au.merakiStrengths))
      au.merakiStrengths = au.merakiStrengths
        .map((x) => x.replace(/^Fastest of the three on every page tested/, 'Fast on every page tested'))
        .filter((x) => !(SPEED.test(x) && /of the three|than (both|either|the rivals|Elysian|MiniLuxe)|Elysian|MiniLuxe/i.test(x)));
    if (typeof au.headline === 'string') au.headline = au.headline.replace(/\balready ahead on speed,\s*/i, 'already fast, and ahead on ');
  }
  // Evidence seen on a rival’s site: keep what it shows, drop how slow the page is.
  const evidence = (x) => {
    if (Array.isArray(x)) return x.forEach(evidence);
    if (!x || typeof x !== 'object') return;
    if (typeof x.saw === 'string' && typeof x.url === 'string' && /^https?:/.test(x.url) && !OURS.test(x.url) && SPEED.test(x.saw)) {
      x.saw = x.saw.replace(/\s*on a slow page\s*\([^)]*\)/i, '').replace(/\s*\([^)]*Largest Contentful Paint[^)]*\)/i, '');
      if (SPEED.test(x.saw)) x.saw = x.saw.split(/(?<=[.!?])\s+/).filter((s) => !SPEED.test(s)).join(' ');
    }
    Object.values(x).forEach(evidence);
  };
  evidence(d);
  return d;
}

/** Where a named competitor’s speed would still show in the public copy. */
export function rivalSpeed(pub) {
  const found = [];
  const au = pub.competitorSiteAudit;
  if (au) {
    (au.speed?.rows ?? []).forEach((r) => !OURS.test(r.site) && found.push(`speed row for ${r.site}`));
    (au.comparison ?? []).forEach((r) => SPEED.test(r.check) && found.push(`side-by-side row “${r.check}”`));
    (au.competitors ?? []).forEach((c) => [...(c.doesWell ?? []), ...(c.doesBadly ?? [])].forEach((x) => SPEED.test(x) && found.push(`${c.name}: “${x.slice(0, 60)}”`)));
    (au.merakiStrengths ?? []).forEach((x) => SPEED.test(x) && /of the three|Elysian|MiniLuxe/i.test(x) && found.push(`our strengths: “${x.slice(0, 60)}”`));
    if (/ahead on speed|faster than/i.test(au.headline ?? '')) found.push('headline compares speed');
  }
  const strings = [];
  const collect = (x) => (typeof x === 'string' ? strings.push(x) : Array.isArray(x) ? x.forEach(collect) : x && typeof x === 'object' ? Object.values(x).forEach(collect) : null);
  collect(pub);
  for (const s of strings) for (const sent of s.split(/(?<=[.!?])\s+/)) if (/Elysian|MiniLuxe/i.test(sent) && SPEED.test(sent)) found.push(`“${sent.slice(0, 80)}”`);
  return found.map((x) => `rival speed: ${x}`);
}

export function toPublic(data) {
  const d = structuredClone(data);

  d.beforeAfter = d.beforeAfter.map((b) => {
    if (!b.private) return b;
    const ok = typeof b.before === 'number' && typeof b.after === 'number' && b.before > 0;
    return { ...b, before: ok ? 100 : null, after: ok ? round((b.after / b.before) * 100) : null, unit: 'index (before = 100)' };
  });
  d.weekly = indexRows(d.weekly, ['sessions', 'bookClicks']);
  d.monthly = indexRows(d.monthly, ['sessionsPerDay', 'bookClicksPerDay']);
  if (d.bookAndCall) {
    d.bookAndCall.daily = indexRows(d.bookAndCall.daily, ['sessionsMobile']);
    d.bookAndCall.weekly = indexRows(d.bookAndCall.weekly, ['book']);
  }
  if (d.conversions?.reconciliation) {
    delete d.conversions.reconciliation.bookClickPerDay;
    delete d.conversions.reconciliation.outboundPerDay;
  }
  // Any other metric marked private: no numbers, only its change words.
  const blank = (x) => {
    if (Array.isArray(x)) return x.forEach(blank);
    if (!x || typeof x !== 'object') return;
    if (x.private === true && ('before' in x || 'now' in x)) {
      if (typeof x.before === 'number') x.before = null;
      if (typeof x.now === 'number') x.now = null;
    }
    Object.values(x).forEach(blank);
  };
  blank(d.channels);

  return walkText(stripIds(ownSpeedOnly(d)));
}

/** Share-link tokens, report keys and tool IDs: never public (the pages don't use them). */
const ID_KEY = /token|secret|password|permalink|apikey|api_key|reportKey|gridId/i;
/** Links into the team's own task boards and notes. */
const INTERNAL_LINK = /trello\.com|granola\.(ai|so)/i;
/** Paths into the SEO team's own research folder (not public, and the pages don't use them). */
const RESEARCH_PATH = /^research\/\d{4}-/;
const stripIds = (x) => {
  if (Array.isArray(x)) return x.map(stripIds);
  if (x && typeof x === 'object')
    return Object.fromEntries(
      Object.entries(x)
        .filter(([k, v]) => !ID_KEY.test(k) && !(typeof v === 'string' && (INTERNAL_LINK.test(v) || RESEARCH_PATH.test(v))))
        .map(([k, v]) => [k, stripIds(v)]),
    );
  return x;
};

/** Every private count in the local file, to prove none reaches the public one. */
export function privateNumbers(data) {
  const nums = new Set();
  const add = (n) => typeof n === 'number' && nums.add(n);
  data.beforeAfter.filter((b) => b.private).forEach((b) => (add(b.before), add(b.after)));
  for (const rows of [data.weekly, data.monthly, data.bookAndCall?.daily, data.bookAndCall?.weekly]) for (const r of rows ?? []) for (const f of r.private_fields ?? []) add(r[f]);
  add(data.conversions?.reconciliation?.bookClickPerDay);
  add(data.conversions?.reconciliation?.outboundPerDay);
  // Counts written into sentences next to a private noun or in “N vs M” brackets.
  const text = JSON.stringify(data);
  for (const m of text.matchAll(/\b(\d[\d,.]*)(?:\s*[–-]\s*(\d[\d,.]*))?\s+(?:calls|phone taps|book taps|taps|visits|visitors|bookings)\b/gi))
    [m[1], m[2]].filter(Boolean).forEach((v) => add(Number(v.replace(/,/g, ''))));
  for (const m of text.matchAll(/\b(\d{2,}[\d,]*)\s*vs\.?\s*(\d{2,}[\d,]*)\b/g)) [m[1], m[2]].forEach((v) => add(Number(v.replace(/,/g, ''))));
  for (const m of text.matchAll(/\b(\d[\d,]*) of its (\d[\d,]*)\b/g)) [m[1], m[2]].forEach((v) => add(Number(v.replace(/,/g, ''))));
  return nums;
}

/** Where a private count still appears in the public data (by value, in a private field or a sentence). */
export function leaks(pub, local) {
  const found = [];
  const warnings = [];
  const priv = privateNumbers(local);
  // 1. No private field holds anything but an index or nothing.
  pub.beforeAfter.filter((b) => b.private).forEach((b) => b.before !== null && b.before !== 100 && found.push(`beforeAfter ${b.metric}`));
  // 2. No sentence carries a private count, and no number in a sentence equals a private count of 10 or more.
  const strings = [];
  const collect = (x, p) => {
    if (typeof x === 'string') strings.push([p, x]);
    else if (Array.isArray(x)) x.forEach((v, i) => collect(v, `${p}[${i}]`));
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => collect(v, `${p}.${k}`));
  };
  collect(pub, '');
  for (const [p, s] of strings) {
    if (PRIVATE_COUNT.test(s)) found.push(`${p}: “${s.slice(0, 80)}”`);
    // Dates, date ranges, percentages, ratings and spans of days are not counts; small numbers are too common to tell apart.
    const bare = s
      .replace(/\d{4}-\d{2}-\d{2}/g, ' ')
      .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d{1,2}(\s*[–-]\s*(\w+\s+)?\d{1,2})?/g, ' ')
      .replace(/[+−-]?\d[\d,.]*\s*%/g, ' ')
      .replace(/\b\d+[\s-]*(days?|weeks?|months?|mi)\b/gi, ' ');
    for (const m of bare.matchAll(/\b\d[\d,]*(\.\d+)?\b/g)) {
      const n = Number(m[0].replace(/,/g, ''));
      if (n >= 30 && n !== 100 && priv.has(n)) warnings.push(`${p}: ${m[0]} (a private count) in “${s.slice(0, 100)}”`);
    }
    if (/Krysteen|Trello|Granola|card\s*\d|meraki-ce|Connectors session|this session/i.test(s)) found.push(`${p}: internal name in “${s.slice(0, 80)}”`);
    if (/\/Users\/|\b\w+\.py\b|services\.generated\.ts|\b(?:research|raw|reference)\/[\w-]/.test(s)) found.push(`${p}: a file path in “${s.slice(0, 80)}”`);
    if (/\(\s*[0-9a-f]{10,}\s*[,)]/.test(s)) found.push(`${p}: map-scan report key in “${s.slice(0, 80)}”`);
  }
  const text = JSON.stringify(pub);
  if (/\b781[-. )]*502[-. ]*6250\b/.test(text)) found.push('private phone number');
  if (/"research\/\d{4}-/.test(text)) found.push('a research-folder path');
  if (/\bG-[A-Z0-9]{8,}\b|property\s*\d{6,}/i.test(text)) found.push('analytics property ID');
  if (/(api[_-]?key|token|secret|password|permalink)["']?\s*[:=]/i.test(text)) found.push('a secret-looking field');
  found.push(...rivalSpeed(pub));
  return { found, warnings };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const local = JSON.parse(readFileSync(localPath, 'utf8'));
  const pub = toPublic(local);
  const { found, warnings } = leaks(pub, local);
  if (found.length) {
    console.error(`Public copy not written. Private data would still be in it:\n  - ${found.join('\n  - ')}`);
    process.exit(1);
  }
  // A number that equals a private count but sits in a public sentence (map points, search positions, review counts):
  // listed for a look, not blocking.
  if (warnings.length) console.log(`Check by eye: numbers that match a private count:\n  - ${warnings.join('\n  - ')}`);
  writeFileSync(publicPath, JSON.stringify(pub, null, 2) + '\n');
  console.log(`Wrote ${path.relative(root, publicPath)}: the public copy (private counts as an index, no raw counts), data as of ${pub.asOf}.`);
}
