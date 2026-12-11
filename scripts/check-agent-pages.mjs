// @ts-check
/**
 * Checks that every agent-readable Markdown copy (src/integrations/agent-pages.mjs)
 * says what its page says. Run by the build, which fails on any difference, and
 * on its own:  node scripts/check-agent-pages.mjs [dist-dir]
 *
 * For each copy, against the text of its page's <main> (read straight from the
 * HTML, not through the converter):
 *   - the same prices, times of day, phone numbers and email addresses;
 * and against the site's data:
 *   - a service page says where the service is offered, and the salons match
 *     the data (src/v2/data/site.ts onlyAtSalons, src/data/locations.ts
 *     unavailableFamilies): brow lamination, facials and HydraFacials in Lynnfield
 *     only; brow and lash tinting at both;
 *   - a salon page links to no service that salon does not offer;
 * and on every copy:
 *   - no phone number but the two salons', no email but info@merakispainc.com,
 *     and no label about how pictures were made.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url);
const read = (/** @type {string} */ file) => readFileSync(new URL(file, root), 'utf8');

/** The first group of a pattern that must match, or a clear error if the data file has changed shape. @param {string} text @param {RegExp} re @param {string} what */
const must = (text, re, what) => {
  const m = text.match(re);
  if (!m) throw new Error(`check-agent-pages: could not find ${what}`);
  return m[1];
};

const SALON_PHONES = new Set(['(781) 502-1994', '(978) 255-1179']);
const EMAIL = 'info@merakispainc.com';

