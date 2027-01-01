/**
 * Builds the "Edits" folder of each review round in Storybook.
 *
 * A round's Edits folder re-shows every story its Reviews page links to, so a
 * reviewer can step through what the round changed without hunting through
 * Site pages. This script reads the links from each page in src/docs/reviews,
 * looks each story up in Storybook's index, and writes one small stories file
 * per folder into src/docs/reviews/edits/. Those files only re-export (see
 * src/docs/components/reshow.ts); the stories stay where they are.
 *
 * Run it after adding story links to a Reviews page:
 *
 *   npm run storybook            # in one terminal
 *   npm run review:edits
 *
 * It reads the index from the running Storybook (http://localhost:6008), or
 * from a file: node scripts/review-edits.mjs storybook-static/index.json
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'src/docs/reviews/edits');

/** Each round: its page, its sidebar title, and the status its edits carry (see src/docs/status.ts). */
const rounds = [
  { file: 'Jan1PhoneBarHero.mdx', title: 'Project record/Jan 1 · Phone bar after the hero', status: 'completed' },
  { file: 'Dec31PhonePill.mdx', title: 'Project record/Dec 31 · Floating phone bar', status: 'completed' },
  { file: 'Dec31PhoneBar.mdx', title: 'Project record/Dec 31 · Room under the phone bar', status: 'completed' },
  { file: 'Dec31HomePhoto.mdx', title: 'Project record/Dec 31 · Home page photo', status: 'completed' },
  { file: 'Dec31.mdx', title: 'Project record/Dec 31', status: 'in-progress' },
  { file: 'Dec29LinkPage.mdx', title: 'Project record/Dec 29 · Instagram link page', status: 'completed' },
  { file: 'Dec29SeoReport.mdx', title: 'Project record/Dec 29 · SEO report, week of Dec 21–27', status: 'in-review' },
  { file: 'Dec29BookingCounts.mdx', title: 'Project record/Dec 29 · Booking counts corrected', status: 'in-review' },
  { file: 'Dec29TouchUps.mdx', title: 'Project record/Dec 29 · Five-day touch-ups', status: 'in-review' },
  { file: 'Dec29NailDescriptions.mdx', title: 'Project record/Dec 29 · Manicure and pedicure descriptions', status: 'in-review' },
  { file: 'Dec29ServiceList.mdx', title: 'Project record/Dec 29 · HydraFacial tiers and junior times', status: 'in-review' },
  { file: 'Dec28SearchesToPages.mdx', title: 'Project record/Dec 28 · Searches to pages', status: 'in-review' },
  { file: 'Dec26MorePrices.mdx', title: 'Project record/Dec 26 · Three more prices match the booking system', status: 'in-review' },
  { file: 'Dec26BookingPrices.mdx', title: 'Project record/Dec 26 · Three prices match the booking system', status: 'in-review' },
  { file: 'Dec26OwnerWording.mdx', title: 'Project record/Dec 26 · The owner’s wording, page by page', status: 'in-review' },
  { file: 'Dec26PricesPrivacy.mdx', title: 'Project record/Dec 26 · Two prices and a privacy line', status: 'in-review' },
  { file: 'Dec26SmallFixes.mdx', title: 'Project record/Dec 26 · Links, narrow phones and page source', status: 'in-review' },
  { file: 'Dec26PhoneFit.mdx', title: 'Project record/Dec 26 · Nail pages that fit a phone', status: 'in-review' },
  { file: 'Dec25CopyLists.mdx', title: 'Project record/Dec 25 · Empty lists in the text copies', status: 'in-review' },
  { file: 'Dec25GiftCardTaps.mdx', title: 'Project record/Dec 25 · Gift card taps', status: 'in-review' },
  { file: 'Dec25TextSpacing.mdx', title: 'Project record/Dec 25 · Words that ran together', status: 'in-review' },
  { file: 'Dec25BeforeAfter.mdx', title: 'Project record/Dec 25 · Before vs after, to Dec 23', status: 'in-review' },
  { file: 'Dec25SearchSnippets.mdx', title: 'Project record/Dec 25 · What Google may quote', status: 'in-review' },
  { file: 'Dec23SeoWeekly.mdx', title: 'Project record/Dec 23 · SEO report, week of Dec 14–20', status: 'in-review' },
  { file: 'Dec20NovaDirections.mdx', title: 'Project record/Dec 20 · Lynnfield next to Nova Adventure Park', status: 'in-review' },
  { file: 'Dec19BeforeAfter.mdx', title: 'Project record/Dec 19 · Bookings and calls, before vs after', status: 'in-review' },
  { file: 'Dec19SalonGuides.mdx', title: 'Project record/Dec 19 · Salon pages link to three guides', status: 'in-review' },
  { file: 'Dec19OldAddresses.mdx', title: 'Project record/Dec 19 · Old addresses in one redirect', status: 'in-review' },
  { file: 'Dec18GbpChecklist.mdx', title: 'Project record/Dec 18 · Google profile checklist', status: 'in-review' },
  { file: 'Dec14OwnerPortrait.mdx', title: 'Project record/Dec 14 · Owner portrait', status: 'in-review' },
  { file: 'Dec16HydraAftercare.mdx', title: 'Project record/Dec 16 · Two aftercare lines off the HydraFacials page', status: 'in-review' },
  { file: 'Dec16CareersEmail.mdx', title: 'Project record/Dec 16 · One apply address on the careers page', status: 'in-review' },
  { file: 'Dec16ChecklistEmail.mdx', title: 'Project record/Dec 16 · No personal email in the library', status: 'in-review' },
  { file: 'Dec16AllData.mdx', title: 'Project record/Dec 16 · All SEO numbers and prices in the library', status: 'in-review' },
  { file: 'Dec16CompetitorPrices.mdx', title: 'Project record/Dec 16 · Competitor prices page', status: 'in-review' },
  { file: 'Dec16OwnerWording.mdx', title: 'Project record/Dec 16 · New wording from the owner’s answers', status: 'in-review' },
  { file: 'Dec16SiteFixes.mdx', title: 'Project record/Dec 16 · Three fixes from the site audit', status: 'in-review' },
  { file: 'Dec15LinkOnly.mdx', title: 'Project record/Dec 15 · Links on words already on the site', status: 'in-review' },
  { file: 'Dec14SearchQuestions.mdx', title: 'Project record/Dec 14 · Answers to questions people search', status: 'in-review' },
  { file: 'Dec14GelArticle.mdx', title: 'Project record/Dec 14 · Gel article: structured gel', status: 'in-review' },
  { file: 'Dec14HolidayHours.mdx', title: 'Project record/Dec 14 · Holiday hours for search engines', status: 'in-review' },
  { file: 'Dec14FaqPrices.mdx', title: 'Project record/Dec 14 · Price answers on the FAQs', status: 'in-review' },
  { file: 'Dec14BookDeepLinks.mdx', title: 'Project record/Dec 14 · Book buttons straight to the salon', status: 'completed' },
  { file: 'Dec14SeoReport.mdx', title: 'Project record/Dec 14 · SEO progress report', status: 'in-review' },
  { file: 'Dec11Settings.mdx', title: 'Project record/Dec 11 · Search, AI and tracking settings', status: 'completed' },
  { file: 'Dec11HeroPictures.mdx', title: 'Project record/Dec 11 · Hero pictures load first', status: 'completed' },
  { file: 'Dec11Tinting.mdx', title: 'Project record/Dec 11 · Newburyport tinting', status: 'completed' },
  { file: 'Dec11Legal.mdx', title: 'Project record/Dec 11 · Privacy and terms', status: 'completed' },
  { file: 'Dec9Careers.mdx', title: 'Project record/Dec 9 · Careers page', status: 'waiting-on-client' },
  { file: 'Dec10AltText.mdx', title: 'Project record/Dec 10 · Photo descriptions', status: 'completed' },
  { file: 'Dec9Attribution.mdx', title: 'Project record/Dec 9 · Campaign tracking', status: 'completed' },
  { file: 'Dec9Answers.mdx', title: 'Project record/Dec 9 · Answers from the owner', status: 'completed' },
  { file: 'Dec8Claims.mdx', title: 'Project record/Dec 8 · Answers without claims', status: 'completed' },
  { file: 'Dec8Photos.mdx', title: 'Project record/Dec 8 · Newburyport photos', status: 'completed' },
  { file: 'Dec8Owner.mdx', title: 'Project record/Dec 8 · Owner quote', status: 'completed' },
  { file: 'Dec8Speed.mdx', title: 'Project record/Dec 8 · Page speed', status: 'completed' },
  { file: 'Dec8.mdx', title: 'Project record/Dec 8 · Copy fact fixes', status: 'completed' },
  {
    file: 'Nov23.mdx',
    title: 'Project record/Nov 23 · Launch readiness',
    // This round runs Nov 23–30: a heading that names a later date starts that date's folder.
    byDate: true,
    status: { 'Nov 23': 'completed', 'Nov 24': 'completed', 'Nov 29': 'completed', 'Nov 30': 'completed' },
  },
  { file: 'Nov16.mdx', title: 'Project record/Nov 16 · Illustrated site', status: 'completed' },
  { file: 'Nov15.mdx', title: 'Project record/Nov 15 · New site', status: 'completed' },
  { file: 'Nov13.mdx', title: 'Project record/Nov 13 · Client feedback', status: 'completed' },
];

