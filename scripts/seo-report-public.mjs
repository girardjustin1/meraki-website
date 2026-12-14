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
 *   - No comparison with named competitors (Justin, Dec 14): the rivals are named once, as the sites
 *     reviewed; their cards keep what their sites offer (no “does badly”, map rank or speed); our side
 *     keeps our own facts; “puts us ahead of” lines and critical notes from their pages are dropped.
 *     The improvement list stays. The local copy keeps the full comparison.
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

/**
 * Names that never reach a page, local or public: the owner is “the owner”, no task-card numbers or note-tool names,
 * no internal working-session names, no map-scan report keys. Runs on the local file at import too, so the pages
 * (and the Storybook bundle) don’t need to carry these words to scrub them.
 */
export function scrubNames(text) {
  if (typeof text !== 'string') return text;
  return (
    text
      .replace(/\bKrysteen['’]s\b/g, 'the owner’s')
      .replace(/\bKrysteen\b/g, 'the owner')
      .replace(/,?\s*card\s*\d+/gi, '')
      .replace(/\bTrello cards?\b/g, 'task cards')
      .replace(/\b(Trello|Granola)\b/g, 'our notes')
      // Internal working-session names: the team, the SEO check.
      .replace(/\b(the )?meraki-ce( session)?(['’]s)?/g, (_m, _the, _s, poss) => `the team${poss ?? ''}`)
      .replace(/\bSEO Connectors session\b/g, 'SEO check')
      .replace(/\bthis session\b/g, 'the SEO check')
      // Map-scan report keys listed in a sentence: “(594e0760d38c240, 0d85b2a6a764ab7)”.
      .replace(/\s*\((?:[0-9a-f]{10,}(?:,\s*)?)+\)/g, '')
      // The owner reads these pages (Dec 14): the SEO check’s field names and code words, in plain words.
      .replace(/\bSee competitorSiteAudit\b/g, 'See the Competitor websites page')
      .replace(/\bcompetitorSiteAudit\b/g, 'the Competitor websites page')
      .replace(/\bSee the abTest readout\b/g, 'See the /services/ test results')
      .replace(/\bSee (pageHealth|serviceAreas|realQuestions)\b/g, (_m, k) => `See the ${READER_NAMES[k]}`)
      .replace(/\b(?:the )?(pageHealth|serviceAreas|realQuestions|abTest)\b/g, (_m, k) => `the ${READER_NAMES[k]}`)
      .replace(/\s*\(see paidOption\)/g, '')
      .replace(/\bleft null rather than guessed\b/g, 'left blank rather than guessed')
      .replace(/\bsessionStorage-sticky assignment\b/g, 'keeping each visitor on one version for the whole visit')
      .replace(/\bin sessionStorage\b/g, 'in the browser for that visit')
      .replace(/\bspecialOpeningHoursSpecification\b/g, 'the holiday-hours field')
      .replace(/\bGBP\b/g, 'Google profile')
      .replace(/\bGA4\b/g, 'Google Analytics')
      .replace(/\ball in Justin todo\b/g, 'all on Justin’s list')
      // Field names the D/E sections quote in their measures and checks (Dec 14).
      .replace(/\bthe page health check[ .]bookPageReachRate\b/g, 'booking-page reach on the Website health page')
      .replace(/\bbookPageReachRate\b/g, 'booking-page reach')
      .replace(/\bbookClickRate\b/g, 'salon-choice rate')
      .replace(/\bclickSources\b/g, 'the Book and Call sources')
      .replace(/\bservicePages\b/g, 'the service pages list')
      .replace(/\bsankey\b/g, 'the visit flow')
      // Internal work streams stay out of the public file.
      .replace(/;?\s*the careers page is with the Meraki HR session\.?/g, '.')
      .replace(/\bthe Meraki HR session\b/g, 'the hiring work')
  );
}

/** The SEO check’s section names, as a reader would say them. */
const READER_NAMES = {
  pageHealth: 'page health check',
  serviceAreas: 'service areas check',
  realQuestions: 'real-questions check',
  abTest: '/services/ test',
};

/** scrubNames on every string in the data. */
export const scrubNamesDeep = (x) => {
  if (typeof x === 'string') return scrubNames(x);
  if (Array.isArray(x)) return x.map(scrubNamesDeep);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, scrubNamesDeep(v)]));
  return x;
};

/** The words scrubNames removes: the import stops if any is still there. */
export const INTERNAL_NAME = /Krysteen|Trello|Granola|card\s*\d|meraki-ce|Connectors session|this session/i;

export function cleanText(text) {
  if (typeof text !== 'string') return text;
  let t = scrubNames(text)
    // No quality claims against named competitors (Dec 14): “; our website is already stronger than theirs”.
    .replace(/[;,]\s*our (?:web)?site is (?:already )?(?:stronger|better|faster) than theirs/gi, '')
    // File paths and script names from the SEO check's own folders (mirrors its sanitize_public.py).
    .replace(/\s*\((?:raw|research)\/[^)]*\)/g, '')
    .replace(/\bre-?run \w+\.py\b/gi, 're-run the report build')
    .replace(/\b(?:meraki-website )?src\/data\/services\.generated\.ts\b/g, 'the website’s service list')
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

/** Speed words. “load” is left out: “loads a booking widget” isn’t about speed. */
const SPEED = /\b(slow(er|est)?|fast(er|est)?|speed|Largest Contentful Paint|LCP|Lighthouse|performance \d|PageSpeed)\b/i;
const OURS = /meraki/i;
/** Words that rank us against someone: “ahead”, “behind”, “beats”, “of the three”, “vs”. */
const RANKING = /\b(ahead|behind|beats?|better than|worse than|fastest|slowest|of the three|vs\.?|versus|unlike|against)\b/i;
/** A note from a rival’s page that says what it lacks or gets wrong (kept only in the local copy). */
const CRITICAL_WORDS =
  /^(no|not|only|none|never|without|404|a second|one embedded|booking widget sits inside|shopping instructions only|most of)\b|\b(both serve|may differ|appears once|with no|but not)\b/i;
/** “no double-dipping” is a rival’s good practice, not a gap. */
const critical = (saw) => CRITICAL_WORDS.test(String(saw ?? '').replace(/\bno double-dipping\b/gi, ''));
const rivalUrl = (url) => typeof url === 'string' && /^https?:/.test(url) && !OURS.test(url);
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/**
 * Public copy (Justin, Dec 14): no comparison with named competitors. The rivals are named once, as the sites
 * reviewed; their cards keep what their sites offer; our side keeps our own facts; speed is about our site only;
 * the improvement list stays. The local copy keeps the full comparison.
 */
function neutralCompetitors(d) {
  const au = d.competitorSiteAudit;
  if (au) {
    au.publicView = true;
    const names = (au.competitors ?? []).map((c) => c.name.replace(/\s*\(.*\)\s*$/, ''));
    au.title = 'What two leading nail salons do online, and what we’ll improve';
    if (names.length) au.what = `A review of the websites of ${andList(names)} for content, booking and SEO, turned into one list of changes to our own site.`;
    if (typeof au.headline === 'string')
      au.headline = au.headline
        .replace(/\balready ahead on speed,\s*([^.]+)\./i, 'already fast, with $1 in place.')
        .replace(/\balready ahead on ([^.]+)\./i, 'already has $1.');
    delete au.mapContext;
    if (au.speed?.rows) au.speed.rows = au.speed.rows.filter((r) => OURS.test(r.site));
    if (au.comparison) au.comparison = au.comparison.filter((r) => !SPEED.test(r.check)).map((r) => ({ area: r.area, check: r.check, meraki: r.meraki }));
    for (const c of au.competitors ?? []) {
      c.doesBadly = [];
      if (Array.isArray(c.doesWell)) c.doesWell = c.doesWell.filter((x) => !SPEED.test(x) && !RANKING.test(x));
      delete c.mapShareLynnfield;
      // Card details keep what their site is and uses, not what it lacks (“; no per-service or deep link”).
      for (const k of ['where', 'platform', 'bookingTool']) if (typeof c[k] === 'string') c[k] = c[k].replace(/;\s*(?:no|not|only)\b[^;.]*/gi, '');
      delete c.whyTheyRank;
    }
    if (Array.isArray(au.merakiStrengths))
      au.merakiStrengths = au.merakiStrengths
        .map((x) => x.replace(/^Fastest of the three on every page tested/, 'Fast on every page tested'))
        .filter((x) => !RANKING.test(x) && !/Elysian|MiniLuxe/i.test(x));
  }
  // Everywhere: no “puts us ahead of …” lines; “neither rival does this” goes; notes from a rival’s page
  // keep what it offers and drop what it lacks or how slow it is.
  const walk = (x) => {
    if (Array.isArray(x)) {
      x.forEach(walk);
      return;
    }
    if (!x || typeof x !== 'object') return;
    delete x.beatsOrMatches;
    for (const k of ['why', 'whatToChange']) {
      if (typeof x[k] === 'string') x[k] = x[k].replace(/\bNeither rival does this;\s*(\w)/i, (_m, c) => c.toUpperCase());
    }
    if (Array.isArray(x.evidence))
      x.evidence = x.evidence.filter((e) => !(rivalUrl(e?.url) && (critical(e.saw) || SPEED.test(e.saw ?? ''))));
    Object.values(x).forEach(walk);
  };
  walk(d);
  return d;
}

/** Where the public copy would still compare us with a named competitor. */
export function rivalComparison(pub) {
  const found = [];
  const au = pub.competitorSiteAudit;
  if (au) {
    (au.speed?.rows ?? []).forEach((r) => !OURS.test(r.site) && found.push(`speed row for ${r.site}`));
    (au.comparison ?? []).forEach((r) => Object.keys(r).some((k) => !['area', 'check', 'meraki'].includes(k)) && found.push(`side-by-side row “${r.check}” scores the rivals`));
    (au.competitors ?? []).forEach((c) => {
      if (c.doesBadly?.length) found.push(`${c.name}: does-badly lines`);
      if (c.whyTheyRank || c.mapShareLynnfield) found.push(`${c.name}: map ranking`);
      (c.doesWell ?? []).forEach((x) => (SPEED.test(x) || RANKING.test(x)) && found.push(`${c.name}: “${x.slice(0, 60)}”`));
    });
    (au.merakiStrengths ?? []).forEach((x) => (RANKING.test(x) || /Elysian|MiniLuxe/i.test(x)) && found.push(`our strengths: “${x.slice(0, 60)}”`));
    for (const k of ['headline', 'what']) if (RANKING.test(au[k] ?? '')) found.push(`${k}: “${String(au[k]).slice(0, 60)}”`);
    if (au.mapContext) found.push('map comparison');
  }
  const text = JSON.stringify(pub);
  if (/"beatsOrMatches"/.test(text)) found.push('“puts us ahead of” lines');
  for (const m of text.match(/[^."]*\b(?:stronger|better|faster|weaker|worse|slower) than (?:theirs|them|the rivals?|competitors?)\b[^."]*/gi) ?? []) found.push(`“${m.trim().slice(0, 80)}”`);
  const ev = (x) => {
    if (Array.isArray(x)) return x.forEach(ev);
    if (!x || typeof x !== 'object') return;
    if (rivalUrl(x.url) && typeof x.saw === 'string' && (critical(x.saw) || SPEED.test(x.saw))) found.push(`critical note on ${x.url}: “${x.saw.slice(0, 60)}”`);
    Object.values(x).forEach(ev);
  };
  ev(pub);
  const strings = [];
  const collect = (x) => (typeof x === 'string' ? strings.push(x) : Array.isArray(x) ? x.forEach(collect) : x && typeof x === 'object' ? Object.values(x).forEach(collect) : null);
  collect(au ?? {});
  for (const s of strings) for (const sent of s.split(/(?<=[.!?])\s+/)) if (/Elysian|MiniLuxe|rival/i.test(sent) && (SPEED.test(sent) || RANKING.test(sent))) found.push(`“${sent.slice(0, 80)}”`);
  return found.map((x) => `rival comparison: ${x}`);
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

  return walkText(stripIds(neutralCompetitors(d)));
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
    if (INTERNAL_NAME.test(s)) found.push(`${p}: internal name in “${s.slice(0, 80)}”`);
    if (/\/Users\/|\b\w+\.py\b|services\.generated\.ts|\b(?:research|raw|reference)\/[\w-]/.test(s)) found.push(`${p}: a file path in “${s.slice(0, 80)}”`);
    if (/\(\s*[0-9a-f]{10,}\s*[,)]/.test(s)) found.push(`${p}: map-scan report key in “${s.slice(0, 80)}”`);
  }
  const text = JSON.stringify(pub);
  if (/\b781[-. )]*502[-. ]*6250\b/.test(text)) found.push('private phone number');
  if (/"research\/\d{4}-/.test(text)) found.push('a research-folder path');
  if (/\bG-[A-Z0-9]{8,}\b|property\s*\d{6,}/i.test(text)) found.push('analytics property ID');
  if (/(api[_-]?key|token|secret|password|permalink)["']?\s*[:=]/i.test(text)) found.push('a secret-looking field');
  found.push(...rivalComparison(pub));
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
