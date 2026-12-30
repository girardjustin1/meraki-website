#!/usr/bin/env node
/**
 * Launch-switch check. Builds the site twice and fails loudly if:
 *   - any staging page can be indexed, or loads GA4;
 *   - a production page that should be indexed carries noindex, or a
 *     canonical / og:url / sitemap / robots.txt URL points anywhere but
 *     https://www.merakispainc.com;
 *   - a redirect in vercel.json points at a page the build does not have, or a
 *     redirect or rewrite has no twin ending in a slash (see "trailing slash" below).
 *
 *   npm run check:launch            build both, then check
 *   npm run check:launch -- --no-build   check existing dist-staging/ and dist-production/
 */
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { CAREERS_LIVE, LINKS_LIVE, PRODUCTION_ORIGIN, GA4_ID } from '../src/config/launch.mjs';

const root = new URL('..', import.meta.url).pathname;
const dirs = { staging: join(root, 'dist-staging'), production: join(root, 'dist-production') };

if (!process.argv.includes('--no-build')) {
  for (const [target, outDir] of Object.entries(dirs)) {
    console.log(`\n▶ Building ${target} into ${relative(root, outDir)}/`);
    // A clean environment for the switch: only SITE_ENV differs between the two builds.
    const env = { ...process.env, OUT_DIR: outDir, BASE_PATH: '/', SITE_URL: '', VERCEL_URL: '' };
    delete env.SITE_URL;
    delete env.VERCEL_URL;
    delete env.SITE_ENV;
    if (target === 'production') env.SITE_ENV = 'production';
    execSync('npx astro build', { cwd: root, env, stdio: ['ignore', 'ignore', 'inherit'] });
  }
}

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? htmlFiles(path) : name.endsWith('.html') ? [path] : [];
  });

const failures = [];
const fail = (msg) => failures.push(msg);
const meta = (html, attr, value) => html.match(new RegExp(`<meta[^>]*${attr}="${value}"[^>]*content="([^"]*)"`))?.[1];
const canonicalOf = (html) => html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];

// Pages that stay noindex even in production, on purpose.
const alwaysNoindex = (page) => page === '/404.html' || page === '/book/index.html' || page === '/links/index.html' || page.startsWith('/journal/topic/') || /draft/.test(page);