/** Tags Storybook adds to every story; anything else is one of ours and is carried over. */
const builtInTags = new Set(['dev', 'test', 'manifest', 'autodocs', 'attached-mdx', 'unattached-mdx', 'play-fn', 'test-fn']);

/** The five statuses of src/docs/status.ts. */
const statuses = ['in-progress', 'in-review', 'waiting-on-client', 'on-hold', 'completed'];

/** The story-link prefixes in src/docs/components/links.ts. */
const prefixes = {
  NOV15: 'Prototypes/Nov 15, 2026 · New site',
  NOV13: 'Prototypes/Nov 13, 2026 · Client edits',
  SITE_KIT: 'Design System/Site components · Nov 15',
};

/** Storybook's own id rule (the same as `sanitize` in links.ts). */
const sanitize = (text) =>
  text
    .toLowerCase()
    .replace(/[ ’–—―′¿'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');

mkdirSync(outDir, { recursive: true });
for (const old of readdirSync(outDir)) if (old.endsWith('.stories.tsx')) rmSync(path.join(outDir, old));

const source = process.argv[2];
const index = source ? JSON.parse(readFileSync(source, 'utf8')) : await liveIndex();

/** The running Storybook's index. It takes a moment to notice the files just removed, so try a few times. */
async function liveIndex() {
  for (let attempt = 0; ; attempt++) {
    const text = await (await fetch('http://localhost:6008/index.json')).text();
    try {
      return JSON.parse(text);
    } catch {
      if (attempt === 10) throw new Error(`Storybook could not build its index:\n${text.slice(0, 400)}`);
      await new Promise((done) => setTimeout(done, 1500));
    }
  }
}
const stories = new Map(Object.values(index.entries).filter((e) => e.type === 'story' && !e.importPath.includes('/docs/reviews/edits/')).map((e) => [e.id, e]));

/** Story ids a page links to, in order, grouped by the date folder they belong in. */
function linksIn(round) {
  const groups = new Map();
  let date = 'Nov 23';
  for (const line of readFileSync(path.join(root, 'src/docs/reviews', round.file), 'utf8').split('\n')) {
    const heading = line.match(/^(##+) (.*)/);
    if (round.byDate && heading) {
      const named = heading[2].match(/\((Nov \d+)\)/);
      // A sub-heading without a date stays in its section's date; a new section without one is the round's first day.
      if (named && round.status[named[1]]) date = named[1];
      else if (heading[1] === '##') date = 'Nov 23';
    }
    const key = round.byDate ? date : '';
    const found = [];
    for (const m of line.matchAll(/\?path=\/story\/([^)\s"'`]+)/g)) found.push(decodeURIComponent(m[1]));
    for (const m of line.matchAll(/story\(\s*(?:`\$\{(\w+)\}([^`]*)`|'([^']*)')\s*,\s*'([^']*)'\s*\)/g)) {
      const title = m[1] ? prefixes[m[1]] + m[2] : m[3];
      found.push(`${sanitize(title)}--${sanitize(m[4])}`);
    }
    for (const id of found) {
      if (!stories.has(id)) {
        console.warn(`  ! ${round.file} links to a story that does not exist: ${id}`);
        continue;
      }
      // A story with its own folder in Project record is listed there, and only there.
      if (stories.get(id).title.startsWith('Project record/')) continue;
      if (!groups.has(key)) groups.set(key, []);
      if (!groups.get(key).includes(id)) groups.get(key).push(id);
    }
  }
  return groups;
}

/** A string literal in the repo's style: single quotes unless the text has one. */
const quote = (text) => (text.includes("'") ? JSON.stringify(text) : `'${text}'`);
const fileName = (round, key) => `${round.file.replace('.mdx', '')}${key ? `.${key.replace(' ', '')}` : ''}.stories.tsx`;
const alias = (importPath) => {
  const base = path.basename(importPath).replace(/\.stories\.tsx?$/, '');
  return `${base.charAt(0).toUpperCase()}${base.slice(1).replace(/[^A-Za-z0-9]/g, '')}Stories`;
};

let total = 0;
for (const round of rounds) {
  for (const [key, ids] of linksIn(round)) {
    const entries = ids.map((id) => stories.get(id));
    // One import per source file; two files with the same base name get a number.
    const aliases = new Map();
    for (const e of entries) {
      if (aliases.has(e.importPath)) continue;
      let name = alias(e.importPath);
      for (let n = 2; [...aliases.values()].includes(name); n++) name = `${alias(e.importPath)}${n}`;
      aliases.set(e.importPath, name);
    }
    const status = typeof round.status === 'string' ? round.status : round.status[key];
    const taken = new Set();
    const lines = entries.map((e) => {
      const from = aliases.get(e.importPath);
      const page = e.title.split('/').pop();
      // "Lynnfield · Free parking" already says where it is; a bare "Desktop" needs its page in front.
      const name = e.name.includes(' · ') || e.name.startsWith(page) ? e.name : `${page} · ${e.name}`;
      let exportName = taken.has(e.exportName) ? `${from}${e.exportName}` : e.exportName;
      taken.add(exportName);
      const tags = e.tags.filter((t) => !builtInTags.has(t));
      // A story with its own status (a draft waiting on the owner) drops the folder's status, so it carries one, not two.
      if (tags.some((t) => statuses.includes(t) && t !== status)) tags.unshift(`!${status}`);
      const tagText = tags.length ? `, tags: [${tags.map((t) => `'${t}'`).join(', ')}]` : '';
      return `export const ${exportName} = { ...reshow(${from}, '${e.exportName}'), name: ${quote(name)}${tagText} };`;
    });
    const title = `${round.title}/Edits${key ? `/${key}` : ''}`;
    const imports = [...aliases].map(([importPath, name]) => `import * as ${name} from '${path.relative(outDir, path.join(root, importPath)).replace(/\.tsx?$/, '')}';`);
    const text = `// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/${round.file}. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
${imports.sort().join('\n')}
import { reshow } from '../../components/reshow';

/**
 * The stories ${key ? `the round's page cites under its ${key} headings` : "this round's page cites"}, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: '${title}',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: '${sanitize(title.replace('Project record/', 'Reviews/'))}',
  tags: ['${status}'],
} satisfies Meta;

${lines.join('\n')}
`;
    writeFileSync(path.join(outDir, fileName(round, key)), text);
    console.log(`${title}: ${entries.length} stories`);
    total += entries.length;
  }
}
console.log(`${total} stories re-shown`);
