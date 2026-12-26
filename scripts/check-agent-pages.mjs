// @ts-check
/**
 * Checks that every agent-readable Markdown copy (src/integrations/agent-pages.mjs)
 * says what its page says. Run by the build, which fails on any difference, and
 * on its own:  node scripts/check-agent-pages.mjs [dist-dir]
 *
 * For each copy, against the text of its page's <main> (read straight from the
 * HTML, not through the converter):
 *   - the same prices, times of day, phone numbers and email addresses;
 *   - no empty list item, and the words of every list of in-page jumps (an article's contents list);
 * and against the site's data:
 *   - a service page says where the service is offered, and the salons match
 *     the data (src/v2/data/site.ts onlyAtSalons, src/data/locations.ts
 *     unavailableFamilies): brow lamination, facials and HydraFacials in Lynnfield
 *     only; brow and lash tinting at both;
 *   - a salon page links to no service that salon does not offer;
 * and on every copy:
 *   - no phone number but the two salons', no email but info@merakispainc.com,
 *     and no label about how pictures were made;
 * and for the files as served (vercel.json and robots.txt):
 *   - each copy's Link header is one rel=canonical to its own page, which is in the sitemap;
 *   - /llms.txt and /llms-full.txt are X-Robots-Tag: noindex;
 *   - robots.txt does not block the copies or the llms files for everyone;
 * and for /llms-full.txt, which keeps sections repeated across pages once:
 *   - every copy appears once, and putting its shared sections back where its
 *     reference lines stand gives exactly the text of its copy; every shared
 *     section is used by at least one page.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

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
/**
 * A site path without the base path the site was built under ("/meraki-website" for the GitHub Pages mirror),
 * so it can be matched with a page's own path. @param {string} path @param {string} base
 */
const unbase = (path, base) => (base && (path === base || path.startsWith(`${base}/`)) ? path.slice(base.length) || '/' : path);

/** The real site. Canonical headers always name it, whichever deployment serves the copy. */
const PRODUCTION_ORIGIN = 'https://www.merakispainc.com';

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

/** The lines of a Markdown copy, without its front matter, link targets or escapes. @param {string} md */
const markdownLines = (md) =>
  md
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .split('\n')
    .map((line) => markdownText(line));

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

/**
 * Site paths a text links to, without #fragments. Links to the build's own origin (a preview's URL on a Vercel
 * preview) count as site paths too. @param {string} text @param {RegExp} re @param {string} origin
 */