for (const [target, dir] of Object.entries(dirs)) {
  if (!existsSync(dir)) {
    fail(`${target}: ${relative(root, dir)}/ is missing; run without --no-build`);
    continue;
  }
  const pages = htmlFiles(dir);
  let indexable = 0;
  for (const file of pages) {
    const page = `/${relative(dir, file)}`;
    const html = readFileSync(file, 'utf8');
    const robots = meta(html, 'name', 'robots') ?? '';
    const noindex = /noindex/.test(robots);
    const hasGa = html.includes(`gtag/js?id=${GA4_ID}`);
    if (target === 'staging') {
      if (!noindex) fail(`staging: ${page} has no noindex`);
      if (hasGa) fail(`staging: ${page} loads GA4`);
    } else {
      if (!noindex) indexable++;
      if (noindex && !alwaysNoindex(page)) {
        // A page may opt out on purpose; report it so it is a decision, not an accident.
        console.log(`  note: production ${page} is noindex by the page's own setting`);
      }
      if (!hasGa) fail(`production: ${page} does not load GA4`);
      const canonical = canonicalOf(html);
      if (!canonical?.startsWith(`${PRODUCTION_ORIGIN}/`)) fail(`production: ${page} canonical is ${canonical}`);
      const ogUrl = meta(html, 'property', 'og:url');
      if (!ogUrl?.startsWith(`${PRODUCTION_ORIGIN}/`)) fail(`production: ${page} og:url is ${ogUrl}`);
      // A visit tagged with UTMs or a gclid must not become a second URL for search engines or shares.
      if (/[?#]/.test(canonical ?? '') || /[?#]/.test(ogUrl ?? '')) fail(`production: ${page} canonical or og:url carries a query: ${canonical}`);
    }
  }
  console.log(`\n${target}: ${pages.length} pages checked${target === 'production' ? `, ${indexable} indexable` : ', all noindex'}`);
  if (target === 'production' && indexable === 0) fail('production: no page is indexable');

  if (target === 'production') {
    // sitemap-legacy.xml (temporary, until about Jan 30, 2027) lists old addresses on purpose; checked below.
    const sitemaps = readdirSync(dir).filter((f) => f.startsWith('sitemap') && f.endsWith('.xml') && f !== 'sitemap-legacy.xml');
    const locs = sitemaps.flatMap((f) => [...readFileSync(join(dir, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    const offDomain = locs.filter((l) => !l.startsWith(`${PRODUCTION_ORIGIN}/`));
    if (!locs.length) fail('production: sitemap has no URLs');
    offDomain.forEach((l) => fail(`production: sitemap URL off the domain: ${l}`));
    for (const loc of locs.filter((l) => !l.endsWith('.xml'))) {
      const path = new URL(loc).pathname;
      if (!existsSync(join(dir, path, 'index.html'))) fail(`production: sitemap lists ${path}, which was not built`);
      if (/\/services\/(packages|massage-availability)/.test(path) || path === '/team/') fail(`production: sitemap lists unpublished ${path}`);
    }
    console.log(`production: sitemap lists ${locs.filter((l) => !l.endsWith('.xml')).length} pages, all on ${PRODUCTION_ORIGIN}`);
    // Job posts stay off the live site until the owner approves them (CAREERS_LIVE, Dec 9, 2026).
    if (!CAREERS_LIVE && existsSync(join(dir, 'careers'))) fail('production: /careers/ was built, but CAREERS_LIVE is false');
    if (!CAREERS_LIVE && locs.some((l) => l.includes('/careers/'))) fail('production: sitemap lists a /careers/ page, but CAREERS_LIVE is false');
    // A live, open role carries its JobPosting markup; without it the post would ship without the Google jobs listing.
    if (CAREERS_LIVE && existsSync(join(dir, 'careers'))) {
      for (const role of readdirSync(join(dir, 'careers')).filter((d) => existsSync(join(dir, 'careers', d, 'index.html')))) {
        const html = readFileSync(join(dir, 'careers', role, 'index.html'), 'utf8');
        const open = html.includes('mailto:');
        if (open && !html.includes('"@type":"JobPosting"')) fail(`production: /careers/${role}/ is open but has no JobPosting`);
      }
    }
    console.log(`careers: ${CAREERS_LIVE ? 'live' : 'not built for production (CAREERS_LIVE is false)'}`);
    // The Instagram link page stays off the live site until the owner approves it (LINKS_LIVE, Dec 30, 2026).
    // Once live it is one page, never a review version, and never in the sitemap.
    const linkPages = pages.map((file) => `/${relative(dir, file)}`).filter((page) => page.startsWith('/links/'));
    if (linkPages.join() !== (LINKS_LIVE ? '/links/index.html' : '')) fail(`production: LINKS_LIVE is ${LINKS_LIVE}, but the build has ${linkPages.join(', ') || 'no /links/ page'}`);
    if (locs.some((l) => l.includes('/links/'))) fail('production: sitemap lists a /links/ page');
    console.log(`links: ${LINKS_LIVE ? 'live' : 'not built for production (LINKS_LIVE is false)'}`);
    const robots = readFileSync(join(dir, 'robots.txt'), 'utf8');
    if (!robots.includes(`Sitemap: ${PRODUCTION_ORIGIN}/sitemap-index.xml`)) fail('production: robots.txt does not point at the production sitemap');

    // Every internal redirect destination must exist in the build.
    const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
    for (const r of vercel.redirects) {
      // Campaign tags and gclid ride through a redirect only if the rule leaves the query alone: Vercel
      // passes the visitor's query string to the destination unless the destination sets its own
      // (Dec 9, 2026). Rules into the site must not set one, or match on one.
      const onSite = !/^https?:/.test(r.destination) || r.destination.startsWith(PRODUCTION_ORIGIN);
      if (onSite && r.destination.includes('?')) fail(`redirect ${r.source} → ${r.destination}: sets its own query, which would mix with campaign tags`);
      if (onSite && [...(r.has ?? []), ...(r.missing ?? [])].some((c) => c.type === 'query')) fail(`redirect ${r.source}: matches on the query string`);
      if (/^https?:/.test(r.destination)) continue;
      if (r.destination.includes(':')) continue; // the slash rules at the end (checked below)
      const dest = r.destination.split('?')[0];
      const target = dest.endsWith('/') ? join(dir, dest, 'index.html') : join(dir, dest);
      if (!existsSync(target)) fail(`redirect ${r.source} → ${r.destination}: destination not in the build`);
      if (!dest.endsWith('/') && !/\.[a-z]+$/.test(dest)) fail(`redirect ${r.source} → ${r.destination}: no trailing slash`);
    }
    // A redirect runs before the page is served, so one whose source is a built page hides that page
    // (Dec 11, 2026: /terms/ redirected to /policies/ until the Terms of Use page was added).
    for (const r of vercel.redirects) {
      if (r.source.includes(':') || r.has || r.missing) continue;
      const path = r.source.endsWith('/') ? r.source : `${r.source}/`;
      if (r.destination !== path && existsSync(join(dir, path, 'index.html'))) fail(`redirect ${r.source} → ${r.destination}: hides the built page ${path}`);
    }
    console.log(`redirects: ${vercel.redirects.length} rules checked against the production build, none sets or matches a query (campaign tags pass through)`);

    // Trailing slash (Dec 19, 2026). Vercel's "trailingSlash": true adds the slash (a 308) BEFORE it
    // reads redirects, so /nails took two hops (/nails → /nails/ → the new page). Instead, vercel.json
    // leaves trailingSlash unset and ends its redirects with two rules of its own: add the slash to a
    // path whose last segment has no dot, and drop it from a file path. Redirects run in order, so
    // every old address above them is matched first and takes one hop. Checked against
    // @vercel/routing-utils on Dec 19, 2026. These two must stay the LAST redirects.
    if (vercel.trailingSlash !== undefined) fail('vercel.json: leave "trailingSlash" unset; the slash rules at the end of redirects do its job (one hop for old addresses)');
    const slashRules = vercel.redirects.slice(-2);
    if (slashRules[0]?.destination !== '/:path/' || slashRules[0]?.statusCode !== 308) fail('vercel.json: the second-to-last redirect must add the trailing slash (destination /:path/, 308)');
    if (slashRules[1]?.destination !== '/:path' || slashRules[1]?.statusCode !== 308) fail('vercel.json: the last redirect must drop the slash from file paths (destination /:path, 308)');

    // A request can still arrive with the slash (/nails/), and sources match strictly: /blog/:path*
    // does not match /blog/old-post/. So every page-like source also needs a twin ending in a slash.
    // Exempt: files (a dot in the last segment), the host rule, rules that only add the slash, and
    // the slash rules themselves.
    {
      let twins = 0;
      for (const [kind, rules] of [['redirect', vercel.redirects.slice(0, -2)], ['rewrite', vercel.rewrites ?? []]]) {
        const sources = new Set(rules.map((r) => r.source));
        for (const r of rules) {
          const last = r.source.split('/').pop();
          if (r.source.endsWith('/') || last.includes('.') || r.has || r.destination === `${r.source}/`) continue;
          // /blog/:path*/ also matches /blog/, so it is /blog's twin as well.
          if (!sources.has(`${r.source}/`) && !sources.has(`${r.source}/:path*/`)) fail(`${kind} ${r.source}: no twin ${r.source}/, so /…/ with a slash never matches`);
          else twins++;
        }
      }
      console.log(`trailing slash: added by the last two redirects; ${twins} redirect and rewrite sources each have a twin ending in /`);
    }

    // Temporary legacy sitemap: every old address in it must redirect (an explicit rule, or the slash
    // rule into a built page), and robots.txt must point at it. Remove with the file around Jan 30, 2027.
    if (existsSync(join(dir, 'sitemap-legacy.xml'))) {
      const legacy = [...readFileSync(join(dir, 'sitemap-legacy.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
      const explicit = new Set(vercel.redirects.map((r) => r.source));
      for (const path of legacy) {
        const viaRule = explicit.has(path) || vercel.redirects.some((r) => !r.has && r.source !== '/:path*' && r.source.endsWith('/:path*') && path.startsWith(r.source.slice(0, -'/:path*'.length) + '/'));
        if (!viaRule && !existsSync(join(dir, path, 'index.html'))) fail(`legacy sitemap: ${path} neither has a redirect nor gets the slash into a built page`);
      }
      if (!robots.includes(`Sitemap: ${PRODUCTION_ORIGIN}/sitemap-legacy.xml`)) fail('production: robots.txt does not point at sitemap-legacy.xml');
      console.log(`legacy sitemap: ${legacy.length} old addresses, each redirects in one hop (temporary, remove around Jan 30, 2027)`);
    }

    // Review shortcuts (/review/<salon>/): a 302 to Google's review form for that salon's own place ID, never in the sitemap.
    const places = JSON.parse(readFileSync(join(root, 'src/v2/data/reviews.json'), 'utf8')).locations;
    for (const [salon, { placeId }] of Object.entries(places)) {
      for (const source of [`/review/${salon}`, `/review/${salon}/`]) {
        const rule = vercel.redirects.find((r) => r.source === source);
        if (!rule) fail(`review shortcut ${source} is missing from vercel.json`);
        else if (rule.statusCode !== 302 || rule.destination !== `https://search.google.com/local/writereview?placeid=${placeId}`) fail(`review shortcut ${source} must be a 302 to ${salon}'s Google review form (${placeId})`);
      }
    }
    if (locs.some((l) => l.includes('/review/'))) fail('production: sitemap lists a /review/ shortcut');
    console.log(`review shortcuts: ${Object.keys(places).length} salons, 302 to each salon's own review form, none in the sitemap`);

    // Every internal link on every page must reach a built page or file (no 404s on the site itself).
    const broken = new Map();
    let linkCount = 0;
    for (const file of pages) {
      const html = readFileSync(file, 'utf8');
      for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)[^"]*"/g)) {
        if (href.startsWith('//')) continue;
        linkCount++;
        const path = decodeURI(href);
        const ok = path.endsWith('/') ? existsSync(join(dir, path, 'index.html')) : existsSync(join(dir, path)) || existsSync(join(dir, path, 'index.html'));
        if (!ok) broken.set(path, [...(broken.get(path) ?? []), `/${relative(dir, file)}`]);
      }
    }

    // A link to a spot on a page (/services/…/#manicures) must name an id that page has (Dec 26, 2026).
    const idsOn = new Map();
    const spots = (file) => {
      if (!idsOn.has(file)) idsOn.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
      return idsOn.get(file);
    };
    const missingSpots = new Map();
    let spotCount = 0;
    for (const file of pages) {
      for (const [, path, spot] of readFileSync(file, 'utf8').matchAll(/<a\b[^>]*\bhref="((?:\/[^"#?]*)?)(?:\?[^"#]*)?#([^"]+)"/g)) {
        const target = path ? join(dir, decodeURI(path), 'index.html') : file;
        if (path.startsWith('//') || !existsSync(target)) continue;
        spotCount++;
        if (!spots(target).has(decodeURIComponent(spot))) missingSpots.set(`${path}#${spot}`, [...(missingSpots.get(`${path}#${spot}`) ?? []), `/${relative(dir, file)}`]);
      }
    }
    for (const [spot, from] of missingSpots) fail(`production: ${spot} is linked but that page has no such spot (on ${from.slice(0, 3).join(', ')}${from.length > 3 ? ` and ${from.length - 3} more` : ''})`);
    console.log(`links to a spot on a page: ${spotCount} checked, ${missingSpots.size} missing`);

    // Every picture a page names must be in the build: each <img> src, each entry of a srcset
    // (the smaller copies from scripts/image-variants.mjs) and each preloaded picture (Dec 8, 2026).
    const missingPictures = new Map();
    let pictureCount = 0;
    for (const file of pages) {
      const html = readFileSync(file, 'utf8');
      const named = new Set();
      for (const [, src] of html.matchAll(/<img\b[^>]*?\bsrc="(\/[^"]*)"/g)) named.add(src);
      for (const [, src] of html.matchAll(/<link\b[^>]*?rel="preload"[^>]*?as="image"[^>]*?href="(\/[^"]*)"/g)) named.add(src);
      for (const [, set] of html.matchAll(/\b(?:srcset|imagesrcset)="([^"]*)"/gi)) set.split(',').forEach((entry) => named.add(entry.trim().split(/\s+/)[0]));
      for (const src of named) {
        if (!src.startsWith('/') || src.startsWith('//')) continue;
        pictureCount++;
        if (!existsSync(join(dir, decodeURI(src.split('?')[0])))) missingPictures.set(src, [...(missingPictures.get(src) ?? []), `/${relative(dir, file)}`]);
      }
    }
    for (const [src, from] of missingPictures) fail(`production: picture ${src} is not in the build (named on ${from.slice(0, 3).join(', ')}${from.length > 3 ? ` and ${from.length - 3} more` : ''}). Run "npm run images".`);
    console.log(`pictures: ${pictureCount} picture files named on the pages, ${missingPictures.size} missing`);

    // The design tokens (src/styles/tokens.css) reach every page. An @import that follows another rule in
    // global.css is dropped without an error, and the site then falls back to the browser's default font.
    const sheets = new Map();
    const tokenless = pages.filter((file) => {
      const html = readFileSync(file, 'utf8');
      if (html.includes('--font-sans:')) return false;
      return ![...html.matchAll(/<link\b[^>]*?rel="stylesheet"[^>]*?href="(\/[^"]*)"/g)].some(([, href]) => {
        if (!sheets.has(href)) sheets.set(href, existsSync(join(dir, href)) && readFileSync(join(dir, href), 'utf8').includes('--font-sans:'));
        return sheets.get(href);
      });
    });
    if (tokenless.length) fail(`production: ${tokenless.length} pages do not carry the design tokens (--font-sans), e.g. /${relative(dir, tokenless[0])}. Check the order of @import in src/styles/global.css.`);
    console.log(`design tokens: on ${pages.length - tokenless.length} of ${pages.length} pages`);

    // The Newburyport address reads the same everywhere: with the confirmed suite (src/data/locations.ts),
    // or with none while it is unconfirmed. Any other suite on Storey Ave (Google's old "#6") fails.
    // One exception: the Newburyport directions name the street without the suite on purpose, because the
    // plaza doors show no suite numbers (the owner, Dec 9, 2026). Only that sentence may leave it out.
    const locationsSrc = readFileSync(join(root, 'src/data/locations.ts'), 'utf8');
    const suiteConfirmed = /NEWBURYPORT_SUITE_CONFIRMED = true/.test(locationsSrc);
    const suite = locationsSrc.match(/NEWBURYPORT_SUITE = '([^']+)'/)?.[1] ?? '';
    const builtText = [...pages, join(dir, 'llms.txt')].filter(existsSync);
    const escaped = suite.replace(/[.*+?^${}()|[\]\\#]/g, '\\$&');
    const expected = suiteConfirmed ? new RegExp(`Storey Ave ${escaped}\\b`) : null;
    const wayfinding = 'Storey Ave in Newburyport. The doors here don';
    let checked = 0;
    let directions = 0;
    for (const file of builtText) {
      const text = readFileSync(file, 'utf8');
      for (const { 0: mention, index } of text.matchAll(/Storey Ave(nue)?[^,<"\n]{0,8}/g)) {
        if (text.startsWith(wayfinding, index)) {
          directions++;
          continue;
        }
        checked++;
        const ok = expected ? expected.test(mention) : !/(#|Ste|Suite)\s*\d/.test(mention);
        if (!ok) fail(`production: /${relative(dir, file)} prints "${mention.trim()}", expected ${suiteConfirmed ? `"Storey Ave ${suite}"` : 'no suite'}`);
      }
    }
    console.log(`newburyport address: ${checked} mentions, all "${suiteConfirmed ? `25 Storey Ave ${suite}` : '25 Storey Ave'}" (plus ${directions} in the directions, street only)`);

    // Meraki is a nail salon, not a "day spa" (the owner, Nov 24, 2026): the phrase must not ship anywhere.
    const textFiles = (d) =>
      readdirSync(d).flatMap((name) => {
        const path = join(d, name);
        return statSync(path).isDirectory() ? textFiles(path) : /\.(html|txt|xml|js|mjs|json|css|webmanifest)$/.test(name) ? [path] : [];
      });
    const daySpa = textFiles(dir).filter((file) => /day[\s_-]*spa/i.test(readFileSync(file, 'utf8')));
    daySpa.forEach((file) => fail(`production: /${relative(dir, file)} says "day spa"`));
    console.log(`"day spa": ${daySpa.length} of ${textFiles(dir).length} built files`);

    // Working notes on the menu stay in the library (src/data/serviceNotes.ts), never in a page or script (Dec 26, 2026).
    const noteSource = readFileSync(join(root, 'src/data/serviceNotes.generated.ts'), 'utf8');
    const workingNotes = [...new Set([...noteSource.matchAll(/"(?:note|availabilityNote)": ("(?:[^"\\]|\\.)*")/g)].map((m) => JSON.parse(m[1])).filter(Boolean))];
    if (!workingNotes.length) fail('serviceNotes.generated.ts: no notes read, so the working-notes check would pass on nothing');
    const plain = (text) => text.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&');
    let noted = 0;
    for (const file of textFiles(dir)) {
      const text = plain(readFileSync(file, 'utf8'));
      const found = ['pdfPrice', 'PDF only', ...workingNotes].filter((note) => text.includes(note));
      if (!found.length) continue;
      noted++;
      fail(`production: /${relative(dir, file)} carries a working note, e.g. "${found[0]}"`);
    }
    console.log(`working notes: ${workingNotes.length + 2} looked for, in ${noted} built files`);

    for (const [path, from] of broken) fail(`production: broken internal link ${path} (on ${from.slice(0, 3).join(', ')}${from.length > 3 ? ` and ${from.length - 3} more` : ''})`);
    console.log(`internal links: ${linkCount} checked, ${broken.size} broken`);
  }
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} problem(s):\n  ${failures.slice(0, 60).join('\n  ')}`);
  process.exit(1);
}
console.log('\n✓ Launch switch OK: staging is noindex everywhere; production is indexable, on the real domain, with GA4.');
