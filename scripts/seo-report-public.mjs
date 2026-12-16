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
 * Dec 16, 2026 (Justin): the owner reads the published library, so it shows
 * everything: the real counts (visits, book and phone taps, profile calls) and
 * the full comparison with named competitors. What still changes on the way out:
 *   - The owner is “the owner”; no task-card numbers, note-tool or working-session names.
 *   - Share links, tokens, report keys and grid IDs for the map-scan tools are dropped.
 *   - Paths into the SEO team's own folders and script names are dropped or put in plain words.
 * The script stops, writing nothing, if any of those, the private phone number,
 * an email address, an analytics property ID or a secret-looking field would be in the output.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
export const localPath = path.join(root, 'src/data/seo-report.local.json');
export const publicPath = path.join(root, 'src/data/seo-report.public.json');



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
  const t = scrubNames(text)
    // File paths and script names from the SEO check's own folders (mirrors its sanitize_public.py).
    .replace(/\s*\((?:raw|research)\/[^)]*\)/g, '')
    .replace(/\bre-?run \w+\.py\b/gi, 're-run the report build')
    .replace(/\b(?:meraki-website )?src\/data\/services\.generated\.ts\b/g, 'the website’s service list')
    // Counts are public since Dec 16, 2026: no “private” lock notes left in the SEO check's sentences.
    .replace(/\s*\(🔒 private counts?\)/gu, '')
    .replace(/(^|\s)[A-Z][^.!?]*\b(?:is|are) private \(🔒\)\.\s*/gu, '$1')
    .replace(/\s*\((?:not )?🔒\)/gu, '')
    .replace(/\s+🔒(?=\))/gu, '')
    .trim();
  return t.replace(/^the owner/, 'The owner');
}

const walkText = (x) => {
  if (typeof x === 'string') return cleanText(x);
  if (Array.isArray(x)) return x.map(walkText);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, walkText(v)]));
  return x;
};

/** The public copy: the full report, without names, IDs, tokens or internal paths. */
export function toPublic(data) {
  return walkText(stripIds(structuredClone(data)));
}

/** Share-link tokens, report keys and tool IDs: never public (the pages don't use them). */
const ID_KEY = /token|secret|password|permalink|apikey|api_key|reportKey|gridId|privacyNote/i;
/* privacyNote: how the SEO check kept counts private before Dec 16, 2026; no page shows it. */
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

/** What must never be in the public data: names, IDs, paths, the private phone number, emails and secrets. */
export function leaks(pub) {
  const found = [];
  const strings = [];
  const collect = (x, p) => {
    if (typeof x === 'string') strings.push([p, x]);
    else if (Array.isArray(x)) x.forEach((v, i) => collect(v, `${p}[${i}]`));
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => collect(v, `${p}.${k}`));
  };
  collect(pub, '');
  for (const [p, s] of strings) {
    if (INTERNAL_NAME.test(s)) found.push(`${p}: internal name in “${s.slice(0, 80)}”`);
    if (/\/Users\/|\b\w+\.py\b|services\.generated\.ts|\b(?:research|raw|reference)\/[\w-]/.test(s)) found.push(`${p}: a file path in “${s.slice(0, 80)}”`);
    if (/\(\s*[0-9a-f]{10,}\s*[,)]/.test(s)) found.push(`${p}: map-scan report key in “${s.slice(0, 80)}”`);
  }
  const text = JSON.stringify(pub);
  if (/\b781[-. )]*502[-. ]*6250\b/.test(text)) found.push('private phone number');
  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) found.push(`an email address (${text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/)[0]})`);
  if (/"research\/\d{4}-/.test(text)) found.push('a research-folder path');
  if (/\bG-[A-Z0-9]{8,}\b|property\s*\d{6,}/i.test(text)) found.push('analytics property ID');
  if (/(api[_-]?key|token|secret|password|permalink)["']?\s*[:=]/i.test(text)) found.push('a secret-looking field');
  return { found, warnings: [] };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const local = JSON.parse(readFileSync(localPath, 'utf8'));
  const pub = toPublic(local);
  const { found } = leaks(pub, local);
  if (found.length) {
    console.error(`Public copy not written. It would still contain:\n  - ${found.join('\n  - ')}`);
    process.exit(1);
  }
  writeFileSync(publicPath, JSON.stringify(pub, null, 2) + '\n');
  console.log(`Wrote ${path.relative(root, publicPath)}: the public copy (all counts, no names, IDs or internal paths), data as of ${pub.asOf}.`);
}
