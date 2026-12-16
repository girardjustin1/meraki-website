#!/usr/bin/env node
/**
 * On-page SEO audit over a built site (default: dist-production/, made by
 * `npm run check:launch`). Checks every indexable page against the standards
 * agreed for launch (Nov 23, 2026):
 *   - unique <title> of 60 characters or less
 *   - unique meta description under 160 characters (raised from 150 on Nov 24, 2026)
 *   - exactly one <h1>, and no skipped heading levels (h2 → h4)
 *   - every <img> has an alt attribute (empty is fine for decorative ones),
 *     width and height
 *   - BreadcrumbList schema on every page but the home page; Organization on the home page
 *   - FAQPage schema only where the questions are visible on the page
 *
 *   npm run check:seo                 audit dist-production/
 *   npm run check:seo -- dist         audit another build folder
 *   npm run check:seo -- --all        include noindex pages (drafts, 404)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2);
const dir = join(root, args.find((a) => !a.startsWith('--')) ?? 'dist-production');
const includeAll = args.includes('--all');
if (!existsSync(dir)) {
  console.error(`No build at ${relative(root, dir)}/. Run npm run check:launch first.`);
  process.exit(1);
}

const htmlFiles = (d) =>
  readdirSync(d).flatMap((name) => {
    const path = join(d, name);
    return statSync(path).isDirectory() ? (name === 'storybook' ? [] : htmlFiles(path)) : name.endsWith('.html') ? [path] : [];
  });

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// Titles over 60 characters that SEO chose and the owner approved as written (Dec 15, 2026). Exact matches only.
const APPROVED_LONG_TITLES = new Set(['Pedicures in Lynnfield & Newburyport, MA | Signature Pedicure', 'Manicures in Lynnfield & Newburyport, MA | Signature Manicure']);

const problems = [];
const warn = (page, msg) => problems.push(`${page}: ${msg}`);
const titles = new Map();
const descriptions = new Map();
let audited = 0;

for (const file of htmlFiles(dir)) {
  const page = `/${relative(dir, file)}`.replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html);
  if (noindex && !includeAll) continue;
  audited++;

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const description = decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? '');
  if (!title) warn(page, 'no <title>');
  else if (title.length > 60 && !APPROVED_LONG_TITLES.has(title)) warn(page, `title is ${title.length} chars: "${title}"`);
  if (!description) warn(page, 'no meta description');
  else if (description.length >= 160) warn(page, `description is ${description.length} chars`);
  titles.set(title, [...(titles.get(title) ?? []), page]);
  descriptions.set(description, [...(descriptions.get(description) ?? []), page]);

  // Headings, ignoring Astro's dev toolbar (not in builds anyway).
  const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1s = headings.filter((h) => h === 1).length;
  if (h1s !== 1) warn(page, `${h1s} <h1> elements`);
  headings.forEach((h, i) => {
    if (i > 0 && h > headings[i - 1] + 1) warn(page, `heading jumps from h${headings[i - 1]} to h${h}`);
  });

  for (const [, tag] of html.matchAll(/(<img\b[^>]*>)/g)) {
    const src = tag.match(/src="([^"]*)"/)?.[1] ?? '?';
    if (!/\salt=/.test(tag)) warn(page, `img without alt: ${src}`);
    if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) warn(page, `img without width/height: ${src}`);
  }

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      return [JSON.parse(m[1])];
    } catch {
      warn(page, 'invalid JSON-LD');
      return [];
    }
  });
  const types = ld.map((d) => d['@type']);
  if (page === '/') {
    if (!types.includes('Organization')) warn(page, 'no Organization schema on the home page');
  } else if (!types.includes('BreadcrumbList') && !page.startsWith('/404')) warn(page, 'no BreadcrumbList schema');

  const faq = ld.find((d) => d['@type'] === 'FAQPage');
  if (faq) {
    const visible = text(html);
    const hidden = faq.mainEntity.filter((q) => !visible.includes(text(q.name)));
    if (hidden.length) warn(page, `FAQ schema has ${hidden.length} question(s) not visible on the page, e.g. "${hidden[0].name}"`);
    if (!faq.mainEntity.length) warn(page, 'empty FAQPage schema');
  }
}

for (const [value, pages] of titles) if (value && pages.length > 1) problems.push(`duplicate title "${value}" on ${pages.join(', ')}`);
for (const [value, pages] of descriptions) if (value && pages.length > 1) problems.push(`duplicate description on ${pages.join(', ')}`);

console.log(`Audited ${audited} ${includeAll ? '' : 'indexable '}pages in ${relative(root, dir)}/`);
if (problems.length) {
  console.log(`\n${problems.length} issue(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('✓ Titles, descriptions, headings, images and schema all meet the standard.');