/** @param {string} s */
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** Visible text of the page's <main>, straight from the HTML. @param {string} html */
export const mainText = (html) => {
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  return decode(main.replace(/<(script|style|svg|template|noscript)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
};

/** Text of a Markdown copy without its front matter or link targets. @param {string} md */
export const markdownText = (md) =>
  md
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/\\([\\`*_{}[\]()#+\-.!|<>~$&@])/g, '$1')
    .replace(/\s+/g, ' ');

/** A normalized phone number, "(781) 502-1994". @param {string} s */
const phone = (s) => {
  const d = s.replace(/\D/g, '').slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

/** How many times each value appears. @param {string[]} values */
const count = (values) => values.reduce((m, v) => m.set(v, (m.get(v) ?? 0) + 1), /** @type {Map<string, number>} */ (new Map()));

/** The facts a copy must share with its page, with how often each appears. @param {string} text */
export const facts = (text) => ({
  prices: count([...text.matchAll(/\$\s?\d[\d,]*(?:\.\d{2})?/g)].map((m) => m[0].replace(/\s/g, ''))),
  times: count([...text.matchAll(/\b\d{1,2}(?::\d{2})?\s?(?:AM|PM)\b/gi)].map((m) => m[0].toUpperCase().replace(/\s/g, ''))),
  phones: count([...text.matchAll(/\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/g)].map((m) => phone(m[0]))),
  emails: count([...text.matchAll(/[\w.+-]+@[\w-]+\.[\w.]+/g)].map((m) => m[0].toLowerCase().replace(/\.$/, ''))),
});

/** Which salons offer each single service, from the same data the pages use. */
export const salonData = () => {
  const records = JSON.parse(read('src/data/services.generated.ts').replace(/^[\s\S]*?=\s*\[/, '[').replace(/\];\s*$/, ']'));
  const only = Object.fromEntries(
    [...must(read('src/v2/data/site.ts'), /onlyAtSalons[^=]*=\s*\{([\s\S]*?)\};/, 'onlyAtSalons').matchAll(/'([^']+)':\s*\[([^\]]*)\]/g)].map((m) => [
      m[1],
      [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1]),
    ]),
  );
  const locations = read('src/data/locations.ts');
  /** @type {Record<string, string[]>} */
  const unavailable = {};
  for (const slug of ['lynnfield', 'newburyport']) {
    const block = locations.slice(locations.indexOf(`slug: '${slug}'`));
    unavailable[slug] = [...must(block, /unavailableFamilies:\s*\[([^\]]*)\]/, `unavailableFamilies for ${slug}`).matchAll(/'([^']+)'/g)].map((m) => m[1]);
  }
  // Add-ons and packages that only exist alongside another family (src/v2/data/familyContent.ts).
  const dependsOn = Object.fromEntries(
    [...must(read('src/v2/data/familyContent.ts'), /const dependsOn[^=]*=\s*\{([\s\S]*?)\};/, 'dependsOn').matchAll(/'([^']+)':\s*'([^']+)'/g)].map((m) => [m[1], m[2]]),
  );
  const salons = ['lynnfield', 'newburyport'];
  /** @type {Record<string, { family: string, at: string[] }>} */
  const services = {};
  for (const r of records) {
    services[r.slug] = { family: r.family, at: salons.filter((s) => !unavailable[s].includes(dependsOn[r.slug] ?? r.family) && (!only[r.slug] || only[r.slug].includes(s))) };
  }
  return { services, unavailable };
};

/** @type {Record<string, string>} */
const NAME = { lynnfield: 'Lynnfield', newburyport: 'Newburyport' };

/** The page's <main>, without scripts, styles, icons or hidden elements' markup. @param {string} html */
const mainHtml = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<(script|style|svg|template|noscript)\b[\s\S]*?<\/\1>/gi, ' ');

/** Site paths a text links to, without #fragments. @param {string} text @param {RegExp} re */
const links = (text, re) =>
  new Set(
    [...text.matchAll(re)]
      .map((m) => decode(m[1]).replace(/\\([&_*()])/g, '$1'))
      .filter((h) => h.startsWith('/') || h.startsWith('https://www.merakispainc.com/'))
      .map((h) => h.replace('https://www.merakispainc.com', '').replace(/#.*$/, ''))
      .filter((h) => h && !h.startsWith('/_astro/') && !h.startsWith('/images/')),
  );

/**
 * @param {{ path: string, htmlFile: string, mdFile: string }[]} copies
 * @returns {string[]} problems
 */
export function checkAgentPages(copies) {
  const problems = [];
  const { services, unavailable } = salonData();
  for (const { path, htmlFile, mdFile } of copies) {
    const md = readFileSync(mdFile, 'utf8');
    const page = facts(mainText(readFileSync(htmlFile, 'utf8')));
    const copy = facts(markdownText(md));
    for (const kind of /** @type {const} */ (['prices', 'times', 'phones', 'emails'])) {
      // Every value on the page is in the copy. The copy may say a value less often (a list drawn twice for
      // phone and desktop is kept once), but never more often than the page does.
      const missing = [...page[kind].keys()].filter((x) => !copy[kind].has(x));
      const extra = [...copy[kind]].filter(([x, n]) => n > (page[kind].get(x) ?? 0)).map(([x, n]) => `${x} (${n}× in the copy, ${page[kind].get(x) ?? 0}× on the page)`);
      if (missing.length) problems.push(`${path}: ${kind} on the page but not in the copy: ${missing.join(', ')}`);
      if (extra.length) problems.push(`${path}: ${kind} in the copy more often than on the page: ${extra.join(', ')}`);
    }
    for (const p of copy.phones.keys()) if (!SALON_PHONES.has(p)) problems.push(`${path}: phone number ${p} is not a salon number`);
    for (const e of copy.emails.keys()) if (e !== EMAIL) problems.push(`${path}: email ${e} is not ${EMAIL}`);
    if (/\billustrat\w*|\bAI[- ](?:generated|illustration|image|art)\b|painted stand-in/i.test(markdownText(md))) problems.push(`${path}: a label about how a picture was made`);

    // A single-service page states where it is offered, and the salons match the data.
    const service = path.match(/^\/services\/([^/]+)\/$/)?.[1];
    if (service && services[service] && services[service].at.length) {
      const where = markdownText(md).match(/\bWhere\b\s*:?\s*(.{0,60})/)?.[1] ?? '';
      const expected = services[service].at.map((s) => NAME[s]);
      const named = Object.values(NAME).filter((n) => where.includes(n));
      const onlyOne = expected.length === 1;
      const ok = named.length === expected.length && expected.every((n) => named.includes(n)) && (!onlyOne || /\bonly\b/.test(where));
      if (!ok) problems.push(`${path}: "Where" reads "${where.trim()}", but the data says ${expected.join(' and ')}${onlyOne ? ' only' : ''}`);
    }

    // The copy links to the same pages as the page's <main>.
    const pageLinks = links(mainHtml(readFileSync(htmlFile, 'utf8')), /href="([^"]+)"/g);
    const copyLinks = links(md, /\]\(([^)\s]+)\)/g);
    const lost = [...pageLinks].filter((x) => !copyLinks.has(x));
    const added = [...copyLinks].filter((x) => !pageLinks.has(x));
    if (lost.length) problems.push(`${path}: links on the page but not in the copy: ${lost.join(', ')}`);
    if (added.length) problems.push(`${path}: links in the copy but not on the page: ${added.join(', ')}`);

    // On a salon page, a line that names a service the salon does not offer says so, or says where it is offered.
    const salon = path.match(/^\/locations\/(lynnfield|newburyport)\/$/)?.[1];
    if (salon) {
      for (const line of md.split('\n')) {
        for (const m of line.matchAll(/\]\([^)]*\/services\/([^/)]+)\/\)/g)) {
          const slug = m[1];
          const offered = services[slug] ? services[slug].at.includes(salon) : !unavailable[salon].includes(slug);
          if (!offered && !/not offered|not in |only|returns|resumes|offered at our (lynnfield|newburyport)/i.test(line)) {
            problems.push(`${path}: names /services/${slug}/ without saying ${NAME[salon]} does not offer it: "${line.slice(0, 120)}"`);
          }
        }
      }
    }
  }
  return problems;
}

// On its own: check every copy in a built site.
if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = join(new URL('..', import.meta.url).pathname, process.argv[2] ?? 'dist-production');
  /** @type {{ path: string, htmlFile: string, mdFile: string }[]} */
  const copies = [];
  const walk = (/** @type {string} */ d) => {
    for (const f of readdirSync(d)) {
      const full = join(d, f);
      if (statSync(full).isDirectory()) walk(full);
      else if (f.endsWith('.md')) {
        const rel = relative(dir, full).replace(/\.md$/, '');
        const path = rel === 'index' ? '/' : `/${rel}/`;
        const htmlFile = join(dir, path === '/' ? 'index.html' : join(rel, 'index.html'));
        if (existsSync(htmlFile)) copies.push({ path, htmlFile, mdFile: full });
      }
    }
  };
  walk(dir);
  const problems = checkAgentPages(copies);
  for (const p of problems) console.error(`✗ ${p}`);
  if (problems.length) process.exit(1);
  console.log(`✓ ${copies.length} Markdown copies match their pages.`);
}