const links = (text, re, origin) =>
  new Set(
    [...text.matchAll(re)]
      .map((m) => decode(m[1]).replace(/\\([&_*()])/g, '$1'))
      .map((h) => [origin, PRODUCTION_ORIGIN].reduce((x, o) => (x.startsWith(`${o}/`) ? x.slice(o.length) : x), h))
      .filter((h) => h.startsWith('/'))
      .map((h) => h.replace(/#.*$/, ''))
      .filter((h) => h && !h.startsWith('/_astro/') && !h.startsWith('/images/')),
  );

/** @typedef {{ re: RegExp, headers: { key: string, value: string }[] }} HeaderRule */

/** vercel.json's header rules as regular expressions, the way Vercel matches a `source`. @returns {HeaderRule[]} */
const headerRules = () =>
  JSON.parse(read('vercel.json')).headers.map((/** @type {{ source: string, headers: { key: string, value: string }[] }} */ rule) => ({
    re: new RegExp(
      `^${rule.source
        .replace(/:(\w+)\(/g, '(?<$1>')
        .replace(/:(\w+)\*/g, '(?<$1>.*)')
        .replace(/:(\w+)/g, '(?<$1>[^/]+)')}$`,
    ),
    headers: rule.headers,
  }));

/** The headers Vercel would send for a path, with :params filled in. @param {HeaderRule[]} rules @param {string} path @returns {{ key: string, value: string }[]} */
const headersFor = (rules, path) =>
  rules.flatMap(({ re, headers }) => {
    const m = path.match(re);
    if (!m) return [];
    const groups = m.groups ?? {};
    return headers.map((h) => ({ key: h.key.toLowerCase(), value: h.value.replace(/:(\w+)/g, (/** @type {string} */ s, /** @type {string} */ k) => groups[k] ?? s) }));
  });

/**
 * The served-file checks: headers from vercel.json, the sitemap and robots.txt. vercel.json is the same for every
 * deployment, so a copy's canonical header always names its page on the real site; robots.txt is only checked on a
 * production build (staging blocks every crawler on purpose).
 * @param {string} dir @param {{ path: string, mdFile: string }[]} copies @param {boolean} production
 * @param {string} base the base path the site was built under, '' at the domain root
 */
const checkServing = (dir, copies, production, base) => {
  const problems = [];
  const rules = headerRules();
  const sitemap = new Set(
    readdirSync(dir)
      .filter((f) => /^sitemap-\d+\.xml$/.test(f))
      .flatMap((f) => [...readFileSync(join(dir, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => unbase(new URL(m[1]).pathname, base))),
  );
  for (const { path, mdFile } of copies) {
    const served = `/${relative(dir, mdFile)}`;
    const own = `${PRODUCTION_ORIGIN}${path}`;
    const hs = headersFor(rules, served);
    const links = hs.filter((h) => h.key === 'link');
    const canonical = links.map((h) => h.value.match(/^<([^>]+)>;\s*rel="canonical"$/)?.[1] ?? '').filter(Boolean);
    if (links.length !== 1 || canonical.length !== 1) problems.push(`${served}: expected one Link rel=canonical header, got ${JSON.stringify(links.map((h) => h.value))}`);
    else if (canonical[0] !== own) problems.push(`${served}: canonical header ${canonical[0]} is not its page ${own}`);
    else if (!sitemap.has(path)) problems.push(`${served}: canonical ${canonical[0]} is not in the sitemap`);
    if (hs.some((h) => h.key === 'x-robots-tag')) problems.push(`${served}: a copy must not be noindex (its canonical says where to index)`);
    if (!hs.some((h) => h.key === 'content-type' && h.value.startsWith('text/markdown'))) problems.push(`${served}: not served as text/markdown (${path})`);
  }
  for (const file of ['/llms.txt', '/llms-full.txt']) {
    if (!headersFor(rules, file).some((h) => h.key === 'x-robots-tag' && /noindex/.test(h.value))) problems.push(`${file}: missing X-Robots-Tag: noindex`);
  }
  if (!production) return problems;
  // robots.txt: the group for every crawler must not disallow the site, the copies or the llms files.
  const robots = readFileSync(join(dir, 'robots.txt'), 'utf8');
  const everyone = robots.split(/\n\s*\n/).find((g) => /^User-agent:\s*\*\s*$/m.test(g)) ?? '';
  for (const m of everyone.matchAll(/^Disallow:\s*(\S+)/gm)) {
    const rule = m[1];
    if (rule === '/' || /\.md|llms|\*/.test(rule)) problems.push(`robots.txt: "Disallow: ${rule}" for every crawler blocks the copies or the llms files`);
  }
  return problems;
};

/** The body of a copy, without its front matter. @param {string} md */
const bodyOf = (md) => md.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
const tidy = (/** @type {string} */ s) => s.replace(/\n{3,}/g, '\n\n').trim();

/**
 * /llms-full.txt: each page section, with its shared sections put back, is its copy word for word.
 * Parsed here on its own terms rather than with the generator's code, so a fault in one does not hide in the other.
 * @param {string} dir @param {{ path: string, mdFile: string }[]} copies @param {string} base
 */
const checkFull = (dir, copies, base) => {
  /** @type {string[]} */
  const problems = [];
  const full = readFileSync(join(dir, 'llms-full.txt'), 'utf8');
  const SEP = '\n\n---\n\nSource: ';
  const first = full.indexOf(SEP);
  if (first === -1) return ['llms-full.txt: no page sections'];
  const intro = full.slice(0, first);
  const sharedStart = intro.indexOf('\n# Shared across pages\n');
  /** @type {Map<number, string>} */
  const shared = new Map();
  if (sharedStart !== -1) {
    const pieces = intro.slice(sharedStart).split(/^\*\*Shared section (\d+)\*\*$/m);
    for (let i = 1; i < pieces.length; i += 2) shared.set(Number(pieces[i]), pieces[i + 1].replace(/\n\n---\n*$/, '').trim());
  }
  const REF = /^\(Shared section (\d+), “(.*)”, goes here\. Its text is under “Shared across pages” at the top of this file\.\)$/;
  const used = new Set();
  /** @type {Map<string, string>} */
  const sections = new Map();
  for (const piece of full.slice(first + SEP.length).split(SEP)) {
    const nl = piece.indexOf('\n');
    const url = piece.slice(0, nl).trim();
    if (sections.has(url)) problems.push(`llms-full.txt: ${url} appears twice`);
    sections.set(unbase(new URL(url).pathname, base), piece.slice(nl));
  }
  for (const { path, mdFile } of copies) {
    const section = sections.get(path);
    if (section === undefined) {
      problems.push(`llms-full.txt: no section for ${path}`);
      continue;
    }
    sections.delete(path);
    const expanded = section
      .split('\n')
      .map((line) => {
        const m = REF.exec(line);
        if (!m) return line;
        const n = Number(m[1]);
        used.add(n);
        const text = shared.get(n);
        if (text === undefined) problems.push(`llms-full.txt ${path}: refers to shared section ${n}, which is not there`);
        else if (!text.startsWith('#') || text.split('\n')[0].replace(/^#+ /, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') !== m[2]) problems.push(`llms-full.txt ${path}: shared section ${n} is not “${m[2]}”`);
        return text ?? line;
      })
      .join('\n');
    if (tidy(expanded) !== tidy(bodyOf(readFileSync(mdFile, 'utf8')))) {
      const a = tidy(expanded).split('\n');
      const b = tidy(bodyOf(readFileSync(mdFile, 'utf8'))).split('\n');
      const at = a.findIndex((l, i) => l !== b[i]);
      problems.push(`llms-full.txt ${path}: differs from its copy at line ${at + 1}: "${(a[at] ?? '(end)').slice(0, 80)}" vs "${(b[at] ?? '(end)').slice(0, 80)}"`);
    }
  }
  for (const p of sections.keys()) problems.push(`llms-full.txt: section for ${p}, which has no copy`);
  for (const n of shared.keys()) if (!used.has(n)) problems.push(`llms-full.txt: shared section ${n} is used by no page`);
  return problems;
};

/**
 * @param {string} dir the built site
 * @param {{ path: string, htmlFile: string, mdFile: string }[]} copies
 * @returns {string[]} problems
 */
export function checkAgentPages(dir, copies, { origin = PRODUCTION_ORIGIN, base = '', production = true } = {}) {
  origin = origin.replace(/\/$/, '');
  base = base.replace(/\/$/, '');
  const problems = [...checkServing(dir, copies, production, base), ...checkFull(dir, copies, base)];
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

    // No list item is empty, and a list of in-page jumps (an article's contents, a salon's address) keeps its words.
    const empty = md.split('\n').filter((line) => /^\s*(?:[-*]|\d+\.)\s*$/.test(line)).length;
    if (empty) problems.push(`${path}: ${empty} empty list item${empty === 1 ? '' : 's'} in the copy`);
    const items = new Set(
      markdownLines(md)
        .filter((line) => /^\s*(?:[-*]|\d+\.)\s/.test(line))
        .map((line) => line.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').trim()),
    );
    const jumps = [...mainHtml(readFileSync(htmlFile, 'utf8')).matchAll(/<li\b[^>]*>\s*<a\b[^>]*\bhref="#[^"]*"[^>]*>([\s\S]*?)<\/a>\s*<\/li>/g)].map((m) =>
      decode(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
    );
    const gone = [...new Set(jumps)].filter((x) => !items.has(x));
    if (gone.length) problems.push(`${path}: list items on the page but not in the copy: ${gone.join(', ')}`);

    // The copy links to the same pages as the page's <main>.
    const pageLinks = links(mainHtml(readFileSync(htmlFile, 'utf8')), /href="([^"]+)"/g, origin);
    const copyLinks = links(md, /\]\(([^)\s]+)\)/g, origin);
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
  const dir = resolve(new URL('..', import.meta.url).pathname, process.argv[2] ?? 'dist-production');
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
  // The origin the copies were built for, from the home page's copy; production unless it is another host.
  // The origin and base path the copies were built for, from the home page's copy (the GitHub Pages mirror is
  // built under /meraki-website). Production is the real domain at its root.
  const home = new URL(readFileSync(join(dir, 'index.md'), 'utf8').match(/^url: (.+)$/m)?.[1] ?? `${PRODUCTION_ORIGIN}/`);
  const base = home.pathname.replace(/\/$/, '');
  const problems = checkAgentPages(dir, copies, { origin: home.origin, base, production: home.origin === PRODUCTION_ORIGIN && !base });
  for (const p of problems) console.error(`✗ ${p}`);
  if (problems.length) process.exit(1);
  console.log(`✓ ${copies.length} Markdown copies match their pages.`);
}
